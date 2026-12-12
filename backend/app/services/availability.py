import json
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
from threading import BoundedSemaphore, Lock, local
from urllib.parse import urlparse

import pandas as pd
from curl_cffi import requests
from curl_cffi.requests.exceptions import HTTPError


# ============================================================
# 1. Shareit API 설정
# ============================================================

API_BASE = "https://shareit-resource.shareit.kr"

# 동시에 조회할 수 있는 최대 공간 수
MAX_CONCURRENT_SPACES = max(
    1, int(os.getenv("POPCAST_SHAREIT_WORKERS", "4"))
)

# 날짜별 외부 API 요청 간격
REQUEST_INTERVAL = 0.15

_space_slots = BoundedSemaphore(MAX_CONCURRENT_SPACES)
_sessions = local()

_HEADERS = {
    "Accept": "application/json",
    "Content-Type": "application/json;charset=UTF-8",
    "Origin": "https://shareit.kr",
    "Referer": (
        "https://shareit.kr/search/venue"
        "?showEventTypeHeader=true&eventTypes=29"
    ),
    "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
}


# ============================================================
# 2. HTTP 세션 관리
# ============================================================

def _get_session():
    """각 작업 스레드가 독립적인 HTTP 세션을 재사용한다."""

    if not hasattr(_sessions, "session"):
        _sessions.session = requests.Session(
            impersonate="chrome"
        )
        _sessions.session.headers.update(_HEADERS)

    return _sessions.session


def _close_session():
    """스레드의 전체 조회 작업이 완료되면 세션을 종료한다."""

    session = getattr(_sessions, "session", None)

    if session is not None:
        try:
            session.close()
        finally:
            del _sessions.session


class ScheduleUnsupported(ValueError):
    """플랫폼이 공간 전체의 실시간 일정 미지원을 명시한 경우."""


def _is_not_found(exc: Exception) -> bool:
    return (
        isinstance(exc, HTTPError)
        and getattr(exc.response, "status_code", None) == 404
    )


# ============================================================
# 3. 단일 분석 요청 내부의 예약 조회 컨텍스트
# ============================================================

class AvailabilityContext:
    """
    하나의 추천 또는 What-if 요청 내부에서만 사용하는
    실시간 예약 조회 결과 저장소.

    - 전역 예약 데이터 저장 없음
    - TTL 캐싱 없음
    - 서로 다른 추천 요청 간 데이터 공유 없음
    - 분석이 종료되면 폐기
    """

    def __init__(self):
        self.schedule_support = {}
        self.daily_status = {}

        self._lock = Lock()
        self._space_locks = {}

    def space_lock(self, space_id):
        """동일 분석 내 같은 공간의 동시 중복 조회 방지."""

        with self._lock:
            if space_id not in self._space_locks:
                self._space_locks[space_id] = Lock()

            return self._space_locks[space_id]


# ============================================================
# 4. Shareit 실시간 일정 지원 여부 조회
# ============================================================

def get_shareit_schedule_support(
    space_id: int,
) -> bool | None:
    """
    공식 페이지의 실시간 일정 지원 여부를 조회한다.

    True: 지원
    False: 미지원
    None: 조회 또는 파싱 실패
    """

    try:
        response = _get_session().get(
            f"https://shareit.kr/venue/{space_id}",
            timeout=10,
        )

        response.raise_for_status()

        final_url = urlparse(response.url)

        if final_url.hostname not in {
            "shareit.kr",
            "www.shareit.kr",
        }:
            return None

        match = re.search(
            r'<script\b[^>]*\bid=[\"\x27]__NEXT_DATA__[\"\x27][^>]*>(.*?)</script>',
            response.text,
            re.DOTALL,
        )

        if not match:
            return None

        page = json.loads(
            match.group(1)
        )["props"]["pageProps"]

        for query in page["dehydratedState"]["queries"]:
            data = query.get("state", {}).get("data")

            if (
                isinstance(data, dict)
                and str(data.get("seq")) == str(space_id)
            ):
                flag = data.get("realTimeSchedule")

                if isinstance(flag, bool):
                    return flag

    except Exception as exc:
        if not _is_not_found(exc):
            print(
                f"[일정 지원 여부 미확인] "
                f"{space_id}: {exc}"
            )

    return None


def _get_schedule_support(
    space_id: int,
    context: AvailabilityContext,
) -> bool | None:
    """
    현재 분석에서 이미 확인한 공간이면 해당 결과를 활용한다.

    새로운 추천 또는 What-if 요청에서는
    실시간 일정 지원 여부를 다시 조회한다.
    """

    if space_id not in context.schedule_support:
        context.schedule_support[space_id] = (
            get_shareit_schedule_support(space_id)
        )

    return context.schedule_support[space_id]


# ============================================================
# 5. Shareit 공간 판별
# ============================================================

def is_shareit_space(page_url: str) -> bool:
    """공간 URL을 통해 Shareit 데이터인지 확인한다."""

    hostname = urlparse(str(page_url)).hostname or ""

    return hostname in {
        "shareit.kr",
        "www.shareit.kr",
    }


# ============================================================
# 6. 운영 기간 날짜 생성
# ============================================================

def get_date_range(start_date: str, end_date: str):
    """시작일과 종료일을 포함한 모든 날짜를 생성한다."""

    start = date.fromisoformat(start_date)
    end = date.fromisoformat(end_date)

    if end < start:
        raise ValueError(
            "종료일은 시작일보다 빠를 수 없습니다."
        )

    current = start

    while current <= end:
        yield current.isoformat()
        current += timedelta(days=1)


# ============================================================
# 7. Shareit API 호출
# ============================================================

def get_shareit_timelines(
    space_id: int,
    target_date: str,
) -> list[dict]:
    """Shareit API에서 특정 날짜의 예약 슬롯을 조회한다."""

    url = f"{API_BASE}/spaces/{space_id}/time"

    response = _get_session().get(
        url,
        params={
            "searchDate": target_date,
            "work": "true",
            "life": "false",
        },
        timeout=10,
    )

    if response.status_code == 400:
        try:
            message = str(
                response.json().get("message", "")
            )
        except (ValueError, AttributeError):
            message = ""

        if (
            "실시간일정연동이불가능한공간"
            in re.sub(r"\s+", "", message)
        ):
            raise ScheduleUnsupported(message)

    response.raise_for_status()

    data = response.json()

    timelines = (
        (data.get("content") or {})
        .get("resource") or {}
    ).get("timelines")

    if not isinstance(timelines, list) or not timelines:
        raise ValueError(
            "시간대 정보가 없거나 응답 형식이 올바르지 않습니다."
        )

    return timelines


# ============================================================
# 8. 날짜별 실시간 예약 상태 조회
# ============================================================

def _get_daily_status(
    space_id: int,
    target_date: str,
    context: AvailabilityContext,
) -> str:
    """
    특정 공간의 특정 날짜 예약 상태를 확인한다.

    반환 상태:
        available: 모든 슬롯이 sale=True
        unavailable: sale=False 슬롯 존재
        unknown: 조회 실패 또는 불완전한 데이터
        unsupported: 실시간 일정 연동 미지원
    """

    key = (space_id, target_date)

    # 현재 분석에서 이미 조회한 공간 및 날짜만 재사용
    if key in context.daily_status:
        return context.daily_status[key]

    try:
        timelines = get_shareit_timelines(
            space_id,
            target_date,
        )

        # 기존 예약 판별 기준 유지
        if not all(
            isinstance(item, dict)
            for item in timelines
        ):
            context.daily_status[key] = "unknown"
            return "unknown"

        if any(
            item.get("sale") is False
            for item in timelines
        ):
            context.daily_status[key] = "unavailable"
            return "unavailable"

        if any(
            item.get("sale") is not True
            for item in timelines
        ):
            status = "unknown"
        else:
            status = "available"

    except ScheduleUnsupported:
        context.daily_status[key] = "unsupported"
        return "unsupported"

    except Exception as exc:
        if not _is_not_found(exc):
            print(
                f"[예약 조회 실패] "
                f"{space_id}, {target_date}: {exc}"
            )

        status = "unknown"

    context.daily_status[key] = status

    # 기존 API 요청 간격 유지
    # 이미 조회된 결과를 재사용할 때는 대기하지 않음
    time.sleep(REQUEST_INTERVAL)

    return status


# ============================================================
# 9. Shareit 공간 전체 운영 기간 확인
# ============================================================

def check_shareit_period(
    space_id: int,
    start_date: str,
    end_date: str,
    *,
    context: AvailabilityContext | None = None,
) -> str:
    """
    선택한 운영 기간의 모든 날짜 및 슬롯을 확인한다.

    기존 반환 상태:
        api_slots_available
        api_slots_unavailable
        assumed_available
    """

    if context is None:
        context = AvailabilityContext()

    has_unknown = False

    for target_date in get_date_range(
        start_date,
        end_date,
    ):
        status = _get_daily_status(
            space_id,
            target_date,
            context,
        )

        # 하루라도 예약 불가능이면 즉시 제외
        if status == "unavailable":
            return "api_slots_unavailable"

        # 실시간 일정 연동 미지원
        if status == "unsupported":
            return "assumed_available"

        # 조회 실패는 미확인 상태로 처리
        if status == "unknown":
            has_unknown = True

    if has_unknown:
        return "assumed_available"

    return "api_slots_available"


# ============================================================
# 10. 공간별 예약 가능 여부 확인
# ============================================================

def _check_space(
    row,
    start_date: str,
    end_date: str,
    context: AvailabilityContext,
):
    item = row.copy()

    status = "assumed_available"
    source = "not_supported"

    if is_shareit_space(row["page_url"]):
        source = "shareit_api"

        try:
            space_id = int(row["seq"])

            # 동일 분석 내 같은 공간의 중복 조회 방지
            with context.space_lock(space_id):

                # 여러 사용자 요청이 겹쳐도 동시 조회 수 제한
                with _space_slots:

                    supported = _get_schedule_support(
                        space_id,
                        context,
                    )

                    if supported is not False:
                        status = check_shareit_period(
                            space_id,
                            start_date,
                            end_date,
                            context=context,
                        )

        except (TypeError, ValueError) as exc:
            print(
                f"[공간 ID 오류] {row['name']}: {exc}"
            )

    if status == "api_slots_unavailable":
        return None

    item["availability_status"] = status
    item["availability_source"] = source

    return item


# ============================================================
# 11. 전체 공간 사용 기간 Hard Filter
# ============================================================

def filter_spaces_by_period(
    spaces: pd.DataFrame,
    start_date: str,
    end_date: str,
    *,
    context: AvailabilityContext | None = None,
) -> pd.DataFrame:
    """
    사용 기간 기준 후보 공간 필터링.

    일반 추천:
        새로운 AvailabilityContext를 생성하여 실시간 조회.

    What-if:
        동일 분석 내부의 여러 시나리오에서만
        AvailabilityContext를 공동 활용.

    기존 후보 순서 및 예약 판별 방식 유지.
    """

    start = date.fromisoformat(start_date)
    end = date.fromisoformat(end_date)

    if end < start:
        raise ValueError(
            "종료일은 시작일보다 빠를 수 없습니다."
        )

    if context is None:
        context = AvailabilityContext()

    rows = [
        row for _, row in spaces.iterrows()
    ]

    # 기존 후보 순서를 보존하기 위한 결과 저장소
    results = [None] * len(rows)

    row_iterator = iter(enumerate(rows))
    iterator_lock = Lock()

    def worker():
        """
        하나의 스레드에서 여러 공간을 연속 조회하며
        HTTP 세션을 재사용한다.
        """

        try:
            while True:
                with iterator_lock:
                    task = next(row_iterator, None)

                if task is None:
                    break

                index, row = task

                results[index] = _check_space(
                    row,
                    start_date,
                    end_date,
                    context,
                )

        finally:
            # 공간별 조회가 아닌 전체 스레드 작업 종료 시 정리
            _close_session()

    if rows:
        worker_count = min(
            MAX_CONCURRENT_SPACES,
            len(rows),
        )

        with ThreadPoolExecutor(
            max_workers=worker_count
        ) as pool:
            futures = [
                pool.submit(worker)
                for _ in range(worker_count)
            ]

            for future in futures:
                future.result()

    results = [
        item for item in results
        if item is not None
    ]

    if not results:
        return spaces.iloc[0:0].copy().assign(
            availability_status=pd.Series(dtype="str"),
            availability_source=pd.Series(dtype="str"),
        )

    return pd.DataFrame(
        results
    ).reset_index(drop=True)

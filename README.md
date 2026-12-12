# POPCAST: 데이터 기반 팝업스토어 공간 추천 및 출점 의사결정 지원 시스템

## 2026-2 데이터사이언스캡스톤디자인 3팀 DIVE

> **[서비스 바로가기 →](http://16.179.70.86/)**

## 💡 프로젝트 개요

<strong>POPCAST</strong>는 브랜드별 출점 조건과 선호도를 반영하여 적합한 팝업스토어 공간을 추천하고, 추천 근거 확인 및 대안 비교를 지원하는 데이터 기반 웹서비스입니다.

공간·상권·생활인구·교통·팝업 개최 이력과 브랜드의 이미지·텍스트 정보를 통합하여 후보 공간을 정량적으로 평가합니다. 사용자가 직접 설정한 평가요소의 우선순위와 중요도 차이를 CSR(Cardinal Sum Reciprocal) 가중치로 변환하여 브랜드별 맞춤형 추천 순위를 제공합니다.

단순 공간 탐색을 넘어 <strong>조건 변경 시뮬레이션(What-if)</strong>과 <strong>공간별 장단점 비교(Trade-off)</strong>를 통해 사용자가 다양한 출점 대안을 검토하고 합리적인 의사결정을 내릴 수 있도록 지원합니다.

---

## 목차

- [팀원 소개](#-팀원-소개)
- [개발 배경](#-개발-배경)
- [주요 기능](#-주요-기능)
- [서비스 화면](#-서비스-화면)
- [시스템 아키텍처](#-시스템-아키텍처)
- [추천 알고리즘](#-추천-알고리즘)
- [기술 스택](#-기술-스택)
- [폴더 구조](#-폴더-구조)
- [설치 및 실행](#-설치-및-실행)
- [API](#api)
- [성과](#-성과)

---

## 👥 팀원 소개

| 팀원 | 역할 | 소속 |
|:---:|:---:|:---:|
| 안태영 | 팀장, 개발 | 동국대학교 DIVE |
| 문수경 | 기획, 개발 | 동국대학교 DIVE |
| 윤희원 | 기획, 개발 | 동국대학교 DIVE |

---

## 🚨 개발 배경

팝업스토어는 단기 판매 공간을 넘어 브랜드와 소비자가 직접 상호작용하는 오프라인 마케팅 채널로 확대되고 있습니다. 스위트스팟의 2025 팝업스토어 트렌드 리포트에 따르면, 2025년 오픈 팝업스토어는 3,371개로 전년 대비 약 96% 증가했습니다.

그러나 팝업스토어 입지 선정은 예산, 운영 기간, 지역, 타깃 고객, 브랜드 분위기 등 여러 요소를 함께 고려해야 하는 다기준 의사결정 문제입니다. 기존 서비스는 조건에 맞는 공간 검색이나 공간 제안을 지원하지만, 후보별 추천 근거를 정량적으로 비교하거나 조건을 바꾸어 대안을 반복 탐색하는 데 한계가 있습니다.

팝업스토어 기획·운영 경험이 있는 브랜드 실무자 인터뷰를 통해 다음과 같은 문제를 확인했습니다.

| 문제점 | POPCAST의 해결 방향 |
|---|---|
| 브랜드 특성과 출점 조건을 동시에 충족하는 공간 탐색의 어려움 | 정형·비정형 데이터 기반 맞춤형 공간 추천 |
| 추천 근거의 불확실성과 중개 비용 부담 | 평가요소별 점수 및 가중 기여도 공개 |
| 조건 변경에 따른 최적 대안 판단의 어려움 | What-if 및 Trade-off 기반 반복적 비교·분석 |

---

## 🌟 주요 기능

### 1. 맞춤형 공간 추천
- 최대 예산, 운영 기간, 희망 지역을 기반으로 Hard Filter 적용
- 희망 면적, 타깃 고객, 브랜드 카테고리 및 공식 홈페이지 URL 반영
- 6가지 Soft Filter의 활성화 여부, 우선순위 및 인접 중요도 차이 설정
- CSR 가중치 기반 종합 추천 점수 및 공간 Ranking 제공
- 추천 공간 리스트, 지도 기반 시각화, 평가요소별 점수 및 가중 기여도 제공

### 2. 조건 변경 시뮬레이션 (What-if)
- 기존 출점 조건 및 평가요소 중요도 변경
- 변경 전후 추천 후보 수, 상위 5개 공간의 순위 및 종합 점수 비교
- 출점 조건별 후보 수 변화 및 LLM (GPT-6 Luna) 기반 변화 요인 설명
- 변경된 추천 결과를 적용하여 후속 의사결정 지원

### 3. 공간별 장단점 비교 (Trade-off)
- 추천 후보 중 선택한 두 공간의 기본 정보 및 종합 점수 비교
- 동일한 평가 기준의 적합도 점수 및 가중 기여도 비교
- 상대적 강점·약점과 LLM (GPT-6 Luna) 기반 종합 비교 지원

### 4. 팝업 벤치마크 (Benchmark)
- 서울 7개 권역의 팝업 개최 이력 및 등록 대관 공간 현황 조회
- 권역별 주요 카테고리, 월별 개최 추이, 평균 운영 기간 및 대관료 확인
- 권역 및 하위 행정동별 유동인구 특성과 공간 분포를 지도 및 차트로 시각화

### 5. 튜토리얼 (Tutorial)
- 팝업 조건 입력부터 추천 결과 확인, 조건 변경 및 두 공간 비교까지 단계별 사용법 안내
- 실제 서비스 화면을 활용한 가이드 제공

---

## 📸 서비스 화면

<!-- 서비스 화면 이미지는 docs/readme/에 저장합니다. -->

### 1. 기본 조건 입력

필수 조건(최대 예산, 운영 기간, 희망 지역, 희망 면적)과 선택 조건들을 입력합니다.

<img src="docs/readme/01-input.png" alt="기본 조건 입력" width="850" />

### 2. 추천 기준 입력

6가지 평가요소 중 원하는 기준을 선택하고 중요도 순위와 차이를 설정합니다.

<img src="docs/readme/02-criteria.png" alt="추천 기준 입력" width="850" />

### 3. 추천 결과 화면

공간별 종합 추천 점수, 지도 위치, 상세 정보 및 항목별 평가 점수를 확인합니다.

<img src="docs/readme/03-results.png" alt="추천 결과 화면" width="950" />

### 4. 조건 변경 시뮬레이션 (변경 화면)

기존 출점 조건과 추천 기준을 수정하고 새로운 출점 시나리오를 설정합니다.

<img src="docs/readme/04-whatif-input.png" alt="조건 변경 시뮬레이션 변경 화면" width="950" />

### 5. 조건 변경 시뮬레이션 (결과 화면)

변경 전후의 후보 수, 추천 순위 및 점수 변화와 AI 분석 결과를 확인합니다.

<img src="https://raw.githubusercontent.com/CSID-DGU/2026-2-DSCD-DIVE-03/dev/frontend/src/assets/tutorial/deployment-hd/whatifResult.webp" alt="조건 변경 시뮬레이션 결과 화면" width="950" />

### 6. 공간별 장단점 비교 1 — 기본 정보 비교

두 공간의 이미지, 대관료, 면적, 인근 역 및 종합 추천 점수를 비교합니다.

<img src="docs/readme/06-tradeoff-overview.png" alt="공간별 장단점 비교 화면" width="950" />

### 7. 공간별 장단점 비교 2 — 평가 점수 및 상대적 강약점

항목별 평가 점수와 반영 점수를 비교하여 공간별 상대적 장단점을 파악합니다.

<img src="docs/readme/07-tradeoff-details.png" alt="공간별 평가 점수 및 장단점 비교" width="950" />

### 8. 팝업 벤치마크

서울 7개 권역 및 하위 행정동의 팝업 개최 이력 및 트렌드, 등록 대관 공간 현황을 조회합니다.

<img src="docs/readme/08-benchmark.png" alt="팝업 벤치마크" width="950" />

### 9. 튜토리얼

실제 화면을 활용한 단계별 안내를 통해 공간 추천 및 비교 기능을 익힐 수 있습니다.

<img src="docs/readme/09-tutorial.png" alt="튜토리얼" width="950" />

> **서비스 바로가기:** [http://16.179.70.86/](http://16.179.70.86/)
>
> **시연 영상:** [https://www.youtube.com/watch?v=yTTboxfcXa8](https://www.youtube.com/watch?v=yTTboxfcXa8)
---

## 🏗 시스템 아키텍처

### 전체 시스템 구성

<img src="docs/readme/architecture.png" alt="POPCAST 시스템 아키텍처" width="850" />

POPCAST는 AWS EC2의 Ubuntu 운영 환경에 React 프론트엔드와 FastAPI 백엔드를 배포하였습니다.

### 전체 파이프라인

<img src="docs/readme/pipeline.png" alt="POPCAST 전체 추천 및 분석 파이프라인" width="950" />

## 🧮 추천 알고리즘

### 1. Hard Filter

최대 예산, 운영 기간 및 희망 지역의 필수 조건을 충족하는 후보 공간을 선별합니다. 희망 면적은 입력 필수 항목이지만 후보 제외를 위한 Hard Filter가 아니라 면적 적합도 평가에 활용됩니다.

### 2. Soft Filter

| 평가요소 | 산출 기준 |
|---|---|
| 타깃 고객 규모 | 행정동별 선택 성별·연령대 생활인구 비중 |
| 브랜드-공간 분위기 일치도 | 브랜드 및 공간의 7개 Trait Profile 간 유클리디언 거리 |
| 동종 팝업 개최 이력 | 동일 행정동·카테고리의 팝업 개최 건수 및 개최 빈도 선호 방향 |
| 지하철 접근성 | 가장 가까운 지하철역까지 거리 |
| 대관료 적합도 | 최대 예산 대비 공간 대관료 |
| 공간 면적 적합도 | 희망 면적 범위와 실제 면적 차이 (면적 부족 시 추가 패널티) |

**참고) 브랜드-공간 분위기 일치도**

브랜드와 공간의 이미지·텍스트를 GPT-6 Luna로 분석한 뒤, mDeBERTa-v3 기반 NLI 모델의 함의 확률을 이용해 7개 Trait 점수를 산출합니다.

`spirited`, `trustworthy`, `upscale`, `stylish`, `well-organized`, `friendly`, `sentimental`

### 3. CSR 가중치 및 최종 Ranking

선택한 평가요소의 순위와 인접 중요도 차이(0: 비슷함, 1: 조금 더 중요함, 2: 더 중요함, 3: 훨씬 더 중요함)를 CSR 가중치로 변환합니다.

$$
p_1=1,\quad p_{r+1}=p_r+s_r,\quad Q=1+\sum_{r=1}^{m-1}s_r
$$

$$
u_i=\frac{1}{p_i}+\frac{Q+1-p_i}{Q},\qquad w_i=\frac{u_i}{\sum_j u_j}
$$

평가요소별 적합도 점수 $S_i(v)$와 가중치 $w_i$를 결합하여 공간별 최종 점수를 산출하고 내림차순으로 정렬합니다.

$$
\mathrm{Score}(v)=100\sum_{i=1}^{m}w_iS_i(v)
$$

---

## 🔧 기술 스택

| 분야 | 기술 스택 |
|---|---|
| Frontend | ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| Backend | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) ![Uvicorn](docs/readme/badges/uvicorn.svg) |
| AI / NLP | ![GPT-6 Luna](docs/readme/badges/gpt-6-luna.svg) ![mDeBERTa-v3 NLI](docs/readme/badges/mdeberta.svg) ![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white) ![Hugging Face Transformers](https://img.shields.io/badge/Hugging%20Face%20Transformers-FFD21E?style=flat-square&logo=huggingface&logoColor=black) |
| Web Crawling | ![Firecrawl API](docs/readme/badges/firecrawl.svg) |
| Recommendation | ![Hard Filter](docs/readme/badges/hard-filter.svg) ![Soft Filter](docs/readme/badges/soft-filter.svg) ![CSR Weighting](docs/readme/badges/csr.svg) ![Weighted Ranking](docs/readme/badges/ranking.svg) |
| Data | ![CSV](docs/readme/badges/csv.svg) ![Pandas](https://img.shields.io/badge/Pandas-150458?style=flat-square&logo=pandas&logoColor=white) ![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white) |
| Map | ![Kakao Maps API](docs/readme/badges/kakao-maps.svg) ![Leaflet](https://img.shields.io/badge/Leaflet-397D20?style=flat-square&logo=leaflet&logoColor=white) ![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=black) |
| Infrastructure | ![AWS EC2](docs/readme/badges/aws-ec2.svg) ![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=flat-square&logo=ubuntu&logoColor=white) |
| Version Control | ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) |

---

## 📂 폴더 구조

최신 개발 버전(`dev` 브랜치) 기준입니다.

```text
2026-2-DSCD-DIVE-03/
├── README.md                 # 프로젝트 소개 및 실행 안내
├── .env.example              # 백엔드 환경변수 예시
├── requirements.txt          # 통합 Python 의존성
├── frontend/                 # React 웹 인터페이스
│   ├── src/
│   │   ├── App.jsx           # 화면 전환 및 서비스 흐름
│   │   ├── components/       # 조건 입력·추천·비교 UI
│   │   ├── pages/            # 벤치마크 등 페이지
│   │   ├── services/         # API 및 지도 연동
│   │   ├── assets/           # 화면·튜토리얼 리소스
│   │   └── mocks/            # 테스트용 Mock 데이터
│   ├── public/               # 정적 리소스
│   ├── package.json          # 프론트엔드 의존성·스크립트
│   ├── package-lock.json     # 의존성 버전 고정
│   └── vite.config.js        # Vite 설정
├── backend/                  # FastAPI 서버
│   ├── app/
│   │   ├── main.py           # API 진입점·라우터 등록
│   │   ├── api/              # 추천·분석·벤치마크 API
│   │   ├── schemas/          # 요청·응답 스키마
│   │   └── services/         # 추천·분석·데이터 처리
│   ├── tests/                # 백엔드 테스트
│   └── requirements.txt      # 백엔드·브랜드 의존성
├── ml/                       # AI 분석 및 추천 모듈
│   ├── brand/                # 브랜드 수집·Trait 분석
│   ├── recommendation/       # 추천 알고리즘
│   │   ├── scoring.py        # 평가요소별 적합도 계산
│   │   ├── weighting.py      # CSR 가중치 산출
│   │   └── ranking.py        # 종합 점수 및 순위
│   └── requirements-brand.txt # 브랜드 분석 의존성
├── data/                     # 서비스 데이터
│   ├── popup_spaces.csv       # 대관 공간·상권 정보
│   └── popup_history.csv      # 팝업 개최 이력
├── docs/                     # 프로젝트 문서
│   ├── CONTRIBUTING.md       # GitHub 협업 규칙
│   └── readme/               # README 이미지
│       └── badges/           # 기술 스택 아이콘
└── .github/                  # Issue·PR 협업 템플릿
```

---

## 🚀 설치 및 실행

### 사전 요구사항

- Python 3.12 이상
- Node.js 20.19 이상인 20.x 또는 22.12 이상 (Vite 호환 버전)
- Git
- OpenAI API Key, Firecrawl API Key
- Kakao Maps API JavaScript Key (지도 기반 시각화)

### 1. 저장소 다운로드

```bash
git clone -b dev https://github.com/CSID-DGU/2026-2-DSCD-DIVE-03.git
cd 2026-2-DSCD-DIVE-03
```

### 2. 백엔드 환경 설정

Windows PowerShell 기준:

```powershell
py -3.12 -m venv backend\.venv
.\backend\.venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

macOS/Linux에서는 `python3.12 -m venv backend/.venv`, `source backend/.venv/bin/activate`, `test -f .env || cp .env.example .env`를 사용합니다.

루트 `.env` 설정:

```dotenv
OPENAI_API_KEY=your-openai-api-key
FIRECRAWL_API_KEY=your-firecrawl-api-key
POPCAST_NLI_DEVICE=cpu
POPCAST_SPACE_CSV=data/popup_spaces.csv
```

실제 API 키는 GitHub에 커밋하지 않습니다. 브랜드 분석 첫 실행 시 NLI 모델 다운로드 및 로딩이 필요할 수 있습니다.

### 3. 백엔드 실행

저장소 최상위에서 가상환경을 활성화한 상태로 실행합니다.

```bash
python -m uvicorn app.main:app --app-dir backend --port 8000
```

현재 `dev`에서는 추천·분석·벤치마크 API가 동일한 FastAPI 앱에 등록되어 있으며, 프론트엔드의 벤치마크 요청은 8000번 포트를 참조합니다. 따라서 기본 로컬 실행에는 8000번만 필요합니다. 기존 환경에서 8001번도 별도로 실행해야 하는 경우에만 새 터미널에서 가상환경을 활성화한 후 다음 명령을 실행합니다.

```bash
python -m uvicorn app.main:app --app-dir backend --port 8001
```

### 4. 프론트엔드 실행

새 터미널에서 다음 명령을 실행합니다.

```bash
cd frontend
npm ci
```

실제 백엔드 API와 카카오맵을 사용하려면 `frontend/.env.local`에 다음을 설정합니다.

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_USE_MOCK_RECOMMENDATIONS=false
VITE_USE_MOCK_WHAT_IF=false
VITE_USE_MOCK_TRADE_OFF=false
VITE_KAKAO_MAP_JAVASCRIPT_KEY=your-kakao-javascript-key
```

[Kakao Developers](https://developers.kakao.com/)에서 발급한 JavaScript 키를 사용하고, JavaScript SDK 도메인에 `http://localhost:5173`을 등록합니다. 환경변수를 변경한 경우 프론트엔드를 재시작합니다.

```bash
npm run dev -- --port 5173 --strictPort
```

프론트엔드는 CORS 허용 주소인 `http://localhost:5173`으로 접속합니다.

| 서비스 | 주소 |
|---|---|
| Frontend | http://localhost:5173 |
| Backend Health | http://127.0.0.1:8000/health |
| Swagger UI | http://127.0.0.1:8000/docs |
| 배포 서비스 | http://16.179.70.86/ |

## API

| Method | Endpoint | 기능 |
|---|---|---|
| GET | `/health` | 서버 상태 확인 |
| POST | `/recommendations` | 맞춤형 공간 추천 |
| POST | `/analyses/what-if` | 조건 변경 시뮬레이션 |
| POST | `/analyses/trade-off` | 두 공간 비교 |
| GET | `/api/benchmark/regions`, `/api/benchmark/districts` | 권역·행정동 벤치마크 |
| GET | `/api/benchmark/map-points`, `/api/benchmark/spaces` | 지도·대관 공간 데이터 |
| GET | `/api/benchmark/population`, `/api/benchmark/popup-grid-history` | 유동인구·팝업 개최 이력 |

세부 요청·응답 스키마는 Swagger UI에서 확인할 수 있습니다.

---

## 💼 성과

### 1. 추천 적합도 평가 (Precision@7)

출점 목적과 선호 조건이 다른 30개 시나리오를 구성하고, 각 시나리오에서 상위 7개 추천 공간의 적합성을 LLM 평가자 1인과 브랜드 마케팅 전문가 4인이 평가했습니다. 적합은 1, 부적합 및 판단 불가는 0으로 처리했습니다.

성공 기준은 평가자별 평균 Precision@7이 0.7 이상이며, 비교 시스템 3개보다 우수한 성능을 확보하는 것입니다.

| 평가자 | POPCAST (CSR) | POPCAST (SR) | 팝업코리아 | 쉐어잇 |
|---|---:|---:|---:|---:|
| LLM | **0.8762** | 0.7571 | 0.3762 | 0.3429 |
| 전문가 A (뷰티) | **0.8905** | 0.8190 | 0.4190 | 0.3667 |
| 전문가 B (매트리스) | **0.8905** | 0.7905 | 0.4000 | 0.3286 |
| 전문가 C (아이웨어) | **0.9286** | 0.7762 | 0.4143 | 0.3333 |
| 전문가 D (가상자산) | **0.9190** | 0.7762 | 0.3952 | 0.2952 |
| 전체 평균 | **0.9010** | 0.7838 | 0.4010 | 0.3333 |

- SR 방식은 평가요소 순위만 반영하며 중요도 차이를 반영하지 않습니다.
- 팝업코리아는 운영 기간·지역·면적·가격대, 쉐어잇은 운영 기간·지역·수용 인원 기준으로 비교했습니다.
- 5명 평가자 모두 목표를 달성했으며, POPCAST의 평균 Precision@7은 <strong>0.9010</strong>으로 SR 대비 **11.72%p**, 팝업코리아 대비 **50.00%p**, 쉐어잇 대비 **56.77%p** 높았습니다.

### 2. 서비스 유용성 평가 (ResQue 기반)

브랜드 마케팅 전문가 4인을 대상으로 5점 Likert 척도의 유용성 평가를 실시했습니다. 목표는 모든 평가 영역의 평균 4.0점 이상입니다.

| 평가 영역 | 평균 점수 | 목표 |
|---|---:|---:|
| 추천 적합성 | **4.63** | 4.0 |
| 유용성 | **4.63** | 4.0 |
| 선택 확신도 | **4.25** | 4.0 |
| 근거 이해 및 사용 투명성 | **4.50** | 4.0 |
| 전체 평균 | **4.50 / 5.0** | — |

모든 평가 영역에서 목표를 달성했습니다.

### 3. 서비스 사용성 평가 (SUS)

브랜드 마케팅 전문가 4인을 대상으로 표준 SUS(System Usability Scale) 10개 문항을 활용해 사용성을 평가했습니다.

| 평가자 | SUS 점수 |
|---|---:|
| 전문가 A | 87.5 |
| 전문가 B | 80.0 |
| 전문가 C | 75.0 |
| 전문가 D | 90.0 |
| 평균 | **83.13 / 100** |

모든 평가자가 목표 기준인 70점을 상회했습니다.

### 기대 효과

- **공간 탐색 효율 향상:** 여러 데이터와 출점 조건을 통합하여 후보 공간 탐색 지원
- **브랜드 맞춤형 추천:** 브랜드 특성과 사용자 선호도에 따른 공간 순위 제공
- **추천 투명성 강화:** 평가 점수와 가중 기여도 확인을 통한 추천 근거 이해
- **의사결정 지원:** 조건 변경과 후보별 장단점 비교를 통한 대안 검토

---

## GitHub Collaboration

브랜치, 커밋, Issue 및 PR 규칙은 [CONTRIBUTING.md](docs/CONTRIBUTING.md)를 참고하세요.

## 📄 프로젝트 안내

본 프로젝트는 동국대학교 2026학년도 2학기 데이터사이언스캡스톤디자인 수업에서 개발되었습니다.

## 📬 문의

프로젝트 관련 문의 및 개선 제안은 [GitHub Issues](https://github.com/CSID-DGU/2026-2-DSCD-DIVE-03/issues)를 통해 등록해주세요.

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import inputImage from '../assets/tutorial/deployment-hd/input.webp';
import criteriaImage from '../assets/tutorial/deployment-hd/criteria.webp';
import resultsImage from '../assets/tutorial/deployment-hd/results.webp';
import whatifInputImage from '../assets/tutorial/deployment-hd/whatifInput.webp';
import whatifResultImage from '../assets/tutorial/deployment-hd/whatifResult.webp';
import comparePickImage from '../assets/tutorial/deployment-hd/comparePick.webp';
import compareResultImage from '../assets/tutorial/deployment-hd/compareResult.webp';
import './TutorialPage.css';

const captures = {
  input: { src: inputImage, x: 174, y: 362, width: 1092, height: 715 },
  criteria: { src: criteriaImage, x: 174, y: 302, width: 1092, height: 778 },
  results: { src: resultsImage, x: 86, y: 305, width: 1268, height: 744 },
  whatifInput: { src: whatifInputImage, x: 86, y: 85, width: 1268, height: 945 },
  whatifResult: { src: whatifResultImage, x: 86, y: 85, width: 1268, height: 861 },
  comparePick: { src: comparePickImage, x: 86, y: 305, width: 1268, height: 1000 },
  compareResult: { src: compareResultImage, x: 178, y: 322, width: 1084, height: 1137 },
};

const steps = [
  {
    group: 0, source: 'input', heading: '팝업을 열 조건을 입력해 주세요', label: '팝업 조건 입력',
    alt: '최대 예산, 운영 기간, 희망 지역과 희망 면적이 보이는 기본 조건 화면',
    highlights: [[210, 472, 1020, 112], [209, 601, 341, 151]], preferred: [.63, .44],
    copy: [
      <><strong>최대 예산</strong>에서 <strong>금액을 고르거나 직접 입력 (만원)</strong>을 선택해 <strong>원하는 금액</strong>을 넣어요.</>,
      <><strong>운영 시작일과 종료일</strong>을 정하고 <strong>희망 지역</strong>은 <strong>최대 3곳</strong>까지 골라요.</>,
      <><strong>희망 면적</strong>은 <strong>최소·최대 범위</strong>로 정해요.</>
    ]
  },
  {
    group: 1, source: 'input', heading: '선택 정보를 입력해 보세요', label: '선택 정보 입력',
    alt: '타깃 고객, 브랜드 카테고리, 브랜드 공식 홈페이지 URL과 다음 버튼이 있는 화면',
    highlights: [[551, 602, 679, 98], [209, 888, 1022, 98], [181, 1008, 1078, 63]], preferred: [.11, .16],
    copy: [
      <><strong>타깃 고객</strong>의 성별·연령대는 <strong>타깃 고객 규모</strong>를 평가하는 데 쓰여요.</>,
      <><strong>브랜드 카테고리</strong>는 <strong>동종 팝업 개최 이력</strong>, <strong>브랜드 공식 홈페이지 URL</strong>은 <strong>브랜드–공간 분위기 일치도</strong>에 쓰여요.</>,
      <><strong>다음 · 추천 기준 설정하기</strong>를 누르면 <strong>추천 기준 화면으로 이동</strong>해요.</>
    ]
  },
  {
    group: 2, source: 'criteria', heading: '무엇을 더 중요하게 볼까요?', label: '추천 기준 설정',
    alt: '추천 기준 체크박스와 순서 변경 화살표, 인접 기준과의 중요도 선택란',
    highlights: [[364, 420, 864, 213], [349, 1024, 910, 54]], preferred: [.63, .45],
    copy: [
      <><strong>추천에 쓸 항목의 체크박스</strong>를 <strong>한 개 이상 선택</strong>해요.</>,
      <><strong>↑↓</strong>로 중요한 항목을 위로 옮기고 <strong>바로 아래 항목과의 중요도 차이</strong>를 골라요. 비슷함은 같은 비중이에요.</>,
      <><strong>최적의 팝업 공간 추천받기</strong>로 <strong>분석을 시작</strong>하면 <strong>추천 목록</strong>이 나와요.</>
    ]
  },
  {
    group: 3, source: 'results', heading: '추천 점수의 의미를 확인해 보세요', label: '추천 결과 읽기',
    alt: '추천 공간 목록, 카카오맵, 선택 공간의 평가 점수와 반영 점수',
    highlights: [[101, 320, 362, 227], [472, 316, 470, 423], [955, 703, 381, 339]], preferred: [.39, .62],
    copy: [
      <><strong>추천 공간 리스트</strong>에서 <strong>종합 추천 점수가 높은 순으로 후보</strong>를 살펴봐요.</>,
      <><strong>상세 점수 보기</strong>를 눌러 <strong>지도에서 위치를 확인</strong>하고 <strong>항목별 점수</strong>를 봐요.</>,
      <><strong>항목별 평가 점수</strong>는 <strong>기준에 얼마나 맞는지</strong>, <strong>반영 점수</strong>는 종합 점수에 <strong>기여한 정도</strong>를 보여줘요.</>
    ]
  },
  {
    group: 4, source: 'whatifInput', heading: '원하는 추천 조건을 바꿔 보세요', label: '조건 변경 · 입력',
    alt: '출점 조건과 평가 기준을 입력하고 변경 조건으로 분석하기를 누르는 화면',
    highlights: [[96, 174, 821, 381], [1203, 976, 145, 46]], preferred: [.68, .28],
    copy: [
      <>추천 결과의 <strong>조건 변경 시뮬레이션</strong>을 열어요.</>,
      <><strong>출점 조건 변경</strong>에서 원하는 조건을 바꾸거나 <strong>평가 기준 및 중요도 변경</strong>에서 기준을 조정해요.</>,
      <><strong>변경 조건으로 분석하기</strong>를 누르면 변경 전후 결과가 나와요.</>
    ]
  },
  {
    group: 4, source: 'whatifResult', heading: '변경 전후의 추천 결과를 비교해 보세요', label: '조건 변경 · 결과',
    alt: '추천 공간 수가 19개에서 3개로 줄어든 분석 결과와 결과 적용 버튼',
    highlights: [[105, 260, 371, 425], [938, 785, 394, 50]], preferred: [.42, .31],
    copy: [
      <><strong>추천 공간 수 변화</strong>와 <strong>추천 순위 상위 5개</strong>에서 신규 후보와 순위 변화를 확인해요.</>,
      <><strong>변경된 추천 결과 적용</strong>으로 새 조건을 쓰거나 <strong>기존 추천 결과로 돌아가기</strong>로 이전 결과를 다시 열어요.</>
    ]
  },
  {
    group: 6, source: 'comparePick', heading: '비교할 후보 두 곳을 선택해 주세요', label: '두 공간 비교 · 후보 선택',
    alt: '비교 후보로 선택된 공간 두 곳과 화면 하단의 2개 공간 비교하기 버튼',
    highlights: [[276, 502, 185, 47], [276, 660, 185, 47], [92, 1218, 1255, 81]], preferred: [.40, .49],
    copy: [
      <>후보 카드에서 <strong>+ 비교 후보 선택</strong>을 눌러 두 공간을 골라요.</>,
      <><strong>공간별 장단점 비교 후보 선택</strong> 영역에 두 공간 이름이 보이면 <strong>2개 공간 비교하기</strong>를 눌러요.</>
    ]
  },
  {
    group: 6, source: 'compareResult', heading: '두 공간의 강점을 나란히 보세요', label: '두 공간 비교 · 결과',
    alt: '두 공간의 종합 추천 점수와 항목별 평가 및 반영 점수 비교표',
    highlights: [[199, 740, 1040, 75], [184, 932, 1072, 522]], dock: true,
    copy: [
      <>두 공간의 <strong>종합 추천 점수</strong>를 먼저 비교해요.</>,
      <><strong>항목별 평가 점수 및 반영 점수 비교</strong>에서 어떤 기준에 어느 공간이 더 적합한지 확인해요.</>,
      <>화면 맨 아래의 <strong>비교 후보 다시 선택하기</strong>를 누르면 추천 결과에서 후보를 바꿀 수 있어요.</>
    ]
  }
];

const topics = [
  [0, '팝업 조건 입력'],
  [1, '선택 정보 입력'],
  [2, '추천 기준 설정'],
  [3, '추천 결과 읽기'],
  [4, '조건 변경'],
  [6, '두 공간 비교'],
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function cardPosition(bounds, cardWidth, cardHeight, highlights, preferred) {
  const inset = 14;
  const maxX = bounds.width - cardWidth - inset;
  const maxY = bounds.height - cardHeight - inset;
  if (inset > maxX || inset > maxY) return null;

  const wantedX = clamp(bounds.width * preferred[0], inset, maxX);
  const wantedY = clamp(bounds.height * preferred[1], inset, maxY);
  const fits = (left, top) => highlights.every(([x, y, width, height]) =>
    left + cardWidth + 12 <= x || left >= x + width + 12 ||
    top + cardHeight + 12 <= y || top >= y + height + 12
  );
  if (fits(wantedX, wantedY)) return { left: wantedX, top: wantedY };

  let best = null;
  let closest = Infinity;
  for (let top = inset; top <= maxY; top += 12) {
    for (let left = inset; left <= maxX; left += 12) {
      const distance = Math.hypot(left - wantedX, top - wantedY);
      if (distance < closest && fits(left, top)) {
        closest = distance;
        best = { left, top };
      }
    }
  }
  return best;
}

function pointCardAtHighlight(card, position, width, height, highlights) {
  const { left, top } = position;
  const centerX = left + width / 2;
  const centerY = top + height / 2;
  const [x, y] = highlights.map(([x, y, width, height]) => [
    clamp(centerX, x, x + width), clamp(centerY, y, y + height),
  ]).sort((a, b) =>
    Math.hypot(a[0] - centerX, a[1] - centerY) - Math.hypot(b[0] - centerX, b[1] - centerY)
  )[0];

  const onVerticalEdge = y < top || y > top + height;
  card.dataset.arrow = onVerticalEdge ? (y < top ? 'top' : 'bottom') : (x < centerX ? 'left' : 'right');
  const offset = onVerticalEdge
    ? clamp(x - left - 6, 18, width - 31)
    : clamp(y - top - 6, 18, height - 30);
  card.style.setProperty('--arrow-offset', offset + 'px');
}

function Spotlight({ maskId, capture, highlights }) {
  const { width, height } = capture;
  const boxes = highlights.map(([x, y, width, height]) => ({
    key: x + '-' + y,
    x: x - capture.x,
    y: y - capture.y,
    width,
    height,
    rx: 9,
  }));
  return (
    <svg aria-hidden="true" preserveAspectRatio="none" focusable="false" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          <rect width={width} height={height} fill="white" />
          {boxes.map(({ key, ...box }) => <rect key={key} {...box} fill="black" />)}
        </mask>
      </defs>
      <rect width={width} height={height} fill="#222746" fillOpacity=".61" mask={`url(#${maskId})`} />
      {boxes.map(({ key, ...box }) => <rect key={key} {...box} fill="none" stroke="#8274ff" strokeWidth="3" />)}
    </svg>
  );
}

export default function TutorialPage({ onOpenRecommendation }) {
  const [{ current, history }, setNavigation] = useState({ current: 0, history: [] });
  const [mode, setMode] = useState('open');
  const sceneRef = useRef(null);
  const screenRef = useRef(null);
  const imageRef = useRef(null);
  const preparedImageRef = useRef(null);
  const cardRef = useRef(null);
  const pageHeading = useRef(null);
  const cardHeading = useRef(null);
  const reopenButton = useRef(null);
  const completionHeading = useRef(null);
  const focusTarget = useRef('page');
  const maskId = useId();
  const step = steps[current];
  const capture = captures[step.source];
  const nextStep = steps.slice(current + 1).find(candidate => candidate.source !== step.source);
  const nextCaptureSrc = nextStep ? captures[nextStep.source].src : null;
  const isOpen = mode === 'open';
  const isLast = current === steps.length - 1;

  useEffect(() => {
    if (!isOpen || !nextCaptureSrc) {
      preparedImageRef.current = null;
      return;
    }

    const currentImage = imageRef.current;
    if (!currentImage) return;

    function prepareNextCapture() {
      if (preparedImageRef.current?.getAttribute('src') === nextCaptureSrc) return;

      const image = new Image();
      image.fetchPriority = 'low';
      image.src = nextCaptureSrc;
      preparedImageRef.current = image;
      image.decode().catch(() => {
        if (preparedImageRef.current === image) preparedImageRef.current = null;
      });
    }

    if (currentImage.complete && currentImage.naturalWidth > 0) {
      prepareNextCapture();
    } else {
      currentImage.addEventListener('load', prepareNextCapture, { once: true });
    }
    return () => currentImage.removeEventListener('load', prepareNextCapture);
  }, [isOpen, nextCaptureSrc]);

  const placeCard = useCallback(() => {
    const scene = sceneRef.current;
    const screen = screenRef.current;
    const card = cardRef.current;
    if (!scene || !screen) return;
    const dock = Boolean(isOpen && step.dock);
    scene.dataset.dock = String(dock);
    scene.dataset.float = 'false';
    if (dock && card) card.dataset.arrow = 'left';
    if (!card || dock || window.matchMedia('(max-width: 900px)').matches) return;

    const bounds = screen.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const width = clamp(Math.round(bounds.width * .29), 306, 350);
    scene.style.setProperty('--card-width', width + 'px');
    scene.dataset.float = 'true';
    const height = card.offsetHeight;
    const scaleX = bounds.width / capture.width;
    const scaleY = bounds.height / capture.height;
    const highlights = step.highlights.map(([x, y, width, height]) => [
      (x - capture.x) * scaleX, (y - capture.y) * scaleY, width * scaleX, height * scaleY,
    ]);
    const position = cardPosition(bounds, width, height, highlights, step.preferred);
    if (!position) {
      scene.dataset.float = 'false';
      scene.dataset.dock = 'true';
      card.dataset.arrow = 'left';
      return;
    }
    const offset = bounds.left - scene.getBoundingClientRect().left - scene.clientLeft;
    scene.style.setProperty('--card-x', position.left + offset + 'px');
    scene.style.setProperty('--card-y', position.top + 'px');
    pointCardAtHighlight(card, position, width, height, highlights);
  }, [capture, isOpen, step]);

  useLayoutEffect(() => {
    placeCard();
    window.addEventListener('resize', placeCard);
    return () => window.removeEventListener('resize', placeCard);
  }, [placeCard]);

  useLayoutEffect(() => {
    const targets = { page: pageHeading, card: cardHeading, reopen: reopenButton, completion: completionHeading };
    targets[focusTarget.current]?.current?.focus({ preventScroll: true });
    focusTarget.current = null;
  }, [current, mode]);

  function jump(next) {
    focusTarget.current = 'card';
    if (next === current && isOpen) {
      cardHeading.current?.focus({ preventScroll: true });
      focusTarget.current = null;
      return;
    }
    setNavigation(value => next === value.current ? value : {
      current: next,
      history: [...value.history, value.current],
    });
    setMode('open');
  }

  function goBack() {
    focusTarget.current = 'card';
    setNavigation({ current: history.at(-1), history: history.slice(0, -1) });
  }

  function dismiss() {
    focusTarget.current = 'reopen';
    setMode('closed');
  }

  function advance() {
    if (!isLast) {
      jump(current + 1);
      return;
    }
    focusTarget.current = 'completion';
    setMode('completed');
  }

  function reopen() {
    focusTarget.current = 'card';
    if (mode === 'completed') setNavigation({ current: 0, history: [] });
    setMode('open');
  }

  if (mode === 'completed') {
    return (
      <main className="tutorial-page" aria-labelledby="tutorial-completion-title">
        <section className="tutorial-completion">
          <div className="tutorial-completion-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 4 4L19 6" />
            </svg>
          </div>
          <p className="tutorial-completion-label">POPCAST · 공간 추천 사용법</p>
          <h1 id="tutorial-completion-title" tabIndex={-1} ref={completionHeading}>튜토리얼을 완료했어요</h1>
          <p>이제 팝업 조건을 입력하고 브랜드에 맞는 공간을 찾아보세요.</p>
          <div className="tutorial-completion-actions">
            <button className="tutorial-primary" type="button" onClick={onOpenRecommendation}>
              공간 추천 시작하기 <span aria-hidden="true">→</span>
            </button>
            <button className="tutorial-quiet" type="button" onClick={reopen}>튜토리얼 다시 보기</button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="tutorial-page" aria-labelledby="tutorial-title" onKeyDown={event => {
      if (event.key === 'Escape' && isOpen) dismiss();
    }}>
      <header className="tutorial-heading">
        <h1 id="tutorial-title" tabIndex={-1} ref={pageHeading}>공간 추천 사용법</h1>
        <div className="tutorial-heading-actions">
          {!isOpen && (
            <button className="tutorial-small-button" type="button" ref={reopenButton} onClick={reopen}>
              안내 다시 보기
            </button>
          )}
          <button className="secondary-button" type="button" onClick={onOpenRecommendation}>
            <span aria-hidden="true">←</span> 공간 추천으로 돌아가기
          </button>
        </div>
      </header>

      <nav className="tutorial-topics" aria-label="튜토리얼 목차">
        {topics.map(([index, name]) => (
          <button
            className="tutorial-topic" key={index} type="button"
            aria-current={step.group === index ? 'step' : undefined} onClick={() => jump(index)}
          >
            {name}
          </button>
        ))}
      </nav>

      <div
        className="tutorial-scene" ref={sceneRef} data-guide={isOpen ? 'open' : 'hidden'}
        style={{ '--image-ratio': capture.width / capture.height }}
      >
        <figure className="tutorial-screen" ref={screenRef} aria-label="POPCAST 배포 화면 캡처">
          <img
            ref={imageRef} src={capture.src} width={capture.width} height={capture.height} alt={step.alt}
            decoding="sync" onLoad={placeCard}
          />
          {isOpen && <Spotlight maskId={maskId} capture={capture} highlights={step.highlights} />}
        </figure>
        {isOpen && (
          <section className="tutorial-card" ref={cardRef} aria-labelledby="tutorial-card-title">
            <div className="tutorial-card-head">
              <p className="tutorial-step-count">{step.label} · {current + 1}/{steps.length}</p>
              <button className="tutorial-close" type="button" aria-label="안내 닫기" onClick={() => dismiss()}>×</button>
            </div>
            <h2 id="tutorial-card-title" tabIndex={-1} ref={cardHeading}>{step.heading}</h2>
            <ul>{step.copy.map((line, index) => <li key={index}>{line}</li>)}</ul>
            {current === 3 && (
              <div className="tutorial-branch">
                <button className="tutorial-small-button" type="button" onClick={() => jump(4)}>조건 변경 안내</button>
                <button className="tutorial-small-button" type="button" onClick={() => jump(6)}>두 공간 비교 안내</button>
              </div>
            )}
            <div className="tutorial-progress" aria-hidden="true">
              {steps.map(({ label }, index) => <span key={label} data-current={index === current ? '' : undefined} />)}
            </div>
            <div className="tutorial-card-actions">
              <button className="tutorial-secondary" type="button" onClick={goBack} disabled={!history.length}>이전</button>
              <button className="tutorial-primary" type="button" onClick={advance}>
                {isLast ? '완료' : '다음 →'}
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

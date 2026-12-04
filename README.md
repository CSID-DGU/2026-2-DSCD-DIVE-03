# POPCAST: 데이터 기반 팝업스토어 공간 추천 및 출점 의사결정 지원 시스템

## 2026-2 데이터사이언스캡스톤디자인 팀 DIVE

> **[서비스 바로가기 →](http://16.179.70.86/)**

## 💡 프로젝트 개요

**POPCAST**는 브랜드별 출점 조건과 선호도를 반영하여 적합한 팝업스토어 공간을 추천하고, 추천 근거 확인 및 대안 비교를 지원하는 데이터 기반 웹서비스입니다.

공간·상권·생활인구·교통·팝업 개최 이력과 브랜드의 이미지·텍스트 정보를 통합하여 후보 공간을 정량적으로 평가합니다. 사용자가 직접 설정한 평가요소의 우선순위와 중요도 차이를 CSR(Cardinal Sum Reciprocal) 가중치로 변환하여 브랜드별 맞춤형 추천 순위를 제공합니다.

단순 공간 탐색을 넘어 **조건 변경 시뮬레이션(What-if)**과 **공간별 장단점 비교(Trade-off)**를 통해 사용자가 다양한 출점 대안을 검토하고 합리적인 의사결정을 내릴 수 있도록 지원합니다.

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
- [참고 문헌](#참고-문헌)

---

## 👥 팀원 소개

| 팀원 | 역할 | 소속 |
|:---:|:---:|:---:|
| 안태영 | 팀장, 개발 | 동국대학교 DIVE |
| 문수경 | 기획, 개발 | 동국대학교 DIVE |
| 윤희원 | 기획, 개발 | 동국대학교 DIVE |

---

## 🚨 개발 배경

팝업스토어는 단기 판매 공간을 넘어 브랜드와 소비자가 직접 상호작용하는 오프라인 마케팅 채널로 확대되고 있습니다. 프로젝트 발표자료에 인용된 스위트스팟의 2025 팝업스토어 트렌드 리포트에 따르면, 2025년 오픈 팝업스토어는 3,371개로 전년 대비 약 96% 증가했습니다.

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
- 추천 공간 리스트, 지도, 평가요소별 점수 및 가중 기여도 제공

### 2. 조건 변경 시뮬레이션 (What-if)
- 기존 출점 조건 및 평가요소 중요도 변경
- 변경 전후 추천 후보 수, 상위 5개 공간의 순위 및 종합 점수 비교
- 출점 조건별 후보 수 변화 및 GPT-6 Luna 기반 변화 요인 설명
- 변경된 추천 결과를 적용하여 후속 의사결정 지원

### 3. 공간별 장단점 비교 (Trade-off)
- 추천 후보 중 선택한 두 공간의 기본 정보 및 종합 점수 비교
- 동일한 평가 기준의 적합도 점수 및 가중 기여도 비교
- 상대적 강점·약점과 GPT-6 Luna 기반 종합 비교 지원

### 4. 팝업 벤치마크 (Benchmark)
- 서울 7개 권역의 팝업 개최 이력 및 등록 대관 공간 현황 조회
- 권역별 주요 카테고리, 월별 개최 추이, 평균 운영 기간 및 대관료 확인
- 권역별 유동인구 특성과 공간 분포를 지도 및 차트로 시각화

### 5. 튜토리얼 (Tutorial)
- 팝업 조건 입력부터 추천 결과 확인, 조건 변경 및 두 공간 비교까지 단계별 사용법 안내
- 실제 서비스 화면을 활용한 가이드 제공

---

## 📸 서비스 화면

<!-- 서비스 화면 이미지는 docs/readme/에 저장합니다. -->

### 1. 기본 조건 입력

최대 예산, 운영 기간, 희망 지역, 희망 면적 및 브랜드 정보를 입력합니다.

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

<!-- 이번 첨부에 결과 화면이 없어 기존 dev 브랜치의 튜토리얼 이미지를 사용합니다. -->
<img src="https://raw.githubusercontent.com/CSID-DGU/2026-2-DSCD-DIVE-03/dev/frontend/src/assets/tutorial/deployment-hd/whatifResult.webp" alt="조건 변경 시뮬레이션 결과 화면" width="950" />

### 6. 공간별 장단점 비교 1 — 기본 정보 비교

두 공간의 이미지, 대관료, 면적, 인근 역 및 종합 추천 점수를 비교합니다.

<img src="docs/readme/06-tradeoff-overview.png" alt="공간별 장단점 비교 화면" width="950" />

### 7. 공간별 장단점 비교 2 — 평가 점수 및 상대적 강약점

항목별 평가 점수와 반영 점수를 비교하여 공간별 상대적 장단점을 파악합니다.

<img src="docs/readme/07-tradeoff-details.png" alt="공간별 평가 점수 및 장단점 비교" width="950" />

### 8. 팝업 벤치마크

서울 권역별 팝업 개최 현황, 월별 시즌성, 인기 카테고리 및 주요 유동인구 비율을 확인합니다.

<img src="docs/readme/08-benchmark.png" alt="팝업 벤치마크" width="950" />

### 9. 튜토리얼

실제 화면을 활용한 단계별 안내를 통해 공간 추천 및 비교 기능을 익힐 수 있습니다.

<img src="docs/readme/09-tutorial.png" alt="튜토리얼" width="950" />

> **서비스 바로가기:** [http://16.179.70.86/](http://16.179.70.86/)

---

## 🏗 시스템 아키텍처

### 전체 시스템 구성

<img src="docs/readme/architecture.png" alt="POPCAST 시스템 아키텍처" width="850" />

POPCAST는 AWS EC2의 Ubuntu 운영 환경에 React 프론트엔드와 FastAPI 백엔드를 배포하며, 공간 및 팝업 이력 데이터를 CSV 파일로 직접 조회합니다. 별도의 PostgreSQL 데이터베이스를 사용하지 않습니다. GPT-6 Luna는 브랜드·공간 특성 설명 생성 및 정량 분석 결과의 요약·설명에 활용하며, Trait 점수는 mDeBERTa-v3 NLI 모델로 산출합니다.

### 전체 파이프라인

```mermaid
flowchart TD
    A[사용자 출점 조건 및 추천 기준 입력] --> B[Hard Filter 후보 선별]
    B --> C[Soft Filter 적합도 산출]
    D[공간 및 상권 데이터 CSV] --> B
    D --> C
    E[브랜드 공식 홈페이지 URL] --> F[Firecrawl 및 GPT-6 Luna 기반 정보 수집·분석]
    F --> G[mDeBERTa-v3 NLI Trait Profile]
    G --> C
    H[평가요소 순위 및 중요도 차이] --> I[CSR 가중치 산출]
    C --> J[종합 점수 및 Ranking]
    I --> J
    J --> K[추천 결과 및 근거]
    K --> L[What-if 조건 변경]
    K --> M[Trade-off 두 공간 비교]
    L --> N[정량 결과 기반 AI 설명 GPT-6 Luna]
    M --> N
```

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

브랜드와 공간의 이미지·텍스트를 GPT-6 Luna로 분석한 뒤, mDeBERTa-v3 기반 NLI 모델의 함의 확률을 이용해 7개 Trait 점수를 산출합니다.

`spirited`, `trustworthy`, `upscale`, `stylish`, `well-organized`, `friendly`, `sentimental`

### 3. CSR 가중치 및 최종 Ranking

선택한 평가요소의 순위와 인접 중요도 차이(0: 비슷함, 1: 조금 더 중요함, 2: 더 중요함, 3: 훨씬 더 중요함)를 CSR 가중치로 변환합니다.

$$p_1=1,\quad p_{r+1}=p_r+s_r,\quad Q=1+\sum_{r=1}^{m-1}s_r$$

$$u_i=\frac{1}{p_i}+\frac{Q+1-p_i}{Q},\qquad w_i=\frac{u_i}{\sum_j u_j}$$

평가요소별 적합도 점수 $S_i(v)$와 가중치 $w_i$를 결합하여 공간별 최종 점수를 산출하고 내림차순으로 정렬합니다.

$$\operatorname{Score}(v)=100\sum_{i=1}^{m}w_iS_i(v)$$

---

## 🔧 기술 스택

| 분야 | 기술 스택 |
|---|---|
| Frontend | ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) JavaScript |
| Backend | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) Uvicorn |
| AI / NLP | GPT-6 Luna, mDeBERTa-v3 NLI, PyTorch, Hugging Face Transformers |
| Web Crawling | Firecrawl API |
| Recommendation | Hard Filter, Soft Filter, CSR Weighting, Weighted Ranking |
| Data | CSV, Pandas, NumPy |
| Map | Kakao Maps API, Leaflet, OpenStreetMap |
| Infrastructure | AWS EC2, Ubuntu |
| Version Control | Git, GitHub |

---

## 📂 폴더 구조

```text
2026-2-DSCD-DIVE-03/
├── README.md
├── .env.example
├── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/       # 조건 입력, 추천 결과, What-if, Trade-off
│   │   ├── pages/            # 팝업 벤치마크 등 페이지
│   │   ├── services/         # API 연동
│   │   ├── assets/           # 화면 및 튜토리얼 리소스
│   │   └── mocks/            # Mock 데이터
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI 진입점
│   │   ├── api/              # 추천·What-if·Trade-off·Benchmark API
│   │   ├── schemas/          # 요청 및 응답 스키마
│   │   └── services/         # 비즈니스 로직 및 데이터 처리
│   ├── tests/
│   └── requirements.txt
├── ml/
│   ├── brand/                # 브랜드 정보 수집 및 Trait 분석
│   ├── recommendation/       # 추천 알고리즘
│   └── requirements-brand.txt
├── data/
│   ├── popup_spaces.csv
│   └── popup_history.csv
├── docs/
│   ├── CONTRIBUTING.md
│   └── readme/               # README 이미지 (추가)
└── .github/                  # 협업 템플릿
```

---

## 🚀 설치 및 실행

### 사전 요구사항

- Python 3.12 이상
- Node.js 20.19+ 또는 22.12+ (Vite 호환 버전)
- OpenAI API Key, Firecrawl API Key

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
Copy-Item .env.example .env
```

macOS/Linux에서는 `python3.12 -m venv backend/.venv`, `source backend/.venv/bin/activate`, `cp .env.example .env`를 사용합니다.

루트 `.env` 설정:

```dotenv
OPENAI_API_KEY=your-openai-api-key
FIRECRAWL_API_KEY=your-firecrawl-api-key
POPCAST_NLI_DEVICE=cpu
POPCAST_SPACE_CSV=data/popup_spaces.csv
```

실제 API 키는 GitHub에 커밋하지 않습니다. 브랜드 분석 첫 실행 시 NLI 모델 다운로드 및 로딩이 필요할 수 있습니다.

### 3. 백엔드 실행

저장소 최상위에서 실행합니다.

```bash
python -m uvicorn app.main:app --app-dir backend --port 8000
```

현재 `dev`의 벤치마크 요청은 8000번 포트를 참조합니다. 기존 환경에서 8001번도 필요할 경우 별도 터미널에서 동일한 가상환경을 활성화한 후 다음 명령을 실행합니다.

```bash
python -m uvicorn app.main:app --app-dir backend --port 8001
```

### 4. 프론트엔드 실행

새 터미널에서 다음 명령을 실행합니다.

```bash
cd frontend
npm ci
```

실제 백엔드 API를 사용하려면 `frontend/.env.local`에 다음을 설정합니다.

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_USE_MOCK_RECOMMENDATIONS=false
VITE_USE_MOCK_WHAT_IF=false
VITE_USE_MOCK_TRADE_OFF=false
```

```bash
npm run dev
```

| 서비스 | 주소 |
|---|---|
| Frontend | http://localhost:5173 |
| Backend Health | http://127.0.0.1:8000/health |
| Swagger UI | http://127.0.0.1:8000/docs |
| 배포 서비스 | http://16.179.70.86/ |

브랜드 처리 상세 내용은 [브랜드 분석 가이드](ml/brand/README.md)를 참고하세요.

## API

| Method | Endpoint | 기능 |
|---|---|---|
| GET | `/health` | 서버 상태 확인 |
| POST | `/recommendations` | 맞춤형 공간 추천 |
| POST | `/analyses/what-if` | 조건 변경 시뮬레이션 |
| POST | `/analyses/trade-off` | 두 공간 비교 |
| GET | `/api/benchmark/...` | 팝업 벤치마크 데이터 조회 |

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
- 5명 평가자 모두 목표를 달성했으며, POPCAST의 평균 Precision@7은 **0.9010**으로 SR 대비 **11.72%p** 높았습니다.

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

모든 평가자가 목표 기준인 70점을 상회했습니다. 위 성과는 프로젝트 자체 평가 결과이며, 전문가 표본이 4인이라는 점에서 일반화에는 한계가 있습니다.

### 기대 효과

- **공간 탐색 효율 향상:** 여러 데이터와 출점 조건을 통합하여 후보 공간 탐색 지원
- **브랜드 맞춤형 추천:** 브랜드 특성과 사용자 선호도에 따른 공간 순위 제공
- **추천 투명성 강화:** 평가 점수와 가중 기여도 확인을 통한 추천 근거 이해
- **의사결정 지원:** 조건 변경과 후보별 장단점 비교를 통한 대안 검토

본 서비스는 공간 선정 의사결정을 지원하며, 실제 대관 예약·계약 대리 또는 예상 매출 및 성공 여부 예측을 제공하지 않습니다.

---

## 참고 문헌

- Alexander, B., Nobbs, K., & Varley, R. (2018). The growing permanence of pop-up outlets within the international location strategies of fashion retailers. *International Journal of Retail & Distribution Management, 46*(5), 487–506.
- Danielson, M., & Ekenberg, L. (2017). A robustness study of state-of-the-art surrogate weights for MCDM. *Group Decision and Negotiation, 26*(4), 677–691.
- Chergui, Z., & Jiménez-Martín, A. (2024). An analysis comparing the step-wise weight assessment ratio analysis (SWARA) and the cardinal sum reciprocal (CSR) weighting methods based on simulation techniques. *FLINS-ISKE 2024*, 211–218.
- Chen, L., & Pu, P. (2010). User evaluation framework of recommender systems. *Workshop SRS*.
- Pu, P., Chen, L., & Hu, R. (2011). A user-centric evaluation framework for recommender systems. *Proceedings of the Fifth ACM Conference on Recommender Systems*, 157–164.
- Brooke, J. (1996). SUS: A “quick and dirty” usability scale. *Usability Evaluation in Industry*, 189–194.
- 스위트스팟. (2025). 2025 팝업스토어 트렌드 리포트.

---

## GitHub Collaboration

브랜치, 커밋, Issue 및 PR 규칙은 [CONTRIBUTING.md](docs/CONTRIBUTING.md)를 참고하세요.

## 📄 프로젝트 안내

본 프로젝트는 동국대학교 2026학년도 2학기 데이터사이언스캡스톤디자인 수업에서 개발되었습니다.

## 📬 문의

프로젝트 관련 문의 및 개선 제안은 [GitHub Issues](https://github.com/CSID-DGU/2026-2-DSCD-DIVE-03/issues)를 통해 등록해주세요.

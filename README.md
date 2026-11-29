# 김은지 개발 포트폴리오 · 중간 제출

## 1. 프로젝트 소개

2026학년도 2학기 고급 웹프로그래밍 수업의 개인 개발 포트폴리오입니다. 스마트시티학과에서의 학습 내용과 수업에서 구현한 프로젝트를 소개합니다. 중간 제출 범위는 공통 레이아웃, 다섯 페이지, 소개·활동·경력 탭, 프로젝트 필터와 상세 화면, 기본 반응형 UI입니다.

| 메뉴 | 경로 | 내용 |
| --- | --- | --- |
| Home | `/` | 한 줄 소개, 관심 분야, 프로필 영역, 기술 스택, 대표 프로젝트 |
| About Me | `/introduction` | 프로필과 자기소개 탭 |
| Projects | `/project` | 유형·기술별 필터와 최대 네 개의 프로젝트 카드 |
| Activities | `/contest` | 공모전 및 해커톤, 캡스톤 디자인, 교내 및 대외활동 |
| Career | `/career` | 아르바이트 및 인턴, 봉사활동 및 교육·연수, 자격증 및 기타 역량 |

프로젝트 카드를 선택하면 `/project/:projectId`에서 전체 기술 목록과 주요 기능, 담당 역할, 배운 점을 볼 수 있습니다. 주소를 직접 입력해도 상세가 열립니다.

## 2. 사용 기술

React 19와 JavaScript·JSX로 화면을 작성했습니다. React Router DOM 6의 `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`를 사용합니다. 앱은 Vite로 실행하고 빌드합니다. CSS3의 Flexbox는 내비게이션과 배지에, CSS Grid는 카드·프로필·상세 레이아웃에 사용합니다. 콘텐츠는 `db.json`에서 관리합니다.

## 3. 설치 및 실행

Vite를 실행하려면 Node.js 20.19 이상(20.x) 또는 22.12 이상이 필요합니다. 이 프로젝트는 Node.js 24.14.0과 npm 11.9.0으로 확인했습니다. 터미널에서 `중간 제출` 폴더를 열고 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시된 주소로 접속합니다. 기본 주소는 `http://localhost:5173/`입니다. 아래 명령은 배포용 빌드와 로컬 빌드 미리보기입니다.

```bash
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 정적 서버에 배포할 때는 상세 URL을 새로고침해도 열리도록 `/project/readygo` 같은 앱 경로에 `index.html`을 돌려주는 SPA 폴백을 설정합니다.

## 4. 디렉터리 구조

```text
중간 제출/
├── public/img/           # 사진과 실행 화면을 추가할 위치
├── src/
│   ├── components/       # 레이아웃, 탭, 카드, 배지, 타임라인
│   ├── pages/            # URL별 페이지 및 찾을 수 없는 페이지 처리
│   ├── sections/
│   │   ├── introduction/ # 프로필과 자기소개 패널
│   │   ├── project/      # 프로젝트 목록과 상세 데이터 조회
│   │   ├── contest/      # 활동 목록과 빈 상태
│   │   └── career/       # 경험 타임라인과 빈 상태
│   ├── data/             # db.json과 데이터 조회 함수
│   ├── styles/           # 공통 레이아웃, 페이지, 대체 이미지 스타일
│   ├── App.jsx           # 라우트 정의
│   ├── App.css           # 기본 스타일과 색상 변수
│   └── main.jsx          # React 앱 진입점
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 5. 주요 컴포넌트

| 컴포넌트 | 역할 |
| --- | --- |
| `Layout`, `Header`, `Navigation`, `Footer` | 메뉴, 본문 영역, 하단 정보를 공통으로 표시합니다. `Outlet` 위치에 현재 페이지를 렌더링합니다. |
| `TabMenu` | 탭 이름과 선택 상태를 받아 버튼 및 본문을 연결합니다. 클릭, 방향키, Home·End로 탭을 이동합니다. |
| `ProjectGrid`, `ProjectCard` | 홈과 프로젝트 페이지에서 같은 카드 목록을 렌더링합니다. 카드 전체를 상세 링크로 사용합니다. |
| `ProjectDetails`, `ProjectDetail` | URL에서 ID를 읽어 데이터를 찾고, 상세 컴포넌트에 전달합니다. |
| `ProfileVisual`, `ProjectCover`, `ImageWithFallback` | 실제 이미지가 있으면 불러오고, 미등록·로딩 실패 시 이니셜 또는 CSS 개념 이미지를 표시합니다. |
| `SkillBadge`, `TimelineItem`, `EmptyState` | 기술 태그, 시간순 경험 항목, 데이터와 결과가 없는 화면을 표시합니다. |

## 6. React 코드와 동작 원리

- **함수형 컴포넌트와 JSX**. `Home.jsx`는 소개문, 기술 목록, 대표 프로젝트를 조합합니다. `.map()`은 항목마다 JSON의 고유 `id`를 `key`로 사용합니다.
- **`useState`, Props, `onClick`**. `Introduction.jsx`가 `selectedTab`을 보관합니다. 부모의 선택값과 `setSelectedTab`을 `TabMenu`에 전달합니다. 클릭 또는 키보드 입력 후 선택값이 바뀌면 부모가 새 탭 내용을 렌더링합니다. 활동과 경력에서도 같은 컴포넌트를 사용합니다.
- **`onChange`와 `filter()`**. `Project.jsx`의 유형 버튼과 기술 셀렉트가 각각 상태를 갱신합니다. `filter()`는 두 조건을 모두 만족하는 프로젝트만 반환합니다. 결과가 없으면 초기화 버튼이 있는 메시지를 표시합니다. 목록 페이지를 상세 라우트의 부모로 두어 상세를 열었다 돌아와도 필터 상태가 유지됩니다.
- **`useEffect`와 라우팅**. `App.jsx`에서 다섯 페이지와 상세 경로를 연결합니다. `Navigation`의 `NavLink`는 현재 메뉴를 강조합니다. `Layout.jsx`는 경로가 바뀔 때 `useEffect`로 문서 제목을 갱신하고, 페이지 이동 시 본문에 초점을 옮기고 화면을 위로 이동합니다.
- **데이터와 화면 출력**. `portfolio.js`가 JSON을 읽고 기술 ID를 배지 데이터로 찾습니다. `ProjectCard`와 `ProjectDetail`은 같은 프로젝트 객체를 Props로 받습니다. `ExperienceTimeline`은 날짜 문자열을 사용해 경험을 최신순으로 정렬합니다.

## 7. 데이터 수정 방법

기본 정보는 [db.json](src/data/db.json)에서 수정합니다. 중간 제출에는 기존 9주차 개인 포트폴리오의 이름, 학교, 학과, 학년 및 이메일을 사용했습니다. 학교 이메일을 변경하려면 `profile.email`을 수정합니다. 자기소개는 기존 학습 기록과 작업물을 바탕으로 정리한 초안입니다. 계기나 목표의 표현은 `profile.introduction`, 첫 화면 문구는 `profile.headline`과 `profile.summary`에서 편집할 수 있습니다.

| 항목 | 필드와 수정 방법 |
| --- | --- |
| `profile` | `name`, `initials`, `school`, `department`, `year`, `email`, `image`, `headline`, `summary`, `interests`, `homeSkills`, `introduction`을 수정합니다. |
| `skills` | `id`, `name`, `symbol`, `description`을 추가합니다. 다른 데이터에서 기술 이름 대신 `id`를 참조합니다. |
| `projects` | `id`, `title`, `type`, `period`, `course`, `summary`, `skillIds`, `image`, `cover`, `features`, `role`, `learning`, `link`를 채웁니다. 배열의 앞 네 개가 표시되고, 홈은 그중 앞 세 개를 사용합니다. 유형 `type`은 `projectTypes`의 `id`와 일치시킵니다. |
| `activities` | `id`, `category`, `title`, `period`, `description`, `role`, `outcome`을 추가합니다. `category`는 `activityCategories`에 있는 ID를 사용합니다. |
| `career` | `id`, `category`, `date`, `period`, `title`, `context`, `description`을 추가합니다. `date`는 정렬용으로 `YYYY`, `YYYY-MM` 또는 `YYYY-MM-DD`를 사용하고, `period`에는 표시할 기간을 씁니다. `category`는 `careerCategories`의 ID를 사용합니다. |

- 사진을 추가하려면 `public/img/`에 파일을 넣고 `image`를 `/img/profile.jpg`처럼 설정합니다. `null`이면 대체 이미지가 표시됩니다. 프로젝트별 `cover`는 `portfolio`, `grades`, `terminal` 가운데 선택할 수 있으며, 다른 값이면 범용 코드 이미지가 표시됩니다.
- GitHub 또는 결과 주소가 생기면 `link`를 `{ "url": "https://…", "label": "GitHub에서 보기", "kind": "external" }` 형식으로 넣습니다. 사이트 내부는 `kind`를 `internal`로 설정합니다. 주소가 없는 프로젝트는 `null`을 사용합니다.
- 예시 프로젝트나 활동은 항목에 `"isExample": true`를 넣어 화면에서 예시로 표시할 수 있습니다. 현재 세 프로젝트는 9주차 포트폴리오, 과제 1 학생 성적 관리, `ReadyGo.java`와 `개발문서.md`에서 확인한 수업 작업물입니다. 일부 작업은 달력 날짜 대신 확인할 수 있는 과제·주차로 기간을 표시합니다. 공모전·수상·경력은 확인된 기록이 없는 영역을 비워 두었으며, 기타 역량 탭에는 React 수업 실습을 등록했습니다.
- 브라우저 탭의 첫 HTML 설명을 수정하려면 `index.html`의 `description`과 `title`을 편집합니다. 페이지 이동 후의 제목은 `Layout.jsx`에서 데이터와 경로로 구성합니다.

## 8. 수업 예제 대비 차별점

| 9주차 예제에서 참고한 점 | 중간 제출에 적용한 내용 |
| --- | --- |
| 상위 메뉴와 소개·프로젝트·활동·경력 경로 | 모든 경로에서 공통 레이아웃 유지, 현재 메뉴 강조, 상세 URL 직접 열기 |
| 세부 화면을 버튼으로 교체 | 하나의 `TabMenu`를 재사용하고 선택 상태 및 키보드 이동을 연결 |
| 배열에서 세부 항목을 불러옴 | JSON 데이터로 카드와 상세를 만들고, 유형과 기술로 필터링 |
| 경력과 활동을 섹션별로 표시 | 확인된 경험은 시간순 타임라인에 표시하고, 빈 항목에는 안내를 제공 |

## 9. 중간 제출 구현 범위

- 다섯 페이지 및 상세 라우팅, 공통 헤더·메뉴·푸터
- 소개·활동·경력의 세부 탭과 기술 배지, 카테고리별 빈 상태
- JSON 기반 프로젝트 카드, 유형·기술 조합 필터, 상세 화면
- 실제 수업 작업물 세 건과 경험 타임라인, 이미지 대체 영역
- 밝은 배경, 네이비 본문과 보라색 포인트, 데스크톱·모바일 반응형 레이아웃

### 실행 검증 결과

`npm install`, `npm run dev`, `npm run build`를 확인했습니다. 개발 서버와 프로덕션 미리보기 서버는 다섯 페이지 경로와 상세 주소에 HTTP 200으로 응답했습니다. 빌드된 앱을 DOM 테스트 환경에서 실행해 메뉴 이동과 현재 메뉴 강조, 탭 클릭·키보드 조작, 필터 조합·초기화, 상세 조회·복귀, 빈 상태, 타임라인, 이미지 오류 대체 표시를 확인했습니다. 모바일 반응형 분기점이 빌드된 CSS에 포함된 것을 확인했습니다. 실제 모바일 브라우저의 렌더링 확인은 실행 환경의 브라우저 접근 제한으로 남아 있습니다.

### 3~5분 실행 영상 구성

1. 30초 동안 Home에서 프로젝트 목적, 기술 스택, 대표 작업물을 소개합니다.
2. 45초 동안 About Me에서 프로필과 자기소개를 전환하고 `TabMenu`에 전달하는 Props를 보여 줍니다.
3. 75초 동안 Projects에서 유형과 기술을 함께 고르고, ReadyGo 상세를 열었다 목록으로 돌아옵니다. `filter()`와 중첩 라우트를 설명합니다.
4. 45초 동안 Activities의 빈 탭과 Career의 기타 역량 타임라인을 보여 줍니다.
5. 45초 동안 화면 폭을 줄여 카드 배치를 보여 주고, `db.json`에서 내용을 고치는 위치와 최종 개선 항목을 소개합니다.

## 10. 최종 제출까지의 추가 개발 계획

1. 다크 모드와 사용자 설정 저장을 추가합니다.
2. 프로젝트별 실제 실행 이미지, 구현 과정, 확인된 결과물 링크를 보강합니다.
3. 프로젝트 검색과 추가 정렬 옵션을 넣습니다.
4. 상세 화면에 프로젝트 이미지 갤러리를 추가합니다.
5. 화면 전환과 세부 인터랙션을 다듬습니다.
6. 모바일 실기기와 보조 기술을 기준으로 레이아웃과 접근성을 최적화합니다.
7. 최종 결과보고서와 3~5분 실행 영상을 제작합니다.

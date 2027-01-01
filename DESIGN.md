# EUNJI Portfolio Design System

`feat/resume-portfolio`(2026-11-11)부터 적용하는 개발자 이력서형 시각 언어다. main에 병합되기 전까지는 main의 실제 코드가 production 기준이다.

## 방향

"일하는 방식을 다듬는 Clinical DM". 실제 개발자들이 제출하는 이력서 포트폴리오처럼 **깔끔하고 단정한 전문가 톤**을 쓴다.

- 흰 바탕, 진한 남색 글자, 회색 선
- 시그니처 색은 연보라 하나 (배경·태그는 옅은 연보라, 글자·버튼은 읽히도록 한 단계 진한 연보라)
- 글꼴은 Pretendard 하나로 통일 (날짜·번호는 고정폭 숫자로 정렬)
- 장식, 그라데이션, 큰 그림자, 과한 motion 없음

## 토큰

`src/styles/tokens.css`가 기준이다. 색은 연보라 계열 `--accent`(#6a55a6, 흰 바탕 대비 약 5.6:1), `--accent-soft`(#f3f0fb), `--accent-line`(#d9d0f0), `--accent-wash`(#fbfaff)만 포인트로 쓰고, 나머지는 `--text`, `--text-2`, `--text-3`, `--line`, `--surface`로 표현한다. 새 색을 하드코딩하지 않는다.

글꼴: Pretendard Variable 하나만 쓴다(npm 패키지로 사이트에 포함, 외부 글꼴 서버 호출 없음). 라벨은 굵기·자간으로, 날짜·번호는 `font-variant-numeric: tabular-nums`로 구분한다. 코드식 고정폭 글꼴은 쓰지 않는다. 화면의 글자는 12px보다 작게 하지 않는다.

## 레이아웃

- 데스크톱(>960px): 왼쪽 320px 사이드바(아바타, 이름, 직함, 한 줄 소개, 섹션 목차, 이메일)가 고정되고 오른쪽 760px 본문이 스크롤된다. 홈에서는 스크롤 위치에 따라 목차가 강조된다.
- 960px 이하: 사이드바가 위로 올라가고 목차는 줄바꿈되는 가로 목록이 된다. 640px 이하에서는 사이드바 한 줄 소개를 숨긴다.
- 최소 폭 320px, 가로 스크롤 없음.
- 사이트는 두 영역이다(2026-11-12).
  - 홈: About(소개, DM 전주기 흐름, EDC 목록) → Results(자동화와 QC 성과) → Projects(공부 / 제품 / 그 밖에) → Awards → How I work → Career(요약, 이력서 링크) → Contact.
  - `/resume`(이력서): 사이드바 없는 이력서 페이지(A4 2쪽 이내). 요약·DM 전주기 흐름·EDC 목록·숫자 3칸·경력·역량·업무 경험·대표 프로젝트(DDF Knowledge, Nia World 순서). A4 인쇄와 "PDF로 저장"(브라우저 인쇄)을 지원한다. 채용 담당자에게는 이 주소를 보낸다.
  - `/resume/en`(영문 이력서): 같은 레이아웃과 같은 사실을 영어로 쓴다. 문구는 `src/content/resume.en.ts`에 있고, 경력은 업무별 목록으로 보여준다. 두 이력서는 위쪽 링크로 오간다.

- 홈 첫 화면(2027-01-02): 임상 데이터관리 경력이 먼저다. 제목, 소개 두 줄, 주 버튼 하나("이력서 보기")와 보조 버튼, 전주기 흐름, EDC 목록. 프로젝트 그림은 첫 화면에 두지 않는다.
- 성과(2027-01-02): 숫자 → 이름 → 문제, 한 일, 범위. 이력서에 있는 사실과 숫자만 쓴다(`src/content/results.ts`).
- 프로젝트는 카드와 상세 페이지 모두 문제 → 역할 → 해결 → 데모 → 진행 상태 순서다. 카드에서는 진행 상태를 배지로 보여준다. 공개 화면이 없으면 없다고 적는다.
- 아직 출시하지 않은 업무 도구는 사이트와 이력서에 싣지 않는다(2026-12-27 사용자 결정). 옛 주소는 `/projects`로 보낸다.
- 프로젝트 목록 카드: 라벨 → 제목 → 상태 배지(제작 중, 사용하며 개선 중 등) → 요약 → 문제, 역할, 해결, 데모. 공개 캡처가 있으면 오른쪽에 작은 그림.
- 프로젝트 상세(2026-12-27): 한눈에 보기 → DM 업무와 연결되는 표 → 설명 → 안내 → 같이 보면 좋은 페이지 순서. 앱 화면은 실기기 캡처이거나, 예시 데이터로 다시 그린 경우 캡션에 그렇게 적는다.
- 960px 이하 상단 메뉴는 Results와 How I work를 빼고 5개만 두며, 넘치면 오른쪽이 흐려진다.
- 이력서 위쪽에는 "← 포트폴리오 홈"과 "프로젝트 보기"를 함께 둔다.

## 컴포넌트

- `Sidebar`, `SiteFooter` (`src/components/Sidebar.tsx`)
- `ClinicalExperience` (`src/components/ClinicalExperience.tsx`): DM 전주기 흐름과 EDC 목록. 홈 About, `/work/clinical-data`, 두 이력서가 `src/content/clinical.ts` 하나를 같이 쓴다.
- `EntryList`, `ProjectGroups`, `AlsoList`, `Chips` (`src/components/EntryList.tsx`)
- 목록형 행은 `.row-list`(날짜 열 + 내용 열)를 재사용한다.

## Motion

hover 색·테두리 변화와 화살표 3px 이동 정도만 쓴다(150–200ms). `prefers-reduced-motion`이면 전환과 부드러운 스크롤을 끈다.

## 아바타

사용자가 고른 노트북 작업 캐릭터를 64px 원형으로만 쓴다(`public/images/eunji-avatar-720.webp`). 원본 PNG는 레포에 넣지 않는다.

import { automation, standardizationItems } from './work';

export type PortfolioEntry = {
  slug: string;
  kind: 'work' | 'projects';
  group?: 'tools' | 'products';
  number: string;
  title: string;
  label: string;
  summary: string;
  tags: string[];
  sections: { title: string; body: string }[];
  note: string;
};

export const portfolio: PortfolioEntry[] = [
  {
    slug: 'clinical-data', kind: 'work', number: '01',
    title: 'Clinical Data & Standardization', label: 'CLINICAL DATA / SYSTEMS',
    summary: '흩어진 업무 기준을 정리하고, 함께 사용할 수 있는 문서와 검증 로직으로 만듭니다.',
    tags: ['Clinical Data', 'SOP / Manual', 'DVS Logic'],
    sections: standardizationItems.map(item => ({ title: item.title, body: item.body })),
    note: '회사 내부 문서, 실제 Study 정보, 세부 검증 Logic과 사내 템플릿은 공개하지 않습니다.',
  },
  {
    slug: 'automation', kind: 'work', number: '02', title: automation.title,
    label: 'EXCEL / WORKFLOW', summary: automation.body,
    tags: ['Excel', 'Automation', 'Workflow Design'],
    sections: automation.notes.map((body, index) => ({
      title: ['반복 입력 줄이기', '수정에 유연한 흐름', '확인 지점 명확히 하기'][index], body,
    })),
    note: '업무에서 접근한 방식만 소개합니다. 실제 업무 데이터, 수식과 사내 템플릿은 공개하지 않습니다.',
  },
  {
    slug: 'dm-office', kind: 'projects', group: 'tools', number: '01',
    title: 'DM Office', label: 'CLINICAL DM / OFFICE ADD-IN',
    summary: 'Excel과 Word에서 반복하던 문서 작업을 내 업무 순서에 맞춰 리본 버튼으로 묶은 로컬 VBA 애드인입니다.',
    tags: ['Excel', 'Word', 'VBA · Ribbon'],
    sections: [
      { title: 'Excel: 위쪽 정렬부터 변경 표시까지', body: '긴 설명이 들어간 시트는 위쪽 정렬 버튼으로 정리하고, 표 테두리는 선택한 표에만 적용합니다. 변경된 문구는 원문에 취소선을, 새 문구에 빨간색을 표시해 나란히 확인할 수 있게 했습니다.' },
      { title: 'Word: 자주 쓰는 서식을 리본에', body: '제목과 본문 스타일, 표 삽입과 서식, 목차와 필드 업데이트를 한 탭에 모았습니다. 문서를 작성하던 창에서 필요한 기능을 바로 고를 수 있습니다.' },
      { title: '반복 작업은 버튼으로, 검토와 저장은 사람에게', body: '별도 웹 서비스나 AI 호출 없이 데스크톱 Office에서 실행되도록 만들었습니다. 변경 표시 도구는 파일을 자동 저장하지 않아 검토 후 저장할 수 있습니다.' },
    ],
    note: 'R71 Windows 테스트용 빌드입니다. 리본 구조와 버튼 연결 등 정적 검사 13개가 통과했습니다. Windows Office에서 설치와 버튼 동작은 아직 검증하지 않았습니다. 회사 문서와 실제 과제 데이터는 공개하지 않습니다.',
  },
  {
    slug: 'dm-skills', kind: 'projects', group: 'tools', number: '02',
    title: 'DM Skills', label: 'DM WORK / AI SKILLS',
    summary: '변수 이름 추천, 쿼리 문구 작성, 문서 검토에 같은 기준을 적용하도록 임상시험 DM 업무를 AI 스킬로 정리했습니다.',
    tags: ['Clinical DM', 'CDASH · SDTM', 'AI Skills'],
    sections: [
      { title: '무엇을 담았나', body: 'CRF 변수 코드 추천(CDASH·SDTM 우선), DM 문서 검토, Query Message 작성, EDC 변경 절차 점검, UAT 스크립트와 결과 정리, 주간 보고처럼 실제로 자주 하는 일을 스킬 단위로 나눴습니다.' },
      { title: '공개 표준을 기준으로', body: 'CDISC 같은 공개 표준과 일반적인 DM 절차를 기준으로 삼았습니다. AI는 초안을 만들고, 최종 확인과 판단은 사람이 합니다.' },
    ],
    note: '실제 과제 정보와 사내 문서는 이 페이지에 공개하지 않습니다.',
  },
  {
    slug: 'dm-tool', kind: 'projects', group: 'tools', number: '03',
    title: 'DM Tool', label: 'DM WORK / DESKTOP TOOL',
    summary: '검증 규칙과 데이터 정의서를 대조해 차이가 나는 항목을 표로 보여주는 데스크톱 도구입니다.',
    tags: ['Tauri', 'Rust', 'Anonymization'],
    sections: [
      { title: '규칙으로 찾을 수 있는 건 먼저 찾기', body: 'DVS와 DB Spec 사이의 차이처럼 규칙으로 확인할 수 있는 것은 도구가 먼저 찾아 표로 보여줍니다. 문서 수정은 사람이 직접 합니다.' },
      { title: '가리고 되돌리는 익명화', body: '과제명, 약물명, 사람 이름 같은 값을 자동으로 가렸다가 결과를 받은 뒤 원래 값으로 되돌리는 익명화 기능을 Rust로 만들었습니다. 기능 검증은 가상 문서로 합니다.' },
      { title: '검토와 수정은 구분', body: '비교 결과는 검토 자료로 사용하고, 원본이나 사내 양식을 자동으로 변경하지 않습니다.' },
    ],
    note: '현재 제작 중인 개인 프로젝트입니다. 화면 시연과 기능 검증은 가상 문서로 합니다.',
  },
  {
    slug: 'ddf-knowledge', kind: 'projects', group: 'tools', number: '04',
    title: 'DDF Knowledge', label: 'STANDARDS / LEARNING',
    summary: '임상시험 데이터 표준을 다시 찾기 쉽게, CDISC·DDF·USDM·ICH M11의 출처와 버전을 기록한 색인입니다.',
    tags: ['CDISC', 'DDF · USDM', 'ICH M11'],
    sections: [
      { title: '공부하면서 만든 지도', body: '외부 레포는 복사하지 않고 용도, 라이선스, 확인한 커밋만 목록으로 관리하다가 필요할 때 내려받습니다.' },
      { title: '출처를 남기는 습관', body: '보관하는 파일마다 원본 주소, 체크섬, 받은 날짜를 함께 기록합니다.' },
    ],
    note: '개인 학습용 색인이라 레포는 비공개로 둡니다.',
  },
  {
    slug: 'aka', kind: 'projects', group: 'products', number: '01',
    title: 'AKA', label: 'PERSONAL PRODUCT / ANDROID',
    summary: '일정과 메모를 휴대폰 안의 AI로 분류해, 흩어진 생활 기록을 주제별로 다시 찾는 Android 앱입니다.',
    tags: ['React Native · Expo', 'On-device AI', 'Android'],
    sections: [
      { title: '기록에서 흐름으로', body: '하루의 기록을 주제와 흐름으로 묶고, 삶의 다섯 영역으로 나눈 트리로 보여줍니다.' },
      { title: '휴대폰 안에서 도는 AI', body: '작은 언어 모델을 기기에서 직접 돌리고, 모델이 약한 부분은 한국어 규칙 기반 파서로 보완했습니다.' },
      { title: '일상에 붙는 기능', body: '공휴일에 맞춰 옮겨지는 업무 루틴, 일정 동기화, Android 홈 화면 위젯을 만들었습니다.' },
    ],
    note: '현재 제작 중인 개인 프로젝트입니다. 공개 가능한 화면과 상세 제작 기록을 준비하고 있습니다.',
  },
  {
    slug: 'mukalang', kind: 'projects', group: 'products', number: '02',
    title: '무카랭', label: 'PERSONAL PRODUCT / LANGUAGE LEARNING',
    summary: '매일 영어 패턴 두 개와 표현 하나를 연습하는 언어 학습 앱입니다. 학습용 AI는 기기 안에서 실행합니다.',
    tags: ['React Native · Expo', 'On-device AI', 'Language Learning'],
    sections: [
      { title: '단계별 패턴 노트', body: '일상에서 쓰는 영어 패턴을 단계별로 쌓을 수 있게 패턴 노트를 만들고 있고, 일본어 문법 노트와 내 카드도 함께 둡니다.' },
      { title: '주제가 있는 연습', body: '홈에서 주간 테마에 맞춘 오늘의 추천 연습을 보여줍니다.' },
      { title: '무료로, 기기 안에서', body: '유료 AI API를 쓰지 않고, 학습용 AI는 기기 안에서 돌아가도록 만들고 있습니다.' },
    ],
    note: '현재 제작 중인 개인 프로젝트입니다. 공개 가능한 화면과 상세 제작 기록을 준비하고 있습니다.',
  },
  {
    slug: 'nia-world', kind: 'projects', group: 'products', number: '03',
    title: 'Nia World', label: 'PERSONAL PRODUCT / ANDROID',
    summary: '여러 AI 비서의 의견을 한 업무방에서 모으고, 휴대폰에서 대화와 진행 상황을 확인하는 개인용 앱입니다.',
    tags: ['Android', 'Capacitor', 'AI Collaboration'],
    sections: [
      { title: '앱을 오가지 않고 의견 모으기', body: '공용 업무방에 주제를 올리고, 필요한 비서를 불러 각자 다른 자료나 의견을 모으는 흐름을 만들었습니다.' },
      { title: '요약을 먼저 보고, 필요한 대화만 열기', body: 'Android 앱의 비서진 탭에서 업무방 요약을 먼저 보고, 상세 대화가 필요할 때 들어가도록 구성했습니다.' },
      { title: '정리와 최종 판단은 분리', body: '예를 들어 여러 비서가 공모전 후보를 모으면, 한 비서가 중복을 정리하고 사용자가 원문과 지원 여부를 확인합니다.' },
    ],
    note: '개인 프로젝트입니다. Android 테스트 APK 빌드를 확인했습니다. 실기기 검증과 회의 결과의 자동 게시 기능은 검증 범위에 포함하지 않습니다.',
  },
];

export const alsoBuilding = [
  { title: 'Sticky Memo', body: '작은 캐릭터가 있는 Windows 데스크톱 메모 앱', tags: 'Tauri 2' },
  { title: 'Momo Files', body: '작업 공간 중심의 Windows 파일 탐색기', tags: 'Rust · Tauri 2' },
  { title: 'AI Studio', body: '콘텐츠 제작 과정을 한 화면에 모으는 데스크톱 작업실 (프로토타입)', tags: 'Tauri · Rust' },
  { title: 'Personal AI Agents', body: '자료를 모으는 Knowledge Lab과 공모전을 찾는 Contest Hunter, 두 개의 로컬 우선 에이전트 (MVP)', tags: 'Python' },
];

export const workPrinciples = [
  { title: '확인한 것만 완료라고 씁니다', body: '테스트, 실제 화면 확인, 아직 확인하지 못한 항목을 나눠 기록합니다. 실행해 보지 않은 것은 “미검증”으로 남깁니다.' },
  { title: '만든 쪽과 검토하는 쪽을 나눕니다', body: '개인 프로젝트의 개발 작업은 별도의 리뷰어가 독립적으로 QC하도록 하고, 지적된 내용을 고친 뒤에 마무리합니다.' },
  { title: '공개할 것과 지킬 것을 먼저 정합니다', body: '공개 자료에는 실제 과제 정보와 사내 문서를 넣지 않고, 도구의 시연과 검증은 가상 데이터로 합니다.' },
];

export const entryPath = (entry: PortfolioEntry) => `/${entry.kind}/${entry.slug}`;

export const projectCases: Record<string, { problem: string; built: string; verified: string }> = {
  "dm-office": {
    "problem": "Excel에서 셀을 다시 정렬하고 Word에서 같은 서식을 반복 적용하느라 문서 작업 흐름이 끊겼습니다.",
    "built": "시트 위쪽 정렬, 변경 표시, Word 제목·표·목차처럼 자주 쓰는 작업을 맞춤 리본에 모았습니다.",
    "verified": "R71 정적 검사 13개 통과. Windows Office 설치와 버튼 실행은 아직 검증하지 않았습니다."
  },
  "dm-skills": {
    "problem": "변수명이나 쿼리 문구를 만들 때마다 업무 기준을 다시 설명해야 했습니다.",
    "built": "CDASH·SDTM을 우선하는 변수명 추천과 쿼리·문서 검토 절차를 스킬로 정리했습니다.",
    "verified": "공개 표준을 참고해 초안을 만들고 담당자가 최종 판단하도록 설계했습니다."
  },
  "dm-tool": {
    "problem": "검증 규칙과 데이터 정의서를 오가며 같은 항목을 반복해서 확인했습니다.",
    "built": "규칙 기반 문서 대조와 식별정보 가림·복원 기능을 데스크톱 도구로 구현했습니다.",
    "verified": "화면과 기능은 가상 문서로 확인했습니다. 실제 과제 자료는 공개하지 않습니다."
  },
  "ddf-knowledge": {
    "problem": "관련 표준과 도구를 다시 찾을 때 원본과 버전을 구별하기 어려웠습니다.",
    "built": "출처, 라이선스, 확인한 커밋을 기록하는 개인 색인을 만들었습니다.",
    "verified": "개인 학습 자료입니다. 회사 적용이나 공식 표준 적합성 검증을 의미하지 않습니다."
  },
  "aka": {
    "problem": "캘린더와 메모에 흩어진 기록을 맥락별로 다시 보기 어려웠습니다.",
    "built": "기기 내 AI와 한국어 규칙으로 생활 기록을 주제별 트리로 정리하도록 만들었습니다.",
    "verified": "Android 위젯과 일정 기능을 개발 중입니다. 공개 가능한 데모는 준비 중입니다."
  },
  "mukalang": {
    "problem": "매일 공부할 내용이 너무 많으면 짧게라도 연습하기 어려웠습니다.",
    "built": "영어 패턴 두 개와 표현 하나를 보여주는 학습 흐름을 만들고 있습니다.",
    "verified": "제작 중인 개인 앱입니다. 학습 효과를 검증했다는 의미는 아닙니다."
  },
  "nia-world": {
    "problem": "여러 AI 앱에 같은 내용을 설명하고, 서로 다른 답을 다시 모아 비교해야 했습니다.",
    "built": "공용 업무방을 Android 앱에 연결하고, 요약을 먼저 보고 대화에 들어가는 흐름을 만들었습니다.",
    "verified": "Android 테스트 빌드를 확인했습니다. 공개 시연에는 가상 대화만 사용합니다."
  }
};

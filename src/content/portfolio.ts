import { automation, standardizationItems } from './work';

export type PortfolioEntry = {
  slug: string;
  kind: 'work' | 'projects';
  group?: 'study' | 'products';
  number: string;
  title: string;
  label: string;
  summary: string;
  tags: string[];
  sections: { title: string; body: string }[];
  note: string;
  status?: string;
  screen?: { src: string; width: number; height: number; alt: string; caption: string; lead?: boolean };
  // 임상시험 전주기 흐름과 EDC 목록을 상세 페이지에 보여준다
  clinicalExperience?: boolean;
  // DM 업무와 이어지는 점
  dmLinks?: { title: string; items: { task: string; body: string }[] };
  // 같이 보면 좋은 페이지 (slug)
  related?: string[];
};

export const portfolio: PortfolioEntry[] = [
  {
    slug: 'clinical-data', kind: 'work', number: '01',
    title: 'Clinical Data & Standardization', label: 'CLINICAL DATA / SYSTEMS',
    summary: '임상시험 DM 전주기를 경험하며, 흩어진 업무 기준을 함께 쓸 수 있는 문서와 검증 로직으로 만들었습니다.',
    tags: ['DM 전주기', 'EDC 5종', 'SOP / Manual', 'DVS Logic'],
    clinicalExperience: true,
    sections: standardizationItems.map(item => ({ title: item.title, body: item.body })),
    note: '회사 내부 문서, 실제 Study 정보, 세부 검증 Logic과 사내 템플릿은 공개하지 않습니다.',
    related: ['automation', 'ddf-knowledge'],
  },
  {
    slug: 'automation', kind: 'work', number: '02', title: automation.title,
    label: 'EXCEL / WORKFLOW', summary: automation.body,
    tags: ['Excel', 'Automation', 'Workflow Design'],
    sections: automation.notes.map((body, index) => ({
      title: ['반복 입력 줄이기', '수정에 유연한 흐름', '확인 지점 명확히 하기'][index], body,
    })),
    note: '업무에서 접근한 방식만 소개합니다. 실제 업무 데이터, 수식과 사내 템플릿은 공개하지 않습니다.',
    related: ['clinical-data'],
  },
  {
    slug: 'ddf-knowledge', kind: 'projects', group: 'study', number: '01',
    status: '학습 색인',
    title: 'DDF Knowledge', label: 'STANDARDS / LEARNING',
    summary: '임상시험 데이터 표준을 다시 찾기 쉽게, CDISC·DDF·USDM·ICH M11의 출처와 버전을 기록한 색인입니다.',
    tags: ['CDISC', 'DDF · USDM', 'ICH M11'],
    sections: [
      { title: '공부하면서 만든 지도', body: 'CDISC가 공개한 레포를 표준, 적합성 규칙, 데이터 교환, 분석, 교육 자료처럼 용도별로 나눴습니다. 복사하지 않고 용도, 라이선스, 확인한 커밋만 목록으로 관리하다가 필요할 때 내려받습니다.' },
      { title: '바뀐 것 알아채기', body: '원본이 업데이트됐는지 한 번에 확인하고, 확인한 시점을 기록하는 Python 스크립트를 만들었습니다.' },
      { title: '버전의 관계까지 정리', body: 'USDM 버전과 ICH M11의 관계, 자주 나오는 용어를 노트로 정리했습니다. 보관하는 파일에는 원본 주소, 체크섬, 받은 날짜를 함께 남깁니다.' },
    ],
    note: '개인 학습용 색인이라 레포는 비공개로 둡니다.',
    related: ['clinical-data'],
  },
  {
    slug: 'nia-world', kind: 'projects', group: 'products', number: '01',
    status: '사용하며 개선 중',
    title: 'Nia World', label: 'PERSONAL PRODUCT / ANDROID · WINDOWS',
    summary: '일을 맡기고, 여러 AI의 의견을 모으고, 진행 상황까지 휴대폰에서 확인하는 개인용 AI 업무 앱입니다.',
    tags: ['Android · Windows', 'Capacitor · Tauri', 'AI Collaboration'],
    sections: [
      { title: '휴대폰에서 먼저, 다섯 칸으로', body: 'PC보다 휴대폰을 더 자주 본다는 점에서 출발해 화면을 다시 설계했습니다. 아래쪽 다섯 칸은 니아(대화), 업무방, 홈, 스레드, 회의실이고, 홈에서 오늘 일정과 진행 중인 일을 먼저 봅니다.' },
      { title: '여러 AI의 의견은 업무방에서', body: '업무방에 주제를 올리고 필요한 비서를 불러 서로 다른 자료와 의견을 모읍니다. 한 비서가 정리해 업무 카드로 남기고, 지난 대화는 태그와 검색으로 찾습니다.' },
      { title: '역할을 나눈 AI 직원', body: '리서치, UI/UX, 개발, QC처럼 역할을 나누고, 회의실에서 누가 무슨 일을 하는지 보여줍니다. 결과를 만든 직원과 검수하는 직원은 서로 다른 AI 모델을 쓰도록 했습니다.' },
      { title: '밖으로 나가는 일은 내가 확인', body: '다른 비서에게 내용을 넘기기 전에 확인 카드로 한 번 더 묻습니다. 글은 Studio에서 제목 세 가지와 검수 결과를 보고 임시저장까지만 하고, 발행은 직접 합니다.' },
    ],
    dmLinks: {
      title: 'DM 업무와 통하는 점',
      items: [
        { task: '독립 QC', body: '만든 쪽이 아닌 다른 쪽이 결과를 검수' },
        { task: '승인', body: '되돌리기 어려운 일은 사람이 확인한 뒤에 진행' },
        { task: '기록', body: '누가 무엇을 했는지 업무 카드와 타임라인에 남기기' },
      ],
    },
    note: '개인 프로젝트이며 공개 배포한 앱은 아닙니다. Android 앱과 Windows 앱을 직접 쓰면서 고치고 있습니다.',
    screen: { src: '/images/projects/nia-world.webp', width: 1800, height: 1260, alt: 'Nia World Android 앱의 업무방, 홈, 회의실 화면을 예시 데이터로 그린 모습', caption: '예시 데이터로 다시 그린 화면. 업무방, 홈, 회의실.', lead: true },
    related: ['automation'],
  },
  {
    slug: 'aka', kind: 'projects', group: 'products', number: '02',
    status: '제작 중',
    title: 'AKA', label: 'PERSONAL PRODUCT / ANDROID',
    summary: '일정과 메모를 휴대폰 안의 AI로 분류해, 흩어진 생활 기록을 주제별로 다시 찾는 Android 앱입니다.',
    tags: ['React Native · Expo', 'On-device AI', 'Android'],
    sections: [
      { title: '기록에서 흐름으로', body: '하루의 기록을 주제와 흐름으로 묶고, 삶의 다섯 영역으로 나눈 트리로 보여줍니다.' },
      { title: '휴대폰 안에서 도는 AI', body: '작은 언어 모델을 기기에서 직접 돌리고, 모델이 약한 부분은 한국어 규칙 기반 파서로 보완했습니다.' },
      { title: '일상에 붙는 기능', body: '공휴일에 맞춰 옮겨지는 업무 루틴, 일정 동기화, Android 홈 화면 위젯을 만들었습니다.' },
    ],
    note: '현재 제작 중인 개인 프로젝트입니다. 공개 가능한 화면과 상세 제작 기록을 준비하고 있습니다.',
    screen: { src: '/images/projects/aka.webp', width: 900, height: 892, alt: 'AKA Android 앱의 캘린더 화면과 자연어로 기록하는 채팅 화면', caption: '실기기 화면 · 예시 데이터. 캘린더(왼쪽)와 자연어로 기록하는 채팅(오른쪽).' },
  },
  {
    slug: 'mukalang', kind: 'projects', group: 'products', number: '03',
    status: '제작 중',
    title: '무카랭', label: 'PERSONAL PRODUCT / LANGUAGE LEARNING',
    summary: '영어와 일본어를 한 앱에서 바꿔 가며 매일 10분씩 연습하는 언어 학습 앱입니다. 학습용 AI는 기기 안에서 실행합니다.',
    tags: ['React Native · Expo', 'On-device AI', 'Language Learning'],
    sections: [
      { title: '영어와 일본어를 한 앱에서', body: '오른쪽 위 버튼으로 언어를 바꿉니다. 영어는 단계별 핵심 표현과 패턴 노트로, 일본어는 가나부터 시작해 문장과 문법 노트로 이어집니다.' },
      { title: '주제가 있는 연습', body: '홈에서 주간 테마에 맞춘 오늘의 추천 연습을 보여줍니다.' },
      { title: '무료로, 기기 안에서', body: '유료 AI API를 쓰지 않고, 학습용 AI는 기기 안에서 돌아가도록 만들고 있습니다.' },
    ],
    note: '현재 제작 중인 개인 프로젝트입니다. 공개 가능한 화면과 상세 제작 기록을 준비하고 있습니다.',
    screen: { src: '/images/projects/mukalang.webp', width: 912, height: 900, alt: '무카랭 앱에서 일본어 홈 화면과 영어 홈 화면을 나란히 놓은 모습', caption: '실기기 화면. 일본어 홈(왼쪽)과 영어 홈(오른쪽), 오른쪽 위 버튼으로 언어를 바꿉니다.' },
  },
];

export const alsoBuilding = [
  { title: 'Sticky Memo', body: '작은 캐릭터가 있는 Windows 데스크톱 메모 앱', tags: 'Tauri 2' },
  { title: 'AI Studio', body: '콘텐츠 제작 작업실 프로토타입. 지금은 Nia World의 Studio로 옮겨 이어 가고 있습니다', tags: 'Tauri · Rust' },
  { title: 'Personal AI Agents', body: '자료를 모으는 Knowledge Lab과 공모전을 찾는 Contest Hunter, 두 개의 로컬 우선 에이전트 (MVP)', tags: 'Python' },
];

export const workPrinciples = [
  { title: '확인한 것만 완료라고 씁니다', body: '테스트, 실제 화면 확인, 아직 확인하지 못한 항목을 나눠 기록합니다. 실행해 보지 않은 것은 “미검증”으로 남깁니다.' },
  { title: '만든 쪽과 검토하는 쪽을 나눕니다', body: '개인 프로젝트의 개발 작업은 별도의 리뷰어가 독립적으로 QC하도록 하고, 지적된 내용을 고친 뒤에 마무리합니다.' },
  { title: '공개할 것과 지킬 것을 먼저 정합니다', body: '공개 자료에는 실제 과제 정보와 사내 문서를 넣지 않고, 앱 화면은 예시 데이터로 보여줍니다.' },
];

export const findEntry = (slug: string) => portfolio.find(entry => entry.slug === slug);

export const entryPath = (entry: PortfolioEntry) => `/${entry.kind}/${entry.slug}`;

// 프로젝트마다 같은 순서로 보여준다: 문제, 역할, 해결, 데모, 진행 상태(확인 범위).
export type ProjectCase = { problem: string; role: string; built: string; demo: string; verified: string };

export const projectCases: Record<string, ProjectCase> = {
  'ddf-knowledge': {
    problem: '관련 표준과 도구를 다시 찾을 때 원본과 버전을 구별하기 어려웠습니다.',
    role: '자료 선정과 분류, 변경 확인 스크립트 제작',
    built: '출처, 라이선스, 확인한 커밋을 기록하는 색인과 변경 확인 스크립트를 만들었습니다.',
    demo: '개인 학습용 레포라 공개 화면이 없습니다.',
    verified: '개인 학습 자료입니다. 회사 적용이나 공식 표준 적합성 검증을 의미하지 않습니다.',
  },
  'nia-world': {
    problem: '여러 AI 앱에 같은 내용을 설명하고, 서로 다른 답을 다시 모아 비교해야 했습니다.',
    role: '기획과 제작, 직접 쓰면서 고칠 점 확인',
    built: '일을 맡기는 대화, 의견을 모으는 업무방, 진행 상황을 보는 홈과 회의실을 휴대폰 앱 하나로 만들었습니다.',
    demo: '예시 데이터로 다시 그린 화면',
    verified: '본인 휴대폰과 PC에서 쓰면서 확인합니다. 공개 화면에는 예시 데이터만 사용합니다.',
  },
  aka: {
    problem: '캘린더와 메모에 흩어진 기록을 맥락별로 다시 보기 어려웠습니다.',
    role: '기획과 제작',
    built: '기기 내 AI와 한국어 규칙으로 생활 기록을 주제별 트리로 정리하도록 만들었습니다.',
    demo: '실기기 화면 (예시 데이터)',
    verified: 'Android 위젯과 일정 기능을 개발 중입니다. 공개 배포는 하지 않았습니다.',
  },
  mukalang: {
    problem: '매일 공부할 내용이 너무 많으면 짧게라도 연습하기 어려웠습니다.',
    role: '기획과 제작',
    built: '영어는 단계별 핵심 표현, 일본어는 가나부터 문장까지 이어지는 하루 10분 학습 흐름을 한 앱에 만들고 있습니다.',
    demo: '실기기 화면',
    verified: '제작 중인 개인 앱입니다. 학습 효과를 검증했다는 의미는 아닙니다.',
  },
};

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
  status?: string;
  screen?: { src: string; width: number; height: number; alt: string; caption: string };
  // 지어낸 값으로 보여주는 전후 예시. 실제 데이터는 넣지 않는다.
  example?: { title: string; columns: [string, string, string]; rows: [string, string, string][]; caption: string };
  // DM 업무 단계마다 이 프로젝트가 맡는 일
  dmLinks?: { title: string; items: { task: string; body: string }[] };
  // 같이 보면 좋은 페이지 (slug)
  related?: string[];
};

export const portfolio: PortfolioEntry[] = [
  {
    slug: 'clinical-data', kind: 'work', number: '01',
    title: 'Clinical Data & Standardization', label: 'CLINICAL DATA / SYSTEMS',
    summary: '흩어진 업무 기준을 정리하고, 함께 사용할 수 있는 문서와 검증 로직으로 만듭니다.',
    tags: ['Clinical Data', 'SOP / Manual', 'DVS Logic'],
    sections: standardizationItems.map(item => ({ title: item.title, body: item.body })),
    note: '회사 내부 문서, 실제 Study 정보, 세부 검증 Logic과 사내 템플릿은 공개하지 않습니다.',
    related: ['dm-tool', 'dm-skills', 'ddf-knowledge'],
  },
  {
    slug: 'automation', kind: 'work', number: '02', title: automation.title,
    label: 'EXCEL / WORKFLOW', summary: automation.body,
    tags: ['Excel', 'Automation', 'Workflow Design'],
    sections: automation.notes.map((body, index) => ({
      title: ['반복 입력 줄이기', '수정에 유연한 흐름', '확인 지점 명확히 하기'][index], body,
    })),
    note: '업무에서 접근한 방식만 소개합니다. 실제 업무 데이터, 수식과 사내 템플릿은 공개하지 않습니다.',
    related: ['dm-tool', 'dm-skills'],
  },
  {
    slug: 'dm-skills', kind: 'projects', group: 'tools', number: '01',
    title: 'DM Skills', label: 'DM WORK / AI SKILLS',
    summary: 'CRF 변수명 추천부터 UAT, 쿼리, SAE 연동 확인, 문서 검토까지 임상시험 DM 업무를 단계별 AI 스킬로 정리했습니다.',
    tags: ['Clinical DM', 'CDASH · SDTM', 'AI Skills'],
    dmLinks: {
      title: 'DM 업무 단계별 스킬',
      items: [
        { task: '셋업', body: 'CRF 변수 코드 추천(CDASH·SDTM 우선), EDC 설정을 바꿀 때 영향받는 범위와 테스트 항목 정리' },
        { task: 'UAT', body: '가상 대상자에 넣을 값 설계, 스크립트 작성, 결과와 이슈 정리' },
        { task: '쿼리', body: 'DVS 기준 SAS 쿼리 작성과 결과 점검, 기관에 보낼 중립적인 Query Message 작성' },
        { task: 'SAE', body: 'SAE 보고 항목과 eCRF·DB Spec의 연동 대조, 테스트용 영문 Narrative 작성' },
        { task: '문서 · 소통', body: 'DMP·DVS 같은 문서 검토, 변경 절차 점검, 변경 문의와 주간 보고 정리' },
      ],
    },
    sections: [
      { title: '한 번에 하나씩, 업무 단위로', body: '큰 프롬프트 하나로 묶지 않고 실제로 자주 하는 일 단위로 나눴습니다. 스킬마다 언제 쓰는지, 무엇을 받아 무엇을 내놓는지, 비슷한 일은 어느 스킬로 넘기는지 적었습니다.' },
      { title: '공개 표준을 기준으로', body: 'CDISC 같은 공개 표준과 일반적인 DM 절차를 기준으로 삼았습니다. AI는 초안을 만들고, 최종 확인과 판단은 사람이 합니다.' },
    ],
    note: '실제 과제 정보와 사내 문서는 이 페이지에 공개하지 않습니다.',
    related: ['dm-tool', 'clinical-data'],
  },
  {
    slug: 'dm-tool', kind: 'projects', group: 'tools', number: '02',
    status: '제작 중',
    title: 'DM Tool', label: 'DM WORK / DESKTOP TOOL',
    summary: '문서 대조, 익명화, 테스트 케이스와 가상 데이터 만들기까지 DM의 반복 확인을 한곳에서 하는 Windows 데스크톱 도구입니다.',
    tags: ['Tauri', 'Rust', 'Anonymization'],
    example: {
      title: '익명화 예시',
      columns: ['항목', '바꾸기 전', '바꾼 뒤'],
      rows: [
        ['성명', '홍길동', '김가온'],
        ['연락처', '010-1234-5678', '010-0000-0001'],
        ['대상자번호', 'S-001-012', 'K-739-405'],
        ['기관', '예시병원', '가상병원1'],
        ['체중', '61.5', '61.5 (그대로)'],
      ],
      caption: '모두 지어낸 값입니다. 값의 모양은 남기고 사람과 기관을 알 수 있는 정보만 바꿉니다. 같은 값은 파일이 달라도 같은 가명이 되고, 나중에 원래 값으로 되돌릴 수 있습니다.',
    },
    dmLinks: {
      title: 'DM 업무에서 맡는 일',
      items: [
        { task: '문서 대조', body: 'DB Spec과 DVS의 차이, 새 버전에서 바뀐 항목, 엑셀 파일의 전후 차이를 표로 표시' },
        { task: '검증 준비', body: 'DVS 조건을 읽어 테스트 케이스 초안을 만들고, 규칙을 어긴 행의 정답표가 있는 가상 데이터 생성' },
        { task: '자료 공유', body: '엑셀·CSV·워드 문서에서 식별정보를 가리고 되돌리기' },
      ],
    },
    sections: [
      { title: '규칙으로 찾을 수 있는 건 먼저 찾기', body: 'DVS와 DB Spec 사이의 차이처럼 규칙으로 확인할 수 있는 것은 도구가 먼저 찾아 표로 보여줍니다. 원본이나 양식은 자동으로 바꾸지 않고, 수정은 사람이 직접 합니다.' },
      { title: '실제 값 대신 가상 데이터로', body: 'SAS 코드처럼 AI의 도움을 받을 일이 생기면 실제 값 대신 같은 형식의 가상 데이터를 씁니다. 규칙을 어긴 행을 미리 알고 있어서, 만든 코드가 맞게 찾아내는지 비교할 수 있습니다.' },
      { title: '자료는 PC 안에서만', body: '넣은 파일은 PC 안에서만 처리하고, 원래 값과 가명을 잇는 대응표는 결과 파일과 따로 보관합니다.' },
      { title: '놓칠 수 있다는 것도 알려주기', body: '이름과 회사명은 규칙과 사전으로 찾기 때문에 빠질 수 있습니다. 그래서 저장하기 전에 사람이 검토하고, 저장한 파일을 도구가 다시 읽어 남은 값을 알려주게 했습니다.' },
    ],
    note: '현재 제작 중인 개인 프로젝트입니다. 화면 시연과 기능 검증은 가상 문서로 합니다. 법에서 정한 가명처리 요건을 충족한다는 의미는 아닙니다.',
    related: ['dm-skills', 'clinical-data'],
  },
  {
    slug: 'ddf-knowledge', kind: 'projects', group: 'tools', number: '03',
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
    related: ['dm-skills', 'clinical-data'],
  },
  {
    slug: 'aka', kind: 'projects', group: 'products', number: '01',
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
    slug: 'mukalang', kind: 'projects', group: 'products', number: '02',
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
  {
    slug: 'nia-world', kind: 'projects', group: 'products', number: '03',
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
      title: 'DM 업무 방식에서 가져온 것',
      items: [
        { task: '독립 QC', body: '만든 쪽이 아닌 다른 쪽이 결과를 검수' },
        { task: '승인', body: '되돌리기 어려운 일은 사람이 확인한 뒤에 진행' },
        { task: '기록', body: '누가 무엇을 했는지 업무 카드와 타임라인에 남기기' },
      ],
    },
    note: '개인 프로젝트이며 공개 배포한 앱은 아닙니다. Android 앱과 Windows 앱을 직접 쓰면서 고치고 있습니다.',
    screen: { src: '/images/projects/nia-world.webp', width: 1800, height: 1260, alt: 'Nia World Android 앱의 업무방, 홈, 회의실 화면을 예시 데이터로 그린 모습', caption: '예시 데이터로 다시 그린 화면. 업무방, 홈, 회의실.' },
    related: ['dm-tool', 'automation'],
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
  { title: '공개할 것과 지킬 것을 먼저 정합니다', body: '공개 자료에는 실제 과제 정보와 사내 문서를 넣지 않고, 도구의 시연과 검증은 가상 데이터로 합니다.' },
];

export const findEntry = (slug: string) => portfolio.find(entry => entry.slug === slug);

export const entryPath = (entry: PortfolioEntry) => `/${entry.kind}/${entry.slug}`;

export const projectCases: Record<string, { problem: string; built: string; verified: string }> = {
  "dm-skills": {
    "problem": "변수명이나 쿼리 문구를 만들 때마다 업무 기준을 다시 설명해야 했습니다.",
    "built": "셋업, UAT, 쿼리, SAE 연동, 문서 검토까지 업무 단계별 절차를 AI 스킬로 정리했습니다.",
    "verified": "공개 표준을 참고해 초안을 만들고 담당자가 최종 판단하도록 설계했습니다."
  },
  "dm-tool": {
    "problem": "검증 규칙과 데이터 정의서를 오가며 같은 항목을 반복해서 확인했습니다.",
    "built": "문서 대조, 익명화와 복원, 테스트 케이스와 가상 데이터 생성을 데스크톱 도구 하나로 묶었습니다.",
    "verified": "화면과 기능은 가상 문서로 확인했습니다. 실제 과제 자료는 공개하지 않습니다."
  },
  "ddf-knowledge": {
    "problem": "관련 표준과 도구를 다시 찾을 때 원본과 버전을 구별하기 어려웠습니다.",
    "built": "출처, 라이선스, 확인한 커밋을 기록하는 색인과 변경 확인 스크립트를 만들었습니다.",
    "verified": "개인 학습 자료입니다. 회사 적용이나 공식 표준 적합성 검증을 의미하지 않습니다."
  },
  "aka": {
    "problem": "캘린더와 메모에 흩어진 기록을 맥락별로 다시 보기 어려웠습니다.",
    "built": "기기 내 AI와 한국어 규칙으로 생활 기록을 주제별 트리로 정리하도록 만들었습니다.",
    "verified": "Android 위젯과 일정 기능을 개발 중입니다. 공개 가능한 데모는 준비 중입니다."
  },
  "mukalang": {
    "problem": "매일 공부할 내용이 너무 많으면 짧게라도 연습하기 어려웠습니다.",
    "built": "영어는 단계별 핵심 표현, 일본어는 가나부터 문장까지 이어지는 하루 10분 학습 흐름을 한 앱에 만들고 있습니다.",
    "verified": "제작 중인 개인 앱입니다. 학습 효과를 검증했다는 의미는 아닙니다."
  },
  "nia-world": {
    "problem": "여러 AI 앱에 같은 내용을 설명하고, 서로 다른 답을 다시 모아 비교해야 했습니다.",
    "built": "일을 맡기는 대화, 의견을 모으는 업무방, 진행 상황을 보는 홈과 회의실을 휴대폰 앱 하나로 만들었습니다.",
    "verified": "본인 휴대폰과 PC에서 쓰면서 확인합니다. 공개 화면에는 예시 데이터만 사용합니다."
  }
};

// 홈(공모전·브랜딩) 쪽 문구와 두 쪽이 같이 쓰는 사실(이름, 학력, 자격, 이메일).
// 이력서(/resume)에만 보이는 문구는 resume.ts에서 고친다.
export const profile = {
  name: 'EUNJI',
  role: 'Clinical Data Management · EDC Setup부터 DB Lock까지',
  sidebarLead: '암 병동 간호사에서 임상 데이터 매니저로. 임상시험 DM 전주기를 경험하고, 반복되는 업무를 기준과 자동화로 줄입니다.',
  headline: ['임상시험 데이터 관리,', 'Setup부터 DB Lock까지.'],
  intro: [
    '암 외과병동 간호사로 시작해 국립암센터와 제이앤피메디에서 임상시험 데이터를 맡아 왔습니다. 임상시험 DM 전주기를 경험했고, EDC는 5종을 다뤘습니다.',
    '항암 치료와 부작용에 대한 이해로 데이터를 검토하고, 반복되는 업무는 기준과 자동화로 줄입니다.',
  ],
  education: [
    { period: '2011 — 2015', title: '수원대학교 간호학과', meta: '졸업' },
  ],
  credentials: [
    // 정식 이름과 취득 연도는 확인 전이라 적지 않는다.
    { period: '', title: 'CRScube EDC setup 자격 보유', meta: 'EDC' },
    { period: '2015', title: '간호사 면허', meta: '보건복지부' },
    { period: '2018', title: 'TOEIC 830', meta: '영어' },
    { period: '2023', title: 'ADsP 데이터분석 준전문가', meta: '한국데이터산업진흥원' },
  ],
  facts: [
    { label: '분야', value: 'Oncology · Clinical Data' },
    { label: '현재', value: 'EDC Setup · Validation · Query Management' },
    { label: '만드는 것', value: 'Excel 자동화 · 데스크톱/모바일 앱' },
    { label: '공부하는 것', value: 'CDISC 표준 · 로컬 AI' },
  ],
  email: 'eunji921020@gmail.com',
};

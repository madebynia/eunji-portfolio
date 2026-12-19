// 이력서(/resume)에만 보이는 문구. 여기를 고쳐도 홈(공모전·브랜딩)은 바뀌지 않는다.
// 이름, 이메일, 학력, 자격은 두 쪽이 같이 쓰는 사실이라 profile.ts에 있다.
export const resume = {
  role: 'Clinical Data Management · DM 업무 도구 제작',
  summary: [
    '암 외과병동 간호사로 시작해 국립암센터에서 항암 임상연구의 운영과 데이터를 다뤘습니다. 흩어진 업무 기준을 모아 문서와 검증 규칙을 만들었습니다.',
    '지금은 임상시험 시스템 설정부터 데이터 검증과 쿼리 발행까지 맡고 있습니다. 반복되는 비교·확인 작업은 직접 만든 도구에 맡깁니다.',
  ],
  stats: [
    { value: '약 30건', label: 'Oncology 임상연구 Logic QC 담당' },
    { value: '3시간 → 1시간', label: '주간 반복 작업 (Excel 자동화)' },
    { value: 'EDC 3종', label: 'myTrial · CRScube · Maven' },
  ],
  skillGroups: [
    {
      title: 'Clinical',
      items: ['Oncology', 'Protocol Review', 'eCRF 설계 · DB 구축', 'Data Cleaning · DB Lock', 'DVS Logic QC', 'Query Management', 'Study Setup · Validation', 'PMS', 'IIT', 'CDISC 표준 (학습 중)'],
    },
    {
      title: 'EDC',
      items: ['myTrial', 'CRScube', 'Maven'],
    },
    {
      title: 'Workflow',
      items: ['Workflow Standardization', 'SOP / Manual', 'QC', 'Rule Design', 'Process Improvement'],
    },
    {
      title: 'Build',
      items: ['SAS', 'Excel Automation', 'AI-assisted Development', 'React · TypeScript', 'Tauri · Rust'],
    },
  ],
};

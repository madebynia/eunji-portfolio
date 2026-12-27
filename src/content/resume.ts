// 이력서(/resume)에만 보이는 문구. 여기를 고쳐도 홈(공모전·브랜딩)은 바뀌지 않는다.
// 영문 이력서(/resume/en)는 resume.en.ts에 있다. 사실을 고치면 두 파일을 같이 고친다.
// 이름, 이메일, 학력, 자격은 두 쪽이 같이 쓰는 사실이라 profile.ts에 있다.
export const resume = {
  role: 'Clinical Data Management · EDC Setup부터 DB Lock까지',
  summary: [
    'EDC Setup과 Validation부터 Query Management와 Data Cleaning, Medical Coding, SAE Reconciliation, DB Lock까지 임상시험 데이터 관리(DM) 전주기를 경험했습니다. EDC는 CRScube, Maven CDMS, myTrial, iCReaT, Velos eResearch 5종을 다뤘고, CRScube EDC setup 자격을 보유하고 있습니다.',
    '국립암센터에서 Oncology 임상연구 약 30건의 DVS Logic QC를 담당했고, SOP와 DVS Manual을 만들어 업무 기준을 표준화했습니다. 암 외과병동 간호사로 일하며 익힌 항암 치료와 부작용에 대한 이해를 데이터 검토에 활용합니다.',
  ],
  stats: [
    { value: '약 30건', label: 'Oncology 임상연구 Logic QC 담당' },
    { value: '3시간 → 1시간', label: '주간 반복 작업 (Excel 자동화)' },
    { value: 'EDC 5종', label: 'CRScube setup 자격 보유' },
  ],
  // 이력서에 보이는 프로젝트와 순서. DM 업무와 가까운 것부터 둔다.
  projects: ['ddf-knowledge', 'nia-world'],
  skillGroups: [
    {
      title: 'Data Management',
      items: ['Protocol Review', 'eCRF 설계 · DB 구축', 'EDC Setup · Validation', 'DVS Logic QC', 'UAT Script', 'Query Management · Data Cleaning', 'Medical Coding', 'SAE Reconciliation', 'DB Lock'],
    },
    {
      title: 'Study',
      items: ['Oncology', 'IIT', 'PMS', '의료기기', 'CDISC 표준 (학습 중)'],
    },
    {
      title: 'Workflow',
      items: ['Workflow Standardization', 'SOP / Manual', 'QC', 'Rule Design', 'Process Improvement'],
    },
    {
      title: 'Tools',
      items: ['SAS', 'Excel Automation', 'AI-assisted Development', 'React · TypeScript', 'Tauri · Rust'],
    },
  ],
};

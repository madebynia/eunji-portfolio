// 홈 '자동화와 QC 성과'. 이력서와 업무 경험에 이미 공개한 사실만 쓴다.
// figure의 숫자는 work.ts, resume.ts와 같아야 한다(테스트로 확인).
export const results = [
  {
    figure: '약 30건',
    title: 'DVS Logic QC',
    problem: '검증 로직이 틀리면 필요 없는 쿼리가 나갑니다.',
    action: 'Oncology 임상연구의 DVS Logic QC',
    scope: '국립암센터, 대부분 연구자 주도 임상',
    to: '/work/clinical-data',
  },
  {
    figure: '주 3시간 → 1시간',
    title: 'Excel 업무 자동화',
    problem: '문서와 일정에 같은 입력을 매주 되풀이했습니다.',
    action: 'Excel 수식과 템플릿으로 자동화',
    scope: '매주 반복하던 작업 시간',
    to: '/work/automation',
  },
  {
    figure: 'SOP · Manual · Logic',
    title: '업무 기준 표준화',
    problem: '사람마다 업무를 처리하는 기준이 달랐습니다.',
    action: 'SOP, DVS Manual, DVS Logic 직접 개발',
    scope: '국립암센터',
    to: '/work/clinical-data',
  },
];

export const resultsNote = '이력서에 적은 업무를 기준으로 정리했습니다. 회사 내부 문서, 실제 Study 정보와 세부 검증 로직은 공개하지 않습니다.';

// 임상시험 DM 전주기와 EDC 경험. 홈 Career, /work/clinical-data, 한글·영문 이력서가 같이 쓴다.
// 단계별 건수나 기간처럼 확인하지 않은 내용은 적지 않는다.
export const clinical = {
  ko: {
    cycleTitle: '임상시험 DM 전주기 경험',
    cycle: ['EDC Setup', 'Validation', 'Query Management · Data Cleaning', 'Medical Coding', 'SAE Reconciliation', 'DB Lock'],
    edcTitle: 'EDC 경험',
    edc: [
      { note: 'EDC setup 자격 보유 · setup 경험', systems: ['CRScube'] },
      { note: '제이앤피메디', systems: ['Maven CDMS'] },
      { note: '국립암센터', systems: ['myTrial', 'iCReaT', 'Velos eResearch'] },
    ],
  },
  en: {
    cycleTitle: 'Full Data Management Cycle',
    cycle: ['EDC Setup', 'Validation', 'Query Management · Data Cleaning', 'Medical Coding', 'SAE Reconciliation', 'Database Lock'],
    edcTitle: 'EDC Systems',
    edc: [
      { note: 'Certified for study setup · setup experience', systems: ['CRScube'] },
      { note: 'JNPMEDI', systems: ['Maven CDMS'] },
      { note: 'National Cancer Center, Korea', systems: ['myTrial', 'iCReaT', 'Velos eResearch'] },
    ],
  },
};

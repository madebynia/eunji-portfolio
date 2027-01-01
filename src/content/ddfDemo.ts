// DDF Knowledge의 가상 연구 예제. 연구, 의뢰자, 시험약, 대상자가 모두 지어낸 것이다.
// 쿼리 목록은 예제를 실행한 결과를 그대로 옮겼다.
export const ddfDemo = {
  study: 'DEMO-101',
  disclaimer: '연구, 의뢰자, 시험약, 대상자가 모두 지어낸 예시입니다. 실제 임상시험이나 회사 자료는 들어 있지 않습니다.',
  facts: [
    { value: '8명', label: '가상 대상자' },
    { value: '18개', label: 'edit check' },
    { value: '18 / 18', label: '일부러 넣은 오류 중 찾은 수' },
  ],
  steps: ['계획서 요약', 'USDM JSON', '방문별 폼', 'edit check', '쿼리'],
  // 002번 대상자의 Week 8 방문. baseline에서 56일 뒤가 예정일이다.
  visit: { subject: '002', name: 'V4 (Week 8)', baseline: '2026-03-04', dayFromBaseline: 56, actual: '2026-05-03' },
  windows: [3, 4],
  limits: '2026년 12월 30일에 만들고 2027년 1월 2일에 다시 실행해 확인했습니다. CDISC CORE 엔진으로는 검증하지 않았고, CDISC나 ICH가 검토한 자료가 아닙니다.',
};

export const ddfQueries = [
  { subject: '002', visit: 'V4', check: 'EC01', text: '방문일이 V4 허용 기간(2026-04-26부터 2026-05-02까지)을 벗어납니다. 날짜를 확인해 주세요.' },
  { subject: '002', visit: 'V3', check: 'EC10', text: '수축기 혈압(92)이 이완기 혈압(147)보다 높지 않습니다. 값을 확인해 주세요.' },
  { subject: '003', visit: 'V3', check: 'EC02', text: 'V3에 LB 기록이 없습니다. 입력이 빠졌는지 확인해 주세요.' },
  { subject: '003', visit: '', check: 'EC03', text: '동의일 기준 만 18세로 계획서의 19세에서 75세 범위를 벗어납니다. 생년월일을 확인해 주세요.' },
  { subject: '004', visit: 'V1', check: 'EC04', text: '선정·제외기준 E2에 맞지 않는데 배정 기록이 있습니다. 확인해 주세요.' },
  { subject: '004', visit: '', check: 'EC09', text: '복용 중으로 표시됐으나 종료일이 있습니다. 확인해 주세요.' },
  { subject: '005', visit: 'V5', check: 'EC11', text: 'V5 임신 검사 결과가 없습니다. 검사 여부를 확인해 주세요.' },
  { subject: '005', visit: '', check: 'EC12', text: '이상사례 종료일이 시작일보다 빠릅니다. 날짜를 확인해 주세요.' },
  { subject: '005', visit: '', check: 'EC13', text: '중대한 이상사례로 표시됐으나 해당 기준이 없습니다. 확인해 주세요.' },
  { subject: '006', visit: '', check: 'EC05', text: '동의일(2026-03-06)이 첫 연구 절차일(2026-03-04)보다 늦습니다. 날짜를 확인해 주세요.' },
  { subject: '006', visit: '', check: 'EC14', text: '동의일보다 먼저 시작된 이상사례입니다. 병력에 해당하는지 확인해 주세요.' },
  { subject: '006', visit: '', check: 'EC15', text: '첫 투여 전에 시작됐으나 시험약과 관련 있음으로 기록됐습니다. 확인해 주세요.' },
  { subject: '007', visit: 'V3', check: 'EC07', text: '투여 종료일이 시작일보다 빠릅니다. 날짜를 확인해 주세요.' },
  { subject: '007', visit: 'V4', check: 'EC08', text: '하루 2정으로 기록됐으나 계획서는 하루 1정입니다. 확인해 주세요.' },
  { subject: '007', visit: 'V5', check: 'EC16', text: '이상사례로 투여를 중단했으나 시험약을 중단한 이상사례 기록이 없습니다. 확인해 주세요.' },
  { subject: '007', visit: 'V6', check: 'EC17', text: '연구 종료일(2026-06-22) 뒤에 V6 방문이 있습니다. 날짜를 확인해 주세요.' },
  { subject: '008', visit: '', check: 'EC06', text: '배정일이 동의일보다 빠릅니다. 날짜를 확인해 주세요.' },
  { subject: '008', visit: 'V6', check: 'EC18', text: '스크리닝 실패로 기록됐으나 투여 기록이 있습니다. 확인해 주세요.' },
];

const shift = (date: string, days: number) => {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
};

// edit check EC01: 방문일이 허용 기간 밖이면 쿼리를 낸다.
export function checkVisitWindow(window: number) {
  const { baseline, dayFromBaseline, actual } = ddfDemo.visit;
  const planned = shift(baseline, dayFromBaseline);
  const earliest = shift(planned, -window);
  const latest = shift(planned, window);
  return { planned, earliest, latest, query: actual < earliest || actual > latest };
}

// Every Privacy Shield가 하는 일을 보여주는 예시 문장. 이름, 번호, 내용을 모두 지어냈다.
// 실제 프로그램의 화면이나 이름표 형식이 아니다.
export type Piece = string | { value: string; tag: string };

const person = { value: '홍길동', tag: '이름 1' };

export const epsSource: Piece[] = [
  person, ' 님(', { value: '010-0000-0000', tag: '전화 1' }, ', 대상자번호 ', { value: 'S01-001', tag: '대상자번호 1' }, ')은 두통이 있어 진통제를 복용했습니다.',
];
export const epsAnswer: Piece[] = [person, ' 님은 두통으로 진통제를 복용했습니다.'];

export const epsSteps = [
  { key: 'source', label: '원문', pieces: epsSource, masked: false, caption: '원문은 내 컴퓨터 안에만 둡니다.' },
  { key: 'masked', label: 'AI가 보는 글', pieces: epsSource, masked: true, caption: '빠진 값이 없는지 사람이 확인한 뒤에 AI에 보여줍니다.' },
  { key: 'restored', label: '되돌린 답', pieces: epsAnswer, masked: false, caption: 'AI의 답에 남은 이름표를 내 컴퓨터에서 원래 값으로 바꿉니다.' },
] as const;

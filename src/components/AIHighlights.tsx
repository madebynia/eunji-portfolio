type Props = { variant?: 'home' | 'resume' };

export function AIHighlights({ variant = 'home' }: Props) {
  const headingId = `${variant}-ai-highlights`;
  return (
    <section id="ai-highlights" className={variant === 'home' ? 'section' : 'resume-block'} aria-labelledby={headingId}>
      {variant === 'home' && <p className="eyebrow">Awards & Competitions</p>}
      <h2 id={headingId}>AI 수상 · 대회 프로젝트</h2>
      <ul className="row-list">
        <li>
          <p className="period">2026</p>
          <div>
            <h3 className="row-title">엄마보다 먼저 온 달</h3>
            <p className="row-meta">Meta와 함께하는 AI 페스티벌 · 그림책</p>
            <p className="row-body"><span className="chip">장려상</span>{' '}<a className="text-link" href="https://sites.google.com/cdledu.org/metaaifesta/수상작-보기">공식 수상작 보기</a></p>
          </div>
        </li>
        <li>
          <p className="period">2026</p>
          <div>
            <h3 id="kakao-bot-project" className="row-title">AI TOP 100 2026 카카오 봇</h3>
            <p className="row-meta"><span className="chip">예선 프로젝트</span>{' '}Python · Cloud Run</p>
            <p className="row-body">대회 예선용 카카오 채널 에이전트를 제작해 Cloud Run에 배포하고, 실제 카카오 채널에서 동작을 테스트했습니다.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}

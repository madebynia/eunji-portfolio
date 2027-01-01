import { useState } from 'react';
import { checkVisitWindow, ddfDemo, ddfQueries } from '../content/ddfDemo';

// 가상 연구 하나가 계획서에서 쿼리까지 이어지는 모습. 허용 기간을 바꾸면 쿼리가 달라진다.
export function StudyDemo() {
  const [window, setWindow] = useState(ddfDemo.windows[0]);
  const result = checkVisitWindow(window);
  const { visit } = ddfDemo;
  return (
    <section className="detail-block study-demo" aria-labelledby="demo-heading">
      <h2 id="demo-heading">데모: 가상 연구 {ddfDemo.study}</h2>
      <p className="demo-disclaimer">{ddfDemo.disclaimer}</p>
      <dl className="stats demo-stats">
        {ddfDemo.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
      </dl>
      <ol className="demo-steps" aria-label="이어지는 순서">{ddfDemo.steps.map(step => <li key={step}>{step}</li>)}</ol>

      <div className="demo-try">
        <h3 id="demo-try-heading">계획서의 방문 허용 기간을 바꿔 보세요</h3>
        <div className="demo-options" role="group" aria-labelledby="demo-try-heading">
          {ddfDemo.windows.map(days => (
            <button key={days} type="button" className="button" aria-pressed={days === window} onClick={() => setWindow(days)}>앞뒤 {days}일</button>
          ))}
        </div>
        <dl className="entry-brief demo-result">
          <div><dt>대상자</dt><dd>{visit.subject}번, {visit.name}</dd></div>
          <div><dt>허용</dt><dd>{result.earliest}부터 {result.latest}까지</dd></div>
          <div><dt>방문일</dt><dd>{visit.actual}</dd></div>
        </dl>
        <p className={result.query ? 'demo-verdict is-query' : 'demo-verdict'} role="status">
          <strong>{result.query ? '쿼리 발생' : '쿼리 없음'}</strong>{' '}
          {result.query ? '방문일이 허용 기간을 벗어납니다. 날짜를 확인해 주세요.' : '방문일이 허용 기간 안에 있습니다.'}
        </p>
      </div>

      <details className="also-more demo-queries">
        <summary>찾아낸 쿼리 {ddfQueries.length}개 보기</summary>
        <ul>
          {ddfQueries.map(item => (
            <li key={item.subject + item.check}>
              <span>{[`${item.subject}번`, item.visit, item.check].filter(Boolean).join(' · ')}</span>
              {item.text}
            </li>
          ))}
        </ul>
      </details>
      <p className="demo-limits">{ddfDemo.limits}</p>
    </section>
  );
}

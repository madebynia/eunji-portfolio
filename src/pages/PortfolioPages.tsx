import { Link, useParams } from 'react-router-dom';
import { Chips, EntryList, ProjectGroups } from '../components/EntryList';
import { entryPath, findEntry, portfolio, projectCases } from '../content/portfolio';

export function PortfolioIndex({ kind }: { kind: 'work' | 'projects' }) {
  const isWork = kind === 'work';
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <Link className="back-link" to="/">← 홈으로</Link>
      <header className="page-head">
        <p className="eyebrow">{isWork ? 'Work' : 'Projects'}</p>
        <h1>{isWork ? '업무 경험' : '프로젝트'}</h1>
        <p className="lead">{isWork ? 'Clinical Data를 다루며, 일하는 방식을 더 낫게 만든 경험입니다.' : '어떤 문제를 보고 무엇을 만들었는지, 어디까지 확인했는지 프로젝트별로 정리했습니다.'}</p>
        {isWork && <p className="role-caption">Data Management Associate</p>}
      </header>
      {isWork ? <>
        <h2 className="sr-only">업무 경험 목록</h2>
        <EntryList entries={portfolio.filter(entry => entry.kind === 'work')} />
      </> : <ProjectGroups level="h2" />}
      <aside className="note">{isWork ? '공개 가능한 접근 방식과 경험을 중심으로 소개합니다. 내부 문서와 실제 업무 데이터는 포함하지 않습니다.' : '완성된 결과뿐 아니라 만드는 과정을 기록합니다. 공개 화면과 데모가 준비되면 각 프로젝트에 추가합니다.'}</aside>
    </main>
  );
}

export function PortfolioDetail({ kind }: { kind: 'work' | 'projects' }) {
  const { slug } = useParams();
  const entries = portfolio.filter(entry => entry.kind === kind);
  const entry = entries.find(item => item.slug === slug);
  if (!entry) return <NotFoundPage />;
  const siblings = entries.filter(item => item.group === entry.group);
  const other = siblings.length > 1 ? siblings[(siblings.indexOf(entry) + 1) % siblings.length] : undefined;
  const projectCase = kind === 'projects' ? projectCases[entry.slug] : undefined;
  const related = (entry.related ?? []).flatMap(item => findEntry(item) ?? []);
  const noun = kind === 'work' ? '작업' : '프로젝트';
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <Link className="back-link" to={`/${kind}`}>← {kind === 'work' ? '업무 경험' : '프로젝트'} 목록</Link>
      <header className="page-head">
        <p className="eyebrow">{entry.label}</p>
        <h1>{entry.title}</h1>
        <p className="lead">{entry.summary}</p>
        <Chips items={entry.tags} />
      </header>
      {entry.screen && <figure className="project-screen">
        <img src={entry.screen.src} width={entry.screen.width} height={entry.screen.height} alt={entry.screen.alt} loading="lazy" decoding="async" />
        <figcaption>{entry.screen.caption} <a className="screen-zoom" href={entry.screen.src}>크게 보기</a></figcaption>
      </figure>}
      {projectCase && <section className="case-summary" aria-labelledby="case-heading">
        <h2 id="case-heading">프로젝트 한눈에 보기</h2>
        <dl>
          <div><dt>해결하려 한 문제</dt><dd>{projectCase.problem}</dd></div>
          <div><dt>직접 만든 것</dt><dd>{projectCase.built}</dd></div>
          <div><dt>확인 범위</dt><dd>{projectCase.verified}</dd></div>
        </dl>
      </section>}
      {entry.example && <section className="detail-block" aria-labelledby="example-heading">
        <h2 id="example-heading">{entry.example.title}</h2>
        <table className="example-table">
          <thead><tr>{entry.example.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>
            {entry.example.rows.map(([name, before, after]) => (
              <tr key={name}><th scope="row">{name}</th><td>{before}</td><td>{after}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="example-caption">{entry.example.caption}</p>
      </section>}
      {entry.dmLinks && <section className="detail-block" aria-labelledby="dm-heading">
        <h2 id="dm-heading">{entry.dmLinks.title}</h2>
        <dl className="dm-links">
          {entry.dmLinks.items.map(item => <div key={item.task}><dt>{item.task}</dt><dd>{item.body}</dd></div>)}
        </dl>
      </section>}
      <ol className="detail-sections">
        {entry.sections.map((section, index) => (
          <li key={section.title}>
            <span className="detail-index" aria-hidden="true">0{index + 1}</span>
            <div><h2>{section.title}</h2><p>{section.body}</p></div>
          </li>
        ))}
      </ol>
      <aside className="note">{entry.note}</aside>
      {related.length > 0 && <nav className="related" aria-labelledby="related-heading">
        <h2 id="related-heading">같이 보면 좋은 페이지</h2>
        <ul>
          {related.map(item => <li key={item.slug}><Link to={entryPath(item)}>{item.title}</Link></li>)}
        </ul>
      </nav>}
      {other && <Link className="next-entry" to={entryPath(other)}><span>다음 {noun}</span><strong>{other.title} →</strong></Link>}
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <header className="page-head">
        <p className="eyebrow">404</p>
        <h1>페이지를 찾을 수 없어요.</h1>
        <p className="lead">주소가 변경되었거나 아직 공개되지 않은 페이지입니다.</p>
      </header>
      <div className="actions"><Link className="button" to="/">홈으로 돌아가기 →</Link></div>
    </main>
  );
}

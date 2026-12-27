import { Link } from 'react-router-dom';
import { ClinicalExperience } from '../components/ClinicalExperience';
import { profile } from '../content/profile';
import { resumeEn } from '../content/resume.en';

export function ResumeEnPage() {
  return (
    <div className="resume-layout" lang="en">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="resume-toolbar">
        <nav className="resume-nav" aria-label="Resume navigation">
          <Link className="back-link" to="/">← Portfolio</Link>
          <Link className="back-link" to="/resume" hrefLang="ko" lang="ko">한국어 이력서</Link>
        </nav>
        <button className="button" type="button" onClick={() => window.print()}>Save as PDF</button>
      </div>
      <main id="main-content" className="resume" tabIndex={-1}>
        <header className="resume-head">
          <div>
            <h1>{profile.name}</h1>
            <p className="resume-role">{resumeEn.role}</p>
          </div>
          <div>
            <a className="resume-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <p className="resume-print-url">eunji-portfolio.pages.dev/resume/en</p>
          </div>
        </header>

        <div className="resume-summary">{resumeEn.summary.map(text => <p key={text}>{text}</p>)}</div>

        <ClinicalExperience lang="en" className="resume-block" idPrefix="resume-en" />

        <dl className="stats resume-stats">
          {resumeEn.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
        </dl>

        <section className="resume-block" aria-labelledby="resume-en-experience">
          <h2 id="resume-en-experience">Experience</h2>
          <ol className="row-list">
            {resumeEn.experience.map(item => (
              <li key={item.period}>
                <p className="period">{item.period}</p>
                <div>
                  <h3 className="row-title">{item.title}</h3>
                  <p className="row-meta">{item.place}</p>
                  <ul className="resume-points">{item.points.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="resume-block" aria-labelledby="resume-en-skills">
          <h2 id="resume-en-skills">Skills</h2>
          <dl className="row-list skill-rows">
            {resumeEn.skillGroups.map(group => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd><ul className="chips">{group.items.map(item => <li className="chip" key={item}>{item}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-block" aria-labelledby="resume-en-projects">
          <h2 id="resume-en-projects">Projects</h2>
          <ul className="resume-items">
            {resumeEn.projects.map(project => (
              <li key={project.slug}>
                <h3><Link to={`/projects/${project.slug}`} hrefLang="ko">{project.title}</Link> <span className="resume-tags">{project.tags}</span></h3>
                <p>{project.summary}</p>
              </li>
            ))}
          </ul>
          <p className="resume-more">Project pages are in Korean.</p>
        </section>

        <section className="resume-block" aria-labelledby="resume-en-awards">
          <h2 id="resume-en-awards">AI Awards & Competitions</h2>
          <ul className="resume-items">
            {resumeEn.awards.map(award => (
              <li key={award.title}>
                <h3>{award.title} <span className="resume-tags">{award.period}</span></h3>
                <p>{award.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="resume-block" aria-labelledby="resume-en-education">
          <h2 id="resume-en-education">Education & Credentials</h2>
          <ul className="resume-creds">
            {resumeEn.education.map(item => (
              <li key={item.title}>
                <span className="period">{item.period}</span>
                <h3>{item.title}</h3>
                <span className="resume-cred-meta">{item.meta}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

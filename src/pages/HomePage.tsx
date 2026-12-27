import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClinicalExperience } from '../components/ClinicalExperience';
import { AIHighlights } from '../components/AIHighlights';
import { ProjectGroups } from '../components/EntryList';
import { workPrinciples } from '../content/portfolio';
import { profile } from '../content/profile';
import { experience } from '../content/work';

type CopyState = 'idle' | 'copied' | 'failed';

function copyWithSelection(text: string) {
  const active = document.activeElement as HTMLElement | null;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '0';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  try {
    area.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    area.remove();
    active?.focus({ preventScroll: true });
  }
}

function ContactEmail() {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      // Some browsers block the async clipboard; fall back to a selected text copy.
      ok = copyWithSelection(profile.email);
    }
    setState(ok ? 'copied' : 'failed');
    window.clearTimeout(timer.current);
    if (ok) timer.current = window.setTimeout(() => setState('idle'), 2000);
  };

  return (
    <div className="contact-email">
      <p className="contact-address">{profile.email}</p>
      <div className="actions">
        <a className="button button-primary" href={`mailto:${profile.email}`}>이메일 보내기</a>
        <button className="button" type="button" onClick={copy}>주소 복사</button>
        <span className="copy-status" role="status">
          {state === 'copied' ? '복사했어요' : state === 'failed' ? '복사하지 못했어요. 주소를 직접 선택해 주세요.' : ''}
        </span>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <section id="about" className="section" aria-labelledby="about-heading">
        <p className="eyebrow">About</p>
        <h1 id="about-heading">{profile.headline[0]}<br />{profile.headline[1]}</h1>
        <div className="prose">{profile.intro.map(text => <p key={text}>{text}</p>)}</div>
        <section className="featured-projects" aria-labelledby="featured-projects-heading">
          <h2 id="featured-projects-heading">대표 프로젝트</h2>
          <ol className="featured-projects__list" role="list">
            <li className="featured-projects__card featured-projects__card--lead">
              <Link className="featured-projects__link" to="/projects/nia-world">
                <img className="featured-projects__shot" src="/images/projects/nia-world.webp" width={1800} height={1260} alt="Nia World 업무방, 홈, 회의실 화면 (예시 데이터)" />
                <div className="featured-projects__text">
                  <p className="featured-projects__meta"><span aria-hidden="true">01</span> Android · Windows 앱</p>
                  <h3>Nia World</h3>
                  <p className="featured-projects__description">일을 맡기고, 여러 AI의 의견을 모으고, 진행 상황까지 휴대폰에서 확인하는 앱입니다.</p>
                  <p className="featured-projects__more" aria-hidden="true">협업 흐름 보기 →</p>
                </div>
              </Link>
            </li>
            <li className="featured-projects__card">
              <Link className="featured-projects__link" to="/#kakao-bot-project">
                <div className="featured-projects__text">
                  <p className="featured-projects__meta"><span aria-hidden="true">02</span> 대회 예선 프로젝트</p>
                  <h3>AI TOP 100 카카오 봇</h3>
                  <p className="featured-projects__description">Python으로 만든 봇을 Cloud Run에 배포하고, 실제 카카오 채널에서 답장을 확인했습니다.</p>
                  <p className="featured-projects__more" aria-hidden="true">대회 프로젝트 보기 →</p>
                </div>
              </Link>
            </li>
            <li className="featured-projects__card">
              <Link className="featured-projects__link" to="/projects/ddf-knowledge">
                <div className="featured-projects__text">
                  <p className="featured-projects__meta"><span aria-hidden="true">03</span> 데이터 표준 공부</p>
                  <h3>DDF Knowledge</h3>
                  <p className="featured-projects__description">CDISC 공개 레포와 ICH M11 자료를 용도별로 나누고, 출처와 버전, 바뀐 내용을 확인하는 색인입니다.</p>
                  <p className="featured-projects__more" aria-hidden="true">색인 보기 →</p>
                </div>
              </Link>
            </li>
          </ol>
        </section>
        <div className="actions">
          <Link className="button button-primary" to="/#projects">전체 프로젝트 보기</Link>
        </div>
      </section>

      <section id="projects" className="section" aria-labelledby="projects-heading">
        <p className="eyebrow">Projects</p>
        <h2 id="projects-heading">전체 프로젝트</h2>
        <ProjectGroups level="h3" />
      </section>

      <AIHighlights />

      <section id="principles" className="section" aria-labelledby="principles-heading">
        <p className="eyebrow">How I work</p>
        <h2 id="principles-heading">일하는 방식</h2>
        <ol className="principle-list">
          {workPrinciples.map((item, index) => (
            <li key={item.title}>
              <span className="principle-index" aria-hidden="true">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="career" className="section" aria-labelledby="career-heading">
        <p className="eyebrow">Career</p>
        <h2 id="career-heading">경력</h2>
        <ClinicalExperience level="h3" className="career-block" idPrefix="home" />
        <dl className="facts career-facts">
          {profile.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
        <ol className="row-list">
          {[...experience].reverse().map(item => (
            <li key={item.period}>
              <p className="period">{item.period}</p>
              <div>
                <h3 className="row-title">{item.title}</h3>
                <p className="row-meta">{item.place}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="actions">
          <Link className="button button-primary" to="/resume">이력서 보기</Link>
          <Link className="button" to="/work">업무 경험 자세히</Link>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-heading">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading">연락</h2>
        <p className="contact-text">협업이나 채용 관련 문의는 이메일로 연락해 주세요.</p>
        <ContactEmail />
      </section>
    </main>
  );
}

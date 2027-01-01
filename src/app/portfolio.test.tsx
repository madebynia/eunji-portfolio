import { fireEvent, render, screen, waitFor, cleanup, within } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './routes';

afterEach(cleanup);
vi.stubGlobal('scrollTo', vi.fn());
Element.prototype.scrollIntoView = vi.fn();

function BackButton() {
  const navigate = useNavigate();
  return <button onClick={() => navigate(-1)}>브라우저 뒤로</button>;
}

function renderRoute(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><AppRoutes /><BackButton /></MemoryRouter>);
}

describe('portfolio routes', () => {
  it('opens project details and preserves browser back navigation', async () => {
    renderRoute('/projects');
    fireEvent.click(screen.getByRole('link', { name: /AKA/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'AKA' })).toBeInTheDocument();
    expect(screen.getByText(/현재 제작 중인 개인 프로젝트/)).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe('AKA | EUNJI'));
    fireEvent.click(screen.getByRole('button', { name: '브라우저 뒤로' }));
    expect(screen.getByRole('heading', { level: 1, name: '프로젝트' })).toBeInTheDocument();
  });


  it.each(['every-privacy-shield','nia-world','aka','mukalang','ddf-knowledge'])('shows the problem, contribution, and validation scope for %s', slug => {
    renderRoute('/projects/' + slug);
    const card = screen.getByRole('region', { name: '프로젝트 한눈에 보기' });
    for (const label of ['문제', '역할', '해결', '데모', '진행 상태']) {
      expect(within(card).getByText(label)).toBeVisible();
    }
  });
  it('keeps the old Nia Work link useful and says the app is for personal use', async () => {
    renderRoute('/projects/nia-work');
    expect(await screen.findByRole('heading', { level: 1, name: 'Nia World' })).toBeVisible();
    expect(screen.getByText(/공개 배포한 앱은 아닙니다/)).toBeVisible();
    expect(screen.queryByText(/Nia Teams|실제 과제/)).not.toBeInTheDocument();
  });

  it('links each project to the next one in the same group', () => {
    renderRoute('/projects/nia-world');
    expect(screen.getByRole('heading', { level: 1, name: 'Nia World' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /다음 프로젝트/ })).toHaveAttribute('href', '/projects/aka');
    cleanup();
    renderRoute('/projects/ddf-knowledge');
    expect(screen.queryByRole('link', { name: /다음 프로젝트/ })).toBeNull();
  });

  it('sends the retired DM Office link to the projects index and keeps Nia Teams items off the site', () => {
    renderRoute('/projects/dm-office');
    expect(screen.getByRole('heading', { level: 1, name: '프로젝트' })).toBeInTheDocument();
    expect(screen.queryByText(/DM Office|Momo Files|Nia Teams/)).not.toBeInTheDocument();
  });

  it('groups the projects index into study, products and other builds', () => {
    renderRoute('/projects');
    const groups = screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent ?? '');
    expect(groups).toEqual(expect.arrayContaining(['업무에서 이어진 공부', '불편에서 시작한 제품', '그 밖에 만들고 있는 것']));
    const more = screen.getByText('3개 프로젝트 보기').closest('details');
    expect(more).not.toHaveAttribute('open');
    window.dispatchEvent(new Event('beforeprint'));
    expect(more).toHaveAttribute('open');
    window.dispatchEvent(new Event('afterprint'));
    expect(more).not.toHaveAttribute('open');
    expect(screen.getAllByRole('heading', { level: 3 }).length).toBe(5);
    expect(screen.getByText('Sticky Memo').closest('ul')?.children.length).toBe(3);
    expect(screen.queryByText('Momo Files')).not.toBeInTheDocument();
  });

  it('moves keyboard focus to the section a sidebar link jumps to', async () => {
    renderRoute('/');
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    fireEvent.click(within(nav).getByRole('link', { name: 'Career' }));
    await waitFor(() => expect(document.activeElement?.id).toBe('career'));
  });

  it('marks How I work as a desktop-only menu item so the phone menu fits', () => {
    renderRoute('/');
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(nav).getByRole('link', { name: 'How I work' }).closest('li')).toHaveClass('nav-item--wide');
    expect(within(nav).getByRole('link', { name: 'Results' }).closest('li')).toHaveClass('nav-item--wide');
    expect(within(nav).getByRole('link', { name: 'Story' }).closest('li')).not.toHaveClass('nav-item--wide');
  });

  it('marks the projects nav item as current on a project page', () => {
    renderRoute('/projects/aka');
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'true');
  });

  it('opens the standalone resume without the sidebar', () => {
    renderRoute('/resume');
    expect(screen.getByRole('heading', { level: 1, name: 'EUNJI' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).toBeNull();
    expect(screen.getByText('약 30건')).toBeInTheDocument();
    expect(screen.getByText('3시간 → 1시간')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Nia World' })).toHaveAttribute('href', '/projects/nia-world');
    expect(screen.queryByRole('link', { name: 'AKA' })).toBeNull();
    expect(screen.getByRole('link', { name: 'eunji921020@gmail.com' })).toHaveAttribute('href', 'mailto:eunji921020@gmail.com');
    expect(screen.getByRole('button', { name: 'PDF로 저장' })).toBeInTheDocument();
    const move = screen.getByRole('navigation', { name: '포트폴리오로 이동' });
    expect(within(move).getByRole('link', { name: '← 포트폴리오 홈' })).toHaveAttribute('href', '/');
    expect(within(move).getByRole('link', { name: '프로젝트 보기' })).toHaveAttribute('href', '/#projects');
    expect(screen.getByRole('heading', { name: '수원대학교 간호학과' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '간호사 면허' })).toBeInTheDocument();
    expect(screen.queryByText(/010-|1992|naver/)).toBeNull();
    const projects = screen.getByRole('heading', { name: '대표 프로젝트' }).closest('section')!;
    expect(within(projects).getAllByRole('heading', { level: 3 }).map(h => h.querySelector('a')?.textContent))
      .toEqual(['DDF Knowledge', 'Nia World']);
    expect(within(move).getByRole('link', { name: 'English' })).toHaveAttribute('href', '/resume/en');
  });

  it('opens the English resume with its own title and page language', async () => {
    renderRoute('/resume/en');
    expect(screen.getByRole('heading', { level: 1, name: 'EUNJI' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).toBeNull();
    expect(screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent))
      .toEqual(['Full Data Management Cycle', 'EDC Systems', 'Experience', 'Skills', 'Projects', 'AI Awards & Competitions', 'Education & Credentials']);
    expect(screen.getByRole('button', { name: 'Save as PDF' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'DDF Knowledge' })).toHaveAttribute('href', '/projects/ddf-knowledge');
    expect(screen.queryByText(/010-|1992|naver|DM Office|Momo Files|Nia Teams/)).toBeNull();
    await waitFor(() => expect(document.title).toBe('EUNJI Resume — Clinical Data Management'));
    expect(document.documentElement.lang).toBe('en');
    fireEvent.click(screen.getByRole('link', { name: '한국어 이력서' }));
    expect(await screen.findByRole('heading', { name: '경력' })).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement.lang).toBe('ko'));
  });

  it('keeps the Korean and English resumes on the same facts', async () => {
    const { resume } = await import('../content/resume');
    const { resumeEn } = await import('../content/resume.en');
    const { experience } = await import('../content/work');
    const { profile } = await import('../content/profile');
    const years = (text: string) => text.match(/\d{4}/g);
    expect(resumeEn.experience.map(item => years(item.period))).toEqual([...experience].reverse().map(item => years(item.period)));
    expect(resumeEn.projects.map(project => project.slug)).toEqual(resume.projects);
    expect(resumeEn.stats).toHaveLength(resume.stats.length);
    expect(resumeEn.skillGroups.map(group => group.items.length)).toEqual(resume.skillGroups.map(group => group.items.length));
    expect(resumeEn.education.map(item => years(item.period))).toEqual([...profile.education, ...profile.credentials].map(item => years(item.period)));
  });

  it('moves to the top of the resume when it is opened from the home page', async () => {
    renderRoute('/');
    const career = screen.getByRole('heading', { name: '경력' }).closest('section')!;
    fireEvent.click(within(career).getByRole('link', { name: '이력서 보기' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'EUNJI' })).toBeInTheDocument();
    await waitFor(() => expect(document.activeElement?.id).toBe('main-content'));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });

  it('opens a work detail directly, including confidentiality guidance', () => {
    renderRoute('/work/clinical-data');
    expect(screen.getByRole('heading', { name: 'SOP Development' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'DVS Logic Design' })).toBeInTheDocument();
    expect(screen.getByText(/실제 Study 정보/)).toBeInTheDocument();
  });

  it.each([
    ['/work#clinical-data', 'Clinical Data & Standardization'],
    ['/work#automation', 'Excel Workflow Automation'],
    ['/work#products', '프로젝트'],
  ])('keeps the old %s link useful', async (path, title) => {
    renderRoute(path);
    expect(await screen.findByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  });

  it.each(['/missing', '/projects/unknown', '/work/unknown'])('shows a recoverable not-found page for %s', path => {
    renderRoute(path);
    expect(screen.getByRole('heading', { name: '페이지를 찾을 수 없어요.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: '홈으로 돌아가기 →' }));
    expect(screen.getByRole('heading', { level: 1, name: /Setup부터 DB Lock까지/ })).toBeInTheDocument();
  });
});

describe('project screenshots', () => {
  it.each([['aka', 'AKA Android 앱의 캘린더', /실기기 화면/], ['mukalang', '무카랭 앱에서', /실기기 화면/], ['nia-world', 'Nia World Android 앱의 업무방, 홈, 회의실', /예시 데이터로 다시 그린 화면/]] as const)('shows a captioned app screen on %s', (slug, alt, caption) => {
    renderRoute('/projects/' + slug);
    const img = screen.getByRole('img', { name: new RegExp(alt) });
    expect(img).toHaveAttribute('src', `/images/projects/${slug}.webp`);
    expect(img.closest('figure')?.querySelector('figcaption')).toHaveTextContent(caption);
    expect(screen.getByRole('link', { name: '크게 보기' })).toHaveAttribute('href', `/images/projects/${slug}.webp`);
  });

  it('presents 무카랭 as an English and Japanese app with both home screens', () => {
    renderRoute('/projects/mukalang');
    expect(screen.getByText(/영어와 일본어를 한 앱에서 바꿔 가며/, { selector: 'p.lead' })).toBeVisible();
    expect(screen.getByRole('img', { name: /일본어 홈 화면과 영어 홈 화면/ })).toBeVisible();
    expect(screen.queryByText(/영어 패턴 두 개와 표현 하나/)).not.toBeInTheDocument();
  });

  it('shows no screen on projects without a public capture', () => {
    renderRoute('/projects/ddf-knowledge');
    expect(document.querySelector('.project-screen')).toBeNull();
  });
});

describe('project details tied to data management work', () => {
  it('ties Nia World to data management habits', () => {
    renderRoute('/projects/nia-world');
    const block = screen.getByRole('region', { name: 'DM 업무와 통하는 점' });
    expect(within(block).getAllByRole('term').map(term => term.textContent)).toEqual(['독립 QC', '승인', '기록']);
  });

  it('links work and project pages to each other', () => {
    renderRoute('/work/clinical-data');
    const related = screen.getByRole('navigation', { name: '같이 보면 좋은 페이지' });
    fireEvent.click(within(related).getByRole('link', { name: 'DDF Knowledge' }));
    expect(screen.getByRole('heading', { level: 1, name: 'DDF Knowledge' })).toBeInTheDocument();
  });

  it('only points related links at pages that exist', async () => {
    const { findEntry, portfolio } = await import('../content/portfolio');
    for (const slug of portfolio.flatMap(entry => entry.related ?? [])) expect(findEntry(slug)).toBeDefined();
  });
});

describe('full trial cycle and EDC experience', () => {
  it.each([
    ['/', '임상시험 DM 전주기 경험', 'EDC 경험'],
    ['/work/clinical-data', '임상시험 DM 전주기 경험', 'EDC 경험'],
    ['/resume', '임상시험 DM 전주기 경험', 'EDC 경험'],
    ['/resume/en', 'Full Data Management Cycle', 'EDC Systems'],
  ])('shows the same steps and systems on %s', (path, cycle, edc) => {
    renderRoute(path);
    const steps = within(screen.getByRole('region', { name: cycle })).getAllByRole('listitem').map(item => item.textContent);
    expect(steps).toHaveLength(6);
    expect(steps[0]).toBe('EDC Setup');
    expect(steps).toEqual(expect.arrayContaining(['Query Management · Data Cleaning', 'Medical Coding', 'SAE Reconciliation']));
    const systems = within(screen.getByRole('region', { name: edc })).getAllByRole('definition').map(item => item.textContent);
    expect(systems).toEqual(['CRScube', 'Maven CDMS', 'myTrial · iCReaT · Velos eResearch']);
  });

  it('lists the CRScube setup certification without a made-up title or year', () => {
    renderRoute('/resume');
    expect(screen.getByRole('heading', { name: 'CRScube EDC setup 자격 보유' }).closest('li')).not.toHaveTextContent(/\d{4}/);
    cleanup();
    renderRoute('/resume/en');
    expect(screen.getByRole('heading', { name: 'Certified for study setup in CRScube EDC' }).closest('li')).not.toHaveTextContent(/\d{4}/);
  });
});

describe('Every Privacy Shield', () => {
  it('says it is in development and makes no promise about finding everything', () => {
    renderRoute('/projects/every-privacy-shield');
    const main = screen.getByRole('main');
    expect(within(main).getByText('개발 중')).toBeVisible();
    expect(main).toHaveTextContent('실제 자료에는 쓰지 않습니다');
    expect(main).toHaveTextContent('모든 개인정보를 찾아낸다고 보장하지 않습니다');
    // 결과를 적을 때는 목표와 낮은 숫자를 같이 적는다.
    for (const number of ['95%', '54.3%', '60.0%']) expect(main).toHaveTextContent(number);
    expect(main).not.toHaveTextContent(/완벽|100%|Nia Teams|Every privacy/);
  });

  it('walks through an invented sentence from source to masked text to restored answer', () => {
    renderRoute('/projects/every-privacy-shield');
    const demo = screen.getByRole('region', { name: '데모: 가리고, 맡기고, 되돌리기' });
    expect(within(demo).getByText(/지어낸 문장으로 만든 예시/)).toBeVisible();
    expect(within(demo).getByRole('status')).toHaveTextContent('홍길동');
    fireEvent.click(within(demo).getByRole('button', { name: 'AI가 보는 글' }));
    expect(within(demo).getByRole('status')).toHaveTextContent('[이름 1]');
    expect(within(demo).getByRole('status')).not.toHaveTextContent(/홍길동|010|S01/);
    fireEvent.click(within(demo).getByRole('button', { name: '되돌린 답' }));
    expect(within(demo).getByRole('status')).toHaveTextContent('홍길동 님은');
  });
});

describe('invented study demo on DDF Knowledge', () => {
  it('says the study is invented and lists every query the example found', async () => {
    const { ddfQueries } = await import('../content/ddfDemo');
    renderRoute('/projects/ddf-knowledge');
    const demo = screen.getByRole('region', { name: '데모: 가상 연구 DEMO-101' });
    expect(within(demo).getByText(/모두 지어낸 예시입니다/)).toBeVisible();
    expect(within(demo).getByText(/CDISC CORE 엔진으로는 검증하지 않았고/)).toBeVisible();
    expect(ddfQueries).toHaveLength(18);
    expect(new Set(ddfQueries.map(item => item.check)).size).toBe(18);
  });

  it('drops the visit query when the planned window is one day wider', () => {
    renderRoute('/projects/ddf-knowledge');
    const demo = screen.getByRole('region', { name: '데모: 가상 연구 DEMO-101' });
    expect(within(demo).getByRole('status')).toHaveTextContent('쿼리 발생');
    expect(within(demo).getByText('2026-04-26부터 2026-05-02까지')).toBeInTheDocument();
    fireEvent.click(within(demo).getByRole('button', { name: '앞뒤 4일' }));
    expect(within(demo).getByRole('status')).toHaveTextContent('쿼리 없음');
    expect(within(demo).getByText('2026-04-25부터 2026-05-03까지')).toBeInTheDocument();
  });
});

describe('unreleased work tools stay off the site', () => {
  const unreleased = /DM Tool|DM Skills|dm-tool|dm-skills/;

  it.each(['/', '/work', '/work/clinical-data', '/work/automation', '/projects', '/projects/every-privacy-shield', '/projects/ddf-knowledge', '/projects/nia-world', '/projects/aka', '/projects/mukalang', '/story', '/resume', '/resume/en'])('does not mention them on %s', path => {
    renderRoute(path);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(document.body.innerHTML).not.toMatch(unreleased);
  });

  it.each(['/projects/dm-tool', '/projects/dm-skills'])('sends the old %s address to the projects index', path => {
    renderRoute(path);
    expect(screen.getByRole('heading', { level: 1, name: '프로젝트' })).toBeInTheDocument();
    expect(document.body.innerHTML).not.toMatch(unreleased);
  });
});

describe('separate resume and home copy', () => {
  it('reads the resume lead from resume.ts and the home lead from profile.ts', async () => {
    const { resume } = await import('../content/resume');
    const { profile } = await import('../content/profile');
    renderRoute('/resume');
    expect(screen.getByText(resume.role)).toBeInTheDocument();
    expect(screen.getByText(resume.summary[0])).toBeInTheDocument();
    cleanup();
    renderRoute('/');
    expect(screen.getByText(profile.intro[0])).toBeInTheDocument();
  });
});

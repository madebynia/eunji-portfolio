import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(cleanup);
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('presents the personal home with projects first and a path to the resume', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /임상시험 데이터 관리, ?Setup부터 DB Lock까지/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '경력' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: '이력서 보기' })[0]).toHaveAttribute('href', '/resume');
    const projects = within(screen.getByRole('region', { name: '직접 만든 프로젝트' }));
    expect(projects.getByRole('link', { name: /AKA/ })).toHaveAttribute('href', '/projects/aka');
    expect(projects.getByRole('link', { name: /무카랭/ })).toHaveAttribute('href', '/projects/mukalang');
    expect(projects.getByRole('link', { name: /Nia World/ })).toHaveAttribute('href', '/projects/nia-world');
  });

  it('opens with clinical data management experience and one main button to the resume', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const about = screen.getByRole('region', { name: /임상시험 데이터 관리, ?Setup부터 DB Lock까지/ });
    expect(within(about).queryAllByRole('button').length).toBe(0);
    expect(within(about).getAllByRole('link').map(link => [link.textContent, link.getAttribute('href')]))
      .toEqual([['이력서 보기', '/resume'], ['프로젝트 보기', '/#projects']]);
    expect(about.querySelectorAll('.button-primary').length).toBe(1);
    expect(within(about).getByRole('region', { name: '임상시험 DM 전주기 경험' })).toBeInTheDocument();
    expect(within(about).getByRole('region', { name: 'EDC 경험' })).toBeInTheDocument();
    expect(within(about).queryByRole('img')).toBeNull();
  });

  it('shows results with the problem, the action and the scope, using the same numbers as the resume', async () => {
    const { resume } = await import('../content/resume');
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const section = screen.getByRole('region', { name: '자동화와 QC 성과' });
    const items = [...section.querySelectorAll('.result-list > li')];
    expect(items.map(item => item.querySelector('h3 a')?.getAttribute('href'))).toEqual(['/work/clinical-data', '/work/automation', '/work/clinical-data']);
    for (const item of items) {
      expect([...item.querySelectorAll('dt')].map(term => term.textContent)).toEqual(['문제', '한 일', '범위']);
    }
    const resumeNumbers = resume.stats.map(stat => stat.value).join(' ');
    expect(resumeNumbers).toContain('약 30건');
    expect(resumeNumbers).toContain('3시간 → 1시간');
    expect(section).toHaveTextContent('약 30건');
    expect(section).toHaveTextContent('3시간 → 1시간');
  });

  it('labels each project with its status and a small screen where one exists', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const projects = screen.getByRole('region', { name: '직접 만든 프로젝트' });
    const nia = within(projects).getByRole('link', { name: /Nia World/ });
    expect(within(nia).getByText('사용하며 개선 중')).toBeInTheDocument();
    expect(nia.querySelector('img.entry-thumb')).toHaveAttribute('src', '/images/projects/nia-world.webp');
    const ddf = within(projects).getByRole('link', { name: /DDF Knowledge/ });
    expect(within(ddf).getByText('학습 색인')).toBeInTheDocument();
    expect(ddf.querySelector('img')).toBeNull();
  });

  it('shows the standards study, side builds and working principles', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: '업무에서 이어진 공부' })).toBeInTheDocument();
    const projects = within(screen.getByRole('region', { name: '직접 만든 프로젝트' }));
    expect(projects.getByRole('link', { name: /DDF Knowledge/ })).toHaveAttribute('href', '/projects/ddf-knowledge');
    expect(screen.getByText('Sticky Memo')).toBeInTheDocument();
    expect(screen.queryByText(/Momo Files|DM Office|DM Tool|DM Skills/)).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '확인한 것만 완료라고 씁니다' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: '불편에서 시작한 제품' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '이메일 보내기' })).toHaveAttribute('href', 'mailto:eunji921020@gmail.com');
    expect(screen.getByRole('button', { name: '주소 복사' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 4 }).length).toBe(5);
  });
});

describe('contact email copy', () => {
  afterEach(() => vi.restoreAllMocks());
  const renderHome = () => render(<MemoryRouter><HomePage /></MemoryRouter>);

  it('copies with the async clipboard and confirms', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: '주소 복사' }));
    expect(await screen.findByRole('status')).toHaveTextContent('복사했어요');
    expect(writeText).toHaveBeenCalledWith('eunji921020@gmail.com');
  });

  it('falls back to a selection copy when the clipboard is blocked', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) }, configurable: true });
    const exec = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, 'execCommand', { value: exec, configurable: true });
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: '주소 복사' }));
    expect(await screen.findByText('복사했어요')).toBeInTheDocument();
    expect(exec).toHaveBeenCalledWith('copy');
    expect(document.querySelector('textarea')).toBeNull();
  });

  it('tells the visitor when both copy methods fail', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) }, configurable: true });
    Object.defineProperty(document, 'execCommand', { value: vi.fn(() => { throw new Error('no'); }), configurable: true });
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: '주소 복사' }));
    expect(await screen.findByText(/복사하지 못했어요/)).toBeInTheDocument();
    expect(document.querySelector('textarea')).toBeNull();
  });
});

import { ResumePage } from './ResumePage';

describe('AI awards and competition experience', () => {
  it.each([HomePage, ResumePage])('separates a verified award from a contest project', Page => {
    render(<MemoryRouter><Page /></MemoryRouter>);
    const section = screen.getByRole('region', { name: 'AI 수상 · 대회 프로젝트' });
    expect(within(section).getByText('장려상')).toBeInTheDocument();
    expect(within(section).getByRole('heading', { name: '엄마보다 먼저 온 달' })).toBeInTheDocument();
    expect(within(section).getByRole('link', { name: '공식 수상작 보기' })).toHaveAttribute('href', 'https://sites.google.com/cdledu.org/metaaifesta/수상작-보기');
    expect(within(section).getByText('예선 프로젝트')).toBeInTheDocument();
    expect(within(section).getByRole('heading', { name: 'AI TOP 100 2026 카카오 봇' })).toBeInTheDocument();
    expect(within(section).queryByText(/Be My Agent|랄프톤/)).not.toBeInTheDocument();
  });
});

describe('reviewer-first homepage', () => {
  it('goes from experience to results to projects', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect([...document.querySelectorAll('main > section')].map(section => section.id))
      .toEqual(['about', 'results', 'projects', 'ai-highlights', 'principles', 'career', 'contact']);
  });

  it('puts Every Privacy Shield first as the one large project and keeps the rest small', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const projects = screen.getByRole('region', { name: '직접 만든 프로젝트' });
    const cards = [...projects.querySelectorAll('.entry')];
    expect(cards.map(card => card.querySelector('h4')?.textContent)).toEqual(['Every Privacy Shield', 'DDF Knowledge', 'Nia World', 'AKA', '무카랭']);
    expect(projects.querySelectorAll('.entry--lead').length).toBe(1);
    expect(cards[0]).toHaveClass('entry--lead');
    expect([...cards[0].querySelectorAll('dt')].map(term => term.textContent)).toEqual(['문제', '역할', '해결', '데모']);
    for (const card of cards) expect(card.querySelector('.entry-status')).not.toBeNull();
    for (const card of cards.slice(1)) expect(card.querySelector('dt')).toBeNull();
    expect(projects).not.toHaveTextContent(/Nia Teams|DM Office/);
  });
});

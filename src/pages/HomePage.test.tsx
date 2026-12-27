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
      screen.getByRole('heading', { level: 1, name: /임상 데이터의 반복 검증을/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '경력' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: '이력서 보기' })[0]).toHaveAttribute('href', '/resume');
    const projects = within(screen.getByRole('region', { name: '전체 프로젝트' }));
    expect(projects.getByRole('link', { name: /AKA/ })).toHaveAttribute('href', '/projects/aka');
    expect(projects.getByRole('link', { name: /무카랭/ })).toHaveAttribute('href', '/projects/mukalang');
    expect(projects.getByRole('link', { name: /Nia World/ })).toHaveAttribute('href', '/projects/nia-world');
  });

  it('keeps the first screen to one main button and shows a real screen on the lead project', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const about = screen.getByRole('region', { name: /임상 데이터의 반복 검증을/ });
    expect(within(about).queryAllByRole('button').length).toBe(0);
    const actions = about.querySelector(':scope > .actions')!;
    expect(within(actions as HTMLElement).getAllByRole('link').map(link => link.textContent)).toEqual(['전체 프로젝트 보기']);
    expect(within(about).getByRole('img', { name: /Nia World/ })).toHaveAttribute('src', '/images/projects/nia-world.webp');
    expect(about.querySelector('.facts')).toBeNull();
    expect(screen.getByRole('region', { name: '경력' }).querySelector('.facts')).not.toBeNull();
  });

  it('labels each project with its status and a small screen where one exists', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const projects = screen.getByRole('region', { name: '전체 프로젝트' });
    const nia = within(projects).getByRole('link', { name: /Nia World/ });
    expect(within(nia).getByText('사용하며 개선 중')).toBeInTheDocument();
    expect(nia.querySelector('img.entry-thumb')).toHaveAttribute('src', '/images/projects/nia-world.webp');
    const tool = within(projects).getByRole('link', { name: /DM Tool/ });
    expect(within(tool).getByText('제작 중')).toBeInTheDocument();
    expect(tool.querySelector('img')).toBeNull();
  });

  it('shows the work-born tools, side builds and working principles', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: '업무에서 시작한 도구' })).toBeInTheDocument();
    const projects = within(screen.getByRole('region', { name: '전체 프로젝트' }));
    expect(projects.getByRole('link', { name: /DM Skills/ })).toHaveAttribute('href', '/projects/dm-skills');
    expect(projects.getByRole('link', { name: /DM Tool/ })).toHaveAttribute('href', '/projects/dm-tool');
    expect(projects.getByRole('link', { name: /DDF Knowledge/ })).toHaveAttribute('href', '/projects/ddf-knowledge');
    expect(screen.getByText('Sticky Memo')).toBeInTheDocument();
    expect(screen.queryByText(/Momo Files|DM Office/)).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '확인한 것만 완료라고 씁니다' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: '불편에서 시작한 제품' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '이메일 보내기' })).toHaveAttribute('href', 'mailto:eunji921020@gmail.com');
    expect(screen.getByRole('button', { name: '주소 복사' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 4 }).length).toBe(6);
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
  it('features three approved projects in order with their own destinations', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    const feature = screen.getByRole('region', { name: '대표 프로젝트' });
    const cards = within(feature).getAllByRole('listitem');
    expect(cards.map(card => within(card).getByRole('heading', { level: 3 }).textContent))
      .toEqual(['Nia World', 'DM Tool', 'AI TOP 100 카카오 봇']);
    expect(cards.map(card => within(card).getByRole('link').getAttribute('href')))
      .toEqual(['/projects/nia-world', '/projects/dm-tool', '/#kakao-bot-project']);
    expect(within(cards[2]).getByText(/대회 예선 프로젝트/)).toBeInTheDocument();
    expect(document.getElementById('kakao-bot-project')).toHaveTextContent('AI TOP 100 2026 카카오 봇');
    expect(within(feature).queryByText(/Nia Teams|JNPMEDI|DM Office/)).not.toBeInTheDocument();
    expect(feature.querySelector('video')).toBeNull();
  });
});

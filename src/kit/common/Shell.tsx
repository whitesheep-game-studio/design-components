import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { josa } from './josa';
import './common.css';
import './basics.css';

/*
 * 앱과 사이트의 뼈대. 머리글·옆 메뉴·아래 탭·도구 막대·창 틀처럼 화면마다 같은 자리에 놓이는 것들.
 */

type P = { thumb?: boolean };

/* ── 웹 사이트 ── */

const PAGES: Record<string, string> = { 게임: '칸지결과 새로 만드는 게임', 소식: '업데이트와 만드는 이야기', 도움말: '자주 묻는 것과 문의' };

/** 로고, 메뉴 3~5개, 주 동작 하나. 좁으면 메뉴를 버튼 하나로 접는다. */
export function SiteHeader() {
  const id = useId();
  const [now, setNow] = useState('게임');
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <div className="wc bs-site">
      <header onKeyDown={(e) => e.key === 'Escape' && open && (setOpen(false), menu.current?.focus())}>
        <strong>WhiteSheep</strong>
        <button ref={menu} className="wc-icon-btn bs-menu" aria-label="메뉴" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id={id} aria-label="주 메뉴" data-open={open || undefined}>
          {Object.keys(PAGES).map((p) => (
            <button key={p} aria-current={now === p ? 'page' : undefined} onClick={() => (setNow(p), setOpen(false))}>
              {p}
            </button>
          ))}
        </nav>
        <button className="wc-btn is-filled">앱 받기</button>
      </header>
      <main>
        <h3>{now}</h3>
        <p className="wc-muted">{PAGES[now]}</p>
      </main>
    </div>
  );
}

const LINKS: [string, string[]][] = [
  ['서비스', ['칸지결', '새 게임 소식']],
  ['도움', ['자주 묻는 것', '문의하기']],
  ['회사', ['만드는 사람들', '채용']],
];

/** 다 읽은 사람이 다음에 갈 곳. 약관·개인정보처럼 꼭 있어야 하는 것은 맨 아래 줄에 모은다. */
export function Footer({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const link = (name: string) => (
    <button key={name} className="bs-link" onClick={() => setSay(`예시라서 옮겨 가지 않아요. 고른 곳: ${name}`)}>
      {name}
    </button>
  );
  return (
    <div className="wc bs-foot">
      <footer>
        <div className="bs-foot-links">
          {LINKS.map(([h, items]) => (
            <div key={h}>
              <h3>{h}</h3>
              <ul>
                {items.map((x) => (
                  <li key={x}>{link(x)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="bs-foot-legal">
          <span className="wc-muted">© 2026 WhiteSheep</span>
          {link('이용약관')}
          <b>{link('개인정보 처리방침')}</b>
        </div>
      </footer>
      {!thumb && (
        <span className="wc-muted" role="status">
          {say}
        </span>
      )}
    </div>
  );
}

/** 키보드로 들어온 사람이 메뉴를 건너뛴다. 평소에는 숨어 있다가 초점을 받으면 나온다. */
export function SkipLink({ thumb = false }: P = {}) {
  const main = useRef<HTMLElement>(null);
  const [now, setNow] = useState('사용 안내');
  return (
    <div className="wc bs-site bs-skip-page">
      <button className="bs-skip" data-show={thumb || undefined} onClick={() => main.current?.focus()}>
        본문으로 건너뛰기
      </button>
      <header>
        <strong>WhiteSheep</strong>
        <nav aria-label="주 메뉴">
          {['게임', '소식', '사용 안내'].map((x) => (
            <button key={x} aria-current={now === x ? 'page' : undefined} onClick={() => setNow(x)}>
              {x}
            </button>
          ))}
        </nav>
      </header>
      <main ref={main} tabIndex={-1} aria-label="본문">
        <h3>{now}</h3>
        <p className="wc-muted">이 예제를 누른 뒤 Shift+Tab, Tab으로 옮겨 보면 건너뛰기 링크가 위에 나와요.</p>
        <button className="wc-btn is-outline">본문의 첫 버튼</button>
      </main>
    </div>
  );
}

/** 하던 일을 가리지 않고 옆에서 돕는다. 쓰던 글은 여닫아도 그대로 있다. */
export function HelpPanel({ thumb = false }: P = {}) {
  const id = useId();
  const [open, setOpen] = useState(true);
  const [text, setText] = useState('');
  const [now, setNow] = useState<'app' | 'text'>('app');
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <div className="wc">
      <div className="wc-row bs-between">
        <h3 className="wc-title">문의하기</h3>
        <button ref={opener} className="wc-btn is-outline" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <Icon name="help" size={18} />
          도움말
        </button>
      </div>
      <div className="bs-help" data-open={open || undefined}>
        <div className="bs-help-form">
          <div className="wc-field">
            <label htmlFor={`${id}a`}>앱 이름과 버전</label>
            <input id={`${id}a`} className="wc-input" placeholder="예: 칸지결 2.1" onFocus={() => setNow('app')} />
          </div>
          <div className="wc-field">
            <label htmlFor={`${id}t`}>겪은 일</label>
            <textarea id={`${id}t`} className="wc-input wc-textarea" rows={thumb ? 2 : 3} value={text} onFocus={() => setNow('text')} onChange={(e) => setText(e.target.value)} />
          </div>
        </div>
        <aside
          id={id}
          hidden={!open}
          aria-label="도움말"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              opener.current?.focus();
            }
          }}
        >
          <div className="wc-row bs-between">
            <h4>{now === 'app' ? '버전은 어디에 있나요?' : '무엇을 쓰면 되나요?'}</h4>
            <button className="wc-icon-btn" aria-label="도움말 닫기" onClick={() => (setOpen(false), opener.current?.focus())}>
              <Icon name="close" size={20} />
            </button>
          </div>
          <p>{now === 'app' ? '앱의 설정 맨 아래에 있어요. 모르면 비워 두어도 돼요.' : '무엇을 누른 뒤에 어떤 일이 생겼는지 순서대로 써 주세요. 비밀번호는 쓰지 마세요.'}</p>
        </aside>
      </div>
    </div>
  );
}

/* ── 옆 메뉴 ── */

type Place = { name: string; icon: IconName; count?: number; body: string };
export type SidebarProps = P & { label: string; groups: { name?: string; items: Place[] }[]; start: string; mini?: boolean };

/** 넓은 화면의 목적지 목록. 지금 있는 곳을 색과 굵기로 함께 알리고, 이동하면 옆 내용이 바뀐다. */
export function Sidebar({ label, groups, start, mini = false }: SidebarProps) {
  const [now, setNow] = useState(start);
  const [slim, setSlim] = useState(false);
  const all = groups.flatMap((g) => g.items);
  const here = all.find((x) => x.name === now)!;
  return (
    <div className="wc bs-side" data-slim={slim || undefined}>
      <nav aria-label={label} onKeyDown={(e) => rovingKeyDown(e, { selector: '[data-go]', orientation: 'vertical', loop: false })}>
        {mini && (
          <button className="wc-icon-btn" aria-label={slim ? '메뉴 펼치기' : '메뉴 접기'} aria-expanded={!slim} onClick={() => setSlim(!slim)}>
            <Icon name="menu" size={20} />
          </button>
        )}
        {groups.map((g, i) => (
          <div key={i}>
            {g.name && <h3>{g.name}</h3>}
            <ul>
              {g.items.map((x) => (
                <li key={x.name}>
                  <button data-go="" title={slim ? x.name : undefined} aria-label={slim ? x.name : undefined} aria-current={now === x.name ? 'page' : undefined} onClick={() => setNow(x.name)}>
                    <Icon name={x.icon} size={20} filled={now === x.name} />
                    <span>{x.name}</span>
                    {x.count !== undefined && (
                      <em>
                        {x.count}
                        <span className="wc-visually-hidden">개</span>
                      </em>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <main>
        <h3>{here.name}</h3>
        <p className="wc-muted">{here.body}</p>
      </main>
    </div>
  );
}

/* ── 모바일 화면 ── */

const ROWS = ['山 메 산', '川 내 천', '水 물 수', '火 불 화', '木 나무 목', '金 쇠 금', '土 흙 토', '日 날 일', '月 달 월', '人 사람 인', '海 바다 해', '風 바람 풍', '花 꽃 화', '草 풀 초'];

/** 왼쪽은 뒤로, 가운데는 지금 화면 이름, 오른쪽은 이 화면에서 할 일 두 개까지. 내리면 경계가 생긴다. */
export function AppBar({ thumb = false }: P = {}) {
  const [down, setDown] = useState(false);
  const [on, setOn] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const pick = on.length > 0;
  return (
    <div className="wc bs-app">
      <header className="bs-bar" data-down={down || undefined}>
        {pick ? (
          <button className="wc-icon-btn" aria-label="고르기 끝내기" onClick={() => setOn([])}>
            <Icon name="close" />
          </button>
        ) : (
          <button className="wc-icon-btn" aria-label="뒤로" onClick={() => setSay('앞 화면으로 돌아가요.')}>
            <Icon name="arrow_back" />
          </button>
        )}
        <h3 aria-live="polite">{pick ? `${on.length}개 골랐어요` : '기초 한자'}</h3>
        {pick ? (
          <button className="wc-icon-btn" aria-label="고른 것 보관" onClick={() => (setSay(`${on.length}개를 보관했어요.`), setOn([]))}>
            <Icon name="archive" />
          </button>
        ) : (
          <>
            <button className="wc-icon-btn" aria-label="찾기" onClick={() => setSay('찾기를 열어요.')}>
              <Icon name="search" />
            </button>
            <button className="wc-icon-btn" aria-label="더 보기" onClick={() => setSay('할 일 목록을 열어요.')}>
              <Icon name="more_vert" />
            </button>
          </>
        )}
      </header>
      <div className="bs-scroll" onScroll={(e) => setDown(e.currentTarget.scrollTop > 4)}>
        <ul className="wc-card is-list">
          {ROWS.map((r) => (
            <li key={r} className="wc-line">
              <label className="wc-row bs-check">
                <input type="checkbox" checked={on.includes(r)} onChange={() => setOn(on.includes(r) ? on.filter((x) => x !== r) : [...on, r])} />
                {r}
              </label>
            </li>
          ))}
        </ul>
        {!thumb && (
          <span className="wc-muted" role="status">
            {say}
          </span>
        )}
      </div>
    </div>
  );
}

const TABS: { name: string; icon: IconName; body: string; badge?: number }[] = [
  { name: '학습', icon: 'school', body: '오늘 배울 한자 10개가 기다려요.' },
  { name: '단어장', icon: 'menu_book', body: '저장한 한자가 24개 있어요.', badge: 3 },
  { name: '기록', icon: 'bar_chart', body: '7일째 이어서 하고 있어요.' },
  { name: '설정', icon: 'settings', body: '알림은 저녁 8시에 와요.' },
];

/** 자주 가는 곳 3~5개. 이름을 늘 함께 보이고, 할 일이 아니라 갈 곳만 둔다. */
export function BottomTabs() {
  const [now, setNow] = useState('학습');
  const [seen, setSeen] = useState(false);
  const here = TABS.find((t) => t.name === now)!;
  return (
    <div className="wc bs-app">
      <main className="bs-scroll">
        <h3 className="wc-title">{here.name}</h3>
        <p className="wc-muted">{here.body}</p>
      </main>
      <nav className="bs-tabs" aria-label="주 메뉴">
        {TABS.map((t) => {
          const badge = t.badge && !seen ? t.badge : 0;
          return (
            <button
              key={t.name}
              aria-current={now === t.name ? 'page' : undefined}
              onClick={() => {
                setNow(t.name);
                if (t.badge) setSeen(true);
              }}
            >
              <span>
                <Icon name={t.icon} size={24} filled={now === t.name} />
                {badge > 0 && (
                  <em>
                    {badge}
                    <span className="wc-visually-hidden">개 새로 있음, </span>
                  </em>
                )}
              </span>
              {t.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

/** 이 화면에서 만드는 일 하나. 내려 읽는 동안에는 이름을 접고, 목록 끝에 버튼 자리를 비워 둔다. */
export function FloatingButton() {
  const [list, setList] = useState(['기초 한자', '여행 회화', '시험 앞 복습', '틀린 것 모음', '일터에서 쓰는 말', '음식 이름', '날씨와 계절', '몸과 건강']);
  const [slim, setSlim] = useState(false);
  const last = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="wc bs-app">
      <div
        className="bs-scroll is-fab"
        ref={box}
        onScroll={(e) => {
          const y = e.currentTarget.scrollTop;
          setSlim(y > last.current && y > 8);
          last.current = y;
        }}
      >
        <h3 className="wc-title">내 단어장 {list.length}개</h3>
        <ul className="wc-card is-list">
          {list.map((x) => (
            <li key={x} className="wc-line">
              <Icon name="menu_book" size={22} />
              <span>{x}</span>
            </li>
          ))}
        </ul>
        <span className="wc-visually-hidden" role="status">
          단어장 {list.length}개
        </span>
      </div>
      <button
        className="bs-fab"
        data-slim={slim || undefined}
        aria-label="단어장 만들기"
        onClick={() => {
          setList([`새 단어장 ${list.length - 7}`, ...list]);
          box.current?.scrollTo({ top: 0 });
        }}
      >
        <Icon name="add" size={24} />
        {!slim && <span>단어장 만들기</span>}
      </button>
    </div>
  );
}

/** 길게 읽는 화면에서도 다음 할 일이 늘 손에 닿게 아래에 붙인다. 버튼은 하나, 많아도 둘. */
export function StickyAction() {
  const [run, setRun] = useState(false);
  return (
    <div className="wc bs-app">
      <div className="bs-scroll">
        <h3 className="wc-title">오늘 배울 한자 {ROWS.length}개</h3>
        <ol className="wc-card is-list">
          {ROWS.map((r, i) => (
            <li key={r} className="wc-line">
              <b className="wc-muted">{i + 1}</b>
              <span>{r}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="bs-sticky">
        <span className="wc-muted" role="status">
          {run ? '학습하고 있어요' : '약 6분 걸려요'}
        </span>
        <button className={`wc-btn ${run ? 'is-tonal' : 'is-filled'}`} onClick={() => setRun(!run)}>
          {run ? '학습 끝내기' : '학습 시작'}
        </button>
      </div>
    </div>
  );
}

/* ── 데스크톱 창 ── */

const CMDS: { name: string; icon: IconName; more?: boolean }[] = [
  { name: '새 항목', icon: 'add' },
  { name: '저장', icon: 'save' },
  { name: '복제', icon: 'content_copy', more: true },
  { name: '내보내기', icon: 'upload_file', more: true },
];

/** 이 화면에서 자주 하는 일을 한 줄로. 덜 쓰는 일은 더 보기에 넣는다. 화살표 키로 옮겨 다닌다. */
export function CommandBar({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(thumb);
  const [say, setSay] = useState('');
  const box = useOverlay<HTMLDivElement>(open && !thumb, () => setOpen(false), { trap: false });
  const run = (name: string) => {
    setOpen(false);
    setSay(`${josa(name, '을/를')} 골랐어요.`);
  };
  return (
    <div className="wc">
      <div className="bs-cmd" role="toolbar" aria-label="단어장 명령" onKeyDown={(e) => !open && rovingKeyDown(e, { selector: ':scope > button, :scope > span > button' })}>
        {CMDS.filter((c) => !c.more).map((c, i) => (
          <button key={c.name} className={`wc-btn ${i ? 'is-text' : 'is-filled'}`} onClick={() => run(c.name)}>
            <Icon name={c.icon} size={18} />
            {c.name}
          </button>
        ))}
        <button className="wc-btn is-text" disabled>
          <Icon name="undo" size={18} />
          되돌리기
        </button>
        <span className="ws-pop-anchor" onBlur={(e) => !thumb && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
          <button className="wc-icon-btn" aria-label="더 보기" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name="more_horiz" size={20} />
          </button>
          {open && (
            <div ref={box.ref} className="ws-pop is-end" role="menu" aria-label="더 보기" onKeyDown={(e) => (box.onKeyDown(e), rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' }))}>
              {CMDS.filter((c) => c.more).map((c) => (
                <button key={c.name} role="menuitem" className="ws-opt" onClick={() => run(c.name)}>
                  <Icon name={c.icon} size={18} />
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </span>
      </div>
      <div className="wc-card bs-doc">
        <b>기초 한자</b>
        <p className="wc-muted">80자 · 오늘 고침</p>
      </div>
      <span className="wc-muted" role="status">
        {say}
      </span>
    </div>
  );
}

/** 창 맨 아래 한 줄. 지금 상태만 짧게 보이고, 급한 일은 여기에 두지 않는다. */
export function StatusBar() {
  const [text, setText] = useState('山 메 산\n川 내 천');
  const [saved, setSaved] = useState(true);
  const [zoom, setZoom] = useState(100);
  return (
    <div className="wc bs-app bs-edit">
      <textarea aria-label="단어장 편집" value={text} style={{ fontSize: `${(14 * zoom) / 100}px` }} onChange={(e) => (setText(e.target.value), setSaved(false))} />
      <footer className="bs-status">
        <span role="status">
          <Icon name={saved ? 'check_circle' : 'edit'} size={16} />
          {saved ? '저장됨' : '저장 안 됨'}
        </span>
        {!saved && <button onClick={() => setSaved(true)}>지금 저장</button>}
        <span className="bs-push">{text.split('\n').length}줄</span>
        <span>{text.replace(/\s/g, '').length}자</span>
        <button aria-label={`확대 ${zoom}%, 누르면 다음 크기`} onClick={() => setZoom(zoom >= 150 ? 100 : zoom + 25)}>
          {zoom}%
        </button>
      </footer>
    </div>
  );
}

/** 창 이름, 찾기, 창 버튼 세 개. 버튼은 오른쪽 끝에 붙이고 닫기만 붉게 바뀐다. */
export function TitleBar({ thumb = false }: P = {}) {
  const [mode, setMode] = useState<'normal' | 'max' | 'min' | 'closed'>('normal');
  if (mode === 'closed' || mode === 'min')
    return (
      <div className="wc bs-stage">
        <button className="wc-btn is-outline" autoFocus={!thumb} onClick={() => setMode('normal')}>
          <Icon name="menu_book" size={18} />
          {mode === 'min' ? '칸지결 Studio 다시 보기' : '칸지결 Studio 열기'}
        </button>
      </div>
    );
  return (
    <div className="wc bs-desk" data-max={mode === 'max' || undefined}>
      <div role="group" className="bs-window" aria-label="칸지결 Studio 창">
        <header onDoubleClick={() => setMode(mode === 'max' ? 'normal' : 'max')}>
          <Icon name="menu_book" size={16} />
          <b>칸지결 Studio</b>
          <button aria-label="최소화" onClick={() => setMode('min')}>
            <Icon name="remove" size={16} />
          </button>
          <button aria-label={mode === 'max' ? '이전 크기로' : '최대화'} onClick={() => setMode(mode === 'max' ? 'normal' : 'max')}>
            <Icon name={mode === 'max' ? 'content_copy' : 'crop_square'} size={16} />
          </button>
          <button aria-label="닫기" data-close="" onClick={() => setMode('closed')}>
            <Icon name="close" size={16} />
          </button>
        </header>
        <div>
          <b>기초 한자</b>
          <p className="wc-muted">제목 줄을 두 번 눌러도 창이 커져요.</p>
        </div>
      </div>
    </div>
  );
}

/** 가운데 손잡이를 끌거나 화살표 키로 너비를 바꾼다. 두 번 누르면 처음 너비로 돌아온다. */
export function ResizablePane() {
  const id = useId();
  const [w, setW] = useState(35);
  const box = useRef<HTMLDivElement>(null);
  const set = (n: number) => setW(Math.round(Math.min(60, Math.max(20, n))));
  const drag = (e: PointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || !box.current) return;
    const r = box.current.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  const keys = (e: KeyboardEvent) => {
    const to = { ArrowLeft: w - 5, ArrowRight: w + 5, Home: 20, End: 60 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    set(to);
  };
  return (
    <div className="wc bs-app">
      <div className="bs-split" ref={box} style={{ gridTemplateColumns: `${w}% 1px 1fr` }}>
        <nav id={id} aria-label="단어장">
          {['기초 한자', '여행 회화', '시험 앞 복습'].map((x, i) => (
            <button key={x} aria-current={i === 0 ? 'page' : undefined}>
              {x}
            </button>
          ))}
        </nav>
        <div
          role="separator"
          tabIndex={0}
          aria-label="단어장 목록 너비"
          aria-orientation="vertical"
          aria-controls={id}
          aria-valuemin={20}
          aria-valuemax={60}
          aria-valuenow={w}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={drag}
          onDoubleClick={() => setW(35)}
          onKeyDown={keys}
        />
        <main>
          <h3>기초 한자</h3>
          <p className="wc-muted">목록 너비 {w}%</p>
        </main>
      </div>
    </div>
  );
}

const HANJA = [
  { word: '山', read: '메 산', stroke: 3 },
  { word: '水', read: '물 수', stroke: 4 },
  { word: '海', read: '바다 해', stroke: 10 },
];

/** 고른 것의 속성을 오른쪽에서 고친다. 바꾸면 바로 반영되고, 고른 것이 바뀌면 내용도 따라 바뀐다. */
export function Inspector() {
  const id = useId();
  const [list, setList] = useState(HANJA);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(true);
  const now = list[at];
  return (
    <div className="wc bs-app bs-insp" data-open={open || undefined}>
      <header className="bs-bar">
        <h3>기초 한자</h3>
        <button className="wc-icon-btn" aria-label="속성" aria-pressed={open} onClick={() => setOpen(!open)}>
          <Icon name="info" size={20} filled={open} />
        </button>
      </header>
      <div className="bs-insp-body">
        <div className="bs-tiles" role="group" aria-label="한자">
          {list.map((x, i) => (
            <button key={x.word} aria-pressed={i === at} aria-label={`${x.word}, ${x.read}`} onClick={() => setAt(i)}>
              <span lang="zh-Hant">{x.word}</span>
              <small>{x.read}</small>
            </button>
          ))}
        </div>
        {open && (
          <aside aria-label={`${now.word} 속성`}>
            <h4>{now.word} 속성</h4>
            <div className="wc-field">
              <label htmlFor={id}>뜻과 소리</label>
              <input id={id} className="wc-input" value={now.read} onChange={(e) => setList(list.map((x, i) => (i === at ? { ...x, read: e.target.value } : x)))} />
            </div>
            <dl>
              <dt>획수</dt>
              <dd>{now.stroke}획</dd>
              <dt>급수</dt>
              <dd>8급</dd>
            </dl>
          </aside>
        )}
      </div>
    </div>
  );
}

/** 창 이름 옆에 자주 쓰는 도구만. 쓸 수 없는 도구는 숨기지 않고 흐리게 둔다. */
export function MacToolbar() {
  const [list, setList] = useState(['山 메 산', '水 물 수']);
  const [at, setAt] = useState(0);
  const extra = ROWS.filter((r) => !list.includes(r));
  const remove = () => {
    setList(list.filter((_, i) => i !== at));
    setAt(Math.max(0, Math.min(at, list.length - 2)));
  };
  return (
    <div className="wc bs-app">
      <header className="bs-bar">
        <h3>
          기초 한자 <small role="status">{list.length}개</small>
        </h3>
        <div role="toolbar" aria-label="단어장 도구" className="wc-row" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button' })}>
          <button className="wc-icon-btn" aria-label="추가" title="추가" disabled={!extra.length} onClick={() => (setList([...list, extra[0]]), setAt(list.length))}>
            <Icon name="add" size={20} />
          </button>
          <button className="wc-icon-btn" aria-label="고른 것 빼기" title="고른 것 빼기" disabled={!list.length} onClick={remove}>
            <Icon name="remove" size={20} />
          </button>
        </div>
      </header>
      <div className="bs-scroll">
        {list.length ? (
          <ul className="wc-card is-list">
            {list.map((x, i) => (
              <li key={x}>
                <button className="wc-line bs-row-btn" aria-pressed={i === at} onClick={() => setAt(i)}>
                  {x}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="wc-muted bs-none">단어가 없어요. 위의 추가로 넣어 주세요.</p>
        )}
      </div>
    </div>
  );
}

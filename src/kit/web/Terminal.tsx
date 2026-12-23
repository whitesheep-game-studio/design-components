import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import './Terminal.css';

/*
 * 번외 스타일: 터미널. WSDS terminal-dark 테마와 docs/04-patterns/terminal-style.md 를 따른다.
 * 예시 문구는 스튜디오 개발 도구로 바꿔 넣은 것이다. 프롬프트 기호($ › # ## ./ @)는 CSS 로만 붙인다.
 */

const NAV = ['tools', 'changelog', 'team', 'docs'];

const ART = [
  '+----------------------------------------------+',
  '|                                              |',
  '|   w h i t e s h e e p  /  s t u d i o        |',
  '|   ---------------------------------          |',
  '|   tokens . figma sync . kit export . qa      |',
  '|                                              |',
  '+----------------------------------------------+',
].join('\n');

export function Strip() {
  return (
    <div className="wt-strip" aria-hidden="true">
      <span>
        branch: <b>main</b>
      </span>
      <span>
        tokens: <b>398</b>
      </span>
      <span className="is-optional">
        themes: <b>6</b>
      </span>
      <span className="is-optional">
        ci: <b>manual</b>
      </span>
      <span className="is-alert">
        notice: <b>0.1.5 released</b>
      </span>
    </div>
  );
}

/** 머리: 로고 · 내비 · 도움 버튼. 좁은 폭에서는 메뉴 버튼과 펼침 패널(원본에 없던 모바일 메뉴). */
export function Head({ current = 'tools' }: { current?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="wt-head" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a className="wt-logo" href="#wt-top" aria-label="whitesheep 홈">
        whitesheep/
      </a>
      <nav className="wt-nav" aria-label="섹션">
        {NAV.map((n) => (
          <a key={n} href={`#wt-${n}`} aria-current={n === current ? 'page' : undefined}>
            {n}
          </a>
        ))}
      </nav>
      <button className="wt-chip wt-help" type="button">
        /help — type ?
      </button>
      <button className="wt-chip wt-menu-btn" type="button" aria-expanded={open} aria-controls="wt-menu" onClick={() => setOpen((v) => !v)}>
        {open ? 'close' : 'menu'}
      </button>
      {open && (
        <nav id="wt-menu" className="wt-menu" aria-label="섹션">
          {NAV.map((n) => (
            <a key={n} href={`#wt-${n}`} onClick={() => setOpen(false)}>
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section className="wt-hero" id="wt-top">
      <pre className="wt-art" role="img" aria-label="whitesheep studio">
        {ART}
      </pre>
      <h1>
        we keep the <span className="grn">design tokens</span> honest.
        <br />
        and the <span className="amb">release notes</span> boring.
        <span className="wt-cursor" aria-hidden="true" />
      </h1>
      <p className="wt-p">
        studio-cli is the small toolbox behind every whitesheep app: token validation, figma variable sync, catalog exports and contrast checks.
      </p>
      <p className="wt-p">no account, no telemetry. run it locally, read the diff, push when you are ready.</p>
      <div className="wt-cmds">
        <a className="wt-btn" href="#wt-tools">
          npm i -g studio-cli
        </a>
        <a className="wt-ghost" href="#wt-changelog">
          read the changelog
        </a>
        <a className="wt-ghost" href="#wt-team">
          meet the team
        </a>
      </div>
      <div className="wt-motd" role="note" aria-label="오늘의 알림">
        <div className="wt-motd-h" aria-hidden="true">
          message of the day
        </div>
        <p>
          <b>wsds 0.1.5</b> adds the optional <b>terminal-dark</b> theme — square corners, mono type, glow instead of shadow. existing themes are untouched.
        </p>
      </div>
    </section>
  );
}

const TOOLS = [
  {
    name: 'validate',
    body: 'Checks token types, layers and references, then measures 14 contrast pairs per theme.',
    badges: [['v0.1.5', 'live'], ['python']],
    status: 'active',
  },
  {
    name: 'figma-sync',
    body: 'Pushes semantic variables to Figma as modes. Refuses to overwrite when the file has fewer modes.',
    badges: [['v2.0', 'live'], ['figma'], ['use carefully', 'warn']],
    status: 'active',
  },
  {
    name: 'kit-export',
    body: 'Bundles one catalog example with its relative imports into a zip you can drop into a React app.',
    badges: [['v0.2', 'live'], ['react']],
    status: 'active',
  },
  {
    name: 'contrast',
    body: 'Prints WCAG ratios for any two tokens. Try `contrast text.muted surface.primary`.',
    badges: [['v1.1', 'live'], ['a11y']],
    status: 'active',
  },
  {
    name: './icons',
    body: 'Extracts only the Material Symbols your source actually references. 69 icons today.',
    badges: [['v1.0', 'live'], ['svg']],
    status: 'active',
  },
  {
    name: './legacy',
    body: 'Old Godot theme exporter. Kept for two games that still pin it. No new features.',
    badges: [['godot'], ['frozen']],
    status: 'quiet',
  },
] as const;

/** 1px 간격 머리카락 격자. 칸 전체가 링크가 되면 칸이 누르기 영역이다. */
export function Tools() {
  const headingId = useId();
  return (
    <section className="wt-sec" id="wt-tools" aria-labelledby={headingId}>
      <div className="wt-sec-h">
        <h2 id={headingId}>
          tools — <span className="grn">small, sharp, local.</span>
        </h2>
        <span className="wt-stat">
          6 tools · <b>5 active</b> · MIT
        </span>
      </div>
      <ul className="wt-grid">
        {TOOLS.map((t, i) => (
          <li key={t.name} className="wt-tool">
            <div className="wt-id">
              <span aria-hidden="true">// {String(i + 1).padStart(2, '0')}</span>
              <b className={t.status === 'quiet' ? 'is-quiet' : undefined}>{t.status}</b>
            </div>
            <h3>{t.name}</h3>
            <p>{t.body.split('`').map((part, j) => (j % 2 ? <code key={j}>{part}</code> : part))}</p>
            <div className="wt-badges">
              {t.badges.map(([label, kind]) => (
                <span key={label} className={`wt-badge${kind ? ` is-${kind}` : ''}`}>
                  {label}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LOG: Record<string, { date: string; title: string; code: string; body: string; files: string[] }[]> = {
  '2026': [
    {
      date: '2026-12-21',
      title: 'wsds 0.1.5',
      code: '— "phosphor"',
      body: 'optional terminal-dark theme and a style guide. muted text raised from 3.9:1 to 7.7:1 before anyone noticed.',
      files: ['diff (16 tokens)', 'contrast table', 'style guide'],
    },
    {
      date: '2026-12-21',
      title: 'wsds 0.1.4',
      code: '— "nine more"',
      body: 'nine component specs, a foldable layout pattern and 75 component tokens. no existing value changed.',
      files: ['diff (75 tokens)', 'selection guide'],
    },
    {
      date: '2026-12-15',
      title: 'wsds 0.1.2',
      code: '— "reading light"',
      body: 'a calmer theme for reading apps. figma now has five modes, which is four more than some files allow.',
      files: ['diff (9 tokens)', 'figma notes'],
    },
  ],
  '2025': [],
};

/** 연도 레일 + 날짜·제목·본문·파일 링크. 비어 있는 연도는 지어내지 않고 비었다고 말한다. */
export function Changelog() {
  const headingId = useId();
  const years = ['2026', '2025'];
  const [year, setYear] = useState(years[0]);
  const items = LOG[year];
  return (
    <section className="wt-sec" id="wt-changelog" aria-labelledby={headingId}>
      <div className="wt-sec-h">
        <h2 id={headingId}>
          changelog — <span className="amb">things we shipped.</span>
        </h2>
        <span className="wt-stat">
          last 30 days · <b>3 releases</b>
        </span>
      </div>
      <div className="wt-log">
        <div className="wt-years" role="group" aria-label="연도">
          {years.map((y) => (
            <button key={y} type="button" aria-pressed={y === year} onClick={() => setYear(y)}>
              {y} — {y === years[0] ? 'current' : 'archive'}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {items.length === 0 && <p className="wt-empty">no entries for {year} yet.</p>}
          {items.map((e) => (
            <article key={e.title} className="wt-entry">
              <time className="wt-date" dateTime={e.date}>
                {e.date}
              </time>
              <div>
                <h3>
                  {e.title}
                  <small>{e.code}</small>
                </h3>
                <p>{e.body}</p>
                <div className="wt-files">
                  {e.files.map((f) => (
                    <a key={f} href="#wt-changelog">
                      {f}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PEOPLE = [
  { name: 'sheep', role: 'lead · tokens', bio: 'keeps the semantic layer small and says no to new grays.', key: '7A1C 0B44 21EE 9F03', tone: '' },
  { name: 'mori', role: 'design · mobile', bio: 'draws islands, folds and the occasional terminal.', key: '3E90 5C12 AA07 4410', tone: 'is-amber' },
  { name: 'kit', role: 'eng · catalog', bio: 'writes the zip exporter and the tests that keep it honest.', key: '91F2 6D3B 0C58 E7A1', tone: 'is-red' },
  { name: 'gale', role: 'qa · a11y', bio: 'turns on 200% text and reduced motion before reading your PR.', key: '24BD 8E61 F390 1C7D', tone: 'is-dim' },
];
export function People() {
  const headingId = useId();
  return (
    <section className="wt-sec" id="wt-team" aria-labelledby={headingId}>
      <div className="wt-sec-h">
        <h2 id={headingId}>
          team — <span className="grn">@four_humans</span>
        </h2>
        <span className="wt-stat">
          since <b>2018-04-22</b>
        </span>
      </div>
      <ul className="wt-people">
        {PEOPLE.map((p) => (
          <li key={p.name} className="wt-person">
            <div className="wt-person-h">
              <span className={`wt-av ${p.tone}`} aria-hidden="true">
                {p.name[0].toUpperCase()}
              </span>
              <div>
                <h3>{p.name}</h3>
                <div className="wt-role">{p.role}</div>
              </div>
            </div>
            <p>{p.bio}</p>
            <div className="wt-key">
              pgp: <b>{p.key}</b>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function End() {
  const headingId = useId();
  return (
    <section className="wt-end" aria-labelledby={headingId}>
      <pre className="wt-art" aria-hidden="true">
        {'-----  end of file  -----\n[########################]'}
      </pre>
      <h2 id={headingId}>
        found a bad token? <span className="grn">open an issue.</span>
      </h2>
      <p className="wt-p">or send a patch with the contrast numbers. either way: thanks for reading this far.</p>
      <a className="wt-btn" href="#wt-top">
        git clone design-system
      </a>
    </section>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="wt">
      {children}
      <div className="wt-scan" aria-hidden="true" />
    </div>
  );
}

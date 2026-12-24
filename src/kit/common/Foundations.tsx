import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

/* WSDS 0.2.0 토큰 킷·아이콘 가이드를 카탈로그 변수(--ws-*)로 그린다. */

type Swatch = [label: string, cssVar: string, on?: string];
const COLOR_GROUPS: [string, Swatch[]][] = [
  [
    '배경·표면',
    [
      ['바탕', '--ws-bg'],
      ['표면', '--ws-surface'],
      ['옅은 구역', '--ws-surface-low'],
      ['선택', '--ws-surface-high'],
      ['뒤집힌 표면', '--ws-inverse', '--ws-on-inverse'],
    ],
  ],
  [
    '글자·아이콘',
    [
      ['본문', '--ws-on'],
      ['보조', '--ws-on-variant'],
      ['흐림', '--ws-on-muted'],
      ['뒤집힌 글자', '--ws-on-inverse', '--ws-inverse'],
    ],
  ],
  [
    '링크·동작',
    [
      ['링크', '--ws-link'],
      ['방문한 링크', '--ws-link-visited'],
      ['주 동작', '--ws-primary', '--ws-on-primary'],
      ['주 동작 연한 칸', '--ws-primary-container', '--ws-on-primary-container'],
    ],
  ],
  [
    '테두리·입력',
    [
      ['강한 테두리', '--ws-outline'],
      ['입력 테두리', '--ws-input-border'],
      ['약한 테두리', '--ws-outline-variant'],
      ['구분선', '--ws-divider'],
    ],
  ],
  [
    '상태',
    [
      ['성공', '--ws-success'],
      ['성공 연한 칸', '--ws-success-container', '--ws-on-success-container'],
      ['경고', '--ws-warning'],
      ['경고 연한 칸', '--ws-warning-container', '--ws-on-warning-container'],
      ['오류', '--ws-danger'],
      ['오류 연한 칸', '--ws-danger-container', '--ws-on-danger-container'],
      ['안내', '--ws-info'],
      ['안내 연한 칸', '--ws-info-container', '--ws-on-info-container'],
    ],
  ],
];
const SPACE = ['half', '1', '2', '3', '4', '5', '6', '8', '10', '12', '16'];
const TYPE: [string, string, string, string][] = [
  ['display', '--ws-text-display', '--ws-weight-bold', '--ws-leading-tight'],
  ['title', '--ws-text-title', '--ws-weight-bold', '--ws-leading-tight'],
  ['heading', '--ws-text-heading', '--ws-weight-semibold', '--ws-leading-tight'],
  ['body-lg', '--ws-text-body-lg', '--ws-weight-regular', '--ws-leading-body'],
  ['body', '--ws-text-body', '--ws-weight-regular', '--ws-leading-body'],
  ['label', '--ws-text-label', '--ws-weight-medium', '--ws-leading-snug'],
  ['caption', '--ws-text-caption', '--ws-weight-regular', '--ws-leading-snug'],
];
const RADIUS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'];

function hex(v: string) {
  const m = v.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lum(c: number[]) {
  const [r, g, b] = c.map((x) => {
    x /= 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string) {
  const x = hex(a);
  const y = hex(b);
  if (!x || !y) return null;
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

/** 토큰 킷: 색 역할·간격·글자 단계·모서리·크기·그림자·움직임. 라이트/다크를 바꿔 본다. */
export function TokenKit({ thumb = false }: { thumb?: boolean } = {}) {
  /** 고르기 전에는 바깥 테마를 그대로 따른다. */
  const [mode, setDark] = useState<boolean | null>(null);
  const [outer, setOuter] = useState(false);
  const dark = mode ?? outer;
  const box = useRef<HTMLDivElement>(null);
  const [vals, setVals] = useState<Record<string, string>>({});
  const vars = useMemo(() => COLOR_GROUPS.flatMap(([, list]) => list.flatMap(([, v, on]) => (on ? [v, on] : [v]))).concat('--ws-surface'), []);
  useEffect(() => {
    if (!box.current) return;
    setOuter(box.current.parentElement?.closest<HTMLElement>('[data-theme]')?.dataset.theme === 'dark');
    const cs = getComputedStyle(box.current);
    const next = Object.fromEntries(vars.map((v) => [v, cs.getPropertyValue(v).trim()]));
    // 바깥에서 테마가 바뀌면 의존값 없이 색만 달라지므로 그릴 때마다 견준다.
    setVals((old) => (vars.every((v) => old[v] === next[v]) ? old : next));
  });
  const groups = thumb ? COLOR_GROUPS.slice(0, 3) : COLOR_GROUPS;
  return (
    <div ref={box} className={(mode === null ? '' : 'ws ') + 'wc-tk' + (thumb ? ' thumb' : '')} data-theme={mode === null ? undefined : dark ? 'dark' : 'light'}>
      <div className="wc-tk-head">
        <b>토큰 킷</b>
        <div className="wc-tk-mode" role="group" aria-label="화면 모드">
          <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>
            라이트
          </button>
          <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>
            다크
          </button>
        </div>
      </div>
      <h3>색 — 역할</h3>
      {groups.map(([name, list]) => (
        <section key={name} className="wc-tk-group" aria-label={name}>
          <small>{name}</small>
          <div className="wc-tk-swatches">
            {list.map(([label, v, on]) => {
              const r = on || name !== '배경·표면' ? ratio(vals[on ?? '--ws-surface'] ?? '', vals[v] ?? '') : null;
              return (
                <div key={v} className="wc-tk-sw">
                  <span className="chip" style={{ background: `var(${v})`, color: on ? `var(${on})` : undefined }}>
                    {on ? '가' : ''}
                  </span>
                  <span className="name">{label}</span>
                  <code>{v.slice(2)}</code>
                  {r && <span className={'ratio' + (r >= 4.5 ? ' ok' : r >= 3 ? ' mid' : '')}>{r.toFixed(1)}:1</span>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!thumb && (
        <>
          <h3>간격</h3>
          <div className="wc-tk-bars">
            {SPACE.map((s) => (
              <div key={s} className="wc-tk-bar">
                <code>space-{s}</code>
                <i style={{ width: `var(--ws-space-${s})` }} />
              </div>
            ))}
          </div>
          <h3>글자 단계</h3>
          <div className="wc-tk-type">
            {TYPE.map(([n, size, weight, leading]) => (
              <div key={n} className="row">
                <code>{n}</code>
                <span style={{ fontSize: `var(${size})`, fontWeight: `var(${weight})` as unknown as number, lineHeight: `var(${leading})` }}>
                  다람쥐 헌 쳇바퀴
                </span>
              </div>
            ))}
          </div>
          <h3>모서리 · 그림자</h3>
          <div className="wc-tk-shapes">
            {RADIUS.map((r) => (
              <div key={r} className="shape" style={{ borderRadius: `var(--ws-radius-${r})` }}>
                <code>radius-{r}</code>
              </div>
            ))}
            {[1, 2, 3].map((e) => (
              <div key={e} className="shape lift" style={{ boxShadow: `var(--ws-shadow-${e})` }}>
                <code>shadow-{e}</code>
              </div>
            ))}
          </div>
          <h3>컨트롤 높이 · 터치 영역</h3>
          <div className="wc-tk-controls">
            {['sm', 'md', 'lg'].map((c) => (
              <span key={c} style={{ height: `var(--ws-control-${c})` }}>
                control-{c}
              </span>
            ))}
            <span className="touch">touch 48</span>
          </div>
        </>
      )}
    </div>
  );
}

const ICON_GROUPS: [string, IconName[]][] = [
  [
    '탐색',
    [
      'home',
      'search',
      'menu',
      'arrow_back',
      'arrow_forward',
      'chevron_left',
      'chevron_right',
      'keyboard_arrow_down',
      'keyboard_arrow_up',
      'close',
      'more_vert',
      'more_horiz',
      'apps',
      'open_in_new',
    ],
  ],
  [
    '동작',
    [
      'add',
      'edit',
      'delete',
      'content_copy',
      'share',
      'download',
      'upload',
      'refresh',
      'filter_list',
      'swap_vert',
      'sort',
      'undo',
      'redo',
      'check',
      'attach_file',
      'link',
      'print',
      'save',
    ],
  ],
  ['상태', ['check_circle', 'warning', 'error', 'info', 'help', 'cancel', 'block', 'verified', 'pending', 'sync_problem']],
  ['사람·소통', ['account_circle', 'person', 'group', 'notifications', 'mail', 'call', 'chat', 'send', 'forum', 'support_agent']],
  [
    '보기·설정',
    [
      'settings',
      'visibility',
      'visibility_off',
      'lock',
      'lock_open',
      'language',
      'dark_mode',
      'light_mode',
      'contrast',
      'text_fields',
      'tune',
      'accessibility_new',
    ],
  ],
  ['콘텐츠·파일', ['description', 'folder', 'image', 'photo_camera', 'star', 'bookmark', 'favorite', 'label', 'inventory_2', 'article']],
  ['시간·장소', ['calendar_month', 'schedule', 'event', 'history', 'location_on', 'map', 'public', 'alarm']],
  ['미디어', ['play_arrow', 'pause', 'stop', 'skip_previous', 'skip_next', 'replay', 'volume_up', 'volume_off', 'mic', 'fullscreen']],
  ['학습·게임', ['school', 'menu_book', 'quiz', 'trophy', 'leaderboard', 'sports_esports', 'timer', 'lightbulb', 'extension', 'workspace_premium']],
];
const SIZES = [16, 20, 24, 32, 40];
/** RTL 화면에서 좌우를 뒤집는 아이콘(WSDS iconography "RTL 뒤집기"). 나머지는 그대로, help 는 아랍어 전용 모양을 따로 쓴다. */
const RTL_FLIP = new Set<string>(['arrow_back', 'arrow_forward', 'chevron_left', 'chevron_right', 'open_in_new', 'undo', 'redo', 'send', 'sort', 'article', 'description', 'label', 'chat', 'forum', 'volume_up', 'volume_off']);

/** 아이콘 세트: 뜻별 묶음, 크기 5단계, 채움(선택 상태) 비교, 이름 검색. 누르면 이름을 복사한다. */
export function IconSet({ thumb = false }: { thumb?: boolean } = {}) {
  const [q, setQ] = useState('');
  const [size, setSize] = useState(24);
  const [filled, setFilled] = useState(false);
  const [copied, setCopied] = useState('');
  const [rtl, setRtl] = useState(false);
  const groups = (thumb ? ICON_GROUPS.slice(0, 3) : ICON_GROUPS)
    .map(([g, list]) => [g, list.filter((n) => n.includes(q.trim().toLowerCase().replace(/\s+/g, '_')))] as [string, IconName[]])
    .filter(([, list]) => list.length);
  const total = ICON_GROUPS.reduce((n, [, l]) => n + l.length, 0);
  const copy = (n: string) => {
    navigator.clipboard?.writeText(n).catch(() => {});
    setCopied(n);
  };
  return (
    <div className={'wc-ic' + (thumb ? ' thumb' : '')}>
      <div className="wc-ic-bar">
        <label className="wc-ic-search">
          <Icon name="search" size={20} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`아이콘 ${total}개에서 찾기`} aria-label="아이콘 이름 검색" />
        </label>
        <div className="wc-tk-mode" role="group" aria-label="크기">
          {SIZES.map((s) => (
            <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
        <label className="wc-ic-fill">
          <input type="checkbox" checked={filled} onChange={(e) => setFilled(e.target.checked)} /> 채움(선택 상태)
        </label>
        <label className="wc-ic-fill">
          <input type="checkbox" checked={rtl} onChange={(e) => setRtl(e.target.checked)} /> RTL 미리보기
        </label>
      </div>
      {groups.map(([g, list]) => (
        <section key={g} aria-label={g}>
          <small>
            {g} <span>{list.length}</span>
          </small>
          <div className="wc-ic-grid" dir={rtl ? 'rtl' : undefined}>
            {list.map((n) => (
              <button key={n} type="button" className={'wc-ic-cell' + (rtl && RTL_FLIP.has(n) ? ' is-flip' : '')} onClick={() => copy(n)} title={`${n} 복사${RTL_FLIP.has(n) ? ' · RTL에서 뒤집기' : ''}`}>
                <Icon name={n} size={size} filled={filled} />
                <code>{n}</code>
              </button>
            ))}
          </div>
        </section>
      ))}
      {!groups.length && <p className="wc-ic-empty">“{q}”에 맞는 아이콘이 없어요. 영어 이름으로 찾아 보세요.</p>}
      <p className="wc-ic-status" role="status">
        {copied ? `${copied} 복사함` : rtl ? `RTL: 방향 아이콘 ${RTL_FLIP.size}개만 뒤집고 나머지는 그대로` : 'Material Symbols Outlined 400 · 누르면 이름 복사'}
      </p>
    </div>
  );
}

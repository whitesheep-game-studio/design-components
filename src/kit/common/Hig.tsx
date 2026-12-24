import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { Icon } from '../Icon';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './hig.css';
import { josa } from './josa';
import { rovingKeyDown, typeAhead, useOverlay } from '../a11y';

/*
 * WSDS 0.3.2 명세(Popover, Chart, Gauge, Share sheet, Edit menu, Menu bar, Image view, Color picker, Widget, Notification)의 공통 예제.
 * 근거: Apple HIG 해당 페이지(확인 2026-12-21). Apple 자산·글꼴·기호는 쓰지 않았다. 색은 --ws-* 의미 색만 쓴다.
 */

function useToast(): [string, (text: string) => void] {
  const [text, setText] = useState('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return [text, (t: string) => {
    setText(t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setText(''), 2200);
  }];
}

function Toast({ text }: { text: string }) {
  return <p className="hg-toast" role="status" aria-live="polite">{text}</p>;
}

/* ---------- Popover ---------- */

/** 넓은 화면 전용. 한 번에 하나, 바깥·Esc로 닫으면 값을 저장하고 기준 버튼으로 포커스를 돌린다. */
export function Popover({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState<'font' | 'filter' | null>(thumb ? 'font' : null);
  const [size, setSize] = useState('보통');
  const [furigana, setFurigana] = useState(true);
  const [only, setOnly] = useState(false);
  const refs = { font: useRef<HTMLButtonElement>(null), filter: useRef<HTMLButtonElement>(null) };
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (open && !thumb) panel.current?.querySelector<HTMLElement>('button, input')?.focus();
  }, [open, thumb]);
  const close = () => {
    const was = open;
    setOpen(null);
    if (was) refs[was].current?.focus();
  };
  useEffect(() => {
    if (!open || thumb) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !refs.font.current?.contains(t) && !refs.filter.current?.contains(t)) setOpen(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  });
  const trigger = (key: 'font' | 'filter', icon: 'text_fields' | 'filter_list', label: string) => (
    <button ref={refs[key]} className="wc-btn is-outline" aria-expanded={open === key} aria-controls={id} onClick={() => setOpen(open === key ? null : key)}>
      <Icon name={icon} size={18} />
      {label}
    </button>
  );
  return (
    <div className="wc hg-pop-sample" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="hg-toolbar">
        {trigger('font', 'text_fields', '글꼴')}
        {trigger('filter', 'filter_list', '필터')}
        <span className="wc-muted">크기 {size} · 후리가나 {furigana ? '켬' : '끔'}{only ? ' · 미암기만' : ''}</span>
      </div>
      {open && (
        <div ref={panel} id={id} className={`hg-pop is-${open}`} role="dialog" aria-label={open === 'font' ? '글꼴' : '필터'}>
          <span className="hg-pop-arrow" aria-hidden="true" />
          {open === 'font' ? (
            <>
              <strong>글자 크기</strong>
              <div className="hg-seg" role="radiogroup" aria-label="글자 크기">
                {['작게', '보통', '크게'].map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
              <label className="hg-check"><input type="checkbox" checked={furigana} onChange={(e) => setFurigana(e.target.checked)} /> 후리가나 보이기</label>
            </>
          ) : (
            <label className="hg-check"><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} /> 아직 못 외운 단어만</label>
          )}
          <p className="wc-muted">바깥을 누르거나 Esc를 누르면 저장하고 닫혀요.</p>
        </div>
      )}
      <p className="wc-muted hg-note">폰(폭 600 미만)에서는 같은 내용을 아래 시트로 띄운다.</p>
    </div>
  );
}

/* ---------- Chart ---------- */

const WEEK = [
  { d: '월', v: 25 }, { d: '화', v: 40 }, { d: '수', v: 45 }, { d: '목', v: 20 }, { d: '금', v: 55 }, { d: '토', v: 60 }, { d: '일', v: 35 },
];
const GOAL = 40;

/** 요약 문장 먼저, 막대는 0부터, 목표는 점선+라벨(색만으로 구분 안 함), 화살표 키로 값 보기, 표 보기 제공. */
export function Chart({ thumb = false }: { thumb?: boolean } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState<'bar' | 'line'>('bar');
  const [sel, setSel] = useState<number | null>(thumb ? 5 : null);
  const [table, setTable] = useState(false);
  const plot = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(560);
  useEffect(() => {
    const el = plot.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [table]);
  const H = 200, pad = 28, max = 60;
  const x = (i: number) => pad + i * ((W - pad * 2) / (WEEK.length - 1));
  const bw = Math.min(36, (W - pad * 2) / WEEK.length - 10);
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const total = WEEK.reduce((s, w) => s + w.v, 0);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') setSel((s) => Math.min(WEEK.length - 1, (s ?? -1) + 1));
    else if (e.key === 'ArrowLeft') setSel((s) => Math.max(0, (s ?? WEEK.length) - 1));
    else return;
    e.preventDefault();
  };
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="이번 주 학습 시간" shape="chart" title="이번 주 학습 시간" />,
        empty: <Message icon="bar_chart" heading="이번 주 학습 시간" title="이번 주 기록이 없어요" text="한 번이라도 공부하면 요일별 시간이 그려져요." />,
        error: <LoadError what="학습 시간을" heading="이번 주 학습 시간" retry={demo.back} />,
      }}>
      <div className="wc hg-chart-sample">
        <div className="wc-card hg-chart">
          <div className="hg-chart-head">
            <div>
              <strong>이번 주 학습 시간</strong>
              <p className="wc-muted">합계 {total}분, 지난주보다 20% 늘었어요. 목표({GOAL}분)를 4일 넘겼어요.</p>
            </div>
            <div className="hg-seg is-small" role="radiogroup" aria-label="차트 종류">
              <button role="radio" aria-checked={kind === 'bar'} onClick={() => setKind('bar')}>막대</button>
              <button role="radio" aria-checked={kind === 'line'} onClick={() => setKind('line')}>선</button>
            </div>
          </div>
          {table ? (
            <table className="hg-table">
              <caption className="wc-muted">요일별 학습 시간(분)</caption>
              <thead><tr><th scope="col">요일</th><th scope="col">분</th><th scope="col">목표 달성</th></tr></thead>
              <tbody>{WEEK.map((w) => <tr key={w.d}><th scope="row">{w.d}</th><td>{w.v}</td><td>{w.v >= GOAL ? '예' : '아니요'}</td></tr>)}</tbody>
            </table>
          ) : (
            <div ref={plot} className="hg-plot" tabIndex={0} role="group" aria-label={`이번 주 학습 시간 ${kind === 'bar' ? '막대' : '선'} 차트, 7일. 화살표 키로 요일별 값을 들어요.`} onKeyDown={onKey}>
              <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                {[0, 30, 60].map((t) => (
                  <g key={t}>
                    <line x1={pad} x2={W - 4} y1={y(t)} y2={y(t)} className="hg-grid" />
                    <text x={pad - 6} y={y(t) + 4} className="hg-axis" textAnchor="end">{t}</text>
                  </g>
                ))}
                <line x1={pad} x2={W - 4} y1={y(GOAL)} y2={y(GOAL)} className="hg-goal" />
                <text x={W - 4} y={y(GOAL) - 4} className="hg-axis" textAnchor="end">목표 {GOAL}</text>
                {kind === 'bar'
                  ? WEEK.map((w, i) => (
                      <rect key={w.d} x={x(i) - bw / 2} y={y(w.v)} width={bw} height={y(0) - y(w.v)} rx="4" className={`hg-bar${sel === i ? ' is-sel' : ''}`} onClick={() => setSel(i)} />
                    ))
                  : (
                    <>
                      <polyline className="hg-line" points={WEEK.map((w, i) => `${x(i)},${y(w.v)}`).join(' ')} />
                      {WEEK.map((w, i) => <circle key={w.d} cx={x(i)} cy={y(w.v)} r={sel === i ? 6 : 4} className={`hg-dot${sel === i ? ' is-sel' : ''}`} onClick={() => setSel(i)} />)}
                    </>
                  )}
                {WEEK.map((w, i) => <text key={w.d} x={x(i)} y={H - 6} className="hg-axis" textAnchor="middle">{w.d}</text>)}
              </svg>
              {sel !== null && (
                <span className="hg-bubble" style={{ left: `${(x(sel) / W) * 100}%`, top: `${(y(WEEK[sel].v) / H) * 100}%` }}>
                  {WEEK[sel].d}요일 {WEEK[sel].v}분
                </span>
              )}
              <span className="hg-sr" aria-live="polite">{sel !== null ? `${WEEK[sel].d}요일, ${WEEK[sel].v}분${WEEK[sel].v >= GOAL ? ', 목표 달성' : ''}` : ''}</span>
            </div>
          )}
          <button className="wc-btn is-text hg-self-start" aria-pressed={table} onClick={() => setTable(!table)}>{table ? '차트로 보기' : '표로 보기'}</button>
        </div>
      </div>
    </States>
  );
}

/* ---------- Gauge ---------- */

/** 값 하나와 범위. 경고 구간은 색 + 아이콘 + 문구를 함께 바꾼다. */
export function Gauge(_: { thumb?: boolean } = {}) {
  const [v, setV] = useState(32);
  const max = 50;
  const ratio = v / max;
  const state = ratio >= 1 ? 'done' : ratio < 0.2 ? 'low' : 'normal';
  const r = 42, c = Math.PI * r * 1.5;
  return (
    <div className="wc hg-gauge-sample">
      <div className="wc-card hg-gauge-card">
        <div className={`hg-gauge is-${state}`} role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={v} aria-label="오늘 학습 목표" aria-valuetext={`${max}분 중 ${v}분`}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r={r} className="hg-g-track" strokeDasharray={`${c} 999`} transform="rotate(135 50 50)" />
            <circle cx="50" cy="50" r={r} className="hg-g-fill" strokeDasharray={`${c * Math.min(1, ratio)} 999`} transform="rotate(135 50 50)" />
          </svg>
          <div className="hg-g-label">
            <strong>{v}</strong>
            <span>/ {max}분</span>
          </div>
          <span className="hg-g-min">0</span>
          <span className="hg-g-max">{max}</span>
        </div>
        <p className="wc-muted hg-g-msg">
          {state === 'done' && <><Icon name="check" size={16} /> 오늘 목표를 채웠어요</>}
          {state === 'low' && <><Icon name="info" size={16} /> 아직 시작 전이에요</>}
          {state === 'normal' && <>목표까지 {max - v}분 남았어요</>}
        </p>
        <div className="wc-row hg-center">
          <button className="wc-btn is-outline" aria-label="5분 빼기" onClick={() => setV(Math.max(0, v - 5))}><Icon name="remove" size={18} /></button>
          <button className="wc-btn is-outline" aria-label="5분 더하기" onClick={() => setV(Math.min(60, v + 5))}><Icon name="add" size={18} /></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Share sheet ---------- */

/** 시스템 공유 창을 우선. 웹에서 navigator.share 가 없으면 링크 복사 + 앱 목록으로 대신한다. */
export function ShareSheet({ thumb = false, native = true }: { thumb?: boolean; native?: boolean } = {}) {
  const [open, setOpen] = useState(thumb);
  const [toast, show] = useToast();
  const btn = useRef<HTMLButtonElement>(null);
  const close = (msg?: string) => {
    setOpen(false);
    btn.current?.focus();
    if (msg) show(msg);
  };
  const sheet = useOverlay<HTMLDivElement>(open && !thumb, () => close(), { trap: native });
  const people = ['민지', '하루', '소라', '지훈'];
  const apps: { name: string; icon: 'chat' | 'mail' | 'link' | 'download' }[] = [
    { name: '메시지', icon: 'chat' }, { name: '메일', icon: 'mail' }, { name: '메모', icon: 'download' },
  ];
  const demo = useDemoState(() => setOpen(false));
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className={`wc hg-share-sample${native ? ' is-native' : ''}`} >
        <div className="hg-appbar">
          <strong>단어장 · N3 동사</strong>
          <button ref={btn} className="hg-icon-btn" aria-label="공유" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="ios_share" size={22} /></button>
        </div>
        {demo.is('failed') && <Notice title="민지에게 보내지 못했어요" text="단어장은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); show('민지에게 보냈어요'); }} />}
        <div className="wc-card hg-share-body">
          <p>食べる · 먹다</p>
          <p>飲む · 마시다</p>
          <p className="wc-muted">32개 단어</p>
        </div>
        {open && (
          <>
            {native && <div className="hg-scrim" onClick={() => close()} />}
            <div className={native ? 'hg-sheet' : 'hg-pop is-share'} role="dialog" aria-modal={native || undefined} aria-label="공유" ref={sheet.ref} onKeyDown={sheet.onKeyDown}>
              <div className="hg-share-preview">
                <span className="hg-thumb" aria-hidden="true" />
                <div><strong>단어장 · N3 동사</strong><p className="wc-muted">32개 단어 · 링크</p></div>
                {native && <button className="hg-icon-btn" aria-label="닫기" onClick={() => close()}><Icon name="close" size={20} /></button>}
              </div>
              {native && (
                <div className="hg-share-row" aria-label="받는 사람">
                  {people.map((p) => <button key={p} className="hg-share-app" onClick={() => close(`${p}에게 보냈어요`)}><span className="hg-avatar" aria-hidden="true">{p[0]}</span>{p}</button>)}
                </div>
              )}
              <div className="hg-share-row" aria-label="앱">
                {apps.map((a) => <button key={a.name} className="hg-share-app" onClick={() => close(`${josa(a.name, '으로/로')} 보냈어요`)}><span className="hg-app-icon" aria-hidden="true"><Icon name={a.icon} size={22} /></span>{a.name}</button>)}
              </div>
              <ul className="wc-card is-list hg-share-actions">
                <li><button className="wc-menu-item" onClick={() => close('링크를 복사했어요')}>링크 복사 <Icon name="content_copy" size={18} /></button></li>
                {native && <li><button className="wc-menu-item" onClick={() => close('인쇄를 열었어요')}>인쇄 <Icon name="print" size={18} /></button></li>}
              </ul>
            </div>
          </>
        )}
        <Toast text={toast} />
      </div>
    </States>
  );
}

/* ---------- Edit menu ---------- */

const SENTENCE = ['桜', 'が', '咲く', '季節', 'に', '会いましょう', '。'];

/** 편집할 수 없는 예문도 선택·복사한다. 앱 명령(단어장에 추가)은 복사 옆에 짧게. */
export function EditMenu({ thumb = false, vertical = false, touch = false, mac = false }: { thumb?: boolean; vertical?: boolean; touch?: boolean; mac?: boolean } = {}) {
  const [sel, setSel] = useState<number | null>(thumb ? 0 : null);
  const [toast, show] = useToast();
  const word = sel === null ? '' : SENTENCE[sel];
  const run = (msg: string) => {
    setSel(null);
    show(msg);
  };
  const items: [string, string][] = [['복사', `복사했어요: ${word}`], ['찾아보기', `"${word}" 뜻을 열었어요`], ['번역', '번역을 열었어요'], ['단어장에 추가', `단어장에 넣었어요: ${word}`]];
  const root = useRef<HTMLDivElement>(null);
  const words = () => [...(root.current?.querySelectorAll<HTMLButtonElement>('.hg-word') ?? [])];
  /** ↓ 로 메뉴에 들어가고, Esc 는 고른 낱말로 돌아간다. 복사 단축키는 메뉴 없이도 듣는다. */
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const inside = (e.target as HTMLElement).closest('[role="menu"]');
    const at = words().indexOf(e.target as HTMLButtonElement);
    const i = sel ?? (at < 0 ? null : at);
    if (e.key === 'Escape' && sel !== null) { words()[sel]?.focus(); setSel(null); }
    else if ((mac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'c' && i !== null) {
      e.preventDefault();
      navigator.clipboard?.writeText(SENTENCE[i]).catch(() => {});
      words()[i]?.focus();
      run(`복사했어요: ${SENTENCE[i]}`);
    } else if (!inside && at >= 0 && (e.key === 'ArrowDown' || e.key === 'ContextMenu')) {
      e.preventDefault();
      flushSync(() => setSel(at));
      root.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    } else if (inside && !typeAhead(e, '[role="menuitem"]')) rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'both' });
  };
  return (
    <div ref={root} className="wc hg-edit-sample" onKeyDown={onKey}>
      <p className="wc-muted">{vertical ? mac ? '단어에서 Control을 누른 채 클릭하거나 두 손가락으로 클릭하세요.' : '단어에서 오른쪽 클릭하거나 선택 후 메뉴 키를 누르세요.' : '단어를 길게 눌러 선택하세요(예제는 탭).'}</p>
      <div className="wc-card hg-sentence" lang="ja">
        {SENTENCE.map((w, i) => (
          <span key={i} className="hg-word-wrap">
            {sel === i && (
              <span className={`hg-editbar${vertical ? ' is-vertical' : ''}`} role="menu" aria-label="편집">
                {items.map(([label, msg]) => <button key={label} role="menuitem" onClick={() => { words()[i]?.focus(); run(msg); }}>{label}</button>)}
              </span>
            )}
            <button className={`hg-word${sel === i ? ' is-sel' : ''}`} aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)} onContextMenu={(e) => (e.preventDefault(), setSel(i))}>{w}</button>
          </span>
        ))}
      </div>
      <p className="wc-muted">{!touch && `${mac ? '⌘C는' : 'Ctrl+C는'} 메뉴 없이도 동작한다. `}같은 요소에 컨텍스트 메뉴를 함께 두지 않는다.</p>
      <Toast text={toast} />
    </div>
  );
}

/* ---------- Menu bar ---------- */

type MItem = { label: string; key?: string; disabled?: boolean; sep?: boolean };

/** 표준 순서(앱·파일·편집·보기·윈도우·도움말). 항목은 숨기지 않고 흐리게. 보이기/숨기기 이름은 상태를 따른다. */
export function MenuBar({ thumb = false, mac = true }: { thumb?: boolean; mac?: boolean } = {}) {
  const [open, setOpen] = useState<number | null>(null);
  const [sidebar, setSidebar] = useState(true);
  const [toast, show] = useToast();
  const bar = useRef<HTMLDivElement>(null);
  const cmd = mac ? '⌘' : 'Ctrl+';
  const menus: [string, MItem[]][] = [
    ...(mac ? [['단어장', [{ label: '단어장 정보' }, { label: '설정…', key: `${cmd},` }, { label: '', sep: true }, { label: '단어장 종료', key: `${cmd}Q` }]] as [string, MItem[]]] : []),
    ['파일', [{ label: '새 단어장', key: `${cmd}N` }, { label: '열기…', key: `${cmd}O` }, { label: '내보내기…', key: `${cmd}E` }, ...(mac ? [] : [{ label: '', sep: true }, { label: '설정', key: 'Ctrl+,' }, { label: '끝내기', key: 'Alt+F4' }])]],
    ['편집', [{ label: '실행 취소', key: `${cmd}Z` }, { label: '다시 실행', key: mac ? '⇧⌘Z' : 'Ctrl+Y', disabled: true }, { label: '', sep: true }, { label: '복사', key: `${cmd}C` }, { label: '붙여넣기', key: `${cmd}V`, disabled: true }, { label: '찾기…', key: `${cmd}F` }]],
    ['보기', [{ label: sidebar ? '사이드바 숨기기' : '사이드바 보기', key: mac ? '⌃⌘S' : 'Ctrl+Shift+S' }, { label: '', sep: true }, { label: '단어', key: `${cmd}1` }, { label: '복습', key: `${cmd}2` }, { label: '통계', key: `${cmd}3` }]],
    ['윈도우', [{ label: '최소화', key: mac ? '⌘M' : undefined }, { label: '확대/축소' }]],
    ['도움말', [{ label: '단어장 도움말' }]],
  ];
  const pick = (it: MItem) => {
    setOpen(null);
    if (it.label.startsWith('사이드바')) setSidebar(!sidebar);
    else show(`${it.label.replace('…', '')} 실행`);
  };
  const onKey = (e: KeyboardEvent) => {
    const tops = [...(bar.current?.querySelectorAll<HTMLButtonElement>('.hg-mb-top') ?? [])];
    const at = open ?? tops.indexOf(e.target as HTMLButtonElement);
    if (at < 0) return;
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const items = () => [...(bar.current?.querySelectorAll<HTMLButtonElement>('.hg-mb-drop button:not(:disabled)') ?? [])];
    if (step) {
      const to = (at + step + tops.length) % tops.length;
      if (open === null) tops[to].focus();
      else setOpen(to);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (open === null) flushSync(() => setOpen(at));
      const list = items();
      const now = list.indexOf(document.activeElement as HTMLButtonElement);
      list[e.key === 'ArrowDown' ? (now + 1) % list.length : now <= 0 ? list.length - 1 : now - 1]?.focus();
    } else if (e.key === 'Escape' && open !== null) {
      setOpen(null);
      tops[open].focus();
    } else return;
    e.preventDefault();
  };
  // 어디에 있든 막대로 들어간다: Windows 는 F10, macOS 는 Control+F2.
  useEffect(() => {
    if (thumb) return;
    const enter = (e: globalThis.KeyboardEvent) => {
      if (mac ? !(e.ctrlKey && e.key === 'F2') : e.key !== 'F10' || e.shiftKey) return;
      if (bar.current?.closest('[inert]')) return;
      e.preventDefault();
      bar.current?.querySelector<HTMLButtonElement>('.hg-mb-top')?.focus();
    };
    window.addEventListener('keydown', enter);
    return () => window.removeEventListener('keydown', enter);
  }, [mac, thumb]);
  useEffect(() => {
    if (open !== null) bar.current?.querySelectorAll<HTMLButtonElement>('.hg-mb-top')[open]?.focus();
  }, [open]);
  return (
    <div className={`hg-mb-sample${mac ? ' is-mac' : ' is-win'}`} onKeyDown={onKey}>
      <div ref={bar} className="hg-mb" role="menubar" aria-label="메뉴 막대">
        {menus.map(([title, items], i) => (
          <div key={title} className="hg-mb-menu">
            <button className={`hg-mb-top${i === 0 && mac ? ' is-app' : ''}`} role="menuitem" aria-haspopup="menu" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} onMouseEnter={() => open !== null && setOpen(i)}>{title}</button>
            {open === i && (
              <ul className="ws-pop hg-mb-drop" role="menu" aria-label={title}>
                {items.map((it, j) => it.sep ? <li key={j} role="separator" className="ws-opt-sep" /> : (
                  <li key={j}><button role="menuitem" className="ws-opt" disabled={it.disabled} onClick={() => pick(it)}><span>{it.label}</span>{it.key && <kbd>{it.key}</kbd>}</button></li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="hg-mb-body" onClick={() => setOpen(null)}>
        {sidebar && <aside className="hg-mb-side"><p>단어</p><p>복습</p><p>통계</p></aside>}
        <main className="hg-mb-main"><strong>N3 동사</strong><p className="wc-muted">메뉴의 모든 명령은 화면 안 버튼으로도 할 수 있다(전체 화면에서는 막대가 숨는다).</p></main>
      </div>
      <Toast text={toast} />
    </div>
  );
}

/* ---------- Image view ---------- */

const PICS = [
  { alt: '분홍 벚꽃 가지', g: 'linear-gradient(135deg,#f7c6d9,#f39bb8 55%,#7a9ccf)' },
  { alt: '해 질 녘 신사 도리이', g: 'linear-gradient(160deg,#ffcf8a,#f2785c 60%,#5b3a6b)' },
  { alt: '눈 덮인 산과 호수', g: 'linear-gradient(180deg,#cfe6ff,#8fb8e8 50%,#3d5a80)' },
  { alt: '녹차 한 잔', g: 'radial-gradient(circle at 50% 55%,#9ccf7f 0 28%,#f3efe4 29% 40%,#c9b48f 41%)' },
];

/** 비율 고정 썸네일, 눌러서 크게 보기(확대 버튼·키보드), 사진은 RTL에서도 뒤집지 않는다. 글자 위 어둡게 층. */
export function ImageView({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState<number | null>(thumb ? 0 : null);
  const [zoom, setZoom] = useState(1);
  const last = useRef<HTMLButtonElement | null>(null);
  const dlg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open !== null && !thumb) dlg.current?.querySelector<HTMLElement>('button')?.focus();
  }, [open, thumb]);
  const close = () => {
    setOpen(null);
    setZoom(1);
    last.current?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (open === null) return;
    if (e.key === 'Escape') close();
    else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.5));
    else if (e.key === '-') setZoom((z) => Math.max(1, z - 0.5));
    else if (e.key === 'ArrowRight') setOpen((open + 1) % PICS.length);
    else if (e.key === 'ArrowLeft') setOpen((open - 1 + PICS.length) % PICS.length);
  };
  const demo = useDemoState((s) => { if (s !== 'normal') setOpen(null); });
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="그림" shape="media" />,
        error: <Message icon="image" title="그림을 불러오지 못했어요" text="눈 덮인 산과 호수 그림이에요. 연결을 확인한 뒤 다시 시도해 주세요." action="다시 시도" onAction={demo.back} />,
      }}>
      <div className="wc hg-img-sample" onKeyDown={onKey}>
        <div className="hg-hero" style={{ background: PICS[1].g }} role="img" aria-label={PICS[1].alt}>
          <span className="hg-hero-dim" aria-hidden="true" />
          <strong>오늘의 풍경 단어</strong>
          <span>鳥居 · 도리이</span>
        </div>
        <div className="hg-grid-img">
          {PICS.map((p, i) => (
            <button key={p.alt} className="hg-img" style={{ background: p.g }} aria-label={`${p.alt}, 크게 보기`} onClick={(e) => ((last.current = e.currentTarget), setOpen(i))} />
          ))}
        </div>
        {open !== null && (
          <div ref={dlg} className="hg-viewer" role="dialog" aria-modal="true" aria-label={PICS[open].alt}>
            <div className="hg-viewer-bar">
              <button className="hg-icon-btn" aria-label="닫기" onClick={close}><Icon name="close" size={22} /></button>
              <span>{open + 1} / {PICS.length}</span>
              <span className="hg-row-gap">
                <button className="hg-icon-btn" aria-label="축소" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><Icon name="remove" size={22} /></button>
                <button className="hg-icon-btn" aria-label="확대" disabled={zoom >= 3} onClick={() => setZoom(zoom + 0.5)}><Icon name="add" size={22} /></button>
              </span>
            </div>
            <div className="hg-viewer-stage"><div className="hg-viewer-img" style={{ background: PICS[open].g, transform: `scale(${zoom})` }} role="img" aria-label={PICS[open].alt} /></div>
            <p className="hg-viewer-cap">{PICS[open].alt} · {Math.round(zoom * 100)}%</p>
          </div>
        )}
      </div>
    </States>
  );
}

/* ---------- Color picker ---------- */

const SWATCHES = [
  ['하늘', '#3b82c4'], ['바다', '#1f6f8b'], ['숲', '#2f855a'], ['새싹', '#68a357'], ['해바라기', '#c99a06'], ['귤', '#d9731c'],
  ['노을', '#c4513b'], ['장미', '#c43b6b'], ['포도', '#7b4bb3'], ['라벤더', '#8a7ccf'], ['먹', '#3d4451'], ['모래', '#8c7a5b'],
] as const;

/** 견본 묶음은 radio 처럼. 선택은 고리 + 체크(색만으로 구분 안 함), 이름 라벨, 화살표 이동. */
export function ColorPicker(_: { thumb?: boolean } = {}) {
  const [i, setI] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const next = (i + n + SWATCHES.length) % SWATCHES.length;
    setI(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="wc hg-color-sample">
      <div className="wc-card hg-color-card">
        <strong id={id}>강조 색</strong>
        <div className="hg-swatches" role="radiogroup" aria-labelledby={id} onKeyDown={onKey}>
          {SWATCHES.map(([name, hex], k) => (
            <button key={name} ref={(el) => {
              refs.current[k] = el;
            }} role="radio" aria-checked={i === k} aria-label={name} tabIndex={i === k ? 0 : -1} className="hg-swatch" style={{ background: hex }} onClick={() => setI(k)}>
              {i === k && <Icon name="check" size={20} />}
            </button>
          ))}
        </div>
        <p className="wc-muted">선택: {SWATCHES[i][0]}</p>
        <div className="hg-color-preview" style={{ ['--hg-accent' as string]: SWATCHES[i][1] }}>
          <button className="hg-accent-btn">복습 시작</button>
          <span className="hg-accent-chip">N3</span>
        </div>
        <p className="wc-muted">강조 색은 라이트 표준 표시 방식에서만 바꿀 수 있다(설정 템플릿).</p>
      </div>
    </div>
  );
}

/* ---------- Widget ---------- */

/** 생각 하나(오늘 학습). 크기마다 정보량만 다르게. 렌더링 모드: 컬러 / 강조(틴트) / 잠금 화면(흑백). */
export function Widget({ thumb = false }: { thumb?: boolean } = {}) {
  const [mode, setMode] = useState<'full' | 'accented' | 'vibrant'>('full');
  const [done, setDone] = useState(false);
  const min = done ? 50 : 32;
  const pct = Math.round((min / 50) * 100);
  return (
    <div className={`hg-widget-sample is-${mode}`}>
      {!thumb && (
        <div className="hg-seg is-small hg-mode" role="radiogroup" aria-label="렌더링 모드">
          {([['full', '컬러'], ['accented', '강조'], ['vibrant', '잠금 화면']] as const).map(([k, l]) => (
            <button key={k} role="radio" aria-checked={mode === k} onClick={() => setMode(k)}>{l}</button>
          ))}
        </div>
      )}
      {mode === 'vibrant' ? (
        <div className="hg-lock">
          <p className="hg-lock-time">9:41</p>
          <div className="hg-lock-row">
            <div className="hg-acc-circle" role="img" aria-label={`오늘 학습 ${min}분, 목표 50분`}>
              <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" className="hg-acc-track" /><circle cx="18" cy="18" r="15" className="hg-acc-fill" strokeDasharray={`${(pct / 100) * 94} 94`} transform="rotate(-90 18 18)" /></svg>
              <span>{min}</span>
            </div>
            <div className="hg-acc-rect" role="img" aria-label="연속 12일, 다음 복습 단어 8개">
              <span><Icon name="local_fire_department" size={14} /> 12일 연속</span>
              <span>복습 8개 남음</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="hg-home">
          <div className="hg-w is-small" role="group" aria-label={`오늘 학습 ${min}분, 목표 50분`}>
            <span className="hg-w-app"><Icon name="school" size={14} /> 오늘</span>
            <strong className="hg-w-big">{min}<small>분</small></strong>
            <span className="hg-w-bar"><span style={{ width: `${pct}%` }} /></span>
            <span className="hg-w-sub">목표 50분</span>
          </div>
          <div className="hg-w is-medium" role="group" aria-label="오늘 학습 위젯">
            <div className="hg-w-col">
              <span className="hg-w-app"><Icon name="school" size={14} /> 오늘 학습</span>
              <strong className="hg-w-big">{min}<small>/50분</small></strong>
              <span className="hg-w-sub"><Icon name="local_fire_department" size={14} /> 12일 연속</span>
            </div>
            <div className="hg-w-col">
              <span className="hg-w-sub">다음 복습</span>
              <span className="hg-w-word" lang="ja">桜 · 咲く · 季節</span>
              <button className="hg-w-btn" onClick={() => setDone(!done)} aria-pressed={done}>{done ? '완료함' : '복습 완료'}</button>
            </div>
          </div>
          <div className="hg-icons" aria-hidden="true">{Array.from({ length: 8 }, (_, k) => <span key={k} />)}</div>
        </div>
      )}
    </div>
  );
}

/* ---------- Notification ---------- */

/** 긴급도 정직하게, 앱 이름을 본문에 넣지 않음, 미리보기 끔이면 일반 문구, 동작은 앱을 열지 않고 처리. 홍보는 동의한 경우만. */
export function Notification({ thumb = false, desktop = false }: { thumb?: boolean; desktop?: boolean } = {}) {
  const [expanded, setExpanded] = useState(thumb);
  const [preview, setPreview] = useState(true);
  const [state, setState] = useState<'new' | 'done' | 'snoozed'>('new');
  const [kinds, setKinds] = useState({ review: true, social: true, promo: false });
  return (
    <div className={`hg-noti-sample${desktop ? ' is-desktop' : ''}`}>
      <div className="hg-lockscreen">
        {!desktop && <p className="hg-lock-time">9:41</p>}
        {state === 'new' && kinds.review ? (
          <div className={`hg-noti${expanded ? ' is-expanded' : ''}`}>
            <button className="hg-noti-main" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              <span className="hg-noti-icon" aria-hidden="true"><Icon name="school" size={18} /></span>
              <span className="hg-noti-text">
                <span className="hg-noti-head"><strong>{preview ? '복습할 단어 12개' : '새 알림'}</strong><time>지금</time></span>
                {preview && <span>어제 외운 동사를 잊기 전에 5분만 볼까요?</span>}
              </span>
            </button>
            {expanded && (
              <div className="hg-noti-actions">
                <button onClick={() => setState('done')}><Icon name="check" size={18} /> 지금 복습 완료로 표시</button>
                <button onClick={() => setState('snoozed')}><Icon name="alarm" size={18} /> 1시간 뒤 다시 알림</button>
              </div>
            )}
          </div>
        ) : (
          <p className="hg-noti-empty" role="status">{state === 'done' ? '복습 완료로 표시했어요.' : state === 'snoozed' ? '1시간 뒤에 다시 알려드릴게요.' : '알림 없음'}</p>
        )}
        <p className="hg-lock-hint">{expanded ? '' : desktop ? '알림을 누르면 동작이 보여요.' : '알림을 눌러(길게 누르기) 동작을 보세요.'}</p>
      </div>
      {!thumb && (
        <div className="wc hg-noti-settings">
          <strong>알림 설정(앱 안)</strong>
          <ul className="wc-card is-list">
            {([['review', '복습 알림', '정해진 시간에 한 번'], ['social', '친구 소식', '응원·도전 신청'], ['promo', '이벤트·혜택', '동의한 경우만, 기본 꺼짐']] as const).map(([k, t, d]) => (
              <li key={k} className="hg-set-row">
                <span><span>{t}</span><small className="wc-muted">{d}</small></span>
                <button role="switch" className="wc-switch" aria-label={t} aria-checked={kinds[k]} onClick={() => setKinds({ ...kinds, [k]: !kinds[k] })}><span aria-hidden="true" /></button>
              </li>
            ))}
            <li className="hg-set-row">
              <span><span>미리보기 보이기</span><small className="wc-muted">끄면 "새 알림"만 보여요</small></span>
              <button role="switch" className="wc-switch" aria-label="미리보기 보이기" aria-checked={preview} onClick={() => setPreview(!preview)}><span aria-hidden="true" /></button>
            </li>
          </ul>
          <button className="wc-btn is-text hg-self-start" onClick={() => (setState('new'), setExpanded(false))}>알림 다시 받기</button>
        </div>
      )}
    </div>
  );
}

/* ---------- Panel (macOS) ---------- */

/** 창 위에 뜨는 보조 도구. 선택이 바뀌면 바로 반영(적용 버튼 없음), 최소화 버튼 없음, 보기 메뉴로 보이기/숨기기. HUD는 작고 어둡게. */
export function Panel({ thumb = false }: { thumb?: boolean } = {}) {
  const [shown, setShown] = useState(true);
  const [hud, setHud] = useState(false);
  const [sel, setSel] = useState(0);
  const [size, setSize] = useState([28, 20, 24]);
  const cards = ['桜', '咲く', '季節'];
  const root = useRef<HTMLDivElement>(null);
  /** ⌥⌘I 는 패널을 보이거나 숨기고, ⌘` 는 창과 패널 사이로 초점을 옮긴다. */
  const onKey = (e: KeyboardEvent) => {
    if (e.metaKey && e.altKey && e.code === 'KeyI') { e.preventDefault(); setShown(!shown); }
    else if (e.metaKey && e.code === 'Backquote' && shown) {
      e.preventDefault();
      const inside = (e.target as HTMLElement).closest('.hg-panel');
      root.current?.querySelector<HTMLElement>(inside ? '.hg-panel-card[aria-selected="true"]' : '.hg-panel input')?.focus();
    }
  };
  return (
    <div ref={root} className="hg-panel-sample" onKeyDown={onKey}>
      <div className="wc hg-panel-main">
        <div className="hg-panel-tools">
          <button className="wc-btn is-outline" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? '속성 숨기기' : '속성 보기'} <kbd>⌥⌘I</kbd></button>
          {!thumb && <label className="hg-check"><input type="checkbox" checked={hud} onChange={(e) => setHud(e.target.checked)} /> HUD 스타일</label>}
        </div>
        <div className="hg-panel-cards" role="listbox" aria-label="카드">
          {cards.map((c, i) => (
            <button key={c} role="option" aria-selected={sel === i} className="hg-panel-card" lang="ja" style={{ fontSize: size[i] }} onClick={() => setSel(i)}>{c}</button>
          ))}
        </div>
      </div>
      {shown && (
        <section className={`hg-panel${hud ? ' is-hud' : ''}`} role="dialog" aria-label="속성">
          <header>
            <button className="hg-panel-close" aria-label="속성 닫기" onClick={() => setShown(false)} />
            <span>속성</span>
          </header>
          <div className="hg-panel-body">
            <p>{cards[sel]} 선택됨</p>
            <label>
              글자 크기 {size[sel]}
              <input type="range" min={14} max={40} value={size[sel]} onChange={(e) => setSize(size.map((v, i) => (i === sel ? Number(e.target.value) : v)))} />
            </label>
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------- Search scope ---------- */

const DICT = [
  { w: '桜', r: 'さくら', m: '벚꽃', k: '단어', lv: 'N3' },
  { w: '咲く', r: 'さく', m: '(꽃이) 피다', k: '단어', lv: 'N3' },
  { w: '桜が咲く季節', r: 'さくらがさくきせつ', m: '벚꽃이 피는 계절', k: '예문', lv: 'N3' },
  { w: '季', r: 'き', m: '계절 계', k: '한자', lv: 'N2' },
  { w: '節', r: 'せつ', m: '마디 절', k: '한자', lv: 'N3' },
  { w: '季節', r: 'きせつ', m: '계절', k: '단어', lv: 'N3' },
];
const SCOPES = ['전체', '단어', '예문', '한자'] as const;

/** 범위를 늘 보이고(기본 전체), 자주 쓰는 조건은 칸 안 토큰, 입력 전엔 최근 검색(지우기 가능), 결과 없음은 다음 행동. */
export function SearchScope({ thumb = false }: { thumb?: boolean } = {}) {
  const [q, setQ] = useState(thumb ? 'さ' : '');
  const [scope, setScope] = useState<(typeof SCOPES)[number]>('전체');
  const [token, setToken] = useState<string | null>(null);
  const [recent, setRecent] = useState(['季節', '咲く']);
  const [focus, setFocus] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const term = q.trim();
  const res = DICT.filter((d) => (scope === '전체' || d.k === scope) && (!token || d.lv === token) && (!term || d.w.includes(term) || d.r.includes(term) || d.m.includes(term)));
  const bold = (t: string) => {
    if (!term) return t;
    const i = t.indexOf(term);
    return i < 0 ? t : <>{t.slice(0, i)}<b>{term}</b>{t.slice(i + term.length)}</>;
  };
  return (
    <div className="wc hg-search-sample">
      <div className="hg-search-box">
        <Icon name="search" size={20} />
        {token && <button className="hg-token" aria-label={`${token} 조건 지우기`} onClick={() => setToken(null)}>{token} <Icon name="close" size={14} /></button>}
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)} placeholder="단어·뜻·한자 검색" aria-label="검색" lang="ja" />
        {q && <button className="hg-icon-btn is-small" aria-label="검색어 지우기" onClick={() => (setQ(''), input.current?.focus())}><Icon name="close" size={18} /></button>}
      </div>
      <div className="hg-seg is-small hg-scope" role="radiogroup" aria-label="검색 범위">
        {SCOPES.map((s) => <button key={s} role="radio" aria-checked={scope === s} onClick={() => setScope(s)}>{s}</button>)}
      </div>
      {focus && !term ? (
        <div className="wc-card hg-recent">
          <div className="hg-recent-head"><small className="wc-muted">최근 검색 (이 기기에만 저장)</small>{recent.length > 0 && <button className="wc-btn is-text" onMouseDown={(e) => e.preventDefault()} onClick={() => setRecent([])}>모두 지우기</button>}</div>
          {recent.length ? recent.map((r) => <button key={r} className="hg-recent-item" lang="ja" onMouseDown={(e) => e.preventDefault()} onClick={() => setQ(r)}><Icon name="history" size={18} />{r}</button>) : <p className="wc-muted">최근 검색이 없어요.</p>}
          <small className="wc-muted">조건 추가</small>
          <div className="hg-row-gap">{['N3', 'N2'].map((t) => <button key={t} className="hg-token is-add" onMouseDown={(e) => e.preventDefault()} onClick={() => setToken(t)}>+ {t}</button>)}</div>
        </div>
      ) : (
        <>
          <p className="wc-muted" role="status">{scope === '전체' ? '전체' : scope}{token ? ` · ${token}` : ''}에서 {res.length}개</p>
          {res.length ? (
            <ul className="wc-card is-list hg-results">
              {res.map((d) => <li key={d.w}><span lang="ja"><strong>{bold(d.w)}</strong> <small>{bold(d.r)}</small></span><span className="wc-muted">{bold(d.m)} · {d.k}</span></li>)}
            </ul>
          ) : (
            <div className="wc-card hg-noresult">
              <p>{scope}{token ? `·${token}` : ''}에서 찾지 못했어요: {term}</p>
              <p className="wc-muted">철자를 확인하거나 범위를 넓혀 보세요.</p>
              {(scope !== '전체' || token) && <button className="wc-btn is-tonal" onClick={() => (setScope('전체'), setToken(null))}>전체에서 찾기</button>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { rovingKeyDown, typeAhead, useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { useLater } from './later';
import { Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './ai.css';
import './basics.css';
import './svc.css';
import './craft.css';
import './core.css';

/*
 * WSDS 1.20.0 기본 동작과 값 6종.
 * 나눔 버튼, 버튼 묶음, 여러 개 고르는 선택 상자, 이름과 값 목록, 제자리 편집, 고른 항목 동작 막대.
 * 문서·주문·사람은 모두 지어낸 예시다. 저장하거나 보내지 않는다.
 */
/** 내려받은 묶음에 목록용 types.ts 가 들어가지 않아 여기에 둔다. */
export type Platform = 'web' | 'mobile' | 'windows' | 'macos';
type P = { thumb?: boolean; platform?: Platform };

/* ── 함께 쓰는 것 ── */

export type Way = { id: string; label: string; icon?: IconName; danger?: boolean };

/** 버튼에 달린 메뉴. 휴대폰에서는 아래 시트로 연다. 고르면 닫고 초점은 연 버튼으로 돌아간다. */
export function Ways({ name, ways, sheet, onPick, children }: { name: string; ways: Way[]; sheet?: boolean; onPick: (way: Way) => void; children: (b: { open: boolean; toggle: () => void; id: string }) => ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const box = useOverlay<HTMLDivElement>(open, () => setOpen(false), { trap: !!sheet, initialFocus: '[role="menuitem"]' });
  useEffect(() => {
    if (!open || sheet) return;
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open, sheet]);
  const keys = (e: KeyboardEvent) => {
    box.onKeyDown(e);
    if (e.key === 'Tab' && !sheet) setOpen(false);
    if (!typeAhead(e, '[role="menuitem"]')) rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' });
  };
  const list = ways.map((w) => (
    <button key={w.id} role="menuitem" tabIndex={-1} className={`ws-opt${w.danger ? ' is-danger' : ''}`} onClick={() => { setOpen(false); onPick(w); }}>
      {w.icon && <Icon name={w.icon} size={20} />}
      <span>{w.label}</span>
    </button>
  ));
  return (
    <span ref={root} className="ws-pop-anchor co-ways">
      {children({ open, toggle: () => setOpen(!open), id })}
      {open && !sheet && <div ref={box.ref} id={id} className="ws-pop is-end" role="menu" aria-label={name} onKeyDown={keys}>{list}</div>}
      {open && sheet && (
        <div className="bs-veil is-bottom" onPointerDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div ref={box.ref} className="bs-sheet" onKeyDown={keys}>
            <h3>{name}</h3>
            <div id={id} role="menu" aria-label={name}>{list}</div>
            <button className="wc-btn is-tonal" onClick={() => setOpen(false)}>닫기</button>
          </div>
        </div>
      )}
    </span>
  );
}

/** 되돌릴 수 없는 일을 하기 전에 한 번 묻는다. 처음 초점은 그만두는 버튼에 둔다. Windows 는 주 버튼이 왼쪽이다. */
export function Ask({ title, children, no = '그만두기', yes, danger, busy, platform = 'web', onNo, extra, onYes }: { title: string; platform?: Platform; children: ReactNode; no?: string; yes: string; danger?: boolean; busy?: string; onNo: () => void; extra?: ReactNode; onYes: () => void }) {
  const id = useId();
  const box = useOverlay<HTMLDivElement>(true, () => { if (!busy) onNo(); }, { initialFocus: '[data-first]' });
  const stop = <button className="wc-btn is-text" data-first aria-disabled={!!busy || undefined} onClick={() => { if (!busy) onNo(); }}>{no}</button>;
  const main = <button className={`wc-btn ${danger ? 'is-danger' : 'is-filled'}`} data-main="" aria-disabled={!!busy || undefined} onClick={() => { if (!busy) onYes(); }}>{busy ?? yes}</button>;
  return (
    <div className="bs-veil">
      <div ref={box.ref} onKeyDown={box.onKeyDown} className="bs-dialog" role="alertdialog" aria-modal="true" aria-labelledby={`${id}t`} aria-describedby={`${id}d`}>
        <h3 id={`${id}t`}>{title}</h3>
        <div id={`${id}d`} className="co-ask">{children}</div>
        <div className="bs-choices">
          {platform === 'windows' ? <>{main}{extra}{stop}</> : <>{stop}{extra}{main}</>}
        </div>
      </div>
    </div>
  );
}

/* ── 나눔 버튼 ── */

/** 왼쪽은 늘 같은 동작이다. 오른쪽을 펼치면 같은 일을 하는 다른 방법이 나온다. */
export function Split({ label, icon, more, ways, busy, blocked, kind = 'filled', sheet, onMain, onWay }: { label: string; icon?: IconName; /** 펼침 버튼의 이름. 예: "보내는 다른 방법" */ more: string; ways: Way[]; /** 하는 중에 보일 말 */ busy?: string; /** 할 수 없는 까닭 */ blocked?: string; kind?: 'filled' | 'outline'; sheet?: boolean; onMain: () => void; onWay: (way: Way) => void }) {
  const id = useId();
  return (
    <div className="co-split-box">
      <div className="co-split" role="group" aria-label={label} data-kind={kind}>
        <button className={`wc-btn is-${kind}`} disabled={!!blocked} aria-disabled={!!busy || undefined} aria-describedby={blocked ? `${id}w` : undefined} onClick={() => { if (!busy) onMain(); }}>
          {icon && <Icon name={icon} size={18} />}{busy ?? label}
        </button>
        <Ways name={more} ways={ways} sheet={sheet} onPick={onWay}>
          {(b) => (
            <button className={`wc-btn is-${kind}`} aria-label={more} aria-haspopup="menu" aria-expanded={b.open} aria-controls={b.open ? b.id : undefined} disabled={!!blocked} aria-disabled={!!busy || undefined} onClick={() => { if (!busy) b.toggle(); }} onKeyDown={(e) => { if (e.key === 'ArrowDown' && !b.open && !busy) { e.preventDefault(); b.toggle(); } }}>
              <Icon name="keyboard_arrow_down" size={20} />
            </button>
          )}
        </Ways>
      </div>
      {blocked && <p id={`${id}w`} className="co-why"><Icon name="info" size={16} />{blocked}</p>}
    </div>
  );
}

const SENDS: Way[] = [{ id: 'later', label: '내일 아침 9시에 보내기', icon: 'schedule' }, { id: 'me', label: '나에게 먼저 보내기', icon: 'mail' }, { id: 'link', label: '링크만 복사하기', icon: 'link' }];

export function SplitButton({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState(() => { setSay(''); setDone(''); });
  const [now, setNow] = useState('');
  const [done, setDone] = useState('');
  const [say, setSay] = useState('');
  const later = useLater();
  const busy = demo.is('busy') ? '보내는 중' : now;
  const blocked = demo.is('blocked') ? '받는 사람을 먼저 정해 주세요.' : demo.is('offline') ? '인터넷이 끊겨 지금은 보낼 수 없어요.' : undefined;
  const run = (doing: string, result: string) => {
    setNow(doing); setSay(''); setDone('');
    later(900, () => { setNow(''); setDone(result); setSay(result); });
  };
  const way = (w: Way) => {
    if (w.id === 'later') run('예약하는 중', '내일 아침 9시에 보내기로 했어요. (예시)');
    else if (w.id === 'me') run('보내는 중', '나에게 먼저 보냈어요. (예시)');
    else void copyText('https://example.com/quote/24').then((ok) => setSay(ok ? '링크를 복사했어요.' : '복사하지 못했어요. example.com/quote/24 를 직접 적어 주세요.'));
  };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }} more={{ busy: '하는 중', blocked: '할 수 없음' }}>
      <div className="wc ai co">
        <AiHead title="별빛 카페 견적서" sub={blocked && demo.is('blocked') ? '받는 사람 없음 · 1,240,000원' : '받는 사람 이하늘 · 1,240,000원'} />
        {demo.is('failed') && <Notice title="보내지 못했어요" text="견적서는 그대로 있어요. 상대에게 간 것은 없어요." action="다시 보내기" onAction={() => { demo.back(); run('보내는 중', '견적서를 보냈어요. (예시)'); }} />}
        <Split label="보내기" icon="send" more="보내는 다른 방법" ways={SENDS} busy={busy || undefined} blocked={blocked} sheet={platform === 'mobile'} onMain={() => run('보내는 중', '견적서를 보냈어요. (예시)')} onWay={way} />
        {done && <p className="co-done"><Icon name="check" size={18} />{done}</p>}
        <span className="wc-visually-hidden" role="status">{busy ? `${busy}이에요.` : done}</span>
        <Say thumb={thumb}>{say === done ? '' : say}</Say>
      </div>
    </States>
  );
}

/* ── 버튼 묶음 ── */

export type Act = Way & { main?: boolean; /** 하는 중에 보일 말 */ doing?: string };

/**
 * 주 버튼 하나와 보조 버튼을 같은 간격으로 놓는다. 가로로 다 들어가지 않으면 세로로 쌓고 주 버튼을 맨 위에 둔다.
 * macOS 는 주 버튼이 오른쪽 끝, 나머지는 왼쪽이다. 네 개를 넘으면 뒤에서부터 더보기로 넘긴다.
 */
export function Group({ name, acts, platform = 'web', busy, blocked, most = 4, onAct }: { name: string; acts: Act[]; platform?: Platform; /** 하는 중인 동작 id */ busy?: string; blocked?: string; most?: number; onAct: (act: Act) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const [stack, setStack] = useState(false);
  const id = useId();
  const main = acts.filter((a) => a.main);
  const rest = acts.filter((a) => !a.main && !a.danger);
  const risk = acts.filter((a) => a.danger);
  const over = acts.length > most;
  const seen = over ? rest.slice(0, most - 2) : rest;
  const hid = over ? [...rest.slice(most - 2), ...risk] : [];
  const flat = [...main, ...seen];
  const row = platform === 'macos' && !stack ? [...seen, ...main] : flat;
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || !ghost.current) return;
    const look = () => setStack((ghost.current?.scrollWidth ?? 0) > el.clientWidth + 1);
    look();
    const eye = new ResizeObserver(look);
    eye.observe(el);
    eye.observe(ghost.current);
    return () => eye.disconnect();
  });
  const button = (a: Act) => (
    <button key={a.id} className={`wc-btn ${a.main ? 'is-filled' : a.danger ? 'is-danger-line' : 'is-outline'}`} disabled={!!blocked} aria-disabled={!!busy || undefined} aria-describedby={blocked ? `${id}w` : undefined} onClick={() => { if (!busy) onAct(a); }}>
      {a.icon && <Icon name={a.icon} size={18} />}{busy === a.id ? a.doing ?? a.label : a.label}
    </button>
  );
  const more = hid.length > 0 && (
    <Ways key="more" name={`${name} 더보기`} ways={hid} sheet={platform === 'mobile'} onPick={onAct}>
      {(b) => <button className="wc-btn is-outline" aria-label={`${name} 더보기`} aria-haspopup="menu" aria-expanded={b.open} aria-controls={b.open ? b.id : undefined} disabled={!!blocked} aria-disabled={!!busy || undefined} onClick={() => { if (!busy) b.toggle(); }}><Icon name="more_horiz" size={20} />더보기</button>}
    </Ways>
  );
  const apart = !over && risk.length > 0 && <span className="co-apart">{risk.map(button)}</span>;
  const mac = platform === 'macos' && !stack;
  return (
    <div className="co-group-box" ref={box}>
      <div className="co-group" role="group" aria-label={name} data-stack={stack || undefined} data-mac={mac || undefined}>
        {mac ? <>{apart}{more}{row.map(button)}</> : <>{row.map(button)}{more}{apart}</>}
      </div>
      {/* 가로로 놓았을 때의 폭을 잰다. 보이지도 읽히지도 않는다. */}
      <div className="co-ghost" ref={ghost} aria-hidden="true" inert>
        {[...flat, ...(over ? [] : risk)].map((a) => <span key={a.id} className={`wc-btn ${a.main ? 'is-filled' : 'is-outline'}`}>{a.icon && <Icon name={a.icon} size={18} />}{busy === a.id ? a.doing ?? a.label : a.label}</span>)}
        {over && <span className="wc-btn is-outline"><Icon name="more_horiz" size={20} />더보기</span>}
      </div>
      {blocked && <p id={`${id}w`} className="co-why"><Icon name="info" size={16} />{blocked}</p>}
    </div>
  );
}

const ORDER: Act[] = [{ id: 'ship', label: '배송 시작하기', doing: '시작하는 중', main: true }, { id: 'print', label: '영수증 인쇄', icon: 'print' }, { id: 'edit', label: '주소 고치기', icon: 'edit' }, { id: 'cancel', label: '주문 취소', danger: true }];
const ORDER_MANY: Act[] = [...ORDER.slice(0, 3), { id: 'copy', label: '똑같이 주문 만들기', icon: 'content_copy' }, { id: 'memo', label: '메모 남기기', icon: 'description' }, { id: 'cancel', label: '주문 취소', icon: 'close', danger: true }];

export function ButtonGroup({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState(() => { setSay(''); setPhase('ready'); });
  const [now, setNow] = useState('');
  const [phase, setPhase] = useState<'ready' | 'shipping' | 'cancelled'>('ready');
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const run = () => { setNow('ship'); setSay(''); later(900, () => { setNow(''); setPhase('shipping'); setSay('배송을 시작했어요. (예시)'); }); };
  const act = (a: Act) => {
    if (a.id === 'ship') run();
    else if (a.id === 'cancel') setAsk(true);
    else setSay(`예시라서 “${a.label}” 화면을 열지 않았어요.`);
  };
  const acts = (demo.is('overflow') ? ORDER_MANY : ORDER).filter((a) => phase === 'ready' || !['ship', 'cancel', 'edit'].includes(a.id));
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ stacked: '좁을 때', overflow: '버튼이 많을 때', busy: '하는 중', blocked: '할 수 없음' }}>
      <div className="wc ai co" data-narrow={demo.is('stacked') || undefined}>
        <AiHead title="주문 2024번" sub={phase === 'ready' ? '새벽 원두 2봉 · 배송 준비 중' : phase === 'shipping' ? '새벽 원두 2봉 · 배송 중' : '새벽 원두 2봉 · 취소한 주문'} />
        {demo.is('failed') && <Notice title="배송을 시작하지 못했어요" text="주문은 아직 배송 준비 중이에요." action="다시 하기" onAction={() => { demo.back(); run(); }} />}
        {phase !== 'cancelled' && <Group name="주문 2024번 동작" acts={thumb ? acts.slice(0, 3) : acts} platform={platform} busy={demo.is('busy') ? 'ship' : now || undefined} blocked={demo.is('blocked') ? '창고가 물건을 세는 중이라 5시까지는 바꿀 수 없어요.' : undefined} onAct={act} />}
        <Say thumb={thumb}>{say}</Say>
        {ask && <Ask platform={platform} title="주문 2024번을 취소할까요?" no="그대로 두기" yes="주문 취소하기" danger onNo={() => setAsk(false)} onYes={() => { setAsk(false); setPhase('cancelled'); setSay('주문을 취소했어요. (예시)'); }}><p>취소하면 다시 살릴 수 없어요. 결제한 32,000원은 카드사에 따라 3~5일 뒤에 돌아와요.</p></Ask>}
      </div>
    </States>
  );
}

/* ── 여러 개 고르는 선택 상자 ── */

/** 접힌 값. "서울 외 2개"처럼 앞의 하나와 나머지 수를 쓴다. */
export const summary = (picked: string[], all: number, what: string, hint: string) => (!picked.length ? hint : picked.length === all ? `모든 ${what} ${all}개` : picked.length === 1 ? picked[0] : `${picked[0]} 외 ${picked.length - 1}개`);

type MultiProps = { label: string; what: string; hint: string; options: string[]; value: string[]; onChange: (v: string[]) => void; /** 바로 반영하지 않고 적용을 눌러야 바꾼다 */ apply?: boolean; sheet?: boolean; most?: number; error?: string; help?: string; blocked?: string; loading?: boolean; failed?: boolean; onRetry?: () => void; startOpen?: boolean; startFind?: string };

/** 고를 때 닫지 않고 줄 차례도 바꾸지 않는다. 다시 열면 고른 것이 위에 온다. */
export function Multi({ label, what, hint, options, value, onChange, apply, sheet, most, error, help, blocked, loading, failed, onRetry, startOpen = false, startFind = '' }: MultiProps) {
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const [find, setFind] = useState(startFind);
  const [draft, setDraft] = useState(value);
  const [order, setOrder] = useState(() => [...options.filter((o) => value.includes(o)), ...options.filter((o) => !value.includes(o))]);
  const [at, setAt] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const picked = apply ? draft : value;
  const put = (v: string[]) => { const next = options.filter((o) => v.includes(o)); if (apply) setDraft(next); else onChange(next); };
  const close = () => { setOpen(false); setFind(''); };
  const box = useOverlay<HTMLDivElement>(open, close, { trap: !!sheet, initialFocus: 'input' });
  useEffect(() => {
    if (!open || sheet) return;
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setOpen(false); setFind(''); } };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open, sheet]);
  const show = () => { if (open) { close(); return; } setDraft(value); setOrder([...options.filter((o) => value.includes(o)), ...options.filter((o) => !value.includes(o))]); setAt(0); setOpen(true); };
  const q = find.trim();
  const rows = order.filter((o) => !q || o.includes(q));
  const full = most !== undefined && picked.length >= most;
  const rowsOn = rows.length > 0 && rows.every((o) => picked.includes(o));
  const flip = (o: string) => { if (picked.includes(o)) put(picked.filter((x) => x !== o)); else if (!full) put([...picked, o]); };
  const keys = (e: KeyboardEvent) => {
    let next = at;
    if (e.key === 'ArrowDown') next = Math.min(rows.length - 1, at + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, at - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = rows.length - 1;
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (rows[at]) flip(rows[at]); return; } else return;
    e.preventDefault();
    setAt(next);
    list.current?.children[next]?.scrollIntoView({ block: 'nearest' });
  };
  const inside = loading ? <Loading what={what} /> : failed ? <Message icon="cloud_off" title={`${josa(what, '을/를')} 불러오지 못했어요`} text="고른 것은 그대로 있어요." action="다시 불러오기" onAction={onRetry} /> : (
    <>
      <div className="co-find"><Icon name="search" size={20} /><input type="search" className="wc-input" aria-label={`${what} 찾기`} placeholder={`${what} 찾기`} value={find} aria-controls={`${id}l`} onChange={(e) => { setFind(e.target.value); setAt(0); }} onKeyDown={(e) => { if (e.key === 'ArrowDown' && rows.length) { e.preventDefault(); list.current?.focus(); } }} /></div>
      <div className="co-pick-head">
        <b>{picked.length ? `${picked.length}개 골랐어요` : '고른 것 없음'}{most !== undefined && ` · 많으면 ${most}개`}</b>
        <span>
          {most === undefined && rows.length > 0 && !rowsOn && <button className="wc-btn is-text" onClick={() => put([...picked, ...rows])}>{q ? `찾은 ${rows.length}개 고르기` : `모두 고르기 (${options.length}개)`}</button>}
          {picked.length > 0 && <button className="wc-btn is-text" onClick={() => put([])}>모두 풀기</button>}
        </span>
      </div>
      {full && <p className="co-why" role="status"><Icon name="info" size={16} />{most}개까지 고를 수 있어요. 다른 것을 고르려면 하나를 풀어 주세요.</p>}
      <span className="wc-visually-hidden" role="status">{q ? (rows.length ? `${rows.length}개를 찾았어요` : '찾은 것이 없어요') : ''}</span>
      {rows.length ? (
        <ul ref={list} id={`${id}l`} className="co-opts" role="listbox" aria-multiselectable="true" aria-label={label} tabIndex={0} aria-activedescendant={`${id}o${order.indexOf(rows[at])}`} onKeyDown={keys}>
          {rows.map((o, i) => {
            const on = picked.includes(o);
            const no = !on && full;
            return <li key={o} id={`${id}o${order.indexOf(o)}`} role="option" aria-selected={on} aria-disabled={no || undefined} className={`ws-opt${i === at ? ' is-active' : ''}`} onClick={() => { setAt(i); flip(o); }}><i className="co-box" data-on={on || undefined} aria-hidden="true">{on && <Icon name="check" size={16} />}</i>{o}</li>;
          })}
        </ul>
      ) : <p className="co-none">“{q}”{josa(q, '이/가').slice(q.length)} 들어간 {josa(what, '이/가')} 없어요.</p>}
    </>
  );
  const foot = apply ? <div className="co-foot"><button className="wc-btn is-outline" onClick={close}>취소</button><button className="wc-btn is-filled" onClick={() => { onChange(draft); close(); }}>{draft.length}개 적용하기</button></div> : <div className="co-foot"><button className="wc-btn is-outline" onClick={close}>닫기</button></div>;
  return (
    <div className="ai-field co-multi" ref={root}>
      <span id={`${id}n`} className="co-label">{label}</span>
      <div className="ws-pop-anchor">
        <button className="ws-select co-shut" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={`${id}n ${id}v`} aria-describedby={`${id}h`} aria-invalid={!!error || undefined} disabled={!!blocked} onClick={show}>
          <span id={`${id}v`} data-hint={!value.length || undefined}>{summary(value, options.length, what, hint)}</span><Icon name="arrow_drop_down" size={24} />
        </button>
        {open && !sheet && <div ref={box.ref} onKeyDown={box.onKeyDown} className="ws-pop co-drop" role="dialog" aria-label={`${label} 고르기`}>{inside}{foot}</div>}
      </div>
      {open && sheet && (
        <div className="bs-veil is-bottom" onPointerDown={(e) => e.target === e.currentTarget && close()}>
          <div ref={box.ref} onKeyDown={box.onKeyDown} className="bs-sheet co-sheet" role="dialog" aria-modal="true" aria-label={`${label} 고르기`}><h3>{label}</h3>{inside}{foot}</div>
        </div>
      )}
      <small id={`${id}h`} className={error ? 'cr-warn' : ''}>{error ?? blocked ?? help}</small>
    </div>
  );
}

const AREAS = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];

export function MultiSelect({ thumb = false, platform = 'web' }: P = {}) {
  const SAMPLE: Record<string, string[]> = { empty: [], invalid: [], all: AREAS, limit: ['서울', '부산', '제주'] };
  const demo = useDemoState((s) => { setPicked(SAMPLE[s] ?? ['서울', '경기', '제주']); setTried(false); setSay(''); });
  const [picked, setPicked] = useState(['서울', '경기', '제주']);
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const none = (tried || demo.is('invalid')) && !picked.length;
  const look = () => {
    if (!picked.length) { setTried(true); root.current?.querySelector<HTMLElement>('.co-shut')?.focus(); return; }
    setSay(`${josa(summary(picked, AREAS.length, '지역', ''), '을/를')} 찾아요. (예시)`);
  };
  return (
    <States demo={demo} thumb={thumb} show={{ empty: null, loading: null, failed: null }} more={{ all: '모두 고름', none: '찾은 것 없음', limit: '더 못 고름', invalid: '안 고르고 누름', blocked: '쓸 수 없음' }}>
      <div className="wc ai co" ref={root}>
        <AiHead title="매장 찾기" />
        <Multi key={demo.state} label="지역" what="지역" hint="지역을 고르세요" options={AREAS} value={picked} onChange={(v) => { setPicked(v); setSay(''); }} sheet={platform === 'mobile'} apply={platform === 'mobile'} most={demo.is('limit') ? 3 : undefined} error={none ? '지역을 하나는 골라 주세요' : undefined} help="여러 곳을 고를 수 있어요" blocked={demo.is('blocked') ? '온라인 매장만 볼 때는 지역을 고르지 않아요' : undefined} loading={demo.is('loading')} failed={demo.is('failed')} onRetry={demo.back} startOpen={!thumb && demo.is('loading', 'failed', 'none', 'limit', 'all')} startFind={demo.is('none') ? '하와이' : ''} />
        {!thumb && picked.length > 0 && <ul className="co-tags" aria-label="고른 지역">{(picked.length === AREAS.length ? [] : picked).map((p) => <li key={p}><button className="ai-chip" disabled={demo.is('blocked')} aria-label={`${p} 빼기`} onClick={() => { setPicked(picked.filter((x) => x !== p)); setSay(`${josa(p, '을/를')} 뺐어요.`); }}>{p}<Icon name="close" size={18} /></button></li>)}</ul>}
        {!thumb && <button className="wc-btn is-filled" onClick={look}>매장 찾기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 이름과 값 목록 ── */

export type Pair = { name: string; /** 비었으면 아래 none 을 쓴다 */ value?: string; /** 값이 없는 까닭. "없음", "아직 안 정함" */ none?: string; copy?: boolean; link?: string; /** 못 불러온 값 */ lost?: boolean };

/** 값이 없는 것과 못 불러온 것을 다르게 쓴다. 값은 자르지 않고 줄을 바꾼다. */
export function Pairs({ title, pairs, shape = 'rows', noCopy, onLink, onRetry, onSay }: { title?: string; pairs: Pair[]; shape?: 'rows' | 'columns' | 'stacked'; /** 복사가 막힌 때를 흉내 낸다 */ noCopy?: boolean; onLink?: (p: Pair) => void; onRetry?: (p: Pair) => void; onSay: (t: string) => void }) {
  const [copied, setCopied] = useState('');
  const later = useLater();
  const root = useRef<HTMLDivElement>(null);
  const copy = async (p: Pair) => {
    if (!noCopy && await copyText(p.value ?? '')) { setCopied(p.name); onSay(`${josa(p.name, '을/를')} 복사했어요.`); later(2000, () => setCopied('')); return; }
    const text = [...(root.current?.querySelectorAll('[data-value]') ?? [])].find((el) => el.getAttribute('data-value') === p.name);
    if (text) getSelection()?.selectAllChildren(text);
    onSay(`복사하지 못했어요. ${josa(p.name, '을/를')} 골라 두었으니 직접 복사해 주세요.`);
  };
  return (
    <div className="co-pairs-box" ref={root}>
      {title && <h4>{title}</h4>}
      <dl className="co-pairs" data-shape={shape}>
        {pairs.map((p) => (
          <div key={p.name}>
            <dt>{p.name}</dt>
            <dd>
              {p.lost ? <span className="co-lost"><Icon name="cloud_off" size={18} />못 불러왔어요</span> : p.value ? <span data-value={p.name}>{p.value}</span> : <span className="co-empty">{p.none ?? '없음'}</span>}
              {p.lost && <button className="wc-btn is-text" aria-label={`${p.name} 다시 불러오기`} onClick={() => onRetry?.(p)}>다시 불러오기</button>}
              {p.copy && p.value && !p.lost && <button className="wc-icon-btn" aria-label={`${p.name} 복사`} onClick={() => copy(p)}><Icon name={copied === p.name ? 'check' : 'content_copy'} size={20} /></button>}
              {p.link && !p.lost && <button className="wc-btn is-text" aria-label={`${p.name} ${p.link}`} onClick={() => onLink?.(p)}>{p.link}</button>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const PAIRS: Pair[] = [
  { name: '주문 번호', value: 'WS-2026-1224-0381', copy: true },
  { name: '받는 사람', value: '이하늘' },
  { name: '주소', value: '새벽시 은하로 12, 별빛마을 101동 302호 (한솔동)', copy: true },
  { name: '결제 금액', value: '32,000원', link: '영수증 보기' },
  { name: '도착 예정', none: '아직 안 정함' },
  { name: '배송 메모', none: '남긴 말 없음' },
  { name: '적립금', value: '320원' },
];

export function KeyValueList({ thumb = false }: P = {}) {
  const demo = useDemoState(() => setSay(''));
  const [say, setSay] = useState('');
  const pairs = PAIRS.map((p) => (p.name === '적립금' && demo.is('lost') ? { ...p, value: undefined, lost: true } : p));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="주문 정보" title="주문 정보" shape="text" />, error: <LoadError what="주문 정보를" heading="주문 정보" retry={demo.back} /> }} more={{ columns: '두 단', stacked: '위아래', lost: '값 하나를 못 불러옴', nocopy: '복사가 막힘' }}>
      <div className="wc ai co">
        <AiHead title="주문 정보" />
        <Pairs pairs={thumb ? pairs.slice(0, 4) : pairs} shape={demo.is('columns') ? 'columns' : demo.is('stacked') ? 'stacked' : 'rows'} noCopy={demo.is('nocopy')} onLink={() => setSay('예시라서 영수증을 열지 않았어요.')} onRetry={() => { demo.back(); setSay('적립금을 다시 불러왔어요.'); }} onSay={setSay} />
        {!thumb && demo.is('nocopy') && !say && <p className="wc-muted">복사 버튼을 누르면 막혔을 때의 안내가 나와요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 제자리 편집 ── */

type Reply = 'ok' | 'failed' | { theirs: string; who: string };
type InlineProps = { label: string; value: string; kind?: 'text' | 'long' | 'number' | 'choice'; options?: string[]; unit?: string; /** 고칠 수 없는 까닭 */ blocked?: string; platform?: Platform; check?: (v: string) => string; send: (v: string, reply: (r: Reply) => void) => void; onSaved: (v: string) => void; onSay: (t: string, undo?: () => void) => void; start?: { draft: string; phase?: 'busy' | 'failed'; theirs?: { theirs: string; who: string } } };

/** 저장했다는 답을 받은 뒤에만 새 값으로 바꾼다. 밖을 눌러도 저장하거나 버리지 않는다. */
export function Inline({ label, value, kind = 'text', options = [], unit = '', blocked, platform = 'web', check, send, onSaved, onSay, start }: InlineProps) {
  const id = useId();
  const [open, setOpen] = useState(!!start);
  const [draft, setDraft] = useState(start?.draft ?? value);
  const [phase, setPhase] = useState<'' | 'busy' | 'failed'>(start?.phase ?? '');
  const [clash, setClash] = useState(start?.theirs);
  const [tried, setTried] = useState(!!start && !start.phase && !start.theirs);
  const pen = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement & HTMLTextAreaElement & HTMLSelectElement>(null);
  const warn = tried ? (check?.(draft.trim()) ?? '') : '';
  const shown = (v: string) => (v ? `${v}${unit}` : '없음');
  const shut = () => { setOpen(false); setPhase(''); setClash(undefined); setTried(false); setTimeout(() => pen.current?.focus()); };
  const save = (v = draft.trim()) => {
    if (phase === 'busy') return;
    if (check?.(v)) { setTried(true); field.current?.focus(); return; }
    if (v === value) { shut(); return; }
    setPhase('busy'); setClash(undefined); onSay('');
    send(v, (r) => {
      if (r === 'failed') { setPhase('failed'); setTimeout(() => field.current?.focus()); return; }
      if (r !== 'ok') { setPhase(''); setClash(r); return; }
      const old = value;
      onSaved(v); shut();
      onSay(`${josa(label, '을/를')} 저장했어요.`, () => { onSaved(old); onSay(`${josa(label, '을/를')} 되돌렸어요.`); setTimeout(() => pen.current?.focus()); });
    });
  };
  const keys = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape') { e.preventDefault(); if (phase !== 'busy') shut(); }
    if (e.key === 'Enter' && kind !== 'choice' && (kind !== 'long' || e.ctrlKey || e.metaKey)) { e.preventDefault(); save(); }
  };
  if (!open) return (
    <div className="co-inline">
      <div className="ai-grow"><span className="co-label">{label}</span><p data-long={kind === 'long' || undefined} className={value ? '' : 'co-empty'}>{shown(value)}</p>{blocked && <small><Icon name="lock" size={16} /> {blocked}</small>}</div>
      {!blocked && <button ref={pen} className="wc-icon-btn" aria-label={`${label} 고치기`} onClick={() => { setDraft(value); setOpen(true); onSay(''); setTimeout(() => { field.current?.focus(); if (kind === 'text' || kind === 'number') field.current?.select(); }); }}><Icon name="edit" size={20} /></button>}
    </div>
  );
  const common = { id, ref: field, value: draft, readOnly: phase === 'busy', 'aria-invalid': !!warn || undefined, 'aria-describedby': `${id}m`, onKeyDown: keys } as const;
  const buttons = [<button key="s" className="wc-btn is-filled" aria-disabled={phase === 'busy' || undefined} onClick={() => save()}>{phase === 'busy' ? '저장하는 중' : '저장'}</button>, <button key="c" className="wc-btn is-outline" aria-disabled={phase === 'busy' || undefined} onClick={() => { if (phase !== 'busy') shut(); }}>취소</button>];
  return (
    <div className="co-inline is-open" role="group" aria-label={`${label} 고치기`}>
      <div className="ai-field ai-grow">
        <label className="co-label" htmlFor={id}>{label}</label>
        {clash ? (
          <div className="ai-answer" data-kind="wait">
            <p role="alert"><b>{josa(clash.who, '이/가')} 먼저 고쳤어요.</b> 어느 것을 남길까요?</p>
            <dl className="co-pairs" data-shape="stacked"><div><dt>{clash.who} 것</dt><dd>{shown(clash.theirs)}</dd></div><div><dt>내가 쓴 것</dt><dd>{shown(draft)}</dd></div></dl>
            <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { const t = clash; onSaved(t.theirs); shut(); onSay(`${t.who} 것을 남겼어요.`); }}>{clash.who} 것 남기기</button><button className="wc-btn is-outline" onClick={() => { setClash(undefined); setPhase('busy'); send(draft.trim(), () => { onSaved(draft.trim()); shut(); onSay(`${josa(label, '을/를')} 내가 쓴 것으로 저장했어요.`); }); }}>내 것으로 저장하기</button></div>
          </div>
        ) : <>
          {kind === 'long' ? <textarea {...common} className="wc-input" rows={3} maxLength={200} onChange={(e) => setDraft(e.target.value)} />
            : kind === 'choice' ? <select {...{ ...common, readOnly: undefined }} className="ws-select" disabled={phase === 'busy'} onChange={(e) => setDraft(e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
              : <span className="co-unit"><input {...common} className="wc-input" inputMode={kind === 'number' ? 'decimal' : undefined} maxLength={kind === 'number' ? 6 : 40} onChange={(e) => setDraft(e.target.value)} />{unit}</span>}
          <small id={`${id}m`} className={warn || phase === 'failed' ? 'cr-warn' : ''} role={phase === 'failed' ? 'alert' : undefined}>{warn || (phase === 'failed' ? '저장하지 못했어요. 쓴 것은 그대로 있으니 다시 저장해 주세요.' : kind === 'long' ? `${platform === 'macos' ? '⌘' : 'Ctrl'}+Enter로도 저장해요` : '')}</small>
          <div className="wc-row" data-end={platform === 'macos' || undefined}>{platform === 'macos' ? buttons.reverse() : buttons}</div>
        </>}
      </div>
    </div>
  );
}

const TASK = { name: '봄 신메뉴 사진 찍기', note: '창가 자리에서 오전에 찍어요.\n컵은 흰 것으로 씁니다.', hours: '2.5', who: '이하늘' };

export function InlineEdit({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState(() => { setSay(''); setUndo(null); });
  const [task, setTask] = useState(TASK);
  const [say, setSay] = useState('');
  const [undo, setUndo] = useState<null | (() => void)>(null);
  const later = useLater();
  const tell = (t: string, back?: () => void) => { setSay(t); setUndo(() => back ?? null); };
  const send = (_: string, reply: (r: Reply) => void) => later(800, () => reply('ok'));
  const blocked = demo.is('readonly') ? '맡은 사람만 고칠 수 있어요' : undefined;
  const start = demo.is('invalid') ? { draft: '' } : demo.is('busy') ? { draft: '여름 신메뉴 사진 찍기', phase: 'busy' as const } : demo.is('failed') ? { draft: '여름 신메뉴 사진 찍기', phase: 'failed' as const } : demo.is('clash') ? { draft: '여름 신메뉴 사진 찍기', theirs: { who: '최바다', theirs: '봄 신메뉴 영상 찍기' } } : undefined;
  const row = (key: keyof typeof TASK) => ({ value: task[key], blocked, platform, send, onSaved: (v: string) => setTask((t) => ({ ...t, [key]: v })), onSay: tell });
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, readonly: null }} more={{ invalid: '비우고 저장', busy: '저장하는 중', clash: '다른 사람이 먼저 고침' }}>
      <div className="wc ai co">
        <AiHead title="할 일" />
        <div className="co-rows" key={demo.state === 'normal' ? 'n' : demo.state}>
          <Inline label="이름" {...row('name')} check={(v) => (v ? '' : '이름을 써 주세요')} start={start} />
          <Inline label="설명" kind="long" {...row('note')} />
          {!thumb && <><Inline label="걸리는 시간" kind="number" unit="시간" {...row('hours')} check={(v) => (/^\d+([.,]\d+)?$/.test(v) && Number(v.replace(',', '.')) > 0 ? '' : '0보다 큰 수를 써 주세요. 예: 1.5')} />
            <Inline label="맡은 사람" kind="choice" options={['이하늘', '최바다', '정구름']} {...row('who')} /></>}
        </div>
        {undo ? <div className="ai-undo"><span className="ai-grow" role="status">{say}</span><button className="wc-btn is-text" onClick={undo}>되돌리기</button></div> : <Say thumb={thumb}>{say}</Say>}
      </div>
    </States>
  );
}

/* ── 고른 항목 동작 막대 ── */

/** 고른 수와 할 수 있는 일을 한 줄에 둔다. 나타날 때 초점을 빼앗지 않는다. */
export function PickBar({ count, unit = '개', acts, wide, note, busy, blocked, bottom, onAct, onEnd }: { count: number; unit?: string; acts: Act[]; /** "모두 12개 고르기" 같은 넓히기 */ wide?: { label: string; onPick: () => void }; /** 일부만 할 수 있을 때의 말 */ note?: string; busy?: string; blocked?: string; bottom?: boolean; onAct: (a: Act) => void; onEnd: () => void }) {
  const id = useId();
  const seen = acts.length > 3 ? acts.slice(0, 2) : acts;
  const hid = acts.slice(seen.length);
  return (
    <div className="co-bar" role="toolbar" aria-label="고른 것에 할 일" aria-describedby={note || blocked ? `${id}n` : undefined} data-bottom={bottom || undefined} onKeyDown={(e) => { if (!(e.target as Element).closest('[role="menu"]')) rovingKeyDown(e, { selector: 'button' }); }}>
      <div className="co-bar-head"><button className="wc-icon-btn" aria-label="고르기 끝내기" aria-disabled={!!busy || undefined} onClick={() => { if (!busy) onEnd(); }}><Icon name="close" size={20} /></button><b>{busy ?? `${count}${unit} 골랐어요`}</b>{wide && !busy && <button className="wc-btn is-text" onClick={wide.onPick}>{wide.label}</button>}</div>
      <div className="co-bar-acts">
        {seen.map((a) => <button key={a.id} className="wc-btn is-outline" disabled={!!blocked} aria-disabled={!!busy || undefined} onClick={() => { if (!busy) onAct(a); }}>{a.icon && <Icon name={a.icon} size={18} />}{a.label}</button>)}
        {hid.length > 0 && <Ways name="고른 것에 할 일 더보기" ways={hid} sheet={bottom} onPick={onAct}>{(b) => <button className="wc-btn is-outline" aria-label="고른 것에 할 일 더보기" aria-haspopup="menu" aria-expanded={b.open} disabled={!!blocked} aria-disabled={!!busy || undefined} onClick={() => { if (!busy) b.toggle(); }}><Icon name="more_horiz" size={20} />더보기</button>}</Ways>}
      </div>
      {(note || blocked) && <p id={`${id}n`} className="co-why"><Icon name="info" size={16} />{blocked ?? note}</p>}
    </div>
  );
}

type Doc = { id: number; name: string; who: string; fixed?: boolean };
const DOCS: Doc[] = ['12월 매출 정리', '새 메뉴 원가', '직원 안내문', '거래처 연락처', '1월 근무표', '재고 실사 결과', '가게 이용 규칙', '여름 행사 계획', '커피 기계 점검', '인테리어 견적', '손님 의견 모음', '폐기물 처리 기록'].map((name, i) => ({ id: i + 1, name, who: ['이하늘', '최바다', '정구름'][i % 3], fixed: i === 6 }));
const PAGE = 5;
const DOC_ACTS: Act[] = [{ id: 'keep', label: '보관하기', icon: 'archive' }, { id: 'down', label: '내려받기', icon: 'download' }, { id: 'tag', label: '이름표 달기', icon: 'edit' }, { id: 'del', label: '휴지통으로 옮기기', icon: 'delete', danger: true }];

export function SelectionBar({ thumb = false, platform = 'web' }: P = {}) {
  const SAMPLE: Record<string, number[]> = { page: [1, 2, 3, 4, 5], all: DOCS.map((d) => d.id), busy: [1, 2, 3], partly: [2], mixed: [6, 7, 8], offline: [1, 2] };
  const demo = useDemoState((s) => { setDocs(s === 'partly' ? DOCS.filter((d) => d.id !== 1 && d.id !== 3) : DOCS); setPicked(SAMPLE[s] ?? []); setPage(s === 'mixed' ? 1 : 0); setSay(''); setUndo(null); });
  const [docs, setDocs] = useState(DOCS);
  const [picked, setPicked] = useState<number[]>(thumb ? [1, 3] : []);
  const [page, setPage] = useState(0);
  const [now, setNow] = useState('');
  const [say, setSay] = useState('');
  const [undo, setUndo] = useState<null | (() => void)>(null);
  const later = useLater();
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const pages = Math.max(1, Math.ceil(docs.length / PAGE));
  const at = Math.min(page, pages - 1);
  const rows = docs.slice(at * PAGE, at * PAGE + (thumb ? 3 : PAGE));
  const pageOn = rows.length > 0 && rows.every((d) => picked.includes(d.id));
  const some = rows.some((d) => picked.includes(d.id));
  const fixed = docs.filter((d) => d.fixed && picked.includes(d.id));
  const can = picked.length - fixed.length;
  const end = () => { setPicked([]); setSay('고르기를 끝냈어요.'); setTimeout(() => title.current?.focus()); };
  const tick = (d: number[]) => { setPicked(d); setUndo(null); setSay(''); };
  const act = (a: Act) => {
    if (a.id === 'down' || a.id === 'tag') { setSay(a.id === 'down' ? `${picked.length}개를 내려받아요. (예시)` : '예시라서 이름표 고르기를 열지 않았어요.'); return; }
    const go = docs.filter((d) => picked.includes(d.id) && !d.fixed);
    if (!go.length) { setSay('고른 문서는 모두 고정되어 있어 옮길 수 없어요.'); return; }
    const before = docs;
    const where = a.id === 'keep' ? '보관함으로' : '휴지통으로';
    setNow(`${go.length}개 옮기는 중`); setSay(''); setUndo(null);
    later(900, () => {
      setNow('');
      setDocs(before.filter((d) => !go.includes(d)));
      setPicked(fixed.map((d) => d.id));
      setSay(`${go.length}개를 ${where} 옮겼어요.${fixed.length ? ` 고정된 ${fixed.length}개는 그대로 골라 두었어요.` : ''}`);
      setUndo(() => () => { setDocs(before); setPicked([]); setUndo(null); setSay(`${go.length}개를 제자리로 되돌렸어요.`); setTimeout(() => title.current?.focus()); });
      setTimeout(() => title.current?.focus());
    });
  };
  const bar = picked.length > 0 && <PickBar count={picked.length} acts={DOC_ACTS} bottom={platform === 'mobile'} busy={demo.is('busy') ? '3개 옮기는 중' : now || undefined} blocked={demo.is('offline') ? '인터넷이 끊겨 지금은 할 수 없어요. 고른 것은 그대로 있어요.' : undefined} note={fixed.length ? (can ? `${picked.length}개 가운데 ${can}개만 옮길 수 있어요. ${fixed.length}개는 고정되어 있어요.` : '고정된 문서는 옮길 수 없어요.') : undefined} wide={pageOn && picked.length < docs.length ? { label: `모두 ${docs.length}개 고르기`, onPick: () => tick(docs.map((d) => d.id)) } : undefined} onAct={act} onEnd={end} />;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }} more={{ page: '이 쪽 모두', all: '모두 고름', mixed: '안 되는 것이 섞임', busy: '하는 중', partly: '일부만 안 됨' }}>
      <div className="wc ai co" onKeyDown={(e) => { if (e.key === 'Escape' && picked.length && !now && !e.defaultPrevented) end(); }}>
        <div><h3 ref={title} tabIndex={-1}>문서 {docs.length}개</h3></div>
        {demo.is('partly') && picked.length > 0 && <Notice title="3개 가운데 1개를 옮기지 못했어요" text="“새 메뉴 원가”를 최바다가 고치고 있어요. 2개는 보관함으로 옮겼고, 못 옮긴 것은 골라 두었어요." action="다시 옮기기" onAction={() => act(DOC_ACTS[0])} />}
        {platform !== 'mobile' && bar}
        <span className="wc-visually-hidden" role="status">{picked.length ? `${picked.length}개 골랐어요` : ''}</span>
        {rows.length ? <div className="co-docs">
          {!thumb && <label className="co-doc is-head"><input type="checkbox" checked={pageOn} ref={(el) => { if (el) el.indeterminate = some && !pageOn; }} disabled={!!now} onChange={() => tick(pageOn ? picked.filter((p) => !rows.some((d) => d.id === p)) : [...new Set([...picked, ...rows.map((d) => d.id)])])} />이 쪽 {rows.length}개 모두 고르기</label>}
          <ul>{rows.map((d) => { const on = picked.includes(d.id); return <li key={d.id} data-on={on || undefined}><label className="co-doc"><input type="checkbox" checked={on} disabled={!!now} onChange={() => tick(on ? picked.filter((p) => p !== d.id) : [...picked, d.id])} /><span className="ai-grow"><b>{d.name}</b><small>{d.who}{d.fixed && ' · 고정됨'}</small></span>{d.fixed && <Icon name="lock" size={18} />}</label></li>; })}</ul>
        </div> : <Message icon="folder" title="여기에 남은 문서가 없어요" text="옮긴 문서는 되돌리거나 보관함에서 볼 수 있어요." />}
        {!thumb && pages > 1 && <nav className="wc-row co-pages" aria-label="문서 쪽"><button className="wc-icon-btn" aria-label="앞 쪽" disabled={at === 0} onClick={() => setPage(at - 1)}><Icon name="chevron_left" size={22} /></button><span id={`${id}p`} role="status">{pages}쪽 가운데 {at + 1}쪽</span><button className="wc-icon-btn" aria-label="다음 쪽" disabled={at === pages - 1} onClick={() => setPage(at + 1)}><Icon name="chevron_right" size={22} /></button></nav>}
        {undo ? <div className="ai-undo"><span className="ai-grow" role="status">{say}</span><button className="wc-btn is-text" onClick={undo}>되돌리기</button></div> : <Say thumb={thumb}>{say}</Say>}
        {platform === 'mobile' && bar}
      </div>
    </States>
  );
}

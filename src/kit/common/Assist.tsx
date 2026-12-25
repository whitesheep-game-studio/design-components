import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import { rovingKeyDown, useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Ways } from './Actions';
import type { Platform } from './Actions';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { useLater } from './later';
import { Say } from './Place';
import { Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './ai.css';
import './basics.css';
import './svc.css';
import './core.css';
import './assist.css';

/*
 * WSDS 1.22.0 읽기와 고르기 도움 12종 가운데 여덟.
 * 떠 있는 도구 막대, 눌러서 여는 설명, 시각 표시, 복사 버튼, 줄인 글, 도움말 칸, 단축키 표시, AI 확신 정도.
 * 가게·문서·계좌·사람은 모두 지어낸 예시다. 저장하거나 보내지 않는다.
 */
type P = { thumb?: boolean; platform?: Platform };

/** 자리의 폭을 잰다. 화면이 아니라 놓인 자리에 맞춰 모양을 고를 때 쓴다. */
export function useWidth(ref: RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new ResizeObserver(() => setWidth(el.clientWidth));
    setWidth(el.clientWidth);
    seen.observe(el);
    return () => seen.disconnect();
  }, [ref]);
  return width;
}

/* ── 떠 있는 도구 막대 ── */

export type Tool = { id: string; label: string; icon: IconName; /** 켜고 끄는 동작이면 켰는지 */ on?: boolean; off?: boolean };

/** Tab 으로 한 번 들어오고 화살표로 옮긴다. 스크롤로 사라지지 않고 접기 버튼으로만 접는다. */
export function Floating({ name, tools, side, open, onOpen, onTool, children }: { name: string; tools: Tool[]; side?: boolean; open: boolean; onOpen: (v: boolean) => void; onTool: (id: string) => void; /** 더보기 */ children?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const moved = useRef(false);
  const stops = () => [...(root.current?.querySelectorAll<HTMLElement>('.wc-icon-btn') ?? [])];
  // 막대 안에서 Tab 이 멈추는 버튼은 하나다.
  useLayoutEffect(() => { stops().forEach((b, i) => { b.tabIndex = i === Math.min(at, stops().length - 1) ? 0 : -1; }); });
  useEffect(() => { if (moved.current) stops()[0]?.focus(); moved.current = false; }, [open]);
  const flip = (v: boolean) => { moved.current = true; setAt(0); onOpen(v); };
  const keys = (e: KeyboardEvent) => {
    if ((e.target as Element).closest('[role="menu"], .bs-sheet')) return;
    rovingKeyDown(e, { selector: '.wc-icon-btn', orientation: 'both', onMove: (_, i) => setAt(i) });
  };
  if (!open) return <div ref={root} className="as-bar" data-side={side || undefined}><button className="wc-icon-btn" aria-label={`${name} 펴기`} aria-expanded="false" onClick={() => flip(true)}><Icon name="tune" /></button></div>;
  return (
    <div ref={root} className="as-bar" role="toolbar" aria-label={name} aria-orientation={side ? 'vertical' : 'horizontal'} data-side={side || undefined} onKeyDown={keys} onFocus={(e) => { const i = stops().indexOf(e.target); if (i >= 0) setAt(i); }}>
      {tools.map((t) => <button key={t.id} className="wc-icon-btn" aria-label={t.label} title={t.label} aria-pressed={t.on} aria-disabled={t.off || undefined} onClick={() => { if (!t.off) onTool(t.id); }}><Icon name={t.icon} filled={t.on} /></button>)}
      {children}
      <i aria-hidden="true" />
      <button className="wc-icon-btn" aria-label={`${name} 접기`} title="접기" aria-expanded="true" onClick={() => flip(false)}><Icon name={side ? 'chevron_right' : 'keyboard_arrow_down'} /></button>
    </div>
  );
}

const ROOMS = [[10, 10, 150, 90, '주방'], [170, 10, 120, 90, '창고'], [10, 110, 90, 160, '계산대'], [110, 110, 180, 160, '손님 자리'], [10, 280, 130, 90, '화장실'], [150, 280, 140, 90, '테라스']] as const;

export function FloatingToolbar({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setOpen(s !== 'collapsed'); setSide(s === 'moved'); setSay(''); });
  const [open, setOpen] = useState(true);
  const [side, setSide] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [turn, setTurn] = useState(0);
  const [grid, setGrid] = useState(false);
  const [memo, setMemo] = useState(true);
  const [busy, setBusy] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const stage = useRef<HTMLDivElement>(null);
  const width = useWidth(stage);
  // 자리가 좁으면 덜 쓰는 눈금을 더보기로 넘긴다. 버튼을 줄이지 않는다.
  const tight = !side && width > 0 && width < 316;
  const making = busy || demo.is('busy');
  const print = () => { setBusy(true); setSay('인쇄할 파일을 만들고 있어요.'); later(1200, () => { setBusy(false); setSay('인쇄할 파일을 만들었어요. (예시)'); }); };
  const tool = (id: string) => {
    if (id === 'in' || id === 'out') { const z = zoom + (id === 'in' ? 25 : -25); setZoom(z); setSay(`${z}%로 보고 있어요.`); }
    if (id === 'grid') setGrid(!grid);
    if (id === 'memo') setMemo(!memo);
  };
  const more = (id: string) => {
    if (id === 'grid') { setGrid(!grid); setSay(grid ? '눈금을 감췄어요.' : '눈금을 보여요.'); }
    if (id === 'turn') { setTurn((turn + 90) % 360); setSay('오른쪽으로 90도 돌렸어요.'); }
    if (id === 'side') { setSide(!side); setSay(side ? '막대를 아래로 옮겼어요.' : '막대를 오른쪽으로 옮겼어요.'); }
    if (id === 'print') { if (demo.is('offline')) setSay('인터넷이 끊겨 인쇄할 파일을 만들 수 없어요. 보기와 크기 바꾸기는 그대로 쓸 수 있어요.'); else if (!making) print(); }
  };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }} more={{ collapsed: '접음', moved: '오른쪽으로 옮김', busy: '하는 중' }}>
      <div className="wc ai co as">
        <AiHead title="별빛 카페 배치도" sub="1층 · 12월 20일에 고침" />
        {demo.is('failed') && <Notice title="인쇄할 파일을 만들지 못했어요" text="배치도는 그대로예요." action="다시 만들기" onAction={() => { demo.back(); print(); }} />}
        <div ref={stage} className="as-stage" data-thumb={thumb || undefined}>
          <div className="as-scroll" tabIndex={thumb ? undefined : 0} role="group" aria-label="배치도" data-side={side || undefined}>
            <svg viewBox="0 0 300 380" role="img" aria-label="주방과 창고가 위, 계산대와 손님 자리가 가운데, 화장실과 테라스가 아래에 있는 배치도" style={{ width: `calc(min(100%, 380px) * ${zoom / 100})`, rotate: `${turn}deg` }}>
              {grid && Array.from({ length: 18 }, (_, i) => <path key={i} className="as-grid" d={`M0 ${i * 20 + 20}H300M${i * 20 + 20} 0V380`} />)}
              {ROOMS.map(([x, y, w, h, n]) => <g key={n}><rect x={x} y={y} width={w} height={h} rx="3" /><text x={x + w / 2} y={y + h / 2 + 5}>{n}</text></g>)}
              {memo && <g className="as-memo"><rect x="176" y="126" width="104" height="30" rx="6" /><text x="228" y="146">의자 12개</text></g>}
            </svg>
          </div>
          <Floating name="배치도 도구" side={side} open={open} onOpen={setOpen} onTool={tool} tools={[
            { id: 'out', label: '작게 보기', icon: 'zoom_out', off: zoom <= 50 },
            { id: 'in', label: '크게 보기', icon: 'zoom_in', off: zoom >= 200 },
            ...(tight ? [] : [{ id: 'grid', label: '눈금 보기', icon: 'grid_on' as const, on: grid }]),
            { id: 'memo', label: '메모 보기', icon: 'sticky_note_2', on: memo },
          ]}>
            <Ways name="배치도 도구 더보기" sheet={platform === 'mobile'} ways={[...(tight ? [{ id: 'grid', label: grid ? '눈금 감추기' : '눈금 보기', icon: 'grid_on' as const }] : []), { id: 'turn', label: '오른쪽으로 돌리기', icon: 'rotate_right' }, { id: 'print', label: making ? '인쇄할 파일 만드는 중' : '인쇄할 파일 만들기', icon: 'print' }, { id: 'side', label: side ? '막대를 아래로 옮기기' : '막대를 오른쪽으로 옮기기', icon: side ? 'south' : 'east' }]} onPick={(w) => more(w.id)}>
              {(b) => <button className="wc-icon-btn" aria-label="배치도 도구 더보기" title="더보기" aria-haspopup="menu" aria-expanded={b.open} aria-controls={b.open ? b.id : undefined} onClick={b.toggle}><Icon name="more_vert" /></button>}
            </Ways>
          </Floating>
        </div>
        {demo.is('busy') && !say && <p className="co-why" role="status"><Icon name="hourglass_empty" size={16} />인쇄할 파일을 만들고 있어요. 다른 도구는 그대로 쓸 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 눌러서 여는 설명 ── */

/** 눌러야 열린다. 다시 누르거나 바깥을 누르거나 Esc 를 누르면 닫힌다. 초점은 버튼에 두고 다음 Tab 이 설명 속 링크로 간다. */
export function Tip({ of, label, open, onOpen, title, children, look }: { /** 무엇의 설명인지 */ of: string; /** 버튼 이름. 없으면 "of 설명" */ label?: string; open: boolean; onOpen: (v: boolean) => void; title?: string; children: ReactNode; /** 그림 대신 보일 글 */ look?: ReactNode }) {
  const root = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const shut = useRef(onOpen);
  shut.current = onOpen;
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) shut.current(false); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open]);
  return (
    <span ref={root} className="as-tip" onKeyDown={(e) => { if (e.key === 'Escape' && open) { e.stopPropagation(); onOpen(false); button.current?.focus(); } }}>
      <button ref={button} className={look ? 'as-when' : 'wc-icon-btn'} aria-label={label ?? `${of} 설명`} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => onOpen(!open)}>{look ?? <Icon name="info" size={20} />}</button>
      <span className="as-tip-say" role="status">{open && <span id={id} className="as-tip-box">{title && <b>{title}</b>}{children}</span>}</span>
    </span>
  );
}

const BILL = [
  { name: '기본료', value: '45,000원', tip: '한 달에 쓸 수 있는 통화와 데이터의 값이에요. 다 쓰지 않아도 같아요.' },
  { name: '약정 할인', value: '−11,250원', tip: '12개월을 쓰기로 하고 받는 할인이에요. 먼저 그만두면 받은 할인의 일부를 돌려줘요.', link: '돌려줄 금액 보기' },
  { name: '부가세', value: '3,375원', tip: '할인을 뺀 금액의 10%예요.' },
];

export function Toggletip({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setOpen(s === 'normal' ? '' : '약정 할인'); setSay(''); });
  const [open, setOpen] = useState('');
  const [say, setSay] = useState('');
  const shown = thumb ? '약정 할인' : open;
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ open: '열림', wait: '설명 불러오는 중', lost: '설명을 못 불러옴' }}>
      <div className="wc ai co as">
        <AiHead title="1월 통신 요금" sub="37,125원 · 1월 25일에 빠져나가요" />
        <dl className="as-bill">
          {BILL.map((b) => (
            <div key={b.name}>
              <dt>{b.name}
                <Tip of={b.name} open={shown === b.name} onOpen={(v) => setOpen(v ? b.name : '')} title={b.name}>
                  {b.link && demo.is('wait') ? <span>설명을 불러오고 있어요.</span> : b.link && demo.is('lost') ? <><span>설명을 불러오지 못했어요.</span><button className="wc-btn is-text" onClick={() => { demo.back(); setOpen(b.name); }}>다시 불러오기</button></> : <><span>{b.tip}</span>{b.link && <button className="wc-btn is-text" onClick={() => { setOpen(''); setSay(`예시라서 “${b.link}” 화면을 열지 않았어요.`); }}>{b.link}</button>}</>}
                </Tip>
              </dt>
              <dd>{b.value}</dd>
            </div>
          ))}
        </dl>
        {!thumb && <p className="wc-muted">1월 20일까지 자동이체 통장을 확인해 주세요. 놓치면 안 되는 말은 이렇게 화면에 써요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 시각 표시 ── */

const MIN = 60_000;
const DAY = 86_400_000;
const two = (n: number) => String(n).padStart(2, '0');
const noon = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime();
export const day = (d: Date, now = new Date()) => `${d.getFullYear() === now.getFullYear() ? '' : `${d.getFullYear()}년 `}${d.getMonth() + 1}월 ${d.getDate()}일`;
export const clock = (d: Date) => `${d.getHours() < 12 ? '오전' : '오후'} ${d.getHours() % 12 || 12}:${two(d.getMinutes())}`;
export const exact = (d: Date) => `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]}) ${clock(d)}`;

/** 지난 일을 쓴다. 7일이 지나면 날짜로 바꾸고, 기기 시계가 달라 앞날로 나오면 "방금"으로 쓴다. */
export function ago(d: Date, now: Date) {
  const gap = now.getTime() - d.getTime();
  if (gap < MIN) return '방금';
  if (gap < 60 * MIN) return `${Math.floor(gap / MIN)}분 전`;
  if (gap < DAY) return `${Math.floor(gap / (60 * MIN))}시간 전`;
  const days = Math.round((noon(now) - noon(d)) / DAY);
  return days <= 1 ? '어제' : days <= 7 ? `${days}일 전` : day(d, now);
}

/** 무엇의 시각인지 함께 쓴다. 누르면 정확한 때가 열린다. */
export function When({ what, at, now, zone, open, onOpen }: { /** "고침", "댓글" */ what: string; /** 모르면 비운다 */ at?: Date; now: Date; zone?: string; open: boolean; onOpen: (v: boolean) => void }) {
  if (!at || Number.isNaN(at.getTime())) return <span className="as-when-none">{what} · 시각 모름</span>;
  const short = ago(at, now);
  return (
    <Tip of={what} label={`${what} ${short}, 정확한 시각`} open={open} onOpen={onOpen} look={<time dateTime={at.toISOString()}>{what} {short}</time>}>
      <span>{exact(at)}{zone ? ` · ${zone}` : ''}</span>
    </Tip>
  );
}

export function Timestamp({ thumb = false }: P = {}) {
  const demo = useDemoState(() => setOpen(''));
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(() => new Date());
  const [open, setOpen] = useState('');
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15_000); return () => clearInterval(t); }, []);
  const back = (ms: number) => new Date(start - ms);
  const due = new Date(start + 3 * DAY);
  due.setHours(18, 0, 0, 0);
  const rows: { id: string; title: string; what: string; at?: Date; zone?: string }[] = demo.is('odd')
    ? [{ id: 'a', title: '옮겨 온 옛 문서', what: '만듦' }, { id: 'b', title: '시계가 빠른 기기에서 보낸 글', what: '올림', at: back(-3 * MIN) }, { id: 'c', title: '뉴욕 지점의 보고', what: '올림', at: back(2 * 60 * MIN), zone: '서울 시각' }]
    : [{ id: 'a', title: '봄 메뉴 초안', what: '고침', at: back(20_000) }, { id: 'b', title: '원두 주문서', what: '고침', at: back(5 * MIN) }, { id: 'c', title: '직원 근무표', what: '고침', at: back(3 * 60 * MIN) }, { id: 'd', title: '단골 손님 설문', what: '고침', at: back(24 * 60 * MIN + 1000) }, { id: 'e', title: '간판 견적', what: '고침', at: back(5 * DAY) }, { id: 'f', title: '첫 달 매출', what: '고침', at: back(40 * DAY) }];
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ odd: '모름, 앞날, 다른 시간대' }}>
      <div className="wc ai co as">
        <AiHead title="문서" />
        <ul className="as-lines">
          {(thumb ? rows.slice(0, 4) : rows).map((r) => <li key={r.id}><b>{r.title}</b><When what={r.what} at={r.at} zone={r.zone} now={now} open={open === r.id} onOpen={(v) => setOpen(v ? r.id : '')} /></li>)}
        </ul>
        {!thumb && <p className="as-due"><Icon name="event" size={20} /><span>세금 신고 마감 <b><time dateTime={due.toISOString()}>{day(due, now)} ({'일월화수목금토'[due.getDay()]}) {clock(due)}</time></b></span></p>}
        {!thumb && <p className="wc-muted">지난 일은 짧게, 마감은 처음부터 날짜와 시각으로 써요. 시각을 누르면 정확한 때가 나와요.</p>}
      </div>
    </States>
  );
}

/* ── 복사 버튼 ── */

type CopyProps = { /** 값의 이름. "주문 번호" */ name: string; /** 실제로 복사되는 값 */ value: string; kind?: 'icon' | 'text'; /** 막힌 때를 흉내 낸다 */ stuck?: boolean; onSay: (t: string) => void; /** 막혔을 때 고를 글이 있는 자리 */ box: RefObject<HTMLElement | null> };

/** 성공한 뒤에만 체크를 보이고 2초 뒤 돌아온다. 막히면 값을 골라 둔다. 폭은 바뀌지 않는다. */
export function Copy({ name, value, kind = 'icon', stuck, onSay, box }: CopyProps) {
  const [done, setDone] = useState(false);
  const later = useLater();
  const run = async () => {
    onSay('');
    if (!stuck && await copyText(value)) { setDone(true); onSay(`${josa(name, '을/를')} 복사했어요.`); later(2000, () => setDone(false)); return; }
    if (box.current) getSelection()?.selectAllChildren(box.current);
    onSay(`복사하지 못했어요. ${josa(name, '을/를')} 골라 두었으니 직접 복사해 주세요.`);
  };
  if (kind === 'icon') return <button className="wc-icon-btn" aria-label={`${name} 복사`} onClick={run}><Icon name={done ? 'check' : 'content_copy'} size={20} /></button>;
  return <button className="wc-btn is-outline as-copy" aria-label={`${name} 복사`} onClick={run}><Icon name={done ? 'check' : 'content_copy'} size={18} /><span aria-hidden="true" data-off={done || undefined}>{name} 복사</span><span aria-hidden="true" data-off={!done || undefined}>복사했어요</span></button>;
}

function CopyRow({ name, shown, value, note, kind, stuck, hidden, onShow, onSay }: { name: string; shown: string; value: string; note?: string; kind?: 'icon' | 'text'; stuck?: boolean; hidden?: boolean; onShow?: () => void; onSay: (t: string) => void }) {
  const box = useRef<HTMLSpanElement>(null);
  return (
    <div className="as-copy-row">
      <dt>{name}</dt>
      <dd>
        <span ref={box}>{hidden ? '••••••' : shown}</span>
        {hidden ? <button className="wc-btn is-text" aria-label={`${name} 보기`} onClick={onShow}>보기</button> : <Copy name={name} value={value} kind={kind} stuck={stuck} onSay={onSay} box={box} />}
        {note && <small>{note}</small>}
      </dd>
    </div>
  );
}

export function CopyButton({ thumb = false }: P = {}) {
  const demo = useDemoState(() => { setSay(''); setSeen(false); });
  const [say, setSay] = useState('');
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const stuck = demo.is('stuck');
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ stuck: '복사가 막힘' }}>
      <div className="wc ai co as" ref={root}>
        <AiHead title="입금 안내" sub="32,000원 · 1월 3일까지" />
        <dl className="as-copies">
          <CopyRow name="계좌 번호" shown="별빛은행 110-222-333444" value="110222333444" note="숫자만 복사돼요" stuck={stuck} onSay={setSay} />
          <CopyRow name="주문 번호" shown="WS-2026-1224-0381" value="WS-2026-1224-0381" stuck={stuck} onSay={setSay} />
          {!thumb && <CopyRow name="문 비밀번호" shown="4827*" value="4827*" note="보기를 누른 뒤에 복사할 수 있어요" hidden={!seen} onShow={() => { setSeen(true); setTimeout(() => root.current?.querySelector<HTMLElement>('[aria-label="문 비밀번호 복사"]')?.focus()); }} stuck={stuck} onSay={setSay} />}
          <CopyRow name="초대 링크" shown="https://example.com/i/7Q2M" value="https://example.com/i/7Q2M" kind="text" stuck={stuck} onSay={setSay} />
        </dl>
        {!thumb && stuck && !say && <p className="wc-muted">복사 버튼을 누르면 막혔을 때의 안내가 나와요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 줄인 글 ── */

/** 다 들어가면 줄임표도 버튼도 없다. 파일 이름은 가운데를 줄여 끝과 확장자를 남긴다. 화면낭독기는 전체를 읽는다. */
export function Clip({ text, of, cut = 'end', start = false }: { text: string; /** 버튼 이름에 넣을 말 */ of: string; cut?: 'end' | 'middle' | 'lines'; start?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const body = useRef<HTMLSpanElement>(null);
  const width = useWidth(root);
  const [long, setLong] = useState(false);
  const [open, setOpen] = useState(start);
  const id = useId();
  const tail = cut === 'middle' ? text.slice(-Math.min(width > 0 && width < 200 ? 7 : 12, Math.floor(text.length / 2))) : '';
  useLayoutEffect(() => {
    const el = body.current;
    if (!el || open) return;
    setLong(cut === 'lines' ? el.scrollHeight > el.clientHeight + 1 : el.scrollWidth > el.clientWidth);
  }, [width, text, cut, open]);
  return (
    <span ref={root} className="as-clip" data-cut={cut} data-open={open || undefined}>
      <span className="as-clip-text" id={id}>
        {open || cut !== 'middle' ? <span ref={body}>{text}</span> : <><span className="wc-visually-hidden">{text}</span><span ref={body} aria-hidden="true">{text.slice(0, text.length - tail.length)}</span><span aria-hidden="true">{tail}</span></>}
      </span>
      {(long || open) && <button className="wc-icon-btn" aria-label={`${of} ${open ? '줄여 보기' : '전체 보기'}`} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><Icon name={open ? 'unfold_less' : 'unfold_more'} size={20} /></button>}
    </span>
  );
}

const FILES = ['2026년 12월 별빛 카페 매출 정리와 새해 계획 최종 수정본 1.xlsx', '2026년 12월 별빛 카페 매출 정리와 새해 계획 최종 수정본 2.xlsx', '근무표.pdf'];

export function TruncatedText({ thumb = false }: P = {}) {
  const demo = useDemoState();
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ tight: '아주 좁을 때', open: '펼침', fits: '다 들어갈 때' }}>
      <div className="wc ai co as" key={demo.state} data-tight={demo.is('tight') || undefined}>
        <AiHead title="받은 파일" />
        <ul className="as-lines is-files">
          {(demo.is('fits') ? ['매출 정리.xlsx', '새해 계획.xlsx', '근무표.pdf'] : FILES).map((f, i) => <li key={f}><Icon name="description" /><Clip text={f} of={f.length > 20 ? `파일 ${i + 1}, ${f.slice(-9)}` : f} cut="middle" start={demo.is('open') && i === 0} /></li>)}
        </ul>
        {!thumb && <>
          <h4>소개 글</h4>
          <Clip text={demo.is('fits') ? '동네 손님과 함께 만든 카페예요.' : '별빛 카페는 새벽시 은하로에서 여덟 해 동안 문을 열었어요. 아침마다 콩을 볶고, 저녁에는 동네 사람들의 책 모임과 작은 연주회가 열려요. 반려동물과 함께 와도 좋아요.'} of="소개 글" cut="lines" start={demo.is('open')} />
          <p className="as-money"><span>받을 돈</span><b>12,480,000원</b></p>
          <p className="wc-muted">금액은 좁아도 줄이지 않고 다음 줄로 내려요.</p>
        </>}
      </div>
    </States>
  );
}

/* ── 도움말 칸 ── */

export type HelpText = { id: string; title: string; what: string; how: string[]; more: string };

/** 옆 칸은 초점을 가두지 않는다. 자리가 좁으면 아래 시트로 연다. 닫으면 눌렀던 링크로 돌아간다. */
export function Help({ help, sheet, state, onClose, onRetry, onMore }: { help: HelpText; sheet?: boolean; state?: 'wait' | 'lost'; onClose: () => void; onRetry?: () => void; onMore: (h: HelpText) => void }) {
  const id = useId();
  const box = useOverlay<HTMLDivElement>(!!sheet, onClose, { initialFocus: 'h4' });
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (!sheet) head.current?.focus({ preventScroll: true }); }, [help.id, sheet]);
  const body = (
    <>
      <div className="as-help-head"><h4 ref={head} id={id} tabIndex={-1}>{help.title}</h4><button className="wc-icon-btn" aria-label="도움말 닫기" onClick={onClose}><Icon name="close" /></button></div>
      {state === 'wait' ? <Loading what="도움말" shape="text" /> : state === 'lost' ? <Message icon="cloud_off" title="도움말을 불러오지 못했어요" text="쓰던 값은 그대로예요." action="다시 불러오기" onAction={onRetry} /> : (
        <>
          <p>{help.what}</p>
          <b>고르는 법</b>
          <ul>{help.how.map((h) => <li key={h}>{h}</li>)}</ul>
          <button className="wc-btn is-text" onClick={() => onMore(help)}>{help.more}<Icon name="open_in_new" size={18} title="새 창에서 열려요" /></button>
        </>
      )}
    </>
  );
  if (sheet) return <div className="bs-veil is-bottom" onPointerDown={(e) => e.target === e.currentTarget && onClose()}><div ref={box.ref} onKeyDown={box.onKeyDown} className="bs-sheet as-help" role="dialog" aria-modal="true" aria-labelledby={id}>{body}</div></div>;
  return <aside className="as-help" aria-labelledby={id} onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}>{body}</aside>;
}

const HELPS: HelpText[] = [
  { id: 'keep', title: '보존 기간', what: '백업을 며칠 동안 남겨 둘지 정해요. 날이 지난 백업은 저절로 지워지고 되살릴 수 없어요.', how: ['자주 고치는 문서는 30일이면 넉넉해요.', '장부처럼 오래 볼 것은 365일로 해요.', '길수록 저장 공간을 더 써요.'], more: '보존 기간 더 알아보기' },
  { id: 'place', title: '저장할 곳', what: '백업을 둘 곳이에요. 원본과 다른 곳에 두면 기기가 고장 나도 되살릴 수 있어요.', how: ['가게 컴퓨터 하나만 쓰면 별빛 저장소를 골라요.', '인터넷이 느리면 외장 디스크가 빨라요.'], more: '저장할 곳 견주기' },
];

export function HelpPanel({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setOpen(s === 'normal' ? '' : 'keep'); setSay(''); });
  const [open, setOpen] = useState('');
  const [keep, setKeep] = useState('30');
  const [place, setPlace] = useState('별빛 저장소');
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const width = useWidth(root);
  const sheet = platform === 'mobile' || (width > 0 && width < 560);
  const help = HELPS.find((h) => h.id === (thumb && platform !== 'mobile' ? 'keep' : open));
  const link = (id: string, name: string) => <button className="wc-btn is-text as-ask" data-help={id} aria-label={`${name} 설명`} aria-expanded={open === id} onClick={() => setOpen(id)}>설명</button>;
  const close = () => { const from = open; setOpen(''); setTimeout(() => root.current?.querySelector<HTMLElement>(`[data-help="${from}"]`)?.focus()); };
  const bad = !/^\d+$/.test(keep) || +keep < 1 || +keep > 365;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }} more={{ open: '열림', wait: '도움말 불러오는 중', lost: '도움말을 못 불러옴' }}>
      <div className="wc ai co as" ref={root}>
        <AiHead title="백업 설정" />
        <div className="as-side" data-open={(help && !sheet) || undefined}>
          <div className="as-form">
            <div className="ai-field">
              <div className="as-label"><label htmlFor="as-keep">보존 기간</label>{link('keep', '보존 기간')}</div>
              <span className="co-unit"><input id="as-keep" className="wc-input" inputMode="numeric" value={keep} aria-invalid={bad || undefined} aria-describedby="as-keep-h" onChange={(e) => { setKeep(e.target.value); setSay(''); }} />일</span>
              <small id="as-keep-h" className={bad ? 'cr-warn' : ''}>{bad ? '1에서 365 사이의 수를 써 주세요' : '1~365일'}</small>
            </div>
            <div className="ai-field">
              <div className="as-label"><label htmlFor="as-place">저장할 곳</label>{link('place', '저장할 곳')}</div>
              <select id="as-place" className="ws-select" value={place} onChange={(e) => { setPlace(e.target.value); setSay(''); }}>{['별빛 저장소', '외장 디스크'].map((o) => <option key={o}>{o}</option>)}</select>
            </div>
            {!thumb && <button className="wc-btn is-filled" onClick={() => { if (bad) { setSay(''); document.getElementById('as-keep')?.focus(); } else setSay(`${place}에 ${keep}일 동안 남겨요. (예시)`); }}>저장</button>}
          </div>
          {help && !sheet && <Help help={demo.is('offline') ? { ...help, more: '인터넷에 이어지면 더 볼 수 있어요' } : help} state={demo.is('wait') ? 'wait' : demo.is('lost') ? 'lost' : undefined} onRetry={demo.back} onClose={close} onMore={() => setSay('예시라서 새 창을 열지 않았어요.')} />}
        </div>
        {help && sheet && <Help help={help} sheet state={demo.is('wait') ? 'wait' : demo.is('lost') ? 'lost' : undefined} onRetry={() => { demo.back(); setOpen(help.id); }} onClose={close} onMore={() => { close(); setSay('예시라서 새 창을 열지 않았어요.'); }} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="전에 읽은 설명은 그대로 볼 수 있어요." />}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 단축키 표시 ── */

const MAC: Record<string, [string, string]> = { Mod: ['⌘', 'Command'], Shift: ['⇧', 'Shift'], Alt: ['⌥', 'Option'], Enter: ['↩', 'Return'] };
const WIN: Record<string, [string, string]> = { Mod: ['Ctrl', 'Control'], Shift: ['Shift', 'Shift'], Alt: ['Alt', 'Alt'], Enter: ['Enter', 'Enter'] };
const isMac = (p: Platform) => p === 'macos' || (p === 'web' && /Mac|iPhone|iPad/.test(navigator.userAgent));

/** keys 는 "Mod+S" 나 차례로 누르는 "G P" 로 쓴다. Mod 는 macOS 에서 ⌘, 그 밖에서 Ctrl 이다. 보이기만 하고 듣지는 않는다. */
export function Keys({ keys, platform = 'web' }: { keys: string; platform?: Platform }) {
  const mac = isMac(platform);
  const names = mac ? MAC : WIN;
  const steps = keys.split(' ').map((s) => s.split('+'));
  return (
    <span className="as-keys">
      <span className="wc-visually-hidden">단축키 {steps.map((s) => s.map((k) => names[k]?.[1] ?? k).join(' ')).join(' 다음 ')}</span>
      <span aria-hidden="true">
        {steps.map((s, i) => <span key={i}>{i > 0 && <em>다음</em>}{s.map((k, j) => <span key={k}>{j > 0 && !mac && '+'}<kbd>{names[k]?.[0] ?? k}</kbd></span>)}</span>)}
      </span>
    </span>
  );
}
/** 화면낭독기가 버튼과 함께 읽는 단축키. */
export const aria = (keys: string, platform: Platform) => (keys.includes(' ') ? undefined : keys.replace('Mod', isMac(platform) ? 'Meta' : 'Control'));

type Cmd = { id: string; name: string; icon: IconName; keys: string; /** 지금 쓸 수 없는 까닭 */ off?: string };
const CMDS: Cmd[] = [{ id: 'save', name: '저장', icon: 'save', keys: 'Mod+S' }, { id: 'find', name: '문서 찾기', icon: 'search', keys: 'Mod+J' }, { id: 'redo', name: '다시 하기', icon: 'redo', keys: 'Mod+Shift+Z' }, { id: 'home', name: '처음 화면으로', icon: 'home', keys: 'G H' }];

export function KeybindingHint({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setFind(s === 'changed' ? 'Mod+Shift+F' : 'Mod+J'); setAsk(s === 'conflict'); setClash(s === 'conflict' ? 'Mod+S' : ''); setSay(''); });
  const [find, setFind] = useState('Mod+J');
  const [ask, setAsk] = useState(false);
  const [clash, setClash] = useState('');
  const [first, setFirst] = useState('');
  const [say, setSay] = useState('');
  const change = useRef<HTMLButtonElement>(null);
  const phone = platform === 'mobile' && !demo.is('board');
  const cmds = CMDS.map((c) => (c.id === 'find' ? { ...c, keys: find } : c.id === 'redo' ? { ...c, off: '되돌린 것이 없어요' } : c));
  const press = (e: KeyboardEvent) => {
    const base = e.code.startsWith('Key') ? e.code.slice(3) : '';
    if (!base) return '';
    return [(isMac(platform) ? e.metaKey : e.ctrlKey) && 'Mod', e.altKey && 'Alt', e.shiftKey && 'Shift', base].filter(Boolean).join('+');
  };
  const run = (c: Cmd) => setSay(c.off ? `지금은 할 수 없어요. ${c.off}.` : `${c.name}: 예시라서 하지 않았어요.`);
  const hear = (e: KeyboardEvent) => {
    if (ask || (e.target as Element).matches('input, textarea, select')) return;
    const now = press(e);
    const hit = cmds.find((c) => c.keys === now || c.keys === `${first} ${now}`);
    if (hit) { e.preventDefault(); run(hit); }
    setFirst(now);
  };
  const stop = () => { setAsk(false); setClash(''); setTimeout(() => change.current?.focus()); };
  const take = (e: KeyboardEvent) => {
    if (e.key === 'Tab') return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === 'Escape') { stop(); return; }
    const now = press(e);
    if (!now.startsWith('Mod+')) return;
    if (cmds.some((c) => c.id !== 'find' && c.keys === now)) { setClash(now); return; }
    setFind(now); setSay('문서 찾기의 단축키를 바꿨어요.'); stop();
  };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={platform === 'mobile' ? { board: '키보드를 이음' } : { changed: '내가 바꾼 단축키', conflict: '이미 쓰는 단축키' }}>
      <div className="wc ai co as" onKeyDown={phone ? undefined : hear}>
        <AiHead title="편집 메뉴" sub={phone ? '키보드를 이으면 단축키가 보여요' : undefined} />
        <ul className="as-menu" aria-label="편집 메뉴">
          {cmds.map((c) => (
            <li key={c.id}>
              <button aria-disabled={!!c.off || undefined} aria-keyshortcuts={phone || c.off ? undefined : aria(c.keys, platform)} onClick={() => run(c)}>
                <Icon name={c.icon} size={20} /><span className="ai-grow">{c.name}{c.off && <small>{c.off}</small>}</span>
                {!phone && !c.off && <Keys keys={c.keys} platform={platform} />}
              </button>
            </li>
          ))}
        </ul>
        {!thumb && !phone && platform !== 'mobile' && (ask ? (
          <div className="as-take">
            <b>문서 찾기의 새 단축키를 눌러 주세요</b>
            <button className="wc-input" autoFocus aria-describedby="as-take-h" onKeyDown={take}>{clash ? <Keys keys={clash} platform={platform} /> : '누르기를 기다리는 중'}</button>
            <small id="as-take-h" role="status" className={clash ? 'cr-warn' : ''}>{clash ? '저장에 쓰고 있는 단축키예요. 다른 것을 눌러 주세요.' : `${isMac(platform) ? '⌘' : 'Ctrl'}와 글자를 함께 눌러요. Esc를 누르면 그만둬요.`}</small>
            <button className="wc-btn is-text" onClick={stop}>그만두기</button>
          </div>
        ) : <button ref={change} className="wc-btn is-outline" onClick={() => setAsk(true)}>문서 찾기 단축키 바꾸기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── AI 확신 정도 ── */

export type Level = 'medium' | 'low' | 'unknown';
const LEVEL: Record<Level, string> = { medium: '확신 보통', low: '확신 낮음', unknown: '확신 모름' };

/** 답이 다 나온 뒤 답 바로 뒤에 붙인다. 확실하면 붙이지 않는다. 수로 쓰지 않는다. */
export function Sure({ of, level, why, checked }: { /** 무엇의 확신인지 */ of: string; level: Level; /** 확인하지 못한 것 한 문장. 댈 수 없으면 비운다 */ why?: string; /** 확인한 사람 */ checked?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (checked) return <p className="as-sure" data-done=""><Icon name="how_to_reg" size={20} /><b>{josa(checked, '이/가')} 확인했어요</b></p>;
  return (
    <div className="as-sure-box">
      <p className="as-sure"><Icon name={level === 'unknown' ? 'help' : 'info'} size={20} /><b>{LEVEL[level]}</b>{why && <button className="wc-btn is-text" aria-label={`${of} ${LEVEL[level]}, 까닭`} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>까닭 {open ? '접기' : '보기'}</button>}</p>
      {why && open && <p id={id} className="as-sure-why">{why}</p>}
    </div>
  );
}

const GUESS: Record<string, { text: string; level?: Level; why?: string; check?: string }> = {
  normal: { text: '배송이 늦은 까닭은 월요일에 창고 출고가 밀렸기 때문으로 보여요.', level: 'medium', why: '창고 기록은 봤지만 택배사 기록은 아직 확인하지 못했어요.', check: '택배사 기록 열기' },
  low: { text: '배송이 늦은 까닭은 주소를 다시 확인하느라 멈췄기 때문일 수 있어요.', level: 'low', why: '창고 기록과 택배사 기록의 날짜가 서로 달라요.', check: '두 기록 견줘 보기' },
  unknown: { text: '배송이 늦은 까닭을 기록에서 찾지 못했어요. 날씨 때문일 수 있어요.', level: 'unknown', why: '12월 21일 뒤의 기록이 없어 맞는지 알 수 없어요.', check: '창고에 물어보기' },
  sure: { text: '택배사 기록에 따르면 12월 22일에 눈으로 도로가 막혀 하루 늦었어요.' },
};

export function AiConfidence({ thumb = false }: P = {}) {
  const demo = useDemoState(() => { setWho(''); setSay(''); });
  const [who, setWho] = useState('');
  const [say, setSay] = useState('');
  const later = useLater();
  const g = GUESS[demo.state] ?? GUESS.normal;
  const wait = demo.is('wait');
  const done = who || (demo.is('checked') ? '이하늘' : '');
  const again = () => { demo.set('wait'); later(1200, demo.back); };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ low: '확신 낮음', unknown: '확신 모름', sure: '확실함 (붙이지 않음)', checked: '사람이 확인함', wait: '답을 쓰는 중' }}>
      <div className="wc ai co as">
        <AiHead title="주문 2024번이 늦은 까닭" />
        <div className="ai-answer" aria-live="polite" aria-busy={wait}>
          <span className="ai-mark"><Icon name="wand_stars" size={16} />AI가 씀</span>
          <p>{wait ? '기록을 읽고 있어요.' : g.text}</p>
          {!wait && g.level && <Sure key={demo.state} of="늦은 까닭" level={g.level} why={g.why} checked={done || undefined} />}
        </div>
        {!thumb && !wait && !done && <div className="wc-row">{g.check && <button className="wc-btn is-outline" onClick={() => setSay(`예시라서 “${g.check}” 화면을 열지 않았어요.`)}>{g.check}</button>}{g.level && <button className="wc-btn is-tonal" onClick={() => { setWho('내'); setSay('확인한 것으로 남겼어요. (예시)'); }}>맞는지 확인했어요</button>}{demo.is('unknown') && <button className="wc-btn is-text" onClick={again}>다시 알아보기</button>}</div>}
        {!thumb && who && <button className="wc-btn is-text" onClick={() => { setWho(''); setSay('확인을 거뒀어요.'); }}>확인 거두기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

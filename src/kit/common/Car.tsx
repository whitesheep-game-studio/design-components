import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';

/*
 * 자동차·충전·주차 8종.
 * 차·충전소·요금·길은 모두 지어낸 예시다. 실제로 돈을 내거나 차를 움직이지 않는다.
 * 자료는 props 로 바꿔 넣을 수 있고, 넣지 않으면 아래 예시가 보인다.
 */
type P = { thumb?: boolean };

const span = (m: number) => `${m >= 60 ? `${Math.floor(m / 60)}시간` : ''}${m >= 60 && m % 60 ? ' ' : ''}${m % 60 || m < 60 ? `${m % 60}분` : ''}`;
const km = (n: number) => `${n.toLocaleString('ko-KR')}km`;

/* ── 충전소 찾기 ── */

export type Charger = { id: string; name: string; far: string; min: number; plug: string; kw: number; free: number; all: number; price: number; seen: string; note: string; broken?: boolean };
const CHARGERS: Charger[] = [
  { id: 'a', name: '은하 공영주차장', far: '차로 4분', min: 4, plug: '콤보', kw: 100, free: 2, all: 4, price: 340, seen: '1분 전', note: '충전하는 동안 주차가 무료예요' },
  { id: 'b', name: '달빛 마트 지하 2층', far: '차로 6분', min: 6, plug: '콤보', kw: 200, free: 0, all: 2, price: 390, seen: '3분 전', note: '가장 빨리 비는 자리는 12분쯤 뒤예요' },
  { id: 'c', name: '새벽 도서관', far: '차로 7분', min: 7, plug: '완속', kw: 7, free: 3, all: 3, price: 290, seen: '20분 전', note: '밤 10시에 문을 닫아요' },
  { id: 'd', name: '구름 휴게소', far: '차로 15분', min: 15, plug: '콤보', kw: 200, free: 0, all: 2, price: 370, seen: '어제', note: '둘 다 고장이에요. 고치는 날은 아직 몰라요', broken: true },
];

/** 내 차에 맞는 것을 먼저 거른다. 빈자리 수에는 확인한 때를 붙인다. */
export function ChargerFinder({ thumb = false, chargers = CHARGERS, myPlug = '콤보', onGuide }: P & { chargers?: Charger[]; myPlug?: string; onGuide?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState(true);
  const [free, setFree] = useState(false);
  const [by, setBy] = useState('가까운 순');
  const [bell, setBell] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const pass = (m: boolean, f: boolean) => chargers.filter((c) => (!m || c.plug === myPlug) && (!f || (c.free > 0 && !c.broken)));
  const list = (demo.is('none') ? [] : pass(mine, free)).sort((x, y) => Number(!!x.broken) - Number(!!y.broken) || (by === '싼 순' ? x.price - y.price : by === '빠른 순' ? y.kw - x.kw : x.min - y.min));
  const set = (m: boolean, f: boolean) => { setMine(m); setFree(f); setSay(`${pass(m, f).length}곳이 있어요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="충전소" title="가까운 충전소" />, empty: <Message heading="가까운 충전소" icon="search_off" title="10km 안에 충전소가 없어요" text="남은 거리는 132km예요. 가장 가까운 곳은 14km 떨어진 구름 휴게소예요." action="더 멀리 찾기" onAction={demo.back} />, offline: null, error: <LoadError what="충전소를" heading="가까운 충전소" retry={demo.back} /> }} more={{ none: '맞는 곳 없음' }}>
      <div className="wc ai">
        <AiHead title="가까운 충전소" sub={`내 차는 ${myPlug} 플러그 · 132km 더 갈 수 있어요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 1시 50분에 받은 목록이에요. 빈자리는 달라졌을 수 있어요." />}
        {!thumb && <><div className="ai-ways" role="group" aria-label="거르기"><button className="ai-chip" aria-pressed={mine} onClick={() => set(!mine, free)}>{mine && <Icon name="check" size={18} />}내 차에 맞는 것만</button><button className="ai-chip" aria-pressed={free} onClick={() => set(mine, !free)}>{free && <Icon name="check" size={18} />}지금 빈 곳만</button></div>
          <div className="ai-field ci-short"><label htmlFor={id}>늘어놓기</label><select id={id} className="ws-select" value={by} onChange={(e) => setBy(e.target.value)}>{['가까운 순', '싼 순', '빠른 순'].map((o) => <option key={o}>{o}</option>)}</select></div></>}
        {list.length === 0 ? <Message icon="search_off" title="맞는 충전소가 없어요" text="거르기를 하나 풀면 더 볼 수 있어요." action="모두 보기" onAction={() => { demo.back(); set(false, false); }} /> : <ul className="tw-cards">{list.slice(0, thumb ? 2 : undefined).map((c) => <li key={c.id}><article className="ai-answer" aria-labelledby={`${id}${c.id}`}>
          <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${c.id}`} className="cr-name">{c.name}</h4><small>{c.far} · {c.plug} {c.kw}kW</small></div><Mark state={c.broken ? 'bad' : c.free ? 'ok' : 'warn'} icon={c.broken ? 'block' : c.free ? 'check' : 'hourglass_empty'}>{c.broken ? '고장' : c.free ? `${c.free}자리 비었어요` : '모두 쓰는 중'}</Mark></div>
          <p>{c.note}<small>{c.all}자리 가운데 {c.free}자리 · {c.seen} 확인 · 1kWh에 {won(c.price)}</small></p>
          {!thumb && !c.broken && <div className="wc-row"><button className="wc-btn is-outline" aria-label={`${c.name}까지 길 안내`} onClick={() => { setSay(`${c.name}까지 길 안내를 열어요. (예시)`); onGuide?.(c.id); }}><Icon name="directions" size={18} />길 안내</button>{c.free === 0 && <button className="wc-btn is-text" aria-label={`${c.name} ${bell.includes(c.id) ? '비면 알려요, 끄기' : '비면 알림'}`} onClick={() => { const has = bell.includes(c.id); setBell(has ? bell.filter((x) => x !== c.id) : [...bell, c.id]); setSay(has ? `${c.name} 알림을 껐어요.` : `${c.name}에 자리가 비면 알려요. 자리를 맡아 두지는 않아요.`); }}>{bell.includes(c.id) && <Icon name="check" size={18} />}{bell.includes(c.id) ? '비면 알려요' : '비면 알림'}</button>}</div>}
        </article></li>)}</ul>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 충전하는 동안 ── */

/** 목표까지 남은 시간을 가장 크게 쓴다. 80%부터 느려지는 것을 미리 알린다. */
export function ChargeSession({ thumb = false, from = 42, price = 340, battery = 70, place = '은하 공영주차장 · 2번 충전기', kw = 70, moveBy = '오후 2시 40분', onStop }: P & { place?: string; /** 80% 전까지의 빠르기(kW) */ kw?: number; /** 이때부터 자리를 비우지 않으면 돈이 붙는다. */ moveBy?: string; from?: number; price?: number; /** 배터리 크기(kWh) */ battery?: number; onStop?: (pct: number) => void } = {}) {
  const demo = useDemoState();
  const [pct, setPct] = useState(thumb ? 61 : from);
  const [goal, setGoal] = useState(80);
  const [at, setAt] = useState<'plug' | 'go' | 'done' | 'end'>(thumb ? 'go' : 'plug');
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const paused = demo.is('failed');
  const cut = demo.is('offline');
  const focus = () => setTimeout(() => title.current?.focus());
  useTick(!thumb && at === 'go' && !paused && !cut, 1500, () => { const n = Math.min(goal, pct + (pct < 80 ? 2 : 1)); setPct(n); if (n >= goal) { setAt('done'); setAsk(false); setSay(`${goal}%까지 채웠어요. 10분 안에 차를 옮겨 주세요.`); } });
  const slow = (a: number, b: number) => Math.max(0, Math.min(b, 80) - a) * 0.6 + Math.max(0, b - Math.max(a, 80)) * 1.8;
  const mins = Math.max(1, Math.round(slow(pct, goal)));
  const kwh = ((pct - from) / 100) * battery;
  const cost = Math.round((kwh * price) / 10) * 10;
  const begin = () => { setAt('go'); setSay('충전을 시작했어요.'); focus(); };
  const stop = () => { setAsk(false); setAt('end'); setSay('충전을 멈췄어요.'); onStop?.(pct); focus(); };
  const head = at === 'plug' ? '충전선을 꽂아 주세요' : at === 'go' ? (paused ? '충전이 멈췄어요' : (cut ? '충전기 화면을 봐 주세요' : `${goal}%까지 ${span(mins)}쯤 남았어요`)) : at === 'done' ? `${goal}%까지 채웠어요` : '충전을 마쳤어요';
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">{place} · 1kWh에 {won(price)}</p><h3 ref={title} tabIndex={-1} className={at === 'go' && !paused && !cut ? 'ci-left' : undefined}>{head}</h3></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text={at === 'go' ? `충전은 그대로 되고 있어요. 아래는 끊기기 전에 받은 값이에요. 멈추려면 충전기에서 눌러 주세요.` : at === 'plug' ? '여기에서는 시작할 수 없어요. 충전기 화면에서 시작해 주세요.' : '낼 돈은 이어지면 다시 확인해요.'} />}
        {paused && at === 'plug' && <Notice title="충전을 시작하지 못했어요" text="충전선이 끝까지 꽂혔는지 봐 주세요. 돈은 나가지 않았어요." action="다시 해 보기" onAction={() => { demo.back(); begin(); }} />}
        {paused && at === 'go' && <Notice title="충전기가 스스로 멈췄어요" text={`${pct}%까지 채웠어요. 충전선을 뽑았다가 다시 꽂아 주세요. 채운 만큼만 돈을 내요.`} action="다시 시작" onAction={() => { demo.back(); setSay('다시 충전해요.'); }} />}
        <section className="ai-answer"><p className="cr-big">배터리 {pct}%</p><div className="ai-meter cr-meter" role="progressbar" aria-label="배터리" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-valuetext={`${pct}%, 목표 ${goal}%`}><i style={{ width: `${pct}%` }} /></div><div className="cr-ends" aria-hidden="true"><span>처음 {from}%</span><span>목표 {goal}%</span></div>
          <dl className="ai-facts"><dt>지금까지</dt><dd>{kwh.toFixed(1)}kWh · {won(cost)}</dd><dt>빠르기</dt><dd>{at === 'go' && !paused && !cut ? (pct < 80 ? `${kw}kW` : '23kW · 80%부터는 배터리를 지키려고 느려져요') : cut && at === 'go' ? '알 수 없어요' : '쉬는 중'}</dd></dl></section>
        {!thumb && (at === 'plug' || at === 'go') && <fieldset className="tw-tags ai-ways"><legend>어디까지 채울까요?</legend>{[80, 90, 100].map((g) => <label key={g} className="ai-chip" data-on={goal === g || undefined}><input type="radio" name={id} checked={goal === g} disabled={g <= pct || cut} onChange={() => { setGoal(g); setSay(`${g}%까지 채워요. ${span(Math.round(slow(pct, g)))}쯤 걸려요.`); }} />{g}% · {span(Math.max(1, Math.round(slow(pct, g))))}</label>)}</fieldset>}
        {!thumb && <>{at === 'plug' && <button className="wc-btn is-filled" disabled={cut} onClick={begin}>꽂았어요, 시작하기</button>}
          {at === 'go' && (ask && !cut ? <div className="ai-box"><p><b>{pct}%에서 멈출까요?</b><small>지금까지 {won(cost)}을 내요. 다시 시작하려면 처음부터 줄을 서야 할 수 있어요.</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={stop}>충전 멈추기</button><button className="wc-btn is-text" onClick={() => setAsk(false)}>계속 충전</button></div></div> : <button className="wc-btn is-outline" disabled={cut} onClick={() => setAsk(true)}>멈추기</button>)}
          {at === 'done' && <section className="ai-box cr-alert"><h4>10분 안에 차를 옮겨 주세요</h4><p>{moveBy}부터는 1분에 100원씩 더 붙어요. 다음 사람이 기다리고 있어요.</p><button className="wc-btn is-filled" onClick={stop}>충전선을 뽑았어요</button></section>}
          {at === 'end' && <section className="ai-box"><h4>낼 돈</h4><p className="cr-big">{won(cost)}</p><p className="wc-muted">{from}%에서 {pct}%까지 {kwh.toFixed(1)}kWh · 등록한 카드로 내요 (예시)</p><button className="wc-btn is-text" onClick={() => { setPct(from); setGoal(80); setAt('plug'); setSay(''); focus(); }}>처음부터 보기</button></section>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 주차 자리 ── */

type SpotKind = 'plain' | 'ev' | 'access' | 'wide';
export type Spot = { id: string; kind: SpotKind; taken: boolean };
const KIND: Record<SpotKind, [string, IconName | undefined]> = { plain: ['보통 자리', undefined], ev: ['충전 자리', 'bolt'], access: ['장애인 자리', 'accessible'], wide: ['넓은 자리', 'arrow_range'] };
const FLOORS: Record<string, Spot[]> = Object.fromEntries((['지하 1층', '지하 2층', '지하 3층'] as const).map((f, n) => [f, ['가', '나'].flatMap((row, r) => Array.from({ length: 6 }, (_, i): Spot => ({ id: `${row}-${i + 1}`, kind: r === 0 && i < 2 ? 'access' : r === 0 && i < 4 ? 'ev' : i === 5 ? 'wide' : 'plain', taken: n === 0 ? !(r === 0 && i === 1) : n === 1 ? (i * 5 + r * 3) % 4 !== 1 : (i + r) % 3 === 0 }))) ])) as Record<string, Spot[]>;

/** 층마다 빈자리 수를 먼저 쓴다. 세운 자리를 저장하면 나중에 길을 알려 준다. */
export function ParkingMap({ thumb = false, floors = FLOORS, onSave }: P & { floors?: Record<string, Spot[]>; onSave?: (floor: string, spot: string) => void } = {}) {
  const demo = useDemoState();
  const names = Object.keys(floors);
  /** 누구나 세울 수 있는 자리만 센다. 충전 자리와 장애인 자리는 따로 쓴다. */
  const open = (f: string) => floors[f].filter((s) => !s.taken && s.kind !== 'access' && s.kind !== 'ev').length;
  const evs = (f: string) => floors[f].filter((s) => !s.taken && s.kind === 'ev').length;
  const [floor, setFloor] = useState(names.find((f) => open(f) > 0) ?? names[0]);
  const [pick, setPick] = useState('');
  const [mine, setMine] = useState<{ floor: string; id: string } | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const rows = [...new Set(floors[floor].map((s) => s.id.split('-')[0]))];
  const spot = floors[floor].find((s) => s.id === pick);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="주차 자리" shape="tiles" title="달빛 마트 주차장" />, offline: null, error: <LoadError what="주차 자리를" heading="달빛 마트 주차장" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="달빛 마트 주차장" sub={demo.is('offline') ? '오후 1시 50분의 자리예요' : '방금 확인했어요'} />
        {demo.is('offline') && <Notice kind="offline" title="지하라서 인터넷이 끊겼어요" text="저장한 내 차 자리는 계속 볼 수 있어요. 빈자리는 달라졌을 수 있어요." />}
        {mine ? <section className="ai-answer"><h3 ref={title} tabIndex={-1}>내 차는 {mine.floor} {mine.id}에 있어요</h3><p>오후 2시에 세웠어요<small>가까운 엘리베이터는 {mine.id.startsWith('가') ? '1번' : '2번'}이에요</small></p>{!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay(`${mine.floor} ${mine.id}까지 걸어가는 길을 열어요. (예시)`)}><Icon name="directions_walk" size={18} />내 차로 가기</button><button className="wc-btn is-text" onClick={() => { setMine(null); setPick(''); setSay('자리를 지웠어요.'); }}>자리 지우기</button></div>}</section> : <>
          <div className="ai-ways" role="group" aria-label="층 고르기">{names.map((f) => <button key={f} className="ai-chip" aria-pressed={floor === f} onClick={() => { setFloor(f); setPick(''); setSay(''); }}>{f} · {open(f) ? `${open(f)}자리` : '꽉 참'}{evs(f) > 0 && `, 충전 자리 ${evs(f)}`}{floors[f].some((s) => !s.taken && s.kind === 'access') && ', 장애인 자리 있음'}</button>)}</div>
          <fieldset className="ci-lot"><legend className="wc-visually-hidden">{floor} 자리</legend>{rows.map((r) => <div key={r} className="ci-lot-row"><b aria-hidden="true">{r}</b>{floors[floor].filter((s) => s.id.startsWith(`${r}-`)).map((s) => { const [word, icon] = KIND[s.kind]; return <label key={s.id} data-on={pick === s.id || undefined} data-off={s.taken || undefined} data-kind={s.kind}><input type="radio" className="wc-visually-hidden" name={`${id}s`} disabled={s.taken} checked={pick === s.id} aria-label={`${s.id}, ${word}${s.taken ? ', 차 있음' : ', 비었음'}`} onChange={() => { setPick(s.id); setSay(''); }} />{s.taken ? <Icon name="directions_car" size={22} /> : icon ? <Icon name={icon} size={22} /> : <span className="ci-free" />}<span aria-hidden="true">{s.id.split('-')[1]}</span></label>; })}</div>)}</fieldset>
          <ul className="ci-key" aria-label="그림 뜻"><li><Icon name="directions_car" size={18} />차 있음</li><li><Icon name="bolt" size={18} />충전</li><li><Icon name="accessible" size={18} />장애인</li><li><Icon name="arrow_range" size={18} />넓음</li></ul>
          {!thumb && spot && <section className="ai-box"><p><b>{floor} {spot.id} · {KIND[spot.kind][0]}</b><small>{spot.kind === 'ev' ? '충전하는 차만 세울 수 있어요' : spot.kind === 'access' ? '장애인 주차 표지가 있는 차만 세울 수 있어요' : '누구나 세울 수 있어요. 자리를 맡아 두지는 않아요'}</small></p><button className="wc-btn is-filled" onClick={() => { setMine({ floor, id: spot.id }); onSave?.(floor, spot.id); setSay(''); setTimeout(() => title.current?.focus()); }}>여기에 세웠어요</button></section>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 주차 요금 ── */

export type ParkRule = { free: number; base: number; per: number; step: number; max: number };
const RULE: ParkRule = { free: 30, base: 0, per: 1000, step: 10, max: 20000 };
/** 무료 시간을 뺀 뒤 step 분마다 per 원. 하루 max 원까지. */
export const parkFee = (min: number, r: ParkRule = RULE) => Math.min(r.max, r.base + Math.ceil(Math.max(0, min - r.free) / r.step) * r.per);
const CUTS = [{ id: 'mart', name: '달빛 마트 영수증', note: '3만 원 넘게 사서 1시간', min: 60 }, { id: 'cine', name: '영화표', note: '오늘 본 영화 2시간', min: 120 }];

/** 0시부터 센 분을 때로 쓴다. now 와 날이 다르면 어제·내일을 붙인다. */
const clock = (t: number, now = t) => { const d = Math.floor(t / 1440) - Math.floor(now / 1440); const h = Math.floor(t / 60) % 24; const day = d === 0 ? '' : d === 1 ? '내일 ' : d === -1 ? '어제 ' : d > 0 ? `${d}일 뒤 ` : `${-d}일 전 `; return `${day}${h < 12 ? '오전' : '오후'} ${h === 0 ? 0 : h % 12 || 12}시${t % 60 ? ` ${t % 60}분` : ''}`; };

/** 요금이 어떻게 나왔는지 한 줄씩 쓴다. 낸 뒤 언제까지 나가야 하는지 크게 쓴다. */
export function ParkingPay({ thumb = false, parked = 95, rule = RULE, came = 14 * 60, place = '달빛 마트', car = '12가 34*8', onPay }: P & { /** 들어온 때. 0시부터 센 분 */ came?: number; place?: string; car?: string; /** 세운 시간(분) */ parked?: number; rule?: ParkRule; onPay?: (won: number) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [cut, setCut] = useState('');
  const [min, setMin] = useState(parked);
  const [at, setAt] = useState<'see' | 'busy' | 'paid'>('see');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const c = CUTS.find((x) => x.id === cut);
  const whole = parkFee(min, rule);
  const fee = parkFee(Math.max(0, min - (c?.min ?? 0)), rule);
  /** 할인까지 빼고 다음에 오를 때까지 남은 분. 딱 떨어지면 0. */
  const used = min - (c?.min ?? 0) - rule.free;
  const toNext = used <= 0 ? -used : (rule.step - (used % rule.step)) % rule.step;
  const busy = at === 'busy';
  /** 실제로 낸 돈과 나가야 하는 때. 뒤에 고른 것이 바뀌어도 그대로 둔다. */
  const [paid, setPaid] = useState({ fee: 0, out: 0 });
  const pay = () => { setAt('busy'); later(900, () => { setAt('paid'); setPaid({ fee, out: came + min + 20 }); setSay(fee ? `${won(fee)}을 냈어요. (예시)` : '낼 돈이 없어요.'); onPay?.(fee); setTimeout(() => title.current?.focus()); }); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="주차 요금" shape="tiles" title="주차 요금" />, error: <LoadError what="주차 요금을" heading="주차 요금" retry={demo.back} />, failed: null, offline: null }}>
      <div className="wc ai">
        {at === 'paid' ? <section className="ai-box"><h3 ref={title} tabIndex={-1}>{clock(paid.out, paid.out - 20)}까지 나가 주세요</h3><p>{paid.fee ? `${won(paid.fee)}을 냈어요.` : '낼 돈이 없었어요.'} 20분이 지나면 요금이 다시 붙어요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('영수증을 열어요. (예시)')}><Icon name="receipt" size={18} />영수증</button><button className="wc-btn is-text" onClick={() => { setAt('see'); setCut(''); setMin(parked); setSay(''); }}>처음부터 보기</button></div></section> : <>
          <AiHead title="주차 요금" sub={`${place} · ${car} · ${clock(came, came + min)}에 들어왔어요`} />
          {demo.is('failed') && <Notice title="돈을 내지 못했어요" text="카드에서 돈이 나가지 않았어요. 다른 카드로 내거나 나가는 곳에서 낼 수 있어요." action="다시 내기" onAction={() => { demo.back(); pay(); }} />}
          {demo.is('offline') && <Notice kind="offline" title="지하라서 인터넷이 끊겼어요" text="요금은 이 기기에서 어림했어요. 나가는 곳의 기계에서도 낼 수 있어요." />}
          <section className="ai-answer"><p className="cr-big">{span(min)} 세웠어요</p><dl className="sv-sum"><div><dt>처음 {span(rule.free)}</dt><dd>무료</dd></div><div><dt>그 뒤 {rule.step}분마다 {won(rule.per)}<small> · {span(Math.max(0, min - rule.free))}</small></dt><dd>{won(whole)}</dd></div>{c && <div data-cut><dt>{c.name} {span(c.min)}</dt><dd>-{won(whole - fee)}</dd></div>}<div data-total><dt>낼 돈</dt><dd>{won(fee)}</dd></div></dl><p className="wc-muted">{fee >= rule.max ? `하루에 ${won(rule.max)}까지만 받아요.` : `${toNext ? `${span(toNext)} 뒤에` : '곧'} ${won(rule.per)}이 더 붙어요. 하루에 ${won(rule.max)}까지만 받아요.`}</p></section>
          {!thumb && <><fieldset className="sv-picks" disabled={busy}><legend>할인 하나 고르기</legend><Pick name={id} on={!cut} onPick={() => setCut('')} title="할인 없음" />{CUTS.map((x) => <Pick key={x.id} name={id} on={cut === x.id} onPick={() => setCut(x.id)} title={x.name} note={x.note} end={`-${won(whole - parkFee(Math.max(0, min - x.min), rule))}`} />)}</fieldset>
            <div className="wc-row"><button className="wc-btn is-filled" disabled={busy || demo.is('offline')} onClick={pay}>{busy ? '내는 중' : fee ? `${won(fee)} 내기` : '무료로 나가기'}</button><button className="wc-btn is-text" disabled={busy} onClick={() => { setMin(min + 30); setSay('30분이 더 지났다고 쳤어요.'); }}>30분 더 지났다고 치기 (예시)</button></div></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내 차 상태 ── */

const TIRES = [{ id: 'fl', name: '왼쪽 앞', bar: 36 }, { id: 'fr', name: '오른쪽 앞', bar: 35 }, { id: 'rl', name: '왼쪽 뒤', bar: 28 }, { id: 'rr', name: '오른쪽 뒤', bar: 36 }];

/** 손볼 것을 맨 위에 둔다. 값마다 언제 받은 것인지 쓴다. */
export function CarStatus({ thumb = false, range = 132, charge = 42, tires = TIRES, low = 32, onLock }: P & { range?: number; charge?: number; tires?: { id: string; name: string; bar: number }[]; /** 이보다 낮으면 알린다(psi) */ low?: number; onLock?: (locked: boolean) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [lock, setLock] = useState(false);
  const [win, setWin] = useState(true);
  const [busy, setBusy] = useState('');
  const [say, setSay] = useState('');
  const cut = demo.is('offline');
  const [full, setFull] = useState(false);
  const now = tires.map((t) => (full && t.bar < low ? { ...t, bar: low + 4 } : t));
  const soft = now.filter((t) => t.bar < low);
  const send = (what: string, done: () => void, word: string) => { setBusy(what); setSay('차에 보내고 있어요.'); later(1000, () => { setBusy(''); done(); setSay(word); }); };
  const todo = [win && '창문 하나가 열려 있어요', !lock && '문이 잠기지 않았어요', ...soft.map((t) => `${t.name} 타이어 바람이 모자라요`)].filter(Boolean) as string[];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="차 상태" title="하늘의 차" />, offline: null, error: <LoadError what="차 상태를" heading="하늘의 차" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="하늘의 차" sub={cut ? '오후 1시 12분에 받은 값이에요' : '1분 전에 받은 값이에요 · 달빛 마트 지하 2층'} />
        {cut && <Notice kind="offline" title="차와 연결되지 않아요" text="지하에 있으면 이어지지 않을 수 있어요. 차 열쇠로는 열고 잠글 수 있어요." />}
        <section className="ai-answer"><p className="op-value"><strong>{range}</strong>km 더 갈 수 있어요</p><div className="ai-meter" role="meter" aria-label="배터리" aria-valuemin={0} aria-valuemax={100} aria-valuenow={charge}><i style={{ width: `${charge}%` }} /></div><p className="wc-muted">배터리 {charge}% · 추운 날이라 평소보다 15%쯤 짧아요</p></section>
        <section className={`ai-box${todo.length ? ' cr-alert' : ''}`}><h4>{todo.length ? `손볼 것 ${todo.length}가지` : '손볼 것이 없어요'}</h4>{todo.length > 0 && <ul className="tw-rules">{todo.map((t) => <li key={t}>{t}</li>)}</ul>}
          {!thumb && <div className="wc-row">{!lock && <button className="wc-btn is-filled" disabled={cut || !!busy} onClick={() => send('lock', () => { setLock(true); onLock?.(true); }, '문을 잠갔어요. (예시)')}><Icon name="lock" size={18} />{busy === 'lock' ? '잠그는 중' : '문 잠그기'}</button>}{win && <button className="wc-btn is-outline" disabled={cut || !!busy} onClick={() => send('win', () => setWin(false), '창문을 닫았어요. (예시)')}>{busy === 'win' ? '닫는 중' : '창문 닫기'}</button>}{lock && <button className="wc-btn is-outline" disabled={cut || !!busy} onClick={() => send('open', () => { setLock(false); onLock?.(false); }, '문을 열었어요. 1분 안에 타지 않으면 다시 잠가요. (예시)')}><Icon name="lock_open" size={18} />{busy === 'open' ? '여는 중' : '문 열기'}</button>}</div>}</section>
        {!thumb && <section><h4>타이어 바람</h4><ul className="ci-tires">{now.map((t) => { const bad = t.bar < low; return <li key={t.id} data-bad={bad || undefined}><small>{t.name}</small><b>{t.bar}psi</b><Mark state={bad ? 'warn' : 'ok'} icon={bad ? 'priority_high' : 'check'}>{bad ? `${low - t.bar} 모자라요` : '알맞아요'}</Mark></li>; })}</ul>{soft.length > 0 && <p className="wc-muted tw-gap">{low}psi보다 낮으면 알려요. 가까운 주유소나 정비소에서 넣을 수 있어요.</p>}{(soft.length > 0 || full) && <button className="wc-btn is-text" onClick={() => { setFull(!full); setSay(full ? '' : '타이어 바람이 모두 알맞아요.'); }}>{full ? '바람이 빠졌다고 치기 (예시)' : '바람을 넣었다고 치기 (예시)'}</button>}</section>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 충전 넣은 길 ── */

export type ChargeStop = { id: string; name: string; at: number; min: number; add: number };
const TRIP = { from: '은하동', to: '바다마을', km: 312, start: 64, full: 340, drive: 230 };
const STOPS: ChargeStop[] = [{ id: 's1', name: '구름 휴게소', at: 118, min: 18, add: 45 }, { id: 's2', name: '별빛 쉼터', at: 176, min: 25, add: 55 }, { id: 's3', name: '노을 휴게소', at: 241, min: 15, add: 35 }];

/** 닿을 때 배터리가 얼마 남는지 자리마다 쓴다. 모자라면 떠나기 전에 알린다. */
export function ChargePlan({ thumb = false, trip = TRIP, stops = STOPS }: P & { trip?: { from: string; to: string; km: number; start: number; full: number; drive: number }; stops?: ChargeStop[] } = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState<string[]>(stops.slice(0, 1).map((s) => s.id));
  const [cold, setCold] = useState(false);
  const [keep, setKeep] = useState(15);
  const [say, setSay] = useState('');
  const id = useId();
  const reach = trip.full * (cold ? 0.8 : 1);
  let pct = trip.start; let was = 0; let low = '';
  const legs = [...stops.filter((s) => on.includes(s.id)), { id: 'end', name: trip.to, at: trip.km, min: 0, add: 0 }].map((s) => {
    const come = Math.round(pct - ((s.at - was) / reach) * 100);
    if (come < keep && !low) low = s.name;
    const go = Math.min(100, Math.max(0, come) + s.add);
    was = s.at; pct = go;
    return { ...s, come, go };
  });
  const rest = legs.reduce((n, l) => n + l.min, 0);
  /** 배터리가 떨어지는 첫 자리. 조금 남는 자리(low)와 다를 수 있다. */
  const dead = legs.find((l) => l.come <= 0)?.name;
  const flip = (s: ChargeStop) => { const has = on.includes(s.id); setOn(has ? on.filter((x) => x !== s.id) : [...on, s.id]); setSay(`${josa(s.name, '을/를')} ${has ? '뺐어요' : '넣었어요'}.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="길" title={`${trip.to} 가는 길`} />, offline: null, error: <LoadError what="길을" heading={`${trip.to} 가는 길`} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${trip.to} 가는 길`} sub={`${km(trip.km)} · 달리기 ${span(trip.drive)}, 충전 ${span(rest)}`}><Mark state={dead ? 'bad' : low ? 'warn' : 'ok'} icon={dead || low ? 'priority_high' : 'check'}>{dead ? '닿을 수 없어요' : low ? '빠듯해요' : '넉넉해요'}</Mark></AiHead>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="저장해 둔 길이에요. 충전소에 자리가 있는지는 알 수 없어요." />}
        {low && <p className="ai-warn" role="alert"><Icon name="warning" size={18} />{dead ? `${dead}에 닿기 전에 배터리가 떨어져요. 그 앞에 충전을 넣어 주세요.` : `${low}에 닿을 때 정해 둔 ${keep}%보다 적게 남아요.`}</p>}
        <ol className="ai-steps sv-route ci-route"><li data-state="done"><i><Icon name="my_location" size={18} /></i><span className="ai-grow"><b>{trip.from}에서 떠나기</b><small>배터리 {trip.start}%</small></span></li>{legs.map((l) => <li key={l.id} data-state={l.come < keep ? 'ask' : 'next'}><i><Icon name={l.id === 'end' ? 'flag' : 'bolt'} size={18} /></i><span className="ai-grow"><b>{l.name}</b><small>{km(l.at)} 지점 · {l.come > 0 ? `${l.come}% 남기고 닿아요` : '닿기 전에 떨어져요'}{l.min > 0 && ` · ${span(l.min)} 충전해서 ${l.go}%`}</small></span></li>)}</ol>
        {!thumb && <><section><h4>쉬면서 충전할 곳</h4><ul className="tw-checks">{stops.map((s) => <li key={s.id}><label><input type="checkbox" checked={on.includes(s.id)} onChange={() => flip(s)} /><span className="ai-grow"><b>{s.name}</b><small>{km(s.at)} 지점 · {span(s.min)}에 {s.add}%쯤 채워요</small></span></label></li>)}</ul></section>
          <div className="cr-dial"><div className="tw-top"><label htmlFor={id} className="ai-grow">언제나 이만큼은 남기기</label><output htmlFor={id}>{keep}%</output></div><input id={id} type="range" className="cr-range" min={5} max={30} step={5} value={keep} aria-valuetext={`${keep}%`} onChange={(e) => setKeep(Number(e.target.value))} /></div>
          <label className="wc-row st-switch"><input type="checkbox" checked={cold} onChange={(e) => setCold(e.target.checked)} />추운 날이라 20% 덜 간다고 보기</label></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 차 돌보기 ── */

export type CareItem = { id: string; name: string; why: string; every: number; months: number; doneAt: number; ago: number; icon: IconName };
const CARE: CareItem[] = [
  { id: 'tire', name: '타이어 자리 바꾸기', why: '고르게 닳게 해요', every: 10000, months: 12, doneAt: 21400, ago: 8, icon: 'sync' },
  { id: 'air', name: '실내 공기 거르개', why: '차 안 냄새와 먼지를 막아요', every: 15000, months: 12, doneAt: 18600, ago: 13, icon: 'air' },
  { id: 'brake', name: '브레이크 물', why: '잘 멈추게 해요', every: 40000, months: 24, doneAt: 12000, ago: 14, icon: 'build' },
];

/** 거리와 달 가운데 먼저 오는 것을 쓴다. 겁주지 않고 까닭을 쓴다. */
export function CarCare({ thumb = false, now = 31200, items = CARE, onDone }: P & { /** 지금까지 달린 거리(km) */ now?: number; items?: CareItem[]; onDone?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(items);
  const [last, setLast] = useState<CareItem | null>(null);
  const [say, setSay] = useState('');
  const due = (c: CareItem) => ({ km: c.doneAt + c.every - now, mon: c.months - c.ago });
  /** 한 달에 1,000km쯤 달린다고 보고 먼저 오는 쪽을 고른다. */
  const soon = (c: CareItem) => Math.min(due(c).km / 1000, due(c).mon);
  const sorted = [...list].sort((a, b) => soon(a) - soon(b));
  const word = (c: CareItem) => { const d = due(c); const byKm = d.km / 1000 <= d.mon; return soon(c) <= 0 ? (byKm ? `${km(-d.km)} 지났어요` : d.mon === 0 ? '이번 달이에요' : `${-d.mon}달 지났어요`) : byKm ? `${km(d.km)} 더 달리면` : `${d.mon}달 뒤`; };
  const tone = (c: CareItem): ['warn' | undefined | 'ok', IconName] => (soon(c) <= 0 ? ['warn', 'priority_high'] : soon(c) <= 2 ? [undefined, 'schedule'] : ['ok', 'check']);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="돌볼 것" title="차 돌보기" />, empty: <Message heading="차 돌보기" icon="build" title="아직 적은 것이 없어요" text="지금까지 달린 거리를 넣으면 돌볼 때를 알려 드려요." action="달린 거리 넣기" onAction={demo.back} />, error: <LoadError what="돌볼 것을" heading="차 돌보기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="차 돌보기" sub={`지금까지 ${km(now)} 달렸어요 · 설명서에 적힌 때를 따라요`} />
        <ul className="tw-cards">{sorted.slice(0, thumb ? 2 : undefined).map((c) => { const [state, icon] = tone(c); return <li key={c.id}><article className="ai-answer">
          <div className="tw-top ci-care"><Icon name={c.icon} size={24} /><div className="ai-grow"><h4 className="cr-name">{c.name}</h4><small>{c.why}</small></div><Mark state={state} icon={icon}>{word(c)}</Mark></div>
          <p className="wc-muted">{km(c.every)}나 {c.months}달 가운데 먼저 오는 때 · 지난번 {km(c.doneAt)}{c.ago ? `, ${c.ago}달 전` : ', 오늘'}</p>
          {!thumb && soon(c) <= 2 && <div className="wc-row"><button className="wc-btn is-outline" aria-label={`${c.name} 했어요`} onClick={() => { setLast(c); setList(list.map((x) => (x.id === c.id ? { ...x, doneAt: now, ago: 0 } : x))); setSay(`${josa(c.name, '을/를')} 했다고 적었어요. 다음은 ${km(now + c.every)}나 ${c.months}달 뒤예요.`); onDone?.(c.id); }}>했어요</button><button className="wc-btn is-text" aria-label={`${c.name} 할 곳 찾기`} onClick={() => setSay('가까운 정비소를 열어요. (예시)')}>할 곳 찾기</button></div>}
        </article></li>; })}</ul>
        {!thumb && last && <div className="ai-undo"><span className="ai-grow">{josa(last.name, '을/를')} 했다고 적었어요</span><button className="wc-btn is-text" onClick={() => { setList(list.map((x) => (x.id === last.id ? last : x))); setLast(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 길에서 멈췄을 때 ── */

const TROUBLE = ['시동이 안 걸려요', '타이어가 터졌어요', '배터리가 떨어졌어요', '사고가 났어요'];

/** 안전한 곳으로 가는 일을 먼저 시킨다. 위치는 읽어 줄 수 있는 말로 쓴다. */
export function RoadsideHelp({ thumb = false, place = '별빛고속도로 바다 쪽 176km 지점', onCall }: P & { place?: string; onCall?: (trouble: string) => void } = {}) {
  const demo = useDemoState((s) => { setStep(s === 'failed' ? 1 : 0); setAsk(false); setSay(''); });
  const [step, setStep] = useState(0);
  const [safe, setSafe] = useState<string[]>([]);
  const [what, setWhat] = useState('');
  const [min, setMin] = useState(35);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const cut = demo.is('offline');
  const call = () => { go(2); setSay('불렀어요. (예시)'); onCall?.(what); };
  const go = (n: number) => { setStep(n); setSay(''); setTimeout(() => title.current?.focus()); };
  const first = ['비상등을 켰어요', '차에서 내려 난간 밖으로 나왔어요', '함께 탄 사람도 모두 나왔어요'];
  const heads = ['먼저 안전한 곳으로 가세요', '무슨 일인가요?', min > 5 ? `${min}분쯤 뒤에 도와줄 차가 와요` : '곧 도와줄 차가 와요'];
  /** 첫 단계에서는 안전한 곳으로 가는 일보다 아래에 둔다. */
  const spot = <section className="ai-box"><p className="wc-muted">지금 자리 · 전화로 이대로 읽으세요</p><p className="cr-big">{place}</p>{!thumb && <div className="wc-row"><button className={`wc-btn ${step ? 'is-filled' : 'is-outline'}`} onClick={() => setSay('도움 전화를 걸어요. (예시)')}><Icon name="call" size={18} />전화로 부르기</button><button className="wc-btn is-text" onClick={async () => setSay((await copyText(place)) ? '자리를 복사했어요.' : '복사하지 못했어요. 위 글을 그대로 읽어 주세요.')}>자리 복사</button></div>}</section>;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1} id={`${id}h`}>{heads[step]}</h3>
        {cut && <Notice kind="offline" title="인터넷이 끊겼어요" text="전화는 될 수 있어요. 아래 자리를 그대로 읽어 주세요." />}
        {demo.is('failed') && <Notice title="부르지 못했어요" text="적은 것은 남아 있어요. 급하면 전화가 더 빨라요." action="다시 부르기" onAction={() => { demo.back(); if (what) call(); else { go(1); setSay('무슨 일인지 고르면 바로 불러요.'); } }} />}
        {step > 0 && spot}
        {step === 0 && <><ul className="tw-checks">{first.slice(0, thumb ? 2 : 3).map((f) => <li key={f}><label><input type="checkbox" checked={safe.includes(f)} onChange={() => setSafe(safe.includes(f) ? safe.filter((x) => x !== f) : [...safe, f])} /><span className="ai-grow"><b>{f}</b></span></label></li>)}</ul>{!thumb && <><p className="ai-warn"><Icon name="warning" size={18} />차 안이나 차 뒤에 서 있지 마세요. 다친 사람이 있으면 급한 번호로 먼저 전화하세요.</p><button className="wc-btn is-outline" onClick={() => go(1)}>{safe.length === first.length ? '다음' : '못 한 것이 있지만 다음으로'}</button></>}{spot}</>}
        {step === 1 && <><fieldset className="sv-picks" aria-labelledby={`${id}h`}>{TROUBLE.map((t) => <Pick key={t} name={`${id}t`} on={what === t} onPick={() => setWhat(t)} title={t} />)}</fieldset>{what === '사고가 났어요' && <p className="ai-warn" role="alert"><Icon name="emergency" size={18} />다친 사람이 있는지 먼저 보세요. 차를 옮기기 전에 사진을 찍어 두면 도움이 돼요.</p>}<div className="wc-row"><button className="wc-btn is-filled" disabled={!what || cut} onClick={call}>도와줄 차 부르기</button><button className="wc-btn is-text" onClick={() => go(0)}>이전</button></div></>}
        {step === 2 && <><section className="ai-answer"><dl className="ai-facts"><dt>무슨 일</dt><dd>{what}</dd><dt>오는 사람</dt><dd>김바다 기사 · 노란 견인차</dd><dt>돈</dt><dd>보험으로 10km까지 무료예요. 더 가면 가기 전에 물어봐요</dd></dl>{ask ? <div className="ai-box"><p><b>부른 것을 거둘까요?</b><small>다시 부르면 처음부터 기다려요.</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setAsk(false); setMin(35); go(1); }}>거두기</button><button className="wc-btn is-text" onClick={() => setAsk(false)}>계속 기다리기</button></div></div> : <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('김바다 기사에게 전화를 걸어요. (예시)')}><Icon name="call" size={18} />기사에게 전화</button><button className="wc-btn is-text" onClick={() => setAsk(true)}>거두기</button></div>}</section><p className="wc-muted">기다리는 동안에도 난간 밖에 있어 주세요.</p><button className="wc-btn is-text" onClick={() => { const n = Math.max(5, min - 10); setMin(n); setSay(n > 5 ? `${n}분쯤 남았어요.` : '곧 와요. 노란 견인차를 찾아 주세요.'); }}>10분 지났다고 치기 (예시)</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './gym.css';
import './fuel.css';
import './butcher.css';
import './fish.css';
import './sidedish.css';
import './pcroom.css';
import './bowling.css';

/*
 * WSDS 1.57.0 볼링·당구장 8종.
 * 가게와 레인, 당구대, 요금은 지어낸 예시다. 한 레인의 사람 수와 말리는 시간, 시작 무게, 요금은 가게가 정하고 앱이 넘긴다.
 * 손님의 이름과 몸무게는 묻지 않는다. 화면은 기계를 켜거나 끄지 않는다. 오늘은 2026년 12월 29일 화요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main, danger, off }: { children: ReactNode; onClick: () => void; main?: boolean; danger?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : danger ? 'is-danger-line' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ label }: { label: string }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => e.preventDefault()}>{label}</a>;
const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);
const clock = (m: number) => { const d = m % 1440, h = Math.floor(d / 60); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${d % 60 ? ` ${d % 60}분` : ''}`; };
const Step = ({ label, n, unit, by = 1, min = 0, max = 99, onChange }: { label: string; n: number; unit: string; by?: number; min?: number; max?: number; onChange: (n: number) => void }) => <ul className="fm-count" aria-label={label}><li><b>{label}</b><button className="wc-btn is-outline" aria-label={`${label} 줄이기`} disabled={n <= min} onClick={() => onChange(Math.max(min, n - by))}>−</button><output aria-label={label}>{n}{unit}</output><button className="wc-btn is-outline" aria-label={`${label} 늘리기`} disabled={n >= max} onClick={() => onChange(Math.min(max, n + by))}>+</button></li></ul>;

/* ── 레인 현황 ── */

export type LaneKind = 'free' | 'use' | 'stopped' | 'wet';
export type Lane = { no: number; kind: LaneKind; /** 남은 게임 */ games?: number; people?: number };
export type Party = { no: number; people: number; /** 기다린 시간(분) */ wait: number };
const LANES: Lane[] = [{ no: 1, kind: 'use', games: 1, people: 2 }, { no: 2, kind: 'free' }, { no: 3, kind: 'stopped' }, { no: 4, kind: 'use', games: 2, people: 4 }, { no: 5, kind: 'free' }, { no: 6, kind: 'free' }, { no: 7, kind: 'use', games: 1, people: 1 }, { no: 8, kind: 'wet' }];
const PARTIES: Party[] = [{ no: 21, people: 3, wait: 6 }, { no: 22, people: 7, wait: 4 }, { no: 23, people: 2, wait: 1 }];
/** 사람 수에 맞는 레인. 둘 이상이면 공이 돌아오는 길을 함께 쓰는 붙은 레인만, 하나면 짝이 쓰는 중인 레인을 먼저 고른다. */
export const lanesFor = (people: number, lanes: Lane[], seats: number): number[] => {
  const need = Math.ceil(people / seats), free = (n: number) => lanes.some((l) => l.no === n && l.kind === 'free'), mate = (n: number) => (n % 2 ? n + 1 : n - 1);
  if (need === 1) { const all = lanes.filter((l) => l.kind === 'free'); const one = all.find((l) => !free(mate(l.no))) ?? all[0]; return one ? [one.no] : []; }
  const from = lanes.find((l) => l.no % 2 === 1 && Array.from({ length: need }, (_, i) => l.no + i).every(free));
  return from ? Array.from({ length: need }, (_, i) => from.no + i) : [];
};

/** 기다리는 손님을 맞는 레인에 보낸다. 젖은 레인과 멈춘 레인은 빈 레인이 아니다. */
export function LaneBoard({ thumb = false, lanes = LANES, parties = PARTIES, seats = 4, each = 10, games = 2, soon = 15 }: P & { lanes?: Lane[]; parties?: Party[]; /** 한 레인에 칠 수 있는 사람 */ seats?: number; /** 한 사람이 한 게임 치는 시간(분) */ each?: number; /** 처음에 넣는 게임 */ games?: number; soon?: number } = {}) {
  const [all, setAll] = useState(lanes);
  const [wait, setWait] = useState(parties);
  const [who, setWho] = useState(parties[0]?.no ?? 0);
  const [no, setNo] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setAll(['none', 'pair0'].includes(s) ? lanes.map((l): Lane => (l.kind === 'free' && (s === 'none' || l.no === 6) ? { no: l.no, kind: 'use', games: 3, people: 3 } : l)) : lanes); setWait(s === 'empty2' ? [] : parties); setWho(s === 'empty2' ? 0 : ['pair', 'pair0'].includes(s) ? parties[1].no : parties[0].no); setNo(({ wet: 8, stopped: 3 } as Record<string, number>)[s] ?? 0); send.reset(); });
  const send = useSend(demo, title);
  const left = (l: Lane) => (l.games ?? 0) * (l.people ?? 0) * each, l = all.find((x) => x.no === no), p = wait.find((x) => x.no === who), to = p ? lanesFor(p.people, all, seats) : [];
  const first = [...all].filter((x) => x.kind === 'use').sort((a, b) => left(a) - left(b))[0], ahead = p ? wait.filter((x) => x.wait > p.wait) : [];
  const names = to.join('·'), mate = to.length === 1 ? (to[0] % 2 ? to[0] + 1 : to[0] - 1) : 0;
  const say = l ? { free: `${l.no}번은 비었어요`, use: `${l.no}번은 ${l.games}게임 남았어요`, stopped: `${l.no}번이 멈췄어요`, wet: `${l.no}번 걷는 곳이 젖었어요` }[l.kind] : !p ? '기다리는 손님이 없어요' : to.length ? `${p.no}번 손님은 ${names}번 레인` : `${p.no}번 손님은 조금 기다려요`;
  const sub = l ? { free: '바로 칠 수 있어요', use: `${l.people}명이 치고 있어요. ${span(left(l))}쯤 남았어요`, stopped: '핀 걸림에서 멈춘 까닭을 봐요. 빈 레인으로 세지 않아요', wet: '밑창이 젖으면 넘어져요. 마를 때까지 비워 둬요' }[l.kind] : !p ? `빈 레인은 ${all.filter((x) => x.kind === 'free').length}곳이에요` : to.length > 1 ? `${p.people}명이라 붙은 두 레인을 같이 써요` : to.length ? (all.some((x) => x.no === mate && x.kind !== 'free') ? `${p.people}명이라 한 레인이면 돼요. 붙은 빈 레인은 남겨 둬요` : `${p.people}명이라 한 레인이면 돼요`) : `${Math.ceil(p.people / seats) > 1 ? '붙은 빈 레인이 없어요. ' : ''}${first ? `${first.no}번이 ${span(left(first))}쯤 뒤에 끝나요` : '열린 레인이 없어요'}`;
  const calm = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); } f(); send.reset(); see(title); };
  const seat = () => calm(() => { if (!p) return; const n = to.length; setAll(all.map((x): Lane => { const i = to.indexOf(x.no); return i < 0 ? x : { no: x.no, kind: 'use', games, people: Math.ceil((p.people - i) / n) }; })); const rest = wait.filter((x) => x.no !== p.no); setWait(rest); setWho(rest[0]?.no ?? 0); setNo(0); });
  const open = () => calm(() => { setAll(all.map((x): Lane => (x.no === no ? { no, kind: 'free' } : x))); setWait(wait); setWho(who); setNo(0); });
  const word = (x: Lane) => ({ free: '비었음', use: `${x.games}게임`, stopped: '멈춤', wet: '젖음' })[x.kind];
  return (
    <States demo={demo} thumb={thumb} more={{ pair: '두 레인', pair0: '붙은 곳 없음', none: '꽉 참', wet: '젖은 레인', stopped: '멈춘 레인', empty2: '기다림 없음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={l ? '누른 레인' : wait.length ? `기다리는 손님 ${wait.length}팀` : '지금 가게'} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 레인이에요. 남은 게임은 달라졌을 수 있어요." />
        {!thumb && !l && p && to.length > 0 && <><Fail on={send.failed}>보내지 못했어요. 레인은 아직 비어 있어요</Fail><Go send={send} demo={demo} label={`${names}번에 보내기`} busy="보내는 중" again="다시 보내기" onGo={() => send.go(seat)} /></>}
        {!thumb && l && <div className="gy-two">{l.kind === 'wet' && <Btn main onClick={open}>닦고 말랐어요</Btn>}{l.kind === 'stopped' && <Btn main onClick={open}>켜고 시험해 봤어요</Btn>}<Btn onClick={() => { setNo(0); see(title); }}>손님 보기</Btn></div>}
        <ul className="bw-lanes" aria-label="레인">{all.map((x) => <li key={x.no}><button data-kind={x.kind === 'use' && left(x) <= soon ? 'soon' : x.kind} data-to={!l && to.includes(x.no) ? '' : undefined} aria-pressed={no === x.no} aria-label={`${x.no}번, ${x.kind === 'use' ? `치는 중, ${x.people}명, ${word(x)} 남음` : word(x)}${!l && to.includes(x.no) ? ', 보낼 레인' : ''}`} tabIndex={thumb ? -1 : undefined} onClick={() => { setNo(x.no); send.reset(); see(title); }}>
          <svg viewBox="0 0 40 34" aria-hidden="true">{[[6, 5], [15, 5], [25, 5], [34, 5], [10.5, 13], [20, 13], [29.5, 13], [15, 21], [25, 21], [20, 29]].map(([a, b]) => <circle key={`${a}-${b}`} cx={a} cy={b} r="3.2" />)}</svg><b>{x.no}</b><small>{word(x)}</small></button></li>)}</ul>
        {!thumb && wait.length > 0 && <Chips legend="기다리는 손님" all={wait.map((x) => `${x.no}번, ${x.people}명`)} on={p && !l ? [`${p.no}번, ${p.people}명`] : []} onPick={(v) => { setWho(parseInt(v, 10)); setNo(0); send.reset(); }} />}
        {!l && ahead.length > 0 && <Line icon="info">{`먼저 온 ${ahead[0].no}번이 ${ahead[0].wait}분째 기다려요.`}</Line>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 신발 빌려주기 ── */

export type Shoes = { mm: number; left: number };
export type Back = { mm: number; /** 신발 번호 */ no: number };
const SHOES: Shoes[] = [[220, 3], [225, 2], [230, 4], [235, 5], [240, 6], [245, 1], [250, 4], [255, 5], [260, 2], [265, 0], [270, 6], [275, 3], [280, 2], [290, 1]].map(([mm, left]) => ({ mm, left }));
const BACKS: Back[] = [{ mm: 265, no: 14 }, { mm: 250, no: 7 }, { mm: 280, no: 31 }];
const SHOE_TABS = ['빌려주기', '돌아온 신발'], SOLE = ['마르고 멀쩡해요', '젖었어요', '닳았거나 떨어졌어요', '한 짝뿐이에요'];
type Drying = Back & { at: number };

/** 돌아온 신발은 말라야 다시 남은 켤레가 된다. */
export function ShoeLoan({ thumb = false, shoes = SHOES, backs = BACKS, now = 1150, dry = 10, wet = 40 }: P & { shoes?: Shoes[]; backs?: Back[]; now?: number; /** 뿌린 뒤 마르는 시간(분) */ dry?: number; /** 밑창이 젖었을 때(분) */ wet?: number } = {}) {
  const [stock, setStock] = useState(shoes);
  const [tab, setTab] = useState(SHOE_TABS[0]);
  const [mm, setMm] = useState(0);
  const [bag, setBag] = useState<number[]>([]);
  const [lent, setLent] = useState(0);
  const [queue, setQueue] = useState(backs);
  const [air, setAir] = useState<Drying[]>([]);
  const [last, setLast] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStock(shoes); const back = ['back', 'wet', 'worn', 'one', 'clear'].includes(s); setTab(back ? SHOE_TABS[1] : SHOE_TABS[0]); setMm(s === 'none' ? 265 : s === 'picked' ? 240 : 0); setBag(['bag', 'failed'].includes(s) ? [240, 270] : []); setLent(s === 'lent' ? 2 : 0); const said = ({ wet: 1, worn: 2, one: 3 } as Record<string, number>)[s]; setQueue(s === 'clear' ? [] : said ? backs.slice(1) : backs); setAir(s === 'wet' ? [{ ...backs[0], at: now + wet }] : s === 'clear' ? backs.map((b) => ({ ...b, at: now + dry })) : []); setLast(said ? SOLE[said] : ''); send.reset(); });
  const send = useSend(demo, title);
  const left = (v: number) => (stock.find((x) => x.mm === v)?.left ?? 0) - bag.filter((x) => x === v).length, i = stock.findIndex((x) => x.mm === mm), near = [stock[i + 1], stock[i - 1]].filter((x): x is Shoes => !!x && left(x.mm) > 0), b = queue[0], lend = tab === SHOE_TABS[0];
  const drying = air.filter((x) => x.mm === mm).length;
  const say = lend ? (lent ? `${lent}켤레를 빌려줬어요` : mm && left(mm) < 1 ? `${mm}은 지금 없어요` : bag.length ? `${bag.length}켤레를 담았어요` : '발 길이를 골라요') : b ? `${b.no}번, ${b.mm}` : '돌아온 신발을 다 봤어요';
  const sub = lend ? (lent ? '밑창이 마른 채로 걷게 물 있는 곳을 알려 줘요' : mm && left(mm) < 1 ? (near.length ? `${near.map((x) => `${x.mm} ${left(x.mm)}켤레`).join(', ')}가 있어요. 큰 쪽부터 신어 봐요` : '위아래 치수도 없어요. 돌아오면 불러 줘요') + (drying ? `. 말리는 것이 ${drying}켤레 있어요` : '') : bag.length ? bag.join(', ') : '밀리미터예요. 말리는 신발은 세지 않아요') : b ? '밑창부터 봐요. 물 한 방울에도 갑자기 멈춰 넘어질 수 있어요' : air.length ? '만져 보고 마른 것만 다시 내요' : '말리는 신발도 없어요';
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setStock(stock); setTab(tab); setMm(mm); setBag(bag); setLent(lent); setQueue(queue); setAir(air); setLast(last); } f(); send.reset(); see(title); };
  const add = (v: number) => go(() => { setLent(0); setMm(v); if (left(v) > 0) setBag([...bag, v]); });
  const look = (v: string) => go(() => { setLast(v); setQueue(queue.slice(1)); if (v === SOLE[0] || v === SOLE[1]) setAir([...air, { ...b, at: now + (v === SOLE[1] ? wet : dry) }]); });
  const did = { [SOLE[0]]: '뿌려서 말리는 칸에 뒀어요.', [SOLE[1]]: '밑창을 닦아 말리는 칸에 뒀어요.', [SOLE[2]]: '빼 뒀어요. 손보기 전에는 내지 않아요.', [SOLE[3]]: '찾을 것에 적었어요. 레인 아래와 옆 레인을 봐요.' }[last];
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '치수 고름', none: '없는 치수', bag: '담음', lent: '빌려줌', back: '돌아옴', wet: '젖음', worn: '닳음', one: '한 짝', clear: '다 봄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        {!thumb && <Chips legend="할 일" all={SHOE_TABS} on={[tab]} onPick={(v) => go(() => { setTab(v); setLent(0); setLast(''); })} />}
        <Head at={title} over={lend ? '볼링화' : `볼 신발 ${queue.length}켤레`} title={say} sub={sub} />
        <Off demo={demo} text="켤레 수가 달라졌을 수 있어요. 신발장을 보고 빌려줘요. 돌아온 신발은 그대로 적을 수 있어요." />
        {!lend && b && <svg className="gy-pic pr-pic" viewBox="0 0 420 116" role="img" aria-label="신발 밑창 그림. 앞쪽의 미끄러지는 곳이 말라야 해요"><path className="wall2" d="M30 60Q30 22 78 24Q128 26 176 34Q214 40 260 28Q330 14 372 32Q398 46 398 60Q398 76 372 90Q330 104 260 90Q214 80 176 86Q128 94 78 96Q30 98 30 60Z" /><path className="shelf" d="M236 34Q330 14 372 32Q398 46 398 60Q398 76 372 90Q330 104 236 86Z" /><text x="316" y="67" textAnchor="middle">말라야 해요</text><text className="dim" x="104" y="67" textAnchor="middle">뒤꿈치</text></svg>}
        {!thumb && lend && !lent && <fieldset className="tr-set bw-sizes"><legend>발 길이</legend><div>{stock.map((x) => <button key={x.mm} className="wc-btn is-outline" aria-pressed={bag.includes(x.mm)} data-none={left(x.mm) < 1 ? '' : undefined} aria-label={`${x.mm}, ${left(x.mm) < 1 ? '없음' : `${left(x.mm)}켤레`}`} onClick={() => add(x.mm)}><b>{x.mm}</b><small>{left(x.mm) < 1 ? '없음' : `${left(x.mm)}켤레`}</small></button>)}</div></fieldset>}
        {!thumb && lend && bag.length > 0 && !lent && <><Fail on={send.failed}>적지 못했어요. 신발은 먼저 내줘도 돼요</Fail><Go send={send} demo={keep(demo)} label={`${bag.length}켤레 빌려주기`} busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => { setStock(stock.map((x) => ({ ...x, left: left(x.mm) }))); setLent(bag.length); setBag([]); setMm(0); }))} /><Btn onClick={() => go(() => { setBag(bag.slice(0, -1)); setMm(0); })}>{`${bag.at(-1)} 빼기`}</Btn></>}
        {!thumb && lend && lent > 0 && <Btn onClick={() => go(() => setLent(0))}>다음 손님</Btn>}
        {!lend && did && <Line icon="info">{did}</Line>}
        {!thumb && !lend && b && <Chips legend="밑창은" all={SOLE} on={[]} onPick={look} />}
        {!lend && air.length > 0 && <ul className="sd-bag" aria-label="말리는 신발">{air.map((x) => <li key={x.no}><b>{x.mm}</b><span>{`${clock(x.at)}쯤`}</span>{!thumb && <Btn onClick={() => go(() => { setAir(air.filter((y) => y.no !== x.no)); setStock(stock.map((y) => (y.mm === x.mm ? { ...y, left: y.left + 1 } : y))); setLast(''); })}>{`${x.no}번 만져 보니 말랐어요`}</Btn>}</li>)}</ul>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 공 고르기 ── */

export type Ball = { lb: number; /** 1 작음, 2 보통, 3 큼 */ hole: number; color: string; /** 놓인 칸 */ rack: number };
const COLORS: Record<number, string> = { 6: '노란', 7: '분홍', 8: '초록', 9: '보라', 10: '파란', 11: '주황', 12: '빨간', 13: '하늘', 14: '검은', 15: '남색', 16: '흰' };
const BALLS: Ball[] = Object.keys(COLORS).map(Number).flatMap((lb) => (lb < 8 ? [1, 2] : lb > 13 ? [2, 3] : [1, 2, 3]).map((hole) => ({ lb, hole, color: COLORS[lb], rack: Math.ceil((lb - 5) / 2) })));
const FIRST: [string, number, number][] = [['처음이에요', 10, 2], ['아이예요', 6, 1], ['자주 쳐요', 14, 2]];
const LIFT = ['편해요', '무거워요', '가벼워요', '팔이나 손목이 아파요'], THUMB = ['편하게 빠져요', '꽉 껴요', '헐거워서 쥐게 돼요'], PALM = ['연필 하나쯤이요', '틈이 없어요', '손이 붕 떠요'];
type BallStep = 'who' | 'lift' | 'thumb' | 'palm' | 'fits' | 'sore' | 'ramp';
const kg = (lb: number) => (lb * 0.4536).toFixed(1);

/** 몸무게를 묻지 않는다. 들어 본 느낌과 손가락으로 한 번에 하나씩 맞춘다. */
export function BallFit({ thumb = false, balls = BALLS, first = FIRST }: P & { balls?: Ball[]; /** 이름, 시작 무게, 구멍 */ first?: [string, number, number][] } = {}) {
  const [step, setStep] = useState<BallStep>('who');
  const [lb, setLb] = useState(10);
  const [hole, setHole] = useState(2);
  const [note, setNote] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const low = Math.min(...balls.map((b) => b.lb)), high = Math.max(...balls.map((b) => b.lb));
  const demo = useDemoState((s) => { setStep((({ lift: 'lift', heavy: 'lift', thumb: 'thumb', tight: 'thumb', palm: 'palm', fits: 'fits', failed: 'fits', none: 'fits', sore: 'sore', ramp: 'ramp' }) as Record<string, BallStep>)[s] ?? 'who'); setLb(s === 'heavy' ? 9 : s === 'none' ? 15 : s === 'ramp' ? low : 10); setHole(s === 'tight' ? 3 : s === 'none' ? 1 : 2); setNote(s === 'heavy' ? '한 파운드 가벼운 공이에요.' : s === 'tight' ? '구멍이 큰 공이에요.' : ''); send.reset(); });
  const send = useSend(demo, title);
  const ball = balls.find((b) => b.lb === lb && b.hole === hole), other = balls.filter((b) => b.hole === hole && b.lb < lb).at(-1) ?? balls.find((b) => b.lb === lb), HOLE = ['', '작음', '보통', '큼'];
  const say = { who: '어떤 손님인가요?', lift: '두 손으로 들어 흔들어 봐요', thumb: '엄지를 넣었다 빼 봐요', palm: '손바닥 밑을 봐요', fits: ball ? `${lb}파운드, ${ball.color} 공` : '딱 맞는 공이 없어요', sore: '먼저 쉬어요', ramp: '굴림대를 써요' }[step];
  const sub = { who: '시작할 무게만 정해요. 몸무게는 묻지 않아요', lift: `${lb}파운드, ${kg(lb)}kg이에요`, thumb: '비틀지 않고 빠져야 해요', palm: '공과 손바닥 사이에 연필이 들어가나요?', fits: ball ? `${ball.rack}번 칸, 엄지 구멍 ${HOLE[hole]}` : other ? `${other.lb}파운드, 구멍 ${HOLE[other.hole]}은 있어요. ${other.rack}번 칸이에요` : '다른 공으로 다시 골라요', sore: '아픈 채로 치지 않아요. 계속 아프면 병원에 가 보게 해요', ramp: '더 가벼운 공이 없어요. 앉아서 굴리면 손목을 쓰지 않아요' }[step];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setLb(lb); setHole(hole); } setNote(''); f(); send.reset(); see(title); };
  const lift = (v: string) => go(() => { if (v === LIFT[0]) setStep('thumb'); else if (v === LIFT[3]) setStep('sore'); else if (v === LIFT[1]) { if (lb <= low) setStep('ramp'); else { setLb(lb - 1); setNote('한 파운드 가벼운 공이에요.'); } } else if (lb >= high) { setNote(`${high}파운드가 가장 무거운 공이에요. 이 공으로 해요.`); setStep('thumb'); } else { setLb(lb + 1); setNote('한 파운드 무거운 공이에요.'); } });
  const fit = (v: string) => go(() => { if (v === THUMB[0]) setStep('palm'); else { const n = hole + (v === THUMB[1] ? 1 : -1); if (n < 1 || n > 3) { setNote(n > 3 ? '구멍이 가장 큰 공이에요. 엄지를 빼고 두 손으로 굴려도 돼요.' : '구멍이 가장 작은 공이에요. 엄지에 테이프를 감아 봐요.'); setStep('palm'); } else { setHole(n); setNote(v === THUMB[1] ? '구멍이 큰 공이에요.' : '구멍이 작은 공이에요.'); } } });
  const palm = (v: string) => go(() => { if (v === PALM[0]) setStep('fits'); else { const n = lb + (v === PALM[1] ? -1 : 1); if (n >= low && n <= high) setLb(n); setNote(v === PALM[1] ? '구멍 사이가 좁은 공으로 바꿨어요. 다시 들어 봐요.' : '구멍 사이가 넓은 공으로 바꿨어요. 다시 들어 봐요.'); setStep('lift'); } });
  const again = () => go(() => { setStep('who'); setLb(10); setHole(2); });
  const r = 34 + lb * 1.2, show = !['who', 'sore'].includes(step);
  return (
    <States demo={demo} thumb={thumb} more={{ lift: '들어 보기', heavy: '무거움', thumb: '엄지', tight: '꽉 낌', palm: '손바닥', fits: '맞음', none: '맞는 공 없음', sore: '아픔', ramp: '굴림대' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="하우스 공" title={say} sub={sub} />
        <Off demo={demo} text="물어보는 차례는 그대로예요. 있는 공은 칸에서 직접 봐요." />
        {show && <svg className="gy-pic pr-pic" viewBox="0 0 420 124" role="img" aria-label={step === 'ramp' ? '굴림대에서 공이 내려가는 그림' : `${lb}파운드 공, 엄지 구멍 ${HOLE[hole]}`}>
          {step === 'ramp' ? <><path className="wire" d="M90 30L250 104H380" fill="none" /><path className="foot" d="M100 36V112M176 72V112" /><circle className="bw-ball" cx="126" cy="26" r="22" /></> : <><circle className="bw-ball" cx="130" cy="62" r={r} /><g transform="rotate(-32 130 62)"><circle className="bw-hole" cx="121" cy="38" r="5.5" /><circle className="bw-hole" cx="137" cy="38" r="5.5" /><circle className={step === 'thumb' ? 'bw-hole is-now' : 'bw-hole'} cx="129" cy="80" r={5 + hole * 2.4} />{step === 'palm' && <path className="pull" d="M88 58H172" />}</g><text className="no" x="238" y="60">{lb}파운드</text><text className="dim" x="238" y="90">{kg(lb)}kg</text></>}
        </svg>}
        {note && <Line icon="info">{note}</Line>}
        {!thumb && step === 'who' && <Chips legend="손님은" all={first.map(([n]) => n)} on={[]} onPick={(v) => go(() => { const f = first.find(([n]) => n === v); if (f) { setLb(f[1]); setHole(f[2]); } setStep('lift'); })} />}
        {!thumb && step === 'lift' && <Chips legend="들어 보니" all={LIFT} on={[]} onPick={lift} />}
        {!thumb && step === 'thumb' && <Chips legend="엄지는" all={THUMB} on={[]} onPick={fit} />}
        {!thumb && step === 'palm' && <Chips legend="틈은" all={PALM} on={[]} onPick={palm} />}
        {!thumb && step === 'fits' && ball && <><Fail on={send.failed}>적지 못했어요. 공은 먼저 써도 돼요</Fail><Go send={send} demo={keep(demo)} label="이 공으로 해요" busy="적는 중" again="다시 적기" onGo={() => send.go(again)} /><Btn onClick={() => go(() => setStep('lift'))}>다시 들어 보기</Btn></>}
        {!thumb && step === 'fits' && !ball && other && <Btn main onClick={() => go(() => { setLb(other.lb); setHole(other.hole); setStep('lift'); })}>{`${other.lb}파운드 들어 보기`}</Btn>}
        {!thumb && step === 'sore' && <div className="gy-two"><Btn main onClick={again}>오늘은 쉬어요</Btn><Btn onClick={() => go(() => setStep('ramp'))}>굴림대로 해 볼래요</Btn></div>}
        {!thumb && step === 'ramp' && <Btn main onClick={again}>굴림대를 놓았어요</Btn>}
        <Hush thumb={thumb}>{`${note} ${say} ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 점수 고치기 ── */

/** 던질 때마다 넘어진 핀의 번호. */
export type Frame = number[][];
const TEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], most = (a: number[]) => TEN.filter((x) => !a.includes(x));
const FRAMES: Frame[] = [[[1, 2, 3, 4, 5, 6, 8], [7, 9]], [TEN], [[1, 2, 3, 5, 6, 8, 9, 10], [4, 7]], [[1, 2, 3, 4, 5, 6, 8, 9], [7]], [[1, 3, 5, 6, 9, 10], [2, 4]], [TEN], [[1, 2, 4, 5, 7, 8, 9], []], [[1, 2, 3, 4, 5, 6, 7, 8, 9], [10]]];
const FULL: Frame[] = [...FRAMES, [[1, 2, 3, 4, 5], [6, 7, 8]], [most([10]), [10], TEN]];
/** 프레임마다 쌓인 합계. 다음 공을 던지지 않아 셈할 수 없으면 null 이다. */
export const totals = (frames: Frame[]): (number | null)[] => {
  const flat = frames.flatMap((f) => f.map((r) => r.length)); let at = 0, sum: number | null = 0;
  return frames.map((f, i) => {
    const n = f.map((r) => r.length), here = at; at += f.length;
    const strike = n[0] === 10, spare = !strike && n.length > 1 && n[0] + n[1] === 10, need = i === 9 ? (strike || spare ? 3 : 2) : strike || spare ? 3 : 2, got = flat.slice(here, here + need);
    if (sum === null || got.length < need) { sum = null; return null; }
    sum += got.reduce((a, b) => a + b, 0); return sum;
  });
};
/** 이 공을 던지기 전에 서 있던 핀. 열 번째 프레임은 다 넘어지면 다시 선다. */
export const standing = (f: Frame, k: number): number[] => { let up = TEN; for (const r of f.slice(0, k)) { up = up.filter((x) => !r.includes(x)); if (!up.length) up = TEN; } return up; };
/** 앞 공을 고치면 뒤 공을 맞춘다. 있을 수 없는 공은 지운다. */
export const settle = (f: Frame, last: boolean): Frame => {
  const out: Frame = [];
  for (let k = 0; k < (last ? 3 : 2); k++) {
    if (!f[k]) break;
    if (!last && k === 1 && out[0].length === 10) break;
    if (last && k === 2 && !(out[0].length === 10 || out[0].length + out[1].length === 10)) break;
    const up = standing(out, k); out.push(f[k].filter((x) => up.includes(x)));
  }
  return out;
};
const mark = (f: Frame) => f.map((r, k) => { const up = standing(f, k); return r.length === up.length ? (up.length === 10 ? 'X' : '/') : r.length ? String(r.length) : '−'; }).join(' ');
const WHYS = ['기계가 잘못 읽었어요', '차례를 바꿔 던졌어요'], NTH = ['첫 번째', '두 번째', '세 번째'];

/** 핀을 눌러 고치면 그 뒤의 합계까지 저장하기 전에 보인다. */
export function ScoreFix({ thumb = false, frames = FRAMES, lane = 4 }: P & { frames?: Frame[]; lane?: number } = {}) {
  const [was, setWas] = useState(frames);
  const [now, setNow] = useState(frames);
  const [i, setI] = useState(3);
  const [k, setK] = useState(1);
  const [why, setWhy] = useState(WHYS[0]);
  const [old, setOld] = useState<Frame[] | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const put = (list: Frame[], a: number, f: Frame) => list.map((x, n) => (n === a ? settle(f, a === 9) : x));
  const demo = useDemoState((s) => { const base = s === 'tenth' ? FULL : frames, next = ['changed', 'failed', 'saved'].includes(s) ? put(base, 3, [base[3][0], [7, 10]]) : s === 'strike' ? put(base, 3, [TEN]) : s === 'bonus' ? put(base, 7, [TEN]) : base; setWas(s === 'saved' ? next : base); setNow(next); setOld(s === 'saved' ? base : null); setI(s === 'tenth' ? 9 : s === 'bonus' ? 7 : 3); setK(['strike', 'bonus', 'tenth'].includes(s) ? 0 : 1); setWhy(WHYS[0]); send.reset(); });
  const send = useSend(demo, title);
  const f = now[i], up = standing(f, k), a = totals(was), b = totals(now), dirty = JSON.stringify(was) !== JSON.stringify(now), last = (t: (number | null)[]) => t.filter((x) => x !== null).at(-1) ?? 0, open = b.findIndex((x) => x === null);
  const say = old ? '점수를 고쳤어요' : dirty ? (last(a) === last(b) ? `${i + 1}프레임이 바뀌어요` : `합계가 ${last(a)}에서 ${last(b)}`) : `${i + 1}프레임 ${NTH[k]} 공`;
  const sub = old ? `지금 합계는 ${last(b)}이에요` : dirty ? `${i + 1}프레임이 ${mark(was[i])}에서 ${mark(f)}로 바뀌어요${open >= 0 ? `. ${open + 1}프레임은 다음 공을 던진 뒤에 셈해요` : ''}` : '넘어진 핀을 눌러 고쳐요';
  const go = (g: () => void) => { if (demo.state !== 'normal') { demo.back(); setWas(was); setNow(now); setI(i); setK(k); setOld(old); setWhy(why); } g(); send.reset(); };
  const tap = (p: number) => go(() => { setOld(null); const r = f.map((x, n) => (n === k ? (x.includes(p) ? x.filter((y) => y !== p) : [...x, p]) : x)); setNow(put(now, i, r)); });
  const can = i === 9 ? (f[0].length === 10 || f[0].length + (f[1]?.length ?? 0) === 10 ? 3 : 2) : f[0].length === 10 ? 1 : 2, rows = [[7, 8, 9, 10], [4, 5, 6], [2, 3], [1]];
  const turn = (n: number) => go(() => { if (!f[n]) setNow(put(now, i, [...f, ...Array.from({ length: n - f.length + 1 }, () => [] as number[])])); setK(n); });
  return (
    <States demo={demo} thumb={thumb} more={{ changed: '고침', strike: '스트라이크로', bonus: '아직 못 셈', tenth: '열 번째', saved: '저장함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${lane}번 레인, 2번 손님`} title={say} sub={sub} />
        <Off demo={demo} text="고칠 점수를 미리 볼 수 있어요. 저장은 이어진 뒤에 해요." />
        <ol className="bw-frames" aria-label="프레임">{Array.from({ length: 10 }, (_, n) => { const x = now[n], diff = x && (mark(x) !== mark(was[n]) || a[n] !== b[n]); return <li key={n}><button disabled={!x} aria-pressed={i === n} data-diff={diff ? '' : undefined} tabIndex={thumb ? -1 : undefined} aria-label={x ? `${n + 1}프레임, ${mark(x)}, 합계 ${b[n] ?? '아직'}` : `${n + 1}프레임, 아직 던지지 않음`} onClick={() => go(() => { setI(n); setK(0); setOld(null); })}><small>{n + 1}</small><span>{x ? mark(x) : ''}</span><b>{x ? (b[n] ?? '…') : ''}</b></button></li>; })}</ol>
        {!thumb && !old && <Chips legend="던진 차례" all={NTH.slice(0, can)} on={[NTH[k]]} onPick={(v) => turn(NTH.indexOf(v))} />}
        {!thumb && !old && <fieldset className="tr-set bw-pins"><legend>넘어진 핀</legend>{rows.map((r) => <div key={r.length}>{r.map((p) => { const gone = !up.includes(p), down = f[k]?.includes(p) ?? false; return <button key={p} aria-pressed={down} disabled={gone} aria-label={`${p}번 핀, ${gone ? '앞에서 넘어짐' : down ? '넘어짐' : '서 있음'}`} onClick={() => tap(p)}>{p}</button>; })}</div>)}</fieldset>}
        {!thumb && !old && <p className="bw-key" aria-hidden="true"><span><i />서 있음</span><span><i data-k="down" />넘어짐</span><span><i data-k="gone" />앞에서 넘어짐</span></p>}
        {!thumb && !old && <div className="gy-two"><Btn off={(f[k]?.length ?? 0) === up.length} onClick={() => go(() => setNow(put(now, i, f.map((x, n) => (n === k ? up : x)))))}>모두 넘어졌어요</Btn>{dirty && <Btn onClick={() => go(() => { setNow(was); setK(0); })}>고치기 전으로</Btn>}</div>}
        {!thumb && dirty && <Chips legend="고친 까닭" all={WHYS} on={[why]} onPick={setWhy} />}
        {!thumb && !old && <><Fail on={send.failed}>저장하지 못했어요. 레인 화면은 아직 그대로예요</Fail><Go send={send} demo={demo} label="고친 점수 저장" busy="저장하는 중" again="다시 저장" off={!dirty} onGo={() => send.go(() => { go(() => { setOld(was); setWas(now); }); see(title); })} /></>}
        {!thumb && old && <><Line icon="info">{`${why.replace('어요', '음')}으로 적었어요. 누가 언제 고쳤는지 남아요.`}</Line><Btn onClick={() => { go(() => { setWas(old); setNow(old); setOld(null); setK(0); }); see(title); }}>되돌리기</Btn></>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 핀 걸림 ── */

type JamStep = 'stop' | 'who' | 'off' | 'lock' | 'test' | 'live' | 'in' | 'out' | 'on' | 'ok' | 'call' | 'called' | 'hurt';
const TRAINED = ['배웠어요', '배우지 않았어요'], OUT = ['사람이 모두 나왔어요', '손과 연장을 모두 뺐어요', '덮개를 닫았어요'];
const ORDER: [JamStep, string][] = [['off', '전원 끄기'], ['lock', '내 자물쇠 걸기'], ['test', '눌러 보기'], ['in', '들어가 꺼내기'], ['out', '모두 나오기'], ['on', '자물쇠 풀고 켜기']];

/** 끄고, 잠그고, 눌러 본 뒤에만 들어간다. 들어간 사람이 있으면 다시 켜기를 보이지 않는다. */
export function PinJam({ thumb = false, lane = 3, tag = '정비 담당 1', now = 1152, limit = 2 }: P & { lane?: number; /** 자물쇠에 단 이름표 */ tag?: string; now?: number; /** 이만큼 걸리면 레인을 닫는다 */ limit?: number } = {}) {
  const [step, setStep] = useState<JamStep>('stop');
  const [out, setOut] = useState<string[]>([]);
  const [times, setTimes] = useState(1);
  const [cut, setCut] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ who: 'who', call: 'call', failed: 'call', called: 'called', off: 'off', lock: 'lock', test: 'test', live: 'live', in: 'in', out: 'out', on: 'on', ok: 'ok', again: 'call', hurt: 'hurt' }) as Record<string, JamStep>)[s] ?? 'stop'); setOut(s === 'on' || s === 'ok' ? OUT : []); setTimes(s === 'again' ? limit : 1); setCut(false); send.reset(); });
  const send = useSend(demo, title);
  const shut = times >= limit, at = ORDER.findIndex(([x]) => x === (step === 'live' ? 'off' : step));
  const say = { stop: '던지지 말라고 말해요', who: '정비를 배웠나요?', off: '전원을 꺼요', lock: '내 자물쇠를 걸어요', test: '켜는 단추를 눌러 봐요', live: '아직 전기가 살아 있어요', in: `${tag} 들어가 있음`, out: '모두 나왔는지 봐요', on: '자물쇠를 풀고 켜요', ok: `${lane}번을 다시 열었어요`, call: shut ? '레인을 닫고 맡겨요' : '뒤로 가지 말고 불러요', called: '정비하는 사람을 불렀어요', hurt: cut ? '119를 불러요' : '전원부터 꺼요' }[step];
  const sub = { stop: `${lane}번 레인을 멈추고 옆 레인에서 기다리게 해요`, who: '배운 사람만 기계 뒤로 가요', off: `${lane}번 기계의 전원이에요. 다른 레인과 헷갈리지 않아요`, lock: `${tag} 이름표를 달아요. 건 사람만 풀어요`, test: '움직이지 않아야 들어갈 수 있어요', live: '들어가지 않아요. 다른 전원이 있는지 보고 다시 꺼요', in: `${clock(now)}부터예요. 이 자물쇠를 다른 사람이 풀지 않아요`, out: '셋을 다 본 뒤에 자물쇠를 풀어요', on: `${tag}만 풀 수 있어요. 켜고 공을 한 번 굴려 봐요`, ok: '손님을 다시 불러도 돼요', call: shut ? `${times}번 걸렸어요. 꺼내도 또 걸릴 수 있어요` : '레인 위로 걸어가지 않아요. 기름이 발려 있어 미끄러워요', called: `${lane}번은 멈춘 레인으로 뒀어요`, hurt: cut ? '낀 손을 잡아당기지 않아요. 곁에서 말을 걸어요' : '낀 손을 잡아당기지 않아요. 기계를 돌려 빼지 않아요' }[step];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setOut(out); setTimes(times); setCut(cut); } f(); send.reset(); see(title); };
  const to = (s: JamStep) => go(() => setStep(s)), again = () => go(() => { setStep('stop'); setOut([]); setTimes(1); setCut(false); });
  const off = at >= 1 || (step === 'hurt' && cut), lock = at >= 2 && at < 5 , safe = at >= 3 && at < 5;
  return (
    <States demo={demo} thumb={thumb} more={{ who: '배웠는지', off: '끄기', lock: '잠그기', test: '눌러 보기', live: '전기가 있음', in: '들어감', out: '나오기', on: '켜기', ok: '다시 엶', call: '부르기', again: '두 번 걸림', called: '불렀음', hurt: '다침' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${lane}번 레인, 핀이 걸림`} title={say} sub={sub} big={['in', 'live', 'hurt'].includes(step)} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 정비하는 사람은 전화로 불러요." />
        {(at >= 0 || step === 'hurt') && <svg className="gy-pic pr-pic" viewBox="0 0 420 124" role="img" aria-label={`전원 ${off ? '꺼짐' : '켜짐'}, 자물쇠 ${lock ? '걸림' : '없음'}, 눌러 보기 ${safe ? '안 움직임' : '아직'}`}>
          <rect className="seat" data-on={['off', 'live', 'on'].includes(step) || (step === 'hurt' && !cut) ? '' : undefined} x="6" y="6" width="124" height="112" rx="10" /><path className={off ? 'bw-off' : 'bw-live'} d={off ? 'M68 56L96 76' : 'M68 56L96 30'} /><circle className="hole" cx="68" cy="56" r="7" /><text x="68" y="106" textAnchor="middle">{off ? '꺼짐' : '켜짐'}</text>
          <rect className="seat" data-on={step === 'lock' ? '' : undefined} x="148" y="6" width="124" height="112" rx="10" /><path className="foot" d={lock ? 'M194 48V36Q194 20 210 20Q226 20 226 36V48' : 'M194 48V32Q194 16 210 16Q226 16 226 30'} /><rect className={lock ? 'bowl' : 'keys'} x="184" y="46" width="52" height="34" rx="5" /><text x="210" y="106" textAnchor="middle">{lock ? '걸림' : '없음'}</text>
          <rect className="seat" data-on={step === 'test' ? '' : undefined} x="290" y="6" width="124" height="112" rx="10" /><circle className="keys" cx="352" cy="50" r="28" /><circle className={safe ? 'bowl' : 'shelf'} cx="352" cy="50" r="15" /><text x="352" y="106" textAnchor="middle">{safe ? '안 움직임' : '눌러 보기'}</text>
        </svg>}
        {at >= 0 && !thumb && <ol className="pr-steps" aria-label="차례">{ORDER.map(([x, n], j) => <li key={x} aria-current={j === at ? 'step' : undefined} data-past={j < at ? '' : undefined}><span>{n}</span>{j < at && <small>했음</small>}</li>)}</ol>}
        {!thumb && step === 'stop' && <Btn main onClick={() => to('who')}>멈추고 말했어요</Btn>}
        {!thumb && step === 'who' && <Chips legend="기계 정비를" all={TRAINED} on={[]} onPick={(v) => to(v === TRAINED[0] ? 'off' : 'call')} />}
        {!thumb && step === 'off' && <Btn main onClick={() => to('lock')}>껐어요</Btn>}
        {!thumb && step === 'lock' && <Btn main onClick={() => to('test')}>걸었어요</Btn>}
        {!thumb && step === 'test' && <div className="gy-two"><Btn main onClick={() => to('in')}>안 움직여요</Btn><Btn onClick={() => to('live')}>움직였어요</Btn></div>}
        {!thumb && step === 'live' && <div className="gy-two"><Btn main onClick={() => to('lock')}>다시 껐어요</Btn><Btn onClick={() => to('call')}>정비 부르기</Btn></div>}
        {!thumb && step === 'in' && <Btn main onClick={() => to('out')}>꺼내고 나왔어요</Btn>}
        {!thumb && step === 'out' && <>{OUT.map((x) => <Check key={x} on={out.includes(x)} onFlip={() => setOut(flip(out, x))} title={x} />)}<Btn main off={out.length < OUT.length} onClick={() => to('on')}>자물쇠 풀러 가기</Btn></>}
        {!thumb && step === 'on' && <div className="gy-two"><Btn main onClick={() => to('ok')}>켜 보니 잘 돼요</Btn><Btn onClick={() => go(() => { setOut([]); setTimes(times + 1); setStep(times + 1 >= limit ? 'call' : 'off'); })}>또 걸렸어요</Btn></div>}
        {!thumb && step === 'call' && <><Fail on={send.failed}>부르지 못했어요. 전화로 불러요</Fail><Go send={send} demo={demo} label={shut ? '레인 닫고 맡기기' : '정비하는 사람 부르기'} busy="부르는 중" again="다시 부르기" onGo={() => send.go(() => to('called'))} /></>}
        {!thumb && step === 'hurt' && !cut && <Btn main onClick={() => go(() => setCut(true))}>껐어요</Btn>}
        {!thumb && step === 'hurt' && cut && <><Call label="119에 전화하기" /><Btn onClick={again}>119가 왔어요</Btn></>}
        {!thumb && ['ok', 'called'].includes(step) && <Btn onClick={again}>처음부터 보기</Btn>}
        {!thumb && !['hurt', 'ok', 'called'].includes(step) && <Btn danger onClick={() => go(() => { setCut(at >= 1 && step !== 'on'); setStep('hurt'); })}>다쳤어요</Btn>}
      </div>
    </States>
  );
}

/* ── 당구대 시간 ── */

export type Play = { no: number; kind: string; /** 단위 시간마다 오르는 값 */ won: number; start: number; /** 옮기기 전 당구대의 이름과 값 */ before?: { no: number; won: number; min: number } };
const PLAYS: Play[] = [{ no: 2, kind: '중대', won: 1500, start: 1105 }, { no: 5, kind: '대대', won: 2200, start: 1140 }, { no: 6, kind: '대대', won: 2200, start: 1152, before: { no: 3, won: 1500, min: 25 } }];
const PAY = ['나눠 내요', '한 사람이 내요'];
/** 한 사람 몫. 백 원 아래는 첫 사람이 더 낸다. */
export const shares = (won: number, people: number) => { const each = Math.floor(won / people / 100) * 100; return { each, first: won - each * (people - 1) }; };

/** 지금 끝내면 낼 값과 다음 값까지 남은 분을 함께 보인다. */
export function TableClock({ thumb = false, plays = PLAYS, now = 1178, unit = 10 }: P & { plays?: Play[]; now?: number; /** 값이 오르는 단위(분) */ unit?: number } = {}) {
  const [no, setNo] = useState(plays[0].no);
  const [stop, setStop] = useState(0);
  const [step, setStep] = useState<'play' | 'end' | 'paid'>('play');
  const [people, setPeople] = useState(2);
  const [pay, setPay] = useState(PAY[0]);
  const [gone, setGone] = useState<number[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setNo(s === 'moved' ? plays[2].no : plays[0].no); setStop(s === 'stopped' ? 15 : 0); setStep(['end', 'odd', 'one', 'failed'].includes(s) ? 'end' : s === 'paid' ? 'paid' : 'play'); setPeople(s === 'odd' ? 4 : 2); setPay(s === 'one' ? PAY[1] : PAY[0]); setGone(s === 'none' ? plays.map((x) => x.no) : []); send.reset(); });
  const send = useSend(demo, title);
  const list = plays.filter((x) => !gone.includes(x.no)), p = plays.find((x) => x.no === no) ?? plays[0], none = !list.length && step === 'play', min = Math.max(0, now - p.start - stop), steps = Math.max(1, Math.ceil(min / unit)), here = steps * p.won, old = p.before ? Math.ceil(p.before.min / unit) * p.before.won : 0, won = here + old, next = steps * unit - min, s = shares(won, people), odd = s.first !== s.each;
  const say = none ? '치는 당구대가 없어요' : step === 'paid' ? `${comma(won)}원을 받았어요` : `${comma(won)}원`;
  const sub = none ? '손님이 오면 시작한 때부터 셈해요' : step === 'paid' ? `${p.no}번은 비었어요` : step === 'end' ? '셈하는 동안 값이 오르지 않아요' : next ? `${span(min)} 쳤어요. ${next}분 뒤에 ${comma(won + p.won)}원이에요` : `${span(min)} 쳤어요. 1분 뒤에 ${comma(won + p.won)}원이에요`;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setNo(no); setStop(stop); setStep(step); setPeople(people); setPay(pay); setGone(gone); } f(); send.reset(); see(title); };
  const w = 392 / Math.max(6, steps + 1);
  return (
    <States demo={demo} thumb={thumb} more={{ stopped: '멈춘 시간', moved: '옮긴 대', end: '끝냄', odd: '남는 돈', one: '한 사람', paid: '받음', none: '없음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={none ? '당구대' : `${p.no}번 ${p.kind}${step === 'play' ? ', 지금 끝내면' : ''}`} title={say} sub={sub} big={!none} />
        <Off demo={demo} text="시작한 때가 있어 값은 그대로 셈해요. 받은 것은 이어지면 보내요." />
        {!none && step !== 'paid' && <svg className="gy-pic pr-pic" viewBox="0 0 420 74" role="img" aria-label={`${unit}분마다 ${comma(p.won)}원씩 ${steps}칸, ${span(min)} 침`}>{Array.from({ length: Math.max(6, steps + 1) }, (_, i) => <g key={i}><rect className="seat" x={14 + i * w} y="10" width={w - 4} height="32" /><rect className="add" x={14 + i * w} y="10" width={(w - 4) * Math.max(0, Math.min(1, min / unit - i))} height="32" /></g>)}<text x="14" y="66">{clock(p.start)}</text><text className="dim" x="406" y="66" textAnchor="end">{`한 칸 ${unit}분`}</text></svg>}
        {!none && step !== 'paid' && <Kv rows={[...(p.before ? ([[`${p.before.no}번에서 ${span(p.before.min)}`, `${comma(old)}원`]] as [string, string][]) : []), [`${unit}분에`, `${comma(p.won)}원`], ['친 시간', span(min)], ...(stop ? ([['뺀 시간', span(stop)]] as [string, string][]) : [])]} />}
        {!thumb && step === 'play' && !none && <><Step label="가게 탓으로 멈춘 시간" n={stop} unit="분" by={5} max={now - p.start} onChange={(n) => go(() => setStop(n))} /><Btn main onClick={() => go(() => setStep('end'))}>끝내고 셈하기</Btn></>}
        {!thumb && step === 'play' && list.length > 1 && <Chips legend="다른 당구대" all={list.map((x) => `${x.no}번`)} on={[`${no}번`]} onPick={(v) => go(() => { setNo(parseInt(v, 10)); setStop(0); })} />}
        {!thumb && step === 'end' && <div className="fw-asks"><Chips legend="낼 사람" all={PAY} on={[pay]} onPick={setPay} />{pay === PAY[0] && <Step label="사람 수" n={people} unit="명" min={2} max={8} onChange={setPeople} />}</div>}
        {step === 'end' && <p className="bw-share">{pay === PAY[1] ? <>한 사람이 <b>{comma(won)}원</b></> : odd ? <>{people - 1}명은 <b>{comma(s.each)}원</b>, 한 명은 <b>{comma(s.first)}원</b></> : <>한 사람에 <b>{comma(s.each)}원</b></>}</p>}
        {!thumb && step === 'end' && <><Fail on={send.failed}>적지 못했어요. 돈을 받았다면 다시 적어요</Fail><Go send={send} demo={keep(demo)} label="다 받았어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => { setStep('paid'); setGone([...gone, no]); }))} /><Btn onClick={() => go(() => setStep('play'))}>더 친대요</Btn></>}
        {!thumb && step === 'paid' && <Btn onClick={() => go(() => { setStep('play'); setStop(0); setPeople(2); setPay(PAY[0]); const rest = plays.filter((x) => ![...gone, no].includes(x.no)); setGone([...new Set([...gone, no])]); if (rest[0]) setNo(rest[0].no); })}>다른 당구대 보기</Btn>}
        <Hush thumb={thumb}>{step === 'end' ? (pay === PAY[1] ? `한 사람이 ${comma(won)}원` : `${people}명, 한 사람에 ${comma(s.each)}원${odd ? `, 한 명은 ${comma(s.first)}원` : ''}`) : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 큐 살피기 ── */

type Fate = 'good' | 'fix' | 'pull';
export type CuePart = { name: string; ask: string; how: string; /** 답과 그 답이 뜻하는 것 */ says: [string, Fate, string?][] };
const PARTS: CuePart[] = [
  { name: '몸통', ask: '금이나 가시가 있나요?', how: '마른 천으로 훑어 걸리는 곳을 봐요', says: [['없어요', 'good'], ['있어요', 'pull', '몸통에 금이나 가시']] },
  { name: '하얀 곳', ask: '하얀 곳에 금이 갔나요?', how: '가죽 바로 밑이에요', says: [['괜찮아요', 'good'], ['금이 갔어요', 'pull', '하얀 곳에 금']] },
  { name: '이음새', ask: '이음새가 단단한가요?', how: '두 손으로 살짝 비틀어 봐요', says: [['단단해요', 'good'], ['헐거워요', 'fix', '이음새 조이기'], ['금이 갔어요', 'pull', '이음새에 금']] },
  { name: '가죽 끝', ask: '가죽이 어떤가요?', how: '동전 두께만큼은 남아야 해요', says: [['괜찮아요', 'good'], ['얇아요', 'fix', '가죽 갈기'], ['옆으로 퍼졌어요', 'fix', '가죽 다듬기']] },
  { name: '굴려 보기', ask: '당구대에 천천히 굴려 봐요', how: '끝이 흔들리는지 봐요. 어림이에요', says: [['고르게 굴러요', 'good'], ['조금 흔들려요', 'fix', '휘었는지 자로 재기'], ['많이 흔들려요', 'pull', '많이 휨']] },
];
type CueLog = { fate: Fate; todo: string[] };

/** 금부터 본다. 금 간 큐는 남은 물음을 건너뛰고 바로 뺀다. */
export function CueCheck({ thumb = false, parts = PARTS, count = 8 }: P & { parts?: CuePart[]; /** 걸이에 걸린 큐 */ count?: number } = {}) {
  const [log, setLog] = useState<Record<number, CueLog>>({});
  const [no, setNo] = useState(1);
  const [k, setK] = useState(0);
  const [todo, setTodo] = useState<string[]>([]);
  const [fate, setFate] = useState<Fate | null>(null);
  const [sent, setSent] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const some: Record<number, CueLog> = { 1: { fate: 'good', todo: [] }, 2: { fate: 'fix', todo: ['가죽 다듬기'] }, 3: { fate: 'pull', todo: ['하얀 곳에 금'] } };
  const all = (n: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, some[i + 1] ?? { fate: 'good', todo: [] }])) as Record<number, CueLog>;
  const demo = useDemoState((s) => { const end = ['all', 'failed', 'sent'].includes(s); setLog(end ? all(count) : ['tofix', 'tip', 'roll', 'good', 'fix', 'pull'].includes(s) ? some : {}); setNo(end ? 0 : s === 'tofix' ? 2 : ['tip', 'roll', 'good', 'fix', 'pull'].includes(s) ? 4 : 1); setK(s === 'tip' ? 3 : s === 'roll' ? 4 : 0); setTodo(s === 'fix' ? ['가죽 갈기'] : s === 'pull' ? ['이음새에 금'] : []); setFate(['good', 'fix', 'pull'].includes(s) ? (s as Fate) : null); setSent(s === 'sent'); send.reset(); });
  const send = useSend(demo, title);
  const old = log[no], p = parts[k], end = no === 0, list = Object.entries(log).filter(([, v]) => v.fate !== 'good'), NAME: Record<Fate, string> = { good: '괜찮음', fix: '손보기', pull: '빼 둠' };
  const say = end ? (sent ? '손볼 것을 보냈어요' : `쓸 큐는 ${Object.values(log).filter((v) => v.fate === 'good').length}자루`) : old ? `${no}번은 ${NAME[old.fate]}` : fate ? { good: `${no}번은 써도 돼요`, fix: `${no}번은 손봐요`, pull: `${no}번은 빼 둬요` }[fate] : p.ask;
  const sub = end ? (list.length ? `손보거나 뺀 것이 ${list.length}자루예요` : '모두 괜찮아요') : old ? old.todo.join(', ') || '걸이에 걸려 있어요' : fate ? (fate === 'good' ? '걸이에 다시 걸어요' : fate === 'fix' ? todo.join(', ') : `${todo.at(-1)}. 손님에게 내지 않아요`) : p.how;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setLog(log); setNo(no); setK(k); setTodo(todo); setFate(fate); setSent(sent); } f(); send.reset(); see(title); };
  const answer = (v: string) => go(() => { const a = p.says.find(([n]) => n === v); if (!a) return; const t = a[2] ? [...todo, a[2]] : todo; setTodo(t); if (a[1] === 'pull') setFate('pull'); else if (k + 1 >= parts.length) setFate(t.length ? 'fix' : 'good'); else setK(k + 1); });
  const move = (l: Record<number, CueLog>) => { const n = Array.from({ length: count }, (_, i) => i + 1).find((x) => !l[x]) ?? 0; setNo(n); setK(0); setTodo([]); setFate(null); };
  const hang = () => go(() => { const l = { ...log, [no]: { fate: fate ?? 'good', todo } }; setLog(l); move(l); });
  const zone = !end && !old && !fate ? k : -1;
  return (
    <States demo={demo} thumb={thumb} more={{ tip: '가죽 끝', roll: '굴려 보기', good: '괜찮음', fix: '손보기', pull: '빼 두기', tofix: '손볼 큐', all: '다 봄', sent: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={end ? `큐 ${count}자루` : `${no}번 큐${zone >= 0 ? `, ${p.name}` : ''}`} title={say} sub={sub} />
        <Off demo={demo} text="살피고 적는 일은 그대로 할 수 있어요. 이어지면 보내요." />
        {!end && <svg className="gy-pic pr-pic" viewBox="0 0 420 96" role="img" aria-label={`큐 그림${zone >= 0 ? `, 지금 볼 곳은 ${p.name}` : ''}`}>
          <path className="bw-cue" d="M12 34L372 41V55L12 62Z" /><path className="bw-butt" d="M12 34L150 36.7V59.3L12 62Z" /><rect className="keys" x="372" y="40.5" width="22" height="15" /><rect className="bowl" x="394" y="40" width="10" height="16" rx="3" /><path className="foot" d="M200 38V58" />
          {zone === 0 && <rect className="bw-look" x="214" y="28" width="148" height="40" rx="8" />}{zone === 1 && <rect className="bw-look" x="362" y="28" width="38" height="40" rx="8" />}{zone === 2 && <rect className="bw-look" x="180" y="28" width="40" height="40" rx="8" />}{zone === 3 && <rect className="bw-look" x="386" y="28" width="30" height="40" rx="8" />}{zone === 4 && <path className="arrow" d="M150 86H280M266 76L282 86L266 95" />}
          {(old?.fate ?? fate) === 'pull' && <path className="pull" d="M160 14L250 82M250 14L160 82" />}
        </svg>}
        {!thumb && zone >= 0 && <Chips legend={p.name} all={p.says.map(([n]) => n)} on={[]} onPick={answer} />}
        {!thumb && fate && !old && <Btn main onClick={hang}>{fate === 'good' ? '걸고 다음 큐' : fate === 'fix' ? '손볼 칸에 두고 다음 큐' : '빼 두고 다음 큐'}</Btn>}
        {!thumb && old?.fate === 'fix' && <Btn main onClick={() => go(() => { const l = { ...log, [no]: { fate: 'good' as Fate, todo: old.todo.map((x) => `${x} 했음`) } }; setLog(l); })}>손보고 다시 걸었어요</Btn>}
        {!thumb && old && <Btn onClick={() => go(() => move(log))}>{Object.keys(log).length < count ? '살피던 큐로' : '모두 보기'}</Btn>}
        {end && list.length > 0 && <ul className="sd-bag" aria-label="손보거나 뺀 큐">{list.map(([n, v]) => <li key={n} data-bad={v.fate === 'pull' ? '' : undefined}><b>{n}번, {NAME[v.fate]}</b><span>{v.todo.join(', ')}</span></li>)}</ul>}
        {!thumb && end && !sent && list.length > 0 && <><Fail on={send.failed}>보내지 못했어요. 뺀 큐는 그대로 두면 돼요</Fail><Go send={send} demo={keep(demo)} label="손볼 것 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go(() => setSent(true)))} /></>}
        {!thumb && <ul className="bw-rack" aria-label="큐 걸이">{Array.from({ length: count }, (_, i) => i + 1).map((n) => <li key={n}><button data-fate={log[n]?.fate} aria-pressed={no === n} disabled={!log[n] && no !== n} aria-label={`${n}번, ${log[n] ? NAME[log[n].fate] : '아직'}`} onClick={() => go(() => { setNo(n); setSent(false); if (log[n]) { setFate(null); setK(0); setTodo([]); } })}><b>{n}</b><small>{log[n] ? NAME[log[n].fate] : '아직'}</small></button></li>)}</ul>}
        <Hush thumb={thumb}>{`${say} ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 당구대 천 손질 ── */

type ClothStep = 'brush' | 'vac' | 'balls' | 'rails' | 'done' | 'saved' | 'blot' | 'dry' | 'torn' | 'told';
const JOBS: [ClothStep, string][] = [['brush', '솔질'], ['vac', '빨아들이기'], ['balls', '공 닦기'], ['rails', '테두리 닦기']];
const SPOTS = ['왼쪽 위', '가운데 위', '오른쪽 위', '왼쪽 아래', '가운데 아래', '오른쪽 아래'];

/** 솔질은 한 방향으로만 한다. 쏟은 것은 문지르지 않고 눌러 뺀다. */
export function ClothCare({ thumb = false, no = 5, rows = 5, last = '어제' }: P & { no?: number; /** 솔질할 줄 */ rows?: number; /** 마지막으로 한 때 */ last?: string } = {}) {
  const [step, setStep] = useState<ClothStep>('brush');
  const [n, setN] = useState(0);
  const [dry, setDry] = useState(false);
  const [spot, setSpot] = useState('');
  const [back, setBack] = useState<ClothStep>('brush');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((['vac', 'balls', 'rails', 'done', 'saved', 'blot', 'dry', 'torn', 'told'].includes(s) ? s : s === 'failed' ? 'done' : 'brush') as ClothStep); setN(s === 'half' ? 3 : s === 'normal' || s === 'offline' ? 0 : rows); setDry(false); setSpot(s === 'told' ? SPOTS[4] : ''); setBack('brush'); send.reset(); });
  const send = useSend(demo, title);
  const at = JOBS.findIndex(([x]) => x === step);
  const say = { brush: `${n + 1}번째 줄을 솔질해요`, vac: '약하게 빨아들여요', balls: '공을 닦아요', rails: '테두리를 닦아요', done: `${no}번 손질을 마쳤어요`, saved: '적었어요', blot: '흰 천으로 눌러요', dry: '마를 때까지 비워 둬요', torn: '어디가 찢어졌나요?', told: '천 가는 곳에 맡겼어요' }[step];
  const sub = { brush: '왼쪽에서 오른쪽으로만 해요. 둥글게 문지르지 않아요', vac: '솔질한 방향으로 천천히 밀어요', balls: '따뜻한 물과 순한 세제로 닦고 다 말려요', rails: '마른 천으로 닦아요. 천에는 물을 뿌리지 않아요', done: '손님을 받아도 돼요', saved: `오늘 ${no}번을 손질했어요`, blot: '문지르지 않아요. 물기가 안 묻어날 때까지 천을 바꿔요', dry: '젖은 채로 치면 천이 상해요. 손등으로 만져 봐요', torn: '그림에서 자리를 골라요', told: `${josa(spot || SPOTS[4], '이/가')} 찢어졌다고 적었어요` }[step];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setN(n); setDry(dry); setSpot(spot); setBack(back); } f(); send.reset(); see(title); };
  const h = 100 / rows, aside = ['blot', 'dry', 'torn', 'told'].includes(step), again = () => go(() => { setStep('brush'); setN(0); setDry(false); setSpot(''); setBack('brush'); });
  const x = SPOTS.indexOf(spot);
  return (
    <States demo={demo} thumb={thumb} more={{ half: '솔질하는 중', vac: '빨아들이기', balls: '공 닦기', rails: '테두리', done: '마침', saved: '적음', blot: '쏟음', dry: '말리기', torn: '찢어짐', told: '맡김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={aside ? `${no}번 당구대` : `${no}번 당구대, 마지막 손질 ${last}`} title={say} sub={sub} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 148" role="img" aria-label={step === 'brush' ? `당구대 그림. ${rows}줄 가운데 ${n}줄을 했어요. 왼쪽에서 오른쪽으로` : '당구대 그림'}>
          <rect className={step === 'rails' ? 'shelf' : 'wall2'} x="6" y="6" width="408" height="136" rx="12" /><rect className="keys" x="26" y="24" width="368" height="100" />
          {!aside && step !== 'balls' && Array.from({ length: rows }, (_, i) => <g key={i}>{(i < n || step !== 'brush') && <rect className="bw-done" x="28" y={25 + i * h} width="364" height={h - 2} />}{step === 'brush' && i >= n && <path className={i === n ? 'arrow' : 'bw-way'} d={`M60 ${24 + (i + .5) * h}H350M${338} ${24 + (i + .5) * h - 7}L352 ${24 + (i + .5) * h}L338 ${24 + (i + .5) * h + 7}`} />}</g>)}
          {step === 'balls' && [130, 210, 290].map((c) => <circle key={c} className="bw-ball" cx={c} cy="74" r="20" />)}
          {['blot', 'dry'].includes(step) && <path className="bw-wet" d="M170 74Q172 44 208 46Q250 44 254 72Q260 102 218 104Q168 106 170 74Z" />}
          {x >= 0 && <path className="pull" d={`M${70 + (x % 3) * 122} ${38 + (x > 2 ? 46 : 0)}L${88 + (x % 3) * 122} ${50 + (x > 2 ? 46 : 0)}L${80 + (x % 3) * 122} ${56 + (x > 2 ? 46 : 0)}L${104 + (x % 3) * 122} ${68 + (x > 2 ? 46 : 0)}`} />}
        </svg>
        {!thumb && !aside && at >= 0 && <ol className="pr-steps" aria-label="차례">{JOBS.map(([j, name], i) => <li key={j} aria-current={i === at ? 'step' : undefined} data-past={i < at ? '' : undefined}><span>{name}</span>{i < at ? <small>했음</small> : j === 'brush' ? <small>{`${n}/${rows}줄`}</small> : null}</li>)}</ol>}
        {!thumb && step === 'brush' && <div className="gy-two"><Btn main onClick={() => go(() => { setN(n + 1); if (n + 1 >= rows) setStep('vac'); })}>이 줄 했어요</Btn>{n > 0 && <Btn onClick={() => go(() => setN(n - 1))}>앞 줄 다시</Btn>}</div>}
        {!thumb && step === 'vac' && <Btn main onClick={() => go(() => setStep('balls'))}>빨아들였어요</Btn>}
        {!thumb && step === 'balls' && <><Check on={dry} onFlip={() => setDry(!dry)} title="공이 다 말랐어요" note="젖은 공을 올리면 천이 젖어요" /><Btn main off={!dry} onClick={() => go(() => setStep('rails'))}>공을 올렸어요</Btn></>}
        {!thumb && step === 'rails' && <Btn main onClick={() => go(() => setStep('done'))}>닦았어요</Btn>}
        {!thumb && step === 'done' && <><Fail on={send.failed}>적지 못했어요. 손님은 받아도 돼요</Fail><Go send={send} demo={keep(demo)} label="손질한 것 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('saved')))} /></>}
        {!thumb && step === 'blot' && <Btn main onClick={() => go(() => setStep('dry'))}>물기가 안 묻어나요</Btn>}
        {!thumb && step === 'dry' && <Btn main onClick={() => go(() => setStep(back))}>다 말랐어요</Btn>}
        {!thumb && step === 'torn' && <><Chips legend="찢어진 곳" all={SPOTS} on={[spot]} onPick={setSpot} /><Btn main off={!spot} onClick={() => go(() => setStep('told'))}>적고 맡기기</Btn></>}
        {!thumb && ['saved', 'told'].includes(step) && <Btn onClick={again}>다른 당구대 보기</Btn>}
        {!thumb && !aside && step !== 'saved' && <div className="gy-two"><Btn onClick={() => go(() => { setBack(step); setStep('blot'); })}>음료를 쏟았어요</Btn><Btn onClick={() => go(() => { setBack(step); setSpot(''); setStep('torn'); })}>찢어진 곳이 있어요</Btn></div>}
        {!thumb && step === 'torn' && <Btn onClick={() => go(() => { setSpot(''); setStep(back); })}>돌아가기</Btn>}
      </div>
    </States>
  );
}

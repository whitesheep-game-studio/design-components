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

/*
 * WSDS 1.56.0 PC방 8종.
 * 가게와 자리, 요금은 지어낸 예시다. 정한 때와 살필 시간, 나를 수, 보는 차례는 가게가 정하고 앱이 넘긴다.
 * 손님의 이름과 화면, 하는 게임은 어디에도 보이지 않는다. 오늘은 2026년 12월 29일 화요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main }: { children: ReactNode; onClick: () => void; main?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ label }: { label: string }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => e.preventDefault()}>{label}</a>;

const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);
/** 오늘 0시부터 센 분. 자정을 넘으면 내일이라고 쓰고 밤 12시대는 그대로 밤이라고 쓴다. */
const clock = (m: number) => { const d = m % 1440, h = Math.floor(d / 60); return `${m >= 1440 && h ? '내일 ' : ''}${h === 0 ? '밤' : h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${d % 60 ? ` ${d % 60}분` : ''}`; };
const Step = ({ label, n, unit, by = 1, min = 0, max = 99, onChange }: { label: string; n: number; unit: string; by?: number; min?: number; max?: number; onChange: (n: number) => void }) => <ul className="fm-count" aria-label={label}><li><b>{label}</b><button className="wc-btn is-outline" aria-label={`${label} 줄이기`} disabled={n <= min} onClick={() => onChange(Math.max(min, n - by))}>−</button><output aria-label={label}>{n}{unit}</output><button className="wc-btn is-outline" aria-label={`${label} 늘리기`} disabled={n >= max} onClick={() => onChange(Math.min(max, n + by))}>+</button></li></ul>;

/* ── 자리 현황 ── */

export type SeatKind = 'free' | 'use' | 'call' | 'clean' | 'broken';
export type Seat = { no: number; kind: SeatKind; /** 남은 시간(분) */ left?: number; /** 기다린 시간(분) */ wait?: number; /** 알렸거나 맡긴 자리 */ told?: boolean };
const SEATS: Seat[] = [
  { no: 1, kind: 'use', left: 95 }, { no: 2, kind: 'free' }, { no: 3, kind: 'use', left: 40 }, { no: 4, kind: 'use', left: 6 }, { no: 5, kind: 'broken' },
  { no: 6, kind: 'use', left: 210 }, { no: 7, kind: 'call', left: 80, wait: 3 }, { no: 8, kind: 'free' }, { no: 9, kind: 'use', left: 55 }, { no: 10, kind: 'clean', wait: 12 },
  { no: 11, kind: 'use', left: 130 }, { no: 12, kind: 'call', left: 25, wait: 1 }, { no: 13, kind: 'clean', wait: 4 }, { no: 14, kind: 'use', left: 70 }, { no: 15, kind: 'free' },
  { no: 16, kind: 'use', left: 33 }, { no: 17, kind: 'free' }, { no: 18, kind: 'use', left: 18 }, { no: 19, kind: 'use', left: 300 }, { no: 20, kind: 'free' },
];
const LOOK = ['전체', '할 일', '빈자리'];

/** 급한 자리를 하나만 앞에 둔다. 치우지 않은 자리와 고장 난 자리는 빈자리가 아니다. */
export function PcSeats({ thumb = false, seats = SEATS, soon = 10 }: P & { seats?: Seat[]; /** 이만큼 남으면 곧 끝난다고 본다 */ soon?: number } = {}) {
  const [all, setAll] = useState(seats);
  const [no, setNo] = useState(0);
  const [look, setLook] = useState(LOOK[0]);
  const title = useRef<HTMLHeadingElement>(null);
  const calm = (list: Seat[]) => list.map((s): Seat => (s.kind === 'call' ? { ...s, kind: 'use' } : s.kind === 'clean' ? { no: s.no, kind: 'free' } : { ...s, told: true }));
  const demo = useDemoState((s) => { setAll(s === 'calm' ? calm(seats) : s === 'full' ? calm(seats).map((x): Seat => (x.kind === 'free' ? { no: x.no, kind: 'use', left: 60 } : x)) : s === 'broken' ? seats.map((x): Seat => (x.kind === 'call' ? { ...x, kind: 'use' } : x)) : seats); setNo(s === 'picked' ? 2 : 0); setLook(s === 'filter' ? LOOK[1] : LOOK[0]); send.reset(); });
  const send = useSend(demo, title);
  const rank = (s: Seat) => (s.kind === 'call' ? 0 : s.told ? 9 : s.kind === 'broken' ? 1 : s.kind === 'use' && (s.left ?? 0) <= soon ? 2 : s.kind === 'clean' ? 3 : 9);
  const jobs = all.filter((s) => rank(s) < 9).sort((a, b) => rank(a) - rank(b) || (b.wait ?? 0) - (a.wait ?? 0) || (a.left ?? 0) - (b.left ?? 0)), free = all.filter((s) => s.kind === 'free').length;
  const s = all.find((x) => x.no === no) ?? jobs[0], r = s ? rank(s) : 9;
  const word = (x: Seat) => (x.kind === 'free' ? '비었음' : x.kind === 'call' ? '부름' : x.kind === 'clean' ? '치울 곳' : x.kind === 'broken' ? '고장' : span(x.left ?? 0));
  const say = !s ? (free ? '급한 자리가 없어요' : '자리가 꽉 찼어요') : r === 0 ? `${s.no}번이 불러요` : s.kind === 'broken' ? (s.told ? `${s.no}번은 수리를 기다려요` : `${s.no}번이 고장 났어요`) : r === 2 ? `${s.no}번이 ${s.left}분 남았어요` : s.kind === 'clean' ? `${s.no}번을 치워요` : s.kind === 'free' ? `${s.no}번은 비었어요` : `${s.no}번은 쓰는 중이에요`;
  const sub = !s ? (free ? `빈자리는 ${free}곳이에요` : '새 손님에게 기다릴지 물어봐요') : r === 0 ? `${s.wait}분 기다렸어요` : s.kind === 'broken' ? '빈자리로 세지 않아요' : r === 2 ? '더 쓸지 자리에서 물어봐요' : s.kind === 'clean' ? `손님이 간 지 ${s.wait}분 됐어요` : s.kind === 'free' ? '바로 앉을 수 있어요' : `${span(s.left ?? 0)} 남았어요`;
  const act = !s ? '' : r === 0 ? '다녀왔어요' : r === 1 ? '수리를 맡겼어요' : r === 2 ? '물어봤어요' : s.kind === 'clean' ? '치웠어요' : '';
  const done = () => { if (demo.state !== 'normal') demo.back(); setAll(all.map((x): Seat => (x.no !== s?.no ? x : r === 0 ? { ...x, kind: 'use' } : x.kind === 'clean' ? { no: x.no, kind: 'free' } : { ...x, told: true }))); setNo(0); setLook(look); send.reset(); see(title); };
  const dim = (x: Seat) => (look === LOOK[1] ? rank(x) > 8 : look === LOOK[2] ? x.kind !== 'free' : false);
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '빈자리 누름', broken: '고장이 먼저', filter: '할 일만', calm: '급한 일 없음', full: '꽉 참' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={no && s ? '누른 자리' : jobs.length ? `먼저 할 일, 모두 ${jobs.length}곳` : '지금 가게'} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 자리예요. 남은 시간은 달라졌을 수 있어요." />
        {!thumb && act && <><Fail on={send.failed}>적지 못했어요. 자리에는 다녀와도 돼요</Fail><Go send={send} demo={keep(demo)} label={act} busy="적는 중" again="다시 적기" onGo={() => send.go(done)} /></>}
        {!thumb && no > 0 && jobs.length > 0 && jobs[0].no !== no && <Btn onClick={() => { setNo(0); send.reset(); see(title); }}>먼저 할 일 보기</Btn>}
        {!thumb && <Chips legend="골라 보기" all={LOOK} on={[look]} onPick={setLook} />}
        <ul className="pr-map" aria-label="자리">{all.map((x) => <li key={x.no}><button data-kind={rank(x) === 2 ? 'soon' : x.kind} data-dim={dim(x) ? '' : undefined} aria-pressed={s?.no === x.no} aria-label={`${x.no}번, ${x.kind === 'use' ? `쓰는 중, ${word(x)} 남음` : word(x)}`} tabIndex={thumb ? -1 : undefined} onClick={() => { setNo(x.no); send.reset(); see(title); }}><b>{x.no}</b><small>{word(x)}</small></button></li>)}</ul>
        <Kv rows={[['빈자리', `${free}곳`], ['쓰는 중', `${all.filter((x) => x.kind === 'use' || x.kind === 'call').length}곳`]]} />
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 시간 넣기 ── */

export type Plan = { name: string; h: number; won: number };
const PLANS: Plan[] = [{ name: '1시간', h: 1, won: 1500 }, { name: '3시간', h: 3, won: 4000 }, { name: '6시간', h: 6, won: 7500 }, { name: '10시간', h: 10, won: 11000 }];
export type Bundle = { won: number; h: number; list: Plan[] };
/** 쓸 시간을 채우는 가장 싼 묶음. 값이 같으면 시간이 긴 쪽, 그다음은 장수가 적은 쪽. */
export const cheapest = (want: number, plans: Plan[]): Bundle => {
  const memo: Bundle[] = [{ won: 0, h: 0, list: [] }];
  for (let w = 1; w <= want; w++) memo[w] = plans.map((p) => { const b = memo[Math.max(0, w - p.h)]; return { won: b.won + p.won, h: b.h + p.h, list: [...b.list, p] }; }).sort((a, b) => a.won - b.won || b.h - a.h || a.list.length - b.list.length)[0];
  return memo[want];
};
const WHO = ['어른', '청소년'];
type TopStep = 'plan' | 'paid' | 'using' | 'undone';

/** 가장 싼 묶음과 끝나는 때를 넣기 전에 보인다. */
export function TimeTopup({ thumb = false, plans = PLANS, now = 1110, left = 40, end = 1320 }: P & { plans?: Plan[]; now?: number; /** 남은 시간(분) */ left?: number; /** 청소년이 마치는 때 */ end?: number } = {}) {
  const [want, setWant] = useState(5);
  const [who, setWho] = useState(WHO[0]);
  const [step, setStep] = useState<TopStep>('plan');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setWant(s === 'longer' ? 9 : 5); setWho(s === 'minor' ? WHO[1] : WHO[0]); setStep(['paid', 'using', 'undone'].includes(s) ? (s as TopStep) : 'plan'); send.reset(); });
  const send = useSend(demo, title);
  const best = cheapest(want, plans), names = plans.map((p) => [p.name, best.list.filter((x) => x === p).length] as const).filter(([, n]) => n).map(([n, c]) => `${n} ${c}개`).join(', '), longer = best.h > want;
  const total = left + best.h * 60, stop = now + total, young = who === WHO[1], today = young ? Math.max(0, Math.min(total, end - now)) : total, later = total - today;
  const say = { plan: longer ? `${best.h}시간이 더 싸요` : `${comma(best.won)}원이에요`, paid: `${best.h}시간을 넣었어요`, using: '손님이 쓰고 있어요', undone: '되돌렸어요' }[step];
  const sub = { plan: longer ? `${want}시간보다 길지만 ${comma(best.won)}원이에요` : names, paid: later ? `오늘은 ${span(today)}, 다음에 ${span(later)}` : `${clock(stop)}까지 쓸 수 있어요`, using: '남은 시간의 환불은 점장에게 물어봐요', undone: `${comma(best.won)}원을 돌려줘요` }[step];
  const to = (s: TopStep) => { setStep(s); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setWant(5); setWho(WHO[0]); to('plan'); };
  const x = (m: number) => 20 + (380 * (m - now)) / Math.max(total, young ? end - now : 0);
  return (
    <States demo={demo} thumb={thumb} more={{ longer: '긴 쪽이 쌈', minor: '청소년', paid: '넣음', using: '쓰는 중', undone: '되돌림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'plan' ? `${want}시간 넣기` : '시간 넣기'} title={say} sub={sub} />
        <Off demo={demo} text="값은 볼 수 있지만 이어진 뒤에 넣을 수 있어요." />
        {step !== 'undone' && <svg className="gy-pic pr-pic" viewBox="0 0 420 104" role="img" aria-label={`${clock(now)}부터 ${later ? `${clock(end)}까지 ${span(today)}, 다음에 쓸 시간 ${span(later)}` : `${clock(stop)}까지 ${span(total)}`}`}>
          <rect className="had" x={x(now)} y="36" width={x(now + Math.min(left, today)) - x(now)} height="28" /><rect className="add" x={x(now + Math.min(left, today))} y="36" width={x(now + today) - x(now + Math.min(left, today))} height="28" />
          {later > 0 && <><rect className="late" x={x(end)} y="36" width={x(stop) - x(end)} height="28" /><path className="wall" d={`M${x(end)} 22V78`} /></>}
          <text x="20" y="96">지금</text><text x={later ? x(end) : 400} y="96" textAnchor={later ? 'middle' : 'end'}>{clock(later ? end : stop)}</text>
        </svg>}
        {step !== 'undone' && <Kv rows={[['남은 시간', span(left)], ['넣는 시간', span(best.h * 60)], ...(later ? ([['오늘 쓸 시간', span(today)], ['다음에 쓸 시간', span(later)]] as [string, string][]) : ([['끝나는 때', clock(stop)]] as [string, string][]))]} />}
        {!thumb && step === 'plan' && <div className="fw-asks"><Step label="쓸 시간" n={want} unit="시간" min={1} max={12} onChange={(n) => { setWant(n); send.reset(); }} /><Chips legend="손님은" all={WHO} on={[who]} onPick={(v) => { setWho(v); send.reset(); }} /></div>}
        {later > 0 && step === 'plan' && <Line icon="info">{`청소년은 ${clock(end)}까지 쓸 수 있어요. 남은 시간은 없어지지 않아요.`}</Line>}
        {!thumb && step === 'plan' && <><Fail on={send.failed}>넣지 못했어요. 돈을 받았다면 다시 넣어요</Fail><Go send={send} demo={demo} label={`${comma(best.won)}원 받고 넣기`} busy="넣는 중" again="다시 넣기" onGo={() => send.go(() => to('paid'))} /></>}
        {!thumb && step === 'paid' && <div className="gy-two"><Btn onClick={() => to('undone')}>넣은 것 되돌리기</Btn><Btn onClick={() => to('using')}>쓰기 시작했어요</Btn></div>}
        {!thumb && ['using', 'undone'].includes(step) && <Btn onClick={again}>다음 손님</Btn>}
        <Hush thumb={thumb}>{step === 'plan' ? `${say}. ${sub}. ${later ? `다음에 쓸 시간 ${span(later)}` : `${clock(stop)}까지`}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 밤 10시 청소년 ── */

export type Teen = { no: number; /** 처음 본 때에 남은 시간(분) */ left: number };
const TEENS: Teen[] = [{ no: 3, left: 95 }, { no: 9, left: 25 }, { no: 14, left: 150 }];
const SAW = ['직접 봤어요', '전화로 말했어요'], CARD = ['봤어요. 청소년이 아니에요', '청소년이에요', '신분증이 없어요'];
type TeenStep = 'watch' | 'guard' | 'door' | 'saved';

/** 미리 두 번, 자리에서 조용히 말한다. 남은 시간은 없애지 않는다. */
export function MinorHours({ thumb = false, teens = TEENS, now = 1280, end = 1320, calls = [30, 10], age = 18, open = 540 }: P & { teens?: Teen[]; now?: number; /** 마치는 때 */ end?: number; /** 몇 분 전에 말할지 */ calls?: number[]; age?: number; /** 청소년이 올 수 있는 때 */ open?: number } = {}) {
  const [at, setAt] = useState(now);
  const [out, setOut] = useState<number[]>([]);
  const [with2, setWith] = useState<number[]>([]);
  const [told, setTold] = useState<string[]>([]);
  const [step, setStep] = useState<TeenStep>('watch');
  const [pick, setPick] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const t = ({ notice: end - 30, told: end - 30, last: end - 10, closing: end, guard: end, phone: end, all: end, failed: end, door: end + 20, nocard: end + 20, saved: end } as Record<string, number>)[s] ?? now; setAt(t); setOut(['all', 'failed', 'door', 'nocard', 'saved'].includes(s) ? teens.map((x) => x.no) : []); setWith([]); setTold(s === 'told' ? teens.map((x) => `0-${x.no}`) : []); setStep(['guard', 'phone'].includes(s) ? 'guard' : ['door', 'nocard'].includes(s) ? 'door' : s === 'saved' ? 'saved' : 'watch'); setPick(s === 'phone' ? SAW[1] : s === 'nocard' ? CARD[2] : ''); send.reset(); });
  const send = useSend(demo, title);
  const rest = (t: Teen) => t.left - (at - now), here = teens.filter((t) => !out.includes(t.no) && !with2.includes(t.no) && rest(t) > 0), over = at >= end;
  const turn = calls.filter((c) => at >= end - c).length - 1, wait = over ? here : turn < 0 ? [] : here.filter((t) => !told.includes(`${turn}-${t.no}`)), t = wait[0], next = turn + 1 < calls.length ? end - calls[turn + 1] : end;
  const say = step === 'saved' ? '오늘 밤 일을 적었어요' : step === 'guard' ? (pick === SAW[1] ? '함께 온 것이 아니에요' : `${t?.no}번 보호자를 봤나요?`) : step === 'door' ? (pick === CARD[0] ? '자리를 열어도 돼요' : pick ? '자리를 열지 않아요' : '신분증을 봐요') : !here.length ? '청소년 손님이 없어요' : over ? `${t?.no}번이 아직 있어요` : t ? `${t.no}번에 가서 말해요` : turn < 0 ? `${clock(next)}에 말해요` : '모두에게 말했어요';
  const sub = step === 'saved' ? '신분증의 번호와 사진은 남기지 않았어요' : step === 'guard' ? (pick === SAW[1] ? '전화만으로는 더 있을 수 없어요. 지금 마쳐요' : '부모님이나 선생님이 자리에 함께 있어야 해요') : step === 'door' ? (pick === CARD[0] ? '봤다는 것과 때만 적어요' : pick ? `${clock(1440 + open)}부터 올 수 있다고 알려요` : `가입할 때 쓴 생일로 정하지 않아요. ${age}세 미만과 고등학생은 안 돼요`) : !here.length ? (with2.length ? `${with2.join(', ')}번은 보호자와 함께 있어요` : `${clock(end)} 전에 모두 마쳤어요`) : over ? `지금 마쳐요. 남은 ${span(rest(t))}은 다음에 써요` : t ? `${clock(end)}까지라고 조용히 말해요. 방송으로 부르지 않아요` : turn < 0 ? `지금 ${here.length}명이 있어요` : `${clock(next)}에 ${next === end ? '남은 자리를 봐요' : '한 번 더 말해요'}`;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setAt(at); setOut(out); setWith(with2); setTold(told); setStep(step); setPick(pick); } f(); send.reset(); see(title); };
  const again = () => go(() => { setAt(now); setOut([]); setWith([]); setTold([]); setStep('watch'); setPick(''); });
  return (
    <States demo={demo} thumb={thumb} more={{ notice: '30분 전', told: '모두 말함', last: '10분 전', closing: '정한 때', guard: '보호자 묻기', phone: '전화만 함', all: '모두 나감', door: '새 손님', nocard: '신분증 없음', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'door' ? `${clock(at)}, 새로 온 손님` : over ? `${clock(at)}, 마칠 때` : `${clock(at)}, ${span(end - at)} 남음`} title={say} sub={sub} />
        <Off demo={demo} text="이 화면의 때와 자리는 그대로 맞아요. 적은 것은 이어지면 보내요." />
        {step === 'watch' && here.length > 0 && <ul className="sd-bag" aria-label="청소년 자리">{here.map((x) => <li key={x.no} data-bad={over ? '' : undefined}><b>{x.no}번</b><span>{over ? `${span(rest(x))} 남겨 두기` : turn >= 0 && told.includes(`${turn}-${x.no}`) ? '말했음' : rest(x) <= end - at ? `${clock(at + rest(x))}에 끝남` : `${span(rest(x) - (end - at))}은 다음에`}</span></li>)}</ul>}
        {!thumb && step === 'watch' && t && !over && <div className="gy-two"><Btn main onClick={() => go(() => setTold([...told, `${turn}-${t.no}`]))}>말했어요</Btn><Btn onClick={() => go(() => setOut([...out, t.no]))}>지금 나갔어요</Btn></div>}
        {!thumb && step === 'watch' && t && over && <div className="gy-two"><Btn main onClick={() => go(() => setOut([...out, t.no]))}>마쳤어요</Btn><Btn onClick={() => go(() => { setStep('guard'); setPick(''); })}>보호자와 있대요</Btn></div>}
        {!thumb && step === 'watch' && !t && here.length > 0 && <Btn onClick={() => go(() => setAt(next))}>{`${clock(next)} 화면 보기`}</Btn>}
        {!thumb && step === 'guard' && <Chips legend="보호자를" all={SAW} on={[pick]} onPick={(v) => { if (v === SAW[0]) go(() => { if (t) setWith([...with2, t.no]); setStep('watch'); setPick(''); }); else { setPick(v); see(title); } }} />}
        {!thumb && step === 'guard' && pick && <Btn main onClick={() => go(() => { if (t) setOut([...out, t.no]); setStep('watch'); setPick(''); })}>마쳤어요</Btn>}
        {!thumb && step === 'watch' && !here.length && <><Fail on={send.failed}>적지 못했어요. 손님은 이미 보냈어요</Fail><Go send={send} demo={keep(demo)} label="오늘 밤 일 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('saved')))} /><Btn onClick={() => go(() => { setStep('door'); setPick(''); setAt(Math.max(at, end)); })}>새 손님이 왔어요</Btn></>}
        {!thumb && step === 'door' && <Chips legend="신분증은" all={CARD} on={[pick]} onPick={(v) => { setPick(v); see(title); }} />}
        {!thumb && step === 'door' && pick && <Btn main onClick={() => go(() => { setStep('watch'); setPick(''); })}>{pick === CARD[0] ? '자리를 열었어요' : '알리고 보냈어요'}</Btn>}
        {!thumb && step === 'saved' && <Btn onClick={again}>처음부터 보기</Btn>}
        <Hush thumb={thumb}>{step === 'watch' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 자리 옮기기 ── */

export type Spot = { no: number; /** 한 시간 값 */ won: number; why?: string };
const SPOTS: Spot[] = [{ no: 8, won: 1500 }, { no: 21, won: 2000 }, { no: 30, won: 1000 }, { no: 12, won: 1500, why: '치울 곳' }, { no: 5, won: 1500, why: '고장' }];
const CAUSE = ['손님이 원해서', '가게 탓이에요'];

/** 옮기기 전에 시간이 어떻게 되는지 보인다. 가게 탓이면 줄이지 않는다. */
export function SeatMove({ thumb = false, from = 7, won = 1500, left = 90, spots = SPOTS, order = '라면 1개' }: P & { from?: number; won?: number; left?: number; spots?: Spot[]; /** 아직 나가지 않은 주문 */ order?: string } = {}) {
  const [cause, setCause] = useState(CAUSE[0]);
  const [no, setNo] = useState(0);
  const [gone, setGone] = useState<number[]>([]);
  const [kept, setKept] = useState(false);
  const [okay, setOkay] = useState(false);
  const [done, setDone] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setCause(s === 'ours' ? CAUSE[1] : CAUSE[0]); setNo(({ same: 8, failed: 8, dearer: 21, ours: 21, cheaper: 30, done: 8 } as Record<string, number>)[s] ?? 0); setGone(s === 'taken' ? [8] : []); setKept(['failed', 'done'].includes(s)); setOkay(false); setDone(s === 'done'); send.reset(); });
  const send = useSend(demo, title);
  const s = spots.find((x) => x.no === no && !gone.includes(no)), ours = cause === CAUSE[1], mins = !s || ours ? left : Math.ceil((left * won) / s.won), less = mins < left, more = mins > left, ready = !!s && kept && (!less || okay);
  const say = done && s ? `${s.no}번으로 옮겼어요` : !s ? (gone.length ? `${gone.at(-1)}번에 다른 손님이 앉았어요` : '옮길 자리를 골라요') : less ? `${span(mins)}으로 줄어요` : more ? `${span(mins)}으로 늘어요` : `${span(mins)} 그대로예요`;
  const sub = done && s ? `${from}번은 치울 곳으로 바꿨어요` : !s ? (gone.length ? '아직 옮기지 않았어요. 다른 자리를 골라요' : `지금 ${from}번, ${span(left)} 남았어요`) : less ? `${s.no}번은 한 시간에 ${comma(s.won)}원이에요. 손님에게 먼저 물어봐요` : more ? `${s.no}번은 한 시간에 ${comma(s.won)}원이에요` : ours && s.won !== won ? '가게 탓이라 값이 달라도 줄이지 않아요' : `${s.no}번은 값이 같아요`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setCause(CAUSE[0]); setNo(0); setGone([]); setKept(false); setOkay(false); setDone(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ same: '같은 값', dearer: '비싼 자리', ours: '가게 탓', cheaper: '싼 자리', taken: '누가 앉음', done: '옮김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${from}번 자리 옮기기`} title={say} sub={sub} />
        <Off demo={demo} text="자리가 비었는지 알 수 없어서 이어진 뒤에 옮겨요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 118" role="img" aria-label={s ? `${from}번 ${span(left)}에서 ${s.no}번 ${span(mins)}으로` : `${from}번 ${span(left)}. 옮길 자리는 아직 고르지 않았어요`}>
          <rect className="seat" data-on={done ? undefined : ''} x="4" y="8" width="160" height="102" rx="8" /><rect className="seat" data-on={done ? '' : undefined} data-none={s ? undefined : ''} x="256" y="8" width="160" height="102" rx="8" />
          <path className="arrow" d="M178 59H240M222 42L241 59L222 76" /><text className="no" x="84" y="56" textAnchor="middle">{from}번</text><text x="84" y="90" textAnchor="middle">{done ? '치울 곳' : span(left)}</text>
          <text className="no" x="336" y="56" textAnchor="middle">{s ? `${s.no}번` : '?'}</text>{s && <text x="336" y="90" textAnchor="middle">{span(mins)}</text>}
        </svg>
        {!thumb && !done && <div className="fw-asks"><Chips legend="옮기는 까닭" all={CAUSE} on={[cause]} onPick={(v) => { setCause(v); setOkay(false); send.reset(); }} />
          <fieldset className="tr-set pr-spots"><legend>옮길 자리</legend><div>{spots.map((x) => { const no2 = gone.includes(x.no) ? '손님 있음' : x.why; return <button key={x.no} className="wc-btn is-outline" aria-pressed={no === x.no && !no2} disabled={!!no2} onClick={() => { setNo(x.no); setOkay(false); send.reset(); }}><b>{x.no}번</b><small>{no2 ?? `${comma(x.won)}원`}</small></button>; })}</div></fieldset></div>}
        {s && !done && order && <Line icon="info">{`아직 나가지 않은 ${order}도 ${s.no}번으로 가요.`}</Line>}
        {!thumb && s && !done && <><Check on={kept} onFlip={() => setKept(!kept)} title="하던 것을 저장했대요" note="옮기면 전 자리는 꺼져요" />{less && <Check on={okay} onFlip={() => setOkay(!okay)} title="줄어도 좋대요" note={`${span(left)}에서 ${span(mins)}으로`} />}</>}
        {!thumb && s && !done && <><Fail on={send.failed}>옮기지 못했어요. 지금 자리는 그대로 켜져 있어요</Fail><Go send={send} demo={demo} label={`${s.no}번으로 옮기기`} busy="옮기는 중" again="다시 옮기기" off={!ready} onGo={() => send.go(() => { setDone(true); send.reset(); see(title); })} /></>}
        {!thumb && done && <Btn onClick={again}>다른 자리 옮기기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 자리로 음식 ── */

export type Food = { seat: number; /** 옮기기 전 자리 */ was?: number; name: string; hot?: boolean; /** 기다린 시간(분) */ wait: number };
const FOODS: Food[] = [{ seat: 12, was: 7, name: '라면', hot: true, wait: 9 }, { seat: 9, name: '우동', hot: true, wait: 8 }, { seat: 3, name: '콜라', wait: 6 }, { seat: 15, name: '핫도그', wait: 4 }, { seat: 18, name: '볶음밥', wait: 2 }];
/** 오래 기다린 것부터, 뜨거운 국물은 하나만. */
export const load = (foods: Food[], most: number) => [...foods].sort((a, b) => b.wait - a.wait).reduce<Food[]>((on, f) => (on.length < most && !(f.hot && on.some((x) => x.hot)) ? [...on, f] : on), []);
const HURT = ['안 데었어요', '데었어요'];
type TrayStage = 'load' | 'carry' | 'spill' | 'done';

/** 뜨거운 것은 하나씩, 자판에서 먼 곳에 놓는다. 자리에 없으면 두고 오지 않는다. */
export function SeatTray({ thumb = false, foods = FOODS, most = 3, cool = 20 }: P & { foods?: Food[]; /** 쟁반 하나에 나를 수 */ most?: number; /** 덴 곳을 식히는 시간(분) */ cool?: number } = {}) {
  const [left, setLeft] = useState(foods);
  const [on, setOn] = useState(load(foods, most));
  const [step, setStep] = useState<TrayStage>('load');
  const [back, setBack] = useState('');
  const [warn, setWarn] = useState('');
  const [hurt, setHurt] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setLeft(s === 'done' ? [] : foods); setOn(s === 'done' ? [] : load(foods, most)); setStep(['carry', 'failed'].includes(s) ? 'carry' : ['spill', 'burn', 'wet'].includes(s) ? 'spill' : s === 'done' ? 'done' : 'load'); setBack(s === 'back' ? '라면' : ''); setWarn(s === 'two' ? '뜨거운 국물은 하나씩 날라요' : ''); setHurt(s === 'burn' ? HURT[1] : s === 'wet' ? HURT[0] : ''); send.reset(); });
  const send = useSend(demo, title);
  const line = [...left].sort((a, b) => b.wait - a.wait), f = on[0];
  const say = step === 'done' ? '다 날랐어요' : step === 'spill' ? (!hurt ? '데었는지 먼저 물어요' : hurt === HURT[1] ? '흐르는 찬물에 식혀요' : '자판의 줄을 뽑아요') : step === 'carry' && f ? `${f.seat}번 자리` : warn || (back ? `${josa(back, '을/를')} 다시 가져왔어요` : `${on.length}개를 쟁반에 실어요`);
  const sub = step === 'done' ? '기다리는 주문이 없어요' : step === 'spill' ? (!hurt ? '자판보다 손님이 먼저예요' : hurt === HURT[1] ? `${cool}분 넘게 식혀요. 물집은 터뜨리지 않고 병원에 가도록 권해요` : '하룻밤 완전히 말린 뒤에 써요. 다른 자판으로 바꿔 줘요') : step === 'carry' && f ? `${f.name}${f.was ? `. ${f.was}번에서 옮긴 손님이에요` : ''}` : warn ? '하나를 내려놓고 실어요' : back ? '손님이 돌아왔는지 보고 다시 날라요' : '오래 기다린 것부터예요';
  const go = (g: () => void) => { if (demo.state !== 'normal') { demo.back(); setLeft(left); setOn(on); setStep(step); setHurt(hurt); } setWarn(''); setBack(''); g(); send.reset(); see(title); };
  const put = () => { const rest = left.filter((x) => x !== f), tray = on.slice(1); setLeft(rest); setOn(tray.length ? tray : load(rest, most)); setStep(tray.length ? 'carry' : rest.length ? 'load' : 'done'); };
  const away = () => { const tray = on.slice(1), rest = left; if (f.hot) { setBack(f.name); } if (!f.hot) { put(); return; } setOn(tray.length ? tray : load(rest, most)); setStep(tray.length ? 'carry' : 'load'); };
  const pick = (x: Food) => { send.reset(); setBack(''); if (on.includes(x)) { setWarn(''); setOn(on.filter((y) => y !== x)); } else if (on.length >= most) setWarn(`한 번에 ${most}개까지 실어요`); else if (x.hot && on.some((y) => y.hot)) setWarn('뜨거운 국물은 하나씩 날라요'); else { setWarn(''); setOn(line.filter((y) => y === x || on.includes(y))); } };
  return (
    <States demo={demo} thumb={thumb} more={{ two: '뜨거운 것 둘', carry: '나르는 중', back: '자리에 없었음', spill: '쏟음', burn: '데었음', wet: '자판만 젖음', done: '다 나름' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        {!thumb && step === 'spill' && hurt === HURT[1] && <Call label="많이 데었으면 119" />}
        <Head at={title} over={step === 'spill' ? '음식을 쏟았을 때' : step === 'carry' ? `쟁반에 ${on.length}개` : `기다리는 주문 ${left.length}개`} title={say} sub={sub} big={step === 'carry' || step === 'spill'} />
        <Off demo={demo} text="받은 주문은 그대로 나를 수 있어요. 새 주문은 이어지면 와요." />
        {step === 'carry' && f && <svg className="gy-pic pr-pic" viewBox="0 0 420 168" role="img" aria-label={`${f.name}은 자판에서 먼 옆 선반에 놓아요`}>
          <rect className="screen" x="92" y="6" width="150" height="70" rx="6" /><path className="foot" d="M167 76V92M140 92H194" /><rect className="keys" x="82" y="112" width="140" height="34" rx="5" /><rect className="keys" x="240" y="110" width="26" height="38" rx="13" /><path className="desk" d="M20 158H400" />
          <rect className="shelf" x="300" y="92" width="100" height="56" rx="6" /><path className="bowl" d="M318 108H382Q380 138 350 138Q320 138 318 108Z" />{f.hot && <path className="steam" d="M334 98q-9 -8 0 -16t0 -16M352 98q-9 -8 0 -16t0 -16M370 98q-9 -8 0 -16t0 -16" />}<text x="350" y="40" textAnchor="middle">옆 선반</text>
        </svg>}
        {!thumb && step === 'load' && <div className="pr-list" role="group" aria-label="쟁반에 실을 것">{line.map((x) => <Check key={`${x.seat}${x.name}`} on={on.includes(x)} onFlip={() => pick(x)} title={`${x.seat}번 ${x.name}`} note={`${x.wait}분 기다림${x.was ? `, ${x.was}번에서 옮김` : ''}`} end={x.hot ? <em className="pr-hot">뜨거움</em> : undefined} />)}</div>}
        {!thumb && step === 'load' && on.length > 0 && <Btn main onClick={() => go(() => setStep('carry'))}>{`${on.length}개를 실었어요`}</Btn>}
        {!thumb && step === 'carry' && f && <><Fail on={send.failed}>적지 못했어요. 음식은 놓고 와도 돼요</Fail><Go send={send} demo={keep(demo)} label="옆 선반에 놓았어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(put))} /><Btn onClick={() => go(away)}>{f.hot ? '자리에 없어서 가져가요' : '자리에 없어서 두고 가요'}</Btn></>}
        {!thumb && step === 'spill' && !hurt && <Chips legend="손님은" all={HURT} on={[]} onPick={(v) => { setHurt(v); see(title); }} />}
        {!thumb && step === 'spill' && hurt === HURT[1] && <Btn main onClick={() => go(() => setHurt(HURT[0]))}>식히고 있어요. 다음은</Btn>}
        {!thumb && step === 'spill' && hurt === HURT[0] && <Btn main onClick={() => go(() => { setHurt(''); setStep(left.length ? 'load' : 'done'); setOn(load(left, most)); })}>뽑고 바꿨어요</Btn>}
        {!thumb && step === 'done' && <Btn onClick={() => go(() => { setLeft(foods); setOn(load(foods, most)); setStep('load'); })}>처음부터 보기</Btn>}
        {!thumb && ['load', 'carry'].includes(step) && <button className="wc-btn is-danger-line tw-start" onClick={() => go(() => { setHurt(''); setStep('spill'); })}>쏟았어요</button>}
        <Hush thumb={thumb}>{step === 'load' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── PC 고장 ── */

export type Trouble = { name: string; /** 먼저 뽑아야 하는 일 */ risk?: boolean; /** 보는 차례 */ steps: [string, string][] };
const TROUBLES: Trouble[] = [
  { name: '화면이 안 나와요', steps: [['화면이 켜졌는지 봐요', '화면 아래 불이 들어오는지 봐요'], ['화면 줄을 다시 꽂아요', '화면 쪽과 PC 쪽을 둘 다 봐요'], ['PC를 다시 켜요', '다 꺼진 뒤에 켜요']] },
  { name: '멈췄어요', steps: [['PC를 다시 켜요', '다 꺼진 뒤에 켜요'], ['인터넷 줄을 다시 꽂아요', 'PC 뒤쪽이에요']] },
  { name: '소리가 안 나요', steps: [['헤드셋 줄을 다시 꽂아요', '끝까지 꽂혔는지 봐요'], ['다른 헤드셋을 꽂아요', '소리가 나면 헤드셋을 바꿔요'], ['PC를 다시 켜요', '다 꺼진 뒤에 켜요']] },
  { name: '타는 냄새가 나요', risk: true, steps: [] },
  { name: '음료가 들어갔어요', risk: true, steps: [] },
];
type FaultStep = 'ask' | 'pull' | 'move' | 'try' | 'test' | 'mark' | 'open' | 'sent';

/** 위험하면 뽑는 일이 먼저, 아니면 손님을 옮기는 일이 먼저다. */
export function PcFault({ thumb = false, no = 14, troubles = TROUBLES, stop = 1150, now = 1158, unit = 10, free = [8, 15, 20] }: P & { no?: number; troubles?: Trouble[]; /** 멈춘 때 */ stop?: number; now?: number; /** 돌려주는 시간의 단위(분) */ unit?: number; free?: number[] } = {}) {
  const [name, setName] = useState('');
  const [step, setStep] = useState<FaultStep>('ask');
  const [to, setTo] = useState(0);
  const [k, setK] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(['smell', 'riskmark'].includes(s) ? troubles[3].name : s === 'normal' || s === 'offline' ? '' : troubles[0].name); setStep((({ smell: 'pull', move: 'move', failed: 'move', try: 'try', test: 'test', mark: 'mark', riskmark: 'mark', open: 'open', sent: 'sent' }) as Record<string, FaultStep>)[s] ?? 'ask'); setTo(['move', 'normal', 'offline', 'smell'].includes(s) ? 0 : free[0]); setK(s === 'mark' || s === 'sent' ? troubles[0].steps.length : 0); send.reset(); });
  const send = useSend(demo, title);
  const t = troubles.find((x) => x.name === name), give = Math.ceil((now - stop) / unit) * unit, tried = t ? t.steps.slice(0, k) : [];
  const say = step === 'ask' ? '무슨 일인지 골라요' : step === 'pull' ? '콘센트에서 뽑아요' : step === 'move' ? (to ? `${to}번으로 옮기고 ${give}분을 더해요` : '손님을 먼저 옮겨요') : step === 'try' ? t?.steps[k]?.[0] ?? '' : step === 'test' ? '직접 켜 봐요' : step === 'mark' ? '고장 표시를 하고 맡겨요' : step === 'open' ? `${no}번을 다시 열었어요` : '수리를 맡겼어요';
  const sub = step === 'ask' ? `${no}번이 ${clock(stop)}에 불렀어요` : step === 'pull' ? '젖은 손으로 만지지 않아요. 다시 켜 보지 않아요' : step === 'move' ? `${clock(stop)}부터 ${now - stop}분 멈췄어요. 올려서 ${give}분이에요` : step === 'try' ? t?.steps[k]?.[1] ?? '' : step === 'test' ? '화면과 소리, 자판이 다 되면 자리를 열어요' : step === 'mark' ? (t?.risk ? '뽑은 채로 두고 손님을 앉히지 않아요' : '본체는 열지 않아요. 해 본 일을 함께 보내요') : step === 'open' ? '손님을 앉혀도 돼요' : `${no}번은 고칠 때까지 빈자리로 세지 않아요`;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setName(name); setStep(step); setTo(to); setK(k); } f(); send.reset(); see(title); };
  const again = () => go(() => { setName(''); setStep('ask'); setTo(0); setK(0); });
  return (
    <States demo={demo} thumb={thumb} more={{ smell: '타는 냄새', move: '손님 옮기기', try: '보는 중', test: '켜 보기', mark: '낫지 않음', riskmark: '뽑아 둠', open: '다시 엶', sent: '맡김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${no}번${t ? `, ${t.name}` : ''}`} title={say} sub={sub} big={step === 'pull'} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 옮기기와 맡기기는 이어지면 보내요." />
        {!thumb && step === 'ask' && <fieldset className="tr-set pr-troubles"><legend>무슨 일</legend><div>{[...troubles].sort((a, b) => Number(!!b.risk) - Number(!!a.risk)).map((x) => <button key={x.name} className={`wc-btn ${x.risk ? 'is-danger-line' : 'is-outline'}`} onClick={() => go(() => { setName(x.name); setStep(x.risk ? 'pull' : 'move'); })}>{x.name}</button>)}</div></fieldset>}
        {step === 'pull' && <svg className="gy-pic pr-pic" viewBox="0 0 420 120" role="img" aria-label="콘센트에서 줄을 뽑는 그림"><rect className="wall2" x="24" y="14" width="92" height="92" rx="12" /><circle className="hole" cx="54" cy="60" r="8" /><circle className="hole" cx="86" cy="60" r="8" /><path className="pull" d="M196 60H140M158 42L139 60L158 78" transform="rotate(180 168 60)" /><path className="plug" d="M232 48H250M232 72H250M250 32H304Q316 32 316 44V76Q316 88 304 88H250Z" /><path className="wire" d="M316 60H400" /></svg>}
        {!thumb && step === 'pull' && <div className="sd-big"><Btn main onClick={() => go(() => setStep('move'))}>뽑았어요</Btn></div>}
        {!thumb && step === 'pull' && <Line icon="info">연기나 불이 보이면 손님을 내보내고 119에 전화해요.</Line>}
        {!thumb && step === 'move' && <Chips legend="빈자리" all={free.map((n) => `${n}번`)} on={to ? [`${to}번`] : []} onPick={(v) => { setTo(parseInt(v, 10)); send.reset(); }} />}
        {!thumb && step === 'move' && to > 0 && <><Fail on={send.failed}>옮기지 못했어요. 손님을 먼저 앉히고 다시 해요</Fail><Go send={send} demo={keep(demo)} label="옮기고 시간 더하기" busy="옮기는 중" again="다시 하기" onGo={() => send.go(() => go(() => setStep(t?.risk ? 'mark' : 'try')))} /></>}
        {step === 'try' && t && <ol className="pr-steps" aria-label="보는 차례">{t.steps.map(([s], i) => <li key={s} aria-current={i === k ? 'step' : undefined} data-past={i < k ? '' : undefined}><span>{s}</span>{i < k && <small>그대로</small>}</li>)}</ol>}
        {!thumb && step === 'try' && t && <div className="gy-two"><Btn main onClick={() => go(() => setStep('test'))}>나았어요</Btn><Btn onClick={() => go(() => { setK(k + 1); if (k + 1 >= t.steps.length) setStep('mark'); })}>그대로예요</Btn></div>}
        {!thumb && step === 'test' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('open'))}>켜 보니 다 돼요</Btn><Btn onClick={() => go(() => setStep('mark'))}>아직 안 돼요</Btn></div>}
        {['mark', 'sent'].includes(step) && <Kv rows={[['무슨 일', t?.name ?? ''], ['해 본 일', t?.risk ? '콘센트에서 뽑음' : tried.length ? `${tried.length}가지` : '없음'], ['손님', `${to || free[0]}번으로, ${give}분 더함`]]} />}
        {!thumb && step === 'mark' && <><Fail on={send.failed}>보내지 못했어요. 고장 표시는 해 뒀어요</Fail><Go send={send} demo={keep(demo)} label="수리 맡기기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go(() => setStep('sent')))} /></>}
        {!thumb && ['open', 'sent'].includes(step) && <Btn onClick={again}>다른 자리 보기</Btn>}
        <Hush thumb={thumb}>{step === 'move' && to ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 자리 치우기 ── */

const PARTS = ['헤드셋', '자판', '마우스', '책상', '의자'], THING = ['없어요', '있어요'], LOGIN = ['꺼져 있어요', '켜져 있어요'], WHAT = ['지갑', '전화기', '옷', '그 밖'];
type ResetStep = 'look' | 'wipe' | 'dry' | 'open';

/** 두고 간 것과 켜 둔 계정부터 본다. 다 닦고 마른 뒤에만 연다. */
export function SeatReset({ thumb = false, no = 10, parts = PARTS, dry = 3 }: P & { no?: number; parts?: string[]; /** 마르는 데 걸리는 시간(분, 어림) */ dry?: number } = {}) {
  const [thing, setThing] = useState('');
  const [what, setWhat] = useState('');
  const [held, setHeld] = useState(false);
  const [login, setLogin] = useState('');
  const [off, setOff] = useState(false);
  const [ok, setOk] = useState<string[]>([]);
  const [gone, setGone] = useState<string[]>([]);
  const [step, setStep] = useState<ResetStep>('look');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const past = !['normal', 'offline', 'left', 'login'].includes(s); setThing(s === 'left' ? THING[1] : past || s === 'login' ? THING[0] : ''); setWhat(''); setHeld(false); setLogin(s === 'login' ? LOGIN[1] : past ? LOGIN[0] : ''); setOff(false); setOk(s === 'wipe' ? parts.slice(0, 2) : s === 'gone' ? parts.filter((p) => p !== '마우스') : ['dry', 'failed', 'open'].includes(s) ? parts : []); setGone(s === 'gone' ? ['마우스'] : []); setStep(['wipe', 'gone'].includes(s) ? 'wipe' : ['dry', 'failed'].includes(s) ? 'dry' : s === 'open' ? 'open' : 'look'); send.reset(); });
  const send = useSend(demo, title);
  const keepIt = thing === THING[1] && !held, cut = login === LOGIN[1] && !off, looked = !!thing && !!login && !keepIt && !cut, rest = parts.filter((p) => !ok.includes(p)), lack = gone.filter((p) => rest.includes(p));
  const say = step === 'open' ? `${no}번을 열었어요` : step === 'dry' ? '마르면 열어요' : step === 'wipe' ? (rest.length === 0 ? '다 닦았어요' : lack.length === rest.length ? `${josa(lack[0], '을/를')} 채워요` : `${josa(rest.find((p) => !gone.includes(p)) ?? rest[0], '을/를')} 닦아요`) : keepIt ? '두고 간 것을 맡아 둬요' : cut ? '안을 보지 않고 다시 켜요' : looked ? '이제 닦아요' : '두고 간 것부터 봐요';
  const sub = step === 'open' ? '빈자리로 셀게요' : step === 'dry' ? `${dry}분쯤 걸려요. 손으로 만져 봐요` : step === 'wipe' ? (rest.length === 0 ? `${parts.length}곳을 모두 닦았어요` : lack.length === rest.length ? '새것을 가져와 꽂아요. 찾는 일은 나중에 해요' : '물을 뿌리지 않고 천에 묻혀 닦아요') : keepIt ? `${no}번, ${clock(1170)}에 찾았다고 적어요` : cut ? '다시 켜면 손님의 계정이 끊겨요' : looked ? `${parts.length}곳이에요` : `손님이 간 ${no}번 자리예요`;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setThing(thing); setWhat(what); setHeld(held); setLogin(login); setOff(off); setOk(ok); setGone(gone); setStep(step); } f(); send.reset(); see(title); };
  const again = () => go(() => { setThing(''); setWhat(''); setHeld(false); setLogin(''); setOff(false); setOk([]); setGone([]); setStep('look'); });
  const cls = (p: string) => (ok.includes(p) ? 'on' : gone.includes(p) ? 'no' : 'yet');
  return (
    <States demo={demo} thumb={thumb} more={{ left: '두고 간 것', login: '켜 둔 계정', wipe: '닦는 중', gone: '마우스가 없음', dry: '마르는 중', open: '엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${no}번 치우기${step === 'wipe' ? `, ${ok.length}/${parts.length}` : ''}`} title={say} sub={sub} />
        <Off demo={demo} text="치우는 일은 그대로 할 수 있어요. 자리 열기는 이어지면 보내요." />
        <svg className="gy-pic pr-pic pr-desk" viewBox="0 0 420 190" role="img" aria-label={`닦은 곳: ${ok.join(', ') || '없음'}${lack.length ? `. 없는 것: ${lack.join(', ')}` : ''}`}>
          <rect className="screen" x="134" y="6" width="152" height="72" rx="6" /><path className="foot" d="M210 78V92" /><path className={`part ${cls('책상')}`} d="M20 128H400V142H20Z" /><rect className={`part ${cls('자판')}`} x="128" y="100" width="132" height="22" rx="5" /><rect className={`part ${cls('마우스')}`} x="278" y="98" width="24" height="26" rx="12" />
          <path className={`band3 ${cls('헤드셋')}`} d="M42 104V84Q42 48 72 48Q102 48 102 84V104" /><rect className={`part ${cls('헤드셋')}`} x="32" y="90" width="20" height="32" rx="7" /><rect className={`part ${cls('헤드셋')}`} x="92" y="90" width="20" height="32" rx="7" /><path className={`part ${cls('의자')}`} d="M158 154H262Q270 154 270 164V182H150V164Q150 154 158 154Z" />
        </svg>
        {!thumb && step === 'look' && <div className="fw-asks"><Chips legend="두고 간 것" all={THING} on={thing ? [thing] : []} onPick={(v) => { setThing(v); setHeld(false); }} />{keepIt && <><Chips legend="무엇인가요" all={WHAT} on={what ? [what] : []} onPick={setWhat} />{what && <Btn main onClick={() => go(() => setHeld(true))}>적고 맡아 뒀어요</Btn>}</>}
          {thing && !keepIt && <Chips legend="손님 계정" all={LOGIN} on={login ? [login] : []} onPick={(v) => { setLogin(v); setOff(false); }} />}{thing && !keepIt && cut && <Btn main onClick={() => go(() => setOff(true))}>다시 켰어요</Btn>}{looked && <Btn main onClick={() => go(() => setStep('wipe'))}>닦으러 가기</Btn>}</div>}
        {!thumb && step === 'wipe' && <div className="pr-list" role="group" aria-label="닦을 곳">{parts.map((p) => <Check key={p} on={ok.includes(p)} onFlip={() => setOk(flip(ok, p))} title={p} note={gone.includes(p) && !ok.includes(p) ? '없어요. 채우고 눌러요' : undefined} />)}</div>}
        {!thumb && step === 'wipe' && rest.some((p) => p === '헤드셋' || p === '마우스') && <Chips legend="자리에 없는 것" all={['헤드셋', '마우스'].filter((p) => rest.includes(p))} on={gone} onPick={(v) => setGone(flip(gone, v))} />}
        {!thumb && step === 'wipe' && !rest.length && <Btn main onClick={() => go(() => setStep('dry'))}>말리기</Btn>}
        {!thumb && step === 'dry' && <><Fail on={send.failed}>열지 못했어요. 자리는 아직 치울 곳이에요</Fail><Go send={send} demo={keep(demo)} label="말랐어요. 자리 열기" busy="여는 중" again="다시 열기" onGo={() => send.go(() => go(() => setStep('open')))} /></>}
        {!thumb && step === 'open' && <Btn onClick={again}>다른 자리 치우기</Btn>}
        <Hush thumb={thumb}>{step === 'open' ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 오래 앉은 손님 ── */

export type Sitter = { no: number; /** 앉은 시간(분) */ sat: number; /** 마지막으로 본 지(분) */ seen: number };
const SITTERS: Sitter[] = [{ no: 6, sat: 370, seen: 40 }, { no: 11, sat: 620, seen: 130 }, { no: 16, sat: 95, seen: 95 }];
const REPLY = ['괜찮대요', '한쪽 다리가 붓고 아프대요', '숨이 차거나 가슴이 아프대요', '대답이 없어요'];
type SitStep = 'ask' | 'fine' | 'leg' | 'chest' | 'tap' | 'call' | 'breath' | 'press' | 'side' | 'saved';
const URGENT: Partial<Record<SitStep, [string, string]>> = {
  chest: ['119를 불러요', '혼자 두지 않아요. 걷게 하지 않고 편하게 앉혀요'],
  tap: ['어깨를 두드려 불러요', '자는 것으로 보지 않아요. 큰 소리로 불러요'],
  call: ['119와 심장충격기를 부탁해요', '옆 사람을 짚어서 말해요. 없으면 직접 걸어요'],
  breath: ['10초 안에 숨을 봐요', '얼굴과 가슴이 움직이는지 봐요'],
  press: ['가슴 가운데를 눌러요', '5cm 깊이로, 1분에 100번에서 120번이에요'],
  side: ['옆으로 눕히고 지켜봐요', '숨이 멈추면 바로 가슴을 눌러요'],
};

/** 대답을 직접 듣는다. 숨이 차거나 대답이 없으면 119가 먼저다. */
export function LongSit({ thumb = false, sitters = SITTERS, limit = 360, next = 60 }: P & { sitters?: Sitter[]; /** 이보다 오래 앉으면 살핀다 */ limit?: number; /** 다음에 볼 때까지(분) */ next?: number } = {}) {
  const [step, setStep] = useState<SitStep>('ask');
  const [seen, setSeen] = useState<number[]>([]);
  const [how, setHow] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ fine: 'fine', failed: 'fine', leg: 'leg', chest: 'chest', tap: 'tap', call: 'call', breath: 'breath', press: 'press', side: 'side', saved: 'saved' }) as Record<string, SitStep>)[s] ?? 'ask'); setSeen(s === 'none' ? sitters.map((x) => x.no) : []); setHow(s === 'saved' ? '물과 걷기를 권했어요' : ''); send.reset(); });
  const send = useSend(demo, title);
  const due = sitters.filter((s) => s.sat >= limit && !seen.includes(s.no)).sort((a, b) => b.seen - a.seen), s = due[0], hot = URGENT[step], none = !s && step === 'ask';
  const say = none ? '살필 손님이 없어요' : hot ? hot[0] : step === 'ask' ? `${s.no}번에 가서 물어봐요` : step === 'fine' ? '물과 걷기를 권해요' : step === 'leg' ? '오늘 병원에 가도록 권해요' : '적어 뒀어요';
  const sub = none ? `${span(limit)} 넘게 앉은 손님을 모두 봤어요` : hot ? hot[1] : step === 'ask' ? `${span(s.sat)} 앉았고 ${span(s.seen)} 전에 봤어요` : step === 'fine' ? '잠깐 일어나 다리를 움직이면 좋아요. 나가라는 말이 아니에요' : step === 'leg' ? '다리를 주무르지 않아요. 숨이 차면 바로 119를 불러요' : how;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setSeen(seen); setHow(how); } f(); send.reset(); see(title); };
  const to = (x: SitStep) => go(() => setStep(x)), save = (h: string) => go(() => { setHow(h); setStep('saved'); });
  const top = Math.max(limit, s?.sat ?? 0) * 1.05, x = (m: number) => 20 + (380 * m) / top;
  return (
    <States demo={demo} thumb={thumb} more={{ fine: '괜찮음', leg: '다리가 아픔', chest: '숨이 참', tap: '대답 없음', call: '119 부탁', breath: '숨 보기', press: '가슴 누르기', side: '숨을 쉼', saved: '적음', none: '다 봄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        {!thumb && hot && step !== 'tap' && <Call label="119에 전화하기" />}
        <Head at={title} over={none ? '오래 앉은 손님' : s ? `${s.no}번 손님${step === 'ask' && due.length > 1 ? `, 살필 자리 ${due.length}곳` : ''}` : ''} title={say} sub={sub} big={!!hot} />
        <Off demo={demo} text="할 일은 끊겨도 그대로 보여요. 전화는 걸 수 있어요." />
        {step === 'ask' && s && <svg className="gy-pic pr-pic" viewBox="0 0 420 104" role="img" aria-label={`${span(s.sat)} 앉음. 살필 시간은 ${span(limit)}부터`}>
          <rect className="had" x={x(0)} y="34" width={x(Math.min(limit, s.sat)) - x(0)} height="28" /><rect className="over2" x={x(limit)} y="34" width={Math.max(0, x(s.sat) - x(limit))} height="28" /><path className="wall" d={`M${x(limit)} 22V74`} /><circle className="eye" cx={x(s.sat - s.seen)} cy="48" r="11" />
          <text x={x(limit)} y="96" textAnchor="middle">{span(limit)}</text><text x={x(s.sat - s.seen)} y="16" textAnchor="middle">봤음</text>
        </svg>}
        {step === 'press' && <svg className="gy-pic pr-pic" viewBox="0 0 420 140" role="img" aria-label="누운 사람의 가슴 가운데를 두 손으로 누르는 그림"><circle className="body" cx="64" cy="96" r="26" /><path className="body" d="M94 78H300Q318 78 318 96T300 116H94Z" /><path className="hands" d="M160 14L176 66M212 14L196 66" /><rect className="hands2" x="166" y="60" width="40" height="18" rx="8" /><path className="arrow" d="M250 24V62M234 46L250 63L266 46" /></svg>}
        {!thumb && step === 'ask' && s && <Chips legend="괜찮으세요?" all={REPLY} on={[]} onPick={(v) => to((['fine', 'leg', 'chest', 'tap'] as SitStep[])[REPLY.indexOf(v)])} />}
        {!thumb && step === 'fine' && <><Fail on={send.failed}>적지 못했어요. 말은 그대로 전하면 돼요</Fail><Go send={send} demo={keep(demo)} label={`권했어요. ${span(next)} 뒤에 또 보기`} busy="적는 중" again="다시 적기" onGo={() => send.go(() => save(`물과 걷기를 권했어요. ${span(next)} 뒤에 또 봐요`))} /></>}
        {!thumb && step === 'leg' && <div className="gy-two"><Btn main onClick={() => save('병원에 가도록 권했어요. 자주 봐요')}>권했어요</Btn><Btn onClick={() => to('chest')}>숨도 차대요</Btn></div>}
        {!thumb && hot && <div className="gy-two sd-big pr-big">
          {step === 'chest' && <><Btn main onClick={() => save('119를 불러 함께 기다렸어요')}>119가 왔어요</Btn><Btn onClick={() => to('call')}>대답이 없어졌어요</Btn></>}
          {step === 'tap' && <><Btn main onClick={() => to('call')}>그래도 대답이 없어요</Btn><Btn onClick={() => to('ask')}>대답했어요</Btn></>}
          {step === 'call' && <Btn main onClick={() => to('breath')}>부탁했어요</Btn>}
          {step === 'breath' && <><Btn main onClick={() => to('press')}>안 쉬거나 이상해요</Btn><Btn onClick={() => to('side')}>숨을 쉬어요</Btn></>}
          {step === 'press' && <><Btn main onClick={() => save('가슴을 누르며 119를 기다렸어요')}>119가 왔어요</Btn><Btn onClick={() => to('side')}>숨을 쉬어요</Btn></>}
          {step === 'side' && <><Btn main onClick={() => save('옆에서 지켜보며 119를 기다렸어요')}>119가 왔어요</Btn><Btn onClick={() => to('press')}>숨이 멈췄어요</Btn></>}
        </div>}
        {!thumb && step === 'saved' && <Btn onClick={() => go(() => { if (s) setSeen([...seen, s.no]); setStep('ask'); setHow(''); })}>다음 손님 보기</Btn>}
        {!thumb && none && <Btn onClick={() => go(() => setSeen([]))}>처음부터 보기</Btn>}
        <Hush thumb={thumb}>{step === 'ask' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

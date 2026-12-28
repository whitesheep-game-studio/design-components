import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './bakery.css';
import './gym.css';
import './dental.css';
import './portrait.css';
import './fuel.css';

/*
 * WSDS 1.49.0 주유소 8종.
 * 주유소와 값, 양은 지어낸 예시다. 채우는 선, 물 높이, 차이의 폭, 할 일의 차례는 주유소와 소방서가 정하고 앱이 넘긴다.
 * 멈추기는 묻지 않고, 기름이 다르면 시작하지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
/** 잘못이 이어진 첫 묶음으로 초점을 옮긴다. */
const seeBad = (at: { current: HTMLElement | null }) => setTimeout(() => at.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus());
const Stop = ({ thumb, label, onStop }: { thumb: boolean; label: string; onStop: () => void }) => <button className="dt-stop" onClick={thumb ? undefined : onStop} tabIndex={thumb ? -1 : undefined}><Icon name="pause" size={34} />{label}</button>;
const L = (n: number) => `${comma(n)}L`;

/* ── 기름 맞추기 ── */

const UNSURE = '안 보여요';
/** 쓰인 말과 노즐이 같을 때만 넣기를 보인다. 차 이름으로 짐작하지 않는다. */
export function FuelMatch({ thumb = false, pump = 3, fuels = ['휘발유', '고급휘발유', '경유'], fits = { 휘발유: ['휘발유', '고급휘발유'] } }: P & { pump?: number; fuels?: string[]; /** 쓰인 말마다 넣어도 되는 노즐. 없으면 같은 이름만 */ fits?: Record<string, string[]> } = {}) {
  const first = fuels[0], last = fuels[fuels.length - 1];
  const [flap, setFlap] = useState(thumb ? last : '');
  const [noz, setNoz] = useState(thumb ? last : '');
  const [bad, setBad] = useState('');
  const [wrong, setWrong] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setFlap(['match', 'differ', 'failed', 'done', 'wrong'].includes(s) ? last : s === 'unsure' ? UNSURE : ''); setNoz(['match', 'failed', 'done'].includes(s) ? last : s === 'differ' || s === 'wrong' ? first : ''); setWrong(s === 'wrong'); setBad(''); send.reset(); });
  const send = useSend(demo, title), on = send.done || demo.is('done');
  const read = flap && flap !== UNSURE, may = read ? fits[flap] ?? [flap] : [], ok = read && noz && may.includes(noz), off = read && noz && !ok;
  const say = wrong ? '시동을 걸지 않아요' : on ? `${josa(noz, '을/를')} 넣고 있어요` : flap === UNSURE ? '손님께 여쭤봐요' : off ? '기름이 달라요' : ok ? `${josa(noz, '이/가')} 맞아요` : read ? '노즐을 집어 주세요' : '주유구에 뭐라고 쓰여 있나요?';
  const sub = wrong ? '전원 단추도 누르지 않게 손님께 말씀드려요' : on ? '끝날 때까지 자리를 지켜요' : flap === UNSURE ? '듣고 나서 아래에서 골라 주세요' : off ? `주유구에는 ${josa(flap, '이라고/라고')} 쓰여 있어요. ${may[0]} 노즐로 바꿔요` : ok ? '이제 넣어도 돼요' : read ? `${flap} 차예요` : '뚜껑 안쪽이나 뚜껑에 쓰여 있어요';
  const back = () => { if (demo.state !== 'normal') demo.back(); setFlap(''); setNoz(''); setWrong(false); setBad(''); send.reset(); see(title); };
  const go = () => { if (!read) { setBad('flap'); seeBad(form); return; } if (!noz) { setBad('noz'); seeBad(form); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ unsure: '글자가 안 보임', differ: '기름이 다름', match: '맞음', done: '넣는 중', wrong: '잘못 넣음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${pump}번 주유기`} title={say} sub={sub} />
        <Off demo={demo} text="주유구는 그대로 볼 수 있어요. 넣기는 주유기에서 시작해 주세요." />
        <svg className="gy-pic fu-flap" viewBox="0 0 420 176" role="img" aria-label={`주유구에 ${read ? `${josa(flap, '이라고/라고')} 쓰여 있어요` : flap ? '쓰인 말이 안 보여요' : '쓰인 말을 아직 안 골랐어요'}. ${noz ? `집어 든 노즐은 ${noz}` : '노즐은 아직 안 집었어요'}`}>
          <path className="car" d="M0 14H150Q176 14 178 40V162H0Z" /><rect className="lid" x="18" y="36" width="104" height="104" rx="16" /><circle className="hole" cx="142" cy="88" r="25" />
          <text x="70" y="94" textAnchor="middle">{read ? flap : flap ? '?' : ''}</text>
          {noz ? <g className={off || wrong ? 'noz off' : 'noz'}><path className="pipe" d="M192 88H244" /><path className="grip" d="M244 62H392Q408 62 408 78V98Q408 114 392 114H330L318 150H276L286 114H244Z" /><text x="326" y="95" textAnchor="middle">{noz}</text></g> : <path className="empty" d="M244 62H392Q408 62 408 78V98Q408 114 392 114H330L318 150H276L286 114H244Z" />}
          {(off || wrong) && <path className="cross" d="M202 70L236 106M236 70L202 106" />}
        </svg>
        {!thumb && !on && !wrong && <div ref={form} className="fw-asks">
          <Chips legend="주유구에 쓰인 말" all={[...fuels.filter((x) => x === first || x === last || fits[x]), UNSURE]} on={[flap]} onPick={(v) => { if (demo.state !== 'normal') demo.back(); setFlap(v); setNoz(noz); setBad(''); }} err={bad === 'flap' && '쓰인 말을 먼저 골라 주세요'} />
          <Chips legend="집어 든 노즐" all={fuels} on={[noz]} onPick={(v) => { setNoz(v); setBad(''); }} err={bad === 'noz' && '집어 든 노즐을 골라 주세요'} />
        </div>}
        {wrong && !thumb && <><ol className="fu-steps"><li>주유기를 멈추고 노즐을 제자리에 둬요</li><li>차를 켜지 않고 밀거나 끌어서 옮겨요</li><li>{may[0] ?? last}를 더 넣어 섞지 않아요</li><li>정비소에서 빼낼 때까지 몰지 않아요</li></ol><button className="wc-btn is-outline tw-start" onClick={back}>다음 차 보기</button></>}
        {!thumb && !on && !wrong && <>{send.failed && <Line icon="error" warn>주유기가 답하지 않아요. 아직 넣지 않았어요</Line>}{!off && flap !== UNSURE && <Go send={send} demo={demo} label="넣기 시작" busy="주유기를 여는 중" again="다시 시작하기" onGo={go} />}{off && <button className="wc-btn is-outline tw-start" onClick={() => { setWrong(true); see(title); }}>벌써 넣었어요</button>}</>}
        {on && !thumb && <div className="gy-two"><button className="wc-btn is-filled" onClick={back}>멈추고 끝내기</button><button className="wc-btn is-outline" onClick={() => { if (demo.state !== 'normal') { demo.back(); setFlap(flap); setNoz(noz); } send.reset(); setWrong(true); see(title); }}>잘못 넣었어요</button></div>}
        <Hush thumb={thumb}>{on || wrong ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 주유기 살피기 ── */

export type Pump = { no: number; is: 'empty' | 'ask' | 'fill'; fuel?: string; litre?: number; /** 그릇에 담으려고 한다 */ can?: boolean };
const PUMPS: Pump[] = [{ no: 1, is: 'fill', fuel: '휘발유', litre: 21.4 }, { no: 2, is: 'empty' }, { no: 3, is: 'ask', fuel: '경유' }, { no: 4, is: 'fill', fuel: '경유', litre: 38.2 }, { no: 5, is: 'empty' }, { no: 6, is: 'empty' }];
const LOOKS = ['담배와 불이 없어요', '시동이 꺼졌어요'];
const WHY = ['불이나 연기', '기름을 쏟음', '차가 부딪힘', '잘못 눌렀음'];

/** 기다리는 차가 먼저다. 모두 멈추기는 다시 묻지 않고, 끊겨도 된다. */
export function PumpWatch({ thumb = false, pumps = PUMPS, wall = '계산대 옆 빨간 단추' }: P & { pumps?: Pump[]; /** 화면이 안 될 때 누를 단추 */ wall?: string } = {}) {
  const [all, setAll] = useState(pumps);
  const [seen, setSeen] = useState<string[]>([]);
  const [halt, setHalt] = useState(false);
  const [why, setWhy] = useState('');
  const [safe, setSafe] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setAll(pumps.map((x) => (x.is !== 'ask' ? x : s === 'fill' ? { ...x, is: 'fill', litre: 0.4 } : s === 'can' ? { ...x, can: true } : x))); setHalt(s === 'halt' || s === 'again'); setWhy(s === 'again' ? WHY[3] : ''); setSafe(s === 'again'); setSeen([]); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  const ask = all.find((x) => x.is === 'ask'), run = all.filter((x) => x.is === 'fill');
  const need = ask?.can ? [...LOOKS, '받아도 되는 그릇이에요'] : LOOKS;
  const say = halt ? '모두 멈췄어요' : ask ? `${ask.no}번이 기다려요` : run.length ? `${run.length}대가 넣고 있어요` : '기다리는 차가 없어요';
  const sub = halt ? '사람과 차를 먼저 살펴요' : ask ? (ask.can ? `그릇에 ${josa(ask.fuel ?? '기름', '을/를')} 담으려고 해요` : `${josa(ask.fuel ?? '기름', '을/를')} 골랐어요`) : '새로 오면 여기에 알려 드려요';
  const set = (no: number, to: Partial<Pump>) => setAll(all.map((x) => (x.no === no ? { ...x, ...to } : x)));
  const stop = () => { setHalt(true); setAll(all.map((x) => ({ ...x, is: x.is === 'fill' ? 'empty' : x.is }))); setWhy(''); setSafe(false); send.reset(); see(title); };
  const open = () => { if (!ask) return; if (seen.length < need.length) { setBad(true); return; } send.go(() => { set(ask.no, { is: 'fill', litre: 0 }); setSeen([]); setBad(false); send.reset(); }); };
  const no = () => { if (!ask) return; set(ask.no, { is: 'empty', can: false }); setSeen([]); setBad(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ can: '그릇에 담음', fill: '넣는 중', halt: '모두 멈춤', again: '다시 열기 전' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`주유기 ${all.length}대`} title={say} sub={sub} />
        <Off demo={demo} text={`모두 멈추기는 그대로 돼요. 안 되면 ${josa(wall, '을/를')} 눌러요.`} />
        <ul className="fu-yard">{all.map((x) => <li key={x.no} data-is={halt ? 'off' : x.is}><b>{x.no}번</b><span>{halt ? '멈춤' : x.is === 'ask' ? '기다려요' : x.is === 'fill' ? `${(x.litre ?? 0).toFixed(1)}L` : '비었어요'}</span><small>{!halt && x.is !== 'empty' ? x.fuel : '\u00a0'}</small>{!thumb && !halt && x.is === 'fill' && <button className="wc-btn is-outline" aria-label={`${x.no}번 멈추기`} onClick={() => { set(x.no, { is: 'empty' }); see(title); }}>멈추기</button>}</li>)}</ul>
        {!thumb && !halt && ask && <>
          <div className="fw-asks" role="group" aria-label={`${ask.no}번을 눈으로 보고 골라요`}>{need.map((t) => <Check key={t} on={seen.includes(t)} onFlip={() => { setSeen(flip(seen, t)); setBad(false); }} title={t} note={bad && !seen.includes(t) ? <span className="cr-warn">보고 나서 눌러 주세요</span> : undefined} />)}</div>
          {send.failed && <Line icon="error" warn>{ask.no}번이 답하지 않아요. 아직 열리지 않았어요</Line>}
          <div className="gy-two"><Go send={send} demo={demo} label={`${ask.no}번 넣게 하기`} busy="여는 중" again="다시 열기" onGo={open} /><button className="wc-btn is-outline" onClick={no}>지금은 안 돼요</button></div>
        </>}
        {!halt && <Stop thumb={thumb} label="모두 멈추기" onStop={stop} />}
        {halt && !thumb && <><Chips legend="무슨 일이 있었나요?" all={WHY} on={[why]} onPick={(v) => setWhy(v === why ? '' : v)} /><Check on={safe} onFlip={() => { setSafe(!safe); setBad(false); }} title="나가서 모두 살폈어요" note={bad ? <span className="cr-warn">직접 살핀 뒤에 눌러 주세요</span> : '살피기 전에는 열지 않아요'} /><button className="wc-btn is-outline tw-start" onClick={() => { if (!safe) { setBad(true); return; } if (demo.state !== 'normal') demo.back(); setAll(all); setHalt(false); see(title); }}>다시 열기</button></>}
        <Hush thumb={thumb}>{halt || !ask ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 탱크 남은 양 ── */

export type Tank = { no: number; fuel: string; /** 채워도 되는 양과 탱크 끝(L) */ full: number; size: number; now: number; /** 하루에 파는 양 */ day: number; /** 바닥의 물(mm) */ water: number };
const TANKS: Tank[] = [{ no: 1, fuel: '휘발유', full: 45000, size: 50000, now: 27400, day: 5200, water: 4 }, { no: 2, fuel: '경유', full: 27000, size: 30000, now: 8300, day: 4100, water: 6 }, { no: 3, fuel: '고급휘발유', full: 18000, size: 20000, now: 12600, day: 600, water: 3 }];
const lasts = (t: Tank) => Math.floor(t.now / t.day);
/** 누운 탱크를 자른 그림. 높이는 양의 비율로만 그린다. */
const Cut = ({ t, id, wet }: { t: Tank; id: string; wet: boolean }) => { const y = (v: number) => 116 - (v / t.size) * 104; return <svg className="gy-pic fu-cut" viewBox="0 0 420 128" role="img" aria-label={`${t.no}번 ${t.fuel} 탱크. 남은 양 ${L(t.now)}, 채워도 되는 양 ${L(t.full)}, 바닥의 물 ${t.water}mm`}><clipPath id={id}><rect x="4" y="12" width="296" height="104" rx="40" /></clipPath><g clipPath={`url(#${id})`}><rect className="air" x="4" y="12" width="296" height="104" /><rect className="oil" x="4" y={y(t.now)} width="296" height="120" />{wet && <rect className="wet" x="4" y="102" width="296" height="16" />}</g><rect className="shell" x="4" y="12" width="296" height="104" rx="40" /><path className="limit" d={`M4 ${y(t.full)}H312`} /><text x="318" y={y(t.full) + 7}>{L(t.full)}</text><text x="318" y={Math.max(y(t.now) + 7, y(t.full) + 30)}>{L(t.now)}</text></svg>; };

/** 며칠 갈지와 얼마까지 받을 수 있는지 함께 쓴다. 저절로 시키지 않는다. */
export function TankLevel({ thumb = false, tanks = TANKS, loads = [8000, 16000, 20000], wet = 25, soon = 2, at = '오늘 7시 10분' }: P & { tanks?: Tank[]; /** 시킬 수 있는 양 */ loads?: number[]; /** 이 높이가 넘으면 팔지 않는다(mm) */ wet?: number; /** 이 날수 안이면 모자라다고 한다 */ soon?: number; at?: string } = {}) {
  const low = [...tanks].sort((a, b) => lasts(a) - lasts(b))[0];
  const [no, setNo] = useState(low.no);
  const [load, setLoad] = useState(0);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setNo(s === 'fine' ? tanks[0].no : low.no); setLoad(s === 'over' ? loads[loads.length - 1] : ['done', 'failed'].includes(s) ? loads[1] : 0); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), old = demo.is('old');
  const base = tanks.find((x) => x.no === no) ?? low, it = demo.is('water') && base === low ? { ...base, water: wet + 13 } : base;
  const room = it.full - it.now, d = lasts(it), much = load > room, soak = it.water > wet;
  const say = done ? `${josa(L(load), '을/를')} 시켰어요` : soak ? '이 탱크는 팔지 않아요' : old ? '다시 재 주세요' : much ? '다 들어가지 않아요' : d <= soon ? `${d}일쯤 남았어요` : `${d}일은 넉넉해요`;
  const sub = done ? `${it.no}번 ${it.fuel} 탱크에 받아요` : soak ? `바닥에 물이 ${it.water}mm 있어요. ${wet}mm가 넘으면 먼저 빼내요` : old ? '어제 저녁에 잰 값이에요. 그 뒤에 판 양은 빠져 있어요' : much ? `지금은 ${L(room)}까지 받을 수 있어요` : `하루 ${L(it.day)}쯤 팔아요. ${L(room)}까지 받을 수 있어요`;
  const go = () => { if (!load) { setBad(true); seeBad(form); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ fine: '넉넉함', over: '너무 많이 시킴', water: '바닥에 물', old: '오래된 값', done: '시킴' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${it.no}번 ${it.fuel} 탱크`} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 잰 값이에요. 시키기는 이어진 뒤에 해 주세요." />
        <Cut t={it} id={thumb ? 'fu-ct' : 'fu-c'} wet={soak} />
        {!thumb && <ul className="gy-key"><li><i className="fu-line" />채워도 되는 선</li>{soak && <li><i className="fu-wet" />바닥의 물</li>}</ul>}
        {!thumb && <p className="wc-muted">잰 때 {old ? '어제 21시 40분' : at}</p>}
        {!thumb && !done && <div ref={form} className="fw-asks">
          <Chips legend="탱크" all={tanks.map((x) => `${x.no}번 ${x.fuel}`)} on={[`${it.no}번 ${it.fuel}`]} onPick={(v) => { setNo(parseInt(v, 10)); setLoad(0); setBad(false); }} />
          {!soak && !old && <Chips legend="시킬 양" all={loads.map(L)} on={[L(load)]} onPick={(v) => { setLoad(loads.find((x) => L(x) === v) ?? 0); setBad(false); }} err={bad && '시킬 양을 골라 주세요'} />}
        </div>}
        {!thumb && !done && !soak && !old && <>{send.failed && <Line icon="error" warn>시키지 못했어요. 고른 양은 그대로 있어요</Line>}{!much && <Go send={send} demo={demo} label={load ? `${L(load)} 시키기` : '기름 시키기'} busy="시키는 중" again="다시 시키기" onGo={go} />}</>}
        {!thumb && (old || (soak && demo.is('water'))) && <button className="wc-btn is-outline tw-start" onClick={() => { demo.back(); see(title); }}>{soak ? '물을 빼고 다시 쟀어요' : '다시 쟀어요'}</button>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setLoad(0); send.reset(); see(title); }}>다른 탱크 보기</button>}
        <Hush thumb={thumb}>{done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 탱크로리 잇기 ── */

export type Cell = { no: number; fuel: string; litre: number };
export type Hole = { no: number; fuel: string; /** 더 들어갈 수 있는 양 */ room: number };
const CELLS: Cell[] = [{ no: 1, fuel: '휘발유', litre: 8000 }, { no: 2, fuel: '휘발유', litre: 4000 }, { no: 3, fuel: '경유', litre: 8000 }];
const HOLES: Hole[] = [{ no: 1, fuel: '휘발유', room: 17600 }, { no: 2, fuel: '경유', room: 18700 }, { no: 3, fuel: '고급휘발유', room: 5400 }];
const PREP = ['정전기 줄을 이었어요', '바퀴를 받쳤어요', '소화기를 옆에 뒀어요'];

/** 기름이 같고 자리가 남을 때만 이어 준다. 한 번에 한 칸만 내린다. */
export function TankerLink({ thumb = false, truck = '탱크로리 7호', cells = CELLS, holes = HOLES, prep = PREP }: P & { truck?: string; cells?: Cell[]; holes?: Hole[]; prep?: string[] } = {}) {
  const [set, setSet] = useState<string[]>(thumb ? prep : []);
  const [cell, setCell] = useState(thumb ? cells[0].no : 0);
  const [hole, setHole] = useState(thumb ? holes[0].no : 0);
  const [both, setBoth] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [out, setOut] = useState<number[]>([]);
  const [step, setStep] = useState<'link' | 'run' | 'stop' | 'end'>('link');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const on = !['normal', 'offline'].includes(s), last = cells[cells.length - 1]; const at = s === 'differ' || s === 'end' || s === 'failed' ? last : cells[0]; setSet(on ? prep : []); setCell(on && s !== 'pick' ? at.no : 0); setHole(!on || s === 'pick' ? 0 : s === 'differ' ? holes[0].no : (holes.find((x) => x.fuel === at.fuel)?.no ?? 0)); const sure = ['run', 'stop', 'failed', 'end'].includes(s); setBoth(sure); setQuiet(sure); setOut(s === 'end' ? cells.map((x) => x.no) : s === 'failed' ? cells.slice(0, -1).map((x) => x.no) : []); setStep((['run', 'stop', 'end'].includes(s) ? s : 'link') as typeof step); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  const c = cells.find((x) => x.no === cell), h0 = holes.find((x) => x.no === hole);
  const got = (h: Hole) => cells.filter((x) => out.includes(x.no) && x.fuel === h.fuel).reduce((n, x) => n + x.litre, 0);
  const h = h0 && { ...h0, room: demo.is('full') ? 6200 : h0.room - got(h0) };
  const ready = set.length === prep.length, off = c && h && c.fuel !== h.fuel, tight = c && h && !off && c.litre > h.room, fit = c && h && !off && !tight;
  const say = step === 'end' ? '모두 내렸어요' : step === 'run' ? `${cell}번 칸을 내리고 있어요` : step === 'stop' ? '멈췄어요' : !ready ? '잇기 전에 먼저 해요' : off ? '기름이 달라요' : tight ? '다 들어가지 않아요' : fit ? `${cell}번 칸과 ${hole}번 탱크가 맞아요` : c ? '어느 탱크에 내리나요?' : '어느 칸을 내리나요?';
  const right = holes.find((x) => x.fuel === c?.fuel);
  const sub = step === 'end' ? '탱크를 다시 재고 뚜껑을 잠가요' : step === 'run' ? '자리를 떠나지 않고 지켜봐요' : step === 'stop' ? '새는 곳과 호스를 살펴요' : !ready ? `${prep.length - set.length}가지가 남았어요` : off ? `${cell}번 칸은 ${josa(c.fuel, '이에요/예요')}. ${right?.no}번 탱크에 이어요` : tight ? `${L(c.litre - h.room)}가 모자라요. 더 팔고 나서 내려요` : fit ? `${c.fuel} ${josa(L(c.litre), '을/를')} 내려요` : '칸과 탱크를 하나씩 골라요';
  const pick = (f: () => void) => { f(); setBoth(false); setBad(false); };
  const go = () => { if (!both || !quiet) { setBad(true); return; } send.go(() => { setStep('run'); send.reset(); }); };
  const fin = () => { const now = [...out, cell]; if (demo.state !== 'normal') demo.back(); setSet(prep); setOut(now); setCell(0); setHole(0); setBoth(false); setQuiet(false); setStep(now.length === cells.length ? 'end' : 'link'); see(title); };
  const X = (n: number, all: number, w: number) => 12 + (396 / all) * (n + 0.5) - w / 2, cw = 396 / cells.length - 10, hw = 396 / holes.length - 14;
  const ci = cells.findIndex((x) => x.no === cell), hi = holes.findIndex((x) => x.no === hole);
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '할 일을 마침', differ: '기름이 다름', full: '자리가 모자람', run: '내리는 중', stop: '멈춤', end: '모두 내림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={truck} title={say} sub={sub} />
        <Off demo={demo} text="잇기와 멈추기는 그대로 해요. 적는 것은 이어지면 보내요." />
        <svg className="gy-pic fu-link" viewBox="0 0 420 254" role="img" aria-label={`차 칸 ${cells.map((x) => `${x.no}번 ${x.fuel}${out.includes(x.no) ? ' 비었음' : ''}`).join(', ')}. 탱크 ${holes.map((x) => `${x.no}번 ${x.fuel}`).join(', ')}${c && h ? `. ${cell}번 칸과 ${hole}번 탱크를 골랐어요${off ? '. 기름이 달라요' : ''}` : ''}`}>
          {cells.map((x, i) => <g key={x.no} className={out.includes(x.no) ? 'cell none' : x.no === cell ? 'cell on' : 'cell'}><rect x={X(i, cells.length, cw)} y="6" width={cw} height="78" rx="12" /><text x={X(i, cells.length, 0)} y="38" textAnchor="middle">{x.no}번 칸</text><text x={X(i, cells.length, 0)} y="64" textAnchor="middle">{out.includes(x.no) ? '비었음' : x.fuel}</text></g>)}
          <circle className="tyre" cx="36" cy="96" r="13" /><circle className="tyre" cx="384" cy="96" r="13" /><path className="ground" d="M0 122H420" />
          {holes.map((x, i) => <g key={x.no} className={x.no === hole && step !== 'end' ? 'hole on' : 'hole'}><path className="neck" d={`M${X(i, holes.length, 0)} 122V160`} /><rect x={X(i, holes.length, hw)} y="160" width={hw} height="84" rx="24" /><text x={X(i, holes.length, 0)} y="196" textAnchor="middle">{x.no}번</text><text x={X(i, holes.length, 0)} y="222" textAnchor="middle">{x.fuel}</text></g>)}
          {c && h && ci >= 0 && step !== 'end' && <path className={off || tight ? 'hose off' : step === 'run' ? 'hose run' : 'hose'} d={`M${X(ci, cells.length, 0)} 84C${X(ci, cells.length, 0)} 118 ${X(hi, holes.length, 0)} 112 ${X(hi, holes.length, 0)} 160`} />}
        </svg>
        {step === 'link' && !thumb && !ready && <div role="group" aria-label="먼저 할 일">{prep.map((t) => <Check key={t} on={set.includes(t)} onFlip={() => { setSet(flip(set, t)); if (set.length === prep.length - 1 && !set.includes(t)) see(title); }} title={t} />)}</div>}
        {step === 'link' && !thumb && ready && <div className="fw-asks">
          <Chips legend="차 칸" all={cells.filter((x) => !out.includes(x.no)).map((x) => `${x.no}번 ${x.fuel}`)} on={[c ? `${c.no}번 ${c.fuel}` : '']} onPick={(v) => pick(() => setCell(parseInt(v, 10)))} />
          <Chips legend="탱크" all={holes.map((x) => `${x.no}번 ${x.fuel}`)} on={[h ? `${h.no}번 ${h.fuel}` : '']} onPick={(v) => pick(() => setHole(parseInt(v, 10)))} />
          {fit && <><Check on={both} onFlip={() => { setBoth(!both); setBad(false); }} title={`주입구에 쓰인 ${josa(c.fuel, '을/를')} 둘이 함께 읽었어요`} note={bad && !both ? <span className="cr-warn">기사님과 함께 읽고 눌러 주세요</span> : undefined} /><Check on={quiet} onFlip={() => { setQuiet(!quiet); setBad(false); }} title={`${c.fuel} 주유기를 쉬게 했어요`} note={bad && !quiet ? <span className="cr-warn">쉬게 하고 나서 눌러 주세요</span> : undefined} />{send.failed && <Line icon="error" warn>적지 못했어요. 아직 내리지 않았어요</Line>}<Go send={send} demo={keep(demo)} label={`${cell}번 칸 내리기`} busy="적는 중" again="다시 적고 내리기" onGo={go} /></>}
        </div>}
        {step === 'run' && <><Stop thumb={thumb} label="멈추기" onStop={() => { setStep('stop'); see(title); }} />{!thumb && <button className="wc-btn is-outline tw-start" onClick={fin}>이 칸을 다 내렸어요</button>}</>}
        {step === 'stop' && !thumb && <div className="gy-two"><button className="wc-btn is-outline" onClick={() => { setStep('run'); see(title); }}>이어서 내리기</button><button className="wc-btn is-outline" onClick={() => { setStep('link'); setBoth(false); setQuiet(false); see(title); }}>다시 잇기</button></div>}
        {step === 'end' && <Kv rows={holes.filter((x) => got(x)).map((x) => [`${x.no}번 ${x.fuel}`, `${L(got(x))} 받음`])} />}
        {step === 'end' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setOut([]); setSet([]); setCell(0); setHole(0); setStep('link'); see(title); }}>다음 차 받기</button>}
        <Hush thumb={thumb}>{step === 'link' && ready ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 가격 표지판 ── */

export type Price = { fuel: string; won: number; /** 조건이 붙은 값 */ cut?: { won: number; why: string } };
const PRICES: Price[] = [{ fuel: '휘발유', won: 1684, cut: { won: 1654, why: '스스로 넣으면' } }, { fuel: '경유', won: 1549 }, { fuel: '고급휘발유', won: 1932 }];

/** 표지판과 주유기를 함께 바꾼다. 크게 바뀐 값은 한 번 묻고, 다르면 낮은 값으로 받자고 한다. */
export function PricePole({ thumb = false, prices = PRICES, wide = 50, busy: filling = 2 }: P & { prices?: Price[]; /** 이보다 크게 바뀌면 한 번 묻는다(원) */ wide?: number; /** 넣고 있는 차 */ busy?: number } = {}) {
  const [now, setNow] = useState(prices.map((x) => x.won));
  const [was, setWas] = useState(prices.map((x) => x.won));
  const [at, setAt] = useState(prices[0].fuel);
  const [ask, setAsk] = useState(false);
  const [half, setHalf] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const first = (n: number) => prices.map((x, i) => (i ? x.won : x.won + n)); setWas(prices.map((x) => x.won)); setNow(s === 'jump' ? first(-100) : ['change', 'failed', 'half', 'done'].includes(s) ? first(-15) : first(0)); setAsk(s === 'jump'); setHalf(s === 'half'); setAt(prices[0].fuel); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const diff = prices.map((_, i) => now[i] - was[i]), moved = prices.filter((_, i) => diff[i]), far = prices.findIndex((_, i) => Math.abs(diff[i]) > wide), i = prices.findIndex((x) => x.fuel === at);
  const gap = (n: number) => `${comma(Math.abs(n))}원 ${n < 0 ? '내려요' : '올려요'}`;
  const h = prices.findIndex((_, k) => diff[k]);
  const say = half ? '표지판과 주유기가 달라요' : done ? '값을 바꿨어요' : ask && far >= 0 ? `${prices[far].fuel}, ${gap(diff[far])}` : moved.length ? `${moved.length}가지를 바꿔요` : '지금 값이에요';
  const sub = half ? `${prices[h].fuel} 표지판 ${comma(now[h])}원, 주유기 ${comma(was[h])}원` : done ? '표지판과 주유기가 같아요' : ask && far >= 0 ? `${comma(was[far])}원에서 ${comma(now[far])}원이 맞나요?` : moved.length ? '표지판과 주유기를 함께 바꿔요' : '표지판과 주유기가 같아요';
  const step = (n: number) => { if (demo.state !== 'normal') { demo.back(); } setNow(now.map((x, k) => (k === i ? Math.max(1, x + n) : x))); setAsk(false); send.reset(); };
  const go = () => { if (far >= 0 && !ask) { setAsk(true); see(title); return; } send.go(() => { setAsk(false); setHalf(false); }); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setWas(now); setNow(now); setHalf(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ change: '바꾸는 중', jump: '크게 바뀜', half: '하나만 바뀜', done: '바꿈' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="길가 표지판" title={say} sub={sub} />
        <Off demo={demo} text="값을 적어 둘 수 있어요. 표지판과 주유기는 이어진 뒤에 바꿔요." />
        <div className="fu-pole"><dl>{prices.map((x, k) => <div key={x.fuel} data-on={!done && diff[k] ? '' : undefined}><dt>{x.fuel}</dt><dd><b>{comma(now[k])}</b><small>원</small></dd>{x.cut && <dd className="cut">{x.cut.why} {comma(x.cut.won + diff[k])}원</dd>}{!done && diff[k] !== 0 && <dd className="was">지난 값 {comma(was[k])}원, {gap(diff[k])}</dd>}</div>)}</dl><i aria-hidden="true" /></div>
        {!thumb && !done && !half && !ask && <><Chips legend="바꿀 기름" all={prices.map((x) => x.fuel)} on={[at]} onPick={setAt} /><div className="fu-step" role="group" aria-label={`${at} 값`}>{[-10, -1, 1, 10].map((n) => <button key={n} className="wc-btn is-outline" aria-label={`${at} ${Math.abs(n)}원 ${n < 0 ? '내리기' : '올리기'}`} onClick={() => step(n)}>{n < 0 ? '−' : '＋'}{Math.abs(n)}</button>)}</div></>}
        {!thumb && !done && filling > 0 && (moved.length > 0 || half) && <Line icon="info">{filling}대가 넣고 있어요. 이 차들은 넣기 시작한 때의 값으로 받아요</Line>}
        {half && !thumb && <Line icon="error" warn>맞출 때까지 손님께 낮은 값으로 받아요</Line>}
        {!thumb && !done && send.failed && <Line icon="error" warn>바꾸지 못했어요. 표지판과 주유기 모두 지난 값이에요</Line>}
        {!thumb && !done && (moved.length > 0 || half) && <div className="gy-two"><Go send={send} demo={demo} label={half ? '주유기도 바꾸기' : ask ? '맞아요, 바꾸기' : '함께 바꾸기'} busy="바꾸는 중" again="다시 바꾸기" onGo={go} /><button className="wc-btn is-outline" onClick={() => { if (ask) { if (demo.state !== 'normal') { demo.back(); setNow(now); } setAsk(false); } else { if (demo.state !== 'normal') demo.back(); setNow(was); setHalf(false); } send.reset(); see(title); }}>{half ? '표지판 되돌리기' : ask ? '다시 고치기' : '지난 값으로'}</button></div>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다시 바꾸기</button>}
        <Hush thumb={thumb}>{moved.length && !done ? `${at} ${comma(now[i])}원` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 재고 차이 ── */

/** 날마다 잰 양에서 장부 양을 뺀 값(L). 모자라면 빼기다. */
const DAYS = [18, -24, 9, -31, 22, -12, -19, 27, -8, 14, -26, 11, -17, 6, 21, -15, -28, 12, 19, -22, 8, -13, 25, -18, 10, -9, 7];
const RUN = [...DAYS.slice(0, 21), 13, -34, -46, -38, -52, -41];
const OVER = [-38, -64, 12, -71, -92, -80, -44, -96, -59, -72, -101, -48, -75, -57, -83, -66, 9, -90, -74, -88, -61, -97, -79, -52, -86, -68, -94];
const DUTY = ['장부와 셈을 다시 봐요', '탱크를 다시 재요', '주유기가 재는 양을 봐요', '받은 기름의 양을 맞춰 봐요'];

/** 정한 폭과 함께 쓴다. 샜다고 단정하지 않고 살필 것을 차례로 보인다. */
export function StockGap({ thumb = false, tank = '2번 경유 탱크', days = DAYS, sold = 110700, base = 490, call = '소방서와 관리 기관', duty = DUTY }: P & { tank?: string; days?: number[]; /** 이 기간에 판 양(L) */ sold?: number; /** 폭의 바탕(L). 판 양의 1%를 더한다 */ base?: number; call?: string; duty?: string[] } = {}) {
  const [saw, setSaw] = useState<string[]>([]);
  const [table, setTable] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setSaw(s === 'checked' ? duty : []); setTable(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const twice = demo.is('twice') || demo.is('failed') || demo.is('done'), list = demo.is('run') ? RUN : demo.is('over') || demo.is('checked') || twice ? OVER : days;
  const sum = list.reduce((a, b) => a + b, 0), wide = Math.round(sold * 0.01) + base, over = Math.abs(sum) > wide;
  let run = 0; for (let i = list.length - 1; i >= 0 && Math.sign(list[i]) === Math.sign(list[list.length - 1]); i--) run++;
  const word = (n: number) => (n ? `${L(Math.abs(n))} ${n < 0 ? '모자라요' : '남아요'}` : '똑같아요');
  const all = saw.length === duty.length;
  const say = done ? '알렸어요' : over && twice ? '두 달 이어서 넘었어요' : over ? '정한 폭을 넘었어요' : run >= 5 ? `${run}일 이어서 ${list[list.length - 1] < 0 ? '모자라요' : '남아요'}` : '정한 폭 안이에요';
  const sub = done ? `${call}에 알린 때를 적었어요` : `이번 달 ${word(sum)}. 정한 폭은 ${L(wide)}예요`;
  const top = Math.max(60, ...list.map(Math.abs)), bw = 400 / list.length;
  return (
    <States demo={demo} thumb={thumb} more={{ run: '이어서 모자람', over: '폭을 넘음', checked: '모두 살핌', twice: '두 달 이어서', done: '알림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={tank} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 값이에요. 살핀 것은 이어지면 보내요." />
        <svg className="gy-pic fu-gap" viewBox="0 0 420 190" role="img" aria-label={`${list.length}일 동안 날마다 차이. 남은 날 ${list.filter((x) => x > 0).length}일, 모자란 날 ${list.filter((x) => x < 0).length}일`}>
          {list.map((x, i) => { const hh = (Math.abs(x) / top) * 70; return <rect key={i} className={x < 0 ? 'less' : 'more'} x={10 + bw * i + 2} y={x < 0 ? 95 : 95 - hh} width={bw - 4} height={hh} rx="2" />; })}
          <path className="zero" d="M4 95H416" /><text x="10" y="18">남음</text><text x="10" y="186">모자람</text>
        </svg>
        {!thumb && <p className="wc-muted">날마다 조금씩 다른 것은 흔해요. 온도가 바뀌어도 양이 달라져요</p>}
        {!thumb && <button className="wc-btn is-outline tw-start" aria-expanded={table} onClick={() => setTable(!table)}>{table ? '날마다 값 접기' : '날마다 값 보기'}</button>}
        {table && !thumb && <table className="pt-table"><caption className="wc-visually-hidden">날마다 차이</caption><thead><tr><th scope="col">날</th><th scope="col">차이</th></tr></thead><tbody>{list.map((x, i) => <tr key={i}><th scope="row">12월 {28 - list.length + i}일</th><td>{word(x)}</td></tr>)}</tbody></table>}
        {!thumb && !done && twice && <><Line icon="info">{call}에 먼저 알려요. 알린 뒤에 이어서 살펴요</Line>{send.failed && <Line icon="error" warn>적지 못했어요. 전화로 알렸으면 때를 종이에 적어 두세요</Line>}<Go send={send} demo={keep(demo)} label="알렸다고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go()} /></>}
        {!thumb && (over || run >= 5) && <div role="group" aria-label="살필 차례"><p><b>{all ? '모두 살폈어요' : '이 차례로 살펴요'}</b></p>{duty.map((t, i) => <Check key={t} on={saw.includes(t)} onFlip={() => setSaw(flip(saw, t))} title={`${i + 1}. ${t}`} />)}{all && <Line icon="info">그래도 까닭을 모르면 이 탱크를 쉬게 하고 점검하는 곳을 불러요</Line>}</div>}
      </div>
    </States>
  );
}

/* ── 기름을 쏟았을 때 ── */

export type Spill = { t: string; big?: boolean; r: number; steps: string[] };
const SPILLS: Spill[] = [
  { t: '발자국만큼', r: 26, steps: ['둘레 차의 시동을 끄고 그대로 둬요', '흡착포를 덮어 빨아들여요', '젖은 것은 뚜껑 있는 쇠통에 담아요'] },
  { t: '차 한 대만큼', big: true, r: 62, steps: ['사람을 바람 부는 쪽으로 물려요', '차는 시동을 걸지 않고 그대로 둬요', '들어오는 길을 막아요', '가까이 가지 않고 소방서를 기다려요'] },
  { t: '하수구로 흘러가요', big: true, r: 48, steps: ['사람을 바람 부는 쪽으로 물려요', '차는 시동을 걸지 않고 그대로 둬요', '할 수 있으면 흙이나 흡착포로 하수구 앞을 막아요', '흘러간 곳을 소방서에 알려요'] },
];

/** 멈추기가 가장 먼저다. 크기는 그다음에 고르고, 크면 119를 먼저 보인다. */
export function SpillSteps({ thumb = false, pump = 4, kinds = SPILLS, wall = '계산대 옆 빨간 단추' }: P & { pump?: number; kinds?: Spill[]; wall?: string } = {}) {
  const [stop, setStop] = useState(false);
  const [kind, setKind] = useState('');
  const [did, setDid] = useState<string[]>([]);
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const k = s === 'big' ? kinds[1] : s === 'drain' ? kinds[2] : ['small', 'clean', 'failed', 'done'].includes(s) ? kinds[0] : undefined; setStop(!['normal', 'offline'].includes(s)); setKind(k?.t ?? ''); setDid(k && ['clean', 'failed', 'done'].includes(s) ? k.steps : []); setCalled(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const it = kinds.find((x) => x.t === kind), next = it?.steps.find((x) => !did.includes(x));
  const say = done ? '적어 뒀어요' : !stop ? '먼저 멈춰요' : !it ? '얼마나 쏟았나요?' : it.big && !called ? '119에 먼저 전화해요' : next ?? '모두 했어요';
  const sub = done ? '젖은 것은 버리는 곳에 맡길 때까지 쇠통에 둬요' : !stop ? '크기는 멈춘 뒤에 봐요' : !it ? '눈으로만 보고 가까이 가지 않아요' : it.big && !called ? '혼자 치우지 않아요' : next ? `${it.steps.length}가지 가운데 ${did.length}가지를 했어요` : it.big ? '소방서가 괜찮다고 할 때까지 열지 않아요' : '바닥이 마르면 다시 열어요';
  const back = () => { if (demo.state !== 'normal') demo.back(); setStop(false); setKind(''); setDid([]); setCalled(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ stop: '멈춤', small: '조금 쏟음', big: '많이 쏟음', drain: '하수구로 흐름', clean: '모두 함', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${pump}번 주유기 앞`} title={say} sub={sub} />
        <Off demo={demo} text={`할 일은 그대로 볼 수 있어요. 화면으로 안 멈추면 ${josa(wall, '을/를')} 눌러요.`} />
        {!stop && <Stop thumb={thumb} label="주유기 모두 멈추기" onStop={() => { setStop(true); see(title); }} />}
        {it && !done && <svg className="gy-pic fu-spill" viewBox="0 0 420 200" role="img" aria-label={`${it.t}. ${it.big ? '점선 밖으로 물러나요' : '점선 안으로 차가 들어오지 않게 해요'}`}>
          <rect className="pump" x="22" y="66" width="52" height="68" rx="8" /><text x="48" y="106" textAnchor="middle">{pump}번</text><rect className="car" x="292" y="42" width="106" height="116" rx="24" /><text x="345" y="106" textAnchor="middle">차</text>
          <ellipse className="ring" cx="182" cy="100" rx={Math.min(it.r + 40, 100)} ry={Math.min(it.r + 30, 92)} /><ellipse className="oil" cx="182" cy="100" rx={it.r} ry={it.r * 0.72} />
          {it === kinds[2] && <><path className="flow" d="M182 118Q196 150 226 172" /><rect className="drain" x="214" y="166" width="56" height="26" rx="4" /><path className="bars" d="M226 170V188M238 170V188M250 170V188M262 170V188" /><text x="282" y="187">하수구</text></>}
        </svg>}
        {!thumb && stop && !done && <Chips legend="쏟은 크기" all={kinds.map((x) => x.t)} on={[kind]} onPick={(v) => { setKind(v); setDid([]); }} />}
        {!thumb && it?.big && !done && <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => { e.preventDefault(); setCalled(true); see(title); }}>{called ? '119에 다시 전화하기' : '119에 전화하기'}</a>}
        {!thumb && it && !done && <div role="group" aria-label="할 일">{it.steps.map((t) => <Check key={t} on={did.includes(t)} onFlip={() => setDid(flip(did, t))} title={t} />)}</div>}
        {!thumb && it && !done && <ul className="fu-no" aria-label="조심할 일"><li>물로 씻어 하수구에 흘리지 않아요</li><li>불이 붙었으면 노즐을 빼지 않고 물러나요</li><li>옷에 묻은 사람은 옷을 벗고 물로 씻게 해요</li></ul>}
        {!thumb && it && !next && !done && <>{send.failed && <Line icon="error" warn>적지 못했어요. 한 일은 그대로 남아 있어요</Line>}<Go send={send} demo={keep(demo)} label="한 일 적어 두기" busy="적는 중" again="다시 적기" onGo={() => send.go()} /></>}
        {done && !thumb && it && <><Kv rows={[['쏟은 크기', it.t], ['한 일', `${it.steps.length}가지`]]} /><button className="wc-btn is-outline tw-start" onClick={back}>처음으로</button></>}
      </div>
    </States>
  );
}

/* ── 자동 세차 들어가기 ── */

const FOLD = [{ t: '창문을 닫았어요', n: '선루프도 함께 봐요' }, { t: '와이퍼를 껐어요', n: '저절로 켜지는 것도 꺼요' }, { t: '거울을 접었어요', n: '저절로 펴지는 차가 있어요' }, { t: '저절로 서는 기능을 껐어요', n: '차마다 달라요. 설명서를 봐 주세요' }];
const SPOTS = ['앞 범퍼', '왼쪽 문', '오른쪽 문', '뒤 범퍼'];
const STAGES = ['물 뿌리기', '거품', '솔', '헹구기', '말리기'];
const tall = (n: number) => `${(n / 100).toFixed(2)}m`;

/** 높이가 넘거나 차 위에 실었으면 들어가지 않는다. 있던 흠집은 손님과 함께 적는다. */
export function WashEntry({ thumb = false, gate = 210, car = 168, folds = FOLD, stages = STAGES, ready = '중립에 두고 브레이크에서 발을 떼요' }: P & { /** 들어가기 바로 전에 할 일. 세차기마다 다르다 */ ready?: string; /** 입구와 차의 높이(cm) */ gate?: number; car?: number; folds?: { t: string; n: string }[]; stages?: string[] } = {}) {
  const [high, setHigh] = useState(car);
  const [top, setTop] = useState('');
  const [marks, setMarks] = useState<string[]>([]);
  const [fold, setFold] = useState<string[]>([]);
  const [step, setStep] = useState<'look' | 'run' | 'stop' | 'end'>('look');
  const [at, setAt] = useState(0);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const on = ['ready', 'run', 'stop', 'end', 'failed'].includes(s); setHigh(s === 'tall' ? gate + 8 : car); setTop(s === 'rack' ? '있어요' : on ? '없어요' : ''); setMarks(on ? [SPOTS[1]] : []); setFold(on ? folds.map((x) => x.t) : []); setAt(s === 'run' || s === 'stop' ? 2 : 0); setStep((['run', 'stop', 'end'].includes(s) ? s : 'look') as typeof step); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const over = high > gate, rack = top === '있어요', left = folds.length - fold.length, no = over || rack;
  const say = send.done ? '적어 뒀어요' : step === 'end' ? '함께 둘러봐요' : step === 'run' ? `${stages[at]} 단계예요` : step === 'stop' ? '멈췄어요' : over ? '이 차는 들어갈 수 없어요' : rack ? '짐을 내려야 들어가요' : !top ? '차 위에 실은 것이 있나요?' : left ? `${left}가지를 더 봐요` : '들어가도 돼요';
  const sub = send.done ? '이상이 있으면 가게가 살피고 연락드려요' : step === 'end' ? '새로 생긴 자국이 있으면 지금 말씀해 주세요' : step === 'run' ? `${stages.length}단계 가운데 ${at + 1}번째예요` : step === 'stop' ? '문을 열지 말고 차 안에서 기다려 주세요' : over ? `차가 ${tall(high)}, 입구가 ${josa(tall(gate), '이에요/예요')}. 손 세차를 해 드릴게요` : rack ? '짐받이나 상자가 솔에 걸려요. 손 세차도 있어요' : !top ? `차 높이 ${josa(tall(high), '은/는')} 괜찮아요` : left ? '손님과 함께 봐요' : ready;
  const go = () => { if (!top) { setBad('top'); seeBad(form); return; } if (left) { setBad('fold'); setTimeout(() => form.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus()); return; } send.go(() => { setAt(0); setStep('run'); send.reset(); }); };
  const next = () => { if (at + 1 < stages.length) setAt(at + 1); else setStep('end'); see(title); };
  const back = () => { if (demo.state !== 'normal') demo.back(); setHigh(car); setTop(''); setMarks([]); setFold([]); setStep('look'); setBad(''); send.reset(); see(title); };
  const px = 0.62, floor = 176, roof = floor - high * px, bar = floor - gate * px, run = step === 'run' || step === 'stop', cx = run ? 30 + at * 62 : 14;
  return (
    <States demo={demo} thumb={thumb} more={{ tall: '차가 높음', rack: '차 위에 짐', ready: '다 봄', run: '씻는 중', stop: '멈춤', end: '나옴' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`자동 세차, 입구 높이 ${tall(gate)}`} title={say} sub={sub} />
        <Off demo={demo} text="보고 적는 것은 그대로 돼요. 세차기는 기계 옆 단추로 움직여요." />
        {step !== 'end' && <svg className="gy-pic fu-wash" viewBox="0 0 420 196" role="img" aria-label={run ? `${stages.length}단계 가운데 ${at + 1}번째, ${stages[at]}` : `차 높이 ${tall(high)}, 입구 높이 ${tall(gate)}${over ? '. 차가 더 높아요' : ''}${rack ? '. 차 위에 짐이 있어요' : ''}`}>
          <path className="ground" d={`M0 ${floor}H420`} />
          {run ? <path className="hall" d={`M20 ${floor}V${bar}H400V${floor}`} /> : <><path className="hall" d={`M262 ${floor}V${bar}H412V${floor}`} /><path className={over ? 'bar low' : 'bar'} d={`M0 ${bar}H262`} /><text x="272" y={bar + 28}>입구 {tall(gate)}</text></>}
          <g className={no ? 'car bad' : 'car'} transform={`translate(${cx} 0)`}>{rack && <rect className="box" x="52" y={roof - 22} width="70" height="20" rx="4" />}<path className="body" d={`M4 ${floor - 14}V${floor - 46}Q6 ${floor - 58} 26 ${floor - 60}L44 ${roof + 8}Q48 ${roof} 58 ${roof}H118Q128 ${roof} 132 ${roof + 8}L148 ${floor - 58}Q164 ${floor - 54} 164 ${floor - 42}V${floor - 14}Z`} /><circle className="tyre" cx="40" cy={floor - 13} r="13" /><circle className="tyre" cx="128" cy={floor - 13} r="13" /><text x="86" y={floor - 30} textAnchor="middle">{run ? '' : tall(high)}</text></g>
          {run && stages.map((x, i) => <path key={x} className={i <= at ? 'jet on' : 'jet'} d={`M${74 + i * 68} ${bar + 6}v18`} />)}
        </svg>}
        {run && !thumb && <ol className="fu-stages">{stages.map((x, i) => <li key={x} data-on={i === at ? '' : undefined} aria-current={i === at ? 'step' : undefined}>{x}</li>)}</ol>}
        {step === 'look' && !thumb && !over && <div ref={form} className="fw-asks">
          <Chips legend="차 위에 실은 것" all={['없어요', '있어요']} on={[top]} onPick={(v) => { if (demo.state !== 'normal') demo.back(); setTop(v); setMarks(marks); setFold(fold); setBad(''); }} err={bad === 'top' && '차 위를 보고 골라 주세요'} />
          {top && !rack && <><Chips legend="이미 있던 흠집" all={SPOTS} on={marks} onPick={(v) => setMarks(flip(marks, v))} /><div role="group" aria-label="접고 끌 것">{folds.map((x) => <Check key={x.t} on={fold.includes(x.t)} onFlip={() => { setFold(flip(fold, x.t)); setBad(''); }} title={x.t} note={bad === 'fold' && !fold.includes(x.t) ? <span className="cr-warn">보고 나서 눌러 주세요</span> : x.n} />)}</div></>}
        </div>}
        {step === 'look' && !thumb && !no && <>{send.failed && <Line icon="error" warn>세차기가 답하지 않아요. 아직 움직이지 않았어요</Line>}<Go send={send} demo={demo} label="세차 시작" busy="세차기를 켜는 중" again="다시 시작하기" onGo={go} /></>}
        {step === 'look' && !thumb && no && <div className="gy-two"><button className="wc-btn is-filled" onClick={back}>손 세차로 안내</button><button className="wc-btn is-outline" onClick={back}>{over ? '높이 다시 재기' : '짐을 내렸어요'}</button></div>}
        {step === 'run' && <><Stop thumb={thumb} label="세차 멈추기" onStop={() => { setStep('stop'); see(title); }} />{!thumb && <button className="wc-btn is-outline tw-start" onClick={next}>{at + 1 < stages.length ? '다음 단계 보기' : '차가 나왔어요'}</button>}</>}
        {step === 'stop' && !thumb && <div className="gy-two"><button className="wc-btn is-outline" onClick={() => { setStep('run'); see(title); }}>이어서 씻기</button><button className="wc-btn is-outline" onClick={() => { setStep('end'); see(title); }}>여기서 끝내기</button></div>}
        {step === 'end' && !thumb && <><Kv rows={[['들어가기 전 흠집', marks.length ? marks.join(', ') : '없었어요']]} />{!send.done ? <div className="gy-two"><button className="wc-btn is-outline" onClick={() => send.go()} aria-disabled={send.busy || undefined}>{send.busy ? '적는 중' : '새 자국이 있어요'}</button><button className="wc-btn is-outline" onClick={back}>이상 없어요</button></div> : <button className="wc-btn is-outline tw-start" onClick={back}>다음 차 보기</button>}</>}
        <Hush thumb={thumb}>{step === 'look' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

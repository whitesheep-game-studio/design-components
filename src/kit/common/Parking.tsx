import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Go, Head, Kv, Line, Off, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './gym.css';
import './dental.css';
import './portrait.css';
import './fuel.css';
import './parking.css';

/*
 * WSDS 1.50.0 주차장 운영 8종.
 * 주차장과 차 번호, 시간은 지어낸 예시다. 칸의 크기, 정한 시간, 영상을 두는 날수, 할 일의 차례는 주차장이 정하고 앱이 넘긴다.
 * 열기와 멈추기, 내보내기는 묻지 않고, 아래와 안이 비었을 때만 움직인다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Big = ({ thumb, label, icon = 'pause', onPress }: { thumb: boolean; label: string; icon?: 'pause' | 'warning'; onPress: () => void }) => <button className="dt-stop" onClick={thumb ? undefined : onPress} tabIndex={thumb ? -1 : undefined}><Icon name={icon} size={34} />{label}</button>;
const Call = ({ label, onCall }: { label: string; onCall: () => void }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => { e.preventDefault(); onCall(); }}>{label}</a>;
/** 아직 고르지 않은 일에만 붙는 말 */
const Warn = ({ children }: { children: string }) => <span className="cr-warn">{children}</span>;
const Checks = ({ label, all, on, bad, warn, onFlip }: { label: string; all: string[]; on: string[]; bad?: boolean; warn?: string; onFlip: (t: string) => void }) => <div role="group" aria-label={label}>{all.map((t) => <Check key={t} on={on.includes(t)} onFlip={() => onFlip(t)} title={t} note={bad && !on.includes(t) ? <Warn>{warn ?? '보고 나서 눌러 주세요'}</Warn> : undefined} />)}</div>;
/** 차 번호는 가운데를 가린다. */
const veil = (p: string) => `${p.slice(0, -4)}••${p.slice(-2)}`;

/* ── 차단기 열기 ── */

const BELOW = ['비었어요', '차가 있어요', '안 보여요'];
const REASONS = ['번호를 못 읽음', '요금이 안 맞음', '차단기 고장', '급한 차'];

/** 열기는 묻지 않는다. 내리기는 아래가 비었다고 고른 뒤에만 보인다. */
export function GateOpen({ thumb = false, gate = '나가는 문 2번', plate = '127고4518', said = '번호를 못 읽었어요', waited = '1분', hand = '차단기 뒤쪽 검은 손잡이' }: P & { gate?: string; plate?: string; said?: string; waited?: string; /** 끊겼을 때 손으로 여는 곳 */ hand?: string } = {}) {
  const [step, setStep] = useState<'call' | 'open' | 'held' | 'down'>('call');
  const [below, setBelow] = useState('');
  const [why, setWhy] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep(['open', 'under', 'blind', 'clear'].includes(s) ? 'open' : s === 'held' ? 'held' : s === 'done' ? 'down' : 'call'); setBelow(s === 'under' ? BELOW[1] : s === 'blind' ? BELOW[2] : ['clear', 'done'].includes(s) ? BELOW[0] : ''); setWhy(s === 'held' ? REASONS[2] : s === 'done' ? REASONS[0] : ''); send.reset(); });
  const send = useSend(demo, title);
  const up = step === 'open' || step === 'held', car = below === BELOW[1], blind = below === BELOW[2], clear = below === BELOW[0];
  const say = step === 'call' ? said : step === 'down' ? '내렸어요' : step === 'held' ? '열어 두고 있어요' : car ? '아직 아래에 차가 있어요' : blind ? '내리지 않아요' : clear ? '이제 내려도 돼요' : '열렸어요';
  const sub = step === 'call' ? `${waited} 기다렸어요` : step === 'down' ? (why ? `까닭: ${why}` : '까닭은 나중에 적어도 돼요') : step === 'held' ? '고칠 때까지 저절로 내려오지 않아요' : car ? '다 지나간 뒤에 내려요' : blind ? '가서 보거나 열어 둬요' : clear ? '봉 아래에 아무도 없어요' : '화면에서 봉 아래를 봐 주세요';
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('call'); setBelow(''); setWhy(''); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ open: '열림', under: '아래에 차', blind: '안 보임', clear: '비었음', held: '열어 둠', done: '내림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={gate} title={say} sub={sub} />
        <Off demo={demo} text={`여기서는 열리지 않아요. ${josa(hand, '을/를')} 돌리면 열려요.`} />
        <svg className="gy-pic pk-gate" viewBox="0 0 420 210" role="img" aria-label={`차단봉이 ${up ? '올라가 있어요' : '내려와 있어요'}. ${step === 'call' ? `${veil(plate)} 차가 앞에 있어요` : car ? '아래에 차가 있어요' : blind ? '아래가 안 보여요' : clear ? '아래가 비었어요' : '아래를 아직 안 봤어요'}`}>
          <path className="ground" d="M0 190H420" />
          {(step === 'call' || car) && <g className={car ? 'car bad' : 'car'}><path className="body" d="M168 176V122L190 78Q194 70 204 70H306Q316 70 320 78L342 122V176Z" /><path className="glass" d="M194 116L208 86H302L316 116Z" /><rect className="lid" x="202" y="130" width="106" height="30" rx="5" /><text x="255" y="152" textAnchor="middle">{veil(plate)}</text><rect className="tyre" x="176" y="174" width="26" height="18" rx="4" /><rect className="tyre" x="308" y="174" width="26" height="18" rx="4" /></g>}
          {step !== 'call' && !car && <g><rect className={blind ? 'spot blind' : 'spot'} x="150" y="74" width="212" height="112" rx="14" />{step !== 'down' && <text x="256" y="137" textAnchor="middle">{blind ? '안 보여요' : clear ? '비었어요' : '아래를 봐요'}</text>}</g>}
          <rect className="post" x="52" y="96" width="44" height="94" rx="8" />{up ? <path className="arm" d="M74 112L108 12" /> : <path className="arm" d="M74 112H392" />}<circle className="pin" cx="74" cy="112" r="9" />
        </svg>
        {step === 'call' && <>{send.failed && !thumb && <Line icon="error" warn>차단기가 답하지 않아요. {josa(hand, '을/를')} 돌려 주세요</Line>}<Go send={send} demo={demo} label="열기" busy="여는 중" again="다시 열기" onGo={() => send.go(() => { setStep('open'); send.reset(); })} /></>}
        {up && !thumb && <div className="fw-asks">
          <Chips legend="봉 아래" all={BELOW} on={[below]} onPick={setBelow} />
          <Chips legend="연 까닭" all={REASONS} on={[why]} onPick={(v) => setWhy(v === why ? '' : v)} />
        </div>}
        {up && !thumb && <div className="gy-two">{clear && <button className="wc-btn is-filled" onClick={() => { setStep('down'); see(title); }}>내리기</button>}{step === 'open' && <button className="wc-btn is-outline" onClick={() => { setStep('held'); see(title); }}>열어 두기</button>}</div>}
        {step === 'down' && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다음 부름 보기</button>}
        <Hush thumb={thumb}>{up ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 번호판 바로잡기 ── */

export type Doubt = { /** 몇 번째 글자인지(0부터) */ i: number; maybe: string[] };
export type InCar = { plate: string; at: string };
const CARS: InCar[] = [{ plate: '127고4518', at: '9시 12분' }, { plate: '121고4570', at: '9시 40분' }, { plate: '38나4513', at: '10시 5분' }];
const DARK = '안 보여요';

/** 흐린 글자만 고친다. 안 읽히면 짐작하지 않고 들어온 때를 여쭙는다. */
export function PlateFix({ thumb = false, read = '121고4513', doubts = [{ i: 2, maybe: ['1', '7'] }, { i: 7, maybe: ['3', '8'] }], cars = CARS }: P & { read?: string; doubts?: Doubt[]; cars?: InCar[] } = {}) {
  const [got, setGot] = useState<Record<number, string>>({});
  const [car, setCar] = useState('');
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const right = Object.fromEntries(doubts.map((d) => [d.i, d.maybe[d.maybe.length - 1]])), first = Object.fromEntries(doubts.map((d) => [d.i, d.maybe[0]]));
  const demo = useDemoState((s) => { setGot(['match', 'failed', 'done'].includes(s) ? right : s === 'none' ? first : s === 'dark' ? { ...right, [doubts[0].i]: DARK } : s === 'fix' ? { [doubts[0].i]: right[doubts[0].i] } : {}); setCar(''); setBad(false); setDone(s === 'done'); send.reset(); });
  const send = useSend(demo, title);
  const dark = Object.values(got).includes(DARK), full = doubts.every((d) => got[d.i]);
  const now = [...read].map((c, i) => (got[i] && got[i] !== DARK ? got[i] : c)).join('');
  const hit = full && !dark ? cars.find((x) => x.plate === now) : undefined, it = hit ?? cars.find((x) => x.plate === car);
  const left = doubts.filter((d) => !got[d.i]).length;
  const say = done ? '번호를 고쳤어요' : it ? '들어온 차와 맞아요' : !full ? `글자 ${left}개가 흐려요` : dark ? '글자가 안 보여요' : '들어온 차에 없어요';
  const sub = done ? '요금도 이 차로 옮겼어요' : it ? `${it.at}에 들어온 차예요` : !full ? '사진을 보고 골라 주세요' : '언제 들어오셨는지 손님께 여쭤봐요';
  const pick = (i: number, v: string) => { setGot({ ...got, [i]: v }); setCar(''); setBad(false); send.reset(); };
  const go = () => { if (!full) { setBad(true); setTimeout(() => form.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus()); return; } if (it) send.go(() => { setDone(true); send.reset(); }); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setGot({}); setCar(''); setDone(false); send.reset(); see(title); };
  const name = (x: InCar) => `${x.at} ${x.plate}`;
  const w = 372 / read.length;
  return (
    <States demo={demo} thumb={thumb} more={{ fix: '고치는 중', match: '맞는 차', none: '맞는 차 없음', dark: '글자가 안 보임', done: '고침' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="나가는 문 2번 카메라" title={say} sub={sub} />
        <Off demo={demo} text="사진은 볼 수 있어요. 고친 번호는 이어진 뒤에 보내요." />
        <svg className="gy-pic pk-plate" viewBox="0 0 420 120" role="img" aria-label={`읽은 번호 ${[...now].map((c, i) => (doubts.some((d) => d.i === i) && !(got[i] && got[i] !== DARK) ? `${c} 흐림` : c)).join(' ')}`}>
          <rect className="lid" x="6" y="6" width="408" height="108" rx="14" />
          {[...now].map((c, i) => { const dim = doubts.some((d) => d.i === i), ok = got[i] && got[i] !== DARK; return <g key={i} className={dim ? (ok ? 'let ok' : 'let dim') : 'let'}>{dim && <rect x={24 + w * i + 2} y="22" width={w - 4} height="76" rx="6" />}<text x={24 + w * (i + 0.5)} y="78" textAnchor="middle">{dim && !ok ? '?' : c}</text></g>; })}
        </svg>
        {!thumb && !done && <div ref={form} className="fw-asks">
          {doubts.map((d) => <Chips key={d.i} legend={`${d.i + 1}번째 글자`} all={[...d.maybe, DARK]} on={[got[d.i] ?? '']} onPick={(v) => pick(d.i, v)} err={bad && !got[d.i] && '사진을 보고 골라 주세요'} />)}
          {full && !hit && <Chips legend="그 무렵 들어온 차" all={cars.map(name)} on={[it ? name(it) : '']} onPick={(v) => setCar(cars.find((x) => name(x) === v)?.plate ?? '')} />}
        </div>}
        {!done && it && <Kv rows={[['읽은 번호', read], ['고친 번호', it.plate], ['들어온 때', it.at]]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>고치지 못했어요. 고른 글자는 그대로 있어요</Line>}{(!full || it) && <Go send={send} demo={demo} label="이 차로 고치기" busy="고치는 중" again="다시 고치기" onGo={go} />}</>}
        {done && <><Kv rows={[['고치기 전', read], ['고친 번호', it?.plate ?? now], ['고친 때', '오늘 14시 20분']]} />{!thumb && <button className="wc-btn is-outline tw-start" onClick={again}>되돌리기</button>}</>}
        <Hush thumb={thumb}>{done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 기계식 주차 넣기 ── */

export type Size = { /** cm */ long: number; wide: number; high: number; /** kg */ heavy: number };
const m = (n: number) => `${(n / 100).toFixed(2)}m`;
const kg = (n: number) => `${n.toLocaleString('ko-KR')}kg`;
const EMPTY = ['모두 내렸어요', '안에 사람과 동물이 없어요', '거울을 접고 브레이크를 채웠어요', '짐칸과 문을 닫았어요'];

/** 하나라도 넘으면 움직이지 않는다. 안이 비었다고 눈으로 본 뒤에만 움직인다. */
export function LiftLoad({ thumb = false, car = { long: 495, wide: 186, high: 168, heavy: 1910 }, bay = { long: 520, wide: 200, high: 185, heavy: 2350 }, looks = EMPTY, other = '지상 1층 넓은 자리' }: P & { car?: Size; bay?: Size; looks?: string[]; /** 못 들어갈 때 갈 곳 */ other?: string } = {}) {
  const [seen, setSeen] = useState<string[]>([]);
  const [step, setStep] = useState<'ask' | 'run' | 'stop' | 'trap' | 'in'>('ask');
  const [safe, setSafe] = useState(false);
  const [bad, setBad] = useState(false);
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setSeen(['ready', 'run', 'stop', 'trap', 'in', 'failed'].includes(s) ? looks : []); setStep((['run', 'stop', 'trap', 'in'].includes(s) ? s : 'ask') as typeof step); setSafe(false); setBad(false); setCalled(false); send.reset(); });
  const send = useSend(demo, title);
  const it = demo.is('big') ? { ...car, high: bay.high + 7 } : car;
  const rows: [string, string, string, boolean][] = [['길이', m(it.long), m(bay.long), it.long > bay.long], ['너비', m(it.wide), m(bay.wide), it.wide > bay.wide], ['높이', m(it.high), m(bay.high), it.high > bay.high], ['무게', kg(it.heavy), kg(bay.heavy), it.heavy > bay.heavy]];
  const over = rows.filter((r) => r[3]), left = looks.filter((x) => !seen.includes(x)).length;
  const say = step === 'run' ? '움직이고 있어요' : step === 'stop' ? '멈췄어요' : step === 'trap' ? (called ? '구조대를 기다려요' : '119에 먼저 전화해요') : step === 'in' ? '자리에 들어갔어요' : over.length ? '이 차는 들어갈 수 없어요' : left ? '크기는 맞아요' : '움직여도 돼요';
  const sub = step === 'run' ? '끝날 때까지 자리를 지켜요' : step === 'stop' ? '안을 살피기 전에는 다시 움직이지 않아요' : step === 'trap' ? '기계를 다시 움직이지 않아요' : step === 'in' ? '23번 칸에 있어요' : over.length ? `${over.map((r) => `${r[0]} ${r[1]}`).join(', ')}. ${josa(other, '으로/로')} 안내해요` : left ? '눈으로 보고 하나씩 눌러 주세요' : '문 앞에서 물러나 주세요';
  const go = () => { if (left) { setBad(true); return; } send.go(() => { setStep('run'); send.reset(); }); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setSeen([]); setStep('ask'); setSafe(false); setBad(false); setCalled(false); send.reset(); see(title); };
  const cw = (it.long / bay.long) * 340, ch = (it.high / bay.high) * 110;
  return (
    <States demo={demo} thumb={thumb} more={{ big: '차가 높음', ready: '다 봄', run: '움직이는 중', stop: '멈춤', trap: '사람이 갇힘', in: '들어감' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="기계식 주차 1호기" title={say} sub={sub} />
        <Off demo={demo} text="크기는 그대로 볼 수 있어요. 움직이기와 멈추기는 기계 옆 단추로 해요." />
        {step !== 'trap' && <svg className="gy-pic pk-lift" viewBox="0 0 420 180" role="img" aria-label={`칸은 길이 ${m(bay.long)}, 높이 ${m(bay.high)}. 차는 길이 ${m(it.long)}, 높이 ${m(it.high)}${over.length ? '. 칸보다 커요' : ''}`}>
          <rect className="bay" x="40" y="40" width="340" height="110" /><path className="plate" d="M24 158H396" />
          <g className={over.length ? 'car bad' : 'car'} transform={`translate(${210 - cw / 2} ${150 - ch})`}><path className="body" d={`M0 ${ch - 12}V${ch * 0.62}Q0 ${ch * 0.5} 14 ${ch * 0.46}L${cw * 0.2} ${ch * 0.4}L${cw * 0.32} 6Q${cw * 0.34} 0 ${cw * 0.38} 0H${cw * 0.7}Q${cw * 0.74} 0 ${cw * 0.77} 6L${cw * 0.88} ${ch * 0.42}L${cw - 10} ${ch * 0.5}Q${cw} ${ch * 0.54} ${cw} ${ch * 0.64}V${ch - 12}Z`} /><circle className="tyre" cx={cw * 0.2} cy={ch - 14} r="15" /><circle className="tyre" cx={cw * 0.8} cy={ch - 14} r="15" /><text x={cw / 2} y={ch * 0.72} textAnchor="middle">{m(it.high)}</text></g>
          <text x="40" y="28">칸 높이 {m(bay.high)}</text>
        </svg>}
        {step === 'ask' && <table className="pk-size"><thead><tr><th scope="col">재는 곳</th><th scope="col">이 차</th><th scope="col">칸</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]} data-over={r[3] ? '' : undefined}><th scope="row">{r[0]}</th><td>{r[1]}{r[3] && ' 넘음'}</td><td>{r[2]}까지</td></tr>)}</tbody></table>}
        {step === 'ask' && !thumb && !over.length && <><Checks label="눈으로 볼 것" all={looks} on={seen} bad={bad} onFlip={(t) => { setSeen(flip(seen, t)); setBad(false); }} />{send.failed && <Line icon="error" warn>기계가 답하지 않아요. 아직 움직이지 않았어요</Line>}<Go send={send} demo={demo} label="움직이기" busy="문을 닫는 중" again="다시 움직이기" onGo={go} /></>}
        {step === 'ask' && !thumb && over.length > 0 && <button className="wc-btn is-outline tw-start" onClick={again}>다시 재기</button>}
        {step === 'run' && <><Big thumb={thumb} label="멈추기" onPress={() => { setStep('stop'); see(title); }} />{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('in'); see(title); }}>칸에 다 들어갔어요</button>}</>}
        {step === 'stop' && !thumb && <><Check on={safe} onFlip={() => { setSafe(!safe); setBad(false); }} title="안에 아무도 없는 것을 봤어요" note={bad ? <Warn>직접 본 뒤에 눌러 주세요</Warn> : undefined} /><div className="gy-two"><button className="wc-btn is-outline" onClick={() => { if (!safe) { setBad(true); return; } setBad(false); setSafe(false); setStep('run'); see(title); }}>이어서 움직이기</button><button className="wc-btn is-danger" onClick={() => { setStep('trap'); see(title); }}>사람이 있어요</button></div></>}
        {step === 'trap' && !thumb && <><Call label={called ? '119에 다시 전화하기' : '119에 전화하기'} onCall={() => { setCalled(true); see(title); }} /><ul className="fu-no" aria-label="기다리는 동안"><li>기계의 전원을 끄고 아무도 만지지 않게 해요</li><li>안에 있는 분께 움직이지 말라고 말해요</li><li>기계 회사에도 함께 알려요</li></ul></>}
        {step === 'in' && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다음 차 받기</button>}
        <Hush thumb={thumb}>{step === 'ask' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 만차 표지판 ── */

export type Floor = { name: string; free: number; all: number };
const FLOORS: Floor[] = [{ name: '지하 1층', free: 4, all: 82 }, { name: '지하 2층', free: 17, all: 90 }, { name: '지하 3층', free: 31, all: 96 }];

/** 표지판에 보일 말을 그대로 보인다. 만차는 사람이 바꾼다. */
export function FullSign({ thumb = false, floors = FLOORS, apart = [['장애인 자리', 3], ['충전 자리', 1]], few = 10, near = '시청 옆 주차장', line = 2 }: P & { floors?: Floor[]; /** 따로 세는 자리 */ apart?: [string, number][]; /** 이보다 적으면 만차로 바꿀지 묻는다 */ few?: number; near?: string; /** 기다리는 차 */ line?: number } = {}) {
  const base = floors.map((x) => x.free);
  const [free, setFree] = useState(base);
  const [full, setFull] = useState(false);
  const [fix, setFix] = useState(false);
  const [told, setTold] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setFree(['near', 'failed'].includes(s) ? base.map((_, i) => (i === base.length - 1 ? 5 : i)) : s === 'full' ? base.map(() => 0) : s === 'free' ? base.map((_, i) => (i ? 2 : 0)) : base); setFull(s === 'full' || s === 'free'); setFix(s === 'count'); setTold(s === 'full'); send.reset(); });
  const send = useSend(demo, title);
  const sum = free.reduce((a, b) => a + b, 0), short = sum < few, dumb = send.failed;
  const say = dumb ? '표지판이 답하지 않아요' : full ? (sum ? `${sum}자리가 났어요` : '만차로 보여요') : sum === 0 ? '빈자리가 없어요' : short ? `${sum}자리 남았어요` : `${sum}자리 있어요`;
  const sub = dumb ? '지금 무엇이 보이는지 몰라요. 길가에 나가 봐 주세요' : full ? (sum ? `기다리는 차 ${line}대가 먼저예요` : told ? `${josa(near, '을/를')} 함께 알려요` : '자리가 나면 여기에 알려 드려요') : short ? '만차로 바꿀까요?' : '표지판에 자리 있음으로 보여요';
  const turn = () => send.go(() => { setFull(!full); setTold(false); send.reset(); });
  return (
    <States demo={demo} thumb={thumb} more={{ near: '거의 참', full: '만차', free: '자리가 남', count: '세어 고침' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="길가 표지판" title={say} sub={sub} />
        <Off demo={demo} text="표지판은 마지막 말을 그대로 보여요. 급하면 길가에 직접 세워 둬요." />
        <div className="pk-sign" data-full={full ? '' : undefined} role="img" aria-label={dumb ? '표지판에 무엇이 보이는지 몰라요' : `표지판에 보이는 말: ${full ? `만차${told ? `. ${near}` : ''}` : '자리 있음'}`}><b>{dumb ? '?' : full ? '만차' : '자리 있음'}</b>{full && told && !dumb && <span>{near}</span>}</div>
        <dl className="pk-floors">{floors.map((f, i) => <div key={f.name}><dt>{f.name}</dt><dd>{fix && !thumb ? <span className="pk-step"><button className="wc-btn is-outline" aria-label={`${f.name} 한 자리 줄이기`} disabled={!free[i]} onClick={() => setFree(free.map((x, k) => (k === i ? x - 1 : x)))}>−1</button><b aria-live="polite">{free[i]}</b><button className="wc-btn is-outline" aria-label={`${f.name} 한 자리 늘리기`} disabled={free[i] >= f.all} onClick={() => setFree(free.map((x, k) => (k === i ? x + 1 : x)))}>+1</button></span> : <><b>{free[i]}</b> / {f.all}</>}</dd></div>)}</dl>
        {!thumb && <p className="wc-muted">따로 세요: {apart.map(([k, v]) => `${k} ${v}`).join(', ')}</p>}
        {!thumb && full && !sum && <Check sw on={told} onFlip={() => setTold(!told)} title={`${near}도 함께 알리기`} />}
        {!thumb && <div className="gy-two">{(short || full) && !(full && !sum) ? <Go send={send} demo={demo} label={full ? '자리 있음으로' : '만차로 바꾸기'} busy="바꾸는 중" again="다시 바꾸기" onGo={turn} /> : <button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={turn}>{full ? '자리 있음으로' : '만차로 바꾸기'}</button>}<button className="wc-btn is-outline" onClick={() => setFix(!fix)}>{fix ? '다 셌어요' : '세어 보고 고치기'}</button></div>}
        <Hush thumb={thumb}>{fix ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 충전 자리 지키기 ── */

export type Bay = { no: number; kind: string; plate?: string; /** 세운 시간과 정한 시간(분) */ min: number; max: number; /** 충전이 끝났다 */ end?: boolean; /** 충전하지 않는 차 */ idle?: boolean };
const BAYS: Bay[] = [{ no: 1, kind: '빠른 충전', plate: '127고4518', min: 52, max: 60, end: true }, { no: 2, kind: '빠른 충전', plate: '38나4513', min: 18, max: 60 }, { no: 3, kind: '느린 충전', plate: '204더7720', min: 340, max: 840 }, { no: 4, kind: '느린 충전', min: 0, max: 840 }];
const long = (n: number) => (n < 60 ? `${n}분` : n % 60 ? `${Math.floor(n / 60)}시간 ${n % 60}분` : `${n / 60}시간`);

/** 넘기 전에 먼저 알린다. 신고는 저절로 하지 않는다. */
export function ChargeBay({ thumb = false, bays = BAYS, soon = 15, rest = 30, skip = '0시부터 6시까지는 세지 않아요' }: P & { bays?: Bay[]; /** 이만큼 남으면 알린다(분) */ soon?: number; /** 다시 보내기까지(분) */ rest?: number; skip?: string } = {}) {
  const top = [...bays].filter((x) => x.plate).sort((a, b) => a.max - a.min - (b.max - b.min))[0];
  const [all, setAll] = useState(bays);
  const [sent, setSent] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setAll(bays.map((x) => (x.no !== top.no ? x : s === 'fine' ? { ...x, min: 12, end: false } : s === 'over' ? { ...x, min: x.max + 25 } : s === 'idle' ? { ...x, idle: true, end: false, min: 9 } : s === 'moved' ? { ...x, plate: undefined, min: 0 } : x))); setSent(s === 'asked' ? top.no : 0); send.reset(); });
  const send = useSend(demo, title);
  const it = all.find((x) => x.idle) ?? [...all].filter((x) => x.plate && x.max - x.min <= soon).sort((a, b) => a.max - a.min - (b.max - b.min))[0];
  const over = it && it.min > it.max, none = all.filter((x) => !x.plate).length, asked = it && sent === it.no;
  const say = asked ? '부탁을 보냈어요' : !it ? (none ? `${none}자리가 비었어요` : '모두 충전하고 있어요') : it.idle ? `${it.no}번이 충전하지 않아요` : over ? `${it.no}번이 ${long(it.min - it.max)} 넘었어요` : `${it.no}번이 ${long(it.max - it.min)} 남았어요`;
  const sub = asked ? `${rest}분 뒤에 다시 보낼 수 있어요` : !it ? '옮길 때가 되면 여기에 알려 드려요' : it.idle ? '까닭이 있을 수 있어요. 먼저 여쭤봐요' : it.end ? '충전은 끝났어요' : '아직 충전하고 있어요';
  const note = it ? (it.idle ? `${it.no}번 충전 자리에 세우셨어요. 충전하지 않으시면 다른 자리로 옮겨 주실 수 있나요?` : `${it.no}번 충전 자리에서 ${it.end ? '충전이 끝났어요' : `${long(Math.abs(it.max - it.min))} 뒤면 정한 시간이에요`}. 기다리는 차가 있어요. 시간 되실 때 옮겨 주시면 고맙겠습니다.`) : '';
  const moved = () => { if (!it) return; setAll(all.map((x) => (x.no === it.no ? { ...x, plate: undefined, min: 0, end: false, idle: false } : x))); setSent(0); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ fine: '모두 넉넉함', over: '시간이 넘음', idle: '충전하지 않는 차', asked: '부탁을 보냄', moved: '옮김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`충전 자리 ${all.length}곳`} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 시간이에요. 부탁은 이어진 뒤에 보내요." />
        <ul className="pk-bays">{all.map((x) => <li key={x.no} data-is={!x.plate ? 'free' : x.min > x.max || x.idle ? 'over' : x === it ? 'soon' : undefined}><b>{x.no}번</b><span>{x.kind}{x.plate && <> <small>{veil(x.plate)}</small></>}</span><i aria-hidden="true"><u style={{ width: `${Math.min(100, (x.min / x.max) * 100)}%` }} /></i><span>{!x.plate ? '비었어요' : x.idle ? `${long(x.min)} 세움, 충전 안 함` : `${long(x.min)} / ${long(x.max)}${x.end ? ', 충전 끝남' : ''}`}</span></li>)}</ul>
        {!thumb && <p className="wc-muted">느린 충전은 {skip}</p>}
        {!thumb && it && !asked && <><blockquote className="pk-note"><p className="wc-muted">보낼 말</p><p>{note}</p></blockquote>{send.failed && <Line icon="error" warn>보내지 못했어요. 보낼 말은 그대로 있어요</Line>}</>}
        {!thumb && it && <div className="gy-two">{!asked && <Go send={send} demo={demo} label="부탁 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => { setSent(it.no); send.reset(); })} />}<button className="wc-btn is-outline" onClick={moved}>{it.no}번이 옮겼어요</button></div>}
        <Hush thumb={thumb}>{asked ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 맡은 차 열쇠 ── */

export type Tag = { /** 표 번호 */ no: number; hook: number; spot: string; /** 부른 때 */ called?: string; /** 걸이에서 나간 때 */ out?: string };
const TAGS: Tag[] = [{ no: 17, hook: 3, spot: '지하 2층 14', called: '2분 전' }, { no: 71, hook: 4, spot: '지하 2층 20' }, { no: 24, hook: 6, spot: '지하 1층 5', called: '방금' }, { no: 9, hook: 1, spot: '지상 3' }, { no: 33, hook: 8, spot: '지하 2층 2' }];
const PROOF = ['맡긴 때와 차를 말씀하셨어요', '적어 둔 전화번호가 맞아요'];

/** 표와 열쇠의 번호가 같을 때만 내준다. */
export function KeyRack({ thumb = false, tags = TAGS, hooks = 8, proof = PROOF }: P & { tags?: Tag[]; hooks?: number; /** 표가 없을 때 여쭐 것 */ proof?: string[] } = {}) {
  const queue = tags.filter((x) => x.called);
  const [gone, setGone] = useState<number[]>([]);
  const [no, setNo] = useState(queue[0]?.no ?? 0);
  const [hook, setHook] = useState(0);
  const [lost, setLost] = useState(false);
  const [saw, setSaw] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'pick' | 'fetch' | 'gave'>('pick');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const q = queue[0]; setGone([]); setNo(q?.no ?? 0); setHook(['match', 'failed', 'fetch', 'gave', 'lost'].includes(s) ? (q?.hook ?? 0) : s === 'differ' ? (tags.find((x) => !x.called)?.hook ?? 0) : 0); setLost(s === 'lost'); setSaw([]); setBad(false); setStep(s === 'fetch' ? 'fetch' : s === 'gave' ? 'gave' : 'pick'); send.reset(); });
  const send = useSend(demo, title);
  const wait = queue.filter((x) => !gone.includes(x.no)), it = tags.find((x) => x.no === no && !gone.includes(x.no)), away = demo.is('empty') && it === queue[0] ? '11시 5분' : it?.out;
  const at = (h: number) => tags.find((x) => x.hook === h && !gone.includes(x.no) && !(away && x === it) && !(step !== 'pick' && x === it));
  const key = at(hook), off = key && it && key.no !== it.no, ok = key && it && key.no === it.no;
  const say = step === 'gave' ? '차를 내드렸어요' : step === 'fetch' ? `${it?.spot}에서 가져와요` : !it ? '부른 차가 없어요' : away ? '걸이가 비었어요' : off ? '번호가 달라요' : lost ? '표가 없는 분이에요' : ok ? '번호가 같아요' : `${it.no}번 차를 불렀어요`;
  const sub = step === 'gave' ? `${no}번 표를 받아 뒀어요` : step === 'fetch' ? `${no}번 열쇠를 가지고 나갔어요` : !it ? '새로 부르면 여기에 알려 드려요' : away ? `${it.no}번 열쇠는 ${away}에 나갔어요` : off ? `표는 ${it.no}번, 열쇠는 ${key.no}번이에요. ${it.hook}번 걸이를 봐요` : lost ? '맡길 때 적은 것과 맞춰 봐요' : ok ? `${it.spot}에 있어요` : `${it.hook}번 걸이에 있어요. ${it.called ?? ''}`;
  const go = () => { if (lost && saw.length < proof.length) { setBad(true); return; } send.go(() => { setStep('fetch'); send.reset(); }); };
  const next = () => { if (demo.state !== 'normal') demo.back(); const g = [...gone, no]; setGone(g); setNo(queue.find((x) => !g.includes(x.no))?.no ?? 0); setHook(0); setLost(false); setSaw([]); setStep('pick'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ differ: '번호가 다름', match: '번호가 같음', lost: '표를 잃어버림', empty: '걸이가 빔', fetch: '가지러 감', gave: '내줌' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`부른 차 ${wait.length}대`} title={say} sub={sub} />
        <Off demo={demo} text="번호 맞추기는 그대로 해요. 적은 것은 이어지면 보내요." />
        {!thumb && step === 'pick' && wait.length > 1 && <Chips legend="부른 표" all={wait.map((x) => `${x.no}번`)} on={[`${no}번`]} onPick={(v) => { setNo(parseInt(v, 10)); setHook(0); setLost(false); setSaw([]); setBad(false); }} />}
        <ul className="pk-hooks" aria-label="열쇠 걸이">{Array.from({ length: hooks }, (_, i) => i + 1).map((h) => { const k = at(h); return <li key={h} data-is={!k ? 'none' : h === hook ? (off ? 'off' : 'on') : undefined}><button type="button" tabIndex={thumb ? -1 : undefined} disabled={!k || step !== 'pick'} aria-pressed={h === hook} aria-label={`${h}번 걸이, ${k ? `${k.no}번 열쇠` : '비었음'}`} onClick={() => { setHook(h); setBad(false); }}><small>{h}</small><b>{k ? k.no : '–'}</b></button></li>; })}</ul>
        {!thumb && step === 'pick' && it && !away && <>
          {lost && <Checks label="표 대신 볼 것" all={proof} on={saw} bad={bad} warn="여쭤보고 나서 눌러 주세요" onFlip={(t) => { setSaw(flip(saw, t)); setBad(false); }} />}
          {send.failed && <Line icon="error" warn>적지 못했어요. 아직 나가지 않은 것으로 있어요</Line>}
          <div className="gy-two">{ok && <Go send={send} demo={keep(demo)} label="차 가지러 가기" busy="적는 중" again="다시 적기" onGo={go} />}{!lost && <button className="wc-btn is-outline" onClick={() => { setLost(true); see(title); }}>표가 없으세요</button>}</div>
        </>}
        {!thumb && away && step === 'pick' && <><ul className="fu-no" aria-label="먼저 볼 곳"><li>{it?.spot}에 차가 있는지 봐요</li><li>나간 사람의 주머니와 옆 걸이를 봐요</li><li>손님께 조금 걸린다고 먼저 말해요</li></ul><button className="wc-btn is-outline tw-start" onClick={() => { demo.back(); see(title); }}>열쇠를 찾았어요</button></>}
        {!thumb && step === 'fetch' && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('gave'); see(title); }}>손님께 드렸어요</button>}
        {!thumb && step === 'gave' && <button className="wc-btn is-outline tw-start" onClick={next}>다음 차 보기</button>}
        <Hush thumb={thumb}>{step === 'pick' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 긁힘 알림 받기 ── */

const SIDES: [string, number, number][] = [['앞', 44, 90], ['왼쪽 앞', 120, 142], ['왼쪽 뒤', 270, 142], ['오른쪽 앞', 120, 38], ['오른쪽 뒤', 270, 38], ['뒤', 376, 90]];
const VEIL = ['다른 사람을 가렸어요', '다른 차 번호를 가렸어요'];

/** 영상을 먼저 지키고 답할 날을 정한다. 경찰에 먼저 말하라고 하지 않는다. */
export function ScrapeNote({ thumb = false, from = '어제 19시 10분', to = '오늘 9시 5분', gone = '1월 26일', answer = '1월 7일', lapsed = '12월 14일' }: P & { from?: string; to?: string; /** 영상이 지워지는 날 */ gone?: string; /** 늦어도 답할 날 */ answer?: string; lapsed?: string } = {}) {
  const [at, setAt] = useState<string[]>([]);
  const [kept, setKept] = useState(false);
  const [hid, setHid] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const on = ['kept', 'place', 'veil', 'shown'].includes(s); setKept(on); setAt(['place', 'veil', 'shown'].includes(s) ? [SIDES[2][0]] : []); setHid(['veil', 'shown'].includes(s) ? VEIL : []); setShown(s === 'shown'); setBad(false); send.reset(); });
  const send = useSend(demo, title), late = demo.is('late');
  const say = late ? '영상이 지워졌어요' : shown ? '보여 드렸어요' : !kept ? '영상부터 지켜요' : !at.length ? '어디가 긁혔나요?' : hid.length < VEIL.length ? '보여 드리기 전에 가려요' : '이제 보여 드려도 돼요';
  const sub = late ? `${lapsed}에 지워졌어요. 다른 길을 알려 드려요` : shown ? '보여 드린 때와 까닭을 적어 뒀어요' : !kept ? `그대로 두면 ${gone}에 지워져요` : `늦어도 ${answer}까지 답해요`;
  const show = () => { if (hid.length < VEIL.length) { setBad(true); return; } setShown(true); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setAt([]); setKept(false); setHid([]); setShown(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ kept: '영상을 지킴', place: '곳을 고름', veil: '다 가림', shown: '보여 드림', late: '지워짐' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="지하 2층 14" title={say} sub={sub} />
        <Off demo={demo} text="영상은 여기서 지킬 수 없어요. 관리실 녹화기에서 바로 지켜 주세요." />
        <svg className="gy-pic pk-top" viewBox="0 0 420 180" role="img" aria-label={at.length ? `긁힌 곳: ${at.join(', ')}` : '긁힌 곳을 아직 안 골랐어요'}>
          <rect className="body" x="30" y="26" width="360" height="128" rx="44" /><path className="glass" d="M128 48L108 40Q92 90 108 140L128 132ZM300 48L318 42Q330 90 318 138L300 132Z" /><rect className="roof" x="140" y="46" width="148" height="88" rx="14" /><text x="214" y="96" textAnchor="middle">앞은 왼쪽</text>
          {SIDES.filter((x) => at.includes(x[0])).map(([t, x, y]) => <g key={t} className="mark"><circle cx={x} cy={y} r="19" /><path d={`M${x - 8} ${y + 7}L${x - 2} ${y - 8}M${x} ${y + 8}L${x + 7} ${y - 6}`} /></g>)}
        </svg>
        <Kv rows={[['세운 때', from], ['본 때', to], ...(late ? [] : [[kept ? '지킨 영상' : '지워지는 날', kept ? '이 사이 모두' : gone] as [string, string]])]} />
        {!thumb && !late && !kept && <>{send.failed && <Line icon="error" warn>지키지 못했어요. 관리실 녹화기에서 바로 지켜 주세요</Line>}<Go send={send} demo={demo} label="이 사이 영상 지키기" busy="지키는 중" again="다시 지키기" onGo={() => send.go(() => { setKept(true); send.reset(); })} /></>}
        {!thumb && !late && !shown && <Chips legend="긁힌 곳" all={SIDES.map((x) => x[0])} on={at} onPick={(v) => setAt(flip(at, v))} />}
        {!thumb && kept && !shown && at.length > 0 && <><Checks label="보여 드리기 전에" all={VEIL} on={hid} bad={bad} warn="가리고 나서 눌러 주세요" onFlip={(t) => { setHid(flip(hid, t)); setBad(false); }} /><button className="wc-btn is-filled tw-start" onClick={show}>보여 드렸어요</button></>}
        {!thumb && late && <ul className="fu-no" aria-label="다른 길"><li>옆 차와 앞 차의 블랙박스를 함께 찾아봐요</li><li>손님의 보험 회사에 알릴 수 있어요</li><li>경찰에도 알릴 수 있어요</li></ul>}
        {!thumb && (late || shown) && <button className="wc-btn is-outline tw-start" onClick={again}>다른 알림 보기</button>}
        <Hush thumb={thumb}>{shown ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 물막이와 대피 ── */

const DOORS = ['앞쪽 경사로', '뒤쪽 경사로', '걸어 내려가는 계단'];
const LEVELS = ['지하 1층', '지하 2층', '지하 3층'];
const LOOKED = ['비었어요', '사람이 있어요', '몰라요'];
const AFTER = ['소방서가 들어가도 된다고 했어요', '전기와 가스를 살폈어요', '물을 다 빼냈어요'];

/** 물이 들어오면 묻지 않고 내보낸다. 차를 옮기라고 하지 않는다. */
export function FloodGate({ thumb = false, doors = DOORS, levels = LEVELS, rain = '한 시간에 42mm', words = '지하에 물이 들어와요. 차를 두고 계단으로 지금 나가 주세요. 다시 내려오지 마세요.' }: P & { doors?: string[]; levels?: string[]; rain?: string; /** 방송할 말 */ words?: string } = {}) {
  const [set, setSet] = useState<string[]>([]);
  const [step, setStep] = useState<'watch' | 'in' | 'dry' | 'open'>('watch');
  const [seen, setSeen] = useState<Record<string, string>>({});
  const [did, setDid] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const all = (v: string) => Object.fromEntries(levels.map((x) => [x, v])); setSet(['normal', 'offline'].includes(s) ? [] : s === 'part' ? doors.slice(0, 1) : doors); setStep(['in', 'unsure', 'clear', 'failed'].includes(s) ? 'in' : s === 'dry' ? 'dry' : s === 'open' ? 'open' : 'watch'); setSeen(s === 'clear' ? all(LOOKED[0]) : s === 'unsure' ? { ...all(LOOKED[0]), [levels[levels.length - 1]]: LOOKED[2] } : {}); setDid([]); setBad(false); setCalled(s === 'clear'); });
  const left = doors.filter((x) => !set.includes(x)), some = levels.filter((x) => seen[x] === LOOKED[1]), dark = levels.filter((x) => seen[x] === LOOKED[2]), clear = levels.every((x) => seen[x] === LOOKED[0]), stuck = demo.is('failed');
  const say = step === 'open' ? '다시 열었어요' : step === 'dry' ? '아직 열지 않아요' : step === 'in' ? (clear ? '지하가 모두 비었어요' : some.length ? `${some.join(', ')}에 사람이 있어요` : dark.length ? `${josa(dark.join(', '), '은/는')} 몰라요` : '차를 두고 모두 나가요') : left.length ? `물막이 ${left.length}곳이 남았어요` : '물막이를 모두 세웠어요';
  const sub = step === 'open' ? '물이 들어온 때와 연 때를 적어 뒀어요' : step === 'dry' ? '하나씩 살핀 뒤에 열어요' : step === 'in' ? (clear ? '물이 빠질 때까지 아무도 내려가지 않아요' : some.length ? '방송을 이어 가고 119에 층을 말해요' : dark.length ? '내려가서 보지 않고 119에 층을 말해요' : '방송을 되풀이하고 화면으로 층을 봐요') : left.length ? '물이 오기 전에 세워요' : '화면으로 물을 지켜봐요';
  const start = () => { setStep('in'); setSeen({}); setCalled(false); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setSet([]); setSeen({}); setDid([]); setCalled(false); setStep('watch'); see(title); };
  const wet = step === 'in';
  return (
    <States demo={demo} thumb={thumb} more={{ part: '하나 세움', up: '모두 세움', in: '물이 들어옴', unsure: '모르는 층', clear: '모두 비었음', dry: '물이 빠짐', open: '다시 엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'dry' || step === 'open' ? '비가 그쳤어요' : `비 ${rain}`} title={say} sub={sub} />
        <Off demo={demo} text="할 일은 그대로 볼 수 있어요. 문과 승강기는 관리실 단추로 멈춰요." />
        {step !== 'open' && <svg className="gy-pic pk-flood" viewBox="0 0 420 170" role="img" aria-label={wet ? '경사로로 물이 들어오고 있어요' : step === 'dry' ? '물이 빠졌어요' : `물막이 ${doors.length}곳 가운데 ${set.length}곳을 세웠어요`}>
          {step !== 'dry' && <path className="rain" d="M30 8L24 28M70 14L64 34M110 6L104 26M150 14L144 34" />}{step === 'watch' && <path className="water" d="M0 52H120V70H0Z" />}{wet && <path className="water" d="M0 40H128L286 134H420V160H280L122 70H0Z" />}
          <path className="ground" d="M0 70H130L282 160H420" /><path className="roof" d="M210 58H420" />
          {(set.length > 0 || wet) && <rect className="board" x="124" y="34" width="12" height="38" rx="2" />}<text x="430" y="48" textAnchor="end" dx="-14">지하</text>
          {step === 'dry' && <text x="350" y="128" textAnchor="middle">물이 빠짐</text>}
        </svg>}
        {step === 'watch' && <Big thumb={thumb} icon="warning" label="물이 들어왔어요" onPress={start} />}
        {step === 'watch' && !thumb && <div role="group" aria-label="물막이">{doors.map((t) => <Check key={t} on={set.includes(t)} onFlip={() => setSet(flip(set, t))} title={`${t}에 세웠어요`} />)}</div>}
        {step === 'in' && <>
          {stuck && <Line icon="error" warn>들어오는 문이 답하지 않아요. 문 앞에 사람이 서서 막아요</Line>}
          {!stuck && !thumb && <Line icon="check">들어오는 문을 막고 승강기와 기계식 주차를 멈췄어요</Line>}
          <blockquote className="pk-note"><p className="wc-muted">이대로 방송해요</p><p>{words}</p></blockquote>
          {!thumb && <Call label={called ? '119에 다시 전화하기' : '119에 전화하기'} onCall={() => setCalled(true)} />}
          {!thumb && levels.map((x) => <Chips key={x} legend={x} all={LOOKED} on={[seen[x] ?? '']} onPick={(v) => setSeen({ ...seen, [x]: v })} />)}
          {!thumb && clear && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('dry'); setDid([]); see(title); }}>물이 빠졌어요</button>}
        </>}
        {step === 'dry' && !thumb && <><Checks label="열기 전에" all={AFTER} on={did} bad={bad} warn="확인한 뒤에 눌러 주세요" onFlip={(t) => { setDid(flip(did, t)); setBad(false); }} /><button className="wc-btn is-outline tw-start" onClick={() => { if (did.length < AFTER.length) { setBad(true); return; } setStep('open'); see(title); }}>다시 열기</button></>}
        {step === 'open' && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>처음으로</button>}
        <Hush thumb={thumb}>{step === 'in' || step === 'watch' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

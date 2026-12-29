import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Chips, Field, Go, Head, Kv, Line, Off, comma, see } from './desk';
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
import './fuel.css';
import './parking.css';
import './butcher.css';
import './fish.css';
import './ricecake.css';

/*
 * WSDS 1.54.0 떡집 8종.
 * 가게와 떡, 값은 지어낸 예시다. 담그는 시간과 물, 켜 두께, 한 말의 kg, 두는 때는 가게가 정하고 앱이 넘긴다.
 * 셈한 값은 시작으로만 쓰고 끝은 만져 본 사람이 정한다. 오늘은 2026년 12월 29일 화요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main }: { children: ReactNode; onClick: () => void; main?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ label, onCall }: { label: string; onCall: () => void }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => { e.preventDefault(); onCall(); }}>{label}</a>;

const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);
/** 오늘 0시부터 센 분. 하루를 넘으면 내일이다. */
const clock = (m: number) => { const h = Math.floor(m / 60) % 24; return `${m >= 1440 ? '내일 ' : ''}${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m % 60 ? ` ${m % 60}분` : ''}`; };
/** 예제에서만 시간을 빨리 흘린다. */
function useTick(on: boolean, quick: number, add: (f: (x: number) => number) => void) {
  useEffect(() => { if (!on) return; const t = setInterval(() => add((x) => x + quick), 1000); return () => clearInterval(t); }, [on, quick, add]);
}
const Count = ({ label, n, unit, min = 0, max = 99, onChange }: { label: string; n: number; unit: string; min?: number; max?: number; onChange: (n: number) => void }) => <li><b>{label}</b><button className="wc-btn is-outline" aria-label={`${label} 하나 줄이기`} disabled={n <= min} onClick={() => onChange(n - 1)}>−</button><output aria-label={label}>{n}{unit}</output><button className="wc-btn is-outline" aria-label={`${label} 하나 늘리기`} disabled={n >= max} onClick={() => onChange(n + 1)}>+</button></li>;

/* ── 쌀 불리기 ── */

export type Grain = { name: string; /** 담그는 분 */ soak: number; /** 물 빼는 분 */ drain: number };
const GRAINS: Grain[] = [{ name: '멥쌀', soak: 480, drain: 30 }, { name: '찹쌀', soak: 360, drain: 30 }, { name: '현미', soak: 720, drain: 30 }];
const STEAM = [1740, 1800, 1920, 2040];
const GRAIN = ['쉽게 부서져요', '가운데가 딱딱해요'], WATER = ['맑아요', '흐려요', '시큼한 냄새가 나요'];
type SoakStep = 'plan' | 'soak' | 'check' | 'long' | 'cloudy' | 'sour' | 'drain' | 'done' | 'aside';

/** 찔 때에서 거꾸로 센다. 시간이 되어도 다 불었다고 하지 않고 쌀알을 눌러 보게 한다. */
export function RiceSoak({ thumb = false, grains = GRAINS, times = STEAM, now = 1200, more = 60, quick = 120 }: P & { grains?: Grain[]; /** 고를 수 있는 찔 때(오늘 0시부터의 분) */ times?: number[]; now?: number; /** 덜 불었을 때 더 담그는 분 */ more?: number; /** 예제에서 1초에 흐르는 분 */ quick?: number } = {}) {
  const [name, setName] = useState(grains[0].name);
  const [steam, setSteam] = useState(times[1]);
  const [step, setStep] = useState<SoakStep>('plan');
  const [past, setPast] = useState(0);
  const [need, setNeed] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(s === 'late' ? grains[2].name : grains[0].name); setSteam(times[1]); setStep((({ soak: 'soak', check: 'check', hard: 'soak', long: 'long', cloudy: 'cloudy', sour: 'sour', drain: 'drain', done: 'done', failed: 'drain' }) as Record<string, SoakStep>)[s] ?? 'plan'); setPast(s === 'soak' ? 180 : s === 'failed' ? grains[0].drain : 0); setNeed(s === 'hard' ? more : s === 'soak' ? grains[0].soak : 0); send.reset(); });
  const send = useSend(demo, title);
  const g = grains.find((x) => x.name === name) ?? grains[0], put = steam - g.drain - g.soak, late = step === 'plan' && put < now, fit = times.find((t) => t - g.drain - g.soak >= now);
  const still = demo.is('soak', 'hard', 'drain');
  useTick(!thumb && !still && (step === 'soak' || (step === 'drain' && past < g.drain)), step === 'drain' ? 15 : quick, setPast);
  useEffect(() => { if (step === 'soak' && past >= need) { setStep('check'); setPast(0); } }, [step, past, need]);
  const left = Math.max(0, (step === 'drain' ? g.drain : need) - past), dry = step === 'drain' && !left;
  const say = { plan: late ? '담글 때가 지났어요' : `${clock(put)}에 담가요`, soak: `${span(left)} 더 담가요`, check: '쌀알을 눌러 봐요', long: '오래 담가 뒀어요', cloudy: '물을 갈아요', sour: '이 쌀은 빻지 않아요', drain: dry ? '물이 다 빠졌는지 봐요' : `${span(left)} 물을 빼요`, done: '빻아도 돼요', aside: '따로 뒀어요' }[step];
  const sub = { plan: late ? (fit ? `시간을 줄이지 않고 찔 때를 ${josa(clock(fit), '으로/로')} 옮겨요` : '오늘은 다른 쌀로 해요') : `${josa(name, '은/는')} ${span(g.soak)} 담그고 ${span(g.drain)} 물을 빼요`, soak: '시간이 되면 쌀알을 눌러 봐요', check: '손톱으로 눌러 가운데까지 부서지는지 봐요', long: '물과 냄새를 먼저 봐요', cloudy: '맑은 물로 갈고 쌀알을 눌러 봐요', sour: '씻어도 쓰지 않아요. 사장님께 알려요', drain: dry ? '체를 흔들어 물이 떨어지지 않으면 돼요' : '체에 받쳐 둬요', done: `${clock(steam)}에 찔 쌀이에요`, aside: '사장님과 정해요' }[step];
  const to = (s: SoakStep) => { setStep(s); setPast(0); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); to('plan'); };
  const wet = ['soak', 'check', 'long', 'cloudy', 'sour'].includes(step), a = Math.min(put, now) - 30, x = (m: number) => 24 + 372 * ((m - a) / (steam - a + 30));
  return (
    <States demo={demo} thumb={thumb} more={{ late: '때가 지남', soak: '담그는 중', check: '눌러 보기', hard: '더 담그기', long: '오래 담금', cloudy: '물이 흐림', sour: '쉰 냄새', drain: '물 빼기', done: '다 됨' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 불리기`} title={say} sub={sub} />
        <Off demo={demo} text="시간은 이 기기에서 그대로 재요." />
        <svg className="gy-pic rc-pic" viewBox="0 0 420 176" role="img" aria-label={`${clock(put)}에 담그고 ${clock(steam - g.drain)}에 건져 ${clock(steam)}에 쪄요. ${wet ? '쌀이 물에 담겨 있어요' : '쌀이 체에 있어요'}`}>
          {wet ? <><path className="water" d="M120 28H300L284 88Q280 98 268 98H152Q140 98 136 88Z" /><path className="glass" d="M106 12H314M114 12L136 88Q140 98 152 98H268Q280 98 284 88L306 12" /></> : <><path className="glass" d="M106 40H314M124 40Q132 92 210 92T296 40" /><path className="glass thin" d="M150 62L160 78M180 66L186 86M210 68V88M240 66L234 86M270 62L260 78" /></>}
          {[[162, 84], [180, 88], [198, 84], [216, 88], [234, 84], [252, 88], [171, 74], [190, 76], [208, 73], [226, 76], [245, 74]].map(([p, q], i) => <ellipse key={i} className="grain" cx={p} cy={q - (wet ? 0 : 22)} rx="8" ry="4.5" transform={`rotate(${i % 2 ? 24 : -18} ${p} ${q - (wet ? 0 : 22)})`} />)}
          <path className="rail" d="M24 130H396" /><path className="on" d={`M${x(put)} 130H${x(steam - g.drain)}`} /><path className="dry" d={`M${x(steam - g.drain)} 130H${x(steam)}`} />
          {step === 'plan' && <path className="pin" d={`M${x(now)} 116V144`} />}
          <text x={Math.max(24, x(put))} y="166">담그기</text><text x={x(steam)} y="166" textAnchor="end">찌기</text>
        </svg>
        <Kv rows={[['담글 때', clock(put)], ['건질 때', clock(steam - g.drain)], ['찔 때', clock(steam)]]} />
        {!thumb && step === 'plan' && <div className="fw-asks"><Chips legend="쌀" all={grains.map((v) => v.name)} on={[name]} onPick={setName} /><Chips legend="찔 때" all={times.map(clock)} on={[clock(steam)]} onPick={(v) => setSteam(times.find((t) => clock(t) === v) ?? steam)} /></div>}
        {!thumb && step === 'plan' && (late ? fit && <Btn main onClick={() => { setSteam(fit); see(title); }}>{`${josa(clock(fit), '으로/로')} 옮기기`}</Btn> : <Btn main onClick={() => { setNeed(g.soak); to('soak'); }}>담갔어요</Btn>)}
        {!thumb && step === 'check' && <Chips legend="쌀알이 어때요" all={GRAIN} on={[]} onPick={(v) => { if (v === GRAIN[0]) to('drain'); else { if (demo.state !== 'normal') demo.back(); setNeed(more); to('soak'); } }} />}
        {!thumb && step === 'long' && <Chips legend="물이 어때요" all={WATER} on={[]} onPick={(v) => to(v === WATER[0] ? 'check' : v === WATER[1] ? 'cloudy' : 'sour')} />}
        {!thumb && step === 'cloudy' && <Btn main onClick={() => to('check')}>물을 갈았어요</Btn>}
        {!thumb && step === 'sour' && <Btn main onClick={() => to('aside')}>따로 뒀어요</Btn>}
        {!thumb && dry && <><Fail on={send.failed}>적지 못했어요. 쌀은 빻아도 돼요</Fail><Go send={send} demo={keep(demo)} label="물이 다 빠졌어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => to('done'))} /></>}
        {!thumb && ['done', 'aside'].includes(step) && <Btn onClick={again}>다른 쌀 불리기</Btn>}
        <Hush thumb={thumb}>{['plan', 'check'].includes(step) || dry ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 물 주기 ── */

const FEEL = ['바로 부서져요', '잘 뭉쳐요', '질어요'];
const NOTE = ['던지면 가루가 돼요', '던져도 덩어리로 있어요', '손에 묻어나요'];
type WetStep = 'first' | 'feel' | 'dry' | 'right' | 'wet' | 'much' | 'unsure' | 'saved';

/** 물은 뺄 수 없다. 조금 주고 다시 쥐게 하고 정한 끝을 넘으면 더 주기를 보이지 않는다. */
export function WaterFeel({ thumb = false, flour = 1000, first = 100, add = 20, most = 160, mix = 100 }: P & { /** 쌀가루 g */ flour?: number; first?: number; /** 한 번에 더 주는 물 */ add?: number; /** 물의 끝 */ most?: number; /** 질 때 섞는 가루 */ mix?: number } = {}) {
  const [given, setGiven] = useState(0);
  const [extra, setExtra] = useState(0);
  const [step, setStep] = useState<WetStep>('first');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ feel: 'feel', dry: 'dry', right: 'right', failed: 'right', wet: 'wet', much: 'much', unsure: 'unsure', saved: 'saved' }) as Record<string, WetStep>)[s] ?? 'first'); setGiven(s === 'normal' || s === 'offline' ? 0 : s === 'much' ? most : ['right', 'failed', 'saved', 'wet'].includes(s) ? first + add : first); setExtra(0); send.reset(); });
  const send = useSend(demo, title);
  const now = ({ dry: 0, much: 0, right: 1, wet: 2 } as Record<string, number>)[step] ?? -1;
  const say = { first: `물 ${first}g을 먼저 줘요`, feel: '한 줌 쥐었다 던져 봐요', dry: `${add}g만 더 줘요`, right: '물은 이만하면 돼요', wet: `쌀가루 ${mix}g을 섞어요`, much: '물을 그만 줘요', unsure: '다른 사람과 함께 쥐어 봐요', saved: '오늘 물을 적었어요' }[step];
  const sub = { first: '한 번에 다 주지 않아요', feel: '손에 쥐었다가 가볍게 던져요', dry: '주고 나서 체에 치고 다시 쥐어요', right: '체에 한 번 더 치고 시루에 안쳐요', wet: '물은 뺄 수 없어요. 같은 쌀가루를 섞어요', much: `정한 끝 ${most}g까지 줬어요. 사장님과 봐요`, unsure: '물은 그동안 더 주지 않아요', saved: `쌀가루 ${comma(flour + extra)}g에 물 ${given}g` }[step];
  const to = (s: WetStep) => { setStep(s); send.reset(); see(title); };
  const pour = (n: number) => { setGiven(given + n); to('feel'); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setGiven(0); setExtra(0); to('first'); };
  return (
    <States demo={demo} thumb={thumb} more={{ feel: '쥐어 보기', dry: '부서짐', right: '뭉침', wet: '질음', much: '물이 끝까지', unsure: '모름', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`쌀가루 ${comma(flour + extra)}g`} title={say} sub={sub} />
        <Off demo={demo} text="물은 그대로 줄 수 있어요. 적은 것은 이어지면 보내요." />
        <div className="rc-water" role="img" aria-label={`준 물 ${given}g. 끝은 ${most}g`}><i style={{ width: `${Math.min(100, (given / most) * 100)}%` }} /><span>{`준 물 ${given}g`}</span><span>{`끝 ${most}g`}</span></div>
        <fieldset className="rc-feel"><legend>쥐어 보니</legend>{FEEL.map((f, i) => <button key={f} type="button" tabIndex={thumb ? -1 : undefined} disabled={!thumb && step !== 'feel' && now !== i && step !== 'unsure'} aria-pressed={now === i} onClick={thumb ? undefined : () => { if (step === 'feel' || step === 'unsure') to(i === 1 ? 'right' : i === 2 ? 'wet' : given + add > most ? 'much' : 'dry'); }}>
          <svg viewBox="0 0 120 76" aria-hidden="true">{i === 0 ? <>{[[30, 60, 7], [48, 64, 5], [60, 54, 9], [78, 62, 6], [92, 58, 5], [42, 48, 4], [72, 44, 4], [22, 68, 3], [104, 67, 3], [58, 68, 4]].map(([x, y, r]) => <circle key={x} className="lump" cx={x} cy={y} r={r} />)}</> : i === 1 ? <><path className="lump" d="M28 52Q24 30 44 24Q60 14 78 24Q98 32 92 52Q86 68 60 68T28 52Z" /><path className="mark" d="M42 40Q50 32 58 38M62 48Q72 40 80 46" /></> : <><path className="lump" d="M22 62Q18 46 34 40Q40 20 60 24Q84 18 88 40Q104 46 98 62Q60 74 22 62Z" /><path className="drop" d="M34 10Q42 22 34 26T34 10M88 8Q96 20 88 24T88 8" /></>}</svg><b>{f}</b><small>{NOTE[i]}</small></button>)}</fieldset>
        {!thumb && step === 'first' && <Btn main onClick={() => pour(first)}>{`${first}g을 줬어요`}</Btn>}
        {!thumb && step === 'feel' && <Btn onClick={() => to('unsure')}>모르겠어요</Btn>}
        {!thumb && step === 'dry' && <Btn main onClick={() => pour(add)}>{`${add}g을 주고 체에 쳤어요`}</Btn>}
        {!thumb && step === 'wet' && <Btn main onClick={() => { setExtra(extra + mix); to('feel'); }}>{`${mix}g을 섞었어요`}</Btn>}
        {!thumb && step === 'right' && <><Fail on={send.failed}>적지 못했어요. 떡은 이어서 만들어도 돼요</Fail><Go send={send} demo={keep(demo)} label={`오늘 물 ${given}g 적기`} busy="적는 중" again="다시 적기" onGo={() => send.go(() => to('saved'))} /></>}
        {!thumb && ['saved', 'much'].includes(step) && <Btn onClick={again}>다른 가루에 물 주기</Btn>}
        <Hush thumb={thumb}>{['first', 'saved'].includes(step) ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 시루 안치기 ── */

export type Layer = { name: string; cm: number; /** 고물이면 참 */ fill?: boolean };
const LAYERS: Layer[] = [{ name: '팥고물', cm: 1, fill: true }, { name: '쌀가루', cm: 3 }, { name: '팥고물', cm: 1, fill: true }, { name: '쌀가루', cm: 3 }, { name: '팥고물', cm: 1, fill: true }];
const PUFF = ['고르게 올라와요', '한쪽만 올라와요', '아직이에요'], POKE = ['깨끗해요', '가루가 묻어요'];
type SteamStep = 'stack' | 'score' | 'puff' | 'seal' | 'steam' | 'poke' | 'rest' | 'open' | 'out';

/** 김이 고르게 오른 때부터 잰다. 시간이 되어도 찔러 본 답을 받는다. */
export function SteamerLayers({ thumb = false, layers = LAYERS, thick = 4, cook = 25, more = 5, rest = 5, quick = 5 }: P & { layers?: Layer[]; /** 쌀가루 한 켜의 끝 cm */ thick?: number; cook?: number; more?: number; rest?: number; quick?: number } = {}) {
  const [n, setN] = useState(0);
  const [cm, setCm] = useState<number | null>(null);
  const [step, setStep] = useState<SteamStep>('stack');
  const [need, setNeed] = useState(cook);
  const [past, setPast] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ score: 'score', puff: 'puff', uneven: 'seal', steam: 'steam', poke: 'poke', sticky: 'steam', rest: 'rest', open: 'open', failed: 'open', out: 'out' }) as Record<string, SteamStep>)[s] ?? 'stack'); setN(['normal', 'offline'].includes(s) ? 0 : ['stack', 'thick'].includes(s) ? 3 : layers.length); setCm(s === 'thick' ? 6 : null); setNeed(s === 'sticky' ? more : s === 'rest' ? rest : cook); setPast(s === 'steam' ? 10 : 0); send.reset(); });
  const send = useSend(demo, title);
  const it = layers[Math.min(n, layers.length - 1)], deep = cm ?? it.cm, over = step === 'stack' && !it.fill && deep > thick, left = Math.max(0, need - past), hot = ['steam', 'poke', 'rest'].includes(step);
  useTick(!thumb && ['steam', 'rest'].includes(step) && !demo.is('steam', 'sticky', 'rest'), quick, setPast);
  useEffect(() => { if (past >= need && ['steam', 'rest'].includes(step)) { setStep(step === 'steam' ? 'poke' : 'open'); setPast(0); } }, [step, past, need]);
  const say = { stack: over ? '켜가 너무 두꺼워요' : `${josa(it.name, '을/를')} ${deep}cm 깔아요`, score: '칼금을 내요', puff: '김이 어떻게 올라오나요', seal: '새는 틈을 막아요', steam: `${left}분 더 쪄요`, poke: '가운데를 찔러 봐요', rest: `불을 끄고 ${left}분 둬요`, open: '뚜껑을 열어요', out: '다 쪘어요' }[step];
  const sub = { stack: over ? `${thick}cm까지 깔아요. 더 두꺼우면 가운데가 설익어요` : `${layers.length}켜 가운데 ${n + 1}번째`, score: '찌고 나면 갈라져요. 지금 바닥까지 그어요', puff: '고르게 올라온 때부터 시간을 재요', seal: '시루와 솥 사이에 반죽을 둘러요', steam: '김이 고르게 오른 때부터 쟀어요', poke: '젓가락을 바닥까지 넣었다 빼요', rest: '뚜껑은 덮어 둬요', open: '몸에서 먼 쪽부터 열어 김을 빼요', out: '한 김 식힌 뒤에 잘라요' }[step];
  const to = (s: SteamStep) => { setStep(s); setPast(0); send.reset(); see(title); };
  const lay = () => { setCm(null); if (n + 1 >= layers.length) { setN(layers.length); to('score'); } else { setN(n + 1); see(title); } };
  const again = () => { if (demo.state !== 'normal') demo.back(); setN(0); setCm(null); setNeed(cook); to('stack'); };
  let y = 150;
  const shown = [...layers.slice(0, n), ...(over ? [{ ...it, cm: deep }] : [])];
  return (
    <States demo={demo} thumb={thumb} more={{ stack: '쌓는 중', thick: '두꺼움', score: '칼금', puff: '김 보기', uneven: '한쪽만', steam: '찌는 중', poke: '찔러 보기', sticky: '더 찌기', rest: '뜸', open: '뚜껑 열기', out: '다 찜' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="팥시루떡" title={say} sub={sub} />
        <Off demo={demo} text="차례와 시간은 이 기기에서 그대로 봐요." />
        <svg className="gy-pic rc-pic rc-siru" viewBox="0 -36 420 246" role="img" aria-label={`시루. 아래부터 ${shown.length ? shown.map((l) => `${l.name} ${l.cm}cm`).join(', ') : '비어 있어요'}${hot ? '. 김이 올라와요' : ''}`}>
          {shown.map((l, i) => { const h = l.cm * 11; y -= h; return <g key={i} data-over={over && i === shown.length - 1 ? '' : undefined}><rect className={l.fill ? 'bean' : 'flour'} x="112" y={y} width="196" height={h} />{l.fill && [128, 152, 176, 200, 224, 248, 272, 294].map((x) => <circle key={x} className="dot" cx={x} cy={y + h / 2} r="3" />)}</g>; })}
          {['puff', 'seal', 'steam', 'poke', 'rest', 'open', 'out'].includes(step) && [161, 210, 259].map((x) => <path key={x} className="score" d={`M${x} ${y}V150`} />)}
          {step === 'score' && [161, 210, 259].map((x) => <path key={x} className="score todo" d={`M${x} ${y - 12}V150`} />)}
          <path className="glass" d="M100 36L108 152H312L320 36" /><path className="glass" d="M84 166H336M96 166L108 200H312L324 166" />
          {['steam', 'rest'].includes(step) && <path className="lid" d="M92 34Q210 4 328 34Z" />}
          {step === 'seal' ? <path className="steam" d="M334 154q14 -8 6 -22t8 -22" /> : ['steam', 'poke'].includes(step) && [150, 210, 270].map((x) => <path key={x} className="steam" d={`M${x} ${step === 'poke' ? 24 : 0}q-10 -7 0 -14t0 -14`} />)}
          {step === 'seal' && <path className="leak" d="M312 152L328 166" />}{step === 'poke' && <path className="stick" d="M236 -26L214 148" />}
        </svg>
        {!thumb && step === 'stack' && !it.fill && <Chips legend="쌀가루 두께" all={['3cm', '4cm', '6cm']} on={[`${deep}cm`]} onPick={(v) => setCm(parseInt(v, 10))} />}
        {!thumb && step === 'stack' && (over ? <Btn main onClick={() => { setCm(3); see(title); }}>3cm로 덜어 내기</Btn> : <Btn main onClick={lay}>깔았어요</Btn>)}
        {!thumb && step === 'score' && <Btn main onClick={() => to('puff')}>칼금을 냈어요</Btn>}
        {!thumb && step === 'puff' && <Chips legend="김" all={PUFF} on={[]} onPick={(v) => { if (v === PUFF[0]) { setNeed(cook); to('steam'); } else if (v === PUFF[1]) to('seal'); }} />}
        {!thumb && step === 'seal' && <Btn main onClick={() => to('puff')}>틈을 막았어요</Btn>}
        {!thumb && step === 'poke' && <Chips legend="젓가락" all={POKE} on={[]} onPick={(v) => { if (demo.state !== 'normal') demo.back(); setN(layers.length); setNeed(v === POKE[0] ? rest : more); to(v === POKE[0] ? 'rest' : 'steam'); }} />}
        {!thumb && step === 'open' && <><Fail on={send.failed}>적지 못했어요. 떡은 꺼내도 돼요</Fail><Go send={send} demo={keep(demo)} label="떡을 꺼냈어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => to('out'))} /></>}
        {!thumb && step === 'out' && <Btn onClick={again}>다음 시루 안치기</Btn>}
        <Hush thumb={thumb}>{['steam', 'rest'].includes(step) ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 되와 말 ── */

const UNITS = ['되', '말', 'kg'], SELF = '가게 쌀', BRING = '손님이 가져온 쌀';
const NUM = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
const round = (n: number) => Math.round(n * 10) / 10;

/** 한 말이 서로 다르다. kg으로 되묻고 맞다고 한 뒤에만 주문으로 보낸다. */
export function RiceMeasure({ thumb = false, mal = 8, most = 24, puff = 1.3, scale = 15.4 }: P & { /** 우리 가게의 한 말 kg. 정하지 않았으면 null */ mal?: number | null; /** 한 번에 찌는 끝 kg */ most?: number; /** 떡이 되면 늘어나는 배수 */ puff?: number; /** 저울 값(예시) */ scale?: number } = {}) {
  const [unit, setUnit] = useState('말');
  const [n, setN] = useState(2);
  const [said, setSaid] = useState('');
  const [whose, setWhose] = useState(SELF);
  const [step, setStep] = useState<'pick' | 'ask' | 'weigh' | 'ok' | 'sent'>('pick');
  const [real, setReal] = useState<number | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setUnit(s === 'bykg' ? 'kg' : s === 'none' ? '말' : '말'); setN(s === 'bykg' ? 20 : s === 'much' ? 4 : 2); setSaid(s === 'bykg' ? '두 말' : ''); setWhose(['weigh', 'weighed'].includes(s) ? BRING : SELF); setStep((({ ask: 'ask', weigh: 'weigh', weighed: 'ok', ok: 'ok', failed: 'ok', sent: 'sent' }) as Record<string, 'ask' | 'weigh' | 'ok' | 'sent'>)[s] ?? 'pick'); setReal(s === 'weighed' ? scale : null); send.reset(); });
  const send = useSend(demo, title);
  const one = demo.is('none') ? null : mal, none = unit !== 'kg' && one === null, kg = real ?? round(unit === 'kg' ? n : (one ?? 0) * (unit === '되' ? n / 10 : n)), word = unit === 'kg' ? `${n}kg` : `${NUM[n] ?? n} ${unit}`, first = said || word, turns = Math.ceil(kg / most);
  const say = none ? '한 말이 정해지지 않았어요' : step === 'pick' ? `쌀 ${kg}kg이에요` : step === 'ask' ? `쌀 ${kg}kg이 맞으세요?` : step === 'weigh' ? '쌀을 달아 봐요' : step === 'ok' ? `쌀 ${kg}kg으로 해요` : '주문을 보냈어요';
  const sub = none ? '셈하지 않고 kg으로 받아요' : step === 'pick' ? (unit === 'kg' ? (said ? `손님은 ${said}이라고 했어요` : 'kg으로 받았어요') : `${word}. 우리 가게의 한 말은 ${one}kg이에요`) : step === 'ask' ? `떡으로는 ${Math.round(kg * puff)}kg쯤 나와요` : step === 'weigh' ? '가져온 쌀은 말로 셈하지 않아요' : `손님 말씀 ${first}${real !== null ? ', 단 무게로 적어요' : ''}`;
  const set = (u: string, k: number) => { setUnit(u); setN(k); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setUnit('말'); setN(2); setSaid(''); setWhose(SELF); setReal(null); setStep('pick'); send.reset(); see(title); };
  const bags = unit === 'kg' || real !== null ? 0 : Math.min(unit === '되' ? 1 : n, 6);
  return (
    <States demo={demo} thumb={thumb} more={{ ask: '되물음', bykg: '한 말이 다름', much: '한 번에 못 찜', weigh: '가져온 쌀', weighed: '달았음', ok: '맞음', none: '정한 kg 없음', sent: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="쌀 양으로 받는 주문" title={say} sub={sub} />
        <Off demo={demo} text="셈은 그대로 할 수 있어요. 주문은 이어지면 보내요." />
        <svg className="gy-pic rc-pic" viewBox="0 0 420 130" role="img" aria-label={none ? '한 말의 kg을 몰라요' : `${word}, 쌀 ${kg}kg`}>
          {bags ? Array.from({ length: bags }, (_, i) => <g key={i} transform={`translate(${(420 - bags * 66) / 2 + i * 66} 12)`}><path className="sack" d="M14 14Q6 60 8 94Q32 102 56 94Q58 60 50 14Z" /><path className="tie" d="M12 14Q32 22 52 14M20 4L32 14L44 4" /><text x="32" y="66" textAnchor="middle">{none ? '?' : unit === '되' ? kg : one}</text></g>) : <><rect className="plate" x="130" y="80" width="160" height="34" rx="8" /><path className="sack" d="M170 14Q160 50 162 78H258Q260 50 250 14Z" /><text x="210" y="104" textAnchor="middle">{`${kg}kg`}</text></>}
        </svg>
        {step !== 'pick' && step !== 'weigh' && !none && <Kv rows={[['손님 말씀', first], ['쌀', `${kg}kg`], ['떡 어림', `${Math.round(kg * puff)}kg쯤`]]} />}
        {!thumb && step === 'pick' && <div className="fw-asks">
          <Chips legend="단위" all={UNITS} on={[unit]} onPick={(u) => { if (u !== unit) set(u, u === 'kg' ? Math.max(1, Math.round(kg) || 10) : 1); }} />
          <ul className="fm-count" aria-label="양"><Count label="양" n={n} unit={unit} min={1} max={unit === 'kg' ? 60 : 10} onChange={(k) => set(unit, k)} /></ul>
          <Chips legend="쌀" all={[SELF, BRING]} on={[whose]} onPick={setWhose} />
        </div>}
        {!none && turns > 1 && step !== 'weigh' && <Line icon="info">{`한 번에 ${most}kg까지 쪄요. ${turns}번에 나눠 쪄요.`}</Line>}
        {!thumb && step === 'pick' && (none ? <Btn main onClick={() => { if (demo.state !== 'normal') demo.back(); setSaid(word); set('kg', 10); see(title); }}>kg으로 고르기</Btn> : <Btn main onClick={() => { setStep('ask'); see(title); }}>손님께 되묻기</Btn>)}
        {!thumb && step === 'ask' && <div className="gy-two"><Btn main onClick={() => { setStep(whose === BRING ? 'weigh' : 'ok'); see(title); }}>맞아요</Btn><Btn onClick={() => { setSaid(first); set('kg', Math.round(kg)); setStep('pick'); see(title); }}>한 말이 달라요</Btn></div>}
        {!thumb && step === 'weigh' && <Btn main onClick={() => { setReal(scale); setStep('ok'); see(title); }}>{`달았어요. ${scale}kg`}</Btn>}
        {!thumb && step === 'ok' && <><Fail on={send.failed}>보내지 못했어요. 적은 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="주문으로 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => { setStep('sent'); send.reset(); })} /></>}
        {!thumb && step === 'sent' && <Btn onClick={again}>다른 주문 받기</Btn>}
        <Hush thumb={thumb}>{step === 'pick' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 떡 자르기 ── */

const EAT = ['누구나', '어르신이나 아이'], HEAT = ['식었어요', '뜨거워요'];

/** 수와 한 조각의 크기를 함께 본다. 모자라거나 뜨거우면 자르기를 보이지 않는다. */
export function TteokCut({ thumb = false, cake = '인절미', wide = 45, deep = 30, need = 30, bite = 3 }: P & { cake?: string; /** 판의 가로 cm */ wide?: number; deep?: number; need?: number; /** 작게 자를 때의 끝 cm */ bite?: number } = {}) {
  const [cols, setCols] = useState(6);
  const [rows, setRows] = useState(4);
  const [pans, setPans] = useState(1);
  const [eat, setEat] = useState(EAT[0]);
  const [heat, setHeat] = useState(HEAT[0]);
  const [step, setStep] = useState<'pick' | 'ask' | 'cut' | 'done'>('pick');
  const title = useRef<HTMLHeadingElement>(null);
  const small = { c: Math.ceil(wide / bite), r: Math.ceil(deep / bite) };
  const demo = useDemoState((s) => { const on = !['normal', 'offline'].includes(s), tiny = s === 'small'; setCols(tiny ? small.c : 6); setRows(tiny ? small.r : on && s !== 'pans' ? 5 : 4); setPans(s === 'pans' ? 2 : 1); setEat(['big', 'small'].includes(s) ? EAT[1] : EAT[0]); setHeat(s === 'warm' ? HEAT[1] : HEAT[0]); setStep(s === 'ask' ? 'ask' : ['cut', 'failed'].includes(s) ? 'cut' : s === 'done' ? 'done' : 'pick'); send.reset(); });
  const send = useSend(demo, title);
  const w = round(wide / cols), d = round(deep / rows), all = rows * cols * pans, short = need - all, big = eat === EAT[1] && Math.max(wide / cols, deep / rows) > bite, hot = heat === HEAT[1];
  const size = `${w}×${d}cm`;
  const say = step === 'done' ? '다 잘랐어요' : step === 'cut' ? '이제 잘라요' : step === 'ask' ? `${all}조각으로 자를까요?` : hot ? '식힌 뒤에 잘라요' : big ? '더 작게 잘라요' : short > 0 ? `${short}조각 모자라요` : `${all}조각이 나와요`;
  const sub = step === 'done' ? `${all}조각, 한 조각 ${size}` : step === 'cut' ? '기계로 자르면 멈춘 뒤에 떡을 빼요' : step === 'ask' ? `한 조각 ${size}. 자르면 되돌릴 수 없어요` : hot ? '뜨거우면 칼에 붙고 모양이 무너져요' : big ? `한 조각이 ${size}예요. ${bite}cm 이하로 잘라 드려요` : short > 0 ? `지금 ${all}조각. ${need}조각이 있어야 해요` : `한 조각 ${size}${short < 0 ? `. ${-short}조각 남아요` : ''}`;
  const set = (f: () => void) => { f(); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setCols(6); setRows(4); setPans(1); setEat(EAT[0]); setHeat(HEAT[0]); setStep('pick'); send.reset(); see(title); };
  const px = 300, py = (300 * deep) / wide;
  return (
    <States demo={demo} thumb={thumb} more={{ enough: '수가 맞음', pans: '판을 늘림', big: '큰 조각', small: '작게', warm: '뜨거움', ask: '되물음', cut: '자르는 중', done: '다 자름' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${cake} ${pans}판`} title={say} sub={sub} />
        <Off demo={demo} text="셈은 그대로 할 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic rc-pic rc-pan" viewBox="0 -26 420 276" role="img" aria-label={`떡판. 가로 ${cols}칸, 세로 ${rows}칸, 한 조각 ${size}`}>
          {pans > 1 && <rect className="cake back" x="62" y="10" width={px} height={py} rx="6" />}<rect className="cake" x="50" y="22" width={px} height={py} rx="6" />
          {Array.from({ length: cols - 1 }, (_, i) => <path key={i} className="score" d={`M${50 + (px / cols) * (i + 1)} 22V${22 + py}`} />)}{Array.from({ length: rows - 1 }, (_, i) => <path key={i} className="score" d={`M50 ${22 + (py / rows) * (i + 1)}H${50 + px}`} />)}
          {hot && <path className="steam" d="M130 12q-10 -7 0 -14t0 -14M200 12q-10 -7 0 -14t0 -14M270 12q-10 -7 0 -14t0 -14" />}
          <text x="200" y={py + 44} textAnchor="middle">{`${wide}cm`}</text><text x={pans > 1 ? 372 : 362} y={28 + py / 2}>{`${deep}cm`}</text>
        </svg>
        {!thumb && step === 'pick' && <div className="fw-asks">
          <ul className="fm-count" aria-label="자를 칸"><Count label="가로" n={cols} unit="칸" min={1} max={20} onChange={(v) => set(() => setCols(v))} /><Count label="세로" n={rows} unit="칸" min={1} max={20} onChange={(v) => set(() => setRows(v))} /></ul>
          <Chips legend="드실 분" all={EAT} on={[eat]} onPick={(v) => set(() => setEat(v))} />
          <Chips legend="떡" all={HEAT} on={[heat]} onPick={(v) => set(() => setHeat(v))} />
        </div>}
        {!thumb && step === 'pick' && !hot && (big ? <Btn main onClick={() => { setCols(small.c); setRows(small.r); see(title); }}>작게 자르기</Btn> : short > 0 ? <Btn main onClick={() => { setPans(pans + 1); see(title); }}>한 판 더 자르기</Btn> : <Btn main onClick={() => { setStep('ask'); see(title); }}>이대로 자르기</Btn>)}
        {!thumb && step === 'ask' && <div className="gy-two"><Btn main onClick={() => { setStep('cut'); see(title); }}>맞아요</Btn><Btn onClick={() => { setStep('pick'); see(title); }}>다시 고르기</Btn></div>}
        {!thumb && step === 'cut' && <><Line icon="info">기계가 도는 동안 손을 넣지 않아요.</Line><Fail on={send.failed}>적지 못했어요. 자른 떡은 그대로 담아도 돼요</Fail><Go send={send} demo={keep(demo)} label="다 잘랐어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('done'); send.reset(); })} /></>}
        {!thumb && step === 'done' && <Btn onClick={again}>다음 판 자르기</Btn>}
        <Hush thumb={thumb}>{step === 'pick' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 떡 두는 법 ── */

export type Kept = { name: string; made: string; /** 그날 언제까지 */ day: string; /** 얼리면 언제까지 */ ice: string; /** 묻은 고물 */ coat?: string; /** 정한 때가 지났다 */ past?: boolean };
const KEPT: Kept[] = [{ name: '백설기', made: '12월 29일 오전 6시', day: '오늘 오후 8시', ice: '1월 28일' }, { name: '인절미', made: '12월 29일 오전 7시', day: '오늘 오후 2시', ice: '1월 12일', coat: '콩고물' }, { name: '꿀떡', made: '12월 27일 오전 7시', day: '12월 27일 오후 6시', ice: '1월 10일', past: true }];
const EATS = ['오늘', '내일이나 그 뒤'], FEELS = ['말랑해요', '굳었어요', '쉰 냄새가 나요'], PLACES = ['상온', '냉장', '냉동'];

/** 굳은 것과 쉰 것을 나누어 묻는다. 내일 뒤에 먹을 떡은 냉장이 아니라 냉동을 먼저 보인다. */
export function TteokKeep({ thumb = false, cakes = KEPT, warm = 2 }: P & { cakes?: Kept[]; /** 따뜻한 곳에 두는 끝(시간) */ warm?: number } = {}) {
  const [name, setName] = useState(cakes[0].name);
  const [eat, setEat] = useState(EATS[0]);
  const [feel, setFeel] = useState(FEELS[0]);
  const [step, setStep] = useState<'look' | 'sent' | 'gone'>('look');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(cakes[s === 'coat' ? 1 : s === 'past' ? 2 : 0].name); setEat(['later', 'sent', 'failed'].includes(s) ? EATS[1] : EATS[0]); setFeel(s === 'hard' ? FEELS[1] : ['sour', 'gone'].includes(s) ? FEELS[2] : FEELS[0]); setStep(s === 'sent' ? 'sent' : s === 'gone' ? 'gone' : 'look'); send.reset(); });
  const send = useSend(demo, title);
  const c = cakes.find((x) => x.name === name) ?? cakes[0], sour = feel === FEELS[2], bad = sour || !!c.past, ice = eat === EATS[1], hard = feel === FEELS[1], at = bad ? -1 : ice ? 2 : 0;
  const say = step === 'gone' ? '버렸어요' : step === 'sent' ? '두는 법을 보냈어요' : sour ? '먹지 않고 버려요' : c.past ? '정한 때가 지났어요' : ice ? '나눠 싸서 얼려요' : hard ? '쪄서 드세요' : '덮어서 서늘한 곳에 둬요';
  const sub = step === 'gone' ? '팔 떡과 섞이지 않게 치웠어요' : sour ? '쪄도 다시 먹을 수 없어요' : c.past ? '냄새가 괜찮아도 드리지 않아요' : ice ? '냉장하면 빨리 굳어요. 한 번 먹을 만큼씩 싸요' : hard ? '굳은 것은 상한 것과 달라요. 김 오른 솥에 다시 쪄요' : c.coat ? `${josa(c.coat, '이/가')} 묻어 다른 떡보다 빨리 드세요` : '햇빛과 불 옆은 피해요';
  const until = ice ? `${c.ice}까지` : `${c.day}까지`;
  const put = (f: () => void) => { f(); setStep('look'); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setName(cakes[0].name); setEat(EATS[0]); setFeel(FEELS[0]); setStep('look'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ coat: '고물 묻음', later: '내일 뒤에', hard: '굳음', sour: '쉰 냄새', past: '때가 지남', gone: '버림', sent: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, ${c.made}에 만듦`} title={say} sub={sub} />
        <Off demo={demo} text="두는 법은 그대로 볼 수 있어요. 글은 이어지면 보내요." />
        <svg className="gy-pic rc-pic rc-place" viewBox="0 0 420 150" role="img" aria-label={at < 0 ? '어디에도 두지 않아요' : `${PLACES[at]}에 둬요`}>
          {PLACES.map((p, i) => <g key={p} transform={`translate(${14 + i * 136} 8)`} data-on={at === i ? '' : undefined}><rect className="room" x="0" y="0" width="120" height="104" rx="10" />{i === 0 ? <path className="edge" d="M14 84H106M28 84V98M92 84V98" /> : i === 1 ? <path className="edge" d="M0 40H120M12 14V30M12 50V76" /> : <path className="edge" d="M60 14V46M46 22L74 38M74 22L46 38M0 58H120M12 68V90" />}{at === i && <g className="tt"><rect x="38" y={i === 0 ? 60 : 72} width="22" height="22" rx="5" /><rect x="64" y={i === 0 ? 60 : 72} width="22" height="22" rx="5" /></g>}<text x="60" y="130" textAnchor="middle">{p}</text></g>)}
        </svg>
        {!bad && <Kv rows={[['만든 때', c.made], ['드실 때', until]]} />}
        {!thumb && step === 'look' && <div className="fw-asks"><Chips legend="떡" all={cakes.map((x) => x.name)} on={[name]} onPick={(v) => put(() => setName(v))} /><Chips legend="지금 떡은" all={FEELS} on={[feel]} onPick={(v) => put(() => setFeel(v))} />{!bad && <Chips legend="언제 드세요" all={EATS} on={[eat]} onPick={(v) => put(() => setEat(v))} />}</div>}
        {ice && !bad && <Line icon="info">녹일 때는 냉장고에 옮겨 두거나 바로 쪄요. 녹인 떡은 다시 얼리지 않아요.</Line>}
        {!bad && c.coat && !ice && <Line icon="info">{`따뜻한 곳에서는 더 빨리 쉬어요. ${warm}시간 안에 드세요.`}</Line>}
        {!thumb && step === 'look' && (bad ? <Btn main onClick={() => { setStep('gone'); see(title); }}>버렸어요</Btn> : <><Fail on={send.failed}>보내지 못했어요. 말로 먼저 알려 드려요</Fail><Go send={send} demo={demo} label="손님께 글 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => { setStep('sent'); send.reset(); })} /></>)}
        {!thumb && step !== 'look' && <Btn onClick={again}>다른 떡 보기</Btn>}
        <Hush thumb={thumb}>{step === 'look' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 답례떡 담기 ── */

export type Piece = { name: string; /** 든 알레르기 재료. 모르면 null */ has: string[] | null };
const PIECES: Piece[] = [{ name: '백설기', has: ['우유'] }, { name: '송편', has: ['대두'] }, { name: '약식', has: ['호두', '잣'] }, { name: '수리취떡', has: null }];
const PLACE: [string, number][] = [['회사', 12], ['이웃', 8], ['여분', 2]];

/** 떡을 바꾸면 재료 글을 다시 모은다. 재료나 때를 모르면 담지 않는다. */
export function FavorBox({ thumb = false, slots = 4, pieces = PIECES, places = PLACE, shared = '땅콩', made = '12월 30일 오전 7시', by = '12월 30일 오후 7시' }: P & { slots?: number; pieces?: Piece[]; places?: [string, number][]; /** 같은 자리에서 다루는 재료 */ shared?: string; made?: string; by?: string } = {}) {
  const [box, setBox] = useState<string[]>([]);
  const [ns, setNs] = useState(places.map((p) => p[1]));
  const [words, setWords] = useState('민서 백일');
  const [day, setDay] = useState(true);
  const [step, setStep] = useState<'pick' | 'asked' | 'done'>('pick');
  const title = useRef<HTMLHeadingElement>(null);
  const good = [0, 1, 2, 0].slice(0, slots).map((i) => pieces[i].name);
  const demo = useDemoState((s) => { setBox(s === 'some' ? good.slice(0, 2) : ['unknown', 'asked'].includes(s) ? [...good.slice(0, -1), pieces[3].name] : ['full', 'noday', 'failed', 'done'].includes(s) ? good : []); setNs(places.map((p) => p[1])); setDay(s !== 'noday'); setStep(s === 'asked' ? 'asked' : s === 'done' ? 'done' : 'pick'); send.reset(); });
  const send = useSend(demo, title);
  const empty = slots - box.length, of = (n: string) => pieces.find((p) => p.name === n), dark = [...new Set(box.filter((b) => !of(b)?.has))], has = [...new Set(box.flatMap((b) => of(b)?.has ?? []))], total = ns.reduce((a, b) => a + b, 0), ok = !empty && !dark.length && day;
  const say = step === 'done' ? '다 담았어요' : step === 'asked' ? '재료를 물어봤어요' : empty === slots ? '떡을 골라 담아요' : empty ? `${empty}칸 비었어요` : dark.length ? '재료를 모르는 떡이 있어요' : !day ? '언제까지 드실지 적어요' : `${total}상자를 담아요`;
  const sub = step === 'done' ? `${total}상자, ${words}` : step === 'asked' ? '답이 오면 스티커를 만들어요' : empty ? `한 상자에 ${slots}칸이에요` : dark.length ? `${dark.join(', ')}. 알 때까지 스티커를 만들지 않아요` : !day ? '때가 없으면 상자를 내보내지 않아요' : `받을 곳을 모두 더했어요. 떡은 ${comma(total * slots)}개`;
  const put = (b: string[]) => { setBox(b); setStep('pick'); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setBox([]); setNs(places.map((p) => p[1])); setDay(true); setStep('pick'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '담는 중', full: '다 참', unknown: '재료 모름', asked: '물어봄', noday: '때 없음', done: '다 담음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="답례떡 상자" title={say} sub={sub} />
        <Off demo={demo} text="상자는 그대로 고를 수 있어요. 적은 것은 이어지면 보내요." />
        <ul className="rc-box" aria-label="상자 칸">{Array.from({ length: slots }, (_, i) => { const b = box[i]; return <li key={i}>{b ? <button type="button" tabIndex={thumb ? -1 : undefined} disabled={!thumb && step === 'done'} data-dark={of(b)?.has ? undefined : ''} aria-label={thumb ? undefined : `${i + 1}번 칸 ${b} 빼기`} onClick={thumb ? undefined : () => put(box.filter((_, k) => k !== i))}><svg viewBox="0 0 60 44" aria-hidden="true"><rect className={`p p${pieces.findIndex((p) => p.name === b) % 4}`} x="8" y="8" width="44" height="30" rx={pieces.findIndex((p) => p.name === b) % 2 ? 15 : 5} /></svg>{b}</button> : <span>{`${i + 1}번 빈칸`}</span>}</li>; })}</ul>
        {!thumb && step === 'pick' && empty > 0 && <Chips legend="담을 떡" all={pieces.map((p) => p.name)} on={[]} onPick={(v) => put([...box, v])} />}
        {!thumb && step === 'pick' && !empty && !dark.length && <><ul className="fm-count" aria-label="받을 곳">{places.map(([p], i) => <Count key={p} label={p} n={ns[i]} unit="상자" onChange={(v) => { setNs(ns.map((x, k) => (k === i ? v : x))); send.reset(); }} />)}</ul><Field label="스티커에 쓸 말" value={words} onChange={setWords} hint="쓴 그대로 찍어요" short /></>}
        {!empty && !dark.length && <div className="bu-label rc-tag"><strong>{words}</strong><span>{[...new Set(box)].join(', ')}</span><b>{`알레르기 재료: ${has.join(', ') || '없음'}`}</b><span>{`${josa(shared, '을/를')} 쓰는 곳에서 함께 만들었어요`}</span><Kv rows={[['만든 때', made], ['드실 때', day ? `${by}까지` : '아직 없음']]} /></div>}
        {!thumb && step === 'pick' && !empty && dark.length > 0 && <Btn main onClick={() => { setStep('asked'); see(title); }}>재료 물어보기</Btn>}
        {!thumb && step === 'pick' && !empty && !dark.length && !day && <Btn main onClick={() => { setDay(true); see(title); }}>{`${by}까지로 적기`}</Btn>}
        {!thumb && step === 'pick' && ok && <><Fail on={send.failed}>적지 못했어요. 상자는 그대로 두면 돼요</Fail><Go send={send} demo={keep(demo)} label="다 담았어요" busy="적는 중" again="다시 적기" off={!total || !words.trim()} onGo={() => send.go(() => { setStep('done'); send.reset(); })} /></>}
        {!thumb && step !== 'pick' && <Btn onClick={again}>다른 상자 담기</Btn>}
        <Hush thumb={thumb}>{step === 'pick' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 떡이 걸렸을 때 ── */

const WHO = ['어른과 어린이', '돌이 안 된 아기', '임신했거나 배를 감쌀 수 없는 분'];
type ChokeStep = 'ask' | 'cough' | 'act' | 'down' | 'out' | 'tip';

/** 한 화면에 할 일 하나를 둔다. 말도 기침도 못 하면 119가 먼저다. 저절로 전화하지 않는다. */
export function ChokeCare({ thumb = false, times = 5 }: P & { times?: number } = {}) {
  const [step, setStep] = useState<ChokeStep>('ask');
  const [who, setWho] = useState(WHO[0]);
  const [called, setCalled] = useState(false);
  const [n, setN] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ cough: 'cough', call: 'act', push: 'act', baby: 'act', chest: 'act', down: 'down', out: 'out', tip: 'tip' }) as Record<string, ChokeStep>)[s] ?? 'ask'); setWho(s === 'baby' ? WHO[1] : s === 'chest' ? WHO[2] : WHO[0]); setCalled(['push', 'baby', 'chest'].includes(s)); setN(['push', 'baby', 'chest'].includes(s) ? times : 0); });
  const baby = who === WHO[1], back = Math.floor(n / times) % 2 === 0, k = n % times;
  const say = { ask: '말이나 기침을 할 수 있나요?', cough: '계속 기침하게 둬요', act: back ? `등을 ${times}번 두드려요` : who === WHO[0] ? `배를 ${times}번 밀어 올려요` : `가슴을 ${times}번 눌러요`, down: '가슴 압박을 시작해요', out: '병원에 가요', tip: '작게 잘라 드려요' }[step];
  const sub = { ask: '목을 잡고 소리를 못 내면 못 하는 것이에요', cough: '등을 치지 않고 곁에서 지켜봐요', act: back ? (baby ? '머리를 낮춰 팔에 엎드리게 하고 날개뼈 사이를 쳐요' : '몸을 앞으로 숙이게 하고 날개뼈 사이를 손꿈치로 쳐요') : baby ? '바로 눕혀 가슴 가운데를 한 손 손꿈치로 눌러요' : who === WHO[0] ? '뒤에서 안고 배꼽 위를 주먹으로 당겨 올려요' : '뒤에서 안고 가슴 가운데를 당겨요', down: '바닥에 눕히고 119가 알려 주는 대로 해요. 자동심장충격기를 가져오게 해요', out: '나온 뒤에도 배나 목이 다쳤을 수 있어요', tip: '떡을 드리며 함께 알려요' }[step];
  const to = (s: ChokeStep) => { setStep(s); setN(0); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setCalled(false); setWho(WHO[0]); to('ask'); };
  const call = <Call label={called ? '119에 다시 전화하기' : '119에 전화하기'} onCall={() => setCalled(true)} />;
  return (
    <States demo={demo} thumb={thumb} more={{ cough: '기침함', call: '못 함', push: '배 밀기', baby: '아기', chest: '가슴 누르기', down: '의식 없음', out: '나옴', tip: '미리 알리기' }} show={{ offline: null }}>
      <div className="wc ai rc-choke">
        {!thumb && ['act', 'down'].includes(step) && <>{call}{called && <p className="wc-muted">스피커폰으로 두고 이어서 해요</p>}</>}
        <Head at={title} over={step === 'tip' ? '떡을 드릴 때' : '떡이 목에 걸렸을 때'} title={say} sub={sub} big />
        <Off demo={demo} text="이 화면은 끊겨도 그대로 보여요. 119는 전화로 걸어요." />
        {step === 'act' && <svg className="gy-pic rc-pic rc-body" viewBox="0 0 420 190" role="img" aria-label={back ? '등의 날개뼈 사이를 치는 그림' : who === WHO[0] ? '뒤에서 배꼽 위를 당겨 올리는 그림' : '가슴 가운데를 누르는 그림'}>
          {baby ? (back ? <><path className="arm" d="M60 150L330 118" /><path className="who" d="M126 128Q190 84 270 96L276 122Q200 122 134 152Z" /><circle className="who" cx="104" cy="148" r="26" /><path className="who thin" d="M270 104L322 96M272 116L320 122" /><path className="hit" d="M206 20V74M188 56L206 76L224 56" /></> : <><path className="arm" d="M50 160H370" /><path className="who" d="M140 152Q144 104 200 106H280Q290 130 280 152Z" /><circle className="who" cx="112" cy="130" r="27" /><path className="who thin" d="M280 118L336 112M280 142L336 148" /><path className="hit" d="M196 24V88M178 70L196 90L214 70" /></>)
            : back ? <><circle className="who" cx="128" cy="62" r="25" /><path className="who" d="M150 72Q214 58 262 92L278 184H222L214 124L160 104Z" /><path className="who thin" d="M176 104L160 156" /><path className="hit" d="M262 14L216 62M216 38V63H242" /></>
              : <><circle className="who back" cx="250" cy="40" r="24" /><path className="who back" d="M226 68H290V186H236Z" /><circle className="who" cx="180" cy="48" r="24" /><path className="who" d="M152 76H214V186H160Z" /><path className="arm" d={who === WHO[0] ? 'M262 88L240 138H176' : 'M262 82L240 100H176'} /><path className="hit" d={who === WHO[0] ? 'M126 146Q120 118 148 104M126 106L150 102L148 126' : 'M92 100H142M124 82L144 100L124 118'} /></>}
        </svg>}
        {!thumb && step === 'ask' && <div className="gy-two rc-big"><Btn main onClick={() => to('act')}>못 해요</Btn><Btn onClick={() => to('cough')}>할 수 있어요</Btn></div>}
        {!thumb && step === 'cough' && <div className="gy-two rc-big"><Btn main onClick={() => to('act')}>이제 못 해요</Btn><Btn onClick={() => to('out')}>나왔어요</Btn></div>}
        {!thumb && step === 'act' && <><button className="wc-btn is-filled rc-beat" onClick={() => setN(n + 1)}><b>{`${k} / ${times}`}</b><span>{back ? '한 번 칠 때마다 눌러요' : '한 번 할 때마다 눌러요'}</span></button><div className="gy-two"><Btn onClick={() => to('out')}>나왔어요</Btn><Btn onClick={() => to('down')}>의식을 잃었어요</Btn></div><Chips legend="누구인가요" all={WHO} on={[who]} onPick={(v) => { setWho(v); setN(0); }} /></>}
        {['cough', 'act'].includes(step) && <Line icon="info">물을 먹이거나 입에 손가락을 넣지 않아요.</Line>}
        {step === 'tip' && <ul className="fu-no" aria-label="함께 알릴 것"><li>한입보다 작게 잘라요</li><li>따뜻한 물이나 국을 먼저 한 모금 마셔요</li><li>입에 떡이 있을 때 말하거나 웃지 않아요</li><li>어르신과 아이는 곁에서 함께 드세요</li></ul>}
        {!thumb && step === 'ask' && <Btn onClick={() => to('tip')}>떡을 드리기 전에 알릴 것</Btn>}
        {!thumb && ['down', 'out', 'tip'].includes(step) && <Btn onClick={again}>처음으로</Btn>}
        <Hush thumb={thumb}>{step === 'act' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

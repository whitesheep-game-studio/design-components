import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Chips, Go, Head, Kv, Line, Off, comma, see } from './desk';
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

/*
 * WSDS 1.55.0 반찬가게 8종.
 * 가게와 집, 값은 지어낸 예시다. 남는 몫과 염도, 식히는 때, 내놓는 때, 기름의 끝은 가게가 정하고 앱이 넘긴다.
 * 맛과 익은 정도는 화면이 정하지 않고 맛본 사람이 고른다. 오늘은 2026년 12월 29일 화요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main }: { children: ReactNode; onClick: () => void; main?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ label }: { label: string }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => e.preventDefault()}>{label}</a>;

const r1 = (n: number) => Math.round(n * 10) / 10;
const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);
/** 오늘 0시부터 센 분 */
const clock = (m: number) => { const h = Math.floor(m / 60) % 24; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m % 60 ? ` ${m % 60}분` : ''}`; };
/** 이름과 값, 줄이기와 늘리기. */
const Step = ({ label, n, unit, by = 1, min = 0, max = 99, onChange }: { label: string; n: number; unit: string; by?: number; min?: number; max?: number; onChange: (n: number) => void }) => <ul className="fm-count" aria-label={label}><li><b>{label}</b><button className="wc-btn is-outline" aria-label={`${label} 줄이기`} disabled={n <= min} onClick={() => onChange(Math.max(min, r1(n - by)))}>−</button><output aria-label={label}>{n}{unit}</output><button className="wc-btn is-outline" aria-label={`${label} 늘리기`} disabled={n >= max} onClick={() => onChange(Math.min(max, r1(n + by)))}>+</button></li></ul>;

/* ── 나물 양 어림 ── */

export type Green = { name: string; /** 데치고 짠 뒤 남는 몫 */ left: number; /** 우려야 하는 나물: 담그는 시간과 물 가는 횟수 */ water?: { hours: number; turns: number } };
const GREENS: Green[] = [{ name: '시금치', left: 0.7 }, { name: '콩나물', left: 0.8 }, { name: '생고사리', left: 0.9, water: { hours: 12, turns: 4 } }];
type YieldStep = 'plan' | 'soak' | 'squeeze' | 'weigh' | 'saved';

/** 날것 무게로는 어림만 하고, 짠 뒤 단 무게로 팩 수를 정한다. */
export function GreensYield({ thumb = false, greens = GREENS, pack = 150, need = 20, scale = 3.2 }: P & { greens?: Green[]; /** 한 팩 g */ pack?: number; /** 받은 주문 */ need?: number; /** 저울 값(예시) */ scale?: number } = {}) {
  const [name, setName] = useState(greens[0].name);
  const [raw, setRaw] = useState(4);
  const [real, setReal] = useState(scale);
  const [turn, setTurn] = useState(0);
  const [step, setStep] = useState<YieldStep>('plan');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(s === 'soak' ? greens[2].name : greens[0].name); setRaw(['normal', 'offline'].includes(s) ? 4 : 5); setReal(s === 'less' ? 2.7 : scale); setTurn(s === 'soak' ? 2 : 0); setStep((({ soak: 'soak', squeeze: 'squeeze', weigh: 'weigh', less: 'weigh', failed: 'weigh', saved: 'saved' }) as Record<string, YieldStep>)[s] ?? 'plan'); send.reset(); });
  const send = useSend(demo, title);
  const g = greens.find((x) => x.name === name) ?? greens[0], known = ['weigh', 'saved'].includes(step), kg = known ? real : r1(raw * g.left), packs = Math.floor((kg * 1000) / pack), short = need - packs, more = Math.ceil((need * pack) / 1000 / g.left), turns = g.water?.turns ?? 0;
  const say = { plan: short > 0 ? `${short}팩쯤 모자라요` : `${packs}팩쯤 나와요`, soak: turn < turns ? `물을 ${turns - turn}번 더 갈아요` : '다 우렸어요', squeeze: '데쳐서 꼭 짜요', weigh: short > 0 ? `${short}팩 모자라요` : `${packs}팩이 나와요`, saved: '단 무게를 적었어요' }[step];
  const sub = { plan: short > 0 ? `${josa(g.name, '이/가')} ${more}kg은 있어야 해요` : `데치고 짜면 ${kg}kg쯤 남아요`, soak: `데친 물은 버리고 새 물에 ${g.water?.hours ?? 0}시간 담가요`, squeeze: '짠 뒤에 달아야 팩 수를 알아요', weigh: short > 0 ? '받은 주문은 그대로 두고 더 데쳐요' : `받은 주문은 ${need}팩이에요`, saved: `${g.name} ${raw}kg이 ${kg}kg이 됐어요. 다음에 이 값을 써요` }[step];
  const to = (s: YieldStep) => { setStep(s); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setName(greens[0].name); setRaw(4); setTurn(0); setReal(scale); to('plan'); };
  const w = (k: number) => 372 * Math.min(1, k / Math.max(raw, 1));
  return (
    <States demo={demo} thumb={thumb} more={{ enough: '넉넉함', soak: '우리는 중', squeeze: '데치기', weigh: '달았음', less: '적게 나옴', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${g.name} ${raw}kg`} title={say} sub={sub} />
        <Off demo={demo} text="어림은 그대로 할 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic sd-pic" viewBox="0 0 420 128" role="img" aria-label={`날것 ${raw}kg, ${known ? '짠 뒤' : '짠 뒤 어림'} ${kg}kg`}>
          <text x="24" y="20">{`날것 ${raw}kg`}</text><rect className="raw" x="24" y="28" width="372" height="26" rx="4" />
          <text x="24" y="84">{known ? `단 무게 ${kg}kg` : `짠 뒤 ${kg}kg쯤`}</text><rect className={known ? 'sure' : 'guess'} x="24" y="92" width={w(kg)} height="26" rx="4" />
        </svg>
        <Kv rows={[['한 팩', `${pack}g`], ['받은 주문', `${need}팩`], [known ? '나온 팩' : '어림 팩', `${packs}팩${known ? '' : '쯤'}`]]} />
        {!thumb && step === 'plan' && <div className="fw-asks"><Chips legend="나물" all={greens.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); setTurn(0); }} /><Step label="날것 무게" n={raw} unit="kg" min={1} max={20} onChange={setRaw} /></div>}
        {!thumb && step === 'plan' && (short > 0 ? <Btn main onClick={() => { setRaw(more); see(title); }}>{`${more}kg으로 늘리기`}</Btn> : <Btn main onClick={() => to(g.water ? 'soak' : 'squeeze')}>{g.water ? '데치고 담갔어요' : '데치러 가기'}</Btn>)}
        {!thumb && step === 'soak' && <><p className="sd-dots" role="img" aria-label={`물 갈기 ${turns}번 가운데 ${turn}번`}>{Array.from({ length: turns }, (_, i) => <i key={i} data-on={i < turn ? '' : undefined} />)}</p>{turn < turns ? <Btn main onClick={() => { setTurn(turn + 1); see(title); }}>물을 갈았어요</Btn> : <Btn main onClick={() => to('squeeze')}>헹구러 가기</Btn>}</>}
        {!thumb && step === 'squeeze' && <Btn main onClick={() => to('weigh')}>짜서 달았어요</Btn>}
        {!thumb && step === 'weigh' && <><Step label="저울 값" n={real} unit="kg" by={0.1} max={20} onChange={(v) => { setReal(v); send.reset(); }} /><Fail on={send.failed}>적지 못했어요. 나물은 그대로 무쳐도 돼요</Fail><Go send={send} demo={keep(demo)} label="단 무게 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => to('saved'))} /></>}
        {!thumb && step === 'saved' && <Btn onClick={again}>다른 나물 보기</Btn>}
        <Hush thumb={thumb}>{['plan', 'soak', 'weigh'].includes(step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 간 맞추기 ── */

const BROTH = ['식혔어요', '아직 뜨거워요'], TONGUE = ['알맞아요', '싱거워요', '짜요'];

/** 소금은 뺄 수 없다. 간장은 반만 넣고 다시 재고, 짜면 간하지 않은 국물을 더한다. */
export function SaltTaste({ thumb = false, dish = '소고기뭇국', kg = 10, cap = 14, low = 0.5, high = 0.7, soy = 16 }: P & { dish?: string; /** 솥에 든 양 */ kg?: number; /** 솥의 끝 */ cap?: number; /** 우리 가게의 염도 띠 */ low?: number; high?: number; /** 간장의 염도 % */ soy?: number } = {}) {
  const [pot, setPot] = useState(kg);
  const [pots, setPots] = useState(1);
  const [v, setV] = useState(0.4);
  const [heat, setHeat] = useState(BROTH[0]);
  const [put, setPut] = useState('');
  const [tongue, setTongue] = useState('');
  const [step, setStep] = useState<'read' | 'told' | 'saved'>('read');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const at = ({ low: 0.4, right: 0.6, failed: 0.6, saved: 0.6, high: 0.8, full: 0.9 } as Record<string, number>)[s]; setPot(kg); setPots(1); setV(at ?? 0.4); setHeat(s === 'hot' ? BROTH[1] : BROTH[0]); setPut(s === 'again' ? '간장 60g을 넣었어요' : ''); setTongue(['failed', 'saved'].includes(s) ? TONGUE[0] : ''); setStep(s === 'saved' ? 'saved' : at ? 'told' : 'read'); send.reset(); });
  const send = useSend(demo, title);
  const mid = (low + high) / 2, hot = heat === BROTH[1], told = step === 'told', weak = told && v < low, salty = told && v > high, right = told && !weak && !salty;
  const sauce = Math.max(10, Math.round((pot * 1000 * (mid - v)) / soy / 2 / 10) * 10), broth = r1(Math.ceil((pot * (v / mid - 1)) * 2 - 0.001) / 2), full = salty && pot + broth > cap;
  const say = step === 'saved' ? '오늘 간을 적었어요' : step === 'read' ? (hot ? '식혀서 다시 재요' : put ? '저은 뒤 다시 재요' : '식힌 국물로 재요') : weak ? `간장 ${sauce}g을 먼저 넣어요` : full ? '두 솥으로 나눠요' : salty ? `국물 ${broth}kg을 더해요` : tongue === TONGUE[0] ? '간이 맞아요' : tongue ? '다른 사람도 맛봐요' : '한 숟갈 맛봐요';
  const sub = step === 'saved' ? `${dish} ${pot * pots}kg, 염도 ${v}%` : step === 'read' ? (hot ? '뜨거운 국물은 값이 다르게 나와요' : put || '한 국자 덜어 식힌 뒤에 재요') : weak ? '셈한 양의 반이에요. 넣고 다시 재요' : full ? `${broth}kg을 더하면 솥의 끝 ${cap}kg을 넘어요` : salty ? `${pots > 1 ? '한 솥마다 더해요. ' : ''}간하지 않은 국물이나 물이에요` : tongue && tongue !== TONGUE[0] ? '값은 띠 안이에요. 입맛은 사람마다 달라요' : '값이 띠 안이어도 맛은 입으로 정해요';
  const back = (t: string, now = pot) => { if (demo.state !== 'normal') demo.back(); setPot(now); setPots(pots); setV(v); setPut(t); setTongue(''); setStep('read'); send.reset(); see(title); };
  const again = () => { back(''); setPot(kg); setPots(1); setV(0.4); setHeat(BROTH[0]); };
  const x = (n: number) => 24 + 372 * Math.min(1, n / 1.2);
  return (
    <States demo={demo} thumb={thumb} more={{ hot: '뜨거운 국물', low: '싱거움', again: '간장 넣음', right: '띠 안', high: '짬', full: '솥이 가득', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${dish} ${pots > 1 ? `${pots}솥, 한 솥 ${pot}kg` : `${pot}kg`}`} title={say} sub={sub} />
        <Off demo={demo} text="간은 그대로 맞출 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic sd-pic" viewBox="0 0 420 112" role="img" aria-label={`염도 ${hot ? '값을 쓰지 않아요' : `${v}%`}. 우리 가게는 ${low}%에서 ${high}%`}>
          <path className="rail" d="M24 62H396" /><rect className="band2" x={x(low)} y="48" width={x(high) - x(low)} height="28" rx="4" />
          <text x={x(low) - 4} y="106" textAnchor="end">{`${low}%`}</text><text x={x(high) + 4} y="106">{`${high}%`}</text>
          {!hot && <><path className="pin" d={`M${x(v)} 34V82`} /><text x={x(v)} y="24" textAnchor="middle">{`${v}%`}</text></>}
        </svg>
        {!thumb && step === 'read' && <div className="fw-asks"><Chips legend="국물은" all={BROTH} on={[heat]} onPick={setHeat} />{!hot && <Step label="잰 값" n={v} unit="%" by={0.1} max={1.2} onChange={setV} />}</div>}
        {!thumb && step === 'read' && !hot && <Btn main onClick={() => { setStep('told'); setTongue(''); see(title); }}>이 값으로 보기</Btn>}
        {!thumb && weak && <Btn main onClick={() => back(`간장 ${sauce}g을 넣었어요`)}>{`${sauce}g을 넣고 저었어요`}</Btn>}
        {!thumb && salty && (full ? <Btn main onClick={() => { setPots(pots * 2); setPot(r1(pot / 2)); see(title); }}>두 솥으로 나눴어요</Btn> : <Btn main onClick={() => back(`국물 ${broth}kg을 더했어요`, r1(pot + broth))}>{`${broth}kg을 더했어요`}</Btn>)}
        {!thumb && right && <Chips legend="맛보니" all={TONGUE} on={tongue ? [tongue] : []} onPick={(t) => { setTongue(t); send.reset(); }} />}
        {!thumb && right && tongue === TONGUE[0] && <><Fail on={send.failed}>적지 못했어요. 국은 그대로 내도 돼요</Fail><Go send={send} demo={keep(demo)} label="오늘 간 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('saved'); send.reset(); })} /></>}
        {!thumb && step === 'saved' && <Btn onClick={again}>다른 솥 보기</Btn>}
        <Hush thumb={thumb}>{step === 'saved' ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 한 솥 식히기 ── */

export type Heat = { /** 식히기 시작한 뒤의 분 */ m: number; c: number };
const GOALS: Heat[] = [{ m: 120, c: 21 }, { m: 360, c: 5 }];
const GOOD: Heat[] = [{ m: 60, c: 34 }, { m: 110, c: 20 }, { m: 240, c: 10 }, { m: 330, c: 5 }];
const SLOW: Heat[] = [{ m: 60, c: 48 }, { m: 115, c: 21 }, { m: 240, c: 11 }, { m: 340, c: 5 }];
const LATE: Heat[] = [{ m: 60, c: 48 }, { m: 125, c: 33 }];
type CoolStep = 'deep' | 'cool' | 'gone' | 'done';

/** 잰 값을 정한 줄과 견준다. 첫째 끝을 넘기면 다시 끓이라고 하지 않고 버리게 한다. */
export function BatchCool({ thumb = false, dish = '소고기뭇국', start = 57, goals = GOALS, probe = GOOD }: P & { dish?: string; start?: number; goals?: Heat[]; /** 온도계가 넘긴 값(예시) */ probe?: Heat[] } = {}) {
  const [log, setLog] = useState(probe);
  const [n, setN] = useState(0);
  const [ice, setIce] = useState(false);
  const [cold, setCold] = useState(false);
  const [step, setStep] = useState<CoolStep>('deep');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setLog(['slow', 'ice'].includes(s) ? SLOW : ['late', 'gone'].includes(s) ? LATE : probe); setN(({ slow: 1, ice: 1, first: 2, fridge: 3, late: 2, gone: 2, failed: 4, done: 4 } as Record<string, number>)[s] ?? 0); setIce(['ice', 'late', 'gone'].includes(s)); setCold(['fridge', 'failed', 'done'].includes(s)); setStep(['normal', 'offline'].includes(s) ? 'deep' : s === 'gone' ? 'gone' : s === 'done' ? 'done' : 'cool'); send.reset(); });
  const send = useSend(demo, title);
  const seen = log.slice(0, n), last = seen.at(-1) ?? { m: 0, c: start }, [a, b] = goals;
  const line = (m: number) => (m <= a.m ? start + ((a.c - start) * m) / a.m : a.c + ((b.c - a.c) * Math.min(1, (m - a.m) / (b.m - a.m))));
  const past = seen.find((h) => h.c <= a.c), late = seen.some((h) => (h.m > a.m && (!past || h.m <= past.m)) || (h.m > b.m && h.c > b.c)), ok = last.c <= b.c && !late, slow = n > 0 && !late && !ok && last.c > line(last.m) + 0.5, move = !!past && !cold && !ok && !late;
  const goal = past ? b : a, rest = goal.m - last.m;
  const say = step === 'deep' ? '얕은 통에 나눠요' : step === 'gone' ? '버렸어요' : step === 'done' ? '다 식혔어요' : late ? '이 국은 버려요' : ok ? '다 식었어요' : slow && !ice ? '천천히 식고 있어요' : move ? '냉장고로 옮겨요' : `${span(rest)} 안에 ${goal.c}℃로`;
  const sub = step === 'deep' ? '깊은 통은 가운데가 늦게 식어요. 5cm 깊이로 나눠요' : step === 'gone' ? '팔 것과 섞이지 않게 치웠어요' : step === 'done' ? `${span(last.m)} 만에 ${last.c}℃. 이제 뚜껑을 덮어요` : late ? `${span(a.m)} 안에 ${a.c}℃가 되지 않았어요. 다시 끓여도 쓰지 않아요` : ok ? `${span(last.m)} 만에 ${last.c}℃` : slow && !ice ? `지금 ${last.c}℃. 얼음물에 받쳐 저어요` : move ? `지금 ${last.c}℃. 뚜껑은 꼭 덮지 않아요` : n ? `지금 ${last.c}℃${ice && !past ? '. 얼음물에 받쳐 젓고 있어요' : ''}` : '식을 때까지 뚜껑은 꼭 덮지 않아요';
  const go = (f: () => void) => { f(); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); go(() => { setLog(probe); setN(0); setIce(false); setCold(false); setStep('deep'); }); };
  const x = (m: number) => 44 + (352 * m) / b.m, y = (c: number) => 150 - (130 * c) / 60;
  return (
    <States demo={demo} thumb={thumb} more={{ split: '나눔', slow: '천천히', ice: '얼음물', first: '첫째 끝', fridge: '냉장고', late: '때를 넘김', gone: '버림', done: '다 식음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${dish} 식히기`} title={say} sub={sub} />
        <Off demo={demo} text="온도는 이 기기에서 그대로 적어요." />
        {step === 'deep' ? <svg className="gy-pic sd-pic" viewBox="0 0 420 130" role="img" aria-label="깊은 통 하나를 얕은 통 셋으로 나누는 그림">
          <path className="soup" d="M22 34H122V108H22Z" /><path className="glass" d="M18 14V112H126V14" /><path className="glass thin" d="M144 66H176M164 54L178 66L164 78" />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${196 + (i % 2) * 108} ${i < 2 ? 10 : 72})`}><path className="soup" d="M4 18H94V36H4Z" /><path className="glass" d="M0 10V40H98V10" /></g>)}
        </svg> : <svg className="gy-pic sd-pic" viewBox="0 0 420 186" role="img" aria-label={`${[{ m: 0, c: start }, ...seen].map((h) => `${span(h.m)} ${h.c}℃`).join(', ')}. 끝은 ${span(a.m)}에 ${a.c}℃, ${span(b.m)}에 ${b.c}℃`}>
          <path className="axis" d="M44 14V150H400" /><path className="target" d={`M${x(0)} ${y(start)}L${x(a.m)} ${y(a.c)}L${x(b.m)} ${y(b.c)}`} />
          <path className="ran" d={`M${x(0)} ${y(start)}${seen.map((h) => `L${x(h.m)} ${y(h.c)}`).join('')}`} />{[{ m: 0, c: start }, ...seen].map((h) => <circle key={h.m} className="dot2" data-bad={h.c > line(h.m) + 0.5 ? '' : undefined} cx={x(h.m)} cy={y(h.c)} r="8" />)}
          <text x="38" y={y(a.c) + 6} textAnchor="end">{a.c}</text><text x="38" y={y(b.c) + 4} textAnchor="end">{b.c}</text><text x={x(a.m)} y="176" textAnchor="middle">{span(a.m)}</text><text x="400" y="176" textAnchor="end">{span(b.m)}</text>
        </svg>}
        {!thumb && step === 'deep' && <Btn main onClick={() => go(() => setStep('cool'))}>얕은 통에 나눴어요</Btn>}
        {!thumb && step === 'cool' && (late ? <Btn main onClick={() => go(() => setStep('gone'))}>버렸어요</Btn> : ok ? <><Fail on={send.failed}>적지 못했어요. 국은 냉장고에 그대로 둬요</Fail><Go send={send} demo={keep(demo)} label="식힌 때 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('done')))} /></> : slow && !ice ? <Btn main onClick={() => go(() => setIce(true))}>얼음물에 받쳤어요</Btn> : move ? <Btn main onClick={() => go(() => setCold(true))}>냉장고에 넣었어요</Btn> : <Btn main onClick={() => go(() => setN(Math.min(log.length, n + 1)))}>온도계 값 적기</Btn>)}
        {!thumb && ['gone', 'done'].includes(step) && <Btn onClick={again}>다른 솥 식히기</Btn>}
        <Hush thumb={thumb}>{step === 'cool' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 튀김 기름 보기 ── */

const ASK: [string, string, string][] = [['색', '맑은 노랑', '짙은 갈색'], ['연기', '안 나요', '나요'], ['거품', '금방 꺼져요', '안 꺼져요'], ['냄새', '괜찮아요', '역해요']];
type OilStep = 'look' | 'cool' | 'fire' | 'done' | 'new';
const FIRE: [string, string][] = [['불을 끄고 뚜껑을 덮어요', '물을 붓지 않아요. 기름이 튀어 번져요'], ['K급 소화기를 뿌려요', '없거나 손이 닿지 않으면 바로 나가요'], ['나가서 문을 닫아요', '119에 알리고 다시 들어가지 않아요']];

/** 하나라도 나쁘면 바꾼다. 불이 붙었어요는 늘 보인다. */
export function FryOil({ thumb = false, limit = 3, cool = 40, used = '12월 27일' }: P & { /** 시험지 값의 끝 */ limit?: number; /** 비워도 되는 온도 */ cool?: number; /** 이 기름을 넣은 날 */ used?: string } = {}) {
  const [got, setGot] = useState<string[]>(['', '', '', '']);
  const [acid, setAcid] = useState(1.5);
  const [temp, setTemp] = useState(90);
  const [step, setStep] = useState<OilStep>('look');
  const [f, setF] = useState(0);
  const [out, setOut] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const good = ASK.map((q) => q[1]);
  const demo = useDemoState((s) => { const bad = ({ dark: 0, smoke: 1, foam: 2 } as Record<string, number>)[s]; setGot(['good', 'failed', 'over', 'done'].includes(s) ? good : bad !== undefined ? good.map((g, i) => (i === bad ? ASK[i][2] : g)) : ['', '', '', '']); setAcid(s === 'over' ? 3.5 : 1.5); setTemp(s === 'cooled' ? 35 : 90); setStep(['cool', 'cooled'].includes(s) ? 'cool' : s === 'fire' || s === 'out' ? 'fire' : s === 'done' ? 'done' : s === 'new' ? 'new' : 'look'); setF(0); setOut(s === 'out'); send.reset(); });
  const send = useSend(demo, title);
  const smoke = got[1] === ASK[1][2], bads = ASK.filter((q, i) => got[i] === q[2]).map((q) => q[0]), over = acid > limit, all = got.every(Boolean), fire = step === 'fire', empty = temp <= cool;
  const say = fire ? (out ? '뚜껑을 열지 않아요' : FIRE[f][0]) : step === 'cool' ? (empty ? '비워도 돼요' : '식을 때까지 둬요') : step === 'done' ? '걸러 뒀어요' : step === 'new' ? '새 기름으로 바꿨어요' : smoke ? '먼저 불을 꺼요' : bads.length || over ? '기름을 바꿔요' : all ? '더 써도 돼요' : '기름을 하나씩 봐요';
  const sub = fire ? (out ? '1시간 넘게 식혀요. 열면 다시 붙을 수 있어요' : FIRE[f][1]) : step === 'cool' ? (empty ? '새 기름과 섞지 않고 통에 따로 모아요' : `${cool}℃까지 식혀요. 뜨거운 기름은 옮기지 않아요`) : step === 'done' ? `${used}에 넣은 기름이에요. 쓰기 전에 다시 봐요` : step === 'new' ? '넣은 날 12월 29일' : smoke ? '연기가 나는 기름은 곧 불이 붙을 수 있어요' : bads.length ? `${bads.join(', ')} 때문이에요. 새 기름을 부어 쓰지 않아요` : over ? `시험지 값이 ${limit}을 넘었어요. 맑아 보여도 바꿔요` : all ? '찌꺼기를 거르고 뚜껑을 덮어요' : `${used}에 넣은 기름이에요`;
  const to = (s: OilStep) => { setStep(s); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setGot(['', '', '', '']); setAcid(1.5); setTemp(90); setF(0); setOut(false); to('look'); };
  return (
    <States demo={demo} thumb={thumb} more={{ good: '괜찮음', dark: '색이 짙음', smoke: '연기', foam: '거품', over: '시험지 넘음', cool: '식히는 중', cooled: '식음', done: '거름', new: '바꿈', fire: '불이 붙음', out: '불이 꺼짐' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        {!thumb && fire && <Call label="119에 전화하기" />}
        <Head at={title} over={fire ? '기름에 불이 붙었을 때' : '튀김 기름'} title={say} sub={sub} big={fire} />
        <Off demo={demo} text={fire ? '이 화면은 끊겨도 그대로 보여요.' : '기름은 그대로 볼 수 있어요. 적은 것은 이어지면 보내요.'} />
        <svg className="gy-pic sd-pic sd-oil" viewBox="0 0 420 150" role="img" aria-label={fire ? (out ? '뚜껑을 덮은 솥' : '불이 붙은 솥') : `솥의 기름. ${got.filter(Boolean).join(', ') || '아직 보지 않았어요'}`}>
          {!(fire && out) && <path className={got[0] === ASK[0][2] ? 'dark' : 'oil'} d="M96 70H324L312 122Q308 132 296 132H124Q112 132 108 122Z" />}
          <path className="glass" d="M84 52H336M92 52L108 124Q112 136 126 136H294Q308 136 312 124L328 52M84 62H56M336 62H364" />
          {fire && out && <path className="cover" d="M80 50Q210 6 340 50Z" />}{fire && !out && <path className="flame" d="M140 66Q120 34 152 8Q158 32 176 24Q184 6 206 0Q204 24 226 28Q242 24 246 6Q280 34 268 66Z" />}
          {!fire && smoke && <path className="fume" d="M150 40q-12 -9 0 -18t0 -18M210 40q-12 -9 0 -18t0 -18M270 40q-12 -9 0 -18t0 -18" />}{!fire && got[2] === ASK[2][2] && [120, 146, 172, 198, 224, 250, 276, 300].map((cx, i) => <circle key={cx} className="foam" cx={cx} cy={i % 2 ? 72 : 78} r={i % 2 ? 11 : 14} />)}
        </svg>
        {!thumb && step === 'look' && <div className="fw-asks">{ASK.map(([q, a, b], i) => <Chips key={q} legend={q} all={[a, b]} on={[got[i]]} onPick={(v) => { setGot(got.map((g, k) => (k === i ? v : g))); send.reset(); }} />)}<Step label="시험지 값" n={acid} unit="" by={0.5} max={5} onChange={setAcid} /></div>}
        {!thumb && step === 'look' && (smoke ? <Btn main onClick={() => to('cool')}>불을 껐어요</Btn> : bads.length || over ? <Btn main onClick={() => to('cool')}>불을 끄고 바꾸기</Btn> : all && <><Fail on={send.failed}>적지 못했어요. 기름은 걸러 둬도 돼요</Fail><Go send={send} demo={keep(demo)} label="찌꺼기를 걸렀어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => to('done'))} /></>)}
        {!thumb && step === 'cool' && <><Step label="기름 온도" n={temp} unit="℃" by={10} max={200} onChange={setTemp} />{empty && <Btn main onClick={() => to('new')}>비우고 새로 넣었어요</Btn>}</>}
        {!thumb && fire && !out && <div className="gy-two sd-big"><Btn main onClick={() => { setOut(true); see(title); }}>꺼졌어요</Btn>{f < 2 && <Btn onClick={() => { setF(f + 1); see(title); }}>안 꺼져요</Btn>}</div>}
        {!thumb && (['done', 'new'].includes(step) || (fire && out)) && <Btn onClick={again}>기름 다시 보기</Btn>}
        {!thumb && !fire && <button className="wc-btn is-danger-line tw-start" onClick={() => { setF(0); setOut(false); to('fire'); }}>불이 붙었어요</button>}
        <Hush thumb={thumb}>{step === 'look' && (all || bads.length || over) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 반찬통 바꾸기 ── */

export type Tray = { name: string; /** 내놓은 때(오늘 0시부터의 분) */ out: number; /** 남은 양 % */ left: number };
const TRAYS: Tray[] = [{ name: '멸치볶음', out: 600, left: 20 }, { name: '시금치나물', out: 570, left: 60 }, { name: '콩자반', out: 660, left: 90 }];
type TrayStep = 'look' | 'swap' | 'tongs' | 'held' | 'done';

/** 새 반찬을 위에 붓지 않는다. 통째로 바꾸고 남은 것은 때를 보고 가른다. */
export function TraySwap({ thumb = false, trays = TRAYS, now = 780, keepFor = 360, most = 10, few = 30 }: P & { trays?: Tray[]; now?: number; /** 내놓는 끝(분) */ keepFor?: number; /** 진열장 온도의 끝 */ most?: number; /** 이만큼 남으면 바꾼다 */ few?: number } = {}) {
  const [list, setList] = useState(trays);
  const [at, setAt] = useState(now);
  const [temp, setTemp] = useState(4);
  const [name, setName] = useState('');
  const [rest, setRest] = useState('');
  const [step, setStep] = useState<TrayStep>('look');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setList(s === 'done' ? trays.map((t, i) => (i ? t : { ...t, out: now, left: 100 })) : trays); setAt(s === 'late' ? 960 : now); setTemp(['warm', 'held'].includes(s) ? most + 4 : 4); setName(''); setRest(['tongs', 'failed'].includes(s) ? '먼저 팔기' : ''); setStep(s === 'swap' ? 'swap' : ['tongs', 'failed'].includes(s) ? 'tongs' : s === 'done' ? 'done' : s === 'held' ? 'held' : 'look'); send.reset(); });
  const send = useSend(demo, title);
  const warm = temp > most, over = (t: Tray) => at - t.out >= keepFor, rank = (t: Tray) => (over(t) ? 0 : t.left <= few ? 1 : 2), line = [...list].sort((a, b) => rank(a) - rank(b) || a.left - b.left);
  const t = list.find((x) => x.name === name) ?? (step === 'done' ? list.find((x) => x.out === at) : undefined) ?? line[0], old = over(t), bad = old || warm, due = keepFor - (at - t.out);
  const say = step === 'held' ? '새 통은 아직 내놓지 않아요' : step === 'done' ? `${josa(t.name, '을/를')} 바꿨어요` : step === 'tongs' ? '집게도 새것으로 바꿔요' : step === 'swap' ? (bad ? '남은 것은 버려요' : '새 통을 옆에 둬요') : warm ? '진열장이 따뜻해요' : old ? `${t.name} 내놓은 때가 지났어요` : t.left <= few ? `${josa(t.name, '이/가')} 얼마 안 남았어요` : `${josa(t.name, '은/는')} 그대로 둬요`;
  const sub = step === 'held' ? `진열장이 ${most}℃ 이하가 되면 내놔요` : step === 'done' ? `새 통은 ${clock(at)}에 내놨어요` : step === 'tongs' ? (rest === '버리기' ? '헌 통과 집게는 함께 씻어요' : '남은 것은 작은 통에 담아 앞에 뒀어요') : step === 'swap' ? (bad ? '냄새가 괜찮아도 팔지 않아요' : '새 반찬을 헌 반찬 위에 붓지 않아요') : warm ? `지금 ${temp}℃. ${most}℃ 이하여야 해요. 사장님께 알려요` : old ? `${clock(t.out)}에 내놔 ${span(at - t.out)} 지났어요` : `${clock(t.out)}에 내놨어요. ${span(due)} 더 둘 수 있어요`;
  const to = (s: TrayStep) => { setStep(s); send.reset(); see(title); };
  const pick = (v: string) => { setRest(v); setName(t.name); to(warm ? 'held' : 'tongs'); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setTemp(4); setAt(now); setName(''); setRest(''); to('look'); };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '때가 지남', warm: '진열장이 따뜻함', held: '내놓지 않음', swap: '바꾸기', tongs: '집게', done: '바꿈' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`진열장 ${temp}℃, ${clock(at)}`} title={say} sub={sub} />
        <Off demo={demo} text="통은 그대로 바꿀 수 있어요. 적은 것은 이어지면 보내요." />
        {step === 'look' ? <ul className="sd-trays" aria-label="진열한 통">{line.map((x) => <li key={x.name}><button type="button" tabIndex={thumb ? -1 : undefined} aria-pressed={x.name === t.name} onClick={thumb ? undefined : () => { setName(x.name); see(title); }}><span className="tub" aria-hidden="true"><i style={{ height: `${x.left}%` }} data-old={over(x) ? '' : undefined} /></span><b>{x.name}</b><small>{`남은 양 ${x.left}%`}</small><small>{over(x) ? '때가 지남' : `${clock(x.out)}부터`}</small></button></li>)}</ul>
          : <svg className="gy-pic sd-pic" viewBox="0 0 420 124" role="img" aria-label={step === 'swap' ? `헌 통에 ${t.left}% 남았고 새 통은 옆에 있어요` : '가득 찬 새 통'}>
            {step === 'swap' && <><path className="old" d={`M30 ${96 - 0.6 * t.left}H160V96H30Z`} /><path className="glass" d="M24 26V100H166V26" /><text x="95" y="120" textAnchor="middle">헌 통</text></>}
            {step !== 'swap' && step !== 'held' && rest !== '버리기' && <><path className="old" d="M56 72H134V96H56Z" /><path className="glass" d="M50 60V100H140V60" /><text x="95" y="120" textAnchor="middle">먼저 팔 것</text></>}
            <path className="new" d="M244 36H384V96H244Z" /><path className="glass" d="M238 26V100H390V26" /><text x="314" y="120" textAnchor="middle">새 통</text>
          </svg>}
        {!thumb && step === 'look' && <Btn main={rank(t) < 2 || warm} onClick={() => { setName(t.name); to('swap'); }}>{warm ? `${t.name} 빼기` : `${t.name} 바꾸기`}</Btn>}
        {!thumb && step === 'swap' && (bad ? <Btn main onClick={() => pick('버리기')}>버렸어요</Btn> : <div className="gy-two"><Btn main onClick={() => pick('먼저 팔기')}>작은 통에 옮겨 먼저 팔기</Btn><Btn onClick={() => pick('버리기')}>남은 것 버리기</Btn></div>)}
        {!thumb && step === 'tongs' && <><Fail on={send.failed}>적지 못했어요. 새 통은 내놔도 돼요</Fail><Go send={send} demo={keep(demo)} label="집게까지 바꿨어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setList(list.map((x) => (x.name === t.name ? { ...x, out: at, left: 100 } : x))); to('done'); })} /></>}
        {!thumb && ['done', 'held'].includes(step) && <Btn onClick={again}>다른 통 보기</Btn>}
        <Hush thumb={thumb}>{step === 'look' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 김치 익히기 ── */

const LID = ['평평해요', '부풀었어요'], FACE = ['깨끗해요', '흰 막이 있어요', '곰팡이가 보여요'], TASTE = ['풋내가 나요', '알맞아요', '시어요'];
type JarStep = 'level' | 'lid' | 'gas' | 'face' | 'film' | 'mould' | 'taste' | 'young' | 'ripe' | 'sour' | 'done' | 'gone';

/** 며칠이면 익는다고 쓰지 않는다. 가스를 먼저 빼고, 맛본 답으로 둘 곳을 정한다. */
export function KimchiRipe({ thumb = false, name = '배추김치', made = '12월 27일', days = 2, most = 80, full = 90 }: P & { name?: string; made?: string; /** 담근 뒤 지난 날 */ days?: number; /** 채우는 끝 % */ most?: number; full?: number } = {}) {
  const [level, setLevel] = useState(full);
  const [day, setDay] = useState(days);
  const [step, setStep] = useState<JarStep>('level');
  const [tag, setTag] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setLevel(['normal', 'offline'].includes(s) ? full : most); setDay(['sour', 'done'].includes(s) ? days + 3 : days); setTag(s === 'done' ? '찌개용' : ''); setStep((({ lid: 'lid', gas: 'gas', face: 'face', film: 'film', mould: 'mould', taste: 'taste', young: 'young', ripe: 'ripe', failed: 'ripe', sour: 'sour', done: 'done' }) as Record<string, JarStep>)[s] ?? 'level'); send.reset(); });
  const send = useSend(demo, title);
  const place = step === 'done' ? '냉장고' : '밖';
  const say = { level: '먼저 덜어 내요', lid: '뚜껑을 봐요', gas: '살짝 열어 가스를 빼요', face: '겉을 봐요', film: '팔지 말고 사장님께 보여요', mould: '이 통은 버려요', taste: '한 쪽 맛봐요', young: '밖에 하루 더 둬요', ripe: '냉장고로 옮겨요', sour: '찌개용으로 이름을 바꿔요', done: '냉장고에 넣었어요', gone: '버렸어요' }[step];
  const sub = { level: `${level}%까지 찼어요. ${most}%만 채워야 넘치지 않아요`, lid: '맛보기보다 먼저 봐요', gas: '흔들지 말고 천천히 열어요. 국물이 튈 수 있어요', face: '뚜껑을 열고 위쪽과 가장자리를 봐요', film: '흰 막이 무엇인지는 눈으로 다 알 수 없어요', mould: '걷어 내도 팔지 않아요', taste: '새 젓가락으로 꺼내요', young: '내일 뚜껑부터 다시 봐요', ripe: '차게 두면 천천히 익어요', sour: '버리지 않아요. 볶거나 끓이는 데 써요', done: `이름표: ${name}${tag ? ` ${tag}` : ''}, ${made} 담금`, gone: '통은 끓는 물로 씻어요' }[step];
  const to = (s: JarStep) => { setStep(s); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setLevel(full); setDay(days); setTag(''); to('level'); };
  const top = 158 - 1.2 * level, up = step === 'gas';
  return (
    <States demo={demo} thumb={thumb} more={{ lid: '뚜껑 보기', gas: '부풂', face: '겉 보기', film: '흰 막', mould: '곰팡이', taste: '맛보기', young: '풋내', ripe: '알맞음', sour: '심', done: '냉장고' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 익히기`} title={say} sub={sub} />
        <Off demo={demo} text="김치는 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic sd-pic sd-jar" viewBox="0 0 420 172" role="img" aria-label={`김치통. ${level}% 찼고 뚜껑은 ${up ? '부풀었어요' : '평평해요'}`}>
          <rect className="kim" data-over={level > most ? '' : undefined} x="124" y={top} width="172" height={158 - top} />{[[150, 24], [196, 40], [246, 22], [262, 52], [168, 66], [224, 74]].map(([x, d]) => <path key={x} className="leaf" d={`M${x} ${top + d}q12 -12 22 0q-10 12 -22 0`} />)}
          {up && [[156, 16], [206, 12], [258, 18]].map(([x, d]) => <circle key={x} className="gas" cx={x} cy={top + d} r="6" />)}
          <path className="glass" d="M120 36V152Q120 162 130 162H290Q300 162 300 152V36" /><path className="cover" d={up ? 'M108 36Q210 -14 312 36Z' : 'M108 24H312V36H108Z'} />
          <path className="max" d={`M104 ${158 - 1.2 * most}H316`} /><text x="322" y={164 - 1.2 * most}>{`${most}%`}</text>
        </svg>
        <Kv rows={[['담근 날', made], ['지난 날', `${day}일`], ['있는 곳', place]]} />
        {!thumb && step === 'level' && <Btn main onClick={() => { setLevel(most); to('lid'); }}>덜어 냈어요</Btn>}
        {!thumb && step === 'lid' && <Chips legend="뚜껑은" all={LID} on={[]} onPick={(v) => to(v === LID[0] ? 'face' : 'gas')} />}
        {!thumb && step === 'gas' && <Btn main onClick={() => to('face')}>가스를 뺐어요</Btn>}
        {!thumb && step === 'face' && <Chips legend="겉은" all={FACE} on={[]} onPick={(v) => to(v === FACE[0] ? 'taste' : v === FACE[1] ? 'film' : 'mould')} />}
        {!thumb && step === 'taste' && <Chips legend="맛은" all={TASTE} on={[]} onPick={(v) => to(v === TASTE[0] ? 'young' : v === TASTE[1] ? 'ripe' : 'sour')} />}
        {!thumb && step === 'young' && <Btn main onClick={() => { if (demo.state !== 'normal') demo.back(); setLevel(most); setDay(day + 1); to('lid'); }}>하루 지났어요</Btn>}
        {!thumb && step === 'mould' && <Btn main onClick={() => to('gone')}>버렸어요</Btn>}
        {!thumb && ['ripe', 'sour'].includes(step) && <><Fail on={send.failed}>적지 못했어요. 김치는 냉장고에 넣어도 돼요</Fail><Go send={send} demo={keep(demo)} label={step === 'ripe' ? '냉장고에 넣었어요' : '이름을 바꿔 넣었어요'} busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setTag(step === 'sour' ? '찌개용' : ''); to('done'); })} /></>}
        {!thumb && ['film', 'done', 'gone'].includes(step) && <Btn onClick={again}>다른 통 보기</Btn>}
        <Hush thumb={thumb}>{''}</Hush>
      </div>
    </States>
  );
}

/* ── 골라 담기 ── */

export type Pack = { name: string; won: number; has?: string[] };
const PACKS: Pack[] = [{ name: '콩자반', won: 3500, has: ['대두'] }, { name: '멸치볶음', won: 4000, has: ['땅콩'] }, { name: '시금치나물', won: 3000, has: ['대두'] }, { name: '잡채', won: 4500, has: ['밀', '대두'] }, { name: '장조림', won: 5000, has: ['쇠고기', '대두'] }, { name: '무생채', won: 2800, has: ['새우'] }];

/** 비싼 것부터 묶었을 때 가장 싼 셈. 묶음이 더 비싸면 낱개로 셈한다. */
export function dealPrice(won: number[], per: number, price: number): { total: number; bundles: number } {
  const s = [...won].sort((a, b) => b - a), of = (k: number) => k * price + s.slice(k * per).reduce((a, b) => a + b, 0);
  let bundles = 0;
  for (let k = 1; k * per <= s.length; k++) if (of(k) < of(bundles)) bundles = k;
  return { total: of(bundles), bundles };
}

/** 묶음과 낱개 가운데 싼 값으로 셈하고, 담은 뒤에 다 팔리면 바꿀 것을 묻는다. */
export function PickDeal({ thumb = false, packs = PACKS, per = 3, price = 10000, most = 9 }: P & { packs?: Pack[]; per?: number; price?: number; most?: number } = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [gone, setGone] = useState('');
  const [step, setStep] = useState<'pick' | 'sent'>('pick');
  const title = useRef<HTMLHeadingElement>(null);
  const at = (...i: number[]) => i.map((k) => packs[k].name);
  const demo = useDemoState((s) => { setOn(s === 'two' ? at(1, 4) : ['bundle', 'failed', 'sent', 'soldout'].includes(s) ? at(1, 3, 4) : s === 'extra' ? at(1, 3, 4, 2) : s === 'single' ? at(0, 2, 5) : []); setGone(s === 'soldout' ? packs[1].name : ''); setStep(s === 'sent' ? 'sent' : 'pick'); send.reset(); });
  const send = useSend(demo, title);
  const of = (n: string) => packs.find((p) => p.name === n) ?? packs[0], won = on.map((n) => of(n).won), sum = won.reduce((a, b) => a + b, 0), { total, bundles } = dealPrice(won, per, price), lack = !!gone && on.includes(gone), fill = on.length % per, need = per - fill, has = [...new Set(on.flatMap((n) => of(n).has ?? []))];
  const say = step === 'sent' ? '계산으로 보냈어요' : lack ? `${josa(gone, '이/가')} 다 팔렸어요` : !on.length ? `${per}팩에 ${comma(price)}원` : `${comma(total)}원이에요`;
  const sub = step === 'sent' ? `${on.length}팩, ${comma(total)}원` : lack ? '바꿀 반찬을 골라요' : !on.length ? '골라 담아요' : bundles ? `따로 사면 ${comma(sum)}원. ${comma(sum - total)}원 덜 내요` : on.length >= per ? '따로 셈한 값이 더 싸서 그 값으로 받아요' : `${on.length}팩을 따로 셈했어요`;
  const put = (l: string[]) => { setOn(l); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setOn([]); setGone(''); setStep('pick'); send.reset(); see(title); };
  const slots = Math.min(most, Math.max(per, Math.ceil(on.length / per) * per));
  return (
    <States demo={demo} thumb={thumb} more={{ two: '두 팩', bundle: '묶음', extra: '하나 넘침', single: '낱개가 쌈', soldout: '다 팔림', sent: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="골라 담기" title={say} sub={sub} />
        <Off demo={demo} text="셈은 그대로 할 수 있어요. 계산은 이어지면 보내요." />
        <ul className="sd-slots" aria-label="담은 팩">{Array.from({ length: slots }, (_, i) => { const n = on[i]; return <li key={i}>{n ? <button type="button" tabIndex={thumb ? -1 : undefined} disabled={!thumb && step === 'sent'} data-gone={n === gone ? '' : undefined} aria-label={thumb ? undefined : `${i + 1}번 ${n} 빼기`} onClick={thumb ? undefined : () => put(on.filter((_, k) => k !== i))}><b>{n}</b><small>{n === gone ? '다 팔림' : `${comma(of(n).won)}원`}</small></button> : <span>{`${i + 1}번 빈칸`}</span>}</li>; })}</ul>
        {!thumb && step === 'pick' && !lack && on.length < most && <fieldset className="fa-set sd-menu"><legend>반찬</legend><div>{packs.map((p) => <button key={p.name} type="button" className="wc-btn is-outline" disabled={p.name === gone} onClick={() => put([...on, p.name])}><span>{p.name}</span><span>{p.name === gone ? '다 팔림' : `${comma(p.won)}원`}</span></button>)}</div></fieldset>}
        {!thumb && lack && <Chips legend="바꿀 반찬" all={packs.filter((p) => p.name !== gone).map((p) => p.name)} on={[]} onPick={(v) => { put(on.map((n) => (n === gone ? v : n))); see(title); }} />}
        {step === 'pick' && !lack && fill > 0 && need === 1 && on.length < most && <Line icon="info">{`한 팩을 더 담으면 ${per * Math.ceil(on.length / per)}팩 묶음이 돼요.`}</Line>}
        {on.length > 0 && !lack && <Line icon="info">{`알레르기 재료: ${has.join(', ') || '없음'}`}</Line>}
        {!thumb && step === 'pick' && on.length > 0 && !lack && <><Fail on={send.failed}>보내지 못했어요. 담은 것은 그대로 있어요</Fail><Go send={send} demo={demo} label={`${comma(total)}원 계산으로 보내기`} busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => { setStep('sent'); send.reset(); })} /></>}
        {!thumb && step === 'sent' && <Btn onClick={again}>다음 손님</Btn>}
        <Hush thumb={thumb}>{step === 'pick' && on.length ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 매주 반찬 싸기 ── */

export type Dish = { name: string; /** 든 재료. 모르면 null */ has: string[] | null };
export type Home = { name: string; avoid: string[]; /** 돌려받을 빈 통 */ boxes: number; skip?: boolean };
const WEEK: Dish[] = [{ name: '시금치나물', has: ['대두'] }, { name: '멸치볶음', has: ['땅콩'] }, { name: '메추리알조림', has: ['알류', '대두'] }, { name: '잡채', has: ['밀', '대두'] }];
const SPARE: Dish[] = [{ name: '무생채', has: ['새우'] }, { name: '콩나물무침', has: ['대두'] }, { name: '도라지무침', has: [] }, { name: '새 장아찌', has: null }];
const HOMES: Home[] = [{ name: '101호', avoid: ['알류'], boxes: 4 }, { name: '203호', avoid: [], boxes: 4 }, { name: '305호', avoid: ['대두', '새우'], boxes: 3 }, { name: '402호', avoid: [], boxes: 0, skip: true }];

/** 못 먹는 재료가 든 반찬이 있으면 싸지 않는다. 바꿀 것이 없으면 물어본다. */
export function WeeklyDishes({ thumb = false, week = WEEK, spare = SPARE, homes = HOMES }: P & { week?: Dish[]; spare?: Dish[]; homes?: Home[] } = {}) {
  const [i, setI] = useState(0);
  const [bag, setBag] = useState(week);
  const [back, setBack] = useState(homes[0].boxes);
  const [done, setDone] = useState<string[]>([]);
  const [asked, setAsked] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const load = (k: number) => { setI(k); setBag(week); setBack(homes[k]?.boxes ?? 0); };
  const demo = useDemoState((s) => { const k = ({ plain: 1, failed: 1, none: 2, skip: 3, all: homes.length } as Record<string, number>)[s] ?? 0; load(k); if (s === 'swapped') setBag(week.map((d, n) => (n === 2 ? spare[1] : d))); if (s === 'none') setBag(week.map((d, n) => (n === 0 ? spare[2] : d))); setDone(homes.slice(0, k).filter((h, n) => !h.skip && n !== 2).map((h) => h.name)); setAsked(s === 'all' ? [homes[2].name] : []); send.reset(); });
  const send = useSend(demo, title);
  const h = homes[i], end = !h, clash = (d: Dish) => (d.has ? d.has.filter((x) => h?.avoid.includes(x)) : h?.avoid.length ? ['재료 모름'] : []);
  const bad = end || h.skip ? -1 : bag.findIndex((d) => clash(d).length), it = bag[bad], can = bad < 0 ? [] : spare.filter((d) => !clash(d).length && !bag.some((b) => b.name === d.name)), left = homes.slice(i).filter((x) => !x.skip).length;
  const changed = !end && bag.some((d, n) => d.name !== week[n].name);
  const say = end ? '오늘 것을 다 봤어요' : h.skip ? '이번 주는 쉬어요' : it ? (can.length ? `${josa(it.name, '을/를')} 바꿔요` : '바꿀 반찬이 없어요') : changed ? '바꿔서 쌌어요' : '그대로 싸요';
  const sub = end ? `${done.length}집을 쌌어요${asked.length ? `. ${josa(asked.join(', '), '은/는')} 답을 기다려요` : ''}` : h.skip ? '싸지 않고 다음 집으로 가요' : it ? (can.length ? `${clash(it).join(', ')} 때문이에요` : `${it.name}에 ${josa(clash(it).join(', '), '이/가')} 들었어요. 아무거나 넣지 않아요`) : h.avoid.length ? `못 드시는 ${josa(h.avoid.join(', '), '이/가')} 든 반찬은 없어요` : '못 드시는 것이 없어요';
  const next = () => { if (demo.state !== 'normal') demo.back(); load(i + 1); send.reset(); see(title); };
  const again = () => { if (demo.state !== 'normal') demo.back(); load(0); setDone([]); setAsked([]); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ swapped: '바꿈', plain: '그대로', none: '바꿀 것 없음', skip: '쉬는 집', all: '다 봄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={end ? '매주 반찬' : `${h.name}, ${left ? `남은 집 ${left}곳` : '마지막'}`} title={say} sub={sub} />
        <Off demo={demo} text="반찬은 그대로 쌀 수 있어요. 적은 것은 이어지면 보내요." />
        {!end && !h.skip && <ol className="sd-bag" aria-label="이번 주 반찬">{bag.map((d, n) => <li key={d.name} data-bad={clash(d).length ? '' : undefined}><b>{d.name}</b><span>{clash(d).length ? (d.has ? `${clash(d).join(', ')} 들어 있음` : '재료를 몰라요') : d.name !== week[n].name ? `${week[n].name} 대신` : '드실 수 있음'}</span></li>)}</ol>}
        {!thumb && it && can.length > 0 && <Chips legend={`${it.name} 대신`} all={can.map((d) => d.name)} on={[]} onPick={(v) => { setBag(bag.map((d, n) => (n === bad ? can.find((c) => c.name === v) ?? d : d))); send.reset(); see(title); }} />}
        {!thumb && it && !can.length && <Btn main onClick={() => { setAsked([...asked, h.name]); next(); }}>전화로 물어보고 다음 집</Btn>}
        {!thumb && !end && h.skip && <Btn main onClick={next}>다음 집으로</Btn>}
        {!thumb && !end && !h.skip && !it && <><Step label="돌려받은 빈 통" n={back} unit="개" max={8} onChange={setBack} /><Line icon="info">가방에는 집 이름만 써요. 못 드시는 것은 쓰지 않아요.</Line><Fail on={send.failed}>적지 못했어요. 가방은 그대로 둬요</Fail><Go send={send} demo={keep(demo)} label="다 쌌어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setDone([...done, h.name]); next(); })} /></>}
        {!thumb && end && <Btn onClick={again}>처음부터 보기</Btn>}
        <Hush thumb={thumb}>{it ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

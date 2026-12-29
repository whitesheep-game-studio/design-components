import { useEffect, useRef, useState } from 'react';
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
import './fuel.css';
import './parking.css';
import './cleaning.css';

/*
 * WSDS 1.51.0 청소 업체 8종.
 * 집과 번호, 물건은 지어낸 예시다. 세제의 짝과 비율, 걸레의 색, 기다리는 시간, 높이의 끝은 업체가 정하고 앱이 넘긴다.
 * 하지 않을 일에는 하기 단추를 보이지 않고 대신 할 일을 쓴다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Call = ({ label, onCall }: { label: string; onCall: () => void }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => { e.preventDefault(); onCall(); }}>{label}</a>;
/** 아직 고르지 않은 일에만 붙는 말 */
const Warn = ({ children }: { children: string }) => <span className="cr-warn">{children}</span>;
const Checks = ({ label, all, on, bad, onFlip }: { label: string; all: string[]; on: string[]; bad?: boolean; onFlip: (t: string) => void }) => <div role="group" aria-label={label}>{all.map((t) => <Check key={t} on={on.includes(t)} onFlip={() => onFlip(t)} title={t} note={bad && !on.includes(t) ? <Warn>하고 나서 눌러 주세요</Warn> : undefined} />)}</div>;

/* ── 세제 함께 써도 되는지 ── */

export type Soap = { name: string; /** 성분의 갈래. 모르면 비워 둔다. */ kind?: string };
export type Never = { pair: [string, string]; why: string; instead: string };
const SOAPS: Soap[] = [{ name: '락스', kind: '염소' }, { name: '변기 세제', kind: '산' }, { name: '구연산', kind: '산' }, { name: '과탄산소다', kind: '산소' }, { name: '주방 세제', kind: '중성' }, { name: '이름 없는 통' }];
const NEVER: Never[] = [
  { pair: ['염소', '산'], why: '몸에 나쁜 기체가 나와요', instead: '오늘은 하나만 쓰고 물로 여러 번 헹궈요' },
  { pair: ['염소', '산소'], why: '몸에 나쁜 기체가 나올 수 있어요', instead: '둘 가운데 하나만 써요' },
];
const FRESH: [string, string][] = [['염소', '중성'], ['산', '중성'], ['산소', '중성']];

/** 괜찮다고 적힌 짝만 이어 쓴다. 표에 없으면 모른다고 쓴다. */
export function MixCheck({ thumb = false, soaps = SOAPS, never = NEVER, fine = FRESH }: P & { soaps?: Soap[]; never?: Never[]; fine?: [string, string][] } = {}) {
  const [was, setWas] = useState('');
  const [next, setNext] = useState('');
  const [step, setStep] = useState<'pick' | 'done' | 'smell' | 'aired'>('pick');
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setWas(s === 'normal' ? '' : soaps[0].name); setNext(s === 'never' ? soaps[1].name : s === 'unknown' ? soaps[5].name : ['ok', 'done', 'failed'].includes(s) ? soaps[4].name : ''); setStep((['done', 'smell', 'aired'].includes(s) ? s : 'pick') as typeof step); setCalled(false); send.reset(); });
  const send = useSend(demo, title);
  const a = soaps.find((x) => x.name === was), b = soaps.find((x) => x.name === next);
  const hit = (p: [string, string]) => !!a?.kind && !!b?.kind && ((p[0] === a.kind && p[1] === b.kind) || (p[1] === a.kind && p[0] === b.kind));
  const no = never.find((n) => hit(n.pair)), ok = !!a && !!b && !no && (a.name === b.name || fine.some(hit)), both = !!a && !!b;
  const say = step === 'smell' ? (called ? '구조대를 기다려요' : '모두 밖으로 나가요') : step === 'aired' ? '밖에서 기다려요' : step === 'done' ? '적어 뒀어요' : !both ? '이어서 써도 되는지 봐요' : no ? '함께 쓰지 않아요' : ok ? '헹군 뒤에 쓸 수 있어요' : '괜찮은지 몰라요';
  const sub = step === 'smell' ? '세제는 그대로 두고 나와요' : step === 'aired' ? '냄새가 빠지고 몸이 괜찮을 때 들어가요' : step === 'done' ? `${was} 다음에 ${next}` : !both ? '방금 쓴 것과 이어서 쓸 것을 골라 주세요' : no ? no.why : ok ? '한 통에 섞지는 않아요' : '통의 글을 보거나 업체에 물어봐요';
  const pick = (f: (v: string) => void) => (v: string) => { f(v); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setWas(''); setNext(''); setStep('pick'); setCalled(false); send.reset(); see(title); };
  const out = step === 'smell' || step === 'aired';
  const Bottle = ({ x, soap }: { x: number; soap?: Soap }) => <g transform={`translate(${x} 0)`}><path className={soap ? 'body' : 'body none'} d="M40 58H80V74Q112 84 112 112V186H8V112Q8 84 40 74Z" /><rect className="lid" x="44" y="36" width="32" height="22" rx="5" /><rect className="label" x="8" y="116" width="104" height="42" /><text x="60" y="143" textAnchor="middle">{soap?.kind ? soap.name.split(' ')[0] : '?'}</text></g>;
  return (
    <States demo={demo} thumb={thumb} more={{ never: '함께 안 씀', ok: '이어 쓸 수 있음', unknown: '모름', done: '적음', smell: '냄새가 남', aired: '밖에 나옴' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="월요일 오전 집" title={say} sub={sub} />
        <Off demo={demo} text="받아 둔 표로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        {!out && <svg className="gy-pic cl-mix" viewBox="0 0 420 200" role="img" aria-label={`${was || '방금 쓴 것'}, ${next || '이어서 쓸 것'}. ${both ? say : '아직 고르지 않았어요'}`}>
          <Bottle x={30} soap={a} /><Bottle x={270} soap={b} />
          {no ? <path className="stop" d="M210 24V190M176 78L244 146M244 78L176 146" /> : ok ? <g className="rinse"><path d="M210 72Q236 108 236 126A26 26 0 0 1 184 126Q184 108 210 72Z" /><text x="210" y="182" textAnchor="middle">헹구기</text></g> : both ? <text className="ask" x="210" y="134" textAnchor="middle">?</text> : <path className="gap" d="M210 40V186" />}
        </svg>}
        {step === 'pick' && !thumb && <div className="fw-asks">
          <Chips legend="방금 쓴 것" all={soaps.map((s) => s.name)} on={[was]} onPick={pick(setWas)} />
          <Chips legend="이어서 쓸 것" all={soaps.map((s) => s.name)} on={[next]} onPick={pick(setNext)} />
        </div>}
        {step === 'pick' && no && <Line icon="info">{no.instead}</Line>}
        {step === 'pick' && !thumb && <>{send.failed && ok && <Line icon="error" warn>적지 못했어요. 고른 것은 그대로 있어요</Line>}<div className="gy-two">{ok && <Go send={send} demo={keep(demo)} label="헹구고 써요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('done'); send.reset(); })} />}<button className="wc-btn is-danger" onClick={() => { setStep('smell'); see(title); }}>냄새가 나요</button></div></>}
        {out && <><ul className="fu-no" aria-label="지금 할 일"><li>집에 있던 분과 동물도 함께 나와요</li><li>물이나 다른 세제를 부어 없애려고 하지 않아요</li><li>나가는 길에 있는 창문만 열어요</li></ul>{!thumb && <><Call label={called ? '119에 다시 전화하기' : '숨이 차거나 눈이 아파요. 119'} onCall={() => { setCalled(true); see(title); }} />{step === 'smell' ? <button className="wc-btn is-outline tw-start" onClick={() => { setCalled(false); setStep('aired'); see(title); }}>모두 나왔어요</button> : <button className="wc-btn is-outline tw-start" onClick={again}>냄새가 다 빠졌어요</button>}</>}</>}
        {step === 'done' && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다른 세제 보기</button>}
        <Hush thumb={thumb}>{step === 'pick' && both ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 세제 묽히기 ── */

export type Use = { place: string; soap: string; /** 세제 1에 물이 몇인지. 모르면 비워 둔다. */ water?: number };
const USES: Use[] = [{ place: '화장실', soap: '락스', water: 49 }, { place: '손잡이', soap: '락스', water: 99 }, { place: '마루', soap: '바닥 세제', water: 199 }, { place: '창틀', soap: '새로 온 세제' }];
const READY = ['장갑을 꼈어요', '창문을 열었어요', '찬물을 받았어요'];
const ml = (n: number) => `${n.toLocaleString('ko-KR')}mL`;

/** 물을 먼저, 세제를 나중에. 비율을 모르면 셈하지 않는다. */
export function DilutePour({ thumb = false, uses = USES, sizes = [1, 2, 5], ready = READY, until = '오늘 18시' }: P & { uses?: Use[]; /** L */ sizes?: number[]; ready?: string[]; until?: string } = {}) {
  const [place, setPlace] = useState(uses[0].place);
  const [size, setSize] = useState(sizes[0]);
  const [seen, setSeen] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'pour' | 'made' | 'old'>('pour');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setPlace(uses[s === 'none' ? uses.length - 1 : 0].place); setSize(sizes[s === 'big' ? sizes.length - 1 : 0]); setSeen(['ready', 'failed', 'made', 'old'].includes(s) ? ready : []); setBad(false); setStep((['made', 'old'].includes(s) ? s : 'pour') as typeof step); send.reset(); });
  const send = useSend(demo, title);
  const use = uses.find((u) => u.place === place) ?? uses[0], total = size * 1000;
  const soap = use.water ? Math.round(total / (use.water + 1)) : 0, water = total - soap, left = ready.filter((x) => !seen.includes(x)).length;
  const say = step === 'made' ? '이름표를 붙여 주세요' : step === 'old' ? '이제 쓰지 않아요' : use.water ? `물 ${ml(water)}, 세제 ${ml(soap)}` : '비율을 몰라요';
  const sub = step === 'made' ? '통에 이대로 써요' : step === 'old' ? `${until}까지 쓰는 물이었어요` : use.water ? `${use.soap} 1에 물 ${use.water}` : '통에 붙은 글을 보거나 업체에 물어봐요';
  const go = () => { if (left) { setBad(true); return; } send.go(() => { setStep('made'); send.reset(); }); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setSeen([]); setBad(false); setStep('pour'); send.reset(); see(title); };
  const top = 40, h = 130, lv = use.water ? (size / Math.max(...sizes)) * h : 0;
  return (
    <States demo={demo} thumb={thumb} more={{ big: '많이 만듦', none: '비율 모름', ready: '다 봄', made: '다 탐', old: '때가 지남' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${place}에 쓸 물`} title={say} sub={sub} />
        <Off demo={demo} text="양은 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        {step === 'pour' && <svg className="gy-pic cl-pour" viewBox="0 0 420 200" role="img" aria-label={use.water ? `통에 물 ${ml(water)}, 그다음 세제 ${ml(soap)}` : '양을 정하지 않았어요'}>
          <path className="water" d={`M${70 + (1 - lv / h) * 14} ${top + h - lv}H${250 - (1 - lv / h) * 14}L236 ${top + h}H84Z`} /><path className="pail" d={`M66 ${top - 10}L84 ${top + h}H236L254 ${top - 10}`} />
          {sizes.map((s) => { const y = top + h - (s / Math.max(...sizes)) * h; return <g key={s}><path className="tick" d={`M${236 - 16} ${y}H${246}`} /><text className={s === size ? undefined : 'dim'} x="262" y={y + 6}>{s}L</text></g>; })}
          <g transform="translate(330 60)"><path className="cup" d="M0 0L6 90H54L60 0" /><path className={use.water ? 'soap' : 'soap none'} d="M3.4 50L6 90H54L56.6 50Z" /><text x="30" y="116" textAnchor="middle">{use.water ? ml(soap) : '?'}</text></g>
        </svg>}
        {step === 'pour' && !thumb && <div className="fw-asks"><Chips legend="닦을 곳" all={uses.map((u) => u.place)} on={[place]} onPick={(v) => { setPlace(v); setBad(false); send.reset(); }} /><Chips legend="만들 양" all={sizes.map((s) => `${s}L`)} on={[`${size}L`]} onPick={(v) => { setSize(parseInt(v, 10)); send.reset(); }} /></div>}
        {step === 'pour' && !!use.water && <ol className="fu-steps cl-steps"><li>물 {ml(water)}를 먼저 부어요</li><li>세제 {ml(soap)}를 나중에 부어요</li></ol>}
        {step === 'pour' && !!use.water && !thumb && <><Checks label="붓기 전에" all={ready} on={seen} bad={bad} onFlip={(t) => { setSeen(flip(seen, t)); setBad(false); }} />{send.failed && <Line icon="error" warn>적지 못했어요. 탄 물은 써도 돼요</Line>}<Go send={send} demo={keep(demo)} label="다 탔어요" busy="적는 중" again="다시 적기" onGo={go} /></>}
        {step !== 'pour' && <div className="cl-tag" data-old={step === 'old' ? '' : undefined}><Kv rows={[['이름', `${use.soap} 묽힌 물`], ['쓸 곳', place], ['탄 때', '오늘 10시 20분'], ['버릴 때', until]]} /></div>}
        {step === 'old' && <Line icon="info">물을 틀어 두고 하수구에 천천히 버려요. 다른 세제와 함께 버리지 않아요.</Line>}
        {step !== 'pour' && !thumb && <button className={`wc-btn ${step === 'old' ? 'is-filled' : 'is-outline'} tw-start`} onClick={again}>{step === 'old' ? '버렸어요. 새로 타기' : '하나 더 타기'}</button>}
        <p className="wc-muted">마실 것을 담던 병에는 담지 않아요.</p>
        <Hush thumb={thumb}>{step === 'pour' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 걸레 나누기 ── */

export type Cloth = { name: string; /** 색을 못 봐도 알 수 있는 무늬 */ mark: '빗금' | '점' | '줄' | '바둑'; /** 실물의 색 */ tint: string; place: string; clean: number };
const CLOTHS: Cloth[] = [{ name: '빨강', mark: '빗금', tint: '#c8493f', place: '변기', clean: 3 }, { name: '노랑', mark: '점', tint: '#d9a520', place: '세면대', clean: 4 }, { name: '초록', mark: '바둑', tint: '#3f8a57', place: '부엌', clean: 5 }, { name: '파랑', mark: '줄', tint: '#3d6fb5', place: '방과 거실', clean: 6 }];
const full = (c: Cloth) => `${c.name} ${c.mark}`;
const Rag = ({ c, pale }: { c: Cloth; pale?: boolean }) => (
  <svg className="cl-rag" viewBox="0 0 100 80" aria-hidden="true" data-pale={pale ? '' : undefined}>
    <path className="face" style={{ fill: c.tint }} d="M8 10Q50 2 92 10Q98 40 92 70Q50 78 8 70Q2 40 8 10Z" />
    {c.mark === '빗금' ? <path className="ink" d="M20 66L52 10M44 72L78 10M68 70L90 32" /> : c.mark === '줄' ? <path className="ink" d="M12 26H88M12 42H88M12 58H88" /> : c.mark === '바둑' ? <path className="ink" d="M12 30H88M12 52H88M34 10V70M66 10V70" /> : <g className="dots">{[[26, 26], [50, 22], [74, 26], [26, 54], [50, 50], [74, 54]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6" />)}</g>}
  </svg>
);

/** 닦을 곳에 맞는 걸레를 들었을 때만 닦기를 보인다. */
export function ClothSort({ thumb = false, cloths = CLOTHS }: P & { cloths?: Cloth[] } = {}) {
  const [place, setPlace] = useState(cloths[2].place);
  const [held, setHeld] = useState('');
  const [step, setStep] = useState<'pick' | 'wipe' | 'used' | 'bag'>('pick');
  const [gone, setGone] = useState<Record<string, number>>({});
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setPlace(cloths[2].place); setHeld(s === 'differs' ? cloths[0].name : ['match', 'wipe', 'used', 'done', 'failed'].includes(s) ? cloths[2].name : ''); setStep(s === 'wipe' ? 'wipe' : s === 'used' || s === 'failed' ? 'used' : s === 'done' ? 'bag' : 'pick'); setGone(s === 'none' ? { [cloths[2].name]: cloths[2].clean } : s === 'done' ? { [cloths[2].name]: 1 } : {}); send.reset(); });
  const send = useSend(demo, title);
  const need = cloths.find((c) => c.place === place) ?? cloths[0], mine = cloths.find((c) => c.name === held);
  const rest = (c: Cloth) => c.clean - (gone[c.name] ?? 0), out = rest(need) <= 0, same = mine === need;
  const say = step === 'bag' ? '빨 통에 넣었어요' : step === 'used' ? '빨 통에 넣어 주세요' : step === 'wipe' ? `${place} 닦는 중` : out ? '깨끗한 걸레가 없어요' : !mine ? `${full(need)} 걸레를 써요` : same ? '맞는 걸레예요' : `이 걸레는 ${mine.place}에 써요`;
  const sub = step === 'bag' ? `깨끗한 ${need.name} 걸레 ${rest(need)}장이 남았어요` : step === 'used' ? '다른 곳에 이어 쓰지 않아요' : step === 'wipe' ? '다 닦으면 눌러 주세요' : out ? '쓴 걸레를 다시 쓰지 않아요. 업체에 알려 주세요' : !mine || same ? `${place}에 쓰는 걸레예요` : `${place}에는 ${full(need)} 걸레를 써요`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setHeld(''); setStep('pick'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ match: '맞음', differs: '다름', wipe: '닦는 중', used: '다 씀', done: '빨 통에 넣음', none: '남은 것 없음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`닦을 곳: ${place}`} title={say} sub={sub} />
        <Off demo={demo} text="걸레 표는 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        {step === 'pick' && !thumb && <Chips legend="닦을 곳" all={cloths.map((c) => c.place)} on={[place]} onPick={(v) => { setPlace(v); send.reset(); }} />}
        {step === 'pick' ? <fieldset className="cl-rags"><legend>손에 든 걸레</legend>{cloths.map((c) => <button key={c.name} type="button" tabIndex={thumb ? -1 : undefined} aria-pressed={held === c.name} data-is={held === c.name ? (same ? 'on' : 'off') : c === need ? 'need' : undefined} onClick={thumb ? undefined : () => { setHeld(held === c.name ? '' : c.name); send.reset(); }}><Rag c={c} pale={rest(c) <= 0} /><b>{full(c)}</b><small>{c.place}</small><small>깨끗한 것 {rest(c)}장</small></button>)}</fieldset>
          : <div className="cl-one"><Rag c={need} pale={step === 'bag'} /><b>{full(need)}</b></div>}
        {!thumb && <>
          {step === 'pick' && same && !out && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('wipe'); see(title); }}>닦기 시작</button>}
          {step === 'wipe' && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('used'); see(title); }}>다 닦았어요</button>}
          {step === 'used' && <>{send.failed && <Line icon="error" warn>적지 못했어요. 걸레는 빨 통에 넣어 주세요</Line>}<Go send={send} demo={keep(demo)} label="빨 통에 넣었어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setGone({ ...gone, [need.name]: (gone[need.name] ?? 0) + 1 }); setStep('bag'); send.reset(); })} /></>}
          {step === 'bag' && <button className="wc-btn is-outline tw-start" onClick={again}>다음 닦을 곳</button>}
        </>}
        <Hush thumb={thumb}>{step === 'pick' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 안 보이는 곳 먼저 닦기 ── */

export type Ban = { surface: string; soap: string; why: string; instead: string };
const SURFACES = ['대리석', '원목', '스테인리스', '잘 모르겠어요'];
const WIPES = ['식초 든 세제', '연마 가루', '중성 세제'];
const BANS: Ban[] = [
  { surface: '대리석', soap: '식초 든 세제', why: '산이 돌을 녹여 윤이 사라져요', instead: '중성 세제' },
  { surface: '대리석', soap: '연마 가루', why: '갈린 자국이 남아요', instead: '중성 세제' },
  { surface: '원목', soap: '연마 가루', why: '칠이 벗겨져요', instead: '중성 세제' },
  { surface: '스테인리스', soap: '연마 가루', why: '긁힌 자국이 남아요', instead: '중성 세제' },
];
const LOOKS = ['그대로예요', '변했어요', '잘 모르겠어요'];

/** 안 보이는 곳에 바르고 기다린 뒤, 사람이 보고 고른다. 화면은 색을 재지 않는다. */
export function SurfaceTest({ thumb = false, surfaces = SURFACES, soaps = WIPES, bans = BANS, spot = '싱크대 뒤쪽 모서리', wait = 60 }: P & { surfaces?: string[]; soaps?: string[]; bans?: Ban[]; spot?: string; /** 기다리는 초 */ wait?: number } = {}) {
  const [face, setFace] = useState('');
  const [soap, setSoap] = useState('');
  const [step, setStep] = useState<'pick' | 'wait' | 'look' | 'wide' | 'told'>('pick');
  const [left, setLeft] = useState(wait);
  const [look, setLook] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setFace(s === 'normal' ? '' : s === 'unknown' ? surfaces[surfaces.length - 1] : surfaces[0]); setSoap(s === 'normal' ? '' : s === 'never' ? soaps[0] : soaps[soaps.length - 1]); setStep(s === 'wait' ? 'wait' : ['look', 'same', 'changed', 'unsure', 'failed'].includes(s) ? 'look' : s === 'wide' ? 'wide' : 'pick'); setLeft(s === 'wait' ? Math.round(wait * 0.7) : wait); setLook(['same', 'wide'].includes(s) ? LOOKS[0] : ['changed', 'failed'].includes(s) ? LOOKS[1] : s === 'unsure' ? LOOKS[2] : ''); send.reset(); });
  const send = useSend(demo, title);
  useEffect(() => { if (thumb || step !== 'wait') return; const t = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000); return () => clearInterval(t); }, [thumb, step]);
  useEffect(() => { if (step === 'wait' && left === 0) { setStep('look'); see(title); } }, [step, left]);
  const ban = bans.find((b) => b.surface === face && b.soap === soap), dunno = face === surfaces[surfaces.length - 1], both = !!face && !!soap, changed = look === LOOKS[1], sure = look === LOOKS[0];
  const say = step === 'wait' ? `${left}초 기다려요` : step === 'wide' ? '넓혀 닦아도 돼요' : step === 'told' ? '집주인께 알렸어요' : step === 'look' ? (sure ? '자국이 없어요' : changed ? '여기서 멈춰요' : look ? '넓히지 않아요' : '마른 뒤에 봐 주세요') : !both ? '무엇을 무엇으로 닦나요' : dunno ? '재질을 먼저 여쭤봐요' : ban ? '이 세제는 쓰지 않아요' : '안 보이는 곳에 먼저 발라요';
  const sub = step === 'wait' ? '문지르지 않고 그대로 둬요' : step === 'wide' ? `${face}에 ${soap}` : step === 'told' ? '답이 올 때까지 이곳은 닦지 않아요' : step === 'look' ? (sure ? '마른 뒤에 봐도 그대로예요' : changed ? '물로 닦고 말린 다음 알려요' : look ? '더 말린 뒤에 다시 봐요' : '전과 뒤를 견주어 골라 주세요') : !both ? '재질과 세제를 골라 주세요' : dunno ? '모르는 곳에는 바르지 않아요' : ban ? ban.why : `${spot}에 손톱만큼`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setFace(''); setSoap(''); setStep('pick'); setLook(''); setLeft(wait); send.reset(); see(title); };
  const Slab = ({ x, label, spotted, dull }: { x: number; label: string; spotted?: boolean; dull?: boolean }) => <g transform={`translate(${x} 0)`}><rect className="slab" x="0" y="10" width="180" height="120" rx="8" /><path className="vein" d="M10 40Q50 20 80 52T170 40M8 100Q60 76 96 104T172 92M60 12Q70 60 48 128" />{spotted && <circle className={dull ? 'spot dull' : 'spot'} cx="140" cy="94" r="24" />}<text x="90" y="158" textAnchor="middle">{label}</text></g>;
  const pair = step === 'look' || step === 'wide';
  return (
    <States demo={demo} thumb={thumb} more={{ never: '쓰면 안 됨', unknown: '재질 모름', ready: '발라 보기 전', wait: '기다리는 중', look: '보는 중', same: '그대로', changed: '변함', unsure: '잘 모름', wide: '넓혀 닦음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={both ? `${face}, ${soap}` : '닦기 전에'} title={say} sub={sub} />
        <Off demo={demo} text="발라 보기는 그대로 할 수 있어요. 알리기는 전화로 해 주세요." />
        <svg className="gy-pic cl-slab" viewBox="0 0 420 170" role="img" aria-label={pair ? `전과 뒤. ${look || '아직 고르지 않았어요'}` : `${spot}${step === 'wait' ? '에 발랐어요' : ''}`}>
          {pair ? <><Slab x={10} label="전" /><Slab x={230} label="뒤" spotted dull={changed} /></> : <Slab x={120} label={dunno ? '재질 모름' : spot} spotted={step === 'wait' || (both && !ban && !dunno)} />}
        </svg>
        {step === 'pick' && !thumb && <div className="fw-asks"><Chips legend="재질" all={surfaces} on={[face]} onPick={setFace} /><Chips legend="세제" all={soaps} on={[soap]} onPick={setSoap} /></div>}
        {step === 'pick' && ban && !dunno && <Line icon="info">{josa(ban.instead, '을/를')} 물에 묽혀 부드러운 천으로 닦아요.</Line>}
        {step === 'pick' && ban && !dunno && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => setSoap(ban.instead)}>{josa(ban.instead, '으로/로')} 바꾸기</button>}
        {step === 'pick' && both && !ban && !dunno && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setLeft(wait); setStep('wait'); see(title); }}>발라 봤어요</button>}
        {step === 'wait' && <div className="cl-bar" role="progressbar" aria-label="기다리는 시간" aria-valuemin={0} aria-valuemax={wait} aria-valuenow={wait - left}><i style={{ width: `${((wait - left) / wait) * 100}%` }} /></div>}
        {step === 'look' && !thumb && <Chips legend="마른 뒤에 보니" all={LOOKS} on={[look]} onPick={(v) => { setLook(v); send.reset(); }} />}
        {step === 'look' && !thumb && sure && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('wide'); see(title); }}>넓혀 닦기</button>}
        {step === 'look' && !thumb && changed && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 전화로 알려 주세요</Line>}<Go send={send} demo={demo} label="집주인께 알리기" busy="보내는 중" again="다시 알리기" onGo={() => send.go(() => { setStep('told'); send.reset(); })} /></>}
        {step === 'look' && !thumb && look === LOOKS[2] && <button className="wc-btn is-outline tw-start" onClick={() => { setLook(''); setLeft(wait); setStep('wait'); see(title); }}>더 말리고 다시 보기</button>}
        {(step === 'wide' || step === 'told') && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다른 곳 보기</button>}
        <Hush thumb={thumb}>{step === 'pick' && both ? `${say}. ${sub}` : step === 'look' && look ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 바닥 닦는 차례 ── */

export type Room = { name: string; /** 420×250 그림에서의 자리 */ x: number; y: number; w: number; h: number };
/** 문에서 먼 방부터 */
const ROOMS: Room[] = [{ name: '안방', x: 10, y: 10, w: 150, h: 110 }, { name: '작은방', x: 160, y: 10, w: 110, h: 110 }, { name: '부엌', x: 270, y: 10, w: 140, h: 110 }, { name: '거실', x: 10, y: 120, w: 260, h: 120 }, { name: '현관', x: 270, y: 120, w: 140, h: 120 }];

/** 안쪽부터 문 쪽으로. 말랐는지는 시간이 아니라 사람이 정한다. */
export function FloorOrder({ thumb = false, rooms = ROOMS }: P & { rooms?: Room[] } = {}) {
  const [wet, setWet] = useState<string[]>([]);
  const [dry, setDry] = useState<string[]>([]);
  const [pick, setPick] = useState('');
  const [pass, setPass] = useState(false);
  const [away, setAway] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const names = rooms.map((r) => r.name);
  const demo = useDemoState((s) => { setWet(['some', 'pass'].includes(s) ? names.slice(1, 3) : s === 'wrong' ? names.slice(0, 1) : s === 'last' ? names.slice(3) : []); setDry(['some', 'pass'].includes(s) ? names.slice(0, 1) : s === 'last' ? names.slice(0, 3) : ['dry', 'done', 'failed'].includes(s) ? names : []); setPick(s === 'wrong' ? names[3] : ''); setPass(s === 'pass'); setAway(s === 'done'); send.reset(); });
  const send = useSend(demo, title);
  const left = names.filter((n) => !wet.includes(n) && !dry.includes(n)), now = left.includes(pick) ? pick : left[0], skip = now && now !== left[0] ? left.slice(0, left.indexOf(now)) : [];
  const say = away ? '표지도 치웠어요' : pass ? '마를 때까지 기다려 주세요' : now ? (skip.length ? `${skip[0]}부터 닦아요` : `${josa(now, '을/를')} 닦아요`) : wet.length ? '마르기를 기다려요' : '다 말랐어요';
  const sub = away ? '바닥 청소가 끝났어요' : pass ? `젖은 곳: ${wet.join(', ') || '없어요'}` : now ? (skip.length ? `${josa(now, '을/를')} 먼저 닦으면 나올 때 젖은 바닥을 밟아요` : '안쪽 구석에서 문 쪽으로 물러나며') : wet.length ? `아직 젖은 곳 ${wet.length}군데` : '젖은 바닥 표지를 치워 주세요';
  const again = () => { if (demo.state !== 'normal') demo.back(); setWet([]); setDry([]); setPick(''); setPass(false); setAway(false); send.reset(); see(title); };
  const is = (n: string) => (dry.includes(n) ? 'dry' : wet.includes(n) ? 'wet' : n === now && !pass ? 'now' : 'left');
  const word = (n: string) => ({ dry: '말랐어요', wet: '젖었어요', now: '지금', left: '아직' })[is(n)];
  return (
    <States demo={demo} thumb={thumb} more={{ some: '젖은 방이 있음', wrong: '차례가 바뀜', pass: '누가 지나감', last: '문 쪽만 젖음', dry: '다 마름', done: '표지 치움' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="바닥 닦는 차례" title={say} sub={sub} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic cl-plan" viewBox="0 0 420 256" role="img" aria-label={rooms.map((r, i) => `${i + 1}번 ${r.name} ${word(r.name)}`).join(', ')}>
          {rooms.map((r, i) => <g key={r.name} data-is={is(r.name)}><rect x={r.x} y={r.y} width={r.w} height={r.h} />{is(r.name) === 'wet' && <path className="wave" d={[0.72, 0.86].map((f) => `M${r.x + 14} ${r.y + r.h * f}${Array.from({ length: Math.floor((r.w - 28) / 24) }, () => 'q6 -8 12 0t12 0').join('')}`).join('')} />}<text x={r.x + 14} y={r.y + 32}>{i + 1} {r.name}</text><text className="word" x={r.x + 14} y={r.y + 58}>{word(r.name)}</text></g>)}
          <path className="door" d="M316 240H374" />
        </svg>
        {!thumb && !away && !pass && <>
          {now && left.length > 1 && <Chips legend="닦을 방" all={left} on={[now]} onPick={setPick} />}
          {now && <button className="wc-btn is-filled tw-start" onClick={() => { setWet([...wet, now]); setPick(''); see(title); }}>{now} 닦았어요</button>}
          {wet.length > 0 && <div role="group" aria-label="젖은 방">{wet.map((n) => <p key={n} className="wc-row cl-wet"><span className="ai-grow"><b>{n}</b> 젖었어요</span><button className="wc-btn is-outline" aria-label={`${n} 다 말랐어요`} onClick={() => { setWet(wet.filter((x) => x !== n)); setDry([...dry, n]); see(title); }}>다 말랐어요</button></p>)}</div>}
          {wet.length > 0 && <button className="wc-btn is-outline tw-start" onClick={() => { setPass(true); see(title); }}>누가 지나가야 해요</button>}
          {!now && !wet.length && <>{send.failed && <Line icon="error" warn>적지 못했어요. 표지는 치워도 돼요</Line>}<Go send={send} demo={keep(demo)} label="표지를 치웠어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setAway(true); send.reset(); })} /></>}
        </>}
        {pass && <><p>물기가 조금만 남아도 미끄러워요. 급하면 마른 걸레로 지나갈 길을 닦고 손을 잡아 드려요.</p>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setPass(false); see(title); }}>돌아가기</button>}</>}
        {away && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다시 하기</button>}
        <Hush thumb={thumb}>{skip.length ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 현관 번호 받기 ── */

const LEAVE = ['창문을 닫았어요', '불과 물을 껐어요', '문을 당겨 보니 잠겼어요'];

/** 맡은 시간에 누를 때만 보이고, 잠깐 뒤에 저절로 가린다. 끝나면 지운다. */
export function EntryCode({ thumb = false, home = '월요일 오전 집', code = '4821*', from = '9시 50분', until = '13시', shows = 10, leave = LEAVE }: P & { home?: string; code?: string; from?: string; until?: string; /** 보이는 초 */ shows?: number; leave?: string[] } = {}) {
  const [step, setStep] = useState<'early' | 'ready' | 'wrong' | 'in' | 'out' | 'gone'>('ready');
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep(({ early: 'early', wrong: 'wrong', in: 'in', out: 'out', failed: 'out', gone: 'gone' } as Record<string, typeof step>)[s] ?? 'ready'); setOpen(s === 'shown'); setSeen(s === 'failed' ? leave : []); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  useEffect(() => { if (thumb || !open) return; const t = setTimeout(() => setOpen(false), shows * 1000); return () => clearTimeout(t); }, [thumb, open, shows]);
  const left = leave.filter((x) => !seen.includes(x)).length;
  const say = step === 'early' ? `${from}부터 볼 수 있어요` : step === 'wrong' ? '집주인께 전화해요' : step === 'in' ? '들어와 있어요' : step === 'out' ? '나가기 전에 봐요' : step === 'gone' ? '번호를 지웠어요' : open ? '문을 열고 바로 가려요' : '번호를 가려 뒀어요';
  const sub = step === 'early' ? '맡은 날과 시간에만 보여요' : step === 'wrong' ? '여러 번 눌러 보지 않아요' : step === 'in' ? `${until}까지 맡은 집이에요` : step === 'out' ? '다 보면 이 화면에서 번호가 지워져요' : step === 'gone' ? '집주인께 번호를 바꾸시라고 알렸어요' : open ? `${shows}초 뒤에 저절로 가려요` : '문 앞에서 눌러 봐요';
  const go = () => { if (left) { setBad(true); return; } send.go(() => { setStep('gone'); send.reset(); }); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('ready'); setOpen(false); setSeen([]); setBad(false); send.reset(); see(title); };
  const box = step === 'ready' || step === 'early';
  return (
    <States demo={demo} thumb={thumb} more={{ early: '아직 이름', shown: '번호 보임', wrong: '안 열림', in: '들어감', out: '나가기 전', gone: '지움' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={home} title={say} sub={sub} />
        <Off demo={demo} text={step === 'out' ? '번호는 이어진 뒤에 지워요. 잠긴 것은 지금 봐 주세요.' : '오늘 번호는 받아 뒀어요. 새 번호는 이어진 뒤에 와요.'} />
        {box && <output className="cl-code" aria-label={open ? `번호 ${[...code].map((c) => (c === '*' ? '별표' : c)).join(' ')}` : '번호를 가렸어요'} data-open={open ? '' : undefined}>{[...code].map((c, i) => <b key={i} aria-hidden="true">{open ? c : '•'}</b>)}</output>}
        {!thumb && <>
          {step === 'ready' && <><button className={`wc-btn ${open ? 'is-outline' : 'is-filled'} tw-start`} onClick={() => setOpen(!open)}>{open ? '번호 가리기' : '번호 보기'}</button><div className="gy-two"><button className={`wc-btn ${open ? 'is-filled' : 'is-outline'}`} onClick={() => { setOpen(false); setStep('in'); see(title); }}>들어갔어요</button><button className="wc-btn is-outline" onClick={() => { setOpen(false); setStep('wrong'); see(title); }}>안 열려요</button></div></>}
          {step === 'wrong' && <div className="gy-two"><a className="wc-btn is-filled" href="tel:0000" onClick={(e) => e.preventDefault()}>집주인께 전화하기</a><button className="wc-btn is-outline" onClick={() => { setStep('ready'); see(title); }}>다시 보기</button></div>}
          {step === 'in' && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('out'); see(title); }}>나갈게요</button>}
          {step === 'out' && <><Checks label="나가기 전에" all={leave} on={seen} bad={bad} onFlip={(t) => { setSeen(flip(seen, t)); setBad(false); }} />{send.failed && <Line icon="error" warn>지우지 못했어요. 이어지면 저절로 지워요</Line>}<Go send={send} demo={demo} label="나왔어요. 번호 지우기" busy="지우는 중" again="다시 지우기" onGo={go} /></>}
          {step === 'gone' && <><Kv rows={[['지운 때', '오늘 12시 50분'], ['남은 번호', '없어요']]} /><button className="wc-btn is-outline tw-start" onClick={again}>처음으로</button></>}
        </>}
        {box && <p className="wc-muted">종이나 메모에 적어 두지 않아요.</p>}
        <Hush thumb={thumb}>{step === 'ready' ? (open ? '번호가 보여요' : '번호를 가렸어요') : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 깨뜨린 것 알리기 ── */

const HOW = ['깨졌어요', '긁혔어요', '안 켜져요', '원래 그랬는지 몰라요'];
const DO: Record<string, string[]> = { '깨졌어요': ['조각을 빗자루로 모아 뒀어요', '물건만 나오게 사진을 찍었어요'], '안 켜져요': ['전기 코드를 뽑았어요', '물건만 나오게 사진을 찍었어요'] };

/** 숨기거나 버리지 않고 바로 알린다. 누가 잘못했는지와 값은 쓰지 않는다. */
export function BrokenItem({ thumb = false, item = '거실 꽃병', at = '10시 40분' }: P & { item?: string; at?: string } = {}) {
  const [hurt, setHurt] = useState('');
  const [how, setHow] = useState('');
  const [seen, setSeen] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'ask' | 'sent' | 'back'>('ask');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setHurt(s === 'hurt' ? '있어요' : s === 'normal' ? '' : '없어요'); setHow(['normal', 'hurt'].includes(s) ? '' : s === 'dunno' ? HOW[3] : HOW[0]); setSeen(['ready', 'failed', 'sent', 'back'].includes(s) ? DO[HOW[0]] : s === 'dunno' ? ['물건만 나오게 사진을 찍었어요'] : []); setBad(false); setStep((['sent', 'back'].includes(s) ? s : 'ask') as typeof step); send.reset(); });
  const send = useSend(demo, title);
  const dunno = how === HOW[3], todo = how ? DO[how] ?? ['물건만 나오게 사진을 찍었어요'] : [], left = todo.filter((x) => !seen.includes(x)).length;
  const say = step === 'sent' ? '알렸어요' : step === 'back' ? '답이 왔어요' : hurt === '있어요' ? '다친 곳부터 봐요' : !hurt ? '다친 사람이 있나요' : !how ? '어떻게 됐나요' : left ? '치우기 전에 남겨 둬요' : '이렇게 알릴게요';
  const sub = step === 'sent' ? '답이 올 때까지 버리거나 붙이지 않아요' : step === 'back' ? '남은 일은 업체와 집주인이 정해요' : hurt === '있어요' ? '물건은 그대로 둬도 돼요' : !hurt ? '물건은 나중에 봐도 돼요' : !how ? '본 대로만 골라 주세요' : how === HOW[0] ? '조각은 손으로 줍지 않아요' : '그대로 두고 사진을 찍어요';
  const words = dunno ? `${at}에 ${josa(item, '을/를')} 보니 금이 가 있었어요. 원래 그랬는지는 모르겠어요. 사진을 함께 보내요.` : `${at}에 청소하다가 ${josa(item, '이/가')} ${how.replace('안 켜져요', '켜지지 않아요')}. 그대로 두었고 사진을 함께 보내요.`;
  const go = () => { if (left) { setBad(true); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setHurt(''); setHow(''); setSeen([]); setBad(false); setStep('ask'); send.reset(); see(title); };
  const broke = how === HOW[0];
  return (
    <States demo={demo} thumb={thumb} more={{ hurt: '다친 사람', sharp: '조각이 있음', ready: '보낼 말', dunno: '원래 그랬는지 모름', sent: '알림', back: '답이 옴' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={item} title={say} sub={sub} />
        <Off demo={demo} text="적은 것은 그대로 있어요. 급하면 업체에 전화로 알려 주세요." />
        {hurt !== '있어요' && <svg className="gy-pic cl-vase" viewBox="0 0 420 190" role="img" aria-label={`${item}${how ? `. ${how}` : ''}`}>
          <path className="ground" d="M40 176H380" />
          {broke ? <g className="bits"><path d="M150 176L138 128Q134 108 152 96L176 118L196 100L214 132L236 108Q262 120 256 142L246 176Z" /><path d="M272 176L286 146L306 176Z" /><path d="M322 176L338 158L354 176Z" /><path d="M92 176L104 150L124 176Z" /></g> : <g className="whole"><path d="M186 26H234L228 58Q268 82 264 122Q262 152 246 176H174Q158 152 156 122Q152 82 192 58Z" />{how && <path className="crack" d={how === HOW[1] ? 'M178 100L240 118M182 116L232 130' : 'M210 60L200 88L220 108L206 138'} />}</g>}
        </svg>}
        {step === 'ask' && !thumb && <div className="fw-asks"><Chips legend="다친 사람" all={['없어요', '있어요']} on={[hurt]} onPick={setHurt} />{hurt === '없어요' && <Chips legend="본 대로" all={HOW} on={[how]} onPick={(v) => { setHow(v); setSeen([]); setBad(false); send.reset(); }} />}</div>}
        {step === 'ask' && hurt === '있어요' && !thumb && <><ul className="fu-no" aria-label="다친 곳"><li>깨끗한 천으로 누르고 업체에 바로 알려요</li><li>박힌 조각은 빼지 않아요</li></ul><Call label="피가 멎지 않아요. 119" onCall={() => see(title)} /></>}
        {step === 'ask' && hurt === '없어요' && how && !thumb && <><Checks label="보내기 전에" all={todo} on={seen} bad={bad} onFlip={(t) => { setSeen(flip(seen, t)); setBad(false); }} /><blockquote className="pk-note"><p>{words}</p></blockquote>{send.failed && <Line icon="error" warn>보내지 못했어요. 적은 말은 그대로 있어요</Line>}<Go send={send} demo={demo} label="집주인과 업체에 알리기" busy="보내는 중" again="다시 알리기" onGo={go} /></>}
        {step !== 'ask' && <Kv rows={step === 'back' ? [['알린 때', '오늘 10시 48분'], ['집주인', '알려 줘서 고마워요. 조각은 그대로 두세요'], ['업체', '저녁에 연락드릴게요']] : [['알린 때', '오늘 10시 48분'], ['받는 곳', '집주인, 업체'], ['답', '기다리는 중']]} />}
        {step === 'sent' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('back'); see(title); }}>답 보기</button>}
        {step === 'back' && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>하나 더 알리기</button>}
        <Hush thumb={thumb}>{step === 'ask' && hurt ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 높은 창 닦기 ── */

export type Pane = { name: string; /** 바닥에서 창 위까지 cm */ top: number; /** 창 아래까지 cm */ low: number };
const PANES: Pane[] = [{ name: '거실 창', top: 200, low: 90 }, { name: '부엌 위 창', top: 280, low: 210 }, { name: '계단 창', top: 420, low: 300 }];
const CLIMB = ['바닥이 고르고 단단해요', '붙잡아 줄 사람이 있어요', '안전모를 썼어요', '맨 위 두 칸은 밟지 않아요'];
const mt = (n: number) => `${(n / 100).toFixed(1)}m`;

/** 정한 높이를 넘거나 높은 층의 바깥쪽이면 하지 않는다. 혼자면 사다리를 쓰지 않는다. */
export function WindowReach({ thumb = false, panes = PANES, reach = 210, limit = 300, floor = 7, climb = CLIMB }: P & { panes?: Pane[]; /** 바닥에서 손이 닿는 높이 cm */ reach?: number; /** 업체가 정한 높이 cm */ limit?: number; /** 몇 층인지 */ floor?: number; climb?: string[] } = {}) {
  const [name, setName] = useState(panes[0].name);
  const [side, setSide] = useState('안쪽');
  const [seen, setSeen] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'plan' | 'up' | 'done' | 'told'>('plan');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(panes[['ladder', 'ready', 'up', 'done'].includes(s) ? 1 : ['never', 'told', 'failed'].includes(s) ? 2 : 0].name); setSide(s === 'outside' ? '바깥쪽' : '안쪽'); setSeen(['ready', 'up', 'done'].includes(s) ? climb : []); setBad(false); setStep((['up', 'done', 'told'].includes(s) ? s : 'plan') as typeof step); send.reset(); });
  const send = useSend(demo, title);
  const w = panes.find((x) => x.name === name) ?? panes[0], outside = side === '바깥쪽' && floor > 1, high = w.top > limit, no = outside || high, ladder = !no && w.top > reach, left = climb.filter((x) => !seen.includes(x)).length;
  const say = step === 'up' ? '올라가 있어요' : step === 'done' ? '다 닦았어요' : step === 'told' ? '집주인께 알렸어요' : outside ? '바깥쪽은 닦지 않아요' : high ? '이 창은 닦지 않아요' : ladder ? '사다리가 있어야 해요' : '바닥에 서서 닦아요';
  const sub = step === 'up' ? '옆으로 몸을 뻗지 않고 사다리를 옮겨요' : step === 'done' ? `${name} ${side}` : step === 'told' ? '전문 업체에 맡기시라고 했어요' : outside ? `${floor}층에서 몸을 내밀지 않아요` : high ? `${mt(w.top)}예요. 우리는 ${mt(limit)}까지만 해요` : ladder ? `창 위쪽이 ${mt(w.top)}예요. 손은 ${mt(reach)}까지 닿아요` : `창 위쪽이 ${mt(w.top)}라 손이 닿아요`;
  const reset = () => { setSeen([]); setBad(false); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setName(panes[0].name); setSide('안쪽'); reset(); setStep('plan'); see(title); };
  const y = (cm: number) => 246 - cm * 0.52, up = step === 'up', feet = up ? 80 : 0;
  return (
    <States demo={demo} thumb={thumb} more={{ ladder: '사다리', ready: '다 봄', up: '올라감', done: '다 닦음', never: '너무 높음', outside: '바깥쪽', told: '알림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} ${side}`} title={say} sub={sub} />
        <Off demo={demo} text="높이는 그대로 볼 수 있어요. 알리기는 전화로 해 주세요." />
        <svg className="gy-pic cl-wall" viewBox="0 0 420 260" role="img" aria-label={`창 위쪽 ${mt(w.top)}, 손이 닿는 높이 ${mt(reach)}, 정한 높이 ${mt(limit)}`}>
          <path className="ground" d="M10 246H410" />
          <path className="limit" d={`M20 ${y(limit)}H400`} /><text x="22" y={y(limit) - 8}>{mt(limit)}까지</text>
          <g className={no ? 'pane no' : 'pane'}><rect x="250" y={y(w.top)} width="120" height={(w.top - w.low) * 0.52} /><path d={`M310 ${y(w.top)}V${y(w.low)}`} />{no && <path className="x" d={`M250 ${y(w.top)}L370 ${y(w.low)}M370 ${y(w.top)}L250 ${y(w.low)}`} />}</g>
          {ladder && <path className="ladder" d={`M196 246L214 ${y(150)}L232 246M202 ${y(40)}H226M207 ${y(85)}H221`} />}
          <g className="man" transform={`translate(${ladder ? 212 : 200} ${246 - feet * 0.52})`}><circle cx="0" cy="-78" r="9" /><path d="M0 -68V-34M0 -34L-9 0M0 -34L9 0M0 -62L-14 -40" /><path className="arm" d={no ? 'M0 -62L14 -40' : `M0 -62L26 ${-(Math.min(reach, w.top) * 0.52) + 4}`} /></g>
          {!no && !ladder && <path className="reach" d={`M150 ${y(reach)}H244`} />}{!no && !ladder && <text className="dim" x="62" y={y(reach) + 6}>손 {mt(reach)}</text>}
        </svg>
        {step === 'plan' && !thumb && <div className="fw-asks"><Chips legend="창" all={panes.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); reset(); }} /><Chips legend="닦을 쪽" all={['안쪽', '바깥쪽']} on={[side]} onPick={(v) => { setSide(v); reset(); }} /></div>}
        {step === 'plan' && no && <Line icon="info">{outside ? '안쪽만 닦아요. 창밖으로 팔과 몸을 내밀지 않아요.' : '의자나 창틀에 올라서지 않아요.'}</Line>}
        {step === 'plan' && ladder && !thumb && <><Checks label="오르기 전에" all={climb} on={seen} bad={bad} onFlip={(t) => { setSeen(flip(seen, t)); setBad(false); }} /><button className="wc-btn is-filled tw-start" onClick={() => { if (left) { setBad(true); return; } setStep('up'); see(title); }}>올라가기</button></>}
        {step === 'plan' && no && !thumb && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 전화로 알려 주세요</Line>}<Go send={send} demo={demo} label="못 닦는다고 알리기" busy="보내는 중" again="다시 알리기" onGo={() => send.go(() => { setStep('told'); send.reset(); })} /></>}
        {step === 'plan' && !no && !ladder && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('done'); see(title); }}>다 닦았어요</button>}
        {up && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('done'); see(title); }}>내려왔어요</button>}
        {(step === 'done' || step === 'told') && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다른 창 보기</button>}
        <Hush thumb={thumb}>{step === 'plan' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

import { useEffect, useRef, useState } from 'react';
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
import './dental.css';
import './fuel.css';
import './parking.css';
import './butcher.css';

/*
 * WSDS 1.52.0 정육점 8종.
 * 가게와 번호, 값은 지어낸 예시다. 부위의 자리와 규칙, 온도와 시간의 끝은 가게가 정하고 앱이 넘긴다.
 * 적힌 것과 잰 것만 쓰고, 하면 안 되는 일에는 단추를 보이지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Warn = ({ children }: { children: string }) => <span className="cr-warn">{children}</span>;
const Checks = ({ label, all, on, bad, onFlip }: { label: string; all: string[]; on: string[]; bad?: boolean; onFlip: (t: string) => void }) => <div role="group" aria-label={label}>{all.map((t) => <Check key={t} on={on.includes(t)} onFlip={() => onFlip(t)} title={t} note={bad && !on.includes(t) ? <Warn>하고 나서 눌러 주세요</Warn> : undefined} />)}</div>;
const Btn = ({ children, onClick, main }: { children: string; onClick: () => void; main?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} onClick={onClick}>{children}</button>;

/* ── 부위 짚기 ── */

/** 420×220 그림에서 몸을 나눈 자리 */
const ZONES: Record<string, { at: string; x: number; y: number }> = {
  neck: { at: 'M84 66L134 58V106L88 112Z', x: 110, y: 92 },
  rib: { at: 'M134 58L216 54V96L134 106Z', x: 176, y: 86 },
  loin: { at: 'M216 54L284 56V96H216Z', x: 250, y: 82 },
  rump: { at: 'M284 56Q338 58 352 92L346 124L284 128Z', x: 316, y: 100 },
  arm: { at: 'M88 112L134 106L152 152H102Z', x: 120, y: 138 },
  side: { at: 'M134 106L216 96V126L146 134Z', x: 182, y: 122 },
  belly: { at: 'M146 134L216 126V96H284V128L290 150L152 152Z', x: 250, y: 132 },
  shank: { at: 'M108 152H136V196H112ZM304 126L340 124L332 196H308Z', x: 322, y: 168 },
};
export type Cut = { name: string; zones: string[]; feel: string; dishes: string[]; left: number; /** 다 팔렸을 때 대신 드릴 부위와 까닭 */ instead?: [string, string] };
export type Animal = { name: string; pig?: boolean; cuts: Cut[] };
const ANIMALS: Animal[] = [
  { name: '소', cuts: [
    { name: '목심', zones: ['neck'], feel: '결이 있고 기름이 적어요', dishes: ['불고기'], left: 4 },
    { name: '등심', zones: ['rib'], feel: '기름이 고루 있고 부드러워요', dishes: ['구이'], left: 0, instead: ['채끝', '똑같이 구워 먹고 기름이 조금 적어요'] },
    { name: '채끝', zones: ['loin'], feel: '기름이 가장자리에 있고 부드러워요', dishes: ['구이'], left: 3 },
    { name: '우둔', zones: ['rump'], feel: '기름이 거의 없고 결이 굵어요', dishes: ['불고기', '장조림'], left: 5 },
    { name: '앞다리', zones: ['arm'], feel: '조금 질기고 맛이 진해요', dishes: ['불고기', '국'], left: 6 },
    { name: '갈비', zones: ['side'], feel: '뼈가 있고 기름이 많아요', dishes: ['구이', '찜'], left: 2 },
    { name: '양지', zones: ['belly'], feel: '오래 끓이면 국물이 진해요', dishes: ['국', '장조림'], left: 4 },
    { name: '사태', zones: ['shank'], feel: '오래 익히면 쫄깃해요', dishes: ['국', '찜'], left: 3 },
  ] },
  { name: '돼지', pig: true, cuts: [
    { name: '목살', zones: ['neck'], feel: '살과 기름이 섞여 있어요', dishes: ['구이', '찜'], left: 5 },
    { name: '등심', zones: ['rib', 'loin'], feel: '기름이 적고 담백해요', dishes: ['돈가스'], left: 6 },
    { name: '뒷다리', zones: ['rump'], feel: '기름이 적고 결이 굵어요', dishes: ['불고기', '장조림'], left: 7 },
    { name: '앞다리', zones: ['arm'], feel: '조금 쫄깃해요', dishes: ['불고기', '찜'], left: 4 },
    { name: '갈비', zones: ['side'], feel: '뼈가 있고 맛이 진해요', dishes: ['구이', '찜'], left: 0, instead: ['목살', '똑같이 굽거나 찌고 뼈가 없어요'] },
    { name: '삼겹살', zones: ['belly'], feel: '살과 기름이 층으로 있어요', dishes: ['구이'], left: 5 },
  ] },
];

/** 요리로도 그림으로도 고른다. 다 팔린 부위를 저절로 바꾸지 않는다. */
export function CutMap({ thumb = false, animals = ANIMALS }: P & { animals?: Animal[] } = {}) {
  const [kind, setKind] = useState(animals[0].name);
  const [dish, setDish] = useState('');
  const [pick, setPick] = useState('');
  const [done, setDone] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setKind(animals[s === 'pig' ? 1 : 0].name); setDish(s === 'dish' ? '국' : ''); setPick(s === 'sold' ? '등심' : ['picked', 'done', 'failed'].includes(s) ? '양지' : s === 'pig' ? '삼겹살' : ''); setDone(s === 'done'); send.reset(); });
  const send = useSend(demo, title);
  const a = animals.find((x) => x.name === kind) ?? animals[0], cut = a.cuts.find((c) => c.name === pick), fits = (c: Cut) => !!dish && c.dishes.includes(dish), all = [...new Set(a.cuts.flatMap((c) => c.dishes))];
  const say = done && cut ? `${kind} ${josa(cut.name, '으로/로')} 드려요` : !cut ? (dish ? `${dish}에 쓰는 부위예요` : '어디를 드릴까요') : cut.left ? `${kind} ${cut.name}` : `${josa(cut.name, '은/는')} 다 팔렸어요`;
  const sub = done ? '써는 두께는 다음에 정해요' : !cut ? (dish ? a.cuts.filter(fits).map((c) => c.name).join(', ') : '할 요리나 그림에서 골라요') : cut.left ? `${cut.feel}. ${cut.left}덩이 남았어요` : cut.instead ? `${cut.instead[0]}: ${cut.instead[1]}` : '다른 부위를 골라 주세요';
  const again = () => { if (demo.state !== 'normal') demo.back(); setPick(''); setDish(''); setDone(false); send.reset(); see(title); };
  const choose = (n: string) => { setPick(pick === n ? '' : n); send.reset(); };
  return (
    <States demo={demo} thumb={thumb} more={{ dish: '요리로 고름', picked: '부위 고름', sold: '다 팔림', pig: '돼지', done: '정함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={done ? '손님께 드릴 고기' : `${kind}고기 부위`} title={say} sub={sub} />
        <Off demo={demo} text="그림은 그대로 볼 수 있어요. 남은 수는 다를 수 있어요." />
        <svg className="gy-pic bu-map" viewBox="0 0 420 214" role="img" aria-label={`${kind} 그림. ${a.cuts.map((c, i) => `${i + 1} ${c.name}`).join(', ')}`}>
          {a.pig ? <path className="body" d="M88 68Q60 58 46 80L22 88V110L44 114Q62 124 90 112ZM60 66L52 44L76 58ZM350 84Q376 76 368 60Q356 54 360 72" /> : <path className="body" d="M86 66L60 50L34 58L12 92Q14 106 30 104L56 96L88 112ZM54 52L48 30L62 48ZM350 84Q378 96 372 148L364 150Q368 104 348 98" />}
          {(a.pig || !a.cuts.some((c) => c.zones.includes('shank'))) && <path className="body" d="M108 152H136V186H112ZM304 126L340 124L332 186H308Z" />}
          {a.cuts.map((c, i) => <g key={c.name} data-is={pick === c.name ? 'on' : fits(c) ? 'fit' : undefined} data-sold={c.left ? undefined : ''} onClick={thumb || done ? undefined : () => choose(c.name)}>{c.zones.map((z) => <path key={z} className="zone" d={ZONES[z].at} />)}<text x={ZONES[c.zones[0]].x} y={ZONES[c.zones[0]].y} textAnchor="middle">{i + 1}</text></g>)}
        </svg>
        {!thumb && !done && <div className="fw-asks">
          <Chips legend="고기" all={animals.map((x) => x.name)} on={[kind]} onPick={(v) => { setKind(v); setPick(''); setDish(''); send.reset(); }} />
          <Chips legend="할 요리" all={all} on={[dish]} onPick={(v) => { setDish(dish === v ? '' : v); setPick(''); send.reset(); }} />
          <Chips legend="부위" all={a.cuts.map((c, i) => `${i + 1} ${c.name}`)} on={[`${a.cuts.findIndex((c) => c.name === pick) + 1} ${pick}`]} onPick={(v) => choose(v.replace(/^\d+ /, ''))} />
        </div>}
        {!thumb && !done && cut && !cut.left && cut.instead && <Btn onClick={() => { setPick(cut.instead![0]); see(title); }}>{`${josa(cut.instead[0], '으로/로')} 바꾸기`}</Btn>}
        {!thumb && !done && cut && cut.left > 0 && <>{send.failed && <Line icon="error" warn>적지 못했어요. 고른 부위는 그대로 있어요</Line>}<Go send={send} demo={keep(demo)} label="이 부위로 드리기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setDone(true); send.reset(); })} /></>}
        {done && !thumb && <Btn onClick={again}>다른 부위 보기</Btn>}
        <Hush thumb={thumb}>{done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 이력번호 맞추기 ── */

export type Tagged = { name: string; /** 상자에 적힌 번호. 없으면 비워 둔다. */ box: string; sign: string; /** 여러 마리를 묶은 번호 */ bundle?: boolean };
const TAGGED: Tagged[] = [{ name: '한우 등심', box: '002148730516', sign: '002148730516' }, { name: '한우 양지', box: '002151094827', sign: '002151049827' }, { name: '돼지 삼겹살', box: 'L12612240381', sign: 'L12612240381', bundle: true }, { name: '국거리', box: '', sign: '' }];
const four = (s: string) => s.match(/.{1,4}/g) ?? [];

/** 상자의 번호가 바탕이다. 다르면 붙이기를 보이지 않고, 없으면 팔지 않는다. */
export function TraceTag({ thumb = false, items = TAGGED, seller = '새벽축산' }: P & { items?: Tagged[]; seller?: string } = {}) {
  const [name, setName] = useState(items[0].name);
  const [fixed, setFixed] = useState<string[]>([]);
  const [step, setStep] = useState<'look' | 'posted' | 'asked'>('look');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const i = ['differs', 'fixed'].includes(s) ? 1 : s === 'bundle' ? 2 : ['none', 'asked'].includes(s) ? 3 : 0; setName(items[i].name); setFixed(s === 'fixed' ? [items[1].name] : []); setStep(s === 'posted' ? 'posted' : s === 'asked' ? 'asked' : 'look'); send.reset(); });
  const send = useSend(demo, title);
  const it = items.find((x) => x.name === name) ?? items[0], sign = fixed.includes(name) ? it.box : it.sign;
  const off = [...it.box].map((c, i) => (sign[i] === c ? -1 : i)).filter((i) => i >= 0), none = !it.box, same = !none && !off.length && sign.length === it.box.length, what = it.bundle ? '묶음번호' : '이력번호';
  const say = step === 'posted' ? '표지판을 붙였어요' : step === 'asked' ? '답을 기다려요' : none ? '상자에 번호가 없어요' : same ? '번호가 같아요' : '번호가 달라요';
  const sub = step === 'posted' ? `${josa(name, '을/를')} 팔 수 있어요` : step === 'asked' ? `${seller}에 물어봤어요. 그동안 팔지 않아요` : none ? '다른 고기의 번호를 빌려 쓰지 않아요' : same ? (it.bundle ? '여러 마리를 묶은 번호예요' : `${it.box.length}자리가 모두 맞아요`) : sign.length !== it.box.length ? '자리 수가 달라요': `${off.map((i) => `${i + 1}번째`).join(', ')} 자리가 달라요`;
  const row = (label: string, v: string, marks: boolean) => <div><dt>{label}</dt><dd aria-label={v ? four(v).map((g) => [...g].join(' ')).join(', ') : '번호 없음'}>{v ? four(v).map((g, n) => <span key={n} aria-hidden="true">{[...g].map((c, m) => <i key={m} data-off={marks && off.includes(n * 4 + m) ? '' : undefined}>{c}</i>)}</span>) : <em>번호 없음</em>}</dd></div>;
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('look'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ differs: '다름', fixed: '고침', bundle: '묶음번호', none: '번호 없음', posted: '붙임', asked: '물어봄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}의 ${what}`} title={say} sub={sub} />
        <Off demo={demo} text="받아 둔 번호로 맞출 수 있어요. 붙인 것은 이어지면 보내요." />
        {step === 'look' && !thumb && <Chips legend="새로 온 고기" all={items.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); send.reset(); }} />}
        <dl className="bu-tag">{row('상자', it.box, !same)}{row('표지판', sign, !same)}</dl>
        {!thumb && step === 'look' && <>
          {none && <><Line icon="info">팔지 않고 냉장고에 따로 둬요.</Line><Btn main onClick={() => { setStep('asked'); see(title); }}>{`${seller}에 전화하기`}</Btn></>}
          {!none && !same && <><Line icon="info">상자의 번호가 맞는 번호예요.</Line><Btn main onClick={() => { setFixed([...fixed, name]); see(title); }}>표지판을 상자 번호로 고치기</Btn></>}
          {same && <>{send.failed && <Line icon="error" warn>적지 못했어요. 표지판은 붙여 둬도 돼요</Line>}<Go send={send} demo={keep(demo)} label="표지판을 붙였어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('posted'); send.reset(); })} /></>}
        </>}
        {step !== 'look' && !thumb && <Btn onClick={again}>다른 고기 보기</Btn>}
        <Hush thumb={thumb}>{step === 'look' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 용기 빼고 달기 ── */

const won = (n: number) => `${comma(n)}원`;

/** 그릇을 뺀 무게로만 값을 셈한다. 흔들리는 동안에는 값을 쓰지 않는다. */
export function TareWeigh({ thumb = false, meat = '한우 양지', price = 8000, ask = 600, pan = 18, gross = 636, limit = 15000, near = 5 }: P & { meat?: string; /** 100g 값 */ price?: number; /** 손님이 말한 g */ ask?: number; pan?: number; /** 그릇까지 올린 g */ gross?: number; limit?: number; /** 이만큼은 말한 만큼으로 본다 */ near?: number } = {}) {
  const [load, setLoad] = useState(gross);
  const [tared, setTared] = useState(false);
  const [moving, setMoving] = useState(false);
  const [late, setLate] = useState(false);
  const [done, setDone] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setLoad(s === 'empty' ? 0 : s === 'over' ? limit + 400 : gross); setTared(['ready', 'late', 'done', 'failed'].includes(s)); setMoving(s === 'moving'); setLate(s === 'late'); setDone(s === 'done'); send.reset(); });
  const send = useSend(demo, title);
  useEffect(() => { if (thumb || !moving || demo.state === 'moving') return; const t = setTimeout(() => setMoving(false), 900); return () => clearTimeout(t); }, [thumb, moving, demo.state]);
  const net = tared ? load - pan : load, over = load > limit, empty = load === 0, ready = !empty && !over && !moving && tared && !late, sum = Math.round((net * price) / 100), more = net - ask;
  const say = done ? `${comma(net)}g, ${won(sum)}` : late ? '이 저울로는 팔지 않아요' : empty ? '고기를 올려 주세요' : over ? '나누어 달아요' : moving ? '멈출 때까지 기다려요' : !tared ? '그릇 무게를 빼 주세요' : `${comma(net)}g, ${won(sum)}`;
  const sub = done ? '이 값으로 드려요' : late ? '정기검사 날이 지났어요' : empty ? '그릇부터 올려도 돼요' : over ? `이 저울은 ${comma(limit / 1000)}kg까지 달아요` : moving ? '흔들리는 동안에는 값을 쓰지 않아요' : !tared ? `그릇이 ${pan}g이에요. 빼기 전에는 값을 셈하지 않아요` : Math.abs(more) <= near ? '말씀하신 만큼이에요' : `말씀하신 ${comma(ask)}g보다 ${comma(Math.abs(more))}g ${more > 0 ? '많아요' : '적어요'}`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setLoad(gross); setTared(false); setMoving(false); setDone(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ empty: '빈 저울', moving: '흔들림', ready: '값이 나옴', over: '너무 무거움', late: '검사 지남', done: '드림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${meat} 100g ${won(price)}`} title={say} sub={sub} />
        <Off demo={demo} text="저울은 그대로 쓸 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic bu-scale" viewBox="0 0 420 210" role="img" aria-label={`저울에 ${moving ? '흔들리는 중' : `${comma(net)}g`}`}>
          {!empty && <><path className="meat" d={over ? 'M120 62Q130 6 210 10T302 62Z' : 'M150 62Q152 28 200 32T272 62Z'} /><path className="fat" d="M176 50Q200 38 226 48" /><path className="pan" d="M120 60L134 80H286L300 60Z" /></>}
          <path className="plate" d="M90 82H330V94H90ZM196 94H224V112H196Z" /><path className="box" d="M110 112H310L330 196H90Z" /><rect className="screen" x="136" y="126" width="148" height="50" rx="6" /><text className="read" x="210" y="160" textAnchor="middle">{moving ? '~ ~ ~' : `${comma(net)}g`}</text>
        </svg>
        {!empty && !over && <Kv rows={[['그릇', tared ? `${pan}g 뺐어요` : `${pan}g`], ['고기', tared && !moving ? `${comma(net)}g` : '아직'], ['낼 돈', ready || done ? won(sum) : '아직']]} />}
        {!thumb && !done && <>
          {!empty && !over && !moving && !tared && <Btn main onClick={() => { setTared(true); send.reset(); see(title); }}>그릇 무게 빼기</Btn>}
          {ready && <>
            {more > near && <div className="gy-two"><Btn onClick={() => { setLoad(pan + ask + 2); setMoving(true); send.reset(); see(title); }}>조금 덜기</Btn><Btn onClick={() => { send.go(() => { setDone(true); send.reset(); }); }}>그대로 드리기</Btn></div>}
            {send.failed && <Line icon="error" warn>적지 못했어요. 무게와 값은 그대로예요</Line>}
            {more <= near && <Go send={send} demo={keep(demo)} label="이 값으로 드리기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setDone(true); send.reset(); })} />}
          </>}
          {over && <Btn onClick={again}>덜어 냈어요</Btn>}
          {empty && <Btn onClick={again}>고기를 올렸어요</Btn>}
          {late && <Line icon="info">검사받은 다른 저울로 달아 주세요.</Line>}
        </>}
        {done && !thumb && <Btn onClick={again}>다음 고기 달기</Btn>}
        <Hush thumb={thumb}>{moving || done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 두께 고르기 ── */

export type Thick = { name: string; mm: number; dish: string };
const THICK: Thick[] = [{ name: '아주 얇게', mm: 2, dish: '샤부샤부' }, { name: '얇게', mm: 5, dish: '불고기' }, { name: '도톰하게', mm: 15, dish: '구이' }, { name: '두껍게', mm: 30, dish: '스테이크' }];
/** 화면에서 1mm. 화면마다 조금 다르다. */
const MM = 3.78;

/** 실제 크기로 보고 고른다. 한 장을 먼저 썰어 보여 드린 뒤에 모두 썬다. */
export function SliceThick({ thumb = false, meat = '한우 채끝', sizes = THICK, grams = 600, per = 12 }: P & { meat?: string; sizes?: Thick[]; grams?: number; /** 두께 1mm 한 장의 g */ per?: number } = {}) {
  const [name, setName] = useState('');
  const [step, setStep] = useState<'pick' | 'trial' | 'agreed' | 'done'>('pick');
  const [spare, setSpare] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(s === 'normal' ? '' : sizes[s === 'thin' ? 0 : 2].name); setStep(s === 'trial' ? 'trial' : ['agreed', 'failed'].includes(s) ? 'agreed' : s === 'done' ? 'done' : 'pick'); setSpare(s === 'changed'); send.reset(); });
  const send = useSend(demo, title);
  const t = sizes.find((x) => x.name === name), n = t ? grams / (per * t.mm) : 0, lo = Math.max(1, Math.floor(n)), count = `${lo}~${lo + 1}장쯤`;
  const say = step === 'done' ? '다 썰었어요' : step === 'agreed' ? `모두 ${t?.mm}mm로 썰어요` : step === 'trial' ? '이 두께가 맞나요' : t ? `${t.name}, ${t.mm}mm` : '얼마나 두껍게 썰까요';
  const sub = step === 'done' ? `${meat} ${comma(grams)}g, ${t?.mm}mm` : step === 'agreed' ? `${comma(grams)}g이면 ${count}` : step === 'trial' ? '썬 한 장을 손님께 보여 드려요' : t ? `${t.dish}에 많이 써요. ${comma(grams)}g이면 ${count}` : '실제 크기로 그렸어요';
  const again = () => { if (demo.state !== 'normal') demo.back(); setName(''); setStep('pick'); setSpare(false); send.reset(); see(title); };
  const h = (t?.mm ?? 0) * MM, end = 44 * MM;
  return (
    <States demo={demo} thumb={thumb} more={{ thin: '아주 얇게', picked: '도톰하게', trial: '한 장 보임', changed: '다시 고름', agreed: '맞음', done: '다 썲' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${meat} ${comma(grams)}g`} title={say} sub={sub} />
        <Off demo={demo} text="두께는 그대로 고를 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="bu-thick" width="260" height="196" viewBox="0 0 260 196" role="img" aria-label={t ? `${t.mm}mm 두께의 고기와 자` : '자'}>
          <path className="ruler" d={`M12 ${184 - end}H52V184H12Z`} />{Array.from({ length: 45 }, (_, i) => <path key={i} className="tick" d={`M52 ${184 - i * MM}H${i % 10 ? (i % 5 ? 44 : 38) : 30}`} />)}
          {[10, 20, 30, 40].map((m) => <text key={m} x="8" y={184 - m * MM - 3}>{m}</text>)}
          {t && <><rect className="slice" x="66" y={184 - h} width="180" height={h} rx={Math.min(8, h / 2)} />{h > 14 && <path className="fat" d={`M84 ${184 - h * 0.6}q26 -${h * 0.18} 52 0t52 0t40 0`} />}</>}
          <path className="ground" d="M56 185H256" />
        </svg>
        <p className="wc-muted">화면마다 크기가 조금 다를 수 있어요. 자로 맞춰 봐요.</p>
        {step === 'pick' && !thumb && <><Chips legend="두께" all={sizes.map((x) => `${x.name} ${x.mm}mm`)} on={[t ? `${t.name} ${t.mm}mm` : '']} onPick={(v) => { setName(sizes.find((x) => `${x.name} ${x.mm}mm` === v)?.name ?? ''); send.reset(); }} />{spare && <Line icon="info">먼저 썬 한 장은 함께 담아요.</Line>}{t && <Btn main onClick={() => { setStep('trial'); see(title); }}>한 장 먼저 썰기</Btn>}</>}
        {step === 'trial' && !thumb && <div className="gy-two"><Btn onClick={() => { setStep('agreed'); see(title); }}>맞아요</Btn><Btn onClick={() => { setStep('pick'); setSpare(true); see(title); }}>다시 고르기</Btn></div>}
        {step === 'agreed' && !thumb && <>{send.failed && <Line icon="error" warn>적지 못했어요. 썬 고기는 드려도 돼요</Line>}<Go send={send} demo={keep(demo)} label="다 썰었어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('done'); send.reset(); })} /></>}
        {step === 'done' && !thumb && <Btn onClick={again}>다른 고기 썰기</Btn>}
        <Hush thumb={thumb}>{step === 'pick' && t ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 간 고기 적기 ── */

export type Grist = { name: string; kind: string; /** 이력번호. 없으면 비워 둔다. */ number: string };
const GRIST: Grist[] = [{ name: '돼지 뒷다리', kind: '돼지고기', number: 'L12612240381' }, { name: '소 우둔', kind: '소고기', number: '002148730516' }, { name: '소 자투리', kind: '소고기', number: '' }];
export type Ground = { at: string; name: string; number: string };
const hm = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);

/** 고기의 종류가 바뀌거나 오래됐으면 닦기가 먼저다. */
export function GrindLog({ thumb = false, meats = GRIST, before = '돼지고기', since = 90, every = 240, log = [{ at: '10시 5분', name: '돼지 뒷다리', number: 'L12612240381' }] }: P & { meats?: Grist[]; /** 앞에 간 고기의 종류 */ before?: string; /** 닦은 지 몇 분 */ since?: number; /** 몇 분마다 닦는지 */ every?: number; log?: Ground[] } = {}) {
  const [name, setName] = useState(meats[1].name);
  const [last, setLast] = useState(before);
  const [age, setAge] = useState(since);
  const [step, setStep] = useState<'pick' | 'run' | 'done'>('pick');
  const [more, setMore] = useState<Ground[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setName(meats[s === 'same' || s === 'old' ? 0 : s === 'none' ? 2 : 1].name); setLast(['clean', 'run', 'done', 'failed'].includes(s) ? '' : before); setAge(s === 'old' ? every + 10 : ['clean', 'run', 'done', 'failed'].includes(s) ? 0 : since); setStep(s === 'run' || s === 'failed' ? 'run' : s === 'done' ? 'done' : 'pick'); setMore(s === 'done' ? [{ at: '11시 40분', name: meats[1].name, number: meats[1].number }] : []); send.reset(); });
  const send = useSend(demo, title);
  const m = meats.find((x) => x.name === name) ?? meats[0], none = !m.number, mixed = !!last && last !== m.kind, old = !!last && age >= every, dirty = mixed || old;
  const say = step === 'done' ? '적어 뒀어요' : step === 'run' ? '가는 중' : none ? '갈지 않아요' : dirty ? '기계부터 닦아요' : '갈아도 돼요';
  const sub = step === 'done' ? `${m.name}, ${m.number}` : step === 'run' ? '막히면 끄고 코드를 뽑아요. 손을 넣지 않아요' : none ? '이력번호가 없는 고기예요' : mixed ? `앞에 ${josa(last, '을/를')} 갈았어요. 이번에는 ${josa(m.kind, '이에요/예요')}` : old ? `닦은 지 ${hm(age)} 지났어요` : last ? `앞에도 ${josa(last, '이에요/예요')}. 닦은 지 ${hm(age)}` : '방금 닦았어요';
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('pick'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ same: '같은 고기', old: '오래됨', clean: '닦음', none: '번호 없음', run: '가는 중', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`갈 고기: ${m.name}`} title={say} sub={sub} />
        <Off demo={demo} text="적은 것은 이어지면 보내요." />
        <svg className="gy-pic bu-grind" viewBox="0 0 420 200" role="img" aria-label={`가는 기계. 안에 ${last ? `${josa(last, '이/가')} 남아 있어요` : '남은 고기가 없어요'}`}>
          <path className="case" d="M96 24H224L196 64H124ZM136 64H184V88H136ZM110 88H270V148H110ZM270 98H300V138H270ZM136 148H156V180H136ZM210 148H230V180H210Z" /><path className="crank" d="M110 118H72V84M60 84H84" />
          {last && step === 'pick' && <g className="old"><rect x="122" y="96" width="136" height="42" rx="4" /><text x="190" y="124" textAnchor="middle">{last}</text></g>}
          {!last && step === 'pick' && <text x="190" y="124" textAnchor="middle">깨끗해요</text>}
          {step !== 'pick' && <><text x="190" y="124" textAnchor="middle">{m.kind}</text><path className="string" d="M300 104Q340 106 344 176M300 112Q328 116 330 176M300 120Q316 126 316 176M300 128Q304 134 302 176" /></>}
          <path className="ground" d="M40 181H390" />
        </svg>
        {step === 'pick' && !thumb && <Chips legend="갈 고기" all={meats.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); send.reset(); }} />}
        {step === 'pick' && !none && <Kv rows={[[m.number.startsWith('L') ? '묶음번호' : '이력번호', four(m.number).join(' ')]]} />}
        {step === 'pick' && none && <Line icon="info">번호를 찾을 때까지 냉장고에 따로 둬요.</Line>}
        {step === 'pick' && !thumb && !none && dirty && <Btn main onClick={() => { setLast(''); setAge(0); see(title); }}>기계를 닦았어요</Btn>}
        {step === 'pick' && !thumb && !none && !dirty && <Btn main onClick={() => { setStep('run'); see(title); }}>갈기 시작</Btn>}
        {step === 'run' && !thumb && <>{send.failed && <Line icon="error" warn>적지 못했어요. 종이에 적어 두고 다시 해 주세요</Line>}<Go send={send} demo={keep(demo)} label="다 갈았어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setMore([...more, { at: '방금', name: m.name, number: m.number }]); setLast(m.kind); setStep('done'); send.reset(); })} /></>}
        {step === 'done' && !thumb && <Btn onClick={again}>이어서 갈기</Btn>}
        <section aria-label="오늘 간 것"><h4>오늘 간 것</h4><ul className="bu-log">{[...log, ...more].map((g, i) => <li key={i}><b>{g.at} {g.name}</b><small>{four(g.number).join(' ')}</small></li>)}</ul></section>
        <Hush thumb={thumb}>{step === 'pick' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 진열장 온도 ── */

export type Shelf = { name: string; /** 지금 온도. 오지 않으면 null */ temp: number | null; /** 이 온도까지 둔다 */ limit: number };
const SHELVES: Shelf[] = [{ name: '덩어리 고기', temp: 4, limit: 10 }, { name: '간 고기', temp: 7, limit: 5 }, { name: '닭고기', temp: 3, limit: 5 }, { name: '양념 고기', temp: null, limit: 10 }];
/** 앞의 것만 옮겨서 팔 수 있다. */
const SINCE = ['30분 안', '두 시간 넘게', '잘 모르겠어요'];

/** 넘었으면 언제부터인지 먼저 묻는다. 모르면 팔지 않는다. */
export function CaseTemp({ thumb = false, shelves = SHELVES, times = SINCE }: P & { shelves?: Shelf[]; /** 첫 번째 답만 옮겨서 팔 수 있다 */ times?: string[] } = {}) {
  const [temps, setTemps] = useState<(number | null)[]>(shelves.map((s) => s.temp));
  const [at, setAt] = useState(1);
  const [when, setWhen] = useState('');
  const [put, setPut] = useState<Record<number, 'moved' | 'out'>>({});
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setTemps(shelves.map((x) => x.temp)); setAt(s === 'ok' ? 0 : s === 'none' ? 3 : 1); setWhen(s === 'short' ? times[0] : ['long', 'failed'].includes(s) ? times[1] : s === 'unknown' ? times[2] : ''); setPut(s === 'moved' ? { 1: 'moved' } : s === 'out' ? { 1: 'out' } : {}); send.reset(); });
  const send = useSend(demo, title);
  const s = shelves[at] ?? shelves[0], t = temps[at], over = t !== null && t > s.limit, ok = when === times[0], gone = put[at];
  const say = gone ? (gone === 'moved' ? '옮겼어요' : '따로 빼 뒀어요') : t === null ? '온도가 오지 않아요' : !over ? '차가워요' : !when ? '너무 따뜻해요' : ok ? '다른 냉장고로 옮겨요' : '팔지 않아요';
  const sub = gone ? (gone === 'moved' ? '이 칸이 차가워질 때까지 비워 둬요' : '버리기 전에 사장님께 알려요') : t === null ? '온도계로 재 주세요' : !over ? `지금 ${t}℃, ${s.limit}℃까지 둬요` : !when ? `지금 ${t}℃예요. ${s.limit}℃까지 두는 칸이에요` : ok ? '지금 바로 옮기면 팔 수 있어요' : when === times[2] ? '언제부터 따뜻했는지 몰라요' : '다시 차가워져도 팔지 않아요';
  const go = (to: 'moved' | 'out') => send.go(() => { setPut({ ...put, [at]: to }); send.reset(); });
  return (
    <States demo={demo} thumb={thumb} more={{ ok: '차가움', short: '조금 따뜻함', long: '오래 따뜻함', unknown: '언제부터인지 모름', none: '온도 없음', moved: '옮김', out: '빼 둠' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`진열장 ${s.name} 칸`} title={say} sub={sub} />
        <Off demo={demo} text="마지막에 온 온도는 쓰지 않아요. 온도계로 재 주세요." />
        <fieldset className="bu-case"><legend>칸</legend>{shelves.map((x, i) => { const v = temps[i], hot = v !== null && v > x.limit; return <button key={x.name} type="button" tabIndex={thumb ? -1 : undefined} aria-pressed={at === i} data-hot={hot && !put[i] ? '' : undefined} onClick={thumb ? undefined : () => { setAt(i); setWhen(''); send.reset(); }}><b>{x.name}</b><span className="deg">{v === null ? '?' : `${v}℃`}</span><svg viewBox="0 0 140 26" aria-hidden="true"><path className="tube" d="M8 13H132" />{v !== null && <path className={hot ? 'fill hot' : 'fill'} d={`M8 13H${8 + ((v + 2) / 16) * 124}`} />}<path className="end" d={`M${8 + ((x.limit + 2) / 16) * 124} 1V25`} /></svg><small>{put[i] === 'moved' ? '옮겼어요' : put[i] === 'out' ? '빼 뒀어요' : v === null ? '오지 않음' : hot ? `${x.limit}℃ 넘음` : `${x.limit}℃까지`}</small></button>; })}</fieldset>
        {!thumb && !gone && over && <Chips legend="언제부터 따뜻했나요" all={times} on={[when]} onPick={(v) => { setWhen(v); send.reset(); }} />}
        {!thumb && !gone && over && when && <>{send.failed && <Line icon="error" warn>적지 못했어요. 고기는 지금 옮기거나 빼 주세요</Line>}<Go send={send} demo={keep(demo)} label={ok ? '옮겼어요' : '팔지 않고 빼 뒀어요'} busy="적는 중" again="다시 적기" onGo={() => go(ok ? 'moved' : 'out')} /></>}
        {!thumb && !gone && t === null && <Btn main onClick={() => { setTemps(temps.map((v, i) => (i === at ? 4 : v))); see(title); }}>온도계로 쟀어요. 4℃</Btn>}
        <Hush thumb={thumb}>{gone ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 써는 기계 닦기 ── */

const STEPS: [string, string][] = [['스위치를 꺼요', '날이 다 멈출 때까지 기다려요'], ['코드를 뽑아요', '뽑은 코드를 눈에 보이는 데 둬요'], ['두께 손잡이를 0에 둬요', '날 끝이 판 뒤로 들어가요'], ['베임 막는 장갑을 껴요', '두 손 모두 껴요']];
const WIPE = ['날은 가운데에서 바깥으로 닦아요', '날 끝을 따라 닦지 않아요', '판과 덮개는 떼어서 따로 씻어요'];
const BACK = ['덮개를 다시 끼웠어요', '손잡이가 0에 있어요', '스위치가 꺼져 있어요'];
const CUT = ['깨끗한 천으로 세게 눌러요', '다친 손을 심장보다 높이 들어요', '기계는 다른 사람이 꺼요'];

/** 넷을 하나씩 마쳐야 닦는 법이 나온다. 화면이 전원을 켜거나 끄지 않는다. */
export function SlicerClean({ thumb = false, steps = STEPS, wipe = WIPE, back = BACK, aid = CUT }: P & { steps?: [string, string][]; wipe?: string[]; back?: string[]; aid?: string[] } = {}) {
  const [n, setN] = useState(0);
  const [step, setStep] = useState<'stop' | 'back' | 'done'>('stop');
  const [seen, setSeen] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [hurt, setHurt] = useState(false);
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setN(({ off: 1, out: 2, zero: 3, wipe: 4, back: 4, done: 4, failed: 4 } as Record<string, number>)[s] ?? 0); setStep(['back', 'failed'].includes(s) ? 'back' : s === 'done' ? 'done' : 'stop'); setSeen(['failed', 'done'].includes(s) ? back : []); setBad(false); setHurt(s === 'cut'); setCalled(false); send.reset(); });
  const send = useSend(demo, title);
  const all = n >= steps.length, now = steps[n];
  const say = hurt ? (called ? '구조대를 기다려요' : '세게 눌러요') : step === 'done' ? '이제 꽂아도 돼요' : step === 'back' ? '꽂기 전에 봐요' : all ? '이제 닦아요' : now[0];
  const sub = hurt ? (called ? '누른 손을 떼지 않아요' : '기계는 그대로 둬요') : step === 'done' ? '닦은 때를 적어 뒀어요' : step === 'back' ? '셋을 다 본 뒤에 꽂아요' : all ? '날이 멈췄고 코드가 빠져 있어요' : `${n + 1}/${steps.length}. ${now[1]}`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setN(0); setStep('stop'); setSeen([]); setBad(false); send.reset(); see(title); };
  const go = () => { if (back.some((x) => !seen.includes(x))) { setBad(true); return; } send.go(() => { setStep('done'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ off: '끔', out: '코드 뽑음', zero: '0에 둠', wipe: '닦는 중', back: '다시 맞춤', done: '마침', cut: '베임' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="써는 기계" title={say} sub={sub} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        {!hurt && <svg className="gy-pic bu-slicer" viewBox="0 0 420 210" role="img" aria-label={`날은 ${n ? '멈춤' : '돌고 있음'}, 코드는 ${n > 1 ? '빠짐' : '꽂힘'}, 손잡이는 ${n > 2 ? '0' : '3'}`}>
          <path className="case" d="M70 150H310V184H70ZM220 60H250V150H220Z" /><circle className={n ? 'blade' : 'blade on'} cx="180" cy="92" r="58" /><circle className="hub" cx="180" cy="92" r="8" />
          {!n && <path className="turn" d="M140 58A52 52 0 0 1 206 48M206 48L192 40M206 48L196 60M220 126A52 52 0 0 1 154 136M154 136L168 144M154 136L164 124" />}
          <path className="plate" d={n > 2 ? 'M112 30V148' : 'M96 30V148'} /><circle className="dial" cx="284" cy="167" r="13" /><text x="284" y="138" textAnchor="middle">{n > 2 ? '0' : '3'}</text>
          <path className="cord" d={n > 1 ? 'M310 168Q344 168 344 190H376' : 'M310 168Q344 168 344 110H366'} /><rect className="wall" x="382" y="88" width="26" height="44" rx="4" />{n > 1 ? <path className="plug" d="M376 182H390V198H376ZM390 186H398M390 194H398" /> : <path className="plug" d="M366 102H380V118H366ZM380 106H388M380 114H388" />}
          <path className="ground" d="M40 185H330" />
        </svg>}
        {hurt ? <><ul className="fu-no" aria-label="지금 할 일">{aid.map((x) => <li key={x}>{x}</li>)}</ul>{!thumb && <><a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => { e.preventDefault(); setCalled(true); see(title); }}>{called ? '119에 다시 전화하기' : '피가 멎지 않아요. 119'}</a><Btn onClick={() => { setHurt(false); setCalled(false); see(title); }}>돌아가기</Btn></>}</> : <>
          <ol className="bu-steps" aria-label="닦기 전에 할 일">{steps.map(([t], i) => <li key={t} data-is={i < n ? 'done' : i === n ? 'now' : undefined}>{t}<small>{i < n ? '했어요' : i === n ? '지금' : '다음'}</small></li>)}</ol>
          {all && step === 'stop' && <ul className="fu-no" aria-label="닦는 법">{wipe.map((x) => <li key={x}>{x}</li>)}</ul>}
          {!thumb && step === 'stop' && !all && <div className="gy-two"><Btn main onClick={() => { setN(n + 1); see(title); }}>했어요</Btn>{n > 0 && <Btn onClick={() => { setN(n - 1); see(title); }}>하나 되돌리기</Btn>}</div>}
          {!thumb && step === 'stop' && all && <Btn main onClick={() => { setStep('back'); see(title); }}>다 닦았어요</Btn>}
          {!thumb && step === 'back' && <><Checks label="꽂기 전에" all={back} on={seen} bad={bad} onFlip={(t) => { setSeen(flip(seen, t)); setBad(false); }} />{send.failed && <Line icon="error" warn>적지 못했어요. 다 봤으면 꽂아도 돼요</Line>}<Go send={send} demo={keep(demo)} label="다 봤어요" busy="적는 중" again="다시 적기" onGo={go} /></>}
          {!thumb && step === 'done' && <Btn onClick={again}>처음부터 보기</Btn>}
          {!thumb && <button className="wc-btn is-danger tw-start" onClick={() => { setHurt(true); see(title); }}>베였어요</button>}
        </>}
      </div>
    </States>
  );
}

/* ── 언 고기 녹이기 ── */

export type Plan = { name: string; ok: boolean; why: string; /** 되지 않으면 대신 할 일, 되면 이어서 할 일 */ then: string; /** 자르는 일 */ cut?: boolean; /** 부탁받아 녹이는 일 */ asked?: boolean };
const PLANS: Plan[] = [
  { name: '언 채로 팔기', ok: true, why: '언 고기라고 크게 써요', then: '냉동 칸에 두고 언 채로 드려요' },
  { name: '잘라서 다시 얼리기', ok: true, why: '자르려고 녹인 것은 바로 얼리면 돼요', then: '자른 뒤 바로 냉동 칸에 넣어요', cut: true },
  { name: '녹여서 냉장으로 팔기', ok: false, why: '녹인 고기를 냉장 고기로 팔지 않아요', then: '언 채로 팔아요' },
  { name: '녹은 것 다시 얼리기', ok: false, why: '녹아 버린 고기는 다시 얼리지 않아요', then: '팔지 않고 사장님께 알려요' },
  { name: '급식소가 부탁해서 녹이기', ok: true, why: '녹이는 중이라는 표시를 붙여요', then: '표시에 부탁한 곳과 때, 사람을 적어요', asked: true },
];

/** 하려는 일이 되는지 먼저 본다. 되지 않으면 까닭과 대신 할 일만 쓴다. */
export function ThawPiece({ thumb = false, piece = '소 우둔 2kg', plans = PLANS, asker = '햇살초등학교 급식실', from = '오늘 9시 30분', by = '정하늘' }: P & { piece?: string; plans?: Plan[]; asker?: string; from?: string; by?: string } = {}) {
  const [name, setName] = useState('');
  const [step, setStep] = useState<'pick' | 'cut' | 'done'>('pick');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const i = ({ frozen: 0, cut: 1, cutting: 1, chilled: 2, again: 3, asked: 4, done: 4, failed: 4 } as Record<string, number>)[s]; setName(i === undefined ? '' : plans[i].name); setStep(s === 'cutting' ? 'cut' : s === 'done' ? 'done' : 'pick'); send.reset(); });
  const send = useSend(demo, title);
  const p = plans.find((x) => x.name === name);
  const say = step === 'cut' ? '자르고 바로 얼려요' : step === 'done' && p ? (p.asked ? '표시를 붙였어요' : p.cut ? '다시 얼렸어요' : '언 고기라고 붙였어요') : !p ? '이 고기로 무엇을 할까요' : p.ok ? '해도 돼요' : '하지 않아요';
  const sub = step === 'cut' ? '자르는 동안만 밖에 둬요' : step === 'done' ? piece : !p ? '지금 꽁꽁 얼어 있어요' : p.why;
  const finish = () => send.go(() => { setStep('done'); send.reset(); });
  const again = () => { if (demo.state !== 'normal') demo.back(); setName(''); setStep('pick'); send.reset(); see(title); };
  const wet = p && (p.asked || (!p.ok && step === 'pick') || step === 'cut');
  return (
    <States demo={demo} thumb={thumb} more={{ frozen: '언 채로', cut: '잘라서 얼리기', cutting: '자르는 중', chilled: '냉장으로 팔기', again: '다시 얼리기', asked: '부탁받아 녹임', done: '붙임' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`언 고기: ${piece}`} title={say} sub={sub} />
        <Off demo={demo} text="규칙은 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic bu-ice" viewBox="0 0 420 180" role="img" aria-label={wet ? '녹는 고기' : '언 고기'}>
          <path className="meat" d="M110 40H292L316 66V140H134L110 114Z" /><path className="edge" d="M110 40L134 66H316M134 66V140" /><path className="fat" d="M160 92Q190 76 214 96T290 92" />
          {wet ? <path className="drop" d="M150 148q8 12 0 18q-8 -6 0 -18M220 148q8 12 0 18q-8 -6 0 -18M290 148q8 12 0 18q-8 -6 0 -18" /> : <path className="snow" d="M60 60V100M43 70L77 90M43 90L77 70M362 40V80M345 50L379 70M345 70L379 50M362 108V140M348 116L376 132M348 132L376 116" />}
        </svg>
        {step === 'pick' && !thumb && <Chips legend="하려는 일" all={plans.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); send.reset(); }} />}
        {step === 'pick' && p && <Line icon="info">{p.ok ? `${p.then}.` : `대신 이렇게 해요. ${p.then}.`}</Line>}
        {p?.asked && <div className="bu-label"><strong>녹이는 중</strong><Kv rows={[['부탁한 곳', asker], ['시작한 때', from], ['녹인 사람', by]]} /></div>}
        {step === 'done' && p && !p.asked && <div className="bu-label"><strong>언 고기</strong><span>{piece}</span></div>}
        {!thumb && step === 'pick' && p?.ok && p.cut && <Btn main onClick={() => { setStep('cut'); see(title); }}>자르기 시작</Btn>}
        {!thumb && ((step === 'pick' && p?.ok && !p.cut) || step === 'cut') && <>{send.failed && <Line icon="error" warn>적지 못했어요. 표시는 붙여 둬 주세요</Line>}<Go send={send} demo={keep(demo)} label={step === 'cut' ? '다시 얼렸어요' : '표시를 붙였어요'} busy="적는 중" again="다시 적기" onGo={finish} /></>}
        {!thumb && step === 'done' && <Btn onClick={again}>다른 고기 보기</Btn>}
        <Hush thumb={thumb}>{step === 'pick' && p ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

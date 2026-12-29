import { useEffect, useRef, useState } from 'react';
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
import './dental.css';
import './fuel.css';
import './parking.css';
import './butcher.css';
import './fish.css';

/*
 * WSDS 1.53.0 생선가게 8종.
 * 가게와 생선, 값은 지어낸 예시다. 볼 것과 범위, 크기와 때, 시간의 끝은 가게가 정하고 앱이 넘긴다.
 * 본 것과 잰 것, 적힌 것만 쓰고 신선하다거나 회로 먹어도 된다고 하지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main }: { children: string; onClick: () => void; main?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);

/** 왼쪽을 보는 생선. 420×170 */
const BODY = 'M30 88Q92 30 200 34Q292 38 342 80L394 46Q382 88 394 130L342 96Q292 140 200 142Q92 146 30 88Z';
const GILL = 'M116 50Q138 88 116 126';
const Fish = ({ dull }: { dull?: boolean }) => <><path className="fin" d="M168 36Q206 8 256 42M190 141Q214 162 240 137" /><path className="fish" d={BODY} /><path className="edge" d={`${GILL}M150 88Q190 78 214 90M342 80Q336 88 342 96`} />{dull ? <path className="edge x" d="M66 68L86 88M86 68L66 88" /> : <circle className="eye" cx="76" cy="78" r="9" />}</>;

/* ── 생선 살피기 ── */

export type Spot = { name: string; /** 이러면 팔 수 있다 */ good: string; bad: string; x: number; y: number };
const SPOTS: Spot[] = [
  { name: '눈', good: '맑고 볼록해요', bad: '흐리거나 꺼졌어요', x: 76, y: 78 },
  { name: '아가미', good: '붉고 축축해요', bad: '갈색이거나 끈적여요', x: 126, y: 100 },
  { name: '살', good: '누르면 다시 올라와요', bad: '눌린 자국이 남아요', x: 214, y: 66 },
  { name: '냄새', good: '바다 냄새가 약하게 나요', bad: '시큼하거나 톡 쏴요', x: 268, y: 108 },
];
const UNSURE = '모르겠어요';

/** 하나라도 다르면 진열하지 않는다. 다 좋아도 회로 먹어도 된다고 하지 않는다. */
export function FishCheck({ thumb = false, fish = '고등어 한 상자', spots = SPOTS }: P & { fish?: string; spots?: Spot[] } = {}) {
  const [said, setSaid] = useState<Record<string, string>>({});
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<'' | 'out' | 'aside'>('');
  const title = useRef<HTMLHeadingElement>(null);
  const good = (n: number) => Object.fromEntries(spots.slice(0, n).map((s) => [s.name, s.good]));
  const demo = useDemoState((s) => { const all = ['good', 'failed', 'out'].includes(s); setSaid(all ? good(spots.length) : s === 'some' ? good(2) : ['bad', 'aside'].includes(s) ? { ...good(1), [spots[1].name]: spots[1].bad } : s === 'unsure' ? { ...good(spots.length), [spots[2].name]: UNSURE } : {}); setAt(s === 'some' ? 2 : s === 'bad' ? 1 : 0); setDone(s === 'out' ? 'out' : s === 'aside' ? 'aside' : ''); send.reset(); });
  const send = useSend(demo, title);
  const bad = spots.filter((s) => said[s.name] === s.bad), left = spots.filter((s) => !said[s.name]), unsure = spots.filter((s) => said[s.name] === UNSURE), end = bad.length > 0 || !left.length, now = spots[at] ?? spots[0];
  const say = done === 'out' ? '진열했어요' : done === 'aside' ? '따로 뒀어요' : bad.length ? '팔지 않고 따로 둬요' : !end ? `${josa(now.name, '을/를')} 봐요` : unsure.length ? '다른 사람과 함께 봐요' : '진열해도 돼요';
  const sub = done === 'out' ? '본 것을 적어 뒀어요' : done === 'aside' ? '사장님께 알리고 정해요' : bad.length ? bad.map((s) => `${s.name}: ${s.bad}`).join(', ') : !end ? `${spots.length}곳 가운데 ${left.length}곳 남았어요` : unsure.length ? `모르겠다고 한 곳: ${unsure.map((s) => s.name).join(', ')}` : `${spots.length}곳이 모두 좋아요. 회로 팔지는 따로 정해요`;
  const answer = (v: string) => { const next = { ...said, [now.name]: v }; setSaid(next); const n = spots.findIndex((s) => !next[s.name]); if (n >= 0 && v !== now.bad) setAt(n); send.reset(); };
  const again = () => { if (demo.state !== 'normal') demo.back(); setSaid({}); setAt(0); setDone(''); send.reset(); see(title); };
  const finish = (v: 'out' | 'aside') => send.go(() => { setDone(v); send.reset(); });
  return (
    <States demo={demo} thumb={thumb} more={{ some: '보는 중', good: '다 좋음', bad: '하나가 다름', unsure: '모름', out: '진열함', aside: '따로 둠' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={fish} title={say} sub={sub} />
        <Off demo={demo} text="볼 것은 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic fm-pic" viewBox="0 0 420 170" role="img" aria-label={`생선 그림. ${spots.map((s, i) => `${i + 1} ${s.name}`).join(', ')}`}><Fish />{spots.map((s, i) => <g key={s.name} className="spot" data-is={said[s.name] === s.bad ? 'bad' : i === at && !end ? 'now' : said[s.name] ? 'done' : undefined}><circle cx={s.x} cy={s.y} r="15" /><text x={s.x} y={s.y + 6} textAnchor="middle">{i + 1}</text></g>)}</svg>
        {!thumb && !done && <Chips legend={`${at + 1} ${now.name}`} all={[now.good, now.bad, UNSURE]} on={[said[now.name] ?? '']} onPick={answer} />}
        <ol className="fm-list" aria-label="본 것">{spots.map((s, i) => <li key={s.name} data-bad={said[s.name] === s.bad ? '' : undefined}><b>{s.name}</b><span>{said[s.name] ?? '아직'}</span>{!thumb && !done && said[s.name] && i !== at && <button className="wc-btn is-text" aria-label={`${s.name} 다시 보기`} onClick={() => { setAt(i); send.reset(); }}>다시</button>}</li>)}</ol>
        {!thumb && !done && end && <><Fail on={send.failed}>적지 못했어요. 본 것은 그대로 있어요</Fail>{bad.length || unsure.length ? <Go send={send} demo={keep(demo)} label="따로 뒀어요" busy="적는 중" again="다시 적기" onGo={() => finish('aside')} /> : <Go send={send} demo={keep(demo)} label="진열했어요" busy="적는 중" again="다시 적기" onGo={() => finish('out')} />}</>}
        {done && !thumb && <Btn onClick={again}>다른 상자 보기</Btn>}
        <Hush thumb={thumb}>{done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 손질 고르기 ── */

export type Prep = { name: string; note: string; dishes: string[]; /** 자를 자리의 x. 없으면 자르지 않는다. */ cuts?: number[]; /** 등이나 배를 따라 가른다 */ open?: boolean; /** 가져갈지 물을 것 */ rest: string[] };
const PREPS: Prep[] = [
  { name: '내장만 빼기', note: '머리와 꼬리는 그대로 둬요', dishes: ['찜'], rest: [] },
  { name: '토막 내기', note: '손가락 두 마디 크기로 잘라요', dishes: ['조림', '국'], cuts: [128, 188, 248, 308], rest: ['머리'] },
  { name: '반으로 펴기', note: '등을 갈라 납작하게 펴요', dishes: ['구이'], cuts: [128], open: true, rest: ['머리'] },
  { name: '살만 뜨기', note: '뼈를 발라 두 장으로 떠요', dishes: ['전'], cuts: [128, 338], open: true, rest: ['머리', '뼈'] },
];
const TAKE = '가져가요', LEAVE = '두고 가요', SALT = ['뿌려요', '안 뿌려요'];

/** 머리와 뼈를 어떻게 할지 묻고, 되물은 뒤에만 칼을 댄다. */
export function FishPrep({ thumb = false, fish = '고등어', count = 2, preps = PREPS }: P & { fish?: string; count?: number; preps?: Prep[] } = {}) {
  const [dish, setDish] = useState('');
  const [name, setName] = useState('');
  const [rest, setRest] = useState<Record<string, string>>({});
  const [salt, setSalt] = useState('');
  const [step, setStep] = useState<'pick' | 'ask' | 'cut' | 'done'>('pick');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const on = s !== 'normal' && s !== 'offline'; setDish(on ? '조림' : ''); setName(on ? preps[1].name : ''); setRest(on && s !== 'picked' ? { 머리: LEAVE } : {}); setSalt(on && s !== 'picked' ? SALT[1] : ''); setStep(s === 'ask' ? 'ask' : ['cut', 'failed'].includes(s) ? 'cut' : s === 'done' ? 'done' : 'pick'); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  const p = preps.find((x) => x.name === name), all = [...new Set(preps.flatMap((x) => x.dishes))], miss = p ? [...p.rest.filter((r) => !rest[r]), ...(salt ? [] : ['소금'])] : [];
  const line = p ? [`${fish} ${count}마리, ${p.name}`, ...p.rest.filter((r) => rest[r]).map((r) => `${josa(r, '은/는')} ${rest[r]}`), ...(salt ? [`소금은 ${salt}`] : [])].join('. ') : '';
  const say = step === 'done' ? '다 했어요' : step === 'cut' ? '이제 손질해요' : step === 'ask' ? '이렇게 하면 될까요' : p ? p.name : '어떻게 손질할까요';
  const sub = step === 'pick' ? (p ? p.note : '무엇을 해 드실지 물어봐요') : line;
  const again = () => { if (demo.state !== 'normal') demo.back(); setDish(''); setName(''); setRest({}); setSalt(''); setStep('pick'); setBad(false); send.reset(); see(title); };
  const pick = (n: string) => { setName(n); setRest({}); setBad(false); send.reset(); };
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '손질 고름', ask: '되물음', cut: '손질하는 중', done: '다 함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${fish} ${count}마리`} title={say} sub={sub} />
        <Off demo={demo} text="손질은 그대로 고를 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic fm-pic" viewBox="0 0 420 170" role="img" aria-label={p ? `${p.name}. ${p.cuts ? '점선이 자를 자리' : '자르지 않아요'}` : '생선 그림'}>
          <Fish />{rest['머리'] === LEAVE && p?.rest.includes('머리') && <path className="away" d="M50 72L88 118M66 60L112 118M84 50L122 98M106 44L126 70" />}
          {p?.cuts?.map((x) => <path key={x} className="cut" d={`M${x} 20V156`} />)}{p?.open && <path className="cut" d="M128 88H338" />}
        </svg>
        {step === 'pick' && !thumb && <div className="fw-asks">
          <Chips legend="할 요리" all={all} on={[dish]} onPick={(v) => { setDish(v); pick(preps.find((x) => x.dishes.includes(v))?.name ?? ''); }} />
          <Chips legend="손질" all={preps.map((x) => x.name)} on={[name]} onPick={pick} />
          {p?.rest.map((r) => <Chips key={r} legend={r} all={[TAKE, LEAVE]} on={[rest[r] ?? '']} onPick={(v) => { setRest({ ...rest, [r]: v }); setBad(false); }} />)}
          {p && <Chips legend="소금" all={SALT} on={[salt]} onPick={(v) => { setSalt(v); setBad(false); }} />}
        </div>}
        {step === 'pick' && !thumb && p && <>{bad && <Line icon="error" warn>{`아직 묻지 않은 것: ${miss.join(', ')}`}</Line>}<Btn main onClick={() => { if (miss.length) { setBad(true); return; } setStep('ask'); see(title); }}>손님께 되묻기</Btn></>}
        {step === 'ask' && !thumb && <><Line icon="info">자르고 나면 되돌릴 수 없어요.</Line><div className="gy-two"><Btn onClick={() => { setStep('cut'); see(title); }}>맞아요</Btn><Btn onClick={() => { setStep('pick'); see(title); }}>다시 고르기</Btn></div></>}
        {step === 'cut' && !thumb && <><Fail on={send.failed}>적지 못했어요. 손질한 생선은 드려도 돼요</Fail><Go send={send} demo={keep(demo)} label="다 했어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('done'); send.reset(); })} /></>}
        {step === 'done' && !thumb && <Btn onClick={again}>다음 손님</Btn>}
        <Hush thumb={thumb}>{step === 'pick' && p ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 원산지 푯말 ── */

export type Signed = { name: string; /** 상자에 적힌 말 그대로. 둘이면 섞인 것. 비어 있으면 적힌 것이 없다. */ from: string[]; live?: boolean; price: string; /** 원산지 글자의 pt */ pt: number };
const SIGNED: Signed[] = [{ name: '고등어', from: ['국산'], price: '한 마리 6,000원', pt: 20 }, { name: '광어', from: ['국산(완도)'], live: true, price: '1kg 38,000원', pt: 24 }, { name: '우럭', from: ['국산(통영)', '중국산'], live: true, price: '1kg 32,000원', pt: 30 }, { name: '갈치', from: [], price: '한 토막 9,000원', pt: 20 }];
/** 푯말에서 이름의 pt */
const NAME_PT = 36;

/** 적힌 말을 그대로 쓴다. 작거나 섞였거나 적힌 것이 없으면 붙이기를 보이지 않는다. */
export function OriginSign({ thumb = false, items = SIGNED, seller = '새벽수산', live = 30, least = 12 }: P & { items?: Signed[]; seller?: string; /** 살아 있는 것의 최소 pt */ live?: number; least?: number } = {}) {
  const [name, setName] = useState(items[0].name);
  const [big, setBig] = useState<string[]>([]);
  const [split, setSplit] = useState<string[]>([]);
  const [step, setStep] = useState<'look' | 'posted' | 'asked'>('look');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const i = ['small', 'big'].includes(s) ? 1 : ['mixed', 'split'].includes(s) ? 2 : ['none', 'asked'].includes(s) ? 3 : 0; setName(items[i].name); setBig(s === 'big' ? [items[1].name] : []); setSplit(s === 'split' ? [items[2].name] : []); setStep(s === 'posted' ? 'posted' : s === 'asked' ? 'asked' : 'look'); send.reset(); });
  const send = useSend(demo, title);
  const it = items.find((x) => x.name === name) ?? items[0], min = it.live ? live : Math.max(least, NAME_PT / 2), pt = big.includes(name) ? min : it.pt, none = !it.from.length, mixed = it.from.length > 1 && !split.includes(name), small = pt < min, ok = !none && !mixed && !small;
  const say = step === 'posted' ? '푯말을 붙였어요' : step === 'asked' ? '답을 기다려요' : none ? '적힌 원산지가 없어요' : mixed ? '한 수조에 섞여 있어요' : small ? '글자가 작아요' : '이대로 붙여요';
  const sub = step === 'posted' ? `${josa(name, '을/를')} 팔 수 있어요` : step === 'asked' ? `${seller}에 물어봤어요. 그동안 팔지 않아요` : none ? '짐작해서 쓰지 않아요' : mixed ? `${it.from.join(', ')}. 칸을 나눠 주세요` : small ? `원산지가 ${pt}pt예요. ${min}pt부터 돼요` : it.from.length > 1 ? '칸마다 푯말을 따로 세워요' : `원산지 ${pt}pt. ${min}pt부터 돼요`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('look'); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ small: '글자가 작음', big: '키움', mixed: '섞임', split: '칸 나눔', none: '적힌 것 없음', posted: '붙임', asked: '물어봄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={it.live ? `${name}, 살아 있는 것` : name} title={say} sub={sub} />
        <Off demo={demo} text="받아 둔 것으로 푯말을 만들 수 있어요. 붙인 것은 이어지면 보내요." />
        {step === 'look' && !thumb && <Chips legend="푯말을 붙일 생선" all={items.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); send.reset(); }} />}
        <div className="fm-signs" data-mixed={mixed ? '' : undefined}>{(none ? [''] : it.from).map((f) => <figure key={f} className="fm-sign" aria-label={`푯말. ${name}, 원산지 ${f || '적힌 것 없음'}, ${it.price}`}><b style={{ fontSize: NAME_PT }}>{name}</b><span data-small={small ? '' : undefined} style={{ fontSize: pt }}>{f || '원산지 ?'}</span><small>{it.price}</small></figure>)}</div>
        <Kv rows={[['상자에 적힌 말', none ? '없음' : it.from.join(', ')]]} />
        {!thumb && step === 'look' && <>
          {none && <><Line icon="info">팔지 않고 냉장고에 따로 둬요.</Line><Btn main onClick={() => { setStep('asked'); see(title); }}>{`${seller}에 전화하기`}</Btn></>}
          {mixed && <Btn main onClick={() => { setSplit([...split, name]); see(title); }}>칸을 나눴어요</Btn>}
          {!none && !mixed && small && <Btn main onClick={() => { setBig([...big, name]); see(title); }}>{`${min}pt로 키우기`}</Btn>}
          {ok && <><Fail on={send.failed}>적지 못했어요. 푯말은 붙여 둬도 돼요</Fail><Go send={send} demo={keep(demo)} label="푯말을 붙였어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('posted'); send.reset(); })} /></>}
        </>}
        {step !== 'look' && !thumb && <Btn onClick={again}>다른 생선 보기</Btn>}
        <Hush thumb={thumb}>{step === 'look' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 활어 수조 ── */

/** 앞에 있을수록 먼저 본다. */
export type Gauge = { name: string; unit: string; lo: number; hi: number; low: string; high: string; /** 다시 잰 값(예시) */ next: number };
const GAUGES: Gauge[] = [
  { name: '산소', unit: 'mg/L', lo: 5, hi: 9, low: '공기 펌프와 공기 돌을 봐요', high: '공기를 조금 줄여요', next: 6.2 },
  { name: '물 온도', unit: '℃', lo: 10, hi: 18, low: '냉각기 온도를 올려요', high: '냉각기를 봐요. 얼음은 봉지째 띄워요', next: 16 },
  { name: '소금기', unit: '%', lo: 2.8, hi: 3.5, low: '소금물을 조금씩 넣어요', high: '민물을 조금씩 넣어요', next: 3.1 },
];
export type Pool = { name: string; /** 재지 못했으면 null */ now: (number | null)[]; /** 뒤집힌 물고기 */ dead?: number };
const POOLS: Pool[] = [{ name: '광어 수조', now: [6.4, 15, 3.2] }, { name: '우럭 수조', now: [3.9, 21, 3.1] }, { name: '도미 수조', now: [6.1, 16, 3], dead: 1 }, { name: '조개 수조', now: [null, null, null] }];

/** 먼저 할 일 하나만 앞에 둔다. 다시 잰 값이 범위에 들어야 괜찮다고 한다. */
export function LiveTank({ thumb = false, pools = POOLS, gauges = GAUGES }: P & { pools?: Pool[]; gauges?: Gauge[] } = {}) {
  const [name, setName] = useState(pools[1].name);
  const [now, setNow] = useState<Record<string, (number | null)[]>>({});
  const [acted, setActed] = useState(false);
  const [dead, setDead] = useState<Record<string, number>>({});
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const i = s === 'ok' ? 0 : ['dead', 'failed'].includes(s) ? 2 : s === 'none' ? 3 : 1; setName(pools[i].name); setNow(s === 'warm' ? { [pools[1].name]: [6.2, 21, 3.1] } : s === 'thin' ? { [pools[1].name]: [6.2, 16, 2.3] } : {}); setActed(s === 'acted'); setDead(s === 'taken' ? { [pools[2].name]: 0 } : {}); if (s === 'taken') setName(pools[2].name); send.reset(); });
  const send = useSend(demo, title);
  const p = pools.find((x) => x.name === name) ?? pools[0], v = now[name] ?? p.now, gone = dead[name] ?? p.dead ?? 0, none = v.some((x) => x === null);
  const off = gauges.map((g, i) => ({ g, i, x: v[i] })).filter(({ g, x }) => x !== null && (x < g.lo || x > g.hi)), first = off[0], low = first && first.x! < first.g.lo;
  const say = none ? '값이 오지 않아요' : gone ? '뒤집힌 물고기부터 빼요' : first ? (acted ? `${josa(first.g.name, '을/를')} 다시 재요` : `${josa(first.g.name, '이/가')} ${low ? '낮아요' : '높아요'}`) : '범위 안이에요';
  const sub = none ? '마지막 값은 쓰지 않아요. 직접 재 주세요' : gone ? `${gone}마리. 팔지 않고 따로 둬요` : first ? (acted ? '다시 잰 값이 들어와야 끝나요' : low ? first.g.low : first.g.high) : '다음에는 두 시간 뒤에 봐요';
  const put = (x: (number | null)[]) => { setNow({ ...now, [name]: x }); setActed(false); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ ok: '범위 안', warm: '따뜻함', thin: '소금기 옅음', acted: '하고 나서', dead: '뒤집힘', taken: '빼 둠', none: '값 없음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={name} title={say} sub={sub} />
        <Off demo={demo} text="마지막에 온 값은 쓰지 않아요. 직접 재 주세요." />
        {!thumb && <Chips legend="수조" all={pools.map((x) => x.name)} on={[name]} onPick={(x) => { setName(x); setActed(false); send.reset(); }} />}
        <svg className="gy-pic fm-pic fm-tank" viewBox="0 0 420 190" role="img" aria-label={`${name}. ${first?.i === 0 ? '공기 방울이 적어요' : none ? '값을 몰라요' : '공기 방울이 올라와요'}${gone ? `. 뒤집힌 물고기 ${gone}마리` : ''}`}>
          <path className="water" d="M40 44Q75 34 110 44T180 44T250 44T320 44T380 44V172H40Z" /><path className="glass" d="M40 18V172H380V18" />
          <g transform="translate(84 58) scale(.36)"><Fish /></g><g transform={gone ? 'translate(190 96) scale(.34 -.34)' : 'translate(196 100) scale(.32)'}><Fish dull={gone > 0} /></g>
          <rect className="stone" x="336" y="158" width="26" height="12" rx="4" />{(first?.i === 0 || none ? [[349, 146]] : [[349, 146], [342, 126], [354, 108], [344, 88], [352, 66]]).map(([x, y]) => <circle key={y} className="bubble" cx={x} cy={y} r="5" />)}
        </svg>
        <ul className="fm-gauges" aria-label="잰 값">{gauges.map((g, i) => { const x = v[i], out = x !== null && (x < g.lo || x > g.hi), at = x === null ? 0 : Math.max(0, Math.min(1, (x - g.lo + (g.hi - g.lo) * 0.6) / ((g.hi - g.lo) * 2.2))); return <li key={g.name} data-out={out ? '' : undefined}><b>{g.name}</b><span>{x === null ? '?' : `${x}${g.unit}`}</span><svg viewBox="0 0 200 22" aria-hidden="true"><path className="rail" d="M6 11H194" /><path className="zone" d={`M${6 + 188 * (0.6 / 2.2)} 11H${6 + 188 * (1.6 / 2.2)}`} />{x !== null && <path className="pin" d={`M${6 + 188 * at} 1V21`} />}</svg><small>{`${g.lo}~${g.hi}${g.unit}${out ? (x! < g.lo ? '보다 낮음' : '보다 높음') : ''}`}</small></li>; })}</ul>
        {!thumb && <>
          {none && <Btn main onClick={() => put(gauges.map((g) => g.next))}>직접 쟀어요</Btn>}
          {!none && gone > 0 && <><Fail on={send.failed}>적지 못했어요. 물고기는 지금 빼 주세요</Fail><Go send={send} demo={keep(demo)} label="빼서 따로 뒀어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setDead({ ...dead, [name]: 0 }); send.reset(); })} /></>}
          {!none && !gone && first && (acted ? <Btn main onClick={() => put(v.map((x, i) => (i === first.i ? first.g.next : x)))}>{`다시 쟀어요. ${first.g.next}${first.g.unit}`}</Btn> : <Btn main onClick={() => { setActed(true); see(title); }}>했어요</Btn>)}
          {!none && !gone && off.length > 1 && <Line icon="info">{`그다음: ${off.slice(1).map((x) => x.g.name).join(', ')}`}</Line>}
        </>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 얼음 진열대 ── */

export type Bed = { name: string; /** 얼음 두께 cm */ ice: number; temp: number; /** 바로 먹는 것인데 옆에 있는 날것 */ beside?: string };
const BEDS: Bed[] = [{ name: '통생선', ice: 22, temp: 1 }, { name: '토막 생선', ice: 9, temp: 3 }, { name: '조기', ice: 21, temp: 8 }, { name: '훈제 연어', ice: 22, temp: 2, beside: '조기' }];
const WHEN = ['30분 안', '두 시간 넘게', '잘 모르겠어요'];
type Did = 'filled' | 'moved' | 'out';

/** 얼음과 생선 온도를 함께 본다. 언제부터 따뜻했는지 모르면 빼 둔다. */
export function IceBed({ thumb = false, beds = BEDS, thick = 20, limit = 5, times = WHEN }: P & { beds?: Bed[]; /** 얼음은 이만큼 깐다 */ thick?: number; limit?: number; /** 첫 번째 답만 얼음을 채워 팔 수 있다 */ times?: string[] } = {}) {
  const [at, setAt] = useState(1);
  const [when, setWhen] = useState('');
  const [did, setDid] = useState<Record<number, Did>>({});
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setAt(s === 'ok' ? 0 : ['warm', 'short', 'long', 'out'].includes(s) ? 2 : ['beside', 'moved'].includes(s) ? 3 : 1); setWhen(s === 'short' ? times[0] : s === 'long' ? times[1] : ''); setDid(s === 'filled' ? { 1: 'filled' } : s === 'moved' ? { 3: 'moved' } : s === 'out' ? { 2: 'out' } : {}); send.reset(); });
  const send = useSend(demo, title);
  const need = (b: Bed): '' | 'beside' | 'warm' | 'thin' => (b.beside ? 'beside' : b.temp > limit ? 'warm' : b.ice < thick ? 'thin' : '');
  const b = beds[at] ?? beds[0], n = need(b), d = did[at], ok = when === times[0];
  const say = d ? { filled: '얼음을 채웠어요', moved: '떼어 뒀어요', out: '빼 뒀어요' }[d] : !n ? '그대로 둬요' : n === 'beside' ? '날것과 떼어 둬요' : n === 'thin' ? '얼음을 더 깔아요' : !when ? '생선이 따뜻해요' : ok ? '얼음을 채워요' : '팔지 않고 빼 둬요';
  const sub = d ? { filled: '30분 뒤에 온도를 다시 재요', moved: '집게와 접시도 따로 써요', out: '사장님께 알리고 정해요' }[d] : !n ? `얼음 ${b.ice}cm, 생선 ${b.temp}℃` : n === 'beside' ? `바로 먹는 것이 ${b.beside} 옆에 있어요` : n === 'thin' ? `지금 ${b.ice}cm예요. ${thick}cm까지 깔아요` : !when ? `지금 ${b.temp}℃예요. ${limit}℃까지 둬요` : ok ? '채우고 30분 뒤에 다시 재요' : when === times[2] ? '언제부터 따뜻했는지 몰라요' : '다시 차가워져도 팔지 않아요';
  const to: Did = n === 'beside' ? 'moved' : n === 'warm' && !ok ? 'out' : 'filled';
  return (
    <States demo={demo} thumb={thumb} more={{ ok: '그대로', warm: '따뜻함', short: '조금 따뜻함', long: '오래 따뜻함', beside: '날것 옆', filled: '채움', moved: '떼어 둠', out: '빼 둠' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`얼음 진열대 ${b.name} 칸`} title={say} sub={sub} />
        <Off demo={demo} text="칸은 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        <fieldset className="bu-case fm-beds"><legend>칸</legend>{beds.map((x, i) => { const w = did[i] ? '' : need(x), ice = did[i] === 'filled' ? thick : x.ice, h = Math.min(44, (ice / thick) * 38); return <button key={x.name} type="button" tabIndex={thumb ? -1 : undefined} aria-pressed={at === i} data-hot={w ? '' : undefined} onClick={thumb ? undefined : () => { setAt(i); setWhen(''); send.reset(); }}><b>{x.name}</b><svg viewBox="0 0 150 84" aria-hidden="true">{did[i] !== 'out' && <g transform={`translate(20 ${66 - h - 26}) scale(.26 .18)`}><path className="fish" d={BODY} /></g>}<path className="ice" d={`M8 ${74 - h}l11 -5l11 5l11 -5l11 5l11 -5l11 5l11 -5l11 5l11 -5l11 5l11 -5l11 5V74H8Z`} /><path className="want" d="M2 36H148" /><path className="tray" d="M4 30V78H146V30" /></svg><span>{`얼음 ${ice}cm, ${x.temp}℃`}</span><small>{did[i] ? { filled: '채웠어요', moved: '떼어 뒀어요', out: '빼 뒀어요' }[did[i]] : { '': '그대로', beside: '날것 옆', warm: `${limit}℃ 넘음`, thin: '얼음이 얇음' }[w]}</small></button>; })}</fieldset>
        {!thumb && !d && n === 'warm' && <Chips legend="언제부터 따뜻했나요" all={times} on={[when]} onPick={(v) => { setWhen(v); send.reset(); }} />}
        {!thumb && !d && n && (n !== 'warm' || when) && <><Fail on={send.failed}>적지 못했어요. 할 일은 지금 해 주세요</Fail><Go send={send} demo={keep(demo)} label={{ filled: '얼음을 채웠어요', moved: '떼어 뒀어요', out: '빼 뒀어요' }[to]} busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setDid({ ...did, [at]: to }); send.reset(); })} /></>}
        <Line icon="info">푯말은 생선에 꽂지 않고 옆에 세워요.</Line>
        <Hush thumb={thumb}>{d ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 조개 해감 ── */

export type Clam = { name: string; /** 어둡게 두는 분 */ minutes: number };
const CLAMS: Clam[] = [{ name: '바지락', minutes: 360 }, { name: '꼬막', minutes: 90 }, { name: '가리비', minutes: 40 }];
const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);
const clock = (m: number) => { const h = Math.floor(m / 60) % 24; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m % 60 ? ` ${m % 60}분` : ''}`; };

/** 시간이 끝나도 골라낸 뒤에만 담는다. */
export function ShellPurge({ thumb = false, clams = CLAMS, salt = 30, from = 540, quick = 10 }: P & { clams?: Clam[]; /** 물 1L에 넣는 소금 g */ salt?: number; /** 지금 시각(분) */ from?: number; /** 예제에서 1초에 흐르는 분 */ quick?: number } = {}) {
  const [name, setName] = useState(clams[0].name);
  const [litre, setLitre] = useState(3);
  const [step, setStep] = useState<'mix' | 'dark' | 'open' | 'sort' | 'done'>('mix');
  const [past, setPast] = useState(0);
  const [out, setOut] = useState({ broken: 0, open: 0 });
  const [seen, setSeen] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const c = clams.find((x) => x.name === name) ?? clams[0], left = Math.max(0, c.minutes - past);
  const demo = useDemoState((s) => { setName(clams[0].name); setLitre(3); setStep(['dark', 'half'].includes(s) ? 'dark' : s === 'open' ? 'open' : ['ready', 'sort', 'failed'].includes(s) ? 'sort' : s === 'done' ? 'done' : 'mix'); setPast(['half', 'open'].includes(s) ? clams[0].minutes / 2 : ['ready', 'sort', 'failed', 'done'].includes(s) ? clams[0].minutes : 0); setOut(['sort', 'failed', 'done'].includes(s) ? { broken: 2, open: 3 } : { broken: 0, open: 0 }); setSeen(['sort', 'failed', 'done'].includes(s)); send.reset(); });
  const send = useSend(demo, title);
  useEffect(() => { if (thumb || step !== 'dark' || demo.state === 'dark' || demo.state === 'half') return; const t = setInterval(() => setPast((x) => x + quick), 1000); return () => clearInterval(t); }, [thumb, step, demo.state, quick]);
  useEffect(() => { if (step === 'dark' && past >= c.minutes) { setStep('sort'); setSeen(false); } }, [step, past, c.minutes]);
  const gone = out.broken + out.open;
  const say = step === 'mix' ? `소금 ${comma(litre * salt)}g을 넣어요` : step === 'dark' ? `${span(left)} 남았어요` : step === 'open' ? '다시 덮어 주세요' : step === 'sort' ? '골라내요' : '담아도 돼요';
  const sub = step === 'mix' ? `물 ${litre}L에 녹여요. ${josa(name, '은/는')} ${span(c.minutes)} 둬요` : step === 'dark' ? `${clock(from + c.minutes)}에 끝나요. 어두워야 모래를 뱉어요` : step === 'open' ? `${span(left)} 남았어요. 이어서 재요` : step === 'sort' ? '깨진 것과 두드려도 닫히지 않는 것을 버려요' : `골라낸 것 ${gone}개는 버렸어요`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('mix'); setPast(0); setOut({ broken: 0, open: 0 }); setSeen(false); send.reset(); see(title); };
  const count = (k: 'broken' | 'open', label: string) => <li><b>{label}</b><button className="wc-btn is-outline" aria-label={`${label} 하나 빼기`} disabled={!out[k]} onClick={() => setOut({ ...out, [k]: out[k] - 1 })}>−</button><output aria-label={label}>{out[k]}</output><button className="wc-btn is-outline" aria-label={`${label} 하나 더하기`} onClick={() => { setOut({ ...out, [k]: out[k] + 1 }); setSeen(true); }}>+</button></li>;
  const dark = step === 'dark';
  return (
    <States demo={demo} thumb={thumb} more={{ dark: '덮음', half: '반쯤', open: '덮개 엶', ready: '시간 끝', sort: '골라냄', done: '담음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 해감`} title={say} sub={sub} />
        <Off demo={demo} text="시간은 이 기기에서 그대로 재요." />
        <svg className="gy-pic fm-pic fm-bowl" viewBox="0 0 420 180" role="img" aria-label={dark ? '덮은 그릇' : `${josa(name, '이/가')} 담긴 그릇`}>
          <path className="water" d="M84 62H336L312 156Q308 166 296 166H124Q112 166 108 156Z" /><path className="glass" d="M70 40H350M78 40L108 156Q112 166 124 166H296Q308 166 312 156L342 40" />
          {[[140, 140], [184, 146], [228, 140], [272, 146], [162, 112], [208, 116], [252, 110]].map(([x, y], i) => <g key={i} className="shell" transform={`translate(${x} ${y})`}><path d="M-20 8Q-18 -16 0 -16T20 8Q0 18 -20 8Z" /><path className="rib" d="M0 -14V11M-9 -11L-6 10M9 -11L6 10" />{step === 'sort' && i === 5 && <path className="cut" d="M-14 -14L14 12" />}</g>)}
          {dark && <><path className="lid" d="M64 26H356V48H64Z" /><path className="cloth" d="M64 48V124Q100 140 136 124T210 124T284 124T356 124V48Z" /><rect className="done" x="96" y="78" width={228 * (past / c.minutes)} height="14" rx="7" /><rect className="todo" x="96" y="78" width="228" height="14" rx="7" /></>}
        </svg>
        {!thumb && step === 'mix' && <div className="fw-asks"><Chips legend="조개" all={clams.map((x) => x.name)} on={[name]} onPick={setName} /><Chips legend="물" all={['2L', '3L', '5L']} on={[`${litre}L`]} onPick={(v) => setLitre(parseInt(v, 10))} /></div>}
        {!thumb && step === 'mix' && <Btn main onClick={() => { setStep('dark'); setPast(0); see(title); }}>어둡게 덮었어요</Btn>}
        {!thumb && dark && <Btn onClick={() => { setStep('open'); see(title); }}>덮개를 열었어요</Btn>}
        {!thumb && step === 'open' && <Btn main onClick={() => { if (demo.state !== 'normal') demo.back(); setStep('dark'); setPast(past); see(title); }}>다시 덮었어요</Btn>}
        {!thumb && step === 'sort' && <><ul className="fm-count" aria-label="골라낸 것">{count('broken', '깨진 것')}{count('open', '안 닫히는 것')}</ul>{!seen && <Btn onClick={() => setSeen(true)}>다 두드려 봤고 버릴 것이 없어요</Btn>}{seen && <><Fail on={send.failed}>적지 못했어요. 담는 것은 해도 돼요</Fail><Go send={send} demo={keep(demo)} label="골라내고 담았어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('done'); send.reset(); })} /></>}</>}
        {!thumb && step === 'done' && <Btn onClick={again}>다른 조개 해감하기</Btn>}
        <Hush thumb={thumb}>{step === 'mix' ? `${say}. ${sub}` : step === 'sort' ? '시간이 끝났어요. 골라내요' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 몸길이 재기 ── */

export type Kind = { name: string; /** 이 크기 이하는 팔지 않는다. 없으면 적힌 것이 없다. */ min?: number; /** 항문까지 잰다 */ vent?: boolean; /** 처음 잰 값(예시) */ cm: number; /** 쉬는 때 */ rest?: string; /** 쉬는 때에 잡혔으면 잡은 날 */ caught?: string };
const KINDS: Kind[] = [{ name: '광어', min: 35, cm: 33 }, { name: '우럭', min: 23, cm: 27 }, { name: '갈치', min: 18, vent: true, cm: 22 }, { name: '냉동 고등어', min: 21, cm: 28, rest: '4월 1일~30일', caught: '4월 12일' }, { name: '삼치', cm: 40 }];

/** 어디를 재는지 보이고, 정한 크기와 같으면 넘은 것으로 보지 않는다. */
export function CatchSize({ thumb = false, kinds = KINDS, seller = '새벽수산', checked = '2026년 12월 29일', max = 60 }: P & { kinds?: Kind[]; seller?: string; /** 규칙을 확인한 날 */ checked?: string; max?: number } = {}) {
  const [name, setName] = useState(kinds[0].name);
  const [cm, setCm] = useState(kinds[0].cm);
  const [step, setStep] = useState<'look' | 'asked' | 'done'>('look');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const i = ({ over: 1, failed: 1, done: 1, vent: 2, rest: 3, none: 4 } as Record<string, number>)[s] ?? 0; setName(kinds[i].name); setCm(s === 'same' ? kinds[0].min! : kinds[i].cm); setStep(s === 'asked' ? 'asked' : s === 'done' ? 'done' : 'look'); send.reset(); });
  const send = useSend(demo, title);
  const k = kinds.find((x) => x.name === name) ?? kinds[0], none = k.min === undefined, small = !none && cm <= k.min!, no = small || !!k.caught, X = (v: number) => 30 + (v / max) * 360;
  const say = step === 'asked' ? '답을 기다려요' : step === 'done' ? '적어 뒀어요' : k.caught ? '쉬는 때에 잡혔어요' : none ? '적힌 크기가 없어요' : small ? '팔지 않아요' : '정한 크기보다 커요';
  const sub = step === 'asked' ? `${seller}에 물어봤어요. 그동안 팔지 않아요` : step === 'done' ? `${name} ${cm}cm` : k.caught ? `잡은 날 ${k.caught}, 쉬는 때 ${k.rest}` : none ? '다른 규칙이 있는지 사장님께 물어봐요' : small ? `${cm}cm예요. ${k.min}cm를 넘어야 해요` : `${cm}cm예요. ${k.min}cm를 넘었어요`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setStep('look'); send.reset(); see(title); };
  const end = X(cm), w = (end - 30) / 364;
  return (
    <States demo={demo} thumb={thumb} more={{ same: '딱 그 크기', over: '넘음', vent: '항문까지', rest: '쉬는 때', none: '적힌 것 없음', asked: '물어봄', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}의 몸길이`} title={say} sub={sub} />
        <Off demo={demo} text={`${checked}에 받아 둔 크기로 견줘요. 그 뒤에 바뀌었을 수 있어요.`} />
        {step === 'look' && !thumb && <Chips legend="생선" all={kinds.map((x) => x.name)} on={[name]} onPick={(v) => { setName(v); setCm(kinds.find((x) => x.name === v)!.cm); send.reset(); }} />}
        <svg className="gy-pic fm-pic fm-size" viewBox="0 0 420 200" role="img" aria-label={`주둥이에서 ${k.vent ? '항문' : '꼬리 끝'}까지 ${cm}cm${none ? '' : `, 정한 크기 ${k.min}cm`}`}>
          {k.vent ? <><path className="fish" d={`M30 84Q44 62 74 62H${end}L412 78L${end} 100H74Q44 104 30 84Z`} /><circle className="eye" cx="54" cy="78" r="6" /><path className="edge" d="M80 64Q90 82 80 98" /><circle className="hole" cx={end} cy="99" r="5" /></> : <g transform={`translate(${30 - 30 * w} ${88 - 88 * Math.min(w, 0.9)}) scale(${w} ${Math.min(w, 0.9)})`}><Fish /></g>}
          <path className="span" d={`M30 24V128M${end} 24V128M30 32H${end}`} /><text x={(30 + end) / 2} y="22" textAnchor="middle">{cm}cm</text>
          <path className="ruler" d="M16 132H404V168H16Z" />{Array.from({ length: max / 5 + 1 }, (_, i) => <path key={i} className="tick" d={`M${X(i * 5)} 132V${i % 2 ? 142 : 150}`} />)}{Array.from({ length: max / 10 + 1 }, (_, i) => <text key={i} className="no" x={X(i * 10)} y="164" textAnchor="middle">{i * 10}</text>)}
          {!none && <><path className="min" d={`M${X(k.min!)} 120V176`} /><text x={X(k.min!)} y="194" textAnchor="middle">{k.min}cm</text></>}
        </svg>
        <p className="wc-muted">{k.vent ? '꼬리가 잘 끊어져서 주둥이부터 항문까지 재요.' : '주둥이부터 꼬리지느러미 끝까지 재요.'}</p>
        {step === 'look' && !thumb && <label className="fm-range">잰 길이 <output>{cm}cm</output><input type="range" min={5} max={max - 5} step={0.5} value={cm} aria-valuetext={`${cm}cm`} onChange={(e) => { setCm(Number(e.target.value)); send.reset(); }} /></label>}
        {step === 'look' && !thumb && (no ? <><Line icon="info">다른 것과 섞지 않고 따로 둬요.</Line><Btn main onClick={() => { setStep('asked'); see(title); }}>{`${seller}에 전화하기`}</Btn></> : !none ? <><Fail on={send.failed}>적지 못했어요. 잰 값은 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label="잰 길이 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('done'); send.reset(); })} /></> : null)}
        {!none && <p className="wc-muted">크기와 때는 {checked}에 확인했어요.</p>}
        {step !== 'look' && !thumb && <Btn onClick={again}>다른 생선 재기</Btn>}
        <Hush thumb={thumb}>{step === 'look' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 횟감 도마 ── */

const TURNS: [string, string][] = [['흐르는 물에 씻어요', '수돗물로 두세 번 씻어요. 바닷물로 헹구지 않아요'], ['내장을 빼요', '손질 도마와 손질 칼을 써요'], ['도마와 칼, 장갑을 바꿔요', '손도 비누로 씻어요'], ['회를 떠요', '횟감 도마에서만 떠요']];
const SWAP = 2;

/** 도마와 칼을 바꾼 뒤에만 회를 뜬다. 자격이 있어야 하는 생선에는 차례를 보이지 않는다. */
export function RawBoard({ thumb = false, fishes = ['광어', '우럭', '복어'], licensed = ['복어'], turns = TURNS, chef = '김바다', at = '오후 2시 10분', by = '오후 4시 10분', note = '간이 좋지 않거나 면역이 약한 분은 날것을 드시지 마세요' }: P & { fishes?: string[]; /** 자격이 있는 사람만 만지는 생선 */ licensed?: string[]; turns?: [string, string][]; chef?: string; at?: string; by?: string; note?: string } = {}) {
  const [fish, setFish] = useState(fishes[0]);
  const [n, setN] = useState(0);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setFish(['licence', 'called'].includes(s) ? licensed[0] : fishes[0]); setN(({ gut: 1, swap: 2, touched: 2, slice: 3, failed: 3, done: 3 } as Record<string, number>)[s] ?? 0); setTouched(s === 'touched'); setDone(s === 'done'); setCalled(s === 'called'); send.reset(); });
  const send = useSend(demo, title);
  const lock = licensed.includes(fish), last = n === turns.length - 1, raw = n > SWAP;
  const say = lock ? (called ? `${chef} 님을 기다려요` : '여기서 손질하지 않아요') : done ? '회를 다 떴어요' : touched ? '도마와 칼부터 바꿔요' : turns[n][0];
  const sub = lock ? (called ? '그동안 만지지 않고 따로 둬요' : '자격이 있는 사람만 만져요. 독은 끓여도 남아요') : done ? `${at}에 떴어요` : touched ? '다른 것을 만졌으면 처음처럼 바꿔요' : `${n + 1}/${turns.length}. ${turns[n][1]}`;
  const again = () => { if (demo.state !== 'normal') demo.back(); setFish(fishes[0]); setN(0); setTouched(false); setDone(false); setCalled(false); send.reset(); see(title); };
  const next = () => { setN(n + 1); setTouched(false); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ gut: '내장 빼기', swap: '바꾸기', slice: '회 뜨기', touched: '다른 것 만짐', done: '다 뜸', licence: '자격 필요', called: '부름' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`회로 드릴 ${fish}`} title={say} sub={sub} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 적은 것은 이어지면 보내요." />
        {!thumb && !done && n === 0 && !called && <Chips legend="생선" all={fishes} on={[fish]} onPick={(v) => { setFish(v); send.reset(); }} />}
        {!lock && <svg className="gy-pic fm-pic fm-boards" viewBox="0 0 420 180" role="img" aria-label={raw ? '횟감 도마를 쓰는 중' : '손질 도마를 쓰는 중'}>
          {[0, 1].map((i) => { const on = raw === (i === 1); return <g key={i} transform={`translate(${i * 208} 0)`} data-on={on ? '' : undefined}><rect className="board" x="12" y="14" width="186" height="118" rx="12" />{!i && <path className="mark" d="M20 34L38 16M20 56L60 16M20 78L82 16M128 130L196 62M150 130L196 84M172 130L196 106" />}<circle className="hang" cx="180" cy="32" r="7" />{on && (i ? <g className="meat">{[44, 72, 100, 128].map((x) => <path key={x} d={`M${x} 60h20l8 34h-20Z`} />)}</g> : <g transform="translate(38 36) scale(.32)"><Fish /></g>)}<text x="105" y="160" textAnchor="middle">{i ? '횟감 도마' : '손질 도마'}</text></g>; })}
        </svg>}
        {!lock && !done && <ol className="bu-steps" aria-label="차례">{turns.map(([t], i) => <li key={t} data-is={i < n ? 'done' : i === n ? 'now' : undefined}>{t}<small>{i < n ? '했어요' : i === n ? '지금' : '다음'}</small></li>)}</ol>}
        {!lock && !done && !thumb && !last && <Btn main onClick={next}>{n === SWAP ? '모두 바꿨어요' : '했어요'}</Btn>}
        {!lock && !done && !thumb && last && <><Btn onClick={() => { setN(SWAP); setTouched(true); see(title); }}>다른 것을 만졌어요</Btn><Fail on={send.failed}>적지 못했어요. 뜬 때를 종이에 적어 주세요</Fail><Go send={send} demo={keep(demo)} label="다 떴어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setDone(true); send.reset(); })} /></>}
        {done && !lock && <div className="bu-label"><strong>{fish} 회</strong><Kv rows={[['뜬 때', at], ['드실 때', `${by}까지`]]} /><span>{note}</span></div>}
        {lock && !called && !thumb && <Btn main onClick={() => { setCalled(true); see(title); }}>{`${chef} 조리사 부르기`}</Btn>}
        {(done || called) && !thumb && <Btn onClick={again}>다른 생선 뜨기</Btn>}
        <Hush thumb={thumb}>{lock && !called ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

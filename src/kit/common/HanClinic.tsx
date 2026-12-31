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
import './studycafe.css';
import './gosiwon.css';
import './hanclinic.css';

/*
 * WSDS 1.60.0 한의원 8종.
 * 사람과 처방, 무게와 시간은 지어낸 예시다. 진짜 처방으로 쓸 수 없다. 시간과 폭, 물어볼 것은 한의원이 정하고 앱이 넘긴다.
 * 화면은 병을 가리거나 약을 고르지 않는다. 정할 일은 의사에게 넘긴다. 119에 저절로 전화하지 않는다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main, off }: { children: ReactNode; onClick: () => void; main?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ no, thumb }: { no: string; thumb: boolean }) => <a className="wc-btn is-danger tw-start" href={`tel:${no}`} tabIndex={thumb ? -1 : undefined} onClick={(e) => e.preventDefault()}>{no}에 전화</a>;
const Count = ({ name, n, max, unit, thumb, onSet }: { name: string; n: number; max: number; unit: string; thumb: boolean; onSet: (n: number) => void }) => <span className="km-count" role="group" aria-label={name}><button aria-label={`${name} 하나 빼기`} disabled={n <= 0} tabIndex={thumb ? -1 : undefined} onClick={() => onSet(n - 1)}>−</button><b aria-live="polite">{n}{unit}</b><button aria-label={`${name} 하나 더하기`} disabled={n >= max} tabIndex={thumb ? -1 : undefined} onClick={() => onSet(n + 1)}>+</button></span>;
/** 등을 위에서 본 그림. 침과 부항이 함께 쓴다. */
const Back = () => <path className="km-body" d="M192 12h36v24q8 10 44 14q28 6 34 40l10 86h-24l-12-62v112H140V114l-12 62h-24l10-86q6-34 34-40q36-4 44-14z" />;

/* ── 침 세기 ── */

export type NeedleSpot = { name: string; put: number; x: number; y: number };
const NEEDLES: NeedleSpot[] = [
  { name: '목', put: 4, x: 210, y: 40 },
  { name: '어깨', put: 6, x: 160, y: 80 },
  { name: '등', put: 6, x: 240, y: 118 },
  { name: '허리', put: 4, x: 190, y: 182 },
];
const HIDING = ['머리카락 속', '옷과 수건 밑', '침대 틈', '바닥'];
type NeedleStep = 'count' | 'look' | 'doctor' | 'called' | 'saved';

/** 놓은 수, 뺀 수, 봉투 수가 모두 같을 때만 다 뺐다고 쓴다. 모자란 수를 고쳐 맞추지 않는다. */
export function NeedleCount({ thumb = false, spots = NEEDLES, packs = 20, places = HIDING }: P & { spots?: NeedleSpot[]; /** 뜯은 빈 봉투 */ packs?: number; places?: string[] } = {}) {
  const first = () => spots.map((s, i) => (i === spots.length - 1 ? 0 : i === spots.length - 2 ? s.put - 1 : s.put));
  const [out, setOut] = useState<number[]>(first);
  const [bags, setBags] = useState(packs);
  const [spare, setSpare] = useState(0);
  const [step, setStep] = useState<NeedleStep>('count');
  const [at, setAt] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const all = spots.map((s) => s.put), oneShort = all.map((n, i) => (i === spots.length - 2 ? n - 1 : n));
  const demo = useDemoState((s) => { setOut(['matched', 'failed', 'saved', 'packs'].includes(s) ? all : ['short', 'look', 'doctor', 'called'].includes(s) ? oneShort : first()); setBags(packs + (s === 'packs' ? 1 : 0)); setSpare(0); setStep((({ look: 'look', doctor: 'doctor', called: 'called', saved: 'saved' }) as Record<string, NeedleStep>)[s] ?? 'count'); setAt(0); send.reset(); });
  const send = useSend(demo, title);
  const put = all.reduce((a, b) => a + b, 0), took = out.reduce((a, b) => a + b, 0), left = put - took, more = bags - put - spare;
  const gone = spots.filter((s, i) => out[i] < s.put).map((s) => s.name).join(', ');
  const done = !left && !more, lost = left || more;
  const say = step === 'saved' ? '적었어요' : done ? `${put}개를 모두 뺐어요` : step === 'look' ? `${josa(places[at], '을/를')} 봐요` : step === 'doctor' ? '의사를 불러요' : step === 'called' ? '누운 채로 기다려요' : left ? `아직 ${left}개 남았어요` : `봉투가 ${more}개 많아요`;
  const sub = step === 'saved' ? '이제 일어나 옷을 입어도 돼요' : done ? `놓은 침, 뺀 침, 봉투가 모두 ${put}개예요` : step === 'look' ? '손으로 쓸지 않고 눈으로 먼저 봐요' : step === 'doctor' ? `${lost}개를 못 찾았어요. 수를 고쳐 맞추지 않아요` : step === 'called' ? '못 찾은 자리를 의사에게 말해요' : left ? `${gone}에 남아 있어요. 아직 일어나지 않아요` : '떨어뜨리거나 쓰지 않은 침이 있나요?';
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setOut(out); setBags(bags); setSpare(spare); setStep(step); setAt(at); } f(); send.reset(); if (move) see(title); };
  const found = () => go(() => { if (left) { const i = spots.findIndex((s, k) => out[k] < s.put); setOut(out.map((n, k) => (k === i ? n + 1 : n))); if (left === 1 && !more) setStep('count'); } else { setSpare(spare + 1); if (more === 1) setStep('count'); } });
  const counting = step === 'count' && !done;
  return (
    <States demo={demo} thumb={thumb} more={{ short: '하나 모자람', packs: '봉투가 많음', look: '찾기', doctor: '못 찾음', called: '의사 기다림', matched: '다 뺌', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`놓은 침 ${put}개, 뺀 침 ${took}개, 빈 봉투 ${bags}개`} title={say} sub={sub} big={['look', 'doctor'].includes(step) && !done} />
        <Off demo={demo} text="세는 일은 그대로 할 수 있어요. 이어지면 적어요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 236" role="img" aria-label={`등 그림. ${spots.map((s, i) => `${s.name} ${s.put - out[i] ? `${s.put - out[i]}개 남음` : '모두 뺌'}`).join(', ')}`}>
          <Back />
          {spots.map((s, i) => { const n = s.put - out[i]; return <g key={s.name}><circle className={n ? 'km-spot is-left' : 'km-spot'} cx={s.x} cy={s.y} r="17" />{n ? <text className="km-in" x={s.x} y={s.y + 7} textAnchor="middle">{n}</text> : <path className="gs-tick" d={`M${s.x - 7} ${s.y}L${s.x - 2} ${s.y + 6}L${s.x + 8} ${s.y - 6}`} />}</g>; })}
        </svg>
        <ul className="km-rows" aria-label="자리마다 센 수">{spots.map((s, i) => <li key={s.name} data-left={out[i] < s.put ? '' : undefined}><span><b>{s.name}</b><small>{`놓음 ${s.put}개`}</small></span>{!thumb && counting ? <Count name={`${s.name}에서 뺀 침`} n={out[i]} max={s.put} unit="개" thumb={thumb} onSet={(n) => go(() => setOut(out.map((v, k) => (k === i ? n : v))), false)} /> : <span>{`뺌 ${out[i]}개`}</span>}</li>)}</ul>
        {!thumb && counting && (left ? <Btn onClick={() => go(() => { setStep('look'); setAt(0); })}>더는 안 보여요. 찾기</Btn> : <div className="gy-two"><Btn main onClick={found}>안 쓴 침을 찾았어요</Btn><Btn onClick={() => go(() => { setStep('look'); setAt(0); })}>모르겠어요</Btn></div>)}
        {!thumb && step === 'look' && !done && <div className="gy-two"><Btn main onClick={found}>찾았어요</Btn><Btn onClick={() => go(() => { if (at + 1 < places.length) setAt(at + 1); else setStep('doctor'); })}>없어요</Btn></div>}
        {!thumb && step === 'doctor' && !done && <Btn main onClick={() => go(() => setStep('called'))}>불렀어요</Btn>}
        {!thumb && step === 'called' && !done && <Btn onClick={found}>찾았어요</Btn>}
        {!thumb && step !== 'saved' && done && <><Fail on={send.failed}>적지 못했어요. 센 수는 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label={`${put}개 모두 뺐다고 적기`} busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('saved')))} /></>}
        {!thumb && step === 'saved' && <Btn onClick={() => go(() => { setStep('count'); setOut(first()); setBags(packs); setSpare(0); })}>다음 사람</Btn>}
        {step !== 'saved' && <p className="wc-muted">빈 봉투는 끝날 때까지 버리지 않아요</p>}
        <Hush thumb={thumb}>{step === 'count' && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 뜸 지켜보기 ── */

type MoxaStep = 'before' | 'ask' | 'off' | 'skin' | 'burn' | 'ash' | 'done' | 'not';

/** 뜨겁다고 하면 까닭을 묻지 않고 떼기부터 보인다. 답이 없어도 뗀다. */
export function MoxaWatch({ thumb = false, spot = '오른 무릎', total = 12, every = 3, from = 3, numb = false }: P & { spot?: string; /** 모두 몇 분 */ total?: number; /** 몇 분마다 묻나 */ every?: number; /** 지난 분 */ from?: number; /** 느낌이 둔하다고 한 자리 */ numb?: boolean } = {}) {
  const [dull, setDull] = useState(numb);
  const [step, setStep] = useState<MoxaStep>(numb ? 'before' : 'ask');
  const [min, setMin] = useState(from);
  const [why, setWhy] = useState<'time' | 'hot' | 'quiet' | 'red'>('time');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const d = numb || ['before', 'look', 'not'].includes(s); setDull(d); setStep((({ before: 'before', look: 'ask', hot: 'off', quiet: 'off', time: 'off', skin: 'skin', burn: 'burn', ash: 'ash', failed: 'ash', done: 'done', not: 'not' }) as Record<string, MoxaStep>)[s] ?? (numb ? 'before' : 'ask')); setMin(s === 'time' ? total : from); setWhy(s === 'hot' ? 'hot' : s === 'quiet' ? 'quiet' : 'time'); send.reset(); });
  const send = useSend(demo, title);
  const say = { before: '의사에게 먼저 물어요', ask: dull ? '피부를 눈으로 봐요' : '뜨거운지 물어요', off: why === 'time' ? '시간이 됐어요. 떼요' : '지금 떼요', skin: '피부를 봐요', burn: '흐르는 찬물로 식혀요', ash: '불이 꺼졌는지 봐요', done: '끝났어요', not: '올리지 않아요' }[step];
  const sub = { before: '느낌이 둔한 자리예요. 올려도 되는지 의사가 정해요', ask: dull ? '느낌이 둔해 뜨거운 줄 모를 수 있어요' : '참으면 더 좋은 것이 아니라고 말해 줘요', off: { time: `${total}분을 채웠어요`, hot: '까닭은 나중에 물어요', quiet: '답이 없는 것은 괜찮다는 뜻이 아니에요', red: '시간이 남았어도 떼요' }[why], skin: '붉기만 한지, 부었거나 물집이 있는지 봐요', burn: '20분 넘게 식혀요. 물집은 터뜨리지 않아요', ash: '연기가 나지 않을 때까지 두고 가지 않아요', done: `${min}분 동안 올렸어요`, not: '의사가 다른 길을 정해요' }[step];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setDull(dull); setStep(step); setMin(min); setWhy(why); } f(); send.reset(); see(title); };
  const fine = () => go(() => { const n = Math.min(total, min + every); setMin(n); if (n >= total) { setWhy('time'); setStep('off'); } });
  const off = (w: typeof why) => go(() => { setWhy(w); setStep('off'); });
  const x = (n: number) => 20 + (n / total) * 380, asks = Array.from({ length: Math.floor((total - 1) / every) }, (_, i) => (i + 1) * every);
  const burning = ['ask', 'off'].includes(step);
  return (
    <States demo={demo} thumb={thumb} more={{ hot: '뜨거움', quiet: '답 없음', time: '시간 됨', before: '느낌이 둔함', look: '눈으로 보기', skin: '피부 보기', burn: '덴 것 같음', ash: '불 끄기', done: '끝', not: '올리지 않음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={burning ? `${spot}, ${total}분 가운데 ${min}분 지남` : spot} title={say} sub={sub} big={(step === 'off' && why !== 'time') || step === 'burn'} />
        <Off demo={demo} text="시간은 이 기기가 세요. 적은 것은 이어지면 보내요." />
        {!['before', 'not'].includes(step) && <svg className="gy-pic pr-pic" viewBox="0 0 420 96" role="img" aria-label={`${total}분 가운데 ${min}분 지남. ${every}분마다 물음`}>
          <rect className="used" x="20" y="22" width="380" height="24" rx="3" /><rect className="left" x="20" y="22" width={x(min) - 20} height="24" rx="3" />
          {asks.map((n) => <g key={n}><circle className={n < min ? 'km-asked' : n === min && step === 'ask' ? 'km-asked is-now' : 'km-asked is-next'} cx={x(n)} cy="34" r={n === min && step === 'ask' ? 16 : 10} /><text x={x(n)} y="80" textAnchor="middle" className={n === min ? undefined : 'dim'}>{n}분</text></g>)}
        </svg>}
        {!thumb && step === 'before' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('ask'))}>올려도 된대요</Btn><Btn onClick={() => go(() => setStep('not'))}>안 된대요</Btn></div>}
        {!thumb && step === 'ask' && <><Btn main onClick={() => off(dull ? 'red' : 'hot')}>{dull ? '붉게 부었어요' : '뜨겁대요'}</Btn><div className="gy-two"><Btn onClick={fine}>{dull ? '그대로예요' : '괜찮대요'}</Btn>{!dull && <Btn onClick={() => off('quiet')}>답이 없어요</Btn>}</div></>}
        {!thumb && step === 'off' && <Btn main onClick={() => go(() => setStep('skin'))}>뗐어요</Btn>}
        {!thumb && step === 'skin' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('ash'))}>조금 붉기만 해요</Btn><Btn onClick={() => go(() => setStep('burn'))}>부었거나 물집이 있어요</Btn></div>}
        {!thumb && step === 'burn' && <Btn main onClick={() => go(() => setStep('ash'))}>식히면서 의사를 불렀어요</Btn>}
        {!thumb && step === 'ash' && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="불이 꺼진 것을 봤어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('done')))} /></>}
        {!thumb && ['done', 'not'].includes(step) && <Btn onClick={() => go(() => { setStep(numb ? 'before' : 'ask'); setDull(numb); setMin(from); })}>처음으로</Btn>}
        {burning && <Line icon="info">불이 있는 동안 곁을 비우지 않아요. 연기가 나가게 바람을 틀어요.</Line>}
        <Hush thumb={thumb}>{step === 'off' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 부항 떼는 때 ── */

export type Cup = { name: string; min: number; x: number; y: number };
const CUPS: Cup[] = [
  { name: '왼 어깨', min: 8, x: 168, y: 82 },
  { name: '오른 어깨', min: 7, x: 252, y: 82 },
  { name: '왼 등', min: 5, x: 168, y: 136 },
  { name: '오른 등', min: 5, x: 252, y: 136 },
  { name: '허리', min: 4, x: 210, y: 186 },
];
const CUP_ASK = ['피를 묽게 하는 약', '얇거나 다친 피부', '임신', '느낌이 둔한 자리'];
type CupStep = 'ask' | 'hold' | 'on' | 'skin' | 'blister' | 'blood' | 'not';

/** 가장 오래 붙인 컵부터 뗀다. 피가 난 컵은 버리는 통으로만 보낸다. */
export function CupTime({ thumb = false, cups = CUPS, asks = CUP_ASK, limit = 7 }: P & { cups?: Cup[]; asks?: string[]; /** 이 분이 되면 뗀다 */ limit?: number } = {}) {
  const [step, setStep] = useState<CupStep>('ask');
  const [yes, setYes] = useState<string[]>([]);
  const [off, setOff] = useState<string[]>([]);
  const [last, setLast] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const order = [...cups].sort((a, b) => b.min - a.min);
  const demo = useDemoState((s) => { setStep((({ hold: 'hold', on: 'on', early: 'on', skin: 'skin', blister: 'blister', blood: 'blood', done: 'on', not: 'not' }) as Record<string, CupStep>)[s] ?? 'ask'); setYes(s === 'hold' ? [asks[0]] : []); setOff(s === 'done' ? cups.map((c) => c.name) : s === 'early' ? order.filter((c) => c.min >= limit).map((c) => c.name) : ['skin', 'blister', 'blood'].includes(s) ? [order[0].name] : []); setLast(order[0].name); });
  const left = order.filter((c) => !off.includes(c.name)), now = left[0], due = now && now.min >= limit;
  const say = { ask: '붙이기 전에 물어요', hold: '의사가 본 뒤에 붙여요', on: !now ? '모두 뗐어요' : due ? `${now.name}부터 떼요` : `${limit - now.min}분 뒤 ${josa(now.name, '을/를')} 떼요`, skin: `${last} 피부를 봐요`, blister: '터뜨리지 않고 의사를 불러요', blood: '버리는 통에 넣어요', not: '붙이지 않아요' }[step];
  const sub = { ask: '하나라도 있으면 의사가 먼저 봐요', hold: yes.join(', '), on: !now ? '자국은 며칠 가요. 짙다고 몸이 나쁜 것은 아니에요' : due ? `${now.min}분 됐어요. 정한 시간은 ${limit}분이에요` : `아직 ${now.min}분이에요. 아프다고 하면 바로 떼요`, skin: '자국만 있는지, 물집이나 피가 있는지 봐요', blister: '다른 컵도 모두 떼고 보여 줘요', blood: '한 번만 쓰는 컵이에요. 씻어서 다시 쓰지 않아요', not: '의사가 다른 길을 정해요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setYes(yes); setOff(off); setLast(last); } f(); if (move) see(title); };
  const shown = !['ask', 'hold', 'not'].includes(step);
  return (
    <States demo={demo} thumb={thumb} more={{ hold: '물어볼 것 있음', on: '떼는 때', early: '아직 이름', skin: '피부 보기', blister: '물집', blood: '피가 난 컵', done: '모두 뗌', not: '붙이지 않음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={shown ? `컵 ${cups.length}개 가운데 ${left.length}개 붙어 있음` : `붙일 자리 ${cups.length}곳`} title={say} sub={sub} big={step === 'on' && !!due} />
        <Off demo={demo} text="시간은 이 기기가 세요. 떼는 일은 그대로 해요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 236" role="img" aria-label={`등 그림. ${cups.map((c) => `${c.name} ${!shown ? '붙일 자리' : off.includes(c.name) ? '뗌' : `${c.min}분`}`).join(', ')}`}>
          <Back />
          {cups.map((c) => { const gone = !shown || off.includes(c.name); return <g key={c.name}><circle className={gone ? 'km-cup is-gone' : c.min >= limit ? 'km-cup is-due' : 'km-cup'} cx={c.x} cy={c.y} r="23" />{!gone && <text x={c.x} y={c.y + 7} textAnchor="middle">{c.min}분</text>}</g>; })}
        </svg>
        {!thumb && step === 'ask' && <><Chips legend="해당하는 것" all={asks} on={yes} onPick={(v) => go(() => setYes(flip(yes, v)), false)} /><Btn main onClick={() => go(() => setStep(yes.length ? 'hold' : 'on'))}>{yes.length ? '의사에게 묻기' : '모두 없대요. 붙이기'}</Btn></>}
        {!thumb && step === 'hold' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('on'))}>의사가 보고 붙였어요</Btn><Btn onClick={() => go(() => setStep('not'))}>붙이지 말래요</Btn></div>}
        {!thumb && step === 'on' && now && <Btn main={due} onClick={() => go(() => { setLast(now.name); setOff([...off, now.name]); setStep('skin'); })}>{`${josa(now.name, '을/를')} 뗐어요`}</Btn>}
        {!thumb && step === 'skin' && <><Btn main onClick={() => go(() => setStep('on'))}>자국만 있어요</Btn><div className="gy-two"><Btn onClick={() => go(() => setStep('blister'))}>물집이 보여요</Btn><Btn onClick={() => go(() => setStep('blood'))}>피가 났어요</Btn></div></>}
        {!thumb && step === 'blister' && <Btn main onClick={() => go(() => { setOff(cups.map((c) => c.name)); setStep('on'); })}>모두 떼고 의사를 불렀어요</Btn>}
        {!thumb && step === 'blood' && <Btn main onClick={() => go(() => setStep('on'))}>버리는 통에 넣었어요</Btn>}
        {!thumb && ((step === 'on' && !now) || step === 'not') && <Btn onClick={() => go(() => { setStep('ask'); setYes([]); setOff([]); })}>다음 사람</Btn>}
        {step === 'on' && now && <Line icon="info">떼기 전에 장갑을 껴요.</Line>}
      </div>
    </States>
  );
}

/* ── 침 맞다 어지러울 때 ── */

type FaintStep = 'ask' | 'out' | 'lie' | 'watch' | 'doctor' | 'sit' | 'left' | 'end' | 'noted' | 'danger' | 'called';

/** 대답이 없으면 119부터. 대답하면 침을 빼고, 눕히고, 곁에 있는다. */
export function NeedleFaint({ thumb = false, put = 8, limit = 10, each = 5 }: P & { /** 놓은 침 */ put?: number; /** 이만큼 지나도 그대로면 의사가 정한다 */ limit?: number; /** 몇 분마다 다시 묻나 */ each?: number } = {}) {
  const [step, setStep] = useState<FaintStep>('ask');
  const [out, setOut] = useState(0);
  const [min, setMin] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ out: 'out', lie: 'lie', watch: 'watch', doctor: 'doctor', sit: 'sit', left: 'left', failed: 'end', end: 'end', noted: 'noted', danger: 'danger', called: 'called' }) as Record<string, FaintStep>)[s] ?? 'ask'); setOut(['ask', 'normal', 'offline', 'danger', 'called'].includes(s) ? 0 : ['out', 'left'].includes(s) ? put - 2 : put); setMin(s === 'doctor' ? limit : ['watch', 'sit', 'left', 'end', 'noted', 'failed'].includes(s) ? each : 0); send.reset(); });
  const send = useSend(demo, title);
  const left = put - out;
  const say = { ask: '대답하나요?', out: '침을 모두 빼요', lie: '눕혀요', watch: '곁에 있어요', doctor: '의사를 불러요', sit: '앉았다가 천천히 서요', left: `남은 침 ${left}개부터 빼요`, end: '괜찮아졌어요', noted: '적었어요', danger: '지금 119에 전화해요', called: '구급대가 올 때까지 곁에 있어요' }[step];
  const sub = { ask: '새로 놓기를 멈추고 이름을 불러 봐요', out: `놓은 침이 ${put}개예요`, lie: '앉혀 두지 않아요. 편한 자세로 눕혀요', watch: '물을 가지러 가지 않아요. 필요한 것은 불러서 가져오게 해요', doctor: `${min}분이 지나도 그대로예요. 119를 부를지 의사가 정해요`, sit: '바로 서지 않아요. 화장실도 함께 가요', left: '빼기 전에는 일어나지 않아요', end: '다음에는 누워서 맞게 적어 둬요', noted: '다음에 놓기 전에 이 글이 먼저 보여요', danger: '숨을 쉬지 않으면 가슴을 눌러요. 의사를 크게 불러요', called: '숨을 쉬는지 계속 봐요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setOut(out); setMin(min); } f(); send.reset(); if (move) see(title); };
  const flat = ['lie', 'watch', 'doctor', 'left', 'danger', 'called'].includes(step), rail: FaintStep[] = ['out', 'lie', 'watch', 'sit'], NAME = ['침 빼기', '눕히기', '곁에 있기', '앉았다 서기'];
  const where = ['end', 'noted'].includes(step) ? 4 : step === 'doctor' ? 2 : step === 'left' ? 3 : rail.indexOf(step);
  const urgent = ['danger', 'called'].includes(step);
  return (
    <States demo={demo} thumb={thumb} more={{ out: '침 빼기', lie: '눕히기', watch: '곁에 있기', doctor: '낫지 않음', sit: '앉기', left: '침이 남음', end: '나아짐', noted: '적음', danger: '대답 없음', called: '119 부름' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={left && !['ask'].includes(step) ? `몸에 남은 침 ${left}개` : min ? `${min}분 지남` : '침 맞다 어지러움'} title={say} sub={sub} big={step === 'danger'} />
        <Off demo={demo} text="전화는 걸 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 150" role="img" aria-label={flat ? '침대에 누운 그림' : ['end', 'noted'].includes(step) ? '선 그림' : '앉은 그림'}>
          {['end', 'noted'].includes(step) ? <g className="km-man"><circle cx="210" cy="26" r="15" /><path d="M210 46V94M210 58L188 82M210 58L232 82M210 94L196 138M210 94L224 138" /></g> : flat ? <><path className="km-bed" d="M70 112H350M88 112V140M332 112V140" /><g className="km-man"><circle cx="112" cy="90" r="15" /><path d="M132 94H222M150 96L186 102M222 94H318" /></g></> : <><path className="km-bed" d="M130 100H300M146 100V140M284 100V140" /><g className="km-man"><circle cx="210" cy="24" r="15" /><path d="M210 44V92M210 56L238 82M210 92H254V136" /></g></>}
          <path className="km-floor" d="M20 143H400" />
        </svg>
        {!urgent && <ol className="km-rail" aria-label="차례">{NAME.map((n, i) => <li key={n} data-k={i < where ? 'done' : i === where ? 'now' : undefined}><b>{i < where ? '✓' : i + 1}</b><span>{n}</span></li>)}</ol>}
        {step === 'danger' && <Call no="119" thumb={thumb} />}
        {!thumb && step === 'danger' && <Btn onClick={() => go(() => setStep('called'))}>전화했어요</Btn>}
        {!thumb && step === 'ask' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('out'))}>대답해요</Btn><Btn onClick={() => go(() => setStep('danger'))}>대답이 없어요</Btn></div>}
        {!thumb && ['out', 'left'].includes(step) && <div className="km-line"><span>뺀 침</span><Count name="뺀 침" n={out} max={put} unit="개" thumb={thumb} onSet={(n) => go(() => setOut(n), false)} /></div>}
        {!thumb && step === 'out' && <><Btn main onClick={() => go(() => { setOut(put); setStep('lie'); })}>{`${put}개 모두 뺐어요`}</Btn>{left > 0 && out > 0 && <Btn onClick={() => go(() => setStep('lie'))}>{`${left}개는 눕혀서 뺄게요`}</Btn>}</>}
        {!thumb && step === 'lie' && <Btn main onClick={() => go(() => { setStep('watch'); setMin(each); })}>눕혔어요</Btn>}
        {!thumb && step === 'watch' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('sit'))}>나아졌대요</Btn><Btn onClick={() => go(() => { const n = min + each; setMin(n); if (n >= limit) setStep('doctor'); })}>아직 어지럽대요</Btn></div>}
        {!thumb && step === 'doctor' && <Btn main onClick={() => go(() => setStep('watch'))}>의사가 왔어요</Btn>}
        {!thumb && step === 'sit' && <div className="gy-two"><Btn main onClick={() => go(() => setStep(left ? 'left' : 'end'))}>서도 괜찮대요</Btn><Btn onClick={() => go(() => setStep('lie'))}>다시 어지럽대요</Btn></div>}
        {!thumb && step === 'left' && <Btn main off={left > 0} onClick={() => go(() => setStep('end'))}>모두 뺐어요</Btn>}
        {!thumb && step === 'end' && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="다음에는 누워서 맞기로 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('noted')))} /></>}
        {!thumb && ['noted', 'called'].includes(step) && <Btn onClick={() => go(() => { setStep('ask'); setOut(0); setMin(0); })}>처음으로</Btn>}
        {!thumb && ['out', 'lie', 'watch', 'doctor', 'sit'].includes(step) && <Btn onClick={() => go(() => setStep('danger'))}>대답이 없어졌어요</Btn>}
        <Hush thumb={thumb}>{step === 'danger' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 먹는 약 묻기 ── */

const DRUGS = ['피를 묽게 하는 약', '당뇨약', '심장·혈압약', '마음과 잠 약', '장기 이식 약', '다른 약'];
const BODY = ['임신 중이거나 수유해요', '알레르기가 있어요', '곧 수술해요', '한약 먹고 탈이 났어요'];
const PRIVATE = '의사에게만 말할래요';
type Tell = '' | '있어요' | '없어요' | '몰라요';

/** 모른다는 답은 없다는 답이 아니다. 볼 것이 하나라도 있으면 의사가 본 뒤에 짓는다. */
export function HerbAsk({ thumb = false, drugs = DRUGS, body = BODY }: P & { drugs?: string[]; body?: string[] } = {}) {
  const [med, setMed] = useState<Tell>('');
  const [kinds, setKinds] = useState<string[]>([]);
  const [food, setFood] = useState<Tell>('');
  const [mine, setMine] = useState<string[]>([]);
  const [none, setNone] = useState(false);
  const [step, setStep] = useState<'ask' | 'sent' | 'seen' | 'changed' | 'ready'>('ask');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const some = ['some', 'sent', 'seen', 'changed', 'failed'].includes(s); setMed(some ? '있어요' : s === 'unknown' ? '몰라요' : ['none', 'ready'].includes(s) ? '없어요' : ''); setKinds(some ? [drugs[0]] : []); setFood(some ? '있어요' : ['unknown', 'none', 'ready'].includes(s) ? '없어요' : ''); setMine([]); setNone(some || ['unknown', 'none', 'ready'].includes(s)); setStep((['sent', 'seen', 'changed', 'ready'].includes(s) ? s : 'ask') as 'ask'); send.reset(); });
  const send = useSend(demo, title);
  const look = [...(med === '있어요' ? (kinds.length ? kinds : ['먹는 약']) : med === '몰라요' ? ['먹는 약을 모름'] : []), ...(food === '있어요' ? ['건강식품이나 차'] : food === '몰라요' ? ['건강식품을 모름'] : []), ...mine];
  const full = !!med && !!food && (none || mine.length > 0) && (med !== '있어요' || kinds.length > 0);
  const open = [!med && '먹는 약', med === '있어요' && !kinds.length && '약 종류', !food && '건강식품', !none && !mine.length && '몸의 일'].filter(Boolean) as string[];
  const say = { ask: !full ? '짓기 전에 물어요' : look.length ? `의사가 볼 것이 ${look.length}가지예요` : '의사가 따로 볼 것이 없어요', sent: '의사가 보고 있어요', seen: '지어도 된대요', changed: '의사가 처방을 바꿨어요', ready: '약재실에 넘겼어요' }[step];
  const sub = { ask: !full ? `남은 물음: ${open.join(', ')}` : look.length ? '함께 먹어도 되는지는 의사가 정해요' : '물은 것은 처방에 함께 남아요', sent: '보기 전에는 짓지 않아요', seen: '물은 것과 의사의 답이 함께 남아요', changed: '바뀐 처방으로 지어요', ready: '묻지 않은 것이 생각나면 다시 와도 돼요' }[step];
  const go = (f: () => void, move = false) => { if (demo.state !== 'normal') { demo.back(); setMed(med); setKinds(kinds); setFood(food); setMine(mine); setNone(none); setStep(step); } f(); send.reset(); if (move) see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '볼 것 있음', unknown: '모름', none: '볼 것 없음', sent: '의사가 보는 중', seen: '지어도 됨', changed: '처방 바뀜', ready: '넘김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="한약 짓기 전" title={say} sub={sub} />
        <Off demo={demo} text="답은 이 기기에 남아요. 이어지면 의사에게 넘겨요." />
        {step === 'ask' && !thumb && <>
          <Chips legend="지금 먹는 약" all={['있어요', '없어요', '몰라요']} on={[med]} onPick={(v) => go(() => { setMed(v as Tell); if (v !== '있어요') setKinds([]); })} />
          {med === '있어요' && <Chips legend="어떤 약인가요? 이름은 몰라도 돼요" all={[...drugs, PRIVATE]} on={kinds} onPick={(v) => go(() => setKinds(flip(kinds, v)))} />}
          {med === '몰라요' && <Line icon="info">약 봉투나 약 사진을 보여 달라고 해요. 없으면 다니는 약국에 물어요.</Line>}
          <Chips legend="건강식품, 달여 마시는 차" all={['있어요', '없어요', '몰라요']} on={[food]} onPick={(v) => go(() => setFood(v as Tell))} />
          <Chips legend="몸의 일" all={[...body, '모두 없어요']} on={none ? ['모두 없어요'] : mine} onPick={(v) => go(() => { if (v === '모두 없어요') { setNone(!none); setMine([]); } else { setNone(false); setMine(flip(mine, v)); } })} />
        </>}
        <section className="km-slip" aria-label="의사에게 넘기는 쪽지"><h4>의사가 볼 것</h4>{look.length ? <ul>{look.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="wc-muted">{full ? '없음' : '아직 비어 있어요'}</p>}</section>
        {!thumb && step === 'ask' && full && <><Fail on={send.failed}>넘기지 못했어요. 답은 그대로 있어요</Fail><Go send={send} demo={demo} label={look.length ? '의사에게 넘기기' : '약재실에 넘기기'} busy="넘기는 중" again="다시 넘기기" onGo={() => send.go(() => go(() => setStep(look.length ? 'sent' : 'ready'), true))} /></>}
        {!thumb && step === 'sent' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('seen'), true)}>지어도 된대요</Btn><Btn onClick={() => go(() => setStep('changed'), true)}>처방을 바꿨대요</Btn></div>}
        {!thumb && ['seen', 'changed'].includes(step) && <Btn main onClick={() => go(() => setStep('ready'), true)}>약재실에 넘기기</Btn>}
        {!thumb && step === 'ready' && <Btn onClick={() => go(() => { setStep('ask'); setMed(''); setKinds([]); setFood(''); setMine([]); setNone(false); }, true)}>다음 사람</Btn>}
        {step !== 'ready' && <p className="wc-muted">먹던 약을 끊으라고 하지 않아요. 처방한 곳에 물어보게 해요</p>}
      </div>
    </States>
  );
}

/* ── 약재 달기 ── */

export type HerbItem = { name: string; drawer: string; /** 한 첩에 몇 그램 */ per: number; /** 이름이 비슷한 약재 */ like?: string; /** 독이 있어 둘이 본다 */ two?: boolean };
const HERBS: HerbItem[] = [
  { name: '당귀', drawer: '가 3', per: 4 },
  { name: '백수오', drawer: '나 1', per: 3, like: '하수오' },
  { name: '부자', drawer: '잠근 곳', per: 1, two: true },
  { name: '감초', drawer: '가 1', per: 2 },
];

/** 맞는 무게 안에 들 때만 담는다. 독이 있는 약재는 다른 사람이 함께 본다. 없는 약재를 바꾸지 않는다. */
export function HerbWeigh({ thumb = false, herbs = HERBS, packs = 10, off = 1, others = ['박 선생', '최 선생'] }: P & { herbs?: HerbItem[]; /** 첩 수 */ packs?: number; /** 맞다고 보는 폭(g) */ off?: number; /** 함께 볼 다른 사람. 다는 사람은 넣지 않는다 */ others?: string[] } = {}) {
  const [done, setDone] = useState<Record<string, number | 'wait'>>({});
  const [g, setG] = useState(36);
  const [read, setRead] = useState(false);
  const [who, setWho] = useState('');
  const [miss, setMiss] = useState(false);
  const [saved, setSaved] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const goal = (h: HerbItem) => h.per * packs;
  const upTo = (n: number, wait = -1) => Object.fromEntries(herbs.slice(0, n).map((h, i) => [h.name, i === wait ? 'wait' : goal(h)])) as Record<string, number | 'wait'>;
  const like = herbs.findIndex((h) => h.like), two = herbs.findIndex((h) => h.two);
  const demo = useDemoState((s) => { const n = s === 'like' ? like : s === 'two' ? two : ['all', 'failed', 'saved', 'waiting'].includes(s) ? herbs.length : 0; setDone(upTo(n, s === 'waiting' ? like : -1)); setG(s === 'right' ? goal(herbs[0]) : s === 'over' ? goal(herbs[0]) + 4 : s === 'like' ? goal(herbs[like]) : s === 'two' ? goal(herbs[two]) : 36); setRead(false); setWho(''); setMiss(s === 'missing'); setSaved(s === 'saved'); send.reset(); });
  const send = useSend(demo, title);
  const h = herbs.find((x) => done[x.name] === undefined), aim = h ? goal(h) : 0, gap = g - aim, ok = Math.abs(gap) <= off;
  const waits = herbs.filter((x) => done[x.name] === 'wait'), full = !h && !waits.length;
  const need = h && ok ? (h.like && !read ? 'read' : h.two && !who ? 'two' : '') : '';
  const say = saved ? '탕전실에 넘겼어요' : !h ? (waits.length ? `${waits.map((x) => x.name).join(', ')}만 기다려요` : `${herbs.length}가지를 다 담았어요`) : miss ? '바꾸지 않고 의사에게 물어요' : !ok ? (gap < 0 ? `${-gap}g 더 담아요` : `${gap}g 덜어 내요`) : need === 'read' ? '서랍 이름표를 다시 읽어요' : need === 'two' ? '다른 사람이 함께 봐요' : '맞아요. 담아요';
  const sub = saved ? '봉투에 처방 번호가 적혀 있어요' : !h ? (waits.length ? '의사가 답할 때까지 넘기지 않아요' : `처방과 담은 수가 같아요. 모두 ${comma(herbs.reduce((a, x) => a + goal(x), 0))}g`) : miss ? `${josa(h.name, '이/가')} 없어요. 비슷한 것으로 채우지 않아요` : need === 'read' ? `${josa(h.like ?? '', '과/와')} 이름이 비슷해요` : need === 'two' ? '독이 있는 약재예요. 이름과 무게를 둘이 봐요' : gap > off ? '섞이기 전에 덜어 내요' : `한 첩 ${h.per}g × ${packs}첩 = ${aim}g`;
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setDone(done); setG(g); setRead(read); setWho(who); setMiss(miss); setSaved(saved); } f(); send.reset(); if (move) see(title); };
  const next = (v: number | 'wait') => go(() => { if (!h) return; setDone({ ...done, [h.name]: v }); setG(0); setRead(false); setWho(''); setMiss(false); });
  const top = aim * 1.5 || 1, x = (n: number) => 20 + (Math.min(n, top) / top) * 380;
  return (
    <States demo={demo} thumb={thumb} more={{ right: '맞음', over: '넘침', like: '비슷한 이름', two: '독이 있는 약재', missing: '약재 없음', waiting: '의사 답 기다림', all: '다 담음', saved: '넘김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={h ? `${h.name}, 서랍 ${h.drawer}` : `${packs}첩`} title={say} sub={sub} big={!!h && !miss} />
        <Off demo={demo} text="다는 일은 그대로 할 수 있어요. 이어지면 넘겨요." />
        {h && !miss && <svg className="gy-pic pr-pic" viewBox="0 0 420 112" role="img" aria-label={`저울 ${g}g, 달 무게 ${aim}g`}>
          <path className="km-floor" d="M20 70H400" /><rect className="km-band" x={x(Math.max(0, aim - off)) - 4} y="26" width={x(aim + off) - x(Math.max(0, aim - off)) + 8} height="44" />
          <path className={ok ? 'km-pin' : 'km-pin is-miss'} d={`M${x(g)} 14V70M${x(g) - 9} 10H${x(g) + 9}L${x(g)} 26Z`} />
          <text x="20" y="98" className="dim">0</text><text x={x(aim)} y="98" textAnchor="middle">{aim}g</text>
        </svg>}
        {!thumb && h && !miss && <div className="km-line"><b className="km-now">{g}g</b><span className="km-steps">{[-1, 1, 10].map((n) => <button key={n} className="wc-btn is-outline" disabled={g + n < 0} aria-label={`${Math.abs(n)}g ${n > 0 ? '더' : '덜'}`} onClick={() => go(() => { setG(g + n); setWho(''); }, false)}>{n > 0 ? `+${n}` : `−${-n}`}</button>)}</span></div>}
        {!thumb && h && !miss && ok && h.like && <Check on={read} onFlip={() => go(() => setRead(!read), false)} title={`이름표가 ${h.name}예요`} note={`${josa(h.like, '이/가')} 아니에요`} />}
        {!thumb && h && !miss && ok && h.two && <Chips legend="함께 본 사람" all={others} on={[who]} onPick={(v) => go(() => setWho(v), false)} />}
        {!thumb && h && !miss && ok && !need && <Btn main onClick={() => next(g)}>{`${h.name} ${g}g 담았어요`}</Btn>}
        {!thumb && h && !miss && <Btn onClick={() => go(() => setMiss(true))}>약재가 없어요</Btn>}
        {!thumb && h && miss && <div className="gy-two"><Btn main onClick={() => next('wait')}>의사에게 물었어요</Btn><Btn onClick={() => go(() => setMiss(false))}>찾았어요</Btn></div>}
        <ol className="gs-list km-herbs" aria-label="처방의 약재">{herbs.map((q) => <li key={q.name} data-now={q === h && !saved ? '' : undefined}><b>{q.name}</b><span>{done[q.name] === 'wait' ? '의사 답 기다림' : done[q.name] !== undefined ? `${done[q.name]}g 담음` : `${goal(q)}g`}</span></li>)}</ol>
        {!thumb && waits.length > 0 && !h && <Btn onClick={() => go(() => { const d = { ...done }; delete d[waits[0].name]; setDone(d); setG(0); })}>{`${waits[0].name} 답이 왔어요`}</Btn>}
        {!thumb && full && !saved && <><Fail on={send.failed}>넘기지 못했어요. 담은 기록은 그대로 있어요</Fail><Go send={send} demo={demo} label="탕전실에 넘기기" busy="넘기는 중" again="다시 넘기기" onGo={() => send.go(() => go(() => setSaved(true)))} /></>}
        {!thumb && saved && <Btn onClick={() => go(() => { setSaved(false); setDone({}); setG(36); })}>다음 처방</Btn>}
      </div>
    </States>
  );
}

/* ── 약 달이기 ── */

export type HerbPot = { no: string; who: string; stage: 'soak' | 'late' | 'boil' | 'strain' | 'pack' | 'wash' | 'empty' | 'burnt'; /** 남은 분 */ left: number; /** 그 일에 걸리는 분 */ of: number; late?: string; /** 오래 달여야 하는 약재 */ long?: string; /** 나와야 할 봉지 */ bags: number };
const POTS: HerbPot[] = [
  { no: '가-12', who: '김*수', stage: 'late', left: 0, of: 60, late: '박하', bags: 30 },
  { no: '가-13', who: '이*은', stage: 'boil', left: 80, of: 120, long: '부자', bags: 20 },
  { no: '가-14', who: '정*호', stage: 'strain', left: 0, of: 60, bags: 20 },
];
const POT = { soak: '담그는 중', late: '약재 넣을 때', boil: '달이는 중', strain: '거를 때', pack: '봉지 담기', wash: '씻을 솥', empty: '빈 솥', burnt: '탐' };

/** 솥마다 번호와 지금 할 일을 쓴다. 탄 약을 살리지 않고, 모자란 봉지에 물을 타지 않는다. */
export function HerbBoil({ thumb = false, pots = POTS, after = 10 }: P & { pots?: HerbPot[]; /** 나중 약재를 넣고 더 달이는 분 */ after?: number } = {}) {
  const [all, setAll] = useState(pots);
  const [sel, setSel] = useState('');
  const [same, setSame] = useState(false);
  const [bags, setBags] = useState(0);
  const [asked, setAsked] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const RANK: HerbPot['stage'][] = ['burnt', 'late', 'strain', 'pack', 'wash', 'boil', 'soak', 'empty'];
  const wants = (p: HerbPot) => !(['boil', 'soak'].includes(p.stage) && p.left > 0) && p.stage !== 'empty';
  const demo = useDemoState((s) => { const one = (v: Partial<HerbPot>) => pots.map((p, i) => (i ? p : { ...p, ...v })); setAll(s === 'soak' ? one({ stage: 'soak', left: 12, of: 20 }) : s === 'burnt' ? one({ stage: 'burnt', left: 0 }) : ['pack', 'short'].includes(s) ? one({ stage: 'pack', left: 0 }) : s === 'wash' ? one({ stage: 'wash', left: 0 }) : s === 'calm' ? pots.map((p) => ({ ...p, stage: 'boil', left: p.left || 25 })) : s === 'empty' ? one({ stage: 'empty', left: 0 }) : pots); setSel(s === 'long' ? pots.find((p) => p.long)?.no ?? '' : ['soak', 'pack', 'short', 'wash', 'burnt', 'empty'].includes(s) ? pots[0].no : ''); setSame(false); setBags(s === 'short' ? pots[0].bags - 3 : pots[0].bags); setAsked(false); });
  const p = all.find((q) => q.no === sel) ?? [...all].sort((a, b) => Number(wants(b)) - Number(wants(a)) || RANK.indexOf(a.stage) - RANK.indexOf(b.stage))[0];
  const calm = !sel && !all.some(wants), few = p.bags - bags;
  const say = calm ? '지금 할 일이 없어요' : { soak: p.left ? `${p.left}분 더 담가요` : '불을 켜요', late: `${josa(p.late ?? '', '을/를')} 지금 넣어요`, boil: p.left ? `${p.left}분 더 달여요` : '걸러요', strain: '걸러서 옮겨요', pack: few > 0 && asked ? '의사의 답을 기다려요' : few > 0 ? `${few}봉지 모자라요` : '봉지 수가 맞아요', wash: '솥을 씻어요', empty: '비어 있어요', burnt: '버리고 다시 달여요' }[p.stage];
  const sub = calm ? '다음 솥이 되면 알려 줘요' : { soak: '물이 약재 위로 올라오는지 봐요', late: '오래 끓이지 않는 약재예요. 봉투와 솥의 번호를 먼저 봐요', boil: p.long && p.left ? `${josa(p.long, '이/가')} 들었어요. 시간을 줄일 수 없어요` : '넘치거나 타지 않는지 봐요', strain: '받을 통에도 같은 번호를 붙여요', pack: few > 0 ? '물을 타서 맞추지 않아요. 까닭을 적고 의사에게 물어요' : `${p.bags}봉지예요`, wash: '씻기 전에는 다음 약을 넣지 않아요', empty: '번호를 읽고 다음 약을 넣어요', burnt: '물을 더 부어 살리지 않아요. 받는 사람에게 늦는다고 알려요' }[p.stage];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setAll(all); setSel(sel); setSame(same); setBags(bags); setAsked(asked); } f(); see(title); };
  const put = (v: Partial<HerbPot>, stay = true) => go(() => { setAll(all.map((q) => (q.no === p.no ? { ...q, ...v } : q))); setSel(stay ? p.no : ''); setSame(false); setAsked(false); if (v.stage === 'pack') setBags(p.bags); });
  const full = (q: HerbPot) => (['empty', 'wash'].includes(q.stage) ? 0 : ['boil', 'soak'].includes(q.stage) ? 1 - q.left / q.of : 1);
  return (
    <States demo={demo} thumb={thumb} more={{ soak: '담그기', long: '오래 달이는 약재', pack: '봉지 담기', short: '봉지 모자람', burnt: '탐', wash: '씻기', empty: '빈 솥', calm: '할 일 없음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={calm ? `솥 ${all.length}개` : p.stage === 'empty' ? p.no : `${p.no}, ${p.who} 님`} title={say} sub={sub} big={!calm && wants(p)} />
        <Off demo={demo} text="시간은 이 기기가 세요. 적은 것은 이어지면 보내요." />
        <div className="km-pots" role="group" aria-label="솥">{all.map((q) => <button key={q.no} aria-pressed={!calm && q.no === p.no} data-k={q.stage === 'burnt' ? 'burnt' : wants(q) ? 'due' : undefined} tabIndex={thumb ? -1 : undefined} onClick={() => go(() => { setSel(q.no); setSame(false); setAsked(false); setBags(q.bags); })}>
          <svg viewBox="0 0 80 64" aria-hidden="true"><rect className="km-water" x="14" y={54 - 34 * full(q)} width="52" height={34 * full(q)} /><path className="km-pot" d="M12 18V48Q12 56 20 56H60Q68 56 68 48V18M4 26H12M68 26H76M10 18H70" /></svg>
          <b>{q.no}</b><small>{q.left ? `${POT[q.stage]}, ${q.left}분` : q.stage === 'boil' ? '다 달임' : POT[q.stage]}</small></button>)}</div>
        {!thumb && !calm && ['late', 'strain', 'pack'].includes(p.stage) && <Check on={same} onFlip={() => setSame(!same)} title={`번호가 둘 다 ${p.no}예요`} note={p.stage === 'late' ? '약재 봉투와 솥' : p.stage === 'strain' ? '솥과 받을 통' : '통과 봉지'} />}
        {!thumb && !calm && p.stage === 'late' && <Btn main off={!same} onClick={() => put({ stage: 'boil', left: after, of: p.of }, false)}>{`${josa(p.late ?? '', '을/를')} 넣었어요`}</Btn>}
        {!thumb && !calm && p.stage === 'soak' && !p.left && <Btn main onClick={() => put({ stage: 'boil', left: p.of }, false)}>불을 켰어요</Btn>}
        {!thumb && !calm && p.stage === 'boil' && !p.left && <Btn main onClick={() => put({ stage: 'strain' })}>불을 껐어요</Btn>}
        {!thumb && !calm && p.stage === 'strain' && <Btn main off={!same} onClick={() => put({ stage: 'pack' })}>걸렀어요</Btn>}
        {!thumb && !calm && p.stage === 'pack' && !asked && <><div className="km-line"><span>{`담은 봉지 (${p.bags}봉지)`}</span><Count name="담은 봉지" n={bags} max={p.bags} unit="봉지" thumb={thumb} onSet={setBags} /></div>{few > 0 ? <Btn main onClick={() => go(() => setAsked(true))}>의사에게 물었어요</Btn> : <Btn main off={!same} onClick={() => put({ stage: 'wash' })}>다 담았어요</Btn>}</>}
        {!thumb && !calm && p.stage === 'pack' && asked && <Btn main onClick={() => put({ stage: 'wash' })}>답을 받았어요</Btn>}
        {!thumb && !calm && p.stage === 'burnt' && <Btn main onClick={() => put({ stage: 'wash' })}>버렸어요</Btn>}
        {!thumb && !calm && p.stage === 'wash' && <Btn main onClick={() => put({ stage: 'empty' }, false)}>씻었어요</Btn>}
        {!thumb && !calm && ['boil', 'late', 'strain'].includes(p.stage) && <Btn onClick={() => put({ stage: 'burnt', left: 0 })}>탔어요</Btn>}
      </div>
    </States>
  );
}

/* ── 약장 살피기 ── */

export type Drawer = { name: string; g: number; /** 쓸 수 있는 날까지 남은 날 */ days: number; like?: string; moldy?: boolean; /** 독이 있어 잠근 곳에 둔다 */ locked?: boolean };
const DRAWERS: Drawer[] = [
  { name: '감초', g: 900, days: 210 }, { name: '백수오', g: 400, days: 160, like: '하수오' }, { name: '하수오', g: 350, days: 190, like: '백수오' },
  { name: '당귀', g: 60, days: 120 }, { name: '진피', g: 500, days: 20 }, { name: '산약', g: 300, days: 90, moldy: true },
  { name: '천궁', g: 450, days: 150 }, { name: '계피', g: 700, days: 240 }, { name: '생강', g: 520, days: 75 },
  { name: '부자', g: 100, days: 180, locked: true }, { name: '천남성', g: 80, days: 200, locked: true },
];
type DrawerMark = 'moldy' | 'past' | 'alike' | 'low' | 'near' | 'fine';
const DMARK: Record<DrawerMark, string> = { moldy: '곰팡이', past: '날짜 지남', alike: '비슷한 이름', low: '적음', near: '먼저 쓰기', fine: '' };
const DRANK: DrawerMark[] = ['moldy', 'past', 'alike', 'low', 'near', 'fine'];

/** 이름표를 읽어 같을 때만 채운다. 곰팡이가 보이면 서랍을 모두 비운다. 독이 있는 약재는 따로 잠근다. */
export function HerbDrawer({ thumb = false, drawers = DRAWERS, low = 100, soon = 30, full = 1000, cols = 3 }: P & { drawers?: Drawer[]; /** 이보다 적으면 채운다(g) */ low?: number; /** 이 날 안이면 먼저 쓴다 */ soon?: number; full?: number; cols?: number } = {}) {
  const [all, setAll] = useState(drawers);
  const [sel, setSel] = useState('');
  const [bag, setBag] = useState('');
  const [shut, setShut] = useState(true);
  const [seen, setSeen] = useState<string[]>([]);
  const [gone, setGone] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const open = all.filter((d) => !d.locked), safe = all.filter((d) => d.locked);
  const mark = (d: Drawer, l = open): DrawerMark => { const i = l.indexOf(d), o = l.findIndex((q) => q.name === d.like); const by = o >= 0 && ((Math.abs(i - o) === 1 && Math.floor(i / cols) === Math.floor(o / cols)) || Math.abs(i - o) === cols); return d.moldy ? 'moldy' : d.g > 0 && d.days < 0 ? 'past' : by ? 'alike' : d.g < low && !d.locked ? 'low' : d.days <= soon && !seen.includes(d.name) ? 'near' : 'fine'; };
  const demo = useDemoState((s) => { const calm = drawers.filter((d) => d.locked || mark(d, drawers.filter((q) => !q.locked)) === 'fine'); setAll(s === 'fine' ? calm : s === 'past' ? drawers.map((d) => (d.moldy ? { ...d, moldy: false, days: -3 } : d)) : drawers); const l = drawers.filter((d) => !d.locked); setSel(['alike', 'low', 'near', 'moldy'].includes(s) ? l.find((d) => mark(d, l) === s)?.name ?? '' : s === 'locked' ? drawers.find((d) => d.locked)?.name ?? '' : s === 'past' ? drawers.find((d) => d.moldy)?.name ?? '' : ''); setShut(s !== 'open'); setSeen([]); setGone([]); setBag(''); });
  const d = all.find((q) => q.name === sel) ?? [...open].sort((a, b) => DRANK.indexOf(mark(a)) - DRANK.indexOf(mark(b)))[0];
  const m: DrawerMark = d ? mark(d) : 'fine', calm = !sel && m === 'fine', wrong = !!bag && bag !== d?.name;
  const say = !shut ? '잠근 곳부터 닫아요' : calm || !d ? '오늘 살필 것이 없어요' : { moldy: '서랍을 모두 비워요', past: '꺼내 쓰지 않아요', alike: `${josa(d.name, '과/와')} ${josa(d.like ?? '', '을/를')} 떨어뜨려요`, low: wrong ? '이름표가 달라요' : `${josa(d.name, '을/를')} 채워요`, near: `${josa(d.name, '을/를')} 먼저 써요`, fine: d.locked ? '둘이 함께 꺼내요' : '그대로 둬요' }[m];
  const sub = !shut ? '독이 있는 약재가 있어요. 닫기 전에는 다른 일을 하지 않아요' : calm || !d ? '날짜와 이름표를 다 봤어요' : { moldy: '그 부분만 떼고 쓰지 않아요. 서랍도 닦고 말려요', past: `날짜가 ${-d.days}일 지났어요. 따로 담아 버려요`, alike: '말린 것은 눈으로 가리기 어려워요. 이름표를 읽어요', low: wrong ? `봉투는 ${josa(bag, '이에요/예요')}. 넣지 않아요` : `${d.g}g 남았어요. 봉투 이름표를 먼저 읽어요`, near: `${d.days}일 남았어요. 새것을 위에 붓지 않아요`, fine: d.locked ? '꺼낸 무게와 두 사람을 적어요' : `${comma(d.g)}g, ${d.days}일 남았어요` }[m];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setAll(all); setSel(sel); setBag(bag); setShut(shut); setSeen(seen); setGone(gone); } f(); if (move) see(title); };
  const put = (v: Partial<Drawer>) => setAll(all.map((q) => (q.name === d.name ? { ...q, ...v } : q)));
  const apart = () => go(() => { const l = [...open], a = l.indexOf(d); const far = l.findIndex((q, i) => { if (q === d || q.name === d.like || mark(q) !== 'fine') return false; const n = [...l]; n[a] = q; n[i] = d; return mark(d, n) !== 'alike' && mark(n.find((z) => z.name === d.like)!, n) !== 'alike'; }); if (far >= 0) { [l[a], l[far]] = [l[far], l[a]]; setAll([...l, ...safe]); } setSel(''); });
  const drop = () => go(() => { setGone([...gone, `${d.name} ${comma(d.g)}g, ${DMARK[m]}`]); put({ g: 0, moldy: false, days: 0 }); setSel(d.name); setBag(''); });
  const cell = (q: Drawer) => { const k = mark(q); return <button key={q.name} data-k={k} data-locked={q.locked ? '' : undefined} aria-pressed={shut && !calm && q === d} tabIndex={thumb ? -1 : undefined} disabled={!shut} onClick={() => go(() => { setSel(q.name); setBag(''); })}><b>{q.name}</b><small>{q.g ? `${comma(q.g)}g` : '비었음'}</small><small>{DMARK[k] || (q.locked ? '잠금' : `${q.days}일`)}</small></button>; };
  return (
    <States demo={demo} thumb={thumb} more={{ moldy: '곰팡이', past: '날짜 지남', alike: '비슷한 이름', low: '적음', near: '날짜 가까움', locked: '독이 있는 약재', open: '안 잠김', fine: '모두 괜찮음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={!shut ? '잠근 곳' : calm || !d ? `서랍 ${all.length}칸` : d.name} title={say} sub={sub} big={!shut || m === 'moldy'} />
        <Off demo={demo} text="살피는 일은 그대로 할 수 있어요. 이어지면 저장해요." />
        <div className="km-chest" role="group" aria-label="약장 서랍" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>{open.map(cell)}</div>
        <div className="km-safe" role="group" aria-label="따로 잠근 곳"><h4>{shut ? '따로 잠근 곳' : '따로 잠근 곳, 열려 있음'}</h4><div>{safe.map(cell)}</div></div>
        {!thumb && !shut && <Btn main onClick={() => go(() => setShut(true))}>잠갔어요</Btn>}
        {!thumb && shut && !calm && d && ['moldy', 'past'].includes(m) && <Btn main onClick={drop}>모두 비웠어요</Btn>}
        {!thumb && shut && !calm && d && m === 'alike' && <Btn main onClick={apart}>다른 칸으로 옮겼어요</Btn>}
        {!thumb && shut && !calm && d && m === 'low' && <><Chips legend="봉투 이름표" all={[d.name, d.like ?? `일${d.name}`]} on={[bag]} onPick={(v) => go(() => setBag(v), false)} /><Btn main off={bag !== d.name} onClick={() => go(() => { put({ g: full, days: Math.max(d.days, 180) }); setSel(''); setBag(''); })}>{d.g ? '옛것을 위에 두고 채웠어요' : '채웠어요'}</Btn></>}
        {!thumb && shut && !calm && d && m === 'near' && <Btn main onClick={() => go(() => { setSeen([...seen, d.name]); setSel(''); })}>먼저 쓴다고 붙였어요</Btn>}
        {gone.length > 0 && <Kv rows={[['오늘 버린 것', gone.join(' / ')]]} />}
      </div>
    </States>
  );
}

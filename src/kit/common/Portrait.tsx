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

/*
 * WSDS 1.48.0 사진관 8종.
 * 사람과 가게, 값은 지어낸 예시다. 규격과 값, 쓰는 곳, 방 온도와 자세는 가게가 정하고 앱이 넘긴다.
 * 규격에 맞는지는 받는 곳이 정하고, 얼굴을 고치거나 쓰는 일은 손님이 정한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const short = (d: string) => { const [, m, n] = d.split('-').map(Number); return `${m}월 ${n}일`; };
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
/** 잘못이 이어진 첫 묶음으로 초점을 옮긴다. */
const seeBad = (at: { current: HTMLElement | null }) => setTimeout(() => at.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus());

/** 머리와 어깨만 있는 사람. 생김새를 그리지 않는다. x 는 가운데, y 는 정수리, s 는 머리 길이다. */
const Bust = ({ x, y, s, cls = 'who', shut, foot = y + s * 2.1 }: { x: number; y: number; s: number; cls?: string; shut?: boolean; /** 몸이 끝나는 높이 */ foot?: number }) => (
  <g className={cls}><path className="body" d={`M${x - s * 0.95} ${foot}V${y + s * 2.1}Q${x - s * 0.95} ${y + s * 1.25} ${x - s * 0.18} ${y + s * 1.15}V${y + s * 0.8}H${x + s * 0.18}V${y + s * 1.15}Q${x + s * 0.95} ${y + s * 1.25} ${x + s * 0.95} ${y + s * 2.1}V${foot}Z`} /><ellipse className="face" cx={x} cy={y + s / 2} rx={s * 0.38} ry={s / 2} />{shut && <path className="shut" d={`M${x - s * 0.24} ${y + s * 0.5}h${s * 0.16}M${x + s * 0.08} ${y + s * 0.5}h${s * 0.16}`} />}</g>
);

/* ── 증명사진 규격 맞추기 ── */

export type Spec = { use: string; /** 가로와 세로(mm) */ w: number; h: number; /** 정수리부터 턱까지(mm) */ min: number; max: number; /** 찍은 뒤 쓸 수 있는 달 수 */ months: number; /** 얼굴과 배경을 고치면 안 된다 */ raw?: boolean };
const SPECS: Spec[] = [{ use: '여권', w: 35, h: 45, min: 32, max: 36, months: 6, raw: true }, { use: '이력서', w: 30, h: 40, min: 24, max: 30, months: 12 }];
const LOOKS = [
  { k: 'eye', t: '안경과 눈', ok: '빛이 없어요', no: '빛이 비쳐요', why: '안경에 빛이 비쳐요' },
  { k: 'lip', t: '입', ok: '다물었어요', no: '이가 보여요', why: '이가 보여요' },
  { k: 'back', t: '배경', ok: '고른 흰색이에요', no: '그림자가 있어요', why: '배경에 그림자가 있어요' },
];
const cm = (n: number) => (n / 10).toFixed(1);

/** 턱이 띠 안에 오면 맞는다. 맞지 않으면 크게 할지 작게 할지를 쓰고, 통과라고는 쓰지 않는다. */
export function IdPhotoFit({ thumb = false, name = '한지우', specs = SPECS, start = 30, old = { shot: '2026-05-20', until: '2026-11-20' } }: P & { name?: string; specs?: Spec[]; /** 처음 찍힌 머리 길이(mm) */ start?: number; /** 가져온 사진이 오래됐을 때 */ old?: { shot: string; until: string } } = {}) {
  const [use, setUse] = useState(thumb ? specs[0].use : '');
  const [len, setLen] = useState(thumb ? specs[0].min + 2 : start);
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const all = { eye: true, lip: true, back: true }; setUse(s === 'normal' || s === 'offline' ? '' : specs[0].use); setLen(s === 'big' ? specs[0].max + 2 : ['fit', 'glare', 'done', 'failed', 'old'].includes(s) ? specs[0].min + 2 : start); setSeen(s === 'glare' ? { ...all, eye: false } : ['fit', 'done', 'failed'].includes(s) ? all : {}); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const it = specs.find((x) => x.use === use), past = demo.is('old');
  const off = LOOKS.filter((x) => seen[x.k] === false), rest = LOOKS.filter((x) => seen[x.k] === undefined).length;
  const far = !it ? 0 : len < it.min ? -1 : len > it.max ? 1 : 0;
  const range = it ? `${cm(it.min)}~${cm(it.max)}cm` : '';
  const say = !it ? '어디에 쓸 사진인가요?' : done ? '저장했어요' : past ? '새로 찍어야 해요' : far ? `머리를 더 ${far < 0 ? '크게' : '작게'} 찍어요` : off.length ? '다시 찍어요' : rest ? '머리 길이는 맞아요' : '규격에 맞아 보여요';
  const sub = !it ? '쓸 곳을 고르면 크기를 보여 드려요' : done ? `${it.use} 사진, ${cm(it.w)} × ${cm(it.h)}cm` : past ? `${short(old.shot)}에 찍어서 ${short(old.until)}까지 쓸 수 있었어요` : far ? `지금 ${cm(len)}cm예요. ${range}가 맞아요` : off.length ? off.map((x) => x.why).join('. ') : rest ? `눈으로 볼 것 ${rest}가지가 남았어요` : '마지막은 받는 곳이 보고 정해요';
  const again = () => { if (demo.state !== 'normal') demo.back(); setUse(it?.use ?? ''); setLen(it ? Math.round((it.min + it.max) / 2) : start); setSeen({}); setBad(''); send.reset(); see(title); };
  const go = () => { if (!it) { setBad('use'); seeBad(form); return; } if (rest) { setBad('look'); seeBad(form); return; } send.go(); };
  const W = (it?.w ?? 35) * 6, H = (it?.h ?? 45) * 6, left = (420 - W) / 2, top = 10, crown = top + 24;
  return (
    <States demo={demo} thumb={thumb} more={{ small: '머리가 작음', big: '머리가 큼', glare: '안경에 빛', fit: '맞아 보임', old: '오래된 사진', done: '저장함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님${it ? `, ${it.use} 사진` : ' 증명사진'}`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 맞추고 저장할 수 있어요. 이어지면 보내요." />
        {it && <svg className="gy-pic pt-id" viewBox={`0 0 420 ${H + 20}`} role="img" aria-label={`사진 틀 ${cm(it.w)} × ${cm(it.h)}cm. 머리 길이 ${cm(len)}cm, 맞는 길이 ${range}`}>
          <clipPath id={thumb ? 'pt-ct' : 'pt-c'}><rect x={left} y={top} width={W} height={H} /></clipPath>
          <rect className="paper" x={left} y={top} width={W} height={H} />
          <g clipPath={`url(#${thumb ? 'pt-ct' : 'pt-c'})`}>{seen.back === false && <ellipse className="shade" cx="244" cy={crown + len * 3} rx={len * 2.9} ry={len * 3.5} />}<Bust x={210} y={crown} s={len * 6} /><path className="glass" d={`M${210 - len * 1.7} ${crown + len * 2.7}h${len * 1.4}v${len * 0.8}h${-len * 1.4}ZM${210 + len * 0.3} ${crown + len * 2.7}h${len * 1.4}v${len * 0.8}h${-len * 1.4}ZM${210 - len * 0.3} ${crown + len * 3}h${len * 0.6}`} />{seen.eye === false && <path className="glare" d={`M${210 - len * 1.5} ${crown + len * 3.4}l${len * 0.5} ${-len * 0.6}M${210 + len * 0.6} ${crown + len * 3.4}l${len * 0.5} ${-len * 0.6}`} />}<path className="lip" d={`M${210 - len * 0.6} ${crown + len * 4.6}${seen.lip === false ? `q${len * 0.6} ${len * 0.9} ${len * 1.2} 0Z` : `h${len * 1.2}`}`} /></g>
          <rect className="band" x={left} y={crown + it.min * 6} width={W} height={(it.max - it.min) * 6} />
          <path className="edge" d={`M${left - 14} ${crown}H${left + W + 14}`} /><path className={far ? 'chin far' : 'chin'} d={`M${left - 14} ${crown + len * 6}H${left + W + 14}`} />
          <text x={left - 20} y={crown + 6} textAnchor="end">정수리</text><text x={left - 20} y={crown + len * 6 + 6} textAnchor="end">턱</text>
        </svg>}
        {it && !thumb && !done && !past && <ul className="gy-key"><li><i className="pt-band" />턱이 이 띠 안에 오면 맞아요</li></ul>}
        {!thumb && !done && <div ref={form} className="fw-asks">
          <Chips legend="쓸 곳" all={specs.map((x) => x.use)} on={[use]} onPick={(v) => { if (demo.state !== 'normal') demo.back(); setUse(v); setSeen({}); setBad(''); }} err={bad === 'use' && '쓸 곳을 먼저 골라 주세요'} />
          {it && !past && <div className="pt-step" role="group" aria-label="머리 길이"><button className="wc-btn is-outline" aria-label="0.1cm 작게" onClick={() => setLen(Math.max(20, len - 1))}>−</button><output>{cm(len)}cm</output><button className="wc-btn is-outline" aria-label="0.1cm 크게" onClick={() => setLen(Math.min(it.h - 5, len + 1))}>＋</button></div>}
          {it && !past && !far && LOOKS.map((x) => <Chips key={x.k} legend={x.t} all={[x.ok, x.no]} on={seen[x.k] === undefined ? [] : [seen[x.k] ? x.ok : x.no]} onPick={(v) => { setSeen({ ...seen, [x.k]: v === x.ok }); setBad(''); }} err={bad === 'look' && seen[x.k] === undefined && '눈으로 보고 골라 주세요'} />)}
        </div>}
        {it?.raw && !thumb && !done && <Line icon="info">{it.use} 사진은 얼굴과 배경을 고치지 않아요. 맞지 않으면 다시 찍어요</Line>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>저장하지 못했어요. 사진은 카메라에 그대로 있어요</Line>}{past || off.length ? <button className="wc-btn is-filled tw-start" onClick={again}>다시 찍기</button> : !far && <Go send={send} demo={keep(demo)} label="이 사진으로 저장" busy="저장하는 중" again="다시 저장하기" onGo={go} />}</>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={again}>다른 사진 찍기</button>}
        <Hush thumb={thumb}>{it && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 꼭 찍을 사진 ── */

export type Shot = { t: string; who: string[] };
const FAMILY = ['할머니', '어머니', '아버지', '첫째', '둘째'];
const SHOTS: Shot[] = [{ t: '온 가족', who: FAMILY }, { t: '할머니와 아이들', who: ['할머니', '첫째', '둘째'] }, { t: '부모님 두 분', who: ['어머니', '아버지'] }, { t: '아이들만', who: ['첫째', '둘째'] }, { t: '할머니 한 분', who: ['할머니'] }];
/** 한 줄로 선 사람들. 이름을 아래에 쓴다. */
const Line5 = ({ who }: { who: string[] }) => <svg className="gy-pic pt-line" viewBox="0 0 420 132" role="img" aria-label={`함께 서는 사람: ${who.join(', ')}`}>{who.map((x, i) => { const at = 210 + (i - (who.length - 1) / 2) * 82; return <g key={x}><Bust x={at} y={8} s={44} /><text x={at} y={126} textAnchor="middle">{x}</text></g>; })}</svg>;

/** 자리를 비운 사람이 있으면 그 사진을 뒤로 미룬다. 끝내기 전에 남은 것을 보인다. */
export function ShotList({ thumb = false, name = '한지우', shots = SHOTS, people = FAMILY }: P & { name?: string; shots?: Shot[]; people?: string[] } = {}) {
  const [got, setGot] = useState<string[]>([]);
  const [last, setLast] = useState<string[]>([]);
  const [away, setAway] = useState<string[]>([]);
  const [step, setStep] = useState<'go' | 'ask' | 'end'>('go');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setGot(s === 'some' || s === 'wait' ? shots.slice(0, 2).map((x) => x.t) : s === 'left' || s === 'failed' ? shots.slice(0, 3).map((x) => x.t) : s === 'full' || s === 'done' ? shots.map((x) => x.t) : []); if (s === 'wait') setGot(['부모님 두 분', '할머니 한 분'].filter((t) => shots.some((x) => x.t === t))); setAway(s === 'away' || s === 'wait' ? [people[people.length - 1]] : []); setLast([]); setStep(s === 'left' || s === 'failed' ? 'ask' : s === 'done' ? 'end' : 'go'); send.reset(); });
  const send = useSend(demo, title);
  const left = shots.filter((x) => !got.includes(x.t)), can = left.filter((x) => !x.who.some((p) => away.includes(p)));
  const now = can.find((x) => !last.includes(x.t)) ?? last.map((t) => can.find((x) => x.t === t)).find(Boolean);
  const say = step === 'end' ? '촬영을 끝냈어요' : step === 'ask' ? `${left.length}장이 남았어요` : !left.length ? '모두 찍었어요' : now ? now.t : `${away.join(', ')} 님을 기다려요`;
  const sub = step === 'end' ? (left.length ? `안 찍은 것: ${left.map((x) => x.t).join(', ')}` : `${shots.length}장을 모두 찍었어요`) : step === 'ask' ? '모두 가시기 전에 한 번만 봐 주세요' : !left.length ? '이제 끝내도 돼요' : now ? `${shots.length}장 가운데 ${got.length}장을 찍었어요` : '오시면 이어서 찍어요';
  const took = () => { if (!now) return; setGot([...got, now.t]); setLast(last.filter((x) => x !== now.t)); see(title); };
  const over = () => { if (left.length) { setStep('ask'); see(title); return; } finish(); };
  const finish = () => send.go(() => { setStep('end'); send.reset(); });
  return (
    <States demo={demo} thumb={thumb} more={{ some: '찍는 중', away: '자리를 비움', wait: '기다리는 중', full: '모두 찍음', left: '남은 것이 있음', done: '끝냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'go' && now ? `${name} 님 가족, 지금 찍을 사진` : `${name} 님 가족`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 찍고 적을 수 있어요. 이어지면 보내요." />
        {step === 'go' && now && <Line5 who={now.who} />}
        {step === 'go' && now && !thumb && <div className="gy-two"><button className="wc-btn is-filled" onClick={took}>찍었어요</button><button className="wc-btn is-outline" disabled={can.length < 2} onClick={() => { setLast([...last.filter((x) => x !== now.t), now.t]); see(title); }}>나중에 찍기</button></div>}
        {step === 'go' && !thumb && left.length > 0 && <Chips legend="지금 자리를 비운 사람" all={people} on={away} onPick={(v) => setAway(flip(away, v))} />}
        {step !== 'end' && !thumb && <ul className="by-rows">{(step === 'ask' ? left : shots).filter((x) => step === 'ask' || x !== now).map((x) => { const ok = got.includes(x.t), who = x.who.filter((p) => away.includes(p)); return <li key={x.t}><span className="ai-grow"><b>{x.t}</b><span>{ok ? '찍었어요' : who.length ? `${who.join(', ')} 님이 오면 찍어요` : x.who.join(', ')}</span></span>{ok && <button className="wc-btn is-outline" aria-label={`${x.t} 다시 찍기`} onClick={() => { setGot(got.filter((t) => t !== x.t)); see(title); }}>다시 찍기</button>}</li>; })}</ul>}
        {send.failed && !thumb && <Line icon="error" warn>적지 못했어요. 찍은 사진은 그대로 있어요</Line>}
        {step === 'go' && !thumb && <button className={`wc-btn ${left.length ? 'is-outline' : 'is-filled'} tw-start`} onClick={over}>{send.busy ? '적는 중' : '촬영 끝내기'}</button>}
        {step === 'ask' && !thumb && <div className="gy-two"><button className="wc-btn is-filled" onClick={() => { if (demo.state !== 'normal') demo.back(); setGot(got); setStep('go'); see(title); }}>이어서 찍기</button><button className="wc-btn is-outline" aria-disabled={send.busy || undefined} onClick={finish}>{send.busy ? '적는 중' : send.failed ? '다시 끝내기' : '그래도 끝내기'}</button></div>}
        {step === 'end' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setGot(got); setStep('go'); see(title); }}>더 찍기</button>}
      </div>
    </States>
  );
}

/* ── 단체 자리 잡기 ── */

export type Sitter = { n: string; /** 키(cm). 화면에 숫자로 보이지 않는다 */ h: number; /** 바퀴 의자를 쓴다 */ wheel?: boolean };
const CROWD: Sitter[] = [{ n: '할머니', h: 152, wheel: true }, { n: '둘째', h: 118 }, { n: '막내', h: 102 }, { n: '첫째', h: 148 }, { n: '아버지', h: 176 }, { n: '이모', h: 165 }, { n: '삼촌', h: 178 }, { n: '어머니', h: 162 }];
const FACE = 22;
/** 의자에 앉았을 때 정수리 높이 */
const sat = (p: Sitter) => 45 + p.h * 0.52;

/** 두 사람을 차례로 누르면 자리를 바꾼다. 얼굴이 가리면 누구와 바꾸면 되는지 쓴다. */
export function GroupRows({ thumb = false, people = CROWD }: P & { /** 앞줄 왼쪽부터, 이어서 뒷줄 왼쪽부터. 짝수여야 한다 */ people?: Sitter[] } = {}) {
  const half = people.length / 2;
  const [at, setAt] = useState(people);
  const [pick, setPick] = useState('');
  const [dim, setDim] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const trade = (list: Sitter[], a: number, b: number) => list.map((x, i) => (i === a ? list[b] : i === b ? list[a] : x));
  const demo = useDemoState((s) => { setAt(s === 'hidden' ? trade(people, 1, half + 1) : s === 'wheel' ? trade(people, 0, half) : people); setPick(s === 'pick' ? people[half + 1].n : ''); setDim(s === 'dim'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const front = at.slice(0, half), back = at.slice(half);
  const lost = back.filter((p) => p.wheel), hid = back.map((p, i) => (!p.wheel && p.h - FACE < sat(front[i]) ? i : -1)).filter((i) => i >= 0);
  const shots = Math.ceil(people.length / (dim ? 2 : 3)), many = people.length >= 20;
  const say = done ? '이 자리로 찍어요' : lost.length ? `${lost[0].n} 자리를 앞줄에 둬요` : hid.length ? `${back[hid[0]].n} 얼굴이 가려요` : pick ? `${pick} 자리를 바꿔요` : '모두 얼굴이 보여요';
  const sub = done ? `적어도 ${shots}장을 찍어요` : lost.length ? '바퀴 의자가 들어갈 자리를 앞줄에 비워요' : hid.length ? `앞에 앉은 ${front[hid[0]].n} 자리와 바꾸면 보여요` : pick ? '바꿀 사람을 눌러 주세요' : '앞줄은 앉고 뒷줄은 서요';
  const tap = (n: string) => { if (!pick) { setPick(n); return; } if (pick !== n) setAt(trade(at, at.findIndex((x) => x.n === pick), at.findIndex((x) => x.n === n))); setPick(''); };
  const fix = () => { if (lost.length) { const b = at.indexOf(lost[0]); setAt(trade(at, 0, b)); } else setAt(trade(at, hid[0], half + hid[0])); setPick(''); see(title); };
  const step = 400 / half, X = (i: number) => 10 + step * (i + 0.5), up = (v: number) => 262 - v * 1.22;
  const row = (list: Sitter[], isBack: boolean) => <div className="pt-row"><p className="wc-muted">{isBack ? '뒷줄, 서요' : '앞줄, 앉아요'}</p><div role="group" aria-label={isBack ? '뒷줄' : '앞줄'}>{list.map((p, i) => <button key={p.n} type="button" className="ai-chip" aria-pressed={pick === p.n} aria-label={`${p.n}, ${isBack ? '뒷줄' : '앞줄'} 왼쪽에서 ${i + 1}번째${p.wheel ? ', 바퀴 의자' : ''}${isBack && hid.includes(i) ? ', 얼굴이 가려요' : ''}`} onClick={() => tap(p.n)}>{p.n}</button>)}</div></div>;
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '한 사람 고름', hidden: '얼굴이 가림', wheel: '바퀴 의자가 뒷줄', dim: '어두운 곳', done: '저장함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`함께 찍는 사람 ${people.length}명`} title={say} sub={sub} />
        <Off demo={demo} text="자리는 그대로 바꿀 수 있어요. 이어지면 보내요." />
        <svg className="gy-pic pt-rows" viewBox="0 0 420 316" role="img" aria-label={`뒷줄 왼쪽부터 ${back.map((x) => x.n).join(', ')}. 앞줄 왼쪽부터 ${front.map((x) => x.n).join(', ')}${hid.length ? `. ${hid.map((i) => back[i].n).join(', ')} 얼굴이 가려요` : ''}`}>
          {back.map((p, i) => { const y = up(p.wheel ? sat(p) : p.h); return <g key={p.n}><Bust x={X(i)} y={y} s={32} foot={262} cls={pick === p.n ? 'who on' : hid.includes(i) || p.wheel ? 'who bad' : 'who'} /><text x={X(i)} y={y - (hid.includes(i) ? 18 : 9)} textAnchor="middle">{p.n}</text></g>; })}
          {front.map((p, i) => { const y = up(sat(p)) + 14; return <g key={p.n}><Bust x={X(i)} y={y} s={32} foot={262} cls={pick === p.n ? 'who on' : 'who near'} />{p.wheel ? <circle className="wheel" cx={X(i)} cy="248" r="26" /> : <path className="stool" d={`M${X(i) - 24} 262V280M${X(i) + 24} 262V280M${X(i) - 34} 262H${X(i) + 34}`} />}<text x={X(i)} y="302" textAnchor="middle">{p.n}</text></g>; })}
          {hid.map((i) => <circle key={i} className="ring" cx={X(i)} cy={up(back[i].h) + 16} r="25" />)}
        </svg>
        {!thumb && !done && <>
          {(lost.length > 0 || hid.length > 0) && <button className="wc-btn is-filled tw-start" onClick={fix}>{lost.length ? '앞줄로 옮기기' : `${front[hid[0]].n} 자리와 바꾸기`}</button>}
          {row(back, true)}{row(front, false)}
          <Chips legend="찍는 곳" all={['밝아요', '어두워요']} on={[dim ? '어두워요' : '밝아요']} onPick={(v) => setDim(v === '어두워요')} />
          <Line icon="info">{many ? '사람이 많아서 몇 장이면 되는지 셈하기 어려워요. 넉넉히 찍어요' : `${people.length}명이면 적어도 ${shots}장을 찍어요. 눈을 감은 분이 없는 사진을 얻기 쉬워요`}</Line>
          {send.failed && <Line icon="error" warn>저장하지 못했어요. 정한 자리는 그대로 있어요</Line>}{!lost.length && !hid.length && <Go send={send} demo={keep(demo)} label="이 자리로 하기" busy="저장하는 중" again="다시 저장하기" onGo={() => send.go()} />}
        </>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); send.reset(); see(title); }}>자리 바꾸기</button>}
        <Hush thumb={thumb}>{done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 찍은 사진 옮기기 ── */

/** 두 곳의 장수가 같고 사람이 몇 장을 열어 본 뒤에만 비우기를 보인다. 저절로 비우지 않는다. */
export function CardCopy({ thumb = false, card = '카드 1', total = 1204, places = ['가게 컴퓨터', '밖에 두는 저장 장치'], miss = 12 }: P & { card?: string; total?: number; /** 옮기는 두 곳. 첫 곳은 이미 옮겼다 */ places?: [string, string] | string[]; /** 모자란 예시의 장수 */ miss?: number } = {}) {
  const part = Math.round(total * 0.53);
  const [to, setTo] = useState(thumb ? total : 0);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'copy' | 'ask' | 'keep' | 'clear'>('copy');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setTo(s === 'busy' || s === 'failed' ? part : s === 'short' ? total - miss : ['same', 'ready', 'ask', 'keep', 'clear'].includes(s) ? total : 0); setOpen(['ready', 'ask', 'keep', 'clear'].includes(s)); setStep(s === 'ask' || s === 'keep' || s === 'clear' ? (s as typeof step) : 'copy'); send.reset(); });
  const send = useSend(demo, title);
  const busy = send.busy || demo.is('busy'), same = to === total, gone = total - to;
  const say = step === 'clear' ? `${josa(card, '을/를')} 비웠어요` : step === 'keep' ? '카드는 그대로 있어요' : step === 'ask' ? `${card}, 비울까요?` : busy ? '옮기는 중이에요' : send.failed ? '옮기다 멈췄어요' : !to ? '아직 한 곳에만 있어요' : !same ? `${comma(gone)}장이 모자라요` : open ? '이제 비워도 돼요' : '두 곳의 장수가 같아요';
  const sub = step === 'clear' ? `${comma(total)}장이 두 곳에 있어요` : step === 'keep' ? '다시 쓰기 전에 여기서 비워요' : step === 'ask' ? '비우면 카드에서는 되돌릴 수 없어요' : busy ? '끝날 때까지 카드를 빼지 않아요' : send.failed ? `${comma(to)}장은 옮겨졌어요. 카드를 비우지 않아요` : !same ? '카드를 비우지 않아요' : open ? '비우는 것은 직접 눌러 주세요' : '비우기 전에 몇 장을 열어 봐요';
  const copy = () => { setTo(Math.max(to, part)); send.go(() => { setTo(total); send.reset(); }); };
  const go = (s: typeof step) => { setStep(s); see(title); };
  const rows = [{ t: card, n: total, k: 'src' }, { t: places[0], n: total, k: 'dst' }, { t: places[1], n: to, k: 'dst' }];
  return (
    <States demo={demo} thumb={thumb} more={{ busy: '옮기는 중', short: '장수가 모자람', same: '장수가 같음', ready: '열어 봄', ask: '비우기 전', keep: '나중에 비움', clear: '비움' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`오늘 찍은 ${comma(total)}장`} title={say} sub={sub} />
        <Off demo={demo} text="인터넷이 없어도 옮길 수 있어요." />
        <ul className="pt-bars">{rows.map((r, i) => { const empty = i === 0 && step === 'clear'; return <li key={r.t} data-k={r.k} data-short={!empty && r.n < total ? '' : undefined}><span><b>{r.t}</b><span>{empty ? '비었어요' : `${comma(r.n)}장`}</span></span><span className="pt-bar" aria-hidden="true"><i style={{ width: `${empty ? 0 : (r.n / total) * 100}%` }} /></span>{!empty && r.n < total && r.n > 0 && !busy && <small className="cr-warn">{comma(total - r.n)}장이 아직 없어요</small>}</li>; })}</ul>
        {!thumb && step === 'copy' && !same && <button className="wc-btn is-filled tw-start" aria-disabled={busy || undefined} onClick={() => { if (!busy) copy(); }}>{busy ? '옮기는 중' : send.failed ? '이어서 옮기기' : to ? `모자란 ${comma(gone)}장 옮기기` : `${josa(places[1], '으로/로')} 옮기기`}</button>}
        {!thumb && step === 'copy' && same && <><Check on={open} onFlip={() => setOpen(!open)} title="두 곳에서 몇 장을 열어 봤어요" note={open ? '이제 카드를 비울 수 있어요' : '처음과 가운데, 끝을 열어 보면 비우기가 나와요'} /><div className="gy-two">{open && <button className="wc-btn is-outline" onClick={() => go('ask')}>카드 비우기</button>}<button className="wc-btn is-outline" onClick={() => go('keep')}>나중에 비우기</button></div></>}
        {!thumb && step === 'ask' && <div className="gy-two"><button className="wc-btn is-danger" onClick={() => go('clear')}>{card} 비우기</button><button className="wc-btn is-outline" onClick={() => go('keep')}>그대로 두기</button></div>}
        {!thumb && (step === 'keep' || step === 'clear') && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); if (step === 'clear') { setTo(0); setOpen(false); } else { setTo(total); setOpen(false); } go('copy'); }}>{step === 'keep' ? '비우러 가기' : '다음 카드 옮기기'}</button>}
        <Hush thumb={thumb}>{busy || send.failed ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 손님 사진 고르기 ── */

export type Proof = { who: string; /** 그림에 그릴 사람 수 */ n: number; /** 눈을 감은 분이 있다 */ blink?: boolean };
const PROOFS: Proof[] = [{ who: '온 가족', n: 5 }, { who: '온 가족', n: 5, blink: true }, { who: '할머니와 아이들', n: 3 }, { who: '부모님', n: 2 }, { who: '아이들', n: 2 }, { who: '할머니', n: 1 }, { who: '첫째', n: 1 }, { who: '둘째', n: 1, blink: true }];
const Print = ({ p }: { p: Proof }) => { const s = p.n > 3 ? 20 : p.n > 1 ? 28 : 40, gap = p.n > 3 ? 23 : 40; return <svg className="pt-print" viewBox="0 0 132 96" aria-hidden="true"><rect className="paper" width="132" height="96" />{Array.from({ length: p.n }, (_, i) => <Bust key={i} x={66 + (i - (p.n - 1) / 2) * gap} y={96 - s * 2 + (i % 2) * 4} s={s} shut={p.blink && i === p.n - 1} />)}</svg>; };

/** 처음 값에 든 장수와 원본 파일 값을 먼저 쓴다. 넘겨도 막지 않고 모두 얼마가 되는지 바로 쓴다. */
export function ProofPick({ thumb = false, name = '한지우', proofs = PROOFS, pack = 4, base = 80000, each = 10000, file = 0, until = '1월 11일' }: P & { name?: string; proofs?: Proof[]; /** 처음 값에 든 장수 */ pack?: number; base?: number; each?: number; /** 원본 파일 값. 0이면 들어 있다 */ file?: number; until?: string } = {}) {
  const [on, setOn] = useState<number[]>(thumb ? [0, 2] : []);
  const [later, setLater] = useState(false);
  const [few, setFew] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setOn(s === 'some' ? [0, 2] : s === 'blink' ? [1] : s === 'extra' ? [0, 2, 3, 4, 5] : ['full', 'done', 'failed'].includes(s) ? [0, 2, 3, 4] : []); setLater(s === 'later'); setFew(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const more = Math.max(0, on.length - pack), left = pack - on.length, sum = base + more * each, shut = on.filter((i) => proofs[i].blink);
  const files = file ? `원본 파일은 ${comma(file)}원이 따로 들어요` : '원본 파일도 처음 값에 들어 있어요';
  const say = done ? '고른 사진을 적었어요' : later ? '집에서 천천히 고르세요' : more ? `${more}장 더 골라서 ${comma(more * each)}원이 더해져요` : !on.length ? `${pack}장을 골라 주세요` : left ? `${left}장 더 고를 수 있어요` : `${pack}장을 다 골랐어요`;
  const sub = done ? `${on.map((i) => `${i + 1}번`).join(', ')}, 모두 ${comma(sum)}원` : later ? `${until}까지 골라 주시면 돼요` : more ? `모두 ${comma(sum)}원이에요` : !on.length ? files : left ? `처음 값 ${comma(base)}원 그대로예요` : `더 고르면 한 장에 ${comma(each)}원이에요`;
  const go = () => { if (left > 0 && !few) { setFew(true); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '고르는 중', blink: '눈 감은 사진', full: '다 고름', extra: '더 고름', later: '집에서 고름', done: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님 가족사진`} title={say} sub={sub} />
        <Off demo={demo} text="사진은 고를 수 있어요. 보내는 것은 이어지면 해요." />
        {!done && !later && <div className="pt-grid" role="group" aria-label="사진">{proofs.slice(0, thumb ? 4 : 99).map((p, i) => <button key={i} type="button" tabIndex={thumb ? -1 : undefined} aria-pressed={on.includes(i)} aria-label={`${i + 1}번, ${p.who}${p.blink ? ', 눈을 감은 분이 있어요' : ''}`} onClick={() => { setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i].sort((a, b) => a - b)); setFew(false); }}><Print p={p} /><span><b>{i + 1}번</b>{on.includes(i) && <Icon name="check" size={20} />}</span><small>{p.blink ? '눈 감은 분 있음' : p.who}</small></button>)}</div>}
        {!done && !later && !thumb && <>
          {shut.length > 0 && <Line icon="info">{shut.map((i) => `${i + 1}번`).join(', ')}에는 눈을 감은 분이 있어요. 그대로 고르셔도 돼요</Line>}
          <Kv rows={[['처음 값', `${pack}장, ${comma(base)}원`], ['더 고르면', `한 장에 ${comma(each)}원`], ['원본 파일', file ? `${comma(file)}원` : '처음 값에 있어요'], ['지금', `${on.length}장, ${comma(sum)}원`]]} />
          {few && left > 0 && <p className="cr-warn" role="alert">{left}장을 덜 골랐어요. 이대로 하셔도 돼요</p>}{send.failed && <Line icon="error" warn>보내지 못했어요. 고른 사진은 그대로 있어요</Line>}
          <div className="gy-two"><Go send={send} demo={demo} label={few && left > 0 ? '이대로 하기' : '이 사진으로 하기'} busy="보내는 중" again="다시 보내기" onGo={go} /><button className="wc-btn is-outline" onClick={() => { if (demo.state !== 'normal') demo.back(); setOn(on); setLater(true); see(title); }}>집에서 고를게요</button></div>
        </>}
        {(done || later) && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setOn(on); setLater(false); send.reset(); see(title); }}>{done ? '다시 고르기' : '지금 고르기'}</button>}
        <Hush thumb={thumb}>{on.length && !done && !later ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 고칠 곳 적기 ── */

const PLACES = [{ t: '이마', x: 210, y: 62 }, { t: '눈 밑', x: 184, y: 104 }, { t: '볼', x: 240, y: 118 }, { t: '머리카락', x: 146, y: 74 }, { t: '옷', x: 210, y: 222 }, { t: '배경', x: 330, y: 70 }];
const HOWS = ['지우기', '옅게 하기', '그대로 두기'];
type Note = { at: string; how: string };
const Face = ({ notes, plain, label }: { notes: Note[]; plain?: boolean; label: string }) => <svg className="gy-pic pt-face" viewBox="0 0 420 260" role="img" aria-label={label}><rect className="paper" x="60" y="6" width="300" height="248" /><path className="hair" d="M142 150Q128 26 210 24Q292 26 278 150Z" /><Bust x={210} y={36} s={122} /><path className="lip" d="M184 100q7 6 14 0M222 100q7 6 14 0M196 130q14 9 28 0" />{!plain && notes.map((n, i) => { const p = PLACES.find((x) => x.t === n.at)!; return <g key={n.at}><circle className={n.how === HOWS[2] ? 'spot keep' : 'spot'} cx={p.x} cy={p.y} r="16" /><text x={p.x} y={p.y + 6} textAnchor="middle" className={n.how === HOWS[2] ? undefined : 'in'}>{i + 1}</text></g>; })}</svg>;

/** 고칠 곳은 손님이 고른다. 적지 않은 곳은 그대로 두고, 그대로 둘 곳도 적는다. */
export function RetouchNote({ thumb = false, name = '한지우', kind = '이력서', raw = false, turns = 2 }: P & { name?: string; kind?: string; /** 고치면 안 되는 사진 */ raw?: boolean; /** 다시 부탁할 수 있는 횟수 */ turns?: number } = {}) {
  const [notes, setNotes] = useState<Note[]>(thumb ? [{ at: '이마', how: HOWS[1] }, { at: '볼', how: HOWS[2] }] : []);
  const [at, setAt] = useState('');
  const [step, setStep] = useState<'note' | 'sent' | 'see' | 'ok'>('note');
  const [left, setLeft] = useState(turns);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setNotes(s === 'pick' ? [{ at: '이마', how: HOWS[1] }] : ['keep', 'sent', 'see', 'ok', 'failed'].includes(s) ? [{ at: '이마', how: HOWS[1] }, { at: '볼', how: HOWS[2] }] : []); setAt(''); setStep(s === 'sent' || s === 'see' || s === 'ok' ? (s as typeof step) : 'note'); setLeft(turns); setBad(false); send.reset(); });
  const send = useSend(demo, title), lock = raw || demo.is('lock');
  const fixes = notes.filter((n) => n.how !== HOWS[2]), stay = notes.filter((n) => n.how === HOWS[2]);
  const say = lock ? '얼굴을 고치지 않는 사진이에요' : { note: notes.length ? `${notes.length}곳을 적었어요` : '고치고 싶은 곳이 있으세요?', sent: '고칠 곳을 보냈어요', see: '고친 사진을 봐 주세요', ok: '이 사진으로 정했어요' }[step];
  const sub = lock ? '여권 사진은 고치면 돌려받을 수 있어요. 마음에 안 드시면 다시 찍어요' : { note: '적지 않은 곳은 그대로 둬요', sent: '다 고치면 고치기 전과 함께 보여 드려요', see: left ? `${left}번 더 부탁하실 수 있어요` : '더 고치려면 값을 먼저 알려 드려요', ok: '고치기 전 사진도 함께 드려요' }[step];
  const add = (how: string) => { setNotes([...notes.filter((n) => n.at !== at), { at, how }]); setAt(''); setBad(false); };
  const go = () => { if (!notes.length) { setBad(true); area.current?.querySelector('button')?.focus(); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  const to = (s: typeof step) => { setStep(s); see(title); };
  const said = notes.map((n, i) => `${i + 1} ${n.at} ${n.how}`).join(', ');
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '한 곳 적음', keep: '그대로 둘 곳', lock: '여권 사진', sent: '보냄', see: '고친 뒤 보기', ok: '정함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, ${lock ? '여권' : kind} 사진`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 적을 수 있어요. 이어지면 보내요." />
        {step === 'see' && !lock ? <div className="pt-pair"><figure><Face notes={[]} plain label="고치기 전 사진" /><figcaption>고치기 전</figcaption></figure><figure><Face notes={notes} label={`고친 뒤 사진. ${said}`} /><figcaption>고친 뒤</figcaption></figure></div> : <Face notes={lock ? [] : notes} label={notes.length && !lock ? `사진. ${said}` : '사진. 적은 곳이 없어요'} />}
        {!lock && !thumb && step === 'note' && <>
          <div className="fw-asks"><Chips legend="어디인가요?" area={area} all={PLACES.map((x) => x.t)} on={[at]} onPick={(v) => { setAt(v === at ? '' : v); setBad(false); }} err={bad && '한 곳을 고르거나, 고칠 곳이 없다고 눌러 주세요'} />{at && <Chips legend={`${at}, 어떻게 할까요?`} all={HOWS} on={[notes.find((n) => n.at === at)?.how ?? '']} onPick={add} />}</div>
          {notes.length > 0 && <ul className="by-rows">{notes.map((n, i) => <li key={n.at}><span className="ai-grow"><b>{i + 1}. {n.at}</b><span>{n.how}</span></span><button className="wc-btn is-outline" aria-label={`${n.at} 빼기`} onClick={() => { setNotes(notes.filter((x) => x !== n)); see(title); }}>빼기</button></li>)}</ul>}
          {send.failed && <Line icon="error" warn>보내지 못했어요. 적은 것은 그대로 있어요</Line>}<div className="gy-two"><Go send={send} demo={keep(demo)} label="이대로 부탁하기" busy="보내는 중" again="다시 보내기" onGo={go} /><button className="wc-btn is-outline" onClick={() => { setNotes([]); to('ok'); }}>고칠 곳 없어요</button></div>
        </>}
        {!lock && !thumb && step !== 'note' && notes.length > 0 && <Kv rows={[...(fixes.length ? [['고치는 곳', fixes.map((n) => `${n.at} ${n.how}`).join(', ')] as [string, string]] : []), ...(stay.length ? [['그대로 두는 곳', stay.map((n) => n.at).join(', ')] as [string, string]] : [])]} />}
        {!lock && !thumb && step === 'sent' && <button className="wc-btn is-outline tw-start" onClick={() => to('see')}>고친 사진 보기</button>}
        {!lock && !thumb && step === 'see' && <div className="gy-two"><button className="wc-btn is-filled" onClick={() => to('ok')}>이 사진으로 할게요</button><button className="wc-btn is-outline" disabled={!left} onClick={() => { setLeft(left - 1); to('note'); }}>다시 부탁하기</button></div>}
        {!lock && !thumb && step === 'ok' && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setNotes(notes); to('note'); }}>다시 적기</button>}
      </div>
    </States>
  );
}

/* ── 사진 써도 되는지 ── */

export type Asked = { n: string; /** 보호자가 정하는 아이 */ kid?: boolean };
const ASKED: Asked[] = [{ n: '어머니' }, { n: '아버지' }, { n: '지안', kid: true }];
const USES = ['가게 안 액자', '가게 누리집', '사회관계망', '광고지'];

/** 미리 켜 두지 않고 쓰는 곳마다 따로 여쭙는다. 모두 괜찮다고 한 곳에만 쓴다. */
export function PhotoConsent({ thumb = false, people = ASKED, uses = USES, until = '2027년 12월 28일', down = '12월 30일' }: P & { people?: Asked[]; uses?: string[]; until?: string; /** 그만 쓰기로 하면 다 내리는 날 */ down?: string } = {}) {
  const none = () => Object.fromEntries(people.map((p) => [p.n, [] as string[]]));
  const [yes, setYes] = useState<Record<string, string[]>>(none);
  const [who, setWho] = useState(0);
  const [kid, setKid] = useState(false);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'ask' | 'sum' | 'saved' | 'stop'>('ask');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const all = (v: string[]) => Object.fromEntries(people.map((p) => [p.n, v])); setYes(s === 'some' ? { ...none(), [people[0].n]: uses.slice(0, 2) } : s === 'kid' ? { ...all(uses.slice(0, 2)), [people[people.length - 1].n]: [] } : s === 'differ' ? { ...all(uses.slice(0, 2)), [people[1].n]: uses.slice(0, 1) } : ['saved', 'stop', 'failed'].includes(s) ? all(uses.slice(0, 2)) : none()); setWho(s === 'kid' ? people.length - 1 : 0); setKid(false); setBad(false); setStep(s === 'nobody' || s === 'differ' || s === 'failed' ? 'sum' : s === 'saved' || s === 'stop' ? (s as typeof step) : 'ask'); send.reset(); });
  const send = useSend(demo, title);
  const p = people[who], ok = uses.filter((u) => people.every((x) => yes[x.n]?.includes(u)));
  const say = step === 'stop' ? '바로 내릴게요' : step === 'saved' ? '적었어요' : step === 'sum' ? (ok.length ? `${ok.length}곳에만 써요` : '아무 데도 쓰지 않아요') : p.kid ? `${p.n} 보호자께 여쭤요` : `${p.n}께 여쭤요`;
  const sub = step === 'stop' ? `${down}까지 모두 내리고 알려 드려요` : step === 'saved' ? (ok.length ? `${ok.join(', ')}에 ${until}까지 써요` : '사진은 손님께만 드려요') : step === 'sum' ? (ok.length ? `모두 괜찮다고 하신 곳은 ${josa(ok.join(', '), '이에요/예요')}` : '사진은 손님께만 드려요') : '안 된다고 하셔도 값과 사진은 같아요';
  const next = () => { if (p.kid && yes[p.n].length && !kid) { setBad(true); form.current?.querySelector<HTMLInputElement>('[data-kid] input')?.focus(); return; } setBad(false); if (who < people.length - 1) setWho(who + 1); else setStep('sum'); see(title); };
  const to = (s: typeof step) => { setStep(s); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '몇 곳 고름', kid: '아이', nobody: '모두 안 됨', differ: '서로 다름', saved: '적음', stop: '그만 쓰기' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'ask' ? `사진에 나온 ${people.length}명 가운데 ${who + 1}번째` : `사진에 나온 ${people.length}명`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 여쭙고 적을 수 있어요. 이어지면 보내요." />
        {step === 'ask' && <><div ref={form} className="pt-uses" role="group" aria-label={`${p.n}, 써도 되는 곳`}>{uses.slice(0, thumb ? 3 : 99).map((u) => <Check key={u} on={yes[p.n].includes(u)} onFlip={() => { if (!thumb) setYes({ ...yes, [p.n]: flip(yes[p.n], u) }); }} title={u} />)}{p.kid && !thumb && yes[p.n].length > 0 && <div data-kid=""><Check on={kid} onFlip={() => { setKid(!kid); setBad(false); }} title={`${p.n}에게도 물었어요`} note={bad ? <span className="cr-warn">아이에게도 묻고 나서 눌러 주세요</span> : '싫다고 하면 쓰지 않아요'} /></div>}</div>
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={next}>{yes[p.n].length ? `이 ${yes[p.n].length}곳은 괜찮아요` : '모두 안 돼요'}</button>{who > 0 && <button className="wc-btn is-outline" onClick={() => { setWho(who - 1); setBad(false); see(title); }}>앞사람으로</button>}</div>}</>}
        {step === 'sum' && <div className="pt-scroll"><table className="pt-table"><thead><tr><th scope="col">쓰는 곳</th>{people.map((x) => <th key={x.n} scope="col">{x.n}</th>)}</tr></thead><tbody>{uses.map((u) => <tr key={u} data-ok={ok.includes(u) ? '' : undefined}><th scope="row">{u}</th>{people.map((x) => <td key={x.n}>{yes[x.n].includes(u) ? '네' : '아니요'}</td>)}</tr>)}</tbody></table></div>}
        {step === 'sum' && !thumb && <><p className="wc-muted">{until}까지예요. 그 전에도 언제든 그만 쓰라고 하실 수 있어요</p>{send.failed && <Line icon="error" warn>적지 못했어요. 적힐 때까지 어디에도 쓰지 않아요</Line>}<div className="wc-row"><Go send={send} demo={keep(demo)} label="이대로 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('saved'); send.reset(); })} /><button className="wc-btn is-outline" onClick={() => { setWho(0); to('ask'); }}>처음부터 고치기</button></div></>}
        {step === 'stop' && <Kv rows={(ok.length ? ok : uses.slice(0, 2)).map((u) => [u, '내려요'])} />}
        {step === 'saved' && !thumb && <div className="wc-row">{ok.length > 0 && <button className="wc-btn is-outline" onClick={() => to('stop')}>그만 쓰기</button>}<button className="wc-btn is-outline" onClick={() => { if (demo.state !== 'normal') { demo.back(); setYes(yes); } setWho(0); to('ask'); }}>바꾸기</button></div>}
        {step === 'stop' && !thumb && <Line icon="info">얼굴만 흐리게 해서 계속 쓰지 않아요</Line>}
      </div>
    </States>
  );
}

/* ── 아기 촬영 돌보기 ── */

export type Pose = { t: string; hold: string; /** 받치는 곳을 바꿔 두 장을 찍고 합친다 */ two?: [string, string] };
const POSES: Pose[] = [{ t: '담요에 싸기', hold: '머리 옆에 손을 둬요' }, { t: '옆으로 눕기', hold: '등과 엉덩이를 받쳐요' }, { t: '턱 괴기', hold: '머리와 손목을 번갈아 받쳐요', two: ['머리를 받친 사진', '손목을 받친 사진'] }];
const WHYS = [{ t: '울어요', do: '보호자께 안겨 드려요' }, { t: '추워 보여요', do: '담요로 싸고 방을 데워요' }, { t: '배고파 보여요', do: '먹이고 천천히 쉬어요' }, { t: '그냥 쉴래요', do: '준비되면 말씀해 주세요' }];
/** 누운 아기와 받치는 손. 손은 자리와 말을 함께 쓴다. */
const Baby = ({ x, hand, w = 190 }: { x: number; hand: 'head' | 'back' | 'wrist'; w?: number }) => { const k = w / 190, at = hand === 'head' ? [40, 48] : hand === 'wrist' ? [84, 112] : [136, 46]; return <g transform={`translate(${x} 10) scale(${k})`}><path className="wrap" d="M74 60Q120 36 164 66Q184 84 168 104Q120 124 78 106Z" /><circle className="face" cx="56" cy="80" r="30" /><path className="lip" d="M41 77q5 5 10 0M60 77q5 5 10 0M50 92q6 5 12 0" /><g className="hand" transform={`translate(${at[0]} ${at[1]})`}><rect x="-26" y="-15" width="52" height="30" rx="15" /><text y="6" textAnchor="middle">손</text></g></g>; };

/** 붙잡는 사람을 정한 뒤에 시작하고, 힘들어하면 까닭보다 먼저 멈춘다. */
export function BabyShoot({ thumb = false, name = '한봄', shooter = '김하늘', crew = ['이도윤', '박서연', '보호자'], poses = POSES, temp = 26, warm = [25, 28] }: P & { name?: string; /** 찍는 사람. 붙잡는 사람이 될 수 없다 */ shooter?: string; crew?: string[]; poses?: Pose[]; temp?: number; /** 가게가 정한 방 온도 */ warm?: number[] } = {}) {
  const [who, setWho] = useState(thumb ? crew[0] : '');
  const [pose, setPose] = useState(thumb ? poses[1].t : '');
  const [told, setTold] = useState(false);
  const [why, setWhy] = useState('');
  const [step, setStep] = useState<'set' | 'go' | 'stop' | 'end'>(thumb ? 'go' : 'set');
  const [got, setGot] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const on = !['normal', 'offline', 'cold'].includes(s); setWho(on ? crew[0] : ''); setPose(on ? poses[s === 'two' ? 2 : 1].t : ''); setTold(s === 'two'); setWhy(s === 'rest' ? WHYS[1].t : ''); setGot(s === 'end' || s === 'failed' ? [poses[0].t] : []); setStep(s === 'go' || s === 'two' ? 'go' : s === 'stop' || s === 'rest' ? 'stop' : s === 'end' || s === 'failed' ? 'end' : 'set'); setBad(''); send.reset(); });
  const send = useSend(demo, title), t = demo.is('cold') ? warm[0] - 4 : temp, cold = t < warm[0] || t > warm[1];
  const it = poses.find((x) => x.t === pose), rest = WHYS.find((x) => x.t === why);
  const say = send.done ? '적어 뒀어요' : step === 'set' ? (cold ? (t < warm[0] ? '방을 먼저 데워요' : '방을 먼저 식혀요') : '누가 붙잡나요?') : step === 'go' ? `${who} 님이 붙잡고 있어요` : step === 'stop' ? (rest ? rest.do : '멈췄어요') : '오늘은 여기까지 찍어요';
  const sub = send.done ? '다음에 오시면 이어서 찍어요' : step === 'set' ? (cold ? `지금 ${t}도예요. ${warm[0]}~${warm[1]}도가 되면 시작해요` : '정하기 전에는 시작하지 않아요') : step === 'go' ? `${it?.hold}. 손을 떼지 않아요` : step === 'stop' ? '서두르지 않아요. 못 찍은 것은 다른 날에 찍어도 돼요' : '못 찍은 자세는 다른 날에 찍을 수 있어요';
  const start = () => { const b = !who ? 'who' : !pose ? 'pose' : it?.two && !told ? 'told' : ''; if (b) { setBad(b); if (b === 'told') setTimeout(() => form.current?.querySelector<HTMLInputElement>('input')?.focus()); else seeBad(form); return; } setBad(''); setStep('go'); see(title); };
  const to = (s: typeof step) => { setStep(s); setWhy(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ cold: '방이 추움', ready: '준비됨', go: '찍는 중', two: '두 장을 합침', stop: '멈춤', rest: '쉬는 중', end: '끝냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 아기, 찍는 사람 ${shooter}`} title={say} sub={sub} />
        <Off demo={demo} text="붙잡기와 멈춤은 그대로 해요. 적는 것은 이어지면 보내요." />
        {step === 'set' && !thumb && <><div ref={form} className="fw-asks"><Chips legend="붙잡는 사람" all={crew} on={[who]} onPick={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '찍는 사람 말고 한 사람을 골라 주세요'} /><Chips legend="자세" all={poses.map((x) => x.t)} on={[pose]} onPick={(v) => { setPose(v); setTold(false); setBad(''); }} err={bad === 'pose' && '자세를 골라 주세요'} />{it?.two && <Check on={told} onFlip={() => { setTold(!told); setBad(''); }} title="두 장을 합친다고 보호자께 알렸어요" note={bad === 'told' ? <span className="cr-warn">먼저 알리고 나서 눌러 주세요</span> : '아기 혼자 이 자세를 하지 않아요'} />}</div><Kv rows={[['방 온도', `${t}도`], ['가게가 정한 온도', `${warm[0]}~${warm[1]}도`]]} /><button className="wc-btn is-filled tw-start" disabled={cold} onClick={start}>찍기 시작</button></>}
        {step === 'go' && it && <><svg className="gy-pic pt-baby" viewBox="0 0 420 160" role="img" aria-label={it.two ? `${it.two.join('과 ')}을 합쳐요` : `${pose}. ${it.hold}`}>{it.two ? <><Baby x={6} hand="head" /><text className="plus" x="210" y="98" textAnchor="middle">＋</text><Baby x={224} hand="wrist" /></> : <Baby x={90} hand={it === poses[0] ? 'head' : 'back'} w={220} />}</svg>{it.two && !thumb && <Line icon="info">{it.two.join('과 ')}을 따로 찍어 합쳐요</Line>}<button className="dt-stop" onClick={thumb ? undefined : () => to('stop')} tabIndex={thumb ? -1 : undefined}><Icon name="pause" size={34} />멈추기</button>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setGot(got.includes(pose) ? got : [...got, pose]); setPose(''); setTold(false); to('set'); }}>이 자세 다 찍었어요</button>}</>}
        {step === 'stop' && !thumb && <><Chips legend="지금 아기는 어떤가요?" all={WHYS.map((x) => x.t)} on={[why]} onPick={(v) => setWhy(v === why ? '' : v)} /><div className="gy-two"><button className="wc-btn is-outline" onClick={() => to(demo.state === 'normal' && !pose ? 'set' : 'go')}>다시 찍기</button><button className="wc-btn is-outline" onClick={() => to('end')}>오늘은 그만하기</button></div></>}
        {step === 'end' && !thumb && <><Kv rows={[['찍은 자세', got.length ? got.join(', ') : '아직 없어요'], ['다음에', poses.filter((x) => !got.includes(x.t)).map((x) => x.t).join(', ') || '남은 자세가 없어요']]} />{send.failed && <Line icon="error" warn>적지 못했어요. 찍은 사진은 그대로 있어요</Line>}{!send.done ? <Go send={send} demo={keep(demo)} label="적어 두기" busy="적는 중" again="다시 적기" onGo={() => send.go()} /> : <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); setPose(''); setTold(false); to('set'); }}>이어서 찍기</button>}</>}
        <Hush thumb={thumb}>{step === 'stop' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

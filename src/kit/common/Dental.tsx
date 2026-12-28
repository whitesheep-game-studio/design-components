import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './bakery.css';
import './gym.css';
import './dental.css';

/*
 * WSDS 1.47.0 치과 8종.
 * 사람과 값, 날짜는 지어낸 예시다. 없는 이, 볼 것, 소독 숫자, 방법과 값, 거즈 시간과 날수는 치과가 정하고 앱이 넘긴다.
 * 오른쪽과 왼쪽은 늘 환자의 쪽이고 병 이름을 말하지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const TODAY = '2026-12-28';
const DAY = 86400000;
const plus = (d: string, n: number) => new Date(Date.parse(d) + n * DAY).toISOString().slice(0, 10);
const gap = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
const short = (d: string) => { const [, m, n] = d.split('-').map(Number); return `${m}월 ${n}일`; };
const full = (d: string) => `${d.slice(0, 4)}년 ${short(d)}`;
/** 860 → 오후 2시 20분 */
const clock = (m: number) => { const h = Math.floor(m / 60) % 24, r = m % 60; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${r ? ` ${r}분` : ''}`; };
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const CREW = ['김하늘', '이도윤', '박서연'];

/* ── 이 번호와 그림 ── */

const NAMES = ['가운데 앞니', '옆 앞니', '송곳니', '첫째 작은어금니', '둘째 작은어금니', '첫째 큰어금니', '둘째 큰어금니', '사랑니'];
const MILK = ['가운데 앞니', '옆 앞니', '송곳니', '첫째 어금니', '둘째 어금니'];
const SIDES = ['오른쪽 위', '왼쪽 위', '왼쪽 아래', '오른쪽 아래'];
/** 화면에 놓는 차례. 환자의 오른쪽이 왼편에 온다. */
const LAID = [SIDES[0], SIDES[1], SIDES[3], SIDES[2]];
const quad = (no: number) => (Math.floor(no / 10) - 1) % 4;
/** 46 → 오른쪽 아래 첫째 큰어금니 */
export const toothName = (no: number) => `${SIDES[quad(no)]} ${(no > 50 ? MILK : NAMES)[(no % 10) - 1]}`;

const CROWN = ['M12 26Q9 48 14 50H26Q31 48 28 26Q20 22 12 26Z', 'M11 26Q8 42 20 52Q32 42 29 26Q20 21 11 26Z', 'M9 26Q6 46 13 50Q20 46 27 50Q34 46 31 26Q20 21 9 26Z', 'M5 26Q2 46 8 50Q14 46 20 50Q26 46 32 50Q38 46 35 26Q20 20 5 26Z'];
const ROOT = ['M13 25Q16 5 20 5Q24 5 27 25', 'M13 25Q15 2 20 2Q25 2 27 25', 'M11 25Q15 6 20 6Q25 6 29 25', 'M6 25Q7 6 12 6Q16 8 18 22M22 22Q24 8 28 6Q33 6 34 25'];
const kind = (no: number) => { const n = no % 10; return n < 3 ? 0 : n === 3 ? 1 : n < 6 && no < 50 ? 2 : 3; };
const Tooth = ({ no, gone }: { no: number; gone?: boolean }) => <svg className="dt-tooth" data-gone={gone ? '' : undefined} viewBox="0 0 40 56" aria-hidden="true"><g transform={quad(no) > 1 ? 'matrix(1 0 0 -1 0 56)' : undefined}><path className="root" d={ROOT[kind(no)]} /><path className="crown" d={CROWN[kind(no)]} /></g></svg>;

/** 입안 전체 그림. 고른 이는 채우고 번호를 쓴다. 없는 이는 점선이다. */
function Mouth({ on, gone = [], kid = false }: { on: number[]; gone?: number[]; kid?: boolean }) {
  const n = kid ? 5 : 8, qs = kid ? [5, 6, 7, 8] : [1, 2, 3, 4];
  const spot = (no: number, r = 1) => { const q = quad(no), t = (((no % 10) - 0.5) / n) * (kid ? 1.35 : 1.5), sx = q === 0 || q === 3 ? -1 : 1, up = q < 2; return { x: 210 + sx * 112 * r * Math.sin(t), y: up ? 134 - 104 * r * Math.cos(t) : 166 + 104 * r * Math.cos(t) }; };
  /** 옆의 이도 골랐으면 번호를 안쪽으로 들여 겹치지 않게 한다. */
  const in2 = (no: number): boolean => on.includes(no - 1) && !in2(no - 1);
  return (
    <svg className="gy-pic dt-mouth" viewBox="0 0 420 300" role="img" aria-label={on.length ? `입안 그림. ${on.map((x) => `${toothName(x)} ${x}번`).join(', ')}` : '입안 그림. 고른 이가 없어요'}>
      <text className="dim" x="210" y="118" textAnchor="middle">위</text><text className="dim" x="210" y="196" textAnchor="middle">아래</text>
      <text x="4" y="146">환자의</text><text x="4" y="168">오른쪽</text><text x="416" y="146" textAnchor="end">환자의</text><text x="416" y="168" textAnchor="end">왼쪽</text>
      {qs.flatMap((q) => Array.from({ length: n }, (_, i) => q * 10 + i + 1)).map((no) => { const p = spot(no), k = kind(no); return <ellipse key={no} className={on.includes(no) ? 'on' : gone.includes(no) ? 'gone' : 'tooth'} cx={p.x} cy={p.y} rx={k === 3 ? 13 : 10} ry={k === 3 ? 11 : 9} />; })}
      {on.map((no) => { const p = spot(no, in2(no) ? 0.46 : 0.7); return <text key={no} className="no" x={p.x} y={p.y + 6} textAnchor="middle">{no}</text>; })}
    </svg>
  );
}

/** 쪽을 고르면 그쪽 이가 크게 나온다. 앞뒤 화살표로 옆의 이로 옮긴다. */
function Picker({ side, onSide, on, onPick, gone = [], kid = false, err, area }: { side: string; onSide: (v: string) => void; on: number[]; onPick: (no: number) => void; gone?: number[]; kid?: boolean; err?: string | false; area?: React.RefObject<HTMLFieldSetElement | null> }) {
  const q = SIDES.indexOf(side), n = kid ? 5 : 8, base = (q + 1 + (kid ? 4 : 0)) * 10;
  const row = Array.from({ length: n }, (_, i) => base + i + 1), list = q === 0 || q === 3 ? row.reverse() : row;
  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const all = [...e.currentTarget.querySelectorAll('button')], at = all.indexOf(document.activeElement as HTMLButtonElement);
    all[at + d]?.focus(); e.preventDefault();
  };
  return (
    <div className="fw-asks">
      <Chips legend="환자의 어느 쪽인가요?" area={area} all={LAID} on={[side]} onPick={onSide} err={err} />
      {q >= 0 && <div className="dt-side"><p className="wc-muted dt-ends"><span>{q === 0 || q === 3 ? '안쪽 어금니' : '가운데 앞니'}</span><span>{q === 0 || q === 3 ? '가운데 앞니' : '안쪽 어금니'}</span></p><div className="dt-row" data-n={n} role="group" aria-label={`${side} 이`} onKeyDown={move}>{list.map((no) => <button key={no} type="button" className="dt-pick" aria-pressed={on.includes(no)} aria-label={`${toothName(no)}, ${no}번${gone.includes(no) ? ', 없는 이' : ''}`} onClick={() => onPick(no)}><Tooth no={no} gone={gone.includes(no)} /><b>{no}</b></button>)}</div></div>}
    </div>
  );
}

/* ── 치아 표 고르기 ── */

/** 번호와 쉬운 이름을 함께 쓴다. 없는 이를 고르면 막지 않고 다시 보자고 한다. */
export function ToothChart({ thumb = false, name = '정이든', gone = [36, 18] }: P & { name?: string; /** 지난 기록에 없는 이 */ gone?: number[] } = {}) {
  const [on, setOn] = useState<number[]>(thumb ? [46] : []);
  const [side, setSide] = useState('');
  const [kid, setKid] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setKid(s === 'kid'); setOn(s === 'kid' ? [75] : s === 'many' ? [46, 47, 15] : s === 'gone' ? [36] : ['pick', 'done', 'failed'].includes(s) ? [46] : []); setSide(s === 'kid' || s === 'gone' ? SIDES[2] : ['pick', 'many', 'done', 'failed'].includes(s) ? SIDES[3] : ''); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const lost = kid ? [] : on.filter((x) => gone.includes(x));
  const say = done ? '적었어요' : on.length > 1 ? `${on.length}개를 골랐어요` : on.length ? toothName(on[0]) : '치료할 이를 골라 주세요';
  const sub = done ? on.map((x) => `${toothName(x)} ${x}번`).join(', ') : on.length > 1 ? '하나씩 지울 수 있어요' : on.length ? `${on[0]}번이에요` : '왼쪽과 오른쪽은 환자의 쪽이에요';
  const go = () => { if (!on.length) { setBad(true); area.current?.querySelector('button')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '하나 고름', many: '여러 개', kid: '젖니', gone: '없는 이를 고름', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, ${kid ? '젖니' : '간니'} 표`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 고르고 적을 수 있어요. 이어지면 보내요." />
        <Mouth on={on} gone={kid ? [] : gone} kid={kid} />
        {!thumb && !done && <>
          <ul className="gy-key"><li><i data-k="left" />고른 이</li>{!kid && gone.length > 0 && <li><i data-k="rest" />없는 이</li>}</ul>
          <Chips legend="어느 표를 볼까요?" all={['간니', '젖니']} on={[kid ? '젖니' : '간니']} onPick={(v) => { if ((v === '젖니') !== kid) { setKid(v === '젖니'); setOn([]); setBad(false); } }} />
          <Picker side={side} onSide={(v) => { setSide(v); setBad(false); }} on={on} onPick={(x) => { setOn(on.includes(x) ? on.filter((y) => y !== x) : [...on, x]); setBad(false); }} gone={kid ? [] : gone} kid={kid} area={area} err={bad && '쪽을 고르고 이를 하나는 골라 주세요'} />
          {lost.length > 0 && <Line icon="warning" warn>{lost.join(', ')}번은 지난 기록에 없는 이예요. 입안을 다시 봐 주세요</Line>}
          {on.length > 0 && <ul className="by-rows">{on.map((x) => <li key={x}><span className="ai-grow"><b>{toothName(x)}</b><span>{x}번</span></span><button className="wc-btn is-outline" aria-label={`${toothName(x)} ${x}번 지우기`} onClick={() => { setOn(on.filter((y) => y !== x)); see(title); }}>지우기</button></li>)}</ul>}
          {send.failed && <Line icon="error" warn>적지 못했어요. 고른 이는 그대로 있어요</Line>}<Go send={send} demo={keep(demo)} label="이 이로 적기" busy="적는 중" again="다시 적기" onGo={go} />
        </>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); send.reset(); see(title); }}>다시 고르기</button>}
        <Hush thumb={thumb}>{on.length && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 뽑을 이 확인 ── */

type Seen = { who: string; no: number };

/** 둘이 따로 고르고, 앞사람의 답은 보이지 않는다. 다르거나 확실하지 않으면 멈춘다. */
export function ToothConfirm({ thumb = false, name = '정이든', plan = 46, crew = CREW }: P & { name?: string; plan?: number; crew?: string[] } = {}) {
  const [step, setStep] = useState<'ask' | 'one' | 'two' | 'match' | 'differ' | 'unsure' | 'out'>('ask');
  const [told, setTold] = useState('');
  const [photo, setPhoto] = useState(false);
  const [first, setFirst] = useState<Seen | null>(null);
  const [second, setSecond] = useState<Seen | null>(null);
  const [who, setWho] = useState('');
  const [side, setSide] = useState('');
  const [no, setNo] = useState(0);
  const [again, setAgain] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLFieldSetElement>(null), b = useRef<HTMLFieldSetElement>(null), c = useRef<HTMLDivElement>(null);
  const clear = () => { setWho(''); setSide(''); setNo(0); setBad(''); };
  const demo = useDemoState((s) => { const on = ['two', 'match', 'differ', 'out', 'failed'].includes(s); clear(); setAgain(s === 'again'); setStep(s === 'failed' ? 'match' : s === 'one' || on || s === 'unsure' ? (s as typeof step) : 'ask'); setTold(on || s === 'one' || s === 'unsure' ? SIDES[quad(plan)] : ''); setPhoto(on || s === 'one' || s === 'unsure'); setFirst(on ? { who: crew[0], no: plan } : null); setSecond(on && s !== 'two' ? { who: crew[1], no: s === 'differ' ? plan + 1 : plan } : null); send.reset(); });
  const send = useSend(demo, title);
  const pick = step === 'one' || step === 'two', words = `${toothName(plan)}, ${plan}번`;
  const say = { ask: again ? '처음부터 다시 확인해요' : '뽑기 전에 함께 확인해요', one: '입안에서 세어 골라 주세요', two: '처음부터 다시 세어 주세요', match: '모두 같은 이예요', differ: '멈춰요. 답이 서로 달라요', unsure: '멈추고 다시 봐요', out: '뽑은 이를 적었어요' }[step];
  const sub = { ask: again ? '중간에 멈춰서 앞의 답을 지웠어요' : `계획에 적힌 이는 ${words}이에요`, one: '첫 번째 사람이 가운데 앞니부터 소리 내어 세어 주세요', two: '두 번째 사람이 골라요. 앞사람의 답은 보이지 않아요', match: `${words}이에요. 이 이만 뽑아요`, differ: '아직 아무것도 하지 않아요. 사진과 입안을 다시 봐요', unsure: '확실해질 때까지 손대지 않아요. 사진과 입안을 다시 봐요', out: words }[step];
  const to = (s: typeof step) => { clear(); setStep(s); see(title); };
  const ask = () => { if (!told) { setBad('told'); a.current?.querySelector('button')?.focus(); return; } if (!photo) { setBad('photo'); c.current?.querySelector('input')?.focus(); return; } if (told !== SIDES[quad(plan)]) { to('differ'); return; } to('one'); };
  const next = () => { if (!who) { setBad('who'); a.current?.querySelector('button')?.focus(); return; } if (!no) { setBad('no'); b.current?.querySelector('button')?.focus(); return; } if (step === 'one') { setFirst({ who, no }); to('two'); return; } setSecond({ who, no }); to(first?.no === plan && no === plan ? 'match' : 'differ'); };
  const redo = (mid: boolean) => { if (demo.state !== 'normal') demo.back(); setFirst(null); setSecond(null); setTold(''); setPhoto(false); setAgain(mid); send.reset(); to('ask'); };
  const rows: [string, string][] = [['계획', words], ...(told ? [['환자의 말', told] as [string, string]] : []), ...[first, second].flatMap((x) => (x ? [[x.who, `${toothName(x.no)}, ${x.no}번`] as [string, string]] : []))];
  return (
    <States demo={demo} thumb={thumb} more={{ one: '첫 번째 사람', two: '두 번째 사람', match: '모두 같음', differ: '서로 다름', unsure: '확실하지 않음', again: '멈췄다 다시', out: '뽑은 뒤' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, 이 뽑기`} title={say} sub={sub} />
        <Off demo={demo} text="확인은 그대로 해요. 적은 것은 이어지면 보내요." />
        {(step === 'ask' || step === 'match') && <Mouth on={[plan]} />}
        {step === 'ask' && !thumb && <><div className="fw-asks" ref={c}><Chips legend="환자께 여쭤요. 어느 쪽 이를 뽑기로 하셨나요?" area={a} all={[...LAID, '잘 모르겠어요']} on={[told]} onPick={(v) => { setTold(v); setBad(''); }} err={bad === 'told' && '환자의 말을 골라 주세요'} /><Check on={photo} onFlip={() => { setPhoto(!photo); setBad(''); }} title="사진을 화면에 띄웠어요" note={bad === 'photo' ? <span className="cr-warn">띄우고 나서 눌러 주세요</span> : '이름과 찍은 날도 함께 봐요'} /></div><button className="wc-btn is-filled tw-start" onClick={ask}>다음</button></>}
        {pick && !thumb && <><Chips legend="세는 사람" area={a} all={crew.filter((x) => step === 'one' || x !== first?.who)} on={[who]} onPick={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '세는 사람을 골라 주세요'} /><Picker side={side} onSide={(v) => { setSide(v); setNo(0); setBad(''); }} on={[no]} onPick={(v) => { setNo(v); setBad(''); }} area={b} err={bad === 'no' && '쪽을 고르고 센 이를 골라 주세요'} /><div className="gy-two"><button className="wc-btn is-filled" onClick={next}>이 이가 맞아요</button><button className="wc-btn is-outline" onClick={() => to('unsure')}>확실하지 않아요</button></div></>}
        {(step === 'match' || step === 'differ') && <Kv rows={rows} />}
        {step === 'match' && !thumb && <>{send.failed && <Line icon="error" warn>적지 못했어요. 종이에 먼저 적어 주세요</Line>}<div className="gy-two"><Go send={send} demo={keep(demo)} label="뽑았어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => { setStep('out'); send.reset(); })} /><button className="wc-btn is-outline" onClick={() => redo(true)}>잠깐 멈췄어요</button></div></>}
        {(step === 'differ' || step === 'unsure') && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => redo(false)}>다시 보고 처음부터</button>}
        {step === 'out' && <Kv rows={[['함께 본 사람', [first?.who, second?.who].filter(Boolean).join(', ')], ['뽑은 이', '1개']]} />}
        {step === 'out' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => redo(false)}>다음 이 확인하기</button>}
      </div>
    </States>
  );
}

/* ── 잇몸 깊이 재기 ── */

const SPOTS = ['바깥 뒤쪽', '바깥 가운데', '바깥 앞쪽', '안 뒤쪽', '안 가운데', '안 앞쪽'];
export type Gum = { no: number; last: number[] };
const GUMS: Gum[] = [{ no: 46, last: [4, 2, 3, 4, 3, 3] }, { no: 47, last: [3, 3, 4, 3, 2, 4] }];

/** 숫자를 고르면 다음 곳으로 간다. 1mm 안에서 다르면 거의 같다고 쓰고 빈칸을 0으로 두지 않는다. */
export function GumChart({ thumb = false, name = '정이든', teeth = GUMS, most = 9, near = 1, when = '6월 22일' }: P & { name?: string; teeth?: Gum[]; most?: number; /** 이만큼은 다시 재도 달라질 수 있다 */ near?: number; /** 지난번에 잰 날 */ when?: string } = {}) {
  const none = teeth.map(() => Array<number>(6).fill(0));
  const [all, setAll] = useState<number[][]>(thumb ? teeth.map((t) => t.last) : none);
  const [blood, setBlood] = useState<string[]>([]);
  const [t, setT] = useState(0);
  const [at, setAt] = useState(0);
  const [warn, setWarn] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), pads = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const same = teeth.map((x) => x.last.map((n, i) => (i === 1 ? n + 1 : n))), deep = teeth.map((x, k) => x.last.map((n, i) => (!k && !i ? n + 2 : n))); setAll(s === 'part' ? teeth.map((x, k) => x.last.map((n, i) => (!k && i < 3 ? n : 0))) : s === 'deep' ? deep : ['same', 'blood', 'first', 'other', 'done', 'failed'].includes(s) ? same : none); setBlood(s === 'blood' ? ['0-0', '0-3'] : []); setT(0); setAt(s === 'part' ? 3 : 0); setWarn(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const it = teeth[t], now = all[t], fresh = demo.is('first'), left = now.filter((n) => !n).length, last = t === teeth.length - 1;
  const deep = fresh ? [] : now.flatMap((n, i) => (n && n - it.last[i] > near ? [i] : [])), bled = now.map((_, i) => blood.includes(`${t}-${i}`));
  const say = done ? '적었어요' : left === 6 ? '깊이를 하나씩 골라 주세요' : left ? `${left}곳 남았어요` : deep.length ? `${deep.length}곳을 다시 재 봐요` : fresh ? '여섯 곳을 다 쟀어요' : '지난번과 거의 같아요';
  const sub = done ? `${teeth.map((x) => `${x.no}번`).join(', ')}을 적었어요` : left ? `지금은 ${SPOTS[at]}을 재요` : deep.length ? `${deep.map((i) => SPOTS[i]).join(', ')}이 ${near + 1}mm 이상 깊어요` : fresh ? '다음에 이 숫자와 견줘요' : `${near}mm는 다시 재도 달라질 수 있어요`;
  const put = (n: number) => { const next = all.map((r, k) => (k === t ? r.map((v, i) => (i === at ? n : v)) : r)); setAll(next); setWarn(false); const e = next[t].findIndex((v, i) => !v && i > at), f = e < 0 ? next[t].findIndex((v) => !v) : e; if (f >= 0) setAt(f); };
  const go = () => { if (left && !warn) { setWarn(true); setAt(now.findIndex((n) => !n)); return; } if (!last) { setT(t + 1); setAt(0); setWarn(false); see(title); return; } send.go(); };
  const low = 66 + Math.max(...now, ...(fresh ? [] : it.last), 2) * 11 + (bled.includes(true) ? 24 : 0);
  const X = (i: number) => 38 + i * 62 + (i > 2 ? 36 : 0);
  return (
    <States demo={demo} thumb={thumb} more={{ part: '재는 중', same: '거의 같음', deep: '깊어진 곳', blood: '피가 남', first: '처음 잼', other: '재는 사람이 다름', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, ${toothName(it.no)} ${it.no}번`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 재고 적을 수 있어요. 이어지면 보내요." />
        {demo.is('other') && <Line icon="info">지난번과 재는 사람이 달라요. 숫자가 조금 다를 수 있어요</Line>}
        {!done && <><svg className="gy-pic dt-gum" viewBox={`0 0 420 ${low}`} role="img" aria-label={now.map((n, i) => `${SPOTS[i]} ${n ? `${n}mm` : '비었어요'}${fresh ? '' : `, 지난번 ${it.last[i]}mm`}${bled[i] ? ', 피가 남' : ''}`).join('. ')}>
          <text className="dim" x={X(1)} y="18" textAnchor="middle">바깥쪽</text><text className="dim" x={X(4)} y="18" textAnchor="middle">안쪽</text><path className="gum" d={`M8 32H${X(2) + 30}M${X(3) - 30} 32H412`} />
          {now.map((n, i) => <g key={SPOTS[i]}>{n > 0 && <rect className={deep.includes(i) ? 'deep' : 'now'} x={X(i) - 15} y="34" width="30" height={n * 11} />}{!fresh && <path className="last" d={`M${X(i) - 23} ${34 + it.last[i] * 11}h46`} />}<text x={X(i)} y={n ? 54 + n * 11 : 64} textAnchor="middle">{n || '·'}</text>{bled[i] && <text className="blood" x={X(i)} y={low - 8} textAnchor="middle">● 피</text>}</g>)}
        </svg>
        <ul className="gy-key"><li><i data-k="left" />이번 깊이</li>{!fresh && <li><i className="dt-line" />지난번 {when}</li>}{deep.length > 0 && <li><i className="dt-deep" />다시 재 볼 곳</li>}</ul></>}
        {!done && !thumb && <>
          <div className="dt-spots" role="group" aria-label="재는 곳">{SPOTS.map((x, i) => <button key={x} type="button" className="ai-chip" aria-pressed={at === i} aria-label={`${x}, ${now[i] ? `${now[i]}mm` : '비었어요'}`} onClick={() => setAt(i)}><span>{x}</span><b>{now[i] ? `${now[i]}mm` : '비었어요'}</b></button>)}</div>
          <div ref={pads} className="dt-nums" role="group" aria-label={`${SPOTS[at]} 깊이(mm)`}>{Array.from({ length: most }, (_, i) => i + 1).map((n) => <button key={n} type="button" className="ai-chip" aria-pressed={now[at] === n} onClick={() => put(n)}>{n}</button>)}</div>
          <Check on={bled[at]} onFlip={() => setBlood(flip(blood, `${t}-${at}`))} title={`${SPOTS[at]}에서 피가 났어요`} note="담배를 피우면 피가 덜 날 수 있어요" />
          {warn && <p className="cr-warn" role="alert">{left}곳이 비었어요. 못 쟀으면 비워 두고 넘어갈 수 있어요</p>}{send.failed && <Line icon="error" warn>적지 못했어요. 잰 숫자는 그대로 있어요</Line>}
          <div className="wc-row"><Go send={send} demo={keep(demo)} label={warn ? '비워 두고 넘어가기' : last ? '다 쟀어요' : '다음 이로'} busy="적는 중" again="다시 적기" onGo={demo.is('failed') ? () => send.go() : go} />{t > 0 && <button className="wc-btn is-outline" onClick={() => { setT(t - 1); setAt(0); setWarn(false); see(title); }}>앞의 이로</button>}</div>
        </>}
        {done && <Kv rows={teeth.map((x, k) => [`${x.no}번`, all[k].map((n) => n || '비었음').join(', ')])} />}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); setT(0); setAt(0); send.reset(); see(title); }}>고치기</button>}
        <Hush thumb={thumb}>{done ? '' : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 기구 소독 확인 ── */

const LOOK = [
  { k: 'gauge', t: '기계 숫자', ok: '설명서와 같아요', no: '달라요', why: '기계 숫자가 설명서와 달라요' },
  { k: 'mark', t: '봉투 안팎의 표시', ok: '모두 색이 바뀌었어요', no: '안 바뀐 것이 있어요', why: '색이 안 바뀐 봉투가 있어요' },
  { k: 'bag', t: '봉투', ok: '마르고 멀쩡해요', no: '젖거나 찢어졌어요', why: '젖거나 찢어진 봉투가 있어요' },
];

/** 셋을 사람이 보고 내준다. 하나라도 아니면 잡아 두고, 심는 기구는 균 검사 답을 기다린다. */
export function SterileLoad({ thumb = false, machine = '소독기 2번', turn = 3, gauge = '134도, 4분', guide = '134도, 3분 넘게', tools = ['이 뽑는 기구 4봉투', '거울과 집게 6봉투'], implant = ['심는 기구 2봉투'], crew = CREW, since = ['12월 28일 1번째', '12월 28일 2번째', '12월 24일 4번째'] }: P & { machine?: string; /** 오늘 몇 번째 */ turn?: number; /** 이번 숫자 */ gauge?: string; /** 설명서의 숫자 */ guide?: string; tools?: string[]; /** 심는 기구. 있으면 균 검사 답을 기다린다 */ implant?: string[]; crew?: string[]; /** 마지막으로 균이 없던 뒤에 돌린 것 */ since?: string[] } = {}) {
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  const [who, setWho] = useState('');
  const [step, setStep] = useState<'look' | 'wait' | 'found' | 'out' | 'hold'>(thumb ? 'out' : 'look');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const ok = { gauge: true, mark: true, bag: true }; setSeen(s === 'gauge' || s === 'mark' || s === 'wet' ? { ...ok, [s === 'wet' ? 'bag' : s]: false } : s === 'normal' || s === 'offline' ? {} : ok); setWho(s === 'normal' || s === 'offline' ? '' : crew[0]); setStep(['wait', 'found', 'out'].includes(s) ? (s as 'wait') : 'look'); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const deep = demo.is('wait', 'found') || step === 'wait' || step === 'found', list = deep ? [...tools, ...implant] : tools;
  const off = LOOK.filter((x) => seen[x.k] === false), rest = LOOK.filter((x) => seen[x.k] === undefined).length;
  const say = step === 'out' ? '내줘도 돼요' : step === 'hold' ? '다시 돌리기로 했어요' : step === 'wait' ? '균 검사 답을 기다려요' : step === 'found' ? '소독기를 멈춰요' : off.length ? '내주지 않아요' : rest ? '꺼내기 전에 셋을 봐요' : '내줄 수 있어요';
  const sub = step === 'out' ? '봉투마다 이 표를 붙여요' : step === 'hold' ? '풀어서 닦고 새 봉투에 싸요' : step === 'wait' ? '심는 기구가 들어서 답이 올 때까지 잡아 둬요' : step === 'found' ? '이 소독기에서 나간 기구를 모두 찾아요' : off.length ? off.map((x) => x.why).join('. ') : rest ? `${rest}가지 남았어요` : '내주는 사람을 고르고 적어요';
  const go = () => { if (rest && !off.length) { setBad('look'); setTimeout(() => form.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus()); return; } if (!who) { setBad('who'); setTimeout(() => form.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus()); return; } send.go(() => { setStep(off.length ? 'hold' : 'out'); send.reset(); }); };
  const to = (s: typeof step) => { setStep(s); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ gauge: '숫자가 다름', mark: '색이 안 바뀜', wet: '젖거나 찢어짐', wait: '균 검사 기다림', found: '균이 나옴', out: '내줌' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${machine}, 오늘 ${turn}번째`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 보고 적을 수 있어요. 이어지면 보내요." />
        {step === 'look' && !thumb && <><Kv rows={[['든 것', list.join(', ')], ['이번 숫자', gauge], ['설명서', guide]]} />
          <div ref={form} className="fw-asks">{LOOK.map((x) => <Chips key={x.k} legend={x.t} all={[x.ok, x.no]} on={seen[x.k] === undefined ? [] : [seen[x.k] ? x.ok : x.no]} onPick={(v) => { setSeen({ ...seen, [x.k]: v === x.ok }); setBad(''); }} err={bad === 'look' && seen[x.k] === undefined && '눈으로 보고 골라 주세요'} />)}<Chips legend={off.length ? '적는 사람' : '내주는 사람'} all={crew} on={[who]} onPick={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '이름을 골라 주세요'} /></div>
          {send.failed && <Line icon="error" warn>적지 못했어요. 기구는 그대로 잡아 두세요</Line>}<Go send={send} demo={keep(demo)} label={off.length ? '다시 돌리기로 적기' : '내주기'} busy="적는 중" again="다시 적기" onGo={go} /></>}
        {step === 'wait' && <><Kv rows={[['잡아 둔 것', list.join(', ')], ['본 것 셋', '모두 괜찮아요']]} />{!thumb && <div className="gy-two"><button className="wc-btn is-outline" onClick={() => to('out')}>균이 안 나왔어요</button><button className="wc-btn is-outline" onClick={() => to('found')}>균이 나왔어요</button></div>}</>}
        {step === 'found' && <><section className="ai-box"><h4>찾을 기구</h4><ul>{[...since, `이번 ${turn}번째`].map((x) => <li key={x}>{x}</li>)}</ul></section><Line icon="info">이미 썼으면 원장님께 바로 알려요. 고친 뒤 검사가 세 번 이어서 괜찮아야 다시 써요</Line></>}
        {step === 'out' && <article className="dt-label" aria-label="봉투에 붙일 표"><b>{machine}</b><dl><div><dt>몇 번째</dt><dd>{turn}번째</dd></div><div><dt>돌린 날</dt><dd>{full(TODAY)}</dd></div><div><dt>내준 사람</dt><dd>{who || crew[0]}</dd></div></dl></article>}
        {(step === 'out' || step === 'hold') && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setSeen({}); setWho(''); setStep('look'); see(title); }}>처음부터 다시 보기</button>}
        <Hush thumb={thumb}>{step === 'look' && (off.length || !rest) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 보철물 도착 확인 ── */

const FIT = [{ k: 'no', t: '이 번호', bad: '이 번호가 달라요' }, { k: 'tone', t: '색', bad: '색이 달라요' }, { k: 'fit', t: '틀에 맞춰 보기', bad: '틀에 맞지 않아요' }];

/** 왔다고 준비된 것이 아니다. 본 뒤에 준비됐다고 쓰고, 늦으면 안 날 바로 전화한다. */
export function CrownTrack({ thumb = false, name = '정이든', tooth = 46, sent = '2026-12-21', come = '2026-12-31', visit = '2027-01-05', delay = '2027-01-07', days = ['2027-01-11', '2027-01-13'], phone = '010-0000-0000' }: P & { name?: string; tooth?: number; sent?: string; come?: string; visit?: string; /** 늦을 때나 다시 만들 때 오는 날 */ delay?: string; /** 옮길 수 있는 날 */ days?: string[]; phone?: string } = {}) {
  const [step, setStep] = useState<'make' | 'late' | 'here' | 'ready' | 'moved'>('make');
  const [redo, setRedo] = useState(false);
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  const [day, setDay] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setStep(s === 'wrong' || s === 'here' ? 'here' : s === 'late' || s === 'remake' || s === 'failed' ? 'late' : s === 'ready' || s === 'moved' ? (s as 'ready') : 'make'); setRedo(s === 'remake'); setSeen(s === 'wrong' ? { no: true, tone: false, fit: true } : s === 'ready' ? { no: true, tone: true, fit: true } : {}); setDay(s === 'moved' || s === 'failed' ? days[0] : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const off = FIT.filter((x) => seen[x.k] === false), rest = FIT.filter((x) => seen[x.k] === undefined).length;
  const eta = step === 'late' || step === 'moved' ? delay : come, seat = step === 'moved' ? day : visit, room = gap(eta, seat);
  const say = step === 'ready' ? '끼울 준비가 됐어요' : step === 'moved' ? `${short(day)}로 옮겼어요` : step === 'late' ? '오시는 날까지 못 와요' : step === 'here' ? (off.length ? '다시 만들어야 해요' : '왔어요. 셋을 봐요') : `오시는 날보다 ${room}일 먼저 와요`;
  const sub = step === 'ready' ? `${short(visit)}에 오시면 끼워요` : step === 'moved' ? `${short(eta)}에 와서 보고 준비해요` : step === 'late' ? `${redo ? '다시 만들어서 ' : ''}${short(delay)}에 온대요. 오늘 전화해서 날을 옮겨요` : step === 'here' ? (off.length ? off.map((x) => x.bad).join('. ') : '본 뒤에야 준비됐다고 적어요') : `${short(come)}에 오면 바로 열어 봐요`;
  const to = (s: typeof step) => { setStep(s); setBad(''); see(title); };
  const check = () => { if (rest && !off.length) { setBad('look'); setTimeout(() => form.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus()); return; } if (off.length) { setRedo(true); setSeen({}); to('late'); return; } to('ready'); };
  const move = () => { if (!day) { setBad('day'); setTimeout(() => form.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus()); return; } send.go(() => { setStep('moved'); send.reset(); }); };
  const pts = [{ d: sent, t: '보낸 날', k: 'was' }, { d: eta, t: '오는 날', k: 'come' }, { d: seat, t: '오시는 날', k: 'seat' }].sort((a, b) => a.d.localeCompare(b.d));
  const span = gap(pts[0].d, pts[2].d), X = (d: string) => 44 + (gap(pts[0].d, d) / span) * 332;
  return (
    <States demo={demo} thumb={thumb} more={{ late: '늦는다고 함', here: '왔음', wrong: '다른 것이 있음', remake: '다시 만듦', ready: '준비됨', moved: '날을 옮김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님 크라운, ${toothName(tooth)} ${tooth}번`} title={say} sub={sub} />
        <Off demo={demo} text="날은 볼 수 있어요. 적는 것은 이어지면 보내요." />
        <svg className="gy-pic dt-days" viewBox="0 0 420 128" role="img" aria-label={pts.map((p) => `${p.t} ${short(p.d)}`).join(', ')}><path className="rail" d="M44 64H376" />{pts.map((p, i) => { const x = X(p.d), up = i === 1; return <g key={p.t}><circle className={p.k} cx={x} cy="64" r={p.k === 'seat' ? 13 : 10} /><text x={x} y={up ? 24 : 100} textAnchor="middle">{p.t}</text><text className="dim" x={x} y={up ? 44 : 121} textAnchor="middle">{short(p.d)}</text></g>; })}</svg>
        {step === 'make' && !thumb && <><Line icon="info">임시로 씌운 것이 빠지면 버리지 말고 가지고 오시라고 알려요</Line><div className="gy-two"><button className="wc-btn is-filled" onClick={() => { setSeen({}); to('here'); }}>왔어요</button><button className="wc-btn is-outline" onClick={() => { setRedo(false); setDay(''); to('late'); }}>늦는대요</button></div></>}
        {step === 'here' && !thumb && <><div ref={form} className="fw-asks">{FIT.map((x) => <Chips key={x.k} legend={x.t} all={['맞아요', '달라요']} on={seen[x.k] === undefined ? [] : [seen[x.k] ? '맞아요' : '달라요']} onPick={(v) => { setSeen({ ...seen, [x.k]: v === '맞아요' }); setBad(''); }} err={bad && seen[x.k] === undefined && '보고 나서 골라 주세요'} />)}</div><button className="wc-btn is-filled tw-start" onClick={check}>{off.length ? '다시 만들어 달라고 하기' : '준비됐다고 적기'}</button></>}
        {step === 'late' && !thumb && <><a className="wc-btn is-outline tw-start" href={`tel:${phone}`}>{name} 님께 전화하기</a><div ref={form} className="fw-asks"><Chips legend="환자와 정한 날" all={days.map(short)} on={[day && short(day)]} onPick={(v) => { setDay(days.find((d) => short(d) === v) ?? ''); setBad(''); }} err={bad === 'day' && '전화로 정한 날을 골라 주세요'} /></div>{send.failed && <Line icon="error" warn>옮기지 못했어요. 예약은 아직 {short(visit)}이에요</Line>}<Go send={send} demo={demo} label="이날로 옮기기" busy="옮기는 중" again="다시 옮기기" onGo={move} /></>}
        {step === 'ready' && <Kv rows={FIT.map((x) => [x.t, '맞아요'])} />}
        {(step === 'ready' || step === 'moved') && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setSeen({}); to('here'); }}>{step === 'ready' ? '다시 보기' : '왔어요'}</button>}
        <Hush thumb={thumb}>{step === 'here' && off.length ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 멈춤 신호 정하기 ── */

const SIGNS = ['왼손 들기', '발 까딱하기', '소리 내기', '손에 쥔 벨 누르기'];
const RESTS = ['신호할 때만', '5분마다', '10분마다'];
const TELL = ['바람이 나올 때', '큰 소리가 날 때', '따끔할 때'];

/** 신호는 환자가 고른다. 신호를 하면 까닭을 묻지 않고 바로 멈추고, 몇 번 멈췄는지 세지 않는다. */
export function FearSignal({ thumb = false, name = '정이든', signs = SIGNS, rests = RESTS, tells = TELL }: P & { name?: string; signs?: string[]; rests?: string[]; tells?: string[] } = {}) {
  const [sign, setSign] = useState(thumb ? signs[0] : '');
  const [rest, setRest] = useState(rests[0]);
  const [tell, setTell] = useState<string[]>([]);
  const [step, setStep] = useState<'pick' | 'try' | 'go' | 'stop' | 'rest' | 'end'>(thumb ? 'go' : 'pick');
  const [next, setNext] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), last = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setSign(s === 'normal' || s === 'offline' ? '' : signs[0]); setRest(rests[0]); setTell(s === 'normal' || s === 'offline' ? [] : [tells[1]]); setStep(['try', 'go', 'stop', 'rest', 'end'].includes(s) ? (s as 'go') : s === 'failed' ? 'end' : 'pick'); setNext(s === 'failed' ? '네' : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const say = send.done ? '적어 뒀어요' : { pick: '멈추고 싶을 때 어떻게 할까요?', try: '신호를 한번 해 보세요', go: '언제든 신호해 주세요', stop: '멈췄어요', rest: '편하게 쉬세요', end: '오늘은 여기까지 해요' }[step];
  const sub = send.done ? (next === '네' ? `다음에도 ${sign} 신호로 해요` : '다음에 다시 여쭤볼게요') : { pick: '입을 벌리면 말하기 어려워서 미리 정해요', try: `${sign}, 저희에게 잘 보이는지 봐요`, go: `신호는 ${sign}예요`, stop: '입안의 기구를 모두 뺐어요', rest: '준비되면 말씀해 주세요. 기다릴게요', end: '언제 다시 올지는 천천히 정해요' }[step];
  const to = (s: typeof step) => { setStep(s); see(title); };
  const save = () => { if (!next) { setBad('next'); last.current?.querySelector('button')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '신호 고름', try: '해 보기', go: '치료하는 중', stop: '멈춤', rest: '더 쉬기', end: '오늘은 그만' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님과 함께`} title={say} sub={sub} />
        <Off demo={demo} text="신호와 멈춤은 그대로 돼요. 적는 것은 이어지면 보내요." />
        {step === 'pick' && !thumb && <><div className="fw-asks"><Chips legend="멈춤 신호" area={area} all={signs} on={[sign]} onPick={(v) => { setSign(v); setBad(''); }} err={bad === 'sign' && '환자께 여쭤 하나 골라 주세요'} /><Chips legend="쉬는 때" all={rests} on={[rest]} onPick={setRest} /><Chips legend="하기 전에 알려 드릴 때" all={tells} on={tell} onPick={(v) => setTell(flip(tell, v))} /></div><button className="wc-btn is-filled tw-start" onClick={() => { if (!sign) { setBad('sign'); area.current?.querySelector('button')?.focus(); return; } to('try'); }}>한번 해 보기</button></>}
        {step === 'try' && !thumb && <div className="gy-two"><button className="wc-btn is-filled" onClick={() => to('go')}>잘 보여요</button><button className="wc-btn is-outline" onClick={() => to('pick')}>다른 신호로</button></div>}
        {step === 'go' && <><button className="dt-stop" onClick={thumb ? undefined : () => to('stop')} tabIndex={thumb ? -1 : undefined}><Icon name="pause" size={34} />멈추기</button>{!thumb && <Kv rows={[['쉬는 때', rest], ['미리 알리기', tell.length ? tell.join(', ') : '따로 없어요']]} />}</>}
        {(step === 'stop' || step === 'rest') && !thumb && <div className="gy-two dt-three"><button className="wc-btn is-outline" onClick={() => to('go')}>다시 하기</button><button className="wc-btn is-outline" onClick={() => to('rest')}>더 쉬기</button><button className="wc-btn is-outline" onClick={() => to('end')}>오늘은 그만하기</button></div>}
        {step === 'end' && !thumb && !send.done && <><Chips legend="다음에도 이 신호로 할까요?" area={last} all={['네', '그때 다시 정하기']} on={[next]} onPick={(v) => { setNext(v); setBad(''); }} err={bad === 'next' && '환자께 여쭤 골라 주세요'} />{send.failed && <Line icon="error" warn>적지 못했어요. 신호는 {sign}예요</Line>}<Go send={send} demo={keep(demo)} label="적어 두기" busy="적는 중" again="다시 적기" onGo={save} /></>}
        {send.done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); setNext(''); to('pick'); }}>신호 바꾸기</button>}
      </div>
    </States>
  );
}

/* ── 치료 고르기 ── */

export type Way = { name: string; what: string; visits: string; won: number; cover: boolean; good: string; but: string; /** 이 이에 못 하는 까닭 */ no?: string };
const WAYS: Way[] = [
  { name: '보험 되는 재료로 메우기', what: '상한 곳을 덜어 내고 바로 메워요', visits: '1번', won: 15000, cover: true, good: '오늘 끝나요', but: '이 색과 조금 달라요' },
  { name: '이 색 재료로 메우기', what: '이와 비슷한 색으로 바로 메워요', visits: '1번', won: 120000, cover: false, good: '오늘 끝나고 눈에 덜 띄어요', but: '넓게 상한 곳에는 어려워요' },
  { name: '본떠서 메우기', what: '본을 떠서 만든 조각을 붙여요', visits: '2번', won: 300000, cover: false, good: '넓은 곳도 메울 수 있어요', but: '한 번 더 오고 그동안 임시로 막아요' },
];
const WAIT: Way = { name: '지금은 안 하기', what: '석 달 뒤에 다시 봐요', visits: '1번', won: 0, cover: false, good: '이를 덜어 내지 않아요', but: '차갑거나 단것에 시리면 먼저 와 주세요' };

/** 방법마다 같은 칸을 같은 차례로 보이고 미리 골라 두지 않는다. 안 하기도 한 방법이다. */
export function ToothOptions({ thumb = false, tooth = 36, ways = WAYS, wait = WAIT, until = '1월 31일' }: P & { tooth?: number; ways?: Way[]; wait?: Way; /** 이 값이 그대로인 날 */ until?: string } = {}) {
  const [on, setOn] = useState('');
  const [later, setLater] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setOn(['pick', 'done', 'failed'].includes(s) ? ways[1].name : s === 'wait' ? wait.name : ''); setLater(s === 'later'); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const all = [...ways.map((w, i) => (demo.is('cannot') && i === 1 ? { ...w, no: '상한 곳이 넓어서 이 이에는 어려워요' } : w)), wait];
  const it = all.find((w) => w.name === on), pay = (w: Way) => (w.won ? `${comma(w.won)}원` : '0원');
  const say = done ? '이렇게 하기로 했어요' : later ? '천천히 정하셔도 돼요' : it ? `${it.name}, ${pay(it)}` : '어떤 방법이 좋으세요?';
  const sub = done ? `${it?.name}, ${it && pay(it)}` : later ? `${until}까지 값이 그대로예요. 집에서도 볼 수 있어요` : it ? '하기 전에는 언제든 바꿀 수 있어요' : '오늘 정하지 않아도 돼요';
  const go = () => { if (!on) { setBad(true); list.current?.querySelector('input')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '하나 고름', wait: '안 하기 고름', cannot: '못 하는 방법', later: '생각해 보기', done: '정함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${toothName(tooth)}, ${tooth}번`} title={say} sub={sub} />
        <Off demo={demo} text="방법과 값은 볼 수 있어요. 정하는 것은 이어지면 해요." />
        {!done && !later && <fieldset ref={list} className="dt-ways" aria-describedby={bad ? 'dt-bad' : undefined}><legend className="wc-visually-hidden">고치는 방법</legend>{all.slice(0, thumb ? 2 : 99).map((w) => <label key={w.name} data-on={on === w.name ? '' : undefined} data-no={w.no ? '' : undefined}><span className="dt-top"><input type="radio" name={thumb ? 'dt-way-t' : 'dt-way'} checked={on === w.name} disabled={!!w.no} tabIndex={thumb ? -1 : undefined} onChange={() => { setOn(w.name); setBad(false); }} /><b>{w.name}</b></span><span>{w.no ?? w.what}</span><dl><div><dt>내는 돈</dt><dd>{pay(w)}</dd></div><div><dt>보험</dt><dd>{w.won ? (w.cover ? '돼요' : '안 돼요') : '낼 돈이 없어요'}</dd></div><div><dt>오는 횟수</dt><dd>{w.visits}</dd></div>{!thumb && <><div><dt>좋은 점</dt><dd>{w.good}</dd></div><div><dt>아쉬운 점</dt><dd>{w.but}</dd></div></>}</dl></label>)}</fieldset>}
        {!done && !later && !thumb && <>{bad && <p id="dt-bad" className="cr-warn" role="alert">방법을 하나 고르거나 생각해 보셔도 돼요</p>}{send.failed && <Line icon="error" warn>적지 못했어요. 고른 방법은 그대로 있어요</Line>}<div className="gy-two"><Go send={send} demo={demo} label="이 방법으로 하기" busy="적는 중" again="다시 적기" onGo={go} /><button className="wc-btn is-outline" onClick={() => { if (demo.state !== 'normal') demo.back(); setLater(true); setOn(''); setBad(false); see(title); }}>생각해 볼게요</button></div></>}
        {done && it && <Kv rows={[['오는 횟수', it.visits], ['보험', it.won ? (it.cover ? '돼요' : '안 돼요') : '낼 돈이 없어요'], ['하는 일', it.what]]} />}
        {(done || later) && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.state !== 'normal') demo.back(); setLater(false); send.reset(); see(title); }}>{done ? '바꾸기' : '방법 다시 보기'}</button>}
      </div>
    </States>
  );
}

/* ── 이 뺀 뒤 돌보기 ── */

export type Feel = { t: string; how: 'wait' | 'call' | 'go'; say: string; sub: string };
const FEELS: Feel[] = [
  { t: '괜찮아요', how: 'wait', say: '이대로 쉬면 돼요', sub: '아래 날짜까지만 조심해 주세요' },
  { t: '침에 피가 조금 섞여요', how: 'wait', say: '하루쯤은 그럴 수 있어요', sub: '뱉지 말고 삼켜요. 거즈를 다시 물어도 돼요' },
  { t: '피가 몇 시간째 나요', how: 'call', say: '치과에 전화해 주세요', sub: '새 거즈를 꽉 물고 전화해요' },
  { t: '볼이 부었어요', how: 'wait', say: '2~3일째에 가장 많이 부어요', sub: '3일이 지나서 붓기 시작하면 전화해 주세요' },
  { t: '냄새가 나고 많이 아파요', how: 'call', say: '치과에 다시 와 주세요', sub: '3~5일째에 심하게 아프면 기다리지 않아요' },
  { t: '숨쉬기 힘들거나 두드러기가 나요', how: 'go', say: '바로 119에 전화해요', sub: '약은 더 먹지 말고 약 봉투를 가지고 가요' },
];
const NOTS = [{ t: '뜨거운 목욕', n: 2 }, { t: '빨대', n: 3 }, { t: '술과 담배', n: 7 }];

/** 거즈 뺄 시각을 쓴다. 지금 어떤지를 고르면 기다릴지 전화할지 바로 갈지를 먼저 쓴다. */
export function PullCare({ thumb = false, name = '정이든', at = 860, gauze = 60, numb = 180, feels = FEELS, nots = NOTS, phone = '02-000-0000', night = '02-000-0001' }: P & { name?: string; /** 뽑은 때(분) */ at?: number; /** 거즈 무는 시간(분) */ gauze?: number; /** 마취가 풀리는 데 걸리는 시간(분) */ numb?: number; feels?: Feel[]; nots?: typeof NOTS; phone?: string; /** 문 닫은 때에 걸 곳 */ night?: string } = {}) {
  const [felt, setFelt] = useState('');
  const [next, setNext] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setFelt(s === 'blood' ? feels[2].t : s === 'swell' ? feels[3].t : s === 'pain' ? feels[4].t : s === 'go' ? feels[5].t : ''); setNext(s === 'next' || s === 'pain' || s === 'swell'); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), it = feels.find((x) => x.t === felt);
  const say = done ? (next ? '적었어요' : '환자께 보냈어요') : it ? it.say : next ? '오늘은 좀 어떠세요?' : `${clock(at + gauze)}에 거즈를 빼요`;
  const sub = done ? (next ? '전화한 날과 고른 답을 적었어요' : '집에서도 다시 볼 수 있어요') : it ? it.sub : next ? '이를 뺀 다음 날 전화로 여쭤요' : '그때까지 꽉 물고 있어요. 자꾸 빼서 보지 않아요';
  const go = () => { if (next && !felt) { setBad(true); area.current?.querySelector('button')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ blood: '피가 안 멎음', swell: '부음', pain: '나중에 아픔', go: '바로 갈 때', next: '다음 날 전화', done: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, ${next ? '이 뺀 뒤 전화' : `${clock(at)}에 이를 뺐어요`}`} title={say} sub={sub} />
        <Off demo={demo} text="할 일은 볼 수 있어요. 보내는 것은 이어지면 해요." />
        {it && !done && it.how !== 'wait' && !thumb && <div className="wc-row"><a className="wc-btn is-filled" href={it.how === 'go' ? 'tel:119' : `tel:${phone}`}>{it.how === 'go' ? '119에 전화하기' : '치과에 전화하기'}</a>{it.how === 'call' && <a className="wc-btn is-outline" href={`tel:${night}`}>문 닫은 때는 {night}</a>}</div>}
        {!next && !(it && it.how === 'go') && <ol className="dt-steps"><li><b>{clock(at + gauze)}까지</b><span>거즈를 꽉 물어요. 침과 피는 삼켜요</span></li><li><b>{clock(at + numb)}쯤까지</b><span>입술과 볼이 얼얼해요. 씹지 않게 조심해요</span></li>{!thumb && <li><b>오늘과 내일</b><span>볼에 찬 것을 대었다 떼었다 해요</span></li>}</ol>}
        {!thumb && !(it && it.how === 'go') && <section className="ai-box"><h4>이날까지 하지 않아요</h4><ul>{nots.map((x) => <li key={x.t}>{x.t}: {short(plus(TODAY, x.n))}까지</li>)}</ul></section>}
        {!thumb && !done && <Chips legend="지금 어떠세요?" area={area} all={feels.map((x) => x.t)} on={[felt]} onPick={(v) => { setFelt(v === felt ? '' : v); setBad(false); }} err={bad && '환자의 말을 골라 주세요'} />}
        {!thumb && !done && !(it && it.how === 'go') && <><p className="wc-muted">약을 더 먹거나 그만 먹는 것은 치과에 여쭤봐 주세요</p>{send.failed && <Line icon="error" warn>보내지 못했어요. 종이로 적어 드려 주세요</Line>}<Go send={send} demo={demo} label={next ? '전화한 것 적기' : '환자께 보내기'} busy={next ? '적는 중' : '보내는 중'} again={next ? '다시 적기' : '다시 보내기'} onGo={go} /></>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); setFelt(''); send.reset(); see(title); }}>다시 보기</button>}
        <Hush thumb={thumb}>{it && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

import { useRef, useState } from 'react';
import type { ReactElement } from 'react';
import { Icon } from '../Icon';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { Mark } from './People';
import { useSend } from './send';
import { States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './bank.css';
import './optic.css';

/*
 * WSDS 1.40.0 안경점 8종.
 * 사람과 도수, 값은 지어낸 예시다. 어린이 나이와 끼는 시간, 다시 올 날은 앱이 지금 규정과 가게 약속에서 받아 넣는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;

/* ── 눈부터 묻기 ── */

const NO = '아니요', YES = '네', HMM = '잘 모르겠어요';
export type Ask = { id: string; q: string; why: string; /** 안과에 전할 말 */ tell: string; /** 재지 않고 지금 가야 하는 것 */ now?: boolean };
const ASKS: Ask[] = [{ id: 'sudden', q: '갑자기 번쩍이거나 검은 점이 많아졌나요? 한쪽이 가려 보이나요?', why: '빨리 봐야 하는 일일 수 있어요', tell: '갑자기 번쩍이거나 가려 보여요', now: true }, { id: 'pain', q: '눈이 아프거나 빨간가요?', why: '안경으로 나아지지 않을 수 있어요', tell: '아프거나 빨개요' }, { id: 'blur', q: '며칠 사이에 갑자기 흐려졌나요?', why: '흐려진 까닭을 먼저 알아야 해요', tell: '며칠 사이에 흐려졌어요' }, { id: 'care', q: '눈 때문에 안과에 다니고 있나요?', why: '다니는 안과에 안경을 맞춰도 되는지 먼저 물어봐요', tell: '안과에 다니는 중이에요' }];
const HAVE = '있어요', LACK = '없어요';

/** 병 이름을 말하지 않고 겪은 일로 묻는다. 지금 갈 일이면 재러 가는 버튼을 두지 않는다. */
export function EyeAsk({ thumb = false, asks = ASKS, young = 7 }: P & { /** 물을 것 */ asks?: Ask[]; /** 이 나이보다 어리면 안과에서 받은 종이를 묻는다. 앱이 지금 규정에서 받아 넣는다 */ young?: number } = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [bad, setBad] = useState('');
  const [end, setEnd] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const clear = { kid: NO, ...Object.fromEntries(asks.map((a) => [a.id, NO])) };
  const demo = useDemoState((s) => { setGot(s === 'normal' || s === 'offline' ? {} : { ...clear, ...(s === 'now' ? { sudden: YES } : s === 'doctor' ? { pain: YES } : s === 'kid' ? { kid: YES } : s === 'hmm' ? { blur: HMM } : {}) }); setBad(''); setEnd(s === 'done' ? 'eye' : ''); });
  const kid = got.kid === YES, all = [{ id: 'kid', q: `${young}살보다 어린가요?`, a: [NO, YES] }, ...(kid ? [{ id: 'paper', q: '안과에서 받은 종이가 있나요?', a: [HAVE, LACK] }] : []), ...asks.map((x) => ({ id: x.id, q: x.q, a: [NO, YES, HMM] }))];
  const now = asks.some((a) => a.now && got[a.id] === YES), left = all.filter((a) => !got[a.id]), hmm = asks.filter((a) => got[a.id] === HMM), doctor = asks.some((a) => got[a.id] === YES) || (kid && got.paper === LACK);
  const go = () => { const to = left[0] ?? hmm[0]; if (!now && to) { setBad(to.id); box.current?.querySelector<HTMLElement>(`[data-id=${to.id}] button`)?.focus(); return; } setEnd(now || doctor ? 'doctor' : 'eye'); see(title); };
  const say = end === 'eye' ? '이제 눈을 재요' : end ? '안과에 먼저 가기로 했어요' : now ? '재지 말고 지금 안과로 가요' : left.length ? `여쭤 볼 것 ${left.length}가지` : hmm.length ? '모르겠다고 한 것을 다시 여쭤 봐요' : doctor ? '안과에 먼저 가면 좋겠어요' : '다 여쭤 봤어요';
  return (
    <States demo={demo} thumb={thumb} more={{ clear: '걸리는 것 없음', now: '지금 갈 일', doctor: '안과 먼저', kid: '어린이', hmm: '잘 모름', done: '적음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="눈을 재기 전에" title={say} sub={end === 'eye' ? '걸리는 것이 없어도 눈이 건강하다는 뜻은 아니에요. 안과 검사는 따로 받아 주세요' : end ? '안과에 다녀온 뒤에 안경을 맞춰도 늦지 않아요' : now ? '안과가 닫았으면 응급실로 가요. 어디로 갈지 모르면 119에 물어봐요' : '안경을 맞추는 모든 분께 여쭤 봐요'} />
        <Off demo={demo} text="묻고 적는 것은 할 수 있어요. 적은 것은 이어진 뒤에 남아요." />
        {now && !end && !thumb && <Line icon="warning" warn>직접 운전하지 말고 다른 분과 함께 가 주세요</Line>}
        {!end && <ul ref={box} className="ph-pairs">{all.slice(0, thumb ? 2 : 9).map((x) => { const a = got[x.id], why = asks.find((y) => y.id === x.id); return <li key={x.id} data-id={x.id} data-bad={why?.now && a === YES ? '' : undefined}><Chips legend={x.q} all={x.a} on={[a ?? '']} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); }} err={bad === x.id && (a === HMM ? '쉬운 말로 다시 여쭤 보고 골라 주세요' : '손님의 대답을 골라 주세요')} />
          {why && a === YES && <Line icon="info" warn={why.now}>{why.why}</Line>}
          {why && a === HMM && <Line icon="help">언제부터 그랬는지, 어느 쪽 눈인지 함께 여쭤 봐요</Line>}
          {x.id === 'paper' && a === LACK && <Line icon="info">어린이는 안과에서 먼저 재고 받은 종이로 맞춰요</Line>}</li>; })}</ul>}
        {end === 'doctor' && <Kv rows={[['안과에 전할 것', asks.filter((a) => got[a.id] === YES).map((a) => a.tell).join(', ') || '어린이라 안과에서 먼저 재요']]} />}
        {!thumb && (end ? <button className="wc-btn is-text tw-start" onClick={() => { setEnd(''); see(title); }}>다시 여쭤 보기</button> : <button className="wc-btn is-filled tw-start" onClick={go}>{now || (doctor && !left.length && !hmm.length) ? '안과에 먼저 가기로 적기' : '눈 재러 가기'}</button>)}
        <Hush thumb={thumb}>{end || !Object.keys(got).length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 어느 쪽이 더 잘 보이나요 ── */

const EACH = 3;
/** 차례마다 가와 나가 얼마나 겹쳐 보이는지. 실제 앱에서는 렌즈를 바꾸는 기계가 정한다. */
const GHOST = [[7, 3], [2, 5], [2, 2], [6, 3], [3, 4], [2, 2]];
const A = '가', B = '나', SAME = '비슷해요';

/** 맞는 답이 없다. 둘을 다 본 뒤에 고르고, 도수는 손님에게 보이지 않는다. */
export function LensCompare({ thumb = false }: P = {}) {
  const [got, setGot] = useState<string[]>([]);
  const [now, setNow] = useState(A);
  const [seen, setSeen] = useState([A]);
  const [rest, setRest] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), views = useRef<HTMLDivElement>(null);
  const fresh = () => { setNow(A); setSeen([A]); setBad(false); };
  const demo = useDemoState((s) => { setGot(s === 'left' ? [A, B, SAME] : s === 'done' ? [A, B, SAME, B, A, SAME] : s === 'normal' || s === 'offline' ? [] : [A]); setRest(s === 'rest'); setNow(s === 'both' ? B : A); setSeen(s === 'both' ? [A, B] : [A]); setBad(false); });
  const i = got.length, end = i >= GHOST.length, eye = i < EACH ? '오른쪽' : '왼쪽', gap = GHOST[Math.min(i, GHOST.length - 1)][now === A ? 0 : 1];
  const pick = (v: string) => { if (seen.length < 2) { setBad(true); views.current?.querySelector<HTMLElement>('[aria-pressed=false]')?.focus(); return; } setGot([...got, v]); fresh(); see(title); };
  const show = (v: string) => { setNow(v); if (!seen.includes(v)) setSeen([...seen, v]); setBad(false); };
  const say = end ? '두 눈을 다 봤어요' : rest ? '눈을 감고 쉬어요' : i === EACH ? '이제 왼쪽 눈이에요' : `${eye} 눈, ${(i % EACH) + 1}번째`;
  return (
    <States demo={demo} thumb={thumb} more={{ both: '둘 다 봄', rest: '쉬는 중', left: '왼쪽 눈', done: '끝남' }} show={{}}>
      <div className="wc ai">
        <Head at={title} over="어느 쪽이 더 잘 보이나요?" title={say} sub={end ? '안경사가 고른 것을 보고 도수를 정해요' : rest ? '고른 것은 그대로 있어요. 괜찮아지면 이어서 봐요' : '틀린 답은 없어요. 보통 눈마다 세 번쯤 여쭤 봐요'} />
        {!end && !rest && <><svg className="eg-chart" viewBox="0 0 420 170" role="img" aria-label={`${now}로 본 글자판`}>{[[0, 'ghost'], [1, '']].map(([k, c]) => <g key={k} className={String(c)} transform={k ? undefined : `translate(${gap} ${gap / 2})`}><text x="210" y="62" fontSize="46">가 5 다</text><text x="210" y="112" fontSize="32">7 나 3 라</text><text x="210" y="148" fontSize="21">마 2 바 9 사</text></g>)}<text x="26" y="34" fontSize="22" style={{ letterSpacing: 0 }}>{now}</text></svg>
          <div ref={views} className="fa-form"><div className="ai-ways" role="group" aria-label="번갈아 보기">{[A, B].map((v) => <button key={v} type="button" className="ai-chip" aria-pressed={now === v} onClick={() => show(v)}>{v} 보기</button>)}</div>{bad && <p className="cr-warn" role="alert">두 가지를 다 본 뒤에 골라 주세요</p>}</div>
          {!thumb && <section className="fa-form eg-ask"><h4>어느 쪽이 더 잘 보였나요?</h4><div className="eg-three"><button className="wc-btn is-outline" onClick={() => pick(A)}>가 쪽이 나아요</button><button className="wc-btn is-outline" onClick={() => pick(B)}>나 쪽이 나아요</button><button className="wc-btn is-outline" onClick={() => pick(SAME)}>{SAME}</button></div><p className="wc-muted">몇 번이든 다시 봐도 돼요</p></section>}</>}
        {rest && !end && <button className="wc-btn is-filled tw-start" onClick={() => { setRest(false); see(title); }}>이어서 보기</button>}
        {!thumb && !rest && <div className="wc-row">{!end && <button className="wc-btn is-text" onClick={() => { setRest(true); see(title); }}><Icon name="pause" size={20} />잠깐 쉬기</button>}{i > 0 && <button className="wc-btn is-text" onClick={() => { setGot(got.slice(0, -1)); fresh(); see(title); }}><Icon name="undo" size={20} />하나 전으로</button>}</div>}
        <Hush thumb={thumb}>{end || rest ? '' : seen.length > 1 ? `지금 ${now}예요` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 도수 맞춰 보기 ── */

const MINUS = '빼기 −', PLUS = '더하기 +';
type Eye = { s: string; sph: string; cs: string; cyl: string; ax: string };
type EyeKey = 'R' | 'L';
const EYES: { k: EyeKey; t: string }[] = [{ k: 'R', t: '오른쪽 눈 (OD)' }, { k: 'L', t: '왼쪽 눈 (OS)' }];
const BLANK: Eye = { s: '', sph: '', cs: '', cyl: '', ax: '' };
const PAPER: Record<EyeKey, Eye> = { R: { s: MINUS, sph: '2.50', cs: MINUS, cyl: '0.75', ax: '180' }, L: { s: MINUS, sph: '2.25', cs: '', cyl: '', ax: '' } };
/** 지난번 안경. */
const LAST: Record<EyeKey, number> = { R: -2.25, L: -2 };
const AGES = ['한 달 안', '1년 안', '1년 넘었어요'];
const dec = (v: string) => Number(v.replace(/[^\d.]/g, '')) || 0;
const quarter = (n: number) => Math.round(n * 4) === n * 4;
const real = (e: Eye) => (e.s === PLUS ? 1 : -1) * dec(e.sph);
const show = (e: Eye) => `${dec(e.sph) ? `${e.s === PLUS ? '+' : '−'}${dec(e.sph).toFixed(2)}` : '0.00'}${dec(e.cyl) ? `, 난시 ${e.cs === PLUS ? '+' : '−'}${dec(e.cyl).toFixed(2)}, 축 ${e.ax}` : ', 난시 없음'}`;

/** 더하기와 빼기를 고르게 한다. 이상한 숫자를 고치지 않고 종이를 다시 보게 한다. */
export function LensNumbers({ thumb = false }: P = {}) {
  const [age, setAge] = useState('');
  const [v, setV] = useState<Record<EyeKey, Eye>>({ R: BLANK, L: BLANK });
  const [pd, setPd] = useState('');
  const [sure, setSure] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const on = s !== 'normal' && s !== 'offline'; setAge(!on ? '' : s === 'old' ? AGES[2] : AGES[0]); setV(!on ? { R: BLANK, L: BLANK } : s === 'sign' ? { ...PAPER, L: { ...PAPER.L, s: PLUS } } : s === 'change' ? { ...PAPER, R: { ...PAPER.R, sph: '4.50' } } : s === 'axis' ? { ...PAPER, R: { ...PAPER.R, ax: '' } } : PAPER); setPd(on ? '63' : ''); setSure(false); setBad(s === 'axis' ? 'R.ax' : ''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const wrong = (): Record<string, string> => {
    const o: Record<string, string> = {};
    if (!age) o.age = '종이를 언제 받았는지 골라 주세요';
    for (const { k } of EYES) {
      const e = v[k], n = dec(e.sph), c = dec(e.cyl);
      if (!e.sph.trim()) o[`${k}.sph`] = '도수를 적어 주세요. 없으면 0을 적어요';
      else if (!quarter(n) || n > 20) o[`${k}.sph`] = '도수는 0.25씩 커지고 보통 20을 넘지 않아요. 종이를 다시 봐 주세요';
      else if (n && !e.s) o[`${k}.s`] = '더하기인지 빼기인지 골라 주세요';
      if (c && (!quarter(c) || c > 8)) o[`${k}.cyl`] = '난시는 0.25씩 커지고 보통 8을 넘지 않아요. 종이를 다시 봐 주세요';
      else if (c && !e.cs) o[`${k}.cs`] = '더하기인지 빼기인지 골라 주세요';
      else if (c && !(dec(e.ax) >= 1 && dec(e.ax) <= 180)) o[`${k}.ax`] = '난시가 있으면 축이 있어야 해요. 1에서 180까지 적어요';
    }
    if (!(dec(pd) >= 40 && dec(pd) <= 80)) o.pd = '눈 사이는 보통 40에서 80mm예요. 종이를 다시 봐 주세요';
    return o;
  };
  const no = wrong(), clean = !Object.keys(no).length, both = v.R.s && v.L.s && dec(v.R.sph) && dec(v.L.sph);
  const odd = [both && v.R.s !== v.L.s && '한쪽은 더하기, 한쪽은 빼기예요', ...EYES.map(({ k, t }) => { const d = Math.abs(real(v[k]) - LAST[k]); return v[k].sph && (v[k].s || !dec(v[k].sph)) && d >= 1 && `${t.slice(0, 3)} 눈이 지난번과 ${d.toFixed(2)} 달라요`; })].filter(Boolean) as string[];
  const go = () => { const to = Object.keys(no)[0] ?? (odd.length && !sure ? 'sure' : ''); if (to) { setBad(to); box.current?.querySelector<HTMLElement>(`[data-id="${to}"] :is(input, button)`)?.focus(); return; } send.go(); };
  const put = (k: EyeKey, f: keyof Eye, t: string) => { setV({ ...v, [k]: { ...v[k], [f]: t } }); setBad(''); setSure(false); };
  const say = done ? '도수를 저장했어요' : !clean ? '종이를 보고 옮겨 적어요' : odd.length && !sure ? '종이를 한 번 더 봐요' : '저장할 수 있어요';
  const Cell = (id: string, el: ReactElement) => <div data-id={id}>{el}</div>;
  return (
    <States demo={demo} thumb={thumb} more={{ axis: '축이 빠짐', sign: '부호가 다름', change: '많이 달라짐', old: '오래된 종이', done: '저장함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="안과에서 받은 종이" title={say} sub={done ? '안경을 만든 뒤에 이 값과 다시 견줘요' : '이상해 보여도 화면이 숫자를 바꾸지 않아요'} />
        <Off demo={demo} text="저장할 수 없어요. 적은 것은 그대로 있어요." />
        {!done && <div ref={box} className="fa-form">
          {!thumb && Cell('age', <Chips legend="언제 받은 종이인가요?" all={AGES} on={[age]} onPick={(x) => { setAge(x); setBad(''); }} err={bad === 'age' && no.age} />)}
          {age === AGES[2] && <Line icon="schedule" warn>그동안 눈이 달라졌을 수 있어요. 다시 재 볼지 여쭤 봐 주세요</Line>}
          <div className="eg-eyes">{EYES.slice(0, thumb ? 1 : 2).map(({ k, t }) => { const e = v[k], er = (f: string) => bad === `${k}.${f}` && no[`${k}.${f}`]; return <section key={k} className="eg-eye" aria-label={t}><h4>{t}</h4>
            {Cell(`${k}.s`, <Chips legend="도수 부호" all={[MINUS, PLUS]} on={[e.s]} onPick={(x) => put(k, 's', x)} err={er('s')} />)}
            {Cell(`${k}.sph`, <Field label="도수 (SPH)" value={e.sph} onChange={(x) => put(k, 'sph', x)} err={er('sph')} />)}
            {!thumb && Cell(`${k}.cyl`, <Field label="난시 (CYL)" hint="없으면 비워 두세요" value={e.cyl} onChange={(x) => put(k, 'cyl', x)} err={er('cyl')} />)}
            {!thumb && dec(e.cyl) > 0 && <>{Cell(`${k}.cs`, <Chips legend="난시 부호" all={[MINUS, PLUS]} on={[e.cs]} onPick={(x) => put(k, 'cs', x)} err={er('cs')} />)}{Cell(`${k}.ax`, <Field label="난시 축 (AXIS)" value={e.ax} onChange={(x) => put(k, 'ax', x)} err={er('ax')} />)}</>}</section>; })}</div>
          {!thumb && Cell('pd', <Field label="눈 사이 (PD)" unit="mm" value={pd} onChange={(x) => { setPd(x); setBad(''); }} err={bad === 'pd' && no.pd} />)}
          {!thumb && odd.length > 0 && <section className="ai-box fa-form"><h4>다시 볼 것</h4>{odd.map((x) => <Line key={x} icon="warning" warn>{x}</Line>)}{Cell('sure', <Check on={sure} onFlip={() => { setSure(!sure); setBad(''); }} title="종이를 다시 봤고 이대로 맞아요" note={bad === 'sure' ? <span className="cr-warn">종이와 견준 뒤에 눌러 주세요</span> : undefined} />)}</section>}
        </div>}
        {done && <Kv rows={[...EYES.map(({ k, t }): [string, string] => [t, show(v[k])]), ['눈 사이', `${pd}mm`], ['종이를 받은 때', age]]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>저장하지 못했어요. 적은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="도수 저장하기" busy="저장하는 중" again="다시 저장하기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || !v.R.sph ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 안경테 맞는지 보기 ── */

const EASY = '편해요', SORE = '불편해요', FIXED = '고쳤어요', KEEP = '그래도 이 테로 할게요';
const SPOTS = [{ id: 'nose', t: '코에 닿는 곳', fix: '코받침을 벌리거나 모아요', x: 170, y: 132 }, { id: 'ear', t: '귀 뒤', fix: '다리 끝을 귀에 맞게 구부려요', x: 44, y: 116 }, { id: 'cheek', t: '웃을 때 볼', fix: '코받침을 올려 테를 띄워요', x: 112, y: 186 }, { id: 'side', t: '눈 옆, 관자놀이', fix: '', x: 296, y: 96 }];

/** 고칠 수 있는 곳은 고치는 길을, 고칠 수 없는 곳은 다른 크기를 말한다. 얼굴에 점수를 매기지 않는다. */
export function FrameFit({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [big, setBig] = useState(false);
  const [bad, setBad] = useState('');
  const [end, setEnd] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const good = Object.fromEntries(SPOTS.map((x) => [x.id, EASY]));
  const demo = useDemoState((s) => { setGot(s === 'normal' || s === 'big' ? {} : { ...good, ...(s === 'sore' ? { nose: SORE } : s === 'tight' ? { side: SORE } : s === 'done' ? { nose: FIXED } : {}) }); setBig(s === 'big'); setBad(''); setEnd(s === 'done'); });
  const how = (x: (typeof SPOTS)[number]) => x.fix || (big ? '다리를 안쪽으로 조금 모아요' : '');
  const left = SPOTS.filter((x) => !got[x.id]), sore = SPOTS.filter((x) => got[x.id] === SORE), tight = sore.some((x) => !how(x));
  const go = () => { const to = left[0] ?? sore[0]; if (to) { setBad(to.id); box.current?.querySelector<HTMLElement>(`[data-id=${to.id}] fieldset:last-of-type button`)?.focus(); return; } setEnd(true); see(title); };
  const say = end ? '이 테로 하기로 했어요' : left.length ? `여쭤 볼 곳 ${left.length}군데` : tight ? '이 테는 옆이 좁아요' : sore.length ? `고칠 곳 ${sore.length}군데` : '불편한 곳이 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ good: '모두 편함', sore: '고칠 수 있음', tight: '고칠 수 없음', big: '큰 테', done: '고름' }} show={{}}>
      <div className="wc ai">
        <Head at={title} over={big ? '한 치수 큰 테, 폭 142mm' : '고른 테, 폭 134mm'} title={say} sub={end ? '집에서 써 보고 불편하면 언제든 다시 맞춰 드려요' : tight && !left.length ? '벌려도 다시 눌려요. 한 치수 큰 테가 나아요' : '얼굴에 얹고 고개를 숙였다가 웃어 보세요'} />
        {!end && <><svg className="eg-face" viewBox="0 0 340 260" role="img" aria-label={`살필 곳 네 군데를 표시한 안경 쓴 얼굴. ${SPOTS.map((x, i) => `${i + 1}번 ${x.t}`).join(', ')}`}><path className="skin" d="M66 96C66 34 114 10 170 10S274 34 274 96C274 176 232 250 170 250S66 176 66 96Z" /><path className="skin" d="M66 92C46 80 42 128 68 140M274 92C294 80 298 128 272 140" /><path className="frame" d="M92 88H152Q156 130 122 130T92 88ZM188 88H248Q252 130 218 130T188 88ZM152 96Q170 84 188 96M92 92 62 88M248 92 278 88" /><path className="line" d="M138 212Q170 230 202 212M166 160Q170 168 178 160" /><circle className="eye" cx="122" cy="107" r="5" /><circle className="eye" cx="218" cy="107" r="5" />{SPOTS.map((x, i) => { const a = got[x.id]; return <g key={x.id}><circle className="spot" cx={x.x} cy={x.y} r="15" data-s={!a ? undefined : a === SORE ? 'sore' : 'good'} /><text x={x.x} y={x.y}>{i + 1}</text></g>; })}</svg>
          <ul ref={box} className="ph-pairs">{SPOTS.slice(0, thumb ? 1 : 9).map((x, i) => { const a = got[x.id], low = !!a && a !== EASY, f = how(x); return <li key={x.id} data-id={x.id}><Chips legend={`${i + 1}. ${x.t}`} all={[EASY, SORE]} on={[low ? SORE : a ?? '']} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); }} err={bad === x.id && !a && '편한지 골라 주세요'} />
            {low && (f ? <Chips legend={f} all={[FIXED]} on={[a]} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); }} err={bad === x.id && '고친 뒤에 다시 써 보고 눌러 주세요'} /> : <><Line icon="info" warn>이 테는 고쳐도 옆이 눌려요</Line><button className="wc-btn is-outline tw-start" onClick={() => { setBig(true); setGot({}); setBad(''); see(title); }}>한 치수 큰 테 써 보기</button><Chips legend="그래도 마음에 드시면" all={[KEEP]} on={[a]} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); }} err={bad === x.id && '큰 테를 써 볼지, 이 테로 할지 골라 주세요'} /></>)}</li>; })}</ul></>}
        {end && <Kv rows={[['고른 테', big ? '폭 142mm' : '폭 134mm'], ['고친 곳', SPOTS.filter((x) => got[x.id] === FIXED).map((x) => x.t).join(', ') || '없어요'], ['알린 것', SPOTS.filter((x) => got[x.id] === KEEP).map((x) => `${x.t}가 눌릴 수 있어요`).join(', ') || '없어요']]} />}
        {!thumb && (end ? <button className="wc-btn is-text tw-start" onClick={() => { setEnd(false); see(title); }}>다시 보기</button> : <button className={`wc-btn ${tight ? 'is-outline' : 'is-filled'} tw-start`} onClick={go}>이 테로 하기</button>)}
        <Hush thumb={thumb}>{end || !Object.keys(got).length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 안경알 고르기 ── */

const FAR = '멀리 볼 때', NEAR = '책이나 화면을 볼 때', BOTH = '둘 다';
const LENSES = [{ k: 'plain', title: '보통 안경알', fits: [FAR, NEAR], can: '한 거리를 또렷하게 봐요', not: '멀리와 가까이를 함께 보지는 못해요', mm: 5.1, won: 40000 }, { k: 'thin', title: '얇은 안경알', fits: [FAR, NEAR], can: '더 얇고 가벼워요', not: '보이는 것은 보통 안경알과 같아요', mm: 3.8, won: 90000 }, { k: 'multi', title: '멀리와 가까이가 함께 되는 안경알', fits: [FAR, NEAR, BOTH], can: '안경을 바꿔 쓰지 않아도 돼요', not: '옆이 흐리고 익숙해질 때까지 며칠 걸려요', mm: 3.9, won: 240000 }];
const ADDS = [{ k: '긁힘이 덜 나게 하기', note: '긁히지 않는 것은 아니에요', won: 10000 }, { k: '햇빛에서 어두워지게 하기', note: '차 안에서는 잘 어두워지지 않아요', won: 50000 }];
const FRAME = 60000;

/** 쓰는 일에 되는 것 가운데 싼 것이 맨 앞이다. 못하는 일도 쓰고, 덧붙이는 것을 미리 켜지 않는다. */
export function LensPlan({ thumb = false }: P = {}) {
  const [use, setUse] = useState('');
  const [way, setWay] = useState('');
  const [more, setMore] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), uses = useRef<HTMLFieldSetElement>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { const on = ['picked', 'done', 'failed'].includes(s); setUse(on ? FAR : s === 'lacks' ? BOTH : ''); setWay(on || s === 'lacks' ? 'plain' : ''); setMore(s === 'done' || s === 'failed' ? [ADDS[0].k] : []); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const fit = (x: (typeof LENSES)[number]) => x.fits.includes(use), rows = [...LENSES].sort((a, b) => Number(fit(b)) - Number(fit(a)) || a.won - b.won), it = LENSES.find((x) => x.k === way), lacks = !!it && !fit(it);
  const sum = FRAME + (it?.won ?? 0) + ADDS.filter((a) => more.includes(a.k)).reduce((n, a) => n + a.won, 0);
  const go = () => { if (!use) { setBad('use'); uses.current?.querySelector('button')?.focus(); return; } if (!it) { setBad('way'); first(ways); return; } send.go(); };
  const say = done ? '안경을 맞췄어요' : !use ? '언제 쓰실 안경인가요?' : !it ? '안경알을 골라요' : `테와 함께 ${won(sum)}이에요`;
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '고름', lacks: '쓰는 일에 모자람', done: '맞춤' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="안경알 고르기" title={say} sub={done ? '12월 31일 목요일 오후에 찾으러 오세요' : use ? '두께는 이 도수로 만들 때 가장 두꺼운 곳이에요' : '쓰는 일에 되는 것 가운데 싼 것부터 보여 드려요'} />
        <Off demo={demo} text="맞출 수 없어요. 고른 것은 그대로 있어요." />
        {!done && <Chips legend="어디에 쓰세요?" area={uses} all={[FAR, NEAR, BOTH]} on={[use]} onPick={(v) => { setUse(v); setBad(''); }} err={bad === 'use' && '언제 쓰실지 골라 주세요'} />}
        {!done && use && <Choose legend="안경알" area={ways} ways={rows.slice(0, thumb ? 2 : 3).map((x) => ({ k: x.k, title: `${x.title}, ${won(x.won)}`, note: `${fit(x) ? '' : `${use}${use === BOTH ? ' 보기' : ''}에는 모자라요. `}${x.can}. ${x.not}. 두께 ${x.mm}mm` }))} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '안경알을 골라 주세요'} />}
        {!done && lacks && !thumb && <Line icon="info" warn>이 안경알로는 멀리와 가까이 가운데 하나만 또렷해요. 안경을 두 개 쓰는 길도 있어요</Line>}
        {!done && it && !thumb && <><section className="fa-form"><h4>덧붙일 것, 없어도 돼요</h4><div className="ph-ticks">{ADDS.map((a) => <Check key={a.k} on={more.includes(a.k)} onFlip={() => setMore(flip(more, a.k))} title={a.k} note={`${won(a.won)}. ${a.note}`} />)}</div></section><p className="gg-sum"><span>테 {won(FRAME)}까지 모두 더하면</span><b>{won(sum)}</b></p></>}
        {done && it && <Kv rows={[['쓰는 일', use], ['안경알', it.title], ['덧붙인 것', more.join(', ') || '없어요'], ['모두 더한 값', won(sum)]]} />}
        {!thumb && !done && use && <>{send.failed && <Line icon="error" warn>맞추지 못했어요. 아직 돈을 받지 마세요</Line>}<Go send={send} demo={demo} label={it ? `${won(sum)}에 맞추기` : '맞추기'} busy="맞추는 중" again="다시 맞추기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || !use ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 맞춘 안경 건네기 ── */

const ORDER = [['오른쪽 도수', '−2.50'], ['오른쪽 난시와 축', '−0.75, 180'], ['왼쪽 도수', '−2.25'], ['눈 사이', '63mm']];
const TRY = [{ id: 'far', t: '멀리 있는 글자', no: '흐려요' }, { id: 'near', t: '손에 든 글자', no: '흐려요' }, { id: 'walk', t: '걸어 보니', no: '어지러워요' }];
const FINE = '괜찮아요';

/** 잰 값이 주문과 다르면 건네는 버튼을 두지 않는다. 어지럽다고 하면 참으라고 하지 않는다. */
export function GlassesHandover({ thumb = false, back = '1월 11일' }: P & { /** 불편하면 다시 올 날. 가게가 정한다 */ back?: string } = {}) {
  const [read, setRead] = useState(false);
  const [got, setGot] = useState<Record<string, string>>({});
  const [way, setWay] = useState('');
  const [bad, setBad] = useState('');
  const [kept, setKept] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null), ways = useRef<HTMLFieldSetElement>(null);
  const fine = Object.fromEntries(TRY.map((x) => [x.id, FINE]));
  const demo = useDemoState((s) => { setRead(!['normal', 'offline'].includes(s)); setGot(['done', 'failed'].includes(s) ? fine : s === 'dizzy' ? { ...fine, walk: TRY[2].no } : {}); setWay(''); setBad(''); setKept(s === 'kept'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), off = demo.is('differ', 'kept') && read;
  const made = ORDER.map(([k, v]) => [k, v, off && k === '왼쪽 도수' ? '−2.75' : v]), low = TRY.filter((x) => got[x.id] && got[x.id] !== FINE);
  const go = () => { const to = TRY.find((x) => !got[x.id]); if (to) { setBad(to.id); box.current?.querySelector<HTMLElement>(`[data-id=${to.id}] button`)?.focus(); return; } if (low.length && !way) { setBad('way'); first(ways); return; } if (way === 'check') { setKept(true); see(title); return; } send.go(); };
  const say = done ? '안경을 건넸어요' : kept ? '오늘은 건네지 않아요' : !read ? '건네기 전에 안경을 재요' : off ? '주문한 것과 달라요' : low.length ? '불편한 곳을 함께 봐요' : '주문한 것과 같아요. 써 보세요';
  return (
    <States demo={demo} thumb={thumb} more={{ read: '잼', differ: '주문과 다름', dizzy: '어지러움', kept: '다시 만듦', done: '건넴' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="한여름 님 안경" title={say} sub={done ? `불편하면 ${back}까지 오세요. 다시 봐 드려요` : kept ? (off ? '안경알을 다시 만들어요. 12월 31일에 문자로 알려 드려요' : '도수와 안경알을 다시 봐요. 돈은 더 받지 않아요') : off ? '이 안경은 건네지 않아요. 손님께 먼저 말씀드려 주세요' : '전에 쓰던 안경은 버리지 말고 가지고 계세요'} />
        <Off demo={demo} text="건넸다고 적을 수 없어요. 재고 써 보는 것은 할 수 있어요." />
        {!done && !read && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setRead(true); see(title); }}><Icon name="straighten" size={20} />만든 안경 재기</button>}
        {!done && (read || thumb) && <table className="eg-table"><thead><tr><th scope="col">무엇</th><th scope="col">주문</th><th scope="col">만든 것</th></tr></thead><tbody>{made.slice(0, thumb ? 3 : 4).map(([k, a, b]) => <tr key={k} data-bad={a === b ? undefined : ''}><th scope="row">{k}</th><td>{a}</td><td>{b}{a !== b && ', 달라요'}</td></tr>)}</tbody></table>}
        {!done && !kept && read && !off && !thumb && <ul ref={box} className="ph-pairs">{TRY.map((x) => <li key={x.id} data-id={x.id}><Chips legend={x.t} all={[FINE, x.no]} on={[got[x.id] ?? '']} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); setWay(''); }} err={bad === x.id && '써 보고 어떤지 골라 주세요'} /></li>)}</ul>}
        {!done && !kept && low.length > 0 && !thumb && <Choose legend="어떻게 할까요? 손님이 골라 주세요" area={ways} ways={[{ k: 'check', title: '지금 다시 볼게요', note: '도수와 안경알을 다시 재요. 돈은 들지 않아요' }, { k: 'wear', title: '며칠 써 보고 올게요', note: `새 안경은 며칠 낯설 수 있어요. ${back}까지 오시면 다시 봐요` }]} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '다시 볼지, 써 볼지 골라 주세요'} />}
        {!done && !kept && way === 'wear' && <Line icon="directions_car" warn>어지러운 동안에는 운전하지 말고 계단을 조심해 주세요</Line>}
        {done && <Kv rows={[['써 본 것', low.map((x) => `${x.t} ${x.no}`).join(', ') || '모두 괜찮아요'], ['다시 볼 날', `${back}까지, 그 뒤에도 물어볼 수 있어요`]]} />}
        {!thumb && !done && read && !kept && (off ? <button className="wc-btn is-filled tw-start" onClick={() => { setKept(true); see(title); }}>다시 만들기로 적기</button> : <>{send.failed && <Line icon="error" warn>건넸다고 적지 못했어요. 다시 적어 주세요</Line>}<Go send={send} demo={demo} label={way === 'check' ? '다시 보기로 적기' : '안경 건네기'} busy="적는 중" again="다시 적기" onGo={go} /></>)}
        <Hush thumb={thumb}>{done || kept || !low.length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 콘택트렌즈 처음 끼기 ── */

const STEPS = [{ t: '손 씻고 말리기', how: '비누로 씻고 보풀이 없는 수건으로 닦아요' }, { t: '앞뒤 보기', how: '손끝에 올려 그릇 모양이면 맞아요. 끝이 벌어지면 뒤집어요' }, { t: '오른쪽 끼기', how: '눈꺼풀을 위아래로 잡고 천천히 얹어요' }, { t: '왼쪽 끼기', how: '오른쪽과 같아요. 급하지 않아요' }, { t: '오른쪽 빼기', how: '위를 보고 렌즈를 아래로 내린 뒤 살짝 집어요', out: true }, { t: '왼쪽 빼기', how: '빠지지 않으면 눈을 몇 번 깜빡이고 다시 해요', out: true }];

/** 바로 뺄 때를 맨 앞에 둔다. 두 눈에서 스스로 빼 보기 전에는 가져가지 않는다. */
export function ContactTeach({ thumb = false, hours = 8, until = '2028년 5월' }: P & { /** 하루에 끼는 시간. 안경사가 정한 값을 받는다 */ hours?: number; /** 상자에 적힌 쓰는 날까지 */ until?: string } = {}) {
  const [n, setN] = useState(0);
  const [hard, setHard] = useState(false);
  const [told, setTold] = useState(false);
  const [bad, setBad] = useState(false);
  const [end, setEnd] = useState('');
  const title = useRef<HTMLHeadingElement>(null), check = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setN(s === 'hard' || s === 'later' ? 4 : s === 'all' || s === 'done' ? STEPS.length : 0); setHard(s === 'hard'); setTold(s === 'done'); setBad(false); setEnd(s === 'done' ? 'home' : s === 'later' ? 'later' : ''); });
  const old = demo.is('old'), all = n >= STEPS.length, step = STEPS[n];
  const go = () => { if (!told) { setBad(true); check.current?.querySelector('input')?.focus(); return; } setEnd('home'); see(title); };
  const say = old ? '날이 지난 렌즈예요' : end === 'home' ? '렌즈를 가져가셨어요' : end ? '다른 날 다시 해 봐요' : all ? '두 눈 모두 스스로 뺐어요' : `${n + 1}번째, ${step.t}`;
  return (
    <States demo={demo} thumb={thumb} more={{ hard: '빼기 어려움', later: '다른 날', all: '다 해 봄', done: '가져감', old: '날이 지남' }} show={{}}>
      <div className="wc ai">
        <Head at={title} over="콘택트렌즈 처음 끼기" title={say} sub={old ? '2026년 11월까지 쓰는 것이에요. 내주지 말고 따로 두세요' : end === 'home' ? '1월 4일에 눈이 괜찮은지 여쭤 볼게요' : end ? '오늘은 렌즈를 가져가지 않아요. 그날도 처음부터 함께 해요' : all ? '가져가기 전에 아래를 함께 읽어요' : `모두 ${STEPS.length}가지예요. 손님이 스스로 해 봐요`} />
        {!old && <Line icon="warning" warn>아프거나 빨갛거나 흐리면 바로 빼고 안과에 가세요. 뺀 렌즈는 버리지 말고 가져가요</Line>}
        {!old && !end && !all && <section className="ai-box fa-form"><h4>{step.t}</h4><p>{step.how}</p>{hard && <Line icon="info">{step.out ? '혼자 뺄 수 있을 때까지는 가져가지 않아요. 천천히 다시 보여 드릴게요' : '괜찮아요. 천천히 다시 보여 드릴게요'}</Line>}
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setN(n + 1); setHard(false); see(title); }}>스스로 했어요</button>{hard ? <button className="wc-btn is-outline" onClick={() => { setEnd('later'); see(title); }}>다른 날 하기</button> : <button className="wc-btn is-outline" onClick={() => setHard(true)}>아직 어려워요</button>}</div>}</section>}
        {!old && !end && !thumb && <ol className="ai-list">{STEPS.map((x, i) => <li key={x.t}><span className="ai-grow"><b>{i + 1}. {x.t}</b></span>{i < n ? <Mark state="ok" icon="check">스스로 했어요</Mark> : i === n ? <Mark icon="arrow_forward">지금</Mark> : <small>아직</small>}</li>)}</ol>}
        {!old && !end && all && <><Kv rows={[['하루에 끼는 시간', `${hours}시간까지. 끼고 자지 않아요`], ['물', '수돗물로 씻지 않고, 씻거나 수영할 때는 빼요'], ['보관액', '날마다 새로 부어요. 남은 것에 더 붓지 않아요'], ['보관통', '석 달마다 새것으로 바꿔요'], ['쓰는 날까지', until], ['생길 수 있는 일', '눈이 마르거나 헐거나 곪을 수 있어요']]} />
          {!thumb && <div ref={check}><Check on={told} onFlip={() => { setTold(!told); setBad(false); }} title="읽고 들었어요" note={bad ? <span className="cr-warn">손님이 함께 읽고 직접 눌러 주세요</span> : '손님이 직접 눌러요'} /></div>}</>}
        {end === 'home' && <Kv rows={[['스스로 해 본 것', `${STEPS.length}가지 모두`], ['하루에 끼는 시간', `${hours}시간까지`], ['쓰는 날까지', until]]} />}
        {!thumb && !old && (end ? <button className="wc-btn is-text tw-start" onClick={() => { setEnd(''); setHard(false); see(title); }}>되돌리기</button> : all && <button className="wc-btn is-filled tw-start" onClick={go}>렌즈 가져가기</button>)}
        <Hush thumb={thumb}>{hard && !end ? '천천히 다시 보여 드릴게요' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 안경 고치기 ── */

const WRONG = [{ k: 'slip', title: '자꾸 흘러내려요', cost: 0, min: 5, how: '코받침과 다리 끝을 맞춰요' }, { k: 'pad', title: '코받침이 없어졌어요', cost: 3000, min: 5, how: '새 코받침을 끼워요' }, { k: 'arm', title: '다리가 벌어졌어요', cost: 0, min: 10, how: '다리를 데워서 천천히 구부려요', risk: '오래된 플라스틱 테라 구부리다 부러질 수 있어요' }, { k: 'lens', title: '안경알에 금이 갔어요', cost: 0, min: 0, how: '', no: '금이 간 안경알은 붙일 수 없어요' }];

/** 부러질 수 있으면 먼저 말하고 동의를 받은 뒤에 시작한다. 부러지면 숨기지 않는다. */
export function GlassesFix({ thumb = false, promise = '부러지면 같은 다리를 구해서 바꿔 드리고, 구할 수 없으면 어떻게 할지 함께 정해요' }: P & { /** 부러졌을 때 가게가 하는 일. 가게가 정한다 */ promise?: string } = {}) {
  const [what, setWhat] = useState('');
  const [ok, setOk] = useState(false);
  const [at, setAt] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLFieldSetElement>(null), yes = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setWhat(s === 'quick' ? 'slip' : s === 'no' ? 'lens' : ['normal', 'offline'].includes(s) ? '' : 'arm'); setOk(['work', 'fixed', 'broken'].includes(s)); setAt(['work', 'fixed', 'broken', 'asis'].includes(s) ? s : ''); setBad(''); });
  const it = WRONG.find((x) => x.k === what);
  const go = () => { if (!it) { setBad('it'); first(list); return; } if (it.risk && !ok) { setBad('ok'); yes.current?.querySelector('input')?.focus(); return; } setAt('work'); see(title); };
  const to = (x: string) => { setAt(x); see(title); };
  const say = at === 'work' ? '고치고 있어요' : at === 'fixed' ? '다 고쳤어요' : at === 'broken' ? '고치다가 다리가 부러졌어요' : at === 'asis' ? '고치지 않고 돌려드렸어요' : !it ? '어디가 불편하세요?' : it.no ? '여기서는 고칠 수 없어요' : it.risk ? '고치기 전에 들어 주세요' : '바로 고칠 수 있어요';
  const sub = at === 'work' ? `${it?.how ?? ''}. 다 되면 써 보세요` : at === 'fixed' ? '써 보고 다시 불편하면 언제든 말씀해 주세요' : at === 'broken' ? `죄송해요. ${promise}` : at === 'asis' ? '지금처럼 쓰셔도 돼요. 마음이 바뀌면 다시 오세요' : it?.no ? `${it.no}. 테가 멀쩡하면 안경알만 새로 맞출 수 있어요` : it ? `${it.how}. ${it.min}분쯤 걸려요` : '다른 곳에서 산 안경도 봐 드려요';
  return (
    <States demo={demo} thumb={thumb} more={{ quick: '바로 고침', risk: '부러질 수 있음', no: '못 고침', work: '고치는 중', fixed: '고침', broken: '부러짐', asis: '그대로 씀' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="안경 고치기" title={say} sub={sub} />
        <Off demo={demo} text="고치는 일은 할 수 있어요. 적은 것은 이어진 뒤에 남아요." />
        {!at && <Choose legend="불편한 곳" area={list} ways={WRONG.slice(0, thumb ? 3 : 9).map((x) => ({ k: x.k, title: x.title, note: x.no ? '고칠 수 없어요' : `${x.cost ? won(x.cost) : '돈이 들지 않아요'}, ${x.min}분쯤${x.risk ? ', 부러질 수 있어요' : ''}` }))} on={what} onPick={(k) => { setWhat(k); setOk(false); setBad(''); }} err={bad === 'it' && '불편한 곳을 골라 주세요'} />}
        {!at && it?.risk && !thumb && <section className="ai-box fa-form"><h4>먼저 알아 둘 것</h4><Line icon="warning" warn>{it.risk}</Line><p>{promise}.</p><div ref={yes}><Check on={ok} onFlip={() => { setOk(!ok); setBad(''); }} title="들었고, 고쳐 주세요" note={bad === 'ok' ? <span className="cr-warn">손님이 듣고 직접 눌러 주세요</span> : '손님이 직접 눌러요'} /></div></section>}
        {!thumb && !at && it && (it.no ? <button className="wc-btn is-outline tw-start" onClick={() => to('asis')}>그대로 돌려드리기</button> : <div className="bk-even"><button className="wc-btn is-outline" onClick={go}>고쳐 주세요</button><button className="wc-btn is-outline" onClick={() => to('asis')}>그대로 쓸게요</button></div>)}
        {!thumb && !at && !it && <button className="wc-btn is-filled tw-start" onClick={go}>고칠 수 있는지 보기</button>}
        {!thumb && at === 'work' && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => to('fixed')}>고쳤어요. 써 보세요</button>{it?.risk && <button className="wc-btn is-outline" onClick={() => to('broken')}>부러졌어요</button>}</div>}
        {(at === 'fixed' || at === 'broken') && it && <Kv rows={[['불편했던 곳', it.title], ['먼저 알린 것', it.risk ?? '없어요'], ['받을 돈', at === 'broken' || !it.cost ? '없어요' : won(it.cost)]]} />}
        {!thumb && (at === 'fixed' || at === 'asis') && <button className="wc-btn is-text tw-start" onClick={() => { setAt(''); setOk(false); see(title); }}>{at === 'fixed' ? '아직 불편해요' : '다시 보기'}</button>}
        <Hush thumb={thumb}>{at || !it ? '' : say}</Hush>
      </div>
    </States>
  );
}

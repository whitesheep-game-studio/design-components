import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';
import './daily.css';
import './living.css';
import './outing.css';

/*
 * WSDS 1.25.0 미용실·네일 8종.
 * 사람과 값은 지어낸 예시다. 머리나 피부 상태를 재거나 정하지 않는다. 값과 걸리는 때, 조심할 점은 앱이 넘긴다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const mins = (n: number) => (n < 60 ? `${n}분` : `${Math.floor(n / 60)}시간${n % 60 ? ` ${n % 60}분` : ''}`);
const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/** 머리 모양 그림. 얼굴은 그리지 않는다. len 은 아래로 내려오는 길이, wave 는 물결이다. */
const Hair = ({ len, wave }: { len: number; wave?: boolean }) => (
  <svg viewBox="0 0 100 110" aria-hidden="true"><path data-body d="M14 110c0-20 16-28 36-28s36 8 36 28Z" /><path data-hair d={wave ? `M50 10C24 10 20 32 22 48C14 ${len - 24} 28 ${len - 16} 20 ${len}H80C72 ${len - 16} 86 ${len - 24} 78 48C80 32 76 10 50 10Z` : `M50 10C26 10 22 30 22 46V${len}H78V46C78 30 74 10 50 10Z`} /><path data-face d="M34 42C44 42 54 36 58 28C62 38 66 42 66 46V56C66 68 58 76 50 76S34 68 34 56Z" /></svg>
);

/* ── 원하는 모양 보여주기 ── */

const LOOKS = [
  { id: 'a', name: '어깨에 닿는 굵은 물결', len: 90, wave: true, likes: ['끝의 물결', '앞머리 없음', '갈색'] },
  { id: 'b', name: '턱까지 오는 곧은 단발', len: 68, likes: ['짧은 길이', '곧은 끝', '한쪽 가르마'] },
  { id: 'c', name: '가슴까지 오는 곧은 머리', len: 106, likes: ['긴 길이', '층이 적음', '검은색'] },
];
const DISLIKE = ['층이 많은 것', '밝은 색', '앞머리', '귀가 보이는 것'];
const CARE = ['말리기만 해요', '10분쯤 만져요', '20분 넘게 만져요'];

/** 사진에서 어디가 좋은지와 싫은 것을 묻는다. 보내기 전에 전할 글을 보여 준다. 사진이 없어도 보낼 수 있다. */
export function StyleRequest({ thumb = false }: P = {}) {
  const [look, setLook] = useState('a');
  const [like, setLike] = useState<string[]>(thumb ? ['끝의 물결'] : []);
  const [hate, setHate] = useState<string[]>([]);
  const [care, setCare] = useState(CARE[0]);
  const [words, setWords] = useState('');
  const [step, setStep] = useState<'pick' | 'read' | 'sent'>('pick');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { const full = ['read', 'sent', 'answered', 'failed'].includes(s); setLook(s === 'nophoto' ? '' : 'a'); setLike(full ? ['끝의 물결', '갈색'] : []); setHate(full ? ['층이 많은 것'] : []); setStep(s === 'read' || s === 'failed' ? 'read' : s === 'sent' || s === 'answered' ? 'sent' : 'pick'); setWords(''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const l = LOOKS.find((x) => x.id === look), answered = demo.is('answered');
  const next = () => { const why = l && !like.length ? 'like' : !l && !words.trim() ? 'words' : !hate.length ? 'hate' : ''; setBad(why); if (why === 'words') { box.current?.focus(); return; } if (why) { (why === 'like' ? area : hateArea).current?.querySelector('button')?.focus(); return; } setStep('read'); see(title); };
  const hateArea = useRef<HTMLFieldSetElement>(null);
  const none = '딱히 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ nophoto: '사진 없음', read: '보내기 전', sent: '보냄', answered: '답이 옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'read' ? '이렇게 전할게요' : step === 'sent' ? (answered ? '하늘 디자이너가 답했어요' : '하늘 디자이너에게 보냈어요') : '어떤 모양을 바라세요?'}</h3><p className="wc-muted">{step === 'sent' ? (answered ? '오늘 오전 11시 20분' : '오늘 안에 답해요. 답이 오면 알려 드려요') : '똑같이 되지 않을 수 있어요. 어디가 좋은지 말해 주면 가까워져요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />}
        {step === 'pick' && <>
          <fieldset className="fa-set"><legend>가까운 모양</legend><div className="ou-looks">{LOOKS.map((x) => <button key={x.id} aria-pressed={x.id === look} onClick={() => { setLook(look === x.id ? '' : x.id); setLike([]); setBad(''); }}><Hair len={x.len} wave={x.wave} /><b>{x.name}</b></button>)}</div></fieldset>
          {!thumb && <>{l ? <fieldset ref={area} className="fa-set" aria-describedby={bad === 'like' ? `${id}k` : undefined}><legend>이 모양에서 좋은 곳</legend><div className="ai-ways">{l.likes.map((x) => <button key={x} className="ai-chip" aria-pressed={like.includes(x)} onClick={() => { setLike(flip(like, x)); setBad(''); }}>{x}</button>)}</div>{bad === 'like' && <small id={`${id}k`} className="cr-warn">좋은 곳을 하나 넘게 골라 주세요</small>}</fieldset> : <p className="wc-muted">사진 없이 말로만 전해도 돼요.</p>}
            <fieldset ref={hateArea} className="fa-set" aria-describedby={bad === 'hate' ? `${id}h` : undefined}><legend>싫은 것</legend><div className="ai-ways">{[...DISLIKE, none].map((x) => <button key={x} className="ai-chip" aria-pressed={hate.includes(x)} onClick={() => { setHate(x === none ? [x] : flip(hate.filter((h) => h !== none), x)); setBad(''); }}>{x}</button>)}</div>{bad === 'hate' && <small id={`${id}h`} className="cr-warn">싫은 것을 고르거나 ‘딱히 없어요’를 눌러 주세요</small>}</fieldset>
            <fieldset className="fa-set"><legend>아침에 머리 만지는 때</legend><div className="sv-picks">{CARE.map((x) => <Pick key={x} name={`${id}c`} on={care === x} onPick={() => setCare(x)} title={x} />)}</div></fieldset>
            <div className="ai-field"><label htmlFor={`${id}w`}>더 하고 싶은 말{l && ' (안 써도 돼요)'}</label><textarea ref={box} id={`${id}w`} className="wc-input" rows={3} value={words} aria-invalid={bad === 'words' || undefined} aria-describedby={`${id}t`} onChange={(e) => { setWords(e.target.value); setBad(''); }} /><small id={`${id}t`} className={bad === 'words' ? 'cr-warn' : ''}>{bad === 'words' ? '사진이 없으면 바라는 길이나 모양을 써 주세요' : '길이는 “어깨에 닿게”처럼 써 주세요'}</small></div>
            <button className="wc-btn is-filled tw-start" onClick={next}>보낼 글 보기</button></>}</>}
        {step === 'read' && <><dl className="tr-kv"><div><dt>가까운 모양</dt><dd>{l ? l.name : '사진 없음'}</dd></div>{l && <div><dt>좋은 곳</dt><dd>{like.join(', ')}</dd></div>}<div><dt>싫은 것</dt><dd>{hate.join(', ')}</dd></div><div><dt>아침에</dt><dd>{care}</dd></div>{words.trim() && <div><dt>더 하고 싶은 말</dt><dd>{words}</dd></div>}</dl>{send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go(() => { setStep('sent'); send.reset(); })}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '보내기'}</button><button className="wc-btn is-text" onClick={() => { setStep('pick'); send.reset(); see(title); }}>고치기</button></div></>}
        {step === 'sent' && <>{answered && <><blockquote className="ai-box">물결은 바라는 대로 할 수 있어요. 갈색은 지금 머리에 검은 물이 들어 있어서 한 번에 밝아지지 않아요. 이번에는 조금 어두운 갈색을 권해요.</blockquote><p className="wc-muted">가까운 모양: 어깨에 닿는 굵은 물결, 어두운 갈색</p></>}<button className="wc-btn is-outline tw-start" onClick={() => { setStep('pick'); see(title); }}>고쳐서 다시 보내기</button></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 디자이너 고르기 ── */

export type Stylist = { id: string; name: string; good: string[]; soon: string; extra: number; before?: string; away?: string };
const PEOPLE: Stylist[] = [
  { id: 'sky', name: '하늘', good: ['곱슬머리', '파마'], soon: '내일 오후 2시', extra: 0, before: '10월 18일에 함께했어요' },
  { id: 'sea', name: '바다', good: ['짧은 머리', '두피가 약한 사람'], soon: '오늘 오후 5시', extra: 0 },
  { id: 'star', name: '별', good: ['염색', '파마'], soon: '12월 29일 화요일 오전 11시', extra: 20000 },
  { id: 'moon', name: '달', good: ['짧은 머리'], soon: '', extra: 0, away: '1월 4일 월요일에 돌아와요' },
];
const WANTS = ['곱슬머리', '짧은 머리', '염색', '두피가 약한 사람'];

/** 전에 한 사람을 먼저, 더 드는 돈은 고르기 전에 쓴다. 순위를 매기지 않는다. */
export function StylistPicker({ thumb = false, people = PEOPLE }: P & { people?: Stylist[] } = {}) {
  const [want, setWant] = useState('');
  const [pick, setPick] = useState('any');
  const [set, setSet] = useState(false);
  const demo = useDemoState((s) => { setWant(s === 'filtered' ? '짧은 머리' : s === 'nomatch' ? '두피가 약한 사람' : ''); setPick(s === 'extra' ? 'star' : 'any'); setSet(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const all = demo.is('nomatch') ? people.filter((x) => x.id !== 'sea') : people;
  const list = all.filter((x) => !want || x.good.includes(want)), p = people.find((x) => x.id === pick);
  return (
    <States demo={demo} thumb={thumb} more={{ filtered: '거름', nomatch: '맞는 사람 없음', extra: '더 드는 돈' }} show={{ loading: <Loading what="디자이너" title="누구에게 맡길까요?" />, offline: null, error: <LoadError what="디자이너를" heading="누구에게 맡길까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{set ? (p ? `${p.name} 디자이너로 골랐어요` : '가장 빠른 사람에게 맡길게요') : '누구에게 맡길까요?'}</h3><p className="wc-muted">{set ? `${p ? p.soon : '오늘 오후 5시'}부터 돼요${p?.extra ? `. 값에 ${won(p.extra)}을 더해요` : ''}` : '가장 빨리 되는 때를 함께 적었어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 때예요. 이어지면 다시 확인해요." />}
        {set ? <button className="wc-btn is-outline tw-start" onClick={() => { setSet(false); see(title); }}>바꾸기</button> : <>
          {!thumb && <fieldset className="fa-set"><legend>무엇이 필요한가요?</legend><div className="ai-ways">{WANTS.map((w) => <button key={w} className="ai-chip" aria-pressed={want === w} onClick={() => { setWant(want === w ? '' : w); setPick('any'); }}>{w}</button>)}</div></fieldset>}
          <fieldset className="fa-set"><legend>맡길 사람</legend><div className="sv-picks"><Pick name={`${id}p`} on={pick === 'any'} onPick={() => setPick('any')} title="누구든 괜찮아요" note="오늘 오후 5시부터 돼요" />{list.slice(0, thumb ? 2 : undefined).map((x) => <Pick key={x.id} name={`${id}p`} on={pick === x.id} off={!!x.away} onPick={() => setPick(x.id)} title={x.name} note={<>{x.good.join(', ')} · {x.away ?? `${x.soon}부터`}{x.before && <><br />{x.before}</>}</>} end={x.extra ? `${won(x.extra)} 더` : undefined} />)}</div></fieldset>
          {!list.length && <p role="status">{want}에 맞는 사람이 지금은 없어요. 누구든 괜찮다면 가게가 정해 줘요.</p>}
          {!thumb && <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} onClick={() => { setSet(true); see(title); }}>{p ? `${josa(p.name, '으로/로')} 고르기` : '누구든 좋아요'}</button>}</>}
        <Say thumb={thumb}>{want && list.length ? `${want}, ${list.length}명이에요` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 시술 고르기 ── */

export type Service = { id: string; name: string; note: string; price: [number, number, number]; time: number; not?: string };
const MENU: Service[] = [
  { id: 'cut', name: '자르기', note: '감기고 말리기까지', price: [25000, 25000, 25000], time: 50 },
  { id: 'perm', name: '파마', note: '약값까지', price: [90000, 120000, 150000], time: 150 },
  { id: 'dye', name: '염색', note: '약값까지. 이틀 전에 피부 시험을 해요', price: [70000, 95000, 120000], time: 90, not: 'perm' },
  { id: 'care', name: '두피 씻기', note: '다른 것과 함께 할 수 있어요', price: [20000, 20000, 20000], time: 15 },
];
const LENS = ['귀까지', '어깨까지', '어깨 아래'];

/** 재료와 세금까지 더한 마지막 값과 걸리는 때를 늘 보인다. 함께 못 하는 것은 까닭을 쓴다. */
export function ServiceMenu({ thumb = false, menu = MENU }: P & { menu?: Service[] } = {}) {
  const [len, setLen] = useState(1);
  const [pick, setPick] = useState<string[]>(['cut']);
  const demo = useDemoState((s) => { setPick(s === 'none' ? [] : s === 'clash' ? ['cut', 'perm', 'dye'] : s === 'long' ? ['cut', 'perm', 'care'] : ['cut']); setLen(1); setBad(false); send.reset(); });
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const got = menu.filter((m) => pick.includes(m.id)), sum = got.reduce((n, m) => n + m.price[len], 0), time = got.reduce((n, m) => n + m.time, 0);
  const clash = got.find((m) => m.not && pick.includes(m.not)), late = demo.is('long');
  const go = () => { if (!got.length) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '안 고름', clash: '함께 못 함', long: '문 닫을 때를 넘김' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{send.done ? '예약했어요' : '무엇을 받을까요?'}</h3><p className="wc-muted">{send.done ? `12월 28일 월요일 오후 4시, ${got.map((m) => m.name).join(', ')}` : '재료와 세금까지 더한 값이에요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="값은 볼 수 있어요. 이어지면 예약할 수 있어요." />}
        {!send.done && <>
          {!thumb && <fieldset className="fa-set"><legend>지금 머리 길이</legend><div className="ai-ways">{LENS.map((x, i) => <button key={x} className="ai-chip" aria-pressed={len === i} onClick={() => setLen(i)}>{x}</button>)}</div></fieldset>}
          <fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}b` : undefined}><legend>받을 것</legend><ul className="ou-menu">{menu.slice(0, thumb ? 3 : undefined).map((m) => <li key={m.id}><label><input type="checkbox" checked={pick.includes(m.id)} onChange={() => { setPick(flip(pick, m.id)); setBad(false); }} /><span className="ai-grow"><b>{m.name}</b><small>{m.note} · {mins(m.time)}</small></span><span>{won(m.price[len])}</span></label></li>)}</ul>{bad && <small id={`${id}b`} className="cr-warn">하나 넘게 골라 주세요</small>}</fieldset>
          {clash && <Notice title="파마와 염색은 같은 날 하지 않아요" text="머리와 두피가 상할 수 있어요. 보통 2주를 띄우니 하나만 골라 주세요." />}
          {late && <Notice kind="info" title="오후 8시에 문을 닫아요" text={`오후 4시 40분에 시작하면 ${mins(time)} 걸려서 다 못 끝내요. 오후 4시 전을 골라 주세요.`} />}
          {send.failed && <Notice title="예약하지 못했어요" text="고른 것은 그대로 있어요." />}</>}
        <div className="ou-sum"><p role="status"><b>{won(sum)}</b><span>{got.length ? `${mins(time)} 걸려요` : '아직 고르지 않았어요'}</span></p>{!thumb && !send.done && <button className="wc-btn is-filled" disabled={!!clash || late || demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '예약하는 중' : send.failed ? '다시 예약하기' : '이대로 예약하기'}</button>}</div>
        {!thumb && !send.done && <p className="wc-muted">머리숱에 따라 파마 값이 {won(20000)}까지 더 들 수 있어요. 그때는 시작하기 전에 물어봐요.</p>}
        <Say thumb={thumb}>{send.busy ? '예약하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 시술 기록 ── */

type Did = { id: string; day: string; iso: string; what: string; how: string; home?: boolean };
const DID: Did[] = [
  { id: 'a', day: '10월 18일 일요일', iso: '2026-10-18', what: '파마', how: '굵은 물결, 하늘 디자이너' },
  { id: 'b', day: '8월 2일 일요일', iso: '2026-08-02', what: '염색', how: '어두운 갈색, 별 디자이너' },
  { id: 'c', day: '6월 13일 토요일', iso: '2026-06-13', what: '자르기', how: '어깨까지, 하늘 디자이너' },
];

/** 최근에 한 것부터 보이고 집에서 한 것도 적게 한다. 고른 것만 가게에 보이고 언제든 멈춘다. */
export function HairHistory({ thumb = false }: P = {}) {
  const [list, setList] = useState<Did[]>(DID);
  const [shared, setShared] = useState(false);
  const [gone, setGone] = useState<{ d: Did; at: number } | null>(null);
  const [what, setWhat] = useState('');
  const [day, setDay] = useState('2026-12-20');
  const [open, setOpen] = useState(false);
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'home' ? [HOME, ...DID] : DID); setShared(s === 'shared'); setGone(null); setOpen(false); setSay(''); setBad(''); setWhat(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const date = useRef<HTMLInputElement>(null);
  const id = useId();
  const home = list.some((d) => d.home && d.what !== '두피 씻기');
  const add = () => { const why = !what ? 'what' : !day || day > '2026-12-25' ? 'day' : ''; setBad(why); if (why) { (why === 'what' ? first : date).current?.focus(); return; } const t = new Date(`${day}T00:00`); setList([...list, { id: `n${Date.now()}`, day: t.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }), iso: day, what, how: '집에서', home: true }].sort((x, y) => y.iso.localeCompare(x.iso))); setSay(`집에서 한 ${josa(what, '을/를')} 적었어요.`); setOpen(false); setWhat(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ home: '집에서 한 것', shared: '가게에 보임' }} show={{ empty: <Message heading="시술 기록" icon="content_cut" title="아직 적은 것이 없어요" text="집에서 한 염색부터 적어 두면 다음에 말하기 쉬워요." />, offline: null, error: <LoadError what="기록을" heading="시술 기록" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>시술 기록 {list.length}번</h3><p className="wc-muted">{shared ? '별빛 미용실에 보이고 있어요' : '나만 볼 수 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 가게에는 이어진 뒤에 보여요." />}
        {home && <Notice kind="info" title="집에서 한 염색을 디자이너에게 말해 주세요" text="약이 겹치면 상할 수 있어요. 해도 되는지는 머리를 직접 보고 정해요." />}
        <ol className="ai-list">{list.slice(0, thumb ? 3 : undefined).map((d) => <li key={d.id}><span className="ai-grow"><b>{d.what}{d.home && ' (집에서)'}</b><small><time dateTime={d.iso}>{d.day}</time>, {d.how}</small></span>{!thumb && <button className="wc-btn is-text" aria-label={`${d.day} ${d.what} 지우기`} onClick={() => { setGone({ d, at: list.indexOf(d) }); setList(list.filter((x) => x.id !== d.id)); setSay(''); see(undo); }}>지우기</button>}</li>)}</ol>
        {gone && <p className="wc-row"><span className="ai-grow">{gone.d.day} {josa(gone.d.what, '을/를')} 지웠어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { const n = [...list]; n.splice(gone.at, 0, gone.d); setList(n); setGone(null); setSay('되돌렸어요.'); see(title); }}>되돌리기</button></p>}
        {!thumb && <>{!open ? <button className="wc-btn is-outline tw-start" onClick={() => { setOpen(true); see(first); }}><Icon name="add" size={20} />집에서 한 것 적기</button> : <div className="fa-form"><h4>집에서 한 것</h4><fieldset className="fa-set" aria-describedby={bad === 'what' ? `${id}w` : undefined}><legend>무엇을 했나요?</legend><div className="ai-ways">{['염색', '파마', '탈색', '두피 씻기'].map((x, i) => <button key={x} ref={i ? undefined : first} className="ai-chip" aria-pressed={what === x} onClick={() => { setWhat(x); setBad(''); }}>{x}</button>)}</div>{bad === 'what' && <small id={`${id}w`} className="cr-warn">무엇을 했는지 골라 주세요</small>}</fieldset><div className="ai-field"><label htmlFor={`${id}d`}>한 날</label><input ref={date} id={`${id}d`} type="date" className="wc-input ci-short" max="2026-12-25" value={day} aria-invalid={bad === 'day' || undefined} aria-describedby={`${id}e`} onChange={(e) => { setDay(e.target.value); setBad(''); }} /><small id={`${id}e`} className={bad === 'day' ? 'cr-warn' : ''}>{bad === 'day' ? '오늘이나 그 전 날을 골라 주세요' : '어림해도 괜찮아요'}</small></div><div className="wc-row"><button className="wc-btn is-filled" onClick={add}>적기</button><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div>}
          <label className="tr-switch"><input type="checkbox" role="switch" checked={shared} disabled={demo.is('offline')} onChange={(e) => { setShared(e.target.checked); setSay(e.target.checked ? '별빛 미용실이 볼 수 있어요. (예시)' : '이제 가게가 볼 수 없어요.'); }} /><span className="ai-grow"><b>별빛 미용실에 보이기</b><small>한 날, 한 것, 쓴 색이 보여요. 다른 가게 이름은 안 보여요</small></span></label></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}
const HOME: Did = { id: 'h', day: '12월 6일 일요일', iso: '2026-12-06', what: '염색', how: '검은색', home: true };

/* ── 피부 시험 ── */

const SIGNS = ['빨개졌어요', '가려워요', '부었어요', '따가워요'];

/** 바른 때부터 48시간을 센다. 그 전에는 결과를 정하지 않고, 다 지나도 괜찮다고 약속하지 않는다. */
export function PatchTest({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'before' | 'watch' | 'due' | 'clear' | 'bad'>(thumb ? 'watch' : 'before');
  const demo = useDemoState((s) => { setStep(s === 'watch' || s === 'offline' ? 'watch' : s === 'due' ? 'due' : s === 'clear' || s === 'expired' ? 'clear' : s === 'bad' ? 'bad' : 'before'); setSigns(s === 'bad' ? ['가려워요'] : []); });
  const [signs, setSigns] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const old = demo.is('expired');
  const head = { before: '염색 이틀 전에 조금 발라 보세요', watch: '30시간 더 지켜봐요', due: '48시간이 지났어요', clear: old ? '지난번 시험은 쓸 수 없어요' : '이상이 없다고 적었어요', bad: '이 약은 쓰지 마세요' }[step];
  const sub = { before: '12월 28일 월요일 오후 4시에 염색해요', watch: '12월 26일 토요일 오후 4시까지예요. 어제 오후 4시에 발랐어요', due: '바른 자리를 살펴보고 골라 주세요', clear: old ? '10월에 했던 시험이에요. 약이 달라졌을 수 있어 할 때마다 다시 해요' : '그래도 염색하다가 따갑거나 가려우면 바로 말해 주세요', bad: '디자이너에게도 알려 주세요' }[step];
  return (
    <States demo={demo} thumb={thumb} more={{ watch: '지켜보는 중', due: '볼 때가 됨', clear: '이상 없음', bad: '이상함', expired: '오래된 시험' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1} className={step === 'watch' ? 'lv-head' : undefined}>{head}</h3><p className="wc-muted">{sub}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="때는 기기에서 세고 있어요." />}
        {step === 'before' && <><ol className="lv-ol"><li>팔 안쪽이나 귀 뒤를 씻고 말려요</li><li>쓸 약을 동전만큼 얇게 발라요</li><li>48시간 동안 씻지 않고 지켜봐요</li></ol>{!thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('watch'); see(title); }}>지금 발랐어요</button>}</>}
        {step === 'watch' && <><span className="lv-bar" aria-hidden="true"><i style={{ width: '37.5%' }} /></span><p>48시간 가운데 18시간이 지났어요. 아무렇지 않아 보여도 끝까지 기다려요.</p></>}
        {(step === 'watch' || step === 'due') && !thumb && <><fieldset className="fa-set"><legend>바른 자리가 어떤가요?</legend>{SIGNS.map((s) => <label key={s} className="tr-switch"><input type="checkbox" checked={signs.includes(s)} onChange={() => setSigns(flip(signs, s))} /><span>{s}</span></label>)}</fieldset><div className="wc-row"><button className={`wc-btn ${signs.length ? 'is-filled' : 'is-outline'}`} disabled={!signs.length} onClick={() => { setStep('bad'); see(title); }}>이상해요</button>{step === 'due' && <button className="wc-btn is-filled" disabled={!!signs.length} onClick={() => { setStep('clear'); see(title); }}>아무렇지 않아요</button>}</div></>}
        {step === 'bad' && <><Mark state="bad" icon="error">{signs.join(', ')}</Mark><ol className="lv-ol"><li>바른 자리를 바로 물로 씻어요</li><li>긁지 말고, 가라앉지 않으면 피부과에 물어보세요</li><li>약 이름을 적어 두고 다음에도 보여 주세요</li></ol><p className="lv-line" data-warn=""><Icon name="emergency" size={20} />숨쉬기 어렵거나 얼굴이 부으면 119에 전화하세요</p></>}
        {!thumb && (step === 'clear' || step === 'bad') && <button className="wc-btn is-outline tw-start" onClick={() => { setSigns([]); setStep('before'); see(title); }}>{old ? '다시 시험하기' : '처음부터'}</button>}
      </div>
    </States>
  );
}

/* ── 시술 중 바꾸기 ── */

/** 까닭을 먼저, 전과 새 값을 나란히 쓴다. 처음대로 하기를 같은 크기로 두고 답을 받기 전에는 바꾸지 않는다. */
export function ServiceChange({ thumb = false, was = { price: 120000, end: '오후 6시 30분' }, now = { price: 140000, end: '오후 7시' } }: P & { was?: { price: number; end: string }; now?: { price: number; end: string } } = {}) {
  const [step, setStep] = useState<'ask' | 'yes' | 'no' | 'talk'>('ask');
  const demo = useDemoState((s) => { setStep((['yes', 'no', 'talk'] as const).find((x) => x === s) ?? 'ask'); send.reset(); setTo('yes'); });
  const [to, setTo] = useState<'yes' | 'no'>('yes');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const answer = (v: 'yes' | 'no') => { setTo(v); send.go(() => { setStep(v); send.reset(); }); };
  const late = demo.is('expired');
  return (
    <States demo={demo} thumb={thumb} more={{ talk: '다시 묻는 중', yes: '바꾸기로 함', no: '처음대로 함', expired: '물음이 끝남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{late ? '이제 바꿀 수 없어요' : step === 'yes' ? '바꾸기로 했어요' : step === 'no' ? '처음 정한 대로 해요' : step === 'talk' ? '디자이너가 와서 말해 줘요' : '약을 한 번 더 쓸까요?'}</h3><p className="wc-muted">{late ? '답이 없어서 처음 정한 대로 하고 있어요' : step === 'yes' ? `${won(now.price)}, ${now.end}에 끝나요` : step === 'no' ? `${won(was.price)}, ${was.end}에 끝나요` : '머리숱이 많아서 끝까지 고르게 물결을 내려면 약이 더 필요해요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="디자이너에게 바로 말해 주세요. 답하기 전에는 바꾸지 않아요." />}
        {(step === 'ask' || step === 'talk') && !late && <>
          <table className="lv-bill ou-diff"><caption className="wc-visually-hidden">바꾸면 달라지는 것</caption><thead><tr><td /><th scope="col">처음대로</th><th scope="col">바꾸면</th></tr></thead><tbody><tr><th scope="row">값</th><td>{won(was.price)}</td><td><b>{won(now.price)}</b></td></tr><tr><th scope="row">끝나는 때</th><td>{was.end}</td><td><b>{now.end}</b></td></tr></tbody></table>
          <p>{won(now.price - was.price)}이 더 들고 30분 늦게 끝나요. 처음대로 하면 끝부분 물결이 조금 약할 수 있어요.</p>
          {!thumb && <>{send.failed && <Notice title="답을 보내지 못했어요" text="아직 아무것도 바뀌지 않았어요. 디자이너에게 바로 말해도 돼요." />}
            <div className="tr-two"><button className="wc-btn is-outline" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} aria-label={`처음대로 하기, ${won(was.price)}`} onClick={() => answer('no')}>{send.busy && to === 'no' ? '보내는 중' : '처음대로 하기'}</button><button className="wc-btn is-outline" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} aria-label={`바꾸기, ${won(now.price)}`} onClick={() => answer('yes')}>{send.busy && to === 'yes' ? '보내는 중' : '바꾸기'}</button></div>
            {step === 'ask' && <button className="wc-btn is-text tw-start" disabled={demo.is('offline')} onClick={() => { setStep('talk'); see(title); }}>더 물어보기</button>}
            <p className="wc-muted">답하기 전에는 바꾸지 않아요.</p></>}</>}
        <Say thumb={thumb}>{send.busy ? '답을 보내는 중이에요.' : step === 'yes' || step === 'no' ? '정한 것은 영수증에도 적혀요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 시술 뒤 돌보기 ── */

const TODO = [
  { id: 'a', when: '오늘', do: '머리를 묶지 않아요', why: '묶은 자국이 남아요', no: true },
  { id: 'b', when: '오늘', do: '찬 바람으로 말려요', why: '뜨거우면 물결이 풀려요' },
  { id: 'c', when: '12월 27일 일요일 저녁까지', do: '감지 않아요', why: '약이 자리 잡는 데 이틀이 걸려요', no: true },
  { id: 'd', when: '1월 3일 일요일까지', do: '수영장에 가지 않아요', why: '소독약이 색을 바꿔요', no: true },
];

/** 끝나는 때와 까닭을 쓴다. 이상할 때 할 일은 늘 보인다. 다시 올 때는 어림이고 재촉하지 않는다. */
export function AftercarePlan({ thumb = false }: P = {}) {
  const [done, setDone] = useState<string[]>(['b']);
  const [bell, setBell] = useState(false);
  const [trouble, setTrouble] = useState(false);
  const demo = useDemoState((s) => { setDone(s === 'all' ? TODO.map((t) => t.id) : ['b']); setBell(s === 'bell'); setTrouble(s === 'problem'); setSay(''); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const aid = useRef<HTMLHeadingElement>(null);
  const left = TODO.length - done.length, days = [...new Set(TODO.map((t) => t.when))].slice(0, thumb ? 2 : undefined);
  return (
    <States demo={demo} thumb={thumb} more={{ all: '다 함', problem: '이상함', bell: '알림 켬' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{left ? '파마한 뒤 돌보기' : '돌볼 일이 끝났어요'}</h3><p className="wc-muted">12월 25일 금요일 오후 6시 30분에 끝났어요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적어 둔 것은 그대로 볼 수 있어요." />}
        {trouble && <div className="ai-box"><h4 ref={aid} tabIndex={-1}>두피가 따갑거나 부었나요?</h4><p>미지근한 물로 씻고 아무것도 바르지 마세요. 하루가 지나도 그대로면 피부과에 가세요.</p><div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => setSay('별빛 미용실에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />가게에 전화</button><button className="wc-btn is-text" onClick={() => { setTrouble(false); see(title); }}>닫기</button></div></div>}
        {days.map((d) => <fieldset key={d} className="fa-set"><legend>{d}</legend>{TODO.filter((t) => t.when === d).map((t) => <label key={t.id} className="tr-switch ou-todo"><input type="checkbox" checked={done.includes(t.id)} onChange={() => setDone(flip(done, t.id))} /><span className="ai-grow"><b>{t.do}</b><small>{t.why}</small></span>{t.no && <Icon name="block" size={20} />}</label>)}</fieldset>)}
        {!thumb && <>{!trouble && <button className="wc-btn is-outline tw-start" onClick={() => { setTrouble(true); see(aid); }}>따갑거나 이상해요</button>}
          <div><h4>다시 올 때</h4><p>물결은 보통 석 달쯤 가요. 3월 하순쯤이면 풀리기 시작해요.</p><label className="tr-switch"><input type="checkbox" role="switch" checked={bell} onChange={(e) => { setBell(e.target.checked); setSay(e.target.checked ? '3월 20일 토요일 오전 10시에 한 번만 알려 드려요.' : '알리지 않을게요.'); }} /><span>3월 20일에 한 번 알려 주기</span></label></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 횟수권 ── */

const USED = ['12월 11일 금요일', '11월 20일 금요일', '10월 30일 금요일', '10월 9일 금요일', '9월 18일 금요일', '8월 28일 금요일'];

/** 남은 횟수를 가장 크게, 쓰기 전에 몇 번이 남는지 쓴다. 그만둘 때 돌려받을 돈은 셈한 길까지 보인다. */
export function VisitPass({ thumb = false, total = 10, paid = 200000, single = 24000 }: P & { total?: number; paid?: number; single?: number } = {}) {
  const [used, setUsed] = useState(6);
  const [open, setOpen] = useState(false);
  const [ask, setAsk] = useState(false);
  const [justUsed, setJust] = useState(false);
  const [back, setBack] = useState(false);
  const demo = useDemoState((s) => { setUsed(s === 'last' ? 9 : s === 'empty0' ? 10 : 6); setOpen(false); setAsk(false); setJust(false); setBack(s === 'refund'); setSay(''); send.reset(); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const left = total - used, soon = demo.is('soon'), over = demo.is('expired'), money = Math.max(0, paid - used * single);
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '곧 끝남', last: '한 번 남음', empty0: '다 씀', expired: '날이 지남', refund: '돌려받기 신청' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">별빛 미용실, 두피 씻기 {total}번</p><h3 ref={title} tabIndex={-1} className="ou-left" aria-label={back ? '돌려받기를 신청했어요' : over ? '쓸 수 있는 날이 지났어요' : `${total}번 가운데 ${left}번 남았어요`}>{back ? '돌려받기를 신청했어요' : over ? '쓸 수 있는 날이 지났어요' : left ? <><b>{left}</b>번 남았어요</> : '다 썼어요'}</h3><p className="wc-muted">{over ? '12월 20일 일요일까지였어요' : soon ? '12월 31일 목요일까지 쓸 수 있어요. 6일 남았어요' : '2027년 6월 30일 수요일까지 쓸 수 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 횟수예요. 이어져야 쓸 수 있어요." />}
        <ul className="ou-dots" aria-hidden="true">{Array.from({ length: total }, (_, i) => <li key={i} data-used={i < used || undefined}>{i < used && <Icon name="check" size={16} />}</li>)}</ul>
        {soon && <p className="lv-line" data-warn=""><Icon name="schedule" size={20} />다 못 쓸 것 같으면 가게에 날을 늘려 달라고 해 보세요</p>}
        {over && <p>남은 {left}번을 돌려받을 수 있는지는 살 때 받은 약속에 적혀 있어요. 가게에 물어보세요.</p>}
        {back && <Notice kind="info" title={`${won(money)}을 돌려 달라고 했어요`} text="가게가 확인하면 알려 드려요. 그때까지 횟수는 쓸 수 없어요." action="신청 거두기" onAction={() => { setBack(false); setSay('신청을 거뒀어요.'); see(title); }} />}
        {send.failed && <Notice title="쓰지 못했어요" text="횟수는 줄지 않았어요. 다시 해 주세요." />}
        {justUsed && <p className="wc-row"><span className="ai-grow">한 번 썼어요. {left}번 남았어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { setUsed(used - 1); setJust(false); setSay('되돌렸어요.'); see(title); }}>되돌리기</button></p>}
        {!thumb && !back && !over && <>{left > 0 && !justUsed && <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go(() => { setUsed(used + 1); setJust(true); send.reset(); })}>{send.busy ? '쓰는 중' : `한 번 쓰기 (쓰면 ${left - 1}번 남아요)`}</button>}
          <button className="wc-btn is-outline tw-start" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '쓴 날 접기' : `쓴 날 ${used}번 보기`}</button>
          {open && <ol className="ai-list">{Array.from({ length: used }, (_, i) => <li key={i}>{i < used - 6 ? '오늘' : USED[i - (used - 6)] ?? ''}</li>)}</ol>}
          {left > 0 && <button className="wc-btn is-text tw-start" disabled={demo.is('offline')} onClick={() => setAsk(true)}>그만두고 돌려받기</button>}</>}
        {ask && <Ask title={`${won(money)}을 돌려받아요`} yes="신청하기" no="계속 쓰기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); setBack(true); setJust(false); see(title); }}><p>낸 돈 {won(paid)}에서 쓴 {used}번을 한 번 값 {won(single)}으로 셈해 {won(used * single)}을 뺐어요. 가게마다 셈이 다를 수 있어 가게가 확인해요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '쓰는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

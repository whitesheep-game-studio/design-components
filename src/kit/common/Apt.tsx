import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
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

/*
 * WSDS 1.24.0 아파트 생활 8종.
 * 집, 사람, 값은 지어낸 예시다. 돈을 내거나 문을 열지 않는다. 버리는 법은 앱이 동네 규칙으로 넘긴다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const diff = (n: number) => (n === 0 ? '그대로예요' : `${won(Math.abs(n))} ${n > 0 ? '늘었어요' : '줄었어요'}`);

/* ── 관리비 보기 ── */

export type BillLine = { id: string; name: string; now: number; was: number; kind: 'used' | 'shared' | 'owner'; why?: string };
const BILL: BillLine[] = [
  { id: 'heat', name: '난방비', now: 68400, was: 41200, kind: 'used', why: '12월에 추운 날이 많아 1.6배 썼어요' },
  { id: 'power', name: '전기료', now: 38200, was: 39100, kind: 'used' },
  { id: 'water', name: '수도료', now: 17600, was: 17600, kind: 'used' },
  { id: 'guard', name: '경비비', now: 31000, was: 29500, kind: 'shared', why: '2027년 계약 값이 먼저 들어갔어요' },
  { id: 'clean', name: '청소비', now: 14200, was: 14200, kind: 'shared' },
  { id: 'lift', name: '승강기 유지비', now: 5300, was: 5300, kind: 'shared' },
  { id: 'long', name: '장기수선충당금', now: 21000, was: 21000, kind: 'owner' },
];
const KINDS: [BillLine['kind'], string, string][] = [['used', '우리 집이 쓴 만큼', '아껴 쓰면 줄어요'], ['shared', '함께 나눠 내는 것', '집 크기에 따라 나눠요'], ['owner', '집주인 몫일 수 있는 것', '세 들어 살면 계약서에서 누가 내는지 확인하세요']];

/** 합계 다음에 지난달과 다른 점을 쓰고, 많이 바뀐 항목을 먼저 보인다. 이웃과 견주지 않는다. */
export function MaintenanceBill({ thumb = false, lines = BILL }: P & { lines?: BillLine[] } = {}) {
  const [all, setAll] = useState(false);
  const [asked, setAsked] = useState(false);
  const demo = useDemoState((s) => { send.reset(); setAsked(s === 'asked'); setAll(false); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const paid = demo.is('paid') || send.done, late = demo.is('late');
  const sum = lines.reduce((n, l) => n + l.now, 0), was = lines.reduce((n, l) => n + l.was, 0);
  const top = [...lines].filter((l) => l.now !== l.was).sort((a, b) => Math.abs(b.now - b.was) - Math.abs(a.now - a.was)).slice(0, 2);
  return (
    <States demo={demo} thumb={thumb} more={{ late: '내는 날이 지남', paid: '냈음', asked: '물어봄' }} show={{ loading: <Loading what="관리비" shape="table" title="12월 관리비" />, failed: null, offline: null, error: <LoadError what="관리비를" heading="12월 관리비" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">12월 관리비, 102동 1203호</p><h3 className="ci-left" ref={title} tabIndex={-1}>{won(sum)}{paid && ', 냈어요'}</h3><p className="tr-big">지난달보다 {diff(sum - was)}</p>{!paid && (late ? <Mark state="bad" icon="error">1월 31일이 지났어요</Mark> : <p className="wc-muted">1월 31일 일요일까지 내면 돼요</p>)}</div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 내용이에요. 이어지면 낼 수 있어요." />}
        {late && !paid && <Notice title="연체료가 붙을 수 있어요" text="얼마인지는 관리사무소에서 정해요. 지금 내면 더 늘지 않아요." />}
        <div><h4>많이 바뀐 것</h4><ul className="ai-list">{top.map((l) => <li key={l.id}><span className="ai-grow"><b>{l.name}</b>{l.why && <small>{l.why}</small>}</span><span>{diff(l.now - l.was)}</span></li>)}</ul></div>
        {!thumb && <><button className="wc-btn is-outline tw-start" aria-expanded={all} aria-controls={`${id}a`} onClick={() => setAll(!all)}>{all ? '항목 접기' : `항목 ${lines.length}개 모두 보기`}</button>
          <div id={`${id}a`} hidden={!all}>{KINDS.map(([k, name, note]) => { const rows = lines.filter((l) => l.kind === k); return rows.length > 0 && <table key={k} className="lv-bill"><caption><b>{name}</b><small>{note}</small></caption><thead className="wc-visually-hidden"><tr><th scope="col">항목</th><th scope="col">이번 달</th><th scope="col">지난달과 차이</th></tr></thead><tbody>{rows.map((l) => <tr key={l.id}><th scope="row">{l.name}</th><td>{won(l.now)}</td><td>{l.now === l.was ? '그대로' : <>{won(Math.abs(l.now - l.was))} {l.now > l.was ? '늘었어요' : '줄었어요'}</>}</td></tr>)}</tbody></table>; })}</div>
          {asked && <Notice kind="info" title="난방비를 물어봤어요" text="관리사무소가 답하면 알려 드려요. 답을 기다리는 동안에도 내는 날은 그대로예요." action="물음 거두기" onAction={() => { setAsked(false); setSay('물음을 거뒀어요.'); see(title); }} />}
          {send.failed && !paid && <Notice title="내지 못했어요" text="돈은 빠지지 않았어요. 다시 해 주세요." />}
          <div className="wc-row">{!paid && <button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go()}>{send.busy ? '내는 중' : `${won(sum)} 내기`}</button>}{!asked && <button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setAsked(true); see(title); }}>항목 물어보기</button>}</div></>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 손님 차 등록 ── */

type Car = { no: string; when: string; hours: number; over?: boolean };
const plate = /^\d{2,3}[가-힣]\d{4}$/;
const LONG = [2, 4, 8, 24];

/** 등록하기 전에 이번 달에 남는 시간을 쓴다. 넘으면 어떻게 되는지 쓰고 늘릴 수 있게 한다. */
export function VisitorParking({ thumb = false, limit = 30 }: P & { limit?: number } = {}) {
  const [cars, setCars] = useState<Car[]>([{ no: '12가3456', when: '오늘 오후 2시부터', hours: 4 }]);
  const demo = useDemoState((s) => { setCars(s === 'full' ? [{ no: '12가3456', when: '오늘 오후 2시부터', hours: 28 }] : [{ no: '12가3456', when: '오늘 오후 2시부터', hours: 4, over: s === 'over' }]); setGone(null); send.reset(); setNo(''); setBad(''); });
  const [no, setNo] = useState('');
  const [when, setWhen] = useState('오늘 오후 6시부터');
  const [hours, setHours] = useState(2);
  const [bad, setBad] = useState('');
  const [gone, setGone] = useState<Car | null>(null);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const used = cars.reduce((n, c) => n + c.hours, 0), left = limit - used, after = left - hours;
  const clean = no.replace(/\s/g, '');
  const go = () => { const why = !clean ? '차 번호를 써 주세요' : !plate.test(clean) ? '12가 3456처럼 써 주세요' : cars.some((c) => c.no === clean) ? '이미 등록한 차예요' : after < 0 ? `이번 달에 ${left}시간만 남았어요. 머무는 때를 줄여 주세요` : ''; setBad(why); if (why) { box.current?.focus(); return; } send.go(() => { setCars([...cars, { no: clean, when, hours }]); setNo(''); setSay(`${clean} 차를 등록했어요.`); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '시간이 넘음', full: '남은 시간이 적음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>손님 차 {cars.length}대</h3><p className="wc-muted">이번 달에 {left}시간 남았어요. 한 달에 {limit}시간까지예요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="등록한 차는 볼 수 있어요. 새로 등록하려면 이어져야 해요." />}
        <ul className="ai-list">{cars.map((c) => <li key={c.no} className="lv-wrap"><span className="ai-grow"><b>{c.no}</b><small>{c.when} {c.hours}시간</small></span>{c.over && <Mark state="bad" icon="schedule">20분 넘었어요</Mark>}{!thumb && <span className="dy-acts"><button className="wc-btn is-text" aria-label={`${c.no} 2시간 늘리기`} disabled={left < 2 || demo.is('offline')} onClick={() => { setCars(cars.map((x) => (x.no === c.no ? { ...x, hours: x.hours + 2, over: false } : x))); setSay(`${c.no} 차를 ${c.hours + 2}시간으로 늘렸어요.`); }}>2시간 늘리기</button><button className="wc-btn is-text" aria-label={`${c.no} 지우기`} disabled={demo.is('offline')} onClick={() => { setCars(cars.filter((x) => x.no !== c.no)); setGone(c); setSay(''); see(undo); }}>지우기</button></span>}</li>)}</ul>
        {gone && <p className="wc-row"><span className="ai-grow">{gone.no} 차를 지웠어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { setCars([...cars, gone]); setGone(null); setSay(`${gone.no} 차를 되돌렸어요.`); see(title); }}>되돌리기</button></p>}
        {!thumb && <div className="fa-form"><h4>새로 등록하기</h4>
          <div className="ai-field"><label htmlFor={`${id}n`}>차 번호</label><input ref={box} id={`${id}n`} className="wc-input ci-short" value={no} maxLength={12} aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setNo(e.target.value); setBad(''); }} /><small id={`${id}e`} className={bad ? 'cr-warn' : ''}>{bad || '띄어 써도 괜찮아요'}</small></div>
          <div className="ai-field"><label htmlFor={`${id}w`}>오는 때</label><select id={`${id}w`} className="ws-select ci-short" value={when} onChange={(e) => setWhen(e.target.value)}>{['오늘 오후 6시부터', '내일 오전 11시부터', '내일 오후 5시부터'].map((w) => <option key={w}>{w}</option>)}</select></div>
          <fieldset className="fa-set"><legend>머무는 때</legend><div className="ai-ways">{LONG.map((h) => <button key={h} className="ai-chip" aria-pressed={h === hours} onClick={() => { setHours(h); setBad(''); }}>{h}시간</button>)}</div></fieldset>
          <p role="status">{after >= 0 ? `등록하면 이번 달에 ${after}시간 남아요` : `${-after}시간이 모자라요`}</p>
          {send.failed && <Notice title="등록하지 못했어요" text="쓴 번호는 그대로 있어요." />}
          <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '등록하는 중' : send.failed ? '다시 등록하기' : '등록하기'}</button></div>}
        <p className="wc-muted">시간이 넘으면 관리실이 전화해요. 차 번호는 나간 뒤 7일이 지나면 지워요.</p>
        <Say thumb={thumb}>{send.busy ? '등록하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 맡긴 택배 ── */

export type Parcel = { id: string; from: string; at: string; since: string; code?: string; cold?: boolean; old?: boolean };
const PARCELS: Parcel[] = [{ id: 'a', from: '별빛마켓', at: '경비실 냉장고', since: '오늘 오전 10시', cold: true }, { id: 'b', from: '한빛서점', at: '보관함 14번', since: '오늘 오후 1시', code: '4827' }, { id: 'c', from: '구름상점', at: '경비실 선반', since: '12월 19일', old: true }];

/** 있는 자리를 가장 크게 쓴다. 여는 번호는 눌러야 보이고 잠시 뒤 가린다. 찾았어요는 되돌릴 수 있다. */
export function ParcelRoom({ thumb = false, parcels = PARCELS }: P & { parcels?: Parcel[] } = {}) {
  const demo = useDemoState((s) => { setGot([]); setOpen(''); setLost(s === 'lost' ? 'b' : ''); setWho(''); });
  const [got, setGot] = useState<string[]>([]);
  const [open, setOpen] = useState('');
  const [lost, setLost] = useState('');
  const [who, setWho] = useState('');
  const [say, setSay] = useState('');
  const later = useLater();
  const undo = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const left = parcels.filter((p) => !got.includes(p.id)), last = parcels.find((p) => p.id === got[got.length - 1]);
  return (
    <States demo={demo} thumb={thumb} more={{ lost: '자리에 없음' }} show={{ loading: <Loading what="택배" title="맡긴 택배" />, empty: <Message heading="맡긴 택배" icon="package_2" title="찾을 택배가 없어요" text="오면 어디 있는지 알려 드려요." />, offline: null, error: <LoadError what="택배를" heading="맡긴 택배" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>{left.length ? `찾을 택배 ${left.length}개` : '택배를 다 찾았어요'}</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 자리와 번호는 볼 수 있어요. 찾았다는 표시는 이어지면 보내요." />}
        <ul className="tr-cards">{left.slice(0, thumb ? 2 : undefined).map((p) => <li key={p.id}><div className="tw-top"><h4 className="lv-place ai-grow">{p.at}</h4>{p.cold ? <Mark state="warn" icon="ac_unit">차게 둬야 해요</Mark> : p.old && <Mark state="bad" icon="schedule">6일째 있어요</Mark>}</div><p>{josa(p.from, '이/가')} 보낸 것 · {p.since}에 왔어요</p>
          {!thumb && p.code && open === p.id && <p className="lv-code" aria-label={`여는 번호 ${p.code.split('').join(' ')}`}>{p.code}</p>}
          {!thumb && lost === p.id && <Notice title="보관함이 비어 있나요?" text="다른 집이 잘못 가져갔을 수 있어요. 경비실에서 연 기록을 볼 수 있어요." action="경비실에 묻기" onAction={() => { setLost(''); setSay('경비실에 물어봤어요. 답이 오면 알려 드려요. (예시)'); see(title); }} />}
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" aria-label={`${p.from} 택배 찾았어요`} onClick={() => { setGot([...got, p.id]); setSay(''); see(undo); }}>찾았어요</button>{p.code && <button className="wc-btn is-outline" aria-label={`${p.from} 택배 여는 번호 ${open === p.id ? '가리기' : '보기'}`} onClick={() => { if (open === p.id) { setOpen(''); return; } setOpen(p.id); setSay(`여는 번호는 ${p.code!.split('').join(' ')}이에요. 30초 뒤 가려요.`); later(30000, () => { setOpen(''); setSay('여는 번호를 가렸어요.'); }); }}>{open === p.id ? '번호 가리기' : '여는 번호 보기'}</button>}{lost !== p.id && <button className="wc-btn is-text" aria-label={`${p.from} 택배가 없어요`} onClick={() => setLost(p.id)}>없어요</button>}</div>}</li>)}</ul>
        {last && <p className="wc-row"><span className="ai-grow">{last.from} 택배를 찾았다고 표시했어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { setGot(got.slice(0, -1)); setSay('표시를 되돌렸어요.'); see(title); }}>되돌리기</button></p>}
        {!thumb && left.length > 0 && <div className="ai-field"><label htmlFor={`${id}w`}>대신 찾을 사람</label><select id={`${id}w`} className="ws-select ci-short" value={who} disabled={demo.is('offline')} onChange={(e) => { setWho(e.target.value); setSay(e.target.value ? `${e.target.value}에게 자리만 알렸어요. 번호는 그 사람 화면에서 봐요. (예시)` : '대신 찾을 사람을 뺐어요.'); }}><option value="">없음</option><option>바다 (같은 집)</option><option>하늘 (1201호)</option></select></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 층간소음 알리기 ── */

const SOUNDS = ['뛰거나 걷는 소리', '끄는 소리', '음악이나 말소리', '두드리는 소리', '모르겠어요'];
type Heard = { at: string; what: string; long: string };
const HEARD: Heard[] = [{ at: '12월 22일 오후 11시 10분', what: '뛰거나 걷는 소리', long: '30분쯤' }, { at: '12월 24일 오후 11시 40분', what: '끄는 소리', long: '10분쯤' }];

/** 들은 것만 적고 누구 집이라고 정하지 않는다. 관리실을 거쳐 알리고 보낸 집을 밝히지 않는다. */
export function NoiseNote({ thumb = false }: P = {}) {
  const [notes, setNotes] = useState<Heard[]>(HEARD);
  const demo = useDemoState((s) => { setNotes(s === 'often' ? [...HEARD, { at: '12월 25일 오후 11시 5분', what: '뛰거나 걷는 소리', long: '1시간쯤' }] : HEARD); setStep(s === 'sent' || s === 'answered' ? 'sent' : 'note'); send.reset(); setWhat(''); setBad(false); });
  const [what, setWhat] = useState('');
  const [long, setLong] = useState('10분쯤');
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'note' | 'preview' | 'sent'>('note');
  const [say, setSay] = useState('');
  const first = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const answered = demo.is('answered'), often = notes.length >= 3;
  const letter = `요즘 밤 11시쯤 ${[...new Set(notes.map((n) => n.what))].join(', ')}가 들린다는 집이 있어요. 어느 집에서 나는지는 몰라요. 밤에는 조금만 조심해 주세요.`;
  return (
    <States demo={demo} thumb={thumb} more={{ often: '되풀이됨', sent: '보냄', answered: '답이 옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'preview' ? '이렇게 붙여 달라고 부탁해요' : step === 'sent' ? (answered ? '관리실이 답했어요' : '관리실에 보냈어요') : `들은 소리 ${notes.length}번`}</h3><p className="wc-muted">{step === 'sent' ? (answered ? '오늘 오전 9시 20분' : '몇 호가 보냈는지는 관리실만 알아요') : '소리는 바로 위가 아니라 옆이나 아래에서 올 수도 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />}
        {step === 'note' && <><ol className="ai-list">{notes.slice(0, thumb ? 2 : undefined).map((n) => <li key={n.at}><span className="ai-grow"><b>{n.what}</b><small>{n.at}, {n.long}</small></span></li>)}</ol>
          {!thumb && <><fieldset className="fa-set"><legend>지금 들리는 소리</legend><div className="ai-ways">{SOUNDS.map((s, i) => <button key={s} ref={i ? undefined : first} className="ai-chip" aria-pressed={what === s} aria-describedby={bad ? `${id}e` : undefined} onClick={() => { setWhat(s); setBad(false); }}>{s}</button>)}</div>{bad && <small id={`${id}e`} className="cr-warn">어떤 소리인지 골라 주세요</small>}</fieldset>
            <fieldset className="fa-set"><legend>얼마나 들렸나요?</legend><div className="ai-ways">{['잠깐', '10분쯤', '30분쯤', '1시간 넘게'].map((s) => <button key={s} className="ai-chip" aria-pressed={long === s} onClick={() => setLong(s)}>{s}</button>)}</div></fieldset>
            <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { if (!what) { setBad(true); first.current?.focus(); return; } setNotes([...notes, { at: '방금', what, long }].slice(-9)); setSay(`${what}, ${long}. 적었어요.`); setWhat(''); see(title); }}>적어 두기</button><button className="wc-btn is-filled" disabled={!notes.length} onClick={() => { setStep('preview'); see(title); }}>관리실에 부탁하기</button></div></>}</>}
        {step === 'preview' && <><blockquote className="ai-box">{letter}</blockquote><p className="wc-muted">동 전체에 붙는 글이에요. 우리 집 호수와 적은 때는 관리실만 봐요.</p>{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go(() => { setStep('sent'); send.reset(); })}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '이대로 보내기'}</button><button className="wc-btn is-text" onClick={() => { setStep('note'); send.reset(); see(title); }}>돌아가기</button></div></>}
        {step === 'sent' && <>{answered ? <blockquote className="ai-box">오늘 아침에 안내문을 붙였어요. 이번 주에도 들리면 다시 알려 주세요.</blockquote> : <p>보통 하루 안에 답해요. 답이 오면 알려 드려요.</p>}<button className="wc-btn is-outline tw-start" onClick={() => { setStep('note'); see(title); }}>더 적기</button></>}
        {!thumb && (often || answered) && <div className="ai-box"><h4>그래도 이어지면</h4><p>층간소음 이웃사이센터에서 상담해 줘요. 잘잘못은 전문가가 재 본 뒤에 말할 수 있어요.</p><a className="wc-btn is-outline" href="tel:16612642" aria-label="층간소음 이웃사이센터에 전화하기, 1661-2642"><Icon name="call" size={18} />1661-2642</a></div>}
        {!thumb && step === 'note' && <p className="wc-muted">휴대폰으로 잰 소리는 정식 측정이 아니라서 적지 않아요. 무서운 일이 있으면 직접 가지 말고 112에 알리세요.</p>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 주민 투표 ── */

/** 찬성하면 무엇이 바뀌고 얼마를 내는지 먼저 쓴다. 끝나기 전에는 낸 비율만 보인다. */
export function ResidentVote({ thumb = false, homes = 480, sent = 212 }: P & { homes?: number; sent?: number } = {}) {
  const [pick, setPick] = useState('');
  const demo = useDemoState((s) => { send.reset(); setPick(s === 'voted' ? 'yes' : ''); setBad(false); });
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const closed = demo.is('closed'), other = demo.is('other'), not = demo.is('not'), mine = send.done || demo.is('voted');
  const count = closed ? 351 : sent + (mine ? 1 : 0), part = Math.round((count / homes) * 100);
  return (
    <States demo={demo} thumb={thumb} more={{ voted: '냈음', other: '같은 집이 이미 냄', not: '낼 수 없음', soon: '곧 끝남', closed: '끝남' }} show={{ loading: <Loading what="안건" shape="text" title="주민 투표" />, failed: null, offline: null, error: <LoadError what="안건을" heading="주민 투표" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">주민 투표 · {closed ? '12월 28일에 끝났어요' : demo.is('soon') ? '오늘 오후 6시에 끝나요' : '12월 28일 월요일 오후 6시까지'}</p><h3 ref={title} tabIndex={-1}>{closed ? '승강기를 바꾸기로 했어요' : mine ? '우리 집 표를 냈어요' : '낡은 승강기 6대를 바꿀까요?'}</h3></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="안건은 읽을 수 있어요. 이어지면 낼 수 있어요." />}
        {demo.is('soon') && !mine && <Notice kind="info" title="4시간 남았어요" text="지금 내지 않으면 안 낸 것으로 세요." />}
        <dl className="tr-kv"><div><dt>바뀌는 것</dt><dd>2027년 3월부터 석 달, 한 대씩 멈춰요</dd></div><div><dt>우리 집이 낼 돈</dt><dd><b>달마다 4,200원, 2년 동안</b></dd></div>{!thumb && <div><dt>안 바꾸면</dt><dd>고치며 쓰고 돈은 그대로예요</dd></div>}</dl>
        {closed ? <div className="fa-form"><h4>결과</h4><ul className="dy-votes">{([['찬성', 268], ['반대', 71], ['기권', 12]] as [string, number][]).map(([n, v], i) => <li key={n} data-right={i === 0 || undefined}><span><b>{n}</b>{i === 0 && <Mark state="ok" icon="check">정해졌어요</Mark>}</span><span className="st-bar" aria-hidden="true"><i style={{ flexGrow: v }} /><i data-rest style={{ flexGrow: 351 - v, background: 'none' }} /></span><span>{v}집</span></li>)}</ul><p className="wc-muted">{homes}집 가운데 351집이 냈어요. 낸 집의 절반이 넘게 찬성하면 정해져요.</p></div>
          : <div><div className="st-bar" role="img" aria-label={`${homes}집 가운데 ${count}집이 냈어요, ${part}퍼센트`}><i style={{ flexGrow: count }} /><i data-rest style={{ flexGrow: homes - count, background: 'none' }} /></div><p className="lv-under">{homes}집 가운데 {count}집이 냈어요. {count * 2 > homes ? '절반이 넘었어요' : `${Math.floor(homes / 2) + 1 - count}집이 더 내야 정할 수 있어요`}</p><p className="wc-muted">어느 쪽이 많은지는 끝난 뒤에 보여요.</p></div>}
        {!thumb && !closed && (other ? <Notice kind="info" title="바다 님이 우리 집 표를 냈어요" text="집마다 한 표예요. 바꾸려면 바다 님이 다시 골라야 해요." /> : not ? <Notice kind="info" lock title="이 투표는 집주인이 낼 수 있어요" text="세 들어 사는 분은 안건을 읽고 의견을 남길 수 있어요." action="의견 남기기" onAction={demo.back} />
          : mine ? <><p>{josa(pick === 'no' ? '반대' : pick === 'skip' ? '기권' : '찬성', '으로/로')} 냈어요. 끝나기 전까지 한 번 바꿀 수 있어요.</p><button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); demo.back(); setTimeout(() => area.current?.querySelector('input')?.focus()); }}>다시 고르기</button></>
            : <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>우리 집의 표</legend><div className="sv-picks">{([['yes', '찬성', '승강기를 바꿔요'], ['no', '반대', '지금처럼 고쳐 써요'], ['skip', '기권', '많은 쪽을 따라요']]).map(([v, t, n]) => <Pick key={v} name={`${id}v`} on={pick === v} onPick={() => { setPick(v); setBad(false); }} title={t} note={n} />)}</div>{bad && <small id={`${id}e`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>{send.failed && <Notice title="내지 못했어요" text="고른 것은 그대로 있어요. 표는 아직 세지 않았어요." />}<button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!pick) { setBad(true); area.current?.querySelector('input')?.focus(); } else send.go(); }}>{send.busy ? '내는 중' : send.failed ? '다시 내기' : '표 내기'}</button></>)}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 집 방문 점검 ── */

const SLOTS: [string, boolean][] = [['12월 28일 월요일 오전 10시~12시', false], ['12월 28일 월요일 오후 6시~8시', true], ['12월 30일 수요일 오후 2시~4시', false], ['1월 2일 토요일 오전 10시~12시', false]];

/** 누가 와서 무엇을 얼마나 하는지 먼저 쓴다. 집에 없으면 다시 고를 수 있다. */
export function HouseholdCheck({ thumb = false }: P = {}) {
  const [time, setTime] = useState('');
  const [state, setState] = useState<'pick' | 'set' | 'no'>(thumb ? 'set' : 'pick');
  const demo = useDemoState((s) => { const on = ['set', 'coming', 'done', 'fix'].includes(s); setState(on ? 'set' : 'pick'); setTime(on ? SLOTS[0][0] : ''); setBad(false); send.reset(); });
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const area = useRef<HTMLFieldSetElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const at = time || SLOTS[0][0], coming = demo.is('coming'), done = demo.is('done'), fix = demo.is('fix'), missed = demo.is('missed');
  const head = state === 'no' ? '이번에는 받지 않기로 했어요' : fix ? '고칠 것이 하나 있어요' : done ? '점검이 끝났어요' : state === 'pick' ? (missed ? '오늘 만나지 못했어요' : '가스 점검, 언제가 좋으세요?') : coming ? '점검하는 분이 오고 있어요' : '점검 때가 정해졌어요';
  return (
    <States demo={demo} thumb={thumb} more={{ set: '때가 정해짐', coming: '오는 중', missed: '못 만남', done: '끝남', fix: '고칠 것이 있음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{head}</h3><p className="wc-muted">{missed && state === 'pick' ? '괜찮아요. 다른 때를 고르면 다시 가요' : '한 해에 한 번, 집마다 받아야 하는 점검이에요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="정한 때는 볼 수 있어요. 바꾸려면 이어져야 해요." />}
        {fix ? <div className="ai-box"><h4>가스레인지 호스가 오래됐어요</h4><p>집에서 고칠 것이에요. 바꾸기 전까지 가스 밸브를 잠가 두세요.</p><button className="wc-btn is-filled" onClick={() => setSay('고치는 곳 목록을 열어요. (예시)')}>고치는 곳 찾기</button></div>
          : <dl className="tr-kv">{state === 'set' && <div><dt>{done ? '받은 때' : '때'}</dt><dd><b>{at}</b></dd></div>}<div><dt>오는 분</dt><dd>별빛도시가스, 한 분</dd></div><div><dt>걸리는 때</dt><dd>10분쯤</dd></div>{!thumb && <><div><dt>하는 일</dt><dd>부엌과 보일러에서 가스가 새는지 봐요</dd></div>{!done && <div><dt>미리 할 일</dt><dd>싱크대 아래를 비워 주세요</dd></div>}</>}</dl>}
        {!thumb && state === 'pick' && <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>집에 있는 때</legend><div className="sv-picks">{SLOTS.map(([t, full]) => <Pick key={t} name={`${id}t`} on={time === t} off={full} onPick={() => { setTime(t); setBad(false); }} title={t} note={full ? '다른 집이 다 골랐어요' : undefined} />)}</div>{bad && <small id={`${id}e`} className="cr-warn">때를 골라 주세요</small>}</fieldset>{send.failed && <Notice title="정하지 못했어요" text="고른 때는 그대로 있어요." />}<div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!time) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(() => { setState('set'); send.reset(); }); }}>{send.busy ? '정하는 중' : '이때로 정하기'}</button><button className="wc-btn is-text" onClick={() => { setState('no'); see(title); }}>맞는 때가 없어요</button></div></>}
        {!thumb && state === 'set' && !done && !fix && <><p className="lv-line"><Icon name="badge" size={20} />{coming ? '확인 번호 27을 말하는 분에게만 문을 열어 주세요' : '오기 전에 확인 번호를 보내 드려요. 번호를 말하는 분에게만 문을 열어 주세요'}</p>{!coming && <button className="wc-btn is-outline tw-start" disabled={demo.is('offline')} onClick={() => { setState('pick'); see(title); }}>때 바꾸기</button>}</>}
        {!thumb && done && <p>고칠 것이 없었어요. 다음 점검은 2027년 12월쯤이에요.</p>}
        {!thumb && state === 'no' && <><p>꼭 받아야 하는 점검이라 관리실이 다른 날을 알아보고 전화해요. 집에 들어오는 일은 늘 먼저 물어봐요.</p><button className="wc-btn is-outline tw-start" onClick={() => { setState('pick'); see(title); }}>다시 고르기</button></>}
        <Say thumb={thumb}>{send.busy ? '정하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 버리는 법 ── */

export type Waste = { id: string; name: string; words: string; where: string; how: string[]; not: string; day: string };
const WASTE: Waste[] = [
  { id: 'pet', name: '투명 페트병', words: '페트병 물병 음료수병 생수병 병', where: '투명 페트병 칸', how: ['안을 비워요. 단 음료는 물로 헹궈요', '라벨을 떼요', '눌러서 뚜껑을 닫아요'], not: '색이 있는 페트병은 플라스틱 칸이에요', day: '화요일, 금요일' },
  { id: 'glass', name: '유리병', words: '유리병 소주병 맥주병 병', where: '유리병 칸', how: ['안을 비우고 헹궈요', '보증금이 있는 병은 가게에 돌려줘요'], not: '깨진 유리와 사기그릇은 재활용이 아니에요', day: '화요일, 금요일' },
  { id: 'milk', name: '우유팩', words: '우유팩 종이팩 두유팩', where: '종이팩 상자', how: ['비우고 헹궈서 말려요', '빨대와 비닐을 떼요', '종이와 섞지 말고 따로 모아요'], not: '종이 칸에 넣으면 다시 쓰기 어려워요', day: '언제나' },
  { id: 'foam', name: '스티로폼', words: '스티로폼 택배상자 아이스박스', where: '스티로폼 칸', how: ['비우고 헹궈요', '테이프와 스티커를 떼요'], not: '음식이 묻거나 다른 것과 붙어 있으면 쓰레기봉투에 넣어요', day: '금요일' },
  { id: 'receipt', name: '영수증', words: '영수증 감열지', where: '쓰레기봉투', how: ['찢어서 쓰레기봉투에 넣어요'], not: '종이처럼 보여도 재활용이 아니에요', day: '일요일, 수요일' },
  { id: 'cell', name: '건전지', words: '건전지 배터리 전지', where: '전지 수거함', how: ['기기에서 빼요', '끝이 드러나 있으면 테이프로 감아요'], not: '쓰레기봉투에 넣으면 불이 날 수 있어요', day: '언제나' },
];

/** 물건 이름으로 찾고, 모르면 지어내지 않는다. 안 되는 까닭과 어느 동네 규칙인지 함께 쓴다. */
export function WasteGuide({ thumb = false, items = WASTE }: P & { items?: Waste[] } = {}) {
  const [word, setWord] = useState(thumb ? '페트병' : '');
  const demo = useDemoState((s) => { setWord(s === 'found' ? '우유팩' : s === 'several' ? '병' : s === 'none' ? '고양이 모래' : ''); setPick(''); setSay(''); });
  const [pick, setPick] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const card = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const key = word.trim().replace(/\s/g, '');
  const hits = key ? items.filter((w) => w.words.split(' ').some((x) => x.includes(key) || key.includes(x) && x.length > 1) || w.name.replace(/\s/g, '').includes(key)) : [];
  const one = hits.length === 1 ? hits[0] : hits.find((h) => h.id === pick);
  return (
    <States demo={demo} thumb={thumb} more={{ found: '찾음', several: '여럿 나옴', none: '못 찾음' }} show={{ loading: <Loading what="버리는 법" shape="text" title="어떻게 버릴까요?" />, offline: null }}>
      <div className="wc ai">
        <AiHead title="어떻게 버릴까요?" sub="별빛동 규칙이에요. 동네마다 달라요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="12월 20일에 받아 둔 규칙이에요." />}
        <div className="ai-field"><label htmlFor={`${id}q`}>버릴 물건</label><input ref={box} id={`${id}q`} className="wc-input" type="search" value={word} placeholder="예: 우유팩" readOnly={thumb} onChange={(e) => { setWord(e.target.value); setPick(''); }} /></div>
        {key && hits.length > 1 && !one && <div role="group" aria-label="어느 것인가요?"><p><b>어느 것인가요?</b></p><div className="ai-ways">{hits.map((h) => <button key={h.id} className="ai-chip" onClick={() => { setPick(h.id); see(card); }}>{h.name}</button>)}</div></div>}
        {one && <div className="ai-box"><h4 ref={card} tabIndex={-1}>{one.name}: <span className="lv-where">{one.where}</span></h4><ol className="lv-ol">{one.how.slice(0, thumb ? 2 : undefined).map((h) => <li key={h}>{h}</li>)}</ol><p className="lv-line"><Icon name="block" size={20} />{one.not}</p>{!thumb && <p className="lv-line"><Icon name="calendar_today" size={20} />{one.day === '언제나' ? '아무 날이나 버려도 돼요' : `${one.day} 저녁 6시부터 버려요`}</p>}</div>}
        {key && !hits.length && <div className="ai-box"><h4>{josa(`“${word.trim()}”`, '은/는')} 아직 몰라요</h4><p>비슷한 답을 짐작해서 보이지 않아요. 구청에 물어보면 알려 줘요.</p><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => setSay('구청 청소과에 묻는 글을 열어요. (예시)')}>구청에 묻기</button></div>}
        {!thumb && !key && <div><h4>오늘은 금요일</h4><ul className="ai-list">{items.filter((w) => w.day.includes('금요일')).map((w) => <li key={w.id}><button className="wc-btn is-text lv-row" onClick={() => { setWord(w.name); see(card); }}><span className="ai-grow">{w.name}</span><Icon name="chevron_right" size={20} /></button></li>)}</ul><p className="wc-muted lv-under">저녁 6시부터 밤 12시까지 버릴 수 있어요. 가구처럼 큰 물건은 미리 신청해야 해요.</p><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => setSay('큰 물건 신청 화면을 열어요. (예시)')}>큰 물건 신청하기</button></div>}
        <Say thumb={thumb}>{say || (key ? (one ? `${one.name}, ${one.where}` : `${hits.length}개를 찾았어요`) : '')}</Say>
      </div>
    </States>
  );
}

/* ── 검침 적기 ── */

/** 지난번 숫자를 옆에 두고, 작으면 막고 갑자기 많으면 묻는다. 보낸 뒤에도 마감까지 고칠 수 있다. */
export function MeterReading({ thumb = false, last = 1284, usual = 14 }: P & { last?: number; usual?: number } = {}) {
  const [now, setNow] = useState(thumb ? '1297' : '');
  const demo = useDemoState((s) => { setNow(s === 'less' ? '1204' : s === 'much' ? '1346' : s === 'sent' ? '1297' : ''); setBad(''); setSure(false); setPhoto(false); send.reset(); });
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const [photo, setPhoto] = useState(false);
  const box = useRef<HTMLInputElement>(null);
  const check = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const n = Number(now), used = n - last, less = !!now && now.length >= String(last).length && used < 0, much = !!now && used > usual * 2.5;
  const sent = send.done || demo.is('sent'), late = demo.is('late');
  const go = () => { const why = !now ? '검은 숫자를 써 주세요' : used < 0 ? `지난번 ${last.toLocaleString()}보다 작아요. 검은 숫자만 읽었는지 봐 주세요` : ''; setBad(why); if (why) { box.current?.focus(); return; } if (much && !sure) { setBad('much'); check.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ less: '지난번보다 작음', much: '갑자기 많음', sent: '보냄', late: '마감이 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? `수도 ${used}㎥로 보냈어요` : '수도 계량기 숫자를 적어 주세요'}</h3><p className="wc-muted">{sent ? '12월 31일까지 고칠 수 있어요' : late ? '12월 31일이 지났어요' : '12월 31일 목요일까지, 현관 옆 문 안에 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 숫자는 기기에 남아요. 이어지면 보내 주세요." />}
        {late ? <><Notice kind="info" title="이번 달은 지난 석 달만큼으로 셈해요" text={`${usual}㎥로 내고, 다음 달에 진짜 쓴 만큼으로 맞춰요. 더 내거나 덜 내는 돈은 없어요.`} /></> : sent ? <><dl className="tr-kv"><div><dt>이번</dt><dd><b>{n.toLocaleString()}</b></dd></div><div><dt>지난번</dt><dd>{last.toLocaleString()}</dd></div></dl><button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); if (demo.is('sent')) demo.back(); setNow(String(n)); setTimeout(() => box.current?.focus()); }}>고치기</button></> : <>
          <figure className="lv-meter"><svg viewBox="0 0 240 84" role="img" aria-label="계량기 그림. 검은 네모 넷은 읽고 빨간 네모 둘은 읽지 않아요">{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={8 + i * 38} y="10" width="34" height="44" rx="4" data-red={i > 3 || undefined} /><text x={25 + i * 38} y="40" textAnchor="middle" data-red={i > 3 || undefined}>{'129736'[i]}</text></g>)}<path d="M8 62H156" /><text x="82" y="78" textAnchor="middle" data-note>여기만 읽어요</text></svg></figure>
          <div className="ai-field"><label htmlFor={`${id}n`}>검은 숫자</label><span className="tw-unit"><input ref={box} id={`${id}n`} className="wc-input lv-digits" inputMode="numeric" value={now} maxLength={6} readOnly={thumb} aria-invalid={(!!bad && bad !== 'much') || less || undefined} aria-describedby={`${id}e`} onChange={(e) => { setNow(e.target.value.replace(/\D/g, '')); setBad(''); setSure(false); }} /> <span>지난번 {last.toLocaleString()}</span></span><small id={`${id}e`} aria-live="polite" className={(bad && bad !== 'much') || less ? 'cr-warn' : ''}>{bad && bad !== 'much' ? bad : less ? `지난번 ${last.toLocaleString()}보다 작아요` : now && used >= 0 ? `이번에 ${used}㎥ 썼어요. 보통 ${usual}㎥쯤이에요` : '㎥는 물의 양이에요. 1㎥는 1,000리터예요'}</small></div>
          {!thumb && <>{much && <div className="ai-box"><h4>보통보다 많이 나왔어요</h4><p>숫자가 맞는지 다시 봐 주세요. 맞다면 물이 샐 수도 있어요. 수도를 다 잠갔는데 바늘이 돌면 관리실에 알리세요.</p><label className="tr-switch"><input ref={check} type="checkbox" checked={sure} aria-describedby={bad === 'much' ? `${id}m` : undefined} onChange={(e) => { setSure(e.target.checked); setBad(''); }} /><span>다시 봤는데 맞아요</span></label>{bad === 'much' && <small id={`${id}m`} className="cr-warn">맞으면 표시해 주세요. 그대로 받아요</small>}</div>}
            <button className="wc-btn is-outline tw-start" aria-pressed={photo} onClick={() => setPhoto(!photo)}><Icon name={photo ? 'check' : 'photo_camera'} size={18} />{photo ? '사진 1장 넣었어요' : '사진 넣기 (안 넣어도 돼요)'}</button>
            {send.failed && <Notice title="보내지 못했어요" text="적은 숫자는 그대로 있어요." />}
            <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '보내기'}</button></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

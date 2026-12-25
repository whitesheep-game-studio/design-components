import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Ask } from './Actions';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Notice, States, useDemoState } from './States';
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
 * WSDS 1.24.0 택시·공유 이동 8종.
 * 사람, 차, 값은 지어낸 예시다. 차를 부르거나 위치를 읽거나 신고하지 않는다. 할증의 때와 비율은 앱이 지역 규칙으로 넘긴다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const mmss = (s: number) => `${Math.floor(s / 60)}분${s % 60 ? ` ${s % 60}초` : ''}`;

/* ── 차 부르기 ── */

export type RideKind = { id: string; name: string; seats: number; mins: number; fare: number; fixed?: boolean; note?: string };
const RIDES: RideKind[] = [{ id: 'basic', name: '일반 택시', seats: 4, mins: 4, fare: 14200 }, { id: 'fixed', name: '정해진 값 택시', seats: 4, mins: 7, fare: 16500, fixed: true }, { id: 'big', name: '큰 택시', seats: 6, mins: 11, fare: 23800, note: '휠체어도 실어요' }];

/** 어림인지 정해진 값인지, 오른 까닭과 그만둘 때 드는 돈을 부르기 전에 쓴다. */
export function RideRequest({ thumb = false, rides = RIDES }: P & { rides?: RideKind[] } = {}) {
  const [to, setTo] = useState('한빛병원 정문');
  const demo = useDemoState((s) => { setTo(s === 'noplace' ? '' : '한빛병원 정문'); setBad(s === 'noplace'); setStep(s === 'calling' ? 'calling' : s === 'matched' ? 'matched' : 'pick'); send.reset(); setSay(''); });
  const [pick, setPick] = useState('basic');
  const [needs, setNeeds] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'pick' | 'calling' | 'matched'>('pick');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const later = useLater();
  const live = useRef(false);
  const send = useSend(demo, title);
  const id = useId();
  const up = demo.is('surge') ? 1.2 : 1;
  const wheel = needs.includes('휠체어');
  const list = rides.map((r) => ({ ...r, fare: Math.round((r.fare * (r.fixed ? 1 : up)) / 100) * 100 }));
  const now = list.find((r) => r.id === pick)!;
  const call = () => { if (!to.trim()) { setBad(true); box.current?.focus(); return; } send.go(() => { send.reset(); setStep('calling'); live.current = true; later(2600, () => { if (!live.current) return; live.current = false; setStep('matched'); see(title); }); }); };
  const stop = () => { live.current = false; setStep('pick'); setSay('부르기를 그만뒀어요. 돈은 들지 않아요.'); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ noplace: '가는 곳이 빔', surge: '값이 오름', nocar: '차가 없음', calling: '부르는 중', matched: '잡힘' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'calling' ? '가까운 차를 찾고 있어요' : step === 'matched' ? '차가 잡혔어요' : '어디로 갈까요?'}</h3><p className="wc-muted">{step === 'calling' ? '보통 1분 안에 잡혀요' : step === 'matched' ? `${now.mins}분 뒤에 와요 · 별빛역 3번 출구 앞` : '별빛역 3번 출구 앞에서 타요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어져야 차를 부를 수 있어요. 급하면 길에서 빈 차를 잡으세요." />}
        {step === 'pick' ? <>
          <div className="ai-field"><label htmlFor={`${id}t`}>가는 곳</label><input ref={box} id={`${id}t`} className="wc-input" value={to} readOnly={thumb} aria-invalid={bad || undefined} aria-describedby={bad ? `${id}e` : undefined} onChange={(e) => { setTo(e.target.value); setBad(false); }} />{bad && <small id={`${id}e`} className="cr-warn">가는 곳을 써 주세요</small>}</div>
          {demo.is('surge') && <Notice kind="info" title="밤이라 20% 더 들어요" text="밤 10시부터 11시까지예요. 11시부터는 40%라서 지금이 더 싸요." />}
          {demo.is('nocar') ? <div className="ai-box"><h4>가까이에 빈 차가 없어요</h4><p>10분쯤 뒤에 다시 부르거나 막차를 확인해 보세요. 빈 차가 생기면 알려 드릴 수 있어요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('빈 차가 생기면 알려 드려요. (예시)')}>생기면 알리기</button><button className="wc-btn is-outline" onClick={demo.back}>다시 찾기</button></div></div> : <>
            <fieldset className="fa-set"><legend>차 고르기</legend><div className="sv-picks">{list.slice(0, thumb ? 2 : undefined).map((r) => { const cant = wheel && r.id !== 'big'; return <Pick key={r.id} name={`${id}r`} on={pick === r.id} off={cant} onPick={() => setPick(r.id)} title={r.name} note={cant ? '휠체어를 실을 수 없어요' : `${r.mins}분 뒤에 와요 · ${r.seats}명까지${r.note ? ` · ${r.note}` : ''}`} end={<span className="lv-fare"><b>{r.fixed ? '' : '약 '}{won(r.fare)}</b><small>{r.fixed ? '정해진 값' : '어림한 값'}</small></span>} />; })}</div></fieldset>
            {!thumb && <><fieldset className="fa-set"><legend>필요한 것</legend><div className="ai-ways">{['휠체어', '아기 의자', '큰 짐'].map((n) => <button key={n} className="ai-chip" aria-pressed={needs.includes(n)} onClick={() => { const on = !needs.includes(n); setNeeds(on ? [...needs, n] : needs.filter((x) => x !== n)); if (n === '휠체어' && on) setPick('big'); }}>{n}</button>)}</div></fieldset>
              <p className="wc-muted">{now.fixed ? '길이 막혀도 이 값이에요.' : '어림한 값이에요. 길과 때에 따라 달라져요.'} 차가 잡히고 1분까지는 그만둬도 돈이 들지 않아요.</p>
              {send.failed && <Notice title="부르지 못했어요" text="고른 것은 그대로 있어요. 돈은 들지 않았어요." />}
              <button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={call}>{send.busy ? '부르는 중' : send.failed ? '다시 부르기' : `${now.name} 부르기`}</button></>}</>}</>
          : <><dl className="tr-kv"><div><dt>차</dt><dd>{now.name}</dd></div><div><dt>가는 곳</dt><dd>{to}</dd></div><div><dt>값</dt><dd>{now.fixed ? won(now.fare) : `약 ${won(now.fare)}`}</dd></div></dl><button className="wc-btn is-outline tw-start" onClick={stop}>{step === 'calling' ? '그만 찾기' : '그만두기 (1분까지 돈 안 듦)'}</button></>}
        <Say thumb={thumb}>{send.busy ? '부르는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 탈 곳 정하기 ── */

export type Spot = { id: string; name: string; walk: number; side: string; x: number; y: number; no?: string };
const SPOTS: Spot[] = [{ id: 'a', name: '3번 출구 앞 편의점', walk: 1, side: '지금 있는 쪽', x: 92, y: 62 }, { id: 'b', name: '큰길 건너 은행 앞', walk: 4, side: '길을 건너요', x: 214, y: 34 }, { id: 'c', name: '버스 정류장', walk: 1, side: '지금 있는 쪽', x: 150, y: 74, no: '버스가 서는 곳이라 차를 세울 수 없어요' }];

/** 눈에 띄는 것으로 자리를 쓰고, 지도와 같은 내용을 목록으로 준다. 세울 수 없는 곳은 까닭과 함께 막는다. */
export function PickupSpot({ thumb = false, spots = SPOTS }: P & { spots?: Spot[] } = {}) {
  const demo = useDemoState((s) => { setPick('a'); setSet(s === 'set'); setNote(s === 'note' ? '파란 우산을 들고 있어요' : ''); });
  const [pick, setPick] = useState('a');
  const [note, setNote] = useState('');
  const [set, setSet] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const s = spots.find((x) => x.id === pick)!, off = demo.is('nogps');
  return (
    <States demo={demo} thumb={thumb} more={{ nogps: '위치 꺼짐', note: '남길 말 있음', set: '정함' }} show={{ loading: <Loading what="탈 곳" title="어디서 탈까요?" />, offline: null, error: <LoadError what="탈 곳을" heading="어디서 탈까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{set ? `${s.name}에서 타요` : '어디서 탈까요?'}</h3><p className="wc-muted">{set ? `여기서 걸어서 ${s.walk}분, ${s.side}` : off ? '위치가 꺼져 있어 별빛역 둘레를 보여 드려요' : '지금 별빛역 3번 출구에 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 자리예요. 이어지면 기사에게 알려요." />}
        <figure className="lv-map" aria-hidden="true"><svg viewBox="0 0 300 100"><path data-road d="M0 50H300M180 0V100" />{!off && <circle data-me cx="78" cy="78" r="6" />}{spots.map((x, i) => <g key={x.id} data-on={x.id === pick || undefined} data-no={!!x.no || undefined}><circle cx={x.x} cy={x.y} r="12" /><text x={x.x} y={x.y + 4.5} textAnchor="middle">{x.no ? '×' : i + 1}</text></g>)}</svg></figure>
        {set ? <><dl className="tr-kv"><div><dt>기사에게 남긴 말</dt><dd>{note || '없음'}</dd></div></dl><button className="wc-btn is-outline tw-start" onClick={() => { setSet(false); see(title); }}>바꾸기</button></> : <>
          <fieldset className="fa-set"><legend>탈 곳</legend><div className="sv-picks">{spots.map((x, i) => <Pick key={x.id} name={`${id}s`} on={pick === x.id} off={!!x.no} onPick={() => setPick(x.id)} title={`${x.no ? '' : `${i + 1}. `}${x.name}`} note={x.no ?? `걸어서 ${x.walk}분 · ${x.side}`} />)}</div></fieldset>
          {!thumb && <><div className="ai-field"><label htmlFor={`${id}n`}>기사에게 남길 말 (안 써도 돼요)</label><input id={`${id}n`} className="wc-input" value={note} maxLength={30} aria-describedby={`${id}h`} onChange={(e) => setNote(e.target.value)} /><small id={`${id}h`}>{note.length ? `30자 가운데 ${note.length}자` : '예: 파란 우산을 들고 있어요'}</small></div>
            {off && <p className="lv-line"><Icon name="location_off" size={20} />위치를 켜지 않아도 목록에서 고를 수 있어요</p>}
            <button className="wc-btn is-filled tw-start" onClick={() => { setSet(true); see(title); }}>{s.name}에서 타기</button></>}</>}
      </div>
    </States>
  );
}

/* ── 오는 차 보기 ── */

/** 차 번호를 가장 크게 쓰고 타기 전에 맞춰 보게 한다. 기다리는 돈이 언제부터인지 먼저 알린다. */
export function DriverArrival({ thumb = false, plate = '34나 7710' }: P & { plate?: string } = {}) {
  const demo = useDemoState((s) => { setOff(s === 'canceled'); setSay(''); });
  const [off, setOff] = useState(false);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const here = demo.is('here', 'fee'), gone = demo.is('dropped'), late = demo.is('slow');
  const head = off ? '차를 그만 불렀어요' : gone ? '기사님이 올 수 없게 됐어요' : here ? '차가 왔어요' : demo.is('near') ? '1분 뒤에 와요' : late ? '9분 뒤에 와요' : '4분 뒤에 와요';
  return (
    <States demo={demo} thumb={thumb} more={{ near: '거의 다 옴', slow: '늦어짐', here: '도착', fee: '기다리는 돈', dropped: '기사가 그만둠', canceled: '그만둠' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1} className="lv-head">{head}</h3><p className="wc-muted">{off || gone ? '돈은 들지 않았어요' : '별빛역 3번 출구 앞 편의점'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="1분 전 소식이에요. 차 번호를 보고 기다려 주세요." />}
        {off || gone ? <button className="wc-btn is-filled tw-start" onClick={() => { setOff(false); demo.back(); see(title); }}>{gone ? '다른 차 부르기' : '다시 부르기'}</button> : <>
          <div className="lv-plate"><b aria-label={`차 번호 ${plate.replace(/\s/g, '').split('').join(' ')}`}>{plate}</b><span>흰색 별빛 자동차 · 윤바다 기사님</span></div>
          {late && <p className="lv-line"><Icon name="schedule" size={20} />길이 막혀 5분 늦어요. 지금 그만둬도 돈이 들지 않아요</p>}
          {demo.is('here') && <p className="lv-line"><Icon name="timer" size={20} />오후 7시 25분까지 기다려요. 그 뒤로는 1분에 200원이 들어요</p>}
          {demo.is('fee') && <Notice title="기다리는 돈이 들고 있어요" text="오후 7시 25분부터 1분에 200원이에요. 지금까지 400원이에요." />}
          {!thumb && <><p>타기 전에 번호를 맞춰 보세요. 기사님이 <b>확인 번호 58</b>을 말하면 맞는 차예요.</p>
            <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => setSay('안심 번호로 전화를 걸어요. 내 번호는 보이지 않아요. (예시)')}><Icon name="call" size={18} />기사님께 전화</button><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => setSay('“2분 뒤에 나가요”를 보냈어요. (예시)')}>“2분 뒤에 나가요” 보내기</button><button className="wc-btn is-text" onClick={() => setAsk(true)}>그만 부르기</button></div></>}</>}
        {ask && <Ask title="차를 그만 부를까요?" yes="그만 부르기" no="기다리기" danger onNo={() => setAsk(false)} onYes={() => { setAsk(false); setOff(true); see(title); }}><p>{here ? '차가 이미 와서 3,000원이 들어요.' : '지금은 돈이 들지 않아요.'}</p></Ask>}
        <Say thumb={thumb}>{say || (here ? `차가 왔어요. 번호는 ${plate}이에요.` : demo.is('near') ? '1분 뒤에 와요.' : '')}</Say>
      </div>
    </States>
  );
}

/* ── 타는 중 알리기 ── */

const FRIENDS = ['바다', '하늘', '엄마'];

/** 누구에게 무엇이 언제까지 보이는지 먼저 쓴다. 내리면 끝난다. 길이 달라져도 묻기만 한다. */
export function TripShare({ thumb = false }: P = {}) {
  const [who, setWho] = useState<string[]>(thumb ? ['바다'] : []);
  const [state, setState] = useState<'pick' | 'on' | 'off'>(thumb ? 'on' : 'pick');
  const demo = useDemoState((s) => { const on = ['on', 'detour', 'offline'].includes(s); setState(on ? 'on' : s === 'arrived' ? 'off' : 'pick'); setWho(on || s === 'arrived' ? ['바다'] : []); setBad(false); setHelp(false); setSay(''); setOk(false); send.reset(); });
  const [bad, setBad] = useState(false);
  const [help, setHelp] = useState(false);
  const [ok, setOk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const aid = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const names = who.join(', '), end = demo.is('arrived');
  return (
    <States demo={demo} thumb={thumb} more={{ on: '나누는 중', detour: '길이 달라짐', arrived: '내림' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{state === 'on' ? `${names} 님이 보고 있어요` : state === 'off' ? '이제 아무도 볼 수 없어요' : '가는 길을 누구에게 보일까요?'}</h3><p className="wc-muted">{state === 'on' ? '내리면 저절로 끝나요. 오후 7시 48분쯤이에요' : state === 'off' ? (end ? '내려서 저절로 끝났어요' : '내가 멈췄어요') : '내릴 때까지만 보여요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text={`${names} 님에게는 2분 전 자리가 보여요. 이어지면 다시 보내요.`} />}
        {state === 'on' && demo.is('detour') && !ok && <div className="ai-box" role="status"><h4>다른 길로 가고 있어요</h4><p>길이 막혀 돌아갈 수도 있어요. 괜찮으세요?</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setOk(true); setSay('괜찮다고 했어요.'); see(title); }}>괜찮아요</button><button className="wc-btn is-outline" onClick={() => { setHelp(true); see(aid); }}>도움이 필요해요</button></div></div>}
        {state === 'on' && <dl className="tr-kv"><div><dt>보이는 것</dt><dd>지금 있는 곳, 차 번호, 도착할 때</dd></div>{!thumb && <div><dt>안 보이는 것</dt><dd>낸 값, 전에 다닌 곳</dd></div>}</dl>}
        {state === 'pick' && <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>받을 사람</legend>{FRIENDS.map((f) => <label key={f} className="tr-switch"><input type="checkbox" checked={who.includes(f)} onChange={(e) => { setWho(e.target.checked ? [...who, f] : who.filter((x) => x !== f)); setBad(false); }} /><span>{f}</span></label>)}{bad && <small id={`${id}e`} className="cr-warn">한 사람 넘게 골라 주세요</small>}</fieldset>
          <p className="wc-muted">지금 있는 곳, 차 번호, 도착할 때가 보여요. 낸 값과 전에 다닌 곳은 보이지 않아요.</p>
          {send.failed && <Notice title="보내지 못했어요" text="아직 아무도 볼 수 없어요. 다시 보내 주세요." />}
          <button className="wc-btn is-filled tw-start" aria-disabled={send.busy || undefined} onClick={() => { if (!who.length) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(() => { setState('on'); send.reset(); }); }}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '나누기 시작'}</button></>}
        {!thumb && state === 'on' && <button className="wc-btn is-outline tw-start" onClick={() => { setState('off'); see(title); }}>그만 나누기</button>}
        {!thumb && state === 'off' && !end && <button className="wc-btn is-outline tw-start" onClick={() => { setState('pick'); see(title); }}>다시 나누기</button>}
        {!thumb && help && <div className="ai-box"><h4 ref={aid} tabIndex={-1}>지금 할 수 있는 일</h4><p>이 화면은 대신 신고하지 않아요. 말하기 어려우면 112에 문자를 보낼 수 있어요.</p><div className="wc-row"><a className="wc-btn is-danger" href="tel:112">112에 전화</a><a className="wc-btn is-outline" href="sms:112">112에 문자</a><button className="wc-btn is-text" onClick={() => { setHelp(false); see(title); }}>닫기</button></div></div>}
        {!thumb && !help && !end && <button className="wc-btn is-outline tw-start lv-help" onClick={() => { setHelp(true); see(aid); }}><Icon name="sos" size={20} />도움 부르기</button>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 탄 값 보기 ── */

const FARE = { base: 4800, dist: 7600, time: 2100, rate: 20, toll: 2500 };

/** 어림과 다른 까닭을 맨 위에 쓰고 할증은 때와 비율을 쓴다. 나눌 때 남는 돈은 누가 내는지 쓴다. */
export function FareBreakdown({ thumb = false, fare = FARE, guess = 14200 }: P & { fare?: typeof FARE; guess?: number } = {}) {
  const demo = useDemoState((s) => { setPeople(s === 'split' ? 3 : 1); setOpen(false); setItem(''); send.reset(); });
  const [people, setPeople] = useState(1);
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const night = demo.is('night');
  const run = fare.base + fare.dist + fare.time, plus = night ? Math.round((run * fare.rate) / 1000) * 10 : 0, sum = run + plus + fare.toll;
  const each = Math.floor(sum / people / 10) * 10, mine = sum - each * (people - 1);
  const rows: [string, string, number][] = [['기본 값', '1.6km까지', fare.base], ['달린 거리', '10.0km', fare.dist], ['막힌 시간', mmss(630), fare.time], ...(night ? [['밤 할증', `밤 10시부터 11시까지 ${fare.rate}%`, plus] as [string, string, number]] : []), ['통행료', '별빛터널', fare.toll]];
  const back = demo.is('refund');
  return (
    <States demo={demo} thumb={thumb} more={{ night: '밤 할증', split: '나눠 내기', asked: '물어봄', refund: '돌려받음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">12월 25일 금요일, 별빛역에서 한빛병원까지</p><h3 ref={title} tabIndex={-1} className="ci-left">{won(back ? sum - fare.toll : sum)}</h3>{back ? <Mark state="ok" icon="check">{`통행료 ${won(fare.toll)}을 돌려받았어요`}</Mark> : <p className="tr-big">어림보다 {won(sum - guess)} 더 나왔어요. {night ? '밤 할증과 통행료가 들었어요' : '통행료가 들었어요'}</p>}</div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 영수증이에요." />}
        <table className="lv-bill"><caption className="wc-visually-hidden">값이 나온 까닭</caption><thead className="wc-visually-hidden"><tr><th scope="col">항목</th><th scope="col">값</th></tr></thead><tbody>{rows.slice(0, thumb ? 3 : undefined).map(([n, d, v]) => <tr key={n}><th scope="row">{n}<small>{d}</small></th><td>{back && n === '통행료' ? <><s>{won(v)}</s> 0원</> : won(v)}</td></tr>)}</tbody>{!thumb && <tfoot><tr><th scope="row">합계</th><td><b>{won(back ? sum - fare.toll : sum)}</b></td></tr></tfoot>}</table>
        {!thumb && !back && <><div className="wc-row"><span className="ai-grow"><b>나눠 내기</b></span><span className="op-count" role="group" aria-label="몇 명이 나눌까요?"><button aria-label="한 명 줄이기" disabled={people < 2} onClick={() => setPeople(people - 1)}><Icon name="remove" size={20} /></button><span className="dy-people">{people}명</span><button aria-label="한 명 늘리기" disabled={people > 5} onClick={() => setPeople(people + 1)}><Icon name="add" size={20} /></button></span></div>
          <p role="status">{people === 1 ? '혼자 내요' : mine === each ? `한 사람에 ${won(each)}이에요` : `다른 ${people - 1}명은 ${won(each)}, 나는 ${won(mine)}이에요. 남는 ${won(mine - each)}은 내가 내요`}</p>
          {send.done || demo.is('asked') ? <Notice kind="info" title={`${josa(item || '통행료', '을/를')} 물어봤어요`} text="사흘 안에 답해요. 돌려받을 돈은 정해진 뒤에 알려 드려요." /> : !open ? <button className="wc-btn is-outline tw-start" disabled={demo.is('offline')} onClick={() => { setOpen(true); setTimeout(() => area.current?.querySelector('input')?.focus()); }}>값이 이상해요</button>
            : <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>어느 것이 이상한가요?</legend><div className="sv-picks">{rows.map(([n, d]) => <Pick key={n} name={`${id}i`} on={item === n} onPick={() => { setItem(n); setBad(false); }} title={n} note={d} />)}</div>{bad && <small id={`${id}e`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>{send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<div className="wc-row"><button className="wc-btn is-filled" aria-disabled={send.busy || undefined} onClick={() => { if (!item) { setBad(true); area.current?.querySelector('input')?.focus(); } else send.go(() => setOpen(false)); }}>{send.busy ? '보내는 중' : '물어보기'}</button><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 공유 자전거 빌리기 ── */

const LOOK = ['브레이크가 잡혀요', '바퀴에 바람이 있어요', '안장이 흔들리지 않아요'];

/** 열기 전에 살피게 하고 값이 언제부터인지 쓴다. 돈이 안 들었다는 말은 확인된 뒤에만 한다. */
export function BikeUnlock({ thumb = false }: P = {}) {
  const [no, setNo] = useState('20417');
  const [ok, setOk] = useState<string[]>(thumb ? LOOK.slice(0, 1) : []);
  const [state, setState] = useState<'ready' | 'open' | 'jam' | 'checked' | 'broken'>('ready');
  const demo = useDemoState((s) => { setState(s === 'open' ? 'open' : s === 'jam' ? 'jam' : s === 'broken' ? 'broken' : 'ready'); setOk([]); setBad(''); setNo('20417'); send.reset(); });
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const later = useLater();
  const send = useSend(demo, title);
  const id = useId();
  const low = demo.is('low'), young = demo.is('young'), nopass = demo.is('nopass');
  const go = () => { const why = no.length !== 5 ? 'no' : ok.length < LOOK.length ? 'look' : ''; setBad(why); if (why === 'no') { box.current?.focus(); return; } if (why) { area.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus(); return; } send.go(() => { setState('open'); send.reset(); }); };
  const head = { ready: '전기자전거 빌리기', open: '잠금이 풀렸어요', jam: '잠금이 풀리지 않았어요', checked: '돈이 들지 않은 것을 확인했어요', broken: '고장을 알렸어요' }[state];
  return (
    <States demo={demo} thumb={thumb} more={{ low: '전기가 적음', young: '나이가 안 됨', nopass: '이용권 없음', open: '열림', jam: '안 열림', broken: '고장 알림' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{head}</h3><p className="wc-muted">{state === 'open' ? '지금부터 값이 들어요. 오후 3시 10분에 시작했어요' : state === 'jam' ? '값이 들었는지 확인하고 있어요' : state === 'broken' ? '이 자전거는 고칠 때까지 빌릴 수 없어요' : state === 'checked' ? '다른 자전거를 골라 주세요' : `${no || '번호 없음'} · 전기 ${low ? 9 : 72}% · ${low ? '3km쯤' : '25km쯤'} 가요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어져야 잠금을 풀 수 있어요." />}
        {state === 'open' ? <><p className="lv-line"><Icon name="sports_motorsports" size={20} />안전모를 쓰세요. 걷는 길에서는 내려서 끌고 가세요</p><button className="wc-btn is-outline tw-start" onClick={() => setState('ready')}>처음으로</button></>
          : state === 'jam' ? <><p>자물쇠를 한 번 눌렀다 놓고 다시 해 보세요. 그래도 안 되면 옆 자전거를 고르세요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setState('ready'); see(title); }}>다시 열기</button><button className="wc-btn is-outline" onClick={() => { setSay('확인하는 중이에요.'); later(900, () => { setState('checked'); setSay(''); see(title); }); }}>값이 들었는지 보기</button></div></>
            : state === 'broken' || state === 'checked' ? <><p>{state === 'broken' ? '알려 줘서 고마워요. 잠금을 풀기 전이라 값이 들지 않았어요.' : '가장 가까운 자전거는 다섯 걸음 옆, 20418이에요.'}</p><button className="wc-btn is-filled tw-start" onClick={() => { setNo('20418'); setOk([]); setState('ready'); demo.back(); see(title); }}>20418 빌리기</button></>
              : <>{young && <Notice kind="info" lock title="만 13세부터 빌릴 수 있어요" text="등록한 생일로는 아직 안 돼요. 생일이 틀리면 고쳐 주세요." />}{nopass && <Notice kind="info" title="이용권이 없어요" text="1시간 1,000원부터 있어요. 사기 전에는 잠금이 풀리지 않아요." action="이용권 보기" onAction={() => setSay('이용권 목록을 열어요. (예시)')} />}{low && <p className="lv-line"><Icon name="battery_alert" size={20} />전기가 적어요. 멀리 가려면 다른 자전거가 좋아요</p>}
                <div className="ai-field"><label htmlFor={`${id}n`}>자전거 번호</label><input ref={box} id={`${id}n`} className="wc-input ci-short" inputMode="numeric" value={no} maxLength={5} readOnly={thumb} aria-invalid={bad === 'no' || undefined} aria-describedby={`${id}h`} onChange={(e) => { setNo(e.target.value.replace(/\D/g, '')); setBad(''); }} /><small id={`${id}h`} className={bad === 'no' ? 'cr-warn' : ''}>{bad === 'no' ? '숫자 다섯 자리를 써 주세요' : '손잡이 아래에 있어요'}</small></div>
                <fieldset ref={area} className="fa-set" aria-describedby={bad === 'look' ? `${id}l` : undefined}><legend>타기 전에 살펴보세요</legend>{LOOK.slice(0, thumb ? 2 : undefined).map((l) => <label key={l} className="tr-switch"><input type="checkbox" checked={ok.includes(l)} readOnly={thumb} onChange={(e) => { setOk(e.target.checked ? [...ok, l] : ok.filter((x) => x !== l)); setBad(''); }} /><span>{l}</span></label>)}{bad === 'look' && <small id={`${id}l`} className="cr-warn">세 가지를 다 봐 주세요. 이상하면 고장을 알려 주세요</small>}</fieldset>
                {!thumb && <><p className="wc-muted">잠금이 풀리면 값이 들어요. 1시간 1,000원이고 그 뒤로는 5분마다 200원이에요.</p>{send.failed && <Notice title="잠금을 풀지 못했어요" text="값이 들었는지는 아직 몰라요. 다시 해 보거나 확인해 주세요." />}<div className="wc-row"><button className="wc-btn is-filled" disabled={young || nopass || demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '푸는 중' : send.failed ? '다시 풀기' : '잠금 풀기'}</button><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setState('broken'); see(title); }}>고장 알리기</button></div></>}</>}
        <Say thumb={thumb}>{send.busy ? '잠금을 푸는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 자전거 돌려주기 ── */

const DOCKS: [string, string, string, boolean][] = [['a', '별빛도서관 앞', '걸어서 1분', false], ['b', '한빛공원 입구', '걸어서 4분', false], ['c', '별빛역 2번 출구', '걸어서 2분', true]];

/** 끝난 것이 확인되기 전에는 아직 값이 든다고 쓴다. 둘 수 없으면 가까운 자리와 걷는 때를 쓴다. */
export function BikeReturn({ thumb = false }: P = {}) {
  const [photo, setPhoto] = useState(false);
  const demo = useDemoState((s) => { setPhoto(s === 'unlocked' || s === 'offline'); setBad(false); send.reset(); });
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const shot = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const no = demo.is('cannot'), full = demo.is('full'), open = demo.is('unlocked') && !send.busy && !send.done, end = send.done || demo.is('ended'), cut = demo.is('offline');
  const [held, setHeld] = useState(false);
  return (
    <States demo={demo} thumb={thumb} more={{ cannot: '둘 수 없는 곳', full: '자리가 참', unlocked: '안 잠김', ended: '끝남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{end ? '돌려줬어요' : no ? '여기에는 둘 수 없어요' : full ? '이 자리는 꽉 찼어요' : open ? '아직 잠기지 않았어요' : '별빛도서관 앞에 두세요'}</h3>{end ? <p className="wc-muted">오후 3시 52분에 끝났어요. 이제 값이 들지 않아요</p> : <Mark state="warn" icon="schedule">아직 값이 들고 있어요</Mark>}</div>
        <dl className="tr-kv"><div><dt>탄 때</dt><dd>42분</dd></div><div><dt>{end ? '낸 값' : '지금까지'}</dt><dd><b>1,000원</b></dd></div></dl>
        {!end && <>
          {no && <p className="lv-line"><Icon name="block" size={20} />점자블록 위예요. 눈이 불편한 사람이 걸려 넘어질 수 있어요</p>}
          {open && <p className="lv-line"><Icon name="lock_open" size={20} />자물쇠를 끝까지 밀어 넣어 딸깍 소리를 들어 주세요</p>}
          {(no || full || thumb) && <div><h4>가까운 자리</h4><ul className="ai-list">{DOCKS.slice(0, thumb ? 2 : undefined).map(([k, n, w, f]) => <li key={k}><span className="ai-grow"><b>{n}</b><small>{w}</small></span>{f || (full && k === 'a') ? <Mark icon="block">꽉 찼어요</Mark> : <Mark state="ok" icon="check">둘 수 있어요</Mark>}</li>)}</ul></div>}
          {!thumb && !no && !full && <><ul className="tw-rules"><li>점자블록과 건널목, 문 앞을 막지 마세요.</li><li>사진에는 자전거만 나오게 찍어 주세요.</li></ul>
            <div><button ref={shot} className="wc-btn is-outline" aria-pressed={photo} aria-describedby={bad ? 'lv-shot' : undefined} onClick={() => { setPhoto(!photo); setBad(false); }}><Icon name={photo ? 'check' : 'photo_camera'} size={18} />{photo ? '세운 사진을 찍었어요' : '세운 사진 찍기'}</button>{bad && <p id="lv-shot" className="cr-warn">세운 사진을 찍어 주세요</p>}</div>
            {cut ? <Notice kind="offline" title="인터넷이 끊겼어요" text={held ? '오후 3시 52분에 끝낸 것으로 적어 뒀어요. 이어지면 그때로 맞춰요. 화면을 지우지 마세요.' : '끝낸 때를 기기에 적어 두고 이어지면 맞출 수 있어요.'} action={held ? undefined : '끝낸 때 적어 두기'} onAction={() => { setHeld(true); setSay('끝낸 때를 적어 뒀어요.'); }} /> : <>
              {send.failed && <Notice title="끝내지 못했어요" text="아직 값이 들고 있어요. 다시 해 보고, 안 되면 전화해 주세요. 끝내려고 한 때부터는 돌려받을 수 있는지 물어볼 수 있어요." action="전화하기" onAction={() => setSay('고객센터에 전화를 걸어요. (예시)')} />}
              <button className="wc-btn is-filled tw-start" aria-disabled={send.busy || undefined} onClick={() => { if (!photo) { setBad(true); shot.current?.focus(); } else send.go(); }}>{send.busy ? '잠긴 것을 확인하는 중' : open ? '다시 확인하기' : send.failed ? '다시 끝내기' : '잠그고 끝내기'}</button></>}</>}
          {!thumb && (no || full) && <button className="wc-btn is-filled tw-start" onClick={() => { demo.back(); see(title); }}>별빛도서관 앞으로 가기</button>}</>}
        {end && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => setSay('영수증을 열어요. (예시)')}>영수증 보기</button>}
        <Say thumb={thumb}>{send.busy ? '잠긴 것을 확인하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 막차 보기 ── */

/** 막차가 떠나는 때보다 여기서 나설 때를 크게 쓴다. 놓치면 갈 길을 바로 보인다. */
export function LastTrain({ thumb = false, walk = 8 }: P & { walk?: number } = {}) {
  const demo = useDemoState((s) => { setBell(s === 'bell'); });
  const [bell, setBell] = useState(false);
  const [say, setSay] = useState('');
  const soon = demo.is('soon'), now = demo.is('now'), miss = demo.is('missed'), none = demo.is('none');
  const left = now ? 0 : soon ? 12 : 74;
  const after = <div><h4>{miss || none ? '이렇게 갈 수 있어요' : '놓치면'}</h4><ul className="ai-list">{([['directions_bus', '밤 버스 N26', '오늘 새벽 0시 40분, 별빛역 앞 · 52분 걸려요', '2,500원'], ['local_taxi', '택시', '밤 할증 40%가 들어요 · 28분쯤', '약 21,000원'], ['train', '첫차', '오늘 새벽 5시 32분', '1,550원']] as [IconName, string, string, string][]).slice(0, thumb ? 1 : undefined).map(([i, n, d, v]) => <li key={n}><Icon name={i} size={24} /><span className="ai-grow"><b>{n}</b><small>{d}</small></span><span>{v}</span></li>)}</ul></div>;
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '곧 나설 때', now: '지금 나설 때', risk: '갈아타기 빠듯', missed: '놓침', none: '오늘은 안 다님', bell: '알림 켬', old: '오래된 정보' }} show={{ loading: <Loading what="막차" shape="text" title="집에 가는 막차" />, offline: null, error: <LoadError what="막차를" heading="집에 가는 막차" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">한빛병원에서 구름마을까지</p>{miss ? <h3>막차가 떠났어요</h3> : none ? <h3>오늘은 막차가 없어요</h3> : <><h3 className="ci-left">{now ? '지금 나서세요' : '밤 11시 44분에 나서세요'}</h3><p className="tr-big">{now ? '걸으면 딱 맞아요. 서두르다 넘어지지 마세요' : left >= 60 ? `${Math.floor(left / 60)}시간 ${left % 60}분 남았어요` : `${left}분 남았어요`}</p></>}{none && <p>선로를 고치느라 밤 11시까지만 다녔어요</p>}</div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 시간표예요. 늦어지는 것은 알 수 없어요." />}
        {demo.is('old') && <Notice kind="info" title="어제 받은 시간표예요" text="오늘은 다를 수 있어요. 역에 물어보세요." />}
        {demo.is('risk') && <Notice title="갈아탈 때가 2분뿐이에요" text="한 대 앞차인 밤 11시 41분 차를 타면 9분이 남아요. 밤 11시 33분에 나서세요." />}
        {!miss && !none && <ol className="tr-steps">{([[`걸어서 ${walk}분`, '한빛병원 정문에서 한빛역까지'], ['밤 11시 52분, 별빛선 막차', '한빛역에서 타서 세 정거장'], [`오늘 새벽 0시 ${demo.is('risk') ? '3' : '12'}분, 구름선 막차`, `별빛역에서 갈아타요 · ${demo.is('risk') ? 2 : 11}분 남아요`]]).slice(0, thumb ? 2 : undefined).map(([a, b], i) => <li key={i} data-state="now"><span className="tr-dot" aria-hidden="true">{i + 1}</span><span><b>{a}</b><small>{b}</small></span></li>)}</ol>}
        {!thumb && !miss && !none && !now && <button className={`wc-btn tw-start ${bell ? 'is-outline' : 'is-filled'}`} aria-pressed={bell} onClick={() => { setBell(!bell); setSay(bell ? '알림을 껐어요.' : '밤 11시 34분에 알려 드려요.'); }}><Icon name="notifications" size={18} filled={bell} />{bell ? '밤 11시 34분에 알려 드려요' : '나서기 10분 전에 알리기'}</button>}
        {(miss || none || !thumb) && after}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

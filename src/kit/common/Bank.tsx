import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { Mark } from './People';
import { useSend } from './send';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './bank.css';

/*
 * WSDS 1.38.0 은행 창구 8종.
 * 은행과 사람, 금액은 지어낸 예시다. 화면은 묻고 적는 것을 돕고, 돈을 내주거나 멈추는 일은 사람이 한다. 실제로 전화를 걸지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;

/* ── 창구 손님 부르기 ── */

type Guest = { no: string; job: string; at: string };
const GUESTS: Guest[] = [{ no: '41', job: '돈 넣고 찾기', at: '14:12' }, { no: '43', job: '카드', at: '14:15' }, { no: '44', job: '돈 넣고 찾기', at: '14:19' }, { no: '46', job: '돈 넣고 찾기', at: '14:24' }];

/** 두 번 불러도 안 계시면 뒤로 미룬다. 미룬 번호는 지우지 않고, 오시면 먼저 부른다. */
export function CounterCall({ thumb = false }: P = {}) {
  const [wait, setWait] = useState(GUESTS);
  const [now, setNow] = useState<Guest | null>(null);
  const [tries, setTries] = useState(0);
  const [here, setHere] = useState(false);
  const [aside, setAside] = useState<Guest[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const on = ['called', 'again', 'here'].includes(s); setWait(s === 'none' ? [] : on || s === 'aside' ? GUESTS.slice(1) : GUESTS); setNow(on ? GUESTS[0] : null); setTries(s === 'again' ? 2 : on ? 1 : 0); setHere(s === 'here'); setAside(s === 'aside' ? [GUESTS[0]] : []); });
  const call = (g: Guest) => { setNow(g); setTries(1); setHere(false); setWait(wait.filter((x) => x.no !== g.no)); setAside(aside.filter((x) => x.no !== g.no)); see(title); };
  const clear = () => { setNow(null); setTries(0); setHere(false); see(title); };
  const say = now ? (here ? `${now.no}번 손님과 일하고 있어요` : tries > 1 ? `${now.no}번을 두 번 불렀어요` : `${now.no}번을 불렀어요`) : wait.length ? `다음은 ${wait[0].no}번이에요` : '기다리는 손님이 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ called: '부름', again: '두 번 부름', here: '오심', aside: '미룬 번호 있음', none: '기다리는 손님 없음' }} show={{ loading: <Loading what="기다리는 손님" title="창구 손님 부르기" />, offline: null, error: <LoadError what="기다리는 손님을" heading="창구 손님 부르기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="3번 창구, 돈 넣고 찾기와 카드" title={say} sub={wait.length ? `${wait.length}명이 기다려요. 가장 오래 기다린 분은 ${wait[0].at}에 왔어요` : '번호를 뽑으면 여기에 나와요'} />
        <Off demo={demo} text="천장 화면에 번호가 안 나올 수 있어요. 목소리로도 불러 주세요." />
        {(now || wait[0]) && <section className="bk-call" data-s={now ? 'on' : undefined}><p className="no">{(now ?? wait[0]).no}번</p><p>{(now ?? wait[0]).job}, {(now ?? wait[0]).at}에 왔어요</p>
          {!thumb && (!now ? <button className="wc-btn is-filled" onClick={() => call(wait[0])}><Icon name="volume_up" size={20} />{wait[0].no}번 부르기</button>
            : here ? <button className="wc-btn is-filled" onClick={clear}>일을 마쳤어요</button>
              : <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setHere(true); see(title); }}>오셨어요</button>{tries < 2 ? <button className="wc-btn is-outline" onClick={() => { setTries(2); see(title); }}>안 계세요. 한 번 더 부르기</button> : <button className="wc-btn is-outline" onClick={() => { setAside([...aside, now]); clear(); }}>안 계세요. 뒤로 미루기</button>}</div>)}</section>}
        {aside.length > 0 && <section className="ai-box fa-form"><h4>불렀는데 안 계셨던 번호</h4><p className="wc-muted">번호는 그대로 살아 있어요. 오시면 먼저 불러요.</p><ul className="ai-list">{aside.map((g) => <li key={g.no} className="lv-wrap"><span className="ai-grow"><b>{g.no}번</b><small>{g.job}</small></span>{!thumb && <button className="wc-btn is-outline" disabled={!!now} aria-label={`${g.no}번, 돌아오셔서 부르기`} onClick={() => call(g)}>돌아오셨어요</button>}</li>)}</ul></section>}
        {!thumb && wait.length > 0 && <section><h4>기다리는 손님</h4><ul className="ai-list">{wait.map((g, i) => <li key={g.no} className="lv-wrap"><span className="ai-grow"><b>{g.no}번</b><small>{g.job}, {g.at}</small></span>{i > 0 && <button className="wc-btn is-text" disabled={!!now} aria-label={`${g.no}번 먼저 모시기`} onClick={() => call(g)}>먼저 모시기</button>}</li>)}</ul><p className="wc-muted">서 있기 힘든 분은 먼저 모실 수 있어요. 까닭은 적지 않아요.{now && ' 지금 손님과 마치면 부를 수 있어요.'}</p></section>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 큰돈 찾기 전 확인 ── */

const YES = '네', NO = '아니요', DUNNO = '잘 모르겠어요';
const ASKS = [{ id: 'call', t: '누가 전화로 돈을 찾으라고 했나요?', bad: YES }, { id: 'own', t: '돈을 어디에 쓸지 스스로 정했나요?', bad: NO }, { id: 'hide', t: '은행에는 다르게 말하라는 말을 들었나요?', bad: YES }, { id: 'give', t: '경찰이나 은행 직원이라는 사람에게 건넬 돈인가요?', bad: YES }];
const CALM: Record<string, string> = { call: NO, own: YES, hide: NO, give: NO };

/** 신호가 하나라도 있으면 돈을 내주는 버튼이 없어진다. 책임자와 이야기한 뒤에 손님이 정한다. */
export function CashOutCheck({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [step, setStep] = useState<'ask' | 'stop' | 'boss' | 'not' | 'out'>('ask');
  const [call, setCall] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { setGot(s === 'calm' || s === 'out' ? CALM : ['stop', 'boss', 'not'].includes(s) ? { ...CALM, call: YES } : {}); setStep(['stop', 'boss', 'not', 'out'].includes(s) ? s as typeof step : 'ask'); setCall(false); setBad(''); });
  const move = (s: typeof step) => { setStep(s); see(title); };
  const signs = ASKS.filter((a) => got[a.id] === a.bad || got[a.id] === DUNNO), left = ASKS.filter((a) => !got[a.id]);
  const go = () => { if (left.length) { setBad(left[0].id); box.current?.querySelector<HTMLElement>(`[data-id=${left[0].id}] button`)?.focus(); return; } move(signs.length ? 'stop' : 'out'); };
  const say = step === 'stop' ? '잠깐 멈춰요. 속아서 찾는 돈일 수 있어요' : step === 'boss' ? '책임자를 불렀어요' : step === 'not' ? '오늘은 찾지 않기로 했어요' : step === 'out' ? '돈을 내줬다고 적었어요' : left.length ? `함께 볼 것 ${left.length}가지` : signs.length ? '멈추고 살필 것이 있어요' : '네 가지를 모두 물었어요';
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '신호 없음', stop: '멈춤', boss: '책임자 부름', not: '찾지 않음', out: '내줌' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="8,000,000원을 현금으로 찾아요" title={say} sub={step === 'ask' ? '큰돈을 찾는 모든 손님에게 물어요. 대답은 손님이 골라요' : step === 'stop' ? '이 화면은 신고를 대신하지 않아요. 전화를 눌러 주세요' : step === 'boss' ? '함께 이야기한 뒤에 손님이 정해요' : step === 'not' ? '돈은 계좌에 그대로 있어요' : '오후 2시 36분, 3번 창구'} />
        <Off demo={demo} text="묻는 것은 볼 수 있어요. 112 전화는 인터넷이 없어도 돼요." />
        {step === 'ask' && <ul ref={box} className="ph-pairs">{ASKS.slice(0, thumb ? 2 : 9).map((a) => <li key={a.id} data-id={a.id}><Chips legend={a.t} all={[YES, NO, DUNNO]} on={[got[a.id] ?? '']} onPick={(v) => { setGot({ ...got, [a.id]: v }); setBad(''); }} err={bad === a.id && '손님의 대답을 골라 주세요'} /></li>)}</ul>}
        {(step === 'stop' || step === 'boss') && <>{call ? <p><Mark state="ok" icon="call">112 전화를 눌렀어요</Mark></p> : <button className="tr-119" onClick={() => { setCall(true); see(title); }}><Icon name="call" size={28} /><span><b>112에 전화하기</b><small>손님과 함께 물어볼 수 있어요</small></span></button>}
          <section className="ai-box fa-form"><h4>왜 멈췄나요?</h4><ul className="ai-list">{signs.map((a) => <li key={a.id}><span className="ai-grow">{a.t}<small>손님의 대답: {got[a.id]}</small></span></li>)}</ul></section></>}
        {step === 'boss' && <Line icon="account_balance">꼭 보내야 할 돈이면 현금 말고 계좌로 보내는 길도 있어요</Line>}
        {!thumb && step === 'ask' && <>{!left.length && !signs.length && <Line icon="info">신호가 없어도 속는 돈일 수 있어요. 이상하면 멈추고 책임자를 불러 주세요</Line>}<button className="wc-btn is-filled tw-start" onClick={go}>{signs.length && !left.length ? '멈추고 살피기' : '돈을 내줬다고 적기'}</button></>}
        {!thumb && step === 'stop' && <button className="wc-btn is-filled tw-start" onClick={() => move('boss')}>책임자 부르기</button>}
        {!thumb && step === 'boss' && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => move('not')}>오늘은 찾지 않기</button><button className="wc-btn is-outline" onClick={() => move('out')}>함께 이야기했어요. 그래도 찾기</button></div>}
        {step === 'out' && signs.length > 0 && <Line icon="info">책임자와 이야기한 뒤에 손님이 정했다고 함께 적었어요</Line>}
        {!thumb && step === 'not' && <button className="wc-btn is-text tw-start" onClick={() => move('boss')}>되돌리기</button>}
        <Hush thumb={thumb}>{step === 'ask' ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 계좌 한도 풀기 ── */

const AIMS: Record<string, string[]> = { '월급 받기': ['일하고 있다는 증명서', '월급 명세서'], '가게 하기': ['사업자등록증', '물건을 산 계산서'], '공과금 내기': ['고지서', '관리비 영수증'], '모임 돈 모으기': ['모임 규칙', '모인 사람 목록'] };
const OTHER = '다른 서류';

/** 까닭에 맞는 서류만 보이고 하나면 된다고 말한다. 풀린다고 약속하지 않는다. */
export function LimitLift({ thumb = false, limits = [['창구', 3000000], ['현금 기계', 1000000], ['앱과 인터넷', 1000000]] }: P & { /** 지금 한도. 앱이 은행 기준에서 받아 넣는다 */ limits?: [string, number][] } = {}) {
  const [aim, setAim] = useState('');
  const [has, setHas] = useState<string[]>([]);
  const [other, setOther] = useState('');
  const [bad, setBad] = useState('');
  const [later, setLater] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), aims = useRef<HTMLFieldSetElement>(null), what = useRef<Box>(null);
  const demo = useDemoState((s) => { const end = ['ready', 'asked', 'lifted', 'refused', 'failed'].includes(s); setAim(end || s === 'papers' || s === 'later' ? '월급 받기' : ''); setHas(end ? ['월급 명세서'] : []); setOther(''); setBad(''); setLater(s === 'later'); send.reset(); });
  const send = useSend(demo, title), lifted = demo.is('lifted'), refused = demo.is('refused'), done = send.done || demo.is('asked') || lifted || refused;
  const go = () => { if (!aim) { setBad('aim'); aims.current?.querySelector('button')?.focus(); return; } if (!has.length) { setLater(true); see(title); return; } if (has.includes(OTHER) && !other.trim()) { setBad('other'); what.current?.focus(); return; } send.go(); };
  const say = lifted ? '한도가 풀렸어요' : refused ? '이번에는 풀지 못했어요' : done ? '한도를 풀어 달라고 부탁했어요' : later ? '다음에 하나만 가져오면 돼요' : aim ? (has.length ? '부탁할 수 있어요' : '이 가운데 하나를 가져왔나요?') : '이 계좌는 하루 한도가 있어요';
  return (
    <States demo={demo} thumb={thumb} more={{ papers: '까닭 고름', ready: '서류 있음', later: '서류 없음', asked: '부탁함', lifted: '풀림', refused: '안 됨' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="입출금 계좌, 끝자리 4821" title={say} sub={lifted ? '오늘부터 한도 없는 계좌로 써요' : refused ? '월급을 준 회사 이름이 서류에 없었어요. 이름이 나온 서류로 다시 부탁할 수 있어요' : done ? '은행이 서류를 보고 정해요. 정해지면 문자로 알려요' : later ? '계좌는 지금처럼 그대로 쓸 수 있어요' : '속여서 만든 계좌로 돈을 빼 가는 일을 막으려고 둔 한도예요'} />
        <Off demo={demo} text="부탁을 보낼 수 없어요. 가져올 서류는 볼 수 있어요." />
        {!lifted && <section><h4>지금 하루 한도</h4><Kv rows={limits.map(([k, n]) => [k, won(n)])} /></section>}
        {!done && !later && <><Chips legend="계좌를 어디에 쓰나요?" area={aims} all={Object.keys(AIMS)} on={[aim]} onPick={(v) => { setAim(v); setHas([]); setBad(''); }} err={bad === 'aim' && '쓰는 까닭을 하나 골라 주세요'} />
          {aim && <section className="ai-box fa-form"><h4>하나만 있으면 돼요</h4><div className="ph-ticks">{[...AIMS[aim], OTHER].map((x) => <Check key={x} on={has.includes(x)} onFlip={() => { setHas(flip(has, x)); setBad(''); }} title={x} note={x === OTHER ? '적힌 것이 아니어도 볼 수 있어요' : undefined} />)}</div>{has.includes(OTHER) && <Field label="어떤 서류인가요?" at={what} value={other} onChange={(v) => { setOther(v); setBad(''); }} err={bad === 'other' && '서류 이름을 써 주세요'} />}</section>}</>}
        {later && !done && <><section className="ai-box fa-form"><h4>이 가운데 하나를 가져와요</h4><ul className="ai-list">{AIMS[aim].map((x) => <li key={x}><span className="ai-grow"><b>{x}</b></span></li>)}</ul></section><Line icon="check">오늘은 창구에서 {won(limits[0][1])}까지 찾거나 보낼 수 있어요</Line>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setLater(false); see(title); }}>서류를 다시 보기</button>}</>}
        {done && <Kv rows={[['쓰는 까닭', aim], ['본 서류', has.map((x) => (x === OTHER ? other : x)).join(', ')]]} />}
        {!thumb && !done && !later && <>{send.failed && <Line icon="error" warn>부탁을 보내지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={aim && !has.length ? '가져온 서류가 없어요' : '풀어 달라고 부탁하기'} busy="보내는 중" again="다시 부탁하기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || later ? '' : aim ? `${aim}, 낼 수 있는 서류 ${AIMS[aim].length}가지` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 대신 온 손님 맞기 ── */

const WORKS = [{ k: 'out', title: '돈 찾기' }, { k: 'close', title: '계좌 닫기' }, { k: 'pin', title: '비밀번호 바꾸기', only: '비밀번호는 계좌 주인만 바꿀 수 있어요. 걷기 힘든 분이면 직원이 찾아가는 날을 물어볼 수 있어요' }];
const NEEDS = [{ id: 'paper', t: '맡긴다고 쓴 글', how: '맡긴 일과 날짜, 서명이 있어야 해요' }, { id: 'his', t: '맡긴 분의 신분증', how: '은행이 정한 것만 받아요' }, { id: 'mine', t: '오신 분의 신분증', how: '얼굴과 이름을 봐요. 번호는 화면에 적지 않아요' }];
const HAS = '있어요', LACK = '없어요', TALK = '통화했어요', MISS = '못 했어요';

/** 본인만 하는 일은 서류를 묻기 전에 말한다. 하나라도 없거나 통화하지 못하면 이어 가지 않는다. */
export function AgentVisit({ thumb = false }: P = {}) {
  const [work, setWork] = useState('');
  const [got, setGot] = useState<Record<string, string>>({});
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), works = useRef<HTMLFieldSetElement>(null), box = useRef<HTMLUListElement>(null);
  const full = { paper: HAS, his: HAS, mine: HAS, call: TALK };
  const demo = useDemoState((s) => { setWork(s === 'only' ? 'pin' : ['lack', 'miss', 'ready', 'given', 'done', 'failed'].includes(s) ? 'out' : ''); setGot(s === 'lack' || s === 'given' ? { ...full, his: LACK } : s === 'miss' ? { ...full, call: MISS } : ['ready', 'done', 'failed'].includes(s) ? full : {}); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('given', 'done');
  const w = WORKS.find((x) => x.k === work), lacks = NEEDS.filter((n) => got[n.id] === LACK), miss = got.call === MISS, stop = lacks.length > 0 || miss;
  const go = () => { if (!w) { setBad('work'); first(works); return; } const m = [...NEEDS.map((n) => n.id), 'call'].find((id) => !got[id]); if (m) { setBad(m); box.current?.querySelector<HTMLElement>(`[data-id=${m}] button`)?.focus(); return; } send.go(); };
  const say = done ? (stop ? '다음에 할 것을 적어 드렸어요' : '맡은 일을 이어 가요') : w?.only ? '이 일은 본인만 할 수 있어요' : stop ? '오늘은 이어 갈 수 없어요' : w ? '네 가지를 함께 봐요' : '어떤 일을 맡았나요?';
  return (
    <States demo={demo} thumb={thumb} more={{ only: '본인만 하는 일', lack: '없는 것 있음', miss: '통화 못 함', ready: '모두 있음', given: '적어 줌', done: '이어 감' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="계좌 주인 대신 오신 손님" title={say} sub={done && !stop ? '돈 찾기, 오후 2시 40분' : w?.only ? w.only : '가족이어도 같은 것을 봐요. 계좌 주인의 돈을 지키려는 거예요'} />
        <Off demo={demo} text="적을 수 없어요. 볼 것은 그대로 볼 수 있어요." />
        {!done && <Choose legend="맡은 일" area={works} ways={WORKS.slice(0, thumb ? 2 : 3).map((x) => ({ k: x.k, title: x.title, note: x.only ? '본인만 할 수 있어요' : undefined }))} on={work} onPick={(k) => { setWork(k); setBad(''); }} err={bad === 'work' && '맡은 일을 하나 골라 주세요'} />}
        {!done && w && !w.only && <ul ref={box} className="ph-pairs">{NEEDS.map((n) => <li key={n.id} data-id={n.id}><h4>{n.t}</h4><Chips legend={n.how} all={[HAS, LACK]} on={[got[n.id] ?? '']} onPick={(v) => { setGot({ ...got, [n.id]: v }); setBad(''); }} err={bad === n.id && '있는지 골라 주세요'} /></li>)}
          <li data-id="call"><h4>계좌 주인과 전화</h4><Chips legend="은행에 적힌 번호로 걸어서 맡긴 일이 맞는지 물어요" all={[TALK, MISS]} on={[got.call ?? '']} onPick={(v) => { setGot({ ...got, call: v }); setBad(''); }} err={bad === 'call' && '통화했는지 골라 주세요'} /></li></ul>}
        {(w && !w.only && stop) && <section className="ai-box fa-form"><h4>다음에 할 것</h4><ul className="ai-list">{lacks.map((n) => <li key={n.id}><span className="ai-grow"><b>{n.t} 가져오기</b><small>{n.how}</small></span></li>)}{miss && <li><span className="ai-grow"><b>계좌 주인이 전화를 받을 수 있는 때에 오기</b><small>오늘은 통화하지 못했다고 적어 둬요</small></span></li>}</ul></section>}
        {done && !stop && <Kv rows={[['본 것', NEEDS.map((n) => n.t).join(', ')], ['계좌 주인', '통화했어요']]} />}
        {!thumb && !done && !w?.only && <>{send.failed && <Line icon="error" warn>적지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={stop ? '다음에 할 것 적어 주기' : '일 이어 가기'} busy="적는 중" again="다시 적기" onGo={go} /></>}
        <Hush thumb={thumb}>{done ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 돌아가신 분 예금 ── */

const PAPERS = ['돌아가신 분의 기본증명서', '돌아가신 분의 가족관계증명서', '오신 분의 신분증'];
const HEIRS = [{ id: 'a', t: '박가을', who: '배우자' }, { id: 'b', t: '박나무', who: '자녀' }, { id: 'c', t: '박이슬', who: '자녀' }];
const CAME = '함께 왔어요', WROTE = '글로 맡겼어요', YET = '아직이에요', DIFF = '뜻이 달라요';

/** 받은 것은 남겨서 다시 묻지 않는다. 뜻이 하나라도 아직이면 돈을 내주지 않는다. 누가 얼마를 받는지 말하지 않는다. */
export function EstateDeposit({ thumb = false }: P = {}) {
  const [has, setHas] = useState<string[]>([PAPERS[2]]);
  const [will, setWill] = useState<Record<string, string>>({ a: CAME });
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const all = ['all', 'paid', 'failed'].includes(s); setHas(all || ['heir', 'diff', 'kept'].includes(s) ? PAPERS : [PAPERS[2]]); setWill(all ? { a: CAME, b: CAME, c: WROTE } : { a: CAME, ...(s === 'diff' ? { b: CAME, c: DIFF } : ['heir', 'kept'].includes(s) ? { b: WROTE } : {}) }); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('kept', 'paid');
  const no = PAPERS.filter((p) => !has.includes(p)), wait = HEIRS.filter((h) => !will[h.id] || will[h.id] === YET), diff = HEIRS.some((h) => will[h.id] === DIFF), ok = !no.length && !wait.length && !diff;
  const say = done ? (ok ? '돈을 내주는 일로 넘겼어요' : '오늘 받은 것을 남겨 뒀어요') : diff ? '뜻이 같아질 때까지 기다려요' : ok ? '서류와 뜻이 모두 모였어요' : no.length ? `더 필요한 서류 ${no.length}가지` : `뜻을 기다리는 분 ${wait.length}명`;
  return (
    <States demo={demo} thumb={thumb} more={{ heir: '한 분 남음', diff: '뜻이 다름', all: '모두 모임', kept: '남겨 둠', paid: '넘김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="마음이 힘드실 때 와 주셔서 고맙습니다" title={say} sub={done ? (ok ? '책임자가 서류를 한 번 더 보고 이어 가요' : '다음에는 남은 것부터 이어서 해요. 다시 처음부터 묻지 않아요') : '오늘 다 하지 않아도 돼요. 받은 것은 남겨 둬요'} />
        <Off demo={demo} text="받은 것을 남길 수 없어요. 서류는 손님이 가지고 계시게 해 주세요." />
        {done ? <Kv rows={[['받은 서류', has.join(', ') || '없어요'], ...(ok ? [] : [['남은 것', [...no, ...wait.map((h) => `${h.t} 님의 뜻`), ...HEIRS.filter((h) => will[h.id] === DIFF).map((h) => `${h.t} 님과 이야기`)].join(', ')] as [string, string]])]} /> : <>
          <section className="ai-box fa-form"><h4>받은 서류</h4><div className="ph-ticks">{PAPERS.slice(0, thumb ? 2 : 3).map((p) => <Check key={p} on={has.includes(p)} onFlip={() => setHas(flip(has, p))} title={p} />)}</div></section>
          {!thumb && <section className="fa-form"><h4>함께 상속받는 분의 뜻</h4><ul className="ph-pairs">{HEIRS.map((h) => <li key={h.id}><Chips legend={`${h.t} 님, ${h.who}`} all={[CAME, WROTE, YET, DIFF]} on={[will[h.id] ?? YET]} onPick={(v) => setWill({ ...will, [h.id]: v })} /></li>)}</ul></section>}
          {diff && <Line icon="info">은행은 누가 얼마를 받는지 정하지 않아요. 대한법률구조공단 132에서 물어볼 수 있어요</Line>}</>}
        {!thumb && <section className="ai-box fa-form"><h4>계좌가 멈추면 빠져나가지 않는 돈</h4><Kv rows={[['전기 요금', '1월 5일'], ['집 보험료', '1월 10일']]} /><p className="wc-muted">다른 계좌로 미리 바꿔 두면 밀리지 않아요.</p></section>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>남기지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={ok ? '돈 내주는 일로 넘기기' : '오늘 받은 것 남겨 두기'} busy="남기는 중" again="다시 하기" onGo={() => send.go()} /></>}
        <Hush thumb={thumb}>{done ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 잘못 보낸 돈 돌려받기 ── */

const SLIPS = [{ k: 'number', title: '계좌 번호를 잘못 눌렀어요' }, { k: 'twice', title: '두 번 보냈어요' }, { k: 'trick', title: '속아서 보낸 것 같아요', note: '멈추는 일이 먼저예요' }];
type Back = 'none' | 'asked' | 'silent' | 'agreed' | 'returned' | 'refused';
const TELLS: Record<Back, [string, string]> = { none: ['', ''], asked: ['돌려 달라고 부탁했어요', '받은 은행이 그분에게 연락해요. 대답이 오면 문자로 알려요'], silent: ['아직 대답이 없어요', '받은 분이 전화를 받지 않았어요. 언제 대답할지는 몰라요'], agreed: ['받은 분이 돌려준다고 했어요', '돈이 들어오면 다시 알려요. 아직 들어오지 않았어요'], returned: ['돈이 돌아왔어요', '오늘 오후 2시 10분에 350,000원이 들어왔어요'], refused: ['받은 분이 돌려주지 않겠다고 했어요', '은행이 마음대로 빼 올 수는 없어요. 다음 길이 있어요'] };

/** 속은 것이면 112와 멈추기가 먼저다. 잘못 보낸 것이면 받은 분이 좋다고 해야 돌아온다고 처음에 말한다. */
export function WrongTransfer({ thumb = false, next = '예금보험공사에 돌려받는 일을 부탁할 수 있어요. 받을 수 있는 금액과 기한, 드는 돈은 창구에서 지금 기준으로 알려 드려요' }: P & { /** 돌려주지 않을 때의 다음 길. 앱이 지금 규정에서 받아 넣는다 */ next?: string } = {}) {
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const [call, setCall] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), whys = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setWhy(s === 'trick' || s === 'held' ? 'trick' : s in TELLS || s === 'failed' ? 'number' : ''); setBad(false); setCall(false); send.reset(); });
  const send = useSend(demo, title), trick = why === 'trick', held = trick && (send.done || demo.is('held'));
  const at: Back = trick ? 'none' : demo.is('silent') ? 'silent' : demo.is('agreed') ? 'agreed' : demo.is('returned') ? 'returned' : demo.is('refused') ? 'refused' : send.done || demo.is('asked') ? 'asked' : 'none';
  const go = () => { if (!why) { setBad(true); first(whys); return; } send.go(); };
  const say = held ? '내 계좌를 멈췄어요' : trick ? '112에 먼저 전화해요' : at !== 'none' ? TELLS[at][0] : '왜 잘못 보냈나요?';
  return (
    <States demo={demo} thumb={thumb} more={{ trick: '속은 것 같음', held: '계좌 멈춤', asked: '부탁함', silent: '대답 없음', agreed: '좋다고 함', returned: '돌아옴', refused: '싫다고 함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="잘못 보낸 돈 돌려받기" title={say} sub={held ? '보낸 돈이 멈췄는지는 112와 받은 은행에 물어봐야 해요' : trick ? '돈이 더 나가기 전에 받은 계좌를 멈춰 달라고 말해요' : at !== 'none' ? TELLS[at][1] : '은행이 바로 되찾아 올 수는 없어요. 받은 분이 좋다고 해야 돌아와요'} />
        <Off demo={demo} text="부탁을 보낼 수 없어요. 속은 것이면 지금 112에 전화해 주세요." />
        {trick && <>{call ? <p><Mark state="ok" icon="call">112 전화를 눌렀어요</Mark></p> : <button className="tr-119" onClick={() => { setCall(true); see(title); }}><Icon name="call" size={28} /><span><b>112에 전화하기</b><small>받은 계좌를 멈춰 달라고 말해요</small></span></button>}</>}
        <Kv rows={[['보낸 돈', won(350000)], ['보낸 때', '오늘 오전 11시 20분'], ['받은 계좌', '푸른은행, 끝자리 1207']]} />
        {at === 'none' && !held && <Choose legend="까닭" area={whys} ways={SLIPS} on={why} onPick={(k) => { setWhy(k); setBad(false); }} err={bad && '까닭을 하나 골라 주세요'} />}
        {at !== 'none' && at !== 'returned' && <Line icon="info">받은 분의 이름과 전화는 알려 드릴 수 없어요. 연락은 은행이 해요</Line>}
        {at === 'refused' && <section className="ai-box fa-form"><h4>다음 길</h4><p>{next}</p></section>}
        {!thumb && at === 'none' && !held && <>{send.failed && <Line icon="error" warn>부탁을 보내지 못했어요. 아직 아무 데도 알리지 않았어요</Line>}<Go send={send} demo={demo} label={trick ? '내 계좌 멈추기' : '돌려 달라고 부탁하기'} busy={trick ? '멈추는 중' : '보내는 중'} again="다시 하기" onGo={go} /></>}
        {!thumb && trick && !held && <p className="wc-muted">내 계좌를 멈추면 돈이 더 나가지 않아요. 창구에서 다시 풀 수 있어요.</p>}
        <Hush thumb={thumb}>{at === 'none' && !held && trick ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 찢어진 돈 바꾸기 ── */

const FACES = ['50,000원', '10,000원', '5,000원', '1,000원'];
type Bill = { id: number; face: number; size: string };
const SIZES = [{ k: 'full', title: '4분의 3 이상 남았어요', note: '모두 바꿔요', part: 1, left: .85 }, { k: 'half', title: '5분의 2 이상, 4분의 3 미만', note: '반을 바꿔요', part: .5, left: .56 }, { k: 'none', title: '5분의 2 미만', note: '바꿔 줄 수 없어요', part: 0, left: .3 }, { k: 'unsure', title: '가려내기 어려워요', note: '책임자가 다시 봐요', part: 0, left: 1 }];
const sizeOf = (k: string) => SIZES.find((x) => x.k === k)!;

/** 장마다 받을 돈과 까닭을 함께 쓴다. 못 받는 장도 목록에 남긴다. */
export function WornMoney({ thumb = false }: P = {}) {
  const [face, setFace] = useState('');
  const [size, setSize] = useState('');
  const [list, setList] = useState<Bill[]>([]);
  const [burnt, setBurnt] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), faces = useRef<HTMLFieldSetElement>(null), sizes = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { const mix = [{ id: 1, face: 50000, size: 'full' }, { id: 2, face: 10000, size: 'half' }, { id: 3, face: 5000, size: 'none' }]; setList(['some', 'done', 'failed'].includes(s) ? mix : s === 'unsure' ? [{ id: 1, face: 50000, size: 'unsure' }] : []); setFace(''); setSize(''); setBurnt(s === 'burnt'); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const sum = list.reduce((a, b) => a + b.face * sizeOf(b.size).part, 0), ask = list.some((b) => b.size === 'unsure'), shown = sizeOf(size || 'full');
  const add = () => { if (!face) { setBad('face'); faces.current?.querySelector('button')?.focus(); return; } if (!size) { setBad('size'); first(sizes); return; } setList([...list, { id: Math.max(0, ...list.map((b) => b.id)) + 1, face: Number(face.replace(/\D/g, '')), size }]); setFace(''); setSize(''); faces.current?.querySelector('button')?.focus(); };
  const say = done ? (sum ? `${won(sum)}을 바꿔 드렸어요` : ask ? '책임자에게 넘겼어요' : '돈을 돌려드렸어요') : list.length ? `바꿔 드릴 돈 ${won(sum)}` : '한 장씩 남은 크기를 봐요';
  return (
    <States demo={demo} thumb={thumb} more={{ some: '세 장 봄', burnt: '탄 돈', unsure: '가려내기 어려움', done: '바꿔 줌' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="찢어진 돈 바꾸기" title={say} sub={done ? (ask ? '가려내기 어려운 장은 책임자가 다시 보고 알려요' : '오후 2시 52분, 3번 창구') : '남은 크기로 받을 돈이 정해져요. 다른 돈의 조각은 합치지 않아요'} />
        <Off demo={demo} text="셈은 이 기기에서 할 수 있어요. 바꿔 줬다고 적는 일은 이어진 뒤에 해 주세요." />
        {!done && !thumb && <Check on={burnt} onFlip={() => setBurnt(!burnt)} title="불에 탄 돈이에요" />}
        {burnt && !done && <Line icon="warning" warn>재를 털지 말고 담아 온 그대로 두세요. 재도 남은 크기로 볼 수 있어요</Line>}
        {!done && <section className="ai-box fa-form"><h4>{list.length + 1}번째 장</h4>
          {!thumb && <Chips legend="얼마짜리인가요?" area={faces} all={FACES} on={[face]} onPick={(v) => { setFace(v); setBad(''); }} err={bad === 'face' && '얼마짜리인지 골라 주세요'} />}
          <svg className="bk-note" viewBox="0 0 420 200" role="img" aria-label={size === 'unsure' ? '남은 크기를 가려내지 못한 돈' : size ? `남은 크기, ${shown.title}` : '5분의 2와 4분의 3 자리를 그은 돈 그림'}><rect className="all" x="10" y="34" width="400" height="150" rx="8" />{size && size !== 'unsure' && <path className="left" d={`M18 34H${10 + 400 * shown.left}l-12 30 14 28-16 30 12 30-8 32H18a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8Z`} />}<path className="mark" d="M170 30V188M310 30V188" /><text x="170" y="20">5분의 2</text><text x="310" y="20">4분의 3</text></svg>
          {!thumb && <><Choose legend="얼마나 남았나요?" area={sizes} ways={SIZES} on={size} onPick={(k) => { setSize(k); setBad(''); }} err={bad === 'size' && '남은 크기를 골라 주세요'} /><button className="wc-btn is-outline tw-start" onClick={add}><Icon name="add" size={20} />이 장 더하기</button></>}</section>}
        {list.length > 0 && <section><h4>본 돈 {list.length}장</h4><ul className="ai-list">{list.map((b, i) => { const z = sizeOf(b.size); return <li key={b.id} className="lv-wrap"><span className="ai-grow"><b>{won(b.face)}</b><small>{z.title}</small></span><b>{b.size === 'unsure' ? '아직 몰라요' : won(b.face * z.part)}</b>{!done && !thumb && <button className="wc-btn is-text" aria-label={`${i + 1}번째 ${won(b.face)}, 빼기`} onClick={() => { setList(list.filter((x) => x.id !== b.id)); see(title); }}>빼기</button>}</li>; })}</ul><p className="gg-sum"><span>모두 더하면</span><b>{won(sum)}</b></p></section>}
        {!thumb && !done && list.length > 0 && <>{send.failed && <Line icon="error" warn>적지 못했어요. 아직 돈을 내주지 마세요</Line>}<Go send={send} demo={demo} label={sum ? `${won(sum)} 바꿔 주기` : ask ? '책임자에게 넘기기' : '돈 돌려드리기'} busy="적는 중" again="다시 적기" onGo={() => send.go()} /></>}
        <Hush thumb={thumb}>{done ? '' : list.length ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 상품 설명하고 묻기 ── */

const POINTS = [{ id: 'lose', t: '맡긴 돈을 잃을 수 있어요', how: '주가가 많이 내리면 맡긴 돈이 줄어요. 모두 잃을 수도 있어요.', more: '1,000,000원을 맡겼는데 주가가 반으로 내리면 500,000원만 받을 수 있어요.', loss: true }, { id: 'cover', t: '나라가 돌려주지 않아요', how: '예금이 아니에요. 은행이 문을 닫으면 예금자 보호를 받지 못해요.', more: '예금 통장에 넣은 돈과 다르게, 이 상품에 넣은 돈은 대신 돌려주는 곳이 없어요.', loss: true }, { id: 'early', t: '3년 동안 묶여요', how: '그 전에 찾으면 떼는 돈이 있어요.', more: '1년 뒤에 찾으면 1,000,000원에서 50,000원을 떼요. 곧 쓸 돈이면 맞지 않아요.' }];
const GET = '알겠다고 했어요', AGAIN = '다시 설명해 달라고 했어요';

/** 잃을 수 있는 것이 맨 앞이다. 한꺼번에 알겠다고 하는 버튼이 없다. 더 생각하기와 가입하기는 크기가 같다. */
export function TermsExplain({ thumb = false, until = '2027년 1월 4일' }: P & { /** 그만둘 수 있는 마지막 날. 앱이 상품의 규정으로 셈해 넣는다 */ until?: string } = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [think, setThink] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const all = Object.fromEntries(POINTS.map((p) => [p.id, GET])); setGot(['clear', 'joined', 'failed', 'think'].includes(s) ? all : s === 'again' ? { lose: AGAIN } : {}); setThink(s === 'think'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('joined'), left = POINTS.filter((p) => got[p.id] !== GET);
  const say = done ? '가입했어요' : think ? '더 생각하고 오기로 했어요' : left.length ? `설명할 것 ${left.length}가지` : '세 가지를 모두 설명했어요';
  return (
    <States demo={demo} thumb={thumb} more={{ again: '다시 설명', clear: '모두 설명함', think: '더 생각함', joined: '가입함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="새봄 주가 따라가기 상품" title={say} sub={done ? `${until}까지는 까닭 없이 그만둘 수 있어요` : think ? '설명한 종이를 드려요. 가입한 것은 없어요' : left.length ? '하나씩 말하고 손님의 대답을 골라 주세요' : '가입할지는 손님이 정해요. 오늘이 아니어도 돼요'} />
        <Off demo={demo} text="가입할 수 없어요. 설명은 이어 갈 수 있어요." />
        <ul className="ph-pairs">{POINTS.slice(0, thumb ? 2 : 3).map((p) => <li key={p.id} data-bad={p.loss ? '' : undefined}><div className="dk-top"><h4>{p.t}</h4>{p.loss && <Mark state="bad" icon="warning">잃을 수 있는 것</Mark>}</div><p>{p.how}</p>
          {got[p.id] === AGAIN && <blockquote className="gg-quote"><small>이렇게 말해 보세요</small><p>{p.more}</p></blockquote>}
          {!thumb && !done && !think && <Chips legend={`${p.t}, 손님의 대답`} all={[GET, AGAIN]} on={[got[p.id] ?? '']} onPick={(v) => setGot({ ...got, [p.id]: v })} />}</li>)}</ul>
        {!thumb && !done && !think && <>{send.failed && <Line icon="error" warn>가입하지 못했어요. 돈은 나가지 않았어요</Line>}{left.length > 0 && <p className="wc-muted">모두 알겠다고 하면 가입하기가 나와요.</p>}
          <div className="bk-even"><button className="wc-btn is-outline" onClick={() => { setThink(true); see(title); }}>더 생각하고 오기</button>{!left.length && <button className="wc-btn is-outline" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) send.go(); }}>{send.busy ? '가입하는 중' : send.failed ? '다시 가입하기' : '가입하기'}</button>}</div></>}
        {!thumb && think && <button className="wc-btn is-text tw-start" onClick={() => { setThink(false); see(title); }}>설명으로 돌아가기</button>}
        <Hush thumb={thumb}>{done || think ? '' : say}</Hush>
      </div>
    </States>
  );
}

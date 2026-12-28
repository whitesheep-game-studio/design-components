import { useRef, useState } from 'react';
import { Meter, Sel } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, flip, num, see } from './desk';
import type { P } from './desk';
import { Icon } from '../Icon';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './press.css';
import './yard.css';
import './stay.css';

/*
 * WSDS 1.33.0 호텔 운영 8종.
 * 호텔과 손님, 값은 지어낸 예시다. 손님 이름과 방 번호를 여럿이 보는 화면에 함께 쓰지 않는다. 기록이 서로 다르면 사람이 가서 본다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/* ── 객실 현황판 ── */

type RoomState = 'clean' | 'dirty' | 'off';
type Room = { no: string; kind: string; guest: boolean; s: RoomState; next?: string; odd?: string; why?: string };
const ROOMS: Room[] = [
  { no: '501', kind: '침대 둘', guest: true, s: 'dirty' },
  { no: '502', kind: '침대 하나', guest: false, s: 'clean', next: '오후 4시에 손님 옴' },
  { no: '503', kind: '침대 둘', guest: false, s: 'dirty', next: '오후 3시에 손님 옴' },
  { no: '504', kind: '침대 하나', guest: false, s: 'dirty', odd: '비었다고 되어 있는데 청소하는 분이 짐을 봤어요' },
  { no: '505', kind: '온돌', guest: false, s: 'off', why: '샤워기 고치는 중. 12월 30일부터 다시 써요' },
  { no: '506', kind: '침대 하나', guest: true, s: 'clean' },
];
const ROOM_SAY: Record<RoomState, string> = { clean: '청소됨', dirty: '청소 전', off: '못 씀' };

/** 손님이 있는지와 청소됐는지를 따로 쓴다. 두 기록이 다른 방은 맨 위에 두고 가 보게 한다. */
export function RoomBoard({ thumb = false }: P = {}) {
  const [rooms, setRooms] = useState(ROOMS);
  const [only, setOnly] = useState('all');
  const [was, setWas] = useState<{ l: Room[]; t: string } | null>(null);
  const demo = useDemoState((s) => { setRooms(s === 'calm' ? ROOMS.map((r) => ({ ...r, odd: undefined, s: r.s === 'off' ? 'off' : 'clean' })) : ROOMS); setOnly('all'); setWas(null); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const odd = rooms.filter((r) => r.odd), wait = rooms.filter((r) => r.next && r.s !== 'clean');
  const rank = (r: Room) => (r.odd ? 0 : r.next && r.s !== 'clean' ? 1 : r.s === 'dirty' ? 2 : r.s === 'off' ? 4 : 3);
  const seen = rooms.filter((r) => only === 'all' || (only === 'dirty' ? r.s === 'dirty' : !r.guest && r.s === 'clean')).sort((a, b) => rank(a) - rank(b));
  const put = (no: string, c: Partial<Room>, t: string) => { setWas({ l: rooms, t }); setRooms(rooms.map((r) => (r.no === no ? { ...r, ...c } : r))); see(undo); };
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '모두 준비됨' }} show={{ loading: <Loading what="객실" title="5층" shape="tiles" />, offline: null, error: <LoadError what="객실을" heading="5층" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="5층, 오후 1시 20분" title={odd.length ? `가서 봐야 할 방 ${odd.length}곳` : wait.length ? `곧 손님이 올 방 ${wait.length}곳이 아직이에요` : '손님이 올 방이 모두 준비됐어요'} sub={`방 ${rooms.length}개 가운데 청소 전 ${rooms.filter((r) => r.s === 'dirty').length}개`} />
        <Off demo={demo} text="오후 1시 20분에 받아 둔 모습이에요. 손님에게 방을 주기 전에 전화로 확인해 주세요." />
        {!thumb && <Sel label="보기" value={only} all={[['all', '모든 방'], ['dirty', '청소 전인 방'], ['ready', '바로 줄 수 있는 방']]} onChange={setOnly} />}
        {was && !thumb && <Undo at={undo} text={was.t} onBack={() => { setRooms(was.l); setWas(null); see(title); }} />}
        {seen.length ? <ul className="ho-rooms">{seen.map((r) => <li key={r.no} data-odd={r.odd ? '' : undefined}>
          <p className="ho-no"><b>{r.no}호</b><small>{r.kind}</small></p>
          <p>{r.guest ? '손님 있음' : r.odd ? '손님 없음(확인 필요)' : '손님 없음'}</p>
          <Mark state={r.s === 'clean' ? 'ok' : r.s === 'off' ? 'bad' : 'warn'} icon={r.s === 'clean' ? 'check' : r.s === 'off' ? 'block' : 'wash'}>{ROOM_SAY[r.s]}</Mark>
          {(r.odd || r.next || r.why) && <small>{r.odd || r.next || r.why}</small>}
          {!thumb && !demo.is('offline') && (r.odd ? <span className="pr-acts"><button className="wc-btn is-outline" aria-label={`${r.no}호, 가 보니 손님이 있어요`} onClick={() => put(r.no, { odd: undefined, guest: true }, `${r.no}호에 손님이 있다고 고쳤어요`)}>손님이 있어요</button><button className="wc-btn is-outline" aria-label={`${r.no}호, 가 보니 비었어요`} onClick={() => put(r.no, { odd: undefined }, `${r.no}호가 비었다고 확인했어요`)}>비었어요</button></span>
            : r.s === 'dirty' && <button className="wc-btn is-outline" aria-label={`${r.no}호, 청소됐어요`} onClick={() => put(r.no, { s: 'clean' }, `${r.no}호를 청소됨으로 바꿨어요. 하늘 님, 오후 1시 20분`)}>청소됐어요</button>)}</li>)}</ul>
          : <Line icon="info">지금은 그런 방이 없어요</Line>}
        <Say thumb={thumb}>{was ? '' : `방 ${seen.length}개를 보고 있어요.`}</Say>
      </div>
    </States>
  );
}

/* ── 도착 손님 맞기 ── */

type Guest = { id: string; name: string; tail: string; stay: string; kind: string; room: string; ready?: boolean; wish?: string };
const GUESTS: Guest[] = [
  { id: 'a', name: '김가온', tail: '0412', stay: '오늘부터 2일 밤, 두 명', kind: '침대 하나', room: '502', ready: true, wish: '높은 층' },
  { id: 'b', name: '김가온', tail: '8830', stay: '오늘부터 1일 밤, 한 명', kind: '온돌', room: '409', ready: true },
  { id: 'c', name: '최봄이', tail: '2071', stay: '오늘부터 3일 밤, 세 명', kind: '침대 둘', room: '503', wish: '아기 침대' },
];

/** 이름이 같으면 전화 끝자리로 가른다. 신분증은 봤다는 것만 남기고, 방 번호는 적어 건네게 한다. */
export function ArrivalDesk({ thumb = false }: P = {}) {
  const [q, setQ] = useState('');
  const [on, setOn] = useState('');
  const [id, setId] = useState(false);
  const [bad, setBad] = useState(false);
  const [gone, setGone] = useState<string[]>([]);
  const [told, setTold] = useState('');
  const demo = useDemoState((s) => { setQ(s === 'none' ? '이나무' : ''); setOn(s === 'notready' ? 'c' : s === 'failed' ? 'a' : ''); setId(s === 'failed'); setBad(false); setGone([]); setTold(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), chk = useRef<HTMLDivElement>(null);
  const send = useSend(demo);
  const g = GUESTS.find((x) => x.id === on), k = q.trim(), left = GUESTS.filter((x) => !gone.includes(x.id)), hit = left.filter((x) => !k || x.name.includes(k) || x.tail.includes(k));
  const same = (x: Guest) => left.some((y) => y.id !== x.id && y.name === x.name);
  const back = (t = '') => { setOn(''); setQ(''); setId(false); setBad(false); setTold(t); send.reset(); see(box); };
  const give = () => { if (!id) { setBad(true); chk.current?.querySelector<HTMLElement>('input')?.focus(); return; } send.go(() => { setGone([...gone, on]); back(`${g!.name} 님(${g!.tail})이 들어갔어요`); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '예약을 못 찾음', notready: '방이 아직' }} show={{ loading: <Loading what="올 손님" title="오늘 올 손님" />, failed: null, offline: null }}>
      <div className="wc ai">
        {!g ? <>
          <Head at={title} over="12월 28일 월요일" title={left.length ? `오늘 올 손님 ${left.length}팀` : '올 손님이 모두 들어왔어요'} />
          <Off demo={demo} text="아침에 받아 둔 목록이에요. 열쇠는 이어진 뒤에 만들 수 있어요." />
          {told && <Line icon="check">{told}</Line>}
          {!thumb && <Field label="이름이나 전화 끝 네 자리" at={box} value={q} onChange={(v) => { setQ(v); setTold(''); }} />}
          {hit.length ? <ul className="ai-list">{hit.map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.name} 님{same(x) ? `, 끝자리 ${x.tail}` : ''}</b><small>{x.stay}, {x.kind}</small>{same(x) && <small>같은 이름의 손님이 또 있어요</small>}</span><Mark state={x.ready ? 'ok' : 'warn'} icon={x.ready ? 'check' : 'wash'}>{x.ready ? '방 준비됨' : '방 청소 중'}</Mark>{!thumb && <button className="wc-btn is-outline" aria-label={`${x.name} 님 ${x.tail}, 맞기`} onClick={() => { setOn(x.id); setTold(''); see(title); }}>맞기</button>}</li>)}</ul>
            : left.length > 0 && <><Notice kind="info" title={`"${k}" 예약을 찾지 못했어요`} text="예약한 분의 이름이 다를 수 있어요. 예약 번호나 예약한 곳의 확인 문자를 보여 달라고 해 주세요." />{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => back()}>모두 보기</button>}</>}
        </> : <>
          <Head at={title} over={g.stay} title={g.ready ? `${g.name} 님 방이 준비됐어요` : '방이 오후 3시 20분쯤 준비돼요'} sub={g.ready ? '방 번호는 소리 내어 말하지 말고 적어 건네 주세요' : `${g.name} 님의 짐을 먼저 맡아 드리세요`} />
          <Off demo={demo} text="열쇠는 이어진 뒤에 만들 수 있어요." />
          <Kv rows={[['예약한 방', g.kind], ['줄 방', `${g.room}호`], ['끝자리', g.tail], ...(g.wish ? [['부탁한 것', g.wish] as [string, string]] : [])]} />
          <div ref={chk}><Check on={id} onFlip={() => { setId(!id); setBad(false); }} title="신분증을 봤어요" note="번호와 사진은 남기지 않아요" />{bad && <small className="cr-warn">신분증을 보고 표시해 주세요</small>}</div>
          {send.failed && <Notice title="열쇠를 만들지 못했어요" text="손님은 아직 들어가지 않은 것으로 남아 있어요." />}
          <div className="wc-row">{g.ready ? <Go send={send} demo={demo} label="열쇠 주기" busy="열쇠를 만드는 중" again="다시 만들기" onGo={give} /> : <button className="wc-btn is-filled" onClick={() => back(`${g.name} 님의 짐을 맡았어요. 방이 되면 전화로 알려 드려요`)}>짐 맡고 전화로 알리기</button>}<button className="wc-btn is-text" onClick={() => back()}>목록으로</button></div>
        </>}
        <Say thumb={thumb}>{send.busy ? '열쇠를 만드는 중이에요.' : told || (k ? `${hit.length}팀을 찾았어요.` : '')}</Say>
      </div>
    </States>
  );
}

/* ── 객실 청소 차례 ── */

type Turn = { no: string; out: boolean; soon?: string; quiet?: string; todo: string[] };
const TURNS: Turn[] = [
  { no: '503', out: true, soon: '오후 3시에 손님이 와요', todo: ['침대보 갈기', '욕실 닦기', '아기 침대 놓기'] },
  { no: '501', out: false, todo: ['수건 갈기', '쓰레기 비우기'] },
  { no: '506', out: false, quiet: '방해하지 마세요', todo: ['수건 갈기'] },
];

/** 곧 손님이 올 방을 앞에 둔다. 방해하지 말라는 방은 두드리지 않고 다시 볼 때를 정한다. 걸린 시간은 재지 않는다. */
export function CleaningRound({ thumb = false }: P = {}) {
  const [did, setDid] = useState<string[]>([]);
  const [end, setEnd] = useState<string[]>([]);
  const [later, setLater] = useState<Record<string, string>>({});
  const [bad, setBad] = useState(false);
  const [note, setNote] = useState(false);
  const [text, setText] = useState('');
  const [told, setTold] = useState<Record<string, string>>({});
  const demo = useDemoState((s) => { setDid([]); setEnd(s === 'done' ? TURNS.map((t) => t.no) : s === 'quiet' ? ['503', '501'] : []); setLater({}); setBad(false); setNote(false); setText(''); setTold({}); });
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null), box = useRef<Box>(null);
  const left = TURNS.filter((t) => !end.includes(t.no)), t = left.find((x) => !later[x.no]) ?? left[0];
  const key = (x: string) => `${t.no}${x}`;
  const go = () => { if (t.todo.some((x) => !did.includes(key(x)))) { setBad(true); list.current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } setEnd([...end, t.no]); setBad(false); setNote(false); see(title); };
  const say = () => { if (!text.trim()) { setBad(true); box.current?.focus(); return; } setTold({ ...told, [t.no]: text.trim() }); setText(''); setNote(false); setBad(false); see(title); };
  const calm = t && t.quiet && !later[t.no];
  return (
    <States demo={demo} thumb={thumb} more={{ quiet: '방해하지 마세요', done: '모두 마침' }} show={{ empty: <Message heading="청소할 방" icon="wash" title="아직 맡은 방이 없어요" text="방이 정해지면 알려 드려요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`5층, 남은 방 ${left.length}개`} title={!t ? '맡은 방을 모두 마쳤어요' : calm ? `${t.no}호는 두드리지 말아 주세요` : `다음은 ${t.no}호`} sub={!t ? '수고하셨어요' : calm ? '"방해하지 마세요"가 켜져 있어요' : later[t.no] ? `${later[t.no]}에 다시 보기로 한 방이에요` : t.soon ?? (t.out ? '손님이 나갔어요' : '이어 묵는 손님이에요. 물건은 옮기지 말아 주세요')} />
        <Off demo={demo} text="표시한 것은 기기에 남아요. 이어지면 저절로 올라가요." />
        {t && !calm && <>
          {told[t.no] && <Line icon="handyman">알렸어요: {told[t.no]}</Line>}
          <ul ref={list} className="ai-list">{t.todo.map((x) => <li key={x}>{thumb ? <span className="ai-grow"><b>{x}</b></span> : <Check on={did.includes(key(x))} onFlip={() => { setDid(flip(did, key(x))); setBad(false); }} title={x} />}</li>)}</ul>
          {bad && !note && <small className="cr-warn">아직 표시하지 않은 것이 있어요</small>}
          {!thumb && (note ? <div className="ai-box fa-form"><Field label={`${t.no}호에 무슨 일이 있나요?`} at={box} value={text} onChange={(v) => { setText(v); setBad(false); }} hint="예: 등이 안 켜져요, 우산이 있어요" err={bad && '무슨 일인지 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={say}>알리기</button><button className="wc-btn is-text" onClick={() => { setNote(false); setBad(false); see(title); }}>그만두기</button></div></div>
            : <div className="wc-row"><button className="wc-btn is-filled" aria-label={`${t.no}호, 다 했어요`} onClick={go}>다 했어요</button><button className="wc-btn is-outline" aria-label={`${t.no}호, 문제 알리기`} onClick={() => { setNote(true); setBad(false); see(box); }}>문제 알리기</button></div>)}
        </>}
        {calm && !thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setLater({ ...later, [t.no]: '오후 2시 30분' }); see(title); }}>오후 2시 30분에 다시 보기</button><button className="wc-btn is-outline" onClick={() => { setEnd([...end, t.no]); see(title); }}>오늘은 문 앞에 수건만 두기</button></div>}
        {left.length > 1 && <section><h4>그다음</h4><ul className="ai-list">{left.filter((x) => x !== t).map((x) => <li key={x.no}><span className="ai-grow"><b>{x.no}호</b><small>{later[x.no] ? `${later[x.no]}에 다시 봐요` : x.quiet ?? x.soon ?? (x.out ? '손님이 나갔어요' : '이어 묵어요')}</small></span></li>)}</ul></section>}
        <Say thumb={thumb}>{t ? '' : '모두 마쳤어요.'}</Say>
      </div>
    </States>
  );
}

/* ── 손님 부탁 ── */

type Thing = { id: string; t: string; cost: number; most: number };
const THINGS: Thing[] = [{ id: 'towel', t: '수건', cost: 0, most: 6 }, { id: 'water', t: '물', cost: 0, most: 4 }, { id: 'pillow', t: '베개', cost: 0, most: 3 }, { id: 'brush', t: '칫솔', cost: 1500, most: 4 }];
const WALK = ['보냄', '받음', '가는 중', '문 앞에 둠'];

/** 돈이 드는 것은 보내기 전에 값을 쓴다. 보낸 뒤에는 어디까지 왔는지와 새 때를 보인다. 급한 일은 전화로 이끈다. */
export function GuestRequest({ thumb = false }: P = {}) {
  const [n, setN] = useState<Record<string, number>>({});
  const [door, setDoor] = useState(true);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState(1);
  const [off, setOff] = useState(false);
  const demo = useDemoState((s) => { setN(s === 'normal' || s === 'empty' ? {} : { towel: 2, brush: 1 }); setDoor(true); setBad(false); setOff(false); setStep(s === 'late' ? 2 : 1); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const send = useSend(demo, title);
  const sent = send.done || demo.is('late'), pick = THINGS.filter((t) => n[t.id]), sum = pick.reduce((a, t) => a + t.cost * n[t.id], 0);
  const add = (t: Thing, d: number) => { const v = (n[t.id] ?? 0) + d; if (v >= 0 && v <= t.most) { setN({ ...n, [t.id]: v }); setBad(false); } };
  const go = () => { if (!pick.length) { setBad(true); list.current?.querySelectorAll<HTMLElement>('button')[1]?.focus(); return; } setOff(false); setStep(1); send.go(); };
  const clear = () => { demo.back(); setN({}); setOff(true); send.reset(); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '늦어짐' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="이 방에서 부탁하기" title={sent ? (demo.is('late') ? '오후 9시 10분쯤 도착해요' : '오후 8시 50분쯤 도착해요') : '무엇이 필요하세요?'} sub={sent ? (demo.is('late') ? '20분 늦어졌어요. 기다리게 해서 미안해요' : pick.map((t) => `${t.t} ${n[t.id]}개`).join(', ')) : '밤 11시까지 가져다드려요'} />
        <Off demo={demo} text="방 전화 0번을 눌러 부탁할 수 있어요." />
        {off && !sent && <Line icon="undo">부탁을 거뒀어요</Line>}
        {!sent ? <><ul ref={list} className="ai-list">{THINGS.map((t) => <li key={t.id} className="lv-wrap"><span className="ai-grow"><b>{t.t}</b><small>{t.cost ? `하나에 ${won(t.cost)}` : '돈이 들지 않아요'}</small></span>{!thumb && <span className="yd-count">{([['줄이기', -1, 'remove'], ['늘리기', 1, 'add']] as const).map(([w, d, icon], i) => <span key={w} className="yd-count">{i === 1 && <output>{n[t.id] ?? 0}개</output>}<button className="wc-icon-btn" aria-label={`${t.t} ${n[t.id] ?? 0}개, ${w}`} aria-disabled={(n[t.id] ?? 0) + d < 0 || (n[t.id] ?? 0) + d > t.most || undefined} onClick={() => add(t, d)}><Icon name={icon} size={20} /></button></span>)}</span>}</li>)}</ul>
          {bad && <small className="cr-warn">필요한 것을 하나라도 골라 주세요</small>}
          {!thumb && <><Check on={door} onFlip={() => setDoor(!door)} title="문 앞에 두기" note={door ? '두드리지 않고 두고 가요' : '두드리고 직접 드려요'} />{sum > 0 && <Line icon="paid">{josa(won(sum), '이/가')} 방 계산서에 더해져요</Line>}{send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요. 방 전화 0번으로도 부탁할 수 있어요." />}<Go send={send} demo={demo} label={sum ? `${won(sum)}, 부탁하기` : '부탁하기'} busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        </> : <><ol className="ho-walk">{WALK.map((w, i) => <li key={w} data-on={i <= step ? '' : undefined} aria-current={i === step ? 'step' : undefined}><Icon name={i < step ? 'check' : i === step ? 'arrow_forward' : 'schedule'} size={20} />{w}</li>)}</ol>{!thumb && (step < 2 ? <button className="wc-btn is-outline tw-start" onClick={clear}>부탁 거두기</button> : <Line icon="info">이미 가고 있어서 거둘 수 없어요. 필요 없으면 문 앞에서 돌려주세요</Line>)}</>}
        {!thumb && <Line icon="call">아프거나 불이 났으면 이 화면 대신 방 전화 0번이나 119로 전화해 주세요</Line>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 방 옮기기 ── */

type To = { no: string; bed: string; view: string; diff: number; ready: boolean };
const NOW = { no: '407', bed: '침대 하나', view: '길 쪽', diff: 0 };
const TOS: To[] = [{ no: '612', bed: '침대 하나', view: '산 쪽', diff: 0, ready: true }, { no: '803', bed: '침대 둘', view: '산 쪽', diff: 20000, ready: true }, { no: '410', bed: '침대 하나', view: '길 쪽', diff: 0, ready: false }];

/** 지금 방과 새 방에서 다른 것만 표시한다. 호텔 탓이면 더 받지 않는 것이 처음 값이다. 옮긴 뒤 할 일까지 닫는다. */
export function RoomMove({ thumb = false }: P = {}) {
  const [why, setWhy] = useState('hotel');
  const [to, setTo] = useState('');
  const [ok, setOk] = useState(false);
  const [bad, setBad] = useState('');
  const [did, setDid] = useState<string[]>([]);
  const demo = useDemoState((s) => { setWhy(s === 'extra' ? 'want' : 'hotel'); setTo(s === 'extra' ? '803' : s === 'failed' ? '612' : ''); setOk(s === 'failed'); setBad(''); setDid([]); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLFieldSetElement>(null), b = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const t = TOS.find((x) => x.no === to), cost = t && why === 'want' ? t.diff : 0;
  const AFTER = [`${NOW.no}호 열쇠를 돌려받았어요`, `${NOW.no}호에 남은 짐이 없어요`, `${josa(`${NOW.no}호`, '을/를')} 청소할 방에 넣었어요`];
  const go = () => { if (!t) { setBad('to'); first(a); return; } if (!ok) { setBad('ok'); b.current?.querySelector<HTMLElement>('input')?.focus(); return; } send.go(); };
  const rows: [string, string, string][] = t ? [['침대', NOW.bed, t.bed], ['창밖', NOW.view, t.view], ['하룻밤 더 낼 돈', '0원', won(cost)]] : [];
  return (
    <States demo={demo} thumb={thumb} more={{ extra: '돈이 더 듦' }} show={{ empty: <Message heading="방 옮기기" icon="hotel" title="옮길 수 있는 방이 없어요" text="오후 3시에 한 번 더 봐 주세요. 급하면 가까운 호텔을 알아볼 수 있어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={send.done ? '옮긴 때 오후 1시 25분' : `지금 ${NOW.no}호, 남은 밤 2일`} title={send.done ? (did.length === 3 ? '방 옮기기를 모두 마쳤어요' : `${to}호로 옮겼어요. 남은 일 ${3 - did.length}가지`) : '어느 방으로 옮길까요?'} sub={send.done ? `${NOW.no}호 열쇠는 이제 열리지 않아요` : '더운물이 안 나온다고 했어요'} />
        <Off demo={demo} text="방은 이어진 뒤에 바꿀 수 있어요." />
        {!send.done ? <>
          {!thumb && <Choose legend="옮기는 까닭" on={why} onPick={setWhy} ways={[{ k: 'hotel', title: '호텔 쪽 문제', note: '더 좋은 방이어도 돈을 더 받지 않아요' }, { k: 'want', title: '손님이 바라서', note: '방값이 다르면 그만큼 더 내요' }]} />}
          <Choose legend="새 방" area={a} on={to} onPick={(k) => { setTo(k); setOk(false); setBad(''); }} err={bad === 'to' && '새 방을 골라 주세요'} ways={TOS.map((x) => ({ k: x.no, off: !x.ready, title: `${x.no}호, ${x.bed}`, note: x.ready ? x.view : '청소 중이라 오후 3시부터 돼요' }))} />
          {t && <><table className="yd-table"><thead><tr><th scope="col">무엇</th><th scope="col">{NOW.no}호</th><th scope="col">{t.no}호</th></tr></thead><tbody>{rows.map(([k, x, y]) => <tr key={k}><th scope="row">{k}</th><td>{x}</td><td>{x === y ? y : <b>{y} (다름)</b>}</td></tr>)}</tbody></table><Line icon="check">아침밥, 받은 부탁, 방에 단 돈은 새 방으로 따라가요</Line></>}
          {t && !thumb && <><div ref={b}><Check on={ok} onFlip={() => { setOk(!ok); setBad(''); }} title={cost ? `손님이 하룻밤 ${won(cost)} 더 내는 것에 좋다고 했어요` : '손님이 이 방이 좋다고 했어요'} />{bad === 'ok' && <small className="cr-warn">손님에게 물어보고 표시해 주세요</small>}</div></>}
          {send.failed && <Notice title="옮기지 못했어요" text={`손님은 아직 ${NOW.no}호로 되어 있어요.`} />}
          {!thumb && <Go send={send} demo={demo} label={t ? `${t.no}호로 옮기기` : '옮기기'} busy="옮기는 중" again="다시 하기" onGo={go} />}
        </> : <ul className="ai-list">{AFTER.map((x) => <li key={x}><Check on={did.includes(x)} onFlip={() => setDid(flip(did, x))} title={x} /></li>)}</ul>}
        <Say thumb={thumb}>{send.busy ? '옮기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 머문 값 계산서 ── */

type Cost = { id: string; day: string; t: string; n: number };
const COSTS: Cost[] = [{ id: 'r1', day: '12월 26일 토요일', t: '방값', n: 120000 }, { id: 'b1', day: '12월 26일 토요일', t: '냉장고 음료', n: 6000 }, { id: 'r2', day: '12월 27일 일요일', t: '방값', n: 95000 }, { id: 'd2', day: '12월 27일 일요일', t: '저녁밥', n: 38000 }];

/** 날마다 쓴 것을 보인다. 모르는 돈은 그 줄에서 묻고, 묻는 동안 빼고 낸다. 맡아 둔 돈은 낸 돈과 가른다. */
export function GuestFolio({ thumb = false, held = 50000, before = 120000 }: P & { /** 카드에 맡아 둔 돈 */ held?: number; /** 먼저 낸 돈 */ before?: number } = {}) {
  const [ask, setAsk] = useState<string[]>([]);
  const [split, setSplit] = useState(false);
  const [show, setShow] = useState(true);
  const demo = useDemoState((s) => { setAsk(s === 'asked' ? ['b1'] : []); setSplit(s === 'split'); setShow(true); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const all = COSTS.filter((c) => !ask.includes(c.id)).reduce((a, c) => a + c.n, 0), due = all - before, room = COSTS.filter((c) => c.t === '방값').reduce((a, c) => a + c.n, 0) - before, mine = split ? due - room : due;
  const byDay = [...new Set(COSTS.map((c) => c.day))];
  return (
    <States demo={demo} thumb={thumb} more={{ asked: '물어보는 돈 있음', split: '나눠 내기' }} show={{ loading: <Loading what="계산서" title="머문 값" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} big={!send.done} over={send.done ? '12월 28일 오전 10시 40분' : show ? '407호, 김가온 님, 2일 밤' : '이름과 방 번호를 가렸어요'} title={send.done ? '냈어요' : `낼 돈 ${won(mine)}`} sub={send.done ? `${won(mine)}. 영수증은 전자우편으로 갔어요` : split ? `회사가 내는 방값 ${won(room)}은 빼고 셌어요` : undefined} />
        <Off demo={demo} text="오전 10시에 받아 둔 계산서예요. 이어지면 낼 수 있어요." />
        {!thumb && !send.done && <Check sw on={!show} onFlip={() => setShow(!show)} title="이름과 방 번호 가리기" note="화면을 돌려 보여 줄 때 켜 주세요" />}
        {byDay.map((d) => <section key={d}><h4>{d}</h4><ul className="ai-list">{COSTS.filter((c) => c.day === d).map((c) => <li key={c.id} className="lv-wrap"><span className="ai-grow"><b>{c.t}</b>{ask.includes(c.id) && <small>물어보는 중. 지금 낼 돈에서 뺐어요</small>}</span><span>{won(c.n)}</span>{!thumb && !send.done && c.t !== '방값' && <button className="wc-btn is-text" aria-pressed={ask.includes(c.id)} aria-label={`${c.t} ${won(c.n)}, 이건 모르는 돈이에요`} disabled={demo.is('offline')} onClick={() => setAsk(flip(ask, c.id))}>모르는 돈이에요</button>}</li>)}</ul></section>)}
        <dl className="yd-bill"><div><dt>쓴 돈</dt><dd>{won(all)}</dd></div><div><dt>먼저 낸 돈</dt><dd aria-label={`빼기 ${won(before)}`}>−{won(before)}</dd></div>{split && <div><dt>회사가 내는 방값</dt><dd aria-label={`빼기 ${won(room)}`}>−{won(room)}</dd></div>}<div><dt>낼 돈</dt><dd>{won(mine)}</dd></div></dl>
        <Line icon="lock">카드에 맡아 둔 {won(held)}은 낸 돈이 아니에요. 나간 뒤 3~5일 안에 풀려요</Line>
        {!thumb && !send.done && <><Check on={split} onFlip={() => setSplit(!split)} title="방값은 회사가 내요" note="영수증도 두 장으로 나눠요" />{!!ask.length && <Line icon="help">물어본 것은 확인하고 전화로 알려 드려요. 지금 나가도 돼요</Line>}{send.failed && <Notice title="내지 못했어요" text="돈은 나가지 않았어요. 다른 카드로도 낼 수 있어요." />}<Go send={send} demo={demo} label={`${won(mine)} 내기`} busy="내는 중" again="다시 내기" onGo={() => send.go()} /></>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : `낼 돈 ${won(mine)}`}</Say>
      </div>
    </States>
  );
}

/* ── 아침밥 손님 세기 ── */

type Eat = { no: string; stay: number; in: boolean; came: number; no2?: string };
const EATS: Eat[] = [{ no: '501', stay: 2, in: true, came: 0 }, { no: '506', stay: 1, in: false, came: 0 }, { no: '407', stay: 2, in: true, came: 0, no2: '땅콩을 못 먹는다고 알려 주셨어요' }, { no: '409', stay: 1, in: true, came: 1 }];

/** 방에 몇 명이 묵고 몇 명이 왔는지 함께 쓴다. 밥이 들어 있지 않거나 더 온 사람은 막지 않고 값을 알린다. */
export function BreakfastCount({ thumb = false, price = 15000 }: P & { /** 따로 낼 때 한 사람 값 */ price?: number } = {}) {
  const [eats, setEats] = useState(EATS);
  const [other, setOther] = useState(38);
  const [q, setQ] = useState('');
  const [n, setN] = useState('');
  const [bad, setBad] = useState('');
  const [told, setTold] = useState('');
  const [was, setWas] = useState<Eat[] | null>(null);
  const demo = useDemoState((s) => { setEats(EATS); setOther(s === 'end' ? 57 : 38); setQ(s === 'paid' ? '506' : s === 'allergy' ? '407' : ''); setN(''); setBad(''); setTold(''); setWas(null); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), cnt = useRef<Box>(null);
  const plan = 62, came = other + eats.reduce((a, e) => a + e.came, 0), e = eats.find((x) => x.no === q.trim());
  const more = num(n), extra = e ? (e.in ? Math.max(0, e.came + more - e.stay) : more) : 0;
  const go = () => { if (!e) { setBad('no'); box.current?.focus(); return; } if (!more || more > 20) { setBad('n'); cnt.current?.focus(); return; } setWas(eats); setEats(eats.map((x) => (x.no === e.no ? { ...x, came: x.came + more } : x))); setTold(`${e.no}호 ${more}명, 모두 ${came + more}명 왔어요${extra ? `. ${won(extra * price)}은 방 계산서에 더했어요` : ''}`); setQ(''); setN(''); setBad(''); see(box); };
  return (
    <States demo={demo} thumb={thumb} more={{ paid: '밥이 안 든 방', allergy: '못 먹는 것 있음', end: '끝날 때' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} big over={demo.is('end') ? '아침밥, 오전 9시 40분. 10시에 끝나요' : '아침밥, 오전 8시 10분. 10시까지'} title={`${came}명 왔어요`} sub={came < plan ? `${plan - came}명이 더 올 수 있어요` : '먹기로 한 손님이 모두 왔어요'} />
        <Off demo={demo} text="센 수는 기기에 남아요. 이어지면 올라가요." />
        <Meter name="온 손님" text={`${plan}명 가운데 ${came}명`} parts={[Math.min(came, plan)]} all={plan} />
        {told && <Line icon="check">{told}</Line>}
        {was && !thumb && <button className="wc-btn is-text tw-start" onClick={() => { setEats(was); setWas(null); setTold('방금 센 것을 뺐어요'); see(box); }}>방금 센 것 빼기</button>}
        {!thumb && <div className="ai-box fa-form"><div className="yd-two ho-two"><Field label="방 번호" at={box} short value={q} onChange={(v) => { setQ(v.replace(/\D/g, '').slice(0, 4)); setBad(''); setTold(''); setWas(null); }} err={bad === 'no' && '묵고 있는 방이 아니에요. 번호를 다시 물어봐 주세요'} hint="예: 501, 506, 407" /><Field label="몇 명이 왔나요?" at={cnt} unit="명" value={n} onChange={(v) => { setN(v); setBad(''); }} err={bad === 'n' && '1명부터 20명까지 써 주세요'} /></div>
          {e && <><Line icon={e.in ? 'restaurant' : 'paid'}>{e.in ? `${e.stay}명 묵고 ${e.came}명 왔어요. 밥이 들어 있어요` : `밥이 들어 있지 않아요. 한 사람에 ${won(price)}이에요`}</Line>{e.no2 && <Line icon="info">{e.no2}. 음식에 든 것은 주방에 물어봐 주세요</Line>}{extra > 0 && <Line icon="paid">{e.in ? `${extra}명이 더 왔어요. ` : ''}{won(extra * price)}을 받아요. 손님에게 조용히 알려 주세요</Line>}</>}
          <button className="wc-btn is-filled tw-start" onClick={go}>{extra ? '값을 알리고 세기' : '세기'}</button></div>}
        {came < plan && demo.is('end') && <Line icon="restaurant">남은 {plan - came}명은 안 올 수도 있어요. 음식을 새로 만들기 전에 한 번 봐 주세요</Line>}
        <Say thumb={thumb}>{told}</Say>
      </div>
    </States>
  );
}

/* ── 두고 간 물건 ── */

type Lost = { id: string; t: string; at: string; day: string; keep: string; hint: string; s: 'kept' | 'back'; /** 돌려준 날 */ end?: string };
const LOSTS: Lost[] = [{ id: 'u', t: '우산', at: '로비 의자', day: '12월 26일', keep: '선반 2', hint: '검은색, 손잡이가 나무', s: 'kept' }, { id: 'w', t: '지갑', at: '식당', day: '12월 27일', keep: '금고', hint: '갈색, 안은 열지 않음', s: 'kept' }, { id: 'c', t: '충전기', at: '객실', day: '12월 20일', keep: '선반 1', hint: '흰색, 긴 줄', s: 'back', end: '12월 23일' }];

/** 찾는 사람에게 사진을 보이지 않고 생김새를 말하게 한다. 돌려주거나 넘긴 것도 지우지 않는다. */
export function LostFound({ thumb = false }: P = {}) {
  const [list, setList] = useState(LOSTS);
  const [on, setOn] = useState('');
  const [way, setWay] = useState('');
  const [bad, setBad] = useState('');
  const [add, setAdd] = useState(false);
  const [f, setF] = useState({ t: '', at: '', hint: '' });
  const [told, setTold] = useState('');
  const demo = useDemoState((s) => { setList(s === 'none' ? LOSTS.slice(2) : LOSTS); setOn(''); setWay(''); setBad(''); setAdd(false); setF({ t: '', at: '', hint: '' }); setTold(''); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const kept = list.filter((x) => x.s === 'kept');
  const put = (x: Lost) => { if (!way) { setBad('way'); first(area); return; } if (way === 'no') { setOn(''); setTold('다른 물건이에요. 찾는 분의 연락처를 받아 두면 나오는 대로 알려 드릴 수 있어요'); see(title); return; } setList(list.map((y) => (y.id === x.id ? { ...y, s: 'back' } : y))); setOn(''); setTold(`${josa(x.t, '을/를')} 돌려줬어요`); see(title); };
  const save = () => { const m = !f.t.trim() ? 't' : !f.at.trim() ? 'at' : ''; setBad(m); if (m) { (m === 't' ? a : b).current?.focus(); return; } setList([{ id: `n${list.length}`, t: f.t.trim(), at: f.at.trim(), day: '12월 28일', keep: '선반 2', hint: f.hint.trim() || '아직 안 씀', s: 'kept' }, ...list]); setAdd(false); setF({ t: '', at: '', hint: '' }); setTold(`${josa(f.t.trim(), '을/를')} 맡았어요`); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '맡은 것 없음' }} show={{ loading: <Loading what="물건" title="두고 간 물건" />, offline: null, error: <LoadError what="물건을" heading="두고 간 물건" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="두고 간 물건" title={kept.length ? `맡아 둔 물건 ${kept.length}개` : '맡아 둔 물건이 없어요'} sub="맡는 기한은 호텔이 정한 14일이에요. 지나면 경찰서에 넘겨요" />
        <Off demo={demo} text="넣은 것은 기기에 남아요. 이어지면 다른 안내대에도 보여요." />
        {told && <Line icon="check">{told}</Line>}
        {!thumb && (add ? <div className="ai-box fa-form"><Field label="무엇인가요?" at={a} value={f.t} onChange={(v) => { setF({ ...f, t: v }); setBad(''); }} err={bad === 't' && '물건 이름을 써 주세요'} /><Field label="어디서 찾았나요?" at={b} value={f.at} onChange={(v) => { setF({ ...f, at: v }); setBad(''); }} err={bad === 'at' && '찾은 곳을 써 주세요'} /><Field label="생김새" value={f.hint} onChange={(v) => setF({ ...f, hint: v })} hint="주인을 확인할 때 물어볼 것. 지갑과 전화는 안을 보지 말고 봉투에 넣어 주세요" /><div className="wc-row"><button className="wc-btn is-filled" onClick={save}>맡아 두기</button><button className="wc-btn is-text" onClick={() => { setAdd(false); setBad(''); see(title); }}>그만두기</button></div></div> : <button className="wc-btn is-outline tw-start" onClick={() => { setAdd(true); setOn(''); setTold(''); see(a); }}>찾은 물건 넣기</button>)}
        <ul className="ai-list">{[...kept, ...list.filter((x) => x.s !== 'kept')].map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.t}</b><small>{x.day}, {x.at}. {x.s === 'kept' ? x.keep : `${x.end ?? '12월 28일'}에 주인이 찾아갔어요`}</small></span><Mark state={x.s === 'kept' ? undefined : 'ok'} icon={x.s === 'kept' ? 'inventory_2' : 'check'}>{x.s === 'kept' ? '맡아 둠' : '돌려줌'}</Mark>
          {!thumb && x.s === 'kept' && on !== x.id && <button className="wc-btn is-outline" aria-label={`${x.t}, 주인이 왔어요`} onClick={() => { setOn(x.id); setWay(''); setBad(''); setAdd(false); setTold(''); setTimeout(() => first(area)); }}>주인이 왔어요</button>}
          {!thumb && on === x.id && <div className="ai-box fa-form of-wide"><Line icon="visibility_off">사진을 먼저 보이지 말고 생김새를 말해 달라고 해 주세요</Line><Kv rows={[['적어 둔 생김새', x.hint]]} /><Choose legend="말한 것과 같나요?" area={area} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '같은지 골라 주세요'} ways={[{ k: 'yes', title: '같아요' }, { k: 'no', title: '달라요' }]} /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => put(x)}>{way === 'no' ? '주지 않고 닫기' : '돌려주기'}</button><button className="wc-btn is-text" onClick={() => { setOn(''); see(title); }}>그만두기</button></div></div>}</li>)}</ul>
        <Say thumb={thumb}>{told}</Say>
      </div>
    </States>
  );
}

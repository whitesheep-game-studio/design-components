import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { useSend } from './send';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './theater.css';

/*
 * WSDS 1.37.0 영화관·공연장 8종.
 * 작품과 관, 사람은 지어낸 예시다. 화면은 적고 말하는 것을 돕고, 문과 불과 영사기는 사람이 움직인다. 실제로 전화를 걸지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);

/* ── 상영 현황판 ── */

type Hall = { id: string; t: string; show: string; at: string; s: 'stopped' | 'late' | 'ready' | 'clean' | 'enter' | 'play'; note: string; told?: boolean };
const HALLS: Hall[] = [
  { id: 'c', t: '3관', show: '별을 세는 아이', at: '14:20 ~ 16:05', s: 'late', note: '앞 회차가 늦게 끝났어요. 14:35에 시작해요' },
  { id: 'a', t: '1관', show: '바다 건너 편지', at: '14:30 ~ 16:40', s: 'ready', note: '치우기를 마쳤어요' },
  { id: 'b', t: '2관', show: '겨울 자전거', at: '14:50 ~ 16:30', s: 'clean', note: '치우는 중이에요. 마치면 입장할 수 있어요' },
  { id: 'd', t: '4관', show: '고양이 역장', at: '13:10 ~ 14:55', s: 'play', note: '25분 뒤에 끝나요' },
];
const hallMark = (h: Hall) => (h.s === 'stopped' ? <Mark state="bad" icon="pause">멈춤</Mark> : h.s === 'late' ? <Mark state="warn" icon="schedule">15분 늦음</Mark> : h.s === 'ready' ? <Mark state="ok" icon="check">입장할 수 있음</Mark> : h.s === 'clean' ? <Mark icon="schedule">치우는 중</Mark> : h.s === 'enter' ? <Mark icon="meeting_room">입장 중</Mark> : <Mark icon="play_arrow">상영 중</Mark>);
const need = (h: Hall) => h.s === 'stopped' || h.s === 'ready' || (h.s === 'late' && !h.told);

/** 손이 필요한 관을 맨 위에 둔다. 치우는 중인 관에는 입장 버튼이 없다. */
export function ShowBoard({ thumb = false }: P = {}) {
  const [halls, setHalls] = useState(HALLS);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setHalls(s === 'stopped' ? HALLS.map((h) => (h.id === 'd' ? { ...h, s: 'stopped' as const, note: '14:28에 영상이 멈췄어요. 언제 다시 할지 몰라요' } : h)) : s === 'calm' ? HALLS.map((h) => (h.id === 'c' ? { ...h, told: true } : h.id === 'a' ? { ...h, s: 'enter' as const, note: '손님이 들어가고 있어요' } : h)) : HALLS); setSay(''); });
  const put = (id: string, p: Partial<Hall>, m: string) => { setHalls(halls.map((h) => (h.id === id ? { ...h, ...p } : h))); setSay(m); see(title); };
  const rank = (h: Hall) => (h.s === 'stopped' ? 0 : need(h) ? 1 : 2), rows = [...halls].sort((a, b) => rank(a) - rank(b)), n = halls.filter(need).length;
  return (
    <States demo={demo} thumb={thumb} more={{ stopped: '멈춘 관 있음', calm: '손댈 관 없음' }} show={{ loading: <Loading what="오늘 회차" title="상영 현황판" />, empty: <Message heading="상영 현황판" icon="movie" title="오늘은 회차가 없어요" text="다음 회차는 내일 오전 10시예요." />, offline: null, error: <LoadError what="오늘 회차를" heading="상영 현황판" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="새봄극장, 오후 2시 30분" title={n ? `손이 필요한 관 ${n}곳` : '지금 손댈 관은 없어요'} sub="먼저 볼 관부터 놓았어요" />
        <Off demo={demo} text="오후 2시 30분에 본 모습이에요. 지금과 다를 수 있어요." />
        <ul className="th-halls">{(thumb ? rows.slice(0, 2) : rows).map((h) => <li key={h.id} data-s={h.s === 'stopped' ? 'bad' : h.s === 'late' && !h.told ? 'warn' : undefined}>
          <div className="dk-top"><h4>{h.t}</h4>{hallMark(h)}</div><p><b>{h.show}</b></p><p className="wc-muted">{h.at}</p><p>{h.note}</p>
          {h.s === 'late' && <p className="wc-muted">{h.told ? '손님에게 알렸어요' : '손님에게 아직 알리지 않았어요'}</p>}
          {!thumb && !demo.is('offline') && (h.s === 'ready' ? <button className="wc-btn is-outline tw-start" aria-label={`${h.t}, 입장 시작하기`} onClick={() => put(h.id, { s: 'enter', note: '손님이 들어가고 있어요' }, `${h.t} 입장을 시작했어요`)}>입장 시작하기</button> : h.s === 'late' && !h.told ? <button className="wc-btn is-outline tw-start" aria-label={`${h.t}, 늦어진다고 알리기`} onClick={() => put(h.id, { told: true }, `${h.t} 손님에게 알렸어요`)}>늦어진다고 알리기</button> : null)}</li>)}</ul>
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 다음 회차 준비 ── */

const JOBS = [{ id: 'seat', t: '자리와 바닥', how: '줄마다 걸으며 봐요' }, { id: 'exit', t: '비상구 앞', how: '문 앞이 비었고 표시등이 켜져 있어야 해요' }, { id: 'screen', t: '화면과 소리', how: '시험 영상을 틀어 봐요' }];
const DID = '했어요', NOT = '못 했어요';
type Done = Record<string, { s: string; v: string }>;
const ALL: Done = Object.fromEntries(JOBS.map((j) => [j.id, { s: DID, v: '' }]));

/** 볼 것마다 하나씩 고른다. 하나라도 못 했으면 입장 대신 미뤄 달라고 알린다. */
export function HallTurnover({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Done>({});
  const [found, setFound] = useState<string[]>([]);
  const [thing, setThing] = useState('');
  const [seat, setSeat] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null), what = useRef<Box>(null), where = useRef<Box>(null);
  const demo = useDemoState((s) => { const hold = s === 'cannot' || s === 'held'; setGot(['ready', 'done', 'failed'].includes(s) ? ALL : hold ? { ...ALL, screen: { s: NOT, v: s === 'held' ? '왼쪽 소리가 안 나와요' : '' } } : {}); setFound(['ready', 'done', 'held'].includes(s) ? ['회색 목도리, F열 7번'] : []); setThing(''); setSeat(''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done', 'held');
  const left = JOBS.filter((j) => !got[j.id]).length, hold = JOBS.filter((j) => got[j.id]?.s === NOT);
  const put = (id: string, p: { s?: string; v?: string }) => { setGot({ ...got, [id]: { ...(got[id] ?? { s: '', v: '' }), ...p } }); setBad(''); };
  const add = () => { const m = !thing.trim() ? 'thing' : !seat.trim() ? 'where' : ''; setBad(m); if (m) { (m === 'thing' ? what : where).current?.focus(); return; } setFound([...found, `${thing.trim()}, ${seat.trim()}`]); setThing(''); setSeat(''); what.current?.focus(); };
  const go = () => { const m = JOBS.find((j) => !got[j.id] || (got[j.id].s === NOT && !got[j.id].v.trim())); if (m) { setBad(m.id); const li = box.current?.querySelector(`[data-id=${m.id}]`); (got[m.id] ? li?.querySelector('input') : li?.querySelector('button'))?.focus(); return; } send.go(); };
  const say = done ? (hold.length ? '입장을 미뤄 달라고 알렸어요' : '입장해도 된다고 알렸어요') : left ? `아직 보지 않은 것 ${left}가지` : hold.length ? '못 한 것이 있어요' : '세 가지를 모두 봤어요';
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '모두 함', cannot: '못 한 것 있음', done: '입장 알림', held: '미룸' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="2관, 14:50 겨울 자전거" title={say} sub={done ? '가람, 오후 2시 34분' : '14:40부터 손님이 들어와요. 덜 됐으면 늦춰도 돼요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 무전이나 전화로 알려 주세요." />
        <ul ref={box} className="ph-pairs">{JOBS.map((j) => { const g = got[j.id]; return <li key={j.id} data-id={j.id}>
          <div className="dk-top"><h4>{j.t}</h4>{!g ? <Mark icon="schedule">아직</Mark> : g.s === DID ? <Mark state="ok" icon="check">했어요</Mark> : <Mark state="warn" icon="priority_high">못 했어요</Mark>}</div>
          {done || thumb ? <p className="wc-muted">{g?.v || j.how}</p> : <><Chips legend={j.how} all={[DID, NOT]} on={[g?.s ?? '']} onPick={(s) => put(j.id, s === DID ? { s, v: '' } : { s })} err={bad === j.id && !g && '했는지 골라 주세요'} />
            {g?.s === NOT && <Field label={`${j.t}, 못 한 까닭`} value={g.v} onChange={(v) => put(j.id, { v })} err={bad === j.id && '무엇이 안 됐는지 써 주세요'} />}</>}</li>; })}</ul>
        <section className="ai-box fa-form"><h4>두고 간 물건</h4>
          {found.length ? <ul className="ai-list">{found.map((x) => <li key={x} className="lv-wrap"><span className="ai-grow"><b>{x}</b></span>{!thumb && !done && <button className="wc-btn is-text" aria-label={`${x}, 빼기`} onClick={() => { setFound(found.filter((y) => y !== x)); see(what); }}>빼기</button>}</li>)}</ul> : <p className="wc-muted">적은 것이 없어요</p>}
          {!thumb && !done && <div className="gg-hurt"><Field label="무엇인가요?" at={what} value={thing} onChange={(v) => { setThing(v); setBad(''); }} err={bad === 'thing' && '물건을 써 주세요'} /><Field label="어느 자리인가요?" at={where} value={seat} onChange={(v) => { setSeat(v); setBad(''); }} err={bad === 'where' && '자리를 써 주세요'} /><button className="wc-btn is-outline" onClick={add}><Icon name="add" size={20} />물건 더하기</button></div>}</section>
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>알리지 못했어요. 적은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={hold.length ? '입장을 미뤄 달라고 알리기' : '입장해도 된다고 알리기'} busy="알리는 중" again="다시 알리기" onGo={go} /></>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 고장 난 자리 막기 ── */

const FAULTS = ['접히지 않아요', '흔들려요', '젖었어요', '팔걸이가 빠졌어요'];
const SOLD = [{ id: 'x', t: '14:50 겨울 자전거', who: '두 분이 F열 11번과 12번을 샀어요', ways: [{ k: 'G11', title: 'G열 11번과 12번', note: '나란히 앉아요. 값이 같아요' }, { k: 'F14', title: 'F열 14번', note: '일행과 두 자리 떨어져요. 값이 같아요' }, { k: 'door', title: '입구에서 만나 정하기', note: '손님이 오면 함께 골라요' }] }, { id: 'y', t: '19:30 겨울 자전거', who: '한 분이 샀어요', ways: [{ k: 'E12', title: 'E열 12번', note: '한 줄 앞이에요. 값이 같아요' }, { k: 'B12', title: 'B열 12번', note: '더 싼 자리예요. 3,000원을 돌려드려요' }, { k: 'door', title: '입구에서 만나 정하기', note: '손님이 오면 함께 골라요' }] }];

/** 막으면 더 팔지 않는다. 이미 산 회차를 모두 보이고 하나씩 자리를 정한다. */
export function SeatFault({ thumb = false }: P = {}) {
  const [kind, setKind] = useState('');
  const [to, setTo] = useState<Record<string, string>>({});
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), kinds = useRef<HTMLFieldSetElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const end = s === 'done' || s === 'failed'; setKind(end || s === 'half' || s === 'none' ? FAULTS[0] : ''); setTo(end ? { x: 'G11', y: 'door' } : s === 'half' ? { x: 'G11' } : {}); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), sold = demo.is('none') ? [] : SOLD, left = sold.filter((x) => !to[x.id]);
  const go = () => { if (!kind) { setBad('kind'); kinds.current?.querySelector('button')?.focus(); return; } if (left.length) { setBad(left[0].id); box.current?.querySelector<HTMLElement>(`[data-id=${left[0].id}] input`)?.focus(); return; } send.go(); };
  const say = done ? 'F열 12번을 막았어요' : kind ? (left.length ? `자리를 정할 회차 ${left.length}개` : '이제 막을 수 있어요') : '어디가 고장 났나요?';
  return (
    <States demo={demo} thumb={thumb} more={{ half: '하나만 정함', none: '산 손님 없음', done: '막음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="2관, F열 12번" title={say} sub={done ? '고칠 때까지 이 자리는 팔지 않아요' : '막으면 고칠 때까지 이 자리를 팔지 않아요'} />
        <Off demo={demo} text="막을 수 없어요. 자리에 종이를 붙이고 매표소에 말해 주세요." />
        {done ? <Kv rows={[['고장', kind], ...sold.map((x) => [x.t, x.ways.find((w) => w.k === to[x.id])!.title] as [string, string])]} /> : <>
          <Chips legend="고장 모양" area={kinds} all={FAULTS} on={[kind]} onPick={(v) => { setKind(v); setBad(''); }} err={bad === 'kind' && '고장 모양을 골라 주세요'} />
          <section><h4>오늘 이 자리를 산 회차</h4>{sold.length ? <div ref={box} className="ph-pairs">{sold.slice(0, thumb ? 1 : 9).map((x) => <div key={x.id} data-id={x.id} className="fa-form"><p><b>{x.t}</b><br />{x.who}</p><Choose legend={`${x.t}, 바꿀 자리`} on={to[x.id] ?? ''} onPick={(k) => { setTo({ ...to, [x.id]: k }); setBad(''); }} ways={x.ways} err={bad === x.id && '자리를 하나 골라 주세요'} /></div>)}</div> : <p>산 손님이 없어요. 막기만 하면 돼요.</p>}</section></>}
        {done && sold.length > 0 && <Line icon="sms">바뀐 자리를 손님에게 글로 보냈어요. 입구에서도 한 번 더 말해 주세요</Line>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>막지 못했어요. 이 자리는 아직 팔리고 있어요</Line>}<Go send={send} demo={demo} label={sold.length ? '막고 손님에게 알리기' : '이 자리 막기'} busy="막는 중" again="다시 막기" onGo={go} /></>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 늦은 손님 들이기 ── */

type Late = { id: number; n: number; in?: boolean };

/** 지금 들어갈 수 있는지, 다음은 언제인지, 어디서 기다리는지를 함께 말한다. 늦은 까닭은 묻지 않는다. */
export function LateEntry({ thumb = false }: P = {}) {
  const [list, setList] = useState<Late[]>([{ id: 1, n: 2 }]);
  const [open, setOpen] = useState(false);
  const [n, setN] = useState('1명');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setList(s === 'empty' ? [] : [{ id: 1, n: 2 }]); setOpen(s === 'open'); setN('1명'); setSay(''); });
  const last = demo.is('last'), dark = demo.is('unknown'), wait = list.filter((x) => !x.in), sum = wait.reduce((a, x) => a + x.n, 0);
  const word = last ? '이제 들어갈 수 있는 때가 없어요' : open ? '지금 들어갈 수 있어요' : dark ? '들어갈 때를 아직 몰라요' : '8분쯤 뒤에 들어갈 수 있어요';
  return (
    <States demo={demo} thumb={thumb} more={{ open: '들어갈 때', unknown: '때를 모름', last: '더 못 들어감' }} show={{ empty: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="큰 무대, 유리 정원 1막" title={word} sub={last ? '2막은 처음부터 끝까지 이어져서 문을 열지 않아요' : open ? '박수가 끝나기 전까지 조용히 들어가요' : dark ? '무대 감독에게 물어보고 다시 말해 드려요' : '첫 노래가 끝나면 문을 열어요. 어림한 때예요'} />
        <Off demo={demo} text="때가 바뀌어도 모를 수 있어요. 무대 감독에게 무전으로 물어 주세요." />
        <Kv rows={last ? [['볼 수 있는 곳', '2층 로비 화면'], ['표', '매표소에서 다른 날을 물어볼 수 있어요']] : [['기다릴 곳', '2층 로비. 화면으로 무대를 볼 수 있어요'], ['먼저 앉을 자리', '문 옆 맨 뒷줄'], ['제자리로 가는 때', '쉬는 시간, 오후 8시 20분쯤']]} />
        {!last && <section className="ai-box fa-form"><h4>{sum ? `기다리는 손님 ${sum}명` : '기다리는 손님이 없어요'}</h4>
          {list.length > 0 && <ul className="ai-list">{list.map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.id}번째로 온 {x.n}명</b></span>{x.in ? <Mark state="ok" icon="check">들어갔어요</Mark> : open && !thumb ? <button className="wc-btn is-outline" aria-label={`${x.id}번째로 온 ${x.n}명, 들여보내기`} onClick={() => { setList(list.map((y) => (y.id === x.id ? { ...y, in: true } : y))); setSay(`${x.n}명이 들어갔어요`); see(title); }}>들여보내기</button> : <Mark icon="schedule">기다려요</Mark>}</li>)}</ul>}
          {!thumb && <><Chips legend="새로 온 손님" all={['1명', '2명', '3명', '4명']} on={[n]} onPick={setN} /><button className="wc-btn is-outline tw-start" onClick={() => { setList([...list, { id: list.length + 1, n: Number(n[0]) }]); setSay(`${josa(n, '을/를')} 더했어요. 기다리는 손님 ${sum + Number(n[0])}명`); }}><Icon name="add" size={20} />기다리는 손님 더하기</button></>}</section>}
        {!open && !last && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setOpen(true); see(title); }}>무대 감독이 들어가도 된다고 했어요</button>}
        {open && !thumb && <button className="wc-btn is-text tw-start" onClick={() => { setOpen(false); see(title); }}>문 닫기. 다음 때를 기다려요</button>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 상영이 멈췄을 때 ── */

const OUT = '연기가 보여 상영을 멈췄습니다. 짐은 두고 왼쪽 문으로 걸어서 나가 주세요. 승강기는 타지 마세요.';
const WHYS: Record<string, string> = { '영상이 안 나와요': '영상이 나오지 않아 상영을 멈췄습니다. 고치고 있습니다. 10분 안에 다시 말씀드리겠습니다.', '소리가 안 나와요': '소리가 나오지 않아 상영을 멈췄습니다. 고치고 있습니다. 10분 안에 다시 말씀드리겠습니다.', '아픈 분이 있어요': '도움이 필요한 분이 있어 상영을 잠시 멈췄습니다. 자리에 앉아 통로를 비워 주세요. 10분 안에 다시 말씀드리겠습니다.', '까닭을 몰라요': '상영을 멈췄습니다. 까닭은 아직 모릅니다. 알아보고 10분 안에 다시 말씀드리겠습니다.' }, FIRE = '연기나 불이 보여요';
const SHORT: Record<string, string> = { '영상이 안 나와요': '영상이 안 나옴', '소리가 안 나와요': '소리가 안 나옴', '아픈 분이 있어요': '아픈 분이 있음', '까닭을 몰라요': '아직 모름' };

/** 까닭을 고르면 읽을 말을 크게 보인다. 말한 뒤에만 다시 시작하거나 그만한다. */
export function ShowStop({ thumb = false, rule = '표 값을 돌려받거나 다른 회차로 바꿀 수 있어요' }: P & { /** 돌려주는 규칙. 앱이 지금 약관에서 받아 넣는다 */ rule?: string } = {}) {
  const [why, setWhy] = useState('');
  const [step, setStep] = useState<'stop' | 'told' | 'again' | 'end'>('stop');
  const [call, setCall] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), kinds = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setWhy(s === 'normal' || s === 'offline' ? '' : s === 'fire' ? FIRE : s === 'dark' ? '까닭을 몰라요' : '영상이 안 나와요'); setStep(s === 'told' ? 'told' : s === 'again' ? 'again' : s === 'end' ? 'end' : 'stop'); setCall(false); setBad(false); });
  const move = (s: typeof step) => { setStep(s); see(title); }, fire = why === FIRE, live = step === 'stop' || step === 'told';
  const say = step === 'again' ? '다시 시작했어요' : step === 'end' ? '오늘 상영을 그만했어요' : fire ? '먼저 119예요. 그리고 관을 비워요' : step === 'told' ? '손님에게 말했어요' : '4관이 멈췄어요';
  return (
    <States demo={demo} thumb={thumb} more={{ words: '읽을 말', dark: '까닭 모름', fire: '연기나 불', told: '말함', again: '다시 시작', end: '그만함' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="4관, 고양이 역장" title={say} sub={step === 'again' ? '오후 2시 46분, 멈춘 곳 조금 앞에서 이어요. 18분 멈췄어요' : step === 'end' ? '오후 2시 50분' : step === 'told' ? '오후 2시 31분에 말했어요. 2시 41분까지 다시 말해요' : '오후 2시 28분부터. 이 화면은 영사기와 불을 움직이지 않아요'} />
        <Off demo={demo} text="인터넷이 없어도 읽을 말은 볼 수 있어요." />
        {step === 'stop' && !thumb && <Chips legend="왜 멈췄나요?" area={kinds} all={[...Object.keys(WHYS), FIRE]} on={[why]} onPick={(v) => { setWhy(v); setBad(false); }} err={bad && '하나를 골라 주세요. 모르면 까닭을 몰라요를 골라요'} />}
        {live && fire && <>{call ? <p><Mark state="ok" icon="call">오후 2시 29분, 전화를 눌렀어요</Mark></p> : <button className="tr-119" onClick={() => { setCall(true); see(title); }}><Icon name="call" size={28} /><span><b>119에 전화하기</b><small>새봄로 12, 새봄극장 지상 3층 4관</small></span></button>}<blockquote className="th-say"><small>불을 켜고 크게 읽어 주세요</small><p>{OUT}</p></blockquote><Line icon="directions_run" warn>구역을 하나씩 보는 일은 관 비우기에서 이어 가요</Line></>}
        {live && why && !fire && <blockquote className="th-say"><small>불을 켜고 천천히 읽어 주세요</small><p>{WHYS[why]}</p></blockquote>}
        {step === 'stop' && !fire && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { if (!why) { setBad(true); kinds.current?.querySelector('button')?.focus(); } else move('told'); }}>손님에게 말했어요</button>}
        {step === 'told' && !thumb && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => move('again')}>고쳤어요. 다시 시작하기</button><button className="wc-btn is-outline" onClick={() => move('end')}>오늘은 그만하기</button><button className="wc-btn is-text" onClick={() => move('stop')}>다시 말하기</button></div>}
        {!live && <><Kv rows={[['멈춘 까닭', SHORT[why]], ['손님에게', rule]]} /><blockquote className="th-say"><small>읽어 주세요</small><p>{step === 'again' ? '기다려 주셔서 고맙습니다. 멈춘 곳 조금 앞에서 다시 시작합니다. 그만 보실 분은 매표소로 와 주세요.' : '오늘 상영은 여기서 마칩니다. 끝까지 보여 드리지 못해 죄송합니다. 표를 가지고 매표소로 와 주세요.'}</p></blockquote></>}
      </div>
    </States>
  );
}

/* ── 무대 신호표 ── */

const CUES = [{ no: 41, teams: ['조명'], what: '무대를 천천히 어둡게', line: '"그럼 내일 봐요" 다음' }, { no: 42, teams: ['조명', '소리'], what: '창문에 달빛, 풀벌레 소리', line: '은수가 창문을 열 때' }, { no: 43, teams: ['무대'], what: '뒤쪽 벽을 올림', line: '노래 둘째 마디' }, { no: 44, teams: ['조명', '소리', '무대'], what: '정원으로 바꿈', line: '"문이 열렸어" 다음' }];

/** 준비를 부른 뒤에만 시작을 부른다. 부른 신호는 되돌리지 않고 남긴다. 장치를 움직이지 않는다. */
export function CueSheet({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [ready, setReady] = useState(false);
  const [yes, setYes] = useState<string[]>([]);
  const [log, setLog] = useState<Record<number, string>>({});
  const [held, setHeld] = useState(false);
  const main = useRef<HTMLButtonElement>(null), title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const i = s === 'done' ? 4 : ['ready', 'mute', 'held'].includes(s) ? 1 : 0; setAt(i); setLog(Object.fromEntries(CUES.slice(0, i).map((c, k) => [c.no, k === 2 ? '건너뜀' : '불렀음']))); setReady(s === 'ready' || s === 'mute' || s === 'held'); setYes(s === 'ready' ? ['조명', '소리'] : s === 'mute' ? ['조명'] : []); setHeld(s === 'held'); });
  const c = CUES[at], quiet = c?.teams.filter((t) => !yes.includes(t)) ?? [];
  const next = (word: string) => { setLog({ ...log, [c.no]: word }); setAt(at + 1); setReady(false); setYes([]); if (at === 3) see(title); else see(main); };
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '준비됨', mute: '대답 없음', held: '모두 멈춤', done: '모두 부름' }} show={{ loading: <Loading what="신호표" title="무대 신호표" />, empty: <Message heading="무대 신호표" icon="list" title="아직 신호가 없어요" text="연습 때 신호를 적으면 여기에 차례로 나와요." />, offline: null, error: <LoadError what="신호표를" heading="무대 신호표" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="유리 정원, 2막 3장" title={held ? '모두 멈췄어요' : c ? (ready ? `${c.no}번, 준비를 불렀어요` : `다음은 ${c.no}번이에요`) : '이 장의 신호를 모두 불렀어요'} sub="화면은 순서만 보여요. 조명과 무대는 맡은 사람이 움직여요" />
        <Off demo={demo} text="받아 둔 신호표예요. 그대로 부를 수 있어요." />
        {c && <section className="th-cue" data-s={ready ? 'ready' : undefined}><p className="no">{c.no}</p><p className="what">{c.what}</p><p>{c.line}</p>
          {ready ? <div className="wc-row">{c.teams.map((t) => (thumb || held ? <Mark key={t} state={yes.includes(t) ? 'ok' : undefined} icon={yes.includes(t) ? 'check' : 'schedule'}>{t}</Mark> : <button key={t} className="ai-chip" aria-pressed={yes.includes(t)} onClick={() => setYes(flip(yes, t))}>{t} 대답함</button>))}</div> : <p className="wc-muted">{c.teams.join(', ')}</p>}
          {ready && !held && <p className="wc-muted">{quiet.length ? `아직 대답이 없는 팀: ${quiet.join(', ')}` : '모두 대답했어요'}</p>}</section>}
        {!thumb && c && !held && <div className="wc-row">{ready ? <button ref={main} className="wc-btn is-filled th-go" onClick={() => next('불렀음')}>{c.no}번, 시작!</button> : <button ref={main} className="wc-btn is-filled th-go" onClick={() => { setReady(true); see(main); }}>{c.no}번, 준비</button>}<button className="wc-btn is-text" onClick={() => next('건너뜀')}>건너뛰기</button></div>}
        {!thumb && c && (held ? <button className="wc-btn is-filled tw-start" onClick={() => { setHeld(false); setReady(false); setYes([]); see(title); }}>다시 {c.no}번 준비부터</button> : <button className="wc-btn is-outline tw-start" onClick={() => { setHeld(true); see(title); }}><Icon name="front_hand" size={20} />모두 멈추기</button>)}
        <ol className="ai-list" aria-label="신호 차례">{CUES.map((x, i) => <li key={x.no} aria-current={i === at ? 'step' : undefined}><span className="ai-grow"><b>{x.no}번</b> {x.what}<small>{x.teams.join(', ')}</small></span>{log[x.no] ? <Mark state={log[x.no] === '불렀음' ? 'ok' : undefined} icon={log[x.no] === '불렀음' ? 'check' : 'skip_next'}>{log[x.no]}</Mark> : i === at ? <Mark icon="play_arrow">지금</Mark> : <Mark icon="schedule">뒤</Mark>}</li>)}</ol>
      </div>
    </States>
  );
}

/* ── 편한 자리 찾기 ── */

const NEEDS = ['휠체어에 탄 채 보기', '의자로 옮겨 앉기', '계단 없는 길', '자막', '소리로 듣는 설명', '보청기에 소리 보내기', '안내견과 함께', '나가기 쉬운 자리'];
const SEATS = [{ k: 'w', title: 'H열 휠체어 자리와 옆자리', has: [0, 2, 3, 5, 6, 7] }, { k: 'e', title: 'H열 끝 1번과 2번', has: [1, 2, 3, 4, 5, 6, 7] }, { k: 'm', title: 'D열 9번과 10번', has: [1, 3, 4, 5] }];

/** 무엇이 필요한지만 묻는다. 자리마다 맞는 것과 모자란 것을 함께 쓴다. */
export function AccessSeating({ thumb = false }: P = {}) {
  const [need, setNeed] = useState<string[]>([]);
  const [with_, setWith] = useState('1명');
  const [seat, setSeat] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), needs = useRef<HTMLFieldSetElement>(null), seats = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { const end = s === 'done' || s === 'failed'; setNeed(end || s === 'picked' ? [NEEDS[0], NEEDS[3]] : s === 'none' ? [NEEDS[0], NEEDS[4]] : []); setWith('1명'); setSeat(end ? 'w' : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const lack = (x: (typeof SEATS)[number]) => need.filter((v) => !x.has.includes(NEEDS.indexOf(v))), rows = [...SEATS].sort((a, b) => lack(a).length - lack(b).length), fits = SEATS.filter((x) => !lack(x).length).length, got = SEATS.find((x) => x.k === seat);
  const go = () => { const m = !need.length ? 'need' : !seat ? 'seat' : ''; setBad(m); if (m === 'need') needs.current?.querySelector('button')?.focus(); else if (m) first(seats); else send.go(); };
  const say = done ? '자리를 잡았어요' : !need.length ? '무엇이 필요하세요?' : fits ? `모두 맞는 자리 ${fits}곳` : '모두 맞는 자리가 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '고름', none: '맞는 자리 없음', done: '잡음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="작은 무대, 1월 9일 토요일 오후 3시" title={say} sub={done ? '입구에서 이름을 말하면 자리까지 함께 가요' : need.length && !fits ? '1월 10일 오후 3시에는 모두 맞는 자리가 2곳 있어요' : '필요한 것만 골라 주세요. 까닭은 묻지 않아요'} />
        <Off demo={demo} text="자리를 잡을 수 없어요. 매표소에 전화하면 잡아 드려요." />
        {done ? <><Kv rows={[['자리', got!.title], ['함께 오는 분', with_], ['준비해 둘 것', need.join(', ')], ['가는 길', '1층 동쪽 문, 승강기로 2층. 계단이 없어요']]} />{lack(got!).length > 0 && <Line icon="info">{`이 자리에서 안 되는 것: ${lack(got!).join(', ')}`}</Line>}</> : <>
          <Chips legend="필요한 것" area={needs} all={thumb ? NEEDS.slice(0, 4) : NEEDS} on={need} onPick={(v) => { setNeed(flip(need, v)); setBad(''); }} err={bad === 'need' && '하나라도 골라 주세요'} />
          <Chips legend="함께 오는 분" all={['없음', '1명', '2명']} on={[with_]} onPick={setWith} />
          {need.length > 0 && <Choose legend="자리" area={seats} on={seat} onPick={(k) => { setSeat(k); setBad(''); }} err={bad === 'seat' && '자리를 골라 주세요'} ways={rows.map((x) => ({ k: x.k, title: x.title, note: lack(x).length ? `안 되는 것: ${lack(x).join(', ')}` : '고른 것이 모두 돼요' }))} />}
          {with_ === '2명' && need.length > 0 && <Line icon="info">옆자리는 하나예요. 한 분은 바로 앞줄에 앉아요</Line>}</>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>자리를 잡지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="이 자리 잡기" busy="잡는 중" again="다시 잡기" onGo={go} /></>}
        <Hush thumb={thumb}>{need.length ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 관 비우기 ── */

const ZONES = ['앞쪽 자리', '뒤쪽 자리', '영사실', '화장실'], EMPTY = '비었어요', STAY = '사람이 있어요', UNSEEN = '못 봤어요';

/** 119가 먼저다. 구역마다 눈으로 본 것만 적고, 모두 나갔다고 앱이 말하지 않는다. */
export function HallClear({ thumb = false }: P = {}) {
  const [call, setCall] = useState(false);
  const [got, setGot] = useState<Record<string, string>>({});
  const [where, setWhere] = useState('');
  const [told, setTold] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null), text = useRef<Box>(null);
  const demo = useDemoState((s) => { const end = s === 'all' || s === 'told'; setCall(end || s === 'called' || s === 'stay'); setGot(end ? { ...Object.fromEntries(ZONES.map((z) => [z, EMPTY])), 영사실: UNSEEN } : s === 'stay' ? { '앞쪽 자리': EMPTY, '뒤쪽 자리': STAY } : {}); setWhere(s === 'stay' ? 'K열 끝, 휠체어 탄 분. 나래가 함께 있어요' : ''); setTold(s === 'told'); setBad(''); });
  const left = ZONES.filter((z) => !got[z]), stay = ZONES.filter((z) => got[z] === STAY), dark = ZONES.filter((z) => got[z] === UNSEEN);
  const go = () => { if (left.length) { setBad(left[0]); (box.current?.querySelectorAll('fieldset')[ZONES.indexOf(left[0])]?.querySelector('button') as HTMLElement | null)?.focus(); return; } if (stay.length && !where.trim()) { setBad('where'); text.current?.focus(); return; } setTold(true); see(title); };
  const say = told ? '소방대에 이렇게 말해 주세요' : !call ? '먼저 119에 전화해 주세요' : left.length ? `아직 보지 않은 구역 ${left.length}곳` : stay.length ? '사람이 남아 있어요' : '본 것을 소방대에 전해 주세요';
  return (
    <States demo={demo} thumb={thumb} more={{ called: '전화함', stay: '사람이 남음', all: '모두 적음', told: '전할 말' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="4관, 지상 3층" title={say} sub={told ? '밖에서 기다리고, 다시 들어가지 않아요' : '승강기는 쓰지 않아요. 위험하면 보지 말고 나가요'} />
        <Off demo={demo} text="인터넷이 없어도 이 화면과 전화를 쓸 수 있어요." />
        {!told && !call && <button className="tr-119" onClick={() => { setCall(true); see(title); }}><Icon name="call" size={28} /><span><b>119에 전화하기</b><small>새봄로 12, 새봄극장 지상 3층 4관</small></span></button>}
        {!told && call && <p className="wc-row"><Mark state="ok" icon="call">오후 2시 29분, 전화를 눌렀어요</Mark>{!thumb && <button className="wc-btn is-text" onClick={() => setCall(false)}>다시 전화하기</button>}</p>}
        {!told && <><blockquote className="th-say"><small>불을 켜고 크게 읽어 주세요</small><p>{OUT}</p></blockquote>
          <ul className="ai-list" aria-label="나가는 문"><li><span className="ai-grow"><b>왼쪽 문</b><small>계단으로 1층 앞마당</small></span><Mark state="ok" icon="check">쓸 수 있음</Mark></li><li><span className="ai-grow"><b>오른쪽 문</b><small>연기가 보여요. 왼쪽 문으로 가요</small></span><Mark state="bad" icon="block">막힘</Mark></li></ul></>}
        {!told && call && !thumb && <><div ref={box} className="fa-form">{ZONES.map((z) => <Chips key={z} legend={z} all={[EMPTY, STAY, UNSEEN]} on={[got[z] ?? '']} onPick={(v) => { setGot({ ...got, [z]: v }); setBad(''); }} err={bad === z && '눈으로 본 대로 골라 주세요'} />)}</div>
          {stay.length > 0 && <Field label="누가 어디에 있나요?" at={text} value={where} onChange={(v) => { setWhere(v); setBad(''); }} hint="자리와 함께 있는 사람을 써 주세요" err={bad === 'where' && '어디에 있는지 써 주세요'} />}
          <button className="wc-btn is-filled tw-start" onClick={go}>소방대에 전할 말 보기</button></>}
        {told && <Kv rows={[['있는 곳', '새봄로 12, 지상 3층 4관'], ['사람이 있음', stay.length ? <b key="s">{`${stay.join(', ')}. ${where}`}</b> : '본 구역에는 없었어요'], ['못 본 곳', dark.join(', ') || '없음'], ['비어 있던 곳', ZONES.filter((z) => got[z] === EMPTY).join(', ') || '없음'], ['막힌 문', '오른쪽 문, 연기']]} />}
        {told && !thumb && <button className="wc-btn is-text tw-start" onClick={() => { setTold(false); see(title); }}>고치기</button>}
        <Hush thumb={thumb}>{told ? '' : say}</Hush>
      </div>
    </States>
  );
}

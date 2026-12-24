import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { copyText } from './copy';
import { dayText, daysTo } from './day';
import { Count } from './Stock';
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

/*
 * WSDS 1.19.0 결혼·경조사 8종.
 * 사람·장소·계좌는 모두 지어낸 예시다. 돈을 보내거나 소식을 보내지 않는다.
 * 얼마가 알맞은지 말하지 않고, 낸 돈으로 사람을 줄 세우지 않는다.
 */
type P = { thumb?: boolean };
const TODAY = '2026-12-24';

/* ── 모바일 청첩장 ── */

/** 누가, 언제, 어디를 먼저 쓴다. 계좌는 접어 두고, 바뀐 것이 있으면 맨 위에 알린다. */
export function InvitationCard({ thumb = false, one = '하늘', two = '바다', day = '2027-04-17', time = '낮 12시', place = '은하홀 3층 별빛관', today = TODAY }: P & { one?: string; two?: string; day?: string; time?: string; place?: string; today?: string } = {}) {
  const demo = useDemoState();
  const [reply, setReply] = useState('');
  const [money, setMoney] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const over = demo.is('ended');
  const moved = demo.is('changed');
  const hall = moved ? '은하홀 5층 노을관' : place;
  const left = daysTo(today, day);
  return (
    <States demo={demo} thumb={thumb} more={{ changed: '장소 바뀜', ended: '끝난 뒤' }} show={{ loading: <Loading what="청첩장" shape="text" title="청첩장" />, offline: null, error: <LoadError what="청첩장을" heading="청첩장" retry={demo.back} /> }}>
      <article className="wc ai de-invite">
        {moved && <Notice kind="info" title="장소가 바뀌었어요" text="같은 건물 3층에서 5층으로 옮겼어요. 때는 그대로예요." />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="때와 장소는 볼 수 있어요. 답은 이어지면 보내요." />}
        <header><p className="wc-muted">{over ? '함께해 주셔서 고맙습니다' : '저희 결혼해요'}</p><h3>{one} <span>그리고</span> {two}</h3></header>
        <dl className="fa-facts"><div><dt>언제</dt><dd><b>{day.slice(0, 4)}년 {dayText(day)} {time}</b>{!over && <small>{left}일 남았어요</small>}</dd></div><div><dt>어디</dt><dd><b>{hall}</b><small>별빛역 2번 출구에서 걸어서 5분 · 주차 두 시간</small></dd></div></dl>
        {!thumb && <><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('길 찾기를 열어요. (예시)')}><Icon name="map" size={18} />길 찾기</button>{!over && <button className="wc-btn is-outline" onClick={() => setSay('달력에 넣었어요. (예시)')}><Icon name="calendar_month" size={18} />달력에 넣기</button>}</div>
          {over ? <p>사진은 4월 말에 이 주소에서 볼 수 있어요.</p> : <fieldset className="fa-set"><legend>오실 수 있나요?<small>4월 3일까지 알려 주시면 자리를 준비할게요</small></legend><div className="ai-ways">{['갈게요', '못 가요'].map((x) => <button key={x} className="ai-chip" aria-pressed={reply === x} disabled={demo.is('offline')} onClick={() => { setReply(x); setSay(x === '갈게요' ? '온다고 알렸어요. 4월 3일까지 바꿀 수 있어요. (예시)' : '못 온다고 알렸어요. 마음만으로도 고마워요. (예시)'); }}>{x}</button>)}</div></fieldset>}
          <div><button className="wc-btn is-text" aria-expanded={money} aria-controls={`${id}m`} onClick={() => setMoney(!money)}>마음 전하실 곳 {money ? '닫기' : '보기'}</button><div id={`${id}m`} hidden={!money}><ul className="ai-list">{[[one, '별빛은행 000-00-0001'], [two, '은하은행 000-00-0002']].map(([n, a]) => <li key={n}><span className="ai-grow"><b>{n}</b><small>{a} (예시)</small></span><button className="wc-btn is-text" aria-label={`${n} 계좌 복사`} onClick={async () => setSay(await copyText(a) ? `${n} 계좌를 복사했어요.` : '복사하지 못했어요. 번호를 길게 눌러 복사하세요.')}>복사</button></li>)}</ul></div></div></>}
        <Say thumb={thumb}>{say}</Say>
      </article>
    </States>
  );
}

/* ── 손님 명단 ── */

export type Guest = { id: number; name: string; side: string; heads: number; reply: 'yes' | 'no' | 'wait' };
const GUESTS: Guest[] = [{ id: 1, name: '노을네', side: '하늘 쪽', heads: 3, reply: 'yes' }, { id: 2, name: '구름', side: '하늘 쪽', heads: 1, reply: 'wait' }, { id: 3, name: '이슬네', side: '바다 쪽', heads: 2, reply: 'yes' }, { id: 4, name: '모래', side: '바다 쪽', heads: 1, reply: 'no' }, { id: 5, name: '파도네', side: '바다 쪽', heads: 4, reply: 'wait' }];
const REPLY = { yes: ['ok', 'check', '와요'], no: [undefined, 'close', '못 와요'], wait: ['warn', 'schedule', '답 없음'] } as const;

/** 집이 아니라 사람 수로 밥을 센다. 답이 없는 사람은 온다고 세지 않고 폭으로 보인다. */
export function GuestList({ thumb = false, guests = GUESTS }: P & { guests?: Guest[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(guests);
  const [only, setOnly] = useState('all');
  const [asked, setAsked] = useState(false);
  const [name, setName] = useState('');
  const [heads, setHeads] = useState(1);
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const key = useRef(20);
  const id = useId();
  const sum = (r: Guest['reply']) => list.filter((g) => g.reply === r).reduce((s, g) => s + g.heads, 0);
  const yes = sum('yes'); const wait = sum('wait');
  const rows = list.filter((g) => only === 'all' || g.reply === only);
  const waiting = list.filter((g) => g.reply === 'wait').length;
  const add = () => { if (!name.trim()) { setTried(true); box.current?.focus(); return; } setList([...list, { id: key.current++, name: name.trim(), side: '하늘 쪽', heads, reply: 'wait' }]); setSay(`${name.trim()} ${heads}명을 넣었어요.`); setName(''); setHeads(1); setTried(false); setOnly('all'); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="손님 명단" title="손님 명단" />, empty: <Message icon="group" heading="손님 명단" title="아직 손님이 없어요" text="가까운 사람부터 적어 보세요. 몇 명이 오는지 함께 셀게요." action="손님 넣기" onAction={demo.back} />, offline: null, error: <LoadError what="손님 명단을" heading="손님 명단" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`밥은 ${yes}${wait ? `~${yes + wait}` : ''}명분`} sub={waiting ? `${yes}명이 온대요 · ${wait}명은 아직 답이 없어요` : '모두 답했어요'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="고친 것은 이 기기에 남아요. 새 답은 이어지면 들어와요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="보기">{([['all', '모두'], ['yes', '와요'], ['wait', '답 없음'], ['no', '못 와요']] as const).map(([k, n]) => <button key={k} className="ai-chip" aria-pressed={only === k} onClick={() => setOnly(k)}>{n} {k === 'all' ? list.length : list.filter((g) => g.reply === k).length}</button>)}</div>}
        {rows.length ? <ul className="ai-list">{rows.slice(0, thumb ? 3 : undefined).map((g) => <li key={g.id}><span className="ai-grow"><b>{g.name}</b><small>{g.side} · {g.heads}명</small></span>{thumb ? <Mark state={REPLY[g.reply][0]} icon={REPLY[g.reply][1]}>{REPLY[g.reply][2]}</Mark> : <><label className="wc-visually-hidden" htmlFor={`${id}${g.id}`}>{g.name} 답</label><select id={`${id}${g.id}`} className="ws-select" value={g.reply} onChange={(e) => { const r = e.target.value as Guest['reply']; setList(list.map((x) => (x.id === g.id ? { ...x, reply: r } : x))); setSay(`${g.name}, ${REPLY[r][2]}로 바꿨어요.`); }}><option value="yes">와요</option><option value="wait">답 없음</option><option value="no">못 와요</option></select></>}</li>)}</ul> : <p className="wc-muted">여기에 맞는 손님이 없어요.</p>}
        {!thumb && waiting > 0 && <button className="wc-btn is-outline tw-start" disabled={asked || demo.is('offline')} onClick={() => { setAsked(true); setSay(`${waiting}집에 답을 부탁했어요. (예시)`); }}>{asked ? '오늘은 물어봤어요' : `답 없는 ${waiting}집에 묻기`}</button>}
        {!thumb && <div className="ai-answer"><h4 className="cr-name">손님 넣기</h4><div className="ai-field"><label htmlFor={`${id}n`}>이름</label><input id={`${id}n`} ref={box} className="wc-input" value={name} maxLength={20} aria-invalid={(tried && !name.trim()) || undefined} aria-describedby={tried && !name.trim() ? `${id}e` : undefined} onChange={(e) => setName(e.target.value)} />{tried && !name.trim() && <small id={`${id}e`} className="cr-warn">이름을 써 주세요</small>}</div><div className="tw-line"><b className="ai-grow">몇 명</b><Count label="몇 명" unit="명" value={heads} min={1} max={20} onSet={setHeads} /></div><button className="wc-btn is-filled tw-start" onClick={add}>넣기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자리 짜기 ── */

export type Seat = { id: string; name: string; heads: number; apart?: string };
const PARTY: Seat[] = [{ id: 'a', name: '노을네', heads: 3 }, { id: 'b', name: '이슬네', heads: 2 }, { id: 'c', name: '구름', heads: 1, apart: 'd' }, { id: 'd', name: '모래', heads: 1, apart: 'c' }, { id: 'e', name: '파도네', heads: 4 }];

/** 손님을 고르고 식탁을 고르는 두 걸음. 넘치면 까닭을 쓰고 막고, 떨어져 앉을 사람은 알리기만 한다. */
export function TablePlan({ thumb = false, party = PARTY, tables = ['1번', '2번', '3번'], size = 6, onChange }: P & { party?: Seat[]; tables?: string[]; size?: number; onChange?: (at: Record<string, string>) => void } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState<Record<string, string>>({ a: '1번', b: '1번', c: '2번' });
  const [pick, setPick] = useState(thumb ? 'e' : '');
  const [undo, setUndo] = useState<Record<string, string> | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const who = party.find((p) => p.id === pick);
  const at0 = (t: string) => party.filter((p) => at[p.id] === t);
  const used = (t: string) => at0(t).reduce((s, p) => s + p.heads, 0);
  const free = party.filter((p) => !at[p.id]);
  const clash = party.filter((p) => p.apart && at[p.id] && at[p.id] === at[p.apart] && p.id < p.apart);
  const move = (t: string) => { if (!who) return; const n = { ...at }; if (t) n[who.id] = t; else delete n[who.id]; setUndo(at); setAt(n); onChange?.(n); setSay(t ? `${josa(who.name, '을/를')} ${t} 식탁에 앉혔어요.` : `${josa(who.name, '을/를')} 식탁에서 뺐어요.`); setPick(''); setTimeout(() => title.current?.focus()); };
  const chip = (p: Seat) => <button key={p.id} className="ai-chip" aria-pressed={pick === p.id} onClick={() => { setPick(pick === p.id ? '' : p.id); setSay(''); }}>{p.name} {p.heads}명</button>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="자리" shape="tiles" title="손님 자리" />, error: <LoadError what="자리를" heading="손님 자리" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{free.length ? `자리를 못 정한 손님 ${free.length}집` : '모두 자리를 정했어요'}</h3><p className="wc-muted">{who ? `${josa(who.name, '을/를')} 앉힐 식탁을 고르세요` : '손님을 고른 뒤 식탁을 고르세요'}</p></div>
        {free.length > 0 && <div className="ai-ways" role="group" aria-label="자리를 못 정한 손님">{free.map(chip)}</div>}
        <ul className="de-tables">{tables.slice(0, thumb ? 2 : undefined).map((t) => { const n = used(t); const own = !!who && at[who.id] === t; const over = !!who && !own && n + who.heads > size; return <li key={t}>
          <h4 className="cr-name">{t} 식탁</h4><p>{n}명 앉음 · {size - n}자리 남음</p>
          <div className="de-dots" aria-hidden="true">{Array.from({ length: size }, (_, i) => <i key={i} data-on={i < n || undefined} />)}</div>
          {at0(t).length > 0 && <div className="ai-ways" role="group" aria-label={`${t} 식탁 손님`}>{at0(t).map(chip)}</div>}
          {who && !own && !thumb && <><button className="wc-btn is-tonal" disabled={over} onClick={() => move(t)}>{t} 식탁에 앉히기</button>{over && <small>{who.heads}명이 앉기에 {who.heads - (size - n)}자리가 모자라요</small>}</>}
        </li>; })}</ul>
        {clash.length > 0 && <ul className="fi-warns" aria-label="볼 것">{clash.map((p) => <li key={p.id}><Icon name="warning" size={20} /><div className="ai-grow"><b>{josa(p.name, '과/와')} {josa(party.find((x) => x.id === p.apart)!.name, '은/는')} 떨어져 앉기로 했어요</b><small>한 사람을 다른 식탁으로 옮기면 돼요.</small></div></li>)}</ul>}
        {!thumb && who && at[who.id] && <button className="wc-btn is-text tw-start" onClick={() => move('')}>{josa(who.name, '을/를')} 식탁에서 빼기</button>}
        {undo && !who && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setAt(undo); onChange?.(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 부조 장부 ── */

export type GiftRow = { id: number; name: string; won: number; how: string; before?: string };
const LEDGER: GiftRow[] = [{ id: 1, name: '노을', won: 100000, how: '봉투', before: '2024년 노을 결혼 때 10만원을 냈어요' }, { id: 2, name: '구름', won: 50000, how: '계좌' }, { id: 3, name: '이슬', won: 0, how: '화환' }];

/** 누가 무엇을 보냈는지만 적는다. 금액은 가릴 수 있고, 많고 적음으로 줄 세우지 않는다. */
export function GiftLedger({ thumb = false, start = LEDGER, title: head = '결혼식 축의금' }: P & { start?: GiftRow[]; title?: string } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(start);
  const [hide, setHide] = useState(false);
  const [name, setName] = useState('');
  const [sum, setSum] = useState('');
  const [how, setHow] = useState('봉투');
  const [tried, setTried] = useState(false);
  const [gone, setGone] = useState<GiftRow[] | null>(null);
  const [say, setSay] = useState('');
  const who = useRef<HTMLInputElement>(null);
  const cash = useRef<HTMLInputElement>(null);
  const key = useRef(10);
  const id = useId();
  const n = Number(sum.replace(/\D/g, ''));
  const thing = how === '화환';
  const show = (v: number) => (hide ? '가렸어요' : won(v));
  const total = list.reduce((s, x) => s + x.won, 0);
  const add = () => { setTried(true); if (!name.trim()) { who.current?.focus(); return; } if (!n && !thing) { cash.current?.focus(); return; } setList([{ id: key.current++, name: name.trim(), won: thing ? 0 : n, how }, ...list]); setGone(null); setSay(`${name.trim()}, ${thing ? '화환' : show(n)} 적었어요.${demo.is('offline') ? ' 이 기기에만 있어요.' : ''}`); setName(''); setSum(''); setTried(false); who.current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="장부" title={head} />, empty: <Message icon="menu_book" heading={head} title="아직 적은 것이 없어요" text="봉투를 열 때 이름과 금액을 바로 적으면 빠뜨리지 않아요." action="적어 보기" onAction={demo.back} />, offline: null, error: <LoadError what="장부를" heading={head} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={head} sub={`${list.length}명 · 모두 ${show(total)}`}>{!thumb && <button className="wc-btn is-text" aria-pressed={hide} onClick={() => { setHide(!hide); setSay(hide ? '금액을 보여요.' : '금액을 가렸어요.'); }}><Icon name={hide ? 'visibility_off' : 'visibility'} size={18} />금액 가리기</button>}</AiHead>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적는 것은 이 기기에 남아요. 이어지면 함께 보는 사람에게도 보여요." />}
        {!thumb && <div className="ai-answer">
          <div className="ai-ways" role="group" aria-label="무엇으로 받았나요?">{['봉투', '계좌', '화환'].map((x) => <button key={x} className="ai-chip" aria-pressed={how === x} onClick={() => setHow(x)}>{x}</button>)}</div>
          <div className="tw-pair"><div className="ai-field"><label htmlFor={`${id}n`}>누가</label><input id={`${id}n`} ref={who} className="wc-input" value={name} maxLength={20} aria-invalid={(tried && !name.trim()) || undefined} aria-describedby={tried ? `${id}e` : undefined} onChange={(e) => setName(e.target.value)} /></div>
            {!thing && <div className="ai-field"><label htmlFor={`${id}m`}>얼마</label><span className="tw-unit"><input id={`${id}m`} ref={cash} className="wc-input" inputMode="numeric" value={sum} aria-invalid={(tried && !n) || undefined} aria-describedby={tried ? `${id}e` : undefined} onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 9); setSum(v && Number(v).toLocaleString('ko-KR')); }} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) add(); }} /><span>원</span></span></div>}</div>
          {tried && (!name.trim() || (!n && !thing)) && <small id={`${id}e`} className="cr-warn">{!name.trim() ? '누가 보냈는지 써 주세요' : '금액을 써 주세요'}</small>}
          <button className="wc-btn is-filled tw-start" onClick={add}>적기</button></div>}
        <ul className="ai-list">{list.slice(0, thumb ? 3 : undefined).map((x) => <li key={x.id}><span className="ai-grow"><b>{x.name}</b><small>{x.how}{x.before && !hide && !thumb && ` · ${x.before}`}</small></span><b className="fi-num">{x.how === '화환' ? '화환' : show(x.won)}</b>{!thumb && <button className="wc-icon-btn" aria-label={`${x.name} 지우기`} onClick={() => { setGone(list); setList(list.filter((y) => y.id !== x.id)); setSay(`${josa(x.name, '을/를')} 장부에서 지웠어요.`); }}><Icon name="delete" size={20} /></button>}</li>)}</ul>
        {gone && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(gone); setGone(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 부고 알림 ── */

/** 조용한 말과 필요한 것만 쓴다. 언제까지 찾아갈 수 있는지와 받지 않는 것을 먼저 알린다. */
export function ObituaryNotice({ thumb = false, name = '한별', family = '노을, 이슬', hall = '은하병원 장례식장 2호실', leave = '12월 26일 토요일 오전 7시' }: P & { name?: string; family?: string; hall?: string; leave?: string } = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [sent, setSent] = useState('');
  const [tried, setTried] = useState(false);
  const [money, setMoney] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const over = demo.is('ended');
  const off = demo.is('offline');
  const send = () => { if (!text.trim()) { setTried(true); box.current?.focus(); return; } setSent(text.trim()); setOpen(false); setSay('위로의 글을 남겼어요. (예시)'); };
  return (
    <States demo={demo} thumb={thumb} more={{ ended: '장례 끝남' }} show={{ loading: <Loading what="소식" shape="text" title="부고" />, offline: null, error: <LoadError what="소식을" heading="부고" retry={demo.back} /> }}>
      <article className="wc ai">
        <div><p className="wc-muted">부고</p><h3>{name} 님이 돌아가셨습니다</h3><p className="wc-muted">가족 {family}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="때와 장소는 볼 수 있어요. 글은 이어지면 남길 수 있어요." />}
        {over ? <p>장례를 잘 마쳤습니다. 함께해 주셔서 고맙습니다.</p> : <dl className="fa-facts"><div><dt>빈소</dt><dd><b>{hall}</b><small>별빛시 은하로 77</small></dd></div><div><dt>찾아오시는 때</dt><dd>12월 24일 오후 2시부터<small>밤 10시 뒤에는 쉬어요</small></dd></div><div><dt>발인</dt><dd><b>{leave}</b></dd></div><div><dt>꽃</dt><dd>화환은 받지 않습니다</dd></div></dl>}
        {!thumb && <>{!over && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('길 찾기를 열어요. (예시)')}><Icon name="map" size={18} />길 찾기</button><button className="wc-btn is-outline" onClick={() => setSay('장례식장에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />전화하기</button></div>}
          {sent ? <div><h4>내가 남긴 글</h4><blockquote className="tw-quote">{sent}</blockquote><button className="wc-btn is-text" onClick={() => { setText(sent); setSent(''); setOpen(true); setSay('글을 거두었어요. 고쳐서 다시 남길 수 있어요.'); setTimeout(() => box.current?.focus()); }}>고치기</button></div>
            : open ? <div className="ai-answer" role="group" aria-label="위로의 글"><div className="ai-ways" role="group" aria-label="글 고르기">{['삼가 고인의 명복을 빕니다.', '마음 깊이 위로를 전합니다.', '찾아뵙지 못해 죄송합니다.'].map((t) => <button key={t} className="ai-chip" onClick={() => { setText(t); setTried(false); }}>{t}</button>)}</div><div className="ai-field"><label htmlFor={`${id}t`}>위로의 글</label><textarea id={`${id}t`} ref={box} className="wc-input" rows={3} maxLength={200} value={text} aria-invalid={(tried && !text.trim()) || undefined} aria-describedby={`${id}e`} onChange={(e) => setText(e.target.value)} /><small id={`${id}e`} className={tried && !text.trim() ? 'cr-warn' : ''}>{tried && !text.trim() ? '한 줄이라도 써 주세요' : '가족만 볼 수 있어요'}</small></div><div className="wc-row"><button className="wc-btn is-filled" disabled={off} onClick={send}>남기기</button><button className="wc-btn is-outline" onClick={() => { setOpen(false); setTried(false); }}>그만두기</button></div></div>
              : <button className="wc-btn is-filled tw-start" onClick={() => { setOpen(true); setSay(''); setTimeout(() => box.current?.focus()); }}>위로의 글 남기기</button>}
          {!over && <div><button className="wc-btn is-text" aria-expanded={money} aria-controls={`${id}m`} onClick={() => setMoney(!money)}>마음 전하실 곳 {money ? '닫기' : '보기'}</button><div id={`${id}m`} hidden={!money}><ul className="ai-list"><li><span className="ai-grow"><b>노을</b><small>별빛은행 000-00-0003 (예시)</small></span><button className="wc-btn is-text" aria-label="노을 계좌 복사" onClick={async () => setSay(await copyText('별빛은행 000-00-0003') ? '계좌를 복사했어요.' : '복사하지 못했어요. 번호를 길게 눌러 복사하세요.')}>복사</button></li></ul></div></div>}
          <p className="wc-muted">모르는 번호로 온 부고 문자는 주소를 누르기 전에 가족에게 전화로 확인하세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </article>
    </States>
  );
}

/* ── 결혼 예산 ── */

export type Cost = { id: string; name: string; plan: number; deal: number | null; paid: number; due?: string };
const COSTS: Cost[] = [{ id: 'hall', name: '식장과 밥', plan: 12000000, deal: 12800000, paid: 2000000, due: '2027-04-10' }, { id: 'dress', name: '옷과 사진', plan: 3000000, deal: 2700000, paid: 2700000 }, { id: 'ring', name: '반지', plan: 2000000, deal: null, paid: 0 }, { id: 'trip', name: '여행', plan: 5000000, deal: 4600000, paid: 500000, due: '2027-02-20' }];

/** 정한 돈과 계약한 돈, 낸 돈을 나눠 본다. 다음에 낼 돈과 날을 맨 위에 둔다. */
export function WeddingBudget({ thumb = false, costs = COSTS, today = TODAY, onPay }: P & { costs?: Cost[]; today?: string; onPay?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(costs);
  const [ask, setAsk] = useState('');
  const [undo, setUndo] = useState<Cost[] | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const plan = list.reduce((s, c) => s + c.plan, 0);
  const now = list.reduce((s, c) => s + (c.deal ?? c.plan), 0);
  const paid = list.reduce((s, c) => s + c.paid, 0);
  const next = list.filter((c) => c.due && c.deal !== null && c.deal > c.paid).sort((a, b) => a.due!.localeCompare(b.due!))[0];
  const pay = (c: Cost) => { setUndo(list); setList(list.map((x) => (x.id === c.id ? { ...x, paid: x.deal!, due: undefined } : x))); onPay?.(c.id); setAsk(''); setSay(`${c.name}, 다 냈다고 적었어요.`); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="예산" title="결혼 예산" />, error: <LoadError what="예산을" heading="결혼 예산" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{next ? `다음은 ${dayText(next.due!, true)}에 ${won(next.deal! - next.paid)}` : '날이 잡힌 낼 돈은 없어요'}</h3>{next && <p className="wc-muted">{next.name} · {daysTo(today, next.due!)}일 남았어요</p>}</div>
        <dl className="fa-sum"><div><dt>쓰기로 한 돈</dt><dd>{won(plan)}</dd></div><div><dt>지금까지 셈한 돈<small>계약하지 않은 것은 정한 돈으로 셌어요</small></dt><dd><b>{won(now)}</b><small>{now > plan ? `${won(now - plan)} 넘어요` : now < plan ? `${won(plan - now)} 남아요` : '딱 맞아요'}</small></dd></div><div><dt>낸 돈</dt><dd>{won(paid)}</dd></div></dl>
        <ul className="de-clauses">{list.slice(0, thumb ? 2 : undefined).map((c) => { const left = c.deal === null ? null : c.deal - c.paid; return <li key={c.id}><div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{c.name}</h4><p>{c.deal === null ? `아직 계약 전 · 정한 돈 ${won(c.plan)}` : `${won(c.deal)}${c.deal > c.plan ? ` · 정한 것보다 ${won(c.deal - c.plan)} 많아요` : ''}`}</p></div><Mark state={left === 0 ? 'ok' : undefined} icon={left === 0 ? 'check' : left === null ? 'edit' : 'schedule'}>{left === 0 ? '다 냈어요' : left === null ? '알아보는 중' : `${won(left)} 남음`}</Mark></div>
          {!thumb && !!left && (ask === c.id ? <div className="ai-box" role="group" aria-label={`${c.name} 다 냈나요?`}><p><b>{won(left)}을 다 냈나요?</b><small>여기서 돈이 나가지는 않아요. 냈다고 적기만 해요.</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => pay(c)}>냈다고 적기</button><button className="wc-btn is-outline" onClick={() => setAsk('')}>아직이에요</button></div></div> : <button className="wc-btn is-outline tw-start" aria-label={`${c.name} 남은 돈 냈어요`} onClick={() => { setAsk(c.id); setSay(''); }}>남은 돈 냈어요</button>)}</li>; })}</ul>
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 식순 ── */

export type Part = { id: string; name: string; who: string; min: number };
const PARTS: Part[] = [{ id: 'in', name: '두 사람 들어오기', who: '하늘, 바다', min: 5 }, { id: 'vow', name: '서로 약속하기', who: '하늘, 바다', min: 5 }, { id: 'word', name: '축하하는 말', who: '노을', min: 7 }, { id: 'song', name: '노래', who: '이슬', min: 5 }, { id: 'bow', name: '인사하고 나가기', who: '하늘, 바다', min: 5 }];

/** 차례를 바꾸면 시각도 다시 셈한다. 식이 시작되면 지금과 다음만 크게 보인다. */
export function CeremonyOrder({ thumb = false, parts = PARTS, start = 720, room = 30 }: P & { parts?: Part[]; /** 0시부터 센 분 */ start?: number; /** 식장을 쓰는 분 */ room?: number } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(parts);
  const [at, setAt] = useState(-1);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLOListElement>(null);
  const clock = (m: number) => { const h = Math.floor(m / 60) % 24; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m % 60 ? ` ${m % 60}분` : ''}`; };
  const from = (i: number) => start + list.slice(0, i).reduce((s, p) => s + p.min, 0);
  const total = list.reduce((s, p) => s + p.min, 0);
  const live = at >= 0;
  const move = (i: number, d: number) => { const n = [...list]; [n[i], n[i + d]] = [n[i + d], n[i]]; setList(n); setSay(`${josa(list[i].name, '을/를')} ${i + d + 1}번째로 옮겼어요.`); setTimeout(() => { const b = box.current?.children[i + d]?.querySelectorAll('button'); const t = b?.[d < 0 ? 0 : 1]; (t?.disabled ? b?.[d < 0 ? 1 : 0] : t)?.focus(); }); };
  const go = (n: number) => { setAt(n); setSay(''); if (n < 0 || n >= list.length) setTimeout(() => title.current?.focus()); };
  const over = at >= list.length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="식순" title="식순" />, error: <LoadError what="식순을" heading="식순" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{over ? '식이 끝났어요' : live ? '식을 하고 있어요' : `${clock(start)}에 시작해 ${clock(start + total)}에 끝나요`}</h3><p className={!live && total > room ? 'cr-warn' : 'wc-muted'}>{live ? `${list.length}개 가운데 ${Math.min(at + 1, list.length)}번째` : total > room ? `식장은 ${room}분을 쓸 수 있어요. ${total - room}분 넘어요.` : `모두 ${total}분 · ${room - total}분 남아요`}</p></div>
        {live && !over ? <div className="ai-answer" data-on aria-live="polite"><p className="wc-muted">지금</p><p className="ci-left">{list[at].name}</p><p>{list[at].who} · {list[at].min}분</p><p className="wc-muted">{list[at + 1] ? `다음은 ${list[at + 1].name} (${list[at + 1].who})` : '이것이 마지막이에요'}</p></div>
          : !over && <ol className="ai-list de-order" ref={box}>{list.slice(0, thumb ? 3 : undefined).map((p, i) => <li key={p.id}><time>{clock(from(i)).slice(3)}</time><span className="ai-grow"><b>{p.name}</b><small>{p.who} · {p.min}분</small></span>{!thumb && <span className="fi-acts"><button className="wc-icon-btn" disabled={i === 0} aria-label={`${p.name} 앞으로`} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button><button className="wc-icon-btn" disabled={i === list.length - 1} aria-label={`${p.name} 뒤로`} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button></span>}</li>)}</ol>}
        {!thumb && (live ? <div className="wc-row">{!over && <button className="wc-btn is-filled" onClick={() => go(at + 1)}>{at === list.length - 1 ? '끝내기' : '다음으로'}</button>}<button className="wc-btn is-outline" onClick={() => go(at - 1)}>{at === 0 ? '식순으로 돌아가기' : '앞으로'}</button></div> : <button className="wc-btn is-filled tw-start" onClick={() => go(0)}>식 시작하기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 고마운 인사 ── */

export type Thank = { id: string; name: string; gift: string; came: boolean };
const THANKS: Thank[] = [{ id: 'a', name: '노을', gift: '축의금', came: true }, { id: 'b', name: '이슬', gift: '화환', came: false }, { id: 'c', name: '구름', gift: '노래', came: true }];

/** 노을아, 바다야 */
const call = (n: string) => n + ((n.charCodeAt(n.length - 1) - 0xac00) % 28 ? '아' : '야');

/** 사람마다 받은 것에 맞춰 글을 만들고 하나씩 읽고 보낸다. 한꺼번에 똑같이 보내지 않는다. 금액은 글에 넣지 않는다. */
export function ThanksNotes({ thumb = false, people = THANKS, onSend }: P & { people?: Thank[]; onSend?: (id: string, text: string) => void } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(people[0].id);
  const [warm, setWarm] = useState(false);
  const [mine, setMine] = useState<Record<string, string | undefined>>({});
  const [sent, setSent] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const p = people.find((x) => x.id === at);
  const left = people.filter((x) => !sent.includes(x.id));
  const make = (x: Thank) => (warm ? `${call(x.name)}, ${x.came ? '와 줘서 정말 고마워.' : '멀리서 마음 써 줘서 고마워.'} ${josa(x.gift, '은/는')} 오래 기억할게. 곧 밥 한번 먹자!` : `${x.name} 님, ${x.came ? '귀한 걸음 해 주셔서 고맙습니다.' : '멀리서 마음 전해 주셔서 고맙습니다.'} 보내 주신 ${josa(x.gift, '은/는')} 잘 받았습니다. 잘 살겠습니다.`);
  const text = p ? mine[p.id] ?? make(p) : '';
  const send = () => { if (!p) return; onSend?.(p.id, text); setSent([...sent, p.id]); const n = left.find((x) => x.id !== p.id); setAt(n?.id ?? ''); setSay(`${p.name}에게 보냈어요. (예시)`); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="인사할 사람" title="고마운 인사" />, offline: null, error: <LoadError what="인사할 사람을" heading="고마운 인사" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{left.length ? `인사할 사람 ${left.length}명` : '모두에게 인사했어요'}</h3><p className="wc-muted">{left.length ? '한 명씩 읽어 보고 보내요' : '빠진 사람이 없는지 장부를 한 번 더 보세요'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="글은 고칠 수 있어요. 보내기는 이어지면 할 수 있어요." />}
        <ul className="ai-list">{people.slice(0, thumb ? 2 : undefined).map((x) => { const done = sent.includes(x.id); return <li key={x.id} data-now={(x.id === at && !thumb) || undefined}><span className="ai-grow"><b>{x.name}</b><small>{x.gift} · {x.came ? '왔어요' : '못 왔어요'}</small></span>{done ? <Mark state="ok" icon="check">보냈어요</Mark> : !thumb && (x.id === at ? <Mark icon="edit">쓰는 중</Mark> : <button className="wc-btn is-text" aria-label={`${x.name}에게 쓰기`} onClick={() => { setAt(x.id); setSay(''); }}>쓰기</button>)}</li>; })}</ul>
        {p && (thumb ? <blockquote className="tw-quote">{text}</blockquote> : <div className="fa-form"><div className="ai-ways" role="group" aria-label="말투"><button className="ai-chip" aria-pressed={!warm} onClick={() => { setWarm(false); setMine({ ...mine, [p.id]: undefined }); }}>높임말</button><button className="ai-chip" aria-pressed={warm} onClick={() => { setWarm(true); setMine({ ...mine, [p.id]: undefined }); }}>친한 말</button></div>
          <div className="ai-field"><label htmlFor={`${id}t`}>{p.name}에게 보낼 글</label><textarea id={`${id}t`} className="wc-input" rows={4} maxLength={300} value={text} onChange={(e) => setMine({ ...mine, [p.id]: e.target.value })} /><small>말투를 바꾸면 글을 새로 써요. 금액은 넣지 않았어요.</small></div>
          <button className="wc-btn is-filled tw-start" disabled={off || !text.trim()} onClick={send}>{p.name}에게 보내기</button></div>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

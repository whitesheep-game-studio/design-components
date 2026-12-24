import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { copyText } from './copy';
import { dayText, daysTo, ymd } from './day';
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
 * WSDS 1.19.0 이사·집수리 8종.
 * 집·업체·값은 모두 지어낸 예시다. 신고하거나 결제하지 않는다.
 * 누가 고치는 돈을 내는지, 어느 업체가 나은지는 정해 주지 않는다.
 */
type P = { thumb?: boolean };
const TODAY = '2026-12-24';

/* ── 이사 준비 ── */

export type MoveTask = { id: string; name: string; at: number; note?: string };
/** at 은 이사하는 날에서 며칠 떨어졌는지. 전입신고는 이사한 날부터 14일 안에 한다 (생활법령정보, 2026-12-24 확인). */
const TASKS: MoveTask[] = [
  { id: 'quote', name: '이사 견적 세 곳 받기', at: -28, note: '짐을 직접 보고 가는 곳이 좋아요' },
  { id: 'trash', name: '큰 쓰레기 버릴 날 잡기', at: -14, note: '동네마다 스티커 값이 달라요' },
  { id: 'net', name: '인터넷 옮기기 신청', at: -7 },
  { id: 'gas', name: '가스 끊고 잇는 날 잡기', at: -3, note: '이사 나갈 집과 들어갈 집 모두' },
  { id: 'meter', name: '전기·수도 계량기 찍기', at: 0 },
  { id: 'report', name: '전입신고 하기', at: 14, note: '이사한 날부터 14일 안에 해요. 세입자는 확정일자도 함께 받으세요.' },
];

/** 이사하는 날을 바꾸면 할 날도 함께 바뀐다. 지난 일은 나무라지 않고 지금 하면 된다고 쓴다. */
export function MovingPlanner({ thumb = false, tasks = TASKS, moveOn = '2027-01-16', today = TODAY }: P & { tasks?: MoveTask[]; moveOn?: string; today?: string } = {}) {
  const demo = useDemoState();
  const [day, setDay] = useState(moveOn);
  const [done, setDone] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const off = demo.is('offline');
  const left = daysTo(today, day);
  const when = (t: MoveTask) => ymd(day, t.at);
  const todo = tasks.filter((t) => !done.includes(t.id));
  const now = todo.filter((t) => daysTo(today, when(t)) <= 7);
  const next = todo.filter((t) => !now.includes(t));
  const row = (t: MoveTask) => { const on = done.includes(t.id); const d = daysTo(today, when(t)); return <li key={t.id}><label><input type="checkbox" checked={on} onChange={() => { setDone(on ? done.filter((x) => x !== t.id) : [...done, t.id]); setSay(on ? `${t.name}, 다시 할 일로 두었어요.` : `${t.name}, 끝냈어요.${off ? ' 이 기기에만 있어요.' : ''}`); }} /><span className="ai-grow"><b>{t.name}</b><small>{t.at > 0 ? `${dayText(when(t), true)}까지` : dayText(when(t), true)}{!on && d < 0 && ' · 지났지만 지금 해도 돼요'}{!on && d === 0 && ' · 오늘'}</small>{t.note && !on && !thumb && <small>{t.note}</small>}</span></label></li>; };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="이사 준비" title="이사 준비" />, offline: null, error: <LoadError what="이사 준비를" heading="이사 준비" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={left > 0 ? `이사까지 ${left}일` : left === 0 ? '오늘 이사해요' : `이사한 지 ${-left}일`} sub={`${dayText(day)} · ${tasks.length}가지 가운데 ${done.length}가지 끝냄`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="표시한 것은 이 기기에 남아요. 함께 사는 사람에게는 이어지면 보여요." />}
        {!thumb && <div className="ai-field"><label htmlFor={`${id}d`}>이사하는 날</label><input id={`${id}d`} type="date" className="wc-input ci-short" value={day} onChange={(e) => { if (!e.target.value) return; setDay(e.target.value); setSay(`할 날을 ${dayText(e.target.value, true)}에 맞춰 바꿨어요.`); }} /></div>}
        <div><h4>이번 주까지</h4>{now.length ? <ul className="tw-checks">{now.slice(0, thumb ? 2 : undefined).map(row)}</ul> : <p className="wc-muted">이번 주에 할 것은 없어요.</p>}</div>
        {!thumb && next.length > 0 && <div><h4>그다음</h4><ul className="tw-checks">{next.map(row)}</ul></div>}
        {!thumb && done.length > 0 && <div><h4>끝낸 것</h4><ul className="tw-checks">{tasks.filter((t) => done.includes(t.id)).map(row)}</ul></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 상자 이름표 ── */

export type Box = { no: number; room: string; what: string; first?: boolean; soft?: boolean; here?: boolean };
const BOXES: Box[] = [{ no: 1, room: '부엌', what: '냄비, 접시, 수저', soft: true, here: true }, { no: 2, room: '부엌', what: '쌀, 양념, 라면', here: true }, { no: 3, room: '침실', what: '겨울 이불, 베개', first: true }, { no: 4, room: '욕실', what: '수건, 칫솔, 휴지', first: true, here: true }, { no: 5, room: '거실', what: '책, 충전기' }];
const ROOMS = ['부엌', '침실', '욕실', '거실'];

/** 상자마다 번호와 방을 크게 쓴다. 안에 든 것으로 찾고, 새집에 다 왔는지 센다. */
export function BoxLabels({ thumb = false, boxes = BOXES }: P & { boxes?: Box[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(boxes);
  const [find, setFind] = useState('');
  const [open, setOpen] = useState(false);
  const [room, setRoom] = useState(ROOMS[0]);
  const [what, setWhat] = useState('');
  const [first, setFirst] = useState(false);
  const [soft, setSoft] = useState(false);
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const q = find.trim();
  const rows = list.filter((b) => !q || `${b.no}번 ${b.room} ${b.what}`.includes(q));
  const here = list.filter((b) => b.here).length;
  const add = () => { if (!what.trim()) { setTried(true); box.current?.focus(); return; } const no = Math.max(0, ...list.map((b) => b.no)) + 1; setList([...list, { no, room, what: what.trim(), first, soft }]); setWhat(''); setFirst(false); setSoft(false); setTried(false); setOpen(false); setFind(''); setSay(`${no}번 상자를 만들었어요. 상자에 ${no}번이라고 크게 쓰세요.`); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="상자" title="이사 상자" />, empty: <Message icon="inventory_2" heading="이사 상자" title="아직 싼 상자가 없어요" text="상자를 닫기 전에 안에 든 것을 적으면 새집에서 바로 찾아요." action="첫 상자 적기" onAction={demo.back} />, offline: null, error: <LoadError what="상자를" heading="이사 상자" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>이사 상자 {list.length}개</h3><p className="wc-muted">{here === list.length ? '새집에 다 왔어요' : `새집에 ${here}개 왔어요 · ${list.length - here}개 남았어요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 이 기기에 있어요. 찾기도 할 수 있어요." />}
        {!thumb && <div className="ai-field"><label htmlFor={`${id}f`}>어디에 넣었더라?</label><input id={`${id}f`} type="search" className="wc-input" value={find} placeholder="예: 충전기" onChange={(e) => setFind(e.target.value)} /></div>}
        <span className="wc-visually-hidden" role="status">{q ? `${rows.length}개를 찾았어요` : ''}</span>
        {rows.length ? <ul className="de-boxes">{rows.slice(0, thumb ? 2 : undefined).map((b) => <li key={b.no}><span className="de-no" aria-hidden="true">{b.no}</span><div className="ai-grow"><h4 className="cr-name"><span className="wc-visually-hidden">{b.no}번 상자, </span>{b.room}</h4><p>{b.what}</p>{(b.first || b.soft) && <span className="wc-row">{b.first && <Mark icon="star">먼저 열기</Mark>}{b.soft && <Mark state="warn" icon="warning">깨져요</Mark>}</span>}</div>{!thumb && <label className="wc-row fa-tick"><input type="checkbox" checked={!!b.here} aria-label={`${b.no}번 상자 새집에 왔어요`} onChange={() => { setList(list.map((x) => (x.no === b.no ? { ...x, here: !x.here } : x))); setSay(b.here ? `${b.no}번 상자를 아직 안 온 것으로 두었어요.` : here + 1 === list.length ? '상자가 다 왔어요.' : `${b.no}번 상자가 왔어요.`); }} />왔어요</label>}</li>)}</ul> : <p className="wc-muted">“{q}”{josa(q, '이/가').slice(q.length)} 든 상자가 없어요. 다른 말로 찾아 보세요.</p>}
        {!thumb && (open ? <div className="ai-answer" role="group" aria-label="상자 하나 더">
          <div className="ai-ways" role="group" aria-label="어느 방에 두나요?">{ROOMS.map((r) => <button key={r} className="ai-chip" aria-pressed={r === room} onClick={() => setRoom(r)}>{r}</button>)}</div>
          <div className="ai-field"><label htmlFor={`${id}w`}>무엇이 들었나요?</label><input id={`${id}w`} ref={box} className="wc-input" value={what} maxLength={60} aria-invalid={(tried && !what.trim()) || undefined} aria-describedby={`${id}e`} onChange={(e) => setWhat(e.target.value)} /><small id={`${id}e`} className={tried && !what.trim() ? 'cr-warn' : ''}>{tried && !what.trim() ? '하나라도 써 주세요' : '찾을 때 쓸 말로 적으세요'}</small></div>
          <div className="wc-row"><label className="wc-row fa-tick"><input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} />먼저 열기</label><label className="wc-row fa-tick"><input type="checkbox" checked={soft} onChange={(e) => setSoft(e.target.checked)} />깨지는 것</label></div>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={add}>상자 만들기</button><button className="wc-btn is-outline" onClick={() => { setOpen(false); setTried(false); }}>그만두기</button></div>
        </div> : <button className="wc-btn is-filled tw-start" onClick={() => { setOpen(true); setSay(''); setTimeout(() => box.current?.focus()); }}><Icon name="add" size={18} />상자 더하기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 주소 바꿀 곳 ── */

export type Place = { id: string; name: string; why: string; auto?: boolean };
const PLACES: Place[] = [{ id: 'gov', name: '전입신고', why: '이사한 날부터 14일 안에' }, { id: 'bank', name: '은행과 카드', why: '새 카드가 옛집으로 가지 않게' }, { id: 'phone', name: '휴대전화', why: '요금 안내를 받는 곳' }, { id: 'shop', name: '자주 쓰는 가게', why: '기본 배송지를 바꿔요' }, { id: 'work', name: '회사나 학교', why: '급한 연락을 받는 곳' }];

/** 새 주소를 한 번 쓰고 곳마다 복사해 쓴다. 대신 바꿔 주지 않는다는 것을 먼저 밝힌다. */
export function AddressChange({ thumb = false, places = PLACES, to = '별빛시 은하로 12, 101동 302호' }: P & { places?: Place[]; to?: string } = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>(thumb ? ['gov'] : []);
  const [say, setSay] = useState('');
  const left = places.filter((p) => !done.includes(p.id));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="바꿀 곳" title="주소 바꿀 곳" />, offline: null, error: <LoadError what="바꿀 곳을" heading="주소 바꿀 곳" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={left.length ? `주소 바꿀 곳 ${left.length}곳` : '주소를 다 바꿨어요'} sub={left.length ? '바꾸는 것은 곳마다 직접 해요' : '한 달쯤은 옛집에 우편물이 가는지 보세요'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="표시는 이 기기에 남아요. 바꾸는 곳은 이어지면 열 수 있어요." />}
        <div className="ai-box de-copy"><p className="ai-grow"><small>새 주소</small><b>{to}</b></p>{!thumb && <button className="wc-btn is-outline" onClick={async () => setSay(await copyText(to) ? '새 주소를 복사했어요.' : '복사하지 못했어요. 글을 길게 눌러 복사하세요.')}><Icon name="content_copy" size={18} />복사</button>}</div>
        <ul className="tw-checks de-go">{[...left, ...places.filter((p) => done.includes(p.id))].slice(0, thumb ? 3 : undefined).map((p) => { const on = done.includes(p.id); return <li key={p.id}><label><input type="checkbox" checked={on} onChange={() => { setDone(on ? done.filter((x) => x !== p.id) : [...done, p.id]); setSay(on ? `${p.name}, 다시 바꿀 곳으로 두었어요.` : left.length === 1 ? '주소를 다 바꿨어요.' : `${p.name}, 바꿨다고 표시했어요.`); }} /><span className="ai-grow"><b>{p.name}</b><small>{on ? '바꿨어요' : p.why}</small></span></label>{!on && !thumb && <button className="wc-btn is-text" disabled={demo.is('offline')} aria-label={`${p.name} 바꾸러 가기`} onClick={() => setSay(`${p.name} 바꾸는 곳을 열어요. (예시)`)}>바꾸러 가기</button>}</li>; })}</ul>
        {!thumb && <p className="wc-muted">주소를 바꾸라는 문자 속 주소는 누르지 마세요. 앱이나 홈페이지를 직접 여세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 집 상태 기록 ── */

type Look = { ok?: boolean; note?: string; pics?: number };
const SPOTS: [string, string[]][] = [['거실', ['벽과 천장', '바닥', '창문']], ['부엌', ['싱크대', '가스레인지']], ['욕실', ['물이 잘 빠지는지', '타일']]];

/** 들어온 날의 모습을 자리마다 남긴다. 안 본 곳은 괜찮다고 하지 않고 "아직"으로 둔다. */
export function RoomCondition({ thumb = false, spots = SPOTS }: P & { spots?: [string, string[]][] } = {}) {
  const demo = useDemoState();
  const [seen, setSeen] = useState<Record<string, Look>>({ '거실 벽과 천장': { ok: false, note: '창문 옆에 손바닥만 한 얼룩', pics: 2 }, '거실 바닥': { ok: true } });
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const all = spots.flatMap(([r, l]) => l.map((x) => `${r} ${x}`));
  const left = all.filter((k) => seen[k]?.ok === undefined).length;
  const bad = all.filter((k) => seen[k]?.ok === false);
  const bare = bad.filter((k) => !seen[k].pics);
  const put = (k: string, v: Look) => setSeen({ ...seen, [k]: { ...seen[k], ...v } });
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="집 상태" title="들어온 날 집 상태" />, offline: null, error: <LoadError what="집 상태를" heading="들어온 날 집 상태" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? '집주인에게 보냈어요 (예시)' : '들어온 날 집 상태'}</h3><p className="wc-muted">{sent ? '1월 16일 모습으로 함께 남겨요. 답이 오면 알려 드려요.' : `${all.length}곳 가운데 ${all.length - left}곳 봤어요 · 흠 ${bad.length}곳`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="사진과 글은 이 기기에 있어요. 보내기는 이어지면 할 수 있어요." />}
        {spots.slice(0, thumb ? 1 : undefined).map(([r, l]) => <div key={r}><h4>{r}</h4><ul className="de-spots">{l.slice(0, thumb ? 2 : undefined).map((x) => { const k = `${r} ${x}`; const v = seen[k] ?? {}; return <li key={k}><div className="de-spot"><b className="ai-grow">{x}</b>{thumb || sent ? <Mark state={v.ok === undefined ? undefined : v.ok ? 'ok' : 'warn'} icon={v.ok === undefined ? 'remove' : v.ok ? 'check' : 'warning'}>{v.ok === undefined ? '아직' : v.ok ? '괜찮아요' : '흠 있어요'}</Mark> : <span className="ai-ways" role="group" aria-label={k}><button className="ai-chip" aria-pressed={v.ok === true} onClick={() => put(k, { ok: true })}>괜찮아요</button><button className="ai-chip" aria-pressed={v.ok === false} onClick={() => put(k, { ok: false })}>흠 있어요</button></span>}</div>
          {v.ok === false && (sent ? <p>{v.note || '적은 것 없음'} · 사진 {v.pics ?? 0}장</p> : !thumb && <div className="de-flaw"><div className="ai-field"><label htmlFor={`${id}${k}`}>{x}, 어떤 흠인가요?</label><input id={`${id}${k}`} className="wc-input" value={v.note ?? ''} maxLength={60} placeholder="자리와 크기를 써요" onChange={(e) => put(k, { note: e.target.value })} /></div><button className="wc-btn is-outline" aria-label={`${k} 사진 더하기, 지금 ${v.pics ?? 0}장`} onClick={() => { put(k, { pics: (v.pics ?? 0) + 1 }); setSay('사진을 넣었어요. (예시)'); }}><Icon name="photo_camera" size={18} />사진 {v.pics ?? 0}장</button></div>)}</li>; })}</ul></div>)}
        {!thumb && !sent && <><p className={bare.length || left ? '' : 'wc-muted'}>{left ? `아직 안 본 곳이 ${left}곳 있어요.` : bare.length ? `사진이 없는 흠이 ${bare.length}곳 있어요. 자를 대고 찍으면 크기가 보여요.` : '다 봤어요. 보내기 전에 한 번 더 읽어 보세요.'}</p>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline') || left > 0} onClick={() => { setSent(true); setSay(''); setTimeout(() => title.current?.focus()); }}>집주인에게 보내기</button><button className="wc-btn is-outline" onClick={() => setSay('지금까지 적은 것을 PDF로 받아요. (예시)')}><Icon name="download" size={18} />받아 두기</button></div></>}
        {sent && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setSent(false); setSay('고쳐서 다시 보낼 수 있어요. 먼저 보낸 것도 남아 있어요.'); }}>고쳐서 다시 보내기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 집수리 요청 ── */

export type Trouble = { id: string; name: string; now?: string };
const TROUBLES: Trouble[] = [{ id: 'leak', name: '물이 새요', now: '물 잠그는 손잡이를 먼저 잠그세요. 전기 콘센트가 젖었으면 만지지 마세요.' }, { id: 'heat', name: '따뜻한 물이 안 나와요' }, { id: 'light', name: '불이 안 켜져요' }, { id: 'door', name: '문이 안 닫혀요' }];
const SPANS = ['오전 9~12시', '오후 1~5시', '저녁 6~8시'];

/** 급한 일은 먼저 할 일을 바로 보인다. 누가 돈을 내는지는 정하지 않고 보통 어떤지만 쓴다. */
export function RepairRequest({ thumb = false, troubles = TROUBLES, onSend }: P & { troubles?: Trouble[]; onSend?: (v: { id: string; times: string[] }) => void } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(thumb ? 'leak' : '');
  const [note, setNote] = useState('');
  const [pics, setPics] = useState(0);
  const [times, setTimes] = useState<string[]>([]);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const when = useRef<HTMLDivElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const t = troubles.find((x) => x.id === at);
  const send = () => { setTried(true); if (!at) { first.current?.querySelector('button')?.focus(); return; } if (!times.length) { when.current?.querySelector('button')?.focus(); return; } setSent(true); setSay(''); onSend?.({ id: at, times }); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? '수리를 부탁했어요 (예시)' : '무엇이 고장 났나요?'}</h3>{sent && <p className="wc-muted">집주인이 보면 알려 드려요. 하루 안에 답이 없으면 전화해 보세요.</p>}</div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 그대로 있어요. 급하면 전화하세요." />}
        {demo.is('failed') && <Notice title="보내지 못했어요" text="쓴 것은 그대로 있어요." action="다시 하기" onAction={demo.back} />}
        {!sent ? <>
          <div className="ai-ways" role="group" aria-label="고장 난 것" ref={first} aria-describedby={`${id}a`}>{troubles.slice(0, thumb ? 3 : undefined).map((x) => <button key={x.id} className="ai-chip" aria-pressed={x.id === at} onClick={() => setAt(x.id)}>{x.name}</button>)}</div>
          {tried && !at && <small id={`${id}a`} className="cr-warn">고장 난 것을 하나 골라 주세요</small>}
          <div aria-live="polite">{t?.now && <div className="ai-answer" data-kind="wait"><div className="tw-top"><Icon name="warning" size={24} /><div className="ai-grow"><b>지금 먼저 하세요</b><p>{t.now}</p></div></div>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => setSay('관리실에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />관리실에 전화하기</button>}</div>}</div>
          {!thumb && <><div className="ai-field"><label htmlFor={`${id}n`}>어디가 어떻게 안 되나요? <small>안 써도 돼요</small></label><textarea id={`${id}n`} className="wc-input" rows={2} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} /></div>
            <button className="wc-btn is-outline tw-start" onClick={() => { setPics(pics + 1); setSay('사진을 넣었어요. (예시)'); }}><Icon name="photo_camera" size={18} />사진 {pics ? `${pics}장, 더하기` : '더하기'}</button>
            <fieldset className="fa-set"><legend>고치러 와도 되는 때<small>여러 개를 고를 수 있어요</small></legend><div className="ai-ways" ref={when} aria-describedby={`${id}t`}>{SPANS.map((x) => <button key={x} className="ai-chip" aria-pressed={times.includes(x)} onClick={() => setTimes(times.includes(x) ? times.filter((y) => y !== x) : [...times, x])}>{times.includes(x) && <Icon name="check" size={18} />}{x}</button>)}</div>{tried && !times.length && <small id={`${id}t`} className="cr-warn">올 수 있는 때를 하나는 골라 주세요</small>}</fieldset>
            <p className="wc-muted">보일러나 누수처럼 큰 고장은 보통 집주인이, 전구처럼 작은 것은 보통 사는 사람이 고쳐요. 계약서에 적힌 것도 함께 보세요.</p>
            <button className="wc-btn is-filled tw-start" disabled={off} onClick={send}>수리 부탁하기</button></>}
        </> : <><dl className="fa-facts"><div><dt>고장</dt><dd>{t?.name}{note && <small>{note}</small>}</dd></div><div><dt>올 수 있는 때</dt><dd>{times.join(', ')}</dd></div><div><dt>사진</dt><dd>{pics}장</dd></div></dl>
          <ol className="ai-steps">{['부탁했어요', '집주인이 봐요', '고치는 날을 잡아요', '고쳤어요'].map((x, i) => <li key={x} data-state={i === 0 ? 'done' : i === 1 ? 'now' : undefined}><i aria-hidden="true">{i === 0 ? <Icon name="check" size={16} /> : i + 1}</i><div className="ai-grow"><b>{x}</b>{i === 1 && <small>지금 기다리는 중</small>}</div></li>)}</ol>
          <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setSent(false); setTried(false); setSay('부탁을 거두었어요. 쓴 것은 그대로 있어요.'); }}>부탁 거두기</button><button className="wc-btn is-text" onClick={() => setSay('집주인에게 전화를 걸어요. (예시)')}>전화하기</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 견적 견주기 ── */

export type Quote = { id: string; name: string; items: Record<string, number | null> };
const QUOTES: Quote[] = [{ id: 'a', name: '구름이사', items: { '짐 옮기기': 620000, '사다리차': 120000, '에어컨 떼고 달기': 150000, '짐 풀기': 0 } }, { id: 'b', name: '한걸음이사', items: { '짐 옮기기': 580000, '사다리차': null, '에어컨 떼고 달기': 130000, '짐 풀기': null } }, { id: 'c', name: '든든이사', items: { '짐 옮기기': 700000, '사다리차': 100000, '에어컨 떼고 달기': 160000, '짐 풀기': 0 } }];

/** 안 적힌 칸을 0원으로 보지 않는다. 필요한 것만 더하고, 빠진 것이 있으면 바로 견줄 수 없다고 쓴다. */
export function QuoteCompare({ thumb = false, quotes = QUOTES }: P & { quotes?: Quote[] } = {}) {
  const demo = useDemoState();
  const names = Object.keys(quotes[0].items);
  const [need, setNeed] = useState(names);
  const [pick, setPick] = useState('');
  const [say, setSay] = useState('');
  const rows = quotes.map((q) => ({ ...q, sum: need.reduce((s, n) => s + (q.items[n] ?? 0), 0), lack: need.filter((n) => q.items[n] === null) }));
  const cell = (v: number | null) => (v === null ? '안 적힘' : v === 0 ? '들어 있음' : won(v));
  const holes = rows.filter((r) => r.lack.length);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="견적" title="이사 견적" />, empty: <Message icon="request_quote" heading="이사 견적" title="아직 받은 견적이 없어요" text="세 곳쯤 받으면 무엇이 빠졌는지 보여요." action="견적 부탁하기" onAction={demo.back} />, error: <LoadError what="견적을" heading="이사 견적" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`이사 견적 ${quotes.length}곳`} sub={holes.length ? `${holes.map((h) => h.name).join(', ')} 견적에 안 적힌 것이 있어요` : '필요한 것이 모두 적혀 있어요'} />
        {!thumb && <fieldset className="fa-set"><legend>나에게 필요한 것</legend><div className="ai-ways">{names.map((n) => <button key={n} className="ai-chip" aria-pressed={need.includes(n)} disabled={need.length === 1 && need.includes(n)} onClick={() => setNeed(need.includes(n) ? need.filter((x) => x !== n) : names.filter((x) => x === n || need.includes(x)))}>{need.includes(n) && <Icon name="check" size={18} />}{n}</button>)}</div></fieldset>}
        <ul className="de-quotes">{rows.slice(0, thumb ? 2 : undefined).map((r) => <li key={r.id} data-on={pick === r.id || undefined}>
          <h4 className="cr-name">{r.name}</h4>
          <p><b className="cr-big">{won(r.sum)}</b>{r.lack.length > 0 && <small>안 적힌 {r.lack.length}가지는 빼고 더한 값이에요</small>}</p>
          <dl>{need.map((n) => <div key={n} data-none={r.items[n] === null || undefined}><dt>{n}</dt><dd>{r.items[n] === null && <Icon name="help" size={16} />}{cell(r.items[n])}</dd></div>)}</dl>
          {!thumb && (r.lack.length ? <button className="wc-btn is-outline" onClick={async () => setSay(await copyText(`${r.lack.join(', ')}도 값에 들어 있나요? 아니면 얼마를 더 내나요?`) ? `${r.name}에 물어볼 말을 복사했어요.` : `${r.name}에 이렇게 물어보세요. "${r.lack.join(', ')}도 값에 들어 있나요?"`)}>빠진 것 물어보기</button> : <button className={`wc-btn ${pick === r.id ? 'is-outline' : 'is-filled'}`} aria-pressed={pick === r.id} aria-label={`${r.name} 고르기`} onClick={() => { setPick(pick === r.id ? '' : r.id); setSay(pick === r.id ? '고른 것을 풀었어요.' : `${josa(r.name, '을/를')} 골랐어요. 아직 계약한 것은 아니에요.`); }}>{pick === r.id ? '골랐어요' : '고르기'}</button>)}
        </li>)}</ul>
        {!thumb && <p className="wc-muted">당일에 더 받을 수 있는 돈이 있는지, 물건이 깨지면 어떻게 하는지도 글로 받아 두세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 공사 차례 ── */

export type Work = { id: string; name: string; days: number; after?: string; loud?: boolean };
const WORKS: Work[] = [{ id: 'tear', name: '뜯어내기', days: 2, loud: true }, { id: 'pipe', name: '물과 전기', days: 3, after: 'tear', loud: true }, { id: 'tile', name: '타일', days: 3, after: 'pipe' }, { id: 'paint', name: '칠과 벽지', days: 2, after: 'tile' }, { id: 'clean', name: '청소', days: 1, after: 'paint' }];

/** 앞일이 늦으면 뒷일이 함께 밀린다. 끝나는 날이 언제로 바뀌는지 바로 쓴다. */
export function WorkSchedule({ thumb = false, works = WORKS, start = '2027-01-04', due = '2027-01-15' }: P & { works?: Work[]; start?: string; /** 들어가 살 날 */ due?: string } = {}) {
  const demo = useDemoState();
  const [late, setLate] = useState<Record<string, number>>({});
  const [undo, setUndo] = useState<Record<string, number> | null>(null);
  const [say, setSay] = useState('');
  const plan: (Work & { from: string; to: string; plus: number })[] = [];
  for (const w of works) { const prev = plan.find((p) => p.id === w.after); const plus = late[w.id] ?? 0; const from = prev ? ymd(prev.to, 1) : start; plan.push({ ...w, plus, from, to: ymd(from, w.days + plus - 1) }); }
  const end = plan.reduce((a, b) => (b.to > a ? b.to : a), start);
  const total = daysTo(start, end) + 1;
  const spare = daysTo(end, due);
  const push = (w: Work) => { const n = { ...late, [w.id]: (late[w.id] ?? 0) + 1 }; setUndo(late); setLate(n); setSay(`${josa(w.name, '이/가')} 하루 늦어요. 뒤의 일도 하루씩 밀려 ${dayText(ymd(end, 1), true)}에 끝나요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="공사 차례" title="욕실 공사" />, readonly: null, error: <LoadError what="공사 차례를" heading="욕실 공사" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${dayText(end)}에 끝나요`} sub={spare >= 0 ? `욕실 공사 · 들어가는 날까지 ${spare}일 남아요` : `욕실 공사 · 들어가는 날보다 ${-spare}일 늦어요`} />
        {spare < 0 && <Notice kind="info" title={`${dayText(due, true)}에 들어가기 어려워요`} text="들어가는 날을 미루거나 함께 할 수 있는 일이 있는지 업체에 물어보세요." />}
        {demo.is('readonly') && <Notice kind="info" lock title="볼 수만 있어요" text="차례는 공사하는 곳에서 바꿔요." />}
        <ol className="de-works">{plan.slice(0, thumb ? 3 : undefined).map((w) => <li key={w.id}><div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{w.name}</h4><p>{dayText(w.from, true)}{w.to !== w.from && `~${dayText(w.to, true)}`} · {w.days + w.plus}일{w.plus > 0 && ` (${w.plus}일 늦음)`}</p>{w.loud && <Mark icon="volume_up">시끄러운 일</Mark>}</div>{!thumb && !demo.is('readonly') && <button className="wc-btn is-outline" aria-label={`${w.name} 하루 늦추기`} onClick={() => push(w)}>하루 늦추기</button>}</div>
          <div className="de-track" aria-hidden="true"><i data-late={w.plus > 0 || undefined} style={{ left: `${(daysTo(start, w.from) / total) * 100}%`, width: `${((w.days + w.plus) / total) * 100}%` }} /></div></li>)}</ol>
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setLate(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        {!thumb && <p className="wc-muted">쉬는 날도 일하는 날로 셌어요. 시끄러운 일은 이웃에게 먼저 알리세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 페인트·벽지 셈 ── */

/** 벽 넓이에서 문과 창을 뺀다. per 는 한 통이나 한 롤로 덮는 넓이(㎡)다. */
export const wallArea = (w: number, h: number, doors: number, windows: number) => Math.max(0, w * h - doors * 1.8 - windows * 1.5);

/** 몇 통을 살지 먼저 쓰고 셈한 길을 보인다. 넉넉히 10%를 더하되, 봉투에 적힌 넓이를 따르라고 쓴다. */
export function MaterialCalculator({ thumb = false, paint = 6, roll = 16.5, onResult }: P & { /** 1리터로 두 번 칠하는 넓이 */ paint?: number; /** 한 롤로 덮는 넓이 */ roll?: number; onResult?: (n: number) => void } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState<'paint' | 'paper'>('paint');
  const [w, setW] = useState(12);
  const [h, setH] = useState(2.4);
  const [door, setDoor] = useState(1);
  const [win, setWin] = useState(1);
  const [say, setSay] = useState('');
  const area = wallArea(w, h, door, win);
  const more = area * 1.1;
  const per = kind === 'paint' ? paint : roll;
  const n = Math.ceil(more / per - 1e-9);
  const unit = kind === 'paint' ? '리터' : '롤';
  const f = (x: number) => (Math.round(x * 10) / 10).toLocaleString('ko-KR');
  const line = (label: string, note: string, node: ReactNode) => <div className="tw-line"><span className="ai-grow"><b>{label}</b><small>{note}</small></span>{node}</div>;
  return (
    <States demo={demo} thumb={thumb} show={{}}>
      <div className="wc ai">
        <div className="ai-answer" aria-live="polite"><p className="wc-muted">{kind === 'paint' ? '페인트' : '벽지'}</p><h3 className="ci-left">{area ? `${n}${unit} 필요해요` : '칠할 벽이 없어요'}</h3><p>{area ? `벽 ${f(area)}㎡에 넉넉히 10%를 더했어요${kind === 'paint' ? ', 두 번 칠할 때예요' : ''}` : '문과 창이 벽보다 넓어요. 크기를 다시 보세요.'}</p></div>
        {!thumb && <><div className="ai-ways" role="group" aria-label="무엇을 하나요?"><button className="ai-chip" aria-pressed={kind === 'paint'} onClick={() => setKind('paint')}>페인트</button><button className="ai-chip" aria-pressed={kind === 'paper'} onClick={() => setKind('paper')}>벽지</button></div>
          <div>{line('벽 길이', '벽 네 면을 더한 미터', <Count label="벽 길이" unit="미터" value={w} min={1} max={100} decimal onSet={setW} />)}{line('벽 높이', '바닥에서 천장까지 미터', <Count label="벽 높이" unit="미터" value={h} min={1} max={6} decimal onSet={setH} />)}{line('문', '한 짝에 1.8㎡로 셈해요', <Count label="문" unit="짝" value={door} max={20} onSet={setDoor} />)}{line('창', '하나에 1.5㎡로 셈해요', <Count label="창" unit="개" value={win} max={20} onSet={setWin} />)}</div>
          {area > 0 && <div><h4>이렇게 셈했어요</h4><ol className="de-count"><li>{f(w)} × {f(h)} = {f(w * h)}㎡</li><li>문과 창 {f(w * h - area)}㎡를 빼면 {f(area)}㎡</li><li>10%를 더하면 {f(more)}㎡, 한 {unit}에 {f(per)}㎡씩이라 {n}{unit}</li></ol></div>}
          <p className="wc-muted">통이나 롤에 적힌 넓이가 다르면 그것을 따르세요. 무늬를 맞추는 벽지는 더 들어요.</p>
          <button className="wc-btn is-outline tw-start" disabled={!area} onClick={() => { onResult?.(n); setSay(`살 것에 ${kind === 'paint' ? '페인트' : '벽지'} ${josa(`${n}${unit}`, '을/를')} 적었어요. (예시)`); }}>살 것에 적기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

import { useId, useRef, useState } from 'react';
import { Icon, type IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
import './common.css';
import './study.css';
import './ops.css';

/*
 * WSDS 1.11.0 인사·근태 8종.
 * 사람·회사·금액은 모두 지어낸 예시다. 위치를 읽거나 서버에 보내지 않는다.
 */
type P = { thumb?: boolean };

/** 상태를 색과 글자로 함께 쓰는 표시. */
export const Mark = ({ state, icon, children }: { state?: 'ok' | 'warn' | 'bad'; icon?: IconName; children: string }) => (
  <span className="op-mark" data-state={state}>{icon && <Icon name={icon} size={16} />}{children}</span>
);

/* ── 출퇴근 찍기 ── */

/** 지금 할 수 있는 일 하나만 크게 둔다. 잘못 찍으면 되돌린다. */
export function ClockIn({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'failed') { setState('before'); setLog([]); setKept(0); setSay(''); } });
  const [state, setState] = useState<'before' | 'work' | 'rest' | 'done'>('before');
  const [log, setLog] = useState<string[][]>([]);
  const [fix, setFix] = useState<'ask' | 'sent' | ''>('ask');
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  /** 끊긴 동안 찍어서 아직 보내지 못한 기록의 수. */
  const [kept, setKept] = useState(0);
  useWhenOnline(demo, () => { if (kept) { setSay(`기기에 적어 둔 기록 ${kept}개를 보냈어요. 찍은 때는 그대로예요.`); setKept(0); } });
  const step = (to: typeof state, what: string, at: string) => { if (demo.is('failed')) demo.back(); setState(to); setLog([...log, [what, at]]); if (off) setKept(kept + 1); setSay(`${at}에 ${josa(what, '을/를')} ${off ? '이 기기에 적었어요. 이어지면 보내요.' : '찍었어요.'}`); };
  const back = () => { const now = log.slice(0, -1); setLog(now); setKept(Math.max(0, kept - 1)); setState(now.length === 0 ? 'before' : now.at(-1)![0] === '쉬기' ? 'rest' : 'work'); setSay('방금 찍은 것을 되돌렸어요.'); };
  const word = { before: '아직 출근 전이에요', work: '일하는 중이에요', rest: '쉬는 중이에요', done: '오늘 일을 마쳤어요' }[state];
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }} more={{ place: '위치를 모름' }}>
      <div className="wc ai">
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="지금 찍어도 때가 이 기기에 남아요. 이어지면 저절로 보내요." />}
        {demo.is('failed') && <Notice title="출근이 기록되지 않았어요" text="오전 8시 56분에 누른 것은 적어 두었어요. 다시 보내면 그때로 기록돼요." action="8시 56분으로 다시 보내기" onAction={() => step('work', '출근', '오전 8시 56분')} />}
        {demo.is('place') && <Notice kind="info" title="매장 근처인지 확인하지 못했어요" text="그래도 찍을 수 있어요. 이서윤 님이 나중에 확인해요. 위치 권한을 켜면 바로 확인돼요." />}
        {fix === 'ask' && <section className="ai-box sv-picked"><span className="ai-grow"><b>어제 퇴근을 안 찍었어요</b><small>12월 22일 · 근무표로는 오후 6시에 끝나요</small></span><button className="wc-btn is-outline" onClick={() => { setFix('sent'); setSay('오후 6시로 고쳐 달라고 보냈어요. 원래 기록도 남아요.'); }}>오후 6시로 고침 요청</button></section>}
        <section className="ai-answer op-clock" data-state={state}>
          <h3>{word}</h3>
          <p>{state === 'done' ? log.some(([w]) => w === '쉬기') ? '8시간 6분 일하고 1시간 쉬었어요' : '9시간 6분 일했어요' : state === 'before' ? '오늘 근무 오전 9시~오후 6시' : '오전 8시 56분부터 일했어요'}</p>
          {state === 'before' && <button className="wc-btn is-filled op-big" onClick={() => step('work', '출근', '오전 8시 56분')}>출근 찍기</button>}
          {state === 'work' && <button className="wc-btn is-filled op-big" onClick={() => step('done', '퇴근', '오후 6시 2분')}>퇴근 찍기</button>}
          {state === 'rest' && <button className="wc-btn is-filled op-big" onClick={() => step('work', '다시 일하기', '오후 1시')}>다시 일하기</button>}
          {state === 'work' && !log.some(([w]) => w === '쉬기') && <button className="wc-btn is-outline" onClick={() => step('rest', '쉬기', '오후 12시')}>쉬기</button>}
        </section>
        {log.length > 0 && <section><h4>오늘 기록</h4><ul className="ai-list">{log.map(([w, t], i) => <li key={i}><span className="ai-grow">{w}</span><b>{t}</b>{i >= log.length - kept && <Mark icon="schedule">아직 안 보냄</Mark>}{i === log.length - 1 && <button className="wc-btn is-text" aria-label={`${w} 되돌리기`} onClick={back}>되돌리기</button>}</li>)}</ul></section>}
        {!thumb && <p className="wc-muted">찍을 때만 매장 근처인지 확인해요. 계속 따라가지 않아요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 휴가 신청 ── */

const LEAVES = [{ id: 'year', name: '연차', left: 6.5 }, { id: 'sick', name: '병가', left: 10 }, { id: 'half', name: '여름 휴가', left: 1 }];
const DAYS = [['24', '목'], ['25', '금', '쉬는 날'], ['26', '토', '주말'], ['27', '일', '주말'], ['28', '월'], ['29', '화'], ['30', '수'], ['31', '목']];

/** 쉬는 날을 빼고 센다. 까닭을 꼭 쓰게 하지 않는다. */
export function LeaveRequest({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'approved' || s === 'changed') { setSent(true); setFrom('28'); setTo('29'); setHalf(false); setKind('year'); } else setSent(false); });
  const [kind, setKind] = useState('year');
  const [from, setFrom] = useState('24');
  const [to, setTo] = useState('28');
  const [half, setHalf] = useState(false);
  const [sent, setSent] = useState(false);
  const [more, setMore] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const k = LEAVES.find((l) => l.id === kind)!;
  const span = DAYS.filter(([d]) => d >= from && d <= to);
  const off = span.filter((d) => d[2]).length;
  const use = half && from === to ? 0.5 : span.length - off;
  const wrong = to < from ? '끝나는 날이 시작하는 날보다 빨라요.' : use > k.left ? `${use - k.left}일이 모자라요.` : '';
  const send = () => { if (wrong) return; setSent(true); setTimeout(() => title.current?.focus()); };
  const drop = () => { setSent(false); demo.back(); setSay('신청을 거뒀어요.'); };
  const done = (
    <div className="wc ai">
      {demo.is('approved') ? <section className="ai-box"><Mark state="ok" icon="check">승인됐어요</Mark><h3 ref={title} tabIndex={-1}>12월 28일~29일에 쉬어요</h3><p>이서윤 님이 오늘 오전 10시에 승인했어요. 연차는 {k.left - use}일 남아요.</p><button className="wc-btn is-outline" onClick={drop}>휴가 취소하기</button></section>
      : demo.is('changed') ? <section className="ai-box"><Mark state="warn" icon="schedule">다른 날을 권했어요</Mark><h3 ref={title} tabIndex={-1}>30일~31일은 어때요?</h3><p>이서윤 님: 28일에는 2명이 이미 쉬어서 자리가 비어요.<small>처음 신청한 날: 12월 28일~29일</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { demo.back(); setSent(true); setFrom('30'); setTo('31'); setSay('12월 30일~31일로 바꿔 신청했어요.'); setTimeout(() => title.current?.focus()); }}>30일~31일로 바꾸기</button><button className="wc-btn is-outline" onClick={() => { demo.back(); setSent(true); setSay('12월 28일~29일로 다시 신청했어요.'); setTimeout(() => title.current?.focus()); }}>처음 날짜로 다시 신청하기</button></div></section>
      : <section className="ai-box"><h3 ref={title} tabIndex={-1}>{k.name} {use}일을 신청했어요</h3><p>12월 {from}일{from !== to && `~${to}일`}{half && from === to && ' 오전'} · 이서윤 님이 승인하면 알려 드려요.</p><button className="wc-btn is-outline" onClick={drop}>신청 거두기</button></section>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  const day = (label: string, key: string, v: string, set: (v: string) => void) => <div className="ai-field"><label htmlFor={id + key}>{label}</label><select id={id + key} className="ws-select" value={v} aria-invalid={!!wrong || undefined} aria-describedby={`${id}w`} onChange={(e) => { set(e.target.value); setHalf(false); }}>{DAYS.filter((d) => !d[2]).map(([d, w]) => <option key={d} value={d}>12월 {d}일 {w}요일</option>)}</select></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ approved: '승인됨', changed: '다른 날을 권함' }}>
      {sent ? done : <div className="wc ai">
        <h3>휴가 신청</h3>
        {demo.is('failed') && <Notice title="신청을 보내지 못했어요" text="고른 날짜와 쓴 말은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        <fieldset className="sv-picks"><legend className="wc-visually-hidden">휴가 종류</legend>{LEAVES.map((l) => <Pick key={l.id} name={`${id}k`} on={kind === l.id} onPick={() => setKind(l.id)} title={l.name} end={`${l.left}일 남음`} />)}</fieldset>
        <div className="op-two">{day('시작하는 날', 'f', from, (v) => { setFrom(v); if (to < v) setTo(v); })}{day('끝나는 날', 't', to, setTo)}</div>
        {from === to && <label className="wc-row st-switch"><input type="checkbox" checked={half} onChange={(e) => setHalf(e.target.checked)} />오전만 쉬기</label>}
        <div className="ai-box" role="status" id={`${id}w`}>{wrong ? <p className="wc-error">{wrong}</p> : <><p><b>{use}일을 써요</b>{off > 0 && ` · 주말과 쉬는 날 ${off}일은 뺐어요`}</p><p className="wc-muted">쓰고 나면 {josa(k.name, '이/가')} {k.left - use}일 남아요.</p></>}</div>
        {from <= '28' && to >= '28' && !wrong && <p className="ai-warn"><Icon name="info" size={18} />28일에는 팀에서 2명이 이미 쉬어요. 그래도 신청할 수 있어요.</p>}
        <div className="ai-field"><label htmlFor={`${id}m`}>보탤 말 (안 써도 돼요)</label><input id={`${id}m`} className="wc-input" value={more} onChange={(e) => setMore(e.target.value)} placeholder="예: 급한 일은 박바다 님이 봐요" /></div>
        <button className="wc-btn is-filled" disabled={!!wrong} onClick={send}>{use}일 신청하기</button>
        <Say thumb={thumb}>{say}</Say>
      </div>}
    </States>
  );
}

/* ── 팀 휴가 달력 ── */

const WEEK = ['28 월', '29 화', '30 수', '31 목'];
const TEAM: [string, string[]][] = [['김하늘', ['off', 'off', '', '']], ['박바다', ['off', '', '', 'am']], ['이서윤', ['', 'wait', '', '']], ['최나무', ['', '', '', '']]];
const LEAVE = { off: '쉼', am: '오전 쉼', wait: '기다리는 중' } as Record<string, string>;

const CALS = { holiday: '쉬는 날이 있는 주', none: '아무도 안 쉬는 주', closed: '볼 권한 없음' };

/** 까닭은 보이지 않는다. 자리가 모자란 날을 먼저 알린다. */
export function LeaveCalendar({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [ok, setOk] = useState(false);
  const [say, setSay] = useState('');
  const calm = demo.is('none', 'holiday');
  const week = demo.is('holiday') ? ['29 화', '30 수', '31 목', '1 금'] : WEEK;
  /** 회사가 모두 쉬는 날의 자리. */
  const rest = demo.is('holiday') ? 3 : -1;
  const rows = TEAM.map(([n, d]) => [n, d.map((x) => (calm ? '' : x === 'wait' && ok ? 'off' : x))] as const);
  const here = week.map((_, i) => rows.filter(([, d]) => d[i] !== 'off' && d[i] !== 'am').length);
  if (demo.is('closed') && !thumb) return <States demo={demo} show={{}} more={CALS}><div className="wc ai"><Message heading="팀 휴가" icon="lock" title="이 팀의 휴가는 볼 수 없어요" text="같은 팀 사람과 승인하는 사람만 볼 수 있어요. 내 휴가는 휴가 신청에서 보세요." /></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="휴가" shape="table" title="팀 휴가" />, error: <LoadError what="휴가를" heading="팀 휴가" retry={demo.back} /> }} more={CALS}>
      <div className="wc ai">
        <AiHead title="팀 휴가" sub={`${demo.is('holiday') ? '12월 29일~1월 1일' : '12월 28일~31일'} · 3명보다 적으면 알려 드려요`} />
        <div className="op-scroll"><table className="st-table op-week">
          <caption className="wc-visually-hidden">사람마다 쉬는 날</caption>
          <thead><tr><th scope="col">이름</th>{week.map((w, i) => <th key={w} scope="col">{w}{i === rest && <small>새해 첫날</small>}{i !== rest && here[i] < 3 && <small>자리 모자람</small>}</th>)}</tr></thead>
          <tbody>{rows.map(([n, d]) => <tr key={n}><th scope="row">{n}</th>{d.map((x, i) => <td key={i} data-state={i === rest ? 'off' : x || undefined}><span>{i === rest ? '쉬는 날' : x ? LEAVE[x] : <span className="wc-visually-hidden">일함</span>}</span></td>)}</tr>)}</tbody>
          <tfoot><tr><th scope="row">있는 사람</th>{here.map((n, i) => i === rest ? <td key={i}>-</td> : <td key={i} data-short={n < 3 || undefined}>{n}명{n < 3 && <Icon name="warning" size={16} title="모자람" />}</td>)}</tr></tfoot>
        </table></div>
        {calm && <p>이 주에는 아무도 휴가를 내지 않았어요.</p>}
        {!ok && !calm && <section className="ai-box sv-picked"><span className="ai-grow"><b>이서윤 님이 29일에 쉬고 싶어 해요</b><small>승인하면 29일에 2명이 남아요.</small></span><button className="wc-btn is-filled" onClick={() => { setOk(true); setSay('승인했어요. 29일에는 2명이 있어요.'); }}>승인하기</button></section>}
        {!thumb && <p className="wc-muted">왜 쉬는지는 본인과 승인하는 사람만 볼 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 근무 교대표 ── */

const SHIFTS = [{ id: 'a', day: '12월 24일 목요일', time: '오전 9시~오후 6시', spot: '계산대' }, { id: 'b', day: '12월 26일 토요일', time: '오후 1시~오후 10시', spot: '안내' }, { id: 'c', day: '12월 28일 월요일', time: '오전 9시~오후 6시', spot: '창고' }];
const MATES = [{ id: 'sea', name: '박바다' }, { id: 'tree', name: '최나무', off: '전날 밤 10시에 끝나서 쉬는 시간이 모자라요' }, { id: 'yun', name: '이서윤', off: '같은 때 근무가 있어요' }];

/** 상대가 받아들일 때까지는 내 근무다. 못 고르는 까닭을 쓴다. */
export function ShiftSchedule({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState('');
  const [who, setWho] = useState('');
  const [ask, setAsk] = useState<Record<string, string>>({});
  const [extra, setExtra] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const list = [...SHIFTS.filter((s) => !(demo.is('accepted') && s.id === 'a')), ...(extra ? [{ id: 'x', day: '12월 30일 수요일', time: '오전 9시~오후 2시', spot: '계산대' }] : [])];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="근무" title="내 근무" />, error: <LoadError what="근무를" heading="내 근무" retry={demo.back} /> }} more={{ today: '오늘 근무', accepted: '바꾸기 됨', published: '새 표가 나옴', changed: '시간이 바뀜' }}>
      <div className="wc ai">
        <AiHead title="내 근무" sub={demo.is('today') ? '오늘 오전 9시부터 오후 6시까지 · 계산대' : demo.is('accepted') ? '다음 근무는 12월 26일 오후 1시예요' : '다음 근무는 내일 오전 9시예요'} />
        {demo.is('accepted') && <Notice kind="info" title="박바다 님이 받았어요" text="12월 24일 근무는 이제 박바다 님이 해요. 내 근무에서 뺐어요." />}
        {demo.is('published') && <Notice kind="info" title="1월 근무표가 나왔어요" text="1월에는 12번 일해요. 바꾸고 싶은 날은 12월 28일까지 알려 주세요." />}
        {demo.is('changed') && <Notice kind="info" title="근무 1개의 시간이 바뀌었어요" text="오늘 오전 10시에 이서윤 님이 바꿨어요. 맞지 않으면 바꾸기를 눌러 주세요." />}
        <ul className="op-cards">{list.map((s) => (
          <li key={s.id} className="ai-answer">
            <div className="ai-head"><div><b>{s.day}</b><p>{demo.is('changed') && s.id === 'b' ? <><s>{s.time}</s> → <b>오후 2시~오후 10시</b></> : s.time} · {s.spot}</p>{demo.is('today') && s.id === 'a' && <Mark state="ok" icon="schedule">오늘</Mark>}{ask[s.id] && <Mark state="warn" icon="hourglass_empty">{`${ask[s.id]} 님의 답을 기다려요`}</Mark>}</div>
              {ask[s.id] ? <button className="wc-btn is-text" aria-label={`${s.day} 바꾸기 요청 거두기`} onClick={() => { setAsk({ ...ask, [s.id]: '' }); setSay('요청을 거뒀어요.'); }}>거두기</button> : <button className="wc-btn is-outline" aria-expanded={open === s.id} aria-label={`${s.day} 근무 바꾸기`} onClick={() => { setOpen(open === s.id ? '' : s.id); setWho(''); }}>바꾸기</button>}</div>
            {open === s.id && <fieldset className="sv-picks"><legend>누구에게 부탁할까요?</legend>{MATES.map((m) => <Pick key={m.id} name={id} on={who === m.name} off={!!m.off} onPick={() => setWho(m.name)} title={m.name} note={m.off ?? '이날 비어 있어요'} />)}<p className="wc-muted">받아들이기 전까지는 내 근무예요.</p><button className="wc-btn is-filled" disabled={!who} onClick={() => { setAsk({ ...ask, [s.id]: who }); setOpen(''); setSay(`${who} 님에게 부탁했어요.`); }}>부탁하기</button></fieldset>}
          </li>
        ))}</ul>
        <section className="ai-box sv-picked"><span className="ai-grow"><b>{extra ? '12월 30일 근무를 받았어요' : '비어 있는 근무: 12월 30일 수요일'}</b><small>{extra ? '내 근무에 넣었어요. 오늘까지는 되돌릴 수 있어요.' : '오전 9시~오후 2시 · 계산대 · 먼저 받은 사람에게 가요'}</small></span><button className="wc-btn is-outline" onClick={() => { setExtra(!extra); setAsk({ ...ask, x: '' }); setOpen(''); setSay(extra ? '12월 30일 근무를 되돌렸어요. 다시 비어 있는 근무예요.' : '12월 30일 근무를 받아 내 근무에 넣었어요.'); }}>{extra ? '되돌리기' : '내가 할게요'}</button></section>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 급여 명세서 ── */

const PLUS: [string, number, string?][] = [['기본급', 2800000], ['연장 근무', 270000, '12시간 × 15,000원 × 1.5'], ['밥값', 200000]];
const MINUS: [string, number, string?][] = [['소득세와 지방세', 74000], ['사회 보험', 286000, '네 가지를 더했어요']];

const PAYS = { first: '첫 급여', corrected: '고친 명세서', wait: '아직 안 나옴' };

/** 처음에는 금액을 가린다. 시간에 따라 달라지는 항목은 계산을 붙인다. */
export function Payslip({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [show, setShow] = useState(thumb);
  const [say, setSay] = useState('');
  const [old, setOld] = useState(false);
  const id = useId();
  const sum = (l: typeof PLUS) => l.reduce((n, x) => n + x[1], 0);
  const f = (n: number, sign = '') => (show ? sign + won(n) : '금액 가림');
  const list = (t: string, l: typeof PLUS, sign: string, key: string) => (
    <section aria-labelledby={id + key}><h4 id={id + key}>{t}</h4><dl className="sv-sum">{l.map(([n, v, how]) => <div key={n}><dt>{n}{how && show && <small className="op-how">{how}</small>}</dt><dd>{f(v, sign)}</dd></div>)}<div data-total=""><dt>합계</dt><dd>{f(sum(l), sign)}</dd></div></dl></section>
  );
  if (demo.is('wait') && !thumb) return <States demo={demo} show={{}} more={PAYS}><div className="wc ai"><Message heading="1월 급여" icon="schedule" title="아직 명세서가 나오지 않았어요" text="1월 21일에 나와요. 나오면 알려 드려요." action="12월 급여 보기" onAction={demo.back} /></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{ error: <LoadError what="명세서를" heading="12월 급여" retry={demo.back} /> }} more={PAYS}>
      <div className="wc ai">
        <AiHead title="12월 급여" sub="김하늘 · 사원 번호 1024 · 12월 21일에 드렸어요"><button className="wc-btn is-outline" aria-pressed={show} onClick={() => { setShow(!show); setSay(show ? '금액을 가렸어요.' : ''); }}><Icon name={show ? 'visibility' : 'visibility_off'} size={18} />금액 보기</button></AiHead>
        <p className="st-total"><span>통장에 들어온 돈</span><strong>{f(sum(PLUS) - sum(MINUS))}</strong>{show && <small>{demo.is('first') ? '첫 급여라서 견줄 달이 없어요.' : '지난달보다 90,000원 많아요. 연장 근무가 4시간 늘었어요.'}</small>}</p>
        {demo.is('first') && <Notice kind="info" title="첫 급여예요" text="사회 보험은 회사와 반씩 내요. 항목이 궁금하면 물어보기를 눌러 주세요." />}
        {demo.is('corrected') && <section className="ai-box"><h4>12월 23일에 고친 명세서예요</h4><p>{show ? '연장 근무가 10시간에서 12시간으로 늘어 45,000원을 더 드렸어요.' : '연장 근무 시간이 10시간에서 12시간으로 바뀌었어요.'}</p><button className="wc-btn is-text" aria-expanded={old} onClick={() => setOld(!old)}>12월 21일에 받은 것 {old ? '접기' : '보기'}</button>{old && <p>연장 근무 {f(225000)} · 통장에 들어온 돈 {f(sum(PLUS) - sum(MINUS) - 45000)}</p>}</section>}
        <div className="op-two">{list('준 돈', PLUS, '+', 'a')}{list('뺀 돈', MINUS, '−', 'b')}</div>
        <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('예시라서 파일을 만들지 않았어요.')}><Icon name="download" size={18} />내려받기</button><button className="wc-btn is-text" onClick={() => setSay('예시라서 급여 담당에게 보내지 않았어요.')}>금액이 다르면 물어보기</button></div>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 직원 카드 ── */

/** 상태를 점이 아니라 글로 쓴다. 쉬는 사람은 대신할 사람을 보인다. */
export function EmployeeCard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [say, setSay] = useState('');
  const go = (t: string) => setSay(`예시라서 ${josa(t, '을/를')} 열지 않았어요.`);
  const id = useId();
  const face = (t: string) => <span className="op-face" aria-hidden="true">{t}</span>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="직원 카드" title="직원 카드" />, error: <LoadError what="직원 카드를" heading="직원 카드" retry={demo.back} /> }} more={{ busy: '바쁨', far: '시간대가 다름', left: '회사를 떠남' }}>
      <div className="wc ai">
        <article className="ai-answer" aria-labelledby={`${id}a`}>
          <div className="sv-place">{face('하늘')}<div className="ai-grow"><h3 id={`${id}a`}>김하늘</h3><p className="wc-muted">디자인 팀 · 화면 설계</p></div></div>
          {demo.is('busy') ? <Mark state="warn" icon="schedule">오후 4시까지 회의 중이에요</Mark> : demo.is('far') ? <Mark icon="bedtime">그곳은 지금 오전 2시예요</Mark> : demo.is('left') ? <Mark icon="block">11월 30일에 회사를 떠났어요</Mark> : <Mark state="ok" icon="check">지금 연락할 수 있어요</Mark>}
          {demo.is('far') && <p className="wc-muted">시애틀에 있어요. 쪽지를 보내면 그곳 아침에 알려요.</p>}
          {demo.is('busy') && <p className="wc-muted">쪽지를 보내면 회의가 끝난 뒤에 알려요.</p>}
          {demo.is('left') ? <p>하던 일은 <b>이서윤</b> 님이 맡았어요.</p> : <><dl className="ai-facts"><dt>일하는 때</dt><dd>{demo.is('far') ? '평일 오전 9시~오후 6시 (한국 시각으로 오전 2시~오전 11시)' : '평일 오전 10시~오후 7시'}</dd><dt>맡은 일</dt><dd>결제 화면, 디자인 원본</dd><dt>함께 일해요</dt><dd>이서윤 님의 팀</dd></dl></>}
          {demo.is('left') ? <div className="wc-row"><button className="wc-btn is-filled" onClick={() => go('쪽지')}>이서윤 님에게 쪽지</button></div> : <div className="wc-row"><button className="wc-btn is-filled" aria-label="김하늘 님에게 쪽지 보내기" onClick={() => go('쪽지')}>쪽지 보내기</button><button className="wc-btn is-outline" aria-label="김하늘 님과 일정 잡기" onClick={() => go('일정')}>일정 잡기</button></div>}
        </article>
        <article className="ai-answer" aria-labelledby={`${id}b`}>
          <div className="sv-place">{face('바다')}<div className="ai-grow"><h3 id={`${id}b`}>박바다</h3><p className="wc-muted">운영 팀 · 재고</p></div></div>
          <Mark icon="event_busy">12월 28일까지 자리에 없어요</Mark>
          <p>급한 일은 <b>최나무</b> 님이 대신 봐요.</p>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={() => go('쪽지')}>최나무 님에게 쪽지</button></div>
        </article>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 입사 할 일 ── */

const TODO: { when: string; list: { id: string; name: string; long: string; /** 남이 해 줄 일 */ who?: string; /** 골라서 할 일 */ pick?: boolean }[] }[] = [
  { when: '첫날', list: [{ id: 'a', name: '노트북 받고 켜 보기', long: '20분' }, { id: 'b', name: '팀 사람들과 인사하기', long: '30분' }] },
  { when: '첫 주', list: [{ id: 'c', name: '보안 교육 듣기', long: '40분' }, { id: 'd', name: '개발 도구 깔기', long: '1시간' }, { id: 'e', name: '회사 카드 만들기', long: '', who: '총무 팀이 하고 있어요 · 12월 24일까지' }] },
  { when: '첫 달', list: [{ id: 'f', name: '작은 일 하나 끝내 보기', long: '안 해도 괜찮아요', pick: true }] },
];

/** 남이 해 줄 일은 내 할 일로 세지 않는다. 막히면 바로 알린다. */
export function OnboardingChecklist({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState(['a']);
  const [stuck, setStuck] = useState<string[]>([]);
  const [moved, setMoved] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const mine = TODO.flatMap((t) => t.list).filter((x) => !x.who && !x.pick);
  const rest = (list: string[]) => mine.filter((x) => !list.includes(x.id)).length;
  const left = rest(done);
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ late: '날짜가 지난 일' }}>
      <div className="wc ai">
        <AiHead title="김하늘 님의 첫 달" sub={left ? `꼭 할 일이 ${left}개 남았어요` : '내가 할 일을 다 했어요'} />
        {demo.is('late') && !done.includes('c') && <section className="ai-box" role="status"><h4>{moved ? '보안 교육을 내일까지로 바꿨어요' : '보안 교육이 이틀 늦었어요'}</h4><p>{moved ? '최나무 님에게도 알렸어요.' : '12월 22일까지였어요. 언제 할지 다시 정해 주세요.'}</p>{!moved && <button className="wc-btn is-outline" onClick={() => { setMoved(true); setSay('보안 교육을 내일까지로 바꿨어요.'); }}>내일까지로 바꾸기</button>}</section>}
        {TODO.map((t, n) => <section key={t.when} aria-labelledby={id + n}><h4 id={id + n}>{t.when}</h4><ul className="ai-list">{t.list.map((x) => x.who
          ? <li key={x.id}><Icon name="hourglass_empty" size={20} /><span className="ai-grow"><b>{x.name}</b><small>{x.who}</small></span></li>
          : <li key={x.id}><label className="st-task"><input type="checkbox" checked={done.includes(x.id)} onChange={(e) => { const n = e.target.checked ? [...done, x.id] : done.filter((d) => d !== x.id); setDone(n); setStuck(stuck.filter((d) => d !== x.id)); setSay(!rest(n) ? '다 했어요. 다음은 팀 회의에서 한 일을 나눠 보세요.' : `꼭 할 일이 ${rest(n)}개 남았어요.`); }} /><span><b>{x.name}</b>{x.pick && <Mark>골라서 하기</Mark>}<small>{stuck.includes(x.id) ? '막혔다고 최나무 님에게 알렸어요' : x.long}</small></span></label>
            {!done.includes(x.id) && !stuck.includes(x.id) && <button className="wc-btn is-text" aria-label={`${x.name}, 막혔어요`} onClick={() => { setStuck([...stuck, x.id]); setSay('최나무 님에게 무엇이 막혔는지 보냈어요.'); }}>막혔어요</button>}</li>)}</ul></section>)}
        {!thumb && <p className="wc-muted">모르는 것은 최나무 님에게 물어보세요. 오늘은 오후 5시까지 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 평가 적기 ── */

const LEVELS = [['more', '더 필요해요', '도움을 받아 일부를 했어요'], ['met', '해냈어요', '약속한 만큼 했어요'], ['over', '더 해냈어요', '약속보다 넓게 도움이 됐어요']];
const GOALS = [{ id: 'g1', name: '결제 화면을 새로 만들기', sub: '10월까지 · 단계를 5개에서 3개로' }, { id: 'g2', name: '팀에 디자인 원본 알려 주기', sub: '한 달에 한 번 모임' }];

const KEPT = '오후 2시 5분에 이 기기에 저장했어요.';
/** 서로 보낸 뒤에 열리는 상대의 글. */
const LEAD = { g1: ['해냈어요', '결제 단계가 줄어든 뒤 손님 문의도 줄었다. 일정도 지켰다.'], g2: ['더 해냈어요', '모임 자료를 다른 팀도 쓰고 있다.'] } as Record<string, string[]>;

/** 한 일을 먼저 적고 단계를 고른다. 단계의 뜻을 글로 쓴다. */
export function PerformanceReview({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [text, setText] = useState<Record<string, string>>({ g1: '9월에 3단계로 줄여 내보냈다. 중간에 그만두는 사람이 줄었다.' });
  const [level, setLevel] = useState<Record<string, string>>({ g1: 'met' });
  const [bad, setBad] = useState<{ id: string; text: boolean; level: boolean } | null>(null);
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const open = demo.is('shared', 'disagreed');
  const [talk, setTalk] = useState(false);
  const send = () => {
    const miss = GOALS.find((g) => !text[g.id]?.trim() || !level[g.id]);
    if (miss) {
      const no = { id: miss.id, text: !text[miss.id]?.trim(), level: !level[miss.id] };
      setBad(no); setSay('');
      document.getElementById(id + miss.id + (no.text ? '' : 'l'))?.querySelector<HTMLElement>('input')?.focus();
      if (no.text) document.getElementById(id + miss.id)?.focus();
    } else { setSent(true); setSay('이서윤 님에게 보냈어요. 이서윤 님의 글은 1월 5일에 함께 열려요.'); }
  };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ shared: '서로 열림', disagreed: '의견이 다름' }}>
      <div className="wc ai">
        <AiHead title="하반기 돌아보기" sub={open ? '1월 5일에 서로의 글이 열렸어요' : '내가 쓰는 글 · 이서윤 님만 볼 수 있어요'} />
        {demo.is('failed') && <Notice title="보내지 못했어요" text="쓴 글은 이 기기에 있어요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        {GOALS.map((g) => (
          <fieldset key={g.id} className="ai-answer" disabled={sent || open}><legend className="wc-visually-hidden">{g.name}, {g.sub}</legend>
            <div aria-hidden="true"><b className="st-name">{g.name}</b><small>{g.sub}</small></div>
            <div className="ai-field"><label htmlFor={id + g.id}>한 일과 근거</label><textarea id={id + g.id} className="wc-input" rows={2} value={text[g.id] ?? ''} aria-invalid={(bad?.id === g.id && bad.text) || undefined} aria-describedby={`${id}${g.id}e`} onChange={(e) => { setText({ ...text, [g.id]: e.target.value }); if (bad?.id === g.id) setBad({ ...bad, text: !e.target.value.trim() }); setSay(KEPT); }} /></div>
            <div className="sv-picks" id={`${id}${g.id}l`} role="radiogroup" aria-label={`${g.name} 단계`} aria-describedby={`${id}${g.id}e`}>{LEVELS.map(([v, n, d]) => <Pick key={v} name={`${id}${g.id}l`} on={level[g.id] === v} onPick={() => { setLevel({ ...level, [g.id]: v }); if (bad?.id === g.id) setBad({ ...bad, level: false }); setSay(KEPT); }} title={n} note={d} />)}</div>
            <span id={`${id}${g.id}e`} className="wc-error">{bad?.id === g.id && (bad.text && bad.level ? '한 일을 쓰고 단계를 골라 주세요.' : bad.text ? '한 일을 써 주세요.' : bad.level ? '단계를 골라 주세요.' : '')}</span>
            {open && <div className="ai-box"><p><b>이서윤 님의 글 · {demo.is('disagreed') && g.id === 'g1' ? '더 필요해요' : LEAD[g.id][0]}</b><small>{demo.is('disagreed') && g.id === 'g1' ? '단계는 줄었지만 약속한 10월보다 한 달 늦었다.' : LEAD[g.id][1]}</small></p></div>}
          </fieldset>
        ))}
        {demo.is('disagreed') ? <section className="ai-box"><h4>첫 번째 목표의 단계가 서로 달라요</h4><p>만나서 이야기한 뒤에 함께 정해요. 그 전에는 정해지지 않아요.</p><button className="wc-btn is-filled" aria-pressed={talk} onClick={() => { setTalk(!talk); setSay(talk ? '부탁을 거뒀어요.' : '이서윤 님에게 이야기할 때를 정하자고 했어요. (예시)'); }}>이야기할 때 잡기</button></section>
        : !open && <div className="wc-row"><button className="wc-btn is-filled" disabled={sent} onClick={send}>{sent ? '보냈어요' : '이서윤 님에게 보내기'}</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

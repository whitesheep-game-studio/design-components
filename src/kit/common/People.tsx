import { useId, useRef, useState } from 'react';
import { Icon, type IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Pick, Say, won } from './Place';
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
  const [state, setState] = useState<'before' | 'work' | 'rest' | 'done'>('before');
  const [log, setLog] = useState<string[][]>([]);
  const [fix, setFix] = useState<'ask' | 'sent' | ''>('ask');
  const [say, setSay] = useState('');
  const step = (to: typeof state, what: string, at: string) => { setState(to); setLog([...log, [what, at]]); setSay(`${at}에 ${josa(what, '을/를')} 찍었어요.`); };
  const back = () => { const now = log.slice(0, -1); setLog(now); setState(now.length === 0 ? 'before' : now.at(-1)![0] === '쉬기' ? 'rest' : 'work'); setSay('방금 찍은 것을 되돌렸어요.'); };
  const word = { before: '아직 출근 전이에요', work: '일하는 중이에요', rest: '쉬는 중이에요', done: '오늘 일을 마쳤어요' }[state];
  return (
    <div className="wc ai">
      {fix === 'ask' && <section className="ai-box sv-picked"><span className="ai-grow"><b>어제 퇴근을 안 찍었어요</b><small>12월 22일 · 근무표로는 오후 6시에 끝나요</small></span><button className="wc-btn is-outline" onClick={() => { setFix('sent'); setSay('오후 6시로 고쳐 달라고 보냈어요. 원래 기록도 남아요.'); }}>오후 6시로 고침 요청</button></section>}
      <section className="ai-answer op-clock" data-state={state}>
        <h3>{word}</h3>
        <p>{state === 'done' ? log.some(([w]) => w === '쉬기') ? '8시간 6분 일하고 1시간 쉬었어요' : '9시간 6분 일했어요' : state === 'before' ? '오늘 근무 오전 9시~오후 6시' : '오전 8시 56분부터 일했어요'}</p>
        {state === 'before' && <button className="wc-btn is-filled op-big" onClick={() => step('work', '출근', '오전 8시 56분')}>출근 찍기</button>}
        {state === 'work' && <button className="wc-btn is-filled op-big" onClick={() => step('done', '퇴근', '오후 6시 2분')}>퇴근 찍기</button>}
        {state === 'rest' && <button className="wc-btn is-filled op-big" onClick={() => step('work', '다시 일하기', '오후 1시')}>다시 일하기</button>}
        {state === 'work' && !log.some(([w]) => w === '쉬기') && <button className="wc-btn is-outline" onClick={() => step('rest', '쉬기', '오후 12시')}>쉬기</button>}
      </section>
      {log.length > 0 && <section><h4>오늘 기록</h4><ul className="ai-list">{log.map(([w, t], i) => <li key={i}><span className="ai-grow">{w}</span><b>{t}</b>{i === log.length - 1 && <button className="wc-btn is-text" aria-label={`${w} 되돌리기`} onClick={back}>되돌리기</button>}</li>)}</ul></section>}
      {!thumb && <p className="wc-muted">찍을 때만 매장 근처인지 확인해요. 계속 따라가지 않아요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 휴가 신청 ── */

const LEAVES = [{ id: 'year', name: '연차', left: 6.5 }, { id: 'sick', name: '병가', left: 10 }];
const DAYS = [['24', '목'], ['25', '금', '쉬는 날'], ['26', '토', '주말'], ['27', '일', '주말'], ['28', '월'], ['29', '화'], ['30', '수'], ['31', '목']];

/** 쉬는 날을 빼고 센다. 까닭을 꼭 쓰게 하지 않는다. */
export function LeaveRequest({ thumb = false }: P = {}) {
  const [kind, setKind] = useState('year');
  const [from, setFrom] = useState('24');
  const [to, setTo] = useState('28');
  const [half, setHalf] = useState(false);
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const k = LEAVES.find((l) => l.id === kind)!;
  const span = DAYS.filter(([d]) => d >= from && d <= to);
  const off = span.filter((d) => d[2]).length;
  const use = half && from === to ? 0.5 : span.length - off;
  const wrong = to < from ? '끝나는 날이 시작하는 날보다 빨라요.' : use > k.left ? `${use - k.left}일이 모자라요.` : '';
  if (sent) return (
    <div className="wc ai">
      <section className="ai-box"><h3 ref={title} tabIndex={-1}>{k.name} {use}일을 신청했어요</h3><p>12월 {from}일{from !== to && `~${to}일`}{half && from === to && ' 오전'} · 이서윤 님이 승인하면 알려 드려요.</p><button className="wc-btn is-outline" onClick={() => { setSent(false); setSay('신청을 거뒀어요.'); }}>신청 거두기</button></section>
    </div>
  );
  const day = (label: string, key: string, v: string, set: (v: string) => void) => <div className="ai-field"><label htmlFor={id + key}>{label}</label><select id={id + key} className="ws-select" value={v} onChange={(e) => { set(e.target.value); setHalf(false); }}>{DAYS.filter((d) => !d[2]).map(([d, w]) => <option key={d} value={d}>12월 {d}일 {w}요일</option>)}</select></div>;
  return (
    <div className="wc ai">
      <h3>휴가 신청</h3>
      <fieldset className="sv-picks"><legend className="wc-visually-hidden">휴가 종류</legend>{LEAVES.map((l) => <Pick key={l.id} name={`${id}k`} on={kind === l.id} onPick={() => setKind(l.id)} title={l.name} end={`${l.left}일 남음`} />)}</fieldset>
      <div className="op-two">{day('시작하는 날', 'f', from, (v) => { setFrom(v); if (to < v) setTo(v); })}{day('끝나는 날', 't', to, setTo)}</div>
      {from === to && <label className="wc-row st-switch"><input type="checkbox" checked={half} onChange={(e) => setHalf(e.target.checked)} />오전만 쉬기</label>}
      <div className="ai-box" role="status">{wrong ? <p className="wc-error">{wrong}</p> : <><p><b>{use}일을 써요</b>{off > 0 && ` · 주말과 쉬는 날 ${off}일은 뺐어요`}</p><p className="wc-muted">쓰고 나면 {k.name}가 {k.left - use}일 남아요.</p></>}</div>
      {from <= '29' && to >= '28' && !wrong && <p className="ai-warn"><Icon name="info" size={18} />28일에는 팀에서 2명이 이미 쉬어요. 그래도 신청할 수 있어요.</p>}
      <div className="ai-field"><label htmlFor={`${id}m`}>보탤 말 (안 써도 돼요)</label><input id={`${id}m`} className="wc-input" placeholder="예: 급한 일은 박바다 님이 봐요" /></div>
      <button className="wc-btn is-filled" disabled={!!wrong} onClick={() => { setSent(true); setTimeout(() => title.current?.focus()); }}>{use}일 신청하기</button>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 팀 휴가 달력 ── */

const WEEK = ['28 월', '29 화', '30 수', '31 목'];
const TEAM: [string, string[]][] = [['김하늘', ['off', 'off', '', '']], ['박바다', ['off', '', '', 'am']], ['이서윤', ['', 'wait', '', '']], ['최나무', ['', '', '', '']]];
const LEAVE = { off: '쉼', am: '오전 쉼', wait: '기다리는 중' } as Record<string, string>;

/** 까닭은 보이지 않는다. 자리가 모자란 날을 먼저 알린다. */
export function LeaveCalendar({ thumb = false }: P = {}) {
  const [ok, setOk] = useState(false);
  const [say, setSay] = useState('');
  const rows = TEAM.map(([n, d]) => [n, d.map((x) => (x === 'wait' && ok ? 'off' : x))] as const);
  const here = WEEK.map((_, i) => rows.filter(([, d]) => d[i] !== 'off' && d[i] !== 'am').length);
  return (
    <div className="wc ai">
      <AiHead title="팀 휴가" sub="12월 28일~31일 · 3명보다 적으면 알려 드려요" />
      <div className="op-scroll"><table className="st-table op-week">
        <caption className="wc-visually-hidden">사람마다 쉬는 날</caption>
        <thead><tr><th scope="col">이름</th>{WEEK.map((w) => <th key={w} scope="col">{w}</th>)}</tr></thead>
        <tbody>{rows.map(([n, d]) => <tr key={n}><th scope="row">{n}</th>{d.map((x, i) => <td key={i} data-state={x || undefined}><span>{x ? LEAVE[x] : <span className="wc-visually-hidden">일함</span>}</span></td>)}</tr>)}</tbody>
        <tfoot><tr><th scope="row">있는 사람</th>{here.map((n, i) => <td key={i} data-short={n < 3 || undefined}>{n}명{n < 3 && <Icon name="warning" size={16} />}</td>)}</tr></tfoot>
      </table></div>
      {!ok && <section className="ai-box sv-picked"><span className="ai-grow"><b>이서윤 님이 29일에 쉬고 싶어 해요</b><small>승인하면 29일에 2명이 남아요.</small></span><button className="wc-btn is-filled" onClick={() => { setOk(true); setSay('승인했어요. 29일에는 2명이 있어요.'); }}>승인하기</button></section>}
      {!thumb && <p className="wc-muted">왜 쉬는지는 본인과 승인하는 사람만 볼 수 있어요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 근무 교대표 ── */

const SHIFTS = [{ id: 'a', day: '12월 24일 목요일', time: '오전 9시~오후 6시', spot: '계산대' }, { id: 'b', day: '12월 26일 토요일', time: '오후 1시~오후 10시', spot: '안내' }, { id: 'c', day: '12월 28일 월요일', time: '오전 9시~오후 6시', spot: '창고' }];
const MATES = [{ id: 'sea', name: '박바다' }, { id: 'tree', name: '최나무', off: '전날 밤 10시에 끝나서 쉬는 시간이 모자라요' }, { id: 'yun', name: '이서윤', off: '같은 때 근무가 있어요' }];

/** 상대가 받아들일 때까지는 내 근무다. 못 고르는 까닭을 쓴다. */
export function ShiftSchedule({ thumb = false }: P = {}) {
  const [open, setOpen] = useState('');
  const [who, setWho] = useState('');
  const [ask, setAsk] = useState<Record<string, string>>({});
  const [extra, setExtra] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <div className="wc ai">
      <AiHead title="내 근무" sub="다음 근무는 내일 오전 9시예요" />
      <ul className="op-cards">{SHIFTS.map((s) => (
        <li key={s.id} className="ai-answer">
          <div className="ai-head"><div><b>{s.day}</b><p>{s.time} · {s.spot}</p>{ask[s.id] && <Mark state="warn" icon="hourglass_empty">{`${ask[s.id]} 님의 답을 기다려요`}</Mark>}</div>
            {ask[s.id] ? <button className="wc-btn is-text" aria-label={`${s.day} 바꾸기 요청 거두기`} onClick={() => { setAsk({ ...ask, [s.id]: '' }); setSay('요청을 거뒀어요.'); }}>거두기</button> : <button className="wc-btn is-outline" aria-expanded={open === s.id} aria-label={`${s.day} 근무 바꾸기`} onClick={() => { setOpen(open === s.id ? '' : s.id); setWho(''); }}>바꾸기</button>}</div>
          {open === s.id && <fieldset className="sv-picks"><legend>누구에게 부탁할까요?</legend>{MATES.map((m) => <Pick key={m.id} name={id} on={who === m.name} off={!!m.off} onPick={() => setWho(m.name)} title={m.name} note={m.off ?? '이날 비어 있어요'} />)}<p className="wc-muted">받아들이기 전까지는 내 근무예요.</p><button className="wc-btn is-filled" disabled={!who} onClick={() => { setAsk({ ...ask, [s.id]: who }); setOpen(''); setSay(`${who} 님에게 부탁했어요.`); }}>부탁하기</button></fieldset>}
        </li>
      ))}</ul>
      <section className="ai-box sv-picked"><span className="ai-grow"><b>비어 있는 근무: 12월 30일 수요일</b><small>오전 9시~오후 2시 · 계산대 · 먼저 받은 사람에게 가요</small></span><button className="wc-btn is-outline" disabled={extra} onClick={() => { setExtra(true); setSay('12월 30일 근무를 받았어요.'); }}>{extra ? '받았어요' : '내가 할게요'}</button></section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 급여 명세서 ── */

const PLUS: [string, number, string?][] = [['기본급', 2800000], ['연장 근무', 270000, '12시간 × 15,000원 × 1.5'], ['밥값', 200000]];
const MINUS: [string, number, string?][] = [['소득세와 지방세', 74000], ['사회 보험', 286000, '네 가지를 더했어요']];

/** 처음에는 금액을 가린다. 시간에 따라 달라지는 항목은 계산을 붙인다. */
export function Payslip({ thumb = false }: P = {}) {
  const [show, setShow] = useState(thumb);
  const [say, setSay] = useState('');
  const id = useId();
  const sum = (l: typeof PLUS) => l.reduce((n, x) => n + x[1], 0);
  const f = (n: number, sign = '') => (show ? sign + won(n) : '금액 가림');
  const list = (t: string, l: typeof PLUS, sign: string, key: string) => (
    <section aria-labelledby={id + key}><h4 id={id + key}>{t}</h4><dl className="sv-sum">{l.map(([n, v, how]) => <div key={n}><dt>{n}{how && show && <small className="op-how">{how}</small>}</dt><dd>{f(v, sign)}</dd></div>)}<div data-total=""><dt>합계</dt><dd>{f(sum(l), sign)}</dd></div></dl></section>
  );
  return (
    <div className="wc ai">
      <AiHead title="12월 급여" sub="김하늘 · 사원 번호 1024 · 12월 21일에 드렸어요"><button className="wc-btn is-outline" aria-pressed={show} onClick={() => { setShow(!show); setSay(show ? '금액을 가렸어요.' : ''); }}><Icon name={show ? 'visibility' : 'visibility_off'} size={18} />금액 보기</button></AiHead>
      <p className="st-total"><span>통장에 들어온 돈</span><strong>{f(sum(PLUS) - sum(MINUS))}</strong>{show && <small>지난달보다 90,000원 많아요. 연장 근무가 4시간 늘었어요.</small>}</p>
      <div className="op-two">{list('준 돈', PLUS, '+', 'a')}{list('뺀 돈', MINUS, '−', 'b')}</div>
      <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('예시라서 파일을 만들지 않았어요.')}><Icon name="download" size={18} />내려받기</button><button className="wc-btn is-text" onClick={() => setSay('예시라서 급여 담당에게 보내지 않았어요.')}>금액이 다르면 물어보기</button></div>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 직원 카드 ── */

/** 상태를 점이 아니라 글로 쓴다. 쉬는 사람은 대신할 사람을 보인다. */
export function EmployeeCard({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const go = (t: string) => setSay(`예시라서 ${josa(t, '을/를')} 열지 않았어요.`);
  const id = useId();
  const face = (t: string) => <span className="op-face" aria-hidden="true">{t}</span>;
  return (
    <div className="wc ai">
      <article className="ai-answer" aria-labelledby={`${id}a`}>
        <div className="sv-place">{face('하늘')}<div className="ai-grow"><h3 id={`${id}a`}>김하늘</h3><p className="wc-muted">디자인 팀 · 화면 설계</p></div></div>
        <Mark state="ok" icon="check">지금 연락할 수 있어요</Mark>
        <dl className="ai-facts"><dt>일하는 때</dt><dd>평일 오전 10시~오후 7시</dd><dt>맡은 일</dt><dd>결제 화면, 디자인 원본</dd><dt>함께 일해요</dt><dd>이서윤 님의 팀</dd></dl>
        <div className="wc-row"><button className="wc-btn is-filled" aria-label="김하늘 님에게 쪽지" onClick={() => go('쪽지')}>쪽지 보내기</button><button className="wc-btn is-outline" aria-label="김하늘 님과 일정 잡기" onClick={() => go('일정')}>일정 잡기</button></div>
      </article>
      <article className="ai-answer" aria-labelledby={`${id}b`}>
        <div className="sv-place">{face('바다')}<div className="ai-grow"><h3 id={`${id}b`}>박바다</h3><p className="wc-muted">운영 팀 · 재고</p></div></div>
        <Mark icon="event_busy">12월 28일까지 자리에 없어요</Mark>
        <p>급한 일은 <b>최나무</b> 님이 대신 봐요.</p>
        <div className="wc-row"><button className="wc-btn is-filled" onClick={() => go('쪽지')}>최나무 님에게 쪽지</button></div>
      </article>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 입사 할 일 ── */

const TODO = [
  { when: '첫날', list: [{ id: 'a', name: '노트북 받고 켜 보기', long: '20분' }, { id: 'b', name: '팀 사람들과 인사하기', long: '30분' }] },
  { when: '첫 주', list: [{ id: 'c', name: '보안 교육 듣기', long: '40분' }, { id: 'd', name: '개발 도구 깔기', long: '1시간' }, { id: 'e', name: '회사 카드 만들기', long: '', who: '총무 팀이 하고 있어요 · 12월 24일까지' }] },
  { when: '첫 달', list: [{ id: 'f', name: '작은 일 하나 끝내 보기', long: '골라서 하기' }] },
];

/** 남이 해 줄 일은 내 할 일로 세지 않는다. 막히면 바로 알린다. */
export function OnboardingChecklist({ thumb = false }: P = {}) {
  const [done, setDone] = useState(['a']);
  const [stuck, setStuck] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const mine = TODO.flatMap((t) => t.list).filter((x) => !('who' in x));
  const left = mine.length - done.length;
  return (
    <div className="wc ai">
      <AiHead title="김하늘 님의 첫 달" sub={left ? `내가 할 일 ${left}개 남았어요` : '내가 할 일을 다 했어요'} />
      {TODO.map((t) => <section key={t.when} aria-labelledby={id + t.when}><h4 id={id + t.when}>{t.when}</h4><ul className="ai-list">{t.list.map((x) => 'who' in x
        ? <li key={x.id}><Icon name="hourglass_empty" size={20} /><span className="ai-grow"><b>{x.name}</b><small>{x.who as string}</small></span></li>
        : <li key={x.id}><label className="st-task"><input type="checkbox" checked={done.includes(x.id)} onChange={(e) => { const n = e.target.checked ? [...done, x.id] : done.filter((d) => d !== x.id); setDone(n); if (stuck === x.id) setStuck(''); setSay(n.length === mine.length ? '다 했어요. 다음은 팀 회의에서 한 일을 나눠 보세요.' : `${mine.length - n.length}개 남았어요.`); }} /><span><b>{x.name}</b><small>{stuck === x.id ? '막혔다고 최나무 님에게 알렸어요' : x.long}</small></span></label>
          {!done.includes(x.id) && stuck !== x.id && <button className="wc-btn is-text" aria-label={`${x.name}, 막혔어요`} onClick={() => { setStuck(x.id); setSay('최나무 님에게 무엇이 막혔는지 보냈어요.'); }}>막혔어요</button>}</li>)}</ul></section>)}
      {!thumb && <p className="wc-muted">모르는 것은 최나무 님에게 물어보세요. 오늘은 오후 5시까지 있어요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 평가 적기 ── */

const LEVELS = [['more', '더 필요해요', '도움을 받아 일부를 했어요'], ['met', '해냈어요', '약속한 만큼 했어요'], ['over', '더 해냈어요', '약속보다 넓게 도움이 됐어요']];
const GOALS = [{ id: 'g1', name: '결제 화면을 새로 만들기', sub: '10월까지 · 단계를 5개에서 3개로' }, { id: 'g2', name: '팀에 디자인 원본 알려 주기', sub: '한 달에 한 번 모임' }];

/** 한 일을 먼저 적고 단계를 고른다. 단계의 뜻을 글로 쓴다. */
export function PerformanceReview({ thumb = false }: P = {}) {
  const [text, setText] = useState<Record<string, string>>({ g1: '9월에 3단계로 줄여 내보냈다. 중간에 그만두는 사람이 줄었다.' });
  const [level, setLevel] = useState<Record<string, string>>({ g1: 'met' });
  const [bad, setBad] = useState('');
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const send = () => {
    const miss = GOALS.find((g) => !text[g.id]?.trim() || !level[g.id]);
    setBad(miss?.id ?? '');
    if (miss) { setSay(''); document.getElementById(id + miss.id)?.focus(); } else { setSent(true); setSay('이서윤 님에게 보냈어요. 이서윤 님의 글은 1월 5일에 함께 열려요.'); }
  };
  return (
    <div className="wc ai">
      <AiHead title="하반기 돌아보기" sub="내가 쓰는 글 · 이서윤 님만 볼 수 있어요" />
      {GOALS.map((g) => (
        <fieldset key={g.id} className="ai-answer" disabled={sent}><legend className="wc-visually-hidden">{g.name}</legend>
          <div aria-hidden="true"><b className="st-name">{g.name}</b><small>{g.sub}</small></div>
          <div className="ai-field"><label htmlFor={id + g.id}>한 일과 근거</label><textarea id={id + g.id} className="wc-input" rows={2} value={text[g.id] ?? ''} aria-invalid={bad === g.id || undefined} aria-describedby={`${id}${g.id}e`} onChange={(e) => { setText({ ...text, [g.id]: e.target.value }); setSay('저장했어요.'); }} /></div>
          <div className="sv-picks" role="radiogroup" aria-label={`${g.name} 단계`}>{LEVELS.map(([v, n, d]) => <Pick key={v} name={`${id}${g.id}l`} on={level[g.id] === v} onPick={() => { setLevel({ ...level, [g.id]: v }); setSay('저장했어요.'); }} title={n} note={d} />)}</div>
          <span id={`${id}${g.id}e`} className="wc-error">{bad === g.id && '한 일을 쓰고 단계를 골라 주세요.'}</span>
        </fieldset>
      ))}
      <div className="wc-row"><button className="wc-btn is-filled" disabled={sent} onClick={send}>{sent ? '보냈어요' : '이서윤 님에게 보내기'}</button></div>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

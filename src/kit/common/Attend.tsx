import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Choose, days, digits, first, hours, mins } from './crew';
import type { Box } from './crew';
import { Chips, Field, Go, Head, Kv, Line, Off, num, see } from './desk';
import type { P } from './desk';
import { Bar, clock, dayOf } from './office';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.28.0 근태 관리 8종.
 * 사람과 때는 지어낸 예시다. 오래 일한 것을 칭찬하지 않고, 쉬는 까닭을 묻지 않고, 빠진 기록을 짐작해 채우지 않는다. 한 주의 끝과 연차 날 수는 앱이 넘긴다고 본다.
 */

/* ── 출퇴근 고치기 ── */

/** 찍힌 때와 고칠 때를 나란히 둔다. 찍힌 기록은 지우지 않는다. 바뀌는 시간을 미리 쓴다. */
export function TimeCorrection({ thumb = false, came = '09:02', rest = 60 }: P & { came?: string; rest?: number } = {}) {
  const [a, setA] = useState(came);
  const [b, setB] = useState('18:10');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setA(came); setB(s === 'late' ? '01:20' : '18:10'); setWhy(['failed', 'back', 'late'].includes(s) ? '찍는 것을 잊었어요' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), out = useRef<Box>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const from = mins(a), raw = mins(b), next = raw <= from, to = next ? raw + 1440 : raw, work = to - from - rest, ok = Number.isFinite(work) && work > 0 && work < 960;
  const go = () => { const m = !ok ? 'time' : !why ? 'why' : ''; setBad(m); if (m === 'time') out.current?.focus(); else if (m) area.current?.querySelector('button')?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '다음 날 끝남', back: '되돌아옴', closed: '닫은 달' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={demo.is('closed') ? '11월 26일 목요일' : '12월 24일 목요일'} title={send.done ? '정강 팀장에게 보냈어요' : '퇴근을 찍지 않았어요'} sub={send.done ? '답이 올 때까지 찍힌 기록이 그대로 있어요' : '언제 끝났는지 알려 주세요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {demo.is('back') && !send.done && <Notice title="다시 봐 달라고 해요" text="정강 팀장: 그날 6시에 창고 문을 닫았어요. 때를 한 번 더 봐 주세요." />}
        <Kv rows={[['찍힌 때', `${clock(mins(came))} ~ 없음`], ['고칠 때', <b key="n">{ok ? `${clock(from)} ~ ${next ? '다음 날 ' : ''}${clock(raw)}` : '-'}</b>], ['일한 시간', ok ? `모름에서 ${hours(work)}으로. 쉰 때 ${hours(rest)}을 뺐어요` : '-']]} />
        {!thumb && !send.done && <><Field label="출근" type="time" short value={a} onChange={(v) => { setA(v); setBad(''); }} /><Field label="퇴근" type="time" short at={out} value={b} onChange={(v) => { setB(v); setBad(''); }} err={bad === 'time' && '출근보다 뒤인 때를 넣어 주세요'} hint={next && ok ? '다음 날 아침에 끝난 것으로 셈했어요' : undefined} />
          <Chips legend="왜 고치나요?" area={area} all={['찍는 것을 잊었어요', '기계가 안 됐어요', '밖에서 일했어요']} on={[why]} onPick={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '하나를 골라 주세요'} />
          {demo.is('closed') && <Line icon="info">11월은 이미 닫았어요. 더 받을 돈은 12월 급여에 더해요</Line>}
          <p className="wc-muted">찍힌 기록은 지우지 않아요. 고친 때와 함께 남아요.</p>
          {send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="고쳐 달라고 하기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 더 일하기 부탁 ── */

/** 이번 주 시간에 더해 먼저 보인다. 넘으면 보내지 못하고 다른 길을 쓴다. 회사가 부탁하면 안 해도 된다고 쓴다. */
export function OvertimeRequest({ thumb = false, cap = 52 }: P & { /** 한 주에 일할 수 있는 끝 */ cap?: number } = {}) {
  const [n, setN] = useState('2');
  const [what, setWhat] = useState('');
  const [as, setAs] = useState('pay');
  const [bad, setBad] = useState('');
  const [said, setSaid] = useState('');
  const demo = useDemoState((s) => { setN(s === 'over' ? '4' : '2'); setWhat(['failed', 'over'].includes(s) ? '월요일에 나갈 짐 싸기' : ''); setAs('pay'); setBad(''); setSaid(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const used = demo.is('over') ? 49 : 44, add = num(n), sum = used + add, over = sum - cap, asked = demo.is('asked');
  const go = () => { const m = !add || over > 0 ? 'n' : !what.trim() ? 'what' : ''; setBad(m); if (m) (m === 'n' ? a : b).current?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '넘음', asked: '회사가 부탁함' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 26일 토요일" title={send.done ? '정강 팀장에게 물었어요' : said ? (said === 'yes' ? '2시간 더 일하기로 했어요' : '안 하기로 했어요') : asked ? '정강 팀장이 2시간 더 일할 수 있는지 물어요' : '더 일해도 되는지 먼저 물어요'} sub={send.done ? '답이 오기 전에는 시작하지 않아요' : said === 'no' ? '까닭은 묻지 않아요. 팀장에게 답만 갔어요' : asked && !said ? '월요일에 나갈 짐을 싸요. 안 해도 괜찮아요' : `이번 주는 ${used}시간 일했어요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {said !== 'no' && <div className="of-meter"><p><b>더하면</b><span>{cap}시간 가운데 {sum}시간</span></p><Bar parts={[used, add]} all={Math.max(cap, sum)} mark={cap} over={over > 0} /><p className="wc-muted">{over > 0 ? `${over}시간이 넘어요` : `더하고 나면 이번 주에 ${-over}시간 남아요`}</p></div>}
        {!thumb && !send.done && (asked ? !said && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setSaid('yes'); see(title); }}>할게요</button><button className="wc-btn is-outline" onClick={() => { setSaid('no'); see(title); }}>안 할게요</button></div>
          : <><Field label="몇 시간" unit="시간" at={a} value={n} onChange={(v) => { setN(digits(v)); setBad(''); }} err={bad === 'n' && (add ? `한 주에 ${cap}시간까지예요. ${Math.max(0, cap - used)}시간까지 넣을 수 있어요` : '몇 시간인지 넣어 주세요')} />
            {over > 0 && <Notice title="이대로는 보낼 수 없어요" text="다음 주 월요일로 미루거나 다른 사람과 나눠 주세요." />}
            <Field label="무슨 일인가요?" at={b} value={what} onChange={(v) => { setWhat(v); setBad(''); }} err={bad === 'what' && '할 일을 한 줄 써 주세요'} />
            <Choose legend="무엇으로 받을까요?" on={as} onPick={setAs} ways={[{ k: 'pay', title: '돈으로', note: '1월 급여에 더해요' }, { k: 'rest', title: '쉬는 때로', note: '3월 31일까지 쓸 수 있어요' }]} />
            {send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="물어보기" busy="보내는 중" again="다시 보내기" onGo={go} /></>)}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 한 주 일한 시간 ── */

type Day = { d: string; m: number | null; plan?: boolean };
const WEEK: Day[] = [{ d: '월요일', m: 540 }, { d: '화요일', m: 600 }, { d: '수요일', m: 480 }, { d: '목요일', m: 570 }, { d: '금요일', m: 480, plan: true }];

/** 정한 시간과 더 일한 시간을 가르고 앞으로 정해진 근무까지 더한다. 빠진 날은 0으로 치지 않는다. */
export function WeekHours({ thumb = false, base = 40, cap = 52 }: P & { base?: number; cap?: number } = {}) {
  const [say, setSay] = useState('');
  const demo = useDemoState(() => setSay(''));
  const title = useRef<HTMLHeadingElement>(null);
  const week: Day[] = demo.is('over') ? WEEK.map((w) => (w.plan ? { ...w, m: 960 } : w)) : demo.is('miss') ? WEEK.map((w) => (w.d === '화요일' ? { ...w, m: null } : w)) : WEEK;
  const did = week.reduce((n, w) => n + (w.plan ? 0 : (w.m ?? 0)), 0), sum = week.reduce((n, w) => n + (w.m ?? 0), 0), blank = week.filter((w) => w.m === null), more = Math.max(0, sum - base * 60), over = sum - cap * 60;
  return (
    <States demo={demo} thumb={thumb} more={{ over: '넘을 것 같음', miss: '기록 빠짐', short: '쉰 때 모자람' }} show={{ loading: <Loading what="일한 시간" title="이번 주" shape="chart" />, offline: null, error: <LoadError what="일한 시간을" heading="이번 주" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="이번 주, 월요일 0시부터" title={`${blank.length ? '적어도 ' : ''}${hours(did)} 일했어요`} big sub={over > 0 ? `금요일 근무까지 더하면 ${hours(over)} 넘어요` : `금요일 근무까지 더하면 ${blank.length ? '적어도 ' : ''}${hours(sum)}이에요`} />
        <Off demo={demo} text="아까 받은 기록이에요." />
        {over > 0 && <Notice title="금요일 근무를 줄여야 해요" text={`한 주에 ${cap}시간까지예요. 금요일은 ${hours(960 - over)}까지 일할 수 있어요.`} />}
        {demo.is('short') && <Notice title="수요일에 쉰 때가 20분뿐이에요" text="8시간 일하면 1시간을 쉬어야 해요. 못 쉰 까닭이 있으면 팀장에게 알려 주세요." />}
        <div className="of-meter"><Bar parts={[Math.min(sum, base * 60), more]} all={Math.max(cap * 60, sum)} mark={cap * 60} over={over > 0} /></div>
        <ul className="ai-list"><li><span className="of-key" data-k={0} aria-hidden="true" /><span className="ai-grow"><b>정한 시간</b></span><b>{hours(Math.min(sum, base * 60))}</b></li><li><span className="of-key" data-k={1} aria-hidden="true" /><span className="ai-grow"><b>더 일한 시간</b><small>{Math.max(0, cap - base)}시간까지</small></span><b>{hours(more)}</b></li></ul>
        {!thumb && <><table className="of-table"><thead><tr><th scope="col">날</th><th scope="col">일한 시간</th><th scope="col">더 일한 것</th></tr></thead><tbody>{week.map((w) => <tr key={w.d}><th scope="row">{w.d}{w.plan && ' (앞으로)'}</th><td>{w.m === null ? '모름' : hours(w.m)}</td><td>{w.m === null ? '-' : w.m > 480 ? hours(w.m - 480) : '없음'}</td></tr>)}</tbody></table>
          {blank.length > 0 && <><Line icon="help">{blank[0].d}은 퇴근 기록이 없어요. 0시간으로 치지 않았어요</Line><button className="wc-btn is-outline tw-start" onClick={() => setSay('출퇴근 고치기를 열어요. (예시)')}>화요일 고치기</button></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 남은 휴가 ── */

/** 쓸 수 있는 날을 크게 쓰고 셈을 보인다. 없어지는 날은 며칠이 언제까지인지 미리 쓴다. */
export function LeaveBalance({ thumb = false, got = 15, used = 7.5, held = 1 }: P & { got?: number; used?: number; held?: number } = {}) {
  const [say, setSay] = useState('');
  const demo = useDemoState(() => setSay(''));
  const title = useRef<HTMLHeadingElement>(null);
  const isNew = demo.is('new'), minus = demo.is('minus'), a = isNew ? 3 : got, b = isNew ? 1 : minus ? 16 : used, c = isNew || minus ? 0 : held, left = a - b - c;
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '곧 없어짐', new: '새로 옴', minus: '더 씀' }} show={{ loading: <Loading what="휴가" title="남은 휴가" shape="text" />, empty: <Message heading="남은 휴가" icon="event_available" title="아직 생긴 휴가가 없어요" text="한 달을 다 나오면 하루가 생겨요. 첫 휴가는 1월 14일에 생겨요." />, offline: null, error: <LoadError what="휴가를" heading="남은 휴가" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="2026년 연차" title={left < 0 ? `${-left}일을 더 썼어요` : `${left}일 남았어요`} big sub={left < 0 ? '다음에 생기는 휴가에서 빼요. 돈은 빼지 않아요' : `${a}일 가운데예요`} />
        <Off demo={demo} text="아까 받은 날 수예요." />
        {demo.is('soon') && <Notice kind="info" title={`${left}일이 12월 31일에 없어져요`} text="그 전에 쉴 날을 정해 주세요. 회사 말: 못 쓴 날은 1월 급여에 돈으로 드려요." />}
        <Kv rows={[['받은 날', `${a}일`], ['쓴 날', `${b}일`], ...(c ? [['허락을 기다리는 날', `${c}일`] as [string, string]] : []), [left < 0 ? '모자란 날' : '남은 날', <b key="l">{Math.abs(left)}일</b>]]} />
        {!thumb && <><p className="wc-muted">{isNew ? '다음 하루는 1월 14일에 생겨요. 한 해가 지나면 15일이 생겨요.' : '다음 15일은 1월 1일에 생겨요. 반나절은 0.5일이에요.'}</p><button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} onClick={() => setSay('휴가 신청을 열어요. (예시)')}><Icon name="calendar_add_on" size={18} />휴가 내기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 일하는 때 정하기 ── */

const DAYS = ['월', '화', '수', '목', '금'];
type Span = [string, string];
const EVEN: Span[] = DAYS.map(() => ['08:00', '17:00']);

/** 모두 있는 때를 먼저 보인다. 벗어난 요일과 한 주 합계를 쓴다. 까닭은 묻지 않는다. */
export function FlexibleHours({ thumb = false, core = ['10:00', '15:00'], week = 40, rest = 60 }: P & { core?: Span; week?: number; rest?: number } = {}) {
  const [all, setAll] = useState<Span[]>(EVEN);
  const [at, setAt] = useState(0);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setAll(s === 'core' ? EVEN.map((x, i) => (i === 2 ? ['11:00', '20:00'] : x)) : s === 'less' ? EVEN.map((x, i) => (i === 4 ? ['08:00', '15:00'] : x)) : EVEN); setAt(s === 'core' ? 2 : s === 'less' ? 4 : 0); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const len = ([a, b]: Span) => { const n = mins(b) - mins(a) - rest; return Number.isFinite(n) && n > 0 ? n : 0; };
  const sum = all.reduce((n, x) => n + len(x), 0), gap = sum - week * 60, out = all.map((x, i) => (len(x) && mins(x[0]) <= mins(core[0]) && mins(x[1]) >= mins(core[1]) ? -1 : i)).filter((i) => i >= 0);
  const set = (k: 0 | 1) => (v: string) => { setAll(all.map((x, i) => (i === at ? (k ? [x[0], v] : [v, x[1]]) : x))); setBad(false); };
  const go = () => { if (out.length || gap) { setBad(true); if (out.length) setAt(out[0]); see(box); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ core: '모두 있는 때 벗어남', less: '시간 모자람' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '1월 4일부터 이렇게 일해요' : '언제 일할지 골라 주세요'} sub={send.done ? '그때까지는 지금 시간 그대로예요. 팀 달력에도 넣었어요' : `${clock(mins(core[0]))}부터 ${clock(mins(core[1]))}까지는 모두 있어요`} />
        <Off demo={demo} text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        <ul className="ai-list">{all.slice(0, thumb ? 3 : undefined).map((x, i) => <li key={DAYS[i]}><span className="ai-grow"><b>{DAYS[i]}요일</b><small>{len(x) ? `${clock(mins(x[0]))} ~ ${clock(mins(x[1]))}, ${hours(len(x))}` : '때를 다시 넣어 주세요'}</small>{out.includes(i) && <Mark state="bad" icon="error">모두 있는 때를 벗어나요</Mark>}</span>{!thumb && !send.done && <button className="wc-btn is-text" aria-label={`${DAYS[i]}요일 바꾸기`} aria-pressed={at === i} onClick={() => { setAt(i); see(box); }}>바꾸기</button>}</li>)}</ul>
        <Kv rows={[['한 주', <b key="s">{hours(sum)}</b>], ['정한 시간과', gap ? `${hours(Math.abs(gap))} ${gap > 0 ? '많아요' : '모자라요'}` : '같아요']]} />
        {!thumb && !send.done && <><div className="ai-box fa-form"><h4>{DAYS[at]}요일</h4><Field label="시작" type="time" short at={box} value={all[at][0]} onChange={set(0)} err={bad && out.includes(at) && `${clock(mins(core[0]))} 전에 시작하고 ${clock(mins(core[1]))} 뒤에 끝나야 해요`} /><Field label="끝" type="time" short value={all[at][1]} onChange={set(1)} hint={`쉬는 때 ${hours(rest)}을 빼고 셈해요`} /><button className="wc-btn is-outline tw-start" onClick={() => { setAll(all.map(() => all[at])); setBad(false); }}>모든 요일을 이렇게</button></div>
          {bad && !out.length && gap !== 0 && <p className="cr-warn" role="alert">한 주를 {week}시간으로 맞춰 주세요. 지금은 {hours(Math.abs(gap))} {gap > 0 ? '많아요' : '모자라요'}</p>}
          <p className="wc-muted">왜 바꾸는지는 묻지 않아요.</p>{send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="1월 4일부터 바꾸기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 밖에서 일하기 ── */

/** 곳만 고르고 집 주소는 묻지 않는다. 꼭 와야 하는 일이 있으면 무엇인지 쓴다. 지켜보지 않는다고 쓴다. */
export function WorkAway({ thumb = false, left = 3 }: P & { /** 이번 달 남은 날 */ left?: number } = {}) {
  const [date, setDate] = useState('2026-12-29');
  const [where, setWhere] = useState('home');
  const [reach, setReach] = useState('메신저');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setDate(s === 'clash' ? '2026-12-30' : '2026-12-29'); setWhere(s === 'abroad' ? 'abroad' : 'home'); setReach('메신저'); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const none = demo.is('none'), clash = date === '2026-12-30', abroad = where === 'abroad', have = none ? 0 : left;
  const go = () => { const m = !date || date <= '2026-12-25' || clash ? 'date' : ''; setBad(m); if (m) box.current?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ clash: '꼭 와야 하는 날', none: '남은 날 없음', abroad: '다른 나라' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? (abroad ? '인사팀에 먼저 물었어요' : `${josa(dayOf(date), '은/는')} 밖에서 일해요`) : '밖에서 일할 날을 골라요'} sub={send.done ? (abroad ? '답이 오기 전에는 떠나지 말아 주세요' : `급한 일은 ${josa(reach, '으로/로')} 와요. 그날 아침에도 바꿀 수 있어요`) : `이번 달에 ${have}일 남았어요`} />
        <Off demo={demo} text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {!send.done && (none ? <><Notice kind="info" title="이번 달은 다 썼어요" text="1월 1일에 4일이 다시 생겨요. 급한 일이면 팀장에게 말해 주세요." /></> : <>
          <Field label="날" type="date" short at={box} value={date} onChange={(v) => { setDate(v); setBad(''); }} err={bad === 'date' && (clash ? '이날은 꼭 와야 하는 일이 있어요' : '내일이나 그 뒤를 골라 주세요')} />
          {clash && <Notice title="12월 30일은 회사에 와야 해요" text="오후 2시에 재고를 함께 세요. 다른 날을 고르거나 정강 팀장에게 바꿀 수 있는지 물어봐 주세요." />}
          <Choose legend="어디에서 일하나요?" area={area} on={where} onPick={setWhere} ways={[{ k: 'home', title: '집', note: '주소는 묻지 않아요' }, { k: 'office', title: '판교 사무실', note: '자리 5개가 비어 있어요' }, { k: 'abroad', title: '다른 나라', note: '세금과 보험 때문에 인사팀이 먼저 봐요' }].slice(0, thumb ? 2 : undefined)} />
          {!thumb && <><Chips legend="급하면 어디로 연락할까요?" all={['메신저', '전화', '메일']} on={[reach]} onPick={setReach} />
            <Line icon="visibility_off">화면, 마우스, 위치를 지켜보지 않아요</Line>
            {send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label={abroad ? '인사팀에 먼저 묻기' : '이날로 정하기'} busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>)}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 한 달 근태 맞추기 ── */

const ODD = [{ id: 'a', name: '하늘', day: '12월 9일 수요일', what: '퇴근 기록이 없어요' }, { id: 'b', name: '봄이', day: '12월 15일 화요일', what: '기록이 하나도 없어요' }, { id: 'c', name: '노을', day: '12월 22일 화요일', what: '쉰 때가 10분이에요' }];

/** 살필 날만 보인다. 때를 짐작해 채우지 않고 본인에게 묻는다. 그대로 두려면 까닭을 남긴다. */
export function AttendanceClose({ thumb = false, people = 6 }: P & { people?: number } = {}) {
  const [was, setWas] = useState<Record<string, 'ask' | 'keep'>>({});
  const [open, setOpen] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const [sure, setSure] = useState(false);
  const demo = useDemoState((s) => { setWas(['clear', 'failed'].includes(s) ? { a: 'keep', b: 'keep', c: 'keep' } : s === 'wait' ? { a: 'ask', b: 'keep', c: 'keep' } : {}); setOpen(''); setWhy(''); setBad(false); setSure(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const left = ODD.filter((o) => was[o.id] !== 'keep'), wait = left.filter((o) => was[o.id] === 'ask');
  const keep = (id: string) => { if (!why.trim()) { setBad(true); box.current?.focus(); return; } setWas({ ...was, [id]: 'keep' }); setOpen(''); setWhy(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '답 기다림', clear: '다 맞춤' }} show={{ loading: <Loading what="근태" title="12월 근태" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`12월, 물류팀 ${people}명`} title={send.done ? '12월 근태를 닫았어요' : left.length ? `${left.length}일만 살펴 주세요` : '모두 맞췄어요'} sub={send.done ? '이제 고친 것은 1월에 더해요' : '나머지 129일은 맞아요. 12월 28일까지 닫아야 급여에 들어가요'} />
        <Off demo={demo} text="볼 수는 있어요. 이어지면 물어보고 닫을 수 있어요." />
        {!send.done && left.length > 0 && <ul className="of-beds">{left.slice(0, thumb ? 2 : undefined).map((o) => <li key={o.id}><div className="dk-top"><h4>{o.name}, {o.day}</h4>{was[o.id] === 'ask' && <Mark state="warn" icon="schedule">답을 기다려요</Mark>}</div><p>{o.what}</p>
          {!thumb && (open === o.id ? <div className="ai-box fa-form"><Field label="왜 그대로 두나요?" at={box} value={why} onChange={(v) => { setWhy(v); setBad(false); }} err={bad && '까닭을 써 주세요. 기록에 남아요'} hint="쉰 까닭은 쓰지 말고 쉼이라고만 써요" /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => keep(o.id)}>그대로 두기</button><button className="wc-btn is-text" onClick={() => { setOpen(''); setBad(false); }}>그만두기</button></div></div>
            : <div className="wc-row"><button className="wc-btn is-outline" disabled={demo.is('offline')} aria-label={`${o.name} 님, ${o.day}, ${was[o.id] ? '다시 묻기' : '본인에게 묻기'}`} onClick={() => setWas({ ...was, [o.id]: 'ask' })}>{was[o.id] ? '다시 묻기' : '본인에게 묻기'}</button><button className="wc-btn is-text" aria-label={`${o.name} 님, ${o.day}, 그대로 두기`} onClick={() => { setOpen(o.id); setWhy(''); see(box); }}>그대로 두기</button></div>)}</li>)}</ul>}
        {!thumb && !send.done && <><p className="wc-muted">{left.length ? '빈 때는 짐작해서 채울 수 없어요. 다 맞추면 닫을 수 있어요.' : '닫으면 급여팀으로 넘어가요.'}</p>{send.failed && <Notice title="닫지 못했어요" text="맞춘 것은 그대로 있어요." />}<Go send={send} demo={demo} label="12월 닫기" busy="닫는 중" again="다시 닫기" off={left.length > 0} onGo={() => setSure(true)} /></>}
        {sure && <Ask title="12월 근태를 닫을까요?" no="다시 볼게요" yes="닫기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); send.go(); }}><p>닫은 뒤에 고친 것은 1월 급여에 더해요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '닫는 중이에요.' : wait.length ? `${wait.length}명에게 물었어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 길게 쉬기 ── */

/** 며칠인지와 돌아오는 날을 쓴다. 돈은 누가 얼마를 주는지 가른다. 병 이름을 묻지 않고, 연락은 안 받기가 처음이다. */
export function LongLeave({ thumb = false, paid = 1500000 }: P & { /** 밖에서 한 달에 받는 돈. 모르면 0 */ paid?: number } = {}) {
  const [kind, setKind] = useState('child');
  const [a, setA] = useState('2027-02-01');
  const [b, setB] = useState('2027-07-31');
  const [two, setTwo] = useState(false);
  const [call, setCall] = useState('no');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setKind(s === 'sick' ? 'sick' : 'child'); setA('2027-02-01'); setB(s === 'sick' ? '2027-03-15' : '2027-07-31'); setTwo(s === 'split'); setCall('no'); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const n = a && b ? days(a, b) : 0, ok = n > 0 && a > '2026-12-25', sick = kind === 'sick', back = demo.is('back');
  const day1 = ok ? [1, 2, 3].map((k) => new Date(Date.parse(b) + k * 86400000)).find((d) => d.getUTCDay() % 6)!.toISOString().slice(0, 10) : '';
  const go = () => { if (!kind) { first(area); return; } if (!ok) { setBad(true); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ sick: '아파서', split: '나눠 씀', back: '곧 돌아옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={back ? '8월 2일 월요일에 돌아와요' : send.done ? '인사팀에 보냈어요' : ok ? `${n}일을 쉬어요` : '언제 쉴지 골라 주세요'} big={ok && !send.done && !back} sub={back ? '돌아오기 전에 이것만 보면 돼요' : send.done ? '이강 님이 이틀 안에 답해요. 팀에는 쉰다는 것만 알려요' : ok ? (two ? '두 번에 나눠서 쉬어요. 5월 3일 월요일에 한 번 돌아와요' : `${dayOf(day1)}에 돌아와요`) : '끝나는 날은 시작보다 뒤여야 해요'} />
        <Off demo={demo} text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {back ? <Kv rows={[['일하는 곳', '성수 창고, 그대로예요'], ['첫날', '정강 팀장과 30분 이야기해요'], ['일하는 때', '줄여서 일하고 싶으면 7월 16일까지 알려 주세요']]} />
          : <><Kv rows={[['회사에서', sick ? '첫 달은 급여의 70%' : '없음'], [sick ? '건강보험에서' : '고용보험에서', sick ? <Mark key="p" state="warn" icon="help">아직 몰라요. 이강 님이 알아봐요</Mark> : paid ? `한 달에 ${won(paid)}쯤, 달마다 직접 신청` : <Mark key="p" state="warn" icon="help">아직 몰라요</Mark>], ['자리', '돌아올 때까지 그대로 있어요']]} />
            {two && <Kv rows={[['첫 번째', '2월 1일 ~ 4월 30일'], ['두 번째', '8월 1일 ~ 10월 31일']]} />}</>}
        {!thumb && !back && !send.done && <><Choose legend="어떤 쉼인가요?" area={area} on={kind} onPick={setKind} ways={[{ k: 'child', title: '아이를 돌봐요' }, { k: 'sick', title: '아파서 쉬어요', note: '병 이름은 쓰지 않아도 돼요' }]} />
          <Field label="시작" type="date" short at={box} value={a} onChange={(v) => { setA(v); setBad(false); }} err={bad && '오늘보다 뒤이고 끝보다 앞인 날을 골라 주세요'} /><Field label="끝" type="date" short value={b} onChange={(v) => { setB(v); setBad(false); }} />
          {!sick && <button className="wc-btn is-outline tw-start" aria-pressed={two} onClick={() => setTwo(!two)}>{two ? '한 번에 쓰기' : '두 번에 나눠 쓰기'}</button>}
          <Choose legend="쉬는 동안 회사 소식을 받을까요?" on={call} onPick={setCall} ways={[{ k: 'no', title: '안 받기' }, { k: 'mail', title: '한 달에 한 번 메일로', note: '답하지 않아도 돼요' }]} />
          <Line icon="visibility">까닭은 나와 이강 님만 봐요. 팀에는 쉰다고만 알려요</Line>
          {send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="인사팀에 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

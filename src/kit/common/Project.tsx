import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Meter, Sel, pct } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, flip, num, see } from './desk';
import type { P } from './desk';
import { clock, dayOf } from './office';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.29.0 회의·프로젝트 8종.
 * 사람과 일은 지어낸 예시다. 사람을 견주지 않고, 모르는 것을 0으로 세지 않고, 막힌 것을 먼저 보인다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/* ── 회의 차례 ── */

const TALKS = [{ t: '지난주에 하기로 한 것', kind: '알리기', who: '하늘', min: 5 }, { t: '새 상자 크기', kind: '정하기', who: '노을', min: 15 }, { t: '설 연휴 배송', kind: '이야기', who: '봄이', min: 10 }];

/** 지금 차례 하나를 크게 둔다. 넘으면 몇 분인지 글로 쓰고 저절로 넘기지 않는다. 5분 더는 끝나는 때를 먼저 보인다. */
export function MeetingAgenda({ thumb = false, start = 840, limit = 870 }: P & { /** 시작한 때(분) */ start?: number; /** 방을 비울 때 */ limit?: number } = {}) {
  const [at, setAt] = useState(1);
  const [more, setMore] = useState(0);
  const [park, setPark] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setAt(s === 'before' ? -1 : s === 'done' ? 3 : 1); setMore(s === 'late' ? 10 : 0); setPark([]); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const talk = TALKS[at], over = demo.is('over', 'late') ? 4 : 0, end = start + TALKS.filter((t) => !park.includes(t.t)).reduce((s, t) => s + t.min, 0) + more + over, late = end - limit;
  const next = () => { setSay(''); if (demo.is('over', 'late')) demo.set('normal'); setAt(at + 1); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ before: '시작 전', over: '시간 넘음', late: '방을 비울 때 넘음', done: '끝남' }} show={{ loading: <Loading what="회의" title="회의 차례" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={talk ? `${at + 1}번째, ${talk.kind}` : '새 상자 회의'} title={talk ? talk.t : at < 0 ? '아직 시작하지 않았어요' : '회의를 마쳤어요'} big={!!talk} sub={talk ? `${talk.who} 님이 말해요. ${over ? `정한 ${talk.min}분에서 ${over}분 넘었어요` : `${talk.min}분 가운데 6분 지났어요`}` : at < 0 ? `${clock(start)}에 시작해요. 차례는 ${TALKS.length}가지예요` : park.length ? `${josa(park.join(', '), '은/는')} 다음에 이야기해요` : '정한 것은 회의록에 남겨요'} />
        <Off demo={demo} text="차례는 기기에 있어요. 이어서 회의할 수 있어요." />
        {talk && <Line icon="schedule" warn={late > 0}>{clock(end)}에 끝나요{late > 0 ? `. 방을 비울 때보다 ${late}분 늦어요` : ''}</Line>}
        <ol className="ai-list">{TALKS.map((t, i) => <li key={t.t} data-now={i === at ? '' : undefined} aria-current={i === at ? 'step' : undefined}><span className="ai-grow"><b>{t.t}</b><small>{t.kind} · {t.who} · {t.min}분</small></span>{park.includes(t.t) ? <Mark icon="schedule">다음에</Mark> : i < at ? <Mark state="ok" icon="check">끝남</Mark> : i === at ? <Mark icon="play_arrow">지금</Mark> : null}</li>)}</ol>
        {!thumb && (talk ? <div className="wc-row"><button className="wc-btn is-filled" onClick={next}>{at === TALKS.length - 1 ? '회의 마치기' : '다음으로'}</button><button className="wc-btn is-outline" onClick={() => { setMore(more + 5); setSay(`5분을 더해 ${clock(end + 5)}에 끝나요.`); }}>5분 더 ({clock(end + 5)}까지)</button><button className="wc-btn is-text" onClick={() => { setPark([...park, talk.t]); next(); }}>다음에 말하기</button></div>
          : <button className="wc-btn is-filled tw-start" onClick={() => { setAt(0); setMore(0); setPark([]); see(title); }}>{at < 0 ? '회의 시작하기' : '처음부터 보기'}</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 회의록 ── */

type Todo = { id: string; t: string; who: string; by: string };
const TODOS: Todo[] = [{ id: 'a', t: '상자 견본 두 가지 받기', who: '노을', by: '2027-01-06' }, { id: 'b', t: '설 배송 끊는 날 묻기', who: '', by: '2027-01-04' }];
const TEAM = ['하늘', '노을', '봄이'];

/** 정한 것, 할 일, 못 정한 것을 가른다. 맡은 사람이나 날이 비면 나누기 전에 짚는다. 나눈 뒤 고치면 고친 것을 함께 보낸다. */
export function MeetingNotes({ thumb = false }: P = {}) {
  const [list, setList] = useState(TODOS);
  const [bad, setBad] = useState('');
  const [seen, setSeen] = useState(false);
  const demo = useDemoState((s) => { setList(['failed', 'shared'].includes(s) ? TODOS.map((t) => ({ ...t, who: t.who || '봄이' })) : s === 'nodate' ? TODOS.map((t) => ({ ...t, who: t.who || '봄이', by: t.id === 'b' ? '' : t.by })) : TODOS); setBad(''); setSeen(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), who = useRef<HTMLSelectElement>(null), by = useRef<Box>(null), look = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const ai = demo.is('ai'), shared = demo.is('shared'), hole = list.find((t) => !t.who || !t.by), put = (id: string, v: Partial<Todo>) => { setList(list.map((t) => (t.id === id ? { ...t, ...v } : t))); setBad(''); };
  const go = () => { const m = hole ? (hole.who ? 'by' : 'who') : ai && !seen ? 'seen' : ''; setBad(m); if (m === 'who') who.current?.focus(); else if (m === 'by') by.current?.focus(); else if (m) look.current?.querySelector('input')?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ nodate: '날이 빔', ai: 'AI가 적음', shared: '나눈 뒤 고침' }} show={{ loading: <Loading what="회의록" title="새 상자 회의" />, empty: <Message heading="새 상자 회의" icon="edit_note" title="아직 적은 것이 없어요" text="정한 것이 하나라도 있으면 적어 주세요. 없으면 없다고 적어도 돼요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새 상자 회의, 12월 28일 월요일" title={send.done ? `${TEAM.length}명에게 ${shared ? '고친 것을 ' : ''}나눴어요` : hole ? '할 일 하나에 빈 곳이 있어요' : shared ? '나눈 뒤 1가지를 고쳤어요' : '나누기 전에 봐 주세요'} sub={`${TEAM.join(', ')} 님이 함께했어요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 나눌 수 있어요." />
        {ai && !send.done && <Notice kind="info" title="AI가 말소리를 듣고 적었어요" text="틀릴 수 있어요. 맞는지 본 뒤에 나눠 주세요." />}
        <section><h4>정한 것</h4><ul className="dk-dots"><li>상자는 {shared ? '중간과 큰 것' : '작은 것과 중간'} 두 가지로 줄여요{shared && ' (작은 것과 중간에서 고침)'}</li></ul></section>
        <section><h4>할 일</h4><ul className="ai-list">{list.map((t) => <li key={t.id} className="lv-wrap"><span className="ai-grow"><b>{t.t}</b><small>{t.who ? `${t.who} 님` : '맡은 사람 아직'} · {t.by ? `${dayOf(t.by)}까지` : '날 아직'}</small></span>{!t.who && <Mark state="warn" icon="person_add">비었어요</Mark>}{!t.by && <Mark state="warn" icon="event">비었어요</Mark>}
          {!thumb && t.id === 'b' && !send.done && <div className="ai-box fa-form of-wide"><Sel label={`${t.t}, 맡은 사람`} at={who} value={t.who} all={[['', '아직 안 정함'], ...TEAM]} onChange={(v) => put(t.id, { who: v })} err={bad === 'who' && '누가 맡을지 골라 주세요'} /><Field label={`${t.t}, 언제까지`} type="date" short at={by} value={t.by} onChange={(v) => put(t.id, { by: v })} err={bad === 'by' && '언제까지인지 골라 주세요'} /></div>}</li>)}</ul></section>
        <section><h4>아직 못 정한 것</h4><ul className="dk-dots"><li>큰 상자를 언제까지 팔지. 다음 회의에서 이어가요</li></ul></section>
        {!thumb && !send.done && <>{ai && <div ref={look} className="ai-list"><Check on={seen} onFlip={() => { setSeen(!seen); setBad(''); }} title="적힌 것이 맞는지 봤어요" />{bad === 'seen' && <small className="cr-warn" role="alert">나누기 전에 한 번 봐 주세요</small>}</div>}
          {send.failed && <Notice title="나누지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={shared ? '고친 것 나누기' : `${TEAM.length}명에게 나누기`} busy="나누는 중" again="다시 나누기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '나누는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 정한 일 기록 ── */

type Pact = { id: string; t: string; why: string; other: string; who: string; at: string; next?: string; again?: string };
const PACTS: Pact[] = [{ id: 'c', t: '반품은 7일이 아니라 14일로', why: '묻는 전화의 반이 7일이 지난 것이었어요', other: '10일: 여전히 세어 봐야 해서 뺐어요', who: '하늘, 봄이', at: '12월 21일', again: '3월 22일' }, { id: 'b', t: '상자는 두 가지로', why: '세 가지면 고르는 데 오래 걸려요', other: '한 가지: 작은 물건이 흔들려요', who: '노을', at: '12월 28일' }, { id: 'a', t: '반품은 7일까지', why: '다른 가게와 같게 했어요', other: '없음', who: '하늘', at: '3월 2일', next: '반품은 7일이 아니라 14일로' }];

/** 한 줄로 쓰고 까닭을 꼭 함께 쓴다. 바꾸면 지우지 않고 새것으로 잇는다. */
export function DecisionLog({ thumb = false }: P = {}) {
  const [list, setList] = useState(PACTS);
  const [find, setFind] = useState('');
  const [open, setOpen] = useState('');
  const [edit, setEdit] = useState('');
  const [t, setT] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(PACTS); setFind(s === 'none' ? '색깔' : ''); setOpen(''); setEdit(s === 'failed' ? 'new' : ''); setT(s === 'failed' ? '문의는 한 곳에서' : ''); setWhy(s === 'failed' ? '두 곳이면 답이 달라요' : ''); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const due = demo.is('due'), hits = list.filter((p) => `${p.t}${p.why}`.includes(find.trim())), from = list.find((p) => p.id === edit);
  const start = (id: string) => { setEdit(id); setT(''); setWhy(''); setBad(''); see(a); };
  const go = () => { const m = !t.trim() ? 't' : !why.trim() ? 'why' : ''; setBad(m); if (m) { (m === 't' ? a : b).current?.focus(); return; } send.go(() => { setList([{ id: `n${list.length}`, t: t.trim(), why: why.trim(), other: '적지 않음', who: '나', at: '12월 28일' }, ...list.map((p) => (p.id === edit ? { ...p, next: t.trim() } : p))]); setEdit(''); setFind(''); setSay(from ? '새로 정한 것으로 이었어요. 옛것도 남아 있어요.' : '적었어요.'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '못 찾음', due: '다시 볼 때' }} show={{ loading: <Loading what="기록" title="정한 일" />, empty: <Message heading="정한 일" icon="rule" title="아직 적은 것이 없어요" text="오래 갈 일을 정하면 까닭과 함께 적어 주세요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="상자와 배송" title={`지금 따르는 것 ${list.filter((p) => !p.next).length}가지`} sub={`바뀐 것 ${list.filter((p) => p.next).length}가지도 남아 있어요`} />
        <Off demo={demo} text="아까 받은 기록이에요. 이어지면 적을 수 있어요." />
        {due && <Notice kind="info" title="반품 14일을 다시 볼 때예요" text="정할 때 석 달 뒤에 보기로 했어요. 그대로 두어도 돼요." />}
        {!thumb && <Field label="찾기" value={find} onChange={setFind} />}
        {hits.length ? <ul className="ai-list">{hits.slice(0, thumb ? 2 : undefined).map((p) => <li key={p.id} className="lv-wrap"><span className="ai-grow"><b>{p.t}</b><small>{p.at} · {p.who}</small><small>까닭: {p.why}</small></span>{p.next && <Mark icon="history">바뀜</Mark>}
          {!thumb && <button className="wc-btn is-text" aria-expanded={open === p.id} aria-label={`${p.t}, ${open === p.id ? '접기' : '자세히'}`} onClick={() => setOpen(open === p.id ? '' : p.id)}>{open === p.id ? '접기' : '자세히'}</button>}
          {open === p.id && <div className="of-wide"><Kv rows={[['버린 길', p.other], ['다시 볼 날', p.again ?? '없음'], ...(p.next ? [['지금은', p.next] as [string, string]] : [])]} />{!p.next && <button className="wc-btn is-outline" onClick={() => start(p.id)}>바꿔 정하기</button>}</div>}</li>)}</ul> : <p>“{find}” 이야기는 없어요. 다른 말로 찾아 주세요.</p>}
        {!thumb && (edit ? <div className="ai-box fa-form"><h4>{from ? `“${from.t}”을 바꿔요` : '새로 적기'}</h4><Field label="무엇으로 정했나요?" at={a} value={t} onChange={(v) => { setT(v); setBad(''); }} err={bad === 't' && '한 줄로 써 주세요'} /><Field label="왜 그렇게 정했나요?" rows={2} at={b} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭이 있어야 나중에 다시 묻지 않아요'} />{send.failed && <Notice title="적지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="적기" busy="적는 중" again="다시 적기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setEdit(''); see(title); }}>그만두기</button></div></div>
          : <button className="wc-btn is-outline tw-start" onClick={() => start('new')}><Icon name="add" size={18} />새로 적기</button>)}
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : say || (find && `${hits.length}가지를 찾았어요.`)}</Say>
      </div>
    </States>
  );
}

/* ── 걱정거리 살피기 ── */

const LV = ['낮음', '보통', '높음'];
type Risk = { id: string; t: string; may: number; big: number; who: string; plan: string; seen: string; end?: boolean; hit?: boolean };
const RISKS: Risk[] = [{ id: 'a', t: '설 앞에 택배가 멈출 수 있어요', may: 2, big: 2, who: '봄이', plan: '1월 20일까지 보낼 것을 앞당겨요', seen: '12월 21일' }, { id: 'b', t: '상자 값이 오를 수 있어요', may: 1, big: 1, who: '', plan: '', seen: '12월 14일' }, { id: 'c', t: '창고에 비가 샐 수 있어요', may: 0, big: 2, who: '하늘', plan: '지붕을 1월에 봐요', seen: '12월 21일' }];

/** 두 물음을 셋 가운데 하나로 고른다. 맡은 사람이 없으면 위로 올린다. 점수를 소수로 셈하지 않는다. */
export function RiskRegister({ thumb = false }: P = {}) {
  const [list, setList] = useState(RISKS);
  const [open, setOpen] = useState('');
  const [plan, setPlan] = useState('');
  const [who, setWho] = useState('');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'hit' ? RISKS.map((r) => (r.id === 'a' ? { ...r, hit: true } : r)) : RISKS); setOpen(s === 'failed' ? 'b' : ''); setPlan(s === 'failed' ? '석 달 치를 미리 사요' : ''); setWho(s === 'failed' ? '노을' : ''); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLSelectElement>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const heat = (r: Risk) => (r.hit ? 9 : 0) + (r.who ? 0 : 5) + r.may + r.big, live = list.filter((r) => !r.end).sort((x, y) => heat(y) - heat(x)), none = live.filter((r) => !r.who).length;
  const set = (id: string, v: Partial<Risk>) => setList(list.map((r) => (r.id === id ? { ...r, ...v } : r)));
  const show = (r: Risk) => { setOpen(open === r.id ? '' : r.id); setPlan(r.plan); setWho(r.who); setBad(''); };
  const go = (r: Risk) => { const m = !who ? 'who' : !plan.trim() ? 'plan' : ''; setBad(m); if (m) { (m === 'who' ? a : b).current?.focus(); return; } send.go(() => { set(r.id, { who, plan: plan.trim(), seen: '12월 28일' }); setOpen(''); setSay(`${who} 님이 맡았어요.`); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ hit: '일어남', old: '오래 안 봄' }} show={{ loading: <Loading what="걱정거리" title="걱정거리" />, empty: <Message heading="걱정거리" icon="shield" title="적은 걱정거리가 없어요" text="없다는 뜻은 아니에요. 다음 회의에서 5분만 함께 생각해 봐요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새 상자 만들기" title={live.some((r) => r.hit) ? '1가지가 일어났어요' : none ? `${none}가지는 맡은 사람이 없어요` : `${live.length}가지를 살피고 있어요`} sub={live.some((r) => r.hit) ? '미리 정한 일을 지금 해 주세요' : '생길 만한 것과 큰 것을 위에 뒀어요'} />
        <Off demo={demo} text="아까 받은 목록이에요. 이어지면 바꿀 수 있어요." />
        {demo.is('old') && <Notice kind="info" title="석 주 동안 안 본 것이 2가지예요" text="아직 걱정인지 다시 봐 주세요." />}
        <ul className="ai-list">{live.slice(0, thumb ? 2 : undefined).map((r) => <li key={r.id} className="lv-wrap"><span className="ai-grow"><b>{r.t}</b><small>생길 만함 {LV[r.may]} · 생기면 크기 {LV[r.big]}</small><small>{r.who ? `${r.who} 님: ${r.plan}` : '맡은 사람과 할 일이 아직 없어요'}</small></span>{r.hit ? <Mark state="bad" icon="error">일어남</Mark> : !r.who ? <Mark state="warn" icon="person_add">비었어요</Mark> : null}
          {!thumb && <button className="wc-btn is-text" aria-expanded={open === r.id} aria-label={`${r.t}, 고치기`} onClick={() => show(r)}>고치기</button>}
          {open === r.id && <div className="ai-box fa-form of-wide"><Chips legend="생길 만한가요?" all={LV} on={[LV[r.may]]} onPick={(v) => { set(r.id, { may: LV.indexOf(v) }); setSay(`생길 만함을 ${josa(v, '으로/로')} 바꿨어요.`); }} /><Chips legend="생기면 얼마나 큰가요?" all={LV} on={[LV[r.big]]} onPick={(v) => { set(r.id, { big: LV.indexOf(v) }); setSay(`크기를 ${josa(v, '으로/로')} 바꿨어요.`); }} />
            <Sel label="맡은 사람" at={a} value={who} all={[['', '아직 안 정함'], ...TEAM]} onChange={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '누가 살필지 골라 주세요'} /><Field label="미리 할 일" at={b} value={plan} onChange={(v) => { setPlan(v); setBad(''); }} err={bad === 'plan' && '한 가지만 써 주세요'} />
            {send.failed && <Notice title="적지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="적기" busy="적는 중" again="다시 적기" onGo={() => go(r)} />{!r.hit && <button className="wc-btn is-outline" onClick={() => { set(r.id, { hit: true }); setOpen(''); setSay(r.plan ? `할 일로 바꿨어요: ${r.plan}` : '일어났다고 적었어요. 할 일을 정해 주세요.'); see(title); }}>일어났어요</button>}<button className="wc-btn is-text" onClick={() => { set(r.id, { end: true }); setOpen(''); setSay('걱정거리에서 뺐어요. 기록은 남아 있어요.'); see(title); }}>이제 걱정 없어요</button></div></div>}</li>)}</ul>
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 목표와 결과 ── */

const AIMS = [{ id: 'a', t: '하루 안에 답한 문의', from: 40, now: 52, to: 60, unit: '%', at: '12월 28일' }, { id: 'b', t: '깨져서 돌아온 상자', from: 30, now: 18, to: 10, unit: '개', at: '12월 28일' }];
const FEEL = ['될 것 같아요', '걱정돼요', '어려워요'];

/** 처음·지금·바라는 수를 함께 쓴다. 줄이는 목표도 바르게 셈한다. 될 것 같은지는 사람이 고르고 까닭을 쓴다. */
export function GoalTracker({ thumb = false }: P = {}) {
  const [list, setList] = useState(AIMS);
  const [feel, setFeel] = useState(FEEL[0]);
  const [open, setOpen] = useState('');
  const [n, setN] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(AIMS.map((x) => (s === 'reach' && x.id === 'a' ? { ...x, now: 64 } : s === 'old' && x.id === 'b' ? { ...x, at: '11월 30일' } : x))); setFeel(s === 'risk' ? FEEL[1] : FEEL[0]); setWhy(''); setOpen(s === 'failed' ? 'a' : ''); setN(s === 'failed' ? '55' : ''); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const rate = (x: (typeof AIMS)[number]) => Math.max(0, pct(x.now - x.from, x.to - x.from)), hit = list.filter((x) => rate(x) >= 100).length;
  const go = (id: string) => { const m = !n ? 'n' : feel !== FEEL[0] && !why.trim() ? 'why' : ''; setBad(m); if (m) { (m === 'n' ? a : b).current?.focus(); return; } send.go(() => { setList(list.map((x) => (x.id === id ? { ...x, now: num(n), at: '12월 28일' } : x))); setOpen(''); setSay('새로 잰 수를 넣었어요.'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ risk: '걱정됨', old: '오래 안 잼', reach: '넘김' }} show={{ loading: <Loading what="목표" title="이번 분기 목표" />, failed: null, offline: null, error: <LoadError what="목표를" heading="이번 분기 목표" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="10월~12월 목표" title="받은 물건에 마음을 놓게 해요" sub={hit ? `결과 ${list.length}가지 가운데 ${hit}가지를 이뤘어요` : `3일 남았어요. ${feel}${why ? `: ${why}` : ''}`} />
        <Off demo={demo} text="아까 받은 수예요. 이어지면 새로 넣을 수 있어요." />
        {list.map((x) => <section key={x.id} className="ai-box"><Meter name={x.t} text={rate(x) >= 100 ? '바라던 수를 넘었어요' : `${rate(x)}% 왔어요`} parts={[Math.min(100, rate(x))]} all={100} /><p>처음 {x.from}{x.unit}, <b>지금 {x.now}{x.unit}</b>, 바라는 수 {x.to}{x.unit}{x.to < x.from ? ' (줄이기)' : ''}</p><p className="wc-muted">{x.at}에 쟀어요{x.at !== '12월 28일' ? '. 4주가 지나 지금과 다를 수 있어요' : ''}</p>
          {!thumb && (open === x.id ? <div className="fa-form"><Field label={`${x.t}, 지금 수`} unit={x.unit} at={a} value={n} onChange={(v) => { setN(v.replace(/\D/g, '')); setBad(''); }} err={bad === 'n' && '새로 잰 수를 넣어 주세요'} /><Chips legend="바라는 수까지 될까요?" all={FEEL} on={[feel]} onPick={(v) => { setFeel(v); setBad(''); }} />{feel !== FEEL[0] && <Field label="무엇이 걱정인가요?" at={b} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '한 줄만 써 주세요. 도울 수 있게요'} />}{send.failed && <Notice title="넣지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="넣기" busy="넣는 중" again="다시 넣기" onGo={() => go(x.id)} /><button className="wc-btn is-text" onClick={() => { setOpen(''); see(title); }}>그만두기</button></div></div>
            : <button className="wc-btn is-outline" aria-label={`${x.t}, 새로 잰 수 넣기`} onClick={() => { setOpen(x.id); setN(''); setBad(''); see(a); }}>새로 잰 수 넣기</button>)}</section>)}
        <Say thumb={thumb}>{send.busy ? '넣는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 맡은 일의 양 ── */

type Load = { who: string; can: number; has: number; note: string };
const LOADS: Load[] = [{ who: '노을', can: 32, has: 38, note: '회의 8시간을 뺐어요' }, { who: '하늘', can: 24, has: 22, note: '하루 쉬는 날이 있어요' }, { who: '봄이', can: 34, has: 20, note: '회의 6시간을 뺐어요' }];

/** 쓸 수 있는 시간에서 쉬는 날과 회의를 뺀다. 옮기면 두 사람이 어떻게 되는지 먼저 보이고, 받을 사람에게 묻는다. */
export function WorkloadView({ thumb = false, job = '상자 견본 살피기', size = 8 }: P & { job?: string; size?: number } = {}) {
  const [to, setTo] = useState('');
  const [moved, setMoved] = useState(false);
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState(false);
  const demo = useDemoState((s) => { setTo(s === 'failed' ? '봄이' : ''); setOpen(s === 'failed'); setMoved(false); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), sel = useRef<HTMLSelectElement>(null), back = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, back);
  const calm = demo.is('calm'), list = LOADS.map((l) => ({ ...l, has: l.has - (l.who === '노을' && (moved || calm) ? size : 0) + (moved && l.who === to ? size : 0) })), over = list.filter((l) => l.has > l.can), take = LOADS.find((l) => l.who === to);
  const go = () => { if (!to) { setBad(true); sel.current?.focus(); return; } send.go(() => { setMoved(true); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '고르게 나뉨', guess: '시간 안 적은 일' }} show={{ loading: <Loading what="맡은 일" title="이번 주 일" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일~1월 1일" title={over.length ? `${over.map((l) => l.who).join(', ')} 님이 ${over[0].has - over[0].can}시간 넘쳐요` : '모두 할 수 있는 만큼이에요'} sub="쉬는 날과 회의를 뺀 시간으로 셈했어요" />
        <Off demo={demo} text="아까 받은 것이에요. 이어지면 옮길 수 있어요." />
        {demo.is('guess') && <Line icon="help" warn>얼마 걸릴지 안 적은 일이 3가지 있어요. 여기에는 세지 않았어요</Line>}
        {list.map((l) => <Meter key={l.who} name={`${l.who} 님`} text={l.has > l.can ? `${l.can}시간 가운데 ${l.has}시간, ${l.has - l.can}시간 넘침` : `${l.can}시간 가운데 ${l.has}시간`} parts={[l.has]} all={40} mark={l.can} over={l.has > l.can}><small className="wc-muted">{l.note}</small></Meter>)}
        {!thumb && (moved ? <Undo at={back} text={`${to} 님에게 맡아 줄 수 있는지 물었어요`} onBack={() => { setMoved(false); setTo(''); setOpen(false); see(title); }} /> : over.length > 0 && (open ? <div className="ai-box fa-form"><h4>{job}, {size}시간</h4><Sel label="누가 맡을까요?" at={sel} value={to} all={[['', '고르기'], ...LOADS.filter((l) => l.who !== '노을').map((l): [string, string] => [l.who, `${l.who} 님, ${l.can - l.has}시간 비어요`])]} onChange={(v) => { setTo(v); setBad(false); }} err={bad && '받을 사람을 골라 주세요'} />
          {take && <Kv rows={[['노을', `${LOADS[0].has}시간에서 ${LOADS[0].has - size}시간으로`], [take.who, <span key="t">{take.has}시간에서 {take.has + size}시간으로{take.has + size > take.can && <b>, {take.has + size - take.can}시간 넘쳐요</b>}</span>]]} />}
          {send.failed && <Notice title="묻지 못했어요" text="일은 노을 님에게 그대로 있어요." />}<Go send={send} demo={demo} label={to ? `${to} 님에게 묻기` : '맡아 줄지 묻기'} busy="묻는 중" again="다시 묻기" onGo={go} /></div>
          : <button className="wc-btn is-outline tw-start" onClick={() => { setOpen(true); see(sel); }}>노을 님 일 옮기기</button>))}
        <Say thumb={thumb}>{send.busy ? '묻는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 기다리는 일 ── */

const JOBS: Record<string, { who: string; by: string; end?: boolean }> = { '견본 받기': { who: '노을', by: '1월 6일' }, '값 정하기': { who: '하늘', by: '12월 24일', end: true }, '사진 찍기': { who: '봄이', by: '1월 12일' }, '가게에 올리기': { who: '하늘', by: '1월 15일' } };

/** 할 수 있는지 먼저 쓴다. 막힌 까닭과 물어볼 사람을 준다. 서로 기다리게는 못 잇는다. */
export function TaskDependency({ thumb = false }: P = {}) {
  const [pre, setPre] = useState(['견본 받기', '값 정하기']);
  const [end, setEnd] = useState(false);
  const [add, setAdd] = useState('');
  const [bad, setBad] = useState('');
  const [cut, setCut] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setPre(['견본 받기', '값 정하기']); setEnd(s === 'ready'); setAdd(s === 'loop' ? '가게에 올리기' : ''); setBad(s === 'loop' ? 'loop' : ''); setCut(''); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), sel = useRef<HTMLSelectElement>(null), undo = useRef<HTMLButtonElement>(null);
  const late = demo.is('late'), fin = (t: string) => JOBS[t].end || (end && t === '견본 받기'), wait = pre.filter((t) => !fin(t)), after = '가게에 올리기';
  const link = () => { const m = !add ? 'none' : add === after ? 'loop' : ''; setBad(m); if (m) { sel.current?.focus(); return; } setPre([...pre, add]); setSay(`${josa(add, '이/가')} 끝난 뒤에 시작해요.`); setAdd(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '할 수 있음', late: '앞일이 늦음', loop: '서로 기다림' }} show={{ loading: <Loading what="일" title="사진 찍기" />, offline: null, error: <LoadError what="일을" heading="사진 찍기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="사진 찍기, 봄이 님" title={wait.length ? '아직 시작할 수 없어요' : '지금 시작할 수 있어요'} sub={wait.length ? `${josa(wait[0], '이/가')} 끝나야 해요. ${JOBS[wait[0]].who} 님이 맡았어요` : '앞서 끝나야 할 일이 모두 끝났어요'} />
        <Off demo={demo} text="아까 받은 것이에요. 이어지면 바꿀 수 있어요." />
        {late && wait.length > 0 && <Notice title="견본이 1월 9일에 와요. 3일 늦어요" text="그대로면 사진은 1월 15일, 가게에 올리기는 1월 18일로 밀려요." />}
        <section><h4>앞서 끝나야 할 일</h4><ul className="ai-list">{pre.map((t) => <li key={t} className="lv-wrap"><span className="ai-grow"><b>{t}</b><small>{JOBS[t].who} 님 · {JOBS[t].by}{fin(t) ? '에 끝남' : late ? '이었는데 1월 9일로' : '까지'}</small></span>{fin(t) ? <Mark state="ok" icon="check">끝남</Mark> : !thumb && <button className="wc-btn is-outline" onClick={() => setSay(`${JOBS[t].who} 님에게 언제 끝나는지 물었어요.`)}>{JOBS[t].who} 님에게 묻기</button>}{!thumb && <button className="wc-btn is-text" aria-label={`${t}, 잇기 끊기`} onClick={() => { setPre(pre.filter((x) => x !== t)); setCut(t); setSay(''); see(undo); }}>끊기</button>}</li>)}</ul>{!pre.length && <p>기다리는 일이 없어요.</p>}</section>
        {cut && !thumb && <Undo at={undo} text={`${josa(cut, '과/와')} 이은 것을 끊었어요`} onBack={() => { setPre([...pre, cut]); setCut(''); see(title); }} />}
        <section><h4>이 일을 기다리는 일</h4><ul className="ai-list"><li><span className="ai-grow"><b>{after}</b><small>{JOBS[after].who} 님 · {JOBS[after].by}까지</small></span></li></ul></section>
        {!thumb && <div className="ai-box fa-form"><Sel label="앞서 끝나야 할 일 더하기" at={sel} value={add} all={[['', '고르기'], ...Object.keys(JOBS).filter((t) => t !== '사진 찍기' && !pre.includes(t))]} onChange={(v) => { setAdd(v); setBad(''); }} err={bad === 'loop' ? `이을 수 없어요. ${josa(after, '이/가')} 이미 사진 찍기를 기다려서 둘 다 못 시작해요` : bad === 'none' && '이을 일을 골라 주세요'} /><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={link}>잇기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 이번 주 소식 ── */

const DONE = ['상자 크기를 두 가지로 정함', '값 정하기', '창고 선반 고치기'];

/** 셋 가운데 하나를 사람이 고른다. 걱정되거나 막히면 필요한 것을 꼭 쓴다. 지난주에 하기로 한 것을 함께 보인다. */
export function StatusUpdate({ thumb = false }: P = {}) {
  const [how, setHow] = useState('');
  const [line, setLine] = useState('');
  const [need, setNeed] = useState('');
  const [fin, setFin] = useState(DONE.slice(0, 2));
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setHow(s === 'stuck' ? 'stuck' : s === 'failed' ? 'good' : ''); setLine(s === 'failed' || s === 'stuck' ? '견본이 오면 바로 사진을 찍어요' : ''); setNeed(''); setFin(DONE.slice(0, 2)); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const NAME: Record<string, string> = { good: '잘 가요', worry: '걱정돼요', stuck: '막혔어요' };
  const go = () => { const m = !how ? 'how' : !line.trim() ? 'line' : how !== 'good' && !need.trim() ? 'need' : ''; setBad(m); if (m === 'how') first(area); else if (m) (m === 'line' ? a : b).current?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ stuck: '막힘' }} show={{ loading: <Loading what="소식" title="이번 주 소식" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새 상자 만들기, 12월 21일~28일" title={send.done ? `${NAME[how]}. 6명에게 알렸어요` : '이번 주는 어땠나요?'} sub={send.done ? `다음 소식은 1월 4일 월요일이에요${how === 'good' ? '' : '. 필요한 것은 맨 위에 보여요'}` : '지난주에 하기로 한 3가지 가운데 2가지를 끝냈어요'} />
        <Off demo={demo} text="쓴 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {!send.done && <Choose legend="일이 어떻게 가나요?" area={area} on={how} onPick={(k) => { setHow(k); setBad(''); }} err={bad === 'how' && '하나를 골라 주세요'} ways={[{ k: 'good', title: NAME.good, note: '정한 날에 끝날 것 같아요' }, { k: 'worry', title: NAME.worry, note: '늦을 수도 있어요' }, { k: 'stuck', title: NAME.stuck, note: '도움이 있어야 나아가요' }]} />}
        {!thumb && !send.done && <><Field label="한 줄로 말하면" at={a} value={line} onChange={(v) => { setLine(v); setBad(''); }} err={bad === 'line' && '한 줄만 써 주세요'} />{how && how !== 'good' && <Field label="무엇이 필요한가요?" rows={2} at={b} value={need} onChange={(v) => { setNeed(v); setBad(''); }} err={bad === 'need' && '누가 무엇을 도와주면 되는지 써 주세요'} />}
          <div role="group" aria-label="이번 주에 끝낸 것"><h4>이번 주에 끝낸 것</h4><div className="ai-list">{DONE.map((t) => <Check key={t} on={fin.includes(t)} onFlip={() => setFin(flip(fin, t))} title={t} />)}</div></div>
          <Line icon="visibility">한결 본부장과 상자 팀 5명이 받아요</Line>{send.failed && <Notice title="보내지 못했어요" text="쓴 것은 그대로 있어요." />}<Go send={send} demo={demo} label="6명에게 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {send.done && !thumb && <Kv rows={[['한 줄', line], ...(how === 'good' ? [] : [['필요한 것', need] as [string, string]]), ['끝낸 것', fin.join(', ') || '없음']]} />}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

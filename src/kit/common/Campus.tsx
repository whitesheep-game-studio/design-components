import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Meter, Sel } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { clock, dayOf } from './office';
import { Mark } from './People';
import { Say } from './Place';
import { useLater } from './later';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './press.css';
import './yard.css';

/*
 * WSDS 1.32.0 대학 생활 8종.
 * 학교와 과목, 사람, 돈은 지어낸 예시다. 됐는지 모르는 것을 됐다고 하지 않고, 까닭은 꼭 필요한 만큼만 묻는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/* ── 수강 신청 ── */

type Course = { id: string; t: string; who: string; when: string; day: string; from: number; to: number; pt: number; left: number; line?: number; need?: string };
const COURSES: Course[] = [
  { id: 'phy', t: '물리의 첫걸음', who: '김가온', when: '월·수 오전 9시', day: '월수', from: 540, to: 615, pt: 3, left: 4 },
  { id: 'sta', t: '통계 읽기', who: '정민', when: '화·목 오전 10시 30분', day: '화목', from: 630, to: 705, pt: 3, left: 0, line: 3 },
  { id: 'wri', t: '글쓰기', who: '최봄이', when: '월·수 오전 9시 30분', day: '월수', from: 570, to: 645, pt: 2, left: 11 },
  { id: 'dat', t: '데이터 다루기', who: '한서준', when: '금 오후 1시', day: '금', from: 780, to: 930, pt: 3, left: 6, need: '통계 읽기' },
];

/** 과목마다 됐음, 기다림, 안 됨을 가른다. 자리가 없으면 대기 순번을 쓰고, 겹침과 먼저 들을 과목은 누르기 전에 알린다. */
export function CourseSignup({ thumb = false, most = 18, had = 9, countWait = true }: P & { /** 한 학기에 들을 수 있는 학점 */ most?: number; /** 이미 신청한 학점 */ had?: number; /** 기다리는 과목도 학점에 더하는지. 학교마다 다르다 */ countWait?: boolean } = {}) {
  const [got, setGot] = useState<Record<string, 'in' | 'wait'>>({});
  const [busy, setBusy] = useState('');
  const [lost, setLost] = useState('');
  const [drop, setDrop] = useState('');
  const [say, setSay] = useState('');
  const later = useLater();
  const demo = useDemoState((s) => { setGot(s === 'credit' ? { phy: 'in' } : {}); setBusy(''); setLost(s === 'failed' ? 'phy' : ''); setDrop(''); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const before = demo.is('before'), base = demo.is('credit') ? 14 : had;
  const mine = COURSES.filter((c) => got[c.id]), pts = base + mine.reduce((a, c) => a + (got[c.id] === 'in' || countWait ? c.pt : 0), 0);
  const hit = (c: Course) => mine.find((m) => m.id !== c.id && m.day === c.day && m.from < c.to && c.from < m.to);
  const block = (c: Course) => { const h = hit(c); return h ? `${josa(h.t, '과/와')} ${Math.min(h.to, c.to) - Math.max(h.from, c.from)}분 겹쳐요` : c.need ? `${josa(c.need, '을/를')} 먼저 들어야 해요` : pts + c.pt > most ? `${pts + c.pt - most}학점이 넘어요` : ''; };
  const at = (id: string) => setTimeout(() => list.current?.querySelector<HTMLElement>(`[data-id="${id}"] button`)?.focus());
  const go = (c: Course) => { if (busy) return; setBusy(c.id); setLost(''); setSay(''); later(700, () => { setBusy(''); if (demo.is('failed')) { setLost(c.id); setSay(`${c.t}, 신청됐는지 모르겠어요.`); return; } setGot((g) => ({ ...g, [c.id]: c.left ? 'in' : 'wait' })); setSay(c.left ? `${josa(c.t, '을/를')} 신청했어요.` : `${c.t}, 대기 ${c.line}번째예요.`); at(c.id); }); };
  const d = COURSES.find((c) => c.id === drop);
  return (
    <States demo={demo} thumb={thumb} more={{ before: '열리기 전', credit: '학점이 참' }} show={{ empty: <Message heading="수강 신청" icon="school" title="담아 둔 과목이 없어요" text="듣고 싶은 과목을 먼저 담아 두면 여기서 바로 신청할 수 있어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="2027년 1학기" title={before ? '12월 29일 오전 10시에 열려요' : `${pts}학점, ${most}학점까지`} sub={before ? '미리 들어와 있지 않아도 돼요. 이 화면이 스스로 바뀌어요' : `신청한 과목은 1월 6일까지 바꿀 수 있어요${countWait ? '. 기다리는 과목의 학점도 더해요' : ''}`} />
        <Off demo={demo} text="신청한 과목은 그대로 있어요. 이어지면 다시 할 수 있어요." />
        <ul ref={list} className="ai-list">{COURSES.map((c) => { const s = got[c.id], b = !s && block(c); return <li key={c.id} data-id={c.id} className="lv-wrap"><span className="ai-grow"><b>{c.t}</b><small>{c.who}, {c.when}, {c.pt}학점</small><small>{s === 'in' ? '자리를 잡았어요' : s === 'wait' ? `대기 ${c.line}번째. 자리가 나면 차례로 알려 드려요` : b || (c.left ? `${c.left}자리 남음` : '자리가 없어요. 기다릴 수 있어요')}</small>{lost === c.id && <small className="cr-warn">신청됐는지 모르겠어요. 신청 내역을 먼저 봐 주세요</small>}</span>{s ? <Mark state={s === 'in' ? 'ok' : undefined} icon={s === 'in' ? 'check' : 'hourglass_empty'}>{s === 'in' ? '신청됨' : '기다림'}</Mark> : b ? <Mark state="warn" icon="block">지금 안 됨</Mark> : null}
          {!thumb && (s ? <button className="wc-btn is-text" aria-label={`${c.t}, 빼기`} onClick={() => setDrop(c.id)}>빼기</button> : !b && <button className={`wc-btn ${c.left ? 'is-filled' : 'is-outline'}`} aria-label={`${c.t}, ${busy === c.id ? '신청하는 중' : lost === c.id ? '내역 보고 다시 신청' : c.left ? '신청' : '기다리기'}`} disabled={before || demo.is('offline')} aria-disabled={!!busy || undefined} onClick={() => go(c)}>{busy === c.id ? '신청하는 중' : lost === c.id ? '다시 신청' : c.left ? '신청' : '기다리기'}</button>)}</li>; })}</ul>
        {d && <Ask title={`${josa(d.t, '을/를')} 뺄까요?`} no="그대로 두기" yes="빼기" danger onNo={() => { setDrop(''); at(d.id); }} onYes={() => { const g = { ...got }; delete g[d.id]; setGot(g); setDrop(''); setSay(`${josa(d.t, '을/를')} 뺐어요.`); see(title); }}><p>{got[d.id] === 'in' ? '자리는 바로 다른 사람에게 가요. 다시 신청하면 자리가 없을 수 있어요.' : '다시 기다리면 맨 뒤 순번이 돼요.'}</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 시간표 짜기 ── */

type Slot = { id: string; t: string; days: number[]; from: number; to: number; at: string; pt: number };
const SLOTS: Slot[] = [{ id: 'phy', t: '물리의 첫걸음', days: [0, 2], from: 540, to: 615, at: '과학관', pt: 3 }, { id: 'wri', t: '글쓰기', days: [0, 2], from: 570, to: 645, at: '인문관', pt: 2 }, { id: 'sta', t: '통계 읽기', days: [1, 3], from: 630, to: 705, at: '과학관', pt: 3 }, { id: 'art', t: '그림 보는 법', days: [1], from: 710, to: 785, at: '예술관', pt: 2 }, { id: 'eng', t: '영어로 말하기', days: [3], from: 840, to: 915, at: '인문관', pt: 2 }];
const ONLINE = { t: '바다 이야기', pt: 1 };
const DAY = ['월', '화', '수', '목', '금'];

/** 겹치면 몇 분인지, 이어진 수업이 멀면 걷는 시간을 쓴다. 안을 둘 두고 견준다. 표와 목록을 함께 준다. */
export function TimetableBuilder({ thumb = false, walk = 12, start = 540, end = 960 }: P & { /** 건물 사이 걷는 분 */ walk?: number; start?: number; end?: number } = {}) {
  const [plan, setPlan] = useState<Record<string, string[]>>({ a: ['phy', 'wri', 'sta', 'art'], b: ['phy', 'sta', 'eng'] });
  const [now, setNow] = useState('a');
  const [view, setView] = useState('week');
  const demo = useDemoState(() => { setPlan({ a: ['phy', 'wri', 'sta', 'art'], b: ['phy', 'sta', 'eng'] }); setNow('a'); setView('week'); });
  const title = useRef<HTMLHeadingElement>(null);
  const on = SLOTS.filter((s) => plan[now].includes(s.id)), h = 340 / (end - start);
  const hits: [Slot, Slot, number][] = [], far: [Slot, Slot, number][] = [];
  on.forEach((a, i) => on.forEach((b, j) => { if (!a.days.some((d) => b.days.includes(d))) return; const over = Math.min(a.to, b.to) - Math.max(a.from, b.from); if (i < j && over > 0) hits.push([a, b, over]); const gap = b.from - a.to; if (gap >= 0 && gap < walk && a.at !== b.at) far.push([a, b, gap]); }));
  const clash = (s: Slot) => hits.some(([a, b]) => a === s || b === s), pts = on.reduce((n, s) => n + s.pt, ONLINE.pt), free = DAY.filter((_, d) => !on.some((s) => s.days.includes(d)));
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="시간표" icon="calendar_month" title="담은 과목이 없어요" text="강의 목록에서 과목을 담으면 한 주에 놓아 볼 수 있어요." />, loading: <Loading what="시간표" shape="table" title="시간표" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${now === 'a' ? '첫째' : '둘째'} 안, ${pts}학점`} title={hits.length ? `${hits.length}곳이 겹쳐요` : far.length ? '옮겨 갈 시간이 모자라요' : '겹치는 곳이 없어요'} sub={free.length ? `${free.join('·')}요일은 수업이 없어요` : '날마다 수업이 있어요'} />
        <Off demo={demo} text="안은 기기에 남아요. 자리는 이어지면 볼 수 있어요." />
        {!thumb && <div className="yd-two"><Sel label="어느 안" value={now} all={[['a', '첫째 안'], ['b', '둘째 안']]} onChange={setNow} /><Sel label="보는 방법" value={view} all={[['week', '한 주 표'], ['list', '요일마다 목록']]} onChange={setView} /></div>}
        {hits.map(([a, b, m]) => <Line key={a.id + b.id} icon="error" warn>{josa(a.t, '과/와')} {josa(b.t, '이/가')} {m}분 겹쳐요</Line>)}
        {far.map(([a, b, m]) => <Line key={a.id + b.id} icon="directions_walk" warn>{a.at}에서 {b.at}까지 걸어서 {walk}분인데 {m}분뿐이에요. {a.t} 다음 {b.t}</Line>)}
        {view === 'week' ? <div className="yd-week" style={{ gridTemplateColumns: `32px ${DAY.map((_, d) => (hits.some(([a, b]) => a.days.includes(d) && b.days.includes(d)) ? 'minmax(0, 1.7fr)' : on.some((x) => x.days.includes(d)) ? 'minmax(0, 1fr)' : 'minmax(0, .6fr)')).join(' ')}` }} role="img" aria-label={`한 주 표. ${on.map((s) => `${s.days.map((d) => DAY[d]).join('·')} ${clock(s.from)} ${s.t}`).join(', ')}`}><b />{DAY.map((d) => <b key={d}>{d}</b>)}<div className="yd-hours" style={{ height: 340 }}>{Array.from({ length: Math.ceil((end - start) / 60) }, (_, i) => <span key={i} style={{ top: i * 60 * h }}>{(start / 60 + i - 1) % 12 + 1}시</span>)}</div>{DAY.map((d, i) => <div key={d} className="yd-col">{on.filter((s) => s.days.includes(i)).map((s) => { const p = hits.find(([a, b]) => a === s || b === s); return <span key={s.id} className="yd-slot" data-hit={clash(s) ? '' : undefined} data-half={p ? (p[0] === s ? 1 : 2) : undefined} style={{ top: (s.from - start) * h, height: (s.to - s.from) * h } as CSSProperties}>{s.t}</span>; })}</div>)}</div>
          : <ol className="yd-days">{DAY.map((d, i) => { const l = on.filter((s) => s.days.includes(i)).sort((a, b) => a.from - b.from); return <li key={d}><h4>{d}요일</h4>{l.length ? <ul>{l.map((s) => <li key={s.id}><b>{s.t}</b>{clash(s) && ' (겹침)'}<br /><small>{clock(s.from)}~{clock(s.to)}, {s.at}</small></li>)}</ul> : <small>수업 없음</small>}</li>; })}</ol>}
        <Line icon="computer">때가 없는 과목: {ONLINE.t}, {ONLINE.pt}학점</Line>
        {!thumb && <fieldset className="fa-set"><legend>{now === 'a' ? '첫째' : '둘째'} 안에 넣을 과목</legend>{SLOTS.map((s) => <Check key={s.id} on={plan[now].includes(s.id)} onFlip={() => setPlan({ ...plan, [now]: flip(plan[now], s.id) })} title={s.t} note={`${s.days.map((d) => DAY[d]).join('·')} ${clock(s.from)}, ${s.pt}학점`} />)}</fieldset>}
        <Say thumb={thumb}>{hits.length ? `${hits.length}곳이 겹쳐요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 졸업 요건 살피기 ── */

const NEEDS = [{ t: '전공', all: 60, got: 42, now: 6, left: '실험 과목 하나를 꼭 넣어야 해요' }, { t: '교양', all: 30, got: 27, now: 0, left: '글쓰기 갈래에서 3학점' }, { t: '자유 선택', all: 30, got: 30, now: 0, left: '' }];

/** 남은 것을 먼저 쓴다. 듣는 중인 것은 채운 것으로 세지 않는다. 다 차도 졸업은 학교가 확인한다고 쓴다. */
export function DegreeCheck({ thumb = false, needs = NEEDS }: P & { needs?: typeof NEEDS } = {}) {
  const demo = useDemoState();
  const title = useRef<HTMLHeadingElement>(null);
  const full = demo.is('full'), rows = full ? needs.map((n) => ({ ...n, got: n.all, now: 0, left: '' })) : needs;
  const left = rows.reduce((a, n) => a + Math.max(0, n.all - n.got - n.now), 0), now = rows.reduce((a, n) => a + n.now, 0);
  const sorted = [...rows].sort((a, b) => Number(a.got >= a.all) - Number(b.got >= b.all));
  return (
    <States demo={demo} thumb={thumb} more={{ full: '모두 채움', moved: '옮겨 온 학점' }} show={{ loading: <Loading what="채운 학점" title="졸업까지" />, offline: null, error: <LoadError what="학점을" heading="졸업까지" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="2024년에 들어온 사람의 기준" title={full ? '학점을 모두 채웠어요' : `${left}학점이 더 필요해요`} big={!full} sub={full ? '졸업은 학교가 확인한 뒤에 정해져요. 2월 5일쯤 알려 드려요' : `듣고 있는 ${now}학점이 모두 통과한다고 볼 때예요`} />
        <Off demo={demo} text="12월 20일에 받은 내용이에요." />
        {demo.is('moved') && <Notice kind="info" title="옮겨 온 6학점을 보고 있어요" text="다른 학교에서 들은 과목이라 아직 세지 않았어요. 1월 8일까지 답을 드려요." />}
        <div className="pr-reads">{sorted.map((n) => { const r = Math.max(0, n.all - n.got - n.now); return <section key={n.t} className="of-wide"><Meter name={n.t} text={`${n.all}학점 가운데 ${n.got}학점`} parts={[n.got, n.now]} all={n.all}><small>{n.now ? `듣는 중 ${n.now}학점. ` : ''}{r ? `남은 ${r}학점${n.left ? `. ${n.left}` : ''}` : '다 채웠어요'}</small></Meter></section>; })}</div>
        <ul className="ai-list"><li><span className="ai-grow"><b>졸업 시험</b><small>{full ? '2026년 11월에 통과' : '2027년 5월에 볼 수 있어요. 신청은 4월'}</small></span><Mark state={full ? 'ok' : 'warn'} icon={full ? 'check' : 'priority_high'}>{full ? '함' : '남음'}</Mark></li><li><span className="ai-grow"><b>외국어</b><small>2025년 9월에 냈어요</small></span><Mark state="ok" icon="check">함</Mark></li></ul>
        {!thumb && <><Line icon="info">한 과목은 한 갈래에만 세요. 전공과 교양에 함께 세지 않아요</Line><a className="wc-btn is-outline tw-start" href="tel:0200000000">학과 사무실에 묻기</a></>}
      </div>
    </States>
  );
}

/* ── 강의 계획서 ── */

const GRADE: [string, number][] = [['중간시험', 30], ['기말시험', 30], ['숙제 5번', 30], ['함께 하는 과제', 10]];
const WEEKS = ['힘이란 무엇인가', '떨어지는 것들', '돌고 도는 것들', '일과 에너지', '중간시험'];

/** 성적 나누기를 숫자로, 이번 주를 먼저 보인다. 바뀐 날은 앞의 날과 함께 쓴다. 도움을 청할 곳을 늘 둔다. */
export function SyllabusView({ thumb = false, week = 2 }: P & { /** 이번 주(0부터) */ week?: number } = {}) {
  const [all, setAll] = useState(false);
  const demo = useDemoState(() => setAll(false));
  const title = useRef<HTMLHeadingElement>(null);
  const moved = demo.is('changed'), sum = GRADE.reduce((a, [, n]) => a + n, 0), at = demo.is('exam') ? 4 : week;
  const rows = WEEKS.map((t, i) => ({ t, i })).filter((w) => all || Math.abs(w.i - at) < 2);
  return (
    <States demo={demo} thumb={thumb} more={{ changed: '날이 바뀜', exam: '시험 보는 주' }} show={{ empty: <Message heading="물리의 첫걸음" icon="description" title="계획서가 아직 없어요" text="가르치는 분이 1월 15일까지 올려요. 올라오면 알려 드려요." />, loading: <Loading what="계획서" shape="text" title="물리의 첫걸음" />, offline: null, error: <LoadError what="계획서를" heading="물리의 첫걸음" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="겨울 학기, 3학점, 김가온" title="물리의 첫걸음" sub="수식을 많이 쓰지 않고 움직이는 것들을 설명해 봐요" />
        <Off demo={demo} text="12월 20일에 받은 계획서예요." />
        {moved && <Notice kind="info" title="중간시험 날이 바뀌었어요" text="1월 11일에서 1월 13일로 바뀌었어요. 12월 27일에 고쳤어요." />}
        <section><h4>주마다 할 일</h4><ol className="ai-list">{rows.map((w) => <li key={w.i} aria-current={w.i === at ? 'step' : undefined} data-now={w.i === at ? '' : undefined}><span className="ai-grow"><small>{w.i + 1}주{w.i === at ? ', 이번 주' : ''}</small><b>{w.t}</b>{w.i === 4 && <small>{moved ? '1월 13일 수요일. 앞서 알린 날은 1월 11일' : '1월 11일 월요일'}, 오전 9시, 과학관 101호</small>}{w.i === 2 && <small>숙제 2번, 금요일까지</small>}</span></li>)}</ol>{!thumb && <button className="wc-btn is-text tw-start" aria-expanded={all} onClick={() => setAll(!all)}>{all ? '이번 주 둘레만 보기' : `${WEEKS.length}주 모두 보기`}</button>}</section>
        {!thumb && <><section><h4>성적은 이렇게 나와요</h4><Kv rows={[...GRADE.map(([t, n]) => [t, `${n}%`] as [string, string]), ['모두', `${sum}%`]]} />{sum !== 100 && <small className="cr-warn">합이 100%가 아니에요. 가르치는 분에게 물어봐 주세요</small>}</section>
          <Kv rows={[['빠질 수 있는 수', '4번까지. 5번째부터는 성적이 나오지 않아요'], ['책', '움직이는 것들, 2만 4천 원. 꼭 사지 않아도 되고 도서관에 6권 있어요'], ['만나는 때', '수요일 오후 2시~4시, 과학관 305호']]} />
          <Line icon="accessible">시험 시간이나 자리에 도움이 필요하면 학생 지원실에 말해 주세요. 까닭은 가르치는 분에게 가지 않아요</Line></>}
      </div>
    </States>
  );
}

/* ── 함께 하는 과제 ── */

type Job = { id: string; t: string; who: string; due: string; s: 'todo' | 'done' | 'stuck' };
const JOBS: Job[] = [{ id: 'find', t: '자료 찾기', who: '나', due: '12월 30일', s: 'todo' }, { id: 'write', t: '글 쓰기', who: '나', due: '1월 2일', s: 'todo' }, { id: 'draw', t: '그림 그리기', who: '', due: '1월 3일', s: 'todo' }, { id: 'talk', t: '발표하기', who: '봄이 님', due: '1월 5일', s: 'stuck' }];
const MATES = ['나', '봄이 님', '서준 님'];

/** 맡은 사람이 없는 일과 내 것을 먼저 둔다. 몰리면 수만 알리고 탓하지 않는다. 누가 냈는지 모두에게 알린다. */
export function TeamProject({ thumb = false }: P = {}) {
  const [list, setList] = useState(JOBS);
  const [say, setSay] = useState('');
  const [sent, setSent] = useState(false);
  const demo = useDemoState((s) => { setList(s === 'ready' || s === 'failed' ? JOBS.map((j) => ({ ...j, who: j.who || '서준 님', s: 'done' })) : JOBS); setSay(''); setSent(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const none = list.filter((j) => !j.who).length, count = MATES.map((m) => [m, list.filter((j) => j.who === m && j.s !== 'done').length] as const), top = [...count].sort((a, b) => b[1] - a[1])[0], low = Math.min(...count.map((c) => c[1]));
  const left = list.filter((j) => j.s !== 'done').length, rank = (j: Job) => (j.s === 'done' ? 3 : !j.who ? 0 : j.who === '나' ? 1 : 2);
  const [order, setOrder] = useState(() => [...JOBS].sort((a, b) => rank(a) - rank(b)).map((j) => j.id));
  const set = (id: string, c: Partial<Job>, t: string) => { setList(list.map((j) => (j.id === id ? { ...j, ...c } : j))); setSay(t); };
  const resort = () => { setOrder([...list].sort((a, b) => rank(a) - rank(b)).map((j) => j.id)); setSay('차례를 다시 맞췄어요.'); };
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '모두 마침', quiet: '답 없는 사람' }} show={{ empty: <Message heading="함께 하는 과제" icon="groups" title="아직 나눈 일이 없어요" text="먼저 무엇을 해야 하는지 함께 적어 보세요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="움직이는 것 설명하기, 1월 6일 오후 6시까지" title={sent ? '과제를 냈어요' : none ? `맡은 사람이 없는 일 ${none}개` : left ? `남은 일 ${left}개` : '이제 낼 수 있어요'} sub={sent ? '내가 냈다고 셋 모두에게 알렸어요' : count.map(([m, n]) => `${m} ${n}개`).join(', ')} />
        <Off demo={demo} text="바꾼 것은 이어지면 모두에게 보여요." />
        {!sent && top[1] - low > 1 && <Line icon="groups">{top[0] === '나' ? '나' : top[0]}에게 {top[1]}개가 있어요. 나눠 볼까요?</Line>}
        {demo.is('quiet') && <><Line icon="schedule">서준 님의 답이 3일째 없어요</Line>{!thumb && <p className="pr-said">서준 님, 바쁘죠? 그림 그리기를 맡을 수 있는지 알려 주면 좋겠어요. 어려우면 다른 일로 바꿔도 돼요.</p>}</>}
        <ul className="ai-list">{order.map((id) => list.find((j) => j.id === id)!).map((j) => <li key={j.id} className="lv-wrap"><span className="ai-grow"><b>{j.t}</b><small>{j.due}까지{thumb || sent ? `, ${j.who || '맡은 사람 없음'}` : ''}</small></span>{j.s === 'done' ? <Mark state="ok" icon="check">마침</Mark> : j.s === 'stuck' ? <Mark state="warn" icon="front_hand">막힘</Mark> : !j.who && <Mark state="warn" icon="person_off">비었음</Mark>}
          {!thumb && !sent && <span className="pr-acts"><Sel hide label={`${j.t}, 맡은 사람`} value={j.who} all={[['', '아직 없음'], ...MATES.map((m) => [m, m] as [string, string])]} onChange={(v) => set(j.id, { who: v }, v ? `${josa(j.t, '은/는')} ${josa(v, '이/가')} 맡아요.` : `${j.t}, 맡은 사람이 없어요.`)} />{j.who === '나' && <><button className="wc-btn is-outline" aria-pressed={j.s === 'done'} aria-label={`${j.t}, 마쳤어요`} onClick={() => set(j.id, { s: j.s === 'done' ? 'todo' : 'done' }, '')}>마쳤어요</button>{j.s !== 'done' && <button className="wc-btn is-text" aria-pressed={j.s === 'stuck'} aria-label={`${j.t}, 막혔어요`} onClick={() => set(j.id, { s: j.s === 'stuck' ? 'todo' : 'stuck' }, j.s === 'stuck' ? '' : `${j.t}, 막혔다고 알렸어요.`)}>막혔어요</button>}</>}</span>}</li>)}</ul>
        {!thumb && !sent && <><button className="wc-btn is-text tw-start" onClick={resort}>급한 차례로 다시 놓기</button><Line icon="calendar_month">셋 다 되는 때: 12월 30일 수요일 오후 4시</Line>{send.failed && <Notice title="내지 못했어요" text="과제는 그대로 있어요. 아직 낸 것이 아니에요." />}<Go send={send} demo={demo} label="과제 내기" busy="내는 중" again="다시 내기" off={left > 0} onGo={() => send.go(() => setSent(true))} />{left > 0 && <small>{left}개를 마치면 낼 수 있어요</small>}</>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 등록금 내기 ── */

const EXTRA = [{ k: 'club', t: '학생회비', n: 15000 }, { k: 'care', t: '학생 보험', n: 8000 }];

/** 원래 돈에서 장학금을 뺀 셈을 한 줄씩 보인다. 골라 내는 돈은 꺼 둔다. 늦으면 어떻게 되는지와 물어볼 곳을 함께 쓴다. */
export function TuitionBill({ thumb = false, base = 3850000, grant = 1200000, parts = 3 }: P & { base?: number; grant?: number; /** 나눠 내는 수 */ parts?: number } = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [way, setWay] = useState('once');
  const demo = useDemoState((s) => { setOn([]); setWay(s === 'split' ? 'split' : 'once'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const wait = demo.is('wait'), late = demo.is('late'), extra = EXTRA.filter((e) => on.includes(e.k)), all = base - (wait ? 0 : grant) + extra.reduce((a, e) => a + e.n, 0);
  const one = Math.floor(all / parts / 1000) * 1000, split = way === 'split', cut = [all - one * (parts - 1), ...Array.from({ length: parts - 1 }, () => one)], days = ['2027-02-12', '2027-03-15', '2027-04-15'], pay = split ? cut[0] : all;
  return (
    <States demo={demo} thumb={thumb} more={{ split: '나눠 내기', wait: '장학금 기다림', late: '날이 지남' }} show={{ loading: <Loading what="낼 돈" title="등록금" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="2027년 1학기 등록금" title={send.done ? `${comma(pay)}원을 냈어요` : `${comma(pay)}원`} big={!send.done} sub={send.done ? (split ? `다음은 ${dayOf(days[1])}, ${comma(cut[1])}원이에요` : '낸 증명은 언제든 받을 수 있어요') : late ? '2월 12일이 지났어요. 2월 26일까지 더 낼 수 있어요' : `${dayOf(days[0])} 오후 4시까지${split ? `, ${parts}번 가운데 첫 번째` : ''}`} />
        <Off demo={demo} text="마지막으로 받은 금액이에요. 지금은 낼 수 없어요." />
        {late && !send.done && <Notice title="2월 26일까지 내지 않으면 등록이 지워져요" text="내기 어려우면 그 전에 학생 지원실에 말해 주세요. 늦출 수 있는지 함께 봐요." />}
        {wait && <Notice kind="info" title="장학금이 아직 정해지지 않았어요" text={`2월 5일에 정해져요. 받으면 ${comma(grant)}원이 줄어요. 그때 내도 늦지 않아요.`} />}
        <dl className="yd-bill"><div><dt>수업료</dt><dd>{comma(base)}원</dd></div>{!wait && <div><dt>성적 장학금</dt><dd><span className="wc-visually-hidden">빼기 </span><span aria-hidden="true">−</span>{comma(grant)}원</dd></div>}{extra.map((e) => <div key={e.k}><dt>{e.t} (골라 냄)</dt><dd>{comma(e.n)}원</dd></div>)}<div><dt>모두</dt><dd>{comma(all)}원</dd></div></dl>
        {!thumb && !send.done && <><fieldset className="fa-set"><legend>골라 내는 돈. 안 내도 돼요</legend>{EXTRA.map((e) => <Check key={e.k} on={on.includes(e.k)} onFlip={() => setOn(flip(on, e.k))} title={`${e.t} ${comma(e.n)}원`} note="안 내도 등록돼요" />)}</fieldset>
          <Choose legend="어떻게 낼까요?" on={way} onPick={setWay} ways={[{ k: 'once', title: '한 번에', note: `${comma(all)}원` }, { k: 'split', title: `${parts}번에 나눠서`, note: '더 드는 돈은 없어요' }]} />
          {split && <Kv rows={cut.map((n, i) => [dayOf(days[i]), `${comma(n)}원`])} />}
          <Kv rows={[['보낼 곳', '새싹은행 000-0000-0000'], ['받는 이름', '새싹대학교']]} />
          {send.failed && <Notice title="냈는지 확인하지 못했어요" text="두 번 내지 않게 은행 내역을 먼저 봐 주세요." />}<Go send={send} demo={demo} label={`${comma(pay)}원 내기`} busy="내는 중" again="내역 보고 다시 내기" onGo={() => send.go()} /></>}
        {send.done && !thumb && <button className="wc-btn is-outline tw-start"><Icon name="receipt" size={20} />낸 증명 받기</button>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 결석 사유 내기 ── */

const TODAY = [{ t: '물리의 첫걸음', at: '오전 9시', used: 1 }, { t: '글쓰기', at: '오전 11시', used: 3 }, { t: '그림 보는 법', at: '오후 2시', used: 0 }];

/** 한 번 써서 그날의 수업 모두에 보낸다. 병 이름은 묻지 않고, 가르치는 사람에게는 갈래만 간다. 답은 과목마다 온다. */
export function AbsenceExcuse({ thumb = false, most = 4 }: P & { /** 빠질 수 있는 수 */ most?: number } = {}) {
  const [on, setOn] = useState<string[]>(TODAY.map((t) => t.t));
  const [why, setWhy] = useState('');
  const [later, setLater] = useState(true);
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setOn(TODAY.map((t) => t.t)); setWhy(s === 'failed' ? 'sick' : ''); setLater(true); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLFieldSetElement>(null), b = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const part = demo.is('part'), done = send.done || part;
  const go = () => { const m = !on.length ? 'on' : !why ? 'why' : ''; setBad(m); if (m) { first(m === 'on' ? a : b); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ part: '답이 서로 다름' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일" title={part ? '한 과목이 인정되지 않았어요' : done ? `${on.length}과목에 보냈어요` : '오늘 수업에 빠져요'} sub={part ? '까닭을 보고 다시 물어볼 수 있어요' : done ? '답은 과목마다 따로 와요. 보통 3일 안에 와요' : '한 번만 쓰면 고른 과목 모두에 가요'} />
        <Off demo={demo} text="쓴 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {done ? <><ul className="ai-list">{TODAY.filter((t) => on.includes(t.t)).map((t, i) => { const no = part && i === 1, yes = part && i === 0; return <li key={t.t} className="lv-wrap"><span className="ai-grow"><b>{t.t}</b><small>{no ? '서류에 날짜가 안 보여요. 다시 내 주세요' : yes ? '빠진 수에 넣지 않아요' : '답을 기다려요'}</small></span><Mark state={no ? 'bad' : yes ? 'ok' : undefined} icon={no ? 'close' : yes ? 'check' : 'hourglass_empty'}>{no ? '인정 안 됨' : yes ? '인정됨' : '기다림'}</Mark>{no && !thumb && <button className="wc-btn is-outline">서류 다시 내기</button>}</li>; })}</ul>{later && !part && <Line icon="upload_file">서류는 1월 4일까지 내면 돼요</Line>}</>
          : <><fieldset ref={a} className="fa-set"><legend>빠지는 수업</legend>{TODAY.map((t) => <Check key={t.t} on={on.includes(t.t)} onFlip={() => { setOn(flip(on, t.t)); setBad(''); }} title={`${t.t}, ${t.at}`} note={`지금까지 ${t.used}번 빠짐. ${most - t.used}번 남음${most - t.used === 1 ? '. 인정되면 줄지 않아요' : ''}`} />)}{bad === 'on' && <small className="cr-warn">수업을 하나는 골라 주세요</small>}</fieldset>
            {!thumb && <><Choose legend="어떤 까닭인가요?" area={b} on={why} onPick={(k) => { setWhy(k); setBad(''); }} ways={[{ k: 'sick', title: '몸이 아파요', note: '병 이름은 쓰지 않아도 돼요' }, { k: 'family', title: '집안일이 있어요' }, { k: 'school', title: '학교 일로 가요' }]} err={bad === 'why' && '하나를 골라 주세요'} />
              <Check on={later} onFlip={() => setLater(!later)} title="서류는 나중에 낼게요" note="1월 4일까지. 병 이름과 주민등록번호는 가려도 돼요" />{!later && <button className="wc-btn is-outline tw-start"><Icon name="attach_file" size={20} />서류 붙이기</button>}
              <Line icon="visibility">학교 사무실은 서류를 보고, 가르치는 분은 갈래만 봐요. 함께 듣는 사람은 볼 수 없어요</Line>
              {send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label={`${on.length}과목에 보내기`} busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 기숙사 외박 ── */

/** 어디서 자는지 묻지 않는다. 급할 때 연락할 곳만 받고, 집에 알리는지 쓴다. 마감이 지나면 전화할 곳을 준다. */
export function DormPass({ thumb = false, tellHome = false }: P & { /** 집에 알리는 학교인지 */ tellHome?: boolean } = {}) {
  const [from, setFrom] = useState('2026-12-31');
  const [to, setTo] = useState('2027-01-02');
  const [tel, setTel] = useState('');
  const [bad, setBad] = useState('');
  const [late, setLate] = useState(false);
  const [was, setWas] = useState(false);
  const demo = useDemoState((s) => { setFrom(s === 'closed' ? '2026-12-28' : '2026-12-31'); setTo(s === 'closed' ? '2026-12-29' : '2027-01-02'); setTel(s === 'failed' ? '010-0000-0000' : ''); setBad(''); setLate(s === 'late'); setWas(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), b = useRef<Box>(null), c = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const nights = Math.round((Date.parse(to) - Date.parse(from)) / 86400000), closed = demo.is('closed');
  const go = () => { const m = !(nights > 0) ? 'to' : tel.replace(/\D/g, '').length < 9 ? 'tel' : ''; setBad(m); if (m) { (m === 'to' ? b : c).current?.focus(); return; } setWas(false); send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '오늘 늦음', closed: '마감이 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="나무관 304호" title={send.done ? '나가 자는 날을 알렸어요' : late ? '오늘 늦는다고 알렸어요' : nights > 0 ? `${nights}일 밤 나가 자요` : '날을 골라 주세요'} sub={send.done ? `${dayOf(from)}부터 ${dayOf(to)} 밤 11시까지예요` : late ? '새벽 1시까지 문이 열려요. 벌점은 없어요' : '어디서 자는지는 묻지 않아요'} />
        <Off demo={demo} text="급하면 사무실에 전화해 주세요. 02-000-0000" />
        {was && !thumb && <Undo at={undo} text="거뒀어요." onBack={() => { setWas(false); send.go(); }} />}
        {closed && !send.done ? <><Notice title="오늘 것은 오후 6시에 닫혔어요" text="전화로 말하면 받아 줘요. 밤에도 전화할 수 있어요." />{!thumb && <a className="wc-btn is-filled tw-start" href="tel:0200000000"><Icon name="call" size={20} />사무실에 전화</a>}</>
          : late ? !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setLate(false); see(title); }}>안 늦게 됐어요</button>
            : send.done ? !thumb && <><Kv rows={[['급할 때 연락할 곳', tel], ['집에 알리나요?', tellHome ? '알려요' : '알리지 않아요']]} /><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { send.reset(); see(title); }}>바꾸기</button><button className="wc-btn is-text" onClick={() => { send.reset(); setWas(true); see(undo); }}>거두기</button></div></>
              : <><div className="yd-two"><Field label="나가는 날" type="date" value={from} onChange={(v) => { setFrom(v); setBad(''); }} hint={from ? dayOf(from) : undefined} /><Field label="돌아오는 날" at={b} type="date" value={to} onChange={(v) => { setTo(v); setBad(''); }} hint={to ? dayOf(to) : undefined} err={bad === 'to' && '나가는 날보다 뒤여야 해요'} /></div>
                {!thumb && <><Field label="급할 때 연락할 곳" type="tel" at={c} value={tel} onChange={(v) => { setTel(v); setBad(''); }} hint="불이 나거나 급한 일이 있을 때만 전화해요" err={bad === 'tel' && '전화번호를 끝까지 써 주세요'} />
                  <Line icon="home">{tellHome ? '이 학교는 집에도 알려요. 날짜만 가요' : '집에는 알리지 않아요'}</Line>
                  {send.failed && <Notice title="알리지 못했어요" text="쓴 것은 그대로 있어요. 급하면 사무실에 전화해 주세요." />}<div className="wc-row"><Go send={send} demo={demo} label="알리기" busy="알리는 중" again="다시 알리기" onGo={go} /><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setLate(true); see(title); }}>오늘 늦어요</button></div></>}</>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : late ? '사무실에 알렸어요.' : ''}</Say>
      </div>
    </States>
  );
}

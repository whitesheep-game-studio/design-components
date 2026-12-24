import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { rovingKeyDown } from '../a11y';
import { AiHead, useTick } from './Ai';
import { Say } from './Place';
import { Message, Notice, States, useDemoState } from './States';
import './common.css';
import './study.css';

/*
 * WSDS 1.10.0 시험·자격증 학습 8종.
 * 시험 이름·날짜·점수·문제는 모두 지어낸 예시다. 실제 시험의 기준이 아니다.
 */
type P = { thumb?: boolean };
const EXAM = '별빛 회계 2급';

/* ── 모의고사 ── */

const QUIZ = [
  { q: '자산이 500만 원이고 부채가 200만 원이면 자본은 얼마인가요?', a: ['200만 원', '300만 원', '500만 원', '700만 원'] },
  { q: '상품을 외상으로 팔면 무엇이 늘어나나요?', a: ['현금', '외상 매입금', '외상 매출금', '자본금'] },
  { q: '1년 안에 갚아야 하는 빚을 무엇이라고 하나요?', a: ['유동 부채', '비유동 부채', '자본 잉여금', '충당금'] },
  { q: '물건을 주기 전에 먼저 받은 돈은 무엇으로 적나요?', a: ['수익', '비용', '자산', '부채'] },
];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** 푸는 동안 맞고 틀림을 알리지 않는다. 남은 시간은 숨길 수 있다. */
export function MockExam({ thumb = false }: P = {}) {
  const demo = useDemoState();
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <MockExamBody thumb={thumb} offline={demo.is('offline')} back={demo.back} />
    </States>
  );
}

function MockExamBody({ thumb, offline, back }: { thumb: boolean; offline: boolean; back: () => void }) {
  const [step, setStep] = useState<'ready' | 'run' | 'end' | 'done'>(thumb ? 'run' : 'ready');
  const [long, setLong] = useState('1');
  const [left, setLeft] = useState(480);
  const [hide, setHide] = useState(false);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [flags, setFlags] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const [stop, setStop] = useState(false);
  /** 끊긴 채로 내서 아직 보내지 못했는지. */
  const [kept, setKept] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const end = useRef(0);
  const id = useId();
  const timed = long !== '0';
  const show = (s: typeof step, n = at) => { setStep(s); setAt(n); setTimeout(() => title.current?.focus()); };
  useTick(!thumb && timed && !stop && (step === 'run' || step === 'end'), 1000, () => {
    // 틱을 세지 않고 끝나는 시각과 견준다. 화면이 잠들어도 시간이 밀리지 않는다.
    const n = Math.max(0, Math.round((end.current - Date.now()) / 1000));
    setLeft(n);
    for (const m of [600, 300, 60]) if (left > m && n <= m && n > 0) setSay(`${m / 60}분 남았어요.`);
    if (!n) { hand('시간이 다 되어 '); }
  });
  const begin = () => { setLeft(480 * Number(long)); end.current = Date.now() + 480000 * Number(long); setPicks({}); setFlags([]); setSay(''); setStop(false); setKept(false); show('run', 0); };
  const hand = (why = '') => { setKept(offline); setSay(offline ? `${why}지금까지 고른 답을 이 기기에 저장했어요. 연결되면 보내요.` : why && `${why}지금까지 고른 답을 냈어요.`); show('done'); };
  const pause = () => { if (stop) end.current = Date.now() + left * 1000; setStop(!stop); setSay(stop ? '다시 시작했어요.' : '시험을 멈췄어요. 시간도 멈춰요.'); setTimeout(() => title.current?.focus()); };
  // 끊긴 모습은 문제를 푸는 동안에 뜻이 있어 바로 시험으로 들어간다.
  useEffect(() => { if (offline && (step === 'ready' || step === 'done')) begin(); if (!offline && kept) { setKept(false); setSay('다시 연결됐어요. 답을 모두 보냈어요.'); } }, [offline]);
  const empty = QUIZ.map((_, i) => i).filter((i) => picks[i] === undefined);
  const names = (l: number[]) => l.map((i) => `${i + 1}번`).join(', ');
  if (step === 'ready') return (
    <div className="wc ai">
      <h3 ref={title} tabIndex={-1}>{EXAM} 모의고사</h3>
      <dl className="ai-facts"><dt>문제</dt><dd>4문제, 보기 4개</dd><dt>시간</dt><dd>8분</dd><dt>멈추기</dt><dd>연습이라 언제든 멈출 수 있어요</dd></dl>
      <fieldset className="sv-ways"><legend>시간 정하기</legend>{[['1', '8분 그대로'], ['2', '두 배로'], ['0', '시간 없이']].map(([v, n]) => <label key={v} className="ai-chip" data-on={long === v || undefined}><input className="wc-visually-hidden" type="radio" name={id} checked={long === v} onChange={() => setLong(v)} />{n}</label>)}</fieldset>
      <button className="wc-btn is-filled" onClick={begin}>시작하기</button>
    </div>
  );
  if (step === 'done') return (
    <div className="wc ai">
      <h3 ref={title} tabIndex={-1}>{kept ? '답을 이 기기에 저장했어요' : '답을 냈어요'}</h3>
      {kept && <Notice kind="offline" title="인터넷이 끊겼어요" text="아직 보내지 못했어요. 앱을 닫아도 남아 있고, 연결되면 저절로 보내요." action="다시 연결" onAction={back} />}
      <p>4문제 가운데 {4 - empty.length}문제에 답했어요. {kept ? '보낸 뒤에 채점해요.' : '채점은 성적표에서 볼 수 있어요.'}</p>
      <button className="wc-btn is-outline" onClick={() => show('ready', 0)}>다시 풀기</button>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  const top = <><div className="st-exam"><span className="ai-grow">{EXAM} 모의고사</span>{timed ? <><span className="st-clock" role="timer" aria-live="off" aria-label={hide ? '남은 시간 가림' : `남은 시간 ${clock(left)}`}><Icon name="timer" size={20} />{hide ? '가림' : clock(left)}</span><button className="wc-btn is-text" aria-pressed={hide} onClick={() => setHide(!hide)}>시간 가리기</button><button className="wc-btn is-text" onClick={pause}><Icon name={stop ? 'play_arrow' : 'pause'} size={18} />{stop ? '이어 풀기' : '멈추기'}</button></> : <span className="wc-muted">시간 없이</span>}</div>
    {offline && <Notice kind="offline" title="인터넷이 끊겼어요" text="답은 이 기기에 저장하고 있어요. 계속 풀어도 되고, 연결되면 저절로 보내요." action="다시 연결" onAction={() => { back(); setSay('다시 연결됐어요. 답을 모두 보냈어요.'); }} />}</>;
  if (stop) return (
    <div className="wc ai">
      {top}
      <section className="ai-box"><h3 ref={title} tabIndex={-1}>시험을 멈췄어요</h3><p>멈춘 동안에는 문제를 가려요. 고른 답은 그대로 있어요.</p></section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  if (step === 'end') return (
    <div className="wc ai">
      {top}
      <section className="ai-box"><h3 ref={title} tabIndex={-1}>답을 낼까요?</h3>
        <p>{empty.length ? `안 푼 문제가 ${empty.length}개 있어요: ${names(empty)}` : '모든 문제에 답했어요.'}</p>
        {flags.length > 0 && <p>표시해 둔 문제: {names([...flags].sort())}</p>}
        <div className="wc-row">{empty.length > 0 && <button className="wc-btn is-outline" onClick={() => show('run', empty[0])}>안 푼 문제로 가기</button>}{!empty.length && <button className="wc-btn is-outline" onClick={() => show('run')}>더 살펴보기</button>}<button className="wc-btn is-filled" onClick={() => hand()}>답 내기</button></div>
      </section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  const q = QUIZ[at];
  const choose = (i: number) => { setPicks({ ...picks, [at]: i }); setSay(`${at + 1}번 답을 저장했어요.`); };
  const on = flags.includes(at);
  /** 숫자 키로 보기를 고른다. 글자를 쓰는 칸에서는 듣지 않는다. */
  const keys = (e: KeyboardEvent) => { const i = Number(e.key) - 1; if (e.ctrlKey || e.metaKey || e.altKey || !(i >= 0 && i < q.a.length)) return; e.preventDefault(); choose(i); };
  return (
    <div className="wc ai" onKeyDown={keys}>
      {top}
      <div className="ai-head"><h3 ref={title} tabIndex={-1}>{at + 1}번 <small className="st-of">4문제 가운데</small></h3><button className="ai-chip" aria-pressed={on} onClick={() => setFlags(on ? flags.filter((f) => f !== at) : [...flags, at])}><Icon name="flag" size={18} filled={on} />다시 볼 문제</button></div>
      <fieldset className="st-choices"><legend className="st-q">{q.q}</legend>{q.a.map((a, i) => <label key={a} data-on={picks[at] === i || undefined}><input type="radio" name={`${id}${at}`} checked={picks[at] === i} onChange={() => choose(i)} /><span className="ai-num" aria-hidden="true">{i + 1}</span>{a}</label>)}</fieldset>
      <div className="st-turn"><button className="wc-btn is-outline" disabled={at === 0} onClick={() => show('run', at - 1)}>앞 문제</button><span className="wc-muted">답한 문제 {4 - empty.length}/4</span>{at < 3 ? <button key="n" className="wc-btn is-filled" onClick={() => show('run', at + 1)}>다음 문제</button> : <button key="e" className="wc-btn is-filled" onClick={() => show('end')}>끝내기</button>}</div>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 답안 표 ── */

type Cell = { n: number; pick: number; right: number; flag?: boolean };
const CELLS: Cell[] = [2, 4, 1, 0, 3, 3, 2, 0, 1, 4, 2, 2, 1, 3, 0, 4].map((pick, i) => ({ n: i + 1, pick, right: [2, 4, 1, 3, 3, 1, 2, 2, 1, 4, 2, 2, 1, 1, 4, 4][i], flag: [2, 5, 7].includes(i) }));

/** 상태를 색 말고 숫자와 모양으로도 나눈다. 번호를 누르면 그 문제로 간다. */
export function AnswerSheet({ thumb = false }: P = {}) {
  const [at, setAt] = useState(6);
  const [only, setOnly] = useState('');
  const [marked, setMarked] = useState(false);
  const [say, setSay] = useState('');
  const test: Record<string, (c: Cell) => boolean> = marked
    ? { '맞음': (c) => c.pick === c.right, '틀림': (c) => c.pick !== c.right }
    : { '답함': (c) => c.pick > 0, '비움': (c) => !c.pick, '표시함': (c) => !!c.flag };
  const name = (c: Cell) => `${c.n}번, ${c.pick ? `${c.pick}번 고름` : '비움'}${marked ? (c.pick === c.right ? ', 맞음' : `, 틀림, 답은 ${c.right}번`) : c.flag ? ', 표시함' : ''}`;
  const part = (title: string, from: number, to: number) => {
    const cells = CELLS.slice(from, to).filter((c) => !only || test[only](c));
    return <section aria-label={title}><h4>{title}</h4>{cells.length ? <ol className="st-cells" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button', orientation: 'both', loop: false })}>{cells.map((c) => {
      const state = marked ? (c.pick === c.right ? 'right' : 'wrong') : c.pick ? 'on' : undefined;
      return <li key={c.n}><button aria-label={name(c)} aria-current={at === c.n || undefined} data-state={state} onClick={() => { setAt(c.n); setSay(`예시라서 ${c.n}번 문제를 열지 않았어요.`); }}><b>{c.n}</b><small>{marked ? <Icon name={state === 'right' ? 'check' : 'close'} size={16} /> : c.pick ? `${c.pick}번` : '비움'}</small>{!marked && c.flag && <Icon name="flag" size={16} filled />}</button></li>;
    })}</ol> : <p className="wc-muted">없어요.</p>}</section>;
  };
  return (
    <div className="wc ai">
      <AiHead title="답안 표" sub={marked ? `16문제 가운데 ${CELLS.filter(test['맞음']).length}문제를 맞혔어요` : `안 푼 문제가 ${CELLS.filter(test['비움']).length}개 남았어요`} />
      <div className="ai-ways" role="group" aria-label="상태로 거르기">{Object.entries(test).map(([k, f]) => <button key={k} className="ai-chip" aria-pressed={only === k} onClick={() => setOnly(only === k ? '' : k)}>{k} {CELLS.filter(f).length}</button>)}</div>
      {part('재무 회계', 0, 8)}
      {part('원가 회계', 8, 16)}
      <button className="wc-btn is-outline" onClick={() => { setMarked(!marked); setOnly(''); setSay(''); }}>{marked ? '풀 때로 돌아가기' : '채점한 뒤 보기'}</button>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 성적표 ── */

const SCORES = [{ name: '재무 회계', now: 72, was: 64 }, { name: '원가 회계', now: 35, was: 41 }, { name: '세무', now: 79, was: 66 }];

/** 까닭과 다음 할 일을 함께 준다. 과목마다 과락 선을 막대 위에 긋는다. */
export function ScoreReport({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const pass = demo.is('pass');
  const scores = pass ? SCORES.map((s) => (s.now < 40 ? { ...s, now: 48 } : s)) : SCORES;
  const [past, setPast] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ pass: '붙음', ungraded: '채점하는 중', first: '첫 시험' }}>
      <div className="wc ai">
        {demo.is('ungraded') ? <><header className="st-result"><small>{EXAM} 모의고사 3회</small><h3>채점하고 있어요</h3><p>쓰는 문제가 있어 사람이 봐요. 12월 26일까지 알려 드려요.</p></header><dl className="ai-facts"><dt>답한 문제</dt><dd>40문제 가운데 38문제</dd><dt>걸린 시간</dt><dd>52분</dd></dl></> : <>
        <header className="st-result" data-state={pass ? 'pass' : 'fail'}><small>{EXAM} 모의고사 {demo.is('first') ? '1회 · 처음 본 시험' : '3회'}</small><h3>{pass ? '기준을 넘었어요' : '기준에 못 미쳤어요'}</h3><p>{pass ? '평균과 모든 과목이 기준을 넘었어요.' : '평균은 넘었지만 원가 회계가 40점보다 낮아요.'}</p></header>
        <dl className="st-inout"><div><dt>평균</dt><dd>{pass ? 66 : 62}점</dd><dd className="wc-muted">기준 60점</dd></div><div><dt>걸린 시간</dt><dd>52분</dd><dd className="wc-muted">60분 가운데</dd></div></dl>
        <section aria-labelledby={`${id}s`}><div className="ai-head"><h4 id={`${id}s`}>과목 점수</h4>{!demo.is('first') && <button className="wc-btn is-outline" aria-pressed={past} onClick={() => setPast(!past)}>2회와 견주기</button>}</div>
          <ul className="st-scores">{scores.map((s) => { const low = s.now < 40; const d = s.now - s.was; return (
            <li key={s.name} data-low={low || undefined}><div className="ai-head"><b>{s.name}</b><strong>{s.now}점</strong></div>
              <div className="st-line" aria-hidden="true"><i style={{ width: `${s.now}%` }} /><span style={{ left: '40%' }} /></div>
              <small>{low ? <b className="st-late">과락 40점보다 5점 낮음</b> : '과락 40점 넘음'}{past && !demo.is('first') && ` · 2회보다 ${Math.abs(d)}점 ${d > 0 ? '올랐어요' : '내렸어요'}`}</small></li>
          ); })}</ul></section>
        <section className="ai-box"><h4>다음에 할 일</h4><p>원가 회계의 “원가 나누기”에서 6문제 가운데 5문제를 틀렸어요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('예시라서 단원을 열지 않았어요.')}>원가 나누기 공부하기</button><button className="wc-btn is-outline" onClick={() => setSay('예시라서 오답 노트를 열지 않았어요.')}>틀린 문제 보기</button></div></section>
        {!thumb && <p className="wc-muted">모의고사 점수가 실제 합격을 뜻하지는 않아요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 오답 노트 ── */

type Miss = { id: number; part: string; q: string; a: string[]; mine: number; right: number; times: string; why: string; memo: string };
const MISSES: Miss[] = [
  { id: 1, part: '재무 회계', q: '물건을 주기 전에 먼저 받은 돈은 무엇으로 적나요?', a: ['수익', '자산', '부채'], mine: 0, right: 2, times: '2번 틀림 · 12월 21일', why: '헷갈렸다', memo: '아직 물건을 안 줬으니 갚을 것이 남았다' },
  { id: 2, part: '원가 회계', q: '만든 양과 상관없이 늘 같은 비용은 무엇인가요?', a: ['고정비', '변동비', '직접 재료비'], mine: 1, right: 0, times: '1번 틀림 · 12월 22일', why: '', memo: '' },
];
const REASON = ['몰랐다', '헷갈렸다', '잘못 읽었다', '계산 실수'];

/** 다시 풀 때는 답을 가린다. 한 번 맞혀도 바로 빼지 않는다. */
export function MistakeNote({ thumb = false }: P = {}) {
  const [list, setList] = useState(MISSES);
  const [gone, setGone] = useState<Miss | null>(null);
  const [again, setAgain] = useState<{ id: number; pick: number | null } | null>(null);
  const [say, setSay] = useState('');
  const id = useId();
  const put = (n: number, v: Partial<Miss>) => setList((l) => l.map((m) => (m.id === n ? { ...m, ...v } : m)));
  return (
    <div className="wc ai">
      <AiHead title="오답 노트" sub={`다시 볼 문제 ${list.length}개`} />
      {list.map((m) => {
        const now = again?.id === m.id ? again : null;
        return (
          <article key={m.id} className="ai-answer" aria-labelledby={`${id}${m.id}`}>
            <small>{m.part} · {m.times}</small>
            <h4 id={`${id}${m.id}`} className="st-name">{m.q}</h4>
            {now
              ? <><div className="ai-ways" role="group" aria-label="답 고르기">{m.a.map((a, i) => <button key={a} className="ai-chip" aria-pressed={now.pick === i} disabled={now.pick !== null} onClick={() => { setAgain({ id: m.id, pick: i }); setSay(i === m.right ? '맞았어요. 사흘 뒤 12월 26일에 한 번 더 낼게요.' : `아직이에요. 맞는 답은 “${m.a[m.right]}”예요. 내일 다시 낼게요.`); }}>{a}</button>)}</div><button className="wc-btn is-text" onClick={() => { setAgain(null); }}>{now.pick === null ? '그만 풀기' : '카드로 돌아가기'}</button></>
              : <>
                <dl className="st-answers"><div><dt><Icon name="close" size={18} />내가 고른 답</dt><dd>{m.a[m.mine]}</dd></div><div data-right=""><dt><Icon name="check" size={18} />맞는 답</dt><dd>{m.a[m.right]}</dd></div></dl>
                <fieldset className="sv-ways"><legend>왜 틀렸나요?</legend>{REASON.map((r) => <button key={r} type="button" className="ai-chip" aria-pressed={m.why === r} onClick={() => put(m.id, { why: m.why === r ? '' : r })}>{r}</button>)}</fieldset>
                <div className="ai-field"><label htmlFor={`${id}m${m.id}`}>내 메모</label><input id={`${id}m${m.id}`} className="wc-input" value={m.memo} placeholder="다음에 기억할 것 한 줄" onChange={(e) => put(m.id, { memo: e.target.value })} /></div>
                <div className="wc-row"><button className="wc-btn is-filled" aria-label={`다시 풀기: ${m.q}`} onClick={() => { setAgain({ id: m.id, pick: null }); setSay('답을 가렸어요.'); }}>다시 풀기</button><button className="wc-btn is-outline" aria-label={`이제 알아요: ${m.q}`} onClick={() => { setGone(m); setList(list.filter((x) => x.id !== m.id)); setSay(''); }}>이제 알아요</button></div>
              </>}
          </article>
        );
      })}
      {!list.length && <p className="ai-box">다시 볼 문제가 없어요. 새로 틀린 문제가 여기에 모여요.</p>}
      {gone && <div className="ai-undo"><span className="ai-grow" role="status">노트에서 뺐어요. 푼 기록은 남아 있어요.</span><button className="wc-btn is-text" onClick={() => { setList([...list, gone].sort((a, b) => a.id - b.id)); setGone(null); }}>되돌리기</button></div>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 복습 주기 ── */

const CARDS = [['감가상각', '오래 쓰는 물건의 값을 쓰는 햇수로 나눠 비용으로 적는 일'], ['손익분기점', '번 돈과 쓴 돈이 같아지는 판매량'], ['선수금', '물건을 주기 전에 먼저 받은 돈']];
const GRADES = [['몰랐어요', '10분 뒤'], ['어려웠어요', '내일'], ['알았어요', '12월 27일'], ['쉬웠어요', '1월 1일']];

/** 버튼마다 다음에 볼 날을 쓴다. 밀린 것은 며칠로 나눈다. */
export function ReviewSchedule({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [split, setSplit] = useState(false);
  const [say, setSay] = useState('');
  const card = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const days: [string, number][] = [['오늘', split ? 12 : 46], ['24일', 14], ['25일', 9], ['26일', 11], ['27일', 8], ['28일', 6]].map(([d, n], i) => [d as string, (n as number) + (split && i > 0 && i < 5 ? 9 - (i > 2 ? 1 : 0) : 0)]);
  const done = at >= CARDS.length;
  return (
    <States demo={demo} thumb={thumb} show={{
        empty: <Message icon="check_circle" heading="복습 일정" title="오늘 볼 것이 없어요" text="새로 배운 낱말은 내일부터 여기에 나와요." />,
      }}>
      <div className="wc ai">
        <AiHead title={done ? '오늘 몫을 다 했어요' : `오늘 볼 것 ${days[0][1] - at}개`} sub={done ? '다음 복습은 내일이에요. 이제 쉬어도 돼요.' : `약 ${Math.ceil((days[0][1] - at) / 4)}분`} />
        {!done && !split && <div className="ai-box sv-picked"><span className="ai-grow"><b>34개가 밀렸어요</b><small>나누면 오늘은 12개만 보고, 28일 전에 모두 볼 수 있어요.</small></span><button className="wc-btn is-outline" onClick={() => { setSplit(true); setSay('나흘로 나눴어요. 오늘은 12개예요.'); }}>나흘로 나누기</button></div>}
        {done
          ? <button className="wc-btn is-outline" onClick={() => { setAt(0); setOpen(false); }}>처음부터 보기</button>
          : <section className="ai-answer st-card" aria-labelledby={`${id}c`}><h4 ref={card} tabIndex={-1} id={`${id}c`} className="st-word">{CARDS[at][0]}</h4>
            {open
              ? <><p>{CARDS[at][1]}</p><div className="st-grades" role="group" aria-label="얼마나 떠올랐나요?">{GRADES.map(([g, when]) => <button key={g} aria-label={`${g}, ${when} 다시`} onClick={() => { setAt(at + 1); setOpen(false); setSay(`${CARDS[at][0]}, ${when} 다시 볼게요.`); setTimeout(() => card.current?.focus()); }}><b>{g}</b><small>{when}</small></button>)}</div></>
              : <button className="wc-btn is-filled" onClick={() => setOpen(true)}>뜻 보기</button>}</section>}
        <section aria-labelledby={`${id}f`}><h4 id={`${id}f`}>앞으로 볼 양</h4><ol className="st-days">{days.map(([d, n]) => <li key={d}><b>{n}<span className="wc-visually-hidden">개</span></b><i aria-hidden="true" style={{ height: `${Math.min(n, 46) * 2}px` }} /><span>{d}</span></li>)}</ol></section>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 공부 계획 ── */

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const DATES: Record<string, string> = { '2027-01-23': '1월 23일 토요일', '2027-02-20': '2월 20일 토요일' };
const TASKS = [{ id: 1, name: '재무 회계 3단원 읽기', len: '18쪽, 약 40분' }, { id: 2, name: '연습 문제 풀기', len: '10문제, 약 20분' }];

/** 밀리면 탓하지 않고 다시 나눈 양을 앞뒤로 보인 뒤 물어본다. */
export function StudyPlan({ thumb = false }: P = {}) {
  const [date, setDate] = useState('2027-01-23');
  const [rest, setRest] = useState([0]);
  const [late, setLate] = useState(true);
  /** 다시 나누기를 고른 뒤에만 새 몫을 쓴다. */
  const [split, setSplit] = useState(false);
  const [done, setDone] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const today = Date.UTC(2026, 11, 23);
  const total = (Date.parse(date) - today) / 86400000;
  const days = Array.from({ length: total }, (_, i) => new Date(today + i * 86400000).getUTCDay()).filter((d) => !rest.includes(d)).length;
  const per = Math.ceil(480 / days);
  const old = Math.ceil(444 / days);
  const now = split ? per : old;
  return (
    <div className="wc ai">
      <AiHead title={`시험까지 ${total}일`} sub={`${EXAM} · ${DATES[date]}`} />
      {late && <section className="ai-box" aria-label="밀린 공부"><b>이틀 몫 36쪽이 남았어요</b><p>다시 나누면 하루 {old}쪽이 <b>{per}쪽</b>이 돼요. 끝낸 것은 그대로예요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setLate(false); setSplit(true); setSay(`다시 짰어요. 이제 하루 ${per}쪽이에요.`); }}>다시 나누기</button><button className="wc-btn is-outline" onClick={() => { setLate(false); setSay('그대로 두었어요. 밀린 36쪽은 목록 끝에 있어요.'); }}>그대로 두기</button></div></section>}
      <section aria-labelledby={`${id}t`}><h4 id={`${id}t`}>오늘, 12월 23일 수요일</h4><ul className="ai-list">{TASKS.map((t) => <li key={t.id}><label className="st-task"><input type="checkbox" checked={done.includes(t.id)} onChange={(e) => { const next = e.target.checked ? [...done, t.id] : done.filter((d) => d !== t.id); setDone(next); setSay(next.length === TASKS.length ? '오늘 할 일을 다 했어요.' : ''); }} /><span><b>{t.name}</b><small>{t.len}</small></span></label></li>)}</ul></section>
      <div className="ai-field"><label htmlFor={`${id}d`}>시험 날짜</label><select id={`${id}d`} className="ws-select" value={date} onChange={(e) => setDate(e.target.value)}>{Object.entries(DATES).map(([v, n]) => <option key={v} value={v}>2027년 {n}</option>)}</select></div>
      <fieldset className="sv-ways st-week"><legend>쉬는 요일</legend>{WEEK.map((w, i) => <button key={w} type="button" className="ai-chip st-dow" aria-label={`${w}요일 쉬기`} aria-pressed={rest.includes(i)} onClick={() => setRest(rest.includes(i) ? rest.filter((r) => r !== i) : rest.length < 6 ? [...rest, i] : rest)}>{w}</button>)}</fieldset>
      <p className="st-total" role="status"><span>공부하는 날 {days}일 · {split ? '남은 480쪽' : '남은 444쪽, 밀린 36쪽은 따로'}</span><strong>하루 {now}쪽</strong><small>약 {Math.round(now * 2.2 / 5) * 5}분</small></p>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 시험 일정 ── */

const STAGES = [['접수', '12월 14일 월요일~12월 26일 토요일 오후 6시'], ['시험', '2027년 1월 23일 토요일 오전 10시'], ['합격 발표', '2027년 2월 12일 금요일 오전 9시']];

/** 지금 할 일을 맨 앞에 쓴다. 나오지 않은 날짜는 지어내지 않는다. */
export function ExamSchedule({ thumb = false }: P = {}) {
  const demo = useDemoState(() => { setApplied(false); setSay(''); });
  const [bell, setBell] = useState(false);
  const [applied, setApplied] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const now = demo.is('day') ? 1 : demo.is('waiting', 'announced') ? 2 : applied ? 1 : 0;
  const head = demo.is('before') ? '접수가 6일 뒤에 시작돼요' : demo.is('day') ? '오늘 오전 10시에 시험을 봐요' : demo.is('waiting') ? '발표를 기다려요' : demo.is('announced') ? '합격 발표가 났어요' : applied ? '시험이 31일 남았어요' : '접수가 3일 뒤에 끝나요';
  const link = demo.is('before') ? '보기' : demo.is('day') ? '시험장 확인하기' : demo.is('waiting') ? '발표 날짜 보기' : demo.is('announced') ? '결과 보기' : applied ? '확인하기' : '접수하기';
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ before: '접수 전', day: '시험 날', waiting: '발표 기다림', announced: '발표 남' }}>
      <div className="wc ai">
        <article className="ai-answer" aria-labelledby={`${id}t`}>
          <div className="ai-head"><div><small>{EXAM} · 2027년 1회</small><h3 id={`${id}t`}>{head}</h3></div><button className="wc-btn is-outline" aria-pressed={bell} aria-label={`${EXAM} 1회 알림`} onClick={() => { setBell(!bell); setSay(bell ? '알림을 껐어요.' : '마감 하루 전과 시험 사흘 전에 알려 드려요.'); }}><Icon name="notifications" size={18} filled={bell} />알림{bell && ' 켜짐'}</button></div>
          <ol className="ai-steps">{STAGES.map(([n, d], i) => <li key={n} data-state={i < now ? 'done' : i === now ? 'now' : undefined} aria-current={i === now ? 'step' : undefined}><i aria-hidden="true">{i < now ? <Icon name="check" size={16} /> : i + 1}</i><div><b>{n}</b><small>{i < now ? (i ? '시험을 봤어요' : '접수했다고 표시했어요') : d}</small></div></li>)}</ol>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('예시라서 공식 사이트를 열지 않았어요.')}>공식 사이트에서 {link}<Icon name="open_in_new" size={18} /></button>{demo.is('normal') && <button className="wc-btn is-outline" aria-pressed={applied} onClick={() => setApplied(!applied)}>{applied ? '접수 표시 지우기' : '이미 접수했어요'}</button>}</div>
        </article>
        <article className="ai-answer" aria-labelledby={`${id}n`}><h4 id={`${id}n`} className="st-name">2027년 2회</h4><p className="wc-muted">날짜가 아직 안 나왔어요. 나오면 알려 드릴게요.</p></article>
        <p className="wc-muted">12월 20일에 공식 안내를 보고 적었어요. 바뀔 수 있으니 접수하기 전에 다시 확인해 주세요.</p>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 단계별 풀이 ── */

const WORK = [
  { do: '쓰는 동안 줄어들 값을 구해요', calc: '120만 원 − 20만 원 = 100만 원', why: '20만 원은 다 쓴 뒤에도 남는 값이라 빼요.' },
  { do: '쓰는 햇수로 나눠요', calc: '100만 원 ÷ 5년 = 1년에 20만 원', why: '정액법은 해마다 같은 금액을 적어요.' },
  { do: '올해 쓴 달만 세요', calc: '20만 원 × 6개월 ÷ 12개월 = 10만 원', why: '7월 1일에 샀으니 올해는 여섯 달만 썼어요.' },
];

/** 막힌 곳까지만 연다. 단계마다 왜 그렇게 하는지 쓴다. */
export function WorkedSolution({ thumb = false }: P = {}) {
  const [hint, setHint] = useState(false);
  const [n, setN] = useState(thumb ? 1 : 0);
  const [got, setGot] = useState('');
  const steps = useRef<HTMLOListElement>(null);
  const show = (to: number) => { const from = n; setN(to); setTimeout(() => (steps.current?.children[from] as HTMLElement | undefined)?.focus()); };
  return (
    <div className="wc ai">
      <section className="ai-box"><h3>올해 감가상각비는 얼마인가요?</h3><p>7월 1일에 기계를 120만 원에 샀어요. 5년 동안 쓰고, 다 쓴 뒤 남는 값은 20만 원이에요. 정액법으로 적어요. 회계 기간은 1월 1일부터 12월 31일까지예요.</p></section>
      {hint && <p className="ai-warn st-hint" role="status"><Icon name="lightbulb" size={18} />산 달부터 세어 보세요. 1년을 다 쓰지 않았어요.</p>}
      <ol ref={steps} className="ai-steps st-solve">{WORK.slice(0, n).map((w, i) => <li key={w.do} tabIndex={-1} data-state={i === n - 1 ? 'now' : 'done'}><i aria-hidden="true">{i + 1}</i><div><b>{w.do}</b><p className="st-calc">{w.calc}</p><small>{w.why}</small></div></li>)}</ol>
      {n === 3 && <p className="st-who st-final"><Icon name="check" size={20} />답은 10만 원이에요</p>}
      {n < 3
        ? <div className="wc-row">{!hint && n === 0 && <button className="wc-btn is-outline" onClick={() => setHint(true)}>힌트 보기</button>}<button className="wc-btn is-filled" onClick={() => show(n + 1)}>3단계 가운데 {n + 1}단계 보기</button><button className="wc-btn is-text" onClick={() => show(3)}>모두 보기</button></div>
        : <fieldset className="sv-ways"><legend>이해됐나요?</legend>{['이해했어요', '아직 어려워요'].map((g) => <button key={g} type="button" className="ai-chip" aria-pressed={got === g} onClick={() => setGot(g)}>{g}</button>)}<button type="button" className="wc-btn is-text" onClick={() => { setN(0); setHint(false); setGot(''); }}>가리고 다시 풀기</button></fieldset>}
      <Say thumb={thumb}>{got === '이해했어요' ? '풀이를 본 것으로 적었어요. 스스로 맞힌 기록과는 따로예요.' : got ? '비슷한 쉬운 문제를 먼저 내 드릴게요.' : ''}</Say>
    </div>
  );
}

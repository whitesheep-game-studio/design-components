import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Meter, Sel, UpDown, pct, shift } from './club';
import { first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Line, Off, Undo, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.29.0 설문·양식 8종.
 * 물음과 답은 지어낸 예시다. 답하는 사람의 시간을 아끼고, 처음부터 골라 두지 않고, 색으로 답을 이끌지 않는다.
 */

/* ── 양식 만들기 ── */

type Q = { id: string; t: string; kind: string; must: boolean; why: string };
const KINDS = ['하나 고르기', '여러 개 고르기', '짧은 글', '긴 글', '날짜'];
const QS: Q[] = [{ id: 'a', t: '어떤 수업을 듣고 싶나요?', kind: '하나 고르기', must: true, why: '반을 나누려고' }, { id: 'b', t: '언제 올 수 있나요?', kind: '여러 개 고르기', must: true, why: '때를 정하려고' }, { id: 'c', t: '바라는 것이 있나요?', kind: '긴 글', must: false, why: '' }];

/** 위·아래 버튼으로 옮긴다. 왜 묻는지 적는 칸이 있다. 새 물음은 답하지 않아도 되는 것으로 시작한다. */
export function FormBuilder({ thumb = false, max = 5 }: P & { /** 이보다 오래 걸리면 알린다(분) */ max?: number } = {}) {
  const [list, setList] = useState(QS);
  const [open, setOpen] = useState('');
  const [gone, setGone] = useState<{ q: Q; i: number } | null>(null);
  const [ask, setAsk] = useState<Q | null>(null);
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'blank' ? [] : s === 'long' ? [...QS, ...['이름', '사는 곳', '배운 적이 있나요?', '어떻게 알았나요?', '하고 싶은 말'].map((t, i) => ({ id: `x${i}`, t, kind: '긴 글', must: true, why: '' }))] : QS); setOpen(''); setGone(null); setAsk(null); setBad(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null), rows = useRef<HTMLOListElement>(null);
  const send = useSend(demo, title);
  const live = demo.is('live'), time = Math.max(1, Math.round(list.reduce((s, q) => s + (q.kind === '긴 글' ? 1 : 0.5), 0))), set = (id: string, v: Partial<Q>) => { setList(list.map((q) => (q.id === id ? { ...q, ...v } : q))); setBad(false); };
  const move = (i: number, to: number) => { setList(shift(list, i, to)); setSay(`${to + 1}번째로 옮겼어요.`); setTimeout(() => rows.current?.children[to]?.querySelector<HTMLElement>('[data-open]')?.focus()); };
  const drop = (q: Q) => { setGone({ q, i: list.indexOf(q) }); setList(list.filter((x) => x.id !== q.id)); setOpen(''); setAsk(null); setSay(''); see(undo); };
  const go = () => { const q = list.find((x) => !x.t.trim()); if (q) { setOpen(q.id); setBad(true); see(box); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '물음 없음', long: '너무 김', live: '답이 온 뒤' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새봄 수업 신청" title={send.done ? '양식을 열었어요' : list.length ? `물음 ${list.length}개, 답하는 데 ${time}분쯤` : '첫 물음을 넣어 주세요'} sub={send.done ? '이제 주소를 받은 사람은 누구나 답할 수 있어요' : live ? '벌써 12명이 답했어요' : '아직 나만 볼 수 있어요'} />
        <Off demo={demo} text="고친 것은 기기에 남아요. 이어지면 열 수 있어요." />
        {time > max && !send.done && <Notice kind="info" title={`${max}분이 넘어요`} text="길면 끝까지 답하는 사람이 줄어요. 왜 묻는지 비어 있는 물음부터 빼 봐요." />}
        <ol className="ai-list cb-list" ref={rows}>{list.slice(0, thumb ? 3 : undefined).map((q, i) => <li key={q.id} className="lv-wrap"><span className="ai-grow"><b>{i + 1}. {q.t || '물음이 비었어요'}</b><small>{q.kind} · {q.must ? '꼭 답하기' : '안 해도 됨'}{q.why ? ` · ${q.why}` : ' · 왜 묻는지 비었음'}</small></span>
          {!thumb && !send.done && <span className="cb-acts"><UpDown what={`${i + 1}번 물음`} i={i} n={list.length} onMove={(to) => move(i, to)} /><button className="wc-btn is-text" data-open="" aria-expanded={open === q.id} aria-label={`${i + 1}번 물음 고치기`} onClick={() => { setOpen(open === q.id ? '' : q.id); setBad(false); }}>고치기</button></span>}
          {open === q.id && !send.done && <div className="ai-box fa-form of-wide"><Field label="물음" at={box} value={q.t} onChange={(v) => set(q.id, { t: v })} err={bad && !q.t.trim() && '물음을 써 주세요'} /><Sel label="답하는 길" value={q.kind} all={KINDS} onChange={(v) => set(q.id, { kind: v })} /><Field label="왜 묻나요? (나만 봐요)" value={q.why} onChange={(v) => set(q.id, { why: v })} hint="답으로 무엇을 할지 못 적겠으면 빼도 돼요" /><Check sw on={q.must} onFlip={() => set(q.id, { must: !q.must })} title="꼭 답하기" /><button className="wc-btn is-text tw-start" aria-label={`${i + 1}번 물음 지우기`} onClick={() => (live ? setAsk(q) : drop(q))}>지우기</button></div>}</li>)}</ol>
        {!thumb && !send.done && <>{gone && <Undo at={undo} text={`“${gone.q.t || '빈 물음'}”을 지웠어요`} onBack={() => { const l = [...list]; l.splice(gone.i, 0, gone.q); setList(l); setGone(null); see(title); }} />}
          <button className="wc-btn is-outline tw-start" onClick={() => { const id = `n${Date.now()}`; setList([...list, { id, t: '', kind: KINDS[2], must: false, why: '' }]); setOpen(id); setGone(null); see(box); }}><Icon name="add" size={18} />물음 더하기</button>
          {send.failed && <Notice title="열지 못했어요" text="만든 것은 그대로 있어요." />}<Go send={send} demo={demo} label="양식 열기" busy="여는 중" again="다시 열기" off={!list.length} onGo={go} /></>}
        {ask && <Ask title="이 물음을 지울까요?" danger no="그대로 두기" yes="지우기" onNo={() => { setAsk(null); see(title); }} onYes={() => drop(ask)}><p>12명이 벌써 답했어요. 답은 결과에 남고, 앞으로 답하는 사람에게만 안 보여요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '여는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 답에 따라 갈라지기 ── */

const STEP: [string, string][] = [['2', '2번 무엇을 배웠나요?'], ['3', '3번 바라는 때는?'], ['4', '4번 연락할 길은?'], ['end', '끝내기']];
const NEXT: Record<string, string> = { 2: '3', 3: '4', 4: 'end' };

/** 답마다 갈 곳을 글로 고른다. 아무도 못 가는 물음을 저장 전에 찾는다. 따라가 보기로 실제 차례를 본다. */
export function QuestionBranch({ thumb = false }: P = {}) {
  const [yes, setYes] = useState('2');
  const [no, setNo] = useState('3');
  const [walk, setWalk] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setYes(s === 'lost' ? '3' : '2'); setNo(s === 'lost' ? '4' : '3'); setWalk([]); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), sel = useRef<HTMLSelectElement>(null), way = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const trail = (from: string) => { const l: string[] = []; for (let k = from; k !== 'end'; k = NEXT[k]) l.push(k); return l; };
  const met = new Set([...trail(yes), ...trail(no)]), lost = STEP.filter(([k]) => k !== 'end' && !met.has(k)), name = (k: string) => STEP.find((s) => s[0] === k)![1];
  const go = () => { if (lost.length) { setBad(true); sel.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ lost: '못 가는 물음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새봄 수업 신청, 1번 물음" title={send.done ? '저장했어요' : '배운 적이 있나요?'} sub={lost.length ? `${lost.map((s) => s[0]).join(', ')}번은 아무도 못 봐요` : `답에 따라 ${trail(yes).length + 1}개나 ${trail(no).length + 1}개를 물어요`} />
        <Off demo={demo} text="고친 것은 기기에 남아요. 이어지면 저장할 수 있어요." />
        {thumb ? <ul className="dk-dots"><li>예이면 {name(yes)}</li><li>아니요이면 {name(no)}</li></ul> : <><Sel label="“예”라고 답하면" at={sel} value={yes} all={STEP} onChange={(v) => { setYes(v); setBad(false); setWalk([]); }} err={bad && `${name(lost[0]?.[0] ?? 'end')} 물음으로 가는 답이 없어요. 갈 곳을 바꾸거나 그 물음을 지워 주세요`} /><Sel label="“아니요”라고 답하면" value={no} all={STEP} onChange={(v) => { setNo(v); setBad(false); setWalk([]); }} hint="앞에 나온 물음으로는 돌아가지 못해요" /></>}
        {lost.length > 0 && <Line icon="warning" warn>{lost.map(([, t]) => t).join(', ')} 물음으로 가는 길이 없어요</Line>}
        {!thumb && <div className="ai-box"><h4 ref={way} tabIndex={-1}>따라가 보기</h4><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setWalk(['1번 “예”', ...trail(yes).map(name), '끝'])}>“예”로 가 보기</button><button className="wc-btn is-outline" onClick={() => setWalk(['1번 “아니요”', ...trail(no).map(name), '끝'])}>“아니요”로 가 보기</button></div>{walk.length > 0 && <ol className="cb-walk">{walk.map((w) => <li key={w}>{w}</li>)}</ol>}</div>}
        {!thumb && !send.done && <>{send.failed && <Notice title="저장하지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="저장하기" busy="저장하는 중" again="다시 저장하기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : walk.length ? `${walk.length - 2}개를 더 물어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 표로 묻기 ── */

const ROWS = ['신청하기', '선생님', '교실', '알림 문자'];
const COLS = ['아주 나빴어요', '나빴어요', '보통', '좋았어요', '아주 좋았어요'];

/** 줄마다 이름이 있는 라디오 묶음이다. 좁으면 표 대신 줄마다 묶는다. 안 써 본 것은 따로 둔다. */
export function MatrixQuestion({ thumb = false }: P = {}) {
  const [ans, setAns] = useState<Record<string, string>>({});
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setAns(s === 'some' ? { 신청하기: COLS[3], 선생님: COLS[4] } : s === 'failed' ? Object.fromEntries(ROWS.map((r) => [r, COLS[3]])) : {}); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const left = ROWS.filter((r) => !ans[r]);
  const go = () => { if (left.length) { setBad(true); area.current?.querySelector<HTMLElement>(`[data-row="${left[0]}"] input`)?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '몇 개만 답함' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="겨울 수업 이야기, 2번째 물음" title={send.done ? '고마워요. 답을 받았어요' : '수업은 어땠나요?'} sub={send.done ? '1월에 바뀐 점을 알려 드릴게요' : left.length ? `${ROWS.length}가지 가운데 ${ROWS.length - left.length}가지 답함` : '모두 답했어요'} />
        <Off demo={demo} text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {!send.done && <div className="cb-grid" ref={area}><div className="cb-cols" aria-hidden="true"><span />{[...COLS, '안 써 봤어요'].map((c) => <span key={c}>{c}</span>)}</div>{ROWS.slice(0, thumb ? 3 : undefined).map((r) => <fieldset key={r} data-row={r} data-bad={bad && !ans[r] ? '' : undefined} aria-describedby={bad && !ans[r] ? `mq-${r}` : undefined}><legend>{r}</legend>{[...COLS, '안 써 봤어요'].map((c) => <label key={c}><input type="radio" name={`mq-${r}${thumb ? 't' : ''}`} checked={ans[r] === c} onChange={() => { setAns({ ...ans, [r]: c }); }} /><span>{c}</span></label>)}{bad && !ans[r] && <small id={`mq-${r}`} className="cr-warn">하나를 골라 주세요. 안 써 봤으면 그렇게 골라도 돼요</small>}</fieldset>)}</div>}
        {!thumb && !send.done && <>{send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 순서로 답하기 ── */

const WISH = ['주말 수업', '늦은 저녁 수업', '집에서 듣기', '작은 반', '주차할 곳', '아이 돌봄'];

/** 바라는 것만 셋까지 고른다. 누른 차례대로 붙고 버튼으로 옮긴다. 안 고른 것은 싫다는 뜻이 아니다. */
export function RankQuestion({ thumb = false, max = 3 }: P & { max?: number } = {}) {
  const [on, setOn] = useState<string[]>(thumb ? WISH.slice(0, 2) : []);
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOn(s === 'full' ? [WISH[2], WISH[0], WISH[3]] : s === 'failed' ? [WISH[0]] : []); setBad(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), rows = useRef<HTMLOListElement>(null), rest = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const full = on.length >= max, left = WISH.filter((w) => !on.includes(w));
  const add = (w: string) => { setOn([...on, w]); setBad(false); setSay(`${josa(w, '을/를')} ${on.length + 1}번째로 골랐어요.`); setTimeout(() => (rest.current?.querySelector<HTMLElement>('button') ?? title.current)?.focus()); };
  const move = (i: number, to: number) => { setOn(shift(on, i, to)); setSay(`${josa(on[i], '을/를')} ${to + 1}번째로 옮겼어요.`); setTimeout(() => rows.current?.children[to]?.querySelectorAll<HTMLElement>('button')[to < i ? 0 : 1]?.focus()); };
  const go = () => { if (!on.length) { setBad(true); rest.current?.querySelector<HTMLElement>('button')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ full: '셋 다 고름' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새봄 수업, 마지막 물음" title={send.done ? '고마워요. 답을 받았어요' : `더 바라는 것부터 ${max}가지까지`} sub={send.done ? `가장 바라는 것: ${on[0]}` : '하나만 골라도 돼요. 안 고른 것이 싫다는 뜻은 아니에요'} />
        <Off demo={demo} text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {on.length > 0 && <ol className="ai-list cb-list" ref={rows} aria-label="고른 차례">{on.map((w, i) => <li key={w}><span className="cb-no" aria-hidden="true">{i + 1}</span><span className="ai-grow"><b>{w}</b></span>{!thumb && !send.done && <span className="cb-acts"><UpDown what={w} i={i} n={on.length} onMove={(to) => move(i, to)} /><button className="wc-icon-btn" aria-label={`${w}, 빼기`} onClick={() => { setOn(on.filter((x) => x !== w)); setSay(`${josa(w, '을/를')} 뺐어요.`); see(title); }}><Icon name="close" size={20} /></button></span>}</li>)}</ol>}
        {!thumb && !send.done && <>{full ? <Line icon="info">{max}가지를 다 골랐어요. 바꾸려면 하나를 빼 주세요</Line> : <Chips legend="여기서 골라 주세요" area={rest} all={left} on={[]} onPick={add} err={bad && '하나는 골라 주세요'} />}
          {send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 숫자로 묻기 ── */

/** 양 끝의 뜻을 글로 쓴다. 수에 따라 색을 달리하지 않는다. 낮은 수를 골라도 다시 묻지 않는다. */
export function ScaleQuestion({ thumb = false, low = '전혀 아니에요', high = '꼭 할 거예요' }: P & { low?: string; high?: string } = {}) {
  const [n, setN] = useState<number | null>(null);
  const [why, setWhy] = useState('');
  const [skip, setSkip] = useState(false);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setN(s === 'failed' ? 8 : s === 'low' ? 2 : null); setWhy(''); setSkip(false); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const done = send.done || skip, go = () => { if (n === null) { setBad(true); first(area); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ low: '낮은 수' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={skip ? '알겠어요. 답하지 않아도 돼요' : done ? '고마워요. 답을 받았어요' : '이 가게를 친구에게 알려 줄 건가요?'} sub={skip ? '이 물음은 석 달 동안 다시 묻지 않아요' : done ? `${n}을 골랐어요${why ? '. 써 준 까닭은 가게 주인이 읽어요' : ''}` : '10초면 돼요. 이름은 함께 가지 않아요'} />
        <Off demo={demo} text="고른 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {!done && <fieldset ref={area} className="fa-set" aria-describedby={bad ? 'sq-err' : undefined}><legend className="wc-visually-hidden">0부터 10까지</legend><p className="cb-ends"><span>0 {low}</span><span>10 {high}</span></p><div className="cb-scale">{Array.from({ length: 11 }, (_, i) => <label key={i} data-on={n === i ? '' : undefined}><input type="radio" className="wc-visually-hidden" name={thumb ? 'sqt' : 'sq'} checked={n === i} onChange={() => { setN(i); setBad(false); }} aria-label={i === 0 ? `0, ${low}` : i === 10 ? `10, ${high}` : String(i)} />{i}</label>)}</div>{bad && <small id="sq-err" className="cr-warn">하나를 고르거나 답하지 않기를 눌러 주세요</small>}</fieldset>}
        {!thumb && !done && <>{n !== null && <Field label="왜 그런지 (안 써도 돼요)" rows={2} value={why} onChange={setWhy} />}{send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setSkip(true); see(title); }}>답하지 않기</button></div></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 쓰던 답 이어 쓰기 ── */

/** 이어 쓰기가 먼저다. 어디에 있고 언제 지워지는지 쓴다. 바뀐 물음만 다시 답한다. 함께 쓰는 기기에는 남기지 않는다. */
export function FormResume({ thumb = false, all = 12, had = 7 }: P & { all?: number; had?: number } = {}) {
  const [step, setStep] = useState<'ask' | 'go' | 'new'>('ask');
  const [keep, setKeep] = useState(true);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState(() => { setStep('ask'); setKeep(true); setText(''); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const old = demo.is('gone'), change = demo.is('change'), done = change ? had - 1 : had, at = change ? 3 : had + 1;
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '곧 지워짐', change: '양식이 바뀜', gone: '지워짐' }} show={{ loading: <Loading what="쓰던 답" title="장학금 신청" shape="text" />, offline: null, error: <LoadError what="쓰던 답을" heading="장학금 신청" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="장학금 신청" title={old ? '쓰던 답이 지워졌어요' : step === 'go' ? `${at}번째 물음: ${change ? '한 해에 버는 돈은 얼마인가요?' : '지금 다니는 학교는 어디인가요?'}` : step === 'new' ? '처음부터 시작해요' : '쓰던 답이 있어요'} sub={old ? '30일이 지나 12월 26일에 지웠어요. 미안하지만 다시 써야 해요' : step === 'go' ? `남은 물음 ${all - done}개, 6분쯤` : step === 'new' ? `물음 ${all}개, 15분쯤. 재학 증명서가 있어야 해요` : `12월 24일 오후 8시까지 ${all}개 가운데 ${had}개를 답했어요`} />
        <Off demo={demo} text="쓰던 답은 이 기기에 있어요. 이어서 쓸 수 있고, 이어지면 보낼 수 있어요." />
        {!old && step === 'ask' && <><Meter name="답한 물음" text={`${all}개 가운데 ${done}개`} parts={[done]} all={all} />{change && <Notice kind="info" title="그사이 3번째 물음이 바뀌었어요" text="그것만 다시 답하면 돼요. 나머지 6개는 그대로 있어요." />}
          {demo.is('soon') ? <Line icon="schedule" warn>내일 12월 29일 밤에 지워져요. 오늘 이어 쓰면 30일 더 남아요</Line> : <Line icon="schedule">이 기기에만 있고 1월 23일에 지워져요</Line>}
          {!thumb && <><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setStep('go'); see(title); }}>이어 쓰기</button><button className="wc-btn is-text" onClick={() => { setStep('new'); see(undo); }}>처음부터 쓰기</button></div><Check on={!keep} onFlip={() => { setKeep(!keep); setSay(keep ? '나가면 이 기기에서 바로 지워요.' : '30일 동안 이 기기에 남겨요.'); }} title="여럿이 함께 쓰는 기기예요" note="나갈 때 쓰던 답을 지워요" /></>}</>}
        {!thumb && step === 'new' && <><Undo at={undo} text="쓰던 답을 버렸어요" onBack={() => { setStep('ask'); see(title); }} /><button className="wc-btn is-filled tw-start" onClick={() => setSay('첫 물음을 열었어요. (예시)')}>첫 물음 열기</button></>}
        {!thumb && old && <button className="wc-btn is-filled tw-start" onClick={() => setSay('첫 물음을 열었어요. (예시)')}>처음부터 쓰기</button>}
        {!thumb && step === 'go' && <Field label="답" value={text} onChange={setText} hint={keep ? '쓰는 대로 이 기기에 남아요' : '나가면 지워져요'} />}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 보내기 전 답 보기 ── */

const PARTS: { t: string; rows: [string, string, boolean][] }[] = [{ t: '나', rows: [['이름', '노을', true], ['연락할 길', '문자', true]] }, { t: '수업', rows: [['듣고 싶은 수업', '도자기', true], ['올 수 있는 때', '토요일 오전', true], ['바라는 것', '', false]] }];

/** 물음을 짧은 이름으로 바꿔 답과 나란히 둔다. 고치면 이 화면의 그 줄로 돌아온다. */
export function CheckAnswers({ thumb = false }: P = {}) {
  const [val, setVal] = useState<Record<string, string>>({});
  const [edit, setEdit] = useState('');
  const [text, setText] = useState('');
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setVal(s === 'miss' ? { '올 수 있는 때': '' } : {}); setEdit(''); setBad(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), list = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const get = (k: string, v: string) => val[k] ?? v, all = PARTS.flatMap((p) => p.rows), hole = all.find(([k, v, must]) => must && !get(k, v)), back = (k: string) => setTimeout(() => list.current?.querySelector<HTMLElement>(`[data-k="${k}"]`)?.focus());
  const start = (k: string, v: string) => { setEdit(k); setText(get(k, v)); setBad(false); see(box); };
  const keep = (k: string, must: boolean) => { if (must && !text.trim()) { setBad(true); box.current?.focus(); return; } setVal({ ...val, [k]: text.trim() }); setEdit(''); setSay(`${josa(k, '을/를')} 고쳤어요.`); back(k); };
  const go = () => { if (hole) { start(hole[0], ''); setBad(true); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ miss: '꼭 할 답이 빔' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새봄 수업 신청" title={send.done ? '신청을 받았어요' : hole ? '답 하나가 비어 있어요' : '보내기 전에 봐 주세요'} sub={send.done ? '받은 번호 0412. 1월 4일까지 문자로 알려 드려요' : '보낸 뒤에도 1월 3일까지 고칠 수 있어요'} />
        <Off demo={demo} text="답은 기기에 남아요. 이어지면 보낼 수 있어요." />
        <div ref={list} className="cb-parts">{PARTS.slice(0, thumb ? 1 : undefined).map((p) => <section key={p.t}><h4>{p.t}</h4><ul className="ai-list">{p.rows.map(([k, v, must]) => <li key={k} className="lv-wrap">{edit === k ? <div className="ai-box fa-form of-wide"><Field label={k} at={box} value={text} onChange={(x) => { setText(x); setBad(false); }} err={bad && '꼭 답해야 보낼 수 있어요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => keep(k, must)}>고치고 돌아가기</button><button className="wc-btn is-text" onClick={() => { setEdit(''); back(k); }}>그만두기</button></div></div>
          : <><span className="ai-grow"><small>{k}</small><b>{get(k, v) || (must ? '아직 답하지 않음' : '답하지 않음')}</b></span>{must && !get(k, v) && <Mark state="warn" icon="error">꼭 답하기</Mark>}{!thumb && !send.done && <button className="wc-btn is-text" data-k={k} aria-label={`${k} 고치기`} onClick={() => start(k, v)}>고치기</button>}</>}</li>)}</ul></section>)}</div>
        {!thumb && !send.done && <>{send.failed && <Notice title="보내지 못했어요" text="답은 그대로 있어요. 아직 신청되지 않았어요." />}<Go send={send} demo={demo} label="신청 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 답 모아 보기 ── */

const EASY = ['쉬웠어요', '보통이었어요', '어려웠어요'];
const PART: Record<string, number[]> = { 모두: [18, 8, 4], '처음 온 분': [6, 5, 3], '다시 온 분': [12, 3, 1], '예순 넘은 분': [1, 1, 1] };

/** 퍼센트 곁에 사람 수를 쓴다. 적으면 어림이라고 쓴다. 다섯 명보다 적은 묶음은 보이지 않는다. */
export function SurveyResults({ thumb = false, asked = 80, least = 5 }: P & { asked?: number; /** 이보다 적은 묶음은 가린다 */ least?: number } = {}) {
  const [who, setWho] = useState('모두');
  const [table, setTable] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setWho(s === 'hide' ? '예순 넘은 분' : '모두'); setTable(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const few = demo.is('few'), nums = few ? [4, 2, 1] : PART[who], sum = nums.reduce((a, b) => a + b, 0), hide = sum < least, skip = who === '모두' && !few ? 2 : 0, got = few ? 7 : 32;
  return (
    <States demo={demo} thumb={thumb} more={{ few: '답이 적음', hide: '묶음이 작음' }} show={{ loading: <Loading what="답" title="신청하기 쉬웠나요?" />, empty: <Message heading="신청하기 쉬웠나요?" icon="inbox" title="아직 온 답이 없어요" text={`${asked}명에게 부탁했어요. 1월 4일에 한 번 더 알려요.`} />, offline: null, error: <LoadError what="답을" heading="신청하기 쉬웠나요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`${asked}명에게 부탁해 ${got}명이 답했어요 (${pct(got, asked)}%)`} title="신청하기 쉬웠나요?" sub={skip ? `이 물음에는 ${got - skip}명이 답하고 ${skip}명은 넘어갔어요` : `이 묶음은 ${hide ? `${least}명보다 적어요` : `${sum}명이에요`}`} />
        <Off demo={demo} text="아까 받은 답이에요." />
        {!thumb && !few && <Chips legend="누구의 답" all={Object.keys(PART)} on={[who]} onPick={(v) => { setWho(v); setSay(`${v}의 답을 보여요.`); }} />}
        {few && <Line icon="info" warn>답이 적어서 어림이에요. 한 명만 더해도 크게 바뀌어요</Line>}
        {hide ? <Notice kind="info" title={`${least}명보다 적어서 보이지 않아요`} text="이름 없이 받은 설문이라 누구인지 알 수 있으면 안 돼요. 다른 묶음과 합쳐 봐 주세요." />
          : table ? <table className="of-table"><thead><tr><th scope="col">답</th><th scope="col">사람</th><th scope="col">퍼센트</th></tr></thead><tbody>{EASY.map((e, i) => <tr key={e}><th scope="row">{e}</th><td>{nums[i]}명</td><td>{pct(nums[i], sum)}%</td></tr>)}</tbody></table>
          : EASY.map((e, i) => <Meter key={e} name={e} text={`${nums[i]}명, ${pct(nums[i], sum)}%`} parts={[nums[i]]} all={sum} />)}
        {!thumb && <><div className="wc-row">{!hide && <button className="wc-btn is-outline" aria-pressed={table} onClick={() => setTable(!table)}>{table ? '막대로 보기' : '표로 보기'}</button>}<button className="wc-btn is-text" onClick={() => setSay('답을 내려받았어요. 이름과 전화번호는 뺐어요. (예시)')}><Icon name="download" size={18} />내려받기</button></div>
          {!hide && !few && who === '모두' && <section><h4>글로 쓴 답 3개</h4><ul className="dk-dots"><li>“토요일에도 전화를 받으면 좋겠어요”</li><li>“버튼이 작아서 두 번 눌렀어요”</li><li>“<span className="wc-muted">[이름 가림]</span> 님이 잘 알려 줬어요”</li></ul></section>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

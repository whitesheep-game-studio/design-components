import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { useOverlay } from '../a11y';
import { josa } from './josa';
import { Notice, States, useDemoState } from './States';
import './common.css';
import './ai.css';

/*
 * WSDS 1.6.0 AI 기능 16종 가운데 묻고 답하고 만드는 8종.
 * 답과 자료는 모두 미리 써 둔 예시다. 실제 모델을 부르지 않는다.
 */
type P = { thumb?: boolean };

/** 제목 줄. 오른쪽에 할 일을 둔다. */
export function AiHead({ title, sub, children }: { title: string; sub?: ReactNode; children?: ReactNode }) {
  return <header className="ai-head"><div><h3>{title}</h3>{sub && <p className="wc-muted">{sub}</p>}</div>{children}</header>;
}

/** 켜진 동안 ms마다 부른다. 화면을 떠나면 멈춘다. */
export function useTick(on: boolean, ms: number, fn: () => void) {
  const last = useRef(fn);
  useEffect(() => { last.current = fn; });
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => last.current(), ms);
    return () => clearInterval(t);
  }, [on, ms]);
}

/* ── 프롬프트 입력창 ── */

const ASK = ['이 글을 세 줄로 줄여 줘', '초등학생도 알게 풀어 줘', '빠진 내용을 찾아 줘'];
const MAX = 200;

/** 보내기와 멈추기가 같은 자리에 있다. 한글을 조합하는 동안의 엔터는 보내지 않는다. */
export function PromptInput({ thumb = false }: P = {}) {
  const [text, setText] = useState('');
  const [files, setFiles] = useState(['회의록.pdf']);
  const [left, setLeft] = useState(0);
  const [sent, setSent] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const over = text.length - MAX;
  const busy = left > 0;
  useTick(busy, 500, () => { setLeft(left - 1); if (left === 1) setSay('답이 끝났어요.'); });
  useEffect(() => { const b = box.current; if (b) { b.style.height = 'auto'; b.style.height = `${Math.min(b.scrollHeight, 168)}px`; } }, [text]);
  const send = () => {
    if (busy) { setLeft(0); setSay('멈췄어요. 나온 데까지 남겨 두었어요.'); return; }
    if (!text.trim() || over > 0) return;
    setSent(text.trim());
    setText('');
    setFiles([]);
    setLeft(8);
    setSay('답을 만들고 있어요.');
  };
  return (
    <div className="wc ai">
      <AiHead title="무엇을 도와드릴까요?" sub="문서를 줄이고, 풀어 쓰고, 빠진 곳을 찾아요." />
      {sent && <p className="ai-mine"><span className="wc-visually-hidden">내 요청: </span>{sent}</p>}
      {!text && !busy && <ul className="ai-asks" aria-label="예시 요청">{ASK.map((a) => <li key={a}><button className="ai-chip" onClick={() => { setText(a); box.current?.focus(); }}>{a}</button></li>)}</ul>}
      <form className="ai-prompt" onSubmit={(e) => { e.preventDefault(); send(); }}>
        {files.length > 0 && <ul className="ai-files" aria-label="붙인 자료">{files.map((f) => <li key={f} className="ai-pill"><Icon name="description" size={18} />{f}<button type="button" className="wc-icon-btn" aria-label={`${f} 빼기`} onClick={() => { setFiles(files.filter((x) => x !== f)); box.current?.focus(); }}><Icon name="close" size={18} /></button></li>)}</ul>}
        <label className="wc-visually-hidden" htmlFor={id}>AI에게 요청</label>
        <textarea ref={box} id={id} rows={1} value={text} placeholder="요청을 써 주세요" aria-invalid={over > 0 || undefined} aria-describedby={`${id}n`}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && !busy) { e.preventDefault(); send(); } }} />
        <div className="ai-prompt-foot">
          <button type="button" className="wc-icon-btn" aria-label="자료 넣기" disabled={files.length > 1} onClick={() => setFiles([...files, files.includes('회의록.pdf') ? '예산표.xlsx' : '회의록.pdf'])}><Icon name="attach_file" size={20} /></button>
          <span className="wc-muted ai-grow">이 기기에서 실행</span>
          <button className="ai-send" aria-label={busy ? '멈추기' : '보내기'} disabled={!busy && (!text.trim() || over > 0)}><Icon name={busy ? 'stop' : 'arrow_upward'} size={22} filled={busy} /></button>
        </div>
      </form>
      <span id={`${id}n`} className="wc-error">{over > 0 && `${over}자 줄여 주세요. ${MAX}자까지 보낼 수 있어요.`}</span>
      <p className="wc-muted">AI는 틀릴 수 있어요. 중요한 내용은 확인해 주세요.</p>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── AI 답변 ── */

const ANSWERS = [
  '회의에서 정한 것은 세 가지예요. 새 화면은 1월 12일에 열고, 안내 글은 이민지 님이 쓰고, 옛 화면은 한 달 동안 함께 둬요. 아직 정하지 못한 것은 결제 화면의 순서예요.',
  '1월 12일에 새 화면을 열어요. 안내 글은 이민지 님이 맡고, 옛 화면은 한 달 뒤에 닫아요. 결제 화면의 순서는 다음 회의에서 정해요.',
];

/** 답이 나오는 대로 보인다. 글자는 읽어 주지 않고 시작과 끝만 알린다. */
export function AiResponse({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [n, setN] = useState([ANSWERS[0].length]);
  const [state, setState] = useState<'done' | 'run' | 'stop'>('done');
  const [say, setSay] = useState('');
  const full = ANSWERS[at];
  useTick(state === 'run', 60, () => {
    const next = Math.min(full.length, n[at] + 3);
    setN(n.map((x, i) => (i === at ? next : x)));
    if (next === full.length) { setState('done'); setSay('답이 끝났어요.'); }
  });
  const run = () => { setState('run'); setSay('답을 만들고 있어요.'); };
  const word = state === 'run' ? '만드는 중' : state === 'stop' ? '멈췄어요' : '끝';
  return (
    <div className="wc ai">
      <p className="ai-mine"><span className="wc-visually-hidden">내 요청: </span>회의록에서 정한 것만 알려 줘</p>
      <article className="ai-answer" aria-label="AI 답변" aria-busy={state === 'run'}>
        <header className="wc-row"><span className="ai-mark"><Icon name="wand_stars" size={16} />AI 생성</span><span className="wc-muted">{word}</span></header>
        <p className="ai-text">{full.slice(0, n[at])}{state === 'run' && <i className="ai-caret" aria-hidden="true" />}</p>
        {state === 'stop' && <p className="wc-muted">여기까지 만들었어요.</p>}
        <footer className="wc-row">
          {state === 'run'
            ? <button className="wc-btn is-outline" onClick={() => { setState('stop'); setSay('멈췄어요. 나온 데까지 남겨 두었어요.'); }}><Icon name="stop" size={18} filled />멈추기</button>
            : <>
                {state === 'stop' && <button className="wc-btn is-tonal" onClick={run}>이어 쓰기</button>}
                <button className="wc-icon-btn" aria-label="복사" onClick={() => { void navigator.clipboard?.writeText(full.slice(0, n[at])).then(() => setSay('답을 복사했어요.'), () => setSay('복사하지 못했어요. 글을 직접 골라 주세요.')); }}><Icon name="content_copy" size={20} /></button>
                <button className="wc-btn is-outline" disabled={n.length === ANSWERS.length} onClick={() => { setN([...n, 0]); setAt(n.length); run(); }}><Icon name="refresh" size={18} />다시 만들기</button>
                {n.length > 1 && <span className="ai-pages" role="group" aria-label="답 고르기">
                  <button className="wc-icon-btn" aria-label="앞 답" disabled={at === 0 || state !== 'done'} onClick={() => setAt(at - 1)}><Icon name="chevron_left" size={20} /></button>
                  <span>{at + 1} / {n.length}</span>
                  <button className="wc-icon-btn" aria-label="다음 답" disabled={at === n.length - 1 || state !== 'done'} onClick={() => setAt(at + 1)}><Icon name="chevron_right" size={20} /></button>
                </span>}
              </>}
        </footer>
      </article>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 출처 표시 ── */

type Source = { title: string; from: string; at: string; quote: string; gone?: boolean };
const SOURCES: Source[] = [
  { title: '출장비 지급 기준', from: '사내 규정', at: '2026.03.02', quote: '국내 출장의 하루 식비는 3만 원으로 한다.' },
  { title: '경비 처리 안내', from: '재무팀 게시판', at: '2026.11.18', quote: '영수증은 돌아온 날부터 7일 안에 올려 주세요.' },
  { title: '옛 출장 양식', from: '공유 폴더', at: '2024.05.10', quote: '', gone: true },
];

/** 문장의 번호와 목록의 번호가 같다. 근거가 없는 문장은 없다고 쓴다. */
export function SourceCitation(_: P = {}) {
  const [open, setOpen] = useState<number | null>(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const s = open === null ? null : SOURCES[open];
  const mark = (i: number) => <button ref={(e) => { refs.current[i] = e; }} className="ai-ref" aria-label={`출처 ${i + 1}, ${SOURCES[i].title}`} aria-expanded={open === i} aria-controls={id} onClick={() => setOpen(open === i ? null : i)}><span>{i + 1}</span></button>;
  return (
    <div className="wc ai">
      <article className="ai-answer" aria-label="AI 답변">
        <header className="wc-row"><span className="ai-mark"><Icon name="wand_stars" size={16} />AI 생성</span></header>
        <p className="ai-text is-ref">하루 식비는 3만 원이에요.{mark(0)} 영수증은 돌아온 날부터 7일 안에 올려요.{mark(1)} 해외 출장 식비는 더 높을 수 있어요. <mark className="ai-none">근거 없음</mark></p>
        <div id={id}>
          {s && <section className="ai-quote" aria-label={`출처 ${open! + 1}`} onKeyDown={(e) => { if (e.key === 'Escape') { refs.current[open!]?.focus(); setOpen(null); } }}>
            <div className="wc-row"><b className="ai-grow">{s.title}</b><button className="wc-icon-btn" aria-label="출처 닫기" onClick={() => { refs.current[open!]?.focus(); setOpen(null); }}><Icon name="close" size={20} /></button></div>
            <blockquote>{s.quote}</blockquote>
            <span className="wc-muted">{s.from} · {s.at}</span>
          </section>}
        </div>
      </article>
      <section aria-label="읽은 자료">
        <h4>읽은 자료 {SOURCES.length}개</h4>
        <ol className="ai-list">{SOURCES.map((x, i) => <li key={x.title}>
          <span className="ai-num" aria-hidden="true">{i + 1}</span>
          <div className="ai-grow"><b>{x.title}</b><small>{x.from} · {x.at}{x.gone && ' · 답에 쓰지 않음'}</small></div>
          {x.gone ? <span className="wc-error">열 수 없어요</span> : <button className="wc-btn is-text" aria-label={`${x.title} 인용한 곳 보기`} onClick={() => { setOpen(i); refs.current[i]?.focus(); }}>인용한 곳</button>}
        </li>)}</ol>
      </section>
    </div>
  );
}

/* ── 생각 과정 ── */

const THINK = [
  { what: '질문 나누기', got: '날짜, 맡은 사람, 남은 일 세 가지로 나눴어요.' },
  { what: '회의록 읽기', got: '12쪽 가운데 4쪽에서 찾았어요.' },
  { what: '겹치는 말 맞추기', got: '날짜가 두 번 나와 나중 것을 골랐어요.' },
];

/** 접힌 채로도 지금 하는 일을 쓴다. 과정은 답보다 작게 보인다. */
export function ReasoningTrace({ thumb = false }: P = {}) {
  const [at, setAt] = useState(thumb ? 1 : THINK.length);
  const [sec, setSec] = useState(12);
  const [skip, setSkip] = useState(false);
  const [open, setOpen] = useState(true);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setSkip(false); setAt(s === 'failed' ? 1 : THINK.length); setSay(''); });
  const fail = demo.is('failed');
  const run = at < THINK.length && !fail;
  useTick(run && !thumb, 1000, () => { setSec(sec + 1); if ((sec + 1) % 2 === 0) { setAt(at + 1); if (at + 1 === THINK.length) setSay('답이 준비됐어요.'); } });
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <section className="ai-think">
          <button className="ai-think-head" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={fail ? 'error' : run ? 'pending' : 'check_circle'} size={22} />
            <span className="ai-grow">{fail ? `${THINK[at].what}에서 멈췄어요` : run ? <><b>{THINK[at].what}</b> · {sec}초</> : skip ? '과정을 줄이고 답했어요' : `${sec}초 동안 ${THINK.length}단계를 했어요`}</span>
            <Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={22} />
          </button>
          {open && <><ol className="ai-steps">{THINK.map((t, i) => <li key={t.what} data-state={i < at ? 'done' : i === at ? (fail ? 'fail' : 'now') : 'wait'}>
            <i aria-hidden="true">{i < at && <Icon name="check" size={14} />}</i>
            <div><b>{t.what}</b><small>{skip && i >= 1 ? '건너뜀' : i < at ? t.got : i === at ? (fail ? '파일을 열지 못했어요.' : '하는 중') : '기다림'}</small></div>
          </li>)}</ol>
          <p className="wc-muted">요약한 과정이라 실제와 조금 다를 수 있어요.</p></>}
        </section>
        {fail
          ? <Notice title="답을 만들지 못했어요" text="회의록을 열지 못했어요. 질문은 그대로 있어요." action="다시 생각하기" onAction={() => { demo.back(); setAt(0); setSec(0); setSay('생각하고 있어요.'); }} />
          : run
          ? <button className="wc-btn is-outline" onClick={() => { setSkip(true); setAt(THINK.length); setSay('답이 준비됐어요.'); }}>바로 답 받기</button>
          : <><p className="ai-text">새 화면은 1월 12일에 열어요. 안내 글은 이민지 님이 맡았어요.</p>
            <button className="wc-btn is-outline" onClick={() => { setAt(0); setSec(0); setSkip(false); setSay('생각하고 있어요.'); }}><Icon name="replay" size={18} />다시 생각하기</button></>}
        {!thumb && <span className="wc-muted" role="status">{say}</span>}
      </div>
    </States>
  );
}

/* ── 답변 평가 ── */

const WHY = ['사실과 달라요', '묻는 말과 달라요', '너무 길어요', '말투가 어색해요'];

/** 누르면 바로 남는다. 까닭은 건너뛸 수 있고, 대화는 따로 허락해야 보낸다. */
export function AnswerFeedback(_: P = {}) {
  const [vote, setVote] = useState<'up' | 'down' | null>(null);
  const [why, setWhy] = useState<string[]>([]);
  const [chat, setChat] = useState(false);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const down = useRef<HTMLButtonElement>(null);
  const id = useId();
  const pick = (v: 'up' | 'down') => {
    const next = vote === v ? null : v;
    setVote(next);
    setAsk(next === 'down');
    setWhy([]);
    setChat(false);
    setSay(next === 'up' ? '알려 주셔서 고마워요.' : next ? '' : '평가를 뺐어요.');
  };
  const end = (t: string) => { setAsk(false); setSay(t); down.current?.focus(); };
  return (
    <div className="wc ai">
      <article className="ai-answer" aria-label="AI 답변"><p className="ai-text">무궁화호는 주말에도 같은 시각에 떠나요. 표는 한 달 전부터 살 수 있어요.</p>
        <footer className="wc-row" role="group" aria-label="이 답 평가">
          <button className="ai-vote" aria-pressed={vote === 'up'} onClick={() => pick('up')}><Icon name="thumb_up" size={20} filled={vote === 'up'} />도움이 됐어요</button>
          <button ref={down} className="ai-vote" aria-pressed={vote === 'down'} onClick={() => pick('down')}><Icon name="thumb_down" size={20} filled={vote === 'down'} />아쉬워요</button>
        </footer>
      </article>
      {ask && <form className="ai-box" onSubmit={(e) => { e.preventDefault(); end(chat ? '까닭과 대화를 보냈어요. 고마워요.' : '까닭을 보냈어요. 고마워요.'); }}>
        <fieldset><legend>무엇이 아쉬웠나요?</legend>
          <div className="ai-two">{WHY.map((w) => <label key={w} className="ai-check"><input type="checkbox" checked={why.includes(w)} onChange={() => setWhy(why.includes(w) ? why.filter((x) => x !== w) : [...why, w])} />{w}</label>)}</div>
        </fieldset>
        <label className="ai-check"><input type="checkbox" checked={chat} aria-describedby={id} onChange={(e) => setChat(e.target.checked)} />이 대화도 함께 보내기</label>
        <p id={id} className="wc-muted">{chat ? '이 답과 바로 앞 요청 하나를 보내요.' : '고른 까닭만 보내요. 대화는 보내지 않아요.'}</p>
        <div className="wc-row ai-end"><button type="button" className="wc-btn is-text" onClick={() => end('평가만 남겼어요.')}>건너뛰기</button><button className="wc-btn is-filled" disabled={!why.length && !chat}>보내기</button></div>
      </form>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

/* ── AI 표시 ── */

const AI_VALUE = '겨울 바다를 걷는 두 사람의 짧은 이야기';

/** 누르면 까닭을 보인다. 사람이 고치면 표시가 바뀌고 AI 값으로 되돌릴 수 있다. */
export function AiLabel({ thumb = false }: P = {}) {
  const [text, setText] = useState(AI_VALUE);
  const [open, setOpen] = useState(thumb);
  const [say, setSay] = useState('');
  const mine = text !== AI_VALUE;
  const id = useId();
  const mark = useRef<HTMLButtonElement>(null);
  const pop = useOverlay<HTMLDivElement>(open && !mine && !thumb, () => setOpen(false), { trap: false });
  return (
    <div className="wc ai">
      <div className="ai-field">
        <div className="wc-row"><label className="ai-grow" htmlFor={id}>소개 글</label>
          {mine
            ? <><span className="ai-mark" data-mine><Icon name="person" size={16} />사람이 고침</span><button className="wc-btn is-text" onClick={() => { setText(AI_VALUE); setSay('AI가 만든 글로 되돌렸어요.'); requestAnimationFrame(() => mark.current?.focus()); }}><Icon name="undo" size={18} />AI 글로</button></>
            : <button ref={mark} className="ai-mark" aria-expanded={open} aria-label="AI 생성, 설명 보기" onClick={() => setOpen(!open)}><Icon name="wand_stars" size={16} />AI 생성</button>}
        </div>
        <textarea id={id} className="wc-input" rows={2} value={text} onChange={(e) => { setText(e.target.value); setOpen(false); }} />
      </div>
      {open && !mine && <div {...pop} className="ai-box" role="dialog" aria-label="AI 생성 설명">
        <b>이 글은 AI가 만들었어요</b>
        <dl className="ai-facts"><dt>본 것</dt><dd>제목과 첫 장</dd><dt>실행한 곳</dt><dd>이 기기</dd><dt>확인할 점</dt><dd>이름과 줄거리가 다를 수 있어요</dd></dl>
        <button className="wc-btn is-outline" onClick={() => { setOpen(false); mark.current?.focus(); }}>닫기</button>
      </div>}
      <figure className="ai-figure"><div role="img" aria-label="눈 오는 마을, AI가 만든 그림"><i /><i /><i /></div><span className="ai-mark"><Icon name="wand_stars" size={16} />AI 생성</span><figcaption className="wc-muted">내려받은 그림에도 이 표시가 남아요.</figcaption></figure>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 글 다듬기 ── */

type Way = { id: string; label: string; parts: [string, 'same' | 'add' | 'del'][]; warn?: string };
const WAYS: Way[] = [
  { id: 'short', label: '짧게', parts: [['내일 회의는 ', 'same'], ['사정이 생겨서 아무래도 ', 'del'], ['3시로 ', 'same'], ['옮겨야 할 것 같습니다.', 'del'], ['옮깁니다.', 'add']] },
  { id: 'soft', label: '부드럽게', parts: [['내일 회의는 사정이 생겨서 ', 'same'], ['아무래도 ', 'del'], ['3시로 ', 'same'], ['옮겨야 할 것 같습니다.', 'del'], ['옮기면 좋겠어요. 괜찮으실까요?', 'add']] },
  { id: 'polite', label: '정중하게', warn: '시각이 3시에서 오후 3시로 바뀌었어요. 맞는지 확인해 주세요.', parts: [['내일 회의는 사정이 생겨서 ', 'same'], ['아무래도 3시로 옮겨야 할 것 같습니다.', 'del'], ['오후 3시로 옮기고자 합니다. 양해 부탁드립니다.', 'add']] },
];
const BEFORE = '내일 회의는 사정이 생겨서 아무래도 3시로 옮겨야 할 것 같습니다.';

/** 받기 전에는 원래 글이 바뀌지 않고, 받은 뒤에도 한 번에 되돌린다. */
export function InlineRewrite({ thumb = false }: P = {}) {
  const [text, setText] = useState(BEFORE);
  const [way, setWay] = useState<Way | null>(thumb ? WAYS[0] : null);
  const [wait, setWait] = useState(false);
  const [say, setSay] = useState('');
  const body = useRef<HTMLParagraphElement>(null);
  useTick(wait, 700, () => { setWait(false); setSay('바꾼 글이 나왔어요. 받기 전에는 원래 글이 그대로예요.'); });
  const done = text !== BEFORE;
  const start = (w: Way) => { setWay(w); setWait(true); setSay(`${w.label} 고치고 있어요.`); };
  const close = (next: string, t: string) => { setText(next); setWay(null); setSay(t); requestAnimationFrame(() => body.current?.focus()); };
  const demo = useDemoState(() => { setText(BEFORE); setWay(null); setWait(false); setSay(''); });
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <AiHead title="회의 안내 메일" sub={done ? 'AI가 고친 글' : '고른 문장 1개'} />
        <p ref={body} tabIndex={-1} className="ai-doc">안녕하세요, 김하루입니다.<br />{done ? text : <mark>{text}</mark>}</p>
        {done
          ? <button className="wc-btn is-outline" onClick={() => close(BEFORE, '원래 글로 되돌렸어요.')}><Icon name="undo" size={18} />되돌리기</button>
          : <div className="ai-box" role="group" aria-label="글 다듬기">
              <div className="ai-ways">{WAYS.map((w) => <button key={w.id} className="ai-chip" aria-pressed={way?.id === w.id} disabled={wait} onClick={() => { demo.back(); start(w); }}>{w.label}</button>)}</div>
              {demo.is('failed') && <Notice title="글을 고치지 못했어요" text="원래 글은 그대로 있어요." action="다시 고치기" onAction={() => { demo.back(); start(WAYS[0]); }} />}
              {way && !wait && <>
                <p className="ai-diff">{way.parts.map(([t, k], i) => (k === 'add' ? <ins key={i}><span className="wc-visually-hidden">넣음: </span>{t}</ins> : k === 'del' ? <del key={i}><span className="wc-visually-hidden">뺌: </span>{t}</del> : <span key={i}>{t}</span>))}</p>
                {way.warn && <p className="ai-warn"><Icon name="warning" size={18} />{way.warn}</p>}
                <div className="wc-row ai-end"><button className="wc-btn is-text" onClick={() => close(BEFORE, '바꾼 글을 버렸어요. 원래 글은 그대로예요.')}>버리기</button><button className="wc-btn is-filled" onClick={() => close(way.parts.filter((x) => x[1] !== 'del').map((x) => x[0]).join(''), '바꾼 글을 받았어요.')}>받기</button></div>
              </>}
              {wait && <div className="ai-lines" aria-hidden="true"><i /><i /></div>}
            </div>}
        {!thumb && <span className="wc-muted" role="status">{say}</span>}
      </div>
    </States>
  );
}

/* ── 그림 만들기 ── */

const RATIOS: { id: string; label: string; icon: IconName }[] = [{ id: '1/1', label: '정사각형', icon: 'crop_square' }, { id: '4/3', label: '가로', icon: 'image' }, { id: '3/4', label: '세로', icon: 'crop_portrait' }];

/** 비율이 맞는 자리를 먼저 보이고 다 된 것부터 채운다. */
export function ImageGenerator({ thumb = false }: P = {}) {
  const [text, setText] = useState('눈 오는 마을');
  const [ratio, setRatio] = useState('1/1');
  const [made, setMade] = useState({ text: '눈 오는 마을', ratio: '1/1', n: 4, total: 4 });
  const [run, setRun] = useState(false);
  const [pick, setPick] = useState(0);
  const [say, setSay] = useState('');
  const id = useId();
  useTick(run, 600, () => { const n = made.n + 1; setMade({ ...made, n }); if (n === made.total) { setRun(false); setSay(`그림 ${n}장을 만들었어요.`); } });
  const start = () => { setMade({ text: text.trim(), ratio, n: 0, total: 4 }); setPick(0); setRun(true); setSay('그림을 만들고 있어요.'); };
  const demo = useDemoState((s) => { setRun(false); setSay(''); setMade({ ...made, n: s === 'failed' ? 0 : 4, total: s === 'failed' ? 0 : 4 }); });
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <form className="ai-make" onSubmit={(e) => { e.preventDefault(); if (text.trim() && !run) { demo.back(); start(); } }}>
          <label htmlFor={id}>어떤 그림을 만들까요?</label>
          <input id={id} className="wc-input" value={text} onChange={(e) => setText(e.target.value)} />
          <fieldset><legend>비율</legend><div className="ai-ways">{RATIOS.map((r) => <label key={r.id} className="ai-chip" data-on={ratio === r.id || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}r`} checked={ratio === r.id} onChange={() => setRatio(r.id)} /><Icon name={r.icon} size={18} />{r.label}</label>)}</div></fieldset>
          {run
            ? <button key="stop" type="button" className="wc-btn is-outline" onClick={() => { setRun(false); setMade({ ...made, total: made.n }); setSay(made.n ? `멈췄어요. 만든 ${made.n}장은 남겨 두었어요.` : '멈췄어요.'); }}><Icon name="stop" size={18} filled />멈추기</button>
            : <button key="go" className="wc-btn is-filled" disabled={!text.trim()}><Icon name="wand_stars" size={18} />만들기</button>}
        </form>
        {demo.is('failed') && <Notice title="그림을 만들지 못했어요" text="쓴 글과 비율은 그대로 있어요. 횟수도 줄지 않았어요." action="다시 만들기" onAction={() => { demo.back(); start(); }} />}
        {made.total > 0 && <ul className="ai-pics" aria-label="만든 그림">{Array.from({ length: made.total }, (_, i) => <li key={i}>{i < made.n
          ? <button className="ai-pic" data-v={i} style={{ aspectRatio: made.ratio }} aria-pressed={pick === i} aria-label={`그림 ${i + 1}, ${made.text}`} onClick={() => setPick(i)}><i /><i /><i />{pick === i && <span><Icon name="check" size={18} /></span>}</button>
          : <div className="ai-pic is-wait" style={{ aspectRatio: made.ratio }} aria-hidden="true" />}</li>)}</ul>}
        {!run && made.n > 0 && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setMade({ ...made, n: 0, total: 4 }); setPick(0); setRun(true); setSay(`그림 ${josa(String(pick + 1), '과/와')} 비슷하게 만들고 있어요.`); }}><Icon name="refresh" size={18} />비슷하게</button><button className="wc-btn is-tonal" onClick={() => setSay(`${josa(`그림 ${pick + 1}`, '을/를')} 저장했어요. AI 생성 표시도 함께 남겼어요.`)}><Icon name="download" size={18} />저장</button></div>}
        {!thumb && <span className="wc-muted" role="status">{say}</span>}
      </div>
    </States>
  );
}

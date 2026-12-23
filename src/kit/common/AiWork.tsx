import { useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '../Icon';
import { useOverlay } from '../a11y';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Loading, Notice, States, useDemoState } from './States';
import './common.css';
import './ai.css';

/*
 * WSDS 1.6.0 AI 기능 16종 가운데 맡기고 다스리는 8종.
 * 모델 이름, 크기, 쓴 양은 만든 예시다. 허락은 화면이 아니라 서버나 앱이 다시 확인한다.
 */
type P = { thumb?: boolean };

/** 넘치는 이름을 잘라도 전체를 읽을 수 있는 막대. */
function Meter({ label, value, max, text, state }: { label: string; value: number; max: number; text: string; state?: 'near' | 'full' }) {
  return <div className="ai-meter" data-state={state} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)} aria-valuetext={text}><i style={{ '--v': Math.min(1, value / max) } as CSSProperties} /></div>;
}

/* ── 모델 고르기 ── */

type Model = { id: string; name: string; good: string; info: string; size?: string; no?: string };
const MODELS: Model[] = [
  { id: 'auto', name: '자동', good: '일에 맞는 모델을 골라 줘요', info: '추천' },
  { id: 'fast', name: '빠른 모델', good: '짧은 글과 요약에 알맞아요', info: '받아 둠' },
  { id: 'deep', name: '꼼꼼한 모델', good: '긴 글과 어려운 질문에 알맞아요', info: '조금 느림', size: '2.1GB' },
  { id: 'see', name: '그림 읽는 모델', good: '사진과 표를 읽어요', info: '', no: '이 기기는 메모리가 모자라 쓸 수 없어요' },
];

/** 잘하는 일로 비교한다. 받아야 하면 크기를 먼저 알린다. */
export function ModelPicker({ thumb = false }: P = {}) {
  const [pick, setPick] = useState('auto');
  const [load, setLoad] = useState(0);
  const [run, setRun] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const have = load >= 100;
  useTick(run, 250, () => { const n = Math.min(100, load + 20); setLoad(n); if (n === 100) { setRun(false); setPick('deep'); setSay('꼼꼼한 모델을 받았어요. 다음 답부터 써요.'); } });
  return (
    <div className="wc ai">
      <AiHead title="AI 모델" sub="모두 이 기기에서 실행해요. 글을 밖으로 보내지 않아요." />
      <div role="radiogroup" aria-label="AI 모델" className="ai-models">
        {MODELS.map((m) => {
          const need = !!m.size && !have;
          return <div key={m.id} className="ai-model" data-on={pick === m.id || undefined} data-off={m.no ? '' : undefined}>
            <label><input type="radio" name={id} checked={pick === m.id} disabled={!!m.no || need} aria-describedby={`${id}${m.id}`} onChange={() => { setPick(m.id); setSay(`${josa(m.name, '을/를')} 골랐어요. 다음 답부터 써요.`); }} />
              <span className="ai-grow"><b>{m.name}</b><small id={`${id}${m.id}`}>{m.good}{m.no && <><br />{m.no}</>}</small></span>
              {!need && m.info && <span className="wc-muted">{m.info}</span>}</label>
            {need && (run
              ? <span className="ai-load"><progress max={100} value={load} aria-label="꼼꼼한 모델 받기" /><button className="wc-btn is-text" onClick={() => { setRun(false); setSay('받기를 멈췄어요. 이어서 받을 수 있어요.'); }}>멈추기</button></span>
              : <button className="wc-btn is-outline" aria-label={`${m.name} 받기, ${m.size}`} onClick={() => { setRun(true); setSay('꼼꼼한 모델을 받고 있어요.'); }}><Icon name="download" size={18} />{load ? '이어 받기' : m.size}</button>)}
          </div>;
        })}
      </div>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 작업 승인 ── */

/** 실제로 할 일을 그대로 보인다. 보내기에는 늘 허락을 두지 않는다. */
export function ToolApproval({ thumb = false }: P = {}) {
  const [state, setState] = useState<'wait' | 'run' | 'done' | 'no'>('wait');
  const [body, setBody] = useState('이번 주 회의는 목요일 3시예요. 자료는 수요일까지 올려 주세요.');
  const [edit, setEdit] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLElement>(null);
  const id = useId();
  useTick(state === 'run', 800, () => { setState('done'); setSay('민지에게 메일을 보냈어요.'); });
  const go = (s: 'run' | 'no', t: string) => { setState(s); setEdit(false); setSay(t); box.current?.focus(); };
  const word = { wait: '허락을 기다려요', run: '보내는 중', done: '보냈어요', no: '보내지 않았어요' }[state];
  return (
    <div className="wc ai">
      <p className="ai-text">회의 안내를 정리했어요. 보내기 전에 확인해 주세요.</p>
      <section ref={box} tabIndex={-1} className="ai-approve" data-state={state} aria-labelledby={`${id}t`}>
        <header className="wc-row"><Icon name={state === 'done' ? 'check_circle' : state === 'no' ? 'block' : 'mail'} size={22} /><b id={`${id}t`} className="ai-grow">민지에게 메일을 보내려고 해요</b><span className="wc-muted">{word}</span></header>
        <dl className="ai-facts"><dt>받는 사람</dt><dd>minji@example.com</dd><dt>제목</dt><dd>이번 주 회의 안내</dd></dl>
        {edit
          ? <div className="ai-field"><label htmlFor={id}>메일 내용</label><textarea id={id} className="wc-input" rows={3} value={body} onChange={(e) => setBody(e.target.value)} /></div>
          : <blockquote>{body}</blockquote>}
        {state === 'wait' && <>
          <p className="ai-warn"><Icon name="warning" size={18} />보낸 뒤에는 되돌릴 수 없어요. 이번 한 번만 허락해요.</p>
          <div className="wc-row ai-end">
            <button className="wc-btn is-text" onClick={() => setEdit(!edit)}>{edit ? '고치기 끝' : '내용 고치기'}</button>
            <button className="wc-btn is-outline" onClick={() => go('no', '보내지 않았어요. 다른 방법을 말해 주세요.')}>거절</button>
            <button className="wc-btn is-filled" disabled={!body.trim()} aria-label="메일 보내기 허락" onClick={() => go('run', '메일을 보내고 있어요.')}>허락하고 보내기</button>
          </div></>}
      </section>
      <section className="ai-approve is-small" aria-label="달력 읽기"><header className="wc-row"><Icon name="calendar_month" size={22} /><span className="ai-grow">달력에서 이번 주 일정 읽기</span><span className="wc-muted">읽기만 해서 바로 했어요</span></header></section>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 사용량 표시 ── */

/** 사람이 세는 단위로 쓰고, 다 써도 할 수 있는 일을 알린다. */
export function UsageMeter({ thumb = false }: P = {}) {
  const [used, setUsed] = useState(32);
  const [say, setSay] = useState('');
  const MAX = 40;
  const left = MAX - used;
  const state = left <= 0 ? 'full' : used / MAX >= 0.8 ? 'near' : undefined;
  const text = `오늘 ${MAX}번 가운데 ${used}번`;
  return (
    <div className="wc ai">
      <section className="ai-box" aria-label="오늘 쓴 양">
        <div className="wc-row"><b className="ai-grow">{text} 썼어요</b><span className="ai-left" data-state={state}>{left > 0 ? `${left}번 남음` : '다 썼어요'}</span></div>
        <Meter label="오늘 쓴 양" value={used} max={MAX} text={text} state={state} />
        <p className="wc-muted">내일 0시에 다시 채워져요.</p>
        {left <= 0 && <p className="ai-warn"><Icon name="info" size={18} />지난 답 보기와 글 직접 쓰기는 계속할 수 있어요.</p>}
        <button className="wc-btn is-outline" disabled={left <= 0} onClick={() => { const n = Math.min(MAX, used + 4); setUsed(n); setSay(n === MAX ? '오늘 쓸 수 있는 만큼 다 썼어요.' : `${MAX - n}번 남았어요.`); }}>그림 4장 만들기 (4번)</button>
      </section>
      <section aria-label="어디에 썼나요"><h4>어디에 썼나요</h4>
        <dl className="ai-use">{[['글 묻기', 21], ['글 다듬기', 7], ['그림', used - 28]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}번</dd></div>)}<div><dt>소리</dt><dd className="wc-muted">확인 안 됨</dd></div></dl>
      </section>
      <section className="ai-box" aria-label="모델 저장 공간"><div className="wc-row"><b className="ai-grow">모델 저장 공간</b><span>1.4GB / 4GB</span></div><Meter label="모델 저장 공간" value={1.4} max={4} text="4기가바이트 가운데 1.4기가바이트" /></section>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── AI 작업 목록 ── */

const TASKS = [
  { name: '파일 24개 읽기', got: '24개를 읽었어요' },
  { name: '같은 파일 찾기', got: '3쌍을 찾았어요' },
  { name: '이름 맞추기', got: '9개 이름을 바꿨어요', ask: '이름을 "날짜_제목"으로 바꿀까요?' },
  { name: '폴더에 넣기', got: '폴더 4개로 나눴어요' },
];

/** 할 단계를 먼저 보이고, 사람이 할 일이 생기면 맨 위로 올린다. */
export function AgentTasks({ thumb = false }: P = {}) {
  const [at, setAt] = useState(1);
  const [run, setRun] = useState(!thumb);
  const [ok, setOk] = useState(false);
  const [skip, setSkip] = useState<number[]>([]);
  const [undone, setUndone] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const done = at >= TASKS.length;
  const ask = !done && TASKS[at].ask && !ok;
  const demo = useDemoState((s) => { if (s === 'failed') { setAt(1); setOk(false); setSkip([]); setUndone(false); setSay(''); } });
  const fail = demo.is('failed');
  useTick(run && !fail && !done && !ask, 1200, () => {
    const n = at + 1;
    setAt(n);
    if (n === TASKS.length) { setRun(false); setSay('파일 정리가 끝났어요.'); } else if (TASKS[n].ask) setSay('확인이 필요해요.');
  });
  const answer = (yes: boolean) => { if (yes) setOk(true); else { setSkip([...skip, at]); setAt(at + 1); } setRun(true); setSay(yes ? '이름을 바꾸고 있어요.' : '이름 맞추기를 건너뛰었어요.'); title.current?.focus(); };
  const sum = TASKS.filter((_, i) => i > 1 && !skip.includes(i)).map((t) => t.got).join(', ');
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <header className="ai-head"><div><h3 ref={title} tabIndex={-1}>내려받은 파일 정리</h3><p className="wc-muted">{fail ? `${at + 1}단계에서 멈췄어요` : done ? '끝났어요' : ask ? '확인을 기다려요' : `${TASKS.length}단계 가운데 ${at + 1}단계${run ? '' : ', 멈춤'}`}</p></div>
          {!fail && !done && !ask && <button className="wc-btn is-outline" onClick={() => { setRun(!run); setSay(run ? '멈췄어요. 한 일은 그대로예요.' : '이어서 하고 있어요.'); }}><Icon name={run ? 'pause' : 'play_arrow'} size={18} filled />{run ? '멈추기' : '이어 하기'}</button>}
        </header>
        {ask && <section className="ai-approve" data-state="wait" aria-label="확인이 필요해요"><b>확인이 필요해요</b><p>{TASKS[at].ask}</p><div className="wc-row ai-end"><button className="wc-btn is-outline" onClick={() => answer(false)}>건너뛰기</button><button className="wc-btn is-filled" onClick={() => answer(true)}>이름 바꾸기</button></div></section>}
        <ol className="ai-steps is-task">{TASKS.map((t, i) => {
          const no = skip.includes(i);
          const s = no ? 'skip' : i < at ? 'done' : i === at ? (fail ? 'fail' : ask ? 'ask' : 'now') : 'wait';
          return <li key={t.name} data-state={s} aria-current={i === at ? 'step' : undefined}><i aria-hidden="true">{s === 'done' ? <Icon name="check" size={14} /> : i + 1}</i><div><b>{t.name}</b><small>{no ? '건너뜀' : i < at ? t.got : i > at ? '기다림' : fail ? '파일 하나가 다른 앱에서 열려 있어요' : ask ? '확인 기다림' : run ? '하는 중' : '멈춤'}</small></div></li>;
        })}</ol>
        {fail
          ? <Notice title={`${josa(TASKS[at].name, '을/를')} 끝내지 못했어요`} text="앞 단계에서 한 일은 그대로 있어요." action="이 단계 다시 하기" onAction={() => { demo.back(); setRun(true); setSay('이 단계를 다시 하고 있어요.'); }} />
          : done
          ? <section className="ai-box" aria-label="한 일"><b>{undone ? '모두 되돌렸어요' : '한 일'}</b><p>{undone ? '파일이 처음 자리와 이름으로 돌아왔어요.' : `${sum}. 지운 파일은 없어요.`}</p>{!undone && <button className="wc-btn is-outline" onClick={() => { setUndone(true); setSay('모두 되돌렸어요.'); title.current?.focus(); }}><Icon name="undo" size={18} />모두 되돌리기</button>}</section>
          : <p className="wc-muted">화면을 나가도 이어서 해요. 끝나면 알려 드려요.</p>}
        {!thumb && <span className="wc-muted" role="status">{say}</span>}
      </div>
    </States>
  );
}

/* ── AI 대화 목록 ── */

type Talk = { id: number; name: string; day: '오늘' | '어제' | '지난 7일'; pin?: boolean };
const TALKS: Talk[] = [
  { id: 1, name: '여행 계획 세우기', day: '오늘', pin: true }, { id: 2, name: '회의록 세 줄 요약', day: '오늘' },
  { id: 3, name: '영어 메일 다듬기', day: '어제' }, { id: 4, name: '분수 나눗셈 풀이', day: '지난 7일' }, { id: 5, name: '이사 준비 목록', day: '지난 7일' },
];

/** 날짜로 묶고, 지우면 되돌리기를 준다. */
export function ConversationHistory({ thumb = false }: P = {}) {
  const [list, setList] = useState(TALKS);
  const [now, setNow] = useState(2);
  const [q, setQ] = useState('');
  const [menu, setMenu] = useState<number | null>(null);
  const [name, setName] = useState<{ id: number; text: string } | null>(null);
  const [gone, setGone] = useState<{ t: Talk; at: number } | null>(null);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const pop = useOverlay<HTMLDivElement>(menu !== null && !thumb, () => setMenu(null), { trap: false });
  const hit = list.filter((t) => t.name.includes(q.trim()));
  const focus = (sel: string) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(sel)?.focus());
  const save = () => { if (!name) return; const text = name.text.trim(); if (text) setList(list.map((t) => (t.id === name.id ? { ...t, name: text } : t))); focus(`[data-menu="${name.id}"]`); setName(null); };
  const remove = (t: Talk) => { const i = list.indexOf(t); const rest = list.filter((x) => x !== t); setList(rest); setGone({ t, at: i }); setMenu(null); setSay(`"${t.name}" 대화를 지웠어요.`); if (now === t.id) setNow(0); focus('[data-undo]'); };
  const row = (t: Talk): ReactNode => (
    <li key={t.id} className="ai-talk" data-on={now === t.id || undefined}>
      {name?.id === t.id
        ? <form onSubmit={(e) => { e.preventDefault(); save(); }}><input className="wc-input" autoFocus aria-label="대화 이름" value={name.text} onChange={(e) => setName({ ...name, text: e.target.value })} onKeyDown={(e) => { if (e.key === 'Escape') { setName(null); focus(`[data-menu="${t.id}"]`); } }} /><button className="wc-btn is-tonal">저장</button></form>
        : <><button className="ai-talk-name" aria-current={now === t.id ? 'page' : undefined} onClick={() => setNow(t.id)}>{t.name}</button>
          <button className="wc-icon-btn" data-menu={t.id} aria-label={`${t.name} 메뉴`} aria-expanded={menu === t.id} onClick={() => setMenu(menu === t.id ? null : t.id)}><Icon name="more_horiz" size={20} /></button></>}
      {menu === t.id && <div {...pop} className="ai-menu ws-pop" role="group" aria-label={`${t.name} 할 일`}>
        <button className="ws-opt" onClick={() => { setName({ id: t.id, text: t.name }); setMenu(null); }}><Icon name="edit" size={18} />이름 바꾸기</button>
        <button className="ws-opt" onClick={() => { setList(list.map((x) => (x === t ? { ...x, pin: !x.pin } : x))); setMenu(null); setSay(t.pin ? '고정을 풀었어요.' : '맨 위에 고정했어요.'); focus(`[data-menu="${t.id}"]`); }}><Icon name="keep" size={18} />{t.pin ? '고정 풀기' : '고정하기'}</button>
        <button className="ws-opt" onClick={() => remove(t)}><Icon name="delete" size={18} />지우기</button>
      </div>}
    </li>
  );
  const groups: [string, Talk[]][] = [['고정함', hit.filter((t) => t.pin)], ...(['오늘', '어제', '지난 7일'] as const).map((d): [string, Talk[]] => [d, hit.filter((t) => !t.pin && t.day === d)])];
  return (
    <div className="wc ai" ref={root}>
      <button className="wc-btn is-filled" onClick={() => { const id = Math.max(...TALKS.map((t) => t.id), ...list.map((t) => t.id)) + 1; if (list.some((t) => t.name === '새 대화')) { setNow(list.find((t) => t.name === '새 대화')!.id); return; } setList([{ id, name: '새 대화', day: '오늘' }, ...list]); setNow(id); setQ(''); }}><Icon name="add" size={18} />새 대화</button>
      <input type="search" className="wc-input" aria-label="대화 찾기" placeholder="대화 찾기" value={q} onChange={(e) => setQ(e.target.value)} />
      <nav aria-label="지난 AI 대화">{groups.filter((g) => g[1].length).map(([g, xs]) => <section key={g} aria-label={g}><h4>{g}</h4><ul>{xs.map(row)}</ul></section>)}{!hit.length && <p className="wc-muted">{q ? `"${q}" 대화를 찾지 못했어요.` : '아직 나눈 대화가 없어요.'}</p>}</nav>
      {gone && <div className="ai-undo"><span className="ai-grow">"{gone.t.name}" 대화를 지웠어요.</span><button data-undo className="wc-btn is-text" onClick={() => { const n = [...list]; n.splice(gone.at, 0, gone.t); setList(n); setGone(null); setSay('대화를 되돌렸어요.'); focus(`[data-menu="${gone.t.id}"]`); }}>되돌리기</button></div>}
      <p className="wc-muted">대화는 이 기기에만 저장해요.</p>
      {!thumb && <span className="wc-visually-hidden" role="status">{say}</span>}
    </div>
  );
}

/* ── 음성 대화 ── */

const LINES = [{ who: '나', text: '내일 비가 오면 어디에 갈까?' }, { who: 'AI', text: '비가 오면 실내가 좋아요. 과학관이나 도서관은 어때요?' }];
type Voice = 'ready' | 'listen' | 'think' | 'speak';

/** 상태를 늘 글자로 쓰고 자막을 함께 보인다. 말하는 중에도 끼어들 수 있다. */
export function VoiceMode({ thumb = false }: P = {}) {
  const [state, setState] = useState<Voice>(thumb ? 'speak' : 'ready');
  const [mute, setMute] = useState(false);
  const [lines, setLines] = useState(thumb ? LINES : []);
  const [type, setType] = useState(false);
  const [text, setText] = useState('');
  const main = useRef<HTMLButtonElement>(null);
  const id = useId();
  const demo = useDemoState((s) => { setState(s === 'failed' ? 'listen' : 'ready'); setMute(false); });
  const fail = demo.is('failed');
  useTick(!thumb && !fail && !mute && (state === 'listen' || state === 'think'), 1800, () => { if (state === 'listen') { setLines([...lines, LINES[0]]); setState('think'); } else { setLines([...lines, LINES[1]]); setState('speak'); } });
  const live = state !== 'ready';
  const word = fail ? '연결이 끊겼어요' : !live ? '눌러서 말하기' : mute ? '음소거, 듣지 않아요' : { listen: '듣고 있어요', think: '생각하고 있어요', speak: '말하고 있어요' }[state as 'listen'];
  const end = () => { setState('ready'); setMute(false); requestAnimationFrame(() => main.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <section className="ai-voice" aria-label="음성 대화" data-state={mute || fail ? 'mute' : state}>
          <div className="ai-wave" aria-hidden="true">{[3, 6, 9, 5, 8, 4, 7].map((h, i) => <i key={i} style={{ '--h': h, '--i': i } as CSSProperties} />)}</div>
          <b role={thumb ? undefined : 'status'}>{word}</b>
          {!live && <p className="wc-muted">말을 글로 바꾸려고 마이크를 써요. 소리는 저장하지 않아요.</p>}
          {fail
            ? <Notice title="음성으로 이어 가지 못했어요" text="나눈 말은 자막에 남아 있어요. 글로도 이어 쓸 수 있어요." action="다시 연결" onAction={() => { demo.back(); setState('listen'); }} />
            : !live
            ? <button ref={main} className="wc-btn is-filled" onClick={() => { setState('listen'); setLines([]); }}><Icon name="mic" size={20} />마이크 켜고 시작</button>
            : <div className="ai-calls">
                <button aria-pressed={mute} onClick={() => setMute(!mute)}><Icon name={mute ? 'mic_off' : 'mic'} size={24} filled />음소거</button>
                <button disabled={state !== 'speak'} onClick={() => setState('listen')}><Icon name="stop" size={24} filled />끼어들기</button>
                <button data-end onClick={end}><Icon name="call_end" size={24} filled />끝내기</button>
              </div>}
        </section>
        {lines.length > 0 && <section aria-label="자막"><h4>자막</h4><ul className="ai-lines-text">{lines.map((l, i) => <li key={i}><b>{l.who}</b><span>{l.text}</span></li>)}</ul></section>}
        {type
          ? <form className="ai-line-form" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setLines([...lines, { who: '나', text: text.trim() }]); setText(''); }}><label className="wc-visually-hidden" htmlFor={id}>글로 말하기</label><input id={id} className="wc-input" autoFocus placeholder="글로 써 주세요" value={text} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-tonal" disabled={!text.trim()}>보내기</button></form>
          : <button className="wc-btn is-outline" onClick={() => setType(true)}><Icon name="keyboard" size={18} />글로 쓰기</button>}
      </div>
    </States>
  );
}

/* ── 참고 자료 고르기 ── */

type Doc = { id: string; name: string; info: string; page: number; no?: string; own?: boolean };
const DOCS: Doc[] = [
  { id: 'a', name: '12월 회의록', info: '문서', page: 12 }, { id: 'b', name: '행사 예산', info: '표', page: 30 },
  { id: 'c', name: '참가자 명단', info: '표', page: 8, own: true }, { id: 'd', name: '지난해 보고서', info: '문서', page: 70 }, { id: 'e', name: '연봉표', info: '표', page: 4, no: '볼 권한이 없어요' },
];

/** 처음에는 아무것도 넣지 않는다. 넣은 자료는 늘 보인다. */
export function ContextPicker({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState<string[]>(thumb ? ['a', 'b'] : []);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const MAX = 100;
  const on = DOCS.filter((d) => pick.includes(d.id));
  const sum = on.reduce((n, d) => n + d.page, 0);
  const set = (next: string[]) => { setPick(next); const n = DOCS.filter((d) => next.includes(d.id)).reduce((a, d) => a + d.page, 0); setSay(next.length ? `자료 ${next.length}개, ${n}쪽을 골랐어요.${n > MAX ? ` ${n - MAX}쪽 줄여 주세요.` : ''}` : '고른 자료가 없어요.'); };
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="자료" shape="list" title="AI가 볼 자료" />,
      }}>
      <div className="wc ai" ref={root}>
        <AiHead title="AI가 볼 자료" sub="고른 자료만 보고, 이번 대화에만 써요." />
        {on.length > 0 && <div className="wc-row"><ul className="ai-files ai-grow" aria-label="고른 자료">{on.map((d) => <li key={d.id} className="ai-pill">{d.name}<button className="wc-icon-btn" aria-label={`${d.name} 빼기`} onClick={() => { set(pick.filter((x) => x !== d.id)); root.current?.querySelector<HTMLElement>(`[data-doc="${d.id}"]`)?.focus(); }}><Icon name="close" size={18} /></button></li>)}</ul><button className="wc-btn is-text" onClick={() => { set([]); root.current?.querySelector<HTMLElement>('[data-doc]')?.focus(); }}>모두 빼기</button></div>}
        <fieldset className="ai-docs"><legend>자료</legend>{DOCS.map((d) => <label key={d.id} className="ai-doc-row"><input type="checkbox" data-doc={d.id} disabled={!!d.no} checked={pick.includes(d.id)} onChange={() => set(pick.includes(d.id) ? pick.filter((x) => x !== d.id) : [...pick, d.id])} /><span className="ai-grow"><b>{d.name}</b><small>{d.no ?? `${d.info}, ${d.page}쪽`}</small></span>{d.own && <span className="ai-own"><Icon name="shield" size={16} />개인정보 있음</span>}</label>)}</fieldset>
        <div className="ai-box"><div className="wc-row"><b className="ai-grow">{sum}쪽 / {MAX}쪽</b>{sum > MAX && <span className="wc-error">{sum - MAX}쪽 줄여 주세요</span>}</div><Meter label="담은 양" value={sum} max={MAX} text={`${MAX}쪽 가운데 ${sum}쪽`} state={sum > MAX ? 'full' : undefined} /></div>
        <button className="wc-btn is-filled" disabled={!on.length || sum > MAX} onClick={() => setSay(`자료 ${on.length}개로 대화를 시작해요.`)}>이 자료로 묻기</button>
        {!thumb && <span className="wc-muted" role="status">{say}</span>}
      </div>
    </States>
  );
}

/* ── 기억 관리 ── */

type Memo = { id: number; text: string; from: string };
const MEMOS: Memo[] = [
  { id: 1, text: '설명은 짧은 문장을 좋아해요', from: '12월 20일, 회의록 요약' },
  { id: 2, text: '아침에 공부하는 것을 좋아해요', from: '12월 18일, 공부 계획' },
  { id: 3, text: '일본어를 배우고 있어요', from: '12월 11일, 단어 외우기' },
];

/** 언제 어디서 기억했는지 쓴다. 하나는 바로 지우고 되돌리며, 모두 지울 때만 묻는다. */
export function AiMemory({ thumb = false }: P = {}) {
  const [on, setOn] = useState(true);
  const [list, setList] = useState(MEMOS);
  const [edit, setEdit] = useState<Memo | null>(null);
  const [gone, setGone] = useState<{ m: Memo; at: number } | null>(null);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const focus = (sel: string) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(sel)?.focus());
  const save = () => { if (edit?.text.trim()) { setList(list.map((m) => (m.id === edit.id ? { ...edit, text: edit.text.trim() } : m))); setSay('기억을 고쳤어요.'); } focus(`[data-edit="${edit?.id}"]`); setEdit(null); };
  return (
    <div className="wc ai" ref={root}>
      <label className="ai-box ai-toggle" htmlFor={id}><span className="ai-grow"><b>대화에서 기억하기</b><small>{on ? '이 기기에만 저장해요. 건강이나 돈 이야기는 말하기 전에는 기억하지 않아요.' : '새로 기억하지 않아요. 전에 기억한 것은 남아 있어요.'}</small></span><input id={id} type="checkbox" role="switch" checked={on} onChange={(e) => { setOn(e.target.checked); setSay(e.target.checked ? '다시 기억해요.' : '새로 기억하지 않아요.'); }} /></label>
      <section aria-label="기억한 것"><h4>기억한 것 {list.length}개</h4>
        {list.length ? <ul className="ai-list">{list.map((m) => <li key={m.id}>{edit?.id === m.id
          ? <form className="ai-line-form" onSubmit={(e) => { e.preventDefault(); save(); }}><input className="wc-input" autoFocus aria-label="기억 내용" value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} onKeyDown={(e) => { if (e.key === 'Escape') { setEdit(null); focus(`[data-edit="${m.id}"]`); } }} /><button className="wc-btn is-tonal" disabled={!edit.text.trim()}>저장</button></form>
          : <><div className="ai-grow"><b>{m.text}</b><small>{m.from}</small></div>
            <button className="wc-icon-btn" data-edit={m.id} aria-label={`${m.text} 고치기`} onClick={() => setEdit(m)}><Icon name="edit" size={20} /></button>
            <button className="wc-icon-btn" aria-label={`${m.text} 지우기`} onClick={() => { setGone({ m, at: list.indexOf(m) }); setList(list.filter((x) => x !== m)); setSay('기억을 하나 지웠어요.'); focus('[data-undo]'); }}><Icon name="delete" size={20} /></button></>}</li>)}</ul>
          : <p className="wc-muted">기억한 것이 없어요.</p>}
      </section>
      {gone && <div className="ai-undo"><span className="ai-grow">기억을 하나 지웠어요.</span><button data-undo className="wc-btn is-text" onClick={() => { const n = [...list]; n.splice(gone.at, 0, gone.m); setList(n); setGone(null); setSay('기억을 되돌렸어요.'); focus(`[data-edit="${gone.m.id}"]`); }}>되돌리기</button></div>}
      {ask
        ? <div className="ai-approve" data-state="wait" role="group" aria-label="모두 지우기 확인"><b>기억 {list.length}개를 모두 지울까요?</b><p>되돌릴 수 없어요.</p><div className="wc-row ai-end"><button data-no className="wc-btn is-outline" onClick={() => { setAsk(false); focus('[data-all]'); }}>그대로 두기</button><button className="wc-btn is-filled" onClick={() => { setSay(`기억 ${list.length}개를 모두 지웠어요.`); setList([]); setGone(null); setAsk(false); focus('[role="switch"]'); }}>모두 지우기</button></div></div>
        : list.length > 0 && <button data-all className="wc-btn is-outline" onClick={() => { setAsk(true); setEdit(null); focus('[data-no]'); }}>모두 지우기</button>}
      {!thumb && <span className="wc-visually-hidden" role="status">{say}</span>}
    </div>
  );
}

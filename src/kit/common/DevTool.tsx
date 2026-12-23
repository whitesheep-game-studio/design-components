import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';

/*
 * WSDS 1.13.0 개발자 도구 8종.
 * 서버·기록·오류·사람 수는 모두 지어낸 예시다. 요청을 보내거나 무엇을 올리지 않는다.
 */
type P = { thumb?: boolean };

/* ── 기록 보기 ── */

type Level = 'info' | 'warn' | 'error';
type Log = { id: number; at: string; level: Level; text: string; more?: string };
const LEVEL: Record<Level, [string, IconName]> = { info: ['정보', 'info'], warn: ['주의', 'warning'], error: ['오류', 'error'] };
const LOGS: Log[] = [
  { id: 1, at: '15:02:08', level: 'info', text: '주문 1042를 받았어요', more: 'order=1042 items=2' },
  { id: 2, at: '15:02:09', level: 'info', text: '결제 서버에 물어봐요', more: 'POST /pay token=•••••• (가린 값)' },
  { id: 3, at: '15:02:11', level: 'error', text: '결제 서버가 답하지 않아요', more: 'timeout after 2000ms · pay.ts 41번째 줄' },
  { id: 4, at: '15:02:12', level: 'warn', text: '한 번 더 물어봐요', more: 'retry=1 of 3' },
  { id: 5, at: '15:02:13', level: 'info', text: '결제를 마쳤어요', more: 'order=1042 took=640ms' },
];

/** 올려 읽으면 따라가기를 멈춘다. 비밀 값은 보이기 전에 가린다. */
export function LogViewer({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [logs, setLogs] = useState(LOGS);
  const [follow, setFollow] = useState(!thumb);
  const [seen, setSeen] = useState(LOGS.length);
  const [level, setLevel] = useState<Level | ''>('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(3);
  const [say, setSay] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const cut = demo.is('offline');
  useTick(!thumb && !cut && demo.is('normal') && logs.length < 40, 3000, () => {
    const n = logs.length + 1; const s = 13 + (n - 5) * 3;
    setLogs([...logs, { id: n, at: `15:${String(2 + Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, level: n % 7 === 0 ? 'warn' : 'info', text: n % 7 === 0 ? '답이 1초 넘게 걸렸어요' : `주문 ${1037 + n}을 받았어요`, more: `order=${1037 + n}` }]);
  });
  useEffect(() => { if (follow && box.current) { box.current.scrollTop = box.current.scrollHeight; setSeen(logs.length); } }, [follow, logs.length]);
  const list = logs.filter((l) => (!level || l.level === level) && (!q || `${l.text} ${l.more}`.includes(q)));
  const fresh = logs.length - seen;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="기록" shape="table" title="주문 서버 기록" />, offline: null, error: <LoadError what="기록을" heading="주문 서버 기록" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="주문 서버 기록" sub="때는 한국 시각(UTC+9)이에요">{!thumb && <button className="ai-chip" aria-pressed={follow} onClick={() => setFollow(!follow)}><Icon name={follow ? 'pause' : 'arrow_downward'} size={18} />{follow ? '따라가는 중' : '따라가기'}</button>}</AiHead>
        {cut && <Notice kind="offline" title="15시 2분 13초에 연결이 끊겼어요" text="다시 이어지면 빠진 때를 줄 사이에 표시해요." action="다시 잇기" onAction={demo.back} />}
        {!thumb && <><div className="ai-field"><label htmlFor={id}>기록에서 찾기</label><input id={id} className="wc-input" value={q} placeholder="예: 1042" onChange={(e) => setQ(e.target.value)} /></div><div className="ai-ways" role="group" aria-label="단계">{(['', 'info', 'warn', 'error'] as const).map((l) => <button key={l} className="ai-chip" aria-pressed={level === l} onClick={() => setLevel(l)}>{l ? LEVEL[l][0] : '모두'} {logs.filter((x) => !l || x.level === l).length}</button>)}</div></>}
        <div className="cr-log" ref={box} role="region" aria-label="기록" tabIndex={0} onScroll={(e) => { const b = e.currentTarget; const end = b.scrollHeight - b.scrollTop - b.clientHeight < 24; if (!end && follow) { setFollow(false); setSeen(logs.length); } }}>
          {list.length === 0 ? <p className="wc-muted cr-pad">찾는 기록이 없어요. 찾는 말이나 단계를 바꿔 보세요.</p> : <ol>{list.slice(0, thumb ? 4 : 99).map((l) => <li key={l.id} data-level={l.level}><button aria-expanded={open === l.id} onClick={() => { setFollow(false); setSeen(logs.length); setOpen(open === l.id ? 0 : l.id); }}><time>{l.at}</time><span className="cr-level"><Icon name={LEVEL[l.level][1]} size={16} />{LEVEL[l.level][0]}</span><span className="ai-grow">{l.text}</span></button>{open === l.id && !thumb && <div className="cr-more"><code>{l.more}</code><button className="wc-btn is-text" onClick={() => setSay('한 줄을 복사했어요. 가린 값은 가린 채예요. (예시)')}>복사</button></div>}</li>)}</ol>}
        </div>
        {!thumb && !follow && fresh > 0 && <button className="wc-btn is-tonal" onClick={() => setFollow(true)}><Icon name="arrow_downward" size={18} />새 기록 {fresh}개 보기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 코드 검토 ── */

type Row = { k: ' ' | '+' | '-'; a?: number; b?: number; t: string };
const ROWS: Row[] = [{ k: ' ', a: 12, b: 12, t: 'function total(items) {' }, { k: '-', a: 13, t: '  return items.length * price;' }, { k: '+', b: 13, t: '  const sum = add(items);' }, { k: '+', b: 14, t: '  return sum + tax(sum);' }, { k: ' ', a: 14, b: 15, t: '}' }];
const MORE: Row[] = [{ k: ' ', a: 10, b: 10, t: 'const { add, tax } = money;' }, { k: ' ', a: 11, b: 11, t: '' }];

/** 더함과 뺌을 +와 -로도 쓴다. 남은 말이 있으면 통과할 때 알린다. */
export function DiffReview({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [more, setMore] = useState(false);
  const [seen, setSeen] = useState(false);
  const [notes, setNotes] = useState([{ line: 14, text: '세금은 나라마다 다른데 여기서 정해지나요?', done: false }]);
  const [at, setAt] = useState(0);
  const [text, setText] = useState('');
  const [ok, setOk] = useState<'' | 'ask' | 'yes'>('');
  const [say, setSay] = useState('');
  const area = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const rows = more ? [...MORE, ...ROWS] : ROWS;
  const left = notes.filter((n) => !n.done).length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="바뀐 코드" shape="text" title="세금 더하기" />, error: <LoadError what="바뀐 코드를" heading="세금 더하기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="세금 더하기" sub="파일 1개 · 2줄 더함 · 1줄 뺌">{!thumb && <Mark state={ok === 'yes' ? 'ok' : undefined} icon={ok === 'yes' ? 'check' : 'chat'}>{ok === 'yes' ? '통과했어요' : `남은 말 ${left}개`}</Mark>}</AiHead>
        <section className="cr-file"><header><b className="ai-grow">cart.js</b>{!thumb && <label className="wc-row"><input type="checkbox" checked={seen} onChange={(e) => setSeen(e.target.checked)} />봤어요</label>}</header>
          {!seen && <>{!thumb && <button className="wc-btn is-text" onClick={() => setMore(!more)}><Icon name={more ? 'unfold_less' : 'unfold_more'} size={18} />{more ? '위 2줄 접기' : '위 2줄 펼치기'}</button>}<table className="cr-diff"><caption className="wc-visually-hidden">cart.js에서 바뀐 줄</caption><thead className="wc-visually-hidden"><tr><th>앞 줄</th><th>새 줄</th><th>바뀜</th><th>내용</th></tr></thead><tbody>{rows.map((r) => [<tr key={`${r.k}${r.a}${r.b}`} data-k={r.k}><td>{r.a}</td><td>{r.b && r.k === '+' && !thumb ? <button aria-label={`${r.b}번째 줄에 말 남기기`} onClick={() => { setAt(r.b!); setTimeout(() => area.current?.focus()); }}>{r.b}</button> : r.b}</td><td><span aria-hidden="true">{r.k}</span><span className="wc-visually-hidden">{r.k === '+' ? '더한 줄' : r.k === '-' ? '뺀 줄' : ''}</span></td><td><code>{r.t}</code></td></tr>,
            !thumb && notes.filter((n) => r.k !== '-' && n.line === r.b).map((n, i) => <tr key={`n${r.b}${i}`} className="is-note"><td colSpan={4}><div className="ai-box"><p><b>{n.done ? '풀었어요' : '바다'}</b><br />{n.text}</p><button className="wc-btn is-text" onClick={() => { setNotes(notes.map((x) => (x === n ? { ...x, done: !x.done } : x))); setOk(''); }}>{n.done ? '다시 열기' : '풀었어요'}</button></div></td></tr>),
            at !== 0 && r.k !== '-' && r.b === at && <tr key="form" className="is-note"><td colSpan={4}><form className="ai-field" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setNotes([...notes, { line: at, text: text.trim(), done: false }]); setSay(`${at}번째 줄에 말을 남겼어요.`); setText(''); setAt(0); setOk(''); }}><label htmlFor={id}>{at}번째 줄에 남길 말</label><textarea ref={area} id={id} className="wc-input" rows={2} value={text} onChange={(e) => setText(e.target.value)} /><div className="wc-row"><button className="wc-btn is-filled">남기기</button><button type="button" className="wc-btn is-text" onClick={() => { setAt(0); setText(''); }}>그만두기</button></div></form></td></tr>])}</tbody></table></>}</section>
        {!thumb && (ok === 'ask' ? <div className="ai-box" role="alert"><p>아직 풀지 않은 말이 {left}개 있어요. 그래도 통과할까요?</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setOk('yes'); setSay('통과했어요. (예시)'); }}>그래도 통과</button><button className="wc-btn is-text" onClick={() => setOk('')}>돌아가기</button></div></div> : <div className="wc-row"><button className="wc-btn is-filled" disabled={ok === 'yes'} onClick={() => { if (left) setOk('ask'); else { setOk('yes'); setSay('통과했어요. (예시)'); } }}>통과</button><button className="wc-btn is-outline" onClick={() => { setOk(''); setSay('고쳐 달라고 알렸어요. (예시)'); }}>고쳐 주세요</button></div>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자동 검사 ── */

type Step = { id: string; name: string; state: 'ok' | 'bad' | 'run' | 'skip' | 'wait'; time: string; why?: string; tail?: string };
const STEPS: Step[] = [{ id: 'get', name: '받아 오기', state: 'ok', time: '12초' }, { id: 'lint', name: '글자 검사', state: 'ok', time: '34초' }, { id: 'test', name: '시험', state: 'bad', time: '2분 10초', why: '412개 가운데 1개가 실패했어요: 세금을 더한 값', tail: 'cart.test.js 22번째 줄\n받은 값 1100, 바란 값 1000' }, { id: 'pack', name: '묶기', state: 'skip', time: '', why: '시험이 실패해서 하지 않았어요' }];
const STEP: Record<Step['state'], [string, IconName]> = { ok: ['통과', 'check'], bad: ['실패', 'close'], run: ['하는 중', 'sync'], skip: ['건너뜀', 'block'], wait: ['기다림', 'schedule'] };

/** 실패한 까닭을 먼저 보인다. 건너뛴 것은 통과로 세지 않는다. */
export function PipelineRun({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [steps, setSteps] = useState(STEPS);
  const [open, setOpen] = useState('test');
  const [again, setAgain] = useState(false);
  const [say, setSay] = useState('');
  const run = steps.some((s) => s.state === 'run');
  useTick(run, 1200, () => {
    const i = steps.findIndex((s) => s.state === 'run');
    const next = steps.map((s, n) => (n === i ? { ...s, state: 'ok' as const, time: s.id === 'test' ? '2분 4초' : s.id === 'pack' ? '48초' : s.time, why: s.id === 'test' && again ? '두 번째에 통과했어요' : undefined, tail: undefined } : n === i + 1 ? { ...s, state: 'run' as const, why: undefined } : s));
    setSteps(next);
    if (i === steps.length - 1) setSay('자동 검사를 모두 통과했어요.');
  });
  const start = (all: boolean) => { const from = all ? 0 : steps.findIndex((s) => s.state === 'bad' || s.state === 'skip'); setAgain(!all); setSteps(steps.map((s, i) => (i < from ? s : { ...s, state: i === from ? 'run' : 'wait', time: all && i < 2 ? s.time : '', why: undefined, tail: undefined }))); setSay(all ? '처음부터 다시 해요.' : '실패한 시험부터 다시 해요.'); };
  const stop = () => { setSteps(steps.map((s) => (s.state === 'run' || s.state === 'wait' ? { ...s, state: 'skip', why: '사람이 멈췄어요' } : s))); setSay('멈췄어요.'); };
  const bad = steps.find((s) => s.state === 'bad');
  const passed = steps.filter((s) => s.state === 'ok').length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="자동 검사" title="자동 검사" />, empty: <Message heading="자동 검사" icon="checklist" title="아직 돌린 검사가 없어요" text="코드를 올리면 저절로 시작해요." /> }}>
      <div className="wc ai">
        <AiHead title={run ? '자동 검사를 하고 있어요' : bad ? '시험에서 실패했어요' : passed === 4 ? '모두 통과했어요' : '검사를 멈췄어요'} sub={`세금 더하기 · 하늘 · 10분 전 · 4개 가운데 ${passed}개 통과`} />
        <ol className="ai-steps cr-pipe">{steps.map((s) => <li key={s.id} data-state={s.state === 'ok' ? 'done' : s.state === 'run' ? 'now' : s.state === 'bad' ? 'bad' : 'next'}><i><Icon name={STEP[s.state][1]} size={16} /></i><div className="ai-grow"><p className="tw-top"><b className="ai-grow">{s.name}</b><span>{STEP[s.state][0]}{s.time && ` · ${s.time}`}</span></p>{s.why && <p className={s.state === 'bad' ? 'cr-bad' : 'wc-muted'}>{s.why}</p>}{s.tail && !thumb && <><button className="wc-btn is-text" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? '' : s.id)}>{open === s.id ? '기록 접기' : '기록 끝부분 보기'}</button>{open === s.id && <pre className="cr-code" tabIndex={0} role="region" aria-label={`${s.name} 기록 끝부분`}>{s.tail}</pre>}</>}</div></li>)}</ol>
        {!thumb && <div className="wc-row">{run ? <button className="wc-btn is-outline" onClick={stop}>멈추기</button> : <>{passed < 4 && <button className="wc-btn is-filled" onClick={() => start(false)}>실패한 것부터 다시</button>}<button className="wc-btn is-outline" onClick={() => start(true)}>처음부터 다시</button></>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 새 판 올리기 ── */

/** 실제로 쓰는 곳은 한 번 더 묻는다. 되돌릴 판을 버튼에 쓴다. */
export function DeployPanel({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [ask, setAsk] = useState(false);
  const [pct, setPct] = useState(0);
  const [live, setLive] = useState('2.4.1');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const lock = demo.is('failed');
  const up = () => { setAsk(false); setPct(10); setSay('실제 서비스의 10%에 2.5.0판을 올렸어요. 오류를 살펴보고 있어요.'); };
  const more = () => { if (pct === 10) { setPct(50); setSay('50%로 늘렸어요.'); } else { setPct(0); setLive('2.5.0'); setSay('모두에게 2.5.0판을 올렸어요.'); } };
  const back = () => { setPct(0); setLive('2.4.1'); setSay('2.4.1판으로 되돌렸어요.'); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="나간 판" title="새 판 올리기" />, failed: null }}>
      <div className="wc ai">
        <AiHead title="새 판 올리기" sub="올릴 판 2.5.0 · 바뀐 것 6가지" />
        {lock && <Notice title="지금은 올릴 수 없어요" text="시험 1개가 실패했어요. 고친 뒤 다시 검사해 주세요." action="실패한 시험 보기" onAction={demo.back} />}
        <section className="ai-answer"><div className="tw-top"><div className="ai-grow"><h4 className="cr-name">시험하는 곳</h4><small>2.5.0판 · 오늘 오전 11시부터</small></div><Mark state="ok" icon="check">확인했어요</Mark></div></section>
        <section className="ai-answer cr-live"><div className="tw-top"><div className="ai-grow"><h4 className="cr-name">실제 서비스</h4><small>{live}판{pct ? ` · ${pct}%는 2.5.0판` : live === '2.4.1' ? ' · 어제 오후 3시부터' : ' · 방금부터'}</small></div><Mark state={pct ? 'warn' : live === '2.5.0' ? 'ok' : undefined} icon={pct ? 'sync' : live === '2.5.0' ? 'check' : 'public'}>{pct ? '나누어 올리는 중' : live === '2.5.0' ? '가장 새 판' : '한 판 뒤예요'}</Mark></div>
          {pct > 0 && <><div className="ai-meter cr-meter" role="progressbar" aria-label="2.5.0판을 받은 비율" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><i style={{ width: `${pct}%` }} /></div><dl className="ai-facts"><dt>오류</dt><dd>0.2% · 앞 판과 같아요</dd><dt>답하는 시간</dt><dd>180ms · 앞 판보다 10ms 빨라요</dd></dl></>}
          {!thumb && (ask ? <div className="ai-box"><h4 ref={title} tabIndex={-1}>실제 서비스에 2.5.0판을 올릴까요?</h4><ul className="tw-rules"><li>세금을 더한 값이 장바구니에 보여요</li><li>자료 모양은 바뀌지 않아서 되돌릴 수 있어요</li><li>먼저 10%, 약 1,200명에게만 나가요</li></ul><div className="wc-row"><button className="wc-btn is-filled" onClick={up}>실제 서비스 10%에 올리기</button><button className="wc-btn is-text" onClick={() => setAsk(false)}>그만두기</button></div></div> : <div className="wc-row">{pct ? <button className="wc-btn is-filled" onClick={more}>{pct === 10 ? '50%로 늘리기' : '모두에게 올리기'}</button> : live === '2.4.1' && <button className="wc-btn is-filled" disabled={lock} onClick={() => { setAsk(true); setTimeout(() => title.current?.focus()); }}>2.5.0판 올리기</button>}{(pct > 0 || live === '2.5.0') && <button className="wc-btn is-outline" onClick={back}><Icon name="undo" size={18} />2.4.1판으로 되돌리기</button>}</div>)}</section>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 요청 보내 보기 ── */

const MEAN: Record<number, [string, 'ok' | 'warn' | 'bad']> = { 200: ['잘 됐어요', 'ok'], 204: ['지웠어요', 'ok'], 404: ['찾는 것이 없어요', 'warn'], 500: ['서버에 문제가 있어요', 'bad'] };

/** 상태 숫자의 뜻을 함께 쓴다. 열쇠는 이름으로만 고른다. */
export function ApiTester({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [how, setHow] = useState('GET');
  const [path, setPath] = useState('/orders/1042');
  const [where, setWhere] = useState('시험하는 곳');
  const [body, setBody] = useState('{\n  "count": 2\n}');
  const [bad, setBad] = useState('');
  const [busy, setBusy] = useState(false);
  const [ask, setAsk] = useState(false);
  const [res, setRes] = useState<{ code: number; text: string; ms: number } | null>(thumb ? { code: 200, text: '{ "id": 1042, "total": 12000 }', ms: 84 } : null);
  const timer = useRef(0);
  const id = useId();
  useEffect(() => () => clearTimeout(timer.current), []);
  const send = (sure = false) => {
    if (!path.startsWith('/')) { setBad('주소는 /로 시작해요. 예: /orders/1042'); document.getElementById(`${id}p`)?.focus(); return; }
    if (how !== 'GET' && how !== 'DELETE') { try { JSON.parse(body); } catch { setBad('보낼 글의 모양이 틀렸어요. 따옴표와 쉼표를 확인해 주세요.'); document.getElementById(`${id}b`)?.focus(); return; } }
    if (where === '실제 서비스' && how !== 'GET' && !sure) { setAsk(true); return; }
    setAsk(false); setBad(''); setRes(null); setBusy(true);
    timer.current = window.setTimeout(() => { setBusy(false); setRes(!path.includes('1042') ? { code: 404, text: '{ "error": "not_found" }', ms: 61 } : how === 'DELETE' ? { code: 204, text: '', ms: 97 } : { code: 200, text: `{\n  "id": 1042,\n  "total": 12000,\n  "count": ${how === 'GET' ? 1 : (JSON.parse(body).count ?? 1)}\n}`, ms: 84 }); }, 700);
  };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <AiHead title="요청 보내 보기" sub="예시라 실제로 보내지 않아요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="요청은 적어 둘 수 있어요. 이어지면 보낼 수 있어요." />}
        {demo.is('failed') && <Notice title="10초 동안 답이 없어서 멈췄어요" text="서버가 켜져 있는지 보고 다시 보내 주세요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        <div className="cr-req"><div className="ai-field"><label htmlFor={`${id}m`}>방법</label><select id={`${id}m`} className="ws-select" value={how} onChange={(e) => { setHow(e.target.value); setAsk(false); }}>{[['GET', '읽기'], ['POST', '만들기'], ['PATCH', '고치기'], ['DELETE', '지우기']].map(([v, n]) => <option key={v} value={v}>{v} {n}</option>)}</select></div><div className="ai-field"><label htmlFor={`${id}p`}>주소</label><input id={`${id}p`} className="wc-input cr-mono" value={path} spellCheck={false} aria-invalid={bad.startsWith('주소') || undefined} aria-describedby={`${id}e`} onChange={(e) => { setPath(e.target.value); setBad(''); }} /></div></div>
        {!thumb && <><div className="tw-pair"><div className="ai-field"><label htmlFor={`${id}w`}>곳</label><select id={`${id}w`} className="ws-select" value={where} onChange={(e) => { setWhere(e.target.value); setAsk(false); }}><option>시험하는 곳</option><option>실제 서비스</option></select></div><div className="ai-field"><label htmlFor={`${id}k`}>열쇠</label><select id={`${id}k`} className="ws-select" defaultValue="시험용 열쇠"><option>시험용 열쇠</option><option>읽기만 하는 열쇠</option></select></div></div>
          {how !== 'GET' && how !== 'DELETE' && <div className="ai-field"><label htmlFor={`${id}b`}>보낼 글 (JSON)</label><textarea id={`${id}b`} className="wc-input cr-mono" rows={3} spellCheck={false} value={body} aria-invalid={bad.startsWith('보낼') || undefined} aria-describedby={`${id}e`} onChange={(e) => { setBody(e.target.value); setBad(''); }} /></div>}
          <span id={`${id}e`} className="wc-error" role="alert">{bad}</span>
          {ask ? <div className="ai-box" role="alert"><p><b>실제 서비스의 자료를 바꿔요</b><small>{how} {path}</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => send(true)}>실제 서비스에 보내기</button><button className="wc-btn is-text" onClick={() => setAsk(false)}>그만두기</button></div></div> : <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline') || busy} onClick={() => send()}>{busy ? '기다리는 중' : '보내기'}</button>{busy && <button className="wc-btn is-outline" onClick={() => { clearTimeout(timer.current); setBusy(false); }}>멈추기</button>}</div>}</>}
        <span className="wc-visually-hidden" role="status">{res ? `${res.code} ${MEAN[res.code][0]}, ${res.ms}밀리초` : busy ? '보내는 중' : ''}</span>
        {res && <section className="ai-answer"><div className="tw-top"><h4 className="ai-grow">답</h4><Mark state={MEAN[res.code][1]} icon={MEAN[res.code][1] === 'ok' ? 'check' : 'priority_high'}>{`${res.code} ${MEAN[res.code][0]}`}</Mark></div><p className="wc-muted">{res.ms}ms · {res.text.length}바이트</p>{res.text && <pre className="cr-code" tabIndex={0} role="region" aria-label="답의 글">{res.text}</pre>}</section>}
      </div>
    </States>
  );
}

/* ── 자료 펼쳐 보기 ── */

const DATA = { id: 1042, code: '1042', paid: true, memo: null, buyer: { name: '김하늘', city: '별빛시' }, items: [{ name: '검은 펜', price: 1200, count: 2 }, { name: '공책', price: 3000, count: 1 }] };
type Node = { path: string; key: string; value: unknown; deep: number; kids: number };
const isBox = (v: unknown): v is object => typeof v === 'object' && v !== null;
const flat = (v: unknown, path: string, key: string, deep: number): Node[] => [{ path, key, value: v, deep, kids: isBox(v) ? Object.keys(v).length : 0 }, ...(isBox(v) ? Object.entries(v).flatMap(([k, x]) => flat(x, Array.isArray(v) ? `${path}[${k}]` : path ? `${path}.${k}` : k, k, deep + 1)) : [])];
const TREE = flat(DATA, '', '주문', 0);
const typeOf = (v: unknown) => (v === null ? '비어 있음' : Array.isArray(v) ? '목록' : ({ string: '글', number: '숫자', boolean: '참·거짓', object: '묶음' } as Record<string, string>)[typeof v]);

/** 접힌 것의 수를 쓴다. 글 "12"와 숫자 12를 다르게 보인다. */
export function JsonViewer({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState(['', 'buyer']);
  const [at, setAt] = useState('');
  const [q, setQ] = useState('');
  const [n, setN] = useState(0);
  const [say, setSay] = useState('');
  const box = useRef<HTMLUListElement>(null);
  const id = useId();
  const up = (p: string) => p.replace(/(\.[^.[]+|\[\d+\]|^[^.[]+)$/, '');
  const shown = TREE.filter((t) => { let p = t.path; while (p) { p = up(p); if (!open.includes(p)) return false; } return true; });
  const hits = q ? TREE.filter((t) => t.key.includes(q) || (!isBox(t.value) && String(t.value).includes(q))) : [];
  const show = (p: string) => { const need: string[] = []; let x = p; while (x) { x = up(x); need.push(x); } setOpen([...new Set([...open, ...need])]); setAt(p); };
  const go = (i: number) => { if (!hits.length) return; const k = (i + hits.length) % hits.length; setN(k); show(hits[k].path); };
  const flip = (t: Node) => { setAt(t.path); if (t.kids) setOpen(open.includes(t.path) ? open.filter((x) => x !== t.path) : [...open, t.path]); };
  const focus = (p: string) => { setAt(p); setTimeout(() => box.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()); };
  const key = (e: KeyboardEvent) => {
    const i = shown.findIndex((t) => t.path === at); const t = shown[i];
    if (!t) return;
    const isOpen = open.includes(t.path);
    if (e.key === 'ArrowDown' && shown[i + 1]) focus(shown[i + 1].path);
    else if (e.key === 'ArrowUp' && shown[i - 1]) focus(shown[i - 1].path);
    else if (e.key === 'ArrowRight' && t.kids) { if (isOpen) focus(shown[i + 1].path); else flip(t); }
    else if (e.key === 'ArrowLeft') { if (t.kids && isOpen) flip(t); else if (t.path) focus(up(t.path)); }
    else if (e.key === 'Enter' || e.key === ' ') flip(t);
    else return;
    e.preventDefault();
  };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="자료" shape="text" title="주문 자료" />, error: <Message heading="주문 자료" icon="data_object" title="자료의 모양이 틀렸어요" text="7번째 줄에 쉼표가 하나 빠졌어요. 원래 글은 그대로 볼 수 있어요." action="원래 글 보기" onAction={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="주문 자료" sub={at ? `지금 자리: ${at}` : '항목을 고르면 자리를 보여요'} />
        {!thumb && <form className="ai-field" role="search" onSubmit={(e) => { e.preventDefault(); go(n + 1); }}><label htmlFor={id}>이름이나 값 찾기</label><div className="tw-add"><input id={id} className="wc-input" value={q} placeholder="예: price" onChange={(e) => { setQ(e.target.value); setN(-1); }} /><button className="wc-btn is-tonal" disabled={!hits.length}>다음</button></div><span className="wc-muted" role="status">{q && (hits.length ? `${hits.length}곳${n >= 0 ? ` 가운데 ${n + 1}번째` : '이 있어요'}` : '찾는 것이 없어요')}</span></form>}
        <ul className="cr-tree" role="tree" aria-label="주문 자료" ref={box} onKeyDown={key}>{shown.slice(0, thumb ? 6 : 99).map((t) => { const o = open.includes(t.path); const hit = hits.some((h) => h.path === t.path); return <li key={t.path} role="treeitem" aria-level={t.deep + 1} aria-expanded={t.kids ? o : undefined} aria-selected={at === t.path} tabIndex={at === t.path ? 0 : -1} data-hit={hit || undefined} style={{ paddingLeft: 8 + t.deep * 20 }} onClick={() => flip(t)} aria-label={`${t.key}, ${typeOf(t.value)}${t.kids ? ` ${t.kids}개` : t.value === null ? '' : ` ${String(t.value)}`}`}>
          <span className="cr-twist">{t.kids > 0 && <Icon name={o ? 'keyboard_arrow_down' : 'chevron_right'} size={20} />}</span><b>{t.key}</b>{t.kids ? <small>{typeOf(t.value)} · {t.kids}개</small> : <span className="cr-val" data-kind={t.value === null ? 'null' : typeof t.value}>{t.value === null ? '비어 있음' : typeof t.value === 'string' ? `"${t.value}"` : String(t.value)}</span>}</li>; })}</ul>
        {!thumb && <div className="wc-row"><button className="wc-btn is-outline" disabled={!at} onClick={() => setSay(`${josa(at, '을/를')} 복사했어요. (예시)`)}>자리 복사</button><button className="wc-btn is-text" onClick={() => setOpen(TREE.filter((t) => t.kids).map((t) => t.path))}>모두 펴기</button><button className="wc-btn is-text" onClick={() => { setOpen(['']); setAt(''); }}>모두 접기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 오류 묶음 ── */

type Err = { id: string; name: string; at: string; who: number; times: number; since: string; state: 'new' | 'back' | 'on'; bars: number[] };
const ERRS: Err[] = [
  { id: 'cart', name: '장바구니 값이 비어 있어요', at: 'cart.js 14번째 줄', who: 64, times: 71, since: '2.4.0판에서 다시', state: 'back', bars: [0, 0, 0, 0, 2, 5, 9] },
  { id: 'pay', name: '결제 서버가 답하지 않아요', at: 'pay.js 41번째 줄', who: 128, times: 340, since: '2.4.1판부터', state: 'new', bars: [0, 0, 1, 1, 4, 8, 12] },
  { id: 'img', name: '그림을 불러오지 못해요', at: 'photo.js 8번째 줄', who: 21, times: 960, since: '2.1.0판부터', state: 'on', bars: [6, 5, 7, 6, 5, 6, 6] },
];
const ERR: Record<Err['state'], [string, IconName, 'warn' | 'bad' | undefined]> = { new: ['새로 나타남', 'fiber_new', 'warn'], back: ['다시 나타남', 'replay', 'bad'], on: ['이어짐', 'trending_flat', undefined] };

/** 횟수가 아니라 겪은 사람 수로 세운다. 다시 나타난 것은 맨 위에 둔다. */
export function ErrorGroup({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<Record<string, string>>({});
  const [mine, setMine] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const list = [...ERRS].sort((a, b) => Number(b.state === 'back') - Number(a.state === 'back') || b.who - a.who).filter((e) => !done[e.id]);
  const put = (e: Err, w: string) => { setDone({ ...done, [e.id]: w }); setSay(w === '풀림' ? `${josa(e.name, '을/를')} 풀었다고 적었어요. 다시 나면 맨 위에 보여요.` : `${josa(e.name, '을/를')} 내일 오전 9시까지 미뤘어요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="오류" title="오늘의 오류" />, empty: <Message heading="오늘의 오류" icon="task_alt" title="오늘 새로 난 오류가 없어요" text="마지막 오류는 12월 21일에 풀었어요." />, error: <LoadError what="오류를" heading="오늘의 오류" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="오늘의 오류" sub="겪은 사람이 많은 순서 · 이레 동안의 흐름" />
        {list.length === 0 ? <Message icon="task_alt" title="살펴볼 오류가 없어요" text="미룬 것은 내일 오전 9시에 다시 보여요." action="처음부터 보기" onAction={() => setDone({})} /> : <ul className="tw-cards">{list.slice(0, thumb ? 2 : 3).map((e) => <li key={e.id}><article className="ai-answer" aria-label={e.name}>
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{e.name}</h4><small>{e.at} · {e.since}</small></div><Mark state={ERR[e.state][2]} icon={ERR[e.state][1]}>{ERR[e.state][0]}</Mark></div>
          <div className="cr-row"><p className="ai-grow"><strong className="tw-price">{e.who}명</strong><small>{e.times}번 · 마지막은 4분 전</small></p><svg className="cr-bars" viewBox="0 0 98 40" role="img" aria-label={e.state === 'on' ? '이레 동안 비슷해요' : '사흘 전부터 늘고 있어요'}>{e.bars.map((b, i) => <rect key={i} x={i * 14} y={39 - b * 3} width="10" height={b * 3 + 1} />)}</svg></div>
          {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" aria-pressed={mine.includes(e.id)} aria-label={`${e.name} 내가 맡기`} onClick={() => setMine(mine.includes(e.id) ? mine.filter((x) => x !== e.id) : [...mine, e.id])}>{mine.includes(e.id) ? '내가 맡음' : '내가 맡기'}</button><button className="wc-btn is-outline" aria-label={`${e.name} 풀었어요`} onClick={() => put(e, '풀림')}>풀었어요</button><button className="wc-btn is-text" aria-label={`${e.name} 내일까지 미루기`} onClick={() => put(e, '미룸')}>내일까지 미루기</button></div>}
        </article></li>)}</ul>}
        {!thumb && Object.keys(done).length > 0 && list.length > 0 && <button className="wc-btn is-text" onClick={() => { setDone({}); setSay('되돌렸어요.'); }}>되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 기능 켜고 끄기 ── */

const ALL = 12000;

/** 켤 때는 몇 사람이 달라지는지 보이고 묻는다. 끌 때는 바로 끈다. */
export function FeatureFlag({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [test, setTest] = useState(true);
  const [pct, setPct] = useState(10);
  const [want, setWant] = useState(10);
  const [was, setWas] = useState<number | null>(null);
  const [log, setLog] = useState([['12월 22일 오후 5시', '하늘', '0%에서 10%로 · 먼저 살펴보려고']]);
  const [say, setSay] = useState('');
  const id = useId();
  const people = (p: number) => `약 ${((ALL * p) / 100).toLocaleString('ko-KR')}명`;
  const save = (p: number, why: string) => { setLog([['방금', '나', `${pct}%에서 ${p}%로 · ${why}`], ...log]); setWas(p === 0 ? pct : null); setPct(p); setWant(p); setSay(p === 0 ? '실제 서비스에서 바로 껐어요.' : `${p}%, ${people(p)}에게 켰어요.`); };
  const locked = demo.is('readonly');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="기능" title="새 장바구니" />, failed: null, readonly: null }}>
      <div className="wc ai">
        <AiHead title="새 장바구니" sub="세금을 더한 값을 장바구니에 보여요 · 하늘이 맡음" />
        {demo.is('failed') && <Notice title="바꾸지 못했어요" text={`실제 서비스는 ${pct}% 그대로예요.`} action="다시 해 보기" onAction={demo.back} />}
        {locked && <Notice kind="info" title="보기만 할 수 있어요" text="실제 서비스는 맡은 사람만 바꿔요. 하늘에게 부탁하세요." />}
        <label className="ai-answer cr-switch"><span className="ai-grow"><b>시험하는 곳</b><small>{test ? '모두에게 켜짐' : '꺼짐'}</small></span><input type="checkbox" role="switch" aria-label="시험하는 곳에서 새 장바구니" checked={test} disabled={locked} onChange={(e) => { setTest(e.target.checked); setSay(e.target.checked ? '시험하는 곳에서 켰어요.' : '시험하는 곳에서 껐어요.'); }} /></label>
        <section className="ai-answer cr-live"><div className="tw-top"><div className="ai-grow"><h4 className="cr-name">실제 서비스</h4><small>{pct ? `${pct}%, ${people(pct)}에게 켜짐` : '꺼짐'}</small></div>{!thumb && pct > 0 && <button className="wc-btn is-outline" disabled={locked} onClick={() => save(0, '바로 끔')}>바로 끄기</button>}</div>
          <div className="cr-dial"><div className="tw-top"><label htmlFor={id} className="ai-grow">켤 사람</label><output htmlFor={id}>{want}%</output></div><input id={id} type="range" className="cr-range" min={0} max={100} step={5} value={want} disabled={locked} aria-valuetext={`${want}%, ${people(want)}`} onChange={(e) => setWant(Number(e.target.value))} /></div>
          {!thumb && want !== pct && <div className="ai-box"><p><b>{people(Math.abs(want - pct))}이 달라져요</b><small>{want > pct ? '이미 켜진 사람은 그대로예요.' : '줄인 만큼 새 장바구니가 사라져요.'}</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => save(want, want > pct ? '더 살펴보려고' : '줄임')}>실제 서비스를 {want}%로 바꾸기</button><button className="wc-btn is-text" onClick={() => setWant(pct)}>그만두기</button></div></div>}
          {!thumb && was !== null && pct === 0 && <button className="wc-btn is-text" onClick={() => save(was, '되돌림')}>{was}%로 되돌리기</button>}</section>
        {!thumb && <><p className="ai-warn"><Icon name="schedule" size={18} />1월 15일까지 모두에게 켜고 이 스위치를 치우기로 했어요.</p><section><h4>바꾼 기록</h4><ul className="ai-list">{log.slice(0, 4).map((l, i) => <li key={i}><span className="ai-grow"><b>{l[2]}</b><small>{l[0]} · {l[1]}</small></span></li>)}</ul></section></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

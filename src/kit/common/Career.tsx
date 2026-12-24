import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useBorrow, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';

/*
 * WSDS 1.16.0 채용·구직 8종.
 * 회사·사람·급여는 모두 지어낸 예시다. 지원하거나 평가를 보내지 않는다.
 * 지원자를 점수로 줄 세우지 않고, 나이·사진·사는 곳처럼 일과 상관없는 것은 묻지 않는다.
 */
type P = { thumb?: boolean };

/* ── 채용 공고 ── */

export type Job = { id: string; role: string; firm: string; pay: string; place: string; hours: string; kind: string; until: string; left: number; do: string[] };
const JOBS: Job[] = [
  { id: 'web', role: '웹 화면 개발자', firm: '별빛상사', pay: '한 해 4,200만~5,000만원', place: '새벽시, 일주일에 이틀 집에서', hours: '평일 오전 10시~오후 7시', kind: '정규직, 수습 3달', until: '12월 31일 밤 11시 59분', left: 7, do: ['주문 화면을 만들고 고쳐요', '느린 화면을 찾아 빠르게 해요'] },
  { id: 'cs', role: '고객 상담', firm: '달무리상사', pay: '', place: '은하시', hours: '토요일도 일해요, 하루 8시간', kind: '1년 계약', until: '12월 24일 오후 6시', left: 0, do: ['전화와 채팅으로 물음에 답해요'] },
  { id: 'shop', role: '가게 관리', firm: '구름마트', pay: '한 시간 13,000원', place: '새벽시', hours: '평일 오후 1시~6시', kind: '정규직', until: '12월 20일', left: -1, do: ['물건을 채우고 정리해요'] },
];

/** 급여와 일하는 때를 이름 바로 아래에 둔다. 안 적힌 것은 빈칸으로 두지 않고 안 적혔다고 쓴다. */
export function JobPost({ thumb = false, jobs = JOBS, onApply }: P & { jobs?: Job[]; onApply?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [saved, setSaved] = useState<string[]>([]);
  const [asked, setAsked] = useState<string[]>([]);
  const [open, setOpen] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const off = demo.is('offline');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="채용 공고" title="채용 공고" />, empty: <Message icon="work" heading="채용 공고" title="맞는 공고가 없어요" text="지역이나 일하는 때를 넓혀 보세요." action="모두 보기" onAction={demo.back} />, offline: null, error: <LoadError what="채용 공고를" heading="채용 공고" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="채용 공고" />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시에 받은 공고예요. 그 사이 끝났을 수 있어요." />}
        <ul className="tw-cards">{jobs.slice(0, thumb ? 1 : undefined).map((j) => { const end = j.left < 0; return <li key={j.id}><article className="ai-answer" aria-labelledby={`${id}${j.id}`}>
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name" id={`${id}${j.id}`}>{j.role}</h4><small>{j.firm} · {j.kind}</small></div>{!thumb && <button className="wc-icon-btn" aria-pressed={saved.includes(j.id)} aria-label={`${j.firm} ${j.role} 저장`} onClick={() => { const on = saved.includes(j.id); setSaved(on ? saved.filter((x) => x !== j.id) : [...saved, j.id]); setSay(on ? '저장을 풀었어요.' : '저장했어요.'); }}><Icon name="bookmark" size={22} filled={saved.includes(j.id)} /></button>}</div>
          <dl className="fa-facts"><div><dt>급여</dt><dd>{j.pay ? <b>{j.pay}</b> : <span className="cr-warn">안 적혀 있어요</span>}</dd></div><div><dt>일하는 때</dt><dd>{j.hours}</dd></div><div><dt>곳</dt><dd>{j.place}</dd></div></dl>
          <Mark state={end ? undefined : j.left === 0 ? 'warn' : 'ok'} icon={end ? 'event_busy' : 'schedule'}>{end ? `${j.until}에 끝났어요` : j.left === 0 ? `오늘 ${j.until.split(' ').slice(2).join(' ')}까지` : `${j.until}까지, ${j.left}일 남음`}</Mark>
          {open === j.id && <div className="ai-box"><b>하는 일</b><ul className="tw-rules">{j.do.map((d) => <li key={d}>{d}</li>)}</ul></div>}
          {!thumb && <div className="wc-row">{!end && <button className="wc-btn is-filled" disabled={off} aria-label={`${j.firm} ${j.role} 지원하기`} onClick={() => { setSay(`${j.firm} 지원서를 열어요. (예시)`); onApply?.(j.id); }}>지원하기</button>}<button className="wc-btn is-outline" aria-expanded={open === j.id} aria-label={`${j.firm} ${j.role} 하는 일`} onClick={() => setOpen(open === j.id ? '' : j.id)}>하는 일</button>{!j.pay && !end && <button className="wc-btn is-text" disabled={off || asked.includes(j.id)} onClick={() => { setAsked([...asked, j.id]); setSay(`${j.firm}에 급여를 물어봤어요. 이름은 알리지 않았어요. (예시)`); }}>{asked.includes(j.id) ? '급여를 물어봤어요' : '이름 없이 급여 묻기'}</button>}</div>}
        </article></li>; })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 맞는 점 보기 ── */

export type Need = { id: string; name: string; must: boolean; mine: 'yes' | 'part' | 'no'; proof: string };
const NEEDS: Need[] = [
  { id: 'react', name: '화면을 만든 경험 2년', must: true, mine: 'yes', proof: '바다소프트에서 3년 일했어요' },
  { id: 'type', name: '타입스크립트', must: true, mine: 'yes', proof: '주문 화면을 이것으로 만들었어요' },
  { id: 'a11y', name: '접근성 점검', must: true, mine: 'part', proof: '화면낭독기로 두 번 점검해 봤어요' },
  { id: 'test', name: '시험 코드 쓰기', must: false, mine: 'no', proof: '' },
  { id: 'eng', name: '영어로 글 쓰기', must: false, mine: 'yes', proof: '도움말을 영어로 썼어요' },
];
const HAVE = { yes: ['해 봤어요', 'ok', 'check'], part: ['조금 해 봤어요', 'warn', 'remove'], no: ['아직이에요', undefined, 'close'] } as const;

/** 몇 퍼센트 맞는지로 겁주지 않고, 꼭 필요한 것 가운데 몇 가지인지와 근거를 보인다. */
export function SkillMatch({ thumb = false, needs = NEEDS }: P & { needs?: Need[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(needs);
  const [say, setSay] = useState('');
  const id = useId();
  const must = list.filter((n) => n.must);
  const have = must.filter((n) => n.mine !== 'no').length;
  const part = must.filter((n) => n.mine === 'part').length;
  const miss = must.filter((n) => n.mine === 'no');
  const next = { yes: 'part', part: 'no', no: 'yes' } as const;
  const rows = (group: Need[], name: string) => <div><h4 id={`${id}${name}`}>{name}</h4><ul className="ai-list" aria-labelledby={`${id}${name}`}>{group.map((n) => <li key={n.id}><span className="ai-grow"><b>{n.name}</b><small>{n.mine === 'no' ? '비슷한 일을 해 봤다면 바꿔 보세요' : n.proof || '어디서 해 봤는지 적으면 더 좋아요'}</small></span>{thumb ? <Mark state={HAVE[n.mine][1]} icon={HAVE[n.mine][2]}>{HAVE[n.mine][0]}</Mark> : <button className="wc-btn is-outline fa-have" aria-label={`${n.name}: ${HAVE[n.mine][0]}. 눌러서 바꾸기`} onClick={() => { const to = next[n.mine]; setList(list.map((x) => (x.id === n.id ? { ...x, mine: to } : x))); setSay(`${josa(n.name, '을/를')} "${HAVE[to][0]}"${josa(HAVE[to][0], '으로/로').slice(HAVE[to][0].length)} 바꿨어요.`); }}><Icon name={HAVE[n.mine][2]} size={18} />{HAVE[n.mine][0]}</button>}</li>)}</ul></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="조건" title="나와 맞는 점" />, empty: <Message icon="badge" heading="나와 맞는 점" title="견줄 이력서가 없어요" text="해 본 일을 하나만 적어도 맞는 점을 볼 수 있어요." action="예시로 보기" onAction={demo.back} />, error: <LoadError what="조건을" heading="나와 맞는 점" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="나와 맞는 점" sub="별빛상사 · 웹 화면 개발자" />
        <div className="ai-box" role="status"><p><b>꼭 필요한 {must.length}가지 가운데 {have}가지를 해 봤어요</b><small>{part > 0 && `조금 해 본 ${part}가지를 넣어 셌어요. `}{miss.length ? `${miss.map((m) => m.name).join(', ')}은 아직이에요. 모두 갖추지 않아도 지원할 수 있어요.`.replace(/(.*?)은 아직/, (_, w: string) => `${josa(w, '은/는')} 아직`) : '지원서에 아래 근거를 함께 쓰면 좋아요.'}</small></p></div>
        {rows(must, '꼭 필요해요')}
        {!thumb && rows(list.filter((n) => !n.must), '있으면 좋아요')}
        {!thumb && <p className="wc-muted">나만 보는 화면이에요. 회사에는 보내지 않아요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 이력서 쓰기 ── */

export type Career = { id: string; firm: string; role: string; from: string; to: string; did: string };
const CAREER: Career[] = [{ id: 'a', firm: '바다소프트', role: '웹 화면 개발', from: '2023-03', to: '', did: '주문 화면을 새로 만들어 주문에 걸리는 시간을 줄였어요.' }, { id: 'b', firm: '솔바람', role: '도움말 쓰기', from: '2021-06', to: '2023-01', did: '도움말 40개를 쉬운 말로 고쳤어요.' }];
const month = (m: string) => (m ? `${m.slice(0, 4)}년 ${Number(m.slice(5))}월` : '지금');

/** 한 번에 한 가지 일만 고친다. 주민등록번호처럼 쓰지 말아야 할 것을 알린다. */
export function ResumeBuilder({ thumb = false, items = CAREER, onSave }: P & { items?: Career[]; onSave?: (c: Career[]) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(items);
  const [edit, setEdit] = useState<Career | null>(null);
  const [tried, setTried] = useState(false);
  const [gone, setGone] = useState<{ was: Career[]; name: string } | null>(null);
  const [say, setSay] = useState('');
  const head = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const open = (c: Career) => { setEdit(c); setTried(false); setSay(''); setTimeout(() => document.getElementById(`${id}firm`)?.focus()); };
  const shut = (t: string) => { setEdit(null); setSay(t); setTimeout(() => head.current?.focus()); };
  const wrong = edit && edit.to && edit.from && edit.to < edit.from;
  /** 사람이 쓴 칸만 본다. 날짜나 줄 번호의 숫자는 주민등록번호로 치지 않는다. */
  const secret = edit && [edit.firm, edit.role, edit.did].some((t) => /(?<!\d)\d{6}\s*-?\s*[1-8]\d{6}(?!\d)/.test(t));
  const bad = edit ? { firm: !edit.firm.trim(), role: !edit.role.trim(), from: !edit.from } : { firm: false, role: false, from: false };
  const save = () => {
    if (!edit) return;
    setTried(true);
    const first = (['firm', 'role', 'from'] as const).find((k) => bad[k]);
    if (first) { document.getElementById(`${id}${first}`)?.focus(); return; }
    if (wrong) { document.getElementById(`${id}to`)?.focus(); return; }
    if (secret) return;
    const next = [...list.filter((c) => c.id !== edit.id), edit].sort((a, b) => (b.to || '9').localeCompare(a.to || '9') || b.from.localeCompare(a.from));
    setList(next); setGone(null); onSave?.(next); shut(`${josa(edit.firm, '을/를')} 이 기기에 저장했어요.`);
  };
  const field = (k: 'firm' | 'role', label: string, miss: string) => <div className="ai-field"><label htmlFor={`${id}${k}`}>{label}</label><input id={`${id}${k}`} className="wc-input" value={edit![k]} aria-invalid={(tried && bad[k]) || undefined} aria-describedby={tried && bad[k] ? `${id}${k}e` : undefined} onChange={(e) => setEdit({ ...edit!, [k]: e.target.value })} />{tried && bad[k] && <small id={`${id}${k}e`} className="cr-warn">{miss}</small>}</div>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="이력서" title="해 본 일" />, empty: <Message icon="badge" heading="해 본 일" title="아직 적은 일이 없어요" text="아르바이트나 동아리에서 한 일도 좋아요." action="첫 일 적기" onAction={demo.back} />, error: <LoadError what="이력서를" heading="해 본 일" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3 ref={head} tabIndex={-1}>{edit ? (list.some((c) => c.id === edit.id) ? '일 고치기' : '일 더하기') : '해 본 일'}</h3>
        {edit ? <form className="fa-form" noValidate onSubmit={(e) => { e.preventDefault(); save(); }}>
          {field('firm', '일한 곳', '일한 곳을 적어 주세요.')}{field('role', '맡은 일', '맡은 일을 적어 주세요.')}
          <div className="tw-pair"><div className="ai-field"><label htmlFor={`${id}from`}>시작한 달</label><input id={`${id}from`} type="month" className="wc-input" value={edit.from} aria-invalid={(tried && bad.from) || undefined} onChange={(e) => setEdit({ ...edit, from: e.target.value })} />{tried && bad.from && <small className="cr-warn">시작한 달을 골라 주세요.</small>}</div><div className="ai-field"><label htmlFor={`${id}to`}>끝난 달</label><input id={`${id}to`} type="month" className="wc-input" value={edit.to} aria-invalid={wrong || undefined} aria-describedby={`${id}toh`} onChange={(e) => setEdit({ ...edit, to: e.target.value })} /><small id={`${id}toh`} className={wrong ? 'cr-warn' : 'wc-muted'}>{wrong ? '끝난 달이 시작한 달보다 빨라요.' : '지금도 다니면 비워 두세요'}</small></div></div>
          <div className="ai-field"><label htmlFor={`${id}did`}>한 일과 달라진 점</label><textarea id={`${id}did`} rows={3} className="wc-input" value={edit.did} placeholder="예: 도움말 40개를 쉬운 말로 고쳤어요" onChange={(e) => setEdit({ ...edit, did: e.target.value })} /></div>
          {secret && <Notice title="주민등록번호는 지워 주세요" text="지원할 때 필요하지 않아요. 지우면 저장할 수 있어요." />}
          <div className="wc-row"><button className="wc-btn is-filled">저장</button><button type="button" className="wc-btn is-outline" onClick={() => shut('고치지 않았어요.')}>그만두기</button></div>
        </form> : <>
          <ul className="tw-cards">{list.map((c) => <li key={c.id}><article className="ai-answer" aria-label={`${c.firm} ${c.role}`}><div><h4 className="cr-name">{c.firm} · {c.role}</h4><small className="wc-muted">{month(c.from)}부터 {c.to ? `${month(c.to)}까지` : '지금까지'}</small><p>{c.did || '한 일을 적으면 더 잘 보여요.'}</p></div>{!thumb && <div className="wc-row"><button className="wc-btn is-outline" aria-label={`${c.firm} 고치기`} onClick={() => open(c)}>고치기</button><button className="wc-btn is-text" aria-label={`${c.firm} 지우기`} onClick={() => { setGone({ was: list, name: c.firm }); setList(list.filter((x) => x.id !== c.id)); setSay(`${josa(c.firm, '을/를')} 지웠어요.`); }}>지우기</button></div>}</article></li>)}</ul>
          {!list.length && <p className="wc-muted">적은 일이 없어요.</p>}
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => open({ id: `n${Date.now()}`, firm: '', role: '', from: '', to: '', did: '' })}><Icon name="add" size={18} />일 더하기</button>{gone && <button className="wc-btn is-outline" onClick={() => { setList(gone.was); setGone(null); setSay(`${josa(gone.name, '을/를')} 되돌렸어요.`); }}><Icon name="undo" size={18} />되돌리기</button>}</div>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자기소개서 쓰기 ── */

const ASKS = [{ id: 'why', ask: '왜 별빛상사에서 일하고 싶나요?', max: 300, text: '저는 도움말을 쉬운 말로 고치면서 화면이 어려우면 글도 길어진다는 것을 알았습니다. 달무리상사의 주문 화면처럼 처음 쓰는 사람도 막히지 않는 화면을 만들고 싶습니다.' }, { id: 'hard', ask: '어려운 일을 어떻게 풀었나요?', max: 500, text: '' }];
const FIRMS = ['달무리상사', '구름마트', '바다소프트'];

/** 띄어쓰기를 넣어 센다고 밝힌다. 넘친 만큼 알리고, 다른 회사 이름이 남았으면 짚어 준다. */
export function CoverLetter({ thumb = false, firm = '별빛상사', onSubmit }: P & { firm?: string; onSubmit?: (t: Record<string, string>) => void } = {}) {
  const demo = useDemoState((s) => { if (s === 'over') lent.lend({ ...text, why: `${ASKS[0].text} `.repeat(4).trim() }); else lent.back(); if (s === 'over') setAt(0); });
  const [text, setText] = useState<Record<string, string>>(Object.fromEntries(ASKS.map((a) => [a.id, a.text])));
  const lent = useBorrow(text, setText);
  const [at, setAt] = useState(0);
  const [space, setSpace] = useState(true);
  const [say, setSay] = useState('');
  const box = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const count = (t: string) => [...(space ? t : t.replace(/\s/g, ''))].length;
  const a = ASKS[at];
  const n = count(text[a.id]);
  const over = n - a.max;
  const wrong = FIRMS.filter((f) => f !== firm && text[a.id].includes(f));
  const todo = ASKS.findIndex((x) => !text[x.id].trim() || count(text[x.id]) > x.max);
  const off = demo.is('offline');
  const send = () => { if (todo >= 0) { setAt(todo); setSay(`${todo + 1}번 답을 ${text[ASKS[todo].id].trim() ? '줄여' : '써'} 주세요.`); setTimeout(() => box.current?.focus()); return; } setSay('답을 다 썼어요. 내기 전 확인 화면을 열어요. (예시)'); onSubmit?.(text); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '글자 넘침' }} show={{ loading: <Loading what="물음" shape="text" title="자기소개서" />, offline: null }}>
      <div className="wc ai">
        <AiHead title="자기소개서" sub={`${firm}에 낼 글`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓰는 글은 이 기기에 저장해요. 내는 것은 이어지면 할 수 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="물음">{ASKS.map((x, i) => <button key={x.id} className="ai-chip" aria-pressed={i === at} onClick={() => { setAt(i); setSay(''); }}>{i + 1}번{text[x.id].trim() ? '' : ' (아직)'}</button>)}</div>}
        <div className="ai-field"><label htmlFor={id}>{a.ask}</label>{thumb ? <p>{text[a.id]}</p> : <textarea id={id} ref={box} rows={7} className="wc-input" value={text[a.id]} aria-invalid={over > 0 || undefined} aria-describedby={`${id}c`} onChange={(e) => setText({ ...text, [a.id]: e.target.value })} />}
          <p id={`${id}c`} className={over > 0 ? 'cr-warn' : 'wc-muted'}>{n} / {a.max}자, 띄어쓰기를 {space ? '넣어' : '빼고'} 셌어요{over > 0 ? `. ${over}자를 줄여 주세요` : ''}</p></div>
        {wrong.length > 0 && <Notice kind="info" title={`${josa(`"${wrong.join(', ')}"`, '이/가')} 들어 있어요`} text={`${firm}에 내는 글이 맞는지 봐 주세요.`} />}
        {!thumb && <><label className="wc-row fa-tick"><input type="checkbox" checked={!space} onChange={(e) => setSpace(!e.target.checked)} />띄어쓰기를 빼고 세기</label><div className="wc-row"><button className="wc-btn is-filled" disabled={off} onClick={send}>다 썼어요</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 지원한 곳 ── */

export type Applied = { id: string; firm: string; role: string; step: 'read' | 'talk' | 'offer' | 'no' | 'out'; next: string; mine: boolean };
const APPLIED: Applied[] = [
  { id: 'a', firm: '별빛상사', role: '웹 화면 개발자', step: 'talk', next: '12월 26일까지 면접 때 고르기', mine: true },
  { id: 'b', firm: '구름마트', role: '가게 관리', step: 'read', next: '1월 5일쯤 알려 준다고 했어요', mine: false },
  { id: 'c', firm: '달무리상사', role: '고객 상담', step: 'no', next: '이번에는 함께하지 못한다고 했어요', mine: false },
];
const STEP = { read: '서류를 보는 중', talk: '면접', offer: '합격', no: '안 됐어요', out: '내가 거두었어요' };

/** 내가 할 일이 있는 곳을 먼저, 끝난 곳을 맨 뒤에 둔다. 소식이 없으면 없다고 쓴다. */
export function JobTracker({ thumb = false, items = APPLIED }: P & { items?: Applied[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(items);
  const [ask, setAsk] = useState('');
  const [undo, setUndo] = useState<Applied[] | null>(null);
  const [say, setSay] = useState('');
  const sure = useRef<HTMLButtonElement>(null);
  const off = demo.is('offline');
  const over = (a: Applied) => a.step === 'no' || a.step === 'out';
  const groups: [string, Applied[]][] = [['내가 할 일이 있어요', list.filter((a) => a.mine && !over(a))], ['기다리고 있어요', list.filter((a) => !a.mine && !over(a))], ['끝났어요', list.filter(over)]];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="지원한 곳" title="지원한 곳" />, empty: <Message icon="work" heading="지원한 곳" title="아직 지원한 곳이 없어요" text="지원하면 여기서 어디까지 왔는지 볼 수 있어요." action="공고 보기" onAction={demo.back} />, offline: null, error: <LoadError what="지원한 곳을" heading="지원한 곳" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="지원한 곳" sub={`${list.length}곳 가운데 ${groups[0][1].length}곳이 내 답을 기다려요`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시까지 받은 소식이에요." />}
        {groups.filter((g) => g[1].length).slice(0, thumb ? 2 : undefined).map(([name, rows]) => <div key={name}><h4>{name}</h4><ul className="tw-cards">{rows.map((a) => <li key={a.id}><article className="ai-answer" aria-label={`${a.firm} ${a.role}`}><div className="tw-top"><div className="ai-grow"><b className="cr-name">{a.firm}</b><small>{a.role}</small><p>{a.next}</p></div><Mark state={a.step === 'offer' ? 'ok' : a.mine && !over(a) ? 'warn' : undefined}>{STEP[a.step]}</Mark></div>
          {!thumb && !over(a) && (ask === a.id ? <div className="ai-box" role="group" aria-label={`${a.firm} 지원 거두기`}><p><b>{a.firm} 지원을 거둘까요?</b><small>회사에 알리고, 낸 서류를 지워 달라고 해요.</small></p><div className="wc-row"><button className="wc-btn is-outline" ref={sure} onClick={() => setAsk('')}>그대로 두기</button><button className="wc-btn is-text sv-danger" disabled={off} onClick={() => { setUndo(list); setList(list.map((x) => (x.id === a.id ? { ...x, step: 'out', next: '오늘 거두었어요', mine: false } : x))); setAsk(''); setSay(`${a.firm} 지원을 거두었어요. 10분 안에 되돌릴 수 있어요. (예시)`); }}>거두기</button></div></div>
            : <div className="wc-row">{a.mine && <button className="wc-btn is-filled" disabled={off} onClick={() => setSay(`${a.firm} 면접 때 고르기를 열어요. (예시)`)}>면접 때 고르기</button>}<button className="wc-btn is-text" disabled={off} aria-label={`${a.firm} 지원 거두기`} onClick={() => { setAsk(a.id); setSay(''); setTimeout(() => sure.current?.focus()); }}>지원 거두기</button></div>)}
        </article></li>)}</ul></div>)}
        {undo && !thumb && <button className="wc-btn is-outline tw-start" disabled={off} onClick={() => { setList(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 면접 때 맞추기 ── */

export type Slot = { id: string; day: string; time: string; busy?: string };
const SLOTS: Slot[] = [{ id: '1', day: '12월 28일 월요일', time: '오전 10시' }, { id: '2', day: '12월 28일 월요일', time: '오후 3시', busy: '치과 예약, 오후 2시 30분' }, { id: '3', day: '12월 29일 화요일', time: '오전 11시' }, { id: '4', day: '12월 29일 화요일', time: '오후 4시' }];

/** 되는 때를 여러 개 고르게 해서 주고받는 일을 줄인다. 내 일정과 겹치면 알리되 막지 않는다. */
export function InterviewSchedule({ thumb = false, slots = SLOTS, least = 2, onSend }: P & { slots?: Slot[]; /** 적어도 골라야 하는 수 */ least?: number; onSend?: (ids: string[]) => void } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState<string[]>(thumb ? ['1', '3'] : []);
  const [way, setWay] = useState('screen');
  const [state, setState] = useState<'pick' | 'sent' | 'none'>('pick');
  const [need, setNeed] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const go = (s: typeof state) => { setState(s); setSay(''); setTimeout(() => title.current?.focus()); };
  const days = [...new Set(slots.map((s) => s.day))];
  const clash = slots.filter((s) => pick.includes(s.id) && s.busy);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="면접 때" title="언제 만날까요?" />, offline: null, failed: null, error: <LoadError what="면접 때를" heading="언제 만날까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{state === 'sent' ? '되는 때를 보냈어요 (예시)' : state === 'none' ? '다른 때를 부탁했어요 (예시)' : '언제 만날까요?'}</h3><p className="wc-muted">{state === 'pick' ? '별빛상사 · 45분 · 함께 일할 두 사람과 이야기해요' : '별빛상사가 하루 안에 정해서 알려 줘요. 정해지면 달력에 넣어요.'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 것은 그대로 있어요. 이어지면 보내 주세요." />}
        {demo.is('failed') && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); if (pick.length >= least) { onSend?.(pick); go('sent'); } else setSay(`되는 때를 ${least}개 이상 골라 주세요.`); }} />}
        {state === 'pick' ? <>
          {days.slice(0, thumb ? 1 : undefined).map((d) => <fieldset key={d} className="fa-set"><legend>{d}</legend><ul className="tw-checks">{slots.filter((s) => s.day === d).map((s) => <li key={s.id}><label><input type="checkbox" checked={pick.includes(s.id)} readOnly={thumb} onChange={() => { setPick(pick.includes(s.id) ? pick.filter((x) => x !== s.id) : [...pick, s.id]); setSay(''); }} /><span className="ai-grow"><b>{s.time}</b>{s.busy && <small className="cr-warn">내 일정과 겹쳐요: {s.busy}</small>}</span></label></li>)}</ul></fieldset>)}
          {!thumb && <fieldset className="sv-picks"><legend>어떻게 만날까요?</legend><Pick name={`${id}w`} on={way === 'screen'} onPick={() => setWay('screen')} title="화면으로" note="들어갈 주소를 하루 전에 보내 줘요" /><Pick name={`${id}w`} on={way === 'visit'} onPick={() => setWay('visit')} title="회사에서" note="새벽시 은하로 12, 엘리베이터가 있어요" /></fieldset>}
          {!thumb && <div className="ai-field"><label htmlFor={`${id}n`}>필요한 도움 (안 써도 돼요)</label><input id={`${id}n`} className="wc-input" value={need} placeholder="예: 자막, 휠체어 자리, 쉬는 시간" onChange={(e) => setNeed(e.target.value)} /><small className="wc-muted">평가에는 쓰지 않아요.</small></div>}
          {clash.length > 0 && !thumb && <p className="cr-warn">겹치는 때를 {clash.length}개 골랐어요. 정해지면 내 일정을 옮겨야 해요.</p>}
          {!thumb && <><div className="wc-row"><button className="wc-btn is-filled" disabled={off || pick.length < least} onClick={() => { onSend?.(pick); go('sent'); }}>{pick.length}개 보내기</button><button className="wc-btn is-text" disabled={off} onClick={() => go('none')}>되는 때가 없어요</button></div>{pick.length < least && <small className="wc-muted">{least}개 이상 고르면 빨리 정해져요. 지금 {pick.length}개예요.</small>}</>}
        </> : <>{state === 'sent' && <ul className="ai-list">{slots.filter((s) => pick.includes(s.id)).map((s) => <li key={s.id}><span className="ai-grow"><b>{s.day} {s.time}</b><small>{way === 'screen' ? '화면으로' : '회사에서'}{need && ` · ${need}`}</small></span></li>)}</ul>}<button className="wc-btn is-outline tw-start" onClick={() => go('pick')}>다시 고르기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 지원자 평가 ── */

const RATE = ['더 봐야 해요', '할 수 있어요', '아주 잘해요'];
const CHECKS = [{ id: 'make', name: '화면 만들기', ask: '만든 것을 보며 까닭을 말했나요?' }, { id: 'talk', name: '함께 일하기', ask: '다른 뜻을 어떻게 맞췄나요?' }];

/** 근거를 적어야 평가를 낼 수 있다. 내기 전에는 다른 사람의 평가를 보이지 않는다. */
export function CandidateReview({ thumb = false, onSubmit }: P & { onSubmit?: (r: Record<string, { rate: number; why: string }>) => void } = {}) {
  const demo = useDemoState();
  const [rate, setRate] = useState<Record<string, { rate: number; why: string }>>(thumb ? { make: { rate: 1, why: '' }, talk: { rate: -1, why: '' } } : Object.fromEntries(CHECKS.map((c) => [c.id, { rate: -1, why: '' }])));
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  /** 낱말로만 가늠하므로 막지 않고 한 번 묻는다. */
  const [sure, setSure] = useState(false);
  const private_ = !sure && Object.values(rate).some((r) => /(^|[^가-힣])(나이|결혼|임신|외모|고향|종교|몸무게|키(?=[가는도] ?(크|작)))/.test(r.why));
  const ask = useRef<HTMLDivElement>(null);
  const send = () => {
    setTried(true);
    const bad = CHECKS.find((c) => rate[c.id].rate < 0 || !rate[c.id].why.trim());
    if (bad) { setTimeout(() => { const at = document.getElementById(rate[bad.id].rate < 0 ? `${id}${bad.id}0` : `${id}${bad.id}w`); at?.focus({ preventScroll: true }); at?.closest('fieldset')?.scrollIntoView({ block: 'nearest' }); }); return; }
    if (private_) { setTimeout(() => ask.current?.focus()); return; }
    finish();
  };
  const finish = () => { setSent(true); onSubmit?.(rate); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="평가표" title="지원자 평가" />, offline: null, readonly: <><h3>지원자 평가</h3><Notice kind="info" lock title="볼 수만 있어요" text="이 면접에 함께한 사람만 평가할 수 있어요." /></>, error: <LoadError what="평가표를" heading="지원자 평가" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? '평가를 냈어요 (예시)' : '지원자 평가'}</h3><p className="wc-muted">지원자 가-27 · 웹 화면 개발자 · 이름과 사진은 가렸어요</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 이 기기에 있어요. 이어지면 낼 수 있어요." />}
        {sent ? <><ul className="ai-list">{CHECKS.map((c, i) => <li key={c.id}><span className="ai-grow"><b>{c.name}</b><small>나: {RATE[rate[c.id].rate]} · {rate[c.id].why}</small><small>노을: {RATE[i]} · {i ? '맞지 않던 일을 차분히 말했어요.' : '까닭을 묻자 답이 짧았어요.'}</small></span>{RATE[i] !== RATE[rate[c.id].rate] && <Mark state="warn">뜻이 달라요</Mark>}</li>)}</ul><p className="wc-muted">뜻이 다른 것부터 함께 이야기하세요. 합격은 사람이 모여서 정해요.</p></> : <>
          {CHECKS.slice(0, thumb ? 1 : undefined).map((c) => { const r = rate[c.id]; return <fieldset key={c.id} className="fa-set"><legend>{c.name}<small>{c.ask}</small></legend><div className="ai-ways">{RATE.map((t, i) => <label key={t} className="ai-chip"><input id={`${id}${c.id}${i}`} type="radio" className="wc-visually-hidden" name={`${id}${c.id}`} checked={r.rate === i} onChange={() => setRate({ ...rate, [c.id]: { ...r, rate: i } })} />{t}</label>)}</div>{tried && r.rate < 0 && <small className="cr-warn">하나를 골라 주세요.</small>}
            {!thumb && <div className="ai-field"><label htmlFor={`${id}${c.id}w`}>보고 들은 것</label><textarea id={`${id}${c.id}w`} rows={2} className="wc-input" value={r.why} aria-invalid={(tried && !r.why.trim()) || undefined} aria-describedby={tried && !r.why.trim() ? `${id}${c.id}e` : undefined} placeholder="느낌보다 지원자가 한 말이나 한 일을 써 주세요" onChange={(e) => { setRate({ ...rate, [c.id]: { ...r, why: e.target.value } }); setSure(false); }} />{tried && !r.why.trim() && <small id={`${id}${c.id}e`} className="cr-warn">그렇게 본 까닭을 적어 주세요.</small>}</div>}</fieldset>; })}
          {private_ && <div ref={ask} tabIndex={-1}><Notice title="일과 상관없는 내용이 있는 것 같아요" text="나이, 결혼, 겉모습, 고향 같은 것은 평가에 쓸 수 없어요. 그런 뜻이 아니면 그대로 내도 돼요.">{tried && !thumb && <button className="wc-btn is-outline" disabled={off} onClick={() => { setSure(true); finish(); }}>일에 관한 말이에요, 그대로 내기</button>}</Notice></div>}
          {!thumb && <><button className="wc-btn is-filled tw-start" disabled={off} onClick={send}>평가 내기</button><p className="wc-muted">내고 나면 다른 사람의 평가가 보여요.</p></>}</>}
      </div>
    </States>
  );
}

/* ── 합격 제안 ── */

const PAY: [string, number][] = [['기본급', 46000000], ['식사 돈', 2400000]];

/** 받을 돈과 조건을 나누어 쓰고, 받아들이기 전에 물어볼 수 있게 한다. 재촉하지 않는다. */
export function OfferLetter({ thumb = false, pay = PAY, onAnswer }: P & { pay?: [string, number][]; onAnswer?: (a: 'yes' | 'no') => void } = {}) {
  const demo = useDemoState();
  const [state, setState] = useState<'read' | 'yes?' | 'no?' | 'yes' | 'no' | 'ask'>('read');
  const [q, setQ] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const late = demo.is('late');
  const total = pay.reduce((s, p) => s + p[1], 0);
  const go = (s: typeof state, t = '') => { setState(s); setSay(t); setTimeout(() => title.current?.focus()); };
  const HEAD = { read: '별빛상사가 함께 일하자고 했어요', 'yes?': '이 조건으로 받아들일까요?', 'no?': '이 제안을 거절할까요?', yes: '받아들였어요 (예시)', no: '거절했어요 (예시)', ask: '무엇이 궁금한가요?' };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '기한 지남' }} show={{ loading: <Loading what="제안" shape="text" title="합격 제안" />, offline: null, error: <LoadError what="제안을" heading="합격 제안" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{HEAD[state]}</h3><p className="wc-muted">{state === 'yes' ? '회사가 근로계약서를 보내 줘요. 이 조건과 같은지 보고 서명하세요.' : state === 'no' ? '알려 주어서 고맙다고 전했어요.' : late ? '답할 날이 12월 23일에 지났어요.' : '12월 31일 오후 6시까지 답하면 돼요. 7일 남았어요.'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 제안은 볼 수 있어요. 답은 이어지면 할 수 있어요." />}
        {late && <Notice kind="info" title="아직 답하고 싶다면 물어보세요" text="회사가 날을 늘려 줄 수도 있어요." />}
        {state !== 'no' && state !== 'ask' && <dl className="fa-facts"><div><dt>한 해에 받는 돈</dt><dd><b className="cr-big">{won(total)}</b><small>{pay.map(([n, v]) => `${n} ${won(v)}`).join(' + ')}. 세금을 떼기 전이에요. 상여금은 정해지지 않아서 넣지 않았어요.</small></dd></div><div><dt>시작하는 날</dt><dd>2027년 1월 18일 월요일</dd></div>{!thumb && <><div><dt>계약</dt><dd>정규직. 처음 3달은 수습이고 급여는 같아요</dd></div><div><dt>일하는 때와 곳</dt><dd>평일 오전 10시~오후 7시, 새벽시. 일주일에 이틀은 집에서</dd></div></>}</dl>}
        {state === 'ask' && <form className="fa-form" onSubmit={(e) => { e.preventDefault(); if (q.trim()) { setQ(''); go('read', '별빛상사에 물어봤어요. 제안은 그대로 있어요. (예시)'); } }}><div className="ai-field"><label htmlFor={id}>물어볼 것</label><textarea id={id} rows={3} className="wc-input" value={q} placeholder="예: 시작하는 날을 2주 늦출 수 있나요?" onChange={(e) => setQ(e.target.value)} /></div><div className="wc-row"><button className="wc-btn is-filled" disabled={!q.trim() || off}>보내기</button><button type="button" className="wc-btn is-outline" onClick={() => go('read')}>그만두기</button></div></form>}
        {!thumb && <div className="wc-row">
          {state === 'read' && <>{!late && <button className="wc-btn is-filled" disabled={off} onClick={() => go('yes?')}>받아들이기</button>}<button className="wc-btn is-outline" onClick={() => go('ask')}>물어보기</button>{!late && <button className="wc-btn is-text" disabled={off} onClick={() => go('no?')}>거절하기</button>}</>}
          {state === 'yes?' && <><button className="wc-btn is-filled" disabled={off || late} onClick={() => { onAnswer?.('yes'); go('yes'); }}>네, 받아들여요</button><button className="wc-btn is-outline" onClick={() => go('read')}>더 생각할래요</button></>}
          {state === 'no?' && <><button className="wc-btn is-outline sv-danger" disabled={off || late} onClick={() => { onAnswer?.('no'); go('no'); }}>네, 거절해요</button><button className="wc-btn is-outline" onClick={() => go('read')}>더 생각할래요</button></>}
          {(state === 'yes' || state === 'no') && <button className="wc-btn is-outline" disabled={off} onClick={() => go('read', '답을 되돌렸어요. 오늘 안에는 바꿀 수 있어요. (예시)')}><Icon name="undo" size={18} />되돌리기</button>}
        </div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

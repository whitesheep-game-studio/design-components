import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Pick, Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';
import './daily.css';

/*
 * WSDS 1.23.0 수업·교실 8종.
 * 학생과 점수는 지어낸 예시다. 안 온 까닭, 앞자리가 필요한 까닭, 모둠 조건은 교사 화면에만 보인다.
 */
type P = { thumb?: boolean };
const KIDS = ['김하늘', '박구름', '이바다', '최노을', '정별', '한들', '윤슬', '서리', '강산'];

/* ── 출석 부르기 ── */

type Here = 'here' | 'late' | 'gone' | 'early';
const HERE: [Here, string, IconName][] = [['here', '왔음', 'check'], ['late', '늦음', 'schedule'], ['gone', '안 옴', 'close'], ['early', '일찍 감', 'logout']];
const WHY = ['아직 몰라요', '아파요', '집안일', '체험학습'];

/** 모두 왔음으로 채운 뒤 안 온 사람만 바꾼다. 안 적은 사람은 저장 전에 이름으로 알린다. */
export function RollCall({ thumb = false, kids = KIDS.slice(0, 6) }: P & { kids?: string[] } = {}) {
  const [marks, setMarks] = useState<Record<string, Here>>(thumb ? { 김하늘: 'here', 박구름: 'late', 이바다: 'gone' } : { 김하늘: 'here', 박구름: 'late' });
  const [why, setWhy] = useState<Record<string, string>>({});
  const demo = useDemoState((s) => { send.reset(); setTried(false); setMarks(s === 'here' || s === 'locked' ? Object.fromEntries(kids.map((k) => [k, 'here' as const])) : { 김하늘: 'here', 박구름: 'late', ...(s === 'absent' ? { 이바다: 'gone' as const } : {}) }); });
  const [tried, setTried] = useState(false);
  const [saved, setSaved] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const first = useRef<Record<string, HTMLButtonElement | null>>({});
  const send = useSend(demo, title);
  const id = useId();
  const left = kids.filter((k) => !marks[k]);
  const came = kids.filter((k) => marks[k] && marks[k] !== 'gone').length;
  const locked = demo.is('locked');
  const mark = (k: string, h: Here) => { setMarks({ ...marks, [k]: h }); if (send.done) send.reset(); };
  const save = () => { if (left.length) { setTried(true); first.current[left[0]]?.focus(); return; } setTried(false); send.go(() => setSaved((n) => n + 1)); };
  return (
    <States demo={demo} thumb={thumb} more={{ here: '모두 옴', absent: '안 온 사람 있음', locked: '마감됨' }} show={{ failed: null, loading: <Loading what="학생" title="1교시 출석" />, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{send.done ? '출석을 저장했어요' : `${kids.length}명 가운데 ${came}명이 왔어요`}</h3><p className="wc-muted">12월 28일 월요일 1교시 국어{left.length ? ` · 아직 안 적은 사람 ${left.length}명` : ''}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 이어진 뒤에 저장할 수 있어요." />}
        {locked && <Notice kind="info" title="이날 출석은 마감됐어요" text="고치려면 교무실에 말해 주세요. 볼 수는 있어요." />}
        {!thumb && !locked && left.length > 0 && <button className="wc-btn is-outline tw-start" onClick={() => { setMarks({ ...marks, ...Object.fromEntries(left.map((k) => [k, 'here' as const])) }); setTried(false); title.current?.focus(); }}><Icon name="check" size={18} />안 적은 {left.length}명을 왔음으로</button>}
        {tried && left.length > 0 && <Notice title={`${left.length}명을 아직 안 적었어요`} text={`${left.join(', ')}. 적어야 저장할 수 있어요.`} />}
        <ul className="dy-roll">{kids.slice(0, thumb ? 3 : undefined).map((k) => <li key={k}><div className="dy-kid" role="group" aria-label={k}><b>{k}</b>{thumb ? <span>{HERE.find((h) => h[0] === marks[k])?.[1] ?? '안 적음'}</span> : <div className="dy-marks">{HERE.map((h, i) => <button key={h[0]} ref={i ? undefined : (e) => { first.current[k] = e; }} aria-pressed={marks[k] === h[0]} disabled={locked} aria-label={`${k} ${h[1]}`} onClick={() => mark(k, h[0])}>{marks[k] === h[0] && <Icon name={h[2]} size={18} />}{h[1]}</button>)}</div>}</div>
          {!thumb && marks[k] === 'gone' && <div className="dy-why"><label htmlFor={`${id}${k}`}>안 온 까닭</label><select id={`${id}${k}`} className="wc-input" value={why[k] ?? WHY[0]} onChange={(e) => setWhy({ ...why, [k]: e.target.value })}>{WHY.map((w) => <option key={w}>{w}</option>)}</select><small>선생님에게만 보여요</small></div>}</li>)}</ul>
        {send.failed && <Notice title="저장하지 못했어요" text="적은 것은 그대로 있어요." />}
        {!thumb && !locked && !send.done && <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={save}>{send.busy ? '저장하는 중' : send.failed ? '다시 저장하기' : saved ? '고친 것 저장하기' : '저장하기'}</button>}
        {!thumb && saved > 0 && <p className="wc-muted">{saved > 1 ? '김선생 님이 방금 고쳤어요. 고친 기록이 남아요.' : '김선생 님이 방금 저장했어요. 고치면 기록이 남아요.'}</p>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : send.done ? `${came}명이 왔다고 저장했어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 자리표 ── */

const FRONT = '한들';
const SEATS = ['김하늘', '한들', '이바다', '최노을', '정별', '', '윤슬', '서리', '강산', '박구름', '', ''];

/** 두 자리를 차례로 누르면 바뀐다. 앞자리가 필요한 사람은 섞어도 앞에 남는다. */
export function SeatChart({ thumb = false }: P = {}) {
  const [seats, setSeats] = useState(SEATS);
  const [old, setOld] = useState<string[] | null>(null);
  const demo = useDemoState((s) => { setPick(-1); send.reset(); setBack(s === 'student'); });
  const [pick, setPick] = useState(-1);
  const [back, setBack] = useState(false);
  const [say, setSay] = useState('');
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const cols = 4, row = (i: number) => Math.floor(i / cols);
  const NTH = ['첫째', '둘째', '셋째', '넷째'];
  const name = (i: number) => `${NTH[row(i)]} 줄 ${NTH[back ? cols - 1 - (i % cols) : i % cols]} 자리, ${seats[i] || '빈자리'}`;
  const order = seats.map((_, i) => i); if (back) order.reverse();
  const change = (next: string[], text: string) => { setOld(seats); setSeats(next); setSay(text); send.reset(); };
  const press = (i: number) => {
    if (pick < 0) { setPick(i); setSay(`${seats[i] || '빈자리'}, 바꿀 자리를 고르세요.`); return; }
    if (pick === i) { setPick(-1); setSay('고르지 않았어요.'); return; }
    const n = [...seats]; [n[i], n[pick]] = [n[pick], n[i]]; const a = seats[pick], b = seats[i];
    if (row(n.indexOf(FRONT)) > 0) { setSay(`${josa(FRONT, '은/는')} 앞줄에 앉아야 해서 바꾸지 않았어요.`); setPick(-1); return; }
    change(n, a && b ? `${josa(a, '과/와')} ${b}의 자리를 바꿨어요.` : a || b ? `${josa(a || b, '을/를')} 빈자리로 옮겼어요.` : '둘 다 빈자리예요.'); setPick(-1);
  };
  const mix = () => { const front = seats.indexOf(FRONT); const rest = seats.filter((s) => s !== FRONT && s); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } change(seats.map((s, i) => (i === front ? FRONT : s ? rest.pop()! : '')), `자리를 섞었어요. ${josa(FRONT, '은/는')} 앞줄에 남겼어요.`); setPick(-1); title.current?.focus(); };
  const keys = (e: KeyboardEvent, i: number) => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key]; if (!d) return; e.preventDefault(); const at = order.indexOf(i) + d; if (Math.abs(d) === 1 && row(at) !== row(order.indexOf(i))) return; cells.current[order[at]]?.focus(); };
  return (
    <States demo={demo} thumb={thumb} more={{ student: '학생 쪽에서 봄' }} show={{ failed: null, loading: <Loading what="자리" shape="tiles" title="3학년 2반 자리" />, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{send.done ? '자리를 저장했어요' : '3학년 2반 자리'}</h3><p className="wc-muted">{pick >= 0 ? `${seats[pick] || '빈자리'} · 바꿀 자리를 누르세요` : '두 자리를 차례로 누르면 바뀌어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="바꾼 것은 기기에 남아요. 이어진 뒤에 저장할 수 있어요." />}
        <div className="dy-room">{!back && <p className="dy-board">칠판</p>}<div className="dy-seats" role="group" aria-label={`자리, ${back ? '교탁에서 본 모습' : '학생이 앉아서 본 모습'}`}>{order.slice(...(thumb ? [0, 8] : [0])).map((i) => <button key={i} ref={(e) => { cells.current[i] = e; }} tabIndex={thumb ? -1 : i === (pick >= 0 ? pick : order[0]) ? 0 : -1} aria-pressed={pick === i} aria-label={`${name(i)}${seats[i] === FRONT ? ', 앞자리가 필요해요' : ''}`} data-empty={!seats[i] || undefined} onKeyDown={(e) => keys(e, i)} onClick={() => press(i)}>{seats[i] || '빈자리'}{seats[i] === FRONT && <small>앞자리</small>}</button>)}</div>{back && <p className="dy-board">칠판</p>}</div>
        {!thumb && <><div className="wc-row"><button className="wc-btn is-outline" onClick={mix}><Icon name="shuffle" size={18} />섞기</button><button className="wc-btn is-outline" aria-pressed={back} onClick={() => { setBack(!back); setPick(-1); setSay(back ? '학생이 앉아서 본 모습이에요. 칠판이 위에 있어요.' : '교탁에서 본 모습이에요. 칠판이 아래에 있어요.'); }}>교탁에서 보기</button>{old && <button className="wc-btn is-text" onClick={() => { setSeats(old); setOld(null); setPick(-1); setSay('바꾸기 전으로 되돌렸어요.'); title.current?.focus(); }}>되돌리기</button>}</div>
          <p className="wc-muted">“앞자리” 표시와 그 까닭은 학생에게 보이지 않아요.</p>
          {send.failed && <Notice title="저장하지 못했어요" text="바꾼 자리는 그대로 있어요." />}
          {!send.done && <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go()}>{send.busy ? '저장하는 중' : send.failed ? '다시 저장하기' : '저장하기'}</button>}</>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 모둠 나누기 ── */

const split = (n: number, k: number) => Array.from({ length: k }, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0));
const APART: [string, string] = ['박구름', '이바다'];

/** 나누기 전에 몇 명씩인지 쓰고, 남는 사람을 혼자 두지 않는다. 조건은 교사에게만 보인다. */
export function GroupMaker({ thumb = false, kids = KIDS }: P & { kids?: string[] } = {}) {
  const [k, setK] = useState(thumb ? 3 : 4);
  const [apart, setApart] = useState(true);
  const [groups, setGroups] = useState<string[][]>(thumb ? [KIDS.slice(0, 3), KIDS.slice(3, 6), KIDS.slice(6)] : []);
  const demo = useDemoState((s) => { setGroups(s === 'made' ? [KIDS.slice(0, 3), KIDS.slice(3, 6), KIDS.slice(6)] : []); setK(s === 'made' ? 3 : 4); setBefore(null); setMove(''); send.reset(); });
  const [before, setBefore] = useState<string[][] | null>(null);
  const [move, setMove] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const no = demo.is('impossible');
  const sizes = split(kids.length, k);
  const words = [...new Set(sizes)].map((s) => `${s}명 모둠 ${sizes.filter((x) => x === s).length}개`).join(', ');
  const make = () => { const pool = [...kids]; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } if (apart) { const a = pool.filter((x) => !APART.includes(x)); pool.splice(0, pool.length, APART[0], ...a.slice(0, sizes[0] - 1), APART[1], ...a.slice(sizes[0] - 1)); } let at = 0; const g = sizes.map((s) => pool.slice(at, (at += s))); setBefore(groups.length ? groups : null); setGroups(g); setMove(''); send.reset(); setSay(`${k}모둠으로 나눴어요.`); setTimeout(() => title.current?.focus()); };
  const to = (i: number) => { const g = groups.map((x) => x.filter((n) => n !== move)); if (g.some((x) => x.length === 1)) { setSay('한 사람만 남는 모둠이 생겨서 옮기지 않았어요.'); setMove(''); title.current?.focus(); return; } if (apart && APART.includes(move) && g[i].some((n) => APART.includes(n))) { setSay(`${josa(APART[0], '과/와')} ${josa(APART[1], '은/는')} 따로 하기로 했어요. 옮기지 않았어요.`); setMove(''); title.current?.focus(); return; } g[i] = [...g[i], move]; setBefore(groups); setGroups(g); setSay(`${josa(move, '을/를')} ${i + 1}모둠으로 옮겼어요.`); setMove(''); send.reset(); title.current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} more={{ made: '나눈 뒤', impossible: '조건이 부딪침' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{send.done ? '학생들에게 보였어요' : groups.length ? `${groups.length}모둠으로 나눴어요` : '모둠 나누기'}</h3><p className="wc-muted">{move ? `${josa(move, '을/를')} 어느 모둠으로 옮길까요?` : `오늘 온 ${kids.length}명`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷 없이도 나눌 수 있어요" text="학생들에게 보이는 것은 이어진 뒤에 돼요." />}
        {!thumb && !groups.length && <><div className="wc-row"><span className="op-count" role="group" aria-label="모둠 수"><button aria-label="모둠 하나 줄이기" disabled={k <= 2} onClick={() => setK(k - 1)}><Icon name="remove" size={20} /></button><b className="dy-people">{k}모둠</b><button aria-label="모둠 하나 늘리기" disabled={k >= Math.floor(kids.length / 2)} onClick={() => setK(k + 1)}><Icon name="add" size={20} /></button></span><b aria-live="polite">{words}</b></div>
          {k >= Math.floor(kids.length / 2) && <p className="wc-muted">혼자인 모둠이 생기지 않게 {Math.floor(kids.length / 2)}모둠까지 나눌 수 있어요.</p>}
          {no ? <Notice title="이 조건으로는 나눌 수 없어요" text="정별과 한들은 함께, 한들과 윤슬도 함께인데 정별과 윤슬은 따로예요. 하나를 풀어 주세요." /> : <label className="tr-switch"><input type="checkbox" checked={apart} onChange={(e) => setApart(e.target.checked)} /><span>{josa(APART[0], '과/와')} {APART[1]} 따로<small>학생에게 보이지 않아요</small></span></label>}
          <button className="wc-btn is-filled tw-start" onClick={no ? demo.back : make}>{no ? '정별과 윤슬 조건 풀기' : '나누기'}</button></>}
        {groups.length > 0 && <ul className="dy-groups">{groups.slice(0, thumb ? 2 : undefined).map((g, i) => <li key={i}><h4>{i + 1}모둠 <small>{g.length}명</small></h4><ul aria-label={`${i + 1}모둠 ${g.length}명`}>{g.map((n) => <li key={n}>{thumb ? n : <button className="ai-chip" aria-pressed={move === n} aria-label={`${n} 옮기기`} onClick={() => setMove(move === n ? '' : n)}>{n}</button>}</li>)}</ul>{move && !g.includes(move) && <button className="wc-btn is-outline" onClick={() => to(i)}>{i + 1}모둠으로 옮기기</button>}</li>)}</ul>}
        {send.failed && groups.length > 0 && <Notice title="보이지 못했어요" text="나눈 모둠은 그대로 있어요." />}
        {!thumb && groups.length > 0 && <div className="wc-row">{!send.done && <button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go()}>{send.busy ? '보내는 중' : '학생들에게 보이기'}</button>}<button className="wc-btn is-outline" onClick={make}>다시 나누기</button>{before && <button className="wc-btn is-text" onClick={() => { setGroups(before); setBefore(null); setMove(''); send.reset(); setSay('앞의 모둠으로 되돌렸어요.'); title.current?.focus(); }}>되돌리기</button>}</div>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 손 든 차례 ── */

type Hand = { id: string; name: string; what: '질문' | '의견' | '도움'; wait: string; first?: boolean };
const HANDS: Hand[] = [{ id: 'h1', name: '박구름', what: '질문', wait: '3분 전' }, { id: 'h2', name: '정별', what: '의견', wait: '2분 전', first: true }, { id: 'h3', name: '서리', what: '도움', wait: '1분 전', first: true }];

/** 든 차례대로 두고 내가 몇째인지 쓴다. 말하기 어려우면 글로 물을 수 있다. */
export function HandQueue({ thumb = false }: P = {}) {
  const [hands, setHands] = useState(HANDS);
  const [mine, setMine] = useState<Hand['what'] | ''>('');
  const [now, setNow] = useState('김하늘');
  const demo = useDemoState((s) => { setHands(s === 'empty' || s === 'called' ? [] : HANDS); setMine(s === 'mine' ? '질문' : ''); setNow(s === 'called' ? '나' : s === 'empty' ? '' : '김하늘'); setWrite(false); });
  const [write, setWrite] = useState(false);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const next = () => { const h = hands[0]; if (h) { setNow(h.name); setHands(hands.slice(1)); setSay(`${h.name} 차례예요.`); } else { setNow('나'); setMine(''); setSay('내 차례예요.'); } title.current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} more={{ mine: '내가 손 듦', called: '내 차례' }} show={{ empty: null, offline: null, error: <LoadError what="차례를" heading="손 든 차례" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{now === '나' ? '내 차례예요' : mine ? `내 차례는 ${hands.length + 1}번째예요` : hands.length ? `${hands.length}명이 기다려요` : '손 든 사람이 없어요'}</h3><p className="wc-muted">{now === '나' ? '천천히 말하세요' : now ? `지금 말하는 사람 ${now}` : '먼저 들어도 좋아요'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="손을 들었으면 차례는 그대로예요. 이어지면 새로 맞춰요." />}
        {(hands.length > 0 || mine) && <ol className="ai-list op-stock dy-hands">{hands.slice(0, thumb ? 2 : undefined).map((h, i) => <li key={h.id}><b className="dy-no" aria-hidden="true">{i + 1}</b><span className="ai-grow"><b>{h.name}</b><small>{h.what} · {h.wait}{h.first && ' · 오늘 처음 말해요'}</small></span></li>)}{mine && <li data-me=""><b className="dy-no" aria-hidden="true">{hands.length + 1}</b><span className="ai-grow"><b>나</b><small>{mine} · 방금</small></span></li>}</ol>}
        {!thumb && (now === '나' ? <button className="wc-btn is-filled tw-start" onClick={() => { setNow(''); setSay('말하기를 마쳤어요.'); title.current?.focus(); }}>다 말했어요</button> : mine ? <div className="wc-row"><button className="wc-btn is-outline" disabled={off} onClick={() => { setMine(''); setSay('손을 내렸어요. 언제든 다시 들 수 있어요.'); title.current?.focus(); }}>손 내리기</button><button className="wc-btn is-text" disabled={off} onClick={next}>다음 사람 부르기</button></div>
          : <><fieldset className="fa-set"><legend>손 들기</legend><div className="ai-ways">{(['질문', '의견', '도움'] as const).map((w) => <button key={w} className="ai-chip" disabled={off} onClick={() => { setMine(w); setSay(`${josa(w, '으로/로')} 손을 들었어요. ${hands.length + 1}번째예요.`); title.current?.focus(); }}><Icon name="back_hand" size={18} />{w}</button>)}</div></fieldset>
            {write ? <form className="ai-line-form" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) { setSay('물을 것을 써 주세요.'); box.current?.focus(); return; } setText(''); setWrite(false); setSay('선생님에게만 글로 보냈어요. (예시)'); title.current?.focus(); }}><label className="wc-visually-hidden" htmlFor={`${id}q`}>글로 묻기</label><input ref={box} id={`${id}q`} className="wc-input" placeholder="선생님에게만 보여요" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-outline" disabled={off}>보내기</button></form> : <div className="wc-row"><button className="wc-btn is-text" onClick={() => { setWrite(true); setTimeout(() => box.current?.focus()); }}>말 대신 글로 묻기</button>{hands.length > 0 && <button className="wc-btn is-text" disabled={off} onClick={next}>{hands[0].name} 부르기</button>}</div>}</>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 다 함께 퀴즈 ── */

const ANSWERS: [string, number, string][] = [['빛을 스스로 내요', 11, '달은 햇빛을 되비춰서 밝게 보여요. 스스로 내는 빛은 없어요.'], ['햇빛을 되비춰요', 13, ''], ['지구의 불빛 때문이에요', 2, ''], ['잘 모르겠어요', 1, '']];

/** 답을 열기 전에는 무엇이 많은지 보이지 않는다. 누가 틀렸는지는 보이지 않는다. */
export function LiveQuiz({ thumb = false }: P = {}) {
  const [pick, setPick] = useState(-1);
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(thumb);
  const [over, setOver] = useState(false);
  const demo = useDemoState((s) => { setOpen(s === 'revealed'); setSent(s === 'answered' || s === 'closed' || s === 'revealed'); setPick(['answered', 'closed', 'revealed'].includes(s) ? 0 : -1); setOver(s === 'finished'); });
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const all = ANSWERS.reduce((a, x) => a + x[1], 0), right = 1;
  const wait = demo.is('wait'), off = demo.is('offline'), late = demo.is('late'), shut = demo.is('closed');
  const focus = () => setTimeout(() => title.current?.focus());
  if (over || wait) return <States demo={demo} thumb={thumb} more={{ wait: '기다리는 중', answered: '답을 냄', closed: '마감됨', late: '늦게 들어옴', revealed: '답을 엶', finished: '끝남' }} show={{ offline: null }}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>{over ? '퀴즈가 끝났어요' : '곧 시작해요'}</h3><p className="wc-muted">{over ? '다섯 문제 가운데 넷을 맞혔어요' : `${all}명이 들어왔어요. 선생님이 시작하면 문제가 나와요`}</p></div>{over && <><p>헷갈린 문제는 <b>달이 밝은 까닭</b>이에요. 점수는 나와 선생님만 봐요.</p><button className="wc-btn is-outline tw-start" onClick={() => { setOver(false); setSent(false); setOpen(false); setPick(-1); demo.back(); focus(); }}>문제 다시 보기</button></>}</div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '기다리는 중', answered: '답을 냄', closed: '마감됨', late: '늦게 들어옴', revealed: '답을 엶', finished: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">다섯 문제 가운데 3번째</p><h3 ref={title} tabIndex={-1}>달은 왜 밝게 보일까요?</h3></div>
        {off && <Notice kind="offline" title="다시 이어지는 중이에요" text={sent ? '낸 답은 남아 있어요.' : '고른 답은 이어지면 낼 수 있어요.'} />}
        {late && <Notice kind="info" title="3번째 문제부터 들어왔어요" text="앞의 두 문제는 끝난 뒤에 풀 수 있어요." />}
        {open ? <><ul className="dy-votes">{ANSWERS.slice(0, thumb ? 2 : undefined).map((a, i) => <li key={a[0]} data-right={i === right || undefined}><span><b>{a[0]}</b>{i === right && <Mark state="ok" icon="check">맞는 답</Mark>}{i === pick && !thumb && <small>내가 고른 답</small>}</span><span className="st-bar" aria-hidden="true"><i style={{ flexGrow: a[1] }} /><i data-rest="" style={{ flexGrow: all - a[1] }} /></span><span>{a[1]}명</span></li>)}</ul>
          {!thumb && <><p><b>많이 헷갈린 답</b><br />{ANSWERS[0][2]}</p><button className="wc-btn is-filled tw-start" onClick={() => { setOver(true); focus(); }}>끝까지 보기</button></>}</>
          : sent ? <><p><Icon name="check" size={20} /> <b>{ANSWERS[pick]?.[0]}</b>{shut ? '로 냈어요. 이제 바꿀 수 없어요.' : '로 냈어요. 닫히기 전까지 바꿀 수 있어요.'}</p><p className="wc-muted">{all}명 가운데 {shut ? all : 21}명이 냈어요. 무엇이 많은지는 답을 연 뒤에 보여요.</p>{!thumb && <div className="wc-row">{!shut && <button className="wc-btn is-outline" onClick={() => { setSent(false); focus(); }}>답 바꾸기</button>}<button className="wc-btn is-text" onClick={() => { setOpen(true); focus(); }}>답 열기</button></div>}</>
            : <><fieldset className="fa-set"><legend>하나를 고르세요</legend><div className="sv-picks">{ANSWERS.map((a, i) => <Pick key={a[0]} name={`${id}a`} on={pick === i} onPick={() => setPick(i)} title={a[0]} />)}</div></fieldset><p className="wc-muted">빨리 낸다고 점수를 더 받지 않아요.</p><button className="wc-btn is-filled tw-start" disabled={pick < 0 || off} onClick={() => { setSent(true); focus(); }}>{pick < 0 ? '답을 골라 주세요' : '답 내기'}</button></>}
      </div>
    </States>
  );
}

/* ── 과제 모아 보기 ── */

type Work = { id: string; title: string; subject: string; due: string; state: 'open' | 'late' | 'sent' | 'back' | 'redo'; file?: string; note?: string; group: '오늘까지' | '이번 주' | '돌려받음' };
const WORKS: Work[] = [
  { id: 'poem', title: '시 한 편 쓰기', subject: '국어', due: '오늘 오후 6시까지', state: 'open', group: '오늘까지' },
  { id: 'graph', title: '우리 반 키 그래프', subject: '수학', due: '어제까지였어요', state: 'late', group: '오늘까지', note: '12월 30일까지 늦게 낼 수 있어요. 늦으면 5점을 빼요.' },
  { id: 'map', title: '동네 지도 그리기', subject: '사회', due: '12월 30일 수요일까지', state: 'sent', group: '이번 주', file: '동네지도.png' },
  { id: 'moon', title: '달 관찰 일기', subject: '과학', due: '12월 18일에 냄', state: 'back', group: '돌려받음', note: '날마다 같은 때에 그려서 견주기 좋았어요. 다음에는 방향도 적어 보세요.' },
];
const WORD: Record<Work['state'], [string, 'ok' | 'warn' | 'bad', IconName]> = { open: ['안 냄', 'warn', 'schedule'], late: ['늦음', 'bad', 'warning'], sent: ['냈음', 'ok', 'check'], back: ['돌려받음', 'ok', 'mail'], redo: ['다시 내기', 'warn', 'undo'] };

/** 늦은 것도 없애지 않고 늦으면 어떻게 되는지 쓴다. 돌려받은 말을 점수보다 먼저 보인다. */
export function HomeworkBoard({ thumb = false }: P = {}) {
  const [works, setWorks] = useState(WORKS);
  const [at, setAt] = useState('');
  const demo = useDemoState((s) => { setWorks(s === 'redo' ? WORKS.map((w) => (w.id === 'moon' ? { ...w, state: 'redo' as const, note: '사흘 치가 빠졌어요. 더 그려서 다시 내 주세요.' } : w)) : WORKS); setAt(s === 'failed' ? 'poem' : ''); send.reset(); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const todo = works.filter((w) => ['open', 'late', 'redo'].includes(w.state)).length;
  const sheet = (w: Work) => <div className="ai-box"><h5 ref={panel} tabIndex={-1}>이것을 낼까요?</h5><p><Icon name="description" size={18} /> {w.id === 'poem' ? '겨울 창문.txt' : `${w.title}.png`} · 오늘 고침</p><p className="wc-muted">{w.state === 'late' ? '늦게 내면 5점을 빼요.' : '낸 뒤에도 내는 때까지 바꿀 수 있어요.'}</p>{send.failed && <Notice title="내지 못했어요" text="파일은 그대로 있어요. 다시 내 주세요." />}<div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go(() => { setWorks(works.map((x) => (x.id === w.id ? { ...x, state: 'sent', file: w.id === 'poem' ? '겨울 창문.txt' : `${w.title}.png`, note: undefined } : x))); setAt(''); setSay(`${josa(w.title, '을/를')} 냈어요.`); send.reset(); })}>{send.busy ? '내는 중' : send.failed ? '다시 내기' : '내기'}</button><button className="wc-btn is-text" onClick={() => { setAt(''); title.current?.focus(); }}>닫기</button></div></div>;
  return (
    <States demo={demo} thumb={thumb} more={{ redo: '다시 내기' }} show={{ failed: null, loading: <Loading what="과제" title="과제" />, empty: <Message heading="과제" icon="task_alt" title="낼 과제가 없어요" text="새 과제가 나오면 알려 드려요." action="지난 과제 보기" onAction={demo.back} />, offline: null, error: <LoadError what="과제를" heading="과제" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{todo ? `낼 것이 ${todo}개 있어요` : '다 냈어요'}</h3><p className="wc-muted">내는 때가 가까운 차례예요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어지면 낼 수 있어요. 내는 때는 그대로예요." />}
        {(['오늘까지', '이번 주', '돌려받음'] as const).slice(0, thumb ? 1 : 3).map((g) => <div key={g}><h4>{g}</h4><ul className="dy-works">{works.filter((w) => w.group === g).map((w) => { const [t, s, i] = WORD[w.state]; return <li key={w.id}><div className="tw-top"><span className="ai-grow"><b>{w.title}</b><small>{w.subject} · {w.due}</small></span><Mark state={s} icon={i}>{t}</Mark></div>
          {!thumb && <>{w.note && <p>{w.note}</p>}{w.file && <p className="wc-muted">{w.file} · 내는 때까지 바꿀 수 있어요</p>}{w.state === 'back' && <p className="wc-muted">점수 9점 / 10점</p>}{at === w.id ? sheet(w) : w.state !== 'back' && <button className={`wc-btn ${w.state === 'open' ? 'is-filled' : 'is-outline'} tw-start`} aria-label={`${w.title} ${w.state === 'sent' ? '바꾸기' : w.state === 'late' ? '늦게 내기' : '내기'}`} onClick={() => { setAt(w.id); send.reset(); setTimeout(() => panel.current?.focus()); }}>{w.state === 'sent' ? '바꾸기' : w.state === 'late' ? '늦게 내기' : w.state === 'redo' ? '다시 내기' : '내기'}</button>}</>}</li>; })}</ul></div>)}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 채점 기준표 ── */

type Rule = { id: string; name: string; steps: [string, string, number][] };
const RULES: Rule[] = [
  { id: 'idea', name: '생각', steps: [['잘함', '내 생각과 까닭이 뚜렷해요', 4], ['보통', '생각은 있지만 까닭이 적어요', 2], ['더 해요', '무엇을 말하려는지 알기 어려워요', 1]] },
  { id: 'proof', name: '근거', steps: [['잘함', '책이나 본 것을 두 가지 넘게 들어요', 4], ['보통', '근거를 한 가지 들어요', 2], ['더 해요', '근거가 없어요', 1]] },
  { id: 'words', name: '문장', steps: [['잘함', '읽기 쉽고 틀린 글자가 거의 없어요', 4], ['보통', '몇 군데 고치면 돼요', 2], ['더 해요', '읽기 어려운 곳이 많아요', 1]] },
];

/** 점수보다 설명을 먼저 쓰고 다 매기기 전에는 합계를 "아직"이라고 쓴다. AI가 고른 것은 표시하고 사람이 정한다. */
export function GradingRubric({ thumb = false }: P = {}) {
  const [on, setOn] = useState<Record<string, number>>({ idea: 0 });
  const demo = useDemoState((s) => { setOn(s === 'read' ? { idea: 0, proof: 1, words: 0 } : s === 'ai' ? { idea: 0, proof: 1 } : { idea: 0 }); send.reset(); });
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const boxes = useRef<Record<string, HTMLFieldSetElement | null>>({});
  const id = useId();
  const left = RULES.filter((r) => on[r.id] === undefined), sum = RULES.reduce((a, r) => a + (on[r.id] === undefined ? 0 : r.steps[on[r.id]][2]), 0);
  const read = demo.is('read');
  const [mine, setMine] = useState<string[]>([]);
  const back = () => { if (left.length) { setTried(true); (boxes.current[left[0].id]?.querySelector('input') as HTMLElement | null)?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ ai: 'AI가 먼저 고름', read: '학생이 봄' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{read ? '선생님이 돌려준 말' : send.done ? '최노을에게 돌려줬어요' : '최노을 · 주장하는 글'}</h3><p className="wc-muted" aria-live="polite">{left.length ? `합계는 아직이에요 · ${left.length}가지를 더 매겨 주세요` : `합계 ${sum}점 / 12점`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="매긴 것은 기기에 남아요. 이어지면 돌려줄 수 있어요." />}
        {demo.is('ai') && <Notice kind="info" title="두 가지는 AI가 먼저 골랐어요" text="읽어 보고 정해 주세요. 바꾸면 선생님이 고른 것으로 남아요." />}
        {read ? <dl className="dy-marked">{RULES.map((r) => { const s = r.steps[on[r.id] ?? 0]; return <div key={r.id}><dt>{r.name}</dt><dd><b>{s[1]}</b><small>{s[0]} · {s[2]}점</small></dd></div>; })}</dl>
          : RULES.slice(0, thumb ? 1 : undefined).map((r) => <fieldset key={r.id} ref={(e) => { boxes.current[r.id] = e; }} className="fa-set"><legend>{r.name}{demo.is('ai') && on[r.id] !== undefined && !mine.includes(r.id) && <small>AI가 고름</small>}{tried && on[r.id] === undefined && <small className="cr-warn">아직 안 매겼어요</small>}</legend><div className="sv-picks">{r.steps.slice(0, thumb ? 2 : 3).map((s, i) => <Pick key={s[0]} name={`${id}${r.id}`} on={on[r.id] === i} onPick={() => { setOn({ ...on, [r.id]: i }); setMine([...mine, r.id]); if (send.done) send.reset(); }} title={s[1]} note={s[0]} end={`${s[2]}점`} />)}</div></fieldset>)}
        {read ? <p>“까닭이 뚜렷해서 읽기 좋았어요. 책에서 본 것을 하나 더 들어 보세요.”</p> : !thumb && <><div className="ai-field"><label htmlFor={`${id}n`}>한마디</label><textarea id={`${id}n`} className="wc-input" rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} /><small>잘한 것 하나와 다음에 할 것 하나를 쓰면 좋아요</small></div>
          {send.failed && <Notice title="돌려주지 못했어요" text="매긴 것과 한마디는 그대로 있어요." />}
          {!send.done && <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={back}>{send.busy ? '돌려주는 중' : send.failed ? '다시 돌려주기' : '돌려주기'}</button>}<p className="wc-muted">{send.done ? '고치면 최노을에게 알려요.' : '돌려주기 전에는 학생에게 보이지 않아요.'}</p></>}
        <Say thumb={thumb}>{send.busy ? '돌려주는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 점수 모아 보기 ── */

type Cell = number | 'none' | 'free' | null;
const TASKS: [string, number][] = [['시 쓰기', 10], ['그래프', 20], ['지도', 10]];
const BOOK: [string, Cell[]][] = [['김하늘', [9, 18, 10]], ['박구름', [7, 'none', 8]], ['이바다', [10, 15, null]], ['최노을', ['free', 20, 9]]];
const word = (c: Cell) => (c === null ? '안 매김' : c === 'none' ? '안 냄' : c === 'free' ? '면제' : String(c));
const mean = (cs: Cell[]) => { const a = cs.map((c, i) => [c, TASKS[i][1]] as const).filter(([c]) => typeof c === 'number' || c === 'none').map(([c, m]) => [c === 'none' ? 0 : (c as number), m]); return a.length ? Math.round((a.reduce((s, x) => s + x[0], 0) / a.reduce((s, x) => s + x[1], 0)) * 100) : null; };

/** 안 냄, 0점, 면제, 안 매김을 다르게 쓴다. 고친 칸은 저장될 때까지 표시하고 실패해도 쓴 값을 지킨다. */
export function GradeBook({ thumb = false }: P = {}) {
  const [book, setBook] = useState(BOOK);
  const [edit, setEdit] = useState<[number, number] | null>(null);
  const [value, setValue] = useState('');
  const [bad, setBad] = useState('');
  const [wait, setWait] = useState<Record<string, 'busy' | 'failed'>>({});
  const demo = useDemoState((s) => { setBook(s === 'failed' ? BOOK.map((r, i) => (i === 2 ? [r[0], [10, 15, 7]] : r) as [string, Cell[]]) : BOOK); setWait(s === 'failed' ? { '2-2': 'failed' } : {}); setEdit(null); });
  const [only, setOnly] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const input = useRef<HTMLInputElement>(null);
  const cells = useRef<Record<string, HTMLButtonElement | null>>({});
  const id = useId();
  const rows = book.map((r, i) => [r, i] as const).filter(([r]) => !only || r[1].includes(null));
  const blank = book.reduce((a, r) => a + r[1].filter((c) => c === null).length, 0);
  const put = (r: number, c: number, v: Cell) => { const key = `${r}-${c}`; setBook(book.map((x, i) => (i === r ? [x[0], x[1].map((y, k) => (k === c ? v : y))] : x))); setWait((w) => ({ ...w, [key]: 'busy' })); setEdit(null); setBad(''); setTimeout(() => cells.current[key]?.focus()); later(900, () => { const no = demo.is('failed'); setWait((w) => { const n = { ...w }; if (no) n[key] = 'failed'; else delete n[key]; return n; }); setSay(no ? '저장하지 못했어요. 쓴 값은 그대로 있어요.' : `${book[r][0]} ${TASKS[c][0]}, 저장했어요.`); }); };
  const save = () => { if (!edit) return; const [r, c] = edit, n = Number(value); if (value === '' || Number.isNaN(n)) { setBad('점수를 써 주세요'); input.current?.focus(); return; } if (n > TASKS[c][1]) { setBad(`만점은 ${TASKS[c][1]}점이에요`); input.current?.focus(); return; } put(r, c, n); };
  const start = (r: number, c: number) => { setEdit([r, c]); setValue(typeof book[r][1][c] === 'number' ? String(book[r][1][c]) : ''); setBad(''); setTimeout(() => { input.current?.focus(); input.current?.select(); }); };
  const keys = (e: KeyboardEvent, r: number, c: number) => { const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (!d) return; e.preventDefault(); const at = rows.findIndex((x) => x[1] === r) + d[0]; if (rows[at]) cells.current[`${rows[at][1]}-${c + d[1]}`]?.focus(); };
  const off = demo.is('offline');
  return (
    <States demo={demo} thumb={thumb} more={{ conflict: '다른 사람이 고침' }} show={{ failed: null, loading: <Loading what="점수" title="점수 모아 보기" />, empty: <Message heading="점수 모아 보기" icon="grading" title="매긴 과제가 없어요" text="과제를 하나 매기면 여기에 모여요." action="과제 고르기" onAction={demo.back} />, offline: null }}>
      <div className="wc ai">
        <AiHead title={blank ? `안 매긴 점수 ${blank}개` : '다 매겼어요'} sub="3학년 2반 · 이름 차례" />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 점수예요. 고치는 것은 이어진 뒤에 할 수 있어요." />}
        {demo.is('conflict') && <Notice title="이선생 님이 먼저 고쳤어요" text="박구름 지도는 이제 8점이에요. 내가 쓴 7점은 저장하지 않았어요." action="내 점수로 바꾸기" onAction={() => { demo.back(); put(1, 2, 7); }} />}
        {!thumb && <label className="tr-switch"><input type="checkbox" checked={only} onChange={(e) => { setOnly(e.target.checked); setEdit(null); }} /><span>안 매긴 학생만</span></label>}
        {rows.length ? <div className="dy-book"><table><caption className="wc-visually-hidden">학생마다 과제 점수</caption><thead><tr><th scope="col">학생</th>{TASKS.map((t) => <th key={t[0]} scope="col">{t[0]}<small>{t[1]}점</small></th>)}<th scope="col">평균</th></tr></thead><tbody>{rows.slice(0, thumb ? 3 : undefined).map(([r, ri]) => { const m = mean(r[1]); return <tr key={r[0]}><th scope="row">{r[0]}</th>{r[1].map((c, ci) => { const k = `${ri}-${ci}`; return <td key={ci} data-label={TASKS[ci][0]}>{thumb ? word(c) : <button ref={(e) => { cells.current[k] = e; }} data-odd={typeof c !== 'number' || undefined} data-wait={wait[k]} aria-expanded={edit?.[0] === ri && edit[1] === ci} aria-label={`${r[0]} ${TASKS[ci][0]} ${word(c)}${typeof c === 'number' ? '점' : ''}${wait[k] === 'busy' ? ', 저장하는 중' : wait[k] ? ', 저장 못 함' : ''}, 고치기`} disabled={off} onKeyDown={(e) => keys(e, ri, ci)} onClick={() => start(ri, ci)}>{word(c)}{wait[k] && <Icon name={wait[k] === 'busy' ? 'sync' : 'error'} size={16} />}</button>}</td>; })}<td data-label="평균">{m === null ? '아직' : `${m}%`}</td></tr>; })}</tbody></table></div> : <p>안 매긴 학생이 없어요.</p>}
        {!thumb && edit && <form className="ai-box fa-form" onSubmit={(e) => { e.preventDefault(); save(); }}><div className="ai-field"><label htmlFor={`${id}v`}>{book[edit[0]][0]} · {TASKS[edit[1]][0]}</label><span className="tw-unit"><input ref={input} id={`${id}v`} className="wc-input tr-count" inputMode="decimal" value={value} aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onKeyDown={(e) => { if (e.key === 'Escape') { setEdit(null); cells.current[edit.join('-')]?.focus(); } }} onChange={(e) => { setValue(e.target.value.replace(/[^\d.]/g, '').slice(0, 5)); setBad(''); }} /> / {TASKS[edit[1]][1]}점</span><small id={`${id}e`} className={bad ? 'cr-warn' : ''}>{bad || '0점과 안 냄은 달라요'}</small></div><div className="wc-row"><button className="wc-btn is-filled">저장</button><button type="button" className="wc-btn is-outline" onClick={() => put(edit[0], edit[1], 'none')}>안 냄으로</button><button type="button" className="wc-btn is-outline" onClick={() => put(edit[0], edit[1], 'free')}>면제로</button><button type="button" className="wc-btn is-text" onClick={() => { setEdit(null); cells.current[edit.join('-')]?.focus(); }}>닫기</button></div></form>}
        {!thumb && Object.values(wait).includes('failed') && <Notice title="저장하지 못한 점수가 있어요" text="쓴 값은 그대로 있어요." action="다시 저장하기" onAction={() => { const k = Object.keys(wait).find((x) => wait[x] === 'failed')!; const [r, c] = k.split('-').map(Number); put(r, c, book[r][1][c]); }} />}
        <p className="wc-muted">평균에는 안 냄을 0점으로 넣고, 면제와 안 매김은 넣지 않아요.</p>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

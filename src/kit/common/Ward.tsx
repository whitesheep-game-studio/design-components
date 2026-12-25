import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Pair } from './office';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.27.0 병원 업무 8종.
 * 환자와 약과 값은 지어낸 예시다. 화면은 진단하거나 약을 권하지 않고 급한 정도를 점수로 매기지 않는다. 병원 규정과 보통 범위는 앱이 넘긴다고 본다.
 */

type Box = HTMLInputElement & HTMLTextAreaElement;

/* ── 병동 한눈에 보기 ── */

type Bed = { id: string; name: string; see: string; how: 'now' | 'soon' | ''; mine?: boolean; at: string };
const BEDS: Bed[] = [
  { id: '301-1', name: '김*무', see: '열이 38.5도로 올랐어요', how: 'now', mine: true, at: '오전 9시 10분' },
  { id: '302-2', name: '박*별', see: '수액이 10분쯤 뒤에 끝나요', how: 'soon', at: '오전 9시 5분' },
  { id: '303-1', name: '최*하', see: '', how: '', mine: true, at: '오전 8시 40분' },
  { id: '304-1', name: '이*강', see: '', how: '', at: '오전 8시 35분' },
  { id: '305-2', name: '', see: '', how: '', at: '' },
];

/** 살필 자리를 먼저, 까닭을 말로 쓴다. 이름은 가운데를 가리고 병 이름은 쓰지 않는다. */
export function WardBoard({ thumb = false }: P = {}) {
  const [mine, setMine] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const [last, setLast] = useState('');
  const demo = useDemoState((s) => { setMine(s === 'mine'); setSeen(s === 'calm' ? ['301-1', '302-2'] : []); setLast(''); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const list = BEDS.filter((b) => !mine || b.mine), hot = list.filter((b) => b.how && !seen.includes(b.id)), calm = list.filter((b) => !hot.includes(b));
  return (
    <States demo={demo} thumb={thumb} more={{ mine: '내 자리만', calm: '모두 괜찮음', stale: '적은 지 오래됨' }} show={{ loading: <Loading what="병동" title="3층 동쪽 병동" shape="tiles" />, offline: null, error: <LoadError what="병동을" heading="3층 동쪽 병동" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title={hot.length ? `${hot.length}곳을 먼저 살펴요` : '지금 급하게 살필 곳이 없어요'} sub={`3층 동쪽 병동, ${mine ? '내가 맡은' : ''} 환자 ${list.filter((b) => b.name).length}명`} />
        <Off demo={demo} text="아까 받은 내용이에요. 직접 가서 살펴보세요." />
        {demo.is('stale') && <Notice title="2시간 전에 적은 내용이에요" text="새로 적은 것이 없어요. 직접 가서 살펴보세요." />}
        {last && <Undo at={undo} text={`${last}호에 가 봤다고 적었어요`} onBack={() => { setSeen(seen.filter((x) => x !== last)); setLast(''); see(title); }} />}
        {hot.length > 0 && <ul className="of-beds">{hot.map((b) => <li key={b.id}><div className="dk-top"><h4>{b.id}호 {b.name}</h4><Mark state={b.how === 'now' ? 'bad' : 'warn'} icon={b.how === 'now' ? 'priority_high' : 'schedule'}>{b.how === 'now' ? '지금' : '곧'}</Mark></div><p>{b.see}</p><p className="wc-muted">{b.at}에 적음</p>{!thumb && <button className="wc-btn is-outline" aria-label={`${b.id}호, 가 봤어요`} onClick={() => { setSeen([...seen, b.id]); setLast(b.id); see(undo); }}>가 봤어요</button>}</li>)}</ul>}
        {!thumb && <><Check sw on={mine} onFlip={() => setMine(!mine)} title="내가 맡은 자리만" /><div><h4>나머지 자리</h4><ul className="of-calm">{calm.map((b) => <li key={b.id}><b>{b.id}호</b><span>{b.name || '빈 자리'}</span>{b.at && <small>{b.at}</small>}</li>)}</ul></div>
          <p className="wc-muted">급한 정도는 간호사와 의사가 적은 것이에요. 병 이름은 여기에 쓰지 않아요.</p></>}
        <Say thumb={thumb}>{mine ? `내가 맡은 자리 ${list.length}곳만 보여요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 환자 확인 ── */

/** 환자가 스스로 말하게 한다. 답을 알려 주며 묻지 않는다. 하나라도 다르면 멈춘다. */
export function PatientCheck({ thumb = false }: P = {}) {
  const [ans, setAns] = useState<Record<string, boolean>>({});
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setAns(s === 'differ' ? { a: true, b: false } : s === 'done' ? { a: true, b: true } : {}); setBad(''); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null), stop = useRef<HTMLButtonElement>(null);
  const mute = demo.is('mute');
  const asks = mute ? [['a', '팔찌를 읽어요', '팔찌에 쓰인 이름', '김나무'], ['b', '함께 온 분에게 물어요', '생년월일이 언제인가요?', '1958년 3월 12일']] : [['a', '환자에게 물어요', '성함을 말씀해 주시겠어요?', '김나무'], ['b', '환자에게 물어요', '생년월일을 말씀해 주시겠어요?', '1958년 3월 12일']];
  const wrong = asks.some(([k]) => ans[k] === false), all = asks.every(([k]) => ans[k]);
  const pick = (k: string, v: boolean) => { setAns({ ...ans, [k]: v }); setBad(''); if (!v) see(stop); };
  const go = () => { const m = asks.find(([k]) => ans[k] === undefined); if (m) { setBad(m[0]); area.current?.querySelector<HTMLElement>(`[data-n="${m[0]}"] input`)?.focus(); return; } setSay('약 드리기를 열어요. (예시)'); };
  return (
    <States demo={demo} thumb={thumb} more={{ differ: '다름', mute: '말을 못 함', done: '맞음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="약을 주기 전" title={wrong ? '멈추세요. 다른 환자일 수 있어요' : all ? '맞는 환자예요' : '맞는 환자인지 확인해요'} sub={wrong ? '약을 주지 말고 다시 확인해요' : '두 가지가 모두 맞아야 해요. 방 번호로는 확인하지 않아요'} />
        <Off demo={demo} text="팔찌와 종이 기록으로 확인해 주세요." />
        {all && <Line icon="warning" warn>알레르기가 있어요: 땅콩</Line>}
        <div ref={area} className="fa-form">{asks.slice(0, thumb ? 1 : undefined).map(([k, who, q, v]) => <Pair key={k} n={k} legend={who} on={ans[k]} onPick={(x) => pick(k, x)} err={bad === k && '들은 답이 기록과 같은지 골라 주세요'}><p className="of-ask">“{q}”</p><p>기록: <b>{v}</b></p></Pair>)}</div>
        {!thumb && (wrong ? <><Line icon="info">기록을 고치거나 다시 눌러 넘어가지 마세요. 둘이 함께 처음부터 확인해요.</Line><div className="wc-row"><button ref={stop} className="wc-btn is-filled" onClick={() => setSay('수간호사 이바다 님을 불렀어요. (예시)')}><Icon name="call" size={18} />수간호사 부르기</button><button className="wc-btn is-text" onClick={() => { setAns({}); see(title); }}>처음부터 다시</button></div></> : <button className="wc-btn is-filled tw-start" onClick={go}>약 드리기로 가기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 진료 차례 정하기 ── */

type Wait = { id: string; name: string; how: '빨리' | '보통'; why: string; min: number; came: number };
const WAITS: Wait[] = [
  { id: 'a', name: '윤*늘', how: '빨리', why: '숨이 차요', min: 12, came: 3 },
  { id: 'b', name: '정*강', how: '보통', why: '손목이 아파요', min: 48, came: 1 },
  { id: 'c', name: '한*솔', how: '보통', why: '기침이 나요', min: 20, came: 2 },
];
const JUMPS = ['더 아파졌어요', '어린아이예요', '의사가 부탁했어요'];

/** 급한 정도는 간호사가 정한다. 오래 기다린 사람은 다시 살피라고 알린다. 차례를 바꾸면 까닭을 남긴다. */
export function CareQueue({ thumb = false, again = 30 }: P & { /** 다시 살필 때까지의 분 */ again?: number } = {}) {
  const [list, setList] = useState(WAITS);
  const [call, setCall] = useState('');
  const [miss, setMiss] = useState<string[]>([]);
  const [ok, setOk] = useState<string[]>([]);
  const [jump, setJump] = useState('');
  const [note, setNote] = useState<Record<string, string>>({});
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(WAITS); setCall(s === 'called' ? 'a' : ''); setMiss(s === 'miss' ? ['a'] : []); setOk([]); setJump(s === 'jump' ? 'c' : ''); setNote({}); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const first = list[0], now = list.find((x) => x.id === call);
  return (
    <States demo={demo} thumb={thumb} more={{ called: '부름', miss: '답이 없음', jump: '차례 바꾸기' }} show={{ loading: <Loading what="기다리는 분" title="진료 차례" />, empty: <Message heading="진료 차례" icon="groups" title="기다리는 분이 없어요" text="새로 오면 급한 차례로 보여요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={now ? `${now.name} 님을 불렀어요` : first ? `다음은 ${first.name} 님이에요` : '모두 불렀어요'} sub={now ? '들어왔나요?' : `${list.length}명이 기다려요`} />
        <Off demo={demo} text="아까 받은 차례예요. 부르기 전에 직접 확인해 주세요." />
        {now ? <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setList(list.filter((x) => x.id !== now.id)); setCall(''); setSay(`${now.name} 님이 들어왔어요.`); see(title); }}>들어왔어요</button><button className="wc-btn is-outline" onClick={() => { setMiss([...miss, now.id]); setCall(''); setSay(`${now.name} 님은 차례에 그대로 있어요.`); see(title); }}>안 보여요</button></div>
          : first && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setCall(first.id); see(title); }}>{first.name} 님 {miss.includes(first.id) ? '다시 부르기' : '부르기'}</button>}
        <ol className="of-beds">{list.slice(0, thumb ? 2 : undefined).map((w, i) => { const old = w.min > again && !ok.includes(w.id); return <li key={w.id}><div className="dk-top"><h4>{i + 1}. {w.name}</h4><Mark state={w.how === '빨리' ? 'bad' : undefined} icon={w.how === '빨리' ? 'priority_high' : undefined}>{w.how}</Mark></div><p>{w.why}</p><p className="wc-muted">{w.min}분 기다림, {w.came}번째로 옴{note[w.id] && ` · 앞으로 옮김: ${note[w.id]}`}</p>
          {miss.includes(w.id) && <Mark state="warn" icon="person">불렀는데 안 보였어요. 가까이 찾아봐 주세요</Mark>}
          {old && <Mark state="warn" icon="schedule">{`${again}분이 넘었어요. 나빠지지 않았는지 다시 살펴 주세요`}</Mark>}
          {!thumb && (jump === w.id ? <div className="fa-form"><Chips area={area} legend="왜 먼저 보나요?" all={JUMPS} on={[]} onPick={(v) => { setNote({ ...note, [w.id]: v }); setList([w, ...list.filter((x) => x.id !== w.id)]); setJump(''); setSay(`${josa(w.name, '을/를')} 맨 앞으로 옮겼어요. 까닭이 남아요.`); see(title); }} /><button className="wc-btn is-text tw-start" onClick={() => setJump('')}>그만두기</button></div>
            : <div className="lv-acts">{old && <button className="wc-btn is-outline" aria-label={`${w.name} 님, 다시 살폈어요`} onClick={() => { setOk([...ok, w.id]); setSay(`${w.name} 님을 다시 살폈다고 적었어요.`); see(title); }}>다시 살폈어요</button>}{i > 0 && <button className="wc-btn is-text" aria-label={`${w.name} 님, 먼저 보기`} onClick={() => { setJump(w.id); setTimeout(() => area.current?.querySelector('button')?.focus()); }}>먼저 보기</button>}</div>)}</li>; })}</ol>
        {!thumb && <p className="wc-muted">급한 정도는 간호사가 정했어요. 아픈 까닭은 환자가 보는 화면에 나오지 않아요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 처방 넣기 전 확인 ── */

/** 멈출 것과 알아 둘 것을 가른다. 약을 권하지 않는다. 그래도 넣으려면 까닭을 남긴다. */
export function OrderCheck({ thumb = false }: P = {}) {
  const [on, setOn] = useState(false);
  const [why, setWhy] = useState('');
  const [kg, setKg] = useState('');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOn(['why', 'failed'].includes(s)); setWhy(s === 'failed' ? '전에 난 두드러기는 다른 약 때문이었어요' : ''); setKg(''); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), scale = useRef<Box>(null);
  const send = useSend(demo, title);
  const clean = demo.is('clean'), heavy = demo.is('weight'), stop = !clean && !heavy;
  const go = () => { const m = heavy && !(Number(kg) > 0) ? 'kg' : stop && !why.trim() ? 'why' : ''; setBad(m); if (m) { (m === 'kg' ? scale : box).current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ why: '그래도 넣기', weight: '몸무게 없음', clean: '걸리는 것 없음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="김나무 님, 푸른정 500mg 하루 세 번" title={send.done ? '처방을 넣었어요' : stop ? '넣기 전에 멈춰 주세요' : heavy ? '몸무게가 있어야 해요' : '걸리는 것이 없어요'} sub={send.done ? (stop ? '까닭도 함께 남았어요. 약사가 다시 봐요' : '약사가 다시 봐요') : stop ? '멈출 것 1가지, 알아 둘 것 1가지' : heavy ? '양을 셈하려면 오늘 잰 몸무게가 필요해요' : '적힌 기록 안에서만 살펴봤어요'} />
        <Off demo={demo} text="최근 기록을 볼 수 없어요. 약국에 전화로 확인해 주세요." />
        {!send.done && <>{stop && <Notice title="비슷한 약에 두드러기가 난 적이 있어요" text="푸른 갈래 약, 2024년 3월 외래에서 적음" />}
          {stop && !thumb && <div><h4>알아 둘 것</h4><ul className="ai-list"><li><span className="ai-grow"><b>지금 먹는 하늘정과 함께 먹으면 졸릴 수 있어요</b><small>하늘정, 12월 2일부터 먹음</small></span></li></ul></div>}
          {heavy && !thumb && <Field label="오늘 잰 몸무게" unit="kg" at={scale} value={kg} onChange={(v) => { setKg(v.replace(/[^\d.]/g, '')); setBad(''); }} err={bad === 'kg' && '재서 넣어 주세요. 어림으로 넣지 마세요'} hint="기록에는 2023년 것만 있어서 쓰지 않았어요" />}
          {!thumb && stop && !on && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('약 고르기로 돌아가요. (예시)')}>약 바꾸기</button><button className="wc-btn is-outline" onClick={() => { setOn(true); see(box); }}>그래도 넣기</button></div>}
          {!thumb && (!stop || on) && <>{on && stop && <Field label="왜 이 약이 필요한가요?" rows={3} at={box} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭을 써야 넣을 수 있어요'} hint="약사와 간호사가 함께 봐요" />}{send.failed && <Notice title="넣지 못했어요" text="적은 까닭은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="처방 넣기" busy="넣는 중" again="다시 넣기" onGo={go} />{on && <button className="wc-btn is-text" onClick={() => { setOn(false); setBad(''); see(title); }}>돌아가기</button>}</div></>}
          {!thumb && <p className="wc-muted">이 화면은 약을 권하지 않아요. 정하는 사람은 의사예요.</p>}</>}
        <Say thumb={thumb}>{send.busy ? '넣는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 약 드리기 ── */

const MEDS = [{ id: 'a', name: '푸른정 500mg', how: '1알, 먹는 약' }, { id: 'b', name: '맑은시럽', how: '5mL, 먹는 약' }, { id: 'c', name: '하늘주사', how: '1병, 혈관으로' }];
const NOT = ['자고 있어요', '안 드신다고 해요', '검사 때문에 굶어요'];

/** 약을 하나씩 찍고 하나씩 적는다. 다른 약이면 멈춘다. 못 준 약에는 까닭이 있다. */
export function MedRound({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [scan, setScan] = useState<string[]>([]);
  const [skip, setSkip] = useState('');
  const [wrong, setWrong] = useState(false);
  const [last, setLast] = useState('');
  const [fixed, setFixed] = useState(false);
  const demo = useDemoState((s) => { setGot(s === 'done' ? { a: 'ok', b: 'ok', c: NOT[2] } : {}); setScan([]); setSkip(s === 'skip' ? 'b' : ''); setWrong(s === 'wrong'); setLast(''); setFixed(false); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), area = useRef<HTMLFieldSetElement>(null), warn = useRef<HTMLButtonElement>(null);
  const left = MEDS.filter((m) => !got[m.id]).length;
  const put = (id: string, v: string) => { setGot({ ...got, [id]: v }); setSkip(''); setLast(id); see(undo); };
  const med = MEDS.find((m) => m.id === last);
  return (
    <States demo={demo} thumb={thumb} more={{ wrong: '다른 약', skip: '못 줌', late: '늦음', done: '다 적음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="301-1호 김나무 님, 두 가지로 확인했어요" title={left ? `오전 9시 약 ${left}가지가 남았어요` : '오전 9시 약을 다 적었어요'} sub={demo.is('late') ? '1시간 10분 늦었어요. 줘도 되는지 의사에게 먼저 물어보세요' : '약을 하나씩 찍고 바로 적어요'} />
        <Off demo={demo} text="적은 것은 기기에 남고, 이어지면 올라가요." />
        {wrong && <Notice title="다른 약이에요. 주지 마세요" text="찍은 것: 푸른정 250mg. 처방: 푸른정 500mg"><button ref={warn} className="wc-btn is-outline" onClick={() => { setWrong(false); see(title); }}>제자리에 두고 다시 찍기</button></Notice>}
        {last && med && <Undo at={undo} text={`${med.name}, ${got[last] === 'ok' ? '줬다고' : '못 줬다고'} 적었어요`} onBack={() => { const n = { ...got }; delete n[last]; setGot(n); setLast(''); setFixed(true); see(title); }} />}
        <ol className="of-beds">{MEDS.slice(0, thumb ? 2 : undefined).map((m) => { const v = got[m.id], ready = scan.includes(m.id); return <li key={m.id}><div className="dk-top"><h4>{m.name}</h4>{v ? <Mark state={v === 'ok' ? 'ok' : 'warn'} icon={v === 'ok' ? 'check' : 'info'}>{v === 'ok' ? '줬어요' : '못 줬어요'}</Mark> : ready && <Mark state="ok" icon="check">맞는 약이에요</Mark>}</div><p>{m.how}</p>{v && v !== 'ok' && <p className="wc-muted">{v}. 의사에게 알려 주세요</p>}
          {!v && !thumb && (skip === m.id ? <div className="fa-form"><Chips area={area} legend="왜 못 줬나요?" all={NOT} on={[]} onPick={(x) => put(m.id, x)} /><button className="wc-btn is-text tw-start" onClick={() => setSkip('')}>그만두기</button></div>
            : <div className="lv-acts">{ready ? <button className="wc-btn is-filled" disabled={wrong} aria-label={`${m.name}, 줬어요`} onClick={() => put(m.id, 'ok')}>줬어요</button> : <button className="wc-btn is-filled" disabled={wrong} aria-label={`${m.name} 찍기`} onClick={() => setScan([...scan, m.id])}><Icon name="qr_code_scanner" size={18} />찍기</button>}<button className="wc-btn is-text" aria-label={`${m.name}, 못 줬어요`} onClick={() => { setSkip(m.id); setTimeout(() => area.current?.querySelector('button')?.focus()); }}>못 줬어요</button></div>)}</li>; })}</ol>
        <Say thumb={thumb}>{fixed && !last ? '되돌렸어요. 고친 기록이 남아요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 간호 기록 ── */

/** 본 것, 한 일, 뒤에 어땠는지를 가른다. 고친 글은 전 글이 남는다. */
export function NursingNote({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(false);
  const [saw, setSaw] = useState('');
  const [did, setDid] = useState('');
  const [then, setThen] = useState('');
  const [time, setTime] = useState('09:20');
  const [bad, setBad] = useState('');
  const [mine, setMine] = useState<{ t: string; saw: string; did: string; then: string } | null>(null);
  const [old, setOld] = useState(false);
  const demo = useDemoState((s) => { setOpen(['write', 'late', 'failed'].includes(s)); setSaw(s === 'failed' ? '이마가 뜨겁고 열이 38.5도예요.' : ''); setDid(s === 'failed' ? '의사에게 알리고 물수건을 올렸어요.' : ''); setThen(''); setTime(s === 'late' ? '07:10' : '09:20'); setBad(''); setMine(null); setOld(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const late = time < '08:30';
  const save = () => { const m = !saw.trim() ? 'saw' : !did.trim() ? 'did' : ''; setBad(m); if (m) { (m === 'saw' ? a : b).current?.focus(); return; } send.go(() => { setMine({ t: time, saw, did, then }); setOpen(false); setSaw(''); setDid(''); setThen(''); send.reset(); }); };
  const h = (t: string) => { const [x, y] = t.split(':').map(Number); return `${x < 12 ? '오전' : '오후'} ${(x + 11) % 12 + 1}시${y ? ` ${y}분` : ''}`; };
  return (
    <States demo={demo} thumb={thumb} more={{ write: '적는 중', late: '늦게 적음', locked: '남의 글' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title="김나무 님 간호 기록" sub={`오늘 ${mine ? 3 : 2}번 적었어요`} />
        <Off demo={demo} text="적은 글은 기기에 남고, 이어지면 올라가요." />
        {demo.is('locked') && <Notice kind="info" lock title="박별 간호사가 적은 글이에요" text="내가 고칠 수 없어요. 다르게 봤으면 새 기록으로 적어 주세요." />}
        {!thumb && (open ? <div className="ai-box fa-form"><h4>새 기록</h4><Field label="있었던 때" type="time" short value={time} onChange={setTime} hint={late ? '지금은 오전 9시 25분이에요. 늦게 적은 것이라고 함께 남아요' : undefined} />
          <Field label="본 것" rows={2} at={a} value={saw} onChange={(v) => { setSaw(v); setBad(''); }} err={bad === 'saw' && '본 것을 써 주세요'} hint="본 대로, 잰 대로 써요. 예: 이마가 뜨겁고 38.5도예요" /><Field label="한 일" rows={2} at={b} value={did} onChange={(v) => { setDid(v); setBad(''); }} err={bad === 'did' && '한 일을 써 주세요. 없으면 ‘지켜봄’이라고 써요'} /><Field label="뒤에 어땠는지 (나중에 써도 돼요)" rows={2} value={then} onChange={setThen} />
          {send.failed && <Notice title="저장하지 못했어요" text="적은 글은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="저장하기" busy="저장하는 중" again="다시 저장하기" onGo={save} /><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>닫기</button></div></div>
          : <button className="wc-btn is-filled tw-start" onClick={() => { setOpen(true); see(a); }}><Icon name="add" size={18} />기록 적기</button>)}
        <ol className="ai-list dk-log">{mine && <li><div className="ai-grow"><small><time dateTime={mine.t}>{h(mine.t)}</time>, 나{mine.t < '08:30' && ' · 오전 9시 25분에 늦게 적음'}</small><p><b>본 것</b> {mine.saw}</p><p><b>한 일</b> {mine.did}</p>{mine.then ? <p><b>뒤에</b> {mine.then}</p> : <Mark state="warn" icon="schedule">뒤에 어땠는지 아직 안 썼어요</Mark>}</div></li>}
          <li><div className="ai-grow"><small><time dateTime="08:10">오전 8시 10분</time>, 나 · 고친 글</small><p><b>본 것</b> 아침을 반쯤 드셨어요.</p><p><b>한 일</b> 물을 더 드렸어요.</p><p><b>뒤에</b> 물 한 컵을 다 드셨어요.</p>{old && <p className="wc-muted">전 글: 아침을 다 드셨어요. 오전 8시 12분에 고침</p>}{!thumb && <button className="wc-btn is-text" aria-expanded={old} onClick={() => setOld(!old)}>{old ? '전 글 접기' : '전 글 보기'}</button>}</div></li>
          {!thumb && <li><div className="ai-grow"><small><time dateTime="06:00">오전 6시</time>, 박별</small><p><b>본 것</b> 잘 주무셨어요. 36.8도예요.</p><p><b>한 일</b> 지켜봄</p></div></li>}</ol>
        {!thumb && <p className="wc-muted">환자가 자기 기록을 보여 달라고 할 수 있어요. 본 대로 써 주세요.</p>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 수술 확인 ── */

const STOPS = [
  { name: '마취 전', all: ['환자가 이름과 받을 수술을 스스로 말했어요', '수술할 자리에 표시가 있어요', '알레르기가 있는지 물었어요'] },
  { name: '자르기 전', all: ['모두 이름과 맡은 일을 말했어요', '환자, 자리, 수술 이름을 소리 내어 읽었어요', '걱정되는 것을 서로 말했어요'] },
  { name: '나가기 전', all: ['한 수술의 이름을 적었어요', '떼어 낸 것에 이름표를 붙였어요', '깨어난 뒤 조심할 것을 말했어요'] },
];

/** 세 때마다 모두 멈춘다. 하나라도 비면 다음으로 가지 못한다. 확인할 것은 병원 규정에서 받는다. */
export function SurgeryCheck({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const [stop, setStop] = useState(false);
  const [n, setN] = useState({ a: '', b: '' });
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setAt(s === 'last' ? 2 : s === 'done' ? 3 : s === 'second' ? 1 : 0); setOn([]); setBad(''); setStop(s === 'stop'); setN({ a: '', b: '' }); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null), first = useRef<Box>(null), back = useRef<HTMLButtonElement>(null);
  const s = STOPS[at], left = s ? s.all.filter((x) => !on.includes(x)).length : 0;
  const go = () => {
    const i = s.all.findIndex((x) => !on.includes(x));
    if (i >= 0) { setBad('check'); area.current?.querySelectorAll('input')[i]?.focus(); return; }
    if (at === 2 && (!n.a || !n.b)) { setBad('count'); first.current?.focus(); return; }
    if (at === 2 && n.a !== n.b) { setStop(true); see(back); return; }
    setAt(at + 1); setOn([]); setBad(''); see(title);
  };
  return (
    <States demo={demo} thumb={thumb} more={{ second: '자르기 전', last: '나가기 전', stop: '안 맞음', done: '다 함' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="김나무 님, 오른쪽 무릎" title={stop ? '모두 멈춰 주세요' : s ? `${s.name}, 모두 멈추고 확인해요` : '세 번 모두 확인했어요'} sub={stop ? '맞을 때까지 다음으로 가지 않아요' : s ? '한 사람이 읽고, 맡은 사람이 소리 내어 답해요' : '오전 11시 40분에 끝났어요'} />
        <Off demo={demo} text="종이 확인표를 쓰고, 이어지면 옮겨 적어요." />
        <ol className="of-three">{STOPS.map((x, i) => <li key={x.name} data-state={i < at ? 'done' : i === at ? 'now' : undefined} aria-current={i === at ? 'step' : undefined}><span className="tr-dot" aria-hidden="true">{i < at ? <Icon name="check" size={18} /> : i + 1}</span><span>{x.name}<span className="wc-visually-hidden">{i < at ? ', 했어요' : i === at ? ', 지금' : ''}</span></span></li>)}</ol>
        {stop ? <><Notice title={at === 2 ? `거즈와 바늘 수가 달라요${n.a ? `: 앞 ${n.a}, 지금 ${n.b}` : ''}` : '확인한 것이 서로 달라요'} text={at === 2 ? '다시 세고, 찾을 때까지 덮지 않아요. 집도의에게 바로 말해 주세요.' : '집도의와 마취의에게 바로 말하고 기록을 함께 봐 주세요.'} />{!thumb && <button ref={back} className="wc-btn is-filled tw-start" onClick={() => { setStop(false); setOn([]); setN({ a: '', b: '' }); see(title); }}>처음부터 다시 확인하기</button>}</>
          : s && <><div ref={area} className="ai-list" role="group" aria-label={`${s.name} 확인할 것`}>{s.all.slice(0, thumb ? 2 : undefined).map((x) => <Check key={x} on={on.includes(x)} onFlip={() => { setOn(on.includes(x) ? on.filter((y) => y !== x) : [...on, x]); setBad(''); }} title={x} />)}</div>
            {bad === 'check' && <p className="cr-warn" role="alert">{left}가지가 남았어요. 소리 내어 확인한 뒤 눌러 주세요</p>}
            {!thumb && at === 2 && <><div className="of-count"><Field label="처음에 센 수" unit="개" at={first} value={n.a} onChange={(v) => { setN({ ...n, a: v.replace(/\D/g, '') }); setBad(''); }} /><Field label="지금 센 수" unit="개" value={n.b} onChange={(v) => { setN({ ...n, b: v.replace(/\D/g, '') }); setBad(''); }} /></div>{bad === 'count' && <p className="cr-warn" role="alert">거즈와 바늘을 세어 두 칸에 넣어 주세요</p>}</>}
            {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={go}>{at === 2 ? '확인 끝내기' : `${s.name} 확인 끝내기`}</button><button className="wc-btn is-outline" onClick={() => { setStop(true); see(back); }}>안 맞아요</button></div>}</>}
        <Say thumb={thumb}>{say || (s && !stop && on.length ? `${left}가지 남았어요.` : '')}</Say>
      </div>
    </States>
  );
}

/* ── 급한 검사 알리기 ── */

/** 들은 사람이 값을 다시 말해야 알린 것이다. 닿지 않으면 다음 사람에게 전화한다. */
export function CriticalResult({ thumb = false, value = '6.8' }: P & { value?: string } = {}) {
  const [who, setWho] = useState(0);
  const [heard, setHeard] = useState('');
  const [step, setStep] = useState<'call' | 'read'>('call');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setWho(s === 'next' ? 1 : 0); setStep(['wrong', 'failed'].includes(s) ? 'read' : 'call'); setHeard(s === 'wrong' ? '5.8' : s === 'failed' ? value : ''); setBad(s === 'wrong' ? 'diff' : ''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const MEN = [['윤하늘', '맡은 의사'], ['정강', '당직 의사'], ['노을', '내과 과장']], man = MEN[who];
  const go = () => { const m = !heard.trim() ? 'none' : Number(heard) !== Number(value) ? 'diff' : ''; setBad(m); if (m) { box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ next: '안 받음', wrong: '다르게 들음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="301-1호 김나무 님, 피 검사" title={send.done ? `${man[0]} 의사에게 알렸어요` : '바로 알려야 하는 값이에요'} sub={send.done ? '값을 다시 말한 것까지 남았어요' : '나온 지 8분 됐어요'} />
        <Off demo={demo} text="전화는 할 수 있어요. 알린 것은 종이에 적었다가 옮겨 주세요." />
        <div className="ai-box of-term"><p>칼륨</p><p className="of-val">{value} <small>mmol/L</small></p><p className="wc-muted">보통 3.5~5.1, 오전 10시 4분에 나옴</p></div>
        {!thumb && (send.done ? <Kv rows={[['알린 때', '오전 10시 12분'], ['들은 사람', `${man[0]}, ${man[1]}`], ['다시 말한 값', `${heard} mmol/L`]]} />
          : <>{who > 0 && <Line icon="call">{MEN[who - 1][0]} {MEN[who - 1][1]}가 오전 10시 9분에 받지 않았어요</Line>}
            {step === 'call' ? <><div><h4>알릴 사람</h4><p>{man[0]}, {man[1]}</p></div><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setStep('read'); see(box); }}><Icon name="call" size={18} />{man[0]} 의사에게 전화</button>{who < MEN.length - 1 && <button className="wc-btn is-outline" onClick={() => { setWho(who + 1); see(title); }}>안 받아요</button>}</div><p className="wc-muted">문자만 보낸 것은 알린 것이 아니에요.</p></>
              : <div className="ai-box fa-form"><h4>이렇게 말해 주세요</h4><p>“들으신 값을 다시 말씀해 주시겠어요?”</p><Field label="의사가 다시 말한 값" short at={box} value={heard} onChange={(v) => { setHeard(v.replace(/[^\d.]/g, '')); setBad(''); }} err={bad === 'none' ? '들은 값을 넣어 주세요' : bad === 'diff' && `${value}이 아니에요. 다시 말하고 한 번 더 들어 주세요`} hint="단위는 mmol/L" />
                {send.failed && <Notice title="남기지 못했어요" text="적은 값은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="알렸다고 남기기" busy="남기는 중" again="다시 남기기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setStep('call'); setHeard(''); setBad(''); if (who < 2) setWho(who + 1); see(title); }}>안 받아요</button></div></div>}</>)}
        <Say thumb={thumb}>{send.busy ? '남기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

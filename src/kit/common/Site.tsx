import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import { Sel } from './club';
import { Choose, first, hours } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, comma, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Bar, clock } from './office';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './press.css';
import './yard.css';

/*
 * WSDS 1.32.0 건설 현장 8종.
 * 현장과 사람, 무게는 지어낸 예시다. 화면은 안전하다고 말하지 않고, 멈추는 길은 늘 열려 있다. 기준은 앱이 넘긴다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/* ── 작업 일보 ── */

type Crew = { t: string; n: number; ok?: boolean };
const CREW: Crew[] = [{ t: '철근', n: 8 }, { t: '거푸집', n: 6 }, { t: '전기', n: 2 }];

/** 어제 것에서 사람을 불러오되 하나씩 맞는지 누른다. 보낸 뒤에는 덧붙이기만 된다. */
export function SiteDiary({ thumb = false }: P = {}) {
  const [crew, setCrew] = useState(CREW);
  const [work, setWork] = useState('');
  const [stop, setStop] = useState(false);
  const [why, setWhy] = useState('');
  const [from, setFrom] = useState('14:00');
  const [to, setTo] = useState('15:30');
  const [bad, setBad] = useState('');
  const [more, setMore] = useState('');
  const [added, setAdded] = useState<string[]>([]);
  const demo = useDemoState((s) => { const full = s === 'failed' || s === 'stopped'; setCrew(CREW.map((c) => ({ ...c, ok: full }))); setWork(full ? '3층 바닥 철근 깔기, 절반 마침' : ''); setStop(s === 'stopped'); setWhy(s === 'stopped' ? '바람이 세서 크레인을 멈춤' : ''); setFrom('14:00'); setTo('15:30'); setBad(''); setMore(''); setAdded([]); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null), w = useRef<Box>(null), y = useRef<Box>(null), t = useRef<Box>(null), m = useRef<Box>(null);
  const send = useSend(demo, title);
  const all = crew.reduce((a, c) => a + c.n, 0), late = demo.is('late');
  const set = (i: number, c: Partial<Crew>) => { setCrew(crew.map((x, j) => (j === i ? { ...x, ...c } : x))); setBad(''); };
  const go = () => { const b = crew.some((c) => !c.ok) ? 'crew' : !work.trim() ? 'work' : stop && (!from || !to || to <= from) ? 'time' : stop && !why.trim() ? 'why' : ''; setBad(b); if (b === 'crew') { list.current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } if (b) { (b === 'work' ? w : b === 'time' ? t : y).current?.focus(); return; } send.go(); };
  const add = () => { if (!more.trim()) { setBad('more'); m.current?.focus(); return; } setAdded([...added, more.trim()]); setMore(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ stopped: '멈춘 때 있음', late: '뒤늦게 씀' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${late ? '12월 27일 일요일' : '12월 28일 월요일'}, 새싹 도서관 현장`} title={send.done ? '일보를 보냈어요' : `오늘 온 사람 ${all}명`} sub={send.done ? '이제 고치지 못하고 덧붙일 수 있어요' : '맑음, 아침 영하 2도, 낮 6도. 날씨는 저절로 넣었어요'} />
        <Off demo={demo} text="쓴 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {late && <Line icon="schedule" warn>하루 늦게 쓰고 있어요. 쓴 때 12월 28일도 함께 남아요</Line>}
        {send.done ? <><Kv rows={[...crew.map((c) => [c.t, `${c.n}명`] as [string, string]), ['한 일', work], ...(stop ? [['멈춘 때', `${from}~${to}, ${why}`] as [string, string]] : [])]} />{added.map((x, i) => <Line key={i} icon="add">오후 6시에 덧붙임: {x}</Line>)}{!thumb && <><Field label="덧붙이기" at={m} value={more} onChange={(v) => { setMore(v); setBad(''); }} err={bad === 'more' && '덧붙일 말을 써 주세요'} /><button className="wc-btn is-outline tw-start" onClick={add}>덧붙이기</button></>}</>
          : <><section><h4>어제 것에서 불러온 사람</h4><ul ref={list} className="ai-list">{crew.map((c, i) => <li key={c.t} className="lv-wrap"><span className="ai-grow"><Check on={!!c.ok} onFlip={() => set(i, { ok: !c.ok })} title={`${c.t} ${c.n}명`} note={c.ok ? '오늘도 맞아요' : '맞는지 봐 주세요'} /></span>{!thumb && <span className="yd-count">{([['줄이기', -1, 'remove'], ['늘리기', 1, 'add']] as const).map(([n, d, icon]) => <button key={n} className="wc-icon-btn" aria-label={`${c.t} ${c.n}명, ${n}`} aria-disabled={c.n + d < 0 || undefined} onClick={() => { if (c.n + d >= 0) set(i, { n: c.n + d, ok: true }); }}><Icon name={icon} size={20} /></button>)}</span>}</li>)}</ul>{bad === 'crew' && <small className="cr-warn">아직 안 본 줄이 있어요</small>}</section>
            {!thumb && <><Field label="오늘 한 일과 자리" at={w} rows={2} value={work} onChange={(v) => { setWork(v); setBad(''); }} hint="예: 3층 바닥 철근 깔기, 절반 마침" err={bad === 'work' && '한 줄이라도 써 주세요'} />
              <Check on={stop} onFlip={() => { setStop(!stop); setBad(''); }} title="일이 멈춘 때가 있어요" note="까닭과 함께 남겨 두면 나중에 다툴 일이 줄어요" />
              {stop && <div className="ai-box fa-form"><div className="yd-two"><Field label="몇 시부터" type="time" value={from} onChange={(v) => { setFrom(v); setBad(''); }} /><Field label="몇 시까지" at={t} type="time" value={to} onChange={(v) => { setTo(v); setBad(''); }} err={bad === 'time' && '시작보다 늦어야 해요'} /></div><Field label="왜 멈췄나요?" at={y} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭을 써 주세요'} /></div>}
              {send.failed && <Notice title="보내지 못했어요" text="쓴 것은 그대로 있어요." />}<Go send={send} demo={demo} label="일보 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 도면 보기 ── */

type Fix = { n: number; t: string; x: number; y: number; w: number; h: number };
const FIXES: Fix[] = [{ n: 1, t: '문을 왼쪽으로 300mm 옮김', x: 96, y: 128, w: 88, h: 52 }, { n: 2, t: '창 너비 1,500에서 1,800으로', x: 236, y: 12, w: 112, h: 40 }];

/** 판과 날짜를 도면보다 먼저 쓴다. 옛 판은 흐리게 하고 새 판을 여는 버튼을 준다. 바뀐 곳은 번호와 글로도 보인다. */
export function DrawingViewer({ thumb = false }: P = {}) {
  const [old, setOld] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [on, setOn] = useState(0);
  const [ask, setAsk] = useState(false);
  const [text, setText] = useState('');
  const [bad, setBad] = useState(false);
  const [asked, setAsked] = useState('');
  const demo = useDemoState((s) => { setOld(s === 'old'); setZoom(1); setOn(0); setAsk(s === 'failed'); setText(s === 'failed' ? '창과 기둥 사이가 몇 mm인가요?' : ''); setBad(false); setAsked(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), plan = useRef<HTMLDivElement>(null), box = useRef<Box>(null);
  const send = useSend(demo);
  const show = (f: Fix) => { const z = Math.max(zoom, 2), k = z; setZoom(z); setOn(f.n); setTimeout(() => { const p = plan.current; if (p) { const u = (p.clientWidth * k) / 400; p.scrollTo({ left: (f.x + f.w / 2) * u - p.clientWidth / 2, top: (f.y + f.h / 2) * u - p.clientHeight / 2 }); p.focus(); } }); };
  const go = () => { if (!text.trim()) { setBad(true); box.current?.focus(); return; } send.go(() => { setAsked(text.trim()); setAsk(false); setText(''); send.reset(); see(title); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ old: '옛 판' }} show={{ loading: <Loading what="도면" shape="media" title="2층 평면" />, failed: null, offline: null, error: <LoadError what="도면을" heading="2층 평면" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="A-201, 2층 평면" title={old ? '3번째 판, 옛 도면이에요' : '4번째 판, 지금 쓰는 도면'} sub={old ? '11월 30일에 나왔어요. 12월 21일에 새 판이 나왔어요' : '12월 21일에 나왔어요. 바뀐 곳이 2곳 있어요'} />
        <Off demo={demo} text="오늘 오전 7시 40분에 받아 둔 도면이에요. 그 뒤에 새 판이 나왔을 수 있어요." />
        {old && <Notice title="이 도면으로 일하지 말아 주세요" text="문과 창의 자리가 바뀌었어요." />}
        {old && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setOld(false); see(title); }}>4번째 판 열기</button>}
        <div ref={plan} className="yd-plan" data-old={old ? '' : undefined} tabIndex={thumb ? undefined : 0} role="group" aria-label={`2층 평면 그림, ${zoom}배. 방 둘과 복도, 문 하나, 창 하나`}>
          <svg viewBox="0 0 400 240" style={{ width: `${zoom * 100}%` }} aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="5"><path d="M20 30H250M330 30H380V210H20V30M200 30V150M20 155H105M165 155H380" /><path strokeWidth="2" d="M250 26H330M250 34H330M105 155A60 60 0 0 1 165 95V155" /></g><text x="80" y="90">열람실</text><text x="262" y="100">회의실</text><text x="280" y="188">복도</text>{!old && FIXES.map((f) => <g key={f.n} data-on={on === f.n ? '' : undefined}><rect className="yd-cloud" x={f.x} y={f.y} width={f.w} height={f.h} rx="14" /><circle className="yd-no" cx={f.x + f.w} cy={f.y + f.h} r="11" /><text x={f.x + f.w} y={f.y + f.h + 5}>{f.n}</text></g>)}</svg>
        </div>
        {!thumb && <div className="wc-row"><button className="wc-icon-btn" aria-label="작게 보기" aria-disabled={zoom <= 1 || undefined} onClick={() => setZoom(Math.max(1, zoom - 1))}><Icon name="zoom_out" /></button><span aria-live="polite">{zoom}배</span><button className="wc-icon-btn" aria-label="크게 보기" aria-disabled={zoom >= 4 || undefined} onClick={() => setZoom(Math.min(4, zoom + 1))}><Icon name="zoom_in" /></button></div>}
        {!old && <section><h4>바뀐 곳</h4><ol className="ai-list">{FIXES.map((f) => <li key={f.n} className="lv-wrap"><span className="ai-grow"><b>{f.n}. {f.t}</b></span>{!thumb && <button className="wc-btn is-outline" aria-label={`${f.n}번 바뀐 곳 보기`} aria-pressed={on === f.n} onClick={() => show(f)}>그 자리 보기</button>}</li>)}</ol></section>}
        {asked && <Line icon="help">물어봤어요: {asked} 답이 오면 알려 드려요</Line>}
        {!old && !thumb && (ask ? <div className="ai-box fa-form"><Field label="무엇이 궁금한가요?" at={box} value={text} onChange={(v) => { setText(v); setBad(false); }} hint="치수가 없으면 화면으로 재지 말고 물어봐 주세요" err={bad && '물어볼 말을 써 주세요'} />{send.failed && <Notice title="보내지 못했어요" text="쓴 말은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="설계한 곳에 묻기" busy="보내는 중" again="다시 묻기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setAsk(false); see(title); }}>그만두기</button></div></div> : <button className="wc-btn is-outline tw-start" disabled={demo.is('offline')} onClick={() => { setAsk(true); see(box); }}>도면에 없는 것 물어보기</button>)}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 고칠 곳 목록 ── */

type Flaw = { id: string; at: string; t: string; who: string; due: string; late?: boolean; s: 'open' | 'fixed' | 'ok'; why?: string };
const FLAWS: Flaw[] = [{ id: 'a', at: '2층 욕실, 문 왼쪽 벽', t: '타일 한 장이 깨짐', who: '한결 타일', due: '12월 29일', s: 'fixed' }, { id: 'b', at: '1층 열람실, 창 아래', t: '콘센트가 안 켜짐', who: '새길 전기', due: '12월 26일', late: true, s: 'open' }, { id: 'c', at: '1층 계단, 셋째 단', t: '미끄럼막이가 들뜸', who: '한결 타일', due: '12월 30일', s: 'open' }];

/** 고쳤어요와 확인했어요를 가른다. 맡은 곳은 고쳤다고만, 확인하는 사람은 닫거나 까닭을 써서 돌려보낸다. */
export function PunchList({ thumb = false }: P = {}) {
  const [list, setList] = useState(FLAWS);
  const [role, setRole] = useState('check');
  const [back, setBack] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const [was, setWas] = useState<{ l: Flaw[]; t: string } | null>(null);
  const demo = useDemoState((s) => { setList(s === 'done' ? FLAWS.map((f) => ({ ...f, s: 'ok', late: false })) : FLAWS); setRole('check'); setBack(''); setWas(null); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), box = useRef<Box>(null);
  const left = list.filter((f) => f.s !== 'ok'), wait = left.filter((f) => f.s === 'fixed').length;
  const rank = (f: Flaw) => (f.s === 'ok' ? 3 : f.s === (role === 'check' ? 'fixed' : 'open') ? (f.late ? 0 : 1) : 2);
  const put = (id: string, c: Partial<Flaw>, t: string) => { setWas({ l: list, t }); setList(list.map((f) => (f.id === id ? { ...f, ...c } : f))); setBack(''); see(undo); };
  const again = (f: Flaw) => { if (!why.trim()) { setBad(true); box.current?.focus(); return; } put(f.id, { s: 'open', why: why.trim() }, `${josa(f.at, '을/를')} 돌려보냈어요`); };
  return (
    <States demo={demo} thumb={thumb} more={{ done: '모두 닫힘' }} show={{ empty: <Message heading="고칠 곳" icon="checklist" title="아직 적은 곳이 없어요" text="돌아보며 고칠 곳을 사진과 함께 적어 주세요." />, loading: <Loading what="고칠 곳" title="고칠 곳" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="새싹 도서관, 넘겨주기 전" title={left.length ? `고칠 곳 ${left.length}곳 남음` : '고칠 곳을 모두 닫았어요'} sub={wait ? `${wait}곳은 고쳤다고 해요. 가서 확인해 주세요` : left.length ? '모두 고치는 중이에요' : '확인한 사람과 날이 함께 남아 있어요'} />
        <Off demo={demo} text="받아 둔 목록이에요. 이어지면 표시할 수 있어요." />
        {!thumb && <Sel label="누구로 보나요?" value={role} all={[['check', '확인하는 사람'], ['build', '고치는 곳']]} onChange={(v) => { setRole(v); setBack(''); setWas(null); }} />}
        {was && !thumb && <Undo at={undo} text={was.t} onBack={() => { setList(was.l); setWas(null); see(title); }} />}
        <ul className="ai-list">{[...list].sort((a, b) => rank(a) - rank(b)).map((f) => <li key={f.id} className="lv-wrap"><span className="ai-grow"><b>{f.at}</b><small>{f.t}</small><small>{f.who}, {f.due}까지{f.late && f.s === 'open' ? '. 2일 지났어요' : ''}</small>{f.why && f.s === 'open' && <small>다시 고칠 까닭: {f.why}</small>}</span><Mark state={f.s === 'ok' ? 'ok' : f.s === 'fixed' ? undefined : f.late ? 'bad' : 'warn'} icon={f.s === 'ok' ? 'check' : f.s === 'fixed' ? 'visibility' : f.late ? 'schedule' : 'handyman'}>{f.s === 'ok' ? '확인함' : f.s === 'fixed' ? '확인 기다림' : f.late ? '늦음' : '고칠 것'}</Mark>
          {!thumb && !demo.is('offline') && back !== f.id && (role === 'check' ? f.s === 'fixed' && <span className="pr-acts"><button className="wc-btn is-filled" aria-label={`${f.at}, 확인했어요`} onClick={() => put(f.id, { s: 'ok' }, `${josa(f.at, '을/를')} 닫았어요`)}>확인했어요</button><button className="wc-btn is-outline" aria-label={`${f.at}, 다시 고쳐 주세요`} onClick={() => { setBack(f.id); setWhy(''); setBad(false); see(box); }}>다시 고쳐 주세요</button></span> : f.s === 'open' && <button className="wc-btn is-outline" aria-label={`${f.at}, 고쳤어요`} onClick={() => put(f.id, { s: 'fixed' }, `${josa(f.at, '을/를')} 고쳤다고 알렸어요`)}>고쳤어요</button>)}
          {!thumb && back === f.id && <div className="ai-box fa-form of-wide"><Field label="무엇이 아직인가요?" at={box} value={why} onChange={(v) => { setWhy(v); setBad(false); }} err={bad && '까닭을 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => again(f)}>돌려보내기</button><button className="wc-btn is-text" onClick={() => { setBack(''); see(title); }}>그만두기</button></div></div>}</li>)}</ul>
              </div>
    </States>
  );
}

/* ── 레미콘 받기 ── */

type Truck = { ask: string[]; got: string[]; mixed: number };
const NAMES = ['강도', '슬럼프', '자갈 크기'];
const UNIT = ['MPa', 'mm', 'mm'];
const TRUCK: Truck = { ask: ['24', '150', '25'], got: ['24', '150', '25'], mixed: 560 };

/** 시킨 것과 온 것을 나란히 쓴다. 정한 때가 지나면 받기 대신 책임자에게 묻는다. 정한 분은 앱이 넘긴다. */
export function ConcretePour({ thumb = false, most = 120, now = 605, slack = 25 }: P & { /** 비빈 뒤 다 부을 때까지 정한 분 */ most?: number; /** 지금(분) */ now?: number; /** 슬럼프가 이만큼까지 달라도 된다(mm) */ slack?: number } = {}) {
  const [t, setT] = useState(now);
  const [truck, setTruck] = useState(TRUCK);
  const [test, setTest] = useState('');
  const [no, setNo] = useState(false);
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const [end, setEnd] = useState('');
  const demo = useDemoState((s) => { setT(s === 'close' ? 660 : s === 'over' ? 690 : now); setTruck(s === 'wrong' ? { ...TRUCK, got: ['21', '150', '25'] } : TRUCK); setTest(s === 'failed' ? '155' : ''); setNo(false); setWhy(''); setBad(''); setEnd(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), form = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const past = t - truck.mixed, left = most - past, over = left <= 0, diff = truck.got.map((g, i) => g !== truck.ask[i]), wrong = diff.some(Boolean);
  const slump = Number(test), off = test.trim() !== '' && Math.abs(slump - Number(truck.ask[1])) > slack;
  const take = () => { if (!/^\d+$/.test(test.trim())) { setBad('test'); box.current?.focus(); return; } if (off) { setBad('off'); box.current?.focus(); return; } send.go(() => setEnd('ok')); };
  const ways = [{ k: 'mix', title: '시킨 것과 달라요' }, { k: 'late', title: '시간이 지났어요' }, { k: 'test', title: '재 본 값이 달라요' }];
  const back = () => { if (!why) { setBad('why'); first(form); return; } send.go(() => setEnd('back')); };
  return (
    <States demo={demo} thumb={thumb} more={{ close: '때가 가까움', over: '때가 지남', wrong: '다른 것이 옴' }} show={{ empty: <Message heading="레미콘 받기" icon="schedule" title="다음 차를 기다리고 있어요" text="6번째 차는 오전 10시 25분쯤 와요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="5번째 차, 12가 3456, 6m³" title={end === 'ok' ? '받았어요' : end === 'back' ? '돌려보냈어요' : wrong ? '시킨 것과 달라요' : over ? '정한 때가 지났어요' : `${clock(truck.mixed + most)}까지 다 부어요`} big={!wrong && !over && !end} sub={end ? `${clock(t)}에 하늘 님이 남겼어요` : over ? '받을지는 책임 기술자가 정해요' : `비빈 지 ${hours(past)}, ${hours(left)} 남았어요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 올라가요." />
        <Bar parts={[Math.min(past, most)]} all={most} over={over} />
        <Line icon="info">비비기 시작 {clock(truck.mixed)}. {hours(most)}은 이 현장의 시방서에서 정한 때예요</Line>
        <table className="yd-table"><thead><tr><th scope="col">무엇</th><th scope="col">시킨 것</th><th scope="col">온 것</th></tr></thead><tbody>{NAMES.map((n, i) => <tr key={n} data-off={diff[i] ? '' : undefined}><th scope="row">{n}</th><td>{truck.ask[i]}{UNIT[i]}</td><td>{truck.got[i]}{UNIT[i]}{diff[i] && ' (다름)'}</td></tr>)}</tbody></table>
        {!thumb && !end && <>{!wrong && !over && <Field label="재 본 슬럼프" at={box} unit="mm" value={test} onChange={(v) => { setTest(v); setBad(''); }} hint={`시킨 값 ${truck.ask[1]}mm에서 ${slack}mm까지 달라도 된다고 정했어요`} err={bad === 'test' ? '재 본 값을 숫자로 써 주세요' : (bad === 'off' || off) && '정한 폭을 벗어났어요. 다시 재거나 돌려보내 주세요'} />}
          {no && <div className="ai-box"><Choose legend="왜 돌려보내나요?" area={form} on={why} onPick={(k) => { setWhy(k); setBad(''); }} ways={ways} err={bad === 'why' && '까닭을 골라 주세요'} /></div>}
          {send.failed && <Notice title="남기지 못했어요" text="적은 것은 그대로 있어요." />}
          <div className="wc-row">{no ? <><Go send={send} demo={demo} label="돌려보내기" busy="남기는 중" again="다시 하기" onGo={back} /><button className="wc-btn is-text" onClick={() => { setNo(false); see(title); }}>그만두기</button></> : <>{over && !wrong ? <a className="wc-btn is-filled" href="tel:0200000000">책임 기술자에게 전화</a> : !wrong && <Go send={send} demo={demo} label="이 차 받기" busy="남기는 중" again="다시 하기" onGo={take} />}<button className={`wc-btn ${wrong ? 'is-filled' : 'is-outline'}`} onClick={() => { setNo(true); setWhy(wrong ? 'mix' : over ? 'late' : ''); setBad(''); setTimeout(() => first(form)); }}>돌려보내기</button></>}</div></>}
        {end === 'back' && <Kv rows={[['까닭', ways.find((w) => w.k === why)!.title]]} />}
        <Say thumb={thumb}>{send.busy ? '남기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 일하기 전 이야기 ── */

const RISKS = [{ t: '3층 끝에서 떨어질 수 있어요', how: '난간을 먼저 달고, 안전고리를 걸어요', en: 'You could fall from the edge of floor 3', enHow: 'Put up the rail first and hook your harness' }, { t: '크레인 아래로 지나갈 수 있어요', how: '줄을 친 안쪽에는 들어가지 않아요', en: 'You could walk under the crane', enHow: 'Stay outside the rope' }];
const TEAM = ['가온 님', '봄이 님', '서준 님', '민 님'];

/** 위험과 막는 법을 짝으로 말한다. 몸이 안 좋다고 하면 까닭을 묻지 않는다. 함께하지 못한 사람을 따로 남긴다. */
export function ToolboxTalk({ thumb = false }: P = {}) {
  const [seen, setSeen] = useState<string[]>([]);
  const [who, setWho] = useState<string[]>([]);
  const [sick, setSick] = useState<string[]>([]);
  const [en, setEn] = useState(false);
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setSeen(s === 'failed' ? RISKS.map((r) => r.t) : []); setWho(s === 'sick' || s === 'failed' ? TEAM.slice(0, 3) : []); setSick(s === 'sick' ? ['봄이 님'] : []); setEn(false); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLOListElement>(null), b = useRef<HTMLUListElement>(null);
  const send = useSend(demo, title);
  const miss = TEAM.filter((t) => !who.includes(t)), tog = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const go = () => { const m = seen.length < RISKS.length ? 'risk' : !who.length ? 'who' : ''; setBad(m); if (m) { (m === 'risk' ? a : b).current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ sick: '몸이 안 좋은 사람', changed: '위험이 바뀜' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일, 3층 거푸집" title={send.done ? '이야기를 마쳤어요' : '일하기 전에 함께 말해요'} sub={send.done ? `${who.length}명이 함께했어요. 오전 7시 50분` : '읽어 주고 끝내지 말고, 한 사람에게 다시 말해 달라고 해 주세요'} />
        <Off demo={demo} text="종이 없이도 계속할 수 있어요. 이어지면 올라가요." />
        {demo.is('changed') && <Notice kind="info" title="오늘은 바람이 세요" text="어제와 달라요. 크레인을 쓸 때가 바뀔 수 있어요." />}
        {!thumb && !send.done && <button className="wc-btn is-outline tw-start" aria-pressed={en} onClick={() => setEn(!en)}><Icon name="translate" size={20} />{en ? '한국말로 보기' : 'English'}</button>}
        <section lang={en ? 'en' : undefined}><h4>{en ? "Today's risks" : '오늘 위험한 것과 막는 법'}</h4><ol ref={a} className="ai-list">{RISKS.map((r) => <li key={r.t}>{thumb || send.done ? <span className="ai-grow"><b>{r.t}</b><small>{r.how}</small></span> : <Check on={seen.includes(r.t)} onFlip={() => { setSeen(tog(seen, r.t)); setBad(''); }} title={en ? r.en : r.t} note={en ? r.enHow : r.how} />}</li>)}</ol>{bad === 'risk' && <small className="cr-warn">아직 말하지 않은 것이 있어요</small>}</section>
        {send.done ? <Kv rows={[['함께한 사람', who.join(', ')], ...(miss.length ? [['따로 말할 사람', miss.join(', ')] as [string, string]] : []), ...(sick.length ? [['다른 일을 맡길 사람', sick.join(', ')] as [string, string]] : [])]} />
          : !thumb && <><section><h4>함께한 사람</h4><ul ref={b} className="ai-list">{TEAM.map((t) => <li key={t} className="lv-wrap"><span className="ai-grow"><Check on={who.includes(t)} onFlip={() => { setWho(tog(who, t)); setSick(sick.filter((x) => x !== t)); setBad(''); }} title={t} note={sick.includes(t) ? '몸이 안 좋아요. 다른 일을 맡겨 주세요' : undefined} /></span>{who.includes(t) && <button className="wc-btn is-text" aria-pressed={sick.includes(t)} aria-label={`${t}, 몸이 안 좋아요`} onClick={() => setSick(tog(sick, t))}>몸이 안 좋아요</button>}</li>)}</ul>{bad === 'who' && <small className="cr-warn">함께한 사람을 표시해 주세요</small>}<small>몸이 안 좋은 까닭은 묻지 않아요</small></section>
            {send.failed && <Notice title="남기지 못했어요" text="표시한 것은 그대로 있어요." />}<Go send={send} demo={demo} label="이야기 마치기" busy="남기는 중" again="다시 하기" onGo={go} /></>}
        {!send.done && !!who.length && !!miss.length && <Line icon="person_off">{miss.join(', ')}에게는 일하기 전에 따로 말해 주세요</Line>}
        <Say thumb={thumb}>{send.busy ? '남기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 현장 들어가기 ── */

const LACK = [{ t: '처음 온 사람 교육', how: '안내소에서 오늘 오전 9시에 받을 수 있어요. 1시간' }, { t: '안전모', how: '안내소에서 빌릴 수 있어요' }];

/** 여러 사람이 보는 문 화면에는 까닭을 쓰지 않는다. 내 화면에서만 빠진 것과 푸는 길을 본다. */
export function SiteEntry({ thumb = false }: P = {}) {
  const [view, setView] = useState('gate');
  const [inside, setInside] = useState(false);
  const [n, setN] = useState(23);
  const demo = useDemoState((s) => { setView(s === 'left' ? 'office' : 'gate'); setInside(false); setN(s === 'left' ? 2 : 23); });
  const title = useRef<HTMLHeadingElement>(null);
  const no = demo.is('missing'), soon = demo.is('soon');
  const flipIn = () => { setInside(!inside); setN(n + (inside ? -1 : 1)); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ missing: '빠진 것 있음', soon: '곧 끝나는 것 있음', left: '저녁에 남은 사람' }} show={{ offline: null }}>
      <div className="wc ai">
        {!thumb && <Sel label="어느 화면인가요?" value={view} all={[['gate', '문에 있는 화면'], ['mine', '내 전화'], ['office', '안내소']]} onChange={setView} />}
        <Off demo={demo} text="받아 둔 명단으로 확인해요. 들어온 때는 이어지면 올라가요." />
        {view === 'gate' && <><div className="yd-gate"><Icon name={no ? 'support_agent' : inside ? 'logout' : 'how_to_reg'} size={48} /><h3 ref={title} tabIndex={-1}>{no ? '안내소로 와 주세요' : inside ? '들어왔어요' : '들어갈 수 있어요'}</h3><p>{no ? '문 오른쪽에 있어요' : inside ? '오전 7시 35분. 나갈 때 다시 대 주세요' : '이하늘 님, 한결 타일'}</p></div>
          {!thumb && !no && <button className="wc-btn is-filled yd-stop" onClick={flipIn}>{inside ? '나가기' : '들어가기'}</button>}{!thumb && <button className="wc-btn is-text tw-start">카드가 없어요, 번호로 하기</button>}</>}
        {view === 'mine' && <><Head at={title} over="새싹 도서관 현장" title={no ? `들어가기 전에 ${LACK.length}가지가 필요해요` : '들어갈 수 있어요'} sub={no ? '이 까닭은 문 화면에 나오지 않아요' : '일하는 데 필요한 것을 다 갖췄어요'} />{no && <ul className="ai-list">{LACK.map((l) => <li key={l.t}><span className="ai-grow"><b>{l.t}</b><small>{l.how}</small></span><Mark state="warn" icon="priority_high">없음</Mark></li>)}</ul>}{soon && <Line icon="event" warn>안전 교육이 1월 4일에 끝나요. 그 앞에 다시 받아 주세요</Line>}</>}
        {view === 'office' && <><Head at={title} over={demo.is('left') ? '오후 6시 30분' : '지금'} title={`안에 ${n}명 있어요`} big sub={demo.is('left') ? '일이 끝났는데 나간 표시가 없어요' : '불이 나거나 모두 나와야 할 때 이 수로 맞춰요'} />{demo.is('left') && <ul className="ai-list">{[['봄이 님', '새길 전기, 오전 7시 40분에 들어옴'], ['민 님', '한결 타일, 오전 8시에 들어옴']].map(([a, b]) => <li key={a} className="lv-wrap"><span className="ai-grow"><b>{a}</b><small>{b}</small></span><a className="wc-btn is-outline" href="tel:0200000000" aria-label={`${a}에게 전화`}>전화</a></li>)}</ul>}</>}
      </div>
    </States>
  );
}

/* ── 크레인으로 들기 ── */

const LOOK = [{ k: 'sign', t: '신호하는 사람이 정해졌어요', n: '서준 님, 무전 3번' }, { k: 'area', t: '아래에 사람이 없어요', n: '줄을 치고 한 사람이 지켜요' }, { k: 'rope', t: '줄과 고리를 살폈어요', n: '오늘 오전 7시, 가온 님' }];

/** 줄과 고리의 무게를 더하고, 거리마다 들 수 있는 무게는 장비 표에서 앱이 넘긴다. 넘으면 시작이 없다. 멈춤은 누구나 누른다. */
export function LiftPlan({ thumb = false, table = { 8: 5200, 12: 3400, 16: 2300 }, near = 80, windMost = 10 }: P & { /** 거리(m)마다 들 수 있는 무게(kg) */ table?: Record<number, number>; /** 여기부터 가깝다고 알린다(%) */ near?: number; /** 멈추는 바람(m/s) */ windMost?: number } = {}) {
  const [far, setFar] = useState(12);
  const [on, setOn] = useState<string[]>([]);
  const [go, setGo] = useState('');
  const [why, setWhy] = useState('');
  const demo = useDemoState((s) => { setFar(s === 'over' ? 16 : 12); setOn(s === 'lifting' ? LOOK.map((l) => l.k) : []); setGo(s === 'lifting' ? 'up' : ''); setWhy(''); });
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const [bad, setBad] = useState(false);
  const load = 2300, gear = 180, all = load + gear, can = table[far], p = Math.round((all / can) * 100), over = all > can, wind = demo.is('windy') ? 12 : 4, windy = wind >= windMost;
  const start = () => { if (on.length < LOOK.length) { setBad(true); list.current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } setGo('up'); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '무게를 넘음', windy: '바람이 셈', lifting: '들고 있음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="철근 묶음, 땅에서 3층으로" title={go === 'up' ? '들고 있어요' : go === 'stop' ? '멈췄어요' : go === 'done' ? '내려놓았어요' : over ? `${comma(all - can)}kg 넘어요` : windy ? '바람이 세서 들지 않아요' : `들 수 있는 무게의 ${p}%`} big={!go && !over && !windy} sub={go === 'stop' ? '까닭은 나중에 써도 돼요' : go === 'up' ? '이상하면 누구나 멈출 수 있어요' : go === 'done' ? '오전 10시 20분' : over ? '더 가까이 옮기거나 나눠서 들어 주세요' : windy ? `지금 초속 ${wind}m, ${windMost}m부터 멈추기로 정했어요` : `지금 바람은 초속 ${wind}m예요`} />
        <Off demo={demo} text="장비 표는 기기에 있어요. 바람은 현장의 풍속계를 봐 주세요." />
        {(go === 'up' || go === 'stop') && !thumb && (go === 'up' ? <button className="wc-btn is-danger yd-stop" onClick={() => { setGo('stop'); see(title); }}><Icon name="front_hand" size={28} />멈춤</button> : <div className="ai-box fa-form"><Field label="왜 멈췄나요? (나중에 써도 돼요)" value={why} onChange={setWhy} /><button className="wc-btn is-outline tw-start" onClick={() => { setGo(''); setOn([]); see(title); }}>처음부터 다시 보기</button></div>)}
        {go === 'up' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setGo('done'); see(title); }}>다 내려놓았어요</button>}
        {!go && <><Bar parts={[Math.min(all, can)]} all={can} over={over} /><Kv rows={[['들 것', `${comma(load)}kg`], ['줄과 고리', `${comma(gear)}kg`], ['더한 무게', `${comma(all)}kg`], [`${far}m에서 들 수 있는 무게`, `${comma(can)}kg`]]} />
          {!over && p >= near && <Line icon="priority_high" warn>{near}%를 넘었어요. 책임자와 함께 봐 주세요</Line>}
          {!thumb && <Sel label="크레인에서 내려놓을 곳까지" value={String(far)} all={Object.keys(table).map((m) => [m, `${m}m`] as [string, string])} onChange={(v) => setFar(Number(v))} hint="멀수록 들 수 있는 무게가 줄어요. 장비 표의 값이에요" />}
          {!thumb && !over && !windy && <><section><h4>들기 전에 볼 것</h4><ul ref={list} className="ai-list">{LOOK.map((l) => <li key={l.k}><Check on={on.includes(l.k)} onFlip={() => { setOn(on.includes(l.k) ? on.filter((x) => x !== l.k) : [...on, l.k]); setBad(false); }} title={l.t} note={l.n} /></li>)}</ul>{bad && <small className="cr-warn">아직 안 본 것이 있어요</small>}</section>{on.length === LOOK.length && <Line icon="checklist">확인할 것을 다 봤어요</Line>}<button className="wc-btn is-filled tw-start" onClick={start}>들기 시작</button></>}</>}
      </div>
    </States>
  );
}

/* ── 같은 자리 사진 ── */

const Wall = ({ step }: { step: number }) => <svg viewBox="0 0 320 200" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="4"><path d="M10 180H310M30 180V30H290V180" />{step === 0 && [70, 110, 150, 190, 230].map((x) => <path key={x} d={`M${x} 32V178`} />)}{step === 1 && <path strokeWidth="6" d="M70 178V90H190V34M190 90H250V178" />}{step === 2 && <><path d="M120 60H200V120H120ZM160 60V120" /><path strokeWidth="2" d="M32 150H288" /></>}</g></svg>;
const SHOTS = ['12월 14일, 뼈대만 섰어요', '12월 21일, 물 나오는 관을 넣었어요', '12월 28일, 벽을 덮었어요'];

/** 지난 사진을 겹쳐 같은 자리에 선다. 덮기 전 사진이 빠지면 덮기 전에 알린다. 얼굴은 올리기 전에 가린다. */
export function ProgressPhoto({ thumb = false }: P = {}) {
  const [ghost, setGhost] = useState(40);
  const [shot, setShot] = useState(false);
  const [face, setFace] = useState(false);
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const demo = useDemoState((s) => { setGhost(40); setShot(s === 'face' || s === 'failed'); setFace(s === 'face'); setA(0); setB(s === 'covered' ? 2 : 1); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const cover = demo.is('cover'), done = send.done || demo.is('covered');
  const last = done ? 3 : 2, prev = cover ? 0 : 1;
  return (
    <States demo={demo} thumb={thumb} more={{ cover: '덮기 전 사진 없음', face: '얼굴이 찍힘', covered: '세 장 모임' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="1층 화장실, 북쪽 벽을 보고" title={done ? '같은 자리 사진 3장' : shot ? '이 사진을 올릴까요?' : '지난 사진에 맞춰 서 주세요'} sub={done ? '나란히 두고 볼 수 있어요' : '12월 28일 월요일. 찍은 날은 고칠 수 없어요'} />
        <Off demo={demo} text="사진은 기기에 남아요. 이어지면 올라가요." />
        {cover && <Notice title="벽을 덮기 전에 찍어 주세요" text="오늘 오후 2시에 벽을 덮어요. 덮으면 안의 관을 볼 수 없어요." />}
        {!done && <figure className="yd-shot" role="img" aria-label={shot ? '방금 찍은 사진. 벽 안에 관이 보여요' : `카메라 화면 위에 ${SHOTS[prev].split(',')[0]} 사진이 ${ghost}% 겹쳐 있어요`} style={{ '--ghost': shot ? 1 : ghost / 100 } as CSSProperties}><div className="yd-ghost"><Wall step={shot ? 1 : prev} /></div></figure>}
        {!done && !shot && !thumb && <><label className="ai-field">지난 사진을 얼마나 진하게<input type="range" className="wc-range" min={0} max={80} step={10} value={ghost} style={{ '--fill': `${(ghost / 80) * 100}%` } as CSSProperties} aria-valuetext={`${ghost}%`} onChange={(e) => setGhost(Number(e.target.value))} /></label><button className="wc-btn is-filled tw-start" onClick={() => { setShot(true); see(title); }}><Icon name="photo_camera" size={20} />찍기</button></>}
        {shot && !done && !thumb && <>{face && <Notice title="사람 얼굴이 하나 보여요" text="가린 뒤에 올릴 수 있어요. 기기 안에서만 찾았어요." />}{face ? <button className="wc-btn is-filled tw-start" onClick={() => { setFace(false); see(title); }}><Icon name="blur_on" size={20} />얼굴 가리기</button> : <>{send.failed && <Notice title="올리지 못했어요" text="사진은 기기에 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="올리기" busy="올리는 중" again="다시 올리기" onGo={() => send.go(() => { setA(1); setB(2); })} /><button className="wc-btn is-text" onClick={() => { setShot(false); send.reset(); see(title); }}>다시 찍기</button></div></>}</>}
        {(done || (!shot && !cover)) && !thumb && <section><h4>달라진 것 보기</h4><div className="yd-two">{([['앞의 사진', a, setA], ['뒤의 사진', b, setB]] as const).map(([l, v, s]) => <Sel key={l} label={l} value={String(v)} all={SHOTS.slice(0, last).map((t, i) => [String(i), t.split(',')[0]] as [string, string])} onChange={(x) => s(Number(x))} />)}</div><div className="yd-shots">{[a, b].map((i, k) => <figure key={k}><div className="yd-shot"><Wall step={i} /></div><figcaption>{SHOTS[i]}</figcaption></figure>)}</div></section>}
        <Line icon="visibility">{cover && !shot && !done ? '덮기 전 사진이 아직 없어요' : '12월 21일 사진은 덮기 전 사진이에요'}</Line>
        <Say thumb={thumb}>{send.busy ? '올리는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

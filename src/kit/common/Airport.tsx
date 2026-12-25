import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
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
import './living.css';
import './outing.css';

/*
 * WSDS 1.25.0 공항 8종.
 * 편명, 사람, 때는 지어낸 예시다. 항공사에 연결하거나 표를 바꾸지 않는다. 짐 규칙과 닫히는 때는 앱이 넘기고 확인한 날을 함께 준다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const mins = (n: number) => (n < 60 ? `${n}분` : `${Math.floor(n / 60)}시간${n % 60 ? ` ${n % 60}분` : ''}`);
const clock = (m: number) => { const h = Math.floor(m / 60) % 24, r = m % 60; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${r ? ` ${r}분` : ''}`; };
/** 편명처럼 한 글자씩 읽을 것. */
const spell = (s: string) => s.replace(/\s/g, '').split('').join(' ');

/* ── 공항 가는 때 ── */

type Part = { id: string; name: string; min: number; note: string };
const PARTS: Part[] = [{ id: 'ride', name: '집에서 공항까지', min: 70, note: '별빛역에서 공항철도' }, { id: 'bag', name: '짐 맡기기', min: 30, note: 'C 창구' }, { id: 'scan', name: '보안 검색과 출국 심사', min: 40, note: '금요일 저녁은 붐벼요' }, { id: 'walk', name: '탑승구까지', min: 15, note: '셔틀 열차를 타요' }];

/** 집에서 나설 때를 가장 크게 쓴다. 단계마다 잡은 분을 바꿀 수 있고, 뜨는 때와 탑승이 끝나는 때를 가른다. */
export function AirportPlan({ thumb = false, takeoff = 1240, shut = 20 }: P & { takeoff?: number; shut?: number } = {}) {
  const [parts, setParts] = useState(PARTS);
  const [bag, setBag] = useState(true);
  const [bell, setBell] = useState(false);
  const demo = useDemoState((s) => { setParts(PARTS); setBag(s !== 'nobag'); setBell(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const used = parts.filter((p) => bag || p.id !== 'bag'), sum = used.reduce((n, p) => n + p.min, 0), delay = demo.is('delayed') ? 60 : 0;
  const board = takeoff + delay - shut, go = takeoff - shut - sum - 10;
  const now = demo.is('soon') ? go - 15 : demo.is('now') ? go : demo.is('tight') ? go + 25 : demo.is('missed') ? takeoff - 45 : go - 190, left = go - now;
  const head = demo.is('missed') ? '이 비행기는 타기 어려워요' : left <= 0 ? '지금 나서야 해요' : `${clock(go)}에 나서요`;
  let t = Math.max(go, demo.is('tight') ? now : go);
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '곧 나섬', now: '지금 나섬', tight: '빠듯함', missed: '늦음', delayed: '비행기가 늦음', nobag: '맡길 짐 없음' }} show={{ loading: <Loading what="공항 가는 길" title="공항 가는 때" />, offline: null, error: <LoadError what="가는 길을" heading="공항 가는 때" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">12월 25일 금요일, HB 208 제주에서 오사카</p><h3 ref={title} tabIndex={-1} className="lv-head">{head}</h3><p className="wc-muted">{demo.is('missed') ? '짐 맡기는 곳이 닫혔어요' : left > 0 ? `${mins(left)} 남았어요` : demo.is('tight') ? '25분 늦었지만 아직 탈 수 있어요' : '여유 10분을 넣어 셈했어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 3시에 받은 길이에요. 막히면 더 걸릴 수 있어요." />}
        {delay > 0 && <Notice kind="info" title="비행기가 1시간 늦어졌어요" text="짐 맡기는 곳은 처음 때에 닫힐 수 있어요. 그래서 나설 때는 그대로 뒀어요." />}
        {demo.is('tight') && <Notice title="짐 맡기기를 먼저 하세요" text={`짐 맡기는 곳이 ${clock(takeoff - 60)}에 닫혀요. 택시를 타면 20분쯤 빨라요.`} />}
        {demo.is('missed') ? <><p>항공사에 바로 전화하면 다음 비행기로 바꿀 수 있는지 알려 줘요. 값이 더 들 수 있어요.</p>{!thumb && <button className="wc-btn is-filled tw-start"><Icon name="call" size={18} />항공사에 전화 (예시)</button>}</> : <>
          <ol className="ou-line">{used.slice(0, thumb ? 2 : undefined).map((p) => { const at = t; t += p.min; return <li key={p.id}><time>{clock(at)}</time><span className="ai-grow"><b>{p.name}</b><small>{p.note}</small></span>{thumb ? <span>{p.min}분</span> : <select className="ws-select ou-min" aria-label={`${p.name}에 잡은 때`} value={p.min} onChange={(e) => setParts(parts.map((x) => (x.id === p.id ? { ...x, min: Number(e.target.value) } : x)))}>{[...new Set([10, 15, 20, 30, 40, 50, 60, 70, 90, 120, p.min])].sort((a, b) => a - b).map((m) => <option key={m} value={m}>{mins(m)}</option>)}</select>}</li>; })}
            {!thumb && <><li data-key=""><time>{clock(board)}</time><span className="ai-grow"><b>탑승이 끝나요</b><small>이 뒤에는 탈 수 없어요</small></span></li><li><time>{clock(takeoff + delay)}</time><span className="ai-grow"><b>비행기가 떠요</b><small>제주 시간</small></span></li></>}</ol>
          {!thumb && <><label className="tr-switch"><input type="checkbox" checked={bag} onChange={(e) => setBag(e.target.checked)} /><span>맡길 짐이 있어요</span></label><label className="tr-switch"><input type="checkbox" role="switch" checked={bell} onChange={(e) => setBell(e.target.checked)} /><span>나서기 30분 전에 알려 주기</span></label></>}</>}
        <Say thumb={thumb}>{bell ? `${clock(go - 30)}에 알려 드려요. (예시)` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 비행기 상황 ── */

/** 바뀐 것을 맨 위에, 새 때와 전 때를 함께 쓴다. 언제 받은 정보인지 쓰고 까닭을 모르면 모른다고 쓴다. */
export function FlightStatus({ thumb = false }: P = {}) {
  const [bell, setBell] = useState(true);
  const [say, setSay] = useState('');
  const demo = useDemoState(() => setSay(''));
  const s = demo.state, delay = demo.is('delayed'), gate = demo.is('gate'), off = demo.is('canceled'), turn = demo.is('diverted');
  const mark: [string, 'ok' | 'warn' | 'bad' | undefined, 'check_circle' | 'schedule' | 'cancel' | 'flight'] = off ? ['취소됐어요', 'bad', 'cancel'] : delay ? ['늦어졌어요', 'warn', 'schedule'] : gate ? ['탑승구가 바뀌었어요', 'warn', 'schedule'] : turn ? ['다른 공항으로 가요', 'bad', 'flight'] : s === 'boarding' ? ['타고 있어요', 'ok', 'check_circle'] : s === 'departed' ? ['떴어요', undefined, 'flight'] : s === 'landed' ? ['내렸어요', 'ok', 'check_circle'] : ['제때 떠요', 'ok', 'check_circle'];
  const news = delay ? '오후 8시 40분에서 9시 40분으로 1시간 늦어졌어요' : gate ? '탑승구가 12번에서 31번으로 바뀌었어요' : off ? '이 비행기는 오늘 뜨지 않아요' : turn ? '오사카 대신 나고야에 내려요' : '';
  return (
    <States demo={demo} thumb={thumb} more={{ delayed: '늦어짐', gate: '탑승구 바뀜', boarding: '타는 중', departed: '떴음', landed: '내렸음', canceled: '취소됨', diverted: '다른 공항으로', stale: '오래된 정보' }} show={{ loading: <Loading what="비행기" title="비행기 상황" />, offline: null, error: <LoadError what="비행기를" heading="비행기 상황" retry={demo.back} /> }}>
      <div className="wc ai">
        <div className="tw-top"><div className="ai-grow"><h3 aria-label={`${spell('HB208')} 편, 제주에서 오사카`}>HB 208</h3><p className="wc-muted">제주에서 오사카, 12월 25일 금요일</p></div><Mark state={mark[1]} icon={mark[2]}>{mark[0]}</Mark></div>
        {news && <div className="ai-box" role="status"><p className="tr-big">{news}</p><p>{delay ? '앞 비행기가 늦게 왔어요.' : gate ? '걸어서 14분 걸려요. 지금 가면 넉넉해요.' : off ? '까닭은 아직 받지 못했어요.' : '바람이 세서 내릴 수 없다고 해요. 거기서 어떻게 가는지는 항공사가 알려 줘요.'}</p></div>}
        {demo.is('offline', 'stale') ? <Notice kind="offline" title={demo.is('offline') ? '인터넷이 끊겼어요' : '새 소식을 받지 못하고 있어요'} text="오후 6시 10분에 받은 정보예요. 공항 전광판을 함께 봐 주세요." /> : null}
        {!off && <dl className="ou-two"><div><dt>제주에서 떠요</dt><dd><b>{delay ? '오후 9시 40분' : '오후 8시 40분'}</b>{delay && <s><span className="wc-visually-hidden">전에는 </span>오후 8시 40분</s>}<small>탑승구 {gate ? '31번' : '12번'}</small></dd></div><div><dt>{turn ? '나고야에 내려요' : '오사카에 내려요'}</dt><dd><b>{delay ? '오후 11시 15분' : turn ? '오후 10시 40분' : '오후 10시 15분'}</b>{delay && <s><span className="wc-visually-hidden">전에는 </span>오후 10시 15분</s>}<small>일본 시간, 제1터미널</small></dd></div></dl>}
        {!thumb && <>{off && <><p>다른 비행기로 바꾸거나 돈을 돌려받을 수 있어요. 급하게 누르지 말고 둘을 견줘 보세요.</p><button className="wc-btn is-filled tw-start" onClick={() => setSay('고를 수 있는 길을 열어요. (예시)')}>고를 수 있는 길 보기</button></>}
          {!off && <label className="tr-switch"><input type="checkbox" role="switch" checked={bell} disabled={demo.is('offline')} onChange={(e) => { setBell(e.target.checked); setSay(e.target.checked ? '바뀌면 알려 드려요. (예시)' : '알리지 않을게요.'); }} /><span className="ai-grow"><b>바뀌면 알려 주기</b><small>때, 탑승구, 취소만 알려요</small></span></label>}
          {!demo.is('offline', 'stale') && <p className="wc-muted">1분 전에 받은 정보예요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 탑승 수속 ── */

type Flyer = { id: string; name: string; latin: string; pass: string; until: string; seat: string };
const FLYERS: Flyer[] = [{ id: 'a', name: '윤바다', latin: 'YUN BADA', pass: 'M****4821', until: '2031-04', seat: '' }, { id: 'b', name: '한별', latin: '', pass: 'M****0937', until: '2027-03', seat: '14C' }];
const SEATS: [string, string, number][] = [['', '공항에서 정해 주는 자리', 0], ['14C', '14C, 통로 쪽', 0], ['14D', '14D, 가운데', 0], ['3A', '3A, 앞쪽 창가', 12000]];

/** 사람마다 빠진 것을 채운다. 자리는 안 골라도 된다고 쓰고 값이 드는 자리는 값을 쓴다. 여권 번호는 뒤만 보인다. */
export function OnlineCheckin({ thumb = false }: P = {}) {
  const [list, setList] = useState(FLYERS);
  const [safe, setSafe] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const demo = useDemoState((s) => { setList(s === 'part' || s === 'done' || s === 'failed' ? FLYERS.map((f) => (f.latin ? f : { ...f, latin: 'HAN BYEOL' })) : FLYERS); setSafe(s === 'failed'); setDone(s === 'done' ? ['a', 'b'] : s === 'part' ? ['a'] : []); setBad(''); send.reset(); });
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const early = demo.is('early'), closed = demo.is('closed'), all = done.length === list.length, todo = list.filter((f) => !done.includes(f.id));
  const set = (k: string, v: Partial<Flyer>) => { setList(list.map((f) => (f.id === k ? { ...f, ...v } : f))); setBad(''); };
  const cost = todo.reduce((n, f) => n + (SEATS.find((s) => s[0] === f.seat)?.[2] ?? 0), 0);
  const go = () => { const f = todo.find((x) => !/^[A-Z]+ [A-Z]+$/.test(x.latin.trim())); const why = f ? f.id : !safe ? 'safe' : ''; setBad(why); if (why) { setTimeout(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-bad]')?.focus()); return; } send.go(() => { setDone(list.map((x) => x.id)); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ early: '아직 안 열림', part: '한 사람만 끝남', done: '끝남', closed: '닫힘' }} show={{ failed: null, offline: null }}>
      <div className="wc ai" ref={root}>
        <div><h3 ref={title} tabIndex={-1}>{early ? '내일 오후 8시 40분에 열려요' : closed ? '온라인 수속이 끝났어요' : all ? '두 사람 모두 끝났어요' : done.length ? '한 사람이 남았어요' : '두 사람의 수속을 해요'}</h3><p className="wc-muted">{early ? '뜨기 24시간 전부터예요' : closed ? '공항 C 창구에서 오후 7시 40분까지 할 수 있어요' : all ? '탑승권을 받았어요. 공항에서는 짐만 맡기면 돼요' : 'HB 208, 오후 7시 10분까지 할 수 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 기기에 남아요. 받아 둔 탑승권은 볼 수 있어요." />}
        {early && <p>그 전에 여권 끝나는 날과 영문 이름을 봐 두세요. 열리면 알려 드려요.</p>}
        {!early && !closed && list.slice(0, thumb ? 1 : undefined).map((f) => { const ok = done.includes(f.id), soon = f.until < '2027-07'; return <fieldset key={f.id} className="ou-drop"><legend>{f.name}</legend>{ok ? <><Mark state="ok" icon="check_circle">끝났어요</Mark><p>{f.seat ? `자리 ${f.seat}` : '자리는 공항에서 정해요'} · {f.latin}</p></> : <>
          <div className="ai-field"><label htmlFor={`${id}${f.id}n`}>여권에 적힌 영문 이름</label><input id={`${id}${f.id}n`} className="wc-input" lang="en" autoCapitalize="characters" value={f.latin} readOnly={thumb} aria-invalid={bad === f.id || undefined} aria-describedby={`${id}${f.id}h`} onChange={(e) => set(f.id, { latin: e.target.value.toUpperCase() })} /><small id={`${id}${f.id}h`} className={bad === f.id ? 'cr-warn' : ''}>{bad === f.id ? '성과 이름을 띄어 영문으로 써 주세요. 여권과 다르면 탈 수 없어요' : '성을 먼저 써요. 예: HAN BYEOL'}</small></div>
          <p>여권 <span aria-label={`끝 네 자리 ${spell(f.pass.slice(-4))}`}>{f.pass}</span>, {f.until.replace('-', '년 ').replace(' 0', ' ')}월까지</p>
          {soon && <p className="lv-line" data-warn=""><Icon name="warning" size={20} />여권이 곧 끝나요. 여섯 달 넘게 남아야 하는 나라도 있으니 가는 나라의 규칙을 확인하세요</p>}
          {!thumb && <div className="ai-field"><label htmlFor={`${id}${f.id}s`}>자리 (안 골라도 돼요)</label><select id={`${id}${f.id}s`} className="ws-select ci-short" value={f.seat} onChange={(e) => set(f.id, { seat: e.target.value })}>{SEATS.map(([v, n, p]) => <option key={v} value={v}>{n}{p ? `, ${won(p)}` : ', 0원'}</option>)}</select></div>}</>}</fieldset>; })}
        {!thumb && !early && !closed && !all && <><div><label className="tr-switch"><input type="checkbox" checked={safe} data-bad={bad === 'safe' || undefined} aria-describedby={bad === 'safe' ? `${id}o` : undefined} onChange={(e) => { setSafe(e.target.checked); setBad(''); }} /><span className="ai-grow">맡길 짐에 보조배터리와 불붙는 것이 없어요</span></label>{bad === 'safe' && <small id={`${id}o`} className="cr-warn">짐을 살펴보고 눌러 주세요. 보조배터리는 들고 타야 해요</small>}</div>
          {send.failed && <Notice title="끝내지 못했어요" text="쓴 것은 그대로 있어요. 돈은 나가지 않았어요." />}
          <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '하는 중' : cost ? `${won(cost)} 내고 끝내기` : send.failed ? '다시 끝내기' : '수속 끝내기'}</button></>}
        {!thumb && all && <button className="wc-btn is-outline tw-start" onClick={() => { setDone([]); see(title); }}>자리 바꾸기</button>}
        <Say thumb={thumb}>{send.busy ? '수속하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 짐에 넣어도 되나 ── */

export type BagRule = { name: string; words: string; hand: [boolean, string]; check: [boolean, string]; home?: string };
const RULES: BagRule[] = [
  { name: '보조배터리', words: '배터리 충전기 파워뱅크', hand: [true, '100Wh까지 돼요. 20,000mAh면 보통 74Wh예요. 두 개까지예요'], check: [false, '짐칸에서 불이 나면 끌 수 없어요'] },
  { name: '화장품과 물', words: '로션 샴푸 향수 액체 물 치약', hand: [true, '한 통에 100ml까지, 1L 지퍼백 하나에 다 들어가야 해요'], check: [true, '뚜껑을 꽉 닫고 비닐에 넣으세요'], home: '국내선은 양을 재지 않아요' },
  { name: '고추장과 김치', words: '음식 반찬 된장 젤', hand: [true, '젤로 봐서 100ml까지만 돼요'], check: [true, '양은 제한이 없어요. 냄새와 새는 것을 막아 주세요'], home: '국내선은 양을 재지 않아요' },
  { name: '칼', words: '과도 맥가이버칼 커터', hand: [false, '날이 있는 것은 들고 탈 수 없어요'], check: [true, '날을 감싸서 넣으세요'] },
];

/** 들고 타기와 맡기기를 따로 답하고 조건은 양과 크기로 쓴다. 모르는 물건은 비슷한 답을 주지 않는다. */
export function BagRules({ thumb = false, rules = RULES, checked = '2026년 12월 25일' }: P & { rules?: BagRule[]; checked?: string } = {}) {
  const [q, setQ] = useState(thumb ? '보조배터리' : '');
  const [far, setFar] = useState(true);
  const [list, setList] = useState<string[]>([]);
  const demo = useDemoState((s) => { setQ(s === 'found' ? '보조배터리' : s === 'no' ? '칼' : s === 'some' ? '로션' : s === 'unknown' ? '드론' : ''); setList(s === 'list' ? ['보조배터리', '칼'] : []); setFar(true); setSay(''); });
  const [say, setSay] = useState('');
  const id = useId();
  const key = q.trim(), hits = key ? rules.filter((r) => r.name.includes(key) || r.words.split(' ').some((w) => w.startsWith(key))) : [];
  const Row = ({ ok, some, label, text }: { ok: boolean; some: boolean; label: string; text: string }) => <div><dt>{label}</dt><dd><Mark state={!ok ? 'bad' : some ? 'warn' : 'ok'} icon={!ok ? 'block' : some ? 'info' : 'check_circle'}>{!ok ? '안 돼요' : some ? '이만큼만 돼요' : '돼요'}</Mark><span>{text}</span></dd></div>;
  return (
    <States demo={demo} thumb={thumb} more={{ found: '들고만 탐', some: '양이 정해짐', no: '맡기기만 함', unknown: '없는 물건', list: '담은 것' }} show={{ loading: <Loading what="짐 규칙" title="짐에 넣어도 되나요?" />, offline: null, error: <LoadError what="규칙을" heading="짐에 넣어도 되나요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3>짐에 넣어도 되나요?</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text={`${checked}에 받아 둔 규칙이에요.`} />}
        {!thumb && <><div className="ai-ways" role="group" aria-label="가는 곳">{([[true, '국제선'], [false, '국내선']] as const).map(([v, n]) => <button key={n} className="ai-chip" aria-pressed={far === v} onClick={() => setFar(v)}>{n}</button>)}</div>
          <div className="ai-field"><label htmlFor={`${id}q`}>물건 이름</label><input id={`${id}q`} type="search" className="wc-input" value={q} placeholder="보조배터리, 로션, 칼" onChange={(e) => setQ(e.target.value)} /></div></>}
        {hits.map((r) => { const free = !far && !!r.home; return <section key={r.name} className="ou-pile" aria-labelledby={`${id}${r.name}`}><h4 id={`${id}${r.name}`}>{r.name}</h4><dl className="ou-rule"><Row label="들고 타기" ok={r.hand[0]} some={!free} text={free ? r.home! : r.hand[1]} /><Row label="맡기기" ok={r.check[0]} some={false} text={r.check[1]} /></dl>{!thumb && <button className="wc-btn is-outline tw-start" aria-pressed={list.includes(r.name)} aria-label={`${r.name} 내 짐에 담기`} onClick={() => { const on = list.includes(r.name); setList(on ? list.filter((x) => x !== r.name) : [...list, r.name]); setSay(on ? `${josa(r.name, '을/를')} 뺐어요.` : `${josa(r.name, '을/를')} 담았어요.`); }}>{list.includes(r.name) ? '담았어요' : '내 짐에 담기'}</button>}</section>; })}
        {key && !hits.length && <div className="ai-box" role="status"><h4>‘{key}’에 맞는 규칙이 없어요</h4><p>짐작해서 알려 드리지 않아요. 항공사나 공항에 물건의 크기와 양을 말하고 물어보세요.</p></div>}
        {!thumb && list.length > 0 && <div><h4>담은 것 {list.length}개</h4><ul className="ai-list">{list.map((n) => { const r = rules.find((x) => x.name === n)!; return <li key={n}><span className="ai-grow"><b>{n}</b><small>{!r.check[0] ? '들고 타는 가방에' : !r.hand[0] ? '맡기는 짐에' : '어느 쪽이든'}</small></span><button className="wc-btn is-text" aria-label={`${n} 빼기`} onClick={() => { setList(list.filter((x) => x !== n)); setSay(`${josa(n, '을/를')} 뺐어요.`); }}>빼기</button></li>; })}</ul></div>}
        {!thumb && <p className="wc-muted">{checked}에 확인한 규칙이에요. 항공사마다 더 엄할 수 있어요.</p>}
        <Say thumb={thumb}>{say || (key && hits.length ? `${hits.length}개를 찾았어요` : '')}</Say>
      </div>
    </States>
  );
}

/* ── 탑승구 가기 ── */

/** 탑승구를 가장 크게, 지금 부르는 묶음과 내 묶음을 나란히 쓴다. 바뀜, 내 차례, 마지막 부름만 알린다. */
export function BoardingGate({ thumb = false, mine = 3 }: P & { mine?: number } = {}) {
  const [help, setHelp] = useState(false);
  const demo = useDemoState(() => setHelp(false));
  const title = useRef<HTMLHeadingElement>(null);
  const moved = demo.is('moved'), none = demo.is('none'), last = demo.is('last'), shut = demo.is('shut'), my = demo.is('mine'), call = demo.is('other') ? 1 : my ? mine : last ? 5 : 0;
  const walk = moved ? 14 : 6, gate = moved ? 31 : 12;
  const head = none ? '탑승구가 아직 없어요' : shut ? '탑승이 끝났어요' : last ? '마지막으로 부르고 있어요' : my ? '지금 타세요' : demo.is('go') || moved ? '지금 걸어가세요' : call ? '아직 앉아 있어도 돼요' : '오후 8시 5분부터 타요';
  return (
    <States demo={demo} thumb={thumb} more={{ none: '아직 안 정해짐', go: '걸어갈 때', moved: '탑승구 바뀜', other: '다른 묶음 차례', mine: '내 차례', last: '마지막 부름', shut: '닫힘' }} show={{ offline: null }}>
      <div className="wc ai">
        {!none && <div className="ou-gate"><span>탑승구</span><b>{gate}</b>{moved && <s><span className="wc-visually-hidden">전에는 </span>12</s>}</div>}
        <div><h3 ref={title} tabIndex={-1}>{head}</h3><p className="wc-muted">{none ? '보통 뜨기 1시간 전에 정해져요. 오후 7시 40분쯤이에요' : shut ? '오후 8시 20분에 닫혔어요. 12번 탑승구 직원에게 말하세요' : `여기서 걸어서 ${walk}분 · 오후 8시 20분에 닫혀요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 7시 30분에 받은 정보예요. 전광판을 함께 봐 주세요." />}
        {moved && <Notice kind="info" title="탑승구가 12번에서 31번으로 바뀌었어요" text="셔틀 열차를 타야 해요. 지금 가면 넉넉해요." />}
        {last && <Notice title="이름을 부르고 있어요" text="뛰지 않아도 되지만 바로 가세요. 5분 남았어요." />}
        {!none && !shut && <ol className="ou-groups" aria-label="타는 차례">{[1, 2, 3, 4, 5].map((g) => <li key={g} data-mine={g === mine || undefined} data-now={g === call || undefined}><b>{g}</b><small>{g === mine && g === call ? '내 차례예요' : g === mine ? '내 묶음' : g === call ? '지금 타요' : g < call ? '탔어요' : '다음'}</small></li>)}</ol>}
        {!thumb && !help && <button className="wc-btn is-outline tw-start" onClick={() => setHelp(true)}><Icon name="accessible" size={20} />걷기 어려워요</button>}
        {help && <div className="ai-box" role="status"><h4>휠체어나 전동차를 부를 수 있어요</h4><p>가까운 안내소는 9번 탑승구 앞이에요. 부르면 10분쯤 걸리니 미리 말해 주세요.</p><button className="wc-btn is-text tw-start" onClick={() => { setHelp(false); see(title); }}>닫기</button></div>}
        <Say thumb={thumb}>{moved ? '탑승구가 31번으로 바뀌었어요.' : my ? `${mine}번 묶음 차례예요.` : last ? '마지막으로 부르고 있어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 갈아타기 ── */

/** 짐을 다시 찾는지를 먼저 쓴다. 때마다 어느 도시 시간인지 쓰고, 앞 비행기가 늦으면 남는 때를 다시 센다. */
export function ConnectionPlan({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const demo = useDemoState(() => setSay(''));
  const late = demo.is('late'), tight = demo.is('tight', 'late'), apart = demo.is('apart'), missed = demo.is('missed'), moved = demo.is('terminal'), again = demo.is('rebooked');
  const have = late ? 55 : demo.is('tight') ? 70 : 150, steps: [string, string, number][] = [['비행기에서 내리기', '뒤쪽 자리라 조금 걸려요', 15], ...(apart ? [['입국 심사', '줄이 길 수 있어요', 30], ['짐 찾기', '5번 수취대', 20], ['짐 다시 맡기기', '3층 출발장', 20]] as [string, string, number][] : []), ...(moved ? [['터미널 옮기기', '2터미널까지 셔틀버스', 20] as [string, string, number]] : []), ['보안 검색', '갈아타는 사람 줄', apart ? 30 : 20], ['탑승구까지', 'B7', 10]];
  const need = steps.reduce((n, s) => n + s[2], 0), rest = have - need;
  return (
    <States demo={demo} thumb={thumb} more={{ tight: '빠듯함', late: '앞 비행기가 늦음', terminal: '터미널이 다름', apart: '짐을 다시 맡김', missed: '놓침', rebooked: '바꿔 줌' }} show={{ loading: <Loading what="갈아타는 길" title="갈아타기" />, offline: null, error: <LoadError what="갈아타는 길을" heading="갈아타기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">오사카에서 갈아타서 삿포로로</p><h3>{missed ? '갈아탈 비행기가 떠났어요' : again ? '다음 비행기로 바뀌었어요' : `갈아탈 때까지 ${mins(have)} 있어요`}</h3><p className="wc-muted">{missed ? '항공사 갈아타기 창구로 가세요. 2층 B4 옆이에요' : again ? 'HB 517, 내일 오전 7시 20분 오사카 시간' : rest >= 40 ? `할 일에 ${mins(need)}쯤 걸려서 ${mins(rest)} 남아요` : rest >= 0 ? `할 일에 ${mins(need)}쯤 걸려요. ${rest}분밖에 안 남아요` : `할 일에 ${mins(need)}쯤 걸려서 모자랄 수 있어요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="타기 전에 받은 차례예요." />}
        {!missed && !again && <><p className="ou-key"><Icon name="luggage" size={24} /><span><b>{apart ? '오사카에서 짐을 찾아 다시 맡겨요' : '짐은 삿포로까지 저절로 가요'}</b><small>{apart ? '표를 따로 사서 짐이 이어지지 않아요' : '오사카에서 찾지 않아도 돼요'}</small></span></p>
          {late && <Notice kind="info" title="앞 비행기가 1시간 35분 늦어요" text="내리기 전에 승무원에게 갈아탄다고 말하면 먼저 내리게 해 주기도 해요." />}
          {tight && !late && <p className="lv-line" data-warn=""><Icon name="schedule" size={20} />내리면 가게에 들르지 말고 바로 보안 검색으로 가세요</p>}
          <ol className="ou-line">{steps.slice(0, thumb ? 2 : undefined).map(([n, d, m], i) => <li key={n}><span className="tr-dot">{i + 1}</span><span className="ai-grow"><b>{n}</b><small>{d}</small></span><span>{m}분쯤</span></li>)}</ol>
          {!thumb && <><dl className="tr-kv"><div><dt>오사카에 내려요</dt><dd>{late ? '오후 11시 50분' : '오후 10시 15분'}, 오사카 시간</dd></div><div><dt>삿포로로 떠나요</dt><dd>{late || !demo.is('tight') ? '내일 새벽 12시 45분' : '오늘 오후 11시 25분'}, 오사카 시간</dd></div></dl>{apart && <Notice kind="info" title="놓치면 항공사가 바꿔 주지 않을 수 있어요" text="표를 따로 샀어요. 다음 비행기 값을 새로 낼 수도 있어요." />}</>}</>}
        {missed && <><ol className="lv-ol"><li>표를 한 번에 샀으면 다음 비행기로 바꿔 줘요</li><li>따로 샀으면 바꿔 주지 않을 수 있어요. 앞 항공사에 늦었다는 증명을 받아 두세요</li><li>밤을 새워야 하면 묵을 곳을 주는지 물어보세요</li></ol>{!thumb && <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} onClick={() => setSay('항공사에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />항공사에 전화</button>}</>}
        {again && <p>짐도 그 비행기로 옮겨져요. 짐표 번호는 그대로예요. 묵을 곳은 갈아타기 창구에서 알려 줘요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 비행기가 취소됐을 때 ── */

type Way = { id: string; title: string; note: string; lose: string; end: string };
const WAYS: Way[] = [
  { id: 'next', title: '내일 오전 9시 10분 비행기', note: 'HB 202, 같은 항공사 · 더 내지 않아요', lose: '오늘 밤 묵을 곳이 필요해요', end: '' },
  { id: 'other', title: '오늘 오후 10시 30분 비행기', note: '구름항공 KR 71, 김포에서 · 더 내지 않아요', lose: '공항을 옮겨야 해요. 맡긴 짐을 먼저 찾아요', end: '' },
  { id: 'money', title: '돈 돌려받기', note: '낸 값 모두, 7일쯤 걸려요', lose: '이 항공사가 다른 비행기를 찾아 주지 않아요', end: won(218000) },
];

/** 다른 비행기와 돌려받기를 같은 무게로 보인다. 고르면 못 하게 되는 것을 쓴다. 받을 수 있는 돈을 정해 주지 않는다. */
export function FlightDisruption({ thumb = false }: P = {}) {
  const [pick, setPick] = useState('');
  const [got, setGot] = useState('');
  const [ask, setAsk] = useState(false);
  const demo = useDemoState((s) => { setPick(s === 'failed' ? 'next' : ''); setGot(s === 'rebooked' ? 'next' : s === 'refund' ? 'money' : ''); setAsk(false); setBad(false); send.reset(); });
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const long = demo.is('long'), ways = demo.is('noseat') ? WAYS.filter((w) => w.id === 'money') : WAYS, w = WAYS.find((x) => x.id === pick), g = WAYS.find((x) => x.id === got);
  return (
    <States demo={demo} thumb={thumb} more={{ long: '아주 늦어짐', noseat: '남은 자리 없음', rebooked: '바꿈', refund: '돌려받기 신청' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">HB 208, 제주에서 오사카</p><h3 ref={title} tabIndex={-1}>{g ? (g.id === 'money' ? '돈을 돌려 달라고 했어요' : `${josa(g.title, '으로/로')} 바꿨어요`) : long ? '5시간 늦어졌어요' : '오늘 비행기가 취소됐어요'}</h3><p className="wc-muted">{g ? (g.id === 'money' ? `${won(218000)}, 1월 1일쯤 들어와요` : '새 탑승권을 받았어요') : '까닭: 눈이 많이 와서. 오늘 오후 11시까지 고를 수 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="창구에서도 고를 수 있어요. 자리는 아직 잡혀 있지 않아요." />}
        {!g && <>{demo.is('noseat') && <Notice kind="info" title="내일까지 남은 자리가 없어요" text="자리가 나면 알려 달라고 할 수 있어요. 창구에 다른 항공사도 물어보세요." />}
          <fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}b` : undefined}><legend>고를 수 있는 길</legend><div className="sv-picks">{ways.slice(0, thumb ? 2 : undefined).map((x) => <Pick key={x.id} name={`${id}w`} on={pick === x.id} onPick={() => { setPick(x.id); setBad(false); }} title={x.title} note={<>{x.note}<br />{x.lose}</>} end={x.end || undefined} />)}</div>{bad && <small id={`${id}b`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>
          {!thumb && <><p className="wc-muted">고르는 동안 자리는 잡혀 있지 않아요. 급하면 창구와 전화를 함께 쓰세요.</p>{send.failed && <Notice title="바꾸지 못했어요" text="그사이 자리가 찼을 수 있어요. 표는 그대로예요." />}<button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!pick) { setBad(true); area.current?.querySelector('input')?.focus(); return; } setAsk(true); }}>{send.busy ? '바꾸는 중' : '이 길로 정하기'}</button></>}</>}
        {!thumb && <div className="ai-box"><h4>더 받을 수 있는 것</h4><p>밥이나 묵을 곳을 주는지 창구에 물어보세요. 늦은 까닭에 따라 달라서 여기서 정해 드릴 수 없어요.</p><p>밥값과 숙박비 영수증, 취소됐다는 증명을 모아 두세요. 여행자 보험에 낼 때 써요.</p></div>}
        {ask && w && <Ask title={w.id === 'money' ? '돈을 돌려받을까요?' : `${josa(w.title, '으로/로')} 바꿀까요?`} yes={w.id === 'money' ? '돌려받기' : '바꾸기'} no="더 볼게요" onNo={() => setAsk(false)} onYes={() => { setAsk(false); send.go(() => { setGot(w.id); send.reset(); }); }}><p>{w.lose}. 정한 뒤에는 다시 고를 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 짐 찾기 ── */

type Case = { id: string; name: string; tag: string };
const CASES: Case[] = [{ id: 'a', name: '파란 큰 가방', tag: 'HB 338 201' }, { id: 'b', name: '갈색 작은 가방', tag: 'HB 338 202' }];

/** 수취대를 가장 크게 쓴다. 안 나왔거나 상했으면 공항을 나가기 전에 알리게 한다. 찾았다고 확인되기 전에는 그렇게 쓰지 않는다. */
export function BagClaim({ thumb = false }: P = {}) {
  const [got, setGot] = useState<string[]>([]);
  const [form, setForm] = useState<'' | 'missing' | 'damaged'>('');
  const [sent, setSent] = useState(false);
  const [which, setWhich] = useState('b');
  const [where, setWhere] = useState('');
  const demo = useDemoState((s) => { const f = ['reported', 'located', 'failed'].includes(s); setGot(s === 'all' ? ['a', 'b'] : f || s === 'missing' ? ['a'] : []); setForm(s === 'damaged' ? 'damaged' : f || s === 'missing' ? 'missing' : ''); setSent(s === 'reported' || s === 'located'); setWhere(s === 'failed' ? '별빛 호텔' : ''); setWhich('b'); setBad(false); send.reset(); });
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const all = got.length === CASES.length, wait = demo.is('normal', 'offline') && !got.length, found = demo.is('located'), c = CASES.find((x) => x.id === which)!;
  return (
    <States demo={demo} thumb={thumb} more={{ out: '나오는 중', all: '다 찾음', missing: '안 나옴', damaged: '상함', reported: '알림', located: '어디 있는지 앎' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        {!sent && !form && !all && <div className="ou-gate"><span>수취대</span><b>5</b></div>}
        <div><h3 ref={title} tabIndex={-1}>{sent ? (found ? '짐이 제주에 있어요' : '짐이 안 나왔다고 알렸어요') : form === 'missing' ? '안 나온 짐을 알려요' : form === 'damaged' ? '상한 짐을 알려요' : all ? '짐을 다 찾았어요' : wait ? '짐이 15분 뒤에 나와요' : '짐이 나오고 있어요'}</h3><p className="wc-muted">{sent ? (found ? '내일 오전 비행기로 와요. 별빛 호텔로 가져다줘요' : '다음 소식은 오늘 오후 11시 30분에 알려 드려요') : form ? '공항을 나가기 전에 알려야 찾기 쉬워요' : 'HB 208 제주에서'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="수취대 앞 화면을 봐 주세요." />}
        {!form && <ul className="ai-list">{CASES.map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.name}</b><small>짐표 <span aria-label={spell(x.tag)}>{x.tag}</span> · {got.includes(x.id) ? '찾았어요' : wait ? '비행기에서 내리는 중' : '수취대로 오는 중'}</small></span>{!thumb && <label className="tr-switch"><input type="checkbox" aria-label={`${x.name} 찾았어요`} checked={got.includes(x.id)} onChange={() => setGot(got.includes(x.id) ? got.filter((g) => g !== x.id) : [...got, x.id])} /><span aria-hidden="true">찾았어요</span></label>}</li>)}</ul>}
        {!thumb && !form && <><p className="lv-line"><Icon name="info" size={20} />비슷한 가방이 많아요. 짐표 번호를 맞춰 보고 가져가세요</p><div className="wc-row">{!all && <button className="wc-btn is-outline" onClick={() => { setForm('missing'); setWhich(CASES.find((x) => !got.includes(x.id))!.id); see(title); }}>안 나왔어요</button>}<button className="wc-btn is-outline" onClick={() => { setForm('damaged'); see(title); }}>상했어요</button></div></>}
        {form && !sent && <><fieldset className="fa-set"><legend>어느 짐인가요?</legend><div className="sv-picks">{CASES.map((x) => <Pick key={x.id} name={`${id}c`} on={which === x.id} onPick={() => setWhich(x.id)} title={x.name} note={`짐표 ${x.tag}`} />)}</div></fieldset>
          {form === 'missing' ? <div className="ai-field"><label htmlFor={`${id}w`}>오늘 묵는 곳</label><input ref={box} id={`${id}w`} className="wc-input" value={where} aria-invalid={bad || undefined} aria-describedby={`${id}h`} onChange={(e) => { setWhere(e.target.value); setBad(false); }} /><small id={`${id}h`} className={bad ? 'cr-warn' : ''}>{bad ? '짐을 가져다줄 곳을 써 주세요' : '찾으면 여기로 가져다줘요'}</small></div> : <p className="lv-line"><Icon name="photo_camera" size={20} />상한 곳과 짐표가 함께 나오게 사진을 찍어 두세요. 안에 든 것도 살펴보세요</p>}
          {send.failed && <Notice title="알리지 못했어요" text="수취대 옆 짐 창구에서 바로 말해도 돼요." />}
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (form === 'missing' && !where.trim()) { setBad(true); box.current?.focus(); return; } send.go(() => { setSent(true); send.reset(); }); }}>{send.busy ? '알리는 중' : send.failed ? '다시 알리기' : '알리기'}</button><button className="wc-btn is-text" onClick={() => { setForm(''); send.reset(); see(title); }}>돌아가기</button></div></>}
        {sent && <><dl className="tr-kv"><div><dt>접수 번호</dt><dd><b aria-label={spell('KIX4471')}>KIX 4471</b></dd></div><div><dt>짐</dt><dd>{c.name}, 짐표 {c.tag}</dd></div></dl><p>{found ? '제주공항에서 비행기에 실리지 못했어요. 도착하면 다시 알려 드려요.' : '오늘 꼭 필요한 것을 샀으면 영수증을 모아 두세요. 물어 주는지는 항공사에 확인하세요.'}</p>{!found && <button className="wc-btn is-outline tw-start" onClick={() => { setSent(false); setForm(''); setGot(['a', 'b']); see(title); }}>그사이 찾았어요</button>}</>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : demo.is('out') && !got.length && !form ? '짐이 나오고 있어요.' : ''}</Say>
      </div>
    </States>
  );
}

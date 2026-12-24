import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';

/*
 * WSDS 1.13.0 육아·가족 8종.
 * 사람과 기록, 성장 띠는 모두 지어낸 예시다. 의료·육아 조언을 하지 않는다.
 */
type P = { thumb?: boolean };

/** "나"는 "내가"로 읽는다. */
const iGa = (who: string) => (who === '나' ? '내가' : josa(who, '이/가'));
/** "13:05"를 "오후 1시 5분"으로 쓴다. */
const clock = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m ? ` ${m}분` : ''}`; };

/* ── 아기 기록 ── */

type Kind = 'feed' | 'sleep' | 'diaper';
type Note = { id: number; kind: Kind; at: string; much: string; by: string };
const BABY: Record<Kind, { name: string; icon: IconName; ago: string; much: string }> = {
  feed: { name: '먹기', icon: 'restaurant', ago: '2시간 10분 전', much: '120ml' },
  sleep: { name: '잠', icon: 'bedtime', ago: '40분 전에 깸', much: '' },
  diaper: { name: '기저귀', icon: 'checkroom', ago: '1시간 전', much: '소변' },
};
const NOTES: Note[] = [{ id: 1, kind: 'sleep', at: '12:10', much: '70분', by: '바다' }, { id: 2, kind: 'diaper', at: '13:00', much: '소변', by: '하늘' }, { id: 3, kind: 'feed', at: '11:50', much: '120ml', by: '하늘' }];

/** 한 번 누르면 지금 때로 적힌다. 양과 때는 뒤에서 고친다. */
export function BabyLog({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const uid = useId();
  const [notes, setNotes] = useState(NOTES);
  const [since, setSince] = useState(0);
  const [sec, setSec] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  /** 이 화면에서 새로 적은 기록. 종류마다 가장 최근 것으로 지난 시간을 쓴다. */
  const [added, setAdded] = useState<Record<number, number>>({});
  /** 고치고 있는 기록. */
  const [edit, setEdit] = useState<number | null>(null);
  const [say, setSay] = useState('');
  useTick(since > 0, 1000, () => setSec(Math.floor((Date.now() - since) / 1000)));
  const add = (kind: Kind, much: string) => { const id = Math.max(0, ...notes.map((n) => n.id)) + 1; setNotes([{ id, kind, at: '14:00', much, by: '나' }, ...notes]); setLast(id); setAdded({ ...added, [id]: Date.now() }); setSay(`${josa(BABY[kind].name, '을/를')} 적었어요.`); };
  const fix = (n: Note, to: Partial<Note>) => { setNotes(notes.map((x) => (x.id === n.id ? { ...x, ...to } : x))); setSay(`${BABY[n.kind].name}, ${clock(to.at ?? n.at)}, ${to.much ?? n.much}`); };
  const mine = notes.find((n) => n.id === last);
  const rows = [...notes].sort((a, b) => b.at.localeCompare(a.at) || b.id - a.id);
  const press = (k: Kind) => {
    if (k !== 'sleep') { add(k, BABY[k].much); return; }
    if (since) { add('sleep', sec < 60 ? '1분이 안 됨' : `${Math.floor(sec / 60)}분`); setSince(0); setSec(0); } else { setSince(Date.now()); setSay('잠을 재기 시작했어요.'); }
  };
  const fresh = (k: Kind) => {
    if (k === 'sleep' && since) return `자는 중 · ${Math.floor(sec / 60)}분 ${sec % 60}초`;
    const at = added[notes.find((n) => n.kind === k)?.id ?? -1];
    if (!at) return BABY[k].ago;
    const min = Math.floor((Date.now() - at) / 60000);
    return `${min < 1 ? '방금' : min < 60 ? `${min}분 전` : `${Math.floor(min / 60)}시간 ${min % 60}분 전`}${k === 'sleep' ? ' 깸' : ''}`;
  };
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="하늘이의 하루" icon="edit_note" title="아직 적은 것이 없어요" text="아래 버튼을 한 번 누르면 지금 때로 적혀요." action="먹기 적기" onAction={demo.back} />, offline: null }}>
      <div className="wc ai">
        <AiHead title="하늘이의 하루" sub="바다와 함께 적고 있어요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 이 기기에 남아요. 이어지면 바다에게도 보여요." />}
        <div className="cr-three">{(Object.keys(BABY) as Kind[]).map((k) => <button key={k} className="cr-key" data-on={(k === 'sleep' && since > 0) || undefined} onClick={() => press(k)}><Icon name={BABY[k].icon} size={28} /><b>{k === 'sleep' && since ? '잠 끝내기' : `${BABY[k].name} 적기`}</b><small>{fresh(k)}</small></button>)}</div>
        {!thumb && mine && <div className="ai-undo"><span className="ai-grow">{BABY[mine.kind].name} · {mine.much}</span><button className="wc-btn is-text" onClick={() => { setNotes(notes.filter((n) => n.id !== last)); setLast(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <section><h4>오늘</h4><ul className="ai-list">{rows.slice(0, thumb ? 1 : 9).map((n) => <li key={n.id}><Icon name={BABY[n.kind].icon} size={22} /><span className="ai-grow"><b>{BABY[n.kind].name}{n.much && ` · ${n.much}`}</b><small>{clock(n.at)} · {iGa(n.by)} 적음</small></span>{n.kind === 'feed' && !thumb && <span className="wc-row" role="group" aria-label={`${clock(n.at)} 먹은 양`}><button className="wc-icon-btn" aria-label="10ml 줄이기" onClick={() => fix(n, { much: `${Math.max(10, parseInt(n.much) - 10)}ml` })}><Icon name="remove" size={20} /></button><button className="wc-icon-btn" aria-label="10ml 늘리기" onClick={() => fix(n, { much: `${parseInt(n.much) + 10}ml` })}><Icon name="add" size={20} /></button></span>}{!thumb && <button className="wc-btn is-text" aria-expanded={edit === n.id} aria-label={`${clock(n.at)} ${BABY[n.kind].name} ${edit === n.id ? '다 고쳤어요' : '고치기'}`} onClick={() => setEdit(edit === n.id ? null : n.id)}>{edit === n.id ? '다 고쳤어요' : '고치기'}</button>}
          {edit === n.id && <div className="ai-box cr-edit"><div className="ai-field"><label htmlFor={`${uid}t`}>때</label><input id={`${uid}t`} type="time" className="wc-input" value={n.at} onChange={(e) => e.target.value && fix(n, { at: e.target.value })} /></div>{n.kind === 'sleep' && <div className="ai-field"><label htmlFor={`${uid}m`}>잔 시간 (분)</label><input id={`${uid}m`} className="wc-input" inputMode="numeric" maxLength={3} value={parseInt(n.much) || ''} onChange={(e) => fix(n, { much: `${Number(e.target.value.replace(/\D/g, ''))}분` })} /></div>}{n.kind === 'diaper' && <div className="ai-ways" role="group" aria-label="기저귀 내용">{['소변', '대변', '둘 다'].map((w) => <button key={w} className="ai-chip" aria-pressed={n.much === w} onClick={() => fix(n, { much: w })}>{w}</button>)}</div>}</div>}</li>)}</ul></section>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 성장 곡선 ── */

const GROW = { tall: { name: '키', unit: 'cm', half: 5, mid: [62, 67.3, 71.8, 75.7, 78.9, 81.7, 84.2], pts: [[6, 66.8, 41], [9, 71.4, 43], [12, 75.2, 42], [15, 78.6, 44], [18, 81.2, 42]] }, heavy: { name: '몸무게', unit: 'kg', half: 2, mid: [6.2, 7.9, 9, 9.8, 10.5, 11.1, 11.6], pts: [[6, 7.6, 38], [9, 8.7, 40], [12, 9.5, 41], [15, 10.2, 40], [18, 10.8, 40]] } } as const;

/** 순위처럼 보이지 않게 말로 쓴다. 견주는 표의 이름과 해를 쓴다. */
export function GrowthChart({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setK('tall'); setAt(s === 'one' ? 0 : 4); });
  const [k, setK] = useState<keyof typeof GROW>('tall');
  const [at, setAt] = useState(4);
  const [table, setTable] = useState(false);
  const g = GROW[k];
  const pts: [number, number, number][] = demo.is('one') ? [[18, 81.2, 42]] : g.pts.map(([a, b, c], i) => (k === 'tall' && i === 4 && demo.is('out') ? [a, 75.4, 2] : k === 'tall' && i === 4 && demo.is('wrong') ? [a, 18.2, 0] : [a, b, c]));
  const mid = (m: number) => g.mid[m / 3 - 1];
  const half = g.half;
  const top = mid(21) + half * 1.2, low = mid(3) - half * 1.2;
  const x = (m: number) => 34 + ((m - 3) / 18) * 276;
  const y = (v: number) => 160 - ((v - low) / (top - low)) * 146;
  const months = [3, 6, 9, 12, 15, 18, 21];
  const edge = (s: number) => months.map((m) => `${x(m)} ${y(mid(m) + half * s)}`);
  const [m, v, rank] = pts[at];
  const tail = pts[pts.length - 1];
  const inside = Math.abs(tail[1] - mid(tail[0])) <= half;
  /** 띠를 벗어난 값에 병이나 잘잘못을 붙이지 않는다. */
  const sum = pts.length < 2 ? `${g.name} ${tail[1]}${g.unit}, 한 번 쟀어요.` : `${josa(g.name, '이/가')} ${pts[0][0]}달 ${pts[0][1]}${g.unit}에서 ${tail[0]}달 ${tail[1]}${g.unit}까지 ${inside ? '또래 범위 안에서 이어졌어요.' : '이어졌고, 마지막 값은 또래 범위 밖이에요.'}`;
  const key = (e: KeyboardEvent) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!by) return; e.preventDefault(); const n = Math.max(0, Math.min(pts.length - 1, at + by)); setAt(n); (e.currentTarget.children[n] as HTMLElement)?.focus(); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="성장 기록" shape="chart" title="하늘이의 성장" />, empty: <Message heading="하늘이의 성장" icon="straighten" title="아직 잰 기록이 없어요" text="두 번 넘게 재면 자라 온 길이 보여요." action="처음 잰 값 넣기" onAction={demo.back} />, error: <LoadError what="성장 기록을" heading="하늘이의 성장" retry={demo.back} /> }} more={{ one: '한 번 잰 기록', out: '띠를 벗어남', wrong: '잘못 넣은 값' }}>
      <div className="wc ai">
        <AiHead title="하늘이의 성장" sub="18달 · 띠는 지어낸 예시예요. 실제 앱은 도표의 이름과 해를 써요.">{!thumb && <button className="ai-chip" aria-pressed={table} onClick={() => setTable(!table)}>표로 보기</button>}</AiHead>
        <div className="ai-ways" role="group" aria-label="볼 것">{(['tall', 'heavy'] as const).map((n) => <button key={n} className="ai-chip" aria-pressed={k === n} onClick={() => setK(n)}>{GROW[n].name}</button>)}</div>
        <section className="ai-answer" aria-live="polite"><p className="op-value"><strong>{v}</strong>{g.unit}</p><p className="wc-muted">{m}달{rank > 0 && ` · 또래 100명 가운데 작은 쪽부터 ${rank}번째쯤`}</p></section>
        {demo.is('one') && <p className="ai-box">한 번 더 재면 자라 온 길이 선으로 보여요.</p>}
        {demo.is('out') && k === 'tall' && <p className="ai-box"><b>지난번보다 띠 아래로 내려왔어요</b><small>잘못 쟀을 수도 있어요. 한 번 더 재 보고, 그대로면 다음 검진 때 이 선을 보여 주세요.</small></p>}
        {demo.is('wrong') && k === 'tall' && <div className="ai-box"><p><b>18.2cm가 맞나요?</b><small>15달에는 78.6cm였어요. 점의 자리가 잘못됐을 수 있어요.</small></p><button className="wc-btn is-outline" onClick={demo.back}>81.2cm로 고치기</button></div>}
        {table ? <table className="st-table"><caption className="wc-visually-hidden">{g.name} 기록</caption><thead><tr><th scope="col">나이</th><th scope="col">{g.name}</th><th scope="col">작은 쪽부터</th></tr></thead><tbody>{pts.map((p) => <tr key={p[0]}><th scope="row">{p[0]}달</th><td>{p[1]}{g.unit}</td><td>{p[2] ? `${p[2]}번째쯤` : '값을 확인해 주세요'}</td></tr>)}</tbody></table> : <>
          <svg className="op-chart cr-grow" viewBox="0 0 320 184" role="img" aria-label={sum}><path className="cr-band" d={`M${edge(1).join('L')}L${edge(-1).reverse().join('L')}Z`} /><path className="cr-mid" d={`M${edge(0).join('L')}`} /><g><path d={`M${pts.filter((p) => p[2]).map((p) => `${x(p[0])} ${y(p[1])}`).join('L')}`} />{pts.map((p, i) => p[2] > 0 && <circle key={p[0]} cx={x(p[0])} cy={y(p[1])} r={i === at ? 7 : 4.5} />)}</g>{months.map((n) => <text key={n} x={x(n)} y="180" textAnchor="middle">{n}달</text>)}</svg>
          <div className="op-dates cr-five" role="group" aria-label="잰 때 고르기" onKeyDown={key}>{pts.map((p, i) => <button key={p[0]} aria-pressed={at === i} aria-label={`${p[0]}달, ${p[1]}${g.unit}`} onClick={() => setAt(i)}>{p[0]}달</button>)}</div></>}
        {!thumb && <p className="wc-muted">한 번 잰 값보다 이어진 선을 보세요. 궁금한 것은 다음 검진 때 물어보세요.</p>}
      </div>
    </States>
  );
}

/* ── 아이가 하게 된 일 ── */

const CAN = [{ id: 'a', k: '몸', t: '손을 잡고 계단을 올라가요' }, { id: 'b', k: '말', t: '아는 물건을 손으로 가리켜요' }, { id: 'c', k: '손', t: '블록을 두세 개 쌓아요' }, { id: 'd', k: '어울리기', t: '다른 아이를 따라 해요' }];

/** "아직"을 다른 답과 같은 모양으로 둔다. 점수를 매기지 않는다. */
export function MilestoneList({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [ans, setAns] = useState<Record<string, string>>({ a: '해요' });
  const [ask, setAsk] = useState<string[]>([]);
  const id = useId();
  const left = CAN.filter((c) => !ans[c.id]).length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="목록" title="18달쯤 하는 일" />, empty: <Message heading="18달쯤 하는 일" icon="child_care" title="아이의 생일을 넣어 주세요" text="이맘때 많은 아이가 하는 일을 보여 드려요." action="생일 넣기" onAction={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="18달쯤 하는 일" sub="많은 아이가 이맘때 해요. 빠르고 느린 것은 저마다 달라요." />
        <ul className="tw-cards">{CAN.slice(0, thumb ? 2 : 4).map((c) => <li key={c.id}><fieldset className="ai-answer cr-set"><legend><small>{c.k}</small><b>{c.t}</b></legend><div className="ai-ways">{['해요', '가끔 해요', '아직이에요'].map((w) => <label key={w} className="ai-chip" data-on={ans[c.id] === w || undefined}><input type="radio" name={id + c.id} checked={ans[c.id] === w} onChange={() => { setAns({ ...ans, [c.id]: w }); if (w === '해요') setAsk(ask.filter((x) => x !== c.id)); }} />{w}</label>)}</div>{!thumb && ans[c.id] && ans[c.id] !== '해요' && <button className="wc-btn is-text" aria-pressed={ask.includes(c.id)} onClick={() => setAsk(ask.includes(c.id) ? ask.filter((x) => x !== c.id) : [...ask, c.id])}><Icon name={ask.includes(c.id) ? 'check' : 'add'} size={18} />진료 때 물어보기</button>}</fieldset></li>)}</ul>
        {!thumb && <p role="status" className="wc-muted">{left ? `${left}개는 아직 답하지 않았어요. 나중에 해도 돼요.` : '모두 답했어요.'}{ask.length > 0 && ` 물어볼 것 ${ask.length}개를 모았어요.`}</p>}
      </div>
    </States>
  );
}

/* ── 데리러 가기 ── */

const DAYS = ['월', '화', '수', '목', '금'];
const HELP = ['나', '바다', '할머니'];

/** 정한 사람이 없는 날을 먼저 알린다. 부탁은 받기 전까지 바뀐 것이 아니다. */
export function PickupPlan({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [who, setWho] = useState(['바다', '할머니', '나', '', '나']);
  const [ask, setAsk] = useState<number | null>(null);
  const [got, setGot] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const off = demo.is('offline');
  /** 끊긴 동안 적어서 아직 알리지 못했는지. */
  const [kept, setKept] = useState(false);
  useWhenOnline(demo, () => { if (kept) { setKept(false); setSay('이어졌어요. 데리고 왔다고 모두에게 알렸어요.'); } });
  const none = who.flatMap((w, i) => (w ? [] : [i]));
  /** 방금 정한 날의 앞 사람. 되돌리기에 쓴다. */
  const [was, setWas] = useState<{ i: number; who: string[] } | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const put = (i: number, w: string) => { setWas({ i, who }); setOpen(null); setWho(who.map((x, n) => (n === i ? w : x))); setSay(`${DAYS[i]}요일은 ${iGa(w)} 가요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }} more={{ going: '가는 중', late: '늦어짐' }}>
      <div className="wc ai">
        <AiHead title="이번 주 데리러 가기" sub="달빛 어린이집 · 오후 4시" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 1시에 받은 계획이에요. 데리고 왔다고 적으면 이어질 때 알려요. 사람을 바꾸려면 전화해 주세요." />}
        {demo.is('late') && !got && <div className="ai-box cr-alert" role="status"><h4>20분쯤 늦을 것 같아요</h4><p>어린이집에 먼저 알려 주세요. 오후 7시까지는 돌봐 줘요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('어린이집에 20분 늦는다고 알렸어요. (예시)')}>늦는다고 알리기</button><button className="wc-btn is-outline" onClick={() => setSay('어린이집에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />전화</button></div></div>}
        {none.length > 0 && <div className="ai-box cr-alert"><h4>{DAYS[none[0]]}요일에 갈 사람이 없어요</h4><div className="ai-ways" role="group" aria-label={`${DAYS[none[0]]}요일에 갈 사람`}>{HELP.map((h) => <button key={h} className="ai-chip" disabled={off} onClick={() => put(none[0], h)}>{h}</button>)}</div></div>}
        {!thumb && was && <div className="ai-undo"><span className="ai-grow">{DAYS[was.i]}요일은 {iGa(who[was.i])} 가요</span><button className="wc-btn is-text" onClick={() => { setWho(was.who); setWas(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <ol className="ai-list">{DAYS.slice(0, thumb ? 3 : 5).map((d, i) => <li key={d} data-now={i === 2 || undefined}><b className="cr-day">{d}<small>{21 + i}일</small></b><span className="ai-grow"><b>{who[i] || '정한 사람 없음'}</b><small>{i === 0 ? '오후 4시 5분에 데리고 왔어요' : i === 1 ? '오후 4시에 데리고 왔어요' : i === 2 ? (got ? kept ? '방금 데리고 왔어요 · 이어지면 모두에게 알려요' : '방금 데리고 왔어요 · 모두에게 알렸어요' : demo.is('going') ? '내가 가는 중이에요 · 오후 3시 55분쯤 닿아요' : demo.is('late') ? '20분 늦어요 · 오후 4시 20분쯤 닿아요' : '오늘') : ask === i ? '바다에게 부탁했어요. 받을 때까지는 내가 가요.' : '오후 4시'}</small></span>
          {!thumb && i === 2 && <button className="wc-btn is-tonal" onClick={() => { setGot(!got); setKept(off && !got); setSay(got ? '되돌렸어요.' : off ? '적어 두었어요. 아직 아무에게도 알리지 않았어요. 이어지면 알려요.' : '데리고 왔다고 모두에게 알렸어요.'); }}>{got ? '되돌리기' : '데리고 왔어요'}</button>}
          {!thumb && i === 3 && who[i] && <button className="wc-btn is-outline" aria-label="목요일 갈 사람 바꾸기" aria-expanded={open === i} disabled={off} onClick={() => setOpen(open === i ? null : i)}>바꾸기</button>}
          {open === i && <div className="ai-ways cr-edit" role="group" aria-label="목요일에 갈 사람">{HELP.map((h) => <button key={h} className="ai-chip" aria-pressed={who[i] === h} onClick={() => put(i, h)}>{h}</button>)}</div>}
          {!thumb && i === 4 && (who[i] !== '나' ? <Mark state="ok" icon="check">바다가 받음</Mark> : ask === i ? <button className="wc-btn is-text" onClick={() => { setAsk(null); setSay('부탁을 거뒀어요.'); }}>거두기</button> : <button className="wc-btn is-outline" aria-label="금요일 바꿔 달라고 하기" disabled={off} onClick={() => { setAsk(i); setSay('바다에게 금요일을 부탁했어요.'); }}>바꿔 줘요</button>)}</li>)}</ol>
        {!thumb && ask !== null && !off && <button className="wc-btn is-text" onClick={() => { setWho(who.map((x, n) => (n === ask ? '바다' : x))); setAsk(null); setSay('바다가 받았어요. 금요일은 내가 아니라 바다가 가는 것으로 바뀌었어요.'); }}>바다가 받았다고 치기 (예시)</button>}
        {!thumb && <p className="wc-muted" id={`${id}n`}>맡겨도 되는 사람은 나, 바다, 할머니예요. 어린이집에도 같은 이름이 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 집안일 나누기 ── */

const CHORES = [{ id: 'a', t: '설거지', who: '하늘', min: 15, icon: 'countertops' }, { id: 'b', t: '빨래 널기', who: '바다', min: 20, icon: 'local_laundry_service' }, { id: 'c', t: '장난감 치우기', who: '구름', min: 10, icon: 'toys', check: true }, { id: 'd', t: '쓰레기 버리기', who: '하늘', min: 10, icon: 'delete' }] as { id: string; t: string; who: string; min: number; icon: IconName; check?: boolean }[];

/** 일의 수가 아니라 걸리는 시간으로 나눈다. 순위를 매기지 않는다. */
export function ChoreBoard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>([]);
  const [own, setOwn] = useState<Record<string, string>>({});
  const [okd, setOkd] = useState(false);
  const [say, setSay] = useState('');
  const who = (c: (typeof CHORES)[number]) => own[c.id] ?? c.who;
  const min = (w: string) => CHORES.filter((c) => who(c) === w).reduce((n, c) => n + c.min, 0);
  const all = done.length === CHORES.length;
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="오늘 집안일" icon="done_all" title="오늘 할 집안일이 없어요" text="되풀이되는 일을 넣어 두면 그날 저절로 보여요." action="집안일 넣기" onAction={demo.back} /> }} more={{ late: '어제 못 한 일' }}>
      <div className="wc ai">
        <AiHead title="오늘 집안일" sub={all ? '모두 끝냈어요' : `${CHORES.length - done.length}개 남았어요`} />
        {demo.is('late') && <section className="ai-box"><p><b>어제 욕실 청소를 못 했어요</b><small>괜찮아요. 하늘이 맡은 일이고 20분쯤 걸려요. 어떻게 할까요?</small></p><div className="wc-row"><button className="wc-btn is-tonal" onClick={() => { demo.back(); setSay('욕실 청소를 내일로 옮겼어요.'); }}>내일로 옮기기</button><button className="wc-btn is-text" onClick={() => { demo.back(); setSay('이번에는 욕실 청소를 건너뛰어요.'); }}>이번에는 건너뛰기</button></div></section>}
        {['하늘', '바다', '구름'].slice(0, thumb ? 2 : 3).map((w) => <section key={w}><div className="tw-top"><h4 className="ai-grow">{w}</h4><small>모두 {min(w)}분</small></div><ul className="tw-checks">{CHORES.filter((c) => who(c) === w).map((c) => { const on = done.includes(c.id); return <li key={c.id}><label><input type="checkbox" checked={on} onChange={() => { setDone(on ? done.filter((x) => x !== c.id) : [...done, c.id]); if (on && c.check) setOkd(false); setSay(on ? `${josa(c.t, '을/를')} 되돌렸어요.` : `${josa(c.t, '을/를')} 끝냈어요.`); }} /><Icon name={c.icon} size={24} /><span className="ai-grow"><b>{c.t}</b><small>{c.min}분{c.check && (on ? (okd ? ' · 어른이 확인했어요' : ' · 어른이 볼 차례예요') : ' · 끝나면 어른이 봐요')}</small></span></label>
          {!thumb && !on && !c.check && <button className="wc-btn is-text" aria-label={`${josa(c.t, '을/를')} ${w === '하늘' ? '바다' : '하늘'}에게 넘기기`} onClick={() => { const n = w === '하늘' ? '바다' : '하늘'; setOwn({ ...own, [c.id]: n }); setSay(`${josa(c.t, '을/를')} ${n}에게 넘겼어요. ${n} 모두 ${min(n) + c.min}분`); }}>넘기기</button>}
          {!thumb && on && c.check && !okd && <button className="wc-btn is-tonal" onClick={() => { setOkd(true); setSay('확인했어요.'); }}>봤어요</button>}</li>; })}{CHORES.every((c) => who(c) !== w) && <li><span className="wc-muted cr-pad">맡은 일이 없어요</span></li>}</ul></section>)}
        {!thumb && <p className="wc-muted">못 한 일은 내일로 옮길지 저녁에 물어봐요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 용돈 통 ── */

const GOAL = 20000;

/** 얼마 더 모으면 되는지 쓴다. 옮기면 두 통의 값을 함께 알린다. */
export function AllowanceJar({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [spend, setSpend] = useState(4000);
  const [save, setSave] = useState(16500);
  const [n, setN] = useState('1000');
  const [bad, setBad] = useState('');
  const [ask, setAsk] = useState<'' | 'wait' | 'ok'>('');
  const [was, setWas] = useState<[number, number] | null>(null);
  const [say, setSay] = useState('');
  const id = useId();
  const move = () => {
    const v = Number(n);
    if (!v) { setBad('옮길 돈을 써 주세요.'); return; }
    if (v > spend) { setBad(`${won(v - spend)}이 모자라요. 쓸 돈은 ${won(spend)}이에요.`); return; }
    setBad(''); setWas([spend, save]); setSpend(spend - v); setSave(save + v); setSay(`${won(v)}을 옮겼어요. 쓸 돈 ${won(spend - v)}, 모을 돈 ${won(save + v)}`);
  };
  const left = GOAL - save;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="용돈" shape="tiles" title="내 용돈" />, empty: <Message heading="내 용돈" icon="savings" title="아직 받은 용돈이 없어요" text="첫 용돈은 1월 1일에 들어와요." /> }}>
      <div className="wc ai">
        <AiHead title="내 용돈" sub="1월 1일에 5,000원이 들어와요 · 기록만 하고 진짜 돈은 오가지 않아요" />
        <div className="cr-three"><section className="ai-box"><h4>쓸 돈</h4><p className="cr-big">{won(spend)}</p></section><section className="ai-box"><h4>모을 돈</h4><p className="cr-big">{won(save)}</p></section><section className="ai-box"><h4>나눌 돈</h4><p className="cr-big">1,000원</p></section></div>
        <section className="ai-answer"><h4 className="cr-name">별 보는 망원경</h4><p>{left > 0 ? `${won(left)} 더 모으면 돼요` : '다 모았어요!'}</p><div className="ai-meter cr-meter" role="progressbar" aria-label="망원경 모으기" aria-valuemin={0} aria-valuemax={GOAL} aria-valuenow={Math.min(save, GOAL)} aria-valuetext={`${won(GOAL)} 가운데 ${won(save)}`}><i style={{ width: `${Math.min(100, (save / GOAL) * 100)}%` }} /></div>
          {!thumb && left <= 0 && (ask === '' ? <button className="wc-btn is-filled" onClick={() => { setAsk('wait'); setSay('어른에게 물어봤어요. 답이 올 때까지 돈은 그대로예요.'); }}>사도 되는지 물어보기</button> : <p role="status">{ask === 'wait' ? '답을 기다려요. 돈은 그대로 있어요.' : '사도 된대요!'}</p>)}{ask === 'wait' && <button className="wc-btn is-text" onClick={() => setAsk('ok')}>어른이 좋다고 했다고 치기 (예시)</button>}</section>
        {!thumb && <div className="ai-field"><label htmlFor={id}>모을 돈으로 옮기기 (원)</label><div className="tw-add"><input id={id} className="wc-input" inputMode="numeric" value={n} aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setN(e.target.value.replace(/\D/g, '').slice(0, 6)); setBad(''); }} /><button className="wc-btn is-tonal" onClick={move}>옮기기</button></div><span id={`${id}e`} className="wc-error" role="alert">{bad}</span></div>}
        {!thumb && was && ask === '' && <div className="ai-undo"><span className="ai-grow">{won(save - was[1])}을 모을 돈으로 옮겼어요</span><button className="wc-btn is-text" onClick={() => { setSpend(was[0]); setSave(was[1]); setWas(null); setSay(`되돌렸어요. 쓸 돈 ${won(was[0])}, 모을 돈 ${won(was[1])}`); }}>되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 화면 쓰는 시간 ── */

/** 끝나기 전에 알리고, 끝나도 전화는 된다. 어른이 보는 것을 아이도 본다. */
export function ScreenTime({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [used, setUsed] = useState(80);
  const [max, setMax] = useState(120);
  const [why, setWhy] = useState('');
  const [ask, setAsk] = useState<'' | 'form' | 'wait' | 'no'>('');
  const [say, setSay] = useState('');
  const id = useId();
  const left = max - used;
  const word = (n: number) => `${n >= 60 ? `${Math.floor(n / 60)}시간` : ''}${n >= 60 && n % 60 ? ' ' : ''}${n % 60 || n < 60 ? `${n % 60}분` : ''}`;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }} more={{ paused: '잠깐 멈춤', free: '시간 안 정한 날' }}>
      <div className="wc ai">
        <AiHead title="오늘 화면 시간" sub="구름과 어른이 함께 정했어요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="시간은 이 기기에서 계속 세요. 더 쓰게 해 달라는 말은 이어지면 보내요." />}
        {demo.is('paused') && <Notice kind="info" title="저녁 먹는 동안 잠깐 멈췄어요" text="어른이 오후 6시에 멈췄어요. 남은 시간은 줄지 않고, 전화는 돼요." />}
        {demo.is('free') ? <section className="ai-answer"><p className="cr-big">오늘은 시간을 정하지 않았어요</p><p className="wc-muted">지금까지 {word(used)} 썼어요. 내일은 다시 2시간이에요.</p></section> : <section className="ai-answer" data-end={left <= 0 || undefined}><p className="cr-big">{left > 0 ? `${word(left)} 남았어요` : '오늘 시간을 다 썼어요'}</p><div className="ai-meter cr-meter" role="meter" aria-label="오늘 쓴 시간" aria-valuemin={0} aria-valuemax={max} aria-valuenow={used} aria-valuetext={`${word(left)} 남음, ${word(max)} 가운데`}><i style={{ width: `${(used / max) * 100}%` }} /></div><p className="wc-muted">{word(max)} 가운데 {word(used)} 썼어요</p>
          {left <= 5 && left > 0 && <p className="ai-warn" role="alert"><Icon name="schedule" size={18} />곧 끝나요. 하던 것을 저장하세요.</p>}{left <= 0 && <p>전화, 지도, 책 읽기는 계속 할 수 있어요. 내일 아침 7시에 다시 열려요.</p>}</section>}
        {!thumb && <><div className="wc-row">{ask === '' && left <= 5 && !demo.is('free') && <button className="wc-btn is-filled" onClick={() => setAsk('form')}>15분 더 쓰고 싶어요</button>}<button className="wc-btn is-outline" onClick={() => setSay('전화를 열어요. (예시)')}><Icon name="call" size={18} />전화</button>{left > 0 && !demo.is('free', 'paused') && <button className="wc-btn is-text" onClick={() => setUsed(left > 5 ? max - 5 : max)}>{left > 5 ? '5분 남았다고 치기 (예시)' : '다 썼다고 치기 (예시)'}</button>}</div>
          {ask === 'form' && <fieldset className="sv-picks"><legend>왜 더 필요한가요?</legend>{['숙제를 하고 있어요', '하던 것을 끝내고 싶어요', '친구와 약속했어요'].map((w) => <Pick key={w} name={id} on={why === w} onPick={() => setWhy(w)} title={w} />)}<button className="wc-btn is-filled" disabled={!why} onClick={() => { setAsk('wait'); setSay('어른에게 물어봤어요.'); }}>물어보기</button></fieldset>}
          {ask === 'wait' && <div className="ai-box"><p role="status">답을 기다려요 · {why}</p><div className="wc-row"><button className="wc-btn is-text" onClick={() => { setMax(max + 15); setAsk(''); setWhy(''); setSay('15분 더 쓸 수 있어요.'); }}>된다고 치기 (예시)</button><button className="wc-btn is-text" onClick={() => setAsk('no')}>안 된다고 치기 (예시)</button></div></div>}
          {ask === 'no' && <div className="ai-box" role="status"><p><b>오늘은 여기까지 하자</b><small>까닭: 잘 시간이 가까워서요. {why === '숙제를 하고 있어요' ? '숙제는 내일 아침에 30분 더 줄게요.' : why === '친구와 약속했어요' ? '친구에게는 내일 보자고 전화해도 돼요.' : '하던 것은 저장해 두고 내일 이어서 해요.'}</small></p></div>}
          <section><h4>무엇에 썼나요</h4><ul className="ai-list">{[['놀이', 45], ['영상', 25], ['배우기', used - 70]].map(([n, v]) => <li key={n}><span className="ai-grow"><b>{n}</b></span><span>{word(v as number)}</span></li>)}</ul><p className="wc-muted tw-gap">어른도 이 화면과 똑같은 것만 봐요. 무엇을 보았는지는 모으지 않아요.</p></section></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 학교 알림 ── */

/** 답할 것과 마감을 맨 위에 둔다. 앱이 뽑은 할 일은 표시한다. */
export function SchoolNotice({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [yes, setYes] = useState('');
  const [sent, setSent] = useState('');
  const [bag, setBag] = useState<string[]>([]);
  const [full, setFull] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="알림" title="학교 알림" />, empty: <Message heading="학교 알림" icon="mark_email_read" title="새 알림이 없어요" text="새 알림이 오면 할 일과 마감부터 보여요." />, error: <LoadError what="알림을" heading="학교 알림" retry={demo.back} /> }} more={{ closed: '마감 지남', translated: '옮긴 말', unread: '읽지 않음' }}>
      <div className="wc ai">
        <AiHead title="별 보러 가는 날" sub="은하초등학교 3학년 2반 · 12월 22일" />
        {demo.is('unread') && <div className="wc-row"><Mark icon="mail">읽지 않음</Mark><button className="wc-btn is-text" onClick={() => { demo.back(); setSay('읽었다고 표시했어요.'); }}>읽었어요</button></div>}
        {demo.is('translated') && <Notice kind="info" title="영어 글을 한국말로 옮겼어요" text="기계가 옮겨서 틀릴 수 있어요. 날짜와 시각은 원래 글과 견주어 보세요." action={full ? undefined : '원래 글 보기'} onAction={() => setFull(true)} />}
        {demo.is('closed') ? <section className="ai-box"><p><b>답할 수 있는 날이 지났어요</b><small>12월 28일에 끝났어요{sent ? ` · ${josa(sent, '으로/로')} 답했어요` : ' · 답하지 않아서 참가하지 않는 것으로 적혔어요'}</small></p><button className="wc-btn is-outline" onClick={() => setSay('담임 선생님에게 전화를 걸어요. (예시)')}>학교에 전화</button></section> : <section className="ai-box"><div className="tw-top"><p className="ai-grow"><b>{sent ? `${josa(sent, '으로/로')} 답했어요` : '답이 필요해요'}</b><small>12월 28일까지 · 5일 남음{sent && ' · 그때까지 바꿀 수 있어요'}</small></p>{!sent && <Mark state="warn" icon="priority_high">아직</Mark>}</div>
          {!sent ? <><fieldset className="tw-tags ai-ways"><legend className="wc-visually-hidden">참가</legend>{['참가해요', '참가하지 않아요'].map((w) => <label key={w} className="ai-chip" data-on={yes === w || undefined}><input type="radio" name={id} checked={yes === w} onChange={() => setYes(w)} />{w}</label>)}</fieldset>{!thumb && <button className="wc-btn is-filled" disabled={!yes} onClick={() => { setSent(yes === '참가해요' ? '참가' : '불참'); setSay('답을 보냈어요. 바다에게도 보여요.'); }}>답 보내기</button>}</> : <button className="wc-btn is-outline" onClick={() => { setSent(''); setSay('답을 다시 골라 주세요.'); }}>답 바꾸기</button>}</section>}
        <section><div className="tw-top"><h4 className="ai-grow">챙길 것</h4><Mark icon="edit_note">앱이 뽑았어요</Mark></div><ul className="tw-checks">{['두꺼운 겉옷', '손전등', '물 한 병'].slice(0, thumb ? 2 : 3).map((b) => <li key={b}><label><input type="checkbox" checked={bag.includes(b)} onChange={() => setBag(bag.includes(b) ? bag.filter((x) => x !== b) : [...bag, b])} /><span className="ai-grow"><b>{b}</b></span></label></li>)}</ul></section>
        {!thumb && <><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('1월 8일 오후 6시, 별 보러 가는 날을 달력에 넣었어요. (예시)')}><Icon name="calendar_add_on" size={18} />달력에 넣기</button><button className="wc-btn is-text" aria-expanded={full} aria-controls={`${id}f`} onClick={() => setFull(!full)}>{full ? '원래 글 접기' : '원래 글 보기'}</button></div>
          <div id={`${id}f`} className="ai-box" hidden={!full}><p className="ai-text" lang={demo.is('translated') ? 'en' : undefined}>{demo.is('translated') ? 'We will watch the stars on the school field on Friday, January 8, from 6 to 8 p.m. It is cold at night, so please bring a warm coat, a flashlight and water. Please reply by December 28. If it rains, we will meet on January 15.' : '1월 8일 금요일 오후 6시부터 8시까지 학교 운동장에서 별을 봅니다. 밤에는 추우니 두꺼운 겉옷과 손전등, 물을 챙겨 주세요. 참가 여부를 12월 28일까지 알려 주세요. 비가 오면 1월 15일로 미룹니다.'}</p></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

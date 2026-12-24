import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { Count } from './Stock';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
/*
 * WSDS 1.17.0 농사·텃밭 8종.
 * 밭·날씨·값·약 이름은 모두 지어낸 예시다. 날씨나 시세를 부르지 않는다.
 * 심는 때와 약의 기준은 앱이 확인한 자료를 props 로 받는다.
 */
type P = { thumb?: boolean };

/* ── 심는 때 달력 ── */

export type Crop = { id: string; name: string; plant: [number, number]; pick: [number, number]; note: string };
/** 지역마다 다른 때를 받는다. 달은 1~12이고, 배추 말고는 예시 값이다. */
export type Region = { id: string; name: string; crops: Crop[] };
const REGIONS: Region[] = [
  { id: 'mid', name: '중부', crops: [
    { id: 'potato', name: '감자', plant: [3, 4], pick: [6, 6], note: '싹이 난 씨감자를 잘라 심어요' },
    { id: 'lettuce', name: '상추', plant: [4, 5], pick: [5, 6], note: '모종을 한 뼘씩 띄워 심어요' },
    { id: 'pepper', name: '고추', plant: [5, 5], pick: [7, 10], note: '늦서리가 끝난 뒤에 심어요' },
    { id: 'cabbage', name: '김장 배추', plant: [8, 9], pick: [11, 11], note: '8월 중순에서 9월 초에 모종을 심어요' }] },
  { id: 'south', name: '남부', crops: [
    { id: 'potato', name: '감자', plant: [2, 3], pick: [5, 6], note: '싹이 난 씨감자를 잘라 심어요' },
    { id: 'lettuce', name: '상추', plant: [3, 5], pick: [4, 6], note: '모종을 한 뼘씩 띄워 심어요' },
    { id: 'pepper', name: '고추', plant: [4, 5], pick: [6, 10], note: '늦서리가 끝난 뒤에 심어요' },
    { id: 'cabbage', name: '김장 배추', plant: [8, 9], pick: [11, 12], note: '중부보다 조금 늦게 심어도 돼요' }] },
];
const inside = (m: number, [a, b]: [number, number]) => m >= a && m <= b;
const months = ([a, b]: [number, number]) => (a === b ? `${a}월` : `${a}~${b}월`);

/** 고른 달에 심을 것을 먼저 보이고, 막대마다 달을 글로도 쓴다. */
export function PlantingCalendar({ thumb = false, regions = REGIONS, month = 4 }: P & { regions?: Region[]; /** 처음에 고른 달 */ month?: number } = {}) {
  const demo = useDemoState();
  const [where, setWhere] = useState(regions[0].id);
  const [at, setAt] = useState(month);
  const [bell, setBell] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const region = regions.find((r) => r.id === where)!;
  const now = region.crops.filter((c) => inside(at, c.plant));
  const next = [...region.crops].sort((a, b) => ((a.plant[0] - at + 12) % 12) - ((b.plant[0] - at + 12) % 12)).find((c) => !inside(at, c.plant));
  const list = [...now, ...region.crops.filter((c) => !now.includes(c))];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="심는 때" title="심는 때" />, error: <LoadError what="심는 때를" heading="심는 때" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={now.length ? `${at}월에는 ${now.map((c) => c.name).join(', ')}` : `${at}월에는 심을 것이 없어요`} sub={now.length ? '지금 심을 수 있어요' : next && `다음은 ${next.plant[0]}월에 심는 ${josa(next.name, '이에요/예요')}`} />
        {!thumb && <div className="cr-row">
          <div className="ai-ways" role="group" aria-label="지역">{regions.map((r) => <button key={r.id} className="ai-chip" aria-pressed={r.id === where} onClick={() => setWhere(r.id)}>{r.name}</button>)}</div>
          <span className="fi-inline"><label htmlFor={`${id}m`}>달</label><select id={`${id}m`} className="ws-select" value={at} onChange={(e) => setAt(Number(e.target.value))}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}월</option>)}</select></span>
        </div>}
        <ul className="fi-crops">{list.slice(0, thumb ? 3 : undefined).map((c) => { const on = bell.includes(c.id); return <li key={c.id}>
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{c.name}</h4><p>심기 {months(c.plant)} · 거두기 {months(c.pick)}</p>{!thumb && <small>{c.note}</small>}</div>{inside(at, c.plant) ? <Mark state="ok" icon="check">지금 심어요</Mark> : !thumb && <button className="wc-btn is-text" aria-pressed={on} aria-label={`${c.name} 심을 때 알림`} onClick={() => { setBell(on ? bell.filter((x) => x !== c.id) : [...bell, c.id]); setSay(on ? '알림을 껐어요.' : `${c.plant[0]}월이 되면 알려 드려요. (예시)`); }}>{on ? '알림 받는 중' : '알림 받기'}</button>}</div>
          <div className="fi-year" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} data-now={i + 1 === at || undefined} data-do={inside(i + 1, c.plant) ? 'plant' : inside(i + 1, c.pick) ? 'pick' : undefined}>{i + 1}</i>)}</div>
        </li>; })}</ul>
        <ul className="ci-key" aria-hidden="true"><li><i className="fi-dot" data-do="plant" />심기</li><li><i className="fi-dot" data-do="pick" />거두기</li></ul>
        {!thumb && <p className="wc-muted">해마다 날씨가 달라요. 심기 전에 일주일 예보에서 서리를 확인하세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 텃밭 자리 짜기 ── */

export type Plant = { id: string; name: string; family: string; tall?: boolean };
const PLANTS: Plant[] = [{ id: 'tomato', name: '토마토', family: '가지과', tall: true }, { id: 'pepper', name: '고추', family: '가지과' }, { id: 'lettuce', name: '상추', family: '국화과' }, { id: 'corn', name: '옥수수', family: '벼과', tall: true }, { id: 'bean', name: '콩', family: '콩과' }];
const BED = ['', '', '', '', 'lettuce', 'lettuce', '', 'bean', 'tomato', '', '', ''];
/** 작년에 심은 과. 같은 과를 이어 심으면 알린다. */
const LAST = ['', '', '', '가지과', '', '', '', '', '', '', '벼과', ''];

/** 칸을 고르고 작물을 고르는 두 걸음. 그늘과 이어짓기만 알리고 막지는 않는다. */
export function BedPlanner({ thumb = false, plants = PLANTS, bed = BED, last = LAST, cols = 4, onChange }: P & { plants?: Plant[]; /** 북쪽 줄부터 적은 칸 */ bed?: string[]; last?: string[]; cols?: number; onChange?: (bed: string[]) => void } = {}) {
  const demo = useDemoState();
  const [cells, setCells] = useState(bed);
  const [at, setAt] = useState<number | null>(thumb ? 8 : null);
  const [undo, setUndo] = useState<string[] | null>(null);
  const [say, setSay] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const of = (i: number) => plants.find((p) => p.id === cells[i]);
  const place = (i: number) => `${Math.floor(i / cols) + 1}째 줄 ${(i % cols) + 1}째 칸`;
  const warns = cells.flatMap((c, i) => {
    const p = of(i); if (!p) return [];
    const north = of(i - cols);
    return [
      ...(p.tall && north && !north.tall ? [{ i, text: `${josa(p.name, '이/가')} 북쪽 ${josa(north.name, '을/를')} 가려요`, fix: '키가 큰 것을 북쪽 끝 줄로 옮기면 그늘이 줄어요.' }] : []),
      ...(last[i] === p.family ? [{ i, text: `작년에도 ${p.family}를 심은 자리예요`, fix: `${josa(p.name, '은/는')} 다른 칸에 심으면 병이 줄 수 있어요.` }] : []),
    ];
  });
  const put = (v: string) => { if (at === null) return; const n = cells.map((c, i) => (i === at ? v : c)); setUndo(cells); setCells(n); onChange?.(n); const p = plants.find((x) => x.id === v); setSay(p ? `${place(at)}에 ${josa(p.name, '을/를')} 심었어요.` : `${josa(place(at), '을/를')} 비웠어요.`); const b = at; setAt(null); setTimeout(() => box.current?.querySelectorAll('button')[b]?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="텃밭" shape="tiles" title="텃밭 자리" />, error: <LoadError what="텃밭을" heading="텃밭 자리" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="텃밭 자리" sub={thumb ? undefined : '칸을 고른 뒤 심을 것을 고르세요. 한 칸은 가로세로 30cm예요.'} />
        <div className="fi-bed">
          <span className="fi-side">북쪽</span>
          <div className="fi-grid" role="group" aria-label="텃밭 칸" ref={box} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>{cells.map((_, i) => { const p = of(i); const bad = warns.some((w) => w.i === i); return <button key={i} aria-pressed={at === i} data-none={!p || undefined} aria-label={`${place(i)}, ${p ? p.name : '빈 칸'}${bad ? ', 볼 것 있음' : ''}`} onClick={() => { setAt(at === i ? null : i); setSay(''); }}>{bad && <Icon name="warning" size={18} />}<span>{p?.name ?? '비었음'}</span>{p?.tall && <small>키 큼</small>}</button>; })}</div>
          <span className="fi-side">남쪽</span>
        </div>
        {at !== null && !thumb && <fieldset className="fa-set"><legend>{place(at)}에 무엇을 심을까요?</legend><div className="ai-ways">{plants.map((p) => <button key={p.id} className="ai-chip" aria-pressed={cells[at] === p.id} onClick={() => put(p.id)}>{p.name}</button>)}{cells[at] && <button className="ai-chip" onClick={() => put('')}>비우기</button>}</div></fieldset>}
        {warns.length > 0 && <ul className="fi-warns" aria-label="볼 것">{warns.slice(0, thumb ? 1 : undefined).map((w) => <li key={`${w.i}${w.text}`}><Icon name="warning" size={20} /><div className="ai-grow"><b>{w.text}</b><small>{w.fix}</small></div></li>)}</ul>}
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setCells(undo); onChange?.(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 물 주기 ── */

export type Plot = { id: string; name: string; every: number; ago: number; inside?: boolean };
const PLOTS: Plot[] = [{ id: 'pot', name: '베란다 상추 화분', every: 2, ago: 3, inside: true }, { id: 'tomato', name: '토마토 줄', every: 3, ago: 3 }, { id: 'pepper', name: '고추 줄', every: 4, ago: 1 }];

/** 날짜가 됐다고 바로 주게 하지 않고 흙을 먼저 만져 보게 한다. 비가 오면 바깥 것만 미룬다. */
export function WateringSchedule({ thumb = false, plots = PLOTS, onWater }: P & { plots?: Plot[]; onWater?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(plots);
  const [undo, setUndo] = useState<Plot[] | null>(null);
  const [wait, setWait] = useState(false);
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const rain = demo.is('rain');
  useWhenOnline(demo, () => { if (wait) { setWait(false); setSay('이어졌어요. 적어 둔 것을 함께 가꾸는 사람에게도 보냈어요. (예시)'); } });
  const due = (p: Plot) => p.ago >= p.every && !(rain && !p.inside);
  const todo = list.filter(due);
  const mark = (p: Plot, wet: boolean) => {
    setUndo(list);
    setList(list.map((x) => (x.id === p.id ? { ...x, ago: wet ? x.every - 1 : 0 } : x)));
    if (off) setWait(true);
    setSay(`${wet ? `${josa(p.name, '은/는')} 내일 다시 볼게요.` : `${p.name}에 물을 줬다고 적었어요.`}${off ? ' 이 기기에만 있어요.' : ''}`);
    if (!wet) onWater?.(p.id);
  };
  const when = (p: Plot) => (p.ago === 0 ? '오늘 줬어요' : p.ago === 1 ? '어제 줬어요' : `${p.ago}일 전에 줬어요`);
  return (
    <States demo={demo} thumb={thumb} more={{ rain: '비 오는 날' }} show={{ loading: <Loading what="물 줄 곳" title="물 주기" />, empty: <Message icon="potted_plant" heading="물 주기" title="아직 적은 곳이 없어요" text="화분이나 밭 줄을 하나 적으면 물 줄 날을 알려 드려요." action="곳 적기" onAction={demo.back} />, offline: null, error: <LoadError what="물 줄 곳을" heading="물 주기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={todo.length ? `오늘 물 볼 곳 ${todo.length}곳` : '오늘은 물 줄 곳이 없어요'} sub={todo.length ? '흙을 한 마디 찔러 보고, 말랐으면 주세요' : undefined} />
        {rain && <Notice kind="info" title="오늘 비가 12mm 와요" text="바깥에 있는 것은 내일 다시 볼게요. 처마 아래와 집 안의 화분은 그대로 보세요." />}
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 이 기기에 있어요. 비 소식은 오전 9시 것이에요." />}
        <ul className="ai-list">{[...list].sort((a, b) => Number(due(b)) - Number(due(a))).map((p) => <li key={p.id} className="fi-wrap"><Icon name={p.inside ? 'potted_plant' : 'yard'} size={24} /><span className="ai-grow"><b>{p.name}</b><small>{when(p)} · {p.every}일마다{rain && !p.inside && p.ago >= p.every ? ' · 비가 와서 미뤘어요' : ''}</small></span>
          {due(p) ? !thumb ? <span className="wc-row"><button className="wc-btn is-filled" aria-label={`${p.name} 물 줬어요`} onClick={() => mark(p, false)}>물 줬어요</button><button className="wc-btn is-text" aria-label={`${p.name} 아직 축축해요`} onClick={() => mark(p, true)}>아직 축축해요</button></span> : <Mark state="warn" icon="water_drop">오늘</Mark> : <Mark icon="schedule">{p.every - p.ago <= 0 ? '내일' : p.every - p.ago === 1 ? '내일' : `${p.every - p.ago}일 뒤`}</Mark>}</li>)}</ul>
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(undo); setUndo(null); setWait(false); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 아픈 잎 살피기 ── */

const SIGNS = [{ id: 'yellow', name: '잎이 노래요' }, { id: 'spot', name: '갈색 점이 있어요' }, { id: 'hole', name: '구멍이 났어요' }, { id: 'white', name: '흰 가루가 있어요' }, { id: 'droop', name: '축 처졌어요' }];
const CAUSES = [
  { id: 'wet', name: '물이 너무 많음', signs: ['yellow', 'droop'], check: '흙을 한 마디 찔러 보세요. 축축하고 냄새가 나나요?', first: '흙이 마를 때까지 물을 주지 마세요.' },
  { id: 'dry', name: '물이 모자람', signs: ['droop'], check: '저녁에도 처져 있나요? 흙이 바싹 말랐나요?', first: '아침에 뿌리 쪽에 천천히 물을 주세요.' },
  { id: 'food', name: '거름이 모자람', signs: ['yellow'], check: '아래쪽 오래된 잎부터 노래졌나요?', first: '거름 봉지에 적힌 양만 주고 일주일 지켜보세요.' },
  { id: 'mold', name: '흰가루병', signs: ['white'], check: '손으로 문지르면 가루가 묻나요?', first: '심한 잎을 따서 밭 밖에 버리고, 잎 사이로 바람이 통하게 하세요.' },
  { id: 'leaf', name: '잎에 생기는 병', signs: ['spot', 'yellow'], check: '점 둘레가 노랗거나 날마다 커지나요?', first: '점이 있는 잎을 따서 밭 밖에 버리고, 잎에 물이 튀지 않게 주세요.' },
  { id: 'bug', name: '벌레', signs: ['hole'], check: '잎 뒤와 흙 위를 보세요. 벌레나 검은 똥이 있나요?', first: '보이는 벌레를 잡고 저녁에 다시 보세요.' },
];

/** 이름을 단정하지 않고 확인할 것을 함께 준다. 약을 권하지 않고 물어볼 곳을 알린다. */
export function PlantDiagnosis({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState<string[]>(thumb ? ['yellow'] : []);
  const [open, setOpen] = useState('');
  const [say, setSay] = useState('');
  const found = CAUSES.map((c) => ({ ...c, hit: c.signs.filter((s) => on.includes(s)).length })).filter((c) => c.hit).sort((a, b) => b.hit / b.signs.length - a.hit / a.signs.length || b.hit - a.hit);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="증상" title="잎이 아픈가요?" />, offline: null, error: <LoadError what="증상을" heading="잎이 아픈가요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="잎이 아픈가요?" sub="보이는 것을 모두 고르세요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="살피는 법은 이 기기에 있어요. 사진 보내기는 이어지면 할 수 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="보이는 것">{SIGNS.map((s) => <button key={s.id} className="ai-chip" aria-pressed={on.includes(s.id)} onClick={() => { setOn(on.includes(s.id) ? on.filter((x) => x !== s.id) : [...on, s.id]); setOpen(''); }}>{on.includes(s.id) && <Icon name="check" size={18} />}{s.name}</button>)}</div>}
        <span className="wc-visually-hidden" role="status">{on.length ? `${found.length}가지일 수 있어요` : ''}</span>
        {!on.length ? <p className="wc-muted">잎 뒤쪽과 줄기, 흙도 함께 보세요.</p> : <>
          <p><b>{found.length > 1 ? `${found.length}가지 가운데 하나일 수 있어요` : '이것일 수 있어요'}</b><small>눈으로 본 것만으로는 확실하지 않아요. 하나씩 확인하세요.</small></p>
          <ul className="tw-cards">{found.slice(0, thumb ? 2 : 3).map((c) => <li key={c.id}><div className="ai-answer"><h4 className="cr-name">{c.name}</h4><p><b>확인할 것 </b>{c.check}</p>{open === c.id ? <div className="ai-box" role="group" aria-label={`${c.name}, 먼저 할 일`}><p><b>먼저 할 일</b></p><p>{c.first}</p></div> : !thumb && <button className="wc-btn is-outline tw-start" aria-label={`${c.name}, 맞아요`} onClick={() => { setOpen(c.id); setSay(`${c.name}이면 먼저 이렇게 하세요. ${c.first}`); }}>맞아요</button>}</div></li>)}</ul>
          {!thumb && <div className="ai-box"><p><b>모르겠거나 옆 포기로 번지나요?</b><small>약을 사기 전에 물어보세요. 아픈 잎과 멀쩡한 잎을 함께 찍어 가면 좋아요.</small></p><button className="wc-btn is-outline" onClick={() => setSay('은하군 농업기술센터에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />농업기술센터에 묻기</button></div>}
        </>}
        <Say thumb={thumb}>{say && !say.includes('먼저 이렇게') ? say : ''}</Say>
      </div>
    </States>
  );
}

/* ── 약 뿌린 기록 ── */

export type Spray = { id: string; name: string; crops: string[]; wait: number; max: number; used: number };
const SPRAYS: Spray[] = [{ id: 'a', name: '푸른잎 물약', crops: ['상추', '배추'], wait: 7, max: 3, used: 1 }, { id: 'b', name: '든든 가루약', crops: ['고추'], wait: 3, max: 4, used: 0 }, { id: 'c', name: '새싹 물약', crops: ['상추'], wait: 14, max: 2, used: 2 }];
const dayName = (n: number) => { const d = new Date(2026, 11, 24 + n); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };

/** 거둘 수 있는 날을 가장 크게 쓴다. 작물에 쓰는 약이 아니거나 횟수를 다 썼으면 적지 못한다. */
export function SprayLog({ thumb = false, sprays = SPRAYS, crop = '상추', onLog }: P & { sprays?: Spray[]; crop?: string; onLog?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [log, setLog] = useState<{ id: string; ago: number }[]>([{ id: 'a', ago: 2 }]);
  const [pick, setPick] = useState('');
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLLegendElement>(null);
  const id = useId();
  const of = (k: string) => sprays.find((s) => s.id === k)!;
  const left = Math.max(0, ...log.map((l) => of(l.id).wait - l.ago));
  const times = (s: Spray) => s.used + log.filter((l) => l.id === s.id && l.ago === 0).length;
  const why = (s: Spray) => (!s.crops.includes(crop) ? `${crop}에 쓰는 약이 아니에요` : times(s) >= s.max ? `올해 ${s.max}번을 다 썼어요` : '');
  const save = () => { setLog([...log, { id: pick, ago: 0 }]); onLog?.(pick); setOpen(false); setSay(`${josa(of(pick).name, '을/를')} 오늘 뿌렸다고 적었어요.`); setPick(''); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="약 뿌린 기록" title={`${crop} 약 기록`} />, offline: null, error: <LoadError what="약 뿌린 기록을" heading={`${crop} 약 기록`} retry={demo.back} /> }}>
      <div className="wc ai">
        <div className="ai-answer" data-kind={left ? 'wait' : undefined}>
          <p className="wc-muted">{crop} 밭</p>
          <h3 className="ci-left" ref={title} tabIndex={-1}>{left ? `${dayName(left)}부터 거두세요` : '지금 거둘 수 있어요'}</h3>
          <p>{left ? `아직 ${left}일 남았어요. 그 전에 거둔 것은 먹거나 팔지 마세요.` : '마지막으로 뿌린 약의 기다리는 날이 지났어요.'}</p>
        </div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="기록은 이 기기에 적어요. 바뀐 약 기준은 이어진 뒤에 확인하세요." />}
        <div><h4>뿌린 약</h4><ul className="ai-list">{log.map((l, i) => { const s = of(l.id); return <li key={i}><span className="ai-grow"><b>{s.name}</b><small>{l.ago ? dayName(-l.ago) : '오늘'} · 거두기 {s.wait}일 전까지 · 올해 {times(s)}번째 (최대 {s.max}번)</small></span>{l.ago === 0 && !thumb && <button className="wc-btn is-text" aria-label={`${s.name} 오늘 기록 지우기`} onClick={() => { setLog(log.filter((_, j) => j !== i)); setSay('오늘 적은 것을 지웠어요.'); setTimeout(() => title.current?.focus()); }}>지우기</button>}</li>; })}</ul></div>
        {!thumb && (open ? <fieldset className="sv-picks"><legend ref={form} tabIndex={-1}>오늘 무엇을 뿌렸나요?</legend>{sprays.map((s) => <Pick key={s.id} name={`${id}s`} on={pick === s.id} off={!!why(s)} onPick={() => setPick(s.id)} title={s.name} note={why(s) || `거두기 ${s.wait}일 전까지, 올해 ${s.max - times(s)}번 더 쓸 수 있어요`} />)}<div className="wc-row"><button className="wc-btn is-filled" disabled={!pick} onClick={save}>적기</button><button className="wc-btn is-outline" onClick={() => { setOpen(false); setPick(''); }}>그만두기</button></div></fieldset>
          : <button className="wc-btn is-filled tw-start" onClick={() => { setOpen(true); setSay(''); setTimeout(() => form.current?.focus()); }}>오늘 뿌린 약 적기</button>)}
        {!thumb && <p className="wc-muted">날과 횟수는 약 봉지에 적힌 대로예요. 봉지와 다르면 봉지를 따르세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 거둔 기록 ── */

type Got = { id: number; crop: string; g: number; to: string; day: string };
const GOT: Got[] = [{ id: 1, crop: '상추', g: 800, to: '우리 집', day: '12월 22일' }, { id: 2, crop: '고추', g: 1500, to: '나눔', day: '12월 20일' }, { id: 3, crop: '상추', g: 600, to: '팔았어요', day: '12월 18일' }];
const kg = (g: number) => (g < 1000 ? `${g}g` : `${(g / 1000).toFixed(1).replace(/\.0$/, '')}kg`);
const TO = ['우리 집', '나눔', '팔았어요'];

/** 무게와 어디로 갔는지만 묻는다. 작물마다 더한 값을 막대와 글로 함께 본다. */
export function HarvestLog({ thumb = false, onAdd }: P & { onAdd?: (v: { crop: string; g: number; to: string }) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(GOT);
  const [crop, setCrop] = useState('상추');
  const [g, setG] = useState(300);
  const [to, setTo] = useState(TO[0]);
  const [gone, setGone] = useState<Got[] | null>(null);
  const [say, setSay] = useState('');
  const key = useRef(10);
  const id = useId();
  const sums = [...new Set(list.map((x) => x.crop))].map((c) => ({ c, g: list.filter((x) => x.crop === c).reduce((s, x) => s + x.g, 0) })).sort((a, b) => b.g - a.g);
  const top = Math.max(1, ...sums.map((s) => s.g));
  const add = () => { setList([{ id: key.current++, crop, g, to, day: '오늘' }, ...list]); setGone(null); onAdd?.({ crop, g, to }); setSay(`${crop} ${josa(kg(g), '을/를')} 적었어요.${demo.is('offline') ? ' 이 기기에만 있어요.' : ''}`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="거둔 기록" title="올해 거둔 것" />, empty: <Message icon="agriculture" heading="올해 거둔 것" title="아직 거둔 것이 없어요" text="처음 거둔 날을 적으면 내년에 언제 심을지 정하기 쉬워요." action="적어 보기" onAction={demo.back} />, offline: null, error: <LoadError what="거둔 기록을" heading="올해 거둔 것" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="올해 거둔 것" sub={`모두 ${kg(list.reduce((s, x) => s + x.g, 0))}`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적는 것은 이 기기에 남아요. 이어지면 보내요." />}
        <ul className="fi-bars">{sums.map((s) => <li key={s.c}><span>{s.c}</span><i aria-hidden="true"><b style={{ width: `${(s.g / top) * 100}%` }} /></i><b>{kg(s.g)}</b></li>)}</ul>
        {!thumb && <div className="ai-answer">
          <h4 className="cr-name">오늘 거둔 것 적기</h4>
          <div className="ai-ways" role="group" aria-label="작물">{['상추', '고추', '감자'].map((c) => <button key={c} className="ai-chip" aria-pressed={crop === c} onClick={() => setCrop(c)}>{c}</button>)}</div>
          <div className="tw-line"><span className="ai-grow"><b>무게</b><small>그램</small></span><Count label="무게" unit="그램" value={g} min={1} max={99999} onSet={setG} /></div>
          <div className="ai-field"><label htmlFor={`${id}t`}>어디로 갔나요?</label><select id={`${id}t`} className="ws-select tw-start" value={to} onChange={(e) => setTo(e.target.value)}>{TO.map((t) => <option key={t}>{t}</option>)}</select></div>
          <button className="wc-btn is-filled tw-start" onClick={add}>적기</button>
        </div>}
        <ul className="ai-list">{list.slice(0, thumb ? 2 : undefined).map((x) => <li key={x.id}><span className="ai-grow"><b>{x.crop} {kg(x.g)}</b><small>{x.day} · {x.to}</small></span>{!thumb && <button className="wc-icon-btn" aria-label={`${x.day} ${x.crop} ${kg(x.g)} 지우기`} onClick={() => { setGone(list); setList(list.filter((y) => y.id !== x.id)); setSay(`${x.crop} ${josa(kg(x.g), '을/를')} 지웠어요.`); }}><Icon name="delete" size={20} /></button>}</li>)}</ul>
        {gone && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(gone); setGone(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 밭 날씨 ── */

export type FieldHour = { at: string; temp: number; wind: number; rain: number };
const HOURS: FieldHour[] = [{ at: '오후 3시', temp: 8, wind: 5, rain: 0 }, { at: '오후 6시', temp: 4, wind: 2, rain: 0 }, { at: '오후 9시', temp: 1, wind: 1, rain: 0 }, { at: '새벽 3시', temp: -2, wind: 1, rain: 0 }, { at: '오전 6시', temp: -3, wind: 1, rain: 0 }, { at: '오전 9시', temp: 2, wind: 2, rain: 0 }];
const COVER = ['해 지기 전에 덮개를 씌우기', '화분을 집 안이나 벽 쪽으로 옮기기', '아침에 해가 들면 덮개를 걷기'];

/** 온도보다 할 일을 먼저 쓴다. 언제까지 해야 하는지와 예보가 언제 것인지 붙인다. */
export function FieldWeather({ thumb = false, hours = HOURS, frost = 2 }: P & { hours?: FieldHour[]; /** 이 온도(℃)보다 낮으면 서리를 알린다 */ frost?: number } = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const warm = demo.is('calm');
  const rows = warm ? hours.map((h) => ({ ...h, temp: h.temp + 9 })) : hours;
  const low = rows.reduce((a, b) => (b.temp < a.temp ? b : a));
  const cold = low.temp <= frost;
  const start = rows.find((h) => h.temp <= frost);
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '서리 없음' }} show={{ loading: <Loading what="밭 날씨" title="밭 날씨" />, offline: null, error: <LoadError what="밭 날씨를" heading="밭 날씨" retry={demo.back} /> }}>
      <div className="wc ai">
        <div className={`ai-answer${cold ? ' fi-alert' : ''}`}>
          <div className="tw-top"><Icon name={cold ? 'ac_unit' : 'partly_cloudy_day'} size={28} /><div className="ai-grow"><h3>{cold ? '오늘 밤 서리가 내릴 수 있어요' : '오늘 밤은 서리 걱정이 없어요'}</h3><p>{cold ? `${start!.at}부터 추워지고 ${low.at}에 ${low.temp}℃까지 내려가요.` : `가장 추울 때 ${low.temp}℃예요.`}</p></div></div>
          {cold && !thumb && <ul className="tw-checks">{COVER.map((c) => <li key={c}><label><input type="checkbox" checked={done.includes(c)} onChange={() => { const on = done.includes(c); setDone(on ? done.filter((x) => x !== c) : [...done, c]); setSay(!on && done.length === COVER.length - 1 ? '서리 막을 준비를 다 했어요.' : ''); }} /><span className="ai-grow">{c}</span></label></li>)}</ul>}
        </div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시에 받은 예보예요. 그 뒤로 달라졌을 수 있어요." />}
        {!thumb && <div className="cr-scroll" tabIndex={0} role="region" aria-label="때마다 날씨"><table className="fa-table"><caption>때마다 날씨</caption><thead><tr><th scope="col">때</th><th scope="col">온도</th><th scope="col">바람</th><th scope="col">약 뿌리기</th></tr></thead><tbody>{rows.map((h) => <tr key={h.at}><th scope="row">{h.at}</th><td className="fi-num">{h.temp}℃{h.temp <= frost && <small>서리</small>}</td><td>초속 {h.wind}m</td><td>{h.temp <= 5 ? '추워서 안 돼요' : h.wind >= 3 ? '바람이 세요' : h.rain ? '비가 와요' : '할 수 있어요'}</td></tr>)}</tbody></table></div>}
        <p className="wc-muted">{demo.is('offline') ? '오전 9시 예보' : '오후 2시 예보'} · 낮은 땅과 골짜기는 예보보다 2~3℃ 더 추울 수 있어요.</p>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 도매시장 값 ── */

export type Price = { grade: string; now: number | null; before: number };
const PRICES: Record<string, { box: number; rows: Price[] }> = {
  상추: { box: 4, rows: [{ grade: '특', now: 22000, before: 18500 }, { grade: '상', now: 16000, before: 16000 }, { grade: '보통', now: 9500, before: 11000 }] },
  고추: { box: 10, rows: [{ grade: '특', now: 68000, before: 71000 }, { grade: '상', now: 54000, before: 52000 }, { grade: '보통', now: null, before: 38000 }] },
};

/** 값이 오르내린 것을 색만으로 쓰지 않는다. 상자와 1kg을 바꿔 보고, 언제 어느 시장 값인지 늘 쓴다. */
export function MarketPrice({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [crop, setCrop] = useState('상추');
  const [per, setPer] = useState<'box' | 'kg'>('box');
  const { box, rows } = PRICES[crop];
  const shut = demo.is('closed');
  const show = (n: number) => won(per === 'kg' ? Math.round(n / box) : n);
  return (
    <States demo={demo} thumb={thumb} more={{ closed: '경매 전' }} show={{ loading: <Loading what="시장 값" shape="table" title="도매시장 값" />, offline: null, error: <LoadError what="시장 값을" heading="도매시장 값" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${crop} 도매시장 값`} sub={`은하 도매시장 · ${shut ? '12월 23일' : '12월 24일 오전 6시'} 경매`} />
        {shut && <Notice kind="info" title="오늘 경매가 아직 열리지 않았어요" text="아래는 어제 값이에요. 오전 6시가 지나면 바뀌어요." />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 7시에 받은 값이에요. 그 뒤에 바뀐 값은 안 보여요." />}
        {!thumb && <div className="cr-row"><div className="ai-ways" role="group" aria-label="작물">{Object.keys(PRICES).map((c) => <button key={c} className="ai-chip" aria-pressed={crop === c} onClick={() => setCrop(c)}>{c}</button>)}</div><div className="ai-ways" role="group" aria-label="단위"><button className="ai-chip" aria-pressed={per === 'box'} onClick={() => setPer('box')}>{box}kg 상자</button><button className="ai-chip" aria-pressed={per === 'kg'} onClick={() => setPer('kg')}>1kg</button></div></div>}
        <table className="fa-table fi-price"><caption className="wc-visually-hidden">{crop} 등급마다 값, {per === 'box' ? `${box}kg 상자` : '1kg'}</caption><thead><tr><th scope="col">등급</th><th scope="col">{shut ? '어제 값' : '오늘 값'}</th><th scope="col">{shut ? '그제보다' : '어제보다'}</th></tr></thead><tbody>{rows.map((r) => { const now = shut ? r.before : r.now; const d = shut || now === null ? 0 : now - r.before; return <tr key={r.grade}><th scope="row">{r.grade}</th><td>{now === null ? <span className="wc-muted">거래가 없었어요</span> : <b>{show(now)}</b>}</td><td>{shut || now === null ? '-' : d === 0 ? '같아요' : <span className="fi-delta"><Icon name={d > 0 ? 'arrow_upward' : 'arrow_downward'} size={16} />{show(Math.abs(d))} {d > 0 ? '올랐어요' : '내렸어요'}</span>}</td></tr>; })}</tbody></table>
        {!thumb && <p className="wc-muted">경매에서 가장 많이 팔린 값이에요. 파는 값에서 상자, 나르는 돈, 시장 수수료를 빼야 손에 남는 돈이에요.</p>}
      </div>
    </States>
  );
}

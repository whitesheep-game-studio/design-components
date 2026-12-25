import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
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
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';
import './daily.css';

/*
 * WSDS 1.23.0 요리·레시피 8종.
 * 레시피, 재료, 바꿔 쓸 것은 지어낸 예시다. 음식이 안전한지 정하지 않는다.
 * 큰술은 15ml, 작은술은 5ml로 셈한다. 나라마다 다를 수 있어 화면에 함께 쓴다.
 */
type P = { thumb?: boolean };
const TODAY = '2026-12-25';

const span = (m: number) => `${m >= 60 ? `${Math.floor(m / 60)}시간` : ''}${m % 60 ? `${m >= 60 ? ' ' : ''}${m % 60}분` : ''}` || '0분';

/* ── 레시피 고르기 ── */

export type Recipe = { id: string; name: string; hands: number; wait: number; why?: string; need: string[]; missing: string[]; cannot?: string };
const RECIPES: Recipe[] = [
  { id: 'stew', name: '두부 된장찌개', hands: 15, wait: 10, need: ['두부', '된장', '애호박', '감자', '대파'], missing: ['애호박'] },
  { id: 'rice', name: '달걀볶음밥', hands: 12, wait: 0, need: ['밥', '달걀', '대파', '간장'], missing: [], cannot: '달걀' },
  { id: 'beans', name: '콩조림', hands: 10, wait: 510, why: '콩 불리기 8시간', need: ['검은콩', '간장', '조청'], missing: ['검은콩', '조청'] },
];

/** 손 가는 때와 기다리는 때를 나눠 쓰고, 없는 재료는 이름으로 쓴다. 못 먹는 재료가 든 것도 빼지 않고 먼저 알린다. */
export function RecipeCard({ thumb = false, recipes = RECIPES }: P & { recipes?: Recipe[] } = {}) {
  const demo = useDemoState();
  const [only, setOnly] = useState(false);
  const [pick, setPick] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const list = [...recipes].filter((r) => !only || !r.missing.length).sort((a, b) => a.missing.length - b.missing.length);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="레시피" title="오늘 뭐 먹지" />, empty: <Message heading="오늘 뭐 먹지" icon="restaurant" title="맞는 레시피가 없어요" text="재료를 하나 빼고 찾아보세요." action="다시 보기" onAction={demo.back} />, offline: null, error: <LoadError what="레시피를" heading="오늘 뭐 먹지" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="오늘 뭐 먹지" sub="집에 있는 재료가 많은 것부터 보여요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="기기에 저장한 레시피만 보여요." />}
        {!thumb && <label className="tr-switch"><input type="checkbox" checked={only} onChange={(e) => { setOnly(e.target.checked); setSay(e.target.checked ? '있는 재료로 되는 것만 보여요.' : '모두 보여요.'); }} /><span>있는 재료로 되는 것만</span></label>}
        <ul className="tr-cards">{list.slice(0, thumb ? 2 : undefined).map((r) => { const on = pick === r.id, keep = saved.includes(r.id); return <li key={r.id} data-on={on || undefined} aria-labelledby={`${id}${r.id}`}>
          <div className="tw-top"><h4 className="ai-grow" id={`${id}${r.id}`}>{r.name}</h4>{!thumb && <button className="wc-icon-btn" aria-pressed={keep} aria-label={`${r.name} 저장`} onClick={() => setSaved(keep ? saved.filter((x) => x !== r.id) : [...saved, r.id])}><Icon name="bookmark" size={22} filled={keep} /></button>}</div>
          {r.cannot && <Mark state="bad" icon="warning">{`못 먹는 ${josa(r.cannot, '이/가')} 들어가요`}</Mark>}
          <p><b>{r.hands}분</b> 손이 가요{r.wait > 0 && <> · 기다리기 {span(r.wait)}{r.why ? `(${r.why})` : ''}</>}</p>
          <p className="wc-muted">{r.missing.length ? `재료 ${r.need.length}가지 가운데 ${josa(r.missing.join(', '), '이/가')} 없어요` : `재료 ${r.need.length}가지가 다 있어요`}</p>
          {!thumb && <button className="wc-btn is-outline tw-start" aria-pressed={on} onClick={() => { setPick(on ? '' : r.id); setSay(on ? '고르지 않았어요.' : `${josa(r.name, '을/를')} 골랐어요. 몇 사람이 먹는지 정해 보세요. (예시)`); }}>{on && <Icon name="check" size={18} />}{r.name} {on ? '골랐어요' : '고르기'}</button>}</li>; })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 재료 양 맞추기 ── */

export type Amount = { id: string; name: string; /** 기본 사람 수의 양. 없으면 "조금" */ n?: number; unit: string; /** 1단위가 몇 ml인지 */ ml?: number; note?: string };
const STEW: Amount[] = [
  { id: 'tofu', name: '두부', n: 1, unit: '모' }, { id: 'paste', name: '된장', n: 2, unit: '큰술', ml: 15 }, { id: 'water', name: '물', n: 500, unit: 'ml' },
  { id: 'garlic', name: '다진 마늘', n: 1, unit: '작은술', ml: 5 }, { id: 'salt', name: '소금', unit: '조금', note: '맛을 보며 넣어요' },
];
const PARTS: [number, string, string][] = [[0, '', ''], [0.25, '¼', '4분의 1'], [1 / 3, '⅓', '3분의 1'], [0.5, '½', '2분의 1'], [2 / 3, '⅔', '3분의 2'], [0.75, '¾', '4분의 3'], [1, '', '']];
/** 숟가락과 낱개로 잴 수 있는 가장 가까운 분수로 바꾼다. */
export function measure(v: number): { show: string; read: string } {
  const near = PARTS.reduce((a, b) => (Math.abs(b[0] - (v % 1)) < Math.abs(a[0] - (v % 1)) ? b : a));
  const whole = Math.floor(v) + (near[0] === 1 ? 1 : 0);
  if (!whole && !near[1]) return { show: '¼', read: '4분의 1' };
  return { show: `${whole || ''}${whole && near[1] ? ' ' : ''}${near[1]}`, read: [whole || '', near[2]].filter(Boolean).join('과 ') };
}

/** 사람 수를 바꾸면 양을 잴 수 있는 분수로 다시 쓴다. "조금"은 셈하지 않는다. */
export function IngredientScaler({ thumb = false, items = STEW, base = 2 }: P & { items?: Amount[]; base?: number } = {}) {
  const [people, setPeople] = useState(thumb ? 3 : base);
  const demo = useDemoState((s) => { setPeople(s === 'scaled' ? 3 : base); });
  const [ml, setMl] = useState(false);
  const [on, setOn] = useState<string[]>([]);
  const left = items.length - on.length;
  const amount = (a: Amount) => {
    if (a.n === undefined) return { show: a.unit, read: a.unit };
    const v = (a.n * people) / base;
    if (ml && a.ml) return { show: `${Math.round(v * a.ml)}ml`, read: `${Math.round(v * a.ml)}밀리리터` };
    if (a.unit === 'ml' || a.unit === 'g') { const r = Math.round(v / 10) * 10; return { show: `${r}${a.unit}`, read: `${r}${a.unit === 'ml' ? '밀리리터' : '그램'}` }; }
    const m = measure(v); return { show: `${m.show}${a.unit}`, read: `${m.read} ${a.unit}` };
  };
  const set = (n: number) => { setPeople(Math.min(20, Math.max(1, n))); setOn([]); };
  return (
    <States demo={demo} thumb={thumb} more={{ scaled: '양이 바뀜' }} show={{ offline: null }}>
      <div className="wc ai">
        <AiHead title={`두부 된장찌개 ${people}인분`} sub={people === base ? '레시피에 적힌 양이에요' : `${base}인분을 ${people}인분으로 다시 셈했어요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷 없이도 셈할 수 있어요" />}
        {!thumb && <div className="wc-row"><span className="op-count" role="group" aria-label="몇 사람이 먹나요?"><button aria-label="한 사람 줄이기" disabled={people <= 1} onClick={() => set(people - 1)}><Icon name="remove" size={20} /></button><b className="dy-people" aria-live="polite">{people}명</b><button aria-label="한 사람 늘리기" disabled={people >= 20} onClick={() => set(people + 1)}><Icon name="add" size={20} /></button></span>
          <button className="wc-btn is-outline" aria-pressed={ml} onClick={() => setMl(!ml)}>{ml ? '숟가락으로 보기' : 'ml로 보기'}</button></div>}
        <ul className="tw-checks dy-need" aria-label="재료">{items.map((a) => { const q = amount(a); return <li key={a.id}><label><input type="checkbox" aria-label={`${a.name} ${q.read}`} checked={on.includes(a.id)} onChange={() => setOn(on.includes(a.id) ? on.filter((x) => x !== a.id) : [...on, a.id])} /><span className="ai-grow">{a.name}{a.note && <small>{a.note}</small>}</span><b aria-hidden="true" data-new={(people !== base && a.n !== undefined) || undefined}>{q.show}</b></label></li>; })}</ul>
        {!thumb && <><p role="status">{left ? `${left}가지를 더 챙기세요` : '재료를 다 챙겼어요'}</p>
          {people !== base && <p className="ai-warn"><Icon name="info" size={20} /><span>간과 끓이는 때는 사람 수만큼 늘리지 마세요. 양념은 조금 덜 넣고 맛을 보세요.</span></p>}
          <p className="wc-muted">1큰술은 15ml, 1작은술은 5ml예요. 잴 수 있는 가장 가까운 양으로 맞췄어요.</p></>}
      </div>
    </States>
  );
}

/* ── 따라 요리하기 ── */

export type CookStep = { title: string; add?: string; look: string; min?: number };
const STEPS: CookStep[] = [
  { title: '감자와 애호박을 한 입 크기로 썰어요', add: '감자 1개, 애호박 ½개', look: '크기가 비슷하면 함께 익어요' },
  { title: '물에 된장을 풀고 감자를 넣어 끓여요', add: '물 500ml, 된장 2큰술', look: '젓가락이 감자에 쑥 들어가면 돼요', min: 8 },
  { title: '두부와 애호박을 넣어요', add: '두부 1모', look: '두부가 떠오르고 가운데까지 뜨거우면 돼요', min: 3 },
  { title: '불을 끄고 대파를 올려요', add: '대파 조금', look: '맛을 보고 싱거우면 소금을 조금 넣어요' },
];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** 한 화면에 한 걸음. 저절로 넘기지 않고, 다음으로 가도 타이머는 이어진다. */
export function CookingSteps({ thumb = false, steps = STEPS }: P & { steps?: CookStep[] } = {}) {
  const [at, setAt] = useState(thumb ? 1 : 0);
  const [end, setEnd] = useState<{ step: number; left: number } | null>(null);
  const demo = useDemoState((s) => { setAt(s === 'done' || s === 'running' ? 1 : s === 'last' ? steps.length - 1 : 0); setEnd(s === 'done' ? { step: 1, left: 0 } : s === 'running' ? { step: 1, left: 252 } : null); setOver(false); });
  const [over, setOver] = useState(false);
  const [awake, setAwake] = useState(true);
  const title = useRef<HTMLHeadingElement>(null);
  useTick(!!end && end.left > 0, 1000, () => setEnd((e) => e && { ...e, left: Math.max(0, e.left - 1) }));
  const go = (n: number) => { setAt(n); setTimeout(() => title.current?.focus()); };
  const s = steps[at];
  if (over && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>다 만들었어요</h3><p className="wc-muted">뜨거우니 조심해서 옮기세요. 남으면 두 시간 안에 냉장고에 넣으세요.</p></div><button className="wc-btn is-outline tw-start" onClick={() => { setOver(false); setEnd(null); go(0); }}>처음부터 보기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ running: '타이머 재는 중', done: '타이머 끝', last: '마지막 걸음' }} show={{ offline: null }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 없어도 끝까지 볼 수 있어요" />}
        {end && <p className="dy-bar" data-done={!end.left || undefined} role={end.left ? undefined : 'alert'}><Icon name="timer" size={22} /><span className="ai-grow">{end.left ? <><span className="wc-visually-hidden">타이머 </span><b role="timer">{mmss(end.left)}</b> 남음</> : <b>{end.step + 1}번째 걸음의 시간이 됐어요</b>}{end.step !== at && ` · ${end.step + 1}번째 걸음`}</span><button className="wc-btn is-text" onClick={() => { setEnd(null); title.current?.focus(); }}>{end.left ? '그만 재기' : '끄기'}</button></p>}
        <div className="tr-do"><p className="wc-muted">{steps.length}걸음 가운데 {at + 1}번째</p><h3 ref={title} tabIndex={-1}>{s.title}</h3>{s.add && <p><b>{s.add}</b></p>}<p><Icon name="visibility" size={18} /> {s.look}</p></div>
        {!thumb && <>{s.min && end?.step !== at && <button className="wc-btn is-outline tr-tall" onClick={() => setEnd({ step: at, left: s.min! * 60 })}><Icon name="timer" size={20} />{s.min}분 재기</button>}
          <div className="tr-two dy-go"><button className="wc-btn is-outline" disabled={!at} onClick={() => go(at - 1)}>앞 걸음</button><button className="wc-btn is-filled" onClick={() => { if (at + 1 < steps.length) go(at + 1); else { setOver(true); setTimeout(() => title.current?.focus()); } }}>{at + 1 < steps.length ? '다음 걸음' : '다 만들었어요'}</button></div>
          <label className="tr-switch"><input type="checkbox" checked={awake} onChange={(e) => setAwake(e.target.checked)} /><span>화면 켜 두기<small>{awake ? '요리하는 동안 꺼지지 않아요' : '기기 설정대로 꺼져요'}</small></span></label></>}
      </div>
    </States>
  );
}

/* ── 요리 타이머 여럿 ── */

type Pot = { id: string; name: string; all: number; left: number; stop?: boolean };
const POTS: Pot[] = [{ id: 'egg', name: '달걀 삶기', all: 480, left: 95 }, { id: 'pot', name: '감자 찌기', all: 1200, left: 610 }, { id: 'oven', name: '오븐 빵', all: 1500, left: 1260, stop: true }];

/** 이름을 붙이고 먼저 끝날 것을 위에 둔다. 끝난 것은 끌 때까지 남는다. */
export function KitchenTimers({ thumb = false }: P = {}) {
  const [pots, setPots] = useState(POTS);
  const demo = useDemoState((s) => { setPots(s === 'done' ? POTS.map((p) => (p.id === 'egg' ? { ...p, left: 0 } : p)) : s === 'empty' ? [] : POTS); });
  const [name, setName] = useState('');
  const [min, setMin] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const told = useRef<string[]>([]);
  const id = useId();
  useTick(!thumb && pots.some((p) => p.left > 0 && !p.stop), 1000, () => setPots((ps) => ps.map((p) => (p.stop || !p.left ? p : { ...p, left: p.left - 1 }))));
  useEffect(() => { pots.forEach((p) => { const k = p.left === 0 ? `${p.id}0` : p.left === 60 ? `${p.id}1` : ''; if (k && !told.current.includes(k)) { told.current.push(k); if (p.left) setSay(`${josa(p.name, '이/가')} 1분 남았어요.`); } }); }, [pots]);
  const list = [...pots].sort((a, b) => Number(!!a.stop) - Number(!!b.stop) || a.left - b.left);
  const full = pots.length >= 6;
  const drop = (p: Pot) => { setPots(pots.filter((x) => x.id !== p.id)); told.current = told.current.filter((k) => !k.startsWith(p.id)); setSay(`${josa(p.name, '을/를')} 껐어요.`); head.current?.focus(); };
  const add = () => { const m = Number(min); if (!name.trim()) { setSay('무엇을 재는지 써 주세요.'); box.current?.focus(); return; } if (!(m >= 1 && m <= 600)) { setSay('1분에서 600분까지 잴 수 있어요.'); document.getElementById(`${id}m`)?.focus(); return; } setPots([...pots, { id: `t${Date.now()}`, name: name.trim(), all: m * 60, left: m * 60 }]); setSay(`${name.trim()} ${m}분을 재기 시작했어요.`); setName(''); setMin(''); box.current?.focus(); };
  const over = pots.filter((p) => !p.left).length;
  return (
    <States demo={demo} thumb={thumb} more={{ done: '하나가 끝남', mute: '소리 꺼짐' }} show={{ empty: null }}>
      <div className="wc ai">
        <div><h3 ref={head} tabIndex={-1}>{over ? `다 된 것 ${over}개` : pots.length ? `재고 있는 것 ${pots.filter((p) => !p.stop).length}개` : '재고 있는 것이 없어요'}</h3><p className="wc-muted">{pots.length ? '먼저 끝날 것이 위에 있어요' : '이름과 분을 써서 시작하세요'}</p></div>
        {demo.is('mute') && <Notice kind="info" title="기기 소리가 꺼져 있어요" text="다 되면 화면과 떨림으로만 알려요." />}
        <ul className="dy-pots">{list.slice(0, thumb ? 2 : undefined).map((p) => <li key={p.id} data-done={!p.left || undefined}><div className="dy-pot"><span className="ai-grow"><b>{p.name}</b><small>{!p.left ? '다 됐어요' : p.stop ? '멈춤' : p.left <= 120 ? '곧 끝나요' : `${Math.round(p.all / 60)}분 가운데`}</small></span><strong role="timer" aria-label={`${p.name} ${p.left ? `${Math.floor(p.left / 60)}분 ${p.left % 60}초 남음` : '끝'}`}>{p.left ? mmss(p.left) : '끝'}</strong></div>
          <span className="st-bar" aria-hidden="true"><i style={{ flexGrow: p.all - p.left }} /><i data-rest="" style={{ flexGrow: p.left }} /></span>
          {!thumb && <div className="wc-row"><button className="wc-btn is-outline" aria-label={`${p.name} 1분 더`} onClick={() => setPots(pots.map((x) => (x.id === p.id ? { ...x, left: x.left + 60, all: x.all + 60, stop: false } : x)))}>1분 더</button>{p.left ? <button className="wc-btn is-outline" aria-label={`${p.name} ${p.stop ? '이어 재기' : '멈추기'}`} onClick={() => setPots(pots.map((x) => (x.id === p.id ? { ...x, stop: !x.stop } : x)))}>{p.stop ? '이어 재기' : '멈추기'}</button> : null}<button className={`wc-btn ${p.left ? 'is-text' : 'is-filled'}`} aria-label={`${p.name} 끄기`} onClick={() => drop(p)}>끄기</button></div>}</li>)}</ul>
        {!thumb && (full ? <p className="wc-muted">한 번에 6개까지 잴 수 있어요. 하나를 끄면 더할 수 있어요.</p> : <form className="wc-row tr-add" onSubmit={(e) => { e.preventDefault(); add(); }}><div className="ai-field ai-grow"><label htmlFor={`${id}n`}>무엇을 재나요?</label><input ref={box} id={`${id}n`} className="wc-input" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} /></div><div className="ai-field"><label htmlFor={`${id}m`}>몇 분</label><input id={`${id}m`} className="wc-input tr-count" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, '').slice(0, 3))} /></div><button className="wc-btn is-outline">재기</button></form>)}
        <Say thumb={thumb}>{over ? `${josa(pots.find((p) => !p.left)!.name, '이/가')} 다 됐어요. ${say}` : say}</Say>
      </div>
    </States>
  );
}

/* ── 냉장고 속 재료 ── */

export type Food = { id: string; name: string; much: string; where: '냉장' | '냉동' | '실온'; /** 며칠 남았나. 모르면 비운다 */ left?: number; what?: '소비기한' | '산 날' | '연 날'; day?: string };
const FOODS: Food[] = [
  { id: 'tofu', name: '두부', much: '1모', where: '냉장', left: 1, what: '소비기한', day: '12월 26일' }, { id: 'milk', name: '우유', much: '반 통', where: '냉장', left: -1, what: '소비기한', day: '12월 24일' },
  { id: 'egg', name: '달걀', much: '6개', where: '냉장', left: 12, what: '소비기한', day: '1월 6일' }, { id: 'dump', name: '만두', much: '한 봉지', where: '냉동', left: 90, what: '소비기한', day: '3월 25일' },
  { id: 'potato', name: '감자', much: '4개', where: '실온' },
];
const when = (f: Food) => (f.left === undefined ? '날짜를 안 적었어요' : `${f.what} ${f.day} · ${f.left < 0 ? `${-f.left}일 지났어요` : f.left === 0 ? '오늘까지' : `${f.left}일 남았어요`}`);

/** 먼저 먹을 것을 위에 둔다. 날이 지났다고 버리라고도, 먹어도 된다고도 하지 않는다. */
export function PantryList({ thumb = false, foods = FOODS }: P & { foods?: Food[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(foods);
  const [undo, setUndo] = useState<{ list: Food[]; text: string } | null>(null);
  const [name, setName] = useState('');
  const [day, setDay] = useState('');
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const soon = list.filter((f) => f.left !== undefined && f.left <= 3).sort((a, b) => a.left! - b.left!);
  const gone = (f: Food, how: string) => { setUndo({ list, text: `${josa(f.name, '을/를')} ${how}.` }); setList(list.filter((x) => x.id !== f.id)); setSay(''); head.current?.focus(); };
  const add = () => { if (!name.trim()) { setBad(true); box.current?.focus(); return; } const d = day ? new Date(`${day}T00:00`) : null; const now = new Date(`${TODAY}T00:00`); setList([...list, { id: `f${Date.now()}`, name: name.trim(), much: '1개', where: '냉장', ...(d ? { left: Math.round((+d - +now) / 86400000), what: '소비기한' as const, day: `${d.getMonth() + 1}월 ${d.getDate()}일` } : {}) }]); setUndo(null); setSay(`${josa(name.trim(), '을/를')} 냉장에 넣었어요.`); setName(''); setDay(''); setBad(false); box.current?.focus(); };
  const row = (f: Food) => <li key={f.id}><span className="ai-grow"><b>{f.name} {f.much}</b><small className={f.left !== undefined && f.left < 0 ? 'cr-warn' : undefined}>{when(f)}</small></span>{!thumb && <span className="dy-acts"><button className="wc-btn is-text" aria-label={`${f.name} 다 먹음`} onClick={() => gone(f, '다 먹었어요')}>다 먹음</button><button className="wc-btn is-text" aria-label={`${f.name} 버림`} onClick={() => gone(f, '버렸어요')}>버림</button></span>}</li>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="재료" title="냉장고 속 재료" />, empty: <Message heading="냉장고 속 재료" icon="kitchen" title="적은 재료가 없어요" text="자주 잊는 것 하나부터 적어 보세요." action="적기" onAction={demo.back} />, offline: null, error: <LoadError what="재료를" heading="냉장고 속 재료" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={head} tabIndex={-1}>{soon.length ? `먼저 먹을 것 ${soon.length}가지` : '서둘러 먹을 것이 없어요'}</h3><p className="wc-muted">모두 {list.length}가지 · 사흘 안에 날이 되는 것을 위에 둬요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남고 이어지면 함께 쓰는 사람에게 보여요." />}
        {undo && !thumb && <div className="ai-undo" role="status"><span>{undo.text}</span><button className="wc-btn is-text" onClick={() => { setList(undo.list); setUndo(null); setSay('되돌렸어요.'); head.current?.focus(); }}>되돌리기</button></div>}
        {soon.length > 0 && <ul className="ai-list op-stock" aria-label="먼저 먹을 것">{soon.map(row)}</ul>}
        {soon.some((f) => f.left! < 0) && <p className="wc-muted">날이 지난 것은 냄새와 모양, 어떻게 두었는지를 살펴보세요. 헷갈리면 먹지 마세요.</p>}
        {!thumb && (['냉장', '냉동', '실온'] as const).map((w) => { const rows = list.filter((f) => f.where === w && !soon.includes(f)); return rows.length ? <div key={w}><h4>{w}</h4><ul className="ai-list op-stock" aria-label={w}>{rows.map(row)}</ul></div> : null; })}
        {!thumb && <form className="wc-row tr-add" onSubmit={(e) => { e.preventDefault(); add(); }}><div className="ai-field ai-grow"><label htmlFor={`${id}n`}>넣을 재료</label><input ref={box} id={`${id}n`} className="wc-input" value={name} maxLength={30} aria-invalid={bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setName(e.target.value); setBad(false); }} /><small id={`${id}e`} className={bad ? 'cr-warn' : ''}>{bad ? '재료 이름을 써 주세요' : '날짜는 몰라도 돼요'}</small></div><div className="ai-field"><label htmlFor={`${id}d`}>소비기한</label><input id={`${id}d`} type="date" className="wc-input" value={day} onChange={(e) => setDay(e.target.value)} /><small>&nbsp;</small></div><button className="wc-btn is-outline dy-mid">넣기</button></form>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 대신 쓸 재료 ── */

export type Swap = { id: string; name: string; much: string; change: string; have?: boolean; cannot?: string };
const SWAPS: Swap[] = [
  { id: 'yogurt', name: '플레인 요구르트', much: '100ml', change: '조금 더 시고 가벼워요', have: true }, { id: 'milk', name: '우유와 버터', much: '우유 80ml, 버터 20g', change: '걸쭉함이 덜해요. 오래 끓이지 마세요', have: true },
  { id: 'cashew', name: '캐슈너트 크림', much: '100ml', change: '고소하고 달아요', cannot: '못 먹는 견과류가 들어 있어요' },
];

/** 그 재료가 하는 일을 먼저 쓰고, 양과 달라지는 점을 함께 쓴다. 못 먹는 것은 까닭과 함께 막는다. */
export function SubstituteFinder({ thumb = false, swaps = SWAPS }: P & { swaps?: Swap[] } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState('');
  const [say, setSay] = useState('');
  const list = [...swaps].sort((a, b) => Number(!!a.cannot) - Number(!!b.cannot) || Number(!!b.have) - Number(!!a.have));
  const now = swaps.find((s) => s.id === pick);
  return (
    <States demo={demo} thumb={thumb} more={{ none: '바꾸면 안 됨' }} show={{ loading: <Loading what="대신 쓸 재료" title="생크림 대신" />, offline: null, error: <LoadError what="대신 쓸 재료를" heading="생크림 대신" retry={demo.back} /> }}>
      <div className="wc ai">
        {demo.is('none') ? <><AiHead title="여기서는 달걀을 바꾸지 마세요" sub="카스텔라 · 달걀 4개" /><p>달걀흰자의 거품이 빵을 부풀려요. 다른 것으로는 부풀지 않아요.</p><button className="wc-btn is-outline tw-start" onClick={demo.back}>달걀 없이 되는 레시피 보기</button></> : <>
          <AiHead title="생크림 대신 쓸 것" sub="버섯 크림 파스타 · 생크림 100ml" />
          {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="기기에 저장한 것만 보여요." />}
          <p><b>생크림이 하는 일</b><br />국물을 걸쭉하고 부드럽게 해요.</p>
          <ul className="tr-cards">{list.slice(0, thumb ? 1 : undefined).map((s) => { const on = s.id === pick; return <li key={s.id} data-on={on || undefined} data-off={s.cannot ? true : undefined}><div className="tw-top"><h4 className="ai-grow">{s.name}</h4>{s.cannot ? <Mark state="bad" icon="block">못 먹어요</Mark> : s.have ? <Mark state="ok" icon="check">집에 있어요</Mark> : null}</div><p>{s.cannot ?? <><b>{s.much}</b> · {s.change}</>}</p>
            {!thumb && !s.cannot && <button className="wc-btn is-outline tw-start" aria-pressed={on} aria-label={`${s.name} ${on ? '쓰고 있어요' : '쓰기'}`} onClick={() => { setPick(on ? '' : s.id); setSay(on ? '생크림으로 되돌렸어요.' : `레시피의 생크림을 ${josa(s.name, '으로/로')} 바꿨어요.`); }}>{on && <Icon name="check" size={18} />}{on ? '쓰고 있어요' : '이것으로 바꾸기'}</button>}</li>; })}</ul>
          {!thumb && now && <p className="wc-muted">재료 목록에 {now.name} {josa(now.much, '으로/로')} 적었어요. 다시 누르면 되돌려요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 한 주 식단 ── */

type Meal = { name: string; kind?: 'left' | 'out'; need?: number } | null;
const DAYS = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];
const WEEK: Meal[] = [{ name: '두부 된장찌개', need: 4 }, { name: '남은 된장찌개', kind: 'left' }, null, { name: '달걀볶음밥', need: 2 }, { name: '밖에서 먹어요', kind: 'out' }, { name: '콩조림과 밥', need: 3 }, null];
const DISH = ['버섯 파스타', '김치전', '미역국'];

/** 빈 칸은 비어 있어도 된다. 끌지 않고 버튼으로 옮긴다. */
export function MealPlanner({ thumb = false }: P = {}) {
  const [week, setWeek] = useState(WEEK);
  const demo = useDemoState((s) => { setWeek(s === 'empty' ? WEEK.map(() => null) : WEEK); setMove(-1); });
  const [move, setMove] = useState(-1);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const cook = week.filter((m) => m?.need), need = cook.reduce((a, m) => a + (m?.need ?? 0), 0);
  const drop = (to: number) => { const n = [...week]; const was = n[to]; [n[to], n[move]] = [n[move], n[to]]; setWeek(n); setSay(`${josa(week[move]!.name, '을/를')} ${josa(DAYS[to], '으로/로')} 옮겼어요.${was ? ` ${josa(was.name, '은/는')} ${josa(DAYS[move], '으로/로')} 갔어요.` : ''}`); setMove(-1); setTimeout(() => cells.current[to]?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="식단" title="이번 주 저녁" />, empty: null, offline: null, error: <LoadError what="식단을" heading="이번 주 저녁" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="이번 주 저녁" sub={move >= 0 ? `${josa(week[move]!.name, '을/를')} 옮길 날을 고르세요` : `집에서 만드는 날 ${cook.length}일 · 빈 날은 그대로 둬도 돼요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="바꾼 것은 기기에 남고 이어지면 맞춰요." />}
        <ol className="dy-week">{week.slice(0, thumb ? 4 : 7).map((m, i) => <li key={DAYS[i]} data-today={i === 4 || undefined}><span className="dy-day">{DAYS[i].slice(0, 1)}{i === 4 && <small>오늘</small>}</span>
          {move >= 0 && move !== i ? <button ref={(e) => { cells.current[i] = e; }} className="dy-slot" data-open="" aria-label={`${DAYS[i]} 저녁으로 옮기기${m ? `, 지금은 ${m.name}` : ''}`} onClick={() => drop(i)}>{m ? <>{m.name}<small>누르면 서로 바꿔요</small></> : '여기로 옮기기'}</button>
            : <><span className="ai-grow">{m ? <><b>{m.name}</b>{m.kind === 'left' && <small>어제 남은 음식</small>}</> : <span className="wc-muted">비어 있어요</span>}</span>
              {!thumb && (m ? <button ref={(e) => { cells.current[i] = e; }} className="wc-btn is-text" aria-label={`${DAYS[i]} ${m.name} ${move === i ? '옮기기 그만두기' : '옮기기'}`} onClick={() => setMove(move === i ? -1 : i)}>{move === i ? '그만두기' : '옮기기'}</button> : <button ref={(e) => { cells.current[i] = e; }} className="wc-btn is-text" aria-label={`${DAYS[i]} 저녁 정하기`} onClick={() => { const d = DISH.find((x) => !week.some((w) => w?.name === x)) ?? DISH[0]; setWeek(week.map((x, k) => (k === i ? { name: d, need: 3 } : x))); setSay(`${DAYS[i]}에 ${josa(d, '을/를')} 넣었어요. (예시)`); setTimeout(() => cells.current[i]?.focus()); }}>정하기</button>)}</>}</li>)}</ol>
        {!thumb && <button className="wc-btn is-filled tw-start" disabled={!need || move >= 0} onClick={() => setAsk(true)}>장보기 목록에 넣기</button>}
        {ask && <Ask title={`재료 ${need}가지를 넣을까요?`} yes="넣기" no="그만두기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); setSay(`장보기 목록에 ${need}가지를 넣었어요. (예시)`); }}><p>{cook.map((m) => `${m!.name} ${m!.need}가지`).join(', ')}예요. 집에 있는 것은 뺐어요.</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 장보기 목록 ── */

export type Buy = { id: string; name: string; much: number; unit: string; aisle: string; for?: string; who?: string };
const BUYS: Buy[] = [
  { id: 'zuc', name: '애호박', much: 1, unit: '개', aisle: '채소', for: '된장찌개' }, { id: 'leek', name: '대파', much: 1, unit: '단', aisle: '채소' },
  { id: 'milk', name: '우유', much: 1, unit: '통', aisle: '유제품', who: '바다' }, { id: 'egg', name: '달걀', much: 10, unit: '개', aisle: '유제품', for: '볶음밥' },
  { id: 'bean', name: '검은콩', much: 1, unit: '봉지', aisle: '쌀과 콩', for: '콩조림' },
];

/** 가게를 도는 차례로 묶고 담은 것은 아래로 내린다. 같은 것을 또 넣으면 양을 더한다. */
export function ShoppingList({ thumb = false, buys = BUYS }: P & { buys?: Buy[] } = {}) {
  const [list, setList] = useState(buys);
  const [on, setOn] = useState<string[]>(['milk']);
  const demo = useDemoState((s) => { setOn(s === 'all' ? list.map((b) => b.id) : ['milk']); });
  const [text, setText] = useState('');
  const [undo, setUndo] = useState<{ list: Buy[]; on: string[] } | null>(null);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const open = list.filter((b) => !on.includes(b.id)), done = list.filter((b) => on.includes(b.id));
  const flip = (b: Buy) => { const was = on.includes(b.id); setOn(was ? on.filter((x) => x !== b.id) : [...on, b.id]); setUndo(null); const left = open.length + (was ? 1 : -1); setSay(left ? `${left}가지 남았어요.` : '다 담았어요.'); };
  const add = () => { const t = text.trim(); if (!t) { setSay('무엇을 살지 써 주세요.'); box.current?.focus(); return; } const same = list.find((b) => b.name === t); if (same) { setList(list.map((b) => (b.id === same.id ? { ...b, much: b.much + 1 } : b))); setOn(on.filter((x) => x !== same.id)); setSay(`이미 있어서 ${same.name} ${same.much + 1}${josa(same.unit, '으로/로')} 늘렸어요.`); } else { setList([...list, { id: `b${Date.now()}`, name: t, much: 1, unit: '개', aisle: '그 밖' }]); setSay(`${josa(t, '을/를')} 넣었어요.`); } setText(''); setUndo(null); box.current?.focus(); };
  const row = (b: Buy) => <li key={b.id}><label><input type="checkbox" checked={on.includes(b.id)} onChange={() => flip(b)} /><span className="ai-grow">{b.name} {b.much}{b.unit}{on.includes(b.id) && b.who ? <small>{josa(b.who, '이/가')} 담았어요</small> : b.for && <small>{b.for}에 써요</small>}</span></label></li>;
  return (
    <States demo={demo} thumb={thumb} more={{ all: '다 담음' }} show={{ empty: <Message heading="장보기 목록" icon="shopping_cart" title="살 것이 없어요" text="떨어진 것이 보이면 바로 적어 두세요." action="적기" onAction={demo.back} />, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={head} tabIndex={-1}>{open.length ? `${open.length}가지 남았어요` : '다 담았어요'}</h3><p className="wc-muted">바다 님과 함께 쓰는 목록이에요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="담은 표시는 남고, 이어지면 바다 님에게도 보여요." />}
        {[...new Set(open.map((b) => b.aisle))].slice(0, thumb ? 2 : undefined).map((a) => <fieldset key={a} className="dy-aisle"><legend>{a}</legend><ul className="tw-checks">{open.filter((b) => b.aisle === a).map(row)}</ul></fieldset>)}
        {!thumb && <form className="ai-line-form" onSubmit={(e) => { e.preventDefault(); add(); }}><label className="wc-visually-hidden" htmlFor={`${id}t`}>더 살 것</label><input ref={box} id={`${id}t`} className="wc-input" placeholder="더 살 것" value={text} maxLength={30} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-outline">넣기</button></form>}
        {undo && !thumb && <div className="ai-undo" role="status"><span>담은 것을 치웠어요.</span><button className="wc-btn is-text" onClick={() => { setList(undo.list); setOn(undo.on); setUndo(null); setSay('되돌렸어요.'); head.current?.focus(); }}>되돌리기</button></div>}
        {!thumb && done.length > 0 && <fieldset className="dy-aisle" data-done=""><legend>담은 것 {done.length}가지</legend><ul className="tw-checks">{done.map(row)}</ul><button className="wc-btn is-text tw-start" onClick={() => { setUndo({ list, on }); setList(open); setOn([]); setSay(''); head.current?.focus(); }}>담은 것 치우기</button></fieldset>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

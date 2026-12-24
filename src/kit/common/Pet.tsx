import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say } from './Place';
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

/*
 * WSDS 1.16.0 반려동물 8종.
 * 동물·사람·전화번호는 모두 지어낸 예시다. 위치를 읽거나 글을 보내지 않는다.
 * 먹이와 사료 양은 어림일 뿐이며, 아플 때는 수의사에게 묻도록 안내한다.
 */
type P = { thumb?: boolean };

/* ── 반려동물 카드 ── */

export type Pet = { id: string; name: string; kind: string; age: string; weight: string; weighed: string; tag: string; care: string[]; medicine: string; vet: string; phone: string };
const PETS: Pet[] = [
  { id: 'choco', name: '초코', kind: '갈색 푸들, 수컷', age: '4살 2달', weight: '5.2kg', weighed: '12월 20일에 쟀어요', tag: '410000000001234', care: ['닭고기를 먹으면 몸을 긁어요', '낯선 사람이 갑자기 만지면 놀라요'], medicine: '아침마다 심장 약 반 알', vet: '별빛 동물병원', phone: '000-0000' },
  { id: 'nabi', name: '나비', kind: '삼색 고양이, 암컷', age: '7살', weight: '4.1kg', weighed: '11월 2일에 쟀어요', tag: '', care: ['문이 열리면 밖으로 뛰어나가요'], medicine: '', vet: '별빛 동물병원', phone: '000-0000' },
];

/** 조심할 것이 이름 바로 아래에 온다. 급할 때는 병원에 보일 것만 크게 쓴다. */
export function PetProfile({ thumb = false, pets = PETS }: P & { pets?: Pet[] } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [big, setBig] = useState(false);
  const [tag, setTag] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const pet = pets[at];
  const flip = (b: boolean) => { setBig(b); setSay(''); setTimeout(() => title.current?.focus()); };
  const copy = async () => setSay((await copyText(pet.tag)) ? '등록번호를 복사했어요.' : '복사하지 못했어요. 번호를 길게 눌러 골라 주세요.');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="반려동물" title="우리 집 아이들" />, empty: <Message icon="pets" heading="우리 집 아이들" title="아직 적은 아이가 없어요" text="이름과 조심할 것만 먼저 적어도 돼요." action="아이 적기" onAction={demo.back} />, error: <LoadError what="반려동물을" heading="우리 집 아이들" retry={demo.back} /> }}>
      <div className="wc ai">
        {!thumb && !big && <div className="ai-ways" role="group" aria-label="아이 고르기">{pets.map((p, i) => <button key={p.id} className="ai-chip" aria-pressed={i === at} onClick={() => { setAt(i); setTag(false); setSay(''); }}>{p.name}</button>)}</div>}
        <article className="ai-answer" aria-labelledby={`${id}t`}>
          <header className="sv-place"><span className="sv-mark"><Icon name="pets" size={28} /></span><div className="ai-grow"><h3 id={`${id}t`} ref={title} tabIndex={-1}>{big ? `${pet.name}, 급할 때 볼 것` : pet.name}</h3><p className="wc-muted">{pet.kind} · {pet.age}</p></div></header>
          <div className="fa-care"><b><Icon name="priority_high" size={20} />꼭 알아 두세요</b><ul className="tw-rules">{pet.care.map((c) => <li key={c}>{c}</li>)}</ul></div>
          {big ? <dl className="fa-facts fa-large"><div><dt>먹는 약</dt><dd>{pet.medicine || '없어요'}</dd></div><div><dt>몸무게</dt><dd>{pet.weight}<small>{pet.weighed}</small></dd></div><div><dt>다니는 병원</dt><dd>{pet.vet}<small>{pet.phone} (예시 번호)</small></dd></div></dl>
            : <dl className="fa-facts"><div><dt>몸무게</dt><dd>{pet.weight}<small>{pet.weighed}</small></dd></div><div><dt>먹는 약</dt><dd>{pet.medicine || '없어요'}</dd></div>
              {!thumb && <div><dt>등록번호</dt><dd>{!pet.tag ? '아직 등록하지 않았어요' : tag ? pet.tag : `*** ${pet.tag.slice(-4)}`}{pet.tag && <span className="wc-row"><button className="wc-btn is-text" aria-expanded={tag} onClick={() => setTag(!tag)}>{tag ? '번호 가리기' : '번호 보기'}</button>{tag && <button className="wc-btn is-text" onClick={copy}>복사</button>}</span>}</dd></div>}</dl>}
          {!thumb && <footer className="wc-row">{big ? <><button className="wc-btn is-filled" onClick={() => setSay(`${pet.vet}에 전화를 걸어요. (예시)`)}><Icon name="call" size={18} />병원에 전화</button><button className="wc-btn is-outline" onClick={() => flip(false)}>돌아가기</button></> : <button className="wc-btn is-outline" onClick={() => flip(true)}><Icon name="local_hospital" size={18} />급할 때 보여 주기</button>}</footer>}
        </article>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 밥 준 기록 ── */

export type Meal = { id: string; name: string; plan: string; by?: string; at?: string };
const MEALS: Meal[] = [{ id: 'am', name: '아침 밥', plan: '오전 7시쯤, 45g', by: '아빠', at: '오전 7시 10분' }, { id: 'pm', name: '저녁 밥', plan: '오후 6시쯤, 45g' }];

/** 누가 언제 줬는지 먼저 보여서 두 번 주지 않게 한다. */
export function FeedingLog({ thumb = false, meals = MEALS, name = '초코', onFeed }: P & { meals?: Meal[]; name?: string; onFeed?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(meals);
  const [ask, setAsk] = useState('');
  const [undo, setUndo] = useState<Meal[] | null>(null);
  const [wait, setWait] = useState(false);
  const [say, setSay] = useState('');
  const yes = useRef<HTMLButtonElement>(null);
  const off = demo.is('offline');
  useWhenOnline(demo, () => { if (wait) { setWait(false); setSay('이어졌어요. 적어 둔 것을 가족에게도 보냈어요. (예시)'); } });
  const give = (m: Meal, again = false) => {
    if (m.by && !again) { setAsk(m.id); setTimeout(() => yes.current?.focus()); return; }
    setUndo(list);
    setList(list.map((x) => (x.id === m.id ? { ...x, by: again ? `${m.by}, 나` : '나', at: again ? `${m.at}, 방금 한 번 더` : '방금' } : x)));
    setAsk('');
    if (off) setWait(true);
    setSay(`${josa(m.name, '을/를')} ${again ? '한 번 더 줬다고' : '줬다고'} ${off ? '이 기기에 적었어요. 가족에게는 아직 안 보여요.' : '적었어요. 가족에게도 보여요.'}`);
    onFeed?.(m.id);
  };
  const next = list.find((m) => !m.by);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="밥 준 기록" title={`${name} 밥`} />, offline: null, error: <LoadError what="밥 준 기록을" heading={`${name} 밥`} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${name} 밥`} sub={next ? `오늘은 ${josa(next.name, '이/가')} 남았어요` : '오늘 밥을 다 줬어요'} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="가족이 방금 준 것은 안 보일 수 있어요. 주기 전에 물어보세요." />}
        <ul className="tw-cards">{list.map((m) => <li key={m.id}><div className="ai-answer">
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{m.name}</h4><small>{m.plan}</small><p>{m.by ? <><b>{m.by === '나' ? '내가' : josa(m.by, '이/가')} 줬어요</b> · {m.at}</> : '아직 안 줬어요'}</p></div><Mark state={m.by ? 'ok' : undefined} icon={m.by ? 'check' : 'schedule'}>{m.by ? '줬어요' : '남았어요'}</Mark></div>
          {ask === m.id ? <div className="ai-box" role="group" aria-label={`${m.name} 확인`}><p><b>{m.by === '나' ? '내가' : josa(m.by ?? '', '이/가')} {m.at === '방금' ? '방금' : `${m.at}에`} 이미 줬어요</b><small>또 주면 하루 양보다 많아져요.</small></p><div className="wc-row"><button className="wc-btn is-outline" ref={yes} onClick={() => { setAsk(''); setSay('더 주지 않았어요.'); }}>안 줄래요</button><button className="wc-btn is-text" onClick={() => give(m, true)}>한 번 더 줬어요</button></div></div>
            : !thumb && <button className={`wc-btn tw-start ${m.by ? 'is-text' : 'is-filled'}`} onClick={() => give(m)}>{m.name} 줬어요</button>}
        </div></li>)}</ul>
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(undo); setUndo(null); setWait(false); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 사료 양 어림하기 ── */

/** AAHA 2021 영양 지침의 배수. 개와 고양이가 다르다. */
const NEEDS = {
  dog: [{ id: 'fixed', label: '중성화했어요', range: [1.4, 1.6] }, { id: 'intact', label: '중성화하지 않았어요', range: [1.6, 1.8] }, { id: 'easy', label: '적게 움직이거나 살이 잘 쪄요', range: [1, 1.2] }],
  cat: [{ id: 'fixed', label: '중성화했어요', range: [1.2, 1.4] }, { id: 'intact', label: '중성화하지 않았어요', range: [1.4, 1.6] }, { id: 'easy', label: '적게 움직이거나 살이 잘 쪄요', range: [1, 1] }],
};
export const dailyKcal = (kg: number, times: number) => 70 * kg ** 0.75 * times;

/** 하나의 답이 아니라 범위로 쓴다. 자라는 아이와 아픈 아이는 셈하지 않고 병원에 묻게 한다. */
export function PortionGuide({ thumb = false, weight = 5, kcal = 360 }: P & { weight?: number; /** 사료 100g의 열량(kcal) */ kcal?: number } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState<'dog' | 'cat'>('dog');
  const [kg, setKg] = useState(weight);
  const [food, setFood] = useState(kcal);
  const [need, setNeed] = useState('fixed');
  const [grown, setGrown] = useState(true);
  const [meals, setMeals] = useState(2);
  const id = useId();
  const range = NEEDS[kind].find((n) => n.id === need)!.range;
  const grams = range.map((r) => Math.round((dailyKcal(kg, r) / food) * 100));
  const each = grams.map((g) => Math.round(g / meals));
  const span = (a: number[], unit: string) => (a[0] === a[1] ? `${a[0]}${unit}쯤` : `${a[0]}~${a[1]}${unit}`);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="사료" shape="text" title="하루에 얼마나 줄까요?" />, error: <LoadError what="사료 열량을" heading="하루에 얼마나 줄까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="하루에 얼마나 줄까요?" sub="다 자란 건강한 아이의 양을 어림해요." />
        {!thumb && <>
          <div className="ai-ways" role="group" aria-label="동물">{([['dog', '개'], ['cat', '고양이']] as const).map(([k, l]) => <button key={k} className="ai-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}</div>
          <div className="tw-line"><span className="ai-grow"><b>몸무게</b><small>킬로그램</small></span><Count label="몸무게" unit="킬로그램" value={kg} min={1} max={90} decimal onSet={setKg} /></div>
          <div className="tw-line"><span className="ai-grow"><b>사료 100g의 열량</b><small>봉지 뒤에 kcal로 적혀 있어요</small></span><Count label="사료 100g의 열량" unit="킬로칼로리" value={food} min={50} max={600} onSet={setFood} /></div>
          <div className="tw-line"><span className="ai-grow"><b>하루에 주는 번</b></span><Count label="하루에 주는 번" unit="번" value={meals} min={1} max={6} onSet={setMeals} /></div>
          <fieldset className="sv-picks"><legend>어떤 아이인가요?</legend>{NEEDS[kind].map((n) => <Pick key={n.id} name={`${id}n`} on={need === n.id} onPick={() => setNeed(n.id)} title={n.label} />)}</fieldset>
          <label className="wc-row fa-tick"><input type="checkbox" checked={!grown} onChange={(e) => setGrown(!e.target.checked)} />한 살이 안 됐거나, 새끼를 가졌거나, 아파요</label>
        </>}
        <div className="ai-answer" role="status" aria-live="polite">{grown ? <><p className="wc-muted">하루 {span(range.map((r) => Math.round(dailyKcal(kg, r))), 'kcal')}</p><strong className="cr-big">한 번에 {span(each, 'g')}</strong><p>하루에 {meals}번, 모두 {span(grams, 'g')}이에요. 간식을 주면 그만큼 빼세요.</p></> : <><strong className="cr-big">병원에서 양을 정해 달라고 하세요</strong><p>자라거나 아픈 아이는 필요한 양이 많이 달라서 어림하지 않아요.</p></>}</div>
        <p className="wc-muted">2주마다 몸무게를 재고 양을 고치세요. 갑자기 살이 빠지면 병원에 가세요.</p>
      </div>
    </States>
  );
}

/* ── 산책하기 ── */

type Walk = { on: 'before' | 'walk' | 'rest' | 'done'; min: number; m: number; marks: string[] };
const MARKS = ['오줌', '똥', '물 마심'];

/** 걷는 동안 한 손으로 누를 수 있게 버튼을 크게 두고, 끝내면 고칠 수 있다. */
export function WalkTracker({ thumb = false, name = '초코', onDone }: P & { name?: string; onDone?: (w: { min: number; m: number; marks: string[] }) => void } = {}) {
  const [w, setW] = useState<Walk>(thumb ? { on: 'walk', min: 18, m: 1100, marks: ['오줌'] } : { on: 'before', min: 0, m: 0, marks: [] });
  const demo = useDemoState();
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const lost = demo.is('failed');
  const go = (on: Walk['on'], more: Partial<Walk> = {}, text = '') => { setW({ ...w, on, ...more }); setSay(text); setTimeout(() => title.current?.focus()); };
  const far = lost ? '거리를 몰라요' : w.m < 1000 ? `${w.m}m` : `${(w.m / 1000).toFixed(1)}km`;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="산책은 이 기기에 계속 적어요. 이어지면 가족에게 보여요." />}
        {lost && <Notice kind="info" title="지금 있는 곳을 알 수 없어요" text="시간은 계속 재요. 거리는 다시 잡힌 뒤부터 더해요." />}
        <div className="ai-answer">
          <div><h3 ref={title} tabIndex={-1}>{w.on === 'before' ? `${josa(name, '과/와')} 산책할까요?` : w.on === 'done' ? '산책을 마쳤어요' : w.on === 'rest' ? '쉬고 있어요' : `${josa(name, '과/와')} 걷는 중`}</h3>{w.on === 'before' && <p className="wc-muted">어제는 25분, 1.6km 걸었어요. 있는 곳은 산책하는 동안에만 봐요.</p>}</div>
          {w.on !== 'before' && <dl className="fa-pair"><div><dt>시간</dt><dd>{w.min}분</dd></div><div><dt>거리</dt><dd data-soft={lost || undefined}>{far}</dd></div></dl>}
          {(w.on === 'walk' || w.on === 'done') && <div className="fa-marks" role="group" aria-label="있었던 일">{MARKS.map((k) => { const n = w.marks.filter((x) => x === k).length; return <button key={k} className="ci-tile" onClick={() => { setW({ ...w, marks: [...w.marks, k] }); setSay(`${josa(k, '을/를')} 적었어요.`); }} aria-label={`${k} 적기, 지금 ${n}번`}><b className="ai-grow">{k}</b><span>{n}번</span></button>; })}</div>}
          {w.marks.length > 0 && !thumb && <button className="wc-btn is-text tw-start" onClick={() => { const last = w.marks[w.marks.length - 1]; setW({ ...w, marks: w.marks.slice(0, -1) }); setSay(`${josa(last, '을/를')} 하나 지웠어요.`); }}><Icon name="undo" size={18} />마지막 것 지우기</button>}
          {!thumb && <div className="wc-row">
            {w.on === 'before' && <button className="wc-btn is-filled" onClick={() => go('walk')}><Icon name="directions_walk" size={18} />산책 시작</button>}
            {w.on === 'walk' && <><button className="wc-btn is-filled" onClick={() => go('done', {}, `${w.min}분 산책을 적었어요.`)}>산책 끝내기</button><button className="wc-btn is-outline" onClick={() => go('rest')}>쉬기</button><button className="wc-btn is-text" onClick={() => { setW({ ...w, min: w.min + 10, m: w.m + (lost ? 0 : 650) }); }}>10분 걸었다고 치기 (예시)</button></>}
            {w.on === 'rest' && <button className="wc-btn is-filled" onClick={() => go('walk')}>다시 걷기</button>}
            {w.on === 'done' && <><button className="wc-btn is-filled" onClick={() => { onDone?.(w); go('before', { min: 0, m: 0, marks: [] }, demo.is('offline') ? '이 기기에 저장했어요.' : '저장했어요.'); }}>저장</button><button className="wc-btn is-outline" onClick={() => go('walk')}>이어서 걷기</button></>}
          </div>}
        </div>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 먹어도 되는지 보기 ── */

export type Food = { id: string; name: string; words: string[]; level: 'no' | 'care'; why: string; only?: '개' };
const FOODS: Food[] = [
  { id: 'choco', name: '초콜릿', words: ['초콜렛', '코코아', '커피'], level: 'no', why: '심장이 빨리 뛰거나 떨 수 있어요. 진할수록 더 위험해요.' },
  { id: 'grape', name: '포도·건포도', words: ['포도', '건포도'], level: 'no', why: '개는 콩팥이 상할 수 있어요.' },
  { id: 'onion', name: '양파·마늘·부추', words: ['양파', '마늘', '부추', '대파', '쪽파', '파'], level: 'no', why: '피가 묽어질 수 있어요. 고양이에게 더 위험해요.' },
  { id: 'xylitol', name: '자일리톨', words: ['껌', '사탕', '치약'], level: 'no', why: '설탕 대신 넣는 것이에요. 피 속 당이 떨어지고 간이 상할 수 있어요.' },
  { id: 'nut', name: '마카다미아', words: ['견과', '땅콩'], level: 'no', why: '개는 힘이 빠지고 토하거나 떨 수 있어요.' },
  { id: 'milk', name: '우유', words: ['치즈', '유제품'], level: 'care', why: '잘 소화하지 못해 배탈이 날 수 있어요.' },
  { id: 'bone', name: '날고기·뼈', words: ['생고기', '닭뼈', '뼈'], level: 'care', why: '균이 있을 수 있고, 뼈가 목이나 배에 걸릴 수 있어요.' },
];

/** 목록에 없다고 안전하다고 말하지 않는다. 이미 먹었으면 바로 할 일을 보인다. */
export function FoodSafety({ thumb = false, foods = FOODS }: P & { foods?: Food[] } = {}) {
  const demo = useDemoState();
  const [q, setQ] = useState(thumb ? '포도' : '');
  const [ate, setAte] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const key = q.trim();
  const list = foods.filter((f) => !key || [f.name, ...f.words].some((w) => w.includes(key) || (w.length > 1 && key.includes(w))));
  const show = (name: string) => { setAte(name); setSay(''); setTimeout(() => title.current?.focus()); };
  if (ate && !thumb) return (
    <div className="wc ai"><div className="ai-answer ci-danger">
      <div><p className="ci-danger-top"><Icon name="warning" size={22} />{ate}</p><h3 ref={title} tabIndex={-1}>지금 동물병원에 전화하세요</h3></div>
      <ol className="ci-todo"><li>남은 것을 치우세요.</li><li>무엇을, 얼마나, 언제 먹었는지 말하세요. 봉지가 있으면 곁에 두세요.</li><li>병원이 말하기 전에는 억지로 토하게 하지 마세요.</li></ol>
      <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('별빛 동물병원에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />병원에 전화</button><button className="wc-btn is-outline" onClick={() => show('')}>돌아가기</button></div>
      <Say thumb={thumb}>{say}</Say>
    </div></div>
  );
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="먹이" title="먹어도 되나요?" />, offline: null, error: <LoadError what="먹이를" heading="먹어도 되나요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>먹어도 되나요?</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아래 목록은 이 기기에 있어서 볼 수 있어요. 전화도 걸 수 있어요." />}
        {!thumb && <div className="ai-field"><label htmlFor={id}>먹이 이름</label><input id={id} type="search" className="wc-input" value={q} placeholder="예: 포도, 껌" onChange={(e) => setQ(e.target.value)} /></div>}
        <span className={thumb ? 'wc-visually-hidden' : 'wc-muted'} role="status">{key ? `${list.length}가지를 찾았어요` : '개와 고양이가 조심할 것이에요'}</span>
        {list.length === 0 ? <><Message icon="help" title={`${josa(`"${key}"`, '은/는')} 목록에 없어요`} text="안전하다는 뜻은 아니에요. 주기 전에 병원에 물어보세요." action="모두 보기" onAction={() => setQ('')} /><button className="wc-btn is-outline tw-start" onClick={() => show(key)}>이미 먹었어요</button></>
          : <ul className="tw-cards">{list.map((f) => <li key={f.id}><article className="ai-answer" aria-labelledby={`${id}${f.id}`}><div className="tw-top"><h4 className="cr-name ai-grow" id={`${id}${f.id}`}>{f.name}</h4><Mark state={f.level === 'no' ? 'bad' : 'warn'} icon={f.level === 'no' ? 'block' : 'warning'}>{f.level === 'no' ? '주지 마세요' : '조심하세요'}</Mark></div><p>{f.why}</p>{!thumb && <button className="wc-btn is-outline tw-start" aria-label={`${josa(f.name, '을/를')} 이미 먹었어요`} onClick={() => show(f.name)}>이미 먹었어요</button>}</article></li>)}</ul>}
      </div>
    </States>
  );
}

/* ── 맡길 때 남기는 글 ── */

const NOTES = [
  { id: 'food', name: '밥', must: true, hint: '언제, 얼마나, 무엇을', text: '아침 7시와 저녁 6시에 45g씩 주세요. 닭고기 간식은 안 돼요.' },
  { id: 'walk', name: '산책', must: false, hint: '언제, 어디로, 조심할 것', text: '저녁에 20분. 오토바이 소리에 놀라요.' },
  { id: 'pill', name: '약', must: true, hint: '없으면 "없어요"라고 적어요', text: '아침 밥에 심장 약 반 알을 섞어 주세요.' },
  { id: 'call', name: '급할 때 연락할 곳', must: true, hint: '나, 다른 가족, 동물병원', text: '' },
];

/** 꼭 있어야 할 것이 비면 보내기 전에 알린다. 문 비밀번호는 여기에 적지 않게 한다. */
export function SitterNote({ thumb = false, onSend }: P & { onSend?: (n: Record<string, string>) => void } = {}) {
  const demo = useDemoState();
  const [text, setText] = useState<Record<string, string>>(Object.fromEntries(NOTES.map((n) => [n.id, n.text])));
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const miss = NOTES.filter((n) => n.must && !text[n.id].trim());
  const secret = Object.values(text).some((t) => /비밀번호|비번|현관 ?번호/.test(t));
  const send = () => {
    setTried(true);
    if (miss.length) { document.getElementById(`${id}${miss[0].id}`)?.focus(); return; }
    setSent(true); setSay(''); onSend?.(text); setTimeout(() => title.current?.focus());
  };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? '하늘 님에게 보냈어요 (예시)' : '초코를 맡기는 글'}</h3><p className="wc-muted">12월 26일 오전 9시부터 28일 오후 6시까지{sent && '. 이 때가 지나면 글을 볼 수 없어요.'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 글은 이 기기에 있어요. 이어지면 보낼 수 있어요." />}
        {demo.is('failed') && <Notice title="보내지 못했어요" text="쓴 글은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        {thumb ? <ul className="ai-list">{NOTES.slice(0, 3).map((n) => <li key={n.id}><span className="ai-grow"><b>{n.name}</b><small>{n.text}</small></span></li>)}</ul>
          : sent ? <><dl className="fa-facts">{NOTES.filter((n) => text[n.id].trim()).map((n) => <div key={n.id}><dt>{n.name}</dt><dd>{text[n.id]}</dd></div>)}</dl><button className="wc-btn is-outline tw-start" onClick={() => { setSent(false); setTimeout(() => title.current?.focus()); }}>고치기</button></>
            : <>{NOTES.map((n) => { const bad = tried && n.must && !text[n.id].trim(); return <div className="ai-field" key={n.id}><label htmlFor={`${id}${n.id}`}>{n.name}{n.must ? ' (꼭)' : ''}</label><textarea id={`${id}${n.id}`} className="wc-input" rows={2} value={text[n.id]} aria-invalid={bad || undefined} aria-describedby={`${id}${n.id}h`} onChange={(e) => setText({ ...text, [n.id]: e.target.value })} /><small id={`${id}${n.id}h`} className={bad ? 'cr-warn' : 'wc-muted'}>{bad ? `${josa(n.name, '을/를')} 적어 주세요. ` : ''}{n.hint}</small></div>; })}
              {secret && <Notice kind="info" title="문 비밀번호는 여기에 적지 마세요" text="글은 다른 사람이 볼 수도 있어요. 맡기는 동안만 되는 번호를 따로 알려 주세요." />}
              <button className="wc-btn is-filled tw-start" disabled={off} onClick={send}>하늘 님에게 보내기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 잃어버렸을 때 ── */

const FIND = [{ id: 'near', name: '마지막으로 본 곳 둘레를 다시 보기', note: '이름을 부르기보다 조용히, 먹이를 들고 찾으세요' }, { id: 'home', name: '가까운 동물 보호소에 전화하기', note: '비슷한 아이가 왔는지 물어보세요' }, { id: 'tag', name: '등록한 곳에 잃어버렸다고 알리기', note: '찾은 사람이 번호로 연락할 수 있어요' }];

/** 할 일을 먼저 두고 알리는 글을 함께 만든다. 가짜 연락을 가려낼 특징은 빼 둔다. */
export function LostPet({ thumb = false, onPost }: P & { onPost?: (v: { where: string; when: string; phone: boolean }) => void } = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>([]);
  const [where, setWhere] = useState(thumb ? '은하공원 동쪽 문' : '');
  const [when, setWhen] = useState('오늘 오후 4시쯤');
  const [phone, setPhone] = useState(true);
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'write' | 'up' | 'ask' | 'found'>('write');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const place = useRef<HTMLInputElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const box = useRef<HTMLDivElement>(null);
  const go = (s: typeof state, t = '') => { setState(s); setSay(t); setTimeout(() => (s === 'ask' ? box : title).current?.focus()); };
  const post = () => { setTried(true); if (!where.trim()) { place.current?.focus(); return; } onPost?.({ where, when, phone }); go('up'); };
  const poster = <div className="fa-poster"><strong>개를 찾습니다</strong><span className="sv-mark"><Icon name="pets" size={36} /></span><b>초코, 갈색 푸들</b><p>빨간 목줄을 했어요</p><p>{when || '언제인지 안 적었어요'}, {where || '어디인지 안 적었어요'}</p><p>{phone ? '000-0000 (예시 번호)' : '앱으로 연락해 주세요'}</p></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{state === 'found' ? '초코를 찾았군요, 다행이에요' : state === 'up' || state === 'ask' ? '둘레 2km 이웃에게 알렸어요 (예시)' : '초코를 잃어버렸나요?'}</h3><p className="wc-muted">{state === 'found' ? '알리는 글을 내렸어요. 보호소와 등록한 곳에도 찾았다고 말해 주세요.' : '지금 할 일부터 하나씩 해요.'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text={state === 'found' ? '글은 이미 내렸어요. 다시 올리는 것은 이어지면 할 수 있어요.' : '이웃에게 알리는 것은 이어지면 할 수 있어요. 전화와 찾기는 지금 하세요.'} />}
        {demo.is('failed') && <Notice title="알리지 못했어요" text="쓴 것은 그대로 있어요." action="다시 알리기" onAction={() => { demo.back(); post(); }} />}
        {state !== 'found' && <>
          {!thumb && <ul className="tw-checks">{FIND.map((f) => <li key={f.id}><label><input type="checkbox" checked={done.includes(f.id)} onChange={() => setDone(done.includes(f.id) ? done.filter((x) => x !== f.id) : [...done, f.id])} /><span className="ai-grow"><b>{f.name}</b><small>{f.note}</small></span></label></li>)}</ul>}
          {!thumb && state === 'write' && <>
            <div className="ai-field"><label htmlFor={`${id}w`}>마지막으로 본 곳</label><input id={`${id}w`} ref={place} className="wc-input" value={where} placeholder="예: 은하공원 동쪽 문" aria-invalid={(tried && !where.trim()) || undefined} aria-describedby={tried && !where.trim() ? `${id}e` : undefined} onChange={(e) => setWhere(e.target.value)} />{tried && !where.trim() && <small id={`${id}e`} className="cr-warn">어디서 마지막으로 봤는지 적어 주세요.</small>}</div>
            <div className="ai-field"><label htmlFor={`${id}t`}>언제</label><input id={`${id}t`} className="wc-input" value={when} onChange={(e) => setWhen(e.target.value)} /></div>
            <label className="wc-row fa-tick"><input type="checkbox" checked={phone} onChange={(e) => setPhone(e.target.checked)} />전화번호를 보이기</label>
          </>}
          {poster}
          {!thumb && <p className="wc-muted">"왼쪽 귀 안에 흰 점이 있어요"는 글에 넣지 않았어요. 연락한 사람에게 물어보면 진짜인지 알 수 있어요. 먼저 돈을 보내라고 하면 보내지 마세요.</p>}
        </>}
        {!thumb && <div className="wc-row">
          {state === 'write' && <button className="wc-btn is-filled" disabled={off} onClick={post}>이웃에게 알리기</button>}
          {state === 'up' && <><button className="wc-btn is-filled" onClick={() => go('ask')}>찾았어요</button><button className="wc-btn is-outline" onClick={() => go('write')}>고치기</button></>}
          {state === 'ask' && <div className="ai-box" ref={box} tabIndex={-1} role="group" aria-label="글 내리기"><p><b>알리는 글을 내릴까요?</b><small>이웃에게 더 보이지 않아요.</small></p><div className="wc-row"><button className="wc-btn is-filled" disabled={off} onClick={() => go('found')}>네, 찾았어요</button><button className="wc-btn is-outline" onClick={() => go('up')}>아직이에요</button></div></div>}
          {state === 'found' && <button className="wc-btn is-outline" disabled={off} onClick={() => go('up', '글을 다시 올렸어요.')}><Icon name="undo" size={18} />되돌리기</button>}
        </div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 입양 공고 ── */

export type Adopt = { id: string; name: string; kind: string; about: string; ready: boolean; until: string; know: [string, boolean | null][] };
const ADOPT: Adopt[] = [
  { id: 'bom', name: '봄이', kind: '흰 개, 두 살쯤, 8kg', about: '사람을 좋아하고 천천히 걸어요.', ready: true, until: '', know: [['아이와 지내기', true], ['고양이와 지내기', null], ['혼자 있기', false]] },
  { id: 'gureum', name: '이름 없음 24-118', kind: '회색 고양이, 한 살쯤, 3kg', about: '은하공원에서 왔어요.', ready: false, until: '12월 28일', know: [['아이와 지내기', null], ['고양이와 지내기', true], ['혼자 있기', null]] },
];
const HOME = ['함께 사는 사람이 모두 좋다고 했어요', '집에서 동물을 길러도 되는지 확인했어요', '아플 때 병원에 데려갈 수 있어요'];

/** 모르는 성격은 모른다고 쓴다. 주인을 찾는 동안에는 입양을 받지 않는다. */
export function AdoptionCard({ thumb = false, animals = ADOPT, onApply }: P & { animals?: Adopt[]; onApply?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState('');
  const [ok, setOk] = useState<string[]>([]);
  const [sent, setSent] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const off = demo.is('offline');
  const start = (a: Adopt) => { setOpen(a.id); setOk([]); setSay(''); setTimeout(() => document.getElementById(`${id}${a.id}q`)?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="기다리는 아이" title="가족을 기다려요" />, empty: <Message icon="pets" heading="가족을 기다려요" title="지금은 기다리는 아이가 없어요" text="새로 오면 알려 드릴 수 있어요." action="다시 보기" onAction={demo.back} />, offline: null, error: <LoadError what="기다리는 아이를" heading="가족을 기다려요" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="가족을 기다려요" sub="먼저 신청한 차례가 아니라 잘 맞는 집을 찾아요." />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시에 받은 소식이에요. 신청은 이어지면 할 수 있어요." />}
        <ul className="tw-cards">{animals.slice(0, thumb ? 1 : undefined).map((a) => <li key={a.id}><article className="ai-answer" aria-labelledby={`${id}${a.id}`}>
          <div className="tw-top"><span className="sv-mark"><Icon name="pets" size={28} /></span><div className="ai-grow"><h4 className="cr-name" id={`${id}${a.id}`}>{a.name}</h4><small>{a.kind}</small><p>{a.about}</p></div></div>
          <Mark state={a.ready ? 'ok' : 'warn'} icon={a.ready ? 'check' : 'search'}>{a.ready ? '입양할 수 있어요' : `${a.until}까지 주인을 찾아요`}</Mark>
          <ul className="fa-know">{a.know.map(([k, v]) => <li key={k}><Icon name={v === null ? 'question_mark' : v ? 'check' : 'close'} size={18} />{k}: {v === null ? '아직 몰라요' : v ? '잘해요' : '힘들어해요'}</li>)}</ul>
          {!thumb && (sent.includes(a.id) ? <div className="wc-row"><Mark state="ok" icon="check">만나자고 했어요</Mark><button className="wc-btn is-text" disabled={off} onClick={() => { setSent(sent.filter((x) => x !== a.id)); setSay('거두었어요.'); }}>거두기</button></div>
            : open === a.id ? <fieldset className="fa-set"><legend id={`${id}${a.id}q`} tabIndex={-1}>만나기 전에 확인해요</legend><ul className="tw-checks">{HOME.map((h) => <li key={h}><label><input type="checkbox" checked={ok.includes(h)} onChange={() => setOk(ok.includes(h) ? ok.filter((x) => x !== h) : [...ok, h])} /><span className="ai-grow">{h}</span></label></li>)}</ul><div className="wc-row"><button className="wc-btn is-filled" disabled={off || ok.length < HOME.length} onClick={() => { setSent([...sent, a.id]); setOpen(''); setSay(`${a.name} 보호소에 만나자고 했어요. 이틀 안에 연락이 와요. (예시)`); onApply?.(a.id); }}>만나자고 하기</button><button className="wc-btn is-outline" onClick={() => setOpen('')}>그만두기</button></div>{ok.length < HOME.length && <small className="wc-muted">세 가지를 모두 확인하면 보낼 수 있어요.</small>}</fieldset>
              : a.ready ? <button className="wc-btn is-filled tw-start" disabled={off} aria-label={`${a.name} 만나 보기`} onClick={() => start(a)}>만나 보기</button> : <button className="wc-btn is-outline tw-start" disabled={off} aria-label={`${a.name}, 입양할 수 있게 되면 알림 받기`} onClick={() => setSay(`${a.until}이 지나 입양할 수 있게 되면 알려 드려요. (예시)`)}>입양할 수 있게 되면 알림 받기</button>)}
        </article></li>)}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

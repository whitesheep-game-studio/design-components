import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { Count } from './Stock';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';

/*
 * WSDS 1.16.0 패션·뷰티 8종.
 * 옷·화장품·후기·값은 모두 지어낸 예시다. 사진이나 몸의 수치를 보내지 않는다.
 * 세탁 표시 그림은 GINETEX 상표라 그리지 않고 글로 쓴다.
 */
type P = { thumb?: boolean };

/* ── 색과 치수 고르기 ── */

export type Variant = { color: string; paint: string; left: Record<string, number> };
const COLORS: Variant[] = [
  { color: '남색', paint: '#27345c', left: { S: 5, M: 2, L: 0, XL: 9 } },
  { color: '밤색', paint: '#6b4430', left: { S: 0, M: 8, L: 6, XL: 0 } },
  { color: '크림색', paint: '#efe6d2', left: { S: 3, M: 0, L: 4, XL: 7 } },
];

/** 없는 치수도 숨기지 않고 고르게 두어, 다시 들어오면 알림을 받게 한다. */
export function VariantPicker({ thumb = false, colors = COLORS, name = '모직 가디건', price = 59000, onAdd }: P & { colors?: Variant[]; name?: string; price?: number; onAdd?: (color: string, size: string) => void } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [size, setSize] = useState(thumb ? 'M' : '');
  const [tried, setTried] = useState(false);
  const [bell, setBell] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const first = useRef<HTMLInputElement>(null);
  const id = useId();
  const c = colors[at];
  const left = size ? c.left[size] : -1;
  const other = size && left === 0 ? colors.filter((x) => x.left[size] > 0).map((x) => x.color) : [];
  const off = demo.is('offline');
  const key = `${c.color} ${size}`;
  const add = () => { if (!size) { setTried(true); first.current?.focus(); return; } setSay(`${josa(key, '을/를')} 장바구니에 담았어요. (예시)`); onAdd?.(c.color, size); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="색과 치수" shape="tiles" title={name} />, offline: null, error: <LoadError what="남은 수를" heading={name} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={name} sub={won(price)} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="남은 수가 달라졌을 수 있어요. 담는 것은 이어지면 할 수 있어요." />}
        <fieldset className="fa-set"><legend>색: <b>{c.color}</b></legend><div className="fa-swatches">{colors.map((x, i) => <label key={x.color} data-on={i === at || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}c`} checked={i === at} onChange={() => { setAt(i); setSay(''); }} /><i style={{ background: x.paint }} aria-hidden="true" /><span>{x.color}</span></label>)}</div></fieldset>
        <fieldset className="fa-set" aria-describedby={tried && !size ? `${id}e` : undefined}><legend>치수{size && <>: <b>{size}</b></>}</legend><div className="fa-sizes">{Object.entries(c.left).map(([s, n], i) => <label key={s} data-on={s === size || undefined} data-none={n === 0 || undefined}><input ref={i === 0 ? first : undefined} type="radio" className="wc-visually-hidden" name={`${id}s`} checked={s === size} onChange={() => { setSize(s); setSay(''); }} /><b>{s}</b><small>{n === 0 ? '다 팔림' : n <= 3 ? `${n}개 남음` : '있어요'}</small></label>)}</div>{tried && !size && <small id={`${id}e`} className="cr-warn">치수를 골라 주세요.</small>}</fieldset>
        {left === 0 && <div className="ai-box" role="status"><p><b>{josa(key, '은/는')} 다 팔렸어요</b><small>{other.length ? `같은 치수가 ${other.join(', ')}에는 있어요.` : '이 치수는 다른 색에도 없어요.'}</small></p></div>}
        {!thumb && (left === 0 ? <button className="wc-btn is-outline tw-start" disabled={off} aria-pressed={bell.includes(key)} onClick={() => { const on = bell.includes(key); setBell(on ? bell.filter((b) => b !== key) : [...bell, key]); setSay(on ? '알림을 껐어요.' : `${josa(key, '이/가')} 다시 들어오면 알려 드려요. (예시)`); }}><Icon name="notifications" size={18} />{bell.includes(key) ? '알림 받는 중' : '들어오면 알림 받기'}</button>
          : <button className="wc-btn is-filled tw-start" disabled={off} onClick={add}>{size ? `${key} 담기` : '장바구니에 담기'}</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내 치수 찾기 ── */

export type Size = { name: string; chest: number };
const SIZES: Size[] = [{ name: 'S', chest: 96 }, { name: 'M', chest: 102 }, { name: 'L', chest: 108 }, { name: 'XL', chest: 114 }];
const EASE = [{ id: 'close', label: '몸에 붙게', add: 6 }, { id: 'usual', label: '보통', add: 11 }, { id: 'loose', label: '넉넉하게', add: 17 }];

/** 권하는 까닭을 숫자로 쓰고, 두 치수가 비슷하면 그렇다고 말한다. 몸을 평가하지 않는다. */
export function SizeFinder({ thumb = false, sizes = SIZES, onPick }: P & { sizes?: Size[]; onPick?: (s: string) => void } = {}) {
  const demo = useDemoState();
  const [chest, setChest] = useState(92);
  const [ease, setEase] = useState('usual');
  const [say, setSay] = useState('');
  const id = useId();
  const want = chest + EASE.find((e) => e.id === ease)!.add;
  const near = [...sizes].sort((a, b) => Math.abs(a.chest - want) - Math.abs(b.chest - want));
  const gap = near[0].chest - want;
  const none = Math.abs(gap) > 5;
  const close = !none && near[1] && Math.abs(near[1].chest - want) - Math.abs(gap) <= 2;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="치수표" shape="table" title="어떤 치수가 맞을까요?" />, error: <LoadError what="치수표를" heading="어떤 치수가 맞을까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="어떤 치수가 맞을까요?" sub="잰 숫자는 이 기기에만 있어요." />
        <div className="tw-line"><span className="ai-grow"><b>가슴둘레</b><small>겨드랑이 아래 가장 넓은 곳, cm</small></span>{thumb ? <b>{chest}cm</b> : <Count label="가슴둘레" unit="센티미터" value={chest} min={60} max={160} onSet={(n) => { setChest(n); setSay(''); }} />}</div>
        {!thumb && <fieldset className="sv-picks"><legend>어떻게 입고 싶나요?</legend>{EASE.map((e) => <Pick key={e.id} name={`${id}e`} on={ease === e.id} onPick={() => { setEase(e.id); setSay(''); }} title={e.label} note={`몸보다 ${e.add}cm쯤 크게`} />)}</fieldset>}
        <div className="ai-answer" role="status">{none ? <><strong className="cr-big">이 옷에는 맞는 치수가 없어요</strong><p>{want}cm쯤이 좋은데, 가장 가까운 {josa(near[0].name, '이/가')} {near[0].chest}cm예요.</p></> : <><strong className="cr-big">{josa(near[0].name, '을/를')} 권해요</strong><p>옷 가슴둘레가 {near[0].chest}cm라 몸보다 {near[0].chest - chest}cm 커요.</p>{close && <p><b>{near[1].name}도 괜찮아요.</b> {near[1].chest}cm로 조금 더 {near[1].chest > near[0].chest ? '넉넉해요' : '붙어요'}.</p>}</>}</div>
        {!thumb && !none && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setSay(`${josa(near[0].name, '을/를')} 골랐어요.`); onPick?.(near[0].name); }}>{near[0].name} 고르기</button>{close && <button className="wc-btn is-outline" onClick={() => { setSay(`${josa(near[1].name, '을/를')} 골랐어요.`); onPick?.(near[1].name); }}>{near[1].name} 고르기</button>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내 옷과 재어 보기 ── */

const PARTS = [{ id: 'shoulder', name: '어깨', more: '넓어요', less: '좁아요', how: '양쪽 어깨 솔기 사이' }, { id: 'chest', name: '가슴', more: '넓어요', less: '좁아요', how: '겨드랑이 아래를 가로로, 편 채로' }, { id: 'arm', name: '소매', more: '길어요', less: '짧아요', how: '어깨 솔기부터 소매 끝까지' }, { id: 'long', name: '길이', more: '길어요', less: '짧아요', how: '목 뒤 솔기부터 밑단까지' }];
const MINE: Record<string, Record<string, number>> = { '자주 입는 셔츠': { shoulder: 45, chest: 53, arm: 60, long: 70 }, '헐렁한 스웨터': { shoulder: 50, chest: 60, arm: 58, long: 68 } };
const NEW: Record<string, Record<string, number>> = { M: { shoulder: 46, chest: 53, arm: 61, long: 67 }, L: { shoulder: 48, chest: 56, arm: 62.5, long: 69 }, XL: { shoulder: 50, chest: 59, arm: 64, long: 71 } };

/** 숫자만 늘어놓지 않고 내 옷보다 얼마나 다른지 말로 쓴다. 1cm 안쪽은 비슷하다고 본다. */
export function GarmentMeasure({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState(Object.keys(MINE)[0]);
  const [size, setSize] = useState('L');
  const [how, setHow] = useState(false);
  const id = useId();
  const rows = PARTS.map((p) => { const d = NEW[size][p.id] - MINE[mine][p.id]; return { ...p, d, text: Math.abs(d) <= 1 ? '비슷해요' : `${Math.abs(d)}cm ${d > 0 ? p.more : p.less}` }; });
  const odd = rows.filter((r) => Math.abs(r.d) > 1);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="잰 치수" shape="table" title="내 옷과 재어 보기" />, empty: <Message icon="checkroom" heading="내 옷과 재어 보기" title="재어 둔 내 옷이 없어요" text="잘 맞는 옷 하나를 펴 놓고 네 곳을 재면 견줄 수 있어요." action="예시 옷으로 보기" onAction={demo.back} />, error: <LoadError what="잰 치수를" heading="내 옷과 재어 보기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="내 옷과 재어 보기" />
        {!thumb && <div className="ai-field"><label htmlFor={id}>견줄 내 옷</label><select id={id} className="ws-select" value={mine} onChange={(e) => setMine(e.target.value)}>{Object.keys(MINE).map((m) => <option key={m}>{m}</option>)}</select></div>}
        <div className="ai-ways" role="group" aria-label="새 옷 치수">{Object.keys(NEW).map((s) => <button key={s} className="ai-chip" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>)}</div>
        <p role="status"><b className="cr-big">{odd.length ? `${josa(size, '은/는')} 내 옷과 ${odd.length}곳이 달라요` : `${josa(size, '은/는')} 내 옷과 비슷해요`}</b>{odd.length > 0 && <small>{odd.map((r) => `${r.name} ${r.text}`).join(' · ')}</small>}</p>
        <table className="fa-table"><caption className="wc-visually-hidden">{josa(mine, '과/와')} 새 옷 {size}, 단위 센티미터</caption><thead><tr><th scope="col">곳</th><th scope="col">내 옷</th><th scope="col">{size}</th><th scope="col">다른 점</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id}><th scope="row">{r.name}{how && <small>{r.how}</small>}</th><td>{MINE[mine][r.id]}</td><td>{NEW[size][r.id]}</td><td><b>{r.text}</b></td></tr>)}</tbody></table>
        {!thumb && <><button className="wc-btn is-text tw-start" aria-expanded={how} onClick={() => setHow(!how)}>{how ? '재는 법 닫기' : '재는 법 보기'}</button><p className="wc-muted">옷을 편 채로 잰 값이고 cm예요. 재는 사람에 따라 1~2cm 다를 수 있어요.</p></>}
      </div>
    </States>
  );
}

/* ── 입어 본 사람 후기 ── */

export type Fit = { id: string; who: string; tall: number; size: string; fit: 'small' | 'right' | 'big'; text: string; gift?: boolean };
const FITS: Fit[] = [
  { id: 'a', who: '하늘', tall: 172, size: 'M', fit: 'small', text: '어깨가 조금 껴요. 한 치수 크게 살 걸 그랬어요.' },
  { id: 'b', who: '노을', tall: 165, size: 'S', fit: 'right', text: '소매 길이가 딱 맞아요.' },
  { id: 'c', who: '바다', tall: 174, size: 'L', fit: 'right', text: '안에 두꺼운 옷을 입어도 편해요.', gift: true },
  { id: 'd', who: '별', tall: 181, size: 'L', fit: 'small', text: '소매가 짧아요.' },
  { id: 'e', who: '솔', tall: 170, size: 'L', fit: 'right', text: '보통보다 조금 작게 나온 것 같아요.' },
];
const FEEL = { small: '작았어요', right: '맞았어요', big: '컸어요' };

/** 별점 평균보다 "작았어요·맞았어요·컸어요"를 센다. 적으면 적다고 말한다. */
export function FitReview({ thumb = false, reviews = FITS, tall = 172 }: P & { reviews?: Fit[]; /** 내 키(cm) */ tall?: number } = {}) {
  const demo = useDemoState();
  const [near, setNear] = useState(false);
  const [feel, setFeel] = useState<'' | keyof typeof FEEL>('');
  const list = reviews.filter((r) => !near || Math.abs(r.tall - tall) <= 4);
  const shown = list.filter((r) => !feel || r.fit === feel);
  const n = (k: keyof typeof FEEL) => list.filter((r) => r.fit === k).length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="후기" title="입어 본 사람들" />, empty: <Message icon="forum" heading="입어 본 사람들" title="아직 후기가 없어요" text="내 옷과 재어 보면 맞는지 알 수 있어요." action="재어 보기" onAction={demo.back} />, error: <LoadError what="후기를" heading="입어 본 사람들" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="입어 본 사람들" sub={`${near ? `내 키(${tall}cm)와 비슷한 사람 ` : ''}${list.length}명${list.length < 10 ? '. 적어서 참고만 하세요.' : ''}`} />
        {!thumb && <div className="ai-ways"><button className="ai-chip" aria-pressed={near} onClick={() => { setNear(!near); setFeel(''); }}>내 키와 비슷한 사람만</button></div>}
        <ul className="fa-bars" aria-label="맞았는지">{(Object.keys(FEEL) as (keyof typeof FEEL)[]).map((k) => <li key={k}>{thumb ? <span>{FEEL[k]}</span> : <button className="wc-btn is-text" aria-pressed={feel === k} aria-label={`${FEEL[k]} ${n(k)}명만 보기`} disabled={!n(k)} onClick={() => setFeel(feel === k ? '' : k)}>{FEEL[k]}</button>}<i aria-hidden="true"><b style={{ width: `${list.length ? (n(k) / list.length) * 100 : 0}%` }} /></i><span>{n(k)}명</span></li>)}</ul>
        {!thumb && <><span className="wc-muted" role="status">{feel ? `"${FEEL[feel]}" 후기 ${shown.length}개` : `후기 ${shown.length}개`}</span><ul className="tw-cards">{shown.map((r) => <li key={r.id}><article className="ai-answer" aria-label={`${r.who} 님 후기`}><p><b>{r.size} · {FEEL[r.fit]}</b></p><p>{r.text}</p><small className="wc-muted">{r.who} · 키 {r.tall}cm</small>{r.gift && <Mark icon="info">옷을 그냥 받고 썼어요</Mark>}</article></li>)}</ul></>}
      </div>
    </States>
  );
}

/* ── 옷 맞춰 보기 ── */

type Cloth = { name: string; paint: string; price?: number };
const CLOSET: { slot: string; items: Cloth[] }[] = [
  { slot: '겉옷', items: [{ name: '남색 외투', paint: '#27345c' }, { name: '밤색 가디건', paint: '#6b4430', price: 59000 }, { name: '안 입기', paint: '' }] },
  { slot: '윗옷', items: [{ name: '흰 셔츠', paint: '#f7f7f4' }, { name: '회색 스웨터', paint: '#9a9ea6' }] },
  { slot: '아래옷', items: [{ name: '청바지', paint: '#47648c' }, { name: '검은 바지', paint: '#24262b' }, { name: '베이지 치마', paint: '#cdb993', price: 42000 }] },
  { slot: '신발', items: [{ name: '흰 운동화', paint: '#f2f2f2' }, { name: '갈색 구두', paint: '#7a4b2b' }] },
];

/** 칸마다 하나씩 바꾸고, 마음에 든 칸은 잠근 채 나머지만 섞는다. 새로 살 옷은 값을 함께 쓴다. */
export function OutfitBoard({ thumb = false, onSave }: P & { onSave?: (names: string[]) => void } = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState([0, 0, 0, 0]);
  const [lock, setLock] = useState<number[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const wear = CLOSET.map((c, i) => c.items[on[i]]);
  const buy = wear.filter((w) => w.price);
  const name = wear.filter((w) => w.paint).map((w) => w.name).join(', ');
  const turn = (i: number, d: number) => { const len = CLOSET[i].items.length; setOn(on.map((v, j) => (j === i ? (v + d + len) % len : v))); setSay(''); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="내 옷" shape="tiles" title="무엇을 입을까요?" />, empty: <Message icon="checkroom" heading="무엇을 입을까요?" title="옷장이 비어 있어요" text="윗옷과 아래옷을 하나씩만 적어도 맞춰 볼 수 있어요." action="예시 옷으로 보기" onAction={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="무엇을 입을까요?" />
        <ul className="fa-outfit">{CLOSET.map((c, i) => <li key={c.slot}>
          {!thumb && <button className="wc-icon-btn" aria-label={`${c.slot} 이전 것`} disabled={lock.includes(i)} onClick={() => turn(i, -1)}><Icon name="chevron_left" size={22} /></button>}
          <i data-none={!wear[i].paint || undefined} style={{ background: wear[i].paint || undefined }} aria-hidden="true" />
          <span className="ai-grow" aria-live="polite"><small>{c.slot}</small><b>{wear[i].name}</b>{wear[i].price && <small>없는 옷 · {won(wear[i].price)}</small>}</span>
          {!thumb && <><button className="wc-icon-btn" aria-label={`${c.slot} 다음 것`} disabled={lock.includes(i)} onClick={() => turn(i, 1)}><Icon name="chevron_right" size={22} /></button><button className="wc-icon-btn" aria-pressed={lock.includes(i)} aria-label={`${c.slot} 그대로 두기`} onClick={() => setLock(lock.includes(i) ? lock.filter((x) => x !== i) : [...lock, i])}><Icon name={lock.includes(i) ? 'lock' : 'lock_open'} size={20} /></button></>}
        </li>)}</ul>
        <p>{buy.length ? <>새로 살 것 {buy.length}개, <b>{won(buy.reduce((s, b) => s + b.price!, 0))}</b></> : '모두 가진 옷이에요.'}</p>
        {!thumb && <div className="wc-row"><button className="wc-btn is-filled" disabled={saved.includes(name)} onClick={() => { setSaved([...saved, name]); setSay('이 차림을 저장했어요.'); onSave?.(wear.map((w) => w.name)); }}>{saved.includes(name) ? '저장한 차림이에요' : '이 차림 저장'}</button><button className="wc-btn is-outline" disabled={lock.length === CLOSET.length} onClick={() => { setOn(on.map((v, i) => (lock.includes(i) ? v : (v + 1) % CLOSET[i].items.length))); setSay(lock.length ? '잠근 것은 두고 나머지를 바꿨어요.' : '모두 바꿨어요.'); }}>다른 것으로 섞기</button></div>}
        {saved.length > 0 && !thumb && <ul className="ai-list" aria-label="저장한 차림">{saved.map((s) => <li key={s}><span className="ai-grow">{s}</span><button className="wc-btn is-text" aria-label={`${s} 저장 풀기`} onClick={() => { setSaved(saved.filter((x) => x !== s)); setSay('저장을 풀었어요.'); }}>저장 풀기</button></li>)}</ul>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 세탁 표시 읽기 ── */

export type Care = { id: string; name: string; made: string; heat: number; soft: boolean; dryer: boolean; iron: string; bleach: boolean; dark?: boolean };
const CARES: Care[] = [
  { id: 'shirt', name: '흰 셔츠', made: '면 100%', heat: 40, soft: false, dryer: true, iron: '뜨겁게', bleach: true },
  { id: 'jean', name: '청바지', made: '면 98%, 폴리우레탄 2%', heat: 30, soft: false, dryer: false, iron: '보통으로', bleach: false, dark: true },
  { id: 'knit', name: '모직 가디건', made: '모 80%, 나일론 20%', heat: 0, soft: true, dryer: false, iron: '낮게, 천을 덮고', bleach: false },
];

/** 표시를 말로 풀고, 함께 빨 옷을 고르면 모두에게 맞는 방법을 셈한다. */
export function CareLabel({ thumb = false, clothes = CARES }: P & { clothes?: Care[] } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState<string[]>([clothes[1].id]);
  const got = clothes.filter((c) => pick.includes(c.id));
  const wet = got.filter((c) => c.heat > 0);
  const hand = got.filter((c) => !c.heat);
  const mix = wet.some((c) => c.dark) && wet.some((c) => !c.dark);
  const heat = Math.min(...wet.map((c) => c.heat));
  const rows = (c: Care) => [['물빨래', c.heat ? `${c.heat}도까지${c.soft ? ', 약하게' : ''}` : '하지 마세요. 세탁소에 맡기세요'], ['표백', c.bleach ? '해도 돼요' : '하지 마세요'], ['말리기', c.dryer ? '건조기에 넣어도 돼요' : '건조기에 넣지 마세요. 그늘에 펴서'], ['다림질', c.iron]];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="세탁 표시" title="어떻게 빨까요?" />, empty: <Message icon="local_laundry_service" heading="어떻게 빨까요?" title="적어 둔 옷이 없어요" text="옷 안쪽에 달린 표시를 보고 적으면 돼요." action="예시 옷으로 보기" onAction={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="어떻게 빨까요?" sub="함께 빨 옷을 고르세요." />
        {!thumb && <ul className="tw-checks">{clothes.map((c) => <li key={c.id}><label><input type="checkbox" checked={pick.includes(c.id)} onChange={() => setPick(pick.includes(c.id) ? pick.filter((x) => x !== c.id) : [...pick, c.id])} /><span className="ai-grow"><b>{c.name}</b><small>{c.made}</small></span></label></li>)}</ul>}
        <div className="ai-box" role="status">{!got.length ? <p>고른 옷이 없어요.</p> : !wet.length ? <p><b>물에 빨면 안 돼요</b><small>세탁소에 맡기세요.</small></p> : <p><b>{heat}도까지, {wet.some((c) => c.soft) ? '약하게' : '보통으로'} 빨아요{wet.every((c) => c.dryer) ? '' : '. 건조기는 쓰지 마세요'}</b>{hand.length > 0 && <small className="cr-warn">{josa(hand.map((c) => c.name).join(', '), '은/는')} 빼세요. 물에 빨면 줄어들 수 있어요.</small>}{mix && <small className="cr-warn">짙은 옷의 색이 흰 옷에 묻을 수 있어요. 따로 빠세요.</small>}</p>}</div>
        {got.slice(0, thumb ? 1 : undefined).map((c) => <article className="ai-answer" key={c.id} aria-label={c.name}><h4 className="cr-name">{c.name}</h4><dl className="fa-facts">{rows(c).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></article>)}
        {!thumb && <p className="wc-muted">옷에 달린 표시와 다르면 옷에 달린 것을 따르세요.</p>}
      </div>
    </States>
  );
}

/* ── 피부에 맞는 색 찾기 ── */

export type Shade = { id: string; name: string; paint: string; depth: number; tone: 'warm' | 'mid' | 'cool' };
const SHADES: Shade[] = [
  { id: '110', name: '110 우유', paint: '#f3ddcc', depth: 1, tone: 'cool' }, { id: '115', name: '115 상아', paint: '#f1dabb', depth: 1, tone: 'warm' },
  { id: '210', name: '210 모래', paint: '#e2bf9c', depth: 2, tone: 'mid' }, { id: '215', name: '215 꿀', paint: '#deb584', depth: 2, tone: 'warm' }, { id: '220', name: '220 장미', paint: '#deb29c', depth: 2, tone: 'cool' },
  { id: '310', name: '310 밤', paint: '#b98a62', depth: 3, tone: 'mid' }, { id: '410', name: '410 계피', paint: '#8d5f3f', depth: 4, tone: 'warm' }, { id: '420', name: '420 자두', paint: '#80543f', depth: 4, tone: 'cool' }, { id: '510', name: '510 코코아', paint: '#5a3a29', depth: 5, tone: 'mid' },
];
const TONES = [{ id: 'warm', label: '노란빛', note: '금빛 장신구가 잘 어울려요' }, { id: 'cool', label: '분홍빛', note: '은빛 장신구가 잘 어울려요' }, { id: 'mid', label: '중간이거나 모르겠어요', note: '둘 다 비슷해요' }] as const;

/** 밝고 어두운 색을 같은 크기로 모두 보인다. 사진을 찍지 않으며, 화면 색은 다를 수 있다고 말한다. */
export function ShadeFinder({ thumb = false, shades = SHADES, onSample }: P & { shades?: Shade[]; onSample?: (ids: string[]) => void } = {}) {
  const demo = useDemoState();
  const [depth, setDepth] = useState(2);
  const [tone, setTone] = useState<'warm' | 'mid' | 'cool'>('mid');
  const [asked, setAsked] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const off = demo.is('offline');
  const best = shades.filter((s) => s.depth === depth).sort((a, b) => Number(b.tone === tone) - Number(a.tone === tone)).slice(0, 2);
  const names = best.map((b) => b.name).join(', ');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="색" shape="tiles" title="내 피부에 맞는 색" />, offline: null, error: <LoadError what="색을" heading="내 피부에 맞는 색" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="내 피부에 맞는 색" sub="사진은 찍지 않아요. 턱선 색과 가까운 것을 고르세요." />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="색은 볼 수 있어요. 작은 병 받기는 이어지면 할 수 있어요." />}
        <fieldset className="fa-set"><legend>밝기</legend><div className="fa-swatches">{[1, 2, 3, 4, 5].map((d) => <label key={d} data-on={d === depth || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}d`} checked={d === depth} onChange={() => setDepth(d)} /><i style={{ background: shades.find((s) => s.depth === d)?.paint }} aria-hidden="true" /><span>{d}00번대</span></label>)}</div></fieldset>
        {!thumb && <fieldset className="sv-picks"><legend>피부에 도는 빛</legend>{TONES.map((t) => <Pick key={t.id} name={`${id}t`} on={tone === t.id} onPick={() => setTone(t.id)} title={t.label} note={t.note} />)}</fieldset>}
        <div role="status" className="wc-visually-hidden">{names}</div>
        <ul className="fa-match" aria-label="가까운 색">{best.map((s, i) => <li key={s.id}><i style={{ background: s.paint }} aria-hidden="true" /><span className="ai-grow"><b>{s.name}</b><small>{s.tone === tone ? '밝기와 빛이 맞아요' : `밝기는 같고 ${{ warm: '노란빛이 돌아요', cool: '분홍빛이 돌아요', mid: '빛은 중간이에요' }[s.tone]}`}</small></span>{i === 0 && <Mark state="ok" icon="check">가장 가까워요</Mark>}</li>)}</ul>
        {!thumb && <><button className="wc-btn is-filled tw-start" disabled={off || asked === names} onClick={() => { setAsked(names); setSay(`${best.length}가지를 작은 병으로 보내 드려요. (예시)`); onSample?.(best.map((b) => b.id)); }}>{asked === names ? '작은 병을 부탁했어요' : `${best.length}가지 작은 병으로 받기`}</button><p className="wc-muted">화면마다 색이 다르게 보여요. 사기 전에 밝은 낮에 턱선에 발라 보세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 성분 살펴보기 ── */

export type Part = { name: string; use: string; hides?: string };
const INGREDIENTS: Part[] = [{ name: '정제수', use: '물이에요' }, { name: '글리세린', use: '물기를 붙잡아요' }, { name: '나이아신아마이드', use: '피부 빛을 고르게 해요' }, { name: '향료', use: '냄새를 내요', hides: '향료' }, { name: '리모넨', use: '감귤 냄새를 내요' }, { name: '페녹시에탄올', use: '상하지 않게 해요' }];

/** 피하는 것이 들어 있는지 먼저 답한다. 이름이 뭉뚱그려진 것은 확실하지 않다고 말한다. */
export function IngredientCheck({ thumb = false, parts = INGREDIENTS, name = '물결 로션' }: P & { parts?: Part[]; name?: string } = {}) {
  const demo = useDemoState();
  const [avoid, setAvoid] = useState(['리모넨']);
  const [word, setWord] = useState('');
  const [undo, setUndo] = useState('');
  const [all, setAll] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const some = demo.is('some');
  const list = some ? parts.slice(0, 3) : parts;
  const hit = list.filter((p) => avoid.some((a) => p.name.includes(a)));
  const maybe = list.some((p) => p.hides) && avoid.length > 0;
  const add = () => { const w = word.trim(); if (!w) return; if (avoid.includes(w)) setSay(`${josa(w, '은/는')} 이미 있어요.`); else { setAvoid([...avoid, w]); setSay(`${josa(w, '을/를')} 피하는 것에 넣었어요.`); } setWord(''); setUndo(''); box.current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '성분이 다 없음' }} show={{ loading: <Loading what="성분" title={name} />, error: <LoadError what="성분을" heading={name} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={name} sub={`성분 ${list.length}가지${some ? '만 적혀 있어요' : ''}`} />
        <div className="ai-answer" role="status">{!avoid.length ? <p>피하는 성분을 적으면 들어 있는지 알려 드려요.</p> : hit.length ? <><Mark state="bad" icon="warning">들어 있어요</Mark><strong className="cr-big">피하는 것이 {hit.length}가지 있어요</strong><p>{hit.map((h) => h.name).join(', ')}</p></> : some ? <><Mark state="warn" icon="help">알 수 없어요</Mark><strong className="cr-big">성분이 다 적혀 있지 않아요</strong><p>적힌 것 가운데에는 없지만, 병 뒤를 꼭 보세요.</p></> : <><Mark state="ok" icon="check">안 보여요</Mark><strong className="cr-big">적힌 성분에는 없어요</strong></>}{maybe && <p>"향료" 안에 무엇이 더 있는지는 알 수 없어요. 예민하면 만든 곳에 물어보세요.</p>}</div>
        {!thumb && <>
          <div className="ai-ways" role="group" aria-label="피하는 것">{avoid.map((a) => <button key={a} className="ai-chip" aria-label={`${a} 빼기`} onClick={() => { setAvoid(avoid.filter((x) => x !== a)); setUndo(a); setSay(`${josa(a, '을/를')} 뺐어요.`); }}>{a}<Icon name="close" size={18} /></button>)}{undo && <button className="ai-chip" onClick={() => { setAvoid([...avoid, undo]); setUndo(''); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}</div>
          <form className="ai-field" onSubmit={(e) => { e.preventDefault(); add(); }}><label htmlFor={id}>피하는 성분 더하기</label><span className="sv-find"><input id={id} ref={box} className="wc-input" value={word} placeholder="예: 리날룰" onChange={(e) => setWord(e.target.value)} /><button className="wc-btn is-outline" disabled={!word.trim()}>더하기</button></span></form>
        </>}
        <ul className="ai-list">{list.slice(0, all || thumb ? (thumb ? 3 : undefined) : 4).map((p) => <li key={p.name}><span className="ai-grow"><b>{p.name}</b><small>{p.use}</small></span>{hit.includes(p) && <Mark state="bad" icon="warning">피하는 것</Mark>}</li>)}</ul>
        {!thumb && list.length > 4 && <button className="wc-btn is-text tw-start" aria-expanded={all} onClick={() => setAll(!all)}>{all ? '접기' : `${list.length}가지 모두 보기`}</button>}
        {!thumb && <p className="wc-muted">피부가 붉어지거나 가려우면 쓰지 말고 의사에게 보이세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

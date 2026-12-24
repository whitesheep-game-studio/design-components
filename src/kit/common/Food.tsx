import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import { Count } from './Stock';
import { Photo } from './Travel';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';

/*
 * WSDS 1.12.0 음식 주문·배달 8종.
 * 가게·메뉴·값은 모두 지어낸 예시다. 주문하거나 돈을 내지 않는다.
 */
type P = { thumb?: boolean };

/* ── 가게 카드 ── */

const SHOPS: { id: string; name: string; kind: string; icon: IconName; state: string; tone?: 'ok' | 'warn'; time: string; cost: string; rate: string; ad?: boolean }[] = [
  { id: 'a', name: '구름 분식', kind: '분식', icon: 'ramen_dining', state: '지금 주문할 수 있어요', tone: 'ok', time: '25~35분', cost: '배달비 3,000원 · 12,000원부터', rate: '5점 만점에 4.7 · 후기 210개' },
  { id: 'b', name: '노을 피자', kind: '피자', icon: 'local_pizza', state: '주문이 몰려 잠깐 멈췄어요', tone: 'warn', time: '오후 7시 20분에 다시 받아요', cost: '배달비 2,000~4,000원, 거리에 따라 달라요 · 15,000원부터', rate: '5점 만점에 4.5 · 후기 88개', ad: true },
  { id: 'c', name: '새벽 빵집', kind: '빵', icon: 'bakery_dining', state: '오늘은 닫았어요', time: '내일 오전 8시에 열어요', cost: '배달비 3,500원 · 10,000원부터', rate: '후기가 아직 없어요' },
  { id: 'd', name: '달빛 국수', kind: '국수', icon: 'ramen_dining', state: '20분 뒤에 주문을 마감해요', tone: 'warn', time: '30~40분', cost: '배달비 2,500원 · 9,000원부터', rate: '5점 만점에 4.6 · 후기 54개' },
  { id: 'e', name: '바람 치킨', kind: '치킨', icon: 'storefront', state: '여기까지는 배달하지 않아요', time: '포장은 20분 뒤에 돼요', cost: '3km까지만 배달해요 · 여기는 4.2km 떨어져 있어요', rate: '5점 만점에 4.8 · 후기 132개' },
];

/** 드는 돈과 시간을 목록에서 이미 보인다. 닫은 가게는 여는 때를 쓴다. */
export function RestaurantCard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [saved, setSaved] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{
      loading: <Loading what="가게" title="배달되는 가게" />,
      empty: <Message icon="storefront" title="여기로 배달하는 가게가 없어요" text="포장할 수 있는 가게는 4곳 있어요." action="주소 바꾸기 (예시)" onAction={demo.back} />,
      error: <LoadError what="가게를" retry={demo.back} />,
    }}>
      <div className="wc ai">
        <AiHead title="배달되는 가게" sub="새벽시 은하로 12까지" />
        <ul className="tw-cards">{SHOPS.slice(0, thumb ? 1 : 5).map((s) => { const on = saved.includes(s.id); return (
          <li key={s.id}><article className="ai-answer tw-card" aria-labelledby={`${id}${s.id}`}>
            <Photo icon={s.icon} />
            <div className="ai-grow tw-stack">
              <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${s.id}`}><button className="tw-link" onClick={() => setSay(`${s.name} 메뉴를 열어요. (예시)`)}>{s.name}</button></h4><small>{s.kind}{s.ad && ' · 광고'} · {s.rate}</small></div>
                <button className="wc-icon-btn" aria-label={`${s.name} 저장`} aria-pressed={on} onClick={() => { setSaved(on ? saved.filter((x) => x !== s.id) : [...saved, s.id]); setSay(on ? '저장을 풀었어요.' : '저장했어요.'); }}><Icon name="favorite" size={22} filled={on} /></button></div>
              <Mark state={s.tone} icon={s.tone === 'ok' ? 'check' : s.tone === 'warn' ? 'warning' : 'schedule'}>{s.state}</Mark>
              <p><b>{s.time}</b><small>{s.cost}</small></p>
            </div>
          </article></li>); })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 음식 메뉴 ── */

const MENU: { group: string; items: { id: string; name: string; note: string; cost: number; must?: boolean; out?: string }[] }[] = [
  { group: '많이 찾는 것', items: [{ id: 'm1', name: '떡볶이', note: '조금 매워요 · 밀, 대두가 들어요', cost: 6000, must: true }, { id: 'm2', name: '김밥', note: '맵지 않아요 · 달걀, 대두가 들어요', cost: 4000 }] },
  { group: '튀김', items: [{ id: 'm3', name: '새우튀김 3개', note: '새우, 밀이 들어요', cost: 5000, out: '오늘은 다 팔렸어요. 내일 오전 11시부터 있어요' }, { id: 'm4', name: '고구마튀김 5개', note: '밀이 들어요', cost: 3500 }] },
  { group: '마실 것', items: [{ id: 'm5', name: '보리차', note: '500ml', cost: 1500 }] },
];

/** 다 팔린 것은 지우지 않고 다시 되는 때를 쓴다. */
export function FoodMenu({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [say, setSay] = useState('');
  const heads = useRef<(HTMLHeadingElement | null)[]>([]);
  const shut = demo.is('closed');
  // 읽어 내려가면 지금 보이는 묶음의 이름표를 바꾼다.
  useEffect(() => {
    if (thumb || demo.state !== 'normal') return;
    const see = new IntersectionObserver((list) => { const hit = list.find((e) => e.isIntersecting); if (hit) setAt(heads.current.indexOf(hit.target as HTMLHeadingElement)); }, { rootMargin: '0px 0px -60% 0px' });
    heads.current.forEach((h) => h && see.observe(h));
    return () => see.disconnect();
  }, [thumb, demo.state]);
  const all = MENU.flatMap((g) => g.items);
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  const sum = all.reduce((a, m) => a + m.cost * (cart[m.id] ?? 0), 0);
  return (
    <States demo={demo} thumb={thumb} show={{
      loading: <Loading what="메뉴" title="구름 분식 메뉴" />,
      empty: <Message icon="restaurant" title="메뉴를 준비하고 있어요" text="가게가 아직 메뉴를 올리지 않았어요." action="다른 가게 보기 (예시)" onAction={demo.back} />,
      error: <LoadError what="메뉴를" retry={demo.back} />,
    }} more={{ closed: '닫은 가게' }}>
      <div className="wc ai">
        <h3>구름 분식 메뉴</h3>
        {shut && <Notice kind="info" title="지금은 문을 닫았어요" text="내일 오전 11시에 열어요. 메뉴는 볼 수 있지만 담을 수는 없어요." />}
        <div className="ai-ways" role="group" aria-label="메뉴 묶음">{MENU.map((g, i) => <button key={g.group} className="ai-chip" aria-current={at === i || undefined} data-on={at === i || undefined} onClick={() => { setAt(i); heads.current[i]?.focus(); }}>{g.group}</button>)}</div>
        {MENU.slice(0, thumb ? 1 : 3).map((g, i) => <div key={g.group}><h4 ref={(e) => { heads.current[i] = e; }} tabIndex={-1}>{g.group}</h4><ul className="ai-list op-stock">{g.items.map((m) => <li key={m.id}><span className="ai-grow"><b>{m.name}</b><small>{m.note}</small>{m.out ? <small><b>{m.out}</b></small> : <span>{won(m.cost)}</span>}</span>
          {!m.out && !shut && (cart[m.id] ? <Count label={m.name} value={cart[m.id]} max={20} onSet={(k) => { setCart({ ...cart, [m.id]: k }); setSay(k ? `${m.name} ${k}개` : `${josa(m.name, '을/를')} 뺐어요.`); }} />
            : <button className="wc-btn is-outline" aria-label={m.must ? `${m.name} 옵션 고르기` : `${m.name} ${won(m.cost)} 담기`} onClick={() => { if (m.must) { setSay(`${m.name}의 맵기를 고르는 화면을 열어요. 아직 담지 않았어요. (예시)`); return; } setCart({ ...cart, [m.id]: 1 }); setSay(`${josa(m.name, '을/를')} 담았어요.`); }}>{m.must ? '고르기' : '담기'}</button>)}</li>)}</ul></div>)}
        {n > 0 && !shut && <button className="wc-btn is-filled is-wide" onClick={() => setSay('담은 음식을 열어요. (예시)')}>{n}개 · {won(sum)} 담은 것 보기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 메뉴 옵션 ── */

const HOT = [['mild', '안 매운맛', 0], ['mid', '보통맛', 0], ['hot', '매운맛', 0]] as const;
const MORE = [['egg', '삶은 달걀', 1000], ['cheese', '치즈', 1500], ['noodle', '라면 사리', 1200], ['cake', '어묵', 0]] as const;

/** 꼭 고를 것은 미리 고르지 않는다. 담기 버튼에 모두 더한 값을 쓴다. */
export function MenuOptions({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setHot(s === 'editing' ? 'mid' : ''); setMore(s === 'editing' ? ['cheese'] : []); setN(s === 'editing' ? 2 : 1); setBad(false); setSay(''); });
  const [hot, setHot] = useState('');
  const [more, setMore] = useState<string[]>([]);
  const [n, setN] = useState(1);
  const [memo, setMemo] = useState('');
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const first = useRef<HTMLInputElement>(null);
  const id = useId();
  const cost = (list: string[], k: number) => (6000 + MORE.reduce((a, [m, , c]) => a + (list.includes(m) ? c : 0), 0)) * k;
  const sum = cost(more, n);
  const edit = demo.is('editing');
  const add = () => { if (!hot) { setBad(true); first.current?.focus(); return; } setSay(edit ? `떡볶이 ${n}개로 바꿨어요.` : `떡볶이 ${n}개를 담았어요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="옵션" title="떡볶이" />, failed: null, error: <LoadError what="옵션을" heading="떡볶이" retry={demo.back} /> }} more={{ editing: '담은 것 고치기' }}>
      <div className="wc ai">
        <AiHead title="떡볶이" sub="6,000원부터 · 2명이 먹기 좋아요" />
        {demo.is('failed') && <Notice title="담지 못했어요" text="고른 것은 그대로 있어요." action="다시 담기" onAction={() => { demo.back(); add(); }} />}
        <fieldset className="sv-picks" aria-describedby={`${id}e`}><legend>맵기 · 꼭 하나</legend>{HOT.map(([k, name], i) => <div key={k} className="sv-pick" data-on={hot === k || undefined}><label><input ref={i === 0 ? first : undefined} type="radio" name={id} checked={hot === k} onChange={() => { setHot(k); setBad(false); }} /><span className="ai-grow"><b>{name}</b></span></label></div>)}<span id={`${id}e`} className="wc-error">{bad && '맵기를 하나 골라 주세요.'}</span></fieldset>
        {!thumb && <><fieldset className="sv-picks"><legend>더할 것 · 2개까지, 안 골라도 돼요</legend>{MORE.map(([k, name, c]) => { const on = more.includes(k), off = k === 'cake' || (!on && more.length >= 2); return <div key={k} className="sv-pick" data-on={on || undefined} data-off={off || undefined}><label><input type="checkbox" checked={on} disabled={off} onChange={(e) => { const next = e.target.checked ? [...more, k] : more.filter((x) => x !== k); setMore(next); setSay(`모두 ${won(cost(next, n))}`); }} /><span className="ai-grow"><b>{name}</b>{k === 'cake' ? <small>오늘은 다 떨어졌어요</small> : off && <small>2개를 다 골랐어요</small>}</span>{k !== 'cake' && <span className="sv-end">+{won(c)}</span>}</label></div>; })}</fieldset>
          <div className="ai-field"><label htmlFor={`${id}m`}>가게에 할 말 (안 써도 돼요)</label><input id={`${id}m`} className="wc-input" value={memo} maxLength={50} aria-describedby={`${id}mh`} onChange={(e) => setMemo(e.target.value)} /><span id={`${id}mh`} className="wc-muted">가게 사정에 따라 못 들어줄 수 있어요. 알레르기가 있으면 가게에 전화해 주세요.</span></div>
          <div className="tw-line"><b className="ai-grow">몇 개</b><Count label="떡볶이" value={n} min={1} max={20} onSet={(k) => { setN(k); setSay(`${k}개, 모두 ${won(cost(more, k))}`); }} /></div></>}
        <button className="wc-btn is-filled is-wide" onClick={add}>{edit ? `${won(sum)}으로 바꾸기` : `${won(sum)} 담기`}</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 담은 음식 ── */

/** 가게마다 배달비와 가장 적은 주문 값이 다르다. */
const RULE: Record<string, { fee: number; least: number }> = { '구름 분식': { fee: 3000, least: 12000 }, '새벽 빵집': { fee: 3500, least: 10000 } };
const START = [{ id: 'b1', name: '떡볶이', note: '보통맛 · 치즈', cost: 7500, n: 1 }, { id: 'b2', name: '김밥', note: '', cost: 4000, n: 1 }];

/** 모자란 값을 버튼 옆에 쓴다. 다른 가게 것을 담으면 먼저 묻는다. */
export function OrderBasket({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [rows, setRows] = useState(START);
  const [was, setWas] = useState<{ rows: typeof START; name: string } | null>(null);
  const [ask, setAsk] = useState(false);
  const [shop, setShop] = useState('구름 분식');
  const [say, setSay] = useState('');
  const keep = useRef<HTMLButtonElement>(null);
  const { fee, least } = RULE[shop];
  const out = (r: (typeof START)[number]) => demo.is('soldout') && r.id === 'b2';
  const cost = (r: (typeof START)[number]) => (demo.is('price') && r.id === 'b2' ? r.cost + 500 : r.cost);
  const total = (list: typeof START) => list.reduce((a, r) => a + (out(r) ? 0 : cost(r) * r.n), 0);
  const food = total(rows);
  const lack = least - food;
  const set = (id: string, n: number) => {
    const r = rows.find((x) => x.id === id)!;
    if (n === 0) { setWas({ rows, name: r.name }); const rest = rows.filter((x) => x.id !== id); setRows(rest); setSay(`${josa(r.name, '을/를')} 뺐어요. 음식값 ${won(total(rest))}`); return; }
    setWas(null); setRows(rows.map((x) => (x.id === id ? { ...x, n } : x))); setSay(`${r.name} ${n}개, 음식값 ${won(food + (n - r.n) * cost(r))}`);
  };
  const undo = was && <div className="ai-undo"><span className="ai-grow">{josa(was.name, '을/를')} 뺐어요.</span><button className="wc-btn is-text" onClick={() => { setRows(was.rows); setWas(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, error: <LoadError what="담은 음식을" heading="담은 음식" retry={demo.back} /> }} more={{ soldout: '다 팔림', price: '값이 바뀜' }}>
      <div className="wc ai">
        <AiHead title="담은 음식" sub={shop} />
        {demo.is('failed') && <Notice title="주문하지 못했어요" text="가게가 방금 문을 닫았어요. 내일 오전 11시에 열어요. 돈은 나가지 않았고 담은 것은 그대로 있어요." action="다른 가게 보기" onAction={() => { demo.back(); setSay('지금 여는 가게를 보여요. 담은 것은 그대로예요. (예시)'); }} />}
        {rows.length === 0 ? <>{undo}<div className="ai-box"><p>담은 음식이 없어요.</p><button className="wc-btn is-outline" onClick={() => { setRows(START); setShop('구름 분식'); setWas(null); setSay('메뉴로 가요. (예시)'); }}>메뉴 보러 가기</button></div></> : <>
          <ul className="ai-list op-stock">{rows.map((r) => <li key={r.id}><span className="ai-grow"><b>{r.name}</b>{r.note && <small>{r.note}</small>}{out(r) ? <small><b>방금 다 팔렸어요. 빼고 주문해 주세요</b></small> : cost(r) !== r.cost ? <span><s>{won(r.cost * r.n)}</s> {won(cost(r) * r.n)} <small>가게가 값을 {won(cost(r) - r.cost)} 올렸어요</small></span> : <span>{won(r.cost * r.n)}</span>}</span>{out(r) ? <button className="wc-btn is-outline" aria-label={`${r.name} 빼기`} onClick={() => set(r.id, 0)}>빼기</button> : <Count label={r.name} value={r.n} max={20} onSet={(n) => set(r.id, n)} />}</li>)}</ul>
          {undo}
          <dl className="sv-sum"><div><dt>음식값</dt><dd>{won(food)}</dd></div><div><dt>배달비</dt><dd>{won(fee)}</dd></div><div data-total=""><dt>모두 더한 값</dt><dd>{won(food + fee)}</dd></div></dl>
          {lack > 0 && <div className="tw-stack"><div className="ai-meter" role="meter" aria-label="가장 적은 주문 값까지" aria-valuemin={0} aria-valuemax={least} aria-valuenow={food} aria-valuetext={`${won(lack)} 모자라요`}><i style={{ width: `${(food / least) * 100}%` }} /></div><small>이 가게는 음식값 {won(least)}부터 주문할 수 있어요.</small></div>}
          <button className="wc-btn is-filled is-wide" aria-disabled={lack > 0 || undefined} onClick={() => setSay(lack > 0 ? `${won(lack)}을 더 담아 주세요.` : rows.some(out) ? '다 팔린 음식을 먼저 빼 주세요.' : '주문서로 가요. (예시)')}>{lack > 0 ? `${won(lack)} 더 담으면 주문할 수 있어요` : `${won(food + fee)} 주문하기`}</button>
          {ask ? <div className="ai-box" role="group" aria-label="가게 바꾸기 확인"><p><b>담은 음식을 비우고 새벽 빵집 것을 담을까요?</b><small>한 번에 한 가게에서만 주문할 수 있어요.</small></p><div className="wc-row"><button ref={keep} className="wc-btn is-outline" onClick={() => setAsk(false)}>그대로 두기</button><button className="wc-btn is-outline sv-danger" onClick={() => { setAsk(false); setWas(null); setShop('새벽 빵집'); setRows([{ id: 'b9', name: '소금빵 4개', note: '', cost: 12000, n: 1 }]); setSay('비우고 소금빵을 담았어요.'); }}>비우고 담기</button></div></div>
            : !thumb && shop === '구름 분식' && <button className="wc-btn is-text" onClick={() => { setAsk(true); setTimeout(() => keep.current?.focus()); }}>다른 가게 소금빵 담아 보기 (예시)</button>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 주문하기 ── */

const INVITE = 'https://example.com/together/k7m2';

/** 만든 사람만 주문한다. 아직 고르는 사람은 이름으로 쓴다. */
export function GroupOrder({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [late, setLate] = useState(true);
  const [ask, setAsk] = useState(false);
  const [end, setEnd] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const gone = demo.is('gone');
  const people = [{ name: '김하늘 (나)', what: '떡볶이 1개', cost: 6000, ready: true }, { name: '박바다', what: '김밥 2개', cost: 8000, ready: true }, { name: '이서윤', what: gone ? '오전 11시 50분에 나갔어요' : late ? (end ? '이번 주문에서 빠졌어요' : '아직 담지 않았어요') : '고구마튀김 1개', cost: late || gone ? 0 : 3500, ready: !late && !gone }];
  const off = demo.is('offline');
  const locked = demo.is('locked');
  const who = people.filter((p) => p.cost);
  const fee = (i: number) => Math.floor(3000 / who.length) + (i === 0 ? 3000 % who.length : 0);
  const sum = who.reduce((a, p) => a + p.cost, 0) + 3000;
  const go = () => { setEnd(true); setAsk(false); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="함께 주문" title="함께 주문하기" />, offline: null, error: <LoadError what="함께 주문을" heading="함께 주문하기" retry={demo.back} /> }} more={{ soon: '곧 마감', locked: '마감됨', gone: '한 명이 나감' }}>
      <div className="wc ai">
        <div className="ai-head"><div><h3 ref={title} tabIndex={-1}>{end ? '주문했어요' : '함께 주문하기'}</h3><p className="wc-muted">{end ? '구름 분식 · 30분쯤 뒤에 와요' : locked ? '구름 분식 · 오후 12시 10분에 마감했어요' : '구름 분식 · 오후 12시 10분에 마감해요. 그 뒤에는 바꿀 수 없어요'}</p></div>{!end && <Mark icon="schedule">{demo.is('soon') ? '2분 남았어요' : late && !gone ? '1명이 고르는 중' : '모두 골랐어요'}</Mark>}</div>
        {demo.is('soon') && !end && <Notice kind="info" title="2분 뒤에 마감해요" text="이서윤 님에게도 알렸어요. 담지 않으면 빠지고 주문돼요." />}
        {locked && !end && <Notice kind="info" lock title="마감해서 담은 것을 바꿀 수 없어요" text="만든 사람이 곧 주문해요. 꼭 바꿔야 하면 김하늘 님에게 말해 주세요." />}
        {gone && !end && <Notice kind="info" title="이서윤 님이 나갔어요" text="배달비는 남은 두 사람이 다시 나눴어요." />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="다른 사람이 담은 것은 오전 11시 58분 것까지 보여요." />}
        <ul className="ai-list op-stock">{people.map((p) => { const i = who.indexOf(p); return <li key={p.name}><span className="ai-grow"><b>{p.name}</b><small>{p.what}</small>{i >= 0 && <small>음식 {won(p.cost)} + 배달비 {won(fee(i))}</small>}</span><Mark state={p.ready ? 'ok' : 'warn'} icon={p.ready ? 'check' : 'schedule'}>{p.ready ? `다 골랐음 · ${won(p.cost + fee(i))}` : p.name === '이서윤' && gone ? '나감' : end ? '빠짐' : '고르는 중'}</Mark></li>; })}</ul>
        <p className="wc-muted">배달비 3,000원은 담은 사람끼리 똑같이 나눴어요.</p>
        {!end && (ask ? <div className="ai-box" role="group" aria-label="빼고 주문 확인"><p><b>이서윤 님을 빼고 주문할까요?</b><small>아직 아무것도 담지 않았어요.</small></p><div className="wc-row"><button className="wc-btn is-outline" autoFocus onClick={() => setAsk(false)}>기다리기</button><button className="wc-btn is-filled" disabled={off} onClick={go}>빼고 주문하기</button></div></div>
          : <button className="wc-btn is-filled is-wide" disabled={off} onClick={() => (late && !gone ? setAsk(true) : go())}>{won(sum)} 주문하기</button>)}
        {!end && !thumb && <div className="wc-row"><button className="wc-btn is-outline" disabled={locked} onClick={async () => setSay((await copyText(INVITE)) ? '초대 링크를 복사했어요. 오후 12시 10분까지 쓸 수 있어요.' : `복사하지 못했어요. 이 링크를 보내 주세요: ${INVITE}`)}><Icon name="link" size={18} />초대 링크 복사</button>{late && !gone && !locked && <button className="wc-btn is-text" onClick={() => { setLate(false); setAsk(false); setSay('이서윤 님이 다 골랐어요. 이제 모두 골랐어요.'); }}>이서윤 님이 고른 뒤 보기 (예시)</button>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 못 먹는 것 거르기 ── */

const AVOID = ['새우', '달걀', '밀', '땅콩', '우유'];
const DISHES: { name: string; has: string[]; near: string[]; from: string }[] = [
  { name: '새우볶음밥', has: ['새우', '달걀'], near: [], from: '가게가 12월 3일에 적음' },
  { name: '채소죽', has: [], near: ['새우'], from: '가게가 12월 3일에 적음' },
  { name: '콩나물국밥', has: [], near: [], from: '가게가 12월 3일에 적음' },
  { name: '오늘의 국', has: [], near: [], from: '' },
];

/** "안전해요"라고 쓰지 않는다. 정보가 없는 것을 괜찮은 쪽에 넣지 않는다. */
export function AllergyFilter({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState<string[]>(['새우']);
  const [say, setSay] = useState('');
  const look = (d: (typeof DISHES)[number], list = mine) => {
    const has = d.has.filter((x) => list.includes(x)), near = d.near.filter((x) => list.includes(x));
    if (!list.length) {
      // 고른 것이 없어도 가게가 적은 위험은 모두 보인다.
      const told = [d.has.length && `${josa(d.has.join(', '), '이/가')} 들어 있어요`, d.near.length && `${josa(d.near.join(', '), '을/를')} 다루는 곳에서 만들어요`].filter(Boolean);
      return { rank: 0, icon: 'info' as const, text: told.join(' · ') || (d.from ? '적힌 알레르기 재료가 없어요' : '정보가 없어요. 가게에 물어보세요') };
    }
    if (has.length) return { rank: 3, tone: 'bad' as const, icon: 'close' as const, text: `${josa(has.join(', '), '이/가')} 들어 있어요` };
    if (near.length) return { rank: 2, tone: 'warn' as const, icon: 'warning' as const, text: `${josa(near.join(', '), '을/를')} 다루는 곳에서 만들어요` };
    if (!d.from) return { rank: 1, icon: 'help' as const, text: '정보가 없어요. 가게에 물어보세요' };
    return { rank: 0, tone: 'ok' as const, icon: 'check' as const, text: '적힌 재료에는 없어요' };
  };
  const rows = [...DISHES].sort((a, b) => look(a).rank - look(b).rank);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="재료 정보" title="못 먹는 것" />, error: <LoadError what="재료 정보를" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="못 먹는 것" sub="고른 것은 이 기기에만 저장해요" />
        <fieldset className="ai-ways tw-tags"><legend className="wc-visually-hidden">못 먹는 것 고르기</legend>{AVOID.map((a) => { const on = mine.includes(a); return <label key={a} className="ai-chip" data-on={on || undefined}><input type="checkbox" className="wc-visually-hidden" checked={on} onChange={() => { const next = on ? mine.filter((x) => x !== a) : [...mine, a]; setMine(next); setSay(next.length ? `피할 메뉴 ${DISHES.filter((d) => look(d, next).rank >= 2).length}개, 정보가 없는 메뉴 ${DISHES.filter((d) => !d.from).length}개` : '고른 것이 없어요.'); }} />{on && <Icon name="check" size={18} />}{a}</label>; })}</fieldset>
        <ul className="ai-list op-stock">{rows.map((d) => { const r = look(d); return <li key={d.name}><span className="ai-grow"><b>{d.name}</b><small>{d.from || '가게가 아직 적지 않았어요'}</small></span><Mark state={'tone' in r ? r.tone : undefined} icon={r.icon}>{r.text}</Mark></li>; })}</ul>
        <div className="ai-box"><p>적힌 것과 다를 수 있어요. 알레르기가 심하면 주문하기 전에 가게에 꼭 물어보세요.</p><button className="wc-btn is-outline" onClick={() => setSay('가게 전화를 열어요. (예시)')}><Icon name="call" size={18} />가게에 물어보기</button></div>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 주방 주문 목록 ── */

type Job = { no: number; items: string[]; note?: string; state: 'new' | 'cook' | 'done'; min: number; late?: number; /** 손님에게 알린 걸리는 시간 */ take?: number };
const JOBS: Job[] = [
  { no: 31, items: ['떡볶이 1 · 매운맛', '김밥 2'], note: '땅콩 알레르기가 있어요', state: 'new', min: 1 },
  { no: 30, items: ['고구마튀김 2'], state: 'cook', min: 24, late: 4, take: 20 },
  { no: 29, items: ['김밥 1', '보리차 1'], state: 'done', min: 14 },
];
const COLS = [['new', '새 주문'], ['cook', '만드는 중'], ['done', '다 됨']] as const;

/** 새 주문은 받을 때까지 남는다. 할 말은 메뉴만큼 크게 쓴다. */
export function KitchenQueue({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [jobs, setJobs] = useState(JOBS);
  const [mins, setMins] = useState<Record<number, string>>({});
  const [no2, setNo2] = useState<{ no: number; why: string }[]>([]);
  const [no, setNo] = useState(0);
  const [was, setWas] = useState<{ jobs: Job[]; no2: typeof no2 } | null>(null);
  const [say, setSay] = useState('');
  const id = useId();
  const move = (j: Job, state: Job['state'] | '', text: string) => { setWas({ jobs, no2 }); setJobs(state ? jobs.map((x) => (x === j ? { ...x, state, late: undefined, take: state === 'cook' ? Number(mins[j.no] ?? 20) : x.take } : x)) : jobs.filter((x) => x !== j)); setNo(0); setSay(text); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="주문" title="주방 주문" />, empty: <Message icon="skillet" title="들어온 주문이 없어요" text="새 주문이 오면 소리와 글로 알려요." action="주문이 왔다고 치기 (예시)" onAction={demo.back} />, offline: null, error: <LoadError what="주문을" heading="주방 주문" retry={demo.back} /> }} more={{ paused: '잠깐 멈춤' }}>
      <div className="wc ai">
        <AiHead title="주방 주문" sub={`새 주문 ${jobs.filter((j) => j.state === 'new').length}개 · 만드는 중 ${jobs.filter((j) => j.state === 'cook').length}개`} />
        {demo.is('offline') && <Notice kind="offline" title="새 주문을 받지 못하고 있어요" text="받은 주문은 계속 만들 수 있어요. 받기와 못 받기는 이어진 뒤에 돼요. 인터넷 연결을 확인해 주세요." />}
        {demo.is('paused') && <Notice kind="info" title="새 주문을 잠깐 멈췄어요" text="오후 7시 20분에 저절로 다시 받아요. 받은 주문은 계속 만들어 주세요." action="지금 다시 받기" onAction={() => { demo.back(); setSay('다시 주문을 받아요.'); }} />}
        <div className="tw-board">{COLS.slice(0, thumb ? 2 : 3).map(([k, name]) => { const list = jobs.filter((j) => j.state === k); return <div key={k} className="tw-stack"><h4>{name} {list.length}</h4>{list.length === 0 && <p className="wc-muted">없어요</p>}{list.map((j) => <article key={j.no} className="ai-answer tw-job" data-state={j.late ? 'late' : k} aria-labelledby={`${id}${j.no}`}>
          <div className="tw-top"><b className="ai-grow tw-no" id={`${id}${j.no}`}>{j.no}번</b>{j.late ? <Mark state="bad" icon="warning">{`${j.late}분 늦음`}</Mark> : <Mark icon="schedule">{j.take ? `${j.take}분 중 ${j.min}분 지남` : `${j.min}분 지남`}</Mark>}</div>
          <ul className="tw-dishes">{j.items.map((x) => <li key={x}>{x}</li>)}</ul>{j.note && <p className="tw-note"><Icon name="warning" size={20} />{j.note}</p>}
          {k === 'new' && (no === j.no ? <div className="tw-stack" role="group" aria-label={`${j.no}번 못 받는 까닭`}><b>왜 못 받나요?</b>{['재료가 떨어졌어요', '지금 너무 바빠요'].map((w) => <button key={w} className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { move(j, '', `${j.no}번 손님에게 ${josa(`"${w}"`, '이라고/라고')} 알리고 돈을 돌려줘요.`); setNo2([...no2, { no: j.no, why: w }]); }}>{w}</button>)}<button className="wc-btn is-text" onClick={() => setNo(0)}>닫기</button></div>
            : <><div className="ai-field"><label htmlFor={`${id}m${j.no}`}>걸리는 시간</label><select id={`${id}m${j.no}`} className="ws-select" value={mins[j.no] ?? '20'} onChange={(e) => setMins({ ...mins, [j.no]: e.target.value })}>{['10', '20', '30', '40'].map((m) => <option key={m} value={m}>{m}분</option>)}</select></div><button className="wc-btn is-filled" aria-label={`${j.no}번 ${mins[j.no] ?? '20'}분으로 받기`} disabled={demo.is('offline')} onClick={() => move(j, 'cook', `${j.no}번을 받았어요. 손님에게 ${mins[j.no] ?? '20'}분이라고 알렸어요.`)}>{mins[j.no] ?? '20'}분으로 받기</button><button className="wc-btn is-text" aria-label={`${j.no}번 못 받아요`} onClick={() => setNo(j.no)}>못 받아요</button></>)}
          {k === 'cook' && <button className="wc-btn is-filled" aria-label={`${j.no}번 다 됐어요`} onClick={() => move(j, 'done', demo.is('offline') ? `${josa(`${j.no}번`, '을/를')} 다 됐다고 적었어요. 이어지면 알려요.` : `${j.no}번이 다 됐다고 알렸어요.`)}>다 됐어요</button>}
          {k === 'done' && <small>배달하는 분이 3분 뒤에 와요</small>}
        </article>)}</div>; })}</div>
        {no2.length > 0 && <section><h4>못 받은 주문 {no2.length}</h4><ul className="ai-list">{no2.map((x) => <li key={x.no}><span className="ai-grow"><b>주문 {x.no}</b><small>{x.why} · 돈을 돌려줬어요</small></span></li>)}</ul></section>}
        {was && <div className="ai-undo"><span className="ai-grow">방금 한 일을 되돌릴 수 있어요.</span><button className="wc-btn is-text" onClick={() => { setJobs(was.jobs); setNo2(was.no2); setWas(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 음식 문제 알리기 ── */

const ATE = [['떡볶이', 7500], ['김밥', 4000], ['보리차', 1500]] as const;
const WRONG = [['miss', '빠졌어요', ''], ['other', '다른 것이 왔어요', '온 음식의 사진이 있으면 빨라요'], ['bad', '먹기 어려워요', '쏟아졌거나 상한 것 같을 때']] as const;

/** 고르면 돌려받을 돈이 바로 보인다. 빠진 음식의 사진은 묻지 않는다. */
export function OrderProblem({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [items, setItems] = useState<string[]>([]);
  const [why, setWhy] = useState('');
  const [want, setWant] = useState('money');
  const [photo, setPhoto] = useState(false);
  const [bad, setBad] = useState(false);
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const sum = ATE.reduce((a, [n, c]) => a + (items.includes(n) ? c : 0), 0);
  const send = () => {
    if (!items.length || !why) { setBad(true); document.getElementById(`${id}${items.length ? 'w0' : 'i0'}`)?.focus(); return; }
    setSent(true); setTimeout(() => title.current?.focus());
  };
  if (sent && !thumb) return <div className="wc ai"><div className="ai-box"><h3 ref={title} tabIndex={-1}>접수 번호 48번으로 받았어요</h3><p>{want === 'money' ? `${josa(won(sum), '을/를')} 3~5일 뒤 쓴 카드로 돌려드려요.` : `${josa(items.join(', '), '을/를')} 다시 만들어요. 40분쯤 뒤에 도착해요.`}</p><small>10분 안에 가게가 확인하고 알림을 보내요.</small><button className="wc-btn is-outline" onClick={() => { setSent(false); setItems([]); setWhy(''); setWant('money'); setPhoto(false); setSay(''); setBad(false); }}>다른 문제 알리기</button></div></div>;
  const more = { late: '때가 지남', done: '처리 끝남', part: '일부만 돌려받음' };
  if (demo.is('late', 'done', 'part') && !thumb) return (
    <States demo={demo} show={{ failed: null, offline: null }} more={more}><div className="wc ai">
      <AiHead title="음식에 문제가 있나요?" sub="구름 분식 · 12월 20일에 받음" />
      {demo.is('late') ? <section className="ai-box"><h4>알릴 수 있는 때가 지났어요</h4><p>받은 다음 날까지 알릴 수 있어요. 꼭 알려야 하면 고객센터에 물어봐 주세요.</p><button className="wc-btn is-outline" onClick={() => setSay('고객센터 문의를 열어요. (예시)')}>고객센터에 물어보기</button></section>
        : <section className="ai-box"><Mark state="ok" icon="check">{demo.is('done') ? '돌려드렸어요' : '일부만 돌려드렸어요'}</Mark><p>{demo.is('done') ? '12월 22일에 끝자리 12 카드로 11,500원을 돌려드렸어요.' : '김밥 4,000원만 돌려드렸어요. 떡볶이는 배달하는 분이 찍은 사진에 들어 있었어요.'}</p>{demo.is('part') && <button className="wc-btn is-outline" onClick={() => setSay('다시 봐 달라고 하는 화면을 열어요. (예시)')}>다시 봐 달라고 하기</button>}</section>}
      <Say thumb={thumb}>{say}</Say>
    </div></States>
  );
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }} more={more}>
      <div className="wc ai">
        <AiHead title="음식에 문제가 있나요?" sub="구름 분식 · 오늘 오후 12시 40분에 받음 · 내일까지 알릴 수 있어요" />
        {demo.is('failed') && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아직 보내지 않았어요. 고른 것은 그대로 두고, 이어지면 보낼 수 있어요." />}
        <fieldset className="sv-picks" aria-describedby={`${id}ie`}><legend>무엇이요?</legend>{ATE.map(([n, c], i) => <div key={n} className="sv-pick" data-on={items.includes(n) || undefined}><label><input id={`${id}i${i}`} type="checkbox" checked={items.includes(n)} onChange={(e) => { const next = e.target.checked ? [...items, n] : items.filter((x) => x !== n); setItems(next); setSay(`돌려받을 돈 ${won(ATE.reduce((a, [m, k]) => a + (next.includes(m) ? k : 0), 0))}`); }} /><span className="ai-grow"><b>{n}</b></span><span className="sv-end">{won(c)}</span></label></div>)}<span id={`${id}ie`} className="wc-error">{bad && !items.length && '문제가 있는 음식을 골라 주세요.'}</span></fieldset>
        {!thumb && <><fieldset className="sv-picks" aria-describedby={`${id}we`}><legend>어떤 문제인가요?</legend>{WRONG.map(([k, n, h], i) => <div key={k} className="sv-pick" data-on={why === k || undefined}><label><input id={`${id}w${i}`} type="radio" name={`${id}w`} checked={why === k} onChange={() => setWhy(k)} /><span className="ai-grow"><b>{n}</b>{h && <small>{h}</small>}</span></label></div>)}<span id={`${id}we`} className="wc-error">{bad && !why && '어떤 문제인지 골라 주세요.'}</span></fieldset>
          {why === 'bad' && <p className="ai-warn"><Icon name="warning" size={18} />먹고 몸이 아프면 먼저 병원에 가 주세요. 남은 음식은 버리지 말고 두면 도움이 돼요.</p>}
          {why && why !== 'miss' && <button className="wc-btn is-outline" aria-pressed={photo} onClick={() => { setPhoto(!photo); setSay(photo ? '사진을 뺐어요.' : '사진 1장을 넣었어요. (예시)'); }}><Icon name="photo_camera" size={18} />{photo ? '사진 1장 빼기' : '사진 넣기 (안 넣어도 돼요)'}</button>}
          <fieldset className="ai-ways tw-tags"><legend>어떻게 해 드릴까요?</legend>{[['money', '돈으로 돌려받기'], ['again', '다시 받기']].map(([k, n]) => <label key={k} className="ai-chip" data-on={want === k || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}g`} checked={want === k} onChange={() => setWant(k)} />{n}</label>)}</fieldset></>}
        {!thumb && sum > 0 && <p>{want === 'money' ? `${josa(won(sum), '을/를')} 3~5일 뒤 끝자리 12 카드로 돌려드려요.` : '같은 음식을 다시 만들어 40분쯤 뒤에 가져다드려요.'}</p>}
        <button className="wc-btn is-filled is-wide" disabled={demo.is('offline')} onClick={send}>{want === 'money' && sum ? `${won(sum)} 돌려받기` : '문제 알리기'}</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

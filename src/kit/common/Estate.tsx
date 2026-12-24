import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useBorrow, useDemoState } from './States';
import { Photo } from './Travel';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';

/*
 * WSDS 1.12.0 부동산 8종.
 * 집·동네·값은 모두 지어낸 예시다. 셈한 값은 어림이고 법률·금융 조언이 아니다.
 */
type P = { thumb?: boolean };

/** 만 원 단위의 수를 "2억 3,000만원"으로 쓴다. */
const man = (n: number) => { const r = Math.round(n), e = Math.floor(r / 10000), m = r % 10000; return `${e ? `${e}억` : ''}${e && m ? ' ' : ''}${m || !e ? `${m.toLocaleString('ko-KR')}만` : ''}원`; };

/* ── 집 카드 ── */

const HOMES: { id: string; name: string; icon: IconName; hold: number; rent: number; care: number; what: string; size: string; seen: string; was?: number; done?: boolean; fresh?: boolean }[] = [
  { id: 'h1', name: '은하동 달빛빌라 301호', icon: 'apartment', hold: 1000, rent: 55, care: 8, what: '관리비에 물값·인터넷이 들어요', size: '전용 28㎡ · 5층 중 3층 · 남쪽 · 방 1개, 욕실 1개', seen: '1월 5일부터 들어갈 수 있어요 · 어제 확인한 집' },
  { id: 'h2', name: '별빛동 구름집 2층', icon: 'home', hold: 2000, rent: 48, care: 5, what: '관리비에 청소만 들어요', size: '전용 31㎡ · 3층 중 2층 · 동쪽 · 방 2개, 욕실 1개', seen: '바로 들어갈 수 있어요 · 3일 전에 확인한 집', was: 52 },
  { id: 'h3', name: '노을동 새벽오피스텔 1204호', icon: 'location_city', hold: 1000, rent: 52, care: 12, what: '', size: '전용 24㎡ · 15층 중 12층', seen: '', done: true },
  { id: 'h4', name: '은하동 바람주택 102호', icon: 'home', hold: 500, rent: 50, care: 6, what: '관리비에 물값이 들어요', size: '전용 26㎡ · 4층 중 1층 · 서쪽 · 방 1개, 욕실 1개', seen: '1월 10일부터 들어갈 수 있어요 · 오늘 올라온 집', fresh: true },
];

/** 관리비까지 더한 다달이 드는 돈을 함께 쓴다. */
export function ListingCard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [saved, setSaved] = useState<string[]>([]);
  const [pair, setPair] = useState<string[]>([]);
  const [cap, setCap] = useState(65);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{
      loading: <Loading what="집" title="은하동 둘레 월세" />,
      empty: <Message icon="home" title="조건에 맞는 집이 없어요" text="다달이 드는 돈을 70만원까지 늘리면 5곳이 있어요." action="70만원까지 보기" onAction={() => { setCap(70); demo.back(); setSay('다달이 70만원까지 넓혀서 보여요.'); }} />,
      error: <LoadError what="집을" heading="은하동 둘레 월세" retry={demo.back} />,
    }}>
      <div className="wc ai">
        <AiHead title="은하동 둘레 월세" sub={`다달이 ${cap}만원까지 · 관리비를 더한 값`} />
        <ul className="tw-cards">{HOMES.slice(0, thumb ? 1 : 4).map((h) => { const on = saved.includes(h.id), two = pair.includes(h.id); return (
          <li key={h.id}><article className="ai-answer tw-card" aria-labelledby={`${id}${h.id}`}>
            <Photo icon={h.icon} />
            <div className="ai-grow tw-stack">
              <div className="tw-top"><div className="ai-grow"><small>월세</small><strong className="tw-price">다달이 {h.rent + h.care}만원</strong><small>보증금 {man(h.hold)} · 월세 {h.rent}만원 + 관리비 {h.care}만원</small>{h.was && <small>월세가 {h.was}만원에서 {h.rent}만원으로 내렸어요</small>}</div>
                <button className="wc-icon-btn" aria-label={`${h.name} 저장`} aria-pressed={on} onClick={() => { setSaved(on ? saved.filter((x) => x !== h.id) : [...saved, h.id]); setSay(on ? '저장을 풀었어요.' : '저장했어요.'); }}><Icon name="favorite" size={22} filled={on} /></button></div>
              <h4 id={`${id}${h.id}`}><button className="tw-link" onClick={() => setSay(`${h.name} 상세를 열어요. (예시)`)}>{h.name}</button></h4>
              <small>{h.size}</small>
              {h.done ? <Mark icon="block">계약이 끝난 집이에요</Mark> : <><small>{h.what}</small><small>{h.seen}</small>{h.fresh && <Mark state="warn" icon="help">아직 확인하지 않은 집이에요</Mark>}<button className="wc-btn is-outline tw-start" aria-pressed={two} aria-label={`${h.name} 견주기`} onClick={() => { setPair(two ? pair.filter((x) => x !== h.id) : [...pair, h.id]); setSay(two ? '견줄 집에서 뺐어요.' : `견줄 집 ${pair.length + 1}곳을 골랐어요.`); }}><Icon name={two ? 'check' : 'compare_arrows'} size={18} />{two ? '견줄 집에 넣음' : '견주기'}</button></>}
            </div>
          </article></li>); })}</ul>
        {pair.length > 1 && <button className="wc-btn is-filled is-wide" onClick={() => setSay(`고른 ${pair.length}곳을 나란히 보여요. (예시)`)}><Icon name="compare_arrows" size={18} />{pair.length}곳 견주어 보기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 집 평면도 ── */

const PLAN = [
  { id: 'live', name: '거실', x: 0, y: 2.4, w: 4.4, h: 4, win: [0.8, 6.4, 3.6, 6.4] },
  { id: 'cook', name: '부엌', x: 0, y: 0, w: 4.4, h: 2.4, win: [0, 0.6, 0, 1.8] },
  { id: 'main', name: '안방', x: 4.4, y: 3.2, w: 3.6, h: 3.2, win: [5.2, 6.4, 7.2, 6.4] },
  { id: 'side', name: '작은방', x: 4.4, y: 0, w: 2.2, h: 3.2, win: [4.9, 0, 6.1, 0] },
  { id: 'bath', name: '욕실', x: 6.6, y: 0, w: 1.4, h: 3.2, win: null },
];
/** 방문 자리. 벽 위에 틈을 낸다. */
const DOORS = [[1, 0, 1.9, 0], [1.6, 2.4, 2.8, 2.4], [4.4, 4, 4.4, 4.9], [4.4, 2.6, 4.4, 3.1], [6.6, 2.2, 6.6, 3]];
const GOODS = [['', '안 대 봄', 0, 0], ['bed', '큰 침대', 1.6, 2], ['wall', '옷장', 2.4, 0.6], ['sofa', '긴 소파', 2.8, 0.9]] as const;
const m = (n: number) => `${n.toFixed(1)}m`;

/** 그림과 목록이 같은 방을 함께 고른다. 치수는 글로도 쓴다. */
export function FloorPlan({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState('main');
  const [good, setGood] = useState('');
  const id = useId();
  /** 아직 재지 않은 방. 그림의 크기로 어림해 말하지 않는다. */
  const blank = (k: string) => demo.is('image') || (demo.is('part') && (k === 'main' || k === 'bath'));
  const room = PLAN.find((r) => r.id === at)!;
  const [, name, gw, gh] = GOODS.find((g) => g[0] === good)!;
  const flat = gw <= room.w && gh <= room.h, turn = gh <= room.w && gw <= room.h;
  const fits = flat || turn;
  const [fw, fh] = flat || !turn ? [gw, gh] : [gh, gw];
  const over = Math.max(gw, gh) - Math.max(room.w, room.h) > 0 ? Math.max(gw, gh) - Math.max(room.w, room.h) : Math.min(gw, gh) - Math.min(room.w, room.h);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="평면도" shape="media" title="평면도" />, error: <LoadError what="평면도를" heading="평면도" retry={demo.back} /> }} more={{ part: '덜 잰 집', image: '그림만 있음' }}>
      <div className="wc ai">
        <AiHead title="평면도" sub={`전용 51㎡ · 거실이 남쪽을 봐요 · ${demo.is('image') ? '그림만 있고 치수는 없어요' : demo.is('part') ? '방 2개는 아직 재지 않았어요' : '직접 잰 값'}`} />
        <div className="op-two">
          <svg className="tw-plan" viewBox="-0.3 -0.3 8.6 7.4" role="img" aria-label="집 평면도. 방의 크기는 옆 목록에 있어요.">
            {PLAN.map((r) => <g key={r.id} data-on={at === r.id || undefined} onClick={() => setAt(r.id)}><rect x={r.x} y={r.y} width={r.w} height={r.h} />{r.win && <line className="tw-win" x1={r.win[0]} y1={r.win[1]} x2={r.win[2]} y2={r.win[3]} />}<text x={r.x + r.w / 2} y={r.y + (at === r.id && good && !blank(at) ? 0.6 : r.h / 2 + 0.15)}>{r.name}</text></g>)}
            {DOORS.map((d) => <line key={d.join()} className="tw-door" x1={d[0]} y1={d[1]} x2={d[2]} y2={d[3]} />)}
            {good && !blank(at) && <rect className="tw-good" data-bad={!fits || undefined} x={room.x + 0.15} y={room.y + room.h - fh - 0.15} width={fw} height={fh} />}
            <text className="tw-south" x={4} y={6.95}>↓ 남쪽</text>
          </svg>
          <div className="tw-stack">
            <fieldset className="sv-picks tw-tight"><legend>방</legend>{PLAN.map((r) => <div key={r.id} className="sv-pick" data-on={at === r.id || undefined}><label><input type="radio" name={id} checked={at === r.id} onChange={() => setAt(r.id)} /><span className="ai-grow"><b>{r.name}</b></span><span className="sv-end">{blank(r.id) ? '아직 재지 않았어요' : `${m(r.w)} × ${m(r.h)}`}</span></label></div>)}</fieldset>
          </div>
        </div>
        {!thumb && <div className="ai-box"><div className="ai-ways" role="group" aria-label="가구 대 보기">{GOODS.map(([k, n]) => <button key={k} className="ai-chip" aria-pressed={good === k} onClick={() => setGood(k)}>{n}</button>)}</div>
          <p role="status">{blank(at) ? <><b>{room.name}</b><br />아직 재지 않아서 가구가 들어가는지 알 수 없어요. 보러 갈 때 재 보세요.</> : <><b>{room.name}, 가로 {m(room.w)} 세로 {m(room.h)}, 넓이 {(room.w * room.h).toFixed(1)}㎡</b><br />{!good ? '가구를 골라 들어가는지 대 보세요.' : fits ? `${josa(name, '이/가')} 들어가요. 옆으로 ${m(room.w - fw)}, 앞으로 ${m(room.h - fh)}가 남아요.` : `${josa(name, '이/가')} 들어가지 않아요. ${m(over)}가 모자라요.`}</>}</p></div>}
      </div>
    </States>
  );
}

/* ── 대출 셈하기 ── */

const pay = (sum: number, rate: number, years: number) => { const r = rate / 1200, n = years * 12; return r ? (sum * r) / (1 - (1 + r) ** -n) : sum / n; };

/** 이자율이 오를 때를 함께 보인다. 빌릴 수 있다고 말하지 않는다. */
export function LoanCalculator({ thumb = false }: P = {}) {
  const [cost, setCost] = useState('30000');
  const [have, setHave] = useState('12000');
  const [rate, setRate] = useState('4');
  const [years, setYears] = useState('30');
  const id = useId();
  const num = (s: string) => Number(s.replace(/[^\d.]/g, ''));
  const loan = num(cost) - num(have);
  const wrong = !cost || !have || !rate ? '빈칸을 채우면 바로 셈해요.' : [cost, have, rate].some((v) => Number.isNaN(num(v))) ? '숫자를 다시 확인해 주세요. 점은 한 번만 쓸 수 있어요.' : loan <= 0 ? '가진 돈이 집값보다 많거나 같아서 빌릴 돈이 없어요.' : num(rate) > 20 ? '이자율은 20%까지 쓸 수 있어요.' : '';
  const month = pay(loan, num(rate), num(years)), up = pay(loan, num(rate) + 1, num(years));
  const interest = month * num(years) * 12 - loan;
  const tell = wrong || `다달이 ${won(Math.round(month * 10000 / 100) * 100)}이에요.`;
  // 숫자를 쓰는 동안에는 읽지 않고, 멈춘 뒤에 한 번 알린다.
  const [heard, setHeard] = useState('');
  const first = useRef(tell);
  useEffect(() => { if (tell === first.current) return; first.current = ''; const t = setTimeout(() => setHeard(tell), 900); return () => clearTimeout(t); }, [tell]);
  const box = (key: string, label: string, unit: string, value: string, set: (v: string) => void) => <div className="ai-field"><label htmlFor={id + key}>{label}</label><span className="tw-unit"><input id={id + key} className="wc-input" inputMode="decimal" value={value} aria-describedby={`${id}e`} onChange={(e) => set(e.target.value.replace(/[^\d.]/g, ''))} /><span>{unit}</span></span></div>;
  return (
    <div className="wc ai">
      <AiHead title="다달이 얼마를 갚을까요?" sub="어림한 값이에요. 실제 조건은 은행에 물어보세요." />
      <div className="tw-pair">{box('c', '집값', '만원', cost, setCost)}{box('h', '가진 돈', '만원', have, setHave)}{!thumb && <>{box('r', '이자율 (해마다)', '%', rate, setRate)}<div className="ai-field"><label htmlFor={`${id}y`}>갚는 동안</label><select id={`${id}y`} className="ws-select" value={years} onChange={(e) => setYears(e.target.value)}>{['10', '20', '30'].map((y) => <option key={y} value={y}>{y}년</option>)}</select></div></>}</div>
      <div className="st-total" id={`${id}e`}>{wrong ? <p>{wrong}</p> : <><small>{josa(man(loan), '을/를')} 빌리면 다달이</small><strong>{won(Math.round(month * 10000 / 100) * 100)}</strong><small>이자율이 1%포인트 오르면 {won(Math.round(up * 10000 / 100) * 100)}</small></>}</div>
      <span className="wc-visually-hidden" role="status">{heard}</span>
      {!wrong && !thumb && <><div><h4>{years}년 동안 갚는 돈 {man(loan + interest)}</h4><div className="st-bar" aria-hidden="true"><i style={{ flexGrow: loan }} /><i data-soon="" style={{ flexGrow: interest }} /></div><dl className="sv-sum tw-gap"><div><dt>빌린 돈</dt><dd>{man(loan)}</dd></div><div><dt>이자</dt><dd>{man(interest)}</dd></div></dl></div>
        <p className="wc-muted">다달이 같은 돈을 갚는 방법으로 셈했어요. 세금·보증료·중개비는 넣지 않았어요. 이자율은 직접 쓴 값이에요.</p></>}
    </div>
  );
}

/* ── 이사에 드는 돈 ── */

const COSTS: { day: string; name: string; items: { id: string; name: string; cost: number; how?: string }[] }[] = [
  { day: '12월 28일', name: '계약하는 날', items: [{ id: 'c1', name: '계약금', cost: 100, how: '보증금 1,000만원의 10%' }] },
  { day: '1월 15일', name: '들어가는 날', items: [{ id: 'c2', name: '나머지 보증금', cost: 900 }, { id: 'c3', name: '중개비', cost: 26, how: '어림 · 중개사무소에 물어보세요' }, { id: 'c4', name: '이삿짐 차', cost: 45, how: '어림 · 1톤 차, 사다리 없음' }] },
  { day: '1월 말까지', name: '들어간 뒤', items: [{ id: 'c5', name: '첫 달 월세와 관리비', cost: 63 }, { id: 'c6', name: '커튼과 등', cost: 20, how: '어림' }] },
];

/** 돈이 필요한 날마다 더한다. 돌려받을 돈은 받는 날이 다르면 빼지 않는다. */
export function MovingCost({ thumb = false }: P = {}) {
  const [off, setOff] = useState<string[]>([]);
  /** 어림한 값을 내 값으로 고친 것. */
  const [mine, setMine] = useState<Record<string, string>>({});
  const [own, setOwn] = useState('1050');
  const [say, setSay] = useState('');
  const id = useId();
  const price = (i: { id: string; cost: number }) => (mine[i.id] ? Number(mine[i.id]) : i.cost);
  const sum = (g: (typeof COSTS)[number]) => g.items.reduce((a, i) => a + (off.includes(i.id) ? 0 : price(i)), 0);
  const total = COSTS.reduce((a, g) => a + sum(g), 0);
  // 지금 집의 보증금 500만원은 1월 20일에 돌려받으니, 그 뒤에 낼 돈에만 더한다.
  let left = Number(own);
  const lack = COSTS.map((g, n) => { if (n === 2) left += 500; left -= sum(g); return left < 0 ? -left : 0; });
  const first = lack.findIndex((l) => l > 0);
  return (
    <div className="wc ai">
      <AiHead title="이사에 드는 돈" sub="달빛빌라 301호 · 1월 15일에 들어가요" />
      {COSTS.slice(0, thumb ? 2 : 3).map((g) => <div key={g.day} className="ai-answer"><div className="tw-top"><div className="ai-grow"><h4>{g.day}</h4><small>{g.name}</small></div><strong className="tw-price">{man(sum(g))}</strong></div>
        <ul className="tw-checks">{g.items.map((i) => { const on = !off.includes(i.id); return <li key={i.id}><label><input type="checkbox" checked={on} onChange={() => { const next = on ? [...off, i.id] : off.filter((x) => x !== i.id); setOff(next); setSay(`모두 ${man(COSTS.reduce((a, c) => a + c.items.reduce((b, x) => b + (next.includes(x.id) ? 0 : price(x)), 0), 0))}이에요.`); }} /><span className="ai-grow">{i.name}{i.how && <small>{mine[i.id] ? `내가 쓴 값 · 어림은 ${man(i.cost)}` : i.how}</small>}</span><span className="sv-end" data-off={!on || undefined}>{on ? man(price(i)) : '안 들어요'}</span></label>{on && !thumb && i.how?.startsWith('어림') && <span className="tw-unit tw-mine"><input className="wc-input" inputMode="numeric" maxLength={5} aria-label={`${i.name} 내 값`} placeholder="내 값" value={mine[i.id] ?? ''} onChange={(e) => setMine({ ...mine, [i.id]: e.target.value.replace(/\D/g, '') })} /><span>만원</span></span>}</li>; })}</ul></div>)}
      <dl className="sv-sum"><div data-total=""><dt>모두 더한 값</dt><dd>{man(total)}</dd></div></dl>
      <div className="ai-field"><label htmlFor={`${id}o`}>지금 가진 돈</label><span className="tw-unit"><input id={`${id}o`} className="wc-input" inputMode="numeric" value={own} onChange={(e) => setOwn(e.target.value.replace(/\D/g, ''))} /><span>만원</span></span></div>
      <p className="ai-warn" role="status"><Icon name={!own ? 'info' : first < 0 ? 'check' : 'warning'} size={18} />{!own ? '가진 돈을 써 주세요. 그러면 모자라는 날을 알려 드려요.' : first < 0 ? '날마다 필요한 돈이 모자라지 않아요.' : `${COSTS[first].day}${COSTS[first].day.endsWith('까지') ? '' : '에'} ${josa(man(lack[first]), '이/가')} 모자라요. ${first < 2 ? '지금 집의 보증금 500만원은 1월 20일에 돌려받아서 넣지 않았어요.' : '1월 20일에 돌려받는 보증금 500만원을 넣어도 모자라요.'}`}</p>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 집 보러 가기 ── */

const WHEN = [{ day: '12월 26일 토요일', times: [['오전 11시', ''], ['오후 2시', '다른 분이 먼저 잡았어요'], ['오후 4시', '']] }, { day: '12월 27일 일요일', times: [['오후 1시', ''], ['오후 3시', '']] }];

/** 부탁한 것과 정해진 것을 나눠 쓴다. */
export function ViewingBooking({ thumb = false }: P = {}) {
  const [way, setWay] = useState('go');
  const [at, setAt] = useState('');
  const [step, setStep] = useState<'' | 'wait' | 'set'>('');
  const loan = useBorrow({ at, step }, (v) => { setAt(v.at); setStep(v.step); });
  const demo = useDemoState((s) => { if (s === 'moved') loan.lend({ at: '12월 26일 토요일 오후 4시', step: 'set' }); else loan.back(); });
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const over = demo.is('declined', 'past');
  const go = (s: typeof step, text = '') => { setStep(s); setAsk(false); setSay(text); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="볼 수 있는 때" title="집 보러 가기" />, error: <LoadError what="볼 수 있는 때를" heading="집 보러 가기" retry={demo.back} />, empty: <Message icon="home" title="이 집은 방금 계약됐어요" text="비슷한 집 3곳을 볼 수 있어요." action="비슷한 집 보기 (예시)" onAction={demo.back} />, failed: null }} more={{ declined: '거절됨', moved: '때가 바뀜', past: '지난 약속' }}>
      <div className="wc ai">
        <div className="ai-head"><div><h3 ref={title} tabIndex={-1}>{demo.is('declined') ? '이번에는 볼 수 없대요' : demo.is('past') ? '지난 약속이에요' : step === 'set' ? '약속이 정해졌어요' : step === 'wait' ? '답을 기다려요' : '집 보러 가기'}</h3><p className="wc-muted">달빛빌라 301호 · 새벽 중개사무소</p></div>{step && !over && <Mark state={step === 'set' ? 'ok' : 'warn'} icon={step === 'set' ? 'check' : 'schedule'}>{step === 'set' ? '정해짐' : '아직 정해지지 않음'}</Mark>}</div>
        {demo.is('failed') && <Notice title="보내지 못했어요" text="고른 때는 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); if (at) go('wait'); }} />}
        {demo.is('moved') && <Notice kind="info" title="중개사무소가 때를 바꿨어요" text="12월 26일 토요일 오전 11시에서 오후 4시로 바뀌었어요. 안 맞으면 다른 때를 골라 주세요." action="알겠어요" onAction={() => { demo.back(); setAt(at); go('set', '바뀐 때로 그대로 두었어요.'); }} />}
        {over ? <div className="ai-answer"><p>{demo.is('past') ? '12월 20일 일요일 오후 1시에 봤어요. 집 확인하기에 적은 것이 남아 있어요.' : '지금 사는 분이 12월 26일 오후 4시에 집을 비우지 못해요. 다른 때는 괜찮대요.'}</p><button className="wc-btn is-filled" onClick={() => { demo.back(); setAt(''); go('', '다른 때를 골라 주세요.'); }}>{demo.is('past') ? '한 번 더 보기' : '다른 때 고르기'}</button></div> : !step ? <>
          <fieldset className="ai-ways tw-tags"><legend className="wc-visually-hidden">보는 방법</legend>{[['go', '가서 보기'], ['video', '영상으로 보기']].map(([k, n]) => <label key={k} className="ai-chip" data-on={way === k || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}w`} checked={way === k} onChange={() => setWay(k)} />{n}</label>)}</fieldset>
          {WHEN.slice(0, thumb ? 1 : 2).map((d) => <fieldset key={d.day} className="sv-times"><legend>{d.day}</legend>{d.times.map(([t, why]) => { const v = `${d.day} ${t}`; return <label key={t} data-on={at === v || undefined} data-off={!!why || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}t`} checked={at === v} disabled={!!why} onChange={() => setAt(v)} /><b>{t}</b>{why && <small>{why}</small>}</label>; })}</fieldset>)}
          <p className="wc-muted">지금 사는 분이 있어서 정해진 뒤에는 바꾸기 어려워요. 정확한 주소는 약속이 정해지면 보여요.</p>
          <button className="wc-btn is-filled is-wide" disabled={!at} onClick={() => go('wait')}>{at ? `${at}로 부탁하기` : '때를 골라 주세요'}</button>
        </> : <div className="ai-answer"><dl className="ai-facts"><dt>언제</dt><dd>{at}</dd><dt>어떻게</dt><dd>{way === 'go' ? '가서 보기 · 30분쯤' : '영상으로 보기 · 15분쯤'}</dd><dt>어디서</dt><dd>{way === 'video' ? '약속 10분 전에 링크가 와요' : step === 'set' ? '새벽시 은하로 12길 7, 1층 문 앞' : '은하동 · 정확한 주소는 정해지면 보여요'}</dd></dl>
          {step === 'wait' && <p>보통 2시간 안에 답이 와요. 오면 알림을 보낼게요.</p>}
          {ask ? <div className="tw-stack" role="group" aria-label="약속 취소 확인"><p>약속을 취소할까요?</p><div className="wc-row"><button className="wc-btn is-outline" autoFocus onClick={() => setAsk(false)}>그대로 두기</button><button className="wc-btn is-outline sv-danger" onClick={() => { setAt(''); go('', '취소했어요. 중개사무소에도 알렸어요.'); }}>취소하기</button></div></div>
            : <div className="wc-row">{step === 'wait' && <button className="wc-btn is-outline" onClick={() => go('set')}>답이 온 뒤 보기 (예시)</button>}<button className="wc-btn is-outline" onClick={() => go('', '다른 때를 고르면 다시 부탁해요. 그 전까지 지금 약속은 그대로예요.')}>때 바꾸기</button><button className="wc-btn is-text" onClick={() => setAsk(true)}>{step === 'wait' ? '부탁 거두기' : '약속 취소'}</button></div>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 동네 살펴보기 ── */

/** 점수를 매기지 않고 걸리는 시간과 언제 떠난 것인지 쓴다. */
export function AreaInfo({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState([{ name: '일터', how: '지하철 · 평일 오전 8시에 떠날 때', min: 34 }]);
  const [name, setName] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const near: [IconName, string, string][] = [['storefront', '가게', '걸어서 4분 · 밤 11시까지'], ['local_hospital', '병원', '걸어서 9분'], ['park', '공원', '걸어서 6분'], ['directions_bus', '버스 정류장', '걸어서 2분 · 노선 3개']];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="동네 정보" title="은하동" />, error: <LoadError what="동네 정보를" heading="은하동" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="은하동" sub="달빛빌라에서 떠날 때" />
        <div><h4>내가 자주 가는 곳</h4>{mine.length === 0 ? <p className="ai-box">자주 가는 곳을 넣으면 걸리는 시간을 보여요.</p> : <ul className="tw-ways">{mine.map((p) => <li key={p.name}><div className="tw-top"><span className="ai-grow"><b>{p.name}</b><small>{p.how}</small></span><strong>{p.min}분</strong><button className="wc-icon-btn" aria-label={`${p.name} 지우기`} onClick={() => { setMine(mine.filter((x) => x !== p)); setSay(`${josa(p.name, '을/를')} 지웠어요.`); }}><Icon name="close" size={20} /></button></div><div className="ai-meter" aria-hidden="true"><i style={{ width: `${Math.min(100, (p.min / 60) * 100)}%` }} /></div></li>)}</ul>}
          {!thumb && <form className="ai-field" onSubmit={(e) => { e.preventDefault(); const n = name.trim(); if (!n) return; if (mine.some((x) => x.name === n)) { setSay(`${josa(n, '은/는')} 이미 있어요.`); return; } setMine([...mine, { name: n, how: '버스 · 평일 오전 8시에 떠날 때', min: 21 }]); setName(''); setSay(`${n}까지 21분이에요. (예시)`); }}><label htmlFor={id}>더할 곳</label><div className="tw-add"><input id={id} className="wc-input" value={name} maxLength={20} placeholder="예: 학교" onChange={(e) => setName(e.target.value)} /><button className="wc-btn is-tonal">더하기</button></div><span className="wc-muted">넣은 곳은 나만 볼 수 있어요.</span></form>}</div>
        <div><h4>걸어갈 수 있는 곳</h4><ul className="ai-list">{near.map(([i, n, t]) => <li key={n}><Icon name={i} size={22} /><span className="ai-grow"><b>{n}</b><small>{t}</small></span></li>)}</ul></div>
        {!thumb && <div className="ai-box"><h4>알아 둘 것</h4><ul className="tw-rules"><li>정류장에서 집까지 언덕이 있어요. 높이 12m쯤이에요.</li><li>큰길 쪽 창은 낮에 차 소리가 들려요.</li><li>밤길의 불빛은 아직 정보가 없어요.</li></ul><small>2026년 11월에 모은 정보예요.</small></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 계약 할 일 ── */

const DUTY: { step: string; items: { id: string; name: string; why: string; due: string; soon?: string; need?: string[] }[] }[] = [
  { step: '계약하기 전', items: [{ id: 'd1', name: '등기 서류 떼어 보기', why: '집주인이 맞는지와 빚이 있는지 알 수 있어요.', due: '12월 28일까지', soon: '5일 남음' }, { id: 'd2', name: '집주인 이름의 계좌인지 보기', why: '다른 사람에게 돈을 보내는 일을 막아요.', due: '돈을 보내기 바로 전' }] },
  { step: '들어가는 날', items: [{ id: 'd3', name: '집 상태 사진 남기기', why: '나갈 때 누가 고칠지 다투지 않게 해요.', due: '1월 15일' }, { id: 'd4', name: '나머지 돈 보내기', why: '두 가지를 확인한 뒤에 보내요.', due: '1월 15일', need: ['d1', 'd2'] }] },
  { step: '들어간 뒤', items: [{ id: 'd5', name: '전입신고 하기', why: '늦으면 보증금을 지키는 힘이 늦게 생겨요.', due: '들어간 날 바로' }, { id: 'd6', name: '임대차 신고 하기', why: '계약서를 함께 내면 확정일자도 받아요.', due: '1월 27일까지 · 계약하고 30일 안' }] },
];

/** 할 일마다 왜 하는지 한 줄로 쓴다. 앞의 일이 끝나야 하면 막고 까닭을 쓴다. */
export function LeaseSteps({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>([]);
  const [none, setNone] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const all = DUTY.flatMap((d) => d.items);
  const ended = (i: string) => done.includes(i) || none.includes(i);
  /** 앞의 일을 풀면 그 일을 기다리던 것도 함께 푼다. */
  const flip = (k: string, name: string, on: boolean) => {
    if (on) { setDone([...done, k]); setSay(`${josa(name, '을/를')} 끝냈어요.`); return; }
    const after = all.filter((i) => i.need?.includes(k) && done.includes(i.id));
    setDone(done.filter((x) => x !== k && !after.some((i) => i.id === x)));
    setSay(after.length ? `표시를 지웠어요. ${after[0].name}도 다시 해야 해요.` : '표시를 지웠어요.');
  };
  const now = DUTY.findIndex((d) => d.items.some((i) => !ended(i.id)));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="할 일" title="계약 할 일" />, error: <LoadError what="할 일을" heading="계약 할 일" retry={demo.back} />, offline: null }} more={{ late: '마감 지남' }}>
      <div className="wc ai">
        <AiHead title="계약 할 일" sub={now < 0 ? '모두 끝냈어요' : `${all.filter((i) => !ended(i.id)).length}개 남았어요 · 다음은 ${all.find((i) => !ended(i.id))!.name}`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="표시한 것은 기기에 적어 두었어요." />}
        <ol className="ai-steps tw-duty">{DUTY.slice(0, thumb ? 1 : 3).map((d, n) => <li key={d.step} data-state={now < 0 || n < now ? 'done' : n === now ? 'now' : undefined} aria-current={n === now ? 'step' : undefined}><i aria-hidden="true">{now < 0 || n < now ? <Icon name="check" size={16} /> : n + 1}</i><div className="ai-grow"><h4>{d.step}</h4><ul className="tw-checks">{d.items.map((i) => { const wait = i.need?.filter((x) => !ended(x)) ?? [], stop = wait.length > 0, late = demo.is('late') && i.id === 'd1' && !ended(i.id), skip = none.includes(i.id); return <li key={i.id}><label><input type="checkbox" disabled={stop || skip} checked={done.includes(i.id)} onChange={(e) => flip(i.id, i.name, e.target.checked)} /><span className="ai-grow"><b>{i.name}</b><small>{skip ? '나에게는 해당 없음' : stop ? '아래 두 가지를 먼저 확인해야 보낼 수 있어요' : i.why}</small>{!skip && <small>{late ? '12월 20일까지' : i.due}</small>}{!ended(i.id) && (late ? <Mark state="bad" icon="warning">3일 지남</Mark> : i.soon && <Mark state="warn" icon="schedule">{i.soon}</Mark>)}</span></label>{i.need && !done.includes(i.id) && <div className="ai-box tw-before"><h5>돈을 보내기 전에 볼 것</h5><ul>{i.need.map((x) => <li key={x}><Icon name={ended(x) ? 'check' : 'warning'} size={20} /><span><b>{all.find((y) => y.id === x)!.name}</b><small>{ended(x) ? '확인했어요' : '아직 확인하지 않았어요'}</small></span></li>)}</ul></div>}{i.id === 'd6' && !done.includes(i.id) && <button className="wc-btn is-text" onClick={() => { setNone(skip ? none.filter((x) => x !== i.id) : [...none, i.id]); setSay(skip ? '다시 할 일에 넣었어요.' : '해당 없음으로 바꿨어요.'); }}>{skip ? '다시 넣기' : '해당 없어요'}</button>}</li>; })}</ul></div></li>)}</ol>
        {!thumb && <p className="wc-muted">계약 내용에 따라 달라질 수 있어요. 법률 조언이 아니에요. 헷갈리면 주민센터나 전문가에게 물어보세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 집 확인하기 ── */

const LOOK = [
  { group: '물', items: [['w1', '물이 잘 나오는지', '세면대와 샤워기를 함께 1분 틀어 보세요'], ['w2', '물이 잘 빠지는지', '틀어 놓고 바닥에 고이는지 보세요']] },
  { group: '빛과 소리', items: [['l1', '낮에 밝은지', '불을 끄고 창 쪽을 보세요'], ['l2', '바깥 소리가 큰지', '창을 닫고 1분 동안 들어 보세요']] },
  { group: '잠금', items: [['k1', '문과 창이 잠기는지', '하나씩 잠가 보세요']] },
];

/** 못 본 것을 괜찮은 것으로 세지 않는다. */
export function HomeChecklist({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [got, setGot] = useState<Record<string, string>>({ w1: 'ok' });
  const [memo, setMemo] = useState<Record<string, string>>({});
  const [photo, setPhoto] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const all = LOOK.flatMap((g) => g.items);
  const n = (k: string) => all.filter(([i]) => got[i] === k).length;
  const word = (g: Record<string, string>) => `문제 ${all.filter(([i]) => g[i] === 'bad').length}개, 못 본 것 ${all.filter(([i]) => !g[i]).length}개`;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <AiHead title="달빛빌라 301호" sub={`괜찮음 ${n('ok')}개 · ${word(got)}`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷 없이 적고 있어요" text="기기에 저장했어요. 이어지면 보내요." />}
        {demo.is('failed') && <Notice title="사진을 올리지 못했어요" text="적은 것은 저장했어요. 사진은 기기에 있어요." action="다시 올리기" onAction={() => { demo.back(); setSay('사진을 다시 올렸어요. (예시)'); }} />}
        {LOOK.slice(0, thumb ? 1 : 3).map((g) => <div key={g.group}><h4>{g.group}</h4><div className="tw-stack">{g.items.map(([i, name, how]) => <fieldset key={i} className="ai-answer tw-ask" aria-describedby={`${id}${i}h`}><legend>{name}</legend><small id={`${id}${i}h`}>{how}</small>
          <div className="ai-ways">{[['ok', '괜찮음', 'check'], ['bad', '문제 있음', 'warning'], ['', '못 봄', 'remove']].map(([k, w, icon]) => <label key={k} className="ai-chip" data-on={(got[i] ?? '') === k || undefined}><input type="radio" className="wc-visually-hidden" name={id + i} checked={(got[i] ?? '') === k} onChange={() => { const next = { ...got, [i]: k }; setGot(next); setSay(word(next)); }} /><Icon name={icon as IconName} size={18} />{w}</label>)}</div>
          {got[i] === 'bad' && <div className="ai-field"><label htmlFor={`${id}${i}m`}>어떤 문제인가요?</label><input id={`${id}${i}m`} className="wc-input" value={memo[i] ?? ''} placeholder="예: 물이 약하게 나와요" onChange={(e) => setMemo({ ...memo, [i]: e.target.value })} /><button className="wc-btn is-outline" onClick={() => { setPhoto(photo.includes(i) ? photo.filter((x) => x !== i) : [...photo, i]); setSay(photo.includes(i) ? '사진을 뺐어요.' : '사진 1장을 넣었어요. (예시)'); }}><Icon name="photo_camera" size={18} />{photo.includes(i) ? '사진 1장 빼기' : '사진 남기기'}</button></div>}</fieldset>)}</div></div>)}
        {!thumb && all.every(([i]) => got[i]) && <div className="ai-box"><Mark state="ok" icon="check">모두 봤어요</Mark><p>12월 23일에 본 것으로 남겼어요. 나갈 때 이 기록과 견주어 볼 수 있어요.</p><button className="wc-btn is-outline" onClick={() => setSay('다른 집의 기록과 나란히 보여요. (예시)')}>다른 집과 견주기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

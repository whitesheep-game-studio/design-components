import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Chips, Field, Go, Head, Kv, Line, Off, comma, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Bar } from './office';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.27.0 원가 관리 8종.
 * 물건과 값은 지어낸 예시다. 모르는 돈을 0으로 치지 않고, 사람 이름으로 탓하지 않는다. 나누는 길과 장부 규칙은 회사가 정한다고 본다.
 */

type Box = HTMLInputElement & HTMLTextAreaElement;
const man = (n: number) => (n ? `${comma(Math.round(n / 10000))}만 원` : '0원');

/* ── 하나 만드는 값 ── */

/** 재료·일한 값·함께 쓴 돈을 가른다. 빠진 돈이 있으면 "적어도"라고 쓴다. */
export function UnitCost({ thumb = false, part = 2400, work = 900, shared = 1200000, price = 5200 }: P & { part?: number; work?: number; shared?: number; price?: number } = {}) {
  const [n, setN] = useState('1000');
  const demo = useDemoState((s) => setN(s === 'few' ? '500' : '1000'));
  const title = useRef<HTMLHeadingElement>(null);
  const miss = demo.is('miss'), made = num(n), each = made ? Math.round((miss ? shared - 300000 : shared) / made) : 0, sum = part + work + each, left = price - sum;
  const rows: [string, number, string][] = [['재료', part, '나무판, 손잡이, 칠'], ['일한 값', work, '한 개에 3분쯤'], ['함께 쓴 돈', each, `${won(miss ? shared - 300000 : shared)}을 ${comma(made)}개로 나눔`]];
  return (
    <States demo={demo} thumb={thumb} more={{ few: '적게 만듦', miss: '빠진 값' }} show={{ loading: <Loading what="원가" title="나무 쟁반 원가" shape="chart" />, offline: null, error: <LoadError what="원가를" heading="나무 쟁반 원가" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="나무 쟁반, 12월 값" title={made ? `하나에 ${miss ? '적어도 ' : ''}${won(sum)}` : '만든 수를 넣어 주세요'} big sub={made ? (left < 0 ? `${won(price)}에 팔면 하나마다 ${won(-left)} 모자라요` : `${won(price)}에 팔면 하나에 ${miss ? '많아야 ' : ''}${won(left)} 남아요`) : '수를 알아야 함께 쓴 돈을 나눠요'} />
        <Off demo={demo} text="아까 받은 값으로 셈했어요." />
        {miss && <Notice title="전기 값이 아직 없어요" text="1월 5일에 들어와요. 0원으로 치지 않아서 진짜 값은 더 커요." />}
        {made > 0 && <><Bar parts={rows.map((r) => r[1])} all={Math.max(sum, price)} mark={price} /><ul className="ai-list">{rows.map(([a, v, t], i) => <li key={a}><span className="of-key" data-k={i} aria-hidden="true" /><span className="ai-grow"><b>{a}</b><small>{t}</small></span><b>{won(v)}</b></li>)}</ul></>}
        {!thumb && <><Field label="만든 수" unit="개" value={n} onChange={(v) => setN(v.replace(/\D/g, ''))} hint="많이 만들수록 함께 쓴 돈이 하나에 적게 들어가요" /><p className="wc-muted">재료값은 12월에 산 값의 가운데예요. 일한 값은 어림이에요.</p></>}
        <Say thumb={thumb}>{''}</Say>
      </div>
    </States>
  );
}

/* ── 계획과 다른 까닭 ── */

type Var = { id: string; name: string; unit: string; p0: number; q0: number; p1: number; q1: number };
const VARS: Var[] = [{ id: 'a', name: '나무판', unit: '장', p0: 4000, q0: 500, p1: 4400, q1: 520 }, { id: 'b', name: '칠', unit: '통', p0: 9000, q0: 40, p1: 9000, q1: 36 }, { id: 'c', name: '손잡이', unit: '개', p0: 1200, q0: 1000, p1: 1200, q1: 1000 }];
const sign = (n: number) => (n > 0 ? `${won(n)} 더 듦` : n < 0 ? `${won(-n)} 덜 듦` : '같음');

/** 차이를 값과 양으로 가른다. 큰 것부터 쓰고 덜 든 것도 까닭을 본다. 까닭은 사람이 적는다. */
export function CostVariance({ thumb = false }: P = {}) {
  const [why, setWhy] = useState<Record<string, string>>({});
  const [open, setOpen] = useState('a');
  const demo = useDemoState((s) => { setWhy(['why', 'failed'].includes(s) ? { a: '나무 값이 올랐고, 젖은 판 20장을 버렸어요' } : {}); setOpen('a'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const list = VARS.map((v) => (demo.is('less') && v.id === 'a' ? { ...v, p1: 3900, q1: 500 } : v)).map((v) => ({ ...v, price: (v.p1 - v.p0) * v.q1, much: (v.q1 - v.q0) * v.p0 })).map((v) => ({ ...v, all: v.price + v.much })).sort((a, b) => Math.abs(b.all) - Math.abs(a.all));
  const sum = list.reduce((n, v) => n + v.all, 0), off = list.filter((v) => v.all), blank = off.filter((v) => !why[v.id]?.trim()).length;
  return (
    <States demo={demo} thumb={thumb} more={{ less: '덜 듦', why: '까닭 적음' }} show={{ loading: <Loading what="원가" title="12월 원가" />, empty: <Message heading="12월 원가" icon="query_stats" title="견줄 계획이 없어요" text="1월부터는 계획을 먼저 넣으면 여기에서 견줄 수 있어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 재료, 계획과 견줌" title={sum > 0 ? `${won(sum)} 더 들었어요` : `${won(-sum)} 덜 들었어요`} big sub={send.done ? '적은 까닭을 저장했어요' : blank ? `까닭을 안 적은 것이 ${blank}개 있어요` : '까닭을 다 적었어요'} />
        <Off demo={demo} text="적은 까닭은 기기에 남아요. 이어지면 저장할 수 있어요." />
        <ul className="of-beds">{off.slice(0, thumb ? 1 : undefined).map((v) => <li key={v.id}><div className="dk-top"><h4>{v.name}</h4><Mark state={v.all > 0 ? 'bad' : 'ok'} icon={v.all > 0 ? 'arrow_upward' : 'arrow_downward'}>{sign(v.all)}</Mark></div>
          <Kv rows={[['값이 달라서', sign(v.price)], ['쓴 양이 달라서', sign(v.much)]]} />
          {!thumb && <><button className="wc-btn is-text" aria-expanded={open === v.id} aria-label={`${v.name}, ${open === v.id ? '접기' : '셈과 까닭 보기'}`} onClick={() => setOpen(open === v.id ? '' : v.id)}>{open === v.id ? '접기' : '셈과 까닭 보기'}</button>{open === v.id && <><p className="wc-muted">계획 {won(v.p0)} × {comma(v.q0)}{v.unit}, 실제 {won(v.p1)} × {comma(v.q1)}{v.unit}</p><Field label={`${josa(v.name, '이/가')} 왜 달랐나요?`} rows={2} value={why[v.id] ?? ''} onChange={(t) => { setWhy({ ...why, [v.id]: t }); send.reset(); }} hint="일어난 일을 써요. 사람 이름은 쓰지 마세요" /></>}</>}</li>)}</ul>
        {!thumb && <><p className="wc-muted">{josa(list.filter((v) => !v.all).map((v) => v.name).join(', '), '은/는')} 계획과 같아요. 화면이 까닭을 짐작하지 않아요.</p>{send.failed && <Notice title="저장하지 못했어요" text="적은 까닭은 그대로 있어요." />}{!send.done && <Go send={send} demo={demo} label="까닭 저장하기" busy="저장하는 중" again="다시 저장하기" off={blank === off.length} onGo={() => send.go()} />}</>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 들어가는 재료 ── */

type Part = { id: string; name: string; unit: string; each: number; loss: number; stock: number; sub?: string; parts?: [string, string][] };
const PARTS: Part[] = [{ id: 'a', name: '나무판', unit: '장', each: 2, loss: 5, stock: 180, sub: '참나무판 60장' }, { id: 'b', name: '손잡이', unit: '개', each: 1, loss: 0, stock: 500 }, { id: 'c', name: '서랍 묶음', unit: '개', each: 2, loss: 0, stock: 240, parts: [['옆판', '2장'], ['바닥판', '1장'], ['못', '8개']] }];

/** 만들 수를 바꾸면 양이 바뀐다. 버리는 만큼을 따로 쓴다. 고치면 새 판이 된다. */
export function BillOfMaterials({ thumb = false }: P = {}) {
  const [n, setN] = useState('100');
  const [open, setOpen] = useState(false);
  const [swap, setSwap] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setN(s === 'enough' ? '80' : '100'); setOpen(s === 'open'); setSwap(s === 'swap'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const made = num(n), need = (p: Part) => Math.ceil((made * p.each * (100 + p.loss)) / 100), has = (p: Part) => p.stock + (swap && p.sub ? 60 : 0);
  const can = Math.min(...PARTS.map((p) => Math.floor((has(p) * 100) / (p.each * (100 + p.loss))))), short = PARTS.filter((p) => need(p) > has(p));
  return (
    <States demo={demo} thumb={thumb} more={{ enough: '모자라지 않음', open: '묶음 펼침', swap: '대신 씀' }} show={{ loading: <Loading what="재료" title="서랍장 재료" />, offline: null, error: <LoadError what="재료를" heading="서랍장 재료" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="서랍장, 재료 4판" title={!made ? '만들 수를 넣어 주세요' : short.length ? `지금은 ${comma(can)}개까지 만들 수 있어요` : `${comma(made)}개를 만들 수 있어요`} sub={!made ? '수를 넣으면 재료를 셈해요' : short.length ? `${josa(short.map((p) => p.name).join(', '), '이/가')} 모자라요` : '모자란 재료가 없어요'} />
        <Off demo={demo} text="재고는 아까 받은 수예요." />
        <Field label="만들 수" unit="개" value={n} onChange={(v) => setN(v.replace(/\D/g, ''))} />
        <ul className="ai-list">{PARTS.slice(0, thumb ? 2 : undefined).map((p) => { const lack = need(p) - has(p); return <li key={p.id} className="lv-wrap"><span className="ai-grow"><b>{p.name} {comma(need(p))}{p.unit}</b><small>하나에 {p.each}{p.unit}{p.loss > 0 && `, 버리는 것 ${p.loss}% 넣음`} · 있는 것 {comma(has(p))}{p.unit}</small>{lack > 0 && <Mark state="bad" icon="error">{`${comma(lack)}${p.unit} 모자라요`}</Mark>}</span>
          {!thumb && p.parts && <button className="wc-btn is-text" aria-expanded={open} aria-label={`${p.name} ${open ? '접기' : '펼치기'}`} onClick={() => setOpen(!open)}>{open ? '접기' : '펼치기'}</button>}
          {p.parts && open && <ul className="of-parts">{p.parts.map(([a, b]) => <li key={a}><span>{a}</span><span>묶음마다 {b}</span></li>)}</ul>}
          {!thumb && p.sub && (lack > 0 || swap) && <button className="wc-btn is-outline" aria-pressed={swap} onClick={() => { setSwap(!swap); setSay(swap ? '나무판만 써요.' : `${josa(p.sub!, '을/를')} 함께 써요. 색이 조금 달라요.`); }}>{swap ? '대신 쓰지 않기' : `${p.sub} 대신 쓰기`}</button>}</li>; })}</ul>
        {!thumb && <><p className="wc-muted">대신 쓸 것은 미리 정해 둔 것만 보여요. 재료를 고치면 5판이 되고, 만들기 시작한 것은 4판을 따라요.</p><button className="wc-btn is-outline tw-start" onClick={() => setSay('5판을 새로 써요. 4판은 그대로 남아요. (예시)')}><Icon name="edit" size={18} />재료 고치기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 쓴 돈 나누기 ── */

const GOODS = [{ name: '서랍장', time: 60, n: 200, part: 500 }, { name: '의자', time: 30, n: 500, part: 200 }, { name: '쟁반', time: 10, n: 300, part: 100 }];
const BY = [['time', '일한 시간', '기계와 전기처럼 오래 쓸수록 드는 돈에 어울려요'], ['n', '만든 수', '포장처럼 하나마다 비슷하게 드는 돈에 어울려요'], ['part', '재료값', '창고처럼 비싼 재료일수록 드는 돈에 어울려요']] as const;

/** 나누는 길마다 몫을 바로 보인다. 합은 늘 같다. 길을 바꾸면 까닭을 남긴다. */
export function OverheadSplit({ thumb = false, all = 3000000 }: P & { all?: number } = {}) {
  const [by, setBy] = useState<'time' | 'n' | 'part'>('time');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setBy(['new', 'failed'].includes(s) ? 'n' : 'time'); setWhy(s === 'failed' ? '포장 돈이 가장 커졌어요' : ''); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const share = (k: 'time' | 'n' | 'part') => { const t = GOODS.reduce((s, g) => s + g[k], 0), r = GOODS.map((g) => Math.floor((all * g[k]) / t)); r[r.length - 1] += all - r.reduce((a, b) => a + b, 0); return r; };
  const now = share(by), was = share('time'), way = BY.find(([k]) => k === by)!, changed = by !== 'time';
  const go = () => { if (!why.trim()) { setBad(true); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ new: '길을 바꿈' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월에 함께 쓴 돈" title={won(all)} big sub={send.done ? `1월부터 ${josa(way[1], '으로/로')} 나눠요` : '전기, 임대료, 기계 고친 값이에요'} />
        <Off demo={demo} text="셈은 볼 수 있어요. 이어지면 바꿀 수 있어요." />
        {!send.done && <Chips legend="무엇으로 나눌까요?" all={BY.map((b) => b[1])} on={[way[1]]} onPick={(v) => { setBy(BY.find((b) => b[1] === v)![0]); setBad(false); }} />}
        {!send.done && <p className="wc-muted">{way[2]}</p>}
        <ul className="of-mline">{GOODS.map((g, i) => <li key={g.name}><div className="dk-top"><b>{g.name}</b><b>{won(now[i])}</b></div><Bar parts={[now[i]]} all={all} /><small>하나에 {won(Math.round(now[i] / g.n))}{changed && now[i] !== was[i] && `. 지금보다 ${won(Math.abs(now[i] - was[i]))} ${now[i] > was[i] ? '많아요' : '적어요'}`}</small></li>)}</ul>
        <Kv rows={[['모두 더하면', <b key="s">{won(now.reduce((a, b) => a + b, 0))}</b>]]} />
        {!thumb && !send.done && changed && <><Line icon="info">길을 바꾸면 지난달과 그대로 견줄 수 없어요. 1월부터 바뀌어요</Line><Field label="왜 바꾸나요?" rows={2} at={box} value={why} onChange={(v) => { setWhy(v); setBad(false); }} err={bad && '까닭을 써 주세요. 장부에 함께 남아요'} />{send.failed && <Notice title="바꾸지 못했어요" text="적은 까닭은 그대로 있어요." />}<Go send={send} demo={demo} label="1월부터 이렇게 나누기" busy="바꾸는 중" again="다시 바꾸기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 몇 개부터 남나 ── */

/** 남기 시작하는 수를 크게 쓴다. 하나 팔아 남는 돈이 없으면 몇 개를 팔아도 안 된다고 쓴다. */
export function BreakEven({ thumb = false, sold = 1700 }: P & { sold?: number } = {}) {
  const base = { fixed: '3000000', price: '5200', each: '3700' };
  const [v, setV] = useState(base);
  const demo = useDemoState((s) => setV(s === 'never' ? { ...base, price: '3500' } : s === 'above' ? { ...base, price: '5700' } : base));
  const title = useRef<HTMLHeadingElement>(null);
  const f = num(v.fixed), p = num(v.price), e = num(v.each), one = p - e, blank = !v.price || !v.each || !v.fixed, need = one > 0 ? Math.ceil(f / one) : 0, tried = JSON.stringify(v) !== JSON.stringify(base), gap = need - sold;
  const set = (k: keyof typeof base) => (x: string) => setV({ ...v, [k]: x.replace(/\D/g, '') });
  return (
    <States demo={demo} thumb={thumb} more={{ above: '이미 남음', never: '남지 않음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="나무 쟁반, 한 달" title={blank ? '세 칸을 모두 넣어 주세요' : one <= 0 ? '몇 개를 팔아도 남지 않아요' : `${comma(need)}개부터 남아요`} big sub={blank ? '비어 있으면 셈하지 않아요' : one <= 0 ? `하나 팔 때마다 ${one ? `${won(-one)} 모자라요` : '남는 돈이 없어요'}` : `하나 팔면 ${won(one)}이 남아요`} />
        <Off demo={demo} text="셈은 그대로 할 수 있어요." />
        {!blank && one > 0 && <div className="of-meter"><p><b>지금 한 달에 파는 수</b><span>{comma(sold)}개</span></p><Bar parts={[sold]} all={Math.max(need, sold) * 1.1} mark={need} /><p>{gap > 0 ? `${comma(gap)}개를 더 팔아야 해요` : `${comma(-gap)}개 넘게 팔고 있어요. 한 달에 ${won(-gap * one + (need * one - f))} 남아요`}</p></div>}
        {!thumb && <><Field label="늘 드는 돈, 한 달" unit="원" value={v.fixed && comma(f)} onChange={set('fixed')} hint="임대료, 월급처럼 안 팔아도 드는 돈" /><Field label="하나 파는 값" unit="원" value={v.price && comma(p)} onChange={set('price')} /><Field label="하나에 드는 값" unit="원" value={v.each && comma(e)} onChange={set('each')} hint="재료, 포장처럼 팔수록 드는 돈" />
          {tried && <div className="wc-row"><span className="ai-grow"><Icon name="info" size={18} /> 바꿔 본 값이에요. 진짜 값은 그대로예요</span><button className="wc-btn is-outline" onClick={() => { setV(base); see(title); }}>처음 값으로</button></div>}<p className="wc-muted">만든 것이 다 팔릴 때의 셈이에요.</p></>}
        <Say thumb={thumb}>{''}</Say>
      </div>
    </States>
  );
}

/* ── 물건마다 남는 돈 ── */

const ITEMS: { name: string; sale: number; cost: number | null }[] = [{ name: '서랍장', sale: 42000000, cost: 33600000 }, { name: '의자', sale: 28000000, cost: 24500000 }, { name: '나무 쟁반', sale: 8800000, cost: 5500000 }, { name: '선반', sale: 6000000, cost: 6900000 }, { name: '새 화분', sale: 3200000, cost: null }];

/** 남은 돈과 비율을 함께 쓴다. 원가를 모르면 0으로 치지 않고 따로 모은다. */
export function ItemMargin({ thumb = false }: P = {}) {
  const [by, setBy] = useState('남은 돈');
  const [open, setOpen] = useState('');
  const demo = useDemoState((s) => { setBy(s === 'rate' ? '비율' : '남은 돈'); setOpen(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const known = ITEMS.filter((x) => x.cost !== null).map((x) => ({ ...x, cost: x.cost!, left: x.sale - x.cost!, rate: Math.round(((x.sale - x.cost!) / x.sale) * 1000) / 10 })).sort((a, b) => (by === '비율' ? b.rate - a.rate : b.left - a.left)), dark = ITEMS.filter((x) => x.cost === null), loss = known.filter((x) => x.left < 0), top = Math.max(...known.map((x) => x.sale));
  return (
    <States demo={demo} thumb={thumb} more={{ rate: '비율 차례' }} show={{ loading: <Loading what="물건" title="물건마다 남는 돈" shape="chart" />, empty: <Message heading="물건마다 남는 돈" icon="query_stats" title="판 물건이 없어요" text="판 기록이 생기면 여기에서 견줄 수 있어요." />, offline: null, error: <LoadError what="물건을" heading="물건마다 남는 돈" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="12월에 판 물건 5가지" title={loss.length ? `${josa(loss[0].name, '은/는')} 팔수록 모자라요` : '모자라는 물건이 없어요'} sub={`원가를 아는 ${known.length}가지에서 ${man(known.reduce((n, x) => n + x.left, 0))} 남았어요`} />
        <Off demo={demo} text="아까 받은 기록이에요." />
        <Chips legend="차례" all={['남은 돈', '비율']} on={[by]} onPick={setBy} />
        <ol className="of-mline">{known.slice(0, thumb ? 2 : undefined).map((x) => <li key={x.name}><div className="dk-top"><b>{x.name}</b><b className={x.left < 0 ? 'cr-warn' : undefined}>{x.left < 0 ? `${man(-x.left)} 모자라요` : man(x.left)}</b></div><Bar parts={x.left < 0 ? [x.sale] : [x.cost, x.left]} all={top} over={x.left < 0} /><small>{man(x.sale)} 팔았어요 · {x.left < 0 ? `판 돈의 ${-x.rate}%만큼 더 들었어요` : `판 돈의 ${x.rate}%가 남아요`}</small>
          {!thumb && <button className="wc-btn is-text tw-start" aria-expanded={open === x.name} aria-label={`${x.name}, ${open === x.name ? '접기' : '자세히'}`} onClick={() => setOpen(open === x.name ? '' : x.name)}>{open === x.name ? '접기' : '자세히'}</button>}{open === x.name && <Kv rows={[['판 돈', won(x.sale)], ['들인 돈', won(x.cost)], ['남은 돈', x.left < 0 ? `${won(-x.left)} 모자람` : won(x.left)]]} />}</li>)}</ol>
        {!thumb && <><div><h4>원가를 아직 몰라요</h4><ul className="ai-list">{dark.map((x) => <li key={x.name}><span className="ai-grow"><b>{x.name}</b><small>{man(x.sale)} 팔았어요. 재료값을 넣으면 셈할 수 있어요</small></span></li>)}</ul></div><p className="wc-muted">막대의 진한 곳은 들인 돈, 빗금은 남은 돈이에요. 남는 돈이 적어도 다른 물건을 함께 사게 하는 것이 있어요.</p></>}
        <Say thumb={thumb}>{by === '비율' ? '비율이 큰 차례로 보여요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 값이 오르면 ── */

/** 처음 값과 바뀐 뒤를 나란히 둔다. 오를지 말하지 않는다. 바꿔 본 값은 진짜 값에 들어가지 않는다. */
export function CostScenario({ thumb = false, part = 2400, work = 900, shared = 1200, price = 5200, month = 1000 }: P & { part?: number; work?: number; shared?: number; price?: number; month?: number } = {}) {
  const [a, setA] = useState(10);
  const [b, setB] = useState(0);
  const demo = useDemoState((s) => { setA(s === 'loss' ? 30 : s === 'less' ? -10 : 10); setB(s === 'loss' || s === 'two' ? 10 : 0); });
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const was = part + work + shared, now = Math.round(part * (1 + a / 100)) + Math.round(work * (1 + b / 100)) + shared, gap = now - was, left = price - now;
  const say = (n: number) => (n > 0 ? `${n}% 오름` : n < 0 ? `${-n}% 내림` : '그대로');
  const Row = ({ k, name, v, set }: { k: string; name: string; v: number; set: (n: number) => void }) => <div className="dk-range"><label htmlFor={`${id}${k}`}>{name}: {say(v)}</label><input id={`${id}${k}`} type="range" min={-30} max={30} step={1} value={v} aria-valuetext={say(v)} onChange={(e) => set(Number(e.target.value))} /><span className="lv-acts"><button className="wc-icon-btn" aria-label={`${name} 1% 내리기`} disabled={v <= -30} onClick={() => set(v - 1)}><Icon name="remove" size={20} /></button><button className="wc-icon-btn" aria-label={`${name} 1% 올리기`} disabled={v >= 30} onClick={() => set(v + 1)}><Icon name="add" size={20} /></button></span></div>;
  return (
    <States demo={demo} thumb={thumb} more={{ two: '둘 다 바꿈', loss: '모자람', less: '내림' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="나무 쟁반, 바꿔 보기" title={!gap ? '처음 값과 같아요' : `하나에 ${won(Math.abs(gap))} ${gap > 0 ? '더 들어요' : '덜 들어요'}`} big sub={!gap ? '아래에서 바꿔 보세요' : `한 달에 ${comma(month)}개면 ${won(Math.abs(gap) * month)}이에요`} />
        <Off demo={demo} text="셈은 그대로 할 수 있어요." />
        {Row({ k: 'a', name: '재료값', v: a, set: setA })}{!thumb && Row({ k: 'b', name: '일한 값', v: b, set: setB })}
        <table className="of-table"><thead><tr><td /><th scope="col">처음</th><th scope="col">바뀐 뒤</th></tr></thead><tbody><tr><th scope="row">하나에 드는 값</th><td>{won(was)}</td><td><b>{won(now)}</b></td></tr><tr><th scope="row">남는 돈</th><td>{won(price - was)}</td><td data-bad={left < 0 ? '' : undefined}><b>{left < 0 ? `${won(-left)} 모자람` : won(left)}</b></td></tr></tbody></table>
        {!thumb && <>{gap > 0 && <Line icon="sell">지금처럼 {won(price - was)}을 남기려면 {won(price + gap)}에 팔아야 해요</Line>}{left < 0 && <Notice title="팔수록 모자라요" text={`지금 파는 값은 ${won(price)}이에요.`} />}
          <p className="wc-muted">진짜로 오를지는 여기서 알 수 없어요. 바꿔 본 값은 저장한 원가에 들어가지 않아요.</p>{(a !== 0 || b !== 0) && <button className="wc-btn is-outline tw-start" onClick={() => { setA(0); setB(0); see(title); }}>처음으로</button>}</>}
        <Say thumb={thumb}>{''}</Say>
      </div>
    </States>
  );
}

/* ── 이번 달 마감 ── */

const TASKS = [{ id: 'a', name: '재고 세기', who: '창고팀', must: true }, { id: 'b', name: '택배비 청구서 넣기', who: '물류팀', must: true, stuck: '청구서가 아직 안 왔어요. 1월 4일에 온대요' }, { id: 'c', name: '함께 쓴 돈 나누기', who: '회계팀', must: true }, { id: 'd', name: '까닭 적기', who: '생산팀', must: false }];

/** 막힌 것과 까닭을 먼저 쓴다. 닫기 전에 무엇을 못 고치는지 알리고, 다시 열려면 까닭을 남긴다. */
export function MonthClose({ thumb = false }: P = {}) {
  const [done, setDone] = useState<string[]>(['a']);
  const [ask, setAsk] = useState(false);
  const [open, setOpen] = useState(false);
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const [shut, setShut] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setDone(['ready', 'closed', 'failed'].includes(s) ? ['a', 'b', 'c'] : ['a']); setAsk(false); setOpen(false); setWhy(''); setBad(false); setShut(s === 'closed'); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const left = TASKS.filter((t) => t.must && !done.includes(t.id)), late = TASKS.filter((t) => !t.must && !done.includes(t.id));
  const sorted = [...TASKS].sort((p, q) => Number(done.includes(p.id)) - Number(done.includes(q.id)) || Number(!!q.stuck) - Number(!!p.stuck));
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '닫을 수 있음', closed: '닫음' }} show={{ loading: <Loading what="마감" title="12월 마감" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={shut ? '12월을 닫았어요' : left.length ? `닫기 전에 할 일이 ${left.length}개 있어요` : '12월을 닫을 수 있어요'} sub={shut ? '1월 5일 오후 4시, 이강 님이 닫음. 이제 12월 값은 볼 수만 있어요' : left.length ? '꼭 해야 하는 것만 세었어요' : late.length ? `${josa(late.map((t) => t.name).join(', '), '은/는')} 닫은 뒤에 해도 돼요` : '모두 했어요'} />
        <Off demo={demo} text="아까 받은 내용이에요. 이어지면 닫을 수 있어요." />
        {!shut && <ul className="of-beds">{sorted.slice(0, thumb ? 2 : undefined).map((t) => { const ok = done.includes(t.id); return <li key={t.id}><div className="dk-top"><h4>{t.name}</h4><Mark state={ok ? 'ok' : t.stuck ? 'bad' : undefined} icon={ok ? 'check' : t.stuck ? 'block' : undefined}>{ok ? '했어요' : t.stuck ? '막힘' : t.must ? '아직' : '나중에 해도 돼요'}</Mark></div>{t.stuck && !ok && <p>{t.stuck}</p>}<p className="wc-muted">{t.who}</p>{!thumb && <button className="wc-btn is-text" disabled={demo.is('offline')} aria-label={`${t.name}, ${ok ? '아직으로 되돌리기' : '했어요'}`} onClick={() => { setDone(ok ? done.filter((x) => x !== t.id) : [...done, t.id]); setSay(ok ? `${t.name}, 아직으로 되돌렸어요.` : `${t.name}, 했다고 적었어요.`); see(title); }}>{ok ? '되돌리기' : '했어요'}</button>}</li>; })}</ul>}
        {!thumb && !shut && <>{send.failed && <Notice title="닫지 못했어요" text="12월은 아직 열려 있어요." />}{left.length > 0 && <p className="wc-muted" id="mc-why">{josa(left.map((t) => t.name).join(', '), '이/가')} 끝나야 닫을 수 있어요.</p>}<Go send={send} demo={demo} label="12월 닫기" busy="닫는 중" again="다시 닫기" off={left.length > 0} onGo={() => setAsk(true)} /></>}
        {!thumb && shut && (open ? <div className="ai-box fa-form"><Field label="왜 다시 여나요?" rows={2} at={box} value={why} onChange={(v) => { setWhy(v); setBad(false); }} err={bad && '까닭을 써야 열 수 있어요'} hint="누가 언제 왜 열었는지 남아요" /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { if (!why.trim()) { setBad(true); box.current?.focus(); return; } setShut(false); setOpen(false); send.reset(); setSay('12월을 다시 열었어요. 까닭이 남았어요.'); see(title); }}>다시 열기</button><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div> : <button className="wc-btn is-outline tw-start" onClick={() => { setOpen(true); see(box); }}><Icon name="lock_open" size={18} />다시 열기</button>)}
        {ask && <Ask title="12월을 닫을까요?" yes="닫기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); send.go(() => { setShut(true); send.reset(); }); }}><p>닫으면 12월에 산 것, 쓴 돈, 재고를 고칠 수 없어요. 고치려면 까닭을 쓰고 다시 열어야 해요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '닫는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

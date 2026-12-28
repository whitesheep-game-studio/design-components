import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Meter, Sel, pct } from './club';
import { Choose } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, comma, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './nest.css';

/*
 * WSDS 1.30.0 투자 8종.
 * 종목과 돈은 지어낸 예시다. 사라거나 팔라고 하지 않고, 잃을 수 있음을 버는 것과 같은 크기로 쓴다. 드는 돈과 장이 열리는 때는 앱이 넘긴다.
 */

const NAME = '가나전자', NOW = 52000;

/* ── 주식 주문하기 ── */

/** 내기 전에 한 줄로 다시 읽어 준다. 낸 것과 이뤄진 것을 가르고, 지금 값과 많이 다르면 잘못 넣었는지 묻는다. */
export function StockOrder({ thumb = false, cash = 800000, tick = 100, rate = 0.0015, have = 12 }: P & { /** 살 수 있는 돈 */ cash?: number; /** 값을 넣는 단위 */ tick?: number; /** 드는 돈의 비율 */ rate?: number; /** 가진 주식 */ have?: number } = {}) {
  const [side, setSide] = useState('buy');
  const [qty, setQty] = useState('10');
  const [how, setHow] = useState('limit');
  const [price, setPrice] = useState(String(NOW));
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const [gone, setGone] = useState(false);
  const demo = useDemoState((s) => { setSide(s === 'sell' ? 'sell' : 'buy'); setQty(s === 'short' ? '20' : '10'); setHow('limit'); setPrice(String(s === 'far' ? 5200 : NOW)); setBad(''); setSure(false); setGone(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const buy = side === 'buy', n = num(qty), at = how === 'limit' ? num(price) : NOW, sum = n * at, fee = Math.round(sum * rate), all = buy ? sum + fee : sum - fee, far = how === 'limit' && at > 0 && Math.abs(at - NOW) / NOW > 0.1, part = demo.is('part'), closed = demo.is('closed'), word = buy ? '사요' : '팔아요', sent = send.done || part;
  const go = () => { const m = !n ? 'n' : !buy && n > have ? 'have' : how === 'limit' && (!at || at % tick) ? 'p' : buy && all > cash ? 'cash' : ''; setBad(m); if (m) (m === 'p' ? b : a).current?.focus(); else setSure(true); };
  return (
    <States demo={demo} thumb={thumb} more={{ sell: '팔기', short: '돈이 모자람', far: '값이 많이 다름', closed: '장이 닫힘', part: '일부만 이뤄짐' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${NAME}, 지금 ${won(NOW)} (오전 10시 12분)`} title={gone ? '남은 주문을 거뒀어요' : part ? `10주 가운데 4주를 샀어요` : send.done ? '주문을 냈어요. 아직 이뤄지지 않았어요' : n ? `${n}주를 ${word}` : `몇 주를 ${buy ? '살까요' : '팔까요'}?`} big={!sent} sub={gone ? '이뤄진 4주는 그대로 있어요' : part ? '나머지 6주는 값이 맞으면 이뤄져요' : send.done ? closed ? '내일 오전 9시에 들어가요. 그 전에는 거둘 수 있어요' : '이뤄지면 알려 드려요' : n && at ? `드는 돈까지 ${won(all)}${how === 'limit' ? '' : '쯤'}` : buy ? `살 수 있는 돈 ${won(cash)}` : `가진 주식 ${have}주`} />
        <Off demo={demo} text="적은 것은 남아요. 이어져야 주문할 수 있어요." />
        {closed && !sent && <Notice kind="info" title="지금은 장이 닫혔어요" text="내면 내일 오전 9시에 들어가요. 그때 값은 지금과 다를 수 있어요." />}
        {!thumb && !sent && <>
          <Choose legend="무엇을 할까요?" on={side} onPick={(k) => { setSide(k); setBad(''); }} ways={[{ k: 'buy', title: '사기' }, { k: 'sell', title: '팔기', note: `가진 주식 ${have}주` }]} />
          <Field label="몇 주" unit="주" at={a} value={qty} onChange={(v) => { setQty(v); setBad(''); }} err={bad === 'n' ? '몇 주인지 넣어 주세요' : bad === 'have' ? `가진 것은 ${have}주예요` : bad === 'cash' && `${won(all - cash)}이 모자라요. ${Math.floor(cash / (at * (1 + rate)))}주까지 살 수 있어요`} />
          <Choose legend="값은 어떻게 정할까요?" on={how} onPick={(k) => { setHow(k); setBad(''); }} ways={[{ k: 'limit', title: '내가 정한 값에', note: '그 값이 안 되면 이뤄지지 않아요' }, { k: 'market', title: '지금 되는 값에', note: '바로 이뤄지지만 보던 값과 다를 수 있어요' }]} />
          {how === 'limit' && <Field label={`한 주에 얼마 (${won(tick)}씩)`} unit="원" at={b} value={price} onChange={(v) => { setPrice(v); setBad(''); }} err={bad === 'p' && `${won(tick)} 단위로 넣어 주세요`} />}
          {far && <Notice kind="info" title={`지금 값보다 ${pct(Math.abs(at - NOW), NOW)}% ${at < NOW ? '낮아요' : '높아요'}`} text="0이 하나 빠지거나 더 들어가지 않았는지 봐 주세요." />}
          <Kv rows={[['주식 값', won(sum)], ['드는 돈', won(fee)], [buy ? '나갈 돈' : '들어올 돈', <b key="s">{won(all)}</b>]]} />
          {send.failed && <Notice title="주문이 들어갔는지 아직 몰라요" text="다시 내기 전에 주문 목록을 봐 주세요. 두 번 살 수 있어요." />}
          <Go send={send} demo={demo} label={`${buy ? '사기' : '팔기'} 확인하기`} busy="내는 중" again="확인하고 다시 내기" onGo={go} /></>}
        {!thumb && sent && !gone && <><Kv rows={[['낸 주문', `${buy ? '사기' : '팔기'} ${n}주`], ['이뤄진 것', part ? '4주, 208,000원' : '아직 없음'], ['한 주에', how === 'limit' ? won(at) : '그때 되는 값']]} /><button className="wc-btn is-outline tw-start" onClick={() => { setGone(true); see(title); }}>{part ? '남은 6주 거두기' : '주문 거두기'}</button></>}
        {sure && <Ask title={`${NAME} ${n}주를 ${word}`} no="다시 볼게요" yes={buy ? '사기' : '팔기'} onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); send.go(); }}><p>{how === 'limit' ? `한 주에 ${won(at)}, ` : '지금 되는 값에, '}드는 돈까지 {won(all)}{how === 'limit' ? '' : '쯤'}이에요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '주문을 내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 호가 보기 ── */

const ASKS = [[52300, 410], [52200, 260], [52100, 85]], BIDS = [[52000, 120], [51900, 340], [51800, 505]];

/** 줄을 눌러도 바로 사지 않는다. 값 칸에 넣기만 한다. 사이가 넓으면 생각한 값과 다를 수 있다고 쓴다. */
export function OrderBook({ thumb = false }: P = {}) {
  const [on, setOn] = useState(0);
  const demo = useDemoState(() => setOn(0));
  const title = useRef<HTMLHeadingElement>(null);
  const wide = demo.is('wide'), halt = demo.is('halt'), late = demo.is('late', 'offline'), asks = wide ? ASKS.map(([p, n]) => [p + 1500, Math.round(n / 20)]) : ASKS, near = asks[2][0], gap = near - BIDS[0][0], most = Math.max(...asks.map((x) => x[1]), ...BIDS.map((x) => x[1]));
  const rows = (list: number[][], who: string, best: number) => list.map(([p, n]) => <tr key={p} data-near={p === best ? '' : undefined}><th scope="row">{thumb ? won(p) : <button className="wc-btn is-text" aria-pressed={on === p} aria-label={`${who} ${won(p)}, 값 칸에 넣기`} onClick={() => setOn(p)}>{won(p)}</button>}</th><td><span className="ns-stack"><i data-side={who === '팔려는 값' ? 'ask' : undefined} style={{ width: `${(n / most) * 100}%` }} aria-hidden="true" /><span>{comma(n)}주</span></span></td></tr>);
  return (
    <States demo={demo} thumb={thumb} more={{ wide: '사이가 넓음', halt: '거래 멈춤', late: '늦게 옴' }} show={{ loading: <Loading what="호가" shape="table" title={NAME} />, offline: null, error: <LoadError what="호가를" heading={NAME} retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`${NAME}, 오전 10시 ${late ? '3' : '12'}분 것`} title={halt ? '거래가 잠깐 멈췄어요' : `살 때 ${won(near)}, 팔 때 ${won(BIDS[0][0])}`} sub={halt ? '거래소가 멈췄어요. 언제 다시 여는지는 아직 몰라요' : `바로 이뤄질 값이에요. 둘 사이는 ${won(gap)}이에요`} />
        <Off demo={demo} text="9분 전 값이에요. 지금은 다를 수 있어요." />
        {demo.is('late') && <Notice kind="info" title="9분 늦은 값이에요" text="지금은 다를 수 있어요. 주문하기 전에 새 값을 봐 주세요." />}
        {wide && <Notice kind="info" title="사이가 넓고 쌓인 것이 적어요" text="지금 되는 값에 내면 생각한 값과 많이 다를 수 있어요. 값을 정해서 내는 길도 있어요." />}
        <table className="of-table ns-book"><caption>팔려는 값</caption><tbody>{rows(asks, '팔려는 값', near)}</tbody></table>
        <table className="of-table ns-book"><caption>사려는 값</caption><tbody>{rows(BIDS, '사려는 값', BIDS[0][0])}</tbody></table>
        {on > 0 && !thumb && <Line icon="edit">한 주에 {won(on)}을 값 칸에 넣었어요. 아직 주문하지 않았어요</Line>}
        <Say thumb={thumb}>{on ? `${won(on)}을 값 칸에 넣었어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 가진 투자 보기 ── */

type Own = { t: string; kind: string; put: number; now: number };
const OWNS: Own[] = [{ t: '가나전자', kind: '주식', put: 1100000, now: 1250000 }, { t: '온누리 펀드', kind: '펀드', put: 1000000, now: 930000 }, { t: '나라 채권', kind: '채권', put: 800000, now: 820000 }];

/** 넣은 돈, 지금 값, 차이를 함께 쓴다. 한곳에 몰리면 알리되 팔라고 하지 않는다. */
export function HoldingsView({ thumb = false, limit = 50 }: P & { /** 한곳에 이 퍼센트가 넘으면 알린다 */ limit?: number } = {}) {
  const [hide, setHide] = useState(false);
  const [by, setBy] = useState('t');
  const demo = useDemoState(() => { setHide(false); setBy('t'); });
  const title = useRef<HTMLHeadingElement>(null);
  const list = demo.is('one') ? OWNS.map((o, i) => (i ? o : { ...o, now: 2600000, put: 2300000 })) : OWNS, sum = list.reduce((s, o) => s + o.now, 0), put = list.reduce((s, o) => s + o.put, 0), gap = sum - put, m = (n: number) => (hide ? '가림' : won(n)), top = [...list].sort((a, b) => b.now - a.now)[0], heavy = pct(top.now, sum) > limit;
  const diff = (n: number, base: number) => `${hide ? '' : `${won(Math.abs(n))}, `}${((Math.abs(n) / base) * 100).toFixed(1)}% ${n < 0 ? '줄었어요' : '늘었어요'}`;
  return (
    <States demo={demo} thumb={thumb} more={{ one: '한곳에 몰림', late: '지난 값' }} show={{ loading: <Loading what="가진 투자" title="가진 투자" />, empty: <Message heading="가진 투자" icon="savings" title="아직 가진 것이 없어요" text="사고 나면 여기에서 한눈에 볼 수 있어요. 서두르지 않아도 돼요." />, offline: null, error: <LoadError what="가진 투자를" heading="가진 투자" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`가진 투자, ${demo.is('late', 'offline') ? '12월 24일 끝난 값' : '오전 10시 12분 값'}`} title={hide ? '금액을 가렸어요' : won(sum)} big sub={`${hide ? '넣은 돈보다' : `넣은 돈 ${m(put)}보다`} ${diff(gap, put)}`} />
        <Off demo={demo} text="마지막으로 받은 값이에요." />
        {heavy && <Line icon="info">{josa(top.t, '이/가')} 전체의 {pct(top.now, sum)}%예요. 한곳이 줄면 전체가 크게 줄어요</Line>}
        {!thumb && <Choose legend="나누어 보기" on={by} onPick={setBy} ways={[{ k: 't', title: '종목마다' }, { k: 'kind', title: '종류마다' }]} />}
        <div className="cb-parts">{list.map((o) => <Meter key={o.t} name={by === 't' ? o.t : o.kind} text={`전체의 ${pct(o.now, sum)}%`} parts={[o.now]} all={sum}><small>{m(o.now)} · {diff(o.now - o.put, o.put)}</small></Meter>)}</div>
        {!thumb && <><ul className="ai-list"><li><Check sw on={hide} onFlip={() => setHide(!hide)} title="금액 가리기" note="다음에 열 때도 가려요. 읽어 주는 말에서도 가려요" /></li></ul></>}
        <Say thumb={thumb}>{hide ? '금액을 가렸어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 배당 받는 날 ── */

type Pay = { t: string; day: string; won: number; kind: 'known' | 'guess' | 'got' | 'cut'; by?: string };
const PAYS: [string, Pay[]][] = [['12월', [{ t: '나라 채권 이자', day: '12월 21일', won: 8000, kind: 'got' }]], ['1월', [{ t: '가나전자', day: '1월 20일', won: 18000, kind: 'known', by: '12월 30일까지 가지고 있어야 해요' }]], ['4월', [{ t: '온누리 펀드', day: '날은 아직', won: 21000, kind: 'guess' }]]];

/** 정해진 돈과 어림한 돈을 가르고 따로 더한다. 줄거나 없어진 것도 숨기지 않는다. */
export function DividendCalendar({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const title = useRef<HTMLHeadingElement>(null);
  const cut = demo.is('cut'), list = PAYS.map(([m, p]) => [m, p.map((x) => (cut && x.t === NAME ? { ...x, won: 9000, kind: 'cut' as const } : x))] as [string, Pay[]]), all = list.flatMap((x) => x[1]), sum = (...k: Pay['kind'][]) => all.filter((p) => k.includes(p.kind)).reduce((s, p) => s + p.won, 0);
  return (
    <States demo={demo} thumb={thumb} more={{ cut: '줄어듦' }} show={{ loading: <Loading what="배당" title="들어올 배당" />, empty: <Message heading="들어올 배당" icon="calendar_month" title="들어올 배당이 없어요" text="배당을 주지 않는 것도 있어요. 정해지면 여기에 보여요." />, offline: null, error: <LoadError what="배당을" heading="들어올 배당" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="들어올 배당, 세금 뗀 뒤" title={`정해진 돈 ${won(sum('known', 'cut'))}`} big sub={`지난해로 어림한 ${won(sum('guess'))}은 따로 더했어요`} />
        <Off demo={demo} text="12월 28일에 받은 날짜예요. 바뀌었을 수 있어요." />
        {cut && <Notice kind="info" title={`${NAME} 배당이 줄었어요`} text="지난번 18,000원에서 9,000원이 됐어요." />}
        {list.map(([m, p]) => <section key={m}><h4>{m}</h4><ul className="ai-list">{p.map((x) => <li key={x.t}><span className="ai-grow"><b>{x.t}</b><small>{x.day}{x.by ? ` · ${x.by}` : ''}</small></span><span className="ns-end"><b>{x.kind === 'guess' ? `${won(x.won)}쯤` : won(x.won)}</b><Mark state={x.kind === 'got' ? 'ok' : x.kind === 'cut' ? 'warn' : undefined} icon={x.kind === 'guess' ? 'question_mark' : x.kind === 'cut' ? 'arrow_downward' : 'check'}>{({ got: '받음', known: '정해짐', guess: '어림', cut: '줄어듦' } as const)[x.kind]}</Mark></span></li>)}</ul></section>)}
      </div>
    </States>
  );
}

/* ── 값 알림 ── */

type Bell = { id: string; up: boolean; at: number; once: boolean; on: boolean; rang?: string };
const BELLS: Bell[] = [{ id: 'a', up: false, at: 48000, once: true, on: true }, { id: 'b', up: true, at: 51000, once: true, on: false, rang: '12월 23일 오후 2시에 알렸어요' }];

/** 값이 됐다고만 알린다. 사라거나 팔라고 하지 않는다. 이미 넘은 값이면 저장하기 전에 말한다. */
export function PriceAlert({ thumb = false }: P = {}) {
  const [list, setList] = useState(BELLS);
  const [up, setUp] = useState('up');
  const [at, setAt] = useState('');
  const [once, setOnce] = useState(true);
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'none' ? [] : BELLS); setUp('up'); setAt(s === 'failed' ? '55000' : ''); setOnce(true); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const n = num(at), met = n > 0 && (up === 'up' ? n <= NOW : n >= NOW), away = pct(Math.abs(n - NOW), NOW), live = list.filter((b) => b.on).length;
  const line = (b: { up: boolean; at: number }) => `${won(b.at)} ${b.up ? '넘으면' : '밑으로 가면'}`;
  const go = () => { const m = !n ? 'n' : met ? 'met' : ''; setBad(m); if (m) { box.current?.focus(); return; } send.go(() => { setList([{ id: `n${list.length}`, up: up === 'up', at: n, once, on: true }, ...list]); setSay(`${line({ up: up === 'up', at: n })} ${once ? '한 번 ' : ''}알려 드려요.`); setAt(''); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '알림 없음', off: '알림이 꺼짐' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${NAME}, 지금 ${won(NOW)}`} title={live ? `알림 ${live}개를 기다려요` : '기다리는 알림이 없어요'} sub="값이 됐다고만 알려요. 조금 늦게 올 수 있어요" />
        <Off demo={demo} text="이어지면 저장할 수 있어요. 이미 켠 알림은 그대로예요." />
        {demo.is('off') && <Notice kind="info" title="이 기기에서 알림이 꺼져 있어요" text="설정에서 켜야 울려요. 켜지 않아도 여기에 남아요." />}
        {list.length > 0 && <ul className="ai-list">{list.map((b) => <li key={b.id}><Check sw on={b.on} onFlip={() => { setList(list.map((x) => (x.id === b.id ? { ...x, on: !x.on, rang: undefined } : x))); setSay(`${line(b)} 알림을 ${b.on ? '껐어요' : '켰어요'}.`); }} title={line(b)} note={b.rang ?? (b.once ? '한 번만' : '날마다 한 번')} /></li>)}</ul>}
        {!thumb && <div className="ai-box fa-form of-wide"><h4>새 알림</h4>
          <Choose legend="언제 알릴까요?" on={up} onPick={(k) => { setUp(k); setBad(''); }} ways={[{ k: 'up', title: '정한 값을 넘으면' }, { k: 'down', title: '정한 값 밑으로 가면' }]} />
          <Field label="정한 값" unit="원" at={box} value={at} onChange={(v) => { setAt(v); setBad(''); }} hint={n ? `지금보다 ${away}% ${n > NOW ? '높아요' : '낮아요'}` : undefined} err={bad === 'n' ? '값을 넣어 주세요' : bad === 'met' && `지금이 이미 ${won(NOW)}이에요. 값을 바꿔 주세요`} />
          <Check on={once} onFlip={() => setOnce(!once)} title="한 번만 알리기" note="끄면 날마다 한 번까지 알려요" />
          {send.failed && <Notice title="저장하지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="알림 저장하기" busy="저장하는 중" again="다시 저장하기" onGo={go} /></div>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 투자 성향 살피기 ── */

const ASKED: [string, string, [string, number][]][] = [['when', '이 돈을 언제 쓸 건가요?', [['1년 안에', 0], ['3년쯤 뒤에', 1], ['5년 넘게 안 써요', 2]]], ['lose', '100만 원을 넣었는데 줄었어요. 어디까지 괜찮나요?', [['95만 원', 0], ['80만 원', 1], ['50만 원', 2]]], ['know', '주식이나 펀드를 해 봤나요?', [['처음이에요', 0], ['조금 해 봤어요', 1], ['여러 해 했어요', 2]]]];
const KINDS = ['지키는 쪽', '가운데', '크게 움직여도 되는 쪽'];

/** 잃는 돈을 금액으로 묻고 까닭을 함께 쓴다. 맞지 않으면 무엇이 맞지 않는지 분명히 쓴다. 셈은 앱이 한다. 여기서는 가장 조심스러운 답을 따른다. */
export function RiskProfile({ thumb = false }: P = {}) {
  const [on, setOn] = useState<Record<string, string>>(thumb ? { when: '3', lose: '80', know: '1' } : {});
  const [bad, setBad] = useState('');
  const full = { when: '3년쯤 뒤에', lose: '80만 원', know: '조금 해 봤어요' };
  const [seen, setSeen] = useState(thumb);
  const demo = useDemoState((s) => { setOn(['done', 'miss', 'old', 'failed'].includes(s) ? full : {}); setSeen(['done', 'miss', 'old'].includes(s)); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const left = ASKED.filter(([k]) => !on[k]), low = Math.min(...ASKED.map(([k, , w]) => w.find(([t]) => t === on[k])?.[1] ?? 1)), why = ASKED.find(([k, , w]) => w.find(([t]) => t === on[k])?.[1] === low);
  const go = () => { if (left.length) { setBad(left[0][0]); form.current?.querySelector<HTMLElement>(`[data-q="${left[0][0]}"] input`)?.focus(); return; } send.go(() => { setSeen(true); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ done: '결과', miss: '맞지 않는 상품', old: '오래됨' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={seen ? `${demo.is('old') ? '2년 전 12월 3일' : '12월 28일'}에 답한 결과` : '투자 성향, 물음 3개'} title={seen ? KINDS[low] : '얼마나 줄어도 괜찮은지 물을게요'} sub={seen ? `“${why?.[2].find((w) => w[1] === low)?.[0] ?? '80만 원'}”이라고 답해서예요. 좋고 나쁜 결과는 없어요` : left.length ? `${left.length}개 남았어요. 맞는 답은 없어요` : '다 답했어요'} />
        <Off demo={demo} text="답은 기기에 남아요. 이어지면 결과를 볼 수 있어요." />
        {demo.is('old') && <Notice kind="info" title="다시 답할 때가 됐어요" text="그사이 돈을 쓸 때나 마음이 바뀌었을 수 있어요." />}
        {demo.is('miss') && <Notice title="온누리 펀드는 성향과 맞지 않아요" text="답한 것은 100만 원이 80만 원까지인데, 이 펀드는 한 해에 100만 원이 62만 원이 된 적이 있어요." />}
        {!seen && !thumb && <div ref={form} className="cb-parts">{ASKED.map(([k, q, w]) => <div key={k} data-q={k}><Choose legend={q} on={on[k] ?? ''} onPick={(v) => { setOn({ ...on, [k]: v }); setBad(''); }} ways={w.map(([t]) => ({ k: t, title: t }))} err={bad === k && '하나를 골라 주세요'} /></div>)}</div>}
        {seen && !thumb && <><Kv rows={[['쓸 때', on.when], ['어디까지 괜찮은지', on.lose], ['해 본 적', on.know]]} /><button className="wc-btn is-outline tw-start" onClick={() => { setSeen(false); setOn({}); see(title); }}>다시 답하기</button></>}
        {!seen && !thumb && <>{send.failed && <Notice title="결과를 받지 못했어요" text="답은 그대로 있어요." />}<Go send={send} demo={demo} label="결과 보기" busy="살피는 중" again="다시 보기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '답을 살피는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 다달이 모으기 ── */

/** 다음에 나가는 날과 돈을 먼저 쓴다. 앞으로 얼마가 될지는 그리지 않는다. 건너뛰기와 멈추기를 같은 자리에 둔다. */
export function RecurringInvest({ thumb = false }: P = {}) {
  const [sum, setSum] = useState('100,000');
  const [day, setDay] = useState('5');
  const [mode, setMode] = useState<'on' | 'skip' | 'stop'>('on');
  const [edit, setEdit] = useState(false);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setSum('100,000'); setDay(s === 'rest' ? '1' : '5'); setMode(s === 'stop' ? 'stop' : 'on'); setEdit(s === 'failed'); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const n = num(sum), rest = day === '1', when = `${mode === 'skip' ? 2 : 1}월 ${rest && mode !== 'skip' ? 4 : day}일`;
  const go = () => { if (n < 10000) { setBad(true); box.current?.focus(); return; } send.go(() => { setEdit(false); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ rest: '쉬는 날', short: '돈이 모자랐음', stop: '멈춤' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="온누리 펀드, 다달이" title={mode === 'stop' ? '멈춰 있어요' : `${when}에 ${won(n)}이 나가요`} sub={mode === 'stop' ? '가진 것은 그대로 있어요. 다시 켤 때까지 나가지 않아요' : `한 해면 ${won(n * 12)}을 넣어요. 줄어들 수도 있는 돈이에요`} />
        <Off demo={demo} text="이미 정한 것은 그대로 나가요. 바꾸려면 이어져야 해요." />
        {demo.is('short') && <Notice title="12월 5일에 사지 못했어요" text="통장에 34,000원이 모자랐어요. 저절로 다시 사지 않았어요." />}
        {rest && mode === 'on' && <Line icon="event">1월 1일은 쉬는 날이라 다음 여는 날인 1월 4일에 나가요</Line>}
        {mode !== 'on' && !thumb && <Undo at={undo} text={mode === 'skip' ? '1월은 건너뛰어요' : '다달이 모으기를 멈췄어요'} onBack={() => { setMode('on'); see(title); }} />}
        {!thumb && mode === 'on' && !edit && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setEdit(true); see(box); }}>돈과 날 바꾸기</button><button className="wc-btn is-outline" onClick={() => { setMode('skip'); see(undo); }}>이번만 건너뛰기</button><button className="wc-btn is-outline" onClick={() => { setMode('stop'); see(undo); }}>멈추기</button></div>}
        {!thumb && edit && <div className="ai-box fa-form of-wide"><Field label="한 번에" unit="원" at={box} value={sum} onChange={(v) => { setSum(num(v) ? comma(num(v)) : ''); setBad(false); }} err={bad && '10,000원부터 넣을 수 있어요'} /><Sel label="달마다 며칠에" value={day} all={[['1', '1일'], ['5', '5일'], ['15', '15일'], ['25', '25일']]} onChange={setDay} hint="쉬는 날이면 다음 여는 날에 나가요" />{send.failed && <Notice title="바꾸지 못했어요" text="전에 정한 대로 나가요." />}<Go send={send} demo={demo} label="바꾸기" busy="바꾸는 중" again="다시 바꾸기" onGo={go} /></div>}
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 펀드 살피기 ── */

/** 원금을 잃을 수 있음을 위에 쓰고, 드는 돈은 금액으로도 쓴다. 가장 좋았던 해와 나빴던 해를 같은 크기로 둔다. */
export function FundFacts({ thumb = false, fee = 1.2 }: P & { /** 한 해에 드는 퍼센트 */ fee?: number } = {}) {
  const [open, setOpen] = useState(false);
  const demo = useDemoState(() => setOpen(false));
  const title = useRef<HTMLHeadingElement>(null);
  const dear = demo.is('dear') ? 2.6 : fee, fresh = demo.is('fresh');
  return (
    <States demo={demo} thumb={thumb} more={{ dear: '드는 돈이 큼', fresh: '새로 생김', shut: '더 받지 않음' }} show={{ loading: <Loading what="펀드" title="온누리 펀드" shape="text" />, offline: null, error: <LoadError what="펀드를" heading="온누리 펀드" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="온누리 펀드" title="여러 나라 주식에 나눠 넣어요" sub="6단계 가운데 2번째로 위험해요" />
        <Off demo={demo} text="12월 28일에 받은 내용이에요." />
        <Line icon="warning" warn>넣은 돈을 잃을 수 있어요. 나라가 지켜 주는 예금이 아니에요</Line>
        {demo.is('shut') && <Notice kind="info" title="지금은 새로 받지 않아요" text="이미 넣은 분은 찾을 수 있어요." />}
        <section><h4>드는 돈</h4><p className="ns-big"><b>100만 원에 한 해 {won(Math.round(10000 * dear))}</b><small>{dear}%{dear > 2 ? '. 비슷한 펀드 가운데 비싼 편이에요' : ''}</small></p></section>
        <section><h4>지난 성적, 100만 원을 넣었다면</h4>{fresh ? <p>생긴 지 5달이라 한 해 성적이 아직 없어요.</p> : <ul className="ns-two"><li><small>가장 좋았던 해 (2020년)</small><b>128만 원</b></li><li><small>가장 나빴던 해 (2022년)</small><b>62만 원</b></li></ul>}<small>지난 성적은 앞날을 말해 주지 않아요</small></section>
        {!thumb && <><Kv rows={[['찾는 데', '신청하고 8일쯤'], ['일찍 찾으면', '드는 돈 없음'], ['생긴 때', fresh ? '2026년 7월' : '2015년 3월']]} />
          <section><h4>무엇에 넣나요</h4><div className="cb-parts"><Meter name="다른 나라 주식" text="70%" parts={[70]} all={100} /><Meter name="우리나라 주식" text="20%" parts={[20]} all={100} /><Meter name="현금" text="10%" parts={[10]} all={100} /></div></section>
          <button className="wc-btn is-outline tw-start" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="description" size={20} />{open ? '문서 닫기' : '설명 문서 보기'}</button>{open && <ul className="dk-dots"><li>투자 설명서 (42쪽)</li><li>간단히 쓴 설명서 (4쪽)</li></ul>}</>}
      </div>
    </States>
  );
}

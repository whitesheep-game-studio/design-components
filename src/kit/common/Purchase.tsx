import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Bar, day, dayOf } from './office';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.27.0 구매 관리 8종.
 * 회사와 물건과 값은 지어낸 예시다. 저절로 주문하지 않고, 거래처를 별점 하나로 줄이지 않고, 앞으로 오를지 말하지 않는다. 예산과 봐줄 차이는 앱이 넘긴다고 본다.
 */

type Box = HTMLInputElement & HTMLTextAreaElement;

/* ── 사 달라고 하기 ── */

/** 창고에 있으면 먼저 알린다. 남은 예산과 넘는 돈, 누가 정하는지를 보내기 전에 쓴다. */
export function PurchaseRequest({ thumb = false, price = 8000, budget = 150000, stock = 12 }: P & { price?: number; budget?: number; stock?: number } = {}) {
  const [n, setN] = useState('15');
  const [why, setWhy] = useState('');
  const [by, setBy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setN(s === 'over' ? '20' : '15'); setWhy(['failed', 'back'].includes(s) ? '1월 포장에 써요' : ''); setBy(['failed', 'back'].includes(s) ? '2027-01-08' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<Box>(null);
  const send = useSend(demo, title);
  const sum = num(n) * price, over = sum - budget, back = demo.is('back');
  const go = () => { const m = !num(n) ? 'n' : !why.trim() ? 'why' : !by || by < '2026-12-25' ? 'by' : ''; setBad(m); if (m) { (m === 'n' ? a : m === 'why' ? b : c).current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '예산 넘음', back: '되돌아옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '구매팀에 부탁했어요' : '라벨 종이를 사 달라고 해요'} sub={send.done ? `${over > 0 ? '강산 팀장이 먼저 보고, ' : ''}구매팀 이강 님이 12월 29일 화요일까지 답해요` : `한 묶음 ${won(price)}쯤, 지난번 값이에요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {!send.done && <>{back && <Notice title="고쳐 달라고 해요" text="이강 님: 어떤 크기인지 까닭에 함께 써 주세요." />}
          {stock > 0 && <Line icon="inventory_2">창고에 {stock}묶음이 있어요. 먼저 써도 되는지 봐 주세요</Line>}
          <Field label="몇 묶음" unit="묶음" at={a} value={n} onChange={(v) => { setN(v.replace(/\D/g, '')); setBad(''); }} err={bad === 'n' && '몇 묶음인지 넣어 주세요'} />
          {!thumb && <><Field label="왜 필요한가요?" rows={2} at={b} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '어디에 쓰는지 한 줄 써 주세요'} hint="꼭 한 회사 물건이어야 하면 그 까닭도 써요" /><Field label="언제까지" type="date" short at={c} value={by} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '오늘보다 뒤인 날을 골라 주세요'} /></>}
          <Kv rows={[['어림한 값', <b key="s">{won(sum)}</b>], ['우리 팀 남은 예산', won(budget)]]} />
          {over > 0 && <Notice title={`예산을 ${won(over)} 넘어요`} text="강산 팀장이 허락하면 살 수 있어요. 수를 줄여도 돼요." />}
          {!thumb && <>{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={over > 0 ? '허락부터 부탁하기' : '부탁하기'} busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 다시 살 때 ── */

/** 떨어지는 날과 오늘 사면 오는 날을 견준다. 어떤 기간으로 셈했는지 쓴다. 저절로 주문하지 않는다. */
export function ReorderPoint({ thumb = false, stock = 480, use = 40, lead = 10, pack = 100, least = 500 }: P & { stock?: number; use?: number; lead?: number; pack?: number; least?: number } = {}) {
  const [n, setN] = useState('1200');
  const [put, setPut] = useState(false);
  const demo = useDemoState((s) => { setN('1200'); setPut(s === 'put'); });
  const title = useRef<HTMLHeadingElement>(null);
  const have = demo.is('late') ? 240 : demo.is('plenty') ? 2400 : stock, left = Math.floor(have / use), gap = lead - left, few = demo.is('few');
  const real = num(n) ? Math.max(least, Math.ceil(num(n) / pack) * pack) : 0;
  return (
    <States demo={demo} thumb={thumb} more={{ late: '이미 늦음', plenty: '넉넉함', odd: '평소와 다름', few: '기록 모자람', put: '담음' }} show={{ loading: <Loading what="재고" title="포장 테이프" shape="text" />, offline: null, error: <LoadError what="재고를" heading="포장 테이프" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`포장 테이프, 지금 ${comma(have)}개`} title={few ? '언제 떨어질지 아직 몰라요' : `${day(left)}쯤 떨어져요`} big={!few} sub={few ? '쓴 기록이 5일뿐이에요. 2주가 쌓이면 셈해요' : gap > 0 ? `오늘 사도 ${gap}일은 없어요` : left - lead > 20 ? '아직 사지 않아도 돼요' : `${left - lead}일 안에 사면 끊기지 않아요`} />
        <Off demo={demo} text="아까 받은 재고로 셈했어요." />
        {gap > 0 && !few && <Notice title={`${gap}일 동안 테이프가 없을 거예요`} text="더 빨리 오는 곳이 있는지 보거나 아껴 써 주세요." />}
        {!few && <><Kv rows={[['오늘 사면 오는 날', day(lead)], ['하루에 쓰는 수', `${use}개쯤`]]} /><p className="wc-muted">지난 4주 동안 쓴 것으로 셈했어요.{demo.is('odd') && ' 12월 21일에 300개를 쓴 날은 빼고 셈했어요.'}</p></>}
        {demo.is('odd') && <Line icon="info">12월 21일에 평소보다 많이 썼어요. 또 그럴 일이 있으면 더 사 주세요</Line>}
        {!thumb && (put ? <div className="wc-row"><span className="ai-grow">살 것에 {comma(real)}개를 담았어요. 아직 주문하지 않았어요</span><button className="wc-btn is-outline" onClick={() => { setPut(false); see(title); }}>되돌리기</button></div>
          : <><Field label="살 수" unit="개" value={n} onChange={(v) => setN(v.replace(/\D/g, ''))} hint={!real ? '몇 개를 살지 넣어 주세요' : `${pack}개씩, ${least}개부터 팔아요. ${comma(real)}개면 ${few ? '며칠 쓸지 아직 몰라요' : `${Math.floor(real / use)}일쯤 써요`}`} /><button className="wc-btn is-filled tw-start" disabled={!real} onClick={() => { setPut(true); see(title); }}>살 것에 {comma(real)}개 담기</button></>)}
        <Say thumb={thumb}>{put ? '담았어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 거래처 살피기 ── */

/** 몇 번 가운데 몇 번인지 쓴다. 우리가 늦은 것도 함께 쓴다. 적으면 아직 모른다고 한다. */
export function SupplierRecord({ thumb = false }: P = {}) {
  const [asked, setAsked] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState(() => { setAsked(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const few = demo.is('few'), only = demo.is('only'), stop = demo.is('stop'), all = few ? 2 : 10, ok = few ? 2 : 8;
  return (
    <States demo={demo} thumb={thumb} more={{ few: '기록 적음', only: '여기만 있음', stop: '거래 멈춤' }} show={{ loading: <Loading what="거래처" title="바른쇠" shape="text" />, offline: null, error: <LoadError what="거래처를" heading="바른쇠" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title="바른쇠" sub="손잡이와 경첩을 사요, 2024년 5월부터" />
        <Off demo={demo} text="아까 받은 내용이에요." />
        {stop && <Notice kind="info" title="거래를 멈췄어요" text="12월 10일, 경첩 200개가 깨져서 왔어요. 1월 20일에 다시 보기로 했어요." />}
        {only && <Notice title="이 손잡이는 여기서만 사요" text="못 받으면 서랍장 만들기가 멈춰요. 다른 곳을 하나 더 찾아 두세요." />}
        <div className="of-meter"><p><b>제날에 온 것</b><span>{all}번 가운데 {ok}번</span></p><Bar parts={[ok]} all={all} />{few && <small>두 번뿐이라 아직 어떤지 몰라요</small>}</div>
        {!thumb && <><Kv rows={[['다시 보낸 물건', few ? '없음' : '10번 가운데 1번'], ['늦은 까닭', few ? '없음' : '눈 때문에 1번, 우리가 늦게 주문해서 1번'], ['우리가 돈을 늦게 준 것', few ? '없음' : '2번, 가장 길게 6일']]} />
          <div><h4>서류</h4><ul className="ai-list"><li className="lv-wrap"><span className="ai-grow"><Mark state="warn" icon="schedule">배상 보험이 1월 10일에 끝나요</Mark><small>끝나면 새로 받아야 살 수 있어요</small></span><button className="wc-btn is-outline" disabled={asked || demo.is('offline')} onClick={() => { setAsked(true); setSay('새 보험 서류를 부탁했어요.'); }}>{asked ? '부탁했어요' : '새 서류 부탁하기'}</button></li></ul></div>
          <div><h4>대신할 곳</h4>{only ? <p>아직 없어요.</p> : <ul className="ai-list"><li><span className="ai-grow"><b>든든쇠</b><small>같은 손잡이, 하나에 400원 더. 8일 걸려요</small></span></li></ul>}</div>
          <p className="wc-muted">별점은 매기지 않아요. 일어난 일만 세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 견적 부탁하기 ── */

const FIRMS = [['바른쇠', '전에 10번 샀어요'], ['든든쇠', '전에 1번 샀어요'], ['새벽금속', '처음이에요']];

/** 모두에게 같은 조건과 같은 날을 보낸다. 물음의 답도 모두에게 간다. 끝나기 전에는 값을 열지 않는다. */
export function BidRequest({ thumb = false }: P = {}) {
  const [on, setOn] = useState<string[]>(['바른쇠', '든든쇠']);
  const [by, setBy] = useState('2027-01-05');
  const [why, setWhy] = useState('');
  const [ans, setAns] = useState('');
  const [bad, setBad] = useState('');
  const [step, setStep] = useState<'form' | 'sent' | 'open'>('form');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOn(s === 'one' ? ['바른쇠'] : ['바른쇠', '든든쇠']); setBy('2027-01-05'); setWhy(''); setAns(''); setBad(''); setStep(s === 'sent' || s === 'ask' ? 'sent' : s === 'open' ? 'open' : 'form'); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null), date = useRef<Box>(null), box = useRef<Box>(null), reply = useRef<Box>(null);
  const send = useSend(demo, title);
  const [told, setTold] = useState(false);
  const ask = demo.is('ask') && !told;
  const go = () => { const m = !on.length ? 'on' : !by || by <= '2026-12-25' ? 'by' : on.length === 1 && !why.trim() ? 'why' : ''; setBad(m); if (m) { (m === 'on' ? area.current?.querySelector('input') : m === 'by' ? date.current : box.current)?.focus(); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ one: '한 곳만', sent: '기다림', ask: '물음이 옴', open: '끝남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="쇠 손잡이 5,000개, 1월 29일까지" title={step === 'form' ? '어디에 견적을 부탁할까요?' : step === 'sent' ? `${on.length}곳에 부탁했어요` : `${on.length}곳이 견적을 냈어요`} sub={step === 'form' ? '모두에게 같은 글과 같은 날이 가요' : step === 'sent' ? `1곳이 냈어요. 값은 ${josa(dayOf(by), '이/가')} 지나면 열려요` : '이제 값을 나란히 볼 수 있어요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {step === 'form' && <><div ref={area} className="ai-list" role="group" aria-label="부탁할 회사" aria-describedby={bad === 'on' ? 'br-e' : undefined}>{FIRMS.slice(0, thumb ? 2 : undefined).map(([f, t]) => <Check key={f} on={on.includes(f)} onFlip={() => { setOn(on.includes(f) ? on.filter((x) => x !== f) : [...on, f]); setBad(''); }} title={f} note={t} />)}</div>{bad === 'on' && <small id="br-e" className="cr-warn">한 곳은 골라 주세요</small>}
          {!thumb && <>{on.length === 1 && <Field label="왜 한 곳에만 묻나요?" rows={2} at={box} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭을 써 주세요. 기록에 함께 남아요'} hint="두 곳부터 견줄 수 있어요" />}<Field label="언제까지 받을까요?" type="date" short at={date} value={by} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '내일이나 그 뒤를 골라 주세요'} />
            <p className="wc-muted">한 곳이 물으면 답은 모두에게 가요. 누가 물었는지는 알리지 않아요.</p>{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={`${on.length}곳에 보내기`} busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        {step === 'sent' && !thumb && <>{ask ? <div className="ai-box fa-form"><h4>물음이 하나 왔어요</h4><p>칠까지 해서 보내야 하나요?</p><Field label="모두에게 갈 답" rows={2} at={reply} value={ans} onChange={(v) => { setAns(v); setBad(''); }} err={bad === 'ans' && '답을 써 주세요'} hint="다른 회사의 값이나 이름은 쓰지 마세요" /><button className="wc-btn is-filled tw-start" onClick={() => { if (!ans.trim()) { setBad('ans'); reply.current?.focus(); return; } setTold(true); setSay(`${on.length}곳 모두에게 답을 보냈어요.`); see(title); }}>모두에게 답하기</button></div> : <ul className="ai-list">{on.map((f, i) => <li key={f}><span className="ai-grow"><b>{f}</b><small>{i ? '아직 안 냈어요' : '냈어요. 값은 아직 안 보여요'}</small></span></li>)}</ul>}</>}
        {step === 'open' && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => setSay('견적 견주기를 열어요. (예시)')}>견적 나란히 보기</button>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 산 값 흐름 ── */

type Buy = { when: string; price: number; n: number; who: string };
const BUYS: Buy[] = [{ when: '2026년 12월', price: 720, n: 500, who: '종이나라' }, { when: '2026년 8월', price: 610, n: 2000, who: '종이나라' }, { when: '2026년 3월', price: 640, n: 500, who: '종이나라' }, { when: '2025년 11월', price: 630, n: 500, who: '새종이' }];

/** 수와 날을 함께 쓴다. 비슷한 수로 산 때와 견준다. 앞으로 오를지는 말하지 않는다. */
export function PriceHistory({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const demo = useDemoState(() => setSay(''));
  const list = demo.is('few') ? BUYS.slice(0, 1) : demo.is('down') ? [{ ...BUYS[0], price: 600 }, ...BUYS.slice(1)] : BUYS;
  const now = list[0], was = list.slice(1).find((b) => b.n === now.n), gap = was ? now.price - was.price : 0, pct = was ? Math.round((Math.abs(gap) / was.price) * 1000) / 10 : 0, top = Math.max(...list.map((b) => b.price));
  return (
    <States demo={demo} thumb={thumb} more={{ down: '내림', few: '처음 삼', unit: '단위가 다름' }} show={{ loading: <Loading what="산 값" title="포장 상자" shape="chart" />, offline: null, error: <LoadError what="산 값을" heading="포장 상자" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head title={`하나에 ${won(now.price)}`} at={useRef<HTMLHeadingElement>(null)} over="포장 상자 중간 크기, 이번 견적" big sub={was ? `비슷하게 ${comma(was.n)}개 산 ${was.when}보다 ${won(Math.abs(gap))}, ${pct}% ${gap > 0 ? '올랐어요' : '내렸어요'}` : '처음 사는 물건이라 견줄 값이 없어요'} />
        <Off demo={demo} text="아까 받은 기록이에요." />
        {demo.is('unit') && <Line icon="info">견적은 100개 한 묶음에 {won(72000)}이에요. 하나 값으로 바꿔 견줬어요</Line>}
        <ol className="of-mline">{list.slice(0, thumb ? 3 : undefined).map((b, i) => <li key={b.when}><div className="dk-top"><b>{i ? b.when : '이번 견적'}</b><b>{won(b.price)}</b></div><Bar parts={[b.price]} all={top} /><small>{comma(b.n)}개, {b.who}{was && b.n > now.n && '. 많이 사서 쌌어요'}</small></li>)}</ol>
        {!thumb && was && <>{gap > 0 && <><Line icon="help">왜 올랐는지 적힌 것이 없어요</Line><button className="wc-btn is-outline tw-start" onClick={() => setSay('물어볼 말을 복사했어요. “3월에는 500개를 640원에 샀어요. 이번에 오른 까닭을 알려 주시겠어요?”')}><Icon name="content_copy" size={18} />물어볼 말 복사하기</button></>}<p className="wc-muted">앞으로 오를지 내릴지는 여기서 알 수 없어요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 청구서 맞추기 ── */

type Bill = { id: string; name: string; order: number; got: number; bill: number; want: number; price: number };
const BILLS: Bill[] = [{ id: 'a', name: '포장 상자', order: 1000, got: 950, bill: 1000, want: 620, price: 620 }, { id: 'b', name: '완충재', order: 10, got: 10, bill: 10, want: 14000, price: 14100 }, { id: 'c', name: '테이프', order: 500, got: 500, bill: 500, want: 900, price: 900 }];

/** 값은 주문서와, 수는 받은 것과 맞춘다. 다른 줄만 먼저 보이고 얼마인지 돈으로 쓴다. */
export function InvoiceMatch({ thumb = false, slack = 1 }: P & { /** 봐줄 수 있는 값 차이 퍼센트 */ slack?: number } = {}) {
  const [way, setWay] = useState('');
  const [bad, setBad] = useState(false);
  const [all, setAll] = useState(false);
  const demo = useDemoState((s) => { setWay(s === 'failed' ? '받은' : ''); setBad(false); setAll(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const list = demo.is('same') ? BILLS.map((b) => ({ ...b, got: b.order })) : demo.is('price') ? BILLS.map((b) => (b.id === 'b' ? { ...b, price: 15400 } : { ...b, got: b.order })) : BILLS;
  const pOff = (b: Bill) => ((b.price - b.want) / b.want) * 100 > slack, nOff = (b: Bill) => b.bill > b.got;
  const right = (b: Bill) => Math.min(b.bill, b.got) * (pOff(b) ? b.want : b.price), diff = list.filter((b) => pOff(b) || nOff(b)), gap = diff.reduce((n, b) => n + b.bill * b.price - right(b), 0), total = list.reduce((n, b) => n + b.bill * b.price, 0);
  const near = list.filter((b) => b.price !== b.want && !pOff(b));
  const go = () => { if (diff.length && !way) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ same: '모두 같음', price: '값이 다름' }} show={{ loading: <Loading what="청구서" title="청구서 맞추기" />, failed: null, offline: null, error: <LoadError what="청구서를" heading="청구서 맞추기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`종이나라 청구서, ${won(total)}`} title={send.done ? (way === '물음' ? '종이나라에 물어봤어요' : `${won(total - gap)}을 주기로 했어요`) : diff.length ? `${diff.length}줄이 달라요, ${won(gap)}` : '셋이 모두 맞아요'} sub={send.done ? (way === '물음' ? '답이 올 때까지 돈을 주지 않아요' : '회계팀으로 넘겼어요') : '주문한 것, 받은 것, 청구한 것을 맞췄어요'} />
        <Off demo={demo} text="받은 기록은 아까 것이에요. 이어지면 넘길 수 있어요." />
        {(all ? list : diff).map((b) => <div key={b.id}><h4>{b.name}</h4><table className="of-table"><thead><tr><td /><th scope="col">수</th><th scope="col">하나 값</th></tr></thead><tbody><tr><th scope="row">주문</th><td>{comma(b.order)}</td><td>{won(b.want)}</td></tr><tr><th scope="row">받음</th><td data-bad={nOff(b) ? '' : undefined}>{comma(b.got)}</td><td>-</td></tr><tr><th scope="row">청구</th><td data-bad={nOff(b) ? '' : undefined}>{comma(b.bill)}</td><td data-bad={pOff(b) ? '' : undefined}>{won(b.price)}</td></tr></tbody></table>{nOff(b) && <Mark state="bad" icon="error">{`${comma(b.bill - b.got)}개를 아직 못 받았어요`}</Mark>}{pOff(b) && <Mark state="bad" icon="error">{`하나에 ${won(b.price - b.want)} 더 비싸요`}</Mark>}</div>)}
        {!thumb && <><button className="wc-btn is-text tw-start" aria-expanded={all} onClick={() => setAll(!all)}>{all ? '다른 줄만 보기' : `모든 줄 보기 (${list.length})`}</button>
          {near.map((b) => <Line key={b.id} icon="info">{josa(b.name, '은/는')} 하나에 {won(b.price - b.want)} 달라요. 회사가 정한 {slack}% 안이라 넘어가요</Line>)}
          {!send.done && <>{diff.length > 0 && <fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>어떻게 할까요?</legend><div className="sv-picks"><Pick name={`${id}w`} on={way === '받은'} onPick={() => { setWay('받은'); setBad(false); }} title={`맞는 만큼 ${won(total - gap)}만 주기`} note="나머지는 받은 뒤에 줘요" /><Pick name={`${id}w`} on={way === '물음'} onPick={() => { setWay('물음'); setBad(false); }} title="거래처에 물어보기" note="다른 곳을 표시해서 보내요" /></div>{bad && <small id={`${id}e`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>}
            {send.failed && <Notice title="넘기지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label={way === '물음' ? '물어보기' : '회계팀에 넘기기'} busy="보내는 중" again="다시 하기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 늦는 물건 ── */

const ROUTES = [['기다림', '올 때까지 기다리기', '더 드는 돈 없음', '만들기가 4일 멈춰요'], ['나눔', '반을 먼저 받기', '배송비 60,000원', '멈추지 않아요'], ['다른', '든든쇠에서 사기', '200,000원 더', '멈추지 않아요. 1월 6일에 와요']];
const TELL = ['만드는 팀', '하늘푸드 (기다리는 고객)'];

/** 언제 무엇이 멈추는지 먼저 쓴다. 길마다 돈과 날을 나란히 두고, 정하면 누구에게 알릴지 묻는다. */
export function SupplyDelay({ thumb = false }: P = {}) {
  const [way, setWay] = useState('');
  const [tell, setTell] = useState<string[]>([TELL[0]]);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setWay(s === 'failed' ? '나눔' : ''); setTell([TELL[0]]); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const free = demo.is('free'), dark = demo.is('dark');
  const go = () => { if (!way) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ free: '버틸 수 있음', dark: '새 날을 모름' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="바른쇠 손잡이 500개" title={send.done ? `${ROUTES.find(([k]) => k === way)![1]}로 정했어요` : free ? '늦지만 멈추는 일은 없어요' : '1월 8일부터 서랍장을 못 만들어요'} sub={send.done ? (tell.length ? `${tell.join(', ')}에 알렸어요` : '아무에게도 알리지 않았어요') : free ? '있는 것으로 1월 20일까지 만들 수 있어요' : '있는 손잡이로 1월 7일까지만 만들 수 있어요'} />
        <Off demo={demo} text="아까 받은 내용이에요. 이어지면 정할 수 있어요." />
        <Kv rows={[['오기로 한 날', '1월 4일 월요일'], ['새 날', dark ? <Mark key="d" state="warn" icon="help">아직 몰라요</Mark> : <b key="d">1월 12일 화요일</b>]]} />
        <blockquote className="ai-box">{dark ? '기계가 멈춰서 언제 될지 아직 모르겠어요.' : '기계를 고치느라 8일 늦어요. 반은 1월 5일에 보낼 수 있어요.'}</blockquote>
        {!thumb && !send.done && !free && <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>어떻게 할까요?</legend><div className="sv-picks">{ROUTES.map(([k, a, b, c]) => { const off = dark && k === '나눔'; return <Pick key={k} name={`${id}r`} on={way === k} off={off} onPick={() => { setWay(k); setBad(false); }} title={a} note={off ? '보낼 수 있는 날을 몰라서 지금은 안 돼요' : dark && k === '기다림' ? '며칠 멈출지 몰라요' : `${b} · ${c}`} />; })}</div>{bad && <small id={`${id}e`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>
          <div role="group" aria-label="누구에게 알릴까요?"><h4>누구에게 알릴까요?</h4><div className="ai-list">{TELL.map((t) => <Check key={t} on={tell.includes(t)} onFlip={() => setTell(tell.includes(t) ? tell.filter((x) => x !== t) : [...tell, t])} title={t} />)}</div></div>
          {send.failed && <Notice title="정하지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="정하고 알리기" busy="알리는 중" again="다시 하기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 정한 값으로 사기 ── */

/** 산 수와 지난 날을 함께 보인다. 남은 수를 넘는 것은 어떤 값인지 미리 쓴다. */
export function SupplyContract({ thumb = false, all = 10000, least = 9000, price = 580, plain = 640, fine = 50 }: P & { all?: number; least?: number; price?: number; plain?: number; fine?: number } = {}) {
  const [n, setN] = useState('1000');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setN(s === 'over' ? '5000' : '1000'); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const used = demo.is('pace') ? 8400 : demo.is('gone') ? all : 6200, left = all - used, want = num(n), inside = Math.min(want, left), extra = want - inside, sum = inside * price + extra * plain, short = least - used - want, time = 82;
  const go = () => { if (!want) { setBad(true); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ pace: '알맞게 씀', over: '남은 것을 넘음', gone: '다 씀' }} show={{ loading: <Loading what="계약" title="포장 상자 계약" shape="text" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`종이나라, 포장 상자 하나에 ${won(price)}`} title={send.done ? `${comma(want)}개를 주문했어요` : left ? `${comma(left)}개를 이 값에 더 살 수 있어요` : '이 값으로 살 수를 다 썼어요'} sub="2월 28일 일요일에 끝나요. 저절로 이어지지 않아요" />
        <Off demo={demo} text="아까 받은 수예요. 이어지면 주문할 수 있어요." />
        <div className="of-meter"><p><b>산 수</b><span>{comma(used)} / {comma(all)}개, {Math.round((used / all) * 100)}%</span></p><Bar parts={[used]} all={all} mark={(all * time) / 100} /><p className="wc-muted"><span>지난 날은 {time}%예요{used / all < time / 100 - 0.05 ? '. 산 것이 더 적어요' : ''}</span></p></div>
        {!send.done && short > 0 && <Notice kind="info" title={`2월까지 ${comma(short + want)}개를 더 사야 해요`} text={`${comma(least)}개를 못 채우면 모자란 하나마다 ${won(fine)}을 내기로 했어요.`} />}
        {!thumb && !send.done && <><Field label="이번에 살 수" unit="개" at={box} value={n} onChange={(v) => { setN(v.replace(/\D/g, '')); setBad(false); }} err={bad && '몇 개인지 넣어 주세요'} />
          {extra > 0 && <Line icon="info">{comma(extra)}개는 정한 수를 넘어서 하나에 {won(plain)}이에요</Line>}
          <div className="ou-sum"><p role="status"><b>{won(sum)}</b><span>세금 빼고</span></p></div>{send.failed && <Notice title="주문하지 못했어요" text="적은 수는 그대로 있어요." />}<Go send={send} demo={demo} label="이 값으로 주문하기" busy="주문하는 중" again="다시 주문하기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '주문하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

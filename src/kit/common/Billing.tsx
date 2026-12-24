import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
import { Pick, Say, won } from './Place';
import { Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';

/*
 * WSDS 1.9.0 결제·구독·계정 관리 8종.
 * 카드·금액·사람·기기는 모두 예시다. 실제로 결제하거나 메일을 보내지 않는다.
 */
type P = { thumb?: boolean };

/* ── 결제 수단 ── */

type Card = { id: string; name: string; tail: string; until: string; icon: IconName; bad?: string };
const CARDS: Card[] = [
  { id: 'a', name: '하늘카드', tail: '1234', until: '2028년 5월까지', icon: 'credit_card' },
  { id: 'b', name: '바다은행 계좌', tail: '9087', until: '바로 빠져나가요', icon: 'account_balance' },
  { id: 'c', name: '구름카드', tail: '5520', until: '', icon: 'credit_card', bad: '2026년 11월에 기한이 끝났어요' },
];

/** 끝 네 자리만 보인다. 기한이 지난 카드는 숨기지 않고 고치는 길을 준다. */
export function PaymentMethod({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [cards, setCards] = useState(CARDS);
  const [pick, setPick] = useState('a');
  const [base, setBase] = useState('a');
  const [gone, setGone] = useState<{ card: Card; at: number } | null>(null);
  const [ask, setAsk] = useState<string | null>(null);
  const [say, setSay] = useState('');
  const id = useId();
  const spell = (c: Card) => `${c.name}, 끝 번호 ${c.tail.split('').join(' ')}`;
  const focus = (sel: string) => setTimeout(() => document.querySelector<HTMLElement>(sel)?.focus());
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        {demo.is('failed') && <Notice title="결제하지 못했어요" text="카드사가 거절했어요. 돈은 나가지 않았어요. 다른 수단을 골라도 돼요." action="다시 결제" onAction={() => { demo.back(); setSay('결제했어요.'); }} />}
        <fieldset className="sv-picks"><legend>결제 수단</legend>{cards.map((c) => (
          <Pick key={c.id} name={id} on={pick === c.id} off={!!c.bad} onPick={() => { setPick(c.id); setSay(''); }}
            title={<><Icon name={c.icon} size={20} /><span aria-hidden="true">{c.name} ···· {c.tail}</span><span className="wc-visually-hidden">{spell(c)}</span>{base === c.id && <span className="ai-none">기본</span>}</>} note={c.bad ?? c.until}>
            {ask === c.id
              ? <div className="wc-row sv-ask" role="group" aria-label={`${c.name} 지우기 확인`}><span className="ai-grow">{josa(c.name, '을/를')} 지울까요?</span><button className="wc-btn is-outline" autoFocus onClick={() => { setAsk(null); focus(`[data-del="${c.id}"]`); }}>그대로 두기</button><button className="wc-btn is-outline sv-danger" onClick={() => { setCards(cards.filter((x) => x !== c)); setGone({ card: c, at: cards.indexOf(c) }); setAsk(null); if (pick === c.id) setPick(base); setSay(''); focus('[data-undo]'); }}>지우기</button></div>
              : (c.bad || pick === c.id) && <div className="wc-row sv-acts">
                  {c.bad
                    ? <button className="wc-btn is-outline" aria-label={`${c.name} 기한 고치기`} onClick={() => { setCards(cards.map((x) => (x === c ? { ...x, bad: undefined, until: '2030년 11월까지' } : x))); setPick(c.id); setSay('기한을 고쳤어요. 이제 쓸 수 있어요.'); }}>기한 고치기</button>
                    : base !== c.id && <button className="wc-btn is-outline" aria-label={`${josa(c.name, '을/를')} 기본으로 하기`} onClick={() => { setBase(c.id); setSay(`기본 결제 수단을 ${josa(c.name, '으로/로')} 바꿨어요.`); }}>기본으로 하기</button>}
                  {base === c.id ? <span className="wc-muted">구독에 쓰고 있어요. 지우려면 기본을 먼저 바꿔 주세요.</span> : <button className="wc-btn is-text" data-del={c.id} aria-label={`${c.name} 지우기`} onClick={() => setAsk(c.id)}>지우기</button>}
                </div>}
          </Pick>))}</fieldset>
        {gone && <div className="ai-undo"><span className="ai-grow">{josa(gone.card.name, '을/를')} 지웠어요.</span><button className="wc-btn is-text" data-undo="" onClick={() => { setCards([...cards.slice(0, gone.at), gone.card, ...cards.slice(gone.at)]); setGone(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <button className="wc-btn is-outline" onClick={() => setSay('결제 회사의 입력 화면이 열려요. 앱은 카드 번호를 받지 않아요.')}><Icon name="add" size={18} />새 결제 수단</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 결제 금액 요약 ── */

/** 꼭 내야 하는 돈을 처음부터 보이고 버튼에 금액을 쓴다. */
export function OrderSummary({ thumb = false }: P = {}) {
  const demo = useDemoState(() => { setState('ready'); setSay(''); });
  const [code, setCode] = useState('');
  const [cut, setCut] = useState(0);
  const [bad, setBad] = useState('');
  const [state, setState] = useState<'ready' | 'run' | 'done'>('ready');
  const [say, setSay] = useState('');
  const id = useId();
  const later = useLater();
  const item = demo.is('changed') ? 22000 : 20000;
  const total = demo.is('free') ? 0 : item + 3000 - cut;
  const apply = () => {
    const c = code.trim().toUpperCase();
    if (c === 'WINTER') { setCut(2000); setBad(''); setSay(`2,000원 할인했어요. 낼 돈은 ${won(item + 1000)}이에요.`); }
    else { setBad(c ? `${c} 코드는 12월 20일에 끝났어요. 다른 코드를 써 주세요.` : '할인 코드를 써 주세요.'); setSay(''); }
  };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ changed: '값이 바뀜', free: '0원' }}>
      <div className="wc ai">
        <section className="ai-box" aria-labelledby={`${id}t`}>
          <h3 id={`${id}t`}>결제 금액</h3>
          {demo.is('changed') && state === 'ready' && <Notice kind="info" title="고르는 동안 값이 2,000원 올랐어요" text="그림책 2권이 20,000원에서 22,000원이 됐어요. 바뀐 값으로 낼지 확인해 주세요." />}
          <dl className="sv-sum"><div><dt>그림책 2권</dt><dd>{won(item)}</dd></div><div><dt>빠른 배송</dt><dd>{won(3000)}</dd></div>{demo.is('free') ? <div data-cut=""><dt>선물 카드</dt><dd>−{won(item + 3000)}</dd></div> : cut > 0 && <div data-cut=""><dt>겨울 할인</dt><dd>−{won(cut)}</dd></div>}<div data-total=""><dt>낼 돈 <small>세금 포함</small></dt><dd>{won(total)}</dd></div></dl>
          {state === 'done' || demo.is('free') ? null : cut > 0
            ? state === 'ready' && <div className="ai-undo sv-code-on"><span className="ai-grow">WINTER 적용</span><button className="wc-btn is-text" aria-label="할인 코드 WINTER 빼기" onClick={() => { setCut(0); setSay(`할인을 뺐어요. 낼 돈은 ${won(item + 3000)}이에요.`); }}>빼기</button></div>
            : <form className="ai-field" onSubmit={(e) => { e.preventDefault(); apply(); }}><label htmlFor={id}>할인 코드 (예시: WINTER)</label><div className="ai-line-form"><input id={id} className="wc-input" value={code} autoCapitalize="characters" aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setCode(e.target.value); setBad(''); }} /><button className="wc-btn is-outline">적용</button></div><span id={`${id}e`} className="wc-error" role="alert">{bad}</span></form>}
        </section>
        <button className="wc-btn is-filled is-wide" aria-disabled={state !== 'ready' || undefined} onClick={() => { if (state !== 'ready') return; setState('run'); setSay(demo.is('free') ? '주문하고 있어요.' : '결제하고 있어요.'); later(900, () => { setState('done'); setSay(demo.is('free') ? '주문했어요. 돈은 나가지 않았어요.' : '결제했어요. 영수증을 메일로 보냈어요.'); }); }}>{state === 'done' ? demo.is('free') ? '주문했어요' : `${won(total)} 냈어요` : demo.is('free') ? '돈 내지 않고 주문하기' : `${won(total)} 내기`}</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 구독 관리 ── */

/** 다음에 언제 얼마가 나가는지 쓴다. 해지를 바꾸기와 같은 자리에 둔다. */
export function SubscriptionCard({ thumb = false }: P = {}) {
  const demo = useDemoState(() => { setState('on'); setSay(''); });
  const [state, setState] = useState<'on' | 'rest' | 'end'>('on');
  const [fail, setFail] = useState(true);
  const [say, setSay] = useState('');
  const id = useId();
  const go = (s: typeof state, t: string) => { setState(s); setSay(t); };
  const word = { on: '쓰는 중', rest: '쉬는 중', end: demo.is('trial') ? '1월 5일에 끝나요' : '1월 11일에 끝나요' }[state];
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ trial: '무료로 써 보는 중' }}>
      <div className="wc ai">
        <section className="ai-answer" aria-labelledby={`${id}a`}>
          <span className="ai-mark" data-state={state}>{demo.is('trial') && state === 'on' ? '무료로 쓰는 중' : word}</span>
          <h3 id={`${id}a`}>공부 플러스 · 달마다</h3>
          <dl className="ai-facts">{state === 'on' && (demo.is('trial') ? <><dt>무료</dt><dd>2027년 1월 5일까지, 13일 남았어요</dd><dt>첫 결제</dt><dd>2027년 1월 6일, {won(4900)}. 이틀 전에 알려 드려요</dd></> : <><dt>다음 결제</dt><dd>2027년 1월 12일, {won(4900)}</dd></>)}{state === 'rest' && <><dt>다시 시작</dt><dd>2027년 2월 12일, {won(4900)}</dd></>}{state === 'end' && <><dt>다음 결제</dt><dd>없어요</dd></>}<dt>결제 수단</dt><dd>하늘카드 ···· 1234</dd></dl>
          <div className="wc-row">
            {state === 'on'
              ? <><button className="wc-btn is-outline" aria-label="공부 플러스 요금제 바꾸기" onClick={() => setSay('요금제 고르기 화면으로 가요.')}>바꾸기</button><button className="wc-btn is-outline" aria-label="공부 플러스 한 달 쉬기" onClick={() => go('rest', '한 달 쉬어요. 1월에는 돈이 나가지 않아요.')}>한 달 쉬기</button><button className="wc-btn is-outline" aria-label="공부 플러스 해지" onClick={() => go('end', demo.is('trial') ? '해지했어요. 1월 5일까지 무료로 쓰고 돈은 나가지 않아요.' : '해지했어요. 1월 11일까지 쓸 수 있어요.')}>해지</button></>
              : <button className="wc-btn is-filled" onClick={() => go('on', demo.is('trial') ? '다시 쓰고 있어요. 첫 결제는 1월 6일이에요.' : '다시 쓰고 있어요. 다음 결제는 1월 12일이에요.')}>{state === 'rest' ? '바로 다시 쓰기' : '해지 되돌리기'}</button>}
          </div>
        </section>
        <section className="ai-answer" aria-labelledby={`${id}b`}>
          <span className="ai-mark" data-state={fail ? 'fail' : 'on'}>{fail ? '결제하지 못했어요' : '쓰는 중'}</span>
          <h3 id={`${id}b`}>구름 저장소 · 해마다</h3>
          {fail ? <p className="ai-warn"><Icon name="warning" size={18} />카드 기한이 끝났어요. 12월 30일까지는 그대로 쓸 수 있어요.</p> : <dl className="ai-facts"><dt>다음 결제</dt><dd>2027년 12월 23일, {won(24000)}</dd></dl>}
          {fail && <div className="wc-row"><button className="wc-btn is-filled" aria-label="하늘카드로 24,000원 내기, 구름 저장소" onClick={() => { setFail(false); setSay('하늘카드로 24,000원을 냈어요.'); }}>하늘카드로 24,000원 내기</button></div>}
        </section>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 해지하기 ── */

const WHY = ['값이 부담돼요', '자주 안 써요', '필요한 기능이 없어요'];

/** 한 화면에서 끝낸다. 다른 길은 한 번만, 두 버튼의 크기는 같게. */
export function CancelFlow({ thumb = false }: P = {}) {
  const demo = useDemoState(() => setState('ask'));
  const [state, setState] = useState<'ask' | 'off' | 'rest' | 'keep' | 'undone'>('ask');
  const [why, setWhy] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const go = (s: typeof state) => { setState(s); setTimeout(() => title.current?.focus()); };
  if (state !== 'ask') {
    const [t, d, b] = { off: ['해지했어요', '1월 11일까지 그대로 쓸 수 있어요. 확인 메일을 보냈어요.', '해지 되돌리기'], rest: ['한 달 쉬어요', '2월 12일에 다시 시작해요. 그동안 돈이 나가지 않아요.', '쉬기 되돌리기'], keep: ['그대로 두었어요', '다음 결제는 1월 12일 4,900원이에요.', '해지 다시 보기'], undone: ['다시 쓰고 있어요', '다음 결제는 1월 12일 4,900원이에요.', '해지 다시 보기'] }[state];
    return <States demo={demo} thumb={thumb} show={{ failed: null }}><div className="wc ai"><section className="ai-box"><h3 ref={title} tabIndex={-1}>{t}</h3><p>{d}</p><button className="wc-btn is-outline" onClick={() => go(state === 'off' || state === 'rest' ? 'undone' : 'ask')}>{b}</button></section></div></States>;
  }
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        {demo.is('failed') && <Notice title="해지하지 못했어요" text="아직 쓰는 중이에요. 연결을 확인한 뒤 다시 해 주세요. 1월 12일 전에 해지하면 돈이 나가지 않아요." action="다시 해지하기" onAction={() => { demo.back(); go('off'); }} />}
        <h3 ref={title} tabIndex={-1}>공부 플러스를 해지할까요?</h3>
        <p>1월 11일까지 쓸 수 있고, 1월 12일부터 돈이 나가지 않아요.</p>
        <div className="sv-two">
          <section aria-labelledby={`${id}l`}><h4 id={`${id}l`}>1월 12일부터 못 쓰는 것</h4><ul><li><Icon name="close" size={18} />모의시험 모두 풀기</li><li><Icon name="close" size={18} />광고 없이 보기</li></ul></section>
          <section aria-labelledby={`${id}k`}><h4 id={`${id}k`}>그대로 남는 것</h4><ul><li><Icon name="check" size={18} />공부 기록과 오답 노트</li><li><Icon name="check" size={18} />무료 문제</li></ul></section>
        </div>
        <p className="ai-box sv-picked"><span className="ai-grow">잠깐 쉬고 싶다면 한 달 동안 돈을 내지 않고 멈출 수 있어요.</span><button className="wc-btn is-outline" onClick={() => go('rest')}>한 달 쉬기</button></p>
        <fieldset className="sv-ways"><legend>그만두는 까닭 (고르지 않아도 돼요)</legend>{WHY.map((w) => <button key={w} type="button" className="ai-chip" aria-pressed={why === w} onClick={() => setWhy(why === w ? '' : w)}>{w}</button>)}</fieldset>
        <div className="sv-same"><button className="wc-btn is-outline" onClick={() => go('keep')}>그대로 두기</button><button className="wc-btn is-outline sv-danger" onClick={() => go('off')}>해지하기</button></div>
        {!thumb && <p className="wc-muted">해지한 뒤에도 1월 11일까지 되돌릴 수 있어요.</p>}
      </div>
    </States>
  );
}

/* ── 청구 내역 ── */

type Bill = { day: string; what: string; cost: number; state: 'paid' | 'fail' | 'back' | 'wait'; note?: string };
const BILLS: Record<string, Bill[]> = {
  2026: [
    { day: '12월 12일', what: '공부 플러스', cost: 4900, state: 'fail', note: '카드 한도가 넘었어요' },
    { day: '11월 12일', what: '공부 플러스', cost: 4900, state: 'paid' },
    { day: '10월 20일', what: '문제집 묶음', cost: 9900, state: 'back', note: '10월 22일 환불 9,900원' },
    { day: '10월 12일', what: '공부 플러스', cost: 4900, state: 'paid' },
  ],
  2025: [{ day: '12월 12일', what: '공부 플러스', cost: 4900, state: 'paid' }],
};
const BILL = { paid: '냈어요', fail: '내지 못했어요', back: '환불했어요', wait: '처리하고 있어요' };

/** 실패와 환불을 숨기지 않는다. 합계가 무엇을 뺀 값인지 쓴다. */
export function BillingHistory({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [year, setYear] = useState('2026');
  const [bills, setBills] = useState(BILLS);
  const [say, setSay] = useState('');
  const id = useId();
  const rows: Bill[] = demo.is('pending') && year === '2026' ? [{ day: '12월 23일', what: '문제집 묶음', cost: 9900, state: 'wait', note: '은행의 답을 기다려요. 하루쯤 걸려요' }, ...bills[year]] : bills[year];
  const sum = rows.filter((b) => b.state === 'paid').reduce((n, b) => n + b.cost, 0);
  return (
    <States demo={demo} thumb={thumb} more={{ pending: '처리 중' }} show={{
        loading: <Loading what="청구 내역" shape="table" title="청구 내역" />,
        empty: <Message icon="receipt" heading="청구 내역" title="아직 낸 돈이 없어요" text="처음 결제하면 날짜와 영수증이 여기에 쌓여요." />,
      }}>
      <div className="wc ai">
        <AiHead title="청구 내역" sub={`${year}년에 낸 돈 ${won(sum)} · ${demo.is('pending') ? '환불, 실패, 처리 중인 것은' : '환불과 실패는'} 뺐어요`}><label className="sv-year" htmlFor={id}><span className="wc-visually-hidden">해</span><select id={id} className="ws-select" value={year} onChange={(e) => { setYear(e.target.value); setSay(`${e.target.value}년 결제 ${bills[e.target.value].length}개`); }}>{['2026', '2025'].map((y) => <option key={y} value={y}>{y}년</option>)}</select></label></AiHead>
        <table className="sv-bills"><caption className="wc-visually-hidden">{year}년 결제</caption><thead><tr><th scope="col">날짜</th><th scope="col">내용</th><th scope="col">금액</th><th scope="col">상태</th><th scope="col"><span className="wc-visually-hidden">할 일</span></th></tr></thead>
          <tbody>{rows.map((b) => <tr key={b.day} data-state={b.state}><th scope="row">{b.day}</th><td>{b.what}</td><td>{won(b.cost)}</td><td><b>{BILL[b.state]}</b>{b.note && <small>{b.note}</small>}</td><td>{b.state === 'fail'
            ? <button className="wc-btn is-outline" aria-label={`${b.day} ${b.what} 다시 결제`} onClick={() => { setBills({ ...bills, [year]: rows.map((x) => (x === b ? { ...x, state: 'paid', note: undefined } : x)) }); setSay(`${b.what} ${won(b.cost)}을 냈어요.`); }}>다시 결제</button>
            : <button className="wc-icon-btn" aria-label={`${year}년 ${b.day} ${b.what} 영수증 받기`} onClick={() => setSay(`예시라서 파일을 만들지 않았어요. 이름은 ${year}-${b.day.replace('월 ', '-').replace('일', '')}-${b.what}.pdf예요.`)}><Icon name="download" size={20} /></button>}</td></tr>)}</tbody></table>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 구성원 초대 ── */

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEAM = ['minji@example.com', 'haru@example.com'];
const SEATS = 5;

/** 여러 메일을 한 번에 넣고, 자리가 모자라면 늘어날 돈을 먼저 알린다. */
export function MemberInvite({ thumb = false }: P = {}) {
  const [text, setText] = useState('');
  const [list, setList] = useState(['sora@example.com', 'jun@example']);
  const [wait, setWait] = useState(['nari@example.com']);
  const [role, setRole] = useState('보기만');
  const [say, setSay] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const why = (m: string) => (!MAIL.test(m) ? '주소가 덜 됐어요' : TEAM.includes(m) ? '이미 있는 사람' : wait.includes(m) ? '이미 초대했어요' : '');
  const good = list.filter((m) => !why(m));
  const bad = list.filter(why);
  const over = Math.max(0, TEAM.length + wait.length + good.length - SEATS);
  const add = (raw: string) => { const m = raw.split(/[\s,;]+/).filter(Boolean).map((x) => x.toLowerCase()); if (m.length) setList([...new Set([...list, ...m])]); setText(''); };
  return (
    <div className="wc ai">
      <AiHead title="사람 초대하기" sub={`자리 ${SEATS}개 가운데 ${TEAM.length + wait.length}개를 쓰고 있어요.`} />
      <form className="ai-field" noValidate onSubmit={(e) => { e.preventDefault(); if (text.trim()) { add(text); return; } if (!good.length) return; setWait([...wait, ...good]); setList(bad); setSay(`${good.length}명에게 초대를 보냈어요. 7일 안에 받아야 해요.`); input.current?.focus(); }}>
        <label htmlFor={id}>메일 주소 (여러 개는 쉼표나 띄어쓰기로)</label>
        {list.length > 0 && <ul className="ai-files" aria-label="초대할 사람">{list.map((m) => <li key={m} className="ai-pill" data-bad={why(m) || undefined}>{why(m) && <Icon name="error" size={18} />}<span>{m}{why(m) && <small>{why(m)}</small>}</span><button type="button" className="wc-icon-btn" aria-label={`${m} 빼기`} onClick={() => { setList(list.filter((x) => x !== m)); input.current?.focus(); }}><Icon name="close" size={18} /></button></li>)}</ul>}
        <input ref={input} id={id} className="wc-input" type="text" inputMode="email" autoComplete="off" value={text} aria-describedby={`${id}e`} onChange={(e) => (/[,;\s]$/.test(e.target.value) ? add(e.target.value) : setText(e.target.value))} onPaste={(e) => { e.preventDefault(); add(text + e.clipboardData.getData('text')); }} />
        <span id={`${id}e`} className="wc-error">{bad.length > 0 && `${bad.length}명은 보낼 수 없어요. 까닭을 확인해 주세요.`}</span>
        <label htmlFor={`${id}r`}>역할</label>
        <select id={`${id}r`} className="ws-select" value={role} onChange={(e) => setRole(e.target.value)}>{['보기만', '고치기', '관리자'].map((r) => <option key={r}>{r}</option>)}</select>
        {over > 0 && <p className="ai-warn"><Icon name="warning" size={18} />자리가 {over}개 모자라요. 보내면 달마다 {won(over * 6000)}이 늘어요.</p>}
        <button className="wc-btn is-filled" disabled={!good.length && !text.trim()}>{good.length ? `${good.length}명 초대${over ? `, 달마다 ${won(over * 6000)} 더 내기` : ''}` : '초대 보내기'}</button>
      </form>
      <section aria-labelledby={`${id}w`}><h4 id={`${id}w`}>기다리는 초대 {wait.length}개</h4><ul className="ai-list">{wait.map((m) => <li key={m}><span className="ai-grow"><b>{m}</b><small>12월 30일에 끝나요</small></span><button className="wc-btn is-text" aria-label={`${m} 초대 취소`} onClick={() => { setWait(wait.filter((x) => x !== m)); setSay(`${m} 초대를 취소했어요. 보낸 링크는 더 쓸 수 없어요.`); input.current?.focus(); }}>취소</button></li>)}</ul></section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 알림 설정 ── */

const WAYS = ['앱', '메일', '문자'];
const KINDS: [string, string, boolean[], string?][] = [
  ['댓글과 답글', '내 글에 달린 말', [true, true, false]],
  ['공부 시간', '정해 둔 시간에 알림', [true, false, false]],
  ['보안', '새 기기 로그인, 비밀번호 바뀜', [true, true, true], '계정을 지키는 알림이라 끌 수 없어요'],
  ['광고와 행사', '할인, 새 상품', [false, false, false]],
];

/** 종류와 받는 곳마다 켠다. 광고는 처음에 꺼 두고, 끌 수 없는 것은 까닭을 쓴다. */
export function NotificationSettings({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState(KINDS.map((k) => k[2]));
  const [before, setBefore] = useState<boolean[][] | null>(null);
  const [quiet, setQuiet] = useState(true);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ blocked: '기기에서 막힘' }}>
      <div className="wc ai">
        <AiHead title="알림 설정"><button className="wc-btn is-outline" onClick={() => { if (before) { setOn(before); setBefore(null); setSay('알림을 앞에 정한 대로 되돌렸어요.'); } else { setBefore(on); setOn(on.map((r, i) => (KINDS[i][3] ? r : [false, false, false]))); setSay('보안 알림을 빼고 모두 껐어요.'); } }}>{before ? '되돌리기' : '모두 끄기'}</button></AiHead>
        {demo.is('blocked') && <Notice kind="info" title="이 기기에서 앱 알림이 꺼져 있어요" text="앱 칸을 켜도 소리와 배너가 오지 않아요. 메일과 문자는 그대로 와요." action="기기 설정 열기" onAction={() => setSay('예시라서 기기 설정을 열지 않았어요.')} />}
        {demo.is('failed') && <Notice title="알림 설정을 저장하지 못했어요" text="지금 보이는 것은 앞에 저장한 설정이에요." action="다시 저장" onAction={() => { demo.back(); setSay('알림 설정을 저장했어요.'); }} />}
        <table className="sv-bell"><caption className="wc-visually-hidden">알림 종류와 받는 곳</caption><thead><tr><th scope="col">종류</th>{WAYS.map((w) => <th key={w} scope="col">{w}</th>)}</tr></thead>
          <tbody>{KINDS.map(([name, what, , fixed], r) => <tr key={name}><th scope="row">{name}<small id={`${id}${r}`}>{fixed ?? what}</small></th>{WAYS.map((w, c) => <td key={w}><label><input type="checkbox" aria-label={`${name}, ${josa(w, '으로/로')} 받기`} aria-describedby={fixed ? `${id}${r}` : undefined} checked={on[r][c]} disabled={!!fixed} onChange={(e) => { const v = e.target.checked; setOn(on.map((x, i) => (i === r ? x.map((y, j) => (j === c ? v : y)) : x))); setBefore(null); setSay(`${name}, ${w} ${v ? '켰어요' : '껐어요'}.`); }} /></label></td>)}</tr>)}</tbody></table>
        <label className="ai-toggle sv-quiet"><span className="ai-grow"><b>쉬는 시간</b><small>오후 10시~오전 7시에는 소리 없이 쌓아 둬요. 보안 알림은 그대로 와요.</small></span><input type="checkbox" role="switch" checked={quiet} onChange={(e) => { setQuiet(e.target.checked); setSay(e.target.checked ? '쉬는 시간을 켰어요.' : '쉬는 시간을 껐어요.'); }} /></label>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 로그인한 기기 ── */

type Device = { id: string; name: string; icon: IconName; where: string; when: string; odd?: boolean };
const DEVICES: Device[] = [
  { id: 'me', name: '내 휴대전화', icon: 'mobile', where: '새벽시 근처', when: '지금' },
  { id: 'pc', name: '창가 노트북', icon: 'computer', where: '새벽시 근처', when: '어제 오후 3시' },
  { id: 'tab', name: '거실 태블릿', icon: 'tablet', where: '새벽시 근처', when: '12월 2일' },
  { id: 'odd', name: '이름 모를 컴퓨터', icon: 'computer', where: '바다시 근처', when: '오늘 오전 4시', odd: true },
];

/** 지금 기기를 맨 위에 두고, 끊은 결과를 알린다. */
export function DeviceSessions({ thumb = false }: P = {}) {
  const [list, setList] = useState(DEVICES);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const others = list.length - 1;
  const cut = (d: Device) => {
    const i = list.indexOf(d);
    const next = list[i + 1] ?? list[i - 1];
    setList(list.filter((x) => x !== d));
    setSay(`${josa(d.name, '을/를')} 로그아웃했어요.${d.odd ? ' 비밀번호도 바꿔 주세요.' : ''}`);
    setTimeout(() => (document.querySelector<HTMLElement>(`[data-out="${next.id}"]`) ?? title.current)?.focus());
  };
  const demo = useDemoState((s) => { if (s === 'failed') setList(DEVICES); });
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>로그인한 기기 {list.length}대</h3>
        {demo.is('failed') && <Notice title={`${josa(DEVICES[1].name, '을/를')} 로그아웃하지 못했어요`} text="아직 로그인되어 있어요. 연결을 확인한 뒤 다시 시도해 주세요." action="다시 로그아웃" onAction={() => { demo.back(); cut(DEVICES[1]); }} />}
        <ul className="ai-list sv-devices">{list.map((d) => <li key={d.id} data-odd={d.odd || undefined}><Icon name={d.icon} size={24} /><span className="ai-grow"><b>{d.name}</b><small>{d.where}(대략) · {d.when}</small>{d.odd && <small className="sv-bad"><Icon name="warning" size={16} />처음 보는 곳이에요</small>}</span>{d.id === 'me' ? <span className="ai-none">이 기기</span> : <button className="wc-btn is-outline" data-out={d.id} aria-label={`${d.name} 로그아웃`} onClick={() => cut(d)}>로그아웃</button>}</li>)}</ul>
        {others > 0 && (ask
          ? <div className="ai-box" role="group" aria-label="모두 로그아웃 확인"><p>이 기기를 빼고 {others}대를 로그아웃할까요?</p><div className="wc-row"><button className="wc-btn is-outline" autoFocus onClick={() => setAsk(false)}>그대로 두기</button><button className="wc-btn is-outline sv-danger" onClick={() => { setList(list.slice(0, 1)); setAsk(false); setSay(`${others}대를 로그아웃했어요.`); setTimeout(() => title.current?.focus()); }}>{others}대 로그아웃</button></div></div>
          : <button className="wc-btn is-outline" onClick={() => setAsk(true)}>다른 기기 모두 로그아웃</button>)}
        <p className="wc-muted">곳은 인터넷 주소로 어림한 거라 실제와 다를 수 있어요.</p>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

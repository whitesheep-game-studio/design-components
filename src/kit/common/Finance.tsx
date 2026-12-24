import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Say, won } from './Place';
import { LoadError, Loading, Notice, States, useDemoState } from './States';
import './common.css';
import './study.css';

/*
 * WSDS 1.10.0 회계·금융 8종.
 * 은행·회사·금액은 모두 지어낸 예시다. 은행이나 국세청에 연결하지 않고, 돈을 보내지 않는다.
 */
type P = { thumb?: boolean };

/** 금액 아래에 붙이는 읽는 말. 1,234,500 → 123만 4,500원 */
const spoken = (n: number) => {
  const man = Math.floor(n / 10000);
  const rest = n % 10000;
  return `${man ? `${man.toLocaleString('ko-KR')}만` : ''}${man && rest ? ' ' : ''}${rest || !man ? rest.toLocaleString('ko-KR') : ''}${man && !rest ? ' ' : ''}원`;
};

/* ── 계좌 카드 ── */

const ACCOUNTS = [
  { id: 'main', bank: '바다은행', name: '생활비 통장', tail: '9087', left: 1284500, free: 1254500, why: '카드 대금 30,000원이 곧 빠져나가요' },
  { id: 'save', bank: '하늘은행', name: '모으는 통장', tail: '3310', left: 5200000, free: 5200000 },
];

/** 기준 시각을 잔액 옆에 두고, 끊긴 계좌를 0원으로 보이지 않는다. */
export function AccountCard({ thumb = false }: P = {}) {
  const [hide, setHide] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const money = (n: number) => (hide ? '잔액 가림' : won(n));
  return (
    <div className="wc ai">
      <AiHead title="내 계좌" sub="오후 2시 5분 기준"><button className="wc-btn is-outline" aria-pressed={hide} onClick={() => { setHide(!hide); setSay(hide ? '잔액을 보여요.' : '모든 계좌의 잔액을 가렸어요.'); }}><Icon name={hide ? 'visibility_off' : 'visibility'} size={18} />잔액 가리기</button></AiHead>
      <p className="st-total"><span>연결된 2개 합계</span><strong>{money(ACCOUNTS.reduce((n, a) => n + a.left, 0))}</strong><small>구름은행 1개는 뺐어요</small></p>
      {ACCOUNTS.map((a) => (
        <article key={a.id} className="ai-answer" aria-labelledby={id + a.id}>
          <div className="ai-head"><div><h4 id={id + a.id} className="st-name">{a.name}</h4><small><span aria-hidden="true">{a.bank} ···· {a.tail}</span><span className="wc-visually-hidden">{a.bank}, 끝 번호 {[...a.tail].join(' ')}</span></small></div><strong className="st-money">{money(a.left)}</strong></div>
          {a.why && !hide && <p className="wc-muted">쓸 수 있는 돈 {won(a.free)} · {a.why}</p>}
          <div className="wc-row"><button className="wc-btn is-filled" aria-label={`${a.name}에서 보내기`} onClick={() => setSay(`예시라서 ${josa(a.name, '으로/로')} 보내기 화면을 열지 않았어요.`)}>보내기</button><button className="wc-btn is-outline" aria-label={`${a.name} 내역 보기`} onClick={() => setSay('예시라서 내역 화면을 열지 않았어요.')}>내역</button></div>
        </article>
      ))}
      <article className="ai-answer" aria-labelledby={`${id}off`}>
        <div><h4 id={`${id}off`} className="st-name">비상금 통장</h4><small>구름은행 ···· 7742</small></div>
        <p className="ai-warn"><Icon name="warning" size={18} />연결이 끊겼어요. 어제 오후 6시에는 {hide ? '잔액이 있었어요' : `${won(300000)}이었어요`}.</p>
        <div className="wc-row"><button className="wc-btn is-outline" aria-label="비상금 통장 다시 연결" onClick={() => setSay('예시라서 구름은행에 연결하지 않았어요.')}>다시 연결</button></div>
      </article>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 거래 내역 ── */

type Move = { id: number; day: string; who: string; kind: string; sum: number; left?: number; state?: 'wait' | 'undo'; note?: string };
const MOVES: Move[] = [
  { id: 1, day: '처리 중', who: '은하 주유소', kind: '차', sum: -50000, state: 'wait', note: '금액이 바뀔 수 있어요' },
  { id: 2, day: '12월 22일 화요일', who: '달빛 책방', kind: '책', sum: -18000, left: 1284500 },
  { id: 3, day: '12월 22일 화요일', who: '햇살 회사', kind: '월급', sum: 1200000, left: 1302500 },
  { id: 4, day: '12월 21일 월요일', who: '새벽 편의점', kind: '먹을거리', sum: -3200, left: 102500 },
  { id: 5, day: '12월 21일 월요일', who: '별빛 신발', kind: '옷', sum: -42000, state: 'undo', note: '12월 22일에 취소했어요' },
];

/** 부호와 말을 함께 쓴다. 합계에서 무엇을 뺐는지 밝힌다. */
export function TransactionList({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [word, setWord] = useState('');
  const [way, setWay] = useState('모두');
  const id = useId();
  const hit = MOVES.filter((m) => (m.who + m.kind).includes(word.trim()) && (way === '모두' || (way === '들어옴') === m.sum > 0));
  const real = hit.filter((m) => !m.state);
  const add = (sign: number) => Math.abs(real.filter((m) => m.sum * sign > 0).reduce((n, m) => n + m.sum, 0));
  const days = [...new Set(hit.map((m) => m.day))];
  const cut = word.trim() || way !== '모두';
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="거래 내역" shape="list" title="12월 거래 내역" />,
        failed: <LoadError what="거래 내역을" heading="12월 거래 내역" retry={demo.back} />,
      }}>
      <div className="wc ai">
        <AiHead title="12월 거래 내역" sub="생활비 통장" />
        <label htmlFor={id} className="wc-visually-hidden">보낸 곳이나 분류 찾기</label>
        <input id={id} type="search" className="wc-input" value={word} placeholder="예: 편의점, 월급" onChange={(e) => setWord(e.target.value)} />
        <div className="ai-ways" role="group" aria-label="들어옴과 나감">{['모두', '들어옴', '나감'].map((w) => <button key={w} className="ai-chip" aria-pressed={way === w} onClick={() => setWay(w)}>{w}</button>)}</div>
        <dl className="st-inout"><div><dt>들어온 돈</dt><dd className="sv-good">+{won(add(1))}</dd></div><div><dt>나간 돈</dt><dd>−{won(add(-1))}</dd></div></dl>
        <p className="wc-muted" role="status">{cut ? `찾은 ${hit.length}건만 더했어요. ` : ''}처리 중이거나 취소한 돈은 합계에서 뺐어요.</p>
        {days.map((d, i) => (
          <section key={d} aria-labelledby={`${id}d${i}`}>
            <h4 id={`${id}d${i}`}>{d}</h4>
            <ul className="ai-list st-moves">{hit.filter((m) => m.day === d).map((m) => (
              <li key={m.id} data-state={m.state}><span className="ai-grow"><b>{m.who}</b><small>{m.kind}{m.note && ` · ${m.note}`}</small></span><span className="st-sum"><b className={m.sum > 0 ? 'sv-good' : undefined}><span className="wc-visually-hidden">{m.sum > 0 ? '들어옴' : '나감'} </span>{m.sum > 0 ? '+' : '−'}{won(Math.abs(m.sum))}</b>{m.left ? <small>남은 돈 {won(m.left)}</small> : null}</span></li>
            ))}</ul>
          </section>
        ))}
        {!hit.length && <div className="ai-box"><p>찾는 거래가 없어요.</p><button className="wc-btn is-outline" onClick={() => { setWord(''); setWay('모두'); }}>모두 보기</button></div>}
        {!thumb && <p className="wc-muted">12월 20일 앞의 거래는 예시에 넣지 않았어요.</p>}
      </div>
    </States>
  );
}

/* ── 송금하기 ── */

const LEFT = 1254500;
const LIMIT = 1000000;

/** 이름을 확인한 뒤에만 다음으로 간다. 결과를 모르면 다시 보내기를 권하지 않는다. */
export function MoneyTransfer({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'failed' || s === 'unknown') { setTo('110-2045-7788'); setName('김하늘'); setSum('120000'); setBad({}); setSay(''); setStep('check'); } });
  const [step, setStep] = useState<'edit' | 'check' | 'run' | 'done'>('edit');
  const [to, setTo] = useState('110-2045-7788');
  const [name, setName] = useState('김하늘');
  const [sum, setSum] = useState('120000');
  const [memo, setMemo] = useState('');
  const [bad, setBad] = useState<{ to?: string; sum?: string }>({});
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const n = Number(sum || 0);
  const move = (s: typeof step) => { setStep(s); setTimeout(() => title.current?.focus()); };
  const look = () => {
    const ok = to.replace(/\D/g, '').length >= 10;
    setName(ok ? '김하늘' : '');
    setBad((b) => ({ ...b, to: ok ? undefined : '계좌 번호 숫자를 10개 넘게 써 주세요.' }));
    setSay(ok ? '받는 분은 김하늘 님이에요. 맞는지 봐 주세요.' : '');
  };
  const next = () => {
    const e = { to: name ? undefined : '받는 분 이름을 먼저 확인해 주세요.', sum: !n ? '보낼 금액을 써 주세요.' : n > LEFT ? `쓸 수 있는 돈은 ${won(LEFT)}이에요.` : n > LIMIT ? `한 번에 ${spoken(LIMIT)}까지 보낼 수 있어요.` : undefined };
    setBad(e);
    if (e.to || e.sum) document.getElementById(id + (e.to ? 'to' : 'sum'))?.focus();
    else { setSay(''); move('check'); }
  };
  if (step !== 'edit') {
    const done = step === 'done';
    const odd = demo.is('failed', 'unknown');
    const facts = <dl className="ai-facts st-check"><dt>받는 계좌</dt><dd>별빛은행 {to}</dd><dt>금액</dt><dd>{won(n)} ({spoken(n)})</dd></dl>;
    return (
      <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ unknown: '결과를 모름' }}>
      {odd ? <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>{demo.is('failed') ? '돈을 보내지 못했어요' : '보냈는지 아직 몰라요'}</h3>
        {demo.is('failed') ? <Notice title="별빛은행이 점검하고 있어요" text="돈은 빠져나가지 않았어요. 오전 0시 30분이 지나면 다시 보낼 수 있어요." /> : <Notice kind="info" title="다시 보내지 마세요" text="은행의 답을 받지 못했어요. 두 번 보내지 않게 거래 내역에서 먼저 확인해 주세요. 결과가 나오면 알려 드려요." />}
        {facts}
        <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('예시라서 거래 내역을 열지 않았어요.')}>거래 내역 보기</button>{demo.is('failed') && <button className="wc-btn is-outline" onClick={() => { demo.back(); move('edit'); }}>고치기</button>}</div>
        <Say thumb={thumb}>{say}</Say>
      </div> : <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>{done ? `김하늘 님에게 ${won(n)} 보냈어요` : `김하늘 님에게 ${won(n)} 보낼까요?`}</h3>
        <dl className="ai-facts st-check"><dt>받는 계좌</dt><dd>별빛은행 {to}</dd><dt>금액</dt><dd>{won(n)} ({spoken(n)})</dd><dt>수수료</dt><dd>없어요</dd><dt>보내는 계좌</dt><dd>생활비 통장 ···· 9087</dd><dt>받는 분께 보일 말</dt><dd>{memo || '박바다'}</dd>{done && <><dt>남은 돈</dt><dd>{won(1284500 - n)}</dd></>}</dl>
        {!done && <p className="ai-warn"><Icon name="info" size={18} />처음 보내는 계좌예요. 전화로 돈을 보내 달라고 했다면 먼저 멈추고 확인해 주세요.</p>}
        {done
          ? <button className="wc-btn is-outline" onClick={() => { setSum(''); setMemo(''); move('edit'); }}>다른 곳에 보내기</button>
          : <div className="sv-same"><button className="wc-btn is-outline" aria-disabled={step === 'run' || undefined} onClick={() => step === 'check' && move('edit')}>고치기</button><button className="wc-btn is-filled" aria-disabled={step === 'run' || undefined} onClick={() => { if (step === 'run') return; setStep('run'); setSay('보내고 있어요. 창을 닫지 않아도 돼요.'); setTimeout(() => { setSay(''); move('done'); }, 900); }}>{won(n)} 보내기</button></div>}
        <Say thumb={thumb}>{say || (done ? '예시라서 실제로 보내지는 않았어요.' : '')}</Say>
      </div>}
      </States>
    );
  }
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ unknown: '결과를 모름' }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>돈 보내기</h3>
        <p className="wc-muted">생활비 통장 ···· 9087 · 쓸 수 있는 돈 {won(LEFT)}</p>
        <div className="ai-field"><label htmlFor={`${id}to`}>받는 계좌 (별빛은행)</label><div className="ai-line-form"><input id={`${id}to`} className="wc-input" inputMode="numeric" value={to} aria-invalid={!!bad.to || undefined} aria-describedby={`${id}toe`} onChange={(e) => { setTo(e.target.value); setName(''); }} /><button className="wc-btn is-outline" onClick={look}>이름 확인</button></div><span id={`${id}toe`} className={bad.to ? 'wc-error' : 'st-who'}>{bad.to ?? (name ? <><Icon name="check" size={18} />받는 분 {name}</> : '이름을 확인해 주세요.')}</span></div>
        <div className="ai-field"><label htmlFor={`${id}sum`}>금액</label><input id={`${id}sum`} className="wc-input st-big" inputMode="numeric" value={n ? n.toLocaleString('ko-KR') : ''} placeholder="0" aria-invalid={!!bad.sum || undefined} aria-describedby={`${id}sume`} onChange={(e) => { setSum(e.target.value.replace(/\D/g, '').slice(0, 9)); setBad((b) => ({ ...b, sum: undefined })); }} /><span id={`${id}sume`} className={bad.sum ? 'wc-error' : 'wc-muted'}>{bad.sum ?? spoken(n)}</span>
          <div className="ai-ways">{[10000, 50000, 100000].map((a) => <button key={a} className="ai-chip" onClick={() => { setSum(String(n + a)); setBad((b) => ({ ...b, sum: undefined })); }}>+{a / 10000}만 원</button>)}</div></div>
        <div className="ai-field"><label htmlFor={`${id}m`}>받는 분께 보일 말 (비우면 내 이름)</label><input id={`${id}m`} className="wc-input" maxLength={10} value={memo} onChange={(e) => setMemo(e.target.value)} /></div>
        <button className="wc-btn is-filled is-wide" onClick={next}>보낼 내용 확인</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 세금계산서 ── */

const REASONS = [
  { id: 'price', name: '금액이 바뀌었어요', how: '바뀐 만큼만 담은 계산서 1장을 더 보내요.' },
  { id: 'wrong', name: '잘못 썼어요', how: '처음 것을 없애는 계산서 1장과 바른 계산서 1장을 보내요.' },
  { id: 'cancel', name: '거래를 취소했어요', how: '처음 것을 없애는 계산서 1장을 보내요.' },
];

/** 발행한 것은 고치지 않는다. 수정 계산서를 새로 내고 원래 것에 잇는다. */
export function TaxInvoice({ thumb = false }: P = {}) {
  const demo = useDemoState(() => { setOpen(false); setDone(''); });
  const [open, setOpen] = useState(false);
  const [why, setWhy] = useState('price');
  const [done, setDone] = useState('');
  const id = useId();
  const pick = REASONS.find((r) => r.id === why)!;
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ sending: '보내는 중', rejected: '반려됨', cancelled: '취소됨' }}>
      <div className="wc ai">
        <article className="ai-answer" aria-labelledby={`${id}t`}>
          <div className="ai-head"><div><h3 id={`${id}t`}>세금계산서</h3><p className="wc-muted">승인 번호 20261222-1000-4821</p></div>{demo.is('sending') ? <span className="ai-mark"><Icon name="schedule" size={16} />국세청에 보내는 중</span> : demo.is('rejected') ? <span className="ai-mark" data-state="fail"><Icon name="error" size={16} />국세청이 반려했어요</span> : demo.is('cancelled') ? <span className="ai-mark" data-state="end"><Icon name="block" size={16} />취소했어요</span> : <span className="ai-mark" data-state="on"><Icon name="check" size={16} />국세청에 전송했어요</span>}</div>
          {demo.is('rejected') && <Notice title="사는 쪽 등록번호가 달라요" text="국세청에 등록된 번호와 맞지 않아요. 번호를 확인하고 다시 내 주세요." action="등록번호 고치고 다시 보내기" onAction={demo.back} />}
          {demo.is('cancelled') && <Notice kind="info" title="계약을 없던 일로 해서 취소했어요" text="12월 23일에 같은 금액을 빼는 계산서를 내고 이 계산서에 이어 두었어요." />}
          <div className="st-sides">
            <section aria-labelledby={`${id}a`}><h4 id={`${id}a`}>파는 쪽</h4><b>햇살 문구</b><small>등록번호 000-00-00001</small><small>대표 박바다</small></section>
            <section aria-labelledby={`${id}b`}><h4 id={`${id}b`}>사는 쪽</h4><b>은하 학원</b><small>등록번호 000-00-00002</small><small>대표 김하늘</small></section>
          </div>
          <p className="wc-muted">작성일 2026년 12월 21일{demo.is('sending') ? ' · 결과는 내일 나와요' : ' · 전송 12월 22일'}</p>
          <table className="st-table"><caption className="wc-visually-hidden">품목</caption><thead><tr><th scope="col">품목</th><th scope="col">수량</th><th scope="col">공급가액</th><th scope="col">세액</th></tr></thead><tbody><tr><th scope="row">공책</th><td>100</td><td>{won(200000)}</td><td>{won(20000)}</td></tr><tr><th scope="row">색연필</th><td>30</td><td>{won(150000)}</td><td>{won(15000)}</td></tr></tbody></table>
          <dl className="sv-sum"><div><dt>공급가액</dt><dd>{won(350000)}</dd></div><div><dt>세액</dt><dd>{won(35000)}</dd></div><div data-total=""><dt>합계</dt><dd>{won(385000)}</dd></div></dl>
        </article>
        {done
          ? <section className="ai-box" role="status"><b>수정 세금계산서를 냈어요</b><p>까닭: {done}. 원래 계산서 20261222-1000-4821에 이어 두었어요. 전송 결과는 내일 볼 수 있어요.</p></section>
          : open
            ? <fieldset className="ai-box st-why"><legend className="wc-visually-hidden">고치는 까닭</legend><b aria-hidden="true">왜 고치나요?</b>{REASONS.map((r) => <label key={r.id}><input type="radio" name={id} checked={why === r.id} onChange={() => setWhy(r.id)} />{r.name}</label>)}<p className="wc-muted" role="status">{pick.how}</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setDone(pick.name)}>수정 세금계산서 내기</button><button className="wc-btn is-text" onClick={() => setOpen(false)}>그만두기</button></div></fieldset>
            : !demo.is('sending', 'rejected', 'cancelled') && <button className="wc-btn is-outline" onClick={() => setOpen(true)}>수정 세금계산서 만들기</button>}
        {!thumb && <p className="wc-muted">이미 보낸 계산서는 고치거나 지울 수 없어요.</p>}
      </div>
    </States>
  );
}

/* ── 통장 맞추기 ── */

type Row = { id: string; day: string; what: string; sum: number };
const BANK: Row[] = [{ id: 'b1', day: '12월 21일', what: '은하 학원', sum: 385000 }, { id: 'b2', day: '12월 21일', what: '새벽 택배', sum: -12000 }, { id: 'b3', day: '12월 22일', what: '통장 수수료', sum: -500 }];
const BOOK: Row[] = [{ id: 'k1', day: '12월 20일', what: '은하 학원 외상값', sum: 385000 }, { id: 'k2', day: '12월 21일', what: '배송비', sum: -21000 }];
const plus = (n: number) => (n < 0 ? '−' : '') + won(Math.abs(n));

/** 제안은 까닭과 함께 보이고 사람이 확정한다. 차액이 0원일 때만 맞춘다. */
export function BankReconciliation({ thumb = false }: P = {}) {
  const [a, setA] = useState<string | null>(null);
  const [b, setB] = useState<string | null>(null);
  const [book, setBook] = useState(BOOK);
  const [pairs, setPairs] = useState<string[][]>([]);
  const [shut, setShut] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const used = pairs.flat();
  const free = (list: Row[]) => list.filter((r) => !used.includes(r.id));
  const left = free(BANK);
  const right = free(book);
  const x = BANK.find((r) => r.id === a);
  const y = book.find((r) => r.id === b);
  const gap = x && y ? x.sum - y.sum : null;
  const rest = left.length + right.length;
  /** 두 줄이 다 남았고 금액이 같을 때만 짝으로 권한다. */
  const hint = left.find((r) => r.id === 'b1' && right.some((q) => q.id === 'k1' && q.sum === r.sum));
  const match = (p: string[], t: string) => { setPairs([...pairs, p]); setA(null); setB(null); setSay(`${t} 맞췄어요. ${rest - 2 > 0 ? `${rest - 2}줄 남았어요.` : '모두 맞았어요.'}`); };
  const list = (name: string, key: string, rows: Row[], on: string | null, set: (v: string | null) => void) => (
    <section aria-labelledby={id + key}><h4 id={id + key}>{name} {rows.length}줄</h4>
      {rows.length ? <ul className="st-pairs">{rows.map((r) => <li key={r.id}><button aria-pressed={on === r.id} onClick={() => set(on === r.id ? null : r.id)}><span className="ai-grow"><b>{r.what}</b><small>{r.day}</small></span><b>{plus(r.sum)}</b></button></li>)}</ul> : <p className="wc-muted">남은 줄이 없어요.</p>}
    </section>
  );
  return (
    <div className="wc ai">
      <AiHead title="12월 통장 맞추기" sub={shut ? '끝냈어요' : rest ? `맞춘 것 ${pairs.length}쌍 · 남은 줄 ${rest}개` : `맞춘 것 ${pairs.length}쌍 · 차이 0원`} />
      {hint && <div className="ai-box sv-picked"><span className="ai-grow"><b>짝으로 보여요: 은하 학원 {won(385000)}</b><small>금액이 같고 날짜가 하루 차이예요.</small></span><button className="wc-btn is-outline" onClick={() => match(['b1', 'k1'], '은하 학원을')}>맞추기</button></div>}
      <div className="st-two">{list('통장', 'a', left, a, setA)}{list('장부', 'b', right, b, setB)}</div>
      {rest > 0 && <div className="st-gap"><p className="ai-grow" role="status">{gap === null ? (x && !y ? '짝이 되는 장부 줄을 골라 주세요.' : y && !x ? '짝이 되는 통장 줄을 골라 주세요.' : '양쪽에서 한 줄씩 골라 주세요.') : gap === 0 ? '차이 0원, 맞출 수 있어요.' : `차이 ${won(Math.abs(gap))}. 장부 금액을 다시 봐 주세요.`}</p>
        {gap !== null && gap !== 0 && <button className="wc-btn is-outline" onClick={() => { setBook(book.map((r) => (r.id === b ? { ...r, sum: x!.sum } : r))); setSay(`장부의 ${josa(y!.what, '을/를')} ${plus(x!.sum)}으로 고쳤어요.`); }}>장부를 {plus(x!.sum)}으로 고치기</button>}
        {gap === 0 && <button className="wc-btn is-filled" onClick={() => match([a!, b!], josa(x!.what, '을/를'))}>맞추기</button>}
        {x && !y && !book.some((r) => r.id === `n${x.id}`) && <button className="wc-btn is-outline" onClick={() => { setBook([...book, { ...x, id: `n${x.id}` }]); setB(`n${x.id}`); setSay(`장부에 ${josa(x.what, '을/를')} 새로 썼어요.`); }}>장부에 새로 쓰기</button>}</div>}
      {pairs.length > 0 && !shut && <details className="st-done"><summary>맞춘 것 {pairs.length}쌍</summary><ul className="ai-list">{pairs.map((p) => { const r = BANK.find((q) => q.id === p[0])!; return <li key={p[0]}><span className="ai-grow"><b>{r.what}</b><small>{plus(r.sum)}</small></span><button className="wc-btn is-text" aria-label={`${r.what} 풀기`} onClick={() => { setPairs(pairs.filter((q) => q !== p)); setSay(`${josa(r.what, '을/를')} 풀었어요.`); }}>풀기</button></li>; })}</ul></details>}
      {!shut && <button className="wc-btn is-filled" aria-disabled={rest > 0 || undefined} onClick={() => { if (rest) setSay(`아직 ${rest}줄이 남아서 끝낼 수 없어요.`); else { setShut(true); setSay('12월을 끝냈어요. 장부는 읽기만 할 수 있어요.'); } }}>12월 끝내기</button>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 시산표 ── */

const BOOKS: [string, [string, string, number, number][]][] = [
  ['자산', [['101', '현금', 300000, 0], ['103', '보통 예금', 6484500, 0], ['108', '외상 매출금', 770000, 0]]],
  ['부채', [['251', '외상 매입금', 0, 420000], ['255', '부가세 예수금', 0, 105000]]],
  ['자본', [['331', '자본금', 0, 5000000]]],
  ['수익', [['401', '상품 매출', 0, 3050000]]],
  ['비용', [['801', '급여', 900000, 0], ['824', '운반비', 120500, 0]]],
];

/** 합계를 늘 보이고, 맞지 않으면 차액과 볼 곳을 함께 쓴다. */
export function TrialBalance({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'closed') setFixed(true); });
  const [shut, setShut] = useState<string[]>([]);
  const [thousand, setThousand] = useState(false);
  const [fixed, setFixed] = useState(false);
  const id = useId();
  const books = BOOKS.map(([g, rows]) => [g, rows.map(([no, name, d, c]) => [no, name, no === '824' && !fixed ? d - 9000 : d, c] as const)] as const);
  const sum = (side: 2 | 3, only?: string) => books.filter(([g]) => !only || g === only).reduce((n, [, rows]) => n + rows.reduce((m, r) => m + r[side], 0), 0);
  const f = (n: number) => (n ? Math.round(thousand ? n / 1000 : n).toLocaleString('ko-KR') : '');
  const cell = (n: number) => <td>{n ? f(n) : <span className="wc-visually-hidden">없음</span>}</td>;
  const gap = Math.abs(sum(2) - sum(3));
  return (
    <States demo={demo} thumb={thumb} more={{ closed: '마감한 달' }} show={{
        loading: <Loading what="잔액 시산표" shape="table" title="12월 잔액 시산표" />,
      }}>
      <div className="wc ai">
        <AiHead title={`${demo.is('closed') ? '11' : '12'}월 잔액 시산표`} sub={`단위 ${thousand ? '천 원, 반올림했어요' : '원'} · 잔액 0인 계정 4개는 숨겼어요`}><button className="wc-btn is-outline" aria-pressed={thousand} onClick={() => setThousand(!thousand)}>천 원으로 보기</button></AiHead>
        {demo.is('closed') && <Notice kind="info" lock title="11월까지 마감했어요" text="보기만 할 수 있어요. 고치려면 회계 담당자에게 마감을 풀어 달라고 하세요." />}
        <div className={gap ? 'ai-box sv-picked' : 'ai-box'} role="status">{gap
          ? <><span className="ai-grow"><b className="sv-bad"><Icon name="error" size={18} />차변이 {won(gap)} 모자라요</b><small>12월 21일 운반비 전표의 차변이 대변보다 {won(gap)} 적어요.</small></span><button className="wc-btn is-outline" onClick={() => setFixed(true)}>전표 고치기</button></>
          : <b className="st-who"><Icon name="check" size={18} />차변과 대변이 맞아요</b>}</div>
        <table className="st-table st-trial">
          <caption className="wc-visually-hidden">계정마다 차변과 대변 잔액</caption>
          <thead><tr><th scope="col">계정</th><th scope="col">차변</th><th scope="col">대변</th></tr></thead>
          {books.map(([g, rows]) => { const off = shut.includes(g); return (
            <tbody key={g}>
              <tr data-group=""><th scope="rowgroup"><button aria-expanded={!off} onClick={() => setShut(off ? shut.filter((s) => s !== g) : [...shut, g])}><Icon name={off ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} size={20} />{g}</button></th>{cell(sum(2, g))}{cell(sum(3, g))}</tr>
              {!off && rows.map(([no, name, d, c]) => <tr key={no}><th scope="row"><span className="wc-muted">{no}</span> {name}</th>{cell(d)}{cell(c)}</tr>)}
            </tbody>
          ); })}
          <tfoot><tr><th scope="row">합계</th><td>{f(sum(2))}</td><td>{f(sum(3))}</td></tr></tfoot>
        </table>
        {!thumb && <p className="wc-muted" id={id}>묶음 이름을 누르면 접을 수 있어요.</p>}
      </div>
    </States>
  );
}

/* ── 예산 현황 ── */

const PLANS = [
  { name: '마케팅', plan: 5000000, used: 4200000, soon: 1100000 },
  { name: '사무용품', plan: 1000000, used: 780000, soon: 120000 },
  { name: '교육', plan: 2000000, used: 600000, soon: 0 },
];

/** 결재 중인 돈도 남은 돈에서 뺀다. 넘은 만큼은 막대가 아니라 글자로 쓴다. */
export function BudgetTracker({ thumb = false }: P = {}) {
  const [soon, setSoon] = useState(true);
  const rows = PLANS.map((p) => { const wait = soon ? p.soon : 0; return { ...p, wait, left: p.plan - p.used - wait }; }).sort((a, b) => a.left / a.plan - b.left / b.plan);
  return (
    <div className="wc ai">
      <AiHead title="4분기 예산" sub="10월 1일~12월 31일 · 92일 가운데 83일 지났어요" />
      <label className="wc-row st-switch"><input type="checkbox" checked={soon} onChange={(e) => setSoon(e.target.checked)} />결재 중인 돈도 빼기</label>
      <ul className="st-budgets">{rows.map((r) => {
        const state = r.left < 0 ? 'over' : r.left / r.plan < 0.15 ? 'near' : 'ok';
        const word = r.left < 0 ? `${won(-r.left)} 넘어요` : `${won(r.left)} 남아요`;
        return (
          <li key={r.name} data-state={state}>
            <div className="ai-head"><div><b>{r.name}</b><small>예산 {won(r.plan)}</small></div><strong>{state !== 'ok' && <Icon name="warning" size={18} />}{word}</strong></div>
            <div className="st-bar" role="meter" aria-label={`${r.name} 예산`} aria-valuemin={0} aria-valuemax={r.plan} aria-valuenow={Math.min(r.plan, r.used + r.wait)} aria-valuetext={`${won(r.plan)} 가운데 ${won(r.used)} 씀, ${r.wait ? `${won(r.wait)} 결재 중, ` : ''}${word}`}><i style={{ flexGrow: r.used }} /><i data-soon="" style={{ flexGrow: Math.min(r.wait, r.plan - r.used) }} /><i data-rest="" style={{ flexGrow: Math.max(0, r.left) }} /></div>
            <small>쓴 돈 {won(r.used)}{r.wait > 0 && ` · 결재 중 ${won(r.wait)}`}</small>
          </li>
        );
      })}</ul>
      <div className="ai-box sv-picked"><span className="ai-grow"><b>가족 행사</b><small>예산을 정하지 않았어요. 지금까지 {won(150000)} 썼어요.</small></span></div>
      {!thumb && <p className="wc-muted">이대로 쓰면 교육은 12월 말까지 약 67만 원을 써요. 지난 83일로 어림했어요.</p>}
    </div>
  );
}

/* ── 받을 돈 · 줄 돈 ── */

const AGES = ['기한 전', '1~30일', '31~60일', '61일 넘음'];
type Debt = { who: string; sum: number; late: number; note?: string; hold?: boolean };
const DEBTS: Record<string, Debt[]> = {
  '받을 돈': [{ who: '구름 카페', sum: 640000, late: 72, note: '12월 10일에 연락했어요' }, { who: '바다 상사', sum: 1200000, late: 41, hold: true, note: '수량을 다투는 중이에요' }, { who: '별빛 회관', sum: 280000, late: 12, note: '일부 받고 남은 돈이에요' }, { who: '은하 학원', sum: 385000, late: 0, note: '1월 20일까지' }],
  '줄 돈': [{ who: '종이 나라', sum: 420000, late: 3, note: '아직 보내지 않았어요' }],
};
const age = (d: number) => (d === 0 ? 0 : d <= 30 ? 1 : d <= 60 ? 2 : 3);

/** 며칠 늦었는지 숫자로 쓴다. 다투는 돈에는 독촉을 보내지 않는다. */
export function AgingReport({ thumb = false }: P = {}) {
  const [side, setSide] = useState('받을 돈');
  const [at, setAt] = useState<number | null>(null);
  const [ask, setAsk] = useState<string | null>(null);
  const [sent, setSent] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const all = DEBTS[side];
  const rows = all.filter((d) => at === null || age(d.late) === at).sort((a, b) => b.late - a.late);
  const total = (l: Debt[]) => l.reduce((n, d) => n + d.sum, 0);
  return (
    <div className="wc ai">
      <AiHead title={`${side} ${won(total(all))}`} sub="12월 23일 기준"><div className="ai-ways" role="group" aria-label="받을 돈과 줄 돈">{Object.keys(DEBTS).map((s) => <button key={s} className="ai-chip" aria-pressed={side === s} onClick={() => { setSide(s); setAt(null); setAsk(null); setSay(''); }}>{s}</button>)}</div></AiHead>
      <div className="st-ages" role="group" aria-label="늦은 기간">{AGES.map((n, i) => { const l = all.filter((d) => age(d.late) === i); return <button key={n} aria-pressed={at === i} data-late={i} onClick={() => { setAt(at === i ? null : i); setAsk(null); }}><small>{n}</small><b>{won(total(l))}</b><small>{l.length}곳</small></button>; })}</div>
      {rows.length ? <ul className="ai-list st-debts">{rows.map((d) => (
        <li key={d.who}><span className="ai-grow"><b>{d.who}</b><small>{d.late ? <b className={d.late > 60 ? 'st-late' : undefined}>{d.late}일 늦음</b> : '기한 전'} · {sent.includes(d.who) ? '오늘 알림을 보냈어요' : d.note}</small></span><b className="st-sum">{won(d.sum)}</b>
          {side === '받을 돈' && d.late > 0 && !d.hold && !sent.includes(d.who) && <button className="wc-btn is-outline" aria-label={`${d.who}에 알림 쓰기`} aria-expanded={ask === d.who} onClick={() => setAsk(ask === d.who ? null : d.who)}>알림</button>}
          {ask === d.who && <div className="ai-box st-ask"><b>{d.who} 담당자에게 보낼 글</b><p>안녕하세요. {won(d.sum)}의 기한이 {d.late}일 지났어요. 언제 보내 주실 수 있는지 알려 주세요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setSent([...sent, d.who]); setAsk(null); setSay(`${d.who}에 알림을 보냈어요. 예시라서 실제로 가지는 않아요.`); }}>보내기</button><button className="wc-btn is-text" onClick={() => setAsk(null)}>그만두기</button></div></div>}
        </li>
      ))}</ul> : <p className="ai-box">이 기간에는 없어요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

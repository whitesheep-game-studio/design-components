import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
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
import './field.css';

/*
 * WSDS 1.17.0 기부·봉사 8종.
 * 단체·사람·번호는 모두 지어낸 예시다. 돈을 보내거나 영수증을 내지 않는다.
 * 세금과 헌혈 기준은 확인한 값을 props 로 받고, 화면에는 어림이라고 쓴다.
 */
type P = { thumb?: boolean };

/* ── 기부하기 ── */

/** 미리 고른 금액이 없다. 매달 하기는 따로 고르고, 보내기 전에 한 장으로 다시 본다. */
export function DonationForm({ thumb = false, amounts = [10000, 30000, 50000], min = 1000, onGive }: P & { amounts?: number[]; min?: number; onGive?: (v: { won: number; monthly: boolean; name: string }) => void } = {}) {
  const demo = useDemoState();
  const [sum, setSum] = useState(thumb ? 30000 : 0);
  const [own, setOwn] = useState('');
  const [monthly, setMonthly] = useState(false);
  const [hide, setHide] = useState(false);
  const [step, setStep] = useState<'write' | 'check' | 'done'>('write');
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const bad = sum < min;
  const go = (s: typeof step) => { setStep(s); setSay(''); setTimeout(() => title.current?.focus()); };
  const next = () => { setTried(true); if (bad) { box.current?.focus(); return; } go('check'); };
  const each = monthly ? `달마다 ${won(sum)}` : `한 번 ${won(sum)}`;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'done' ? '고맙습니다. 기부했어요 (예시)' : step === 'check' ? '이대로 기부할까요?' : '별빛 도서관 버스에 기부하기'}</h3>{step === 'write' && <p className="wc-muted">책이 먼 마을에 책을 싣고 가요</p>}</div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 것은 그대로 있어요. 돈은 빠져나가지 않았어요." />}
        {demo.is('failed') && <Notice title="결제가 되지 않았어요" text="돈은 빠져나가지 않았어요. 고른 것은 그대로 있어요." action="다시 하기" onAction={demo.back} />}
        {step === 'write' && <>
          <div className="ai-ways" role="group" aria-label="금액">{amounts.map((a) => <button key={a} className="ai-chip" aria-pressed={sum === a && !own} onClick={() => { setSum(a); setOwn(''); }}>{won(a)}</button>)}</div>
          {!thumb && <><div className="ai-field"><label htmlFor={`${id}o`}>다른 금액</label><span className="tw-unit"><input id={`${id}o`} ref={box} className="wc-input ci-short" inputMode="numeric" value={own} aria-invalid={(tried && bad) || undefined} aria-describedby={`${id}e`} onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 8); setOwn(v && Number(v).toLocaleString('ko-KR')); setSum(Number(v)); }} /><span>원</span></span><small id={`${id}e`} className={tried && bad ? 'cr-warn' : ''}>{tried && bad ? `${won(min)}부터 할 수 있어요. 금액을 골라 주세요.` : `${won(min)}부터 할 수 있어요`}</small></div>
            <fieldset className="sv-picks"><legend>얼마나 자주 할까요?</legend><Pick name={`${id}m`} on={!monthly} onPick={() => setMonthly(false)} title="한 번만" /><Pick name={`${id}m`} on={monthly} onPick={() => setMonthly(true)} title="달마다" note="언제든 앱에서 바로 그만둘 수 있어요" /></fieldset>
            <label className="wc-row fa-tick"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} />이름을 보이지 않기</label>
            <button className="wc-btn is-filled tw-start" onClick={next}>다음</button></>}
        </>}
        {step === 'check' && <><dl className="fa-facts"><div><dt>어디에</dt><dd>별빛 도서관 버스<small>별빛나눔 (등록번호 예시-0001)</small></dd></div><div><dt>금액</dt><dd>{each}{monthly && <small>1월부터 달마다 5일에 빠져나가요</small>}</dd></div><div><dt>이름</dt><dd>{hide ? '이름을 보이지 않아요' : '하늘'}</dd></div><div><dt>내는 법</dt><dd>은하카드 *** 0000 (예시)</dd></div></dl>
          <p className="wc-muted">{monthly ? '첫 돈이 빠져나가기 전에 그만두면 돈이 나가지 않아요.' : '오늘 밤 12시까지 거둘 수 있어요.'}</p>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={off || demo.is('failed')} onClick={() => { onGive?.({ won: sum, monthly, name: hide ? '' : '하늘' }); go('done'); }}>{each} 기부하기</button><button className="wc-btn is-outline" onClick={() => go('write')}>고치기</button></div></>}
        {step === 'done' && <><p>{each}이에요. 어디에 썼는지 3월에 알려 드려요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('영수증 화면을 열어요. (예시)')}>영수증 보기</button><button className="wc-btn is-text" onClick={() => { setSum(0); setOwn(''); setTried(false); setMonthly(false); go('write'); setSay('기부를 거두었어요. 돈은 돌아와요. (예시)'); }}>거두기</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 모금함 ── */

/** 모인 돈과 모자란 돈을 함께 쓴다. 다 못 모으면 어떻게 되는지 처음부터 밝힌다. */
export function CampaignProgress({ thumb = false, goal = 5000000, got = 3420000, people = 214, left = 12 }: P & { goal?: number; got?: number; people?: number; /** 남은 날 */ left?: number } = {}) {
  const demo = useDemoState();
  const [bell, setBell] = useState(false);
  const [say, setSay] = useState('');
  const end = demo.is('ended');
  const full = demo.is('full');
  const now = full ? goal + 260000 : got;
  const pct = Math.floor((now / goal) * 100);
  return (
    <States demo={demo} thumb={thumb} more={{ full: '다 모음', ended: '끝남' }} show={{ loading: <Loading what="모금함" shape="text" title="모금함" />, offline: null, error: <LoadError what="모금함을" heading="모금함" retry={demo.back} /> }}>
      <article className="wc ai">
        <AiHead title="별빛 도서관 버스" sub="별빛나눔 · 새 책 400권과 버스 기름값" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시에 본 금액이에요. 지금은 더 모였을 수 있어요." />}
        <div className="ai-answer">
          <p><b className="cr-big">{won(now)}</b> 모였어요</p>
          <progress className="cr-meter" max={goal} value={Math.min(now, goal)} aria-label={`${won(goal)} 가운데 ${pct}%`} />
          <p>{full ? `바라던 ${josa(won(goal), '을/를')} 채웠어요. 더 모인 돈은 다음 달 기름값에 써요.` : `${won(goal)} 가운데 ${pct}% · ${won(goal - now)} 모자라요`}</p>
          <p className="wc-muted">{people}명이 함께했어요 · {end ? '12월 20일에 끝났어요' : `${left}일 남았어요 (1월 5일까지)`}</p>
        </div>
        {!thumb && <><div><h4>{end ? '이제 어떻게 되나요?' : '다 못 모으면 어떻게 되나요?'}</h4><p>{end ? '모인 만큼 새 책 270권을 사요. 어디에 썼는지 3월 5일까지 여기에 올려요.' : '모인 만큼만 책을 사요. 못 하게 되면 돈을 돌려드려요.'}</p></div>
          <div className="wc-row">{end ? <button className={`wc-btn ${bell ? 'is-outline' : 'is-filled'}`} aria-pressed={bell} onClick={() => { setBell(!bell); setSay(bell ? '알림을 껐어요.' : '쓴 곳이 올라오면 알려 드려요. (예시)'); }}>{bell ? '알림 받는 중' : '쓴 곳 알림 받기'}</button> : <button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => setSay('기부하기를 열어요. (예시)')}>기부하기</button>}<button className="wc-btn is-outline" onClick={() => setSay('주소를 복사해 알릴 수 있어요. (예시)')}><Icon name="share" size={18} />알리기</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </article>
    </States>
  );
}

/* ── 돈을 쓴 곳 ── */

export type Spent = { id: string; name: string; won: number; note: string; proof?: string };
const SPENT: Spent[] = [{ id: 'book', name: '새 책 270권', won: 2160000, note: '그림책 180권, 동화책 90권', proof: '책방 영수증 3장' }, { id: 'gas', name: '버스 기름과 고침', won: 640000, note: '네 달, 마을 열두 곳', proof: '주유소 영수증 8장' }, { id: 'run', name: '모금에 든 돈', won: 171000, note: '카드 수수료와 알림 문자', proof: '정산서 1장' }];

/** 단체가 쓴 돈과 남은 돈까지 더해 모인 돈과 맞춘다. 바뀐 계획은 숨기지 않고 까닭을 쓴다. */
export function DonationUse({ thumb = false, spent = SPENT, got = 3420000 }: P & { spent?: Spent[]; got?: number } = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const used = spent.reduce((s, x) => s + x.won, 0);
  const wait = demo.is('wait');
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '아직 안 올라옴' }} show={{ loading: <Loading what="쓴 곳" title="기부한 돈을 쓴 곳" />, error: <LoadError what="쓴 곳을" heading="기부한 돈을 쓴 곳" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="기부한 돈을 쓴 곳" sub="별빛 도서관 버스 · 2026년 8~11월" />
        {wait ? <Message icon="receipt_long" title="아직 올라오지 않았어요" text="12월 30일까지 올리기로 했어요. 늦어지면 까닭을 알려 드려요." action="올라오면 알림 받기" onAction={() => setSay('올라오면 알려 드려요. (예시)')} /> : <>
          <dl className="fa-sum"><div><dt>모인 돈</dt><dd><b>{won(got)}</b></dd></div><div><dt>쓴 돈</dt><dd>{won(used)}</dd></div><div><dt>남은 돈<small>1~2월 기름값으로 써요</small></dt><dd>{won(got - used)}</dd></div></dl>
          <ul className="fi-spent">{spent.slice(0, thumb ? 2 : undefined).map((s) => <li key={s.id}><div className="tw-top"><span className="ai-grow"><b>{s.name}</b><small>{s.note}</small></span><span className="fi-num"><b>{won(s.won)}</b><small>{Math.round((s.won / got) * 100)}%</small></span></div><div className="ai-meter" aria-hidden="true"><i style={{ width: `${(s.won / got) * 100}%` }} /></div>{s.proof && !thumb && <><button className="wc-btn is-text tw-start" aria-expanded={open === s.id} aria-controls={`${id}${s.id}`} aria-label={`${s.name} 영수증`} onClick={() => setOpen(open === s.id ? '' : s.id)}>영수증 {open === s.id ? '닫기' : '보기'}</button><p id={`${id}${s.id}`} hidden={open !== s.id}>{s.proof}. 개인 정보는 가렸어요. (예시)</p></>}</li>)}</ul>
          {!thumb && <div className="fa-care"><b><Icon name="info" size={20} />계획과 달라진 것</b><p>책을 400권 사려고 했지만 돈이 덜 모여 270권을 샀어요.</p></div>}
        </>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 기부금 영수증 ── */

export type Gift = { id: string; to: string; won: number; ok: boolean };
const GIFTS: Gift[] = [{ id: 'a', to: '별빛나눔', won: 360000, ok: true }, { id: 'b', to: '푸른숲모임', won: 50000, ok: true }, { id: 'c', to: '골목 이웃 돕기', won: 30000, ok: false }];
/** 일반기부금 세액공제 어림. 1천만원까지 15%, 넘는 돈은 30% (국세청, 2026-12-24 확인). */
export const giftCredit = (n: number, low = 0.15, high = 0.3, edge = 10000000) => Math.floor(Math.min(n, edge) * low + Math.max(0, n - edge) * high);

/** 영수증이 안 되는 기부를 따로 알린다. 줄어드는 세금은 어림이며 사람마다 다르다고 쓴다. */
export function DonationReceipt({ thumb = false, gifts = GIFTS, year = 2026 }: P & { gifts?: Gift[]; year?: number } = {}) {
  const demo = useDemoState();
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const good = gifts.filter((g) => g.ok).reduce((s, g) => s + g.won, 0);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="기부 내역" title={`${year}년 기부금 영수증`} />, empty: <Message icon="receipt_long" heading={`${year}년 기부금 영수증`} title="올해 기부한 것이 없어요" text="기부하면 여기에서 영수증을 볼 수 있어요." />, offline: null, error: <LoadError what="기부 내역을" heading={`${year}년 기부금 영수증`} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${year}년 기부금 영수증`} sub={`영수증이 되는 기부 ${won(good)}`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="내역은 볼 수 있어요. 받기와 보내기는 이어지면 할 수 있어요." />}
        <ul className="ai-list">{gifts.map((g) => <li key={g.id} className="fi-wrap"><span className="ai-grow"><b>{g.to}</b>{!g.ok && <small>등록된 기부 단체가 아니라서 영수증이 없어요</small>}</span><Mark state={g.ok ? 'ok' : undefined} icon={g.ok ? 'check' : 'remove'}>{g.ok ? '영수증 있음' : '영수증 없음'}</Mark><b className="fi-num">{won(g.won)}</b></li>)}</ul>
        <div className="ai-box"><p><small>줄어들 수 있는 세금</small><b className="cr-big">{won(giftCredit(good))}쯤</b><small>천만원까지 기부한 돈의 15%로 어림했어요. 낼 세금보다 많이 줄지는 않고, 사람마다 달라요.</small></p></div>
        {!thumb && <><label className="wc-row fa-tick"><input type="checkbox" checked={sent} disabled={off} onChange={(e) => { setSent(e.target.checked); setSay(e.target.checked ? '1월에 연말정산 간소화 자료로 보내요. (예시)' : '보내지 않아요. 영수증을 직접 내야 해요.'); }} />연말정산 자료로 보내기</label>
          <p className="wc-muted">보내려면 단체가 주민등록번호를 받아야 해요. 이 화면에서는 묻지 않아요.</p>
          <button className="wc-btn is-outline tw-start" disabled={off} onClick={() => setSay('영수증 PDF를 받아요. (예시)')}><Icon name="download" size={18} />영수증 받기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 달마다 하는 기부 ── */

/** 줄이기, 쉬기, 그만두기를 같은 크기로 둔다. 그만둘 때 까닭을 꼭 묻지 않는다. */
export function RecurringGift({ thumb = false, start = 20000, onChange }: P & { start?: number; onChange?: (v: { state: 'on' | 'rest' | 'end'; won: number }) => void } = {}) {
  const demo = useDemoState();
  const [state, setState] = useState<'on' | 'rest' | 'end'>('on');
  const [sum, setSum] = useState(start);
  const [draft, setDraft] = useState(start);
  const [open, setOpen] = useState<'' | 'sum' | 'end'>('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const ask = useRef<HTMLElement>(null);
  const off = demo.is('offline');
  const put = (s: typeof state, n: number, t: string) => { setState(s); setSum(n); setOpen(''); setSay(t); onChange?.({ state: s, won: n }); setTimeout(() => title.current?.focus()); };
  const show = (k: 'sum' | 'end') => { setOpen(k); setDraft(sum); setSay(''); setTimeout(() => ask.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="달마다 하는 기부" shape="text" title="달마다 하는 기부" />, offline: null, failed: null }}>
      <div className="wc ai">
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="바꾸기는 이어지면 할 수 있어요." />}
        {demo.is('failed') && <Notice title="이번 달 돈이 빠져나가지 않았어요" text="카드가 끝났을 수 있어요. 다시 청구하지 않아요. 카드를 바꾸거나 이번 달은 건너뛰세요." action="카드 바꾸기" onAction={() => { demo.back(); setSay('카드를 바꿨어요. (예시)'); }}><button className="wc-btn is-text" onClick={() => { demo.back(); setSay('이번 달은 건너뛰어요. (예시)'); }}>이번 달 건너뛰기</button></Notice>}
        <div className="ai-answer">
          <div><p className="wc-muted">별빛나눔</p><h3 ref={title} tabIndex={-1}>{state === 'on' ? `달마다 ${won(sum)}` : state === 'rest' ? '석 달 쉬고 있어요' : '그만두었어요'}</h3></div>
          <p>{state === 'on' ? '다음은 1월 5일에 빠져나가요' : state === 'rest' ? `4월 5일부터 다시 ${won(sum)}씩 나가요. 일주일 전에 알려 드려요.` : '더는 돈이 빠져나가지 않아요. 그동안 고마웠어요.'}</p>
          <p className="wc-muted">2025년 3월부터 모두 {won(440000)} 기부했어요</p>
        </div>
        {!thumb && (open === 'sum' ? <fieldset className="fa-set"><legend tabIndex={-1} ref={(e) => { ask.current = e; }}>달마다 얼마로 할까요?</legend><div className="ai-ways">{[5000, 10000, 20000, 30000].map((a) => <button key={a} className="ai-chip" aria-pressed={draft === a} onClick={() => setDraft(a)}>{won(a)}</button>)}</div><div className="wc-row"><button className="wc-btn is-filled" disabled={off || draft === sum} onClick={() => put('on', draft, `1월부터 ${won(draft)}이에요. (예시)`)}>바꾸기</button><button className="wc-btn is-outline" onClick={() => setOpen('')}>그대로 두기</button></div></fieldset>
          : open === 'end' ? <div className="ai-box" role="group" aria-label="그만두기 확인"><p tabIndex={-1} ref={(e) => { ask.current = e; }}><b>기부를 그만둘까요?</b><small>1월 5일부터 돈이 나가지 않아요. 지금까지의 영수증은 그대로 볼 수 있어요.</small></p><div className="wc-row"><button className="wc-btn is-filled" disabled={off} onClick={() => put('end', sum, '')}>그만두기</button><button className="wc-btn is-outline" onClick={() => setOpen('')}>돌아가기</button></div></div>
            : state === 'on' ? <div className="wc-row"><button className="wc-btn is-outline" disabled={off} onClick={() => show('sum')}>금액 바꾸기</button><button className="wc-btn is-outline" disabled={off} onClick={() => put('rest', sum, '')}>석 달 쉬기</button><button className="wc-btn is-outline" disabled={off} onClick={() => show('end')}>그만두기</button></div>
              : <button className="wc-btn is-outline tw-start" disabled={off} onClick={() => put('on', sum, '1월 5일부터 다시 기부해요. (예시)')}>다시 하기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 봉사 찾기 ── */

export type Work = { id: string; name: string; at: string; when: string; hours: number; left: number; need: string; kind: string };
const WORKS: Work[] = [
  { id: 'read', name: '아이에게 책 읽어 주기', at: '은하도서관, 걸어서 8분', when: '12월 26일 토요일 오후 2시', hours: 2, left: 3, need: '처음이어도 돼요. 10분 먼저 와서 배워요.', kind: '아이' },
  { id: 'meal', name: '도시락 나르기', at: '새벽복지관, 버스로 15분', when: '12월 29일 화요일 오전 10시', hours: 3, left: 1, need: '걸어서 여섯 집을 돌아요. 계단이 있어요.', kind: '어르신' },
  { id: 'river', name: '강가 쓰레기 줍기', at: '은하강 다리 밑', when: '1월 3일 일요일 오전 9시', hours: 2, left: 0, need: '장갑과 집게를 드려요. 비가 오면 쉬어요.', kind: '자연' },
];

/** 힘든 정도와 준비물을 신청하기 전에 쓴다. 못 가게 되면 쉽게 알리게 한다. */
export function VolunteerFinder({ thumb = false, works = WORKS, onJoin }: P & { works?: Work[]; onJoin?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState('모두');
  const [mine, setMine] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const list = works.filter((w) => kind === '모두' || w.kind === kind);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="봉사" title="함께할 봉사" />, empty: <Message icon="volunteer_activism" heading="함께할 봉사" title="가까운 곳에 열린 봉사가 없어요" text="새로 열리면 알려 드릴 수 있어요." action="다시 보기" onAction={demo.back} />, offline: null, error: <LoadError what="봉사를" heading="함께할 봉사" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="함께할 봉사" sub={thumb ? undefined : `가까운 곳 ${list.length}개`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="남은 자리가 달라졌을 수 있어요. 신청은 이어지면 할 수 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="누구를 돕나요">{['모두', ...new Set(works.map((w) => w.kind))].map((k) => <button key={k} className="ai-chip" aria-pressed={kind === k} onClick={() => { setKind(k); setSay(''); }}>{k}</button>)}</div>}
        <ul className="tw-cards">{list.slice(0, thumb ? 1 : undefined).map((w) => { const on = mine.includes(w.id); return <li key={w.id}><div className="ai-answer">
          <div className="tw-top"><h4 className="cr-name ai-grow">{w.name}</h4><Mark state={on ? 'ok' : w.left === 1 ? 'warn' : undefined} icon={on ? 'check' : w.left ? 'group' : 'block'}>{on ? '신청했어요' : w.left ? `${w.left}자리 남음` : '다 찼어요'}</Mark></div>
          <p><b>{w.when}</b>, {w.hours}시간<small>{w.at}</small></p><p>{w.need}</p>
          {!thumb && (on ? <button className="wc-btn is-outline tw-start" disabled={off} aria-label={`${w.name} 못 가요`} onClick={() => { setMine(mine.filter((x) => x !== w.id)); setSay('못 간다고 알렸어요. 까닭은 안 써도 돼요. (예시)'); }}>못 가요</button> : w.left ? <button className="wc-btn is-filled tw-start" disabled={off} aria-label={`${w.name} 신청`} onClick={() => { setMine([...mine, w.id]); setSay(`신청했어요. 하루 전에 다시 알려 드려요. (예시)`); onJoin?.(w.id); }}>신청</button> : <button className="wc-btn is-outline tw-start" disabled={off} aria-label={`${w.name} 자리 나면 알림 받기`} onClick={() => setSay('자리가 나면 알려 드려요. (예시)')}>자리 나면 알림 받기</button>)}
        </div></li>; })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 봉사한 시간 ── */

export type Hour = { id: string; name: string; day: string; hours: number; state: 'ok' | 'wait' | 'fix'; why?: string };
const HOURS: Hour[] = [{ id: 'a', name: '아이에게 책 읽어 주기', day: '12월 19일', hours: 2, state: 'wait' }, { id: 'b', name: '도시락 나르기', day: '12월 8일', hours: 3, state: 'fix', why: '끝난 시각이 비어 있어요' }, { id: 'c', name: '강가 쓰레기 줍기', day: '11월 15일', hours: 2, state: 'ok' }, { id: 'd', name: '아이에게 책 읽어 주기', day: '10월 24일', hours: 4, state: 'ok' }];

/** 인정된 시간과 기다리는 시간을 섞지 않는다. 고칠 것이 있으면 맨 위로 온다. */
export function VolunteerHours({ thumb = false, rows = HOURS, onFix }: P & { rows?: Hour[]; onFix?: (id: string, hours: number) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(rows);
  const [open, setOpen] = useState('');
  const [n, setN] = useState(3);
  const [wait, setWait] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const off = demo.is('offline');
  useWhenOnline(demo, () => { if (wait) { setWait(false); setSay('이어졌어요. 고친 시간을 복지관에 보냈어요. (예시)'); } });
  const sum = (s: Hour['state']) => list.filter((r) => r.state === s).reduce((a, r) => a + r.hours, 0);
  const save = (r: Hour) => { setList(list.map((x) => (x.id === r.id ? { ...x, hours: n, state: 'wait', why: undefined } : x))); setOpen(''); setWait(off); onFix?.(r.id, n); setSay(off ? '이 기기에 적었어요. 이어지면 보내요.' : '고친 시간을 보냈어요. 복지관이 확인하면 더해져요. (예시)'); setTimeout(() => title.current?.focus()); };
  const order = { fix: 0, wait: 1, ok: 2 };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="봉사한 시간" title="봉사한 시간" />, empty: <Message icon="volunteer_activism" heading="봉사한 시간" title="아직 봉사한 적이 없어요" text="가까운 봉사를 찾아보세요." action="봉사 찾기" onAction={demo.back} />, offline: null, error: <LoadError what="봉사한 시간을" heading="봉사한 시간" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>올해 {sum('ok')}시간 봉사했어요</h3><p className="wc-muted">확인을 기다리는 {sum('wait')}시간은 아직 더하지 않았어요</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="고친 것은 이 기기에 적어 두고 이어지면 보내요." />}
        <ul className="ai-list">{[...list].sort((a, b) => order[a.state] - order[b.state]).slice(0, thumb ? 3 : undefined).map((r) => <li key={r.id} className="fi-wrap"><span className="ai-grow"><b>{r.name}</b><small>{r.day} · {r.hours}시간{r.why && ` · ${r.why}`}</small></span><Mark state={r.state === 'ok' ? 'ok' : r.state === 'fix' ? 'warn' : undefined} icon={r.state === 'ok' ? 'check' : r.state === 'fix' ? 'edit' : 'schedule'}>{r.state === 'ok' ? '인정됐어요' : r.state === 'fix' ? '고쳐 주세요' : '확인 중'}</Mark>
          {r.state === 'fix' && !thumb && (open === r.id ? <div className="ai-box fi-full" role="group" aria-label={`${r.name} 시간 고치기`}><div className="tw-line"><span className="ai-grow"><b>몇 시간 했나요?</b><small>오전 10시에 시작했어요</small></span><Count label="봉사한 시간" unit="시간" value={n} min={1} max={8} onSet={setN} /></div><div className="wc-row"><button className="wc-btn is-filled" onClick={() => save(r)}>보내기</button><button className="wc-btn is-outline" onClick={() => setOpen('')}>그만두기</button></div></div> : <button className="wc-btn is-outline" aria-label={`${r.name} 시간 고치기`} onClick={() => { setOpen(r.id); setN(r.hours); setSay(''); }}>고치기</button>)}</li>)}</ul>
        {!thumb && <button className="wc-btn is-outline tw-start" disabled={off || !sum('ok')} onClick={() => setSay(`인정된 ${sum('ok')}시간으로 확인서를 만들어요. (예시)`)}><Icon name="download" size={18} />확인서 받기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 헌혈할 수 있는 날 ── */

export type BloodKind = { id: string; name: string; time: string; gap: number };
/** 다음 헌혈까지 기다리는 날. 앱은 혈액원에서 확인한 값을 넘긴다. */
const BLOOD: BloodKind[] = [{ id: 'whole', name: '전혈', time: '15분쯤', gap: 56 }, { id: 'part', name: '성분 헌혈', time: '40~90분', gap: 14 }];
const ASKS = ['지난 사흘 안에 약을 먹었어요', '지난 한 달 안에 다른 나라에 다녀왔어요', '오늘 몸이 좋지 않아요'];

/** 할 수 있다고 단정하지 않는다. 날짜만 셈하고, 마지막은 헌혈하는 곳에서 정한다고 쓴다. */
export function BloodDonation({ thumb = false, kinds = BLOOD, ago = 40, last = '전혈' }: P & { kinds?: BloodKind[]; /** 마지막 헌혈부터 지난 날 */ ago?: number; last?: string } = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const first = demo.is('first');
  // 쉬는 날은 다음에 할 종류가 아니라 마지막에 한 종류를 따른다.
  const since = demo.is('ready') ? 60 : ago;
  const left = first ? 0 : Math.max(0, (kinds.find((k) => k.name === last)?.gap ?? 56) - since);
  const day = (n: number) => { const d = new Date(2026, 11, 24 + n); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '날짜가 됨', first: '처음 헌혈' }} show={{ loading: <Loading what="헌혈 기록" title="헌혈할 수 있는 날" />, offline: null, error: <LoadError what="헌혈 기록을" heading="헌혈할 수 있는 날" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={left ? `${day(left)}부터 헌혈할 수 있어요` : '날짜로는 지금 헌혈할 수 있어요'} sub={first ? '신분증을 꼭 가져가세요' : `마지막 헌혈: ${day(-since)} ${last}`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="날짜는 이 기기의 기록으로 셈했어요. 예약은 이어지면 할 수 있어요." />}
        <ul className="ai-list">{kinds.map((k) => <li key={k.id}><Icon name="bloodtype" size={24} /><span className="ai-grow"><b>{k.name}</b><small>{k.time} 걸려요 · 한 번 하면 {k.gap}일을 쉬어요</small></span></li>)}</ul>
        {!thumb && <><fieldset className="fa-set"><legend>오늘 나에게 맞는 것이 있나요?</legend><ul className="tw-checks">{ASKS.map((a) => <li key={a}><label><input type="checkbox" checked={on.includes(a)} onChange={() => setOn(on.includes(a) ? on.filter((x) => x !== a) : [...on, a])} /><span className="ai-grow">{a}</span></label></li>)}</ul></fieldset>
          <div role="status">{on.length > 0 && <Notice kind="info" title="가기 전에 먼저 물어보세요" text="약, 여행, 몸 상태에 따라 미뤄야 할 수 있어요. 여기서 고른 것은 저장하지 않아요." />}</div>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => setSay(left ? `${day(left)}부터 되는 때를 골라요. (예시)` : '헌혈하는 곳과 때를 골라요. (예시)')}>예약하기</button><button className="wc-btn is-outline" onClick={() => setSay('헌혈하는 곳에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />물어보기</button></div>
          <p className="wc-muted">날짜만 셈했어요. 할 수 있는지는 몸무게, 피 검사, 몸 상태를 보고 헌혈하는 곳에서 정해요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

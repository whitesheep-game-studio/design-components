import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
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

/*
 * WSDS 1.16.0 행사·티켓 8종.
 * 공연·사람·표 번호는 모두 지어낸 예시다. 표를 사거나 넘기거나 카메라를 켜지 않는다.
 * 취소 수수료는 파는 곳의 규칙을 props 로 받는다.
 */
type P = { thumb?: boolean };

/* ── 초대에 답하기 ── */

/** 답을 고르면 필요한 것만 묻는다. 언제까지 바꿀 수 있는지 함께 쓴다. */
export function RsvpForm({ thumb = false, max = 3, onSend }: P & { /** 함께 올 수 있는 사람 수 */ max?: number; onSend?: (v: { go: string; more: number; food: string }) => void } = {}) {
  const demo = useDemoState();
  const [go, setGo] = useState(thumb ? 'yes' : '');
  const [more, setMore] = useState(0);
  const [food, setFood] = useState('');
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const late = demo.is('late');
  const turn = (b: boolean) => { setSent(b); setSay(''); setTimeout(() => title.current?.focus()); };
  const done = { yes: `${more + 1}명이 간다고 답했어요`, maybe: '아직 모른다고 답했어요', no: '못 간다고 답했어요' }[go];
  return (
    <States demo={demo} thumb={thumb} more={{ late: '답할 날 지남' }} show={{ loading: <Loading what="초대" shape="text" title="초대장" />, offline: null, error: <LoadError what="초대를" heading="초대장" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? `${done} (예시)` : '하늘 님이 집들이에 초대했어요'}</h3><p className="wc-muted">1월 9일 토요일 오후 5시, 새벽시 은하로 12</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 답은 그대로 있어요. 이어지면 보내 주세요." />}
        {late ? <><Notice kind="info" title="답할 날이 지났어요" text="음식을 이미 준비하고 있어서 하늘 님에게 바로 말해 주세요." /><button className="wc-btn is-outline tw-start" onClick={() => setSay('하늘 님에게 쪽지를 써요. (예시)')}>쪽지 쓰기</button></>
          : sent ? <><p>{go === 'maybe' ? '1월 5일에 다시 물어볼게요.' : '1월 5일까지 바꿀 수 있어요.'}{go === 'yes' && food && ` 못 먹는 것: ${food}`}</p><button className="wc-btn is-outline tw-start" onClick={() => turn(false)}>답 바꾸기</button></>
            : <><fieldset className="sv-picks"><legend>올 수 있나요?</legend><Pick name={`${id}g`} on={go === 'yes'} onPick={() => setGo('yes')} title="갈게요" /><Pick name={`${id}g`} on={go === 'maybe'} onPick={() => setGo('maybe')} title="아직 몰라요" note="1월 5일에 다시 물어볼게요" />{!thumb && <Pick name={`${id}g`} on={go === 'no'} onPick={() => setGo('no')} title="못 가요" note="까닭은 쓰지 않아도 돼요" />}</fieldset>
              {go === 'yes' && !thumb && <><div className="tw-line"><span className="ai-grow"><b>함께 오는 사람</b><small>나를 빼고 {max}명까지</small></span><Count label="함께 오는 사람" unit="명" value={more} max={max} onSet={setMore} /></div><div className="ai-field"><label htmlFor={`${id}f`}>못 먹는 것 (안 써도 돼요)</label><input id={`${id}f`} className="wc-input" value={food} placeholder="예: 새우, 우유" onChange={(e) => setFood(e.target.value)} /></div></>}
              {!thumb && <button className="wc-btn is-filled tw-start" disabled={off || !go} onClick={() => { onSend?.({ go, more: go === 'yes' ? more : 0, food: go === 'yes' ? food : '' }); turn(true); }}>답 보내기</button>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 표 종류 고르기 ── */

export type TicketKind = { id: string; name: string; price: number; note: string; left: number; from?: string };
const KINDS: TicketKind[] = [
  { id: 'adult', name: '어른', price: 55000, note: '자리는 다음에 골라요', left: 120 },
  { id: 'teen', name: '청소년', price: 33000, note: '만 13~18살. 들어갈 때 학생증을 보여 주세요', left: 3 },
  { id: 'wheel', name: '휠체어 자리', price: 33000, note: '함께 오는 한 사람도 같은 값이에요', left: 4 },
  { id: 'early', name: '일찍 사는 표', price: 44000, note: '12월 20일에 다 팔렸어요', left: 0 },
  { id: 'stand', name: '서서 보는 표', price: 30000, note: '무대와 가까워요', left: 50, from: '12월 26일 오전 10시' },
];

/** 수수료를 넣은 값을 처음부터 보이고, 한 사람이 살 수 있는 수를 모두 합해 센다. */
export function TicketTypes({ thumb = false, kinds = KINDS, limit = 4, fee = 2000, onNext }: P & { kinds?: TicketKind[]; limit?: number; /** 한 장에 붙는 수수료(원) */ fee?: number; onNext?: (n: Record<string, number>) => void } = {}) {
  const demo = useDemoState();
  const [n, setN] = useState<Record<string, number>>(thumb ? { adult: 2 } : {});
  const [bell, setBell] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const all = Object.values(n).reduce((s, v) => s + v, 0);
  const sum = kinds.reduce((s, k) => s + (n[k.id] ?? 0) * (k.price + fee), 0);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="표" title="표 고르기" />, offline: null, error: <LoadError what="표를" heading="표 고르기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="표 고르기" sub={`한 사람이 모두 합해 ${limit}장까지 살 수 있어요`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="남은 수가 달라졌을 수 있어요." />}
        <ul className="tw-cards">{kinds.slice(0, thumb ? 2 : undefined).map((k) => <li key={k.id}><div className="ai-answer" data-soft={!k.left || undefined}><div className="tw-top fa-kind"><div className="ai-grow"><h4 className="cr-name">{k.name}</h4><b>{won(k.price + fee)}</b><small>수수료 {won(fee)}을 넣은 값이에요. {k.note}</small>{k.left > 0 && k.left <= 5 && <Mark state="warn">{`${k.left}장 남았어요`}</Mark>}</div>
          {k.from ? <span className="tw-stack"><Mark icon="schedule">{`${k.from}부터`}</Mark>{!thumb && <button className="wc-btn is-text" disabled={off} aria-pressed={bell.includes(k.id)} aria-label={`${k.name} 팔기 시작하면 알림 받기`} onClick={() => { const on = bell.includes(k.id); setBell(on ? bell.filter((b) => b !== k.id) : [...bell, k.id]); setSay(on ? '알림을 껐어요.' : '팔기 10분 전에 알려 드려요. (예시)'); }}>{bell.includes(k.id) ? '알림 받는 중' : '알림 받기'}</button>}</span>
            : !k.left ? <Mark icon="block">다 팔렸어요</Mark> : thumb ? <b>{n[k.id] ?? 0}장</b> : <Count label={`${k.name} 표`} unit="장" value={n[k.id] ?? 0} max={Math.min(k.left, limit - all + (n[k.id] ?? 0))} onSet={(v) => setN({ ...n, [k.id]: v })} />}</div></div></li>)}</ul>
        <div className="ai-box" role="status"><p><b>{all ? `${all}장, ${won(sum)}` : '아직 고르지 않았어요'}</b>{all > 0 && <small>{all >= limit ? '살 수 있는 만큼 골랐어요.' : `${limit - all}장 더 고를 수 있어요.`} 더 붙는 돈은 없어요.</small>}</p></div>
        {!thumb && <button className="wc-btn is-filled tw-start" disabled={off || !all} onClick={() => { setSay('자리 고르기를 열어요. (예시)'); onNext?.(n); }}>자리 고르러 가기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 예매 대기 줄 ── */

/** 앞에 몇 명인지와 어림한 시간을 범위로 쓴다. 새로 고쳐도 차례를 잃지 않는다고 말한다. */
export function WaitingRoom({ thumb = false, start = 1240 }: P & { /** 처음 앞에 있던 사람 수 */ start?: number } = {}) {
  const demo = useDemoState();
  const [ahead, setAhead] = useState(thumb ? 420 : start);
  const [bell, setBell] = useState(true);
  const [ask, setAsk] = useState(false);
  const [out, setOut] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const stay = useRef<HTMLButtonElement>(null);
  const off = demo.is('offline');
  const sold = demo.is('sold');
  const turn = ahead === 0;
  const move = () => { const n = Math.max(0, ahead - 620); setAhead(n); setSay(n ? `앞에 ${n.toLocaleString('ko-KR')}명이 있어요.` : ''); if (!n) setTimeout(() => title.current?.focus()); };
  const low = Math.max(1, Math.floor(ahead / 120));
  return (
    <States demo={demo} thumb={thumb} more={{ sold: '다 팔림' }} show={{ offline: null }}>
      <div className="wc ai">
        <div className="ai-answer">
          <div><p className="wc-muted">별빛 겨울 음악회 · 1월 23일</p><h3 ref={title} tabIndex={-1}>{sold ? '기다리는 동안 표가 다 팔렸어요' : out ? '줄에서 나왔어요' : turn ? '내 차례예요' : '차례를 기다리고 있어요'}</h3></div>
          {sold ? <><p>취소한 표가 나오면 알려 드릴 수 있어요. 웃돈을 붙여 파는 표는 사지 마세요.</p><button className="wc-btn is-filled tw-start" onClick={() => setSay('취소한 표가 나오면 알려 드려요. (예시)')}>취소 표 알림 받기</button></>
            : out ? <button className="wc-btn is-filled tw-start" onClick={() => { setOut(false); setAhead(start); setSay('맨 뒤에 다시 섰어요.'); setTimeout(() => title.current?.focus()); }}>다시 줄 서기</button>
              : turn ? <><p>10분 안에 들어가세요. 지나면 다음 사람에게 넘어가요.</p>{!thumb && <button className="wc-btn is-filled tw-start" disabled={off} onClick={() => setSay('표 고르기를 열어요. (예시)')}>표 고르러 가기</button>}</>
                : <><p>앞에 <b className="cr-big">{ahead.toLocaleString('ko-KR')}명</b></p><progress className="cr-meter" max={start} value={start - ahead} aria-label="줄이 줄어든 만큼" /><p>{off ? '끊기기 전에 본 차례예요.' : `${low}~${low + 4}분쯤 걸려요. 빨라지거나 늦어질 수 있어요.`}</p></>}
        </div>
        {off && !sold && !out && <Notice kind="offline" title="인터넷이 끊겼어요" text="10분 안에 이어지면 차례가 그대로 있어요." />}
        {!sold && !out && !turn && !thumb && <>
          <p className="wc-muted">창을 새로 고치거나 다른 앱을 써도 차례는 그대로예요. 창을 여러 개 열어도 빨라지지 않아요.</p>
          <label className="wc-row fa-tick"><input type="checkbox" checked={bell} onChange={(e) => setBell(e.target.checked)} />내 차례가 되면 소리로 알리기</label>
          {ask ? <div className="ai-box" role="group" aria-label="줄에서 나가기"><p><b>줄에서 나갈까요?</b><small>다시 서면 맨 뒤부터예요.</small></p><div className="wc-row"><button className="wc-btn is-outline" ref={stay} onClick={() => setAsk(false)}>계속 기다리기</button><button className="wc-btn is-text sv-danger" onClick={() => { setAsk(false); setOut(true); setSay(''); setTimeout(() => title.current?.focus()); }}>나가기</button></div></div>
            : <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setAsk(true); setTimeout(() => stay.current?.focus()); }}>줄에서 나가기</button><button className="wc-btn is-text" disabled={off} onClick={move}>줄이 줄었다고 치기 (예시)</button></div>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 잡아 둔 자리 ── */

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** 남은 때를 늘 보이되 소리 내어 읽는 것은 1분 남았을 때만 한다. 끝나기 전에 늘릴 수 있다. */
export function SeatHold({ thumb = false, seconds = 420, more = 180, times = 2, onExpire }: P & { seconds?: number; /** 한 번에 늘리는 초 */ more?: number; /** 늘릴 수 있는 번 */ times?: number; onExpire?: () => void } = {}) {
  const demo = useDemoState();
  const [left, setLeft] = useState(seconds);
  const [use, setUse] = useState(times);
  const [paid, setPaid] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const off = demo.is('offline');
  const over = left <= 0;
  const soon = !over && left <= 60;
  useTick(!thumb && !over && !paid, 1000, () => { setLeft((v) => Math.max(0, v - 1)); if (left === 1) { onExpire?.(); setTimeout(() => title.current?.focus()); } });
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc ai">
        <div className="ai-answer">
          <div><h3 ref={title} tabIndex={-1}>{paid ? '자리를 샀어요 (예시)' : over ? '자리를 놓아주었어요' : '자리 2개를 잡아 두었어요'}</h3><p className="wc-muted">1층 다열 11, 12번 · {won(114000)}</p></div>
          {!paid && !over && <p className="fa-clock" data-soon={soon || undefined}><Icon name="timer" size={24} /><span><b role="timer" aria-label="남은 시간">{clock(left)}</b> 안에 결제해 주세요</span></p>}
          {!paid && over && <p>시간이 지나 다른 사람도 고를 수 있어요. 돈은 나가지 않았어요.</p>}
          <div role="alert">{soon && !paid && <b>1분도 안 남았어요. {use > 0 ? '더 필요하면 시간을 늘리세요.' : '이제 더 늘릴 수 없어요.'}</b>}</div>
          {off && !paid && <Notice kind="offline" title="인터넷이 끊겼어요" text="시간은 계속 가요. 이어지면 자리가 남아 있는지 먼저 확인할게요." />}
          {!thumb && !paid && <div className="wc-row">{over ? <button className="wc-btn is-filled" disabled={off} onClick={() => { setLeft(seconds); setUse(times); setSay('같은 자리가 남아 있어서 다시 잡았어요. (예시)'); setTimeout(() => title.current?.focus()); }}>같은 자리 다시 잡기</button> : <><button className="wc-btn is-filled" disabled={off} onClick={() => { setPaid(true); setSay(''); setTimeout(() => title.current?.focus()); }}>{won(114000)} 내기</button><button className="wc-btn is-outline" disabled={off || !use} onClick={() => { setLeft(left + more); setUse(use - 1); setSay(`${more / 60}분을 늘렸어요. ${use - 1 ? `${use - 1}번 더 늘릴 수 있어요.` : '이제 더 늘릴 수 없어요.'}`); }}>{more / 60}분 늘리기{use ? ` (${use}번 남음)` : ''}</button></>}</div>}
        </div>
        {!thumb && !paid && !over && !soon && <button className="wc-btn is-text tw-start" onClick={() => { setLeft(58); setSay(''); }}>1분 남았다고 치기 (예시)</button>}
        {!thumb && soon && !paid && <button className="wc-btn is-text tw-start" onClick={() => { setLeft(1); setSay(''); }}>시간이 다 됐다고 치기 (예시)</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 표 넘기기 ── */

const HAVE = [{ id: '11', name: '1층 다열 11번' }, { id: '12', name: '1층 다열 12번' }];

/** 받는 사람이 받아야 넘어간다. 그 전에는 거둘 수 있고, 산 값보다 비싸게 팔 수 없다고 알린다. */
export function TicketTransfer({ thumb = false, onSend }: P & { onSend?: (v: { ids: string[]; to: string }) => void } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState<string[]>(['12']);
  const [to, setTo] = useState(thumb ? '노을' : '');
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'write' | 'check' | 'wait' | 'done'>('write');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const off = demo.is('offline');
  const go = (s: typeof state, t = '') => { setState(s); setSay(t); setTimeout(() => title.current?.focus()); };
  const names = HAVE.filter((h) => pick.includes(h.id)).map((h) => h.name).join(', ');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="내 표" title="표 넘기기" />, empty: <Message icon="receipt" heading="표 넘기기" title="넘길 수 있는 표가 없어요" text="이미 쓴 표나 이름이 정해진 표는 넘길 수 없어요." action="내 표 보기" onAction={demo.back} />, offline: null, error: <LoadError what="내 표를" heading="표 넘기기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{state === 'write' ? '표 넘기기' : state === 'check' ? `${to} 님에게 보낼까요?` : state === 'wait' ? `${to} 님이 받기를 기다려요 (예시)` : `${to} 님이 받았어요 (예시)`}</h3><p className="wc-muted">{state === 'wait' ? '받기 전에는 표가 아직 내 것이에요. 1월 22일까지 안 받으면 돌아와요.' : state === 'done' ? '이제 내 입장 코드로는 들어갈 수 없어요.' : '별빛 겨울 음악회 · 1월 23일 오후 7시'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="표가 넘어갔는지는 이어진 뒤에 알 수 있어요." />}
        {state === 'write' ? <>
          <fieldset className="fa-set"><legend>넘길 표</legend><ul className="tw-checks">{HAVE.map((h) => <li key={h.id}><label><input type="checkbox" checked={pick.includes(h.id)} readOnly={thumb} onChange={() => setPick(pick.includes(h.id) ? pick.filter((x) => x !== h.id) : [...pick, h.id])} /><span className="ai-grow">{h.name}</span></label></li>)}</ul></fieldset>
          <div className="ai-field"><label htmlFor={id}>받는 사람</label>{thumb ? <p>{to}</p> : <input id={id} ref={box} className="wc-input" value={to} placeholder="이름" autoComplete="off" aria-invalid={(tried && !to.trim()) || undefined} aria-describedby={tried && !to.trim() ? `${id}e` : undefined} onChange={(e) => setTo(e.target.value)} />}{tried && !to.trim() && <small id={`${id}e`} className="cr-warn">받는 사람을 적어 주세요.</small>}</div>
          {!thumb && <><p className="wc-muted">그냥 주거나 산 값에 넘길 수 있어요. 더 비싸게 되파는 것은 막혀 있어요.</p><button className="wc-btn is-filled tw-start" disabled={off || !pick.length} onClick={() => { setTried(true); if (!to.trim()) { box.current?.focus(); return; } go('check'); }}>{pick.length ? `${pick.length === 1 ? names : `${pick.length}장`} 넘기기` : '표를 골라 주세요'}</button></>}
        </> : <p><b>{names}</b></p>}
        {state === 'check' && <div className="wc-row"><button className="wc-btn is-filled" disabled={off} onClick={() => { onSend?.({ ids: pick, to }); go('wait'); }}>{to} 님에게 보내기</button><button className="wc-btn is-outline" onClick={() => go('write')}>고치기</button></div>}
        {state === 'wait' && <div className="wc-row"><button className="wc-btn is-outline" disabled={off} onClick={() => go('write', '거두었어요. 표는 그대로 내 것이에요.')}>거두기</button><button className="wc-btn is-text" disabled={off} onClick={() => go('done')}>받았다고 치기 (예시)</button></div>}
        {state === 'done' && <button className="wc-btn is-outline tw-start" onClick={() => { setTo(''); setTried(false); go('write'); }}>예시 처음부터</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 표 취소하기 ── */

export type Rule = { id: string; when: string; cut: number };
const RULES: Rule[] = [{ id: 'a', when: '1월 13일까지', cut: 0 }, { id: 'b', when: '1월 16일까지', cut: 10 }, { id: 'c', when: '1월 20일까지', cut: 20 }, { id: 'd', when: '1월 22일까지', cut: 30 }];

/** 오늘 취소하면 얼마를 돌려받는지 먼저 쓰고, 언제부터 줄어드는지 표로 보인다. */
export function TicketRefund({ thumb = false, rules = RULES, price = 55000, fee = 2000, count = 2, onCancel }: P & { rules?: Rule[]; price?: number; fee?: number; count?: number; onCancel?: (n: number, back: number) => void } = {}) {
  const demo = useDemoState();
  const [now, setNow] = useState(1);
  const [n, setN] = useState(count);
  const [state, setState] = useState<'see' | 'ask' | 'done'>('see');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const off = demo.is('offline');
  const cut = Math.round((price * n * rules[now].cut) / 100);
  const back = price * n - cut + (rules[now].cut === 0 ? fee * n : 0);
  const go = (s: typeof state, t = '') => { setState(s); setSay(t); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} more={{ past: '취소할 수 없음' }} show={{ loading: <Loading what="취소 규칙" shape="table" title="표 취소하기" />, offline: null, error: <LoadError what="취소 규칙을" heading="표 취소하기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{state === 'done' ? `${n}장을 취소했어요 (예시)` : state === 'ask' ? `${n}장을 취소하고 ${won(back)}을 돌려받을까요?` : '표 취소하기'}</h3><p className="wc-muted">{state === 'done' ? `${won(back)}은 3~5일 뒤 결제한 카드로 돌아가요.` : '별빛 겨울 음악회 · 1월 23일 토요일 오후 7시'}</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="취소는 이어지면 할 수 있어요. 날이 지나면 돌려받는 돈이 줄 수 있으니 급하면 전화하세요." />}
        {demo.is('past') ? <><Notice kind="info" title="이제 취소할 수 없어요" text="공연 하루 전까지만 돼요. 못 가면 다른 사람에게 넘길 수 있어요." /><button className="wc-btn is-outline tw-start" onClick={() => setSay('표 넘기기를 열어요. (예시)')}>표 넘기기</button></> : <>
          {state !== 'done' && <>
            {state === 'see' && !thumb && <div className="tw-line"><span className="ai-grow"><b>취소할 표</b><small>{count}장 가운데</small></span><Count label="취소할 표" unit="장" value={n} min={1} max={count} onSet={setN} /></div>}
            <dl className="fa-sum"><div><dt>표 값 {n}장</dt><dd>{won(price * n)}</dd></div><div><dt>취소 수수료 {rules[now].cut}%</dt><dd>{cut ? `-${won(cut)}` : '없어요'}</dd></div><div><dt>살 때 낸 수수료</dt><dd>{rules[now].cut === 0 ? won(fee * n) : '돌려받지 못해요'}</dd></div><div><dt>돌려받는 돈</dt><dd><b className="cr-big">{won(back)}</b></dd></div></dl></>}
          {state === 'see' && !thumb && <><table className="fa-table"><caption>언제 취소하면 얼마를 떼나요</caption><thead><tr><th scope="col">취소하는 날</th><th scope="col">떼는 돈</th></tr></thead><tbody>{rules.map((r, i) => <tr key={r.id} aria-current={i === now ? 'date' : undefined}><th scope="row">{r.when}{i === now && <b> · 오늘</b>}</th><td>{r.cut ? `${r.cut}%` : '없어요'}</td></tr>)}</tbody></table>
            <div className="wc-row"><button className="wc-btn is-filled" disabled={off} onClick={() => go('ask')}>취소하기</button><button className="wc-btn is-text" onClick={() => { setNow((now + 1) % rules.length); setSay('날이 바뀌었어요.'); }}>날이 지났다고 치기 (예시)</button></div></>}
          {state === 'ask' && <div className="wc-row"><button className="wc-btn is-outline sv-danger" disabled={off} onClick={() => { onCancel?.(n, back); go('done'); }}>네, 취소해요</button><button className="wc-btn is-outline" onClick={() => go('see')}>그대로 두기</button></div>}
          {state === 'done' && <><p className="wc-muted">취소한 자리는 다른 사람이 살 수 있어서 되돌릴 수 없어요.</p><button className="wc-btn is-outline tw-start" onClick={() => go('see')}>예시 처음부터</button></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 발표 골라 담기 ── */

export type Talk = { id: string; name: string; who: string; hall: string; from: number; to: number; full?: boolean };
const TALKS: Talk[] = [
  { id: 'a', name: '쉬운 말로 화면 쓰기', who: '김하늘', hall: '1관', from: 600, to: 640 },
  { id: 'b', name: '느린 화면 고치기', who: '박노을', hall: '2관', from: 620, to: 660 },
  { id: 'c', name: '화면낭독기로 점검하기', who: '이바다', hall: '3관', from: 645, to: 685 },
  { id: 'd', name: '작은 팀의 디자인 시스템', who: '최별', hall: '1관', from: 700, to: 740, full: true },
];
const at = (m: number) => `${m < 720 ? '오전' : '오후'} ${Math.floor(m / 60) > 12 ? Math.floor(m / 60) - 12 : Math.floor(m / 60)}시${m % 60 ? ` ${m % 60}분` : ''}`;

/** 겹치면 막지 않고 무엇과 겹치는지 말한다. 방을 옮기는 시간이 모자란 것도 알린다. */
export function SessionPlanner({ thumb = false, talks = TALKS, walk = 10, onChange }: P & { talks?: Talk[]; /** 다른 방까지 걷는 분 */ walk?: number; onChange?: (ids: string[]) => void } = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState<string[]>(['a']);
  const [only, setOnly] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const got = talks.filter((t) => mine.includes(t.id));
  const clash = (t: Talk) => got.find((g) => g.id !== t.id && g.from < t.to && t.from < g.to);
  /** 앞 발표를 듣고 옮겨 가는 쪽만 늦는다. */
  const rush = (t: Talk) => got.find((g) => g.id !== t.id && g.hall !== t.hall && t.from >= g.to && t.from - g.to < walk);
  const put = (t: Talk) => { const on = mine.includes(t.id); const next = on ? mine.filter((x) => x !== t.id) : [...mine, t.id]; const c = clash(t); setMine(next); onChange?.(next); setSay(on ? `${josa(`"${t.name}"`, '을/를')} 뺐어요.` : `${josa(`"${t.name}"`, '을/를')} 담았어요.${c ? ` "${c.name}"${josa(c.name, '과/와').slice(c.name.length)} 겹쳐요.` : ''}`); };
  const list = only ? got : talks;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="발표" title="무엇을 들을까요?" />, offline: null, error: <LoadError what="발표를" heading="무엇을 들을까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="무엇을 들을까요?" sub="1월 16일 토요일 · 겹쳐도 담아 두고 나중에 정할 수 있어요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시에 받은 시간표예요. 담은 것은 이 기기에 남아요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="보기"><button className="ai-chip" aria-pressed={!only} onClick={() => setOnly(false)}>모두 {talks.length}개</button><button className="ai-chip" aria-pressed={only} onClick={() => setOnly(true)}>내가 담은 {got.length}개</button></div>}
        {!list.length ? <Message icon="calendar_month" title="담은 발표가 없어요" text="듣고 싶은 것을 담으면 시간 차례로 모아 드려요." action="모두 보기" onAction={() => setOnly(false)} /> : <ul className="tw-cards">{list.slice(0, thumb ? 2 : undefined).map((t) => { const on = mine.includes(t.id); const c = on ? clash(t) : undefined; const r = on && !c ? rush(t) : undefined; return <li key={t.id}><article className="ai-answer" aria-labelledby={`${id}${t.id}`}><div className="fa-talk"><p className="fa-when"><b>{at(t.from)}</b><small>{t.to - t.from}분</small></p><div className="ai-grow"><h4 className="cr-name" id={`${id}${t.id}`}>{t.name}</h4><small>{t.who} · {t.hall}</small>{t.full && <Mark state="warn">자리가 다 찼어요. 서서 들을 수 있어요</Mark>}{c && <p className="cr-warn">"{c.name}"{josa(c.name, '과/와').slice(c.name.length)} 시간이 겹쳐요.</p>}{r && <p className="cr-warn">{r.hall}에서 걸어서 {walk}분이라 조금 늦을 수 있어요.</p>}</div></div>{!thumb && <button className={`wc-btn tw-start ${on ? 'is-tonal' : 'is-outline'}`} aria-pressed={on} aria-label={`${t.name} 담기`} onClick={() => put(t)}><Icon name={on ? 'check' : 'add'} size={18} />{on ? '담았어요' : '담기'}</button>}</article></li>; })}</ul>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 입장 표 확인하기 ── */

type Seen = { state: 'ok' | 'used' | 'day' | 'none' | 'hold'; seat: string; note: string };
const GATE: Record<string, Seen> = { '1111': { state: 'ok', seat: '1층 다열 11번', note: '어른 1명' }, '2222': { state: 'used', seat: '1층 가열 3번', note: '오후 6시 12분에 2번 문으로 들어갔어요' }, '3333': { state: 'day', seat: '2층 나열 8번', note: '1월 24일 표예요' } };
const SHOW: Record<Seen['state'], [string, IconName, string]> = { ok: ['들어가세요', 'check_circle', 'ok'], used: ['이미 쓴 표예요', 'warning', 'bad'], day: ['오늘 표가 아니에요', 'event_busy', 'bad'], none: ['없는 번호예요', 'cancel', 'bad'], hold: ['지금은 알 수 없어요', 'help', 'warn'] };

/** 멀리서도 보이게 결과를 크게 쓰고, 색과 그림과 말을 함께 쓴다. 끊기면 확실한 것만 들여보낸다. */
export function GateScan({ thumb = false, tickets = GATE, onEnter }: P & { tickets?: Record<string, Seen>; onEnter?: (code: string) => void } = {}) {
  const demo = useDemoState();
  const [code, setCode] = useState('');
  const [last, setLast] = useState<{ code: string; seen: Seen } | null>(thumb ? { code: '1111', seen: GATE['1111'] } : null);
  const [inside, setIn] = useState<string[]>([]);
  const [wait, setWait] = useState(0);
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const off = demo.is('offline');
  useWhenOnline(demo, () => { if (wait) { setSay(`이어졌어요. 끊긴 동안 들어간 ${wait}명을 다른 문에도 알렸어요. (예시)`); setWait(0); } });
  const read = (c: string) => {
    const key = c.trim();
    if (!key) return;
    const t = tickets[key];
    const seen: Seen = !t ? (off ? { state: 'hold', seat: `번호 ${key}`, note: '이 기기에 받아 둔 목록에 없어요. 도움 자리로 안내하세요' } : { state: 'none', seat: `번호 ${key}`, note: '번호를 다시 보거나 도움 자리로 안내하세요' }) : inside.includes(key) ? { state: 'used', seat: t.seat, note: '방금 이 문으로 들어갔어요' } : t;
    setLast({ code: key, seen }); setCode(''); setSay('');
    if (seen.state === 'ok') { setIn([...inside, key]); if (off) setWait(wait + 1); onEnter?.(key); }
    box.current?.focus();
  };
  const s = last && SHOW[last.seen.state];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="표 목록" shape="media" title="1번 문" />, offline: null, error: <LoadError what="표 목록을" heading="1번 문" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="1번 문" sub={`이 문으로 ${312 + inside.length}명이 들어갔어요`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 6시 20분에 받은 목록으로 확인해요. 다른 문에서 방금 쓴 표는 모를 수 있어요." />}
        <div className="fa-gate" data-state={s?.[2]} role="status">{last && s ? <><Icon name={s[1]} size={56} /><strong>{s[0]}</strong><b>{last.seen.seat}</b><p>{last.seen.note}</p></> : <><Icon name="qr_code_scanner" size={56} /><strong>표를 비춰 주세요</strong><p>예시라서 카메라는 켜지 않아요. 아래에서 표를 골라 보세요.</p></>}</div>
        {!thumb && <>
          {last?.seen.state === 'ok' && inside.includes(last.code) && <button className="wc-btn is-outline tw-start" onClick={() => { setIn(inside.filter((x) => x !== last.code)); if (wait) setWait(wait - 1); setLast(null); setSay('방금 들어간 것을 되돌렸어요.'); }}><Icon name="undo" size={18} />방금 것 되돌리기</button>}
          <form className="ai-field" onSubmit={(e) => { e.preventDefault(); read(code); }}><label htmlFor={id}>번호로 찾기</label><span className="sv-find"><input id={id} ref={box} className="wc-input" inputMode="numeric" autoComplete="off" value={code} placeholder="표 아래 숫자 4개" onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))} /><button className="wc-btn is-outline" disabled={!code}>확인</button></span></form>
          <div className="ai-ways" role="group" aria-label="비춰 볼 예시 표">{[['1111', '맞는 표'], ['2222', '쓴 표'], ['3333', '내일 표'], ['9999', '없는 표']].map(([c, n]) => <button key={c} className="ai-chip" onClick={() => read(c)}>{n} (예시)</button>)}</div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

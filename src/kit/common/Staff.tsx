import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, comma, flip, num, see } from './desk';
import type { P } from './desk';
import { Bar } from './office';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.28.0 인사 관리 8종.
 * 사람과 급여는 지어낸 예시다. 할 일과 상관없는 것을 묻지 않고, 누가 보는지 먼저 쓰고, 법에 맞는지 판정하지 않는다. 날과 한도는 앱이 넘긴다고 본다.
 */

/* ── 사람 뽑아 달라고 하기 ── */

/** 새 자리인지 빈자리인지 먼저 고른다. 남은 자리와 예산을 넘으면 막지 않고 누가 더 허락하는지 쓴다. */
export function HiringRequest({ thumb = false, seats = 0, budget = 42000000 }: P & { /** 새로 만들 수 있는 자리 */ seats?: number; budget?: number } = {}) {
  const [kind, setKind] = useState('');
  const [work, setWork] = useState('');
  const [low, setLow] = useState('32000000');
  const [high, setHigh] = useState('40000000');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { const full = ['failed', 'back', 'over', 'seat'].includes(s); setKind(s === 'seat' ? 'new' : full ? 'fill' : ''); setWork(full ? '들어온 짐을 세고 선반에 넣기' : ''); setLow('32000000'); setHigh(s === 'over' ? '46000000' : '40000000'); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const noSeat = kind === 'new' && seats < 1, over = num(high) - budget;
  const go = () => { const m = !kind ? 'kind' : !work.trim() ? 'work' : !num(low) || num(low) > num(high) ? 'pay' : ''; setBad(m); if (m === 'kind') first(area); else if (m) (m === 'work' ? a : b).current?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ seat: '자리 넘음', over: '예산 넘음', back: '되돌아옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="물류팀, 지금 6명" title={send.done ? '인사팀에 부탁했어요' : '어떤 사람이 필요한가요?'} sub={send.done ? `${noSeat || over > 0 ? '한결 본부장이 먼저 보고, ' : ''}인사팀 이강 님이 1월 4일 월요일까지 답해요` : '허락이 나면 채용 글을 쓸 수 있어요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {!send.done && <>{demo.is('back') && <Notice title="고쳐 달라고 해요" text="이강 님: 밤에도 일하는지 할 일에 함께 써 주세요." />}
          <Choose legend="어떤 자리인가요?" area={area} on={kind} onPick={(k) => { setKind(k); setBad(''); }} err={bad === 'kind' && '하나를 골라 주세요'} ways={[{ k: 'fill', title: '빈자리 채우기', note: '1월 15일에 한 분이 떠나요' }, { k: 'new', title: '새 자리 만들기', note: seats ? `올해 ${seats}자리 남았어요` : '올해 새로 만들 자리를 다 썼어요' }]} />
          {noSeat && <Notice kind="info" title="한결 본부장의 허락이 더 필요해요" text="올해 정한 자리보다 한 명이 많아요. 보내면 본부장에게 먼저 가요." />}
          {!thumb && <><Field label="무슨 일을 하나요?" rows={2} at={a} value={work} onChange={(v) => { setWork(v); setBad(''); }} err={bad === 'work' && '할 일을 한 줄 써 주세요'} hint="나이, 성별, 학교는 쓰지 마세요. 할 일로 써요" />
            <Field label="한 해 급여, 가장 적게" unit="원" at={b} value={low && comma(num(low))} onChange={(v) => { setLow(digits(v)); setBad(''); }} err={bad === 'pay' && '가장 많은 급여보다 적게 넣어 주세요'} /><Field label="한 해 급여, 가장 많이" unit="원" value={high && comma(num(high))} onChange={(v) => { setHigh(digits(v)); setBad(''); }} hint={`이 자리 예산은 ${won(budget)}이에요`} />
            {over > 0 && <Notice title={`예산을 ${won(over)} 넘어요`} text="막지는 않아요. 한결 본부장이 먼저 봐요." />}
            {send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="부탁하기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 근로계약 맺기 ── */

const TERMS: [string, string][] = [['언제부터', '2027년 1월 4일 월요일, 끝나는 날 없음'], ['급여', '한 달 2,900,000원. 기본 2,700,000원, 밥값 200,000원'], ['주는 날과 길', '달마다 25일, 본인 통장'], ['일하는 때', '월~금 오전 9시~오후 6시, 쉬는 때 1시간'], ['쉬는 날', '일요일과 공휴일'], ['연차', '회사 규칙 12쪽을 따름'], ['곳과 할 일', '성수 창고, 들어온 짐 세기']];

/** 꼭 적을 것이 비면 보내지 못한다. 급여는 무엇이 얼마인지 가른다. 두 쪽이 한 부씩 갖는다. */
export function WorkContract({ thumb = false }: P = {}) {
  const [rest, setRest] = useState('');
  const [ans, setAns] = useState('');
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setRest(''); setAns(''); setBad(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const miss = demo.is('miss'), ask = demo.is('ask'), signed = demo.is('signed'), change = demo.is('change'), hole = miss && !rest.trim();
  const rows = TERMS.map(([k, v]): [string, string] => (miss && k === '쉬는 날' ? [k, rest.trim()] : [k, v]));
  const go = () => { if (hole || (ask && !ans.trim())) { setBad(true); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ miss: '빠진 것', ask: '물음이 옴', signed: '서명함', change: '약속 바꿈' }} show={{ loading: <Loading what="계약" title="근로계약" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="노을 님, 물류팀" title={signed ? '두 쪽이 모두 서명했어요' : send.done ? '노을 님에게 보냈어요' : miss && hole ? '1가지가 비어 있어요' : ask ? '노을 님이 하나 물었어요' : change ? '바뀌는 약속을 확인해요' : '보내기 전에 확인해요'} sub={signed ? '12월 24일 오후 3시, 한 부씩 갖고 있어요' : send.done ? '서명하면 두 쪽이 한 부씩 가져요. 첫날 전에 끝내 주세요' : '첫날은 1월 4일 월요일이에요'} />
        <Off demo={demo} text="읽을 수는 있어요. 이어지면 보낼 수 있어요." />
        {ask && !send.done && <div className="ai-box fa-form"><p>“밥값 200,000원은 쉬는 달에도 나오나요?”</p>{!thumb && <Field label="답" rows={2} at={box} value={ans} onChange={(v) => { setAns(v); setBad(false); }} err={bad && '답을 써 주세요'} hint="답도 계약과 함께 남아요" />}</div>}
        {change ? <Kv rows={[['지금', '월~금 오전 9시~오후 6시'], ['2월부터', <b key="n">월~목 오전 9시~오후 6시</b>], ['급여', '한 달 2,900,000원에서 2,320,000원']]} /> : <Kv rows={rows.slice(0, thumb ? 4 : undefined).map(([k, v]) => [k, v || <Mark key={k} state="bad" icon="error">비어 있어요</Mark>])} />}
        {!thumb && (signed ? <button className="wc-btn is-outline tw-start" onClick={() => setSay('내 몫 한 부를 내려받았어요. (예시)')}><Icon name="download" size={18} />한 부 내려받기</button>
          : !send.done && <>{miss && <Field label="쉬는 날" at={box} value={rest} onChange={(v) => { setRest(v); setBad(false); }} err={bad && '꼭 적어야 보낼 수 있어요'} hint="예: 일요일과 공휴일" />}
            {change && <Line icon="info">약속을 바꾸면 다시 서명받아요. 전 약속도 남아요</Line>}
            <p className="wc-muted">법에 맞는지는 여기서 정하지 않아요. 헷갈리면 노무사에게 물어봐 주세요.</p>
            {send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={ask ? '답하고 다시 보내기' : '서명 부탁하기'} busy="보내는 중" again="다시 보내기" onGo={go} /></>)}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 급여 바꾸기 ── */

/** 지금과 새 급여를 나란히 둔다. 크게 바뀌면 다시 묻고, 내리면 본인과 약속한 글이 있어야 한다. */
export function PayChange({ thumb = false, now = 3200000, low = 2800000, high = 3900000, big = 20 }: P & { now?: number; low?: number; high?: number; /** 다시 물을 퍼센트 */ big?: number } = {}) {
  const [pay, setPay] = useState('3360000');
  const [why, setWhy] = useState('');
  const [paper, setPaper] = useState(false);
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const demo = useDemoState((s) => { setPay(s === 'big' ? '33600000' : s === 'less' ? '3000000' : '3360000'); setWhy(['failed', 'big', 'less', 'back'].includes(s) ? '맡은 일이 바뀌었어요' : ''); setPaper(false); setBad(''); setSure(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const next = num(pay), gap = next - now, pct = Math.round((Math.abs(gap) / now) * 1000) / 10, less = gap < 0, late = demo.is('back');
  const go = () => { const m = !next || !gap ? 'pay' : !why.trim() ? 'why' : less && !paper ? 'paper' : ''; setBad(m); if (m) { if (m === 'paper') c.current?.querySelector('input')?.focus(); else (m === 'pay' ? a : b).current?.focus(); return; } if (pct >= big) setSure(true); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ big: '크게 바뀜', less: '내림', back: '지난달부터' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="정강 님, 물류팀" title={send.done ? '이강 님에게 보냈어요' : !next ? '새 급여를 넣어 주세요' : !gap ? '지금과 같아요' : `한 달에 ${won(Math.abs(gap))} ${less ? '내려요' : '올라요'}`} big={!send.done && !!next && !!gap} sub={send.done ? '허락이 나면 정강 님에게 먼저 알려요' : next && gap ? `${pct}% ${less ? '적어져요' : '많아져요'}` : '한 달에 받는 돈으로 넣어요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        <Kv rows={[['지금', won(now)], ['새 급여', <b key="n">{next ? won(next) : '-'}</b>], ['언제부터', late ? '11월 1일 (지난달)' : '1월 1일 금요일']]} />
        {!thumb && !send.done && <><Field label="새 급여, 한 달" unit="원" at={a} value={pay && comma(next)} onChange={(v) => { setPay(digits(v)); setBad(''); }} err={bad === 'pay' && '지금과 다른 급여를 넣어 주세요'} hint={`같은 일을 하는 사람들은 ${won(low)}~${won(high)}이에요`} />
          {next > high && <Line icon="info" warn>같은 일의 범위보다 많아요. 까닭에 함께 써 주세요</Line>}
          {late && gap > 0 && <Line icon="info">11월과 12월 몫 {josa(won(gap * 2), '을/를')} 1월 급여에 더해요</Line>}
          <Field label="왜 바꾸나요?" rows={2} at={b} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭을 한 줄 써 주세요'} />
          {less && <div ref={c} className="ai-list"><Check on={paper} onFlip={() => { setPaper(!paper); setBad(''); }} title="정강 님과 글로 약속했어요" note="내릴 때는 본인과 약속한 글이 있어야 보낼 수 있어요" />{bad === 'paper' && <small className="cr-warn" role="alert">약속한 글이 있는지 확인해 주세요</small>}</div>}
          <Line icon="visibility">나와 이강 님(인사팀)만 봐요. 다른 사람의 급여는 범위로만 보여요</Line>
          {send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {sure && <Ask title={`${pct}%가 바뀌어요. 맞나요?`} no="다시 볼게요" yes="맞아요, 보내기" onNo={() => { setSure(false); see(a); }} onYes={() => { setSure(false); send.go(); }}><p>{won(now)}에서 {josa(won(next), '으로/로')} 바꿔요. 0을 하나 더 넣지 않았는지 봐 주세요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 월급 넘기기 전 확인 ── */

const PAYS = [{ id: 'a', name: '정강', why: '지난달보다 420,000원 많아요', more: '더 일한 시간이 14시간이에요' }, { id: 'b', name: '노을', why: '이번에 처음 받아요', more: '1월 4일이 아니라 12월 14일부터 셈했어요' }, { id: 'c', name: '봄이', why: '지난달보다 900,000원 적어요', more: '쉰 날이 9일이에요' }];

/** 지난달과 다른 사람만 보인다. 다 보기 전에는 넘기지 못하고, 넘기기 전에 수와 돈을 다시 보인다. */
export function PayrollRun({ thumb = false, people = 48, total = 152300000, last = 151080000 }: P & { people?: number; total?: number; last?: number } = {}) {
  const [ok, setOk] = useState<string[]>([]);
  const [show, setShow] = useState(false);
  const [sure, setSure] = useState(false);
  const demo = useDemoState((s) => { setOk(['clear', 'failed'].includes(s) ? ['a', 'b', 'c'] : []); setShow(false); setSure(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const bank = demo.is('bank'), left = PAYS.filter((p) => !ok.includes(p.id)), stop = left.length + (bank ? 1 : 0), hide = (n: number) => (show ? won(n) : <span key="h">가려 둠</span>);
  return (
    <States demo={demo} thumb={thumb} more={{ clear: '다 봄', bank: '통장 없음' }} show={{ loading: <Loading what="월급" title="12월 월급" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 월급, 12월 31일 목요일에 줘요" title={send.done ? `${people}명 몫을 은행에 넘겼어요` : stop ? `${stop}명만 살펴 주세요` : '모두 살폈어요'} sub={send.done ? '12월 30일 오후 5시까지 되돌릴 수 있어요' : `${people}명 가운데 나머지는 지난달과 같아요`} />
        <Off demo={demo} text="볼 수는 있어요. 이어지면 넘길 수 있어요." />
        <Kv rows={[['모두 더한 돈', hide(total)], ['지난달보다', hide(total - last)]]} />
        {!thumb && <button className="wc-btn is-text tw-start" aria-pressed={show} onClick={() => setShow(!show)}><Icon name={show ? 'visibility_off' : 'visibility'} size={18} />금액 {show ? '가리기' : '보기'}</button>}
        {!send.done && <>{bank && <Notice title="하늘 님의 통장이 없어요" text="넣기 전에는 넘길 수 없어요. 본인에게 부탁했고 아직 답이 없어요." />}
          <ul className="of-beds">{PAYS.slice(0, thumb ? 2 : undefined).map((p) => { const done = ok.includes(p.id); return <li key={p.id}><div className="dk-top"><h4>{p.name}</h4>{done && <Mark state="ok" icon="check">봤어요</Mark>}</div><p>{p.why}</p><p className="wc-muted">{p.more}</p>{!thumb && <button className={`wc-btn ${done ? 'is-text' : 'is-outline'}`} aria-label={`${p.name} 님, ${done ? '되돌리기' : '확인했어요'}`} onClick={() => setOk(flip(ok, p.id))}>{done ? '되돌리기' : '확인했어요'}</button>}</li>; })}</ul>
          {!thumb && <>{send.failed && <Notice title="넘기지 못했어요" text="은행에 아무것도 가지 않았어요." />}{stop > 0 && <p className="wc-muted">다 살피면 넘길 수 있어요.</p>}<Go send={send} demo={demo} label="은행에 넘기기" busy="넘기는 중" again="다시 넘기기" off={stop > 0} onGo={() => setSure(true)} /></>}</>}
        {sure && <Ask title={`${people}명에게 월급을 보낼까요?`} no="다시 볼게요" yes="넘기기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); send.go(); }}><p>모두 {won(total)}이고 12월 31일 목요일에 들어가요. 12월 30일 오후 5시가 지나면 되돌릴 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '넘기는 중이에요.' : ok.length ? `${stop}명 남았어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 자리 옮기기 ── */

const HAND = [['a', '월요일 재고 세기'], ['b', '종이나라와 연락하기']];

/** 본인에게 먼저 묻는다. 바뀌는 것과 그대로인 것, 옛 팀 권한이 닫히는 때를 함께 쓴다. */
export function StaffTransfer({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'ask' | 'wait' | 'yes' | 'talk'>('ask');
  const [give, setGive] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setStep(s === 'wait' ? 'wait' : s === 'yes' || s === 'failed' ? 'yes' : s === 'talk' ? 'talk' : 'ask'); setGive(s === 'failed' ? ['a', 'b'] : []); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const go = () => { if (step === 'yes') { if (give.length < HAND.length) { setBad(true); area.current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } send.go(); } else send.go(() => { setStep('wait'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '답 기다림', yes: '좋다고 함', talk: '이야기하고 싶음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="하늘 님" title={send.done && step === 'yes' ? '2월 1일에 구매팀으로 옮겨요' : step === 'ask' ? '하늘 님에게 먼저 물어봐요' : step === 'wait' ? '하늘 님의 답을 기다려요' : step === 'talk' ? '하늘 님이 이야기하고 싶어 해요' : '하늘 님이 좋다고 했어요'} sub={send.done && step === 'yes' ? '두 팀에 알렸어요' : step === 'yes' ? '넘길 일을 정하면 두 팀에 알려요' : '답을 받기 전에는 팀에 알리지 않아요'} />
        <Off demo={demo} text="볼 수는 있어요. 이어지면 보낼 수 있어요." />
        {step === 'talk' && <blockquote className="ai-box">일은 좋은데, 아이를 데려다주는 시간이 바뀌는지 궁금해요.</blockquote>}
        <Kv rows={[['지금', '물류팀, 성수 창고'], ['2월 1일부터', <b key="n">구매팀, 판교 사무실</b>]]} />
        {!thumb && <><div><h4>바뀌어요</h4><ul className="ai-list"><li><span className="ai-grow"><b>윗사람과 일하는 곳</b><small>정강 팀장에서 이강 팀장, 성수에서 판교</small></span></li></ul></div><div><h4>그대로예요</h4><ul className="ai-list"><li><span className="ai-grow"><b>급여, 연차, 일하는 시간</b></span></li></ul></div>
          {step === 'yes' && !send.done && <div ref={area} role="group" aria-label="넘길 일"><h4>넘길 일</h4><div className="ai-list">{HAND.map(([k, t]) => <Check key={k} on={give.includes(k)} onFlip={() => { setGive(flip(give, k)); setBad(false); }} title={t} note={give.includes(k) ? '노을 님이 받아요' : '받을 사람: 노을 님. 정했으면 눌러 주세요'} />)}</div>{bad && <small className="cr-warn" role="alert">받을 사람이 안 정해진 일이 {HAND.length - give.length}개 있어요</small>}</div>}
          <Line icon="lock">물류팀 파일은 2월 5일 금요일에 닫혀요. 그때까지는 두 팀 것을 모두 봐요</Line>
          {send.failed && <Notice title="보내지 못했어요" text="정한 것은 그대로 있어요." />}
          {!send.done && (step === 'ask' || step === 'yes') && <Go send={send} demo={demo} label={step === 'ask' ? '하늘 님에게 묻기' : '정하고 두 팀에 알리기'} busy="보내는 중" again="다시 보내기" onGo={go} />}
          {step === 'talk' && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setStep('wait'); see(title); }}>만날 때 보내기</button><button className="wc-btn is-outline" onClick={() => { setStep('ask'); see(title); }}>옮기지 않기</button></div>}
          <p className="wc-muted">왜 옮기는지는 본인과 두 팀장만 봐요.</p></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 꼭 들을 교육 ── */

const CLASSES = [{ id: 'a', name: '지게차 안전', all: 40, got: 0, left: 3, stop: '지게차를 몰 수 없어요' }, { id: 'b', name: '고객 정보 지키기', all: 30, got: 12, left: 12, stop: '고객 목록이 닫혀요' }, { id: 'c', name: '불이 났을 때', all: 20, got: 20, left: 20, stop: '' }];

/** 마감이 가까운 것부터 둔다. 듣던 곳에서 잇는다. 넘기면 탓하지 않고 못 하게 되는 일을 쓴다. */
export function RequiredTraining({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const [done, setDone] = useState<string[]>(['c']);
  const demo = useDemoState((s) => { setDone(s === 'done' ? ['a', 'b', 'c'] : ['c']); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const over = demo.is('over'), list = CLASSES.map((c) => ({ ...c, left: over && c.id === 'a' ? -2 : c.left })), todo = list.filter((c) => !done.includes(c.id)), end = list.filter((c) => done.includes(c.id));
  return (
    <States demo={demo} thumb={thumb} more={{ over: '날이 지남', done: '다 들음' }} show={{ loading: <Loading what="교육" title="꼭 들을 교육" />, empty: <Message heading="꼭 들을 교육" icon="school" title="들을 교육이 없어요" text="생기면 마감 2주 전에 알려 드려요." />, offline: null, error: <LoadError what="교육을" heading="꼭 들을 교육" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title={todo.length ? `${todo.length}개를 더 들어야 해요` : '꼭 들을 교육을 다 들었어요'} sub={todo.length ? '일하는 시간에 들어도 돼요' : '다음은 6월에 있어요'} />
        <Off demo={demo} text="내려받은 교육은 들을 수 있어요. 들은 것은 이어지면 올라가요." />
        <ul className="of-beds">{todo.slice(0, thumb ? 1 : undefined).map((c) => <li key={c.id}><div className="dk-top"><h4>{c.name}</h4><Mark state={c.left < 0 ? 'bad' : c.left < 7 ? 'warn' : undefined} icon={c.left < 0 ? 'error' : 'schedule'}>{c.left < 0 ? `${-c.left}일 지났어요` : `${c.left}일 남았어요`}</Mark></div>
          {c.left < 0 && <p>들을 때까지 {c.stop}. 들으면 바로 풀려요</p>}
          {c.got > 0 && <Bar parts={[c.got]} all={c.all} />}<p className="wc-muted">{c.got ? `${c.all}분 가운데 ${c.got}분 들었어요` : `${c.all}분 걸려요`}</p>
          {!thumb && <button className="wc-btn is-outline" aria-label={`${c.name}, ${c.got ? '이어 듣기' : '듣기'}`} onClick={() => { setDone([...done, c.id]); setSay(`${josa(c.name, '을/를')} 다 들었어요. (예시)`); see(title); }}><Icon name="play_arrow" size={18} />{c.got ? '이어 듣기' : '듣기'}</button>}</li>)}</ul>
        {!thumb && <>{end.length > 0 && <div><h4>다 들었어요</h4><ul className="ai-list">{end.map((c) => <li key={c.id}><span className="ai-grow"><b>{c.name}</b></span><button className="wc-btn is-text" aria-label={`${c.name}, 증명 받기`} onClick={() => setSay(`${c.name} 증명을 내려받았어요. (예시)`)}>증명 받기</button></li>)}</ul></div>}
          <p className="wc-muted">안 들은 사람의 이름은 팀에 보이지 않아요. 못 듣는 까닭이 있으면 인사팀에 알려 주세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 일터의 어려움 알리기 ── */

const HEARS = [{ k: 'hr', title: '인사팀 이강 님', note: '회사 안에서 살펴요' }, { k: 'out', title: '회사 밖 상담사', note: '회사에는 내가 좋다고 할 때만 전해요' }, { k: 'boss', title: '정강 팀장', note: '이 일과 이어져 있으면 고르지 마세요' }];

/** 누가 보는지 보내기 전에 쓴다. 판정하지 않고, 증거를 꼭 붙이라고 하지 않는다. 바로 닫을 수 있다. */
export function WorkplaceConcern({ thumb = false }: P = {}) {
  const [who, setWho] = useState('');
  const [name, setName] = useState('hide');
  const [text, setText] = useState('');
  const [bad, setBad] = useState('');
  const [shut, setShut] = useState(false);
  const demo = useDemoState((s) => { const full = s === 'failed'; setWho(full ? 'hr' : ''); setName('hide'); setText(full ? '회의 때마다 큰 소리로 꾸짖어요' : s === 'draft' ? '회의 때마다' : ''); setBad(''); setShut(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null), again = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const look = demo.is('look'), ear = HEARS.find((h) => h.k === who);
  const go = () => { const m = !who ? 'who' : !text.trim() ? 'text' : ''; setBad(m); if (m === 'who') first(area); else if (m) box.current?.focus(); else send.go(); };
  if (shut) return <States demo={demo} thumb={thumb} more={{ draft: '쓰던 글', look: '살피는 중' }} show={{ failed: null, offline: null }}><div className="wc ai"><h3>오늘 할 일</h3><p className="wc-muted">화면을 닫았어요. 쓰던 글은 이 기기에만 있어요.</p><button ref={again} className="wc-btn is-outline tw-start" onClick={() => { setShut(false); see(title); }}>다시 열기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ draft: '쓰던 글', look: '살피는 중' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        {!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setShut(true); see(again); }}><Icon name="close" size={18} />바로 닫기</button>}
        <Head at={title} title={look ? '이강 님이 살피고 있어요' : send.done ? '알려 주셔서 고마워요' : '무슨 일이 있었나요?'} sub={look ? '1월 5일 화요일까지 어떻게 되는지 알려 드려요' : send.done ? `${ear?.title}에게만 갔어요. 이틀 안에 답이 와요` : '맞는지 틀린지 여기서 정하지 않아요'} />
        <Off demo={demo} text="쓴 글은 이 기기에만 남아요. 급하면 아래 번호로 전화해 주세요." />
        {look && <Kv rows={[['12월 21일', '받았어요'], ['12월 23일', '이야기를 들었어요. 자리를 떨어뜨렸어요'], ['다음', '함께 있던 사람에게 물어봐요']]} />}
        {!look && !send.done && <>{demo.is('draft') && <Line icon="info">쓰던 글을 이어서 써요. 이 기기에만 있어요</Line>}
          <Choose legend="누구에게 알릴까요?" area={area} on={who} onPick={(k) => { setWho(k); setBad(''); }} err={bad === 'who' && '한 명을 골라 주세요'} ways={HEARS.slice(0, thumb ? 2 : undefined)} />
          {!thumb && <><Choose legend="이름을 밝힐까요?" on={name} onPick={setName} ways={[{ k: 'hide', title: '밝히지 않기', note: '답은 이 앱의 번호로 받아요. 자세히 살피기 어려울 수 있어요' }, { k: 'show', title: '밝히기', note: '고른 사람만 이름을 봐요' }]} />
            <Field label="있었던 일" rows={3} at={box} value={text} onChange={(v) => { setText(v); setBad(''); }} err={bad === 'text' && '한 줄만 써도 돼요'} hint="언제 어디서였는지 기억나는 만큼만 써요. 증거가 없어도 돼요" />
            <Line icon="visibility">{ear ? `${ear.title}만 봐요. 팀 사람과 적힌 사람에게는 보이지 않아요` : '고른 사람만 봐요. 팀 사람에게는 보이지 않아요'}</Line>
            {send.failed && <Notice title="보내지 못했어요" text="쓴 글은 이 기기에 그대로 있어요." />}<Go send={send} demo={demo} label="알리기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        {!thumb && <div><h4>회사 밖에서도 물어볼 수 있어요</h4><ul className="ai-list"><li><span className="ai-grow"><b>고용노동부 상담 1350</b><small>알렸다고 나쁜 대우를 받으면 여기에도 알려 주세요</small></span></li></ul></div>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 그만둘 때 정리 ── */

const MINE = [['a', '노트북과 출입증 돌려주기', '1월 15일 금요일, 이강 님에게'], ['b', '맡은 일 넘기기', '노을 님이 받아요'], ['c', '내 사진과 파일 옮기기', '회사 것은 두고 내 것만']];

/** 내 일과 회사 일을 가른다. 받을 돈과 날을 쓴다. 물건이 없어도 바로 돈을 빼지 않는다. */
export function LeavingSteps({ thumb = false, rest = 4 }: P & { /** 남은 연차 */ rest?: number } = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [use, setUse] = useState('pay');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOn(s === 'done' || s === 'gone' ? ['a', 'b', 'c'] : []); setUse('pay'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const gone = demo.is('gone'), left = MINE.length - on.length;
  return (
    <States demo={demo} thumb={thumb} more={{ lost: '물건 없음', done: '다 함', gone: '떠난 뒤' }} show={{ loading: <Loading what="할 일" title="마지막 날까지" />, offline: null, error: <LoadError what="할 일을" heading="마지막 날까지" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={gone ? '1월 15일에 떠났어요' : '마지막 날은 1월 15일 금요일'} title={gone ? '받을 서류가 여기 있어요' : left ? `할 일이 ${left}개 남았어요` : '내가 할 일을 다 했어요'} sub={gone ? '3년 동안 이 주소로 들어올 수 있어요' : '그만두는 까닭은 쓰지 않아도 돼요'} />
        <Off demo={demo} text="볼 수는 있어요. 누른 것은 이어지면 올라가요." />
        {demo.is('lost') && <Notice title="출입증을 못 찾았나요?" text="바로 돈을 빼지 않아요. 이강 님에게 말하면 먼저 출입증을 멈춰요." />}
        {!gone && <div><h4>내가 할 일</h4><div className="ai-list">{MINE.slice(0, thumb ? 2 : undefined).map(([k, a, b]) => <Check key={k} on={on.includes(k)} onFlip={() => setOn(flip(on, k))} title={a} note={b} />)}</div></div>}
        <div><h4>회사가 할 일</h4><Kv rows={[['마지막 급여', gone ? '1월 25일에 보냈어요' : '1월 25일 월요일'], ['퇴직금', gone ? '1월 25일에 보냈어요' : '1월 25일 월요일, 퇴직 계좌로'], ['연차', !gone && use === 'use' ? `${rest}일을 1월 12일부터 써요` : `${rest}일을 돈으로 받아요`]]} /></div>
        {!thumb && <>{!gone && <><Choose legend={`남은 연차 ${rest}일을 어떻게 할까요?`} on={use} onPick={setUse} ways={[{ k: 'pay', title: '돈으로 받기', note: '마지막 급여와 함께 와요' }, { k: 'use', title: '쉬고 떠나기', note: '1월 12일부터 쉬어요. 1월 11일이 마지막으로 나오는 날이에요' }]} /><Line icon="lock">메일과 파일은 1월 15일 오후 6시에 닫혀요. 급여 화면은 떠난 뒤에도 열려요</Line></>}
          <div><h4>받을 서류</h4><ul className="ai-list">{['일한 기간 증명', '올해 세금 서류'].map((x) => <li key={x}><span className="ai-grow"><b>{x}</b><small>{gone ? '지금 받을 수 있어요' : '1월 25일부터'}</small></span>{gone && <button className="wc-btn is-outline" aria-label={`${x} 내려받기`} onClick={() => setSay(`${josa(x, '을/를')} 내려받았어요. (예시)`)}>내려받기</button>}</li>)}</ul></div></>}
        <Say thumb={thumb}>{say || (on.length && !gone ? (left ? `${left}개 남았어요.` : '다 했어요.') : '')}</Say>
      </div>
    </States>
  );
}

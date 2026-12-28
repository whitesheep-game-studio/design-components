import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Sel, pct } from './club';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, num, see } from './desk';
import type { P } from './desk';
import { clock } from './office';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.29.0 가게 운영 8종.
 * 가게와 돈은 지어낸 예시다. 서서 한 손으로 쓰니 크게 보이고, 틀리면 바로 되돌리고, 모자란 돈을 사람 탓으로 쓰지 않는다. 업종과 나이 규칙은 앱이 넘긴다고 본다.
 */

/* ── 계산대 ── */

const GOODS: { t: string; won: number; age?: boolean }[] = [{ t: '아메리카노', won: 4000 }, { t: '라테', won: 4500 }, { t: '소금빵', won: 3500 }, { t: '딸기 케이크', won: 7500 }, { t: '병맥주', won: 6000, age: true }];

/** 받을 돈을 가장 크게 둔다. 현금이면 거스름돈을 보인다. 카드가 안 되면 돈이 나갔는지 먼저 확인한다. */
export function CheckoutRegister({ thumb = false, slip = 100000 }: P & { /** 현금영수증을 꼭 내줘야 하는 돈 */ slip?: number } = {}) {
  const [cart, setCart] = useState<Record<string, number>>(thumb ? { 아메리카노: 2, 소금빵: 1 } : {});
  const [step, setStep] = useState<'pick' | 'cash' | 'card' | 'done'>('pick');
  const [got, setGot] = useState('');
  const [bad, setBad] = useState(false);
  const [age, setAge] = useState(false);
  const [off, setOff] = useState<[string, number] | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setCart(['card', 'cash', 'failed'].includes(s) ? { 아메리카노: 2, 소금빵: 1 } : {}); setStep(s === 'cash' ? 'cash' : s === 'card' ? 'card' : 'pick'); setGot(''); setBad(false); setAge(false); setOff(null); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null);
  const list = GOODS.filter((g) => cart[g.t]), sum = list.reduce((s, g) => s + g.won * cart[g.t], 0), back = num(got) - sum;
  const put = (t: string, n: number) => { const c = { ...cart }; if (n > 0) c[t] = n; else delete c[t]; setCart(c); setOff(null); const s = GOODS.reduce((a, g) => a + g.won * (c[g.t] ?? 0), 0); setSay(`${t} ${n}개, 모두 ${won(s)}`); };
  const add = (g: (typeof GOODS)[number]) => { if (g.age && !cart[g.t]) setAge(true); else put(g.t, (cart[g.t] ?? 0) + 1); };
  const pay = () => { if (num(got) < sum) { setBad(true); box.current?.focus(); return; } setStep('done'); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ cash: '현금', card: '카드가 안 됨' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'done' ? '계산이 끝났어요' : undefined} title={step === 'done' ? (got ? `거스름돈 ${won(back)}` : '받았어요') : step === 'card' ? '카드 답을 못 받았어요' : step === 'cash' ? '얼마를 받았나요?' : list.length ? '담은 것' : '물건을 눌러 담아요'} big={step === 'done'} sub={step === 'card' ? '돈이 나갔는지 아직 몰라요. 다시 긁기 전에 확인해 주세요' : step === 'done' ? `${won(sum)}을 받았어요` : undefined} />
        <Off demo={demo} text="현금은 받을 수 있어요. 카드는 이어지면 돼요." />
        {step === 'pick' && !thumb && <ul className="cb-keys" aria-label="물건">{GOODS.map((g) => <li key={g.t}><button onClick={() => add(g)}><b>{g.t}</b><small>{won(g.won)}</small></button></li>)}</ul>}
        {step !== 'done' && list.length > 0 && <ul className="ai-list">{list.map((g) => <li key={g.t}><span className="ai-grow"><b>{g.t}</b><small>{won(g.won * cart[g.t])}</small></span>{step === 'pick' && !thumb ? <span className="cb-qty"><button className="wc-icon-btn" aria-label={`${g.t} 하나 빼기`} onClick={() => { const n = cart[g.t]; if (n === 1) { put(g.t, 0); setOff([g.t, 1]); see(undo); } else put(g.t, n - 1); }}><Icon name="remove" size={20} /></button><b>{cart[g.t]}</b><button className="wc-icon-btn" aria-label={`${g.t} 하나 더`} onClick={() => put(g.t, cart[g.t] + 1)}><Icon name="add" size={20} /></button></span> : <b>{cart[g.t]}개</b>}</li>)}</ul>}
        {off && step === 'pick' && <Undo at={undo} text={`${josa(off[0], '을/를')} 뺐어요`} onBack={() => { put(off[0], off[1]); see(title); }} />}
        {step !== 'done' && <p className="cb-due"><span>받을 돈</span><b>{won(sum)}</b></p>}
        {!thumb && step === 'pick' && <><div className="wc-row"><button className="wc-btn is-filled of-big" disabled={!sum || demo.is('offline')} onClick={() => { setGot(''); setStep('done'); see(title); }}>카드로 받기</button><button className="wc-btn is-outline of-big" disabled={!sum} onClick={() => { setStep('cash'); see(box); }}>현금으로 받기</button></div></>}
        {!thumb && step === 'cash' && <><Field label="받은 돈" unit="원" at={box} value={got && comma(num(got))} onChange={(v) => { setGot(digits(v)); setBad(false); }} err={bad && (got ? `${won(-back)}이 모자라요` : '받은 돈을 넣어 주세요')} hint={got && back >= 0 ? `거스름돈 ${won(back)}` : undefined} /><Chips legend="빨리 넣기" all={['딱 맞게', '20,000원', '50,000원']} on={[]} onPick={(v) => { setGot(v === '딱 맞게' ? String(sum) : digits(v)); setBad(false); }} /><Line icon="receipt">현금영수증이 필요한지 물어봐 주세요{sum >= slip ? '. 이 돈부터는 말하지 않아도 내줘야 하는 가게가 있어요' : ''}</Line><div className="wc-row"><button className="wc-btn is-filled" onClick={pay}>받았어요</button><button className="wc-btn is-text" onClick={() => { setStep('pick'); setGot(''); see(title); }}>담은 것으로</button></div></>}
        {!thumb && step === 'card' && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setStep('pick'); setSay('돈이 나가지 않았어요. 다시 받아도 돼요.'); see(title); }}>나갔는지 확인하기</button><button className="wc-btn is-outline" onClick={() => { setStep('cash'); see(box); }}>현금으로 받기</button></div>}
        {!thumb && step === 'done' && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setCart({}); setGot(''); setStep('pick'); setSay(''); see(title); }}>다음 손님</button><button className="wc-btn is-outline" onClick={() => setSay('영수증을 뽑았어요. (예시)')}>영수증 뽑기</button></div>}
        {age && <Ask title="나이를 확인했나요?" no="담지 않기" yes="확인했어요" onNo={() => { setAge(false); see(title); }} onYes={() => { setAge(false); put('병맥주', 1); see(title); }}><p>나이를 봐야 팔 수 있는 물건이에요. 신분증 번호는 적지 않아요.</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 나눠 내기 ── */

const ATE = [{ t: '파스타', won: 16000 }, { t: '리소토', won: 18000 }, { t: '샐러드', won: 13000 }];

/** 똑같이, 먹은 것대로, 정해서. 떨어지지 않는 돈은 누가 더 내는지 쓴다. 낸 뒤에는 나누는 길을 바꾸지 못한다. */
export function SplitPayment({ thumb = false }: P = {}) {
  const [way, setWay] = useState('even');
  const [own, setOwn] = useState(['', '', '']);
  const [paid, setPaid] = useState<number[]>([]);
  const [bad, setBad] = useState(false);
  const [fail, setFail] = useState(-1);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setWay('even'); setOwn(['', '', '']); setPaid(s === 'part' || s === 'card' ? [0] : []); setFail(s === 'card' ? 1 : -1); setBad(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const sum = ATE.reduce((s, a) => s + a.won, 0), n = 3, base = Math.floor(sum / n / 10) * 10, each = way === 'even' ? [sum - base * (n - 1), base, base] : way === 'item' ? ATE.map((a) => a.won) : own.map(num), left = sum - paid.reduce((s, i) => s + each[i], 0), gap = sum - each.reduce((a, b) => a + b, 0), locked = paid.length > 0;
  const pay = (i: number) => { if (gap || !each[i]) { setBad(true); box.current?.focus(); return; } setPaid([...paid, i]); setFail(-1); const l = left - each[i]; setSay(l ? `${won(each[i])}을 받았어요. ${won(l)} 남았어요.` : ''); if (!l) see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ part: '한 명이 냄', card: '한 명 카드가 안 됨' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`3번 식탁, 모두 ${won(sum)}`} title={left ? `${won(left)} 남았어요` : '모두 받았어요'} big sub={left ? `${n}명 가운데 ${paid.length}명이 냈어요` : '식탁을 치워도 돼요'} />
        <Off demo={demo} text="현금은 받을 수 있어요. 카드는 이어지면 돼요." />
        {!thumb && left > 0 && (locked ? <Line icon="lock">한 명이 내서 나누는 길은 바꿀 수 없어요</Line> : <Choose legend="어떻게 나눌까요?" on={way} onPick={(k) => { setWay(k); setBad(false); }} ways={[{ k: 'even', title: '똑같이', note: sum % n ? `나누어 떨어지지 않아 첫 번째 분이 ${sum - base * n}원 더 내요` : undefined }, { k: 'item', title: '먹은 것대로' }, { k: 'own', title: '돈을 정해서' }]} />)}
        <ul className="ai-list">{each.map((e, i) => <li key={i} className="lv-wrap"><span className="ai-grow"><b>{i + 1}번째 분{way === 'own' ? '' : `, ${won(e)}`}</b>{way === 'item' && <small>{ATE[i].t}</small>}{fail === i && <small className="cr-warn">카드가 안 됐어요. 돈은 나가지 않았어요. 다른 분이 낸 것은 그대로예요</small>}</span>{way === 'own' && !locked && !thumb && <Field label={`${i + 1}번째 분이 낼 돈`} unit="원" at={i === 0 ? box : undefined} value={own[i] && comma(num(own[i]))} onChange={(v) => { setOwn(own.map((o, j) => (j === i ? digits(v) : o))); setBad(false); }} />}
          {paid.includes(i) ? <Mark state="ok" icon="check">냈어요</Mark> : !thumb && <button className="wc-btn is-outline" aria-label={`${i + 1}번째 분, ${won(e)} 받기`} onClick={() => pay(i)}>{fail === i ? '다시 받기' : '받기'}</button>}</li>)}</ul>
        {way === 'own' && !locked && !thumb && <p className={bad ? 'cr-warn' : 'wc-muted'} role={bad ? 'alert' : undefined}>{gap > 0 ? `아직 ${won(gap)}이 모자라요` : gap < 0 ? `${won(-gap)}이 더 많아요` : '딱 맞아요'}</p>}
        {!thumb && locked && <button className="wc-btn is-text tw-start" onClick={() => { const i = paid[paid.length - 1]; setPaid(paid.slice(0, -1)); setSay(`${i + 1}번째 분이 낸 것을 되돌렸어요.`); see(title); }}>마지막 받은 것 되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 돈통 세기 ── */

const NOTES = [50000, 10000, 5000, 1000, 500, 100];

/** 먼저 세고 나서 있어야 할 돈을 보인다. 다르면 다시 세거나 까닭을 쓴다. 사람 탓으로 쓰지 않는다. */
export function CashCount({ thumb = false, start = 100000, took = 238000, gave = 12000 }: P & { /** 아침에 넣어 둔 돈 */ start?: number; took?: number; /** 돌려준 돈 */ gave?: number } = {}) {
  const fill = (short: boolean) => ({ 50000: '3', 10000: short ? '14' : '15', 5000: '4', 1000: '5', 500: '1', 100: '5' }) as Record<number, string>;
  const [n, setN] = useState<Record<number, string>>(thumb ? fill(false) : {});
  const [seen, setSeen] = useState(false);
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setN(s === 'same' || s === 'failed' ? fill(false) : s === 'short' ? fill(true) : {}); setSeen(['same', 'short', 'failed'].includes(s)); setWhy(''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), cash = useRef<HTMLDivElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const sum = NOTES.reduce((s, k) => s + k * num(n[k] ?? ''), 0), must = start + took - gave, gap = sum - must, hole = NOTES.find((k) => !n[k]), Tag = seen ? 'b' : 'span';
  const count = () => { if (hole) { setBad('n'); cash.current?.querySelector<HTMLElement>(`[data-k="${hole}"]`)?.focus(); return; } setBad(''); setSeen(true); see(title); };
  const go = () => { if (gap && !why.trim()) { setBad('why'); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ same: '맞음', short: '모자람' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일, 문 닫기" title={send.done ? '오늘을 마쳤어요' : !seen ? `지금까지 ${won(sum)}` : gap ? `${won(Math.abs(gap))}이 ${gap < 0 ? '모자라요' : '남아요'}` : '딱 맞아요'} big={!send.done} sub={send.done ? `내일 쓸 ${won(start)}을 남기고 ${won(sum - start)}을 은행에 넣어요` : seen ? `센 돈 ${won(sum)}, 있어야 할 돈 ${won(must)}` : '다 세고 나면 있어야 할 돈을 보여 드려요'} />
        <Off demo={demo} text="센 것은 기기에 남아요. 이어지면 마칠 수 있어요." />
        {!seen && <div className="cb-cash" ref={cash}>{NOTES.slice(0, thumb ? 4 : undefined).map((k) => <div key={k}><label htmlFor={`cc${k}${thumb ? 't' : ''}`}>{won(k)}</label><span className="dk-unit"><input id={`cc${k}${thumb ? 't' : ''}`} data-k={k} className="wc-input ci-short" inputMode="numeric" value={n[k] ?? ''} aria-invalid={bad === 'n' && !n[k] ? true : undefined} aria-describedby={bad === 'n' && k === hole ? 'cc-err' : undefined} onChange={(e) => setN({ ...n, [k]: digits(e.target.value) })} />{k > 500 ? '장' : '개'}</span><output htmlFor={`cc${k}${thumb ? 't' : ''}`}>{won(k * num(n[k] ?? ''))}</output></div>)}</div>}
        {bad === 'n' && <small id="cc-err" className="cr-warn" role="alert">없으면 0을 넣어 주세요</small>}
        {seen && !send.done && <><Kv rows={[['아침에 넣어 둔 돈', won(start)], ['받은 현금', `+ ${won(took)}`], ['돌려준 현금', `- ${won(gave)}`], ['있어야 할 돈', <Tag key="m">{won(must)}</Tag>]]} />
          {gap !== 0 && !thumb && <><Line icon="info">거스름돈을 잘못 주거나 적지 않은 돈이 있을 수 있어요. 누구 탓인지는 묻지 않아요</Line><button className="wc-btn is-outline tw-start" onClick={() => { setSeen(false); setTimeout(() => cash.current?.querySelector('input')?.focus()); }}>다시 세기</button><Field label="짐작되는 까닭" at={box} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '몰라도 “모름”이라고 써 주세요'} /></>}</>}
        {!thumb && !send.done && (seen ? <>{send.failed && <Notice title="마치지 못했어요" text="센 것은 그대로 있어요." />}<Go send={send} demo={demo} label="오늘 마치기" busy="마치는 중" again="다시 마치기" onGo={go} /></> : <button className="wc-btn is-filled tw-start" onClick={count}>다 셌어요</button>)}
        <Say thumb={thumb}>{send.busy ? '마치는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 가게에서 돌려주기 ── */

const SOLD = [{ t: '겨울 이불', won: 60000 }, { t: '베개', won: 24000 }, { t: '이불 덮개', won: 36000, back: '12월 22일에 돌려줌' }];

/** 산 길 그대로 돌려준다. 이미 돌려준 것은 고를 수 없다. 쿠폰을 썼으면 낸 돈만 돌려주고 셈을 보인다. */
export function CounterRefund({ thumb = false, off = 10 }: P & { /** 쿠폰으로 깎은 퍼센트 */ off?: number } = {}) {
  const [code, setCode] = useState('');
  const [found, setFound] = useState(thumb);
  const [on, setOn] = useState<string[]>(thumb ? ['베개'] : []);
  const [why, setWhy] = useState('');
  const [good, setGood] = useState('yes');
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const demo = useDemoState((s) => { const f = ['failed', 'late'].includes(s); setCode(f ? '20418' : ''); setFound(f); setOn(f ? ['베개'] : []); setWhy(f ? 'size' : ''); setGood('yes'); setBad(''); setSure(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), pick = useRef<HTMLUListElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const late = demo.is('late'), full = SOLD.filter((s) => on.includes(s.t)).reduce((a, s) => a + s.won, 0), pay = full - Math.round((full * off) / 100);
  const look = () => { if (num(code) !== 20418) { setBad(code ? 'miss' : 'code'); box.current?.focus(); return; } setBad(''); setFound(true); see(title); };
  const go = () => { const m = !on.length ? 'pick' : !why ? 'why' : ''; setBad(m); if (m === 'pick') pick.current?.querySelector<HTMLElement>('input:not(:disabled)')?.focus(); else if (m) first(area); else setSure(true); };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '날이 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={found ? `영수증 20418, ${late ? '11월 20일' : '12월 20일'}` : undefined} title={send.done ? `${won(pay)}을 돌려줬어요` : !found ? '영수증을 찾아 주세요' : on.length ? `${won(pay)}을 돌려줘요` : '무엇을 돌려받나요?'} big={found && on.length > 0} sub={send.done ? '카드에는 3~5일 뒤에 들어와요. 카드 회사마다 달라요' : found ? '산 카드로 그대로 돌려줘요 (끝자리 1234)' : '영수증 아래 다섯 자리 번호예요'} />
        <Off demo={demo} text="카드로는 돌려줄 수 없어요. 이어질 때까지 물건을 맡아 주세요." />
        {!found && !thumb && <><Field label="영수증 번호" short at={box} value={code} onChange={(v) => { setCode(v); setBad(''); }} err={bad === 'code' ? '번호를 넣어 주세요' : bad === 'miss' && '그 번호가 없어요. 산 카드로도 찾을 수 있어요'} hint="예시 번호는 20418이에요" /><button className="wc-btn is-filled tw-start" onClick={look}>찾기</button></>}
        {found && !send.done && <>{late && <Notice kind="info" title="돌려줄 수 있는 날이 8일 지났어요" text="보내면 가게 주인에게 허락을 물어요. 물건에 흠이 있던 것이면 날과 상관없을 수 있어요." />}
          <ul className="ai-list" ref={pick} aria-label="산 것">{SOLD.map((s) => <li key={s.t}><label className="tr-switch dk-check"><input type="checkbox" disabled={!!s.back} checked={on.includes(s.t)} onChange={() => { setOn(flip(on, s.t)); setBad(''); }} /><span className="ai-grow"><b>{s.t}</b><small>{won(s.won)}{s.back ? `, ${s.back}` : ''}</small></span></label></li>)}</ul>{bad === 'pick' && <small className="cr-warn" role="alert">돌려받을 물건을 골라 주세요</small>}
          {on.length > 0 && <Kv rows={[['물건 값', won(full)], [`쿠폰 ${off}%`, `- ${won(full - pay)}`], ['돌려줄 돈', <b key="p">{won(pay)}</b>]]} />}
          {!thumb && <><Choose legend="왜 돌려주나요?" area={area} on={why} onPick={(k) => { setWhy(k); setBad(''); }} err={bad === 'why' && '하나를 골라 주세요'} ways={[{ k: 'size', title: '크기나 색이 안 맞아요' }, { k: 'broken', title: '흠이 있어요' }, { k: 'mind', title: '마음이 바뀌었어요' }]} /><Choose legend="다시 팔 수 있나요?" on={good} onPick={setGood} ways={[{ k: 'yes', title: '새것 그대로예요', note: '재고로 돌아가요' }, { k: 'no', title: '못 팔아요', note: '재고에 넣지 않고 따로 둬요' }]} />
            {send.failed && <Notice title="돌려줬는지 아직 몰라요" text="다시 누르기 전에 카드 회사 답을 확인해 주세요. 두 번 나갈 수 있어요." />}<Go send={send} demo={demo} label={late ? '허락 물어보기' : '돌려주기'} busy="돌려주는 중" again="확인하고 다시 하기" onGo={go} /></>}</>}
        {send.done && !thumb && <Kv rows={[['물건', on.join(', ')], ['재고', good === 'yes' ? '돌아감' : '따로 둠'], ['영수증', '카드로 돌려준 기록을 뽑았어요']]} />}
        {sure && <Ask title={`${won(pay)}을 카드로 돌려줄까요?`} no="다시 볼게요" yes="돌려주기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); send.go(); }}><p>끝자리 1234 카드로 가요. {on.join(', ')} {on.length}개예요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '돌려주는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 식탁 살피기 ── */

type Seat = { no: number; seats: number; step: 'free' | 'eat' | 'bill' | 'clean' | 'held'; note: string };
const SEATS: Seat[] = [{ no: 1, seats: 2, step: 'eat', note: '앉은 지 35분' }, { no: 2, seats: 4, step: 'clean', note: '3분 전에 나감' }, { no: 3, seats: 4, step: 'bill', note: '계산해 달라고 함' }, { no: 4, seats: 2, step: 'free', note: '' }, { no: 5, seats: 6, step: 'held', note: '오후 7시부터 예약' }, { no: 6, seats: 4, step: 'free', note: '' }];
const STEP: Record<Seat['step'], [string, string, 'ok' | 'warn' | undefined]> = { bill: ['계산', '계산했어요', 'warn'], clean: ['치우기', '치웠어요', 'warn'], free: ['비었음', '앉히기', 'ok'], held: ['예약', '', undefined], eat: ['먹는 중', '', undefined] };

/** 할 일이 있는 식탁이 먼저다. 사람 수를 넣으면 맞는 식탁만 고른다. 오래 앉은 손님을 빨갛게 하지 않는다. */
export function TableStatus({ thumb = false }: P = {}) {
  const [list, setList] = useState(SEATS);
  const [party, setParty] = useState(0);
  const [was, setWas] = useState<Seat[] | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'full' ? SEATS.map((x) => (x.step === 'free' ? { ...x, step: 'eat' as const, note: '앉은 지 10분' } : x)) : SEATS); setParty(s === 'big' ? 7 : 0); setWas(null); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const order = Object.keys(STEP), fit = (s: Seat) => s.step === 'free' && s.seats >= party, free = list.filter((s) => s.step === 'free'), jobs = list.filter((s) => STEP[s.step][2] === 'warn').length, rows = [...list].sort((a, b) => order.indexOf(a.step) - order.indexOf(b.step) || a.seats - b.seats);
  const next = (s: Seat) => { setWas(list); const to = s.step === 'bill' ? { step: 'clean' as const, note: '방금 나감' } : s.step === 'clean' ? { step: 'free' as const, note: '' } : { step: 'eat' as const, note: '방금 앉음' }; setList(list.map((x) => (x.no === s.no ? { ...x, ...to } : x))); setSay(`${s.no}번 식탁: ${STEP[to.step][0]}`); if (s.step === 'free') setParty(0); see(undo); };
  return (
    <States demo={demo} thumb={thumb} more={{ full: '빈 식탁 없음', big: '손님이 많음' }} show={{ loading: <Loading what="식탁" title="식탁" />, offline: null, error: <LoadError what="식탁을" heading="식탁" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="지금 오후 6시 10분" title={party ? (list.some(fit) ? `${party}명이 앉을 식탁 ${list.filter(fit).length}개` : `${party}명이 앉을 빈 식탁이 없어요`) : free.length ? `비어 있는 식탁 ${free.length}개` : '빈 식탁이 없어요'} sub={party && !list.some(fit) ? (party > 6 ? '4번과 6번을 붙이면 6명까지예요. 두 식탁에 나눠 앉을지 물어봐 주세요' : '2번을 치우면 바로 앉을 수 있어요') : `할 일이 있는 식탁 ${jobs}개를 위에 뒀어요`} />
        <Off demo={demo} text="아까 본 모습이에요. 이어지면 다른 기기에도 보여요." />
        {!thumb && <div className="wc-row" role="group" aria-label="손님 수"><span className="ai-grow">손님이 몇 명인가요?</span><span className="cb-qty"><button className="wc-icon-btn" aria-label="한 명 적게" aria-disabled={!party || undefined} onClick={() => party && setParty(party - 1)}><Icon name="remove" size={20} /></button><b aria-live="polite">{party ? `${party}명` : '모두'}</b><button className="wc-icon-btn" aria-label="한 명 많게" onClick={() => setParty(Math.min(12, party + 1))}><Icon name="add" size={20} /></button></span></div>}
        {was && !thumb && <Undo at={undo} text={say} onBack={() => { setList(was); setWas(null); setSay('되돌렸어요.'); see(title); }} />}
        <ul className="ai-list">{rows.filter((s) => !party || fit(s)).slice(0, thumb ? 4 : undefined).map((s) => <li key={s.no}><span className="ai-grow"><b>{s.no}번, {s.seats}명 자리</b>{s.note && <small>{s.note}</small>}</span><Mark state={STEP[s.step][2]} icon={s.step === 'free' ? 'check' : s.step === 'held' ? 'event' : s.step === 'eat' ? 'restaurant' : s.step === 'bill' ? 'receipt' : 'wash'}>{STEP[s.step][0]}</Mark>{!thumb && STEP[s.step][1] && <button className="wc-btn is-outline" aria-label={`${s.no}번 식탁, ${STEP[s.step][1]}`} onClick={() => next(s)}>{STEP[s.step][1]}</button>}</li>)}</ul>
        <Say thumb={thumb}>{was ? '' : say}</Say>
      </div>
    </States>
  );
}

/* ── 기다리는 손님 ── */

type Team = { id: string; who: string; n: number; min: number; called?: boolean };
const TEAMS: Team[] = [{ id: 'a', who: '나무', n: 4, min: 25 }, { id: 'b', who: '바다', n: 2, min: 18 }, { id: 'c', who: '구름', n: 3, min: 6 }];

/** 기다릴 때를 폭으로 쓴다. 뒤 팀을 먼저 부르면 까닭을 쓴다. 안 와도 바로 빼지 않는다. 전화번호는 그날 지운다. */
export function WalkInList({ thumb = false, wait = 5 }: P & { /** 부른 뒤 기다리는 분 */ wait?: number } = {}) {
  const [list, setList] = useState(TEAMS);
  const [was, setWas] = useState<{ l: Team[]; t: string } | null>(null);
  const [who, setWho] = useState('');
  const [n, setN] = useState('2');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'called' ? TEAMS.map((t) => (t.id === 'a' ? { ...t, called: true } : t)) : TEAMS); setWas(null); setWho(''); setN('2'); setBad(''); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null);
  const small = demo.is('small'), low = 10 * list.length, out = (t: Team, text: string) => { setWas({ l: list, t: text }); setList(list.filter((x) => x.id !== t.id)); setSay(''); see(undo); };
  const add = () => { const m = !who.trim() ? 'who' : !num(n) || num(n) > 12 ? 'n' : ''; setBad(m); if (m) { (m === 'who' ? a : b).current?.focus(); return; } setList([...list, { id: `n${list.length}${who}`, who: who.trim(), n: num(n), min: 0 }]); setSay(`${who.trim()} 팀을 넣었어요. ${low}~${low + 10}분쯤 기다린다고 말해 주세요.`); setWho(''); setWas(null); see(a); };
  return (
    <States demo={demo} thumb={thumb} more={{ called: '부름', small: '작은 식탁이 남' }} show={{ loading: <Loading what="기다리는 손님" title="기다리는 손님" />, empty: <Message heading="기다리는 손님" icon="chair" title="기다리는 손님이 없어요" text="오는 대로 바로 앉을 수 있어요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={`${list.length}팀이 기다려요`} big sub={list.length ? `지금 오면 ${low}~${low + 10}분쯤 기다려요` : '지금 오면 바로 앉아요'} />
        <Off demo={demo} text="이 기기에서 이어 쓸 수 있어요. 문자는 이어지면 가요." />
        {small && <Notice kind="info" title="2명 자리가 났어요" text="앞의 나무 팀은 4명이라 못 앉아요. 바다 팀을 먼저 부르고, 나무 팀에게 까닭을 말해 주세요." />}
        <ol className="ai-list">{list.map((t, i) => <li key={t.id} className="lv-wrap"><span className="ai-grow"><b>{i + 1}. {t.who} 팀, {t.n}명</b><small>{t.min ? `${t.min}분 기다림` : '방금 옴'}{t.called ? ` · 불렀어요. ${wait}분 기다려요` : ''}</small></span>{!thumb && (t.called ? <span className="wc-row"><button className="wc-btn is-filled" aria-label={`${t.who} 팀 앉혔어요`} onClick={() => out(t, `${t.who} 팀을 앉혔어요`)}>앉혔어요</button><button className="wc-btn is-text" aria-label={`${t.who} 팀 안 왔어요`} onClick={() => out(t, `${josa(`${t.who} 팀`, '을/를')} 뺐어요`)}>안 왔어요</button></span> : <button className={`wc-btn ${(small ? t.id === 'b' : i === 0) ? 'is-filled' : 'is-outline'}`} aria-label={`${t.who} 팀 부르기`} onClick={() => { setList(list.map((x) => (x.id === t.id ? { ...x, called: true } : x))); setSay(`${t.who} 팀을 불렀어요. ${wait}분 동안 자리를 비워 둬요.`); }}>부르기</button>)}</li>)}</ol>
        {was && !thumb && <Undo at={undo} text={was.t} onBack={() => { setList(was.l); setWas(null); see(title); }} />}
        {!thumb && <div className="ai-box fa-form"><h4>새로 온 손님</h4><Field label="부를 이름" at={a} value={who} onChange={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '부를 이름을 넣어 주세요. 별명도 돼요'} /><Field label="몇 명" unit="명" at={b} value={n} onChange={(v) => { setN(digits(v)); setBad(''); }} err={bad === 'n' && '1명부터 12명까지 넣어 주세요'} /><small className="wc-muted">전화번호는 문자를 바랄 때만 받고, 오늘 밤에 지워요.</small><button className="wc-btn is-outline" onClick={add}>줄에 넣기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 오늘 판 것 ── */

const HOURS = [{ h: 11, now: 120000, last: 90000 }, { h: 12, now: 310000, last: 340000 }, { h: 13, now: 260000, last: 280000 }, { h: 14, now: 90000, last: 110000 }];

/** 지난주 같은 요일의 같은 때까지와 견준다. 돌려준 돈을 뺐는지 쓴다. 줄었다고 겁주지 않는다. */
export function SalesToday({ thumb = false, back = 24000 }: P & { /** 돌려준 돈 */ back?: number } = {}) {
  const [table, setTable] = useState(false);
  const [note, setNote] = useState('');
  const [kept, setKept] = useState('');
  const demo = useDemoState((s) => { setTable(false); setNote(''); setKept(s === 'odd' ? '비가 많이 왔어요' : ''); });
  const title = useRef<HTMLHeadingElement>(null);
  const shut = demo.is('shut'), odd = demo.is('odd'), list = HOURS.map((x) => ({ ...x, now: odd ? Math.round(x.now * 0.6) : x.now })), sum = list.reduce((s, x) => s + x.now, 0) - back, was = HOURS.reduce((s, x) => s + x.last, 0), gap = pct(sum, was) - 100, max = Math.max(...list.map((x) => Math.max(x.now, x.last))), top = list.reduce((a, b) => (b.now > a.now ? b : a));
  return (
    <States demo={demo} thumb={thumb} more={{ shut: '문 닫음', odd: '많이 다름' }} show={{ loading: <Loading what="오늘 판 것" title="오늘" />, empty: <Message heading="오늘" icon="storefront" title="아직 판 것이 없어요" text="문을 열고 첫 손님이 오면 여기에 보여요." />, offline: null, error: <LoadError what="오늘 판 것을" heading="오늘" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={shut ? '12월 28일 월요일, 문 닫음' : `12월 28일 월요일, ${clock(900)}까지`} title={won(sum)} big sub={`지난주 월요일 ${shut ? '하루' : '같은 때까지'}보다 ${gap === 0 ? '같아요' : `${Math.abs(gap)}% ${gap > 0 ? '많아요' : '적어요'}`}. 돌려준 ${josa(won(back), '은/는')} 뺐어요`} />
        <Off demo={demo} text="마지막으로 받은 수예요." />
        {kept && <Line icon="edit_note">{kept}</Line>}
        {table ? <table className="of-table"><thead><tr><th scope="col">때</th><th scope="col">오늘</th><th scope="col">지난주</th></tr></thead><tbody>{list.map((x) => <tr key={x.h}><th scope="row">{clock(x.h * 60)}</th><td>{won(x.now)}</td><td>{won(x.last)}</td></tr>)}</tbody></table>
          : <ul className="cb-hours" aria-label="때마다 판 돈">{list.map((x) => <li key={x.h}><span className="wc-visually-hidden">{clock(x.h * 60)} {won(x.now)}</span><span aria-hidden="true">{Math.round(x.now / 10000)}만</span><i aria-hidden="true" style={{ height: `${(x.now / max) * 80}px` }} /><span aria-hidden="true">{x.h}시</span></li>)}</ul>}
        <Kv rows={[['가장 바빴던 때', `${clock(top.h * 60)}, ${won(top.now)}`], ['손님', odd ? '51명' : '86명'], ['많이 팔린 것', '아메리카노 62잔']]} />
        {!thumb && <><button className="wc-btn is-outline tw-start" aria-pressed={table} onClick={() => setTable(!table)}>{table ? '막대로 보기' : '표로 보기'}</button>{odd && <div className="ai-box fa-form"><Field label="오늘 다른 일이 있었나요?" value={note} onChange={setNote} hint="적어 두면 다음에 견줄 때 함께 보여요" /><button className="wc-btn is-outline" onClick={() => { if (note.trim()) setKept(note.trim()); setNote(''); see(title); }}>적어 두기</button></div>}</>}
      </div>
    </States>
  );
}

/* ── 다 팔린 것 내리기 ── */

const DISH = [{ id: 'a', t: '소금빵', order: 2 }, { id: 'b', t: '딸기 케이크', order: 0 }, { id: 'c', t: '라테', order: 0 }];
const SPOT = ['가게 화면', '배달 앱', '키오스크'];

/** 내리면 곳마다 바뀌었는지 쓴다. 한 곳이라도 안 바뀌면 다 된 것처럼 쓰지 않는다. 들어온 주문이 있으면 알린다. */
export function SoldOutSwitch({ thumb = false }: P = {}) {
  const [off, setOff] = useState<Record<string, string>>(thumb ? { a: 'today' } : {});
  const [stuck, setStuck] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOff(s === 'part' ? { b: 'today' } : {}); setStuck(s === 'part'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const n = Object.keys(off).length;
  const turn = (d: (typeof DISH)[number]) => { const o = { ...off }; if (o[d.id]) { delete o[d.id]; setSay(`${josa(d.t, '을/를')} 다시 팔아요. ${SPOT.length}곳 모두 바뀌었어요.`); } else { o[d.id] = 'today'; setSay(`${josa(d.t, '을/를')} ${SPOT.length}곳에서 내렸어요.${d.order ? ` 이미 들어온 주문이 ${d.order}개 있어요.` : ''}`); } setOff(o); };
  const state = (d: (typeof DISH)[number]): ReactNode => (!off[d.id] ? '팔아요' : <>다 팔렸어요 · {off[d.id] === 'today' ? '내일 아침에 저절로 다시 팔아요' : '다시 켤 때까지 안 팔아요'}</>);
  return (
    <States demo={demo} thumb={thumb} more={{ part: '한 곳이 안 바뀜' }} show={{ loading: <Loading what="메뉴" title="파는 것" />, offline: null, error: <LoadError what="메뉴를" heading="파는 것" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title={stuck ? '배달 앱은 아직 안 바뀌었어요' : n ? `${n}가지를 내렸어요` : '모두 팔고 있어요'} sub={stuck ? '배달 앱에서는 딸기 케이크를 아직 주문할 수 있어요' : `${josa(SPOT.join(', '), '이/가')} 함께 바뀌어요`} />
        <Off demo={demo} text="이 화면만 바뀌어요. 배달 앱과 키오스크는 이어진 뒤에 바뀌어요." />
        {stuck && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStuck(false); setSay('배달 앱에서도 내렸어요. 3곳 모두 바뀌었어요.'); see(title); }}>배달 앱에 다시 알리기</button>}
        <ul className="ai-list">{DISH.map((d) => <li key={d.id} className="lv-wrap"><div className="ai-grow"><Check sw on={!off[d.id]} onFlip={() => turn(d)} title={d.t} note={state(d)} />{off[d.id] && d.order > 0 && <Line icon="receipt_long" warn>이미 들어온 주문이 {d.order}개 있어요. 만들 수 있는지 봐 주세요</Line>}{off[d.id] && !thumb && <Sel hide label={`${d.t}, 언제까지`} value={off[d.id]} all={[['today', '오늘만'], ['until', '다시 켤 때까지']]} onChange={(v) => setOff({ ...off, [d.id]: v })} />}</div></li>)}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

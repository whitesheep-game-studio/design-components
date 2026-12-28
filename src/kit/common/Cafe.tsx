import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, num, see } from './desk';
import type { P } from './desk';
import { useSend } from './send';
import { States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './bank.css';
import './florist.css';
import './bakery.css';
import './cafe.css';

/*
 * WSDS 1.44.0 카페 운영 8종.
 * 사람과 카페, 값은 지어낸 예시다. 양, 때, 며칠인지, 횟수, 온도는 가게가 정하고 앱이 넘긴다.
 * 맛과 버릴지는 사람이 정한다. 지금은 2026년 12월 28일 월요일 오후 2시 40분이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;
const NOW = new Date(2026, 11, 28, 14, 40).getTime(), HOUR = 3600000, DAY = 24 * HOUR;
/** 때를 "내일 오전 8시 40분"처럼 쓴다. */
const clock = (t: number) => {
  const d = new Date(t), start = (x: number) => new Date(x).setHours(0, 0, 0, 0), far = Math.round((start(t) - start(NOW)) / DAY), h = d.getHours(), m = d.getMinutes();
  return `${({ [-1]: '어제', 0: '오늘', 1: '내일' } as Record<number, string>)[far] ?? `${d.getMonth() + 1}월 ${d.getDate()}일`} ${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m ? ` ${m}분` : ''}`;
};

/* ── 에스프레소 맞추기 ── */

export type Shot = { put: number; out: number; sec: number; /** 분쇄기 눈금. 작을수록 곱다 */ grind: number; taste?: string };
const TASTE = ['셔요', '딱 좋아요', '써요'];
const LAST: Shot = { put: 18, out: 36, sec: 34, grind: 10, taste: TASTE[2] };

/** 바꿀 것은 하나만 말한다. 때가 맞아도 맛있다고 하지 않고, 때가 달라도 맛이 좋으면 정할 수 있다. */
export function EspressoDial({ thumb = false, bean = '한가을 블렌드', age = 9, old = 28, range = [25, 30], last = LAST }: P & { bean?: string; /** 볶은 지 며칠 */ age?: number; /** 오래됐다고 알릴 날 */ old?: number; /** 가게가 정한 때(초) */ range?: [number, number]; last?: Shot } = {}) {
  const NEXT: Shot = { put: 18, out: 36, sec: 27, grind: 12 };
  const [was, setWas] = useState<Shot>(last);
  const [v, setV] = useState({ put: String(NEXT.put), out: String(NEXT.out), sec: String(NEXT.sec) });
  const [grind, setGrind] = useState(NEXT.grind);
  const [taste, setTaste] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null), secAt = useRef<Box>(null);
  const demo = useDemoState((s) => { setWas(last); setGrind(NEXT.grind); setV({ put: '18', out: '36', sec: s === 'sour' || s === 'old' ? '22' : s === 'fast' ? '12' : s === 'bitter' ? '33' : '27' }); setTaste(s === 'sour' || s === 'old' || s === 'fast' ? TASTE[0] : s === 'bitter' ? TASTE[2] : ['good', 'done', 'failed'].includes(s) ? TASTE[1] : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), days = demo.is('old') ? 33 : age, sec = num(v.sec), i = TASTE.indexOf(taste), far = sec > 0 && (sec < range[0] || sec > range[1]);
  const say = done ? '오늘은 이대로 뽑아요' : i === 0 ? '조금 더 곱게 갈아요' : i === 2 ? '조금 더 굵게 갈아요' : i === 1 ? '이대로 정할까요?' : '한 모금 맛보고 골라요';
  const sub = done ? '다음 사람도 이 맞춤을 봐요' : i === 0 ? `눈금 ${grind}에서 ${grind - 1}로. 담는 양은 그대로 둬요` : i === 2 ? `눈금 ${grind}에서 ${grind + 1}로. 담는 양은 그대로 둬요` : i === 1 ? (far ? `걸린 때는 ${range[0]}초에서 ${range[1]}초를 벗어났지만 맛이 좋으면 정해도 돼요` : '원두를 바꾸거나 날이 바뀌면 다시 맛봐요') : '걸린 때만으로는 맛을 알 수 없어요';
  const next = () => { if (!sec) { setBad('sec'); secAt.current?.focus(); return; } setWas({ put: num(v.put), out: num(v.out), sec, grind, taste }); setGrind(grind + (i === 0 ? -1 : 1)); setV({ ...v, sec: '' }); setTaste(''); see(title); };
  const go = () => { if (!sec) { setBad('sec'); secAt.current?.focus(); return; } if (!taste) { setBad('taste'); ask.current?.querySelector('button')?.focus(); return; } send.go(); };
  const x = (n: number) => 20 + Math.min(Math.max(n - 5, 0), 40) * 9.5;
  return (
    <States demo={demo} thumb={thumb} more={{ sour: '신맛', bitter: '쓴맛', good: '맛이 좋음', fast: '너무 빨리 나옴', old: '오래된 원두', done: '정함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${bean}, 볶은 지 ${days}일`} title={say} sub={sub} />
        <Off demo={demo} text="맞추는 것은 그대로 할 수 있어요. 정한 것은 이어지면 보내요." />
        {days >= old && !done && <Line icon="schedule" warn>볶은 지 {days}일 된 원두예요. 분쇄를 바꿔도 신맛이 남으면 새 원두로 바꿔 보세요</Line>}
        <svg className="cf-pic" viewBox="0 0 420 96" role="img" aria-label={`지난 잔 ${was.sec}초, 지금 잔 ${sec ? `${sec}초` : '아직'}, 가게가 정한 때 ${range[0]}초에서 ${range[1]}초`}>
          <path className="rail" d="M20 50H400" /><path className="band" d={`M${x(range[0])} 50H${x(range[1])}`} />
          <text className="dim" x={(x(range[0]) + x(range[1])) / 2} y="88" textAnchor="middle">{range[0]}~{range[1]}초</text>
          <circle className="old" cx={x(was.sec)} cy="50" r="9" />{Math.abs(was.sec - (sec || 99)) > 6 && <text className="dim" x={x(was.sec)} y="26" textAnchor="middle">지난 잔</text>}
          {sec > 0 && <><circle className="new" cx={x(sec)} cy="50" r="12" /><text x={x(sec)} y="26" textAnchor="middle">{sec}초</text></>}
        </svg>
        {!done && !thumb && <><div className="cf-three"><Field label="담은 양" unit="g" value={v.put} onChange={(t) => setV({ ...v, put: t })} /><Field label="나온 양" unit="g" value={v.out} onChange={(t) => setV({ ...v, out: t })} /><Field label="걸린 때" unit="초" at={secAt} value={v.sec} onChange={(t) => { setV({ ...v, sec: t }); setBad(''); }} err={bad === 'sec' && '몇 초 걸렸는지 써 주세요'} /></div>
          {far && i !== 1 && <Line icon="timer">{sec < range[0] ? '정한 때보다 빨리 나왔어요' : '정한 때보다 오래 걸렸어요'}</Line>}
          <Chips legend="맛이 어때요?" area={ask} all={TASTE} on={[taste]} onPick={(t) => { setTaste(t); setBad(''); }} err={bad === 'taste' && '맛을 보고 골라 주세요'} /></>}
        <Kv rows={done ? [['담은 양', `${v.put}g`], ['나온 양', `${v.out}g`], ['걸린 때', `${v.sec}초`], ['분쇄 눈금', String(grind)]] : [['지난 잔', `${was.sec}초, 눈금 ${was.grind}, ${was.taste}`], ['지금 눈금', String(grind)]]} />
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>적지 못했어요. 숫자는 그대로 있어요</Line>}{i === 0 || i === 2 ? <button className="wc-btn is-filled tw-start" onClick={next}>눈금을 바꾸고 다음 잔 뽑기</button> : <Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="오늘 맞춤으로 정하기" busy="적는 중" again="다시 적기" onGo={go} />}</>}
        <Hush thumb={thumb}>{taste && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 음료 만드는 차례 ── */

export type Step = { do: string; /** 한 잔 양 */ n: number; unit: string; /** 보통과 다르면 보통 */ was?: string };
export type Drink = { no: number; name: string; cup: string; cups: number; decaf?: string; steps: Step[] };
const PLAIN: Step[] = [{ do: '바닐라 시럽', n: 15, unit: 'ml' }, { do: '에스프레소', n: 40, unit: 'ml' }, { do: '얼음', n: 150, unit: 'g' }, { do: '우유', n: 200, unit: 'ml' }];
const CHANGED: Step[] = [{ do: '바닐라 시럽', n: 8, unit: 'ml', was: '15ml' }, PLAIN[1], PLAIN[2], { do: '귀리 음료', n: 200, unit: 'ml', was: '우유' }];
const ORDER: Drink = { no: 37, name: '아이스 바닐라 라테', cup: '큰 컵', cups: 1, steps: CHANGED };
const WHY = ['바뀐 것을 놓침', '쏟음', '맛이 이상함', '손님이 다시 부탁함'];

/** 보통과 다른 것을 맨 위와 그 단계에 두 번 쓴다. 다시 만드는 까닭만 묻고 만든 사람은 묻지 않는다. */
export function DrinkBuild({ thumb = false, order = ORDER }: P & { order?: Drink } = {}) {
  const [at, setAt] = useState(thumb ? 1 : 0);
  const [again, setAgain] = useState(false);
  const [why, setWhy] = useState('');
  const [note, setNote] = useState('');
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLOListElement>(null);
  const demo = useDemoState((s) => { setAt(s === 'steps' ? 2 : s === 'full' || s === 'done' || s === 'failed' ? 4 : 0); setAgain(s === 'remake'); setWhy(''); setNote(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const it: Drink = demo.is('plain') ? { ...order, steps: PLAIN } : demo.is('two') ? { ...order, cups: 2 } : demo.is('decaf') ? { ...order, decaf: '오른쪽 분쇄기' } : order;
  const steps = it.decaf ? it.steps.map((x) => (x.do === '에스프레소' ? { ...x, do: '디카페인 에스프레소', was: '일반 원두' } : x)) : it.steps, odd = steps.filter((x) => x.was), all = at >= steps.length;
  const move = (n: number) => { setAt(n); setNote(''); setTimeout(() => (list.current?.querySelector<HTMLElement>('li[data-on] button') ?? title.current)?.focus()); };
  const say = done ? '내주는 자리로 보냈어요' : again ? '왜 다시 만드나요?' : all ? '다 넣었어요' : `${it.name}, ${it.cup}${it.cups > 1 ? ` ${it.cups}잔` : ''}`;
  return (
    <States demo={demo} thumb={thumb} more={{ plain: '바뀐 것 없음', steps: '만드는 중', decaf: '디카페인', two: '두 잔', full: '다 넣음', done: '보냄', remake: '다시 만들기' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${it.no}번 주문`} title={say} sub={done ? `${it.name}, ${it.cup}` : again ? '까닭은 만드는 법을 고칠 때만 봐요. 누가 만들었는지는 적지 않아요' : all ? '바뀐 것이 맞는지 한 번 더 봐요' : it.cups > 1 ? '양은 한 잔에 넣는 만큼이에요. 아래에 모두 합친 양이 있어요' : undefined} />
        <Off demo={demo} text="받아 둔 주문은 만들 수 있어요. 새 주문은 이어지면 와요." />
        {again ? <><Chips legend="까닭" all={WHY} on={[why]} onPick={setWhy} /><div className="wc-row"><button className="wc-btn is-filled" disabled={!why} onClick={() => { setAgain(false); setAt(0); setNote(`다시 만들어요. ${why}`); see(title); }}>처음부터 만들기</button><button className="wc-btn is-outline" onClick={() => { setAgain(false); see(title); }}>그만두기</button></div></> : <>
          {note && <Line icon="replay">{note}</Line>}
          {odd.length > 0 && !done && <section aria-label="보통과 다른 것"><ul className="cf-change">{odd.map((x) => <li key={x.do}>{x.do} {/\d/.test(x.was ?? '') ? `${x.n}${x.unit}` : ''}<small>보통은 {x.was}{x.do.startsWith('디카페인') ? `. ${it.decaf}를 써요` : ''}</small></li>)}</ul></section>}
          {!done && <ol className="cf-steps" ref={list}>{steps.map((x, i) => <li key={x.do} data-on={i === at ? '' : undefined} data-done={i < at ? '' : undefined} aria-current={i === at ? 'step' : undefined}><i>{i < at ? <Icon name="check" size={20} title="넣음" /> : i + 1}</i><span>{x.do}{x.was && <small>보통은 {x.was}</small>}{it.cups > 1 && <small>{it.cups}잔 모두 {x.n * it.cups}{x.unit}</small>}</span><b>{x.n}{x.unit}</b>
            {i === at && !thumb && <span className="wc-row" style={{ gridColumn: '2 / -1' }}><button className="wc-btn is-filled" aria-label={`${x.do} 넣었어요`} onClick={() => move(i + 1)}>넣었어요</button>{i > 0 && <button className="wc-btn is-outline" onClick={() => move(i - 1)}>앞 단계로</button>}</span>}</li>)}</ol>}
          {it.decaf && !done && <Line icon="info">디카페인도 카페인이 조금 남아 있어요. 손님이 물으면 그렇게 말해 주세요</Line>}
          {!thumb && all && !done && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 번호를 불러 바로 건네도 돼요</Line>}<div className="wc-row"><Go send={send} demo={demo} label="내주는 자리로 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go()} /><button className="wc-btn is-outline" onClick={() => move(steps.length - 1)}>앞 단계로</button></div></>}
          {!thumb && (at > 0 || done) && <button className="wc-btn is-outline tw-start" onClick={() => { demo.back(); setAgain(true); see(title); }}>다시 만들기</button>}
        </>}
        <Hush thumb={thumb}>{odd.length && !again && !done ? `보통과 다른 것 ${odd.length}가지. ${odd.map((x) => x.do).join(', ')}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 알레르기 주문 만들기 ── */

const LIKE = '입맛이에요', SICK = '알레르기예요', DUNNO = '잘 모른대요';
const FOODS = ['우유', '콩', '견과류', '밀'];
const CARE = [{ k: 'hand', t: '비누로 손을 씻어요', n: '소독 휴지로 닦으면 우유 단백질이 남아요' }, { k: 'jug', t: '따로 둔 통과 스팀을 써요', n: '노란 띠가 있는 것이에요' }, { k: 'cup', t: '따로 둔 잔과 숟가락을 꺼내요', n: '뚜껑이 있는 상자 안에 있어요' }, { k: 'mark', t: '잔에 표시하고 따로 둬요', n: '다른 음료와 섞이지 않게요' }];

/** 못 하는 것은 먼저 말한다. 모두 했을 때만 끝내고, 괜찮다고 약속하지 않는다. 고른 것은 끝나면 지운다. */
export function DrinkAllergy({ thumb = false, apart = true }: P & { /** 따로 쓰는 스팀과 통이 있는지 */ apart?: boolean } = {}) {
  const [why, setWhy] = useState(thumb ? SICK : '');
  const [food, setFood] = useState<string[]>([]);
  const [did, setDid] = useState<string[]>(thumb ? ['hand'] : []);
  const [bad, setBad] = useState('');
  const [no, setNo] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null), todo = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setWhy(s === 'like' ? LIKE : s === 'dunno' ? DUNNO : ['sick', 'none', 'done', 'no', 'failed'].includes(s) ? SICK : ''); setFood(['sick', 'none', 'done', 'no', 'failed'].includes(s) ? ['우유'] : []); setDid(s === 'done' || s === 'failed' ? CARE.map((x) => x.k) : []); setBad(''); setNo(s === 'no'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), able = apart && !demo.is('none', 'no'), care = why === SICK || why === DUNNO, what = food.join(', ') || '못 먹는 것';
  const say = done ? '따로 건네요' : no ? '다른 음료로 바꿔요' : !why ? '왜 바꾸는지 여쭤봐요' : why === LIKE ? '우유만 바꾸면 돼요' : able ? '따로 둔 도구로 만들어요' : '스팀을 쓰는 음료는 못 만들어요';
  const go = () => { if (why === SICK && !food.length) { setBad('food'); ask.current?.querySelector('button')?.focus(); return; } const left = CARE.find((x) => !did.includes(x.k)); if (left) { setBad('care'); setTimeout(() => todo.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus()); return; } send.go(); };
  const pick = (x: string) => { setWhy(x); setDid([]); setFood([]); setBad(''); setNo(false); };
  return (
    <States demo={demo} thumb={thumb} more={{ like: '입맛', sick: '알레르기', dunno: '모름', none: '따로 둔 도구가 없음', no: '다른 음료로', done: '다 만듦' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="귀리 음료로 바꾼 라테" title={say} sub={done ? `${what} 때문에 따로 만들었다고 받는 분께 한 번 더 말해요` : no ? '손님이 고른 것으로 주문을 고쳐요' : !why ? '알레르기면 만드는 법이 달라져요' : why === LIKE ? '도구는 늘 쓰는 것을 써도 돼요' : able ? '모두 해야 끝낼 수 있어요' : '스팀에 우유가 묻어 있어요. 만들기 전에 말해 주세요'} />
        <Off demo={demo} text="만드는 것은 그대로 할 수 있어요. 잔에 손으로 써서 표시해 주세요." />
        {!done && !no && !thumb && <Chips legend="손님 대답" all={[LIKE, SICK, DUNNO]} on={[why]} onPick={pick} />}
        {care && !done && !no && <>
          {why === SICK && !thumb && <Chips legend="못 먹는 것" area={ask} all={FOODS} on={food} onPick={(x) => { setFood(flip(food, x)); setBad(''); }} err={bad === 'food' && '무엇을 못 먹는지 여쭤봐 주세요'} />}
          <section className="ai-box"><p className="wc-muted">손님께 이렇게 말해요</p><p><b>{able ? '따로 둔 도구로 만들어 드려요. 그래도 같은 자리에서 우유를 써서 조금 묻을 수 있어요. 드셔도 될지 정해 주세요.' : '저희는 스팀을 따로 두지 않아 우유가 묻을 수 있어요. 스팀을 쓰지 않는 음료는 어떠세요?'}</b></p></section>
          {able ? <div ref={todo} className="fw-asks">{CARE.slice(0, thumb ? 2 : 9).map((x) => <Check key={x.k} on={did.includes(x.k)} onFlip={() => { setDid(flip(did, x.k)); setBad(''); }} title={x.t} note={bad === 'care' && !did.includes(x.k) ? <span className="cr-warn">아직 안 했어요</span> : x.n} />)}</div> : <Kv rows={[['아메리카노', '우유 없이. 손님이 직접 넣으셔도 돼요'], ['병에 든 주스', '열지 않은 채로 드려요']]} />}
          {!thumb && <>{send.failed && <Line icon="error" warn>적지 못했어요. 잔에 손으로 써서 표시해 주세요</Line>}<div className="wc-row">{able && <Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="다 만들었어요" busy="적는 중" again="다시 적기" onGo={go} />}<button className={`wc-btn ${able ? 'is-outline' : 'is-filled'}`} onClick={() => { setNo(true); see(title); }}>다른 음료로 바꾸기</button></div></>}
        </>}
        {why === LIKE && !done && !thumb && <Line icon="info">만들다가 알레르기라고 하시면 여기서 답을 바꾸고 처음부터 만들어요</Line>}
        {no && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => pick('')}>처음부터 다시 여쭙기</button>}
        {(done || no) && <Line icon="delete">무엇을 못 먹는지는 주문이 끝나면 지워요</Line>}
        <Hush thumb={thumb}>{care && !done && !no ? (able ? `할 일 ${CARE.length}가지. 첫 번째, ${CARE[0].t}` : say) : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 연 날 붙이기 ── */

export type Kind = { k: string; name: string; /** 열고 며칠 */ days: number; /** 봉지에 적힌 날 */ print: number; milk?: boolean };
export type Opened = { id: number; k: string; at: number; out?: boolean };
const KINDS: Kind[] = [{ k: 'milk', name: '우유', days: 3, print: new Date(2027, 0, 4, 23, 59).getTime(), milk: true }, { k: 'oat', name: '귀리 음료', days: 5, print: new Date(2027, 5, 1).getTime() }, { k: 'cream', name: '생크림', days: 3, print: new Date(2026, 11, 30, 22).getTime(), milk: true }, { k: 'syrup', name: '바닐라 시럽', days: 30, print: new Date(2027, 8, 1).getTime() }];
const OPENED: Opened[] = [{ id: 1, k: 'syrup', at: NOW - 9 * DAY }, { id: 2, k: 'milk', at: NOW - 2 * DAY - 5 * HOUR }, { id: 3, k: 'oat', at: NOW - DAY }];
const WHENS: [string, number][] = [['방금', NOW], ['오늘 아침 8시', NOW - 6 * HOUR - 40 * 60000], ['어제 저녁 6시', NOW - 20 * HOUR - 40 * 60000]];

/** 버릴 때는 연 때부터 세고, 봉지에 적힌 날이 더 빠르면 그날을 따른다. 냄새로 정하게 하지 않는다. */
export function OpenedLabel({ thumb = false, kinds = KINDS, opened = OPENED }: P & { kinds?: Kind[]; opened?: Opened[] } = {}) {
  const [all, setAll] = useState(opened);
  const [k, setK] = useState('');
  const [when, setWhen] = useState(WHENS[0][0]);
  const [gone, setGone] = useState<Opened | null>(null);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null), back = useRef<HTMLButtonElement>(null);
  const old: Opened = { id: 9, k: 'milk', at: NOW - 3 * DAY - 4 * HOUR };
  const demo = useDemoState((s) => { setAll(s === 'empty' ? [] : s === 'past' ? [old, ...opened] : s === 'out' ? opened.map((x) => (x.k === 'milk' ? { ...x, out: true } : x)) : opened); setK(s === 'ready' || s === 'done' || s === 'failed' ? 'milk' : s === 'print' ? 'cream' : ''); setWhen(WHENS[0][0]); setGone(null); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const kind = (id: string) => kinds.find((x) => x.k === id)!, end = (id: string, at: number) => Math.min(at + kind(id).days * DAY, kind(id).print);
  const it = kinds.find((x) => x.k === k), at = WHENS.find((x) => x[0] === when)![1], till = it ? end(k, at) : 0, short = it && it.print < at + it.days * DAY;
  const dead = (x: Opened) => x.out || end(x.k, x.at) <= NOW, throwOut = all.filter(dead), use = all.filter((x) => !dead(x)).sort((a, b) => end(a.k, a.at) - end(b.k, b.at));
  const drop = (x: Opened) => { setAll(all.filter((y) => y.id !== x.id)); setGone(x); see(back); };
  const go = () => { if (!it) { setBad('k'); ask.current?.querySelector('button')?.focus(); return; } send.go(() => setAll([...all, { id: Date.now(), k, at }])); };
  const say = done ? '붙임표를 뽑았어요' : throwOut.length ? `${kind(throwOut[0].k).name}부터 버려요` : it ? `${clock(till)}까지 써요` : '무엇을 열었나요?';
  const row = (x: Opened) => <span className="ai-grow"><b>{kind(x.k).name}</b><span className={dead(x) ? 'fw-low' : undefined}>{x.out ? '밖에 두 시간 넘게 있었어요' : dead(x) ? `${clock(end(x.k, x.at))}에 지났어요` : `${clock(end(x.k, x.at))}까지`}</span><small className="wc-muted">{clock(x.at)}에 열었어요</small></span>;
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '고름', print: '적힌 날이 빠름', done: '붙임', past: '때가 지남', out: '밖에 오래 둠' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="연 날 붙이기" title={say} sub={done ? '병이나 봉지 앞에 붙여 주세요' : throwOut.length ? '냄새가 괜찮아도 쓰지 않아요' : it ? (short ? '봉지에 적힌 날이 더 빨라서 그날을 따라요' : `연 때부터 ${it.days}일이에요`) : '고르면 버릴 때를 적어 드려요'} />
        <Off demo={demo} text="붙임표를 뽑지 못하면 손으로 써 주세요. 적은 것은 이어지면 보내요." />
        {throwOut.length > 0 && <section aria-label="버릴 것"><ul className="by-rows">{throwOut.map((x) => <li key={x.id}>{row(x)}{!thumb && <button className="wc-btn is-filled" aria-label={`${kind(x.k).name} 버렸어요`} onClick={() => drop(x)}>버렸어요</button>}</li>)}</ul></section>}
        {gone && !thumb && <Undo at={back} text={`${kind(gone.k).name} 버린 것을 적었어요`} onBack={() => { setAll([gone, ...all]); setGone(null); see(title); }} />}
        {!thumb && !done && <><Chips legend="연 것" area={ask} all={kinds.map((x) => x.name)} on={[it?.name ?? '']} onPick={(n) => { setK(kinds.find((x) => x.name === n)!.k); setBad(''); }} err={bad && '무엇을 열었는지 골라 주세요'} /><Chips legend="연 때" all={WHENS.map((x) => x[0])} on={[when]} onPick={setWhen} /></>}
        {it && <div className="cf-tag" role="group" aria-label="붙임표"><b>{it.name}</b><p>연 때 {clock(at).replace('오늘', '12월 28일').replace('어제', '12월 27일')}</p><p>버릴 때<br /><strong>{clock(till).replace('내일', '12월 29일')}</strong></p></div>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>뽑지 못했어요. 종이가 있는지 보고, 급하면 손으로 써 주세요</Line>}<Go send={send} demo={demo} label="붙임표 뽑기" busy="뽑는 중" again="다시 뽑기" onGo={go} /></>}
        {done && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); setK(''); send.reset(); see(title); }}>다른 것 열기</button>}
        <section aria-label="쓰고 있는 것"><h4>쓰고 있는 것</h4>{use.length ? <ul className="by-rows">{use.slice(0, thumb ? 2 : 99).map((x, i) => <li key={x.id}>{row(x)}{i === 0 && <b>먼저 써요</b>}{!thumb && kind(x.k).milk && <button className="wc-btn is-outline" aria-label={`${kind(x.k).name}, 밖에 두 시간 넘게 뒀어요`} onClick={() => { setAll(all.map((y) => (y.id === x.id ? { ...y, out: true } : y))); see(title); }}>밖에 두 시간 넘게 뒀어요</button>}</li>)}</ul> : <p className="wc-muted">열어 둔 것이 없어요</p>}</section>
        <Hush thumb={thumb}>{it && !done && !throwOut.length ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 커피 머신 씻기 ── */

type Phase = 'ready' | 'wash' | 'rinse' | 'look' | 'shot' | 'end' | 'stop';

/** 세제로 씻기와 맑은 물로 헹구기를 다른 말로 나눈다. 멈추면 세제가 남았을 수 있다고 크게 쓴다. */
export function MachineRinse({ thumb = false, name = '왼쪽 머신, 1번 자리', wash = 5, rinse = 5, able = true }: P & { name?: string; /** 세제로 몇 번 */ wash?: number; /** 맑은 물로 몇 번 */ rinse?: number; /** 이 방법으로 씻을 수 있는 머신인지 */ able?: boolean } = {}) {
  const [step, setStep] = useState<Phase>(thumb ? 'rinse' : 'ready');
  const [n, setN] = useState(thumb ? 2 : 0);
  const [brown, setBrown] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep(s === 'wash' ? 'wash' : s === 'rinse' ? 'rinse' : s === 'look' ? 'look' : s === 'brown' ? 'wash' : s === 'shot' ? 'shot' : s === 'done' ? 'end' : s === 'stop' ? 'stop' : 'ready'); setN(s === 'wash' ? 2 : s === 'rinse' ? 3 : 0); setBrown(s === 'brown'); });
  const cant = !able || demo.is('cant'), of = step === 'wash' ? wash : rinse;
  const to = (x: Phase) => { setStep(x); setN(0); setBrown(false); see(title); };
  const one = () => { if (n + 1 < of) setN(n + 1); else to(step === 'wash' ? 'rinse' : 'look'); };
  const say = cant ? '이 머신은 이렇게 씻지 않아요' : { ready: '머신을 씻을까요?', wash: brown ? '물이 갈색이면 한 번 더 씻어요' : '세제로 씻어요', rinse: '맑은 물로 헹궈요', look: '마지막 물이 맑은가요?', shot: '첫 잔은 뽑아서 버려요', end: '다 씻었어요', stop: '커피를 뽑지 마세요' }[step];
  const sub = cant ? '물을 밀어 넣으면 망가질 수 있어요' : { ready: '15분쯤 걸려요. 중간에 멈추면 세제가 남아요', wash: `막힌 바스켓에 세제를 넣고 10초 돌리고 멈춰요. ${wash}번 해요`, rinse: `세제를 씻어 낸 바스켓으로 10초 돌리고 멈춰요. ${rinse}번 해요`, look: '컵에 받아 하얀 종이 앞에서 봐요', shot: '남은 물과 냄새가 함께 나가요', end: '내일 첫 손님 전에 한 번 맛봐 주세요', stop: '머신에 세제가 남아 있을 수 있어요. 헹구기부터 하면 돼요' }[step];
  return (
    <States demo={demo} thumb={thumb} more={{ wash: '씻는 중', rinse: '헹구는 중', look: '물 색 보기', brown: '아직 갈색', shot: '첫 잔', done: '끝남', stop: '하다 멈춤', cant: '못 씻는 머신' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={name} title={say} sub={sub} />
        <Off demo={demo} text="씻는 차례는 인터넷 없이도 볼 수 있어요." />
        {cant ? <ul className="ph-how"><li>설명서에서 씻는 법을 봐요</li><li>바깥과 스팀 끝은 젖은 천으로 닦아도 돼요</li><li>모르면 머신을 들인 곳에 전화해요</li></ul> : <>
          {(step === 'ready' || step === 'wash' || step === 'rinse') && <Line icon="warning" warn>뜨거운 물과 김이 튀어요. 손잡이만 잡고 얼굴을 멀리 해요</Line>}
          {step === 'ready' && <Kv rows={[['세제로 씻기', `${wash}번`], ['맑은 물로 헹구기', `${rinse}번`], ['끝나면', '첫 잔 버리기']]} />}
          {(step === 'wash' || step === 'rinse') && <><p className="gg-sum"><b>{step === 'wash' ? '세제' : '맑은 물'} {of}번 가운데 {n}번 했어요</b></p><ol className="cf-count" aria-hidden="true">{Array.from({ length: of }, (_, i) => <li key={i} data-done={i < n ? '' : undefined} data-on={i === n ? '' : undefined}>{i < n ? <Icon name="check" size={22} /> : i + 1}</li>)}</ol></>}
          {step === 'end' && <Kv rows={[['씻은 때', '오늘 오후 9시 20분'], ['씻고 헹군 것', `세제 ${wash}번, 맑은 물 ${rinse}번`]]} />}
          {!thumb && <>
            {step === 'ready' && <button className="wc-btn is-filled tw-start" onClick={() => to('wash')}>씻기 시작</button>}
            {(step === 'wash' || step === 'rinse') && <div className="wc-row"><button className="wc-btn is-filled" onClick={one}>한 번 했어요</button>{n > 0 && <button className="wc-btn is-outline" onClick={() => setN(n - 1)}>하나 빼기</button>}<button className="wc-btn is-outline" onClick={() => to('stop')}>여기서 멈추기</button></div>}
            {step === 'look' && <div className="bk-even"><button className="wc-btn is-outline" onClick={() => to('shot')}>맑아요</button><button className="wc-btn is-outline" onClick={() => { to('wash'); setBrown(true); }}>아직 갈색이에요</button></div>}
            {step === 'shot' && <button className="wc-btn is-filled tw-start" onClick={() => to('end')}>버렸어요</button>}
            {step === 'stop' && <><Line icon="error" warn>머신 앞에 “쓰지 마세요” 쪽지를 붙여 주세요</Line><button className="wc-btn is-filled tw-start" onClick={() => to('rinse')}>헹구기부터 하기</button></>}
            {step === 'end' && <button className="wc-btn is-outline tw-start" onClick={() => to('ready')}>다음 자리 씻기</button>}</>}
        </>}
        <Hush thumb={thumb}>{step === 'wash' || step === 'rinse' ? `${step === 'wash' ? '세제' : '맑은 물'} ${of}번 가운데 ${n}번` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 가져온 컵 받기 ── */

export type Pour = { k: string; name: string; ml: number; hot: boolean; won: number };
const POURS: Pour[] = [{ k: 'hot', name: '따뜻한 라테', ml: 355, hot: true, won: 4800 }, { k: 'ice', name: '아이스 라테', ml: 473, hot: false, won: 5300 }];
const SIZES = [350, 470, 590];

/** 넘치면 몇 ml 넘치는지 쓰고 어떻게 할지 묻는다. 말없이 덜 담지 않는다. */
export function CupBring({ thumb = false, pours = POURS, sizes = SIZES, off = 500 }: P & { pours?: Pour[]; sizes?: number[]; /** 깎아 주는 값 */ off?: number } = {}) {
  const [k, setK] = useState(pours[0].k);
  const [cup, setCup] = useState(thumb ? '470' : '');
  const [lid, setLid] = useState(true);
  const [dirty, setDirty] = useState(false);
  const [way, setWay] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setK(s === 'over' || s === 'split' ? pours[1].k : pours[0].k); setCup(s === 'over' || s === 'split' ? '350' : ['fits', 'nolid', 'done', 'failed'].includes(s) ? '470' : ''); setLid(s !== 'nolid'); setDirty(s === 'dirty'); setWay(s === 'split' ? 'two' : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const it = pours.find((x) => x.k === k)!, size = num(cup), room = it.hot ? (lid ? 20 : 50) : 10, over = size ? it.ml + room - size : 0, tight = over > 0, less = Math.max(size - room, 0);
  const say = done ? '음료를 담을게요' : dirty ? '컵을 헹궈 드릴까요?' : !size ? '컵이 얼마나 큰가요?' : tight ? (way === 'two' ? '두 컵에 나눠 담아요' : way ? '조금 덜 담아요' : `${over}ml가 넘쳐요`) : '다 들어가요';
  const go = () => { if (!size) { setBad('cup'); box.current?.focus(); return; } if (tight && !way) { setBad('way'); ways.current?.querySelector('input')?.focus(); return; } send.go(); };
  const H = 150, top = 20, put = size ? Math.min((way || done ? Math.min(it.ml, less) : it.ml) / size, 1.12) : 0, y = top + H - H * Math.min(put, 1);
  return (
    <States demo={demo} thumb={thumb} more={{ fits: '들어감', over: '넘침', split: '나눠 담기', nolid: '뚜껑 없음', dirty: '컵이 더러움', done: '받음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={it.name} title={say} sub={done ? '가게 도구가 컵에 닿지 않게 따로 만들어 옮겨 담아요' : dirty ? '손님께 먼저 여쭤봐요. 원하지 않으면 가게 컵에 드려요' : !size ? '바닥이나 옆에 적혀 있어요. 모르면 손님께 여쭤봐요' : tight ? (way ? `넘치는 ${it.ml - less}ml를 이렇게 하기로 했어요` : '어떻게 담을지 손님께 여쭤봐요') : it.hot && !lid ? '뚜껑이 없어 위를 넉넉히 비워요' : `음료 ${it.ml}ml, 컵 ${size}ml`} />
        <Off demo={demo} text="컵 크기는 볼 수 있어요. 깎은 값은 이어지면 넣어 주세요." />
        {dirty ? <div className="bk-even"><button className="wc-btn is-outline" onClick={() => { setDirty(false); see(title); }}>헹궜어요</button><button className="wc-btn is-outline" onClick={() => { setDirty(false); setCup(''); see(title); }}>가게 컵에 드려요</button></div> : <>
          {size > 0 && <svg className="cf-pic" viewBox="0 0 420 190" role="img" aria-label={`컵 ${size}ml에 음료 ${way ? less : it.ml}ml${tight && !way ? `, ${over}ml 넘침` : ''}`}>
            <path className="fill" data-over={tight && !way && !done ? '' : undefined} d={`M${70 + (H - (y - top)) * -0.12 + 18} ${y}H${190 - 18 + (H - (y - top)) * 0.12}L172 170H88Z`} />
            <path className="glass" d="M70 20 88 170H172L190 20" />{tight && !way && !done && <path className="fill" data-over="" d="M66 20h128l4 -9H62Z" />}
            <text x="216" y="44">컵 {size}ml</text><text x="216" y="76">음료 {way || done ? Math.min(it.ml, less) : it.ml}ml</text><text className="dim" x="216" y="108">위에 비울 자리 {room}ml</text>
          </svg>}
          {!done && !thumb && <><Chips legend="음료" all={pours.map((x) => `${x.name} ${x.ml}ml`)} on={[`${it.name} ${it.ml}ml`]} onPick={(v) => { setK(pours.find((x) => v.startsWith(x.name))!.k); setWay(''); }} />
            <Chips legend="자주 보는 컵" all={sizes.map((x) => `${x}ml`)} on={[`${cup}ml`]} onPick={(v) => { setCup(String(num(v))); setWay(''); setBad(''); }} />
            <Field label="다른 크기" unit="ml" at={box} value={cup} onChange={(v) => { setCup(v); setWay(''); setBad(''); }} err={bad === 'cup' && '컵 크기를 골라 주세요'} />
            {it.hot && <Check on={lid} onFlip={() => { setLid(!lid); setWay(''); }} title="뚜껑이 있어요" note={lid ? '닫고 한 번 기울여 봐요' : '뜨거우니 천천히 드시라고 말해 주세요'} />}
            {tight && <Choose legend="넘치는 것은" area={ways} ways={[{ k: 'less', title: `${less}ml만 담기`, note: '값은 그대로예요. 손님께 말해 주세요' }, { k: 'two', title: '나머지는 가게 컵에', note: `${it.ml - less}ml를 따로 드려요` }]} on={way} onPick={(v) => { setWay(v); setBad(''); }} err={bad === 'way' && '손님께 여쭤보고 골라 주세요'} />}</>}
          <Kv rows={[...(done && way === 'two' ? [['가게 컵에', `${it.ml - less}ml`] as [string, string]] : []), ['가져온 컵', `${won(off)} 깎아요`], ['내실 값', won(it.won - off)]]} />
          {!thumb && !done && <>{send.failed && <Line icon="error" warn>깎은 값을 넣지 못했어요. 아직 돈은 받지 않았어요</Line>}<div className="wc-row"><Go send={send} demo={demo} label="이 컵에 담기" busy="넣는 중" again="다시 넣기" onGo={go} /><button className="wc-btn is-outline" onClick={() => { setDirty(true); see(title); }}>컵이 더러워요</button></div></>}
        </>}
        <Hush thumb={thumb}>{size && !done && !dirty ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 음료 내주기 ── */

export type Cup = { name: string; ready: boolean; hot?: boolean; care?: string };
export type Ready = { no: number; /** 손님이 정한 부를 말. 없으면 번호로만 */ call?: string; cups: Cup[]; made?: string; s?: 'called' | 'aside' | 'again'; times?: number };
const READY: Ready[] = [{ no: 36, call: '구름', made: '오후 2시 36분', cups: [{ name: '따뜻한 라테', ready: true, hot: true }, { name: '레몬차', ready: true, hot: true }] }, { no: 37, cups: [{ name: '아이스 바닐라 라테', ready: true, care: '우유 알레르기' }, { name: '아메리카노', ready: false, hot: true }] }, { no: 38, call: '산책', cups: [{ name: '콜드브루', ready: false }] }];

/** 번호와 손님이 정한 말로만 부른다. 잘못 가져가면 누구 탓인지 묻지 않고 바로 다시 만든다. */
export function DrinkHandoff({ thumb = false, orders = READY }: P & { orders?: Ready[] } = {}) {
  const [all, setAll] = useState(orders);
  const [gone, setGone] = useState<Ready | null>(null);
  const [bad, setBad] = useState(0);
  const title = useRef<HTMLHeadingElement>(null), back = useRef<HTMLButtonElement>(null);
  const demo = useDemoState((s) => { const at = (no: number, x: Partial<Ready>) => orders.map((o) => (o.no === no ? { ...o, ...x } : o)); setAll(s === 'called' ? at(36, { s: 'called', times: 1 }) : s === 'late' ? at(36, { s: 'aside', times: 2, made: '오후 2시 25분' }) : s === 'taken' ? at(36, { s: 'again', times: 1 }) : s === 'ready' ? orders.map((o) => ({ ...o, cups: o.cups.map((c) => ({ ...c, ready: true })) })) : s === 'empty' ? [] : orders); setGone(null); setBad(s === 'failed' ? 36 : 0); });
  const put = (no: number, x: Partial<Ready>) => { setAll(all.map((o) => (o.no === no ? { ...o, ...x } : o))); setBad(0); setGone(null); see(title); };
  const full = (o: Ready) => o.s !== 'again' && o.cups.every((c) => c.ready), n = (o: Ready) => o.cups.filter((c) => c.ready).length;
  const call = (o: Ready) => { if (demo.is('failed')) { setBad(o.no); return; } put(o.no, { s: 'called', times: (o.times ?? 0) + 1 }); };
  const give = (o: Ready) => { setAll(all.filter((x) => x.no !== o.no)); setGone(o); setBad(0); see(back); };
  const now = all.find((o) => o.s === 'called'), again = all.find((o) => o.s === 'again'), aside = all.find((o) => o.s === 'aside'), ok = all.filter(full);
  const say = again ? `${again.no}번을 다시 만들어요` : now ? `${now.no}번을 부르고 있어요` : aside ? `${aside.no}번 손님이 아직 안 오셨어요` : ok.length ? `${ok[0].no}번이 다 됐어요` : all.length ? '아직 만들고 있어요' : '내줄 음료가 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '모두 다 됨', called: '부르는 중', late: '안 오심', taken: '다른 분이 가져감' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="내주는 자리, 오후 2시 40분" title={say} sub={again ? '기다리신 손님께 4분쯤 걸린다고 말해 주세요' : now ? '소리와 손님 화면 글자로 함께 불러요' : aside ? '옆에 옮겨 뒀어요. 오시면 식었는지 여쭤보고 다시 만들어 드려요' : ok.length ? '손님이 정한 말이나 번호로만 불러요' : undefined} />
        <Off demo={demo} text="손님 화면에 나오지 않아요. 번호를 말로 불러 주세요." />
        {now && !thumb && <div className="cf-call" role="group" aria-label="손님 화면"><p>손님 화면에 이렇게 나와요</p><p className="no">{now.no}번{now.call ? ` ${now.call}` : ''}</p><p>음료 {now.cups.length}잔</p></div>}
        <ul className="by-rows">{all.slice(0, thumb ? 2 : 99).map((o) => <li key={o.no}><div className="ai-grow"><b>{o.no}번{o.call ? ` ${o.call}` : ''}</b><span>{o.s === 'again' ? '다시 만드는 중이에요' : full(o) ? `${o.cups.length}잔 다 됐어요` : `${o.cups.length}잔 가운데 ${n(o)}잔 됐어요`}{o.s === 'aside' && `. ${o.times}번 불렀고 ${o.made}에 만들었어요`}</span>
          <ul className="cf-cups">{o.cups.map((c) => <li key={c.name} data-wait={c.ready && o.s !== 'again' ? undefined : ''}><Icon name={c.ready && o.s !== 'again' ? 'check' : 'schedule'} size={20} title={c.ready && o.s !== 'again' ? '다 됨' : '만드는 중'} /><span>{c.name}{c.hot ? ', 뜨거움' : ''}{c.care && <><br /><strong className="fw-low">{c.care}. 따로 두고 받는 분께 확인해요</strong></>}</span></li>)}</ul></div>
          {!thumb && <span className="wc-row">{o.s === 'again' ? <button className="wc-btn is-filled" aria-label={`${o.no}번 다시 만들었어요`} onClick={() => put(o.no, { s: undefined, times: 0 })}>다시 만들었어요</button> : n(o) > 0 && <><button className={`wc-btn ${full(o) && !o.s ? 'is-filled' : 'is-outline'}`} aria-label={`${o.no}번 ${o.times ? '다시 부르기' : full(o) ? '부르기' : '된 것부터 부르기'}`} disabled={demo.is('offline')} onClick={() => call(o)}>{o.times ? '다시 부르기' : full(o) ? '부르기' : '된 것부터 부르기'}</button>{full(o) && <button className={`wc-btn ${o.s ? 'is-filled' : 'is-outline'}`} aria-label={`${o.no}번 건넸어요`} onClick={() => give(o)}>건넸어요</button>}{o.s === 'called' && (o.times ?? 0) > 1 && <button className="wc-btn is-outline" aria-label={`${o.no}번 옆에 옮겨 두기`} onClick={() => put(o.no, { s: 'aside' })}>옆에 옮겨 두기</button>}{(o.s === 'called' || o.s === 'aside') && <button className="wc-btn is-outline" aria-label={`${o.no}번 다른 분이 가져갔어요`} onClick={() => put(o.no, { s: 'again' })}>다른 분이 가져갔어요</button>}</>}</span>}
          {bad === o.no && <small className="cr-warn" role="alert">손님 화면에 나오지 않았어요. 번호를 말로 불러 주세요</small>}</li>)}</ul>
        {gone && !thumb && <Undo at={back} text={`${gone.no}번을 건넸어요`} onBack={() => { setAll([gone, ...all].sort((a, b) => a.no - b.no)); setGone(null); see(title); }} />}
        <Hush thumb={thumb}>{now || again ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 콜드브루 통 보기 ── */

export type Tank = { k: string; s: 'steep' | 'tap' | 'empty'; /** 담근 때 */ at: number; /** 남은 양(ml) */ left: number };
const TANKS: Tank[] = [{ k: '가', s: 'tap', at: NOW - 2 * DAY - 6 * HOUR, left: 6000 }, { k: '나', s: 'steep', at: NOW - 15 * HOUR, left: 10000 }, { k: '다', s: 'empty', at: 0, left: 0 }];

/** 걸렀다고 눌러야 파는 통이 된다. 온도가 높으면 알리되 팔아도 되는지 앱이 정하지 않는다. */
export function ColdBrew({ thumb = false, tanks = TANKS, steep = 18, days = 5, full = 10000, cup = 250, cool = 5 }: P & { tanks?: Tank[]; /** 우리는 때(시간) */ steep?: number; /** 담근 때부터 며칠 */ days?: number; full?: number; /** 한 잔(ml) */ cup?: number; /** 정한 온도 */ cool?: number } = {}) {
  const [all, setAll] = useState(tanks);
  const [undo, setUndo] = useState<{ list: Tank[]; text: string } | null>(null);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), back = useRef<HTMLButtonElement>(null);
  const demo = useDemoState((s) => { const at = (k: string, x: Partial<Tank>) => tanks.map((t) => (t.k === k ? { ...t, ...x } : t)); setAll(s === 'filter' || s === 'failed' ? at('나', { at: NOW - 18.5 * HOUR }) : s === 'low' ? at('가', { left: 900 }) : s === 'past' ? at('가', { at: NOW - 5 * DAY - 2 * HOUR, left: 1500 }) : s === 'empty' ? tanks.map((t) => ({ ...t, s: 'empty', left: 0 })) : tanks); setUndo(null); setBad(s === 'failed' ? '나' : ''); });
  const end = (t: Tank) => t.at + days * DAY, due = (t: Tank) => t.at + steep * HOUR, past = (t: Tank) => t.s !== 'empty' && end(t) <= NOW, ripe = (t: Tank) => t.s === 'steep' && due(t) <= NOW, low = (t: Tank) => t.s === 'tap' && t.left < cup * 5, cups = (t: Tank) => Math.floor(t.left / cup);
  const put = (t: Tank, x: Partial<Tank>, text: string) => { if (demo.is('failed')) { setBad(t.k); return; } setUndo({ list: all, text }); setAll(all.map((y) => (y.k === t.k ? { ...y, ...x } : y))); setBad(''); see(back); };
  const warm = demo.is('warm'), dead = all.find(past), now = all.find(ripe), few = all.find(low), wait = all.find((t) => t.s === 'steep');
  const say = dead ? `${dead.k} 통을 버려요` : warm ? '냉장고가 8도예요' : now ? `${now.k} 통을 걸러요` : few ? `${few.k} 통이 ${cups(few)}잔쯤 남았어요` : wait ? `${wait.k} 통은 ${clock(due(wait))}에 걸러요` : all.some((t) => t.s === 'tap') ? '파는 통이 있어요' : '담가 둔 통이 없어요';
  const sub = dead ? '맛이 괜찮아도 팔지 않아요' : warm ? `정한 온도는 ${cool}도예요. 문이 닫혔는지 보고, 언제부터 높았는지 확인해 주세요. 팔아도 될지는 가게가 정해요` : now ? `담근 지 ${steep}시간이 지났어요. 더 두면 써져요` : few ? `지금 담그면 ${clock(NOW + steep * HOUR)}에 거를 수 있어요` : `냉장고 4도. 정한 온도는 ${cool}도예요`;
  return (
    <States demo={demo} thumb={thumb} more={{ filter: '거를 때', low: '얼마 안 남음', warm: '온도가 높음', past: '때가 지남' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="콜드브루, 오후 2시 40분" title={say} sub={sub} />
        <Off demo={demo} text="때는 이 기기에서 계속 세요. 온도는 냉장고에서 봐 주세요." />
        <ul className="cf-tanks">{all.slice(0, thumb ? 2 : 99).map((t) => { const h = t.s === 'empty' ? 0 : Math.max((t.left / full) * 66, 4); return <li key={t.k}><svg className="cf-pic" viewBox="0 0 56 84" aria-hidden="true"><path className="fill" d={`M7 ${77 - h}h42v${h}H7Z`} data-over={past(t) ? '' : undefined} /><path className="glass" d="M6 10v64a4 4 0 0 0 4 4h36a4 4 0 0 0 4-4V10M2 8h52" /></svg>
          <div><h4>{t.k} 통, {past(t) ? '버릴 것' : t.s === 'tap' ? '파는 중' : t.s === 'empty' ? '빔' : ripe(t) ? '거를 때' : '우리는 중'}</h4>
            {t.s !== 'empty' && <p className={past(t) ? 'fw-low' : undefined}>{past(t) ? `${clock(end(t))}에 지났어요` : t.s === 'steep' ? `${clock(due(t))}에 걸러요` : `${cups(t)}잔쯤 남았어요`}</p>}
            {t.s !== 'empty' && !past(t) && <p className="wc-muted">버릴 때 {clock(end(t))}</p>}
            {!thumb && (past(t) ? <button className="wc-btn is-filled" aria-label={`${t.k} 통 버렸어요`} onClick={() => put(t, { s: 'empty', left: 0 }, `${t.k} 통을 버렸어요`)}>버렸어요</button> : t.s === 'empty' ? <button className="wc-btn is-outline" aria-label={`${t.k} 통에 새로 담갔어요`} onClick={() => put(t, { s: 'steep', at: NOW, left: full }, `${t.k} 통에 담갔어요. ${clock(NOW + steep * HOUR)}에 걸러요`)}>새로 담갔어요</button> : t.s === 'steep' ? <button className={`wc-btn ${ripe(t) ? 'is-filled' : 'is-outline'}`} aria-label={`${t.k} 통 다 걸렀어요`} onClick={() => put(t, { s: 'tap', left: full * 0.8 }, `${t.k} 통을 걸렀어요. 이제 팔 수 있어요`)}>{ripe(t) ? '다 걸렀어요' : '먼저 걸렀어요'}</button> : <button className="wc-btn is-outline" aria-label={`${t.k} 통 비웠어요`} onClick={() => put(t, { s: 'empty', left: 0 }, `${t.k} 통을 비웠어요`)}>비웠어요</button>)}
            {bad === t.k && <small className="cr-warn" role="alert">적지 못했어요. 거른 것은 그대로 두고 다시 눌러 주세요</small>}</div></li>; })}</ul>
        {undo && !thumb && <Undo at={back} text={undo.text} onBack={() => { setAll(undo.list); setUndo(null); see(title); }} />}
        <Hush thumb={thumb}>{dead || warm || now ? say : ''}</Hush>
      </div>
    </States>
  );
}

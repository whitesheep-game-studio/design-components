import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose, first } from './crew';
import type { Box, Way } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, see } from './desk';
import type { P } from './desk';
import { Mark } from './People';
import { useSend } from './send';
import { States, useDemoState } from './States';
import { Count } from './Stock';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './bank.css';
import './florist.css';

/*
 * WSDS 1.41.0 꽃집 8종.
 * 사람과 식장, 값은 지어낸 예시다. 값과 남은 수, 식장 규칙, 알맞은 온도는 앱이 넘긴다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;
const HAVE = '있어요', NONE = '없어요', HMM = '잘 모르겠어요';

/* ── 꽃다발 주문 받기 ── */

const WHOM = ['사랑하는 사람', '부모님', '친구', '축하할 분', '위로할 분'];
const LEAVE = '가게에 맡길게요';
const TONES = [LEAVE, '밝은 빛깔', '은은한 빛깔', '빨간 빛깔'];
export type Budget = { won: number; /** 그 돈으로 되는 크기 */ size: string; /** 꽃다발로 하기에는 작다 */ small?: boolean };
const MONEY: Budget[] = [{ won: 20000, size: '세 송이쯤, 한 손에 드는 크기예요', small: true }, { won: 50000, size: '열두 송이쯤, 두 손으로 안는 크기예요' }, { won: 80000, size: '스무 송이쯤, 품에 가득한 크기예요' }];
const WHEN = ['오늘 저녁 6시', '내일 오전 11시', '내일 오후 3시'];

/** 꽃 이름을 묻지 않는다. 고양이가 있거나 모르면 백합 종류를 빼고 까닭을 쓴다. */
export function BouquetAsk({ thumb = false, money = MONEY }: P & { /** 쓸 돈마다 되는 크기. 앱이 넘긴다 */ money?: Budget[] } = {}) {
  const [v, setV] = useState({ whom: '', won: '', tone: '', cat: '', at: '' });
  const [card, setCard] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => {
    const all = { whom: WHOM[1], won: String(money[1]?.won ?? ''), tone: LEAVE, cat: NONE, at: WHEN[1] };
    setV(['asked', 'done', 'failed'].includes(s) ? all : s === 'cat' ? { ...all, cat: HAVE } : s === 'small' ? { ...all, won: String(money[0]?.won ?? '') } : { whom: '', won: '', tone: '', cat: '', at: '' });
    setCard(['done', 'failed', 'cat'].includes(s) ? '늘 고마워요' : ''); setBad(''); send.reset();
  });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const set = (k: keyof typeof v, x: string) => { setV({ ...v, [k]: x }); setBad(''); };
  const pay = money.find((m) => String(m.won) === v.won), lily = v.cat === HAVE || v.cat === HMM;
  const go = () => { const to = (['whom', 'won', 'tone', 'cat', 'at'] as const).find((k) => !v[k]); if (to) { setBad(to); box.current?.querySelector<HTMLElement>(`[data-id=${to}] :is(button, input)`)?.focus(); return; } send.go(); };
  const say = done ? '꽃다발을 맡겼어요' : v.whom ? `${v.whom}께 드릴 꽃이에요`.replace('사랑하는 사람께', '사랑하는 사람에게').replace('친구께', '친구에게') : '누구에게 드릴 꽃인가요?';
  return (
    <States demo={demo} thumb={thumb} more={{ asked: '다 고름', cat: '고양이가 있음', small: '돈이 적음', done: '맡김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="꽃다발 주문 받기" title={say} sub={done ? `${v.at}에 찾으러 오세요` : '꽃 이름은 몰라도 돼요. 아는 것만 골라 주세요'} />
        <Off demo={demo} text="맡길 수 없어요. 고른 것은 그대로 있어요." />
        {!done && <div ref={box} className="fw-asks">
          <div data-id="whom"><Chips legend="누구에게 드리나요?" all={thumb ? WHOM.slice(0, 3) : WHOM} on={[v.whom]} onPick={(x) => set('whom', x)} err={bad === 'whom' && '누구에게 드릴지 골라 주세요'} /></div>
          <div data-id="won"><Choose legend="얼마쯤 쓰실까요?" ways={money.slice(0, thumb ? 2 : 9).map((m) => ({ k: String(m.won), title: won(m.won), note: m.size }))} on={v.won} onPick={(x) => set('won', x)} err={bad === 'won' && '쓸 돈을 골라 주세요'} /></div>
          {pay?.small && <Line icon="info">이 돈으로는 꽃다발보다 작은 한 손 꽃을 만들어요. 카드도 함께 넣어 드려요</Line>}
          {!thumb && <><div data-id="tone"><Chips legend="빛깔" all={TONES} on={[v.tone]} onPick={(x) => set('tone', x)} err={bad === 'tone' && '빛깔을 고르거나 가게에 맡겨 주세요'} /></div>
            <div data-id="cat"><Chips legend="받는 집에 고양이가 있나요?" all={[NONE, HAVE, HMM]} on={[v.cat]} onPick={(x) => set('cat', x)} err={bad === 'cat' && '고양이가 있는지 골라 주세요. 모르면 모른다고 골라요'} /></div>
            {lily && <Line icon="pets" warn>백합 종류는 넣지 않아요. 꽃가루나 꽃병 물만 먹어도 고양이가 크게 아플 수 있어요</Line>}
            <Field label="카드에 쓸 말" value={card} onChange={setCard} hint="비워 두면 카드 없이 드려요" rows={2} />
            <div data-id="at"><Chips legend="언제 찾으러 오세요?" all={WHEN} on={[v.at]} onPick={(x) => set('at', x)} err={bad === 'at' && '찾는 때를 골라 주세요'} /></div>
            <Line icon="info">그날 들어온 꽃으로 만들어서 사진과 똑같지는 않아요</Line></>}
        </div>}
        {done && <Kv rows={[['드릴 분', v.whom], ['값과 크기', pay ? `${won(pay.won)}, ${pay.size}` : ''], ['빛깔', v.tone], ['빼는 꽃', lily ? '백합 종류' : '없어요'], ['카드', card || '넣지 않아요']]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>맡기지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={pay ? `${won(pay.won)} 꽃다발 맡기기` : '꽃다발 맡기기'} busy="맡기는 중" again="다시 맡기기" onGo={go} /></>}
        <Hush thumb={thumb}>{!done && lily ? '백합 종류는 넣지 않아요' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 꽃 골라 담기 ── */

export type Stem = { k: string; name: string; /** 빛깔 */ hue: string; /** 온 곳 */ from: string; won: number; left: number; /** 싸게 팔기 전 값 */ was?: number; /** 볼 수 있는 날 */ days?: string };
const STEMS: Stem[] = [{ k: 'rose', name: '장미', hue: '분홍', from: '국산, 전북', won: 3000, left: 12 }, { k: 'carn', name: '카네이션', hue: '빨강', from: '콜롬비아', won: 2000, left: 3 }, { k: 'gerb', name: '거베라', hue: '주황', from: '국산, 경남', won: 1500, was: 3000, left: 6, days: '이틀쯤' }, { k: 'tulip', name: '튤립', hue: '노랑', from: '네덜란드', won: 4000, left: 0 }];

/** 묶는 값을 처음부터 더해 보인다. 남은 수보다 더 담기지 않고, 다 팔린 꽃도 지우지 않는다. */
export function StemPicker({ thumb = false, stems = STEMS, wrap = 5000 }: P & { stems?: Stem[]; /** 묶는 값과 종이 값 */ wrap?: number } = {}) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { setCart(s === 'picked' || s === 'done' || s === 'failed' ? { rose: 5, carn: 2 } : s === 'last' ? { rose: 3, carn: 3 } : s === 'half' ? { gerb: 4 } : {}); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const on = stems.filter((x) => cart[x.k]), n = on.reduce((a, x) => a + cart[x.k], 0), sum = wrap + on.reduce((a, x) => a + x.won * cart[x.k], 0);
  const go = () => { if (!n) { setBad(true); list.current?.querySelector<HTMLElement>('button:not(:disabled)')?.focus(); return; } send.go(); };
  const say = done ? '묶어 달라고 했어요' : n ? `${n}송이 담았어요` : '꽃을 골라 담아요';
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '담음', last: '남은 것 다 담음', half: '싸게 파는 꽃', done: '묶는 중' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="꽃 골라 담기" title={say} sub={done ? '10분쯤 걸려요. 다 되면 불러 드릴게요' : `한 송이도 괜찮아요. 묶는 값 ${won(wrap)}이 들어요`} />
        <Off demo={demo} text="남은 수가 바뀌었을 수 있어요. 담은 것은 그대로 있어요." />
        {!done && <ul ref={list} className="fw-stems">{stems.slice(0, thumb ? 3 : 99).map((x) => { const c = cart[x.k] ?? 0; return (
          <li key={x.k} data-out={x.left ? undefined : ''}>
            <span className="ai-grow"><b>{x.name}, {x.hue}</b><small>{x.from}</small>
              <span>한 송이 {won(x.won)}{x.was && <> <del><span className="wc-visually-hidden">원래 값 </span>{won(x.was)}</del></>}</span>
              {x.days && <small>핀 지 며칠 된 꽃이에요. {x.days} 볼 수 있어요</small>}
              {x.left > 0 && (c >= x.left ? <small className="fw-low">남은 {x.left}송이를 다 담았어요</small> : <small>{x.left}송이 남았어요</small>)}</span>
            {x.left ? !thumb && <Count label={`${x.name} 담은 수`} value={c} max={x.left} unit="송이" onSet={(k) => { setCart((o) => ({ ...o, [x.k]: k })); setBad(false); }} /> : <Mark icon="close">다 팔렸어요</Mark>}
          </li>); })}</ul>}
        {bad && <small className="cr-warn" role="alert">꽃을 한 송이라도 담아 주세요</small>}
        {done ? <Kv rows={[...on.map((x): [string, string] => [`${x.name}, ${x.hue}`, `${cart[x.k]}송이, ${won(x.won * cart[x.k])}`]), ['묶는 값과 종이 값', won(wrap)], ['모두 더한 값', won(sum)]]} />
          : <p className="gg-sum"><span>묶는 값 {won(wrap)}까지 모두 더하면</span><b>{won(sum)}</b></p>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>묶어 달라고 하지 못했어요. 담은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="묶어 주세요" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || !n ? '' : `${n}송이, 모두 더해 ${won(sum)}`}</Hush>
      </div>
    </States>
  );
}

/* ── 리본 글씨 쓰기 ── */

const JOY = '축하', GRIEF = '조문';
const WORDS: Record<string, { t: string; note?: string }[]> = { [JOY]: [{ t: '축 결혼' }, { t: '축 개업' }, { t: '축 승진' }], [GRIEF]: [{ t: '삼가 고인의 명복을 빕니다' }, { t: '삼가 조의를 표합니다', note: '명복이라는 말을 쓰지 않는 집에도 보낼 수 있어요' }, { t: '깊은 위로를 드립니다', note: '명복이라는 말을 쓰지 않는 집에도 보낼 수 있어요' }] };

/** 이름은 짐작해서 고치지 않는다. 사람이 한 글자씩 본 뒤에만 뽑는다. */
export function RibbonWrite({ thumb = false, fit = 14 }: P & { /** 한 줄에 큰 글씨로 들어가는 글자 수 */ fit?: number } = {}) {
  const [side, setSide] = useState('');
  const [word, setWord] = useState('');
  const [from, setFrom] = useState('');
  const [read, setRead] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), sides = useRef<HTMLFieldSetElement>(null), words = useRef<HTMLFieldSetElement>(null), name = useRef<Box>(null), check = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const on = !['normal', 'offline'].includes(s); setSide(on ? GRIEF : ''); setWord(on ? WORDS[GRIEF][1].t : ''); setFrom(!on || s === 'nameless' ? '' : s === 'long' ? '푸른바다초등학교 제12회 졸업생 일동' : '한여름 가족 일동'); setRead(s === 'done' || s === 'failed'); setBad(s === 'nameless' ? 'from' : ''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const who = from.trim(), long = [...who].length > fit;
  const go = () => {
    if (!side) { setBad('side'); sides.current?.querySelector('button')?.focus(); return; }
    if (!word) { setBad('word'); first(words); return; }
    if (!who) { setBad('from'); name.current?.focus(); return; }
    if (!read) { setBad('read'); check.current?.querySelector('input')?.focus(); return; }
    send.go();
  };
  const say = done ? '리본을 뽑았어요' : !side ? '축하인가요, 조문인가요?' : !word ? '리본에 쓸 말을 골라요' : !who ? '보내는 분을 적어요' : read ? '뽑아도 돼요' : '한 글자씩 맞춰 봐요';
  return (
    <States demo={demo} thumb={thumb} more={{ nameless: '이름이 빠짐', long: '글자가 많음', unread: '아직 안 봄', done: '뽑음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="리본 글씨 쓰기" title={say} sub={done ? '달기 전에 뽑은 리본을 한 번 더 봐 주세요' : '이름은 고쳐 드리지 않아요. 적은 그대로 뽑아요'} />
        <Off demo={demo} text="뽑을 수 없어요. 적은 것은 그대로 있어요." />
        {!done && <Chips legend="어떤 자리인가요?" area={sides} all={[JOY, GRIEF]} on={[side]} onPick={(x) => { if (x !== side) { setSide(x); setWord(''); setRead(false); } setBad(''); }} err={bad === 'side' && '축하인지 조문인지 골라 주세요'} />}
        {!done && side && <Choose legend="쓸 말" area={words} ways={WORDS[side].map((x) => ({ k: x.t, title: x.t, note: x.note }))} on={word} onPick={(x) => { setWord(x); setRead(false); setBad(''); }} err={bad === 'word' && '리본에 쓸 말을 골라 주세요'} />}
        {!done && side && !thumb && <Field label="보내는 분" value={from} at={name} onChange={(x) => { setFrom(x); setRead(false); setBad(''); }} hint={`${fit}글자까지 큰 글씨로 들어가요. 지금 ${[...who].length}글자예요`} err={bad === 'from' && '보내는 분을 적어 주세요'} />}
        {(word || who || thumb) && <div className="fw-ribbons" role="img" aria-label={`오른쪽 리본 ${word || '비어 있어요'}. 왼쪽 리본 ${who || '비어 있어요'}`}><span data-long={long || undefined}>{who || '보내는 분'}</span><span>{word || '쓸 말'}</span></div>}
        {!done && long && <Line icon="warning" warn>글자가 많아 작게 들어가요. 멀리서는 읽기 어려워요. 줄일지는 손님께 여쭤 보세요</Line>}
        {!done && word && who && !thumb && <section className="ai-box fa-form"><h4>보내는 분을 한 글자씩</h4><p className="fw-letters" aria-hidden="true">{[...who].map((c, i) => <span key={i} data-gap={c === ' ' || undefined}>{c}</span>)}</p><p className="wc-visually-hidden">{[...who].map((c) => (c === ' ' ? '띄움' : c)).join(', ')}</p>
          <div ref={check}><Check on={read} onFlip={() => { setRead(!read); setBad(''); }} title="받아 적은 것과 똑같아요" note={bad === 'read' ? <span className="cr-warn">한 글자씩 본 뒤에 눌러 주세요</span> : '손님이 보내 준 글과 나란히 놓고 봐요'} /></div></section>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>뽑지 못했어요. 종이가 걸렸는지 봐 주세요</Line>}<Go send={send} demo={demo} label="리본 뽑기" busy="뽑는 중" again="다시 뽑기" onGo={go} /></>}
        {!thumb && done && <button className="wc-btn is-text tw-start" onClick={() => { demo.set('normal'); setSide(side); setWord(word); setFrom(from); setRead(false); see(title); }}>고쳐서 다시 뽑기</button>}
      </div>
    </States>
  );
}

/* ── 꽃 바꿔도 될지 묻기 ── */

const PAID = 50000;
const SWAPS: (Way & { k: string; name: string; back: number })[] = [
  { k: 'rose', name: '분홍 장미로 바꾸기', back: 4000, title: '분홍 장미로 바꾸기', note: '빛깔은 같고 꽃이 조금 작아져요. 4,000원을 돌려드려요' },
  { k: 'lisi', name: '연보라 리시안서스로 바꾸기', back: 0, title: '연보라 리시안서스로 바꾸기', note: '분홍이 연보라로 바뀌어요. 더 비싼 꽃이지만 돈을 더 받지 않아요' },
  { k: 'day', name: '다른 날에 받기', back: 0, title: '다른 날에 받기', note: '작약이 들어오는 12월 31일에 처음 고른 그대로 만들어요' },
  { k: 'refund', name: '돈 돌려받기', back: PAID, title: '돈 돌려받기', note: `${won(PAID)}을 모두 돌려드려요. 까닭은 묻지 않아요` }];

/** 말없이 바꾸지 않는다. 돈 돌려받기를 바꾸기와 같은 크기로 두고, 미리 골라 두지 않는다. */
export function FlowerSwap({ thumb = false, until = '오늘 저녁 6시', agreed = '비슷한 빛깔로 바꾸기' }: P & { /** 답할 때 */ until?: string; /** 답이 없을 때 하기로 한 것. 주문할 때 손님이 고른 것이다 */ agreed?: string } = {}) {
  const [way, setWay] = useState('');
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setWay(s === 'refund' ? 'refund' : ['picked', 'done', 'failed'].includes(s) ? 'rose' : ''); setBad(false); setOpen(false); send.reset(); });
  const send = useSend(demo, title), done = !open && (send.done || demo.is('done', 'refund')), quiet = demo.is('quiet') && !open, soon = demo.is('soon');
  const it = SWAPS.find((x) => x.k === way);
  const go = () => { if (!it) { setBad(true); first(ways); return; } setOpen(false); send.go(); };
  const say = quiet ? '답이 없어서 고르신 대로 했어요' : done ? (way === 'refund' ? '돈을 돌려드려요' : way === 'day' ? '12월 31일에 만들어요' : '바꿔서 만들게요') : '분홍 작약이 들어오지 않았어요';
  return (
    <States demo={demo} thumb={thumb} more={{ picked: '고름', soon: '답할 때가 가까움', quiet: '답이 없음', refund: '돈 돌려받음', done: '정함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="내일 오전 11시 꽃다발" title={say} sub={quiet ? `주문하실 때 "${agreed}"를 고르셨어요` : done ? (way === 'refund' ? '카드로 내신 돈은 며칠 걸려 돌아와요' : '만들기 전까지는 다시 고를 수 있어요') : '눈이 와서 오늘 꽃 시장에 오지 못했어요. 어떻게 할까요?'} />
        <Off demo={demo} text="답을 보낼 수 없어요. 급하면 가게로 전화해 주세요." />
        {!done && !quiet && <Line icon="schedule" warn={soon}>{soon ? '20분 남았어요. ' : ''}{until}까지 답해 주세요. 답이 없으면 주문하실 때 고르신 대로 {agreed}로 해요</Line>}
        {!done && !quiet && <Choose legend="어떻게 할까요?" area={ways} ways={SWAPS.slice(0, thumb ? 2 : 9)} on={way} onPick={(k) => { setWay(k); setBad(false); }} err={bad && '하나를 골라 주세요'} />}
        {(done || quiet) && <Kv rows={quiet ? [['바뀐 꽃', '분홍 작약에서 분홍 장미로'], ['돌려드릴 돈', won(4000)], ['찾는 때', '내일 오전 11시']] : [['정한 것', it?.name ?? ''], ['돌려드릴 돈', it?.back ? won(it.back) : '없어요'], ...(way === 'refund' ? [] : [['찾는 때', way === 'day' ? '12월 31일 오전 11시' : '내일 오전 11시'] as [string, string]])]} />}
        {!thumb && !done && !quiet && <>{send.failed && <Line icon="error" warn>답을 보내지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={it ? `${it.name}로 답하기` : '답 보내기'} busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {!thumb && (quiet || (done && way !== 'refund')) && <button className="wc-btn is-outline tw-start" onClick={() => { setOpen(true); if (quiet) setWay(''); send.reset(); see(title); }}>다시 고르기</button>}
      </div>
    </States>
  );
}

/* ── 화환 보내기 ── */

export type Hall = { k: string; name: string; when: string; rule: string; /** 받지 않는 것과 까닭 */ no: Record<string, string> };
const HALLS: Hall[] = [{ k: 'sky', name: '하늘 장례식장', when: '발인은 12월 30일 아침 7시', rule: '1단 화환과 쌀 화환만 받아요', no: { big: '복도가 좁아서 이 식장은 3단 화환을 받지 않아요' } }, { k: 'star', name: '별빛 예식장', when: '식은 1월 2일 낮 12시', rule: '화환을 모두 받아요', no: {} }];
const WREATHS = [{ k: 'big', name: '3단 화환', kind: '새 꽃', won: 100000, note: '모두 새 꽃이에요' }, { k: 'one', name: '1단 화환', kind: '새 꽃', won: 80000, note: '모두 새 꽃이에요' }, { k: 'again', name: '1단 화환', kind: '재사용 화환', won: 50000, note: '한 번 쓴 꽃을 다시 꽂아서 값이 싸요' }, { k: 'rice', name: '쌀 화환', kind: '쌀 10kg', won: 60000, note: '받는 분이 쌀을 쓰거나 나눌 수 있어요' }];

/** 식장이 받는 것부터 본다. 다시 쓴 화환은 이름 바로 옆에 같은 크기로 쓴다. */
export function WreathOrder({ thumb = false, halls = HALLS }: P & { /** 식장과 규칙. 앱이 넘긴다 */ halls?: Hall[] } = {}) {
  const [hall, setHall] = useState('');
  const [way, setWay] = useState('');
  const [to, setTo] = useState('');
  const [room, setRoom] = useState('');
  const [bad, setBad] = useState('');
  const [other, setOther] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLFieldSetElement>(null), ways = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const demo = useDemoState((s) => { const on = ['again', 'done', 'came', 'failed'].includes(s); setHall(on || s === 'no' || s === 'late' ? 'sky' : ''); setWay(s === 'again' ? 'again' : on ? 'one' : ''); setTo(on && s !== 'again' ? '한가을' : ''); setRoom(on && s !== 'again' ? '3호실' : ''); setBad(''); setOther(''); send.reset(); });
  const send = useSend(demo, title), came = demo.is('came'), done = send.done || demo.is('done') || came, late = demo.is('late') && hall === 'sky';
  const at = halls.find((h) => h.k === hall), it = WREATHS.find((x) => x.k === way);
  const go = () => {
    if (!at) { setBad('hall'); box.current?.querySelector('button')?.focus(); return; }
    if (!it) { setBad('way'); first(ways); return; }
    if (!to.trim()) { setBad('to'); a.current?.focus(); return; }
    if (!room.trim()) { setBad('room'); b.current?.focus(); return; }
    send.go();
  };
  const say = came ? '화환이 닿았어요' : done ? '화환을 보내기로 했어요' : !at ? '어느 식장으로 보낼까요?' : late ? '발인 전에 닿을 수 없어요' : at.rule;
  return (
    <States demo={demo} thumb={thumb} more={{ no: '안 받는 화환', again: '재사용 화환', late: '너무 늦음', done: '보냄', came: '닿음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="화환 보내기" title={say} sub={came ? '12월 29일 낮 1시 40분에 세워 두었어요' : done ? '내일 낮 2시까지 닿아요. 세우면 사진을 보내 드려요' : late ? '지금 만들면 아침 9시에 닿아요. 화환은 보내지 않을게요' : at ? `${at.name}, ${at.when}` : '식장마다 받는 화환이 달라요. 먼저 확인해요'} />
        <Off demo={demo} text="보낼 수 없어요. 급하면 가게로 전화해 주세요." />
        {!done && <Chips legend="식장" area={box} all={halls.map((h) => h.name)} on={[at?.name ?? '']} onPick={(x) => { const h = halls.find((y) => y.name === x); setHall(h?.k ?? ''); if (h?.no[way]) setWay(''); setBad(''); }} err={bad === 'hall' && '식장을 골라 주세요'} />}
        {!done && at && !late && <Choose legend="화환" area={ways} ways={WREATHS.slice(0, thumb ? 3 : 9).map((x) => ({ k: x.k, off: !!at.no[x.k], title: <span>{x.name}, <strong className="fw-kind" data-again={x.k === 'again' || undefined}>{x.kind}</strong>, {won(x.won)}</span>, note: at.no[x.k] ?? x.note }))} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '화환을 골라 주세요'} />}
        {!done && at && !late && !thumb && <div className="fw-two"><Field label="받는 분" value={to} at={a} onChange={(x) => { setTo(x); setBad(''); }} hint="상주나 신랑, 신부 이름" err={bad === 'to' && '받는 분 이름을 적어 주세요'} /><Field label={hall === 'sky' ? '빈소' : '식장 방'} value={room} at={b} onChange={(x) => { setRoom(x); setBad(''); }} hint="같은 날 여러 분이 계실 수 있어요" err={bad === 'room' && '어느 방인지 적어 주세요'} /></div>}
        {late && !done && !thumb && (other ? <Line icon="check">{other === 'card' ? '위로 카드를 오늘 문자로 보내요' : '발인이 끝난 뒤 1월 2일에 댁으로 꽃을 보내요'}</Line> : <div className="bk-even"><button className="wc-btn is-outline" onClick={() => { setOther('card'); see(title); }}>위로 카드 보내기</button><button className="wc-btn is-outline" onClick={() => { setOther('home'); see(title); }}>나중에 댁으로 꽃 보내기</button></div>)}
        {came && <figure className="fw-photo"><svg viewBox="0 0 160 170" role="img" aria-label="3호실 앞에 세운 1단 화환 사진"><path className="leg" d="M62 92 44 164M98 92l18 72M80 96v66" /><circle className="leaf" cx="80" cy="56" r="46" />{Array.from({ length: 12 }, (_, i) => <circle key={i} className="petal" cx={80 + 34 * Math.cos(i * Math.PI / 6)} cy={56 + 34 * Math.sin(i * Math.PI / 6)} r="9" />)}<circle className="petal" cx="80" cy="56" r="15" /><path className="tail" d="M66 72 60 132M94 72l6 60" /></svg><figcaption className="wc-muted">가게가 보낸 사진</figcaption></figure>}
        {done && it && <Kv rows={[['화환', `${it.name}, ${it.kind}, ${won(it.won)}`], ['받는 분', `${to}, ${room}`], ['끝난 뒤', '가져갈지, 나눌지, 치울지는 받는 분이 정해요']]} />}
        {!thumb && !done && !late && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 돈은 나가지 않았어요</Line>}<Go send={send} demo={demo} label={it ? `${won(it.won)} 화환 보내기` : '화환 보내기'} busy="보내는 중" again="다시 보내기" onGo={go} /></>}
      </div>
    </States>
  );
}

/* ── 깜짝 배달 하기 ── */

const SPOTS = [{ k: 'door', title: '문 앞', note: '춥지 않게 상자에 넣어 둬요' }, { k: 'guard', title: '경비실', note: '맡긴 곳을 문자로 알려요' }, { k: 'next', title: '이웃', note: '받는 분이 좋다고 한 이웃에게만 맡겨요' }];
const ENDS: Record<string, [string, string]> = { given: ['꽃을 전했어요', '보낸 분께 전했다고 알려요'], left: ['말씀하신 곳에 두었어요', '받는 분과 보낸 분께 알려요'], refused: ['받지 않기로 하셨어요', '더 권하지 않아요. 보낸 분께는 받지 않으셨다고만 알려요'], later: ['다른 날 다시 가요', '받는 분이 고른 때에 가요'] };

/** 보낸 분이 부탁한 것을 맨 앞에 둔다. 거짓말을 시키지 않고, 받지 않을 수 있게 한다. */
export function SurpriseDrop({ thumb = false, shop = '02-000-0000' }: P & { /** 가게 번호 */ shop?: string } = {}) {
  const [at, setAt] = useState('');
  const [spot, setSpot] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), spots = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setAt(s === 'calling' ? 'call' : s === 'who' ? 'who' : s === 'away' || s === 'failed' ? 'away' : s === 'refused' ? 'refused' : s === 'left' ? 'left' : s === 'given' ? 'given' : ''); setSpot(['left', 'failed'].includes(s) ? 'door' : ''); setBad(false); send.reset(); });
  const send = useSend(demo, title), end = send.done && at === 'away' ? 'left' : ENDS[at] ? at : '';
  const to = (x: string) => { setAt(x); setBad(false); see(title); };
  const say = end ? ENDS[end][0] : at === 'call' ? '이렇게 말해요' : at === 'who' ? '누가 보냈는지 물으셨어요' : at === 'away' ? '어디에 둘지 여쭤 봐요' : '누가 보냈는지 말하지 말아 주세요';
  const line = at === 'who' ? `보낸 분이 직접 말하고 싶다고 하셨어요. 제가 말하지 않기로 약속했어요. 걱정되시면 가게로 물어보셔도 돼요. 번호는 ${shop}이에요.` : '안녕하세요, 푸른잎 꽃집이에요. 받으실 꽃이 있어요. 지금 가도 괜찮을까요?';
  return (
    <States demo={demo} thumb={thumb} more={{ calling: '전화 중', who: '누군지 물음', away: '집에 없음', refused: '받지 않음', left: '두고 옴', given: '전함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="깜짝 배달 하기" title={say} sub={end ? ENDS[end][1] : at ? '받는 분이 불편해하시면 바로 멈춰요' : '보낸 분이 부탁하셨어요. 꽃이라는 것은 말해도 돼요'} />
        <Off demo={demo} text="적은 것은 이어지면 보내요. 전화는 할 수 있어요." />
        {!end && at && <Line icon="lock" warn>누가 보냈는지는 말하지 않아요. 모른다고 거짓말하지도 않아요</Line>}
        {!end && !at && <Kv rows={[['받는 분', '한가을, 010-0000-0000'], ['가는 곳', '푸른마을 101동 1204호'], ['가는 때', '오늘 오후 4시쯤']]} />}
        {!end && (at === 'call' || at === 'who') && <blockquote className="ai-box fw-say">{line.split(/(?<=[.?]) /).map((x) => <span key={x}>{x}</span>)}</blockquote>}
        {!thumb && !at && <button className="wc-btn is-filled tw-start" onClick={() => to('call')}><Icon name="call" size={20} />가기 전에 전화하기</button>}
        {!thumb && (at === 'call' || at === 'who') && <div className="fw-four"><button className="wc-btn is-outline" onClick={() => to('given')}>만나서 전했어요</button><button className="wc-btn is-outline" onClick={() => to('away')}>집에 안 계신대요</button>{at === 'call' && <button className="wc-btn is-outline" onClick={() => to('who')}>누가 보냈는지 물으세요</button>}<button className="wc-btn is-outline" onClick={() => to('refused')}>받지 않으신대요</button></div>}
        {!end && at === 'away' && <Choose legend="받는 분이 고른 곳" area={spots} ways={SPOTS} on={spot} onPick={(k) => { setSpot(k); setBad(false); }} err={bad && '받는 분께 여쭤 보고 골라 주세요'} />}
        {!thumb && !end && at === 'away' && <>{send.failed && <Line icon="error" warn>적지 못했어요. 꽃을 둔 곳을 기억해 두세요</Line>}<div className="wc-row"><Go send={send} demo={demo} label="여기에 두었어요" busy="적는 중" again="다시 적기" onGo={() => { if (!spot) { setBad(true); first(spots); return; } send.go(); }} /><button className="wc-btn is-outline" onClick={() => to('later')}>다른 날 가기</button></div></>}
        {end && <><Kv rows={[...(end === 'left' ? [['둔 곳', SPOTS.find((x) => x.k === spot)?.title ?? ''] as [string, string]] : []), ['보낸 분께 알릴 말', end === 'given' ? '잘 전했어요' : end === 'left' ? '집에 안 계셔서 말씀하신 곳에 두었어요' : end === 'later' ? '다른 날 다시 가기로 했어요' : '받지 않기로 하셨어요']]} /><Line icon="visibility_off">{end === 'later' ? '받는 분 집과 전화번호는 다시 가는 날에만 보여요' : '받는 분 집과 전화번호는 화면에서 지웠어요'}</Line></>}
        {!thumb && end && !send.done && <button className="wc-btn is-text tw-start" onClick={() => to('call')}>잘못 눌렀어요</button>}
      </div>
    </States>
  );
}

/* ── 꽃 오래 보기 ── */

const JOBS = [{ k: 'water', t: '물을 새로 갈기', why: '흐린 물에서는 줄기가 물을 잘 못 올려요' }, { k: 'cut', t: '줄기 끝을 비스듬히 자르기', why: '막힌 끝을 잘라 내면 물이 다시 올라와요' }, { k: 'leaf', t: '물에 잠긴 잎 떼기', why: '잠긴 잎이 물을 흐리게 해요' }];
const WILT = { k: 'wilt', t: '시든 것만 빼기', why: '남은 꽃은 더 볼 수 있어요. 시드는 것은 잘못이 아니에요' };

/** 오늘 할 것만 보인다. 며칠 이어 했는지 세지 않고, 며칠 간다고 약속하지 않는다. */
export function VaseCare({ thumb = false, vet = '02-000-0000' }: P & { /** 밤에도 여는 동물병원 번호. 앱이 넘긴다 */ vet?: string } = {}) {
  const [did, setDid] = useState<string[]>([]);
  const [cat, setCat] = useState('');
  const [ate, setAte] = useState(false);
  const [over, setOver] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setDid(s === 'done' ? JOBS.map((x) => x.k) : s === 'left' ? ['water'] : []); setCat(s === 'cat' || s === 'ate' ? HAVE : s === 'normal' || s === 'offline' ? '' : NONE); setAte(s === 'ate'); setOver(s === 'over'); });
  const wilt = demo.is('wilt'), day = demo.is('first') ? 1 : wilt ? 6 : 3, jobs = wilt ? [WILT, ...JOBS] : day === 1 ? [{ k: 'cut', t: '줄기 끝을 비스듬히 자르기', why: '오는 동안 마른 끝을 잘라 내요' }, { k: 'leaf', t: '물에 잠길 잎 떼기', why: '잠긴 잎이 물을 흐리게 해요' }, { k: 'water', t: '깨끗한 꽃병에 물 담기', why: '함께 온 꽃 밥이 있으면 넣어요' }] : JOBS;
  const left = jobs.filter((x) => !did.includes(x.k)).length;
  const say = ate ? '지금 동물병원에 전화하세요' : over ? '꽃을 다 봤어요' : !left ? '오늘 할 것을 다 했어요' : `오늘 할 것 ${left}가지`;
  return (
    <States demo={demo} thumb={thumb} more={{ first: '첫날', left: '하나 함', done: '다 함', wilt: '시듦', cat: '고양이가 있음', ate: '고양이가 먹음', over: '다 봄' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`장미와 백합 꽃다발, ${day}일째`} title={say} sub={ate ? '아픈 티가 나기를 기다리지 마세요. 처음에는 멀쩡해 보일 수 있어요' : over ? '리본과 철사를 떼고, 꽃은 사는 곳의 버리는 법에 맞춰 버려요' : !left ? '이틀 뒤에 다시 볼까요? 빼먹어도 괜찮아요' : '못 하는 날이 있어도 괜찮아요'} />
        <Off demo={demo} text="적은 것은 이 기기에 남아 있어요." />
        {ate && <><Kv rows={[['전화', vet], ['할 말', '고양이가 백합을 먹었거나 꽃가루가 묻었어요'], ['가져갈 것', '꽃이나 꽃 사진, 먹은 때를 적은 것']]} />{!thumb && <div className="wc-row"><a className="wc-btn is-filled" href={`tel:${vet}`}><Icon name="call" size={20} />동물병원에 전화하기</a><button className="wc-btn is-outline" onClick={() => { setAte(false); see(title); }}>잘못 눌렀어요</button></div>}</>}
        {!ate && !over && !thumb && <Chips legend="집에 고양이가 있나요?" all={[NONE, HAVE]} on={[cat]} onPick={setCat} />}
        {!ate && !over && cat === HAVE && <section className="fw-cat"><h4><Icon name="pets" size={22} />백합은 빼서 집 밖으로 치워 주세요</h4><p>꽃, 잎, 꽃가루, 꽃병 물 모두 고양이 콩팥을 크게 다치게 할 수 있어요.</p>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setAte(true); see(title); }}>먹었거나 꽃가루가 묻었어요</button>}</section>}
        {!ate && !over && <div className="ph-ticks">{jobs.slice(0, thumb ? 2 : 9).map((x) => <Check key={x.k} on={did.includes(x.k)} onFlip={() => setDid(did.includes(x.k) ? did.filter((y) => y !== x.k) : [...did, x.k])} title={x.t} note={x.why} />)}</div>}
        {!ate && !over && !thumb && <><Kv rows={[['두면 좋은 곳', '서늘하고 해가 바로 들지 않는 곳'], ['피할 곳', '난로 옆, 과일 바구니 옆'], ['볼 수 있는 날', '이레쯤이에요. 집마다 달라요']]} /><button className="wc-btn is-text tw-start" onClick={() => { setOver(true); see(title); }}>꽃이 다 졌어요</button></>}
        {over && !thumb && <button className="wc-btn is-text tw-start" onClick={() => { setOver(false); see(title); }}>아직 볼래요</button>}
        <Hush thumb={thumb}>{ate || over || !did.length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 꽃 냉장고 살피기 ── */

const GOOD = '괜찮아요', SALE = '싸게 팔기', OUT = '빼기';
export type Pail = { k: string; name: string; came: string; left: number; /** 찬 곳에 두면 안 되는 까닭 */ warm?: string };
const PAILS: Pail[] = [{ k: 'gerb', name: '거베라', came: '12월 23일', left: 8 }, { k: 'rose', name: '장미', came: '12월 26일', left: 20 }, { k: 'carn', name: '카네이션', came: '12월 28일', left: 30 }];
const TENDER: Pail = { k: 'anth', name: '안스리움', came: '12월 27일', left: 5, warm: '추우면 잎이 검게 변해요' };

/** 먼저 들어온 통이 맨 앞이다. 날짜로 버리지 않고 사람이 보고 고른다. 따뜻하면 통보다 먼저 말한다. */
export function FlowerCooler({ thumb = false, pails = PAILS, cool = [1, 5] }: P & { pails?: Pail[]; /** 알맞은 온도. 앱이 넘긴다 */ cool?: [number, number] } = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [cut, setCut] = useState<Record<string, number>>({});
  const [now, setNow] = useState(4);
  const [moved, setMoved] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { const all = Object.fromEntries(pails.map((x) => [x.k, GOOD])), a = pails[0]?.k; setGot(s === 'sale' ? { ...all, [a]: SALE } : ['out', 'done', 'failed'].includes(s) ? { ...all, [a]: OUT } : {}); setCut(['out', 'done', 'failed'].includes(s) ? { [a]: 3 } : {}); setNow(s === 'warm' ? 9 : 4); setMoved(false); setFresh(s === 'done' || s === 'failed'); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const hot = now > cool[1], cold = demo.is('place') && !moved, left = pails.filter((x) => !got[x.k]), outs = pails.filter((x) => got[x.k] === OUT), sale = pails.filter((x) => got[x.k] === SALE);
  const go = () => { if (left[0]) { setBad(left[0].k); list.current?.querySelector<HTMLElement>(`[data-id=${left[0].k}] button`)?.focus(); return; } send.go(); };
  const say = done ? '오늘 다 살폈어요' : hot ? `냉장고가 ${now}도예요. 따뜻해요` : cold ? `${TENDER.name}은 밖으로 옮겨요` : left.length ? `살필 통 ${left.length}개` : '통을 모두 봤어요';
  return (
    <States demo={demo} thumb={thumb} more={{ warm: '냉장고가 따뜻함', place: '찬 곳에 두면 안 됨', sale: '싸게 팔 것', out: '뺄 것', done: '다 살핌' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="꽃 냉장고 살피기" title={say} sub={done ? '뺀 수는 다음에 들일 수를 정할 때만 써요' : hot ? '문이 열렸는지 보고 10분 뒤에 다시 재요. 계속 따뜻하면 고치는 곳에 전화해요' : cold ? `${TENDER.warm}. 냉장고 밖 서늘한 곳에 두세요` : `지금 ${now}도예요. ${cool[0]}도에서 ${cool[1]}도 사이면 괜찮아요`} />
        <Off demo={demo} text="살피는 것은 할 수 있어요. 적은 것은 이어지면 보내요." />
        {hot && !done && <div><Line icon="thermostat" warn>알맞은 온도는 {cool[0]}도에서 {cool[1]}도 사이예요</Line>{!thumb && <button className="wc-btn is-filled tw-start fw-gap" onClick={() => { setNow(4); see(title); }}>다시 쟀어요, 4도</button>}</div>}
        {cold && !done && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setMoved(true); see(title); }}>밖으로 옮겼어요</button>}
        {!done && <ul ref={list} className="ph-pairs">{pails.slice(0, thumb ? 2 : 99).map((x, i) => <li key={x.k} data-id={x.k}><div><h4>{x.name}</h4><small>{x.came}에 들어옴{i === 0 && ', 가장 먼저 온 것'}. {x.left}송이</small></div>
          {!thumb && <Chips legend={`${x.name}, 보니 어때요?`} all={[GOOD, SALE, OUT]} on={[got[x.k] ?? '']} onPick={(v) => { setGot({ ...got, [x.k]: v }); if (v === OUT && !cut[x.k]) setCut({ ...cut, [x.k]: 1 }); setBad(''); }} err={bad === x.k && '꽃을 보고 골라 주세요'} />}
          {!thumb && got[x.k] === SALE && <Line icon="info">며칠이나 볼 수 있는지 값 옆에 써 주세요</Line>}
          {!thumb && got[x.k] === OUT && <div className="fw-cut"><span>뺄 송이</span><Count label={`${x.name} 뺄 송이`} value={cut[x.k] ?? 1} min={1} max={x.left} unit="송이" onSet={(n) => setCut((o) => ({ ...o, [x.k]: n }))} /></div>}</li>)}</ul>}
        {!done && !thumb && <Check on={fresh} onFlip={() => setFresh(!fresh)} title="통마다 물을 새로 갈았어요" note="못 갈았으면 비워 두세요" />}
        {!done && !thumb && <Line icon="kitchen">과일과 채소는 함께 두지 않아요. 꽃이 빨리 시들어요</Line>}
        {done && <Kv rows={[['온도', `${now}도`], ['물', fresh ? '새로 갈았어요' : '아직 안 갈았어요'], ['싸게 팔 것', sale.map((x) => x.name).join(', ') || '없어요'], ['뺀 것', outs.map((x) => `${x.name} ${cut[x.k]}송이`).join(', ') || '없어요']]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>적지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="다 살폈어요" busy="적는 중" again="다시 적기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || !Object.keys(got).length ? '' : say}</Hush>
      </div>
    </States>
  );
}

import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, see } from './desk';
import type { P } from './desk';
import { useSend } from './send';
import { States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './bank.css';
import './florist.css';
import './pool.css';
import './bakery.css';

/*
 * WSDS 1.43.0 빵집 8종.
 * 사람과 빵집, 값은 지어낸 예시다. 나오는 때, 식는 때, 다시 볼 때, 온도, 글자 수는 앱이 넘긴다.
 * 다 부풀었는지, 다 구웠는지는 사람이 눈과 손으로 정한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;
const focusIn = (r: { current: HTMLElement | null }, k: string) => setTimeout(() => r.current?.querySelector<HTMLElement>(`[data-id="${k}"] :is(button:not(:disabled), input)`)?.focus());

/** 하나씩 더하고 빼는 줄. 단추 이름에 무엇인지 넣는다. */
const Count = ({ name, what = name, note, n, unit, max, off, onSet }: { name: string; what?: string; note?: ReactNode; n: number; unit: string; max: number; off?: boolean; onSet: (n: number) => void }) => (
  <div className="by-count"><span><b>{name}</b>{note && <small>{note}</small>}</span><span className="op-count" role="group" aria-label={what}><button type="button" aria-label={`${what} 하나 빼기`} disabled={off || n <= 0} onClick={() => onSet(n - 1)}><Icon name="remove" size={20} /></button><output>{n}{unit}</output><button type="button" aria-label={`${what} 하나 더하기`} disabled={off || n >= max} onClick={() => onSet(n + 1)}><Icon name="add" size={20} /></button></span></div>
);

/* ── 빵 나오는 때 ── */

export type Batch = { k: string; name: string; won: number; s: 'now' | 'soon' | 'late' | 'gone'; /** 나온 때나 나올 때 */ at: string; /** 늦어지기 전의 때 */ was?: string; why?: string };
const BATCHES: Batch[] = [{ k: 'salt', name: '소금빵', won: 2800, s: 'now', at: '2시쯤' }, { k: 'loaf', name: '우유 식빵', won: 5500, s: 'soon', at: '3시쯤' }, { k: 'bag', name: '바게트', won: 4200, s: 'soon', at: '4시쯤' }, { k: 'bean', name: '단팥빵', won: 2500, s: 'gone', at: '내일 아침 10시쯤' }];

/** 때는 어림으로 쓴다. 늦어지면 처음 때와 새 때를 함께 두고, 남은 수로 재촉하지 않는다. */
export function BakeTimes({ thumb = false, batches = BATCHES }: P & { batches?: Batch[] } = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setOn(s === 'on' || s === 'late' ? ['loaf'] : []); setBad(s === 'failed' ? 'loaf' : ''); });
  const over = demo.is('over'), all = batches.map((x): Batch => (over ? { ...x, s: 'gone', at: x.k === 'bean' ? x.at : '내일' } : demo.is('late') && x.k === 'loaf' ? { ...x, s: 'late', was: x.at, at: '3시 40분쯤', why: '날이 추워 반죽이 천천히 부풀고 있어요' } : demo.is('gone') && x.k === 'salt' ? { ...x, s: 'gone', at: '5시쯤' } : x));
  const now = all.filter((x) => x.s === 'now'), late = all.find((x) => x.s === 'late');
  const pick = (x: Batch) => { if (demo.is('failed')) { setBad(x.k); return; } setOn(flip(on, x.k)); setBad(''); };
  const say = over ? '오늘 빵은 다 팔렸어요' : late ? `${late.name}이 늦어져요` : now.length ? `지금 ${now.map((x) => x.name).join(', ')}이 있어요` : '지금 나와 있는 빵이 없어요';
  const text = (x: Batch) => (x.s === 'now' ? `${x.at} 나왔어요` : x.s === 'gone' ? `다 팔렸어요. 다음은 ${x.at}` : x.s === 'late' ? <><del>{x.was}</del> {x.at}. {x.why}</> : `${x.at} 나와요`);
  return (
    <States demo={demo} thumb={thumb} more={{ on: '알림을 켬', late: '늦어짐', gone: '다 팔린 빵', over: '오늘 끝' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="한가을 빵집, 오후 2시 40분" title={say} sub={over ? '내일은 아침 8시에 열어요' : '때는 어림이에요. 반죽에 따라 조금 달라질 수 있어요'} />
        <Off demo={demo} text="마지막으로 본 때예요. 가기 전에 가게에 전화해 주세요." />
        <ul className="by-rows">{all.slice(0, thumb ? 3 : 99).map((x) => <li key={x.k}><span className="ai-grow"><b>{x.name}</b><span>{text(x)}</span><small className="wc-muted">{won(x.won)}</small></span>
          {!thumb && x.s !== 'now' && <button className="ai-chip" aria-pressed={on.includes(x.k)} aria-label={`${x.name} 나오면 알리기`} disabled={demo.is('offline')} onClick={() => pick(x)}><Icon name={on.includes(x.k) ? 'check' : 'notifications'} size={20} />{on.includes(x.k) ? '알려 드려요' : '나오면 알리기'}</button>}
          {bad === x.k && <small className="cr-warn" role="alert">알림을 켜지 못했어요. 다시 눌러 주세요</small>}</li>)}</ul>
        {!thumb && on.length > 0 && <Line icon="notifications">나오면 한 번만 알려요. 빵을 맡아 둔 것은 아니에요</Line>}
        <Hush thumb={thumb}>{late ? `${late.name}, ${late.was}에서 ${late.at}으로 바뀌었어요` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 케이크 맡기기 ── */

export type CakeSize = { k: string; eat: string; cm: number; won: number };
export type CakeDay = { k: string; name: string; /** 언제까지 그만둘 수 있는지 */ stop: string; off?: string };
const SIZES: CakeSize[] = [{ k: 's', eat: '2명에서 4명', cm: 15, won: 28000 }, { k: 'm', eat: '5명에서 8명', cm: 18, won: 38000 }, { k: 'l', eat: '9명에서 12명', cm: 21, won: 48000 }];
const DAYS: CakeDay[] = [{ k: 'wed', name: '12월 30일 수요일', stop: '', off: '이날은 만들 수 있는 만큼 다 찼어요' }, { k: 'thu', name: '12월 31일 목요일', stop: '12월 29일 저녁 7시' }, { k: 'sat', name: '1월 2일 토요일', stop: '12월 31일 저녁 7시' }];
const LONG = '우리 할머니 여든 번째 생신 축하드려요';

/** 쓴 글자를 고치거나 자르지 않는다. 글자를 바꾸면 확인을 다시 받는다. */
export function CakeOrder({ thumb = false, sizes = SIZES, days = DAYS, max = 14 }: P & { sizes?: CakeSize[]; days?: CakeDay[]; /** 케이크에 쓸 수 있는 글자 수. 앱이 넘긴다 */ max?: number } = {}) {
  const [size, setSize] = useState('');
  const [text, setText] = useState('');
  const [day, setDay] = useState('');
  const [ten, setTen] = useState(0);
  const [one, setOne] = useState(0);
  const [sure, setSure] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), sizeAt = useRef<HTMLFieldSetElement>(null), textAt = useRef<Box>(null), dayAt = useRef<HTMLFieldSetElement>(null), sureAt = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const full = ['ready', 'done', 'failed'].includes(s); setSize(full ? 'm' : ''); setText(s === 'long' ? LONG : full ? '새봄아 생일 축하해' : ''); setDay(full ? 'thu' : ''); setTen(0); setOne(full ? 7 : 0); setSure(full); setBad(s === 'long' ? 'text' : ''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const it = sizes.find((x) => x.k === size), on = days.find((x) => x.k === day), n = [...text].length, over = n - max;
  const go = () => {
    if (!it) { setBad('size'); first(sizeAt); return; }
    if (over > 0) { setBad('text'); textAt.current?.focus(); return; }
    if (!on) { setBad('day'); first(dayAt); return; }
    if (!sure) { setBad('sure'); sureAt.current?.querySelector('input')?.focus(); return; }
    send.go();
  };
  const candles = ten || one ? [ten && `긴 초 ${ten}개`, one && `짧은 초 ${one}개`].filter(Boolean).join(', ') : '안 받아요';
  return (
    <States demo={demo} thumb={thumb} more={{ long: '글자가 넘침', ready: '다 고름', done: '맡김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="케이크 맡기기" title={done ? '케이크를 맡았어요' : '어떤 케이크로 할까요?'} sub={done ? '찾을 때 글자를 함께 봐요. 다르면 그 자리에서 말해 주세요' : '글자는 쓰신 그대로 올려요. 저희가 고치지 않아요'} />
        <Off demo={demo} text="맡길 수 없어요. 쓴 것은 그대로 있어요." />
        <figure className="by-cake" role="img" aria-label={text ? `케이크에 쓸 글자: ${text}` : '케이크에 쓸 글자가 없어요'}><p data-none={text ? undefined : ''}>{text || '글자 없음'}</p></figure>
        {!done && <>
          <Choose legend="몇 명이 먹나요?" area={sizeAt} ways={sizes.slice(0, thumb ? 2 : 9).map((x) => ({ k: x.k, title: x.eat, note: `지름 ${x.cm}cm, ${won(x.won)}` }))} on={size} onPick={(k) => { setSize(k); setBad(''); }} err={bad === 'size' && '크기를 골라 주세요'} />
          {!thumb && <><Field label="케이크에 쓸 글자" at={textAt} value={text} onChange={(x) => { setText(x); setSure(false); setBad(''); }} hint={over > 0 ? undefined : `${n}자 썼어요. ${max}자까지 쓸 수 있고 비워 둬도 돼요`} err={over > 0 && `${over}자 넘었어요. 줄이거나 카드에 써 주세요`} />
            <div className="fw-asks"><Count name="긴 초" note="하나에 열 살" n={ten} unit="개" max={12} onSet={setTen} /><Count name="짧은 초" note="하나에 한 살. 나이를 모르면 받고 싶은 만큼만" n={one} unit="개" max={12} onSet={setOne} /></div>
            <Choose legend="찾는 날" area={dayAt} ways={days.map((x) => ({ k: x.k, off: !!x.off, title: x.name, note: x.off ?? '오후 2시부터 7시 사이' }))} on={day} onPick={(k) => { setDay(k); setBad(''); }} err={bad === 'day' && '찾는 날을 골라 주세요'} />
            <div ref={sureAt}><Check on={sure} onFlip={() => { setSure(!sure); setBad(''); }} title={text ? `“${text}” 이대로 써 주세요` : '글자 없이 만들어 주세요'} note={bad === 'sure' ? <span className="cr-warn">글자를 한 자씩 보고 눌러 주세요</span> : text ? '받는 분 이름과 띄어쓰기를 한 번 더 봐 주세요' : '카드에 따로 써 드릴 수도 있어요'} /></div></>}
        </>}
        {(done || (it && !thumb)) && it && <Kv rows={[...(done ? [['글자', text || '없음'], ['크기', `${it.eat}, 지름 ${it.cm}cm`], ['초', candles], ['찾는 날', `${on?.name}, 오후 2시부터 7시`]] as [string, string][] : []), ['값', won(it.won)], ['그만둘 때', on ? `${on.stop}까지는 모두 돌려드려요. 그 뒤에는 만들기 시작해요` : '찾는 날을 고르면 알려 드려요']]} />}
        {done && <Line icon="ac_unit">집에 가면 바로 냉장고에 넣어 주세요</Line>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>맡기지 못했어요. 돈은 나가지 않았어요</Line>}<Go send={send} demo={demo} label={it ? `${won(it.won)} 맡기기` : '맡기기'} busy="보내는 중" again="다시 맡기기" onGo={go} /></>}
      </div>
    </States>
  );
}

/* ── 빵 썰어 받기 ── */

const NO = '없어요', YES = '있어요', UNSURE = '몰라요';
const WHOLE = 'whole';

/** 같은 기계로 써는 것을 먼저 알린다. 있거나 모르면 기계로 썰지 않고, 괜찮다고 약속하지 않는다. */
export function BreadSlice({ thumb = false, name = '우유 식빵', cm = 21, thick = [1.5, 2, 3], shared = ['호두빵', '참깨빵'] }: P & { name?: string; /** 빵 길이 */ cm?: number; /** 두께(cm) */ thick?: number[]; /** 같은 기계로 써는 빵 */ shared?: string[] } = {}) {
  const [way, setWay] = useState('');
  const [nuts, setNuts] = useState('');
  const [bad, setBad] = useState('');
  const [called, setCalled] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ways = useRef<HTMLFieldSetElement>(null), ask = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setNuts(s === 'allergy' ? YES : s === 'unsure' ? UNSURE : s === 'done' || s === 'failed' ? NO : ''); setWay(s === 'done' || s === 'failed' ? '2' : ''); setBad(''); setCalled(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), hot = demo.is('hot'), stop = nuts === YES || nuts === UNSURE;
  const many = (t: number) => Math.floor(cm / t), t = Number(way) || 0;
  const go = () => { if (!nuts) { setBad('ask'); ask.current?.querySelector('button')?.focus(); return; } if (!way) { setBad('way'); first(ways); return; } send.go(); };
  const say = done ? (t ? '썰어 드릴게요' : '그대로 담아 드릴게요') : stop ? (called ? '직원이 오고 있어요' : '기계로 썰지 않을게요') : hot ? '아직 뜨거워요' : '어떻게 드릴까요?';
  return (
    <States demo={demo} thumb={thumb} more={{ hot: '아직 뜨거움', allergy: '알레르기 있음', unsure: '모름', done: '부탁함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={name} title={say} sub={done ? '이름을 부르면 받아 가세요' : stop ? '이 빵에도 묻어 있을 수 있어요. 드시기 전에 직원에게 물어봐 주세요' : hot ? '속이 굳기 전에 썰면 끈적이고 눌려요. 3시 20분부터 썰 수 있어요' : '안 썰고 가져가면 덜 말라요'} />
        <Off demo={demo} text="직원에게 말로 부탁해 주세요." />
        <svg className="by-pic" viewBox="0 0 420 130" role="img" aria-label={t ? `${t}cm 두께로 ${many(t)}장` : '썰지 않은 빵'}>
          <path className="body" d="M20 116V54c-14-8-10-40 22-40h336c32 0 36 32 22 40v62a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6Z" />
          {t > 0 && Array.from({ length: many(t) - (cm % t ? 0 : 1) }, (_, i) => { const x = 20 + ((i + 1) * t * 380) / cm; return <path key={i} className="cut" d={`M${x} 18V120`} />; })}
        </svg>
        {!done && <Line icon="info">{shared.join('과 ')}도 같은 기계로 썰어요</Line>}
        {!done && <Chips legend="드실 분 가운데 견과나 참깨 알레르기가 있는 분이 있나요?" area={ask} all={[NO, YES, UNSURE]} on={[nuts]} onPick={(x) => { setNuts(x); setBad(''); setCalled(false); if (x !== NO && way !== WHOLE) setWay(''); }} err={bad === 'ask' && '하나를 골라 주세요. 답은 저장하지 않아요'} />}
        {!done && !thumb && <Choose legend="써는 두께" area={ways} ways={[{ k: WHOLE, title: '안 썰고 받기', note: '집에서 먹을 만큼만 썰어요' }, ...thick.map((x) => ({ k: String(x), off: stop || hot, title: `${x}cm, ${many(x)}장`, note: stop ? '같은 기계를 써서 썰지 않아요' : hot ? '3시 20분부터 썰 수 있어요' : x < 2 ? '샌드위치에 알맞아요' : x < 3 ? '토스트에 알맞아요' : '두툼하게 구워 먹어요' }))]} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '두께를 골라 주세요'} />}
        {done && <Kv rows={[['빵', name], ['두께', t ? `${t}cm, ${many(t)}장` : '안 썰었어요'], ...(t ? [['남는 끝', '함께 담아 드려요'] as [string, string]] : [])]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 직원에게 말해 주세요</Line>}
          <div className="wc-row">{stop && <button className="wc-btn is-filled" disabled={called} onClick={() => { setCalled(true); see(title); }}>{called ? '직원을 불렀어요' : '직원에게 물어보기'}</button>}{(!stop || way === WHOLE) && <Go send={send} demo={demo} label={way === WHOLE ? '그대로 받기' : t ? `${t}cm로 썰어 주세요` : '부탁하기'} busy="보내는 중" again="다시 보내기" onGo={go} />}</div></>}
        <Hush thumb={thumb}>{stop && !called ? `${say}. 직원에게 물어봐 주세요` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 빵 두는 곳 ── */

const KINDS = ['식빵이나 바게트', '단팥빵 같은 단빵', '크림이 든 빵', '고기나 채소가 든 빵'];
const WHEN = ['오늘', '내일이나 모레', '그 뒤에'];
const JUST = '바로 왔어요', LONGER = '2시간이 넘었어요';
type Keep = { where: string; how: string[]; warm: string };
const keep = (kind: string, when: string): Keep => {
  const cold = KINDS.indexOf(kind) > 1;
  if (cold) return { where: '바로 냉장고에 넣어요', how: ['상자째 또는 통에 담아 안쪽에 둬요', when === WHEN[2] ? '가게가 붙인 날이 먼저예요. 그날까지 못 먹으면 오늘 나눠 드세요' : '가게가 붙인 날까지 먹어요'], warm: kind === KINDS[2] ? '데우지 않고 차게 먹어요' : '속까지 뜨겁게 데워요' };
  if (when === WHEN[0]) return { where: '볕이 안 드는 곳에 둬요', how: ['종이봉투에 담아 둬요', '아직 따뜻하면 봉지를 닫지 않아요'], warm: '그대로 먹거나 살짝 구워요' };
  if (when === WHEN[1]) return { where: '봉지를 닫아 볕이 안 드는 곳에 둬요', how: ['다 식은 뒤에 봉지를 닫아요', '덥고 축축한 날에는 얼려요'], warm: '먹기 전에 살짝 구우면 다시 말랑해져요' };
  return { where: '오늘 얼려요', how: ['한 번에 먹을 만큼 썰어요', '한 장씩 싸서 봉지에 담고 날짜를 써요', '두 달 안에 먹으면 맛이 좋아요'], warm: '녹이지 않고 바로 구워요' };
};

/** 둘 곳을 한 줄로 먼저 쓴다. 곰팡이가 보이면 그 자리만 떼지 않게 한다. */
export function BreadKeep({ thumb = false, advise = keep }: P & { /** 가게가 정한 두는 법 */ advise?: (kind: string, when: string) => Keep } = {}) {
  const [kind, setKind] = useState(thumb ? KINDS[0] : '');
  const [when, setWhen] = useState(thumb ? WHEN[2] : '');
  const [out, setOut] = useState('');
  const [mould, setMould] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setKind(s === 'today' || s === 'freeze' ? KINDS[0] : s === 'fridge' || s === 'long' ? KINDS[2] : ''); setWhen(s === 'today' ? WHEN[0] : s === 'freeze' ? WHEN[2] : s === 'fridge' || s === 'long' ? WHEN[1] : ''); setOut(s === 'fridge' ? JUST : s === 'long' ? LONGER : ''); setMould(s === 'mould'); });
  const cold = KINDS.indexOf(kind) > 1, late = cold && out === LONGER, it = kind && when && (!cold || out) && !late ? advise(kind, when) : null;
  const say = mould ? '봉지째 버려요' : late ? '먹지 않는 게 좋아요' : it ? it.where : !kind ? '어떤 빵인가요?' : cold && !out ? '밖에 얼마나 있었나요?' : '언제 먹을까요?';
  return (
    <States demo={demo} thumb={thumb} more={{ today: '오늘 먹음', freeze: '나중에 먹음', fridge: '바로 냉장', long: '밖에 오래 둠', mould: '곰팡이' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="빵 두는 곳" title={say} sub={mould ? '곰팡이는 보이는 곳보다 깊이 들어가 있어요. 그 자리만 떼어도 남아요' : late ? '크림이나 고기가 든 것은 겉이 멀쩡해도 상했을 수 있어요' : it ? `${kind}, ${when} 먹을 때` : '고르면 둘 곳을 알려 드려요'} />
        <Off demo={demo} text="이 화면은 인터넷 없이도 볼 수 있어요." />
        {mould ? <><ol className="pz-steps"><li>냄새를 맡지 않아요</li><li>봉지에 싸서 뚜껑이 있는 곳에 버려요</li><li>두었던 자리와 옆에 있던 음식을 봐요</li></ol>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setMould(false); see(title); }}>다른 빵 보기</button>}</> : <>
          {it && <section className="ai-box"><ol className="ph-how">{it.how.map((x) => <li key={x}>{x}</li>)}</ol><Kv rows={[['먹을 때', it.warm]]} /></section>}
          {!thumb && <><Chips legend="빵" all={KINDS} on={[kind]} onPick={(x) => { setKind(x); setOut(''); }} />
            {cold && <Chips legend="사서 집에 올 때까지" all={[JUST, LONGER]} on={[out]} onPick={setOut} />}
            {kind && !late && <Chips legend="먹을 때" all={WHEN} on={[when]} onPick={setWhen} />}
            <button className="wc-btn is-outline tw-start" onClick={() => { setMould(true); see(title); }}>곰팡이가 보여요</button></>}
        </>}
        <Hush thumb={thumb}>{it || late ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 반죽 부푼 것 보기 ── */

const DENT = ['바로 올라와요', '천천히 조금 올라와요', '그대로 꺼져 있어요'];

/** 시간이 되었다고 다 되었다고 하지 않는다. 자국을 사람이 고르고, 지나쳐도 버리라고 하지 않는다. */
export function DoughWatch({ thumb = false, name = '식빵 반죽', wait = 20, slow = 40 }: P & { name?: string; /** 다시 볼 때까지(분) */ wait?: number; /** 방이 찰 때 다시 볼 때까지(분) */ slow?: number } = {}) {
  const [dent, setDent] = useState(thumb ? DENT[1] : '');
  const [next, setNext] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setDent(s === 'up' || s === 'cold' ? DENT[0] : s === 'ready' || s === 'done' || s === 'failed' ? DENT[1] : s === 'over' ? DENT[2] : ''); setNext(''); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), cold = demo.is('cold'), more = cold ? slow : wait, i = DENT.indexOf(dent);
  const say = done ? '오븐에 넣었어요' : next === 'wait' ? `${more}분 뒤에 다시 봐요` : next === 'round' ? '다시 둥글려 한 번 더 부풀려요' : next === 'flat' ? '납작하게 구워요' : i === 0 ? '조금 더 둬요' : i === 1 ? '구울 때가 됐어요' : i === 2 ? '너무 부풀었어요' : '손가락으로 살짝 눌러 봐요';
  const sub = done ? '다음은 색을 보고 꺼내요' : next === 'wait' ? '알림은 한 번만 울려요. 그때도 눌러 보고 정해요' : next === 'round' ? '눌러서 가스를 빼고 둥글려요. 두 번째는 더 빨리 부풀어요' : next === 'flat' ? '판에 펴고 기름을 발라 구우면 돼요' : i === 0 ? (cold ? '방이 차서 천천히 부풀어요. 따뜻한 곳으로 옮겨도 돼요' : '아직 힘이 세요. 지금 구우면 속이 빽빽해요') : i === 1 ? '더 두면 힘이 빠져요. 오븐이 뜨거운지 먼저 봐요' : i === 2 ? '버리지 않아도 돼요. 두 가지로 살릴 수 있어요' : '밀가루를 묻히고 한 마디쯤 눌렀다가 떼요';
  const top = [58, 44, 40][i] ?? 50, deep = [4, 14, 26][i] ?? 0;
  const go = () => send.go();
  return (
    <States demo={demo} thumb={thumb} more={{ up: '더 둘 때', cold: '방이 참', ready: '구울 때', over: '지나침', done: '구움' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={name} title={say} sub={sub} />
        <Off demo={demo} text="보고 정하는 것은 그대로 할 수 있어요. 적은 것은 이어지면 보내요." />
        {!done && <svg className="by-pic" viewBox="0 0 420 180" role="img" aria-label={dent ? `누른 자국이 ${dent}` : '통에 담긴 반죽'}>
          <path className="body" d={`M66 160V${top + 24}C90 ${top - 6} 150 ${top - 6} 178 ${top}${dent ? `Q210 ${top + deep * 2} 242 ${top}` : `Q210 ${top - 5} 242 ${top}`}C270 ${top - 6} 330 ${top - 6} 354 ${top + 24}V160a8 8 0 0 1-8 8H74a8 8 0 0 1-8-8Z`} />
          <path className="line" d="M56 30v132a12 12 0 0 0 12 12h284a12 12 0 0 0 12-12V30" />
          {i === 0 && <path className="soft" d="M210 48V18m-9 9 9-9 9 9" />}{i === 1 && <path className="soft" d="M210 52V36m-6 6 6-6 6 6" />}
        </svg>}
        {!done && !next && <Kv rows={[['둔 때', '오후 1시 10분, 50분 지났어요'], ['방 온도', cold ? '17도' : '24도']]} />}
        {!done && !next && !thumb && <Chips legend="누른 자국이 어떻게 되나요?" area={ask} all={DENT} on={[dent]} onPick={(x) => { setDent(x); setBad(false); }} err={bad && '눌러 보고 골라 주세요. 지난 시간만으로는 알 수 없어요'} />}
        {!thumb && !done && !next && <>
          {i === 0 && <button className="wc-btn is-filled tw-start" onClick={() => { setNext('wait'); see(title); }}>{more}분 뒤에 알려 주세요</button>}
          {i === 2 && <div className="bk-even"><button className="wc-btn is-outline" onClick={() => { setNext('round'); see(title); }}>다시 둥글리기</button><button className="wc-btn is-outline" onClick={() => { setNext('flat'); see(title); }}>납작하게 굽기</button></div>}
          {i === 1 && <>{send.failed && <Line icon="error" warn>적지 못했어요. 구운 것은 그대로 진행해도 돼요</Line>}<Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="오븐에 넣었어요" busy="적는 중" again="다시 적기" onGo={go} /></>}
          {i < 0 && <button className="wc-btn is-outline tw-start" onClick={() => { setBad(true); ask.current?.querySelector('button')?.focus(); }}>오븐에 넣어도 되나요?</button>}</>}
        {!thumb && !done && next && <button className="wc-btn is-outline tw-start" onClick={() => { setNext(''); setDent(''); see(title); }}>다시 눌러 보기</button>}
        {done && <Kv rows={[['부푼 시간', '50분'], ['누른 자국', DENT[1]], ['방 온도', '24도']]} />}
        <Hush thumb={thumb}>{dent && !next && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 오븐 단 보기 ── */

export type Deck = { no: number; /** 비었으면 '' */ name: string; n: number; set: number; now: number; /** 남은 분. 지났으면 0보다 작다 */ left: number; /** 돌려 넣을 때 */ turn?: boolean };
const DECKS: Deck[] = [{ no: 1, name: '소금빵', n: 12, set: 200, now: 200, left: 6 }, { no: 2, name: '우유 식빵', n: 4, set: 180, now: 181, left: 14 }, { no: 3, name: '', n: 0, set: 220, now: 220, left: 0 }];
const deckState = (x: Deck) => (!x.name ? 'empty' : x.left < 0 ? 'past' : x.left === 0 ? 'look' : Math.abs(x.set - x.now) >= 15 ? 'heat' : x.turn ? 'turn' : 'bake');

/** 단은 오븐과 같은 차례로 둔다. 때가 되면 색을 보라고 하고, 사람이 꺼냈다고 눌러야 비운다. */
export function OvenDeck({ thumb = false, decks = DECKS }: P & { decks?: Deck[] } = {}) {
  const [all, setAll] = useState(decks);
  const [gone, setGone] = useState<Deck | null>(null);
  const [bad, setBad] = useState(0);
  const title = useRef<HTMLHeadingElement>(null), back = useRef<HTMLButtonElement>(null);
  const demo = useDemoState((s) => { const at = (no: number, x: Partial<Deck>) => decks.map((d) => (d.no === no ? { ...d, ...x } : d)); setAll(s === 'turn' ? at(2, { left: 9, turn: true }) : s === 'look' || s === 'failed' ? at(1, { left: 0 }) : s === 'past' ? at(1, { left: -3 }) : s === 'heat' ? at(2, { now: 150 }) : s === 'empty' ? decks.map((d) => ({ ...d, name: '' })) : decks); setGone(null); setBad(s === 'failed' ? 1 : 0); });
  const put = (no: number, x: Partial<Deck>) => { setAll(all.map((d) => (d.no === no ? { ...d, ...x } : d))); setBad(0); setGone(null); see(title); };
  const take = (d: Deck) => { if (demo.is('failed')) { setBad(d.no); return; } setAll(all.map((x) => (x.no === d.no ? { ...x, name: '' } : x))); setGone(d); setBad(0); see(back); };
  const hot = [...all].sort((a, b) => a.left - b.left).find((x) => ['past', 'look'].includes(deckState(x))), odd = all.find((x) => deckState(x) === 'heat'), turn = all.find((x) => deckState(x) === 'turn'), next = all.filter((x) => x.name).sort((a, b) => a.left - b.left)[0];
  const say = hot ? `${hot.no}단 ${hot.name} 색을 봐요` : odd ? `${odd.no}단이 ${odd.now < odd.set ? '덜 뜨거워요' : '너무 뜨거워요'}` : turn ? `${turn.no}단을 돌려 넣어요` : next ? `${next.left}분 뒤에 ${next.no}단을 봐요` : '오븐이 비었어요';
  const text = (x: Deck) => ({ empty: `비었어요. 지금 ${x.now}도`, past: `볼 때가 ${-x.left}분 지났어요`, look: '지금 색을 볼 때예요', heat: `${x.left}분 남음. 정한 온도 ${x.set}도, 지금 ${x.now}도`, turn: `${x.left}분 남음. 앞뒤를 돌려 넣을 때예요`, bake: `${x.left}분 남음. ${x.now}도` })[deckState(x)];
  return (
    <States demo={demo} thumb={thumb} more={{ turn: '돌려 넣을 때', look: '색을 볼 때', past: '때가 지남', heat: '온도가 다름', empty: '모두 빔' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="오븐, 오후 2시 40분" title={say} sub={hot ? '장갑을 끼고 문 옆에 서서 열어요. 때가 됐어도 색이 옅으면 더 구워요' : odd ? '문이 꼭 닫혔는지 봐요. 오븐은 앱이 켜거나 끄지 않아요' : turn ? '안쪽이 더 뜨거워서 한 번 돌리면 색이 고르게 나요' : next ? '때가 되면 한 번 알려요' : '남은 열이 있어요. 닦기 전에 식혀 주세요'} />
        <Off demo={demo} text="남은 때는 이 기기에서 계속 세요. 온도는 오븐에서 봐 주세요." />
        <svg className="by-pic" viewBox={`0 0 420 ${all.length * 66 + 6}`} role="img" aria-label={all.map((x) => `${x.no}단 ${x.name || '빔'}`).join(', ')}>
          {all.map((x, i) => { const y = i * 66 + 4; return <g key={x.no}><rect className="deck" data-s={deckState(x)} x="4" y={y} width="412" height="58" rx="6" /><text x="14" y={y + 37}>{x.no}단</text>{x.name && Array.from({ length: Math.min(x.n, 6) }, (_, k) => <path key={k} className="bun" d={`M${76 + k * 40} ${y + 44}a15 15 0 0 1 30 0Z`} />)}<path className="line" d={`M66 ${y + 47}h250`} />{x.name && <text x="334" y={y + 37}>{x.left > 0 ? `${x.left}분` : '볼 때'}</text>}</g>; })}
        </svg>
        <ol className="by-rows">{all.slice(0, thumb ? 2 : 99).map((x) => { const s = deckState(x), own = `${x.no}단 ${x.name}`; return <li key={x.no}><span className="ai-grow"><b>{x.no}단 {x.name ? `${x.name} ${x.n}개` : ''}</b><span className={s === 'past' || s === 'heat' ? 'fw-low' : undefined}>{text(x)}</span></span>
          {!thumb && x.name && <span className="wc-row">{s === 'turn' && <button className="wc-btn is-outline" aria-label={`${own} 돌려 넣었어요`} onClick={() => put(x.no, { turn: false })}>돌려 넣었어요</button>}{(s === 'look' || s === 'past') && <button className="wc-btn is-outline" aria-label={`${own} 2분 더 굽기`} onClick={() => put(x.no, { left: 2 })}>2분 더 굽기</button>}<button className={`wc-btn ${s === 'look' || s === 'past' ? 'is-filled' : 'is-outline'}`} aria-label={`${own} 꺼냈어요`} onClick={() => take(x)}>꺼냈어요</button></span>}
          {bad === x.no && <small className="cr-warn" role="alert">적지 못했어요. 빵은 꺼내고 다시 눌러 주세요</small>}</li>; })}</ol>
        {gone && !thumb && <Undo at={back} text={`${gone.no}단 ${gone.name}을 꺼냈어요`} onBack={() => { setAll(all.map((x) => (x.no === gone.no ? gone : x))); setGone(null); see(title); }} />}
        <Hush thumb={thumb}>{hot ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 내일 구울 수 ── */

export type Past = { d: string; sold: number; left: number; /** 다 떨어진 때 */ gone?: string };
export type Plan = { k: string; name: string; past: Past[]; /** 맡아 둔 수 */ held: number };
const PLANS: Plan[] = [{ k: 'salt', name: '소금빵', held: 6, past: [{ d: '12월 1일', sold: 36, left: 4 }, { d: '12월 8일', sold: 40, left: 0, gone: '4시쯤' }, { d: '12월 15일', sold: 34, left: 6 }, { d: '12월 22일', sold: 40, left: 0, gone: '5시쯤' }] }, { k: 'loaf', name: '우유 식빵', held: 2, past: [{ d: '12월 1일', sold: 11, left: 1 }, { d: '12월 8일', sold: 9, left: 3 }, { d: '12월 15일', sold: 10, left: 2 }, { d: '12월 22일', sold: 12, left: 0, gone: '6시쯤' }] }];

/** 어림한 만큼은 사이로 쓰고 칸에 넣지 않는다. 일찍 떨어진 날은 더 팔렸을 수 있다고 쓴다. */
export function BakeCount({ thumb = false, plans = PLANS }: P & { plans?: Plan[] } = {}) {
  const [v, setV] = useState<Record<string, string>>({});
  const [bad, setBad] = useState<Record<string, string>>({});
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setV(s === 'less' ? { salt: '4', loaf: '11' } : s === 'done' || s === 'failed' ? { salt: '44', loaf: '11' } : {}); setBad(s === 'less' ? { salt: 'less' } : {}); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), all = demo.is('few') ? plans.map((x) => ({ ...x, past: x.past.slice(-2) })) : plans;
  const guess = (x: Plan) => { if (x.past.length < 3) return ''; const low = Math.min(...x.past.map((y) => y.sold)), high = Math.max(...x.past.map((y) => (y.gone ? Math.ceil(y.sold * 1.1) : y.sold))); return `${low}개에서 ${high}개 사이`; };
  const why = (x: Plan) => { const g = x.past.filter((y) => y.gone).length; return x.past.length < 3 ? `화요일을 ${x.past.length}번만 모았어요. 네 번쯤 모이면 어림할 수 있어요` : g ? `네 번 가운데 ${g}번은 일찍 떨어졌어요. 있었으면 더 팔렸을 수 있어요` : '모두 조금씩 남았어요'; };
  const go = () => { const b = Object.fromEntries(all.flatMap((x) => (!v[x.k] ? [[x.k, 'none']] : Number(v[x.k]) < x.held ? [[x.k, 'less']] : []))); setBad(b); const to = all.find((x) => b[x.k]); if (to) { focusIn(box, to.k); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ few: '모은 날이 적음', less: '맡아 둔 수보다 적음', done: '정함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 29일 화요일" title={done ? '내일 구울 수를 정했어요' : '내일 몇 개 구울까요?'} sub={done ? '새벽 4시까지 바꿀 수 있어요' : '지난 화요일을 보고 정해요. 날씨나 행사는 여기에 없으니 함께 생각해 주세요'} />
        <Off demo={demo} text="마지막으로 받은 수예요. 정한 것은 이어지면 보내요." />
        {done ? <><Kv rows={all.map((x) => [x.name, `${v[x.k]}개. 맡아 둔 ${x.held}개를 넣은 수`])} />{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { const keepV = v; demo.set('normal'); setV(keepV); see(title); }}>바꾸기</button>}</> : <div ref={box} className="by-breads">{all.slice(0, thumb ? 1 : 99).map((x) => <section key={x.k} data-id={x.k}><h4>{x.name}</h4>
          <table className="by-week"><caption className="wc-visually-hidden">{x.name}, 지난 화요일</caption><thead><tr><th scope="col">화요일</th><th scope="col">판 수</th><th scope="col">남은 수</th><th scope="col">떨어진 때</th></tr></thead><tbody>{x.past.map((y) => <tr key={y.d}><td>{y.d}</td><td>{y.sold}</td><td>{y.left}</td><td>{y.gone ? <b>{y.gone}</b> : '안 떨어짐'}</td></tr>)}</tbody></table>
          <Line icon="info">{guess(x) && <b>{guess(x)}. </b>}{why(x)}</Line>
          {!thumb && <Field label={`${x.name} 구울 수`} unit="개" value={v[x.k] ?? ''} onChange={(y) => { setV({ ...v, [x.k]: digits(y).slice(0, 4) }); setBad({ ...bad, [x.k]: '' }); }} hint={`맡아 둔 ${x.held}개를 넣어서 적어요`} err={bad[x.k] === 'none' ? '구울 수를 적어 주세요. 안 구우면 0을 적어요' : bad[x.k] === 'less' && `맡아 둔 ${x.held}개보다 적어요`} />}</section>)}</div>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 적은 수는 그대로 있어요</Line>}<Go send={send} demo={demo} label="이만큼 굽기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
      </div>
    </States>
  );
}

/* ── 남은 빵 나누기 ── */

export type Left = { k: string; name: string; n: number; won: number; /** 내일 파는 값 */ cheap: number; /** 내일 팔거나 나눌 수 없는 까닭 */ only?: string };
const LEFTS: Left[] = [{ k: 'salt', name: '소금빵', n: 5, won: 2800, cheap: 1900 }, { k: 'loaf', name: '우유 식빵', n: 2, won: 5500, cheap: 3800 }, { k: 'cream', name: '생크림빵', n: 3, won: 3500, cheap: 0, only: '크림이 들어 있어 내일 팔거나 나누지 않아요' }];
const TO = [{ k: 'cheap', name: '내일 싸게 팔기' }, { k: 'share', name: '나눔' }, { k: 'bin', name: '버리기' }];

/** 합이 맞아야 끝낸다. 나눌 수 없으면 까닭을 쓰고, 버린 것도 센다. */
export function BreadLeft({ thumb = false, breads = LEFTS, place = { name: '한마음 나눔 냉장고', max: 6, until: '오늘 저녁 9시' } }: P & { breads?: Left[]; /** 나눔을 받는 곳 */ place?: { name: string; max: number; until: string } } = {}) {
  const [v, setV] = useState<Record<string, number>>({});
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { const full = { 'salt-share': 4, 'salt-cheap': 1, 'loaf-cheap': 2, 'cream-bin': 3 }; setV(s === 'done' || s === 'failed' ? full : s === 'part' || s === 'off' ? { 'salt-share': 3, 'cream-bin': 3 } : s === 'full' ? { 'salt-share': 2, 'cream-bin': 3 } : {}); setBad(s === 'off' ? 'salt' : ''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), room = demo.is('full') ? 2 : place.max;
  const at = (b: string, t: string) => v[`${b}-${t}`] ?? 0, rest = (x: Left) => x.n - TO.reduce((a, t) => a + at(x.k, t.k), 0), sum = (t: string) => breads.reduce((a, x) => a + at(x.k, t), 0);
  const left = breads.reduce((a, x) => a + rest(x), 0), total = breads.reduce((a, x) => a + x.n, 0);
  const go = () => { const to = breads.find((x) => rest(x)); if (to) { setBad(to.k); focusIn(list, to.k); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ part: '나누는 중', full: '받는 곳이 참', off: '수가 안 맞음', done: '끝냄' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일, 문 닫을 때" title={demo.is('empty') ? '남은 빵이 없어요' : done ? '남은 빵을 모두 나눴어요' : left ? `갈 곳을 정할 빵 ${left}개` : '모두 정했어요'} sub={demo.is('empty') ? '오늘은 정할 것이 없어요' : done ? '내일 파는 빵에는 구운 날을 값 옆에 붙여 주세요' : `오늘 남은 빵은 ${total}개예요. 많거나 적은 것은 날마다 달라요`} />
        <Off demo={demo} text="나눈 수는 이 기기에 남아 있어요. 받는 곳에는 전화로 물어봐 주세요." />
        {!done && !demo.is('empty') && <><Kv rows={[[place.name, `${room}개까지 받아요. ${place.until}까지`]]} />
          <ul ref={list} className="ph-pairs">{breads.slice(0, thumb ? 1 : 99).map((x) => <li key={x.k} data-id={x.k} data-bad={bad === x.k ? '' : undefined}><h4>{x.name} {x.n}개</h4>{x.only && <Line icon="info">{x.only}</Line>}
            {TO.filter((t) => !x.only || t.k === 'bin').map((t) => <Count key={t.k} name={t.name} what={`${x.name} ${t.name}`} note={t.k === 'cheap' ? `${won(x.cheap)}, 12월 28일에 구움` : t.k === 'share' && sum('share') >= room ? '받는 곳이 다 찼어요' : undefined} n={at(x.k, t.k)} unit="개" max={rest(x) && (t.k !== 'share' || sum('share') < room) ? 999 : 0} onSet={(n) => { setV({ ...v, [`${x.k}-${t.k}`]: n }); setBad(''); }} />)}
            {bad === x.k ? <small className="cr-warn" role="alert">{rest(x)}개를 아직 안 정했어요. 모두 정해야 끝낼 수 있어요</small> : <small className="wc-muted">{rest(x) ? `아직 ${rest(x)}개 남음` : '다 정했어요'}</small>}</li>)}</ul></>}
        {done && <Kv rows={[['내일 싸게 팔기', `${sum('cheap')}개`], [place.name, `${sum('share')}개, ${place.until}까지 보내요`], ['버리기', `${sum('bin')}개`]]} />}
        {!thumb && !done && !demo.is('empty') && <>{send.failed && <Line icon="error" warn>남기지 못했어요. 나눈 수는 그대로 있어요</Line>}<Go send={send} demo={demo} label="끝내기" busy="남기는 중" again="다시 남기기" onGo={go} /></>}
        <Hush thumb={thumb}>{!done && Object.keys(v).length ? (left ? `아직 ${left}개 남음` : '모두 정했어요') : ''}</Hush>
      </div>
    </States>
  );
}

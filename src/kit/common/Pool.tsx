import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { useSend } from './send';
import { States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './bank.css';
import './florist.css';
import './pool.css';

/*
 * WSDS 1.42.0 수영장 8종.
 * 사람과 수영장, 값은 지어낸 예시다. 알맞은 숫자, 바꾸는 때, 기다리는 때, 레인의 도는 쪽은 앱이 넘긴다.
 * 물을 보는 일과 다시 여는 일은 사람이 한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;
const HAVE = '있어요', NONE = '없어요';
const Call = ({ children = '119에 전화하기' }: { children?: string }) => <a className="wc-btn is-filled tw-start" href="tel:119"><Icon name="call" size={20} />{children}</a>;
/** 그대로 읽을 말을 한 문장씩 보인다. */
const Say = ({ text }: { text: string }) => <blockquote className="ai-box fw-say">{text.split(/(?<=[.?]) /).map((x) => <span key={x}>{x}</span>)}</blockquote>;
const focusIn = (r: { current: HTMLElement | null }, k: string) => setTimeout(() => r.current?.querySelector<HTMLElement>(`[data-id="${k}"] :is(button, input)`)?.focus());

/* ── 물에 들어가기 전에 ── */

export type Rest = { k: string; ask: string; /** 오늘 쉬는 까닭 */ why: string };
const RESTS: Rest[] = [{ k: 'belly', ask: '배탈이 났거나 나은 지 얼마 안 됐나요?', why: '같은 물을 쓰는 사람에게 옮을 수 있어요' }, { k: 'drink', ask: '오늘 술을 드신 적이 있나요?', why: '물속에서는 몸이 생각대로 움직이지 않을 수 있어요' }, { k: 'cut', ask: '아물지 않은 상처가 있나요?', why: '상처가 덧날 수 있어요' }];

/** 답한 것을 직원에게 보내지 않는다. 쉬는 사람에게 날 바꾸기와 돈 돌려받기를 같은 크기로 둔다. */
export function SwimReady({ thumb = false, rests = RESTS }: P & { /** 오늘 쉬는 기준. 앱이 넘긴다 */ rests?: Rest[] } = {}) {
  const [v, setV] = useState<Record<string, string>>({});
  const [did, setDid] = useState<string[]>([]);
  const [who, setWho] = useState('');
  const [bad, setBad] = useState('');
  const [end, setEnd] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => {
    const fine = { ...Object.fromEntries(rests.map((x) => [x.k, NONE])), kid: NONE }, on = ['washed', 'done', 'failed'].includes(s);
    setV(on ? fine : s === 'rest' ? { ...fine, [rests[0]?.k]: HAVE } : s === 'kid' || s === 'alone' ? { ...fine, kid: HAVE } : {});
    setDid(on || s === 'kid' || s === 'alone' ? ['wash', 'toilet'] : []); setWho(s === 'kid' ? '한가을' : ''); setBad(s === 'alone' ? 'who' : ''); setEnd(s === 'moved' ? 'day' : ''); send.reset();
  });
  const send = useSend(demo, title), done = send.done || demo.is('done'), rest = rests.find((x) => v[x.k] === HAVE);
  const set = (k: string, x: string) => { setV({ ...v, [k]: x }); setBad(''); };
  const go = () => { const to = [...rests.map((x) => x.k), 'kid'].find((k) => !v[k]) ?? (v.kid === HAVE && !who.trim() ? 'who' : ['wash', 'toilet'].find((k) => !did.includes(k))); if (to) { setBad(to); focusIn(box, to); return; } send.go(); };
  const say = end ? (end === 'day' ? '다른 날로 바꿨어요' : '돈을 돌려드려요') : done ? '들어가도 돼요' : rest ? '오늘은 물에 들어가지 않아요' : '들어가기 전에 살펴봐요';
  return (
    <States demo={demo} thumb={thumb} more={{ washed: '다 함', rest: '오늘은 쉼', kid: '아이와 함께', alone: '함께할 어른이 없음', moved: '날을 바꿈', done: '들어감' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="물에 들어가기 전에" title={say} sub={end ? '답한 것은 보내지 않고 지웠어요' : done ? '준비 운동을 하고 천천히 들어가세요' : rest ? rest.why : '답한 것은 이 화면에서만 쓰고 닫으면 지워요'} />
        <Off demo={demo} text="답할 수는 있어요. 들어갈 때는 안내대에 말해 주세요." />
        {!done && !end && <div ref={box} className="fw-asks">
          {rests.slice(0, thumb ? 2 : 9).map((x) => <div key={x.k} data-id={x.k}><Chips legend={x.ask} all={[NONE, HAVE]} on={[v[x.k] ?? '']} onPick={(y) => set(x.k, y)} err={bad === x.k && '있는지 없는지 골라 주세요'} /></div>)}
          {!rest && !thumb && <><div data-id="kid"><Chips legend="함께 온 아이가 있나요?" all={[NONE, HAVE]} on={[v.kid ?? '']} onPick={(y) => set('kid', y)} err={bad === 'kid' && '있는지 없는지 골라 주세요'} /></div>
            {v.kid === HAVE && <div data-id="who"><Field label="아이와 같이 물에 들어갈 어른" value={who} onChange={(x) => { setWho(x); setBad(''); }} hint="물 밖에서 보는 분 말고 함께 들어갈 분이에요" err={bad === 'who' && '같이 들어갈 어른을 적어 주세요. 없으면 아이는 물에 들어가지 않아요'} /></div>}
            <div className="ph-ticks"><div data-id="wash"><Check on={did.includes('wash')} onFlip={() => { setDid(flip(did, 'wash')); setBad(''); }} title="비누로 씻었어요" note={bad === 'wash' ? <span className="cr-warn">씻은 뒤에 눌러 주세요</span> : '땀과 화장품이 물을 지키는 약을 줄여요. 1분이면 돼요'} /></div>
              <div data-id="toilet"><Check on={did.includes('toilet')} onFlip={() => { setDid(flip(did, 'toilet')); setBad(''); }} title="화장실에 다녀왔어요" note={bad === 'toilet' ? <span className="cr-warn">다녀온 뒤에 눌러 주세요</span> : '아이는 물놀이 중에도 자주 데려가 주세요'} /></div></div></>}
        </div>}
        {!thumb && rest && !end && !done && <div className="bk-even"><button className="wc-btn is-outline" onClick={() => { setEnd('day'); see(title); }}>다른 날로 바꾸기</button><button className="wc-btn is-outline" onClick={() => { setEnd('money'); see(title); }}>돈 돌려받기</button></div>}
        {end && <Kv rows={[[end === 'day' ? '바꾼 표' : '돌려드릴 돈', end === 'day' ? '한 달 안에 아무 날이나 쓸 수 있어요' : won(5000)], ['안내대에 알린 것', '오늘은 들어가지 않아요. 까닭은 알리지 않았어요']]} />}
        {done && v.kid === HAVE && <Kv rows={[['함께 들어갈 어른', who]]} />}
        {!thumb && !rest && !done && !end && <>{send.failed && <Line icon="error" warn>문을 열지 못했어요. 안내대에 말해 주세요</Line>}<Go send={send} demo={demo} label="들어가기" busy="문을 여는 중" again="다시 열기" onGo={go} /></>}
        <Hush thumb={thumb}>{rest && !end ? `${say}. ${rest.why}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 레인 고르기 ── */

export type Lane = { no: number; name: string; /** 누구에게 맞는지 */ note: string; now: number; max: number; /** 도는 법 */ way: string; /** 쓸 수 없는 까닭 */ off?: string; walk?: boolean };
const LANES: Lane[] = [{ no: 1, name: '걷기', note: '물속에서 걸어요', now: 4, max: 10, way: '오른쪽으로 걸어요', walk: true }, { no: 2, name: '천천히', note: '벽에서 자주 쉬어도 돼요', now: 2, max: 8, way: '오른쪽으로 가서 시계 반대 방향으로 돌아요' }, { no: 3, name: '보통', note: '두세 바퀴를 이어 가요', now: 5, max: 8, way: '오른쪽으로 가서 시계 반대 방향으로 돌아요' }, { no: 4, name: '이어서', note: '열 바퀴 넘게 쉬지 않아요', now: 3, max: 8, way: '오른쪽으로 가서 시계 반대 방향으로 돌아요' }, { no: 5, name: '강습', note: '3시 50분까지 강습이 써요', now: 8, max: 8, way: '', off: '강습이 쓰고 있어요. 3시 50분에 비어요' }];
const FAR = ['걸을래요', '한 번 가면 쉬어요', '두세 바퀴 가요', '열 바퀴 넘게 가요'];

/** 맞는 레인을 알려 주되 미리 고르지 않는다. 느린 레인을 못하는 사람 자리라고 하지 않는다. */
export function LanePick({ thumb = false, lanes = LANES }: P & { lanes?: Lane[] } = {}) {
  const [far, setFar] = useState('');
  const [no, setNo] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setFar(['fit', 'done', 'failed', 'full'].includes(s) ? FAR[2] : ''); setNo(s === 'done' || s === 'failed' ? '3' : ''); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const all = lanes.map((x) => (demo.is('packed') && !x.off ? { ...x, now: x.max } : demo.is('full') && x.no === 3 ? { ...x, now: x.max } : x)).map((x) => ({ ...x, off: x.off ?? (x.now >= x.max ? '지금 꽉 찼어요' : undefined) }));
  const open = all.filter((x) => !x.off), fit = all[FAR.indexOf(far)], it = all.find((x) => String(x.no) === no);
  const go = () => { if (!it) { setBad(true); first(ways); return; } send.go(); };
  const say = done && it ? `${it.no}번 레인으로 가요` : !open.length ? '레인이 모두 찼어요' : !fit ? '쉬지 않고 얼마나 가나요?' : fit.off ? `${fit.no}번 레인이 맞는데 지금은 찼어요` : `${fit.no}번 레인이 맞아요`;
  return (
    <States demo={demo} thumb={thumb} more={{ fit: '맞는 레인', full: '맞는 레인이 참', packed: '모두 참', done: '고름' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="레인 고르기" title={say} sub={done ? '들어갈 때 벽에 있는 분께 들어간다고 알려 주세요' : !open.length ? '3시 50분에 강습이 끝나면 5번 레인이 비어요' : fit?.off ? '옆 레인도 괜찮아요. 벽에서 먼저 보내 주면 돼요' : '느려도 빨라도 괜찮아요. 가다가 바꿔도 돼요'} />
        <Off demo={demo} text="사람 수가 바뀌었을 수 있어요. 물을 보고 골라 주세요." />
        <svg className="pz-map" viewBox={`0 0 400 ${lanes.length * 36 + 4}`} role="img" aria-label={all.map((x) => `${x.no}번 ${x.name}, 지금 ${x.now}명`).join('. ')}>
          {all.map((x, i) => { const y = i * 36 + 2; return <g key={x.no}><rect className={String(x.no) === no ? 'on' : 'water'} x="2" y={y} width="396" height="36" /><text x="12" y={y + 24}>{x.no} {x.name}</text>{!x.off && !x.walk && <path className="flow" d={`M104 ${y + 26}H384v-16H104m8-5-8 5 8 5M376 ${y + 21}l8 5-8 5`} />}{Array.from({ length: Math.min(x.now, 10) }, (_, k) => <circle key={k} className="head" cx={122 + k * 26} cy={y + (x.walk || x.off ? 18 : k % 2 ? 10 : 26)} r="5" />)}</g>; })}
        </svg>
        {!done && open.length > 0 && <Chips legend="쉬지 않고 가는 만큼" all={thumb ? FAR.slice(0, 2) : FAR} on={[far]} onPick={(x) => { setFar(x); setBad(false); }} />}
        {!done && !thumb && <Choose legend="레인" area={ways} ways={all.map((x) => ({ k: String(x.no), off: !!x.off, title: `${x.no}번 ${x.name}${fit?.no === x.no ? ', 맞는 레인' : ''}`, note: x.off ?? `${x.note}. 지금 ${x.now}명` }))} on={no} onPick={(k) => { setNo(k); setBad(false); }} err={bad && '레인을 골라 주세요'} />}
        {!thumb && it && <Kv rows={[['도는 법', it.way], ...(it.walk ? [] : [['앞지르기', '벽에서만 해요. 뒤에 빠른 분이 오면 벽에서 먼저 보내 주세요'] as [string, string]]), ['쉴 때', '벽 오른쪽에 붙어서 돌아 나갈 자리를 비워 둬요']]} />}
        {!thumb && !done && open.length > 0 && <>{send.failed && <Line icon="error" warn>자리를 잡지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label={it ? `${it.no}번 레인으로 가기` : '레인으로 가기'} busy="알아보는 중" again="다시 하기" onGo={go} /></>}
        <Hush thumb={thumb}>{fit && !done ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 수영 반 고르기 ── */

const CANS = [{ k: 'fear', t: '물이 무서워요', to: 'calm' }, { k: 'new', t: '처음이에요', to: 'calm' }, { k: 'face', t: '얼굴을 물에 넣어요', to: 'float' }, { k: 'float', t: '힘을 빼고 떠요', to: 'float' }, { k: 'swim', t: '25m를 쉬지 않고 가요', to: 'four' }];
export type SwimCourse = { k: string; name: string; /** 물 깊이 */ deep: string; /** 한 선생님이 맡는 수 */ each: number; when: string; won: number; left: number; /** 기다리는 사람 */ wait?: number; why: string };
const COURSES: SwimCourse[] = [{ k: 'calm', name: '물과 친해지기', deep: '90cm, 서면 가슴 아래', each: 5, when: '화·목 저녁 7시', won: 60000, left: 2, why: '물에 서서 숨쉬기부터 천천히 해요' }, { k: 'float', name: '뜨기와 발차기', deep: '1m 20cm', each: 8, when: '월·수·금 아침 7시', won: 80000, left: 3, why: '물에 얼굴을 넣을 수 있으면 바로 뜨기를 해요' }, { k: 'four', name: '네 가지 영법', deep: '1m 40cm', each: 12, when: '월·수·금 저녁 8시', won: 80000, left: 0, wait: 3, why: '쉬지 않고 갈 수 있으면 다른 영법을 배워요' }];

/** 나이와 다닌 기간을 묻지 않는다. 맞는 반을 알려 주고 고르는 것은 본인이 한다. */
export function SwimClass({ thumb = false, courses = COURSES }: P & { courses?: SwimCourse[] } = {}) {
  const [can, setCan] = useState<string[]>([]);
  const [way, setWay] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), cans = useRef<HTMLFieldSetElement>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setCan(s === 'fear' ? ['fear'] : ['match', 'done', 'failed'].includes(s) ? ['face', 'float'] : s === 'full' || s === 'wait' ? ['face', 'float', 'swim'] : []); setWay(s === 'done' || s === 'failed' ? 'float' : s === 'full' || s === 'wait' ? 'four' : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done', 'wait');
  const to = can.includes('fear') ? 'calm' : [...CANS].reverse().find((x) => can.includes(x.k))?.to, fit = courses.find((x) => x.k === to), it = courses.find((x) => x.k === way), full = !!it && !it.left;
  const go = () => { if (!fit) { setBad('can'); cans.current?.querySelector('button')?.focus(); return; } if (!it) { setBad('way'); first(ways); return; } send.go(); };
  const say = done && it ? (full ? `${it.wait! + 1}번째로 기다려요` : `${it.name} 반에 들어갔어요`) : fit ? `${fit.name} 반이 맞아요` : '지금 무엇을 할 수 있나요?';
  return (
    <States demo={demo} thumb={thumb} more={{ fear: '물이 무서움', match: '맞는 반', full: '다 찬 반', wait: '기다림', done: '신청함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="수영 반 고르기" title={say} sub={done ? (full ? '자리가 나면 문자로 물어볼게요. 돈은 그때 내요' : '첫날 해 보고 다른 반으로 바꿀 수 있어요') : fit ? fit.why : '나이나 다닌 기간은 묻지 않아요. 할 수 있는 것을 모두 골라 주세요'} />
        <Off demo={demo} text="신청할 수 없어요. 고른 것은 그대로 있어요." />
        {!done && <Chips legend="지금 할 수 있는 것" area={cans} all={(thumb ? CANS.slice(0, 3) : CANS).map((x) => x.t)} on={CANS.filter((x) => can.includes(x.k)).map((x) => x.t)} onPick={(t) => { setCan(flip(can, CANS.find((x) => x.t === t)!.k)); setBad(''); }} err={bad === 'can' && '하나라도 골라 주세요. 처음이면 처음이라고 골라요'} />}
        {!done && fit && <Choose legend="반" area={ways} ways={courses.slice(0, thumb ? 2 : 9).map((x) => ({ k: x.k, title: `${x.name}${x.k === fit.k ? ', 맞는 반' : ''}`, note: `${x.when}. ${won(x.won)}. 깊이 ${x.deep}. 선생님 한 분에 ${x.each}명. ${x.left ? `${x.left}자리 남음` : `다 찼어요. ${x.wait}명이 기다려요`}` }))} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '반을 골라 주세요. 맞는 반이 아니어도 돼요'} />}
        {!done && fit && !thumb && <Line icon="swap_horiz">첫날 해 보고 다른 반으로 바꿀 수 있어요. 돈을 더 내지 않아요</Line>}
        {done && it && <Kv rows={[['반', it.name], ['때', it.when], ['물 깊이', it.deep], ['값', full ? '자리가 난 뒤에 내요' : won(it.won)], ['가져올 것', '수영복, 수영모, 물안경']]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>신청하지 못했어요. 돈은 나가지 않았어요</Line>}<Go send={send} demo={demo} label={!it ? '신청하기' : full ? '자리가 나면 알려 주세요' : `${won(it.won)} 신청하기`} busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Hush thumb={thumb}>{fit && !done ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 지키는 자리 바꾸기 ── */

const DUTY = [{ k: 'tube', t: '구조 튜브를 들었어요', why: '바로 뛰어들 수 있게 들고 가요' }, { k: 'scan', t: '바닥부터 물 위까지 훑었어요', why: '걸어오면서 맡을 곳을 모두 봐요' }, { k: 'hear', t: '지켜볼 것을 들었어요', why: '둘 다 물을 보면서 말로 해요' }];

/** 오는 사람이 누른 뒤에만 보는 사람이 바뀐다. 떠나는 사람이 눌러서 끝낼 수 없다. */
export function GuardTurn({ thumb = false, need = 2 }: P & { /** 함께 물을 봐야 하는 사람 수. 앱이 넘긴다 */ need?: number } = {}) {
  const [did, setDid] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const [called, setCalled] = useState(false);
  const [out, setOut] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setDid(s === 'coming' ? ['tube'] : s === 'failed' ? DUTY.map((x) => x.k) : []); setBad(''); setCalled(false); setOut(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), late = demo.is('late') && !done, few = demo.is('alone') && !done, early = demo.is('normal');
  const now = done ? '정다온' : '한가을';
  const go = () => { const to = DUTY.find((x) => !did.includes(x.k)); if (to) { setBad(to.k); focusIn(box, to.k); return; } send.go(); };
  const say = done ? '보는 사람이 바뀌었어요' : few ? (out ? '물에서 나오게 하고 있어요' : '물을 보는 사람이 모자라요') : late ? '바꿀 사람이 아직 안 왔어요' : early ? '12분 뒤에 바꿔요' : '이제 바꿔요';
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '바꿀 때', coming: '오는 중', late: '늦어짐', alone: '한 명뿐', done: '바꿈' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="깊은 쪽 감시탑" title={say} sub={done ? '한가을 님은 물을 보면서 내려와 10분 쉬어요' : few ? `${need}명이 함께 봐야 해요. 지금은 1명이에요` : late ? '자리를 비우지 않아요. 기다리는 동안에도 물을 봐요' : '정다온 님이 와서 넘겨받아요'} />
        <Off demo={demo} text="바꾸는 것은 말로 해요. 적은 것은 이어지면 보내요." />
        <p className="pz-now"><span>지금 물을 보는 사람</span><b>{now}</b></p>
        {few && !thumb && (out ? <Line icon="check">한 명이 더 올 때까지 다시 들이지 않아요</Line> : <button className="wc-btn is-filled tw-start" onClick={() => { setOut(true); see(title); }}>모두 물에서 나오게 하기</button>)}
        {late && !thumb && (called ? <Line icon="check">정다온 님을 불렀어요. 5분 안에 안 오면 쉬는 분을 불러요</Line> : <button className="wc-btn is-filled tw-start" onClick={() => { setCalled(true); see(title); }}><Icon name="call" size={20} />바꿀 사람 부르기</button>)}
        {!done && !few && !late && <section className="ai-box"><h4>한가을 님이 말로 넘길 것</h4><Kv rows={[['지켜볼 분', '3번 레인, 파란 모자. 자주 쉬어요'], ['잘 안 보이는 곳', '창가 쪽. 물이 눈부셔요']]} /></section>}
        {!done && !few && !late && !early && !thumb && <><h4>정다온 님이 할 것</h4><div ref={box} className="ph-ticks">{DUTY.map((x) => <div key={x.k} data-id={x.k}><Check on={did.includes(x.k)} onFlip={() => { setDid(flip(did, x.k)); setBad(''); }} title={x.t} note={bad === x.k ? <span className="cr-warn">한 뒤에 눌러 주세요. 그때까지 한가을 님이 봐요</span> : x.why} /></div>)}</div>
          {send.failed && <Line icon="error" warn>적지 못했어요. 말로 바꾼 뒤에 다시 눌러 주세요</Line>}
          <Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="정다온: 이제 제가 봐요" busy="바꾸는 중" again="정다온: 이제 제가 봐요" onGo={go} /></>}
        {done && <Kv rows={[['다음에 바꿀 때', '오후 3시 30분'], ['쉬는 분', '한가을, 3시 10분까지']]} />}
        <Hush thumb={thumb}>{done ? `지금 물을 보는 사람 ${now}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 쉬는 때 물속 살피기 ── */

const SEEN = '바닥까지 보여요', THING = '물건이 있어요', CLOUDY = '바닥이 안 보여요';
const ZONES = ['얕은 쪽', '가운데', '깊은 쪽'];

/** 모두 나온 뒤에만 살핀다. 바닥이 안 보이는 곳이 있으면 열지 않고, 때가 되어도 저절로 열지 않는다. */
export function PoolBreak({ thumb = false, zones = ZONES }: P & { zones?: string[] } = {}) {
  const [at, setAt] = useState('');
  const [got, setGot] = useState<Record<string, string>>({});
  const [took, setTook] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => {
    const all = Object.fromEntries(zones.map((z) => [z, SEEN])), last = zones[zones.length - 1];
    setAt(['normal', 'offline'].includes(s) ? '' : s === 'clearing' ? 'out' : s === 'person' ? 'person' : 'look');
    setGot(s === 'found' ? { ...all, [zones[1]]: THING } : s === 'cloudy' ? { ...all, [last]: CLOUDY } : s === 'done' || s === 'failed' ? all : {}); setTook([]); setBad(''); send.reset();
  });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const left = zones.filter((z) => !got[z]), dim = zones.filter((z) => got[z] === CLOUDY), things = zones.filter((z) => got[z] === THING && !took.includes(z));
  const to = (x: string) => { setAt(x); setBad(''); see(title); };
  const go = () => { const z = left[0] ?? things[0]; if (z) { setBad(z); setTimeout(() => (left[0] ? list.current?.querySelector<HTMLElement>(`[data-id="${z}"] button`) : list.current?.querySelector<HTMLElement>(`[data-id="${z}"] input`))?.focus()); return; } send.go(); };
  const say = done ? '다시 열었어요' : at === 'person' ? '먼저 물에서 꺼내요' : at === 'out' ? '모두 나왔는지 봐요' : at === '' ? '10분 뒤에 쉬는 때예요' : dim.length ? `${dim[0]} 바닥이 안 보여요` : left.length ? `살필 곳 ${left.length}곳` : things.length ? '물건을 치우고 열어요' : '모두 봤어요. 열어도 돼요';
  return (
    <States demo={demo} thumb={thumb} more={{ clearing: '나오는 중', checking: '살피는 중', found: '물건을 찾음', cloudy: '바닥이 안 보임', person: '사람이 보임', done: '다시 엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="오후 3시 쉬는 때" title={say} sub={done ? '다음 쉬는 때는 오후 4시예요' : at === 'person' ? '한 사람은 꺼내고 한 사람은 전화해요. 숨을 쉬는지 봐요' : at === 'out' ? '화장실과 샤워실은 나중에 봐도 돼요. 물에 남은 사람이 없어야 해요' : at === '' ? '한 시간마다 모두 나오고 물속을 살펴요' : dim.length ? '보일 때까지 열지 않아요. 물을 재고 책임자에게 알려요' : '늦게 열어도 괜찮아요. 서 있는 자리를 옮겨 가며 봐요'} />
        <Off demo={demo} text="살피는 것은 할 수 있어요. 적은 것은 이어지면 보내요." />
        {(at === '' || at === 'out') && !done && <Say text="지금부터 10분 동안 쉬는 때예요. 모두 물에서 나와 주세요. 아이는 어른이 손을 잡고 나와 주세요." />}
        {!thumb && !done && at === '' && <button className="wc-btn is-filled tw-start" onClick={() => to('out')}>나오라고 말했어요</button>}
        {!thumb && !done && at === 'out' && <button className="wc-btn is-filled tw-start" onClick={() => to('look')}>물에 아무도 없어요</button>}
        {at === 'person' && !done && <><ol className="pz-steps"><li>소리쳐 다른 안전요원을 불러요</li><li>물에서 꺼내 평평한 곳에 눕혀요</li><li>119에 전화하고 말해 주는 대로 해요</li></ol>{!thumb && <div className="wc-row"><Call /><button className="wc-btn is-outline" onClick={() => to('look')}>잘못 눌렀어요</button></div>}</>}
        {!done && at === 'look' && !thumb && <button className="wc-btn is-outline pz-person" onClick={() => to('person')}><Icon name="emergency" size={20} />사람이 보여요</button>}
        {!done && at === 'look' && <ul ref={list} className="ph-pairs">{zones.slice(0, thumb ? 2 : 99).map((z) => <li key={z} data-id={z}><h4>{z}</h4>
          {!thumb && <Chips legend={`${z}, 무엇이 보이나요?`} all={[SEEN, THING, CLOUDY]} on={[got[z] ?? '']} onPick={(x) => { setGot({ ...got, [z]: x }); setTook(took.filter((y) => y !== z)); setBad(''); }} err={bad === z && !got[z] && '바닥까지 보고 골라 주세요'} />}
          {!thumb && got[z] === THING && <Check on={took.includes(z)} onFlip={() => { setTook(flip(took, z)); setBad(''); }} title={`${z} 물건을 치웠어요`} note={bad === z ? <span className="cr-warn">치운 뒤에 눌러 주세요</span> : '치운 자리도 한 번 더 봐 주세요'} />}</li>)}</ul>}
        {!thumb && !done && at === 'look' && (dim.length ? <Line icon="block" warn>바닥이 안 보이는 곳이 있어서 열지 않아요</Line> : <>{send.failed && <Line icon="error" warn>적지 못했어요. 살핀 것은 그대로 있어요</Line>}<Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="다시 열기" busy="여는 중" again="다시 적기" onGo={go} /></>)}
        {done && <Kv rows={[['살핀 곳', zones.join(', ')], ['살핀 때', '오후 3시 8분'], ['살핀 분', '정다온']]} />}
        <Hush thumb={thumb}>{at === 'look' && !done && Object.keys(got).length ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 수영장 물 재기 ── */

export type Probe = { k: string; name: string; unit: string; low: number; high: number; /** 이보다 크면 잘못 적은 것으로 본다 */ odd: number };
const PROBES: Probe[] = [{ k: 'cl', name: '유리잔류염소', unit: 'mg/L', low: 0.4, high: 1, odd: 10 }, { k: 'ph', name: '수소이온농도(pH)', unit: '', low: 5.8, high: 8.6, odd: 14 }, { k: 'ntu', name: '탁도', unit: 'NTU', low: 0, high: 1.5, odd: 100 }, { k: 'bound', name: '결합잔류염소', unit: 'mg/L', low: 0, high: 0.5, odd: 10 }];
const read = (v: string) => (/^\d+(\.\d+)?$/.test(v.trim()) ? Number(v) : NaN);
const GOOD = { cl: '0.6', ph: '7.4', ntu: '0.5', bound: '0.2' };
const fits = (x: Probe) => (x.low ? `${x.low}에서 ${x.high.toFixed(1)}${x.unit && ` ${x.unit}`} 사이` : `${x.high}${x.unit && ` ${x.unit}`}까지`);

/** 적은 숫자를 고치지 않는다. 벗어난 숫자도 남기고, 약을 넣을 양은 계산하지 않는다. */
export function PoolWater({ thumb = false, probes = PROBES }: P & { /** 재는 것과 알맞은 만큼. 앱이 지금 규정에서 넘긴다 */ probes?: Probe[] } = {}) {
  const [v, setV] = useState<Record<string, string>>({});
  const [bad, setBad] = useState<Record<string, string>>({});
  const [old, setOld] = useState<Record<string, string> | null>(null);
  const [shut, setShut] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const n: Record<string, string> = s === 'low' ? { ...GOOD, cl: '0.2' } : s === 'high' ? { ...GOOD, bound: '0.9' } : s === 'odd' ? { ...GOOD, ph: '74' } : ['good', 'done', 'failed'].includes(s) ? GOOD : {}; setV(n); setBad(s === 'odd' ? { ph: 'odd' } : {}); setOld(s === 'again' ? { ...GOOD, cl: '0.2' } : null); setShut(s === 'low' || s === 'high'); send.reset(); });
  const off = (x: Probe, n = v) => { const y = read(n[x.k] ?? ''); return y < x.low || y > x.high; };
  const send = useSend(demo, title), outs = probes.filter((x) => off(x)), closed = shut || (send.done && outs.length > 0), done = !closed && (send.done || demo.is('done'));
  const go = () => { const b = Object.fromEntries(probes.flatMap((x) => { const y = read(v[x.k] ?? ''); return !(v[x.k] ?? '').trim() ? [[x.k, 'none']] : Number.isNaN(y) || y > x.odd ? [[x.k, 'odd']] : []; })); setBad(b); const to = probes.find((x) => b[x.k]); if (to) { focusIn(box, to.k); return; } send.go(); };
  const retry = () => { setOld(v); setV({}); setShut(false); send.reset(); see(title); };
  const say = closed ? '지금은 물에 들어가지 않아요' : done ? '물이 알맞아요' : old ? '다시 재요' : '잰 숫자를 적어요';
  const num = (x: Probe, n: Record<string, string>) => `${n[x.k]}${x.unit && ` ${x.unit}`}`;
  return (
    <States demo={demo} thumb={thumb} more={{ good: '알맞음', low: '모자람', high: '넘침', odd: '이상한 숫자', again: '다시 잼', done: '게시함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="큰 수영장, 오후 3시" title={say} sub={closed ? '모두 나오게 하고, 다시 잰 숫자가 맞을 때까지 닫아요' : done ? '입구 게시판에 올렸어요' : old ? '맞아야 다시 열어요. 앞에 잰 숫자는 지우지 않아요' : '물에서 막 뜬 것을 재요. 숫자는 고치지 않고 적은 그대로 남겨요'} />
        <Off demo={demo} text="적은 것은 이 기기에 남아 있어요. 벗어난 숫자가 있으면 지금 닫아 주세요." />
        {!closed && !done && <div ref={box} className="pz-nums">{probes.slice(0, thumb ? 2 : 9).map((x) => <div key={x.k} data-id={x.k}><Field label={`${x.name}${x.unit && `, ${x.unit}`}`} value={v[x.k] ?? ''} short onChange={(y) => { setV({ ...v, [x.k]: y }); setBad({ ...bad, [x.k]: '' }); }} hint={`${fits(x)}${off(x) ? '예요. 벗어났어요' : ''}${old ? `. 앞에 잰 숫자 ${old[x.k]}` : ''}`} err={bad[x.k] === 'none' ? '잰 숫자를 적어 주세요' : bad[x.k] === 'odd' && '이런 숫자는 나오기 어려워요. 잰 것을 다시 봐 주세요'} /></div>)}</div>}
        {closed && <><Kv rows={outs.map((x) => [x.name, `${num(x, v)}. 알맞은 만큼은 ${fits(x)}`])} /><ol className="pz-steps"><li>모두 물에서 나오게 해요</li><li>약을 다루는 분을 불러요. 양은 약 설명서대로 해요</li><li>물이 섞인 뒤에 다시 재요</li></ol></>}
        {closed && !thumb && <button className="wc-btn is-filled tw-start" onClick={retry}>다시 재기</button>}
        {done && <Kv rows={[...probes.map((x): [string, string] => [x.name, old ? `${num(x, v)} (앞에 잰 숫자 ${num(x, old)})` : num(x, v)]), ['잰 분', '정다온, 오후 3시 5분']]} />}
        {!thumb && !closed && !done && <>{send.failed && <Line icon="error" warn>올리지 못했어요. 적은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="숫자 남기기" busy="남기는 중" again="다시 남기기" onGo={go} /></>}
      </div>
    </States>
  );
}

/* ── 물에서 모두 나오게 하기 ── */

export type Clear = { k: string; name: string; /** 그대로 읽을 말 */ say: string; /** 다시 열 때 */ wait: string; /** 오늘은 열지 않는다 */ shut?: boolean };
const CLEARS: Clear[] = [{ k: 'storm', name: '천둥이 쳐요', say: '천둥이 치고 있어요. 모두 물에서 나와 주세요. 샤워하지 말고 옷 갈아입는 곳으로 가 주세요.', wait: '마지막 천둥이 치고 30분 뒤' }, { k: 'solid', name: '물에 덩어리가 있어요', say: '물을 깨끗하게 하려고 잠시 닫아요. 모두 물에서 나와 주세요. 나온 뒤에 비누로 씻어 주세요.', wait: '건져 내고 약이 맞는 채로 30분 뒤' }, { k: 'loose', name: '설사로 더러워졌어요', say: '물을 깨끗하게 하려고 오늘은 닫아요. 모두 물에서 나와 주세요. 나온 뒤에 비누로 씻어 주세요.', wait: '소독이 끝난 뒤. 반나절 넘게 걸려요', shut: true }, { k: 'hurt', name: '사람이 다쳤어요', say: '도움이 필요한 분이 있어요. 모두 물에서 나와 주세요. 길을 비워 주세요.', wait: '구급대가 떠나고 물속을 살핀 뒤' }, { k: 'dark', name: '불이 나갔어요', say: '불이 나가서 물속이 보이지 않아요. 벽을 잡고 천천히 나와 주세요. 뛰지 마세요.', wait: '불이 들어오고 바닥까지 보인 뒤' }];
const POOLS = ['큰 수영장', '아이 수영장', '따뜻한 탕'];

/** 까닭에 맞는 말을 먼저 보인다. 누가 그랬는지 묻지 않고, 천둥이 또 치면 처음부터 센다. */
export function PoolClear({ thumb = false, whys = CLEARS, pools = POOLS }: P & { whys?: Clear[]; pools?: string[] } = {}) {
  const [why, setWhy] = useState('');
  const [out, setOut] = useState<string[]>([]);
  const [at, setAt] = useState('');
  const [bad, setBad] = useState('');
  const [again, setAgain] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null), set = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { const k = s === 'loose' ? 'loose' : s === 'hurt' ? 'hurt' : 'storm', all = ['wait', 'again', 'over', 'loose', 'done', 'failed'].includes(s); setWhy(['normal', 'offline'].includes(s) ? '' : k); setOut(all ? pools : []); setAt(all ? 'wait' : ''); setAgain(s === 'again'); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), it = whys.find((x) => x.k === why), storm = why === 'storm', early = storm && !demo.is('over', 'failed');
  const go = () => { if (!it) { setBad('why'); set.current?.querySelector('button')?.focus(); return; } const z = pools.find((x) => !out.includes(x)); if (z) { setBad(z); focusIn(box, z); return; } setAt('wait'); setBad(''); see(title); };
  const open = () => { if (early) { setBad('early'); return; } send.go(); };
  const say = done ? '다시 열었어요' : at === 'wait' && it ? (it.shut ? '오늘은 다시 열지 않아요' : storm && !early ? '기다리는 때가 지났어요' : again ? '처음부터 다시 세요' : '모두 나왔어요') : it ? '이렇게 말해요' : '왜 나오게 하나요?';
  return (
    <States demo={demo} thumb={thumb} more={{ telling: '말하는 중', hurt: '사람이 다침', wait: '기다림', again: '천둥이 또 침', over: '때가 지남', loose: '오늘은 닫음', done: '다시 엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="물에서 모두 나오게 하기" title={say} sub={done ? '기다려 주셔서 고맙다고 말해 주세요' : at === 'wait' && it ? `다시 열 때: ${it.wait}` : it ? '크고 천천히 읽어요. 누가 그랬는지는 말하지 않아요' : '까닭을 고르면 읽을 말이 나와요'} />
        <Off demo={demo} text="말하고 나오게 하는 것은 그대로 할 수 있어요." />
        {!done && at === '' && why === 'hurt' && !thumb && <Call />}
        {!done && at === '' && <Chips legend="까닭" area={set} all={whys.slice(0, thumb ? 3 : 9).map((x) => x.name)} on={[it?.name ?? '']} onPick={(x) => { setWhy(whys.find((y) => y.name === x)!.k); setBad(''); }} err={bad === 'why' && '까닭을 골라 주세요'} />}
        {!done && at === '' && it && <Say text={it.say} />}
        {!done && at === '' && it && !thumb && <div ref={box} className="ph-ticks">{pools.map((x) => <div key={x} data-id={x}><Check on={out.includes(x)} onFlip={() => { setOut(flip(out, x)); setBad(''); }} title={`${x}에 아무도 없어요`} note={bad === x ? <span className="cr-warn">물속까지 보고 눌러 주세요</span> : undefined} /></div>)}</div>}
        {!done && at === '' && !thumb && <button className="wc-btn is-filled tw-start" onClick={go}>모두 나왔어요</button>}
        {!done && at === 'wait' && it && <Kv rows={[...(storm ? [['마지막 천둥', again ? '오후 3시 24분' : '오후 3시 5분'], ['다시 볼 때', again ? '오후 3시 54분' : '오후 3시 35분']] as [string, string][] : []), ['나온 분께 할 말', it.shut ? '오늘 표는 다른 날에 쓰거나 돈으로 돌려받을 수 있어요' : '기다리지 않고 가실 분은 안내대에서 돈을 돌려받을 수 있어요']]} />}
        {!thumb && !done && at === 'wait' && !it?.shut && <>{bad === 'early' && <Line icon="schedule" warn>아직 때가 안 됐어요. {again ? '3시 54분' : '3시 35분'}까지 기다려요</Line>}{send.failed && <Line icon="error" warn>적지 못했어요. 다시 눌러 주세요</Line>}
          <div className="wc-row"><Go send={send} demo={demo} label="사람이 보고 다시 열기" busy="여는 중" again="다시 적기" onGo={open} />{storm && <button className="wc-btn is-outline" onClick={() => { if (demo.is('over', 'failed')) demo.set('again'); setAgain(true); setBad(''); see(title); }}>천둥이 또 쳤어요</button>}</div></>}
        {done && <Kv rows={[['까닭', it?.name ?? ''], ['연 때', '오후 3시 40분'], ['물속을 본 분', '정다온']]} />}
      </div>
    </States>
  );
}

/* ── 아이 지켜볼 사람 정하기 ── */

const ADULTS = ['한가을', '정다온', '윤새봄'];

/** 받는 사람이 누른 뒤에만 바뀐다. 그때까지는 앞사람이 계속 본다. */
export function WaterWatch({ thumb = false, adults = ADULTS, kids = ['하늘, 6살', '바다, 9살'] }: P & { adults?: string[]; kids?: string[] } = {}) {
  const [now, setNow] = useState(adults[0] ?? '');
  const [next, setNext] = useState('');
  const [at, setAt] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setNow(s === 'none' ? '' : adults[0]); setNext(s === 'asking' ? adults[1] : ''); setAt(['asking', 'missing', 'found', 'over'].includes(s) ? s : ''); setBad(false); });
  const to = (x: string) => { setAt(x); setBad(false); see(title); };
  const soon = demo.is('soon') && at === '' && now === adults[0];
  const say = at === 'missing' ? '물속부터 찾아요' : at === 'found' ? '찾았어요' : at === 'over' ? '모두 물에서 나왔어요' : !now ? '아직 보는 사람이 없어요' : at === 'asking' ? `${next} 님이 눌러야 바뀌어요` : at === 'hand' ? '누구에게 넘길까요?' : soon ? '넘길 때가 됐어요' : '한 사람이 보고 있어요';
  const sub = at === 'missing' ? '몇 초가 중요해요. 다른 곳은 물을 본 뒤에 찾아요' : at === 'found' ? '몸이 괜찮은지 보고, 물을 마셨으면 안전요원에게 보여 주세요' : at === 'over' ? '정한 것은 지웠어요' : !now ? '정할 때까지 아이는 물에 들어가지 않아요' : at === 'asking' ? `그때까지 ${now} 님이 계속 봐요` : soon ? '15분마다 넘기면 덜 지쳐요. 넘길 때까지 계속 봐요' : '안전요원이 있어도 한 사람을 정해요';
  return (
    <States demo={demo} thumb={thumb} more={{ none: '정하지 않음', soon: '넘길 때', asking: '받기를 기다림', missing: '아이가 안 보임', found: '찾음', over: '다 놂' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="아이 지켜볼 사람 정하기" title={say} sub={sub} />
        <Off demo={demo} text="이 기기에서는 그대로 쓸 수 있어요. 넘길 때는 말로도 해 주세요." />
        {at !== 'missing' && at !== 'over' && at !== 'found' && <p className="pz-now" data-none={now ? undefined : ''}><span>지금 물을 보는 사람</span><b>{now || '없어요'}</b></p>}
        {at === 'missing' && <><ol className="pz-steps"><li>물속과 바닥을 봐요</li><li>안전요원을 소리쳐 불러요</li><li>남은 아이는 모두 물에서 나오게 해요</li></ol>{!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => to('found')}>찾았어요</button><a className="wc-btn is-outline" href="tel:119"><Icon name="call" size={20} />119에 전화하기</a></div>}</>}
        {at === '' && now && <Kv rows={[['보는 아이', kids.join(' / ')], ['있을 곳', '팔을 뻗으면 닿는 곳'], ['하지 않을 것', '전화 보기, 책 읽기, 술']]} />}
        {!thumb && (at === 'hand' || (!now && at === '')) && <><Choose legend={now ? '넘겨받을 분' : '볼 분'} area={ways} ways={adults.filter((x) => x !== now).map((x) => ({ k: x, title: x }))} on={next} onPick={(k) => { setNext(k); setBad(false); }} err={bad && '한 사람을 골라 주세요'} />
          <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { if (!next) { setBad(true); first(ways); return; } to(now ? 'asking' : 'first'); }}>{now ? '넘겨 달라고 하기' : '이 분께 부탁하기'}</button>{now && <button className="wc-btn is-outline" onClick={() => { setNext(''); to(''); }}>계속 볼게요</button>}</div></>}
        {!thumb && (at === 'asking' || at === 'first') && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setNow(next); setNext(''); to(''); }}>{next}: 이제 제가 봐요</button><button className="wc-btn is-outline" onClick={() => { setNext(''); to(''); }}>{now ? '넘기지 않기' : '다시 고르기'}</button></div>}
        {!thumb && at === '' && now && <><div className="wc-row"><button className="wc-btn is-filled" onClick={() => to('hand')}>다른 분께 넘기기</button><button className="wc-btn is-outline" onClick={() => to('missing')}>아이가 안 보여요</button></div><button className="wc-btn is-text tw-start" onClick={() => { setNow(''); to('over'); }}>다 놀았어요</button></>}
        {!thumb && at === 'found' && <button className="wc-btn is-filled tw-start" onClick={() => to('')}>다시 보기</button>}
        {!thumb && at === 'over' && <button className="wc-btn is-outline tw-start" onClick={() => to('')}>다시 놀기</button>}
        <Hush thumb={thumb}>{now && at === '' ? `지금 물을 보는 사람 ${now}` : ''}</Hush>
      </div>
    </States>
  );
}

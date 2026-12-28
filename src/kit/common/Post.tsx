import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { Mark } from './People';
import { useSend } from './send';
import { LoadError, Loading, States, useDemoState } from './States';
import './trail.css';
import './pharmacy.css';
import './garage.css';
import './bank.css';
import './post.css';

/*
 * WSDS 1.39.0 우체국·택배 접수 8종.
 * 사람과 주소, 번호, 값은 지어낸 예시다. 한도와 보낼 수 없는 것, 맡아 두는 날은 앱이 지금 규정에서 받아 넣는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;
const num = (v: string) => Number(v.replace(/[^\d.]/g, '')) || 0;

/* ── 소포 접수하기 ── */

const STEPS = [{ kg: 3, cm: 80, won: 4000 }, { kg: 5, cm: 100, won: 5000 }, { kg: 10, cm: 120, won: 7000 }, { kg: 20, cm: 160, won: 10000 }];
const WAYS = [{ k: 'plain', title: '보통 소포', add: 0, day: '보통 수요일쯤 닿아요', cover: 0 }, { k: 'signed', title: '등기 소포', add: 1000, day: '보통 화요일쯤 닿아요', cover: 500000 }, { k: 'fast', title: '빠른 소포', add: 4000, day: '보통 오늘 저녁쯤 닿아요', cover: 500000 }];
const EXTRAS = [{ k: '깨짐 주의 종이 붙이기', won: 0 }, { k: '닿으면 문자로 알리기', won: 100 }];

/** 재기 전에는 값을 말하지 않는다. 가장 싼 방법이 맨 앞이고, 아무것도 미리 골라 두지 않는다. */
export function ParcelIntake({ thumb = false }: P = {}) {
  const [kg, setKg] = useState('');
  const [cm, setCm] = useState('');
  const [way, setWay] = useState('');
  const [more, setMore] = useState<string[]>([]);
  const [worth, setWorth] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), kgAt = useRef<Box>(null), cmAt = useRef<Box>(null), ways = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { const on = s !== 'normal' && s !== 'offline', end = s === 'done' || s === 'failed'; setKg(!on ? '' : s === 'heavy' ? '23.5' : '2.4'); setCm(!on ? '' : s === 'big' ? '115' : '78'); setWay(end || s === 'worth' ? 'signed' : ''); setMore(end ? [EXTRAS[0].k] : []); setWorth(s === 'worth' ? '800000' : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const w = num(kg), l = num(cm), byKg = STEPS.findIndex((s) => w <= s.kg), byCm = STEPS.findIndex((s) => l <= s.cm), read = w > 0 && l > 0, over = read && (byKg < 0 || byCm < 0), ok = read && !over, top = STEPS[3];
  const base = ok ? STEPS[Math.max(byKg, byCm)].won : 0, pick = WAYS.find((x) => x.k === way), sum = base + (pick?.add ?? 0) + EXTRAS.filter((e) => more.includes(e.k)).reduce((a, e) => a + e.won, 0);
  const go = () => { if (!w) { setBad('kg'); kgAt.current?.focus(); return; } if (!l) { setBad('cm'); cmAt.current?.focus(); return; } if (!pick) { setBad('way'); first(ways); return; } send.go(); };
  const say = done ? '소포를 받았어요' : over ? '이대로는 받을 수 없어요' : !read ? '무게와 크기를 먼저 재요' : pick ? `모두 ${won(sum)}이에요` : '보내는 방법을 골라요';
  const why = byCm > byKg ? '크기' : byKg > byCm ? '무게' : '무게와 크기';
  return (
    <States demo={demo} thumb={thumb} more={{ read: '잼', big: '크기로 정해짐', heavy: '너무 무거움', worth: '비싼 물건', done: '받음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="소포 접수" title={say} sub={done ? '접수 번호 6012-0045-0178' : over ? [byKg < 0 && `${Math.round((w - top.kg) * 10) / 10}kg 무거워요`, byCm < 0 && `${l - top.cm}cm 커요`].filter(Boolean).join(', ') + '. 두 상자로 나누면 보낼 수 있어요' : ok ? `이 상자는 ${why}로 값이 정해졌어요` : '재기 전에는 값을 알 수 없어요'} />
        <Off demo={demo} text="접수할 수 없어요. 잰 것은 그대로 있어요." />
        {!done && <div className="po-form"><Field label="무게" unit="kg" at={kgAt} value={kg} onChange={(v) => { setKg(v); setBad(''); }} err={bad === 'kg' && '무게를 재 주세요'} /><Field label="가로, 세로, 높이를 더한 길이" unit="cm" at={cmAt} value={cm} onChange={(v) => { setCm(v); setBad(''); }} err={bad === 'cm' && '길이를 재 주세요'} /></div>}
        {!done && !read && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setKg('2.4'); setCm('78'); setBad(''); }}><Icon name="straighten" size={20} />저울에서 받아 오기</button>}
        {!done && ok && <Choose legend="보내는 방법" area={ways} ways={WAYS.map((x) => ({ k: x.k, title: `${x.title}, ${won(base + x.add)}`, note: `${x.day}. ${x.cover ? `잃어버리면 ${won(x.cover)}까지 물어 줘요` : '잃어버려도 물어 주지 않아요'}` }))} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '보내는 방법을 골라 주세요'} />}
        {!done && pick && ok && !thumb && <><section className="fa-form"><h4>덧붙일 것</h4><div className="ph-ticks">{EXTRAS.map((e) => <Check key={e.k} on={more.includes(e.k)} onFlip={() => setMore(flip(more, e.k))} title={e.k} note={e.won ? won(e.won) : '돈이 들지 않아요'} />)}</div></section>
          <Field label="물건 값, 안 적어도 돼요" unit="원" value={worth && comma(Number(worth))} onChange={(v) => setWorth(digits(v))} />
          {num(worth) > pick.cover && <Line icon="info" warn>물건 값이 물어 주는 돈보다 {won(num(worth) - pick.cover)} 커요. 값을 적어 더 많이 물어 주는 길이 있는지 창구에서 볼 수 있어요</Line>}</>}
        {done && pick && <Kv rows={[['보내는 방법', pick.title], ['닿는 날', pick.day], ['덧붙인 것', more.join(', ') || '없어요'], ['낸 돈', won(sum)]]} />}
        {!thumb && !done && !over && <>{send.failed && <Line icon="error" warn>접수하지 못했어요. 아직 돈을 받지 마세요</Line>}<Go send={send} demo={demo} label={pick && ok ? `${won(sum)} 받고 접수하기` : '접수하기'} busy="접수하는 중" again="다시 접수하기" onGo={go} /></>}
        <Hush thumb={thumb}>{done ? '' : read ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 보낼 수 없는 것 묻기 ── */

const NONE = '없어요', SOME = '있어요', HMM = '잘 모르겠어요';
export type Ban = { id: string; q: string; why: string; /** 이렇게 하면 보낼 수 있는 길. 없으면 꺼내야 한다 */ way?: string };
const BANS: Ban[] = [{ id: 'gas', q: '부탄가스나 라이터가 있나요?', why: '싣고 가다 불이 날 수 있어요' }, { id: 'cash', q: '현금이 있나요?', why: '소포로는 받지 않아요. 현금을 보내는 우편이 따로 있어요' }, { id: 'power', q: '배터리가 든 물건이 있나요?', why: '눌리거나 켜지면 뜨거워질 수 있어요', way: '전원을 끄고 움직이지 않게 쌌어요' }, { id: 'wet', q: '김치나 국물처럼 새는 것이 있나요?', why: '새면 다른 소포까지 젖어요', way: '새지 않는 통에 담고 빨아들이는 것으로 감쌌어요' }];

/** 집에 있는 물건 이름으로 묻는다. 꺼낼 것과 다르게 싸면 되는 것을 나눠 말한다. */
export function GoodsAsk({ thumb = false, bans = BANS }: P & { /** 물을 것. 앱이 지금 규정에서 받아 넣는다 */ bans?: Ban[] } = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [ok, setOk] = useState<string[]>([]);
  const [out, setOut] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const [end, setEnd] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const clear = Object.fromEntries(bans.map((b) => [b.id, NONE]));
  const demo = useDemoState((s) => { setGot(s === 'normal' || s === 'offline' ? {} : { ...clear, ...(s === 'stop' ? { gas: SOME } : s === 'way' ? { wet: SOME } : s === 'hmm' ? { power: HMM } : {}) }); setOk([]); setOut(s === 'done' ? ['gas'] : []); setBad(''); setEnd(s === 'done'); });
  const left = bans.filter((b) => !got[b.id]), stop = bans.filter((b) => got[b.id] === SOME && !b.way), wrap = bans.filter((b) => got[b.id] === SOME && b.way && !ok.includes(b.id)), hmm = bans.filter((b) => got[b.id] === HMM), block = stop.length + wrap.length + hmm.length;
  const go = () => { const to = left[0] ?? stop[0] ?? hmm[0] ?? wrap[0]; if (to) { setBad(to.id); box.current?.querySelector<HTMLElement>(`[data-id=${to.id}] button`)?.focus(); return; } setEnd(true); see(title); };
  const say = end ? '물어본 것을 적었어요' : left.length ? `함께 볼 것 ${left.length}가지` : stop.length ? '꺼내야 보낼 수 있어요' : hmm.length ? '상자를 열어 함께 봐요' : wrap.length ? '다르게 싸면 보낼 수 있어요' : '모두 물었어요';
  return (
    <States demo={demo} thumb={thumb} more={{ clear: '걸리는 것 없음', stop: '꺼낼 것 있음', way: '다르게 쌀 것', hmm: '잘 모름', done: '적음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="상자에 든 것" title={say} sub={end ? '이제 포장을 살펴요' : '소포를 보내는 모든 손님에게 물어요'} />
        <Off demo={demo} text="묻는 것은 볼 수 있어요. 바뀐 규정이 있는지는 이어진 뒤에 봐요." />
        {!end && <ul ref={box} className="ph-pairs">{bans.slice(0, thumb ? 2 : 9).map((b) => { const a = got[b.id]; return <li key={b.id} data-id={b.id} data-bad={a === SOME && !b.way ? '' : undefined}><Chips legend={b.q} all={[NONE, SOME, HMM]} on={[a ?? '']} onPick={(v) => { setGot({ ...got, [b.id]: v }); setOk(ok.filter((x) => x !== b.id)); setOut(out.filter((x) => x !== b.id)); setBad(''); }} err={bad === b.id && (!a ? '손님의 대답을 골라 주세요' : a === HMM ? '함께 본 뒤에 다시 골라 주세요' : b.way ? '이렇게 쌌는지 표시해 주세요' : '꺼낸 뒤에 이어 갈 수 있어요')} />
          {a === SOME && <><Line icon="info" warn={!b.way}>{b.why}</Line>{b.way ? <Check on={ok.includes(b.id)} onFlip={() => { setOk(flip(ok, b.id)); setBad(''); }} title={b.way} /> : <button className="wc-btn is-outline tw-start" aria-label={`${b.q} 꺼냈어요`} onClick={() => { setGot({ ...got, [b.id]: NONE }); setOut([...out, b.id]); setBad(''); box.current?.querySelector<HTMLElement>(`[data-id=${b.id}] button`)?.focus(); }}>꺼냈어요</button>}</>}
          {a === HMM && <Line icon="search">손님께 상자를 열어 달라고 말씀드리고 함께 봐 주세요</Line>}
          {out.includes(b.id) && a === NONE && <Mark state="ok" icon="check">꺼냈어요</Mark>}</li>; })}</ul>}
        {end && <Kv rows={[['꺼낸 것', bans.filter((b) => out.includes(b.id)).map((b) => b.q.replace(/[이가] 있나요\?$/, '')).join(', ') || '없어요'], ['다르게 싼 것', bans.filter((b) => ok.includes(b.id)).map((b) => b.q.replace(/[이가] 있나요\?$/, '')).join(', ') || '없어요']]} />}
        {!thumb && (end ? <button className="wc-btn is-text tw-start" onClick={() => { setEnd(false); see(title); }}>다시 묻기</button> : <button className="wc-btn is-filled tw-start" onClick={go}>다음으로 가기</button>)}
        <Hush thumb={thumb}>{end || !Object.keys(got).length ? '' : block || !left.length ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 포장 살피기 ── */

const GOOD = '괜찮아요', WEAK = '약해요', FIXED = '고쳤어요', ASIS = '그대로 보낼게요';
const SPOTS = [{ id: 'tape', t: '위쪽 테이프', fix: '가운데와 양쪽 끝까지 한 번 더 붙여요', risk: '열릴 수 있어요', x: 176, y: 62 }, { id: 'edge', t: '모서리', fix: '눌린 모서리에 두꺼운 종이를 덧대요', risk: '눌려서 안의 것이 깨질 수 있어요', x: 330, y: 92 }, { id: 'gap', t: '안쪽 빈 곳', fix: '흔들어서 소리가 나지 않을 때까지 채워요', risk: '안에서 부딪칠 수 있어요', x: 118, y: 158 }, { id: 'leak', t: '바닥에 젖은 자국', fix: '새는 것을 다시 담고 새 상자로 바꿔요', risk: '다른 소포까지 젖어요', must: true, x: 262, y: 196 }];

/** 약한 곳마다 고치는 방법 하나를 쓴다. 새는 것만 고쳐야 받고, 나머지는 손님이 정한다. */
export function WrapLook({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [bad, setBad] = useState('');
  const [end, setEnd] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const good = Object.fromEntries(SPOTS.map((x) => [x.id, GOOD]));
  const demo = useDemoState((s) => { setGot(s === 'normal' ? {} : { ...good, ...(s === 'weak' ? { gap: WEAK } : s === 'leak' ? { leak: WEAK } : s === 'done' ? { tape: FIXED, gap: ASIS } : {}) }); setBad(''); setEnd(s === 'done'); });
  const left = SPOTS.filter((x) => !got[x.id]), weak = SPOTS.filter((x) => got[x.id] === WEAK), leak = weak.some((x) => x.must), asis = SPOTS.filter((x) => got[x.id] === ASIS), fixed = SPOTS.filter((x) => got[x.id] === FIXED);
  const go = () => { const to = left[0] ?? weak[0]; if (to) { setBad(to.id); box.current?.querySelector<HTMLElement>(`[data-id=${to.id}] fieldset:last-of-type button`)?.focus(); return; } setEnd(true); see(title); };
  const say = end ? '포장 살핀 것을 적었어요' : left.length ? `살필 곳 ${left.length}군데` : leak ? '새는 것은 고쳐야 받을 수 있어요' : weak.length ? `더 싸면 좋을 곳 ${weak.length}군데` : '모두 살폈어요';
  return (
    <States demo={demo} thumb={thumb} more={{ good: '모두 괜찮음', weak: '약한 곳 있음', leak: '새는 곳 있음', done: '적음' }} show={{}}>
      <div className="wc ai">
        <Head at={title} over="그릇이 든 상자" title={say} sub={end ? '잘 싸도 깨질 수 있다고 손님께 말씀드렸어요' : '손님과 함께 번호 차례로 봐요'} />
        {!end && <><svg className="po-box" viewBox="0 0 380 240" role="img" aria-label={`살필 곳 네 군데를 표시한 상자. ${SPOTS.map((x, i) => `${i + 1}번 ${x.t}`).join(', ')}`}><path className="face" d="M40 92 120 34H350L280 92Z" /><path className="face" d="M40 92H280V222H40Z" /><path className="face" d="M280 92 350 34V158L280 222Z" /><path className="tape" d="M160 92 235 34" />{SPOTS.map((x, i) => <g key={x.id}><circle cx={x.x} cy={x.y} r="19" data-s={!got[x.id] ? undefined : got[x.id] === WEAK ? 'weak' : 'good'} /><text x={x.x} y={x.y}>{i + 1}</text></g>)}</svg>
          <ul ref={box} className="ph-pairs">{SPOTS.slice(0, thumb ? 1 : 9).map((x, i) => { const a = got[x.id], low = !!a && a !== GOOD; return <li key={x.id} data-id={x.id}><Chips legend={`${i + 1}. ${x.t}`} all={[GOOD, WEAK]} on={[low ? WEAK : a ?? '']} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); }} err={bad === x.id && !a && '괜찮은지 골라 주세요'} />
            {low && <><Line icon="info" warn={x.must}>{x.risk}</Line><Chips legend={x.fix} all={x.must ? [FIXED] : [FIXED, ASIS]} on={[a]} onPick={(v) => { setGot({ ...got, [x.id]: v }); setBad(''); }} err={bad === x.id && (x.must ? '고친 뒤에 받을 수 있어요' : '고쳤는지, 그대로 보낼지 골라 주세요')} /></>}</li>; })}</ul>
          {!thumb && weak.length > 0 && <p className="wc-muted">창구에 테이프와 두꺼운 종이가 있어요. 새 상자는 1,200원이고, 집에서 다시 싸 오셔도 돼요.</p>}</>}
        {end && <Kv rows={[['고친 곳', fixed.map((x) => x.t).join(', ') || '없어요'], ['그대로 보내는 곳', asis.map((x) => `${x.t}(알린 것: ${x.risk})`).join(', ') || '없어요']]} />}
        {!thumb && (end ? <button className="wc-btn is-text tw-start" onClick={() => { setEnd(false); see(title); }}>다시 살피기</button> : <button className="wc-btn is-filled tw-start" onClick={go}>살핀 것 적기</button>)}
        <Hush thumb={thumb}>{end || !Object.keys(got).length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 주소 맞춰 보기 ── */

const LINES = [{ id: 'name', t: '받는 분' }, { id: 'road', t: '주소' }, { id: 'unit', t: '동과 호' }, { id: 'phone', t: '전화' }];
const WRITTEN: Record<string, string> = { name: '한여름', road: '', unit: '', phone: '010-0000-4417' };
const ROADS = ['서울 강서구 푸른로12길 30', '서울 강서구 푸른로12번길 30'];
const RIGHT = '맞아요', FIX = '고쳐요';

/** 비슷한 주소는 손님이 고른다. 소리 내어 읽지 않고, 끝나면 화면에서 지운다. */
export function AddressRead({ thumb = false }: P = {}) {
  const [val, setVal] = useState(WRITTEN);
  const [got, setGot] = useState<Record<string, string>>({});
  const [none, setNone] = useState(false);
  const [veil, setVeil] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { const all = ['all', 'done', 'failed'].includes(s); setVal(all || s === 'fix' ? { ...WRITTEN, road: ROADS[0], unit: '103동 1204호' } : WRITTEN); setGot(all ? { name: RIGHT, road: RIGHT, unit: RIGHT, phone: RIGHT } : s === 'fix' ? { name: RIGHT, road: RIGHT, unit: RIGHT, phone: FIX } : {}); setNone(false); setVeil(s === 'veil'); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const ready = (id: string) => (id === 'unit' && none ? true : !!val[id].trim() && got[id] === RIGHT), left = LINES.filter((x) => !ready(x.id));
  const focus = (id: string) => setTimeout(() => box.current?.querySelector<HTMLElement>(`[data-id=${id}] :is(input, button)`)?.focus());
  const go = () => { if (left.length) { setVeil(false); setBad(left[0].id); focus(left[0].id); return; } send.go(); };
  const say = done ? '주소 종이를 뽑았어요' : veil ? '주소를 가렸어요' : left.length ? `맞춰 볼 줄 ${left.length}개` : '모두 맞아요';
  return (
    <States demo={demo} thumb={thumb} more={{ fix: '고치는 중', all: '모두 맞음', veil: '가림', done: '뽑음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="받는 곳" title={say} sub={done ? '서울 강서구로 가는 소포예요. 자세한 주소는 화면에서 지웠어요' : '소리 내어 읽지 않아요. 손님 쪽 화면으로 함께 봐요'} />
        <Off demo={demo} text="주소를 찾을 수 없어요. 적은 것은 그대로 맞춰 볼 수 있어요." />
        {!done && !thumb && <button className="wc-btn is-text tw-start" aria-pressed={veil} onClick={() => setVeil(!veil)}><Icon name={veil ? 'visibility' : 'visibility_off'} size={20} />{veil ? '다시 보기' : '주소 가리기'}</button>}
        {!done && veil && <p className="wc-muted">다른 손님이 볼 수 없게 가렸어요. 맞춰 본 것은 그대로 있어요.</p>}
        {!done && !veil && <ul ref={box} className="ph-pairs">{LINES.slice(0, thumb ? 2 : 4).map((x) => { const v = val[x.id], a = got[x.id], edit = a === FIX || !v.trim() || (x.id === 'unit' && a !== RIGHT && !none); const put = (t: string) => { setVal({ ...val, [x.id]: t }); setBad(''); };
          return <li key={x.id} data-id={x.id}><h4>{x.t}</h4>
            {x.id === 'road' ? <Choose legend="비슷한 주소가 두 곳이에요. 손님이 골라 주세요" ways={ROADS.map((r) => ({ k: r, title: r }))} on={v} onPick={(k) => { setVal({ ...val, road: k }); setGot({ ...got, road: RIGHT }); setBad(''); }} err={bad === 'road' && '맞는 주소를 골라 주세요'} />
              : x.id === 'unit' && none ? <><p>동과 호가 없는 집이에요</p><Check on onFlip={() => { setNone(false); setBad(''); }} title="동과 호가 없어요" /></>
                : edit ? <><Field label={`${x.t} 적기`} value={v} onChange={put} err={bad === x.id && (v.trim() ? '고친 줄을 다시 맞춰 봐 주세요' : `${x.t} 칸이 비었어요`)} />{x.id === 'unit' && <Check on={false} onFlip={() => { setNone(true); setBad(''); }} title="동과 호가 없어요" />}<button className="wc-btn is-outline tw-start" aria-label={`${x.t}, 손님과 맞춰 봤어요`} onClick={() => { if (!v.trim()) { setBad(x.id); focus(x.id); return; } setGot({ ...got, [x.id]: RIGHT }); setBad(''); focus(x.id); }}>손님과 맞춰 봤어요</button></>
                  : <Chips legend={v} all={[RIGHT, FIX]} on={[a ?? '']} onPick={(k) => { setGot({ ...got, [x.id]: k }); setBad(''); if (k === FIX) focus(x.id); }} err={bad === x.id && '맞는지 골라 주세요'} />}</li>; })}</ul>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>종이를 뽑지 못했어요. 맞춰 본 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="주소 종이 뽑기" busy="뽑는 중" again="다시 뽑기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || !Object.keys(got).length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 해외 소포 신고서 ── */

const VAGUE: Record<string, string> = { 옷: '면 티셔츠, 털 스웨터', 선물: '나무 장난감, 손수건', 음식: '마른 김, 유자차', 화장품: '얼굴 크림, 입술 연고', 책: '한국어 소설, 그림책' };
const ENGLISH: Record<string, string> = { '면 티셔츠': 'Cotton T-shirt', '마른 김': 'Dried seaweed', '나무 장난감': 'Wooden toy', 육포: 'Beef jerky' };
type Good = { id: number; name: string; en: string; n: number; g: number; won: number };
const PACKED: Good[] = [{ id: 1, name: '면 티셔츠', en: 'Cotton T-shirt', n: 2, g: 400, won: 30000 }, { id: 2, name: '마른 김', en: 'Dried seaweed', n: 5, g: 250, won: 15000 }];
const EMPTY = { name: '', en: '', n: '1', g: '', won: '' };

/** 한 줄에 하나씩 적는다. 뭉뚱그린 이름이면 더 적을 보기를 준다. 사실이라는 확인은 손님이 한다. */
export function OverseasSlip({ thumb = false, scale = 1200, stops = { 육포: '일본은 고기로 만든 것을 거의 받지 않아요. 빼 주세요' } }: P & { /** 저울에서 잰 무게(g) */ scale?: number; /** 받는 나라에서 막는 것. 앱이 지금 규정에서 받아 넣는다 */ stops?: Record<string, string> } = {}) {
  const [list, setList] = useState<Good[]>([]);
  const [d, setD] = useState(EMPTY);
  const [kind, setKind] = useState('');
  const [sure, setSure] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null), kinds = useRef<HTMLFieldSetElement>(null), sureAt = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const end = ['done', 'failed'].includes(s); setList(s === 'normal' || s === 'offline' || s === 'vague' ? [] : s === 'heavy' ? [{ ...PACKED[0], g: 1500 }] : s === 'stop' ? [...PACKED, { id: 3, name: '육포', en: 'Beef jerky', n: 3, g: 150, won: 12000 }] : PACKED); setD(s === 'vague' ? { ...EMPTY, name: '옷' } : EMPTY); setKind(end ? '선물' : ''); setSure(end); setBad(s === 'vague' ? 'vague' : ''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const grams = list.reduce((a, x) => a + x.g, 0), sum = list.reduce((a, x) => a + x.won, 0), over = grams > scale, stop = list.filter((x) => stops[x.name]);
  const put = (k: keyof typeof EMPTY, v: string) => { setD({ ...d, [k]: v, ...(k === 'name' && ENGLISH[v.trim()] ? { en: ENGLISH[v.trim()] } : {}) }); setBad(''); };
  const at = (i: number) => form.current?.querySelectorAll('input')[i]?.focus();
  const add = () => { const name = d.name.trim(); const no = !name ? ['name', 0] : VAGUE[name] ? ['vague', 0] : !/[a-z]/i.test(d.en) ? ['en', 1] : !num(d.n) ? ['n', 2] : !num(d.g) ? ['g', 3] : !num(d.won) ? ['won', 4] : null; if (no) { setBad(no[0] as string); at(no[1] as number); return; } setList([...list, { id: Math.max(0, ...list.map((x) => x.id)) + 1, name, en: d.en.trim(), n: num(d.n), g: num(d.g), won: num(d.won) }]); setD(EMPTY); at(0); };
  const go = () => { if (!list.length) { setBad(d.name.trim() ? 'add' : 'name'); at(0); return; } if (stop.length || over) { see(title); return; } if (!kind) { setBad('kind'); kinds.current?.querySelector('button')?.focus(); return; } if (!sure) { setBad('sure'); sureAt.current?.querySelector('input')?.focus(); return; } send.go(); };
  const say = done ? '신고서를 냈어요' : stop.length ? '보낼 수 없는 것이 들었어요' : over ? '적은 무게가 잰 무게보다 커요' : list.length ? `든 것 ${list.length}가지, ${won(sum)}` : '든 것을 하나씩 적어요';
  return (
    <States demo={demo} thumb={thumb} more={{ vague: '뭉뚱그린 이름', two: '두 가지 적음', heavy: '무게가 안 맞음', stop: '막는 것 있음', done: '냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="일본으로 보내는 소포" title={say} sub={done ? '받는 나라 세관이 보고, 세금이 나오면 받는 분이 낼 수 있어요' : over ? `저울은 ${comma(scale)}g인데 적은 것은 ${comma(grams)}g이에요. 무게를 다시 적어 주세요` : '받는 나라 세관이 이 글을 보고 들여보내요'} />
        <Off demo={demo} text="신고서를 낼 수 없어요. 적은 것은 그대로 있어요." />
        {list.length > 0 && <section><h4>적은 것</h4><ul className="ai-list">{list.slice(0, thumb ? 2 : 99).map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.name} {x.n}개</b><small>{x.en}, {comma(x.g)}g</small>{stops[x.name] && <small className="cr-warn">{stops[x.name]}</small>}</span><b>{won(x.won)}</b>{!done && !thumb && <button className="wc-btn is-text" aria-label={`${x.name}, 빼기`} onClick={() => { setList(list.filter((y) => y.id !== x.id)); see(title); }}>빼기</button>}</li>)}</ul></section>}
        {!done && <section className="ai-box fa-form"><h4>{list.length ? '하나 더 적기' : '첫 번째 물건'}</h4><div ref={form} className="po-form">
          <Field label="이름" value={d.name} onChange={(v) => put('name', v)} err={bad === 'name' ? '든 것의 이름을 적어 주세요' : bad === 'add' ? '적은 것을 먼저 더해 주세요' : bad === 'vague' && `무엇인지 더 적어 주세요. 보기: ${VAGUE[d.name.trim()] ?? ''}`} />
          {!thumb && <><Field label="영어 이름" value={d.en} hint="맞는지 봐 주세요. 고칠 수 있어요" onChange={(v) => put('en', v)} err={bad === 'en' && '영어 이름을 적어 주세요'} /><Field label="수" unit="개" value={d.n} onChange={(v) => put('n', digits(v))} err={bad === 'n' && '몇 개인지 적어 주세요'} /><Field label="모두 더한 무게" unit="g" value={d.g} onChange={(v) => put('g', digits(v))} err={bad === 'g' && '무게를 적어 주세요'} /><Field label="모두 더한 값" unit="원" value={d.won && comma(Number(d.won))} onChange={(v) => put('won', digits(v))} err={bad === 'won' && '산 값을 적어 주세요'} /></>}</div>
          {!thumb && <button className="wc-btn is-outline tw-start" onClick={add}><Icon name="add" size={20} />이 물건 더하기</button>}</section>}
        {!done && !thumb && list.length > 0 && <><Chips legend="왜 보내나요?" area={kinds} all={['선물', '판 물건', '견본', '쓰던 물건']} on={[kind]} onPick={(v) => { setKind(v); setBad(''); }} err={bad === 'kind' && '보내는 까닭을 골라 주세요'} />
          <div ref={sureAt}><Check on={sure} onFlip={() => { setSure(!sure); setBad(''); }} title="적은 것이 사실이에요" note={bad === 'sure' ? <span className="cr-warn">손님이 읽고 직접 눌러 주세요</span> : '손님이 읽고 직접 눌러요'} /></div></>}
        {done && <Kv rows={[['보내는 까닭', kind], ['무게', `${comma(grams)}g`], ['값', won(sum)]]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>신고서를 내지 못했어요. 적은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="신고서 내기" busy="내는 중" again="다시 내기" onGo={go} /></>}
        <Hush thumb={thumb}>{done || !list.length ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 맡아 둔 우편 찾아 주기 ── */

type Kept = { k: string; kind: string; came: string; until: string; left: number; from: string; spot: string; parcel?: boolean };
const KEPT: Kept[] = [{ k: 'letter', kind: '등기 편지', came: '12월 21일', until: '12월 31일', left: 3, from: '푸른시청', spot: '3번 선반' }, { k: 'box', kind: '등기 소포', came: '12월 24일', until: '1월 3일', left: 6, from: '새봄책방', spot: '7번 선반', parcel: true }];
const SELF = '본인이에요', AGENT = '대신 왔어요', SAME = '맞아요', DIFFER = '달라요', FINE = '멀쩡해요', HURT = '상했어요';

/** 돌려보내는 날이 가까운 것부터. 맞는 분인지 본 뒤에 보낸 곳을 보인다. 신분증 번호는 적지 않는다. */
export function HeldMail({ thumb = false }: P = {}) {
  const [on, setOn] = useState('');
  const [got, setGot] = useState<Record<string, string>>({});
  const [bad, setBad] = useState('');
  const [kept, setKept] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLFieldSetElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setOn(['normal', 'none', 'offline', 'loading', 'error'].includes(s) ? '' : s === 'hurt' ? 'box' : 'letter'); setGot(['done', 'failed'].includes(s) ? { who: SELF, id: SAME } : s === 'differ' ? { who: SELF, id: DIFFER } : s === 'agent' ? { who: AGENT } : s === 'hurt' ? { who: SELF, id: SAME, state: HURT } : {}); setBad(''); setKept(s === 'longer'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), none = demo.is('none');
  const it = KEPT.find((x) => x.k === on), asks = !got.who ? [] : [...(got.who === AGENT ? [{ id: 'paper', t: '맡긴다고 쓴 글이 있나요?', a: ['있어요', '없어요'] }] : []), { id: 'id', t: got.who === AGENT ? '오신 분의 신분증과 글에 적힌 이름이 같나요?' : '신분증의 얼굴과 이름이 받는 분과 같나요?', a: [SAME, DIFFER] }, ...(it?.parcel ? [{ id: 'state', t: '상자 겉은 어떤가요?', a: [FINE, HURT] }] : [])];
  const no = got.id === DIFFER || got.paper === '없어요', seen = !!got.who && got.id === SAME && got.paper !== '없어요' && (got.who === SELF || !!got.paper);
  const go = () => { if (!it) { setBad('it'); first(list); return; } const m = !got.who ? 'who' : asks.find((a) => !got[a.id])?.id; if (m) { setBad(m); box.current?.querySelector<HTMLElement>(`[data-id=${m}] button`)?.focus(); return; } send.go(); };
  const say = none ? '이 번호로 맡아 둔 것이 없어요' : done ? '우편을 내줬어요' : kept ? '1월 5일까지 맡아 둬요' : no ? '오늘은 내줄 수 없어요' : seen && it ? `${it.spot}에서 가져와요` : '찾으러 온 우편을 골라요';
  return (
    <States demo={demo} thumb={thumb} more={{ agent: '대신 옴', differ: '맞지 않음', hurt: '겉이 상함', longer: '더 맡아 둠', none: '없음', done: '내줌' }} show={{ loading: <Loading what="맡아 둔 우편" title="맡아 둔 우편 찾아 주기" />, offline: null, error: <LoadError what="맡아 둔 우편을" heading="맡아 둔 우편 찾아 주기" retry={demo.back} />, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="한여름 님 앞으로 온 것" title={say} sub={none ? '아직 배달하는 중이거나 다른 우체국에 있을 수 있어요' : done && it ? `${it.kind}, 오후 2시 40분` : kept ? '그날까지 안 오시면 보낸 분에게 돌아가요' : no ? '받는 분의 우편을 지키려는 거예요' : '돌려보내는 날이 가까운 것부터 보여요'} />
        <Off demo={demo} text="내줬다고 적을 수 없어요. 이어진 뒤에 내주세요." />
        {none ? <section className="ai-box fa-form"><h4>이렇게 더 찾아봐요</h4><ul className="ai-list"><li><span className="ai-grow"><b>안내 종이의 우체국 이름</b><small>옆 동네 우체국에 있을 수 있어요</small></span></li><li><span className="ai-grow"><b>등기 번호로 다시 찾기</b><small>안내 종이나 문자에 있어요</small></span></li></ul></section> : !done && !kept && <>
          <Choose legend="맡아 둔 우편" area={list} ways={KEPT.map((x) => ({ k: x.k, title: x.kind, note: `${x.came}에 왔어요. ${x.until}에 돌려보내요, ${x.left}일 남음${seen && on === x.k ? `. 보낸 곳 ${x.from}` : ''}` }))} on={on} onPick={(k) => { setOn(k); setGot({}); setBad(''); }} err={bad === 'it' && '찾을 우편을 골라 주세요'} />
          {it && !thumb && <div ref={box} className="ph-pairs"><div className="fa-form" data-id="who"><Chips legend="누가 오셨나요?" all={[SELF, AGENT]} on={[got.who ?? '']} onPick={(v) => { setGot({ who: v }); setBad(''); }} err={bad === 'who' && '누가 오셨는지 골라 주세요'} /></div>
            {asks.map((a) => <div key={a.id} className="fa-form" data-id={a.id}><Chips legend={a.t} all={a.a} on={[got[a.id] ?? '']} onPick={(v) => { setGot({ ...got, [a.id]: v }); setBad(''); }} err={bad === a.id && '하나를 골라 주세요'} /></div>)}</div>}
          {no && <section className="ai-box fa-form"><h4>다음에 가져올 것</h4><ul className="ai-list">{got.paper === '없어요' && <li><span className="ai-grow"><b>맡긴다고 쓴 글</b><small>받는 분 이름과 서명이 있어야 해요</small></span></li>}{got.id === DIFFER && <li><span className="ai-grow"><b>{got.who === AGENT ? '글에 적힌 분의 신분증' : '받는 분의 신분증'}</b><small>이름을 바꾸셨으면 바뀐 것이 나온 서류도 봐요</small></span></li>}</ul></section>}
          {got.state === HURT && !no && <Line icon="warning" warn>내드리기 전에 손님과 함께 겉을 봐 주세요. 손님은 받지 않고 까닭을 적을 수 있어요</Line>}</>}
        {!thumb && !done && !kept && !none && <>{send.failed && <Line icon="error" warn>내줬다고 적지 못했어요. 아직 내주지 마세요</Line>}<div className="wc-row">{!no && <Go send={send} demo={demo} label="우편 내주기" busy="적는 중" again="다시 적기" onGo={go} />}{it && <button className="wc-btn is-outline" onClick={() => { setKept(true); see(title); }}>더 맡아 두기</button>}</div></>}
        {!thumb && kept && <button className="wc-btn is-text tw-start" onClick={() => { setKept(false); see(title); }}>되돌리기</button>}
        <Hush thumb={thumb}>{done || !it ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 없어지거나 깨진 소포 ── */

const SCANS = [['12월 23일 오후 3시', '푸른우체국에서 받았어요'], ['12월 23일 오후 8시', '중부 모으는 곳에서 떠났어요'], ['12월 24일 오전 6시', '강서 모으는 곳에 닿았어요']];
const LATE = '아직 안 왔어요', BROKE = '깨져서 왔어요', GONE = '속이 비었어요', SENDER = '보낸 분', TAKER = '받는 분';
const PROOF = ['물건 값을 알 수 있는 것', '상자와 속을 찍은 사진'];

/** 버리지 말 것을 맨 먼저 말한다. 찍힌 것이 없는 동안은 없어졌다고 하지 않는다. 받을 돈을 약속하지 않는다. */
export function LostParcel({ thumb = false, cover = 500000, until = '2027년 12월 23일' }: P & { /** 물어 주는 한도. 앱이 지금 규정에서 받아 넣는다 */ cover?: number; /** 신청하는 마지막 날 */ until?: string } = {}) {
  const [kind, setKind] = useState('');
  const [who, setWho] = useState('');
  const [worth, setWorth] = useState('');
  const [has, setHas] = useState<string[]>([]);
  const [told, setTold] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), kinds = useRef<HTMLFieldSetElement>(null), whos = useRef<HTMLFieldSetElement>(null), worthAt = useRef<Box>(null);
  const ENDS = ['done', 'found', 'paid', 'refused'];
  const demo = useDemoState((s) => { const end = ENDS.includes(s) || s === 'failed'; setKind(s === 'broke' || s === 'refused' ? BROKE : end || s === 'taker' ? LATE : ''); setWho(end ? SENDER : s === 'taker' ? TAKER : ''); setWorth(end ? '80000' : ''); setHas(end ? PROOF.slice(0, 1) : []); setTold(false); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is(...ENDS), hurt = kind === BROKE || kind === GONE;
  const go = () => { if (!kind) { setBad('kind'); kinds.current?.querySelector('button')?.focus(); return; } if (!who) { setBad('who'); whos.current?.querySelector('button')?.focus(); return; } if (!num(worth)) { setBad('worth'); worthAt.current?.focus(); return; } send.go(); };
  const say = demo.is('found') ? '소포를 찾았어요' : demo.is('paid') ? '80,000원을 물어 드렸어요' : demo.is('refused') ? '이번에는 물어 드리지 못해요' : done ? '물어 달라고 신청했어요' : hurt ? '상자와 속을 버리지 마세요' : kind ? '소포를 찾고 있어요' : '무슨 일이 있었나요?';
  const sub = demo.is('found') ? '옆 동네 모으는 곳에 있었어요. 보통 내일쯤 닿아요' : demo.is('paid') ? '보낸 분의 계좌로 오늘 넣었어요' : demo.is('refused') ? '상자 겉에 눌린 자국이 없고 무게도 같았어요. 생각이 다르면 1588-0000에서 다시 물을 수 있어요' : done ? '살펴본 뒤에 문자로 알려요. 얼마를 받을지는 아직 몰라요' : hurt ? '담긴 그대로 두고 사진을 찍어 주세요. 무엇이 깨졌는지 함께 봐요' : '접수 번호 6012-0045-0178';
  return (
    <States demo={demo} thumb={thumb} more={{ broke: '깨져서 옴', taker: '받는 분이 물음', done: '신청함', found: '찾음', paid: '물어 줌', refused: '안 됨' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="없어지거나 깨진 소포" title={say} sub={sub} />
        <Off demo={demo} text="새로 찍힌 곳을 볼 수 없어요. 마지막으로 본 것이에요." />
        {!demo.is('paid') && <section className="fa-form"><h4>찍힌 곳</h4><ol className="ai-list">{[...SCANS].reverse().slice(0, thumb ? 2 : 3).map(([at, what], i) => <li key={at}><span className="ai-grow"><b>{what}</b><small>{at}{i ? '' : ', 마지막으로 찍혔어요'}</small></span></li>)}</ol></section>}
        {!done && <Chips legend="지금 어떤가요?" area={kinds} all={[LATE, BROKE, GONE]} on={[kind]} onPick={(v) => { setKind(v); setBad(''); }} err={bad === 'kind' && '하나를 골라 주세요'} />}
        {!done && !thumb && kind && <Chips legend="누가 물으시나요?" area={whos} all={[SENDER, TAKER]} on={[who]} onPick={(v) => { setWho(v); setBad(''); setTold(false); }} err={bad === 'who' && '누가 물으시는지 골라 주세요'} />}
        {!done && !thumb && kind && <section className="ai-box fa-form"><h4>신청하기 전에 알아 둘 것</h4><Kv rows={[['물어 주는 한도', `${won(cover)}까지, 실제로 잃은 만큼`], ['신청하는 날', `${until}까지`], ['신청하는 분', '보낸 분, 또는 보낸 분이 맡긴 받는 분']]} /></section>}
        {!done && !thumb && who === TAKER && <section className="ai-box fa-form"><h4>보낸 분에게 전할 글</h4><p>소포 6012-0045-0178에 일이 생겼어요. {until}까지 보낸 분이 우체국에 물어 달라고 신청할 수 있어요.</p><button className="wc-btn is-outline tw-start" onClick={() => setTold(true)}><Icon name={told ? 'check' : 'content_copy'} size={20} />{told ? '글을 복사했어요' : '글 복사하기'}</button></section>}
        {!done && !thumb && who === SENDER && <><Field label="물건 값" unit="원" at={worthAt} value={worth && comma(Number(worth))} onChange={(v) => { setWorth(digits(v)); setBad(''); }} err={bad === 'worth' && '물건 값을 적어 주세요'} /><div className="ph-ticks">{PROOF.map((x) => <Check key={x} on={has.includes(x)} onFlip={() => setHas(flip(has, x))} title={x} note="없어도 신청할 수 있어요" />)}</div></>}
        {done && <Kv rows={[['있었던 일', kind], ['적은 물건 값', won(num(worth))], ['함께 낸 것', has.join(', ') || '없어요']]} />}
        {!thumb && !done && who !== TAKER && <>{send.failed && <Line icon="error" warn>신청하지 못했어요. 적은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="물어 달라고 신청하기" busy="신청하는 중" again="다시 신청하기" onGo={go} /></>}
        <Hush thumb={thumb}>{told ? '글을 복사했어요' : done || !kind ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 여러 개 한꺼번에 맡기기 ── */

const LOT = [['0171', '부산 해운대구'], ['0172', '대전 서구'], ['0173', '제주 제주시'], ['0174', '강원 속초시'], ['0175', '서울 마포구']];
/** 찍히는 차례. 0172 는 두 번 찍히고 0988 은 목록에 없다. */
const BEEPS = ['0171', '0172', '0172', '0988', '0173', '0175', '0174'];

/** 두 번 찍어도 하나로 센다. 목록에 없는 것은 따로 두고, 몇 개를 넘기는지 버튼에 쓴다. */
export function BulkDrop({ thumb = false }: P = {}) {
  const [n, setN] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setN(s === 'short' || s === 'failed' ? 6 : s === 'all' || s === 'done' || s === 'late' ? 7 : 0); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), late = demo.is('late');
  const beeps = BEEPS.slice(0, n), hit = LOT.filter(([c]) => beeps.includes(c)), miss = LOT.filter(([c]) => !beeps.includes(c)), odd = beeps.filter((c, i) => !LOT.some(([x]) => x === c) && beeps.indexOf(c) === i), twice = LOT.filter(([c]) => beeps.filter((b) => b === c).length > 1).length;
  const last = beeps[n - 1], heard = !last ? '' : beeps.indexOf(last) < n - 1 ? `끝 번호 ${last}, 이미 찍었어요. 하나로 셌어요` : odd.includes(last) ? `끝 번호 ${last}, 목록에 없어요. 따로 두세요` : `끝 번호 ${last}, 찍었어요. 모두 ${hit.length}개`;
  const say = done ? `${hit.length}개를 넘겼어요` : !n ? '상자를 하나씩 찍어요' : miss.length ? `아직 안 찍힌 것 ${miss.length}개` : '적은 수와 찍은 수가 같아요';
  return (
    <States demo={demo} thumb={thumb} more={{ short: '하나 모자람', all: '수가 맞음', late: '마감 지남', done: '넘김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="새봄책방에서 맡긴 상자" title={say} sub={done ? '오후 4시 20분, 5시 차에 실어요' : late ? '오늘 5시 차는 떠났어요. 내일 오전 9시 차에 실어서 하루쯤 늦게 닿을 수 있어요' : '오후 5시 차에 실으려면 4시 40분까지 넘겨요'} />
        <Off demo={demo} text="찍은 것은 이 기기에 남아요. 넘기는 일은 이어진 뒤에 해 주세요." />
        <dl className="po-count"><div><dt>적은 수</dt><dd>{LOT.length}</dd></div><div data-s={hit.length === LOT.length ? 'ok' : undefined}><dt>찍은 수</dt><dd>{hit.length}</dd></div></dl>
        {!done && !thumb && n < BEEPS.length && <button className="wc-btn is-outline tw-start" onClick={() => setN(n + 1)}><Icon name="qr_code_scanner" size={20} />상자 찍기</button>}
        {!done && heard && !thumb && <p>{heard}</p>}
        {!thumb && !done && odd.length > 0 && <section className="ai-box fa-form"><h4>목록에 없는 것 {odd.length}개</h4><ul className="ai-list">{odd.map((c) => <li key={c}><span className="ai-grow"><b>끝 번호 {c}</b><small>섞지 말고 따로 두세요. 맡긴 곳에 물어봐요</small></span></li>)}</ul></section>}
        {!thumb && n > 0 && miss.length > 0 && <section><h4>{done ? '넘기지 않은 것' : '아직 안 찍힌 것'}</h4><ul className="ai-list">{miss.map(([c, to]) => <li key={c}><span className="ai-grow"><b>끝 번호 {c}</b><small>{to}</small></span></li>)}</ul></section>}
        {done && <><Kv rows={[['적은 수', `${LOT.length}개`], ['넘긴 수', `${hit.length}개`], ['따로 둔 것', `${odd.length}개`], ['두 번 찍힌 것', `${twice}개, 하나로 셌어요`]]} /><Line icon="receipt_long">같은 표를 맡긴 곳과 접수대가 함께 가져요</Line></>}
        {!thumb && !done && hit.length > 0 && <>{send.failed && <Line icon="error" warn>넘겼다고 적지 못했어요. 상자를 아직 싣지 마세요</Line>}<Go send={send} demo={demo} label={miss.length ? `찍은 ${hit.length}개만 넘기기` : `${hit.length}개 모두 넘기기`} busy="넘기는 중" again="다시 넘기기" onGo={() => send.go()} /></>}
        <Hush thumb={thumb}>{done ? '' : heard}</Hush>
      </div>
    </States>
  );
}

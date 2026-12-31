import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './gym.css';
import './fuel.css';
import './butcher.css';
import './fish.css';
import './sidedish.css';
import './pcroom.css';
import './bowling.css';
import './studycafe.css';
import './gosiwon.css';
import './hanclinic.css';
import './kidscafe.css';

/*
 * WSDS 1.61.0 키즈카페 8종.
 * 아이와 손목 번호, 사람과 시간은 지어낸 예시다. 나이, 시간, 볼 곳은 가게가 정하고 앱이 넘긴다.
 * 화면은 괜찮다고 정하지 않는다. 119와 112에 저절로 전화하지 않는다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main, off }: { children: ReactNode; onClick: () => void; main?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ no, thumb, calm }: { no: string; thumb: boolean; /** 아직 급하지 않을 때 */ calm?: boolean }) => <a className={`wc-btn ${calm ? 'is-outline' : 'is-danger'} tw-start`} href={`tel:${no}`} tabIndex={thumb ? -1 : undefined} onClick={(e) => e.preventDefault()}>{no}에 전화</a>;
const Count = ({ name, n, max, unit, thumb, onSet }: { name: string; n: number; max: number; unit: string; thumb: boolean; onSet: (n: number) => void }) => <span className="km-count" role="group" aria-label={name}><button aria-label={`${name} 하나 빼기`} disabled={n <= 0} tabIndex={thumb ? -1 : undefined} onClick={() => onSet(n - 1)}>−</button><b aria-live="polite">{n}{unit}</b><button aria-label={`${name} 하나 더하기`} disabled={n >= max} tabIndex={thumb ? -1 : undefined} onClick={() => onSet(n + 1)}>+</button></span>;

/** 값 한 묶음과 견본 상태를 함께 든다. 견본 상태에서 누르면 그 값에서 이어 간다. */
function useDesk<T extends object>(init: () => T, at: (state: string) => Partial<T>) {
  const [v, setV] = useState<T>(init);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setV({ ...init(), ...at(s) }); send.reset(); });
  const send = useSend(demo, title);
  const go = (p: Partial<T>, move = true) => { if (demo.state !== 'normal') demo.back(); setV({ ...v, ...p }); send.reset(); if (move) see(title); };
  return { v, go, demo, send, title };
}

/* ── 방방 차례 ── */

export type JumpMat = { no: number; /** 어린아이 칸 */ small?: boolean; band?: number; age?: number; /** 남은 분 */ left?: number; /** 함께 올라간 아이 */ two?: { band: number; age: number }; fell?: 'stop' | 'ask' };
export type JumpKid = { band: number; age: number };
const MATS: JumpMat[] = [{ no: 1, small: true, band: 21, age: 6, left: 3 }, { no: 2, small: true }, { no: 3, band: 34, age: 9, left: 5 }, { no: 4, band: 18, age: 10, left: 2 }];
const KIDS: JumpKid[] = [{ band: 40, age: 4 }, { band: 37, age: 9 }, { band: 25, age: 7 }];

/** 한 칸에 한 아이. 넘어진 아이, 두 아이, 시간 다 된 아이, 빈 칸 차례로 보인다. */
export function JumpTurn({ thumb = false, mats = MATS, kids = KIDS, min = 6, big = 8, turn = 5 }: P & { mats?: JumpMat[]; kids?: JumpKid[]; /** 이 나이부터 뛴다(만) */ min?: number; /** 이 나이부터 큰 아이 칸 */ big?: number; /** 한 번에 뛰는 분 */ turn?: number } = {}) {
  const one = (i: number, p: Partial<JumpMat>) => mats.map((m, k) => (k === i ? { ...m, ...p } : m));
  const last = mats.length - 1, full = mats.map((m, i) => (m.band ? m : { ...m, band: 50 + i, age: m.small ? min : big, left: turn }));
  const { v, go, demo, title } = useDesk(() => ({ mats, kids, sel: 0, socks: false }), (s) => (s === 'two' ? { mats: one(last, { two: { band: 45, age: 9 } }) } : s === 'fell' ? { mats: one(last, { fell: 'stop' }) } : s === 'over' ? { mats: one(last, { left: 0 }) } : s === 'full' ? { mats: full } : s === 'young' ? { kids: kids.filter((k) => k.age < min) } : s === 'empty' ? { mats: mats.map(({ no, small }) => ({ no, small })), kids: [] } : {}));
  const fits = (m: JumpMat, k: JumpKid) => k.age >= min && !!m.small === k.age < big;
  const fell = v.mats.find((m) => m.fell), two = v.mats.find((m) => m.two), over = v.mats.find((m) => m.band && m.left === 0);
  const next = v.kids.find((k) => v.mats.some((m) => !m.band && fits(m, k))), free = next && v.mats.find((m) => !m.band && fits(m, next));
  const picked = v.mats.find((m) => m.no === v.sel && m.band), at = fell ?? two ?? over ?? picked ?? free;
  const kind = fell ? 'fell' : two ? 'two' : over ? 'over' : picked ? 'picked' : free ? 'free' : v.mats.every((m) => m.band) ? 'full' : 'none';
  const say = { fell: fell?.fell === 'ask' ? '아픈 데를 물어요' : '옆 칸도 멈춰요', two: `${two?.no}번 칸에 한 아이만 남겨요`, over: `${over?.band}번에게 내려오라고 해요`, picked: `${picked?.band}번이 뛰고 있어요`, free: `${next?.band}번 차례예요`, full: '모든 칸에 한 명씩 있어요', none: '지금 올라갈 아이가 없어요' }[kind];
  const sub = { fell: fell?.fell === 'ask' ? '일으켜 세우지 않고 누운 채로 물어요' : `${fell?.no}번 칸에서 넘어졌어요`, two: '함께 뛰면 부딪혀요. 누가 먼저 왔는지는 나중에 봐요', over: '한 번 더 뛰고 내려오라고 말해요', picked: `${picked?.age}살, ${picked?.left}분 남았어요`, free: `${next?.age}살이에요. ${free?.no}번 칸으로 가요`, full: '먼저 끝나는 칸을 기다려요', none: '빈 칸은 그대로 둬요' }[kind];
  const put = (no: number, p: Partial<JumpMat>) => v.mats.map((m) => (m.no === no ? { ...m, ...p } : m));
  const off = { band: undefined, age: undefined, left: undefined, two: undefined, fell: undefined };
  return (
    <States demo={demo} thumb={thumb} more={{ two: '두 아이', fell: '넘어짐', over: '시간 됨', full: '모두 참', young: '어린아이만', empty: '아이 없음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`방방 ${v.mats.length}칸, 뛰는 아이 ${v.mats.filter((m) => m.band).length}명`} title={say} sub={sub} big={kind === 'fell' || kind === 'two'} />
        <Off demo={demo} text="차례는 이 기기에서 그대로 봐요." />
        <div className="kz-mats" role="group" aria-label="방방 칸">{v.mats.map((m) => <button key={m.no} data-k={m.fell || m.two ? 'bad' : fell ? 'stop' : m === at ? 'now' : m.band ? undefined : 'free'} aria-pressed={picked === m} disabled={!m.band || !!fell} tabIndex={thumb ? -1 : undefined} onClick={() => go({ sel: v.sel === m.no ? 0 : m.no })}>
          <small>{`${m.no}번 칸, ${m.small ? `${big}살 미만` : `${big}살부터`}`}</small>
          <b>{m.band ? `${m.band}번${m.two ? `, ${m.two.band}번` : ''}` : '빈 칸'}</b>
          <span>{m.fell ? '넘어짐' : m.two ? '두 아이' : fell ? '멈춤' : m.band ? (m.left ? `${m.left}분` : '시간 됨') : '한 명만'}</span></button>)}</div>
        {!thumb && fell && (fell.fell === 'stop' ? <Btn main onClick={() => go({ mats: put(fell.no, { fell: 'ask' }) })}>모두 멈췄어요</Btn> : <div className="gy-two"><Btn main onClick={() => go({ mats: put(fell.no, off), sel: 0 })}>아파해요. 어른을 불렀어요</Btn><Btn onClick={() => go({ mats: put(fell.no, off), sel: 0 })}>안 아프대요. 내려왔어요</Btn></div>)}
        {!thumb && kind === 'two' && two && <Btn main onClick={() => go({ mats: put(two.no, { two: undefined }), kids: two.two ? [two.two, ...v.kids] : v.kids })}>{`${two.two?.band}번이 내려왔어요`}</Btn>}
        {!thumb && kind === 'over' && over && <Btn main onClick={() => go({ mats: put(over.no, off), sel: 0 })}>내려왔어요</Btn>}
        {!thumb && kind === 'picked' && picked && <><Btn main onClick={() => go({ mats: put(picked.no, off), sel: 0 })}>내려왔어요</Btn><div className="gy-two"><Btn onClick={() => go({ mats: put(picked.no, { fell: 'stop' }), sel: 0 })}>넘어졌어요</Btn><Btn onClick={() => go({ sel: 0 })}>닫기</Btn></div></>}
        {!thumb && kind === 'free' && next && free && <><Check on={v.socks} onFlip={() => go({ socks: !v.socks }, false)} title="미끄럼 막는 양말을 신었어요" note="주머니에 든 것도 꺼내요" /><Btn main off={!v.socks} onClick={() => go({ mats: put(free.no, { ...next, left: turn }), kids: v.kids.filter((k) => k !== next), socks: false })}>{`${free.no}번 칸에 올렸어요`}</Btn></>}
        {v.kids.length > 0 && <ol className="gs-list" aria-label="기다리는 아이">{v.kids.map((k) => <li key={k.band}><b>{`${k.band}번, ${k.age}살`}</b><span>{k.age < min ? `${min}살부터 뛰어요. 작은 아이 놀이터로` : k === next ? '다음 차례' : k.age < big ? '어린아이 칸' : '큰 아이 칸'}</span></li>)}</ol>}
        <p className="wc-muted">공중돌기는 하지 않게 해요. 곁에서 계속 봐요.</p>
        <Hush thumb={thumb}>{kind === 'fell' || kind === 'two' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 보호자 맞추기 ── */

type GateStep = 'scan' | 'wrong' | 'mates' | 'open' | 'call' | 'id' | 'no' | 'quiet' | 'record' | 'left';

/** 번호가 같을 때만 문을 연다. 다른 어른이면 들어올 때 적은 번호로 묻는다. */
export function GuardianMatch({ thumb = false, band = 'A-27', others = ['A-72'], mates = 2, phone = '끝자리 0142' }: P & { band?: string; /** 견본에서 대어 볼 다른 번호 */ others?: string[]; /** 함께 들어온 아이 수 */ mates?: number; /** 들어올 때 적은 전화 */ phone?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'scan' as GateStep, adult: '', out: 1, same: false }), (s) => (({ matched: { step: 'open', adult: band, out: mates }, wrong: { step: 'wrong', adult: others[0] }, mates: { step: 'mates', adult: band }, call: { step: 'call' }, quiet: { step: 'quiet' }, no: { step: 'no' }, noband: { step: 'record' }, failed: { step: 'open', adult: band, out: mates }, left: { step: 'left', adult: band, out: mates } }) as Record<string, object>)[s] ?? {});
  const wait = mates - v.out, open = v.step === 'open' || v.step === 'left';
  const say = { scan: '어른 손목띠를 대요', wrong: '번호가 달라요', mates: `아이 ${wait}명이 아직 안에 있어요`, open: '문을 열어도 돼요', call: '적어 둔 어른에게 전화해요', id: '신분증을 봐요', no: '문을 열지 않아요', quiet: '안에서 함께 기다려요', record: '들어올 때 적은 것과 맞춰요', left: '함께 나갔어요' }[v.step];
  const sub = { scan: '아이만 문 앞에 두지 않아요', wrong: '손목띠가 바뀌었을 수 있어요. 아이는 안쪽에 있게 해요', mates: `${mates}명이 함께 들어왔어요`, open: `아이 ${mates}명과 어른이 함께 나가요`, call: `${phone}. 온 어른이 불러 준 번호로 걸지 않아요`, id: '전화로 들은 이름과 같은지 봐요', no: '적어 둔 어른이 아니라고 했어요. 다른 직원을 불러요', quiet: '전화를 안 받는 것은 맞다는 뜻이 아니에요', record: '손목띠가 없어도 적은 이름과 전화로 맞춰 볼 수 있어요', left: '손목띠를 모두 받았어요' }[v.step];
  const pass = (p: object = {}) => go({ ...p, step: wait > 0 ? 'mates' : 'open' });
  const k = !v.adult ? undefined : v.adult === band ? 'same' : 'wrong';
  return (
    <States demo={demo} thumb={thumb} more={{ matched: '같음', wrong: '다름', mates: '아이가 남음', call: '다른 어른', quiet: '전화 안 받음', no: '아니라고 함', noband: '손목띠 없음', left: '나감' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`아이 ${mates}명, 손목 번호 ${band}`} title={say} sub={sub} big={v.step === 'wrong' || v.step === 'no'} />
        <Off demo={demo} text="들어올 때 적은 것은 이 기기에 있어요. 맞춰 볼 수 있어요." />
        <div className="kz-bands" data-k={k} role="img" aria-label={`아이 ${band}, 어른 ${v.adult || '아직 안 댐'}${k ? `, ${k === 'same' ? '같음' : '다름'}` : ''}`}><div><small>아이</small><b>{band}</b></div><span aria-hidden="true">{k === 'same' ? '=' : k ? '≠' : '?'}</span><div data-none={v.adult ? undefined : ''}><small>어른</small><b>{v.adult || '– –'}</b></div></div>
        <p className="kz-door" data-open={open ? '' : undefined}>{open ? '문 열림' : '문 닫힘'}</p>
        {!thumb && v.step === 'scan' && <><Chips legend="댄 손목띠" all={[band, ...others]} on={[v.adult]} onPick={(a) => (a === band ? pass({ adult: a }) : go({ adult: a, step: 'wrong' }))} /><div className="gy-two"><Btn onClick={() => go({ step: 'call' })}>다른 어른이 왔어요</Btn><Btn onClick={() => go({ step: 'record' })}>손목띠가 없대요</Btn></div></>}
        {!thumb && v.step === 'wrong' && <div className="gy-two"><Btn main onClick={() => go({ step: 'scan', adult: '' })}>다시 대 보기</Btn><Btn onClick={() => go({ step: 'call' })}>다른 어른이에요</Btn></div>}
        {!thumb && v.step === 'mates' && <Btn main onClick={() => go(wait > 1 ? { out: v.out + 1 } : { out: mates, step: 'open' })}>한 명이 더 나왔어요</Btn>}
        {!thumb && (v.step === 'call' || v.step === 'quiet') && <><Btn main onClick={() => go({ step: 'id' })}>맞다고 했어요</Btn><div className="gy-two"><Btn onClick={() => go({ step: 'no' })}>아니라고 했어요</Btn>{v.step === 'call' && <Btn onClick={() => go({ step: 'quiet' })}>안 받아요</Btn>}</div></>}
        {!thumb && v.step === 'id' && <div className="gy-two"><Btn main onClick={() => pass()}>이름이 같아요</Btn><Btn onClick={() => go({ step: 'no' })}>달라요</Btn></div>}
        {!thumb && v.step === 'record' && <><Check on={v.same} onFlip={() => go({ same: !v.same }, false)} title="이름과 전화가 적은 것과 같아요" note="어른이 먼저 말하게 해요" /><Btn main off={!v.same} onClick={() => pass()}>맞춰 봤어요</Btn><Btn onClick={() => go({ step: 'call' })}>달라요. 전화하기</Btn></>}
        {v.step === 'no' && <><Line icon="info">억지로 데려가려고 하면 바로 전화해요.</Line><Call no="112" thumb={thumb} /></>}
        {!thumb && v.step === 'open' && <><Fail on={send.failed}>적지 못했어요. 문은 그대로 열 수 있어요</Fail><Go send={send} demo={keep(demo)} label="함께 나갔다고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'left' }))} /></>}
        {!thumb && ['left', 'no', 'quiet'].includes(v.step) && <Btn onClick={() => go({ step: 'scan', adult: '', out: 1, same: false })}>{v.step === 'left' ? '다음 아이' : '처음으로'}</Btn>}
        <Hush thumb={thumb}>{v.step === 'wrong' || v.step === 'no' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 아이 찾기 ── */

export type SearchSpot = { name: string; note: string; x: number; y: number; w: number; h: number };
const SPOTS: SearchSpot[] = [
  { name: '볼풀', note: '공 속까지 봐요', x: 24, y: 24, w: 112, h: 84 },
  { name: '화장실', note: '칸마다 열어 봐요', x: 300, y: 24, w: 96, h: 60 },
  { name: '미끄럼틀 안', note: '통 속을 봐요', x: 160, y: 24, w: 116, h: 60 },
  { name: '주방과 창고', note: '문 뒤까지 봐요', x: 24, y: 134, w: 112, h: 60 },
  { name: '파티 방', note: '탁자 밑을 봐요', x: 160, y: 110, w: 116, h: 84 },
];
const DOORS = ['앞문', '뒷문'], STAFF = ['김', '이', '박'], WEAR = ['노란 윗옷', '청바지', '줄무늬 양말', '맨발'];
type SeekStep = 'doors' | 'look' | 'call' | 'called' | 'found' | 'over';

/** 문을 맡긴 뒤에 찾는다. 정한 시간이 되면 112를 가장 크게 보인다. */
export function ChildSearch({ thumb = false, spots = SPOTS, doors = DOORS, staff = STAFF, wear = WEAR, limit = 10, each = 2, band = 27 }: P & { spots?: SearchSpot[]; doors?: string[]; staff?: string[]; wear?: string[]; /** 늦어도 이때 112(분) */ limit?: number; /** 한 곳을 보는 데 드는 분 */ each?: number; band?: number } = {}) {
  const all = Object.fromEntries(doors.map((d, i) => [d, staff[i]]));
  const { v, go, demo, title } = useDesk(() => ({ step: 'doors' as SeekStep, held: {} as Record<string, string>, wore: [] as string[], seen: [] as string[], min: 0, taken: false }), (s) => (({ look: { step: 'look', held: all, wore: [wear[0]], min: each }, late: { step: 'call', held: all, wore: [wear[0]], seen: spots.slice(0, 4).map((x) => x.name), min: limit }, taken: { step: 'call', held: all, wore: [wear[0]], min: each, taken: true }, called: { step: 'called', held: all, wore: [wear[0]], seen: spots.slice(0, 4).map((x) => x.name), min: limit }, found: { step: 'found', held: all, min: each * 2 }, over: { step: 'over', held: {}, min: each * 2 } }) as Record<string, object>)[s] ?? {});
  const open = doors.filter((d) => !v.held[d]), rest = spots.filter((s) => !v.seen.includes(s.name)), now = rest[0] ?? spots[0];
  const seeking = v.step === 'look' || v.step === 'called';
  const say = { doors: `${josa(open[0] ?? doors[0], '을/를')} 누가 맡나요?`, look: `${josa(now.name, '을/를')} 봐요`, call: '지금 112에 전화해요', called: `${josa(now.name, '을/를')} 다시 봐요`, found: '보호자를 만나게 해요', over: '문을 풀었어요' }[v.step];
  const sub = { doors: '찾기 전에 문부터 지켜요. 불이 나면 나갈 문이라 잠그지 않아요', look: now.note, call: v.taken ? '누가 데려간 것 같을 때는 기다리지 않아요' : `${v.min}분이 지났어요. 찾기는 다른 사람이 이어 가요`, called: '한 번 본 곳에도 아이가 옮겨 갈 수 있어요', found: '손목 번호를 맞춘 뒤에 문을 풀어요', over: '아이가 어디 있었는지만 적어요' }[v.step];
  const saw = () => { const seen = rest.length ? [...v.seen, now.name] : [now.name], min = v.min + each; go({ seen: seen.length >= spots.length && v.step === 'called' ? [] : seen, min, step: v.step === 'look' && (min >= limit || seen.length >= spots.length) ? 'call' : v.step }); };
  return (
    <States demo={demo} thumb={thumb} more={{ look: '찾는 중', late: '시간 됨', taken: '데려간 것 같음', called: '112에 알림', found: '찾음', over: '끝' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'doors' ? `${band}번 아이가 안 보여요` : `${band}번 아이, ${v.min}분 지남`} title={say} sub={sub} big={v.step === 'call' || v.step === 'doors'} />
        <Off demo={demo} text="전화는 걸 수 있어요. 다른 직원에게는 말로 알려요." />
        {v.step === 'call' && <><Call no="112" thumb={thumb} /><Kv rows={[['말할 것', `${band}번, 키즈카페 안에서 안 보임`], ['입은 것', v.wore.join(', ') || '아직 안 물음'], ['지난 시간', `${v.min}분`]]} /></>}
        <svg className="gy-pic pr-pic" viewBox="0 0 420 236" role="img" aria-label={`가게 그림. ${doors.map((d) => `${d} ${v.held[d] ? `${v.held[d]} 선생이 지킴` : '비어 있음'}`).join(', ')}. ${spots.map((s) => `${s.name} ${v.seen.includes(s.name) ? '봄' : '아직'}`).join(', ')}`}>
          <rect className="kz-room" x="8" y="8" width="404" height="204" />
          {spots.map((s) => { const done = v.seen.includes(s.name), here = seeking && s === now; return <g key={s.name}><rect className={`kz-spot${done ? ' is-seen' : ''}${here ? ' is-now' : ''}`} x={s.x} y={s.y} width={s.w} height={s.h} rx="4" /><text x={s.x + s.w / 2} y={s.y + s.h / 2 + (done ? -2 : 6)} textAnchor="middle" className={done ? 'dim' : undefined}>{s.name}</text>{done && <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 20} textAnchor="middle" className="dim">봤음</text>}</g>; })}
          {doors.map((d, i) => { const x = i ? 300 : 40; return <g key={d}><rect className={v.held[d] ? 'kz-exit is-held' : 'kz-exit'} x={x} y="202" width="80" height="20" />{v.held[d] && <circle className="kz-guard" cx={x + 40} cy="212" r="9" />}<text x={i ? x - 10 : x + 90} y="231" textAnchor={i ? 'end' : 'start'} className="dim">{d}</text></g>; })}
        </svg>
        {!thumb && v.step === 'doors' && open[0] && <Chips key={open[0]} legend={`${josa(open[0], '을/를')} 지킬 사람`} all={staff.filter((s) => !Object.values(v.held).includes(s)).map((s) => `${s} 선생`)} on={[]} onPick={(s) => go({ held: { ...v.held, [open[0]]: s.split(' ')[0] }, step: open.length > 1 ? 'doors' : 'look' })} />}
        {!thumb && seeking && <><Btn main onClick={() => go({ step: 'found' })}>찾았어요</Btn><Btn onClick={saw}>{`${now.name}에는 없어요`}</Btn></>}
        {!thumb && v.step === 'look' && <><Chips legend="본 옷차림" all={wear} on={v.wore} onPick={(w) => go({ wore: flip(v.wore, w) }, false)} /><Btn onClick={() => go({ step: 'call', taken: true })}>누가 데려간 것 같아요</Btn></>}
        {!thumb && v.step === 'call' && <div className="gy-two"><Btn onClick={() => go({ step: 'called' })}>전화했어요</Btn><Btn onClick={() => go({ step: 'found' })}>찾았어요</Btn></div>}
        {['doors', 'look'].includes(v.step) && <><p className="wc-muted">{`늦어도 ${limit}분이 되면 112에 알려요. 지금 걸어도 돼요.`}</p><Call no="112" thumb={thumb} calm /></>}
        {!thumb && v.step === 'found' && <Btn main onClick={() => go({ step: 'over', held: {} })}>보호자를 만났어요. 문 풀기</Btn>}
        {!thumb && v.step === 'over' && <Btn onClick={() => go({ step: 'doors', held: {}, wore: [], seen: [], min: 0, taken: false })}>처음으로</Btn>}
        <Hush thumb={thumb}>{v.step === 'call' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 머리 부딪힌 아이 보기 ── */

export type BumpSign = { ask: string; say: string };
const SIGNS: BumpSign[] = [
  { ask: '잠이 들어 깨우기 어렵나요?', say: '깨우기 어려워요' },
  { ask: '되풀이해 토하나요?', say: '되풀이해 토해요' },
  { ask: '몸을 떠나요?', say: '몸을 떨어요' },
  { ask: '말이나 걸음이 이상한가요?', say: '말이나 걸음이 이상해요' },
  { ask: '달래도 계속 우나요?', say: '달래도 계속 울어요' },
  { ask: '목이 아프거나 못 움직이나요?', say: '목이 아프거나 못 움직여요' },
];
type BumpStep = 'ask' | 'danger' | 'called' | 'parent' | 'watch' | 'paper' | 'saved';

/** 표시가 하나라도 있거나 모르면 119부터. 없어도 다시 놀게 하지 않는다. */
export function BumpWatch({ thumb = false, signs = SIGNS, each = 10, place = '미끄럼틀 앞' }: P & { signs?: BumpSign[]; /** 몇 분마다 다시 묻나 */ each?: number; place?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'ask' as BumpStep, at: 0, min: 0, why: '', came: false }), (s) => (({ danger: { step: 'danger', at: 1, why: signs[1].say }, unknown: { step: 'danger', at: 3, why: '모르겠어요' }, called: { step: 'called', why: signs[1].say }, parent: { step: 'parent', at: signs.length }, watch: { step: 'watch', at: signs.length, min: each }, paper: { step: 'paper', at: signs.length, came: true, min: each }, failed: { step: 'paper', at: signs.length, came: true, min: each }, saved: { step: 'saved', at: signs.length, came: true, min: each } }) as Record<string, object>)[s] ?? {});
  const say = { ask: signs[v.at]?.ask ?? '', danger: '지금 119에 전화해요', called: '움직이지 않게 하고 곁에 있어요', parent: '보호자를 불러요', watch: '곁에서 다시 물어요', paper: '보호자에게 종이를 건네요', saved: '적었어요' }[v.step];
  const sub = { ask: `${signs.length}가지 가운데 ${v.at + 1}번째`, danger: v.why === '모르겠어요' ? '모르겠으면 표시가 있는 것으로 봐요' : v.why, called: '먹을 것과 약을 주지 않아요', parent: '표시가 안 보여도 다시 놀게 하지 않아요', watch: `${each}분마다 처음부터 다시 물어요`, paper: '병원에 갈지는 보호자가 정해요', saved: '본 것과 때만 적었어요' }[v.step];
  const no = () => go(v.at + 1 < signs.length ? { at: v.at + 1 } : { at: signs.length, step: v.came ? 'paper' : v.min ? 'watch' : 'parent' });
  const list = !['paper', 'saved', 'called', 'danger'].includes(v.step);
  return (
    <States demo={demo} thumb={thumb} more={{ danger: '위험한 표시', unknown: '모르겠음', called: '119 부름', parent: '보호자 부르기', watch: '지켜보기', paper: '종이 건네기', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${place}에서 머리를 부딪힘${v.min ? `, ${v.min}분 지남` : ''}`} title={say} sub={sub} big={v.step === 'danger' || v.step === 'ask'} />
        <Off demo={demo} text="전화는 걸 수 있어요. 적은 것은 이어지면 보내요." />
        {v.step === 'danger' && <Call no="119" thumb={thumb} />}
        {!thumb && v.step === 'ask' && <div className="gy-two"><Btn main onClick={() => go({ step: 'danger', why: signs[v.at].say })}>그래요</Btn><Btn onClick={no}>아니에요</Btn><Btn onClick={() => go({ step: 'danger', why: '모르겠어요' })}>모르겠어요</Btn></div>}
        {!thumb && v.step === 'danger' && <Btn onClick={() => go({ step: 'called' })}>전화했어요</Btn>}
        {list && <ol className="kz-signs" aria-label="물어본 것">{signs.map((s, i) => <li key={s.say} data-k={i < v.at ? 'done' : i === v.at ? 'now' : undefined}><span>{s.say}</span><small>{i < v.at ? '아님' : i === v.at ? '묻는 중' : ''}</small></li>)}</ol>}
        {!thumb && v.step === 'parent' && <div className="gy-two"><Btn main onClick={() => go({ step: 'paper', came: true })}>보호자가 왔어요</Btn><Btn onClick={() => go({ step: 'watch', min: each })}>불렀어요. 기다리는 중</Btn></div>}
        {!thumb && v.step === 'watch' && <div className="gy-two"><Btn main onClick={() => go({ step: 'ask', at: 0, min: v.min + each })}>다시 묻기</Btn><Btn onClick={() => go({ step: 'paper', came: true })}>보호자가 왔어요</Btn></div>}
        {['paper', 'saved'].includes(v.step) && <section className="km-slip"><h4>이런 때는 바로 응급실에 가요</h4><ul>{signs.map((s) => <li key={s.say}>{s.say}</li>)}</ul><p className="wc-muted">{`${place}에서 부딪혔어요. 나중에 나타날 수도 있어요.`}</p></section>}
        {!thumb && v.step === 'paper' && <><Fail on={send.failed}>적지 못했어요. 종이는 먼저 건네요</Fail><Go send={send} demo={keep(demo)} label="건넸다고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'saved' }))} /></>}
        {!thumb && ['called', 'saved'].includes(v.step) && <Btn onClick={() => go({ step: 'ask', at: 0, min: 0, why: '', came: false })}>처음으로</Btn>}
        {!thumb && ['parent', 'watch', 'paper'].includes(v.step) && <Btn onClick={() => go({ step: 'danger', why: '아까와 달라졌어요' })}>아까와 달라졌어요</Btn>}
        {['parent', 'watch'].includes(v.step) && <Line icon="info">부딪힌 데는 천으로 싼 찬 것을 대 줘요.</Line>}
        <Hush thumb={thumb}>{v.step === 'danger' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 토한 자리 치우기 ── */

const SICK = ['kid', 'block', 'dress', 'pick', 'wash', 'mix', 'wet', 'rinse', 'hands', 'open'] as const;
type SickStep = (typeof SICK)[number] | 'done';

/** 아이, 막기, 걷어 내기, 씻기, 소독 차례. 젖은 채 둘 시간이 차기 전에는 물로 닦지 않는다. */
export function SickClean({ thumb = false, wide = 2, water = 1950, bleach = 50, hold = 10, each = 5 }: P & { /** 막는 폭(m) */ wide?: number; /** 물(mL) */ water?: number; /** 4% 락스(mL) */ bleach?: number; /** 젖은 채 두는 분 */ hold?: number; each?: number } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'kid' as SickStep, on: [] as string[], min: 0, pool: false }), (s) => (({ block: { step: 'block' }, dress: { step: 'dress' }, mix: { step: 'mix' }, wet: { step: 'wet' }, rinse: { step: 'rinse', min: hold }, pool: { step: 'dress', pool: true }, open: { step: 'open', min: hold }, failed: { step: 'open', min: hold }, done: { step: 'done', min: hold } }) as Record<string, object>)[s] ?? {});
  const at = SICK.indexOf(v.step as 'kid'), gear = ['장갑', '마스크'];
  const say = { kid: '아이부터 돌봐요', block: `${wide}m 넓게 막아요`, dress: '장갑과 마스크를 껴요', pick: '종이로 덮어 걷어 내요', wash: '세제로 닦아 내요', mix: '소독액을 만들어요', wet: `${hold - v.min}분 더 젖은 채로 둬요`, rinse: '물로 닦고 말려요', hands: '봉투를 묶고 손을 씻어요', open: '말랐는지 보고 열어요', done: '다시 열었어요' }[v.step];
  const sub = { kid: '입을 헹구게 하고 보호자를 불러요', block: '튄 것이 멀리까지 가요. 다른 아이를 먼저 옮겨요', dress: '마스크는 KF94를 써요', pick: '쓸거나 청소기로 빨아들이지 않아요', wash: '더러운 것이 남으면 소독이 잘 안 돼요', mix: `물 ${comma(water)}mL에 4% 락스 ${bleach}mL`, wet: '적신 천으로 덮듯이 닦아요. 뿌리지 않아요', rinse: '창문을 열고 아이 손이 닿는 데까지 닦아요', hands: '손 소독제 말고 비누로 씻어요', open: '젖었으면 미끄러워요', done: v.pool ? '볼풀은 공을 씻을 때까지 닫아 둬요' : '아이 이름은 다른 손님에게 말하지 않아요' }[v.step];
  const next = () => go({ step: SICK[at + 1], on: [] });
  const DONE: Partial<Record<SickStep, string>> = { kid: '보호자와 함께 있어요', pick: '봉투에 담았어요', wash: '닦아 냈어요', rinse: '물로 닦았어요', hands: '비누로 씻었어요' };
  return (
    <States demo={demo} thumb={thumb} more={{ block: '막기', dress: '장갑과 마스크', mix: '소독액', wet: '젖은 채 두기', rinse: '물로 닦기', pool: '볼풀 옆', open: '열기 전', done: '다시 엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'done' ? '놀이방 바닥' : `${SICK.length}가지 가운데 ${at + 1}번째`} title={say} sub={sub} big={v.step !== 'done'} />
        <Off demo={demo} text="차례는 이 기기에 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 150" role="img" aria-label={`바닥 그림. ${v.step === 'done' ? '열림' : at > 1 ? `${wide}m 막음` : '아직 안 막음'}${v.pool ? '. 볼풀 닫음' : ''}`}>
          <path className="kz-tiles" d="M8 42H412M8 78H412M8 114H412M80 8V142M152 8V142M224 8V142M296 8V142M368 8V142" /><rect className="kz-room" x="8" y="8" width="404" height="134" />
          {v.step !== 'done' && (at > 1 || v.step === 'block') && <ellipse className={at > 1 ? 'kz-ring' : 'kz-ring is-next'} cx="188" cy="75" rx="118" ry="56" />}
          {at >= 0 && at < 5 && <path className="kz-sick" d="M160 70Q166 52 188 58Q214 50 222 70Q240 84 216 92Q190 104 170 92Q148 88 160 70Z" />}
          {['mix', 'wet'].includes(v.step) && <ellipse className={v.step === 'wet' ? 'kz-wet' : 'kz-wet is-next'} cx="188" cy="75" rx="70" ry="32" />}
          {v.pool && <><rect className="kz-poolshut" x="326" y="22" width="76" height="106" rx="6" /><text x="364" y="72" textAnchor="middle">볼풀</text><text x="364" y="94" textAnchor="middle">닫음</text></>}
        </svg>
        {!thumb && v.step === 'block' && <><Btn main onClick={next}>막았어요</Btn><Check on={v.pool} onFlip={() => go({ pool: !v.pool }, false)} title="볼풀에도 튀었어요" note="볼풀을 닫고 공을 씻어요" /></>}
        {!thumb && v.step === 'dress' && <><Chips legend="낀 것" all={gear} on={v.on} onPick={(g) => go({ on: flip(v.on, g) }, false)} /><Btn main off={gear.some((g) => !v.on.includes(g))} onClick={next}>다 꼈어요</Btn></>}
        {!thumb && v.step === 'mix' && <><Check on={v.on.length > 0} onFlip={() => go({ on: v.on.length ? [] : ['only'] }, false)} title="다른 세제를 섞지 않았어요" note="섞으면 나쁜 기체가 나와요. 창문도 열어요" /><Btn main off={!v.on.length} onClick={next}>적셔서 닦았어요</Btn></>}
        {!thumb && v.step === 'wet' && <><p className="km-now" role="timer">{`${v.min}분 지남`}</p><div className="gy-two"><Btn main onClick={() => { const min = v.min + each; go(min >= hold ? { min: hold, step: 'rinse' } : { min }); }}>{`${each}분 뒤에도 젖어 있어요`}</Btn><Btn onClick={() => go({ min: 0 })}>말랐어요. 다시 적셨어요</Btn></div></>}
        {!thumb && DONE[v.step] && <Btn main onClick={next}>{DONE[v.step]}</Btn>}
        {!thumb && v.step === 'open' && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="말랐어요. 다시 열기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'done' }))} /></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'kid', on: [], min: 0, pool: false })}>처음으로</Btn>}
      </div>
    </States>
  );
}

/* ── 볼풀 공 씻기 ── */

type BagAt = 'pool' | 'dirty' | 'wet' | 'dry' | 'back';
const BAG: Record<BagAt, string> = { pool: '볼풀에', dirty: '씻기 전', wet: '젖음', dry: '마름', back: '넣음' };
const FOUND = ['아무것도 없음', '장난감 조각', '동전 모양 건전지', '유리나 바늘'];

/** 모두 꺼내고 바닥을 닦은 뒤에 넣는다. 젖은 자루는 넣지 못한다. */
export function BallWash({ thumb = false, bags = 4, size = 300, found = FOUND }: P & { bags?: number; /** 한 자루의 공 */ size?: number; found?: string[] } = {}) {
  const fill = (b: BagAt) => Array.from({ length: bags }, () => b);
  const { v, go, demo, send, title } = useDesk(() => ({ all: fill('pool'), floor: 'no' as 'no' | 'battery' | 'sharp' | 'dirty' | 'clean', bad: 0, lost: 0, crack: 0, open: false }), (s) => (({ floor: { all: fill('dirty') }, battery: { all: fill('dirty'), floor: 'battery' }, sharp: { all: fill('dirty'), floor: 'sharp' }, wash: { all: fill('dirty'), floor: 'clean' }, wet: { all: fill('wet'), floor: 'clean' }, dry: { all: ['back', 'dry', 'wet', 'wet'].slice(0, bags), floor: 'clean', bad: 3 }, short: { all: fill('back'), floor: 'clean', bad: 5, lost: 8 }, full: { all: fill('back'), floor: 'clean', bad: 5 }, failed: { all: fill('back'), floor: 'clean', bad: 5 }, open: { all: fill('back'), floor: 'clean', bad: 5, open: true } }) as Record<string, object>)[s] ?? {});
  const total = bags * size, inPool = v.all.filter((b) => b === 'pool').length, back = v.all.filter((b) => b === 'back').length;
  const kind = v.open ? 'open' : inPool ? 'out' : v.floor === 'no' ? 'look' : v.floor !== 'clean' ? v.floor : v.all.includes('dry') ? 'put' : v.all.includes('dirty') ? 'wash' : v.all.includes('wet') ? 'wait' : v.lost ? 'short' : 'full';
  const n = kind === 'out' ? v.all.indexOf('pool') : kind === 'put' ? v.all.indexOf('dry') : kind === 'wash' ? v.all.indexOf('dirty') : kind === 'wait' ? v.all.indexOf('wet') : -1;
  const say = { out: `${n + 1}번 자루에 꺼내요`, look: '바닥에 무엇이 있나요?', battery: '아이가 삼켰는지 알아봐요', sharp: '손으로 집지 않아요', dirty: '바닥을 닦아요', wash: `${n + 1}번 자루를 씻어요`, wait: '마를 때까지 기다려요', put: `${n + 1}번 자루를 넣어요`, short: `${v.lost}개가 안 보여요`, full: '공을 다 넣었어요', open: '볼풀을 열었어요' }[kind];
  const sub = { out: `${size}개씩 담아요. 볼풀은 닫아 뒀어요`, look: '손으로 쓸지 않고 눈으로 먼저 봐요', battery: '한 개라도 비면 기다리지 않고 응급실에 가요. 잃어버린 물건에 넣지 않아요', sharp: '집게로 집어 단단한 통에 버려요. 다 볼 때까지 닫아 둬요', dirty: '닦고 다 마른 뒤에 공을 넣어요', wash: '씻은 자루와 떨어뜨려 놓아요', wait: '젖은 공은 냄새가 나고 미끄러워요', put: '금이 가거나 눌린 공은 골라내요', short: '볼풀 밖과 자루 속을 봐요', full: `넣은 공 ${comma(total - v.bad - v.lost)}개, 버린 공 ${v.bad}개`, open: '다음에 씻을 날은 가게가 정해요' }[kind];
  const put = (b: BagAt) => v.all.map((x, i) => (i === n ? b : x));
  const level = (inPool + back) / bags;
  return (
    <States demo={demo} thumb={thumb} more={{ floor: '바닥 보기', battery: '건전지 나옴', sharp: '날카로운 것', wash: '씻기', wet: '젖음', dry: '넣기', short: '수가 모자람', full: '다 넣음', open: '다시 엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`공 ${comma(total)}개, ${bags}자루`} title={say} sub={sub} big={kind === 'battery' || kind === 'sharp'} />
        <Off demo={demo} text="세는 일은 그대로 할 수 있어요. 이어지면 적어요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 130" role="img" aria-label={`볼풀에 공 ${inPool + back}자루${v.open ? ', 열림' : ', 닫힘'}`}>
          {Array.from({ length: 60 }, (_, i) => ({ c: i % 15, r: Math.floor(i / 15) })).filter((_, i) => i < 60 * level).map(({ c, r }) => <circle key={`${c}${r}`} className="kz-ball" data-c={(c + r) % 3} cx={36 + c * 24.8 + (r % 2 ? 6 : 0)} cy={102 - r * 21} r="11" />)}
          <path className="kz-tub" d="M14 20V118H406V20" />{!v.open && <path className="kz-rope" d="M14 14H406" />}
        </svg>
        <ol className="kz-bags" aria-label="자루">{v.all.map((b, i) => <li key={i} data-k={b} data-now={i === n ? '' : undefined}><b>{i + 1}</b><span>{BAG[b]}</span></li>)}</ol>
        {!thumb && kind === 'out' && <Btn main onClick={() => go({ all: put('dirty') })}>꺼냈어요</Btn>}
        {!thumb && kind === 'look' && <Chips legend="바닥에서 나온 것" all={found} on={[]} onPick={(f) => go({ floor: /건전지/.test(f) ? 'battery' : /유리|바늘/.test(f) ? 'sharp' : 'dirty' })} />}
        {kind === 'battery' && <Call no="119" thumb={thumb} />}
        {!thumb && kind === 'battery' && <Btn onClick={() => go({ floor: 'dirty' })}>물어봤어요. 삼킨 아이가 없어요</Btn>}
        {!thumb && kind === 'sharp' && <Btn main onClick={() => go({ floor: 'dirty' })}>통에 버리고 바닥을 다 봤어요</Btn>}
        {!thumb && kind === 'dirty' && <Btn main onClick={() => go({ floor: 'clean' })}>닦고 말렸어요</Btn>}
        {!thumb && kind === 'wash' && <Btn main onClick={() => go({ all: put('wet') })}>씻었어요</Btn>}
        {!thumb && kind === 'wait' && <Btn onClick={() => go({ all: put('dry') })}>{`${n + 1}번 자루가 다 말랐어요`}</Btn>}
        {!thumb && kind === 'put' && <><div className="km-line"><span>금이 간 공</span><Count name="금이 간 공" n={v.crack} max={size} unit="개" thumb={thumb} onSet={(c) => go({ crack: c }, false)} /></div><Btn main onClick={() => go({ all: put('back'), bad: v.bad + v.crack, crack: 0 })}>{`${comma(size - v.crack)}개 넣었어요`}</Btn></>}
        {!thumb && kind === 'short' && <div className="gy-two"><Btn main onClick={() => go({ lost: 0 })}>찾아서 넣었어요</Btn><Btn onClick={() => go({ lost: 0, bad: v.bad + v.lost })}>없어진 수로 적기</Btn></div>}
        {!thumb && kind === 'full' && <><Fail on={send.failed}>적지 못했어요. 센 수는 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label="적고 볼풀 열기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ open: true }))} /></>}
        {!thumb && kind === 'open' && <Btn onClick={() => go({ all: fill('pool'), floor: 'no', bad: 0, lost: 0, crack: 0, open: false })}>처음으로</Btn>}
        <Hush thumb={thumb}>{kind === 'battery' || kind === 'sharp' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 놀이기구 아침 살피기 ── */

export type PlayItem = { name: string; checks: string[] };
const PLAY: PlayItem[] = [
  { name: '방방', checks: ['그물에 구멍이 없어요', '스프링 덮개가 틈 없이 붙어 있어요'] },
  { name: '미끄럼틀', checks: ['금이 가거나 튀어나온 데가 없어요', '내려오는 데 매트가 있어요'] },
  { name: '볼풀', checks: ['바닥에 떨어진 것이 없어요', '둘레 매트가 붙어 있어요'] },
  { name: '오르는 벽', checks: ['잡는 데가 흔들리지 않아요', '밑에 매트가 있어요'] },
];
type PlayMark = { /** 괜찮다고 본 수 */ ok: number; bad?: string; roped?: boolean; fixer?: string };
const CREW = ['김 선생', '이 선생', '박 선생'];

/** 볼 곳을 다 봐야 괜찮다고 쓴다. 이상하면 그 기구만 닫는다. 고친 사람은 다시 본 사람이 될 수 없다. */
export function PlayRound({ thumb = false, items = PLAY, crew = CREW }: P & { items?: PlayItem[]; crew?: string[] } = {}) {
  const good = (): PlayMark[] => items.map((i) => ({ ok: i.checks.length }));
  const bad = (p: Partial<PlayMark>) => good().map((m, i) => (i === 1 ? { ok: 0, bad: items[1].checks[0], ...p } : m));
  const { v, go, demo, send, title } = useDesk(() => ({ marks: items.map(() => ({ ok: 0 })) as PlayMark[], sel: -1, open: false }), (s) => (({ bad: { marks: bad({}) }, closed: { marks: bad({ roped: true }) }, fixed: { marks: bad({ roped: true, fixer: crew[0] }), sel: 1 }, all: { marks: good() }, failed: { marks: good() }, open: { marks: bad({ roped: true }), open: true } }) as Record<string, object>)[s] ?? {});
  const fine = (i: number) => !v.marks[i].bad && v.marks[i].ok >= items[i].checks.length, shut = (i: number) => !!v.marks[i].bad && !!v.marks[i].roped;
  const rope = v.marks.findIndex((m) => m.bad && !m.roped), todo = items.findIndex((_, i) => !fine(i) && !shut(i));
  const n = rope >= 0 ? rope : v.sel >= 0 && !v.open ? v.sel : todo, it = items[n], m = v.marks[n];
  const kind = v.open ? 'open' : rope >= 0 ? 'rope' : n < 0 ? 'all' : m.fixer ? 'again' : m.bad ? 'fix' : fine(n) ? 'fine' : 'check';
  const closed = items.filter((_, i) => shut(i)).map((x) => x.name);
  const say = { open: '문을 열었어요', rope: `${josa(it?.name ?? '', '을/를')} 줄로 막아요`, all: closed.length ? `${josa(closed.join(', '), '을/를')} 닫고 열어요` : '모두 봤어요', again: '다른 사람이 다시 봐요', fix: `${josa(it?.name ?? '', '은/는')} 닫혀 있어요`, fine: `${josa(it?.name ?? '', '은/는')} 다 봤어요`, check: `${josa(it?.name ?? '', '을/를')} 봐요` }[kind];
  const sub = { open: closed.length ? `${josa(closed.join(', '), '은/는')} 오늘 쓰지 않아요` : '기구를 모두 써요', rope: '조심하라고 붙여 두고 열지 않아요', all: '날마다 보는 일이에요. 법에서 정한 검사는 따로 받아요', again: `${josa(m?.fixer ?? '', '이/가')} 고쳤어요. 고친 사람은 다시 본 사람이 될 수 없어요`, fix: '테이프로 감아 둔 것은 고친 것이 아니에요', fine: '이상한 데가 없었어요', check: `볼 곳 ${it?.checks.length}곳 가운데 ${(m?.ok ?? 0) + 1}번째` }[kind];
  const put = (p: Partial<PlayMark>, sel = v.sel) => go({ marks: v.marks.map((x, i) => (i === n ? { ...x, ...p } : x)), sel });
  const tell = (i: number) => (shut(i) ? '닫음' : v.marks[i].bad ? '이상함' : fine(i) ? '봤음' : `${v.marks[i].ok}/${items[i].checks.length}`);
  return (
    <States demo={demo} thumb={thumb} more={{ bad: '이상함', closed: '하나 닫음', fixed: '고친 뒤', all: '모두 봄', open: '엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`기구 ${items.length}개 가운데 ${items.filter((_, i) => fine(i) || shut(i)).length}개 봄`} title={say} sub={sub} big={kind === 'rope'} />
        <Off demo={demo} text="보는 일은 그대로 할 수 있어요. 이어지면 적어요." />
        <div className="kz-yard" role="group" aria-label="놀이기구">{items.map((x, i) => <button key={x.name} data-k={shut(i) ? 'shut' : v.marks[i].bad ? 'bad' : fine(i) ? 'fine' : undefined} aria-pressed={kind !== 'open' && i === n} disabled={rope >= 0 || v.open} tabIndex={thumb ? -1 : undefined} onClick={() => go({ sel: i })}><b>{x.name}</b><small>{tell(i)}</small></button>)}</div>
        {!thumb && kind === 'check' && <><p className="kz-ask">{it.checks[m.ok]}</p><div className="gy-two"><Btn main onClick={() => put({ ok: m.ok + 1 }, m.ok + 1 >= it.checks.length ? -1 : n)}>그래요</Btn><Btn onClick={() => put({ bad: it.checks[m.ok] })}>아니에요</Btn></div></>}
        {kind === 'rope' && <div><p className="wc-muted">아니라고 답했어요</p><p className="kz-ask">{m.bad}</p></div>}
        {!thumb && kind === 'rope' && <Btn main onClick={() => put({ roped: true }, -1)}>줄로 막았어요</Btn>}
        {!thumb && kind === 'fix' && <Chips legend="고친 사람" all={crew} on={[]} onPick={(c) => put({ fixer: c }, n)} />}
        {!thumb && kind === 'again' && <Chips legend="다시 볼 사람" all={crew.filter((c) => c !== m.fixer)} on={[]} onPick={() => put({ ok: 0, bad: undefined, roped: undefined, fixer: undefined }, n)} />}
        {!thumb && ['fix', 'again', 'fine'].includes(kind) && <Btn onClick={() => go({ sel: -1 })}>닫기</Btn>}
        {!thumb && kind === 'all' && <><Fail on={send.failed}>적지 못했어요. 본 것은 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label="적고 문 열기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ open: true, sel: -1 }))} /></>}
        {kind === 'open' && closed.length > 0 && <section className="km-slip"><h4>손님에게 보일 글</h4><p>{`${josa(closed.join(', '), '은/는')} 고치는 중이라 오늘 쉬어요.`}</p></section>}
        {!thumb && kind === 'open' && <Btn onClick={() => go({ marks: items.map(() => ({ ok: 0 })), sel: -1, open: false })}>처음으로</Btn>}
      </div>
    </States>
  );
}

/* ── 작은 조각 재기 ── */

type PartStep = 'kind' | 'tube' | 'edge' | 'count' | 'short' | 'danger' | 'called' | 'end';

/** 통에 넣어 본 답만 받는다. 건전지와 자석은 재지 않는다. 삼킨 것 같으면 119부터. */
export function SmallPart({ thumb = false, toy = '나무 기차', pieces = 8, age = 3 }: P & { toy?: string; /** 짝이 맞는 조각 수 */ pieces?: number; /** 이 나이 미만 방 */ age?: number } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'kind' as PartStep, kind: '조각', fits: undefined as boolean | undefined, tried: false, sharp: false, n: pieces, saved: false }), (s) => (({ tube: { step: 'tube' }, fits: { step: 'count', fits: true }, big: { step: 'edge', fits: false }, short: { step: 'short', fits: true, n: pieces - 1 }, battery: { step: 'short', kind: '건전지' }, danger: { step: 'danger', kind: '건전지' }, called: { step: 'called' }, end: { step: 'end', fits: true }, failed: { step: 'end', fits: true }, saved: { step: 'end', fits: true, saved: true } }) as Record<string, object>)[s] ?? {});
  const power = v.kind !== '조각', out = v.fits || v.sharp || power, gone = pieces - v.n;
  const say = { kind: '무엇이 떨어졌나요?', tube: '통에 넣어 봐요', edge: '끈이나 날카로운 데가 있나요?', count: '남은 조각을 세요', short: power ? '바로 치우고 아이를 봐요' : `${gone}개가 없어요`, danger: '지금 119에 전화해요', called: '곁에서 숨을 봐요', end: v.saved ? '적었어요' : power || gone ? '다시 내놓지 않아요' : out ? `${age}살 미만 방에서 치워요` : '제자리에 둬도 돼요' }[v.step];
  const sub = { kind: `${toy}에서 떨어졌어요`, tube: '눈으로 어림하지 않아요. 눕혀도 보고 세워도 봐요', edge: '통보다 커도 다칠 수 있어요', count: `${josa(toy, '은/는')} 조각이 ${pieces}개예요`, short: power ? `${josa(v.kind, '은/는')} 재지 않아요. 빈 데가 있으면 삼켰을 수 있어요` : '아이가 삼켰는지부터 알아봐요', danger: '아픈지 기다려 보지 않아요. 토하게 하지 않아요', called: '삼킨 것과 같은 것을 구급대에 보여 줘요', end: power || gone ? '짝이 다 맞을 때까지 따로 둬요. 붙여서 내놓지 않아요' : out ? '큰 아이 방에는 둘 수 있는지 다시 봐요' : '통보다 크고 날카로운 데가 없어요' }[v.step];
  const y = v.fits === undefined ? 14 : v.fits ? 74 : 18;
  return (
    <States demo={demo} thumb={thumb} more={{ tube: '재는 중', fits: '통에 들어감', big: '안 들어감', short: '조각 모자람', battery: '건전지', danger: '삼킨 것 같음', called: '119 부름', end: '둘 곳', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'danger' || v.step === 'called' ? '삼킨 것 같아요' : toy} title={say} sub={sub} big={['danger', 'short'].includes(v.step)} />
        <Off demo={demo} text="재는 일은 그대로 할 수 있어요. 이어지면 적어요." />
        {v.step === 'danger' && <><Call no="119" thumb={thumb} /><Line icon="info">숨을 못 쉬거나 기침을 못 하면 바로 목 막힘 도움을 열어요.</Line></>}
        {!power && !['danger', 'called'].includes(v.step) && <svg className="gy-pic pr-pic kz-tubepic" viewBox="0 0 220 150" role="img" aria-label={`재는 통. 조각이 ${v.fits === undefined ? '통 위에 있음' : v.fits ? '다 들어감' : '걸려서 안 들어감'}`}>
          <path className="kz-tube" d="M66 40V128Q66 138 76 138H144Q154 138 154 128V40" />{v.fits === false ? <path className="kz-part" d="M54 20H166V52H146V62H74V52H54Z" /> : <path className="kz-part" data-bad={v.fits ? '' : undefined} d={`M88 ${y}H132V${y + 24}H122V${y + 36}H98V${y + 24}H88Z`} />}
        </svg>}
        {!thumb && v.step === 'kind' && <Chips legend="떨어진 것" all={['조각', '건전지', '센 자석']} on={[]} onPick={(k) => go({ kind: k, step: k === '조각' ? 'tube' : 'short' })} />}
        {!thumb && v.step === 'tube' && <><Check on={v.tried} onFlip={() => go({ tried: !v.tried }, false)} title="눕히고 세워서 넣어 봤어요" note="누르지 않고 놓아요" /><div className="gy-two"><Btn main off={!v.tried} onClick={() => go({ fits: true, step: 'count' })}>다 들어가요</Btn><Btn off={!v.tried} onClick={() => go({ fits: false, step: 'edge' })}>안 들어가요</Btn></div></>}
        {!thumb && v.step === 'edge' && <div className="gy-two"><Btn main onClick={() => go({ sharp: true, step: 'count' })}>있어요</Btn><Btn onClick={() => go({ sharp: false, step: 'count' })}>없어요</Btn></div>}
        {!thumb && v.step === 'count' && <><div className="km-line"><span>{`조각 (${pieces}개)`}</span><Count name="남은 조각" n={v.n} max={pieces} unit="개" thumb={thumb} onSet={(n) => go({ n }, false)} /></div><Btn main onClick={() => go({ step: gone ? 'short' : 'end' })}>{gone ? `${gone}개가 없어요` : '수가 맞아요'}</Btn></>}
        {!thumb && v.step === 'short' && <><Btn main onClick={() => go({ step: 'danger' })}>삼킨 것 같거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end', n: power ? v.n : pieces })}>{power ? '모두 찾았고 치웠어요' : `없어진 ${gone}개를 찾았어요`}</Btn></>}
        {!thumb && v.step === 'danger' && <Btn onClick={() => go({ step: 'called' })}>전화했어요</Btn>}
        {!thumb && v.step === 'end' && !v.saved && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label={out ? '치웠다고 적기' : '봤다고 적기'} busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ saved: true }))} /></>}
        {!thumb && (v.saved || v.step === 'called') && <Btn onClick={() => go({ step: 'kind', kind: '조각', fits: undefined, tried: false, sharp: false, n: pieces, saved: false })}>처음으로</Btn>}
        {!thumb && ['kind', 'tube', 'edge', 'count'].includes(v.step) && <Btn onClick={() => go({ step: 'danger' })}>아이가 삼킨 것 같아요</Btn>}
        <Hush thumb={thumb}>{v.step === 'danger' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

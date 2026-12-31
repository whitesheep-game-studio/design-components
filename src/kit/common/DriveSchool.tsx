import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Line, Off, flip, see } from './desk';
import type { P } from './desk';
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
import './bathhouse.css';
import './songroom.css';
import './driveschool.css';

/*
 * WSDS 1.64.0 운전학원 8종.
 * 사람과 차, 길과 점수는 지어낸 예시다. 시간과 한도, 물음은 학원이 정하고 앱이 넘긴다.
 * 화면은 운전해도 된다거나 시험에 붙는다고 정하지 않는다. 차가 움직이는 동안에는 누를 것을 두지 않는다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main, off }: { children: ReactNode; onClick: () => void; main?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ no, thumb, name, calm }: { no: string; thumb: boolean; name?: string; /** 가장 급한 전화가 아닐 때 */ calm?: boolean }) => <a className={`wc-btn ${calm ? 'is-outline' : 'is-danger'} tw-start`} href={`tel:${no}`} tabIndex={thumb ? -1 : undefined} onClick={(e) => e.preventDefault()}>{`${name ? `${name} ` : ''}${no}에 전화`}</a>;
const Count = ({ name, n, min = 0, max, step = 1, unit, thumb, onSet }: { name: string; n: number; min?: number; max: number; step?: number; unit: string; thumb: boolean; onSet: (n: number) => void }) => { const to = (d: number) => onSet(Math.round((n + d) * 10) / 10); return <div className="km-line"><span>{name}</span><span className="km-count" role="group" aria-label={name}><button aria-label={`${name} 줄이기`} disabled={n <= min} tabIndex={thumb ? -1 : undefined} onClick={() => to(-step)}>−</button><b aria-live="polite">{n}{unit}</b><button aria-label={`${name} 늘리기`} disabled={n >= max} tabIndex={thumb ? -1 : undefined} onClick={() => to(step)}>+</button></span></div>; };

/** 값 한 묶음과 견본 상태를 함께 든다. 견본 상태에서 누르면 그 값에서 이어 간다. */
function useDesk<T extends object>(init: () => T, at: (state: string) => Partial<T>) {
  const [v, setV] = useState<T>(init);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setV({ ...init(), ...at(s) }); send.reset(); });
  const send = useSend(demo, title);
  const go = (p: Partial<T>, move = true) => { if (demo.state !== 'normal') demo.back(); setV({ ...v, ...p }); send.reset(); if (move) see(title); };
  return { v, go, demo, send, title };
}

/* ── 타기 전에 몸 보기 ── */

export type FitAsk = { ask: string; /** 물음에 네가 좋은 답일 때 */ yes?: boolean; /** 도로에 나갈 때만 묻는다 */ road?: boolean; k: 'drink' | 'drug' | 'sleep' | 'ill' | 'permit' };
const BODY: FitAsk[] = [
  { ask: '어제저녁부터 술을 마셨나요?', k: 'drink' },
  { ask: '졸리거나 운전하지 말라는 약을 먹었나요?', k: 'drug' },
  { ask: '지금 졸린가요?', k: 'sleep' },
  { ask: '아프거나 어지러운가요?', k: 'ill' },
];
const PERMIT: FitAsk = { ask: '연습면허를 눈으로 봤나요?', yes: true, road: true, k: 'permit' };
type FitStep = 'ask' | 'stop' | 'coach' | 'permit' | 'clear' | 'moved';

/** 강사부터 묻고 교육생에게 묻는다. 모르겠다는 답은 걸린 것으로 본다. */
export function DriveFit({ thumb = false, coach = '박 강사', learner = '김하늘', road = true, asks = BODY }: P & { coach?: string; learner?: string; /** 도로에 나가는 교육 */ road?: boolean; asks?: FitAsk[] } = {}) {
  const list = [...asks.map((a) => ({ ...a, who: 0 })), ...asks.map((a) => ({ ...a, who: 1 })), ...(road ? [{ ...PERMIT, who: 1 }] : [])], n = asks.length;
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'ask' as FitStep, i: 0, car: false, yard: false }), (s) => (({ learner: { i: n }, permitask: { i: n * 2 }, stop: { step: 'stop', i: n }, unsure: { step: 'stop', i: n + 1 }, failed: { step: 'stop', i: n }, coach: { step: 'coach', i: 2 }, permit: { step: 'permit', i: n * 2 }, clear: { step: 'clear', i: list.length }, moved: { step: 'moved', i: n } }) as Record<string, object>)[s] ?? {});
  const q = list[Math.min(v.i, list.length - 1)], who = q.who ? learner : coach;
  const say = { ask: q.ask, stop: '오늘은 운전하지 않아요', coach: '다른 강사로 바꿔요', permit: '도로에는 못 나가요', clear: '물은 것에 걸린 것이 없어요', moved: '날짜를 옮겼어요' }[v.step];
  const sub = { ask: `${who} 님에게 물어요. ${list.length - v.i}개 남았어요`, stop: '얼마나 마셨는지, 몇 시간이 지났는지 셈하지 않아요', coach: `${learner} 님의 교육 시간은 빼지 않아요`, permit: '장내 교육으로 바꾸거나 날짜를 옮겨요', clear: v.yard ? '오늘은 장내에서만 해요. 몰다가 졸리거나 아프면 바로 세워요' : '몰다가 졸리거나 아프면 바로 세워요', moved: '예약표에는 까닭 없이 못 탐이라고만 써요' }[v.step];
  const answer = (good: boolean) => go(good ? (v.i + 1 < list.length ? { i: v.i + 1 } : { step: 'clear', i: list.length }) : { step: q.k === 'permit' ? 'permit' : q.who ? 'stop' : 'coach' });
  const mark = (w: number, k: number) => { const at = list.findIndex((x) => x.who === w) + k; return at < v.i || v.step === 'clear' ? 'ok' : at === v.i ? (v.step === 'ask' ? 'now' : 'bad') : undefined; };
  return (
    <States demo={demo} thumb={thumb} more={{ learner: '교육생 차례', permitask: '연습면허 볼 때', stop: '교육생이 걸림', unsure: '모르겠다고 함', coach: '강사가 걸림', permit: '연습면허 없음', clear: '걸린 것 없음', moved: '날짜 옮김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={road && !v.yard ? '도로 교육' : '장내 교육'} title={say} sub={sub} big={v.step === 'stop' || v.step === 'coach'} />
        <Off demo={demo} text="묻는 것은 그대로 할 수 있어요. 옮긴 날짜는 이어지면 보내요." />
        <div className="dr-seats" role="img" aria-label={`${coach} 물음 ${n}개, ${learner} 물음 ${list.length - n}개 가운데 ${Math.min(v.i, list.length)}개 답함`}>{[learner, coach].map((name, c) => { const w = c ? 0 : 1; return <div key={name} data-now={v.step === 'ask' && q.who === w ? '' : undefined}><b>{name}</b><small>{w ? '운전석' : '옆자리'}</small><span>{list.filter((x) => x.who === w).map((x, k) => <i key={x.ask} data-k={mark(w, k)}>{({ ok: '✓', bad: '×', now: '?' } as Record<string, string>)[mark(w, k) ?? ''] ?? ''}</i>)}</span></div>; })}</div>
        {!thumb && v.step === 'ask' && (q.yes ? <div className="gy-two"><Btn main onClick={() => answer(true)}>네, 봤어요</Btn><Btn onClick={() => answer(false)}>없거나 못 봤어요</Btn></div> : <><div className="gy-two"><Btn main onClick={() => answer(true)}>아니요</Btn><Btn onClick={() => answer(false)}>네</Btn></div><Btn onClick={() => answer(false)}>모르겠어요</Btn></>)}
        {!thumb && v.step === 'coach' && <Btn main onClick={() => go({ step: 'ask', i: 0 })}>바꿨어요. 새 강사에게 묻기</Btn>}
        {!thumb && v.step === 'permit' && <Btn onClick={() => go({ step: 'clear', i: list.length, yard: true })}>장내 교육으로 바꾸기</Btn>}
        {!thumb && v.step === 'stop' && <><Check on={v.car} onFlip={() => go({ car: !v.car }, false)} title="차를 몰고 왔대요" note="돌아갈 길도 함께 정해요" />{v.car && <Line icon="info">차는 두고 가게 하고 택시나 데리러 올 사람을 불러요.</Line>}</>}
        {!thumb && ['stop', 'permit'].includes(v.step) && <><Fail on={send.failed}>옮기지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="날짜 옮기기" busy="옮기는 중" again="다시 옮기기" onGo={() => send.go(() => go({ step: 'moved' }))} /></>}
        {!thumb && ['clear', 'moved'].includes(v.step) && <Btn onClick={() => go({ step: 'ask', i: 0, car: false, yard: false })}>다음 교육생</Btn>}
        <Hush thumb={thumb}>{['stop', 'coach', 'permit'].includes(v.step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 운전석 맞추기 ── */

export type CabinPart = { k: 'seat' | 'back' | 'head' | 'wheel' | 'mirror' | 'belt' | 'brake'; name: string; say: string; look: string };
const CABIN: CabinPart[] = [
  { k: 'seat', name: '의자', say: '의자를 앞뒤로 옮겨요', look: '브레이크를 끝까지 밟았을 때 무릎이 조금 굽어요' },
  { k: 'back', name: '등받이', say: '등받이를 세워요', look: '등을 붙인 채 운전대 위에 손목이 닿아요' },
  { k: 'head', name: '머리 받침', say: '머리 받침을 올려요', look: '목이 아니라 머리 뒤 가운데에 와요' },
  { k: 'wheel', name: '운전대', say: '운전대 높이를 맞춰요', look: '계기판이 가려지지 않아요' },
  { k: 'mirror', name: '거울', say: '거울 세 개를 맞춰요', look: '고개를 안 움직여도 뒤 창과 양옆 길이 보여요' },
  { k: 'belt', name: '안전띠', say: '안전띠를 직접 매요', look: '꼬이지 않고 골반과 어깨를 지나요' },
  { k: 'brake', name: '강사 브레이크', say: '강사 쪽 브레이크를 밟아 봐요', look: '단단히 밟히고 차가 안 움직여요' },
];

/** 하나씩 맞춘다. 강사는 말로 알려 주고, 끝에 자기 쪽 브레이크를 밟아 본다. */
export function CabinSetup({ thumb = false, parts = CABIN, car = '3호차' }: P & { parts?: CabinPart[]; car?: string } = {}) {
  const at = (k: CabinPart['k']) => parts.findIndex((p) => p.k === k), end = parts.length;
  const { v, go, demo, title } = useDesk(() => ({ i: 0, step: 'fit' as 'fit' | 'short' | 'bad', again: false }), (s) => (({ short: { step: 'short' }, mirror: { i: at('mirror') }, again: { i: at('mirror'), again: true }, belt: { i: at('belt') }, brake: { i: at('brake') }, bad: { i: at('brake'), step: 'bad' }, done: { i: end } }) as Record<string, object>)[s] ?? {});
  const p = parts[v.i], done = v.i >= end;
  const say = done ? `${end}곳을 다 맞췄어요` : v.step === 'short' ? '발이 안 닿으면 떠나지 않아요' : v.step === 'bad' ? '이 차는 떠나지 않아요' : p.say;
  const sub = done ? '떠나기 전에 강사가 언제 밟을지 말해 둬요' : v.step === 'short' ? '방석을 대거나 페달이 가까운 차로 바꿔요' : v.step === 'bad' ? '강사 브레이크가 고장이라고 적고 열쇠를 돌려줘요' : v.again ? `의자가 바뀌어 거울부터 다시 봐요. ${p.look}` : p.look;
  const on = (k: string) => (!done && p.k === k ? 'is-now' : '');
  return (
    <States demo={demo} thumb={thumb} more={{ short: '발이 안 닿음', mirror: '거울 차례', again: '의자를 또 옮김', belt: '안전띠 차례', brake: '강사 브레이크', bad: '브레이크가 물렁함', done: '다 맞춤' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={done ? car : `${car}, ${end}곳 가운데 ${v.i + 1}번째`} title={say} sub={sub} big={v.step === 'bad'} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요." />
        <svg className="gy-pic pr-pic dr-cabin" viewBox="0 0 420 220" role="img" aria-label={done ? '다 맞춘 운전석' : `운전석 옆모습, ${p.name}을 맞추는 차례`}>
          <path className="dr-body" d="M12 196V96L96 20H300L396 116V196" /><path className="dr-floor" d="M12 200H408" />
          <path className={`dr-part ${on('seat')}`} d="M112 142H226V168H112Z" /><path className={`dr-part ${on('back')}`} d="M112 138L88 62L112 56L138 138Z" /><rect className={`dr-part ${on('head')}`} x="78" y="28" width="34" height="24" rx="6" />
          <path className={`dr-line ${on('belt')}`} d="M96 60L190 140" /><path className={`dr-line ${on('wheel')}`} d="M262 84L286 136M274 110L316 124" />
          <path className={`dr-line ${on('mirror')}`} d="M262 34H292M277 22V34" /><path className={`dr-line ${on('mirror')}`} d="M322 76L340 94" />
          <path className="dr-line is-thin" d="M330 150L352 186" /><path className={`dr-line ${on('brake')}`} d="M300 156L318 190M288 192H322" />
        </svg>
        <ol className="dr-parts" aria-label="맞출 곳">{parts.map((x, i) => <li key={x.k} aria-current={i === v.i ? 'step' : undefined} data-done={i < v.i ? '' : undefined}>{x.name}</li>)}</ol>
        {!thumb && !done && v.step === 'fit' && (p.k === 'brake' ? <><Btn main onClick={() => go({ i: v.i + 1 })}>단단히 밟혀요</Btn><Btn onClick={() => go({ step: 'bad' })}>물렁하거나 안 밟혀요</Btn></> : <Btn main onClick={() => go({ i: v.i + 1, again: false })}>맞췄어요</Btn>)}
        {!thumb && !done && v.step === 'fit' && p.k === 'seat' && <Btn onClick={() => go({ step: 'short' })}>발이 안 닿아요</Btn>}
        {!thumb && v.step === 'fit' && v.i > at('mirror') && <Btn onClick={() => go({ i: at('mirror'), again: true })}>의자를 또 옮겼어요</Btn>}
        {!done && v.step === 'fit' && p.k !== 'brake' && <Line icon="info">강사는 말로 알려 줘요. 손을 뻗어 대신 맞추지 않아요.</Line>}
        {!thumb && v.step === 'short' && <><Btn main onClick={() => go({ step: 'fit' })}>방석을 댔어요. 다시 맞추기</Btn><Btn onClick={() => go({ step: 'fit', i: 0 })}>다른 차로 바꿨어요</Btn></>}
        {!thumb && v.step === 'bad' && <Btn main onClick={() => go({ step: 'fit', i: 0 })}>다른 차로 바꿨어요. 처음부터</Btn>}
        {!thumb && done && <Btn onClick={() => go({ i: 0, again: false })}>운전할 사람이 바뀌었어요</Btn>}
        <Hush thumb={thumb}>{v.step === 'bad' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 교육 시간 채우기 ── */

export type DriveSubject = { name: string; need: number; got: number };
const SUBJECTS: DriveSubject[] = [{ name: '학과', need: 3, got: 3 }, { name: '장내', need: 4, got: 2 }, { name: '도로', need: 6, got: 0 }];

/** 과목마다 한 칸이 한 시간이다. 앞 단계를 마쳐야 다음 단계를 예약한다. */
export function DriveHours({ thumb = false, who = '김하늘', subjects = SUBJECTS, sim = 1, today = 0, dayMax = 4, days = 41 }: P & { who?: string; subjects?: DriveSubject[]; /** 세지 않는 모의 운전 시간 */ sim?: number; today?: number; /** 하루에 받을 수 있는 시간 */ dayMax?: number; /** 마칠 날까지 */ days?: number } = {}) {
  const full = subjects.map((x) => ({ ...x, got: x.need }));
  const { v, go, demo, title } = useDesk(() => ({ list: subjects, today, days, n: 1, booked: 0, missed: false }), (s) => (({ empty: { list: subjects.map((x) => ({ ...x, got: 0 })) }, road: { list: full.map((x, i) => (i === 2 ? { ...x, got: 1 } : x)), days: 20 }, day: { today: dayMax }, near: { days: 3, list: full.map((x, i) => (i === 2 ? { ...x, got: 1 } : x)) }, missed: { missed: true }, done: { list: full } }) as Record<string, object>)[s] ?? {});
  const cur = v.list.find((x) => x.got < x.need), i = cur ? v.list.indexOf(cur) : -1, left = v.list.reduce((a, x) => a + x.need - x.got, 0);
  const can = cur ? Math.max(0, Math.min(cur.need - cur.got, dayMax - v.today)) : 0, n = Math.min(v.n, can), per = Math.ceil(left / Math.max(1, v.days));
  const kind = !cur ? 'done' : v.booked ? 'booked' : can === 0 ? 'day' : v.days <= 7 ? 'near' : 'run';
  const say = { done: '정한 시간을 다 받았어요', booked: `${cur?.name} ${v.booked}시간을 예약했어요`, day: '오늘은 더 못 받아요', near: `마칠 날까지 ${v.days}일이에요`, run: `${cur?.name} ${cur ? cur.need - cur.got : 0}시간이 남았어요` }[kind];
  const sub = { done: '시간을 채운 것이에요. 더 연습하고 싶으면 말해 줘요', booked: '받은 다음에 칸을 채워요', day: `하루에 ${dayMax}시간까지예요. 내일부터 예약해요`, near: `하루에 ${per}시간씩 받으면 마칠 수 있어요`, run: v.missed ? '늦거나 못 온 시간은 채우지 않았어요' : `모두 ${left}시간이 남았어요. 마칠 날까지 ${v.days}일이에요` }[kind];
  return (
    <States demo={demo} thumb={thumb} more={{ empty: '처음', road: '도로 차례', day: '오늘 다 받음', near: '마칠 날이 가까움', missed: '못 온 시간', done: '다 받음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${who} 님`} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 시간이에요. 예약은 이어진 다음에 해요." />
        <ul className="dr-hours">{v.list.map((x, k) => { const lock = i >= 0 && k > i; return <li key={x.name} data-lock={lock ? '' : undefined}><b>{x.name}</b><span className="dr-cells" role="img" aria-label={`${x.need}시간 가운데 ${x.got}시간 받음${x === cur && v.booked ? `, ${v.booked}시간 예약` : ''}`}>{Array.from({ length: x.need }, (_, c) => <i key={c} data-k={c < x.got ? 'got' : x === cur && c < x.got + v.booked ? 'book' : undefined} />)}</span><em>{`${x.got}/${x.need}`}</em>{lock && <small>{`${v.list[k - 1].name}부터 마쳐요`}</small>}</li>; })}{sim > 0 && <li data-sim=""><b>모의</b><span className="dr-cells" role="img" aria-label={`모의 운전 ${sim}시간`}>{Array.from({ length: sim }, (_, c) => <i key={c} data-k="sim" />)}</span><em>{`${sim}`}</em><small>정한 시간에 세지 않아요</small></li>}</ul>
        {!thumb && (kind === 'run' || kind === 'near') && <><Count name={`${cur?.name} 예약할 시간`} n={n} min={1} max={can} unit="시간" thumb={thumb} onSet={(x) => go({ n: x }, false)} /><Btn main off={demo.is('offline')} onClick={() => go({ booked: n })}>{`${cur?.name} ${n}시간 예약`}</Btn></>}
        {!thumb && kind === 'booked' && <><Btn main onClick={() => go({ list: v.list.map((x) => (x === cur ? { ...x, got: x.got + v.booked } : x)), today: v.today + v.booked, booked: 0, n: 1, missed: false })}>받았어요. 칸 채우기</Btn><Btn onClick={() => go({ booked: 0, missed: true })}>못 왔어요</Btn></>}
        {!thumb && kind === 'day' && <Btn onClick={() => go({ today: 0, days: v.days - 1 })}>다음 날 보기</Btn>}
        {!thumb && kind === 'done' && <Btn onClick={() => go({ list: subjects, today, days, booked: 0, n: 1 })}>처음으로</Btn>}
      </div>
    </States>
  );
}

/* ── 장내 차 보기 ── */

export type YardCar = { no: number; /** 있는 구간 */ at: number; /** 이어짐이 끊김 */ lost?: boolean; /** 멈춰 있음 */ held?: boolean };
const YARD = ['출발', '경사로', '신호', '주차', '가속', '도착'];
const YCARS: YardCar[] = [{ no: 7, at: 3 }, { no: 5, at: 2 }, { no: 3, at: 0 }];

/** 한 구간에 한 대만 둔다. 모두 세우면 구간마다 눈으로 보고 한 대씩 움직인다. */
export function YardCars({ thumb = false, sections = YARD, cars = YCARS, max = 4 }: P & { sections?: string[]; cars?: YardCar[]; /** 강사 한 사람이 볼 수 있는 차 */ max?: number } = {}) {
  const hold = cars.map((c) => ({ ...c, held: true }));
  const { v, go, demo, title } = useDesk(() => ({ cars, seen: -1, spot: 0, told: '' }), (s) => (({ wait: { cars: [{ no: 7, at: 3 }, { no: 5, at: 2 }, { no: 3, at: 1 }] }, lost: { cars: cars.map((c, i) => (i ? c : { ...c, lost: true })) }, stop: { cars: hold, seen: 0 }, person: { cars: hold, seen: 3, spot: 1 }, again: { cars: hold }, full: { cars: [...cars, { no: 9, at: 5 }] }, empty: { cars: [] } }) as Record<string, object>)[s] ?? {});
  const N = sections.length, stop = v.seen >= 0, held = v.cars.filter((c) => c.held), next = (c: YardCar) => (c.at + 1) % N, free = (at: number) => !v.cars.some((c) => c.at === at), last = (c: YardCar) => c.at === N - 1;
  const lost = v.cars.filter((c) => c.lost), full = v.cars.length >= max;
  const say = stop ? (v.spot ? '사람이 나갈 때까지 그대로 둬요' : `${sections[v.seen]} 구간을 봐요`) : held.length ? '한 대씩 다시 움직여요' : lost.length ? `${lost[0].no}번 차가 안 보여요` : v.cars.length ? `차 ${v.cars.length}대가 있어요` : '코스가 비었어요';
  const sub = stop ? (v.spot ? `${sections[v.seen]} 구간에 사람이 있어요` : `모두 세웠어요. 사람이 없나 눈으로 봐요. ${N - v.seen}곳 남았어요`) : held.length ? `${held.length}대가 서 있어요. 앞 구간이 빈 차부터예요` : lost.length ? `${sections[lost[0].at]} 구간을 비었다고 보지 않아요. 눈으로 찾아요` : v.told || (v.cars.length ? '앞 구간이 비어야 가라고 말해요' : '교육생이 타면 차를 들여요');
  const move = (c: YardCar) => go({ cars: v.cars.flatMap((x) => (x !== c ? [x] : last(c) && !c.held ? [] : [{ ...x, at: c.held && last(c) ? c.at : next(c), held: false }])), told: last(c) && !c.held ? `${c.no}번 차가 나갔어요` : `${c.no}번 차에 가라고 말했어요` }, false);
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '줄지어 기다림', lost: '이어짐이 끊긴 차', stop: '모두 세움', person: '사람이 들어감', again: '다시 움직임', full: '볼 수 있는 만큼 참', empty: '비었음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`장내 코스, 강사 한 사람이 ${max}대까지`} title={say} sub={sub} big={stop} />
        <Off demo={demo} text="차 자리가 바뀌지 않아요. 눈으로 보고 방송으로 말해요." />
        <ol className="dr-yard" aria-label="구간">{sections.map((x, i) => { const c = v.cars.find((y) => y.at === i); return <li key={x} data-k={stop && v.seen === i ? 'now' : c?.lost ? 'lost' : c?.held ? 'held' : c ? 'car' : stop && i < v.seen ? 'ok' : undefined}><small>{x}</small><b>{c ? `${c.no}번` : ''}</b><em>{stop && v.seen === i && v.spot ? '사람' : c?.lost ? '모름' : c?.held ? '섬' : stop && i < v.seen ? '봄' : c ? '' : '빔'}</em></li>; })}</ol>
        {!thumb && !stop && v.cars.length > 0 && <button className="wc-btn is-danger tw-start dr-halt" onClick={() => go({ cars: v.cars.map((c) => ({ ...c, held: true })), seen: 0, spot: 0, told: '' })}>모두 세우기</button>}
        {stop && <p className="bh-now">방송으로 말해요. “모두 브레이크를 밟고 기다려요.”</p>}
        {!thumb && stop && <div className="gy-two"><Btn main onClick={() => go(v.seen + 1 < N ? { seen: v.seen + 1, spot: 0 } : { seen: -1, spot: 0 })}>{v.spot ? '나갔어요' : '사람이 없어요'}</Btn>{v.spot ? null : <Btn onClick={() => go({ spot: 1 })}>사람이 있어요</Btn>}</div>}
        {!thumb && !stop && <ul className="dr-cars">{v.cars.map((c) => { const ok = !c.lost && (last(c) || free(next(c))); return <li key={c.no}><b>{`${c.no}번`}</b><span>{c.lost ? '자리를 몰라요' : ok ? (last(c) ? '나갈 수 있어요' : `${sections[next(c)]} 구간이 비었어요`) : `${sections[next(c)]} 구간을 기다려요`}</span>{c.lost ? <button onClick={() => go({ cars: v.cars.map((x) => (x === c ? { ...x, lost: false, held: false } : x)), told: '' }, false)}>찾았어요</button> : ok ? <button onClick={() => move(c)} aria-label={`${c.no}번 차 ${last(c) && !c.held ? '내보내기' : '가라고 말하기'}`}>{last(c) && !c.held ? '내보내기' : '가요'}</button> : null}</li>; })}</ul>}
        {!thumb && !stop && !held.length && (full ? <Line icon="info">{`볼 수 있는 ${max}대가 다 찼어요. 한 대가 나가면 들여요.`}</Line> : <Btn off={!free(0)} onClick={() => go({ cars: [...v.cars, { no: [9, 3, 5, 7, 11, 13].find((x) => !v.cars.some((c) => c.no === x)) ?? 15, at: 0 }], told: '' }, false)}>{free(0) ? '새 차 들이기' : `${sections[0]} 구간이 비면 새 차를 들여요`}</Btn>)}
        <Hush thumb={thumb}>{stop ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 앞길 미리 말하기 ── */

export type RoadTurn = { /** 방향을 처음에 쓴다 */ say: string; what: string; where: string; k: 'right' | 'left' | 'zone' | 'ahead' };
const TURNS: RoadTurn[] = [
  { say: '오른쪽이에요. 앞 사거리에서 돌아요', what: '오른쪽으로 돌기', where: '푸른 사거리', k: 'right' },
  { say: '천천히 가요. 곧 어린이 보호구역이에요', what: '시속 30 아래로', where: '하늘초등학교 앞', k: 'zone' },
  { say: '왼쪽이에요. 다음 신호에서 돌아요', what: '왼쪽으로 돌기', where: '강변 삼거리', k: 'left' },
];
type RoadStep = 'park' | 'run' | 'late' | 'missed' | 'work' | 'rain' | 'off' | 'rest' | 'end';

/** 다음에 할 일 하나를 앞서 말한다. 움직이는 동안에는 누를 것이 없다. */
export function RoadAhead({ thumb = false, course = '가 코스', turns = TURNS, talk = 200, late = 60 }: P & { course?: string; turns?: RoadTurn[]; /** 말하는 거리(m) */ talk?: number; /** 이보다 가까우면 말하지 않는다 */ late?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ step: 'park' as RoadStep, i: 0, m: 400 }), (s) => (({ run: { step: 'run', m: 320 }, say: { step: 'run', m: 180 }, late: { step: 'late', m: 40 }, missed: { step: 'missed', m: 0 }, zone: { step: 'run', i: 1, m: 160 }, work: { step: 'work' }, rain: { step: 'rain' }, off: { step: 'off' }, rest: { step: 'rest', i: 2 }, end: { step: 'end', i: turns.length - 1 } }) as Record<string, object>)[s] ?? {});
  const t = turns[v.i], near = v.step === 'run' && v.m <= talk, moving = ['run', 'late', 'missed', 'off'].includes(v.step);
  const say = { park: '차를 세웠어요', run: near ? t.say : `다음은 ${t.what}`, late: '곧장 가요', missed: '곧장 가다가 돌아와요', work: '앞길에 공사가 있어요', rain: '비가 많이 와요', off: '정한 길로 돌아가요', rest: '쉬는 자리예요', end: '코스를 다 돌았어요' }[v.step];
  const sub = { park: `${course}. 다음은 ${t.where}에서 ${t.what}`, run: near ? `${t.where}까지 ${v.m}m` : `${t.where}까지 ${v.m}m. ${talk}m 앞에서 말해요`, late: `말하기에 늦었어요. ${t.what}는 다음에 해요`, missed: '놓친 것은 잘못으로 세지 않아요', work: '공사가 없는 나 코스로 바꾸거나 오늘은 멈춰요', rain: '앞이 안 보이면 세우고 기다려요', off: '새 길을 알리지 않아요. 다음 사거리에서 곧장 가요', rest: '차를 세우고 물을 마셔요', end: '밟은 자리를 함께 봐요' }[v.step];
  const x = 380 - Math.min(400, v.m) * 0.8, sx = 380 - talk * 0.8;
  const drive = (m: number) => go(m > 0 ? { step: 'run', m } : v.i + 1 < turns.length ? { step: 'run', i: v.i + 1, m: 400 } : { step: 'end', m: 0 }, false);
  return (
    <States demo={demo} thumb={thumb} more={{ run: '가는 중', say: '말할 때', late: '말하기 늦음', missed: '길을 놓침', zone: '어린이 보호구역', work: '공사', rain: '큰비', off: '길을 벗어남', rest: '쉬는 자리', end: '다 돎' }} show={{ offline: null }}>
      <div className={`wc ai ${moving ? 'dr-moving' : ''}`}>
        <Head at={title} over={`${course} ${turns.length}곳 가운데 ${v.i + 1}번째`} title={say} sub={sub} big={near || moving} />
        <Off demo={demo} text="받아 둔 코스로 그대로 말해요." />
        <svg className="gy-pic pr-pic dr-road" viewBox="0 0 420 130" role="img" aria-label={moving ? `${t.where}까지 ${v.m}m` : `${course}, 다음은 ${t.where}`}>
          <path className="dr-tar" d="M0 78H420" /><path className="dr-dash" d="M0 78H420" />
          {t.k === 'zone' ? <path className="dr-zone" d="M352 54H420V102H352Z" /> : <path className="dr-tar" d={t.k === 'left' ? 'M380 78V0' : t.k === 'right' ? 'M380 78V130' : 'M380 78H420'} />}
          <path className="dr-say" d={`M${sx} 38V112`} /><text className="dr-word" x={sx} y="28" textAnchor="middle">{`${talk}m`}</text>
          {t.k !== 'zone' && !['late', 'missed'].includes(v.step) && <path className="dr-arrow" d={t.k === 'left' ? 'M346 88H380V22M366 38L380 20L394 38' : 'M346 68H380V118M366 104L380 122L394 104'} />}
          {['late', 'missed'].includes(v.step) && <path className="dr-arrow" d="M336 78H410M396 64L412 78L396 92" />}
          {v.step === 'work' && <path className="dr-block" d="M300 56L340 100M340 56L300 100" />}
          <g transform={`translate(${v.step === 'missed' ? 340 : x} 78)`}><rect className="dr-car" x="-24" y="-13" width="48" height="26" rx="7" /></g>
        </svg>
        {moving && <Line icon="info">움직이는 동안에는 소리로만 말해요.</Line>}
        {!thumb && ['run', 'late'].includes(v.step) && <label className="dr-try"><span>견본: 남은 거리</span><input type="range" min={0} max={400} step={20} value={v.m} onChange={(e) => { const m = Number(e.target.value); if (v.step === 'late') go(m <= 0 ? { step: 'missed', m: 0 } : { m }, false); else drive(m); }} aria-valuetext={`${v.m}m`} /></label>}
        {!thumb && v.step === 'park' && <><Btn main onClick={() => go({ step: 'run', m: 400 })}>떠나기</Btn><Chips legend="앞길에 있는 것" all={['공사', '큰비']} on={[]} onPick={(k) => go({ step: k === '공사' ? 'work' : 'rain' })} /></>}
        {!thumb && (v.step === 'work' || v.step === 'rain') && <><Btn main onClick={() => go({ step: 'park' })}>{v.step === 'work' ? '나 코스로 바꾸기' : '그쳤어요'}</Btn><Btn onClick={() => go({ step: 'rest' })}>오늘은 여기서 멈추기</Btn></>}
        {!thumb && v.step === 'rest' && <Btn main onClick={() => go({ step: 'park' })}>쉬었어요</Btn>}
        {!thumb && v.step === 'end' && <Btn onClick={() => go({ step: 'park', i: 0, m: 400 })}>처음으로</Btn>}
        <Hush thumb={thumb}>{near ? t.say : ['late', 'missed', 'off'].includes(v.step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 시동 꺼졌을 때 ── */

type StallDo = { k: 'brake' | 'light' | 'hand' | 'clutch' | 'gear' | 'key' | 'look' | 'go'; say: string; sub: string };
const stallDos = (manual: boolean, hill: boolean): StallDo[] => [
  { k: 'brake', say: '브레이크를 밟아요', sub: '강사도 자기 쪽을 함께 밟아요' },
  { k: 'light', say: '비상등을 켜요', sub: '뒤차는 기다려 줘요' },
  ...(hill ? [{ k: 'hand', say: '손 브레이크를 당겨요', sub: '언덕이라 차가 밀릴 수 있어요' } as StallDo] : []),
  ...(manual ? [{ k: 'clutch', say: '클러치를 끝까지 밟아요', sub: '왼발이에요' } as StallDo, { k: 'gear', say: '기어를 가운데 둬요', sub: '좌우로 흔들리면 가운데예요' } as StallDo] : [{ k: 'gear', say: '기어를 P에 둬요', sub: '브레이크는 그대로 밟아요' } as StallDo]),
  { k: 'key', say: '시동을 켜요', sub: '한 번에 길게 돌리지 않아요' },
  { k: 'look', say: '앞, 뒤, 옆을 봐요', sub: '거울 다음에 어깨 너머예요' },
  { k: 'go', say: '천천히 떠나요', sub: '비상등을 끄고 떠나요' },
];

/** 한 번에 하나씩 짧게 말한다. 거듭 꺼지면 길가에 세우고 강사가 몬다. */
export function StallCalm({ thumb = false, manual = true, hill = false, limit = 2, help = '학원 사무실', number = '000-0000' }: P & { manual?: boolean; hill?: boolean; /** 이만큼 거듭 꺼지면 세운다 */ limit?: number; help?: string; number?: string } = {}) {
  const base = stallDos(manual, hill).length;
  const { v, go, demo, title } = useDesk(() => ({ i: 0, n: 1, step: 'do' as 'do' | 'pull' | 'swap' | 'dead' | 'out' | 'moved', manual, hill }), (s) => (({ hill: { hill: true, i: 2 }, auto: { manual: false, i: 2 }, clutch: { i: 2 }, look: { i: base - 2 }, again: { n: 2 }, pull: { step: 'pull', n: limit + 1 }, swap: { step: 'swap' }, dead: { step: 'dead' }, out: { step: 'out' }, moved: { step: 'moved' } }) as Record<string, object>)[s] ?? {});
  const dos = stallDos(v.manual, v.hill), d = dos[Math.min(v.i, dos.length - 1)];
  const say = { do: d.say, pull: '길가에 세우고 쉬어요', swap: '이제 강사가 몰아요', dead: '사람부터 길 밖으로 나와요', out: '차에서 떨어져 기다려요', moved: '다시 떠났어요' }[v.step];
  const sub = { do: d.sub, pull: '강사가 도와 옮겨요. 자리는 차가 선 다음에 바꿔요', swap: '왜 꺼졌는지는 쉬면서 말해요', dead: '비상등은 켜 두고 차가 오는 쪽을 보며 나와요', out: '차 뒤에 서 있지 않아요', moved: '왜 꺼졌는지는 다음에 세웠을 때 말해요' }[v.step];
  const on = (...k: string[]) => (v.step === 'do' && k.includes(d.k) ? 'is-now' : '');
  return (
    <States demo={demo} thumb={thumb} more={{ hill: '언덕', auto: '클러치 없는 차', clutch: '클러치 차례', look: '둘러볼 차례', again: '또 꺼짐', pull: '거듭 꺼짐', swap: '강사가 몲', dead: '안 켜짐', out: '길 밖으로 나옴', moved: '떠남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="시동이 꺼졌어요" title={say} sub={sub} big={['do', 'pull', 'dead'].includes(v.step)} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요." />
        {v.step === 'do' && <svg className="gy-pic pr-pic dr-pedals" viewBox="0 0 420 150" role="img" aria-label={`${v.manual ? '클러치, ' : ''}브레이크, 액셀과 손 브레이크, 기어, 열쇠. 지금은 ${d.say}`}>
          {v.manual && <><path className="dr-stem" d="M52 8V54" /><rect className={`dr-part ${on('clutch')}`} x="22" y="54" width="60" height="50" rx="6" /><text className="dr-word" x="52" y="134" textAnchor="middle">클러치</text></>}
          <path className="dr-stem" d="M136 8V54" /><rect className={`dr-part ${on('brake')}`} x="96" y="54" width="80" height="50" rx="6" data-press={v.i > 0 && d.k !== 'go' ? '' : undefined} /><text className="dr-word" x="136" y="134" textAnchor="middle">브레이크</text>
          <path className="dr-stem" d="M212 8V44" /><rect className={`dr-part ${on('go')}`} x="194" y="44" width="36" height="64" rx="6" /><text className="dr-word" x="212" y="134" textAnchor="middle">액셀</text>
          <path className="dr-stem" d="M284 104V46" /><circle className={`dr-part ${on('gear')}`} cx="284" cy="40" r="18" /><text className="dr-word" x="284" y="134" textAnchor="middle">기어</text>
          {d.k === 'light' ? <path className="dr-line is-now" d="M362 34L398 98H326Z" /> : d.k === 'look' ? <path className="dr-line is-now" d="M314 70Q362 20 410 70Q362 120 314 70M362 56V84" /> : d.k === 'hand' ? <path className="dr-line is-now" d="M322 100L396 46" /> : <><circle className={`dr-line ${on('key')}`} cx="342" cy="70" r="18" /><path className={`dr-line ${on('key')}`} d="M360 70H404V86" /></>}
          <text className="dr-word" x="362" y="134" textAnchor="middle">{{ light: '비상등', look: '둘러보기', hand: '손 브레이크' }[d.k as string] ?? '시동'}</text>
        </svg>}
        {!thumb && v.step === 'do' && <Btn main onClick={() => go(v.i + 1 < dos.length ? { i: v.i + 1 } : { step: 'moved' })}>{d.k === 'go' ? '떠났어요' : d.k === 'key' ? '켜졌어요' : '했어요'}</Btn>}
        {!thumb && v.step === 'do' && d.k === 'key' && <Btn onClick={() => go({ step: 'dead' })}>안 켜져요</Btn>}
        {!thumb && v.step === 'do' && d.k === 'go' && <Btn onClick={() => go(v.n >= limit ? { step: 'pull', n: v.n + 1 } : { i: 0, n: v.n + 1 })}>또 꺼졌어요</Btn>}
        {!thumb && v.step === 'do' && v.i === 0 && <Chips legend="지금 있는 곳과 차" all={['언덕이에요', '클러치가 없어요']} on={[...(v.hill ? ['언덕이에요'] : []), ...(v.manual ? [] : ['클러치가 없어요'])]} onPick={(x) => go(x === '언덕이에요' ? { hill: !v.hill } : { manual: !v.manual }, false)} />}
        {!thumb && v.step === 'pull' && <><Btn main onClick={() => go({ step: 'swap' })}>세우고 자리를 바꿨어요</Btn><Btn onClick={() => go({ step: 'dead' })}>옮길 수도 없어요</Btn></>}
        {!thumb && v.step === 'dead' && <Btn main onClick={() => go({ step: 'out' })}>모두 나왔어요</Btn>}
        {v.step === 'out' && <><Call no={number} name={help} thumb={thumb} /><Call no="112" thumb={thumb} calm /></>}
        {!thumb && ['swap', 'out', 'moved'].includes(v.step) && <Btn onClick={() => go({ step: 'do', i: 0, n: 1 })}>처음으로</Btn>}
        <Hush thumb={thumb}>{['do', 'pull', 'dead'].includes(v.step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 강사가 밟은 때 적기 ── */

export type BrakeMark = { where: string; time: string; kind: '밟음' | '잡음' | '말함'; /** 길 위의 자리(%) */ at: number };
type BrakeSaid = { saw?: '봤어요' | '못 봤어요'; why?: string; next?: string };
const BRAKES: BrakeMark[] = [{ where: '하늘초등학교 앞', time: '14:12', kind: '밟음', at: 22 }, { where: '푸른 사거리', time: '14:20', kind: '잡음', at: 55 }, { where: '강변 삼거리', time: '14:31', kind: '밟음', at: 82 }];
const WHYS = ['건너는 사람', '신호', '옆 차', '앞차와 거리', '강사가 일찍 밟음'];
const NEXTS = ['건널목 앞에서 양쪽 보기', '신호 먼저 찾기', '거울 다음 어깨 너머 보기', '두 칸 더 떨어지기'];

/** 움직이는 동안에는 자리만 남긴다. 세운 다음 교육생이 본 것부터 듣는다. */
export function BrakeNote({ thumb = false, who = '김하늘', marks = BRAKES, whys = WHYS, nexts = NEXTS }: P & { who?: string; marks?: BrakeMark[]; whys?: string[]; nexts?: string[] } = {}) {
  const all: BrakeSaid[] = marks.map((_, i) => ({ saw: i ? '봤어요' : '못 봤어요', why: whys[i], next: nexts[i] }));
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'talk' as 'move' | 'talk' | 'list' | 'saved' | 'none', i: 0, said: marks.map(() => ({})) as BrakeSaid[], close: false }), (s) => (({ move: { step: 'move' }, why: { said: marks.map((_, i) => (i ? {} : { saw: '못 봤어요' })) }, list: { step: 'list', said: all }, close: { step: 'list', said: all, close: true }, failed: { step: 'list', said: all }, saved: { step: 'saved', said: all }, none: { step: 'none' } }) as Record<string, object>)[s] ?? {});
  const m = marks[v.i], a = v.said[v.i] ?? {}, put = (p: BrakeSaid) => go({ said: v.said.map((x, i) => (i === v.i ? { ...x, ...p } : x)) }, false);
  const say = { move: '자리만 남기고 있어요', talk: a.saw ? '그때 무엇이 있었나요?' : '그때 무엇을 봤나요?', list: `${marks.length}곳을 함께 봤어요`, saved: '적었어요', none: '오늘은 밟은 곳이 없었어요' }[v.step];
  const sub = { move: '차를 세우면 하나씩 봐요', talk: a.saw ? '사람을 탓하는 말 대신 길에 있던 것을 골라요' : `${who} 님이 먼저 말해요`, list: '교육생도 똑같이 볼 수 있어요', saved: `${who} 님의 기록에 같은 글이 보여요`, none: '없었다는 것만 적어요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ move: '차가 움직임', why: '교육생이 말한 뒤', list: '다 봄', close: '부딪칠 뻔함', none: '밟은 곳 없음', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'talk' ? `${m.where} ${m.time}, ${m.kind === '밟음' ? '브레이크를 밟음' : m.kind === '잡음' ? '운전대를 잡음' : '말로 알림'}` : `${who} 님의 도로 교육`} title={say} sub={sub} />
        <Off demo={demo} text="적은 것은 이 기기에 남겨요. 이어지면 보내요." />
        <div className="dr-strip" role="img" aria-label={v.step === 'none' ? '밟은 자리 없음' : marks.map((x, i) => `${i + 1}. ${x.where} ${x.kind}`).join(', ')}>{v.step !== 'none' && marks.map((x, i) => <i key={x.time} style={{ left: `${x.at}%` }} data-k={v.step === 'talk' && i === v.i ? 'now' : v.said[i]?.next ? 'ok' : undefined}>{i + 1}</i>)}</div>
        {!thumb && v.step === 'talk' && !a.saw && <div className="gy-two"><Btn onClick={() => put({ saw: '봤어요' })}>봤어요</Btn><Btn onClick={() => put({ saw: '못 봤어요' })}>못 봤어요</Btn></div>}
        {!thumb && v.step === 'talk' && a.saw && <><Chips legend="그때 있던 것" all={whys} on={[a.why ?? '']} onPick={(why) => put({ why })} />{a.why && <Chips legend="다음에 볼 것 하나" all={nexts} on={[a.next ?? '']} onPick={(next) => put({ next })} />}<Btn main off={!a.why || !a.next} onClick={() => go(v.i + 1 < marks.length ? { i: v.i + 1 } : { step: 'list' })}>{v.i + 1 < marks.length ? '다음 자리' : '다 봤어요'}</Btn></>}
        {(v.step === 'list' || v.step === 'saved') && <ol className="dr-notes">{marks.map((x, i) => <li key={x.time}><b>{x.where}</b><span>{`${v.said[i].saw === '봤어요' ? '교육생도 봄' : '교육생은 못 봄'}, ${v.said[i].why}`}</span><em>{v.said[i].next}</em></li>)}</ol>}
        {!thumb && v.step === 'list' && <><Check on={v.close} onFlip={() => go({ close: !v.close }, false)} title="부딪칠 뻔한 일이 있었어요" note="책임자에게도 알려요" /><Fail on={send.failed}>보내지 못했어요. 적은 것은 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label={v.close ? '적고 책임자에게 알리기' : '함께 적기'} busy="적는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'saved' }))} /></>}
        {!thumb && v.step === 'move' && <Line icon="info">움직이는 동안에는 누를 것이 없어요.</Line>}
        {!thumb && ['saved', 'none'].includes(v.step) && <Btn onClick={() => go({ step: 'talk', i: 0, said: marks.map(() => ({})), close: false })}>처음으로</Btn>}
      </div>
    </States>
  );
}

/* ── 연습 채점 보기 ── */

export type MarkRule = { name: string; cut: number };
export type MarkRow = MarkRule & { times: number };
const RULES: MarkRule[] = [{ name: '주차 브레이크를 안 풂', cut: 10 }, { name: '방향 지시등을 안 켬', cut: 7 }, { name: '차로를 못 지킴', cut: 7 }, { name: '급하게 멈춤', cut: 7 }, { name: '늦게 떠남', cut: 5 }];
const ROWS: MarkRow[] = [{ ...RULES[1], times: 1 }, { ...RULES[4], times: 2 }];
const STOPS = ['신호를 안 지킴', '안전띠를 안 맴', '보호구역에서 빠름'];

/** 깎인 것을 하나씩 나눠 보인다. 바로 멈출 일은 점수보다 먼저 쓴다. */
export function PracticeMarks({ thumb = false, who = '김하늘', rows = ROWS, rules = RULES, stops = STOPS, line = 70, before = 64, basis = '2026-02-24' }: P & { who?: string; rows?: MarkRow[]; rules?: MarkRule[]; stops?: string[]; /** 넘어야 할 점수 */ line?: number; /** 그 사람의 지난번 점수 */ before?: number; /** 기준을 고친 날 */ basis?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ rows, stops: [] as string[], gone: [] as string[], next: '', saved: false }), (s) => (({ none: { rows: [] }, low: { rows: [...rows, { ...RULES[0], times: 1 }, { ...RULES[2], times: 1 }] }, stop: { stops: [stops[1]] }, gone: { rows: rows.slice(1), gone: [rows[0].name] }, next: { next: rows[1].name }, failed: { next: rows[1].name }, saved: { next: rows[1].name, saved: true } }) as Record<string, object>)[s] ?? {});
  const list = [...v.rows].sort((a, b) => b.cut * b.times - a.cut * a.times), score = Math.max(0, 100 - list.reduce((a, r) => a + r.cut * r.times, 0)), gap = line - score;
  const say = v.saved ? '연습 기록을 적었어요' : v.stops.length ? `바로 멈출 일이 있었어요` : `연습 점수 ${score}점`;
  const sub = v.saved ? `다음에는 ${v.next}부터 연습해요` : v.stops.length ? `${v.stops.join(', ')}. 점수가 ${score}점이어도 시험이면 멈춰요` : gap > 0 ? `${line}점에서 ${gap}점 모자라요. 연습이라 시험 결과와 달라요` : `${line}점 금을 넘었어요. 연습이라 시험 결과와 달라요`;
  const add = (name: string) => { const r = rules.find((x) => x.name === name)!, had = v.rows.find((x) => x.name === name); go({ rows: had ? v.rows.map((x) => (x === had ? { ...x, times: x.times + 1 } : x)) : [...v.rows, { ...r, times: 1 }], saved: false }, false); };
  const drop = (r: MarkRow) => go({ rows: r.times > 1 ? v.rows.map((x) => (x === r ? { ...x, times: x.times - 1 } : x)) : v.rows.filter((x) => x !== r), gone: [...v.gone, r.name], next: r.times === 1 && v.next === r.name ? '' : v.next }, false);
  return (
    <States demo={demo} thumb={thumb} more={{ none: '깎인 것 없음', low: '금보다 낮음', stop: '바로 멈출 일', gone: '하나 뺌', next: '연습할 것 고름', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${who} 님의 연습 채점`} title={say} sub={sub} big={!v.saved && v.stops.length > 0} />
        <Off demo={demo} text="적은 것은 이 기기에 남겨요. 이어지면 보내요." />
        <div className="dr-score" role="img" aria-label={`100점에서 ${100 - score}점 깎여 ${score}점, 넘어야 할 점수 ${line}점`}><span><i style={{ width: `${score}%` }}>{score}</i>{[...list].reverse().map((r) => <i key={r.name} data-cut="" style={{ width: `${r.cut * r.times}%` }}/>)}</span><em style={{ left: `${line}%` }}>{`${line}점`}</em></div>
        {!thumb && v.rows.length > 0 && !v.saved && <ul className="dr-marks">{list.map((r) => <li key={r.name}><b>{`−${r.cut * r.times}`}</b><span>{`${r.name}${r.times > 1 ? ` ${r.times}번` : ''}`}</span><button aria-label={`${r.name} 하나 빼기`} onClick={() => drop(r)}>빼기</button></li>)}</ul>}
        {v.gone.length > 0 && !v.saved && <Line icon="info">{`뺀 것도 남겨요: ${v.gone.join(', ')}`}</Line>}
        {!thumb && !v.saved && <><Chips legend="깎인 것 더하기" all={rules.map((r) => r.name)} on={v.rows.map((r) => r.name)} onPick={add} /><Chips legend="바로 멈출 일" all={stops} on={v.stops} onPick={(x) => go({ stops: flip(v.stops, x) }, false)} /></>}
        {!thumb && !v.saved && (v.rows.length > 0 || v.stops.length > 0) && <><Chips legend="다음에 연습할 것 하나" all={[...v.stops, ...list.map((r) => r.name)]} on={[v.next]} onPick={(next) => go({ next }, false)} /><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} off={!v.next} label="연습 기록 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ saved: true }))} /></>}
        <p className="dr-basis">{`지난번 ${before}점. ${basis}에 고친 기준으로 셌어요.`}</p>
        {!thumb && v.saved && <Btn onClick={() => go({ rows, stops: [], gone: [], next: '', saved: false })}>처음으로</Btn>}
        <Hush thumb={thumb}>{v.stops.length && !v.saved ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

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

/*
 * WSDS 1.58.0 스터디카페 8종.
 * 가게와 자리, 이용권은 지어낸 예시다. 구역의 규칙과 정한 시간, 환기의 선, 문을 여는 차례, 프린터의 여는 곳은 가게가 정하고 앱이 넘긴다.
 * 말한 사람을 알리지 않고 짐과 문서를 열어 보지 않는다. 화면은 119에 저절로 전화하지 않는다. 오늘은 2026년 12월 29일 화요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main, off }: { children: ReactNode; onClick: () => void; main?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ label }: { label: string }) => <a className="wc-btn is-danger tw-start" href="tel:119" onClick={(e) => e.preventDefault()}>{label}</a>;
const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`);
const Step = ({ label, n, unit, by = 1, min = 0, max = 99, onChange }: { label: string; n: number; unit: string; by?: number; min?: number; max?: number; onChange: (n: number) => void }) => <ul className="fm-count" aria-label={label}><li><b>{label}</b><button className="wc-btn is-outline" aria-label={`${label} 줄이기`} disabled={n <= min} onClick={() => onChange(Math.max(min, n - by))}>−</button><output aria-label={label}>{n}{unit}</output><button className="wc-btn is-outline" aria-label={`${label} 늘리기`} disabled={n >= max} onClick={() => onChange(Math.min(max, n + by))}>+</button></li></ul>;

/* ── 구역 안내 ── */

export type Zone = { name: string; /** 해도 되는 일 */ ok: string[]; free: number; /** 꽉 찼을 때 다음에 비는 때(분) */ next?: number; way: string; closed?: boolean };
const QUIET = '소리 안 나는 공부', TASKS = ['자판 치기', '작게 말하기', '통화', '먹기'];
const ZONES: Zone[] = [
  { name: '조용한 방', ok: [], free: 6, way: '안쪽 왼쪽 문' },
  { name: '자판 구역', ok: ['자판 치기'], free: 4, way: '가운데 창가' },
  { name: '이야기방', ok: ['자판 치기', '작게 말하기', '통화'], free: 2, next: 25, way: '들어와서 오른쪽 유리문' },
  { name: '쉬는 곳', ok: ['자판 치기', '작게 말하기', '먹기'], free: 3, way: '계산대 옆' },
  { name: '2층', ok: ['자판 치기'], free: 12, way: '계단 위', closed: true },
];
/** 고른 일이 모두 되는 열린 구역. 되는 일이 적은 곳부터 놓아 이야기방을 남겨 둔다. */
export const zonesFor = (tasks: string[], zones: Zone[]): Zone[] => zones.filter((z) => !z.closed && tasks.every((t) => t === QUIET || z.ok.includes(t))).sort((a, b) => a.ok.length - b.ok.length);

/** 할 일을 먼저 묻고 모두 되는 구역만 짚는다. 꽉 차도 안 되는 구역으로 보내지 않는다. */
export function ZoneGuide({ thumb = false, zones = ZONES, tasks = TASKS, elsewhere = '1층 로비에서는 모두 할 수 있어요' }: P & { zones?: Zone[]; tasks?: string[]; /** 맞는 구역이 없을 때 할 수 있는 곳 */ elsewhere?: string } = {}) {
  const [all, setAll] = useState(zones);
  const [on, setOn] = useState<string[]>([]);
  const [last, setLast] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setAll(s === 'full' ? zones.map((z) => (z.ok.includes('통화') ? { ...z, free: 0 } : z)) : zones); setOn(({ quiet: [QUIET], keys: [tasks[0]], many: [tasks[0], tasks[2]], full: [tasks[2]], none: [tasks[2], tasks[3]], failed: [tasks[0]] } as Record<string, string[]>)[s] ?? []); setLast(s === 'seated' ? zones[1].name : ''); send.reset(); });
  const send = useSend(demo, title);
  const fits = on.length ? zonesFor(on, all) : [], to = fits.find((z) => z.free > 0), soon = [...fits].sort((a, b) => (a.next ?? 999) - (b.next ?? 999))[0];
  const say = !on.length ? (last ? `${josa(last, '으로/로')} 안내했어요` : '무엇을 하러 왔나요?') : to ? to.name : soon ? `${josa(soon.name, '이/가')} 꽉 찼어요` : '모두 되는 구역이 없어요';
  const sub = !on.length ? (last ? '다음 손님이 할 일을 골라요' : '여러 개 골라도 돼요') : to ? `${to.way}. ${to.free}자리 비었어요` : soon ? `${soon.next ? `${soon.next}분쯤 뒤에 자리가 나요` : '언제 빌지 몰라요'}. 안 되는 구역으로 보내지 않아요` : elsewhere;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setAll(all); setOn(on); setLast(last); } f(); send.reset(); };
  const pick = (v: string) => go(() => { setLast(''); setOn(v === QUIET ? (on.includes(v) ? [] : [v]) : flip(on.filter((x) => x !== QUIET), v)); });
  return (
    <States demo={demo} thumb={thumb} more={{ quiet: '조용히', keys: '자판', many: '여러 일', full: '꽉 참', none: '맞는 곳 없음', seated: '안내함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={to ? '갈 구역' : '구역 안내'} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 빈자리예요. 가서 비었는지 봐요." />
        {!thumb && <Chips legend="할 일" all={[QUIET, ...tasks]} on={on} onPick={pick} />}
        {!thumb && to && <><Fail on={send.failed}>적지 못했어요. 손님은 먼저 앉아도 돼요</Fail><Go send={send} demo={keep(demo)} label={`${josa(to.name, '으로/로')} 안내했어요`} busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => { setAll(all.map((z) => (z.name === to.name ? { ...z, free: z.free - 1 } : z))); setLast(to.name); setOn([]); }))} /></>}
        <ul className="sc-zones" aria-label="구역">{all.map((z) => { const no = on.filter((t) => t !== QUIET && !z.ok.includes(t)); return <li key={z.name} data-to={z === to ? '' : undefined} data-no={z.closed || no.length ? '' : undefined}><b>{z.name}</b><span className="sc-free">{z.closed ? '닫음' : z.free ? `${z.free}자리` : '꽉 참'}</span><small>{no.length ? `안 됨: ${no.join(', ')}` : z.ok.length ? `됨: ${z.ok.join(', ')}` : '소리 나는 일은 안 됨'}</small></li>; })}</ul>
        <Hush thumb={thumb}>{on.length ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 조용히 알리기 ── */

export type Sound = { name: string; /** 쪽지에 쓰는 글 */ note: string; /** 그 일을 해도 되는 구역 */ zone: string; /** 몸이나 마음이 힘든 소리 */ care?: boolean };
const SOUNDS: Sound[] = [
  { name: '자판 소리', note: '이 방은 소리가 잘 들려요. 자판은 자판 구역에서 써 주시면 고맙겠습니다.', zone: '자판 구역' },
  { name: '이야기 소리', note: '이 방은 소리가 잘 들려요. 이야기는 이야기방에서 해 주시면 고맙겠습니다.', zone: '이야기방' },
  { name: '이어폰에서 새는 소리', note: '이어폰 소리가 조금 들려요. 소리를 한 칸만 줄여 주시면 고맙겠습니다.', zone: '자판 구역' },
  { name: '기침이나 울음', note: '', zone: '쉬는 곳', care: true },
];
type NoteStep = 'what' | 'listen' | 'none' | 'note' | 'placed' | 'move' | 'ok' | 'care';

/** 먼저 가서 들어 보고, 들릴 때만 쪽지로 알린다. 누가 말했는지는 쓰지 않는다. */
export function HushNote({ thumb = false, seat = 17, sounds = SOUNDS, wait = 10 }: P & { seat?: number; sounds?: Sound[]; /** 쪽지를 놓고 다시 들어 볼 때까지(분) */ wait?: number } = {}) {
  const [step, setStep] = useState<NoteStep>('what');
  const [name, setName] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((['listen', 'none', 'note', 'placed', 'move', 'ok', 'care'].includes(s) ? s : s === 'failed' ? 'note' : 'what') as NoteStep); setName(s === 'normal' || s === 'offline' ? '' : s === 'care' ? sounds[3].name : sounds[1].name); send.reset(); });
  const send = useSend(demo, title);
  const it = sounds.find((x) => x.name === name) ?? sounds[0];
  const say = { what: '어떤 소리인가요?', listen: '먼저 가서 들어 봐요', none: '쪽지를 놓지 않아요', note: '이 쪽지를 자리에 놓아요', placed: `${wait}분 뒤에 다시 들어 봐요`, move: `${josa(it.zone, '으로/로')} 옮기면 어떨까요?`, ok: '조용해졌어요', care: '괜찮은지 물어봐요' }[step];
  const sub = { what: `${seat}번 자리예요. 말해 준 손님은 적지 않아요`, listen: '옆을 지나가며 들어요. 바로 말하지 않아요', none: '들리지 않았어요. 또 말하면 그때 다시 들어 봐요', note: '말로 하지 않고 책상 끝에 살며시 놓아요', placed: '쪽지를 또 놓지 않아요', move: '거기서는 해도 돼요. 짐 옮기는 것을 도와요', ok: '더 할 일이 없어요', care: '쪽지는 놓지 않아요. 물과 휴지를 건네고 쉬는 곳을 알려 줘요' }[step];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setName(name); } f(); send.reset(); see(title); };
  const to = (s: NoteStep) => () => go(() => setStep(s));
  return (
    <States demo={demo} thumb={thumb} more={{ listen: '들어 보기', none: '안 들림', note: '쪽지', placed: '놓음', move: '또 남', ok: '조용함', care: '힘든 소리' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'what' ? '조용한 방' : `${seat}번, ${it.name}`} title={say} sub={sub} />
        <Off demo={demo} text="쪽지는 종이로 놓을 수 있어요. 적은 것은 이어지면 보내요." />
        {!thumb && step === 'what' && <Chips legend="들은 소리" all={sounds.map((x) => x.name)} on={[]} onPick={(v) => go(() => { setName(v); setStep(sounds.find((x) => x.name === v)?.care ? 'care' : 'listen'); })} />}
        {!thumb && step === 'listen' && <div className="gy-two"><Btn main onClick={to('note')}>들려요</Btn><Btn onClick={to('none')}>안 들려요</Btn></div>}
        {['note', 'placed'].includes(step) && <figure className="sc-note" data-put={step === 'placed' ? '' : undefined}><blockquote>{it.note}</blockquote><figcaption>{step === 'note' ? '손님이 보는 크기예요' : '놓은 쪽지'}</figcaption></figure>}
        {!thumb && step === 'note' && <><Fail on={send.failed}>적지 못했어요. 쪽지는 놓아도 돼요</Fail><Go send={send} demo={keep(demo)} label="놓았어요" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('placed')))} /></>}
        {!thumb && step === 'placed' && <div className="gy-two"><Btn main onClick={to('ok')}>그쳤어요</Btn><Btn onClick={to('move')}>또 들려요</Btn></div>}
        {!thumb && step === 'move' && <div className="gy-two"><Btn main onClick={to('ok')}>옮긴대요</Btn><Btn onClick={to('ok')}>그만한대요</Btn></div>}
        {!thumb && step === 'care' && <Btn main onClick={to('ok')}>물어봤어요</Btn>}
        {!thumb && ['none', 'ok'].includes(step) && <Btn onClick={() => go(() => { setStep('what'); setName(''); })}>다른 소리 적기</Btn>}
        {step === 'care' && <Line icon="info">숨쉬기 힘들어하면 119에 전화해요.</Line>}
      </div>
    </States>
  );
}

/* ── 비운 자리 ── */

type AwayStep = 'see' | 'wait' | 'pack' | 'kept' | 'back' | 'got';
const SEEN = ['가방', '책', '옷', '노트북', '약이나 안경', '열쇠나 지갑'], PLACES = ['계산대 뒤', '맡아 두는 칸 3번'];

/** 쪽지를 놓은 때부터 세고, 정한 시간이 지난 뒤에만 둘이서 옮긴다. 산 시간이 남은 자리는 옮기지 않는다. */
export function AwaySeat({ thumb = false, seat = 23, away = 45, limit = 30, paid = 0, places = PLACES }: P & { seat?: number; /** 비운 지(분) */ away?: number; /** 쪽지를 놓고 기다리는 시간(분) */ limit?: number; /** 산 시간이 남은 만큼(분) */ paid?: number; places?: string[] } = {}) {
  const [step, setStep] = useState<AwayStep>('see');
  const [min, setMin] = useState(0);
  const [left, setLeft] = useState(paid);
  const [seen, setSeen] = useState<string[]>([]);
  const [place, setPlace] = useState('');
  const [two, setTwo] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const full = ['failed', 'kept', 'full'].includes(s); setStep((({ wait: 'wait', up: 'wait', pack: 'pack', full: 'pack', failed: 'pack', kept: 'kept', back: 'back', got: 'got' }) as Record<string, AwayStep>)[s] ?? 'see'); setMin(s === 'wait' ? 10 : s === 'up' ? limit : 0); setLeft(s === 'paid' ? 80 : paid); setSeen(full ? [SEEN[0], SEEN[4]] : []); setPlace(full ? places[1] : ''); setTwo(full); send.reset(); });
  const send = useSend(demo, title);
  const up = min >= limit, urgent = seen.some((x) => x === SEEN[4] || x === SEEN[5]);
  const say = { see: left ? '아직 그 손님 자리예요' : `${away}분째 짐만 있어요`, wait: up ? '이제 짐을 맡아도 돼요' : `${limit - min}분 더 기다려요`, pack: '둘이서 옮겨요', kept: `${place || places[0]}에 맡았어요`, back: '손님이 돌아왔어요', got: '짐을 찾아갔어요' }[step];
  const sub = { see: left ? `산 시간이 ${span(left)} 남았어요. 짐을 옮기지 않아요` : '먼저 쪽지를 놓아요. 짐은 만지지 않아요', wait: up ? '옮기기 전에 한 번 더 둘러봐요' : `쪽지를 놓은 때부터 ${limit}분을 세요`, pack: '가방과 지갑은 열지 않아요. 겉에서 본 것만 적어요', kept: '찾는 곳을 자리에 붙여 둬요', back: '쪽지를 치워요', got: '자리를 다시 쓸 수 있어요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setMin(min); setLeft(left); setSeen(seen); setPlace(place); setTwo(two); } f(); send.reset(); if (move) see(title); };
  const w = 392 * Math.min(1, min / limit), ready = seen.length > 0 && !!place && two;
  return (
    <States demo={demo} thumb={thumb} more={{ paid: '산 시간 남음', wait: '기다림', up: '시간 됨', pack: '옮기기', full: '적음', kept: '맡음', back: '돌아옴', got: '찾아감' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${seat}번 자리`} title={say} sub={sub} />
        <Off demo={demo} text="쪽지를 놓은 때는 이 기기에 남아요. 산 시간은 이어진 뒤에 다시 봐요." />
        {step === 'wait' && <svg className="gy-pic pr-pic" viewBox="0 0 420 72" role="img" aria-label={`쪽지를 놓고 ${min}분 지남, ${limit}분까지`}><rect className="seat" x="14" y="8" width="392" height="30" /><rect className="add" x="14" y="8" width={w} height="30" /><text x="14" y="62">쪽지</text><text className="dim" x="406" y="62" textAnchor="end">{limit}분</text></svg>}
        {!thumb && step === 'see' && !left && <div className="gy-two"><Btn main onClick={() => go(() => { setStep('wait'); setMin(0); })}>쪽지를 놓았어요</Btn><Btn onClick={() => go(() => setStep('back'))}>돌아왔어요</Btn></div>}
        {!thumb && step === 'see' && left > 0 && <Btn onClick={() => go(() => setStep('back'))}>돌아왔어요</Btn>}
        {!thumb && step === 'wait' && <><Step label="쪽지 놓고 지난 시간" n={min} unit="분" by={5} max={limit * 2} onChange={(n) => go(() => setMin(n), false)} /><div className="gy-two">{up && <Btn main onClick={() => go(() => setStep('pack'))}>짐 옮기기</Btn>}<Btn onClick={() => go(() => setStep('back'))}>돌아왔어요</Btn></div></>}
        {!thumb && step === 'pack' && <><Chips legend="겉에서 본 것" all={SEEN} on={seen} onPick={(v) => go(() => setSeen(flip(seen, v)), false)} />{urgent && <Line icon="info">급히 찾을 수 있어요. 손님에게 먼저 연락해요.</Line>}<Chips legend="맡아 둘 곳" all={places} on={[place]} onPick={(v) => go(() => setPlace(v), false)} /><Check on={two} onFlip={() => go(() => setTwo(!two), false)} title="둘이서 함께 옮겨요" note="혼자 옮기지 않아요" /><Fail on={send.failed}>적지 못했어요. 짐을 옮기기 전에 다시 적어요</Fail>{ready ? <Go send={send} demo={keep(demo)} label="맡았다고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('kept')))} /> : <p className="wc-muted">본 것과 맡아 둘 곳을 고르고 둘이서 옮겨요</p>}</>}
        {step === 'kept' && <Kv rows={[['겉에서 본 것', seen.join(', ')], ['맡아 둔 곳', place || places[0]]]} />}
        {!thumb && step === 'kept' && <Btn main onClick={() => go(() => setStep('got'))}>찾아갔어요</Btn>}
        {!thumb && ['back', 'got'].includes(step) && <Btn onClick={() => go(() => { setStep('see'); setMin(0); setLeft(paid); setSeen([]); setPlace(''); setTwo(false); })}>처음으로</Btn>}
        <Hush thumb={thumb}>{step === 'wait' && up ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 이용권 시간 맞추기 ── */

export type Pass = { kind: 'hours' | 'days'; /** 남은 시간(분) */ left: number; /** 끝나는 날까지 남은 날. 0보다 작으면 끝났다 */ days: number; /** 마지막으로 쓴 시간(분) */ used: number; /** 그 가운데 이미 돌려준 시간(분) */ given: number; bought: string };
const PASS: Pass = { kind: 'hours', left: 1700, days: 33, used: 180, given: 0, bought: '12월 1일' };
const LOST = ['문이 안 열렸어요', '전기가 나갔어요', '나갈 때 안 찍혔어요'];
/** 오늘(12월 29일)부터 며칠 뒤의 날짜. */
const dayAfter = (n: number) => { const d = new Date(2026, 11, 29 + n); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };

/** 바뀌기 전과 뒤를 나란히 보인다. 줄일 수는 없고, 쓴 만큼보다 더 돌려주지 않는다. */
export function PassHours({ thumb = false, pass = PASS, by = 10, maxDays = 3 }: P & { pass?: Pass; /** 한 번에 바꾸는 시간(분) */ by?: number; /** 한 번에 늘릴 수 있는 날 */ maxDays?: number } = {}) {
  const [p, setP] = useState(pass);
  const [why, setWhy] = useState('');
  const [add, setAdd] = useState(0);
  const [step, setStep] = useState<'edit' | 'saved' | 'undone' | 'refund' | 'handed'>('edit');
  const [old, setOld] = useState(pass);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const n: Pass = s === 'day' ? { ...pass, kind: 'days' } : s === 'overlap' ? { ...pass, given: pass.used } : s === 'expired' ? { ...pass, days: -1 } : pass, on = ['preview', 'day', 'expired', 'failed', 'saved'].includes(s), a = !on ? 0 : n.kind === 'days' ? 1 : 60; setOld(n); setP(s === 'saved' ? { ...n, left: n.left + 60, given: 60 } : n); setWhy(on || s === 'reason' || s === 'overlap' ? LOST[0] : ''); setAdd(a); setStep(s === 'saved' ? 'saved' : s === 'undone' ? 'undone' : s === 'refund' ? 'refund' : 'edit'); send.reset(); });
  const send = useSend(demo, title);
  const byDay = p.kind === 'days', room = byDay ? (p.given ? 0 : maxDays) : p.used - p.given, over = p.days < 0;
  const end = (x: Pass) => (x.days < 0 ? `${dayAfter(x.days)}에 끝남` : `${dayAfter(x.days)}까지`), next: Pass = byDay ? { ...p, days: p.days + add, given: add } : { ...p, left: p.left + add, given: p.given + add, days: add && over ? 1 : p.days };
  const say = { edit: !why ? '왜 못 썼나요?' : !room ? '이미 돌려준 시간이에요' : add ? (byDay ? `끝나는 날이 ${add}일 늘어요` : `${span(add)} 돌려줘요`) : byDay ? '며칠을 돌려줄까요?' : '얼마나 돌려줄까요?', saved: '돌려줬어요', undone: '되돌렸어요', refund: '사장님께 넘길게요', handed: '사장님께 넘겼어요' }[step];
  const sub = { edit: !why ? '손님의 말을 그대로 골라요' : !room ? '같은 시간을 두 번 넣지 않아요. 쓴 기록을 함께 봐요' : byDay ? '날짜로 쓰는 이용권이라 끝나는 날을 늘려요' : `마지막에 쓴 ${span(p.used)} 안에서 돌려줘요`, saved: byDay ? end(p) : `남은 시간 ${span(p.left)}`, undone: byDay ? end(p) : `남은 시간 ${span(p.left)}`, refund: '여기서 안 된다고 말하지 않아요. 돌려줄 돈은 사장님이 셈해요', handed: '언제 답할지 손님에게 알려 줘요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setP(p); setWhy(why); setAdd(add); setStep(step); setOld(old); } f(); send.reset(); if (move) see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ reason: '까닭 고름', preview: '바뀌는 시간', day: '날짜 이용권', overlap: '이미 돌려줌', expired: '끝난 이용권', saved: '돌려줌', undone: '되돌림', refund: '환불 물음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={byDay ? '날짜로 쓰는 이용권' : '시간으로 쓰는 이용권'} title={say} sub={sub} />
        <Off demo={demo} text="돌려준 것은 이어지면 저장해요. 남은 시간은 마지막으로 받은 것이에요." />
        {step === 'edit' && <div className="sc-turn" role="group" aria-label="바뀌기 전과 뒤"><p><small>지금</small><b>{byDay ? end(p) : span(p.left)}</b>{!byDay && <span>{end(p)}</span>}</p><p data-new={add ? '' : undefined}><small>바꾼 뒤</small><b>{byDay ? end(next) : span(next.left)}</b>{!byDay && <span>{end(next)}</span>}</p></div>}
        {!thumb && step === 'edit' && <Chips legend="못 쓴 까닭" all={LOST} on={[why]} onPick={(v) => go(() => setWhy(v), false)} />}
        {!thumb && step === 'edit' && why && room > 0 && <Step label={byDay ? '돌려줄 날' : '돌려줄 시간'} n={add} unit={byDay ? '일' : '분'} by={byDay ? 1 : by} max={room} onChange={(n) => go(() => setAdd(n), false)} />}
        {step === 'edit' && add > 0 && over && !byDay && <Line icon="info">끝난 이용권이라 끝나는 날도 내일로 늘려요.</Line>}
        {!thumb && step === 'edit' && add > 0 && <><Fail on={send.failed}>저장하지 못했어요. 남은 시간은 그대로예요</Fail><Go send={send} demo={keep(demo)} label="돌려주기" busy="저장하는 중" again="다시 돌려주기" onGo={() => send.go(() => go(() => { setOld(p); setP(next); setStep('saved'); }))} /></>}
        {!thumb && step === 'saved' && <Btn onClick={() => go(() => { setP(old); setAdd(0); setWhy(''); setStep('undone'); })}>되돌리기</Btn>}
        {['refund', 'handed'].includes(step) && <Kv rows={[['남은 시간', byDay ? end(p) : span(p.left)], ['산 날', p.bought]]} />}
        {!thumb && step === 'refund' && <Btn main onClick={() => go(() => setStep('handed'))}>넘기기</Btn>}
        {!thumb && step === 'edit' && <Btn onClick={() => go(() => setStep('refund'))}>환불을 물어요</Btn>}
        {!thumb && step !== 'edit' && <Btn onClick={() => go(() => { setStep('edit'); setWhy(''); setAdd(0); })}>시간 다시 보기</Btn>}
        <Hush thumb={thumb}>{step === 'edit' && add ? `${say}. 바꾼 뒤 ${byDay ? end(next) : span(next.left)}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 환기하기 ── */

export type AirRoom = { name: string; people: number; window: boolean; /** 오늘 잰 이산화탄소(ppm). 마지막이 지금이다 */ line: number[] };
const ROOMS: AirRoom[] = [
  { name: '이야기방', people: 6, window: true, line: [520, 760, 900, 1180, 1390, 1620] },
  { name: '조용한 방', people: 14, window: false, line: [510, 640, 820, 960, 1080, 1210] },
  { name: '자판 구역', people: 5, window: true, line: [500, 560, 640, 700, 720, 780] },
  { name: '쉬는 곳', people: 0, window: true, line: [500, 900, 1300, 1500, 1660, 1680] },
];
const HOURS = ['9시', '10시', '11시', '12시', '1시', '2시'];

/** 사람이 있는 답답한 방부터 짚는다. 다시 재기 전에는 다 됐다고 쓰지 않는다. */
export function AirTurn({ thumb = false, rooms = ROOMS, hours = HOURS, line = 1000, stuffy = 1500, open = 10, short = 3, outside = true, fan = true }: P & { rooms?: AirRoom[]; hours?: string[]; /** 바꿀 때로 보는 숫자 */ line?: number; /** 답답함으로 보는 숫자 */ stuffy?: number; /** 창을 여는 시간(분) */ open?: number; /** 바깥이 나쁠 때 짧게 여는 시간(분) */ short?: number; /** 바깥 공기가 괜찮은지 */ outside?: boolean; /** 환기 장치가 있는지 */ fan?: boolean } = {}) {
  const [all, setAll] = useState(rooms);
  const [sel, setSel] = useState('');
  const [step, setStep] = useState<'see' | 'open' | 'better' | 'more'>('see');
  const [out, setOut] = useState(outside);
  const [odd, setOdd] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const cur = (r: AirRoom) => r.line[r.line.length - 1];
  const put = (list: AirRoom[], name: string, n: number) => list.map((r) => (r.name === name ? { ...r, line: [...r.line.slice(0, -1), n] } : r));
  const demo = useDemoState((s) => { setAll(s === 'fresh' ? rooms.map((r) => ({ ...r, line: r.line.map((n) => Math.round(n * .42 + 260)) })) : s === 'better' ? put(rooms, rooms[0].name, 820) : s === 'more' ? put(rooms, rooms[0].name, 1150) : s === 'odd' ? put(rooms, rooms[2].name, 2900) : rooms); setSel(s === 'inner' ? rooms[1].name : s === 'odd' ? rooms[2].name : ''); setStep((['open', 'better', 'more'].includes(s) ? s : 'see') as 'see'); setOut(s === 'dust' ? false : outside); setOdd(s === 'odd'); });
  const first = [...all].sort((a, b) => Number(b.people > 0) - Number(a.people > 0) || cur(b) - cur(a))[0], r = all.find((x) => x.name === sel) ?? (step === 'see' ? first : all[0]), n = cur(r);
  const word = (v: number) => (v >= stuffy ? '답답함' : v >= line ? '바꿀 때' : '좋음'), bad = n >= line, long = out ? open : short;
  const how = !r.window ? (fan ? '문을 열고 환기 장치를 세게 틀어요' : '문을 열고 옆방 창을 열어요') : out ? `창을 ${open}분 열어요` : fan ? '창은 닫고 환기 장치를 세게 틀어요' : `창을 ${short}분만 열어요`;
  const say = odd ? '재는 것을 옮겨 봐요' : step === 'open' ? `${long}분 뒤에 다시 재요` : step === 'better' ? '이제 닫아도 돼요' : step === 'more' ? '조금 더 바꿔요' : bad ? how : '지금은 좋아요';
  const sub = odd ? '숫자가 갑자기 뛰었어요. 사람이나 창에 너무 가까운지 봐요' : step === 'open' ? '다시 재기 전에는 바뀌었는지 몰라요' : step === 'better' ? `${comma(n)}으로 내려왔어요` : step === 'more' ? `아직 ${comma(n)}이에요. ${long}분 더 있다가 다시 재요` : bad ? (r.window && (out || !fan) ? '열기 전에 창가 손님에게 추운지 물어요' : !out ? '바깥 공기가 나빠요' : '창이 없는 방이에요') : `${comma(line)}을 넘으면 알려 줄게요`;
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setAll(all); setOut(out); setOdd(odd); } setSel(r.name); setStep(step); f(); see(title); };
  const measure = () => go(() => { const v = Math.max(620, n - 640); setAll(put(all, r.name, v)); setStep(v >= line ? 'more' : 'better'); });
  const top = Math.max(2000, ...r.line), y = (v: number) => 118 - ((v - 400) / (top - 400)) * 100, x = (i: number) => 60 + (i * 340) / (r.line.length - 1);
  return (
    <States demo={demo} thumb={thumb} more={{ fresh: '모두 좋음', inner: '창 없는 방', dust: '바깥 나쁨', odd: '이상한 숫자', open: '여는 중', more: '더 바꾸기', better: '좋아짐' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${r.name}, ${comma(n)} ${word(n)}`} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 숫자예요. 답답하면 숫자와 상관없이 바꿔요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 150" role="img" aria-label={`${r.name} 이산화탄소. ${hours[0]} ${comma(r.line[0])}, 가장 높을 때 ${comma(Math.max(...r.line))}, 지금 ${comma(n)}. ${comma(line)}부터 바꿀 때`}>
          <path className="sc-limit" d={`M60 ${y(line)}H404`} /><text className="dim sc-tick" x="52" y={y(line) + 6} textAnchor="end">{comma(line)}</text>
          <polyline className="sc-line" points={r.line.map((v, i) => `${x(i)},${y(v)}`).join(' ')} /><circle className={bad ? 'sc-now is-bad' : 'sc-now'} cx={x(r.line.length - 1)} cy={y(n)} r="9" />
          <text className="dim sc-tick" x="60" y="144">{hours[0]}</text><text className="sc-tick" x="404" y="144" textAnchor="end">지금</text>
        </svg>
        {!thumb && odd && <Btn main onClick={() => go(() => { setOdd(false); setAll(put(all, r.name, 780)); })}>옮기고 다시 쟀어요</Btn>}
        {!thumb && !odd && step === 'see' && bad && <Btn main onClick={() => go(() => setStep('open'))}>{!r.window || (!out && fan) ? '틀었어요' : '열었어요'}</Btn>}
        {!thumb && ['open', 'more'].includes(step) && <Btn main onClick={measure}>다시 쟀어요</Btn>}
        {!thumb && step === 'better' && <Btn main onClick={() => go(() => { setStep('see'); setSel(''); })}>닫았어요</Btn>}
        <ul className="sc-rooms" aria-label="방">{all.map((q) => <li key={q.name}><button data-k={word(cur(q)) === '좋음' ? 'ok' : word(cur(q)) === '바꿀 때' ? 'turn' : 'bad'} aria-pressed={q.name === r.name} tabIndex={thumb ? -1 : undefined} onClick={() => go(() => { setSel(q.name); setStep('see'); setOdd(false); })}><b>{q.name}</b><span>{comma(cur(q))}</span><small>{`${word(cur(q))}, ${q.people ? `${q.people}명` : '아무도 없음'}`}</small></button></li>)}</ul>
        {!thumb && step === 'see' && !odd && <Btn onClick={() => go(() => setOut(!out))}>{out ? '바깥 공기가 나빠요' : '바깥 공기가 괜찮아요'}</Btn>}
        <p className="wc-muted">이산화탄소(ppm)로 공기가 얼마나 바뀌는지 어림해요. 몸에 괜찮다는 뜻은 아니에요.</p>
      </div>
    </States>
  );
}

/* ── 무인 시간 알림 ── */

export type NightKind = 'smoke' | 'call' | 'door' | 'water';
export type NightAlert = { id: number; kind: NightKind; where: string; /** 온 지(분) */ ago: number };
export type OnCall = { name: string; /** 닿는 데 걸리는 시간(분) */ far: number };
type Night = NightAlert & { said?: boolean; /** 가는 사람의 차례 */ who?: number; here?: boolean };
const NIGHT: NightAlert[] = [{ id: 1, kind: 'water', where: '쉬는 곳 싱크대', ago: 11 }, { id: 2, kind: 'call', where: '14번 자리', ago: 4 }, { id: 3, kind: 'door', where: '뒷문', ago: 7 }];
const DUTY: OnCall[] = [{ name: '첫째 당번', far: 12 }, { name: '둘째 당번', far: 20 }, { name: '사장님', far: 35 }];
const RANK: Record<NightKind, number> = { smoke: 0, call: 1, water: 2, door: 3 }, WHAT: Record<NightKind, string> = { smoke: '연기 알림', call: '손님이 불러요', water: '물이 새요', door: '문이 열려 있어요' };
const FOUND = ['괜찮았어요', '손봤어요', '고칠 것이 남았어요'];
/** 사람이 다칠 수 있는 것부터, 그다음은 오래된 것부터. */
export const nightOrder = <T extends NightAlert>(list: T[]): T[] => [...list].sort((a, b) => RANK[a.kind] - RANK[b.kind] || b.ago - a.ago);

/** 급한 것 하나만 앞에 둔다. 연기는 카메라로 보기 전에 119부터 알린다. */
export function UnstaffedHours({ thumb = false, alerts = NIGHT, duty = DUTY, until = '오전 8시', checked = '오전 1시 10분' }: P & { alerts?: NightAlert[]; /** 연락할 차례 */ duty?: OnCall[]; /** 직원이 오는 때 */ until?: string; checked?: string } = {}) {
  const [all, setAll] = useState<Night[]>(alerts);
  const [log, setLog] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const smoke: Night = { id: 9, kind: 'smoke', where: '복사하는 곳', ago: 1 };
  const demo = useDemoState((s) => { const set = (x: Partial<Night>) => alerts.map((a): Night => (a.id === 2 ? { ...a, ...x } : a)); setAll(s === 'calm' ? [] : s === 'smoke' ? [...alerts, smoke] : s === 'smoke2' ? [...alerts, { ...smoke, said: true }] : s === 'said' || s === 'failed' ? set({ said: true }) : s === 'going' ? set({ said: true, who: 0 }) : s === 'next' ? set({ said: true, who: 1 }) : s === 'here' ? set({ said: true, who: 0, here: true }) : alerts); setLog(s === 'next' ? `${josa(duty[0].name, '이/가')} 받지 않아 ${duty[1].name}에게 넘겼어요.` : ''); send.reset(); });
  const send = useSend(demo, title);
  const list = nightOrder(all), a = list[0], who = a?.who === undefined ? null : duty[a.who], hot = a?.kind === 'smoke';
  const say = !a ? '지금은 조용해요' : a.here ? '가서 보니 어땠나요?' : who ? `${josa(who.name, '이/가')} 가고 있어요` : hot && !a.said ? '119에 먼저 알려요' : a.kind === 'call' && !a.said ? '지금 말을 걸어요' : '누가 갈까요?';
  const sub = !a ? `마지막 확인 ${checked}. 직원은 ${until}에 와요` : a.here ? '본 것을 적어야 끝나요' : who ? `${who.far}분쯤 뒤에 닿아요` : hot && !a.said ? '카메라로 볼 때까지 기다리지 않아요' : hot ? '소방대가 먼저예요. 당번은 밖에서 기다려요' : a.kind === 'call' && !a.said ? `${a.ago}분째 기다려요` : '가까운 사람부터 놓았어요';
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setAll(all); setLog(log); } f(); send.reset(); see(title); };
  const set = (x: Partial<Night>, t = '') => go(() => { setAll(all.map((v) => (v.id === a.id ? { ...v, ...x } : v))); setLog(t); });
  const ask = (i: number, t = '') => send.go(() => set({ who: i }, t));
  return (
    <States demo={demo} thumb={thumb} more={{ smoke: '연기', smoke2: '119에 알림', said: '말 걸었음', going: '가는 중', next: '받지 않음', here: '도착', calm: '조용함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={a ? `${WHAT[a.kind]}, ${a.where}` : `무인 시간, ${until}까지`} title={say} sub={sub} />
        <Off demo={demo} text="새 알림을 받지 못하고 있어요. 당번에게 전화로 알려요." />
        {log && <Line icon="info">{log}</Line>}
        {hot && !a.said && <><Call label="119에 전화" />{!thumb && <Btn onClick={() => set({ said: true }, '안에 있는 손님에게 나가라고 방송했어요.')}>알리고 나가라고 방송했어요</Btn>}</>}
        {!thumb && a?.kind === 'call' && !a.said && <Btn main onClick={() => set({ said: true })}>말을 걸었어요</Btn>}
        {!thumb && a && !who && (a.said || !['smoke', 'call'].includes(a.kind)) && <><Fail on={send.failed}>연락이 가지 않았어요. 전화로 알려요</Fail><fieldset className="sc-duty"><legend>갈 사람</legend>{duty.map((d, i) => <button key={d.name} className={`wc-btn ${i ? 'is-outline' : 'is-filled'}`} disabled={demo.is('offline') || send.busy} onClick={() => ask(i)}><b>{d.name}</b><span>{`${d.far}분쯤`}</span></button>)}</fieldset></>}
        {!thumb && a && who && !a.here && <div className="gy-two"><Btn main onClick={() => set({ here: true })}>도착했대요</Btn>{(a.who ?? 0) + 1 < duty.length && <Btn onClick={() => { const n = (a.who ?? 0) + 1; set({ who: n }, `${josa(who.name, '이/가')} 받지 않아 ${duty[n].name}에게 넘겼어요.`); }}>받지 않아요</Btn>}</div>}
        {!thumb && a?.here && <Chips legend="본 것" all={FOUND} on={[]} onPick={(v) => go(() => { setAll(all.filter((x) => x.id !== a.id)); setLog(`${a.where}, ${v}. 적어 뒀어요.`); })} />}
        {list.length > 1 && <ol className="sc-next" aria-label="다음 알림">{list.slice(1).map((x) => <li key={x.id}><b>{WHAT[x.kind]}</b><span>{x.where}</span><small>{`${x.ago}분 전`}</small></li>)}</ol>}
        <Hush thumb={thumb}>{a ? `${WHAT[a.kind]}. ${say}` : say}</Hush>
      </div>
    </States>
  );
}

/* ── 문 안 열림 ── */

export type DoorTry = { name: string; say: string; how: string; at: 'button' | 'remote' | 'push' };
const TRIES: DoorTry[] = [
  { name: '나가는 단추', say: '문 옆 초록 단추를 눌러 보게 해요', how: '눌러서 딸깍 소리가 나는지 물어요', at: 'button' },
  { name: '멀리서 열기', say: '여기서 문을 풀어 볼게요', how: '눌러도 열린 것은 아니에요. 손님에게 물어요', at: 'remote' },
  { name: '손으로 밀기', say: '전원을 내리고 손으로 밀게 해요', how: '문 위 덮개 옆 스위치예요. 두 손으로 옆으로 밀어요', at: 'push' },
];
type DoorStep = 'where' | 'safe' | 'danger' | 'try' | 'help' | 'opened' | 'pass' | 'told';

/** 안에 있는 사람부터 묻는다. 눌렀다는 것과 열렸다는 것을 나누어 쓴다. */
export function DoorStuck({ thumb = false, tries = TRIES, other = '뒷문은 조용한 방 끝에 있어요', waited = 3, limit = 10 }: P & { tries?: DoorTry[]; /** 나갈 수 있는 다른 문 */ other?: string; /** 기다린 시간(분) */ waited?: number; /** 119를 권하는 때(분) */ limit?: number } = {}) {
  const [step, setStep] = useState<DoorStep>('where');
  const [inside, setInside] = useState(true);
  const [k, setK] = useState(0);
  const [pushed, setPushed] = useState(false);
  const [min, setMin] = useState(waited);
  const [ok, setOk] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ inside: 'safe', danger: 'danger', button: 'try', remote: 'try', pushed: 'try', push: 'try', out: 'try', help: 'help', opened: 'opened', failed: 'opened', told: 'told', pass: 'pass' }) as Record<string, DoorStep>)[s] ?? 'where'); setInside(!['out', 'pass'].includes(s)); setK(['remote', 'pushed', 'out'].includes(s) ? 1 : s === 'push' ? 2 : 0); setPushed(s === 'pushed'); setMin(s === 'help' ? limit : waited); setOk(s === 'failed'); send.reset(); });
  const send = useSend(demo, title);
  const t = tries[k];
  const say = { where: '손님이 어디에 있나요?', safe: '불이나 아픈 사람이 있나요?', danger: '119에 전화하고 다른 문으로 나가요', try: pushed ? '열렸는지 손님에게 물어요' : t.say, help: '더 기다리지 않아요', opened: '문이 열렸어요', pass: '이용권부터 봐요', told: '고치는 곳에 알렸어요' }[step];
  const sub = { where: '안에 갇힌 손님을 먼저 도와요', safe: '있으면 문을 고치지 않고 나가는 것부터 해요', danger: other, try: pushed ? '화면에서 눌렀을 뿐이에요' : t.how, help: `${min}분째예요. 119를 불러요. ${other}`, opened: '이 문을 다시 잠그지 않아요', pass: '남은 시간이 있는지, 끝난 이용권인지 봐요', told: '고칠 때까지 손으로 열리게 두거나 가게를 닫아요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setInside(inside); setK(k); setPushed(pushed); setMin(min); setOk(ok); } f(); send.reset(); if (move) see(title); };
  const no = () => go(() => { setPushed(false); const n = min + 2; setMin(n); if (k + 1 >= tries.length || (inside && n >= limit)) setStep('help'); else setK(k + 1); });
  const open = ['opened', 'told'].includes(step), at = step === 'try' ? t.at : null;
  return (
    <States demo={demo} thumb={thumb} more={{ inside: '안에 있음', danger: '위급', button: '단추', remote: '멀리서 열기', pushed: '눌렀음', push: '손으로 밀기', help: '안 열림', out: '밖에 있음', pass: '이용권', opened: '열림', told: '고치기 부름' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'where' || step === 'pass' ? '앞문' : `앞문, ${inside ? '안에 있음' : '밖에 있음'}${open ? '' : `, ${min}분째`}`} title={say} sub={sub} big={step === 'danger'} />
        <Off demo={demo} text="멀리서 여는 것은 안 돼요. 손님에게 전화로 차례를 알려 줘요." />
        {step !== 'danger' && step !== 'pass' && <svg className="gy-pic pr-pic" viewBox="0 0 420 170" role="img" aria-label={open ? '열린 문 그림' : at === 'button' ? '문 옆 단추를 짚은 그림' : at === 'push' ? '문을 옆으로 미는 그림' : '닫힌 문 그림'}>
          <path className="wall" d="M20 160H400M90 160V20H290V160" fill="none" /><rect className="sc-top" x="90" y="8" width="200" height="16" />
          {open ? <><rect className="sc-door" x="94" y="28" width="34" height="130" /><rect className="sc-door" x="252" y="28" width="34" height="130" /></> : <><rect className="sc-door" x="94" y="28" width="94" height="130" /><rect className="sc-door" x="192" y="28" width="94" height="130" /></>}
          <rect className={at === 'button' ? 'shelf' : 'keys'} x="318" y="76" width="44" height="44" rx="6" /><circle className={at === 'button' ? 'add' : 'had'} cx="340" cy="98" r="11" />
          {at === 'push' && <path className="arrow" d="M176 96H122M134 84L120 96L134 108M204 96H258M246 84L260 96L246 108" />}{at === 'remote' && <path className="arrow" d="M168 66Q190 46 212 66M154 52Q190 22 226 52" />}
        </svg>}
        {step === 'danger' && <Call label="119에 전화" />}
        {step === 'help' && <Call label="119에 전화" />}
        {!thumb && step === 'where' && <div className="gy-two"><Btn main onClick={() => go(() => { setInside(true); setStep('safe'); })}>안에서 못 나가요</Btn><Btn onClick={() => go(() => { setInside(false); setStep('pass'); })}>밖에서 못 들어와요</Btn></div>}
        {!thumb && step === 'safe' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('danger'))}>있어요</Btn><Btn onClick={() => go(() => { setK(0); setStep('try'); })}>없어요</Btn></div>}
        {!thumb && step === 'pass' && <div className="gy-two"><Btn main onClick={() => go(() => { setK(1); setStep('try'); })}>남아 있어요</Btn><Btn onClick={() => go(() => setStep('where'))}>끝났대요</Btn></div>}
        {!thumb && step === 'try' && t.at === 'remote' && !pushed && <Btn main off={demo.is('offline')} onClick={() => go(() => setPushed(true))}>문 풀기</Btn>}
        {!thumb && step === 'try' && (t.at !== 'remote' || pushed || demo.is('offline')) && <div className="gy-two"><Btn main onClick={() => go(() => { setPushed(false); setStep('opened'); })}>열렸대요</Btn><Btn onClick={no}>안 열려요</Btn></div>}
        {!thumb && step === 'try' && inside && <Btn onClick={() => go(() => setStep('danger'))}>아픈 사람이 있대요</Btn>}
        {!thumb && ['danger', 'help'].includes(step) && <Btn onClick={() => go(() => setStep('opened'))}>모두 나왔어요</Btn>}
        {!thumb && step === 'opened' && <><Check on={ok} onFlip={() => go(() => setOk(!ok), false)} title="안에서 손으로 열려요" note="열어 둔 채로 고칠 사람을 기다려요" /><Fail on={send.failed}>알리지 못했어요. 문은 열어 둬요</Fail>{ok ? <Go send={send} demo={demo} label="고치는 곳에 알리기" busy="알리는 중" again="다시 알리기" onGo={() => send.go(() => go(() => setStep('told')))} /> : <p className="wc-muted">안에서 열리지 않으면 가게를 닫아요</p>}</>}
        {!thumb && step === 'told' && <Btn onClick={() => go(() => { setStep('where'); setK(0); setMin(waited); setOk(false); })}>처음으로</Btn>}
        <Hush thumb={thumb}>{step === 'danger' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 프린터 도움 ── */

export type JamSpot = { name: string; how: string; /** 당기는 쪽 */ pull: 'left' | 'down' | 'right'; hot?: boolean };
const SPOT3: JamSpot[] = [{ name: '종이 칸', how: '칸을 끝까지 빼고 앞으로 당겨요', pull: 'left' }, { name: '뒤쪽 덮개', how: '덮개를 열고 아래로 당겨요', pull: 'down' }, { name: '안쪽', how: '초록 손잡이를 내리고 옆으로 당겨요', pull: 'right', hot: true }];
type JamStep = 'look' | 'hot' | 'pull' | 'torn' | 'test' | 'ok' | 'paid' | 'fix' | 'told' | 'queue' | 'wiped';

/** 뜨거운 곳부터 알리고, 찢어진 조각을 다 찾기 전에는 시험하지 않는다. 남의 문서는 이름을 보이지 않는다. */
export function PrintHelp({ thumb = false, spots = SPOT3, cool = 10, waiting = 3, oldest = '오후 2시 10분' }: P & { spots?: JamSpot[]; /** 식히는 시간(분) */ cool?: number; /** 기다리는 문서 */ waiting?: number; /** 가장 먼저 보낸 때 */ oldest?: string } = {}) {
  const [step, setStep] = useState<JamStep>('look');
  const [k, setK] = useState(0);
  const [all, setAll] = useState(false);
  const [pages, setPages] = useState(1);
  const [wipe, setWipe] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((['hot', 'pull', 'torn', 'test', 'ok', 'paid', 'fix', 'told', 'queue', 'wiped'].includes(s) ? s : s === 'failed' ? 'ok' : 'look') as JamStep); setK(s === 'hot' ? 2 : ['pull', 'torn'].includes(s) ? 1 : 0); setAll(false); setPages(s === 'failed' ? 4 : 1); setWipe(false); send.reset(); });
  const send = useSend(demo, title);
  const t = spots[k];
  const say = { look: `${josa(t.name, '을/를')} 봐요`, hot: '식을 때까지 기다려요', pull: '두 손으로 천천히 당겨요', torn: '조각을 다 찾아요', test: '빈 종이로 시험해요', ok: '이제 잘 나와요', paid: '다시 뽑아 줬어요', fix: '정비하는 곳에 맡겨요', told: '정비하는 곳에 알렸어요', queue: `기다리는 문서 ${waiting}개`, wiped: '기다리던 문서를 지웠어요' }[step];
  const sub = { look: '종이가 걸려 있나요?', hot: `안쪽은 몹시 뜨거워요. ${cool}분쯤 덮개를 열어 둬요`, pull: t.how, torn: '남은 조각이 있으면 또 걸려요. 뾰족한 것으로 긁지 않아요', test: '손님의 문서로 시험하지 않아요', ok: '못 뽑은 만큼 다시 뽑아 줘요', paid: '돈은 다시 받지 않아요', fix: '세 곳을 다 봐도 걸려요. 더 뜯지 않아요', told: '프린터에 쓰지 말라고 붙여 둬요', queue: `가장 먼저 보낸 것은 ${oldest}이에요. 이름은 보이지 않아요`, wiped: '보낸 손님은 다시 보내야 해요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setK(k); setAll(all); setPages(pages); setWipe(wipe); } f(); send.reset(); if (move) see(title); };
  const none = () => go(() => { if (k + 1 >= spots.length) setStep('fix'); else { setK(k + 1); setStep(spots[k + 1].hot ? 'hot' : 'look'); } });
  const again = () => go(() => { setStep(spots[0].hot ? 'hot' : 'look'); setK(0); setAll(false); setPages(1); setWipe(false); });
  const spot = ['look', 'hot', 'pull', 'torn'].includes(step) ? k : -1, at = [[86, 112], [336, 74], [214, 66]];
  return (
    <States demo={demo} thumb={thumb} more={{ hot: '뜨거움', pull: '당기기', torn: '찢어짐', test: '시험', ok: '고침', paid: '다시 뽑음', fix: '계속 걸림', told: '맡김', queue: '기다리는 문서', wiped: '지움' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={spot >= 0 ? `${k + 1}번, ${t.name}` : '프린터'} title={say} sub={sub} />
        <Off demo={demo} text="걸린 종이는 그대로 뺄 수 있어요. 기다리는 문서는 이어진 뒤에 봐요." />
        {!['queue', 'wiped', 'paid'].includes(step) && <svg className="gy-pic pr-pic" viewBox="0 0 420 160" role="img" aria-label={`프린터를 옆에서 본 그림${spot >= 0 ? `, 지금 볼 곳은 ${k + 1}번 ${t.name}` : ''}`}>
          <rect className="body" x="70" y="30" width="270" height="112" rx="10" /><path className="foot" d="M110 30L130 10H290L310 30" /><rect className="keys" x="52" y="98" width="150" height="28" rx="4" /><rect className="keys" x="326" y="44" width="20" height="60" rx="4" /><circle className="keys" cx="196" cy="66" r="15" /><circle className="keys" cx="230" cy="66" r="15" />
          <path className="sc-path" d="M130 98V80Q132 66 160 66H300Q316 66 316 44V32" />
          {at.map(([a, b], i) => <g key={i} data-spot={i === spot ? 'on' : undefined}><circle className={i === spot ? (step === 'hot' ? 'sc-pin is-hot' : 'sc-pin is-on') : 'sc-pin'} cx={a} cy={b} r="19" /><text className={i === spot ? 'sc-num is-on' : 'sc-num'} x={a} y={b + 7} textAnchor="middle">{i + 1}</text></g>)}
          {step === 'pull' && <path className="arrow" d={{ left: 'M60 112H18M32 98L16 112L32 126', down: 'M366 92V140M352 126L366 142L380 126', right: 'M242 96H300M286 82L302 96L286 110' }[t.pull]} />}
          {step === 'hot' && <path className="steam" d="M200 40Q192 28 200 18Q208 8 200 0M222 40Q214 28 222 18Q230 8 222 0" />}
        </svg>}
        {!thumb && step === 'look' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('pull'))}>걸려 있어요</Btn><Btn onClick={none}>없어요</Btn></div>}
        {!thumb && step === 'hot' && <Btn main onClick={() => go(() => setStep('look'))}>식었어요</Btn>}
        {!thumb && step === 'pull' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('test'))}>통째로 나왔어요</Btn><Btn onClick={() => go(() => { setAll(false); setStep('torn'); })}>찢어졌어요</Btn></div>}
        {!thumb && step === 'torn' && <><Check on={all} onFlip={() => go(() => setAll(!all), false)} title="조각을 맞춰 보니 한 장이에요" note="빈 곳이 있으면 안에 더 있어요" /><Btn main off={!all} onClick={() => go(() => setStep('test'))}>시험하기</Btn></>}
        {!thumb && step === 'test' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('ok'))}>잘 나와요</Btn><Btn onClick={none}>또 걸려요</Btn></div>}
        {!thumb && step === 'ok' && <><Step label="다시 뽑아 줄 쪽" n={pages} unit="쪽" min={1} max={99} onChange={(n) => go(() => setPages(n), false)} /><Fail on={send.failed}>적지 못했어요. 종이는 먼저 뽑아 줘도 돼요</Fail><Go send={send} demo={keep(demo)} label={`${pages}쪽 다시 뽑아 주기`} busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('paid')))} /></>}
        {!thumb && step === 'fix' && <Btn main onClick={() => go(() => setStep('told'))}>알렸어요</Btn>}
        {!thumb && step === 'queue' && <><Check on={wipe} onFlip={() => go(() => setWipe(!wipe), false)} title="다른 손님 것도 함께 지워져요" note="먼저 가게에 있는 손님에게 물어봐요" /><Btn main off={!wipe} onClick={() => go(() => setStep('wiped'))}>모두 지우기</Btn></>}
        {!thumb && ['look', 'ok', 'paid'].includes(step) && !demo.is('offline') && waiting > 0 && <Btn onClick={() => go(() => { setWipe(false); setStep('queue'); })}>{`기다리는 문서 ${waiting}개`}</Btn>}
        {!thumb && ['paid', 'told', 'queue', 'wiped'].includes(step) && <Btn onClick={again}>걸린 곳 보기</Btn>}
        {['ok', 'paid'].includes(step) && <Line icon="info">두고 간 종이는 읽지 않고 뒤집어 둬요.</Line>}
      </div>
    </States>
  );
}

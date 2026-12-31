import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Kv, Line, Off, flip, see } from './desk';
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
import './bathhouse.css';

/*
 * WSDS 1.62.0 찜질방·목욕탕 8종.
 * 사람과 번호, 온도와 시간은 지어낸 예시다. 정한 폭과 물음은 가게가 정하고 앱이 넘긴다.
 * 화면은 괜찮다고 정하지 않는다. 119와 112에 저절로 전화하지 않는다.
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

/* ── 뜨거운 방 지켜보기 ── */

export type HeatRoom = { name: string; temp: number; /** 이 온도를 넘으면 새 사람을 들이지 않는다 */ max: number; /** 정한 분 */ limit: number };
export type HeatGuest = { no: number; room: string; min: number };
const ROOMS: HeatRoom[] = [{ name: '불가마', temp: 82, max: 90, limit: 10 }, { name: '황토방', temp: 56, max: 65, limit: 20 }];
const GUESTS: HeatGuest[] = [{ no: 31, room: '불가마', min: 13 }, { no: 12, room: '불가마', min: 6 }, { no: 45, room: '황토방', min: 9 }];
const RISKS = ['술을 마셨어요', '열이 나요', '심장이나 혈압이 걱정돼요', '임신 중이에요', '어린아이예요'];
type HeatStep = 'watch' | 'again' | 'danger' | 'called' | 'rest' | 'ask' | 'hold';

/** 정한 시간이 지난 사람부터 부른다. 두 번 불러도 대답이 없으면 119부터. */
export function HeatStay({ thumb = false, rooms = ROOMS, guests = GUESTS, risks = RISKS, next = 58 }: P & { rooms?: HeatRoom[]; guests?: HeatGuest[]; risks?: string[]; /** 들어가려는 손님 번호 */ next?: number } = {}) {
  const calm = guests.map((g, i) => (i ? g : { ...g, min: 3 }));
  const { v, go, demo, title } = useDesk(() => ({ step: 'watch' as HeatStep, all: guests, rooms }), (s) => (({ calm: { all: calm }, again: { step: 'again' }, danger: { step: 'danger' }, called: { step: 'called', all: guests.slice(1) }, rest: { step: 'rest', all: guests.slice(1) }, ask: { step: 'ask', all: calm }, hold: { step: 'hold', all: calm }, hot: { all: calm, rooms: rooms.map((r, i) => (i ? r : { ...r, temp: r.max + 4 })) }, empty: { all: [] } }) as Record<string, object>)[s] ?? {});
  const limit = (g: HeatGuest) => v.rooms.find((r) => r.name === g.room)?.limit ?? 0;
  const late = [...v.all].sort((a, b) => b.min - limit(b) - (a.min - limit(a)))[0], over = late && late.min >= limit(late) ? late : undefined;
  const hot = v.rooms.find((r) => r.temp > r.max), into = v.rooms.find((r) => r.temp <= r.max);
  const kind = v.step === 'watch' ? (over ? 'over' : hot ? 'hot' : v.all.length ? 'calm' : 'empty') : v.step;
  const say = { over: `${over?.no}번을 불러요`, again: '한 번 더 크게 불러요', danger: '지금 119에 전화해요', called: '시원한 데서 식혀요', rest: '물을 마시고 쉬게 해요', ask: '해당하는 것이 있나요?', hold: '뜨겁지 않은 방으로 안내해요', hot: `${hot?.name}에 새로 들이지 않아요`, calm: '모두 정한 시간 안이에요', empty: '안에 아무도 없어요' }[kind];
  const sub = { over: `${over?.room}에 ${over?.min}분 있었어요. 정한 시간은 ${over ? limit(over) : 0}분이에요`, again: '어깨를 두드려요. 자는 것과 쓰러진 것은 겉으로 같아 보여요', danger: '방 밖 시원한 데로 함께 옮겨요', called: '깨어나지 않으면 마실 것을 주지 않아요', rest: '몸이 식은 뒤에 다시 들어가요', ask: `${next}번 손님에게 물어요`, hold: '하나라도 있거나 모르면 오늘은 들어가지 않아요', hot: `${hot?.temp}도예요. 정한 온도는 ${hot?.max}도예요`, calm: '곧 시간이 되는 사람부터 보여요', empty: '방 온도만 지켜봐요' }[kind];
  const out = (step: HeatStep) => go({ step, all: v.all.filter((g) => g !== over) });
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '모두 시간 안', again: '대답 없음', danger: '두 번 불러도 없음', called: '119 부름', rest: '나옴', ask: '들어가기 전', hold: '오늘은 안 됨', hot: '방이 너무 뜨거움', empty: '아무도 없음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`뜨거운 방 ${v.rooms.length}곳, 안에 ${v.all.length}명`} title={say} sub={sub} big={['over', 'again', 'danger'].includes(kind)} />
        <Off demo={demo} text="시간은 이 기기에서 그대로 세요." />
        {kind === 'danger' && <Call no="119" thumb={thumb} />}
        {kind !== 'danger' && kind !== 'ask' && <div className="bh-rooms">{v.rooms.map((r) => { const all = v.all.filter((g) => g.room === r.name); return <section key={r.name} data-hot={r.temp > r.max ? '' : undefined}><h4><span>{r.name}</span><b>{`${r.temp}도`}</b></h4>{all.length ? <ul>{all.map((g) => <li key={g.no} data-over={g.min >= r.limit ? '' : undefined}><span>{`${g.no}번`}</span><i aria-hidden="true"><em style={{ width: `${Math.min(100, (g.min / r.limit) * 100)}%` }} /></i><small>{`${g.min}분`}</small></li>)}</ul> : <p className="wc-muted">안에 아무도 없어요</p>}<small className="wc-muted">{`${r.limit}분까지`}</small></section>; })}</div>}
        {!thumb && kind === 'over' && <><Btn main onClick={() => out('rest')}>걸어서 나왔어요</Btn><Btn onClick={() => go({ step: 'again' })}>대답이 없거나 말이 이상해요</Btn></>}
        {!thumb && kind === 'again' && <><Btn main onClick={() => go({ step: 'danger' })}>그래도 대답이 없어요</Btn><Btn onClick={() => out('rest')}>깨서 나왔어요</Btn></>}
        {!thumb && kind === 'danger' && <Btn onClick={() => out('called')}>전화했어요. 옮겼어요</Btn>}
        {!thumb && kind === 'called' && <Btn onClick={() => go({ step: 'watch' })}>구급대에 맡겼어요</Btn>}
        {!thumb && kind === 'rest' && <Btn main onClick={() => go({ step: 'watch' })}>쉬는 곳에 앉았어요</Btn>}
        {!thumb && ['calm', 'empty', 'hot'].includes(kind) && into && <Btn onClick={() => go({ step: 'ask' })}>{`${next}번 손님 들어가기 전에 묻기`}</Btn>}
        {kind === 'ask' && <ul className="bh-asks">{risks.map((r) => <li key={r}>{r}</li>)}</ul>}
        {!thumb && kind === 'ask' && into && <div className="gy-two"><Btn main onClick={() => go({ step: 'hold' })}>있어요</Btn><Btn onClick={() => go({ step: 'watch', all: [...v.all.filter((g) => g.no !== next), { no: next, room: into.name, min: 0 }] })}>없어요</Btn><Btn onClick={() => go({ step: 'hold' })}>모르겠어요</Btn></div>}
        {!thumb && kind === 'hold' && <Btn main onClick={() => go({ step: 'watch' })}>안내했어요</Btn>}
        <Hush thumb={thumb}>{kind === 'danger' || kind === 'again' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 불가마 공기 보기 ── */

type AirStep = 'watch' | 'out' | 'count' | 'missing' | 'called' | 'measure';

/** 숫자가 오르거나 한 사람이라도 어지러우면 모두 내보낸다. 찾으러 들어가지 않는다. */
export function KilnAir({ thumb = false, room = '참숯 가마', ppm = 6, rise = 15, limit = 30, inside = 7 }: P & { room?: string; /** 지금 숫자 */ ppm?: number; /** 이만큼이면 환기 */ rise?: number; /** 이만큼이면 모두 밖으로 */ limit?: number; /** 들어간 사람 수 */ inside?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ step: 'watch' as AirStep, ppm, n: 0, sick: false, dead: false, said: false, again: false }), (s) => (({ rising: { ppm: rise + 4 }, alarm: { step: 'out', ppm: limit + 18 }, sick: { step: 'out', sick: true }, count: { step: 'count', ppm: limit + 18 }, missing: { step: 'missing', ppm: limit + 18, n: inside - 1 }, called: { step: 'called', ppm: limit + 18, n: inside }, measure: { step: 'measure', ppm: limit + 18, n: inside }, reopened: { again: true, ppm: 2 }, dead: { dead: true } }) as Record<string, object>)[s] ?? {});
  const gone = inside - v.n, up = v.ppm >= rise;
  const kind = v.step !== 'watch' ? v.step : v.dead ? 'dead' : up ? 'rising' : 'fine';
  const say = { fine: v.again ? '다시 열었어요' : '정한 숫자보다 낮아요', rising: '바람이 통하게 해요', dead: '방을 닫아요', out: '모두 밖으로 나가요', count: '밖에서 사람을 세요', missing: `${gone}명이 아직 안 나왔어요`, called: '밖에서 기다려요', measure: '다시 재도 될까요?' }[kind];
  const sub = { fine: `${limit}이 되면 모두 내보내요`, rising: '새 손님을 들이지 않아요. 더 오르면 모두 내보내요', dead: '재는 기계가 꺼졌어요. 냄새로는 알 수 없어요', out: v.sick ? '한 사람이라도 어지러우면 숫자가 낮아도 나가요' : `숫자가 ${v.ppm}이에요. 까닭은 나간 뒤에 찾아요`, count: `들어간 사람은 ${inside}명이에요`, missing: '찾으러 들어가지 않아요. 119에 이 수를 말해요', called: gone ? `${gone}명은 소방이 찾아요. 들어가지 않아요` : '나아져도 병원에서 보게 해요', measure: '소방이나 가스를 보는 사람이 됐다고 한 뒤에 재요' }[kind];
  const at = (n: number) => Math.min(100, (n / (limit * 2)) * 100);
  return (
    <States demo={demo} thumb={thumb} more={{ rising: '숫자가 오름', alarm: '경보', sick: '어지러운 사람', count: '사람 세기', missing: '안 나온 사람', called: '119 부름', measure: '다시 재기', reopened: '다시 엶', dead: '기계 꺼짐' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${room}, 일산화탄소`} title={say} sub={sub} big={['out', 'missing', 'dead'].includes(kind)} />
        <Off demo={demo} text="재는 기계는 이 방에서 그대로 울려요." />
        <div className="bh-air" data-k={v.dead ? 'dead' : v.ppm >= limit ? 'bad' : up ? 'up' : undefined} role="img" aria-label={v.dead ? '숫자 없음' : `${v.ppm}ppm, ${limit}ppm에서 모두 나감`}><b>{v.dead ? '– –' : v.ppm}<small>{v.dead ? '' : ' ppm'}</small></b><span className="bh-scale"><i style={{ width: v.dead ? 0 : `${at(v.ppm)}%` }} /><em style={{ left: `${at(rise)}%` }} /><em data-max="" style={{ left: `${at(limit)}%` }} /></span><span className="bh-marks"><small style={{ left: `${at(rise)}%` }}>{`${rise} 환기`}</small><small style={{ left: `${at(limit)}%` }}>{`${limit} 모두 밖으로`}</small></span></div>
        {['out', 'missing'].includes(kind) && <Call no="119" thumb={thumb} />}
        {!thumb && (kind === 'fine' || kind === 'rising') && <><Btn main={kind === 'rising'} onClick={() => go({ step: 'out', again: false })}>모두 내보내기</Btn><Btn onClick={() => go({ step: 'out', sick: true, again: false })}>머리가 아프거나 어지럽대요</Btn></>}
        {!thumb && kind === 'dead' && <Btn main onClick={() => go({ step: 'out', dead: false, sick: false })}>모두 내보내고 닫기</Btn>}
        {!thumb && kind === 'out' && <><p className="bh-now">나가는 길에 있는 문만 열어요</p><Btn onClick={() => go({ step: 'count' })}>밖으로 나왔어요. 사람 세기</Btn></>}
        {!thumb && (kind === 'count' || kind === 'missing') && <><Count name="밖에 나온 사람" n={v.n} max={inside} unit="명" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main={kind === 'count'} onClick={() => go({ step: gone && kind === 'count' ? 'missing' : 'called' })}>{gone ? (kind === 'count' ? `${gone}명이 모자라요` : `119에 ${gone}명이라고 말했어요`) : '모두 나왔어요. 119에 알렸어요'}</Btn></>}
        {!thumb && kind === 'called' && <Btn onClick={() => go({ step: 'measure' })}>소방이 왔다 갔어요</Btn>}
        {!thumb && kind === 'measure' && <><Check on={v.said} onFlip={() => go({ said: !v.said }, false)} title="들어가도 된다고 들었어요" note="우리끼리 정하지 않아요" /><Btn main off={!v.said} onClick={() => go({ step: 'watch', ppm: 2, n: 0, sick: false, said: false, again: true })}>다시 쟀더니 2예요. 열기</Btn></>}
        <Hush thumb={thumb}>{['out', 'missing', 'dead'].includes(kind) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 탕 물 재기 ── */

export type BathTub = { name: string; /** 정한 온도 폭 */ low: number; high: number; temp?: number; chlor?: number; clear?: boolean; state?: 'shut' | 'wait' };
const TUBS: BathTub[] = [{ name: '온탕', low: 38, high: 41 }, { name: '열탕', low: 42, high: 44 }, { name: '냉탕', low: 16, high: 20 }];

/** 탕마다 온도, 농도, 맑은지를 잰다. 맞지 않으면 그 탕만 닫고 다시 재서 연다. */
export function BathWater({ thumb = false, tubs = TUBS, weak = 0.2, strong = 1, wait = 30 }: P & { tubs?: BathTub[]; /** 소독약 농도의 아래와 위(mg/L) */ weak?: number; strong?: number; /** 고친 뒤 기다리는 분 */ wait?: number } = {}) {
  const good = (t: BathTub): BathTub => ({ ...t, temp: t.low + 1, chlor: 0.4, clear: true });
  const one = (p: Partial<BathTub>) => tubs.map((t, i) => (i ? t : { ...good(t), ...p }));
  const { v, go, demo, send, title } = useDesk(() => ({ tubs, temp: undefined as number | undefined, chlor: 0.4, clear: undefined as boolean | undefined, saved: false }), (s) => (({ hot: { tubs: one({ temp: tubs[0].high + 3 }) }, strong: { tubs: one({ chlor: 1.4 }) }, weak: { tubs: one({ chlor: 0.1 }) }, cloudy: { tubs: one({ clear: false }) }, shut: { tubs: one({ clear: false, state: 'shut' }) }, waiting: { tubs: one({ chlor: 1.4, state: 'wait' }) }, all: { tubs: tubs.map(good) }, failed: { tubs: tubs.map(good) }, saved: { tubs: tubs.map(good), saved: true } }) as Record<string, object>)[s] ?? {});
  const wrong = (t: BathTub) => (t.temp === undefined || t.chlor === undefined ? '' : t.clear === false ? 'cloudy' : t.temp > t.high ? 'hot' : t.temp < t.low ? 'cold' : t.chlor > strong ? 'strong' : t.chlor < weak ? 'weak' : '');
  const bad = v.tubs.find((t) => wrong(t) && !t.state), shut = v.tubs.find((t) => t.state === 'shut'), blank = v.tubs.find((t) => t.temp === undefined), waiting = v.tubs.find((t) => t.state === 'wait');
  const now = bad ?? shut ?? blank ?? waiting, kind = v.saved ? 'saved' : bad ? 'bad' : shut ? 'fix' : blank ? 'read' : waiting ? 'wait' : 'all', why = now ? wrong(now) : '';
  const say = { bad: `${now?.name}에서 나오게 해요`, fix: { cloudy: '물을 갈아요', hot: '찬물을 더해요', cold: '더운물을 더해요', strong: '물을 더해요', weak: '사람이 없을 때 약을 넣어요', '': '' }[why] ?? '', read: `${josa(now?.name ?? '', '을/를')} 재요`, wait: '기다렸다가 다시 재요', all: '모든 탕이 폭 안이에요', saved: '적었어요' }[kind];
  const sub = { bad: { cloudy: '물이 흐려요', hot: `${now?.temp}도라 데일 수 있어요`, cold: `${now?.temp}도예요. 정한 폭보다 차가워요`, strong: `소독약이 ${now?.chlor}이에요. 정한 것보다 진해요`, weak: `소독약이 ${now?.chlor}이에요. 정한 것보다 약해요`, '': '' }[why] ?? '', fix: why === 'cloudy' ? '흐린 물에 약을 더 넣지 않아요' : why === 'weak' || why === 'strong' ? '다른 약으로 맞추지 않아요. 다른 세제와 섞지 않아요' : `${now?.name}은 닫혀 있어요`, read: '손을 넣어 본 느낌으로 적지 않아요', wait: `${now?.name}은 ${wait}분 뒤에 다시 재요. 그때까지 닫아 둬요`, all: '잰 숫자는 고쳐 적지 않고 아래에 더해요', saved: '다음에 잴 때까지 이대로 둬요' }[kind];
  const set = (p: Partial<BathTub>) => v.tubs.map((t) => (t === now ? { ...t, ...p } : t));
  const word = (t: BathTub) => (t.state === 'shut' ? '닫음' : t.state === 'wait' ? '닫고 기다림' : t.temp === undefined ? '아직 안 잼' : wrong(t) ? '안 맞음' : '폭 안');
  return (
    <States demo={demo} thumb={thumb} more={{ hot: '너무 뜨거움', strong: '약이 진함', weak: '약이 약함', cloudy: '물이 흐림', shut: '닫고 고치기', waiting: '기다리기', all: '모두 잼', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`탕 ${v.tubs.length}곳, 잰 곳 ${v.tubs.filter((t) => t.temp !== undefined).length}곳`} title={say} sub={sub} big={kind === 'bad'} />
        <Off demo={demo} text="잰 숫자는 이 기기에 남겨요. 이어지면 보내요." />
        <ul className="bh-tubs">{v.tubs.map((t) => <li key={t.name} data-k={t.state ? 'shut' : wrong(t) ? 'bad' : t.temp === undefined ? undefined : 'ok'} data-now={t === now ? '' : undefined}><b>{t.name}</b><small>{word(t)}</small><span>{t.temp === undefined ? `${t.low}~${t.high}도` : `${t.temp}도`}</span><span>{t.chlor === undefined ? `약 ${weak}~${strong}` : `약 ${t.chlor}`}</span><span>{t.clear === undefined ? '맑은지' : t.clear ? '맑음' : '흐림'}</span></li>)}</ul>
        {!thumb && kind === 'read' && now && <><Count name={`온도(${now.low}~${now.high}도)`} n={v.temp ?? now.low + 1} max={60} unit="도" thumb={thumb} onSet={(temp) => go({ temp }, false)} /><Count name="소독약(mg/L)" n={v.chlor} max={3} step={0.1} unit="" thumb={thumb} onSet={(chlor) => go({ chlor }, false)} /><Chips legend="바닥이 보이나요?" all={['맑아요', '흐려요']} on={v.clear === undefined ? [] : [v.clear ? '맑아요' : '흐려요']} onPick={(c) => go({ clear: c === '맑아요' }, false)} /><Btn main off={v.clear === undefined} onClick={() => { go({ tubs: set({ temp: v.temp ?? now.low + 1, chlor: v.chlor, clear: v.clear, state: undefined }), temp: undefined, chlor: 0.4, clear: undefined }); }}>잰 것 적기</Btn></>}
        {!thumb && kind === 'bad' && <Btn main onClick={() => go({ tubs: set({ state: 'shut' }) })}>모두 나왔어요. 닫았어요</Btn>}
        {!thumb && kind === 'fix' && <Btn main onClick={() => go({ tubs: set({ state: 'wait' }) })}>{why === 'cloudy' ? '물을 갈았어요' : why === 'weak' ? '넣었어요' : '더했어요'}</Btn>}
        {!thumb && kind === 'wait' && now && <Btn onClick={() => go({ tubs: set({ temp: undefined, chlor: undefined, clear: undefined, state: undefined }), temp: undefined, chlor: 0.4, clear: undefined })}>{`${wait}분이 지났어요. 다시 재기`}</Btn>}
        {!thumb && kind === 'all' && <><Fail on={send.failed}>적지 못했어요. 잰 숫자는 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label="잰 때와 함께 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ saved: true }))} /></>}
        {!thumb && kind === 'saved' && <Btn onClick={() => go({ tubs: tubs.map(({ name, low, high }) => ({ name, low, high })), temp: undefined, chlor: 0.4, clear: undefined, saved: false })}>처음으로</Btn>}
        <Hush thumb={thumb}>{kind === 'bad' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 탕에서 쓰러진 사람 ── */

type FaintStep = 'water' | 'answer' | 'breath' | 'press' | 'aed' | 'side' | 'cool' | 'given' | 'saved';

/** 물 밖, 대답, 숨 차례. 모르면 숨이 없는 것으로 보고 가슴을 누른다. */
export function BathFaint({ thumb = false, beat = '100번에서 120번' }: P & { /** 한 분에 누르는 빠르기 */ beat?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'water' as FaintStep, called: false }), (s) => (({ answer: { step: 'answer' }, breath: { step: 'breath' }, press: { step: 'press' }, aed: { step: 'aed', called: true }, side: { step: 'side' }, cool: { step: 'cool' }, given: { step: 'given', called: true }, failed: { step: 'given', called: true }, saved: { step: 'saved', called: true } }) as Record<string, object>)[s] ?? {});
  const say = { water: '얼굴을 물 밖으로 내요', answer: '부르면 대답하나요?', breath: '숨을 쉬나요?', press: '가슴을 눌러요', aed: '물기를 닦고 붙여요', side: '옆으로 눕혀요', cool: '시원한 데서 쉬게 해요', given: '본 것과 때를 적어요', saved: '적었어요' }[v.step];
  const sub = { water: '혼자 못 들면 얼굴부터 받치고 사람을 불러요', answer: '바닥에 눕히고 어깨를 두드려요', breath: '열을 셀 동안 가슴이 오르내리는지 봐요', press: `한 분에 ${beat}. 배웠으면 숨 불어 넣기도 해요. 못 하면 누르기만 해요`, aed: '붙이는 동안에도 다른 사람이 계속 눌러요', side: '숨이 멎는지 곁에서 계속 봐요', cool: '깨어났어도 탕에 다시 들어가지 않고 병원에서 보게 해요', given: '왜 쓰러졌는지는 짐작해서 적지 않아요', saved: '구급대에 넘겼어요' }[v.step];
  const at = ['water', 'answer', 'breath', 'press'].indexOf(v.step === 'aed' ? 'press' : v.step === 'side' ? 'breath' : v.step);
  const urgent = ['breath', 'press', 'aed', 'side'].includes(v.step), pose = v.step === 'water' ? 'water' : v.step === 'press' || v.step === 'aed' ? 'press' : v.step === 'side' ? 'side' : v.step === 'cool' ? 'sit' : 'lie';
  const again = () => go({ step: 'water', called: false });
  return (
    <States demo={demo} thumb={thumb} more={{ answer: '물 밖', breath: '대답 없음', press: '숨 없음', aed: '충격기', side: '숨은 쉼', cool: '깨어남', given: '구급대에 넘김', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.called ? '119에 전화함' : '탕에서 사람이 쓰러졌어요'} title={say} sub={sub} big={!['given', 'saved', 'cool'].includes(v.step)} />
        <Off demo={demo} text="전화는 걸 수 있어요. 적은 것은 이어지면 보내요." />
        {!['given', 'saved'].includes(v.step) && <svg className="gy-pic pr-pic bh-man" viewBox="0 0 420 150" role="img" aria-label={{ water: '물속에 얼굴이 있는 사람', lie: '바닥에 바로 누운 사람', press: '누운 사람의 가슴을 누름', side: '옆으로 누운 사람', sit: '앉은 사람' }[pose]}>
          {pose === 'water' ? <><path className="bh-tubline" d="M40 40V128H380V40" /><path className="bh-pool" d="M43 66Q85 56 127 66T211 66T295 66T377 66V125H43Z" /><circle className="bh-head" cx="158" cy="92" r="17" /><path className="bh-body" d="M180 94H290" /><path className="bh-arrow" d="M158 62V18M144 32L158 18L172 32" /></> : <path className="bh-tubline" d="M30 132H390" />}
          {pose === 'lie' && <><circle className="bh-head" cx="110" cy="106" r="17" /><path className="bh-body" d="M134 110H310" /></>}
          {pose === 'press' && <><circle className="bh-head" cx="110" cy="106" r="17" /><path className="bh-body" d="M134 110H310" /><path className="bh-help" d="M186 98V50L240 40L262 108" /><circle className="bh-helphead" cx="200" cy="26" r="15" /><path className="bh-arrow" d="M160 40V88M148 76L160 88L172 76" /></>}
          {pose === 'side' && <><circle className="bh-head" cx="110" cy="108" r="17" /><path className="bh-body" d="M134 112H216L252 86L280 114H318M168 110L150 88" /></>}
          {pose === 'sit' && <><circle className="bh-head" cx="196" cy="42" r="17" /><path className="bh-body" d="M196 68V112H262V126" /><path className="bh-help" d="M174 70V128" /></>}
        </svg>}
        {at >= 0 && <ol className="bh-steps" aria-label="차례">{['물 밖', '대답', '숨', '누르기'].map((x, i) => <li key={x} aria-current={i === at ? 'step' : undefined} data-done={i < at ? '' : undefined}>{x}</li>)}</ol>}
        {!thumb && v.step === 'water' && <Btn main onClick={() => go({ step: 'answer' })}>물 밖으로 옮겼어요</Btn>}
        {!thumb && v.step === 'answer' && <div className="gy-two"><Btn main onClick={() => go({ step: 'breath' })}>대답이 없어요</Btn><Btn onClick={() => go({ step: 'cool' })}>대답해요</Btn></div>}
        {!thumb && v.step === 'breath' && <div className="gy-two"><Btn main onClick={() => go({ step: 'press' })}>안 쉬어요</Btn><Btn onClick={() => go({ step: 'press' })}>모르겠어요</Btn><Btn onClick={() => go({ step: 'side' })}>숨을 쉬어요</Btn></div>}
        {urgent && (v.called ? <Line icon="info">119와 이어진 전화를 끊지 않아요.</Line> : <><Call no="119" thumb={thumb} />{!thumb && <Btn onClick={() => go({ called: true }, false)}>다른 사람이 전화했어요</Btn>}</>)}
        {!thumb && v.step === 'press' && <Btn main onClick={() => go({ step: 'aed' })}>심장충격기가 왔어요</Btn>}
        {!thumb && v.step === 'aed' && <Btn onClick={() => go({ step: 'press' })}>붙였어요. 다시 누르기</Btn>}
        {!thumb && v.step === 'side' && <Btn main onClick={() => go({ step: 'press' })}>숨이 멎었어요</Btn>}
        {v.step === 'cool' && <Line icon="info">깨어 있으면 물을 조금씩 마시게 해요.</Line>}
        {!thumb && ['press', 'aed', 'side', 'cool'].includes(v.step) && <Btn onClick={() => go({ step: 'given', called: v.step !== 'cool' || v.called })}>{v.step === 'cool' ? '함께 온 사람에게 맡겼어요' : '구급대가 왔어요'}</Btn>}
        {!thumb && v.step === 'cool' && <Btn onClick={() => go({ step: 'breath' })}>다시 대답이 없어요</Btn>}
        {urgent && <p className="wc-muted">몸을 수건으로 가리고 둘레 사람을 물러나게 해요.</p>}
        {!thumb && v.step === 'given' && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="본 것과 때 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'saved' }))} /></>}
        {!thumb && v.step === 'saved' && <Btn onClick={again}>처음으로</Btn>}
        <Hush thumb={thumb}>{urgent || v.step === 'water' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 밤에 온 청소년 ── */

type NightStep = 'age' | 'with' | 'call' | 'in' | 'wait' | 'afraid' | 'gone';

/** 제한 시간에는 보호자나 동의서를 본다. 안 되면 내보내지 않고 기다릴 곳을 준다. */
export function NightStay({ thumb = false, now = 22.7, from = 22, to = 5, age = 19, phone = '끝자리 0387' }: P & { /** 지금 때(시) */ now?: number; from?: number; to?: number; /** 이 나이 미만을 본다(만) */ age?: number; phone?: string } = {}) {
  const night = (h: number) => (from > to ? h >= from || h < to : h >= from && h < to);
  const { v, go, demo, title } = useDesk(() => ({ step: 'age' as NightStep, now, why: '', no: '' }), (s) => (({ day: { now: 16 }, with: { step: 'with' }, call: { step: 'call' }, inside: { step: 'in', why: '보호자가 전화로 맞다고 했어요' }, wait: { step: 'wait', no: '받지 않았어요' }, afraid: { step: 'afraid' }, gone: { step: 'gone' } }) as Record<string, object>)[s] ?? {});
  const limited = night(v.now), kind = limited ? v.step : 'day', clock = (h: number) => `${Math.floor(h)}시${Math.round((h % 1) * 60) ? ` ${Math.round((h % 1) * 60)}분` : ''}`;
  const say = { day: '지금은 들어올 수 있어요', age: '신분증으로 나이를 봐요', with: '보호자와 함께 왔나요?', call: '적힌 보호자에게 전화해요', in: '들어와도 돼요', wait: '밝은 데서 함께 기다려요', afraid: '먼저 도움받을 곳에 걸어요', gone: '보호자와 함께 갔어요' }[kind];
  const sub = { day: `${from}시부터는 보호자나 동의서가 있어야 해요. 미리 알려요`, age: '생김새로 어림하지 않아요. 다른 손님 앞에서 나이를 말하지 않아요', with: '왜 왔는지 캐묻지 않아요', call: `${phone}. 전화는 직원이 걸어요`, in: v.why, wait: `${v.no ? `보호자가 전화를 ${v.no}. ` : ''}밖으로 그냥 내보내지 않아요`, afraid: '보호자에게 바로 걸지 않아요. 곁에 있어요', gone: '이름과 신분증 사진은 남기지 않아요' }[kind];
  const zone = from > to ? [[from, 24], [0, to]] : [[from, to]];
  return (
    <States demo={demo} thumb={thumb} more={{ day: '낮', with: '19살 미만', call: '동의서 있음', inside: '들어감', wait: '전화 안 받음', afraid: '집이 무서움', gone: '보호자가 옴' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`지금 ${clock(v.now)}`} title={say} sub={sub} big={kind === 'afraid'} />
        <Off demo={demo} text="묻는 차례는 그대로 볼 수 있어요. 전화는 걸 수 있어요." />
        <div className="bh-clock" role="img" aria-label={`${from}시부터 ${to}시까지 보호자나 동의서가 있어야 함. 지금 ${clock(v.now)}`}><span className="bh-day">{zone.map(([a, b]) => <i key={a} style={{ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%` }} />)}<em style={{ left: `${(v.now / 24) * 100}%` }} /></span><span className="bh-hours"><small>0시</small><small>12시</small><small>24시</small></span></div>
        {!thumb && kind === 'age' && <><Btn main onClick={() => go({ step: 'with' })}>{`${age}살이 안 됐어요`}</Btn><div className="gy-two"><Btn onClick={() => go({ step: 'in', why: `신분증으로 ${age}살이 넘은 것을 봤어요` })}>{`${age}살이 넘었어요`}</Btn><Btn onClick={() => go({ step: 'with' })}>신분증이 없어요</Btn></div></>}
        {!thumb && kind === 'with' && <><Btn main onClick={() => go({ step: 'in', why: '보호자와 함께 있어요' })}>보호자와 함께 왔어요</Btn><div className="gy-two"><Btn onClick={() => go({ step: 'call', no: '' })}>동의서가 있어요</Btn><Btn onClick={() => go({ step: 'wait', no: '' })}>둘 다 없어요</Btn></div></>}
        {!thumb && kind === 'call' && <><Btn main onClick={() => go({ step: 'in', why: '보호자가 전화로 맞다고 했어요' })}>맞다고 했어요</Btn><div className="gy-two"><Btn onClick={() => go({ step: 'wait', no: '' })}>안 된다고 했어요</Btn><Btn onClick={() => go({ step: 'wait', no: '받지 않았어요' })}>안 받아요</Btn></div></>}
        {kind === 'afraid' && <><Call no="1388" name="청소년전화" thumb={thumb} /><Call no="112" thumb={thumb} calm /></>}
        {!thumb && kind === 'wait' && <Btn main onClick={() => go({ step: 'gone' })}>보호자가 데리러 왔어요</Btn>}
        {!thumb && ['with', 'call', 'wait'].includes(kind) && <Btn onClick={() => go({ step: 'afraid' })}>무섭대요. 다친 데가 보여요</Btn>}
        {!thumb && ['in', 'gone', 'afraid', 'day'].includes(kind) && <Btn onClick={() => go({ step: 'age', why: '', no: '' })}>다음 손님</Btn>}
        <Hush thumb={thumb}>{kind === 'afraid' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 아이 탕 고르기 ── */

/** 태어난 달로 달수를 센다. 넘은 아이는 성별이 같은 탕으로, 함께 갈 어른이 없으면 가족 욕실부터. */
export function BathSide({ thumb = false, today = [2027, 1], limit = 48, near = 3, room = '가족 욕실' }: P & { /** 오늘의 해와 달 */ today?: [number, number]; /** 이 달수부터 나눈다 */ limit?: number; /** 이만큼 남으면 미리 알린다 */ near?: number; room?: string } = {}) {
  const born = (n: number): [number, number] => { const t = today[0] * 12 + today[1] - 1 - n; return [Math.floor(t / 12), (t % 12) + 1]; };
  const { v, go, demo, title } = useDesk(() => ({ y: 0, m: 0, unsure: false, kid: '', adult: '여탕', step: 'ask' as 'ask' | 'with' | 'alone' | 'done' }), (s) => { const at = (n: number) => { const [y, m] = born(n); return { y, m }; }; return (({ young: { ...at(30), kid: '남자아이' }, near: { ...at(limit - 2), kid: '남자아이' }, over: { ...at(62), kid: '남자아이' }, same: { ...at(62), kid: '여자아이' }, alone: { ...at(62), kid: '남자아이', step: 'alone' }, unsure: { unsure: true, kid: '남자아이' }, done: { ...at(62), kid: '남자아이', step: 'done' } }) as Record<string, object>)[s] ?? {}; });
  const n = v.y && v.m ? (today[0] - v.y) * 12 + today[1] - v.m : -1, known = n >= 0 || v.unsure, over = v.unsure || n >= limit, side = v.kid === '남자아이' ? '남탕' : '여탕', same = side === v.adult;
  const kind = v.step === 'done' ? 'done' : !known || !v.kid ? 'ask' : v.step === 'alone' ? 'alone' : same || !over ? 'go' : v.step === 'with' ? 'with' : 'over';
  const say = { ask: '아이가 태어난 달을 물어요', go: `어른과 함께 ${josa(v.adult, '으로/로')} 가요`, over: `${josa(side, '으로/로')} 가야 해요`, with: `어른과 함께 ${josa(side, '으로/로')} 가요`, alone: `${josa(room, '을/를')} 먼저 알려요`, done: '안내했어요' }[kind];
  const sub = { ask: '키나 몸집으로 어림하지 않아요', go: same ? '아이와 어른이 같은 탕이에요' : n >= limit - near ? `${limit - n}달 뒤부터는 ${josa(side, '으로/로')} 가요. 미리 알려요` : `${n}개월이에요. ${limit}개월부터 나눠요`, over: v.unsure ? '태어난 달을 모르면 넘은 것으로 봐요' : `${n}개월이에요. ${limit}개월부터 나눠요`, with: '물 깊이와 미끄러운 데를 함께 봐요', alone: '아이 혼자 탕에 보내지 않아요', done: '아이의 나이는 남기지 않아요' }[kind];
  const years = Array.from({ length: 8 }, (_, i) => today[0] - i), at = (k: number) => `${Math.min(100, (k / 84) * 100)}%`;
  return (
    <States demo={demo} thumb={thumb} more={{ young: '30개월', near: '곧 넘음', over: '넘음', same: '어른과 같은 탕', alone: '함께 갈 어른 없음', unsure: '모름', done: '안내함' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`함께 온 어른은 ${v.adult}`} title={say} sub={sub} big={kind === 'over'} />
        <Off demo={demo} text="달수는 이 기기에서 세요." />
        <div className="bh-age" role="img" aria-label={n >= 0 ? `${n}개월. ${limit}개월부터 나눔` : `${limit}개월부터 나눔`}><span className="bh-day"><i style={{ left: at(limit), right: 0 }} />{n >= 0 && <em style={{ left: at(n) }} />}</span><span className="bh-hours"><small>태어남</small><small style={{ position: 'absolute', left: at(limit) }}>{`${limit}개월`}</small></span></div>
        {!thumb && ['ask', 'go', 'over'].includes(kind) && <><Chips legend="아이" all={['남자아이', '여자아이']} on={[v.kid]} onPick={(kid) => go({ kid, step: 'ask' }, false)} /><Chips legend="함께 온 어른" all={['여탕', '남탕']} on={[v.adult]} onPick={(adult) => go({ adult, step: 'ask' }, false)} />
          <div className="bh-born"><label>태어난 해<select value={v.y} onChange={(e) => go({ y: Number(e.target.value), unsure: false, step: 'ask' }, false)}><option value={0}>고르기</option>{years.map((y) => <option key={y} value={y}>{`${y}년`}</option>)}</select></label><label>태어난 달<select value={v.m} onChange={(e) => go({ m: Number(e.target.value), unsure: false, step: 'ask' }, false)}><option value={0}>고르기</option>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{`${i + 1}월`}</option>)}</select></label></div></>}
        {!thumb && kind === 'ask' && <Btn onClick={() => go({ unsure: true, y: 0, m: 0 })}>태어난 달을 몰라요</Btn>}
        {!thumb && kind === 'over' && <><Btn main onClick={() => go({ step: 'with' })}>{`${side}에 함께 갈 어른이 있어요`}</Btn><Btn onClick={() => go({ step: 'alone' })}>함께 갈 어른이 없어요</Btn></>}
        {kind === 'alone' && <Kv rows={[['먼저', room], ['없으면', '혼자 쓰는 샤워실'], ['하지 않는 일', '직원이 아이를 씻겨 주기']]} />}
        {!thumb && ['go', 'with', 'alone'].includes(kind) && <Btn main onClick={() => go({ step: 'done' })}>안내했어요</Btn>}
        {!thumb && ['with', 'alone', 'done'].includes(kind) && <Btn onClick={() => go({ y: 0, m: 0, unsure: false, kid: '', adult: '여탕', step: 'ask' })}>처음으로</Btn>}
        <p className="wc-muted">도움이 필요한 어른과 아이에게는 나이와 상관없이 가족 욕실을 알려요.</p>
        <Hush thumb={thumb}>{kind === 'over' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 열쇠 잃은 장 열기 ── */

type LockStep = 'tell' | 'who' | 'look' | 'match' | 'differ' | 'gone' | 'end';

/** 안에 든 것을 먼저 듣고 두 사람이 함께 연다. 다르면 다시 잠근다. */
export function LockerOpen({ thumb = false, no = 64, spare = 71, need = 2, things = ['검은 가방', '회색 외투', '갈색 구두', '안경집', '우산', '책'], staff = ['김', '이'] }: P & { /** 열쇠를 잃은 장 */ no?: number; /** 새로 줄 장 */ spare?: number; /** 먼저 들을 물건 수 */ need?: number; things?: string[]; staff?: string[] } = {}) {
  const heard = things.slice(0, need);
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'tell' as LockStep, said: [] as string[], who: '', empty: false, blocked: false, saved: false }), (s) => (({ who: { step: 'who', said: heard }, look: { step: 'look', said: heard, who: staff[0] }, match: { step: 'match', said: heard, who: staff[0] }, differ: { step: 'differ', said: heard, who: staff[0] }, gone: { step: 'gone', said: heard, who: staff[0] }, end: { step: 'end', said: heard, who: staff[0], empty: true, blocked: true }, failed: { step: 'end', said: heard, who: staff[0], empty: true, blocked: true }, saved: { step: 'end', said: heard, who: staff[0], empty: true, blocked: true, saved: true } }) as Record<string, object>)[s] ?? {});
  const open = ['look', 'match', 'gone'].includes(v.step), miss = need - v.said.length;
  const say = { tell: '안에 무엇이 있나요?', who: '함께 볼 사람을 불러요', look: '말한 것이 있나요?', match: '물건을 다 꺼내요', differ: '다시 잠갔어요', gone: '있는 그대로 적어요', end: v.saved ? '적었어요' : `${spare}번 장을 줘요` }[v.step];
  const sub = { tell: `손님이 먼저 말해요. ${need}가지를 들어요`, who: '혼자 열지 않아요', look: '말한 것만 찾아봐요. 다른 물건은 뒤지지 않아요', match: `잃은 ${no}번 열쇠는 막아요`, differ: '번호를 잘못 알았을 수 있어요. 들어온 때를 함께 봐요', gone: '물어 준다거나 아니라고 말하지 않아요', end: `${no}번은 열쇠를 바꿀 때까지 비워 둬요` }[v.step];
  const again = () => go({ step: 'tell', said: [], who: '', empty: false, blocked: false, saved: false });
  return (
    <States demo={demo} thumb={thumb} more={{ who: '다 들음', look: '함께 엶', match: '맞음', differ: '다름', gone: '없어진 물건', end: '새 장', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${no}번 장, 열쇠를 잃음`} title={say} sub={sub} big={v.step === 'differ'} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요. 이어지면 열쇠를 막아요." />
        <div className="bh-wall" role="img" aria-label={`${no}번 장 ${open ? '열림' : '잠김'}${v.blocked ? ', 열쇠 막음' : ''}${v.step === 'end' ? `. ${spare}번 장 새로 줌` : ''}`}>{[no - 1, no, no + 1, spare].map((x) => <span key={x} data-k={x === no ? (open ? 'open' : v.blocked ? 'off' : 'now') : x === spare && v.step === 'end' ? 'new' : undefined}><b>{x}</b><small>{x === no ? (open ? '열림' : v.blocked ? '막음' : '잠김') : x === spare && v.step === 'end' ? '새 장' : ''}</small></span>)}</div>
        {!thumb && v.step === 'tell' && <><Chips legend="손님이 말한 것" all={things} on={v.said} onPick={(x) => go({ said: flip(v.said, x) }, false)} /><Btn main off={miss > 0} onClick={() => go({ step: 'who' })}>{miss > 0 ? `${miss}가지 더 들어요` : '들었어요'}</Btn></>}
        {!['tell', 'end'].includes(v.step) && <Kv rows={[['먼저 말한 것', v.said.join(', ')], ...(v.who ? [['함께 본 사람', `${v.who} 직원`] as [string, ReactNode]] : [])]} />}
        {!thumb && v.step === 'who' && <Chips legend="함께 볼 직원" all={staff.map((s) => `${s} 직원`)} on={[]} onPick={(s) => go({ who: s.split(' ')[0], step: 'look' })} />}
        {!thumb && v.step === 'look' && <div className="gy-two"><Btn main onClick={() => go({ step: 'match' })}>말한 것이 있어요</Btn><Btn onClick={() => go({ step: 'differ', who: v.who })}>달라요. 잠그기</Btn></div>}
        {!thumb && v.step === 'match' && <><Check on={v.empty} onFlip={() => go({ empty: !v.empty }, false)} title="장이 비었어요" note="손님이 안을 한 번 더 봐요" /><Check on={v.blocked} onFlip={() => go({ blocked: !v.blocked }, false)} title="잃은 열쇠를 막았어요" note="누가 주워도 열리지 않아요" /><Btn main off={!v.empty || !v.blocked} onClick={() => go({ step: 'end' })}>새 열쇠 주기</Btn><Btn onClick={() => go({ step: 'gone' })}>없어진 물건이 있대요</Btn></>}
        {v.step === 'gone' && <Call no="112" thumb={thumb} />}
        {!thumb && v.step === 'gone' && <Btn onClick={() => go({ step: 'match' })}>손님 말을 그대로 적었어요</Btn>}
        {!thumb && v.step === 'end' && !v.saved && <><Fail on={send.failed}>적지 못했어요. 새 장은 그대로 써요</Fail><Go send={send} demo={keep(demo)} label="연 때와 두 사람 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ saved: true }))} /></>}
        {!thumb && (v.step === 'differ' || v.saved) && <Btn onClick={again}>{v.saved ? '처음으로' : '번호부터 다시 묻기'}</Btn>}
        <p className="wc-muted">귀중품은 들어올 때 카운터에 맡기라고 미리 알려요.</p>
        <Hush thumb={thumb}>{v.step === 'differ' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 때밀이 차례 ── */

export type ScrubBed = { no: number; state: 'dirty' | 'clean' | 'busy'; guest?: number; /** 밀지 않을 자리 */ skip?: string[] };
const BEDS: ScrubBed[] = [{ no: 1, state: 'busy', guest: 14 }, { no: 2, state: 'dirty' }];
type ScrubStep = 'beds' | 'ask' | 'no' | 'busy' | 'stop' | 'blood' | 'sit';

/** 닦은 침대에만 다음 손님을 부른다. 아프면 까닭을 묻기 전에 멈춘다. */
export function ScrubTurn({ thumb = false, beds = BEDS, line = [52, 37], skips = ['상처', '햇볕에 탄 데', '붉거나 가려운 데', '피가 잘 안 멎는 약'] }: P & { beds?: ScrubBed[]; /** 기다리는 손님의 장 번호 */ line?: number[]; skips?: string[] } = {}) {
  const ready = beds.map((b) => (b.state === 'dirty' ? { ...b, state: 'clean' as const } : b)), busy = beds.find((b) => b.state === 'busy')?.no ?? 1;
  const { v, go, demo, title } = useDesk(() => ({ step: 'beds' as ScrubStep, beds, line, sel: 0, wiped: false, towel: false, skip: [] as string[], soft: false }), (s) => (({ clean: { beds: ready }, ask: { step: 'ask', beds: ready }, no: { step: 'no', beds: ready }, going: { step: 'busy', sel: busy }, stop: { step: 'stop', sel: busy }, blood: { step: 'blood', sel: busy }, sit: { step: 'sit', sel: busy }, full: { beds: beds.map((b, i) => ({ ...b, state: 'busy' as const, guest: b.guest ?? 60 + i })) }, empty: { beds: beds.map(({ no }) => ({ no, state: 'clean' as const })), line: [] } }) as Record<string, object>)[s] ?? {});
  const dirty = v.beds.find((b) => b.state === 'dirty'), clean = v.beds.find((b) => b.state === 'clean'), next = v.line[0], me = v.beds.find((b) => b.no === v.sel);
  const kind = v.step !== 'beds' ? v.step : dirty ? 'dirty' : clean && next ? 'call' : clean ? 'empty' : 'full', now = kind === 'dirty' ? dirty : ['call', 'ask'].includes(kind) ? clean : me;
  const say = { dirty: `${dirty?.no}번 침대를 닦아요`, call: `${next}번 손님을 불러요`, ask: '밀지 않을 데가 있나요?', no: '오늘은 밀지 않아요', busy: v.soft ? '더 약하게 밀어요' : '아픈지 물어보며 밀어요', stop: '바로 멈춰요', blood: '깨끗한 수건으로 눌러요', sit: '천천히 앉았다가 서게 해요', empty: '기다리는 손님이 없어요', full: '모든 침대를 쓰고 있어요' }[kind];
  const sub = { dirty: '때수건은 한 사람에게만 써요', call: `${clean?.no}번 침대가 준비됐어요`, ask: `${next}번 손님에게 물어요`, no: '낸 돈을 돌려줘요. 피부과에서 먼저 보게 해요', busy: `${me?.guest}번 손님${me?.skip?.length ? `. 밀지 않을 데: ${me.skip.join(', ')}` : '. 붉어지면 멈춰요'}`, stop: '까닭은 멈춘 다음에 물어요', blood: '쓴 때수건은 버리고 침대를 다시 닦아요', sit: '바닥의 물기를 먼저 닦아요', empty: '침대는 닦아 둔 그대로 둬요', full: '먼저 끝나는 침대를 기다려요' }[kind];
  const set = (no: number | undefined, p: Partial<ScrubBed>) => v.beds.map((b) => (b.no === no ? { ...b, ...p } : b));
  const free = (step: ScrubStep = 'beds') => go({ step, beds: set(me?.no, { state: 'dirty', guest: undefined, skip: undefined }), sel: 0, soft: false, wiped: false, towel: false });
  return (
    <States demo={demo} thumb={thumb} more={{ clean: '침대 준비됨', ask: '묻기', no: '오늘은 안 됨', going: '미는 중', stop: '아픔', blood: '피가 남', sit: '끝남', full: '모두 씀', empty: '손님 없음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`침대 ${v.beds.length}개, 기다리는 손님 ${v.line.length}명`} title={say} sub={sub} big={kind === 'stop' || kind === 'blood'} />
        <Off demo={demo} text="차례는 이 기기에서 그대로 봐요." />
        <div className="bh-beds" role="group" aria-label="침대">{v.beds.map((b) => <button key={b.no} data-k={b.state} data-now={b === now ? '' : undefined} aria-pressed={v.sel === b.no} disabled={b.state !== 'busy' || !['beds', 'busy'].includes(v.step)} tabIndex={thumb ? -1 : undefined} onClick={() => go(v.sel === b.no ? { sel: 0, step: 'beds' } : { sel: b.no, step: 'busy', soft: false })}><i aria-hidden="true" /><b>{`${b.no}번 침대`}</b><small>{b.state === 'busy' ? `${b.guest}번 손님` : b.state === 'clean' ? '닦음' : '닦기 전'}</small></button>)}</div>
        {!thumb && kind === 'dirty' && <><Check on={v.wiped} onFlip={() => go({ wiped: !v.wiped }, false)} title="침대를 씻고 소독했어요" note="머리 대는 데까지" /><Check on={v.towel} onFlip={() => go({ towel: !v.towel }, false)} title="새 때수건을 꺼냈어요" note="앞 손님 것은 버렸어요" /><Btn main off={!v.wiped || !v.towel} onClick={() => go({ beds: set(dirty?.no, { state: 'clean' }), wiped: false, towel: false })}>준비됐어요</Btn></>}
        {!thumb && kind === 'call' && <Btn main onClick={() => go({ step: 'ask', skip: [] })}>왔어요</Btn>}
        {!thumb && kind === 'ask' && <><Chips legend="밀지 않을 데와 약" all={skips} on={v.skip} onPick={(x) => go({ skip: flip(v.skip, x) }, false)} /><Btn main onClick={() => go({ step: 'busy', sel: clean?.no ?? 0, beds: set(clean?.no, { state: 'busy', guest: next, skip: v.skip }), line: v.line.slice(1), skip: [], soft: v.skip.length > 0 })}>{v.skip.length ? '그 자리는 빼고 약하게 밀기' : '없대요. 약하게 시작하기'}</Btn><Btn onClick={() => go({ step: 'no' })}>온몸에 번졌거나 모르겠대요</Btn></>}
        {!thumb && kind === 'no' && <Btn main onClick={() => go({ step: 'beds', line: v.line.slice(1), skip: [] })}>돌려줬어요</Btn>}
        {!thumb && kind === 'busy' && <><Btn main onClick={() => go({ step: 'stop' })}>아프대요</Btn><div className="gy-two"><Btn onClick={() => go({ step: 'blood' })}>피가 나요</Btn><Btn onClick={() => go({ step: 'sit' })}>다 밀었어요</Btn></div></>}
        {!thumb && kind === 'stop' && <div className="gy-two"><Btn main onClick={() => go({ step: 'sit' })}>그만하기</Btn><Btn onClick={() => go({ step: 'busy', soft: true })}>괜찮대요. 더 약하게</Btn></div>}
        {!thumb && kind === 'blood' && <Btn main onClick={() => go({ step: 'sit' })}>멎었어요. 그만하기</Btn>}
        {!thumb && kind === 'sit' && <Btn main onClick={() => free()}>일어나서 나갔어요</Btn>}
        {v.line.length > 0 && kind !== 'ask' && <ol className="gs-list" aria-label="기다리는 손님">{v.line.map((n, i) => <li key={n}><b>{`${n}번`}</b><span>{i ? `${i}명 뒤` : '다음 차례'}</span></li>)}</ol>}
        <Hush thumb={thumb}>{kind === 'stop' || kind === 'blood' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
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
import './golfrange.css';

/*
 * WSDS 1.65.0 골프 연습장 8종.
 * 가게와 사람, 공 수와 바람은 지어낸 예시다. 간격과 한도, 물음은 가게가 정하고 앱이 넘긴다.
 * 화면은 그물이나 채가 튼튼하다고 정하지 않고, 누구의 잘못인지 쓰지 않는다.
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

/* ── 타석 정해 주기 ── */

export type FitBay = { no: number; /** 왼손으로 정한 타석 */ left?: boolean; used?: boolean; /** 간격이 좁아 닫음 */ narrow?: boolean; /** 어른이 뒤에서 볼 수 있음 */ seen?: boolean };
const BAYS: FitBay[] = [{ no: 1, left: true }, { no: 2, used: true }, { no: 3, seen: true }, { no: 4, seen: true }, { no: 5, used: true }, { no: 6, narrow: true }, { no: 7, seen: true }, { no: 8 }];
const WHO = ['왼손으로 쳐요', '어린이예요', '처음이에요'] as const;

/** 물은 것에 맞는 타석 하나를 고르고 까닭을 말한다. 맞는 곳이 없으면 기다릴 시간을 말한다. */
export function BayFit({ thumb = false, bays = BAYS, wait = 12, gap = 2.5 }: P & { bays?: FitBay[]; /** 기다릴 시간(분) */ wait?: number; /** 타석 사이 거리(m) */ gap?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ bays, on: [] as string[], pick: 0, given: false }), (s) => (({ left: { on: [WHO[0]] }, noleft: { on: [WHO[0]], bays: bays.map((b) => (b.left ? { ...b, used: true } : b)) }, child: { on: [WHO[1]] }, first: { on: [WHO[2]] }, other: { on: [WHO[2]], pick: 4 }, none: { bays: bays.map((b) => ({ ...b, used: !b.narrow })) }, given: { on: [WHO[1]], given: true } }) as Record<string, object>)[s] ?? {});
  const [left, child, first] = WHO.map((w) => v.on.includes(w));
  const alone = (b: FitBay) => v.bays.every((x) => Math.abs(x.no - b.no) !== 1 || !x.used), free = v.bays.filter((b) => !b.used && !b.narrow);
  const lack = (b: FitBay) => [...(left && !b.left && !alone(b) ? ['왼손 타석이 아니고 옆에 사람이 있어요'] : []), ...(child && !b.seen ? ['어른이 뒤에서 보기 어려워요'] : []), ...(first && !alone(b) ? ['옆 타석에 사람이 있어요'] : [])];
  const fits = free.filter((b) => !lack(b).length).sort((a, b) => (left ? Number(!!b.left) - Number(!!a.left) : Number(!!a.left) - Number(!!b.left)));
  const p = free.find((b) => b.no === v.pick) ?? fits[0], miss = p ? lack(p) : [];
  const why = p && !miss.length ? [left ? (p.left ? '왼손 타석이에요' : '왼손 타석이 없어 두 옆이 빈 곳이에요') : '', child ? '어른이 뒤에서 볼 수 있어요' : '', first ? '두 옆이 비었어요' : ''].filter(Boolean).join('. ') || '비어 있고 간격이 넉넉해요' : miss.join('. ');
  const say = v.given && p ? `${p.no}번 타석을 줬어요` : p ? `${p.no}번 타석이에요` : '맞는 타석이 없어요';
  const sub = v.given ? '매트에는 치는 사람 한 명만 올라가요' : p ? why : `${wait}분쯤 기다리면 나와요. 아무 데나 주지 않아요`;
  return (
    <States demo={demo} thumb={thumb} more={{ left: '왼손', noleft: '왼손 타석이 없음', child: '어린이', first: '처음 온 사람', other: '다른 타석을 고름', none: '맞는 곳 없음', given: '줬음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`타석 ${v.bays.length}개, 빈 곳 ${free.length}개`} title={say} sub={sub} big={!!p} />
        <Off demo={demo} text="마지막으로 본 타석이에요. 눈으로 비었는지 보고 주세요." />
        {!thumb && !v.given && <Chips legend="손님에게 물어요" all={[...WHO]} on={v.on} onPick={(x) => go({ on: flip(v.on, x), pick: 0 }, false)} />}
        <ol className="gr-bays" aria-label="타석">{v.bays.map((b) => { const k = b === p ? 'pick' : b.narrow ? 'shut' : b.used ? 'used' : undefined, word = b.narrow ? '닫음' : b.used ? '쓰는 중' : b.left ? '왼손' : '빔', in_ = <><b>{b.no}</b><small>{word}</small></>; return <li key={b.no} data-k={k}>{thumb || v.given || b.used || b.narrow ? <span>{in_}</span> : <button aria-pressed={b === p} aria-label={`${b.no}번 타석, ${word}`} onClick={() => go({ pick: b.no }, false)}>{in_}</button>}</li>; })}</ol>
        {miss.length > 0 && !v.given && <Line icon="info" warn>손님이 고른 곳이에요. 달라지는 점을 말해 줘요.</Line>}
        {v.bays.some((b) => b.narrow) && !v.given && <Line icon="info">{`사이가 ${gap}m보다 좁은 타석은 닫아요.`}</Line>}
        {!thumb && !v.given && p && <Btn main onClick={() => go({ given: true })}>{`${p.no}번 타석 주기`}</Btn>}
        {!thumb && v.given && <Btn onClick={() => go({ given: false, on: [], pick: 0, bays: v.bays.map((b) => (b === p ? { ...b, used: true } : b)) })}>다음 손님</Btn>}
      </div>
    </States>
  );
}

/* ── 공 줍기 전에 멈추기 ── */

type ClearStep = 'idle' | 'call' | 'pick' | 'fly' | 'back' | 'open';

/** 타석을 하나씩 보고 모두 멈춰야 나간다. 나간 수와 들어온 수가 같아야 다시 친다. */
export function RangeClear({ thumb = false, count = 8, max = 4 }: P & { count?: number; /** 한 번에 나갈 수 있는 사람 */ max?: number } = {}) {
  const all = Array.from({ length: count }, (_, i) => i + 1);
  const { v, go, demo, title } = useDesk(() => ({ step: 'idle' as ClearStep, ok: [] as number[], out: 2, back: 0 }), (s) => (({ call: { step: 'call', ok: [1, 2, 3] }, last: { step: 'call', ok: all.filter((n) => n !== 5) }, ready: { step: 'call', ok: all }, pick: { step: 'pick', ok: all }, fly: { step: 'fly' }, short: { step: 'back', ok: all, back: 1 }, back: { step: 'back', ok: all, back: 2 }, open: { step: 'open' } }) as Record<string, object>)[s] ?? {});
  const rest = all.filter((n) => !v.ok.includes(n)), miss = v.out - v.back, live = v.step === 'idle' || v.step === 'open';
  const say = { idle: '지금은 나가지 않아요', call: rest.length ? `${rest.length}곳이 남았어요` : '모두 멈췄어요', pick: `${v.out}명이 밖에 있어요`, fly: '모두 들어와요', back: miss ? `${miss}명이 안 들어왔어요` : '모두 들어왔어요', open: '다시 쳐도 된다고 말했어요' }[v.step];
  const sub = { idle: '손님이 치고 있어요. 먼저 방송해요', call: rest.length ? `${rest.slice(0, 4).join(', ')}번${rest.length > 4 ? ' 들' : ''}을 눈으로 봐요. 빈 타석도 봐요` : '눈에 띄는 옷을 입고 나가요', pick: '줍는 차에 타도 아무도 치지 않아요', fly: '공이 날아왔어요. 나온 다음 처음부터 다시 멈춰요', back: miss ? '찾을 때까지 타석을 열지 않아요' : '나간 수와 들어온 수가 같아요', open: '다음에 나갈 때도 처음부터 다시 봐요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ call: '보는 중', last: '한 곳 남음', ready: '모두 멈춤', pick: '줍는 중', fly: '공이 날아옴', short: '한 명이 안 옴', back: '모두 들어옴', open: '다시 침' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="공 줍기" title={say} sub={sub} big={!live} />
        <Off demo={demo} text="멈춘 것은 화면이 아니라 눈으로 봐요. 그대로 할 수 있어요." />
        <div className="gr-field" data-k={v.step} role="img" aria-label={v.step === 'pick' || v.step === 'fly' ? `공 줍는 곳에 ${v.out}명` : v.step === 'back' && miss ? `공 줍는 곳에 ${miss}명 남음` : '공 줍는 곳에 사람이 없음'}>{Array.from({ length: ['pick', 'fly'].includes(v.step) ? v.out : v.step === 'back' ? miss : 0 }, (_, i) => <svg key={i} viewBox="0 0 24 40" width="30" height="50"><circle cx="12" cy="7" r="6" /><path d="M4 16H20V28H4ZM7 28V39M17 28V39" /></svg>)}<em>{v.step === 'pick' || v.step === 'fly' || (v.step === 'back' && miss) ? '' : '비었음'}</em></div>
        <ol className="gr-stops" aria-label="타석">{all.map((n) => { const ok = v.ok.includes(n) && !live; return <li key={n} data-ok={ok ? '' : undefined}>{!thumb && v.step === 'call' ? <button aria-pressed={ok} aria-label={`${n}번 타석 멈춤`} onClick={() => go({ ok: ok ? v.ok.filter((x) => x !== n) : [...v.ok, n] }, false)}><b>{n}</b><small>{ok ? '멈춤' : '볼 곳'}</small></button> : <span><b>{n}</b><small>{ok ? '멈춤' : live ? '침' : '볼 곳'}</small></span>}</li>; })}</ol>
        {v.step === 'call' && rest.length > 0 && <p className="bh-now">방송으로 말해요. “공을 주울게요. 채를 내려놓고 기다려 주세요.”</p>}
        {!thumb && live && <Btn main onClick={() => go({ step: 'call', ok: [], back: 0 })}>멈춰 달라고 방송하기</Btn>}
        {!thumb && v.step === 'call' && <><Count name="나가는 사람" n={v.out} min={1} max={max} unit="명" thumb={thumb} onSet={(out) => go({ out }, false)} /><Btn main off={rest.length > 0} onClick={() => go({ step: 'pick' })}>{`${v.out}명 나가기`}</Btn></>}
        {!thumb && v.step === 'pick' && <><button className="wc-btn is-danger tw-start dr-halt" onClick={() => go({ step: 'fly' })}>공이 날아왔어요</button><Btn onClick={() => go({ step: 'back', back: 0 })}>다 주웠어요. 들어온 수 세기</Btn></>}
        {!thumb && v.step === 'fly' && <Btn main onClick={() => go({ step: 'call', ok: [] })}>모두 나왔어요. 다시 멈추기</Btn>}
        {!thumb && v.step === 'back' && <><Count name="들어온 사람" n={v.back} max={v.out} unit="명" thumb={thumb} onSet={(back) => go({ back }, false)} /><Btn main off={miss > 0} onClick={() => go({ step: 'open', ok: [] })}>다시 쳐도 된다고 말하기</Btn></>}
        <Hush thumb={thumb}>{v.step === 'fly' || (v.step === 'call' && !rest.length) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 남은 공 보기 ── */

export type Balls = { ready: number; field: number; wash: number; cracked: number };
const BALLS: Balls = { ready: 1800, field: 700, wash: 300, cracked: 60 };

/** 줍고 씻는 시간을 빼서 언제 나갈지 앞서 알린다. */
export function BallCount({ thumb = false, balls = BALLS, total = 3000, rate = 40, lead = 25 }: P & { balls?: Balls; total?: number; /** 1분에 나가는 공 */ rate?: number; /** 줍고 씻는 시간(분) */ lead?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ ...balls, told: '', lost: false }), (s) => (({ soon: { ready: 960, field: 1540 }, low: { ready: 200, field: 2300 }, empty: { ready: 0, field: 2500 }, wash: { ready: 900, field: 0, wash: 1900 }, lost: { lost: true } }) as Record<string, object>)[s] ?? {});
  const left = Math.floor(v.ready / rate), until = left - lead, gone = total - v.ready - v.field - v.wash - v.cracked, line = Math.min(total, lead * rate);
  const kind = v.lost ? 'lost' : !v.ready ? 'empty' : until > 0 ? 'ok' : 'now';
  const say = { lost: '몇 개 남았는지 몰라요', empty: '기계에 공이 없어요', ok: `${until}분 뒤에 주우러 나가요`, now: v.wash >= v.field ? '씻은 공을 먼저 넣어요' : '지금 주우러 나가요' }[kind];
  const sub = v.told || { lost: `14:05에 ${comma(v.ready)}개였어요. 기계를 눈으로 봐요`, empty: '기다리는 손님에게 먼저 말해요', ok: `지금처럼 치면 ${left}분쯤 남았어요. 줍고 씻는 데 ${lead}분이 걸려요`, now: `${left}분쯤 남았어요. 줍고 씻는 데 ${lead}분이 걸려요` }[kind];
  const move = (p: Partial<Balls>, told: string) => go({ ...p, told, lost: false }, false);
  const rows: [string, number, string][] = [['바닥', v.field, 'field'], ['씻는 중', v.wash, 'wash'], ['금 가서 뺌', v.cracked, 'cracked'], ['모자람', gone, 'gone']];
  return (
    <States demo={demo} thumb={thumb} more={{ soon: '주울 때', low: '얼마 안 남음', empty: '비었음', wash: '씻는 공이 많음', lost: '세는 기계가 끊김' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`공 ${comma(total)}개`} title={say} sub={sub} big={kind === 'now' || kind === 'empty'} />
        <Off demo={demo} text="마지막으로 센 수예요. 어림이 맞지 않을 수 있어요." />
        <div className="gr-balls">
          <div className="gr-tank" data-k={kind} role="img" aria-label={v.lost ? '기계에 남은 공을 모름' : `기계에 ${v.ready}개, ${line}개가 되면 주우러 나감`}><i style={{ height: `${v.lost ? 0 : (v.ready / total) * 100}%` }} /><em style={{ bottom: `${(line / total) * 100}%` }}>주울 때</em><b>{v.lost ? '?' : comma(v.ready)}</b><small>기계</small></div>
          <ul>{rows.map(([name, n, k]) => <li key={k}><span>{name}</span><b>{comma(n)}</b>{n > 0 && <i data-k={k} style={{ width: `${Math.max(2, (n / total) * 100)}%` }} />}</li>)}</ul>
        </div>
        {gone > 0 && <Line icon="info">{`처음보다 ${comma(gone)}개가 모자라요. 뺀 공까지 ${comma(gone + v.cracked)}개를 사면 채워져요.`}</Line>}
        {!thumb && !v.lost && <label className="dr-try"><span>견본: 기계에 남은 공</span><input type="range" min={0} max={v.ready + v.field} step={20} value={v.ready} aria-valuetext={`${v.ready}개`} onChange={(e) => { const ready = Number(e.target.value); go({ ready, field: v.field + v.ready - ready, told: '' }, false); }} /></label>}
        {!thumb && v.lost && <Btn main onClick={() => move({}, '')}>다시 이어졌어요</Btn>}
        {!thumb && !v.lost && <Btn main={kind !== 'ok' && v.wash < v.field} off={!v.field} onClick={() => move({ field: 0, wash: v.wash + v.field }, '주운 공을 씻고 있어요')}>주워 왔어요</Btn>}
        {!thumb && !v.lost && <div className="gy-two"><Btn main={kind !== 'ok' && v.wash >= v.field} off={!v.wash} onClick={() => move({ ready: v.ready + v.wash, wash: 0 }, '마른 공을 기계에 넣었어요')}>마른 공 넣기</Btn><Btn off={v.wash < 10} onClick={() => move({ wash: v.wash - 10, cracked: v.cracked + 10 }, '뺀 공은 다시 넣지 않아요')}>금 간 공 10개 빼기</Btn></div>}
        {kind === 'now' && <Line icon="info">나가기 전에 타석을 모두 멈춰요.</Line>}
        <Hush thumb={thumb}>{kind === 'now' || kind === 'empty' ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 그물 보기 ── */

const PANELS = ['1~2번', '3~4번', '5~6번', '7~8번', '9~10번', '11~12번'];

/** 칸마다 구멍을 보고, 내릴 바람에 닿기 전에 내린다. 너무 세면 사람부터 물린다. */
export function NetWatch({ thumb = false, panels = PANELS, lower = 10, stop = 14, early = 2 }: P & { /** 칸마다 마주 보는 타석 */ panels?: string[]; /** 내릴 바람(m/s) */ lower?: number; /** 다가가지 않을 바람 */ stop?: number; /** 이만큼 앞서 알린다 */ early?: number } = {}) {
  const N = panels.length, clean = panels.map(() => 'ok');
  const { v, go, demo, title } = useDesk(() => ({ net: [] as string[], wind: 3, down: false, bolt: false, look: false, bad: false, clear: false, lost: false, snow: false }), (s) => (({ hole: { net: ['ok', 'ok', 'hole', 'ok', 'ok', 'ok'] }, clean: { net: clean }, rise: { net: clean, wind: lower - early }, snow: { net: clean, snow: true }, strong: { net: clean, wind: stop + 1 }, down: { net: clean, wind: lower + 1, down: true }, after: { net: clean, down: true }, bolt: { net: clean, down: true, bad: true }, lost: { net: clean, lost: true } }) as Record<string, object>)[s] ?? {});
  const holes = panels.filter((_, i) => v.net[i] === 'hole'), i = v.net.length, high = v.snow || v.wind >= lower - early;
  const kind = v.bad ? 'bad' : v.lost ? 'lost' : v.down ? (high ? 'down' : 'after') : v.wind >= stop ? 'strong' : high ? 'lower' : i < N ? 'check' : holes.length ? 'hole' : 'clean';
  const say = { bad: '그물을 올리지 않아요', lost: '바람을 재지 못해요', down: '그물을 내려 뒀어요', after: '올리기 전에 봐요', strong: v.clear ? '멀리서 기다려요' : '그물에 다가가지 않아요', lower: '지금 그물을 내려요', check: `${panels[i]} 앞 그물을 봐요`, hole: `${holes.join(', ')} 타석을 닫아요`, clean: '본 곳에 구멍이 없어요' }[kind];
  const sub = { bad: '볼트가 풀렸거나 금이 갔어요. 기술자를 불러요', lost: '괜찮다고 보지 않아요. 밖에 나가 나뭇가지를 봐요', down: v.snow ? '눈이 그칠 때까지 타석을 열지 않아요' : '바람이 멎을 때까지 타석을 열지 않아요', after: '기둥 밑 볼트와 그물을 봐요', strong: v.clear ? '이웃과 책임자에게 알렸어요' : '기둥이 쓰러질 쪽에서 사람부터 물려요', lower: v.snow ? '눈이 쌓이면 무거워져요. 타석부터 멈춰요' : `${lower}m/s가 되기 전에 내려요. 타석부터 멈춰요`, check: `${N - i}칸 남았어요`, hole: '끈으로 묶은 것은 고친 것이 아니에요', clean: `바람이 ${lower - early}m/s가 되면 알려 줘요` }[kind];
  const mark = (x: string) => go({ net: [...v.net, x] });
  return (
    <States demo={demo} thumb={thumb} more={{ hole: '구멍이 있음', clean: '구멍 없음', rise: '바람이 세짐', snow: '눈이 쌓임', strong: '너무 셈', down: '내려 둠', after: '바람이 멎음', bolt: '볼트가 풀림', lost: '바람을 못 잼' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="그물과 바람" title={say} sub={sub} big={['lower', 'strong', 'bad'].includes(kind)} />
        <Off demo={demo} text="바람은 마지막으로 잰 값이에요. 밖을 눈으로 봐요." />
        <svg className="gy-pic pr-pic gr-net" viewBox="0 0 420 170" role="img" aria-label={`그물 ${N}칸, ${v.down ? '내려 둠' : '올려 둠'}, 구멍 ${holes.length}칸`}>
          {panels.map((p, k) => { const x = 12 + k * 66, y = v.down ? 126 : 16, st = v.net[k]; return <g key={p}><rect className="gr-panel" data-k={st ?? (kind === 'check' && k === i ? 'now' : undefined)} x={x + 3} y={y} width="60" height={148 - y} />{!v.down && [36, 62, 88, 114].map((yy) => <path key={yy} className="gr-mesh" d={`M${x + 3} ${yy}H${x + 63}`} />)}{!v.down && [22, 42].map((xx) => <path key={xx} className="gr-mesh" d={`M${x + xx} 16V148`} />)}{st === 'hole' && <><circle className="gr-hole" cx={x + 33} cy={v.down ? 137 : 74} r={v.down ? 8 : 17} /></>}</g>; })}
          {Array.from({ length: N + 1 }, (_, k) => <path key={k} className="gr-post" d={`M${12 + k * 66} 8V152`} />)}<path className="dr-floor" d="M0 154H420" />
        </svg>
        <div className="gr-wind" role="img" aria-label={v.lost ? '바람을 모름' : `바람 ${v.wind}m/s, ${lower}m/s에 내림`}><i style={{ width: `${v.lost ? 0 : (v.wind / 20) * 100}%` }} data-k={v.wind >= stop ? 'stop' : v.wind >= lower - early ? 'near' : undefined} /><em style={{ left: `${(lower / 20) * 100}%` }}>{`${lower} 내림`}</em><b>{v.lost ? '모름' : `${v.wind}m/s`}</b></div>
        {!thumb && !v.lost && !v.bad && <label className="dr-try"><span>견본: 바람</span><input type="range" min={0} max={20} value={v.wind} aria-valuetext={`${v.wind}m/s`} onChange={(e) => go({ wind: Number(e.target.value), clear: false }, false)} /></label>}
        {!thumb && kind === 'check' && <div className="gy-two"><Btn main onClick={() => mark('ok')}>구멍이 없어요</Btn><Btn onClick={() => mark('hole')}>구멍이 있어요</Btn></div>}
        {!thumb && kind === 'hole' && <Btn main onClick={() => go({ net: clean })}>새 그물로 고쳤어요</Btn>}
        {!thumb && kind === 'lower' && <Btn main onClick={() => go({ down: true, bolt: false, look: false })}>멈추고 내렸어요</Btn>}
        {!thumb && kind === 'strong' && !v.clear && <Btn main onClick={() => go({ clear: true })}>물리고 이웃에 알렸어요</Btn>}
        {!thumb && kind === 'down' && v.snow && <Btn onClick={() => go({ snow: false })}>눈이 그쳤어요</Btn>}
        {!thumb && kind === 'after' && <><Check on={v.bolt} onFlip={() => go({ bolt: !v.bolt }, false)} title="기둥 밑 볼트가 조여 있어요" note="금이 가거나 녹슨 곳도 봐요" /><Check on={v.look} onFlip={() => go({ look: !v.look }, false)} title="그물이 엉키거나 찢기지 않았어요" /><Btn main off={!v.bolt || !v.look} onClick={() => go({ down: false, net: [] })}>올리고 칸마다 보기</Btn><Btn onClick={() => go({ bad: true })}>볼트가 풀렸거나 금이 갔어요</Btn></>}
        {!thumb && kind === 'bad' && <Btn onClick={() => go({ bad: false, bolt: false, look: false })}>기술자가 고쳤어요</Btn>}
        {!thumb && kind === 'lost' && <Btn main onClick={() => go({ lost: false })}>다시 재고 있어요</Btn>}
        {!thumb && ['clean', 'check'].includes(kind) && <Btn onClick={() => go({ snow: true })}>눈이 쌓여요</Btn>}
        <Hush thumb={thumb}>{['lower', 'strong', 'bad'].includes(kind) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 빌려줄 채 보기 ── */

export type ClubPart = { k: 'head' | 'joint' | 'shaft' | 'grip'; name: string; say: string; look: string };
const CLUB: ClubPart[] = [
  { k: 'head', name: '머리', say: '머리를 봐요', look: '금이 가거나 찌그러진 곳, 헐거운 무게추를 봐요' },
  { k: 'joint', name: '이음새', say: '이음새를 살짝 돌려요', look: '머리와 자루를 잡고 돌려도 안 움직여야 해요' },
  { k: 'shaft', name: '자루', say: '자루를 눈높이로 들어요', look: '휘거나 금이 가거나 녹슨 곳을 봐요' },
  { k: 'grip', name: '손잡이', say: '손잡이를 쥐고 비틀어요', look: '돌아가거나 미끄러우면 이상한 거예요' },
];

/** 하나라도 이상하거나 모르겠으면 바로 안 빌려준다. */
export function ClubCheck({ thumb = false, parts = CLUB, club = '7번 아이언 12호' }: P & { parts?: ClubPart[]; club?: string } = {}) {
  const joint = parts.findIndex((p) => p.k === 'joint');
  const { v, go, demo, send, title } = useDesk(() => ({ i: 0, step: 'look' as 'look' | 'bad' | 'tag' | 'ok' | 'lent', unsure: false, heat: false, back: false }), (s) => (({ joint: { i: joint }, heat: { i: joint, heat: true }, bad: { i: joint, step: 'bad' }, unsure: { i: 2, step: 'bad', unsure: true }, failed: { i: joint, step: 'bad' }, tag: { i: joint, step: 'tag' }, ok: { i: parts.length, step: 'ok' }, back: { back: true } }) as Record<string, object>)[s] ?? {});
  const p = parts[Math.min(v.i, parts.length - 1)];
  const say = { look: p.say, bad: '이 채는 안 빌려줘요', tag: '꼬리표를 달았어요', ok: '본 곳에 이상이 없어요', lent: '빌려줬어요' }[v.step];
  const sub = { look: v.heat && v.i <= joint ? `뜨거운 곳에 있으면 풀이 물러져요. ${p.look}` : p.look, bad: `${p.name}${v.unsure ? ', 이상한지 모르겠어요. 모르면 안 빌려줘요' : '에 이상이 있어요. 테이프로 감아 다시 쓰지 않아요'}`, tag: '다른 채와 따로 두고 고칠 곳에 보내요', ok: '치다가 소리가 다르면 바로 멈추라고 말해요', lent: '돌려받으면 같은 차례로 봐요' }[v.step];
  const next = () => go(v.i + 1 < parts.length ? { i: v.i + 1 } : { i: parts.length, step: 'ok' });
  const st = (k: ClubPart['k']) => { const n = parts.findIndex((x) => x.k === k); return v.step === 'look' && n === v.i ? 'now' : ['bad', 'tag'].includes(v.step) && n === v.i ? 'bad' : undefined; };
  return (
    <States demo={demo} thumb={thumb} more={{ joint: '이음새 차례', heat: '뜨거운 차에 있었음', bad: '이상함', unsure: '모르겠음', tag: '꼬리표를 닮', ok: '이상 없음', back: '돌려받음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${club}${v.back && v.step === 'look' ? ', 돌려받음' : ''}`} title={say} sub={sub} big={v.step === 'bad'} />
        <Off demo={demo} text="보는 차례는 그대로예요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic pr-pic gr-club" viewBox="0 0 420 130" role="img" aria-label={`채 그림, ${v.step === 'look' ? `볼 차례 ${p.name}` : say}`}>
          <path className="gr-rod" data-k={st('shaft')} d="M112 74L290 40" /><path className="gr-rod is-grip" data-k={st('grip')} d="M290 40L402 19" />
          <path className="gr-iron" data-k={st('head')} d="M96 70L78 118H22L14 100Z" /><circle className="gr-iron" data-k={st('joint')} cx="106" cy="75" r="13" />
        </svg>
        <ol className="dr-parts" aria-label="볼 곳">{parts.map((x, n) => <li key={x.k} aria-current={v.step === 'look' && n === v.i ? 'step' : undefined} data-done={n < v.i ? '' : undefined}>{x.name}</li>)}</ol>
        {!thumb && v.step === 'look' && <><div className="gy-two"><Btn main onClick={next}>이상 없어요</Btn><Btn onClick={() => go({ step: 'bad', unsure: false })}>이상해요</Btn></div><Btn onClick={() => go({ step: 'bad', unsure: true })}>모르겠어요</Btn>{!v.heat && v.i <= joint && <Btn onClick={() => go({ heat: true })}>뜨거운 차나 볕에 있었어요</Btn>}</>}
        {v.step === 'bad' && v.back && <Line icon="info">손님이 낸 것이라고 정하지 않아요.</Line>}
        {!thumb && v.step === 'bad' && <><Fail on={send.failed}>적지 못했어요. 꼬리표부터 달고 다시 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="꼬리표 달고 따로 두기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'tag' }))} /></>}
        {!thumb && v.step === 'ok' && <Btn main onClick={() => go(v.back ? { step: 'look', i: 0, back: false, heat: false } : { step: 'lent' })}>{v.back ? '닦아서 세워 뒀어요' : '빌려주기'}</Btn>}
        {!thumb && v.step === 'lent' && <Btn main onClick={() => go({ step: 'look', i: 0, back: true, heat: false })}>돌려받았어요. 다시 보기</Btn>}
        {!thumb && v.step === 'tag' && <Btn onClick={() => go({ step: 'look', i: 0, heat: false, back: false, unsure: false })}>다음 채 보기</Btn>}
        <Hush thumb={thumb}>{v.step === 'bad' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 매트 돌리기 ── */

const WEAR = ['덜 닳음', '닳음', '바닥 보임'], SPOT = ['앞', '가운데', '뒤'], SHUT = ['끝이 들떴어요', '미끄러워요', '젖었어요'];

/** 두 줄 여섯 칸이다. 치는 줄만 닳았으면 돌리고, 바닥이 보이면 바꾼다. */
export function TeeMat({ thumb = false, bay = 4, wear = [0, 1, 0, 1, 0, 0], turnable = true, last = '10월 2일' }: P & { bay?: number; /** 앞에서부터 서는 줄, 치는 줄 */ wear?: number[]; turnable?: boolean; /** 지난번에 돌린 날 */ last?: string } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ wear, on: [] as string[], told: '' }), (s) => (({ fresh: { wear: wear.map(() => 0) }, both: { wear: [1, 1, 0, 1, 0, 0] }, bare: { wear: [0, 1, 0, 2, 0, 1] }, edge: { on: [SHUT[0]] }, wet: { on: [SHUT[2]] }, turned: { wear: [...wear].reverse(), told: '돌렸어요' } }) as Record<string, object>)[s] ?? {});
  const hit = v.wear.filter((_, i) => i % 2), stand = v.wear.filter((_, i) => !(i % 2)), bare = v.wear.includes(2), worn = hit.some(Boolean);
  const kind = v.on.length ? 'shut' : bare || (worn && (stand.some(Boolean) || !turnable)) ? 'new' : worn ? 'turn' : 'ok';
  const say = { shut: `${bay}번 타석을 닫아요`, new: '새 매트로 바꿔요', turn: '반대로 돌려요', ok: v.told || '그대로 써요' }[kind];
  const sub = { shut: v.on.includes(SHUT[2]) ? '마른 다음에 다시 만져 봐요' : '서는 자리부터 고쳐요', new: bare ? '바닥이 보이면 돌려도 채가 튀어요' : turnable ? '두 줄이 다 닳아 돌릴 곳이 없어요' : '이 매트는 돌릴 수 없어요', turn: '서는 줄은 덜 닳았어요. 덜 쓴 칸과 만져 견줘요', ok: v.told ? '덜 닳은 줄이 치는 쪽으로 왔어요' : '치는 줄이 덜 닳았어요' }[kind];
  return (
    <States demo={demo} thumb={thumb} more={{ fresh: '덜 닳음', both: '두 줄이 다 닳음', bare: '바닥이 보임', edge: '끝이 들뜸', wet: '젖음', turned: '돌림' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${bay}번 타석, 지난번에 돌린 날 ${last}`} title={say} sub={sub} big={kind === 'shut' || kind === 'new'} />
        <Off demo={demo} text="본 것은 이 기기에 남겨요. 이어지면 보내요." />
        <div className="gr-mat" data-shut={kind === 'shut' ? '' : undefined}>
          <b>서는 줄</b><b>치는 줄</b>
          {v.wear.map((w, i) => { const name = `${i % 2 ? '치는' : '서는'} 줄 ${SPOT[Math.floor(i / 2)]}`, body = <><small>{SPOT[Math.floor(i / 2)]}</small>{WEAR[w]}</>; return thumb ? <span key={i} data-w={w}>{body}</span> : <button key={i} data-w={w} aria-label={`${name}, ${WEAR[w]}. 바꾸기`} onClick={() => go({ wear: v.wear.map((x, k) => (k === i ? (x + 1) % 3 : x)), told: '' }, false)}>{body}</button>; })}
        </div>
        {!thumb && <Chips legend="닳은 것 말고" all={SHUT} on={v.on} onPick={(x) => go({ on: flip(v.on, x) }, false)} />}
        {!thumb && kind === 'turn' && <Btn main onClick={() => go({ wear: [...v.wear].reverse(), told: '돌렸어요' })}>돌렸어요</Btn>}
        {!thumb && kind === 'new' && <Btn main onClick={() => go({ wear: v.wear.map(() => 0), told: '바꿨어요' })}>새 매트로 바꿨어요</Btn>}
        {!thumb && kind === 'shut' && <Btn main onClick={() => go({ on: [] })}>고쳤어요. 다시 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 밖으로 나간 공 ── */

type StrayStep = 'where' | 'person' | 'sick' | 'care' | 'thing' | 'road' | 'hole' | 'send' | 'saved';
const HITS = [['사람', 'person'], ['차', 'thing'], ['집', 'thing'], ['찻길', 'road'], ['안 맞았어요', 'hole']] as const;

/** 사람부터 살핀다. 구멍을 못 찾아도 공이 나간 쪽은 닫아 둔다. */
export function StrayBall({ thumb = false, side = '7~8번' }: P & { /** 공이 나간 쪽 타석 */ side?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'where' as StrayStep, hit: '', hole: '' }), (s) => (({ person: { step: 'person', hit: '사람' }, sick: { step: 'sick', hit: '사람' }, care: { step: 'care', hit: '사람' }, car: { step: 'thing', hit: '차' }, road: { step: 'road', hit: '찻길' }, hole: { step: 'hole', hit: '차' }, nohole: { step: 'send', hit: '차', hole: '못 찾음' }, failed: { step: 'send', hit: '차', hole: '찾음' }, saved: { step: 'saved', hit: '차', hole: '찾음' } }) as Record<string, object>)[s] ?? {});
  const say = { where: '어디에 맞았나요?', person: '머리에 맞았거나 어지러운가요?', sick: '119에 전화해요', care: '곁에 있으면서 살펴요', thing: '사진을 찍고 연락처를 받아요', road: '찻길에 들어가지 않아요', hole: '그물에서 구멍을 찾아요', send: `${side} 타석은 닫아 둬요`, saved: '책임자에게 알렸어요' }[v.step];
  const sub = { where: '모르면 나가서 봐요. 사람부터 찾아요', person: '모든 타석을 멈췄어요. 토하거나 말이 느린지도 봐요', sick: '머리를 움직이지 않게 하고 혼자 두지 않아요', care: '몇 시간 뒤에 아플 수 있다고 말하고 연락할 곳을 줘요', thing: '책임자와 보험에 알리겠다고 말해요. 값은 여기서 정하지 않아요', road: '차가 멈춘 다음에 주워요. 못 주우면 112에 말해요', hole: `${side} 타석을 멈췄어요. 공이 나간 쪽부터 봐요`, send: v.hole === '찾음' ? '구멍을 새 그물로 고친 다음에 열어요' : '구멍을 못 찾아도 책임자가 볼 때까지 안 열어요', saved: `${side} 타석은 책임자가 볼 때까지 닫혀 있어요` }[v.step];
  const at = { 사람: [330, 118], 차: [372, 118], 집: [350, 62], 찻길: [300, 136], '안 맞았어요': [322, 136] }[v.hit], stop = v.hit === '사람' ? '모두' : side;
  return (
    <States demo={demo} thumb={thumb} more={{ person: '사람이 맞음', sick: '머리에 맞음', care: '곁에서 살핌', car: '차가 맞음', road: '찻길', hole: '구멍 찾기', nohole: '구멍을 못 찾음', saved: '알렸음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.hit ? `${v.hit === '안 맞았어요' ? '아무 데도 안 맞음' : `${v.hit}에 맞음`}, 멈춘 타석 ${stop}` : '공이 그물 밖으로 나갔어요'} title={say} sub={sub} big={['sick', 'person'].includes(v.step)} />
        <Off demo={demo} text="차례는 그대로 할 수 있어요. 적은 것은 이어지면 보내요." />
        <svg className="gy-pic pr-pic gr-stray" viewBox="0 0 420 160" role="img" aria-label={`타석에서 그물을 넘어 ${v.hit || '밖'}까지 공이 간 길`}>
          <path className="dr-floor" d="M0 148H420" /><path className="gr-bench" d="M10 104H74V144H10Z" /><text className="dr-word" x="42" y="132" textAnchor="middle">타석</text>
          <path className="gr-post" d="M214 18V146" /><path className="gr-mesh" d="M206 30H222M206 48H222M206 66H222M206 84H222M206 102H222M206 120H222" />
          <path className="gr-mark" data-k={v.hit === '집' ? 'hit' : undefined} d="M318 60L350 34L398 60V92H318Z" /><path className="gr-mark" data-k={v.hit === '차' ? 'hit' : undefined} d="M352 128L362 110H394L404 128V142H352Z" /><g className="gr-mark" data-k={v.hit === '사람' ? 'hit' : undefined}><circle cx="330" cy="110" r="7" /><path d="M322 120H338V142H322Z" /></g>
          <path className="gr-path" d={at ? `M44 100Q214 -30 ${at[0]} ${at[1] - 14}` : 'M44 100Q170 0 250 24'} />{at && <circle className="gr-ball" cx={at[0]} cy={at[1] - 14} r="8" />}
        </svg>
        {!thumb && v.step === 'where' && <div className="gr-hits">{HITS.map(([name, step]) => <button key={name} className={`wc-btn ${name === '사람' ? 'is-filled' : 'is-outline'} tw-start`} onClick={() => go({ hit: name, step })}>{name}</button>)}</div>}
        {!thumb && v.step === 'person' && <><button className="wc-btn is-danger tw-start dr-halt" onClick={() => go({ step: 'sick' })}>네, 또는 모르겠어요</button><Btn onClick={() => go({ step: 'care' })}>아니요</Btn></>}
        {v.step === 'sick' && <Call no="119" thumb={thumb} />}
        {!thumb && ['sick', 'care', 'thing', 'road'].includes(v.step) && <Btn main={v.step !== 'sick'} onClick={() => go({ step: 'hole' })}>{{ sick: '구급대가 왔어요', care: '연락할 곳을 줬어요', thing: '사진과 연락처를 받았어요', road: '봤어요. 그물 보기' }[v.step as 'sick']}</Btn>}
        {!thumb && v.step === 'hole' && <div className="gy-two"><Btn main onClick={() => go({ step: 'send', hole: '찾음' })}>구멍을 찾았어요</Btn><Btn onClick={() => go({ step: 'send', hole: '못 찾음' })}>못 찾았어요</Btn></div>}
        {!thumb && v.step === 'send' && <><Kv rows={[['맞은 곳', v.hit === '안 맞았어요' ? '없음' : v.hit], ['구멍', v.hole], ['닫은 타석', side]]} /><Fail on={send.failed}>보내지 못했어요. 타석은 닫아 둔 채 다시 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="책임자에게 알리기" busy="알리는 중" again="다시 알리기" onGo={() => send.go(() => go({ step: 'saved' }))} /></>}
        {!thumb && v.step === 'saved' && <Btn onClick={() => go({ step: 'where', hit: '', hole: '' })}>책임자가 봤어요. 처음으로</Btn>}
        {v.step !== 'where' && v.step !== 'saved' && <Line icon="info">누가 쳤는지, 누구 탓인지는 말하지 않아요.</Line>}
        <Hush thumb={thumb}>{['person', 'sick'].includes(v.step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 찍거나 잡기 전에 묻기 ── */

type FilmQ = 'film' | 'keep' | 'post';
const FILMQ: FilmQ[] = ['film', 'keep', 'post'];

/** 찍기, 두기, 올리기를 따로 묻고, 잡는 일은 그때마다 묻는다. 말이 없으면 싫은 것으로 본다. */
export function SwingFilm({ thumb = false, who = '이도윤', days = 7, spot = '팔꿈치', why = '팔이 벌어지는 것을 막으려고' }: P & { who?: string; /** 두는 날수 */ days?: number; /** 잡을 곳 */ spot?: string; why?: string } = {}) {
  type Said = Partial<Record<FilmQ, boolean>>;
  const { v, go, demo, title } = useDesk(() => ({ step: 'ask' as 'guard' | 'ask' | 'list' | 'touch' | 'hold' | 'words' | 'gone', q: 0, said: {} as Said, young: false }), (s) => (({ guard: { step: 'guard', young: true }, child: { young: true }, keep: { q: 1, said: { film: true } }, no: { step: 'list', said: { film: false } }, yes: { step: 'list', said: { film: true, keep: true, post: false } }, touch: { step: 'touch', said: { film: false } }, hold: { step: 'hold', said: { film: false } }, words: { step: 'words', said: { film: false } }, gone: { step: 'gone' } }) as Record<string, object>)[s] ?? {});
  const q = FILMQ[v.q], ask = { film: '스윙을 찍어도 될까요?', keep: `${days}일 동안 둬도 될까요?`, post: '가게 소식에 올려도 될까요?' }[q];
  const askSub = { film: '코치와 함께 보고 고칠 곳을 찾아요. 싫다고 해도 배우는 시간과 값은 같아요', keep: `지난번과 견줘 보려고요. ${days}일 뒤에 지워요. 싫으면 오늘 보고 바로 지워요`, post: '누구나 볼 수 있어요. 싫으면 코치와 둘이서만 봐요' }[q];
  const say = { guard: '보호자에게 먼저 물어요', ask, list: v.said.film ? '이렇게 할게요' : '찍지 않고 가르쳐요', touch: `${spot}, 잡아도 될까요?`, hold: '지금 한 번만 잡아요', words: '말과 시범으로 가르쳐요', gone: '영상을 지웠어요' }[v.step];
  const sub = { guard: '열네 살 아래예요. 보호자가 좋다고 해도 아이에게 또 물어요', ask: askSub, list: v.said.film ? '언제든 바꾸거나 지울 수 있어요' : '두기와 올리기는 묻지 않아요', touch: `${why} 잡아요. 싫으면 말로 해요`, hold: '다음에 잡을 때 또 물어요', words: '배우는 시간과 값은 같아요', gone: '답도 처음으로 돌렸어요' }[v.step];
  const answer = (y: boolean) => { const said = { ...v.said, [q]: y }; go(q === 'film' && !y ? { said, step: 'list' } : v.q + 1 < 3 ? { said, q: v.q + 1 } : { said, step: 'list' }); };
  const names: [FilmQ, string, string, string][] = [['film', '찍기', '찍어요', '안 찍어요'], ['keep', '두기', `${days}일`, '바로 지워요'], ['post', '올리기', '올려요', '안 올려요']];
  return (
    <States demo={demo} thumb={thumb} more={{ guard: '열네 살 아래', child: '아이에게 묻기', keep: '두는 날 묻기', yes: '찍는다고 함', no: '안 찍는다고 함', touch: '잡기 전에', hold: '잡아도 된다고 함', words: '싫다고 함', gone: '지움' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'guard' ? '보호자' : `${who} 님${v.step === 'ask' ? `에게, ${v.q + 1}번째 물음` : ''}`} title={say} sub={sub} big={['ask', 'touch', 'guard'].includes(v.step)} />
        <Off demo={demo} text="답은 이 기기에만 있어요. 영상을 올리지 않아요." />
        <div className="gr-ask">
          <svg className="gy-pic pr-pic" viewBox="0 0 160 170" role="img" aria-label={['touch', 'hold'].includes(v.step) ? `치는 사람 그림, ${spot} 자리 표시` : v.said.film ? '찍는 틀 안의 치는 사람' : '치는 사람, 찍는 틀은 꺼짐'}>
            <path className="gr-frame" data-on={v.said.film && v.step !== 'words' ? '' : undefined} d="M12 40V12H40M120 12H148V40M148 130V158H120M40 158H12V130" />
            <circle className="dr-body" cx="74" cy="42" r="14" /><path className="dr-line" d="M74 58L68 100L52 148M68 100L92 148M74 66L98 88L84 108" /><path className="dr-line is-thin" d="M84 108L128 146" />
            {['touch', 'hold', 'words'].includes(v.step) && <circle className="gr-spot" data-k={v.step} cx="98" cy="88" r="15" />}
          </svg>
          <dl>{names.map(([k, n, yes, no]) => <div key={k} data-k={v.said[k] === undefined ? undefined : v.said[k] ? 'yes' : 'no'}><dt>{n}</dt><dd>{v.said[k] === undefined ? (v.said.film === false ? '안 물음' : '아직') : v.said[k] ? yes : no}</dd></div>)}<div data-k={v.step === 'hold' ? 'yes' : v.step === 'words' ? 'no' : undefined}><dt>잡기</dt><dd>{v.step === 'hold' ? '이번만' : v.step === 'words' ? '말로' : '그때마다'}</dd></div></dl>
        </div>
        {!thumb && v.step === 'guard' && <div className="gy-two"><Btn onClick={() => go({ step: 'ask', q: 0 })}>보호자가 좋대요</Btn><Btn onClick={() => go({ step: 'list', said: { film: false } })}>싫거나 못 물었어요</Btn></div>}
        {!thumb && v.step === 'ask' && <><div className="gy-two"><Btn onClick={() => answer(true)}>좋아요</Btn><Btn onClick={() => answer(false)}>싫어요</Btn></div><Btn onClick={() => answer(false)}>말이 없어요</Btn>{v.q === 0 && !v.young && <Btn onClick={() => go({ step: 'guard', young: true, said: {} })}>열네 살 아래예요</Btn>}</>}
        {!thumb && v.step === 'list' && <Btn main onClick={() => go({ step: 'touch' })}>몸을 잡기 전에 묻기</Btn>}
        {!thumb && v.step === 'touch' && <><div className="gy-two"><Btn onClick={() => go({ step: 'hold' })}>좋아요</Btn><Btn onClick={() => go({ step: 'words' })}>싫어요</Btn></div><Btn onClick={() => go({ step: 'words' })}>말이 없어요</Btn></>}
        {!thumb && ['hold', 'words'].includes(v.step) && <Btn main onClick={() => go({ step: 'touch' })}>다음에 또 묻기</Btn>}
        {!thumb && ['list', 'hold', 'words'].includes(v.step) && <div className="wc-row"><Btn onClick={() => go({ step: v.young ? 'guard' : 'ask', q: 0, said: {} })}>답 바꾸기</Btn>{v.said.film && <Btn onClick={() => go({ step: 'gone', said: {}, q: 0 })}>영상 지우기</Btn>}</div>}
        {!thumb && v.step === 'gone' && <Btn onClick={() => go({ step: 'ask', q: 0, said: {}, young: false })}>처음으로</Btn>}
        {v.step === 'ask' && v.q === 0 && <Line icon="info">옆 타석 사람이 담기지 않게 찍어요.</Line>}
      </div>
    </States>
  );
}

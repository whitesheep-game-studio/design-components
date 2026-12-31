import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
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

/*
 * WSDS 1.63.0 노래방 8종.
 * 사람과 방, 시간과 소리 크기는 지어낸 예시다. 정한 때와 물음은 가게가 정하고 앱이 넘긴다.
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

/* ── 노래 끄고 내보내기 ── */

export type SongDoorRoom = { no: number; /** 들어간 사람 수 */ n: number; /** 끄라고 했는데 안 꺼지는 방 */ stuck?: boolean };
const HALL: SongDoorRoom[] = [{ no: 1, n: 3 }, { no: 2, n: 0 }, { no: 3, n: 4, stuck: true }, { no: 4, n: 2 }, { no: 5, n: 0 }, { no: 6, n: 5 }];
type StopStep = 'ready' | 'knock' | 'count' | 'missing' | 'wait' | 'open';

/** 소리부터 모두 끄고 방마다 문을 열어 본다. 다시 들어가지 않는다. */
export function SongStop({ thumb = false, rooms = HALL, doors = ['앞문', '뒷문'] }: P & { rooms?: SongDoorRoom[]; doors?: string[] } = {}) {
  const all = rooms.map((r) => r.no), inside = rooms.reduce((a, r) => a + r.n, 0);
  const { v, go, demo, title } = useDesk(() => ({ step: 'ready' as StopStep, seen: [] as number[], cut: [] as number[], smoke: [] as string[], n: 0, called: false }), (s) => (({ knock: { step: 'knock' }, half: { step: 'knock', seen: [3, 1, 2], smoke: [doors[0]] }, blocked: { step: 'knock', seen: [3], smoke: doors }, count: { step: 'count', seen: all, called: true }, missing: { step: 'missing', seen: all.slice(0, -1), cut: all.slice(-1), n: inside - 5, called: true }, wait: { step: 'wait', seen: all, n: inside, called: true }, open: { step: 'open', seen: all } }) as Record<string, object>)[s] ?? {});
  const left = [...rooms].filter((r) => !v.seen.includes(r.no) && !v.cut.includes(r.no)).sort((a, b) => Number(!!b.stuck) - Number(!!a.stuck)), now = v.step === 'knock' ? left[0] : undefined;
  const way = doors.filter((d) => !v.smoke.includes(d)), gone = inside - v.n;
  const say = { ready: '불이나 연기를 봤나요?', knock: way.length ? `${now?.no}번 방을 두드려요` : '문을 닫고 119에 방 번호를 말해요', count: '밖에서 사람을 세요', missing: gone > 0 ? `${gone}명이 아직 안 나왔어요` : '못 간 방을 119에 말해요', wait: '밖에서 기다려요', open: '노래를 다시 틀 수 있어요' }[v.step];
  const sub = { ready: `누르면 방 ${rooms.length}곳의 노래와 화면을 함께 꺼요`, knock: !way.length ? '나가는 문마다 연기가 있어요. 문틈을 막고 기다려요' : now?.stuck ? '이 방은 소리가 안 꺼졌어요. 경보를 못 들어요' : '문을 열어 눈으로 봐요. 짐과 값은 나중이에요', count: `들어온 사람은 ${inside}명이에요`, missing: v.cut.length ? `다시 들어가지 않아요. ${v.cut.join('·')}번 방에 못 갔다고 말해요` : '다시 들어가지 않아요. 119에 이 수를 말해요', wait: '들어가도 된다는 말을 들을 때까지 열지 않아요', open: '소방이 들어가도 된다고 했어요' }[v.step];
  const step = (p: { seen?: number[]; cut?: number[] }) => { const seen = p.seen ?? v.seen, cut = p.cut ?? v.cut; go({ ...p, step: seen.length + cut.length === rooms.length ? 'count' : 'knock' }); };
  const word = (r: SongDoorRoom) => (v.step === 'ready' ? `${r.n}명` : v.cut.includes(r.no) ? '못 감' : v.seen.includes(r.no) ? '비움' : r.stuck ? '소리 남' : '꺼짐');
  return (
    <States demo={demo} thumb={thumb} more={{ knock: '소리 끔', half: '앞문에 연기', blocked: '문마다 연기', count: '모두 두드림', missing: '안 나온 사람', wait: '모두 나옴', open: '다시 엶' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`노래방 방 ${rooms.length}곳, 안에 ${inside}명`} title={say} sub={sub} big={['knock', 'missing'].includes(v.step)} />
        <Off demo={demo} text="소리 끄기는 가게 안 줄로 이어져 그대로 돼요." />
        <div className="kr-hall" role="img" aria-label={`${rooms.map((r) => `${r.no}번 방 ${word(r)}`).join(', ')}${v.smoke.length ? `. 연기가 있는 문 ${v.smoke.join(', ')}` : ''}`}><span className="kr-door" data-bad={v.smoke.includes(doors[0]) ? '' : undefined}>{doors[0]}</span>{rooms.map((r) => <span key={r.no} className="kr-room" data-k={r === now ? 'now' : v.cut.includes(r.no) ? 'cut' : v.seen.includes(r.no) ? 'ok' : v.step !== 'ready' && r.stuck ? 'loud' : undefined}><b>{r.no}</b><small>{word(r)}</small></span>)}<span className="kr-door" data-bad={v.smoke.includes(doors[1]) ? '' : undefined}>{doors[1]}</span></div>
        {v.step === 'ready' && (thumb ? null : <button className="wc-btn is-danger tw-start" onClick={() => go({ step: 'knock' })}>불이에요. 노래 모두 끄기</button>)}
        {v.step === 'knock' && way.length > 0 && <p className="bh-now">{`${way[0]}으로 나가요`}</p>}
        {!thumb && v.step === 'knock' && way.length > 0 && now && <><Btn main onClick={() => step({ seen: [...v.seen, now.no] })}>비었어요. 모두 나갔어요</Btn><Btn onClick={() => step({ cut: [...v.cut, now.no] })}>연기 때문에 못 가요</Btn></>}
        {!thumb && v.step === 'knock' && <Chips legend="연기가 있는 문" all={doors} on={v.smoke} onPick={(d) => go({ smoke: flip(v.smoke, d) }, false)} />}
        {['knock', 'count', 'missing'].includes(v.step) && (v.called && v.step !== 'missing' ? <Line icon="info">119와 이어진 전화를 끊지 않아요.</Line> : <><Call no="119" thumb={thumb} />{!thumb && !v.called && <Btn onClick={() => go({ called: true }, false)}>다른 사람이 전화했어요</Btn>}</>)}
        {!thumb && ['count', 'missing'].includes(v.step) && <><Count name="밖에 나온 사람" n={v.n} max={inside} unit="명" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main={v.step === 'count'} onClick={() => go({ step: v.step === 'count' && (gone > 0 || v.cut.length) ? 'missing' : 'wait', called: true })}>{v.step === 'missing' ? '119에 말했어요' : gone > 0 ? `${gone}명이 모자라요` : '모두 나왔어요'}</Btn></>}
        {!thumb && v.step === 'wait' && <Btn onClick={() => go({ step: 'open' })}>소방이 들어가도 된다고 했어요</Btn>}
        {!thumb && v.step === 'open' && <Btn onClick={() => go({ step: 'ready', seen: [], cut: [], smoke: [], n: 0, called: false })}>처음으로</Btn>}
        <Hush thumb={thumb}>{['knock', 'missing'].includes(v.step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 들고 온 술 돌려보내기 ── */

type DrinkStep = 'say' | 'out' | 'back' | 'refund' | 'teen' | 'two' | 'drunk' | 'note' | 'saved';

/** 가게에 맡지 않는다. 밖에 두고 오면 이어서 부르고, 싫다면 남은 시간을 돌려준다. */
export function DrinkBring({ thumb = false, room = 4, left = 38, price = 20000 }: P & { room?: number; /** 남은 분 */ left?: number; /** 한 시간 값 */ price?: number } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'say' as DrinkStep, told: false }), (s) => (({ out: { step: 'out' }, back: { step: 'back' }, refund: { step: 'refund' }, teen: { step: 'teen' }, two: { step: 'two' }, drunk: { step: 'drunk' }, note: { step: 'note' }, failed: { step: 'note' }, saved: { step: 'saved' } }) as Record<string, object>)[s] ?? {});
  const money = Math.ceil(((left / 60) * price) / 100) * 100;
  const say = { say: '술은 밖에 두고 와 달라고 해요', out: '방 시간을 멈췄어요', back: '이어서 부르고 있어요', refund: `남은 ${left}분을 돌려줘요`, teen: '술부터 청소년 앞에서 치워요', two: '방에서 나와요', drunk: '술보다 사람을 먼저 봐요', note: '본 것만 적어요', saved: '적었어요' }[v.step];
  const sub = { say: `두고 오면 남은 ${left}분을 이어서 불러요`, out: `${left}분이 그대로 남아 있어요`, back: `${left}분부터 다시 세요`, refund: '벌금은 받지 않아요', teen: '누가 사 줬는지 캐묻지 않아요', two: '혼자 이어 가지 않아요. 두 사람이 다시 가요', drunk: '깨워 보고 대답이 이상하면 119를 불러요', note: '방 번호와 때, 들은 말을 적어요', saved: '책임자가 볼 수 있어요' }[v.step];
  const again = () => go({ step: 'say', told: false });
  return (
    <States demo={demo} thumb={thumb} more={{ out: '밖에 두러 감', back: '두고 옴', refund: '싫다고 함', teen: '청소년이 있음', two: '화를 냄', drunk: '몸을 못 가눔', note: '돌려줌', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${room}번 방에 술이 있어요`} title={say} sub={sub} big={['two', 'drunk'].includes(v.step)} />
        <Off demo={demo} text="적은 것은 이 기기에 남겨요. 이어지면 보내요." />
        {['say', 'out', 'teen'].includes(v.step) && <ul className="kr-places" aria-label="술을 둘 수 있는 곳">{([['방 안', false], ['카운터', false], ['가게 밖', true]] as [string, boolean][]).map(([x, ok]) => <li key={x} data-ok={ok ? '' : undefined}><i aria-hidden="true">{ok ? '○' : '×'}</i><b>{x}</b><small>{ok ? '둘 수 있어요' : x === '방 안' ? '마실 수 없어요' : '맡지 않아요'}</small></li>)}</ul>}
        {v.step === 'refund' && <p className="kr-money"><b>{comma(money)}</b>원</p>}
        {!thumb && v.step === 'say' && <><Btn main onClick={() => go({ step: 'out' })}>밖에 두러 갔어요</Btn><Btn onClick={() => go({ step: 'refund' })}>싫다고 해요</Btn><Chips legend="다른 일이 있나요?" all={['청소년이 함께 있어요', '화를 내요', '몸을 못 가눠요']} on={[]} onPick={(x) => go({ step: x === '화를 내요' ? 'two' : x === '몸을 못 가눠요' ? 'drunk' : 'teen' })} /></>}
        {!thumb && v.step === 'out' && <><Btn main onClick={() => go({ step: 'back' })}>두고 왔어요. 이어서 시작</Btn><Btn onClick={() => go({ step: 'refund' })}>다시 들고 왔어요</Btn></>}
        {!thumb && v.step === 'back' && <Btn onClick={() => go({ step: 'note' })}>적어 두기</Btn>}
        {!thumb && v.step === 'refund' && <Btn main onClick={() => go({ step: 'note' })}>돌려줬어요</Btn>}
        {!thumb && v.step === 'teen' && <><Check on={v.told} onFlip={() => go({ told: !v.told }, false)} title="책임자에게 알렸어요" note="다음 일은 책임자가 정해요" /><Btn main off={!v.told} onClick={() => go({ step: 'out' })}>밖에 두러 갔어요</Btn><Btn off={!v.told} onClick={() => go({ step: 'refund' })}>싫다고 해요</Btn></>}
        {v.step === 'two' && <Line icon="info">길을 막거나 때리려고 하면 112에 전화해요.</Line>}
        {!thumb && v.step === 'two' && <><Btn main onClick={() => go({ step: 'say' })}>둘이 왔어요. 다시 말하기</Btn><Btn onClick={() => go({ step: 'refund' })}>나가겠대요</Btn></>}
        {v.step === 'two' && <Call no="112" thumb={thumb} calm />}
        {v.step === 'drunk' && <Call no="119" thumb={thumb} />}
        {!thumb && v.step === 'drunk' && <Btn onClick={() => go({ step: 'say' })}>말과 걸음이 멀쩡해요</Btn>}
        {!thumb && v.step === 'note' && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="본 것과 때 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'saved' }))} /></>}
        {!thumb && v.step === 'saved' && <Btn onClick={again}>처음으로</Btn>}
        <Hush thumb={thumb}>{['two', 'drunk'].includes(v.step) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 방 시간 보기 ── */

export type SongRoom = { no: number; /** 남은 낸 시간(분) */ paid: number; /** 남은 덤(분) */ extra: number; /** 들어올 때 확인한 청소년 방 */ teen?: boolean };
const SONGS: SongRoom[] = [{ no: 2, paid: 4, extra: 0 }, { no: 5, paid: 12, extra: 5, teen: true }, { no: 1, paid: 41, extra: 0 }];
const clock = (m: number) => `${Math.floor((m % 1440) / 60)}:${String(m % 60).padStart(2, '0')}`;

/** 낸 시간과 덤을 나눠 보인다. 덤은 나갈 때와 닫는 때를 넘기지 않는다. */
export function SongTime({ thumb = false, rooms = SONGS, now = 1298, teenEnd = 1320, close = 1500, give = 10 }: P & { rooms?: SongRoom[]; /** 지금 때(분) */ now?: number; /** 청소년이 나갈 때 */ teenEnd?: number; close?: number; /** 한 번에 주는 덤 */ give?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ rooms, now, pick: rooms[0]?.no, told: [] as number[], added: 0 }), (s) => (({ over: { rooms: rooms.map((r, i) => (i ? r : { ...r, paid: 0 })) }, teen: { pick: 5 }, limit: { now: teenEnd, pick: 5, rooms: rooms.map((r) => (r.teen ? { ...r, paid: 0, extra: 0 } : r)).filter((r) => r.no !== 2) }, closing: { now: close - 20, pick: 1, rooms: [{ no: 1, paid: 15, extra: 0 }] }, empty: { rooms: [], pick: undefined } }) as Record<string, object>)[s] ?? {});
  const left = (r: SongRoom) => r.paid + r.extra, list = [...v.rooms].sort((a, b) => left(a) - left(b)), r = list.find((x) => x.no === v.pick) ?? list[0];
  const end = (x: SongRoom) => (x.teen ? Math.min(teenEnd, close) : close), room = r ? Math.max(0, end(r) - v.now - left(r)) : 0, can = Math.min(give, room);
  const kind = !r ? 'empty' : left(r) <= 0 ? (r.teen && v.now >= teenEnd ? 'limit' : 'over') : left(r) <= 5 ? 'soon' : 'run';
  const say = { empty: '쓰는 방이 없어요', limit: `${r?.no}번 방은 지금 나가요`, over: `${r?.no}번 방 시간이 다 됐어요`, soon: `${r?.no}번 방이 ${r ? left(r) : 0}분 뒤에 끝나요`, run: `${r?.no}번 방은 ${r ? clock(v.now + left(r)) : ''}에 끝나요` }[kind];
  const sub = { empty: '손님이 오면 여기에 보여요', limit: `청소년은 ${clock(teenEnd)}까지예요. 노래가 남았어도 나가요`, over: '부르던 노래는 끝까지 틀고 새 노래는 안 받아요', soon: '끝나기 전에 미리 알려요', run: v.added ? `덤 ${v.added}분을 넣었어요. 값은 그대로예요` : r?.teen ? `청소년이 있어 ${clock(teenEnd)}까지 쓸 수 있어요` : `${clock(close)}에 가게를 닫아요` }[kind];
  const put = (p: Partial<SongRoom>) => v.rooms.map((x) => (x === r ? { ...x, ...p } : x));
  return (
    <States demo={demo} thumb={thumb} more={{ over: '시간이 다 됨', teen: '청소년 방', limit: '청소년이 나갈 때', closing: '닫기 전', empty: '방이 비었음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`지금 ${clock(v.now)}, 쓰는 방 ${v.rooms.length}곳`} title={say} sub={sub} big={kind === 'limit'} />
        <Off demo={demo} text="시간은 이 기기에서 그대로 세요." />
        {list.length > 0 && <div className="kr-times" role="group" aria-label="방 고르기">{list.map((x) => <button key={x.no} aria-pressed={x === r} tabIndex={thumb ? -1 : undefined} data-over={left(x) <= 0 ? '' : undefined} onClick={() => go({ pick: x.no, added: 0 }, false)}><b>{`${x.no}번`}</b><i aria-hidden="true"><em style={{ width: `${Math.min(100, (x.paid / 60) * 100)}%` }} /><em data-extra="" style={{ width: `${Math.min(100, (x.extra / 60) * 100)}%` }} /></i><span>{`${left(x)}분`}</span><small>{[x.teen ? '청소년' : '', x.extra ? `덤 ${x.extra}분` : ''].filter(Boolean).join(', ')}</small></button>)}</div>}
        {!thumb && r && kind !== 'limit' && kind !== 'over' && <>{can > 0 ? <Btn main={kind === 'soon' && v.told.includes(r.no)} onClick={() => go({ rooms: put({ extra: r.extra + can }), added: can, pick: r.no })}>{`덤 ${can}분 넣기 (${clock(v.now + left(r) + can)}까지)`}</Btn> : null}{can < give && <Line icon="info">{`${can ? `${can}분만` : '덤을 더'} 넣을 수 ${can ? '있어요' : '없어요'}. ${r.teen ? '청소년은' : '가게는'} ${clock(end(r))}까지예요.`}</Line>}</>}
        {!thumb && r && kind === 'soon' && (v.told.includes(r.no) ? <Line icon="check">곧 끝난다고 알렸어요.</Line> : <Btn main onClick={() => go({ told: [...v.told, r.no] }, false)}>곧 끝난다고 알리기</Btn>)}
        {!thumb && r && (kind === 'over' || kind === 'limit') && <Btn main onClick={() => go({ rooms: v.rooms.filter((x) => x !== r), pick: undefined, added: 0 })}>나갔어요. 방이 비었어요</Btn>}
        {!thumb && kind === 'empty' && <Btn onClick={() => go({ rooms, now, pick: rooms[0]?.no, told: [], added: 0 })}>처음으로</Btn>}
        <Hush thumb={thumb}>{kind === 'limit' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 마이크 닦기 ── */

type MicStep = 'off' | 'head' | 'wipe' | 'dry' | 'wet' | 'cover' | 'sound' | 'apart' | 'done';

/** 끄고, 빼고, 닦고, 다 말라야 덮개를 씌운다. 마이크마다 따로 한다. */
export function MicCare({ thumb = false, mics = 2, spares = 1 }: P & { mics?: number; /** 마른 여벌 머리 */ spares?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ step: 'off' as MicStep, at: 1, ready: 0, spare: spares }), (s) => (({ head: { step: 'head' }, wipe: { step: 'wipe' }, dry: { step: 'dry' }, wet: { step: 'wet' }, nospare: { step: 'wet', spare: 0 }, cover: { step: 'cover' }, sound: { step: 'sound' }, apart: { step: 'apart' }, done: { step: 'done', ready: mics }, one: { step: 'done', ready: 1 } }) as Record<string, object>)[s] ?? {});
  const say = { off: '끄고 건전지를 빼요', head: '머리를 돌려 빼요', wipe: '천에 묻혀 닦아요', dry: '다 말랐나요?', wet: '그대로 두고 말려요', cover: '새 덮개를 씌워요', sound: '건전지를 넣고 소리를 들어 봐요', apart: '장갑을 끼고 봉지에 담아요', done: v.ready ? `마이크 ${v.ready}개를 내줘요` : '다른 마이크를 가져와요' }[v.step];
  const sub = { off: '켜진 채로 닦지 않아요', head: '머리와 손잡이를 따로 닦아요', wipe: '마이크에 바로 뿌리지 않아요. 소독액은 섞지 않아요', dry: '머리 안쪽까지 봐요', wet: v.spare ? `마른 여벌 머리가 ${v.spare}개 있어요` : '여벌이 없어요. 마를 때까지 한 개만 내줘요', cover: '쓴 덮개는 버려요', sound: '소리가 작으면 속이 젖은 것일 수 있어요', apart: '이 마이크는 오늘 내주지 않아요', done: v.ready < mics ? `${mics - v.ready}개는 따로 뒀거나 말리고 있어요` : '모두 닦고 덮개를 갈았어요' }[v.step];
  const next = (ready: number) => go(v.at < mics ? { step: 'off', at: v.at + 1, ready } : { step: 'done', ready });
  const line: MicStep[] = ['off', 'head', 'wipe', 'dry', 'cover', 'sound'], at = line.indexOf(v.step === 'wet' ? 'dry' : v.step), open = ['head', 'wipe', 'dry', 'wet'].includes(v.step), on = (k: string) => (k ? 'is-now' : '');
  return (
    <States demo={demo} thumb={thumb} more={{ head: '건전지 뺌', wipe: '머리 뺌', dry: '닦음', wet: '아직 젖음', nospare: '여벌 없음', cover: '마름', sound: '덮개 씌움', apart: '피나 토한 것', done: '모두 끝남', one: '한 개만' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'done' ? `마이크 ${mics}개` : `마이크 ${mics}개 가운데 ${v.at}번`} title={say} sub={sub} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요." />
        {v.step !== 'done' && <svg className="gy-pic pr-pic kr-mic" viewBox="0 0 420 130" role="img" aria-label={v.step === 'apart' ? '봉지에 담은 마이크' : open ? '머리를 뺀 마이크' : '머리와 손잡이가 붙은 마이크'}>
          <g transform={open ? 'translate(-34 0)' : undefined}><circle className={`kr-head ${on(['head', 'wipe', 'dry', 'wet'].includes(v.step) ? 'x' : '')}`} data-wet={v.step === 'dry' || v.step === 'wet' ? '' : undefined} cx="112" cy="65" r="34" /><path className="kr-mesh" d="M84 50H140M80 65H144M84 80H140M98 36V94M112 32V98M126 36V94" />{v.step === 'cover' || v.step === 'sound' ? <path className="kr-cover" d="M146 28Q66 6 66 65T146 102Z" /> : null}</g>
          <path className={`kr-grip ${on(v.step === 'wipe' ? 'x' : '')}`} d="M150 44L322 52V78L150 86Z" />
          <rect className="kr-switch" x="196" y="59" width="26" height="12" />
          <rect className={`kr-cell ${on(v.step === 'off' ? 'x' : '')}`} x={v.step === 'sound' ? 270 : 344} y="55" width="46" height="20" />
          {v.step === 'apart' && <path className="kr-bag" d="M52 14H402V118H52Z" />}
        </svg>}
        {at >= 0 && <ol className="bh-steps kr-six" aria-label="차례">{['끄기', '머리', '닦기', '말리기', '덮개', '소리'].map((x, i) => <li key={x} aria-current={i === at ? 'step' : undefined} data-done={i < at ? '' : undefined}>{x}</li>)}</ol>}
        {!thumb && v.step === 'off' && <><Btn main onClick={() => go({ step: 'head' })}>건전지를 뺐어요</Btn><Btn onClick={() => go({ step: 'apart' })}>피나 토한 것이 묻었어요</Btn></>}
        {!thumb && v.step === 'head' && <Btn main onClick={() => go({ step: 'wipe' })}>머리를 뺐어요</Btn>}
        {!thumb && v.step === 'wipe' && <Btn main onClick={() => go({ step: 'dry' })}>머리와 손잡이를 닦았어요</Btn>}
        {!thumb && v.step === 'dry' && <div className="gy-two"><Btn main onClick={() => go({ step: 'cover' })}>다 말랐어요</Btn><Btn onClick={() => go({ step: 'wet' })}>젖었거나 모르겠어요</Btn></div>}
        {!thumb && v.step === 'wet' && <>{v.spare > 0 && <Btn main onClick={() => go({ step: 'cover', spare: v.spare - 1 })}>마른 여벌 머리로 바꿨어요</Btn>}<Btn onClick={() => go({ step: 'dry' })}>다시 보기</Btn><Btn onClick={() => next(v.ready)}>말려 두고 넘어가기</Btn><Line icon="info">뜨거운 바람으로 말리지 않아요.</Line></>}
        {!thumb && v.step === 'cover' && <Btn main onClick={() => go({ step: 'sound' })}>새 덮개를 씌웠어요</Btn>}
        {!thumb && v.step === 'sound' && <div className="gy-two"><Btn main onClick={() => next(v.ready + 1)}>잘 나요</Btn><Btn onClick={() => go({ step: 'wet' })}>소리가 작아요</Btn></div>}
        {!thumb && v.step === 'apart' && <Btn main onClick={() => next(v.ready)}>따로 뒀어요</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'off', at: 1, ready: 0, spare: spares })}>다음 방 마이크 닦기</Btn>}
      </div>
    </States>
  );
}

/* ── 직원 물러나기 ── */

type AwayStep = 'out' | 'stuck' | 'hand' | 'rest' | 'write' | 'saved' | 'later';

/** 묻지 않고 먼저 나온다. 다른 두 사람이 이어받고, 적는 것은 원할 때 한다. */
export function StepAway({ thumb = false, room = 6, people = ['박 책임자', '최 직원', '정 직원'], help = '노동 상담', number = '1350' }: P & { room?: number; people?: string[]; help?: string; number?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'out' as AwayStep, two: [] as string[], rest: '', film: false, apart: false, text: '' }), (s) => { const two = people.slice(0, 2); return ({ stuck: { step: 'stuck' }, hand: { step: 'hand' }, rest: { step: 'rest', two }, write: { step: 'write', two, rest: '1시간' }, failed: { step: 'write', two, rest: '1시간', text: '6번 방에서 손목을 잡혔어요.' }, saved: { step: 'saved', two, rest: '1시간' }, later: { step: 'later', two, rest: '1시간' } } as Record<string, object>)[s] ?? {}; });
  const say = { out: '지금 방에서 나와요', stuck: '112에 전화해요', hand: '다른 두 사람이 이어받아요', rest: '얼마나 쉴지 골라요', write: '적고 싶으면 적어요', saved: '적었어요', later: '나중에 적어도 돼요' }[v.step];
  const sub = { out: '무슨 일인지는 나중에요. 허락도 필요 없어요', stuck: `${room}번 방에서 못 나간다고 말해요. 밖에서는 둘이 문을 열어요`, hand: '겪은 사람은 그 방에 다시 가지 않아요', rest: '일한 시간에서 빼지 않아요', write: '내 말로 써요. 책임자만 봐요', saved: '신고할지는 직접 정해요', later: '기다릴게요. 신고할지는 직접 정해요' }[v.step];
  const calm = ['rest', 'write', 'saved', 'later'].includes(v.step);
  return (
    <States demo={demo} thumb={thumb} more={{ stuck: '못 나감', hand: '나옴', rest: '이어받음', write: '쉬는 중', saved: '적음', later: '나중에' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${room}번 방`} title={say} sub={sub} big={v.step === 'out' || v.step === 'stuck'} />
        <Off demo={demo} text="전화는 걸 수 있어요. 적은 것은 이어지면 보내요." />
        {v.step === 'stuck' && <Call no="112" thumb={thumb} />}
        {!thumb && v.step === 'out' && <><Btn main onClick={() => go({ step: 'hand' })}>나왔어요</Btn><Btn onClick={() => go({ step: 'stuck' })}>못 나가게 막아요</Btn></>}
        {!thumb && v.step === 'stuck' && <Btn onClick={() => go({ step: 'hand' })}>나왔어요</Btn>}
        {!thumb && v.step === 'hand' && <><Chips legend="방에 갈 두 사람" all={people} on={v.two} onPick={(x) => go({ two: v.two.includes(x) ? v.two.filter((y) => y !== x) : [...v.two, x].slice(-2) }, false)} /><Btn main off={v.two.length < 2} onClick={() => go({ step: 'rest' })}>{v.two.length < 2 ? `${2 - v.two.length}명 더 골라요` : '이어받았어요'}</Btn></>}
        {calm && <Kv rows={[['이어받은 사람', v.two.join(', ')], ...(v.rest && v.step !== 'rest' ? [['쉬는 시간', v.rest] as [string, ReactNode]] : [])]} />}
        {!thumb && v.step === 'rest' && <><Chips legend="쉬는 시간" all={['30분', '1시간', '오늘은 그만']} on={[v.rest]} onPick={(rest) => go({ rest }, false)} /><Btn main off={!v.rest} onClick={() => go({ step: 'write' })}>쉬러 가기</Btn></>}
        {!thumb && v.step === 'write' && <><Field label="있었던 일" rows={3} value={v.text} onChange={(text) => go({ text }, false)} hint="왜 그랬는지는 묻지 않아요" /><Fail on={send.failed}>보내지 못했어요. 쓴 글은 그대로 있어요</Fail><Go send={send} demo={keep(demo)} off={!v.text.trim()} label="책임자에게 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'saved' }))} /><Btn onClick={() => go({ step: 'later' })}>나중에 적기</Btn></>}
        {!thumb && ['saved', 'later'].includes(v.step) && <><div role="group" aria-label="책임자가 할 일"><Check on={v.film} onFlip={() => go({ film: !v.film }, false)} title="영상이 지워지지 않게 남겼어요" note="책임자가 해요" /><Check on={v.apart} onFlip={() => go({ apart: !v.apart }, false)} title="그 손님을 다시 맡지 않게 했어요" note="책임자가 해요" /></div>{v.step === 'later' && <Btn onClick={() => go({ step: 'write' })}>지금 적기</Btn>}</>}
        {calm && v.step !== 'rest' && <><Call no="112" thumb={thumb} calm /><Call no={number} name={help} thumb={thumb} calm /></>}
        <Hush thumb={thumb}>{v.step === 'stuck' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 잠든 손님 깨우기 ── */

const SIGNS = ['말이 이상해요', '계속 토해요', '몸이 차고 입술이 파래요', '숨이 느리거나 고르지 않아요'];
type WakeStep = 'call' | 'tap' | 'talk' | 'ill' | 'breath' | 'side' | 'press' | 'home' | 'given' | 'saved';

/** 두드려도 안 깨면 자게 두지 않는다. 깨어나도 말과 몸을 한 번 더 본다. */
export function WakeCheck({ thumb = false, room = 3, signs = SIGNS, beat = '100번에서 120번' }: P & { room?: number; signs?: string[]; beat?: string } = {}) {
  const { v, go, demo, send, title } = useDesk(() => ({ step: 'call' as WakeStep, called: false, way: '' }), (s) => (({ tap: { step: 'tap' }, talk: { step: 'talk' }, ill: { step: 'ill' }, breath: { step: 'breath' }, side: { step: 'side', called: true }, press: { step: 'press' }, home: { step: 'home' }, given: { step: 'given', called: true }, failed: { step: 'given', called: true }, saved: { step: 'saved' } }) as Record<string, object>)[s] ?? {});
  const say = { call: '노래를 끄고 크게 불러요', tap: '어깨를 두드려요', talk: '해당하는 것이 있나요?', ill: '119를 부르고 곁에 있어요', breath: '숨을 쉬나요?', side: '옆으로 눕혀요', press: '가슴을 눌러요', home: '돌아갈 길을 물어요', given: '본 것과 때를 적어요', saved: '방이 비었어요' }[v.step];
  const sub = { call: '둘이 가고 문은 열어 둬요', tap: '두 번 불러도 안 깨면 자는 것이 아닐 수 있어요', talk: '눈을 떴어도 말과 몸을 한 번 더 봐요', ill: '앉히고 따뜻하게 덮어요. 커피와 찬물은 안 돼요', breath: '열을 셀 동안 가슴이 오르내리는지 봐요', side: '토해도 숨이 막히지 않게 해요. 곁에서 숨을 계속 봐요', press: `한 분에 ${beat}. 구급대가 올 때까지 이어 가요`, home: '물을 주고 운전은 하지 않게 해요', given: '주머니와 가방은 뒤지지 않아요', saved: '두고 간 것이 있는지 봐요' }[v.step];
  const urgent = ['ill', 'breath', 'side', 'press'].includes(v.step), pose = v.step === 'press' ? 'press' : v.step === 'side' ? 'side' : v.step === 'ill' ? 'sit' : 'lie';
  return (
    <States demo={demo} thumb={thumb} more={{ tap: '안 깸', talk: '눈을 뜸', ill: '말이 이상함', breath: '두드려도 안 깸', side: '숨은 쉼', press: '숨 없음', home: '멀쩡히 깸', given: '구급대에 넘김', saved: '나감' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'saved' ? `${room}번 방` : v.called ? '119에 전화함' : `${room}번 방에서 손님이 잠들었어요`} title={say} sub={sub} big={urgent} />
        <Off demo={demo} text="전화는 걸 수 있어요. 적은 것은 이어지면 보내요." />
        {['breath', 'side', 'press', 'ill'].includes(v.step) && <svg className="gy-pic pr-pic bh-man" viewBox="0 0 420 150" role="img" aria-label={{ lie: '바로 누운 사람', press: '누운 사람의 가슴을 누름', side: '옆으로 누운 사람', sit: '앉은 사람' }[pose]}>
          <path className="bh-tubline" d="M30 132H390" />
          {(pose === 'lie' || pose === 'press') && <><circle className="bh-head" cx="110" cy="106" r="17" /><path className="bh-body" d="M134 110H310" /></>}
          {pose === 'press' && <><path className="bh-help" d="M186 98V50L240 40L262 108" /><circle className="bh-helphead" cx="200" cy="26" r="15" /><path className="bh-arrow" d="M160 40V88M148 76L160 88L172 76" /></>}
          {pose === 'side' && <><circle className="bh-head" cx="110" cy="108" r="17" /><path className="bh-body" d="M134 112H216L252 86L280 114H318M168 110L150 88" /></>}
          {pose === 'sit' && <><circle className="bh-head" cx="196" cy="42" r="17" /><path className="bh-body" d="M196 68V112H262V126" /><path className="bh-help" d="M174 70V128" /></>}
        </svg>}
        {v.step === 'talk' && <ul className="bh-asks">{signs.map((x) => <li key={x}>{x}</li>)}</ul>}
        {!thumb && v.step === 'call' && <div className="gy-two"><Btn main onClick={() => go({ step: 'tap' })}>안 깨요</Btn><Btn onClick={() => go({ step: 'talk' })}>눈을 떴어요</Btn></div>}
        {!thumb && v.step === 'tap' && <div className="gy-two"><Btn main onClick={() => go({ step: 'breath' })}>그래도 안 깨요</Btn><Btn onClick={() => go({ step: 'talk' })}>눈을 떴어요</Btn></div>}
        {!thumb && v.step === 'talk' && <div className="gy-two"><Btn main onClick={() => go({ step: 'ill' })}>하나라도 있어요</Btn><Btn onClick={() => go({ step: 'ill' })}>모르겠어요</Btn><Btn onClick={() => go({ step: 'home' })}>모두 없어요</Btn></div>}
        {!thumb && v.step === 'breath' && <div className="gy-two"><Btn main onClick={() => go({ step: 'press' })}>안 쉬어요</Btn><Btn onClick={() => go({ step: 'press' })}>모르겠어요</Btn><Btn onClick={() => go({ step: 'side' })}>숨을 쉬어요</Btn></div>}
        {urgent && (v.called ? <Line icon="info">119와 이어진 전화를 끊지 않아요.</Line> : <><Call no="119" thumb={thumb} />{!thumb && <Btn onClick={() => go({ called: true }, false)}>다른 사람이 전화했어요</Btn>}</>)}
        {!thumb && v.step === 'ill' && <Btn onClick={() => go({ step: 'breath' })}>다시 잠들어 안 깨요</Btn>}
        {!thumb && v.step === 'side' && <Btn main onClick={() => go({ step: 'press' })}>숨이 멎었어요</Btn>}
        {!thumb && ['ill', 'side', 'press'].includes(v.step) && <Btn onClick={() => go({ step: 'given', called: true })}>구급대가 왔어요</Btn>}
        {!thumb && v.step === 'home' && <><Chips legend="돌아갈 길" all={['데리러 와요', '택시를 불렀어요', '함께 온 사람이 데려가요', '걸어가요']} on={[v.way]} onPick={(way) => go({ way }, false)} /><Btn main off={!v.way} onClick={() => go({ step: 'saved' })}>방에서 나갔어요</Btn><Btn onClick={() => go({ step: 'call' })}>다시 잠들었어요</Btn></>}
        {!thumb && v.step === 'given' && <><Fail on={send.failed}>적지 못했어요. 한 번 더 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="본 것과 때 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'saved' }))} /></>}
        {!thumb && v.step === 'saved' && <Btn onClick={() => go({ step: 'call', called: false, way: '' })}>처음으로</Btn>}
        <Hush thumb={thumb}>{urgent ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 삐 소리 잡기 ── */

const CAUSES: { ask: string; fix: string; k: 'aim' | 'cup' | 'two' | 'echo' }[] = [
  { ask: '마이크가 스피커를 향하나요?', fix: '스피커를 등지고 서게 해요', k: 'aim' },
  { ask: '마이크 머리를 손으로 감쌌나요?', fix: '머리 아래 손잡이를 잡게 해요', k: 'cup' },
  { ask: '안 쓰는 마이크가 켜져 있나요?', fix: '안 쓰는 마이크를 꺼요', k: 'two' },
  { ask: '메아리를 크게 했나요?', fix: '메아리를 두 칸 줄여요', k: 'echo' },
];
type HowlStep = 'howl' | 'ask' | 'fix' | 'raise' | 'done' | 'swap' | 'rest';

/** 소리부터 줄이고 까닭을 하나씩 고친다. 다시 나는 칸보다 한 칸 낮게 둔다. */
export function HowlFix({ thumb = false, start = 8, drop = 4, max = 10 }: P & { /** 지금 소리 칸 */ start?: number; /** 처음에 줄이는 칸 */ drop?: number; max?: number } = {}) {
  const low = Math.max(1, start - drop);
  const { v, go, demo, title } = useDesk(() => ({ step: 'howl' as HowlStep, vol: start, i: 0, howls: 0 }), (s) => (({ aim: { step: 'ask', vol: low }, cup: { step: 'ask', vol: low, i: 1 }, two: { step: 'ask', vol: low, i: 2 }, echo: { step: 'ask', vol: low, i: 3 }, fix: { step: 'fix', vol: low, i: 1 }, raise: { step: 'raise', vol: low + 1, i: 1 }, done: { step: 'done', vol: low + 1, howls: low + 2 }, swap: { step: 'swap', vol: low }, rest: { step: 'rest', vol: low } }) as Record<string, object>)[s] ?? {});
  const c = CAUSES[v.i];
  const say = { howl: '소리부터 줄여요', ask: c.ask, fix: c.fix, raise: '한 칸씩 올려요', done: `소리를 ${v.vol}칸에 둬요`, swap: '다른 마이크로 바꿔요', rest: '노래를 멈추고 조용한 데로 가요' }[v.step];
  const sub = { howl: `지금 ${v.vol}칸이에요. 까닭은 줄인 다음에 찾아요`, ask: `까닭 ${CAUSES.length}가지 가운데 ${v.i + 1}번째`, fix: '한 번에 하나만 고쳐요', raise: '삐 소리가 다시 나는지 들어요', done: v.howls ? `${v.howls}칸에서 다시 났어요. 그보다 낮게 둬요` : '더 키우지 않아도 잘 들려요', swap: '이 마이크는 고장이라고 적고 빼 둬요', rest: '귀가 계속 아프거나 먹먹하면 이비인후과에 가게 해요' }[v.step];
  const pic = v.step === 'howl' ? 'aim' : v.step === 'ask' ? c.k : 'good';
  return (
    <States demo={demo} thumb={thumb} more={{ aim: '스피커를 향함', cup: '머리를 감쌈', two: '마이크가 둘', echo: '메아리가 큼', fix: '고칠 것', raise: '올리는 중', done: '다시 난 뒤', swap: '못 고침', rest: '귀가 아픔' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="마이크에서 삐 소리가 나요" title={say} sub={sub} big={v.step === 'howl' || v.step === 'rest'} />
        <Off demo={demo} text="차례는 그대로 볼 수 있어요." />
        {!['swap', 'rest', 'done'].includes(v.step) && <svg className="gy-pic pr-pic kr-stage" viewBox="0 0 420 150" role="img" aria-label={{ aim: '마이크가 스피커를 향함', cup: '손이 마이크 머리를 감쌈', two: '마이크 두 개가 켜져 있음', echo: '소리가 여러 번 되돌아옴', good: '마이크가 스피커를 등짐' }[pic]}>
          <path className="kr-box" d="M24 22H92V128H24Z" /><circle className="kr-cone" cx="58" cy="90" r="22" /><circle className="kr-cone" cx="58" cy="46" r="11" />
          {pic !== 'good' && <path className={`kr-wave ${pic === 'echo' ? 'is-many' : ''}`} d="M112 62Q126 75 112 88M130 52Q152 75 130 98M148 42Q178 75 148 108" />}
          {pic === 'echo' && <path className="kr-wave" d="M396 42Q366 75 396 108M378 52Q356 75 378 98" />}
          <g transform={pic === 'good' ? 'rotate(180 280 75)' : undefined}><circle className="kr-head" cx="222" cy="75" r="22" /><path className="kr-grip" d="M246 62L340 68V82L246 88Z" /></g>
          {pic === 'cup' && <path className="kr-hand" d="M250 40Q206 30 200 62M252 112Q208 122 200 88" />}
          {pic === 'two' && <><circle className="kr-head is-off" cx="222" cy="128" r="14" /><path className="kr-grip" d="M238 119L310 123V133L238 137Z" /></>}
        </svg>}
        <div className="kr-vol" role="img" aria-label={`소리 ${max}칸 가운데 ${v.vol}칸${v.howls ? `, ${v.howls}칸에서 삐 소리` : ''}`}>{Array.from({ length: max }, (_, i) => <i key={i} data-on={i < v.vol ? '' : undefined} data-bad={(v.step === 'howl' && i < v.vol) || i + 1 === v.howls ? '' : undefined}>{i + 1 === v.vol || i + 1 === v.howls ? i + 1 : ''}</i>)}</div>
        {!thumb && v.step === 'howl' && <><Btn main onClick={() => go({ step: 'ask', vol: low, i: 0, howls: 0 })}>{`${v.vol - low}칸 줄이기`}</Btn><Btn onClick={() => go({ step: 'rest', vol: low })}>귀가 아프대요</Btn></>}
        {!thumb && v.step === 'ask' && <div className="gy-two"><Btn main onClick={() => go({ step: 'fix' })}>네</Btn><Btn onClick={() => go(v.i + 1 < CAUSES.length ? { i: v.i + 1 } : { step: 'swap' })}>아니요</Btn></div>}
        {!thumb && v.step === 'fix' && <Btn main onClick={() => go({ step: 'raise' })}>고쳤어요. 올려 보기</Btn>}
        {!thumb && v.step === 'raise' && <><Btn main off={v.vol >= start} onClick={() => go({ vol: v.vol + 1 }, false)}>한 칸 올리기</Btn><Btn onClick={() => go({ step: 'done', howls: v.vol, vol: Math.max(1, v.vol - 1) })}>다시 삐 소리가 나요</Btn><Btn onClick={() => go({ step: 'done' })}>이 크기가 좋아요</Btn></>}
        {!thumb && v.step === 'done' && <><Btn main onClick={() => go({ step: 'howl', vol: start, i: 0, howls: 0 })}>처음으로</Btn>{v.howls > 0 && v.i + 1 < CAUSES.length && <Btn onClick={() => go({ step: 'ask', i: v.i + 1 })}>다른 까닭도 찾기</Btn>}</>}
        {!thumb && v.step === 'swap' && <Btn main onClick={() => go({ step: 'raise' })}>바꿨어요. 올려 보기</Btn>}
        {!thumb && v.step === 'rest' && <Btn main onClick={() => go({ step: 'ask', i: 0 })}>쉬러 갔어요. 까닭 찾기</Btn>}
        <Hush thumb={thumb}>{v.step === 'howl' || v.step === 'rest' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 직원 귀 쉬기 ── */

export type LoudRoom = { name: string; /** 기계로 잰 소리 크기. 없으면 아직 안 잼 */ db?: number };
export type LoudLog = { room: string; db: number; min: number };
const LOUD: LoudRoom[] = [{ name: '3번 방', db: 94 }, { name: '5번 방', db: 97 }, { name: '1번 방', db: 88 }, { name: '7번 방' }];
const LOGS: LoudLog[] = [{ room: '3번 방', db: 94, min: 30 }, { room: '1번 방', db: 88, min: 60 }];

/** 소리가 3만큼 커지면 견딜 시간이 절반이 된다고 보고 있은 시간을 더한다. */
export function EarTime({ thumb = false, who = '최 직원', rooms = LOUD, logs = LOGS, base = 85, hours = 8, double = 3 }: P & { who?: string; rooms?: LoudRoom[]; logs?: LoudLog[]; /** 이 크기에서 hours 시간이 하루치 */ base?: number; hours?: number; double?: number } = {}) {
  const { v, go, demo, title } = useDesk(() => ({ logs, room: rooms[0].name, min: 10, step: 'work' as 'work' | 'quiet' | 'ring' | 'next' }), (s) => (({ empty: { logs: [] }, near: { logs: [...logs, { room: '5번 방', db: 97, min: 5 }] }, full: { logs: [...logs, { room: '5번 방', db: 97, min: 10 }] }, quiet: { step: 'quiet', logs: [...logs, { room: '5번 방', db: 97, min: 10 }] }, ring: { step: 'ring' }, next: { step: 'next' }, blank: { room: '7번 방' } }) as Record<string, object>)[s] ?? {});
  const span = (db: number) => (hours * 60) / 2 ** ((db - base) / double), part = (l: LoudLog) => (l.min / span(l.db)) * 100;
  const used = v.logs.reduce((a, l) => a + part(l), 0), pct = Math.round(used), r = rooms.find((x) => x.name === v.room) ?? rooms[0], fit = r.db === undefined ? 0 : Math.max(0, Math.floor(((100 - used) / 100) * span(r.db) + 0.001));
  const kind = v.step !== 'work' ? v.step : used >= 99.9 ? 'full' : used >= 80 ? 'near' : v.logs.length ? 'work' : 'empty';
  const say = { empty: '아직 적은 방이 없어요', work: `오늘 견딜 만큼에서 ${pct}% 찼어요`, near: `${pct}% 찼어요. 곧 바꿔요`, full: '조용한 일로 바꿔요', quiet: '조용한 일을 하고 있어요', ring: '오늘은 시끄러운 일을 멈춰요', next: '아직도 그러면 병원에 가요' }[kind];
  const sub = { empty: '시끄러운 방에 있은 시간을 적어요', work: '덜 찼다고 귀가 괜찮다는 뜻은 아니에요', near: '다 차기 전에 조용한 일로 바꿔요', full: '오늘 견딜 만큼이 다 찼어요', quiet: '오늘은 시끄러운 방에 더 가지 않아요', ring: '얼마나 찼는지와 상관없어요. 내일 다시 물어요', next: '이비인후과에서 귀를 재요. 그때까지 조용한 일을 해요' }[kind];
  const live = kind === 'empty' || kind === 'work' || kind === 'near';
  return (
    <States demo={demo} thumb={thumb} more={{ empty: '적은 것 없음', near: '거의 참', full: '다 참', quiet: '바꿈', ring: '귀에서 소리가 남', next: '다음 날에도', blank: '안 잰 방' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={who} title={say} sub={sub} big={kind === 'full' || kind === 'ring'} />
        <Off demo={demo} text="적은 것은 이 기기에 남겨요. 이어지면 보내요." />
        <div className="kr-ear" data-k={kind === 'full' || used >= 99.9 ? 'full' : used >= 80 ? 'near' : undefined} role="img" aria-label={`견딜 만큼에서 ${pct}% 참`}><span>{v.logs.map((l, i) => <i key={i} style={{ width: `${Math.min(100, part(l))}%` }} />)}</span></div>
        {v.logs.length > 0 && <ul className="kr-logs">{v.logs.map((l, i) => <li key={i}><b>{l.room}</b><span>{`${l.db}dB`}</span><span>{`${l.min}분`}</span><span>{`${Math.round(part(l))}%`}</span></li>)}</ul>}
        {!thumb && live && <><Chips legend="다음에 갈 방" all={rooms.map((x) => x.name)} on={[r.name]} onPick={(room) => go({ room }, false)} />{r.db === undefined ? <Line icon="info">소리 크기를 먼저 재요. 느낌으로 적지 않아요.</Line> : <><p className="bh-now">{`${r.db}dB라 ${fit}분까지 있을 수 있어요`}</p><Count name="있은 시간" n={v.min} min={5} max={120} step={5} unit="분" thumb={thumb} onSet={(min) => go({ min }, false)} /></>}<Btn main={kind !== 'near'} off={r.db === undefined} onClick={() => go({ logs: [...v.logs, { room: r.name, db: r.db ?? 0, min: v.min }], min: 10 })}>있은 시간 더하기</Btn></>}
        {!thumb && (kind === 'full' || kind === 'near') && <Btn main onClick={() => go({ step: 'quiet' })}>카운터 일로 바꿨어요</Btn>}
        {!thumb && (live || kind === 'full' || kind === 'quiet') && <Btn onClick={() => go({ step: 'ring' })}>귀에서 소리가 나거나 먹먹해요</Btn>}
        {!thumb && kind === 'ring' && <><Btn main onClick={() => go({ step: 'next' })}>다음 날에도 그래요</Btn><Btn onClick={() => go({ step: 'work', logs: [] })}>다음 날 괜찮아졌대요</Btn></>}
        {!thumb && (kind === 'quiet' || kind === 'next') && <Btn onClick={() => go({ step: 'work', logs: [] })}>{kind === 'quiet' ? '다음 날 다시 적기' : '병원에서 됐다고 했어요'}</Btn>}
        <Hush thumb={thumb}>{kind === 'full' || kind === 'ring' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

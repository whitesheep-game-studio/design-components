import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Ask } from './Actions';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';

/*
 * WSDS 1.21.0 캠핑·등산 8종.
 * 산과 길, 캠핑장, 위치 번호는 지어낸 예시다. 실제 위치를 읽지 않는다.
 * 걸리는 때는 5km에 한 시간, 오르막 600m마다 한 시간을 더한 어림이다. 쉬는 때는 빠져 있다.
 */
type P = { thumb?: boolean };

/** 걸리는 때(분). 쉬지 않고 걸은 짧은 어림이다. */
export const walkMinutes = (km: number, up: number) => Math.round((km / 5 + up / 600) * 60);
const hm = (m: number) => `${Math.floor(m / 60) ? `${Math.floor(m / 60)}시간` : ''}${m % 60 ? `${m >= 60 ? ' ' : ''}${m % 60}분` : ''}` || '0분';
const clock = (m: number) => { const h = Math.floor(m / 60) % 24; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m % 60 ? ` ${m % 60}분` : ''}`; };

/* ── 등산길 고르기 ── */

export type Trail = { id: string; name: string; km: number; up: number; hard: string; have: string; closed?: string; part?: string };
const TRAILS: Trail[] = [
  { id: 'valley', name: '계곡길', km: 5.2, up: 240, hard: '징검다리 두 곳', have: '화장실 2곳 · 물 있음' },
  { id: 'ridge', name: '능선길', km: 8.4, up: 620, hard: '밧줄 잡는 바위 한 곳', have: '화장실 1곳 · 물 없음', part: '전망대 가는 300m는 막혔어요' },
  { id: 'north', name: '북쪽길', km: 6.8, up: 540, hard: '돌계단 400칸', have: '화장실 1곳', closed: '산불 조심 기간이라 5월 15일까지 못 가요' },
];

/** 닫힌 길은 까닭과 함께 고를 수 없게 하고, 걸리는 때는 어림이라고 쓴다. */
export function TrailCard({ thumb = false, trails = TRAILS }: P & { trails?: Trail[] } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState(thumb ? trails[0].id : '');
  const [say, setSay] = useState('');
  const id = useId();
  const shut = demo.is('closed');
  return (
    <States demo={demo} thumb={thumb} more={{ closed: '모두 닫힘' }} show={{ loading: <Loading what="등산길" title="달빛산 길" />, empty: <Message heading="달빛산 길" icon="hiking" title="등록된 길이 없어요" text="다른 산을 찾아보세요." action="다시 보기" onAction={demo.back} />, offline: null, error: <LoadError what="등산길을" heading="달빛산 길" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="달빛산에서 고를 길" sub={shut ? '오늘은 산에 들어갈 수 없어요' : `${trails.length}개 가운데 ${trails.filter((t) => !t.closed).length}개에 갈 수 있어요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="어제 받은 내용이에요. 닫힌 길이 바뀌었을 수 있으니 입구 알림판을 보세요." />}
        {shut && <Notice title="큰비로 모든 길이 닫혔어요" text="열리는 날은 아직 정해지지 않았어요." />}
        <ul className="tr-cards">{trails.slice(0, thumb ? 2 : undefined).map((t) => { const no = shut ? '큰비로 닫혔어요' : t.closed; const on = pick === t.id && !no; return <li key={t.id} data-on={on || undefined} data-off={no ? true : undefined} aria-labelledby={`${id}${t.id}`}>
          <div className="tw-top"><h4 className="ai-grow" id={`${id}${t.id}`}>{t.name}</h4>{no ? <Mark state="bad" icon="block">못 가요</Mark> : t.part ? <Mark state="warn" icon="warning">일부 막힘</Mark> : null}</div>
          {(no || t.part) && <p>{no ?? t.part}</p>}
          <dl className="tr-three"><div><dt>거리</dt><dd>{t.km}km</dd></div><div><dt>오르막</dt><dd>{t.up}m</dd></div><div><dt>쉬지 않고</dt><dd>{hm(walkMinutes(t.km, t.up))}</dd></div></dl>
          {!thumb && <><p className="wc-muted">{t.hard} · {t.have}</p>{!no && <button className="wc-btn is-outline tw-start" aria-pressed={on} onClick={() => { setPick(on ? '' : t.id); setSay(on ? `${josa(t.name, '을/를')} 뺐어요.` : `${josa(t.name, '을/를')} 골랐어요. 돌아설 때를 정해 보세요.`); }}>{on && <Icon name="check" size={18} />}{t.name} {on ? '골랐어요' : '고르기'}</button>}</>}</li>; })}</ul>
        {!thumb && <p className="wc-muted">걸리는 때는 5km에 한 시간, 오르막 600m마다 한 시간을 더한 어림이에요. 쉬는 때를 더해 넉넉히 잡으세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 높이 그림 ── */

export type Point = { km: number; m: number; name?: string; rest?: boolean };
const PATH: Point[] = [{ km: 0, m: 180, name: '입구' }, { km: 1.2, m: 260 }, { km: 2, m: 300, name: '약수터', rest: true }, { km: 2.8, m: 520, name: '밧줄 바위' }, { km: 3.6, m: 610 }, { km: 4.2, m: 780, name: '꼭대기', rest: true }, { km: 6, m: 520 }, { km: 8.4, m: 180, name: '주차장' }];
/** 1km에 200m 넘게 오르거나 내리면 가파르다고 본다. 앱이 바꾼다. */
const steep = (a: Point, b: Point) => Math.abs(b.m - a.m) / (b.km - a.km) > 200;

/** 가파른 곳을 색과 무늬, 글로 표시하고 같은 것을 구간 목록으로도 준다. */
export function ElevationProfile({ thumb = false, path = PATH }: P & { path?: Point[] } = {}) {
  const demo = useDemoState((s) => { setAt(s === 'here' ? 3 : 0); });
  const [at, setAt] = useState(0);
  const [table, setTable] = useState(false);
  const id = useId().replace(/:/g, '');
  const far = path[path.length - 1].km, top = Math.max(...path.map((p) => p.m)), low = Math.min(...path.map((p) => p.m));
  const x = (km: number) => (km / far) * 600, y = (m: number) => 170 - ((m - low) / (top - low || 1)) * 140;
  const p = path[at], rest = path.slice(at + 1).find((q) => q.rest);
  const legs = path.slice(1).map((b, i) => ({ a: path[i], b, hard: steep(path[i], b) }));
  const up = legs.reduce((s, l) => s + Math.max(0, l.b.m - l.a.m), 0), down = legs.reduce((s, l) => s + Math.max(0, l.a.m - l.b.m), 0);
  const word = `${p.km}km, 높이 ${p.m}m${p.name ? `, ${p.name}` : ''}`;
  const key = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; const n = e.key === 'Home' ? 0 : e.key === 'End' ? path.length - 1 : d ? at + d : -1; if (n >= 0 && n < path.length) { e.preventDefault(); setAt(n); } else if (d) e.preventDefault(); };
  return (
    <States demo={demo} thumb={thumb} more={{ here: '지금 자리 있음' }} show={{ loading: <Loading what="높이 그림" shape="chart" title="능선길 높이" />, error: <LoadError what="높이 그림을" heading="능선길 높이" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`오르막 ${up}m, 내리막 ${down}m`} sub={`능선길 ${far}km · 가파른 곳 ${legs.filter((l) => l.hard).length}군데`} />
        {!table && <><div className="tr-chart" role="slider" tabIndex={thumb ? -1 : 0} aria-label="높이 그림, 화살표 키로 옮기기" aria-valuemin={0} aria-valuemax={path.length - 1} aria-valuenow={at} aria-valuetext={word} onKeyDown={key}>
          <svg viewBox="-6 0 612 178" aria-hidden="true"><defs><pattern id={`${id}h`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="8" fill="var(--ws-warning)" /></pattern></defs>
            <polygon points={`0,176 ${path.map((q) => `${x(q.km)},${y(q.m)}`).join(' ')} 600,176`} fill="var(--ws-selected)" />
            {legs.filter((l) => l.hard).map((l) => <polygon key={l.a.km} points={`${x(l.a.km)},176 ${x(l.a.km)},${y(l.a.m)} ${x(l.b.km)},${y(l.b.m)} ${x(l.b.km)},176`} fill={`url(#${id}h)`} />)}
            <polyline points={path.map((q) => `${x(q.km)},${y(q.m)}`).join(' ')} fill="none" stroke="var(--ws-primary)" strokeWidth="3" strokeLinejoin="round" />
            {path.filter((q) => q.rest).map((q) => <circle key={q.km} cx={x(q.km)} cy={y(q.m)} r="6" fill="var(--ws-surface)" stroke="var(--ws-primary)" strokeWidth="3" />)}
            {!thumb && <><line x1={x(p.km)} x2={x(p.km)} y1="4" y2="176" stroke="var(--ws-on)" strokeWidth="2" /><circle cx={x(p.km)} cy={y(p.m)} r="7" fill="var(--ws-on)" /></>}</svg>
          {!thumb && <span className="tr-hits">{path.map((q, i) => <button key={q.km} tabIndex={-1} aria-hidden="true" style={{ left: `${(x(q.km) + 6) / 6.12}%` }} onClick={() => setAt(i)} />)}</span>}</div>
          <p className="tr-ends"><span>0km</span><span>{far}km</span></p>
          <p className="tr-legend"><span><i data-k="steep" />가파른 곳</span><span><i data-k="rest" />쉬는 곳</span></p></>}
        {!thumb && !table && <div className="ai-box" aria-live="polite"><p><b>{demo.is('here') && at === 3 ? '지금 여기: ' : ''}{word}</b></p><p className="wc-muted">{rest ? `다음 쉬는 곳은 ${rest.name}, ${Math.round((rest.km - p.km) * 10) / 10}km 앞이에요` : '이 뒤로는 쉬는 곳이 없어요'}</p></div>}
        {table && <ol className="ai-list op-stock" aria-label="구간 목록">{legs.map((l) => <li key={l.a.km}><span className="ai-grow"><b>{l.a.km}~{l.b.km}km{l.b.name ? `, ${l.b.name}까지` : ''}</b><small>{l.b.m >= l.a.m ? `${l.b.m - l.a.m}m 올라가요` : `${l.a.m - l.b.m}m 내려가요`}{l.b.rest ? ' · 쉬는 곳' : ''}</small></span>{l.hard && <Mark state="warn" icon="warning">가팔라요</Mark>}</li>)}</ol>}
        {!thumb && <><button className="wc-btn is-outline tw-start" aria-pressed={table} onClick={() => setTable(!table)}>{table ? '그림으로 보기' : '구간 목록으로 보기'}</button><p className="wc-muted">높이를 잘 보이게 늘여 그렸어요. 실제 길은 그림보다 완만해요.</p></>}
      </div>
    </States>
  );
}

/* ── 걷는 중 ── */

/** 남은 거리와 때를 가장 크게 쓰고 위치 번호를 늘 보인다. 끊기면 마지막으로 안 때를 쓴다. */
export function HikeTracker({ thumb = false, km = 8.4, walked = 3.1 }: P & { km?: number; walked?: number } = {}) {
  const demo = useDemoState();
  const [stop, setStop] = useState(false);
  const [asking, setAsking] = useState(false);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const left = Math.round((km - walked) * 10) / 10;
  const lost = demo.is('nosignal'), off = demo.is('off');
  if (done && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>걷기를 끝냈어요</h3><p className="wc-muted">{walked}km · 1시간 20분</p></div><button className="wc-btn is-outline tw-start" onClick={() => { setDone(false); setStop(false); }}>이어서 걷기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ off: '길을 벗어남', nosignal: '신호 끊김', battery: '배터리 적음' }} show={{ loading: <Loading what="길" title="걷는 중" />, error: <LoadError what="길을" heading="걷는 중" retry={demo.back} /> }}>
      <div className="wc ai">
        {off && <Notice title="길에서 60m 벗어났어요" text="멈춰서 둘레를 보세요. 온 길로 돌아가는 것이 안전해요." action="온 길 보기" onAction={() => setSay('온 길을 거꾸로 보여 줘요. (예시)')} />}
        {lost && <Notice kind="offline" title="신호가 끊겼어요" text="오후 1시 10분에 있던 자리를 보여요. 지금 자리가 아니에요." />}
        {demo.is('battery') && <Notice kind="info" title="배터리가 12% 남았어요" text="화면을 끄고 걸으면 오래가요. 위치 번호를 적어 두세요." />}
        <div><p className="wc-muted">{stop ? '쉬는 중' : '남은 길'}</p><h3 className="ci-left" ref={title} tabIndex={-1}>{left}km</h3><p>쉬지 않고 {hm(walkMinutes(left, 120))} · 지금까지 {walked}km</p></div>
        <div className="st-bar" aria-hidden="true"><i style={{ flexGrow: walked }} /><i data-rest="" style={{ flexGrow: left }} /></div>
        <dl className="tr-kv"><div><dt>{lost ? '마지막 위치 번호' : '위치 번호'}</dt><dd><b className="tr-code" aria-label="다 바 삼 사 오 육 칠 팔 구 공">다바 3456 7890</b></dd></div><div><dt>돌아설 때</dt><dd>오후 2시 30분까지</dd></div><div><dt>다음 쉬는 곳</dt><dd>꼭대기, 1.1km 앞</dd></div></dl>
        {!thumb && <><div className="tr-two"><button className="wc-btn is-outline tr-tall" onClick={() => { setStop(!stop); setSay(stop ? '다시 걸어요.' : '쉬는 동안은 걷는 때로 세지 않아요.'); }}><Icon name={stop ? 'play_arrow' : 'pause'} size={20} />{stop ? '다시 걷기' : '쉬기'}</button><button className="wc-btn is-outline tr-tall" onClick={() => setAsking(true)}>끝내기</button></div>
          <button className="wc-btn is-text tw-start" onClick={() => setSay('119 신고 도우미를 열어요. 위치 번호를 읽어 주세요. (예시)')}><Icon name="call" size={18} />도움이 필요해요</button></>}
        {asking && <Ask title="걷기를 끝낼까요?" yes="끝내기" no="계속 걷기" onNo={() => setAsking(false)} onYes={() => { setAsking(false); setDone(true); setTimeout(() => title.current?.focus()); }}><p>아직 {left}km 남았어요. 끝내면 길을 벗어나도 알려 주지 않아요.</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 돌아설 때 ── */

const mins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

/** 해 지기 두 시간 전에 다 내려오도록 거꾸로 센다. */
export function turnBack(start: number, sunset: number, out: number, spare = 120) {
  const back = Math.round(out * 0.8);
  const turn = Math.min(start + out, sunset - spare - back);
  return { back, turn, reach: start + out, home: Math.min(start + out, turn) + back, tight: start + out > sunset - spare - back };
}
export function TurnaroundTime({ thumb = false, sunset = '17:17', out = 158, now = '08:00' }: P & { sunset?: string; /** 꼭대기까지 걸리는 분 */ out?: number; now?: string } = {}) {
  const [start, setStart] = useState('09:00');
  const demo = useDemoState((s) => { setStart(s === 'tight' ? '11:30' : s === 'late' ? '15:00' : '09:00'); });
  const [bell, setBell] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const sun = mins(sunset), go = start ? mins(start) : 0;
  const r = turnBack(go, sun, out);
  const late = r.turn <= go + 30;
  const save = useSend(demo);
  return (
    <States demo={demo} thumb={thumb} more={{ tight: '빠듯함', late: '너무 늦음', now: '돌아설 때가 됨' }} show={{ failed: null }}>
      <div className="wc ai">
        {!thumb && <div className="ai-field"><label htmlFor={`${id}s`}>떠나는 때</label><input id={`${id}s`} type="time" className="wc-input ci-short" value={start} min={now} aria-invalid={!start || undefined} aria-describedby={`${id}h`} onChange={(e) => { setStart(e.target.value); setBell(false); }} /><small id={`${id}h`} className={start ? '' : 'cr-warn'}>{start ? `오늘 해는 ${clock(sun)}에 져요` : '떠나는 때를 골라 주세요'}</small></div>}
        {start && <div className="ai-answer" data-kind={r.tight || demo.is('now') ? 'wait' : undefined} aria-live="polite"><p className="wc-muted">{demo.is('now') ? '지금이에요' : late ? '오늘은 어려워요' : '돌아설 때'}</p><h3 className="ci-left">{demo.is('now') ? '이제 돌아서세요' : late ? '더 짧은 길을 고르세요' : clock(r.turn)}</h3><p>{late ? `${clock(go)}에 떠나면 해 지기 전에 내려오기 어려워요.` : r.tight ? '꼭대기에 못 가도 이때는 돌아서세요.' : `꼭대기에 닿을 때예요. ${clock(r.home)}에 내려와요.`}</p></div>}
        {save.failed && <Notice title="알림을 맞추지 못했어요" text="시계 앱에 직접 맞춰 주세요." />}
        {start && !late && !thumb && <><div><h4>이렇게 셌어요</h4><ol className="de-count"><li>해가 {clock(sun)}에 지니 {clock(sun - 120)}까지 내려와요.</li><li>내려오는 데 {hm(r.back)} 걸려요. 올라간 때의 80%로 셌어요.</li><li>그래서 늦어도 {clock(sun - 120 - r.back)}에는 돌아서요.</li>{!r.tight && <li>{clock(go)}에 떠나면 꼭대기에 {clock(r.reach)}에 닿아 그보다 일러요.</li>}</ol></div>
          <button className="wc-btn is-filled tw-start" aria-pressed={bell} aria-disabled={save.busy || undefined} onClick={() => { if (bell) { setBell(false); setSay('알림을 껐어요.'); } else save.go(() => { setBell(true); setSay(`${clock(r.turn - 15)}과 ${clock(r.turn)}에 알려 드려요. (예시)`); }); }}><Icon name="notifications" size={18} />{save.busy ? '맞추는 중' : bell ? '알림 맞췄어요' : '알림 맞추기'}</button></>}
        {!thumb && <p className="wc-muted">쉬는 때는 빠진 어림이에요. 날씨가 나쁘거나 지치면 더 일찍 돌아서세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 배낭 무게 ── */

export type Pack = { id: string; name: string; g: number | null; who: string };
const PACK: Pack[] = [{ id: 'tent', name: '텐트', g: 2400, who: '하늘' }, { id: 'water', name: '물 3L', g: 3000, who: '하늘' }, { id: 'stove', name: '버너와 냄비', g: 900, who: '바다' }, { id: 'bag', name: '침낭', g: 1100, who: '바다' }, { id: 'food', name: '저녁거리', g: null, who: '바다' }];
const kg = (g: number) => `${(g / 1000).toFixed(1)}kg`;

/** 사람마다 더한 무게를 쓰고 무거운 것부터 세운다. 모르는 무게는 0으로 치지 않는다. */
export function PackWeight({ thumb = false, items = PACK, people = ['하늘', '바다', '구름'] }: P & { items?: Pack[]; people?: string[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(items);
  const [undo, setUndo] = useState<{ list: Pack[]; text: string } | null>(null);
  const [name, setName] = useState('');
  const [g, setG] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const sum = (w: string) => list.filter((p) => p.who === w).reduce((a, p) => a + (p.g ?? 0), 0);
  const dark = (w: string) => list.filter((p) => p.who === w && p.g === null).length;
  const most = Math.max(...people.map(sum), 1);
  const put = (next: Pack[], text: string) => { setUndo({ list, text }); setList(next); setSay(''); };
  const sorted = [...list].sort((a, b) => (b.g ?? -1) - (a.g ?? -1));
  const add = () => { if (!name.trim()) { setSay('무엇인지 써 주세요.'); box.current?.focus(); return; } const n = Number(g); put([...list, { id: `n${Date.now()}`, name: name.trim(), g: g && n > 0 ? Math.round(n * 1000) : null, who: people[0] }], `${josa(name.trim(), '을/를')} 넣었어요.`); setName(''); setG(''); box.current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="배낭" title="배낭 무게" />, empty: <Message heading="배낭 무게" icon="backpack" title="넣은 것이 없어요" text="무거운 것부터 적으면 나누기 쉬워요." action="적기" onAction={demo.back} />, error: <LoadError what="배낭을" heading="배낭 무게" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={head} tabIndex={-1}>모두 {kg(list.reduce((a, p) => a + (p.g ?? 0), 0))}</h3><p className="wc-muted">{list.some((p) => p.g === null) ? `무게를 모르는 것 ${list.filter((p) => p.g === null).length}개는 빠졌어요` : '넣은 것을 모두 셌어요'}</p></div>
        <ul className="tr-loads">{people.map((w) => <li key={w}><span><b>{w}</b><span>{kg(sum(w))}{dark(w) ? ` + 모르는 것 ${dark(w)}개` : ''}</span></span><span className="st-bar" aria-hidden="true"><i style={{ flexGrow: sum(w) }} /><i data-rest="" style={{ flexGrow: most - sum(w) }} /></span></li>)}</ul>
        {undo && !thumb && <div className="ai-undo" role="status"><span>{undo.text}</span><button className="wc-btn is-text" onClick={() => { setList(undo.list); setUndo(null); setSay('되돌렸어요.'); head.current?.focus(); }}>되돌리기</button></div>}
        {!thumb && <><ul className="ai-list op-stock tr-tight" aria-label="넣은 것, 무거운 차례">{sorted.map((p) => <li key={p.id}><span className="ai-grow"><b>{p.name}</b><small>{p.g === null ? '무게를 몰라요' : kg(p.g)}</small></span><select className="ws-select" aria-label={`${p.name} 드는 사람`} value={p.who} onChange={(e) => put(list.map((x) => (x.id === p.id ? { ...x, who: e.target.value } : x)), `${josa(p.name, '을/를')} ${e.target.value}에게 옮겼어요.`)}>{people.map((w) => <option key={w}>{w}</option>)}</select><button className="wc-icon-btn" aria-label={`${p.name} 빼기`} onClick={() => { put(list.filter((x) => x.id !== p.id), `${josa(p.name, '을/를')} 뺐어요.`); head.current?.focus(); }}><Icon name="close" size={20} /></button></li>)}</ul>
          <form className="wc-row tr-add" onSubmit={(e) => { e.preventDefault(); add(); }}><div className="ai-field ai-grow"><label htmlFor={`${id}n`}>더 넣을 것</label><input ref={box} id={`${id}n`} className="wc-input" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} /></div><div className="ai-field"><label htmlFor={`${id}g`}>무게(kg)</label><input id={`${id}g`} className="wc-input tr-count" inputMode="decimal" placeholder="몰라도 돼요" value={g} onChange={(e) => { if (/^\d{0,2}([.,]\d{0,2})?$/.test(e.target.value)) setG(e.target.value.replace(',', '.')); }} /></div><button className="wc-btn is-outline">넣기</button></form>
          <p className="wc-muted">얼마가 알맞은지는 사람마다 달라요. 메고 10분 걸어 보고 정하세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 야영 자리 고르기 ── */

export type Site = { id: string; x: number; y: number; ground: string; shade: string; power: boolean; water: number; fits: number; price: number; taken?: boolean };
const SITES: Site[] = [
  { id: 'A1', x: 0, y: 0, ground: '나무 바닥', shade: '그늘 많음', power: true, water: 40, fits: 4, price: 45000 }, { id: 'A2', x: 1, y: 0, ground: '나무 바닥', shade: '그늘 많음', power: true, water: 55, fits: 4, price: 45000, taken: true }, { id: 'A3', x: 2, y: 0, ground: '잔디', shade: '그늘 조금', power: false, water: 90, fits: 6, price: 38000 },
  { id: 'B1', x: 0, y: 1, ground: '자갈', shade: '그늘 없음', power: true, water: 25, fits: 2, price: 32000 }, { id: 'B2', x: 1, y: 1, ground: '자갈', shade: '그늘 없음', power: false, water: 60, fits: 4, price: 28000 }, { id: 'B3', x: 2, y: 1, ground: '잔디', shade: '그늘 많음', power: false, water: 120, fits: 4, price: 36000, taken: true },
];

/** 그림과 목록이 같은 것을 고른다. 하룻밤과 모두 더한 값을 함께 쓴다. */
export function CampsitePicker({ thumb = false, sites = SITES, nights = 2, people = 3 }: P & { sites?: Site[]; nights?: number; people?: number } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState('A1');
  const title = useRef<HTMLHeadingElement>(null);
  const hold = useSend(demo, title);
  const all = sites.map((s) => (demo.is('full') ? { ...s, taken: true } : s));
  const why = (s: Site) => (s.taken ? '찼어요' : s.fits < people ? `${s.fits}명까지라 작아요` : '');
  const s = all.find((x) => x.id === pick && !why(x));
  const free = all.filter((x) => !why(x)).length;
  const say = (x: Site) => `${x.id}, ${x.ground}, ${x.shade}, ${x.power ? '전기 있음' : '전기 없음'}, 물까지 ${x.water}m, ${why(x) || won(x.price)}`;
  return (
    <States demo={demo} thumb={thumb} more={{ full: '모두 참' }} show={{ failed: null, loading: <Loading what="자리" shape="tiles" title="자리 고르기" />, offline: null, error: <LoadError what="자리를" heading="자리 고르기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{hold.done && s ? `${s.id} 자리를 10분 동안 맡아 뒀어요` : free ? `고를 수 있는 자리 ${free}개` : '자리가 모두 찼어요'}</h3><p className="wc-muted">{hold.done ? '아직 예약한 것은 아니에요. 돈을 내야 예약돼요. (예시)' : `1월 9일부터 ${nights}박 · ${people}명`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 9시에 받은 자리예요. 고른 것은 이어진 뒤에 맡을 수 있어요." />}
        {hold.failed && <Notice title={`${pick} 자리를 맡지 못했어요`} text="방금 다른 사람이 골랐을 수 있어요. 다시 누르거나 다른 자리를 고르세요." />}
        <div className="tr-camp" role="group" aria-label="자리 그림"><span className="tr-water"><Icon name="water_drop" size={16} />물과 화장실</span>{all.map((x) => { const no = why(x); return <button key={x.id} style={{ gridColumn: x.x + 1, gridRow: x.y + 2 }} aria-pressed={pick === x.id && !no} aria-disabled={!!no || undefined} tabIndex={thumb ? -1 : 0} aria-label={say(x)} data-off={no ? true : undefined} onClick={() => { if (!no) { setPick(x.id); hold.reset(); } }}><b>{x.id}</b><small>{no ? (x.taken ? '찼어요' : '작아요') : x.ground}</small></button>; })}</div>
        {!thumb && <ul className="ai-list op-stock" aria-label="자리 목록">{all.map((x) => { const no = why(x); return <li key={x.id}><label className="tr-radio"><input type="radio" name="site" disabled={!!no} checked={pick === x.id && !no} onChange={() => { setPick(x.id); hold.reset(); }} /><span className="ai-grow"><b>{x.id} · {x.ground}</b><small>{x.shade} · {x.power ? '전기 있음' : '전기 없음'} · 물까지 {x.water}m</small></span></label><span>{no || `하룻밤 ${won(x.price)}`}</span></li>; })}</ul>}
        {!thumb && (s ? <div className="ai-box"><p><b>{s.id}, {nights}박 모두 {won(s.price * nights)}</b></p><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={hold.busy || hold.done || undefined} onClick={() => { if (!hold.done) hold.go(); }}>{hold.busy ? '맡는 중' : hold.done ? '맡아 뒀어요' : '이 자리 맡기'}</button></div> : free === 0 ? <button className="wc-btn is-outline tw-start" onClick={demo.back}>다른 날 보기</button> : <p>자리를 하나 골라 주세요.</p>)}
        <Say thumb={thumb}>{hold.busy ? '맡는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 불 피우기 전에 ── */

const SPOT = [['camp', '캠핑장 화로 자리', ''], ['own', '캠핑장 맨바닥', '바닥에 바로 피우면 안 돼요. 화로 받침을 쓰는 자리로 옮기세요.'], ['hill', '산이나 숲', '산에서는 허가 없이 불을 피울 수 없어요. 과태료를 낼 수 있어요.']] as const;
const BEFORE = ['물 한 통을 곁에 뒀어요', '마른 풀과 텐트에서 떨어져 있어요', '바람이 세지 않아요', '지켜볼 사람이 있어요'];
const AFTER = ['물을 천천히 부어요', '막대로 재를 저어요', '물을 한 번 더 부어요', '손등을 가까이 대서 식었는지 봐요'];

/** 안 되는 곳이면 그 말만 보인다. 텐트 안 금지는 늘 보이고, 끄는 차례까지 이어진다. */
export function FireCheck({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [spot, setSpot] = useState('camp');
  const [out, setOut] = useState(false);
  const [on, setOn] = useState<string[]>(thumb ? BEFORE.slice(0, 1) : []);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const no = SPOT.find((s) => s[0] === spot)![2];
  const windy = demo.is('windy');
  const list = out ? AFTER : BEFORE;
  const all = list.every((x) => on.includes(x));
  const flip = (v: boolean) => { setOut(v); setOn([]); setSay(''); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} more={{ windy: '바람이 셈' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{out ? (all ? '불을 다 껐어요' : '불을 끄는 차례') : no ? '여기서는 피우면 안 돼요' : windy ? '오늘은 피우지 마세요' : '불 피우기 전에'}</h3><p className="wc-muted">{out ? (all ? '떠나기 전에 한 번 더 만져 보세요' : '하나씩 하고 눌러 주세요') : no || (windy ? '바람이 1초에 9m예요. 불티가 멀리 날아가요.' : `${list.length}가지 가운데 ${on.length}가지 봤어요`)}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 없어도 볼 수 있어요" text="바람과 산불 알림은 받지 못해요. 관리소에 물어보세요." />}
        {!thumb && !out && <fieldset className="fa-set"><legend>어디서 피우나요?</legend><div className="ai-ways">{SPOT.map((s) => <button key={s[0]} className="ai-chip" aria-pressed={s[0] === spot} onClick={() => { setSpot(s[0]); setOn([]); }}>{s[1]}</button>)}</div></fieldset>}
        <p className="tr-never"><Icon name="block" size={20} /><span><b>텐트 안에서는 화로도 버너도 켜지 않아요</b> 꺼진 숯도 들이지 않아요. 냄새 없는 가스로 정신을 잃을 수 있어요.</span></p>
        {(out || (!no && !windy)) && <ul className="tw-checks">{list.slice(0, thumb ? 2 : undefined).map((x, i) => <li key={x}><label><input type="checkbox" checked={on.includes(x)} onChange={() => setOn(on.includes(x) ? on.filter((y) => y !== x) : [...on, x])} /><span className="ai-grow">{out ? `${i + 1}. ` : ''}{x}</span></label></li>)}</ul>}
        {!thumb && (out ? <button className="wc-btn is-outline tw-start" onClick={() => flip(false)}>처음으로</button> : !no && !windy && <div className="wc-row"><button className="wc-btn is-filled" disabled={!all} onClick={() => { setSay('다 봤어요. 불 곁을 떠나지 마세요. 잠들기 전에 끄는 차례를 알려 드려요. (예시)'); }}>{all ? '잠들기 전에 알리기' : `${list.length - on.length}가지 남았어요`}</button><button className="wc-btn is-outline" onClick={() => flip(true)}>불 끄는 차례 보기</button></div>)}
        {!thumb && <p className="wc-muted">다 살펴도 위험이 없어지는 것은 아니에요. 일산화탄소 경보기를 텐트에 두세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 길 상황 ── */

export type Seen = { id: string; kind: string; where: string; text: string; hours: number; who: 'park' | 'walker'; still: number };
const SEEN: Seen[] = [
  { id: 'ice', kind: '얼음', where: '약수터 위 계단', text: '그늘이라 녹지 않았어요. 아이젠을 신었어요.', hours: 5, who: 'walker', still: 4 },
  { id: 'rope', kind: '막힘', where: '전망대 가는 길', text: '난간을 고치고 있어 1월 10일까지 막아요.', hours: 26, who: 'park', still: 0 },
  { id: 'mud', kind: '진흙', where: '입구에서 1km', text: '비 온 뒤라 미끄러워요.', hours: 120, who: 'walker', still: 1 },
];
const KIND: Record<string, IconName> = { 얼음: 'ac_unit', 막힘: 'block', 진흙: 'water_drop', 나무: 'forest' };
const ago = (h: number) => (h < 1 ? '방금' : h < 24 ? `${h}시간 전` : `${Math.floor(h / 24)}일 전`);

/** 언제 본 것인지를 먼저 쓴다. 사흘이 지나면 옛것이라고 쓴다. 글이 없다고 안전하다고 하지 않는다. */
export function TrailReport({ thumb = false, reports = SEEN }: P & { reports?: Seen[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(reports);
  const [kind, setKind] = useState('');
  const [yes, setYes] = useState<string[]>([]);
  const [writing, setWriting] = useState(false);
  const [what, setWhat] = useState('얼음');
  const [where, setWhere] = useState('');
  const [tried, setTried] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const send = useSend(demo, title);
  const [say, setSay] = useState('');
  const id = useId();
  const shown = [...(demo.is('old') ? list.filter((r) => r.hours > 72) : list)].filter((r) => !kind || r.kind === kind).sort((a, b) => a.hours - b.hours);
  const fresh = shown.filter((r) => r.hours <= 72).length;
  const post = () => { setTried(true); if (!where.trim()) { box.current?.focus(); return; } send.go(() => { setList([{ id: `n${list.length}`, kind: what, where: where.trim(), text: '', hours: 0, who: 'walker', still: 0 }, ...list]); setWriting(false); setWhere(''); setTried(false); setKind(''); setSay('알렸어요. 다음에 걷는 사람이 봐요. (예시)'); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ old: '옛 글만 있음' }} show={{ failed: null, loading: <Loading what="길 상황" title="능선길 상황" />, empty: <Message heading="능선길 상황" icon="hiking" title="요즘 올라온 글이 없어요" text="길이 좋다는 뜻은 아니에요. 관리소에 물어보고 가세요." action="다시 보기" onAction={demo.back} />, offline: null, error: <LoadError what="길 상황을" heading="능선길 상황" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{fresh ? `사흘 안에 본 것 ${fresh}개` : '사흘 안에 본 것이 없어요'}</h3><p className="wc-muted">능선길 · 공원이 알린 것과 걸은 사람이 쓴 것이에요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오늘 오전에 받은 글이에요. 알리기는 이어진 뒤에 할 수 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="종류">{['', ...new Set(list.map((r) => r.kind))].map((k) => <button key={k} className="ai-chip" aria-pressed={k === kind} onClick={() => setKind(k)}>{k || '모두'}</button>)}</div>}
        <ul className="tr-seen">{shown.slice(0, thumb ? 2 : undefined).map((r) => { const y = yes.includes(r.id); return <li key={r.id}><div className="tw-top"><Icon name={KIND[r.kind] ?? 'warning'} size={24} /><div className="ai-grow"><p><time>{ago(r.hours)}</time>{r.hours > 72 && <span className="cr-warn"> · 옛 글이에요</span>} · {r.who === 'park' ? '공원이 알림' : '걸은 사람'}</p><h4>{r.where}, {r.kind}</h4>{r.text && <p>{r.text}</p>}</div></div>
          {!thumb && r.who === 'walker' && <div className="wc-row"><button className="wc-btn is-outline" aria-pressed={y} aria-label={`${r.where} ${r.kind}, 아직 그래요`} disabled={demo.is('offline')} onClick={() => setYes(y ? yes.filter((x) => x !== r.id) : [...yes, r.id])}>{y && <Icon name="check" size={18} />}아직 그래요</button><span className="wc-muted">{r.still + (y ? 1 : 0) ? `${r.still + (y ? 1 : 0)}명이 그렇다고 했어요` : '아직 아무도 답하지 않았어요'}</span></div>}</li>; })}</ul>
        {send.failed && <Notice title="알리지 못했어요" text="쓴 것은 그대로 있어요." />}
        {!thumb && (writing ? <div className="ai-box fa-form"><h4>본 것을 알려 주세요</h4><div className="ai-ways" role="group" aria-label="무엇을 봤나요?">{Object.keys(KIND).map((k) => <button key={k} className="ai-chip" aria-pressed={k === what} onClick={() => setWhat(k)}>{k}</button>)}</div>
          <div className="ai-field"><label htmlFor={`${id}w`}>어디쯤인가요?</label><input ref={box} id={`${id}w`} className="wc-input" value={where} maxLength={60} aria-invalid={(tried && !where.trim()) || undefined} aria-describedby={`${id}we`} onChange={(e) => setWhere(e.target.value)} /><small id={`${id}we`} className={tried && !where.trim() ? 'cr-warn' : ''}>{tried && !where.trim() ? '어디쯤인지 써 주세요' : '이정표나 가까운 곳 이름을 써요'}</small></div>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={post}>{send.busy ? '알리는 중' : '알리기'}</button><button className="wc-btn is-text" onClick={() => { setWriting(false); setTried(false); }}>그만두기</button></div></div> : <button className="wc-btn is-outline tw-start" onClick={() => { setWriting(true); setSay(''); send.reset(); setTimeout(() => box.current?.focus()); }}>본 것 알리기</button>)}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

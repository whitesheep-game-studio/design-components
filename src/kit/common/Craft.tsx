import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Meter, Sel, UpDown, shift } from './club';
import { hours } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { clock } from './office';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './press.css';
import './yard.css';
import './stay.css';

/*
 * WSDS 1.33.0 공예·만들기 8종.
 * 도안과 재료, 온도는 지어낸 예시다. 자주 누르는 버튼은 크게, 되돌릴 수 없는 일은 하기 전에 확인한다. 색은 이름과 기호를 늘 함께 쓴다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

type Dye = { k: string; t: string; c: string; ink: string };
/** 실의 색. 테마가 바뀌어도 그대로다. */
const DYES: Dye[] = [{ k: '가', t: '숲 초록', c: '#2f5d46', ink: '#ffffff' }, { k: '나', t: '크림', c: '#f1e7d0', ink: '#1c1b19' }, { k: '다', t: '벽돌', c: '#a4482f', ink: '#ffffff' }, { k: '라', t: '이끼', c: '#3d5a34', ink: '#ffffff' }];
const dye = (d: Dye) => ({ '--dye': d.c, '--ink': d.ink }) as CSSProperties;
/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const Swatch = ({ d }: { d: Dye }) => <span className="cr-dye" style={dye(d)} aria-hidden="true">{d.k}</span>;

/* ── 단 세기 ── */

/** 더하기를 가장 크게, 하나 빼기를 늘 곁에 둔다. 할 일이 있는 단에 오면 글로 알린다. 처음으로는 묻고 지운다. */
export function RowCounter({ thumb = false, goal = 60, round = 8, every = 6 }: P & { /** 모두 몇 단 */ goal?: number; /** 무늬 한 번이 몇 단 */ round?: number; /** 몇 단마다 코를 줄이는지 */ every?: number } = {}) {
  const [n, setN] = useState(41);
  const [ask, setAsk] = useState(false);
  const [note, setNote] = useState('');
  const [wake, setWake] = useState(true);
  const [was, setWas] = useState(0);
  const demo = useDemoState((s) => { setN(s === 'due' ? 42 : s === 'done' ? goal : s === 'zero' ? 0 : 41); setAsk(false); setNote(''); setWas(0); });
  const title = useRef<HTMLHeadingElement>(null), plus = useRef<HTMLButtonElement>(null), undo = useRef<HTMLButtonElement>(null), reset = useRef<HTMLButtonElement>(null);
  const due = n > 0 && n % every === 0 && n < goal, end = n >= goal, next = (Math.floor(n / every) + 1) * every, turn = n ? Math.floor((n - 1) / round) + 1 : 0, inTurn = n ? ((n - 1) % round) + 1 : 0;
  return (
    <States demo={demo} thumb={thumb} more={{ due: '코 줄이는 단', done: '다 뜸', zero: '시작 전' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="겨울 모자, 숲 초록" title={end ? `${goal}단을 다 떴어요` : due ? '이 단에서 코를 줄여요' : n ? '메리야스뜨기' : '첫 단을 뜨면 눌러 주세요'} sub={end ? '이제 코를 모아 마무리해요' : due ? '여덟 곳에서 두 코를 한 번에 떠요' : next < goal ? `코는 ${next}단에서 줄여요` : `${goal - n}단 더 뜨면 끝나요`} />
        <Off demo={demo} text="센 수는 이 기기에 남아요. 인터넷이 없어도 셀 수 있어요." />
        <p className="cr-row">{n}<small>단</small></p>
        {!thumb && <button ref={plus} className="wc-btn is-filled cr-plus" disabled={end} onClick={() => { setN(n + 1); setWas(0); if (n + 1 >= goal) see(title); }}><Icon name="add" size={32} />한 단 떴어요</button>}
        <Meter name="모두" text={`${goal}단 가운데 ${n}단`} parts={[n]} all={goal} />
        {n > 0 && <Line icon="repeat">무늬 {turn}번째, {round}단 가운데 {inTurn}단</Line>}
        {was > 0 && !thumb && <Undo at={undo} text="처음으로 돌렸어요" onBack={() => { setN(was); setWas(0); see(plus); }} />}
        {!thumb && <><div className="wc-row"><button className="wc-btn is-outline" aria-disabled={!n || undefined} onClick={() => { if (n) setN(n - 1); }}>하나 빼기</button><button ref={reset} className="wc-btn is-text" aria-disabled={!n || undefined} onClick={() => { if (n) setAsk(true); }}>처음으로</button></div>
          {ask && <Ask title="0단으로 돌릴까요?" no="그대로 두기" yes="처음으로" danger onNo={() => { setAsk(false); see(reset); }} onYes={() => { setWas(n); setN(0); setAsk(false); see(undo); }}><p>지금 {n}단이에요. 잘못 누른 것이면 하나 빼기를 써 주세요.</p></Ask>}
          <Field label="메모" value={note} onChange={setNote} hint="예: 38단에서 코 하나 빠뜨림" /><Check sw on={wake} onFlip={() => setWake(!wake)} title="화면 켜 두기" note="뜨는 동안 화면이 꺼지지 않아요" /></>}
        <Hush thumb={thumb}>{`${n}단${due ? ', 코를 줄이는 단' : ''}`}</Hush>
      </div>
    </States>
  );
}

/* ── 게이지 맞추기 ── */

/** 코 수가 다르다는 말로 끝내지 않고 다 떴을 때 몇 cm가 되는지로 바꿔 쓴다. */
export function GaugeCheck({ thumb = false, want = [22, 30], width = 50 }: P & { /** 도안의 10cm 안 코와 단 */ want?: [number, number]; /** 다 뜨면 되어야 하는 너비(cm) */ width?: number } = {}) {
  const [st, setSt] = useState('24');
  const [row, setRow] = useState('30');
  const [wet, setWet] = useState(true);
  const [kept, setKept] = useState(false);
  const demo = useDemoState((s) => { const v: Record<string, [string, string]> = { ok: ['22', '30'], few: ['20', '30'], rows: ['22', '26'], blank: ['', ''] }; const [a, b] = v[s] ?? ['24', '30']; setSt(a); setRow(b); setWet(s !== 'dry'); setKept(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const a = Number(st), b = Number(row), good = (v: string) => /^\d+(\.\d)?$/.test(v.trim()) && Number(v) >= 4 && Number(v) <= 80, ready = good(st) && good(row);
  const wide = ready ? Math.round((width * want[0] * 10) / a) / 10 : 0, gap = Math.round((wide - width) * 10) / 10, sOk = Math.abs(gap) < 1, rOk = Math.abs(b - want[1]) < 1;
  const say = !ready ? '조각에서 잰 수를 써 주세요' : sOk ? (rOk ? '도안과 맞아요' : '너비는 맞고 길이가 달라요') : `너비가 ${wide}cm가 돼요`;
  return (
    <States demo={demo} thumb={thumb} more={{ ok: '맞음', few: '코가 적음', rows: '단만 다름', dry: '씻기 전', blank: '재기 전' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} big={ready} over={`겨울 스웨터, 도안의 너비 ${width}cm`} title={say} sub={!ready ? '10cm 안의 코와 단을 세어요' : sOk ? (rOk ? '이 바늘로 시작해도 돼요' : '단 수 대신 길이를 재며 떠 주세요') : `도안보다 ${Math.abs(gap)}cm ${gap < 0 ? '좁아요' : '넓어요'}`} />
        <Off demo={demo} text="셈은 이 기기에서 해요. 인터넷이 없어도 돼요." />
        {!thumb && <div className="yd-two ho-two"><Field label="10cm 안의 코" unit="코" value={st} onChange={(v) => { setSt(v); setKept(false); }} hint={`도안은 ${want[0]}코`} err={!!st && !good(st) && '4부터 80까지 써 주세요'} /><Field label="10cm 안의 단" unit="단" value={row} onChange={(v) => { setRow(v); setKept(false); }} hint={`도안은 ${want[1]}단`} err={!!row && !good(row) && '4부터 80까지 써 주세요'} /></div>}
        {ready && <table className="yd-table"><thead><tr><th scope="col">무엇</th><th scope="col">도안</th><th scope="col">내 조각</th></tr></thead><tbody><tr><th scope="row">코</th><td>{want[0]}코</td><td>{sOk ? `${a}코` : <b>{a}코 (다름)</b>}</td></tr><tr><th scope="row">단</th><td>{want[1]}단</td><td>{rOk ? `${b}단` : <b>{b}단 (다름)</b>}</td></tr><tr><th scope="row">다 뜬 너비</th><td>{width}cm</td><td>{sOk ? `${wide}cm` : <b>{wide}cm (다름)</b>}</td></tr></tbody></table>}
        {ready && !sOk && <Line icon="lightbulb">코가 {gap < 0 ? '많아서 작아져요. 한 치수 굵은' : '적어서 커져요. 한 치수 가는'} 바늘로 다시 떠 보세요</Line>}
        {!thumb && <Check on={wet} onFlip={() => { setWet(!wet); setKept(false); }} title="씻고 말린 뒤에 쟀어요" note={wet ? '씻으면 크기가 달라질 수 있어서 이 값이 더 맞아요' : '씻으면 크기가 달라질 수 있어요. 씻고 말려서 한 번 더 재 주세요'} />}
        {!thumb && (kept ? <Line icon="check">바늘 4mm, {a}코 {b}단{wet ? '' : ', 씻기 전'}으로 적어 뒀어요</Line> : <button className="wc-btn is-outline tw-start" disabled={!ready} onClick={() => { setKept(true); see(title); }}>이 조각 적어 두기</button>)}
        <Hush thumb={thumb}>{ready ? `${say}.` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 뜨개 도안 ── */

type St = 'k' | 'p' | 'o' | '/';
const ST: Record<St, [string, string]> = { k: ['', '겉뜨기'], p: ['−', '안뜨기'], o: ['○', '바늘비우기'], '/': ['/', '두 코 모아뜨기'] };
/** 아래가 1단이다. 겉면에서 본 모습이고 짝수 단은 안면에서 뜬다. */
const CHART = ['ppkkkkkpp', 'ppkkkkkpp', 'pp/okkkpp', 'ppkkkkkpp', 'ppk/okkpp', 'ppkkkkkpp', 'ppkk/okpp', 'ppkkkkkpp'];
const turnOver: Record<St, St> = { k: 'p', p: 'k', o: 'o', '/': '/' };
const inWords = (r: number) => { const back = r % 2 === 0, c = [...CHART[r - 1]] as St[], l = back ? c.map((x) => turnOver[x]) : [...c].reverse(); const out: [St, number][] = []; l.forEach((x) => { const e = out[out.length - 1]; if (e && e[0] === x) e[1]++; else out.push([x, 1]); }); return out.map(([x, n]) => `${ST[x][1]} ${n}`).join(', '); };

/** 지금 단만 또렷하게 하고 같은 단을 글로도 쓴다. 겉면과 안면의 읽는 방향을 화살표와 글로 알린다. */
export function StitchChart({ thumb = false }: P = {}) {
  const [r, setR] = useState(3);
  const [zoom, setZoom] = useState(1);
  const demo = useDemoState((s) => { setR(s === 'back' ? 4 : s === 'end' ? CHART.length : 3); setZoom(1); });
  const title = useRef<HTMLHeadingElement>(null);
  const back = r % 2 === 0, all = CHART.length, w = 30, W = CHART[0].length * w + 76, H = all * w + 20, y = (n: number) => (all - n) * w + 10, now = y(r);
  const used = [...new Set(CHART.join(''))] as St[];
  return (
    <States demo={demo} thumb={thumb} more={{ back: '안면 단', end: '마지막 단' }} show={{ loading: <Loading what="도안" title="잎 무늬" shape="media" />, offline: null, error: <LoadError what="도안을" heading="잎 무늬" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`잎 무늬, ${all}단을 되풀이해요`} title={`${r}단, ${back ? '안면' : '겉면'}`} sub={back ? '왼쪽에서 오른쪽으로 읽어요' : '오른쪽에서 왼쪽으로 읽어요'} />
        <Off demo={demo} text="받아 둔 도안이에요. 끊겨도 볼 수 있어요." />
        <p className="of-ask">{inWords(r)}</p>
        <div className="cr-art" role="group" tabIndex={thumb ? undefined : 0} aria-label={`잎 무늬 도안 그림, ${zoom}배. 지금 ${r}단. 화살표 위아래로 단을 옮겨요`} onKeyDown={(e) => { const d = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0; if (!d) return; e.preventDefault(); setR(Math.min(all, Math.max(1, r + d))); }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? 420 : undefined, marginInline: 'auto' }} aria-hidden="true">
            {CHART.map((line, i) => <g key={i} className={i + 1 === r ? undefined : 'far'}>{[...line].map((c, j) => <g key={j}><rect className={`cell${i + 1 === r ? ' now' : ''}`} x={38 + j * w} y={y(i + 1)} width={w} height={w} /><text x={38 + j * w + w / 2} y={y(i + 1) + 20}>{ST[c as St][0]}</text></g>)}<text x={(i + 1) % 2 ? W - 18 : 18} y={y(i + 1) + 20}>{i + 1}</text></g>)}
            <rect className="edge" x="38" y={now} width={CHART[0].length * w} height={w} /><rect className="rep" x={38 + 2 * w} y="10" width={5 * w} height={all * w} />
          </svg>
        </div>
        {!thumb && <div className="wc-row"><button className="wc-btn is-outline" aria-disabled={r <= 1 || undefined} onClick={() => { if (r > 1) setR(r - 1); }}>앞 단</button><button className="wc-btn is-filled" onClick={() => setR(r < all ? r + 1 : 1)}>{r < all ? '다음 단' : '1단부터 다시'}</button><button className="wc-icon-btn" aria-label={zoom > 1 ? '작게 보기' : '크게 보기'} onClick={() => setZoom(zoom > 1 ? 1 : 2)}><Icon name={zoom > 1 ? 'zoom_out' : 'zoom_in'} /></button></div>}
        <section><h4>기호 뜻</h4><ul className="cr-keys">{used.map((c) => <li key={c}><b aria-hidden="true">{ST[c][0]}</b>{c === 'k' ? '빈칸, ' : ''}{ST[c][1]}</li>)}</ul><small>겉면에서 본 모습이에요. 안면에서는 겉뜨기와 안뜨기가 바뀌고, 위의 글은 바꿔서 썼어요. 점선 안의 다섯 코를 되풀이해요</small></section>
        <Hush thumb={thumb}>{`${r}단, ${back ? '안면' : '겉면'}. ${inWords(r)}`}</Hush>
      </div>
    </States>
  );
}

/* ── 실·천 보관함 ── */

type Yarn = { id: string; d: Dye; lot: string; g: number; m: number; at: string; held?: number; name: string };
const YARNS: Yarn[] = [{ id: 'a', name: '포근 양털', d: DYES[0], lot: '2214', g: 150, m: 330, at: '파란 상자' }, { id: 'b', name: '포근 양털', d: DYES[0], lot: '2307', g: 100, m: 220, at: '파란 상자' }, { id: 'c', name: '포근 양털', d: DYES[1], lot: '1180', g: 200, m: 440, at: '서랍 둘째 칸', held: 330 }, { id: 'd', name: '가는 면', d: DYES[2], lot: '0912', g: 50, m: 210, at: '서랍 셋째 칸' }];
const PLANS: [string, string, number][] = [['hat', '모자', 180], ['scarf', '목도리', 400], ['vest', '조끼', 800]];

/** 만들 것을 고르면 되는 재료와 모자란 양을 쓴다. 다른 것에 쓰기로 한 양은 빼고, 로트가 다르면 알린다. */
export function YarnStash({ thumb = false }: P = {}) {
  const [plan, setPlan] = useState('');
  const [held, setHeld] = useState<Record<string, number>>({});
  const [q, setQ] = useState('');
  const [told, setTold] = useState('');
  const demo = useDemoState((s) => { setPlan(s === 'lot' ? 'scarf' : s === 'short' ? 'vest' : ''); setHeld({}); setQ(s === 'none' ? '보라' : ''); setTold(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const need = PLANS.find((p) => p[0] === plan), left = (y: Yarn) => y.m - (y.held ?? 0) - (held[y.id] ?? 0);
  const same = (y: Yarn) => YARNS.filter((x) => x.name === y.name && x.d.k === y.d.k), pool = (y: Yarn) => same(y).reduce((a, x) => a + left(x), 0);
  const fit = (y: Yarn) => (!need ? '' : left(y) >= need[2] ? 'ok' : pool(y) >= need[2] ? 'lot' : 'short');
  const seen = YARNS.filter((y) => !q.trim() || `${y.name} ${y.d.t} ${y.at}`.includes(q.trim())), okN = seen.filter((y) => fit(y) === 'ok').length;
  return (
    <States demo={demo} thumb={thumb} more={{ lot: '로트가 섞임', short: '모자람', none: '찾은 것 없음' }} show={{ empty: <Message heading="실 보관함" icon="inventory_2" title="아직 넣은 실이 없어요" text="띠지의 이름과 로트 번호를 적어 두면 만들 때 바로 찾을 수 있어요." />, loading: <Loading what="실" title="실 보관함" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="실 보관함" title={need ? (okN ? `${need[1]}에 바로 쓸 수 있는 실 ${okN}가지` : `${need[1]}에 바로 되는 실이 없어요`) : `실 ${YARNS.length}가지`} sub={need ? `${need[1]}에는 ${need[2]}m쯤 들어요` : `남은 길이 모두 ${comma(YARNS.reduce((a, y) => a + left(y), 0))}m`} />
        <Off demo={demo} text="받아 둔 목록이에요. 고친 것은 이어지면 다른 기기에도 보여요." />
        {!thumb && <div className="yd-two ho-two"><Sel label="무엇을 만드나요?" value={plan} all={[['', '아직 안 정함'], ...PLANS.map((p) => [p[0], p[1]] as [string, string])]} onChange={(v) => { setPlan(v); setTold(''); }} /><Field label="찾기" value={q} onChange={setQ} /></div>}
        {told && <Line icon="check">{told}</Line>}
        {seen.length ? <ul className="ai-list">{seen.map((y) => { const f = fit(y), h = (y.held ?? 0) + (held[y.id] ?? 0); return <li key={y.id} className="lv-wrap"><Swatch d={y.d} /><span className="ai-grow"><b>{y.name}, {y.d.t}</b><small>남은 {left(y)}m({Math.round((left(y) / y.m) * y.g)}g), 로트 {y.lot}, {y.at}</small>{h > 0 && <small>{h}m는 다른 것에 쓰기로 했어요</small>}{f === 'lot' && <small>로트 {same(y).map((x) => x.lot).join('와 ')}을 함께 쓰면 돼요. 색이 조금 다를 수 있어요</small>}{f === 'short' && <small>{need![2] - Math.max(0, pool(y))}m 모자라요</small>}</span>{f && <Mark state={f === 'ok' ? 'ok' : 'warn'} icon={f === 'ok' ? 'check' : f === 'lot' ? 'info' : 'remove'}>{f === 'ok' ? '이걸로 돼요' : f === 'lot' ? '섞으면 돼요' : '모자라요'}</Mark>}{!thumb && f === 'ok' && <button className="wc-btn is-outline" aria-label={`${y.name} ${y.d.t}, ${need![1]}에 쓰기로 하기`} onClick={() => { setHeld({ ...held, [y.id]: (held[y.id] ?? 0) + need![2] }); setTold(`${y.name} ${y.d.t} ${need![2]}m를 ${need![1]}에 쓰기로 했어요`); setPlan(''); see(title); }}>쓰기로 하기</button>}</li>; })}</ul>
          : <><Line icon="search_off">"{q}"로 찾은 실이 없어요</Line>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setQ(''); see(title); }}>모두 보기</button>}</>}
        <Say thumb={thumb}>{told || (need ? `바로 되는 실 ${okN}가지` : '')}</Say>
      </div>
    </States>
  );
}

/* ── 옷본 치수 고르기 ── */

const PARTS = ['가슴', '허리', '엉덩이'];
type Cut = { n: string; body: number[]; done: number[] };
const CUTS: Cut[] = [{ n: '1', body: [82, 64, 88], done: [92, 76, 98] }, { n: '2', body: [86, 68, 92], done: [96, 80, 102] }, { n: '3', body: [90, 72, 96], done: [100, 84, 106] }, { n: '4', body: [95, 77, 101], done: [105, 89, 111] }];

/** 사 입는 크기와 다르다고 먼저 쓴다. 부위마다 다르면 가장 큰 것으로 자르고 줄일 곳을 알린다. */
export function PatternSize({ thumb = false, seam = false }: P & { /** 옷본에 시접이 들어 있는지 */ seam?: boolean } = {}) {
  const [v, setV] = useState(['86', '71', '92']);
  const [kept, setKept] = useState(false);
  const demo = useDemoState((s) => { setV(s === 'one' ? ['86', '68', '92'] : s === 'big' ? ['99', '80', '104'] : s === 'blank' ? ['', '', ''] : ['86', '71', '92']); setKept(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const good = (x: string) => /^\d+(\.\d)?$/.test(x.trim()) && Number(x) >= 40 && Number(x) <= 180, ready = v.every(good);
  const at = ready ? v.map((x, i) => CUTS.findIndex((c) => c.body[i] >= Number(x))) : [], over = at.some((i) => i < 0), top = ready && !over ? Math.max(...at) : -1, c = CUTS[top], small = c ? PARTS.filter((_, i) => at[i] < top) : [];
  return (
    <States demo={demo} thumb={thumb} more={{ one: '한 크기로 맞음', big: '표보다 큼', blank: '재기 전' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} big={!!c} over="봄 원피스 옷본" title={!ready ? '몸 치수를 써 주세요' : over ? '이 옷본의 표보다 커요' : `옷본 크기 ${c.n}번으로 잘라요`} sub={!ready ? '사 입는 옷의 크기와는 달라요' : over ? '넓히는 법을 아는 분께 물어보거나 다른 옷본을 찾아 주세요' : '사 입는 옷의 크기와는 달라요. 치수를 보고 골랐어요'} />
        <Off demo={demo} text="셈은 이 기기에서 해요. 인터넷이 없어도 돼요." />
        {!thumb && <div className="yd-two ho-two">{PARTS.map((p, i) => <Field key={p} label={`${p} 둘레`} unit="cm" value={v[i]} onChange={(x) => { setV(v.map((o, j) => (j === i ? x : o))); setKept(false); }} err={!!v[i] && !good(v[i]) && '40부터 180까지 써 주세요'} />)}</div>}
        {c && <><table className="yd-table"><caption className="wc-visually-hidden">부위마다 맞는 크기와 다 된 옷의 크기</caption><thead><tr><th scope="col">부위</th><th scope="col">내 몸</th><th scope="col">맞는 크기</th><th scope="col">다 된 옷</th></tr></thead><tbody>{PARTS.map((p, i) => <tr key={p}><th scope="row">{p}</th><td>{v[i]}cm</td><td>{at[i] === top ? `${CUTS[at[i]].n}번` : <b>{CUTS[at[i]].n}번 (다름)</b>}</td><td>{c.done[i]}cm</td></tr>)}</tbody></table>
          <Line icon="info">다 된 옷은 몸보다 {Math.min(...PARTS.map((_, i) => c.done[i] - Number(v[i])))}cm 이상 커요. 움직일 여유예요</Line>
          {small.length > 0 && <Line icon="content_cut">{josa(small.reduce((a, x) => `${josa(a, '과/와')} ${x}`), '은/는')} 작은 크기가 맞아요. {c.n}번으로 자르고 옆선에서 줄여 주세요</Line>}</>}
        <Line icon="priority_high" warn={!seam}>{seam ? '시접이 들어 있는 옷본이에요. 선대로 잘라 주세요' : '시접이 들어 있지 않아요. 선 밖으로 1.5cm를 더 두고 잘라 주세요'}</Line>
        {!thumb && c && (kept ? <Line icon="check">{c.n}번으로 적어 뒀어요. 몸 치수는 이 기기에만 있어요</Line> : <button className="wc-btn is-outline tw-start" onClick={() => { setKept(true); see(title); }}>{c.n}번으로 적어 두기</button>)}
        <Hush thumb={thumb}>{c ? `옷본 크기 ${c.n}번` : over ? '이 옷본의 표보다 커요.' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 마름질 배치 ── */

type Piece = { id: string; t: string; n: string; fold?: boolean; x: number; y: number; w: number; h: number };
const PIECES: Piece[] = [{ id: 'f', t: '앞판', n: '골선에 1장', fold: true, x: 0, y: 14, w: 96, h: 112 }, { id: 'b', t: '뒤판', n: '골선에 1장', fold: true, x: 0, y: 140, w: 96, h: 112 }, { id: 's', t: '소매', n: '2장', x: 112, y: 14, w: 74, h: 92 }, { id: 'p', t: '주머니', n: '2장', x: 122, y: 124, w: 52, h: 48 }];
const LOOK = ['결 방향이 모두 세로예요', '골선에 대는 조각을 확인했어요', '시접을 두고 핀을 꽂았어요'];

/** 골선은 굵은 선과 글로 알린다. 모자라면 얼마인지 쓰고 자르는 버튼을 두지 않는다. 확인할 것을 다 눌러야 켜진다. */
export function CuttingLayout({ thumb = false, need = 180 }: P & { /** 필요한 길이(cm) */ need?: number } = {}) {
  const [on, setOn] = useState('f');
  const [ok, setOk] = useState<string[]>([]);
  const [oneWay, setOneWay] = useState(false);
  const [have, setHave] = useState('200');
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const demo = useDemoState((s) => { setOn('f'); setOk(s === 'ready' ? LOOK : []); setOneWay(s === 'oneway'); setHave(s === 'short' ? '150' : '200'); setBad(false); setDone(false); });
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null), box = useRef<Box>(null);
  const want = need + (oneWay ? 30 : 0), cm = /^\d+$/.test(have.trim()) ? Number(have) : 0, lack = want - cm, p = PIECES.find((x) => x.id === on)!;
  const go = () => { if (ok.length < LOOK.length) { setBad(true); list.current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } setDone(true); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ short: '천이 모자람', oneway: '위아래 있는 무늬', ready: '확인 마침' }} show={{ loading: <Loading what="배치" title="마름질 배치" shape="media" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="봄 원피스 2번, 폭 110cm 천을 반으로 접음" title={done ? '잘랐다고 적었어요' : cm && lack > 0 ? `천이 ${lack}cm 모자라요` : `천이 ${want}cm 필요해요`} sub={done ? '남은 천은 보관함에 넣어 둘 수 있어요' : cm && lack > 0 ? `필요한 길이 ${want}cm, 가진 천 ${cm}cm` : cm ? `가진 천 ${cm}cm, ${cm - want}cm 남아요` : '가진 천의 길이를 써 주세요'} />
        <Off demo={demo} text="받아 둔 배치예요. 끊겨도 볼 수 있어요." />
        <div className="cr-art" role="img" aria-label={`반으로 접은 천 위의 옷본 배치. ${PIECES.map((x) => `${x.t} ${x.n}`).join(', ')}. 결은 모두 세로`}>
          <svg viewBox="-34 0 248 274" style={{ maxWidth: 360, marginInline: 'auto' }}><rect className="cloth" x="0" y="4" width="200" height="262" /><path className="fold" d="M0 4V266" /><text x="-16" y="140" transform="rotate(-90 -16 140)">골선(접은 곳)</text>
            {PIECES.map((x) => <g key={x.id}><rect className="part" data-on={x.id === on ? '' : undefined} x={x.x} y={x.y} width={x.w} height={x.h} rx="4" /><text x={x.x + x.w / 2} y={x.y + 20}>{x.t}</text><path className="grain" d={`M${x.x + x.w / 2} ${x.y + 28}V${x.y + x.h - 8}m-4 -6l4 6l4 -6M${x.x + x.w / 2 - 4} ${x.y + 34}l4 -6l4 6`} /></g>)}</svg>
        </div>
        {!thumb && <Sel label="조각 보기" value={on} all={PIECES.map((x) => [x.id, x.t] as [string, string])} onChange={setOn} />}
        <Line icon={p.fold ? 'priority_high' : 'content_cut'}>{p.t}: {p.n}. {p.fold ? '굵은 선에 딱 붙여요. 접은 곳은 자르지 말아 주세요' : '접은 채로 자르면 두 장이 나와요'}</Line>
        {!thumb && !done && <><Field label="가진 천의 길이" at={box} unit="cm" value={have} onChange={(v) => { setHave(v); setBad(false); }} /><Check on={oneWay} onFlip={() => { setOneWay(!oneWay); setBad(false); }} title="무늬에 위아래가 있어요" note="조각을 한 방향으로 놓아야 해서 30cm가 더 들어요" />
          {cm > 0 && lack <= 0 ? <><section><h4>자르기 전에</h4><ul ref={list} className="ai-list">{LOOK.map((x) => <li key={x}><Check on={ok.includes(x)} onFlip={() => { setOk(flip(ok, x)); setBad(false); }} title={x} /></li>)}</ul>{bad && <small className="cr-warn">아직 확인하지 않은 것이 있어요</small>}</section><small>자른 천은 되돌릴 수 없어요</small><button className="wc-btn is-filled tw-start" onClick={go}>이제 자를게요</button></> : cm > 0 && <Line icon="lightbulb">폭이 넓은 천을 쓰거나 주머니를 다른 천으로 자르면 될 수 있어요</Line>}</>}
        <Hush thumb={thumb}>{done ? '' : `${p.t}, ${p.n}`}</Hush>
      </div>
    </States>
  );
}

/* ── 가마 굽기 ── */

/** [시작부터 분, 정한 온도] */
const PATH: [number, number][] = [[0, 20], [180, 200], [420, 600], [600, 1060], [630, 1060], [1230, 60]];
const planAt = (m: number) => { const i = PATH.findIndex(([t]) => t >= m); if (i <= 0) return i ? PATH[PATH.length - 1][1] : PATH[0][1]; const [a, x] = PATH[i - 1], [b, y] = PATH[i]; return Math.round(x + ((y - x) * (m - a)) / (b - a)); };

/** 다 구웠어도 아직 뜨겁다고 먼저 쓴다. 여는 온도는 앱이 넘기고, 그 전에는 열어도 된다고 하지 않는다. */
export function KilnFiring({ thumb = false, openAt = 60 }: P & { /** 열어도 되는 온도. 가마 설명서에서 정한다 */ openAt?: number } = {}) {
  const [m, setM] = useState(500);
  const [off, setOff] = useState(0);
  const [stop, setStop] = useState(false);
  const [ask, setAsk] = useState(false);
  const demo = useDemoState((s) => { setM(({ hold: 615, cool: 900, open: 1230 } as Record<string, number>)[s] ?? 500); setOff(s === 'far' ? -85 : 0); setStop(false); setAsk(false); });
  const title = useRef<HTMLHeadingElement>(null), end = useRef<HTMLButtonElement>(null);
  const lost = demo.is('lost'), t = planAt(m) + off, start = 420, phase = stop || m > 630 ? 'cool' : m >= 600 ? 'hold' : 'heat', cold = phase === 'cool' && t <= openAt && !lost, night = m > 720;
  const x = (v: number) => 34 + (v / 1230) * 300, y = (v: number) => 150 - (v / 1100) * 134;
  const real = [...PATH.filter(([a]) => a < m), [m, t] as [number, number]];
  const head = lost ? '온도를 읽지 못하고 있어요' : cold ? `${t}도, 열어도 되는 온도예요` : phase === 'cool' ? `아직 뜨거워요, ${comma(t)}도` : `지금 ${comma(t)}도`;
  return (
    <States demo={demo} thumb={thumb} more={{ hold: '온도 지키는 중', cool: '식는 중', open: '다 식음', far: '정한 길에서 벗어남', lost: '온도를 못 읽음' }} show={{ empty: <Message heading="가마" icon="local_fire_department" title="정해 둔 굽기가 없어요" text="흙과 유약에 맞는 온도 길을 먼저 골라 주세요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} big over="초벌, 컵 12개와 접시 6개" title={head} sub={lost ? `마지막으로 읽은 값은 ${clock(start + m - 20)}에 ${comma(planAt(m - 20))}도예요` : cold ? '두꺼운 장갑을 끼고 조금만 열어 먼저 살펴 주세요' : phase === 'cool' ? `${openAt}도 아래로 식을 때까지 열지 말아 주세요` : phase === 'hold' ? `1,060도를 지키는 중. ${630 - m}분 남았어요` : `1,060도까지 ${hours(600 - m)}쯤 남았어요`} />
        <Off demo={demo} text={`${clock(start + m)}에 받은 값이에요. 가마로 가서 직접 봐 주세요.`} />
        {lost && <Notice title="가마로 가서 직접 봐 주세요" text="가마는 돌고 있을 수 있어요. 온도를 모를 때는 열지 말아 주세요." />}
        {off !== 0 && !stop && <Notice title={`정한 길보다 ${Math.abs(off)}도 ${off < 0 ? '낮아요' : '높아요'}`} text="가마로 가서 봐 주세요. 문틈이나 열선에 문제가 있을 수 있어요." />}
        {stop && <Line icon="stop_circle">가마를 멈췄어요. 멈춰도 오래 뜨거워요</Line>}
        <div className="cr-art" role="img" aria-label={`온도 길. 200도까지 천천히, 600도까지, 1,060도까지 올리고 30분 지킨 뒤 식혀요. 지금 ${lost ? '값 모름' : `${t}도`}`}><svg viewBox="-8 0 358 172"><path className="open" d={`M34 ${y(openAt)}H334`} /><path className="plan" d={`M${PATH.map(([a, b]) => `${x(a)} ${y(b)}`).join('L')}`} /><path className="real" d={`M${real.map(([a, b]) => `${x(a)} ${y(b)}`).join('L')}`} />{!lost && <circle className="dot" cx={x(m)} cy={y(t)} r="7" />}<text x="17" y={y(1060) + 4}>1,060</text><text x="17" y={y(openAt) + 4}>{openAt}</text><text x="50" y="168">오전 7시</text><text x={x(600)} y="168">오후 5시</text><text x="306" y="168">내일 새벽</text></svg></div>
        <Line icon="info">점선은 정한 길, 굵은 선은 잰 온도예요. {openAt}도는 이 가마 설명서에서 정한 여는 온도예요</Line>
        <Kv rows={[['단계', cold ? '다 식음' : phase === 'cool' ? '식는 중' : phase === 'hold' ? '온도 지키기' : '올리는 중'], ...((night ? [['지켜보는 사람', '봄이 님, 내일 아침까지']] : [['지켜보는 사람', '하늘 님, 저녁 7시까지'], ['그다음', '아직 없음']]) as [string, string][])]} />
        {!thumb && !night && <Line icon="person_off" warn>저녁 7시부터 지켜볼 사람이 없어요. 함께 쓰는 분께 물어봐 주세요</Line>}
        {!thumb && phase !== 'cool' && !ask && <button ref={end} className="wc-btn is-outline tw-start" disabled={demo.is('offline')} onClick={() => setAsk(true)}>가마 멈추기</button>}
        {ask && <Ask title="가마를 멈출까요?" no="계속 굽기" yes="멈추기" danger onNo={() => { setAsk(false); see(end); }} onYes={() => { setStop(true); setAsk(false); see(title); }}><p>급하면 가마 옆 스위치를 먼저 내려 주세요. 멈추면 처음부터 다시 구워야 할 수 있어요.</p></Ask>}
        <Hush thumb={thumb}>{head}</Hush>
      </div>
    </States>
  );
}

/* ── 줄무늬 짜기 ── */

type Band = { id: number; k: string; n: number };
const BANDS: Band[] = [{ id: 1, k: '가', n: 6 }, { id: 2, k: '나', n: 4 }, { id: 3, k: '다', n: 2 }, { id: 4, k: '나', n: 4 }];
const HAVE: Record<string, number> = { 가: 330, 나: 110, 다: 210, 라: 180 };
const lum = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const near = (a: Dye, b: Dye) => { const [x, y] = [lum(a.c), lum(b.c)].sort((p, q) => q - p); return a.k !== b.k && (x + 0.05) / (y + 0.05) < 1.5; };
const of = (k: string) => DYES.find((d) => d.k === k)!;

/** 미리 보기와 줄 목록이 함께 바뀐다. 색마다 이름과 기호를 쓰고, 드는 실을 셈해 모자라면 얼마인지 쓴다. */
export function StripePlanner({ thumb = false, times = 5, perRow = 2 }: P & { /** 몇 번 되풀이하는지 */ times?: number; /** 한 단에 드는 실(m) */ perRow?: number } = {}) {
  const [bands, setBands] = useState(BANDS);
  const [was, setWas] = useState<{ l: Band[]; t: string } | null>(null);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setBands(s === 'near' ? BANDS.map((b) => (b.id === 2 ? { ...b, k: '라' } : b)) : s === 'one' ? BANDS.slice(0, 1) : s === 'short' ? BANDS.map((b) => (b.k === '나' ? { ...b, n: 6 } : b)) : BANDS); setWas(null); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), list = useRef<HTMLOListElement>(null);
  const send = useSend(demo, title);
  const all = bands.reduce((a, b) => a + b.n, 0), uses = [...new Set(bands.map((b) => b.k))].map((k) => ({ d: of(k), m: bands.filter((b) => b.k === k).reduce((a, b) => a + b.n, 0) * times * perRow })), short = uses.filter((u) => u.m > HAVE[u.d.k]);
  const put = (l: Band[]) => { setBands(l); setWas(null); setBad(false); send.reset(); }, set = (id: number, c: Partial<Band>) => put(bands.map((b) => (b.id === id ? { ...b, ...c } : b)));
  const cut = (b: Band, i: number) => { if (bands.length < 2) { setBad(true); return; } setBands(bands.filter((x) => x.id !== b.id)); setWas({ l: bands, t: `${i + 1}번째 줄, ${josa(of(b.k).t, '을/를')} 뺐어요` }); send.reset(); see(undo); };
  const move = (i: number, to: number) => { put(shift(bands, i, to)); setTimeout(() => list.current?.children[to]?.querySelectorAll<HTMLElement>('.cb-move button')[to < i ? 0 : 1]?.focus()); };
  const close = bands.map((b, i) => (i && near(of(bands[i - 1].k), of(b.k)) ? [of(bands[i - 1].k).t, of(b.k).t] : null)).find(Boolean);
  return (
    <States demo={demo} thumb={thumb} more={{ short: '실이 모자람', near: '비슷한 두 색', one: '줄 하나' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`목도리, ${all}단을 ${times}번 되풀이`} title={send.done ? '줄무늬를 저장했어요' : short.length ? `${short.map((u) => u.d.t).join(', ')} 실이 모자라요` : '가진 실로 뜰 수 있어요'} sub={short.length ? short.map((u) => `${u.d.t} ${u.m - HAVE[u.d.k]}m`).join(', ') + ' 더 있어야 해요' : `모두 ${all * times}단`} />
        <Off demo={demo} text="바꾼 것은 기기에 남아요. 이어지면 저장할 수 있어요." />
        <div className="cr-knit" role="img" aria-label={`미리 보기, 두 번 되풀이한 모습. ${bands.map((b) => `${of(b.k).t} ${b.n}단`).join(', ')}`}>{[0, 1].flatMap((r) => bands.map((b) => <i key={`${r}${b.id}`} style={{ ...dye(of(b.k)), height: Math.max(18, b.n * 9) }}>{b.k}</i>))}</div>
        {close && <Line icon="contrast">{josa(close[0], '과/와')} {josa(close[1], '은/는')} 밝기가 비슷해서 멀리서는 한 색처럼 보일 수 있어요</Line>}
        {was && !thumb && <Undo at={undo} text={was.t} onBack={() => { setBands(was.l); setWas(null); see(title); }} />}
        {!thumb && <><ol ref={list} className="ai-list">{bands.map((b, i) => { const d = of(b.k), what = `${i + 1}번째 줄, ${d.t}`; return <li key={b.id} className="lv-wrap"><Swatch d={d} /><span className="ai-grow"><Sel hide label={`${i + 1}번째 줄 색`} value={b.k} all={DYES.map((x) => [x.k, `${x.k} ${x.t}`] as [string, string])} onChange={(k) => set(b.id, { k })} /></span><button className="wc-icon-btn" aria-label={`${what}, 빼기`} onClick={() => cut(b, i)}><Icon name="delete" size={20} /></button>
          <span className="yd-count"><button className="wc-icon-btn" aria-label={`${what} ${b.n}단, 줄이기`} aria-disabled={b.n <= 1 || undefined} onClick={() => { if (b.n > 1) set(b.id, { n: b.n - 1 }); }}><Icon name="remove" size={20} /></button><output>{b.n}단</output><button className="wc-icon-btn" aria-label={`${what} ${b.n}단, 늘리기`} aria-disabled={b.n >= 30 || undefined} onClick={() => { if (b.n < 30) set(b.id, { n: b.n + 1 }); }}><Icon name="add" size={20} /></button></span>
          <UpDown what={what} i={i} n={bands.length} onMove={(to) => move(i, to)} /></li>; })}</ol>{bad && <small className="cr-warn" role="alert">줄은 하나 이상 있어야 해요</small>}
          <button className="wc-btn is-outline tw-start" onClick={() => put([...bands, { id: Math.max(...bands.map((b) => b.id)) + 1, k: DYES.find((d) => d.k !== bands[bands.length - 1].k)!.k, n: 2 }])}><Icon name="add" size={20} />줄 더하기</button></>}
        <section><h4>드는 실</h4><ul className="ai-list">{uses.map((u) => <li key={u.d.k}><Swatch d={u.d} /><span className="ai-grow"><b>{u.d.t} {u.m}m</b><small>가진 실 {HAVE[u.d.k]}m{u.m > HAVE[u.d.k] ? `, ${u.m - HAVE[u.d.k]}m 모자라요` : ''}</small></span></li>)}</ul></section>
        {!thumb && !send.done && <>{send.failed && <Notice title="저장하지 못했어요" text="짜 놓은 줄은 그대로 있어요." />}<Go send={send} demo={demo} label="줄무늬 저장" busy="저장하는 중" again="다시 저장" onGo={() => send.go()} /></>}
        <Hush thumb={thumb}>{send.busy ? '저장하는 중이에요.' : `${all}단, ${bands.length}줄`}</Hush>
      </div>
    </States>
  );
}

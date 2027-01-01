import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Line, Off, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Fail, Hush, keep, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './hardware.css';
import './stationery.css';
import './bikeshop.css';

/*
 * WSDS 1.70.0 자전거 수리점 8종.
 * 가게와 자전거와 수는 지어낸 예시다. 압력, 두께, 힘, 늘어난 한도, 묻힐 길이는 부품마다 다르고 앱이 넘긴다.
 * 화면은 자전거가 괜찮다고 정하지 않고, 재거나 본 것을 쓴다. 손님이 잘못했다는 말을 쓰지 않는다.
 */

const Pic = ({ h, label, children }: { h: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>{children}</svg>;
const Ticks = ({ legend, all, on, set }: { legend: string; all: string[]; on: string[]; set: (v: string[]) => void }) => <div role="group" aria-label={legend}>{all.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => set(flip(on, x))} title={x} />)}</div>;
const Word = ({ x, y, end, mid, children }: { x: number; y: number; end?: boolean; mid?: boolean; children: ReactNode }) => <text className="dr-word" x={x} y={y} textAnchor={end ? 'end' : mid ? 'middle' : undefined}>{children}</text>;

/* ── 바퀴 바람 넣기 ── */

/** 타이어와 바퀴 테 가운데 낮은 한도를 쓰고, 넣은 다음 타이어가 고르게 앉았는지 본다. */
export function TireAir({ thumb = false, low = 50, high = 75, rim = 60 }: P & { /** 타이어에 적힌 범위(psi) */ low?: number; high?: number; /** 바퀴 테의 한도(psi) */ rim?: number } = {}) {
  type V = { step: 'read' | 'blank' | 'pump' | 'seat' | 'bulge' | 'done'; now: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'read', now: 35 }), (s) => (({ blank: { step: 'blank' }, low: { step: 'pump' }, fits: { step: 'pump', now: 55 }, over: { step: 'pump', now: 65 }, seat: { step: 'seat', now: 55 }, bulge: { step: 'bulge', now: 55 }, done: { step: 'done', now: 55 } }) as Record<string, Partial<V>>)[s] ?? {});
  const most = Math.min(high, rim), over = v.now > most, under = v.now < low, lower = rim < high ? '바퀴 테' : '타이어';
  const say = { read: '타이어 옆에 적힌 수가 보이나요?', blank: '손으로 눌러 짐작하지 않아요', pump: over ? `${v.now - most}psi 빼요` : under ? `${low - v.now}psi 더 넣어요` : `${v.now}psi, 범위에 들어요`, seat: '바퀴를 돌려 옆선을 봐요', bulge: '바로 바람을 빼요', done: `${v.now}psi로 넣었어요` }[v.step];
  const sub = { read: '바퀴 테에 적힌 수도 함께 봐요', blank: '만든 곳의 수를 찾거나 타이어를 바꿔요', pump: over ? `${lower}가 ${most}psi까지라 더 낮은 쪽을 따라요` : `${low}psi부터 ${most}psi까지 넣어요. ${lower}가 더 낮아요`, seat: '앞면과 뒷면 모두 선이 고른지 봐요', bulge: '불룩한 채로 두면 터질 수 있어요. 빼고 다시 끼워요', done: '옆선이 고르게 보여요' }[v.step];
  const X = (n: number) => 30 + n * 3.6, gauge = v.step === 'pump' || v.step === 'read' || v.step === 'blank', known = v.step !== 'read' && v.step !== 'blank';
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '수가 지워짐', low: '모자람', fits: '범위에 듦', over: '넘음', seat: '옆선 보기', bulge: '불룩함', done: '다 넣음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="뒷바퀴 바람" title={say} sub={sub} big={v.step === 'bulge' || v.step === 'blank' || (v.step === 'pump' && over)} />
        <Off demo={demo} text="적힌 수로 그대로 넣을 수 있어요." />
        {gauge ? <Pic h={170} label={known ? `압력 줄. 타이어 ${low}부터 ${high}, 바퀴 테 ${rim}까지, 지금 ${v.now}psi` : '아직 수를 모르는 압력 줄'}>
          {known ? <><Word x={30} y={18}>{`타이어 ${low}~${high}`}</Word><rect className="bks-band" x={X(low)} y="26" width={X(high) - X(low)} height="20" /><Word x={30} y={70}>{`바퀴 테 ${rim}까지`}</Word><rect className="bks-band" data-k="rim" x={X(0)} y="78" width={X(rim) - X(0)} height="20" /></> : <text className="gl-big" x="210" y="76" textAnchor="middle">?</text>}
          <path className="md-top" d={`M${X(0)} 126H${X(100)}`} />{[0, 20, 40, 60, 80, 100].map((n) => <g key={n}><path className="st-mark" d={`M${X(n)} 126V138`} /><Word x={X(n)} y={158} mid>{n}</Word></g>)}
          {known && <><path className="bks-limit" d={`M${X(most)} 22V126`} /><circle className="bks-now" data-k={over ? 'off' : under ? 'idle' : undefined} cx={X(v.now)} cy="126" r="13" /></>}
        </Pic> : <Pic h={190} label={v.step === 'bulge' ? '옆에서 본 바퀴. 위쪽 한 곳이 불룩해요' : '옆에서 본 바퀴. 옆선이 타이어를 따라 돌아요'}>
          <circle className="bks-tire" cx="210" cy="98" r="76" />{v.step === 'bulge' && <path className="bks-bulge" d="M232 34Q262 -8 288 30Q296 54 272 66Z" />}<circle className="bks-rim" cx="210" cy="98" r="56" /><circle className="bks-seat" data-k={v.step === 'bulge' ? 'off' : undefined} cx="210" cy="98" r="64" /><path className="st-lines" d="M210 42V154M154 98H266M170 58L250 138M250 58L170 138" /><circle className="bks-hub" cx="210" cy="98" r="8" />
        </Pic>}
        {!thumb && v.step === 'read' && <><Btn onClick={() => go({ step: 'pump' })}>보여요</Btn><Btn onClick={() => go({ step: 'blank' })}>지워졌어요</Btn></>}
        {!thumb && v.step === 'blank' && <Btn onClick={() => go({ step: 'pump' })}>만든 곳의 수를 찾았어요</Btn>}
        {!thumb && v.step === 'pump' && <><Count name="지금 압력" n={v.now} min={0} max={100} step={5} unit="psi" thumb={thumb} onSet={(now) => go({ now }, false)} /><Btn main off={over || under} onClick={() => go({ step: 'seat' })}>옆선 보기</Btn></>}
        {!thumb && v.step === 'seat' && <div className="gy-two"><Btn onClick={() => go({ step: 'done' })}>고르게 보여요</Btn><Btn onClick={() => go({ step: 'bulge' })}>불룩해요</Btn></div>}
        {!thumb && v.step === 'bulge' && <Btn main onClick={() => go({ step: 'pump', now: 0 })}>빼고 다시 끼웠어요</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'read', now: 35 })}>다른 바퀴 넣기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 펑크 고치기 ── */

export type Hole = { name: string; /** 까닭 */ why: string; /** 없앨 것 */ clear: string; /** 때우지 않고 튜브를 간다 */ swap?: boolean };
const HOLES: Hole[] = [
  { name: '바깥쪽 작은 구멍', why: '무언가 박혔을 때가 많아요', clear: '타이어에 박힌 것을 뺐어요' },
  { name: '나란한 두 줄', why: '바람이 모자라 바퀴 테에 집혔을 때가 많아요', clear: '바람을 넣을 수를 찾았어요' },
  { name: '안쪽 구멍', why: '바퀴 안쪽 띠가 밀렸을 때가 많아요', clear: '안쪽 띠를 바로 했어요' },
  { name: '밸브 옆', why: '튜브가 비뚤게 들어갔을 때가 많아요', clear: '밸브를 똑바로 세웠어요', swap: true },
  { name: '길게 찢어짐', why: '타이어가 찢어졌거나 밀려 나왔을 때가 많아요', clear: '타이어가 찢어졌는지 봤어요', swap: true },
];

/** 구멍 모양으로 까닭부터 찾고, 까닭을 없앤 다음에만 타이어를 닫는다. */
export function FlatFix({ thumb = false, holes = HOLES }: P & { holes?: Hole[] } = {}) {
  type V = { step: 'look' | 'water' | 'cause' | 'done'; at: number; did: string[] };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'look', at: -1, did: [] }), (s) => (({ water: { step: 'water' }, one: { step: 'cause', at: 0 }, slits: { step: 'cause', at: 1 }, inner: { step: 'cause', at: 2 }, valve: { step: 'cause', at: 3 }, tear: { step: 'cause', at: 4 }, half: { step: 'cause', at: 0, did: [holes[0].clear] }, done: { step: 'done', at: 0 } }) as Record<string, Partial<V>>)[s] ?? {});
  const hole = holes[v.at], tasks = hole ? [hole.clear, '천으로 타이어 안쪽을 훑었어요', hole.swap ? '새 튜브로 갈았어요' : '구멍을 때웠어요', '튜브가 집히지 않았어요'] : [], left = tasks.length - v.did.length;
  const say = { look: '구멍이 어떻게 생겼나요?', water: '물에 담가 거품을 봐요', cause: left ? (hole?.swap ? '새 튜브로 갈아요' : '까닭부터 없애고 때워요') : '이제 닫아요', done: '타이어를 닫았어요' }[v.step];
  const sub = { look: '튜브에 바람을 조금 넣고 돌려 봐요', water: '거품이 나는 곳이 구멍이에요', cause: left ? hole?.why ?? '' : '볼 것을 다 했어요', done: `${hole?.name}. ${hole?.swap ? '튜브를 갈았어요' : '때웠어요'}` }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ water: '못 찾음', one: '작은 구멍', slits: '두 줄', inner: '안쪽', valve: '밸브 옆', tear: '찢어짐', half: '고치는 중', done: '닫았음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={hole ? hole.name : '펑크 난 튜브'} title={say} sub={sub} big={v.step === 'cause' && !!hole?.swap && left > 0} />
        <Off demo={demo} text="구멍 찾기는 그대로 할 수 있어요." />
        <Pic h={200} label={hole ? `튜브 그림. ${hole.name}에 표시했어요${v.step === 'done' ? '. 고쳤어요' : ''}` : '튜브 그림. 구멍 자리는 아직 몰라요'}>
          {v.step === 'water' && <path className="bks-water" d="M60 120H360V194H60Z" />}
          <circle className="bks-tube" cx="210" cy="100" r="76" /><circle className="bks-tube-in" cx="210" cy="100" r="46" /><path className="bks-valve" d="M210 146V122" />
          {v.step === 'water' && <><circle className="bks-bubble" cx="268" cy="140" r="8" /><circle className="bks-bubble" cx="286" cy="120" r="6" /><circle className="bks-bubble" cx="278" cy="98" r="4" /></>}
          {v.step === 'look' && <text className="gl-big" x="210" y="112" textAnchor="middle">?</text>}
          {v.at === 0 && <circle className="bks-hole" cx="264" cy="46" r="7" />}{v.at === 1 && <path className="bks-slit" d="M252 40L266 54M268 30L282 44" />}{v.at === 2 && <circle className="bks-hole" cx="248" cy="74" r="7" />}{v.step !== 'done' && v.at === 3 && <path className="bks-slit" d="M224 148L236 164" />}{v.step !== 'done' && v.at === 4 && <path className="bks-slit" d="M138 76L146 62L150 68L162 48L166 56L176 42" />}
          {hole && !(hole.swap && v.step === 'done') && <circle className="bks-ring" data-k={v.step === 'done' ? 'ok' : undefined} cx={[264, 267, 248, 226, 157][v.at]} cy={[46, 42, 74, 156, 59][v.at]} r={v.at === 4 ? 32 : 24} />}
          {hole && !hole.swap && (v.step === 'done' || v.did.includes(tasks[2])) && <rect className="bks-patch" x={[264, 267, 248, 226, 157][v.at] - 14} y={[46, 42, 74, 156, 59][v.at] - 11} width="28" height="22" rx="8" />}
        </Pic>
        {!thumb && (v.step === 'look' || v.step === 'water') && <>{holes.map((h, i) => <Btn key={h.name} onClick={() => go({ step: 'cause', at: i, did: [] })}>{h.name}</Btn>)}{v.step === 'look' && <Btn onClick={() => go({ step: 'water' })}>못 찾겠어요</Btn>}</>}
        {!thumb && v.step === 'cause' && <><Line icon="info">맨손으로 훑으면 박힌 것에 다쳐요</Line><Ticks legend="닫기 전에 할 것" all={tasks} on={v.did} set={(did) => go({ did }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>타이어 닫기</Btn><Btn onClick={() => go({ step: 'look', at: -1, did: [] })}>구멍 다시 고르기</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'look', at: -1, did: [] })}>다른 튜브 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 브레이크 보기 ── */

export type Brake = { /** 패드 두께(mm) */ mm: number; oil: boolean; /** 손잡이가 핸들에 닿음 */ touch: boolean };

/** 앞과 뒤를 따로 본다. 기름이 묻었으면 두께가 남아도 바꾼다. 브레이크를 떼 달라는 부탁은 받지 않는다. */
export function BrakeStop({ thumb = false, least = 0.5, fresh = 2 }: P & { /** 이 두께부터 바꾼다(mm) */ least?: number; /** 새 패드 두께 */ fresh?: number } = {}) {
  type V = { step: 'has' | 'none' | 'hot' | 'check' | 'done'; side: '앞' | '뒤'; a: Brake; b: Brake; seen: string[]; off: boolean };
  const ok = { mm: 1.4, oil: false, touch: false };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'has', side: '앞', a: ok, b: { ...ok, mm: 0.5 }, seen: [], off: false }), (s) => (({ none: { step: 'none' }, asked: { step: 'none', off: true }, hot: { step: 'hot' }, front: { step: 'check' }, thin: { step: 'check', side: '뒤', seen: ['앞'] }, oil: { step: 'check', a: { ...ok, oil: true } }, touch: { step: 'check', a: { ...ok, touch: true } }, both: { step: 'check', side: '뒤', b: ok, seen: ['앞', '뒤'] }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const key = v.side === '앞' ? 'a' : 'b', it = v[key], thin = it.mm <= least, bad = thin || it.oil || it.touch, all = v.seen.length === 2;
  const set = (p: Partial<Brake>) => go({ [key]: { ...it, ...p }, seen: v.seen.filter((x) => x !== v.side) }, false);
  const say = { has: '앞뒤에 브레이크가 다 있나요?', none: v.off ? '브레이크는 떼지 않아요' : '브레이크를 달아요', hot: '식을 때까지 만지지 않아요', check: all ? '앞과 뒤를 다 봤어요' : it.oil ? `${v.side} 패드를 바꿔요` : thin ? `${v.side} 패드를 바꿔요` : it.touch ? `${v.side} 손잡이를 고쳐요` : `${v.side} 패드 ${it.mm}mm 남았어요`, done: '두 브레이크로 멈춰요' }[v.step];
  const sub = { has: '하나만 있으면 없는 것으로 봐요', none: v.off ? '멈출 수 없는 자전거는 길에서 탈 수 없어요. 달린 채로 고쳐 줘요' : '달 수 있는 것과 값을 먼저 말해요', hot: '방금 탔으면 판이 뜨거워요', check: all ? '새 패드는 처음에 덜 멈춰요. 길들이는 법을 말해 줘요' : it.oil ? `기름은 닦아도 남아요. ${it.mm}mm 남았어도 바꿔요` : thin ? `${it.mm}mm예요. ${least}mm부터 바꿔요` : it.touch ? '손잡이가 핸들에 닿으면 끝까지 못 잡아요' : `${least}mm가 되면 바꿔요`, done: '천천히 밀면서 앞과 뒤를 따로 잡아 봤어요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ none: '브레이크 없음', asked: '떼어 달래요', hot: '뜨거움', front: '앞 보기', thin: '얇음', oil: '기름 묻음', touch: '손잡이 닿음', both: '둘 다 봄', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'check' ? `${v.side} 브레이크` : '브레이크 보기'} title={say} sub={sub} big={v.step === 'none' || v.step === 'hot' || (v.step === 'check' && bad && !all)} />
        <Off demo={demo} text="재는 일은 그대로 할 수 있어요." />
        <Pic h={180} label={v.step === 'check' ? `앞과 뒤 패드. 앞 ${v.a.mm}mm${v.a.oil ? ', 기름 묻음' : ''}, 뒤 ${v.b.mm}mm${v.b.oil ? ', 기름 묻음' : ''}. ${least}mm부터 바꿔요` : v.step === 'none' ? '뒤가 비어 있는 브레이크' : '앞과 뒤 브레이크'}>
          {(['앞', '뒤'] as const).map((n, i) => { const k = n === '앞' ? v.a : v.b, x = 110 + i * 200, w = k.mm * 22, none = v.step === 'none' && !v.off && i === 1, weak = v.step === 'check' && (k.mm <= least || k.oil); return <g key={n}><path className="bks-disc" d={`M${x} 14V140`} />{none ? <rect className="hw-void" x={x - 66} y="40" width="132" height="76" /> : <>{[-1, 1].map((d) => { const edge = x + d * (8 + w); return <g key={d}><rect className="bks-pad" data-k={weak ? 'off' : undefined} x={Math.min(x + d * 8, edge)} y="44" width={w} height="66" /><rect className="bks-plate" x={d < 0 ? edge - 12 : edge} y="36" width="12" height="82" /></g>; })}{k.oil && v.step === 'check' && <path className="bks-oil" d={`M${x + 30} 62Q${x + 46} 84 ${x + 30} 90Q${x + 14} 84 ${x + 30} 62Z`} />}</>}<Word x={x} y={166} mid>{v.step === 'check' ? `${n} ${k.mm}mm${v.seen.includes(n) ? ' 봤음' : ''}` : n}</Word></g>; })}
        </Pic>
        {!thumb && v.step === 'has' && <><Btn onClick={() => go({ step: 'check' })}>둘 다 있어요</Btn><Btn onClick={() => go({ step: 'none', off: false })}>없는 쪽이 있어요</Btn><Btn onClick={() => go({ step: 'none', off: true })}>떼어 달래요</Btn><Btn onClick={() => go({ step: 'hot' })}>방금 타고 왔대요</Btn></>}
        {!thumb && v.step === 'none' && <Btn main={!v.off} onClick={() => go({ step: v.off ? 'has' : 'check' })}>{v.off ? '달린 채로 보기' : '달았어요'}</Btn>}
        {!thumb && v.step === 'hot' && <Btn onClick={() => go({ step: 'check' })}>식었어요</Btn>}
        {!thumb && v.step === 'check' && <><Chips legend="볼 쪽" all={['앞', '뒤']} on={[v.side]} onPick={(x) => go({ side: x as '앞' | '뒤' })} /><Count name="패드 두께" n={it.mm} min={0} max={fresh} step={0.1} unit="mm" thumb={thumb} onSet={(mm) => set({ mm })} /><Check on={it.oil} onFlip={() => set({ oil: !it.oil })} title="기름이 묻었어요" /><Check on={it.touch} onFlip={() => set({ touch: !it.touch })} title="손잡이가 핸들에 닿아요" />
          {thin || it.oil ? <Btn onClick={() => set({ mm: fresh, oil: false })}>{`${v.side} 패드 바꿨어요`}</Btn> : it.touch ? <Btn onClick={() => set({ touch: false })}>{`${v.side} 손잡이 고쳤어요`}</Btn> : !v.seen.includes(v.side) && <Btn onClick={() => go({ seen: [...v.seen, v.side], side: v.seen.length ? v.side : v.side === '앞' ? '뒤' : '앞' })}>{`${v.side} 다 봤어요`}</Btn>}
          <Btn main off={!all} onClick={() => go({ step: 'done' })}>세워 봤어요</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'has', side: '앞', a: ok, b: { ...ok, mm: 0.5 }, seen: [] })}>다른 자전거 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 볼트 힘 맞추기 ── */

/** 적힌 힘과 공구 눈금이 같아야 조인다. 마주 보는 차례로 두 바퀴를 돈다. */
export function BoltForce({ thumb = false, part = '핸들 앞 볼트', force = 5, order = [0, 3, 1, 2], rounds = 2 }: P & { part?: string; /** 부품에 적힌 힘(Nm) */ force?: number; /** 조이는 차례(왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래) */ order?: number[]; rounds?: number } = {}) {
  type V = { step: 'read' | 'unknown' | 'set' | 'turn' | 'crack' | 'done'; set: number; n: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'read', set: 8, n: 0 }), (s) => (({ unknown: { step: 'unknown' }, wrong: { step: 'set' }, same: { step: 'set', set: force }, turn: { step: 'turn', set: force, n: 1 }, second: { step: 'turn', set: force, n: order.length + 2 }, crack: { step: 'crack', set: force, n: 2 }, done: { step: 'done', set: force, n: order.length * rounds } }) as Record<string, Partial<V>>)[s] ?? {});
  const same = v.set === force, lap = Math.floor(v.n / order.length) + 1, now = v.n % order.length;
  const say = { read: '부품에 힘이 적혀 있나요?', unknown: '비슷한 부품의 수를 쓰지 않아요', set: same ? '공구와 부품이 같아요' : `공구를 ${force}Nm로 맞춰요`, turn: `${now + 1}번 볼트를 조여요`, crack: '빼서 금이 갔는지 봐요', done: `볼트 ${order.length}개를 ${force}Nm로 조였어요` }[v.step];
  const sub = { read: 'Nm 앞에 있는 수예요', unknown: '만든 곳의 설명서를 찾을 때까지 조이지 않아요', set: same ? `둘 다 ${force}Nm예요` : `지금 공구는 ${v.set}Nm예요`, turn: `${rounds}바퀴 가운데 ${lap}바퀴째. 딱 소리가 나면 멈춰요`, crack: '풀었다 다시 조여 쓰지 않아요', done: '핸들을 잡고 비틀어 도는지 봐요' }[v.step];
  const X = (n: number) => 40 + n * 17, bolts = ['turn', 'crack', 'done'].includes(v.step), start = { step: 'read' as const, set: 8, n: 0 };
  return (
    <States demo={demo} thumb={thumb} more={{ unknown: '적힌 것 없음', wrong: '눈금이 다름', same: '눈금이 같음', turn: '조이는 중', second: '두 바퀴째', crack: '더 조였음', done: '다 조임' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={part} title={say} sub={sub} big={v.step === 'unknown' || v.step === 'crack' || (v.step === 'set' && !same)} />
        <Off demo={demo} text="부품에 적힌 힘으로 그대로 조여요." />
        {bolts ? <Pic h={200} label={`볼트 ${order.length}개. ${v.step === 'done' ? '다 조였어요' : v.step === 'crack' ? '금이 갔는지 볼 부품' : `${lap}바퀴째, ${now + 1}번을 조일 차례`}`}>
          <rect className="st-body" x="110" y="10" width="200" height="180" rx="20" />{v.step === 'crack' && <path className="bks-crack" d="M206 12L194 54L216 84L198 122L212 188" />}
          {order.map((_, i) => { const turn = order.indexOf(i), x = 156 + (i % 2) * 108, y = 54 + Math.floor(i / 2) * 92, k = v.step === 'done' || turn < now ? 'ok' : v.step === 'turn' && turn === now ? 'now' : undefined; return <g key={i}><circle className="bks-bolt" data-k={k} cx={x} cy={y} r="27" /><text className="bks-num" data-k={k} x={x} y={y + 8} textAnchor="middle">{turn + 1}</text></g>; })}
        </Pic> : <Pic h={140} label={v.step === 'set' ? `힘 줄. 부품 ${force}Nm, 공구 ${v.set}Nm` : '힘 줄. 부품에 적힌 힘은 아직 몰라요'}>
          <path className="md-top" d={`M${X(0)} 76H${X(20)}`} />{[0, 5, 10, 15, 20].map((n) => <g key={n}><path className="st-mark" d={`M${X(n)} 76V90`} /><Word x={X(n)} y={110} mid>{n}</Word></g>)}
          {v.step === 'set' ? <><path className="bks-limit" d={`M${X(force)} 34V76`} /><Word x={X(force)} y={24} mid>{`부품 ${force}`}</Word><circle className="bks-now" data-k={same ? undefined : 'off'} cx={X(v.set)} cy="76" r="13" /><Word x={X(v.set)} y={134} mid>{`공구 ${v.set}`}</Word></> : <text className="gl-big" x="210" y="52" textAnchor="middle">?</text>}
        </Pic>}
        {!thumb && v.step === 'read' && <><Btn onClick={() => go({ step: 'set' })}>{`${force}Nm라고 적혀 있어요`}</Btn><Btn onClick={() => go({ step: 'unknown' })}>없어요</Btn></>}
        {!thumb && v.step === 'unknown' && <Btn onClick={() => go({ step: 'set' })}>설명서에서 찾았어요</Btn>}
        {!thumb && v.step === 'set' && <><Count name="공구 눈금" n={v.set} min={1} max={20} unit="Nm" thumb={thumb} onSet={(n) => go({ set: n }, false)} /><Btn main off={!same} onClick={() => go({ step: 'turn', n: 0 })}>조이기 시작하기</Btn></>}
        {!thumb && v.step === 'turn' && <><Btn main onClick={() => go(v.n + 1 === order.length * rounds ? { step: 'done', n: v.n + 1 } : { n: v.n + 1 }, false)}>{`${now + 1}번, 딱 소리 났어요`}</Btn><Btn onClick={() => go({ step: 'crack' })}>더 조였거나 뚝 소리가 났어요</Btn></>}
        {!thumb && v.step === 'crack' && <><Btn onClick={() => go({ step: 'turn', n: 0 })}>금이 없어요</Btn><Btn onClick={() => go(start)}>새 부품으로 바꿨어요</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다른 부품 조이기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 체인 늘어남 보기 ── */

export type Speed = { name: string; /** 바꿀 한도(%) */ limit: number };
const SPEEDS: Speed[] = [{ name: '1장', limit: 1 }, { name: '5~10장', limit: 0.75 }, { name: '11장 넘게', limit: 0.5 }];
const HOOKS: [string, number][] = [['안 걸려요', 0], ['0.5%', 0.5], ['0.75%', 0.75], ['1%', 1]];

/** 톱니 장수부터 고르고 체인 자로 잰다. 덜 늘었으면 팔지 않고, 바꿀지는 손님이 정한다. */
export function ChainStretch({ thumb = false, speeds = SPEEDS }: P & { speeds?: Speed[] } = {}) {
  type V = { step: 'speed' | 'measure' | 'ask' | 'slip' | 'wait' | 'done'; at: number; got: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'speed', at: -1, got: -1 }), (s) => (({ measure: { step: 'measure', at: 1 }, good: { step: 'measure', at: 1, got: 0.5 }, chain: { step: 'measure', at: 1, got: 0.75 }, cogs: { step: 'measure', at: 1, got: 1 }, ask: { step: 'ask', at: 1, got: 0.75 }, slip: { step: 'slip', at: 1, got: 0.75 }, wait: { step: 'wait', at: 1, got: 0.75 }, done: { step: 'done', at: 1, got: 0.75 } }) as Record<string, Partial<V>>)[s] ?? {});
  const limit = speeds[v.at]?.limit ?? 0, known = v.got >= 0, good = known && v.got < limit, cogs = known && v.got > limit;
  const say = { speed: '뒤 톱니가 몇 장인가요?', measure: !known ? '체인 자를 걸어 봐요' : good ? '아직 써요' : cogs ? '톱니도 함께 봐요' : '체인을 바꿀 때예요', ask: '바꿀지 손님에게 물어요', slip: '톱니도 바꿔야 해요', wait: '그대로 타기로 했어요', done: '체인을 바꿨어요' }[v.step];
  const sub = { speed: '장수마다 바꿀 때가 달라요', measure: !known ? `${limit}%에 걸리면 바꿀 때예요` : good ? `${limit}%가 되면 바꿔요. 오늘은 팔지 않아요` : cogs ? `${v.got}% 늘었어요. 한도 ${limit}%보다 많아서 톱니도 닳았을 수 있어요` : `${v.got}% 늘었어요. 한도가 ${limit}%예요`, ask: cogs ? '체인과 톱니 값을 함께 말해요' : '새 체인이 헌 톱니에서 미끄러지면 톱니도 바꿔요. 먼저 말해요', slip: '새 체인이 헌 톱니에서 튀어요. 말한 값대로 해요', wait: '다음에 올 때 다시 재요', done: '밟아 보고 미끄러지지 않는지 봤어요' }[v.step];
  const X = (n: number) => 40 + n * 280;
  return (
    <States demo={demo} thumb={thumb} more={{ measure: '재기', good: '아직 씀', chain: '체인만', cogs: '톱니도', ask: '손님에게 묻기', slip: '미끄러짐', wait: '안 바꿈', done: '바꿨음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.at < 0 ? '체인 재기' : `뒤 톱니 ${speeds[v.at].name}`} title={say} sub={sub} big={v.step === 'slip' || (v.step === 'measure' && known && !good)} />
        <Off demo={demo} text="받아 둔 한도로 재요." />
        <Pic h={170} label={v.step === 'done' ? '새 체인' : known ? `체인이 ${v.got}% 늘었어요. 바꿀 한도 ${limit}%` : v.at < 0 ? '아직 재지 않은 체인' : `아직 재지 않은 체인. 바꿀 한도 ${limit}%`}>
          {Array.from({ length: 7 }, (_, i) => { const gap = 54 + (v.step === 'done' ? 0 : Math.max(0, v.got) * 5), x = 34 + i * gap; return <g key={i}>{i < 6 && <rect className="bks-link" x={x - 10} y="26" width={gap + 20} height="24" rx="12" />}<circle className="bks-pin" data-k={known && !good && v.step !== 'done' ? 'off' : undefined} cx={x} cy="38" r="7" /></g>; })}
          <path className="md-top" d={`M${X(0)} 108H${X(1.2)}`} />{[0, 0.5, 0.75, 1].map((n) => <g key={n}><path className="st-mark" d={`M${X(n)} 108V120`} /><Word x={X(n)} y={142} mid>{n}</Word></g>)}<Word x={398} y={164} end>늘어난 만큼(%)</Word>
          {v.at >= 0 && <path className="bks-limit" d={`M${X(limit)} 72V108`} />}{known && v.step !== 'done' && <circle className="bks-now" data-k={good ? undefined : 'off'} cx={X(v.got)} cy="108" r="13" />}
        </Pic>
        {!thumb && v.step === 'speed' && speeds.map((s, i) => <Btn key={s.name} onClick={() => go({ step: 'measure', at: i, got: -1 })}>{s.name}</Btn>)}
        {!thumb && v.step === 'measure' && <><Chips legend="체인 자가 걸린 곳" all={HOOKS.map((h) => h[0])} on={HOOKS.filter((h) => h[1] === v.got).map((h) => h[0])} onPick={(x) => go({ got: HOOKS.find((h) => h[0] === x)![1] }, false)} />{good ? <Btn onClick={() => go({ step: 'speed', at: -1, got: -1 })}>다른 체인 재기</Btn> : <Btn main off={!known} onClick={() => go({ step: 'ask' })}>손님에게 보이기</Btn>}</>}
        {!thumb && v.step === 'ask' && <><Btn onClick={() => go({ step: 'done' })}>바꿔 달래요</Btn><Btn onClick={() => go({ step: 'wait' })}>그대로 탄대요</Btn>{!cogs && <Btn onClick={() => go({ step: 'slip' })}>새 체인이 미끄러져요</Btn>}</>}
        {!thumb && v.step === 'slip' && <Btn main onClick={() => go({ step: 'done' })}>톱니도 바꿨어요</Btn>}
        {!thumb && (v.step === 'wait' || v.step === 'done') && <Btn onClick={() => go({ step: 'speed', at: -1, got: -1 })}>다른 체인 재기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 안장 높이 맞추기 ── */

const REACH = ['두 발바닥', '발끝', '안 닿아요'];

/** 처음 타는지부터 묻는다. 기둥의 한계선이 보이면 더 올리지 못하고 조이지도 못한다. */
export function SaddleSet({ thumb = false, post = 30, hold = 8 }: P & { /** 안장 기둥 길이(cm) */ post?: number; /** 프레임에 묻혀야 할 길이(cm) */ hold?: number } = {}) {
  type V = { step: 'who' | 'set' | 'long' | 'spin' | 'done'; fresh: boolean; h: number; reach: string };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'who', fresh: true, h: 16, reach: '' }), (s) => (({ fresh: { step: 'set' }, used: { step: 'set', fresh: false, h: 18 }, flat: { step: 'set', reach: REACH[0] }, toes: { step: 'set', h: 19, reach: REACH[1] }, far: { step: 'set', h: 20, reach: REACH[2] }, line: { step: 'set', fresh: false, h: post - hold + 1 }, long: { step: 'long', fresh: false, h: post - hold }, spin: { step: 'spin', reach: REACH[0] }, done: { step: 'done', reach: REACH[0] } }) as Record<string, Partial<V>>)[s] ?? {});
  const want = v.fresh ? REACH[0] : REACH[1], deep = post - v.h, out = deep < hold, fits = v.reach === want, low = !v.fresh && v.reach === REACH[0];
  const say = { who: '처음 타는 분인가요?', set: out ? '한계선이 보여요. 내려요' : fits ? '이 높이가 맞아요' : !v.reach ? '앉아서 발을 내려 봐요' : low ? '조금 올려요' : '안장을 내려요', long: '더 긴 기둥으로 바꿔요', spin: '안장을 잡고 돌려 봐요', done: '높이를 맞췄어요' }[v.step];
  const sub = { who: '나이나 키로 짐작하지 않아요', set: out ? `${deep}cm만 묻혔어요. ${hold}cm는 묻혀야 해요` : `${v.fresh ? '처음 타면 두 발바닥이 다 닿게' : '익숙하면 발끝이 닿게'} 맞춰요. 기둥이 ${deep}cm 묻혔어요`, long: '이 기둥으로는 더 올리지 않아요. 더 큰 자전거도 보여 줘요', spin: '돌면 다시 조여요', done: `${want}이 닿아요. 기둥이 ${deep}cm 묻혔어요` }[v.step];
  const y = 104 - (v.h - 14) * 6, mark = 116 + (deep - hold) * 6, foot = v.reach === REACH[0] ? 'M238 196H270' : v.reach === REACH[1] ? 'M238 176L262 196' : v.reach ? 'M238 156L262 172' : '', knee = (y + 176) / 2, start = { step: 'who' as const, h: 16, reach: '' };
  return (
    <States demo={demo} thumb={thumb} more={{ fresh: '처음 탐', used: '익숙함', flat: '두 발바닥', toes: '발끝만', far: '안 닿음', line: '한계선 보임', long: '더 긴 기둥', spin: '돌려 보기', done: '맞췄음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'who' ? '안장 높이' : v.fresh ? '처음 타는 분' : '익숙한 분'} title={say} sub={sub} big={v.step === 'long' || (v.step === 'set' && out)} />
        <Off demo={demo} text="높이는 그대로 맞출 수 있어요." />
        <Pic h={214} label={`옆에서 본 안장과 기둥. ${deep}cm 묻혔어요${out ? '. 한계선이 프레임 밖에 보여요' : ''}${v.reach ? `. ${v.reach === REACH[2] ? '발이 안 닿아요' : `${v.reach} 닿아요`}` : ''}`}>
          <path className="md-top" d="M20 204H400" /><rect className="bks-frame" x="122" y="116" width="36" height="76" /><rect className="bks-post" x="130" y={y + 12} width="20" height={Math.max(4, 116 - y - 12)} /><rect className="bks-buried" x="130" y="116" width="20" height={Math.min(74, deep * 6)} />
          {mark < 190 && <path className="bks-mark" data-k={out ? 'off' : undefined} d={`M124 ${Math.min(mark, 190)}H156`} />}
          <path className="bks-saddle" d={`M98 ${y}H194V${y + 10}H150L140 ${y + 14}H98Z`} />{v.step !== 'who' && <><path className="bks-body" d={`M170 ${y - 8}L160 ${y - 62}`} /><path className="bks-leg" d={`M170 ${y - 6}L232 ${knee}L238 ${v.reach === REACH[0] ? 190 : v.reach === REACH[1] ? 174 : 154}`} />{foot && <path className="bks-foot" data-k={fits ? undefined : 'off'} d={foot} />}</>}
          <Word x={54} y={158} mid>{`${deep}cm`}</Word><path className="hw-size" data-k={out ? 'off' : undefined} d={`M92 116V${116 + Math.min(74, deep * 6)}`} />{out && <Word x={116} y={108} end>한계선</Word>}
        </Pic>
        {!thumb && v.step === 'who' && <div className="gy-two"><Btn onClick={() => go({ step: 'set', fresh: true, reach: '' })}>처음 타요</Btn><Btn onClick={() => go({ step: 'set', fresh: false, reach: '' })}>익숙해요</Btn></div>}
        {!thumb && v.step === 'set' && <><Count name="기둥 높이" n={v.h} min={10} max={post - hold + 1} unit="cm" thumb={thumb} onSet={(h) => go({ h, reach: '' }, false)} /><Chips legend="발이 닿는 만큼" all={REACH} on={[v.reach]} onPick={(reach) => go({ reach }, false)} /><Btn main off={out || !fits} onClick={() => go({ step: 'spin' })}>이 높이로 조이기</Btn>{(out || v.h === post - hold) && <Btn onClick={() => go({ step: 'long' })}>더 올려야 해요</Btn>}</>}
        {!thumb && v.step === 'long' && <Btn onClick={() => go(start)}>바꾸고 다시 맞추기</Btn>}
        {!thumb && v.step === 'spin' && <div className="gy-two"><Btn onClick={() => go({ step: 'done' })}>안 돌아요</Btn><Btn onClick={() => go({ step: 'set' })}>돌아요</Btn></div>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다음 손님 맞추기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 전기자전거 받기 ── */

const SIGNS = ['뜨거워요', '부풀거나 새요', '소리나 낯선 냄새가 나요'];
const APART = ['전원을 껐어요', '탈 것과 떨어진 바깥에 뒀어요', '만든 곳에 전화하게 했어요'];

/** 꽂기 전에 배터리부터 본다. 모르겠으면 있는 것으로 보고, 연기가 나면 묻기를 멈춘다. */
export function EbikeCheck({ thumb = false }: P = {}) {
  type V = { step: 'look' | 'apart' | 'kept' | 'smoke' | 'limit' | 'done'; got: Record<string, string>; did: string[] };
  const none = Object.fromEntries(SIGNS.map((s) => [s, '없어요']));
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'look', got: {}, did: [] }), (s) => (({ sign: { got: { ...none, [SIGNS[1]]: '있어요' } }, unsure: { got: { ...none, [SIGNS[0]]: '몰라요' } }, clear: { got: none }, apart: { step: 'apart', got: { [SIGNS[1]]: '있어요' }, did: [APART[0]] }, kept: { step: 'kept', got: { [SIGNS[1]]: '있어요' } }, smoke: { step: 'smoke' }, limit: { step: 'limit' }, done: { step: 'done', got: none } }) as Record<string, Partial<V>>)[s] ?? {});
  const left = SIGNS.length - Object.keys(v.got).length, hit = Object.values(v.got).some((x) => x !== '없어요'), wait = APART.length - v.did.length;
  const say = { look: hit ? '가게에 들이지 않아요' : left ? '꽂지 말고 배터리부터 봐요' : '보이는 표시가 없어요', apart: '끄고 바깥에 둬요', kept: '바깥에 따로 뒀어요', smoke: '나가서 119에 걸어요', limit: '속도 제한은 풀지 않아요', done: '맡았어요' }[v.step];
  const sub = { look: hit ? '몰라요도 있는 것으로 봐요' : left ? `볼 것 ${left}가지 남았어요` : '안 보인다고 괜찮다는 뜻은 아니에요', apart: wait ? `할 것 ${wait}가지 남았어요` : '다 했어요', kept: '다시 켜거나 충전하지 않아요', smoke: '직접 끄지 않고 모두 나가요', limit: '법으로 정한 빠르기예요. 풀면 타는 사람도 처벌받을 수 있어요', done: '밤에 혼자 충전하지 않아요' }[v.step];
  const hot = v.step === 'smoke' || v.step === 'apart' || v.step === 'kept' || hit, start = { step: 'look' as const, got: {}, did: [] };
  return (
    <States demo={demo} thumb={thumb} more={{ sign: '표시 있음', unsure: '모르겠음', clear: '표시 없음', apart: '따로 두기', kept: '따로 뒀음', smoke: '연기', limit: '제한 풀기 부탁', done: '맡았음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="전기자전거 맡기" title={say} sub={sub} big={v.step === 'smoke' || v.step === 'apart' || v.step === 'limit' || (v.step === 'look' && hit)} />
        <Off demo={demo} text="전화와 볼 것은 그대로 쓸 수 있어요." />
        <Pic h={170} label={v.step === 'smoke' ? '연기가 나는 배터리' : v.step === 'limit' ? '시속 25에서 멈추는 속도계' : hot ? '충전기를 뽑은 배터리. 표시가 있어요' : '충전기를 뽑은 배터리'}>
          {v.step === 'limit' ? <><path className="bks-dial" d="M110 150Q110 50 210 50Q310 50 310 150" /><path className="bks-limit" d="M210 150L262 78" /><Word x={290} y={66}>25</Word><Word x={210} y={168} mid>시속(km)</Word></> : <>
            <path className="bks-pack" data-k={hot ? 'off' : undefined} d={v.got[SIGNS[1]] === '있어요' ? 'M90 62Q190 24 290 62V136Q190 168 90 136Z' : 'M90 62H290V136H90Z'} /><path className="st-lines" d="M130 78V120M170 78V120M210 78V120M250 78V120" /><path className="bks-plug" d="M290 100H312M340 100H396M340 84V116M352 84V116" />
            {v.step === 'smoke' && <path className="bks-smoke" d="M150 50Q134 34 150 22Q166 12 150 2M200 46Q184 32 200 20Q216 10 200 0M250 50Q234 34 250 22Q266 12 250 2" />}</>}
        </Pic>
        {!thumb && v.step === 'look' && <>{SIGNS.map((s) => <Chips key={s} legend={s} all={['없어요', '있어요', '몰라요']} on={[v.got[s] ?? '']} onPick={(x) => go({ got: { ...v.got, [s]: x } }, false)} />)}{hit ? <Btn main onClick={() => go({ step: 'apart', did: [] })}>바깥에 따로 두기</Btn> : <Btn main off={left > 0} onClick={() => go({ step: 'done' })}>맡기</Btn>}<Btn onClick={() => go({ step: 'limit' })}>속도 제한을 풀어 달래요</Btn></>}
        {!thumb && v.step === 'apart' && <><Ticks legend="따로 둘 때 할 것" all={APART} on={v.did} set={(did) => go({ did }, false)} /><Btn main off={wait > 0} onClick={() => go({ step: 'kept' })}>다 했어요</Btn></>}
        {v.step === 'smoke' && <Call no="119" thumb={thumb} />}
        {!thumb && v.step !== 'smoke' && <Btn onClick={() => go({ step: 'smoke' })}>연기가 나요</Btn>}
        {!thumb && v.step === 'limit' && <Btn onClick={() => go(start)}>다른 수리 맡기</Btn>}
        {!thumb && ['kept', 'done', 'smoke'].includes(v.step) && <Btn onClick={() => go(start)}>{v.step === 'smoke' ? '걸었어요' : '다음 자전거 받기'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 돌려주기 전 확인 ── */

const SPOTS: [string, number, number][] = [['바람', 110, 76], ['브레이크', 310, 76], ['체인', 158, 156], ['바퀴 고정', 310, 128]];
const TELL = ['고친 것: 뒤 브레이크 패드', '안 고친 것: 체인은 다음에 바꿔요', '다시 올 때: 한 달 뒤'];

/** 고친 곳만이 아니라 네 곳을 다 보고 짧게 타 본다. 남은 일은 돌려주기 전에 말한다. */
export function BikeHandback({ thumb = false, tell = TELL }: P & { tell?: string[] } = {}) {
  type V = { step: 'check' | 'bench' | 'ride' | 'tell' | 'done'; n: number; odd: boolean; said: string[] };
  const { v, go, demo: d0, send, title } = useDesk<V>(() => ({ step: 'check', n: 0, odd: false, said: [] }), (s) => (({ some: { n: 2 }, bench: { step: 'bench', n: 2 }, ride: { step: 'ride', n: 4 }, odd: { step: 'bench', n: 4, odd: true }, tell: { step: 'tell', n: 4, said: [tell[0]] }, failed: { step: 'tell', n: 4, said: tell }, done: { step: 'done', n: 4 } }) as Record<string, Partial<V>>)[s] ?? {});
  const demo = keep(d0), at = SPOTS[Math.min(v.n, SPOTS.length - 1)][0], left = tell.length - v.said.length, start = { step: 'check' as const, n: 0, odd: false, said: [] };
  const ask = ['눌러서 단단한가요?', '앞뒤를 잡으면 멈추나요?', '돌리면 걸리지 않나요?', '잡고 흔들면 그대로인가요?'][v.n];
  const say = { check: `${at}, ${ask}`, bench: '작업대로 돌려요', ride: '가게 앞을 짧게 타 봐요', tell: left ? `손님에게 말할 것 ${left}가지` : '이제 돌려줘요', done: '돌려줬어요' }[v.step];
  const sub = { check: `${SPOTS.length}곳 가운데 ${v.n}곳 봤어요`, bench: v.odd ? '어디인지 몰라도 소리가 나면 다시 봐요' : `${at}부터 다시 봐요`, ride: '안전모를 쓰고 브레이크를 먼저 잡아 봐요', tell: '안 고친 것도 숨기지 않아요', done: '집 주소는 묻지 않아요' }[v.step];
  return (
    <States demo={d0} thumb={thumb} more={{ some: '보는 중', bench: '안 되는 곳', ride: '타 보기', odd: '소리가 남', tell: '말할 것', done: '돌려줬음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="고친 자전거" title={say} sub={sub} big={v.step === 'bench'} />
        <Off demo={d0} text="볼 것은 그대로 봐요. 쪽지는 이어지면 보내요." />
        <Pic h={200} label={`자전거 그림. ${SPOTS.map(([n], i) => `${n} ${v.step === 'bench' && !v.odd && i === v.n ? '안 됨' : i < v.n ? '됨' : '아직'}`).join(', ')}`}>
          <circle className="bks-wheel" cx="110" cy="128" r="54" /><circle className="bks-wheel" cx="310" cy="128" r="54" /><path className="bks-bike" d="M110 128L176 58L272 52L206 130L110 128M176 58L206 130M272 52L310 128M266 32L272 52M252 32H286M160 44H192M176 58V44" /><path className="bks-chain" d="M110 118H206M110 138H206" />
          {SPOTS.map(([n, x, y], i) => { const k = v.step === 'bench' && !v.odd && i === v.n ? 'off' : i < v.n ? 'ok' : v.step === 'check' && i === v.n ? 'now' : undefined; return <g key={n}><circle className="bks-spot" data-k={k} cx={x} cy={y} r="17" />{k === 'ok' ? <path className="st-tick" d={`M${x - 8} ${y}L${x - 2} ${y + 7}L${x + 9} ${y - 7}`} /> : k === 'off' ? <path className="st-cross" d={`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`} /> : <Word x={x} y={y + 6} mid>{i + 1}</Word>}</g>; })}
        </Pic>
        {!thumb && v.step === 'check' && <div className="gy-two"><Btn onClick={() => go(v.n === 3 ? { step: 'ride', n: 4 } : { n: v.n + 1 })}>{`${at} 됨`}</Btn><Btn onClick={() => go({ step: 'bench', odd: false })}>{`${at} 안 됨`}</Btn></div>}
        {!thumb && v.step === 'bench' && <Btn main onClick={() => go({ step: 'check', n: v.odd ? 0 : v.n, odd: false })}>다시 고쳤어요</Btn>}
        {!thumb && v.step === 'ride' && <><Btn onClick={() => go({ step: 'tell', said: [] })}>조용하고 잘 멈춰요</Btn><Btn onClick={() => go({ step: 'bench', odd: true })}>소리가 나거나 이상해요</Btn></>}
        {!thumb && v.step === 'tell' && <><Ticks legend="손님에게 말할 것" all={tell} on={v.said} set={(said) => go({ said }, false)} /><Fail on={send.failed}>쪽지가 안 갔어요. 본 것은 그대로 있어요</Fail>{left ? <Btn main off onClick={() => undefined}>쪽지 보내고 돌려주기</Btn> : <Go send={send} demo={demo} label="쪽지 보내고 돌려주기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'done' }))} />}</>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다음 자전거 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

import type { ReactNode } from 'react';
import { Check, Chips, Head, Line, Off, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Hush, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './hardware.css';
import './stationery.css';
import './bikeshop.css';
import './campground.css';

/*
 * WSDS 1.72.0 캠핑장 운영 8종.
 * 자리와 사람과 수는 지어낸 예시다. 거리, 세기, 비의 양, 날 수, 와트, 전화번호는 앱이 넘긴다.
 * 화면은 괜찮다고 정하지 않고, 재거나 본 것과 할 일을 쓴다.
 */

const Pic = ({ h, top = 0, label, children }: { h: number; /** 비어 있는 위쪽을 뺀다 */ top?: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 ${top} 420 ${h - top}`} role="img" aria-label={label}>{children}</svg>;
const Ticks = ({ legend, all, on, set }: { legend: string; all: string[]; on: string[]; set: (v: string[]) => void }) => <div role="group" aria-label={legend}>{all.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => set(flip(on, x))} title={x} />)}</div>;
const Word = ({ x, y, end, mid, children }: { x: number; y: number; end?: boolean; mid?: boolean; children: ReactNode }) => <text className="dr-word" x={x} y={y} textAnchor={end ? 'end' : mid ? 'middle' : undefined}>{children}</text>;
/** 눈금 줄. 한도와 지금을 한 줄에 그린다. */
const Ruler = ({ y, marks, at, lines, now, bad }: { y: number; marks: number[]; at: (n: number) => number; lines: number[]; now?: number; bad?: boolean }) => <>
  <path className="md-top" d={`M${at(marks[0])} ${y}H${at(marks[marks.length - 1])}`} />{marks.map((n) => <g key={n}><path className="st-mark" d={`M${at(n)} ${y}V${y + 12}`} /><Word x={at(n)} y={y + 32} mid>{n}</Word></g>)}
  {lines.map((n) => <path key={n} className="bks-limit" d={`M${at(n)} ${y - 42}V${y}`} />)}{now !== undefined && <circle className="bks-now" data-k={bad ? 'off' : undefined} cx={at(now)} cy={y} r="13" />}
</>;

/** 텐트 옆모습. 밑변 가운데가 (x, y)다. */
const Tent = ({ x, y, w = 50, h = 40, k }: { x: number; y: number; w?: number; h?: number; k?: string }) => <><path className="cgd-tent" data-k={k} d={`M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z`} /><path className="cgd-door" d={`M${x - w / 8} ${y}L${x} ${y - h / 2}L${x + w / 8} ${y}`} /></>;
const Body = ({ x, y }: { x: number; y: number }) => <><circle className="cgd-body" cx={x} cy={y - 44} r="9" /><path className="cgd-body" d={`M${x - 11} ${y}V${y - 20}Q${x - 10} ${y - 32} ${x} ${y - 32}Q${x + 10} ${y - 32} ${x + 11} ${y - 20}V${y}Z`} /></>;

/* ── 텐트 자리 보기 ── */

/** 양쪽 틈을 재어 둘 다 넘을 때만 자리를 정한다. 어디에 놓아도 모자라면 옮기라고 하지 않는다. */
export function TentGap({ thumb = false, need = 3, site = 8, wider = 14, left = 1, right = 2, tarp = 2 }: P & { /** 텐트끼리 비워 둘 길이(m) */ need?: number; /** 자리 너비(m) */ site?: number; /** 넓은 자리 너비 */ wider?: number; /** 옆 텐트와 자리 줄 사이 */ left?: number; right?: number; /** 타프 너비 */ tarp?: number } = {}) {
  type V = { step: 'set' | 'done'; w: number; x: number; tarp: boolean; wide: boolean };
  const start = { step: 'set' as const, w: 4, x: 1, tarp: false, wide: false };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ clear: { x: 2 }, tarp: { x: 2, tarp: true }, big: { w: 7, x: 0 }, wide: { w: 7, x: 3, wide: true }, done: { step: 'done', x: 2 } }) as Record<string, Partial<V>>)[s] ?? {});
  const W = v.wide ? wider : site, all = v.w + (v.tarp ? tarp : 0), x = Math.min(v.x, Math.max(0, W - all)), gl = left + x, gr = W - x - all + right, fits = all <= W + left + right - need * 2, ok = gl >= need && gr >= need;
  const say = v.step === 'done' ? '이 자리에 쳐요' : ok ? `양쪽이 ${need}m 이상 떨어져요` : fits ? (gl < need ? `오른쪽으로 ${need - gl}m 옮겨요` : `왼쪽으로 ${need - gr}m 옮겨요`) : v.tarp && v.w <= W + left + right - need * 2 ? '타프를 접거나 넓은 자리로 가요' : '이 자리에는 안 들어가요';
  const sub = v.step === 'done' ? '줄과 말뚝이 길로 나가지 않게 봐요' : `옆 텐트까지 왼쪽 ${gl}m, 오른쪽 ${gr}m예요${ok ? '' : `. ${need}m가 되어야 해요`}`;
  const u = 332 / (left + W + right), L = 44, tx = L + gl * u, tw = v.w * u, end = tx + all * u, R = L + 332;
  return (
    <States demo={demo} thumb={thumb} more={{ clear: '양쪽 떨어짐', tarp: '타프까지', big: '안 들어감', wide: '넓은 자리', done: '정함' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.wide ? 'B2 넓은 자리' : 'A3 자리'} title={say} sub={sub} big={v.step === 'set' && !fits} />
        <Off demo={demo} text="그림과 재는 일은 그대로 할 수 있어요." />
        <Pic h={190} label={`자리 그림. 왼쪽 텐트까지 ${gl}m, 오른쪽 텐트까지 ${gr}m`}>
          <path className="cgd-site" d={`M${L + left * u} 14H${L + (left + W) * u}V136H${L + left * u}Z`} />
          <path className="cgd-tent" d={`M-6 34H${L}V118H-6`} /><path className="cgd-tent" d={`M426 34H${R}V118H426`} />
          <path className="cgd-mine" data-k={ok ? undefined : 'off'} d={`M${tx} 34H${tx + tw}V118H${tx}Z`} /><path className="cgd-door" d={`M${tx} 34L${tx + tw} 118M${tx + tw} 34L${tx} 118`} />
          {v.tarp && <path className="cgd-tarp" d={`M${tx + tw} 34H${end}V118H${tx + tw}Z`} />}
          {([[L, tx, gl], [end, R, gr]] as const).map(([a, b, n], i) => <g key={i}><path className="cgd-span" data-k={n < need ? 'off' : undefined} d={`M${a + 2} 146V162M${b - 2} 146V162M${a + 2} 154H${b - 2}`} /><Word x={(a + b) / 2} y={182} mid>{`${n}m`}</Word></g>)}
        </Pic>
        {!thumb && v.step === 'set' && <><Count name="텐트 너비" n={v.w} min={2} max={8} unit="m" thumb={thumb} onSet={(w) => go({ w }, false)} /><Check on={v.tarp} onFlip={() => go({ tarp: !v.tarp }, false)} title={`타프도 쳐요(${tarp}m)`} />
          <Count name="왼쪽 줄에서 띄운 거리" n={x} min={0} max={Math.max(0, W - all)} unit="m" thumb={thumb} onSet={(n) => go({ x: n }, false)} />
          {!fits && !v.wide && <Btn onClick={() => go({ wide: true, x: need })}>넓은 자리로 바꾸기</Btn>}<Btn main off={!ok} onClick={() => go({ step: 'done' })}>자리 정하기</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 텐트 안 난로 묻기 ── */

const AIR = ['경보기를 빌려주고 소리를 들어 봤어요', '위와 아래 두 곳을 열었어요', '자기 전에 끄기로 했어요', '두꺼운 침낭을 빌려줬어요'];

/** 숯은 꺼져 가도 밖으로 옮긴다. 난로는 끄고 자고, 경보기를 믿고 켠 채 자지 않는다. */
export function TentAir({ thumb = false, checks = AIR }: P & { checks?: string[] } = {}) {
  type V = { step: 'ask' | 'coal' | 'moved' | 'heat' | 'lent' | 'elec' | 'out' | 'stuck' | 'aired'; on: string[] };
  const start = { step: 'ask' as const, on: [] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ coal: { step: 'coal' }, moved: { step: 'moved' }, heat: { step: 'heat', on: checks.slice(0, 2) }, lent: { step: 'lent', on: checks }, elec: { step: 'elec' }, out: { step: 'out' }, stuck: { step: 'stuck' }, aired: { step: 'aired' } }) as Record<string, Partial<V>>)[s] ?? {});
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = ['coal', 'out', 'stuck'].includes(v.step), open = (v.step === 'heat' && v.on.includes(checks[1])) || v.step === 'lent' || v.step === 'aired', alarm = ['out', 'stuck', 'aired'].includes(v.step) || v.step === 'lent' || (v.step === 'heat' && v.on.includes(checks[0]));
  const say = { ask: '텐트 안을 무엇으로 데우나요?', coal: '텐트 밖으로 옮겨요', moved: '숯을 밖으로 옮겼어요', heat: left ? '켠 채로 잠들지 않아요' : '볼 것을 다 봤어요', lent: '끄고 자기로 했어요', elec: '전력을 더해 봐요', out: '모두 밖으로 나와요', stuck: '안에 사람이 있다고 119에 말해요', aired: '열어 두고 들어가지 않아요' }[v.step];
  const sub = { ask: '추운 밤에는 모든 텐트에 물어요', coal: '꺼져 가는 숯에서도 일산화탄소가 나와요', moved: '대신 두꺼운 침낭을 빌려줘요', heat: left ? `볼 것이 ${left}가지 남았어요` : '자기 전에 한 번 더 들러요', lent: '경보기가 있어도 켠 채로 자지 않아요', elec: '텐트에 꽂는 것을 모두 더해야 해요', out: '물건은 두고 나와요. 불은 나중에 봐요', stuck: '문을 활짝 열고 밖에서 불러요. 혼자 들어가지 않아요', aired: '나아 보여도 119가 올 때까지 밖에 있어요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ coal: '숯과 장작', moved: '밖으로 옮김', heat: '난로', lent: '끄고 자기', elec: '전기요', out: '경보 울림', stuck: '못 나온 사람', aired: '모두 나옴' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="A5 자리" title={say} sub={sub} big={bad} />
        <Off demo={demo} text="묻는 일과 전화는 그대로 할 수 있어요." />
        <Pic h={200} label={v.step === 'out' ? '경보가 울리는 텐트' : v.step === 'aired' ? '문을 연 텐트와 밖에 나온 세 사람' : v.step === 'coal' ? '텐트 안 숯불에서 연기가 퍼져요' : v.step === 'moved' ? '텐트 밖에 둔 화로' : `텐트 옆모습${open ? '. 위와 아래가 열려 있어요' : ''}`}>
          <path className="cgd-big" data-k={open ? 'open' : undefined} d="M20 186L150 26L280 186Z" />{open && <path className="cgd-wall" d="M48 152L134 46M166 46L280 186H56" />}
          {open && <path className="cgd-wind" d="M4 172H46M36 162L46 172L36 182M150 62V10M140 20L150 10L160 20" />}
          <path className="cgd-bag" d="M56 184V172Q56 162 68 162H124V184Z" />
          {v.step === 'coal' && <><path className="cgd-pot" d="M164 160H220L210 184H174Z" /><path className="bks-smoke" d="M178 150Q164 134 178 120Q190 108 176 92M204 150Q192 134 204 122" /></>}
          {v.step === 'moved' && <><path className="cgd-pot" d="M330 160H386L376 184H340Z" /><path className="bks-smoke" d="M344 150Q330 134 344 120M370 150Q356 134 370 120" /></>}
          {['heat', 'lent', 'out', 'stuck', 'aired'].includes(v.step) && <path className="cgd-pot" d="M170 142H222V184H170ZM170 156H222" />}
          {v.step === 'elec' && <path className="cgd-cord" d="M124 174H230Q262 174 262 186H340V150" />}{v.step === 'elec' && <path className="cgd-pot" d="M322 112H358V150H322Z" />}
          {alarm && <><path className="cgd-alarm" d="M136 78H164V100H136Z" />{(v.step === 'out' || v.step === 'stuck') && <path className="bks-smoke" d="M124 76Q114 89 124 102M176 76Q186 89 176 102" />}</>}
          {v.step === 'stuck' && <Body x={92} y={186} />}{v.step === 'aired' && [312, 350, 388].map((x) => <Body key={x} x={x} y={186} />)}
        </Pic>
        {!thumb && v.step === 'ask' && <><Btn onClick={() => go({ step: 'coal' })}>숯이나 장작</Btn><Btn onClick={() => go({ step: 'heat', on: [] })}>기름이나 가스 난로</Btn><Btn onClick={() => go({ step: 'elec' })}>전기요</Btn></>}
        {!thumb && v.step === 'coal' && <Btn main onClick={() => go({ step: 'moved' })}>밖으로 옮겼어요</Btn>}
        {!thumb && v.step === 'heat' && <><Ticks legend="난로를 켜기 전" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'lent' })}>적어 두기</Btn></>}
        {!thumb && (v.step === 'out' || v.step === 'stuck' || v.step === 'aired') && <Call no="119" thumb={thumb} calm={v.step === 'aired'} />}
        {!thumb && (v.step === 'out' || v.step === 'stuck') && <Btn onClick={() => go({ step: 'aired' })}>모두 나왔어요</Btn>}
        {!thumb && v.step === 'out' && <Btn onClick={() => go({ step: 'stuck' })}>못 나온 사람이 있어요</Btn>}
        {!thumb && !['out', 'stuck', 'aired'].includes(v.step) && <Btn onClick={() => go({ step: 'out' })}>경보가 울리거나 머리가 아파요</Btn>}
        {!thumb && ['moved', 'lent', 'elec', 'aired'].includes(v.step) && <Btn onClick={() => go(start)}>다음 텐트 묻기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 텐트 전기 나눠 쓰기 ── */

export type Plug = { name: string; /** 와트 */ w: number };
const PLUGS: Plug[] = [{ name: '전기요', w: 120 }, { name: '충전기', w: 30 }, { name: '밥솥', w: 500 }, { name: '온풍기', w: 1200 }];
const CORD = ['감긴 선을 다 풀었어요', '콘센트가 젖지 않았어요'];
const PULL = ['꽂은 것을 모두 뽑았어요', '젖은 데가 없어요'];

/** 와트를 더해 넘으면 뺄 것을 고른다. 차단기는 모두 뽑은 다음 한 번만 올린다. */
export function PlugShare({ thumb = false, plugs = PLUGS, most = 600 }: P & { plugs?: Plug[]; /** 텐트 하나가 쓸 수 있는 와트 */ most?: number } = {}) {
  type V = { step: 'add' | 'on' | 'wet' | 'down' | 'up' | 'call'; use: string[]; cord: string[]; pull: string[] };
  const two = plugs.slice(0, 2).map((p) => p.name), start = { step: 'add' as const, use: two, cord: [], pull: [] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ over: { use: plugs.slice(0, 3).map((p) => p.name) }, much: { use: [plugs[3].name] }, ready: { cord: CORD }, on: { step: 'on' }, wet: { step: 'wet' }, down: { step: 'down' }, up: { step: 'up' }, call: { step: 'call' } }) as Record<string, Partial<V>>)[s] ?? {});
  const on = plugs.filter((p) => v.use.includes(p.name)), sum = on.reduce((a, p) => a + p.w, 0), over = sum > most, alone = on.length === 1;
  const say = { add: !sum ? '꽂을 것을 골라요' : over ? (alone ? '이것은 텐트에서 못 써요' : '번갈아 써요') : `${sum}W, 꽂을 수 있어요`, on: '이대로 써요', wet: '콘센트를 만지지 않아요', down: '모두 뽑고 봐요', up: '하나씩 다시 꽂아요', call: '이 자리는 전기를 쓰지 않아요' }[v.step];
  const sub = { add: !sum ? `텐트 하나에 ${most}W까지예요` : over ? `${sum}W예요. ${most}W보다 ${sum - most}W 많아요${alone ? '' : '. 하나를 빼요'}` : `${most}W까지 ${most - sum}W 남았어요`, on: '이불이나 옷으로 선을 덮지 않아요', wet: '분전함에서 이 자리를 꺼요', down: '차단기가 내려갔어요. 바로 올리지 않아요', up: '한 번 올렸어요. 꽂을 때마다 차단기를 봐요', call: '전기 기사가 볼 때까지 다시 올리지 않아요' }[v.step];
  const X = (n: number) => 30 + Math.min(n, 2000) * .18; let at = 0;
  const box = ['wet', 'down', 'up', 'call'].includes(v.step), up = v.step === 'up';
  return (
    <States demo={demo} thumb={thumb} more={{ over: '넘음', much: '하나로 넘음', ready: '다 봤음', on: '쓰는 중', wet: '젖음', down: '차단기 내려감', up: '다시 올림', call: '기사 부름' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="B1 자리 전기" title={say} sub={sub} big={box && !up || (v.step === 'add' && over)} />
        <Off demo={demo} text="더하는 일은 그대로 할 수 있어요." />
        {box ? <Pic h={150} label={up ? '올라간 차단기' : '내려간 차단기'}><path className="cgd-box" d="M150 10H270V140H150Z" /><path className="cgd-slot" d="M192 30H228V120H192Z" /><path className="cgd-knob" data-k={up ? undefined : 'off'} d={up ? 'M184 34H236V66H184Z' : 'M184 84H236V116H184Z'} /><Word x={290} y={56}>올림</Word><Word x={290} y={106}>내림</Word></Pic>
          : <Pic h={140} label={`전력 막대. ${on.map((p) => `${p.name} ${p.w}W`).join(', ') || '꽂은 것 없음'}. 모두 ${sum}W, ${most}W까지`}>
            <Word x={X(most)} y={22} mid>{`${most}W까지`}</Word>{on.map((p) => { const a = X(at); at += p.w; return <path key={p.name} className="cgd-load" data-k={over ? 'off' : undefined} d={`M${a} 44H${X(at)}V72H${a}Z`} />; })}
            <Ruler y={80} marks={[0, 500, 1000, 1500, 2000]} at={X} lines={[]} /><path className="bks-limit" d={`M${X(most)} 30V80`} />
          </Pic>}
        {!thumb && v.step === 'add' && <><Chips legend="꽂을 것" all={plugs.map((p) => `${p.name} ${p.w}W`)} on={on.map((p) => `${p.name} ${p.w}W`)} onPick={(x) => go({ use: flip(v.use, plugs.find((p) => `${p.name} ${p.w}W` === x)!.name) }, false)} /><Ticks legend="꽂기 전" all={CORD} on={v.cord} set={(cord) => go({ cord }, false)} /><Btn main off={!sum || over || v.cord.length < CORD.length} onClick={() => go({ step: 'on' })}>꽂기</Btn></>}
        {!thumb && v.step === 'down' && <><Ticks legend="올리기 전" all={PULL} on={v.pull} set={(pull) => go({ pull }, false)} /><Btn main off={v.pull.length < PULL.length} onClick={() => go({ step: 'up' })}>한 번만 올리기</Btn></>}
        {!thumb && v.step === 'up' && <><Btn onClick={() => go({ step: 'call' })}>다시 내려갔어요</Btn><Btn onClick={() => go(start)}>하나씩 더해 보기</Btn></>}
        {!thumb && v.step === 'wet' && <Btn main onClick={() => go({ step: 'call' })}>끄고 전기 기사 부르기</Btn>}
        {!thumb && (v.step === 'add' || v.step === 'on') && <><Btn onClick={() => go({ step: 'wet' })}>콘센트가 젖었어요</Btn><Btn onClick={() => go({ step: 'down', pull: [] })}>차단기가 내려갔어요</Btn></>}
        {!thumb && (v.step === 'on' || v.step === 'call') && <Btn onClick={() => go(start)}>다른 자리 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 바람에 접는 차례 ── */

const DUTY = ['불을 다 껐어요', '타프를 접었어요'];

/** 불, 타프, 사람 차례다. 사람을 모을 세기이면 접는 일을 기다리지 않는다. */
export function GustLine({ thumb = false, fire = 8, tarp = 10, people = 14, rest = 30 }: P & { /** 불을 끄는 바람(m/s) */ fire?: number; /** 타프를 접는 바람 */ tarp?: number; /** 사람을 건물로 모으는 바람 */ people?: number; /** 잦아든 뒤 기다릴 시간(분) */ rest?: number } = {}) {
  type V = { step: 'wind' | 'in' | 'rest' | 'back'; n: number; did: string[] };
  const start = { step: 'wind' as const, n: 9, did: [] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ calm: { n: 4 }, tarp: { n: 11, did: [DUTY[0]] }, did: { n: 11, did: DUTY }, people: { n: 15 }, in: { step: 'in', n: 15, did: [DUTY[0]] }, rest: { step: 'rest', n: 6, did: [DUTY[0]] }, back: { step: 'back', n: 4, did: [DUTY[0]] } }) as Record<string, Partial<V>>)[s] ?? {});
  const run = v.n >= people, todo = [v.n >= fire, v.n >= tarp && !run].flatMap((x, i) => (x ? [DUTY[i]] : [])), left = todo.filter((d) => !v.did.includes(d)), no = [v.did.includes(DUTY[0]), v.did.includes(DUTY[1])], away = v.step !== 'wind';
  const say = { wind: run ? '사람부터 관리동으로 모아요' : left[0] === DUTY[0] ? '불부터 꺼요' : left[0] === DUTY[1] ? '타프를 접어요' : todo.length ? '지금 할 일은 다 했어요' : '그대로 지켜봐요', in: '바람이 잦아들 때까지 안에 있어요', rest: `${rest}분 더 기다려요`, back: '한 바퀴 보고 돌아가요' }[v.step];
  const sub = { wind: run ? `초속 ${v.n}m예요. 텐트는 그대로 두고 기둥을 붙잡지 않아요` : `초속 ${v.n}m예요. ${v.n < fire ? `${fire}m부터 불을 꺼요` : v.n < tarp ? `${tarp}m부터 타프를 접어요` : `${people}m부터 사람을 모아요`}`, in: '창문에서 떨어져 있어요', rest: '잠깐 멎었다가 다시 불 수 있어요', back: '부러진 가지와 느슨한 줄부터 봐요' }[v.step];
  const X = (n: number) => 40 + Math.min(n, 20) * 17;
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '약한 바람', tarp: '타프 접기', did: '다 했음', people: '사람 모으기', in: '모임', rest: '기다림', back: '둘러보기' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="바람" title={say} sub={sub} big={(v.step === 'wind' && run) || v.step === 'in'} />
        <Off demo={demo} text="재어 넣는 일은 그대로 할 수 있어요. 특보는 라디오로 들어요." />
        <Pic h={v.step === 'wind' ? 232 : 116} label={`${no[0] ? '꺼진 불' : '켜진 불'}, ${no[1] ? '접은 타프' : '친 타프'}, ${away ? '관리동에 모인 사람' : '텐트와 사람'}.${v.step === 'wind' ? ` 바람 초속 ${v.n}m` : ''}`}>
          <path className="cgd-ground" d="M10 106H410" />
          <path className="cgd-pot" d="M44 86H104L96 104H52Z" />{!no[0] && <path className="cgd-fire" d="M56 84Q50 62 66 46Q70 58 76 54Q76 36 88 28Q86 48 94 58Q102 70 92 84Z" />}
          {no[1] ? <path className="cgd-tarp" d="M150 94H238V104H150Z" /> : <><path className="cgd-pole" d="M156 104V40M232 104V40" /><path className="cgd-tarp" d="M140 48L194 26L248 48L232 52H156Z" /></>}
          {away ? <><path className="cgd-hall" d="M286 104V52L344 22L402 52V104Z" />{[318, 344, 370].map((x) => <Body key={x} x={x} y={103} />)}</> : <><Tent x={322} y={104} w={72} h={60} /><Body x={384} y={104} /></>}
          {v.step === 'wind' && <>{([[fire, '불'], [tarp, '타프'], [people, '사람']] as const).map(([n, s]) => <Word key={s} x={X(n)} y={140} mid>{s}</Word>)}<Ruler y={188} marks={[0, 5, 10, 15, 20]} at={X} lines={[fire, tarp, people]} now={v.n} bad={left.length > 0 || run} /></>}
        </Pic>
        {!thumb && v.step === 'wind' && <><Count name="바람(초속)" n={v.n} min={0} max={20} unit="m" thumb={thumb} onSet={(n) => go({ n }, false)} />{todo.length > 0 && <Ticks legend="지금 할 일" all={todo} on={v.did} set={(did) => go({ did }, false)} />}<Line icon="info">기상 특보가 있으면 특보를 먼저 따라요</Line>{run && <Btn main off={left.length > 0} onClick={() => go({ step: 'in' })}>모두 관리동에 모였어요</Btn>}</>}
        {!thumb && v.step === 'in' && <Btn onClick={() => go({ step: 'rest' })}>바람이 잦아들었어요</Btn>}
        {!thumb && v.step === 'rest' && <><Btn main onClick={() => go({ step: 'back' })}>{`${rest}분 지났어요`}</Btn><Btn onClick={() => go({ step: 'in' })}>다시 세졌어요</Btn></>}
        {!thumb && v.step === 'back' && <Btn onClick={() => go(start)}>다 봤어요</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 물가 자리 비우기 ── */

export type Bank = { name: string; people: number };
const BANKS: Bank[] = [{ name: '물가 줄', people: 4 }, { name: '가운데 줄', people: 5 }, { name: '안쪽 줄', people: 3 }];
const SIGNS = ['물이 흐려졌어요', '나뭇가지가 떠내려와요', '물소리가 커졌어요'];

/** 상류에 비가 왔거나 낌새가 하나라도 있으면 여기에 비가 안 와도 비운다. */
export function RiverMove({ thumb = false, banks = BANKS, limit = 60 }: P & { /** 낮은 줄부터 */ banks?: Bank[]; /** 비우는 상류 비(세 시간, mm) */ limit?: number } = {}) {
  type V = { step: 'watch' | 'move' | 'cut' | 'count' | 'done'; rain: number; sign: string[]; out: number; quiet: boolean; n: number };
  const all = banks.reduce((a, b) => a + b.people, 0), start = { step: 'watch' as const, rain: 30, sign: [], out: 0, quiet: false, n: all - 2 };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ rain: { rain: 70 }, sign: { sign: [SIGNS[0]] }, move: { step: 'move' }, quiet: { step: 'move', out: 1, quiet: true }, cut: { step: 'cut', out: 1 }, out: { step: 'move', out: banks.length }, missing: { step: 'count', out: banks.length }, full: { step: 'count', out: banks.length, n: all }, done: { step: 'done', out: banks.length, n: all } }) as Record<string, Partial<V>>)[s] ?? {});
  const due = v.rain >= limit || v.sign.length > 0, b = banks[v.out], lost = all - v.n, high = v.step === 'watch' && !due ? 176 : v.step === 'cut' ? 132 : 156;
  const say = { watch: due ? '지금 비워요' : '물과 상류 비를 지켜봐요', move: !b ? '모두 나왔어요' : v.quiet ? '둘이 같이 가 봐요' : `${b.name}${v.out ? '도' : '부터'} 나와요`, cut: '건너지 않아요', count: lost ? `${lost}명이 안 보여요` : `${all}명이 다 있어요`, done: '모두 높은 곳에 있어요' }[v.step];
  const sub = { watch: due ? (v.sign.length ? '물의 낌새가 보여요. 여기에 비가 안 와도 비워요' : `상류에 세 시간 동안 ${v.rain}mm 왔어요. ${limit}mm부터 비워요`) : `상류에 세 시간 동안 ${v.rain}mm 왔어요. ${limit}mm가 되면 비워요`, move: !b ? '높은 곳에서 사람을 세요' : v.quiet ? '물이 찼으면 가지 않고 119에 걸어요' : `${b.people}명이 있어요. 짐은 두고 나와요`, cut: '더 높은 곳에서 기다리며 119에 걸어요', count: lost ? '찾으러 내려가지 않고 119에 걸어요' : '이름을 부르며 한 번 더 세요', done: '물이 빠져도 알려 줄 때까지 내려가지 않아요' }[v.step];
  const spot = [[150, 160], [247, 122], [326, 84]] as const;
  return (
    <States demo={demo} thumb={thumb} more={{ rain: '상류 비', sign: '물의 낌새', move: '나오는 중', quiet: '대답 없음', cut: '길이 잠김', out: '모두 나옴', missing: '모자람', full: '다 있음', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="물가 자리" title={say} sub={sub} big={(v.step === 'watch' && due) || v.step === 'cut' || (v.step === 'count' && lost > 0)} />
        <Off demo={demo} text="비우는 차례와 전화는 그대로 쓸 수 있어요." />
        <Pic h={210} label={`물가 단면. ${banks.map((x, i) => `${x.name} ${i < v.out ? '나옴' : '아직'}`).join(', ')}`}>
          <path className="cgd-river" d={`M0 ${high}H${v.step === 'cut' ? 200 : 116}V206H0Z`} /><path className="cgd-land" d="M0 196H92L112 160H190L210 122H284L304 84H420V210H0Z" />
          {spot.slice(0, banks.length).map(([x, y], i) => <Tent key={i} x={x} y={y} k={i < v.out ? 'gone' : i === v.out && v.step === 'move' ? 'now' : undefined} />)}
          <path className="cgd-hall" d="M362 82V46L388 28L414 46V82Z" />{v.step !== 'watch' && <path className="cgd-wind" d="M176 112L204 84M189 84H204V99M268 74L296 46M281 46H296V61" />}
        </Pic>
        {!thumb && v.step === 'watch' && <><Count name="상류에 온 비(세 시간)" n={v.rain} min={0} max={200} step={10} unit="mm" thumb={thumb} onSet={(rain) => go({ rain }, false)} /><Ticks legend="물의 낌새" all={SIGNS} on={v.sign} set={(sign) => go({ sign }, false)} />{due ? <Btn main onClick={() => go({ step: 'move', out: 0, quiet: false })}>비우기 시작하기</Btn> : <Btn onClick={() => go({ step: 'move', out: 0, quiet: false })}>먼저 비우기</Btn>}</>}
        {!thumb && v.step === 'move' && b && <><Btn main onClick={() => go({ out: v.out + 1, quiet: false }, false)}>{`${b.name} 모두 나왔어요`}</Btn>{v.quiet ? <Call no="119" thumb={thumb} /> : <Btn onClick={() => go({ quiet: true })}>대답이 없어요</Btn>}<Btn onClick={() => go({ step: 'cut' })}>길이 물에 잠겼어요</Btn></>}
        {!thumb && v.step === 'move' && !b && <Btn main onClick={() => go({ step: 'count', n: all - 2 })}>높은 곳에서 사람 세기</Btn>}
        {!thumb && v.step === 'cut' && <><Call no="119" thumb={thumb} /><Btn onClick={() => go({ step: 'count' })}>높은 곳에서 사람 세기</Btn></>}
        {!thumb && v.step === 'count' && <><Count name={`모인 사람(${all}명 가운데)`} n={v.n} min={0} max={all} unit="명" thumb={thumb} onSet={(n) => go({ n }, false)} />{lost > 0 && <Call no="119" thumb={thumb} />}<Btn main off={lost > 0} onClick={() => go({ step: 'done' })}>다 모였어요</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>처음으로</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 재통 비우기 ── */

/** 날이 찬 통만 저어 보고, 따뜻하면 처음부터 센다. 비운 통의 날은 -1이다. */
export function AshDrum({ thumb = false, days = [1, 3, 8], need = 7, apart = 1 }: P & { /** 통마다 재를 마지막으로 넣은 뒤 지난 날 */ days?: number[]; /** 두어야 할 날 */ need?: number; /** 다른 것과 떨어뜨릴 거리(m) */ apart?: number } = {}) {
  type V = { step: 'pick' | 'stir' | 'warm' | 'cold' | 'done' | 'fresh' | 'smoke'; d: number[]; at: number };
  const start = { step: 'pick' as const, d: days, at: 1 }, last = days.length - 1, gone = days.map((x, i) => (i === last ? -1 : x));
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ old: { at: last }, stir: { step: 'stir', at: last }, warm: { step: 'warm', at: last }, cold: { step: 'cold', at: last }, done: { step: 'done', at: last, d: gone }, fresh: { step: 'fresh' }, smoke: { step: 'smoke' } }) as Record<string, Partial<V>>)[s] ?? {});
  const n = v.d[v.at], no = `${v.at + 1}번 통`, none = n < 0, ripe = n >= need;
  const say = { pick: none ? `${no}은 비어 있어요` : ripe ? '저어 볼 때가 됐어요' : `${need - n}일 더 둬요`, stir: '바닥까지 젓고 손등을 대 봐요', warm: '아직 불씨가 있어요', cold: '바닥까지 차가워요', done: `${no}을 비웠어요`, fresh: none ? '빈 통에 넣어요' : n ? '이 통은 처음부터 다시 세요' : '오늘 쓰는 통이에요', smoke: '사람을 물리고 119에 걸어요' }[v.step];
  const sub = { pick: none ? '새 재는 여기에 넣어요' : `${no}은 마지막 재를 넣고 ${n}일 지났어요. ${need}일이 되어야 해요`, stir: '재에 닿지 않게 가까이만 대요', warm: '물을 붓고 저은 다음 처음부터 세요', cold: '봉투에 담기 전에 한 번 더 저어 봐요', done: `뚜껑을 덮고 다른 것과 ${apart}m 떨어뜨려 둬요`, fresh: none ? '뚜껑을 덮고 오늘부터 세요' : `${no}은 ${n}일 지났는데 새 재가 섞이면 다시 0일이에요`, smoke: '쓰레기통 뚜껑을 열지 않아요' }[v.step];
  const pick = <Chips legend="재통" all={v.d.map((_, i) => `${i + 1}번`)} on={[`${v.at + 1}번`]} onPick={(x) => go({ at: parseInt(x) - 1 }, false)} />;
  return (
    <States demo={demo} thumb={thumb} more={{ old: '날이 찬 통', stir: '젓기', warm: '아직 따뜻함', cold: '차가움', done: '비움', fresh: '새 재 넣기', smoke: '쓰레기통 연기' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'smoke' ? '쓰레기장' : '재 모으는 곳'} title={say} sub={sub} big={v.step === 'warm' || v.step === 'smoke'} />
        <Off demo={demo} text="날을 세는 일은 그대로 할 수 있어요." />
        {v.step === 'smoke' ? <Pic h={170} label="연기가 나는 쓰레기통"><path className="cgd-drum" d="M160 76H260L250 164H170Z" /><path className="md-top" d="M150 72H270" /><path className="bks-smoke" d="M184 62Q170 46 184 32Q196 20 184 6M212 62Q198 46 212 32M240 62Q226 46 240 32Q252 20 240 6" /></Pic>
          : <Pic h={190} label={v.d.map((d, i) => `${i + 1}번 통 ${d < 0 ? '비었음' : `${d}일 지남`}`).join(', ')}>
            {v.d.map((d, i) => { const x = 75 + i * 135, me = i === v.at, open = me && ['stir', 'warm', 'cold'].includes(v.step); return <g key={i}><path className="cgd-drum" data-k={d < 0 ? 'none' : me ? 'now' : undefined} d={`M${x - 42} 48H${x + 42}V136H${x - 42}Z`} /><path className="md-top" d={open ? `M${x + 50} 40L${x + 62} 120` : `M${x - 50} 42H${x + 50}`} />{open && <path className="cgd-pole" d={`M${x + 36} 6L${x + 24} 84`} />}{me && v.step === 'warm' && <path className="bks-smoke" d={`M${x - 14} 40Q${x - 26} 28 ${x - 14} 16`} />}
              <Word x={x} y={98} mid>{d < 0 ? '비었음' : `${d}일`}</Word><path className="cgd-week" d={`M${x - 42} 152H${x + 42}`} />{d > 0 && <path className="cgd-week" data-k={d >= need ? 'ok' : 'on'} d={`M${x - 42} 152H${x - 42 + 84 * Math.min(1, d / need)}`} />}<Word x={x} y={182} mid>{`${i + 1}번`}</Word></g>; })}
          </Pic>}
        {!thumb && v.step === 'pick' && <>{pick}{!none && <Btn main off={!ripe} onClick={() => go({ step: 'stir' })}>저어 보기</Btn>}<Btn onClick={() => go({ step: 'fresh' })}>새 재 넣기</Btn><Btn onClick={() => go({ step: 'smoke' })}>쓰레기통에서 연기가 나요</Btn></>}
        {!thumb && v.step === 'stir' && <><Btn onClick={() => go({ step: 'cold' })}>차가워요</Btn><Btn onClick={() => go({ step: 'warm' })}>조금이라도 따뜻해요</Btn></>}
        {!thumb && v.step === 'warm' && <Btn main onClick={() => go({ step: 'pick', d: v.d.map((x, i) => (i === v.at ? 0 : x)) })}>물을 붓고 처음부터 세기</Btn>}
        {!thumb && v.step === 'cold' && <Btn main onClick={() => go({ step: 'done', d: v.d.map((x, i) => (i === v.at ? -1 : x)) })}>비우기</Btn>}
        {!thumb && v.step === 'fresh' && <>{pick}<Btn main onClick={() => go({ step: 'pick', d: v.d.map((x, i) => (i === v.at ? 0 : x)) })}>넣고 뚜껑 덮기</Btn></>}
        {!thumb && v.step === 'smoke' && <Call no="119" thumb={thumb} />}
        {!thumb && (v.step === 'done' || v.step === 'smoke') && <Btn onClick={() => go({ step: 'pick' })}>재통 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 밤에 온 손님 들이기 ── */

const WAYS = ['바깥 길로 차 타고', '입구에 세우고 걸어서', '텐트 사이로 차 타고'];
const LOW = (k: number) => [`시속 ${k}km 아래로 가요`, '전조등을 낮췄어요', '음악을 껐어요'];
const BEDS = ['관리동 빈 방', '차 안', '말뚝 없이 서는 텐트'];

/** 자는 텐트 사이로는 차를 보내지 않는다. 시끄러운 일은 아침에 한다. */
export function LateGate({ thumb = false, speed = 20, asleep = 6 }: P & { /** 캠핑장 안 빠르기(km/h) */ speed?: number; /** 자는 팀 */ asleep?: number } = {}) {
  type V = { step: 'way' | 'lead' | 'stop' | 'site' | 'done'; way: number; low: string[]; bed: number };
  const low = LOW(speed), start = { step: 'way' as const, way: -1, low: [], bed: -1 };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ outer: { way: 0 }, foot: { way: 1 }, tents: { way: 2 }, lead: { step: 'lead', way: 0, low }, stop: { step: 'stop', way: 0, low }, site: { step: 'site', way: 0 }, done: { step: 'done', way: 0, bed: 0 }, car: { step: 'done', way: 0, bed: 1 } }) as Record<string, Partial<V>>)[s] ?? {});
  const car = v.way === 0, left = low.length - v.low.length;
  const say = { way: v.way < 0 ? '어느 길로 들어갈까요?' : v.way === 2 ? '텐트 사이로는 가지 않아요' : car ? (left ? '천천히, 낮은 등으로 가요' : '앞에서 등을 들고 걸어요') : '짐은 수레로 옮겨요', lead: '등을 들고 앞에서 걸어요', stop: '차를 세워요', site: '말뚝은 아침에 박아요', done: ['빈 방에서 자요', '시동을 끄고 자요', '소리 없이 쳐요'][v.bed] ?? '' }[v.step];
  const sub = { way: v.way < 0 ? `조용한 시간이에요. ${asleep}팀이 자고 있어요` : v.way === 2 ? '어두워서 줄과 텐트가 잘 안 보여요' : car ? (left ? `볼 것이 ${left}가지 남았어요` : '차는 걷는 사람 뒤를 따라와요') : '차는 주차 칸에 세워요. 길에는 세우지 않아요', lead: car ? '차보다 앞에서 걷고 자주 돌아봐요' : '발밑의 줄을 비춰 줘요', stop: '사람이 지나간 다음에 다시 가요', site: '오늘 밤 잘 곳을 골라요', done: ['자리는 아침에 같이 봐요', '차 안에서 난로를 켜지 않아요', '줄은 아침에 당겨요'][v.bed] ?? '' }[v.step];
  const path = ['M52 110V26H386V82', 'M52 110V194H386V138', 'M70 110H354'];
  return (
    <States demo={demo} thumb={thumb} more={{ outer: '바깥 길', foot: '걸어서', tents: '텐트 사이', lead: '데려가는 중', stop: '길에 사람', site: '자리에 옴', done: '빈 방', car: '차 안' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="밤 11시 20분" title={say} sub={sub} big={(v.step === 'way' && v.way === 2) || v.step === 'stop'} />
        <Off demo={demo} text="길 그림은 그대로 볼 수 있어요." />
        <Pic h={220} label={`캠핑장 길. ${v.way < 0 ? '아직 고르지 않음' : `${WAYS[v.way]}${v.way === 2 ? ', 못 감' : ''}`}`}>
          {path.map((d, i) => <path key={i} className="cgd-road" d={d} />)}{path.map((d, i) => i === v.way && <path key={i} className="cgd-way" data-k={i === 2 ? 'off' : i === 1 ? 'foot' : undefined} d={d} />)}
          {[130, 212, 294].flatMap((x) => [<Tent key={`a${x}`} x={x} y={90} />, <Tent key={`b${x}`} x={x} y={170} />])}
          <path className="cgd-pot" d="M22 92H70V128H22Z" /><Word x={46} y={116} mid>입구</Word><path className="cgd-mine" d="M358 86H412V134H358Z" /><Word x={385} y={116} mid>자리</Word>
          {(v.step === 'lead' || v.step === 'stop') && <><path className="cgd-van" d={car ? 'M150 14H196V38H150Z' : 'M150 182H186V206H150Z'} /><circle className="cgd-lamp" cx={car ? 226 : 216} cy={car ? 26 : 194} r="10" /></>}{v.step === 'stop' && <circle className="cgd-halt" cx="282" cy="26" r="13" />}
        </Pic>
        {!thumb && v.step === 'way' && <><Chips legend="들어갈 길" all={WAYS} on={v.way < 0 ? [] : [WAYS[v.way]]} onPick={(x) => go({ way: WAYS.indexOf(x) }, false)} />{car && <Ticks legend="가기 전" all={low} on={v.low} set={(x) => go({ low: x }, false)} />}<Btn main off={v.way < 0 || v.way === 2 || (car && left > 0)} onClick={() => go({ step: 'lead' })}>데려가기</Btn></>}
        {!thumb && v.step === 'lead' && <><Btn main onClick={() => go({ step: 'site' })}>자리에 왔어요</Btn>{car && <Btn onClick={() => go({ step: 'stop' })}>길에 사람이 있어요</Btn>}</>}
        {!thumb && v.step === 'stop' && <Btn main onClick={() => go({ step: 'lead' })}>지나갔어요</Btn>}
        {!thumb && v.step === 'site' && BEDS.map((x, bed) => <Btn key={x} onClick={() => go({ step: 'done', bed })}>{x}</Btn>)}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 소화기 자리 보기 ── */

const SEE = ['바늘이 초록 칸에 있나요?', '핀이 꽂혀 있나요?', '앞이 비어 있나요?'];

/** 소화기 하나가 양옆 두 자리에 닿는다. 빈 자리가 있으면 하나씩 보기로 가지 않는다. */
export function DouseReach({ thumb = false, sites = 6, put = [0, 4], spare = 1 }: P & { /** 한 줄의 자리 수 */ sites?: number; /** 소화기를 둔 틈. 0은 1번과 2번 사이다 */ put?: number[]; /** 바꿀 소화기 */ spare?: number } = {}) {
  type V = { step: 'map' | 'look' | 'done'; put: number[]; at: number; got: Record<string, string>; spare: number; shut: number[] };
  const start = { step: 'map' as const, put, at: 0, got: {}, spare, shut: [] }, full = Array.from({ length: Math.ceil(sites / 2) }, (_, i) => i * 2), yes = Object.fromEntries(SEE.map((s) => [s, '예']));
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ full: { put: full }, look: { step: 'look', put: full }, low: { step: 'look', put: full, got: { [SEE[0]]: '아니요' } }, block: { step: 'look', put: full, got: { ...yes, [SEE[2]]: '아니요' } }, none: { step: 'look', put: full, at: 1, spare: 0, got: { [SEE[0]]: '몰라요' } }, done: { step: 'done', put: full }, shut: { step: 'done', put: full, shut: [2, 3] } }) as Record<string, Partial<V>>)[s] ?? {});
  const gaps = Array.from({ length: sites - 1 }, (_, i) => i), name = (k: number) => `${k + 1}번과 ${k + 2}번 사이`, sorted = [...v.put].sort((a, b) => a - b), bare = Array.from({ length: sites }, (_, i) => i).filter((i) => !v.put.includes(i) && !v.put.includes(i - 1)), k = sorted[v.at];
  const no = (i: number) => !!v.got[SEE[i]] && v.got[SEE[i]] !== '예', bad = no(0) || no(1), all = SEE.every((s) => v.got[s] === '예'), nums = (a: number[]) => a.map((i) => `${i + 1}번`).join(', ');
  const next = (shut: number[]) => go(v.at + 1 < sorted.length ? { at: v.at + 1, got: {}, shut } : { step: 'done', got: {}, shut });
  const say = { map: bare.length ? `${nums(bare)} 자리가 비어요` : '모든 자리에 닿아요', look: bad ? (v.spare ? '새것으로 바꿔요' : '이 두 자리는 불을 쓰지 않아요') : no(2) ? '앞을 치워요' : all ? '세 가지 모두 괜찮아요' : `${name(k)} 소화기를 봐요`, done: v.shut.length ? `${nums(v.shut)} 자리는 불을 쓰지 않아요` : `${sorted.length}개를 다 봤어요` }[v.step];
  const sub = { map: bare.length ? '두 자리마다 하나가 있어야 해요' : `소화기 ${sorted.length}개. 이제 하나씩 봐요`, look: bad ? (v.spare ? `바꿀 소화기가 ${v.spare}개 있어요` : '바꿀 소화기가 없어요. 손님에게 까닭을 말해요') : no(2) ? '바로 꺼낼 수 있어야 해요' : `${sorted.length}개 가운데 ${v.at + 1}번째`, done: v.shut.length ? '새 소화기가 오면 다시 열어요' : '본 날과 본 사람을 적어요' }[v.step];
  const X = (i: number) => 210 + (i - (sites - 1) / 2) * 68;
  return (
    <States demo={demo} thumb={thumb} more={{ full: '모두 닿음', look: '하나씩 보기', low: '바늘 낮음', block: '앞이 막힘', none: '바꿀 것 없음', done: '다 봤음', shut: '불 못 쓰는 자리' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="A 줄" title={say} sub={sub} big={(v.step === 'look' && bad && !v.spare) || v.shut.length > 0} />
        <Off demo={demo} text="둘러보는 일은 그대로 할 수 있어요." />
        <Pic h={170} label={`자리 ${sites}개. 소화기 ${sorted.map(name).join(', ')}${bare.length ? `. 안 닿는 자리 ${nums(bare)}` : ''}`}>
          {sorted.map((g) => <path key={g} className="cgd-link" data-k={v.step === 'look' && g === k ? 'now' : undefined} d={`M${X(g)} 98V106Q${X(g)} 130 ${X(g) + 34} 130Q${X(g + 1)} 130 ${X(g + 1)} 106V98`} />)}
          {Array.from({ length: sites }, (_, i) => <g key={i}><Tent x={X(i)} y={64} w={52} h={44} k={bare.includes(i) || v.shut.includes(i) ? 'off' : undefined} /><Word x={X(i)} y={88} mid>{i + 1}</Word></g>)}
          {sorted.map((g) => { const x = X(g) + 34, now = v.step === 'look' && g === k; return <g key={g}><path className="cgd-can" data-k={now ? (bad || no(2) ? 'off' : 'now') : undefined} d={`M${x - 11} 164V130Q${x - 11} 120 ${x} 120Q${x + 11} 120 ${x + 11} 130V164Z`} /><path className="cgd-pole" d={`M${x} 120V110H${x + 14}`} /></g>; })}
        </Pic>
        {!thumb && v.step === 'map' && <><Chips legend="소화기를 둔 곳" all={gaps.map(name)} on={v.put.map(name)} onPick={(x) => { const g = gaps.find((i) => name(i) === x)!; go({ put: v.put.includes(g) ? v.put.filter((i) => i !== g) : [...v.put, g] }, false); }} /><Btn main off={bare.length > 0} onClick={() => go({ step: 'look', at: 0, got: {} })}>하나씩 보기</Btn></>}
        {!thumb && v.step === 'look' && <>{SEE.map((s) => <Chips key={s} legend={s} all={['예', '아니요', '몰라요']} on={[v.got[s] ?? '']} onPick={(x) => go({ got: { ...v.got, [s]: x } }, false)} />)}
          {bad ? (v.spare ? <Btn main onClick={() => go({ spare: v.spare - 1, got: {} })}>새것으로 바꿨어요</Btn> : <Btn main onClick={() => next([...v.shut, k, k + 1])}>두 자리 불 막기</Btn>) : no(2) ? <Btn main onClick={() => go({ got: { ...v.got, [SEE[2]]: '예' } })}>앞을 치웠어요</Btn> : <Btn main off={!all} onClick={() => next(v.shut)}>{v.at + 1 < sorted.length ? '다음 소화기 보기' : '다 봤어요'}</Btn>}</>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다른 줄 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

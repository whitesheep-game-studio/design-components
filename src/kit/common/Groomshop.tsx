import type { ReactNode } from 'react';
import { Check, Chips, Head, Line, Off, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Hush, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './stationery.css';
import './bikeshop.css';
import './campground.css';
import './groomshop.css';

/*
 * WSDS 1.73.0 애견 미용실 8종.
 * 동물과 사람과 수는 지어낸 예시다. 시간, 길이, 횟수, 전화번호는 앱이 넘긴다.
 * 화면은 괜찮다고 정하지 않고, 만져 보거나 본 것과 할 일을 쓴다.
 */

const VET = '02-000-0000', OWNER = '010-0000-0000';
const Pic = ({ h, label, children }: { h: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>{children}</svg>;
const Ticks = ({ legend, all, on, set }: { legend: string; all: string[]; on: string[]; set: (v: string[]) => void }) => <div role="group" aria-label={legend}>{all.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => set(flip(on, x))} title={x} />)}</div>;
const Word = ({ x, y, mid, children }: { x: number; y: number; mid?: boolean; children: ReactNode }) => <text className="dr-word" x={x} y={y} textAnchor={mid ? 'middle' : undefined}>{children}</text>;
/** 지난 만큼 차는 막대 */
const Bar = ({ x, y, w, part, full }: { x: number; y: number; w: number; part: number; full?: boolean }) => <><path className="cgd-week" d={`M${x} ${y}H${x + w}`} />{part > 0 && <path className="cgd-week" data-k={full ? 'ok' : 'on'} d={`M${x} ${y}H${x + w * Math.min(1, part)}`} />}</>;
/** 오른쪽을 보는 개. 발바닥 가운데가 (x, y)다. */
const Dog = ({ x, y, s = 1, ears = 'up', tail = 'up', k }: { x: number; y: number; s?: number; ears?: 'up' | 'back'; tail?: 'up' | 'tuck'; k?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path className="grm-tail" d={tail === 'up' ? 'M-40 -62Q-60 -66 -58 -92' : 'M-42 -56Q-60 -36 -38 -20'} />
  <path className="grm-dog" data-k={k} d="M-44 -58Q-44 -70 -30 -70H22Q34 -70 38 -82Q40 -98 56 -98Q68 -98 72 -88L88 -82Q90 -70 76 -68Q64 -66 60 -56Q56 -40 44 -34V0H30V-30H-22V0H-36V-34Q-44 -40 -44 -58Z" />
  <path className="grm-ear" d={ears === 'up' ? 'M48 -96Q36 -88 40 -68Q52 -68 56 -90Z' : 'M50 -96L22 -94Q30 -80 52 -84Z'} /><circle className="grm-ear" cx="67" cy="-84" r="3" />
</g>;
const Man = ({ x, y }: { x: number; y: number }) => <><circle className="cgd-body" cx={x} cy={y - 100} r="17" /><path className="cgd-body" d={`M${x - 20} ${y}V${y - 54}Q${x - 18} ${y - 78} ${x} ${y - 78}Q${x + 18} ${y - 78} ${x + 20} ${y - 54}V${y}Z`} /></>;

/* ── 엉킨 털 정하기 ── */

const SPOTS: [name: string, x: number, y: number][] = [['귀 뒤', 44, -72], ['겨드랑이', 32, -38], ['배', 2, -32], ['다리', -30, -14], ['꼬리', -52, -76]];
const DEEP = ['살까지', '끝만', '안 들어가요'];

/** 빗이 들어가는 깊이로 정한다. 살에 붙은 털은 가위 대신 민다. */
export function MatCall({ thumb = false, mins = 10, vet = VET }: P & { /** 한 자리를 빗는 시간(분) */ mins?: number; vet?: string } = {}) {
  type V = { step: 'look' | 'ask' | 'no' | 'sore' | 'done'; at: number; deep: number; got: number[] };
  const start = { step: 'look' as const, at: 0, deep: -1, got: [] as number[] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ comb: { deep: 0 }, part: { deep: 1 }, tight: { deep: 2 }, ask: { step: 'ask', deep: 2 }, no: { step: 'no', deep: 2 }, sore: { step: 'sore', deep: 2 }, done: { step: 'done', at: 4, got: [0, 2, 3, 1, 0] } }) as Record<string, Partial<V>>)[s] ?? {});
  const spot = SPOTS[v.at][0], cut = v.got.filter((x) => x === 2).length, left = v.got.filter((x) => x === 3).length;
  const put = (x: number) => go(v.at + 1 < SPOTS.length ? { step: 'look', at: v.at + 1, deep: -1, got: [...v.got, x] } : { step: 'done', got: [...v.got, x] });
  const say = { look: v.deep < 0 ? '빗을 살까지 넣어 봐요' : ['빗으로 빗어요', '손으로 나눈 다음 빗어요', '가위 대신 클리퍼로 밀어요'][v.deep], ask: '짧게 밀어도 되는지 물어요', no: '이 자리는 그대로 둬요', sore: '미용을 멈추고 병원에 보여요', done: '다섯 자리를 다 봤어요' }[v.step];
  const sub = { look: v.deep < 0 ? '빗이 어디까지 들어가는지로 정해요' : ['끝에서부터 조금씩 빗어요', `${mins}분까지만 하고, 아파하면 멈춰요`, '살에 붙어 있어 가위는 살을 벨 수 있어요'][v.deep], ask: '털이 짧아지고 아래 살이 붉을 수 있다고 말해요', no: '당겨서 풀지 않아요. 동물병원에서도 볼 수 있다고 알려요', sore: '털 아래가 젖었거나 냄새가 나도 멈춰요', done: `미는 자리 ${cut}곳, 그대로 두는 자리 ${left}곳이에요` }[v.step];
  const d = v.step === 'done' ? -1 : v.deep, tip = [146, 92, 74][d] ?? 74;
  return (
    <States demo={demo} thumb={thumb} more={{ comb: '살까지 들어감', part: '끝만 걸림', tight: '살에 붙음', ask: '보호자에게 물음', no: '밀지 않음', sore: '아래 상처', done: '다 봤음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'done' ? '초코' : `초코 · ${spot}`} title={say} sub={sub} big={v.step === 'sore'} />
        <Off demo={demo} text="자리를 보고 정하는 일은 그대로 할 수 있어요." />
        <Pic h={200} label={`${d < 0 ? '살과 털' : `빗이 ${['살까지 들어가요', '털 끝에서 걸려요', '들어가지 않아요. 엉킨 털이 살에 붙어 있어요'][d]}`}. 본 자리 ${v.got.length}곳`}>
          <path className="grm-skin" d="M10 150H196V180H10Z" />{Array.from({ length: 12 }, (_, i) => <path key={i} className="grm-hair" d={`M${20 + i * 15} 150V70`} />)}
          {d === 1 && <path className="grm-mat" d="M50 112Q46 92 70 94Q92 84 112 94Q140 86 152 98Q160 114 138 118Q112 126 90 118Q62 126 50 112Z" />}
          {d === 2 && <path className="grm-mat" d="M30 148Q24 116 56 108Q84 88 112 100Q150 92 168 114Q184 130 176 148Z" />}
          {v.step !== 'done' && (d === 2 && v.step !== 'look' ? null : <path className="grm-comb" d={`M34 ${tip - 54}H172V${tip - 40}H34ZM44 ${tip - 40}V${tip}M68 ${tip - 40}V${tip}M92 ${tip - 40}V${tip}M116 ${tip - 40}V${tip}M140 ${tip - 40}V${tip}M162 ${tip - 40}V${tip}`} />)}
          {d === 2 && v.step === 'ask' && <path className="bks-limit" d="M10 148H196" />}{v.step === 'sore' && <path className="grm-sore" d="M62 152H142" />}
          <Dog x={296} y={176} />{SPOTS.map(([n, x, y], i) => <circle key={n} className="grm-spot" data-k={v.step !== 'done' && i === v.at ? 'now' : v.got[i] === undefined ? undefined : 'ok'} cx={296 + x} cy={176 + y} r={i === v.at && v.step !== 'done' ? 11 : 8} />)}
        </Pic>
        {!thumb && v.step === 'look' && <><Chips legend="빗이 들어가는 깊이" all={DEEP} on={v.deep < 0 ? [] : [DEEP[v.deep]]} onPick={(x) => go({ deep: DEEP.indexOf(x) }, false)} />{v.deep === 2 ? <Btn main onClick={() => go({ step: 'ask' })}>보호자에게 묻기</Btn> : <Btn main off={v.deep < 0} onClick={() => put(v.deep)}>이렇게 정하기</Btn>}</>}
        {!thumb && v.step === 'ask' && <><Btn main onClick={() => put(2)}>밀어도 된대요</Btn><Btn onClick={() => go({ step: 'no' })}>밀지 말래요</Btn></>}
        {!thumb && v.step === 'no' && <Btn main onClick={() => put(3)}>적고 다음 자리 보기</Btn>}
        {!thumb && v.step === 'sore' && <Call no={vet} name="동물병원" thumb={thumb} />}
        {!thumb && (v.step === 'look' || v.step === 'ask') && <Btn onClick={() => go({ step: 'sore' })}>털 아래에 상처가 있어요</Btn>}
        {!thumb && (v.step === 'done' || v.step === 'sore') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 클리퍼 날 식히기 ── */

const Clip = ({ x, y }: { x: number; y: number }) => <><path className="cgd-box" d={`M${x - 22} ${y + 26}H${x + 22}L${x + 16} ${y + 92}Q${x} ${y + 102} ${x - 16} ${y + 92}Z`} /><path className="grm-blade" d={`M${x - 26} ${y + 26}V${y}L${x - 17} ${y + 12}L${x - 9} ${y}L${x} ${y + 12}L${x + 9} ${y}L${x + 17} ${y + 12}L${x + 26} ${y}V${y + 26}Z`} /></>;

/** 정한 시간마다 팔 안쪽에 대어 본다. 둘 다 따뜻하면 쉰다. */
export function BladeHeat({ thumb = false, every = 5, vet = VET }: P & { /** 대어 볼 때까지(분) */ every?: number; vet?: string } = {}) {
  type V = { step: 'cut' | 'feel' | 'swap' | 'rest' | 'red'; at: number; n: number; warm: boolean[] };
  const start = { step: 'cut' as const, at: 0, n: 3, warm: [false, false] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ due: { n: every }, feel: { step: 'feel', n: every }, swap: { step: 'swap', warm: [true, false] }, second: { at: 1, n: 0, warm: [true, false] }, rest: { step: 'rest', at: 1, warm: [true, true] }, red: { step: 'red' } }) as Record<string, Partial<V>>)[s] ?? {});
  const due = v.n >= every, other = 1 - v.at, me = `${v.at + 1}번 날`;
  const say = { cut: due ? '날을 대어 볼 때예요' : `${every - v.n}분 뒤에 대어 봐요`, feel: '팔 안쪽에 대어 봐요', swap: `${other + 1}번 날로 바꿔요`, rest: '두 날이 식을 때까지 쉬어요', red: '그 자리는 그만 밀어요' }[v.step];
  const sub = { cut: `${me}을 ${v.n}분 썼어요. ${due ? '대어 보기 전에는 더 밀지 않아요' : '배와 꼬리 밑은 먼저 대어 보고 밀어요'}`, feel: '손끝은 뜨거운 데 익숙해서 잘 몰라요', swap: `${me}은 내려놓고 식혀요`, rest: '식히는 약을 뿌려도 다시 대어 봐요', red: '보호자에게 알려요. 계속 붉으면 병원에 보여요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ due: '볼 때가 됨', feel: '대어 보기', swap: '바꾸기', second: '바꾼 날', rest: '쉬기', red: '살이 붉음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="클리퍼 날" title={say} sub={sub} big={(v.step === 'cut' && due) || v.step === 'red'} />
        <Off demo={demo} text="시간을 재고 대어 보는 일은 그대로 할 수 있어요." />
        {v.step === 'feel' || v.step === 'red' ? <Pic h={170} label={v.step === 'feel' ? '팔 안쪽에 댄 날' : '붉어진 살'}>
          <path className="grm-skin" d="M10 96Q120 82 260 92Q340 98 410 88V150Q330 158 250 152Q120 146 10 158Z" />{v.step === 'feel' ? <g transform="rotate(180 210 50)"><Clip x={210} y={6} /></g> : <path className="grm-sore" d="M170 104Q210 96 250 106M180 122Q212 114 244 124" />}
        </Pic> : <Pic h={190} label={[0, 1].map((i) => `${i + 1}번 날 ${v.warm[i] ? '따뜻함' : i === v.at ? `${v.n}분 씀` : '식음'}`).join(', ')}>
          {[0, 1].map((i) => { const x = 115 + i * 190, me = i === v.at; return <g key={i}>{me && <path className="cgd-mine" d={`M${x - 70} 6H${x + 70}V184H${x - 70}Z`} />}<Clip x={x} y={30} />{v.warm[i] && <path className="bks-smoke" d={`M${x - 46} 60Q${x - 56} 48 ${x - 46} 36M${x + 46} 60Q${x + 56} 48 ${x + 46} 36`} />}
            {me && !v.warm[i] && <Bar x={x - 46} y={144} w={92} part={v.n / every} />}<Word x={x} y={172} mid>{`${i + 1}번 ${v.warm[i] ? '따뜻함' : me ? `${v.n}분` : '식음'}`}</Word></g>; })}
        </Pic>}
        {!thumb && v.step === 'cut' && <><Count name="이 날로 민 시간" n={v.n} min={0} max={every} unit="분" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main onClick={() => go({ step: 'feel' })}>대어 보기</Btn></>}
        {!thumb && v.step === 'feel' && <><Btn onClick={() => go({ step: 'cut', n: 0, warm: v.warm.map((w, i) => (i === v.at ? false : w)) })}>시원해요</Btn><Btn onClick={() => go({ step: v.warm[other] ? 'rest' : 'swap', warm: v.warm.map((w, i) => i === v.at || w) })}>조금이라도 따뜻해요</Btn></>}
        {!thumb && v.step === 'swap' && <Btn main onClick={() => go({ step: 'cut', at: other, n: 0 })}>바꿨어요</Btn>}
        {!thumb && v.step === 'rest' && <Btn main onClick={() => go({ step: 'feel' })}>다시 대어 보기</Btn>}
        {!thumb && v.step === 'red' && <><Call no={vet} name="동물병원" thumb={thumb} calm /><Btn onClick={() => go({ step: 'feel' })}>날을 대어 보고 다른 자리 밀기</Btn></>}
        {!thumb && v.step === 'cut' && <Btn onClick={() => go({ step: 'red' })}>살이 붉어요</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 발톱 깎기 ── */

const HUE = ['흰 발톱', '검은 발톱'];

/** 몇 번 더 깎아도 되는지 쓰지 않는다. 자른 면에 동그라미가 보이면 멈춘다. */
export function NailQuick({ thumb = false, bite = 1, mins = 5, vet = VET }: P & { /** 한 번에 깎을 길이(mm) */ bite?: number; /** 누르는 시간(분) */ mins?: number; vet?: string } = {}) {
  type V = { step: 'cut' | 'look' | 'stop' | 'press' | 'dry' | 'vet'; nail: number; n: number; dark: boolean; /** 잘 모르겠다고 답함 */ blur: boolean };
  const start = { step: 'cut' as const, nail: 1, n: 0, dark: false, blur: false };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ dark: { dark: true }, look: { step: 'look', n: 1 }, more: { n: 1 }, stop: { step: 'stop', n: 3 }, press: { step: 'press', n: 3 }, dry: { step: 'dry', n: 3 }, vet: { step: 'vet', n: 3 }, blur: { step: 'stop', n: 2, blur: true } }) as Record<string, Partial<V>>)[s] ?? {});
  const say = { cut: v.n ? '조금 더 깎아요' : '조금만 깎아요', look: '자른 면을 봐요', stop: '여기서 멈춰요', press: '가루를 대고 눌러요', dry: '이 발톱은 여기까지예요', vet: '누른 채로 병원에 전화해요' }[v.step];
  const sub = { cut: `한 번에 ${bite}mm쯤 깎아요. ${v.dark ? '검은 발톱은 속이 안 보여요' : '분홍이 비치는 데까지 가지 않아요'}`, look: '가운데에 무엇이 보이나요?', stop: v.blur ? '잘 모르겠으면 더 깎지 않아요. 거친 끝만 갈아요' : '길어 보여도 더 깎지 않아요. 거친 끝만 갈아요', press: `${mins}분 동안 떼어 보지 않아요`, dry: '어느 발톱인지 보호자에게 알려요', vet: '보호자에게도 바로 알려요' }[v.step];
  const T = Math.max(166, 220 - v.n * 18), top = (x: number) => 50 + ((x - 80) * 38) / 140, low = (x: number) => 110 - ((x - 80) * 10) / 140, blood = v.step === 'press' || v.step === 'vet', oval = !v.blur && ['stop', 'press', 'dry', 'vet'].includes(v.step);
  return (
    <States demo={demo} thumb={thumb} more={{ dark: '검은 발톱', look: '자른 면 보기', more: '조금 더', stop: '멈춤', press: '피가 남', dry: '멎음', vet: '안 멎음', blur: '잘 모름' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`앞발 ${v.nail}번째 발톱`} title={say} sub={sub} big={blood} />
        <Off demo={demo} text="깎고 보는 일은 그대로 할 수 있어요." />
        <Pic h={170} label={`${HUE[+v.dark]} 옆모습과 자른 면. ${oval ? '가운데에 동그라미가 보여요' : v.n && v.step === 'cut' ? '자른 면이 하얀 가루 같아요' : v.blur ? '잘 보이지 않아요' : v.n ? '아직 답하지 않았어요' : '아직 깎지 않았어요'}`}>
          <path className="grm-gone" d="M80 50L220 88V100L80 110Z" /><path className="grm-nail" data-k={v.dark ? 'dark' : undefined} d={`M80 50L${T} ${top(T)}V${low(T)}L80 110Z`} />
          {!v.dark && <path className="grm-quick" d="M80 64L150 80V92L80 98Z" />}<path className="grm-skin" d="M8 40H62Q90 46 90 80Q90 116 62 120H8Z" />
          {v.step === 'cut' && <path className="bks-limit" d={`M${T - 12} ${top(T) - 24}V${low(T) + 24}`} />}{blood && <path className="grm-drop" d={`M${T + 14} 92Q${T + 30} 116 ${T + 14} 124Q${T - 2} 116 ${T + 14} 92Z`} />}
          <circle className="grm-face" data-k={v.dark ? 'dark' : undefined} cx="336" cy="76" r="48" /><circle className="grm-chalk" cx="336" cy="76" r="37" />
          {oval ? <ellipse className="grm-oval" cx="336" cy="76" rx="16" ry="20" /> : v.n > 0 && v.step === 'cut' ? <path className="grm-dust" d="M318 62H319M336 54H337M354 64H355M322 82H323M340 76H341M356 86H357M334 96H335" /> : <Word x={336} y={84} mid>?</Word>}
          <Word x={336} y={156} mid>자른 면</Word><Word x={130} y={156} mid>옆모습</Word>
        </Pic>
        {!thumb && v.step === 'cut' && <>{!v.n && <Chips legend="발톱 빛깔" all={HUE} on={[HUE[+v.dark]]} onPick={(x) => go({ dark: x === HUE[1] }, false)} />}<Line icon="info">발을 빼면 쉬었다 해요</Line><Btn main onClick={() => go({ step: 'look', n: v.n + 1 })}>깎고 자른 면 보기</Btn></>}
        {!thumb && v.step === 'look' && <><Btn onClick={() => go({ step: 'cut' })}>하얀 가루 같아요</Btn><Btn onClick={() => go({ step: 'stop' })}>회색이나 분홍 동그라미가 보여요</Btn><Btn onClick={() => go({ step: 'stop', blur: true })}>잘 모르겠어요</Btn></>}
        {!thumb && (v.step === 'look' || v.step === 'stop') && <Btn onClick={() => go({ step: 'press' })}>피가 나요</Btn>}
        {!thumb && v.step === 'press' && <><Btn main onClick={() => go({ step: 'dry' })}>{`${mins}분 눌렀더니 멎었어요`}</Btn><Btn onClick={() => go({ step: 'vet' })}>아직 피가 나요</Btn></>}
        {!thumb && v.step === 'vet' && <Call no={vet} name="동물병원" thumb={thumb} />}
        {!thumb && (v.step === 'stop' || v.step === 'dry') && <Btn main onClick={() => go({ ...start, nail: v.nail + 1, dark: v.dark })}>다음 발톱 보기</Btn>}
        {!thumb && v.step === 'vet' && <Btn onClick={() => go(start)}>처음으로</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 미용대 지키기 ── */

const SET = ['미끄럼 막이를 깔았어요', '고리와 목 사이에 손가락 두 개가 들어가요', '쓸 것을 손 닿는 데 뒀어요'];

/** 잠깐 다녀오는 길은 없다. 내려놓거나 동료가 손을 댄 다음에 간다. */
export function LoopGuard({ thumb = false, checks = SET, vet = VET }: P & { checks?: string[]; vet?: string } = {}) {
  type V = { step: 'set' | 'on' | 'call' | 'down' | 'hand' | 'hang' | 'vet'; on: string[] };
  const start = { step: 'set' as const, on: [] as string[] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ ready: { on: checks }, on: { step: 'on' }, call: { step: 'call' }, down: { step: 'down' }, hand: { step: 'hand' }, hang: { step: 'hang' }, vet: { step: 'vet' } }) as Record<string, Partial<V>>)[s] ?? {});
  const left = checks.filter((c) => !v.on.includes(c)).length, floor = v.step === 'set' || v.step === 'down' || v.step === 'vet', hang = v.step === 'hang';
  const say = { set: left ? '올리기 전에 봐요' : '이제 올려요', on: '한 손은 늘 개에게 둬요', call: '먼저 내려놓거나 넘겨요', down: '개가 대기장에 있어요', hand: '동료가 손을 대고 있어요', hang: '몸을 받쳐 올려요', vet: '멀쩡해 보여도 병원에 보여요' }[v.step];
  const sub = { set: left ? `볼 것이 ${left}가지 남았어요` : '가슴과 엉덩이를 함께 받쳐 올려요', on: '고리는 개를 지켜 주지 않아요', call: '전화도 손님도 그다음이에요', down: '다녀온 다음 처음부터 다시 봐요', hand: '돌아올 때까지 동료가 떠나지 않아요', hang: '무게를 덜어 준 다음 고리를 풀어요', vet: '속이 다쳤을 수 있어요. 보호자에게도 바로 알려요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '다 봤음', on: '미용대 위', call: '가 봐야 함', down: '내려놓음', hand: '넘김', hang: '매달림', vet: '병원' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="미용대" title={say} sub={sub} big={['call', 'hang', 'vet'].includes(v.step)} />
        <Off demo={demo} text="볼 것과 할 일은 그대로 볼 수 있어요." />
        <Pic h={220} label={{ set: '빈 미용대와 바닥의 개', on: '미용대 위의 개에게 손을 댄 사람', call: '미용대 위의 개와 돌아선 사람', down: '대기장 안의 개와 빈 미용대', hand: '미용대 위의 개에게 손을 댄 동료', hang: '고리에 매달린 개', vet: '바닥에 내려온 개' }[v.step]}>
          <path className="cgd-ground" d="M10 212H410" /><path className="cgd-pole" d="M150 212V146M286 212V146M276 138V14H226" /><path className="cgd-box" d="M130 134H306V148H130Z" />
          {hang ? <><path className="grm-loop" data-k="off" d="M226 14L96 128" /><Dog x={66} y={186} s={.8} ears="back" tail="tuck" k="off" /><path className="grm-loop" data-k="off" d="M94 130Q106 143 116 143" /></> : floor ? <><path className="grm-loop" d="M226 14V56A11 11 0 1 0 227 56" />{v.step === 'down' && <path className="cgd-slot" d="M8 108H124V212H8Z" />}<Dog x={60} y={211} s={.75} />{v.step === 'down' && <path className="grm-bars" d="M30 108V212M52 108V212M74 108V212M96 108V212" />}</>
            : <><Dog x={194} y={133} s={.8} ears={v.step === 'call' ? 'back' : 'up'} /><path className="grm-loop" d="M226 14L221 77Q232 90 243 90" /></>}
          <Man x={v.step === 'call' ? 384 : 354} y={212} />{(v.step === 'on' || v.step === 'hand') && <path className="grm-arm" d="M344 148L232 104" />}{hang && <path className="grm-arm" d="M344 148L124 156" />}
          {v.step === 'call' && <path className="bks-smoke" d="M330 64Q318 76 330 88M316 56Q298 76 316 96" />}{v.step === 'hand' && <Word x={354} y={86} mid>동료</Word>}
        </Pic>
        {!thumb && v.step === 'set' && <><Ticks legend="올리기 전" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'on' })}>미용대에 올리기</Btn></>}
        {!thumb && v.step === 'on' && <><Btn main onClick={() => go({ step: 'call' })}>가 봐야 해요</Btn><Btn onClick={() => go({ step: 'hang' })}>고리에 매달렸어요</Btn><Btn onClick={() => go({ step: 'vet' })}>뛰어내렸어요</Btn></>}
        {!thumb && v.step === 'call' && <><Btn main onClick={() => go({ step: 'down' })}>내려서 대기장에 넣었어요</Btn><Btn onClick={() => go({ step: 'hand' })}>동료에게 넘겼어요</Btn></>}
        {!thumb && (v.step === 'down' || v.step === 'hand') && <Btn main onClick={() => go(v.step === 'hand' ? { step: 'on' } : start)}>돌아왔어요</Btn>}
        {!thumb && v.step === 'hang' && <Btn main onClick={() => go({ step: 'vet' })}>받치고 고리를 풀었어요</Btn>}
        {!thumb && v.step === 'vet' && <><Call no={vet} name="동물병원" thumb={thumb} /><Btn onClick={() => go(start)}>다음 개 보기</Btn></>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 털 말리기 지켜보기 ── */

const RISK = ['코가 짧아요', '나이가 많거나 아주 어려요', '숨이나 심장이 안 좋아요', '잘 몰라요'];
const HEAT = ['숨이 가빠요', '침을 많이 흘려요', '잇몸이 아주 붉거나 창백해요', '비틀거려요'];

/** 하나라도 맞으면 상자를 닫는다. 상자를 쓰면 정한 때마다 들여다본다. */
export function DryWatch({ thumb = false, every = 5, vet = VET }: P & { /** 들여다보는 사이(분) */ every?: number; vet?: string } = {}) {
  type V = { step: 'ask' | 'hand' | 'box' | 'look' | 'out' | 'cool' | 'vet' | 'dry'; risk: string[]; n: number; heat: string[] };
  const start = { step: 'ask' as const, risk: [] as string[], n: 0, heat: [] as string[] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ short: { risk: [RISK[0]] }, hand: { step: 'hand', risk: [RISK[0]] }, box: { step: 'box', n: 2 }, due: { step: 'box', n: every }, look: { step: 'look' }, hot: { step: 'look', heat: [HEAT[0]] }, out: { step: 'out' }, cool: { step: 'cool' }, vet: { step: 'vet' }, dry: { step: 'dry' } }) as Record<string, Partial<V>>)[s] ?? {});
  const no = v.risk.length > 0, hot = v.heat.length > 0, due = v.n >= every, boxed = (v.step === 'ask' || v.step === 'box' || v.step === 'look') && !no;
  const say = { ask: no ? '손으로 말려요' : '상자에 넣기 전에 물어요', hand: '손등에 바람을 대 보며 말려요', box: due ? '지금 들여다봐요' : `${every - v.n}분 뒤에 들여다봐요`, look: hot ? '바로 꺼내요' : '숨과 잇몸을 봐요', out: '끄고 꺼낸 다음에 가요', cool: '찬 수돗물을 몸에 부어요', vet: '나아 보여도 병원에 가요', dry: '물을 주고 쉬게 해요' }[v.step];
  const sub = { ask: no ? '이 개에게는 상자를 쓰지 않아요' : '하나라도 맞으면 손으로 말려요', hand: '한곳에 오래 대지 않고, 헐떡이면 멈춰요', box: due ? '보기 전에는 더 말리지 않아요' : '곁에 앉아서 기다려요', look: hot ? '하나만 보여도 꺼내서 식혀요' : '보이는 것을 모두 골라요', out: '잠깐이어도 혼자 두지 않아요', cool: '입과 코는 피해요. 바람을 쐬고 젖은 수건은 덮지 않아요', vet: '가는 동안에도 식혀요. 보호자에게도 알려요', dry: '살까지 말랐는지 손으로 만져 봐요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ short: '코가 짧음', hand: '손으로', box: '상자', due: '볼 때가 됨', look: '들여다보기', hot: '더위 신호', out: '나가야 함', cool: '식히기', vet: '병원', dry: '마름' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="초코 말리기" title={say} sub={sub} big={(v.step === 'box' && due) || (v.step === 'look' && hot) || v.step === 'cool' || v.step === 'vet'} />
        <Off demo={demo} text="묻고 들여다보는 일은 그대로 할 수 있어요." />
        <Pic h={200} label={v.step === 'cool' ? '물을 붓고 바람을 쐬는 개' : boxed ? `건조 상자 안의 개${v.step === 'box' ? `. ${v.n}분 지남` : ''}` : v.step === 'hand' ? '손 건조기로 말리는 개' : no ? '닫아 둔 건조 상자와 밖에 있는 개' : '상자 밖에 있는 개'}>
          <path className="cgd-ground" d="M10 166H410" />
          {v.step !== 'hand' && v.step !== 'cool' && <><path className="cgd-slot" data-k={no ? 'none' : undefined} d="M30 34H210V166H30Z" />{no && <path className="grm-sore" d="M70 64L170 138M170 64L70 138" />}</>}
          <Dog x={boxed ? 106 : v.step === 'hand' || v.step === 'cool' ? 130 : 300} y={165} ears={hot || v.step === 'cool' ? 'back' : 'up'} tail={hot || v.step === 'cool' ? 'tuck' : 'up'} />
          {boxed && <><path className="grm-bars" d="M62 34V166M94 34V166M126 34V166M158 34V166" /><path className="cgd-wind" d="M254 84H226M254 104H226" /><path className="cgd-box" d="M258 66H318V122H258Z" /><Man x={370} y={166} /></>}
          {hot && boxed && <path className="bks-smoke" d="M218 52Q206 40 218 28M236 52Q224 40 236 28" />}
          {(v.step === 'hand' || v.step === 'cool') && <><path className="cgd-box" d="M300 60H372V98H300ZM338 98H362V140H338Z" /><path className="cgd-wind" d="M284 70H240M284 88H240" /></>}
          {v.step === 'cool' && <path className="grm-water" d="M84 26V76M106 20V76M128 20V76M150 26V76" />}{v.step === 'box' && <Bar x={30} y={186} w={180} part={v.n / every} full={due} />}
        </Pic>
        {!thumb && v.step === 'ask' && <><Ticks legend="이 개는" all={RISK} on={v.risk} set={(risk) => go({ risk }, false)} /><Btn main onClick={() => go({ step: no ? 'hand' : 'box', n: 0 })}>{no ? '손 건조기 켜기' : '하나도 아니에요, 상자에서 말리기'}</Btn></>}
        {!thumb && v.step === 'box' && <><Count name="지난 시간" n={v.n} min={0} max={every} unit="분" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main onClick={() => go({ step: 'look', heat: [] })}>들여다보기</Btn><Btn onClick={() => go({ step: 'out' })}>자리를 비워야 해요</Btn></>}
        {!thumb && v.step === 'look' && <><Ticks legend="보이는 것" all={HEAT} on={v.heat} set={(heat) => go({ heat }, false)} />{hot ? <Btn main onClick={() => go({ step: 'cool' })}>꺼내서 식히기</Btn> : <Btn main onClick={() => go(no ? { step: 'hand' } : { step: 'box', n: 0 })}>아무것도 안 보여요</Btn>}</>}
        {!thumb && v.step === 'hand' && <Btn onClick={() => go({ step: 'look', heat: [] })}>숨과 잇몸 보기</Btn>}
        {!thumb && (v.step === 'hand' || v.step === 'box') && <Btn onClick={() => go({ step: 'dry' })}>다 말랐어요</Btn>}
        {!thumb && v.step === 'out' && <Btn main onClick={() => go(start)}>꺼냈어요</Btn>}
        {!thumb && (v.step === 'cool' || v.step === 'vet') && <Call no={vet} name="동물병원" thumb={thumb} />}
        {!thumb && v.step === 'cool' && <Btn onClick={() => go({ step: 'vet' })}>숨이 편해졌어요</Btn>}
        {!thumb && (v.step === 'vet' || v.step === 'dry') && <Btn onClick={() => go(start)}>다음 개 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 멈추기 신호 보기 ── */

const SIGN = ['하품', '입술 핥기', '떨림', '귀 젖힘', '꼬리 말기', '으르렁', '물려고 함'];
const RANK = [1, 1, 2, 2, 2, 3, 3];
const LEFT = ['발톱', '얼굴', '발 털'], DAYS = ['3일 뒤', '1주 뒤', '2주 뒤'];

/** 신호의 수가 아니라 가장 센 것으로 정한다. */
export function StressStop({ thumb = false, mins = 10, most = 2 }: P & { /** 쉬는 시간(분) */ mins?: number; /** 쉬어 보는 횟수 */ most?: number } = {}) {
  type V = { step: 'look' | 'rest' | 'end' | 'told'; sign: string[]; took: number; left: string[]; day: string };
  const start = { step: 'look' as const, sign: [] as string[], took: 0, left: [] as string[], day: '' };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ slow: { sign: [SIGN[0]] }, pause: { sign: [SIGN[2], SIGN[3]] }, rest: { step: 'rest', sign: [SIGN[2]] }, again: { sign: [SIGN[2]], took: most }, growl: { sign: [SIGN[5]] }, end: { step: 'end', sign: [SIGN[5]] }, told: { step: 'told', sign: [SIGN[5]], left: [LEFT[0]], day: DAYS[1] } }) as Record<string, Partial<V>>)[s] ?? {});
  const peak = Math.max(0, ...v.sign.map((s) => RANK[SIGN.indexOf(s)])), long = peak === 2 && v.took >= most, lv = long ? 3 : peak;
  const say = { look: ['보이는 신호를 골라요', '천천히 해요', '도구를 내려놓고 쉬어요', '오늘은 여기까지 해요'][lv], rest: '바닥에서 쉬게 해요', end: '남은 것은 다른 날 해요', told: '본 것만 말해요' }[v.step];
  const sub = { look: ['하나도 없으면 하던 대로 해요', '도구 소리를 멀리서 먼저 들려줘요', `${mins}분 쉬어요. 지금까지 ${v.took}번 쉬었어요`, long ? `${most}번 쉬었는데도 이어져요` : '멈춰 달라는 말이에요. 혼내지 않아요'][lv], rest: '물을 주고 만지지 않아요. 간식을 안 먹으면 더 쉬어요', end: '나누어 해도 끝낸 거예요', told: `본 것: ${v.sign.join(', ')}. 남은 것: ${v.left.join(', ')}. ${v.day}에 이어서 해요` }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ slow: '천천히', pause: '쉴 신호', rest: '쉬는 중', again: '쉬어도 이어짐', growl: '으르렁', end: '나누기', told: '말하기' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="초코" title={say} sub={sub} big={v.step === 'look' && lv === 3} />
        <Off demo={demo} text="신호를 보고 정하는 일은 그대로 할 수 있어요." />
        <Pic h={180} label={`${v.step === 'look' ? ['신호 없는 개', '가벼운 신호, 천천히', '중간 신호, 쉬기', '센 신호, 그만'][lv] : v.step === 'rest' ? '바닥에서 쉬는 개' : '미용을 마친 개'}`}>
          <path className="cgd-ground" d="M10 168H220" /><Dog x={100} y={167} s={1.3} ears={v.sign.includes(SIGN[3]) || lv > 1 ? 'back' : 'up'} tail={v.sign.includes(SIGN[4]) || lv > 1 ? 'tuck' : 'up'} />
          {v.sign.includes(SIGN[2]) && v.step === 'look' && <path className="grm-shake" d="M14 84Q6 96 14 108Q22 120 14 132M196 104Q204 116 196 128Q188 140 196 152" />}
          {['천천히', '쉬기', '그만'].map((w, i) => <g key={w}><path className="grm-rung" data-k={lv === i + 1 ? (i === 2 ? 'off' : 'now') : undefined} d={`M${256 + i * 14} ${118 - i * 54}H404V${166 - i * 54}H${256 + i * 14}Z`} /><Word x={(660 + i * 14) / 2} y={148 - i * 54} mid>{w}</Word></g>)}
        </Pic>
        {!thumb && v.step === 'look' && <><Chips legend="보이는 신호" all={SIGN} on={v.sign} onPick={(x) => go({ sign: flip(v.sign, x) }, false)} />{lv === 2 && <Btn main onClick={() => go({ step: 'rest' })}>쉬기 시작하기</Btn>}{lv === 3 && <Btn main onClick={() => go({ step: 'end' })}>남은 것 나누기</Btn>}</>}
        {!thumb && v.step === 'rest' && <Btn main onClick={() => go({ step: 'look', sign: [], took: v.took + 1 })}>{`${mins}분 쉬었어요`}</Btn>}
        {!thumb && v.step === 'end' && <><Chips legend="남은 것" all={LEFT} on={v.left} onPick={(x) => go({ left: flip(v.left, x) }, false)} /><Chips legend="다시 올 날" all={DAYS} on={[v.day]} onPick={(day) => go({ day }, false)} /><Btn main off={!v.left.length || !v.day} onClick={() => go({ step: 'told' })}>보호자에게 말할 것 보기</Btn></>}
        {!thumb && v.step === 'told' && <><Line icon="info">사나운 개라고 쓰지 않아요</Line><Btn onClick={() => go(start)}>다음 개 보기</Btn></>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 대기장 나누기 ── */

export type Guest = { name: string; cat?: boolean; /** 한집에서 온 동물 */ home?: string };
const GUESTS: Guest[] = [{ name: '콩이' }, { name: '두부', home: '콩이' }, { name: '모모', cat: true }];
const DOORS = ['바깥문이 닫혔어요', '줄을 걸었어요'];
const PENS = [10, 76, 142, 208, 296, 358];

/** 한 칸에 하나씩 넣는다. 한집 개 둘만 보호자가 그러라고 한 다음에 같이 둔다. */
export function PenApart({ thumb = false, guests = GUESTS, full = ['보리', '', '', '', '나비', ''], owner = OWNER }: P & { guests?: Guest[]; /** 칸마다 있는 동물. 앞 넷은 개, 뒤 둘은 고양이 쪽이다 */ full?: string[]; owner?: string } = {}) {
  type V = { step: 'pick' | 'door' | 'in' | 'loose' | 'gone'; put: string[]; at: number; pen: number; ok: string[] };
  const start = { step: 'pick' as const, put: full, at: 0, pen: -1, ok: [] as string[] }, one = full.map((x, i) => (i === 1 ? guests[0].name : x));
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ taken: { pen: 0 }, side: { pen: 5 }, free: { pen: 1 }, home: { put: one, at: 1, pen: 1 }, door: { step: 'door', pen: 1 }, in: { step: 'in', put: one, pen: 1 }, loose: { step: 'loose', pen: 1 }, gone: { step: 'gone', pen: 1 } }) as Record<string, Partial<V>>)[s] ?? {});
  const g = guests[v.at], side = g.cat ? '고양이' : '개', here = v.pen < 0 ? '' : v.put[v.pen], wrong = v.pen >= 0 && v.pen > 3 !== !!g.cat, same = !!here && !wrong && !g.cat && here === g.home, bad = wrong || (!!here && !same);
  const open = v.put.filter((x, i) => !x && i > 3 === !!g.cat).length, name = (i: number) => (i > 3 ? `고양이 ${i - 3}번` : `개 ${i + 1}번`), lost = v.step === 'loose' || v.step === 'gone';
  const say = { pick: v.pen < 0 ? '넣을 칸을 골라요' : wrong ? `${g.cat ? '개' : '고양이'} 쪽 칸이에요` : same ? '보호자에게 물어요' : here ? '이미 다른 동물이 있어요' : `${name(v.pen)} 칸에 넣어요`, door: '문은 하나씩만 열어요', in: '칸 문을 한 번 더 당겨 봐요', loose: '바깥문부터 닫아요', gone: '보호자에게 바로 전화해요' }[v.step];
  const sub = { pick: v.pen < 0 ? `${side}예요. ${side} 쪽에 빈 칸이 ${open}개 있어요` : wrong ? '냄새와 소리에도 놀라요. 쪽을 나눠요' : same ? '한집에서 왔어요. 그러라고 할 때만 같이 둬요' : here ? '사이좋아 보여도 같이 넣지 않아요' : '문을 열기 전에 두 가지를 봐요', door: v.ok.length < DOORS.length ? `볼 것이 ${DOORS.length - v.ok.length}가지 남았어요` : '이제 칸 문을 열어요', in: `${name(v.pen)}에 있어요`, loose: '뛰어 쫓지 않아요. 낮게 앉아 간식으로 불러요', gone: '한 사람은 나간 쪽으로 가고, 한 사람은 가게에 남아요' }[v.step];
  const next = v.at + 1 < guests.length;
  return (
    <States demo={demo} thumb={thumb} more={{ taken: '찬 칸', side: '다른 쪽', free: '빈 칸', home: '한집 개', door: '문 열기 전', in: '넣음', loose: '빠져나감', gone: '밖으로 나감' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`새로 온 ${g.name}`} title={say} sub={sub} big={lost || (v.step === 'pick' && bad)} />
        <Off demo={demo} text="칸 그림은 그대로 볼 수 있어요." />
        <Pic h={190} label={`대기장. ${v.put.map((x, i) => `${name(i)} ${x || '비었음'}`).join(', ')}`}>
          <Word x={140} y={22} mid>개 쪽</Word><Word x={354} y={22} mid>고양이 쪽</Word><path className="cgd-wall" d="M283 8V182" />
          {PENS.map((x, i) => { const w = i > 3 ? 54 : 60, me = i === v.pen && !lost; return <g key={x}><path className="grm-pen" data-k={me ? (bad && v.step === 'pick' ? 'off' : 'now') : undefined} d={`M${x} 36H${x + w}V142H${x}Z`} /><path className="grm-bars" d={`M${x + w / 3} 36V72M${x + (w * 2) / 3} 36V72`} />{v.put[i].split('·').map((n, k, a) => n && <Word key={n} x={x + w / 2} y={(a.length > 1 ? 98 : 112) + k * 26} mid>{n}</Word>)}<Word x={x + w / 2} y={168} mid>{i > 3 ? i - 3 : i + 1}</Word></g>; })}
        </Pic>
        {!thumb && v.step === 'pick' && <><Chips legend="넣을 칸" all={PENS.map((_, i) => name(i))} on={v.pen < 0 ? [] : [name(v.pen)]} onPick={(x) => go({ pen: PENS.findIndex((_, i) => name(i) === x) }, false)} /><Btn main off={v.pen < 0 || bad} onClick={() => go({ step: 'door', ok: [] })}>{same ? '같이 둬도 된대요' : '칸 문 열기 전에 보기'}</Btn></>}
        {!thumb && v.step === 'door' && <><Ticks legend="칸 문을 열기 전" all={DOORS} on={v.ok} set={(ok) => go({ ok }, false)} /><Btn main off={v.ok.length < DOORS.length} onClick={() => go({ step: 'in', put: v.put.map((x, i) => (i === v.pen ? [x, g.name].filter(Boolean).join('·') : x)) })}>칸에 넣기</Btn><Btn onClick={() => go({ step: 'loose' })}>빠져나갔어요</Btn></>}
        {!thumb && v.step === 'in' && <Btn main onClick={() => go(next ? { step: 'pick', at: v.at + 1, pen: -1, ok: [] } : start)}>{next ? '다음 동물 보기' : '처음으로'}</Btn>}
        {!thumb && v.step === 'loose' && <><Btn main onClick={() => go({ step: 'door', ok: [] })}>가게 안에서 잡았어요</Btn><Btn onClick={() => go({ step: 'gone' })}>밖으로 나갔어요</Btn></>}
        {!thumb && v.step === 'gone' && <><Call no={owner} name="보호자" thumb={thumb} /><Btn onClick={() => go({ step: 'door', ok: [] })}>찾아서 돌아왔어요</Btn></>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 베인 곳 알리기 ── */

const WOUND: [name: string, x: number, y: number, vet: boolean][] = [['귀', 44, -80, true], ['발바닥', 37, -3, true], ['배', 2, -36, false], ['다리', -29, -18, false]];
const NOTE = ['때와 자리', '쓰던 도구', '누른 시간과 병원', '상처 사진'];

/** 누르고, 병원을 보고, 바로 전화하고, 적는다. 데리러 올 때까지 기다리지 않는다. */
export function NickTell({ thumb = false, mins = 5, vet = VET, owner = OWNER }: P & { /** 누르는 시간(분) */ mins?: number; vet?: string; owner?: string } = {}) {
  type V = { step: 'place' | 'press' | 'vet' | 'call' | 'miss' | 'note' | 'done'; at: number; sent: boolean; note: string[] };
  const start = { step: 'place' as const, at: -1, sent: false, note: [] as string[] };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ ear: { at: 0 }, press: { step: 'press', at: 2 }, vet: { step: 'vet', at: 0, sent: true }, call: { step: 'call', at: 2 }, miss: { step: 'miss', at: 0, sent: true }, note: { step: 'note', at: 2 }, done: { step: 'done', at: 2, note: NOTE } }) as Record<string, Partial<V>>)[s] ?? {});
  const w = WOUND[v.at], left = NOTE.length - v.note.length, now = { place: 0, press: 0, vet: 1, call: 2, miss: 2, note: 3, done: 4 }[v.step], must = v.sent || !!w?.[3];
  const say = { place: w ? '깨끗한 거즈를 대요' : '어디를 베었나요?', press: `${mins}분 동안 눌러요`, vet: '동물병원부터 불러요', call: '지금 보호자에게 전화해요', miss: '글을 남기고 다시 걸어요', note: '있었던 일을 적어요', done: '상처를 보호자와 같이 봐요' }[v.step];
  const sub = { place: w ? (w[3] ? '이 자리는 작아 보여도 병원에 보여요' : '누르기 전에 털을 뽑지 않아요') : '작아 보여도 미용을 멈춰요', press: '떼어 보면 다시 나요. 약은 바르지 않아요', vet: '누른 채로 말해요', call: '데리러 올 때까지 기다리지 않아요', miss: v.sent ? '병원은 기다리지 않고 가요' : '상처를 계속 보면서 걸어요', note: left ? `적을 것이 ${left}가지 남았어요` : '본 것과 한 일만 써요', done: '며칠 동안 볼 것을 적어 줘요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ ear: '귀', press: '누르기', vet: '병원', call: '보호자 전화', miss: '안 받음', note: '적기', done: '마침' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={w ? `초코 · ${w[0]}` : '초코'} title={say} sub={sub} big={v.step === 'vet' || v.step === 'call'} />
        <Off demo={demo} text="전화는 그대로 쓸 수 있어요. 적은 것은 기기에 남아요." />
        <Pic h={210} label={`${w ? `개. 베인 자리 ${w[0]}` : '개'}. 차례: 누르기, ${must ? '병원' : '병원은 볼 때만'}, 전화, 적기 가운데 ${now}개 마침`}>
          <Dog x={200} y={130} s={1.2} ears={v.step === 'done' ? 'up' : 'back'} />{w && <circle className="grm-wound" data-k={v.step === 'done' ? 'ok' : undefined} cx={200 + w[1] * 1.2} cy={130 + w[2] * 1.2} r="13" />}
          <path className="cgd-week" d="M60 168H360" />{['누르기', '병원', '전화', '적기'].map((t, i) => { const x = 60 + i * 100; return <g key={t}><circle className="grm-step" data-k={i < now ? (i === 1 && !v.sent ? 'none' : 'ok') : i === now ? 'now' : i === 1 && !must ? 'none' : undefined} cx={x} cy={168} r={i === now ? 14 : 11} /><Word x={x} y={203} mid>{t}</Word></g>; })}
        </Pic>
        {!thumb && v.step === 'place' && <><Chips legend="베인 자리" all={WOUND.map((x) => x[0])} on={w ? [w[0]] : []} onPick={(x) => go({ at: WOUND.findIndex((y) => y[0] === x) }, false)} /><Btn main off={!w} onClick={() => go({ step: 'press' })}>누르기 시작하기</Btn></>}
        {!thumb && v.step === 'press' && <><Btn main onClick={() => go(must ? { step: 'vet', sent: true } : { step: 'call' })}>{`${mins}분 눌렀더니 멎었어요`}</Btn><Btn onClick={() => go({ step: 'vet', sent: true })}>아직 피가 나거나 벌어졌어요</Btn></>}
        {!thumb && v.step === 'vet' && <><Call no={vet} name="동물병원" thumb={thumb} /><Btn main onClick={() => go({ step: 'call' })}>병원에 말했어요</Btn></>}
        {!thumb && (v.step === 'call' || v.step === 'miss') && w && <><Line icon="info">{`할 말: 미용하다 제가 ${w[0]} 쪽을 베었어요. ${mins}분 눌렀어요.${v.sent ? ' 동물병원에 보여요.' : ''} 죄송해요.`}</Line><Call no={owner} name="보호자" thumb={thumb} /><Btn main onClick={() => go({ step: 'note' })}>통화했어요</Btn></>}
        {!thumb && v.step === 'call' && <Btn onClick={() => go({ step: 'miss' })}>안 받아요</Btn>}
        {!thumb && v.step === 'note' && <><Ticks legend="적은 것" all={NOTE} on={v.note} set={(note) => go({ note }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>적기 마치기</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>처음으로</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

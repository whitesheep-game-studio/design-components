import { Chips } from './desk';
import type { P } from './desk';
import { Btn, Count, useDesk } from './PrintShop';
import { D, Dot, Page, T, Ticks, at, box, phone } from './PhoneFix';
import type { K } from './PhoneFix';

/*
 * WSDS 1.76.0 네일숍 8종.
 * 길이, 겹, 시간, 틈, 온도는 지어낸 예시이고 앱이 넘긴다.
 * 병의 이름을 말하거나 괜찮다고 정하지 않고, 본 것과 할 일을 쓴다.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
/** 차례를 보이는 점. 끝난 것은 찬 점, 지금은 굵은 고리 */
const Step = ({ x, y, i, now, bad }: { x: number; y: number; i: number; now: number; bad?: boolean }) => <Dot x={x} y={y} r={i === now ? 13 : 10} k={i < now ? 'full' : i > now ? 'sheet' : bad ? 'off' : 'sel'} w={i === now ? 7 : 3} />;
/** 한도에 눈금이 있는 줄. 길이는 110이다. */
const Bar = ({ x, y, part, tick, bad }: { x: number; y: number; part: number; tick?: number; bad?: boolean }) => <><D k="soft" w={6} d={`M${x} ${y}H${x + 110}`} />{part > 0 && <D k={bad ? 'bad' : 'go'} w={12} d={`M${x} ${y}H${r1(x + 110 * Math.min(1, part))}`} />}{tick !== undefined && <D w={5} d={`M${r1(x + 110 * tick)} ${y - 12}V${y + 12}`} />}</>;

/* ── 손톱 먼저 보기 ── */

const FINGERS = ['엄지', '검지', '중지', '약지', '소지'];
const SEEN: [name: string, say: string, sub: string, blank: boolean][] = [
  ['얇고 휘어요', '짧게 하고 갈지 않아요', '얇은 손톱은 길면 꺾이기 쉬워요', false],
  ['초록빛이 보여요', '이 손톱은 비워 둬요', '덮지 않고 마르게 둬요. 퍼지거나 아프면 병원에 가 보라고 해요', true],
  ['검은 줄이 있어요', '이 손톱은 비워 둬요', '무슨 병인지 말하지 않아요. 병원에서 보라고만 해요', true],
  ['붓고 아파요', '이 손톱은 만지지 않아요', '병원에 먼저 가 보라고 해요', true],
];

/** 이상한 손톱은 덮지 않고 비워 둔다. */
export function NailLook({ thumb = false, fingers = FINGERS, signs = SEEN }: P & { /** 다섯 손가락 */ fingers?: string[]; signs?: typeof SEEN } = {}) {
  /** seen의 수는 signs의 자리. -1은 보이는 것이 없음 */
  type V = { step: 'look' | 'tell' | 'done'; seen: number[] };
  const start: V = { step: 'look', seen: [] };
  const desk = useDesk<V>(() => start, at<V>({ mid: { seen: [-1, 0] }, thin: { step: 'tell', seen: [-1, 0] }, green: { step: 'tell', seen: [-1, -1, 1] }, line: { step: 'tell', seen: [2] }, sore: { step: 'tell', seen: [-1, 0, -1, 3] }, all: { step: 'done', seen: [-1, -1, -1, -1, -1] }, done: { step: 'done', seen: [-1, 0, 1, -1, 3] } })), { v, go } = desk, s = v.step;
  const i = s === 'tell' ? v.seen.length - 1 : v.seen.length, sign = signs[v.seen[i]], blank = fingers.filter((_, n) => signs[v.seen[n]]?.[3]);
  const next = (seen: number[]) => go({ step: seen.length < 5 ? 'look' : 'done', seen });
  const say = { look: `${fingers[i]} 손톱에 무엇이 보이나요?`, tell: sign?.[1] ?? '', done: blank.length ? `손톱 ${5 - blank.length}개에만 발라요` : '다섯 손톱에 발라요' }[s];
  const sub = { look: '지운 손톱을 밝은 데서 봐요', tell: sign?.[2] ?? '', done: blank.length ? `비워 둘 손톱: ${blank.join(', ')}` : '하고 싶은 것을 손님에게 물어요' }[s];
  const top = [78, 40, 22, 36, 66];
  return (
    <Page desk={desk} thumb={thumb} more={{ mid: '보는 중', thin: '얇음', green: '초록빛', line: '검은 줄', sore: '붓고 아픔', all: '모두 바르기', done: '비워 둘 손톱' }} off="본 것은 이 기기에만 남아 있어요." over={s === 'done' ? '다 본 손' : `손톱 다섯 가운데 ${i + 1}번째`} say={say} sub={sub} big={s === 'tell' && sign?.[3]} h={214}
      label={`본 손톱 ${s === 'look' ? i : Math.min(5, i + 1)}개. ${s === 'tell' ? `${fingers[i]}, ${sign?.[0]}` : `비워 둘 손톱 ${blank.length}개`}`}
      pic={fingers.map((name, n) => {
        const x = 50 + n * 80, y = top[n], me = n === i && s !== 'done', off = n < v.seen.length && signs[v.seen[n]]?.[3] && !me, kind = me ? v.seen[i] : undefined;
        return <g key={name}>
          <D k="body" w={3} d={phone(x - 27, y, 54, 184 - y, 26)} />
          <D k={me ? (s === 'tell' ? 'off' : 'sel') : off ? 'soft' : n < i ? 'full' : 'sheet'} dash={off} w={me ? 6 : off ? 4 : 3} d={phone(x - 17, y + 10, 34, 46, 14)} />
          {me && kind === 0 && <D k="bad" w={4} d={`M${x - 9} ${y + 28}Q${x - 4} ${y + 20} ${x} ${y + 28}Q${x + 4} ${y + 36} ${x + 9} ${y + 28}M${x - 9} ${y + 42}Q${x - 4} ${y + 34} ${x} ${y + 42}Q${x + 4} ${y + 50} ${x + 9} ${y + 42}`} />}
          {me && kind === 1 && <Dot x={x} y={y + 34} r={9} k="ink" />}
          {me && kind === 2 && <D w={6} d={`M${x + 3} ${y + 18}V${y + 48}`} />}
          {me && kind === 3 && <Dot x={x} y={y + 33} r={34} k="bad" w={5} dash />}
          <T x={x} y={204}>{name}</T>
        </g>;
      })}>
      {s === 'look' && <><Btn onClick={() => next([...v.seen, -1])}>보이는 것이 없어요</Btn>{signs.map(([name], n) => <Btn key={name} onClick={() => go({ step: 'tell', seen: [...v.seen, n] })}>{name}</Btn>)}</>}
      {s === 'tell' && <Btn main onClick={() => next(v.seen)}>{i < 4 ? '다음 손톱' : '다 봤어요'}</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 손톱 끝 모양 고르기 ── */

const SHAPES = ['둥글게', '네모나게', '타원으로', '뾰족하게'];
const DAILY = ['딱히 없어요', '렌즈를 껴요', '아기를 안아요', '장갑을 껴요'];
/** 손톱 끝. 밑변은 y에 있고 가운데는 x, 반 너비는 w, 높이는 l이다. */
const tip = (shape: number, x: number, y: number, w: number, l: number) => { const a = x - w, b = x + w, t = y - l, c = Math.min(l, shape === 1 ? 6 : 22); return shape === 3 ? `M${a} ${y}L${x} ${t}L${b} ${y}Z` : shape === 2 ? `M${a} ${y}Q${a} ${t} ${x} ${t}Q${b} ${t} ${b} ${y}Z` : `M${a} ${y}V${t + c}Q${a} ${t} ${a + c} ${t}H${b - c}Q${b} ${t} ${b} ${t + c}V${y}Z`; };

/** 정한 길이를 넘으면 시작하지 않고, 한 손톱만 먼저 해 본다. */
export function TipShape({ thumb = false, most = 6, tight = 2, daily = DAILY }: P & { /** 길이의 끝(mm) */ most?: number; /** 하는 일이 있을 때의 끝(mm) */ tight?: number; /** 첫째는 하는 일이 없음 */ daily?: string[] } = {}) {
  type V = { step: 'pick' | 'one' | 'done'; shape: number; n: number; life: number };
  const start: V = { step: 'pick', shape: 0, n: 2, life: 0 };
  const desk = useDesk<V>(() => start, at<V>({ oval: { shape: 2, n: 5 }, long: { shape: 1, n: 8 }, lens: { shape: 3, n: 2, life: 1 }, baby: { shape: 0, n: 4, life: 2 }, one: { step: 'one', shape: 2, n: 5 }, done: { step: 'done', shape: 2, n: 5 } })), { v, go } = desk, s = v.step;
  const lim = v.life ? tight : most, over = v.n > lim, sharp = v.life > 0 && v.shape === 3, no = over || sharp, apex = 282 + v.n * 4;
  const say = { pick: over ? '부러지기 쉬운 길이예요' : sharp ? '끝이 너무 뾰족해요' : `${SHAPES[v.shape]} ${v.n}mm로 해 봐요`, one: '한 손톱만 먼저 보여 줘요', done: '나머지도 같게 해요' }[s];
  const sub = { pick: over ? `${lim}mm까지만 해요` : sharp ? '눈이나 살을 긁을 수 있어요. 다른 모양을 골라요' : '길수록 두꺼운 자리를 끝 쪽으로 옮겨요', one: '책상을 두드리고 머리카락을 넘겨 보게 해요', done: '열 손톱의 길이를 옆에서 맞춰 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ oval: '타원', long: '너무 긺', lens: '너무 뾰족함', baby: '아기를 안음', one: '한 손톱 먼저', done: '다 하기' }} off="고른 모양은 기기에 남아 있어요." over="손톱 끝" say={say} sub={sub} h={212}
      label={`${SHAPES[v.shape]}, ${v.n}mm. ${lim}mm까지`}
      pic={<>
        <D k="body" d="M50 190V136Q50 112 72 112H148Q170 112 170 136V190" /><D k="soft" d="M30 190H190" />
        <D k="sheet" d={`M72 112V150Q72 178 110 178Q148 178 148 150V112Z`} />
        <D k={no ? 'off' : s === 'done' ? 'full' : 'sel'} w={6} d={tip(v.shape, 110, 112, 38, v.n * 10)} />
        <D k={over ? 'bad' : 'soft'} dash d={`M40 ${112 - lim * 10}H180`} /><T x={110} y={146}>{`${v.n}mm`}</T><T x={200} y={112 - lim * 10} left>{`${lim}mm`}</T>
        <D k="body" d={phone(236, 128, 104, 46, 22)} />
        <D k={no ? 'off' : 'sheet'} d={`M256 128Q${apex} 92 ${r1(330 + v.n * 7)} 128Z`} /><Dot x={r1((256 + 2 * apex + 330 + v.n * 7) / 4)} y={110} r={8} k={no ? 'off' : 'full'} /><T x={310} y={80}>두꺼운 자리</T><T x={300} y={200}>옆에서 본 것</T>
      </>}>
      {s === 'pick' && <><Chips legend="끝 모양" all={SHAPES} on={[SHAPES[v.shape]]} onPick={(x) => go({ shape: SHAPES.indexOf(x) }, false)} /><Count name="길이" n={v.n} min={1} max={10} unit="mm" thumb={thumb} onSet={(n) => go({ n }, false)} /><Chips legend="자주 하는 일" all={daily} on={[daily[v.life]]} onPick={(x) => go({ life: daily.indexOf(x) }, false)} /><Btn main off={no} onClick={() => go({ step: 'one' })}>한 손톱 먼저 하기</Btn></>}
      {s === 'one' && <><Btn onClick={() => go({ step: 'done' })}>마음에 든대요</Btn><Btn onClick={() => go({ step: 'pick' })}>바꾸고 싶대요</Btn></>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 젤 갈아 내기 ── */

const COVER = ['탑 젤', '색 젤', '색 젤'];

/** 밑 젤을 얇게 남기고 멈춘다. 뜨거우면 떼고 쉰다. */
export function FileDepth({ thumb = false, cover = COVER }: P & { /** 위에서부터 갈아 낼 겹. 셋까지 */ cover?: string[] } = {}) {
  type V = { step: 'file' | 'hot' | 'done' | 'deep'; n: number };
  const start: V = { step: 'file', n: 0 }, all = cover.length;
  const desk = useDesk<V>(() => start, at<V>({ mid: { n: 1 }, hot: { step: 'hot', n: 1 }, done: { step: 'done', n: all }, deep: { step: 'deep', n: all } })), { v, go } = desk, s = v.step;
  const say = { file: `지금은 ${cover[v.n]}만 갈아요`, hot: '떼고 쉬어요', done: '여기서 멈춰요', deep: '이 손톱은 그만 갈아요' }[s];
  const sub = { file: '누르지 않고 스쳐요. 가루를 털고 봐요', hot: '한자리에 머물면 뜨거워져요. 식은 다음에 이어서 해요', done: '얇게 남은 밑 젤이 손톱을 지켜요', deep: '오늘은 젤을 올리지 않고 짧게 다듬어요' }[s];
  const y = (n: number) => 20 + n * 32, hit = s === 'deep' ? y(all + 1) : y(v.n);
  return (
    <Page desk={desk} thumb={thumb} more={{ mid: '가는 중', hot: '뜨거움', done: '밑 젤만 남음', deep: '손톱이 보임' }} off="간 겹은 기기에 남아 있어요." over={`${all}겹 가운데 간 것 ${v.n}겹`} say={say} sub={sub} big={s === 'hot' || s === 'deep'} h={200}
      label={`옆에서 본 손톱. 간 것 ${v.n}겹. ${s === 'deep' ? '손톱이 드러남' : '밑 젤은 남아 있음'}`}
      pic={<>
        {cover.map((name, n) => <g key={n}><D k={n < v.n ? 'soft' : n === v.n && s !== 'done' ? (s === 'hot' ? 'off' : 'sel') : 'body'} dash={n < v.n} w={n === v.n ? 6 : 3} d={box(24, y(n), 250, 28)} /><T x={38} y={y(n) + 14} left>{name}</T></g>)}
        <D k={s === 'deep' ? 'soft' : s === 'done' ? 'sel' : 'sheet'} dash={s === 'deep'} w={s === 'done' ? 6 : 3} d={box(24, y(all), 250, 28)} /><T x={38} y={y(all) + 14} left>밑 젤</T>
        <D k={s === 'deep' ? 'off' : 'body'} w={s === 'deep' ? 6 : 3} d={`M24 ${y(all + 1)}H274V${y(all + 1) + 42}H24Z`} /><T x={38} y={y(all + 1) + 21} left>손톱</T>
        {(s === 'file' || s === 'hot') && <g transform={s === 'hot' ? 'translate(34 0)' : undefined}><D k="ink" d={box(252, hit - 4, 44, 24)} /><D w={14} d={`M300 ${hit + 8}H372`} /></g>}
        {s === 'hot' && <D k="bad" w={6} d={`M250 ${hit - 16}Q240 ${hit - 6} 250 ${hit + 4}Q260 ${hit + 14} 250 ${hit + 24}M228 ${hit - 16}Q218 ${hit - 6} 228 ${hit + 4}Q238 ${hit + 14} 228 ${hit + 24}`} />}
      </>}>
      {s === 'file' && <><Btn main onClick={() => go(v.n + 1 < all ? { n: v.n + 1 } : { step: 'done', n: all })}>한 겹 갈았어요</Btn><Btn onClick={() => go({ step: 'hot' })}>뜨겁대요</Btn></>}
      {s === 'hot' && <Btn main onClick={() => go({ step: 'file' })}>이제 안 뜨겁대요</Btn>}
      {(s === 'file' || s === 'done') && <Btn onClick={() => go({ step: 'deep', n: all })}>손톱이 드러났어요</Btn>}
      {(s === 'done' || s === 'deep') && <Btn onClick={() => go(start)}>다음 손톱 보기</Btn>}
    </Page>
  );
}

/* ── 젤 불려 떼기 ── */

const WRAP = ['살에 크림을 발랐어요', '손톱만 한 솜을 올렸어요', '너무 조이지 않게 감쌌어요'];

/** 정한 시간이 차기 전에는 밀어 보지 않고, 안 밀리면 더 불린다. */
export function SoakWait({ thumb = false, wait = 10, more = 5, most = 2, checks = WRAP }: P & { /** 처음 불리는 분 */ wait?: number; /** 더 불리는 분 */ more?: number; /** 더 불리는 번 */ most?: number; checks?: string[] } = {}) {
  type V = { step: 'cover' | 'soak' | 'stuck' | 'grow' | 'sting' | 'off'; on: string[]; n: number; round: number };
  const start: V = { step: 'cover', on: [], n: 0, round: 0 };
  const desk = useDesk<V>(() => start, at<V>({ cover: { on: checks.slice(0, 1) }, soak: { step: 'soak', n: wait - 4 }, full: { step: 'soak', n: wait }, stuck: { step: 'stuck', n: wait, round: 1 }, again: { step: 'soak', n: wait + 2, round: 1 }, grow: { step: 'grow', n: wait + more * most, round: most }, sting: { step: 'sting', n: 3 }, off: { step: 'off', n: wait } })), { v, go } = desk, s = v.step;
  const need = wait + v.round * more, short = need - v.n, left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { cover: left ? '감싸기 전에 봐요' : '이제 시간을 재요', soak: short > 0 ? `${short}분 더 기다려요` : '나무 막대로 살짝 밀어 봐요', stuck: '더 불려요', grow: '뜯지 않고 길러요', sting: '풀고 물로 씻어요', off: '기름을 발라 줘요' }[s];
  const sub = { cover: left ? `볼 것이 ${left}가지 남았어요` : '불을 가까이 두지 않아요', soak: short > 0 ? '따가우면 바로 말하게 해요' : '저절로 밀리는 것만 떼요', stuck: `긁지 않고 ${more}분 더 감싸요`, grow: '짧게 자르고 남은 것은 자라 나가게 둬요', sting: '오늘은 그만해요. 계속 아프면 병원에 가 보라고 해요', off: '하얗게 뜬 데가 있으면 오늘은 쉬게 해요' }[s];
  const wrapped = s === 'soak' || s === 'stuck';
  return (
    <Page desk={desk} thumb={thumb} more={{ cover: '감싸는 중', soak: '불리는 중', full: '시간이 참', stuck: '안 밀림', again: '더 불리는 중', grow: '그래도 안 됨', sting: '따가움', off: '다 뗌' }} off="시간은 기기의 시계로 계속 재요." over="바른 젤 떼기" say={say} sub={sub} big={s === 'sting'} h={200}
      label={`${wrapped ? '감싼 손가락' : '손가락'}. ${need}분 가운데 ${v.n}분 지남`}
      pic={<>
        <D k="body" d="M50 196V66Q50 16 95 16Q140 16 140 66V196" /><D k="soft" d="M30 196H160" />
        <D k={s === 'off' ? 'sheet' : s === 'sting' ? 'off' : 'full'} w={s === 'sting' ? 6 : 4} d={s === 'grow' ? phone(69, 46, 52, 54, 16) : phone(69, 28, 52, 72, 20)} />
        {wrapped && <><D k="sheet" d={box(40, 22, 110, 92)} /><D k="soft" d="M40 48L150 34M40 74L150 60M40 100L150 86" /></>}
        {s === 'sting' && <Dot x={95} y={64} r={56} k="bad" w={6} dash />}
        {Array.from({ length: need }, (_, n) => <D key={n} k={n < v.n ? 'full' : n === v.n && s === 'soak' ? 'sel' : 'soft'} dash={n > v.n || (n === v.n && s !== 'soak')} w={4} d={box(208 + (n % 5) * 40, 20 + Math.floor(n / 5) * 42, 30, 30)} />)}
      </>}>
      {s === 'cover' && <><Ticks legend="감싸기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'soak', n: 0, round: 0 })}>시간 재기</Btn></>}
      {s === 'soak' && <><Count name="지난 시간" n={v.n} max={need} unit="분" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={short > 0} onClick={() => go({ step: 'off' })}>저절로 밀려요</Btn><Btn off={short > 0} onClick={() => go(v.round < most ? { step: 'stuck', round: v.round + 1 } : { step: 'grow' })}>안 밀려요</Btn></>}
      {s === 'stuck' && <Btn main onClick={() => go({ step: 'soak' })}>다시 감쌌어요</Btn>}
      {wrapped && <Btn onClick={() => go({ step: 'sting' })}>따갑대요</Btn>}
      {(s === 'grow' || s === 'sting' || s === 'off') && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 젤이 살에 안 닿게 바르기 ── */

const GLOVE = ['장갑을 새로 꼈어요', '이 젤에 맞는 램프예요'];

/** 살에 닿았으면 굽기 전에 닦는다. 가려우면 지우고 멈춘다. */
export function GelEdge({ thumb = false, least = 1, checks = GLOVE }: P & { /** 살과 띄울 틈(mm) */ least?: number; checks?: string[] } = {}) {
  type V = { step: 'ready' | 'paint' | 'cure' | 'itch'; on: string[]; n: number };
  const start: V = { step: 'ready', on: [], n: 0.5 };
  const desk = useDesk<V>(() => start, at<V>({ ready: { on: checks.slice(0, 1) }, near: { step: 'paint' }, touch: { step: 'paint', n: 0 }, clear: { step: 'paint', n: least }, cure: { step: 'cure', n: least }, itch: { step: 'itch', n: least } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, touch = v.n === 0, near = v.n < least, g = v.n * 12;
  const say = { ready: left ? '바르기 전에 봐요' : '이제 얇게 발라요', paint: touch ? '살에 닿았어요' : near ? '살과 너무 가까워요' : '이제 구워요', cure: '다 구운 다음에 만져요', itch: '지우고 멈춰요' }[s];
  const sub = { ready: left ? `볼 것이 ${left}가지 남았어요` : '살과 사이를 띄우고 발라요', paint: touch ? '굽기 전에 나무 막대로 닦아요' : near ? `${least}mm는 띄워요` : '흐르기 전에 램프에 넣어요', cure: '끈적한 것이 살에 묻지 않게 닦아요', itch: '같은 젤을 다시 쓰지 않아요. 병원에 가 보라고 해요' }[s];
  const gel = s === 'paint' || s === 'cure';
  return (
    <Page desk={desk} thumb={thumb} more={{ ready: '바르기 전', near: '너무 가까움', touch: '살에 닿음', clear: '띄워 바름', cure: '구운 다음', itch: '가려움' }} off="본 것은 기기에 남아 있어요." over="젤 바르기" say={say} sub={sub} big={s === 'itch' || (s === 'paint' && touch)} h={200}
      label={gel ? `바른 젤과 살의 틈 ${v.n}mm. 띄울 틈 ${least}mm` : s === 'itch' ? '젤을 지운 손톱. 둘레가 가려움' : '아직 바르지 않은 손톱'}
      pic={<>
        <D k="body" d="M46 196V80Q46 8 116 8Q186 8 186 80V196" /><D k="soft" d="M26 196H206" />
        <D k="sheet" d={phone(68, 24, 96, 136, 36)} />
        {gel && (touch ? <D k="off" w={6} d={phone(60, 24, 112, 144, 42)} /> : <D k={near ? 'sel' : 'full'} w={6} d={phone(r1(68 + g), r1(24 + g), r1(96 - 2 * g), r1(136 - 2 * g), r1(36 - g))} />)}
        {s === 'itch' && <><D k="bad" dash w={6} d={phone(56, 14, 120, 158, 46)} /><D k="bad" w={5} d="M198 60L214 52M200 84H218M198 108L214 116" /></>}
        <T x={315} y={64}>살과의 틈</T><Bar x={260} y={96} part={gel ? v.n / 2 : 0} tick={least / 2} bad={near} /><T x={315} y={128}>{gel ? `${v.n} / ${least}mm` : `${least}mm 띄우기`}</T>
      </>}>
      {s === 'ready' && <><Ticks legend="바르기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'paint', n: 0.5 })}>발랐어요</Btn></>}
      {s === 'paint' && <><Count name="살과의 틈" n={v.n} max={2} step={0.5} unit="mm" thumb={thumb} onSet={(n) => go({ n }, false)} />{touch ? <Btn main onClick={() => go({ n: least })}>닿은 것을 닦았어요</Btn> : <Btn main off={near} onClick={() => go({ step: 'cure' })}>램프에 굽기</Btn>}</>}
      {s === 'cure' && <Btn main onClick={() => go({ step: 'paint', n: 0.5 })}>다음 손톱 바르기</Btn>}
      {gel && <Btn onClick={() => go({ step: 'itch' })}>가렵거나 빨개요</Btn>}
      {s === 'itch' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 램프에 굽기 ── */

const COATS = ['밑 젤', '색 젤', '탑 젤'];

/** 뜨겁다고 하면 손부터 뺀다. 같은 겹에서 또 뜨거우면 얇게 다시 바른다. */
export function LampPull({ thumb = false, coats = COATS, secs = 60, by = 10, most = 2 }: P & { /** 겹 셋 */ coats?: string[]; /** 한 겹을 굽는 초 */ secs?: number; /** 한 번 누를 때의 초 */ by?: number; /** 이만큼 뜨거우면 다시 바른다 */ most?: number } = {}) {
  type V = { step: 'in' | 'out' | 'thin' | 'done'; coat: number; n: number; hots: number };
  const start: V = { step: 'in', coat: 0, n: 0, hots: 0 };
  const desk = useDesk<V>(() => start, at<V>({ mid: { coat: 1, n: 30 }, full: { coat: 1, n: secs }, out: { step: 'out', coat: 1, n: 20, hots: 1 }, thin: { step: 'thin', coat: 1, n: 30, hots: most }, last: { coat: 2, n: secs }, done: { step: 'done', coat: 3, n: 0 } })), { v, go } = desk, s = v.step;
  const short = secs - v.n, last = v.coat >= coats.length - 1;
  const say = { in: short > 0 ? `${short}초 더 구워요` : '이 겹은 다 구웠어요', out: '손부터 빼요', thin: '닦고 얇게 다시 발라요', done: '다 구웠어요' }[s];
  const sub = { in: short > 0 ? '뜨거우면 바로 빼라고 먼저 말해요' : last ? '손을 빼고 식혀요' : `다음에 바를 것: ${coats[v.coat + 1]}`, out: '참게 하지 않아요. 가라앉으면 남은 시간만 구워요', thin: '같은 겹에서 또 뜨거웠어요. 손톱이 얇은지도 봐요', done: '식은 다음에 기름을 발라 줘요' }[s];
  const inside = s === 'in', y = inside ? 78 : 138, hot = s === 'out' || s === 'thin';
  return (
    <Page desk={desk} thumb={thumb} more={{ mid: '굽는 중', full: '한 겹 끝', out: '뜨거움', thin: '또 뜨거움', last: '마지막 겹', done: '다 구움' }} off="시간은 기기의 시계로 재요." over={s === 'done' ? '램프' : `${coats.length}겹 가운데 ${v.coat + 1}번째, ${coats[v.coat]}`} say={say} sub={sub} big={hot} h={212}
      label={`램프 ${inside ? '안에 넣은' : '밖으로 뺀'} 손. ${s === 'done' ? '모두 구움' : `${secs}초 가운데 ${v.n}초`}`}
      pic={<>
        <D k="body" d="M24 128V54Q24 14 64 14H216Q256 14 256 54V128Z" /><D k="sheet" d="M52 128V58H228V128Z" />
        {inside && <D k="go" w={6} d="M84 66V74M112 66V74M140 66V74M168 66V74M196 66V74" />}
        <D k="ink" d={`M118 208V${y + 40}H162V208Z`} /><D w={17} d={`M108 ${y + 12}V${y + 34}M129 ${y + 8}V${y + 34}M151 ${y + 8}V${y + 34}M172 ${y + 12}V${y + 34}`} /><D k="ink" d={phone(98, y + 24, 84, 38, 14)} />
        {hot && <D k="bad" w={6} d="M72 144Q62 154 72 164Q82 174 72 184M208 144Q198 154 208 164Q218 174 208 184" />}
        <D k="soft" w={5} d="M300 30V126" />{coats.map((c, i) => <g key={c}><Step x={300} y={30 + i * 48} i={i} now={v.coat} bad={hot} /><T x={324} y={30 + i * 48} left>{c}</T></g>)}
        {s !== 'done' && <><Bar x={290} y={168} part={v.n / secs} bad={hot} /><T x={345} y={196}>{`${v.n} / ${secs}초`}</T></>}
      </>}>
      {s === 'in' && <><Count name="구운 시간" n={v.n} max={secs} step={by} unit="초" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={short > 0} onClick={() => go(last ? { step: 'done', coat: coats.length } : { coat: v.coat + 1, n: 0, hots: 0 })}>{last ? '손을 뺐어요' : '다음 겹 굽기'}</Btn><Btn onClick={() => go({ step: v.hots + 1 >= most ? 'thin' : 'out', hots: v.hots + 1 })}>뜨겁대요</Btn></>}
      {s === 'out' && <Btn main onClick={() => go({ step: 'in' })}>이제 안 뜨겁대요</Btn>}
      {s === 'thin' && <Btn main onClick={() => go({ step: 'in', n: 0, hots: 0 })}>다시 발랐어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 피가 났을 때 ── */

const STEPS: [name: string, say: string, sub: string, did: string][] = [
  ['장갑', '멈추고 장갑부터 껴요', '미안하다고 먼저 말해요', '장갑을 꼈어요'],
  ['씻기', '흐르는 물에 씻어요', '손님 손을 살살 잡아 줘요', '씻었어요'],
  ['누르기', '새 수건으로 눌러요', '자꾸 떼어 보지 않아요', '피가 멎었어요'],
  ['밴드', '소독하고 밴드를 붙여요', '밴드에 살이 빨개지는지 먼저 물어요', '밴드를 붙였어요'],
  ['도구', '닿은 도구를 따로 둬요', '한 번 쓰는 것은 버리고, 나머지는 씻어서 소독해요', '따로 뒀어요'],
];

/** 도구를 따로 두기 전에는 끝나지 않는다. */
export function NickStop({ thumb = false, steps = STEPS }: P & { /** 다섯 단계 */ steps?: typeof STEPS } = {}) {
  type V = { at: number; bad: boolean };
  const start: V = { at: 0, bad: false }, all = steps.length;
  const desk = useDesk<V>(() => start, at<V>({ wash: { at: 1 }, press: { at: 2 }, bad: { at: 2, bad: true }, band: { at: 3 }, tool: { at: 4 }, done: { at: all } })), { v, go } = desk, i = v.at, done = i >= all;
  const say = v.bad ? '누른 채로 병원에 가요' : done ? '장갑을 벗고 손을 씻어요' : steps[i][1];
  const sub = v.bad ? '손님을 혼자 보내지 않아요' : done ? '이 손가락은 오늘 더 하지 않아요' : steps[i][2];
  return (
    <Page desk={desk} thumb={thumb} more={{ wash: '씻기', press: '누르기', bad: '안 멎음', band: '밴드', tool: '도구', done: '끝남' }} off="단계는 그대로 볼 수 있어요." over="피가 난 손가락" say={say} sub={sub} big={v.bad} h={212}
      label={`${v.bad ? '피가 안 멎음. ' : ''}${done ? '다섯 단계를 마침' : `다섯 단계 가운데 ${i + 1}번째, ${steps[i][0]}`}`}
      pic={<>
        <D k="body" d="M50 206V66Q50 16 95 16Q140 16 140 66V206" /><D k="soft" d="M30 206H170" />
        <D k="sheet" d={phone(69, 28, 52, 64, 20)} />
        {i < 3 && <D k="red" d="M140 74Q160 104 140 112Q120 104 140 74Z" />}
        {i === 1 && <D k="go" w={6} d="M112 4V20M140 4V40M168 4V56" />}
        {i === 2 && <D k={v.bad ? 'off' : 'sel'} w={6} d={box(42, 78, 112, 50)} />}
        {i > 2 && <><D k="sheet" d={box(42, 96, 106, 36)} /><D k="soft" d="M78 96V132M112 96V132" /></>}
        <D k="soft" w={5} d="M220 24V184" />{steps.map(([name], n) => <g key={name}><Step x={220} y={24 + n * 40} i={n} now={i} bad={v.bad} /><T x={246} y={24 + n * 40} left>{name}</T></g>)}
      </>}>
      {!done && !v.bad && <Btn main onClick={() => go({ at: i + 1 })}>{steps[i][3]}</Btn>}
      {i === 2 && !v.bad && <Btn onClick={() => go({ bad: true })}>피가 안 멎어요</Btn>}
      {v.bad && <Btn main onClick={() => go({ at: all - 1, bad: false })}>닿은 도구 보기</Btn>}
      {done && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 발 하기 전에 묻기 ── */

const ASKS: [name: string, ask: string][] = [['상처', '발에 상처나 물집이 있나요?'], ['느낌', '뜨거운 것이 잘 안 느껴지나요?'], ['당뇨', '당뇨가 있나요?'], ['약', '피가 잘 안 멎는 약을 먹나요?']];

/** 상처가 있으면 하지 않고, 느낌이 둔하면 병원에 먼저 간다. 물은 온도계로 잰다. */
export function FootAsk({ thumb = false, asks = ASKS, most = 37 }: P & { /** 물음 넷: 상처, 느낌, 당뇨, 약 */ asks?: typeof ASKS; /** 담글 수 있는 온도의 끝 */ most?: number } = {}) {
  type V = { step: 'ask' | 'wound' | 'numb' | 'water' | 'soak'; at: number; soft: boolean; n: number };
  const start: V = { step: 'ask', at: 0, soft: false, n: 40 };
  const desk = useDesk<V>(() => start, at<V>({ mid: { at: 2 }, wound: { step: 'wound' }, numb: { step: 'numb', at: 1 }, hot: { step: 'water', at: 4 }, warm: { step: 'water', at: 4, n: most }, soft: { step: 'water', at: 4, n: most, soft: true }, soak: { step: 'soak', at: 4, n: most } })), { v, go } = desk, s = v.step, i = v.at;
  const hot = v.n > most, stop = s === 'wound' || s === 'numb', wet = s === 'water' || s === 'soak';
  const say = { ask: asks[i]?.[1] ?? '', wound: '오늘은 발을 하지 않아요', numb: '발을 보는 병원에 먼저 가요', water: hot ? '물이 뜨거워요' : v.soft ? '담그고 살살 해요' : '이제 담가요', soak: '발가락 사이까지 말려요' }[s];
  const sub = { ask: '옆 손님이 듣지 않게 작게 물어요', wound: '다 나은 다음에 오라고 해요. 붓거나 고름이 있으면 병원에 가 보라고 해요', numb: '데어도 모를 수 있어서 담그지 않아요', water: hot ? `${most}도까지 식혀요. 온도계로 재요` : '굳은살은 줄로만 다듬어요. 칼은 쓰지 않아요', soak: '빨개지거나 아픈 데가 있으면 멈춰요' }[s];
  const answer = (yes: boolean) => go(yes && i === 0 ? { step: 'wound' } : yes && i === 1 ? { step: 'numb' } : { at: i + 1, soft: v.soft || yes, step: i + 1 < asks.length ? 'ask' : 'water' });
  return (
    <Page desk={desk} thumb={thumb} more={{ mid: '묻는 중', wound: '상처가 있음', numb: '느낌이 둔함', hot: '물이 뜨거움', warm: '물이 맞음', soft: '살살 하기', soak: '담근 다음' }} off="대답은 이 기기에만 남고 보내지 않아요." over={s === 'ask' ? `물음 ${asks.length}가지 가운데 ${i + 1}번째` : '발 관리'} say={say} sub={sub} big={stop} h={206}
      label={wet ? `발과 물. 물 온도 ${v.n}도, ${most}도까지` : `발. 물음 ${asks.length}가지 가운데 ${i + 1}번째, ${asks[i][0]}`}
      pic={<>
        <D k={stop ? 'off' : 'body'} w={stop ? 6 : 4} d="M66 186Q54 150 60 112Q52 62 92 54Q150 50 150 92Q150 116 138 140Q134 168 126 186Q96 206 66 186Z" />
        {([[72, 36, 15], [98, 26, 10], [118, 28, 9], [135, 36, 8], [148, 48, 7]] as const).map(([x, y, r]) => <Dot key={x} x={x} y={y} r={r} k={stop ? 'off' : 'body'} w={4} />)}
        {s === 'wound' && <D k="bad" w={7} d="M88 92L112 116M112 92L88 116" />}
        {s === 'numb' && <D k="bad" dash w={6} d="M76 90H134M76 114H130M78 138H124" />}
        {wet ? <>
          <D k="go" w={6} d="M214 40Q232 26 250 40Q268 54 286 40Q304 26 322 40Q340 54 358 40Q376 26 394 40" />
          <T x={304} y={78}>물 온도</T><Bar x={249} y={112} part={(v.n - 30) / 15} tick={(most - 30) / 15} bad={hot} /><T x={304} y={146}>{`${v.n} / ${most}도`}</T>
        </> : <><D k="soft" w={5} d={`M220 32V${32 + (asks.length - 1) * 46}`} />{asks.map(([name], n) => <g key={name}><Step x={220} y={32 + n * 46} i={n} now={i} bad={stop} /><T x={246} y={32 + n * 46} left>{name}</T></g>)}</>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => answer(true)}>네</Btn><Btn onClick={() => answer(false)}>아니요</Btn></>}
      {s === 'water' && <><Count name="물 온도" n={v.n} min={30} max={45} unit="도" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={hot} onClick={() => go({ step: 'soak' })}>발 담그기</Btn></>}
      {(stop || s === 'soak') && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

import { Chips, type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Bar } from './WallFloor';

/*
 * 과일·채소 가게 여덟 종(WSDS 1.84.0). 파는 분이 흙과 물이 묻은 손으로 본다.
 * 안 본 칸과 안 잰 온도는 비워 둔다. 상한 것을 싸게 팔거나 덤으로 주는 길은 두지 않는다.
 * 온도·시간·골라낼 수는 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 병원 표시 */
const Clinic = ({ x, y }: { x: number; y: number }) => <><D k="sheet" d={phone(x, y, 90, 90, 10)} /><D k="go" w={14} d={`M${x + 45} ${y + 20}V${y + 70}M${x + 20} ${y + 45}H${x + 70}`} /></>;
/** 다 된 표시 */
const Done = ({ x, y }: { x: number; y: number }) => <D k="go" w={12} d={`M${x} ${y}L${x + 30} ${y + 30}L${x + 84} ${y - 30}`} />;
/** 봉지. 왼쪽 위가 (x, y)다. */
const Bag = ({ x, y, k = 'sheet' }: { x: number; y: number; k?: K }) => <D k={k} w={5} d={`M${x + 14} ${y}L${x + 30} ${y + 18}H${x + 54}L${x + 70} ${y}M${x + 30} ${y + 18}Q${x} ${y + 40} ${x + 6} ${y + 92}Q${x + 42} ${y + 104} ${x + 78} ${y + 92}Q${x + 84} ${y + 40} ${x + 54} ${y + 18}Z`} />;

/* ── 상자 밑까지 보기 ── */

const LAYER = ['위', '가운데', '밑'];

/** 세 칸을 모두 봐야 진열한다. 정한 수를 넘으면 덜 봤어도 돌려보낸다. */
export function CrateBottom({ thumb = false, most = 3 }: P & { /** 골라내고 팔 수 있는 무른 것의 수 */ most?: number } = {}) {
  type V = { step: 'look' | 'back' | 'done'; i: number; n: (number | null)[] };
  const start: V = { step: 'look', i: 0, n: [null, null, null] };
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 1, n: [0, null, null] }, pick: { i: 2, n: [0, 1, 1] }, clean: { i: 2, n: [0, 0, 0] }, over: { i: 2, n: [0, 1, 4] }, back: { step: 'back', n: [0, 1, 4] }, done: { step: 'done', n: [0, 0, 0] } })), { v, go } = desk, s = v.step;
  const left = v.n.filter((x) => x === null).length, sum = v.n.reduce<number>((a, x) => a + (x ?? 0), 0), look = s === 'look', over = look && sum > most, bad = over || s === 'back';
  const say = { look: over ? '이 상자는 돌려보내요' : left ? '세 칸을 모두 들어 봐요' : sum ? `무른 것 ${sum}개를 골라내요` : '이제 진열해요', back: '다른 상자와 떨어뜨려 둬요', done: '하루에 한 번 밑까지 들어 봐요' }[s];
  const sub = { look: over ? '사진을 찍어 산 곳에 바로 알려요' : left ? `안 본 칸이 ${left}곳 남았어요` : sum ? '골라낸 것은 다시 넣지 않아요' : '눌리지 않게 한 겹씩 놓아요', back: '가져갈 때까지 팔지 않아요', done: '밑에서 눌린 것부터 물러요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', pick: '골라내기', clean: '다 좋음', over: '너무 많음', back: '돌려보냄', done: '진열함' }} off="센 수는 이 기기에 남아 있어요." over="들여온 상자" say={say} sub={sub} big={bad} h={200}
      label={`${LAYER.map((x, k) => `${x} 칸 ${v.n[k] === null ? '안 봄' : `무른 것 ${v.n[k]}개`}`).join(', ')}. 골라낼 수 있는 수 ${most}개`}
      pic={<>{LAYER.map((x, k) => { const Y = 8 + k * 62, m = v.n[k]; return <g key={x}>
        <D k={m === null ? 'soft' : 'body'} dash={m === null} w={look && k === v.i && !over ? 7 : 4} d={box(20, Y, 262, 54)} />
        {m !== null && [0, 1, 2, 3, 4].map((j) => <Dot key={j} x={50 + j * 50} y={Y + 27} r={18} k={j < m ? 'off' : 'sel'} w={j < m ? 6 : 4} />)}
        {m !== null && [0, 1, 2, 3, 4].map((j) => j < m && <D key={j} k="bad" w={5} d={`M${43 + j * 50} ${Y + 20}L${57 + j * 50} ${Y + 34}M${57 + j * 50} ${Y + 20}L${43 + j * 50} ${Y + 34}`} />)}
        <T x={348} y={Y + 18}>{x}</T><T x={348} y={Y + 42}>{m === null ? '안 봄' : `${m}개`}</T></g>; })}</>}>
      {look && !over && <><Chips legend="볼 칸" all={LAYER} on={[LAYER[v.i]]} onPick={(x) => go({ i: LAYER.indexOf(x) }, false)} /><Reading name="무른 것" n={v.n[v.i]} base={0} min={0} max={5} step={1} unit="개" thumb={thumb} none="안 봄" onSet={(x) => { const n = v.n.map((o, k) => (k === v.i ? x : o)); go({ n }, n.reduce<number>((a, o) => a + (o ?? 0), 0) > most); }} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>{sum ? '골라내고 진열했어요' : '진열했어요'}</Btn></>}
      {over && <><Btn main onClick={() => go({ step: 'back' })}>사진을 찍어 알렸어요</Btn><Btn onClick={() => go(start)}>처음부터 세기</Btn></>}
      {!look && <Btn onClick={() => go(start)}>다른 상자 보기</Btn>}
    </Page>
  );
}

/* ── 따로 둘 과일 ── */

type Goods = { name: string; /** 익으면서 가스를 내는지 */ gas: boolean };
const GOODS: Goods[] = [{ name: '사과', gas: true }, { name: '상추', gas: false }, { name: '바나나', gas: true }, { name: '오이', gas: false }];

/** 가스를 내는 과일은 왼쪽, 가스에 상하는 채소는 오른쪽에 둔다. 자리가 없어도 섞지 않는다. */
export function GasApart({ thumb = false, goods = GOODS }: P & { /** 한 칸에 셋까지 */ goods?: Goods[] } = {}) {
  type V = { step: 'put' | 'full' | 'done' | 'yellow'; i: number; /** 봉지에 담은 것 */ bag: number[] };
  const start: V = { step: 'put', i: 0, bag: [] }, n = goods.length;
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 1 }, full: { step: 'full', i: 2 }, done: { step: 'done', i: n, bag: [2] }, yellow: { step: 'yellow', i: n } })), { v, go } = desk, s = v.step;
  const now = goods[v.i], bad = s === 'yellow', next = (bag: number[]) => go({ step: v.i + 1 < n ? 'put' : 'done', i: v.i + 1, bag });
  const say = { put: `${now?.name}, ${now?.gas ? '왼쪽' : '오른쪽'} 칸에 둬요`, full: '봉지에 담아 떨어뜨려요', done: '두 칸을 떨어뜨려 둬요', yellow: '누레진 것을 빼요' }[s];
  const sub = { put: now?.gas ? '익으면서 채소를 상하게 하는 가스를 내요' : '과일이 내는 가스에 쉽게 상해요', full: '섞어 두지 않고 다른 자리를 찾아요', done: '저녁에 누레진 것이 있는지 다시 봐요', yellow: '남은 것은 과일에서 더 멀리 옮겨요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '놓는 중', full: '자리 없음', done: '다 놓음', yellow: '누레짐' }} off="놓은 자리는 이 기기에 남아 있어요." over="진열대" say={say} sub={sub} big={bad} h={196}
      label={`왼쪽 칸은 가스를 내는 과일, 오른쪽 칸은 쉽게 상하는 채소. 놓은 것 ${Math.min(v.i, n)}가지, 남은 것 ${n - Math.min(v.i, n)}가지${bad ? '. 오른쪽 칸에 누레진 것이 있음' : ''}`}
      pic={<>{[true, false].map((gas) => { const X = gas ? 10 : 226, hurt = bad && !gas, mine = goods.map((g, k) => ({ ...g, k })).filter((g) => g.gas === gas); return <g key={String(gas)}>
        <T x={X + 92} y={16}>{gas ? '가스를 냄' : '쉽게 상함'}</T><D k={hurt ? 'off' : 'body'} w={hurt ? 7 : 4} d={box(X, 34, 184, 152)} />
        {mine.map((g, r) => { const Y = 44 + r * 46, me = g.k === v.i, set = g.k < v.i; return (me || set) && <g key={g.k}><D k={me ? 'soft' : hurt ? 'off' : v.bag.includes(g.k) ? 'sel' : 'sheet'} dash={me} w={me ? 6 : 4} d={phone(X + 14, Y, 156, 38, 8)} /><T x={X + 92} y={Y + 19}>{v.bag.includes(g.k) ? `${g.name} (봉지)` : g.name}</T></g>; })}</g>; })}
        <D k={bad ? 'bad' : 'soft'} w={5} dash={!bad} d="M210 40V180" /></>}>
      {s === 'put' && <><Btn main onClick={() => next(v.bag)}>{`${now.gas ? '왼쪽' : '오른쪽'} 칸에 뒀어요`}</Btn><Btn onClick={() => go({ step: 'full' })}>자리가 없어요</Btn></>}
      {s === 'full' && <Btn main onClick={() => next([...v.bag, v.i])}>봉지에 담아 뒀어요</Btn>}
      {s === 'done' && <Btn onClick={() => go({ step: 'yellow' })}>누레진 것이 있어요</Btn>}
      {bad && <Btn main onClick={() => go({ step: 'done' })}>빼고 옮겼어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>처음부터 놓기</Btn>}
    </Page>
  );
}

/* ── 냉장고에 넣을지 보기 ── */

type Fit = { name: string; low: number; high: number };
const FITS: Fit[] = [{ name: '바나나', low: 13, high: 20 }, { name: '고구마', low: 13, high: 15 }, { name: '감자', low: 4, high: 8 }, { name: '상추', low: 0, high: 5 }];

/** 둘 자리의 온도를 재기 전에는 두었다는 단추를 잠근다. 다른 것을 고르면 잰 온도를 비운다. */
export function ColdOrNot({ thumb = false, fits = FITS }: P & { fits?: Fit[] } = {}) {
  type V = { step: 'look' | 'kept' | 'black'; i: number; t: number | null };
  const start: V = { step: 'look', i: 0, t: null }, top = 30, px = (t: number) => Math.round(40 + (340 * t) / top);
  const desk = useDesk<V>(() => start, at<V>({ cold: { t: 5 }, warm: { i: 3, t: 20 }, fits: { i: 1, t: 14 }, kept: { step: 'kept', i: 1, t: 14 }, black: { step: 'black', t: 5 } })), { v, go } = desk, s = v.step;
  const f = fits[v.i], t = v.t, cold = t !== null && t < f.low, warm = t !== null && t > f.high, ok = t !== null && !cold && !warm, bad = s === 'black' || (s === 'look' && (cold || warm));
  const say = { look: t === null ? '둘 자리의 온도를 재요' : cold ? '여기는 너무 차요' : warm ? '여기는 너무 따뜻해요' : '여기에 둬요', kept: '내일 온도를 다시 재요', black: '변한 것을 빼고 팔지 않아요' }[s];
  const sub = { look: cold ? '냉장고 밖이나 더 따뜻한 자리를 찾아요' : warm ? '더 찬 자리를 찾아요' : `${f.name}에 맞는 온도는 ${f.low}도부터 ${f.high}도까지예요`, kept: '까맣게 변한 것이 있는지 같이 봐요', black: '남은 것을 둘 자리를 다시 재요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ cold: '너무 참', warm: '너무 따뜻함', fits: '맞음', kept: '둠', black: '까맣게 변함' }} off="잰 온도는 이 기기에 남아 있어요." over="둘 자리" say={say} sub={sub} big={bad} h={196}
      label={`${f.name}. 맞는 온도 ${f.low}도부터 ${f.high}도까지. 둘 자리 ${t === null ? '안 잼' : `${t}도`}`}
      pic={<>
        <D k={s === 'black' ? 'off' : 'body'} w={s === 'black' ? 7 : 4} d={phone(20, 8, 150, 70, 10)} /><T x={95} y={43}>{f.name}</T>
        {s === 'black' ? <D k="bad" w={9} d="M230 24L274 68M274 24L230 68" /> : s === 'kept' || ok ? <Done x={220} y={46} /> : t !== null && <D k="bad" w={8} d="M186 43H262M210 20L186 43L210 66" />}
        <D k="soft" w={10} d={`M${px(0)} 138H${px(top)}`} /><D k="go" w={14} d={`M${px(f.low)} 138H${px(f.high)}`} />
        <T x={px(f.low) - 8} y={170}>{f.low}</T><T x={px(f.high) + 10} y={170}>{f.high}</T>
        {t === null ? <T x={340} y={104}>안 잼</T> : <><D k={bad ? 'off' : 'full'} w={4} d={`M${px(t) - 12} 110H${px(t) + 12}L${px(t)} 128Z`} /><T x={px(t)} y={96}>{`${t}도`}</T></>}
      </>}>
      {s === 'look' && <><Chips legend="둘 것" all={fits.map((x) => x.name)} on={[f.name]} onPick={(x) => go({ i: fits.findIndex((o) => o.name === x), t: null }, false)} /><Reading name="둘 자리의 온도" n={t} base={10} min={0} max={top} step={1} unit="도" thumb={thumb} onSet={(n) => go({ t: n }, false)} /><Btn main off={!ok} onClick={() => go({ step: 'kept' })}>여기에 뒀어요</Btn></>}
      {s === 'look' && t !== null && !ok && <Btn onClick={() => go({ t: null })}>다른 자리 재기</Btn>}
      {s === 'kept' && <><Btn onClick={() => go({ step: 'black' })}>까맣게 변했어요</Btn><Btn onClick={() => go(start)}>다른 것 보기</Btn></>}
      {s === 'black' && <Btn main onClick={() => go({ step: 'look', t: null })}>빼고 다시 재기</Btn>}
    </Page>
  );
}

/* ── 싹 난 감자 골라내기 ── */

/** 하나씩 본다. 싹이 났거나 초록색이면 팔지도 주지도 않는다. 아픈 손님 단추는 늘 둔다. */
export function PotatoGreen({ thumb = false, count = 5, number = '119' }: P & { /** 다섯까지 */ count?: number; number?: string } = {}) {
  type S = 'ok' | 'sprout' | 'green' | null; type V = { step: 'look' | 'drop' | 'cover' | 'done' | 'ill' | 'hold'; who: S[] };
  const all = (...x: S[]) => Array.from({ length: count }, (_, i) => x[i] ?? null), mix = all('ok', 'sprout', 'ok', 'green', 'ok');
  const start: V = { step: 'look', who: all() };
  const desk = useDesk<V>(() => start, at<V>({ some: { who: all('ok', 'sprout') }, drop: { step: 'drop', who: mix }, cover: { step: 'cover', who: mix }, done: { step: 'done', who: mix }, ill: { step: 'ill' }, hold: { step: 'hold' } })), { v, go } = desk, s = v.step;
  const i = v.who.indexOf(null), out = v.who.filter((x) => x === 'sprout' || x === 'green').length, seen = v.who.filter((x) => x !== null).length, ill = s === 'ill' || s === 'hold', gone = s === 'cover' || s === 'done';
  const say = { look: `${i + 1}번 감자를 돌려 봐요`, drop: `빼 둔 ${out}개를 버려요`, cover: '빛을 가려 덮어요', done: '며칠 뒤에 다시 봐요', ill: '병원에 가시게 해요', hold: '같은 상자를 팔지 않아요' }[s];
  const sub = { look: '싹과 초록색 껍질이 있는지 봐요', drop: '싸게 팔거나 덤으로 드리지 않아요', cover: '햇볕을 받으면 초록색이 돼요', done: '덮어 두어도 싹이 날 수 있어요', ill: `남은 감자를 들고 가시라고 해요. 숨이 차면 ${number}`, hold: '언제 어디서 산 상자인지 적어 둬요' }[s];
  const mark = (x: S) => { const who = v.who.map((o, k) => (k === i ? x : o)); go({ who, step: who.includes(null) ? 'look' : who.some((o) => o !== 'ok') ? 'drop' : 'cover' }); };
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', drop: '버리기', cover: '덮기', done: '다 봄', ill: '손님이 아픔', hold: '팔지 않음' }} off="본 것은 이 기기에 남아 있어요." over="감자" say={say} sub={sub} big={ill} h={196}
      label={ill ? (s === 'ill' ? '감자를 먹은 손님이 아픔' : '감자 상자를 팔지 않게 따로 둠') : `감자 ${count}개 가운데 깨끗한 것 ${seen - out}개, 빼 둔 것 ${out}개, 안 본 것 ${count - seen}개`}
      pic={ill ? <>{s === 'ill' ? <><Clinic x={250} y={50} /><D k="go" w={7} d="M150 96H226M204 74L226 96L204 118" /><D k="off" w={6} d="M40 96Q40 62 84 64Q128 66 126 98Q122 130 82 128Q42 128 40 96Z" /></> : <><D k="off" w={7} d={box(110, 50, 200, 110)} /><D k="bad" w={10} d="M170 72L250 138M250 72L170 138" /></>}</> : <>
        {v.who.map((x, k) => { const X = 10 + k * 80, no = x === 'sprout' || x === 'green'; return (!gone || !no) && <g key={k}>
          <D k={x === null ? (s === 'look' && k === i ? 'sheet' : 'soft') : no ? 'off' : 'body'} dash={x === null} w={k === i ? 7 : no ? 6 : 4} d={`M${X + 4} 88Q${X + 4} 56 ${X + 38} 58Q${X + 72} 60 ${X + 70} 92Q${X + 66} 120 ${X + 36} 118Q${X + 4} 118 ${X + 4} 88Z`} />
          {x === 'sprout' && <D k="bad" w={6} d={`M${X + 24} 58Q${X + 16} 42 ${X + 24} 30M${X + 50} 60Q${X + 60} 44 ${X + 52} 30`} />}{x === 'green' && <D k="bad" w={5} d={`M${X + 18} 100L${X + 42} 74M${X + 32} 106L${X + 58} 80`} />}{x === 'ok' && <D k="go" w={7} d={`M${X + 22} 90L${X + 34} 102L${X + 54} 78`} />}
          <T x={X + 38} y={146}>{x ? { ok: '깨끗함', sprout: '싹', green: '초록' }[x] : `${k + 1}번`}</T></g>; })}
        {gone && <D k={s === 'done' ? 'sel' : 'soft'} dash={s === 'cover'} w={6} d="M6 50Q210 -10 406 50V70Q210 14 6 70Z" />}
      </>}>
      {s === 'look' && <><Btn onClick={() => mark('ok')}>깨끗해요</Btn><Btn onClick={() => mark('sprout')}>싹이 났어요</Btn><Btn onClick={() => mark('green')}>초록색이에요</Btn></>}
      {s === 'drop' && <Btn main onClick={() => go({ step: v.who.includes('ok') ? 'cover' : 'hold' })}>봉지에 담아 버렸어요</Btn>}
      {s === 'cover' && <Btn main onClick={() => go({ step: 'done' })}>덮었어요</Btn>}
      {s !== 'ill' && <Btn onClick={() => go({ step: 'ill' })}>손님이 먹고 아프대요</Btn>}
      {s === 'ill' && <Btn main onClick={() => go({ step: 'hold' })}>알려 드렸어요</Btn>}
      {(s === 'done' || s === 'hold') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 산에서 딴 것 받지 않기 ── */

const PAPER = ['기른 곳이 적혀 있어요', '딴 날이 적혀 있어요'];
/** 버섯. 아래 가운데가 (x, y)다. */
const Cap = ({ x, y, k }: { x: number; y: number; k: K }) => <><D k="sheet" w={4} d={`M${x - 9} ${y - 32}L${x - 12} ${y}H${x + 12}L${x + 9} ${y - 32}Z`} /><D k={k} w={5} d={`M${x - 32} ${y - 30}Q${x - 28} ${y - 64} ${x} ${y - 64}Q${x + 28} ${y - 64} ${x + 32} ${y - 30}Z`} /></>;

/** 산에서 딴 것은 생김새를 보지 않고 받지 않는다. 벌써 먹었으면 아프지 않아도 병원으로 간다. */
export function WildFind({ thumb = false, checks = PAPER, number = '119' }: P & { checks?: string[]; number?: string } = {}) {
  type V = { step: 'ask' | 'wild' | 'paper' | 'none' | 'take' | 'mixed' | 'tell' | 'ate'; on: string[] };
  const start: V = { step: 'ask', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ wild: { step: 'wild' }, paper: { step: 'paper', on: checks.slice(0, 1) }, none: { step: 'none' }, take: { step: 'take', on: checks }, mixed: { step: 'mixed' }, tell: { step: 'tell' }, ate: { step: 'ate' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'wild' || s === 'mixed' || s === 'ate', grown = s === 'paper' || s === 'take' || s === 'none';
  const say = { ask: '어디에서 온 것인가요?', wild: '받지 않아요', paper: left ? '같이 온 종이를 봐요' : '이제 받아요', none: '종이가 올 때까지 받지 않아요', take: '받은 날을 적어 둬요', mixed: '같은 칸을 모두 치워요', tell: '사 간 분께 알려요', ate: '아프지 않아도 병원에 가요' }[s];
  const sub = { ask: '가져온 분께 여쭤요', wild: '색이나 벌레 먹은 자국으로는 알 수 없어요', paper: left ? `볼 것이 ${left}가지 남았어요` : '종이는 다 팔 때까지 버리지 않아요', none: '기른 곳을 모르면 산에서 딴 것과 같이 봐요', take: '종이와 같은 칸에 둬요', mixed: '하나씩 골라내지 않아요', tell: '드시지 말고 가져오시라고 해요', ate: `남은 것을 들고 가요. 쓰러지면 ${number}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wild: '산에서 땀', paper: '종이 보는 중', none: '종이 없음', take: '받음', mixed: '벌써 섞음', tell: '알리기', ate: '먹음' }} off="할 차례는 이 기기에 남아 있어요." over="버섯과 나물" say={say} sub={sub} big={bad} h={196}
      label={{ ask: '온 곳을 모르는 버섯', wild: '산에서 딴 버섯. 받지 않음', paper: `기른 버섯. 본 것 ${checks.length - left}가지, 남은 것 ${left}가지`, none: '종이가 없는 버섯. 받지 않음', take: '기른 곳이 적힌 버섯. 받음', mixed: '산에서 딴 것이 진열대에 섞임', tell: '진열대를 비움. 사 간 분께 알리는 중', ate: '산에서 딴 것을 먹은 사람. 병원으로 감' }[s]}
      pic={s === 'ate' ? <><Cap x={90} y={140} k="off" /><D k="go" w={7} d="M150 96H226M204 74L226 96L204 118" /><Clinic x={250} y={50} /></> : s === 'mixed' || s === 'tell' ? <>
        <D k={bad ? 'off' : 'soft'} dash={!bad} w={bad ? 7 : 5} d={box(20, 126, 260, 48)} />{bad && [66, 150, 234].map((x) => <Cap key={x} x={x} y={124} k="off" />)}
        {bad ? <D k="bad" w={8} d="M300 100H384M360 76L384 100L360 124" /> : <><D k="sheet" d={phone(312, 30, 76, 136, 12)} /><D k="go" w={6} d="M330 70H370M330 92H370M330 114H356" /></>}
      </> : <>
        <Cap x={82} y={112} k={bad ? 'off' : grown ? 'sel' : 'sheet'} /><Cap x={164} y={112} k={bad ? 'off' : grown ? 'sel' : 'sheet'} /><D k={bad ? 'off' : 'body'} w={5} d="M26 110H220L200 178H46Z" />
        {bad && <D k="bad" w={10} d="M280 60L360 140M360 60L280 140" />}{s === 'ask' && <D k="soft" dash w={6} d="M262 160L320 50L352 110L372 76L404 160Z" />}
        {grown && <><D k={s === 'none' ? 'soft' : 'sheet'} dash={s === 'none'} d={box(276, 24, 110, 144)} />{s !== 'none' && checks.map((c, k) => <D key={c} k={v.on.includes(c) ? 'go' : 'soft'} w={7} d={v.on.includes(c) ? `M292 ${62 + k * 52}L304 ${74 + k * 52}L324 ${50 + k * 52}M338 ${62 + k * 52}H370` : `M292 ${62 + k * 52}H370`} />)}</>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'wild' })}>산이나 들에서 땄대요</Btn><Btn onClick={() => go({ step: 'paper', on: [] })}>농장에서 길렀대요</Btn></>}
      {s === 'paper' && <><Ticks legend="종이에서 볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'take' })}>받았어요</Btn><Btn onClick={() => go({ step: 'none' })}>종이가 없어요</Btn></>}
      {s === 'none' && <Btn onClick={() => go({ step: 'paper', on: [] })}>종이가 왔어요</Btn>}
      {s === 'mixed' && <Btn main onClick={() => go({ step: 'tell' })}>모두 치웠어요</Btn>}
      {s === 'tell' && <Btn main onClick={() => go(start)}>알렸어요</Btn>}
      {s === 'ate' && <Btn main onClick={() => go({ step: 'mixed' })}>병원에 가셨어요</Btn>}
      {(s === 'ask' || s === 'wild' || s === 'none') && <Btn onClick={() => go({ step: 'mixed' })}>벌써 진열대에 섞었어요</Btn>}
      {s !== 'ate' && <Btn onClick={() => go({ step: 'ate' })}>벌써 먹었대요</Btn>}
      {(s === 'wild' || s === 'none' || s === 'take') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 데쳐 먹는 나물 알려 드리기 ── */

type Green = { name: string; /** 데침, 어린 순만 데침, 생으로 됨 */ way: 'boil' | 'young' | 'raw'; /** 찬물에 담그는 시간 */ soak?: number };
const GREENS: Green[] = [{ name: '고사리', way: 'boil' }, { name: '원추리', way: 'young', soak: 2 }, { name: '두릅', way: 'boil' }, { name: '달래', way: 'raw' }];
const TOLD = ['쪽지를 붙였어요', '말로도 알려 드렸어요'];

/** 쪽지와 말로 모두 알린 다음에 건넨다. 너무 자란 순은 팔지 않는다. */
export function BoilNote({ thumb = false, greens = GREENS, checks = TOLD, number = '119' }: P & { greens?: Green[]; checks?: string[]; number?: string } = {}) {
  type V = { step: 'pick' | 'young' | 'old' | 'note' | 'raw' | 'gave' | 'ill' | 'hold'; i: number; on: string[] };
  const start: V = { step: 'pick', i: -1, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ young: { step: 'young', i: 1 }, old: { step: 'old', i: 1 }, note: { step: 'note', i: 1, on: checks.slice(0, 1) }, raw: { step: 'raw', i: 3 }, gave: { step: 'gave', i: 1 }, ill: { step: 'ill' }, hold: { step: 'hold' } })), { v, go } = desk, s = v.step;
  const g = greens[v.i], left = checks.filter((c) => !v.on.includes(c)).length, ill = s === 'ill' || s === 'hold', bad = ill || s === 'old', wet = s === 'raw' || (s === 'gave' && g?.way === 'raw');
  const say = { pick: '어떤 나물인가요?', young: '어린 순인가요?', old: '팔지 않아요', note: left ? '데치는 법을 알려 드려요' : '이제 건네요', raw: '씻어서 드시라고 해요', gave: '다음 손님께도 알려 드려요', ill: '병원에 가시게 해요', hold: '같은 나물을 팔지 않아요' }[s];
  const sub = { pick: '이름을 모르는 나물은 팔지 않아요', young: '자랄수록 독이 세져요', old: '데쳐도 드시지 않게 해요', note: g?.soak ? `끓는 물에 데치고 찬물에 ${g.soak}시간 넘게 담가요` : '끓는 물에 데쳐서 드시라고 해요', raw: '흐르는 물에 세 번 넘게 씻어요', gave: '먹는 법을 적은 쪽지를 나물 옆에 둬요', ill: `남은 나물을 들고 가시라고 해요. 숨이 차면 ${number}`, hold: '어디에서 온 것인지 적어 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ young: '순 보기', old: '너무 자람', note: '알리는 중', raw: '생으로 됨', gave: '건넴', ill: '손님이 아픔', hold: '팔지 않음' }} off="적은 것은 이 기기에 남아 있어요." over="봄나물" say={say} sub={sub} big={bad} h={196}
      label={ill ? (s === 'ill' ? '나물을 먹은 손님이 아픔' : '나물을 팔지 않게 따로 둠') : `나물: ${g ? `${g.name}. ${g.way === 'raw' ? '생으로 먹을 수 있음' : g.way === 'young' ? '어린 순만 데쳐 먹음' : '데쳐 먹음'}` : '고르기 전'}${s === 'note' ? `. 알린 것 ${checks.length - left}가지, 남은 것 ${left}가지` : s === 'old' ? '. 너무 자람' : ''}`}
      pic={<>
        <D k={bad ? 'bad' : g ? 'go' : 'soft'} w={7} d={s === 'old' ? 'M84 156V14M84 54Q50 44 40 18M84 74Q118 64 130 30' : 'M84 156V54M84 94Q50 84 40 54M84 108Q118 98 130 68'} /><D w={5} d="M30 158H140" />
        {g && !ill && <T x={84} y={180}>{g.name}</T>}
        {s === 'ill' ? <><D k="go" w={7} d="M160 96H226M204 74L226 96L204 118" /><Clinic x={250} y={50} /></> : bad ? <D k="bad" w={10} d="M240 60L320 140M320 60L240 140" /> : s === 'pick' || s === 'young' ? <D k="soft" dash w={5} d={box(220, 40, 170, 120)} /> : wet ? <><D k="sel" w={5} d="M200 90H390L370 160H220Z" /><D k="go" w={6} d="M240 24V70M295 24V70M350 24V70" /></> : <>
          <D k="body" w={5} d="M190 90H290V150Q290 164 276 164H204Q190 164 190 150Z" /><D w={6} d="M176 92H304" /><D k="bad" w={5} d="M216 76Q206 64 216 52Q226 40 216 28M262 76Q252 64 262 52Q272 40 262 28" />
          {g?.soak ? <><D k="sel" w={5} d="M330 100H410L400 164H340Z" /><T x={370} y={82}>{`${g.soak}시간`}</T></> : null}</>}
      </>}>
      {s === 'pick' && greens.map((x, k) => <Btn key={x.name} onClick={() => go({ i: k, on: [], step: x.way === 'raw' ? 'raw' : x.way === 'young' ? 'young' : 'note' })}>{x.name}</Btn>)}
      {s === 'young' && <><Btn onClick={() => go({ step: 'note', on: [] })}>어린 순이에요</Btn><Btn onClick={() => go({ step: 'old' })}>많이 자랐어요</Btn></>}
      {s === 'note' && <><Ticks legend="건네기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'gave' })}>건넸어요</Btn></>}
      {s === 'raw' && <Btn main onClick={() => go({ step: 'gave' })}>알려 드리고 건넸어요</Btn>}
      {!ill && <Btn onClick={() => go({ step: 'ill' })}>드시고 아프대요</Btn>}
      {s === 'ill' && <Btn main onClick={() => go({ step: 'hold' })}>알려 드렸어요</Btn>}
      {s !== 'pick' && s !== 'ill' && <Btn onClick={() => go(start)}>다른 나물 보기</Btn>}
    </Page>
  );
}

/* ── 수박 잘라 팔기 ── */

const RIND = ['껍질을 문질러 씻었어요', '칼과 도마를 씻었어요', '손을 씻었어요'];

/** 밖에 둔 시간은 냉장고에 넣어도 지우지 않고 이어 센다. */
export function MelonCut({ thumb = false, checks = RIND, most = 120, days = 4, cold = 5 }: P & { checks?: string[]; /** 밖에 둘 수 있는 시간을 모두 더한 값(분) */ most?: number; /** 냉장고에 둘 수 있는 날 */ days?: number; /** 냉장고 온도(도) */ cold?: number } = {}) {
  type V = { step: 'wash' | 'crack' | 'out' | 'cold' | 'toss'; on: string[]; m: number; d: number };
  const start: V = { step: 'wash', on: [], m: 0, d: 0 };
  const desk = useDesk<V>(() => start, at<V>({ some: { on: checks.slice(0, 1) }, ready: { on: checks }, crack: { step: 'crack' }, out: { step: 'out', m: 30 }, cold: { step: 'cold', m: 30, d: 1 }, again: { step: 'out', m: 90, d: 1 }, late: { step: 'toss', m: most, d: 1 }, old: { step: 'toss', m: 30, d: days + 1 } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'crack' || s === 'toss', whole = s === 'wash' || s === 'crack';
  const say = { wash: left ? '자르기 전에 씻어요' : '이제 잘라요', crack: '자르지 않고 버려요', out: `${most - v.m}분 안에 팔거나 넣어요`, cold: `${cold}도 아래에 둬요`, toss: '팔지 않고 버려요' }[s];
  const sub = { wash: left ? `볼 것이 ${left}가지 남았어요` : '자른 날과 때를 적어 붙여요', crack: '금이 간 데로 균이 들어가요', out: '꺼내 둔 시간을 모두 더해 세요', cold: `밖에 둔 ${v.m}분은 지우지 않아요`, toss: v.m >= most ? `밖에 둔 시간이 ${most}분이 됐어요` : `자른 지 ${days}일이 지났어요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '씻는 중', ready: '다 씻음', crack: '금이 감', out: '밖에 둠', cold: '냉장고', again: '다시 꺼냄', late: '시간이 지남', old: '날이 지남' }} off="센 시간은 이 기기에 남아 있어요." over="자른 수박" say={say} sub={sub} big={bad} h={196}
      label={whole ? `안 자른 수박. ${s === 'crack' ? '금이 감' : `씻은 것 ${checks.length - left}가지, 남은 것 ${left}가지`}` : `자른 수박. 밖에 둔 시간 ${v.m}분, 정한 시간 ${most}분. 자른 지 ${v.d}일. ${s === 'cold' ? '냉장고 안' : s === 'out' ? '냉장고 밖' : '버려야 함'}`}
      pic={whole ? <>
        <Dot x={110} y={98} r={80} k={bad ? 'off' : 'body'} w={6} /><D k={bad ? 'bad' : 'go'} w={6} d="M110 22Q86 60 110 98Q134 136 110 174M62 38Q34 98 62 158M158 38Q186 98 158 158" />{bad && <D k="bad" w={9} d="M84 40L120 76L96 104L132 146" />}
        {!bad && checks.map((c, k) => <D key={c} k={v.on.includes(c) ? 'go' : 'soft'} w={8} dash={!v.on.includes(c)} d={v.on.includes(c) ? `M260 ${46 + k * 54}L278 ${62 + k * 54}L310 ${26 + k * 54}` : box(262, 26 + k * 54, 40, 36)} />)}{bad && <D k="bad" w={10} d="M270 58L350 138M350 58L270 138" />}
      </> : <>
        {s === 'cold' && <D k="sheet" w={5} d={phone(10, 6, 190, 184, 12)} />}
        <D k={bad ? 'off' : 'sel'} w={6} d="M26 62H184Q178 150 105 152Q32 150 26 62Z" /><D k={bad ? 'bad' : 'line'} w={6} d="M70 84V92M105 84V92M140 84V92M88 112V120M122 112V120" />
        {bad && <D k="bad" w={9} d="M60 40L150 166M150 40L60 166" />}
        <T x={310} y={24}>밖에 둔 시간</T><T x={310} y={50}>{`${v.m} / ${most}분`}</T><Bar x={232} end={392} y={80} part={v.m / most} k={v.m >= most ? 'bad' : 'go'} />
        <T x={310} y={124}>자른 지</T><T x={310} y={150}>{`${v.d} / ${days}일`}</T><Bar x={232} end={392} y={180} part={v.d / days} k={v.d > days ? 'bad' : 'go'} />
      </>}>
      {s === 'wash' && <><Ticks legend="자르기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'out', m: 0, d: 0 })}>잘랐어요</Btn><Btn onClick={() => go({ step: 'crack' })}>금이 갔어요</Btn></>}
      {s === 'out' && <><Count name="밖에 둔 시간" n={v.m} max={most} step={10} unit="분" thumb={thumb} onSet={(m) => go(m >= most ? { m, step: 'toss' } : { m }, m >= most)} /><Btn main onClick={() => go({ step: 'cold' })}>냉장고에 넣었어요</Btn></>}
      {s === 'cold' && <><Count name="자른 지" n={v.d} max={days + 1} unit="일" thumb={thumb} onSet={(d) => go(d > days ? { d, step: 'toss' } : { d }, d > days)} /><Btn onClick={() => go({ step: 'out' })}>다시 꺼냈어요</Btn></>}
      {(s === 'out' || s === 'cold') && <Btn onClick={() => go(start)}>다 팔았어요</Btn>}
      {bad && <Btn main onClick={() => go(start)}>버렸어요</Btn>}
    </Page>
  );
}

/* ── 곰팡이 핀 과일 치우기 ── */

const SPOT = [0, 1, 2, 3, 4, 5].map((k) => `${k + 1}번`);
/** 세 칸씩 두 줄로 놓았을 때 옆과 위아래로 닿은 것 */
const touch = (a: number, b: number) => (Math.floor(a / 3) === Math.floor(b / 3) && Math.abs(a - b) === 1) || Math.abs(a - b) === 3;

/** 담은 것에 닿은 과일을 하나씩 본다. 거기에도 피었으면 그 옆까지 본다. */
export function MoldPull({ thumb = false }: P = {}) {
  type S = 'ok' | 'out' | null; type V = { step: 'pick' | 'bag' | 'near' | 'wipe' | 'done'; f: S[]; i: number };
  const none: S[] = SPOT.map(() => null), start: V = { step: 'pick', f: none, i: -1 }, set = (f: S[], k: number, x: S) => f.map((o, j) => (j === k ? x : o));
  const end: S[] = ['ok', 'out', 'ok', null, 'ok', null];
  const desk = useDesk<V>(() => start, at<V>({ bag: { step: 'bag', i: 1 }, near: { step: 'near', f: set(none, 1, 'out'), i: 0 }, more: { step: 'bag', f: ['ok', 'out', null, null, null, null], i: 2 }, wipe: { step: 'wipe', f: end }, done: { step: 'done', f: end } })), { v, go } = desk, s = v.step;
  const due = v.f.map((x, k) => x === null && v.f.some((o, j) => o === 'out' && touch(j, k))), rest = due.filter(Boolean).length, out = v.f.filter((x) => x === 'out').length, bad = s === 'bag';
  const on = (f: S[]) => { const k = f.findIndex((x, j) => x === null && f.some((o, q) => o === 'out' && touch(q, j))); go(k < 0 ? { f, step: 'wipe', i: -1 } : { f, step: 'near', i: k }); };
  const say = { pick: '어느 과일에 피었나요?', bag: '냄새 맡지 말고 담아요', near: `${v.i + 1}번 과일을 들어 봐요`, wipe: '둔 자리를 닦아요', done: '내일 아침에 다시 들어 봐요' }[s];
  const sub = { pick: '닦아 내거나 밑으로 돌려놓지 않아요', bag: '봉지를 묶어 뚜껑 있는 통에 버려요', near: `곰팡이 핀 것에 닿아 있었어요. ${rest}개 남았어요`, wipe: '닦고 말린 다음에 과일을 놓아요', done: '서로 눌리지 않게 놓아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ bag: '담기', near: '옆 보기', more: '옆에도 핌', wipe: '닦기', done: '다 치움' }} off="본 것은 이 기기에 남아 있어요." over="진열한 과일" say={say} sub={sub} big={bad} h={196}
      label={`과일 여섯 알. 담은 것 ${out}개, 더 볼 것 ${rest}개${v.i >= 0 ? `. 지금 ${v.i + 1}번` : ''}`}
      pic={<>
        <D k="body" w={4} d={box(10, 6, 280, 184)} />
        {v.f.map((x, k) => { const X = 58 + (k % 3) * 92, Y = k < 3 ? 52 : 144, me = k === v.i; return <g key={k}>
          <Dot x={X} y={Y} r={36} k={x === 'out' ? 'soft' : me && bad ? 'off' : x === 'ok' ? 'sel' : 'sheet'} w={me ? 7 : 4} />
          {x === 'out' ? null : me && bad ? <D k="bad" w={9} d={`M${X - 14} ${Y - 8}V${Y - 6}M${X + 2} ${Y - 16}V${Y - 14}M${X + 14} ${Y - 2}V${Y}M${X - 6} ${Y + 10}V${Y + 12}M${X + 10} ${Y + 16}V${Y + 18}`} /> : x === 'ok' ? <D k="go" w={7} d={`M${X - 14} ${Y}L${X - 2} ${Y + 12}L${X + 16} ${Y - 12}`} /> : <T x={X} y={Y}>{k + 1}</T>}</g>; })}
        {s === 'done' ? <Done x={312} y={100} /> : <><Bag x={312} y={44} k={bad ? 'off' : out ? 'sel' : 'sheet'} /><T x={354} y={170}>{`${out}개`}</T></>}
      </>}>
      {s === 'pick' && <Chips legend="곰팡이 핀 과일" all={SPOT} on={[]} onPick={(x) => go({ step: 'bag', i: SPOT.indexOf(x) })} />}
      {bad && <><Btn main onClick={() => on(set(v.f, v.i, 'out'))}>봉지에 담았어요</Btn><Btn onClick={() => go(out ? { step: 'near' } : start)}>잘못 골랐어요</Btn></>}
      {s === 'near' && <><Btn onClick={() => on(set(v.f, v.i, 'ok'))}>깨끗해요</Btn><Btn onClick={() => go({ step: 'bag' })}>곰팡이가 있거나 물렀어요</Btn></>}
      {s === 'wipe' && <Btn main onClick={() => go({ step: 'done' })}>닦고 말렸어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

import { Chips, comma } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, useDesk } from './PrintShop';
import { D, Dot, Page, T, Ticks, at, box, phone } from './PhoneFix';
import type { K } from './PhoneFix';

/*
 * WSDS 1.75.0 태권도장 8종.
 * 아이 이름과 몸의 수와 돈은 지어낸 예시다. 날, 차이, 두께, 시간, 전화번호는 앱이 넘긴다.
 * 화면은 괜찮다고 정하지 않고, 본 것과 할 일을 쓴다.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
/** 서 있는 아이. 발이 (x, y)에 닿고 키가 h다. */
const Kid = ({ x, y, h, k = 'ink' }: { x: number; y: number; h: number; k?: K }) => { const r = r1(h * 0.14), w = r1(h * 0.17), a = r1(y - h * 0.46), b = r1(y - h * 0.68); return <><Dot x={x} y={r1(y - h + r)} r={r} k={k} /><D k={k} d={`M${x - w} ${y}V${a}Q${x - w} ${b} ${x} ${b}Q${x + w} ${b} ${x + w} ${a}V${y}Z`} /></>; };

/* ── 머리 맞은 다음 다시 하기 ── */

const STAIR: [name: string, day: number][] = [['쉬기', 0], ['학교', 2], ['품새', 7], ['겨루기', 14], ['시합', 21]];

/** 증상 없이 지낸 날이 닿아야 다음 단이 열린다. 네 번째 단부터는 병원의 대답도 있어야 한다. */
export function SparReturn({ thumb = false, stairs = STAIR, fire = '119' }: P & { /** 단의 이름과 증상 없이 지내야 하는 날, 다섯 단 */ stairs?: typeof STAIR; fire?: string } = {}) {
  type V = { step: 'sit' | 'danger' | 'home' | 'climb' | 'sore'; n: number; doc: string[] };
  const start: V = { step: 'sit', n: 0, doc: [] }, ASK = ['병원에서 겨뤄도 된다고 했어요'];
  const desk = useDesk<V>(() => start, at<V>({ danger: { step: 'danger' }, home: { step: 'home' }, rest: { step: 'climb' }, form: { step: 'climb', n: stairs[2][1] }, wait: { step: 'climb', n: stairs[3][1] }, spar: { step: 'climb', n: stairs[3][1], doc: ASK }, match: { step: 'climb', n: stairs[4][1], doc: ASK }, sore: { step: 'sore', n: 0 } })), { v, go } = desk, s = v.step;
  const day = stairs.filter(([, d]) => v.n >= d).length - 1, held = day > 2 && !v.doc.length, i = held ? 2 : day, next = stairs[i + 1];
  const say = { sit: '바로 멈추고 앉혀요', danger: '움직이지 않게 하고 전화해요', home: '오늘은 더 하지 않아요', climb: held ? '병원의 대답을 기다려요' : ['집에서 쉬어요', '학교와 걷기부터 해요', '부딪히지 않는 것만 해요', '겨루기 연습을 다시 시작해요', '시합까지 돌아왔어요'][i], sore: '멈추고 처음 단으로 가요' }[s];
  const sub = { sit: '토하거나, 둘로 보이거나, 목이 아프거나, 말이 이상한지 봐요', danger: '머리 보호대도 벗기지 않아요. 혼자 두지 않아요', home: '괜찮다고 해도 쉬어요. 보호자에게 직접 말해요', climb: held ? '대답이 있어야 겨루기 단으로 올라가요' : next ? `증상 없이 ${next[1] - v.n}일 더 지나면 ${next[0]} 단이에요` : '다시 아프면 바로 멈춰요', sore: '보호자에게 오늘 말하고 날을 처음부터 세요' }[s];
  const up = s === 'climb' || s === 'sore', top = (n: number) => 168 - n * 28;
  return (
    <Page desk={desk} thumb={thumb} more={{ danger: '위험한 표시', home: '집에 알림', rest: '쉬는 중', form: '품새만', wait: '병원 기다림', spar: '겨루기 연습', match: '시합', sore: '다시 아픔' }} off="단과 날은 그대로 볼 수 있어요. 전화는 걸 수 있어요." over="머리를 맞은 아이" say={say} sub={sub} big={s === 'danger' || s === 'sore'} h={214}
      label={up ? `다섯 단 계단 가운데 ${i + 1}번째, ${stairs[i][0]}` : s === 'danger' ? '누워 있는 아이' : '머리를 맞고 앉은 아이'}
      pic={up ? <>{stairs.map(([x], n) => <g key={x}><D k={n === i ? (s === 'sore' ? 'off' : 'sel') : n < i ? 'body' : 'soft'} w={n === i ? 7 : 4} dash={n > i} d={box(10 + n * 80, top(n), 80, 22 + n * 28)} /><T x={50 + n * 80} y={204}>{x}</T></g>)}<Kid x={50 + i * 80} y={top(i) - 4} h={50} /></> : <>
        <D k="soft" d="M10 180H410" />
        {s === 'danger' ? <><Dot x={110} y={156} r={22} k="ink" /><D k="ink" d="M140 178V150Q140 134 160 134H300Q316 134 316 150V178Z" /><Dot x={110} y={156} r={34} k="bad" w={6} dash /></> : <><Dot x={190} y={62} r={24} k="ink" /><D k="ink" d="M158 178V122Q158 94 190 94Q222 94 222 122V146H286Q300 146 300 160V178Z" /><Dot x={190} y={62} r={38} k="bad" w={6} dash /></>}
      </>}>
      {s === 'sit' && <><Btn onClick={() => go({ step: 'danger' })}>하나라도 보여요</Btn><Btn onClick={() => go({ step: 'home' })}>지금은 안 보여요</Btn></>}
      {s === 'danger' && <Call no={fire} thumb={thumb} />}
      {s === 'home' && <><Btn main onClick={() => go({ step: 'climb', n: 0, doc: [] })}>보호자에게 말했어요</Btn><Btn onClick={() => go({ step: 'danger' })}>위험한 표시가 생겼어요</Btn></>}
      {s === 'climb' && <><Count name="증상 없이 지낸 날" n={v.n} min={0} max={stairs[4][1]} unit="일" thumb={thumb} onSet={(n) => go({ n }, false)} />{day > 2 && <Ticks legend="병원" all={ASK} on={v.doc} set={(doc) => go({ doc }, false)} />}<Btn onClick={() => go({ step: 'sore', n: 0, doc: [] })}>다시 아프대요</Btn></>}
      {s === 'sore' && <Btn main onClick={() => go({ step: 'climb' })}>날을 다시 세기</Btn>}
      {(s === 'danger' || (s === 'climb' && i === 4)) && <Btn onClick={() => go(start)}>{s === 'danger' ? '처음으로' : '다른 아이 보기'}</Btn>}
    </Page>
  );
}

/* ── 겨루기 짝 고르기 ── */

export type SparKid = [name: string, cm: number, kg: number];
const ME: SparKid = ['하준', 132, 30];
const MATES: SparKid[] = [['서윤', 128, 28], ['도윤', 149, 33], ['지호', 135, 41]];
const VOW = ['머리는 차지 않아요', '반만 힘을 줘요', '그만이라고 하면 바로 멈춰요'];

/** 키와 몸무게 가운데 하나라도 정한 차이를 넘으면 시작하지 않는다. */
export function SparPair({ thumb = false, kid = ME, mates = MATES, tall = 10, heavy = 5, vows = VOW }: P & { kid?: SparKid; mates?: SparKid[]; /** 키 차이(cm) */ tall?: number; /** 몸무게 차이(kg) */ heavy?: number; vows?: string[] } = {}) {
  type V = { step: 'pick' | 'vow' | 'go' | 'halt' | 'mitt'; at: number; on: string[] };
  const start: V = { step: 'pick', at: -1, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ tall: { at: 1 }, heavy: { at: 2 }, fit: { at: 0 }, vow: { step: 'vow', at: 0, on: vows.slice(0, 1) }, go: { step: 'go', at: 0 }, halt: { step: 'halt', at: 0 }, mitt: { step: 'mitt' } })), { v, go } = desk, s = v.step;
  const mate = mates[v.at], dh = mate ? Math.abs(mate[1] - kid[1]) : 0, dw = mate ? Math.abs(mate[2] - kid[2]) : 0, farH = dh > tall, farW = dw > heavy, far = farH || farW, left = vows.filter((c) => !v.on.includes(c)).length;
  const say = { pick: !mate ? '비슷한 아이를 찾아요' : farH ? '키가 많이 달라요' : farW ? '몸무게가 많이 달라요' : '둘이 해 봐요', vow: left ? '시작하기 전에 약속해요' : '이제 시작해요', go: '가까이에서 지켜봐요', halt: '바로 멈춰요', mitt: '겨루지 않고 미트로 해요' }[s];
  const sub = { pick: !mate ? '몸무게는 소리 내어 읽지 않아요' : farH ? `${dh}cm 차이예요. ${tall}cm까지만 해요` : farW ? `${dw}kg 차이예요. ${heavy}kg까지만 해요` : '둘 다 하고 싶은지 물어요', vow: left ? `말할 것이 ${left}가지 남았어요` : '둘이 서로 인사해요', go: '얼굴이 굳거나 뒤로만 가면 멈춰요', halt: '까닭은 멈춘 다음에 물어요', mitt: '남은 아이를 혼자 두지 않아요. 미트를 잡아 줘요' }[s];
  const bar = (y: number, name: string, d: number, lim: number, unit: string, bad: boolean) => <><T x={345} y={y - 26}>{name}</T><D k="soft" w={6} d={`M290 ${y}H400`} />{d > 0 && <D k={bad ? 'bad' : 'go'} w={12} d={`M290 ${y}H${290 + Math.min(110, r1((d / lim) * 60))}`} />}<D w={5} d={`M350 ${y - 12}V${y + 12}`} /><T x={345} y={y + 27}>{mate ? `${d} / ${lim}${unit}` : `${lim}${unit}까지`}</T></>;
  const a = kid[1], b = mate?.[1] ?? 0, two = mate && s !== 'mitt';
  return (
    <Page desk={desk} thumb={thumb} more={{ tall: '키가 다름', heavy: '몸무게가 다름', fit: '맞는 짝', vow: '약속하기', go: '겨루는 중', halt: '멈춤', mitt: '짝이 없음' }} off="고른 짝은 기기에 남아 있어요." over={two ? `${kid[0]} · ${mate[0]}` : kid[0]} say={say} sub={sub} big={s === 'halt'} h={200}
      label={two ? `${kid[0]}, ${mate[0]}. 키 차이 ${dh}cm, 정한 차이 ${tall}cm. 몸무게 차이 ${dw}kg, 정한 차이 ${heavy}kg` : s === 'mitt' ? `${kid[0]}, 미트` : `${kid[0]}, 아직 짝이 없음`}
      pic={<>
        <D k="soft" d="M10 172H260" /><Kid x={70} y={170} h={a} /><T x={70} y={188}>{kid[0]}</T>
        {two ? <><Kid x={196} y={170} h={b} k={far ? 'off' : 'sel'} /><T x={196} y={188}>{mate[0]}</T><D k="soft" dash w={3} d={`M70 ${168 - a}H250M196 ${168 - b}H112`} /><D k={farH ? 'bad' : 'go'} w={7} d={`M132 ${168 - a}V${168 - b}`} /></> : s === 'mitt' ? <><D k="body" d={phone(160, 60, 56, 72, 20)} /><Dot x={188} y={96} r={12} k="sel" /><D w={10} d="M216 96H256" /></> : <D k="soft" dash d={`M168 170V108Q168 78 196 78Q224 78 224 108V170`} />}
        {s !== 'mitt' && <>{bar(50, '키 차이', dh, tall, 'cm', farH)}{bar(140, '몸무게 차이', dw, heavy, 'kg', farW)}</>}
      </>}>
      {s === 'pick' && <><Chips legend="짝이 될 아이" all={mates.map((m) => m[0])} on={mate ? [mate[0]] : []} onPick={(x) => go({ at: mates.findIndex((m) => m[0] === x) }, false)} /><Btn main off={!mate || far} onClick={() => go({ step: 'vow', on: [] })}>약속 말하기</Btn><Btn onClick={() => go({ step: 'mitt', at: -1 })}>맞는 아이가 없어요</Btn></>}
      {s === 'vow' && <><Ticks legend="약속" all={vows} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'go' })}>겨루기 시작</Btn></>}
      {s === 'go' && <><Btn onClick={() => go({ step: 'halt' })}>너무 세게 차요</Btn><Btn onClick={() => go({ step: 'halt' })}>한 아이가 그만하재요</Btn></>}
      {(s === 'vow' || s === 'halt') && <Btn onClick={() => go({ step: 'pick', at: -1, on: [] })}>짝 다시 고르기</Btn>}
      {s === 'halt' && <Btn onClick={() => go({ step: 'mitt', at: -1 })}>오늘은 미트로 하기</Btn>}
      {(s === 'go' || s === 'mitt') && <Btn onClick={() => go(start)}>다음 아이 보기</Btn>}
    </Page>
  );
}

/* ── 보호구 차림 보기 ── */

const GEAR: [name: string, tip: string][] = [['샅보대', '옷 안에 차는 것은 만지지 않고 물어요'], ['정강이 보호대', '두 쪽을 같은 높이로 차요'], ['팔 보호대', '팔꿈치를 굽혔다 펴 봐요'], ['몸통 보호대', '뒤 끈은 다른 사람이 묶어 줘요'], ['장갑', '손가락이 다 들어갔는지 봐요'], ['입안 보호대', '자기 것만 써요. 빌려 쓰지 않아요'], ['머리 보호대', '턱 끈까지 채우고 고개를 흔들어 봐요']];
const WEAR = ['M90 136H130L120 156H100Z', `${box(82, 164, 26, 34)}${box(112, 164, 26, 34)}`, `${box(52, 94, 24, 28)}${box(144, 94, 24, 28)}`, box(76, 68, 68, 62), `${box(53, 128, 22, 20)}${box(145, 128, 22, 20)}`, box(98, 44, 24, 9), 'M82 38V30Q82 8 110 8Q138 8 138 30V38H126V28H94V38Z'];

/** 하나라도 없으면 겨루지 않는다. 헐렁한 것은 다시 매고, 금 간 것은 쓰지 않는다. */
export function GearOn({ thumb = false, gear = GEAR }: P & { /** 차는 차례대로 일곱 */ gear?: typeof GEAR } = {}) {
  type V = { step: 'ask' | 'loose' | 'crack' | 'none' | 'done'; at: number };
  const start: V = { step: 'ask', at: 0 };
  const desk = useDesk<V>(() => start, at<V>({ half: { at: 3 }, loose: { step: 'loose', at: 3 }, crack: { step: 'crack', at: 6 }, mouth: { at: 5 }, none: { step: 'none', at: 5 }, done: { step: 'done', at: 7 } })), { v, go } = desk, s = v.step;
  const [name, tip] = gear[v.at] ?? ['', ''], bad = s === 'loose' || s === 'crack' || s === 'none', next = () => go(v.at + 1 < gear.length ? { step: 'ask', at: v.at + 1 } : { step: 'done', at: v.at + 1 });
  const say = { ask: `${name}, 찼나요?`, loose: '풀었다가 다시 매요', crack: '이것은 쓰지 않아요', none: '오늘은 미트만 해요', done: '다 찼으면 서로 인사해요' }[s];
  const sub = { ask: tip, loose: '뛰어 보고 돌아가지 않는지 봐요', crack: '다른 것이 있으면 바꿔 차요', none: `없는 것: ${name}. 하나라도 없으면 겨루지 않아요`, done: '보호구를 차도 다칠 수 있어요. 약속대로 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ half: '차는 중', loose: '헐렁함', crack: '금이 감', mouth: '입안 보호대', none: '없음', done: '다 참' }} off="차는 차례는 그대로 볼 수 있어요." over={s === 'done' ? '겨루기 전' : `보호구 ${gear.length}가지 가운데 ${v.at + 1}번째`} say={say} sub={sub} big={s === 'none'} h={212}
      label={`찬 것 ${v.at}가지, 남은 것 ${gear.length - v.at}가지${bad ? `. ${name} ${s === 'loose' ? '헐렁함' : s === 'crack' ? '금이 감' : '없음'}` : ''}`}
      pic={<>
        <D k="body" w={3} d={`${box(56, 70, 16, 76)}${box(148, 70, 16, 76)}${box(86, 132, 20, 72)}${box(114, 132, 20, 72)}`} /><D k="body" w={3} d={box(78, 66, 64, 70)} /><Dot x={110} y={36} r={25} k="body" w={3} />
        {gear.map(([x], i) => { const me = i === v.at; return <D key={x} d={WEAR[i]} k={i < v.at ? 'full' : me ? (bad ? 'off' : 'sel') : 'soft'} w={me ? 6 : 3} dash={i > v.at || (me && s === 'none')} />; })}
        {s === 'crack' && <D k="bad" w={5} d="M110 8L104 18L114 24" />}
        {gear.map(([x], i) => { const me = i === v.at; return <g key={x}><Dot x={226} y={18 + i * 29} r={me ? 11 : 8} k={i < v.at ? 'full' : me ? (bad ? 'off' : 'sel') : 'sheet'} w={me ? 6 : 3} /><T x={250} y={18 + i * 29} left>{x}</T></g>; })}
      </>}>
      {s === 'ask' && <><Btn main onClick={next}>찼어요</Btn><Btn onClick={() => go({ step: 'loose' })}>헐렁해요</Btn><Btn onClick={() => go({ step: 'crack' })}>금이 갔거나 찢어졌어요</Btn><Btn onClick={() => go({ step: 'none' })}>없어요</Btn></>}
      {s === 'loose' && <Btn main onClick={next}>이제 안 돌아가요</Btn>}
      {s === 'crack' && <><Btn main onClick={next}>다른 것으로 바꿨어요</Btn><Btn onClick={() => go({ step: 'none' })}>다른 것이 없어요</Btn></>}
      {(s === 'none' || s === 'done') && <Btn onClick={() => go(start)}>다음 아이 보기</Btn>}
    </Page>
  );
}

/* ── 품새 길 보기 ── */

type Side = 'N' | 'E' | 'S' | 'W';
/** 걸음으로 센 자리(왼쪽이 −, 앞이 +), 보는 쪽, 동작 */
export type FormMove = [x: number, y: number, side: Side, name: string];
const FORM: FormMove[] = [
  [-1, 0, 'W', '왼쪽으로 돌아 아래막기'], [-2, 0, 'W', '나아가 몸통지르기'], [0, 0, 'E', '뒤로 돌아 아래막기'], [1, 0, 'E', '나아가 몸통지르기'],
  [0, 1.5, 'N', '왼쪽으로 돌아 아래막기'], [0, 1.5, 'N', '그 자리에서 몸통지르기'],
  [1, 1.5, 'E', '오른쪽으로 돌아 몸통안막기'], [2, 1.5, 'E', '나아가 몸통지르기'], [0, 1.5, 'W', '뒤로 돌아 몸통안막기'], [-1, 1.5, 'W', '나아가 몸통지르기'],
  [0, 3, 'N', '오른쪽으로 돌아 아래막기'], [0, 3, 'N', '그 자리에서 몸통지르기'],
  [-1, 3, 'W', '왼쪽으로 돌아 얼굴막기'], [-2, 3, 'W', '앞차기하고 몸통지르기'], [0, 3, 'E', '뒤로 돌아 얼굴막기'], [1, 3, 'E', '앞차기하고 몸통지르기'],
  [0, 1.5, 'S', '오른쪽으로 돌아 아래막기'], [0, 0, 'S', '나아가 몸통지르기, 기합'],
];
const LINES = [1, 5, 7, 11, 13, 17];
const FACE: Record<Side, string> = { N: '앞', E: '오른쪽', S: '뒤', W: '왼쪽' };
const DEG: Record<Side, number> = { N: 0, E: 1, S: 2, W: 3 };
const ARROW = ['M0 30V-30M-18 -12L0 -30L18 -12', 'M-30 0H30M12 -18L30 0L12 18', 'M0 -30V30M-18 12L0 30L18 12', 'M30 0H-30M-12 -18L-30 0L-12 18'];

/** 막히면 품새의 처음이 아니라 그 줄의 처음으로 간다. 마주 서면 그림을 돌려 보인다. */
export function FormLine({ thumb = false, name = '태극 1장', moves = FORM, lines = LINES }: P & { name?: string; moves?: FormMove[]; /** 줄이 시작하는 동작의 번호 */ lines?: number[] } = {}) {
  type V = { n: number; turn: boolean; end: '' | 'stuck' | 'ask' | 'off' | 'done' };
  const start: V = { n: 0, turn: false, end: '' }, all = moves.length;
  const desk = useDesk<V>(() => start, at<V>({ mid: { n: 8 }, turn: { n: 9 }, face: { n: 9, turn: true }, stuck: { n: 13, end: 'stuck' }, ask: { n: all, end: 'ask' }, off: { n: all, end: 'off' }, done: { n: all, end: 'done' } })), { v, go } = desk, e = v.end;
  const over = e === 'ask' || e === 'off' || e === 'done', [x, y, side, move] = moves[v.n - 1] ?? [0, 0, 'N' as Side, ''], look: Side = over ? 'N' : side;
  const say = e === 'ask' ? '시작한 자리로 왔나요?' : e === 'off' ? '걸음의 길이를 맞춰요' : e === 'done' ? '제자리로 돌아왔어요' : v.n ? move : '시작하는 자리에 서요';
  const sub = e === 'ask' ? '앞으로 돌아서 바닥의 표시를 봐요' : e === 'off' ? '나아갈 때와 돌아올 때 걸음이 같아야 제자리로 와요' : e === 'done' ? '어려웠던 줄이 있으면 그 줄만 다시 해요' : e === 'stuck' ? '처음부터 하지 않고 이 줄부터 다시 해요' : v.turn ? `${FACE[look]}을 봐요. 왼쪽과 오른쪽은 아이 쪽으로 말해요` : `시작할 때 보던 쪽에서 ${FACE[look]}을 봐요`;
  const f = v.turn ? -1 : 1, px = (a: number) => 150 + a * 46 * f, py = (b: number) => 106 - (b - 1.5) * 50 * f;
  /** 줄을 옮길 때도 바닥의 선을 따라간다. */
  const path = moves.slice(0, v.n).map(([a, b]) => `H${px(a)}V${py(b)}`).join('');
  const cx = px(over ? (e === 'off' ? 0.7 : 0) : x), cy = py(over ? (e === 'off' ? 0.5 : 0) : y), dir = (DEG[look] + (v.turn ? 2 : 0)) % 4;
  return (
    <Page desk={desk} thumb={thumb} more={{ mid: '줄의 가운데', turn: '도는 동작', face: '마주 서기', stuck: '막힘', ask: '끝남', off: '다른 자리', done: '제자리' }} off="품새의 길은 그대로 볼 수 있어요." over={v.n && !over ? `${name}, ${all}동작 가운데 ${v.n}번째` : name} say={say} sub={sub} h={212}
      label={`${v.turn ? '마주 서서 본 바닥. ' : ''}${over ? '끝난 자리' : v.n ? `${v.n}번째 자리. 보는 쪽은 아이의 ${FACE[look]}` : '시작하는 자리. 앞을 봄'}`}
      pic={<>
        <D k="soft" dash d={`M${px(-2)} ${py(0)}H${px(2)}M${px(-2)} ${py(1.5)}H${px(2)}M${px(-2)} ${py(3)}H${px(2)}M${px(0)} ${py(0)}V${py(3)}`} />
        {v.n > 0 && <D k="go" w={9} d={`M${px(0)} ${py(0)}${path}`} />}
        <D k="sheet" d={box(px(0) - 12, py(0) - 12, 24, 24)} />
        <Dot x={cx} y={cy} r={15} k={e === 'off' ? 'off' : 'ink'} w={6} />
        <Dot x={338} y={96} r={54} k="sheet" /><g transform="translate(338 96)"><D k="go" w={11} d={ARROW[dir]} /></g><T x={338} y={176}>{v.turn ? '마주 서서 본 쪽' : '보는 쪽'}</T>
      </>}>
      {!over && v.n < all && <Btn main onClick={() => go({ n: v.n + 1, end: '' })}>{v.n ? '다음 동작' : '첫 동작 보기'}</Btn>}
      {!over && v.n === all && <Btn main onClick={() => go({ end: 'ask' })}>바로 서기</Btn>}
      {!over && v.n > 0 && <Btn onClick={() => go({ n: lines.filter((l) => l <= v.n).pop() ?? 1, end: 'stuck' })}>여기서 막혔어요</Btn>}
      {!over && <Btn onClick={() => go({ turn: !v.turn }, false)}>{v.turn ? '같은 쪽에서 보기' : '마주 서서 보기'}</Btn>}
      {e === 'ask' && <><Btn onClick={() => go({ end: 'done' })}>그 자리예요</Btn><Btn onClick={() => go({ end: 'off' })}>다른 데에 섰어요</Btn></>}
      {(e === 'off' || e === 'done') && <Btn onClick={() => go({ ...start, turn: v.turn })}>처음 자리로</Btn>}
    </Page>
  );
}

/* ── 송판 잡아 주기 ── */

const GRIP = ['손가락을 말고 손바닥으로 받쳤어요', '팔꿈치를 펴고 버텼어요', '얼굴을 옆으로 돌렸어요'];

/** 두께와 결이 맞고 잡는 사람이 준비된 다음에만 친다. 안 깨지면 더 얇은 것으로 바꾼다. */
export function BoardHold({ thumb = false, sizes = [6, 12, 19], most = 12, tries = 2, checks = GRIP }: P & { /** 송판 두께(mm), 얇은 것부터 */ sizes?: number[]; /** 이 아이가 쓸 두께(mm) */ most?: number; /** 한 두께로 치는 번 */ tries?: number; checks?: string[] } = {}) {
  type V = { step: 'size' | 'grain' | 'hold' | 'hit' | 'thin' | 'sore' | 'done'; at: number; flat: boolean; on: string[]; n: number };
  const start: V = { step: 'size', at: -1, flat: false, on: [], n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ thick: { at: 2 }, cross: { step: 'grain', at: 1 }, along: { step: 'grain', at: 1, flat: true }, hold: { step: 'hold', at: 1, flat: true, on: checks.slice(0, 1) }, hit: { step: 'hit', at: 1, flat: true }, thin: { step: 'thin', at: 1, flat: true }, sore: { step: 'sore', at: 1, flat: true }, done: { step: 'done', at: 1, flat: true } })), { v, go } = desk, s = v.step;
  const mm = sizes[v.at] ?? 0, far = mm > most, left = checks.filter((c) => !v.on.includes(c)).length, last = v.at === 0;
  const say = { size: !mm ? '얇은 것부터 골라요' : far ? '이 아이에게는 두꺼워요' : `${mm}mm로 해요`, grain: v.flat ? '결이 손과 나란해요' : '송판을 돌려요', hold: left ? '잡는 사람부터 봐요' : '이제 쳐요', hit: v.n ? '한 번만 더 해 볼까요?' : '가운데를 쳐요', thin: last ? '오늘은 미트를 쳐요' : '더 얇은 것으로 바꿔요', sore: '멈추고 손을 봐요', done: '조각부터 치워요' }[s];
  const sub = { size: far ? `${most}mm까지만 써요` : '아이의 뼈는 아직 자라고 있어요', grain: v.flat ? '나란하면 결을 따라 갈라져요' : '결이 손과 엇갈리면 안 깨지고 손이 아파요', hold: left ? `볼 것이 ${left}가지 남았어요` : '주위에 다른 아이가 없는지 봐요', hit: v.n ? '하기 싫다고 하면 그만해요' : `${tries}번 안에 안 깨지면 바꿔요`, thin: last ? '가장 얇은 것도 안 깨졌어요. 다음에 다시 해요' : '더 세게 치라고 하지 않아요', sore: '차게 해 주고 집에 알려요. 붓거나 못 움직이면 병원에 가요', done: '맨발로 밟으면 찔려요' }[s];
  const t = Math.max(6, mm * 1.8), broke = s === 'done';
  return (
    <Page desk={desk} thumb={thumb} more={{ thick: '너무 두꺼움', cross: '결이 엇갈림', along: '결이 나란함', hold: '잡는 사람', hit: '치기', thin: '안 깨짐', sore: '아픔', done: '깨짐' }} off="볼 것과 두께는 그대로 볼 수 있어요." over="격파" say={say} sub={sub} big={s === 'sore'} h={200}
      label={`송판 ${mm ? `${mm}mm` : '고르기 전'}. 결이 손과 ${v.flat ? '나란함' : '엇갈림'}${broke ? '. 둘로 깨짐' : ''}`}
      pic={<>
        {broke ? <><D k="body" d="M24 20H164V84L24 76Z" /><D k="body" d="M24 112L164 120V172H24Z" /><D k="soft" w={3} d="M24 48H164M24 146H164" /></> : <><D k={far ? 'off' : 'body'} d={box(24, 30, 140, 140)} /><D k="soft" w={3} d={v.flat ? 'M24 58H164M24 86H164M24 114H164M24 142H164' : 'M52 30V170M80 30V170M108 30V170M136 30V170'} /><D k={s === 'grain' && !v.flat ? 'bad' : 'go'} w={12} d="M10 100H178" /></>}
        <T x={94} y={190}>{broke ? '앞에서 본 송판' : '굵은 선이 치는 손'}</T>
        <Kid x={376} y={176} h={150} /><D w={12} d={`M${272 + t} 100H362`} />
        {broke ? <><D k="body" d={`M${262} 52H${262 + t}V92L${262} 84Z`} /><D k="body" d={`M${262} 120L${262 + t} 112V152H${262}Z`} /></> : <D k={far ? 'off' : mm ? 'body' : 'soft'} dash={!mm} d={box(266, 54, t, 92)} />}
        {s === 'hit' && <D k="go" w={9} d="M200 100H250M236 86L250 100L236 114" />}
        <T x={284} y={190}>{mm ? `${mm}mm` : '옆에서 본 것'}</T>
      </>}>
      {s === 'size' && <><Chips legend="송판 두께" all={sizes.map((n) => `${n}mm`)} on={mm ? [`${mm}mm`] : []} onPick={(x) => go({ at: sizes.indexOf(parseFloat(x)) }, false)} /><Btn main off={!mm || far} onClick={() => go({ step: 'grain', flat: false, on: [], n: 0 })}>결 맞추기</Btn></>}
      {s === 'grain' && <><Btn main={!v.flat} onClick={() => go({ flat: !v.flat }, false)}>한 번 돌리기</Btn><Btn main={v.flat} off={!v.flat} onClick={() => go({ step: 'hold' })}>이대로 잡기</Btn></>}
      {s === 'hold' && <><Ticks legend="잡는 사람" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'hit', n: 0 })}>쳐도 된다고 말하기</Btn></>}
      {s === 'hit' && <><Btn onClick={() => go({ step: 'done' })}>깨졌어요</Btn><Btn onClick={() => go(v.n + 1 < tries ? { n: v.n + 1 } : { step: 'thin' })}>안 깨졌어요</Btn><Btn onClick={() => go({ step: 'sore' })}>손이 아프대요</Btn></>}
      {s === 'thin' && !last && <Btn main onClick={() => go({ step: 'size', at: v.at - 1, on: [], n: 0 })}>얇은 것 고르기</Btn>}
      {(s === 'done' || s === 'sore' || (s === 'thin' && last)) && <Btn onClick={() => go(start)}>{s === 'done' ? '다 치웠어요' : '다음 아이 보기'}</Btn>}
    </Page>
  );
}

/* ── 다리 벌리기 ── */

/** 누르는 단추가 없다. 아프면 줄이고, 그만하자고 하면 끝낸다. */
export function SplitSoft({ thumb = false, hold = 30, fire = '119' }: P & { /** 머무는 시간(초) */ hold?: number; fire?: string } = {}) {
  type V = { step: 'warm' | 'cold' | 'open' | 'hold' | 'hurt' | 'press' | 'stop' | 'down' | 'done'; a: number; pad: boolean };
  const start: V = { step: 'warm', a: 60, pad: false };
  const desk = useDesk<V>(() => start, at<V>({ cold: { step: 'cold' }, open: { step: 'open', a: 90 }, hold: { step: 'hold', a: 90 }, hurt: { step: 'hurt', a: 90 }, press: { step: 'press', a: 90 }, pad: { step: 'hold', a: 90, pad: true }, stop: { step: 'stop' }, down: { step: 'down', a: 110 }, done: { step: 'done' } })), { v, go } = desk, s = v.step;
  const say = { warm: '몸을 먼저 데웠나요?', cold: '가볍게 뛰고 나서 해요', open: '벌릴 수 있는 만큼만 벌려요', hold: `그대로 ${hold}초 있어요`, hurt: '조금 모아서 쉬어요', press: '눌러 주지 않아요', stop: '여기서 끝내요', down: '움직이지 않게 해요', done: '천천히 모아요' }[s];
  const sub = { warm: '식은 몸을 늘리면 다치기 쉬워요', cold: '땀이 조금 날 만큼이면 돼요', open: '다른 아이와 견주지 않아요', hold: '숨을 참지 않아요. 아프면 바로 말하게 해요', hurt: '아픈 데서 참게 하지 않아요', press: '눌러 달라고 해도 무릎 아래에 방석을 괴어 줘요', stop: '벌로 다시 시키지 않아요', down: '다리를 펴거나 주무르지 않아요. 보호자에게도 바로 전화해요', done: '어제보다 덜 벌어지는 날도 있어요' }[s];
  const a = s === 'warm' || s === 'cold' || s === 'stop' || s === 'done' ? 30 : v.a, rad = (a * Math.PI) / 360, sx = Math.sin(rad), cy = Math.cos(rad), X = (n: number) => r1(sx * n), Y = (n: number) => r1(60 + cy * n), bad = s === 'hurt' || s === 'down', on = s === 'open' || s === 'hold' || s === 'hurt' || s === 'press';
  return (
    <Page desk={desk} thumb={thumb} more={{ cold: '몸이 식음', open: '벌리는 중', hold: '머무는 중', hurt: '아픔', press: '눌러 달라고 함', pad: '방석을 굄', stop: '그만하기', down: '못 일어남', done: '끝남' }} off="하는 차례는 그대로 볼 수 있어요. 전화는 걸 수 있어요." over="몸 풀기" say={say} sub={sub} big={s === 'down' || s === 'press'} h={212}
      label={on || s === 'down' ? `다리를 ${a}도 벌리고 앉은 아이${v.pad ? '. 무릎 아래에 방석' : ''}` : '다리를 모으고 앉은 아이'}
      pic={<>
        {v.pad && [-1, 1].map((m) => <D key={m} k="sel" w={4} d={box(r1(210 + m * X(82) - 24), r1(Y(82) - 16), 48, 32)} />)}
        <D k={bad ? 'bad' : 'line'} w={20} d={`M${210 - X(12)} ${Y(12)}L${210 - X(140)} ${Y(140)}M${210 + X(12)} ${Y(12)}L${210 + X(140)} ${Y(140)}`} />
        <D k="ink" d={phone(180, 34, 60, 40, 18)} /><Dot x={210} y={26} r={20} k="ink" />
        {on && <><D k="go" w={6} dash={s === 'open'} d={`M${210 - X(64)} ${Y(64)}Q210 ${r1(60 + 64 * (2 - cy))} ${210 + X(64)} ${Y(64)}`} /><T x={210} y={152}>{`${a}도`}</T></>}
        {s === 'press' && <><D k="soft" w={12} d="M330 30L264 52" /><D k="bad" w={7} d="M276 22L322 62M322 22L276 62" /></>}
      </>}>
      {s === 'warm' && <><Btn onClick={() => go({ step: 'open' })}>데웠어요</Btn><Btn onClick={() => go({ step: 'cold' })}>아직이에요</Btn></>}
      {s === 'cold' && <Btn main onClick={() => go({ step: 'open' })}>뛰고 왔어요</Btn>}
      {s === 'open' && <><Count name="벌린 각도" n={v.a} min={30} max={170} step={10} unit="도" thumb={thumb} onSet={(n) => go({ a: n }, false)} /><Btn main onClick={() => go({ step: 'hold' })}>당기기만 한대요</Btn><Btn onClick={() => go({ step: 'press' })}>눌러 달래요</Btn></>}
      {s === 'hold' && <Btn main onClick={() => go({ step: 'done' })}>시간이 됐어요</Btn>}
      {(s === 'open' || s === 'hold') && <Btn onClick={() => go({ step: 'hurt', a: Math.max(30, v.a - 20) })}>아프대요</Btn>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: 'hold' })}>이제 안 아프대요</Btn><Btn onClick={() => go({ a: Math.max(30, v.a - 20) }, false)}>더 모으기</Btn></>}
      {s === 'press' && <Btn main onClick={() => go({ step: 'hold', pad: true })}>방석을 괴었어요</Btn>}
      {(on && s !== 'press') && <><Btn onClick={() => go({ step: 'stop' })}>그만하재요</Btn><Btn onClick={() => go({ step: 'down' })}>뚝 소리가 났거나 못 일어나요</Btn></>}
      {s === 'down' && <Call no={fire} thumb={thumb} />}
      {(s === 'stop' || s === 'done' || s === 'down') && <Btn onClick={() => go(start)}>{s === 'down' ? '처음으로' : '다음 아이 보기'}</Btn>}
    </Page>
  );
}

/* ── 차에 남은 아이 보기 ── */

export type VanKid = [name: string, row: number, side: 0 | 1];
const RIDE: VanKid[] = [['하준', 0, 0], ['서윤', 1, 1], ['도윤', 2, 0], ['지호', 4, 1]];

/** 모두 내려도 끝이 아니다. 맨 뒤 줄까지 걸어가 본 다음에만 벨을 누른다. */
export function VanLast({ thumb = false, kids = RIDE, rows = 5 }: P & { kids?: VanKid[]; /** 좌석 줄, 다섯까지 */ rows?: number } = {}) {
  type V = { step: 'ride' | 'alone' | 'walk' | 'found' | 'done'; at: number; kept: string[]; row: number };
  const start: V = { step: 'ride', at: 0, kept: [], row: 0 }, all = kids.length;
  const desk = useDesk<V>(() => start, at<V>({ half: { at: 2 }, alone: { step: 'alone', at: 1 }, walk: { step: 'walk', at: all, row: 2 }, found: { step: 'found', at: all, row: 3 }, back: { step: 'walk', at: all, row: rows }, kept: { step: 'walk', at: all, kept: [kids[1][0]] }, done: { step: 'done', at: all, row: rows } })), { v, go } = desk, s = v.step;
  const who = kids[v.at]?.[0] ?? '', kept = v.kept.join(', '), end = v.row >= rows, next = (add: string[] = []) => go({ step: v.at + 1 < all ? 'ride' : 'walk', at: v.at + 1, kept: [...v.kept, ...add], row: 0 });
  const say = { ride: `${who}, 보호자가 나왔나요?`, alone: '내려 주지 않고 전화해요', walk: end ? '맨 뒤까지 봤어요' : '걸어가며 자리를 봐요', found: '아이부터 데려다줘요', done: '이제 문을 잠가요' }[s];
  const sub = { ride: `내릴 아이가 ${all - v.at}명 남았어요`, alone: '차에 다시 태우고 혼자 기다리게 하지 않아요', walk: end ? '벨은 맨 뒤에 있어요' : `${rows}줄 가운데 ${v.row}줄을 봤어요. 의자 아래도 봐요`, found: '보호자를 만난 다음 첫 줄부터 다시 봐요', done: kept ? `도장에서 기다리는 아이: ${kept}` : '두고 내린 가방이 있으면 도장에 둬요' }[s];
  const sx = (r: number) => 104 + r * 56, sy = (d: number) => (d ? 116 : 38);
  return (
    <Page desk={desk} thumb={thumb} more={{ half: '가는 중', alone: '아무도 없음', walk: '걸어가며 보기', found: '아이가 있음', back: '맨 뒤', kept: '도장에 데려옴', done: '벨 누름' }} off="탄 아이와 본 줄은 기기에 남아 있어요." over={s === 'ride' || s === 'alone' ? '데려다주는 차' : '모두 내린 차'} say={say} sub={sub} big={s === 'alone' || s === 'found'} h={190}
      label={s === 'ride' || s === 'alone' ? `위에서 본 차. 탄 아이 ${all - v.at}명, 내릴 아이 ${who}` : `위에서 본 차. ${rows}줄 가운데 ${v.row}줄을 봄${s === 'found' ? '. 남은 아이가 있음' : ''}`}
      pic={<>
        <D k="body" d={phone(8, 16, 404, 158, 28)} /><D k="soft" d="M84 24V166" /><D k="ink" d={box(38, 38, 30, 36)} />
        {Array.from({ length: rows }, (_, r) => [0, 1].map((d) => { const i = kids.findIndex((k) => k[1] === r && k[2] === d), me = i === v.at && s !== 'walk', here = i >= v.at && i >= 0, lost = s === 'found' && r === v.row && d === 0, seen = s === 'done' || ((s === 'walk' || s === 'found') && r < v.row); return <g key={`${r}${d}`}><D k={lost || (me && s === 'alone') ? 'off' : me ? 'sel' : 'sheet'} w={me || lost ? 6 : 3} d={box(sx(r), sy(d), 38, 36)} />{(here || lost) && <Dot x={sx(r) + 19} y={sy(d) + 18} r={10} k="ink" />}{seen && <D k="go" w={5} d={`M${sx(r) + 10} ${sy(d) + 18}L${sx(r) + 17} ${sy(d) + 25}L${sx(r) + 29} ${sy(d) + 11}`} />}</g>; }))}
        {(s === 'walk' || s === 'found' || s === 'done') && <><D k="go" w={9} d={`M60 95H${sx(Math.min(v.row, rows - 1)) + 19 + (end ? 10 : 0)}`} /><Dot x={sx(Math.min(v.row, rows - 1)) + 19 + (end ? 10 : 0)} y={95} r={12} k="ink" /></>}
        <Dot x={393} y={95} r={12} k={s === 'done' ? 'full' : end ? 'sel' : 'sheet'} w={end ? 6 : 3} />
      </>}>
      {s === 'ride' && <><Btn onClick={() => next()}>보호자를 만났어요</Btn><Btn onClick={() => go({ step: 'alone' })}>아무도 없어요</Btn></>}
      {s === 'alone' && <><Btn onClick={() => next()}>보호자가 왔어요</Btn><Btn onClick={() => next([who])}>도장으로 데려가기</Btn></>}
      {s === 'walk' && <>{!end && <Btn main onClick={() => go({ row: v.row + 1 }, false)}>{v.row + 1 < rows ? '이 줄은 비었어요' : '맨 뒤 줄도 비었어요'}</Btn>}<Btn main={end} off={!end} onClick={() => go({ step: 'done' })}>벨 누르기</Btn>{!end && <Btn onClick={() => go({ step: 'found' })}>아이가 있어요</Btn>}</>}
      {s === 'found' && <Btn main onClick={() => go({ step: 'walk', row: 0 })}>보호자를 만났어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 차 보기</Btn>}
    </Page>
  );
}

/* ── 승품 심사 볼 때 ── */

const WAITS = [12, 24, 36];

/** 달이 차야 신청이 열린다. 드는 돈은 나눠서 먼저 말한다. */
export function PoomDate({ thumb = false, waits = WAITS, fee = 60000, own = 40000 }: P & { /** 앞 품을 받은 뒤 있어야 하는 달, 셋 */ waits?: number[]; /** 협회에 내는 돈 */ fee?: number; /** 도장에서 받는 돈 */ own?: number } = {}) {
  const TELL = [`협회에 내는 돈 ${comma(fee)}원을 말했어요`, `도장에서 받는 돈 ${comma(own)}원을 말했어요`, '떨어지면 얼마가 다시 드는지 말했어요'];
  type V = { step: 'when' | 'cost' | 'go' | 'later' | 'pass' | 'again'; at: number; n: number; on: string[] };
  const start: V = { step: 'when', at: 0, n: 9, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ full: { n: waits[0] }, cost: { step: 'cost', n: waits[0], on: TELL.slice(0, 1) }, told: { step: 'cost', n: waits[0], on: TELL }, go: { step: 'go', n: waits[0] }, later: { step: 'later', n: waits[0] }, pass: { step: 'pass', n: waits[0] }, again: { step: 'again', n: waits[0] } })), { v, go } = desk, s = v.step;
  const need = waits[v.at], short = need - v.n, now = `${v.at + 1}품`, then = `${v.at + 2}품`, left = TELL.filter((c) => !v.on.includes(c)).length, later = waits[v.at + 1];
  const say = { when: short > 0 ? `${short}달 더 있어야 해요` : `${then} 심사를 볼 수 있어요`, cost: left ? '드는 돈을 나눠 말해요' : '볼지 안 볼지 들어요', go: '심사 날에 할 것을 알려 줘요', later: '수업은 그대로 해요', pass: `${then}을 받은 날을 적어요`, again: '다시 볼 날을 같이 정해요' }[s];
  const sub = { when: short > 0 ? `${now}을 받고 ${need}달이 지나야 해요` : '보고 싶은지 아이에게 먼저 물어요', cost: `모두 ${comma(fee + own)}원이에요`, go: '기본동작, 품새, 겨루기, 격파를 해요', later: '다음 심사 때 다시 물어봐요', pass: later ? `다음 심사는 ${later}달 뒤부터 볼 수 있어요` : '그다음 심사는 협회에 물어봐요', again: '더 해 볼 것을 하나만 말해요. 다른 아이와 견주지 않아요' }[s];
  const xs = [35, 152, 268, 385], got = s === 'pass' ? v.at + 1 : v.at;
  return (
    <Page desk={desk} thumb={thumb} more={{ full: '달이 참', cost: '돈 말하기', told: '다 말함', go: '보기로 함', later: '안 보기로 함', pass: '붙음', again: '떨어짐' }} off="지난 달은 기기의 날짜로 셌어요. 이어지면 다시 봐요." over={`${now} 다음 심사`} say={say} sub={sub} h={130}
      label={`${now}을 받은 뒤 ${v.n}달. ${then}까지 있어야 하는 달 ${need}달`}
      pic={<>
        <D k="soft" w={6} dash d={`M${xs[0]} 62H${xs[3]}`} /><D k="go" w={12} d={`M${xs[0]} 62H${r1(xs[v.at] + ((xs[v.at + 1] - xs[v.at]) * Math.min(v.n, need)) / need)}`} />
        {xs.map((x, i) => <g key={x}><Dot x={x} y={62} r={i === v.at + 1 ? 16 : 13} k={i <= got ? 'full' : i === v.at + 1 ? 'sel' : 'sheet'} w={i === v.at + 1 ? 7 : 3} /><T x={x} y={24}>{`${i + 1}품`}</T></g>)}
        {waits.map((w, i) => <T key={i} x={r1((xs[i] + xs[i + 1]) / 2)} y={102}>{`${w}달`}</T>)}
      </>}>
      {s === 'when' && <><Chips legend="지금 품" all={waits.map((_, i) => `${i + 1}품`)} on={[now]} onPick={(x) => go({ at: parseInt(x, 10) - 1, n: 0 }, false)} /><Count name="받은 뒤 지난 달" n={v.n} min={0} max={need} unit="달" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={short > 0} onClick={() => go({ step: 'cost', on: [] })}>드는 돈 알리기</Btn></>}
      {s === 'cost' && <><Ticks legend="말한 것" all={TELL} on={v.on} set={(on) => go({ on }, false)} /><Btn off={left > 0} onClick={() => go({ step: 'go' })}>이번에 볼래요</Btn><Btn onClick={() => go({ step: 'later' })}>이번에는 안 볼래요</Btn></>}
      {s === 'go' && <><Btn onClick={() => go({ step: 'pass' })}>붙었어요</Btn><Btn onClick={() => go({ step: 'again' })}>떨어졌어요</Btn></>}
      {(s === 'later' || s === 'pass' || s === 'again') && <Btn onClick={() => go(start)}>다음 아이 보기</Btn>}
    </Page>
  );
}

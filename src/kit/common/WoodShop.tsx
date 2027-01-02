import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 목공소 여덟 종(WSDS 1.92.0). 나무를 자르고 칠하는 분이 시끄러운 작업장에서 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 연기가 난다는 단추는 재기 전에도 누를 수 있다.
 * 폭·찬 정도·수분·시간·날수와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 테이블쏘 ── */

const SAW = ['덮개와 쪼갬날이 붙어 있어요', '장갑을 벗고 소매와 끈을 여몄어요', '밀대가 손 닿는 데 있어요', '톱날 앞뒤로 서 있는 분이 없어요'];

/** 폭을 재고 톱을 본 다음에 켠다. 나무가 끼면 톱날이 도는 동안 빼지 않고, 튀었으면 맞은 분이 있는지 묻는다. */
export function SawReady({ thumb = false, low = 15, number = '119', checks: own = SAW }: P & { /** 이보다 좁으면 밀대로 민다(cm) */ low?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'ready' | 'cut' | 'stop' | 'jam' | 'kick' | 'bleed' | 'hosp' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; wide: number | null; back: Step; prev: Step; faint: boolean; on: string[] };
  const start: V = { step: 'look', wide: null, back: 'look', prev: 'look', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ thin: { step: 'look', wide: 8 }, fit: { step: 'look', wide: 30 }, ready1: { step: 'ready', wide: 30, on: own.slice(0, 2) }, set1: { step: 'ready', wide: 30, on: own.slice(0, 4) }, cut: { step: 'cut', wide: 30 }, stop: { step: 'stop' }, jam: { step: 'jam' }, kick: { step: 'kick', prev: 'cut' }, bleed: { step: 'bleed', back: 'cut' }, hosp: { step: 'hosp', back: 'cut' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'cut' }, press: { step: 'press', back: 'cut' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.wide === null ? '안 잼' : `${v.wide}cm`;
  const bare = v.wide === null;
  const thin = (v.wide ?? low) < low;
  const say = { look: bare ? '기준대 쪽 나무 폭이 얼마예요?' : thin ? `${low}cm보다 좁아요. 밀대로 밀어요` : '이제 톱을 봐요', ready: left > 0 ? '켜기 전에 봐요' : '켜도 돼요', cut: '톱날 옆으로 비켜서서 밀어요', stop: '끄고 톱날이 멈출 때까지 기다려요', jam: '나무를 잡은 채 톱부터 꺼요', kick: '맞은 분이 있나요?', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', rest: '톱을 다시 본 다음에 써요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '톱날을 판 아래로 내려요' }[s];
  const sub = { look: bare ? '톱을 끄고 재요' : thin ? '톱날 가까이에서 손으로 밀지 않아요' : '끝부분은 이것도 밀대로 밀어요', ready: left > 0 ? `${left}가지 남았어요` : '톱날이 다 빨라진 다음에 밀어요', cut: '가다 멈추거나 뒤로 빼지 않아요', stop: '작은 조각도 그다음에 치워요', jam: '톱날이 도는 동안 빼지 않아요', kick: '톱부터 꺼요', bleed: '기계부터 꺼요. 가슴이나 배를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', rest: '코드를 뽑고 쓰지 말라고 적어 둬요', still: '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '자리를 비울 때는 코드를 뽑아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ thin: '좁은 나무', fit: '넓은 나무', ready1: '보는 중', set1: '모두 봄', cut: '자르는 중', stop: '멈추는 중', jam: '끼었음', kick: '나무가 튐', bleed: '베임', hosp: '병원으로', rest: '다시 보기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="테이블쏘로 자르기" say={say} sub={sub} big={s === 'jam' || s === 'kick' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ look: `톱 위의 나무. ${heat}`, ready: `덮개가 있는 테이블쏘. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, cut: '옆에 서서 밀대로 나무를 미는 중', stop: '톱날이 아직 도는 중', jam: '나무가 톱날에 끼어 있음', kick: '나무가 톱 위로 튀어 나감', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', rest: '코드를 뽑아 둔 톱', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '톱날을 내림. 자른 나무가 놓여 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'ready' || s === 'cut' || s === 'stop' || s === 'jam' || s === 'kick' || s === 'rest') && <><D k="sheet" w={6} d="M40 184V120H240V184" /><D w={6} d="M112 120Q112 92 140 92Q168 92 168 120" /></>}
        {s === 'look' && <><D k="sel" w={7} d="M30 98H110V116H30Z" /><D w={8} d="M190 92V118" /><D k="go" w={6} d="M176 60H206M146 60H116M116 50V70M206 50V70" /><T x={320} y={130}>?</T></>}
        {s === 'ready' && <><D k="go" w={6} d="M100 104Q140 62 180 104" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'cut' && <><D k="go" w={6} d="M100 104Q140 62 180 104" /><D k="sel" w={7} d="M30 98H118V116H30Z" /><D k="go" w={8} d="M10 84L44 96" /><Guy x={290} y={184} /></>}
        {s === 'stop' && <><D k="go" w={7} d="M100 86Q140 40 180 86M180 62V88H156" /><Dot x={320} y={86} r={34} k="sheet" w={7} /><D w={6} d="M320 64V88L336 98" /></>}
        {s === 'jam' && <><D k="bad" w={7} d="M90 98H200V116H90Z" /><D k="bad" w={6} d="M130 78L122 62M150 78L158 62" /><Guy x={300} y={184} /></>}
        {s === 'kick' && <><D k="bad" w={7} d="M60 40L150 64L146 82L56 58Z" /><D k="bad" w={7} d="M50 84L24 74M30 62L22 74L34 84" /><Guy x={290} y={184} k="sheet" /><T x={340} y={100}>?</T></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'rest' && <><D k="go" w={7} d="M300 90H334V120H300ZM334 98H350M334 112H350M300 105H270" /><Cross x={140} y={60} /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M40 184V120H240V184" /><D k="sel" w={7} d="M56 98H130V116H56ZM150 98H224V116H150Z" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Reading name="기준대 쪽 폭" n={v.wide} base={15} min={1} max={120} step={1} unit="cm" none="안 잼" thumb={thumb} onSet={(wide) => go({ wide }, false)} /><Btn main off={bare} onClick={() => go({ step: 'ready', back: s })}>다음: 톱 보기</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'cut' })}>자르기 시작하기</Btn><Btn onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'kick' ? 'kick' : 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'cut' && <><Btn main onClick={() => go({ step: 'stop' })}>다 잘랐어요</Btn><Btn onClick={() => go({ step: 'jam' })}>끼었거나 타거나 소리가 나요</Btn><Btn onClick={() => go({ step: 'kick', prev: s })}>나무가 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'end' })}>톱날이 멈췄어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'jam' && <><Btn main onClick={() => go({ step: 'ready', back: s, on: [] })}>멈췄어요. 톱 다시 보기</Btn><Btn onClick={() => go({ step: 'cut' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'kick', prev: s })}>나무가 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'kick' && <><Btn onClick={() => go({ step: 'bleed', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', back: s, on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다시 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'bleed', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: 'stop' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 톱날 바꾸기 ── */

const BLA = ['코드를 뽑아 곁에 뒀어요', '톱날이 완전히 멈췄어요', '새 톱날이 이 톱에 맞는 것이에요', '금이 가거나 이가 빠진 데가 없어요'];

/** 코드를 뽑은 다음에만 톱날에 손을 댄다. 손으로 돌려 보고 빈 채로 켜 보며, 금이 간 톱날은 다시 쓰지 않는다. */
export function BladeSwap({ thumb = false, number = '119', checks: own = BLA }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'swap' | 'turn' | 'test' | 'bad' | 'crack' | 'bleed' | 'hosp' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', prev: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, swap: { step: 'swap' }, turn: { step: 'turn' }, test: { step: 'test' }, bad: { step: 'bad' }, crack: { step: 'crack', prev: 'ready' }, bleed: { step: 'bleed', back: 'swap' }, hosp: { step: 'hosp', back: 'swap' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'swap' }, press: { step: 'press', back: 'swap' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '톱날에 손대기 전에 해요' : '톱날을 빼도 돼요', swap: '화살표 방향대로 끼워요', turn: '손으로 돌려 봐요. 닿거나 흔들리나요?', test: '옆에 서서 빈 채로 켜 봐요', bad: '끄고 코드를 다시 뽑아요', crack: '그 톱날은 다시 쓰지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', rest: '톱을 다시 본 다음에 써요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '헌 톱날을 갑에 넣어요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '손이 아니라 공구로 붙들어요', swap: '톱날과 톱의 화살표가 같아야 해요', turn: '공구를 치우고 덮개를 다시 달아요', test: '나무를 대기 전에 소리를 들어요', bad: '톱날이 멈출 때까지 손대지 않아요', crack: '표시하고 감싸서 버려요', bleed: '기계부터 꺼요. 가슴이나 배를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', rest: '그때까지 코드를 뽑아 둬요', still: '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '바꾼 날을 적어 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '멈추는 중', set1: '빼도 됨', swap: '끼우는 중', turn: '손으로 돌리기', test: '빈 채로 켜기', bad: '떨림', crack: '금이 감', bleed: '베임', hosp: '병원으로', rest: '다시 보기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="톱날 바꾸기" say={say} sub={sub} big={s === 'bad' || s === 'crack' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `톱날과 뽑은 코드. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, swap: '도는 방향 화살표가 있는 톱날', turn: '코드를 뽑은 채 손으로 돌려 보는 중', test: '나무 없이 톱날을 돌리는 중', bad: '톱날이 떨림', crack: '금이 간 톱날', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', rest: '코드를 뽑음. 아무도 쓰지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '새 톱날을 끼우고 덮개를 닫음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {s === 'ready' && <><Dot x={90} y={110} r={50} k="line" w={7} /><Dot x={90} y={110} r={8} k="line" w={6} /><D k="go" w={7} d="M220 90H254V120H220ZM254 98H270M254 112H270M220 105H190" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'swap' && <><Dot x={110} y={110} r={56} k="sel" w={7} /><Dot x={110} y={110} r={8} k="sel" w={6} /><D k="go" w={7} d="M56 60Q110 10 164 60M164 34V62H136" /><Guy x={290} y={184} /></>}
        {s === 'turn' && <><Dot x={110} y={110} r={56} k="sel" w={7} /><Dot x={110} y={110} r={8} k="sel" w={6} /><Guy x={220} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'test' && <><Dot x={110} y={110} r={50} k="sel" w={7} /><Dot x={110} y={110} r={8} k="sel" w={6} /><D k="go" w={6} d="M44 110Q44 44 110 44M176 110Q176 176 110 176" /><Guy x={290} y={184} /></>}
        {s === 'bad' && <><Dot x={110} y={110} r={50} k="bad" w={7} /><Dot x={110} y={110} r={8} k="bad" w={6} /><D k="bad" w={6} d="M36 80L24 110L36 140M184 80L196 110L184 140" /><D k="go" w={7} d="M300 90H334V120H300ZM334 98H350M334 112H350M300 105H270" /></>}
        {s === 'crack' && <><Dot x={110} y={110} r={56} k="sheet" w={7} /><Dot x={110} y={110} r={8} k="sheet" w={6} /><D k="bad" w={8} d="M110 60L122 82L104 96" /><Cross x={310} y={90} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'rest' && <><Dot x={110} y={110} r={50} k="line" w={7} /><Dot x={110} y={110} r={8} k="line" w={6} /><D k="go" w={7} d="M300 90H334V120H300ZM334 98H350M334 112H350M300 105H270" /></>}
        {s === 'end' && <><Dot x={110} y={120} r={40} k="sel" w={7} /><Dot x={110} y={120} r={8} k="sel" w={6} /><D k="go" w={7} d="M50 120Q50 56 110 56Q170 56 170 120" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'swap' })}>톱날 바꾸기</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>금이 갔거나 이가 빠졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'swap' && <><Btn main onClick={() => go({ step: 'turn' })}>끼우고 조였어요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>금이 갔거나 이가 빠졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'turn' && <><Btn onClick={() => go({ step: 'swap' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'test' })}>아니에요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>금이 갔거나 이가 빠졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'test' && <><Btn main onClick={() => go({ step: 'end' })}>고르게 돌아요</Btn><Btn onClick={() => go({ step: 'bad' })}>떨거나 소리가 이상하거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bad' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>처음부터 다시 보기</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>금이 갔거나 이가 빠졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'crack' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>다른 톱날을 가져왔어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다시 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'bleed', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 톱날</Btn><Btn onClick={() => go({ step: 'test' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 손가락이 잘렸을 때 ── */

const FIN = ['깨끗하고 촉촉한 거즈로 감쌌어요', '비닐봉지에 넣고 꼭 막았어요', '그 봉지를 얼음물 봉지에 넣었어요', '이름과 다친 시간을 적었어요'];

/** 누르고 전화하는 것이 먼저다. 손가락은 얼음에 닿지 않게 차게 두고, 구조대가 떠난 다음에도 함께 보냈는지 묻는다. */
export function FingerLost({ thumb = false, number = '119', checks: own = FIN }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'hold' | 'tell' | 'find' | 'wrap' | 'out' | 'wait' | 'more' | 'sent' | 'run' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; faint: boolean; gone: boolean; on: string[] };
  const start: V = { step: 'hold', back: 'hold', prev: 'hold', faint: false, gone: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ tell: { step: 'tell' }, find: { step: 'find' }, wrap1: { step: 'wrap', on: own.slice(0, 2) }, packed: { step: 'wrap', on: own.slice(0, 4) }, out: { step: 'out' }, wait: { step: 'wait' }, more: { step: 'more', back: 'wait' }, sent: { step: 'sent', gone: true }, run: { step: 'run', gone: true }, hosp: { step: 'hosp' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'wait' }, press: { step: 'press', back: 'wait' }, end: { step: 'end', gone: true, prev: 'sent' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { hold: '잘린 데를 세게 눌러요', tell: `지금 ${number}에 전화해요`, find: '잘린 손가락을 찾아요', wrap: left > 0 ? '차게 두되 얼음에 닿지 않게 해요' : '다 쌌어요', out: '지금 꺼내요', wait: '올 때까지 계속 눌러요', more: '더 세게 누르고 천을 위에 덧대요', sent: '잘린 손가락도 함께 보냈나요?', run: '그 병원으로 가져다줘요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '기계를 그대로 둬요' }[s];
  const sub = { hold: '깨끗한 천으로 누르고 손을 심장보다 높이 들어요', tell: '손가락이 잘렸다고 말하고, 붙이는 수술을 하는 병원을 물어봐요', find: '기계 전기를 끊은 다음에 손을 넣어요', wrap: left > 0 ? `${left}가지 남았어요` : '다친 분 곁에 둬요', out: '촉촉한 거즈로 감싸요. 문지르거나 소독약을 쓰지 않아요', wait: '먹을 것과 마실 것을 주지 않아요', more: `첫 천은 떼지 않아요. ${number}에 다시 말해요`, sent: '어느 병원으로 가는지 물어봐요', run: '가는 동안도 차게 둬요. 병원에 간다고 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '코드를 뽑고 있었던 일을 적어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ tell: '전화하기', find: '찾는 중', wrap1: '싸는 중', packed: '다 쌈', out: '얼음에 닿음', wait: '기다리는 중', more: '피가 안 멈춤', sent: '함께 보냈는지', run: '가져다주기', hosp: '베이기만 함', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="손가락이 잘렸을 때" say={say} sub={sub} big={s === 'hold' || s === 'tell' || s === 'find' || s === 'wrap' || s === 'out' || s === 'wait' || s === 'more' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ hold: '높이 든 손을 천으로 누르는 중', tell: '한 분은 누르고 한 분은 전화함', find: '기계 둘레에서 손가락을 찾는 중', wrap: `얼음물 봉지 안의 작은 봉지. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, out: '얼음에서 봉지를 꺼내는 중', wait: '다친 분과 봉지 곁에 한 분이 있음', more: '두 손으로 천을 누르는 중', sent: '구급차가 떠남. 봉지도 함께 가야 함', run: '한 분이 봉지를 병원에 가져가는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '기계를 끄고 표시해 둠' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {s === 'hold' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'tell' && <><Guy x={110} y={184} k="off" /><Guy x={180} y={184} /><D k="go" w={8} d="M118 124H168" /><Ring x={300} y={50} no={number} /></>}
        {s === 'find' && <><D k="sheet" w={6} d="M40 184V120H240V184" /><D w={6} d="M112 120Q112 92 140 92Q168 92 168 120" /><Dot x={306} y={96} r={28} k="go" w={7} /><D k="go" w={9} d="M326 116L350 142" /></>}
        {(s === 'wrap' || s === 'out') && <><D k="sheet" w={6} d="M50 184V70H210V184Z" /><D k="soft" w={6} d="M66 90L84 84L90 102L72 108ZM170 92L188 86L194 104L176 110ZM70 150L88 144L94 162L76 168ZM168 150L186 144L192 162L174 168Z" /></>}
        {s === 'wrap' && <><D k="sel" w={7} d="M104 92H156V164H104Z" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'out' && <><D k="sel" w={7} d="M104 16H156V60H104Z" /><D k="go" w={7} d="M300 150V60M280 80L300 58L320 80" /></>}
        {s === 'wait' && <><Guy x={90} y={184} k="off" /><Guy x={160} y={184} /><D k="sel" w={7} d="M220 140H262V184H220Z" /><Dot x={340} y={86} r={34} k="sheet" w={7} /><D w={6} d="M340 64V88L356 98" /></>}
        {s === 'more' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={11} d="M136 92H172M136 78H172" /><Guy x={230} y={184} /><D k="go" w={9} d="M154 24V58M138 42L154 60L170 42" /></>}
        {s === 'sent' && <><D k="sheet" w={6} d="M40 170V90H150L190 130V170Z" /><Dot x={76} y={172} r={12} k="line" w={6} /><Dot x={156} y={172} r={12} k="line" w={6} /><D k="bad" w={9} d="M92 104V144M72 124H112" /><D k="sel" w={7} d="M240 140H282V184H240Z" /><T x={340} y={100}>?</T></>}
        {s === 'run' && <><Guy x={110} y={184} /><D k="sel" w={7} d="M140 130H176V166H140Z" /><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M40 184V120H240V184" /><D w={6} d="M112 120Q112 92 140 92Q168 92 168 120" /><D k="soft" w={6} d="M270 70H360V120H270ZM286 88H344M286 104H326" /><Cross x={140} y={60} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'hold' && <><Btn main onClick={() => go({ step: 'tell' })}>누르고 있어요</Btn><Btn onClick={() => go({ step: 'hosp' })}>베였지만 잘리지는 않았어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'more', back: s })}>피가 안 멈춰요</Btn>}{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'tell' && <><Btn main onClick={() => go({ step: 'find' })}>전화했어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'more', back: s })}>피가 안 멈춰요</Btn>}{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'find' && <><Btn main onClick={() => go({ step: 'wrap', on: [] })}>찾았어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'wait' })}>못 찾았어요</Btn>}{v.gone && <Btn onClick={() => go({ step: 'end', prev: s })}>병원에서 그만 찾아도 된대요</Btn>}{!v.gone && <Btn onClick={() => go({ step: 'more', back: s })}>피가 안 멈춰요</Btn>}{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'wrap' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} />{!v.gone && <Btn main off={left > 0} onClick={() => go({ step: 'wait' })}>구급대 기다리기</Btn>}{v.gone && <Btn main off={left > 0} onClick={() => go({ step: 'run' })}>그 병원으로 가져다줘요</Btn>}<Btn onClick={() => go({ step: 'out' })}>얼음이나 물에 바로 넣었어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'more', back: s })}>피가 안 멈춰요</Btn>}{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'out' && <><Btn main onClick={() => go({ step: 'wrap', on: [] })}>꺼냈어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'wait' && <><Btn main onClick={() => go({ step: 'sent', gone: true })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'wrap', on: [] })}>찾았어요</Btn><Btn onClick={() => go({ step: 'out' })}>얼음이나 물에 바로 넣었어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'more', back: s })}>피가 안 멈춰요</Btn>}{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'more' && <><Btn main onClick={() => go({ step: v.back })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'sent' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>함께 보냈어요</Btn><Btn onClick={() => go({ step: 'find' })}>아직 안 보냈거나 못 찾았어요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>병원에 줬어요</Btn><Btn onClick={() => go({ step: 'out' })}>얼음이나 물에 바로 넣었어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>피가 안 멈춰요</Btn><Btn onClick={() => go({ step: 'hold' })}>잘못 눌렀어요</Btn>{!v.gone && <Btn onClick={() => go({ step: 'still', back: s, on: [] })}>얼굴이 하얗거나 쓰러졌어요</Btn>}</>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'hosp' ? 'end' : 'sent', faint: false, on: [], gone: true, prev: s })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.back, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'hosp' ? 'end' : 'sent', faint: false, on: [], gone: true, prev: s })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>처음부터</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

/* ── 집진기 통 ── */

const DUS = ['기계가 모두 멈췄어요', '연기와 탄 냄새가 없어요', '가까이에 불이나 불꽃이 없어요', '먼지 마스크와 보안경을 썼어요'];

/** 통이 차면 기계를 모두 끄고 비운다. 연기가 나면 통을 열지 않고 모두 나간다. */
export function DustBin({ thumb = false, most = 75, number = '119', checks: own = DUS }: P & { /** 이만큼 차면 먼저 비운다(%) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'run' | 'prep' | 'out' | 'sweep' | 'vac' | 'smoke' | 'fire' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; full: number | null; back: Step; prev: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'look', full: null, back: 'look', prev: 'look', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ fit: { step: 'look', full: 40 }, full: { step: 'look', full: 80 }, run: { step: 'run', full: 40 }, prep1: { step: 'prep', on: own.slice(0, 2) }, open1: { step: 'prep', on: own.slice(0, 4) }, out: { step: 'out' }, sweep: { step: 'sweep' }, vac: { step: 'vac' }, smoke: { step: 'smoke', back: 'run' }, fire: { step: 'fire', back: 'run' }, out1: { step: 'fire', back: 'run', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'run', prev: 'fire' }, press: { step: 'press', back: 'run', prev: 'fire' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.full === null ? '안 잼' : `${v.full}%`;
  const bare = v.full === null;
  const windy = (v.full ?? 0) >= most;
  const calm = (v.full ?? 0) < most;
  const say = { look: bare ? '통이 얼마나 찼나요?' : windy ? `${most}% 이상이에요. 먼저 비워요` : '써도 돼요', run: '일하는 동안 켜 둬요', prep: left > 0 ? '통을 열기 전에 해요' : '통을 열어도 돼요', out: '톱밥을 밖으로 내가요', sweep: '바닥이나 선반 위에 톱밥이 남았나요?', vac: '빨아들여 치워요', smoke: '열지 않아요. 모두 나가요', fire: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '기사가 본 다음에 써요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '집에 가기 전에 통을 비워요' }[s];
  const sub = { look: bare ? '기계를 끄고 봐요' : windy ? '차면 톱밥을 못 빨아들여요' : '톱보다 먼저 켜요', run: '못이나 쇳조각을 빨아들이지 않아요', prep: left > 0 ? `${left}가지 남았어요` : '날리지 않게 천천히 옮겨요', out: '뚜껑 있는 쇠통에 담아 벽에서 떨어뜨려요', sweep: '바람으로 불어 내지 않아요', vac: '날린 톱밥은 터질 수 있어요', smoke: '나가면서 정지 단추를 눌러요. 공기가 들어가면 확 타올라요', fire: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '톱밥 속불은 몇 시간 뒤에도 살아날 수 있어요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '밤새 톱밥을 담아 두지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ fit: '써도 됨', full: '꽉 참', run: '켜 둠', prep1: '보는 중', open1: '열어도 됨', out: '내가는 중', sweep: '둘레 보기', vac: '치우는 중', smoke: '연기가 남', fire: '모두 나옴', out1: '소방대 기다리기', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="집진기 쓰고 비우기" say={say} sub={sub} big={s === 'smoke' || s === 'fire' || s === 'still' || s === 'press'} h={196}
      label={{ look: `집진기 통. ${heat}`, run: '톱 옆에서 집진기가 도는 중', prep: `집진기를 끔. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, out: '밖에 둔 뚜껑 있는 쇠통', sweep: '톱 둘레 바닥의 톱밥', vac: '바닥 톱밥을 빨아들이는 중', smoke: '집진기에서 연기가 남', fire: '모두 밖에 서서 전화하는 중', rest: '집진기를 쓰지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '톱 둘레 바닥이 깨끗함' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'run' || s === 'prep' || s === 'smoke' || s === 'rest') && <><D k="sheet" w={6} d="M60 40H160V96H60Z" /><D w={6} d="M70 96L82 184H138L150 96" /><D w={7} d="M160 60H214V150" /></>}
        {s === 'look' && <><D k="soft" w={7} d="M80 140H140" /><T x={310} y={120}>?</T></>}
        {s === 'run' && <><D k="go" w={6} d="M84 68H136M122 56L136 68L122 80" /><Guy x={300} y={184} /></>}
        {s === 'prep' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'out' && <><D k="sheet" w={6} d="M70 184V100H170V184Z" /><D k="go" w={8} d="M60 92H180M108 92V80H132V92" /><Guy x={250} y={184} /></>}
        {(s === 'sweep' || s === 'vac') && <><D k="sheet" w={6} d="M40 184V110H170V184" /><D w={6} d="M78 110Q78 84 104 84Q130 84 130 110" /></>}
        {s === 'sweep' && <><D k="soft" w={9} d="M190 180H196M214 180H220M238 180H244M262 180H268" /><T x={340} y={100}>?</T></>}
        {s === 'vac' && <><D k="soft" w={9} d="M190 180H196M214 180H220" /><D k="go" w={8} d="M240 180H268L320 100" /><Guy x={350} y={184} /></>}
        {s === 'smoke' && <><D k="bad" w={7} d="M76 30Q64 18 76 6M110 30Q98 18 110 6M144 30Q132 18 144 6" /><Guy x={270} y={184} /><D k="go" w={7} d="M310 120H380M362 102L380 120L362 138" /></>}
        {s === 'fire' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <><D k="sheet" w={6} d="M40 184V110H190V184" /><D w={6} d="M88 110Q88 84 114 84Q140 84 140 110" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Reading name="찬 정도" n={v.full} base={50} min={0} max={100} step={5} unit="%" none="안 잼" thumb={thumb} onSet={(full) => go({ full }, false)} />{calm && <Btn main off={bare} onClick={() => go({ step: 'run' })}>켜기</Btn>}{windy && <Btn main onClick={() => go({ step: 'prep', back: s, on: [] })}>비우기</Btn>}<Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'sweep' })}>일을 마쳤어요</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
      {s === 'prep' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'out' })}>통 열기</Btn><Btn onClick={() => go({ step: v.back === 'end' ? 'end' : 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
      {s === 'out' && <><Btn main onClick={() => go(start)}>통을 다시 끼웠어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
      {s === 'sweep' && <><Btn onClick={() => go({ step: 'vac' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
      {s === 'vac' && <><Btn main onClick={() => go({ step: 'sweep' })}>치웠어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
      {s === 'smoke' && <><Btn main onClick={() => go({ step: 'fire', called: false })}>모두 나왔어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', prev: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'fire' && <>{!v.called && <Btn main onClick={() => go({ step: 'fire', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 다 꺼졌대요</Btn>}<Btn onClick={() => go({ step: 'smoke', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', prev: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>봐 줬어요</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn><Btn onClick={() => go({ step: 'still', prev: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.prev === 'rest' ? 'rest' : 'fire', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.prev, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.prev === 'rest' ? 'rest' : 'fire', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn onClick={() => go({ step: 'prep', back: s, on: [] })}>비우기</Btn><Btn main onClick={() => go(start)}>처음부터</Btn><Btn onClick={() => go({ step: 'sweep' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'smoke', back: s })}>연기, 불꽃, 탄 냄새가 나요</Btn></>}
    </Page>
  );
}

/* ── 기름 묻은 걸레 ── */

const RAG = ['한 장씩 펴고 겹치지 않았어요', '밖에 두고 벽에서 떨어뜨렸어요', '햇볕, 불, 난로가 닿지 않아요', '바람에 날려 뭉치지 않게 눌렀어요'];

/** 한 장씩 펴서 말린 다음 물에 담근다. 더운 걸레 뭉치는 헤치지 않고 모두 나간다. */
export function OilRag({ thumb = false, most = 24, number = '119', checks: own = RAG }: P & { /** 걸레를 만져 보기 전까지 말릴 시간(시간) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'bin' | 'spread' | 'dry' | 'soak' | 'pile' | 'hot' | 'fire' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; hours: number; back: Step; prev: Step; faint: boolean; called: boolean; last: Step; on: string[] };
  const start: V = { step: 'look', hours: 0, back: 'look', prev: 'look', faint: false, called: false, last: 'look', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ bin: { step: 'bin' }, spread1: { step: 'spread', on: own.slice(0, 2) }, hung: { step: 'spread', on: own.slice(0, 4) }, dry: { step: 'dry', hours: 8 }, stiff: { step: 'dry', hours: 24 }, soak: { step: 'soak' }, pile: { step: 'pile', back: 'look' }, hot: { step: 'hot', back: 'look' }, fire: { step: 'fire', back: 'look' }, out1: { step: 'fire', back: 'look', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'look', prev: 'fire' }, press: { step: 'press', back: 'look', prev: 'fire' }, end: { step: 'end', last: 'soak' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '마르면 굳는 기름인가요?', bin: '뚜껑 있는 쇠통에 버려요', spread: left > 0 ? '걸레를 한 장씩 펴서 말려요' : '이제 말려요', dry: v.hours >= most ? '모두 말라서 뻣뻣한가요?' : '말리는 중이에요', soak: '물을 채운 쇠통에 담가요', pile: '연기나 냄새가 나거나 가까이 가면 더운가요?', hot: '옮기지 않아요. 모두 나가요', fire: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '다른 걸레도 찾아봐요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '작업장에 기름 걸레를 두지 않아요' }[s];
  const sub = { look: '아마인유, 오일 스테인, 나무 마감 기름이 그래요', bin: '통에 적힌 걸레 버리는 법을 읽어요', spread: left > 0 ? `${left}가지 남았어요` : '집에 가기 전에 한 번 더 봐요', dry: v.hours >= most ? '물렁한 것은 아직 열이 나요' : '아직 걷어 모으지 않아요', soak: '세제를 넣고 뚜껑을 닫아요. 버리는 법은 구청에 물어봐요', pile: '만지지 말고 봐요', hot: '헤치면 확 타오를 수 있어요', fire: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '쓰레기통, 주머니, 작업대를 봐요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '기름통도 닫아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ bin: '안 굳는 기름', spread1: '펴는 중', hung: '다 폄', dry: '말리는 중', stiff: '만져 보기', soak: '물에 담그기', pile: '뭉쳐 둔 걸레', hot: '연기가 남', fire: '모두 나옴', out1: '소방대 기다리기', rest: '다른 걸레 찾기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="나무 기름 묻은 걸레" say={say} sub={sub} big={s === 'pile' || s === 'hot' || s === 'fire' || s === 'still' || s === 'press'} h={196}
      label={{ look: '기름통과 걸레', bin: '뚜껑 있는 쇠통', spread: `한 장씩 널어 둔 걸레. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, dry: `밖에서 걸레를 말리는 중. 지난 시간 ${v.hours}시간, 정한 시간 ${most}시간`, soak: '쇠통 물속의 걸레', pile: '뭉쳐 놓은 걸레', hot: '뭉친 걸레에서 연기가 남', fire: '모두 밖에 서서 전화하는 중', rest: '작업장을 둘러보는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '통을 닫음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s === 'look' && <><D k="sheet" w={6} d="M60 184V110H130V184ZM76 110V94H114V110" /><D k="sel" w={7} d="M160 184Q170 150 200 160Q226 150 236 184Z" /><T x={340} y={100}>?</T></>}
        {s === 'bin' && <><D k="sheet" w={6} d="M70 184V100H170V184Z" /><D k="go" w={8} d="M60 92H180M108 92V80H132V92" /><Guy x={260} y={184} /></>}
        {(s === 'spread' || s === 'dry') && <><D w={6} d="M30 184V50M230 184V50M30 58H230" /><D k="sel" w={7} d="M50 58H90V112H50ZM108 58H148V112H108ZM166 58H206V112H166Z" /></>}
        {s === 'spread' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'dry' && <><Bar x={290} end={400} y={124} part={v.hours / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.hours} / ${most}시간`}</T></>}
        {(s === 'soak' || s === 'end') && <D k="sheet" w={6} d="M70 184V90H190V184Z" />}
        {s === 'soak' && <><D k="go" w={7} d="M74 116Q88 104 102 116Q116 128 130 116Q144 104 158 116Q172 128 186 116" /><D k="sel" w={7} d="M100 138H160V166H100Z" /><Guy x={270} y={184} /></>}
        {(s === 'pile' || s === 'hot') && <D k="sel" w={7} d="M50 184Q60 140 96 150Q112 116 146 146Q190 136 196 184Z" />}
        {s === 'pile' && <T x={340} y={100}>?</T>}
        {s === 'hot' && <><D k="bad" w={7} d="M90 118Q78 104 90 90M124 104Q112 90 124 76M158 118Q146 104 158 90" /><Guy x={270} y={184} /><D k="go" w={7} d="M310 120H380M362 102L380 120L362 138" /></>}
        {s === 'fire' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <><D k="sheet" w={6} d="M40 184V120H150V184" /><Dot x={226} y={96} r={28} k="go" w={7} /><D k="go" w={9} d="M246 116L270 142" /><Guy x={330} y={184} /></>}
        {s === 'end' && <><D k="go" w={8} d="M60 82H200" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'spread', on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bin' })}>아니에요</Btn><Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn></>}
      {s === 'bin' && <><Btn main onClick={() => go({ step: 'end', last: s })}>버렸어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn></>}
      {s === 'spread' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'dry', hours: 0 })}>시간 세기</Btn><Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn></>}
      {s === 'dry' && <><Count name="지난 시간" n={v.hours} max={most * 3} step={4} unit="시간" thumb={thumb} onSet={(hours) => go({ hours }, false)} /><Btn main off={v.hours < most} onClick={() => go({ step: 'soak' })}>모두 뻣뻣해요</Btn>{v.hours >= most && <Btn onClick={() => go({ step: 'spread', on: [] })}>물렁한 것이 있거나 모르겠어요</Btn>}<Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn></>}
      {s === 'soak' && <><Btn main onClick={() => go({ step: 'end', last: s })}>물에 잠겼어요</Btn><Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn></>}
      {s === 'pile' && <><Btn onClick={() => go({ step: 'hot' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'spread', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hot' && <><Btn main onClick={() => go({ step: 'fire', called: false })}>모두 나왔어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', prev: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'fire' && <>{!v.called && <Btn main onClick={() => go({ step: 'fire', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 다 꺼졌대요</Btn>}<Btn onClick={() => go({ step: 'hot', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', prev: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>찾아봤어요. 처음부터 보기</Btn><Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn><Btn onClick={() => go({ step: 'still', prev: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.prev === 'rest' ? 'rest' : 'fire', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.prev, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.prev === 'rest' ? 'rest' : 'fire', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 걸레</Btn><Btn onClick={() => go({ step: v.last })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'pile', back: s })}>뭉쳐 두었거나 쓰레기통에 있어요</Btn><Btn onClick={() => go({ step: 'hot', back: s })}>덥거나 연기나 매운 냄새가 나요</Btn></>}
    </Page>
  );
}

/* ── 헌 나무 ── */

const OWD = ['흙과 모래를 털었어요', '보안경을 썼어요', '먼지 마스크를 쓰고 톱밥을 빨아들여요'];

/** 칠과 약부터 묻고, 못을 다 뺀 다음 한 번 더 훑어야 톱질한다. 눈에 박힌 것은 빼지 않는다. */
export function OldWood({ thumb = false, number = '119', checks: own = OWD }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'paint' | 'test' | 'not' | 'nail' | 'pull' | 'keep' | 'again' | 'ready' | 'saw' | 'off' | 'jab' | 'see' | 'rinse' | 'doctor' | 'still' | 'press' | 'end';
  type V = { step: Step; nails: number | null; pulled: number; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'paint', nails: null, pulled: 0, back: 'paint', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ test: { step: 'test' }, not1: { step: 'not' }, nail: { step: 'nail' }, some: { step: 'nail', nails: 3 }, none1: { step: 'nail', nails: 0 }, pull: { step: 'pull', nails: 3, pulled: 1 }, out1: { step: 'pull', nails: 3, pulled: 3 }, keep: { step: 'keep', nails: 3 }, again: { step: 'again', nails: 3 }, ready: { step: 'ready', on: own.slice(0, 2) }, saw: { step: 'saw' }, off: { step: 'off' }, jab: { step: 'jab', back: 'pull', nails: 3 }, see: { step: 'see', back: 'saw' }, rinse: { step: 'rinse', back: 'saw' }, doctor: { step: 'doctor', back: 'saw' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'saw' }, press: { step: 'press', back: 'saw' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.nails === null ? '안 잼' : `${v.nails}군데`;
  const bare = v.nails === null;
  const windy = (v.nails ?? 0) > 0;
  const calm = (v.nails ?? 0) === 0;
  const few = v.pulled < (v.nails ?? 0);
  const spots = v.nails ?? 0;
  const say = { paint: '칠했거나 푸르스름하거나 약 냄새가 나나요?', test: '갈지 않고 검사부터 해요', not: '이 나무는 자르거나 태우지 않아요', nail: bare ? '금속 탐지기로 훑어요' : windy ? '톱질하기 전에 빼요' : '잡힌 것이 없어요', pull: few ? '못을 모두 빼요' : '표시한 데를 다 뺐어요', keep: '그 자리로 톱이 안 지나가게 해요', again: '탐지기가 또 울리나요?', ready: left > 0 ? '톱질하기 전에 해요' : '톱질해도 돼요', saw: '천천히 잘라요', off: '톱을 꺼요', jab: '누른 다음 물로 씻어요', see: '눈에 박혔거나 많이 아픈가요?', rinse: '깨끗한 물로 씻어요', doctor: '빼지 않고 바로 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '자석으로 바닥의 못을 모아요' }[s];
  const sub = { paint: '옛 칠에는 납이, 야외 데크에는 약이 있을 수 있어요', test: '아이와 음식을 가까이 두지 않아요', not: '버리는 법은 구청에 물어봐요', nail: bare ? '앞뒤와 끝까지 훑어요' : windy ? '잡힌 데마다 분필로 표시해요' : '반대쪽에서 한 번 더 훑어요', pull: few ? '바로 깡통에 담아요. 밑창이 두꺼운 신을 신어요' : '부러진 못이 안에 남았을 수 있어요', keep: '둘레에 줄을 긋고 나머지만 써요', again: '표시한 데만 말고 다 훑어요', ready: left > 0 ? `${left}가지 남았어요` : '천천히 밀며 소리를 들어요', saw: '표시한 자리를 피해요', off: '톱날이 멈춘 다음에 나무를 만져요', jab: '병원에서 파상풍 주사를 물어봐요', see: '비비지 않아요', rinse: '코 쪽에서 바깥으로 흘려요', doctor: '누르지 않게 가려요', still: '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '남은 조각을 태우지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ test: '검사 기다리기', not1: '쓰지 않음', nail: '훑는 중', some: '금속이 잡힘', none1: '안 잡힘', pull: '빼는 중', out1: '다 뺌', keep: '안 빠짐', again: '한 번 더', ready: '톱질 전', saw: '자르는 중', off: '불꽃이 튐', jab: '못에 찔림', see: '눈에 들어감', rinse: '눈 씻기', doctor: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="헌 나무 다시 쓰기" say={say} sub={sub} big={s === 'not' || s === 'off' || s === 'jab' || s === 'see' || s === 'rinse' || s === 'doctor' || s === 'still' || s === 'press'} h={196}
      label={{ paint: '칠이 벗겨진 헌 나무', test: '검사를 기다리는 나무', not: '나무를 따로 둠', nail: `헌 나무 위의 탐지기. ${heat}`, pull: `못을 빼는 중. ${spots}군데 가운데 ${v.pulled}군데`, keep: '나무에 표시한 자리', again: '나무를 한 번 더 훑는 중', ready: `나무 곁의 보안경과 마스크. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, saw: '헌 나무를 자르는 중', off: '톱날이 쇠에 부딪힘', jab: '다친 발을 돌보는 중', see: '눈에 뭐가 들어가 가만히 있음', rinse: '물로 눈을 씻는 중', doctor: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '자른 나무와 못을 담은 깡통' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'doctor' && <D w={6} d="M10 184H410" />}
        {(s === 'paint' || s === 'test' || s === 'not' || s === 'nail' || s === 'pull' || s === 'keep' || s === 'again') && <D k="sheet" w={6} d="M30 120H250V160H30Z" />}
        {s === 'paint' && <><D k="sel" w={7} d="M50 130H96V150H50ZM130 130H156V150H130Z" /><T x={340} y={100}>?</T></>}
        {s === 'test' && <><D k="go" w={7} d="M70 40V84Q70 100 84 100Q98 100 98 84V40M62 40H106" /><Dot x={320} y={86} r={34} k="sheet" w={7} /><D w={6} d="M320 64V88L336 98" /></>}
        {s === 'not' && <Cross x={310} y={90} />}
        {(s === 'nail' || s === 'again') && <D k="go" w={7} d="M96 76H176V94H96ZM136 76L196 30" />}
        {s === 'nail' && <T x={310} y={120}>?</T>}
        {s === 'pull' && <><D k="bad" w={7} d="M80 120V104M72 104H88M150 120V104M142 104H158M214 120V104M206 104H222" /><Bar x={290} end={400} y={124} part={v.pulled / (v.nails ?? 1)} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.pulled} / ${v.nails ?? 1}군데`}</T></>}
        {s === 'keep' && <><D k="bad" w={7} d="M150 120V104M142 104H158" /><D k="go" w={6} d="M116 84H184V172H116Z" /><Guy x={310} y={184} /></>}
        {s === 'again' && <T x={340} y={100}>?</T>}
        {s === 'ready' && <><D k="sheet" w={6} d="M30 140H250V170H30Z" /><D k="go" w={7} d="M60 70Q60 50 86 50Q112 50 112 70Q112 90 86 90Q60 90 60 70ZM124 70Q124 50 150 50Q176 50 176 70Q176 90 150 90Q124 90 124 70ZM112 66H124" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {(s === 'saw' || s === 'off') && <><D k="sheet" w={6} d="M40 184V120H240V184" /><D w={6} d="M112 120Q112 92 140 92Q168 92 168 120" /><D k="sel" w={7} d="M30 98H118V116H30Z" /></>}
        {s === 'saw' && <Guy x={290} y={184} />}
        {s === 'off' && <><D k="bad" w={7} d="M140 78V56M162 82L174 62M118 82L106 62" /><Guy x={290} y={184} /></>}
        {s === 'jab' && <><Guy x={110} y={184} k="off" /><Guy x={190} y={184} /><D k="bad" w={7} d="M62 184V160M54 160H70" /></>}
        {(s === 'see' || s === 'rinse') && <><Dot x={110} y={84} r={50} k="sheet" w={6} /><D w={6} d="M72 84Q94 64 116 84Q94 104 72 84Z" /></>}
        {s === 'see' && <><D k="bad" w={8} d="M94 84L40 64" /><T x={340} y={100}>?</T></>}
        {s === 'rinse' && <><D k="go" w={7} d="M60 20V62M78 16V56M96 20V62" /><Guy x={250} y={184} /></>}
        {s === 'doctor' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'end' && <><D k="sel" w={7} d="M30 150H120V180H30ZM136 150H226V180H136Z" /><D k="sheet" w={6} d="M300 184V110H370V184ZM316 110V94H354V110" /><Done x={300} y={50} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'paint' && <><Btn onClick={() => go({ step: 'test' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'nail' })}>아니에요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn></>}
      {s === 'test' && <><Btn main onClick={() => go({ step: 'nail' })}>검사에서 안 나왔어요</Btn><Btn onClick={() => go({ step: 'not' })}>나왔거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'paint' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn></>}
      {s === 'not' && <><Btn main onClick={() => go(start)}>다른 나무 보기</Btn><Btn onClick={() => go({ step: 'test' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn></>}
      {s === 'nail' && <><Reading name="금속이 잡힌 데" n={v.nails} base={0} min={0} max={40} step={1} unit="군데" none="안 잼" thumb={thumb} onSet={(nails) => go({ nails }, false)} />{windy && <Btn main onClick={() => go({ step: 'pull', pulled: 0 })}>빼기</Btn>}{calm && <Btn main off={bare} onClick={() => go({ step: 'again' })}>한 번 더 훑기</Btn>}<Btn onClick={() => go({ step: 'paint' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn></>}
      {s === 'pull' && <><Count name="뺀 데" n={v.pulled} max={spots} step={1} unit="군데" thumb={thumb} onSet={(pulled) => go({ pulled }, false)} /><Btn main off={few} onClick={() => go({ step: 'again' })}>한 번 더 훑기</Btn><Btn onClick={() => go({ step: 'keep' })}>안 빠지는 것이 있어요</Btn><Btn onClick={() => go({ step: 'nail' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'keep' && <><Btn main onClick={() => go({ step: 'again' })}>표시했어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'again' && <><Btn onClick={() => go({ step: 'keep' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'saw' })}>톱질 시작하기</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'saw' && <><Btn main onClick={() => go({ step: 'end' })}>다 잘랐어요</Btn><Btn onClick={() => go({ step: 'off' })}>불꽃이나 쇳소리가 났어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'off' && <><Btn main onClick={() => go({ step: 'again' })}>멈췄어요. 다시 훑기</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'jab' && <><Btn main onClick={() => go({ step: v.back })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'see' && <><Btn onClick={() => go({ step: 'doctor' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rinse' })}>아니에요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'rinse' && <><Btn main onClick={() => go({ step: v.back })}>빠졌고 눈이 편해요</Btn><Btn onClick={() => go({ step: 'doctor' })}>아직 아프거나 흐리거나 모르겠어요</Btn></>}
      {s === 'doctor' && <><Btn main onClick={() => go({ step: v.back })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'see' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'jab', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: 'saw' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'jab', back: s })}>못에 찔렸거나 베였어요</Btn><Btn onClick={() => go({ step: 'see', back: s })}>눈에 들어갔어요</Btn></>}
    </Page>
  );
}

/* ── 나무 수분 ── */

const DRY = ['같은 두께의 막대를 사이에 끼웠어요', '바닥과 벽에서 떨어뜨렸어요', '낮게 쌓고 묶어 안 넘어져요'];

/** 안 잰 수분은 안 잼이라고 보인다. 날이 지났다고 말랐다고 하지 않고, 쌓은 것이 넘어지면 깔린 분부터 묻는다. */
export function WoodDry({ thumb = false, low = 6, most = 11, hold = 7, number = '119', checks: own = DRY }: P & { /** 수분이 이보다 적으면 실내에 더 둔다(%) */ low?: number; /** 수분이 이보다 많으면 더 둔다(%) */ most?: number; /** 다시 재기 전까지 쌓아 둘 날수(일) */ hold?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'stack' | 'rest' | 'make' | 'bend' | 'fall' | 'still' | 'press' | 'end';
  type V = { step: Step; wet: number | null; days: number; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'look', wet: null, days: 0, back: 'look', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ wet: { step: 'look', wet: 18 }, thin: { step: 'look', wet: 4 }, fit: { step: 'look', wet: 9 }, stack1: { step: 'stack', on: own.slice(0, 1) }, set1: { step: 'stack', on: own.slice(0, 3) }, rest: { step: 'rest', days: 3 }, due: { step: 'rest', days: 7 }, make: { step: 'make', wet: 9 }, bend: { step: 'bend' }, fall: { step: 'fall', back: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'rest' }, press: { step: 'press', back: 'rest' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.wet === null ? '안 잼' : `${v.wet}%`;
  const bare = v.wet === null;
  const windy = (v.wet ?? 0) > most;
  const thin = (v.wet ?? low) < low;
  const calm = !windy && !thin;
  const few = windy || thin;
  const say = { look: bare ? '나무의 수분을 재요' : windy ? `${most}%가 넘어요. 아직 안 써요` : thin ? `${low}%보다 낮아요. 실내에 더 둬요` : '만들어도 돼요', stack: left > 0 ? '바람이 통하게 쌓아요' : '이제 그대로 둬요', rest: v.days >= hold ? '다시 재요' : '그대로 둬요', make: '늘고 줄 자리를 남겨요', bend: '억지로 펴지 않아요', fall: '밑에 깔린 분이 있나요?', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '남은 나무도 실내에 쌓아 둬요' }[s];
  const sub = { look: bare ? '끝에서 떨어진 데를 여러 장 재요' : windy ? '나중에 줄어서 이음새가 벌어져요' : thin ? '나중에 불어나요' : '잰 수를 나무에 적어 둬요', stack: left > 0 ? `${left}가지 남았어요` : '만들 방에 둬요', rest: v.days >= hold ? '날이 지났다고 마른 것은 아니에요' : '난로나 햇볕을 쬐지 않아요', make: '넓은 상판을 빙 둘러 붙이지 않아요', bend: '이어 만들기 전에 다시 재요', fall: '모두 물어봐요. 나무가 더 미끄러질 수 있어요', still: '더 안 미끄러질 때만 위부터 들어내요. 다친 분은 옮기지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '앞뒤를 똑같이 칠해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wet: '덜 마름', thin: '너무 마름', fit: '만들어도 됨', stack1: '쌓는 중', set1: '다 쌓음', rest: '두는 중', due: '다시 잴 날', make: '만드는 중', bend: '휨', fall: '쌓은 것이 넘어짐', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="나무가 얼마나 말랐는지 재기" say={say} sub={sub} big={s === 'bend' || s === 'fall' || s === 'still' || s === 'press'} h={196}
      label={{ look: `나무에 댄 수분계. ${heat}`, stack: `사이에 막대를 끼운 나무. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, rest: `쌓아 둔 나무. ${hold}일 가운데 ${v.days}일`, make: '탁자를 만드는 중', bend: '휜 나무', fall: '나무가 넘어져 있음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '다 만든 탁자' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s === 'look' && <><D k="sel" w={7} d="M30 130H250V160H30Z" /><D k="sheet" w={6} d="M110 40H170V104H110Z" /><D k="go" w={6} d="M122 56H158V76H122Z" /><D w={6} d="M126 104V128M154 104V128" /><T x={320} y={120}>?</T></>}
        {(s === 'stack' || s === 'rest') && <><D k="sel" w={7} d="M50 156H230V172H50ZM50 120H230V136H50ZM50 84H230V100H50Z" /><D w={7} d="M74 144H90M190 144H206M74 110H90M190 110H206" /></>}
        {s === 'stack' && <Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} />}
        {s === 'rest' && <><Bar x={290} end={400} y={124} part={v.days / hold} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.days} / ${hold}일`}</T></>}
        {(s === 'make' || s === 'end') && <><D k="sel" w={7} d="M50 90H230V106H50Z" /><D w={7} d="M70 110V184M210 110V184" /></>}
        {s === 'make' && <><Guy x={300} y={184} /><D k="go" w={6} d="M50 70H230M62 60L50 70L62 80M218 60L230 70L218 80" /></>}
        {s === 'bend' && <><D k="bad" w={8} d="M40 150Q140 60 240 150" /><D k="soft" w={6} d="M40 170H240" /><Cross x={320} y={90} /></>}
        {s === 'fall' && <><D k="bad" w={7} d="M40 166L200 130L206 146L46 182ZM70 126L210 168L204 182L64 142Z" /><T x={340} y={100}>?</T></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Reading name="나무의 수분" n={v.wet} base={12} min={0} max={60} step={1} unit="%" none="안 잼" thumb={thumb} onSet={(wet) => go({ wet }, false)} />{calm && <Btn main off={bare} onClick={() => go({ step: 'make' })}>만들기 시작하기</Btn>}{few && <Btn main onClick={() => go({ step: 'stack', on: [] })}>더 두기</Btn>}<Btn onClick={() => go({ step: 'fall', back: s })}>쌓은 나무가 넘어졌어요</Btn></>}
      {s === 'stack' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'rest', days: 0 })}>날 세기</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>쌓은 나무가 넘어졌어요</Btn></>}
      {s === 'rest' && <><Count name="지난 날" n={v.days} max={hold * 6} step={1} unit="일" thumb={thumb} onSet={(days) => go({ days }, false)} /><Btn main off={v.days < hold} onClick={() => go(start)}>다시 재기</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>쌓은 나무가 넘어졌어요</Btn></>}
      {s === 'make' && <><Btn main onClick={() => go({ step: 'end' })}>다 만들었어요</Btn><Btn onClick={() => go({ step: 'bend', back: s })}>휘었거나 틈이 생겼어요</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>쌓은 나무가 넘어졌어요</Btn></>}
      {s === 'bend' && <><Btn main onClick={() => go(start)}>다시 재기</Btn><Btn onClick={() => go({ step: v.back === 'end' ? 'end' : 'make' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>쌓은 나무가 넘어졌어요</Btn></>}
      {s === 'fall' && <><Btn onClick={() => go({ step: 'still', on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'stack', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'fall', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'fall', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'fall', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: 'make' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bend', back: s })}>휘었거나 틈이 생겼어요</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>쌓은 나무가 넘어졌어요</Btn></>}
    </Page>
  );
}

/* ── 칠 뿌리는 방 ── */

const SPR = ['불, 난로, 담배, 불꽃 튀는 기계가 없어요', '환풍기를 켰고, 전등이 칠하는 방에 맞는 것이에요', '총과 통을 접지선에 이었어요', '통에 적힌 마스크·보안경·장갑을 썼어요'];

/** 공기를 밖으로 빼지 않는 방에서는 뿌리지 않는다. 뿌린 다음에도 환풍기를 켜 두고, 쓰러진 분을 데리러 들어가지 않는다. */
export function SprayRoom({ thumb = false, most = 15, number = '119', checks: own = SPR }: P & { /** 뿌린 뒤 환풍기를 켜 둘 시간(분) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'room' | 'move' | 'ready' | 'spray' | 'air' | 'stop' | 'fire' | 'rest' | 'ache' | 'day' | 'inside' | 'vent' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; before: Step; faint: boolean; found: boolean; called: boolean; last: Step; on: string[] };
  const start: V = { step: 'room', minutes: 0, back: 'room', prev: 'room', before: 'room', faint: false, found: false, called: false, last: 'room', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ move: { step: 'move' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, spray: { step: 'spray' }, air: { step: 'air', minutes: 5 }, open1: { step: 'air', minutes: 15 }, stop: { step: 'stop', before: 'spray' }, fire: { step: 'fire', prev: 'spray' }, out1: { step: 'fire', prev: 'spray', called: true }, rest: { step: 'rest' }, ache: { step: 'ache', back: 'spray' }, day: { step: 'day' }, inside: { step: 'inside', prev: 'air' }, vent: { step: 'vent' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'spray' }, press: { step: 'press', back: 'spray' }, end: { step: 'end', last: 'air' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { room: '공기를 밖으로 빼는 방인가요?', move: '여기서는 뿌리지 않아요', ready: left > 0 ? '뿌리기 전에 해요' : '뿌려도 돼요', spray: '환풍기 쪽으로 뿌려요', air: v.minutes >= most ? '들어가도 돼요' : '환풍기를 켠 채 나가 있어요', stop: '뿌리기를 멈추고 나가요', fire: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '방을 본 다음에 써요', ache: '지금 밖으로 나가요', day: '오늘은 더 뿌리지 않아요', inside: `들어가지 않아요. ${number}에 전화해요`, vent: '아직 아무도 들어가지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '통을 닫고 걸레를 밖에 펴 둬요' }[s];
  const sub = { room: '안에서 돌기만 하는 선풍기는 아니에요', move: '칠하는 방으로 옮기거나 붓으로 바르는 칠을 골라요', ready: left > 0 ? `${left}가지 남았어요` : '안 쓰는 통은 닫아 둬요', spray: '방에서 다른 일을 하지 않아요', air: v.minutes >= most ? '냄새가 세면 더 기다려요' : '안에서 스위치를 켜거나 끄지 않아요', stop: '스위치를 만지지 않아요. 전기는 밖에서 끊어요', fire: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '불이 왜 났는지 소방대에 물어봐요', ache: '총을 가지러 돌아가지 않아요', day: '저녁까지 혼자 있지 않아요', inside: '밖에서 전기를 끊고 문을 열어요', vent: '구조대가 들어가도 된다고 할 때까지 바람을 통해요', still: v.back === 'fire' ? '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요' : '통에 적힌 이름을 말해요. 맑은 공기에 눕혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '마른 칠 가루도 치워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ move: '막힌 방', ready1: '챙기는 중', set1: '모두 챙김', spray: '뿌리는 중', air: '공기 빼는 중', open1: '들어가도 됨', stop: '환풍기가 멈춤', fire: '불이 남', out1: '소방대 기다리기', rest: '쓰지 않음', ache: '어지러움', day: '오늘은 그만', inside: '안에 쓰러짐', vent: '바람 통하기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="나무에 칠 뿌리기" say={say} sub={sub} big={s === 'move' || s === 'stop' || s === 'fire' || s === 'ache' || s === 'inside' || s === 'vent' || s === 'still' || s === 'press'} h={196}
      label={{ room: '벽에 환풍기가 있는 방', move: '막힌 방. 뿌리지 않음', ready: `스프레이건과 환풍기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, spray: '나무에 칠을 뿌리는 중', air: `환풍기로 공기를 빼는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, stop: '칠 냄새가 찬 방에서 나가는 중', fire: '모두 밖에 서서 전화하는 중', rest: '칠하는 방을 쓰지 않음', ache: '맑은 공기를 마시러 밖으로 나가는 중', day: '두 분이 밖에 함께 있음', inside: '칠하는 방에 쓰러진 분이 있음. 아무도 들어가지 않음', vent: '방에 바람을 통하는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '칠한 나무가 마르는 중' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'room' || s === 'move' || s === 'spray' || s === 'air' || s === 'stop' || s === 'inside' || s === 'vent' || s === 'rest') && <D k="sheet" w={6} d="M20 184V34H230V184" />}
        {(s === 'room' || s === 'spray' || s === 'air' || s === 'vent') && <><Dot x={196} y={70} r={24} k="line" w={6} /><Dot x={196} y={70} r={5} k="go" w={6} /><D k="go" w={6} d="M196 60V50M205 75L214 80M187 75L178 80" /></>}
        {s === 'room' && <T x={340} y={100}>?</T>}
        {(s === 'move' || s === 'rest') && <Cross x={320} y={90} />}
        {s === 'ready' && <><D k="sel" w={7} d="M60 70H130V94H100L94 130H74V94H60Z" /><Dot x={220} y={70} r={24} k="line" w={6} /><Dot x={220} y={70} r={5} k="go" w={6} /><D k="go" w={6} d="M220 60V50M229 75L238 80M211 75L202 80" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'spray' && <><Guy x={60} y={184} /><D k="go" w={8} d="M84 130H108" /><D k="soft" w={6} d="M114 122L134 110M114 130H138M114 138L134 150" /><D k="sel" w={7} d="M146 110H160V184H146Z" /></>}
        {s === 'air' && <><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'stop' && <><D k="bad" w={7} d="M50 84Q72 68 94 84Q116 100 138 84Q160 68 182 84M50 126Q72 110 94 126Q116 142 138 126Q160 110 182 126" /><Guy x={270} y={184} /><D k="go" w={7} d="M310 120H380M362 102L380 120L362 138" /></>}
        {s === 'fire' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'ache' && <><D k="sheet" w={6} d="M30 184V46H120V184" /><Guy x={190} y={184} k="off" /><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /></>}
        {s === 'day' && <><Guy x={90} y={184} /><Guy x={160} y={184} k="sheet" /><D k="go" w={7} d="M250 64Q270 48 290 64Q310 80 330 64Q350 48 370 64M250 104Q270 88 290 104Q310 120 330 104Q350 88 370 104" /></>}
        {s === 'inside' && <><Lie x={120} y={160} /><Cross x={278} y={90} /><Ring x={328} y={50} no={number} /></>}
        {s === 'vent' && <><D k="go" w={7} d="M50 110Q72 94 94 110Q116 126 138 110M50 146Q72 130 94 146Q116 162 138 146" /><D k="go" w={7} d="M250 106H350M332 88L350 106L332 124" /></>}
        {s === 'end' && <><D k="sel" w={7} d="M60 60H190V150H60Z" /><D w={6} d="M80 156V184M170 156V184" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'room' && <><Btn onClick={() => go({ step: 'ready', on: [] })}>네, 밖으로 빼요</Btn><Btn onClick={() => go({ step: 'move' })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'move' && <><Btn main onClick={() => go({ step: 'room' })}>옮겼어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'spray' })}>뿌리기 시작하기</Btn><Btn onClick={() => go({ step: 'room' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'stop', before: s })}>환풍기가 멈췄거나 냄새가 세요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'spray' && <><Btn main onClick={() => go({ step: 'air', minutes: 0 })}>다 뿌렸어요</Btn><Btn onClick={() => go({ step: 'stop', before: s })}>환풍기가 멈췄거나 냄새가 세요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'air' && <><Count name="지난 시간" n={v.minutes} max={most * 4} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'end', last: s })}>들어가기</Btn><Btn onClick={() => go({ step: 'stop', before: s })}>환풍기가 멈췄거나 냄새가 세요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>환풍기를 고쳤고 냄새가 빠졌어요</Btn><Btn onClick={() => go({ step: v.before })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'fire' && <>{!v.called && <Btn main onClick={() => go({ step: 'fire', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 다 꺼졌대요</Btn>}<Btn onClick={() => go({ step: 'still', back: 'fire', on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn><Btn onClick={() => go({ step: v.prev, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>봐 줬어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'ache' && <><Btn main onClick={() => go({ step: v.back === 'fire' ? 'fire' : v.back === 'vent' ? 'vent' : v.back === 'rest' ? 'rest' : 'day' })}>나오니 나아졌어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>더 아프거나 그대로거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn>{!(v.back === 'fire') && <Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn>}</>}
      {s === 'day' && <><Btn main onClick={() => go({ step: 'end', last: s })}>저녁에도 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>더 아프거나 그대로거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'still', found: true, on: [] })}>밖으로 나왔어요</Btn><Btn onClick={() => go({ step: 'vent' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'vent' && <><Btn main onClick={() => go(start)}>들어가도 된대요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'fire' ? 'fire' : 'vent', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.found ? 'inside' : v.back === 'fire' ? 'fire' : v.back === 'day' ? 'day' : 'ache', on: [], found: false })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'fire' ? 'fire' : 'vent', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 것</Btn><Btn onClick={() => go({ step: v.last })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>아프거나 어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
    </Page>
  );
}

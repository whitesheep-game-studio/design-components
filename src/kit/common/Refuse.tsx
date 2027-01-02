import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 쓰레기 수거·환경미화 여덟 종(WSDS 1.98.0). 쓰레기를 모으고 길을 쓰는 분이 밖에서 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 깔렸다는 단추는 챙기는 중에도 누를 수 있다.
 * 시간·거리와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 수거차 후진 ── */

const BAK = ['차 뒤에 탄 분이 없어요', '손짓할 분이 거울에 보여요', '가라, 멈추라는 손짓을 정했어요', '비상등을 켜고 창문을 내렸어요'];

/** 차 뒤에 사람이 없고 손짓하는 분이 거울에 보일 때만 뒤로 간다. 안 보이면 멈춘다. */
export function TruckBack({ thumb = false, number = '119', checks: own = BAK }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'behind' | 'clear' | 'ready' | 'back' | 'halt' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; came: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'behind', came: 'behind', before: 'behind', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ clear: { step: 'clear' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, back: { step: 'back' }, halt: { step: 'halt' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'back' }, press: { step: 'press', before: 'back' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { behind: '차 뒤에 사람이 있나요?', clear: '움직이지 말고 먼저 내보내요', ready: left > 0 ? '뒤로 가기 전에 해요' : '뒤로 가도 돼요', back: '손짓하는 분이 안 보이면 멈춰요', halt: '멈추고 움직이지 않아요', rest: '차를 그대로 둬요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '브레이크를 채우고 열쇠를 빼요' }[s];
  const sub = { behind: '옆과 아이도 봐요. 돌아 나갈 수 있으면 돌아요', clear: '뒤로 가는 차 뒤로 걷지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '천천히, 꼭 필요한 만큼만 가요', back: '손짓하는 분은 옆에 서고 뒷걸음질하지 않아요', halt: '안 보이면 내려서 봐요', rest: '경찰이나 책임자를 기다려요. 다른 분도 살펴요', still: '끼었는지 말해요. 차는 움직이라고 할 때만 움직여요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '문을 열기 전에 오는 차를 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ clear: '내보내기', ready1: '챙기는 중', set1: '모두 챙김', back: '뒤로 가는 중', halt: '안 보여서 멈춤', rest: '그대로 둠', still: '전화함', press: '숨을 안 쉼', end: '세움' }} off="전화는 인터넷이 없어도 돼요." over="수거차 후진" say={say} sub={sub} big={s === 'clear' || s === 'halt' || s === 'still' || s === 'press'} h={196}
      label={{ behind: '차 뒤에 사람이 서 있음', clear: '사람이 차에서 멀어지는 중', ready: `손짓할 분이 옆에 섬. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, back: '손짓을 보며 차가 뒤로 가는 중', halt: '사람 때문에 차가 멈춤', rest: '차를 움직이지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '차를 세워 둠' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <><D w={6} d="M10 184H410" /><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {s === 'behind' && <><Guy x={264} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'clear' && <><Guy x={264} y={184} k="off" /><D k="go" w={7} d="M296 150H352M334 132L352 150L334 168" /></>}
        {s === 'ready' && <><Guy x={286} y={184} /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'back' && <><D k="go" w={7} d="M316 112H252M270 94L252 112L270 130" /><Guy x={360} y={184} /></>}
        {s === 'halt' && <><Guy x={264} y={184} k="off" /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'behind' && <><Btn onClick={() => go({ step: 'clear' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'behind' })}>비켰어요</Btn><Btn onClick={() => go({ step: 'behind' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'back' })}>뒤로 갈게요</Btn><Btn onClick={() => go({ step: 'behind' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
      {s === 'back' && <><Btn main onClick={() => go({ step: 'end' })}>차를 세웠어요</Btn><Btn onClick={() => go({ step: 'halt' })}>안 보이거나 사람이 왔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'back' })}>서로 보여요. 다시 가요</Btn><Btn onClick={() => go({ step: 'back' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>움직여도 된대요. 처음부터</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 뒤로 가기</Btn><Btn onClick={() => go({ step: 'back' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였거나 끼었어요</Btn></>}
    </Page>
  );
}

/* ── 차 뒤에 타기 ── */

const RID = ['모두 자리에 앉았어요', '안전띠를 맸어요', '문과 뒤를 닫았어요'];

/** 가까운 데도 차 뒤 발판에 매달려 가지 않는다. 자리가 모자라면 다른 차를 기다린다. */
export function StepRide({ thumb = false, number = '119', checks: own = RID }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ask' | 'down' | 'full' | 'ready' | 'ride' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; came: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ask', came: 'ask', before: 'ask', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ down: { step: 'down', came: 'ask' }, full: { step: 'full', came: 'ask' }, ready1: { step: 'ready', on: own.slice(0, 1) }, set1: { step: 'ready', on: own.slice(0, 3) }, ride: { step: 'ride' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'ride' }, press: { step: 'press', before: 'ride' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ask: '차 뒤에 탄 분이 있나요?', down: '차를 세우고 내리게 해요', full: '걷거나 다른 차를 기다려요', ready: left > 0 ? '출발하기 전에 해요' : '출발해도 돼요', ride: '다 멈춘 다음에만 내려요', rest: '지금은 차를 세워 둬요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '브레이크를 채우고 내려요' }[s];
  const sub = { ask: '발판, 짐칸, 문에 매달린 것도요', down: '가까운 데도 매달려 가지 않아요. 다 멈춘 다음에 내려요', full: '늦었다고 매달리지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '양옆을 한 번 더 봐요', ride: '뛰어내리지 않아요. 뒤에서 오는 차와 자전거를 봐요', rest: '책임자에게 알리고 남은 일을 정해요', still: '차에서 떨어졌다고 말해요. 머리와 목을 움직이지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '차가 안 오는 쪽으로 내려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ down: '내리게 함', full: '자리가 모자람', ready1: '챙기는 중', set1: '모두 챙김', ride: '가는 중', rest: '차를 세워 둠', still: '전화함', press: '숨을 안 쉼', end: '다 옴' }} off="전화는 인터넷이 없어도 돼요." over="차 뒤에 타기" say={say} sub={sub} big={s === 'down' || s === 'full' || s === 'still' || s === 'press'} h={196}
      label={{ ask: '차 뒤 발판에 사람이 서 있음', down: '멈춘 차의 발판에서 내리는 중', full: '두 분이 차 옆에서 기다리는 중', ready: `앞자리에 앉음. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, ride: '모두 앞자리에 타고 가는 중', rest: '차가 가지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '차가 도착함' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <><D w={6} d="M10 184H410" /><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {s === 'ask' && <><D w={6} d="M222 150H252" /><Guy x={242} y={148} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'down' && <><D w={6} d="M222 150H252" /><Guy x={242} y={148} k="off" /><D k="go" w={7} d="M296 84V150M276 130L296 152L316 130" /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /></>}
        {s === 'full' && <><Guy x={270} y={184} k="off" /><Guy x={320} y={184} /><Dot x={376} y={60} r={22} k="line" w={7} /><D w={6} d="M376 46V60L386 68" /></>}
        {s === 'ready' && <><Guy x={58} y={128} /><Marks all={checks.map((c) => v.on.includes(c))} y={44} by={42} /></>}
        {s === 'ride' && <><Guy x={58} y={128} /><D k="go" w={7} d="M300 92H362M344 74L362 92L344 110" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'down', came: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
      {s === 'down' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>모두 앞자리에 탈 수 있어요</Btn><Btn onClick={() => go({ step: 'full' })}>자리가 모자라요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
      {s === 'full' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>이제 모두 자리가 있어요</Btn><Btn onClick={() => go({ step: 'down' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'ride' })}>출발할게요</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'down', came: s })}>뒤에 매달린 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
      {s === 'ride' && <><Btn main onClick={() => go({ step: 'end' })}>다 왔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'down', came: s })}>뒤에 매달린 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>알렸어요. 처음부터</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 가기</Btn><Btn onClick={() => go({ step: 'ride' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'down', came: s })}>뒤에 매달린 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에서 떨어졌어요</Btn></>}
    </Page>
  );
}

/* ── 압축판 ── */

const PAK = ['멈춤 단추를 누르니 멈췄어요', '가스통, 배터리, 약품 통을 뺐어요', '늘어진 소매와 끈이 없어요', '입구 앞에 아무도 없어요'];

/** 판이 움직이는 동안 넣지 않고 옆에 선다. 걸리면 끄고 열쇠를 뺀 다음에 꺼낸다. */
export function PackPull({ thumb = false, number = '119', checks: own = PAK }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'pack' | 'jam' | 'pick' | 'free' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', prev: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, pack: { step: 'pack' }, jam: { step: 'jam' }, pick: { step: 'pick' }, free: { step: 'free', prev: 'pack' }, bleed: { step: 'bleed', back: 'pack' }, hosp: { step: 'hosp', back: 'pack' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'pack', before: 'bleed' }, press: { step: 'press', back: 'pack', before: 'bleed' }, trap: { step: 'still', on: [`${number}에 전화했어요`], before: 'free', prev: 'pack' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '누르기 전에 해요' : '눌러도 돼요', pack: '움직이는 동안 넣지 않아요', jam: '끄고 열쇠를 빼요', pick: '긴 갈고리로 빼요', free: '멈춤 단추를 눌러요. 당기지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '뒤를 닫고 출발해요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '입구 앞이 아니라 옆에 서요', pack: '봉투가 터질 수 있어요. 얼굴을 대지 않아요', jam: '발이나 손으로 밀지 않아요', pick: '열쇠는 내가 가져요. 판 아래로 몸을 넣지 않아요', free: '판을 마음대로 되돌리지 않아요. 전화로 물어봐요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'free' ? '기계에 끼었다고 말해요. 잡아당기지 않아요' : '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '먹기 전에 손을 씻어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', pack: '누르는 중', jam: '걸림', pick: '빼는 중', free: '몸이 끼임', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', trap: '끼어서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="압축판" say={say} sub={sub} big={s === 'jam' || s === 'free' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `차 뒤가 열려 있음. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, pack: '옆에 선 채 판이 내려오는 중', jam: '봉투가 입구에 걸림', pick: '긴 갈고리로 빼는 중', free: '판에 사람이 끼임', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '다 누름' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <><D w={6} d="M10 184H410" /><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {(s === 'ready' || s === 'pack' || s === 'jam' || s === 'pick' || s === 'free' || s === 'end') && <D w={6} d="M192 92H222M192 92V128H222" />}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'pack' && <><D k="go" w={7} d="M206 66V112M190 98L206 114L222 98" /><Guy x={330} y={184} /></>}
        {s === 'jam' && <><D k="sheet" w={6} d="M230 184Q218 150 244 140L239 128H261L256 140Q282 150 270 184Z" /><D k="bad" w={7} d="M196 100L218 122M218 100L196 122" /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /></>}
        {s === 'pick' && <><D k="go" w={7} d="M234 112H318M234 100V124" /><Guy x={340} y={184} /></>}
        {s === 'free' && <><Guy x={246} y={184} k="off" /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /><Guy x={376} y={184} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'pack' })}>누를게요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끼었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pack' && <><Btn main onClick={() => go({ step: 'end' })}>판이 멈췄어요</Btn><Btn onClick={() => go({ step: 'jam' })}>무엇이 걸렸어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끼었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'jam' && <><Btn main onClick={() => go({ step: 'pick' })}>열쇠를 뺐고 판이 멈췄어요</Btn><Btn onClick={() => go({ step: 'pack' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끼었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pick' && <><Btn main onClick={() => go(start)}>뺐어요. 처음부터</Btn><Btn onClick={() => go({ step: 'jam' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끼었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'free' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>멈췄어요. 전화해요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'pick' ? 'jam' : 'ready' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'pick' ? 'jam' : 'ready', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'pick' ? 'jam' : 'ready', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 누르기</Btn><Btn onClick={() => go({ step: 'pack' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끼었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 큰 통 올리기 ── */

const HOK = ['통이 깨지거나 넘치지 않아요', '두 고리에 다 걸렸어요', '아래와 옆에 아무도 없어요'];

/** 통을 올리기 전에 안에 사람이 자는지 본다. 걸린 통 아래로 가지 않고 흔들어 털지 않는다. */
export function BinHook({ thumb = false, number = '119', checks: own = HOK }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'wake' | 'ready' | 'lift' | 'jam' | 'inside' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'look', back: 'look', prev: 'look', before: 'look', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ wake: { step: 'wake', prev: 'look' }, ready1: { step: 'ready', on: own.slice(0, 1) }, set1: { step: 'ready', on: own.slice(0, 3) }, lift: { step: 'lift' }, jam: { step: 'jam' }, inside: { step: 'inside', prev: 'lift' }, bleed: { step: 'bleed', back: 'lift' }, hosp: { step: 'hosp', back: 'lift' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'lift', before: 'bleed' }, press: { step: 'press', back: 'lift', before: 'bleed' }, in1: { step: 'still', on: [`${number}에 전화했어요`], before: 'inside', prev: 'lift' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '통 안에 사람이나 동물이 있나요?', wake: '두드리고 불러요. 올리지 않아요', ready: left > 0 ? '올리기 전에 해요' : '올려도 돼요', lift: '옆에서 봐요. 아래로 가지 않아요', jam: '멈추고 아래로 가지 않아요', inside: '지금 멈춤 단추를 눌러요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '통을 제자리에 두고 바퀴를 채워요' }[s];
  const sub = { look: '이불, 가방, 움직임을 봐요. 뒤지지 않아요', wake: '스스로 나오게 해요. 붙잡지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '멈춤 단추 가까이에 서요', lift: '덜 쏟아져도 흔들어 털지 않아요', jam: '열쇠를 빼고 책임자를 불러요', inside: '불러 봐요. 따라 들어가지 않아요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : '통이나 차 안에 사람이 있다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '찻길이나 점자블록 위에 두지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wake: '불러 보기', ready1: '보는 중', set1: '모두 봄', lift: '올리는 중', jam: '통이 걸림', inside: '차 안에 사람', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', in1: '찾아서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="큰 통 올리기" say={say} sub={sub} big={s === 'wake' || s === 'jam' || s === 'inside' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ look: '큰 통 안에 둥근 것이 보임', wake: '통에 대고 부르는 중', ready: `통이 차 뒤에 섬. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, lift: '통이 차 위로 올라감', jam: '통이 차에 걸려 있음', inside: '차 뒤 안에 사람이 있음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '통이 제자리에 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'wake') && <><D k="sheet" w={6} d="M104 174L98 106H162L156 174Z" /><D w={7} d="M92 106H168" /><Dot x={112} y={178} r={6} k="line" w={6} /><Dot x={148} y={178} r={6} k="line" w={6} /><Dot x={130} y={84} r={11} k="line" w={6} /></>}
        {s === 'look' && <T x={340} y={100}>?</T>}
        {s === 'wake' && <><D k="go" w={7} d="M176 84Q190 100 176 118M194 74Q216 100 194 128" /><Guy x={250} y={184} /></>}
        {(s === 'ready' || s === 'lift' || s === 'jam' || s === 'inside') && <><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {s === 'ready' && <><D k="sheet" w={6} d="M248 174L242 106H306L300 174Z" /><D w={7} d="M236 106H312" /><Dot x={256} y={178} r={6} k="line" w={6} /><Dot x={292} y={178} r={6} k="line" w={6} /><Marks all={checks.map((c) => v.on.includes(c))} y={44} by={42} /></>}
        {s === 'lift' && <><D k="sheet" w={6} d="M250 112L236 46L300 32L314 98ZM232 50L304 30" /><Guy x={370} y={184} /></>}
        {s === 'jam' && <><D k="sheet" w={6} d="M250 112L236 46L300 32L314 98ZM232 50L304 30" /><D k="bad" w={7} d="M232 76L254 98M254 76L232 98" /><Dot x={364} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M352 76H376" /></>}
        {s === 'inside' && <><D w={6} d="M192 92H222M192 92V128H222" /><Dot x={204} y={74} r={11} k="bad" w={6} /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /><Guy x={290} y={184} /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M104 174L98 106H162L156 174Z" /><D w={7} d="M92 106H168" /><Dot x={112} y={178} r={6} k="line" w={6} /><Dot x={148} y={178} r={6} k="line" w={6} /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'wake', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'wake' && <><Btn main onClick={() => go({ step: 'look' })}>나왔어요. 다시 봐요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>대답이 없거나 다쳤어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'lift' })}>올릴게요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'lift' && <><Btn main onClick={() => go({ step: 'end' })}>통이 내려왔어요</Btn><Btn onClick={() => go({ step: 'jam' })}>통이 걸렸어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', prev: s, back: s })}>차 안에 사람이 있어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'jam' && <><Btn main onClick={() => go(start)}>내렸어요. 처음부터</Btn><Btn onClick={() => go({ step: 'lift' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', prev: s, back: s })}>차 안에 사람이 있어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>멈췄어요. 전화해요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'jam' ? 'jam' : 'look' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'jam' ? 'jam' : 'look', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'jam' ? 'jam' : 'look', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 통</Btn><Btn onClick={() => go({ step: 'lift' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', prev: s, back: s })}>차 안에 사람이 있어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 수거차 안 불 ── */

/** 짐에서 연기가 나면 빈 데에 세우고 멀리 간다. 짐은 소방대가 말한 곳에만 쏟는다. */
export function LoadFire({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type Step = 'smell' | 'park' | 'gas' | 'tip' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; prev: Step; before: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'smell', prev: 'smell', before: 'smell', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ park: { step: 'park', prev: 'smell' }, gas: { step: 'gas', prev: 'smell' }, out1: { step: 'gas', prev: 'smell', called: true }, tip: { step: 'tip', prev: 'smell', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'gas', prev: 'smell', called: true }, press: { step: 'press', before: 'gas', prev: 'smell', called: true }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { smell: '짐에서 연기나 탄내가 나나요?', park: '빈 데에 세우고 모두 멀리 가요', gas: v.called ? '멀리서 소방대를 기다려요' : `모두 떨어져서 ${number}에 전화해요`, tip: '소방대가 말한 곳에만 쏟아요', rest: '아직 이 차를 몰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '짐을 실은 채 밤을 넘기지 않아요' }[s];
  const sub = { smell: '가는 중에도 거울로 봐요', park: '집, 마른풀, 전깃줄 옆은 안 돼요. 멀면 바로 세워요', gas: v.called ? '사람과 차를 막아요. 아직 쏟지 않아요' : '무엇을 실었는지 말해요. 뒤를 열어 보지 않아요', tip: '쏟은 다음에도 떨어져요. 다시 탈 수 있어요', rest: '전선, 호스, 브레이크를 보게 해요', still: '물로 식혀요. 연기를 마셨는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음에 설 때 또 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ park: '세우는 중', gas: '멀리 나옴', out1: '소방대 기다리기', tip: '쏟는 중', rest: '차를 쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '연기 없음' }} off="전화는 인터넷이 없어도 돼요." over="수거차 안 불" say={say} sub={sub} big={s === 'park' || s === 'gas' || s === 'tip' || s === 'still' || s === 'press'} h={196}
      label={{ smell: '짐에서 무엇이 올라옴', park: '짐이 타고 사람이 멀어지는 중', gas: '멀리 나와 전화하는 중', tip: '바닥에 쏟은 짐이 타는 중', rest: '차를 쓰지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '연기가 나지 않음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'gas' && <><D w={6} d="M10 184H410" /><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {s === 'smell' && <><D k="bad" w={7} d="M130 44Q118 32 130 20M158 44Q146 32 158 20" /><T x={340} y={100}>?</T></>}
        {s === 'park' && <><D k="bad" w={7} d="M126 146Q114 118 138 94Q142 112 152 116Q162 104 156 86Q188 112 174 146Z" /><D k="go" w={7} d="M262 110H324M306 92L324 110L306 128" /><Guy x={366} y={184} /></>}
        {s === 'gas' && <><D w={6} d="M10 184H410" /><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'tip' && <><D k="sheet" w={6} d="M240 184Q262 146 292 156Q330 140 346 184Z" /><D k="bad" w={7} d="M268 152Q256 124 280 100Q284 118 294 122Q304 110 298 92Q330 118 316 152Z" /><Guy x={384} y={184} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'smell' && <><Btn onClick={() => go({ step: 'park', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>데었거나 연기를 마셨어요</Btn></>}
      {s === 'park' && <><Btn main onClick={() => go({ step: 'gas', called: false })}>모두 멀리 왔어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>데었거나 연기를 마셨어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'tip' })}>소방대가 왔어요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : 'park', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>데었거나 연기를 마셨어요</Btn></>}
      {s === 'tip' && <><Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn><Btn onClick={() => go({ step: 'gas', called: true })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>데었거나 연기를 마셨어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'park', prev: s })}>연기가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>데었거나 연기를 마셨어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'gas' ? 'gas' : v.before === 'tip' ? 'tip' : v.before === 'rest' ? 'rest' : 'park', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'gas' ? 'gas' : v.before === 'tip' ? 'tip' : v.before === 'rest' ? 'rest' : 'park', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다시 보기</Btn><Btn onClick={() => go({ step: 'smell' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'park', prev: s })}>연기가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>데었거나 연기를 마셨어요</Btn></>}
    </Page>
  );
}

/* ── 새는 봉투 ── */

const LEK = ['보안경, 장갑, 긴소매를 했어요', '뾰족한 것이 안 나와 있어요', '무거우면 둘이 들어요', '씻을 물이 어디 있는지 알아요'];

/** 새는 봉투는 누르거나 열지 않고 두고 물러난다. 몸에 튀었으면 시간을 재며 씻고 병원에 간다. */
export function BagLeak({ thumb = false, most = 15, number = '119', checks: own = LEK }: P & { /** 병원에 가기 전에 씻을 분 */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'off' | 'gas' | 'wait' | 'ready' | 'load' | 'rinse' | 'go' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; before: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'look', minutes: 0, back: 'look', prev: 'look', before: 'look', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ off: { step: 'off', prev: 'look' }, gas: { step: 'gas', prev: 'look' }, ask1: { step: 'gas', prev: 'look', called: true }, wait: { step: 'wait', prev: 'look', called: true }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, load: { step: 'load' }, rinse: { step: 'rinse', minutes: 5, back: 'load' }, due: { step: 'rinse', minutes: 15, back: 'load' }, go: { step: 'go', minutes: 15, back: 'load' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'rinse', back: 'load' }, press: { step: 'press', before: 'rinse', back: 'load' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '봉투가 새거나 매운 냄새가 나나요?', off: '그대로 두고 물러나요', gas: v.called ? '어떻게 할지 기다려요' : `${number}에 물어봐요`, wait: '치울 때까지 막아 둬요', ready: left > 0 ? '들기 전에 해요' : '들어도 돼요', load: '몸에서 떼고 들어요', rinse: v.minutes >= most ? '시간이 됐어요. 이제 병원에 가요' : '젖은 옷을 벗고 물로 씻어요', go: '안 아파도 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '장갑을 벗고 손을 씻어요' }[s];
  const sub = { look: '옆에서 봐요. 누르거나 열지 않아요', off: '바람이 불어오는 쪽에 서요. 차에 넣지 않아요', gas: v.called ? '다른 분도 막아요. 보러 가지 않아요' : '색, 냄새, 통에 적힌 이름을 말해요', wait: '물을 붓거나 쓸지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '무릎을 굽혀요. 밑을 받쳐 들지 않아요', load: '옆에서 넣고, 누르기 전에 비켜요', rinse: v.minutes >= most ? '아직 아프면 계속 씻어요' : '흐르는 물로 계속 씻어요. 문지르지 않아요', go: '무엇이 들었는지 말해요. 봉투는 가져가지 않아요', still: '기다리며 계속 씻어요. 통에 적힌 이름을 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '작업복을 빨지 않고 집에 가져가지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ off: '물러나기', gas: '물어보기', ask1: '답을 기다리기', wait: '치우기 기다리기', ready1: '챙기는 중', set1: '모두 챙김', load: '넣는 중', rinse: '씻는 중', due: '다 씻음', go: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="씻는 차례는 인터넷이 없어도 보여요." over="새는 봉투" say={say} sub={sub} big={s === 'off' || s === 'gas' || s === 'wait' || s === 'rinse' || s === 'go' || s === 'still' || s === 'press'} h={196}
      label={{ look: '봉투에서 무엇이 샘', off: '봉투에서 물러나는 중', gas: '멀리서 전화하는 중', wait: '봉투 둘레를 막아 둠', ready: `봉투 옆에 섬. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, load: '옆에서 봉투를 넣는 중', rinse: `물로 씻는 중. ${most}분 가운데 ${v.minutes}분`, go: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '봉투를 다 넣음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'go' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'off' || s === 'gas' || s === 'wait' || s === 'ready') && <D k="sheet" w={6} d="M100 184Q88 150 114 140L109 128H131L126 140Q152 150 140 184Z" />}
        {(s === 'look' || s === 'off' || s === 'gas' || s === 'wait') && <><D k="bad" w={6} d="M78 184H162" /><D k="bad" w={7} d="M104 120Q94 108 104 96M134 120Q124 108 134 96" /></>}
        {s === 'look' && <T x={340} y={100}>?</T>}
        {s === 'off' && <><D k="go" w={7} d="M262 150H324M306 132L324 150L306 168" /><Guy x={366} y={184} /></>}
        {s === 'gas' && <><Guy x={250} y={184} /><Ring x={320} y={60} no={number} /></>}
        {s === 'wait' && <D k="bad" w={6} d="M54 184V72M186 184V72M54 78H186" />}
        {s === 'ready' && <><Guy x={210} y={184} /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'load' && <><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /><D w={6} d="M192 92H222M192 92V128H222" /><Guy x={300} y={184} /><D k="go" w={7} d="M276 100H240M254 84L238 100L254 116" /></>}
        {s === 'rinse' && <><D w={9} d="M60 60H110V76" /><D k="go" w={7} d="M96 90V150M110 90V150M124 90V150" /><D k="bad" w={8} d="M80 158H140" /><Guy x={220} y={184} k="off" /><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'go' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'off', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
      {s === 'off' && <><Btn main onClick={() => go({ step: 'gas', called: false })}>모두 멀리 왔어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'wait' })}>와서 치운대요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : 'off', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
      {s === 'wait' && <><Btn main onClick={() => go(start)}>치웠어요. 처음부터</Btn><Btn onClick={() => go({ step: 'gas', called: true })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'load' })}>들게요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>새거나 매운 냄새가 나요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
      {s === 'load' && <><Btn main onClick={() => go({ step: 'end' })}>다 넣었어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>새거나 매운 냄새가 나요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
      {s === 'rinse' && <><Count name="지난 분" n={v.minutes} max={most * 3} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'go' })}>씻었어요. 병원으로 가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>눈에 들어갔거나 숨이 차요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'go' && <><Btn main onClick={() => go({ step: 'off', prev: 'look' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>눈에 들어갔거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'rinse' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'off', faint: false, on: [], prev: 'look' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'off', faint: false, on: [], prev: 'look' })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 봉투</Btn><Btn onClick={() => go({ step: 'load' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>새거나 매운 냄새가 나요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸이나 눈에 튀었어요</Btn></>}
    </Page>
  );
}

/* ── 찻길 옆 쓸기 ── */

const SWP = ['빛나는 조끼를 여몄어요', '오는 차를 마주 보고 일해요', '피할 데를 봐 뒀어요', '멀리서도 내가 보여요'];

/** 오는 차를 마주 보고 찻길에서 떨어져 쓴다. 찻길을 막기 전에는 내려가지 않는다. */
export function RoadSweep({ thumb = false, gap = 1, number = '119', checks: own = SWP }: P & { /** 찻길에서 떨어질 거리(m) */ gap?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'sweep' | 'lane' | 'inlane' | 'leave' | 'dark' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; came: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', came: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, sweep: { step: 'sweep' }, lane: { step: 'lane' }, inlane: { step: 'inlane' }, leave: { step: 'leave' }, dark: { step: 'dark', came: 'sweep' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'sweep' }, hosp: { step: 'hosp', back: 'sweep' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'sweep', before: 'bleed' }, press: { step: 'press', back: 'sweep', before: 'bleed' }, hit: { step: 'still', on: [`${number}에 전화했어요`], before: 'sweep' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '시작하기 전에 해요' : '시작해도 돼요', sweep: `찻길에서 ${gap}m 떨어져요`, lane: '찻길을 막았나요?', inlane: '집고 바로 나와요', leave: '두고 알려요', dark: '멈추고 인도로 올라가요', rest: '지금은 이 길에서 일하지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '콘을 거둘 때도 오는 차를 봐요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '이어폰을 빼요. 차 소리를 들어야 해요', sweep: '오는 차를 봐요. 찻길로 손을 뻗지 않아요', lane: '작업 차나 콘을 두고, 한 분은 차만 봐요', inlane: '보는 분이 부르면 두고 나와요', leave: '책임자에게 자리를 말해요. 차가 밟을 것 같으면 경찰에도 알려요', dark: '차도 나를 못 봐요', rest: '책임자에게 알려요. 다른 분도 살펴요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : '길 이름과 방향을 말해요. 뒤에 오는 차부터 막아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '물을 마시고 쉰 다음 가요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '챙기는 중', set1: '모두 챙김', sweep: '쓰는 중', lane: '찻길에 내려가기 전', inlane: '막고 줍는 중', leave: '그대로 둠', dark: '잘 안 보임', rest: '일을 멈춤', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', hit: '치여서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="찻길 옆 쓸기" say={say} sub={sub} big={s === 'lane' || s === 'leave' || s === 'dark' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `인도에 섬. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, sweep: '차를 마주 보고 인도를 쓰는 중', lane: '콘 옆에서 두 분이 기다리는 중', inlane: '차와 콘 뒤에서 치우는 중', leave: '찻길에 그대로 둔 것', dark: '안개 속에서 기다리는 중', rest: '일을 멈춤', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '길을 다 쓺' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H250V170H410" />}
        {s === 'ready' && <><Guy x={270} y={170} /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={36} /></>}
        {s === 'sweep' && <><D k="sheet" w={6} d="M26 168V134H56L74 108H128L146 134H172V168ZM74 134H128" /><Guy x={300} y={170} /><D w={7} d="M318 120L352 168M340 168H364" /></>}
        {s === 'lane' && <><D k="sheet" w={6} d="M26 168V134H56L74 108H128L146 134H172V168ZM74 134H128" /><D k="bad" w={6} d="M193 184L205 142H211L223 184ZM199 166H217" /><Guy x={290} y={170} k="sheet" /><Guy x={340} y={170} /></>}
        {s === 'inlane' && <><D k="sheet" w={6} d="M20 168V126H46L62 104H92V168Z" /><D k="bad" w={6} d="M115 184L127 142H133L145 184ZM121 166H139" /><D k="bad" w={6} d="M153 184L165 142H171L183 184ZM159 166H177" /><Guy x={214} y={184} /><Guy x={300} y={170} /></>}
        {s === 'leave' && <><D k="sheet" w={6} d="M180 184Q168 150 194 140L189 128H211L206 140Q232 150 220 184Z" /><Guy x={300} y={170} /><D k="sheet" w={6} d="M344 74H376V126H344Z" /></>}
        {s === 'dark' && <><D k="soft" w={7} d="M20 60H150M50 84H190M20 108H150" /><Guy x={300} y={170} /><D k="go" w={7} d="M270 120V60M252 78L270 58L288 78" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={90} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'sweep' })}>시작할게요</Btn><Btn onClick={() => go({ step: 'dark', came: s })}>비, 안개, 얼음으로 안 보여요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'sweep' && <><Btn main onClick={() => go({ step: 'end' })}>이 길은 다 했어요</Btn><Btn onClick={() => go({ step: 'lane' })}>찻길에 치울 것이 있어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'dark', came: s })}>비, 안개, 얼음으로 안 보여요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'lane' && <><Btn onClick={() => go({ step: 'inlane' })}>막았고 보는 분도 있어요</Btn><Btn onClick={() => go({ step: 'leave' })}>못 막거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'sweep' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'dark', came: s })}>비, 안개, 얼음으로 안 보여요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'inlane' && <><Btn main onClick={() => go({ step: 'sweep' })}>인도로 나왔어요</Btn><Btn onClick={() => go({ step: 'lane' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'dark', came: s })}>비, 안개, 얼음으로 안 보여요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'leave' && <><Btn main onClick={() => go({ step: 'sweep' })}>알렸어요</Btn><Btn onClick={() => go({ step: 'lane' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'dark', came: s })}>비, 안개, 얼음으로 안 보여요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'dark' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>다시 잘 보여요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>해도 된대요. 처음부터</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'leave' ? 'leave' : v.back === 'lane' ? 'lane' : v.back === 'inlane' ? 'lane' : 'ready', on: [] })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 길</Btn><Btn onClick={() => go({ step: 'sweep' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>차에 치였어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 짐 쏟기 ── */

const TIP = ['땅이 평평하고 단단해요', '위에 전깃줄과 지붕이 없어요', '뒷문을 열고 고리를 풀었어요', '브레이크를 채우고 문을 닫았어요'];

/** 둘레에 사람이 없을 때 운전석에서 올린다. 차가 기울면 뛰어내리지 않는다. */
export function TipFloor({ thumb = false, away = 10, number = '119', checks: own = TIP }: P & { /** 줄에 닿은 차에서 떨어질 거리(m) */ away?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'near' | 'clear' | 'ready' | 'up' | 'halt' | 'stuck' | 'lean' | 'wire' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; prev: Step; before: Step; told: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'near', prev: 'near', before: 'near', told: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ clear: { step: 'clear' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, up: { step: 'up' }, halt: { step: 'halt' }, stuck: { step: 'stuck' }, lean: { step: 'lean', prev: 'up' }, wire: { step: 'wire', prev: 'up' }, told: { step: 'wire', prev: 'up', told: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'up' }, press: { step: 'press', before: 'up' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { near: '차 둘레에 사람이 있나요?', clear: '올리지 말고 내보내요', ready: left > 0 ? '올리기 전에 해요' : '올려도 돼요', up: '다 내려올 때까지 운전석에 있어요', halt: '그대로 멈춰요', stuck: '내려요. 흔들어 털지 않아요', lean: '뛰어내리지 말고 운전대를 잡아요', wire: v.told ? '전기를 끊을 때까지 기다려요' : '내리지 않아요. 아무도 안 만져요', rest: '아직 이 차를 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '움직이기 전에 위를 봐요' }[s];
  const sub = { near: '뒤와 옆이요. 일하는 중장비도 봐요', clear: '짐은 멀리, 옆으로도 쏟아져요', ready: left > 0 ? `${left}가지 남았어요` : '운전석에서 천천히 올려요', up: '한쪽으로 기울면 멈춰요', halt: '경적을 울려요. 짐칸 아래로 내리지 않아요', stuck: '앞뒤로 움직이지 않아요. 들어가지 않아요', lean: '등을 의자에 붙여요. 둘레 분은 옆에서 멀리 가요', wire: v.told ? `${away}m 떨어져요. 불이 나면 멀리 뛰고, 차와 땅을 함께 만지지 않아요` : `둘레 분은 ${away}m 넘게 떨어져 전력 회사와 소방서에 전화해요`, rest: '땅, 짐칸, 바퀴를 보게 해요', still: '차나 짐에 깔렸는지 말해요. 다른 분은 떨어지게 해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '짐칸이 내려왔고 뒷문을 닫았는지 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ clear: '내보내기', ready1: '보는 중', set1: '모두 봄', up: '올리는 중', halt: '사람이 들어옴', stuck: '안 쏟아짐', lean: '차가 기움', wire: '전깃줄에 닿음', told: '끊기기 기다리기', rest: '차를 쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="짐 쏟기" say={say} sub={sub} big={s === 'clear' || s === 'halt' || s === 'stuck' || s === 'lean' || s === 'wire' || s === 'still' || s === 'press'} h={196}
      label={{ near: '차 뒤에 사람이 서 있음', clear: '사람이 멀어지는 중', ready: `차가 서 있음. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, up: '짐칸이 올라가고 짐이 쏟아짐', halt: '올린 차 옆에 사람이 있음', stuck: '올린 짐칸에 짐이 남음', lean: '차가 한쪽으로 기울어짐', wire: '올린 짐칸이 전깃줄에 닿음', rest: '차를 쓰지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '차가 비었음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'near' || s === 'clear' || s === 'ready' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M84 162V54H190L222 92V162Z" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {(s === 'up' || s === 'halt' || s === 'stuck' || s === 'wire') && <><D k="sheet" w={6} d="M22 162V104L42 74H74V162Z" /><D k="sheet" w={6} d="M92 76L206 20L236 84L214 152Z" /><D w={8} d="M84 160H222" /><Dot x={54} y={172} r={11} k="line" w={7} /><Dot x={180} y={172} r={11} k="line" w={7} /></>}
        {s === 'near' && <><Guy x={264} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'clear' && <><Guy x={264} y={184} k="off" /><D k="go" w={7} d="M296 150H352M334 132L352 150L334 168" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'up' && <><D k="sheet" w={6} d="M234 184Q252 150 282 156Q312 146 326 184Z" /><Guy x={46} y={128} /><Done x={318} y={76} /></>}
        {s === 'halt' && <><Guy x={276} y={184} k="off" /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /></>}
        {s === 'stuck' && <><D k="bad" w={7} d="M216 92L240 116M240 92L216 116" /><Dot x={340} y={76} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 76H352" /></>}
        {s === 'lean' && <><D k="sheet" w={6} d="M56 176L36 116L48 82L80 72L110 158Z" /><D k="sheet" w={6} d="M92 66L196 32L232 120L122 156Z" /><Guy x={74} y={138} /><D k="bad" w={7} d="M250 44Q296 64 300 116M282 104L300 118L314 100" /></>}
        {s === 'wire' && <><D w={5} d="M120 14H400" /><D k="bad" w={8} d="M222 20L206 44H226L212 66" /><Guy x={46} y={128} /><Guy x={376} y={184} k="sheet" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'near' && <><Btn onClick={() => go({ step: 'clear' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'near' })}>비켰어요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'up' })}>올릴게요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'up' && <><Btn main onClick={() => go({ step: 'end' })}>다 쏟고 내려왔어요</Btn><Btn onClick={() => go({ step: 'halt' })}>사람이 가까이 왔어요</Btn><Btn onClick={() => go({ step: 'stuck' })}>짐이 안 쏟아져요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'lean', prev: s })}>차가 기울어요</Btn><Btn onClick={() => go({ step: 'wire', prev: s, told: false })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'up' })}>나갔어요. 다시 해요</Btn><Btn onClick={() => go({ step: 'up' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'lean', prev: s })}>차가 기울어요</Btn><Btn onClick={() => go({ step: 'wire', prev: s, told: false })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'stuck' && <><Btn main onClick={() => go({ step: 'near' })}>내렸어요. 처음부터</Btn><Btn onClick={() => go({ step: 'up' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'lean', prev: s })}>차가 기울어요</Btn><Btn onClick={() => go({ step: 'wire', prev: s, told: false })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'lean' && <><Btn main onClick={() => go({ step: 'rest' })}>다시 섰고 모두 내렸어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'wire' && <>{!v.told && <Btn main onClick={() => go({ step: 'wire', told: true })}>전화했어요</Btn>}{v.told && <Btn main onClick={() => go({ step: 'rest' })}>전기를 끊었대요</Btn>}<Btn onClick={() => go({ step: v.told ? 'wire' : v.prev, told: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'wire' ? 'wire' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'wire' ? 'wire' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 쏟기</Btn><Btn onClick={() => go({ step: 'up' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>넘어갔거나 사람이 깔렸어요</Btn></>}
    </Page>
  );
}

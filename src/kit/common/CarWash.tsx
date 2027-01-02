import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 세차장 여덟 종(WSDS 1.96.0). 차를 씻고 빼는 분이 젖은 손으로 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 가스가 난다는 단추는 챙기는 중에도 누를 수 있다.
 * 시간·거리와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 고압 물에 맞음 ── */

const JET = ['호스와 이음에 갈라진 데가 없어요', '장화, 장갑, 보안경을 했어요', '앞과 차 옆에 아무도 없어요', '손을 떼면 방아쇠가 잠겨요'];

/** 쏘기 전에 호스와 둘레를 본다. 물에 맞았으면 점처럼 작아도 지금 응급실에 간다. */
export function JetWound({ thumb = false, number = '119', checks: own = JET }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'wash' | 'clog' | 'wound' | 'go' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, wash: { step: 'wash' }, clog: { step: 'clog' }, wound: { step: 'wound', back: 'wash' }, go: { step: 'go', back: 'wash' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'go', back: 'wash' }, press: { step: 'press', before: 'go', back: 'wash' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '쏘기 전에 해요' : '쏴도 돼요', wash: '손과 발 쪽으로 쏘지 않아요', clog: '끄고 남은 물부터 빼요', wound: '점처럼 작아도 병원에 가요', go: '지금 응급실에 가요', rest: '아직 이 총을 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '총을 비우고 내려놨어요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '두 손으로 잡아요. 뒤로 밀려요', wash: '매트나 부품을 손에 들고 쏘지 않아요', clog: '바닥에 대고 안 나올 때까지 당긴 다음 노즐을 빼요', wound: '깨끗한 천으로 덮어요. 짜거나 얼음을 대지 않아요', go: '총의 세기를 말해요. 몇 시간 뒤에 부을 수 있어요', rest: '왜 맞았는지 봐요. 잠금, 호스, 선 자리를 봐요', still: '고압 물에 맞았다고 말해요. 팔을 높이 들어요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '걸려 넘어지지 않게 호스를 걸어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', wash: '뿌리는 중', clog: '노즐이 막힘', wound: '물에 맞음', go: '병원으로', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="고압 세차총" say={say} sub={sub} big={s === 'clog' || s === 'wound' || s === 'go' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `아직 안 켠 세차총. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, wash: '세차총으로 물을 쏘는 중', clog: '막힌 노즐이 바닥을 봄', wound: '작은 점이 난 손을 덮는 중', go: '두 분이 병원으로 가는 중', rest: '세차총을 그대로 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'go' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'wash' || s === 'clog' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M36 96H116V112H74L66 140H48L52 112H36Z" /><D w={7} d="M116 104H150" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'wash' && <><D k="go" w={5} d="M158 104L226 82M158 104L232 104M158 104L226 126" /><Guy x={300} y={184} /></>}
        {s === 'clog' && <><D k="bad" w={7} d="M150 92V116" /><D k="go" w={7} d="M300 60V120M282 102L300 120L318 102" /></>}
        {s === 'wound' && <><Guy x={110} y={184} k="off" /><Dot x={154} y={120} r={12} k="bad" w={7} /><D k="go" w={7} d="M196 120H240M214 102L196 120L214 138" /><Guy x={280} y={184} /></>}
        {s === 'go' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'wash' })}>쏠게요</Btn><Btn onClick={() => go({ step: 'wound', back: s })}>손이나 몸에 물을 맞았어요</Btn></>}
      {s === 'wash' && <><Btn main onClick={() => go({ step: 'end' })}>남은 물을 빼고 내려놨어요</Btn><Btn onClick={() => go({ step: 'clog' })}>노즐이 막혔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wound', back: s })}>손이나 몸에 물을 맞았어요</Btn></>}
      {s === 'clog' && <><Btn main onClick={() => go({ step: 'wash' })}>뚫었어요. 다시 해요</Btn><Btn onClick={() => go({ step: 'wash' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wound', back: s })}>손이나 몸에 물을 맞았어요</Btn></>}
      {s === 'wound' && <><Btn main onClick={() => go({ step: 'go' })}>덮었어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>피가 안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'go' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>하얘지거나 저리거나 부어요</Btn><Btn onClick={() => go({ step: 'wound' })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'wound', back: s })}>손이나 몸에 물을 맞았어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 차</Btn><Btn onClick={() => go({ step: 'wash' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wound', back: s })}>손이나 몸에 물을 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 세차기 안에 들어가기 ── */

const BRU = ['솔과 이송기 전원을 내렸어요', '제 자물쇠로 잠갔어요', '켜 봤는데 안 움직여요', '다음 차는 밖에서 기다려요'];

/** 잠근 다음에만 들어간다. 몸이 끼면 멈추되 거꾸로 돌리지 않는다. */
export function BrushStop({ thumb = false, number = '119', checks: own = BRU }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'who' | 'free' | 'ready' | 'clear' | 'shop' | 'count' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; again: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'who', back: 'who', prev: 'who', before: 'who', again: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ free: { step: 'free' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, clear: { step: 'clear' }, shop: { step: 'shop' }, count: { step: 'count' }, bleed: { step: 'bleed', back: 'clear' }, hosp: { step: 'hosp', back: 'clear' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'clear', before: 'bleed' }, press: { step: 'press', back: 'clear', before: 'bleed' }, trap: { step: 'still', on: [`${number}에 전화했어요`], before: 'free' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { who: '낀 분이나 안에 있는 분이 있나요?', free: '멈춤을 눌러요. 거꾸로 돌리지 않아요', ready: left > 0 ? '들어가기 전에 해요' : '들어가도 돼요', clear: '끈 채로 일해요', shop: '나와서 만든 회사를 불러요', count: '사람이나 물건이 안에 남았나요?', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '켜도 돼요' }[s];
  const sub = { who: '솔 사이와 차 뒤를 봐요', free: '전원을 내려요. 소매를 자르고 팔은 당기지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '열쇠는 들어가는 분이 가져요', clear: '물이 더 나오게 하려고 켜지 않아요. 호스가 말려 들어가요', shop: '켜진 세차기 안에는 아무도 없어야 해요', count: '사람, 호스, 도구를 세요. 잠근 분이 풀어요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'free' ? '기계에 끼었다고 말해요. 잡아당기지 않아요' : '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '한 번 더 보고 소리 내어 말한 다음 켜요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ free: '몸이 낌', ready1: '잠그는 중', set1: '다 잠금', clear: '안에서 일하는 중', shop: '들어가지 않음', count: '남은 것 보기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', trap: '끼어서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="세차기 안에 들어가기" say={say} sub={sub} big={s === 'who' || s === 'free' || s === 'shop' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ who: '안에 사람이 있는 세차기', free: '솔에 낀 분을 위해 멈춤을 누르는 중', ready: `세차기 전원에 단 자물쇠. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, clear: '잠근 세차기 안에서 일하는 중', shop: '세차기를 쓰지 않음', count: '세차기 안에 호스가 있음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '세차기가 비어 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'who' || s === 'free' || s === 'ready' || s === 'clear' || s === 'shop' || s === 'count' || s === 'end') && <><D w={7} d="M30 184V40H240V184" /><D k="go" w={7} d="M66 56V168M46 70H86M46 94H86M46 118H86M46 142H86M204 56V168M184 70H224M184 94H224M184 118H224M184 142H224" /></>}
        {s === 'who' && <><Guy x={135} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'free' && <><Guy x={110} y={184} k="off" /><Dot x={290} y={100} r={26} k="bad" w={9} /><D k="bad" w={8} d="M278 100H302" /><Guy x={350} y={184} /></>}
        {s === 'ready' && <><D k="go" w={7} d="M262 130H298V160H262ZM270 130V118Q280 104 290 118V130" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'clear' && <><Guy x={135} y={184} /><D k="go" w={7} d="M262 130H298V160H262ZM270 130V118Q280 104 290 118V130" /></>}
        {s === 'shop' && <Cross x={310} y={90} />}
        {s === 'count' && <><D k="go" w={6} d="M104 178H166" /><T x={340} y={100}>?</T></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'who' && <><Btn onClick={() => go({ step: 'free', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'free' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>멈췄어요. 전화해요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'clear', again: false })}>들어갈게요</Btn><Btn onClick={() => go({ step: 'who' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'count' })}>안의 일을 마쳤어요</Btn><Btn onClick={() => go({ step: 'shop' })}>켜야 고칠 수 있어요</Btn><Btn onClick={() => go({ step: v.again ? 'count' : 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'shop' && <><Btn main onClick={() => go(start)}>회사가 고쳤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'clear' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'count' && <><Btn onClick={() => go({ step: 'clear', again: true })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'who' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'who', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'who', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 들어가기</Btn><Btn onClick={() => go({ step: 'count' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 세제가 튐 ── */

const ACI = ['불산이 들었는지 통을 읽었어요', '두꺼운 긴 장갑, 고글, 장화를 했어요', '흐르는 물이 바로 옆에 있어요', '다른 통에 옮겨 담지 않았어요'];

/** 젖은 옷을 벗고 정한 시간만큼 씻은 다음, 안 아파도 병원에 간다. */
export function AcidSplash({ thumb = false, most = 15, number = '119', checks: own = ACI }: P & { /** 병원에 가기 전에 씻을 분 */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'use' | 'rinse' | 'go' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', minutes: 0, back: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, use: { step: 'use' }, rinse: { step: 'rinse', minutes: 5, back: 'use' }, due: { step: 'rinse', minutes: 15, back: 'use' }, go: { step: 'go', minutes: 15, back: 'use' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'rinse', back: 'use' }, press: { step: 'press', before: 'rinse', back: 'use' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '열기 전에 해요' : '써도 돼요', use: '휠을 물로 많이 헹궈요', rinse: v.minutes >= most ? '이제 병원에 가요' : '젖은 옷을 벗고 흐르는 물로 씻어요', go: '안 아파도 지금 병원에 가요', rest: '이 통은 더 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '잠기는 데에 둬요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '긴 솔로 발라요. 위로 뿌리지 않아요', use: '장갑은 벗기 전에 헹궈요', rinse: v.minutes >= most ? '칼슘 젤이 있으면 발라요' : '안 아파도 계속 씻어요', go: '통에 적힌 것을 찍어 가요. 하루 뒤에 아플 수 있어요', rest: '파는 데에 불산이 없는 것을 물어봐요', still: '산성 세제라고 말하고 통을 읽어 줘요. 계속 씻어요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '밤에라도 아프면 응급실에 가요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', use: '바르는 중', rinse: '씻는 중', due: '다 씻음', go: '병원으로', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="씻는 차례는 인터넷이 없어도 보여요." over="강한 휠 세제" say={say} sub={sub} big={s === 'rinse' || s === 'go' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `경고가 붙은 통. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, use: '휠을 닦는 중', rinse: `${most}분 가운데 ${v.minutes}분 씻음`, go: '두 분이 병원으로 가는 중', rest: '통을 치워 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'go' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'use' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M60 184V100L76 84V62H104V84L120 100V184Z" /><D k="bad" w={6} d="M90 108L74 138H106Z" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'use' && <><D k="sheet" w={6} d="M170 160V96H300V160Z" /><Dot x={236} y={128} r={26} k="line" w={7} /><Dot x={236} y={128} r={8} k="line" w={6} /><Guy x={340} y={184} /></>}
        {s === 'rinse' && <><D k="sheet" w={6} d="M40 60H130V76H56V60Z" /><D k="go" w={7} d="M116 84V104M116 116V136M104 90V110M128 90V110" /><D k="bad" w={8} d="M90 150H150" /><Guy x={240} y={184} k="off" /><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'go' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'use' })}>쓸게요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸에 튀었어요</Btn></>}
      {s === 'use' && <><Btn main onClick={() => go({ step: 'end' })}>헹구고 뚜껑을 닫았어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸에 튀었어요</Btn></>}
      {s === 'rinse' && <><Count name="지난 분" n={v.minutes} max={most * 3} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'go' })}>다 씻었어요. 갈게요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>눈이나 입에 들어갔거나 숨이 차요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'go' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>눈이나 입에 들어갔거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'rinse' })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다른 것으로 바꿨어요. 처음부터</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸에 튀었어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 차</Btn><Btn onClick={() => go({ step: 'use' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'rinse', back: s, minutes: 0 })}>몸에 튀었어요</Btn></>}
    </Page>
  );
}

/* ── 섞인 세제의 가스 ── */

const FUM = ['문을 열고 환풍기를 켰어요', '이름을 읽었어요. 락스와 산성을 떼어 놨어요', '바닥과 배수구를 물로 헹궜어요', '통과 솔을 따로 써요'];

/** 두 세제를 같은 바닥에 쓰지 않는다. 코나 눈이 매우면 모두 나간다. */
export function FumeOut({ thumb = false, number = '119', checks: own = FUM }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'pour' | 'gas' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; before: Step; out: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'ready', before: 'ready', out: 'ready', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, pour: { step: 'pour' }, gas: { step: 'gas', out: 'pour' }, out1: { step: 'gas', out: 'pour', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'gas', out: 'pour' }, press: { step: 'press', before: 'gas', out: 'pour' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '붓기 전에 해요' : '한 가지만 부어요', pour: '다음 것 전에 모두 헹궈요', gas: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '바람이 다 빠질 때까지 일하지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '통을 서로 떨어뜨려 둬요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '다른 것은 바닥을 헹군 다음에 써요', pour: '배수구로 간 것끼리도 만나요', gas: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '몇 시간 뒤에 기침이 나도 병원에 가요', still: '어떤 세제가 섞였는지 말해요. 밖에서 쉬게 하고 젖은 옷을 벗겨요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '남은 것을 한데 모으지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', pour: '붓는 중', gas: '모두 나옴', out1: '소방대 기다리기', rest: '바람 쐬는 중', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="바닥에 쓰는 세제" say={say} sub={sub} big={s === 'gas' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `세제 두 통. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, pour: '젖은 바닥에 세제를 붓는 중', gas: '밖에 나온 세 분', rest: '세제 위에 가스가 있음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'pour' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M60 184V100L76 84V62H104V84L120 100V184Z" /><D k="bad" w={6} d="M90 108L74 138H106Z" /></>}
        {s === 'ready' && <><D k="sheet" w={6} d="M170 184V104L184 90V70H206V90L220 104V184Z" /><Dot x={195} y={138} r={12} k="go" w={6} /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'pour' && <><D k="go" w={6} d="M30 168Q50 156 70 168Q90 180 110 168Q130 156 150 168Q170 180 190 168" /><Guy x={300} y={184} /></>}
        {s === 'gas' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <><D k="bad" w={6} d="M150 110Q136 92 154 80Q160 58 184 68Q206 56 214 78Q234 88 218 108Q190 122 150 110M166 92H204" /><Cross x={310} y={90} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'pour' })}>부을게요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>코나 눈이 매워요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'pour' && <><Btn main onClick={() => go({ step: 'end' })}>다 헹궜어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>코나 눈이 매워요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : v.out, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 빠졌어요. 처음부터</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>코나 눈이 매워요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'gas' ? 'gas' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'gas' ? 'gas' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음에 또</Btn><Btn onClick={() => go({ step: 'pour' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>코나 눈이 매워요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 젖은 바닥의 전기 ── */

const WET = ['전선이 벗겨진 데가 없어요', '시험 단추를 누르면 차단기가 내려가요', '이은 데가 바닥에서 떨어져 물이 안 튀어요', '고무장화를 신고 손이 말랐어요'];

/** 찌릿했거나 차단기가 내려갔으면 전기 기사가 볼 때까지 올리지 않는다. */
export function WetTrip({ thumb = false, number = '119', checks: own = WET }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'feel' | 'off' | 'ready' | 'run' | 'shock' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; told: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'feel', back: 'feel', prev: 'feel', before: 'feel', told: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ off: { step: 'off' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, run: { step: 'run' }, shock: { step: 'shock', back: 'run' }, told: { step: 'shock', back: 'run', told: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'shock', back: 'run' }, press: { step: 'press', before: 'shock', back: 'run' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { feel: '찌릿했거나 차단기가 내려갔나요?', off: '젖은 데서 나와 차단기를 내려요', ready: left > 0 ? '꽂기 전에 해요' : '꽂아도 돼요', run: '청소기와 콘센트에 물을 쏘지 않아요', shock: v.told ? '전기를 내릴 때까지 만지지 않아요' : '만지지 말고 전기부터 내려요', rest: '다시 올리지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '전선을 말려서 걸어 둬요' }[s];
  const sub = { feel: '약하게 찌릿해도 그런 것으로 봐요', off: '마른 손으로 해요. 기계와 플러그는 만지지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '마른 손으로 플러그를 잡아요', run: '바닥을 씻기 전에 플러그를 빼요', shock: v.told ? '다른 분도 못 오게 하고, 선 자리에서 말을 걸어요' : `못 내리면 떨어져서 ${number}에 전화해요. 다른 분도 못 오게 해요`, rest: '차단기에 쪽지를 걸고 전기 기사를 불러요', still: '감전이라고 말해요. 멀쩡해 보여도 병원에 가요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음 달에도 시험 단추를 눌러 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ off: '차단기 내리기', ready1: '보는 중', set1: '모두 봄', run: '쓰는 중', shock: '감전됨', told: '못 내려서 전화함', rest: '다시 올리지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="젖은 바닥의 전기" say={say} sub={sub} big={s === 'off' || s === 'shock' || s === 'still' || s === 'press'} h={196}
      label={{ feel: '젖은 바닥 위의 콘센트', off: '차단기를 내리는 중', ready: `아직 안 꽂은 콘센트. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, run: '젖은 바닥 옆에서 기계를 쓰는 중', shock: '감전된 분을 위해 전기를 내리는 중', rest: '전기를 내려 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'feel' || s === 'off' || s === 'ready' || s === 'run' || s === 'shock' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M60 50H150V130H60Z" /><Dot x={90} y={90} r={7} k="line" w={6} /><Dot x={120} y={90} r={7} k="line" w={6} /></>}
        {s === 'feel' && <><D k="bad" w={8} d="M206 46L186 84H208L192 124" /><D k="go" w={6} d="M30 168Q50 156 70 168Q90 180 110 168Q130 156 150 168Q170 180 190 168" /><T x={340} y={100}>?</T></>}
        {s === 'off' && <><D k="bad" w={8} d="M206 46L186 84H208L192 124" /><D k="sheet" w={6} d="M270 60H330V140H270Z" /><D k="bad" w={9} d="M300 84V116" /><Guy x={374} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'run' && <><D k="go" w={6} d="M30 168Q50 156 70 168Q90 180 110 168Q130 156 150 168Q170 180 190 168" /><D k="go" w={7} d="M262 104H330M312 86L330 104L312 122" /><Guy x={370} y={184} /></>}
        {s === 'shock' && <><D k="bad" w={8} d="M206 46L186 84H208L192 124" /><Guy x={230} y={184} k="off" /><D k="sheet" w={6} d="M290 60H340V130H290Z" /><D k="bad" w={9} d="M315 80V110" /><Guy x={376} y={184} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'feel' && <><Btn onClick={() => go({ step: 'off', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'off' && <><Btn main onClick={() => go({ step: 'rest' })}>내렸어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'run' })}>꽂을게요</Btn><Btn onClick={() => go({ step: 'feel' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>찌릿하거나 차단기가 내려갔어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'end' })}>플러그를 뺐어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>찌릿하거나 차단기가 내려갔어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'shock' && <>{!v.told && <Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>전기를 내렸어요. 전화해요</Btn>}{!v.told && <Btn onClick={() => go({ step: 'shock', told: true })}>못 내려요. 전화해요</Btn>}{v.told && <Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>내렸어요</Btn>}{v.told && <Btn onClick={() => go({ step: 'rest' })}>구조대에 맡겼어요</Btn>}<Btn onClick={() => go({ step: v.told ? 'shock' : v.back, told: false })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>전기 기사가 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>찌릿하거나 차단기가 내려갔어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음에 또</Btn><Btn onClick={() => go({ step: 'run' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'off', prev: s })}>찌릿하거나 차단기가 내려갔어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 차가 튀어 나감 ── */

const LEA = ['기어, 브레이크, 끄는 법을 알아요', '발이 브레이크에 있는 것을 눈으로 봤어요', '켠 다음 엔진 소리가 잦아들었어요', '앞차가 나갔어요'];

/** 차 앞뒤에 아무도 없을 때 뺀다. 튀어 나가면 시동부터 끄고 그 차는 몰지 않는다. */
export function CarLeap({ thumb = false, number = '119', checks: own = LEA }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'near' | 'clear' | 'ready' | 'out' | 'halt' | 'wild' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; hit: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'near', back: 'near', prev: 'near', before: 'near', hit: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ clear: { step: 'clear' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, out: { step: 'out' }, halt: { step: 'halt' }, wild: { step: 'wild', prev: 'out' }, rest: { step: 'rest', prev: 'out' }, bleed: { step: 'bleed', back: 'out' }, hosp: { step: 'hosp', back: 'out' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'out', before: 'bleed' }, press: { step: 'press', back: 'out', before: 'bleed' }, hit: { step: 'still', on: [`${number}에 전화했어요`], before: 'wild', prev: 'out' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { near: '차 앞이나 뒤에 사람이 있나요?', clear: '옆으로 비키게 해요', ready: left > 0 ? '움직이기 전에 해요' : '빼도 돼요', out: '걷는 만큼 천천히 가요', halt: '브레이크를 밟고 P에 놔요', wild: '시동을 끄고 브레이크를 세게 밟아요', rest: '이 차는 아무도 몰지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '세우고 열쇠를 돌려줘요' }[s];
  const sub = { near: '물기 닦는 분과 기다리는 손님을 봐요', clear: '차와 차 사이나 벽 쪽에는 서지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '경적을 한 번 울리고 발을 천천히 떼요', out: '누가 오면 멈춰요. 두 발로 밟지 않아요', halt: '다시 옆으로 비킬 때까지 기다려요', wild: '다른 분은 옆으로 비켜요. 차를 붙잡지 않아요', rest: '차 주인에게 말하고 견인을 불러요. 본 것을 적어요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : '차에 치였다고 말해요. 움직이지 않고 시동을 꺼요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '브레이크가 젖었을 수 있어요. 천천히 밟아 보라고 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ clear: '비키게 하기', ready1: '보는 중', set1: '모두 봄', out: '빼는 중', halt: '사람이 들어옴', wild: '차가 튀어 나감', rest: '움직이지 않음', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', hit: '치여서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="차 빼기" say={say} sub={sub} big={s === 'clear' || s === 'halt' || s === 'wild' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ near: '차 앞에 사람이 있음', clear: '차에서 비켜서는 중', ready: `아직 안 움직이는 차. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, out: '차가 천천히 나가는 중', halt: '사람이 있어 차를 멈춤', wild: '차가 혼자 앞으로 나감', rest: '차를 그대로 둠', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '차를 뺐음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'near' || s === 'clear' || s === 'ready' || s === 'out' || s === 'halt' || s === 'wild' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M24 160V126L56 120L78 88H144L172 120L208 128V160Z" /><Dot x={64} y={164} r={16} k="line" w={7} /><Dot x={172} y={164} r={16} k="line" w={7} /></>}
        {s === 'near' && <><Guy x={250} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'clear' && <><Guy x={300} y={184} k="off" /><D k="go" w={7} d="M330 150H384M366 132L384 150L366 168" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'out' && <><D k="go" w={7} d="M230 140H300M282 122L300 140L282 158" /><Guy x={360} y={184} /></>}
        {s === 'halt' && <><Guy x={250} y={184} k="off" /><Dot x={340} y={90} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 90H352" /></>}
        {s === 'wild' && <><D k="bad" w={8} d="M226 140H320M300 120L320 140L300 160" /><D k="bad" w={6} d="M20 100H44M12 82H52" /><Guy x={374} y={184} k="off" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'near' && <><Btn onClick={() => go({ step: 'clear' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'wild', prev: s })}>차가 혼자 튀어 나가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'near' })}>비켰어요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'wild', prev: s })}>차가 혼자 튀어 나가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'out' })}>뺄게요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'wild', prev: s })}>차가 혼자 튀어 나가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'out' && <><Btn main onClick={() => go({ step: 'end' })}>뺐어요</Btn><Btn onClick={() => go({ step: 'halt' })}>사람이 들어왔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wild', prev: s })}>차가 혼자 튀어 나가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'out' })}>나갔어요. 이어서 해요</Btn><Btn onClick={() => go({ step: 'out' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wild', prev: s })}>차가 혼자 튀어 나가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'wild' && <><Btn main onClick={() => go({ step: 'rest', hit: false })}>멈췄어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>견인했어요. 처음부터</Btn>{!v.hit && <Btn onClick={() => go({ step: 'wild' })}>잘못 눌렀어요</Btn>}<Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'wild' ? 'rest' : v.back === 'rest' ? 'rest' : 'near', hit: true })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'wild' ? 'rest' : v.back === 'rest' ? 'rest' : v.before === 'bleed' ? 'near' : v.before === 'hosp' ? 'near' : 'rest', faint: false, on: [], hit: true })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'wild' ? 'rest' : v.back === 'rest' ? 'rest' : v.before === 'bleed' ? 'near' : v.before === 'hosp' ? 'near' : 'rest', faint: false, on: [], hit: true })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 차</Btn><Btn onClick={() => go({ step: 'out' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wild', prev: s })}>차가 혼자 튀어 나가요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>치이거나 차에 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 언 바닥 ── */

const ICE = ['길을 막고 다른 길을 열었어요', '물을 쓸어 내고 더 뿌리지 않아요', '소금이나 모래를 뿌렸어요', '알림판을 세우고 불을 켰어요'];

/** 얼 만큼 추우면 막고 쓸고 소금을 뿌린 다음 다시 본다. */
export function FloorIce({ thumb = false, most = 20, number = '119', checks: own = ICE }: P & { /** 소금을 뿌리고 기다릴 분 */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'cold' | 'close' | 'wait' | 'look' | 'fell' | 'sit' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; before: Step; came: Step; faint: boolean; on: string[] };
  const start: V = { step: 'cold', minutes: 0, back: 'cold', prev: 'cold', before: 'cold', came: 'cold', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ close1: { step: 'close', on: own.slice(0, 2) }, set1: { step: 'close', on: own.slice(0, 4) }, wait: { step: 'wait', minutes: 5 }, due: { step: 'wait', minutes: 20 }, look: { step: 'look', minutes: 20 }, fell: { step: 'fell', back: 'wait' }, sit: { step: 'sit', back: 'wait' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'fell', back: 'wait' }, press: { step: 'press', before: 'fell', back: 'wait' }, warm: { step: 'end', prev: 'cold' }, end: { step: 'end', prev: 'look' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { cold: '0도 가까이 춥거나 얼음이 있나요?', close: left > 0 ? '막고 소금을 뿌려요' : '이제 기다려요', wait: v.minutes >= most ? '다시 가서 봐요' : '아직 아무도 지나가지 않아요', look: '아직 미끄럽거나 하얀가요?', fell: '머리를 부딪혔거나 많이 아프거나 못 일어나요?', sit: '따뜻한 데에 앉아 쉬어요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: v.prev === 'cold' ? '지금은 얼지 않았어요' : '다시 열어도 돼요' }[s];
  const sub = { cold: '그늘, 배수구, 나가는 길을 봐요', close: left > 0 ? `${left}가지 남았어요` : '소금이 녹이는 데 시간이 걸려요', wait: v.minutes >= most ? '시간이 지났다고 다 녹은 것은 아니에요' : '뜨거운 물을 붓지 않아요. 다시 얼어요', look: '무엇을 잡고 한 발로 밟아 봐요', fell: '일으키기 전에 물어봐요. 목, 허리, 엉덩이도요', sit: '오늘은 곁에 누가 있어요. 집에서 볼 것을 말해 줘요', still: '넘어졌다고 말해요. 덮어 주고 목을 움직이지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: v.prev === 'cold' ? '저녁과 이른 아침에 다시 봐요' : '알림판은 치워요. 그래야 다음에 믿어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ close1: '막는 중', set1: '막고 뿌림', wait: '기다리는 중', due: '다 기다림', look: '다시 보기', fell: '넘어진 분', sit: '앉아서 쉼', still: '전화함', press: '숨을 안 쉼', warm: '안 추움', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="언 바닥" say={say} sub={sub} big={s === 'close' || s === 'fell' || s === 'sit' || s === 'still' || s === 'press'} h={196}
      label={{ cold: '얼었을 수 있는 바닥', close: `언 바닥에 세운 고깔. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, wait: `소금을 뿌리고 ${most}분 가운데 ${v.minutes}분 지남`, look: '바닥을 다시 봄', fell: '누운 분에게 묻는 중', sit: '의자에 앉아 쉬는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '바닥을 봤음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'cold' || s === 'close' || s === 'wait' || s === 'look') && <><D k="go" w={6} d="M30 176H230" /><D k="go" w={6} d="M120 56V136M86 76L154 116M154 76L86 116" /></>}
        {(s === 'cold' || s === 'look') && <T x={340} y={100}>?</T>}
        {s === 'close' && <><D k="bad" w={7} d="M262 184L282 120L302 184M268 160H296" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'wait' && <><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'fell' && <><Lie x={130} y={160} /><Guy x={260} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'sit' && <><D w={7} d="M90 184V140H170V184" /><Guy x={130} y={142} k="off" /><Guy x={240} y={184} /></>}
        {s === 'end' && <><Guy x={110} y={184} /><D k="go" w={7} d="M150 140H220M202 122L220 140L202 158" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'cold' && <><Btn onClick={() => go({ step: 'close', on: [], came: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end', prev: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'fell', back: s })}>넘어진 분이 있어요</Btn></>}
      {s === 'close' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'wait', minutes: 0 })}>다 했어요</Btn><Btn onClick={() => go({ step: v.came, came: 'cold' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fell', back: s })}>넘어진 분이 있어요</Btn></>}
      {s === 'wait' && <><Count name="지난 분" n={v.minutes} max={most * 3} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'look' })}>보러 갈게요</Btn><Btn onClick={() => go({ step: 'close' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fell', back: s })}>넘어진 분이 있어요</Btn></>}
      {s === 'look' && <><Btn onClick={() => go({ step: 'close', on: [], came: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end', prev: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'fell', back: s })}>넘어진 분이 있어요</Btn></>}
      {s === 'fell' && <><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'sit' })}>아니에요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'sit' && <><Btn main onClick={() => go({ step: 'close', on: [], came: s })}>나아졌어요. 그 자리를 막을게요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>토하거나 졸리거나 더 아파요</Btn><Btn onClick={() => go({ step: 'fell' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'close', faint: false, on: [], came: s })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'close', faint: false, on: [], came: s })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다시 보기</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fell', back: s })}>넘어진 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 전기차 씻기 ── */

const EVW = ['충전선을 빼고 뚜껑을 닫았어요', '앞 덮개를 닫고 안에 물을 안 뿌려요', '차 밑에 고압으로 안 쏴요', '차를 끄고 P에 놨어요'];

/** 경고등, 밑을 부딪힘, 새는 것이 있으면 씻지 않고 밖에 따로 세운다. */
export function EvWash({ thumb = false, far = 30, number = '119', checks: own = EVW }: P & { /** 세차총과 차 사이에 두는 거리(cm) */ far?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'warn' | 'keep' | 'ready' | 'wash' | 'gas' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; prev: Step; before: Step; came: Step; out: Step; late: boolean; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'warn', prev: 'warn', before: 'warn', came: 'warn', out: 'warn', late: false, faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ keep: { step: 'keep' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, wash: { step: 'wash' }, gas: { step: 'gas', out: 'wash' }, out1: { step: 'gas', out: 'wash', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'gas', out: 'wash' }, press: { step: 'press', before: 'gas', out: 'wash' }, kept: { step: 'end', prev: 'keep' }, end: { step: 'end', prev: 'wash' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { warn: '경고등, 밑을 부딪힘, 새는 것이 있나요?', keep: '씻지 않고 밖에 따로 세워요', ready: left > 0 ? '씻기 전에 해요' : '씻어도 돼요', wash: '위에서 아래로 씻어요', gas: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '이 차에서 멀리 있어요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: v.prev === 'keep' ? '만든 회사를 기다려요' : '브레이크를 천천히 밟아 보게 해요' }[s];
  const sub = { warn: '물에 잠겼거나 부딪힌 적이 있는지 물어봐요', keep: '차와 벽에서 멀리 세워요. 만든 회사에 전화하게 해요', ready: left > 0 ? `${left}가지 남았어요` : '한 데만 쏘지 말고 움직여요', wash: `${far}cm 떨어져요. 카메라, 유리 가장자리, 충전 뚜껑은 피해요`, gas: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '나중에 다시 탈 수 있어요. 어디로 옮길지 소방대가 정해요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: v.prev === 'keep' ? '가끔 멀리서 봐요' : '충전하기 전에 뚜껑의 물을 닦아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ keep: '씻지 않음', ready1: '보는 중', set1: '모두 봄', wash: '씻는 중', gas: '모두 나옴', out1: '소방대 기다리기', rest: '가까이 안 감', still: '전화함', press: '숨을 안 쉼', kept: '따로 세움', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="전기차 씻기" say={say} sub={sub} big={s === 'keep' || s === 'gas' || s === 'still' || s === 'press'} h={196}
      label={{ warn: '살펴볼 전기차', keep: '차를 따로 세워 둠', ready: `전기차. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, wash: '전기차를 씻는 중', gas: '밖에 나온 세 분', rest: '차를 그대로 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'warn' || s === 'keep' || s === 'ready' || s === 'wash' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M24 160V126L56 120L78 88H144L172 120L208 128V160Z" /><Dot x={64} y={164} r={16} k="line" w={7} /><Dot x={172} y={164} r={16} k="line" w={7} /><D k="go" w={6} d="M118 98L100 126H120L106 150" /></>}
        {s === 'warn' && <T x={340} y={100}>?</T>}
        {s === 'keep' && <><D k="go" w={7} d="M226 184V120M226 128H300M300 184V120" /><Guy x={350} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'wash' && <><D k="go" w={5} d="M290 96L226 84M290 96L222 104M290 96L226 124" /><D w={7} d="M290 96H320" /><Guy x={350} y={184} /></>}
        {s === 'gas' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'warn' && <><Btn onClick={() => go({ step: 'keep', came: s, late: false })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기, 쉭 소리, 단내가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'keep' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>따로 세웠어요</Btn>{!v.late && <Btn onClick={() => go({ step: v.came })}>잘못 봤어요</Btn>}{v.late && <Btn onClick={() => go({ step: 'end', prev: 'wash', late: false })}>잘못 봤어요</Btn>}<Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기, 쉭 소리, 단내가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'wash' })}>씻을게요</Btn><Btn onClick={() => go({ step: 'warn' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기, 쉭 소리, 단내가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'wash' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>다 헹궜어요</Btn><Btn onClick={() => go({ step: 'keep', came: s, late: false })}>경고등이 켜졌어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기, 쉭 소리, 단내가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : v.out, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>옮겨 갔어요. 처음부터</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기, 쉭 소리, 단내가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'gas' ? 'gas' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'gas' ? 'gas' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 차</Btn>{v.prev === 'wash' && <Btn onClick={() => go({ step: 'keep', late: true })}>경고등이 켜졌어요</Btn>}<Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기, 쉭 소리, 단내가 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 들이마신 분이 있어요</Btn></>}
    </Page>
  );
}

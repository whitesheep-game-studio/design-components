import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 조경·나무 손질 여덟 종(WSDS 1.97.0). 나무를 베고 다듬는 분이 밖에서 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 깔렸다는 단추는 챙기는 중에도 누를 수 있다.
 * 시간·거리와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 톱이 튐 ── */

const KIC = ['체인 브레이크를 걸면 체인이 멈춰요', '체인이 잘 들고 늘어지지 않았어요', '안전모, 얼굴 가리개, 다리 보호대, 안전화를 했어요', '톱 둘레에 아무도 없어요'];

/** 켜기 전에 톱을 보고, 톱 끝 위쪽을 나무에 대지 않는다. 튀었으면 끄고 안 아파도 몸부터 본다. */
export function SawKick({ thumb = false, number = '119', checks: own = KIC }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'run' | 'pinch' | 'stop' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', prev: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, run: { step: 'run' }, pinch: { step: 'pinch' }, stop: { step: 'stop', prev: 'run' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'run' }, hosp: { step: 'hosp', back: 'run' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'run', before: 'bleed' }, press: { step: 'press', back: 'run', before: 'bleed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '켜기 전에 해요' : '켜도 돼요', run: '톱 끝 위쪽이 나무에 닿지 않게 해요', pinch: '끄고, 잡아당기지 않아요', stop: '끄고 몸부터 봐요', rest: '아직 이 톱을 쓰지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '식은 다음 기름을 넣어요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '땅에 놓고 체인 브레이크를 건 채 켜요', run: '두 손으로, 어깨보다 낮게. 걸을 때는 브레이크를 걸어요', pinch: '쐐기로 벌려요. 나무가 움직이면 물러나요', stop: '안 아파도 얼굴, 목, 다리를 봐요', rest: '브레이크, 체인, 톱 끝이 닿은 데를 봐요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '기름 넣은 데서 몇 걸음 떨어져서 켜요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', run: '자르는 중', pinch: '톱이 끼임', stop: '톱이 튐', rest: '쓰지 않음', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="톱이 튐" say={say} sub={sub} big={s === 'pinch' || s === 'stop' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `꺼진 기계톱. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, run: '톱으로 나무를 자르는 중', pinch: '톱이 나무에 끼어 있음', stop: '톱이 위로 튄 모습', rest: '톱을 그대로 둠', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'run' || s === 'pinch' || s === 'stop' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M36 108H104V156H36Z" /><D w={7} d="M44 108V86H92V108" /><D k="sheet" w={6} d="M104 120H200Q214 132 200 144H104Z" /><D k="go" w={5} d="M118 112V118M138 112V118M158 112V118M178 112V118" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'run' && <><D w={12} d="M244 184V60" /><Guy x={340} y={184} /></>}
        {s === 'pinch' && <><D w={14} d="M190 184V150M190 112V60" /><D k="go" w={6} d="M216 132L276 114V150Z" /></>}
        {s === 'stop' && <><D k="bad" w={8} d="M214 104Q236 74 212 48M196 60L212 46L226 62" /><Guy x={310} y={184} k="off" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'run' })}>켤게요</Btn><Btn onClick={() => go({ step: 'stop', prev: s })}>톱이 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'end' })}>톱을 껐어요</Btn><Btn onClick={() => go({ step: 'pinch' })}>톱이 끼었어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'stop', prev: s })}>톱이 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pinch' && <><Btn main onClick={() => go({ step: 'run' })}>빠졌어요. 다시 해요</Btn><Btn onClick={() => go({ step: 'run' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'stop', prev: s })}>톱이 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'rest' })}>다친 데가 없어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'stop', prev: s })}>톱이 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 자르기</Btn><Btn onClick={() => go({ step: 'run' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'stop', prev: s })}>톱이 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 나무 베기 ── */

const FAL = ['뒤쪽 비스듬히 비켜설 길을 치웠어요', '썩은 데, 죽은 가지, 기운 쪽을 봤어요', '전깃줄이 없고 바람이 세지 않아요', '서로 신호를 정했어요'];

/** 나무 키의 두 배 안에 사람이 없고 비켜설 길이 있을 때만 벤다. 갈라지면 톱을 두고 비킨다. */
export function TreeFall({ thumb = false, number = '119', checks: own = FAL }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'near' | 'clear' | 'ready' | 'cut' | 'halt' | 'crack' | 'hung' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; came: Step; before: Step; hit: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'near', back: 'near', prev: 'near', came: 'near', before: 'near', hit: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ clear: { step: 'clear' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, cut: { step: 'cut' }, halt: { step: 'halt' }, crack: { step: 'crack', came: 'cut' }, hung: { step: 'hung' }, rest: { step: 'rest', came: 'cut', prev: 'crack' }, bleed: { step: 'bleed', back: 'cut' }, hosp: { step: 'hosp', back: 'cut' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'cut', before: 'bleed' }, press: { step: 'press', back: 'cut', before: 'bleed' }, under: { step: 'still', on: [`${number}에 전화했어요`], before: 'cut' }, end: { step: 'end', prev: 'cut' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { near: '나무 키의 두 배 안에 사람이 있나요?', clear: '내보내고 길을 막아요', ready: left > 0 ? '베기 전에 해요' : '베어도 돼요', cut: '넘어가기 시작하면 비켜서요', halt: '톱을 멈추고 내보내요', crack: '톱을 두고 비켜서요', hung: '아래로 가지 않아요', rest: '이 나무에 가까이 가지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '다가가기 전에 위를 봐요' }[s];
  const sub = { near: '길과 나무 뒤도 봐요', clear: '나무가 넘어갈 때까지 한 분이 지켜요', ready: left > 0 ? `${left}가지 남았어요` : '시작한다고 크게 말해요', cut: '다 자르지 말고 조금 남겨요. 톱은 두고 가도 돼요', halt: '반쯤 벤 나무를 두고 가지 않아요', crack: '나무를 보면서 비스듬히 뒤로요. 다른 분도 부르세요', hung: '받친 나무를 베지 않아요. 멀리서 기계로 당겨요', rest: '막아 두고 기계를 불러요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : '나무에 깔렸다고 말해요. 구조대 없이 굴리지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '꺾인 가지가 위에 남을 수 있어요. 나무가 구를 수 있어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ clear: '내보내기', ready1: '보는 중', set1: '모두 봄', cut: '베는 중', halt: '사람이 들어옴', crack: '나무가 갈라짐', hung: '나무가 걸림', rest: '가까이 안 감', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', under: '깔려서 전화함', end: '넘어감' }} off="전화는 인터넷이 없어도 돼요." over="나무 베기" say={say} sub={sub} big={s === 'clear' || s === 'halt' || s === 'crack' || s === 'hung' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ near: '나무 가까이에 사람이 있음', clear: '나무에서 멀어지는 중', ready: `나무와 비켜설 길. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, cut: '나무를 베는 중', halt: '들어온 분을 멈춰 세우는 중', crack: '갈라지며 기운 나무. 비켜서는 중', hung: '나무가 다른 나무에 걸려 있음', rest: '나무 둘레를 막아 둠', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '나무가 땅에 누워 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'near' || s === 'clear' || s === 'ready' || s === 'cut' || s === 'halt') && <><D w={12} d="M100 184V104" /><D k="sheet" w={6} d="M56 96Q38 64 72 48Q100 20 128 48Q162 64 144 96Z" /></>}
        {s === 'crack' && <><D w={12} d="M60 184L134 96" /><D k="sheet" w={6} d="M116 94Q98 62 132 46Q160 18 188 46Q222 62 204 94Z" /></>}
        {(s === 'hung' || s === 'rest') && <><D w={10} d="M210 184V92" /><D k="sheet" w={6} d="M170 88Q152 56 186 40Q214 12 242 40Q276 56 258 88Z" /><D w={12} d="M44 184L176 78" /></>}
        {s === 'near' && <><Guy x={240} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'clear' && <><Guy x={290} y={184} k="off" /><D k="go" w={7} d="M320 150H376M358 132L376 150L358 168" /></>}
        {s === 'ready' && <><D k="go" w={6} d="M150 176L236 140M214 138L238 140L226 160" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'cut' && <><D k="bad" w={7} d="M84 150H116" /><Guy x={190} y={184} /></>}
        {s === 'halt' && <><Guy x={250} y={184} k="off" /><Dot x={340} y={90} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 90H352" /></>}
        {s === 'crack' && <><D k="bad" w={7} d="M66 168L86 152L76 176" /><D k="go" w={7} d="M270 150H336M318 132L336 150L318 168" /><Guy x={378} y={184} /></>}
        {s === 'hung' && <Guy x={340} y={184} />}
        {s === 'rest' && <Cross x={340} y={90} />}
        {s === 'end' && <><D w={12} d="M24 170H176" /><D k="sheet" w={6} d="M170 182Q152 150 186 134Q214 106 242 134Q276 150 258 182Z" /><Done x={318} y={90} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'near' && <><Btn onClick={() => go({ step: 'clear' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'crack', came: s })}>갈라지거나 다른 데로 기울어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'near' })}>나갔어요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'crack', came: s })}>갈라지거나 다른 데로 기울어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'cut' })}>벨게요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'crack', came: s })}>갈라지거나 다른 데로 기울어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'cut' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>넘어갔어요</Btn><Btn onClick={() => go({ step: 'halt' })}>사람이 들어왔어요</Btn><Btn onClick={() => go({ step: 'hung' })}>다른 나무에 걸렸어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'crack', came: s })}>갈라지거나 다른 데로 기울어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'cut' })}>나갔어요. 다시 해요</Btn><Btn onClick={() => go({ step: 'cut' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'crack', came: s })}>갈라지거나 다른 데로 기울어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'crack' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>저절로 넘어갔어요</Btn><Btn onClick={() => go({ step: 'rest', prev: s, hit: false })}>아직 서 있거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'hung' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>기계로 내렸어요</Btn><Btn onClick={() => go({ step: 'rest', prev: s, hit: false })}>아직 서 있거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'cut' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'crack', came: s })}>갈라지거나 다른 데로 기울어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>내렸어요. 처음부터</Btn>{!v.hit && <Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn>}<Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'cut' ? 'rest' : v.back === 'halt' ? 'rest' : v.back === 'crack' ? 'rest' : v.back === 'hung' ? 'rest' : v.back === 'rest' ? 'rest' : 'near', hit: true })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'cut' ? 'rest' : v.back === 'halt' ? 'rest' : v.back === 'crack' ? 'rest' : v.back === 'hung' ? 'rest' : v.back === 'rest' ? 'rest' : v.before === 'bleed' ? 'near' : v.before === 'hosp' ? 'near' : 'rest', faint: false, on: [], hit: true })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'cut' ? 'rest' : v.back === 'halt' ? 'rest' : v.back === 'crack' ? 'rest' : v.back === 'hung' ? 'rest' : v.back === 'rest' ? 'rest' : v.before === 'bleed' ? 'near' : v.before === 'hosp' ? 'near' : 'rest', faint: false, on: [], hit: true })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 걸린 나무 ── */

const HUN = ['나무 키의 두 배까지 막았어요', '톱을 끄고 모두 나왔어요', '어느 쪽으로 미끄러질지 봤어요', '다른 나무로 쳐서 내리지 않기로 했어요'];

/** 걸린 나무 아래로 가지 않고 멀리서 당긴다. 기계가 없으면 막고 기다린다. */
export function HungTree({ thumb = false, number = '119', checks: own = HUN }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'keep' | 'tool' | 'pull' | 'close' | 'away' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; came: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'keep', back: 'keep', prev: 'keep', came: 'keep', before: 'keep', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ keep1: { step: 'keep', on: own.slice(0, 2) }, set1: { step: 'keep', on: own.slice(0, 4) }, tool: { step: 'tool' }, pull: { step: 'pull' }, close: { step: 'close', prev: 'tool' }, away: { step: 'away', came: 'close' }, bleed: { step: 'bleed', back: 'pull' }, hosp: { step: 'hosp', back: 'pull' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'pull', before: 'bleed' }, press: { step: 'press', back: 'pull', before: 'bleed' }, hit: { step: 'still', on: [`${number}에 전화했어요`], before: 'away', came: 'close' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { keep: left > 0 ? '아래로 가지 않아요' : '이제 내릴 방법을 정해요', tool: '당길 윈치나 기계가 있나요?', pull: '멀리서 당겨요', close: '막아 두고 기계를 불러요', away: '나오라고 불러요. 따라 들어가지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '구르지 않는 쪽에 서서 가지를 잘라요' }[s];
  const sub = { keep: left > 0 ? `${left}가지 남았어요` : '언제든 떨어질 수 있어요', tool: '쓸 줄 아는 분도 있어야 해요', pull: '줄에서 비켜서요. 올라가거나 받친 나무를 베지 않아요', close: '알림판을 걸어요. 다 막을 때까지 한 분이 지켜요', away: '나무를 따라가지 말고 옆으로 나와요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : '나무에 깔렸고 더 떨어질 수 있다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '휘어서 튕길 가지를 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ keep1: '막는 중', set1: '다 막음', tool: '기계 묻기', pull: '멀리서 당김', close: '막고 기다림', away: '아래에 사람', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', hit: '깔려서 전화함', end: '내려옴' }} off="전화는 인터넷이 없어도 돼요." over="걸린 나무" say={say} sub={sub} big={s === 'close' || s === 'away' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ keep: `나무가 다른 나무에 걸림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, tool: '나무가 아직 걸려 있음', pull: '기계가 줄로 나무를 당기는 중', close: '나무 둘레를 막아 둠', away: '나무 아래에서 나오는 중', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '나무가 땅에 누워 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && s !== 'end' && <><D w={10} d="M210 184V92" /><D k="sheet" w={6} d="M170 88Q152 56 186 40Q214 12 242 40Q276 56 258 88Z" /><D w={12} d="M44 184L176 78" /></>}
        {s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {s === 'keep' && <><D k="bad" w={6} d="M284 184L296 140L308 184M286 166H306" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'tool' && <T x={340} y={100}>?</T>}
        {s === 'pull' && <><D k="go" w={5} d="M70 164L330 164" /><D k="sheet" w={6} d="M330 184V144H396V184Z" /></>}
        {s === 'close' && <D k="bad" w={6} d="M270 184V130M390 184V130M270 142H390" />}
        {s === 'away' && <><Guy x={130} y={184} k="off" /><D k="go" w={7} d="M270 150H336M318 132L336 150L318 168" /></>}
        {s === 'end' && <><D w={12} d="M24 170H176" /><D k="sheet" w={6} d="M170 182Q152 150 186 134Q214 106 242 134Q276 150 258 182Z" /><Done x={318} y={90} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'keep' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'tool' })}>다 했어요</Btn><Btn onClick={() => go({ step: 'away', came: s })}>아래로 들어간 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'tool' && <><Btn onClick={() => go({ step: 'pull' })}>둘 다 있어요</Btn><Btn onClick={() => go({ step: 'close', prev: s })}>없거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'keep' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'away', came: s })}>아래로 들어간 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pull' && <><Btn main onClick={() => go({ step: 'end' })}>땅에 내려왔어요</Btn><Btn onClick={() => go({ step: 'close', prev: s })}>안 움직여요</Btn><Btn onClick={() => go({ step: 'tool' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'away', came: s })}>아래로 들어간 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'close' && <><Btn main onClick={() => go({ step: 'tool' })}>기계가 왔어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'away', came: s })}>아래로 들어간 분이 있어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'away' && <><Btn main onClick={() => go({ step: 'keep', on: [] })}>나왔어요. 다시 봐요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'end' ? 'end' : 'keep' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'end' ? 'end' : 'keep', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'end' ? 'end' : 'keep', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 걸린 나무</Btn><Btn onClick={() => go({ step: 'pull' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [], back: s })}>나무에 깔렸어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 파쇄기 ── */

const CHI = ['멈춤 막대를 눌러 보니 멈췄어요', '늘어진 소매, 끈, 목이 긴 장갑이 없어요', '멈춤 막대 옆에 한 분이 더 있어요', '발에 걸릴 것과 밧줄을 치웠어요'];

/** 굵은 쪽부터 넣고 비켜선다. 막히면 끄고 열쇠를 빼고 날이 선 다음에 꺼낸다. */
export function ChipPull({ thumb = false, number = '119', checks: own = CHI }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'feed' | 'jam' | 'pick' | 'free' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', prev: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, feed: { step: 'feed' }, jam: { step: 'jam' }, pick: { step: 'pick' }, free: { step: 'free', prev: 'feed' }, bleed: { step: 'bleed', back: 'feed' }, hosp: { step: 'hosp', back: 'feed' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'feed', before: 'bleed' }, press: { step: 'press', back: 'feed', before: 'bleed' }, trap: { step: 'still', on: [`${number}에 전화했어요`], before: 'free', prev: 'feed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '켜기 전에 해요' : '켜도 돼요', feed: '굵은 쪽부터 넣고, 놓고 비켜서요', jam: '끄고 열쇠를 빼요', pick: '날을 고정하고 꺼내요', free: '멈춤 막대를 쳐요. 당기지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '열쇠를 빼서 가져가요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '입구 앞이 아니라 옆에 서요', feed: '짧은 것은 긴 가지로 밀어요. 손발로 밀지 않아요', jam: '날은 한참 더 돌아요. 그때까지 뚜껑을 열지 않아요', pick: '열쇠는 주머니에 둬요. 손 대신 막대를 써요', free: '엔진을 끄고 열쇠를 빼요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'free' ? '기계에 끼었다고 말해요. 잡아당기지 않아요' : '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '날이 멈춘 다음에 치워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', feed: '넣는 중', jam: '막힘', pick: '꺼내는 중', free: '끌려 들어감', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', trap: '끌려가서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="나뭇가지 파쇄기" say={say} sub={sub} big={s === 'jam' || s === 'free' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `꺼진 파쇄기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, feed: '파쇄기에 가지를 넣는 중', jam: '입구가 막힘', pick: '열쇠를 빼고 막힌 것을 꺼내는 중', free: '입구에 끌려간 분을 위해 멈추는 중', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'feed' || s === 'jam' || s === 'pick' || s === 'free' || s === 'end') && <><D k="sheet" w={6} d="M50 172V104H130V172Z" /><D k="sheet" w={6} d="M130 116L204 88V166L130 150Z" /><D w={7} d="M78 104V62H44" /><Dot x={76} y={176} r={9} k="line" w={7} /><Dot x={112} y={176} r={9} k="line" w={7} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'feed' && <><D w={8} d="M180 128H290M250 128L274 106M262 128L286 148" /><Guy x={350} y={184} /></>}
        {s === 'jam' && <><D k="bad" w={7} d="M150 112L190 146M190 112L150 146" /><Dot x={290} y={100} r={26} k="bad" w={9} /><D k="bad" w={8} d="M278 100H302" /></>}
        {s === 'pick' && <><D k="go" w={7} d="M262 130H298V160H262ZM270 130V118Q280 104 290 118V130" /><Guy x={350} y={184} /></>}
        {s === 'free' && <><Guy x={232} y={184} k="off" /><Dot x={290} y={100} r={26} k="bad" w={9} /><D k="bad" w={8} d="M278 100H302" /><Guy x={370} y={184} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'feed' })}>켤게요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끌려 들어가요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'feed' && <><Btn main onClick={() => go({ step: 'end' })}>껐어요</Btn><Btn onClick={() => go({ step: 'jam' })}>막혔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끌려 들어가요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'jam' && <><Btn main onClick={() => go({ step: 'pick' })}>날이 다 멈췄어요</Btn><Btn onClick={() => go({ step: 'feed' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끌려 들어가요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pick' && <><Btn main onClick={() => go(start)}>뚫었어요. 처음부터</Btn><Btn onClick={() => go({ step: 'jam' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끌려 들어가요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'free' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>멈췄어요. 전화해요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'pick' ? 'jam' : 'ready' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'pick' ? 'jam' : 'ready', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'jam' ? 'jam' : v.back === 'pick' ? 'jam' : 'ready', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 쓰기</Btn><Btn onClick={() => go({ step: 'feed' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s, back: s })}>몸이 끌려 들어가요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 전깃줄 옆 가지 ── */

const LIN = ['가지가 줄 쪽으로 떨어질 수 없어요', '비가 안 오고 나무가 말랐어요', '아래에서 줄만 보는 분이 있어요', '쇠 사다리와 쇠 장대를 안 써요'];

/** 가지가 전깃줄에 닿았으면 모두 떨어지고, 전력 회사가 끊었다고 할 때까지 나무도 사람도 만지지 않는다. */
export function LineBranch({ thumb = false, far = 3, away = 10, number = '119', checks: own = LIN }: P & { /** 전력 회사만 일하는 전깃줄 둘레 거리(m) */ far?: number; /** 줄에 닿은 나무에서 떨어질 거리(m) */ away?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'touch' | 'away' | 'wait' | 'gas' | 'shock' | 'ready' | 'trim' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; out: Step; before: Step; called: boolean; told: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'touch', back: 'touch', prev: 'touch', out: 'touch', before: 'touch', called: false, told: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ away: { step: 'away', prev: 'touch' }, wait: { step: 'wait', prev: 'touch' }, gas: { step: 'gas', out: 'touch' }, out1: { step: 'gas', out: 'touch', called: true }, shock: { step: 'shock', back: 'trim' }, told: { step: 'shock', back: 'trim', told: true }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, trim: { step: 'trim' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'shock', back: 'trim', told: true }, press: { step: 'press', before: 'shock', back: 'trim', told: true }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { touch: `가지가 전깃줄에 닿았거나 ${far}m 안인가요?`, away: `모두 ${away}m 넘게 떨어져요`, wait: '전기를 끊었다고 할 때까지 기다려요', gas: v.called ? '멀리서 소방대를 기다려요' : `멀리서 ${number}에 전화해요`, shock: v.told ? '전기를 끊을 때까지 기다려요' : '그분도 나무도 만지지 않아요', ready: left > 0 ? '자르기 전에 해요' : '잘라도 돼요', trim: '가지를 줄로 묶어 내려요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '줄에 가까운 가지를 적어 둬요' }[s];
  const sub = { touch: '자른 가지가 휘둘릴 데도 봐요', away: '나무, 톱, 사다리를 두고 가요. 나무 위에 분이 있으면 구조대도 불러요', wait: '집이 정전됐어도 줄에는 전기가 있을 수 있어요', gas: v.called ? '가까이 가지 않아요. 소방차가 올 길을 비워요' : '전깃줄에 닿은 나무라고 말해요. 물을 뿌리지 않아요', shock: v.told ? '다른 분도 못 가게 해요. 선 자리에서 말을 걸어요' : `떨어져서 ${number}와 전력 회사에 전화해요`, ready: left > 0 ? `${left}가지 남았어요` : '아래에서 부르면 멈춰요', trim: '조금씩, 늘 줄 반대쪽으로 내려요', still: '전깃줄에 감전됐다고 말해요. 멀쩡해 보여도 병원에 가요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '그 가지는 전력 회사에 맡겨요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ away: '떨어지기', wait: '전력 회사 기다리기', gas: '불꽃이 튐', out1: '소방대 기다리기', shock: '감전됨', told: '전기가 끊기기 기다리기', ready1: '보는 중', set1: '모두 봄', trim: '자르는 중', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="전깃줄 옆 가지" say={say} sub={sub} big={s === 'away' || s === 'wait' || s === 'gas' || s === 'shock' || s === 'still' || s === 'press'} h={196}
      label={{ touch: '전깃줄 아래에 나무가 있음', away: '전깃줄에 닿은 나무에서 떨어지는 중', wait: '나무 둘레를 막아 둠', gas: '나무와 전깃줄이 닿은 데에 불이 남', shock: '나무 옆에서 감전된 분. 다른 분은 떨어져 있음', ready: `전깃줄에서 떨어진 나무. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, trim: '가지를 줄로 내리는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'touch' || s === 'away' || s === 'wait' || s === 'gas' || s === 'shock' || s === 'ready' || s === 'trim' || s === 'end') && <><D w={7} d="M30 184V40M12 58H48" /><D w={5} d="M30 58H260" /></>}
        {(s === 'touch' || s === 'away' || s === 'wait' || s === 'gas' || s === 'shock') && <><D w={12} d="M170 184V116" /><D k="sheet" w={6} d="M126 112Q108 80 142 64Q170 36 198 64Q232 80 214 112Z" /></>}
        {(s === 'ready' || s === 'trim') && <><D w={12} d="M170 184V160" /><D k="sheet" w={6} d="M126 160Q108 128 142 112Q170 84 198 112Q232 128 214 160Z" /></>}
        {s === 'touch' && <><D k="bad" w={7} d="M170 40V58M152 46L158 60M188 46L182 60" /><T x={340} y={100}>?</T></>}
        {s === 'away' && <><D k="bad" w={7} d="M170 40V58M152 46L158 60M188 46L182 60" /><D k="go" w={7} d="M270 150H336M318 132L336 150L318 168" /><Guy x={378} y={184} /></>}
        {s === 'wait' && <><Guy x={350} y={184} /><D k="bad" w={6} d="M280 184V130M310 184V130M280 142H310" /></>}
        {s === 'gas' && <><D k="bad" w={7} d="M150 58Q138 34 158 14Q164 30 176 24Q200 40 186 58Z" /><Guy x={300} y={184} /><Guy x={360} y={184} k="sheet" /></>}
        {s === 'shock' && <><Guy x={250} y={184} k="off" /><D k="bad" w={8} d="M222 84L206 116H226L212 146" /><Guy x={376} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'trim' && <><D k="go" w={6} d="M222 124H276V164M262 150L276 166L290 150" /><Guy x={350} y={184} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'touch' && <><Btn onClick={() => go({ step: 'away', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>불꽃이 튀거나 불이 났어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'away' && <><Btn main onClick={() => go({ step: 'wait' })}>전력 회사에 전화했어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>불꽃이 튀거나 불이 났어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'wait' && <><Btn main onClick={() => go(start)}>다 치웠대요. 처음부터</Btn><Btn onClick={() => go({ step: 'away' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>불꽃이 튀거나 불이 났어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'wait' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : v.out, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'shock' && <>{!v.told && <Btn main onClick={() => go({ step: 'shock', told: true })}>전화했어요</Btn>}{v.told && <Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>전기를 끊었대요</Btn>}{v.told && <Btn onClick={() => go({ step: v.back === 'gas' ? 'gas' : 'wait' })}>구조대에 맡겼어요</Btn>}<Btn onClick={() => go({ step: v.told ? 'shock' : v.back, told: false })}>잘못 눌렀어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'trim' })}>자를게요</Btn><Btn onClick={() => go({ step: 'touch' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'away', prev: s })}>가지가 줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>불꽃이 튀거나 불이 났어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'trim' && <><Btn main onClick={() => go({ step: 'end' })}>다 내렸어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'away', prev: s })}>가지가 줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>불꽃이 튀거나 불이 났어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'gas' ? 'gas' : 'wait', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'gas' ? 'gas' : 'wait', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: 'trim' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'away', prev: s })}>가지가 줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>불꽃이 튀거나 불이 났어요</Btn><Btn onClick={() => go({ step: 'shock', back: s, told: false })}>감전된 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 말벌집 ── */

/** 나무를 흔들기 전에 벌집을 살피고 직접 치우지 않는다. 쏘인 분은 혼자 두지 않는다. */
export function HornetNest({ thumb = false, far = 20, most = 30, number = '119' }: P & { /** 벌이 덤빌 때 뛰어갈 거리(m) */ far?: number; /** 쏘인 분을 지켜볼 분 */ most?: number; number?: string } = {}) {
  type Step = 'look' | 'nest' | 'wait' | 'chase' | 'ask' | 'watch' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; came: Step; before: Step; asked: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'look', minutes: 0, back: 'look', prev: 'look', came: 'look', before: 'look', asked: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ nest: { step: 'nest', prev: 'look' }, wait: { step: 'wait', prev: 'look' }, chase: { step: 'chase', back: 'look' }, ask: { step: 'ask', back: 'look' }, watch: { step: 'watch', minutes: 10, back: 'look' }, due: { step: 'watch', minutes: 30, back: 'look' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'watch', back: 'look' }, press: { step: 'press', before: 'watch', back: 'look' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '벌이 한곳으로 드나드나요?', nest: '건드리지 말고 천천히 물러나요', wait: '치울 때까지 여기서 일하지 않아요', chase: `머리를 감싸고 ${far}m 넘게 뛰어요`, ask: '쏘인 분이 있나요?', watch: v.minutes >= most ? '지금 어떤지 물어봐요' : '앉히고 혼자 두지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '일해도 돼요. 계속 살펴요' }[s];
  const sub = { look: '나무를 흔들기 전에 멀리서 봐요. 땅속도 봐요', nest: `불이나 약을 쓰지 않아요. ${number}에 치워 달라고 해요`, wait: '길을 막고 다른 분께도 알려요', chase: '도구를 두고 가요. 엎드리거나 팔을 휘두르지 않아요', ask: '모두에게 물어요. 머리와 목을 봐요', watch: v.minutes >= most ? '시간이 지났다고 끝난 것은 아니에요' : '침이 있으면 긁어내고, 씻고 차게 해요', still: '벌에 쏘였다고 말해요. 주사기 펜이 있으면 쓰고 눕혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음 나무에서도 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ nest: '벌집이 있음', wait: '치우기 기다리기', chase: '벌이 덤빔', ask: '쏘였는지 묻기', watch: '지켜보는 중', due: '다 지켜봄', still: '전화함', press: '숨을 안 쉼', end: '벌집이 없음' }} off="전화는 인터넷이 없어도 돼요." over="말벌집" say={say} sub={sub} big={s === 'nest' || s === 'chase' || s === 'watch' || s === 'still' || s === 'press'} h={196}
      label={{ look: '가지 아래에 둥근 벌집이 있음', nest: '벌이 나는 벌집에서 물러나는 중', wait: '벌집 둘레를 막아 둠', chase: '두 분이 벌집에서 달아나는 중', ask: '세 분 가운데 한 분이 쏘였을 수 있음', watch: `쏘인 분이 앉아 있음. ${most}분 가운데 ${v.minutes}분`, still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '벌집이 없는 나무' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'watch' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'nest' || s === 'wait' || s === 'chase') && <><D w={9} d="M40 48H220" /><D k="sheet" w={6} d="M130 50Q172 54 176 92Q172 132 130 136Q88 132 84 92Q88 54 130 50Z" /><D w={5} d="M90 76H170M85 98H175M92 118H168" /><Dot x={130} y={108} r={6} k="line" w={6} /></>}
        {s === 'look' && <T x={340} y={100}>?</T>}
        {s === 'nest' && <><Dot x={206} y={84} r={5} k="bad" w={6} /><Dot x={226} y={112} r={5} k="bad" w={6} /><Dot x={200} y={132} r={5} k="bad" w={6} /><D k="go" w={7} d="M262 150H324M306 132L324 150L306 168" /><Guy x={370} y={184} /></>}
        {s === 'wait' && <D k="bad" w={6} d="M250 184V130M390 184V130M250 142H390" />}
        {s === 'chase' && <><Dot x={206} y={84} r={5} k="bad" w={6} /><Dot x={226} y={112} r={5} k="bad" w={6} /><Dot x={200} y={132} r={5} k="bad" w={6} /><D k="go" w={7} d="M250 130H306M288 112L306 130L288 148" /><Guy x={340} y={184} /><Guy x={384} y={184} /></>}
        {s === 'ask' && <><Guy x={120} y={184} /><Guy x={190} y={184} /><Guy x={260} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'watch' && <><D w={6} d="M10 184H410" /><D w={7} d="M90 184V140H170V184" /><Guy x={130} y={142} k="off" /><Guy x={230} y={184} /><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'end' && <><D w={12} d="M100 184V104" /><D k="sheet" w={6} d="M56 96Q38 64 72 48Q100 20 128 48Q162 64 144 96Z" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'nest', prev: s, asked: false })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'chase', back: s })}>벌이 덤벼요</Btn></>}
      {s === 'nest' && <><Btn main onClick={() => go({ step: 'wait' })}>신고했어요</Btn><Btn onClick={() => go({ step: v.asked ? v.came : v.prev, asked: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'chase', back: s })}>벌이 덤벼요</Btn></>}
      {s === 'wait' && <><Btn main onClick={() => go(start)}>치웠어요. 처음부터</Btn><Btn onClick={() => go({ step: 'nest' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'chase', back: s })}>벌이 덤벼요</Btn></>}
      {s === 'chase' && <><Btn main onClick={() => go({ step: 'ask' })}>멀리 왔어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'watch', minutes: 0 })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'nest', asked: true, came: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>숨차거나 어지럽거나 두드러기예요</Btn><Btn onClick={() => go({ step: 'chase' })}>잘못 눌렀어요</Btn></>}
      {s === 'watch' && <><Count name="지난 분" n={v.minutes} max={most * 3} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'nest', asked: true, came: s })}>숨도 몸도 평소 같아요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>숨차거나 어지럽거나 두드러기예요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>여러 번이나 입, 목을 쏘였어요</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'nest', faint: false, on: [], asked: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'nest', faint: false, on: [], asked: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: 'nest', prev: s, asked: false })}>벌집을 찾았어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'chase', back: s })}>벌이 덤벼요</Btn></>}
    </Page>
  );
}

/* ── 예초기 ── */

const MOW = ['돌, 병, 철사를 주웠어요', '덮개가 있고 날을 꽉 조였어요', '얼굴 가리개, 다리 보호대, 안전화를 했어요', '다른 분이 어디 있는지 알아요'];

/** 돌을 먼저 줍고, 사람이 오면 날을 멈춘다. 눈에 튀었으면 비비지 않고 가린다. */
export function MowStone({ thumb = false, far = 15, number = '119', checks: own = MOW }: P & { /** 예초기 둘레에서 비워 둘 거리(m) */ far?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'mow' | 'halt' | 'jam' | 'eye' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; came: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', came: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, mow: { step: 'mow' }, halt: { step: 'halt' }, jam: { step: 'jam' }, eye: { step: 'eye', back: 'mow' }, eye1: { step: 'hosp', back: 'mow', came: 'eye' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'mow' }, hosp: { step: 'hosp', back: 'mow' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'mow', before: 'bleed' }, press: { step: 'press', back: 'mow', before: 'bleed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '켜기 전에 해요' : '켜도 돼요', mow: '돌, 벽, 땅에 날을 대지 않아요', halt: '날을 멈추고 기다려요', jam: '엔진부터 꺼요', eye: '비비지 말고 안 눌리게 가려요', rest: '아직 예초기를 쓰지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: v.came === 'eye' ? '지금 안과나 응급실에 가요' : '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '날에 덮개를 씌워요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '켤 때 날이 땅에 닿지 않게 해요', mow: `${far}m 안에 사람이 오면 날을 멈춰요`, halt: '날이 선 다음에 몸을 돌려요', jam: '날이 선 다음, 장갑을 끼고 빼요', eye: '종이컵으로 가려도 돼요. 박힌 것은 빼지 않아요', rest: '날이 깨졌는지, 덮개와 돌을 봐요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: v.came === 'eye' ? '덜 아파져도 가요. 혼자 운전하지 않아요' : '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'eye' ? '눈에 튀었다고 말해요. 가린 채 가만히 앉아요' : v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.came === 'eye' ? '눈에 튀었다고 말해요. 가린 채 가만히 앉아요' : '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '나중에라도 눈이 아프면 안과에 가요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', mow: '깎는 중', halt: '사람이 들어옴', jam: '풀이 감김', eye: '눈에 튐', eye1: '안과로', rest: '쓰지 않음', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="예초기" say={say} sub={sub} big={s === 'halt' || s === 'jam' || s === 'eye' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `꺼진 예초기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, mow: '풀을 깎는 중', halt: '들어온 분을 멈춰 세우는 중', jam: '날에 풀이 감김', eye: '다친 눈과 가리개', rest: '예초기를 그대로 둠', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && s !== 'eye' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'mow' || s === 'halt' || s === 'jam' || s === 'rest' || s === 'end') && <><D w={7} d="M52 62L164 162" /><D w={7} d="M84 72L64 96" /><Dot x={182} y={166} r={16} k="go" w={7} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'mow' && <><Guy x={60} y={184} /><D k="go" w={6} d="M212 184L220 160M232 184L240 156M252 184L260 160M272 184L280 156" /></>}
        {s === 'halt' && <><Guy x={270} y={184} k="off" /><Dot x={340} y={90} r={26} k="bad" w={9} /><D k="bad" w={8} d="M328 90H352" /></>}
        {s === 'jam' && <><D k="bad" w={7} d="M170 150Q182 140 196 152M168 182Q184 196 200 178" /><D k="go" w={7} d="M232 166H300M250 148L232 166L250 184" /></>}
        {s === 'eye' && <><D k="sheet" w={6} d="M70 110Q140 46 210 110Q140 174 70 110Z" /><Dot x={140} y={110} r={22} k="line" w={7} /><D k="bad" w={8} d="M176 74L196 54M190 90L216 80" /><D k="go" w={7} d="M270 84H360V136H270Z" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'mow' })}>켤게요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'mow' && <><Btn main onClick={() => go({ step: 'end' })}>엔진을 껐어요</Btn><Btn onClick={() => go({ step: 'halt' })}>사람이 들어왔어요</Btn><Btn onClick={() => go({ step: 'jam' })}>풀이 감겼어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'mow' })}>나갔어요. 다시 해요</Btn><Btn onClick={() => go({ step: 'mow' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'jam' && <><Btn main onClick={() => go({ step: 'mow' })}>뺐어요. 다시 해요</Btn><Btn onClick={() => go({ step: 'mow' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'eye' && <><Btn main onClick={() => go({ step: 'hosp', came: s })}>가렸어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 보이거나 피가 나거나 박혔어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp', came: s })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn>{!(v.came === 'eye') && <Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn>}{v.came === 'eye' && <Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 보이거나 피가 나거나 박혔어요</Btn>}<Btn onClick={() => go({ step: v.came })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 쓰기</Btn><Btn onClick={() => go({ step: 'mow' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 나무 위에서 일하기 ── */

const HAN = ['썩지 않은 산 가지에 줄을 걸었어요', '줄과 안전대에 상한 데가 없어요', '올라와 구할 분과 장비가 아래에 있어요', '나무 아래를 막았어요'];

/** 줄 두 개와 구하러 올라갈 분이 있을 때만 올라간다. 대답이 없으면 바로 전화한다. */
export function TreeHang({ thumb = false, number = '119', checks: own = HAN }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'up' | 'talk' | 'help' | 'go' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, up: { step: 'up' }, talk: { step: 'talk', back: 'up' }, help: { step: 'help', back: 'up' }, go: { step: 'go', back: 'up' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'talk', back: 'up' }, press: { step: 'press', before: 'talk', back: 'up' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '올라가기 전에 해요' : '올라가도 돼요', up: '자르기 전에 줄 두 개를 걸어요', talk: '말하고 움직일 수 있나요?', help: '다리를 들게 하고 바로 내려요', go: '오늘 병원에 가요', rest: '아직 아무도 올라가지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '모두 내려왔어요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '서로 계속 말해요', up: '톱과 줄이 어디 있는지 봐요. 톱은 두 손으로 써요', talk: '이름을 부르고 손을 들어 보라고 해요', help: '배운 분만 장비를 가지고 올라가요', go: '먼저 눕혀요. 얼마나 매달렸는지 말해요', rest: '왜 그랬는지 봐요. 줄, 안전대, 가지를 봐요', still: '매달렸는지 떨어졌는지 말해요. 떨어졌으면 머리를 움직이지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '넣기 전에 줄과 안전대를 살펴요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', up: '올라가 있음', talk: '매달림', help: '내리는 중', go: '병원으로', rest: '올라가지 않음', still: '전화함', press: '숨을 안 쉼', end: '내려옴' }} off="전화는 인터넷이 없어도 돼요." over="나무 위에서 일하기" say={say} sub={sub} big={s === 'talk' || s === 'help' || s === 'go' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `줄을 건 나무와 아래에 있는 분. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, up: '줄에 매달려 일하는 분과 아래에 있는 분', talk: '줄에 매달린 분', help: '도우러 올라가는 중', go: '두 분이 병원으로 가는 중', rest: '나무에 아무도 없음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '나무 아래에 서 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'go' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'up' || s === 'talk' || s === 'help' || s === 'rest' || s === 'end') && <><D w={14} d="M100 184V30" /><D w={9} d="M100 44H190M100 92L50 62" /></>}
        {s === 'ready' && <><D k="go" w={5} d="M160 44V150" /><Guy x={250} y={184} /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'up' && <><D k="go" w={5} d="M160 44V74" /><Guy x={160} y={136} /><D k="go" w={5} d="M106 110H142" /><Guy x={300} y={184} k="sheet" /></>}
        {s === 'talk' && <><D k="go" w={5} d="M160 44V74" /><Guy x={160} y={136} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'help' && <><D k="go" w={5} d="M160 44V74" /><Guy x={160} y={136} k="off" /><D k="go" w={7} d="M232 140V72M214 90L232 70L250 90" /><Guy x={300} y={184} /></>}
        {s === 'go' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <><Guy x={240} y={184} /><Done x={316} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'up' })}>올라갈게요</Btn><Btn onClick={() => go({ step: 'talk', back: s })}>매달려서 못 내려와요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에서 떨어졌어요</Btn></>}
      {s === 'up' && <><Btn main onClick={() => go({ step: 'end' })}>땅에 내려왔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'talk', back: s })}>매달려서 못 내려와요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에서 떨어졌어요</Btn></>}
      {s === 'talk' && <><Btn onClick={() => go({ step: 'help' })}>둘 다 돼요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 되거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에서 떨어졌어요</Btn></>}
      {s === 'help' && <><Btn main onClick={() => go({ step: 'go' })}>내려왔어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>어지럽거나 저리거나 못 내려요</Btn><Btn onClick={() => go({ step: 'talk' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에서 떨어졌어요</Btn></>}
      {s === 'go' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>어지럽거나 저리거나 못 내려요</Btn><Btn onClick={() => go({ step: 'help' })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'talk', back: s })}>매달려서 못 내려와요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에서 떨어졌어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 나무</Btn><Btn onClick={() => go({ step: 'up' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'talk', back: s })}>매달려서 못 내려와요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>나무에서 떨어졌어요</Btn></>}
    </Page>
  );
}

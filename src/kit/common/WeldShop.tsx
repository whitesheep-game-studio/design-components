import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 용접·철공소 여덟 종(WSDS 1.93.0). 쇠를 자르고 붙이는 분이 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 불이 났다는 단추는 재기 전에도 누를 수 있다.
 * 거리·시간과 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 불티 치우기 ── */

const SPK = ['바닥과 벽의 구멍과 틈을 막았어요', '소화기가 손 닿는 데 있어요', '불만 지켜보는 분이 있어요', '가까이에 열린 페인트, 가스, 신나가 없어요'];

/** 탈 것과의 거리를 재고 가까우면 치우거나 덮는다. 일이 끝난 뒤에도 자리를 뜨지 않고 지켜본다. */
export function SparkWatch({ thumb = false, far = 11, most = 30, cool = 20, number = '119', checks: own = SPK }: P & { /** 탈 것이 이보다 가까우면 치우거나 덮는다(m) */ far?: number; /** 일이 끝난 뒤 지켜볼 시간(분) */ most?: number; /** 덴 데를 물로 식힐 시간(분) */ cool?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'move' | 'ready' | 'weld' | 'small' | 'watch' | 'fire' | 'burn' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; near: number | null; minutes: number; back: Step; prev: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'look', near: null, minutes: 0, back: 'look', prev: 'look', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ near: { step: 'look', near: 5 }, far: { step: 'look', near: 12 }, move: { step: 'move', near: 5 }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, weld: { step: 'weld' }, small: { step: 'small', back: 'weld' }, watch: { step: 'watch', minutes: 10 }, due: { step: 'watch', minutes: 30 }, fire: { step: 'fire', back: 'weld' }, out1: { step: 'fire', back: 'weld', called: true }, burn: { step: 'burn', prev: 'weld' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], prev: 'fire', back: 'weld' }, press: { step: 'press', prev: 'fire', back: 'weld' }, end: { step: 'end', minutes: 30 } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.near === null ? '안 잼' : `${v.near}m`;
  const bare = v.near === null;
  const windy = (v.near ?? far) < far;
  const calm = (v.near ?? far) >= far;
  const say = { look: bare ? '탈 것이 얼마나 가까이 있어요?' : windy ? `${far}m보다 가까워요. 먼저 치워요` : '이제 둘레를 봐요', move: '탈 것을 멀리 치워요', ready: left > 0 ? '불을 켜기 전에 봐요' : '시작해도 돼요', weld: '불티가 어디로 떨어지는지 봐요', small: '일을 멈추고 소화기로 꺼요', watch: v.minutes >= most ? '모두 식었나요?' : '자리를 뜨지 않고 지켜봐요', fire: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, burn: `흐르는 물에 ${cool}분 식혀요`, rest: '아직 이 자리를 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '가스를 잠그고 용접기를 꺼요' }[s];
  const sub = { look: bare ? '벽 뒤와 아래층도 봐요' : windy ? '불티는 멀리 구르고 바람에 더 날려요' : '바람이 불면 다시 재요', move: '못 옮기는 것은 불티를 막는 천으로 덮어요', ready: left > 0 ? `${left}가지 남았어요` : '지켜보는 분은 다른 일을 하지 않아요', weld: '연기가 나거나 바람이 바뀌면 멈춰요', small: '나가는 길을 등지고 서요. 커지면 바로 나가요', watch: v.minutes >= most ? '쇠는 만지지 말고 틈 가까이에 손을 대 봐요' : '뒤쪽과 아래층도 봐요', fire: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', burn: '반지를 빼고 얼음은 대지 않아요. 식힌 다음 병원에 보여요', rest: '불이 왜 났는지 소방대에 물어봐요', still: v.prev === 'fire' ? '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요' : v.prev === 'rest' ? '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요' : v.prev === 'small' ? '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요' : '어디를 얼마나 데었는지 말해요. 계속 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '아직 뜨거운 쇠가 있으면 다음 분에게 말해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ near: '가까움', far: '멀리 있음', move: '치우는 중', ready1: '챙기는 중', set1: '모두 챙김', weld: '불꽃 일 하는 중', small: '불이 붙음', watch: '지켜보는 중', due: '지켜봄', fire: '모두 나옴', out1: '소방대 기다리기', burn: '덴 데 식히기', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="용접과 절단 불티" say={say} sub={sub} big={s === 'move' || s === 'small' || s === 'fire' || s === 'burn' || s === 'still' || s === 'press'} h={196}
      label={{ look: `철판과 그 옆의 상자. ${heat}`, move: '상자를 철판에서 멀리 옮기는 중', ready: `철판 옆의 소화기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, weld: '철판에서 불티가 튐. 한 분이 지켜봄', small: '철판 위의 작은 불과 소화기', watch: `철판이 식는 중. ${most}분 가운데 ${v.minutes}분`, fire: '모두 밖에서 전화하는 중', burn: '덴 팔에 물을 흘리는 중', rest: '철판에서 아무도 일하지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '철판이 식음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'move' || s === 'ready' || s === 'weld' || s === 'small' || s === 'watch') && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><D w={6} d="M50 168V184M190 168V184" /></>}
        {(s === 'look' || s === 'move') && <><D k="sel" w={7} d="M252 184V140H292V184Z" /><D k="go" w={7} d="M252 162H292" /></>}
        {s === 'look' && <><D k="go" w={6} d="M140 120H252M156 106L140 120L156 134M236 106L252 120L236 134" /><T x={340} y={100}>?</T></>}
        {s === 'move' && <D k="go" w={7} d="M304 160H374M356 142L374 160L356 178" />}
        {s === 'ready' && <><D k="bad" w={7} d="M62 150V112Q62 98 76 98Q90 98 90 112V150Z" /><D w={6} d="M76 98V86H96" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'weld' && <><D k="bad" w={6} d="M136 132L124 112M150 128V104M164 132L176 112M128 140L108 130M172 140L192 130" /><D w={7} d="M150 146L196 84L226 96" /><Guy x={290} y={184} /></>}
        {s === 'small' && <><D k="bad" w={7} d="M96 148Q84 120 108 96Q112 114 122 118Q132 106 126 88Q158 114 144 148Z" /><Guy x={270} y={184} /><D k="go" w={8} d="M248 130L190 124" /></>}
        {s === 'watch' && <><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'fire' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'burn' && <><D k="sheet" w={6} d="M40 60H130V76H56V60Z" /><D k="go" w={7} d="M116 84V104M116 116V136M104 90V110M128 90V110" /><D k="bad" w={8} d="M90 150H150" /><Guy x={220} y={184} k="off" /></>}
        {s === 'rest' && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><Cross x={310} y={90} /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><D w={6} d="M50 168V184M190 168V184" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Reading name="가장 가까운 탈 것" n={v.near} base={11} min={0} max={99} step={1} unit="m" none="안 잼" thumb={thumb} onSet={(near) => go({ near }, false)} />{calm && <Btn main off={bare} onClick={() => go({ step: 'ready', on: [] })}>다음: 둘레 보기</Btn>}{windy && <Btn main onClick={() => go({ step: 'move' })}>치우러 가기</Btn>}</>}
      {s === 'move' && <><Btn main onClick={() => go(start)}>치웠어요. 다시 재기</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>바닥까지 다 덮었어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'weld' })}>일 시작하기</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'small', back: s })}>연기가 나거나 불이 붙었어요</Btn><Btn onClick={() => go({ step: 'burn', prev: s })}>불티에 데었어요</Btn></>}
      {s === 'weld' && <><Btn main onClick={() => go({ step: 'watch', minutes: 0 })}>일이 끝났어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'small', back: s })}>연기가 나거나 불이 붙었어요</Btn><Btn onClick={() => go({ step: 'burn', prev: s })}>불티에 데었어요</Btn></>}
      {s === 'small' && <><Btn main onClick={() => go({ step: v.back === 'ready' ? 'ready' : v.back === 'weld' ? 'ready' : 'watch', on: [], minutes: 0 })}>꺼졌어요</Btn><Btn onClick={() => go({ step: 'fire', called: false })}>커지거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'burn', prev: s })}>불티에 데었어요</Btn></>}
      {s === 'watch' && <><Count name="지난 시간" n={v.minutes} max={most * 4} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'end' })}>식었고 연기가 없어요</Btn><Btn onClick={() => go({ step: 'small', back: s })}>연기가 나거나 불이 붙었어요</Btn><Btn onClick={() => go({ step: 'burn', prev: s })}>불티에 데었어요</Btn></>}
      {s === 'fire' && <>{!v.called && <Btn main onClick={() => go({ step: 'fire', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 다 꺼졌대요</Btn>}<Btn onClick={() => go({ step: 'small', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', on: [], prev: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'burn' && <><Btn main onClick={() => go({ step: v.prev })}>식혔고 병원에 보일게요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>넓거나 얼굴이거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>봐 줬어요</Btn><Btn onClick={() => go({ step: 'still', on: [], prev: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.prev === 'fire' ? 'fire' : v.prev === 'small' ? 'small' : v.prev === 'rest' ? 'rest' : 'watch', faint: false, on: [], minutes: 0 })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.prev === 'fire' ? 'fire' : v.prev === 'rest' ? 'rest' : 'burn', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.prev === 'fire' ? 'fire' : v.prev === 'small' ? 'small' : v.prev === 'rest' ? 'rest' : 'watch', faint: false, on: [], minutes: 0 })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 자리</Btn><Btn onClick={() => go({ step: 'watch' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'small', back: s })}>연기가 나거나 불이 붙었어요</Btn><Btn onClick={() => go({ step: 'burn', prev: s })}>불티에 데었어요</Btn></>}
    </Page>
  );
}

/* ── 가스통 세우기 ── */

const BOT = ['세워서 사슬로 묶었어요', '밸브, 손, 장갑에 기름이 없어요', '불티, 난로, 햇볕에서 멀어요', '호스가 갈라지거나 탄 데가 없어요'];

/** 통은 세워서 묶고 이은 데가 새는지 본다. 통이 뜨겁거나 떨리면 모두 나간다. */
export function BottleTie({ thumb = false, most = 60, number = '119', checks: own = BOT }: P & { /** 누워 있던 통을 세워 둘 시간(분) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'stand' | 'lay' | 'tie' | 'leak' | 'shut' | 'fix' | 'gas' | 'rest' | 'fell' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; before: Step; out: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'stand', minutes: 0, back: 'stand', prev: 'stand', before: 'stand', out: 'stand', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ lay: { step: 'lay', minutes: 20 }, stood: { step: 'lay', minutes: 60 }, tie1: { step: 'tie', on: own.slice(0, 2) }, set1: { step: 'tie', on: own.slice(0, 4) }, leak: { step: 'leak' }, shut: { step: 'shut' }, fix: { step: 'fix' }, gas: { step: 'gas', out: 'shut' }, out1: { step: 'gas', out: 'shut', called: true }, rest: { step: 'rest' }, fell: { step: 'fell', prev: 'stand' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'fell', prev: 'stand' }, press: { step: 'press', back: 'fell', prev: 'stand' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { stand: '통이 누워 있었나요?', lay: v.minutes >= most ? '충분히 세워 뒀어요' : '세워서 그대로 둬요', tie: left > 0 ? '호스를 잇기 전에 해요' : '호스를 이어도 돼요', leak: '이은 데에 누설 검사액을 발라요. 거품이 나나요?', shut: '통 밸브를 잠가요', fix: '그 부품을 바꿀 때까지 쓰지 않아요', gas: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '누구도 통을 만지지 않아요', fell: '맞거나 깔린 분이 있나요?', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '멈출 때는 두 통 밸브를 잠가요' }[s];
  const sub = { stand: '싣고 올 때도 생각해요', lay: v.minutes >= most ? '이제 쓸 자리에 묶어요' : '아직 열지 않아요. 넘어지지 않게 묶어 둬요', tie: left > 0 ? `${left}가지 남았어요` : '옆에 서서 밸브를 천천히 열어요', leak: '불로 찾지 않아요. 산소에는 기름 든 비누를 쓰지 않아요', shut: '불티를 내거나 스위치를 만지지 않아요. 문을 열어요', fix: '먼저 바람을 통해요. 호스에 테이프를 감지 않아요', gas: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '가스통이 있다고 말해요. 모두 나왔는지 세요', rest: '통을 가져온 가게에 가져가 달라고 해요', fell: '일으키기 전에 새는 소리를 들어 봐요', still: '가스통이 있다고 말하고, 뜨겁거나 새는지도 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '옮기기 전에 뚜껑을 씌워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ lay: '세워 두는 중', stood: '다 세워 둠', tie1: '묶는 중', set1: '다 묶음', leak: '새는지 보기', shut: '샘', fix: '고치는 중', gas: '모두 나옴', out1: '소방대 기다리기', rest: '쓰지 않음', fell: '넘어짐', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="토치 가스통" say={say} sub={sub} big={s === 'shut' || s === 'gas' || s === 'fell' || s === 'still' || s === 'press'} h={196}
      label={{ stand: '가스통이 누워 있음', lay: `통을 세워 둠. ${most}분 가운데 ${v.minutes}분`, tie: `사슬로 묶은 통 두 개. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, leak: '통을 이은 데에 나는 거품', shut: '통 밸브를 잠그는 중', fix: '이은 데를 떼어 낸 모습', gas: '모두 멀리서 전화하는 중', rest: '통이 혼자 서 있음', fell: '사람 옆에 통이 넘어져 있음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '통 두 개가 묶여 서 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s === 'stand' && <><D k="sel" w={7} d="M50 184V144H150Q176 144 176 164Q176 184 150 184Z" /><D w={6} d="M176 164H196M196 152V176" /><T x={340} y={100}>?</T></>}
        {s === 'lay' && <><D k="sel" w={6} d="M90 184V88Q90 68 110 68Q130 68 130 88V184Z" /><D w={6} d="M110 68V50M96 50H124" /><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {(s === 'tie' || s === 'leak' || s === 'shut' || s === 'fix' || s === 'end') && <><D k="sheet" w={6} d="M60 184V88Q60 68 80 68Q100 68 100 88V184Z" /><D w={6} d="M80 68V50M66 50H94" /><D k="sel" w={6} d="M120 184V88Q120 68 140 68Q160 68 160 88V184Z" /><D w={6} d="M140 68V50M126 50H154" /></>}
        {s === 'tie' && <><D k="go" w={7} d="M40 120H180" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'leak' && <><Dot x={164} y={44} r={8} k="go" w={5} /><Dot x={184} y={30} r={6} k="go" w={5} /><Dot x={186} y={56} r={5} k="go" w={5} /><T x={340} y={100}>?</T></>}
        {s === 'shut' && <><D k="go" w={8} d="M112 34Q140 12 168 34M168 16V34H150" /><Guy x={240} y={184} /></>}
        {s === 'fix' && <><D w={7} d="M160 60H210V120" /><D k="go" w={8} d="M196 84H224M210 70V98" /><Guy x={290} y={184} /></>}
        {s === 'gas' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <><D k="sheet" w={6} d="M90 184V88Q90 68 110 68Q130 68 130 88V184Z" /><D w={6} d="M110 68V50M96 50H124" /><Cross x={310} y={90} /></>}
        {s === 'fell' && <><D k="bad" w={7} d="M40 184V144H140Q166 144 166 164Q166 184 140 184Z" /><Guy x={220} y={184} k="sheet" /><T x={340} y={100}>?</T></>}
        {s === 'end' && <><D k="go" w={7} d="M40 120H180" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'stand' && <><Btn onClick={() => go({ step: 'lay', minutes: 0 })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'tie', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>통이 넘어졌어요</Btn><Btn onClick={() => go({ step: 'shut', before: s })}>가스 냄새나 새는 소리가 나요</Btn></>}
      {s === 'lay' && <><Count name="지난 시간" n={v.minutes} max={most * 3} step={10} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'tie', on: [] })}>다음: 묶기</Btn><Btn onClick={() => go({ step: 'stand' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>통이 넘어졌어요</Btn><Btn onClick={() => go({ step: 'shut', before: s })}>가스 냄새나 새는 소리가 나요</Btn></>}
      {s === 'tie' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'leak' })}>이었어요. 새는지 보기</Btn><Btn onClick={() => go({ step: 'stand' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>통이 넘어졌어요</Btn><Btn onClick={() => go({ step: 'shut', before: s })}>가스 냄새나 새는 소리가 나요</Btn></>}
      {s === 'leak' && <><Btn onClick={() => go({ step: 'shut', before: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>통이 넘어졌어요</Btn></>}
      {s === 'shut' && <><Btn main onClick={() => go({ step: 'fix' })}>멈췄어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>계속 새거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.before })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn></>}
      {s === 'fix' && <><Btn main onClick={() => go({ step: v.before === 'stand' ? 'stand' : v.before === 'lay' ? 'lay' : v.before === 'tie' ? 'tie' : v.before === 'fell' ? 'fell' : 'leak' })}>바꿨어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>계속 새거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'shut' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>통이 넘어졌어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.out, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>가져갔어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'fell' && <><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'lay', minutes: 0 })}>아니에요</Btn>{!(v.prev === 'fix' && v.before === 'fell') && <Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn>}{v.prev === 'fix' && v.before === 'fell' && <Btn onClick={() => go({ step: 'fix', before: 'leak' })}>잘못 눌렀어요</Btn>}<Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'shut', before: s })}>가스 냄새나 새는 소리가 나요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.back, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 통</Btn><Btn onClick={() => go({ step: 'leak' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>통이 뜨겁거나 떨려요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>통이 넘어졌어요</Btn><Btn onClick={() => go({ step: 'shut', before: s })}>가스 냄새나 새는 소리가 나요</Btn></>}
    </Page>
  );
}

/* ── 불이 거꾸로 들어갈 때 ── */

const FLA = ['끝이 깨끗하고 꼭 조여 있어요', '호스 안에 그을음이나 탄 데가 없어요', '역화방지기를 살피거나 바꿨어요', '압력이 그 끝에 맞아요'];

/** 토치의 산소부터 잠그고 통 두 개를 잠근다. 한 시간 동안 통을 지켜보고, 안 꺼지거나 뜨거우면 모두 나간다. */
export function FlashBack({ thumb = false, most = 60, number = '119', checks: own = FLA }: P & { /** 불이 들어간 뒤 통을 지켜볼 시간(분) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'torch' | 'both' | 'feel' | 'check' | 'broken' | 'gas' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; before: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'torch', minutes: 0, back: 'torch', prev: 'torch', before: 'torch', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ both: { step: 'both' }, feel: { step: 'feel', minutes: 20 }, cool: { step: 'feel', minutes: 60 }, check1: { step: 'check', on: own.slice(0, 2) }, set1: { step: 'check', on: own.slice(0, 4) }, broken: { step: 'broken' }, gas: { step: 'gas', prev: 'feel' }, out1: { step: 'gas', prev: 'feel', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'gas', prev: 'torch' }, press: { step: 'press', back: 'gas', prev: 'torch' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { torch: '토치의 산소부터 잠가요', both: '통 밸브를 둘 다 잠가요', feel: v.minutes >= most ? '통이 모두 차가운가요?' : '가까이서 통을 지켜봐요', check: left > 0 ? '다시 켜기 전에 봐요' : '다시 켜도 돼요', broken: '켜지 말고 그 부품을 바꿔요', gas: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '토치와 통을 아무도 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '있었던 일을 적어 둬요' }[s];
  const sub = { torch: '그다음 다른 가스를 잠가요. 펑 소리나 쉭 소리가 나요', both: '산소통부터 잠가요', feel: v.minutes >= most ? '한 군데라도 따뜻하면 뜨거운 것으로 봐요' : '옮기거나 가스를 빼지 않아요', check: left > 0 ? `${left}가지 남았어요` : '불을 켜기 전에 가스를 하나씩 조금 내보내요', broken: '모르면 산 가게에 물어봐요', gas: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '불이 호스나 통으로 들어갔다고 말해요', rest: '통은 가져온 가게가 가져가요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '또 그러면 토치를 맡겨서 보게 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ both: '통 잠그는 중', feel: '지켜보는 중', cool: '다 지켜봄', check1: '보는 중', set1: '다 봄', broken: '망가짐', gas: '모두 나옴', out1: '소방대 기다리기', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="불이 토치 안으로 들어갔을 때" say={say} sub={sub} big={s === 'torch' || s === 'both' || s === 'gas' || s === 'broken' || s === 'still' || s === 'press'} h={196}
      label={{ torch: '토치가 펑 소리를 냄. 손으로 밸브를 잠금', both: '통 두 개의 밸브를 잠그는 중', feel: `잠근 통 두 개. ${most}분 가운데 ${v.minutes}분`, check: `호스 두 개가 달린 토치. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, broken: '탄 토치', gas: '모두 멀리서 전화하는 중', rest: '통이 혼자 서 있음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '통이 차갑게 서 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'torch' || s === 'check' || s === 'broken') && <><D k="sheet" w={6} d="M60 100H170V126H60Z" /><D w={7} d="M170 113H214L240 140M60 106H20M60 120H20" /></>}
        {s === 'torch' && <><D k="bad" w={7} d="M110 92L96 70M128 92V66M146 92L160 70" /><D k="go" w={8} d="M70 92V74M58 74H82" /><Guy x={300} y={184} /></>}
        {(s === 'both' || s === 'feel' || s === 'end') && <><D k="sheet" w={6} d="M60 184V88Q60 68 80 68Q100 68 100 88V184Z" /><D w={6} d="M80 68V50M66 50H94" /><D k="sel" w={6} d="M120 184V88Q120 68 140 68Q160 68 160 88V184Z" /><D w={6} d="M140 68V50M126 50H154" /></>}
        {s === 'both' && <><D k="go" w={8} d="M52 34Q80 12 108 34M108 16V34H90" /><D k="go" w={8} d="M112 34Q140 12 168 34M168 16V34H150" /><Guy x={240} y={184} /></>}
        {s === 'feel' && <><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'check' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'broken' && <><D k="bad" w={7} d="M96 92L118 134M118 92L96 134" /><Cross x={310} y={90} /></>}
        {s === 'gas' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <><D k="sheet" w={6} d="M90 184V88Q90 68 110 68Q130 68 130 88V184Z" /><D w={6} d="M110 68V50M96 50H124" /><Cross x={310} y={90} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'torch' && <><Btn main onClick={() => go({ step: 'both' })}>토치 둘 다 잠갔어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>안 꺼지거나 손댈 수 없어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'both' && <><Btn main onClick={() => go({ step: 'feel', minutes: 0 })}>통 두 개 다 잠갔어요</Btn><Btn onClick={() => go({ step: 'torch' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>안 꺼지거나 손댈 수 없어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>뜨겁거나 떨리거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'feel' && <><Count name="지난 시간" n={v.minutes} max={most * 3} step={10} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'check', on: [], before: s })}>차가워요. 토치 보기</Btn><Btn onClick={() => go({ step: 'both' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>뜨겁거나 떨리거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'check' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end' })}>다 맞아요</Btn><Btn onClick={() => go({ step: 'broken' })}>타거나 망가졌거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.before })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>뜨겁거나 떨리거나 모르겠어요</Btn></>}
      {s === 'broken' && <><Btn main onClick={() => go({ step: 'check', on: [] })}>바꿨어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'check' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>뜨겁거나 떨리거나 모르겠어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.prev, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go({ step: 'check', on: [], before: s })}>새 통이 왔어요. 토치 보기</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.back, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>처음부터</Btn><Btn onClick={() => go({ step: 'check' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', prev: s, called: false })}>뜨겁거나 떨리거나 모르겠어요</Btn></>}
    </Page>
  );
}

/* ── 눈이 따가울 때 ── */

const ARC = ['콘택트렌즈를 뺐어요', '오늘은 용접을 더 안 해요', '전에 남은 마취 안약을 안 넣었어요', '집에는 다른 분이 데려다줘요'];

/** 눈에 박힌 것과 흐리게 보이는 것부터 묻는다. 비비지 않고, 시간이 지나도 아프면 안과에 간다. */
export function ArcEye({ thumb = false, most = 24, checks = ARC }: P & { /** 눈을 쉰 뒤 다시 물을 때까지의 시간(시간) */ most?: number; checks?: string[] } = {}) {
  type Step = 'ask' | 'stuck' | 'sight' | 'care' | 'wait' | 'doctor' | 'end';
  type V = { step: Step; hours: number; back: Step; prev: Step; on: string[] };
  const start: V = { step: 'ask', hours: 0, back: 'ask', prev: 'ask', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ stuck: { step: 'stuck', back: 'ask' }, sight: { step: 'sight' }, care1: { step: 'care', on: checks.slice(0, 2) }, set1: { step: 'care', on: checks.slice(0, 4) }, wait: { step: 'wait', hours: 8 }, due: { step: 'wait', hours: 24 }, doctor: { step: 'doctor', back: 'sight' }, end: { step: 'end', prev: 'wait' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ask: '눈에 뭐가 튀어 들어갔나요?', stuck: '빼지 말고 지금 안과에 가요', sight: '한 눈씩 가려 봐요. 흐리게 보이나요?', care: left > 0 ? '두 눈을 쉬게 해요' : '어두운 데서 쉬어요', wait: v.hours >= most ? '아직 아프거나 흐린가요?' : '눈을 어둡게 해 둬요', doctor: '오늘 안과에 가요', end: '다음 일 전에 용접면을 봐요' }[s];
  const sub = { ask: '쇳가루는 모래처럼 느껴져요. 비비지 않아요', stuck: '누르지 않게 가려요. 운전은 다른 분이 해요', sight: '어제보다 안 보여도 그렇다고 해요', care: left > 0 ? `${left}가지 남았어요` : '용접 불빛은 몇 시간 뒤에 아파요', wait: v.hours >= most ? '잠깐 전등을 봐요' : '색안경을 써도 돼요. 아프면 약사에게 물어봐요', doctor: '용접했다는 것과 언제였는지 말해요', end: '유리 금을 보고, 옆 사람 앞에도 가림막을 세워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ stuck: '눈에 박힘', sight: '보이는지', care1: '챙기는 중', set1: '다 챙김', wait: '쉬는 중', due: '다시 묻기', doctor: '안과로', end: '마침' }} off="인터넷이 없어도 볼 수 있어요." over="용접한 뒤 눈이 따가울 때" say={say} sub={sub} big={s === 'stuck' || s === 'doctor'} h={196}
      label={{ ask: '눈으로 작은 조각이 날아옴', stuck: '눈에 쇳조각이 박혀 있음', sight: '한 눈으로 벽의 글줄을 보는 중', care: `쉬는 눈. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, wait: `어두운 방에서 쉬는 중. ${most}시간 가운데 ${v.hours}시간`, doctor: '두 분이 안과로 가는 중', end: '용접면을 쓴 사람' }[s]}
      pic={<>{(s === 'ask' || s === 'stuck' || s === 'sight' || s === 'care' || s === 'wait' || s === 'end') && <D w={6} d="M10 184H410" />}
        {(s === 'ask' || s === 'stuck' || s === 'sight' || s === 'care') && <><Dot x={110} y={90} r={56} k="sheet" w={6} /><D w={6} d="M66 90Q94 62 122 90Q94 118 66 90Z" /></>}
        {s === 'ask' && <><D k="bad" w={7} d="M180 60L160 76M190 90H168M180 120L160 106" /><T x={340} y={100}>?</T></>}
        {s === 'stuck' && <><D k="bad" w={8} d="M94 90L40 60" /><D k="go" w={7} d="M30 40H70" /><Guy x={290} y={184} /></>}
        {s === 'sight' && <><D k="soft" w={7} d="M240 50H300M250 76H290M258 102H282" /><T x={340} y={100}>?</T></>}
        {s === 'care' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'wait' && <><D k="sheet" w={6} d="M30 184V50H220V184" /><Guy x={120} y={184} k="off" /><Bar x={290} end={400} y={124} part={v.hours / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.hours} / ${most}시간`}</T></>}
        {s === 'doctor' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'end' && <><Guy x={130} y={184} /><D k="sheet" w={6} d="M106 84H154V112H106Z" /><Done x={312} y={96} /></>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'stuck', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'sight' })}>아니에요</Btn></>}
      {s === 'stuck' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>의사가 봤어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'sight' && <><Btn onClick={() => go({ step: 'doctor', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'care', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'stuck', back: s })}>눈에 뭐가 들어간 것 같아요</Btn></>}
      {s === 'care' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'wait', hours: 0 })}>쉬기 시작하기</Btn><Btn onClick={() => go({ step: 'sight' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'stuck', back: s })}>눈에 뭐가 들어간 것 같아요</Btn><Btn onClick={() => go({ step: 'doctor', back: s })}>더 아프거나 덜 보여요</Btn></>}
      {s === 'wait' && <><Count name="지난 시간" n={v.hours} max={most * 3} step={4} unit="시간" thumb={thumb} onSet={(hours) => go({ hours }, false)} /><Btn main off={v.hours < most} onClick={() => go({ step: 'end', prev: s })}>안 아프고 잘 보여요</Btn>{v.hours >= most && <Btn onClick={() => go({ step: 'doctor', back: s })}>아직 아프거나 더하거나 모르겠어요</Btn>}{v.hours < most && <Btn onClick={() => go({ step: 'doctor', back: s })}>더 아프거나 덜 보여요</Btn>}<Btn onClick={() => go({ step: 'care' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'stuck', back: s })}>눈에 뭐가 들어간 것 같아요</Btn></>}
      {s === 'doctor' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>의사가 봤어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다른 분</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

/* ── 그라인더 날 ── */

const WHE = ['덮개를 달아 내 쪽을 막았어요', '날에 적힌 회전수가 그라인더보다 낮지 않아요', '보안경과 얼굴 가리개를 썼어요', '불티 가는 쪽에 사람과 탈 것이 없어요'];

/** 떨어뜨렸거나 둔한 소리가 나는 날은 쓰지 않는다. 빈 채로 돌려 본 다음에 갈고, 깨졌으면 맞은 분이 있는지 묻는다. */
export function WheelRing({ thumb = false, one = 1, most = 3, number = '119', checks: own = WHE }: P & { /** 일하기 전에 빈 채로 돌릴 시간(분) */ one?: number; /** 날을 바꾼 뒤 빈 채로 돌릴 시간(분) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'ring' | 'toss' | 'ready' | 'test' | 'bad' | 'work' | 'stop' | 'broke' | 'bleed' | 'hosp' | 'eye' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; fresh: boolean; back: Step; prev: Step; before: Step; broken: Step; tossed: Step; faint: boolean; on: string[] };
  const start: V = { step: 'look', minutes: 0, fresh: false, back: 'look', prev: 'look', before: 'look', broken: 'look', tossed: 'look', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ring: { step: 'ring', fresh: true }, toss: { step: 'toss', tossed: 'ring' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, test: { step: 'test', fresh: true, minutes: 1 }, ran1: { step: 'test', fresh: true, minutes: 3 }, bad: { step: 'bad', prev: 'test' }, work: { step: 'work' }, stop: { step: 'stop' }, broke: { step: 'broke', broken: 'work' }, bleed: { step: 'bleed', back: 'work' }, hosp: { step: 'hosp', back: 'work' }, eye: { step: 'eye', back: 'work' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'work' }, press: { step: 'press', back: 'work' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const few = v.minutes < (v.fresh ? most : one);
  const spots = v.fresh ? most : one;
  const say = { look: '날을 바꿨거나 떨어뜨렸나요?', ring: '두드려 봐요. 둔한 소리, 금, 지난 날짜, 떨어뜨린 일이 있나요?', toss: '이 날은 쓰지 않아요', ready: left > 0 ? '켜기 전에 봐요' : '먼저 빈 채로 돌려요', test: few ? `${spots}분 동안 빈 채로 돌려요` : '고르게 도나요?', bad: '끄고 멈출 때까지 잡고 있어요', work: '그 날에 맞는 면으로만 갈아요', stop: '날이 멈출 때까지 내려놓지 않아요', broke: '맞은 분이 있나요?', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', eye: '빼지 말고 지금 안과에 가요', rest: '그라인더를 다시 본 다음에 써요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '코드를 뽑고 마른 데 둬요' }[s];
  const sub = { look: '코드를 뽑고 봐요', ring: '손가락에 걸고 나무 자루로 가볍게 두드려요', toss: '아무도 못 쓰게 표시해서 버려요', ready: left > 0 ? `${left}가지 남았어요` : '두 손으로 잡고 몸에서 떼요', test: few ? '날이 도는 쪽에 아무도 서지 않아요' : '쇠에 대기 전에 한 번 더 들어 봐요', bad: '날을 빼기 전에 코드를 뽑아요', work: '자르는 날은 옆으로 밀지 않아요', stop: '꺼도 한참 더 돌아요', broke: '기계부터 꺼요. 배, 가슴, 목도 봐요', bleed: '기계부터 꺼요. 가슴이나 배를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', eye: '비비거나 세게 씻지 않아요. 누르지 않게 가려요', rest: '코드를 뽑고 쓰지 말라고 적어 둬요', still: '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '날 위에 아무것도 올리지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ring: '두드려 보기', toss: '쓰지 않음', ready1: '챙기는 중', set1: '모두 챙김', test: '빈 채로 도는 중', ran1: '다 돌려 봄', bad: '떨림', work: '가는 중', stop: '멈추는 중', broke: '날이 깨짐', bleed: '베임', hosp: '병원으로', eye: '눈에 들어감', rest: '다시 보기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="그라인더 날" say={say} sub={sub} big={s === 'toss' || s === 'bad' || s === 'broke' || s === 'bleed' || s === 'hosp' || s === 'eye' || s === 'still' || s === 'press'} h={196}
      label={{ look: '그라인더 날', ring: '날을 두드려 소리를 듣는 중', toss: '금이 간 날', ready: `덮개가 있는 그라인더. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, test: `날이 빈 채로 도는 중. ${spots}분 가운데 ${v.minutes}분`, bad: '날이 떨림', work: '불티가 일하는 분 반대쪽으로 튐', stop: '날이 아직 도는 중', broke: '날 조각이 튀어 나감', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', eye: '눈에 쇳조각이 박혀 있음', rest: '그라인더를 아무도 쓰지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '날이 멈춰 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'ring') && <><Dot x={110} y={104} r={56} k="line" w={7} /><Dot x={110} y={104} r={9} k="line" w={6} /></>}
        {s === 'look' && <T x={340} y={100}>?</T>}
        {s === 'ring' && <><D k="go" w={7} d="M190 60L160 80M196 52L210 44" /><D k="go" w={6} d="M186 100Q198 108 186 116M204 92Q222 108 204 124" /><T x={340} y={100}>?</T></>}
        {s === 'toss' && <><Dot x={110} y={104} r={56} k="bad" w={7} /><Dot x={110} y={104} r={9} k="bad" w={6} /><D k="bad" w={7} d="M110 50L124 74L102 88" /><Cross x={310} y={90} /></>}
        {(s === 'ready' || s === 'test' || s === 'bad' || s === 'work' || s === 'stop') && <><Dot x={110} y={110} r={46} k="line" w={7} /><Dot x={110} y={110} r={9} k="line" w={6} /><D k="sheet" w={6} d="M156 92H230V120H156Z" /></>}
        {s === 'ready' && <><D k="go" w={8} d="M50 104Q54 46 110 46Q166 46 170 104" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'test' && <><D k="go" w={8} d="M50 104Q54 46 110 46Q166 46 170 104" /><Bar x={290} end={400} y={124} part={v.minutes / (v.fresh ? most : one)} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${v.fresh ? most : one}분`}</T></>}
        {s === 'bad' && <><D k="bad" w={6} d="M44 80L32 110L44 140M30 92L20 110L30 128" /><Guy x={300} y={184} /></>}
        {s === 'work' && <><D k="go" w={8} d="M50 104Q54 46 110 46Q166 46 170 104" /><D k="bad" w={6} d="M70 156L44 166M84 166L64 180M56 142L28 146" /><Guy x={300} y={184} /></>}
        {s === 'stop' && <><D k="go" w={8} d="M50 104Q54 46 110 46Q166 46 170 104" /><Dot x={320} y={86} r={34} k="sheet" w={7} /><D w={6} d="M320 64V88L336 98" /></>}
        {s === 'broke' && <><D k="bad" w={7} d="M50 60L90 40L96 80ZM120 110L160 96L150 140ZM40 130L80 124L66 164Z" /><Guy x={260} y={184} k="sheet" /><T x={340} y={100}>?</T></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'eye' && <><Dot x={110} y={90} r={56} k="sheet" w={6} /><D w={6} d="M66 90Q94 62 122 90Q94 118 66 90Z" /><D k="bad" w={8} d="M94 90L40 60" /><Guy x={290} y={184} /></>}
        {s === 'rest' && <><Dot x={110} y={104} r={56} k="line" w={7} /><Dot x={110} y={104} r={9} k="line" w={6} /><Cross x={310} y={90} /></>}
        {s === 'end' && <><Dot x={110} y={120} r={50} k="sel" w={7} /><Dot x={110} y={120} r={9} k="sel" w={6} /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'ring', fresh: true, before: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', fresh: false, on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ring' && <><Btn onClick={() => go({ step: 'toss', tossed: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: v.before })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'toss' && <><Btn main onClick={() => go({ step: 'ring', fresh: true })}>다른 날을 가져왔어요</Btn><Btn onClick={() => go({ step: v.tossed })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'test', minutes: 0 })}>빈 채로 켜기</Btn><Btn onClick={() => go({ step: v.fresh ? 'ring' : 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'toss', tossed: s })}>금이 갔거나 떨어뜨렸어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'test' && <><Count name="지난 시간" n={v.minutes} max={most * 4} step={1} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={few} onClick={() => go({ step: 'work' })}>고르게 돌아요</Btn><Btn onClick={() => go({ step: 'bad', prev: s })}>떨거나 소리가 이상하거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'broke', broken: s })}>날이 깨져 튀었어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bad' && <><Btn main onClick={() => go({ step: 'ring', fresh: true, before: s })}>날 다시 보기</Btn><Btn onClick={() => go({ step: v.prev, before: 'look' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'broke', broken: s })}>날이 깨져 튀었어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'work' && <><Btn main onClick={() => go({ step: 'stop' })}>다 갈았어요</Btn><Btn onClick={() => go({ step: 'bad', prev: s })}>떨거나 소리가 이상하거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'test' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'toss', tossed: s })}>금이 갔거나 떨어뜨렸어요</Btn><Btn onClick={() => go({ step: 'broke', broken: s })}>날이 깨져 튀었어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'end' })}>날이 멈췄어요</Btn><Btn onClick={() => go({ step: 'work' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'toss', tossed: s })}>금이 갔거나 떨어뜨렸어요</Btn><Btn onClick={() => go({ step: 'broke', broken: s })}>날이 깨져 튀었어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'broke' && <><Btn onClick={() => go({ step: 'bleed', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ring', fresh: true, before: s })}>아니에요</Btn><Btn onClick={() => go({ step: v.broken, before: 'look' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 멈추거나 잘렸거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'eye' && <><Btn main onClick={() => go({ step: v.back === 'test' ? 'stop' : v.back === 'work' ? 'stop' : v.back })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go({ step: 'ring', fresh: true, before: s })}>다시 봤어요. 새 날 보기</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'bleed', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 날</Btn><Btn onClick={() => go({ step: 'stop' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 빈 통 자르기 ── */

const DRU = ['뚜껑과 구멍을 모두 열었어요', '안이 깨끗하고 마르고 냄새가 없어요', '통에 앉거나 기댄 분이 없어요', '밖이나 바람이 통하는 데 있어요'];

/** 무엇이 들었는지 모르거나 기름이 들었던 통은 불로 자르지 않는다. 차갑게 자르거나 업체에 맡긴다. */
export function DrumWeld({ thumb = false, number = '119', checks: own = DRU }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'what' | 'held' | 'away' | 'cold' | 'pro' | 'ready' | 'weld' | 'halt' | 'fire' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; last: Step; paper: boolean; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'what', back: 'what', prev: 'what', before: 'what', last: 'what', paper: false, faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ held: { step: 'held' }, away: { step: 'away' }, cold: { step: 'cold' }, pro: { step: 'pro' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, weld: { step: 'weld' }, halt: { step: 'halt' }, fire: { step: 'fire', prev: 'weld' }, out1: { step: 'fire', prev: 'weld', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'fire', prev: 'weld' }, press: { step: 'press', back: 'fire', prev: 'weld' }, end: { step: 'end', last: 'cold' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { what: '무엇이 들었던 통인지 알아요?', held: '기름, 연료, 페인트, 신나, 약품이었나요?', away: '불로 자르지 않아요', cold: '불 없이 잘라요', pro: '통을 씻는 업체에 맡겨요', ready: left > 0 ? '불을 켜기 전에 봐요' : '시작해도 돼요', weld: '양 끝이 아니라 옆에 서요', halt: '불을 끄고 물러나요', fire: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '통을 아무도 건드리지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '남은 것을 어디에 버리는지 구청에 물어봐요' }[s];
  const sub = { what: '다른 것을 다시 담았을 수도 있어요', held: '밀가루나 설탕 가루도 탈 수 있어요', away: '비어 보여도 터질 수 있어요. 물로 헹구는 것으로는 모자라요', cold: '불티가 안 나는 가위로 잘라요. 그라인더는 안 돼요', pro: '씻고 가스를 재서 종이에 적어 줘요', ready: left > 0 ? `${left}가지 남았어요` : '안에서 냄새나 연기가 나면 바로 멈춰요', weld: '터지면 양 끝이 먼저 날아가요', halt: '통 안을 들여다보지 않아요', fire: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '무엇이 들었는지 소방대에 물어봐요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '안에 있던 것을 하수구에 버리지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ held: '무엇이 들었나', away: '불로 안 자름', cold: '차갑게 자르기', pro: '업체에 맡기기', ready1: '챙기는 중', set1: '모두 챙김', weld: '자르는 중', halt: '냄새가 남', fire: '모두 나옴', out1: '소방대 기다리기', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="드럼통이나 탱크 자르고 용접하기" say={say} sub={sub} big={s === 'away' || s === 'halt' || s === 'fire' || s === 'still' || s === 'press'} h={196}
      label={{ what: '닫힌 드럼통', held: '물방울이 그려진 드럼통', away: '드럼통을 자르지 않음', cold: '불 없이 가위로 드럼통을 자르는 중', pro: '트럭이 드럼통을 싣고 감', ready: `뚜껑을 연 드럼통. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, weld: '드럼통에서 불티가 남. 한 분이 옆에 섬', halt: '통에서 연기가 나옴. 한 분이 물러남', fire: '모두 밖에서 전화하는 중', rest: '드럼통이 혼자 있음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '둘로 나눈 드럼통' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'what' || s === 'held' || s === 'away' || s === 'cold' || s === 'ready' || s === 'weld' || s === 'halt' || s === 'rest') && <><D k="sheet" w={6} d="M60 184V76H160V184Z" /><D w={6} d="M60 110H160M60 150H160" /></>}
        {s === 'what' && <T x={340} y={100}>?</T>}
        {s === 'held' && <><D k="bad" w={7} d="M110 120Q92 142 92 150Q92 166 110 166Q128 166 128 150Q128 142 110 120Z" /><T x={340} y={100}>?</T></>}
        {s === 'away' && <Cross x={310} y={90} />}
        {s === 'cold' && <><D k="go" w={8} d="M150 60L210 30M150 60L210 90M150 60L120 74" /><Guy x={290} y={184} /></>}
        {s === 'pro' && <><D k="sheet" w={6} d="M40 170V90H150L190 130V170Z" /><Dot x={76} y={172} r={12} k="line" w={6} /><Dot x={156} y={172} r={12} k="line" w={6} /><D k="soft" w={6} d="M270 70H360V120H270ZM286 88H344M286 104H326" /></>}
        {s === 'ready' && <><D k="go" w={7} d="M60 60L150 40" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'weld' && <><D k="bad" w={6} d="M150 66L164 48M162 76L184 66M140 62V42" /><Guy x={250} y={184} /></>}
        {s === 'halt' && <><D k="bad" w={7} d="M84 66Q72 50 84 36M110 66Q98 50 110 36M136 66Q124 50 136 36" /><Guy x={230} y={184} /><D k="go" w={7} d="M310 120H380M362 102L380 120L362 138" /></>}
        {s === 'fire' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <><D k="sheet" w={6} d="M30 184V120H100V184ZM120 184V120H190V184Z" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'what' && <><Btn onClick={() => go({ step: 'held' })}>확실히 알아요</Btn><Btn onClick={() => go({ step: 'away', before: s })}>몰라요</Btn></>}
      {s === 'held' && <><Btn onClick={() => go({ step: 'away', before: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [], paper: false })}>아니에요</Btn><Btn onClick={() => go({ step: 'what' })}>잘못 봤어요</Btn></>}
      {s === 'away' && <><Btn main onClick={() => go({ step: 'cold' })}>차갑게 자르거나 새로 사기</Btn><Btn onClick={() => go({ step: 'pro' })}>전문 업체에 맡기기</Btn><Btn onClick={() => go({ step: v.before })}>잘못 봤어요</Btn></>}
      {s === 'cold' && <><Btn main onClick={() => go({ step: 'end', last: s })}>불 없이 끝냈어요</Btn><Btn onClick={() => go({ step: 'away' })}>잘못 봤어요</Btn></>}
      {s === 'pro' && <><Btn main onClick={() => go({ step: 'ready', on: [], paper: true, before: 'what' })}>오늘 잰 종이를 받았어요</Btn><Btn onClick={() => go({ step: 'away' })}>잘못 봤어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'weld' })}>일 시작하기</Btn><Btn onClick={() => go({ step: v.paper ? 'pro' : 'held', before: 'what' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'away', before: s })}>냄새, 연기, 기름이 나와요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙거나 터졌어요</Btn></>}
      {s === 'weld' && <><Btn main onClick={() => go({ step: 'end', last: s })}>일이 끝났어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'halt' })}>냄새, 연기, 기름이 나와요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙거나 터졌어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'away', before: s })}>물러났어요</Btn><Btn onClick={() => go({ step: 'weld' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙거나 터졌어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'fire' && <>{!v.called && <Btn main onClick={() => go({ step: 'fire', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 다 꺼졌대요</Btn>}<Btn onClick={() => go({ step: v.prev, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>치웠어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'weld' ? 'halt' : v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.back, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'weld' ? 'halt' : v.back, faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 통</Btn><Btn onClick={() => go({ step: v.last })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fire', prev: s, called: false })}>불이 붙거나 터졌어요</Btn><Btn onClick={() => go({ step: 'still', on: [], back: s })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 용접기 감전 ── */

const SHO = ['선과 홀더에 벗겨진 데가 없어요', '전격방지기를 눌러 보니 움직여요', '집게를 용접할 쇠에 물렸어요', '전기를 내릴 수 있는 분이 가까이 있어요'];

/** 젖은 장갑과 벗겨진 선부터 본다. 감전된 분은 전기를 내리기 전에 만지지 않고, 나아 보여도 그날 병원에 간다. */
export function WeldShock({ thumb = false, number = '119', checks: own = SHO }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'wet' | 'dry' | 'ready' | 'weld' | 'cut' | 'live' | 'body' | 'doctor' | 'fix' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; faint: boolean; asked: boolean; on: string[] };
  const start: V = { step: 'wet', back: 'wet', prev: 'wet', faint: false, asked: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ dry: { step: 'dry' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, weld: { step: 'weld' }, cut: { step: 'cut', back: 'weld' }, live: { step: 'live', back: 'weld' }, body: { step: 'body', back: 'weld', prev: 'cut' }, doctor: { step: 'doctor', back: 'weld', prev: 'cut' }, fix: { step: 'fix' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'weld', prev: 'cut' }, press: { step: 'press', back: 'weld', prev: 'cut' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { wet: '장갑, 옷, 바닥이 젖었나요?', dry: '마른 것으로 바꾸고 마른 판 위에 서요', ready: left > 0 ? '켜기 전에 봐요' : '켜도 돼요', weld: '멈출 때마다 꺼요', cut: '전기부터 내려요', live: `만지지 않아요. ${number}에 전화해요`, body: '쓰러졌거나 데었거나 저리거나 가슴이 뛰나요?', doctor: '오늘 병원에서 심장을 봐요', fix: '용접기를 아무도 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '봉을 빼고 꺼요' }[s];
  const sub = { wet: '땀에 젖은 것도 젖은 것이에요', dry: '비를 맞으며 용접하지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '봉을 갈 때도 마른 장갑을 껴요', weld: '홀더를 겨드랑이에 끼우지 않아요', cut: '그 전에는 그 사람을 만지지 않아요. 큰 스위치를 내려요', live: '전기가 아직 흐른다고 말해요. 모두 물러나게 해요', body: '사다리에서 떨어진 것도 그렇다고 해요', doctor: '나아 보여도 가요. 한 분이 함께 가요', fix: '전기 기사나 만든 회사가 먼저 봐야 해요', still: '용접기에 감전됐다고 말하고, 전기를 내렸는지도 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '홀더를 쇠에 닿지 않게 걸어 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ dry: '젖음', ready1: '보는 중', set1: '모두 봄', weld: '용접하는 중', cut: '감전됨', live: '전기를 못 끔', body: '몸 보기', doctor: '병원으로', fix: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="용접기 감전" say={say} sub={sub} big={s === 'dry' || s === 'cut' || s === 'live' || s === 'body' || s === 'doctor' || s === 'still' || s === 'press'} h={196}
      label={{ wet: '용접 장갑과 물방울', dry: '마른 장갑으로 바꾸는 중', ready: `선이 달린 용접기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, weld: '봉 끝에서 불티가 남', cut: '큰 스위치로 손이 가는 중', live: '선 옆에 쓰러진 분이 있음. 아무도 만지지 않음', body: '몸이 어떤지 묻는 중', doctor: '두 분이 병원으로 가는 중', fix: '꺼 둔 용접기', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '용접기를 끄고 선을 정리함' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'doctor' && <D w={6} d="M10 184H410" />}
        {(s === 'wet' || s === 'dry') && <D k="sel" w={7} d="M60 150V90H84V60H100V90H110V52H126V90H150V150Z" />}
        {s === 'wet' && <><D k="go" w={7} d="M190 60Q178 76 190 84Q202 76 190 60ZM220 90Q208 106 220 114Q232 106 220 90Z" /><T x={340} y={100}>?</T></>}
        {s === 'dry' && <><D k="go" w={7} d="M190 70Q204 60 218 70Q232 80 246 70M190 100Q204 90 218 100Q232 110 246 100" /><Guy x={310} y={184} /></>}
        {(s === 'ready' || s === 'weld' || s === 'cut' || s === 'fix' || s === 'end') && <><D k="sheet" w={6} d="M40 184V112H130V184Z" /><D w={6} d="M58 132H112M58 148H90" /><D w={7} d="M130 150H176V112L206 92" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'weld' && <><D k="bad" w={6} d="M216 82L228 66M222 94H240M208 78V60" /><Guy x={290} y={184} /></>}
        {s === 'cut' && <><D k="bad" w={8} d="M176 62L160 84H180L164 106" /><D k="go" w={8} d="M320 130V62M302 80L320 60L338 80" /><Guy x={250} y={184} k="off" /></>}
        {s === 'live' && <><Lie x={110} y={160} /><D k="bad" w={8} d="M176 60L160 84H180L164 108" /><Cross x={250} y={60} /><Ring x={320} y={50} no={number} /></>}
        {s === 'body' && <><Guy x={130} y={184} k="off" /><D k="bad" w={7} d="M90 110L78 126H92L80 142" /><T x={340} y={100}>?</T></>}
        {s === 'doctor' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'fix' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'wet' && <><Btn onClick={() => go({ step: 'dry' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'cut', back: s })}>찌릿했거나 감전됐어요</Btn></>}
      {s === 'dry' && <><Btn main onClick={() => go({ step: 'wet' })}>바꿨어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'wet' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'cut', back: s })}>찌릿했거나 감전됐어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'weld' })}>용접 시작하기</Btn><Btn onClick={() => go({ step: 'wet' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'cut', back: s })}>찌릿했거나 감전됐어요</Btn></>}
      {s === 'weld' && <><Btn main onClick={() => go({ step: 'end' })}>용접이 끝났어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'cut', back: s })}>찌릿했거나 감전됐어요</Btn></>}
      {s === 'cut' && <><Btn main onClick={() => go({ step: 'body', prev: s })}>전기를 내렸어요</Btn>{!v.asked && <Btn onClick={() => go({ step: 'live', asked: true })}>전기를 못 내려요</Btn>}{v.asked && <Btn onClick={() => go({ step: 'live' })}>전기를 못 내려요</Btn>}<Btn onClick={() => go({ step: v.back, asked: false })}>잘못 눌렀어요</Btn></>}
      {s === 'live' && <><Btn main onClick={() => go({ step: 'body', prev: s })}>전기를 내렸어요</Btn><Btn onClick={() => go({ step: 'fix', asked: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'cut' })}>잘못 눌렀어요</Btn></>}
      {s === 'body' && <>{!v.asked && <Btn onClick={() => go({ step: 'still', on: [], asked: true })}>그렇거나 모르겠어요</Btn>}{v.asked && <Btn onClick={() => go({ step: 'still', on: [] })}>그렇거나 모르겠어요</Btn>}<Btn onClick={() => go({ step: 'doctor' })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'doctor' && <><Btn main onClick={() => go({ step: 'fix', asked: false })}>병원이나 구급대에 맡겼어요</Btn>{!v.asked && <Btn onClick={() => go({ step: 'still', on: [], asked: true })}>나빠지거나 모르겠어요</Btn>}{v.asked && <Btn onClick={() => go({ step: 'still', on: [] })}>나빠지거나 모르겠어요</Btn>}<Btn onClick={() => go({ step: 'body' })}>잘못 눌렀어요</Btn></>}
      {s === 'fix' && <><Btn main onClick={() => go(start)}>고쳤어요</Btn><Btn onClick={() => go({ step: 'cut', back: s })}>찌릿했거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'body', prev: s })}>이제 아프거나 모르겠어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'fix', faint: false, on: [], asked: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'body', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'fix', faint: false, on: [], asked: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 일</Btn><Btn onClick={() => go({ step: 'weld' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'cut', back: s })}>찌릿했거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'body', prev: s })}>이제 아프거나 모르겠어요</Btn></>}
    </Page>
  );
}

/* ── 용접 연기 ── */

const FUM = ['연기 빨아들이는 기계를 가까이 대고 켰어요', '용접 연기용 방진마스크를 썼어요', '바람이 연기를 내 반대쪽으로 보내요', '나를 볼 수 있는 분이 있어요'];

/** 아연과 칠은 벗기고 바람이 안 통하는 데서는 용접하지 않는다. 밤에 열이 나면 용접했다고 말하고 병원에 간다. */
export function FumeFever({ thumb = false, number = '119', checks: own = FUM }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'coat' | 'strip' | 'room' | 'move' | 'ready' | 'weld' | 'ache' | 'night' | 'sick' | 'inside' | 'vent' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; stripped: boolean; ended: boolean; faint: boolean; found: boolean; on: string[] };
  const start: V = { step: 'coat', back: 'coat', prev: 'coat', before: 'coat', stripped: false, ended: false, faint: false, found: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ strip: { step: 'strip' }, room: { step: 'room' }, move: { step: 'move' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, weld: { step: 'weld' }, ache: { step: 'ache', back: 'weld' }, night: { step: 'night' }, sick: { step: 'sick' }, inside: { step: 'inside', prev: 'weld' }, vent: { step: 'vent' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'weld' }, press: { step: 'press', back: 'weld' }, end: { step: 'end', before: 'night' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { coat: '아연 도금이나 칠을 한 쇠인가요?', strip: '용접할 데의 겉을 벗겨요', room: '탱크 안, 구덩이, 막힌 방인가요?', move: '여기서 용접하지 않아요. 밖으로 옮겨요', ready: left > 0 ? '시작하기 전에 봐요' : '시작해도 돼요', weld: '연기가 얼굴로 오면 멈춰요', ache: '지금 맑은 공기로 나가요', night: '오늘 밤 열, 오한, 기침이 있나요?', sick: '용접했다고 말하고 병원에 가요', inside: `들어가지 않아요. ${number}에 전화해요`, vent: '아직 아무도 들어가지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '먹기 전에 손과 얼굴을 씻어요' }[s];
  const sub = { coat: '아연 도금은 잿빛 얼룩이 있어요', strip: '벗길 때도 방진마스크를 써요. 옛 칠에는 납이 있을 수 있어요', room: '용접 가스가 공기를 밀어낼 수 있어요', move: '못 옮기면 가스를 재는 업체에 맡겨요', ready: left > 0 ? `${left}가지 남았어요` : '얼굴을 연기 위에 두지 않아요', weld: '쇠에 붙는 하얀 가루는 아연이에요', ache: '오늘은 용접을 더 하지 않아요', night: '몇 시간 뒤에 감기처럼 시작해요', sick: '아연, 칠, 다른 쇠붙이였는지 말해요. 혼자 있지 않아요', inside: '밖에서 가스를 잠그고 열 수 있는 데를 열어요', vent: '구조대가 들어가도 된다고 할 때까지 바람을 통해요', still: '용접 연기나 가스라고 말해요. 맑은 공기에 있게 해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '옷을 갈아입어요. 며칠 안에 기침이 나면 병원에 가요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ strip: '벗기는 중', room: '막힌 데인가', move: '옮기기', ready1: '챙기는 중', set1: '모두 챙김', weld: '용접하는 중', ache: '어지러움', night: '밤에 몸 보기', sick: '열이 남', inside: '안에 쓰러짐', vent: '바람 통하기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="용접 연기" say={say} sub={sub} big={s === 'strip' || s === 'move' || s === 'ache' || s === 'sick' || s === 'inside' || s === 'vent' || s === 'still' || s === 'press'} h={196}
      label={{ coat: '겉을 입힌 철판', strip: '용접할 데의 겉을 벗기는 중', room: '막힌 방 안의 쇠', move: '일감을 방 밖으로 옮기는 중', ready: `철판 옆의 연기 빨아들이는 입구. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, weld: '연기를 빨아들이는 중', ache: '방에서 나가는 중', night: '밤에 집에 있는 분', sick: '열이 나서 누움. 한 분이 곁에 있음', inside: '막힌 방에 쓰러진 분이 있음. 아무도 들어가지 않음', vent: '방에 바람을 통하는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '용접한 철판' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'coat' || s === 'strip') && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><D w={6} d="M50 168V184M190 168V184" /></>}
        {s === 'coat' && <><D k="go" w={7} d="M50 130H70M90 130H110M130 130H150M170 130H190" /><T x={340} y={100}>?</T></>}
        {s === 'strip' && <><Dot x={130} y={116} r={28} k="line" w={7} /><Dot x={130} y={116} r={6} k="line" w={6} /><D k="sel" w={7} d="M160 100H220V126H160Z" /><Guy x={300} y={184} /></>}
        {(s === 'room' || s === 'move' || s === 'inside' || s === 'vent') && <D k="sheet" w={6} d="M20 184V34H230V184" />}
        {s === 'room' && <><D k="sheet" w={6} d="M50 150H200V168H50Z" /><T x={340} y={100}>?</T></>}
        {s === 'move' && <><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /><Guy x={130} y={184} /></>}
        {s === 'ready' && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><D w={6} d="M50 168V184M190 168V184" /><D k="go" w={7} d="M150 60L190 36V96L150 72ZM190 66H222" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'weld' && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><D w={6} d="M50 168V184M190 168V184" /><D k="bad" w={7} d="M84 128Q72 112 84 98Q96 84 84 68M112 128Q100 112 112 98Q124 84 112 68" /><D k="go" w={7} d="M150 60L190 36V96L150 72ZM190 66H222" /><Guy x={290} y={184} /></>}
        {s === 'ache' && <><D k="sheet" w={6} d="M30 184V46H120V184" /><Guy x={190} y={184} k="off" /><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /></>}
        {s === 'night' && <><Guy x={120} y={184} /><D k="soft" w={7} d="M200 50Q180 84 214 104Q176 108 168 78Q166 54 200 50Z" /><T x={340} y={100}>?</T></>}
        {s === 'sick' && <><Lie x={130} y={160} /><D k="bad" w={8} d="M200 54V108" /><Dot x={200} y={120} r={11} k="bad" w={7} /><Guy x={300} y={184} /></>}
        {s === 'inside' && <><Lie x={120} y={160} /><Cross x={278} y={90} /><Ring x={328} y={50} no={number} /></>}
        {s === 'vent' && <><D k="go" w={7} d="M50 80Q72 64 94 80Q116 96 138 80M50 116Q72 100 94 116Q116 132 138 116" /><D k="go" w={7} d="M250 106H350M332 88L350 106L332 124" /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M30 150H210V168H30Z" /><D w={6} d="M50 168V184M190 168V184" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'coat' && <><Btn onClick={() => go({ step: 'strip' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'room', stripped: false })}>아니에요</Btn></>}
      {s === 'strip' && <><Btn main onClick={() => go({ step: 'room', stripped: true })}>맨 쇠가 나오게 벗겼어요</Btn><Btn onClick={() => go({ step: 'coat' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>어지럽거나 기침하거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'room' && <><Btn onClick={() => go({ step: 'move' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: v.stripped ? 'strip' : 'coat' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>어지럽거나 기침하거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'move' && <><Btn main onClick={() => go({ step: 'room' })}>옮겼어요</Btn><Btn onClick={() => go({ step: 'room' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>어지럽거나 기침하거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'weld' })}>용접 시작하기</Btn><Btn onClick={() => go({ step: 'room' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>어지럽거나 기침하거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'weld' && <><Btn main onClick={() => go({ step: 'night', ended: true })}>용접이 끝났어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>어지럽거나 기침하거나 숨이 차요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'ache' && <><Btn main onClick={() => go({ step: v.back === 'vent' ? 'vent' : 'night', ended: false })}>나오니 나아졌어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>숨이 차거나 나빠지거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'night' && <><Btn onClick={() => go({ step: 'sick' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end', before: s })}>아니에요</Btn>{v.ended && <Btn onClick={() => go({ step: 'weld' })}>잘못 눌렀어요</Btn>}<Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
      {s === 'sick' && <><Btn main onClick={() => go({ step: 'end', before: s })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', back: s, before: s, on: [] })}>숨이 차거나 나빠지거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'night' })}>잘못 눌렀어요</Btn></>}
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'still', found: true, on: [] })}>밖으로 나왔어요</Btn><Btn onClick={() => go({ step: 'vent' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'vent' && <><Btn main onClick={() => go(start)}>들어가도 된대요</Btn><Btn onClick={() => go({ step: 'ache', back: s })}>어지럽거나 기침하거나 숨이 차요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.found ? 'vent' : v.back === 'vent' ? 'vent' : v.back === 'sick' ? 'end' : 'night', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.found ? 'inside' : v.back === 'sick' ? 'sick' : 'ache', on: [], found: false })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.found ? 'vent' : v.back === 'vent' ? 'vent' : v.back === 'sick' ? 'end' : 'night', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 것</Btn><Btn onClick={() => go({ step: v.before })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', prev: s })}>안에 쓰러진 분이 있어요</Btn></>}
    </Page>
  );
}

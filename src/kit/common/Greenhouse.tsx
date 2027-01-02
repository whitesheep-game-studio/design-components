import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 비닐하우스 여덟 종(WSDS 1.89.0). 하우스에서 일하는 분이 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 아프거나 다쳤다는 단추는 재기 전에도 누를 수 있다.
 * 온도·시간·날수·범위와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 앞에서 본 하우스. 가운데가 x다. bent는 지붕이 내려앉은 모양이다. */
const House = ({ x, k = 'sheet', bent }: { x: number; k?: K; bent?: boolean }) => <g transform={`translate(${x} 184)`}><D k={k} w={6} d="M-110 0V-64Q-104 -140 0 -140Q104 -140 110 -64V0Z" /><D k={bent ? 'bad' : 'line'} w={5} d={bent ? 'M-62 -132Q0 -70 62 -132M-56 0L-34 -84M56 0L32 -80' : 'M-56 0V-126M56 0V-126'} /></g>;
/** 온풍기와 굴뚝. 굴뚝의 색이 k다. */
const Heater = ({ x, k = 'line' }: { x: number; k?: K }) => <g transform={`translate(${x} 184)`}><D k="sel" w={5} d="M-32 0V-54H32V0Z" /><D k={k} w={9} d="M16 -54V-112" /></g>;
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 하우스 더위 ── */

/** 안 잰 온도는 안 잼이라고 보인다. 어지러우면 재는 것보다 먼저 데리고 나온다. */
export function HotHouse({ thumb = false, most = 20, shift = 120, high = 33, number = '119' }: P & { /** 한 번에 쉴 시간(분) */ most?: number; /** 쉬기 전까지 일할 시간(분) */ shift?: number; /** 이 온도부터 나눠서 일한다(도) */ high?: number; number?: string } = {}) {
  type Step = 'read' | 'work' | 'rest' | 'ask' | 'cool' | 'still' | 'press' | 'end';
  type V = { step: Step; temp: number | null; minutes: number; back: Step; ill: boolean; given: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'read', temp: null, minutes: 0, back: 'read', ill: false, given: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ high: { step: 'read', temp: 36 }, mild: { step: 'read', temp: 27 }, work: { step: 'work', temp: 36, minutes: 60 }, due: { step: 'work', temp: 36, minutes: 120 }, rest: { step: 'rest', minutes: 10 }, ask: { step: 'ask' }, cool: { step: 'cool' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' }, ill: { step: 'end', ill: true }, hand: { step: 'end', given: true } })), { v, go } = desk, s = v.step;
  const checks = [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 길에서 구급대를 기다려요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.temp === null ? '안 잼' : `${v.temp}도`;
  const bare = v.temp === null;
  const fierce = (v.temp ?? 0) >= high;
  const say = { read: bare ? '안 온도부터 재요' : fierce ? `${high}도 이상이에요. 나눠서 일해요` : '물을 챙겨서 들어가요', work: v.minutes >= shift ? '나와서 쉴 시간이에요' : '일하면서 물을 마셔요', rest: v.minutes >= most ? '정한 만큼 쉬었어요' : '그늘에서 쉬어요', ask: '데리고 나와 이름을 불러요', cool: '몸을 식혀요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: v.given ? '맡겼어요' : v.ill ? '오늘은 더 일하지 않아요' : '오늘 일은 여기까지예요' }[s];
  const sub = { read: bare ? '밖보다 훨씬 더울 수 있어요' : fierce ? `${shift}분 일하면 ${most}분 넘게 쉬어요. 혼자 들어가지 않아요` : '더워지면 다시 재요', work: v.minutes >= shift ? '조금 남았어도 나와요' : '목이 안 말라도 마셔요', rest: v.minutes >= most ? '들어가기 전에 다시 재요' : '시원한 물을 마시고 모자를 벗어요', ask: '또렷이 대답하나요?', cool: '옷을 느슨하게 해요. 얼음은 목·겨드랑이·사타구니에. 물은 천천히 마셔요', still: '마실 것을 주지 않아요. 계속 식혀요', press: `${number}에 알리고 제세동기를 가져오게 해요`, end: v.given ? '얼마나 더운 데서 몇 분 있었는지 전해요' : v.ill ? '혼자 두지 않아요. 다시 아프면 병원에 가요' : '집에서도 물을 마셔요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ high: '33도가 넘음', mild: '온도를 잼', work: '일하는 중', due: '쉴 시간', rest: '쉬는 중', ask: '이름 부르기', cool: '식히는 중', still: '전화함', press: '숨을 안 쉼', end: '마침', ill: '오늘은 그만', hand: '맡김' }} off="전화는 인터넷이 없어도 돼요." over="더운 하우스에서 일하기" say={say} sub={sub} big={s === 'ask' || s === 'still' || s === 'press'} h={196}
      label={{ read: `하우스와 온도계. ${heat}`, work: `하우스에서 일하는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${shift}분`, rest: `나무 그늘에서 쉬는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, ask: '그늘에 누운 분. 이름을 부르는 중', cool: '그늘에 누운 분을 식히는 중', still: `밖에 누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '하우스 밖에 선 분' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'read' || s === 'work' || s === 'end') && <House x={130} />}
        {s === 'read' && <><D k="sheet" w={6} d="M322 130V46Q334 34 346 46V130" /><Dot x={334} y={146} r={20} k="sel" w={5} /><D k="go" w={8} d="M334 140V90" /></>}
        {s === 'work' && <Guy x={90} y={184} />}
        {s === 'rest' && <><D k="go" w={8} d="M150 184V104" /><Dot x={150} y={70} r={44} k="go" w={5} /><Guy x={70} y={184} /><D k="sel" w={5} d="M206 184V156H224V184Z" /></>}
        {(s === 'work' || s === 'rest') && <><Bar x={276} end={400} y={124} part={v.minutes / (s === 'work' ? shift : most)} /><D w={6} d="M400 108V140" /><T x={338} y={88}>{`${v.minutes} / ${s === 'work' ? shift : most}분`}</T></>}
        {(s === 'ask' || s === 'cool') && <><Lie x={130} y={160} /><Guy x={236} y={184} /></>}
        {s === 'ask' && <T x={330} y={100}>?</T>}
        {s === 'cool' && <D k="go" w={7} d="M334 50V146M292 74L376 122M376 74L292 122" />}
        {s === 'still' && <><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <><Guy x={272} y={184} /><Done x={316} y={96} /></>}</>}>
      {s === 'read' && <><Reading name="안 온도" n={v.temp} base={30} min={0} max={60} step={1} unit="도" none="안 잼" thumb={thumb} onSet={(temp) => go({ temp }, false)} /><Btn main off={bare} onClick={() => go({ step: 'work', minutes: 0 })}>들어가기</Btn><Btn onClick={() => go({ step: 'ask', back: s })}>어지럽거나 머리가 아파요</Btn></>}
      {s === 'work' && <><Count name="지난 시간" n={v.minutes} max={shift * 2} step={10} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main onClick={() => go({ step: 'rest', minutes: 0 })}>나와서 쉬기</Btn><Btn onClick={() => go({ step: 'end', ill: false, given: false })}>오늘 일을 마쳤어요</Btn><Btn onClick={() => go({ step: 'ask', back: s })}>어지럽거나 머리가 아파요</Btn></>}
      {s === 'rest' && <><Count name="지난 시간" n={v.minutes} max={most * 3} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go(start)}>다시 재기</Btn><Btn onClick={() => go({ step: 'end', ill: false, given: false })}>오늘 일을 마쳤어요</Btn><Btn onClick={() => go({ step: 'ask', back: s })}>어지럽거나 머리가 아파요</Btn></>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'cool' })}>또렷이 대답해요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'cool' && <><Btn main onClick={() => go({ step: 'end', ill: true })}>나아졌어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>나아지지 않아요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'end', faint: false, on: [], given: true })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'ask', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'end', faint: false, on: [], given: true })}>구급대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음에 들어갈 때</Btn>{!v.given && <Btn onClick={() => go({ step: 'ask', back: s })}>어지럽거나 머리가 아파요</Btn>}</>}
    </Page>
  );
}

/* ── 온풍기 가스 ── */

const FUM = ['굴뚝이 이어져 있고 안 막혔어요', '바깥바람이 들어올 틈이 있어요', '일산화탄소 경보기가 켜져 있어요'];

/** 경보가 울리면 끄러 들어가지 않고 모두 나온다. 재고 기사가 본 다음에만 다시 켠다. */
export function HeaterFume({ thumb = false, number = '119', checks: own = FUM }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'see' | 'run' | 'out' | 'inside' | 'how' | 'still' | 'press' | 'air' | 'end';
  type V = { step: Step; back: Step; closed: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'see', back: 'see', closed: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ see1: { step: 'see', on: own.slice(0, 1) }, ready: { step: 'see', on: own.slice(0, 3) }, run: { step: 'run' }, out: { step: 'out', back: 'run' }, inside: { step: 'inside' }, how: { step: 'how' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, air: { step: 'air' }, shut: { step: 'end', closed: true }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 길에서 구급대를 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { see: left > 0 ? '켜기 전에 봐요' : '이제 켤 수 있어요', run: '경보 소리를 잘 들어요', out: '모두 바로 나와요', inside: `들어가지 말고 ${number}에 전화해요`, how: '밖에서 몸이 어떤가요?', still: `${number}에 전화해요`, press: '가슴을 눌러요', air: '바람이 통하게 두고 들어가지 않아요', end: v.closed ? '이 온풍기는 쓰지 않아요' : '온풍기를 껐어요' }[s];
  const sub = { see: left > 0 ? `${left}가지 남았어요` : '경보가 울리면 바로 나와요', run: '이 가스는 냄새가 없어요. 머리부터 아플 수 있어요', out: '끄거나 물건을 챙기러 다시 들어가지 않아요', inside: '밖에서 문과 창을 열어요. 들어간 분도 쓰러질 수 있어요', how: '한 분씩 물어요. 감기처럼 보일 수 있어요', still: '온풍기를 켰다고 말해요. 직접 운전하지 않아요', press: `${number}에 알리고 제세동기를 가져오게 해요`, air: '가스를 재고 기사가 온풍기를 본 다음에 들어가요', end: v.closed ? '아무도 안 들어가게 문에 써 붙여요' : '다음에 켤 때도 굴뚝부터 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ see1: '켜기 전에 보는 중', ready: '모두 봄', run: '켜 둠', out: '모두 나오기', inside: '안에 사람이 남음', how: '몸 묻기', still: '전화함', press: '숨을 안 쉼', air: '바람 통하기', shut: '쓰지 않음', end: '껐음' }} off="전화는 인터넷이 없어도 돼요." over="온풍기 켜기" say={say} sub={sub} big={s === 'out' || s === 'inside' || s === 'still' || s === 'press'} h={196}
      label={{ see: `하우스 안의 온풍기. 본 것 ${checks.length - left}가지, 남은 것 ${left}가지`, run: '온풍기가 도는 중', out: '하우스에서 나오는 분들', inside: '하우스 안에 누운 분이 있고 아무도 들어가지 않음', how: '밖에 선 분들. 몸이 어떤지 묻는 중', still: `밖에 누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', air: '문을 연 하우스에서 바람이 나감', end: v.closed ? '비워 둔 하우스' : '하우스의 온풍기가 꺼져 있음' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'see' || s === 'run' || s === 'out' || s === 'inside' || s === 'air' || s === 'end') && <House x={130} k={s === 'out' || s === 'inside' || s === 'air' ? 'off' : 'sheet'} />}
        {(s === 'see' || s === 'run' || s === 'air' || s === 'end') && <Heater x={130} />}
        {s === 'see' && <Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} />}
        {s === 'run' && <><D k="ink" w={6} d="M118 176Q130 148 142 176Z" /><D k="soft" w={6} d="M270 60Q286 46 302 60Q318 74 334 60M270 90Q286 76 302 90Q318 104 334 90" /></>}
        {s === 'out' && <><Guy x={290} y={184} /><Guy x={350} y={184} /><D k="go" w={7} d="M276 70H360M342 52L360 70L342 88" /></>}
        {s === 'inside' && <><Lie x={130} y={160} /><Ring x={300} y={50} no={number} /></>}
        {s === 'how' && <><Guy x={90} y={184} /><Guy x={160} y={184} /><Guy x={230} y={184} /><T x={330} y={100}>?</T></>}
        {s === 'still' && <><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'air' && <D k="go" w={7} d="M250 90H330M312 72L330 90L312 108M250 142H330M312 124L330 142L312 160" />}
        {s === 'end' && v.closed && <Cross x={336} y={98} />}
        {s === 'end' && !v.closed && <Done x={312} y={96} />}</>}>
      {s === 'see' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'run', closed: false })}>켰어요</Btn><Btn onClick={() => go({ step: 'out', back: s })}>경보가 울리거나 머리가 아파요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'end' })}>껐어요</Btn><Btn onClick={() => go({ step: 'out', back: s })}>경보가 울리거나 머리가 아파요</Btn></>}
      {s === 'out' && <><Btn main onClick={() => go({ step: 'how' })}>모두 나왔어요</Btn><Btn onClick={() => go({ step: 'inside' })}>안에 사람이 남았어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'how' })}>나왔어요</Btn><Btn onClick={() => go({ step: 'how' })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'out' })}>잘못 눌렀어요</Btn></>}
      {s === 'how' && <><Btn onClick={() => go({ step: 'air' })}>아픈 분이 없어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아프거나 어지럽거나 쓰러졌어요</Btn><Btn onClick={() => go({ step: 'inside' })}>안에 사람이 남았어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'how', faint: false, on: [] })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'how', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'how', faint: false, on: [] })}>구급대에 맡겼어요</Btn></>}
      {s === 'air' && <><Btn onClick={() => go({ step: 'see', on: [] })}>재고 기사가 봤어요</Btn><Btn onClick={() => go({ step: 'end', closed: true })}>아직이에요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아프거나 어지럽거나 쓰러졌어요</Btn></>}
      {s === 'end' && <>{v.closed && <Btn main onClick={() => go({ step: 'see', on: [], closed: false })}>재고 기사가 봤어요</Btn>}{!v.closed && <Btn main onClick={() => go(start)}>다음에 켤 때</Btn>}<Btn onClick={() => go({ step: 'still', on: [] })}>아프거나 어지럽거나 쓰러졌어요</Btn></>}
    </Page>
  );
}

/* ── 눈 쌓인 지붕 ── */

/** 사람이 먼저 나온다. 휘었거나 모르면 가까이 가지 않고, 지붕에는 올라가지 않는다. */
export function SnowRoof({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type Step = 'inside' | 'look' | 'away' | 'heat' | 'sweep' | 'trap' | 'end' | 'hurt';
  type V = { step: Step; back: Step; kept: boolean; on: string[]; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'inside', back: 'inside', kept: false, on: [], prev: 'inside' };
  const desk = useDesk<V>(() => start, at<V>({ look: { step: 'look' }, away: { step: 'away' }, heat: { step: 'heat', on: ['안쪽 커튼과 비닐을 열었어요'] }, warm: { step: 'heat', on: ['안쪽 커튼과 비닐을 열었어요', '온풍기를 켰어요', '다시 나왔어요'] }, sweep: { step: 'sweep' }, trap: { step: 'trap', on: [`${number}에 전화했어요`] }, kept: { step: 'end', kept: true }, end: { step: 'end' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const checks = s === 'trap' ? [`${number}에 전화했어요`, '몇 분이 어디쯤 있는지 말했어요', '밖에서 계속 말을 걸고 있어요'] : ['안쪽 커튼과 비닐을 열었어요', '온풍기를 켰어요', '다시 나왔어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { inside: '안에 있는 분부터 나와요', look: '밖에서 봐요. 삐걱거리거나 휘었나요?', away: '멀리 떨어져서 전화해요', heat: left > 0 ? '더운 바람이 지붕에 닿게 해요' : '이제 눈이 미끄러져 내려와요', sweep: '밖에서 눈을 쓸어내려요', trap: `들어가지 말고 ${number}에 전화해요`, end: v.kept ? '이 하우스에는 들어가지 않아요' : '눈을 다 치웠어요', hurt: '다친 분부터 봐요' }[s];
  const sub = { inside: '작물이나 기계보다 사람이 먼저예요', look: '지붕과 기둥을 봐요', away: '눈을 쓸거나 비닐을 찢으러 가지 않아요. 묻힐 수 있어요', heat: left > 0 ? `${left}가지 남았어요. 하고 바로 나와요` : '처마 밑에 서지 않아요', sweep: '지붕에 올라가지 않아요. 긴 막대로 양쪽을 번갈아 쓸어요', trap: '남은 지붕도 무너질 수 있어요', end: v.kept ? '기둥을 볼 줄 아는 분이 볼 때까지예요' : '눈이 오는 동안에는 다시 봐요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ look: '밖에서 보기', away: '지붕이 내려앉음', heat: '눈 녹이는 중', warm: '모두 함', sweep: '눈 쓰는 중', trap: '안에 갇힘', kept: '들어가지 않음', end: '다 치움', hurt: '누가 다침' }} off="전화는 인터넷이 없어도 돼요." over="하우스에 쌓인 눈" say={say} sub={sub} big={s === 'away' || s === 'trap' || s === 'hurt'} h={196}
      label={{ inside: '지붕에 눈이 쌓이고 사람이 나오는 중', look: '밖에서 지붕과 기둥을 보는 중', away: '눈에 지붕이 내려앉는 중', heat: `눈 아래에서 온풍기가 도는 중. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, sweep: '긴 막대로 눈을 쓰는 중', trap: `무너진 지붕 아래에 사람이 있음. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, end: v.kept ? '아무도 들어가지 않는 하우스' : '눈을 치운 하우스', hurt: '다친 분이 바닥에 있고 곁에 한 분이 있음' }[s]}
      pic={<>{s !== 'hurt' && <D w={6} d="M10 184H410" />}
        {(s === 'inside' || s === 'look' || s === 'heat' || s === 'sweep') && <><House x={130} /><D k="soft" w={12} d="M30 104Q46 42 130 34Q214 42 230 104" /></>}
        {(s === 'away' || s === 'trap') && <><House x={130} k="off" bent /><D k="soft" w={12} d="M34 90Q60 48 84 70Q130 122 176 70Q200 48 226 90" /></>}
        {s === 'inside' && <><Guy x={290} y={184} /><D k="go" w={7} d="M276 70H360M342 52L360 70L342 88" /></>}
        {s === 'look' && <><Guy x={290} y={184} /><T x={350} y={90}>?</T></>}
        {s === 'away' && <Cross x={336} y={98} />}
        {s === 'heat' && <><Heater x={130} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'sweep' && <><Guy x={330} y={184} /><D w={7} d="M322 120L214 56" /><D k="go" w={12} d="M222 40L204 74" /></>}
        {s === 'trap' && <><Lie x={130} y={160} /><Ring x={250} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'end' && v.kept && <><House x={130} k="off" /><Cross x={336} y={98} /></>}
        {s === 'end' && !v.kept && <><House x={130} /><Done x={312} y={96} /></>}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'look' })}>모두 나왔어요</Btn><Btn onClick={() => go({ step: 'trap', back: s, on: [] })}>안에 못 나온 분이 있어요</Btn></>}
      {s === 'look' && <><Btn onClick={() => go({ step: 'away' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'heat', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'trap', back: s, on: [] })}>안에 못 나온 분이 있어요</Btn></>}
      {s === 'away' && <><Btn main onClick={() => go({ step: 'end', kept: true })}>농업기술센터에 전화했어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'trap', back: s, on: [] })}>안에 못 나온 분이 있어요</Btn></>}
      {s === 'heat' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'sweep' })}>눈 쓸기로</Btn><Btn onClick={() => go({ step: 'sweep' })}>온풍기가 없어요</Btn><Btn onClick={() => go({ step: 'away' })}>삐걱거리거나 휘어요</Btn><Btn onClick={() => go({ step: 'trap', back: s, on: [] })}>안에 못 나온 분이 있어요</Btn></>}
      {s === 'sweep' && <><Btn main onClick={() => go({ step: 'end', kept: false })}>다 쓸었어요</Btn><Btn onClick={() => go({ step: 'look' })}>눈이 계속 와요</Btn><Btn onClick={() => go({ step: 'away' })}>삐걱거리거나 휘어요</Btn><Btn onClick={() => go({ step: 'trap', back: s, on: [] })}>안에 못 나온 분이 있어요</Btn></>}
      {s === 'trap' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'end', kept: true })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.back, on: [] })}>잘못 눌렀어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 하우스 보기</Btn>{!v.kept && <Btn onClick={() => go({ step: 'look' })}>눈이 계속 와요</Btn>}{!v.kept && <Btn onClick={() => go({ step: 'away' })}>삐걱거리거나 휘어요</Btn>}</>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 강풍 전에 묶기 ── */

const WIN = ['문과 옆창, 천창을 모두 닫았어요', '비닐을 누르는 끈을 팽팽하게 당겼어요', '비닐의 찢어진 데를 때웠어요', '날아갈 물건을 치웠어요', '환풍기를 켰어요'];

/** 바람이 불기 전에만 묶는다. 불기 시작하면 그대로 두고 건물로 간다. */
export function WindTie({ thumb = false, number = '119', checks = WIN }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'now' | 'tie' | 'done' | 'stay' | 'torn' | 'wire' | 'after' | 'bent' | 'end' | 'hurt';
  type V = { step: Step; back: Step; came: Step; flew: boolean; wired: boolean; on: string[]; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'now', back: 'now', came: 'now', flew: false, wired: false, on: [], prev: 'now' };
  const desk = useDesk<V>(() => start, at<V>({ tie: { step: 'tie', on: checks.slice(0, 2) }, ready: { step: 'tie', on: checks.slice(0, 5) }, done: { step: 'done' }, stay: { step: 'stay' }, torn: { step: 'torn', came: 'done' }, wire: { step: 'wire', came: 'done' }, after: { step: 'after' }, bent: { step: 'bent' }, end: { step: 'end' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const calm = v.back !== 'stay' && !v.flew;
  const say = { now: '벌써 바람이 세게 부나요?', tie: left > 0 ? '바람이 오기 전에 닫고 묶어요' : '모두 닫고 묶었어요', done: '바람이 지나갈 때까지 기다려요', stay: '그대로 두고 튼튼한 건물로 가요', torn: '잡으러 가지 않아요', wire: `다가가지 말고 ${number}에 전화해요`, after: '밖에서 봐요. 기둥이 휘거나 비닐이 찢어졌나요?', bent: '들어가지 말고 사진부터 찍어요', end: '끈을 다시 당겨요', hurt: '다친 분부터 봐요' }[s];
  const sub = { now: '불기 시작하면 묶으러 나가지 않아요', tie: left > 0 ? `${left}가지 남았어요` : '이제 나와서 튼튼한 건물에 있어요', done: '부는 동안 보러 가지 않아요', stay: '하우스 안이나 지붕 위에 있지 않아요', torn: '몸에 감길 수 있고, 파이프도 날아와요', wire: '전력회사에도 알려요. 젖은 비닐로 전기가 흘러요', after: v.wired ? '전깃줄에 걸린 비닐에는 전력회사가 치울 때까지 다가가지 않아요' : '들어가기 전에 한 바퀴 돌아봐요', bent: v.wired ? '전깃줄에 걸린 비닐에는 전력회사가 치울 때까지 다가가지 않아요' : '기둥을 볼 줄 아는 분께 보여요', end: v.wired ? '전깃줄에 걸린 비닐에는 전력회사가 치울 때까지 다가가지 않아요' : '그다음 창을 열어요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ tie: '묶는 중', ready: '모두 묶음', done: '기다리는 중', stay: '바람이 셈', torn: '비닐이 날림', wire: '전깃줄에 걸림', after: '돌아보는 중', bent: '기둥이 휨', end: '마침', hurt: '누가 다침' }} off="전화는 인터넷이 없어도 돼요." over="강풍이 오기 전" say={say} sub={sub} big={s === 'stay' || s === 'torn' || s === 'wire' || s === 'bent' || s === 'hurt'} h={196}
      label={{ now: '하우스. 바람을 묻는 중', tie: `하우스를 묶는 중. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, done: '묶어 둔 하우스', stay: '튼튼한 건물 안에서 기다리는 분', torn: '하우스에서 비닐이 날림', wire: '비닐이 전깃줄에 걸림', after: '바람이 지나간 뒤 하우스를 돌아보는 중', bent: '뼈대가 휜 하우스', end: '바람을 견딘 하우스', hurt: '다친 분이 바닥에 있고 곁에 한 분이 있음' }[s]}
      pic={<>{s !== 'hurt' && <D w={6} d="M10 184H410" />}
        {(s === 'now' || s === 'tie' || s === 'done' || s === 'torn' || s === 'wire' || s === 'after' || s === 'end') && <House x={130} k={s === 'torn' || s === 'wire' ? 'off' : 'sheet'} />}
        {(s === 'now' || s === 'after') && <T x={330} y={100}>?</T>}
        {(s === 'tie' || s === 'done' || s === 'end') && <D k="go" w={7} d="M76 60V184M130 46V184M184 60V184" />}
        {s === 'tie' && <Marks all={checks.map((c) => v.on.includes(c))} y={30} by={34} />}
        {(s === 'done' || s === 'stay') && <D k="soft" w={7} d="M262 50H400M286 78H384" />}
        {s === 'stay' && <><D k="sheet" w={7} d="M40 184V84L130 30L220 84V184Z" /><Guy x={130} y={184} /></>}
        {s === 'torn' && <><D k="soft" w={7} d="M262 150H400" /><D k="bad" w={8} d="M222 84Q262 34 300 66Q338 98 386 52" /></>}
        {s === 'wire' && <><D w={9} d="M340 184V26" /><D w={6} d="M300 44H380" /><D k="bad" w={8} d="M222 84Q256 24 300 44Q316 84 330 108" /><D k="bad" w={6} d="M380 70L364 98H384L370 126" /></>}
        {s === 'bent' && <><House x={130} k="off" bent /><Cross x={336} y={98} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'now' && <><Btn onClick={() => go({ step: 'stay', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'tie', on: [] })}>아니에요</Btn></>}
      {s === 'tie' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>다 했어요</Btn><Btn onClick={() => go({ step: 'stay', back: s })}>바람이 세졌어요</Btn><Btn onClick={() => go({ step: 'torn', came: s })}>비닐이 찢어져 날려요</Btn></>}
      {s === 'done' && <><Btn main onClick={() => go({ step: 'after' })}>바람이 지나갔어요</Btn><Btn onClick={() => go({ step: 'stay', back: s })}>바람이 세졌어요</Btn><Btn onClick={() => go({ step: 'torn', came: s })}>비닐이 찢어져 날려요</Btn></>}
      {s === 'stay' && <><Btn main onClick={() => go({ step: 'after' })}>바람이 지나갔어요</Btn>{calm && <Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn>}<Btn onClick={() => go({ step: 'torn', came: s })}>비닐이 찢어져 날려요</Btn></>}
      {s === 'torn' && <><Btn onClick={() => go({ step: 'wire' })}>전깃줄에 걸렸어요</Btn><Btn onClick={() => go({ step: 'stay', flew: true })}>멀리 물러났어요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 봤어요</Btn></>}
      {s === 'wire' && <><Btn main onClick={() => go({ step: 'stay', flew: true, wired: true })}>전화했어요</Btn><Btn onClick={() => go({ step: 'torn' })}>잘못 봤어요</Btn></>}
      {s === 'after' && <><Btn onClick={() => go({ step: 'bent' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'stay', back: s })}>바람이 세졌어요</Btn></>}
      {s === 'bent' && <><Btn main onClick={() => go(start)}>다음 하우스 보기</Btn><Btn onClick={() => go({ step: 'after' })}>잘못 봤어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 하우스 보기</Btn><Btn onClick={() => go({ step: 'after' })}>잘못 봤어요</Btn></>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 난방이 멈춘 밤 ── */

const FRO = ['창과 문을 닫았어요', '안쪽 커튼을 쳤어요', '작물 위에 작은 터널이나 덮개를 씌웠어요'];

/** 온기를 지키고 온도를 본다. 안에서 숯이나 불은 피우지 않는다. */
export function FrostNight({ thumb = false, low = 8, number = '119', checks: own = FRO }: P & { /** 작물이 견디는 가장 낮은 온도(도) */ low?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'why' | 'power' | 'heater' | 'cover' | 'watch' | 'warm' | 'fire' | 'out' | 'still' | 'press' | 'day';
  type V = { step: Step; temp: number | null; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'why', temp: null, back: 'why', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ power: { step: 'power' }, heater: { step: 'heater' }, cover: { step: 'cover', on: own.slice(0, 1) }, watch: { step: 'watch' }, low: { step: 'watch', temp: 5 }, hold: { step: 'watch', temp: 11 }, warm: { step: 'warm' }, fire: { step: 'fire', back: 'cover' }, out: { step: 'out', back: 'cover' }, still: { step: 'still', back: 'cover', on: [`${number}에 전화했어요`] }, press: { step: 'press', back: 'cover' }, day: { step: 'day' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 길에서 구급대를 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.temp === null ? '안 잼' : `${v.temp}도`;
  const bare = v.temp === null;
  const chill = (v.temp ?? low) < low;
  const say = { why: '무엇이 꺼졌나요?', power: '전력회사에 전화해요', heater: '기름과 단추만 봐요', cover: left > 0 ? '남은 온기를 지켜요' : '모두 덮었어요', watch: bare ? '안 온도계를 봐요' : chill ? `${low}도 아래예요. 작물이 상할 수 있어요` : '아직 버티고 있어요', warm: '조금 뒤에 한 번 더 봐요', fire: '안에서 숯이나 불을 피우지 않아요', out: '모두 나와요. 문은 열어 둬요', still: `${number}에 전화해요`, press: '가슴을 눌러요', day: '천천히 따뜻하게 해요' }[s];
  const sub = { why: '전등부터 봐요', power: '젖은 손으로 차단기를 만지지 않아요', heater: '뜯지 않아요. 기름 냄새가 나면 켜지 않아요', cover: left > 0 ? `${left}가지 남았어요` : '이제 온도를 지켜봐요', watch: bare ? '작물 곁에 있는 것을 봐요' : chill ? '덮개를 더 씌우거나 굴뚝 있는 온풍기를 빌려요' : '해 뜨기 바로 전이 가장 추워요', warm: '다시 멈출 수 있어요', fire: '닫힌 하우스에서는 냄새 없는 가스에 쓰러질 수 있어요', out: '불이 남았거나 머리가 아프면 들어가지 않아요', still: '안에서 불을 피웠다고 말해요', press: `${number}에 알리고 제세동기를 가져오게 해요`, day: '가장 낮았던 온도를 적어요. 언 잎은 만지지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ power: '전기가 나감', heater: '온풍기가 멈춤', cover: '덮는 중', watch: '온도 안 잼', low: '정한 온도 아래', hold: '버티는 중', warm: '난방이 켜짐', fire: '불을 피우려 함', out: '모두 나오기', still: '전화함', press: '숨을 안 쉼', day: '해가 뜸' }} off="전화는 인터넷이 없어도 돼요." over="밤에 난방이 멈춤" say={say} sub={sub} big={s === 'fire' || s === 'out' || s === 'still' || s === 'press'} h={196}
      label={{ why: '밤에 어두운 하우스', power: '하우스에 전기가 나감', heater: '멈춘 온풍기', cover: `작물 위에 덮은 작은 터널. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, watch: `덮어 둔 작물 곁의 온도계. ${heat}`, warm: '온풍기가 다시 도는 중', fire: '닫힌 하우스 안의 불', out: '하우스에서 나오는 분들', still: `밖에 누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', day: '하우스 위로 해가 뜸' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'why' || s === 'power' || s === 'heater' || s === 'cover' || s === 'watch' || s === 'warm' || s === 'fire' || s === 'out' || s === 'day') && <House x={130} k={s === 'out' || s === 'why' || s === 'power' ? 'off' : 'sheet'} />}
        {s === 'why' && <T x={330} y={100}>?</T>}
        {s === 'power' && <D k="bad" w={7} d="M344 30L304 104H340L318 170" />}
        {s === 'heater' && <><Heater x={130} k="bad" /><Cross x={336} y={98} /></>}
        {(s === 'cover' || s === 'watch') && <D k="go" w={7} d="M36 184Q36 140 74 140Q112 140 112 184M148 184Q148 140 186 140Q224 140 224 184" />}
        {s === 'cover' && <Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} />}
        {s === 'watch' && <><D k="sheet" w={6} d="M322 130V46Q334 34 346 46V130" /><Dot x={334} y={146} r={20} k="sel" w={5} /><D k="go" w={8} d="M334 140V116" /></>}
        {s === 'warm' && <><Heater x={130} k="go" /><Done x={312} y={96} /></>}
        {s === 'fire' && <><D k="bad" w={7} d="M98 178Q92 142 122 118Q126 138 136 142Q150 120 142 96Q178 132 162 178Z" /><Cross x={336} y={98} /></>}
        {s === 'out' && <><Guy x={290} y={184} /><Guy x={350} y={184} /><D k="go" w={7} d="M276 70H360M342 52L360 70L342 88" /></>}
        {s === 'still' && <><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'day' && <><Dot x={340} y={82} r={26} k="go" w={7} /><D k="go" w={7} d="M340 30V42M340 122V134M288 82H300M380 82H392" /></>}</>}>
      {s === 'why' && <><Btn onClick={() => go({ step: 'power' })}>전등도 꺼졌어요</Btn><Btn onClick={() => go({ step: 'heater' })}>온풍기만 꺼졌어요</Btn><Btn onClick={() => go({ step: 'fire', back: s })}>숯이나 불을 피우려고 해요</Btn></>}
      {s === 'power' && <><Btn onClick={() => go({ step: 'warm' })}>난방이 다시 켜졌어요</Btn><Btn onClick={() => go({ step: 'cover', on: [] })}>아직이에요</Btn><Btn onClick={() => go({ step: 'why' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'fire', back: s })}>숯이나 불을 피우려고 해요</Btn></>}
      {s === 'heater' && <><Btn onClick={() => go({ step: 'warm' })}>난방이 다시 켜졌어요</Btn><Btn onClick={() => go({ step: 'cover', on: [] })}>아직이에요</Btn><Btn onClick={() => go({ step: 'why' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'fire', back: s })}>숯이나 불을 피우려고 해요</Btn></>}
      {s === 'cover' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'watch', temp: null })}>모두 덮었어요</Btn><Btn onClick={() => go({ step: 'warm' })}>난방이 다시 켜졌어요</Btn><Btn onClick={() => go({ step: 'fire', back: s })}>숯이나 불을 피우려고 해요</Btn></>}
      {s === 'watch' && <><Reading name="안 온도" n={v.temp} base={8} min={-30} max={40} step={1} unit="도" none="안 잼" thumb={thumb} onSet={(temp) => go({ temp }, false)} /><Btn onClick={() => go({ step: 'day' })}>해가 떴어요</Btn><Btn onClick={() => go({ step: 'warm' })}>난방이 다시 켜졌어요</Btn><Btn onClick={() => go({ step: 'fire', back: s })}>숯이나 불을 피우려고 해요</Btn></>}
      {s === 'warm' && <><Btn main onClick={() => go({ step: 'day' })}>계속 잘 돌아요</Btn><Btn onClick={() => go({ step: 'why' })}>다시 멈췄어요</Btn></>}
      {s === 'fire' && <><Btn main onClick={() => go({ step: v.back })}>안 피울게요</Btn><Btn onClick={() => go({ step: 'out' })}>이미 피웠어요</Btn></>}
      {s === 'out' && <><Btn main onClick={() => go({ step: v.back })}>불을 끄고 바람도 뺐어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아프거나 어지럽거나 쓰러졌어요</Btn><Btn onClick={() => go({ step: 'fire' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'out', faint: false, on: [] })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'out', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'out', faint: false, on: [] })}>구급대에 맡겼어요</Btn></>}
      {s === 'day' && <Btn main onClick={() => go(start)}>다른 날 밤</Btn>}
    </Page>
  );
}

/* ── 양액 섞기 ── */

const MIX = ['보안경을 썼어요', '고무장갑을 꼈어요', '씻을 물이 가까이 있어요'];

/** A와 B는 따로 넣고 EC를 맞춘 다음 pH를 본다. 튀면 섞던 것을 두고 먼저 씻는다. */
export function FeedMix({ thumb = false, most = 15, ec = '1.5~2.0', ph = '5.5~6.5', number = '119', checks: own = MIX }: P & { /** 씻을 시간(분) */ most?: number; /** EC의 정한 범위 */ ec?: string; /** pH의 정한 범위 */ ph?: string; number?: string; checks?: string[] } = {}) {
  type Step = 'gear' | 'tank' | 'mixed' | 'ec' | 'add' | 'thin' | 'ph' | 'base' | 'acid' | 'done' | 'wash' | 'hosp' | 'still' | 'press';
  type V = { step: Step; minutes: number; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'gear', minutes: 0, back: 'gear', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ gear1: { step: 'gear', on: own.slice(0, 1) }, tank: { step: 'tank' }, mixed: { step: 'mixed' }, ec: { step: 'ec' }, add: { step: 'add' }, thin: { step: 'thin' }, ph: { step: 'ph' }, base: { step: 'base' }, acid: { step: 'acid' }, done: { step: 'done' }, wash: { step: 'wash', minutes: 6, back: 'acid' }, washed: { step: 'wash', minutes: 15, back: 'acid' }, hosp: { step: 'hosp', back: 'acid' }, still: { step: 'still', back: 'acid', on: [`${number}에 전화했어요`] }, press: { step: 'press', back: 'acid' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 길에서 구급대를 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { gear: left > 0 ? '눈과 손부터 가려요' : '이제 섞을 수 있어요', tank: 'A액은 A통, B액은 B통에 넣어요', mixed: '이 통은 쓰지 않아요', ec: '물에 탄 다음 EC부터 재요', add: 'A액과 B액을 같은 만큼 조금 더 넣어요', thin: '물을 더 넣어요', ph: '그다음 pH를 재요', base: 'pH 올림액을 조금씩 넣어요', acid: '물에 산을 조금씩 넣어요', done: '이제 작물에 줘요', wash: '바로 흐르는 물에 씻어요', hosp: '병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요' }[s];
  const sub = { gear: left > 0 ? `${left}가지 남았어요` : '병은 얼굴에서 멀리 두고 열어요', tank: '진한 채로 만나면 돌처럼 굳어요', mixed: '바닥에 가라앉은 것이 관을 막아요', ec: `정한 범위: ${ec}`, add: '저은 다음 다시 재요', thin: '저은 다음 다시 재요', ph: `정한 범위: ${ph}`, base: '진한 산과 바로 섞지 않아요. 저은 다음 다시 재요', acid: '산에 물을 붓지 않아요. 튀고 뜨거워져요', done: 'EC와 pH를 적고 병 뚜껑을 닫아요', wash: `눈은 벌리고 씻어요. 젖은 옷은 벗어요. 숨이 답답하면 ${number}에 전화해요`, hosp: '안 아파도 가요. 병이나 병 사진을 보여 줘요', still: '기다리는 동안 계속 씻어요. 병을 보여 줘요', press: `${number}에 알리고 제세동기를 가져오게 해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ gear1: '가리는 중', tank: '통에 넣기', mixed: '섞여 버림', ec: 'EC 재기', add: 'EC가 낮음', thin: 'EC가 높음', ph: 'pH 재기', base: 'pH가 낮음', acid: 'pH가 높음', done: '다 섞음', wash: '씻는 중', washed: '다 씻음', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼' }} off="잰 것은 이 기기에 남아 있어요." over="양액 섞기" say={say} sub={sub} big={s === 'mixed' || s === 'wash' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ gear: `보안경. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, tank: '나란히 있는 A통과 B통', mixed: '뿌옇게 되어 쓰지 않는 통', ec: '섞는 통에서 EC를 재는 중', add: '두 통에서 조금씩 더 넣는 중', thin: '섞는 통에 물을 더 넣는 중', ph: '섞는 통에서 pH를 재는 중', base: '물에 pH 올림액을 넣는 중', acid: '물에 산을 넣는 중', done: '다 섞은 통', wash: `수도에서 씻는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, hosp: '병원에 함께 가는 중', still: `밖에 누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {s === 'gear' && <><Dot x={84} y={104} r={36} k="sheet" w={7} /><Dot x={182} y={104} r={36} k="sheet" w={7} /><D w={7} d="M120 104H146M48 96L24 84M218 96L242 84" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {(s === 'tank' || s === 'mixed') && <><D k="sheet" w={6} d="M40 76V184H130V76" /><D k="sheet" w={6} d="M170 76V184H260V76" /></>}
        {s === 'tank' && <><D k="go" w={6} d="M44 110H126" /><D k="go" w={6} d="M174 110H256" /><T x={85} y={150}>A</T><T x={215} y={150}>B</T><T x={330} y={100}>?</T></>}
        {s === 'mixed' && <><D k="bad" w={9} d="M52 150Q68 134 85 150Q102 166 118 150M182 150Q198 134 215 150Q232 166 248 150" /><Cross x={336} y={98} /></>}
        {(s === 'ec' || s === 'add' || s === 'thin' || s === 'ph' || s === 'base' || s === 'acid' || s === 'done') && <><D k="sheet" w={6} d="M70 58V176Q70 184 78 184H190Q198 184 198 176V58" /><D k="soft" w={6} d="M74 104H194" /></>}
        {(s === 'ec' || s === 'ph') && <><D w={7} d="M134 20V140" /><T x={330} y={100}>?</T></>}
        {s === 'add' && <><D k="sel" w={6} d="M262 40H310V86H262Z" /><D k="go" w={6} d="M330 40H378V86H330Z" /><D w={6} d="M262 50H150V80" /><T x={286} y={64}>A</T><T x={354} y={64}>B</T></>}
        {s === 'thin' && <><D w={9} d="M290 30H150V54" /><D k="soft" w={7} d="M132 66V82M150 70V86M168 66V82" /></>}
        {(s === 'base' || s === 'acid') && <><D k={s === 'base' ? 'body' : 'bad'} w={6} d="M240 76L268 36L330 78L302 118Z" /><D w={6} d="M238 84L180 92" /></>}
        {s === 'acid' && <D k="bad" w={7} d="M352 130V166M352 180V182" />}
        {s === 'done' && <Done x={300} y={96} />}
        {s === 'wash' && <><D w={9} d="M40 60H130V88" /><D k="go" w={7} d="M114 100V172M130 100V172M146 100V172" /><Bar x={276} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={338} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'gear' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'tank' })}>섞기 시작</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'tank' && <><Btn onClick={() => go({ step: 'ec' })}>따로 넣었어요</Btn><Btn onClick={() => go({ step: 'mixed' })}>서로 섞였어요</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'mixed' && <><Btn main onClick={() => go({ step: 'tank' })}>비우고 씻었어요</Btn><Btn onClick={() => go({ step: 'tank' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'ec' && <><Btn onClick={() => go({ step: 'add' })}>더 낮아요</Btn><Btn onClick={() => go({ step: 'ph' })}>범위 안이에요</Btn><Btn onClick={() => go({ step: 'thin' })}>더 높아요</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'add' && <><Btn main onClick={() => go({ step: 'ec' })}>다시 재기</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'thin' && <><Btn main onClick={() => go({ step: 'ec' })}>다시 재기</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'ph' && <><Btn onClick={() => go({ step: 'base' })}>더 낮아요</Btn><Btn onClick={() => go({ step: 'done' })}>범위 안이에요</Btn><Btn onClick={() => go({ step: 'acid' })}>더 높아요</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'base' && <><Btn main onClick={() => go({ step: 'ph' })}>다시 재기</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'acid' && <><Btn main onClick={() => go({ step: 'ph' })}>다시 재기</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'done' && <><Btn main onClick={() => go(start)}>다음 통 섞기</Btn><Btn onClick={() => go({ step: 'ph' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'wash', back: s, minutes: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'wash' && <><Count name="지난 시간" n={v.minutes} max={most * 2} step={1} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'hosp' })}>정한 시간만큼 씻었어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>숨이 답답하거나 삼켰어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>숨이 답답하거나 삼켰어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back, faint: false, on: [] })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'wash', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back, faint: false, on: [] })}>구급대에 맡겼어요</Btn></>}
    </Page>
  );
}

/* ── 약 치기 전 벌통 ── */

/** 날수를 봉지에서 읽어야 시작한다. 벌이 들어온 다음 옮기고, 젖은 데가 마른 다음 들인다. */
export function BeeShut({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type Step = 'label' | 'other' | 'shut' | 'late' | 'move' | 'spray' | 'away' | 'again' | 'wet' | 'dry' | 'home' | 'end' | 'sting' | 'rest' | 'still' | 'press';
  type V = { step: Step; wait: number | null; days: number; out: boolean; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'label', wait: null, days: 0, out: false, back: 'label', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ read: { step: 'label', wait: 3 }, other: { step: 'other' }, shut: { step: 'shut', wait: 3 }, late: { step: 'late', wait: 3 }, move: { step: 'move', wait: 3 }, spray: { step: 'spray', wait: 3 }, again: { step: 'again', wait: 3, days: 1, back: 'away' }, away: { step: 'away', wait: 3, days: 1 }, due: { step: 'away', wait: 3, days: 3 }, wet: { step: 'wet', wait: 3, days: 3 }, dry: { step: 'dry', wait: 3, days: 3 }, home: { step: 'home', wait: 3, days: 3 }, end: { step: 'end', wait: 3, days: 3 }, sting: { step: 'sting', back: 'move' }, rest: { step: 'rest', back: 'move' }, still: { step: 'still', back: 'move', on: [`${number}에 전화했어요`] }, press: { step: 'press', back: 'move' } })), { v, go } = desk, s = v.step;
  const checks = [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 길에서 구급대를 기다려요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.wait === null ? '안 봄' : `${v.wait}일`;
  const bare = v.wait === null;
  const limit = v.wait ?? 1;
  const early = v.days < (v.wait ?? 1);
  const say = { label: '약 봉지에서 벌 이야기를 찾아요', other: '다른 약을 찾아요', shut: '해 지기 전에 입구를 들어오는 쪽만 열어요', late: '아직 약을 치지 않아요', move: '입구를 닫고 밖으로 옮겨요', spray: '벌통을 옮겼으니 약을 쳐요', away: early ? '벌은 아직 밖에 있어요' : '이제 들여와도 되는 날이에요', again: '봉지를 보고 처음부터 다시 세요', wet: '고인 물이나 젖은 잎이 있나요?', dry: '말리고 바람을 통하게 해요', home: '제자리에 두고 잠시 가만히 둬요', end: '꽃으로 날아가는지 봐요', sting: '벌통에서 떨어져서 몸을 봐요', rest: '한동안 혼자 두지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요' }[s];
  const sub = { label: '벌을 며칠 떼어 놓으라고 하나요? 안 적혀 있으면 산 곳에 물어요', other: '벌이 있어도 쓸 수 있는 약을 농약사나 농업기술센터에 물어요', shut: '어두워지면 벌이 거의 들어와요', late: '어두워질 때까지 기다리거나 내일 쳐요', move: '기울이지 않아요. 약이 안 날아오는 그늘에 둬요', spray: '오늘부터 날을 세요', away: early ? '약 친 날부터 세요. 또 치면 처음부터 세요' : '먼저 바닥과 잎을 봐요', again: '약이 다르면 날수도 달라요', wet: '약이 든 물을 벌이 마실 수 있어요', dry: '그때까지 벌은 밖에 둬요', home: '그다음 옆에 서서 입구를 열어요', end: '죽은 벌이 많으면 벌통 산 곳에 전화해요', sting: '침이 남았으면 밀어서 빼고, 씻고 차갑게 해요', rest: '입안이나 목, 여러 군데를 쏘였으면 병원에 가요', still: '벌에 쏘였다고 말해요. 본인 주사약이 있으면 도와줘요', press: `${number}에 알리고 제세동기를 가져오게 해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ read: '봉지를 봄', other: '쓰지 않는 약', shut: '벌 들이기', late: '아직 밖에 많음', move: '옮기는 중', spray: '약 치기', again: '또 침', away: '밖에 둠', due: '들일 날', wet: '안을 보는 중', dry: '말리는 중', home: '제자리', end: '열었음', sting: '누가 쏘임', rest: '곁에 있기', still: '전화함', press: '숨을 안 쉼' }} off="적은 날은 이 기기에 남아 있어요." over="수정벌과 약 치기" say={say} sub={sub} big={s === 'other' || s === 'late' || s === 'again' || s === 'sting' || s === 'still' || s === 'press'} h={196}
      label={{ label: `벌통과 약 봉지. ${heat}`, other: '벌통 곁에서 쓰지 않는 약', shut: '벌통으로 돌아오는 벌', late: '아직 벌통 밖을 나는 벌', move: '입구를 닫은 벌통을 옮기는 중', spray: '벌통 없는 하우스에 약을 치는 중', away: `밖에 둔 벌통. 정한 ${limit}일 중 ${v.days}일`, again: '벌통은 밖에 두고 날을 처음부터 셈', wet: '바닥에 고인 물을 찾는 중', dry: '하우스에 바람이 통하는 중', home: '다시 들여온 벌통', end: '열린 벌통에서 나는 벌', sting: '벌통에서 떨어져 선 쏘인 분', rest: '쏘인 분 곁에 한 분이 있음', still: `밖에 누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'label' || s === 'other' || s === 'shut' || s === 'late' || s === 'move' || s === 'away' || s === 'again' || s === 'home' || s === 'end') && <><D k="body" w={6} d="M70 184V104H190V184Z" /><D w={8} d="M60 104H200" /></>}
        {(s === 'label' || s === 'shut' || s === 'late' || s === 'home' || s === 'end') && <D w={8} d="M112 162H148" />}
        {(s === 'other' || s === 'move' || s === 'away' || s === 'again') && <D k="bad" w={8} d="M112 162H148" />}
        {(s === 'label' || s === 'other' || s === 'spray') && <><D k="sheet" w={5} d="M300 30H392V166H300Z" /><D k="soft" w={6} d="M318 62H374M318 90H374M318 118H352" /></>}
        {s === 'other' && <Cross x={250} y={60} />}
        {s === 'spray' && <><House x={130} /><D k="go" w={7} d="M70 100V112M108 92V104M150 92V104M188 100V112M90 128V140M130 124V136M170 128V140" /></>}
        {s === 'again' && <><D k="bad" w={8} d="M340 60Q310 32 272 50Q240 74 250 112Q266 150 308 142Q338 130 344 102" /><D k="bad" w={8} d="M352 30L342 64L308 54" /></>}
        {s === 'shut' && <><Dot x={262} y={90} r={8} k="sel" w={5} /><Dot x={306} y={126} r={8} k="sel" w={5} /><D k="go" w={7} d="M330 162H216M234 144L216 162L234 180" /></>}
        {s === 'late' && <><Dot x={250} y={70} r={8} k="bad" w={5} /><Dot x={300} y={108} r={8} k="bad" w={5} /><Dot x={346} y={64} r={8} k="bad" w={5} /><Dot x={370} y={140} r={8} k="bad" w={5} /></>}
        {s === 'move' && <><Guy x={30} y={184} /><Guy x={230} y={184} /><D k="go" w={7} d="M276 112H370M352 94L370 112L352 130" /></>}
        {s === 'away' && <><Bar x={276} end={400} y={124} part={v.days / (v.wait ?? 1)} /><D w={6} d="M400 108V140" /><T x={338} y={88}>{`${v.days} / ${v.wait ?? 1}일`}</T></>}
        {(s === 'wet' || s === 'dry') && <House x={130} />}
        {s === 'wet' && <><D k="go" w={9} d="M50 176H100M150 176H210" /><T x={330} y={100}>?</T></>}
        {s === 'dry' && <D k="go" w={7} d="M250 90H330M312 72L330 90L312 108M250 142H330M312 124L330 142L312 160" />}
        {s === 'home' && <D k="go" w={7} d="M370 112H246M264 94L246 112L264 130" />}
        {s === 'end' && <><Dot x={236} y={120} r={8} k="go" w={5} /><Dot x={268} y={84} r={8} k="go" w={5} /><Done x={316} y={96} /></>}
        {(s === 'sting' || s === 'rest') && <Guy x={290} y={184} />}
        {s === 'sting' && <><D k="body" w={6} d="M70 184V104H190V184Z" /><D w={8} d="M60 104H200" /><Dot x={262} y={88} r={8} k="bad" w={5} /><T x={350} y={90}>?</T></>}
        {s === 'rest' && <><Guy x={226} y={184} k="sheet" /><D w={6} d="M130 150H200M138 150V184M192 150V184" /></>}
        {s === 'still' && <><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'label' && <><Reading name="떼어 놓을 날" n={v.wait} base={1} min={1} max={30} step={1} unit="일" none="안 봄" thumb={thumb} onSet={(wait) => go({ wait }, false)} />{!v.out && <Btn main off={bare} onClick={() => go({ step: 'shut' })}>벌통 준비하기</Btn>}{v.out && <Btn main off={bare} onClick={() => go({ step: 'away', days: 0 })}>약을 쳤어요</Btn>}<Btn onClick={() => go({ step: 'other' })}>벌이 있으면 쓰지 말라고 해요</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn></>}
      {s === 'other' && <><Btn main onClick={() => go({ step: 'label', wait: null })}>다른 약 봉지 보기</Btn><Btn onClick={() => go({ step: 'label' })}>잘못 봤어요</Btn></>}
      {s === 'shut' && <><Btn onClick={() => go({ step: 'move' })}>다 들어왔어요</Btn><Btn onClick={() => go({ step: 'late' })}>아직 밖에 많아요</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn></>}
      {s === 'late' && <><Btn main onClick={() => go({ step: 'shut' })}>다시 보기</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn></>}
      {s === 'move' && <><Btn main onClick={() => go({ step: 'spray', out: true })}>밖에 뒀어요</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn></>}
      {s === 'spray' && <><Btn main onClick={() => go({ step: 'away', days: 0 })}>약을 쳤어요</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn></>}
      {s === 'away' && <><Count name="약 친 뒤 지난 날" n={v.days} max={60} step={1} unit="일" thumb={thumb} onSet={(days) => go({ days }, false)} /><Btn main off={early} onClick={() => go({ step: 'wet' })}>안을 보기</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 쳤거나 모르겠어요</Btn></>}
      {s === 'again' && <><Btn main onClick={() => go({ step: 'label', days: 0, wait: null })}>봉지를 다시 보기</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'wet' && <><Btn onClick={() => go({ step: 'dry' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'home' })}>아니에요</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 쳤거나 모르겠어요</Btn></>}
      {s === 'dry' && <><Btn main onClick={() => go({ step: 'wet' })}>다시 보기</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 쳤거나 모르겠어요</Btn></>}
      {s === 'home' && <><Btn main onClick={() => go({ step: 'end' })}>입구를 열었어요</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 쳤거나 모르겠어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 약 칠 때</Btn><Btn onClick={() => go({ step: 'sting', back: s })}>누가 벌에 쏘였어요</Btn></>}
      {s === 'sting' && <><Btn onClick={() => go({ step: 'still', on: [] })}>숨이 답답하거나 붓거나 어지러워요</Btn><Btn onClick={() => go({ step: 'rest' })}>쏘인 데만 아파요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go({ step: v.back })}>가라앉았어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>숨이 답답하거나 붓거나 어지러워요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back, faint: false, on: [] })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'sting', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back, faint: false, on: [] })}>구급대에 맡겼어요</Btn></>}
    </Page>
  );
}

/* ── 비닐 개폐기 ── */

const ROL = ['단추를 멈춤에 뒀어요', '차단기를 내렸어요', '자물쇠와 이름표를 걸었어요', '눌러 봐도 안 돌아요'];

/** 손대기 전에 전원을 끊고 눌러 본다. 말려 들어가면 전원부터 끄고 몸을 본다. */
export function RollMotor({ thumb = false, number = '119', checks: own = ROL }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'run' | 'cut' | 'fix' | 'clear' | 'caught' | 'limb' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; sure: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'run', back: 'run', sure: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ cut1: { step: 'cut', on: own.slice(0, 2) }, off: { step: 'cut', on: own.slice(0, 4) }, fix: { step: 'fix' }, clear: { step: 'clear' }, caught: { step: 'caught', back: 'run' }, limb: { step: 'limb' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 길에서 구급대를 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const clean = !v.sure && !v.on.length;
  const say = { run: '도는 축에 손과 옷을 대지 않아요', cut: left > 0 ? '만지기 전에 전원부터 끊어요' : '이제 혼자 돌지 않아요', fix: '이제 비닐을 풀어요', clear: '모두 물러난 다음 자물쇠를 풀어요', caught: '전원부터 꺼요', limb: '몸이 빠졌나요?', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '비닐을 다 올렸어요' }[s];
  const sub = { run: '누르기 전에 소매와 목수건, 머리를 묶어요', cut: left > 0 ? `${left}가지 남았어요` : '자물쇠를 건 분이 열쇠를 가져요', fix: '축을 받쳐요. 떨어지거나 되감길 수 있어요', clear: '건 분만 풀어요. 연장과 받침도 치워요', caught: '단추로 안 멈추면 차단기를 내려요. 잡아당기지 않아요', limb: '거꾸로 돌리지 않아요. 천은 자를 수 있으면 잘라요', still: '전원을 꺼 둬요. 피가 나는 데는 깨끗한 천으로 눌러요', press: `${number}에 알리고 제세동기를 가져오게 해요`, end: '덮개를 씌워 두고 단추는 손 닿는 데 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ cut1: '전원 끊는 중', off: '전원을 끊음', fix: '비닐 푸는 중', clear: '물러나기', caught: '말려 들어감', limb: '몸 보기', still: '전화함', press: '숨을 안 쉼', end: '다 올림' }} off="전화는 인터넷이 없어도 돼요." over="비닐 개폐기" say={say} sub={sub} big={s === 'caught' || s === 'limb' || s === 'still' || s === 'press'} h={196}
      label={{ run: '축이 비닐을 감아 올리는 중', cut: `전원을 끊는 개폐기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, fix: '전원을 끊고 비닐을 푸는 분', clear: '개폐기에서 물러난 분들', caught: '도는 축에 말려 들어간 분', limb: '축이 멈춤. 말려 들어간 분을 보는 중', still: `밖에 누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '비닐이 올라가고 개폐기가 멈춤' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'run' || s === 'cut' || s === 'fix' || s === 'clear' || s === 'end') && <><D k="sheet" w={6} d="M20 34H240V184H20Z" /><D k="sel" w={5} d="M240 74H286V118H240Z" /></>}
        {(s === 'run' || s === 'cut' || s === 'fix' || s === 'clear') && <><D w={13} d="M20 96H240" /><D k="soft" w={5} d="M52 103V184M96 103V184M140 103V184M184 103V184" /></>}
        {s === 'end' && <><D w={13} d="M20 50H240" /><Done x={322} y={96} /></>}
        {s === 'run' && <D k="go" w={7} d="M336 140V60M316 80L336 58L356 80" />}
        {s === 'cut' && <><D k="bad" w={6} d="M250 84L276 108M276 84L250 108" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'fix' && <><Guy x={120} y={184} /><D k="go" w={8} d="M200 184V104" /><D k="bad" w={6} d="M250 84L276 108M276 84L250 108" /></>}
        {s === 'clear' && <><Guy x={326} y={184} /><Guy x={380} y={184} /></>}
        {(s === 'caught' || s === 'limb') && <><D w={13} d="M20 70H286" /><D k={s === 'caught' ? 'bad' : 'off'} w={8} d="M110 62Q100 92 134 96" /><Guy x={150} y={184} k="off" /><D k="sel" w={5} d="M286 48H332V92H286Z" /></>}
        {s === 'caught' && <Cross x={372} y={140} />}
        {s === 'limb' && <T x={370} y={130}>?</T>}
        {s === 'still' && <><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'run' && <><Btn main onClick={() => go({ step: 'end' })}>끝까지 열었어요</Btn><Btn onClick={() => go({ step: 'cut', on: [] })}>비닐이 걸렸어요</Btn><Btn onClick={() => go({ step: 'caught', back: s })}>옷이나 손이 말려 들어갔어요</Btn></>}
      {s === 'cut' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'fix', sure: true })}>고치러 가기</Btn>{clean && <Btn onClick={() => go({ step: 'run' })}>잘못 봤어요</Btn>}<Btn onClick={() => go({ step: 'caught', back: s })}>옷이나 손이 말려 들어갔어요</Btn></>}
      {s === 'fix' && <><Btn main onClick={() => go({ step: 'clear' })}>다 풀었어요</Btn><Btn onClick={() => go({ step: 'cut', on: [] })}>축이 움직였어요</Btn><Btn onClick={() => go({ step: 'caught', back: s })}>옷이나 손이 말려 들어갔어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'run', sure: false })}>내가 건 것을 풀었어요</Btn><Btn onClick={() => go({ step: 'fix' })}>고칠 것이 남았어요</Btn><Btn onClick={() => go({ step: 'caught', back: s })}>옷이나 손이 말려 들어갔어요</Btn></>}
      {s === 'caught' && <><Btn main onClick={() => go({ step: 'limb', sure: true })}>멈췄어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'limb' && <><Btn onClick={() => go({ step: 'cut', on: [] })}>빠졌고 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아프거나 피가 나요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>안 빠지거나 목이 감겼어요</Btn><Btn onClick={() => go({ step: 'caught' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'cut', faint: false, on: [] })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'limb', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'cut', faint: false, on: [] })}>구급대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 쪽 열기</Btn><Btn onClick={() => go({ step: 'caught', back: s })}>옷이나 손이 말려 들어갔어요</Btn></>}
    </Page>
  );
}

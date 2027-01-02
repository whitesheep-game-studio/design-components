import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 간판 가게 여덟 종(WSDS 1.91.0). 간판을 만들고 다는 분이 장갑을 끼고 밖에서 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 줄에 닿았다는 단추는 재기 전에도 누를 수 있다.
 * 거리·바람·시간·날수와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 간판 허가 묻기 ── */

/** 만들기 전에 구청에 묻는다. 답을 못 들었으면 만들지 않고, 건 다음에는 안전점검을 신청한다. */
export function SignRule({ thumb = false, most = 15 }: P & { /** 안전점검을 신청할 날수(일) */ most?: number } = {}) {
  type Step = 'size' | 'office' | 'hold' | 'paper' | 'wait' | 'fix' | 'make' | 'hung' | 'end';
  type V = { step: Step; days: number; exempt: boolean; on: string[] };
  const start: V = { step: 'size', days: 0, exempt: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ size1: { step: 'size', on: ['가로와 세로를 쟀어요', '달 높이를 쟀어요'] }, ready: { step: 'size', on: ['가로와 세로를 쟀어요', '달 높이를 쟀어요', '가게 앞 사진을 찍었어요'] }, office: { step: 'office' }, hold: { step: 'hold' }, paper: { step: 'paper' }, wait: { step: 'wait' }, fix: { step: 'fix' }, make: { step: 'make' }, hung: { step: 'hung', days: 5 }, free1: { step: 'make', exempt: true }, last: { step: 'hung', days: 15 }, late: { step: 'hung', days: 16 }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = ['가로와 세로를 쟀어요', '달 높이를 쟀어요', '가게 앞 사진을 찍었어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { size: left > 0 ? '묻기 전에 재요' : '구청에 전화해요', office: '구청에서 뭐라고 했나요?', hold: '아직 만들지 않아요', paper: '서류를 내요', wait: '답을 기다려요', fix: '크기나 자리를 고쳐요', make: v.exempt ? '말한 크기대로 만들어요' : '허가받은 대로 만들어요', hung: v.days > most ? '오늘 바로 신청해요' : v.days === most ? '오늘 신청해요' : '안전점검을 신청해요', end: v.exempt ? '사진을 보관해요' : '서류와 사진을 보관해요' }[s];
  const sub = { size: left > 0 ? `${left}가지 남았어요` : '동네마다 규칙이 달라요', office: '크기, 높이, 불이 켜지는지 말해요', hold: '허가 없이 달면 떼야 할 수 있어요', paper: '누가 내는지, 무엇이 있어야 하는지 물어봐요', wait: '아직 자재를 자르지 않아요', fix: '어디가 안 맞는지 물어봐요', make: v.exempt ? '바뀌는 것이 있으면 먼저 물어봐요' : '바뀌는 것이 있으면 먼저 물어봐요', hung: v.days > most ? '정한 날이 지났어요' : v.days === most ? '오늘이 마지막 날이에요' : `${most}일 안에 해요. 우리 간판도 받는지 물어봐요`, end: v.exempt ? '구청에 물은 날과 답을 적어 둬요' : '허가가 끝나는 날을 적어 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ size1: '재는 중', ready: '다 잼', office: '구청에 물음', hold: '아직 안 만듦', paper: '서류 내기', wait: '답 기다리기', fix: '고치기', make: '만드는 중', hung: '안전점검 신청', free1: '허가가 필요 없음', last: '마지막 날', late: '정한 날이 지남', end: '마침' }} off="적은 것은 이 기기에 남아 있어요." over="간판을 만들기 전에 묻기" say={say} sub={sub} big={s === 'hold' || s === 'fix'} h={196}
      label={{ size: `가게 앞과 간판 너비. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, office: '간판을 두고 구청에 전화하는 중', hold: '간판을 아직 만들지 않음', paper: '간판 서류', wait: '서류를 내고 기다리는 중', fix: '간판이 규칙에 안 맞음', make: '가게 앞에 간판을 다는 중', hung: `간판을 단 뒤. ${most}일 가운데 ${v.days}일`, end: '간판을 단 가게 앞' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'size' || s === 'office' || s === 'hold' || s === 'fix' || s === 'make' || s === 'hung' || s === 'end') && <><D k="sheet" w={6} d="M20 184V50H200V184" /><D k="soft" w={6} d="M90 184V134H134V184" /></>}
        {(s === 'size' || s === 'office' || s === 'make' || s === 'hung' || s === 'end') && <D k="sel" w={7} d="M40 72H180V112H40Z" />}
        {s === 'size' && <><D k="go" w={6} d="M40 28H180M40 18V38M180 18V38" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'office' && <><Guy x={250} y={184} /><D k="off" w={6} d={phone(300, 46, 66, 120, 12)} /></>}
        {s === 'hold' && <><D k="soft" w={7} d="M40 72H180V112H40Z" /><Cross x={310} y={90} /></>}
        {(s === 'paper' || s === 'wait') && <><D k="sel" w={6} d="M70 30H190V170H70Z" /><D k="soft" w={6} d="M94 66H166M94 98H166M94 130H140" /></>}
        {s === 'paper' && <D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" />}
        {s === 'wait' && <><Dot x={320} y={86} r={34} k="sheet" w={7} /><D w={6} d="M320 64V88L336 98" /></>}
        {s === 'fix' && <><D k="bad" w={7} d="M40 72H250V112H40Z" /><D k="go" w={7} d="M350 92H290M308 74L290 92L308 110" /></>}
        {s === 'make' && <Guy x={260} y={184} />}
        {s === 'hung' && <><Bar x={290} end={400} y={124} part={v.days / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.days} / ${most}일`}</T></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'size' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'office' })}>다음: 구청에 묻기</Btn></>}
      {s === 'office' && <><Btn onClick={() => go({ step: 'paper' })}>허가나 신고가 있어야 한대요</Btn><Btn onClick={() => go({ step: 'make', exempt: true })}>둘 다 없어도 된대요</Btn><Btn onClick={() => go({ step: 'hold' })}>아직 답이 없거나 모르겠어요</Btn></>}
      {s === 'hold' && <Btn main onClick={() => go({ step: 'office' })}>다시 묻기</Btn>}
      {s === 'paper' && <><Btn main onClick={() => go({ step: 'wait' })}>냈어요</Btn><Btn onClick={() => go({ step: 'office' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'size', on: [] })}>크기나 자리가 바뀌었어요</Btn></>}
      {s === 'wait' && <><Btn main onClick={() => go({ step: 'make', exempt: false })}>허가가 나왔어요</Btn><Btn onClick={() => go({ step: 'fix' })}>안 된다거나 고치래요</Btn><Btn onClick={() => go({ step: 'paper' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'size', on: [] })}>크기나 자리가 바뀌었어요</Btn></>}
      {s === 'fix' && <><Btn main onClick={() => go({ step: 'size', on: [] })}>고쳤어요. 다시 재기</Btn><Btn onClick={() => go({ step: 'wait' })}>잘못 눌렀어요</Btn></>}
      {s === 'make' && <><Btn main onClick={() => go({ step: 'hung', days: 0 })}>간판을 달았어요</Btn><Btn onClick={() => go({ step: v.exempt ? 'office' : 'wait' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'size', on: [] })}>크기나 자리가 바뀌었어요</Btn></>}
      {s === 'hung' && <><Count name="단 뒤 지난 날" n={v.days} max={most * 4} step={1} unit="일" thumb={thumb} onSet={(days) => go({ days }, false)} /><Btn main onClick={() => go({ step: 'end' })}>신청했어요</Btn><Btn onClick={() => go({ step: 'end' })}>안 받아도 된대요</Btn><Btn onClick={() => go({ step: 'make' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'size', on: [] })}>크기나 자리가 바뀌었어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 간판</Btn><Btn onClick={() => go({ step: 'hung' })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

/* ── 전깃줄 거리 ── */

/** 안 잰 거리는 안 잼이라고 보인다. 가깝거나 모르겠으면 한전에 먼저 전화하고, 줄에 닿으면 차에서 내리지 않는다. */
export function LineNear({ thumb = false, low = 3, away = 10, number = '119' }: P & { /** 전깃줄에 이보다 가까이 가지 않는다(m) */ low?: number; /** 줄에 닿은 차에서 떨어져 있을 거리(m) */ away?: number; number?: string } = {}) {
  type Step = 'look' | 'ask' | 'work' | 'touch' | 'jump' | 'how' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; gap: number | null; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'look', gap: null, back: 'look', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ near: { step: 'look', gap: 2 }, far: { step: 'look', gap: 6 }, ask: { step: 'ask' }, work: { step: 'work' }, touch: { step: 'touch', back: 'work' }, jump: { step: 'jump' }, how: { step: 'how' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.gap === null ? '안 잼' : `${v.gap}m`;
  const bare = v.gap === null;
  const thin = (v.gap ?? low) < low;
  const fit = (v.gap ?? low) >= low;
  const say = { look: bare ? '전깃줄까지 얼마나 되나요?' : thin ? `${low}m보다 가까워요. 올라가지 않아요` : '여기서 일해도 돼요', ask: '줄을 덮거나 끊어 달라고 해요', work: '줄에서 떨어져 일해요', touch: '차에서 내리지 않아요', jump: '두 발을 모아 뛰어내려요', how: '감전된 분이 있나요?', rest: '한전이 볼 때까지 다가가지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '차의 팔을 접고 움직여요' }[s];
  const sub = { look: bare ? '밑에서 눈으로 봐요. 줄자나 막대를 대지 않아요' : thin ? '한전에 먼저 전화해요' : '차의 팔과 긴 자재까지 생각해요', ask: '끝날 때까지 아무도 올라가지 않아요', work: '한 분은 아래에서 줄만 봐요', touch: `다른 분은 ${away}m 넘게 떨어져요. 한전과 ${number}에 전화해요`, jump: '차와 땅을 함께 짚지 않아요. 발을 끌며 멀어져요', how: '나아 보이는 분도 모두 물어봐요', rest: '차도 검사받은 다음에 써요', still: '감전이라고 말해요. 나아 보여도 진료를 받아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '나갈 때도 위를 한 번 더 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ near: '3m보다 가까움', far: '떨어져 있음', ask: '한전에 전화', work: '일하는 중', touch: '줄에 닿음', jump: '차에 불이 남', how: '감전 묻기', rest: '확인 기다리기', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="전깃줄 가까이에서 일하기" say={say} sub={sub} big={s === 'touch' || s === 'jump' || s === 'how' || s === 'still' || s === 'press'} h={196}
      label={{ look: `벽의 간판과 그 옆 전깃줄. ${heat}`, ask: '전깃줄 때문에 한전에 전화하는 중', work: '한 분이 아래에서 전깃줄을 봄', touch: '차의 바구니가 전깃줄에 닿음', jump: '불난 차에서 두 발을 모아 멀어지는 중', how: '모두에게 몸이 어떤지 묻는 중', rest: '전기를 끊은 전깃줄. 다가가지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '전깃줄과 간판이 떨어져 있음' }[s]}
      pic={<>{(s === 'look' || s === 'ask' || s === 'work' || s === 'touch' || s === 'jump' || s === 'how' || s === 'rest' || s === 'end') && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'work' || s === 'end') && <><D k="sheet" w={6} d="M20 184V40H150V184" /><D k="sel" w={7} d="M40 64H130V100H40Z" /></>}
        {(s === 'look' || s === 'ask' || s === 'work' || s === 'touch' || s === 'rest' || s === 'end') && <D w={7} d="M370 184V30M346 46H394" />}
        {(s === 'look' || s === 'ask' || s === 'work') && <D k="bad" w={6} d="M216 40Q280 66 346 46" />}
        {s === 'look' && <><D k="go" w={6} d="M164 82H206" /><T x={280} y={130}>?</T></>}
        {s === 'ask' && <><Guy x={80} y={184} /><D k="off" w={6} d={phone(130, 46, 66, 120, 12)} /></>}
        {s === 'work' && <Guy x={240} y={184} />}
        {(s === 'touch' || s === 'jump') && <><D k="sheet" w={6} d="M20 184V146H130V184Z" /><D w={7} d="M90 146L190 84" /></>}
        {s === 'touch' && <><D k="sel" w={6} d="M176 40H216V84H176Z" /><D k="bad" w={6} d="M216 60Q280 76 346 46" /><D k="bad" w={7} d="M252 88L232 116H256L240 144" /></>}
        {s === 'jump' && <><D k="bad" w={7} d="M40 140Q28 112 52 88Q56 106 66 110Q76 98 70 80Q102 106 88 140Z" /><Guy x={240} y={184} /><D k="go" w={7} d="M290 120H366M348 102L366 120L348 138" /></>}
        {s === 'how' && <><Guy x={110} y={184} k="off" /><Guy x={220} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'rest' && <><D k="soft" w={6} d="M216 40Q280 66 346 46" /><Guy x={60} y={184} /><Cross x={150} y={100} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <><D k="soft" w={6} d="M260 36Q300 60 346 46" /><Done x={240} y={110} /></>}</>}>
      {s === 'look' && <><Reading name="전깃줄까지" n={v.gap} base={5} min={0} max={30} step={1} unit="m" none="안 잼" thumb={thumb} onSet={(gap) => go({ gap }, false)} />{fit && <Btn main off={bare} onClick={() => go({ step: 'work' })}>일 시작하기</Btn>}{thin && <Btn main onClick={() => go({ step: 'ask' })}>한전에 전화하기</Btn>}<Btn onClick={() => go({ step: 'ask' })}>얼마나 되는지 모르겠어요</Btn><Btn onClick={() => go({ step: 'touch', back: s })}>차나 간판이 줄에 닿았어요</Btn></>}
      {s === 'ask' && <><Btn main onClick={() => go({ step: 'work' })}>해 줬고, 떨어질 거리도 알려 줬어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'touch', back: s })}>차나 간판이 줄에 닿았어요</Btn></>}
      {s === 'work' && <><Btn main onClick={() => go({ step: 'end' })}>일을 마쳤어요</Btn><Btn onClick={() => go(start)}>가까워졌거나 바람이 불어요</Btn><Btn onClick={() => go({ step: 'touch', back: s })}>차나 간판이 줄에 닿았어요</Btn></>}
      {s === 'touch' && <><Btn main onClick={() => go({ step: 'how' })}>한전이 전기를 끊었대요</Btn><Btn onClick={() => go({ step: 'jump' })}>차에 불이 났어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'jump' && <><Btn main onClick={() => go({ step: 'how' })}>모두 멀리 떨어졌어요</Btn><Btn onClick={() => go({ step: 'touch' })}>잘못 눌렀어요</Btn></>}
      {s === 'how' && <><Btn onClick={() => go({ step: 'still', on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>둘 다 봤어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>이제 아프거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'touch', back: s })}>차나 간판이 줄에 닿았어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'how', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'how', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'how', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 자리</Btn><Btn onClick={() => go({ step: 'work' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'touch', back: s })}>차나 간판이 줄에 닿았어요</Btn></>}
    </Page>
  );
}

/* ── 바구니차 ── */

const SKY = ['평평하고 단단한 땅에 받침다리를 폈어요', '안전대를 바구니 고리에 걸었어요', '사람과 짐이 정한 무게 안이에요', '아래로 사람이 못 지나가게 막았어요'];

/** 받침과 안전대와 무게를 본 다음에 바람을 잰다. 바구니가 멈추면 안에서 기다린다. */
export function SkyBasket({ thumb = false, most = 10, number = '119', checks: own = SKY }: P & { /** 바람이 이만큼 불면 올라가지 않는다(m/s) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'prep' | 'wind' | 'stay' | 'up' | 'down' | 'stuck' | 'high' | 'hang' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; wind: number | null; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'prep', wind: null, back: 'prep', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ prep1: { step: 'prep', on: own.slice(0, 2) }, ready: { step: 'prep', on: own.slice(0, 4) }, wind: { step: 'wind' }, calm: { step: 'wind', wind: 4 }, gust: { step: 'wind', wind: 12 }, stay: { step: 'stay' }, up: { step: 'up', wind: 4 }, down: { step: 'down', wind: 4 }, stuck: { step: 'stuck', wind: 4 }, high: { step: 'high', wind: 4 }, hang: { step: 'hang', back: 'up' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'up' }, press: { step: 'press', back: 'up' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.wind === null ? '안 잼' : `${v.wind}m/s`;
  const bare = v.wind === null;
  const windy = (v.wind ?? 0) >= most;
  const calm = (v.wind ?? 0) < most;
  const say = { prep: left > 0 ? '올리기 전에 봐요' : '차가 단단히 섰어요', wind: bare ? '바람을 재요' : windy ? `${most}m/s 이상이에요. 올라가지 않아요` : '올라가도 돼요', stay: '오늘은 올라가지 않아요', up: '바구니 안에 서서 일해요', down: '지금 천천히 내려와요', stuck: '바구니에서 나오지 않아요', high: `아래에서 ${number}에 전화해요`, hang: `지금 ${number}에 전화해요`, rest: '차를 다시 본 다음에 써요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '팔을 접은 다음 다리를 접어요' }[s];
  const sub = { prep: left > 0 ? `${left}가지 남았어요` : '이제 바람을 재요', wind: bare ? '위는 땅보다 바람이 세요' : windy ? '비, 눈, 안개, 천둥 때도 멈춰요' : '끝날 때까지 한 분은 아래에 있어요', stay: '차의 팔을 접고 날릴 것을 묶어요', up: '난간을 딛거나 사다리를 놓지 않아요', down: '팔을 더 뻗지 않아요. 아래를 비워요', stuck: '안전대를 건 채로 있어요. 아래에 있는 분이 비상 내림을 써요', high: '사다리로 옮겨 타지 않아요. 계속 말을 걸어요', hang: '매달렸으면 다리를 들고 움직이게 해요. 떨어졌으면 옮기지 않아요', rest: '기울었거나 멈췄으면 기사가 먼저 봐요', still: '목과 허리를 움직이지 않게 해요. 혼자 두지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '그다음에 길을 열어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ prep1: '보는 중', ready: '모두 봄', wind: '바람 재기', calm: '바람이 약함', gust: '바람이 셈', stay: '오늘은 안 올라감', up: '바구니 위', down: '내려오는 중', stuck: '바구니가 멈춤', high: '119에 전화', hang: '매달림', rest: '다시 보기', still: '전화함', press: '숨을 안 쉼', end: '모두 내려옴' }} off="전화는 인터넷이 없어도 돼요." over="바구니차로 올라가기" say={say} sub={sub} big={s === 'stay' || s === 'down' || s === 'stuck' || s === 'high' || s === 'hang' || s === 'still' || s === 'press'} h={196}
      label={{ prep: `받침다리를 편 차. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, wind: `차 옆으로 바람이 붊. ${heat}`, stay: '바람이 세서 팔을 접어 둠', up: '간판 옆 바구니에서 일하는 중', down: '바구니를 내리는 중', stuck: '바구니가 높은 데서 멈춤', high: '높은 바구니에 있는 분을 위해 전화하는 중', hang: '바구니 밑에 안전대로 매달린 분이 있음', rest: '팔을 접고 세워 둔 차', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '팔을 접은 차. 모두 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s !== 'still' && s !== 'press' && <><D k="sheet" w={6} d="M30 160V120H150V160Z" /><D w={6} d="M40 160L20 184M140 160L160 184" /></>}
        {(s === 'prep' || s === 'wind' || s === 'stay' || s === 'rest' || s === 'end') && <D w={7} d="M60 120V98H150" />}
        {s === 'prep' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {(s === 'wind' || s === 'stay') && <D k="soft" w={7} d="M210 44H370M234 74H350" />}
        {s === 'wind' && <T x={290} y={130}>?</T>}
        {s === 'stay' && <Cross x={290} y={130} />}
        {(s === 'up' || s === 'stuck' || s === 'high' || s === 'hang') && <><D w={7} d="M90 120L200 96" /><D k="sel" w={6} d="M196 56H240V100H196Z" /></>}
        {(s === 'up' || s === 'stuck' || s === 'high') && <Guy x={218} y={96} k="sheet" />}
        {s === 'up' && <><D w={6} d="M270 184V16" /><D k="sel" w={7} d="M286 46H396V90H286Z" /></>}
        {s === 'down' && <><D w={7} d="M153 130H193" /><D k="sel" w={6} d="M196 106H240V150H196Z" /><Guy x={218} y={146} k="sheet" /><D k="go" w={7} d="M320 60V140M300 122L320 142L340 122" /></>}
        {s === 'stuck' && <Cross x={320} y={80} />}
        {(s === 'high' || s === 'hang') && <Ring x={300} y={50} no={number} />}
        {s === 'hang' && <><D w={5} d="M218 100V122" /><Guy x={218} y={180} k="off" /></>}
        {s === 'rest' && <T x={340} y={100}>?</T>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={300} y={96} />}</>}>
      {s === 'prep' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'wind' })}>바람 재기</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'wind' && <><Reading name="바람" n={v.wind} base={4} min={0} max={30} step={1} unit="m/s" none="안 잼" thumb={thumb} onSet={(wind) => go({ wind }, false)} />{calm && <Btn main off={bare} onClick={() => go({ step: 'up' })}>올라가기</Btn>}{windy && <Btn main onClick={() => go({ step: 'stay' })}>미루기</Btn>}<Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'stay' && <><Btn main onClick={() => go(start)}>다시 보기</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'up' && <><Btn main onClick={() => go({ step: 'end' })}>모두 내려왔어요</Btn><Btn onClick={() => go({ step: 'down' })}>차가 기울거나 바람이 세요</Btn><Btn onClick={() => go({ step: 'stuck' })}>바구니가 안 내려와요</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'down' && <><Btn main onClick={() => go({ step: 'rest' })}>바구니가 땅에 내려왔어요</Btn><Btn onClick={() => go({ step: 'stuck' })}>바구니가 안 내려와요</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'stuck' && <><Btn main onClick={() => go({ step: 'rest' })}>바구니가 땅에 내려왔어요</Btn><Btn onClick={() => go({ step: 'high' })}>그래도 안 내려와요</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'high' && <><Btn main onClick={() => go({ step: 'rest' })}>바구니가 땅에 내려왔어요</Btn><Btn onClick={() => go({ step: 'rest' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'stuck' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'hang' && <><Btn main onClick={() => go({ step: 'still', on: [] })}>땅에 내려와 있어요</Btn><Btn onClick={() => go({ step: v.back === 'up' ? 'down' : v.back === 'down' ? 'down' : v.back === 'stuck' ? 'down' : v.back === 'high' ? 'down' : 'rest' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다시 봤어요</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'up' ? 'down' : v.back === 'down' ? 'down' : v.back === 'stuck' ? 'down' : v.back === 'high' ? 'down' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'hang', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'up' ? 'down' : v.back === 'down' ? 'down' : v.back === 'stuck' ? 'down' : v.back === 'high' ? 'down' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 자리</Btn><Btn onClick={() => go({ step: 'up' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'hang', back: s })}>떨어졌거나 안전대에 매달렸어요</Btn></>}
    </Page>
  );
}

/* ── 낡은 간판 떼기 ── */

const OLD = ['아래 길을 막았어요', '간판 전기를 끄고 잠갔어요', '크레인이나 줄로 간판을 맸어요', '안전대를 단단한 데에 걸었어요'];

/** 길을 막고 위에서 간판을 잡은 다음에만 볼트를 푼다. 떨어질 것 같으면 누구도 밑에 가지 않는다. */
export function OldSign({ thumb = false, number = '119', checks: own = OLD }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'undo' | 'lower' | 'wall' | 'close' | 'loose' | 'hit' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', prev: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, held: { step: 'ready', on: own.slice(0, 4) }, undo: { step: 'undo' }, lower: { step: 'lower' }, wall: { step: 'wall' }, close: { step: 'close' }, loose: { step: 'loose', back: 'ready' }, hit: { step: 'hit', prev: 'undo' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], prev: 'undo' }, press: { step: 'press', prev: 'undo' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '볼트를 풀기 전에 해요' : '간판을 붙들어 맸어요', undo: '줄이 팽팽한지 보고 풀어요', lower: '천천히 내려요', wall: '벽에 전선이나 볼트가 남았나요?', close: '전선 끝을 막고 볼트를 빼요', loose: '밑에서 모두 비켜요', hit: `${number}에 전화해요. 위부터 봐요`, rest: '오늘은 일을 멈춰요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '막은 길을 열어요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '이제 볼트를 풀어도 돼요', undo: '한 분이 아래에서 신호를 보내요', lower: '간판 밑에 아무도 서지 않아요', wall: '구멍 둘레에 금이 갔는지도 봐요', close: '하는 동안 전기는 잠가 둬요', loose: `붙잡으러 가지 않아요. 길을 막고 ${number}에 전화해요`, hit: '더 떨어질 것이 있으면 밑에 들어가지 않아요', rest: '간판이 걸려 있으면 길을 계속 막아 둬요', still: '목과 허리를 움직이지 않게 해요. 혼자 두지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '볼트와 유리부터 주워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '막는 중', held: '붙들어 맴', undo: '볼트 푸는 중', lower: '내리는 중', wall: '벽 보기', close: '막는 중 (벽)', loose: '떨어질 듯함', hit: '누가 맞음', rest: '오늘은 멈춤', still: '전화함', press: '숨을 안 쉼', end: '다 뗌' }} off="전화는 인터넷이 없어도 돼요." over="낡은 간판 떼기" say={say} sub={sub} big={s === 'loose' || s === 'hit' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `위에서 줄로 맨 낡은 간판. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, undo: '줄이 붙든 채 볼트를 푸는 중', lower: '간판을 줄로 내리는 중', wall: '간판이 있던 벽에 남은 구멍', close: '벽에 남은 것을 막는 중', loose: '간판이 한쪽만 걸려 있음. 밑에 아무도 없음', hit: '간판 밑에 누운 분이 있음. 전화하는 중', rest: '간판 밑 길을 막아 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '낡은 간판을 떼고 벽이 깨끗함' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'undo') && <><D k="sel" w={7} d="M60 80H200V130H60Z" /><D k="bad" w={5} d="M100 84L112 100L104 126" /></>}
        {(s === 'ready' || s === 'undo') && <D w={6} d="M130 10V40M130 40L70 80M130 40L190 80" />}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'undo' && <><Dot x={74} y={94} r={5} k="go" w={5} /><Dot x={186} y={94} r={5} k="go" w={5} /><Guy x={260} y={184} /></>}
        {s === 'lower' && <><D k="sel" w={7} d="M60 116H200V166H60Z" /><D w={6} d="M130 10V76M130 76L70 116M130 76L190 116" /><D k="go" w={7} d="M300 50V130M280 112L300 132L320 112" /></>}
        {(s === 'wall' || s === 'close' || s === 'end') && <D k="sheet" w={6} d="M20 184V30H240V184" />}
        {(s === 'wall' || s === 'close') && <><Dot x={70} y={80} r={7} k="line" w={5} /><Dot x={190} y={80} r={7} k="line" w={5} /><Dot x={70} y={130} r={7} k="line" w={5} /><Dot x={190} y={130} r={7} k="line" w={5} /></>}
        {s === 'wall' && <T x={340} y={100}>?</T>}
        {s === 'close' && <><D k="go" w={7} d="M60 104H80M180 104H200" /><Guy x={290} y={184} /></>}
        {s === 'loose' && <D k="bad" w={7} d="M60 40L196 76L184 120L48 84Z" />}
        {s === 'hit' && <><D k="bad" w={7} d="M60 20L196 46L186 84L50 58Z" /><Lie x={130} y={160} /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <D k="soft" w={7} d="M50 50H190V100H50Z" />}
        {(s === 'loose' || s === 'rest') && <D w={7} d="M250 184V130M390 184V130M240 144H400" />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'undo' })}>볼트 풀기</Btn><Btn onClick={() => go({ step: 'loose', back: s })}>곧 떨어질 것 같아요</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'undo' && <><Btn main onClick={() => go({ step: 'lower' })}>볼트를 다 풀었어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>줄이 느슨하거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'loose', back: s })}>곧 떨어질 것 같아요</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'lower' && <><Btn main onClick={() => go({ step: 'wall' })}>땅에 내려왔어요</Btn><Btn onClick={() => go({ step: 'loose', back: s })}>곧 떨어질 것 같아요</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'wall' && <><Btn onClick={() => go({ step: 'close' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'close' && <><Btn main onClick={() => go({ step: 'wall' })}>벽을 다시 보기</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'loose' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>구조대가 가까이 가도 된대요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'hit' && <><Btn main onClick={() => go({ step: 'still', on: [] })}>더 떨어질 것이 없어요</Btn><Btn onClick={() => go({ step: 'rest' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>처음부터 다시 보기</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'hit', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 간판</Btn><Btn onClick={() => go({ step: 'wall' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'hit', prev: s })}>맞았거나 떨어진 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 벽에 볼트 박기 ── */

const WAL = ['탐지기로 전선과 철근을 찾았어요', '보안경과 방진 마스크를 썼어요', '뚫고 나서 먼지를 털어 냈어요'];

/** 벽이 무엇인지 모르면 뚫지 않는다. 볼트를 모두 당겨 보고, 헛도는 구멍은 다시 쓰지 않는다. */
export function WallBolt({ thumb = false, most = 4, number = '119', checks: own = WAL }: P & { /** 간판을 거는 볼트 수(개) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'wall' | 'other' | 'ask' | 'find' | 'pull' | 'bad' | 'hang' | 'wire' | 'far' | 'how' | 'fixer' | 'still' | 'press' | 'end';
  type V = { step: Step; tested: number; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'wall', tested: 0, back: 'wall', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ other: { step: 'other' }, ask: { step: 'ask' }, find1: { step: 'find', on: own.slice(0, 1) }, holes: { step: 'find', on: own.slice(0, 3) }, pull: { step: 'pull', tested: 2 }, held: { step: 'pull', tested: 4 }, bad: { step: 'bad' }, hang: { step: 'hang', tested: 4 }, wire: { step: 'wire', back: 'find' }, far: { step: 'far', back: 'find' }, how: { step: 'how' }, fixer: { step: 'fixer' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { wall: '벽이 무엇인가요?', other: '그 벽에 맞는 볼트를 골라요', ask: '뚫지 않아요. 구조를 아는 분에게 물어요', find: left > 0 ? '전선부터 찾고 뚫어요' : '구멍이 다 됐어요', pull: v.tested >= most ? '볼트가 모두 버텼어요' : '달기 전에 볼트를 모두 당겨 봐요', bad: '그 구멍은 쓰지 않아요', hang: '정한 볼트를 모두 채워요', wire: '드릴을 놓고 차단기부터 내려요', far: `떨어져서 ${number}에 전화해요`, how: '감전된 분이 있나요?', fixer: '끈 채로 두고 전기 기사를 불러요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '큰 바람이 지나면 다시 봐요' }[s];
  const sub = { wall: '겉 마감 뒤도 봐요', other: '볼트 설명서에서 우리 벽을 찾아요', ask: '건물 관리하는 분이나 구조 기술자에게 전화해요', find: left > 0 ? `${left}가지 남았어요` : '이제 볼트를 모두 당겨 봐요', pull: v.tested >= most ? '이제 간판을 달아요' : '당기는 시험기가 있으면 그것으로 해요', bad: '더 조이거나 접착제로 메우지 않아요', hang: '마지막 볼트를 조일 때까지 붙들어 둬요', wire: '뚫은 곳과 붙어 있는 분을 만지지 않아요', far: '전기를 끊어 달라고 말해요. 아무도 다가가지 않아요', how: '찌릿했던 것도 말해요', fixer: '구멍을 메우지 않고 자리를 보여 줘요', still: '감전이라고 말해요. 나아 보여도 진료를 받아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '벽, 볼트, 날짜를 적어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ other: '속이 빈 벽', ask: '모르는 벽', find1: '뚫기 전', holes: '구멍이 됨', pull: '당겨 보는 중', held: '모두 버팀', bad: '헛돌았음', hang: '간판 다는 중', wire: '전선을 뚫음', far: '차단기를 못 내림', how: '감전 묻기', fixer: '기사 부르기', still: '전화함', press: '숨을 안 쉼', end: '다 달았음' }} off="전화는 인터넷이 없어도 돼요." over="벽에 볼트 박기" say={say} sub={sub} big={s === 'bad' || s === 'wire' || s === 'far' || s === 'how' || s === 'still' || s === 'press'} h={196}
      label={{ wall: '벽과 볼트', other: '속이 빈 블록과 거기 맞는 볼트', ask: '속을 모르는 벽. 전화로 묻는 중', find: `벽에 댄 드릴. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, pull: `벽에 박은 볼트를 당겨 봄. ${most}개 가운데 ${v.tested}개`, bad: '부서진 구멍에서 볼트가 빠짐', hang: '네 귀에 볼트를 채운 벽의 간판', wire: '드릴이 벽 속 전선에 닿음. 차단기를 먼저 내림', far: '벽에서 떨어져 전화하는 중', how: '드릴을 잡았던 분에게 묻는 중', fixer: '차단기를 내린 채 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '간판이 단단히 걸려 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'wall' || s === 'other' || s === 'ask' || s === 'find' || s === 'pull' || s === 'bad' || s === 'wire' || s === 'far') && <D k="sheet" w={6} d="M60 20H130V184H60Z" />}
        {(s === 'wall' || s === 'other' || s === 'pull') && <D k="go" w={8} d="M100 110H206M206 92V128" />}
        {(s === 'wall' || s === 'how') && <T x={340} y={100}>?</T>}
        {s === 'other' && <><D k="soft" w={6} d="M78 40H112V78H78ZM78 134H112V166H78Z" /><Done x={300} y={96} /></>}
        {s === 'ask' && <><T x={95} y={100}>?</T><Guy x={210} y={184} /><D k="off" w={6} d={phone(260, 46, 66, 120, 12)} /></>}
        {(s === 'find' || s === 'wire') && <><D w={9} d="M130 96H176" /><D k="sel" w={6} d="M176 76H236V116H220V150H196V116H176Z" /></>}
        {s === 'find' && <Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} />}
        {s === 'pull' && <><D k="go" w={7} d="M214 50H262M246 36L262 50L246 64" /><Bar x={290} end={400} y={124} part={v.tested / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.tested} / ${most}개`}</T></>}
        {s === 'bad' && <><D k="bad" w={6} d="M130 84L108 92L116 104L102 114L130 122" /><D k="bad" w={8} d="M160 104H236M236 86V122" /><Cross x={330} y={80} /></>}
        {(s === 'hang' || s === 'end') && <><D k="sel" w={7} d="M50 44H250V130H50Z" /><Dot x={70} y={64} r={6} k="go" w={6} /><Dot x={230} y={64} r={6} k="go" w={6} /><Dot x={70} y={110} r={6} k="go" w={6} /><Dot x={230} y={110} r={6} k="go" w={6} /></>}
        {s === 'hang' && <Guy x={300} y={184} />}
        {(s === 'wire' || s === 'far') && <><D k="bad" w={6} d="M95 30V174" /><D k="bad" w={7} d="M160 24L142 50H162L150 74" /></>}
        {s === 'wire' && <><D w={6} d="M300 40H360V120H300Z" /><D k="go" w={8} d="M330 54V104M316 90L330 106L344 90" /></>}
        {s === 'far' && <><Guy x={210} y={184} k="sheet" /><Ring x={280} y={50} no={number} /></>}
        {s === 'how' && <><Guy x={110} y={184} k="off" /><Guy x={220} y={184} /></>}
        {s === 'fixer' && <><D w={6} d="M220 30H280V100H220Z" /><D k="bad" w={8} d="M240 80L260 50" /><Cross x={340} y={66} /><Guy x={120} y={184} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={320} y={96} />}</>}>
      {s === 'wall' && <><Btn onClick={() => go({ step: 'find', on: [] })}>속이 찬 콘크리트</Btn><Btn onClick={() => go({ step: 'other' })}>벽돌이나 속이 빈 블록</Btn><Btn onClick={() => go({ step: 'ask' })}>마감 판이거나 모르겠어요</Btn></>}
      {s === 'other' && <><Btn main onClick={() => go({ step: 'find', on: [] })}>맞는 볼트가 있어요</Btn><Btn onClick={() => go({ step: 'wall' })}>잘못 봤어요</Btn></>}
      {s === 'ask' && <><Btn main onClick={() => go({ step: 'wall' })}>알려 줬어요</Btn><Btn onClick={() => go({ step: 'wall' })}>잘못 봤어요</Btn></>}
      {s === 'find' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'pull', tested: 0 })}>볼트 당겨 보기</Btn><Btn onClick={() => go({ step: 'wall' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'wire', back: s })}>전선을 뚫었어요</Btn></>}
      {s === 'pull' && <><Count name="버틴 볼트" n={v.tested} max={most} step={1} unit="개" thumb={thumb} onSet={(tested) => go({ tested }, false)} /><Btn main off={v.tested < most} onClick={() => go({ step: 'hang' })}>간판 달기</Btn><Btn onClick={() => go({ step: 'bad' })}>볼트가 헛돌거나 빠져요</Btn><Btn onClick={() => go({ step: 'wire', back: s })}>전선을 뚫었어요</Btn></>}
      {s === 'bad' && <><Btn main onClick={() => go({ step: 'find', on: [] })}>다른 자리에 뚫기</Btn><Btn onClick={() => go({ step: 'ask' })}>또 그랬거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'wire', back: s })}>전선을 뚫었어요</Btn></>}
      {s === 'hang' && <><Btn main onClick={() => go({ step: 'end' })}>다 채웠어요</Btn><Btn onClick={() => go({ step: 'bad' })}>볼트가 헛돌거나 빠져요</Btn><Btn onClick={() => go({ step: 'wire', back: s })}>전선을 뚫었어요</Btn></>}
      {s === 'wire' && <><Btn main onClick={() => go({ step: 'how' })}>차단기를 내렸어요</Btn><Btn onClick={() => go({ step: 'far' })}>못 찾거나 못 내려요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'far' && <><Btn main onClick={() => go({ step: 'how' })}>차단기를 내렸어요</Btn><Btn onClick={() => go({ step: 'fixer' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'wire' })}>잘못 눌렀어요</Btn></>}
      {s === 'how' && <><Btn onClick={() => go({ step: 'still', on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'fixer' })}>아니에요</Btn></>}
      {s === 'fixer' && <><Btn main onClick={() => go(start)}>전선을 고쳤어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>이제 아프거나 모르겠어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'how', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'how', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'how', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 벽</Btn><Btn onClick={() => go({ step: 'hang' })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

/* ── 불 켜지는 간판 잇기 ── */

const LIT = ['차단기를 내렸어요', '자물쇠를 채우고 표를 걸었어요', '검전기에 전기가 안 잡혀요', '부품에 안전 인증 표시가 있어요'];

/** 젖은 간판은 열지 않는다. 전기를 끄고 잠근 다음에 열고, 불을 켜기 전에 누전차단기를 눌러 본다. */
export function SignLight({ thumb = false, number = '119', checks: own = LIT }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'dry' | 'wait' | 'cut' | 'join' | 'test' | 'lit' | 'hot' | 'blaze' | 'fixer' | 'zap' | 'far' | 'body' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; faint: boolean; called: boolean; late: boolean; on: string[] };
  const start: V = { step: 'dry', back: 'dry', faint: false, called: false, late: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ wait: { step: 'wait' }, cut1: { step: 'cut', on: own.slice(0, 2) }, safe: { step: 'cut', on: own.slice(0, 4) }, join: { step: 'join' }, test: { step: 'test' }, lit: { step: 'lit' }, hot: { step: 'hot' }, blaze: { step: 'blaze' }, out1: { step: 'blaze', called: true }, fixer: { step: 'fixer' }, zap: { step: 'zap', back: 'join' }, far: { step: 'far', back: 'join' }, body: { step: 'body', back: 'join' }, hosp: { step: 'hosp' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { dry: '비가 오거나 젖은 데가 있나요?', wait: '지금은 간판을 열지 않아요', cut: left > 0 ? '전기부터 꺼요' : '전기가 꺼졌어요', join: '이은 곳을 덮고 접지선을 이어요', test: '누전 차단기를 누르니 떨어지나요?', lit: '불을 켜고 지켜봐요', hot: '지금 차단기를 내려요', blaze: v.called ? '멀리서 소방대를 기다려요' : `모두 나와 ${number}에 전화해요`, fixer: '끈 채로 두고 전기 기사를 불러요', zap: '만지지 않아요. 전기부터 꺼요', far: `떨어져서 ${number}에 전화해요`, body: '깨어서 숨을 잘 쉬나요?', hosp: '그래도 오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '가게 주인에게 차단기를 보여 줘요' }[s];
  const sub = { dry: '벽과 사다리, 장갑을 봐요', wait: '모두 마를 때까지 기다려요', cut: left > 0 ? `${left}가지 남았어요` : '이제 간판을 열어도 돼요', join: '전선이 간판 밖으로 나오지 않게 해요', test: '차단기에 있는 작은 시험 단추를 눌러요', lit: '간판 틀을 만지지 않아요', hot: '간판에 물을 뿌리지 않아요', blaze: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '간판 자리를 말하고, 밑에 사람이 못 오게 해요', fixer: '켜지는지 다시 올려 보지 않아요', zap: '간판과 쇠 사다리도 만지지 않아요', far: '전기를 끊어 달라고 말해요. 아무도 다가가지 않아요', body: '가슴이 아프거나 데었거나 떨어졌거나 정신을 잃었으면 아니에요', hosp: '나중에 아플 수 있어요. 한 분이 함께 가요', still: '무슨 일이 있었는지 말해요. 혼자 두지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '달마다 시험 단추를 누르라고 말해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wait: '비가 옴', cut1: '전기 끊는 중', safe: '전기를 끊음', join: '잇는 중', test: '차단기 눌러 보기', lit: '불을 켬', hot: '연기가 남', blaze: '간판에 불', out1: '소방대 기다리기', fixer: '기사 부르기', zap: '감전됨', far: '전기를 못 끔', body: '몸 보기', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="불 켜지는 간판 잇기" say={say} sub={sub} big={s === 'hot' || s === 'blaze' || s === 'zap' || s === 'far' || s === 'body' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ dry: '간판에 비가 올 수 있음', wait: '간판에 비가 옴', cut: `차단기와 간판. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, join: '열어 둔 간판 안에서 전선을 잇는 중', test: '차단기의 시험 단추를 누르는 중', lit: '간판에 불이 켜짐', hot: '간판에서 연기가 남', blaze: '간판에 불이 남. 멀리서 전화하는 중', fixer: '간판을 꺼 둠', zap: '간판에서 감전된 분이 있음. 차단기를 먼저 내림', far: '간판에서 떨어져 전화하는 중', body: '누운 분을 곁에서 살피는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '간판이 환함' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'dry' || s === 'wait' || s === 'cut' || s === 'join' || s === 'lit' || s === 'hot' || s === 'blaze' || s === 'zap' || s === 'far' || s === 'end') && <D k="sel" w={7} d="M40 50H200V110H40Z" />}
        {(s === 'dry' || s === 'wait' || s === 'cut' || s === 'join' || s === 'lit' || s === 'hot' || s === 'blaze' || s === 'fixer' || s === 'end') && <D w={6} d="M120 114V184" />}
        {s === 'dry' && <><D k="soft" w={6} d="M250 30L240 56M290 30L280 56" /><T x={340} y={100}>?</T></>}
        {s === 'wait' && <D k="soft" w={7} d="M250 24L238 52M300 24L288 52M350 24L338 52M275 74L263 102M325 74L313 102M250 124L238 152M300 124L288 152M350 124L338 152" />}
        {s === 'cut' && <><D w={6} d="M230 40H290V110H230Z" /><D k="bad" w={8} d="M250 90L270 60" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'join' && <><D k="go" w={6} d="M58 80H100M140 80H182" /><Dot x={120} y={80} r={16} k="go" w={6} /><Guy x={270} y={184} /></>}
        {s === 'test' && <><D w={6} d="M90 24H210V172H90Z" /><D k="go" w={9} d="M150 48V100" /><Dot x={150} y={138} r={12} k="go" w={7} /><T x={340} y={100}>?</T></>}
        {(s === 'lit' || s === 'end') && <D k="go" w={6} d="M60 36V22M120 36V22M180 36V22M214 80H230M26 80H12" />}
        {s === 'lit' && <Guy x={290} y={184} k="sheet" />}
        {s === 'hot' && <><D k="bad" w={7} d="M90 42Q78 28 90 12M140 42Q128 28 140 12" /><Guy x={240} y={184} /></>}
        {(s === 'hot' || s === 'zap') && <><D w={6} d="M300 40H360V120H300Z" /><D k="go" w={8} d="M330 54V104M316 90L330 106L344 90" /></>}
        {s === 'blaze' && <><D k="bad" w={7} d="M96 100Q84 72 108 48Q112 66 122 70Q132 58 126 40Q158 66 144 100Z" /><Guy x={240} y={184} k="sheet" /><Ring x={290} y={50} no={number} /></>}
        {s === 'fixer' && <><D k="soft" w={7} d="M40 50H200V110H40Z" /><Guy x={250} y={184} /><Cross x={340} y={80} /></>}
        {(s === 'zap' || s === 'far') && <><Guy x={100} y={184} k="off" /><D k="bad" w={7} d="M172 120L150 146H172L158 172" /></>}
        {s === 'far' && <><Guy x={240} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'body' && <><Lie x={130} y={160} /><Guy x={236} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'dry' && <><Btn onClick={() => go({ step: 'wait' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'cut', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'wait' && <><Btn main onClick={() => go({ step: 'dry' })}>다시 보기</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'cut' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'join' })}>간판 열기</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'join' && <><Btn main onClick={() => go({ step: 'test' })}>닫고 자물쇠를 풀었어요</Btn><Btn onClick={() => go({ step: 'fixer' })}>전선이 낡았거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'test' && <><Btn onClick={() => go({ step: 'lit' })}>네. 다시 올렸어요</Btn><Btn onClick={() => go({ step: 'fixer' })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'lit' && <><Btn main onClick={() => go({ step: 'end' })}>잘 켜지고 뜨겁지 않아요</Btn><Btn onClick={() => go({ step: 'fixer' })}>차단기가 떨어지거나 깜빡여요</Btn><Btn onClick={() => go({ step: 'hot' })}>타는 냄새나 연기가 나요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'hot' && <><Btn main onClick={() => go({ step: 'fixer' })}>껐고 연기가 없어졌어요</Btn><Btn onClick={() => go({ step: 'blaze', called: false })}>연기나 불이 계속 나요</Btn><Btn onClick={() => go({ step: 'lit' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'blaze' && <>{!v.called && <Btn main onClick={() => go({ step: 'blaze', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'fixer' })}>소방대가 불을 껐어요</Btn>}<Btn onClick={() => go({ step: 'still', back: s, on: [] })}>다친 분이 있거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'hot', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'fixer' && <><Btn main onClick={() => go(start)}>전기 기사가 고쳤어요</Btn><Btn onClick={() => go({ step: 'body', back: s, late: true })}>이제 아프거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
      {s === 'zap' && <><Btn main onClick={() => go({ step: 'body' })}>껐고 간판에서 떨어졌어요</Btn><Btn onClick={() => go({ step: 'far' })}>못 끄거나 차단기를 못 찾아요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'far' && <><Btn main onClick={() => go({ step: 'body' })}>껐고 간판에서 떨어졌어요</Btn><Btn onClick={() => go({ step: v.back === 'blaze' ? 'blaze' : 'fixer' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'zap' })}>잘못 눌렀어요</Btn></>}
      {s === 'body' && <><Btn onClick={() => go({ step: 'hosp' })}>네, 둘 다 그래요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.late ? v.back : 'zap' })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'blaze' ? 'blaze' : 'fixer' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>더 아프거나 모르겠어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'blaze' ? 'blaze' : 'fixer', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.back === 'blaze' ? 'blaze' : 'body', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'blaze' ? 'blaze' : 'fixer', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 간판</Btn><Btn onClick={() => go({ step: 'lit' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'body', back: s, late: true })}>이제 아프거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap', back: s, late: false })}>감전됐어요</Btn></>}
    </Page>
  );
}

/* ── 레이저 커팅기 ── */

const LAS = ['환풍기가 밖으로 바람을 내보내요', '기계 안 찌꺼기를 치웠어요', '소화기가 손 닿는 곳에 있어요', '자르는 데로 바람이 나와요'];

/** 이름을 모르는 판은 자르지 않는다. 자르는 동안 자리를 비우지 않고, 불이 커지면 모두 나간다. */
export function LaserWatch({ thumb = false, most = 5, number = '119', checks: own = LAS }: P & { /** 자른 뒤 뚜껑을 닫아 둘 시간(분) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'what' | 'other' | 'prep' | 'cut' | 'pause' | 'cool' | 'flame' | 'blaze' | 'air' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; back: Step; prev: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'what', minutes: 0, back: 'what', prev: 'what', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ other: { step: 'other' }, prep1: { step: 'prep', on: own.slice(0, 2) }, ready: { step: 'prep', on: own.slice(0, 4) }, cut: { step: 'cut' }, pause: { step: 'pause' }, cool: { step: 'cool', minutes: 2 }, cooled: { step: 'cool', minutes: 5 }, flame: { step: 'flame', back: 'cut' }, blaze: { step: 'blaze' }, out1: { step: 'blaze', called: true }, air: { step: 'air', prev: 'cut' }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], prev: 'cut' }, press: { step: 'press', prev: 'cut' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { what: '무슨 판인지 아나요?', other: '이것은 레이저로 자르지 않아요', prep: left > 0 ? '시작을 누르기 전에 봐요' : '시작해도 돼요', cut: '끝날 때까지 곁에 있어요', pause: '멈춘 다음에 가요', cool: v.minutes >= most ? '뚜껑을 열어도 돼요' : '뚜껑을 조금 더 닫아 둬요', flame: '정지 단추를 누르고 전기를 꺼요', blaze: v.called ? '멀리서 소방대를 기다려요' : `모두 나가요. ${number}에 전화해요`, air: '밖으로 나가 맑은 공기를 마셔요', rest: '기계를 아직 쓰지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '찌꺼기를 치워요' }[s];
  const sub = { what: '판에 붙은 이름표를 봐요', other: 'PVC는 독한 가스가 나와요. 칼이나 톱을 써요', prep: left > 0 ? `${left}가지 남았어요` : '자르는 동안 뚜껑을 닫아 둬요', cut: '빛 말고 불꽃이 커지는지 봐요', pause: '아니면 기계를 아는 분에게 맡겨요', cool: v.minutes >= most ? '식은 다음에 만져요' : '환풍기가 연기를 빼내요', flame: '작은 불이면 소화기로 꺼요. 물은 뿌리지 않아요', blaze: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '문을 닫고 나와요. 다시 들어가지 않아요', air: '나가면서 정지 단추를 눌러요. 한 분이 곁에 있어요', rest: '기사가 안과 환풍기를 본 다음에 써요', still: '무슨 판이 탔는지 말해요. 밖에 있게 해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음에 자를 때 찌꺼기에 불이 붙어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ other: '자르면 안 되는 판', prep1: '보는 중', ready: '모두 봄', cut: '자르는 중', pause: '멈춰 둠', cool: '연기 빼는 중', cooled: '열어도 됨', flame: '불이 붙음', blaze: '모두 나가기', out1: '소방대 기다리기', air: '연기를 마심', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="레이저로 자르기" say={say} sub={sub} big={s === 'other' || s === 'flame' || s === 'blaze' || s === 'air' || s === 'still' || s === 'press'} h={196}
      label={{ what: '이름을 아직 모르는 판', other: '이 판은 레이저에 넣지 않음', prep: `뚜껑을 닫은 레이저 기계. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, cut: '레이저가 자르고 한 분이 지켜봄', pause: '기계를 멈춤. 곁에 아무도 없음', cool: `뚜껑을 닫고 연기를 빼는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, flame: '기계 안의 불과 소화기', blaze: '모두 밖으로 나와 전화하는 중', air: '두 분이 밖에서 맑은 공기를 마심', rest: '기계를 꺼 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '기계 옆에 잘라 낸 글자' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s === 'what' && <><D k="sel" w={6} d="M70 50H200V160H70Z" /><T x={340} y={100}>?</T></>}
        {s === 'other' && <><D k="bad" w={6} d="M70 50H200V160H70Z" /><Cross x={320} y={90} /></>}
        {(s === 'prep' || s === 'cut' || s === 'pause' || s === 'cool' || s === 'flame' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M40 184V94H220V184Z" /><D w={6} d="M40 94L60 54H200L220 94" /></>}
        {s === 'prep' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'cut' && <><D k="bad" w={5} d="M130 100V140" /><D k="go" w={6} d="M80 148H180" /><Guy x={280} y={184} /></>}
        {s === 'pause' && <D k="go" w={11} d="M296 66V126M328 66V126" />}
        {s === 'cool' && <><D k="soft" w={7} d="M226 130H246M226 156H256" /><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'flame' && <><D k="bad" w={7} d="M102 174Q90 146 114 122Q118 140 128 144Q138 132 132 114Q164 140 150 174Z" /><D k="bad" w={7} d="M290 180V112Q290 94 310 94Q330 94 330 112V180Z" /><D w={6} d="M310 94V74H352" /></>}
        {s === 'blaze' && <><D k="sheet" w={6} d="M20 184V50H116V184" /><D k="bad" w={7} d="M42 170Q30 142 54 118Q58 136 68 140Q78 128 72 110Q104 136 90 170Z" /><Guy x={170} y={184} k="sheet" /><Guy x={230} y={184} /><Ring x={290} y={50} no={number} /></>}
        {s === 'air' && <><Guy x={110} y={184} k="off" /><Guy x={180} y={184} /><D k="go" w={7} d="M250 64Q270 48 290 64Q310 80 330 64Q350 48 370 64M250 104Q270 88 290 104Q310 120 330 104Q350 88 370 104" /></>}
        {s === 'rest' && <Cross x={320} y={90} />}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <><D k="go" w={8} d="M260 176V116H302M260 146H294" /><Done x={326} y={76} /></>}</>}>
      {s === 'what' && <><Btn onClick={() => go({ step: 'prep', on: [] })}>아크릴·나무·종이가 분명해요</Btn><Btn onClick={() => go({ step: 'other' })}>PVC·시트지이거나 모르겠어요</Btn></>}
      {s === 'other' && <Btn main onClick={() => go({ step: 'what' })}>다른 판이 있어요</Btn>}
      {s === 'prep' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'cut' })}>시작하기</Btn><Btn onClick={() => go({ step: 'what' })}>잘못 봤어요</Btn></>}
      {s === 'cut' && <><Btn main onClick={() => go({ step: 'cool', minutes: 0 })}>다 잘랐어요</Btn><Btn onClick={() => go({ step: 'pause' })}>자리를 비워야 해요</Btn><Btn onClick={() => go({ step: 'flame', back: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
      {s === 'pause' && <><Btn main onClick={() => go({ step: 'cut' })}>돌아왔어요. 이어서 하기</Btn><Btn onClick={() => go({ step: 'flame', back: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
      {s === 'cool' && <><Count name="지난 시간" n={v.minutes} max={most * 3} step={1} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'end' })}>꺼냈어요</Btn><Btn onClick={() => go({ step: 'flame', back: s, called: false })}>불이 붙었어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
      {s === 'flame' && <><Btn main onClick={() => go({ step: 'rest' })}>불이 꺼졌어요</Btn><Btn onClick={() => go({ step: 'blaze', called: false })}>커지거나 연기가 차요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
      {s === 'blaze' && <>{!v.called && <Btn main onClick={() => go({ step: 'blaze', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 불을 껐어요</Btn>}<Btn onClick={() => go({ step: 'flame', called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
      {s === 'air' && <><Btn main onClick={() => go({ step: v.prev === 'blaze' ? 'blaze' : v.prev === 'flame' ? 'blaze' : 'rest' })}>이제 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>숨이 답답하거나 아프거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>기사가 봤어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.prev === 'blaze' ? 'blaze' : v.prev === 'flame' ? 'blaze' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'air', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.prev === 'blaze' ? 'blaze' : v.prev === 'flame' ? 'blaze' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 판</Btn><Btn onClick={() => go({ step: 'cool' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'air', prev: s })}>연기를 마셨어요</Btn></>}
    </Page>
  );
}

/* ── 아크릴 접착제 냄새 ── */

const GLU = ['통에 적힌 위험 표시를 읽었어요', '환풍기를 켜고 창을 열었어요', '적힌 장갑·보안경·마스크를 썼어요', '가까이에 불이나 뜨거운 것이 없어요'];

/** 바람이 안 통하는 방에서는 통을 열지 않는다. 쓰러진 분을 데리러 들어가지 않는다. */
export function GlueFume({ thumb = false, most = 20, pause = 10, rinse = 15, number = '119', checks: own = GLU }: P & { /** 쉬기 전까지 붙일 시간(분) */ most?: number; /** 밖에서 쉴 시간(분) */ pause?: number; /** 적어도 씻을 시간(분) */ rinse?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'room' | 'move' | 'ready' | 'glue' | 'rest' | 'ache' | 'day' | 'inside' | 'vent' | 'wash' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; rinsed: number; back: Step; prev: Step; before: Step; faint: boolean; found: boolean; down: Step; on: string[] };
  const start: V = { step: 'room', minutes: 0, rinsed: 0, back: 'room', prev: 'room', before: 'room', faint: false, found: false, down: 'room', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ move: { step: 'move' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, glue: { step: 'glue', minutes: 10 }, due: { step: 'glue', minutes: 20 }, rest: { step: 'rest', minutes: 5 }, rested: { step: 'rest', minutes: 10 }, ache: { step: 'ache', before: 'glue' }, day: { step: 'day' }, inside: { step: 'inside', down: 'rest' }, vent: { step: 'vent' }, wash: { step: 'wash', rinsed: 5, back: 'glue' }, washed: { step: 'wash', rinsed: 15, back: 'glue' }, hosp: { step: 'hosp', back: 'glue' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'glue', down: 'ache' }, press: { step: 'press', back: 'glue', down: 'ache' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const windy = v.down === 'wash' || v.down === 'hosp';
  const calm = v.down !== 'wash' && v.down !== 'hosp';
  const say = { room: '바깥바람이 잘 드는 방인가요?', move: '여기서는 통을 열지 않아요', ready: left > 0 ? '통을 열기 전에 해요' : '통을 열어도 돼요', glue: v.minutes >= most ? '밖에 나가 쉬어요' : '환풍기를 켠 채 붙여요', rest: v.minutes >= pause ? '다시 일해도 돼요' : '맑은 공기에서 쉬어요', ache: '지금 밖으로 나가요', day: '오늘은 접착제를 더 쓰지 않아요', inside: `들어가지 않아요. ${number}에 전화해요`, vent: '아직 아무도 들어가지 않아요', wash: v.rinsed >= rinse ? '이제 병원에 가요' : `흐르는 물에 ${rinse}분 씻어요`, hosp: '통의 이름을 적어 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '통을 닫고 환풍기는 켜 둬요' }[s];
  const sub = { room: '지하에서는 냄새가 바닥에 고여요', move: '밖으로 바람을 빼는 방으로 옮겨요', ready: left > 0 ? `${left}가지 남았어요` : '따를 때만 열어요', glue: v.minutes >= most ? '통을 닫고 나가요' : '냄새가 안 나도 공기가 맑은 것은 아니에요', rest: v.minutes >= pause ? '아프거나 어지러운 분은 오늘 그만해요' : '머리가 아프거나 어지러운지 서로 물어봐요', ache: '통을 닫으러 돌아가지 않아요', day: '몇 시간 뒤에 더 아플 수 있어요. 혼자 있지 않아요', inside: '문과 창을 밖에서 열어요', vent: '구조대가 들어가도 된다고 할 때까지 바람을 통해요', wash: v.rinsed >= rinse ? '통에 적힌 것을 사진으로 찍어 가요' : '젖은 장갑과 옷을 벗어요', hosp: '한 분이 함께 가요', still: '통에 적힌 이름을 말해요. 맑은 공기에 눕혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '닦은 천은 뚜껑 있는 통에 버려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ move: '막힌 방', ready1: '챙기는 중', set1: '모두 챙김', glue: '붙이는 중', due: '쉴 시간', rest: '쉬는 중', rested: '다 쉼', ache: '어지러움', day: '오늘은 그만', inside: '안에 쓰러짐', vent: '바람 통하기', wash: '씻는 중', washed: '다 씻음', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="아크릴 접착제 쓰기" say={say} sub={sub} big={s === 'move' || s === 'ache' || s === 'inside' || s === 'vent' || s === 'wash' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ room: '창이 있는 방과 접착제 통', move: '막힌 방. 통을 닫아 둠', ready: `접착제 통과 환풍기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, glue: `환풍기를 켜고 붙이는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, rest: `두 분이 밖에서 쉬는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${pause}분`, ache: '맑은 공기를 마시러 밖으로 나가는 중', day: '두 분이 함께 있음. 통을 닫아 둠', inside: '막힌 방에 쓰러진 분이 있음. 아무도 들어가지 않음', vent: '방에 바람을 통하는 중', wash: '흐르는 물에 씻는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '통을 닫음. 붙인 글자가 서 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s === 'room' && <><D k="sheet" w={6} d="M190 46H280V130H190Z" /><D w={6} d="M235 46V130" /><T x={340} y={100}>?</T></>}
        {(s === 'move' || s === 'inside' || s === 'vent') && <D k="sheet" w={6} d="M20 184V34H230V184" />}
        {(s === 'room' || s === 'move' || s === 'ready' || s === 'glue' || s === 'end') && <><D k="sel" w={6} d="M60 184V110H130V184Z" /><D w={6} d="M76 110V94H114V110" /></>}
        {s === 'move' && <Cross x={320} y={90} />}
        {s === 'ready' && <><Dot x={230} y={90} r={36} k="line" w={6} /><Dot x={230} y={90} r={7} k="go" w={6} /><D k="go" w={6} d="M230 78V62M240 97L254 106M220 97L206 106" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {(s === 'glue' || s === 'end') && <D k="go" w={8} d="M176 176V110H220M176 142H210" />}
        {(s === 'glue' || s === 'rest') && <><Bar x={290} end={400} y={124} part={v.minutes / (s === 'rest' ? pause : most)} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${s === 'rest' ? pause : most}분`}</T></>}
        {(s === 'rest' || s === 'day') && <><Guy x={90} y={184} /><Guy x={160} y={184} k="sheet" /></>}
        {s === 'ache' && <><D k="sheet" w={6} d="M30 184V46H120V184" /><Guy x={190} y={184} k="off" /><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /></>}
        {s === 'day' && <D k="soft" w={6} d="M270 184V116H336V184ZM284 116V100H322V116" />}
        {s === 'inside' && <><Lie x={120} y={160} /><Cross x={278} y={90} /><Ring x={328} y={50} no={number} /></>}
        {s === 'vent' && <><D k="go" w={7} d="M50 84Q72 68 94 84Q116 100 138 84Q160 68 182 84M50 126Q72 110 94 126Q116 142 138 126Q160 110 182 126" /><D k="go" w={7} d="M250 106H350M332 88L350 106L332 124" /></>}
        {s === 'wash' && <><D w={9} d="M150 40H100V66" /><D k="go" w={7} d="M84 82V152M100 82V152M116 82V152" /><Guy x={220} y={184} k="off" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'room' && <><Btn onClick={() => go({ step: 'ready', on: [] })}>네, 들어오고 나가요</Btn><Btn onClick={() => go({ step: 'move' })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ache', before: s })}>머리가 아프거나 어지럽거나 졸려요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'move' && <><Btn main onClick={() => go({ step: 'room' })}>옮겼어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'glue', minutes: 0 })}>붙이기 시작하기</Btn><Btn onClick={() => go({ step: 'ache', before: s })}>머리가 아프거나 어지럽거나 졸려요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'glue' && <><Count name="지난 시간" n={v.minutes} max={most * 3} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main onClick={() => go({ step: 'rest', minutes: 0 })}>나가서 쉬기</Btn><Btn onClick={() => go({ step: 'end', prev: s })}>다 붙였어요</Btn><Btn onClick={() => go({ step: 'ache', before: s })}>머리가 아프거나 어지럽거나 졸려요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn><Btn onClick={() => go({ step: 'wash', back: s, rinsed: 0 })}>눈이나 살에 튀었어요</Btn></>}
      {s === 'rest' && <><Count name="지난 시간" n={v.minutes} max={pause * 6} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < pause} onClick={() => go({ step: 'glue', minutes: 0 })}>다시 일하기</Btn><Btn onClick={() => go({ step: 'ache', before: s })}>머리가 아프거나 어지럽거나 졸려요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'ache' && <><Btn main onClick={() => go({ step: v.before === 'vent' ? 'vent' : 'day' })}>나오니 나아졌어요</Btn><Btn onClick={() => go({ step: 'still', down: s, on: [] })}>더 아프거나 그대로거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.before })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'day' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>저녁에도 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'still', down: s, on: [] })}>더 아프거나 그대로거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'still', found: true, on: [] })}>밖으로 나왔어요</Btn><Btn onClick={() => go({ step: 'vent' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.down })}>잘못 눌렀어요</Btn></>}
      {s === 'vent' && <>{windy && <Btn main onClick={() => go({ step: v.down })}>들어가도 된대요</Btn>}{calm && <Btn main onClick={() => go(start)}>들어가도 된대요</Btn>}<Btn onClick={() => go({ step: 'ache', before: s })}>머리가 아프거나 어지럽거나 졸려요</Btn></>}
      {s === 'wash' && <><Count name="지난 시간" n={v.rinsed} max={rinse * 2} step={5} unit="분" thumb={thumb} onSet={(rinsed) => go({ rinsed }, false)} /><Btn main off={v.rinsed < rinse} onClick={() => go({ step: 'hosp' })}>다음: 병원</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', down: s, on: [] })}>더 아프거나 그대로거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'vent', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.found ? 'inside' : v.down, on: [], found: false })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'vent', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 것</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'ache', before: s })}>머리가 아프거나 어지럽거나 졸려요</Btn><Btn onClick={() => go({ step: 'inside', down: s })}>방 안에 쓰러진 분이 있어요</Btn><Btn onClick={() => go({ step: 'wash', back: s, rinsed: 0 })}>눈이나 살에 튀었어요</Btn></>}
    </Page>
  );
}

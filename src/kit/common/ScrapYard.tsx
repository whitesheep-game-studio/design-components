import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 고물상·재활용장 여덟 종(WSDS 1.95.0). 고물을 받고 고르고 누르는 분이 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 불이 났거나 몸이 꼈다는 단추는 챙기는 중에도 누를 수 있다.
 * 시간·거리·횟수와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 배터리 골라내기 ── */

const CEL = ['쇠로 된 끝에 테이프를 붙였어요', '하나씩 따로 봉투에 담았어요', '뚜껑 있는 통이고 쇠붙이가 안 섞였어요', '비와 햇볕이 안 들고 위에 무거운 것이 없어요'];

/** 누르기 전에 배터리를 골라낸다. 부풀었거나 모르겠으면 모래통에 넣어 밖에 두고, 연기가 나면 모두 나간다. */
export function CellPick({ thumb = false, number = '119', checks: own = CEL }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'bad' | 'tape' | 'sand' | 'gas' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; prev: Step; before: Step; out: Step; faint: boolean; called: boolean; on: string[] };
  const start: V = { step: 'look', prev: 'look', before: 'look', out: 'look', faint: false, called: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ bad: { step: 'bad' }, tape1: { step: 'tape', on: own.slice(0, 2) }, set1: { step: 'tape', on: own.slice(0, 4) }, sand: { step: 'sand' }, gas: { step: 'gas', out: 'sand' }, out1: { step: 'gas', out: 'sand', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'sand' }, press: { step: 'press', before: 'sand' }, clean: { step: 'end', prev: 'look' }, end: { step: 'end', prev: 'tape' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '배터리가 들어 있나요?', bad: '부풀었거나 따뜻하거나 눌렸나요?', tape: left > 0 ? '모아 두기 전에 해요' : '모아 둬도 돼요', sand: '집게로 집어 모래통에 넣어요', gas: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '아직 더미를 만지지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: v.prev === 'look' ? '다음으로 보내도 돼요' : '하루에 한 번 통을 봐요' }[s];
  const sub = { look: '공구, 장난감, 자전거, 전화기, 전자담배 속을 봐요', bad: '누르거나 뜯지 않아요', tape: left > 0 ? `${left}가지 남았어요` : '탈 것에서 떨어진 데에 둬요', sand: '통은 밖에, 벽과 차에서 떨어진 데에 둬요', gas: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '배터리는 몇 시간 뒤에도 다시 탈 수 있어요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: v.prev === 'look' ? '쉭 소리나 단 냄새가 나면 멈춰요' : '배터리를 걷어 가는 데에 가져가라고 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ bad: '부풀었는지 보기', tape1: '싸는 중', set1: '다 쌈', sand: '모래통에 넣기', gas: '모두 나옴', out1: '소방대 기다리기', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', clean: '배터리 없음', end: '따로 모음' }} off="전화는 인터넷이 없어도 돼요." over="고물 속 배터리" say={say} sub={sub} big={s === 'sand' || s === 'gas' || s === 'still' || s === 'press'} h={196}
      label={{ look: '배터리가 섞인 더미', bad: '부푼 배터리', tape: `끝에 테이프를 붙인 배터리. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, sand: '집게로 배터리를 모래통에 넣는 중', gas: '밖에 나온 세 분', rest: '더미를 그대로 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '일을 마침' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {s === 'look' && <><D k="sheet" w={6} d="M20 184L70 120L120 92L190 126L234 184Z" /><D w={6} d="M84 150H116M140 140L160 160M60 168H76M176 168H200" /><D k="go" w={6} d="M110 176V146H136V176ZM116 146V138H130V146" /><T x={340} y={100}>?</T></>}
        {s === 'bad' && <><D k="sheet" w={6} d="M70 184Q50 138 70 92H150Q170 138 150 184Z" /><D w={6} d="M92 92V76H128V92" /><D k="bad" w={6} d="M116 104L96 140H122L104 172" /><T x={340} y={100}>?</T></>}
        {s === 'tape' && <><D k="sheet" w={6} d="M70 184V92H150V184Z" /><D w={6} d="M92 92V76H128V92" /><D k="go" w={6} d="M116 104L96 140H122L104 172" /><D k="go" w={9} d="M84 76H136" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'sand' && <><D k="sheet" w={6} d="M60 184V100H190V184Z" /><D k="soft" w={6} d="M60 130Q92 118 124 130Q156 142 190 130" /><D k="bad" w={6} d="M106 176V148H140V176Z" /><D k="go" w={7} d="M116 140L150 60M130 140L168 64" /><Guy x={290} y={184} /></>}
        {s === 'gas' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <><D k="sheet" w={6} d="M20 184L70 120L120 92L190 126L234 184Z" /><D w={6} d="M84 150H116M140 140L160 160M60 168H76M176 168H200" /><Cross x={310} y={90} /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M60 184V110H190V184Z" /><D w={6} d="M50 110H200" /><D k="go" w={6} d="M132 120L112 148H136L120 174" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'bad' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end', prev: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기나 불이 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'bad' && <><Btn onClick={() => go({ step: 'sand' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'tape', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기나 불이 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'tape' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end', prev: s })}>모아 뒀어요</Btn><Btn onClick={() => go({ step: 'bad' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기나 불이 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'sand' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>모래에 묻어 밖에 뒀어요</Btn><Btn onClick={() => go({ step: 'bad' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기나 불이 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : v.out, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>소방대가 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기나 불이 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before, faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before, faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 짐</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>연기나 불이 나요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 더미에서 연기 ── */

const SMO = ['기계나 긴 도구로 조금씩 떠냈어요', '펼치면서 물을 뿌렸어요', '배터리가 있는지 봤어요', '바람을 등지고 섰어요'];

/** 큰 불이면 모두 나간다. 작은 불에는 소화기 하나만 쓰고, 펼친 다음 지켜본다. */
export function PileSmoke({ thumb = false, most = 60, number = '119', checks: own = SMO }: P & { /** 불이 꺼진 뒤 지켜볼 분 */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'big' | 'small' | 'rake' | 'watch' | 'gas' | 'rest' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; before: Step; out: Step; faint: boolean; called: boolean; again: boolean; on: string[] };
  const start: V = { step: 'big', minutes: 0, before: 'big', out: 'big', faint: false, called: false, again: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ small: { step: 'small' }, rake1: { step: 'rake', on: own.slice(0, 2) }, set1: { step: 'rake', on: own.slice(0, 4) }, watch: { step: 'watch', minutes: 20 }, due: { step: 'watch', minutes: 60 }, gas: { step: 'gas', out: 'big' }, out1: { step: 'gas', out: 'big', called: true }, rest: { step: 'rest' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'gas', out: 'big' }, press: { step: 'press', before: 'gas', out: 'big' }, end: { step: 'end', minutes: 60 } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { big: '불이 휴지통보다 크거나 배터리가 타나요?', small: '기계를 멈추고 소화기 하나만 써요', rake: left > 0 ? '연기 난 데를 펼쳐요' : '이제 한 분이 지켜봐요', watch: v.minutes >= most ? '시간이 됐어요. 식었나요?' : '다시 연기가 나는지 봐요', gas: v.called ? '멀리서 소방대를 기다려요' : `밖에서 ${number}에 전화해요`, rest: '아직 아무도 일하지 않아요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '문 닫기 전에 한 번 더 봐요' }[s];
  const sub = { big: '앞이 안 보이는 연기도 큰 불로 봐요', small: '나갈 길을 등지고 서요. 연기를 마시지 않아요', rake: left > 0 ? `${left}가지 남았어요` : '더미 속은 오래 뜨거워요', watch: v.minutes >= most ? '만지지 말고 손등을 가까이 대 봐요' : '시간이 되기 전에 다 가지 않아요', gas: v.called ? '다시 들어가지 않아요. 소방차가 올 길을 비워요' : '다시 들어가지 않아요. 모두 나왔는지 세요', rest: '소방대가 다 꺼졌다고 할 때까지 기다려요', still: '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '연기 난 데를 적어요. 더미는 낮게, 띄워 쌓아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ small: '작은 불 끄기', rake1: '펼치는 중', set1: '다 펼침', watch: '지켜보는 중', due: '다 지켜봄', gas: '모두 나옴', out1: '소방대 기다리기', rest: '쓰지 않음', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="더미에서 나는 연기" say={say} sub={sub} big={s === 'big' || s === 'small' || s === 'gas' || s === 'still' || s === 'press'} h={196}
      label={{ big: '더미에서 연기가 나옴', small: '작은 불에 소화기를 쓰는 중', rake: `더미를 펼치는 중. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, watch: `더미를 지켜보는 중. ${most}분 가운데 ${v.minutes}분`, gas: '밖에 나온 세 분', rest: '더미를 그대로 둠', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '펼쳐서 식은 더미' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && <D w={6} d="M10 184H410" />}
        {(s === 'big' || s === 'small' || s === 'watch' || s === 'rest') && <><D k="sheet" w={6} d="M20 184L70 120L120 92L190 126L234 184Z" /><D w={6} d="M84 150H116M140 140L160 160M60 168H76M176 168H200" /></>}
        {s === 'big' && <><D k="bad" w={7} d="M104 84Q92 68 104 54Q116 40 104 24M140 92Q128 76 140 62Q152 48 140 32" /><T x={340} y={100}>?</T></>}
        {s === 'small' && <><D k="bad" w={7} d="M106 110Q94 82 118 58Q122 76 132 80Q142 68 136 50Q168 76 154 110Z" /><Guy x={300} y={184} /><D k="go" w={8} d="M276 130L190 108" /></>}
        {s === 'rake' && <><D k="sheet" w={6} d="M20 184L60 160L120 150L180 162L220 184Z" /><D k="go" w={7} d="M256 70L214 148M198 140L226 156" /><Guy x={290} y={184} /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'watch' && <><Bar x={290} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'gas' && <><Guy x={90} y={184} /><Guy x={150} y={184} k="sheet" /><Guy x={210} y={184} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <><D k="sheet" w={6} d="M20 184L60 160L120 150L180 162L220 184Z" /><Done x={312} y={96} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'big' && <><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'small' })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'small' && <><Btn main onClick={() => go({ step: 'rake', on: [], again: false })}>꺼졌어요</Btn><Btn onClick={() => go({ step: 'big' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>커지거나 다시 타요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rake' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'watch', minutes: 0, again: false })}>지켜보기</Btn><Btn onClick={() => go({ step: v.again ? 'watch' : 'small', again: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>커지거나 다시 타요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'watch' && <><Count name="지난 분" n={v.minutes} max={most * 3} step={10} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'end' })}>식었고 연기가 없어요</Btn><Btn onClick={() => go({ step: 'rake', on: [], again: true })}>아직 따뜻하거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rake' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>커지거나 다시 타요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'gas' && <>{!v.called && <Btn main onClick={() => go({ step: 'gas', called: true })}>전화했어요</Btn>}{v.called && <Btn main onClick={() => go({ step: 'rest' })}>소방대가 돌아가도 된대요</Btn>}<Btn onClick={() => go({ step: v.called ? 'gas' : v.out, called: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>소방대가 봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>커지거나 다시 타요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before, faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before, faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다른 데에서 연기</Btn><Btn onClick={() => go({ step: 'watch' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'gas', out: s, called: false })}>커지거나 다시 타요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>다쳤거나 연기를 마신 분이 있어요</Btn></>}
    </Page>
  );
}

/* ── 압축기 걸림 ── */

const BAL = ['압축기와 짐을 올리는 벨트의 전원을 내렸어요', '제 자물쇠를 걸고 열쇠를 가졌어요', '누름판을 내렸거나 받쳐 놨어요', '켜 봤더니 안 움직여요'];

/** 안에 들어가지 않는다. 잠근 다음 밖에서 빼고, 몸이 끼면 멈추되 거꾸로 돌리지 않는다. */
export function BalerJam({ thumb = false, number = '119', checks: own = BAL }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'who' | 'free' | 'ready' | 'clear' | 'shop' | 'count' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; again: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'who', back: 'who', prev: 'who', before: 'who', again: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ free: { step: 'free' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, clear: { step: 'clear' }, shop: { step: 'shop' }, count: { step: 'count' }, bleed: { step: 'bleed', back: 'clear' }, hosp: { step: 'hosp', back: 'clear' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'clear', before: 'bleed' }, press: { step: 'press', back: 'clear', before: 'bleed' }, trap: { step: 'still', on: [`${number}에 전화했어요`], before: 'free' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { who: '안에 있거나 몸이 낀 분이 있나요?', free: '멈춤을 눌러요. 거꾸로 돌리지 않아요', ready: left > 0 ? '빼기 전에 잠가요' : '밖에서 빼도 돼요', clear: '긴 도구로 밖에서 빼요', shop: '오늘은 아무도 안 들어가요', count: '안에 사람이나 도구가 남았나요?', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '덮개를 닫고 자물쇠를 풀어요' }[s];
  const sub = { who: '밖에서 부르고 들여다봐요', free: '그다음 전원을 내려요. 따라 들어가지 않아요', ready: left > 0 ? `${left}가지 남았어요` : '팔이나 머리를 넣지 않아요', clear: '압축기가 아니라 발판 위에 서요', shop: '자물쇠를 둔 채 만든 회사를 불러요', count: '자물쇠를 풀기 전에 둘 다 세요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'free' ? '기계에 끼었다고 말해요. 잡아당기지 않아요' : '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '자물쇠를 건 분만 풀어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ free: '몸이 낌', ready1: '잠그는 중', set1: '다 잠금', clear: '밖에서 빼는 중', shop: '들어가지 않음', count: '남은 것 보기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', trap: '끼어서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="압축기에 걸림" say={say} sub={sub} big={s === 'who' || s === 'free' || s === 'shop' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ who: '안에 사람이 있을 수 있는 압축기', free: '압축기에 낀 분과 멈춤 단추', ready: `압축기에 건 자물쇠. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, clear: '밖에서 긴 갈고리로 빼는 중', shop: '쓰지 않는 압축기', count: '도구가 남았을 수 있는 압축기', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '비운 압축기' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'who' || s === 'free' || s === 'ready' || s === 'clear' || s === 'shop' || s === 'count' || s === 'end') && <><D k="sheet" w={6} d="M50 184V84H210V184Z" /><D w={7} d="M130 84V30M100 30H160M80 124H180" /></>}
        {s === 'who' && <><Guy x={130} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'free' && <><Guy x={130} y={184} k="off" /><Dot x={290} y={100} r={26} k="bad" w={9} /><D k="bad" w={8} d="M278 100H302" /><Guy x={350} y={184} /></>}
        {s === 'ready' && <><D k="go" w={7} d="M232 130H268V160H232ZM240 130V118Q250 104 260 118V130" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'clear' && <><D k="bad" w={7} d="M110 150L150 170" /><D k="go" w={7} d="M160 160L300 110" /><Guy x={320} y={184} /></>}
        {s === 'shop' && <Cross x={310} y={90} />}
        {s === 'count' && <><D k="go" w={6} d="M90 166H150" /><T x={340} y={100}>?</T></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'who' && <><Btn onClick={() => go({ step: 'free', prev: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'free' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>멈췄어요. 전화하기</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'clear', again: false })}>빼기</Btn><Btn onClick={() => go({ step: 'who' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'count' })}>빠졌어요</Btn><Btn onClick={() => go({ step: 'shop' })}>안에 들어가야 해요</Btn><Btn onClick={() => go({ step: v.again ? 'count' : 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'shop' && <><Btn main onClick={() => go(start)}>회사에서 고쳤어요</Btn><Btn onClick={() => go({ step: 'clear' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'count' && <><Btn onClick={() => go({ step: 'clear', again: true })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'who' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'who', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'who', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 걸렸어요</Btn><Btn onClick={() => go({ step: 'count' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'free', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 집게차 둘레 ── */

const GRA = ['짐차 운전하는 분이 내려서 물러났어요', '짐이 사람이나 운전석 위로 안 지나가요', '한 분만 신호를 줘요', '바닥이 평평하고 단단해요'];

/** 둘레의 사람과 위의 전깃줄부터 본다. 전깃줄에 닿으면 내리지 않고 기다린다. */
export function GrabZone({ thumb = false, far = 10, number = '119', checks: own = GRA }: P & { /** 집게차 둘레에 아무도 안 서는 거리(m) */ far?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'near' | 'clear' | 'wire' | 'move' | 'ready' | 'work' | 'halt' | 'live' | 'power' | 'jump' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; out: Step; faint: boolean; on: string[] };
  const start: V = { step: 'near', back: 'near', prev: 'near', before: 'near', out: 'near', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ clear: { step: 'clear' }, wire: { step: 'wire' }, move: { step: 'move' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, work: { step: 'work' }, halt: { step: 'halt' }, live: { step: 'live', out: 'work' }, power: { step: 'power', out: 'work' }, jump: { step: 'jump', prev: 'live', out: 'work' }, rest: { step: 'rest', prev: 'live', out: 'work' }, bleed: { step: 'bleed', back: 'work' }, hosp: { step: 'hosp', back: 'work' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'work', before: 'bleed' }, press: { step: 'press', back: 'work', before: 'bleed' }, hit: { step: 'still', on: [`${number}에 전화했어요`], before: 'work' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { near: `${far}m 안에 사람이 있나요?`, clear: '물러나게 해요', wire: '위에 전깃줄이 있나요?', move: '다른 데에서 해요', ready: left > 0 ? '집기 전에 봐요' : '집어도 돼요', work: '한 분이라도 안 보이면 멈춰요', halt: '나갈 때까지 멈춰 있어요', live: `차에서 내리지 않아요. ${number}에 전화해요`, power: '전기가 끊겼다고 할 때까지 기다려요', jump: '두 발을 모아 멀리 뛰어내려요', rest: '아무도 차에 다가가지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '열쇠를 빼고 문을 잠가요' }[s];
  const sub = { near: '차 뒤와 짐차 운전하는 분도 봐요', clear: '설 자리에 줄이나 고깔을 둬요', wire: '팔이 도는 데를 다 봐요', move: '얼마나 떨어질지 전기 회사에 물어봐요', ready: left > 0 ? `${left}가지 남았어요` : '먼저 경적을 두 번 울려요', work: '천천히 움직여요. 짐을 흔들거나 던지지 않아요', halt: '사람이 없는 데에 짐을 내려요', live: '아무도 다가오지 않게 해요. 팔을 뗄 수 있으면 떼요', power: '꺼진 줄에 전기가 저절로 다시 올 수 있어요', jump: '차와 땅을 함께 만지지 않아요. 두 발을 모은 채 멀어져요', rest: '전기 회사와 소방대가 됐다고 할 때까지 기다려요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요' : '집게를 멈춰요. 전깃줄이 닿았으면 다가가지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음에 쓰기 전에 호스와 핀을 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ clear: '비키게 하기', wire: '위를 보기', move: '자리 옮기기', ready1: '보는 중', set1: '모두 봄', work: '집는 중', halt: '사람이 들어옴', live: '전깃줄에 닿음', power: '끊기를 기다림', jump: '차에 불이 남', rest: '가까이 안 감', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', hit: '깔려서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="집게차 둘레" say={say} sub={sub} big={s === 'clear' || s === 'move' || s === 'halt' || s === 'live' || s === 'power' || s === 'jump' || s === 'rest' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ near: '집게차와 가까이 있는 분', clear: '집게차에서 물러나는 분', wire: '집게차 위의 전깃줄', move: '전깃줄 밑에서 쓰지 않는 집게차', ready: `집게차 둘레를 보는 중. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, work: '고물을 집는 집게차', halt: '사람이 있어 멈춘 집게차', live: '집게차가 전깃줄에 닿음', power: '전깃줄 밑 차에서 기다리는 중', jump: '집게차에서 뛰어내리는 분', rest: '그대로 둔 집게차', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '집게를 땅에 내린 차' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'near' || s === 'clear' || s === 'wire' || s === 'move' || s === 'ready' || s === 'work' || s === 'halt' || s === 'live' || s === 'power' || s === 'jump' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M230 184V120H300V184Z" /><D w={7} d="M250 120L200 54L100 60V84" /><D k="go" w={7} d="M100 84L74 112L86 136M100 84L126 112L114 136" /></>}
        {s === 'near' && <><Guy x={50} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'clear' && <><Guy x={326} y={184} k="off" /><D k="go" w={7} d="M352 150H402M386 134L402 150L386 166" /></>}
        {(s === 'wire' || s === 'move' || s === 'live' || s === 'power' || s === 'jump' || s === 'rest') && <D k="bad" w={5} d="M20 30H230" />}
        {s === 'wire' && <T x={340} y={100}>?</T>}
        {s === 'move' && <Cross x={350} y={90} />}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'work' && <D k="go" w={7} d="M350 70V130M334 114L350 130L366 114" />}
        {s === 'halt' && <><Guy x={40} y={184} k="off" /><Dot x={350} y={90} r={26} k="bad" w={9} /><D k="bad" w={8} d="M338 90H362" /></>}
        {s === 'live' && <><D k="bad" w={8} d="M112 34L96 48H114L100 60" /><Ring x={340} y={50} no={number} /></>}
        {s === 'power' && <><D k="bad" w={8} d="M112 34L96 48H114L100 60" /><Cross x={356} y={90} /></>}
        {s === 'jump' && <><D k="bad" w={8} d="M112 34L96 48H114L100 60" /><Guy x={350} y={150} /><D k="go" w={7} d="M350 160V180" /></>}
        {s === 'rest' && <Cross x={350} y={90} />}
        {s === 'end' && <Done x={352} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'near' && <><Btn onClick={() => go({ step: 'clear' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'wire' })}>아니에요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'near' })}>이제 아무도 없어요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'wire' && <><Btn onClick={() => go({ step: 'move' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'move' && <><Btn main onClick={() => go(start)}>옮겼어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'wire' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'work' })}>집기</Btn><Btn onClick={() => go({ step: 'wire' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'work' && <><Btn main onClick={() => go({ step: 'end' })}>집게를 땅에 내리고 껐어요</Btn><Btn onClick={() => go({ step: 'halt' })}>사람이 들어왔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'halt' && <><Btn main onClick={() => go({ step: 'work' })}>나갔어요</Btn><Btn onClick={() => go({ step: 'work' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'live' && <><Btn main onClick={() => go({ step: 'power' })}>전화했어요</Btn><Btn onClick={() => go({ step: 'jump', prev: s })}>차에 불이 났어요</Btn><Btn onClick={() => go({ step: v.out })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn></>}
      {s === 'power' && <><Btn main onClick={() => go(start)}>끊겼다고 들었어요</Btn><Btn onClick={() => go({ step: 'jump', prev: s })}>차에 불이 났어요</Btn><Btn onClick={() => go({ step: 'live' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn></>}
      {s === 'jump' && <><Btn main onClick={() => go({ step: 'rest' })}>나와서 멀어졌어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>됐다고 들었어요. 처음부터</Btn><Btn onClick={() => go({ step: 'jump' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'near' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'live' ? 'live' : v.before === 'power' ? 'power' : v.before === 'jump' ? 'jump' : v.before === 'rest' ? 'rest' : 'near', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'live' ? 'live' : v.before === 'power' ? 'power' : v.before === 'jump' ? 'jump' : v.before === 'rest' ? 'rest' : 'near', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 짐</Btn><Btn onClick={() => go({ step: 'work' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'live', out: s })}>전깃줄에 닿았어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>깔렸거나 감전됐어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 선별 벨트 ── */

const BEL = ['멈춤 줄을 당겨 보니 섰어요', '덮개가 다 있어요', '소매, 머리, 끈을 묶었어요', '벨트 위와 밑에 아무도 없어요'];

/** 멈춤 줄을 당겨 본 다음 돌린다. 걸린 것은 잠근 벨트에서만 뺀다. */
export function BeltPull({ thumb = false, number = '119', checks: own = BEL }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ready' | 'run' | 'stop' | 'pick' | 'pull' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ready', back: 'ready', prev: 'ready', before: 'ready', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, run: { step: 'run' }, stop: { step: 'stop' }, pick: { step: 'pick' }, pull: { step: 'pull', prev: 'run' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'run' }, hosp: { step: 'hosp', back: 'run' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'run', before: 'bleed' }, press: { step: 'press', back: 'run', before: 'bleed' }, trap: { step: 'still', on: [`${number}에 전화했어요`], before: 'pull' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ready: left > 0 ? '돌리기 전에 봐요' : '돌려도 돼요', run: '지나간 것을 쫓아가 집지 않아요', stop: '줄을 당겨 멈추고 전원을 잠가요', pick: '잠근 채로 빼요', pull: '줄을 당겨요. 거꾸로 돌리지 않아요', rest: '벨트를 돌리지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '치우기 전에 잠가요' }[s];
  const sub = { ready: left > 0 ? `${left}가지 남았어요` : '켜기 전에 켠다고 크게 말해요', run: '굴림대에 손을 가까이 하지 않아요', stop: '멈춤 줄만으로는 모자라요', pick: '빠질 때 벨트가 튈 수 있어요', pull: '팔을 당기지 말고 소매를 잘라요', rest: '왜 그랬는지 보고 덮개를 다시 달아요', bleed: '박힌 것은 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리면 바로 가요. 파상풍 주사도 물어봐요', still: v.before === 'pull' ? '기계에 끼었다고 말해요. 잡아당기지 않아요' : '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '움직이는 벨트를 닦지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready1: '보는 중', set1: '모두 봄', run: '돌리는 중', stop: '걸림', pick: '빼는 중', pull: '몸이 낌', rest: '돌리지 않음', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', trap: '끼어서 전화함', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="고르는 벨트" say={say} sub={sub} big={s === 'stop' || s === 'pull' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ready: `줄이 달린 벨트. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, run: '물건이 지나가는 벨트', stop: '멈춤 줄을 당기는 중', pick: '자물쇠를 건 벨트', pull: '벨트에 몸이 낀 분', rest: '멈춰 있는 벨트', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '끈 벨트' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'bleed' && <D w={6} d="M10 184H410" />}
        {(s === 'ready' || s === 'run' || s === 'stop' || s === 'pick' || s === 'pull' || s === 'rest' || s === 'end') && <><D k="sheet" w={6} d="M40 124H230Q246 124 246 139Q246 154 230 154H40Q24 154 24 139Q24 124 40 124Z" /><D w={6} d="M60 154V184M210 154V184" /></>}
        {(s === 'run' || s === 'stop' || s === 'pick') && <D w={6} d="M70 124V100H100V124ZM150 124L164 98L180 124Z" />}
        {(s === 'ready' || s === 'run' || s === 'stop' || s === 'pull') && <D k="go" w={6} d="M30 70H250" />}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'run' && <><D k="go" w={7} d="M270 139H330M312 121L330 139L312 157" /><Guy x={370} y={184} /></>}
        {s === 'stop' && <><D k="go" w={8} d="M130 70L140 90L150 70" /><Dot x={300} y={100} r={26} k="bad" w={9} /><D k="bad" w={8} d="M288 100H312" /><Guy x={360} y={184} /></>}
        {s === 'pick' && <><D k="go" w={7} d="M262 130H298V160H262ZM270 130V118Q280 104 290 118V130" /><Guy x={340} y={184} /></>}
        {s === 'pull' && <><Guy x={110} y={124} k="off" /><D k="go" w={8} d="M180 70L190 90L200 70" /><Dot x={300} y={100} r={26} k="bad" w={9} /><D k="bad" w={8} d="M288 100H312" /><Guy x={360} y={184} /></>}
        {s === 'rest' && <Cross x={310} y={90} />}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'run' })}>돌리기</Btn><Btn onClick={() => go({ step: 'pull', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'end' })}>일을 마쳤어요</Btn><Btn onClick={() => go({ step: 'stop' })}>무엇이 걸렸어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'pull', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'pick' })}>잠갔어요</Btn><Btn onClick={() => go({ step: 'run' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'pull', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pick' && <><Btn main onClick={() => go(start)}>빠졌어요. 처음부터 보기</Btn><Btn onClick={() => go({ step: 'stop' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'pull', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pull' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>멈췄어요. 전화하기</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>봤어요. 처음부터</Btn><Btn onClick={() => go({ step: 'pull', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다시 돌리기</Btn><Btn onClick={() => go({ step: 'run' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'pull', prev: s })}>몸이 꼈어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 바늘에 찔림 ── */

const PRI = ['벨트를 멈췄고 가까이에 아무도 없어요', '손이 아니라 집게로 집었어요', '바늘부터 단단한 통에 넣었어요', '둘레에 더 있는지 봤어요'];

/** 찔렸으면 씻고 지금 응급실에 간다. 바늘은 그다음에 집게로 집어 단단한 통에 넣는다. */
export function NeedlePrick({ thumb = false, most = 72, checks = PRI }: P & { /** 지나면 못 쓰는 약이 있는 시간 */ most?: number; checks?: string[] } = {}) {
  type Step = 'ask' | 'wash' | 'go' | 'note' | 'pick' | 'end';
  type V = { step: Step; back: Step; came: Step; on: string[] };
  const start: V = { step: 'ask', back: 'ask', came: 'ask', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ wash: { step: 'wash' }, go: { step: 'go' }, note: { step: 'note' }, pick1: { step: 'pick', on: checks.slice(0, 2) }, set1: { step: 'pick', on: checks.slice(0, 4) }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ask: '바늘에 찔렸나요?', wash: '흐르는 물에 비누로 씻어요', go: '지금 응급실로 가요', note: '찔린 때와 다음 검사 날을 적어요', pick: left > 0 ? '손으로 집지 않아요' : '통에 담았어요', end: '통에 “바늘”이라고 적어요' }[s];
  const sub = { ask: '장갑을 벗고 봐요. 얕아도 찔린 거예요', wash: '입으로 빨거나 문지르지 않아요', go: `빠를수록 좋아요. ${most}시간이 지나면 못 쓰는 약이 있어요`, note: '바늘은 아직 그 자리에 있어요', pick: left > 0 ? `${left}가지 남았어요` : '뚜껑을 닫고 다시 열지 않아요', end: '어디에 가져갈지 보건소에 물어봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wash: '씻는 중', go: '응급실로', note: '적어 두기', pick1: '담는 중', set1: '다 담음', end: '마침' }} off="씻는 차례는 인터넷이 없어도 보여요." over="나온 바늘" say={say} sub={sub} big={s === 'wash' || s === 'go'} h={196}
      label={{ ask: '쓴 주사기', wash: '흐르는 물에 손을 씻는 중', go: '두 분이 병원으로 가는 중', note: '때와 날을 적은 종이', pick: `치울 주사기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, end: '바늘을 넣고 닫은 통' }[s]}
      pic={<>{s !== 'go' && <D w={6} d="M10 184H410" />}
        {(s === 'ask' || s === 'pick') && <><D k="sheet" w={6} d="M120 96L150 126L206 72L176 42Z" /><D k="bad" w={6} d="M134 112L84 160" /><D w={6} d="M192 56L216 32M204 20L228 44" /></>}
        {s === 'ask' && <T x={340} y={100}>?</T>}
        {s === 'wash' && <><D k="sheet" w={6} d="M40 60H130V76H56V60Z" /><D k="go" w={7} d="M116 84V104M116 116V136M104 90V110M128 90V110" /><D k="bad" w={8} d="M90 150H150" /><Guy x={240} y={184} k="off" /></>}
        {s === 'go' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'note' && <><D k="sheet" w={6} d="M60 40H190V170H60Z" /><D w={6} d="M84 74H166M84 104H166M84 134H130" /><Guy x={290} y={184} /></>}
        {s === 'pick' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'end' && <><D k="sel" w={7} d="M60 184V90H170V184Z" /><D w={7} d="M50 90H180" /><D k="bad" w={6} d="M90 170L140 112" /><Done x={312} y={96} /></>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'wash', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'pick', on: [], came: s })}>아니에요</Btn></>}
      {s === 'wash' && <><Btn main onClick={() => go({ step: 'go' })}>씻었어요</Btn><Btn onClick={() => go({ step: v.back, back: 'ask' })}>잘못 눌렀어요</Btn></>}
      {s === 'go' && <><Btn main onClick={() => go({ step: 'note', back: 'ask' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'wash' })}>잘못 눌렀어요</Btn></>}
      {s === 'note' && <><Btn main onClick={() => go({ step: 'pick', on: [], came: s })}>적었어요. 바늘 치우기</Btn><Btn onClick={() => go({ step: 'go' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>찔렸어요</Btn></>}
      {s === 'pick' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end' })}>뚜껑을 닫았어요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>찔렸어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>또 나온 바늘</Btn><Btn onClick={() => go({ step: 'pick' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>찔렸어요</Btn></>}
    </Page>
  );
}

/* ── 방사선 경보 ── */

const RAY = ['차를 아무도 일하지 않는 데에 세웠어요', '운전하는 분이 내려서 물러났어요', '줄을 쳤어요', '짐을 만지거나 옮기지 않았어요'];

/** 또 울리면 짐을 내리거나 돌려보내지 않고 떼어 세운 다음 기관에 말한다. */
export function RayAlarm({ thumb = false, most = 3, far = 5, checks = RAY }: P & { /** 내리기 전에 조용히 지나가야 하는 횟수 */ most?: number; /** 차 둘레에 아무도 안 가는 거리(m) */ far?: number; checks?: string[] } = {}) {
  type Step = 'pass' | 'quiet' | 'hold' | 'tell' | 'wait' | 'wash' | 'left' | 'end';
  type V = { step: Step; times: number; back: Step; prev: Step; came: Step; out: Step; on: string[] };
  const start: V = { step: 'pass', times: 0, back: 'pass', prev: 'pass', came: 'pass', out: 'pass', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ quiet: { step: 'quiet', times: 1 }, due: { step: 'quiet', times: 3 }, hold1: { step: 'hold', on: checks.slice(0, 2) }, set1: { step: 'hold', on: checks.slice(0, 4) }, tell: { step: 'tell' }, wait: { step: 'wait' }, wash: { step: 'wash', back: 'hold' }, left: { step: 'left', out: 'hold' }, clean: { step: 'end', prev: 'quiet', times: 3 }, end: { step: 'end', prev: 'wait' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { pass: '천천히 다시 지나가요. 또 울리나요?', quiet: v.times >= most ? '매번 조용했어요' : '아직 모자라요. 또 지나가요', hold: left > 0 ? '짐을 내리지 말고 차를 떼어 세워요' : '이제 가까이에 아무도 없어요', tell: '방사선을 맡은 기관에 전화해요', wait: '올 때까지 아무도 다가가지 않아요', wash: '내려놓고 물러나 손을 씻어요', left: '차 번호와 간 쪽을 적어요', end: v.prev === 'quiet' ? '조용했다고 적어 둬요' : '기관이 한 말을 적어 둬요' }[s];
  const sub = { pass: '병원에서 검사받은 분이 타도 울릴 수 있어요', quiet: v.times >= most ? '내려도 돼요' : '아직 짐을 내리지 않아요', hold: left > 0 ? `둘레 ${far}m에 줄을 쳐요` : '차를 길로 돌려보내지 않아요', tell: '나온 수치, 차 번호, 어디서 왔는지 말해요', wait: '보이지도 냄새가 나지도 않아요', wash: '장갑과 겉옷을 봉투에 담아요. 기관에도 말해요', left: '쫓아가지 않아요. 기관과 경찰에 말해요', end: v.prev === 'quiet' ? '표시가 있는 둥근 쇠통이 나오면 다시 봐요' : '검사받을 분이 있는지 물어봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ quiet: '조용히 지나감', due: '여러 번 조용함', hold1: '떼어 놓는 중', set1: '떼어 놓음', tell: '기관에 말하기', wait: '기다리는 중', wash: '손 씻기', left: '차가 떠남', clean: '내려도 됨', end: '기관이 마침' }} off="줄을 치는 차례는 인터넷이 없어도 보여요." over="방사선 경보" say={say} sub={sub} big={s === 'hold' || s === 'tell' || s === 'wait' || s === 'wash' || s === 'left'} h={196}
      label={{ pass: '경보기를 지나는 짐차', quiet: `짐차가 조용히 지나감. ${most}번 가운데 ${v.times}번`, hold: `떼어 세운 짐차. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, tell: '경보가 울린 짐차와 전화기', wait: '짐차 둘레에 친 줄', wash: '흐르는 물에 손을 씻는 중', left: '떠나는 짐차', end: '일을 마친 짐차' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'pass' || s === 'quiet' || s === 'hold' || s === 'tell' || s === 'wait' || s === 'end') && <><D k="sheet" w={6} d="M50 160V96H170V160ZM170 160V116H206L222 138V160Z" /><Dot x={84} y={168} r={14} k="line" w={7} /><Dot x={192} y={168} r={14} k="line" w={7} /></>}
        {s === 'pass' && <><D k="go" w={7} d="M30 184V44H246V184" /><D k="bad" w={6} d="M96 80Q110 66 124 80M84 66Q110 42 136 66M72 52Q110 18 148 52" /><T x={340} y={100}>?</T></>}
        {s === 'quiet' && <><D k="go" w={7} d="M30 184V44H246V184" /><Bar x={290} end={400} y={124} part={v.times / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.times} / ${most}번`}</T></>}
        {s === 'hold' && <><D k="bad" w={6} d="M96 80Q110 66 124 80M84 66Q110 42 136 66M72 52Q110 18 148 52" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'tell' && <><D k="bad" w={6} d="M96 80Q110 66 124 80M84 66Q110 42 136 66M72 52Q110 18 148 52" /><D k="off" w={6} d={phone(300, 40, 66, 120, 12)} /></>}
        {s === 'wait' && <><D k="bad" w={6} d="M96 80Q110 66 124 80M84 66Q110 42 136 66M72 52Q110 18 148 52" /><D k="go" w={7} d="M250 150H336M250 184V136M336 184V136" /><Guy x={374} y={184} /></>}
        {s === 'wash' && <><D k="sheet" w={6} d="M40 60H130V76H56V60Z" /><D k="go" w={7} d="M116 84V104M116 116V136M104 90V110M128 90V110" /><D w={8} d="M90 150H150" /><Guy x={240} y={184} k="off" /></>}
        {s === 'left' && <><D k="sheet" w={6} d="M50 160V96H170V160ZM170 160V116H206L222 138V160Z" /><Dot x={84} y={168} r={14} k="line" w={7} /><Dot x={192} y={168} r={14} k="line" w={7} /><D k="bad" w={7} d="M250 130H330M312 112L330 130L312 148" /></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'pass' && <><Btn onClick={() => go({ step: 'hold', on: [], came: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'quiet', times: 1 })}>아니에요</Btn></>}
      {s === 'quiet' && <><Count name="조용히 지나간 수" n={v.times} max={most * 3} step={1} unit="번" thumb={thumb} onSet={(times) => go({ times }, false)} /><Btn main off={v.times < most} onClick={() => go({ step: 'end', prev: s })}>짐 내리기</Btn><Btn onClick={() => go({ step: 'hold', on: [], came: s })}>울렸어요</Btn><Btn onClick={() => go({ step: 'pass' })}>잘못 봤어요</Btn></>}
      {s === 'hold' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'tell' })}>기관에 말하기</Btn><Btn onClick={() => go({ step: 'left', out: s })}>차가 떠났어요</Btn><Btn onClick={() => go({ step: v.came, came: 'pass' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>짐을 손으로 만졌어요</Btn></>}
      {s === 'tell' && <><Btn main onClick={() => go({ step: 'wait' })}>말했어요</Btn><Btn onClick={() => go({ step: 'left', out: s })}>차가 떠났어요</Btn><Btn onClick={() => go({ step: 'hold' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>짐을 손으로 만졌어요</Btn></>}
      {s === 'wait' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>기관이 맡았어요</Btn><Btn onClick={() => go({ step: 'left', out: s })}>차가 떠났어요</Btn><Btn onClick={() => go({ step: 'tell' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>짐을 손으로 만졌어요</Btn></>}
      {s === 'wash' && <><Btn main onClick={() => go({ step: v.back })}>씻었어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'left' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>말했어요</Btn><Btn onClick={() => go({ step: v.out })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>짐을 손으로 만졌어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 차</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'wash', back: s })}>짐을 손으로 만졌어요</Btn><Btn onClick={() => go({ step: 'hold', on: [], came: s })}>방사선 표시가 있는 통이 나왔어요</Btn></>}
    </Page>
  );
}

/* ── 사들이기 전 확인 ── */

const BUY = ['이름과 전화번호를 적었어요', '차 번호를 적고 짐을 찍었어요', '종류, 무게, 값을 적었어요', '어디서 났는지 들은 대로 적었어요'];

/** 파는 분과 어디서 났는지를 적은 다음에 산다. 훔친 것 같으면 녹이지 않고 따로 둔다. */
export function BuyCheck({ thumb = false, number = '112', checks = BUY }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'who' | 'kind' | 'paper' | 'ready' | 'stop' | 'keep' | 'told' | 'end';
  type V = { step: Step; prev: Step; came: Step; out: Step; on: string[] };
  const start: V = { step: 'who', prev: 'who', came: 'who', out: 'who', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ kind: { step: 'kind' }, paper: { step: 'paper' }, ready1: { step: 'ready', on: checks.slice(0, 2) }, set1: { step: 'ready', on: checks.slice(0, 4) }, stop: { step: 'stop' }, keep: { step: 'keep' }, told: { step: 'told' }, none: { step: 'end', prev: 'stop' }, end: { step: 'end', prev: 'ready' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { who: '신분증이 없거나 다른 분 것인가요?', kind: '도시나 회사의 것일 수 있나요?', paper: '주인이 준 종이를 봐요', ready: left > 0 ? '돈을 주기 전에 적어요' : '사도 돼요', stop: '사지 않아요', keep: '팔거나 녹이지 않고 따로 둬요', told: '누구와 말했는지 적어 둬요', end: v.prev === 'stop' ? '날짜와 차 번호를 적어 둬요' : '며칠은 따로 둬요' }[s];
  const sub = { who: '누구에게나 똑같이 물어봐요', kind: '맨홀 뚜껑, 난간, 표지판, 새 전선, 같은 것이 많을 때', paper: '전화해 볼 수 있는 이름과 번호가 있어야 해요', ready: left > 0 ? `${left}가지 남았어요` : '장부를 찾기 쉬운 데에 둬요', stop: `다투거나 붙잡지 않아요. 무서우면 ${number}에 전화해요`, keep: `${number}에 전화해요. 장부와 사진을 챙겨 둬요`, told: '된다고 할 때까지 아무도 만지지 않아요', end: v.prev === 'stop' ? '생각한 것 말고 본 것만 적어요' : '찾으러 오는 분이 있을 수 있어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ kind: '무엇인지 보기', paper: '종이 보기', ready1: '적는 중', set1: '다 적음', stop: '사지 않음', keep: '따로 둠', told: '경찰에 말함', none: '돌려보냄', end: '마침' }} off="적은 것은 이 기기에 먼저 남아요." over="사들이기 전에" say={say} sub={sub} big={s === 'stop' || s === 'keep'} h={196}
      label={{ who: '신분증', kind: '길에 있던 맨홀 뚜껑', paper: '종이를 보는 분', ready: `신분증과 적을 것. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, stop: '사지 않는 뚜껑', keep: '따로 둔 뚜껑', told: '그대로 둔 뚜껑', end: '일을 마친 짐' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'who' || s === 'ready') && <><D k="sheet" w={6} d="M50 60H190V150H50Z" /><Dot x={86} y={94} r={14} k="line" w={6} /><D w={6} d="M116 88H170M116 108H170M70 130H170" /></>}
        {s === 'who' && <T x={340} y={100}>?</T>}
        {(s === 'kind' || s === 'stop' || s === 'keep' || s === 'told') && <><Dot x={110} y={130} r={50} k="sheet" w={6} /><D w={6} d="M84 112H136M74 130H146M84 148H136" /></>}
        {s === 'kind' && <T x={340} y={100}>?</T>}
        {s === 'paper' && <><D k="sheet" w={6} d="M60 40H190V170H60Z" /><D w={6} d="M84 74H166M84 104H166M84 134H130" /><Guy x={290} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'stop' && <Cross x={310} y={90} />}
        {s === 'keep' && <><D k="go" w={7} d="M40 70H180V184M40 70V184" /><Guy x={250} y={184} /><D k="off" w={6} d={phone(320, 40, 66, 120, 12)} /></>}
        {s === 'told' && <><D k="go" w={7} d="M40 70H180V184M40 70V184" /><Done x={312} y={96} /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M20 184L70 120L120 92L190 126L234 184Z" /><D w={6} d="M84 150H116M140 140L160 160M60 168H76M176 168H200" /><Done x={312} y={96} /></>}</>}>
      {s === 'who' && <><Btn onClick={() => go({ step: 'stop', out: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'kind' })}>아니에요</Btn></>}
      {s === 'kind' && <><Btn onClick={() => go({ step: 'paper' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [], came: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'who' })}>잘못 봤어요</Btn></>}
      {s === 'paper' && <><Btn main onClick={() => go({ step: 'ready', on: [], came: s })}>봤고 전화해 봤어요</Btn><Btn onClick={() => go({ step: 'stop', out: s })}>없거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'kind' })}>잘못 봤어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end', prev: s })}>샀어요</Btn><Btn onClick={() => go({ step: v.came })}>잘못 봤어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>가지고 돌아갔어요</Btn><Btn onClick={() => go({ step: 'end', prev: s })}>경찰에 말했어요</Btn><Btn onClick={() => go({ step: v.out })}>잘못 봤어요</Btn></>}
      {s === 'keep' && <><Btn main onClick={() => go({ step: 'told' })}>경찰에 말했어요</Btn><Btn onClick={() => go({ step: 'end' })}>잘못 봤어요</Btn></>}
      {s === 'told' && <><Btn main onClick={() => go(start)}>다음 짐</Btn><Btn onClick={() => go({ step: 'keep' })}>잘못 눌렀어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 짐</Btn>{!(v.prev === 'stop') && <Btn onClick={() => go({ step: 'keep' })}>훔친 것 같아요</Btn>}<Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

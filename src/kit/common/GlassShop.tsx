import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 유리·창호 가게 여덟 종(WSDS 1.94.0). 유리를 자르고 나르고 창을 다는 분이 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 다쳤거나 깨졌다는 단추는 재기 전에도 누를 수 있다.
 * 기울기·날수와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 자를 수 있는 유리 ── */

const KIN = ['가로세로를 여러 곳에서 재서 가장 작은 수를 적었어요', '구멍과 손잡이 자리를 적었어요', '두께와 종류를 적었어요', '사람이 부딪힐 수 있는 자리인지 물었어요'];

/** 강화유리나 복층유리는 자르지 않고 재서 새로 맞춘다. 표시가 없어 모르면 자르지 않는다. */
export function PaneKind({ thumb = false, number = '119', checks: own = KIN }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ask' | 'order' | 'size' | 'cut' | 'edge' | 'burst' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'ask', back: 'ask', prev: 'ask', before: 'ask', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ order: { step: 'order' }, size1: { step: 'size', on: own.slice(0, 2) }, set1: { step: 'size', on: own.slice(0, 4) }, cut: { step: 'cut' }, edge: { step: 'edge' }, burst: { step: 'burst', prev: 'cut' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'cut' }, hosp: { step: 'hosp', back: 'cut' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'cut', before: 'bleed' }, press: { step: 'press', back: 'cut', before: 'bleed' }, end: { step: 'end', prev: 'edge' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ask: '강화유리나 복층유리인가요?', order: '자르지 않아요. 새로 맞춰요', size: left > 0 ? '주문하기 전에 재요' : '주문해도 돼요', cut: '보안경과 장갑을 끼고 잘라요', edge: '날카로운 모서리를 갈아요', burst: '유리가 깨졌어요. 맞은 분이 있나요?', rest: '조각부터 치워요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '크기와 종류를 적어 붙여요' }[s];
  const sub = { ask: '모서리 표시를 봐요. 표시가 없는 것도 있어요', order: '강화유리는 자르면 한꺼번에 터져요', size: left > 0 ? `${left}가지 남았어요` : '나중에 못 잘라요. 적은 수를 한 번 더 읽어요', cut: '자르는 줄에 얼굴을 대지 않아요. 금이나 이 빠진 데가 있으면 멈춰요', edge: '다 갈 때까지 장갑을 벗지 않아요', burst: '눈, 목, 손도 봐요', rest: '바닥이 깨끗해질 때까지 아무도 지나가지 않아요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '조금 기대게 세워 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ order: '자르지 않음', size1: '재는 중', set1: '다 잼', cut: '자르는 중', edge: '모서리 갈기', burst: '유리가 터짐', rest: '먼저 치우기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="자를 유리" say={say} sub={sub} big={s === 'order' || s === 'burst' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ask: '모서리에 표시가 있는 유리', order: '자르지 않는 유리', size: `틀의 가로와 세로를 재는 중. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, cut: '유리에 그은 줄과 유리칼', edge: '유리 모서리를 가는 중', burst: '바닥에 깨진 유리', rest: '깨진 유리 곁에 아무도 없음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '다 된 유리' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'ask' || s === 'order' || s === 'cut' || s === 'edge') && <><D k="sheet" w={6} d="M90 184V56H200V184Z" /><D k="soft" w={5} d="M104 106L134 72M104 134L152 78" /></>}
        {s === 'ask' && <><D k="go" w={6} d="M176 164H192V176H176Z" /><T x={340} y={100}>?</T></>}
        {s === 'order' && <Cross x={310} y={90} />}
        {s === 'size' && <><D k="sheet" w={6} d="M40 184V40H200V184Z" /><D k="go" w={7} d="M56 112H184M70 98L56 112L70 126M170 98L184 112L170 126M120 54V170M106 68L120 54L134 68M106 156L120 170L134 156" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'cut' && <><D k="go" w={7} d="M146 50V190" /><D k="go" w={7} d="M146 96L176 72L214 72" /><Guy x={300} y={184} /></>}
        {s === 'edge' && <><D k="go" w={8} d="M214 60V180" /><D k="sel" w={7} d="M222 104H262V136H222Z" /><Guy x={320} y={184} /></>}
        {s === 'burst' && <><D k="bad" w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><D k="bad" w={6} d="M70 120L58 96M120 110V84M168 126L184 104" /><T x={340} y={100}>?</T></>}
        {s === 'rest' && <><D w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><Cross x={310} y={90} /></>}
        {s === 'end' && <><D k="sel" w={6} d="M90 184V70H200V184Z" /><D k="soft" w={5} d="M104 120L134 86M104 148L152 92" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'order' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'cut' })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'order' && <><Btn main onClick={() => go({ step: 'size', on: [] })}>틀 재기</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'size' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end', prev: s })}>주문했어요</Btn><Btn onClick={() => go({ step: 'order' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'cut' && <><Btn main onClick={() => go({ step: 'edge' })}>다 잘랐어요</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'burst', prev: s })}>유리가 깨졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'edge' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>모서리를 다 갈았어요</Btn><Btn onClick={() => go({ step: 'cut' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'burst', prev: s })}>유리가 깨졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'burst' && <><Btn onClick={() => go({ step: 'bleed', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>치웠어요. 다음 유리 보기</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 유리</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 유리 나르기 ── */

const CAR = ['두 분이 한 장만 들어요', '베이지 않는 장갑과 팔 토시, 단단한 신발을 했어요', '유리에 금이나 이 빠진 데가 없어요', '가는 길이 비었고 문이 열려 있어요'];

/** 바람부터 묻고 두 분이 한 장을 세워 나른다. 떨어지면 잡지 않고 물러난다. */
export function PaneCarry({ thumb = false, number = '119', checks: own = CAR }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'wind' | 'hold' | 'ready' | 'carry' | 'lean' | 'set' | 'drop' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'wind', back: 'wind', prev: 'wind', before: 'wind', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ hold: { step: 'hold' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, carry: { step: 'carry' }, lean: { step: 'lean' }, put: { step: 'set' }, drop: { step: 'drop', prev: 'carry' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'carry' }, hosp: { step: 'hosp', back: 'carry' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'carry', before: 'bleed' }, press: { step: 'press', back: 'carry', before: 'bleed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { wind: '바람에 유리가 밀리나요?', hold: '바람이 잦아들 때까지 기다려요', ready: left > 0 ? '들기 전에 봐요' : '날라도 돼요', carry: '세워서 몸 옆으로 들어요', lean: '벽에 기대 세우고 묶어요', set: '기대 세우고 묶어요', drop: '놓고 물러나요. 맞은 분이 있나요?', rest: '조각부터 치워요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '끈을 한 번 더 봐요' }[s];
  const sub = { wind: '건물 모퉁이에 부는 바람도 봐요', hold: '유리는 돛처럼 바람을 받아요', ready: left > 0 ? `${left}가지 남았어요` : '누가 멈추라고 말할지 정해요', carry: '겨드랑이에 끼거나 머리 위로 들지 않아요', lean: '바람에 맞서 들고 있지 않아요', set: '돌바닥에 바로 놓지 않고 고무나 나무를 받쳐요', drop: '절대 잡지 않아요. 발, 목, 눈을 봐요', rest: '바닥이 깨끗해질 때까지 아무도 지나가지 않아요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '기대지 말라고 적어 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ hold: '바람에 기다림', ready1: '챙기는 중', set1: '모두 챙김', carry: '나르는 중', lean: '바람이 세짐', put: '세우는 중', drop: '떨어짐', rest: '먼저 치우기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="유리 나르기" say={say} sub={sub} big={s === 'hold' || s === 'lean' || s === 'drop' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ wind: '유리에 바람이 붊', hold: '유리를 옮기지 않음', ready: `유리 한 장을 잡은 두 분. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, carry: '두 분이 유리를 세워 나르는 중', lean: '바람 속에 유리를 벽에 기대 둠', set: '끈으로 유리를 벽에 묶는 중', drop: '유리가 떨어져 깨짐', rest: '깨진 유리 곁에 아무도 없음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '유리가 벽에 묶여 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'wind' || s === 'hold') && <><D k="go" w={7} d="M30 40H120Q138 40 138 28M30 62H90" /><D k="sheet" w={6} d="M160 184V70H250V184Z" /><D k="soft" w={5} d="M174 120L204 86M174 148L222 92" /></>}
        {s === 'wind' && <T x={340} y={100}>?</T>}
        {s === 'hold' && <Cross x={320} y={90} />}
        {(s === 'ready' || s === 'carry') && <><D k="sheet" w={6} d="M70 184V70H190V184Z" /><D k="soft" w={5} d="M84 120L114 86M84 148L132 92" /><Guy x={40} y={184} /><Guy x={220} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'carry' && <D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" />}
        {(s === 'lean' || s === 'set' || s === 'end') && <><D k="sheet" w={6} d="M200 184V40H230V184Z" /><D k="sel" w={6} d="M150 184L186 64L196 68L162 184Z" /></>}
        {s === 'lean' && <><D k="go" w={7} d="M30 40H120Q138 40 138 28M30 62H90" /><Guy x={300} y={184} /></>}
        {s === 'set' && <><D k="go" w={7} d="M140 120H240" /><Guy x={300} y={184} /></>}
        {s === 'drop' && <><D k="bad" w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><D k="bad" w={7} d="M120 50V112M100 92L120 112L140 92" /><T x={340} y={100}>?</T></>}
        {s === 'rest' && <><D w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><Cross x={310} y={90} /></>}
        {s === 'end' && <><D k="go" w={7} d="M140 120H240" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'wind' && <><Btn onClick={() => go({ step: 'hold' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'hold' && <><Btn main onClick={() => go({ step: 'wind' })}>잦아들었어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'wind' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'carry' })}>들기</Btn><Btn onClick={() => go({ step: 'wind' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'carry' && <><Btn main onClick={() => go({ step: 'set' })}>다 왔어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'lean' })}>바람이 세졌어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'lean' && <><Btn main onClick={() => go({ step: 'wind' })}>잦아들었어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'carry' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'set' && <><Btn main onClick={() => go({ step: 'end' })}>묶었어요</Btn><Btn onClick={() => go({ step: 'carry' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'drop' && <><Btn onClick={() => go({ step: 'bleed', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>치웠어요. 처음부터 보기</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 유리</Btn><Btn onClick={() => go({ step: 'set' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>떨어지려 하거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 유리 세워 두기 ── */

const RAC = ['바닥이 평평하고 바퀴를 잠갔어요', '뺄 때까지 유리가 묶여 있어요', '받침대 양쪽 무게가 비슷해요', '유리 앞에 아무도 없어요'];

/** 기울기를 재고 받침대를 본 다음 맨 앞 한 장만 뺀다. 넘어지면 받치지 않고 비키고, 깔린 분이 있는지 묻는다. */
export function GlassRack({ thumb = false, least = 3, most = 6, number = '119', checks: own = RAC }: P & { /** 이보다 작으면 너무 서 있다(도) */ least?: number; /** 이보다 크면 너무 누웠다(도) */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'lean' | 'fix' | 'ready' | 'take' | 'tip' | 'pin' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; angle: number | null; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'lean', angle: null, back: 'lean', prev: 'lean', before: 'lean', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ up: { step: 'lean', angle: 1 }, good: { step: 'lean', angle: 4 }, flat: { step: 'lean', angle: 9 }, fix: { step: 'fix', angle: 1 }, ready1: { step: 'ready', on: own.slice(0, 2), angle: 4 }, set1: { step: 'ready', on: own.slice(0, 4), angle: 4 }, take: { step: 'take', angle: 4 }, tip: { step: 'tip', prev: 'take' }, pin: { step: 'pin', prev: 'take' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'take' }, hosp: { step: 'hosp', back: 'take' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'take', before: 'bleed' }, press: { step: 'press', back: 'take', before: 'bleed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.angle === null ? '안 잼' : `${v.angle}도`;
  const bare = v.angle === null;
  const up = (v.angle ?? least) < least;
  const flat = (v.angle ?? most) > most;
  const windy = ((v.angle ?? least) < least || (v.angle ?? most) > most);
  const calm = ((v.angle ?? least) >= least && (v.angle ?? most) <= most);
  const say = { lean: bare ? '유리가 얼마나 기울어 있어요?' : up ? `기울기가 ${least}도보다 작아요. 앞으로 넘어질 수 있어요` : flat ? `기울기가 ${most}도보다 커요. 유리가 휘어요` : '이제 받침대를 봐요', fix: '사람을 비키게 하고 받침대를 바로잡아요', ready: left > 0 ? '빼기 전에 봐요' : '한 장 빼도 돼요', take: '맨 앞 한 장만 양 끝에서 빼요', tip: '옆으로 비켜요. 깔린 분이 있나요?', pin: `${number}에 전화하고 함께 유리를 들어내요`, rest: '조각부터 치워요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '남은 유리를 다시 묶어요' }[s];
  const sub = { lean: bare ? '앞이 아니라 끝에 서서 재요' : up ? '바람이나 작은 부딪힘에도 넘어져요' : flat ? '휜 유리는 저절로 깨질 수 있어요' : '옮겼으면 다시 재요', fix: '받침대를 만지기 전에 유리부터 묶어요', ready: left > 0 ? `${left}가지 남았어요` : '두 분이 한 장만 빼요', take: '뒤의 것을 꺼내려고 여러 장을 손으로 받치지 않아요', tip: '받치려고 하지 않아요. 모두 있는지 세요', pin: '서 있는 유리부터 묶어요. 깔렸다고 말해요', rest: '남은 유리에 금이 갔는지 하나씩 봐요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: v.before === 'pin' ? '얼마나 깔려 있었는지 말해요. 일어나지 않게 해요' : '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음에는 반대쪽에서 빼요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ up: '너무 서 있음', good: '알맞음', flat: '너무 누움', fix: '받침대 바로잡기', ready1: '보는 중', set1: '모두 봄', take: '한 장 빼는 중', tip: '넘어짐', pin: '깔림', rest: '먼저 치우기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="받침대에 세운 유리" say={say} sub={sub} big={s === 'fix' || s === 'tip' || s === 'pin' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ lean: `받침대에 기댄 유리. ${heat}`, fix: '받침대를 바로잡는 중', ready: `받침대에 세운 유리. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, take: '맨 앞의 유리를 빼는 중', tip: '유리가 넘어지는 중', pin: '유리 아래 깔린 분이 있음', rest: '깨진 유리 곁에 아무도 없음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '남은 유리가 묶여 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'lean' || s === 'fix' || s === 'ready' || s === 'take' || s === 'end') && <><D w={7} d="M110 184L120 50M70 184H190" /><D k="sel" w={6} d="M74 176L88 56L98 56L86 176Z" /><D k="sheet" w={6} d="M90 176L102 56L112 56L102 176Z" /></>}
        {s === 'lean' && <><D k="go" w={7} d="M60 60Q88 38 120 44" /><T x={340} y={100}>?</T></>}
        {s === 'fix' && <><D k="go" w={7} d="M214 116H254M232 98L214 116L232 134" /><Guy x={290} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'take' && <><D k="go" w={7} d="M70 110H30M46 94L30 110L46 126" /><Guy x={250} y={184} /></>}
        {s === 'tip' && <><D k="bad" w={7} d="M60 184L150 90L164 104L84 184Z" /><D k="go" w={7} d="M230 150H300M282 132L300 150L282 168" /><T x={340} y={100}>?</T></>}
        {s === 'pin' && <><Lie x={110} y={176} /><D k="bad" w={7} d="M60 130L190 104L194 120L64 146Z" /><Guy x={250} y={184} /><Ring x={330} y={50} no={number} /></>}
        {s === 'rest' && <><D w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><Cross x={310} y={90} /></>}
        {s === 'end' && <><D k="go" w={7} d="M60 120H130" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'lean' && <><Reading name="기울기" n={v.angle} base={0} min={0} max={30} step={1} unit="도" none="안 잼" thumb={thumb} onSet={(angle) => go({ angle }, false)} />{calm && <Btn main off={bare} onClick={() => go({ step: 'ready', on: [] })}>다음: 받침대 보기</Btn>}{windy && <Btn main onClick={() => go({ step: 'fix' })}>바로잡으러 가기</Btn>}<Btn onClick={() => go({ step: 'tip', prev: s })}>기울어지거나 넘어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'fix' && <><Btn main onClick={() => go(start)}>바로잡았어요. 다시 재기</Btn><Btn onClick={() => go({ step: 'lean' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'tip', prev: s })}>기울어지거나 넘어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'take' })}>한 장 빼기</Btn><Btn onClick={() => go({ step: 'lean' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'tip', prev: s })}>기울어지거나 넘어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'take' && <><Btn main onClick={() => go({ step: 'end' })}>뺐어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'tip', prev: s })}>기울어지거나 넘어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'tip' && <><Btn onClick={() => go({ step: 'pin' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'pin' && <><Btn main onClick={() => go({ step: 'still', before: s, on: [] })}>꺼냈어요</Btn><Btn onClick={() => go({ step: 'tip' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'tip' })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>치웠어요. 기울기 재기</Btn><Btn onClick={() => go({ step: 'tip', prev: s })}>기울어지거나 넘어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'pin' ? 'tip' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'pin' ? 'tip' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 유리</Btn><Btn onClick={() => go({ step: 'take' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'tip', prev: s })}>기울어지거나 넘어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 흡착기로 들기 ── */

const SUC = ['빨간 줄이 안 보여요', '유리가 흡착기에 적힌 무게보다 가벼워요', '유리가 매끈하고 필름이나 무늬가 없어요', '아래에 발이나 손을 넣은 분이 없어요'];

/** 고무와 유리를 닦아 말리고 든다. 빨간 줄이 보이면 바로 내려놓는다. */
export function SuckerLift({ thumb = false, number = '119', checks: own = SUC }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'look' | 'wipe' | 'worn' | 'ready' | 'lift' | 'low' | 'drop' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'look', back: 'look', prev: 'look', before: 'look', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ wipe: { step: 'wipe' }, worn: { step: 'worn', prev: 'wipe' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, lift: { step: 'lift' }, low: { step: 'low' }, drop: { step: 'drop', prev: 'lift' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'lift' }, hosp: { step: 'hosp', back: 'lift' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'lift', before: 'bleed' }, press: { step: 'press', back: 'lift', before: 'bleed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '젖었거나 먼지가 있거나 갈라졌나요?', wipe: '둘 다 닦고 말려요', worn: '이 흡착기로 들지 않아요', ready: left > 0 ? '들기 전에 봐요' : '들어도 돼요', lift: '낮게 들고 빨간 줄을 봐요', low: '지금 내려놓고 다시 눌러요', drop: '놓고 물러나요. 맞은 분이 있나요?', rest: '조각부터 치워요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '흡착기를 떼고 고무에 덮개를 씌워요' }[s];
  const sub = { look: '고무와 유리를 둘 다 봐요', wipe: '고무에 신나나 기름을 쓰지 않아요', worn: '고무를 바꿀 때까지 쓰지 말라고 적어 둬요', ready: left > 0 ? `${left}가지 남았어요` : '먼저 한 뼘만 들고 기다려 봐요', lift: '한 분은 줄만 봐요', low: '든 채로 누르지 않아요', drop: '절대 잡지 않아요. 발, 목, 눈을 봐요', rest: '흡착기는 다시 볼 때까지 쓰지 않아요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '유리를 흡착기에 매단 채로 두지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wipe: '닦는 중', worn: '쓰지 않음', ready1: '보는 중', set1: '모두 봄', lift: '드는 중', low: '빨간 줄이 보임', drop: '떨어짐', rest: '먼저 치우기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="흡착기로 들기" say={say} sub={sub} big={s === 'worn' || s === 'low' || s === 'drop' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ look: '손잡이 하나에 달린 흡착기 두 개', wipe: '흡착기를 닦는 중', worn: '쓰지 않는 흡착기', ready: `유리에 붙인 흡착기. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, lift: '유리를 조금 든 모습', low: '빨간 줄이 보임. 유리를 내리는 중', drop: '유리가 떨어져 깨짐', rest: '깨진 유리 곁에 아무도 없음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '유리가 제자리에 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'wipe' || s === 'worn') && <><Dot x={94} y={110} r={17} k="sel" w={7} /><Dot x={146} y={110} r={17} k="sel" w={7} /><D w={7} d="M94 90V78H146V90" /></>}
        {s === 'look' && <T x={340} y={100}>?</T>}
        {s === 'wipe' && <><D k="go" w={7} d="M60 156Q82 142 104 156Q126 170 148 156Q170 142 190 156" /><Guy x={300} y={184} /></>}
        {s === 'worn' && <><D k="bad" w={7} d="M84 98L100 124M138 98L154 124" /><Cross x={310} y={90} /></>}
        {(s === 'ready' || s === 'lift' || s === 'low' || s === 'end') && <><D k="sheet" w={6} d="M70 184V70H190V184Z" /><Dot x={104} y={118} r={17} k="sel" w={7} /><Dot x={156} y={118} r={17} k="sel" w={7} /><D w={7} d="M104 98V86H156V98" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'lift' && <><D k="go" w={7} d="M236 150V90M220 106L236 90L252 106" /><Guy x={310} y={184} /></>}
        {s === 'low' && <><D k="bad" w={8} d="M178 86H200" /><D k="go" w={7} d="M236 90V150M220 134L236 150L252 134" /><Guy x={310} y={184} /></>}
        {s === 'drop' && <><D k="bad" w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><D k="bad" w={7} d="M120 50V112M100 92L120 112L140 92" /><T x={340} y={100}>?</T></>}
        {s === 'rest' && <><D w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" /><Cross x={310} y={90} /></>}
        {s === 'end' && <Done x={312} y={96} />}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'wipe' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'wipe' && <><Btn main onClick={() => go({ step: 'look' })}>말랐어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'worn', prev: s })}>고무가 갈라졌거나 굳었어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'worn' && <><Btn main onClick={() => go({ step: 'look' })}>다른 것을 가져왔어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'lift' })}>들기</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>미끄러지거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'lift' && <><Btn main onClick={() => go({ step: 'end' })}>제자리에 놓고 묶었어요</Btn><Btn onClick={() => go({ step: 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'low' })}>빨간 줄이 보여요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>미끄러지거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'low' && <><Btn main onClick={() => go({ step: 'ready', on: [] })}>내려놓았고 줄이 안 보여요</Btn><Btn onClick={() => go({ step: 'worn', prev: s })}>줄이 또 보이거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'lift' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>미끄러지거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'drop' && <><Btn onClick={() => go({ step: 'bleed', back: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>치웠어요. 흡착기 보기</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 유리</Btn><Btn onClick={() => go({ step: 'lift' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'drop', prev: s })}>미끄러지거나 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 창짝 달기 ── */

const SAS = ['창짝을 안쪽에 끈으로 묶었어요', '두 분이 잡아요', '바람에 밀리지 않아요', '창가에 딛고 설 의자나 상자가 없어요'];

/** 떨어질 수 있는 데면 안전대를 걸고 아래를 막는다. 끼운 창짝은 들어 보고 빠지는지 본다. */
export function SashHang({ thumb = false, number = '119', checks: own = SAS }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'high' | 'tie' | 'stop' | 'below' | 'rope' | 'ready' | 'hang' | 'lock' | 'fell' | 'rest' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; prev: Step; before: Step; came: Step; again: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'high', back: 'high', prev: 'high', before: 'high', came: 'high', again: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ tie: { step: 'tie' }, stop: { step: 'stop' }, below: { step: 'below' }, rope: { step: 'rope' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, hang: { step: 'hang' }, lock: { step: 'lock' }, fell: { step: 'fell', prev: 'hang' }, rest: { step: 'rest' }, bleed: { step: 'bleed', back: 'hang' }, hosp: { step: 'hosp', back: 'hang' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'hang', before: 'bleed' }, press: { step: 'press', back: 'hang', before: 'bleed' }, fall1: { step: 'still', before: 'hang' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { high: '사람이나 창짝이 밖으로 떨어질 수 있나요?', tie: '안전대를 건 다음에 다가가요', stop: '오늘은 달지 않아요', below: '아래에 지나갈 분이 있나요?', rope: '줄을 치고 한 분이 지켜요', ready: left > 0 ? '창짝을 들기 전에 봐요' : '달아도 돼요', hang: '위부터 끼우고 아래를 내려요', lock: '두 손으로 들어 봐요. 빠질 것 같나요?', fell: '아래에 맞은 분이 있나요?', rest: '다시 볼 때까지 아무도 일하지 않아요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '여는 법을 보여 주고 줄을 치워요' }[s];
  const sub = { high: '2층도 높은 데로 봐요', tie: '창틀이나 난간에는 걸지 않아요', stop: '걸 데부터 만들어 달라고 해요', below: '차와 드나드는 문도 봐요', rope: '마지막 창짝을 달 때까지 아무도 안 들어가요', ready: left > 0 ? `${left}가지 남았어요` : '안에서만 해요', hang: '밀려고 몸을 밖으로 내밀지 않아요', lock: '창짝마다 위쪽 빠짐 막이를 조여요', fell: '계단으로 내려가서 봐요. 몸을 내밀지 않아요', rest: '걸 데와 창틀과 아래를 봐요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: v.before === 'bleed' ? '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요' : v.before === 'hosp' ? '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요' : '얼마나 높은 데인지 말해요. 몸을 움직이지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '안전대는 맨 나중에 풀어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ tie: '안전대 걸기', stop: '걸 데가 없음', below: '아래 보기', rope: '아래 막기', ready1: '보는 중', set1: '모두 봄', hang: '끼우는 중', lock: '빠지는지 보기', fell: '창짝이 떨어짐', rest: '먼저 다시 보기', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', fall1: '사람이 떨어짐', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="창짝 달기" say={say} sub={sub} big={s === 'tie' || s === 'stop' || s === 'rope' || s === 'fell' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ high: '창이 있는 건물', tie: '일하는 분에게서 걸 데로 이어진 줄', stop: '일하는 분이 창가에 가지 않음', below: '창 아래에 사람들이 있음', rope: '창 아래에 친 줄과 지키는 분', ready: `창틀. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, hang: '창짝을 틀에 끼우는 중', lock: '창짝 위쪽의 빠짐 막이', fell: '아래에 떨어진 창짝', rest: '창에서 아무도 일하지 않음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '창짝이 틀에 끼워져 있음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {s === 'high' && <><D k="sheet" w={6} d="M60 184V40H200V184Z" /><D w={6} d="M60 112H200M84 60H116V92H84ZM144 60H176V92H144ZM84 132H116V164H84Z" /><T x={340} y={100}>?</T></>}
        {(s === 'tie' || s === 'stop') && <><D k="sheet" w={6} d="M40 184V50H80V184Z" /><Guy x={170} y={184} /></>}
        {s === 'tie' && <><D k="go" w={7} d="M170 120Q140 70 80 70" /><Dot x={80} y={70} r={8} k="go" w={7} /></>}
        {s === 'stop' && <Cross x={310} y={90} />}
        {(s === 'below' || s === 'rope') && <><D k="sheet" w={6} d="M40 184V40H110V184Z" /><D w={6} d="M58 60H92V94H58Z" /></>}
        {s === 'below' && <><Guy x={190} y={184} k="off" /><Guy x={240} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'rope' && <><D k="go" w={7} d="M140 150H270M140 184V136M270 184V136" /><Guy x={320} y={184} /></>}
        {(s === 'ready' || s === 'hang' || s === 'lock' || s === 'end') && <><D k="sheet" w={6} d="M40 184V40H200V184Z" /><D w={6} d="M120 40V184" /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'hang' && <><D k="sel" w={7} d="M126 176V50H194V176Z" /><D k="go" w={7} d="M160 140V80M144 96L160 80L176 96" /><Guy x={260} y={184} /></>}
        {s === 'lock' && <><D k="sel" w={7} d="M126 176V50H194V176Z" /><Dot x={180} y={62} r={9} k="go" w={7} /><T x={340} y={100}>?</T></>}
        {s === 'fell' && <><D k="sheet" w={6} d="M40 184V40H100V184Z" /><D k="bad" w={7} d="M140 184L190 130L204 144L158 184Z" /><D k="bad" w={7} d="M150 50V104M134 88L150 104L166 88" /><T x={340} y={100}>?</T></>}
        {s === 'rest' && <><D k="sheet" w={6} d="M40 184V40H200V184Z" /><D w={6} d="M120 40V184" /><Cross x={310} y={90} /></>}
        {s === 'end' && <><D k="sel" w={7} d="M126 176V50H194V176Z" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'high' && <><Btn onClick={() => go({ step: 'tie' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [], came: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'tie' && <><Btn main onClick={() => go({ step: 'below' })}>걸었어요</Btn><Btn onClick={() => go({ step: 'stop' })}>걸 데가 없어요</Btn><Btn onClick={() => go({ step: 'high' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'stop' && <><Btn main onClick={() => go({ step: 'tie' })}>걸 데가 생겼어요</Btn><Btn onClick={() => go({ step: 'tie' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'below' && <><Btn onClick={() => go({ step: 'rope' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [], came: s })}>아니에요</Btn><Btn onClick={() => go({ step: 'tie' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'rope' && <><Btn main onClick={() => go({ step: 'ready', on: [], came: s })}>줄을 쳤어요</Btn><Btn onClick={() => go({ step: 'below' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'hang', again: false })}>창짝 들기</Btn><Btn onClick={() => go({ step: v.came })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>창짝이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'hang' && <><Btn main onClick={() => go({ step: 'lock' })}>끼웠어요</Btn><Btn onClick={() => go({ step: v.again ? 'lock' : 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>창짝이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'lock' && <><Btn onClick={() => go({ step: 'hang', again: true })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>창짝이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'fell' && <><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다시 봤어요. 처음부터 하기</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'rest' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.before === 'fell' ? 'fell' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.before === 'fell' ? 'fell' : 'rest', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 창짝</Btn><Btn onClick={() => go({ step: 'lock' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'fell', prev: s })}>창짝이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>사람이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 유리가 박혔을 때 ── */

const STU = ['유리가 안 눌리게 양옆에 만 천을 댔어요', '붕대를 유리 위가 아니라 둘레에 감았어요', '반지와 시계를 뺐어요', '다른 분이 운전해요'];

/** 박힌 유리는 빼지 않고 양옆을 누른다. 눈, 목, 가슴, 배면 바로 전화한다. */
export function ShardStuck({ thumb = false, number = '119', checks: own = STU }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'ask' | 'hold' | 'pack' | 'go' | 'after' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; before: Step; again: boolean; bled: boolean; sent: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'ask', back: 'ask', before: 'ask', again: false, bled: false, sent: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ hold: { step: 'hold' }, pack1: { step: 'pack', on: own.slice(0, 2) }, set1: { step: 'pack', on: own.slice(0, 4) }, go: { step: 'go' }, after: { step: 'after' }, bleed: { step: 'bleed', back: 'hold', bled: true }, hosp: { step: 'hosp', back: 'hold' }, still: { step: 'still', on: [`${number}에 전화했어요`], before: 'ask' }, press: { step: 'press', before: 'ask' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { ask: '눈, 목, 가슴, 배에 박혔나요?', hold: '유리의 양옆을 눌러요', pack: left > 0 ? '병원에 가기 전에 해요' : '가도 돼요', go: '지금 응급실로 가요', after: '아직 찌르거나 붓거나 저린가요?', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '어떻게 다쳤는지 적어요' }[s];
  const sub = { ask: '빼지 않아요', hold: '유리 위는 누르지 않아요. 다친 데를 높이 들어요', pack: left > 0 ? `${left}가지 남았어요` : '다친 분이 운전하지 않아요', go: '유리가 박혔다고 말해요. 저리면 그것도 말해요', after: '작은 조각이 남아 있을 수 있어요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '유리를 그대로 두고 움직이지 않게 해요. 눈이면 누르지 않아요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '내일 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ hold: '양옆을 누름', pack1: '받치는 중', set1: '다 받침', go: '병원으로', after: '집에서 다시 보기', bleed: '유리가 빠짐', hosp: '피가 멈춤', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="유리가 박힘" say={say} sub={sub} big={s === 'ask' || s === 'hold' || s === 'go' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ ask: '몸에 유리 조각이 박혀 있음', hold: '팔에 박힌 유리의 양옆을 누르는 중', pack: `유리 양옆에 댄 천. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, go: '두 분이 병원으로 가는 중', after: '붕대를 감은 팔', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '팔을 치료받음' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'go' && <D w={6} d="M10 184H410" />}
        {s === 'ask' && <><Guy x={130} y={184} k="off" /><D k="bad" w={7} d="M140 118L176 92L150 134Z" /><T x={340} y={100}>?</T></>}
        {(s === 'hold' || s === 'pack') && <><D k="sheet" w={6} d="M40 92H210V136H40Z" /><D k="bad" w={7} d="M118 92L136 40L156 92Z" /></>}
        {s === 'hold' && <D k="go" w={8} d="M84 40V84M70 70L84 84L98 70M190 40V84M176 70L190 84L204 70" />}
        {s === 'pack' && <><D k="go" w={7} d="M96 84V144M178 84V144" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'go' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'after' && <><D k="sheet" w={6} d="M40 92H210V136H40Z" /><D k="go" w={7} d="M110 92V136M164 92V136M110 114H164" /><T x={340} y={100}>?</T></>}
        {s === 'end' && <><D k="sheet" w={6} d="M40 92H210V136H40Z" /><D k="go" w={7} d="M110 92V136M164 92V136M110 114H164" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'hold' })}>아니에요</Btn><Btn onClick={() => go({ step: 'bleed', back: s, bled: true })}>유리가 빠졌어요</Btn></>}
      {s === 'hold' && <><Btn main onClick={() => go({ step: 'pack', on: [] })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s, bled: true })}>유리가 빠졌어요</Btn></>}
      {s === 'pack' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'go', again: false })}>병원으로 가기</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'hold' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s, bled: true })}>유리가 빠졌어요</Btn></>}
      {s === 'go' && <><Btn main onClick={() => go({ step: 'after', again: false, bled: false, sent: false })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.again ? 'after' : 'pack', again: false })}>잘못 눌렀어요</Btn></>}
      {s === 'after' && <><Btn onClick={() => go({ step: 'go', again: true })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'end' })}>아니에요</Btn><Btn onClick={() => go({ step: v.sent ? 'still' : v.bled ? 'hosp' : 'go' })}>잘못 눌렀어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'after', sent: false })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'after', faint: false, on: [], sent: true })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'after', faint: false, on: [], sent: true })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다른 상처 보기</Btn><Btn onClick={() => go({ step: 'after' })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

/* ── 깨진 유리 치우기 ── */

const SWE = ['두꺼운 장갑과 단단한 신발을 했어요', '보안경을 썼어요', '얇은 봉투 말고 단단한 상자를 가져왔어요', '선풍기를 껐어요'];

/** 사람부터 비키게 하고 매달린 조각을 위에서부터 뗀다. 마지막에 불빛을 비춰 남은 것을 찾는다. */
export function ShardSweep({ thumb = false, number = '119', checks: own = SWE }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'near' | 'away' | 'hang' | 'upper' | 'ready' | 'sweep' | 'shine' | 'pack' | 'eye' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; before: Step; again: boolean; faint: boolean; on: string[] };
  const start: V = { step: 'near', back: 'near', before: 'near', again: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ away: { step: 'away' }, hang: { step: 'hang' }, upper: { step: 'upper' }, ready1: { step: 'ready', on: own.slice(0, 2) }, set1: { step: 'ready', on: own.slice(0, 4) }, sweep: { step: 'sweep' }, shine: { step: 'shine' }, pack: { step: 'pack' }, eye: { step: 'eye', back: 'sweep' }, bleed: { step: 'bleed', back: 'sweep' }, hosp: { step: 'hosp', back: 'sweep' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'sweep', before: 'bleed' }, press: { step: 'press', back: 'sweep', before: 'bleed' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { near: '아이, 동물, 맨발인 분이 가까이 있나요?', away: '비키게 하고 문을 닫아요', hang: '틀에 남은 유리가 있나요?', upper: '위에서부터 떼어 내요', ready: left > 0 ? '조각을 만지기 전에 봐요' : '치워도 돼요', sweep: '큰 조각부터 줍고 쓸어요', shine: '바닥에 불빛을 비스듬히 비춰요. 반짝이나요?', pack: '상자를 닫고 적어 둬요', eye: '빼지 말고 지금 안과에 가요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '장갑과 신발 바닥을 봐요' }[s];
  const sub = { near: '작은 조각은 멀리 튀어요', away: '아이는 안아서 옮겨요', hang: '몸을 숙이기 전에 위를 봐요', upper: '아래가 아니라 옆에 서요', ready: left > 0 ? `${left}가지 남았어요` : '가장자리부터 안쪽으로 치워요', sweep: '작게 하려고 밟지 않아요', shine: '물건 아래와 옆방도 봐요', pack: '“깨진 유리”라고 적어요. 어디에 버리는지 구청에 물어봐요', eye: '비비거나 세게 씻지 않아요. 누르지 않게 가려요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '안에서 털지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ away: '비키게 하기', hang: '남은 조각 보기', upper: '위에서부터 떼기', ready1: '챙기는 중', set1: '모두 챙김', sweep: '쓰는 중', shine: '불빛 비추기', pack: '담는 중', eye: '눈에 들어감', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="깨진 유리 치우기" say={say} sub={sub} big={s === 'away' || s === 'upper' || s === 'eye' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ near: '깨진 유리와 가까이 있는 분', away: '유리에서 멀어지는 분', hang: '틀에 유리 조각이 매달려 있음', upper: '위쪽 조각부터 떼는 중', ready: `바닥의 깨진 유리. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, sweep: '빗자루와 깨진 유리', shine: '바닥을 비추는 불빛', pack: '단단한 상자에 담은 조각', eye: '눈에 유리 조각이 박혀 있음', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '적어 붙인 닫힌 상자' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && s !== 'eye' && <D w={6} d="M10 184H410" />}
        {(s === 'near' || s === 'away' || s === 'ready' || s === 'sweep') && <D k="bad" w={6} d="M40 184L62 150L84 184ZM100 184L112 140L142 184ZM160 184L190 160L200 184Z" />}
        {s === 'near' && <><Guy x={260} y={184} k="off" /><T x={340} y={100}>?</T></>}
        {s === 'away' && <><Guy x={270} y={184} k="off" /><D k="go" w={7} d="M300 92H380M362 74L380 92L362 110" /></>}
        {(s === 'hang' || s === 'upper') && <><D k="sheet" w={6} d="M50 184V40H190V184Z" /><D k="bad" w={7} d="M56 46H100L78 96ZM120 46H184V110Z" /></>}
        {s === 'hang' && <T x={340} y={100}>?</T>}
        {s === 'upper' && <><D k="go" w={7} d="M226 50V120M210 104L226 120L242 104" /><Guy x={300} y={184} /></>}
        {s === 'ready' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'sweep' && <D k="sel" w={7} d="M270 60L226 160M206 184L214 156L240 166L236 184Z" />}
        {s === 'shine' && <><D k="sel" w={7} d="M300 160H350V180H300Z" /><D k="go" w={6} d="M290 164L90 150M290 176L90 180" /><D k="bad" w={6} d="M110 176L118 162L128 176Z" /><T x={340} y={90}>?</T></>}
        {s === 'pack' && <><D k="sel" w={7} d="M60 184V100H200V184Z" /><D w={6} d="M60 100L44 80M200 100L216 80" /><D k="bad" w={6} d="M90 100L106 66L122 100ZM136 100L150 78L168 100Z" /><D k="go" w={6} d="M96 140H164" /></>}
        {s === 'eye' && <><D w={6} d="M10 184H410" /><Dot x={110} y={90} r={56} k="sheet" w={6} /><D w={6} d="M66 90Q94 62 122 90Q94 118 66 90Z" /><D k="bad" w={8} d="M94 90L40 60" /><Guy x={290} y={184} /></>}
        {s === 'end' && <><D k="sel" w={7} d="M60 184V100H200V184Z" /><D k="go" w={6} d="M96 140H164" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'near' && <><Btn onClick={() => go({ step: 'away' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'hang' })}>아니에요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'away' && <><Btn main onClick={() => go({ step: 'near' })}>이제 아무도 없어요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'hang' && <><Btn onClick={() => go({ step: 'upper' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ready', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'near' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'upper' && <><Btn main onClick={() => go({ step: 'hang' })}>다 뗐어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'hang' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'ready' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'sweep', again: false })}>치우기 시작</Btn><Btn onClick={() => go({ step: 'hang' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'sweep' && <><Btn main onClick={() => go({ step: 'shine' })}>다 쓸었어요</Btn><Btn onClick={() => go({ step: v.again ? 'shine' : 'ready' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'shine' && <><Btn onClick={() => go({ step: 'sweep', again: true })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'pack' })}>아니에요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'pack' && <><Btn main onClick={() => go({ step: 'end' })}>닫고 적었어요</Btn><Btn onClick={() => go({ step: 'shine' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'eye' && <><Btn main onClick={() => go({ step: v.back })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'near' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'near', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'near', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다른 데 치우기</Btn><Btn onClick={() => go({ step: 'pack' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'eye', back: s })}>눈에 들어갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

/* ── 유리 사이 김 ── */

const FOG = ['가로와 세로를 쟀어요', '유리 두 장과 그 사이 두께를 쟀어요', '강화유리 표시가 있는지 봤어요', '언제 달았는지와 보증을 물었어요'];

/** 김이 유리 사이인지 방 안쪽인지 밖인지 나눈다. 유리 사이면 유리만 바꿀 수 있는지 본다. */
export function FogPane({ thumb = false, most = 7, number = '119', checks: own = FOG }: P & { /** 바람을 통하게 한 뒤 다시 볼 때까지의 날 */ most?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'mid' | 'unit' | 'size' | 'room' | 'clear' | 'air' | 'leak' | 'crack' | 'bleed' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; days: number; cracked: boolean; again: boolean; back: Step; prev: Step; before: Step; faint: boolean; on: string[] };
  const start: V = { step: 'mid', days: 0, cracked: false, again: false, back: 'mid', prev: 'mid', before: 'mid', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ unit: { step: 'unit' }, size1: { step: 'size', on: own.slice(0, 2) }, set1: { step: 'size', on: own.slice(0, 4) }, room: { step: 'room' }, clear: { step: 'clear' }, air: { step: 'air', days: 2 }, due: { step: 'air', days: 7 }, leak: { step: 'leak' }, crack: { step: 'crack', prev: 'mid' }, bleed: { step: 'bleed', back: 'crack' }, hosp: { step: 'hosp', back: 'crack' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'crack', before: 'bleed' }, press: { step: 'press', back: 'crack', before: 'bleed' }, end: { step: 'end', prev: 'clear' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { mid: '양쪽을 닦아도 그대로인가요?', unit: '유리 사이에 김이 들어갔어요', size: left > 0 ? '주문하기 전에 재요' : '주문해도 돼요', room: '방 안쪽에 물이 맺혔나요?', clear: '밖에 맺힌 물은 따뜻해지면 없어져요', air: v.days >= most ? '이제 말랐나요?' : '날마다 바람을 통하게 하고 닦아요', leak: '물이 어디서 들어오는지 봐요', crack: '안쪽에서 테이프를 붙이고 비키게 해요', bleed: '피 나는 데를 세게 눌러요', hosp: '오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '무엇을 봤는지 적어요' }[s];
  const sub = { mid: '안과 밖을 마른 천으로 닦아요. 밖은 손이 닿을 때만 닦아요', unit: '닦아서는 안 없어져요. 유리만 바꿀 수 있는지 봐요', size: left > 0 ? `${left}가지 남았어요` : '유리만 바꾸는 값과 창을 바꾸는 값을 함께 말해요', room: '안에서 손가락으로 닦아 봐요', clear: '이것 때문에 바꿀 것은 없어요', air: v.days >= most ? '구석과 커튼 뒤에 곰팡이가 있는지 봐요' : '요리할 때 환풍기를 켜고 빨래는 다른 데서 말려요', leak: '아래 물구멍과 창틀 둘레를 봐요', crack: '누르거나 창을 열지 않아요', bleed: '박힌 유리는 빼지 않고 양옆을 눌러요. 머리를 맞았으면 바로 전화해요', hosp: '저리거나 손가락이 안 구부러지면 바로 가요', still: '계속 누르고 높이 들어요. 유리에 다쳤다고 말해요', press: `세고 빠르게 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다시 생기면 전화할 번호를 남겨요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ unit: '유리 사이의 김', size1: '재는 중', set1: '다 잼', room: '어느 쪽인지', clear: '밖에 맺힘', air: '바람 통하기', due: '다시 보기', leak: '물이 새는지', crack: '금이 감', bleed: '베임', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="김이 서린 창" say={say} sub={sub} big={s === 'leak' || s === 'crack' || s === 'bleed' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ mid: '유리 두 장 사이의 물방울', unit: '유리 두 장 사이에 김이 서림', size: `두 장의 유리를 재는 중. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, room: '유리 안쪽에 맺힌 물방울', clear: '유리 바깥의 물방울과 해', air: `창으로 바람이 통함. ${most}일 가운데 ${v.days}일`, leak: '창틀 아래에 물이 고임', crack: '금이 가서 테이프를 붙인 유리', bleed: '손을 천으로 누르는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '창을 다 봄' }[s]}
      pic={<>{s !== 'still' && s !== 'press' && s !== 'hosp' && <D w={6} d="M10 184H410" />}
        {(s === 'mid' || s === 'unit' || s === 'size') && <><D k="sheet" w={6} d="M60 184V46H84V184ZM124 184V46H148V184Z" /><D w={6} d="M60 46H148M60 184H148" /></>}
        {(s === 'mid' || s === 'unit') && <><Dot x={104} y={84} r={7} k="soft" w={6} /><Dot x={104} y={112} r={7} k="soft" w={6} /><Dot x={104} y={140} r={7} k="soft" w={6} /></>}
        {s === 'mid' && <T x={340} y={100}>?</T>}
        {s === 'unit' && <><D k="go" w={7} d="M190 112H230M212 94L190 112L212 130" /><Guy x={290} y={184} /></>}
        {s === 'size' && <><D k="go" w={7} d="M60 30H148M60 20V40M148 20V40" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {(s === 'room' || s === 'clear') && <><D k="sheet" w={6} d="M60 184V46H84V184ZM124 184V46H148V184Z" /><D w={6} d="M60 46H148M60 184H148" /></>}
        {s === 'room' && <><D k="go" w={6} d="M176 70Q166 84 176 90Q186 84 176 70ZM190 110Q180 124 190 130Q200 124 190 110Z" /><T x={340} y={100}>?</T></>}
        {s === 'clear' && <><D k="go" w={6} d="M36 70Q26 84 36 90Q46 84 36 70ZM30 120Q20 134 30 140Q40 134 30 120Z" /><Dot x={240} y={60} r={18} k="go" w={7} /><Guy x={310} y={184} /></>}
        {s === 'air' && <><D k="sheet" w={6} d="M40 184V50H150V184Z" /><D k="go" w={7} d="M110 90H210M194 74L210 90L194 106M110 130H210M194 114L210 130L194 146" /><Bar x={290} end={400} y={124} part={v.days / most} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.days} / ${most}일`}</T></>}
        {s === 'leak' && <><D k="sheet" w={6} d="M40 184V40H200V184Z" /><D w={6} d="M120 40V184" /><D k="bad" w={7} d="M70 184Q100 160 130 176Q160 190 196 168" /><Guy x={290} y={184} /></>}
        {s === 'crack' && <><D k="sheet" w={6} d="M70 184V50H190V184Z" /><D k="bad" w={7} d="M84 60L120 104L104 132L150 176" /><D k="go" w={7} d="M96 90L146 120M84 130L132 158" /><Guy x={290} y={184} /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M40 184V40H200V184Z" /><D w={6} d="M120 40V184" /><Done x={312} y={96} /></>}
        {s === 'bleed' && <><Guy x={130} y={184} k="off" /><D k="bad" w={8} d="M152 118V92" /><D k="go" w={9} d="M140 92H168" /><Guy x={220} y={184} /><D k="go" w={7} d="M276 130V62M258 82L276 60L294 82" /></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}</>}>
      {s === 'mid' && <><Btn onClick={() => go({ step: 'unit' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'room' })}>아니에요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>유리에 금이 갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'unit' && <><Btn main onClick={() => go({ step: 'size', on: [], cracked: false })}>새 유리 재기</Btn><Btn onClick={() => go({ step: 'mid' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>유리에 금이 갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'size' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end', prev: s })}>주문했어요</Btn><Btn onClick={() => go({ step: v.cracked ? 'crack' : 'unit' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'room' && <><Btn onClick={() => go({ step: 'air', days: 0, again: false })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'clear' })}>아니에요</Btn><Btn onClick={() => go({ step: 'mid' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>유리에 금이 갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'end', prev: s })}>손님에게 말했어요</Btn><Btn onClick={() => go({ step: 'room' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>유리에 금이 갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'air' && <><Count name="지난 날" n={v.days} max={most * 3} step={1} unit="일" thumb={thumb} onSet={(days) => go({ days }, false)} /><Btn main off={v.days < most} onClick={() => go({ step: 'end', prev: s })}>말랐어요</Btn><Btn onClick={() => go({ step: 'leak', again: false })}>젖거나 곰팡이가 있거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.again ? 'leak' : 'room', again: false })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>유리에 금이 갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'leak' && <><Btn main onClick={() => go({ step: 'air', days: 0, again: true })}>고쳤어요. 다시 지켜보기</Btn><Btn onClick={() => go({ step: 'air' })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'crack', prev: s })}>유리에 금이 갔어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'crack' && <><Btn main onClick={() => go({ step: 'size', on: [], cracked: true })}>붙였어요. 새 유리 재기</Btn><Btn onClick={() => go({ step: v.prev, cracked: false })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
      {s === 'bleed' && <><Btn main onClick={() => go({ step: 'hosp' })}>피가 멈췄어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: v.back === 'crack' ? 'crack' : v.cracked ? 'size' : 'mid' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', before: s, on: [] })}>안 멈추거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'bleed' })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: v.back === 'crack' ? 'crack' : v.cracked ? 'size' : 'mid', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.before, on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.back === 'crack' ? 'crack' : v.cracked ? 'size' : 'mid', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 창</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'bleed', back: s })}>베였거나 맞았어요</Btn></>}
    </Page>
  );
}

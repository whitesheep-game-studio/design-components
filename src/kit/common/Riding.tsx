import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 승마장 여덟 종(WSDS 1.88.0). 말과 탄 분을 돌보는 직원이 장갑을 끼고 마당에서 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 누가 다쳤다는 단추는 늘 둔다.
 * 시간·횟수·맥박과 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 오른쪽을 보는 말. 몸의 가운데가 x다. 기분이 나쁘면 귀를 눕힌다. */
const Horse = ({ x, k = 'sheet', flat }: { x: number; k?: K; flat?: boolean }) => <g transform={`translate(${x} 184)`}><D k={k} w={5} d="M-60 -92Q-56 -106 -36 -106H22Q42 -110 60 -146L78 -154L112 -130L104 -112L82 -118Q74 -84 52 -62H-46Q-62 -66 -60 -92Z" /><D w={6} d="M-46 -62V0M-28 -62V0M28 -62V0M46 -62V0" /><D w={6} d="M-60 -92Q-78 -80 -72 -44" /><D w={5} d={flat ? 'M70 -150L46 -156L64 -140' : 'M70 -150L74 -170L84 -152'} /><Dot x={88} y={-134} r={4} k="ink" /></g>;
/** 말 위의 안장. 뱃대끈의 색이 k다. */
const Saddle = ({ x, k = 'line' }: { x: number; k?: K }) => <g transform={`translate(${x} 184)`}><D k="sel" w={5} d="M-22 -106Q-2 -96 20 -107L15 -80H-17Z" /><D k={k} w={9} d="M0 -80V-62" /></g>;
/** 말에 앉은 분 */
const Rider = ({ x }: { x: number }) => <g transform={`translate(${x} 184)`}><Dot x={0} y={-166} r={11} k="sel" w={5} /><D k="sel" w={5} d="M-12 -150H12L8 -106H-8Z" /><D w={6} d="M0 -106L8 -64" /></g>;
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 안전모 맞추기 ── */

const HLM = ['앞이 눈썹 위 2~3cm까지 내려와요', '옆 끈이 귀 아래에서 만나요', '턱끈에 손가락이 한두 개만 들어가요', '흔들어도 돌아가지 않아요', '굽이 있는 신을 신었어요'];

/** 부딪혔거나 모르는 안전모는 쓰지 않는다. 크기를 바꾸면 처음부터 다시 묻는다. */
export function HelmetFit({ thumb = false, checks = HLM }: P & { checks?: string[] } = {}) {
  type Step = 'hit' | 'no' | 'fit' | 'loose' | 'ok';
  type V = { step: Step; on: string[] };
  const start: V = { step: 'hit', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ no: { step: 'no' }, fit: { step: 'fit', on: checks.slice(0, 2) }, full: { step: 'fit', on: checks.slice(0, 5) }, loose: { step: 'loose' }, ok: { step: 'ok' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { hit: '이 안전모가 세게 부딪힌 적이 있나요?', no: '이 안전모는 쓰지 않아요', fit: left > 0 ? '턱끈을 채우고 하나씩 봐요' : '모두 봤어요', loose: '크기가 다른 안전모로 바꿔요', ok: '이제 말에게 가요' }[s];
  const sub = { hit: '금이 안 보여도 속이 눌렸을 수 있어요', no: '다른 분이 쓰지 않게 표시해 따로 둬요', fit: left > 0 ? `볼 것이 ${left}가지 남았어요` : '아픈 데가 없는지도 여쭤요', loose: '안에 모자를 덧쓰거나 끈만 세게 조이지 않아요', ok: '타지 않고 곁에 있을 때에도 벗지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ no: '부딪힌 안전모', fit: '맞추는 중', full: '모두 봄', loose: '안 맞음', ok: '맞게 씀' }} off="본 것은 이 기기에 남아 있어요." over="말에게 가기 전" say={say} sub={sub} big={s === 'no' || s === 'loose'} h={196}
      label={{ hit: '안전모. 부딪힌 적이 있는지 묻는 중', no: '쓰지 않는 안전모', fit: `안전모를 쓴 분. 본 것 ${checks.length - left}가지, 남은 것 ${left}가지`, loose: '머리에 안 맞는 안전모', ok: '안전모를 맞게 쓴 분' }[s]}
      pic={<>{(s === 'hit' || s === 'no') && <><D w={6} d="M10 184H410" /><D k={s === 'no' ? 'off' : 'sheet'} w={6} d="M70 118Q72 40 150 38Q228 40 230 118Z" /><D k="body" w={5} d="M226 100H274Q280 118 262 120H226Z" /><D w={5} d="M92 120Q100 168 150 170Q198 168 208 120" /></>}
        {(s === 'fit' || s === 'loose' || s === 'ok') && <><D k="sheet" w={6} d="M84 118V138Q86 178 150 180Q214 178 216 138V118Z" /><D k={s === 'loose' ? 'off' : 'sel'} w={6} d="M70 118Q72 40 150 38Q228 40 230 118Z" /><D k="body" w={5} d="M226 100H274Q280 118 262 120H226Z" /><D w={5} d="M92 120Q100 168 150 170Q198 168 208 120" /></>}
        {s === 'hit' && <T x={330} y={100}>?</T>}
        {(s === 'no' || s === 'loose') && <Cross x={336} y={98} />}
        {s === 'fit' && <Marks all={checks.map((c) => v.on.includes(c))} y={28} by={34} />}
        {s === 'ok' && <Done x={312} y={96} />}</>}>
      {s === 'hit' && <><Btn onClick={() => go({ step: 'fit', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'no' })}>그렇거나 모르겠어요</Btn></>}
      {s === 'no' && <Btn main onClick={() => go({ step: 'hit' })}>다른 안전모 보기</Btn>}
      {s === 'fit' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'ok' })}>다 맞아요</Btn><Btn onClick={() => go({ step: 'loose' })}>헐겁거나 꽉 끼어요</Btn><Btn onClick={() => go({ step: 'hit' })}>잘못 봤어요</Btn></>}
      {s === 'loose' && <Btn main onClick={() => go({ step: 'hit' })}>다른 안전모 보기</Btn>}
      {s === 'ok' && <><Btn main onClick={() => go(start)}>다음 분 보기</Btn><Btn onClick={() => go({ step: 'fit', on: [] })}>벗었다가 다시 썼어요</Btn></>}
    </Page>
  );
}

/* ── 말 기분 보기 ── */

/** 귀를 눕히면 물러난다. 정한 횟수만큼 싫어하면 오늘은 쉬게 한다. */
export function HorseMood({ thumb = false, most = 2, number = '119' }: P & { /** 쉬게 하기 전에 다시 볼 횟수 */ most?: number; number?: string } = {}) {
  type Step = 'look' | 'talk' | 'near' | 'ok' | 'back' | 'rest' | 'sick' | 'hurt';
  type V = { step: Step; seen: number; harmed: boolean; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'look', seen: 0, harmed: false, prev: 'look' };
  const desk = useDesk<V>(() => start, at<V>({ talk: { step: 'talk' }, near: { step: 'near' }, ok: { step: 'ok' }, back: { step: 'back', seen: 1 }, rest: { step: 'rest', seen: 2 }, sick: { step: 'sick' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const say = { look: '귀가 어디로 향했나요?', talk: '말을 걸며 어깨 쪽으로 가요', near: '줄을 접어서 잡아요', ok: '수업에 데려가요', back: '물러나서 혼자 둬요', rest: '이 말은 오늘 수업을 쉬어요', sick: '수업에서 빼고 수의사에게 전화해요', hurt: '말을 떼어 놓고 다친 분을 봐요' }[s];
  const sub = { look: '옆에서 몇 걸음 떨어져서 봐요', talk: '바로 뒤와 코앞은 말이 잘 못 봐요', near: '손에 감지 않아야 말이 뛸 때 놓을 수 있어요', ok: '가는 동안에도 귀를 봐요', back: '나무라거나 쫓지 않아요. 조금 뒤에 다시 봐요', rest: '돌보는 분과 까닭을 찾아봐요. 안장이 아플 수도 있어요', sick: '배앓이일 수 있어요. 먹이를 치워요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ talk: '다가가는 중', near: '줄 잡기', ok: '수업에 감', back: '귀를 눕힘', rest: '오늘 쉼', sick: '배가 아파 보임', hurt: '누가 다침' }} off="전화는 인터넷이 없어도 돼요." over="말에게 다가가기 전" say={say} sub={sub} big={s === 'back' || s === 'rest' || s === 'sick' || s === 'hurt'} h={196}
      label={{ look: '옆에서 본 말. 귀를 보는 중', talk: '말의 어깨 쪽으로 가는 중', near: '어깨 옆에서 줄을 잡은 분', ok: '줄을 잡고 데려가는 말', back: `귀를 눕힌 말. 본 것 ${v.seen}번`, rest: '오늘 쉬는 말', sick: '배가 아파 보이는 말', hurt: '다친 분이 바닥에 있고 말을 떼어 놓는 중' }[s]}
      pic={<>{s !== 'hurt' && <D w={6} d="M10 184H410" />}
        {(s === 'look' || s === 'talk' || s === 'near' || s === 'ok') && <Horse x={130} />}
        {s === 'back' && <><Horse x={130} k="off" flat /><Guy x={372} y={184} /><D k="go" w={7} d="M282 112H326M308 94L328 112L308 130" /></>}
        {s === 'rest' && <><D w={6} d="M14 184V16H262V184" /><Horse x={122} k="body" /></>}
        {s === 'sick' && <><Horse x={130} k="off" /><D k="bad" w={6} d="M104 132Q128 148 154 132" /><D k="off" w={6} d={phone(312, 46, 66, 120, 12)} /></>}
        {s === 'look' && <T x={330} y={100}>?</T>}
        {s === 'talk' && <><Guy x={346} y={184} /><D k="go" w={7} d="M310 112H262M280 94L260 112L280 130" /></>}
        {(s === 'near' || s === 'ok') && <><Guy x={276} y={184} /><D w={5} d="M240 62Q246 110 264 132" /></>}
        {s === 'ok' && <Done x={312} y={76} />}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'talk' })}>앞이나 옆이에요</Btn><Btn onClick={() => go({ step: v.seen + 1 >= most ? 'rest' : 'back', seen: v.seen + 1 })}>뒤로 눕혔거나 엉덩이를 돌려요</Btn><Btn onClick={() => go({ step: 'sick' })}>땀을 흘리거나 자꾸 배를 돌아봐요</Btn></>}
      {s === 'talk' && <><Btn onClick={() => go({ step: 'near' })}>가만히 있어요</Btn><Btn onClick={() => go({ step: v.seen + 1 >= most ? 'rest' : 'back', seen: v.seen + 1 })}>놀라거나 물러나요</Btn></>}
      {s === 'near' && <Btn main onClick={() => go({ step: 'ok' })}>잡았어요</Btn>}
      {s === 'ok' && <><Btn main onClick={() => go(start)}>다음 말 보기</Btn><Btn onClick={() => go({ step: v.seen + 1 >= most ? 'rest' : 'back', seen: v.seen + 1 })}>말의 기분이 바뀌었어요</Btn></>}
      {s === 'back' && <><Btn main onClick={() => go({ step: 'look' })}>다시 볼게요</Btn><Btn onClick={() => go({ step: 'look', seen: v.seen - 1 })}>잘못 봤어요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go(start)}>다음 말 보기</Btn>{v.seen > 0 && !v.harmed && <Btn onClick={() => go({ step: 'look', seen: v.seen - 1 })}>잘못 봤어요</Btn>}</>}
      {s === 'sick' && <><Btn main onClick={() => go(start)}>다음 말 보기</Btn>{!v.harmed && <Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn>}</>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev === 'sick' ? 'sick' : 'rest', harmed: true })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 뱃대끈 다시 조이기 ── */

/** 타기 전에 두 번, 탄 다음 한 번 본다. 조이면 다시 만져 보고, 끈을 바꾸면 처음부터 본다. */
export function GirthCheck({ thumb = false, most = 5, number = '119' }: P & { /** 타고 걸을 시간(분) */ most?: number; number?: string } = {}) {
  type Step = 'first' | 'walk' | 'second' | 'ride' | 'third' | 'done' | 'tight' | 'worn' | 'slip' | 'hurt';
  type V = { step: Step; seen: number; minutes: number; back: Step; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'first', seen: 0, minutes: 0, back: 'first', prev: 'first' };
  const desk = useDesk<V>(() => start, at<V>({ walk: { step: 'walk', seen: 1 }, second: { step: 'second', seen: 1 }, ride: { step: 'ride', seen: 2, minutes: 2 }, due: { step: 'ride', seen: 2, minutes: 5 }, third: { step: 'third', seen: 2 }, done: { step: 'done', seen: 3 }, tight: { step: 'tight' }, worn: { step: 'worn' }, slip: { step: 'slip', back: 'third' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const say = { first: '뱃대끈 아래에 손가락을 넣어 봐요', walk: '몇 걸음 끌고 걸어요', second: '손가락을 다시 넣어 봐요', ride: v.minutes >= most ? '이제 세 번째로 볼 차례예요' : '태우고 천천히 걸어요', third: '멈추고 한 번 더 넣어 봐요', done: '세 번 다 봤어요', tight: '한 칸만 조여요', worn: '이 끈은 쓰지 않아요', slip: '말을 세우고 탄 분을 내려요', hurt: '말을 떼어 놓고 다친 분을 봐요' }[s];
  const sub = { first: '타기 전에 두 번, 탄 다음 한 번 봐요', walk: '걸으면 부풀렸던 배가 돌아와요', second: '배를 부풀렸던 말은 이제 헐거워졌을 수 있어요', ride: v.minutes >= most ? '말을 세운 다음 봐요' : '세 번째로 볼 때까지 뛰지 않아요', third: '탄 분은 두 발을 발걸이에 그대로 둬요', done: '수업 중에도 안장이 기울면 멈춰요', tight: '한꺼번에 세게 당기지 않아요. 그다음 손가락을 다시 넣어요', worn: '탄 분이 있으면 먼저 내려요. 다른 끈으로 바꾸고 처음부터 봐요', slip: '한 분은 말 머리를, 한 분은 탄 분을 잡아요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ walk: '걷는 중', second: '두 번째 보기', ride: '타고 걷는 중', due: '세 번째 볼 때', third: '세 번째 보기', done: '다 봄', tight: '헐거움', worn: '끈이 해짐', slip: '안장이 돌아감', hurt: '누가 다침' }} off="본 것은 이 기기에 남아 있어요." over="안장의 뱃대끈" say={say} sub={sub} big={s === 'worn' || s === 'slip' || s === 'hurt'} h={196}
      label={{ first: `뱃대끈 아래에 손가락을 넣는 중. 세 번 중 ${v.seen}번 봄`, walk: '안장을 얹은 말을 끌고 걷는 중', second: `뱃대끈 아래에 손가락을 넣는 중. 세 번 중 ${v.seen}번 봄`, ride: `타고 천천히 걷는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, third: `뱃대끈 아래에 손가락을 넣는 중. 세 번 중 ${v.seen}번 봄`, done: '세 번 본 뱃대끈', tight: '헐거운 뱃대끈', worn: '해진 뱃대끈', slip: '안장이 말의 옆으로 돌아감', hurt: '다친 분이 바닥에 있고 말을 떼어 놓는 중' }[s]}
      pic={<>{s !== 'hurt' && <><D w={6} d="M10 184H410" /><Horse x={130} /></>}
        {s !== 'hurt' && s !== 'worn' && s !== 'slip' && <Saddle x={130} k={s === 'done' || s === 'first' || s === 'second' || s === 'third' || s === 'walk' || s === 'ride' ? 'line' : 'bad'} />}
        {s === 'worn' && <><D k="off" w={5} d="M108 78Q130 88 152 76L148 102H112Z" /><D k="bad" w={7} d="M130 102L122 110L138 116L130 124" /></>}
        {s === 'slip' && <><D k="off" w={5} d="M104 136L142 130L150 164L112 170Z" /><Cross x={336} y={98} /></>}
        {(s === 'first' || s === 'second' || s === 'third' || s === 'done') && <Marks all={Array.from({ length: 3 }, (_, i) => i < v.seen)} y={50} by={48} />}
        {(s === 'first' || s === 'second' || s === 'third') && <><Dot x={130} y={126} r={26} k="soft" dash w={5} /><D k="go" w={7} d="M118 178V146M142 178V146" /></>}
        {s === 'walk' && <><Guy x={276} y={184} /><D w={5} d="M240 62Q246 110 264 132" /><D k="go" w={7} d="M312 112H380M362 94L382 112L362 130" /></>}
        {(s === 'ride' || s === 'third') && <Rider x={130} />}
        {s === 'ride' && <><Bar x={276} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={338} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'tight' && <D k="go" w={7} d="M336 140V60M316 80L336 58L356 80" />}
        {s === 'worn' && <Cross x={336} y={98} />}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'first' && <><Btn onClick={() => go({ step: 'walk', seen: 1 })}>두 개만 들어가요</Btn><Btn onClick={() => go({ step: 'tight', back: s })}>더 들어가거나 밀려요</Btn><Btn onClick={() => go({ step: 'worn', back: s })}>끈이 해졌거나 쇠가 휘었어요</Btn></>}
      {s === 'walk' && <><Btn main onClick={() => go({ step: 'second' })}>걸었어요</Btn><Btn onClick={() => go({ step: 'first', seen: 0 })}>잘못 봤어요</Btn></>}
      {s === 'second' && <><Btn onClick={() => go({ step: 'ride', seen: 2, minutes: 0 })}>두 개만 들어가요</Btn><Btn onClick={() => go({ step: 'tight', back: s })}>더 들어가거나 밀려요</Btn><Btn onClick={() => go({ step: 'worn', back: s })}>끈이 해졌거나 쇠가 휘었어요</Btn></>}
      {s === 'ride' && <><Count name="지난 시간" n={v.minutes} max={most * 4} step={1} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < most} onClick={() => go({ step: 'third' })}>멈추고 보기</Btn><Btn onClick={() => go({ step: 'second', seen: 1 })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'slip', back: s })}>안장이 옆으로 돌아갔어요</Btn></>}
      {s === 'third' && <><Btn onClick={() => go({ step: 'done', seen: 3 })}>두 개만 들어가요</Btn><Btn onClick={() => go({ step: 'tight', back: s })}>더 들어가거나 밀려요</Btn><Btn onClick={() => go({ step: 'worn', back: s })}>끈이 해졌거나 쇠가 휘었어요</Btn><Btn onClick={() => go({ step: 'slip', back: s })}>안장이 옆으로 돌아갔어요</Btn></>}
      {s === 'done' && <><Btn main onClick={() => go(start)}>다음 말 보기</Btn><Btn onClick={() => go({ step: 'third', seen: 2 })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'slip', back: s })}>안장이 옆으로 돌아갔어요</Btn></>}
      {s === 'tight' && <><Btn main onClick={() => go({ step: v.back })}>한 칸 조였어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 봤어요</Btn></>}
      {s === 'worn' && <><Btn main onClick={() => go({ step: 'first', seen: 0 })}>다른 끈으로 바꿨어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 봤어요</Btn></>}
      {s === 'slip' && <><Btn main onClick={() => go({ step: 'first', seen: 0 })}>내리고 안장도 벗겼어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev === 'worn' ? 'worn' : v.prev === 'slip' ? 'slip' : 'first', seen: 0, minutes: 0, back: 'first' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 발판에서 태우기 ── */

const MNT = ['뱃대끈을 다시 봤어요', '한 분이 말 머리를 잡았어요', '발판이 흔들리지 않아요', '위와 옆에 걸릴 것이 없어요'];

/** 움직이는 말에는 태우지 않는다. 발이 끼면 사람보다 말을 먼저 세운다. */
export function MountBlock({ thumb = false, number = '119', checks = MNT }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'set' | 'up' | 'move' | 'feet' | 'deep' | 'ok' | 'drag' | 'body' | 'hurt';
  type V = { step: Step; back: Step; on: string[]; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'set', back: 'set', on: [], prev: 'set' };
  const desk = useDesk<V>(() => start, at<V>({ set1: { step: 'set', on: checks.slice(0, 2) }, ready: { step: 'set', on: checks.slice(0, 4) }, up: { step: 'up' }, move: { step: 'move' }, feet: { step: 'feet' }, deep: { step: 'deep' }, ok: { step: 'ok' }, drag: { step: 'drag', back: 'ok' }, body: { step: 'body', back: 'ok' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { set: left > 0 ? '태우기 전에 둘레를 봐요' : '이제 태울 수 있어요', up: '천천히 내려앉아요', move: '발을 빼고 발판으로 돌아와요', feet: '발이 얼마나 들어갔나요?', deep: '발을 빼고 발걸이를 맞춰요', ok: '말 머리는 교관이 말한 다음 놓아요', drag: '말부터 세워요', body: '다친 데가 있나요?', hurt: '말을 떼어 놓고 다친 분을 봐요' }[s];
  const sub = { set: left > 0 ? `볼 것이 ${left}가지 남았어요` : '한 분은 끝까지 말 머리를 잡아요', up: '다리로 엉덩이를 치면 말이 놀라요', move: '말이 설 때까지 다시 태우지 않아요', feet: '발볼을 걸치고 뒤꿈치를 내려요', deep: '깊이 낀 발은 떨어질 때 안 빠져요', ok: '처음 몇 걸음은 천천히 걸어요', drag: '소리치거나 쫓지 않아요. 머리를 잡은 다음 발을 빼요', body: '일어나기 전에 다리, 머리, 목, 배를 물어요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ set1: '준비하는 중', ready: '준비됨', up: '올라타는 중', move: '말이 움직임', feet: '발 보기', deep: '발이 깊음', ok: '앉음', drag: '발이 낌', body: '발을 뺌', hurt: '누가 다침' }} off="전화는 인터넷이 없어도 돼요." over="발판에서 타기" say={say} sub={sub} big={s === 'move' || s === 'deep' || s === 'drag' || s === 'body' || s === 'hurt'} h={196}
      label={{ set: `발판 옆에 선 말. 본 것 ${checks.length - left}가지, 남은 것 ${left}가지`, up: '발판에서 올라타는 중', move: '말이 발판에서 멀어짐', feet: '발걸이에 넣은 발', deep: '발걸이 안쪽까지 들어간 발', ok: '말에 앉은 분', drag: '발이 발걸이에 낀 분이 바닥에 있음', body: '발이 빠짐. 아픈 데를 묻는 중', hurt: '다친 분이 바닥에 있고 말을 떼어 놓는 중' }[s]}
      pic={<>{(s === 'set' || s === 'up' || s === 'move' || s === 'ok' || s === 'drag') && <><D w={6} d="M10 184H410" /><Horse x={130} k={s === 'move' || s === 'drag' ? 'off' : 'sheet'} /><Saddle x={130} /></>}
        {(s === 'set' || s === 'up') && <><D k="body" w={6} d="M64 184V152H128V184Z" /><Guy x={276} y={184} k="sheet" /><D w={5} d="M240 62Q246 110 264 132" /></>}
        {s === 'set' && <Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} />}
        {s === 'up' && <><Guy x={96} y={152} /><D k="go" w={7} d="M336 140V60M316 80L336 58L356 80" /></>}
        {s === 'move' && <><D k="soft" w={7} d="M8 92H42M4 120H38M8 148H42" /><Cross x={336} y={98} /></>}
        {s === 'ok' && <><Rider x={130} /><Guy x={276} y={184} k="sheet" /><D w={5} d="M240 62Q246 110 264 132" /><Done x={312} y={76} /></>}
        {s === 'drag' && <><D w={5} d="M140 110L256 150" /><D k="off" w={6} d="M256 150H326V172H256Z" /><D k="off" w={6} d="M334 160Q334 149 345 149Q356 149 356 160Q356 171 345 171Q334 171 334 160Z" /></>}
        {s === 'body' && <><Lie x={130} y={160} /><Guy x={236} y={184} /><T x={330} y={100}>?</T></>}
        {(s === 'feet' || s === 'deep') && <><D k={s === 'deep' ? 'off' : 'sel'} w={6} d="M60 40H112V112H196Q214 116 214 140H60Z" /><D w={5} d="M60 140H214" /></>}
        {s === 'feet' && <><D w={7} d="M176 10V60M150 148L176 60L202 148Z" /><T x={330} y={100}>?</T></>}
        {s === 'deep' && <><D k="bad" w={7} d="M100 10V60M74 148L100 60L126 148Z" /><Cross x={336} y={98} /></>}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'set' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'up' })}>타기</Btn></>}
      {s === 'up' && <><Btn main onClick={() => go({ step: 'feet' })}>앉았어요</Btn><Btn onClick={() => go({ step: 'move' })}>말이 움직여요</Btn><Btn onClick={() => go({ step: 'drag', back: s })}>발이 낀 채 말이 움직여요</Btn></>}
      {s === 'move' && <><Btn main onClick={() => go({ step: 'set', on: [] })}>다시 가만히 섰어요</Btn><Btn onClick={() => go({ step: 'drag', back: s })}>발이 낀 채 말이 움직여요</Btn></>}
      {s === 'feet' && <><Btn onClick={() => go({ step: 'ok' })}>발볼까지예요</Btn><Btn onClick={() => go({ step: 'deep' })}>깊이 들어갔거나 헐거워요</Btn><Btn onClick={() => go({ step: 'move' })}>말이 움직여요</Btn><Btn onClick={() => go({ step: 'drag', back: s })}>발이 낀 채 말이 움직여요</Btn></>}
      {s === 'deep' && <><Btn main onClick={() => go({ step: 'feet' })}>맞췄어요</Btn><Btn onClick={() => go({ step: 'drag', back: s })}>발이 낀 채 말이 움직여요</Btn></>}
      {s === 'ok' && <><Btn main onClick={() => go(start)}>다음 분 태우기</Btn><Btn onClick={() => go({ step: 'feet' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'drag', back: s })}>발이 낀 채 말이 움직여요</Btn></>}
      {s === 'drag' && <><Btn main onClick={() => go({ step: 'body' })}>멈추고 발을 뺐어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'body' && <><Btn onClick={() => go({ step: 'hurt', prev: 'body' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'set', on: [] })}>아니에요</Btn><Btn onClick={() => go({ step: 'drag' })}>잘못 눌렀어요</Btn></>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: 'set', on: [] })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 발굽 파기 ── */

/** 네 발을 하나씩 본다. 못은 뽑지 않고 세워 두며, 보여야 할 발이 있으면 태우지 않는다. */
export function HoofPick({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type Step = 'look' | 'lift' | 'note' | 'nail' | 'out' | 'done' | 'hurt';
  type V = { step: Step; at: number; flags: number[]; given: boolean; on: string[]; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'look', at: 0, flags: [], given: false, on: [], prev: 'look' };
  const desk = useDesk<V>(() => start, at<V>({ look1: { step: 'look', at: 2 }, lift: { step: 'lift', at: 1 }, note: { step: 'note', at: 1 }, nail: { step: 'nail', at: 2, on: ['사진을 찍었어요'] }, out: { step: 'out', at: 2 }, done: { step: 'done', at: 4 }, show: { step: 'done', at: 4, flags: [1, 2] }, vet: { step: 'done', at: 2, given: true }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const checks = ['사진을 찍었어요', '수의사에게 전화했어요', '한 분이 그 자리에서 잡고 있어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const feet = ['왼쪽 앞', '왼쪽 뒤', '오른쪽 뒤', '오른쪽 앞'];
  const foot = feet[Math.min(v.at, 3)];
  const names = [...v.flags].sort().map((i) => feet[i]).join(', ');
  const show = v.flags.length;
  const say = { look: `${foot} 발을 파요`, lift: '억지로 들지 않아요', note: `${foot} 발을 적어 둬요`, nail: '뽑지 말고 그 자리에 세워 둬요', out: '빠진 못을 두고 자리를 표시해요', done: v.given && show > 0 ? '이 말은 오늘 태우지 않아요' : v.given ? '이 말은 오늘 태우지 않아요' : show > 0 ? '이 말은 오늘 태우지 않아요' : '네 발을 다 봤어요', hurt: '말을 떼어 놓고 다친 분을 봐요' }[s];
  const sub = { look: '꼬리 쪽을 보고 옆에 서요. 뒤꿈치에서 앞으로 파요', lift: '내려놓고 어깨로 살짝 기대요. 무릎은 꿇지 않아요', note: '장제사가 볼 때까지 태우지 않아요', nail: '한 걸음도 걷게 하지 않아요. 들어간 자리를 수의사가 봐야 해요', out: '잘 걸어도 얼마나 깊었는지 수의사에게 보여요', done: v.given && show > 0 ? `언제 탈지는 수의사가 정해요. 장제사에게도 보일 발: ${names}` : v.given ? '언제 다시 탈지는 수의사가 정해요' : show > 0 ? `장제사에게 보일 발: ${names}` : '탄 다음에도 한 번 더 봐요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ look1: '파는 중', lift: '발을 안 듦', note: '보여야 할 발', nail: '못이 박힘', out: '못이 빠짐', done: '다 봄', show: '장제사에게 보임', vet: '수의사에게 맡김', hurt: '누가 다침' }} off="본 발은 이 기기에 남아 있어요." over="발굽 파기" say={say} sub={sub} big={s === 'lift' || s === 'nail' || s === 'out' || s === 'hurt'} h={196}
      label={{ look: `본 발 ${v.at}개, 남은 발 ${4 - v.at}개. 지금은 ${foot}`, lift: `${foot} 발을 땅에 두고 있음`, note: `${foot} 발은 보여야 할 발`, nail: `발굽에 못이 박힘. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, out: '발굽 옆에 둔 빠진 못', done: v.given ? '수의사에게 맡긴 말' : `네 발을 다 봄. 보여야 할 발 ${show}개`, hurt: '다친 분이 바닥에 있고 말을 떼어 놓는 중' }[s]}
      pic={<>{(s === 'look' || s === 'note' || s === 'nail' || s === 'out' || s === 'done') && <><D k={s === 'nail' || s === 'note' ? 'off' : 'body'} w={6} d="M70 172Q56 60 140 34Q224 60 210 172Q176 152 140 152Q104 152 70 172Z" /><D k="sheet" w={5} d="M112 152L140 84L168 152Z" /></>}
        {s === 'look' && <><D k="go" w={7} d="M140 142V62M122 82L140 60L158 82" /><Marks all={Array.from({ length: 4 }, (_, i) => i < v.at)} y={34} by={42} /></>}
        {s === 'lift' && <><D w={6} d="M10 184H410" /><Horse x={130} /><Guy x={288} y={184} /><Dot x={158} y={176} r={22} k="off" dash w={5} /></>}
        {s === 'note' && <><D k="sheet" w={5} d="M300 36H392V160H300Z" /><D k="soft" w={6} d="M318 66H374M318 94H374M318 122H352" /></>}
        {s === 'nail' && <><D k="bad" w={9} d="M140 122L180 40M164 32L196 48" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'out' && <><Dot x={140} y={118} r={9} k="ink" w={4} /><D k="bad" w={9} d="M312 150L352 68M336 60L368 76" /></>}
        {s === 'done' && show === 0 && !v.given && <Done x={300} y={96} />}
        {(s === 'done' && (show > 0 || v.given)) && <Cross x={336} y={98} />}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: v.at + 1 >= 4 ? 'done' : 'look', at: v.at + 1, flags: v.flags.filter((i) => i !== v.at) })}>깨끗하고 이상이 없어요</Btn><Btn onClick={() => go({ step: 'note' })}>편자가 헐겁거나 냄새가 나요</Btn><Btn onClick={() => go({ step: 'nail', on: [] })}>못이나 유리가 박혔어요</Btn><Btn onClick={() => go({ step: 'lift' })}>발을 안 들어요</Btn>{v.at > 0 && <Btn onClick={() => go({ step: 'look', at: v.at - 1 })}>앞에 본 발 다시 보기</Btn>}</>}
      {s === 'lift' && <><Btn main onClick={() => go({ step: 'look' })}>이제 들었어요</Btn><Btn onClick={() => go({ step: 'note' })}>계속 안 들어요</Btn></>}
      {s === 'note' && <><Btn main onClick={() => go({ step: v.at + 1 >= 4 ? 'done' : 'look', at: v.at + 1, flags: [...v.flags.filter((i) => i !== v.at), v.at] })}>적었어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn></>}
      {s === 'nail' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'done', given: true })}>수의사에게 맡겼어요</Btn><Btn onClick={() => go({ step: 'out' })}>이미 빠졌어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn></>}
      {s === 'out' && <><Btn main onClick={() => go({ step: 'done', given: true })}>수의사에게 맡겼어요</Btn><Btn onClick={() => go({ step: 'nail' })}>잘못 눌렀어요</Btn></>}
      {s === 'done' && <><Btn main onClick={() => go(start)}>다음 말 보기</Btn>{!v.given && <Btn onClick={() => go({ step: 'look', at: 3 })}>앞에 본 발 다시 보기</Btn>}{v.given && <Btn onClick={() => go({ step: 'nail', given: false })}>잘못 눌렀어요</Btn>}</>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 배앓이 보기 ── */

/** 먹이를 치우고 맥박을 못 쟀어도 전화한다. 구르면 사람이 나온다. */
export function ColicWatch({ thumb = false, most = 20, high = 60, number = '119' }: P & { /** 쉬기 전까지 걷게 할 시간(분) */ most?: number; /** 이 수를 넘으면 전화에서 먼저 말할 맥박 */ high?: number; number?: string } = {}) {
  type Step = 'feed' | 'call' | 'ask' | 'stand' | 'walk' | 'out' | 'came' | 'hurt';
  type V = { step: Step; pulse: number | null; minutes: number; back: Step; called: boolean; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'feed', pulse: null, minutes: 0, back: 'feed', called: false, prev: 'feed' };
  const desk = useDesk<V>(() => start, at<V>({ call: { step: 'call' }, fast: { step: 'call', pulse: 68 }, ask: { step: 'ask', called: true }, stand: { step: 'stand', called: true }, walk: { step: 'walk', called: true, minutes: 10 }, tired: { step: 'walk', called: true, minutes: 20 }, out: { step: 'out', called: true, back: 'stand' }, came: { step: 'came', called: true, pulse: 52, minutes: 10, back: 'stand' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const beat = v.pulse === null ? '안 잼' : `${v.pulse}번`;
  const fast = (v.pulse ?? 0) > high;
  const say = { feed: '먹이부터 치워요', call: '수의사에게 전화해요', ask: '수의사가 걷게 하라고 했나요?', stand: '가만히 두고 지켜봐요', walk: v.minutes >= most ? '그만 걷고 쉬게 해요' : '천천히 걸려요', out: '사람은 마방에서 나와요', came: '본 것을 수의사에게 전해요', hurt: '말을 떼어 놓고 다친 분을 봐요' }[s];
  const sub = { feed: '건초도 사료도 치워요. 가만히 서 있으면 물은 둬요', call: fast ? `맥박이 ${high}번을 넘었어요. 전화하면 그 말부터 해요` : '맥박을 못 쟀어도 전화해요. 약은 수의사가 정해요', ask: '걷는 것이 늘 도움이 되지는 않아요', stand: '조용히 누워 있으면 그대로 둬요', walk: v.minutes >= most ? '지치면 더 나빠져요. 다음에 할 일을 수의사에게 물어요' : '뛰게 하지 않아요. 더 아파하면 멈춰요', out: v.called ? '일으키러 들어가지 않아요. 수의사에게 급하다고 다시 전화해요' : '일으키러 들어가지 않아요. 수의사에게 전화해 구른다고 말해요', came: `맥박: ${beat}. 걷게 한 시간: ${v.minutes}분`, hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ call: '전화하기', fast: '맥박이 빠름', ask: '걷게 할지 묻기', stand: '지켜보는 중', walk: '걷게 하는 중', tired: '그만 걸을 때', out: '구르는 중', came: '수의사가 옴', hurt: '누가 다침' }} off="전화는 인터넷이 없어도 돼요." over="배가 아픈 말" say={say} sub={sub} big={s === 'out' || s === 'hurt'} h={196}
      label={{ feed: '말 앞에 먹이통이 있음', call: `수의사에게 전화하는 중. 맥박 ${beat}`, ask: '말을 걷게 할지 묻는 중', stand: '마방 밖에서 말을 지켜보는 중', walk: `말을 걷게 하는 중. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, out: '말이 구르고 사람은 밖에 있음', came: '수의사가 말 곁에 있음', hurt: '다친 분이 바닥에 있고 말을 떼어 놓는 중' }[s]}
      pic={<>{s !== 'hurt' && <D w={6} d="M10 184H410" />}
        {s === 'stand' && <D w={6} d="M14 184V16H262V184" />}
        {(s === 'feed' || s === 'call' || s === 'ask' || s === 'stand' || s === 'walk' || s === 'came') && <Horse x={122} k={s === 'came' || s === 'feed' ? 'sheet' : 'off'} />}
        {s === 'feed' && <><D k="body" w={6} d="M284 128H352L342 184H294Z" /><D k="go" w={7} d="M318 108V48M300 68L318 46L336 68" /></>}
        {s === 'call' && <D k="off" w={6} d={phone(312, 46, 66, 120, 12)} />}
        {s === 'ask' && <T x={330} y={100}>?</T>}
        {s === 'stand' && <Guy x={330} y={184} />}
        {s === 'walk' && <><Guy x={268} y={184} /><D w={5} d="M232 62Q238 110 256 132" /><Bar x={300} end={400} y={124} part={v.minutes / most} /><D w={6} d="M400 108V140" /><T x={350} y={88}>{`${v.minutes} / ${most}분`}</T></>}
        {s === 'out' && <><D k="off" w={6} d="M60 172Q58 132 100 130H170Q208 132 206 172Z" /><D k="off" w={6} d="M200 142L246 130L256 152L210 176Z" /><D w={7} d="M90 128L78 92M112 128L116 88M150 128L160 88M172 130L192 98" /><D w={8} d="M286 20V184" /><Guy x={344} y={184} /></>}
        {s === 'came' && <><Guy x={276} y={184} /><Done x={312} y={76} /></>}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'feed' && <><Btn main onClick={() => go({ step: 'call' })}>치웠어요</Btn><Btn onClick={() => go({ step: 'out', back: s })}>구르거나 날뛰어요</Btn></>}
      {s === 'call' && <><Reading name="1분 맥박" n={v.pulse} base={40} min={20} max={120} step={4} unit="번" none="안 잼" thumb={thumb} onSet={(pulse) => go({ pulse }, false)} /><Btn main onClick={() => go({ step: 'ask', called: true })}>전화했어요</Btn><Btn onClick={() => go({ step: 'came', back: s })}>수의사가 왔어요</Btn><Btn onClick={() => go({ step: 'out', back: s })}>구르거나 날뛰어요</Btn></>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'walk' })}>네, 걸으라고 했어요</Btn><Btn onClick={() => go({ step: 'stand' })}>아니거나 못 들었어요</Btn><Btn onClick={() => go({ step: 'came', back: s })}>수의사가 왔어요</Btn><Btn onClick={() => go({ step: 'out', back: s })}>구르거나 날뛰어요</Btn></>}
      {s === 'stand' && <><Btn onClick={() => go({ step: 'came', back: s })}>수의사가 왔어요</Btn><Btn onClick={() => go({ step: 'call' })}>다시 전화하기</Btn><Btn onClick={() => go({ step: 'out', back: s })}>구르거나 날뛰어요</Btn></>}
      {s === 'walk' && <><Count name="지난 시간" n={v.minutes} max={most * 2} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main onClick={() => go({ step: 'stand' })}>멈추고 지켜보기</Btn><Btn onClick={() => go({ step: 'came', back: s })}>수의사가 왔어요</Btn><Btn onClick={() => go({ step: 'out', back: s })}>구르거나 날뛰어요</Btn></>}
      {s === 'out' && <>{!v.called && <Btn onClick={() => go({ step: 'out', called: true })}>전화했어요</Btn>}<Btn onClick={() => go({ step: 'came', back: s })}>수의사가 왔어요</Btn><Btn onClick={() => go({ step: v.back === 'feed' ? 'feed' : !v.called ? 'call' : 'stand' })}>가라앉았어요</Btn></>}
      {s === 'came' && <><Btn main onClick={() => go(start)}>다음 말 보기</Btn><Btn onClick={() => go({ step: v.back })}>아직 안 왔어요</Btn></>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 풀려난 말 ── */

/** 모두 멈추고 나가는 길을 막는다. 쫓지 않는다. */
export function LooseHorse({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type Step = 'shout' | 'gate' | 'road' | 'calm' | 'near' | 'look' | 'sore' | 'end' | 'hurt';
  type V = { step: Step; shown: boolean; on: string[]; /** 누가 다쳤다고 누르기 전의 단계 */ prev: Step };
  const start: V = { step: 'shout', shown: false, on: [], prev: 'shout' };
  const desk = useDesk<V>(() => start, at<V>({ gate: { step: 'gate' }, road: { step: 'road', on: [`${number}에 전화했어요`] }, calm: { step: 'calm' }, near: { step: 'near' }, look: { step: 'look', on: ['다리와 발굽을 봤어요'] }, ready: { step: 'look', on: ['다리와 발굽을 봤어요', '안장과 고삐를 봤어요', '모두에게 다친 데를 여쭸어요'] }, sore: { step: 'sore' }, end: { step: 'end' }, hurt: { step: 'hurt' } })), { v, go } = desk, s = v.step;
  const checks = s === 'road' ? [`${number}에 전화했어요`, '이웃에 알렸어요', '굴레와 먹이통을 챙겼어요'] : ['다리와 발굽을 봤어요', '안장과 고삐를 봤어요', '모두에게 다친 데를 여쭸어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { shout: '“말이 풀렸어요” 하고 크게 알려요', gate: '바깥 문이 닫혔나요?', road: `찻길로 갈 수 있으면 ${number}에 전화해요`, calm: '쫓지 않고 서서 기다려요', near: '어깨 쪽으로 천천히 가요', look: left > 0 ? '다시 타기 전에 살펴봐요' : v.shown ? '이 말은 오늘 태우지 않아요' : '잡았다고 모두에게 알려요', sore: '태우지 않고 수의사에게 보여요', end: '어떻게 풀렸는지 적어요', hurt: '말을 떼어 놓고 다친 분을 봐요' }[s];
  const sub = { shout: '타고 있는 분은 그 자리에 말을 세워요', gate: '나가는 길부터 막아요', road: '어디서 나가 어느 쪽으로 갔는지 말해요', calm: '쫓으면 더 빨리 달려요. 앞을 막아서지 않아요', near: '머리를 낮추면 먹이통을 보여요', look: left > 0 ? `볼 것이 ${left}가지 남았어요` : v.shown ? '언제 다시 탈지는 수의사가 정해요' : '이어서 탈지는 탄 분이 정해요', sore: '나중에 절 수도 있어요', end: '문인지 줄인지 고리인지 적어요. 누구 탓인지는 적지 않아요', hurt: `머리·목·가슴·배를 다쳤거나 모르겠으면 ${number}에 전화해요. 일으켜 세우지 않아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ gate: '문 보기', road: '밖으로 나감', calm: '기다리는 중', near: '다가가는 중', look: '살펴보는 중', ready: '다 살펴봄', sore: '말이 다침', end: '마침', hurt: '누가 다침' }} off="전화는 인터넷이 없어도 돼요." over="풀려난 말" say={say} sub={sub} big={s === 'shout' || s === 'road' || s === 'sore' || s === 'hurt'} h={196}
      label={{ shout: '탄 사람 없이 달리는 말', gate: '바깥 문을 보는 중', road: `말이 길에 나가 있음. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, calm: '사람은 서 있고 말은 달림', near: '먹이통을 들고 어깨 쪽으로 가는 중', look: `말을 살펴보는 중. 본 것 ${checks.length - left}가지, 남은 것 ${left}가지`, sore: '다친 말', end: '다시 묶은 말', hurt: '다친 분이 바닥에 있고 말을 떼어 놓는 중' }[s]}
      pic={<>{s !== 'hurt' && <D w={6} d="M10 184H410" />}
        {(s === 'shout' || s === 'calm' || s === 'near' || s === 'look' || s === 'sore' || s === 'end') && <Horse x={130} k={s === 'shout' || s === 'sore' ? 'off' : 'sheet'} />}
        {(s === 'shout' || s === 'calm') && <D k="soft" w={7} d="M8 92H42M4 120H38M8 148H42" />}
        {s === 'shout' && <><Guy x={320} y={184} /><D k="go" w={7} d="M346 96Q358 112 346 128M364 84Q384 112 364 140" /></>}
        {s === 'gate' && <><D w={9} d="M60 184V44M240 184V44" /><D k="soft" w={7} d="M60 78H240M60 114H240M60 150H240" /><T x={330} y={100}>?</T></>}
        {s === 'road' && <><Horse x={96} k="off" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'calm' && <><Guy x={300} y={184} /><Guy x={366} y={184} k="sheet" /></>}
        {s === 'near' && <><Guy x={346} y={184} /><D k="go" w={7} d="M310 112H262M280 94L260 112L280 130" /><D k="body" w={5} d="M366 140H404L398 184H372Z" /></>}
        {s === 'look' && <Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} />}
        {s === 'sore' && <><D k="bad" w={10} d="M158 122V180" /><Cross x={336} y={98} /></>}
        {s === 'end' && <><D w={9} d="M286 184V62" /><D w={5} d="M240 60Q262 84 286 80" /><Done x={312} y={96} /></>}
        {s === 'hurt' && <><D w={6} d="M10 184H410" /><Lie x={110} y={160} /><Guy x={210} y={184} k="sheet" /><Ring x={310} y={50} no={number} /></>}</>}>
      {s === 'shout' && <Btn main onClick={() => go({ step: 'gate' })}>모두 멈췄어요</Btn>}
      {s === 'gate' && <><Btn onClick={() => go({ step: 'calm' })}>닫았어요</Btn><Btn onClick={() => go({ step: 'road', on: [] })}>밖으로 나갔어요</Btn></>}
      {s === 'road' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'calm' })}>말이 보여요</Btn><Btn onClick={() => go({ step: 'gate' })}>잘못 눌렀어요</Btn></>}
      {s === 'calm' && <><Btn onClick={() => go({ step: 'near' })}>걷거나 멈췄어요</Btn><Btn onClick={() => go({ step: 'road', on: [] })}>밖으로 나갔어요</Btn></>}
      {s === 'near' && <><Btn main onClick={() => go({ step: 'look', on: [] })}>줄을 걸었어요</Btn><Btn onClick={() => go({ step: 'calm' })}>다시 달아나요</Btn></>}
      {s === 'look' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'end' })}>모두에게 알렸어요</Btn>{!v.shown && <Btn onClick={() => go({ step: 'sore' })}>말이 다쳤어요</Btn>}<Btn onClick={() => go({ step: 'shout' })}>다시 달아나요</Btn></>}
      {s === 'sore' && <><Btn main onClick={() => go({ step: 'look', shown: true })}>수의사에게 알렸어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn></>}
      {s === 'end' && <Btn main onClick={() => go(start)}>말이 또 풀렸어요</Btn>}
      {s === 'hurt' && <><Btn main onClick={() => go({ step: v.prev })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.prev })}>잘못 눌렀어요</Btn></>}
      {s !== 'hurt' && <Btn onClick={() => go({ step: 'hurt', prev: s })}>누가 다쳤어요</Btn>}
    </Page>
  );
}

/* ── 말에서 떨어진 분 ── */

/** 일으켜 세우지 않고 안전모를 둔다. 멍하면 그날은 다시 타지 않는다. */
export function RiderDown({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type Step = 'horse' | 'talk' | 'neck' | 'head' | 'rest' | 'hospital' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; asked: Step; faint: boolean; given: boolean; on: string[] };
  const start: V = { step: 'horse', back: 'horse', asked: 'horse', faint: false, given: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ talk: { step: 'talk' }, neck: { step: 'neck' }, head: { step: 'head' }, rest: { step: 'rest' }, hospital: { step: 'hospital' }, still: { step: 'still', back: 'neck', on: [`${number}에 전화했어요`] }, press: { step: 'press', back: 'neck' }, end: { step: 'end' }, hand: { step: 'end', given: true } })), { v, go } = desk, s = v.step;
  const checks = [`${number}에 전화했어요`, '한 분이 머리를 그대로 받쳤어요', '말을 마당 밖으로 냈어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { horse: '다른 말을 세우고 떨어진 분께 가요', talk: '또렷하게 대답하나요?', neck: '목이나 등이 아프거나 손발이 저린가요?', head: '머리를 부딪혔거나 멍해 보이나요?', rest: '앉아서 쉬게 해요', hospital: '오늘은 타지 않고 병원에 가요', still: `움직이지 않게 하고 ${number}에 전화해요`, press: '가슴을 눌러요', end: v.given ? '맡겼어요' : '오늘 하루는 몸을 살펴요' }[s];
  const sub = { horse: '놓친 말은 다른 분이 맡아요. 일으켜 세우지 않아요', talk: '안전모는 벗기지 않아요', neck: '누운 채로 여쭤요', head: '어지러운지, 떨어진 것이 기억나는지도 여쭤요', rest: '다시 탈지는 본인이 정해요. 오늘 안 타도 돼요', hospital: `혼자 보내지 않아요. 토하거나 졸려 하면 ${number}에 전화해요`, still: '안전모를 둔 채 머리를 그대로 받쳐요', press: `${number}에 알리고 제세동기를 가져오게 해요`, end: v.given ? '몇 시에 어떻게 떨어졌는지 전해요. 부딪힌 안전모는 바꿔요' : '나중에 머리가 아프거나 토하면 병원에 가요. 부딪힌 안전모는 바꿔요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ talk: '말 걸기', neck: '목과 등 묻기', head: '머리 묻기', rest: '쉬는 중', hospital: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '마침', hand: '맡김' }} off="전화는 인터넷이 없어도 돼요." over="말에서 떨어진 분" say={say} sub={sub} big={s === 'hospital' || s === 'still' || s === 'press'} h={196}
      label={{ horse: '말 옆 바닥에 떨어진 분이 있음', talk: '떨어진 분께 말을 거는 중', neck: '목과 등이 아픈지 여쭙는 중', head: '머리를 부딪혔는지 여쭙는 중', rest: '앉아서 쉬는 중', hospital: '함께 병원에 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: v.given ? '병원이나 구급대에 맡김' : '쉬고 난 다음 적는 중' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {s === 'horse' && <><Horse x={110} /><Saddle x={110} /><Lie x={320} y={160} /></>}
        {(s === 'talk' || s === 'neck' || s === 'head' || s === 'still' || s === 'press') && <Lie x={130} y={160} />}
        {(s === 'talk' || s === 'neck' || s === 'head') && <><Guy x={236} y={184} /><T x={330} y={100}>?</T></>}
        {s === 'neck' && <D k="bad" w={8} d="M98 136V182" />}
        {s === 'head' && <Dot x={78} y={160} r={24} k="bad" dash w={6} />}
        {(s === 'hospital' || s === 'rest' || s === 'end') && <Guy x={96} y={184} k={s === 'hospital' ? 'off' : 'sel'} />}
        {(s === 'hospital' || s === 'rest') && <Guy x={176} y={184} k="sheet" />}
        {s === 'hospital' && <><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'rest' && <><D k="body" w={6} d="M44 184V150H74V184Z" /><D k="soft" w={7} d="M258 62H380M258 96H380M258 130H330" /></>}
        {s === 'still' && <><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={290} y={96} />}</>}>
      {s === 'horse' && <Btn main onClick={() => go({ step: 'talk' })}>옆에 왔어요</Btn>}
      {s === 'talk' && <><Btn onClick={() => go({ step: 'neck' })}>네, 또렷해요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>아니거나 모르겠어요</Btn></>}
      {s === 'neck' && <><Btn onClick={() => go({ step: 'head' })}>아니에요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [], faint: false })}>쓰러지거나 이상해 보여요</Btn></>}
      {s === 'head' && <><Btn onClick={() => go({ step: 'rest' })}>아니에요</Btn><Btn onClick={() => go({ step: 'hospital', asked: s })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [], faint: false })}>쓰러지거나 이상해 보여요</Btn></>}
      {s === 'rest' && <><Btn main onClick={() => go({ step: 'end' })}>새로 아픈 데는 없대요</Btn><Btn onClick={() => go({ step: 'hospital', asked: s })}>이제 멍해 보여요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [], faint: false })}>쓰러지거나 이상해 보여요</Btn></>}
      {s === 'hospital' && <><Btn main onClick={() => go({ step: 'end', given: true })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.asked })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [], faint: false })}>쓰러지거나 이상해 보여요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'end', given: true })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'end', given: true })}>구급대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>처음부터</Btn>{!v.given && <Btn onClick={() => go({ step: 'still', back: s, on: [], faint: false })}>쓰러지거나 이상해 보여요</Btn>}</>}
    </Page>
  );
}

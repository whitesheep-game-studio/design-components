import { Man } from './AirCon';
import { Chips, type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Bar } from './WallFloor';

/*
 * 낚싯배 여덟 종(WSDS 1.83.0). 선장이 흔들리는 배에서 젖은 손으로 본다.
 * 안 본 예보와 안 센 사람은 0으로 채우지 않는다. 급한 단추는 늘 같은 자리에 둔다.
 * 바람·파도·기름·시간은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 물결. y는 가운데 높이 */
const sea = (y: number, x = 10, end = 410) => { let d = `M${x} ${y}`; for (let a = x, k = 0; a < end; a += 40, k++) d += `Q${a + 20} ${y + (k % 2 ? 12 : -12)} ${a + 40} ${y}`; return d; };
/** 배. 왼쪽 아래 끝이 (x, y)이고 너비는 176이다. */
const Boat = ({ x, y, k = 'body' }: { x: number; y: number; k?: K }) => <><D k="sheet" w={4} d={box(x + 30, y - 82, 54, 48)} /><D k="sel" w={4} d={box(x + 40, y - 72, 34, 20)} /><D k={k} w={5} d={`M${x} ${y - 36}H${x + 176}L${x + 150} ${y}H${x + 18}Z`} /></>;
/** 물에 뜬 구명환 */
const Ring = ({ x, y }: { x: number; y: number }) => <><Dot x={x} y={y} r={20} k="sel" w={5} /><Dot x={x} y={y} r={9} k="sheet" w={4} /></>;

/* ── 나가기 전 바다 보기 ── */

const SKY = ['바람', '파도', '시야'];

/** 세 가지를 모두 봐야 나간다. 하나라도 넘거나 특보가 있으면 나가는 단추를 두지 않는다. */
export function SailCheck({ thumb = false, wind = 12, wave = 2, sight = 1 }: P & { /** 나갈 수 있는 바람(초속 m) */ wind?: number; /** 나갈 수 있는 파도(m) */ wave?: number; /** 보여야 하는 거리(km) */ sight?: number } = {}) {
  type V = { step: 'look' | 'stop' | 'out' | 'back'; i: number; n: (number | null)[] };
  const start: V = { step: 'look', i: 0, n: [null, null, null] }, calm = [6, 1, 5];
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 1, n: [6, null, null] }, ready: { n: calm }, gale: { n: [14, 1, 5] }, fog: { i: 2, n: [6, 1, 0.5] }, stop: { step: 'stop' }, out: { step: 'out', n: calm }, back: { step: 'back', n: calm } })), { v, go } = desk, s = v.step;
  const line = [wind, wave, sight], unit = ['m/s', 'm', 'km'], most = [20, 4, 10], over = v.n.map((x, k) => x !== null && (k === 2 ? x <= line[k] : x >= line[k])), hit = over.indexOf(true), look = s === 'look';
  const left = v.n.filter((x) => x === null).length, bad = s === 'stop' || s === 'back' || (look && hit >= 0);
  const why = ['바람이 세요', '파도가 높아요', '안개로 앞이 안 보여요'];
  const say = { look: hit >= 0 ? '오늘은 나가지 않아요' : left ? '바다 예보를 봐요' : '이제 나갈 수 있어요', stop: '오늘은 나가지 않아요', out: '바다에서도 날씨를 봐요', back: '줄을 걷고 돌아가요' }[s];
  const sub = { look: hit >= 0 ? `${why[hit]}. 손님께 까닭을 말씀드려요` : left ? `안 본 것이 ${left}가지 남았어요` : '돌아올 때의 예보도 함께 봐요', stop: '특보가 풀릴 때까지 기다려요', out: '바람이 세지면 일찍 돌아가요', back: '손님을 앉히고 구명조끼를 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', ready: '다 봄', gale: '바람이 셈', fog: '안개', stop: '특보', out: '바다에 나감', back: '돌아감' }} off="마지막으로 본 예보예요. 나가기 전에 다시 받아요." over="출항" say={say} sub={sub} big={bad} h={204}
      label={`${SKY.map((x, k) => `${x} ${v.n[k] === null ? '안 봄' : `${v.n[k]}${unit[k]}${over[k] ? ', 나갈 수 없음' : ''}`}`).join('. ')}${s === 'stop' ? '. 특보가 있음' : s === 'back' ? '. 돌아가는 중' : ''}`}
      pic={<>{look ? SKY.map((x, k) => { const X = 14 + k * 138, m = v.n[k], o = over[k]; return <g key={x}>
        <D k={m === null ? 'soft' : o ? 'off' : 'sheet'} dash={m === null} w={o ? 7 : 4} d={phone(X, 10, 116, 88, 10)} />
        {k === 0 && <D k={o ? 'bad' : 'go'} w={6} d={`M${X + 20} 36H${X + 78}Q${X + 94} 36 ${X + 90} 24M${X + 20} 54H${X + 94}M${X + 20} 72H${X + 70}Q${X + 86} 72 ${X + 82} 84`} />}
        {k === 1 && <D k={o ? 'bad' : 'go'} w={6} d={`M${X + 14} 78Q${X + 36} ${o ? 10 : 46} ${X + 58} 70Q${X + 80} ${o ? 10 : 46} ${X + 102} 78`} />}
        {k === 2 && <><D k={o ? 'soft' : 'body'} dash={o} d={`M${X + 46} 82L${X + 52} 36H${X + 66}L${X + 72} 82Z`} />{!o && <D k="go" w={5} d={`M${X + 76} 34L${X + 98} 24M${X + 76} 44H${X + 100}`} />}</>}
        <T x={X + 58} y={122}>{x}</T><T x={X + 58} y={148}>{m === null ? '안 봄' : `${m}${unit[k]}`}</T>
        <Bar x={X + 6} end={X + 110} y={180} part={(m ?? 0) / most[k]} k={o ? 'bad' : 'go'} /><D w={6} d={`M${Math.round(X + 6 + (104 * line[k]) / most[k])} 166V194`} /></g>; }) : <>
        <Boat x={s === 'stop' ? 60 : 130} y={150} k={bad ? 'off' : 'body'} /><D k={bad ? 'bad' : 'go'} w={6} d={sea(162)} />
        {s === 'stop' && <><D w={8} d="M300 90V190M280 90H320" /><D w={4} d="M236 114Q268 140 300 104" /><D k="off" w={6} d="M360 30L398 96H322Z" /><D k="bad" w={7} d="M360 52V74M360 84V87" /></>}
        {s === 'out' && <D k="go" w={7} d="M330 110H386M372 96L386 110L372 124" />}{s === 'back' && <D k="bad" w={7} d="M104 110H44M58 96L44 110L58 124" />}
      </>}</>}>
      {look && hit < 0 && <><Chips legend="볼 것" all={SKY} on={[SKY[v.i]]} onPick={(x) => go({ i: SKY.indexOf(x) }, false)} /><Reading name={SKY[v.i]} n={v.n[v.i]} base={[6, 1, 5][v.i]} min={0} max={most[v.i]} step={[1, 0.5, 0.5][v.i]} unit={unit[v.i]} thumb={thumb} none="안 봄" onSet={(x) => { const n = v.n.map((o, k) => (k === v.i ? x : o)); go({ n }, v.i === 2 ? x <= line[2] : x >= line[v.i]); }} /><Btn main off={left > 0} onClick={() => go({ step: 'out' })}>바다로 나갔어요</Btn><Btn onClick={() => go({ step: 'stop' })}>특보가 있어요</Btn></>}
      {((look && hit >= 0) || s === 'stop') && <Btn main onClick={() => go(start)}>예보를 새로 보기</Btn>}
      {s === 'out' && <><Btn onClick={() => go({ step: 'back' })}>바람이 세졌어요</Btn><Btn onClick={() => go({ step: 'back' })}>안개가 끼어요</Btn><Btn onClick={() => go({ step: 'back' })}>특보가 있어요</Btn></>}
      {(s === 'out' || s === 'back') && <Btn onClick={() => go(start)}>항구에 들어왔어요</Btn>}
    </Page>
  );
}

/* ── 승선 명부 맞추기 ── */

/** 손님마다 신분증과 명부를 맞춘다. 배에 탄 사람을 세어 명부와 같을 때만 떠난다. */
export function DeckNames({ thumb = false, guests = 4, crew = 1, most = 8 }: P & { /** 손님, 여섯까지 */ guests?: number; /** 선장과 선원 */ crew?: number; /** 탈 수 있는 사람 */ most?: number } = {}) {
  type S = 'ok' | 'off' | null; type V = { step: 'list' | 'fix' | 'kid' | 'count' | 'gap' | 'done'; who: S[]; n: number | null };
  const all = (f: (i: number) => S) => Array.from({ length: guests }, (_, i) => f(i)), fine = all(() => 'ok');
  const start: V = { step: 'list', who: all(() => null), n: null };
  const desk = useDesk<V>(() => start, at<V>({ some: { who: all((i) => (i < 2 ? 'ok' : null)) }, fix: { step: 'fix', who: all((i) => (i < 1 ? 'ok' : null)) }, kid: { step: 'kid', who: all((i) => (i < 2 ? 'ok' : null)) }, count: { step: 'count', who: all((i) => (i === 2 ? 'off' : 'ok')) }, gap: { step: 'gap', who: fine, n: guests }, done: { step: 'done', who: fine, n: guests + crew } })), { v, go } = desk, s = v.step;
  const i = v.who.indexOf(null), list = v.who.filter((x) => x === 'ok').length + crew, out = v.who.filter((x) => x === 'off').length, bad = s === 'gap', stop = s === 'fix' || s === 'kid', over = list > most;
  const say = { list: `${i + 1}번 손님의 신분증을 봐요`, fix: '명부를 고쳐 적어요', kid: '보호자와 함께 타야 해요', count: over ? '정원을 넘었어요' : '배에 탄 사람을 세요', gap: '떠나지 말고 다시 세요', done: '이제 떠나요' }[s];
  const sub = { list: '이름과 전화번호가 명부와 같은지 봐요', fix: '신분증을 보고 손님과 같이 적어요', kid: '14세 미만은 혼자 태우지 않아요', count: over ? `${most}명까지만 탈 수 있어요` : '선장과 선원도 한 명씩 세요', gap: `명부는 ${list}명, 센 사람은 ${v.n}명이에요`, done: '돌아올 때도 같은 수인지 세요' }[s];
  const mark = (x: S) => { const who = v.who.map((o, k) => (k === i ? x : o)); go({ step: who.includes(null) ? 'list' : 'count', who }); };
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', fix: '명부와 다름', kid: '혼자 온 아이', count: '세는 중', gap: '수가 다름', done: '맞음' }} off="명부는 이 기기에 남아 있어요. 이어지면 보내요." over="승선 명부" say={say} sub={sub} big={bad} h={196}
      label={`손님 ${guests}명 가운데 확인 ${list - crew}명, 못 탐 ${out}명, 남음 ${guests - (list - crew) - out}명. 배에 탄 사람 ${v.n === null ? '안 셈' : `${v.n}명`}, 명부 ${list}명`}
      pic={<>
        {v.who.map((x, k) => { const X = 40 + k * 62, me = k === i && s !== 'count' && !bad; return <g key={k}><Man x={X} y={84} k={x === 'ok' ? 'full' : x === 'off' ? 'soft' : me && stop ? 'off' : me ? 'sel' : 'sheet'} dash={x === 'off'} /><T x={X} y={106}>{x === 'off' ? '못 탐' : `${k + 1}번`}</T></g>; })}
        <D k={bad ? 'off' : 'body'} w={5} d="M14 126H286L262 172H38Z" /><D k={bad ? 'bad' : 'go'} w={5} d={sea(182, 10, 290)} />
        <D k="sheet" d={phone(312, 14, 96, 74, 8)} /><T x={360} y={36}>명부</T><T x={360} y={64}>{`${list}명`}</T>
        <D k={bad ? 'off' : v.n === null ? 'soft' : 'sel'} dash={v.n === null} w={bad ? 7 : 4} d={phone(312, 106, 96, 74, 8)} /><T x={360} y={128}>탄 사람</T><T x={360} y={156}>{v.n === null ? '안 셈' : `${v.n}명`}</T>
      </>}>
      {s === 'list' && <><Btn onClick={() => mark('ok')}>명부와 같아요</Btn><Btn onClick={() => go({ step: 'fix' })}>명부와 달라요</Btn><Btn onClick={() => go({ step: 'kid' })}>14세 미만인데 혼자예요</Btn></>}
      {s === 'fix' && <><Btn main onClick={() => mark('ok')}>고쳐 적었어요</Btn><Btn onClick={() => mark('off')}>신분증이 없어 못 타요</Btn></>}
      {s === 'kid' && <><Btn onClick={() => mark('ok')}>보호자가 왔어요</Btn><Btn onClick={() => mark('off')}>오늘은 못 타요</Btn></>}
      {s === 'count' && !over && <><Reading name="배에 탄 사람" n={v.n} base={1} min={0} max={most} step={1} unit="명" thumb={thumb} none="안 셈" onSet={(n) => go({ n }, false)} /><Btn main off={v.n === null} onClick={() => go({ step: v.n === list ? 'done' : 'gap' })}>다 셌어요</Btn></>}
      {bad && <Btn main onClick={() => go({ step: 'count', n: null })}>다시 세기</Btn>}
      {(s === 'done' || bad || over) && <Btn onClick={() => go(start)}>명부부터 다시 보기</Btn>}
    </Page>
  );
}

/* ── 구명조끼 입혀 드리기 ── */

const SIZE = ['어른', '어린이'], STRAP = ['버클을 모두 채웠어요', '다리 끈을 맸어요'];

/** 어깨를 들어 봐서 턱까지 올라오면 작은 것으로 바꾼다. 입지 않으면 떠나지 않는다. */
export function VestFit({ thumb = false, checks = STRAP }: P & { checks?: string[] } = {}) {
  type V = { step: 'size' | 'strap' | 'lift' | 'big' | 'no' | 'on' | 'bare'; kid: boolean; on: string[] };
  const start: V = { step: 'size', kid: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ strap: { step: 'strap', on: checks.slice(0, 1) }, lift: { step: 'lift', on: checks }, big: { step: 'big', kid: true, on: checks }, no: { step: 'no' }, on: { step: 'on', on: checks }, bare: { step: 'bare' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'no' || s === 'bare', worn = s !== 'size' && !bad, up = s === 'big' ? 34 : 0, R = v.kid ? 0.8 : 1;
  const say = { size: '누가 입나요?', strap: left ? '끈을 모두 채워요' : '이제 어깨를 들어 봐요', lift: '조끼의 어깨를 위로 당겨요', big: '더 작은 것으로 바꿔요', no: '입을 때까지 떠나지 않아요', on: '내릴 때까지 입어요', bare: '배를 멈추고 입혀 드려요' }[s];
  const sub = { size: '몸무게에 맞는 조끼를 꺼내요', strap: left ? `볼 것이 ${left}가지 남았어요` : '채운 끈을 몸에 맞게 조여요', lift: '턱이나 귀까지 올라오는지 봐요', big: '물에서는 벗겨져 얼굴이 잠겨요', no: '모두 입어야 배가 나갈 수 있다고 말해요', on: '자리에 앉아 낚시할 때도 벗지 않아요', bare: '더우면 그늘에서 쉬게 해 드려요' }[s];
  const y = (n: number) => Math.round(184 - (184 - n) * R), x = (n: number) => Math.round(150 + (n - 150) * R);
  return (
    <Page desk={desk} thumb={thumb} more={{ strap: '채우는 중', lift: '들어 보기', big: '큼', no: '안 입음', on: '맞음', bare: '벗음' }} off="할 차례는 이 기기에 남아 있어요." over="구명조끼" say={say} sub={sub} big={bad} h={196}
      label={`${s === 'size' ? '손님' : v.kid ? '어린이 손님' : '어른 손님'}. 구명조끼 ${bad ? '안 입음' : s === 'size' ? '고르기 전' : s === 'big' ? '커서 턱까지 올라옴' : s === 'on' ? '맞게 입음' : `입음, 채운 것 ${checks.length - left}가지, 남은 것 ${left}가지`}`}
      pic={<>
        <Dot x={150} y={y(44)} r={Math.round(26 * R)} k={bad ? 'off' : 'sheet'} /><D k={bad ? 'off' : 'sheet'} d={`M${x(104)} ${y(184)}V${y(104)}Q${x(106)} ${y(78)} 150 ${y(78)}Q${x(194)} ${y(78)} ${x(196)} ${y(104)}V${y(184)}Z`} />
        {worn && <><D k={s === 'big' ? 'off' : 'sel'} w={5} d={`M${x(108)} ${y(160) - up}V${y(88) - up}Q${x(112)} ${y(78) - up} ${x(130)} ${y(76) - up}L150 ${y(100) - up}L${x(170)} ${y(76) - up}Q${x(188)} ${y(78) - up} ${x(192)} ${y(88) - up}V${y(160) - up}Z`} />
          <D k={v.on.includes(checks[0]) ? 'go' : 'soft'} dash={!v.on.includes(checks[0])} w={7} d={`M${x(112)} ${y(120) - up}H${x(188)}M${x(112)} ${y(142) - up}H${x(188)}`} />
          <D k={v.on.includes(checks[1]) ? 'go' : 'soft'} dash={!v.on.includes(checks[1])} w={6} d={`M${x(126)} ${y(160) - up}V${y(176)}H${x(174)}V${y(160) - up}`} /></>}
        {(s === 'lift' || s === 'big') && <D k={s === 'big' ? 'bad' : 'go'} w={7} d="M74 100V44M60 58L74 44L88 58M226 100V44M212 58L226 44L240 58" />}
        {(s === 'size' || bad) && <><D k="soft" dash w={5} d="M300 160V78Q304 62 322 60L340 84L358 60Q376 62 380 78V160Z" />{bad && <D k="bad" w={8} d="M322 100L358 136M358 100L322 136" />}</>}
        {s === 'on' && <D k="go" w={12} d="M296 104L326 134L380 74" />}
      </>}>
      {s === 'size' && SIZE.map((n, k) => <Btn key={n} onClick={() => go({ step: 'strap', kid: k === 1, on: [] })}>{`${n}이에요`.replace('어린이이에요', '어린이예요')}</Btn>)}
      {s === 'strap' && <><Ticks legend="입은 다음에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'lift' })}>끈을 조였어요</Btn></>}
      {s === 'lift' && <><Btn onClick={() => go({ step: 'on' })}>안 올라와요</Btn><Btn onClick={() => go({ step: 'big' })}>턱까지 올라와요</Btn></>}
      {s === 'big' && <Btn main onClick={() => go({ step: 'strap', on: [] })}>작은 것으로 바꿨어요</Btn>}
      {(s === 'size' || s === 'strap') && <Btn onClick={() => go({ step: 'no' })}>안 입겠대요</Btn>}
      {s === 'on' && <Btn onClick={() => go({ step: 'bare' })}>바다에서 벗었어요</Btn>}
      {bad && <Btn main onClick={() => go({ step: 'size', on: [] })}>입으시겠대요</Btn>}
      {s === 'on' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 엉킨 줄 풀기 ── */

/** 누구 탓인지 묻지 않는다. 정한 시간이 지나면 한 줄을 자르고, 스크루에 걸리면 엔진부터 끈다. */
export function LineTangle({ thumb = false, most = 3, number = '119' }: P & { /** 풀어 보는 시간(분) */ most?: number; number?: string } = {}) {
  type V = { step: 'ask' | 'hold' | 'loose' | 'cut' | 'done' | 'screw' | 'drift' | 'wait'; n: number };
  const start: V = { step: 'ask', n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ hold: { step: 'hold' }, loose: { step: 'loose', n: 1 }, cut: { step: 'cut', n: most }, done: { step: 'done' }, screw: { step: 'screw' }, drift: { step: 'drift' }, wait: { step: 'wait' } })), { v, go } = desk, s = v.step;
  const bad = s === 'screw' || s === 'drift', under = bad || s === 'wait', free = s === 'done';
  const say = { ask: '줄이 어디에 걸렸나요?', hold: '두 분 다 감기를 멈춰요', loose: `${most - v.n}분 더 풀어 봐요`, cut: '한 줄만 잘라요', done: '다시 줄을 내려요', screw: '엔진을 바로 꺼요', drift: '물에 들어가지 않아요', wait: '닻을 내리고 기다려요' }[s];
  const sub = { ask: '누구 탓인지는 묻지 않아요', hold: '줄을 늦춰야 매듭이 풀려요', loose: '바늘이 어디 있는지부터 봐요', cut: '자를 줄은 선장이 정하고 새 채비를 드려요', done: '옆 사람과 차례로 내려요', screw: '줄을 손으로 당기지 않아요', drift: `${number}에 전화해 배가 선 자리를 말해요`, wait: '모두 구명조끼를 입었는지 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ hold: '멈추기', loose: '푸는 중', cut: '자르기', done: '풀림', screw: '스크루', drift: '엔진 끔', wait: '기다림' }} off="할 차례는 이 기기에 남아 있어요." over="엉킨 줄" say={say} sub={sub} big={bad} h={204}
      label={under ? `줄이 스크루에 걸림. 엔진 ${s === 'screw' ? '켜짐' : '꺼짐'}${s === 'wait' ? '. 닻을 내림' : ''}` : `낚싯줄 두 개 ${s === 'ask' ? '보기 전' : free ? '안 엉킴' : '엉킴'}${s === 'loose' || s === 'cut' ? `. 푼 시간 ${v.n}분, 정한 시간 ${most}분` : ''}`}
      pic={under ? <>
        <Boat x={60} y={126} k={bad ? 'off' : 'body'} /><D k="go" w={5} d={sea(110, 250, 410)} />
        <D w={6} d="M86 126V156" /><D k={s === 'screw' ? 'off' : 'sheet'} w={5} d="M86 156Q60 134 56 156Q60 178 86 156Q112 134 116 156Q112 178 86 156Z" />
        <D k="bad" w={4} d="M210 90Q190 190 120 176Q70 196 62 150Q90 130 104 168Q80 180 76 146" />
        {s === 'wait' && <><D w={5} d="M236 90L290 168" /><D k="go" w={7} d="M290 150V188M276 158H304M266 172Q270 190 290 190Q310 190 314 172" /></>}
        {bad && <><Dot x={350} y={40} r={30} k={s === 'screw' ? 'off' : 'sheet'} /><D k={s === 'screw' ? 'bad' : 'line'} w={7} d={s === 'screw' ? 'M350 22V42' : 'M336 26L364 54'} /><T x={350} y={84}>엔진</T></>}
      </> : <>
        <D k="body" w={5} d="M14 74H406L388 104H32Z" /><Man x={110} y={74} k={s === 'ask' ? 'sheet' : 'full'} /><Man x={260} y={74} k={s === 'ask' ? 'sheet' : 'full'} />
        <D k="go" w={4} d={sea(118)} />
        <D w={5} d="M124 46L168 24M274 46L318 24" />
        {free ? <D w={4} d="M168 24V184M318 24V184" /> : <><D k={s === 'ask' ? 'soft' : 'line'} dash={s === 'ask'} w={4} d="M168 24V112Q176 140 250 152" />{s !== 'cut' && <D k={s === 'ask' ? 'soft' : 'line'} dash={s === 'ask'} w={4} d="M318 24V112Q312 140 236 152" />}{s === 'cut' && <D k="soft" dash w={4} d="M318 24V112Q312 140 236 152" />}<D k={s === 'ask' ? 'soft' : 'bad'} dash={s === 'ask'} w={5} d="M222 152Q236 132 250 150Q262 168 240 172Q220 170 230 152Q246 140 258 158" /></>}
        {(s === 'loose' || s === 'cut') && <><Bar x={24} end={140} y={174} part={v.n / most} k={s === 'cut' ? 'bad' : 'go'} /><T x={82} y={146}>{`${v.n} / ${most}분`}</T></>}
        {s === 'cut' && <D k="go" w={6} d="M300 72L336 90M300 90L336 72" />}{free && <><Dot x={168} y={186} r={8} k="ink" /><Dot x={318} y={186} r={8} k="ink" /></>}
      </>}>
      {s === 'ask' && <Btn onClick={() => go({ step: 'hold' })}>줄끼리 엉켰어요</Btn>}
      {s === 'hold' && <Btn main onClick={() => go({ step: 'loose', n: 0 })}>두 분 다 멈췄어요</Btn>}
      {s === 'loose' && <><Count name="푼 시간" n={v.n} max={most} unit="분" thumb={thumb} onSet={(n) => go(n >= most ? { n, step: 'cut' } : { n }, n >= most)} /><Btn onClick={() => go({ step: 'done' })}>풀렸어요</Btn></>}
      {s === 'cut' && <Btn main onClick={() => go({ step: 'done' })}>한 줄을 잘라 걷었어요</Btn>}
      {!under && !free && <Btn onClick={() => go({ step: 'screw' })}>스크루에 걸렸어요</Btn>}
      {s === 'screw' && <Btn main onClick={() => go({ step: 'drift' })}>엔진을 껐어요</Btn>}
      {s === 'drift' && <Btn main onClick={() => go({ step: 'wait' })}>전화했어요</Btn>}
      {(free || s === 'wait') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 박힌 바늘 ── */

const WRAP = ['추와 줄을 잘랐어요', '바늘이 안 움직이게 감쌌어요', '파상풍 주사를 언제 맞았는지 여쭤봤어요'];

/** 배에서 바늘을 빼지 않는다. 눈이면 덮고 눕혀 바로 돌아간다. */
export function HookStuck({ thumb = false, checks = WRAP, number = '119' }: P & { checks?: string[]; number?: string } = {}) {
  type V = { step: 'ask' | 'eye' | 'wrap' | 'blood' | 'turn' | 'done'; on: string[]; /** 눈이나 피로 급한지 */ now: boolean };
  const start: V = { step: 'ask', on: [], now: false };
  const desk = useDesk<V>(() => start, at<V>({ eye: { step: 'eye', now: true }, wrap: { step: 'wrap', on: checks.slice(0, 1) }, ready: { step: 'wrap', on: checks }, blood: { step: 'blood', now: true }, turn: { step: 'turn', now: true }, done: { step: 'done' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'eye' || s === 'blood' || s === 'turn', eye = s === 'eye';
  const say = { ask: '바늘이 어디에 박혔나요?', eye: '바늘을 건드리지 않아요', wrap: left ? '빼지 말고 감싸요' : '이제 병원으로 가요', blood: '바늘 둘레를 눌러요', turn: '바로 항구로 돌아가요', done: '병원에서 빼요' }[s];
  const sub = { ask: '당기거나 비틀지 않아요', eye: '눕혀요. 눈이면 컵으로 덮고 누르지 않아요', wrap: left ? `볼 것이 ${left}가지 남았어요` : '병원에서는 마취하고 빼요', blood: '바늘은 누르지 않아요. 눈이면 아예 누르지 말고 컵으로 덮어요', turn: `${number}에 전화해 구급차를 항구로 불러요`, done: '그날 안에 가고 빨갛게 부으면 다시 보여요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ eye: '눈', wrap: '감싸는 중', ready: '다 감쌈', blood: '피가 남', turn: '돌아가는 중', done: '병원' }} off="할 차례는 이 기기에 남아 있어요." over="박힌 바늘" say={say} sub={sub} big={bad} h={196}
      label={`바늘이 박힌 데: ${s === 'ask' ? '고르기 전' : eye ? '눈이나 얼굴' : '몸'}. 바늘은 빼지 않음${s === 'wrap' ? `. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지` : s === 'blood' ? '. 피가 많이 남' : s === 'turn' ? '. 배가 돌아가는 중' : ''}`}
      pic={s === 'turn' ? <><Boat x={150} y={144} k="off" /><D k="bad" w={6} d={sea(158)} /><D k="bad" w={8} d="M126 100H50M68 82L50 100L68 118" /></> : <>
        {eye ? <><D k="off" w={6} d="M40 104Q130 20 220 104Q130 188 40 104Z" /><Dot x={130} y={104} r={30} k="red" /><D k="sel" w={6} d="M290 150V70Q292 50 336 50Q380 50 382 70V150Z" /><D k="go" w={7} d="M276 106H244M256 94L244 106L256 118" /></> : <>
          <D k={bad ? 'off' : 'sheet'} w={5} d="M20 76H250Q292 78 292 110Q292 142 250 144H20Z" /><D w={4} d="M262 94Q280 96 282 112" />
          <D k={bad ? 'bad' : 'line'} w={7} d="M170 20V96Q170 122 192 122Q214 122 214 100L204 110" /><Dot x={170} y={14} r={7} />
          {(s === 'ask' || (s === 'wrap' && !v.on.includes(checks[0]))) && <D k="soft" w={4} dash d="M178 10Q260 0 330 40V150" />}{s === 'ask' && <Dot x={330} y={160} r={12} k="ink" />}
          {((s === 'wrap' && v.on.includes(checks[1])) || s === 'done') && <D k="sel" w={5} d={`${box(112, 68, 36, 84)}${box(228, 68, 30, 84)}`} />}
          {s === 'blood' && <><Dot x={192} y={160} r={9} k="red" /><Dot x={172} y={176} r={7} k="red" /><Dot x={212} y={178} r={7} k="red" /><D k="go" w={7} d="M120 30V62M108 50L120 62L132 50M262 30V62M250 50L262 62L274 50" /></>}
          {s === 'done' && <><D k="sheet" d={phone(326, 60, 76, 76, 8)} /><D k="go" w={12} d="M364 76V120M342 98H386" /></>}
        </>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'wrap', on: [], now: false })}>손이나 팔, 다리예요</Btn><Btn onClick={() => go({ step: 'eye', now: true })}>눈이나 얼굴, 목이에요</Btn></>}
      {eye && <Btn main onClick={() => go({ step: 'turn' })}>눕혔어요</Btn>}
      {s === 'wrap' && <><Ticks legend="병원에 가기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>병원에 가기로 했어요</Btn></>}
      {(s === 'ask' || s === 'wrap') && <Btn onClick={() => go({ step: 'blood', now: true })}>피가 많이 나요</Btn>}
      {s === 'blood' && <Btn main onClick={() => go({ step: 'turn' })}>누르고 있어요</Btn>}
      {(s === 'turn' || s === 'done') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 물고기 가시에 쏘임 ── */

/** 재지 않은 물이나 너무 뜨거운 물에는 담그지 않는다. 숨이 답답하면 어느 때든 전화한다. */
export function FishSting({ thumb = false, low = 40, hot = 45, soak = 30, most = 60, number = '119' }: P & { /** 담글 수 있는 물(도) */ low?: number; hot?: number; /** 한 번 담그는 시간(분) */ soak?: number; /** 병원에 갈 때까지의 시간(분) */ most?: number; number?: string } = {}) {
  type V = { step: 'ask' | 'water' | 'soak' | 'feel' | 'done' | 'clinic' | 'call'; t: number | null; n: number; deep: boolean };
  const start: V = { step: 'ask', t: null, n: 0, deep: false };
  const desk = useDesk<V>(() => start, at<V>({ water: { step: 'water' }, hot: { step: 'water', t: 50 }, warm: { step: 'water', t: 43 }, soak: { step: 'soak', t: 43, n: 10 }, feel: { step: 'feel', t: 43, n: soak }, done: { step: 'done', n: soak }, clinic: { step: 'clinic', deep: true }, call: { step: 'call' } })), { v, go } = desk, s = v.step;
  const over = v.t !== null && v.t > hot, cold = v.t !== null && v.t < low, end = s === 'feel' ? v.n : v.n < soak ? soak : most, bad = s === 'call' || (s === 'water' && over);
  const say = { ask: '가시가 박혀 있나요?', water: v.t === null ? '물의 온도를 재요' : over ? '너무 뜨거워요' : cold ? '물이 미지근해요' : '이제 담가요', soak: `${end - v.n}분 더 담가요`, feel: '아픔이 줄었나요?', done: '상처를 깨끗이 씻어요', clinic: '병원으로 가요', call: `${number}에 바로 전화해요` }[s];
  const sub = { ask: '맨손으로 물고기와 가시를 만지지 않아요', water: v.t === null ? '쏘인 사람은 뜨거운 줄 모를 수 있어요' : over ? `찬물을 섞어 ${hot}도 아래로 맞춰요` : cold ? `${low}도가 되게 더운물을 섞어요` : '쏘이지 않은 손도 함께 넣어 봐요', soak: '물이 식으면 다시 재고 더운물을 섞어요', feel: '얼음은 대지 않아요', done: '붓거나 열이 나면 병원에 가요', clinic: v.deep ? '깊은 가시는 배에서 파내지 않아요' : '쏜 물고기의 사진을 보여 드려요', call: '눕히고 숨을 봐요. 배를 항구로 돌려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ water: '물 재기', hot: '뜨거움', warm: '맞음', soak: '담그는 중', feel: '물어보기', done: '줄어듦', clinic: '병원', call: '숨이 답답함' }} off="센 시간은 이 기기에 남아 있어요." over="가시에 쏘임" say={say} sub={sub} big={bad} h={204}
      label={{ ask: '가시가 있는 물고기와 쏘인 손', water: `물 온도 ${v.t === null ? '안 잼' : `${v.t}도`}, 맞는 온도 ${low}도부터 ${hot}도까지`, soak: `담근 시간 ${v.n}분, 정한 시간 ${end}분`, feel: `담근 시간 ${v.n}분`, done: '아픔이 줄어듦', clinic: '병원에 감', call: '숨이 답답함. 전화함' }[s]}
      pic={s === 'ask' ? <>
        <D k="body" w={5} d="M40 122Q110 60 200 110L244 78V166L200 134Q110 184 40 122Z" /><Dot x={76} y={114} r={6} k="ink" /><D k="bad" w={6} d="M100 86L96 52M124 82L124 44M148 84L154 50M172 92L182 62" /><D k="sheet" w={5} d="M404 84H330Q300 86 300 108Q300 130 330 132H404" /><Dot x={324} y={108} r={8} k="red" />
      </> : s === 'done' ? <><D k="sheet" w={5} d="M30 70H190Q230 72 230 104Q230 136 190 138H30Z" /><D k="sel" w={5} d={box(96, 62, 46, 84)} /><D k="go" w={12} d="M284 104L314 134L374 70" /></> : s === 'clinic' || s === 'call' ? <>
        <Boat x={30} y={146} k={bad ? 'off' : 'body'} /><D k={bad ? 'bad' : 'go'} w={6} d={sea(160, 10, 290)} /><D k={bad ? 'bad' : 'go'} w={7} d="M224 84H290M276 70L290 84L276 98" />{bad ? <><D k="off" w={6} d={phone(326, 30, 66, 120, 12)} /><T x={359} y={90}>{number}</T></> : <><D k="sheet" d={phone(318, 48, 84, 84, 8)} /><D k="go" w={12} d="M360 66V114M336 90H384" /></>}
      </> : <>
        <D k={bad ? 'off' : 'sel'} w={5} d="M24 100H196L176 186H44Z" /><D k={v.t === null ? 'soft' : bad ? 'bad' : 'go'} w={5} d="M60 78Q50 66 60 56Q70 46 60 34M110 78Q100 66 110 56Q120 46 110 34M160 78Q150 66 160 56Q170 46 160 34" />
        {s === 'water' ? <><D k="soft" w={10} d="M240 130H396" /><D k="go" w={14} d={`M${Math.round(240 + (low - 30) * 5.2)} 130H${Math.round(240 + (hot - 30) * 5.2)}`} />{v.t !== null && <D k={over ? 'off' : 'ink'} w={4} d={`M${Math.round(240 + (v.t - 30) * 5.2)} 114L${Math.round(230 + (v.t - 30) * 5.2)} 94H${Math.round(250 + (v.t - 30) * 5.2)}Z`} />}<T x={v.t === null ? 318 : Math.min(384, Math.round(240 + (v.t - 30) * 5.2))} y={74}>{v.t === null ? '안 잼' : `${v.t}도`}</T><T x={Math.round(236 + (low - 30) * 5.2)} y={160}>{low}</T><T x={Math.round(246 + (hot - 30) * 5.2)} y={160}>{hot}</T></> : <><D k="sheet" w={5} d="M86 40H134V124Q134 150 110 150Q86 150 86 124Z" /><Dot x={110} y={128} r={7} k="red" /><Bar x={240} end={390} y={130} part={v.n / end} /><D w={6} d="M390 114V146" /><T x={316} y={92}>{`${v.n} / ${end}분`}</T></>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'water' })}>집게로 뺐어요</Btn><Btn onClick={() => go({ step: 'water' })}>안 박혔어요</Btn><Btn onClick={() => go({ step: 'clinic', deep: true })}>깊이 박혔어요</Btn></>}
      {s === 'water' && <><Reading name="물 온도" n={v.t} base={50} min={30} max={60} step={1} unit="도" thumb={thumb} onSet={(t) => go({ t }, false)} /><Btn main off={v.t === null || over || cold} onClick={() => go({ step: 'soak' })}>손을 담갔어요</Btn></>}
      {s === 'soak' && <><Count name="담근 시간" n={v.n} max={most} step={10} unit="분" thumb={thumb} onSet={(n) => go(n >= end ? { n, step: 'feel' } : { n }, n >= end)} /><Btn onClick={() => go({ step: 'water', t: null })}>물이 식었어요</Btn></>}
      {s === 'feel' && <><Btn onClick={() => go({ step: 'done' })}>줄었어요</Btn><Btn onClick={() => go(v.n >= most ? { step: 'clinic', deep: false } : { step: 'water', t: null })}>아직 아파요</Btn></>}
      {s !== 'call' && <Btn onClick={() => go({ step: 'call' })}>숨이 답답하대요</Btn>}
      {(s === 'done' || s === 'clinic' || s === 'call') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 사람이 물에 빠짐 ── */

/** 한 번에 하나씩 크게 보인다. 안 보인다는 단추는 건질 때까지 늘 둔다. */
export function ManOver({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type V = { step: 'stop' | 'throw' | 'call' | 'near' | 'lift' | 'lost' | 'ask' | 'warm' | 'press'; /** 사람이 안 보이기 전에 하던 일 */ from: 'stop' | 'throw' | 'call' | 'near' };
  const start: V = { step: 'stop', from: 'near' };
  const desk = useDesk<V>(() => start, at<V>({ throw: { step: 'throw' }, call: { step: 'call' }, near: { step: 'near' }, lift: { step: 'lift' }, lost: { step: 'lost' }, ask: { step: 'ask' }, warm: { step: 'warm' }, press: { step: 'press' } })), { v, go } = desk, s = v.step;
  const say = { stop: '엔진을 중립에 둬요', throw: '구명환을 던져요', call: `${number}에 전화해요`, near: '천천히 다가가요', lift: '엔진을 끄고 올려요', lost: '빠진 자리를 표시해요', ask: '숨을 쉬나요?', warm: '젖은 옷을 벗기고 덮어요', press: '가슴을 눌러요' }[s];
  const sub = { stop: '스크루가 사람 반대쪽으로 가게 돌려요', throw: '한 분은 손가락으로 계속 가리켜요', call: '배가 있는 자리와 빠진 때를 말해요', near: '바람을 안고 가요. 따라 뛰어들지 않아요', lift: '배 뒤쪽 사다리로 눕힌 채 올려요', lost: `${number}에 알리고 둘레를 천천히 돌아요`, ask: '가슴이 오르내리는지 봐요', warm: '멀쩡해 보여도 병원에 가요', press: `${number}에서 시키는 대로 이어서 해요` }[s];
  const aboard = s === 'ask' || s === 'warm' || s === 'press', idle = s === 'stop' || (s === 'lost' && v.from === 'stop'), ring = !idle && !aboard, px = { stop: 330, throw: 330, call: 330, near: 290, lift: 268, lost: 330 }[s as 'stop'] ?? 0, calm = s === 'warm';
  return (
    <Page desk={desk} thumb={thumb} more={{ throw: '던지기', call: '전화', near: '다가가기', lift: '올리기', lost: '안 보임', ask: '올린 뒤', warm: '숨을 쉼', press: '숨을 안 쉼' }} off="전화가 안 되면 배의 무전으로 알려요." over="사람이 빠졌어요" say={say} sub={sub} big h={204}
      label={aboard ? `빠진 사람을 배에 올림${s === 'press' ? '. 숨을 안 쉼' : calm ? '. 숨을 쉼' : ''}` : `${s === 'lost' ? '빠진 사람이 안 보임' : '사람이 물에 있음'}. 구명환 ${ring ? '던짐' : '안 던짐'}. 엔진 ${s === 'lift' ? '꺼짐' : idle ? '돌고 있음' : '중립'}`}
      pic={aboard ? <>
        <D k="body" w={5} d="M14 138H406L380 186H40Z" /><D k={calm ? 'sel' : 'off'} w={5} d={phone(130, 100, 170, 34, 14)} /><Dot x={108} y={116} r={18} k={calm ? 'sheet' : 'off'} /><Man x={s === 'press' ? 212 : 350} y={s === 'press' ? 98 : 136} />
        {s === 'press' && <D k="bad" w={8} d="M266 46V88M250 72L266 88L282 72" />}{s === 'ask' && <D k="soft" w={6} d="M108 84Q98 72 108 62Q118 52 108 40" />}{calm && <D k="go" w={9} d="M196 60L214 78L250 40" />}
      </> : <>
        <Boat x={s === 'near' ? 54 : s === 'lift' ? 36 : 20} y={140} /><D k="go" w={6} d={sea(154)} /><Man x={s === 'lift' ? 190 : 150} y={102} />
        {s === 'lost' ? <><Dot x={330} y={130} r={22} k="soft" dash w={5} /><D k="bad" w={7} d="M330 168V192M318 180H342" /></> : <><Dot x={px} y={120} r={15} k="off" w={5} /><D k="bad" w={6} d={`M${px - 14} 142L${px - 28} 112M${px + 14} 142L${px + 28} 112`} /></>}
        {ring && s !== 'lift' && <><Ring x={s === 'lost' ? 268 : px - 54} y={148} /><D w={4} d={`M164 74Q200 90 ${s === 'lost' ? 256 : px - 66} 132`} /></>}
        {s === 'stop' && <><D k="bad" w={6} d="M34 168Q12 150 10 168Q12 186 34 168Q56 150 58 168Q56 186 34 168Z" /><D k="off" w={6} d={phone(232, 16, 60, 60, 10)} /><T x={262} y={46}>N</T></>}
        {s === 'call' && <><D k="sel" w={5} d={phone(222, 6, 54, 86, 10)} /><T x={249} y={50}>{number}</T></>}
        {s === 'near' && <D k="go" w={7} d="M214 48H262M248 34L262 48L248 62" />}{s === 'lift' && <D k="go" w={6} d="M212 100V166M228 100V166M212 116H228M212 134H228M212 152H228" />}
      </>}>
      {s === 'stop' && <Btn main onClick={() => go({ step: 'throw' })}>중립에 뒀어요</Btn>}
      {s === 'throw' && <Btn main onClick={() => go({ step: 'call' })}>구명환을 던졌어요</Btn>}
      {s === 'call' && <Btn main onClick={() => go({ step: 'near' })}>전화했어요</Btn>}
      {s === 'near' && <Btn main onClick={() => go({ step: 'lift' })}>사람 옆에 왔어요</Btn>}
      {s === 'lift' && <Btn main onClick={() => go({ step: 'ask' })}>배에 올렸어요</Btn>}
      {s === 'lost' && <Btn main onClick={() => go({ step: v.from })}>다시 보여요</Btn>}
      {!aboard && s !== 'lost' && <Btn onClick={() => go({ step: 'lost', from: s === 'stop' || s === 'throw' || s === 'call' ? s : 'near' })}>사람이 안 보여요</Btn>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'warm' })}>숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn></>}
      {calm && <Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬어요</Btn>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'warm' })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go(start)}>구조대에 맡겼어요</Btn></>}
      {calm && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 돌아갈 기름 남기기 ── */

/** 셋으로 나눠 하나는 가는 데, 하나는 오는 데 쓰고 하나는 남긴다. 금에 닿으면 더 멀리 가지 않는다. */
export function FuelBack({ thumb = false, full = 300, step = 50, number = '119' }: P & { /** 기름통의 크기(L) */ full?: number; /** 한 번에 바꾸는 양(L) */ step?: number; number?: string } = {}) {
  type V = { step: 'gauge' | 'out' | 'turn' | 'home' | 'low' | 'smell' | 'in'; n: number | null };
  const a = Math.round((full * 2) / 3), b = Math.round(full / 3), start: V = { step: 'gauge', n: null };
  const desk = useDesk<V>(() => start, at<V>({ short: { n: full - step }, full: { n: full }, out: { step: 'out', n: full - step }, turn: { step: 'turn', n: a }, home: { step: 'home', n: a - step }, low: { step: 'low', n: b }, smell: { step: 'smell', n: full - step }, in: { step: 'in', n: b + step } })), { v, go } = desk, s = v.step;
  const n = v.n ?? 0, short = v.n !== null && n < full, bad = s === 'low' || s === 'smell', sea0 = s === 'out' || s === 'home';
  const say = { gauge: v.n === null ? '남은 기름을 재요' : short ? '가득 채우고 떠나요' : '이제 떠날 수 있어요', out: `${n - a}L 더 쓰면 돌아가요`, turn: '이제 돌아가요', home: '항구로 바로 가요', low: '남겨 둔 기름을 써요', smell: '엔진을 끄고 불을 켜지 않아요', in: '쓴 기름을 적어 둬요' }[s];
  const sub = { gauge: v.n === null ? '눈금과 막대로 함께 봐요' : short ? `${full - n}L를 더 넣어요` : '셋으로 나눠 하나는 남겨 둬요', out: `${a}L가 남으면 뱃머리를 돌려요`, turn: '고기가 잘 물어도 더 나가지 않아요', home: `${b}L는 쓰지 않고 남겨 둬요`, low: `가까운 항구로 가고 ${number}에 미리 알려요`, smell: `뚜껑을 열어 두고 모두 앞쪽으로 가요. ${number}에 전화해요`, in: '다음 배를 위해 가득 채워요' }[s];
  const Y = (x: number) => Math.round(184 - (x / full) * 160);
  return (
    <Page desk={desk} thumb={thumb} more={{ short: '덜 참', full: '가득', out: '나가는 중', turn: '돌아갈 때', home: '오는 중', low: '모자람', smell: '기름 냄새', in: '들어옴' }} off="적은 기름은 이 기기에 남아 있어요." over="배의 기름" say={say} sub={sub} big={bad || s === 'turn'} h={204}
      label={`남은 기름 ${v.n === null ? '안 잼' : `${n}L`}, 기름통 ${full}L. 돌아갈 금 ${a}L, 남겨 둘 금 ${b}L${s === 'smell' ? '. 기름 냄새가 남' : ''}`}
      pic={<>
        <D k={bad ? 'off' : 'sheet'} w={5} d={box(26, 24, 96, 160)} />{v.n !== null && n > 0 && <D k={s === 'low' ? 'red' : 'full'} d={box(32, Y(n), 84, 184 - Y(n) - 6)} />}
        <D w={5} d={`M18 ${Y(a)}H134M18 ${Y(b)}H134`} /><T x={170} y={Y(a)}>{`${a}L`}</T><T x={170} y={Y(b)}>{`${b}L`}</T><T x={74} y={10}>{v.n === null ? '안 잼' : `${n}L`}</T>
        <D k="soft" w={5} d="M226 150H402" /><D w={6} d="M226 120V170M214 120H238" /><D k={bad ? 'bad' : 'go'} w={5} d={sea(178, 214, 400)} />
        {s === 'smell' ? <><D k="off" w={6} d="M316 34L364 116H268Z" /><D k="bad" w={8} d="M316 60V88M316 100V103" /></> : s === 'gauge' || s === 'in' ? <D k="sel" w={5} d="M238 128H300L290 146H248Z" /> : <><D k={bad ? 'off' : 'sel'} w={5} d={`M${s === 'out' || s === 'turn' ? 330 : 280} 124H${s === 'out' || s === 'turn' ? 392 : 342}L${s === 'out' || s === 'turn' ? 382 : 332} 146H${s === 'out' || s === 'turn' ? 340 : 290}Z`} /><D k={bad ? 'bad' : 'go'} w={7} d={s === 'out' ? 'M280 80H350M336 66L350 80L336 94' : 'M350 80H280M294 66L280 80L294 94'} /></>}
      </>}>
      {s === 'gauge' && <><Reading name="남은 기름" n={v.n} base={full - step} min={0} max={full} step={step} unit="L" thumb={thumb} onSet={(x) => go({ n: x }, false)} /><Btn main off={v.n === null || short} onClick={() => go({ step: 'out' })}>떠났어요</Btn></>}
      {sea0 && <Count name="남은 기름" n={n} min={0} max={full} step={step} unit="L" thumb={thumb} onSet={(x) => { const hit = s === 'out' ? x <= a : x <= b; go(hit ? { n: x, step: s === 'out' ? 'turn' : 'low' } : { n: x }, hit); }} />}
      {s === 'turn' && <Btn main onClick={() => go({ step: n <= b ? 'low' : 'home' })}>뱃머리를 돌렸어요</Btn>}
      {(s === 'home' || s === 'low') && <Btn onClick={() => go({ step: 'in' })}>항구에 들어왔어요</Btn>}
      {s !== 'smell' && s !== 'in' && <Btn onClick={() => go({ step: 'smell' })}>기름 냄새가 나요</Btn>}
      {(s === 'smell' || s === 'in') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

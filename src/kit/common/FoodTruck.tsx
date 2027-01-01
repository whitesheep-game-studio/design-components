import { Chips } from './desk';
import type { P } from './desk';
import { Btn, Count, useDesk } from './PrintShop';
import { D, Dot, Page, T, Ticks, at, box, phone } from './PhoneFix';
import type { K } from './PhoneFix';

/*
 * WSDS 1.78.0 푸드트럭 8종.
 * 거리, 시간, 온도, 전기, 물의 양은 지어낸 예시이고 앱이 넘긴다.
 * 불과 가스 앞에서는 장사보다 사람이 먼저다.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
/** 한도에 눈금이 있는 줄. 길이는 110이다. */
const Bar = ({ x, y, part, tick, bad }: { x: number; y: number; part: number; tick: number; bad?: boolean }) => <><D k="soft" w={6} d={`M${x} ${y}H${x + 110}`} />{part > 0 && <D k={bad ? 'bad' : 'go'} w={12} d={`M${x} ${y}H${r1(x + 110 * Math.min(1, part))}`} />}<D w={5} d={`M${r1(x + 110 * tick)} ${y - 12}V${y + 12}`} /></>;
/** 옆에서 본 트럭. 너비 164, 높이 100이고 바퀴 밑이 y + 100이다. */
const Truck = ({ x, y, k = 'body', open = true }: { x: number; y: number; k?: K; open?: boolean }) => <>
  <D k={k} w={k === 'body' ? 4 : 6} d={`M${x} ${y + 86}V${y + 16}Q${x} ${y + 6} ${x + 10} ${y + 6}H${x + 118}V${y + 30}H${x + 146}Q${x + 152} ${y + 30} ${x + 156} ${y + 40}L${x + 164} ${y + 60}V${y + 86}Z`} />
  <D k="sheet" d={box(x + 22, y + 24, 70, 28)} />{open && <D w={6} d={`M${x + 18} ${y + 22}H${x + 96}`} />}
  <D k="sheet" d={`M${x + 126} ${y + 38}H${x + 144}L${x + 150} ${y + 56}H${x + 126}Z`} />
  <Dot x={x + 34} y={y + 88} r={12} k="ink" /><Dot x={x + 132} y={y + 88} r={12} k="ink" />
</>;
/** 물결 모양의 김이나 냄새 */
const wave = (x: number, y: number) => `M${x} ${y}Q${x - 12} ${y - 12} ${x} ${y - 22}Q${x + 12} ${y - 32} ${x} ${y - 42}`;
/** 바닥이 y인 불꽃 */
const flame = (x: number, y: number, h: number) => `M${x} ${y - h}Q${x + h * 0.6} ${r1(y - h * 0.3)} ${x} ${y}Q${r1(x - h * 0.6)} ${r1(y - h * 0.3)} ${x} ${y - h}Z`;

/* ── 가스통 바꾸기 ── */

const TIED = ['불을 모두 껐어요', '빈 통의 밸브를 잠갔어요', '새 통을 세워서 묶었어요'];

/** 이은 데마다 비눗물을 바른다. 거품이 커지면 불을 켜지 않는다. */
export function GasSwap({ thumb = false, checks = TIED, tries = 2, fire = '119' }: P & { checks?: string[]; /** 이만큼 새면 그만하고 부른다 */ tries?: number; fire?: string } = {}) {
  type V = { step: 'ready' | 'soap' | 'leak' | 'call' | 'clear' | 'out'; on: string[]; n: number };
  const start: V = { step: 'ready', on: [], n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ tied: { on: checks }, soap: { step: 'soap', on: checks }, leak: { step: 'leak', on: checks, n: 1 }, call: { step: 'call', on: checks, n: tries }, clear: { step: 'clear', on: checks }, out: { step: 'out' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'leak' || s === 'call' || s === 'out';
  const say = { ready: left ? '통을 잇기 전에 봐요' : '이제 새 통을 이어요', soap: '비눗물을 바르고 밸브를 열어요', leak: '밸브를 잠그고 다시 조여요', call: '쓰지 말고 가스 가게를 불러요', clear: '본 시각을 적고 불을 켜요', out: '모두 내리고 멀리 가요' }[s];
  const sub = { ready: left ? `볼 것이 ${left}가지 남았어요` : '밸브는 비눗물을 바른 다음에 열어요', soap: '불은 켜지 않고 거품만 봐요', leak: '거품이 커지면 새는 것이에요', call: '밸브를 잠그고 그대로 둬요', clear: '자리를 옮기면 다시 발라 봐요', out: `전기 스위치를 만지지 않아요. 밖에서 ${fire}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ tied: '이을 준비', soap: '비눗물 바름', leak: '거품이 커짐', call: '또 샘', clear: '안 샘', out: '가스 냄새' }} off="본 기록은 이 기기에 남아 있어요." over="가스통 바꾸기" say={say} sub={sub} big={bad} h={200}
      label={`가스통과 불판. 이은 데 ${{ ready: '보기 전', soap: '비눗물 바름', leak: '샘', call: '샘', clear: '새지 않음', out: '냄새 남' }[s]}`}
      pic={<>
        <D k="soft" d="M14 190H406" />
        <D w={8} d="M75 48V38Q75 26 88 26H186Q204 26 204 44V150H232" />
        <D k="ink" d={box(62, 46, 26, 16)} /><D k="body" d={phone(40, 62, 70, 126, 20)} /><T x={75} y={126}>새 통</T>
        {v.on.length === checks.length && <D w={6} d="M34 100H114" />}
        <D k="body" d={box(232, 108, 150, 80)} /><D w={8} d="M262 102H288M326 102H352" /><T x={307} y={148}>불판</T>
        {s === 'clear' && <><D k="go" d={flame(275, 96, 30)} /><D k="go" d={flame(339, 96, 30)} /></>}
        <D k={bad ? 'off' : s === 'clear' ? 'full' : 'sel'} w={6} d={box(138, 12, 32, 28)} /><T x={160} y={100}>이은 데</T>
        {s === 'soap' && [[134, 54, 6], [154, 58, 7], [172, 53, 5]].map(([x, y, r]) => <Dot key={x} x={x} y={y} r={r} k="sel" w={3} />)}
        {(s === 'leak' || s === 'call') && [[130, 58, 11], [154, 64, 14], [180, 57, 10]].map(([x, y, r]) => <Dot key={x} x={x} y={y} r={r} k="off" w={4} />)}
        {s === 'out' && <D k="bad" w={7} d={`${wave(234, 84)}${wave(284, 84)}${wave(334, 84)}`} />}
      </>}>
      {s === 'ready' && <><Ticks legend="잇기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'soap' })}>새 통을 이었어요</Btn></>}
      {s === 'soap' && <><Btn onClick={() => go({ step: 'clear' })}>거품이 안 커져요</Btn><Btn onClick={() => go({ step: v.n + 1 < tries ? 'leak' : 'call', n: v.n + 1 })}>거품이 커져요</Btn></>}
      {s === 'leak' && <Btn main onClick={() => go({ step: 'soap' })}>조이고 다시 발랐어요</Btn>}
      {s !== 'out' && s !== 'clear' && <Btn onClick={() => go({ step: 'out' })}>가스 냄새가 나요</Btn>}
      {(s === 'clear' || s === 'out' || s === 'call') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 발전기 자리 ── */

/** 멀리, 사람 없는 쪽으로 연기를 보낸다. 식은 다음에 기름을 넣는다. */
export function EnginePlace({ thumb = false, least = 6, rest = 15, fire = '119' }: P & { /** 트럭과의 거리(m) */ least?: number; /** 기름을 넣기 전에 식히는 분 */ rest?: number; fire?: string } = {}) {
  type V = { step: 'place' | 'run' | 'cool' | 'air'; n: number; away: boolean; past: number };
  const start: V = { step: 'place', n: 3, away: false, past: 0 };
  const desk = useDesk<V>(() => start, at<V>({ toward: { n: least }, set: { n: least, away: true }, run: { step: 'run', n: least, away: true }, cool: { step: 'cool', n: least, away: true, past: 5 }, cold: { step: 'cool', n: least, away: true, past: rest }, air: { step: 'air', n: least, away: true } })), { v, go } = desk, s = v.step;
  const near = v.n < least, hot = rest - v.past, bad = near || !v.away;
  const say = { place: near ? '트럭에서 더 멀리 둬요' : v.away ? '이제 켜요' : '연기가 사람 쪽으로 가요', run: '트럭 안 경보기를 켜 둬요', cool: hot > 0 ? `${hot}분 더 식혀요` : '이제 기름을 넣어요', air: '바깥 공기로 데리고 나가요' }[s];
  const sub = { place: near ? `${least}m는 떨어뜨려요` : v.away ? '트럭 안이나 천막 안에 들여놓지 않아요' : '배기구를 빈 쪽으로 돌려요', run: '이 연기는 냄새로 알 수 없어요', cool: hot > 0 ? '뜨거울 때 넣으면 불이 붙을 수 있어요' : '흘린 것은 닦고 나서 켜요', air: `발전기를 끄고 ${fire}에 전화해요` }[s];
  const g = 236 - v.n * 16, c = g - 27;
  return (
    <Page desk={desk} thumb={thumb} more={{ toward: '연기가 사람 쪽', set: '켤 준비', run: '켜짐', cool: '식히는 중', cold: '식음', air: '어지러움' }} off="시간은 기기의 시계로 계속 재요." over="발전기 자리" say={say} sub={sub} big={s === 'air'} h={208}
      label={`트럭과 발전기 사이 ${v.n}m, 정한 거리 ${least}m. 연기는 ${v.away ? '빈 쪽' : '사람 쪽'}으로 나감`}
      pic={<>
        <D k="soft" d="M14 160H406" /><Truck x={238} y={58} k={s === 'air' ? 'off' : 'body'} />
        {(s === 'place' || s === 'run') && <><D k="soft" dash d={`M${236 - least * 16} 56V160`} /><T x={236 - least * 16} y={42}>{`${least}m`}</T></>}
        <D k={s === 'air' || s === 'cool' ? 'sheet' : bad ? 'off' : 'sel'} w={s === 'place' ? 6 : 4} d={box(g - 54, 120, 54, 38)} /><D w={5} d={`M${g - 44} 120V112H${g - 10}V120`} />
        {s === 'place' || s === 'run' ? <D k={v.away ? 'go' : 'bad'} w={6} d={v.away ? `M${c + 20} 92H${c - 22}M${c - 12} 82L${c - 22} 92L${c - 12} 102` : `M${c - 20} 92H${c + 22}M${c + 12} 82L${c + 22} 92L${c + 12} 102`} /> : null}
        <D k={near ? 'bad' : 'go'} w={6} d={`M${g} 176H236M${g} 168V184M236 168V184`} /><T x={Math.min(200, g + v.n * 8)} y={198}>{`${v.n}m`}</T>
        {s === 'cool' && <><T x={85} y={14}>{`${v.past} / ${rest}분`}</T><Bar x={30} y={66} part={v.past / rest} tick={1} /></>}
        {s === 'air' && <><D k="bad" w={6} d={`${wave(284, 56)}${wave(320, 56)}`} /><Dot x={190} y={112} r={10} k="full" /><D k="full" d="M178 158V138Q178 126 190 126Q202 126 202 138V158Z" /></>}
      </>}>
      {s === 'place' && <><Count name="트럭과의 거리" n={v.n} min={1} max={10} unit="m" thumb={thumb} onSet={(n) => go({ n }, false)} /><Chips legend="배기구 방향" all={['사람 쪽', '빈 쪽']} on={[v.away ? '빈 쪽' : '사람 쪽']} onPick={(x) => go({ away: x === '빈 쪽' }, false)} /><Btn main off={bad} onClick={() => go({ step: 'run' })}>발전기 켜기</Btn></>}
      {s === 'run' && <Btn onClick={() => go({ step: 'cool', past: 0 })}>끄고 기름을 넣을래요</Btn>}
      {s === 'cool' && <><Count name="식힌 시간" n={v.past} max={rest} step={5} unit="분" thumb={thumb} onSet={(past) => go({ past }, false)} /><Btn main off={hot > 0} onClick={() => go({ step: 'run' })}>넣고 다시 켰어요</Btn></>}
      {s !== 'air' && s !== 'place' && <Btn onClick={() => go({ step: 'air' })}>어지럽대요</Btn>}
      {(s === 'run' || s === 'air') && <Btn onClick={() => go(start)}>자리 다시 잡기</Btn>}
    </Page>
  );
}

/* ── 전기 나눠 쓰기 ── */

const LOADS: [name: string, watt: number][] = [['냉장고', 300], ['불빛', 100], ['튀김기', 1800], ['커피 기계', 1400], ['데우는 기계', 1100]];

/** 첫째 것은 늘 켜 둔다. 더한 전기가 한도를 넘으면 켜지 못한다. */
export function PlugSum({ thumb = false, loads = LOADS, most = 2400, full = 3000 }: P & { /** 첫째가 늘 켜 두는 것. 다섯까지 */ loads?: typeof LOADS; /** 쓰기로 정한 전기(W) */ most?: number; /** 발전기가 내는 전기(W) */ full?: number } = {}) {
  type V = { step: 'pick' | 'on' | 'trip'; on: string[] };
  const names = loads.map(([x]) => x), start: V = { step: 'pick', on: names.slice(0, 2) };
  const desk = useDesk<V>(() => start, at<V>({ fit: { on: names.slice(0, 3) }, over: { on: names.slice(0, 4) }, cold: { on: names.slice(1, 3) }, on: { step: 'on', on: names.slice(0, 3) }, trip: { step: 'trip', on: [] } })), { v, go } = desk, s = v.step;
  const sum = loads.reduce((a, [x, w]) => a + (v.on.includes(x) ? w : 0), 0), over = sum > most, cold = !v.on.includes(names[0]), top = Math.max(...loads.map(([, w]) => w));
  const big = loads.filter(([x], i) => i && v.on.includes(x)).sort((a, b) => b[1] - a[1])[0]?.[0];
  const say = { pick: over ? '한꺼번에 켜지 못해요' : cold ? `${names[0]}부터 꽂아요` : `${most - sum}W 더 쓸 수 있어요`, on: '센 것부터 하나씩 켜요', trip: '모두 뽑아요' }[s];
  const sub = { pick: over ? `${big}, 끄고 나서 다른 것을 켜요` : cold ? '재료가 상하지 않게 늘 켜 둬요' : `발전기가 내는 ${full}W를 다 쓰지 않아요`, on: '줄을 이어서 길게 늘이지 않아요', trip: `${names[0]}부터 하나씩 다시 꽂아요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ fit: '더 꽂음', over: '너무 많음', cold: '냉장고를 뽑음', on: '켜는 중', trip: '전기가 끊김' }} off="고른 것은 기기에 남아 있어요." over="전기 나눠 쓰기" say={say} sub={sub} big={s === 'trip' || over} h={214}
      label={`켤 것 ${v.on.length ? v.on.join(', ') : '없음'}. 모두 ${sum}W, 정한 전기 ${most}W`}
      pic={<>
        {loads.map(([name, w], i) => {
          const y = 6 + i * 31, on = v.on.includes(name);
          return <g key={name}><D k={on ? (over ? 'off' : 'sel') : 'soft'} dash={!on} w={on ? 4 : 3} d={box(14, y, 372, 26)} /><T x={28} y={y + 13} left>{name}</T><T x={200} y={y + 13}>{`${w}W`}</T>{on && <D k={over ? 'bad' : 'go'} w={10} d={`M256 ${y + 13}H${r1(256 + (w / top) * 116)}`} />}</g>;
        })}
        <T x={28} y={178} left>모두</T><D k="soft" w={6} d="M90 178H370" />{sum > 0 && <D k={over ? 'bad' : 'go'} w={14} d={`M90 178H${r1(90 + 280 * Math.min(1, sum / full))}`} />}<D w={5} d={`M${r1(90 + (280 * most) / full)} 164V192`} /><T x={230} y={204}>{`${sum} / ${most}W`}</T>
      </>}>
      {s === 'pick' && <><Chips legend="꽂을 것" all={names} on={v.on} onPick={(x) => go({ on: names.filter((n) => (n === x ? !v.on.includes(n) : v.on.includes(n))) }, false)} /><Btn main off={over || cold} onClick={() => go({ step: 'on' })}>이대로 켜기</Btn></>}
      {s === 'on' && <><Btn onClick={() => go({ step: 'pick' })}>바꿔 꽂기</Btn><Btn onClick={() => go({ step: 'trip', on: [] })}>전기가 끊겼어요</Btn></>}
      {s === 'trip' && <Btn main onClick={() => go({ step: 'pick', on: names.slice(0, 1) })}>모두 뽑았어요</Btn>}
    </Page>
  );
}

/* ── 물통 둘 보기 ── */

/** 손 씻을 물이 모자라거나 버린 물이 차면 음식을 멈춘다. */
export function TankPair({ thumb = false, clean = 60, waste = 70, hand = 10, line = 60, use = 10 }: P & { /** 깨끗한 물통(L) */ clean?: number; /** 버린 물통(L). 깨끗한 물통보다 크다 */ waste?: number; /** 손 씻을 물로 남길 양 */ hand?: number; /** 버린 물을 비우러 갈 양 */ line?: number; /** 한 번에 쓰는 양 */ use?: number } = {}) {
  type V = { step: 'see' | 'fill' | 'where' | 'drain'; a: number; b: number };
  const start: V = { step: 'see', a: 30, b: 30 };
  const desk = useDesk<V>(() => start, at<V>({ dry: { a: hand }, full: { a: 30, b: line }, fill: { step: 'fill', a: hand, b: 50 }, where: { step: 'where', b: line }, drain: { step: 'drain', b: line } })), { v, go } = desk, s = v.step;
  const dry = v.a <= hand, full = v.b >= line, stop = dry || full;
  const say = { see: full ? '물 쓰기를 멈춰요' : dry ? '음식을 멈추고 물을 채워요' : '이어서 팔아요', fill: '마시는 물 꼭지에서 받아요', where: '어디에 버릴까요?', drain: '빗물받이에 버리지 않아요' }[s];
  const sub = { see: full ? '넘치기 전에 비우러 가요' : dry ? `손 씻을 물 ${hand}L는 남겨야 해요` : `${v.a - hand}L 더 쓸 수 있어요`, fill: '물 받는 호스는 따로 쓰고 바닥에 두지 않아요', where: '기름은 물과 섞지 않고 따로 모아요', drain: '강으로 바로 흘러가요. 오수를 받는 곳을 찾아요' }[s];
  const tank = (x: number, name: string, n: number, all: number, tick: number, bad: boolean, k: K) => { const h = r1((n / all) * 128); return <><T x={x + 65} y={14}>{name}</T><D k={bad ? 'off' : 'sheet'} w={bad ? 6 : 4} d={box(x, 32, 130, 136)} />{n > 0 && <D k={k} d={box(x + 7, 164 - h, 116, h - 3)} />}<D k={bad ? 'bad' : 'line'} dash w={4} d={`M${x - 12} ${r1(164 - (tick / all) * 128)}H${x + 142}`} /><T x={x + 65} y={188}>{`${n} / ${all}L`}</T></>; };
  return (
    <Page desk={desk} thumb={thumb} more={{ dry: '깨끗한 물이 모자람', full: '버린 물이 참', fill: '채우는 중', where: '버릴 곳 묻기', drain: '빗물받이' }} off="마지막으로 적은 물의 양이에요." over="물통 둘" say={say} sub={sub} big={stop && s === 'see' || s === 'drain'} h={202}
      label={`깨끗한 물 ${v.a}L, 남길 물 ${hand}L. 버린 물 ${v.b}L, 비우러 갈 양 ${line}L`}
      pic={<>
        {tank(28, '깨끗한 물', v.a, clean, hand, dry, 'full')}{tank(262, '버린 물', v.b, waste, line, full, 'ink')}
        <D k={stop ? 'soft' : 'go'} w={7} d="M186 100H236M224 88L236 100L224 112" />
      </>}>
      {s === 'see' && <><Btn main off={stop} onClick={() => go({ a: Math.max(0, v.a - use), b: Math.min(waste, v.b + use) })}>{`${use}L 쓰고 적기`}</Btn><Btn onClick={() => go({ step: 'fill' })}>물 채우기</Btn><Btn onClick={() => go({ step: 'where' })}>버린 물 비우기</Btn></>}
      {s === 'fill' && <Btn main onClick={() => go({ step: 'see', a: clean })}>가득 채웠어요</Btn>}
      {s === 'where' && <Btn onClick={() => go({ step: 'drain' })}>길가 빗물받이</Btn>}
      {(s === 'where' || s === 'drain') && <Btn onClick={() => go({ step: 'see', b: 0 })}>오수 받는 곳에 비웠어요</Btn>}
      {(s === 'where' || s === 'fill') && <Btn onClick={() => go({ step: 'see' })}>나중에 하기</Btn>}
    </Page>
  );
}

/* ── 튀김 기름 식히고 가기 ── */

/** 기름이 식고 뚜껑을 잠가야 움직인다. 불이 붙으면 물을 쓰지 않는다. */
export function OilRide({ thumb = false, most = 40, now = 160, fire = '119' }: P & { /** 움직여도 되는 기름 온도(도) */ most?: number; now?: number; fire?: string } = {}) {
  type V = { step: 'cool' | 'hurry' | 'lid' | 'ride' | 'fire' | 'shut' | 'out'; n: number };
  const start: V = { step: 'cool', n: now };
  const desk = useDesk<V>(() => start, at<V>({ cold: { n: most }, hurry: { step: 'hurry', n: 100 }, lid: { step: 'lid', n: most }, ride: { step: 'ride', n: most }, fire: { step: 'fire' }, shut: { step: 'shut' }, out: { step: 'out' } })), { v, go } = desk, s = v.step;
  const hot = v.n > most, burn = s === 'fire' || s === 'out', lid = s === 'ride' || s === 'shut';
  const say = { cool: hot ? '식을 때까지 세워 둬요' : '이제 뚜껑을 덮어요', hurry: '식기 전에는 움직이지 않아요', lid: '뚜껑을 잠그고 흔들어 봐요', ride: '이제 움직여요', fire: '물을 뿌리지 않아요', shut: '뚜껑을 열지 않아요', out: '모두 내려요' }[s];
  const sub = { cool: hot ? `${most}도까지 내려가야 움직여요` : '가스도 잠갔는지 봐요', hurry: '다음 자리에 늦는다고 먼저 말해요', lid: '덜컹거려도 안 열려야 해요', ride: '굽은 길은 천천히 돌아요', fire: '가스를 잠그고 뚜껑을 덮어요', shut: '다 식을 때까지 그대로 둬요', out: `문을 닫고 떨어져서 ${fire}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ cold: '식음', hurry: '급함', lid: '뚜껑 덮음', ride: '떠남', fire: '불이 붙음', shut: '불을 덮음', out: '불이 커짐' }} off="온도계가 잰 마지막 온도예요." over="튀김 기름" say={say} sub={sub} big={burn || s === 'hurry'} h={200}
      label={burn ? '기름 솥에 불이 붙음' : `기름 솥. 기름 ${v.n}도, 정한 온도 ${most}도. 뚜껑 ${lid || s === 'lid' ? '덮음' : '열림'}`}
      pic={<>
        <D k="soft" d="M20 186H406" /><D w={10} d="M36 118H56M204 118H224" /><D k={burn ? 'off' : 'sheet'} w={burn ? 6 : 4} d="M56 96H204V166Q204 182 188 182H72Q56 182 56 166Z" />
        <D k="body" d="M62 124H198V166Q198 176 188 176H72Q62 176 62 166Z" /><T x={130} y={152}>기름</T>
        {s === 'lid' || lid ? <><D k={s === 'lid' ? 'sel' : 'full'} w={6} d={box(48, 78, 164, 16)} /><D w={6} d="M118 78V66H142V78" /></> : <D k="sheet" d={box(232, 168, 130, 14)} />}
        {lid && <D w={6} d="M62 74V106M198 74V106" />}
        {burn && <><D k="bad" w={6} d={flame(96, 92, 58)} /><D k="bad" w={6} d={flame(132, 92, s === 'out' ? 86 : 66)} /><D k="bad" w={6} d={flame(168, 92, 54)} /></>}
        {(s === 'cool' || s === 'hurry') && hot && <D k="soft" w={6} d={`${wave(98, 84)}${wave(130, 84)}${wave(162, 84)}`} />}
        {!burn && s !== 'shut' && <><T x={325} y={56}>기름 온도</T><Bar x={270} y={88} part={v.n / 200} tick={most / 200} bad={hot} /><T x={325} y={120}>{`${v.n} / ${most}도`}</T></>}
      </>}>
      {s === 'cool' && <><Count name="기름 온도" n={v.n} min={20} max={180} step={20} unit="도" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={hot} onClick={() => go({ step: 'lid' })}>뚜껑 덮기</Btn>{hot && <Btn onClick={() => go({ step: 'hurry' })}>지금 가야 해요</Btn>}<Btn onClick={() => go({ step: 'fire' })}>불이 붙었어요</Btn></>}
      {s === 'hurry' && <Btn main onClick={() => go({ step: 'cool' })}>말하고 더 식힐게요</Btn>}
      {s === 'lid' && <Btn main onClick={() => go({ step: 'ride' })}>안 열려요</Btn>}
      {s === 'fire' && <><Btn onClick={() => go({ step: 'shut' })}>뚜껑으로 덮었어요</Btn><Btn onClick={() => go({ step: 'out' })}>불이 커져요</Btn></>}
      {s === 'shut' && <Btn onClick={() => go({ step: 'out' })}>불이 커져요</Btn>}
      {(s === 'ride' || s === 'shut' || s === 'out') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 떠나기 전 한 바퀴 ── */

const ROUND: [name: string, ask: string, fix: string][] = [
  ['가스 밸브', '가스 밸브를 잠갔나요?', '통에 달린 밸브까지 잠가요'],
  ['창문 덮개', '창문 덮개를 내렸나요?', '내리고 고리를 걸어요'],
  ['발판', '발판을 넣었나요?', '발판을 안에 넣고 문을 닫아요'],
  ['바퀴 받침', '바퀴 받침을 뺐나요?', '빼서 안에 실어요'],
  ['트럭 뒤', '트럭 뒤에 아무도 없나요?', '한 사람이 내려서 뒤를 봐요'],
];

/** 한 곳씩 걸어서 본다. 트럭보다 낮은 길로는 가지 않는다. */
export function TruckRound({ thumb = false, spots = ROUND, tall = 290 }: P & { /** 볼 곳 다섯 */ spots?: typeof ROUND; /** 트럭 높이(cm) */ tall?: number } = {}) {
  type V = { step: 'see' | 'fix' | 'road' | 'go'; n: number; cm: number };
  const all = spots.length, start: V = { step: 'see', n: 0, cm: 270 };
  const desk = useDesk<V>(() => start, at<V>({ fix: { step: 'fix', n: 1 }, last: { n: 4 }, low: { step: 'road', n: all }, high: { step: 'road', n: all, cm: 330 }, go: { step: 'go', n: all, cm: 330 } })), { v, go } = desk, s = v.step;
  const m = (n: number) => `${(n / 100).toFixed(1)}m`, low = v.cm <= tall, road = s === 'road' || s === 'go', it = spots[v.n], top = r1(162 - v.cm * 0.324);
  const next = () => go(v.n + 1 < all ? { step: 'see', n: v.n + 1 } : { step: 'road', n: all });
  const say = { see: it?.[1] ?? '', fix: it?.[2] ?? '', road: low ? '이 길로는 못 가요' : '이 길로 갈 수 있어요', go: '천천히 나서요' }[s];
  const sub = { see: '걸어가서 눈으로 봐요', fix: '하고 나서 다음을 봐요', road: `트럭 높이는 ${m(tall)}예요`, go: '처음 멈춘 데서 한 번 더 봐요' }[s];
  const k = (n: number): K => (n < v.n ? 'full' : n === v.n ? (s === 'fix' ? 'off' : 'sel') : 'sheet');
  return (
    <Page desk={desk} thumb={thumb} more={{ fix: '아직 안 함', last: '트럭 뒤', low: '길이 낮음', high: '길이 높음', go: '나섬' }} off="본 기록은 이 기기에 남아 있어요." over={road ? '가는 길의 높이' : `${all}곳 가운데 ${v.n + 1}번째`} say={say} sub={sub} big={s === 'fix' || (s === 'road' && low)} h={204}
      label={road ? `트럭 높이 ${m(tall)}, 길의 높이 ${m(v.cm)}` : `트럭 둘레. 본 곳 ${v.n}곳, 지금 ${it[0]}`}
      pic={<>
        <D k="soft" d="M8 164H244" /><Truck x={60} y={62} open={v.n < 2} k={road && low ? 'off' : 'body'} />
        {road ? <><D k={low ? 'bad' : 'go'} w={9} d={`M28 ${top}H244`} /><D k="soft" w={6} d={`M28 ${top}V164M244 ${top}V164`} /><T x={136} y={Math.max(14, Math.min(48, top - 16))}>{m(v.cm)}</T></> : <>
          <D k={k(0)} w={v.n === 0 ? 6 : 3} d={phone(36, 110, 20, 42, 8)} />
          {v.n < 2 && <D k={v.n === 1 ? (s === 'fix' ? 'off' : 'sel') : 'sheet'} w={v.n === 1 ? 6 : 3} d="M78 84L68 60H168L158 84Z" />}
          {v.n < 3 && <D k={v.n === 2 ? (s === 'fix' ? 'off' : 'sel') : 'sheet'} w={v.n === 2 ? 6 : 3} d={box(132, 148, 40, 14)} />}
          {v.n < 4 && <D k={v.n === 3 ? (s === 'fix' ? 'off' : 'sel') : 'sheet'} w={v.n === 3 ? 6 : 3} d="M108 162L126 162L108 146Z" />}
          {v.n === 4 && <><Dot x={18} y={112} r={9} k={k(4)} w={5} /><D k={k(4)} w={5} d="M8 162V140Q8 126 18 126Q28 126 28 140V162Z" /></>}
        </>}
        <D k="soft" w={5} d={`M278 22V${22 + 38 * (all - 1)}`} />
        {spots.map(([name], n) => <g key={name}><Dot x={278} y={22 + n * 38} r={n === v.n ? 13 : 10} k={k(n)} w={n === v.n ? 7 : 3} /><T x={302} y={22 + n * 38} left>{name}</T></g>)}
      </>}>
      {s === 'see' && <><Btn onClick={next}>네, 봤어요</Btn><Btn onClick={() => go({ step: 'fix' })}>아직이에요</Btn></>}
      {s === 'fix' && <Btn main onClick={next}>이제 했어요</Btn>}
      {s === 'road' && <><Count name="길의 높이 제한" n={r1(v.cm / 100)} min={2} max={4} step={0.1} unit="m" thumb={thumb} onSet={(n) => go({ cm: Math.round(n * 100) }, false)} /><Btn main off={low} onClick={() => go({ step: 'go' })}>나서기</Btn></>}
      {s === 'go' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 남은 만큼 줄 알리기 ── */

/** 남은 것이 모자라면 몇 번째 분까지인지 먼저 말한다. */
export function LineCut({ thumb = false, people = 12, left = 8 }: P & { /** 줄 선 사람. 열둘까지 */ people?: number; /** 남은 그릇 */ left?: number } = {}) {
  type V = { step: 'count' | 'told' | 'sign' | 'none'; n: number; two: boolean };
  const start: V = { step: 'count', n: left, two: false };
  const desk = useDesk<V>(() => start, at<V>({ enough: { n: people + 2 }, two: { two: true }, told: { step: 'told' }, sign: { step: 'sign' }, none: { step: 'none', n: 0 } })), { v, go } = desk, s = v.step;
  const last = Math.min(people, Math.floor(v.n / (v.two ? 2 : 1))), all = last >= people, per = v.two ? '두 개까지' : '하나씩';
  const say = { count: all ? '줄 선 분 모두 드려요' : last ? `${last}번째 분까지 드려요` : '더 드릴 것이 없어요', told: '줄 끝에 팻말을 세워요', sign: '새로 서는 분께 바로 말해요', none: '줄 선 분께 먼저 말해요' }[s];
  const sub = { count: all ? `${v.n - last * (v.two ? 2 : 1)}개가 남아요` : '뒤에 서신 분께 지금 말해요', told: '오래 기다리고 빈손으로 가지 않게 해요', sign: '다음에 오는 날과 자리를 알려 줘요', none: '창문을 닫기 전에 나가서 말해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ enough: '넉넉함', two: '두 개까지', told: '말함', sign: '팻말 세움', none: '다 팔림' }} off="남은 수는 마지막으로 적은 것이에요." over={`줄 선 사람 ${people}명`} say={say} sub={sub} big={!all && s !== 'sign'} h={196}
      label={`줄 선 사람 ${people}명 가운데 ${last}명까지. 남은 것 ${v.n}개, 한 사람에 ${per}`}
      pic={<>
        <D k="soft" d="M8 168H412" /><Truck x={10} y={66} open={last > 0} k={last ? 'body' : 'off'} /><T x={92} y={32}>{`남은 것 ${v.n}개`}</T>
        {Array.from({ length: people }, (_, i) => { const x = 200 + (i % 6) * 38, y = i < 6 ? 58 : 128; return <g key={i}><Dot x={x} y={y} r={13} k={i < last ? 'full' : 'soft'} dash={i >= last} w={4} />{(i === 0 || (i + 1 === last && (s !== 'sign' || last < 10)) || (i + 1 === people && s !== 'sign')) && <T x={x} y={y + 27}>{`${i + 1}`}</T>}</g>; })}
        {!all && last > 0 && <D k="bad" w={6} d={`M${200 + ((last - 1) % 6) * 38 + 19} ${last < 7 ? 36 : 106}V${last < 7 ? 80 : 150}`} />}
        {s === 'sign' && <><D k="sel" d={box(336, 144, 76, 24)} /><T x={374} y={156}>오늘 끝</T></>}
      </>}>
      {s === 'count' && <><Count name="남은 그릇" n={v.n} max={24} unit="개" thumb={thumb} onSet={(n) => go({ n }, false)} /><Chips legend="한 사람에" all={['하나씩', '두 개까지']} on={[per]} onPick={(x) => go({ two: x === '두 개까지' }, false)} />{all ? <Btn onClick={() => go({ step: 'none', n: 0 })}>다 팔았어요</Btn> : <Btn main onClick={() => go({ step: last ? 'told' : 'none' })}>뒤에 계신 분께 말했어요</Btn>}</>}
      {s === 'told' && <Btn main onClick={() => go({ step: 'sign' })}>팻말을 세웠어요</Btn>}
      {s === 'sign' && <><Btn onClick={() => go({ step: 'count' })}>남은 수 다시 세기</Btn><Btn onClick={() => go({ step: 'none', n: 0 })}>다 팔았어요</Btn></>}
      {s === 'none' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 자리 허가 보기 ── */

const PAPER = ['날짜와 시간이 오늘이에요', '자리 번호가 같아요', '영업 신고증을 실었어요'];

/** 허가받은 자리에만 선다. 소방차가 지날 길과 건물에서 떨어진다. */
export function SpotOk({ thumb = false, checks = PAPER, least = 3 }: P & { checks?: string[]; /** 건물과 띄울 거리(m) */ least?: number } = {}) {
  type V = { step: 'who' | 'paper' | 'apply' | 'no' | 'park' | 'open' | 'move'; on: string[]; n: number };
  const start: V = { step: 'who', on: [], n: 1 };
  const desk = useDesk<V>(() => start, at<V>({ paper: { step: 'paper', on: checks.slice(0, 1) }, apply: { step: 'apply' }, no: { step: 'no' }, park: { step: 'park', on: checks }, far: { step: 'park', on: checks, n: least }, open: { step: 'open', on: checks, n: least }, move: { step: 'move', on: checks, n: least } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, near = v.n < least, land = s === 'park' || s === 'open' || s === 'move', x = 320 - 164 - v.n * 16;
  const say = { who: '이 자리를 누가 내줬나요?', paper: left ? '허가 서류를 봐요' : '이제 자리에 대요', apply: '구청에 자리를 신청해요', no: '여기서는 팔지 않아요', park: near ? '건물에서 더 떨어져요' : '이제 세워요', open: '이제 창문을 열어요', move: '다투지 않고 서류를 보여요' }[s];
  const sub = { who: '비어 있다고 아무 데나 서지 않아요', paper: left ? `볼 것이 ${left}가지 남았어요` : '서류는 트럭 안에 둬요', apply: '땅 주인이 좋다고 해도 지정을 받아야 해요', no: '허가받은 자리로 옮겨요', park: near ? `${least}m는 띄워요` : '소방차가 지날 길도 비워 둬요', open: '서류를 보이는 곳에 붙여요', move: '그래도 옮기라면 불을 끄고 옮겨요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ paper: '서류 보는 중', apply: '아는 사람 땅', no: '빈 길가', park: '건물에 가까움', far: '띄움', open: '자리 잡음', move: '옮겨 달라고 함' }} off="서류 사진은 이 기기에 있어요." over="장사할 자리" say={say} sub={sub} big={s === 'no' || s === 'apply' || s === 'move'} h={200}
      label={land ? `트럭과 건물 사이 ${v.n}m, 띄울 거리 ${least}m` : `자리 허가 서류. 맞는 것 ${v.on.length}가지`}
      pic={land ? <>
        <D k="soft" d="M14 166H406" /><D k="body" d={box(322, 20, 84, 146)} /><D k="sheet" d={`${box(336, 40, 20, 24)}${box(372, 40, 20, 24)}${box(336, 86, 20, 24)}${box(372, 86, 20, 24)}`} /><T x={364} y={140}>건물</T>
        <Truck x={x} y={64} open={s === 'open'} k={s === 'move' ? 'off' : 'body'} /><D k={near ? 'bad' : 'go'} w={6} d={`M${x + 166} 182H320M${x + 166} 174V190M320 174V190`} /><T x={Math.min(280, x + 140)} y={186}>{`${v.n}m`}</T>
      </> : <>
        <D k="sheet" d={box(16, 10, 170, 178)} /><T x={101} y={32}>자리 허가</T>
        {['날짜', '자리', '신고증'].map((name, n) => { const ok = v.on.includes(checks[n]), y = 62 + n * 40; return <g key={name}><D k={ok ? 'sel' : 'body'} w={ok ? 6 : 3} d={box(34, y, 24, 24)} />{ok && <D k="go" w={6} d={`M39 ${y + 12}L45 ${y + 19}L54 ${y + 6}`} />}<T x={76} y={y + 12} left>{name}</T></g>; })}
        <D k={s === 'no' ? 'bad' : s === 'paper' ? 'go' : 'soft'} dash={s !== 'paper' || left > 0} w={5} d={box(204, 50, 200, 134)} /><Truck x={222} y={70} open={false} />
        {s === 'no' && <D k="bad" w={9} d="M276 90L332 146M332 90L276 146" />}
      </>}>
      {s === 'who' && <><Btn onClick={() => go({ step: 'paper' })}>행사를 여는 곳</Btn><Btn onClick={() => go({ step: 'paper' })}>구청이나 공원</Btn><Btn onClick={() => go({ step: 'apply' })}>아는 사람 땅</Btn><Btn onClick={() => go({ step: 'no' })}>그냥 빈 길가</Btn></>}
      {s === 'paper' && <><Ticks legend="허가 서류" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'park' })}>자리에 대기</Btn></>}
      {s === 'apply' && <Btn onClick={() => go({ step: 'paper' })}>지정을 받았어요</Btn>}
      {s === 'park' && <><Count name="건물과의 거리" n={v.n} max={8} unit="m" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={near} onClick={() => go({ step: 'open' })}>여기에 세우기</Btn></>}
      {s === 'open' && <Btn onClick={() => go({ step: 'move' })}>옮겨 달래요</Btn>}
      {s === 'move' && <Btn onClick={() => go({ step: 'open' })}>있어도 된대요</Btn>}
      {s !== 'who' && s !== 'paper' && s !== 'park' && <Btn onClick={() => go(start)}>다른 자리 보기</Btn>}
    </Page>
  );
}

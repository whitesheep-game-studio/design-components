import { Man, wave } from './AirCon';
import { Chips, type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';

/*
 * 해충 방역 여덟 종(WSDS 1.80.0). 남의 집에서 독한 약을 쓰므로 벌레보다 사람과 동물을 먼저 본다.
 * 장갑을 끼고 마스크를 쓴 채 보니 한 번에 하나만 묻는다. 시간·너비·거리·수는 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
const r1 = (n: number) => Math.round(n * 10) / 10;
/** 벌레 한 마리 */
const Bug = ({ x, y, k = 'ink' }: { x: number; y: number; k?: K }) => <><D w={3} d={`M${x - 11} ${y - 7}L${x + 11} ${y + 7}M${x - 11} ${y + 7}L${x + 11} ${y - 7}M${x - 12} ${y}H${x + 12}`} /><Dot x={x} y={y} r={6} k={k} /></>;
/** 쥐. 코가 왼쪽이다. */
const Rat = ({ x, y, k = 'ink' }: { x: number; y: number; k?: K }) => <><D w={5} d={`M${x + 32} ${y - 6}Q${x + 50} ${y - 6} ${x + 48} ${y - 24}`} /><D k={k} d={`M${x - 28} ${y}Q${x - 14} ${y - 26} ${x + 10} ${y - 24}Q${x + 34} ${y - 20} ${x + 34} ${y}Z`} /><Dot x={x - 4} y={y - 24} r={7} k={k} /></>;
/** 벌 한 마리 */
const Bee = ({ x, y }: { x: number; y: number }) => <><Dot x={x - 4} y={y - 7} r={5} k="sheet" w={3} /><Dot x={x} y={y} r={5} k="bad" w={3} /></>;
/** 놓였거나(채움) 아직인(점선) 작은 통 */
const Slot = ({ x, y, on, k = 'full' }: { x: number; y: number; on: boolean; k?: K }) => <D k={on ? k : 'soft'} dash={!on} d={phone(x, y, 44, 32, 7)} />;
const turn = (ok: boolean): K => (ok ? 'full' : 'soft');

/* ── 집 비우기 ── */

const COVER = ['어항을 덮고 공기 펌프를 껐어요', '먹을 것과 그릇을 넣었어요', '장난감과 이불을 치웠어요'];

/** 못 나가는 사람이 있으면 뿌리지 않는다. 덮을 것을 다 덮어야 시작할 수 있다. */
export function HomeEmpty({ thumb = false, checks = COVER }: P & { /** 뿌리기 전에 덮고 치울 것 */ checks?: string[] } = {}) {
  type V = { step: 'ask' | 'stay' | 'prep' | 'spray' | 'stop'; on: string[] };
  const start: V = { step: 'ask', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ stay: { step: 'stay' }, prep: { step: 'prep', on: checks.slice(0, 1) }, ready: { step: 'prep', on: checks }, spray: { step: 'spray', on: checks }, stop: { step: 'stop', on: checks } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, has = (i: number) => v.on.includes(checks[i]), bad = s === 'stay' || s === 'stop', someone = s === 'ask' || bad;
  const say = { ask: '모두 나갔나요?', stay: '오늘은 뿌리지 않아요', prep: left ? '집 안을 덮고 치워요' : '이제 뿌려도 돼요', spray: '안에 아무도 들이지 않아요', stop: '뿌리기를 멈춰요' }[s];
  const sub = { ask: '아기와 누워 계신 분, 동물도 봐요', stay: '먹이약과 끈끈이로 바꿔요', prep: left ? `볼 것이 ${left}가지 남았어요` : '문 앞에 들어오지 말라고 붙여요', spray: '다 뿌리면 문을 닫고 나와요', stop: '함께 밖으로 나가요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ stay: '못 나감', prep: '덮는 중', ready: '준비됨', spray: '뿌리는 중', stop: '누가 들어옴' }} off="본 기록은 이 기기에 남아 있어요." over="집 비우기" say={say} sub={sub} big={bad} h={204}
      label={`집 안: ${someone ? '사람이 있음' : '비었음'}. 어항과 그릇: ${left ? '덮기 전' : '덮음'}`}
      pic={<>
        <D w={5} d="M20 74L210 12L400 74" /><D k="body" d={box(44, 66, 332, 122)} />
        {someone ? <><Man x={96} y={186} k={bad ? 'off' : 'full'} /><D k={bad ? 'off' : 'sel'} d="M126 186V168Q126 158 140 158H158L164 146L172 158V186Z" /></> : <Man x={96} y={186} k="soft" dash />}
        {s === 'spray' || s === 'stop' ? <><D k={bad ? 'bad' : 'go'} w={6} d={`${wave(210, 168)}${wave(250, 150)}${wave(290, 168)}${wave(330, 150)}`} /></> : <>
          <D k={has(0) ? 'full' : 'sheet'} d={box(192, 132, 52, 42)} />{!has(0) && <D w={4} d="M206 154Q216 144 226 154Q216 164 206 154L200 148V160Z" />}<T x={218} y={112}>어항</T>
          <D k={has(1) ? 'full' : 'sheet'} d="M258 150H306Q302 174 282 174Q262 174 258 150Z" /><T x={282} y={112}>그릇</T>
          <D k={has(2) ? 'full' : 'sheet'} d={phone(318, 140, 50, 34, 8)} /><T x={343} y={112}>이불</T>
        </>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'prep' })}>모두 나갔어요</Btn><Btn onClick={() => go({ step: 'stay' })}>못 나가는 분이 있어요</Btn></>}
      {s === 'prep' && <><Ticks legend="뿌리기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'spray' })}>뿌리기 시작하기</Btn></>}
      {s === 'spray' && <Btn onClick={() => go({ step: 'stop' })}>누가 들어왔어요</Btn>}
      {s === 'stop' && <Btn main onClick={() => go({ step: 'spray' })}>모두 나왔어요</Btn>}
      {(s === 'stay' || s === 'spray') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 불씨 끄기 ── */

const FIRE = ['가스레인지를 끄고 밸브를 잠갔어요', '보일러를 껐어요', '냉장고와 전기난로의 플러그를 뽑았어요'];

/** 불씨를 다 꺼야 약통 수를 고른다. 가스 냄새는 어느 때나 말할 수 있다. */
export function FlameOff({ thumb = false, checks = FIRE, most = 1, fire = '119' }: P & { checks?: string[]; /** 이 방에 쓸 수 있는 약통 수 */ most?: number; fire?: string } = {}) {
  type V = { step: 'look' | 'cans' | 'out' | 'gas' | 'fire'; on: string[]; n: number };
  const start: V = { step: 'look', on: [], n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ look: { on: checks.slice(0, 1) }, off: { on: checks }, much: { step: 'cans', on: checks, n: most + 1 }, right: { step: 'cans', on: checks, n: most }, out: { step: 'out', on: checks, n: most }, gas: { step: 'gas' }, fire: { step: 'fire', on: checks, n: most } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, much = v.n > most, bad = s === 'gas' || s === 'fire' || (s === 'cans' && much);
  const say = { look: '불이 붙을 것을 모두 꺼요', cans: !v.n ? '몇 통을 쓸까요?' : much ? '약이 너무 많아요' : '이제 뿌려도 돼요', out: '안으로 들어가지 않아요', gas: '뿌리지 말고 나가요', fire: '끄려 하지 말고 떨어져요' }[s];
  const sub = { look: left ? `볼 것이 ${left}가지 남았어요` : '켜진 것이 없어요', cans: v.n && !much ? '뿌리고 바로 나와요' : `이 방에는 ${most}통까지예요`, out: '스위치도 만지지 않아요', gas: `스위치를 만지지 말고 밖에서 ${fire}에 전화해요`, fire: `모두 나왔는지 보고 ${fire}에 전화해요` }[s];
  const X = [68, 210, 352], lit = (i: number) => !v.on.includes(checks[i]);
  return (
    <Page desk={desk} thumb={thumb} more={{ look: '끄는 중', off: '다 끔', much: '약이 많음', right: '알맞음', out: '나온 뒤', gas: '가스 냄새', fire: '불꽃' }} off="본 기록은 이 기기에 남아 있어요." over="불씨 끄기" say={say} sub={sub} big={bad} h={200}
      label={`끌 것 ${checks.length}가지 가운데 ${checks.length - left}가지를 끔. 약통 ${v.n}통, 이 방은 ${most}통까지`}
      pic={s === 'look' ? <>
        {['가스레인지', '보일러', '냉장고'].map((x, i) => <g key={x}><D k={lit(i) ? 'sheet' : 'body'} d={i === 2 ? box(X[i] - 30, 54, 60, 100) : i ? box(X[i] - 32, 62, 64, 76) : box(X[i] - 48, 104, 96, 50)} /><T x={X[i]} y={178}>{x}</T>{!lit(i) && <D k="go" w={8} d={`M${X[i] - 14} 26L${X[i] - 3} 37L${X[i] + 17} 13`} />}</g>)}
        {lit(0) && <D k="bad" d="M50 100Q40 82 54 64Q56 78 64 74Q66 60 74 52Q92 76 84 100Z" />}{lit(1) && <D k="bad" d="M198 124Q194 110 206 92Q222 108 222 124Z" />}{lit(2) && <D k="bad" w={6} d="M352 72L340 100H362L350 130" />}<D w={4} d="M322 92H382" />
      </> : <>
        <D k={s === 'cans' ? 'body' : s === 'out' ? 'sel' : 'off'} d={box(24, 24, 236, 152)} /><D k="sheet" d={box(200, 84, 60, 92)} /><Dot x={212} y={132} r={4} k="ink" />
        {s === 'gas' ? <D k="bad" w={7} d={`${wave(64, 120)}${wave(100, 100)}${wave(136, 120)}`} /> : s === 'fire' ? <D k="bad" d="M66 164Q44 118 74 76Q80 104 96 96Q98 64 118 44Q156 104 140 164Z" /> : [0, 1, 2].map((i) => { const on = i < v.n; return <g key={i}><D k={on ? (i >= most ? 'off' : 'full') : 'soft'} dash={!on} d={phone(44 + i * 50, 104, 34, 62, 6)} />{s === 'out' && on && <D k="go" w={6} d={wave(62 + i * 50, 92)} />}</g>; })}
        {s === 'cans' ? <T x={340} y={100}>{`${v.n} / ${most}통`}</T> : <><Man x={340} y={176} k={bad ? 'off' : 'full'} /><D k={bad ? 'bad' : 'go'} w={7} d="M276 60H312M300 48L312 60L300 72" /></>}
      </>}>
      {s === 'look' && <><Ticks legend="끌 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'cans', n: 0 })}>약통 고르기</Btn></>}
      {s === 'cans' && <><Count name="약통" n={v.n} max={3} unit="통" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={!v.n || much} onClick={() => go({ step: 'out' })}>뿌리고 나가기</Btn></>}
      {(s === 'look' || s === 'cans') && <Btn onClick={() => go({ step: 'gas' })}>가스 냄새가 나요</Btn>}
      {s === 'out' && <Btn onClick={() => go({ step: 'fire' })}>불꽃이 보여요</Btn>}
      {(s === 'out' || s === 'gas' || s === 'fire') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 약이 튀었을 때 ── */

/** 닿은 곳만 묻고 바로 씻게 한다. 숨이 답답하면 씻는 중에도 전화로 간다. */
export function SplashWash({ thumb = false, most = 15, number = '119' }: P & { /** 씻는 시간(분) */ most?: number; /** 전화할 곳 */ number?: string } = {}) {
  type V = { step: 'ask' | 'eye' | 'skin' | 'air' | 'call' | 'watch'; n: number };
  const start: V = { step: 'ask', n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ eye: { step: 'eye', n: 5 }, skin: { step: 'skin', n: 5 }, enough: { step: 'eye', n: most }, air: { step: 'air' }, call: { step: 'call' }, watch: { step: 'watch', n: most } })), { v, go } = desk, s = v.step;
  const wash = s === 'eye' || s === 'skin', left = most - v.n, done = wash && left <= 0;
  const say = done ? '정한 시간만큼 씻었어요' : { ask: '어디에 닿았나요?', eye: '눈을 뜨고 물에 씻어요', skin: '옷을 벗고 물로 씻어요', air: '바깥 공기로 나가요', call: '지금 전화해요', watch: '약 이름을 적어 둬요' }[s];
  const sub = done ? '아직 아픈 데가 있나요?' : { ask: '적는 것은 나중에 해요', eye: `${left}분 더 씻고 안약은 넣지 않아요`, skin: `${left}분 더 비누로 씻어요`, air: '숨이 편해지는지 봐요', call: `약통을 들고 ${number}에 약 이름을 말해요`, watch: '나중에 아프면 약통을 들고 병원에 가요' }[s];
  const px = r1(214 + Math.min(1, v.n / most) * 180);
  return (
    <Page desk={desk} thumb={thumb} more={{ eye: '눈 씻는 중', skin: '살 씻는 중', enough: '다 씻음', air: '들이마심', call: '전화', watch: '지켜봄' }} off="정한 시간은 이 기기에 있어요." over="약이 튀었을 때" say={say} sub={sub} big={s === 'call'} h={204}
      label={`닿은 곳: ${s === 'eye' ? '눈' : s === 'skin' ? '살' : s === 'air' ? '코와 입' : '고르기 전'}. 씻은 시간 ${v.n}분, 정한 시간 ${most}분`}
      pic={<>
        <Dot x={100} y={62} r={42} k={s === 'call' ? 'off' : 'sheet'} /><D k={s === 'call' ? 'off' : 'body'} d="M34 190V160Q34 120 100 120Q166 120 166 160V190Z" />
        <Dot x={84} y={56} r={s === 'eye' ? 9 : 5} k={s === 'eye' ? 'bad' : 'ink'} /><Dot x={116} y={56} r={s === 'eye' ? 9 : 5} k={s === 'eye' ? 'bad' : 'ink'} />{s === 'air' ? <Dot x={100} y={82} r={9} k="bad" /> : <D w={4} d="M88 82H112" />}
        {s === 'skin' && <D k="bad" d="M60 150Q74 134 88 150Q84 172 70 172Q58 168 60 150Z" />}
        {wash && <D k="go" w={7} d={s === 'eye' ? 'M176 20Q140 20 128 42M186 36Q152 38 136 58' : 'M176 110Q132 104 92 138M186 126Q142 122 104 152'} />}
        {wash ? <><D k="soft" w={8} d="M214 118H394" />{v.n > 0 && <D k="go" w={12} d={`M214 118H${px}`} />}<D w={6} d={`M394 104V132`} /><T x={304} y={82}>{`${v.n} / ${most}분`}</T></>
          : s === 'air' ? <D k="go" w={7} d={`M200 70Q232 50 264 70Q296 90 328 70Q360 50 392 70M200 112Q232 92 264 112Q296 132 328 112Q360 92 392 112`} />
            : s === 'ask' ? <D k="soft" dash w={6} d="M214 100H394" />
              : <><D w={6} d="M290 56V40H322V56" /><D k={s === 'call' ? 'sel' : 'full'} d={phone(262, 56, 88, 112, 14)} /><D k="sheet" d={box(262, 92, 88, 44)} /><T x={306} y={114}>약통</T></>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'eye', n: 0 })}>눈</Btn><Btn onClick={() => go({ step: 'skin', n: 0 })}>살</Btn><Btn onClick={() => go({ step: 'air' })}>들이마셨어요</Btn></>}
      {wash && !done && <><Count name="씻은 시간" n={v.n} max={most} step={5} unit="분" thumb={thumb} onSet={(n) => go({ n }, n >= most)} /></>}
      {done && <><Btn onClick={() => go({ step: 'watch' })}>아프지 않아요</Btn><Btn onClick={() => go({ step: 'call' })}>아직 아파요</Btn></>}
      {s === 'air' && <><Btn onClick={() => go({ step: 'watch' })}>숨이 편해요</Btn></>}
      {s === 'watch' && <Btn onClick={() => go({ step: 'call' })}>아직 아파요</Btn>}
      {s !== 'call' && <Btn onClick={() => go({ step: 'call' })}>숨이 답답해요</Btn>}
      {(s === 'call' || s === 'watch') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 쥐약 통 세기 ── */

const BAIT = ['열쇠로 잠기는 통이에요', '아이와 동물이 못 닿아요', '자리를 그림에 적었어요'];

/** 통의 번호를 눌러 거두고, 모두 돌아와야 끝난다. */
export function BaitCount({ thumb = false, checks = BAIT, all = 6, number = '119' }: P & { checks?: string[]; /** 놓는 통의 수, 여섯까지 */ all?: number; number?: string } = {}) {
  type V = { step: 'put' | 'get' | 'lost' | 'eaten' | 'done'; on: string[]; /** 거둔 통의 번호 */ got: string[] };
  const nos = Array.from({ length: all }, (_, i) => `${i + 1}`), but = (x: string) => nos.filter((n) => n !== x);
  const start: V = { step: 'put', on: [], got: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready: { on: checks }, get: { step: 'get', got: nos.slice(0, 2) }, same: { step: 'get', got: nos }, lost: { step: 'lost', got: but('4') }, eaten: { step: 'eaten', got: but('4') }, done: { step: 'done', got: nos } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, more = all - v.got.length, bad = s === 'lost' || s === 'eaten';
  const say = { put: left ? '통을 놓기 전에 봐요' : '이제 놓아요', get: more ? `${more}개를 더 거둬요` : '놓은 수와 같아요', lost: '끝내지 말고 찾아요', eaten: '아프지 않아도 전화해요', done: '남은 약이 없어요' }[s];
  const sub = { put: left ? `볼 것이 ${left}가지 남았어요` : '통마다 번호를 붙여요', get: more ? '통에 적힌 번호를 눌러요' : '죽은 쥐도 장갑을 끼고 치워요', lost: '못 찾으면 집에 사는 분께 바로 말해요', eaten: `약 봉투를 들고 ${number}에 말해요`, done: '거둔 날을 그림에 적어요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ready: '놓을 준비', get: '거두는 중', same: '다 거둠', lost: '없어짐', eaten: '먹은 듯함', done: '마침' }} off="놓은 자리는 이 기기에 남아 있어요." over="쥐약 통" say={say} sub={sub} big={bad} h={200}
      label={`놓은 통 ${s === 'put' ? 0 : all}개, 거둔 통 ${v.got.length}개${s === 'lost' ? `, 없어진 통 ${nos.filter((x) => !v.got.includes(x)).join(', ')}번` : ''}`}
      pic={s === 'eaten' ? <><Man x={90} y={176} k="off" /><D k="sel" d={phone(210, 30, 140, 146, 8)} /><D k="sheet" d={box(210, 74, 140, 58)} /><T x={280} y={103}>약 봉투</T></> : <>
        {Array.from({ length: all }, (_, i) => { const x = 34 + (i % 3) * 76, y = 34 + Math.floor(i / 3) * 84, got = v.got.includes(nos[i]), gone = s === 'lost' && !got; return <g key={i}>{s === 'put' ? <Slot x={x} y={y} on={false} /> : gone ? <><D k="off" w={6} d={phone(x, y, 44, 32, 7)} /><D k="bad" w={6} d={`M${x + 12} ${y + 8}L${x + 32} ${y + 24}M${x + 32} ${y + 8}L${x + 12} ${y + 24}`} /></> : <Slot x={x} y={y} on={!got} />}<T x={x + 22} y={y + 50}>{i + 1}</T></g>; })}
        {s === 'put' ? <Rat x={330} y={120} k="off" /> : <><D k="body" d="M276 78H396L384 172H288Z" /><D w={6} d="M300 78Q300 44 336 44Q372 44 372 78" /><T x={336} y={126}>{`${v.got.length} / ${all}개`}</T>{s === 'done' && <D k="go" w={8} d="M320 20L332 32L354 8" />}</>}
      </>}>
      {s === 'put' && <><Ticks legend="놓기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'get', got: [] })}>{`${all}개 놓기`}</Btn></>}
      {s === 'get' && <><Chips legend="거둔 통의 번호" all={nos} on={v.got} onPick={(x) => go({ got: v.got.includes(x) ? v.got.filter((n) => n !== x) : [...v.got, x] }, false)} /><Btn main off={more > 0} onClick={() => go({ step: 'done' })}>끝내기</Btn>{more > 0 && <Btn onClick={() => go({ step: 'lost' })}>통이 없어졌어요</Btn>}</>}
      {s === 'lost' && <Btn main onClick={() => go({ step: 'get' })}>찾았어요</Btn>}
      {(s === 'get' || s === 'lost') && <Btn onClick={() => go({ step: 'eaten' })}>누가 먹은 것 같아요</Btn>}
      {(s === 'eaten' || s === 'done') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 끈끈이 세기 ── */

const ROOMS: [string, number | null][] = [['주방', 7], ['화장실', 2], ['거실', null], ['방', null]];

const FOUND = '숨은 데와 먹을 것을 찾았어요';

/** 모든 방을 센 뒤에만 어디부터 할지, 약을 쓸지 말한다. 많이 잡힌 방은 숨은 데를 찾아야 먹이약을 놓는다. */
export function TrapTally({ thumb = false, rooms = ROOMS, limit = 5, days = 14 }: P & { /** 방과 끈끈이에 붙은 수, 넷까지. 안 센 방은 null */ rooms?: [string, number | null][]; /** 숨은 데부터 찾는 수 */ limit?: number; /** 다시 세는 날 */ days?: number } = {}) {
  type V = { step: 'count' | 'bait' | 'clear'; i: number; n: (number | null)[]; /** 숨은 데와 먹을 것을 찾았는지 */ found: boolean };
  const start: V = { step: 'count', i: Math.max(0, rooms.findIndex(([, n]) => n === null)), n: rooms.map(([, n]) => n), found: false };
  const zero = rooms.map(() => 0), full = rooms.map(([, n]) => n ?? 1);
  const desk = useDesk<V>(() => start, at<V>({ few: { n: full.map((n) => Math.min(n, 3)) }, many: { n: full }, found: { n: full, found: true }, none: { n: zero }, bait: { step: 'bait', n: full }, clear: { step: 'clear', n: zero } })), { v, go } = desk, s = v.step;
  const left = v.n.filter((n) => n === null).length, seen = v.n.map((n) => n ?? 0), top = seen.indexOf(Math.max(...seen)), n = seen[top], name = rooms[top][0], over = n > limit, mine = v.n[v.i];
  const put = (k: number) => go({ n: v.n.map((o, i) => (i === v.i ? k : o)), found: false }, false);
  const say = { count: left ? '모든 방을 세어 봐요' : n ? `${name}부터 해요` : '약을 쓰지 않아요', bait: `${days}일 뒤에 다시 세어 봐요`, clear: '먹이약을 거둬요' }[s];
  const sub = { count: left ? `안 센 방이 ${left}곳 남았어요` : !n ? '끈끈이 자리를 옮기고 계속 봐요' : over ? `${limit}마리가 넘으니 숨은 데와 먹을 것부터 찾아요` : `${n}마리로 가장 많아요`, bait: '먹이약 둘레에는 뿌리는 약을 쓰지 않아요', clear: '끈끈이는 그대로 두고 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ few: '조금 잡힘', many: '많이 잡힘', found: '숨은 데 찾음', none: '하나도 없음', bait: '먹이약 놓음', clear: '없어짐' }} off="지난번에 센 수예요." over="끈끈이 세기" say={say} sub={sub} h={204}
      label={left ? `안 센 방 ${left}곳` : n ? `가장 많은 곳: ${name}, ${n}마리. 정한 수 ${limit}마리` : '모든 방에 붙은 벌레 없음'}
      pic={<>{rooms.map(([x], i) => { const X = 8 + i * 103, m = seen[i], first = !left && n > 0 && i === top; return <g key={x}>
        <D k={first ? 'sel' : v.n[i] === null ? 'soft' : 'sheet'} w={first ? 7 : 4} dash={v.n[i] === null} d={box(X, 30, 95, 126)} />
        {Array.from({ length: Math.min(9, m) }, (_, j) => <Bug key={j} x={X + 18 + (j % 3) * 29} y={54 + Math.floor(j / 3) * 34} k={m > limit ? 'bad' : 'ink'} />)}
        {s === 'bait' && first && <Dot x={X + 47} y={144} r={9} k="full" />}
        <T x={X + 47} y={14}>{x}</T><T x={X + 47} y={178}>{v.n[i] === null ? '안 셈' : `${m}마리`}</T></g>; })}</>}>
      {s === 'count' && <><Chips legend="방 고르기" all={rooms.map(([x]) => x)} on={[rooms[v.i][0]]} onPick={(x) => go({ i: rooms.findIndex(([r]) => r === x) }, false)} /><Count name="붙은 수" n={mine ?? 0} max={20} unit="마리" thumb={thumb} onSet={put} />{mine === null && <Btn onClick={() => put(0)}>한 마리도 없어요</Btn>}{!left && over && <Ticks legend="먹이약을 놓기 전에" all={[FOUND]} on={v.found ? [FOUND] : []} set={(on) => go({ found: on.length > 0 }, false)} />}{!left && n > 0 && <Btn main off={over && !v.found} onClick={() => go({ step: 'bait' })}>먹이약 놓기</Btn>}</>}
      {s === 'bait' && <><Btn onClick={() => go({ step: 'count', i: 0, n: rooms.map(() => null), found: false })}>다시 세기</Btn><Btn onClick={() => go({ step: 'clear', n: zero })}>한 마리도 없어요</Btn></>}
      {s === 'clear' && <Btn main onClick={() => go({ step: 'count' })}>먹이약을 거뒀어요</Btn>}
    </Page>
  );
}

/* ── 틈 막기 ── */

/** 벽 안이 조용한지 듣고, 전선이 있는지 본 다음에 너비에 맞는 재료를 고른다. 전선이 지나가면 철을 넣지 않는다. */
export function GapClose({ thumb = false, small = 6, large = 12 }: P & { /** 쥐가 지나가는 너비(mm) */ small?: number; /** 철망이나 철판을 쓰는 너비(mm) */ large?: number } = {}) {
  type V = { step: 'hear' | 'inside' | 'look' | 'size' | 'wire' | 'done'; n: number };
  const start: V = { step: 'hear', n: 8 };
  const desk = useDesk<V>(() => start, at<V>({ inside: { step: 'inside' }, look: { step: 'look' }, thin: { step: 'size', n: 4 }, mouse: { step: 'size' }, wide: { step: 'size', n: 18 }, wire: { step: 'wire' }, done: { step: 'done' } })), { v, go } = desk, s = v.step;
  const thin = v.n < small, wide = v.n > large, bad = s === 'inside' || s === 'wire', h = 14 + v.n * 2.6, y = r1(150 - h);
  const say = { hear: '벽 안에서 소리가 나나요?', inside: '아직 막지 않아요', look: '틈에 전선이 지나가나요?', size: thin ? '실리콘으로 막아요' : wide ? '철망이나 철판으로 막아요' : '철 수세미를 넣고 막아요', wire: '철을 밀어 넣지 않아요', done: '다른 틈도 찾아봐요' }[s];
  const sub = { hear: '귀를 대고 조금 기다려요', inside: '덫으로 먼저 내보내요', look: '불을 비춰 눈으로 봐요', size: thin ? '벌레가 지나가는 틈이에요' : wide ? '종이와 천은 쥐가 쏠아요' : '쥐가 지나가요. 겉은 실리콘으로 덮어요', wire: '전기 기사를 불러요', done: '배관 둘레와 문 아래를 봐요' }[s];
  const state = { hear: '막기 전', inside: '벽 안에 쥐', look: '막기 전', size: '막기 전', wire: '전선이 지나감', done: '막음' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ inside: '안에 있음', look: '전선 보기', thin: '좁은 틈', mouse: '쥐가 지나는 틈', wide: '넓은 틈', wire: '전선', done: '막음' }} off="잰 너비는 이 기기에 남아 있어요." over="틈 막기" say={say} sub={sub} big={bad} h={204}
      label={`틈 ${v.n}mm, 쥐가 지나가는 너비 ${small}mm. ${state}`}
      pic={<>
        <D k="body" d={box(150, 14, 120, r1(y - 14))} /><D k="body" d={box(150, 150, 120, 36)} /><T x={210} y={38}>벽</T>
        {s === 'done' ? <D k="full" d={box(150, y, 120, r1(h))} /> : <D k="soft" dash d={`M150 ${y}H270M150 150H270`} />}
        {s === 'wire' && <D k="bad" w={9} d={`M110 ${r1(150 - h / 2)}H310`} />}
        {s === 'look' && <D k="soft" dash w={7} d={`M110 ${r1(150 - h / 2)}H310`} />}
        {s === 'hear' && <><D k="sel" w={6} d="M52 118Q30 84 62 70Q98 64 92 100Q88 112 78 118Q76 136 62 134Q52 130 52 118Z" /><D k="soft" w={5} d="M112 84Q122 96 112 108M128 76Q144 96 128 116" /></>}
        {s === 'inside' ? <Rat x={206} y={148} k="bad" /> : s !== 'wire' && s !== 'hear' && s !== 'look' && <Rat x={330} y={150} k={s === 'size' && !thin ? 'off' : 'ink'} />}
        {s !== 'hear' && s !== 'inside' && s !== 'look' && <><D w={5} d={`M134 ${y}H118M134 150H118M126 ${y}V150`} /><T x={62} y={r1(150 - h / 2)}>{`${v.n}mm`}</T></>}
      </>}>
      {s === 'hear' && <><Btn onClick={() => go({ step: 'look' })}>조용해요</Btn><Btn onClick={() => go({ step: 'inside' })}>소리가 나요</Btn></>}
      {s === 'inside' && <Btn main onClick={() => go({ step: 'hear' })}>소리가 멎었어요</Btn>}
      {s === 'look' && <><Btn onClick={() => go({ step: 'size' })}>전선이 없어요</Btn><Btn onClick={() => go({ step: 'wire' })}>전선이 지나가요</Btn></>}
      {s === 'size' && <><Count name="틈의 너비" n={v.n} min={2} max={24} step={2} unit="mm" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main onClick={() => go({ step: 'done' })}>막았어요</Btn><Btn onClick={() => go({ step: 'wire' })}>전선이 지나가요</Btn></>}
      {(s === 'wire' || s === 'done') && <Btn onClick={() => go(start)}>다음 틈 보기</Btn>}
    </Page>
  );
}

/* ── 다시 들어가기 ── */

/** 닫아 둔 시간, 바람 통한 시간, 마른 바닥을 차례로 본다. */
export function DryEnter({ thumb = false, shut = 120, air = 30, number = '119' }: P & { /** 닫아 두는 시간(분) */ shut?: number; /** 바람을 통하는 시간(분) */ air?: number; number?: string } = {}) {
  type V = { step: 'wait' | 'air' | 'floor' | 'wet' | 'in' | 'dizzy'; n: number; a: number; /** 마지막으로 본 바닥 */ floor: '보기 전' | '젖음' | '마름' };
  const start: V = { step: 'wait', n: 30, a: 0, floor: '보기 전' }, full = { n: shut, a: air };
  const desk = useDesk<V>(() => start, at<V>({ open: { n: shut }, air: { step: 'air', n: shut, a: 10 }, floor: { step: 'floor', ...full }, wet: { step: 'wet', ...full, floor: '젖음' }, in: { step: 'in', ...full, floor: '마름' }, dizzy: { step: 'dizzy', ...full, floor: '마름' }, early: { step: 'dizzy', n: shut, a: 10 } })), { v, go } = desk, s = v.step;
  const left = shut - v.n, more = air - v.a, dry = v.floor === '마름', wet = v.floor === '젖음', bad = s === 'dizzy', open = s !== 'wait';
  const say = { wait: left > 0 ? `${left}분 더 기다려요` : '들어가서 창을 열어요', air: `${more}분 더 바람을 통해요`, floor: '바닥이 말랐나요?', wet: '아직 아무도 들이지 않아요', in: '이제 들어와요', dizzy: '모두 밖으로 나와요' }[s];
  const sub = { wait: left > 0 ? '문을 열지 않아요' : '일하는 사람만 마스크를 쓰고 들어가요', air: '창을 열어 두고 밖에서 기다려요', floor: '손대지 말고 눈으로 봐요', wet: '마를 때까지 창을 열어 둬요', in: '상과 그릇을 씻고 써요', dizzy: `숨이 답답하면 ${number}에 전화해요` }[s];
  const bar = (x: number, n: number, most: number, done: boolean) => <><D k="soft" w={8} d={`M${x} 178H${x + 150}`} />{n > 0 && <D k={done ? 'full' : 'go'} w={12} d={`M${x} 178H${r1(x + Math.min(1, n / most) * 150)}`} />}</>;
  return (
    <Page desk={desk} thumb={thumb} more={{ open: '창 열 차례', air: '바람 통함', floor: '바닥 봄', wet: '젖음', in: '들어옴', dizzy: '어지러움', early: '바람 통하다 어지러움' }} off="지난 시간은 이 기기가 세고 있어요." over="다시 들어가기" say={say} sub={sub} big={bad} h={204}
      label={`닫아 둔 시간 ${v.n}분, 바람 통한 시간 ${v.a}분. 바닥: ${v.floor}`}
      pic={<>
        <D k="body" d={box(24, 14, 250, 118)} /><D k="sheet" d={box(54, 30, 92, 54)} />{open ? <D k="go" w={6} d="M100 30V84M64 44L90 56M64 62L90 74M110 44L136 56M110 62L136 74" /> : <D w={4} d="M100 30V84M54 57H146" />}<T x={100} y={104}>창</T>
        <D k={open ? 'sheet' : 'off'} d={box(196, 42, 54, 90)} /><Dot x={240} y={90} r={4} k="ink" />
        <D k={dry ? 'go' : wet ? 'bad' : 'soft'} w={8} dash={!dry && !wet} d="M24 138H274" />
        {wet && <D k="bad" d="M70 122Q82 104 94 122Q94 132 82 132Q70 132 70 122ZM150 122Q162 104 174 122Q174 132 162 132Q150 132 150 122Z" />}
        <Man x={s === 'in' ? 166 : 340} y={134} k={bad ? 'off' : 'full'} />{bad && <D k="bad" w={6} d="M340 44Q332 44 332 36Q332 26 342 26Q356 26 356 40Q356 54 338 54" />}
        {bar(24, v.n, shut, left <= 0)}{bar(246, v.a, air, more <= 0)}<T x={99} y={158}>{s === 'wait' ? `${v.n} / ${shut}분` : ''}</T><T x={321} y={158}>{s === 'wait' ? '' : `${v.a} / ${air}분`}</T>
      </>}>
      {s === 'wait' && <><Count name="닫아 둔 시간" n={v.n} max={shut} step={30} unit="분" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'air', a: 0 })}>창을 모두 열었어요</Btn></>}
      {s === 'air' && <Count name="바람 통한 시간" n={v.a} max={air} step={10} unit="분" thumb={thumb} onSet={(a) => go(a >= air ? { a, step: 'floor' } : { a }, a >= air)} />}
      {s === 'floor' && <><Btn onClick={() => go({ step: 'in', floor: '마름' })}>말랐어요</Btn><Btn onClick={() => go({ step: 'wet', floor: '젖음' })}>아직 젖었어요</Btn></>}
      {s === 'wet' && <Btn main onClick={() => go({ step: 'in', floor: '마름' })}>이제 말랐어요</Btn>}
      {open && !bad && <Btn onClick={() => go({ step: 'dizzy' })}>어지럽대요</Btn>}
      {(s === 'in' || bad) && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 벌집에서 물러나기 ── */

const NEST = ['보호복의 틈을 모두 닫았어요', '물러날 길을 비웠어요', '가까이 있던 사람을 보냈어요'];

/** 큰 벌집이나 모르는 벌집은 건드리지 않는다. 벌이 몰려나오면 물러나는 것 하나만 보인다. */
export function NestBack({ thumb = false, checks = NEST, far = 20, watch = 30, number = '119' }: P & { checks?: string[]; /** 물러나는 거리(m) */ far?: number; /** 쏘인 뒤 지켜보는 시간(분) */ watch?: number; number?: string } = {}) {
  type V = { step: 'ask' | 'big' | 'dress' | 'work' | 'run' | 'hard' | 'sting' | 'rest'; on: string[]; m: number };
  const start: V = { step: 'ask', on: [], m: 5 };
  const desk = useDesk<V>(() => start, at<V>({ big: { step: 'big', m: far }, dress: { step: 'dress', on: checks.slice(0, 1) }, ready: { step: 'dress', on: checks }, work: { step: 'work', m: 0 }, run: { step: 'run', m: 10 }, far: { step: 'run', m: far }, hard: { step: 'hard', m: far }, sting: { step: 'sting', m: far }, rest: { step: 'rest', m: far } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, more = far - v.m, away = s === 'run' && more <= 0, bad = (s === 'run' && !away) || s === 'hard', wild = s === 'run';
  const say = { ask: '벌집이 얼마나 큰가요?', big: '손대지 않고 전화해요', dress: left ? '다가가기 전에 봐요' : '이제 다가가요', work: '천천히 움직여요', run: away ? '쏘인 데가 있나요?' : '머리를 감싸고 물러나요', hard: '바로 전화해요', sting: `${watch}분 동안 지켜봐요`, rest: '오늘은 다시 가지 않아요' }[s];
  const sub = { ask: '떨어져서 눈으로만 봐요', big: `${far}m 넘게 떨어져 ${number}에 말해요`, dress: left ? `볼 것이 ${left}가지 남았어요` : '한 사람은 떨어져서 지켜봐요', work: '막대로 치거나 물을 뿌리지 않아요', run: away ? '벌집 쪽으로 돌아가지 않아요' : `${more}m 더 가요. 팔을 휘두르지 않아요`, hard: `${number}에 벌에 쏘였다고 말해요`, sting: '침이 남아 있으면 긁어내고 물로 씻어요', rest: '보호복에 붙은 벌이 없는지 봐요' }[s];
  const x = r1(112 + Math.min(1, v.m / far) * 250);
  return (
    <Page desk={desk} thumb={thumb} more={{ big: '큰 벌집', dress: '입는 중', ready: '준비됨', work: '떼는 중', run: '물러나는 중', far: '다 물러남', hard: '숨이 답답함', sting: '쏘임', rest: '쏘이지 않음' }} off="본 기록은 이 기기에 남아 있어요." over="벌집" say={say} sub={sub} big={bad} h={204}
      label={`벌집에서 ${v.m}m, 정한 거리 ${far}m. 벌: ${wild ? '몰려나옴' : '조용함'}`}
      pic={<>
        <D w={6} d="M8 22H118M54 22V36" /><D k={s === 'big' || wild ? 'off' : 'body'} d={s === 'big' ? 'M54 34Q100 42 98 78Q94 118 54 124Q14 118 10 78Q8 42 54 34Z' : 'M54 34Q84 40 82 62Q78 88 54 92Q30 88 26 62Q24 40 54 34Z'} /><Dot x={54} y={s === 'big' ? 106 : 78} r={7} k="ink" /><D w={4} d={s === 'big' ? 'M18 62H92M14 82H96' : 'M32 52H76'} />
        {wild && ([[110, 54], [134, 88], [156, 50], [104, 104], [178, 76], [148, 116]] as const).map(([a, b]) => <Bee key={a} x={a} y={b} />)}
        <D k="soft" w={8} d="M112 186H362" /><D k={bad && wild ? 'bad' : 'go'} w={12} d={`M112 186H${x}`} /><D w={6} d="M362 180V200" />
        <Man x={Math.max(x, 112)} y={172} k={bad ? 'off' : 'full'} /><T x={x < 250 ? 320 : 240} y={148}>{`${v.m} / ${far}m`}</T>
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'dress' })}>주먹보다 작아요</Btn><Btn onClick={() => go({ step: 'big', m: far })}>크거나 잘 모르겠어요</Btn></>}
      {s === 'dress' && <><Ticks legend="다가가기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'work', m: 0 })}>벌집 떼기</Btn></>}
      {(s === 'dress' || s === 'work') && <Btn onClick={() => go({ step: 'run', m: s === 'work' ? 0 : 5 })}>벌이 몰려나와요</Btn>}
      {s === 'run' && !away && <Btn main onClick={() => go({ m: far })}>멀리 왔어요</Btn>}
      {((s === 'run') || s === 'sting' || s === 'rest') && <Btn main={away} onClick={() => go({ step: 'hard' })}>숨이 답답하거나 어지러워요</Btn>}
      {away && <><Btn onClick={() => go({ step: 'sting' })}>쏘인 데만 아파요</Btn><Btn onClick={() => go({ step: 'rest' })}>쏘이지 않았어요</Btn></>}
      {(s === 'big' || s === 'work' || s === 'hard' || s === 'sting' || s === 'rest') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

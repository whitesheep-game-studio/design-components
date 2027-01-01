import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 실내 클라이밍장 여덟 종(WSDS 1.86.0). 일하는 분이 손에 가루가 묻은 채 벽을 올려다보며 본다.
 * 줄이 걸렸는지 모르면 안 걸린 것으로 본다. 그때는 손을 놓으라는 말을 어디에도 두지 않는다.
 * 기간·횟수·시간과 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 벽. 오른쪽 모서리가 x다. 홀드 몇 개가 붙어 있다. */
const Wall = ({ x = 250 }: { x?: number }) => <><D k="body" w={5} d={`M10 8H${x}V186H10Z`} />{[[44, 40], [96, 66], [36, 104], [84, 140], [200, 48], [222, 108], [196, 150]].filter(([a]) => a < x - 20).map(([a, b]) => <D key={`${a}-${b}`} k="sheet" w={4} d={`M${a - 9} ${b + 6}Q${a - 8} ${b - 9} ${a + 2} ${b - 8}Q${a + 13} ${b - 6} ${a + 10} ${b + 6}Z`} />)}</>;
/** 볼 것 하나. 봤으면 표시하고 안 봤으면 빈 줄로 둔다. */
const Mark = ({ x, y, ok }: { x: number; y: number; ok: boolean }) => <D k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M${x} ${y}L${x + 16} ${y + 14}L${x + 46} ${y - 18}` : `M${x} ${y}H${x + 46}`} />;
const Down = ({ x, y }: { x: number; y: number }) => <D k="go" w={7} d={`M${x} ${y}V${y + 60}M${x - 16} ${y + 44}L${x} ${y + 62}L${x + 16} ${y + 44}`} />;

/* ── 오르기 전 서로 보기 ── */

const PAIR = ['오를 분 허리띠와 버클', '오를 분 매듭', '줄 잡을 분 허리띠와 버클', '줄 잡을 분 확보기에 낀 줄', '줄 잡을 분 카라비너 잠금'];

/** 상대가 모두 본 다음에만 오른다. 하나를 고치면 처음부터 다시 본다. */
export function PartnerCheck({ thumb = false, checks = PAIR }: P & { /** 다섯까지 */ checks?: string[] } = {}) {
  type V = { step: 'look' | 'fix' | 'up' | 'halt' | 'down'; on: string[] };
  const start: V = { step: 'look', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ some: { on: checks.slice(0, 2) }, fix: { step: 'fix' }, ready: { on: checks }, up: { step: 'up', on: checks }, halt: { step: 'halt' }, down: { step: 'down' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'fix' || s === 'halt', high = s === 'up' || s === 'halt';
  const say = { look: left ? '서로의 것을 만져 보며 봐요' : '이제 올라가요', fix: '아직 오르지 않아요', up: '눈을 떼지 않고 줄을 잡아요', halt: '줄에 매달리지 말라고 말해요', down: '바닥에 내려왔어요' }[s];
  const sub = { look: left ? `안 본 것이 ${left}가지 남았어요` : '떨어질 자리가 비었는지도 봐요', fix: '고치다 다른 것이 풀릴 수 있어 모두 다시 봐요', up: '이상한 것이 보이면 바로 말해요', halt: '홀드를 꼭 잡고 기다리게 하고 직원이 다른 줄로 올라가요', down: '다시 오를 때도 처음부터 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', fix: '고칠 것 있음', ready: '다 봄', up: '오르는 중', halt: '오른 뒤 이상함', down: '내려옴' }} off="본 것은 이 기기에 남아 있어요." over="줄을 거는 두 분" say={say} sub={sub} big={bad} h={196}
      label={{ look: `서로 본 것 ${checks.length - left}가지, 안 본 것 ${left}가지`, fix: '고칠 것이 있어 오르지 않음', up: '한 분이 오르고 한 분이 줄을 잡음', halt: '오른 뒤에 이상한 것이 보임. 홀드를 잡고 기다리는 중', down: '바닥에 내려옴' }[s]}
      pic={<><Wall /><Dot x={130} y={24} r={9} w={5} k="sheet" />
        <D k={s === 'halt' ? 'soft' : 'line'} dash={s === 'halt'} w={5} d={`M${high ? 104 : 92} ${high ? 78 : 138}Q112 50 124 30M136 30L182 138`} />
        <Guy x={high ? 100 : 88} y={high ? 112 : 180} k={bad ? 'off' : 'sel'} /><Guy x={186} y={180} k={s === 'fix' ? 'off' : 'sheet'} />
        {bad ? <Cross x={336} y={98} /> : s === 'down' ? <Done x={296} y={100} /> : s === 'up' ? <D k="go" w={8} d="M336 150V50M314 74L336 50L358 74" /> : checks.map((c, k) => <Mark key={c} x={310} y={26 + k * 37} ok={v.on.includes(c)} />)}</>}>
      {s === 'look' && <><Ticks legend="상대가 본 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'up' })}>올라갔어요</Btn><Btn onClick={() => go({ step: 'fix', on: [] })}>고칠 것이 있어요</Btn></>}
      {s === 'fix' && <Btn main onClick={() => go(start)}>고쳤어요, 모두 다시 보기</Btn>}
      {s === 'up' && <><Btn onClick={() => go({ step: 'down', on: [] })}>내려왔어요</Btn><Btn onClick={() => go({ step: 'halt', on: [] })}>이상한 것이 보여요</Btn></>}
      {s === 'halt' && <Btn main onClick={() => go({ step: 'down' })}>직원과 함께 내려왔어요</Btn>}
      {s === 'down' && <Btn main onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 자동 확보기 걸기 ── */

const CLIP = ['허리띠 고리에 걸었어요', '카라비너가 잠겼어요', '당겼더니 줄이 감겨요'];

/** 셋을 다 한 다음에만 막대를 치운다. 안 걸고 오른 분께는 손을 놓지 말라는 말이 먼저다. */
export function ClipFirst({ thumb = false, checks = CLIP }: P & { checks?: string[] } = {}) {
  type V = { step: 'clip' | 'climb' | 'back' | 'out' | 'bare' | 'walk' | 'staff'; /** 줄을 못 쓴다 */ broken: boolean; on: string[] };
  const start: V = { step: 'clip', broken: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ some: { on: checks.slice(0, 1) }, ready: { on: checks }, climb: { step: 'climb', on: checks }, back: { step: 'back' }, out: { step: 'out', broken: true }, bare: { step: 'bare' }, walk: { step: 'walk' }, staff: { step: 'staff' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, risk = s === 'bare' || s === 'walk' || s === 'staff', bad = risk || s === 'out', high = risk || s === 'climb', bar = s === 'clip' || s === 'out' || s === 'back';
  const landed = () => go({ step: v.broken ? 'out' : 'back', on: [] });
  const say = { clip: left ? '막대를 치우기 전에 걸어요' : '이제 막대를 치워요', climb: '손을 놓기 전에 줄을 내려다봐요', back: '줄을 막대에 다시 걸어요', out: '이 줄은 쓰지 않아요', bare: '손을 놓지 말라고 말해요', walk: '발 디딜 데를 하나씩 알려 줘요', staff: '직원이 다른 줄로 올라가요' }[s];
  const sub = { clip: left ? `할 일이 ${left}가지 남았어요` : '떨어질 자리가 비었는지도 봐요', climb: '줄이 늘어지면 홀드를 잡고 멈추라고 해요', back: '다음 분이 안 걸고 오르지 않게 길을 막아요', out: '막대로 막고 쓰지 말라는 표지를 걸어요', bare: '이름을 부르고 천천히 말해요. 그다음 내려올 수 있는지 물어요', walk: '한 사람만 말하고 아래 매트를 비워요', staff: '홀드를 꼭 잡고 있게 하고, 훈련받은 분만 올라가요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '거는 중', ready: '다 걺', climb: '오르는 중', back: '내려옴', out: '줄을 안 씀', bare: '안 걸고 오름', walk: '걸어 내려옴', staff: '직원이 감' }} off="한 일은 이 기기에 남아 있어요." over="자동 확보기" say={say} sub={sub} big={bad} h={196}
      label={{ clip: `길이 막대로 막혀 있음. 한 일 ${checks.length - left}가지, 남은 일 ${left}가지`, climb: '줄을 걸고 오르는 중', back: '바닥에 내려옴. 줄을 다시 걸 차례', out: '줄이 안 감겨 길을 막아 둠', bare: '줄을 믿을 수 없는 채 벽 위에 있음', walk: '홀드를 잡고 내려오는 중', staff: '직원이 다른 줄로 올라가는 중' }[s]}
      pic={<><Wall /><D k={v.broken ? 'off' : 'sheet'} w={5} d={phone(112, 12, 40, 26, 6)} />
        <D k={v.broken ? 'bad' : risk ? 'soft' : 'line'} dash={risk && !v.broken} w={5} d={high && !risk ? 'M132 38V74' : risk ? 'M132 38V176' : 'M132 38V132'} />
        {bar && <D k={s === 'out' ? 'bad' : 'go'} w={8} d="M60 186L132 134L204 186" />}
        {high ? <Guy x={risk ? 72 : 132} y={s === 'walk' ? 150 : 116} k={risk ? 'off' : 'sel'} /> : s === 'clip' && <Guy x={222} y={184} k="sel" />}
        {s === 'staff' && <><D w={5} d="M200 12V90" /><Guy x={200} y={150} k="sheet" /></>}
        {s === 'clip' ? checks.map((c, k) => <Mark key={c} x={310} y={50 + k * 48} ok={v.on.includes(c)} />) : s === 'climb' ? <D k="go" w={8} d="M336 150V50M314 74L336 50L358 74" /> : s === 'walk' || s === 'back' ? <Down x={336} y={66} /> : s === 'staff' ? <D k="go" w={8} d="M336 150V50M314 74L336 50L358 74" /> : <Cross x={336} y={98} />}</>}>
      {s === 'clip' && <><Ticks legend="오르기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'climb' })}>막대를 치우고 올라갔어요</Btn><Btn onClick={() => go({ step: 'out', broken: true, on: [] })}>당겨도 줄이 안 감겨요</Btn></>}
      {s === 'climb' && <><Btn onClick={() => go({ step: 'back', on: [] })}>내려왔어요</Btn><Btn onClick={() => go({ step: 'bare', broken: true, on: [] })}>오르는데 줄이 늘어져요</Btn></>}
      {s === 'back' && <Btn main onClick={() => go(start)}>걸고 막았어요</Btn>}
      {s === 'out' && <Btn main onClick={() => go(start)}>고친 분이 시험해 봤어요</Btn>}
      {!risk && <Btn onClick={() => go({ step: 'bare', on: [] })}>안 걸고 올라간 분이 있어요</Btn>}
      {s === 'bare' && <><Btn onClick={() => go({ step: 'walk' })}>홀드를 잡고 내려올 수 있대요</Btn><Btn onClick={() => go({ step: 'staff' })}>못 하거나 모르겠대요</Btn></>}
      {s === 'walk' && <><Btn onClick={landed}>바닥에 내려왔어요</Btn><Btn onClick={() => go({ step: 'staff' })}>더는 못 내려오겠대요</Btn></>}
      {s === 'staff' && <Btn main onClick={landed}>바닥에 내려왔어요</Btn>}
    </Page>
  );
}

/* ── 매트 비우기 ── */

const MATS = ['왼쪽', '가운데', '오른쪽'];

/** 비우거나 붙인 자리는 다시 본다. 오르는 동안 누가 들어오면 오르던 분을 먼저 멈춘다. */
export function MatClear({ thumb = false, mats = MATS }: P & { /** 셋까지 */ mats?: string[] } = {}) {
  type V = { step: 'look' | 'who' | 'thing' | 'gap' | 'shut' | 'up' | 'halt'; i: number };
  const start: V = { step: 'look', i: 0 }, n = mats.length;
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 1 }, who: { step: 'who', i: 1 }, thing: { step: 'thing', i: 1 }, gap: { step: 'gap', i: 1 }, shut: { step: 'shut', i: 1 }, ready: { i: n }, up: { step: 'up', i: n }, halt: { step: 'halt', i: n } })), { v, go } = desk, s = v.step;
  const ready = s === 'look' && v.i >= n, bad = s === 'halt' || s === 'shut', found = s === 'who' || s === 'thing' || s === 'gap', name = mats[Math.min(v.i, n - 1)];
  const say = { look: ready ? '이제 올라가요' : `${name} 매트에 무엇이 있나요?`, who: '비켜 달라고 말해요', thing: '매트 밖으로 치워요', gap: '틈이 없게 붙여요', shut: '그 벽을 막아 둬요', up: '매트에 들어오는 분을 봐요', halt: '홀드를 잡고 기다리라고 말해요' }[s];
  const sub = { look: ready ? '옆 길에서 오르는 분과 겹치지 않는지도 봐요' : `안 본 자리가 ${n - v.i}곳 남았어요`, who: '비켜난 다음 그 자리를 다시 봐요', thing: '물병과 솔과 휴대폰을 모두 옮겨요', gap: '발이 빠지면 발목이 꺾여요', shut: '틈이 있는 채로는 오르지 않아요', up: '아이는 갑자기 뛰어 들어올 수 있어요', halt: '그다음 들어온 분께 비켜 달라고 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', who: '사람이 있음', thing: '물건이 있음', gap: '벌어짐', shut: '벽을 막음', ready: '다 비움', up: '오르는 중', halt: '누가 들어옴' }} off="본 자리는 이 기기에 남아 있어요." over="볼더링 매트" say={say} sub={sub} big={bad} h={196}
      label={s === 'up' ? '매트를 비우고 오르는 중' : s === 'halt' ? '오르는 중에 누가 매트로 들어옴' : `비운 자리 ${Math.min(v.i, n)}곳, 안 본 자리 ${Math.max(0, n - v.i - (s === 'look' ? 0 : 1))}곳${{ who: `. ${name}에 사람이 있음`, thing: `. ${name}에 물건이 있음`, gap: `. ${name} 매트가 벌어짐`, shut: `. ${name} 매트가 벌어져 벽을 막음`, look: '' }[s]}`}
      pic={<><D k="body" w={5} d="M10 8H410V100H10Z" />{[[60, 34], [150, 70], [206, 30], [280, 72], [356, 38]].map(([a, b]) => <D key={a} k="sheet" w={4} d={`M${a - 9} ${b + 6}Q${a - 8} ${b - 9} ${a + 2} ${b - 8}Q${a + 13} ${b - 6} ${a + 10} ${b + 6}Z`} />)}
        {mats.map((m, k) => { const X = 10 + k * 135, me = k === v.i && s !== 'up' && s !== 'halt', ok = k < v.i, hit = me && (found || s === 'shut') || (s === 'halt' && k === 1); return <g key={m}><D k={hit ? 'off' : ok ? 'sel' : me ? 'sheet' : 'soft'} dash={!ok && !me} w={me || hit ? 7 : 5} d={phone(X, 134, 130, 54, 8)} /><T x={X + (ok && !hit ? 54 : 65)} y={161}>{m}</T>
          {ok && !hit && <D k="go" w={6} d={`M${X + 96} 161L${X + 104} 169L${X + 118} 152`} />}
          {me && s === 'thing' && <D k="sheet" w={5} d={`M${X + 20} 134V104H${X + 26}V94H${X + 38}V104H${X + 44}V134Z`} />}{me && (s === 'gap' || s === 'shut') && <D k="bad" w={9} d={`M${X + 128} 130L${X + 120} 148L${X + 134} 166L${X + 126} 190`} />}</g>; })}
        {s === 'who' && <Guy x={36 + Math.min(v.i, n - 1) * 135} y={134} k="off" />}{s === 'shut' && <Cross x={210} y={54} r={30} />}
        {(s === 'up' || s === 'halt') && <Guy x={204} y={92} k="sel" />}{s === 'halt' && <Guy x={164} y={182} k="off" />}</>}>
      {s === 'look' && !ready && <><Btn onClick={() => go({ i: v.i + 1 })}>비었어요</Btn><Btn onClick={() => go({ step: 'who' })}>사람이 있어요</Btn><Btn onClick={() => go({ step: 'thing' })}>물건이 있어요</Btn><Btn onClick={() => go({ step: 'gap' })}>매트가 벌어졌어요</Btn></>}
      {ready && <Btn main onClick={() => go({ step: 'up' })}>올라갔어요</Btn>}
      {s === 'who' && <Btn main onClick={() => go({ step: 'look' })}>비켰어요, 다시 보기</Btn>}
      {s === 'thing' && <Btn main onClick={() => go({ step: 'look' })}>치웠어요, 다시 보기</Btn>}
      {s === 'gap' && <><Btn onClick={() => go({ step: 'look' })}>붙였어요, 다시 보기</Btn><Btn onClick={() => go({ step: 'shut' })}>못 붙이겠어요</Btn></>}
      {s === 'shut' && <Btn main onClick={() => go(start)}>고쳤어요, 처음부터 보기</Btn>}
      {s === 'up' && <><Btn main onClick={() => go({ step: 'halt' })}>누가 매트로 들어왔어요</Btn><Btn onClick={() => go(start)}>내려왔어요</Btn></>}
      {s === 'halt' && <Btn main onClick={() => go({ step: 'up' })}>비켰어요</Btn>}
      {s === 'look' && v.i > 0 && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 돌아가는 홀드 ── */

/** 까닭을 찾기 전에 길부터 막는다. 손으로 당겨 본 다음에만 연다. */
export function HoldSpin({ thumb = false, most = 2 }: P & { /** 조여 볼 횟수 */ most?: number } = {}) {
  type V = { step: 'shut' | 'wait' | 'look' | 'tight' | 'test' | 'off' | 'plan' | 'ready' | 'open'; n: number; /** 홀드를 뗐다 */ gone: boolean };
  const start: V = { step: 'shut', n: 0, gone: false };
  const desk = useDesk<V>(() => start, at<V>({ wait: { step: 'wait' }, look: { step: 'look' }, tight: { step: 'tight', n: 1 }, test: { step: 'test', n: 1 }, off: { step: 'off', n: most }, plan: { step: 'plan', gone: true }, ready: { step: 'ready', n: 1 }, open: { step: 'open', n: 1 } })), { v, go } = desk, s = v.step;
  const bad = s === 'shut' || s === 'wait' || s === 'off', roped = s !== 'shut' && s !== 'wait' && s !== 'open', again = v.n > 0;
  const say = { shut: '그 길부터 막아요', wait: '내려올 때까지 기다려요', look: '홀드에 금이 갔나요?', tight: again ? '한 번 더 조여요' : '가운데 볼트를 조여요', test: '손으로 당기고 돌려 봐요', off: '홀드를 떼어 내요', plan: '그 홀드 없이 오를 수 있나요?', ready: '막은 것을 걷어요', open: '길을 열었어요' }[s];
  const sub = { shut: '돌아가는 쪽을 피해 잡으라고 하지 않아요', wait: '그 홀드를 잡지 말라고 알려 줘요', look: '가루를 털고 볼트 둘레를 봐요', tight: '홀드 회사가 적은 만큼만 조여요', test: '매달리기 전에 바닥에서 먼저 해 봐요', off: '더 조이면 벽 속 나사가 망가질 수 있어요', plan: '빈 구멍에 손가락이 끼지 않게 막아요', ready: v.gone ? '길 표지도 새로 고쳐요' : '떨어질 자리가 비었는지도 봐요', open: '다시 돈다고 하면 바로 막아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wait: '오르는 중', look: '살펴보기', tight: '조이기', test: '당겨 보기', off: '떼기', plan: '빈 구멍', ready: '다시 열기 전', open: '열림' }} off="한 일은 이 기기에 남아 있어요." over="돌아가는 홀드" say={say} sub={sub} big={bad} h={196}
      label={`길 ${s === 'open' ? '열림' : roped ? '막아 둠' : '아직 안 막음'}. ${v.gone ? '홀드를 뗌' : `조인 횟수 ${v.n}번, 정한 횟수 ${most}번`}${s === 'wait' ? '. 누가 오르고 있음' : ''}`}
      pic={<><D k="body" w={5} d="M10 8H270V186H10Z" />
        {v.gone ? <><Dot x={140} y={98} r={44} k="soft" dash w={5} /><Dot x={140} y={98} r={8} w={5} k="off" /></> : <><D k={s === 'open' || s === 'ready' ? 'sel' : bad ? 'off' : 'sheet'} w={6} d="M78 124Q70 66 128 52Q196 44 206 96Q212 138 166 144Q104 152 78 124Z" /><Dot x={140} y={98} r={13} w={6} k="sheet" /><D w={5} d="M133 98H147" />
          {(s === 'shut' || s === 'test' || s === 'tight') && <D k={s === 'shut' ? 'bad' : 'go'} w={7} d="M222 60Q250 98 222 136M240 130L220 138L218 116" />}{s === 'off' && !again && <D k="bad" w={6} d="M104 62L118 84L106 100L124 126" />}{s === 'look' && <><Dot x={196} y={70} r={30} w={7} k="soft" /><D w={9} d="M217 92L244 122" /></>}</>}
        {roped && <D k="bad" w={7} d="M10 28L270 20M10 176L270 168" />}{s === 'wait' && <Guy x={48} y={150} k="off" />}
        {s === 'open' ? <Done x={300} y={98} /> : v.gone ? null : <>{Array.from({ length: most }, (_, k) => <Mark key={k} x={318} y={70 + k * 52} ok={k < v.n} />)}<T x={340} y={30}>{`${v.n} / ${most}번`}</T></>}</>}>
      {s === 'shut' && <><Btn onClick={() => go({ step: 'look' })}>길을 막았어요</Btn><Btn onClick={() => go({ step: 'wait' })}>누가 오르고 있어요</Btn></>}
      {s === 'wait' && <Btn main onClick={() => go({ step: 'shut' })}>내려왔어요</Btn>}
      {s === 'look' && <><Btn onClick={() => go({ step: 'tight' })}>금은 없어요</Btn><Btn onClick={() => go({ step: 'off' })}>금이 갔거나 모르겠어요</Btn></>}
      {s === 'tight' && <Btn main onClick={() => go({ step: 'test', n: v.n + 1 })}>조였어요</Btn>}
      {(s === 'tight' || s === 'test') && <Btn onClick={() => go({ step: 'off' })}>금이 보여요</Btn>}
      {s === 'test' && <><Btn onClick={() => go({ step: 'ready' })}>안 돌아가요</Btn><Btn onClick={() => go({ step: v.n >= most ? 'off' : 'tight' })}>아직 돌아가요</Btn></>}
      {s === 'off' && <Btn main onClick={() => go({ step: 'plan', gone: true })}>뗐어요</Btn>}
      {s === 'plan' && <><Btn onClick={() => go({ step: 'ready' })}>없어도 오를 수 있어요</Btn><Btn onClick={() => go({ step: 'tight', n: 0, gone: false })}>새 홀드를 달았어요</Btn></>}
      {s === 'ready' && <Btn main onClick={() => go({ step: 'open' })}>길을 열었어요</Btn>}
      {s === 'open' && <><Btn onClick={() => go(start)}>또 돌아간대요</Btn><Btn onClick={() => go(start)}>다음 홀드 보기</Btn></>}
    </Page>
  );
}

/* ── 로프 손으로 훑기 ── */

const ROPE = ['처음 쓴 날이 정한 기간 안이에요', '약품이 묻은 적이 없어요', '크게 떨어진 적이 없어요'];

/** 모르면 쓰지 않는다. 끝까지 훑어도 이상이 없다고 하지 않고 못 찾았다고 말한다. */
export function RopeFeel({ thumb = false, long = 40, checks = ROPE }: P & { /** 로프의 길이(m) */ long?: number; checks?: string[] } = {}) {
  type V = { step: 'ask' | 'feel' | 'out' | 'cut' | 'done'; /** 빼기 전에 하던 일 */ from: 'ask' | 'feel' | 'done'; m: number; on: string[] };
  const start: V = { step: 'ask', from: 'ask', m: 0, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ some: { on: checks.slice(0, 1) }, feel: { step: 'feel', on: checks, m: 15 }, end: { step: 'feel', on: checks, m: long }, out: { step: 'out', from: 'feel', on: checks, m: 15 }, cut: { step: 'cut', m: 15 }, done: { step: 'done', on: checks, m: long } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'out', out = s === 'out' || s === 'cut', end = v.m >= long, drop = () => go({ step: 'out', from: s as V['from'] });
  const say = { ask: left ? '로프에 적힌 것을 봐요' : '이제 손으로 훑어요', feel: end ? '끝까지 훑었어요' : '손가락 사이로 천천히 훑어요', out: '이 로프는 쓰지 않아요', cut: '버린 것으로 적었어요', done: '이상한 데를 못 찾았어요' }[s];
  const sub = { ask: left ? `모르는 것이 ${left}가지 남았어요` : '끝에서 끝까지 만져 봐요', feel: end ? '반대쪽 끝의 매듭 자리도 봐요' : `${long - v.m}m 남았어요. 납작하거나 딱딱한 데를 찾아요`, out: '벽에서 내리고 다시 못 걸게 잘라요', cut: '자른 토막도 벽에 쓰지 않아요', done: '속이 상한 것은 안 만져질 수 있어요. 크게 떨어지면 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '묻는 중', feel: '훑는 중', end: '끝까지 훑음', out: '쓰지 않음', cut: '잘라 버림', done: '못 찾음' }} off="훑은 길이는 이 기기에 남아 있어요." over="로프" say={say} sub={sub} big={bad} h={196}
      label={`훑은 길이 ${v.m}m, 온 길이 ${long}m. ${{ ask: `아는 것 ${checks.length - left}가지, 모르는 것 ${left}가지`, feel: '훑는 중', out: '쓰지 않기로 함', cut: '잘라 버림', done: '이상한 데를 못 찾음' }[s]}`}
      pic={<>{s === 'cut' ? <D k="off" w={11} d="M30 60H100M140 60H200M30 110H80M120 110H210M60 156H130M166 156H220" /> : <><Dot x={120} y={98} r={78} w={11} k={bad ? 'off' : 'sheet'} /><Dot x={120} y={98} r={54} w={11} k={bad ? 'off' : 'sheet'} /><Dot x={120} y={98} r={30} w={11} k={bad ? 'off' : 'sheet'} />{s === 'feel' && !end && <D k="sel" w={5} d="M150 20H204Q218 22 214 36H226Q238 40 232 52H220Q232 58 224 68H150Z" />}</>}
        {bad && <Cross x={120} y={98} r={44} />}
        {s === 'ask' ? checks.map((c, k) => <Mark key={c} x={310} y={50 + k * 48} ok={v.on.includes(c)} />) : <><Bar x={256} end={400} y={124} part={v.m / long} k={out ? 'bad' : 'go'} /><D w={6} d="M400 108V140" /><T x={328} y={88}>{`${v.m} / ${long}m`}</T></>}</>}>
      {s === 'ask' && <><Ticks legend="아는 것만 눌러요" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'feel' })}>손으로 훑기</Btn><Btn onClick={drop}>아니거나 모르는 것이 있어요</Btn></>}
      {s === 'feel' && <><Count name="훑은 길이" n={v.m} max={long} step={5} unit="m" thumb={thumb} onSet={(m) => go({ m }, false)} /><Btn main off={!end} onClick={() => go({ step: 'done' })}>끝까지 훑었어요</Btn><Btn onClick={drop}>납작하거나 딱딱해요</Btn><Btn onClick={drop}>부풀거나 속이 보여요</Btn></>}
      {s === 'out' && <><Btn onClick={() => go({ step: 'cut', on: [] })}>잘라서 버렸어요</Btn><Btn onClick={() => go({ step: v.from })}>잘못 눌렀어요</Btn></>}
      {s === 'done' && <Btn onClick={drop}>다시 보니 이상해요</Btn>}
      {(s === 'done' || s === 'cut') && <Btn main onClick={() => go(start)}>다음 로프 보기</Btn>}
    </Page>
  );
}

/* ── 처음 온 분 안내 ── */

const TELL = ['두 발로 내리고 무릎을 굽혀요', '팔을 뒤로 짚지 않아요', '다 오르면 홀드를 잡고 내려와요', '남이 떨어질 자리에 안 들어가요'];

/** 낮은 데서 직접 해 본 다음에만 벽에 보낸다. 몇 번 했는지는 보이지 않는다. */
export function FirstClimb({ thumb = false, checks = TELL }: P & { /** 넷까지 */ checks?: string[] } = {}) {
  type V = { step: 'ask' | 'no' | 'child' | 'tell' | 'try' | 'again' | 'go'; /** 한 발로 내리거나 무릎을 폈다 */ stiff: boolean; on: string[] };
  const start: V = { step: 'ask', stiff: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ no: { step: 'no' }, child: { step: 'child' }, tell: { step: 'tell', on: checks.slice(0, 2) }, try: { step: 'try', on: checks }, again: { step: 'again', on: checks }, feet: { step: 'again', stiff: true, on: checks }, go: { step: 'go', on: checks } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'no';
  const say = { ask: '오늘 몸은 어떠세요?', no: '오늘은 벽에 오르지 않아요', child: '보호자를 기다려요', tell: left ? '떨어지는 법을 먼저 알려요' : '이제 낮은 데서 해 봐요', try: '무릎 높이에서 내려 보게 해요', again: v.stiff ? '두 발로 내리고 무릎을 굽히게 해요' : '팔을 가슴 앞에 모으게 해요', go: '이제 벽에 가요' }[s];
  const sub = { ask: '술을 드셨는지, 아픈 데가 있는지 함께 여쭤요', no: '다음에 오시면 처음부터 알려 드린다고 해요', child: '오실 때까지 매트 밖에서 함께 있어요', tell: left ? `알릴 것이 ${left}가지 남았어요` : '말로만 듣고 벽에 가지 않아요', try: '내릴 때 발과 팔을 봐요', again: v.stiff ? '처음에는 저절로 다리를 펴게 돼요. 다시 해 봐요' : '처음에는 저절로 뒤로 짚게 돼요. 다시 해 봐요', go: '돌아가는 홀드가 있으면 알려 달라고 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ no: '오늘은 안 됨', child: '보호자 기다림', tell: '알리는 중', try: '해 보는 중', again: '팔 다시 알리기', feet: '발 다시 알리기', go: '벽에 감' }} off="알린 것은 이 기기에 남아 있어요." over="처음 온 분" say={say} sub={sub} big={bad} h={196}
      label={{ ask: '처음 온 분께 몸이 어떤지 여쭙는 중', no: '오늘은 벽에 오르지 않음', child: '아이가 보호자를 기다림', tell: `알려 드린 것 ${checks.length - left}가지, 남은 것 ${left}가지`, try: '낮은 데서 내려 보는 중', again: v.stiff ? '한 발로 내리거나 무릎을 펴서 다시 알림' : '팔을 뒤로 짚어 다시 알림', go: '해 보고 벽에 감' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {s === 'try' || s === 'again' || s === 'go' ? <><D k="body" w={5} d="M10 8H110V184H10Z" /><D k="sheet" w={4} d="M84 62Q86 46 98 48Q112 52 108 64Z" /><D k="sel" w={5} d={phone(122, 160, 150, 24, 8)} />
          {s === 'again' ? <><Dot x={178} y={92} r={13} k="off" w={5} /><D k="off" w={5} d="M164 108H192L204 142H168Z" /><D k="bad" w={8} d={v.stiff ? 'M178 142V158M192 142L222 152M180 114L204 124' : 'M166 114L134 156M196 142L232 130L240 158'} /></> : <><Dot x={190} y={72} r={13} k="sel" w={5} /><D k="sel" w={5} d="M176 88H204L200 124H178Z" /><D k="go" w={8} d="M182 124L168 140L178 158M198 124L214 140L206 158M180 96L198 108" /></>}
          {s === 'go' ? <Done x={302} y={98} /> : s === 'again' ? <Cross x={336} y={92} r={28} /> : <Down x={336} y={60} />}</> : <>
          <Guy x={s === 'child' ? 90 : 110} y={180} k={bad ? 'off' : 'sel'} />{s === 'child' ? <><D k="soft" dash w={5} d="M150 84H206V180H150Z" /><Dot x={320} y={96} r={40} k="sheet" w={6} /><D w={6} d="M320 70V98L338 110" /></> : <Guy x={200} y={180} k="sheet" />}
          {s === 'ask' && <T x={155} y={70}>?</T>}{bad && <Cross x={336} y={98} />}{s === 'tell' && checks.map((c, k) => <Mark key={c} x={310} y={36 + k * 42} ok={v.on.includes(c)} />)}</>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'tell', on: [] })}>마시지 않았고 아픈 데도 없대요</Btn><Btn onClick={() => go({ step: 'no' })}>술을 마셨거나 아픈 데가 있대요</Btn><Btn onClick={() => go({ step: 'child' })}>아이가 혼자 왔어요</Btn></>}
      {s === 'child' && <Btn main onClick={() => go({ step: 'ask' })}>보호자가 왔어요</Btn>}
      {s === 'tell' && <><Ticks legend="알려 드린 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'try' })}>낮은 데서 해 보기</Btn></>}
      {s === 'try' && <><Btn onClick={() => go({ step: 'go' })}>두 발로 내리고 무릎을 굽혔어요</Btn><Btn onClick={() => go({ step: 'again', stiff: false })}>팔을 뒤로 짚었어요</Btn><Btn onClick={() => go({ step: 'again', stiff: true })}>한 발로 내리거나 무릎을 폈어요</Btn></>}
      {s === 'again' && <Btn main onClick={() => go({ step: 'try' })}>다시 해 보기</Btn>}
      {(s === 'tell' || s === 'try' || s === 'again') && <Btn onClick={() => go({ step: 'no', on: [] })}>오늘은 그만하신대요</Btn>}
      {(s === 'no' || s === 'child' || s === 'go') && <Btn main={s !== 'child'} onClick={() => go(start)}>다음 분 보기</Btn>}
    </Page>
  );
}

/* ── 떨어져 다쳤을 때 ── */

const PROP = ['아픈 데 양옆에 담요를 말아 댔어요', '발목과 무릎이 안 움직여요', '병원에 갈 차를 불렀어요'];

/** 일으키지 않는다. 모르겠다는 답은 나쁜 쪽으로 본다. 대답이 없다는 단추는 맡길 때까지 늘 둔다. */
export function AnkleStill({ thumb = false, checks = PROP, number = '119' }: P & { checks?: string[]; number?: string } = {}) {
  type V = { step: 'clear' | 'ask' | 'neck' | 'toes' | 'call' | 'prop' | 'hand' | 'silent' | 'press'; /** 매트를 비웠는지 */ safe: boolean; /** 대답이 없던 적이 있다 */ faint: boolean; on: string[] };
  const start: V = { step: 'clear', safe: false, faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ask: { step: 'ask', safe: true }, neck: { step: 'neck', safe: true }, toes: { step: 'toes', safe: true }, call: { step: 'call', safe: true }, prop: { step: 'prop', safe: true, on: checks.slice(0, 1) }, hand: { step: 'hand', safe: true }, silent: { step: 'silent', safe: true }, press: { step: 'press', safe: true } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'neck' || s === 'call' || s === 'silent' || s === 'press', phoned = s === 'neck' || s === 'call' || s === 'press';
  /** 숨을 쉬면 목을 다친 것으로 본다. 매트를 안 비웠으면 비우기부터다. */
  const back = () => go({ faint: true, step: v.safe ? 'neck' : 'clear' });
  const say = { clear: '위에 있는 분을 멈추고 매트를 비워요', ask: '목이나 등이 아픈가요?', neck: `${number}에 전화하고 머리를 잡아요`, toes: '발끝이 차갑거나 저린가요?', call: `${number}에 바로 전화해요`, prop: left ? '아픈 데를 그대로 받쳐요' : '이제 병원으로 가요', hand: '맡겼어요', silent: '숨을 쉬나요?', press: '가슴을 눌러요' }[s];
  const sub = { clear: '또 떨어지면 함께 다쳐요', ask: '손발이 저린지도 여쭤요. 일으켜 세우지 않아요', neck: '몸을 돌리거나 옮기지 않고 구급대를 기다려요', toes: '빛깔이 다른 발과 같은지도 봐요', call: '뼈를 맞추지 않고 그대로 둬요', prop: left ? `할 일이 ${left}가지 남았어요. 서 보라고 하지 않아요` : '가는 동안에도 발끝을 다시 봐요', hand: '몇 시에 얼마나 높은 데서 떨어졌는지 전해요', silent: v.safe ? '가슴이 오르내리는지 봐요' : '가슴이 오르내리는지 봐요. 위에 있는 분도 멈추게 해요', press: v.safe ? `${number}에 알리고 제세동기를 가져오게 해요` : `위에 있는 분도 멈추게 하고 ${number}에 알려요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ask: '목 묻기', neck: '목을 다침', toes: '발끝 보기', call: '발끝이 차가움', prop: '받치기', hand: '맡김', silent: '대답 없음', press: '숨을 안 쉼' }} off={`인터넷이 없어도 전화는 돼요. ${number}에 전화해요.`} over="매트에서 다친 분" say={say} sub={sub} big={bad} h={196}
      label={`${{ clear: '다친 사람이 매트에 누워 있음', ask: '다친 사람이 매트에 누워 있음', neck: '목을 다친 것으로 봄. 전화함', toes: '발끝을 살펴봄', call: '발끝이 차갑거나 저림. 전화함', prop: `다친 데를 받침. 한 일 ${checks.length - left}가지, 남은 일 ${left}가지`, hand: '맡김', silent: '대답이 없음', press: '숨을 안 쉼. 가슴을 누르는 중' }[s]}. 매트 ${v.safe ? '비움' : '안 비움'}`}
      pic={<><D k="body" w={5} d="M10 8H62V160H10Z" /><D k={v.safe ? 'sel' : 'soft'} dash={!v.safe} w={5} d={phone(70, 160, 232, 26, 8)} />
        {!v.safe && (s === 'clear' || s === 'silent' || s === 'press') && <><Guy x={104} y={82} k="off" /><D k="bad" w={7} d="M150 24V74M136 60L150 76L164 60" /></>}
        <Lie x={186} y={140} k={bad ? 'off' : 'sheet'} />{s === 'neck' && <D k="bad" w={7} d="M134 104V120M122 110L134 122L146 110" />}{(s === 'toes' || s === 'call') && <D k="bad" w={7} d="M232 96V114M220 104L232 116L244 104" />}
        {(s === 'prop' || s === 'hand') && <D k="go" w={7} d="M196 118H252M196 162H252" />}{s === 'press' && <Guy x={194} y={118} k="sheet" />}{s === 'silent' && <T x={186} y={84}>?</T>}
        {phoned && <Ring x={336} y={40} no={number} />}{s === 'prop' && checks.map((c, k) => <Mark key={c} x={334} y={50 + k * 48} ok={v.on.includes(c)} />)}{s === 'hand' && <Done x={316} y={90} />}</>}>
      {s === 'clear' && <Btn main onClick={() => go({ safe: true, step: v.faint ? 'neck' : 'ask' })}>멈추고 비웠어요</Btn>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'toes' })}>안 아프대요</Btn><Btn onClick={() => go({ step: 'neck' })}>아프거나 저리대요</Btn><Btn onClick={() => go({ step: 'neck' })}>잘 모르겠어요</Btn></>}
      {s === 'toes' && <><Btn onClick={() => go({ step: 'prop', on: [] })}>따뜻하고 안 저리대요</Btn><Btn onClick={() => go({ step: 'call' })}>차갑거나 저리대요</Btn><Btn onClick={() => go({ step: 'call' })}>잘 모르겠어요</Btn></>}
      {s === 'prop' && <><Ticks legend="가기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'hand' })}>병원으로 갔어요</Btn><Btn onClick={() => go({ step: 'call' })}>발끝이 차가워졌어요</Btn></>}
      {(s === 'neck' || s === 'call') && <Btn main onClick={() => go({ step: 'hand' })}>구급대에 맡겼어요</Btn>}
      {(s === 'neck' || s === 'call') && !v.faint && <Btn onClick={() => go({ step: 'ask' })}>잘못 눌렀어요, 다시 묻기</Btn>}
      {s !== 'silent' && s !== 'press' && s !== 'hand' && <Btn onClick={() => go({ step: 'silent' })}>대답이 없어요</Btn>}
      {s === 'silent' && <><Btn onClick={back}>숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'press' })}>안 쉬거나 모르겠어요</Btn></>}
      {s === 'press' && <><Btn onClick={back}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'hand' })}>구급대에 맡겼어요</Btn></>}
      {(s === 'silent' || s === 'press') && !v.safe && <Btn onClick={() => go({ safe: true })}>멈추고 비웠어요</Btn>}
      {s === 'hand' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 위에서 굳은 분 내리기 ── */

type Word = { say: string; sub: string };
const WORDS: Word[] = [{ say: '숨을 길게 쉬자고 말해요', sub: '급하지 않다고 하고 함께 세어요' }, { say: '두 발을 편한 데 디디게 해요', sub: '발 디딜 홀드를 하나씩 알려 줘요' }, { say: '줄에 앉듯 엉덩이를 빼게 해요', sub: '줄이 팽팽해지는 것을 느끼게 해요' }];

/** 줄이 걸린 것을 본 다음에만 손을 놓게 한다. 정한 시간이 되면 더 달래지 않고 직원이 올라간다. */
export function TopFreeze({ thumb = false, most = 5, words = WORDS }: P & { /** 직원이 올라가기 시작하는 시간(분) */ most?: number; /** 셋까지 */ words?: Word[] } = {}) {
  type V = { step: 'look' | 'talk' | 'low' | 'staff' | 'down'; tied: boolean; i: number; m: number; /** 직원이 올라간다고 사람이 눌렀다. 시간만으로는 그렇게 알리지 않는다 */ sent: boolean };
  const start: V = { step: 'look', tied: false, i: 0, m: 0, sent: false }, n = words.length;
  const desk = useDesk<V>(() => start, at<V>({ talk: { step: 'talk', tied: true, i: 1, m: 2 }, ready: { step: 'talk', tied: true, i: n, m: 3 }, low: { step: 'low', tied: true, i: n, m: 3 }, bare: { step: 'staff', sent: true }, late: { step: 'staff', tied: true, i: 1, m: most }, down: { step: 'down', tied: true } })), { v, go } = desk, s = v.step;
  const ready = s === 'talk' && v.i >= n, bare = s === 'staff' && !v.tied, bad = s === 'staff', word = words[Math.min(v.i, n - 1)];
  const say = { look: '줄이 걸려 있나요?', talk: ready ? '이제 손을 놓아도 된다고 말해요' : word.say, low: '천천히 내려오고 있어요', staff: bare ? '홀드를 꼭 잡으라고 말해요' : '직원이 다른 줄로 올라가요', down: '바닥에 내려왔어요' }[s];
  const sub = { look: '허리띠 고리에 걸린 것을 눈으로 봐요', talk: ready ? '아래가 비었는지 먼저 봐요' : word.sub, low: '발로 벽을 살살 밀며 오게 해요', staff: bare ? '직원이 다른 줄로 올라가요. 훈련받은 분만 가요' : '훈련받은 분이 곁에서 함께 내려와요', down: '앉아서 쉬게 하고 물을 드려요' }[s];
  const high = s !== 'down', Y = s === 'low' ? 140 : 100;
  return (
    <Page desk={desk} thumb={thumb} more={{ talk: '말 거는 중', ready: '앉을 차례', low: '내려오는 중', bare: '줄이 안 걸림', late: '시간이 됨', down: '내려옴' }} off="센 시간은 이 기기에 남아 있어요." over="벽 위에 있는 분" say={say} sub={sub} big={bad} h={196}
      label={s === 'down' ? '바닥에 내려옴' : `줄 ${v.tied ? '걸림' : s === 'look' ? '아직 안 봄' : '안 걸렸거나 모름'}. ${v.tied ? `한 것 ${Math.min(v.i, n)}가지, 버틴 시간 ${v.m}분, 정한 시간 ${most}분` : '벽 위에서 못 내려옴'}${bad && v.sent ? '. 직원이 올라가는 중' : ''}`}
      pic={<><Wall /><D k="sheet" w={5} d={phone(112, 12, 40, 20, 6)} />
        {high && <><D k={v.tied ? 'line' : 'soft'} dash={!v.tied} w={5} d={v.tied ? `M132 32V${Y - 46}` : 'M132 32V176'} /><Guy x={v.tied ? 132 : 80} y={Y + 8} k={bad ? 'off' : 'sel'} /></>}
        {s === 'down' && <Guy x={132} y={184} k="sel" />}{s === 'look' && <T x={164} y={70}>?</T>}{s === 'staff' && <><D w={5} d="M204 12V100" /><Guy x={204} y={164} k="sheet" /></>}
        {s === 'down' ? <Done x={300} y={98} /> : s === 'low' ? <Down x={336} y={66} /> : s === 'look' || bare ? <D k={bare ? 'bad' : 'soft'} w={9} d="M312 92Q312 60 336 60Q360 60 360 92V128Q360 146 336 146Q312 146 312 128Z" /> : <>{words.map((w, k) => { const X = 292 + k * 46, ok = k < v.i; return <g key={w.say}><Dot x={X} y={56} r={17} k={ok ? 'sel' : 'soft'} dash={!ok} w={5} />{ok && <D k="go" w={6} d={`M${X - 8} 56L${X - 1} 63L${X + 10} 49`} />}</g>; })}<Bar x={276} end={400} y={142} part={v.m / most} k={v.m >= most ? 'bad' : 'go'} /><D w={6} d="M400 126V158" /><T x={338} y={108}>{`${v.m} / ${most}분`}</T></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'talk', tied: true, i: 0 })}>걸려 있어요</Btn><Btn onClick={() => go({ step: 'staff', tied: false, sent: true })}>안 걸렸거나 모르겠어요</Btn></>}
      {s === 'talk' && <><Btn main onClick={() => go(ready ? { step: 'low' } : { i: v.i + 1 })}>{ready ? '내려오고 있어요' : '했어요'}</Btn><Count name="버틴 시간" n={v.m} max={most} unit="분" thumb={thumb} onSet={(m) => go(m >= most ? { m, step: 'staff' } : { m }, m >= most)} /><Btn onClick={() => go({ step: 'staff', sent: true })}>손에 힘이 빠진대요</Btn><Btn onClick={() => go({ step: 'staff', tied: false, i: 0, sent: true })}>다시 보니 줄이 안 걸렸어요</Btn></>}
      {s === 'low' && <><Btn onClick={() => go({ step: 'down' })}>바닥에 내려왔어요</Btn><Btn onClick={() => go({ step: 'staff', sent: true })}>내려오다 멈췄어요</Btn></>}
      {s === 'staff' && <>{!v.sent && <Btn main onClick={() => go({ sent: true })}>직원이 올라갔어요</Btn>}<Btn main={v.sent} onClick={() => go({ step: 'down' })}>함께 내려왔어요</Btn>{v.tied && <Btn onClick={() => go({ tied: false, i: 0 })}>다시 보니 줄이 안 걸렸어요</Btn>}{bare && <Btn onClick={() => go({ step: 'look', sent: false })}>잘못 눌렀어요, 줄 다시 보기</Btn>}</>}
      {s === 'down' && <Btn main onClick={() => go(start)}>다음에 볼 때 처음부터</Btn>}
    </Page>
  );
}

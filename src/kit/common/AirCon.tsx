import { Chips } from './desk';
import type { P } from './desk';
import { Btn, Count, useDesk } from './PrintShop';
import { D, Dot, Page, T, Ticks, at, box, phone } from './PhoneFix';
import type { K } from './PhoneFix';

/*
 * WSDS 1.79.0 에어컨 설치·수리 8종.
 * 거리, 힘, 시간, 압력, 냉매의 양은 지어낸 예시이고 앱이 그 기계의 설명서 값을 넘긴다.
 * 떨어지거나 터질 수 있으면 일을 멈추는 것이 먼저다.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
/** 서 있는 사람. y는 발이 닿는 높이이고 키는 70이다. */
export const Man = ({ x, y, k = 'full', dash }: { x: number; y: number; k?: K; dash?: boolean }) => <><Dot x={x} y={y - 58} r={12} k={k} dash={dash} w={4} /><D k={k} dash={dash} w={4} d={`M${x - 14} ${y}V${y - 28}Q${x - 14} ${y - 42} ${x} ${y - 42}Q${x + 14} ${y - 42} ${x + 14} ${y - 28}V${y}Z`} /></>;
/** 실외기와 날개. 가운데 둥근 것이 바람이 나가는 곳이다. */
const Unit = ({ x, y, w, h, k = 'body' }: { x: number; y: number; w: number; h: number; k?: K }) => { const r = Math.min(w, h) / 2 - 10, cx = x + w / 2, cy = y + h / 2; return <><D k={k} w={k === 'off' ? 6 : 4} d={box(x, y, w, h)} /><Dot x={cx} y={cy} r={r} k="sheet" /><D w={4} d={`M${r1(cx - r * 0.6)} ${r1(cy - r * 0.6)}L${r1(cx + r * 0.6)} ${r1(cy + r * 0.6)}M${r1(cx + r * 0.6)} ${r1(cy - r * 0.6)}L${r1(cx - r * 0.6)} ${r1(cy + r * 0.6)}`} /></>; };
/** 바늘 눈금판. part 0은 왼쪽 끝, 1은 오른쪽 끝이다. */
const Dial = ({ x, y, part, bad, low, high }: { x: number; y: number; part: number; bad?: boolean; low: string; high: string }) => { const a = Math.PI * (1 - part); return <><Dot x={x} y={y} r={66} k="sheet" w={bad ? 7 : 4} /><D k="soft" w={6} d={`M${x - 52} ${y}A52 52 0 0 1 ${x + 52} ${y}`} /><D k={bad ? 'bad' : 'go'} w={8} d={`M${x} ${y}L${r1(x + 46 * Math.cos(a))} ${r1(y - 46 * Math.sin(a))}`} /><Dot x={x} y={y} r={7} k="ink" /><T x={x - 34} y={y + 26} >{low}</T><T x={x + 34} y={y + 26}>{high}</T></>; };
/** 물결 모양의 김이나 열 */
export const wave = (x: number, y: number) => `M${x} ${y}Q${x - 12} ${y - 12} ${x} ${y - 22}Q${x + 12} ${y - 32} ${x} ${y - 42}`;

/* ── 난간 밖 작업 ── */

const TIE = ['안전대를 몸에 맞게 조였어요', '줄을 벽 고리에 걸었어요', '아래에 사람이 못 오게 막았어요', '짝이 옆에 있어요'];

/** 난간이 흔들리거나 혼자면 몸을 내밀지 않는다. 줄은 난간에 걸지 않는다. */
export function LedgeTie({ thumb = false, checks = TIE }: P & { checks?: string[] } = {}) {
  type V = { step: 'rail' | 'loose' | 'tie' | 'work' | 'alone'; on: string[] };
  const start: V = { step: 'rail', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ loose: { step: 'loose' }, tie: { step: 'tie', on: checks.slice(0, 1) }, tied: { step: 'tie', on: checks }, work: { step: 'work', on: checks }, alone: { step: 'alone', on: checks } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, out = s === 'work', bad = s === 'loose' || s === 'alone', hung = s === 'work' || s === 'alone' || (s === 'tie' && v.on.includes(checks[1])), x = out ? 204 : 166;
  const say = { rail: '난간을 먼저 흔들어 봐요', loose: '난간 밖으로 나가지 않아요', tie: left ? '줄을 걸고 나서 나가요' : '이제 몸을 내밀어도 돼요', work: '줄을 건 채로 일해요', alone: '안으로 들어와요' }[s];
  const sub = { rail: '기대지 말고 손으로만 밀어 봐요', loose: '높은 곳에서 일하는 차를 불러요', tie: left ? `볼 것이 ${left}가지 남았어요` : '공구에도 줄을 달아요', work: '잠깐이라도 줄을 풀지 않아요', alone: '짝이 돌아온 다음에 이어서 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ loose: '난간이 흔들림', tie: '준비하는 중', tied: '준비됨', work: '일하는 중', alone: '혼자 남음' }} off="본 기록은 이 기기에 남아 있어요." over="난간 밖 작업" say={say} sub={sub} big={bad} h={204}
      label={`난간 안쪽에 나${s === 'alone' ? '만 있음' : '와 짝'}. 난간 ${s === 'loose' ? '흔들림' : s === 'rail' ? '보기 전' : '단단함'}, 줄 ${hung ? '벽 고리에 걸림' : '걸기 전'}`}
      pic={<>
        <D k="body" d={box(8, 10, 24, 158)} /><D k="soft" d="M8 168H250V200" />
        <Dot x={44} y={40} r={9} k={hung ? 'full' : 'sheet'} w={5} /><T x={92} y={26}>벽 고리</T>
        {hung && <D k="go" w={6} d={`M52 44L${x} 134`} />}
        <Man x={104} y={168} k={s === 'alone' ? 'soft' : 'ink'} dash={s === 'alone'} /><T x={104} y={188}>짝</T>
        <Man x={x} y={168} k={bad ? 'off' : 'full'} /><T x={x} y={188}>나</T>
        <D k={s === 'loose' ? 'bad' : 'line'} w={9} d={s === 'loose' ? 'M236 168L250 106M234 104H266' : 'M238 168V106M224 106H252'} />
        {s === 'loose' && <D k="bad" w={5} d="M214 88L204 78M282 88L292 78" />}
        <T x={238} y={84}>난간</T>
        <Unit x={290} y={96} w={112} h={72} /><D w={7} d="M250 172H406" /><T x={346} y={76}>실외기</T>
      </>}>
      {s === 'rail' && <><Btn onClick={() => go({ step: 'tie' })}>단단해요</Btn><Btn onClick={() => go({ step: 'loose' })}>흔들려요</Btn></>}
      {s === 'tie' && <><Ticks legend="나가기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'work' })}>일 시작하기</Btn></>}
      {s === 'work' && <Btn onClick={() => go({ step: 'alone' })}>짝이 자리를 비웠어요</Btn>}
      {s === 'alone' && <Btn main onClick={() => go({ step: 'work' })}>짝이 돌아왔어요</Btn>}
      {(s === 'work' || s === 'loose') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 실외기 자리 ── */

/** 뒤와 앞을 띄우고 환기창을 연 다음에 켠다. */
export function UnitGap({ thumb = false, back = 10, front = 50 }: P & { /** 벽과의 틈(cm) */ back?: number; /** 바람이 나가는 쪽의 틈(cm) */ front?: number } = {}) {
  type V = { step: 'set' | 'run' | 'hot'; a: number; b: number; open: boolean };
  const start: V = { step: 'set', a: 5, b: 30, open: false };
  const desk = useDesk<V>(() => start, at<V>({ front: { a: back }, shut: { a: back, b: front }, ready: { a: back, b: front, open: true }, run: { step: 'run', a: back, b: front, open: true }, hot: { step: 'hot', a: back, b: front } })), { v, go } = desk, s = v.step;
  const nb = v.a < back, nf = v.b < front, bad = nb || nf || !v.open, x = 34 + v.a * 3, f = r1(x + 90 + v.b * 1.6);
  const say = { set: nb ? '벽에서 더 떼요' : nf ? '앞을 더 비워요' : v.open ? '이제 켜 봐요' : '환기창을 열어요', run: '더운 바람이 밖으로 나가요', hot: '에어컨을 끄고 식혀요' }[s];
  const sub = { set: nb ? `뒤로 ${back}cm는 있어야 해요` : nf ? `앞으로 ${front}cm는 있어야 해요` : v.open ? '둘레에 쌓아 둔 것도 치워요' : '닫고 켜면 더운 바람이 갇혀요', run: '쓸 때마다 창을 열라고 손님께 말해요', hot: '창을 열고 앞에 쌓인 것을 치워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ front: '앞이 좁음', shut: '창이 닫힘', ready: '자리 맞음', run: '켜짐', hot: '너무 뜨거움' }} off="잰 거리는 이 기기에 남아 있어요." over="실외기 자리" say={say} sub={sub} big={s === 'hot'} h={204}
      label={`실외기 뒤 ${v.a}cm, 앞 ${v.b}cm. 환기창 ${v.open ? '열림' : '닫힘'}`}
      pic={<>
        <D k="soft" d="M8 168H412" /><D k="body" d={box(10, 16, 24, 152)} /><Unit x={x} y={76} w={90} h={92} k={s === 'hot' ? 'off' : 'body'} />
        <D k={nb ? 'bad' : 'go'} w={6} d={`M34 60H${x}M34 52V68M${x} 52V68`} /><T x={44} y={36} left>{`뒤 ${v.a}cm`}</T>
        <D k={nf ? 'bad' : 'go'} w={6} d={`M${x + 90} 60H${f}M${x + 90} 52V68M${f} 52V68`} /><T x={r1(Math.max(172, (x + 90 + f) / 2))} y={36}>{`앞 ${v.b}cm`}</T>
        <D k={v.open ? 'go' : 'bad'} w={v.open ? 6 : 10} d={v.open ? [0, 1, 2, 3].map((n) => `M${f} ${82 + n * 24}L${f + 22} ${70 + n * 24}`).join('') : `M${f + 6} 70V168`} />
        <T x={r1(f + 64)} y={100}>환기창</T><T x={r1(f + 64)} y={126}>{v.open ? '열림' : '닫힘'}</T>
        {s === 'run' && <D k="go" w={5} d={`M${x + 96} 104H${f - 8}M${x + 96} 138H${f - 8}M${f - 18} 96L${f - 8} 104L${f - 18} 112M${f - 18} 130L${f - 8} 138L${f - 18} 146`} />}
        {s === 'hot' && <D k="bad" w={6} d={`${wave(x + 112, 160)}${wave(x + 142, 160)}`} />}
      </>}>
      {s === 'set' && <><Count name="뒤의 틈" n={v.a} max={20} step={5} unit="cm" thumb={thumb} onSet={(a) => go({ a }, false)} /><Count name="앞의 틈" n={v.b} max={70} step={10} unit="cm" thumb={thumb} onSet={(b) => go({ b }, false)} /><Chips legend="환기창" all={['닫힘', '열림']} on={[v.open ? '열림' : '닫힘']} onPick={(o) => go({ open: o === '열림' }, false)} /><Btn main off={bad} onClick={() => go({ step: 'run' })}>에어컨 켜기</Btn></>}
      {s === 'run' && <Btn onClick={() => go({ step: 'hot', open: false })}>너무 뜨거워요</Btn>}
      {s !== 'set' && <Btn onClick={() => go({ step: 'set' })}>자리 다시 보기</Btn>}
    </Page>
  );
}

/* ── 배관 너트 조이기 ── */

const PIPES: [mm: string, force: number][] = [['6.35', 18], ['9.52', 42], ['12.7', 55], ['15.88', 65]];

/** 손으로 먼저 돌리고, 굵기마다 정한 힘까지만 조인다. */
export function FlareTurn({ thumb = false, pipes = PIPES, slack = 0.1, top = 90 }: P & { /** 굵기(mm)와 힘(N·m) */ pipes?: typeof PIPES; /** 정한 힘에서 벗어나도 되는 몫 */ slack?: number; /** 눈금의 끝 */ top?: number } = {}) {
  type V = { step: 'hand' | 'stiff' | 'turn' | 'done'; i: number; n: number };
  const start: V = { step: 'hand', i: 0, n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ stiff: { step: 'stiff' }, weak: { step: 'turn', n: 9 }, right: { step: 'turn', n: pipes[0][1] }, over: { step: 'turn', n: 27 }, thick: { step: 'turn', i: 1, n: 27 }, done: { step: 'done', n: pipes[0][1] } })), { v, go } = desk, s = v.step;
  const [mm, aim] = pipes[v.i], lo = aim * (1 - slack), hi = aim * (1 + slack), over = v.n > hi, weak = v.n < lo, px = (n: number) => r1(24 + (n / top) * 250), h = r1(150 + 80 * Math.min(1, v.n / top));
  const say = { hand: '손으로 먼저 돌려요', stiff: '풀고 다시 맞춰요', turn: over ? '너무 조였어요' : weak ? '조금 더 조여요' : '딱 맞게 조였어요', done: '공기를 빼면서 새는지 봐요' }[s];
  const sub = { hand: '공구는 손으로 다 돌린 다음에 써요', stiff: '억지로 돌리면 나사가 뭉개져요', turn: over ? '눌린 끝을 잘라 내고 다시 만들어요' : weak ? `${mm}mm는 ${aim}N·m까지예요` : '여기서 멈춰요', done: '굵은 배관도 같은 차례로 조여요' }[s];
  const bad = s === 'stiff' || (s === 'turn' && over);
  return (
    <Page desk={desk} thumb={thumb} more={{ stiff: '뻑뻑함', weak: '덜 조임', right: '맞게 조임', over: '너무 조임', thick: '굵은 배관', done: '마침' }} off="조인 기록은 이 기기에 남아 있어요." over="배관 너트" say={say} sub={sub} big={bad} h={204}
      label={`배관 ${mm}mm. 조인 힘 ${v.n}, 정한 힘 ${aim}N·m`}
      pic={<>
        <D k="body" d={box(10, 78 - v.i * 2, 150, 24 + v.i * 4)} /><T x={74} y={52}>{`${mm}mm`}</T>
        <D k="body" d={box(222, 58, 188, 64)} /><T x={316} y={90}>실외기</T>
        {s !== 'hand' && s !== 'stiff' && <D w={12} d={`M191 62L${h} 14`} />}
        <D k={bad ? 'off' : s === 'hand' ? 'sel' : 'full'} w={6} d="M160 72L174 56H208L222 72V108L208 124H174L160 108Z" />
        {s === 'hand' && <D k="go" w={7} d="M164 42A34 34 0 0 1 216 42M206 28L216 42L200 46" />}
        {s === 'stiff' && <D k="bad" w={7} d="M178 24L204 46M204 24L178 46" />}
        <D k="soft" w={8} d="M24 164H274" /><D k="sel" w={4} d={box(px(lo), 152, r1(px(hi) - px(lo)), 24)} />{v.n > 0 && <D k={over ? 'bad' : 'go'} w={10} d={`M24 164H${px(Math.min(top, v.n))}`} />}<D w={6} d={`M${px(Math.min(top, v.n))} 150V178`} />
        <T x={348} y={164}>{`${v.n} / ${aim}N·m`}</T>
      </>}>
      {s === 'hand' && <><Btn onClick={() => go({ step: 'turn', n: 0 })}>끝까지 부드러워요</Btn><Btn onClick={() => go({ step: 'stiff' })}>뻑뻑해요</Btn></>}
      {s === 'stiff' && <Btn main onClick={() => go({ step: 'hand' })}>풀어서 다시 맞췄어요</Btn>}
      {s === 'turn' && over && <Btn main onClick={() => go({ step: 'hand', n: 0 })}>끝을 다시 만들었어요</Btn>}
      {s === 'turn' && !over && <><Chips legend="배관 굵기" all={pipes.map(([x]) => `${x}mm`)} on={[`${mm}mm`]} onPick={(x) => go({ i: pipes.findIndex(([m]) => `${m}mm` === x), n: 0 }, false)} /><Count name="조인 힘" n={v.n} max={top} step={3} unit="N·m" thumb={thumb} onSet={(n) => go({ n }, n > hi)} /><Btn main off={weak} onClick={() => go({ step: 'done' })}>그만 조이기</Btn></>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 너트 보기</Btn>}
    </Page>
  );
}

/* ── 배관 공기 빼기 ── */

/** 펌프로 빼고 잠근 다음 바늘이 그대로인지 본다. 냉매로 밀어내지 않는다. */
export function AirPull({ thumb = false, least = 10, wait = 5 }: P & { /** 펌프를 돌리는 분 */ least?: number; /** 잠그고 지켜보는 분 */ wait?: number } = {}) {
  type V = { step: 'pull' | 'hold' | 'leak' | 'open' | 'none'; n: number; /** 지켜본 분 */ m: number };
  const start: V = { step: 'pull', n: 0, m: 0 };
  const desk = useDesk<V>(() => start, at<V>({ half: { n: 5 }, full: { n: least }, hold: { step: 'hold', n: least, m: 2 }, seen: { step: 'hold', n: least, m: wait }, leak: { step: 'leak', n: least }, open: { step: 'open', n: least }, none: { step: 'none' } })), { v, go } = desk, s = v.step;
  const more = least - v.n, on = s === 'pull', part = s === 'leak' ? 0.5 : Math.max(0, 1 - v.n / least), bad = s === 'leak' || s === 'none';
  const say = { pull: more > 0 ? `${more}분 더 돌려요` : '펌프 쪽을 잠그고 꺼요', hold: v.m < wait ? `${wait - v.m}분 동안 바늘을 봐요` : '바늘이 그대로인가요?', leak: '새는 데를 찾아요', open: '이제 밸브를 열어요', none: '오늘은 잇지 않아요' }[s];
  const sub = { pull: more > 0 ? '배관 안의 공기와 물기를 빼요' : '펌프를 먼저 끄면 공기가 다시 들어가요', hold: '바늘이 올라오면 새는 것이에요', leak: '너트를 다시 조이고 처음부터 빼요', open: '두 밸브를 끝까지 열고 켜 봐요', none: '냉매로 공기를 밀어내지 않아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ half: '빼는 중', full: '다 뺌', hold: '지켜보는 중', seen: '다 지켜봄', leak: '바늘이 올라옴', open: '안 샘', none: '펌프 없음' }} off="시간은 기기의 시계로 계속 재요." over="배관 공기 빼기" say={say} sub={sub} big={bad} h={200}
      label={`펌프 돌린 시간 ${v.n}분, 정한 시간 ${least}분. 바늘 ${s === 'leak' ? '올라옴' : more > 0 ? '내려가는 중' : '끝까지 내려감'}`}
      pic={<>
        <Dial x={84} y={92} part={part} bad={s === 'leak'} low="-0.1" high="0" /><T x={84} y={182}>MPa</T>
        <D k={s === 'none' ? 'soft' : on ? 'go' : 'line'} dash={s === 'none'} w={8} d="M154 92H210V146H244" />
        {!on && s !== 'none' && <D w={8} d="M196 104H224" />}
        <D k={s === 'none' ? 'soft' : 'body'} dash={s === 'none'} d={box(244, 112, 162, 72)} /><T x={325} y={148}>진공 펌프</T>
        {s === 'none' ? <D k="bad" w={8} d="M290 28L350 80M350 28L290 80" /> : <><T x={325} y={34}>{`${v.n} / ${least}분`}</T><D k="soft" w={6} d="M260 70H390" />{v.n > 0 && <D k="go" w={12} d={`M260 70H${r1(260 + 130 * Math.min(1, v.n / least))}`} />}</>}
      </>}>
      {s === 'pull' && <><Count name="돌린 시간" n={v.n} max={least + 10} step={5} unit="분" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={more > 0} onClick={() => go({ step: 'hold', m: 0 })}>잠그고 껐어요</Btn>{v.n === 0 && <Btn onClick={() => go({ step: 'none' })}>펌프가 없어요</Btn>}</>}
      {s === 'hold' && <><Count name="지켜본 시간" n={v.m} max={wait} unit="분" thumb={thumb} onSet={(m) => go({ m }, false)} /><Btn off={v.m < wait} onClick={() => go({ step: 'open' })}>바늘이 그대로예요</Btn><Btn onClick={() => go({ step: 'leak' })}>바늘이 올라와요</Btn></>}
      {s === 'leak' && <Btn main onClick={() => go(start)}>다시 조였어요</Btn>}
      {(s === 'open' || s === 'none') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 냉매 맞춰 넣기 ── */

/** 이름이 같은 냉매만, 긴 배관만큼만 저울로 재어 넣는다. */
export function GasMatch({ thumb = false, kind = 'R32', other = 'R410A', free = 7.5, per = 20 }: P & { /** 실외기 이름표의 냉매 */ kind?: string; other?: string; /** 더 넣지 않아도 되는 배관 길이(m) */ free?: number; /** 1m마다 더 넣는 양(g) */ per?: number } = {}) {
  type V = { step: 'ask' | 'other' | 'fake' | 'long' | 'pour' | 'done'; m: number; g: number };
  const start: V = { step: 'ask', m: 5, g: 0 };
  const desk = useDesk<V>(() => start, at<V>({ other: { step: 'other' }, fake: { step: 'fake' }, short: { step: 'long' }, long: { step: 'long', m: 10 }, pour: { step: 'pour', m: 10, g: 25 }, over: { step: 'pour', m: 10, g: 75 }, done: { step: 'done', m: 10, g: 50 } })), { v, go } = desk, s = v.step;
  const need = Math.max(0, Math.round((v.m - free) * per)), over = v.g > need, same = s === 'ask' || s === 'other' || s === 'fake', bad = s === 'other' || s === 'fake' || (s === 'pour' && over);
  const say = { ask: '이름표와 통을 맞춰 봐요', other: '이 통은 쓰지 않아요', fake: '이 통은 열지 않아요', long: need ? `${need}g 더 넣어요` : '더 넣지 않아요', pour: over ? '너무 많이 넣었어요' : v.g < need ? `${need - v.g}g 남았어요` : '통을 잠가요', done: '넣은 양을 적어 둬요' }[s];
  const sub = { ask: `실외기에는 ${kind}라고 적혀 있어요`, other: '다른 냉매를 섞으면 터질 수 있어요', fake: '가짜 냉매는 공기에 닿아 불이 붙기도 해요', long: need ? `${free}m보다 긴 만큼만 더해요` : `${free}m까지는 들어 있는 것으로 돼요`, pour: over ? '모두 거두고 처음부터 재서 넣어요' : '저울을 보면서 천천히 넣어요', done: '실외기 이름표 옆에 붙여요' }[s];
  const px = r1(150 + v.m * 9), g = (n: number) => r1(150 + Math.min(1, n / 200) * 130);
  return (
    <Page desk={desk} thumb={thumb} more={{ other: '다른 냉매', fake: '이름 없는 통', short: '짧은 배관', long: '긴 배관', pour: '넣는 중', over: '너무 넣음', done: '적는 중' }} off="마지막으로 적은 양이에요." over="냉매 맞춰 넣기" say={say} sub={sub} big={bad} h={204}
      label={same ? `실외기 냉매 ${kind}. 통 ${s === 'other' ? other : s === 'fake' ? '이름 없음' : '보기 전'}` : `배관 ${v.m}m, 더 넣을 양 ${need}g, 넣은 양 ${v.g}g`}
      pic={<>
        <Unit x={10} y={44} w={116} h={92} /><D k="sheet" d={box(20, 146, 96, 34)} /><T x={68} y={163}>{kind}</T><T x={68} y={24}>실외기</T>
        <D w={9} d="M344 46V34H376V46" /><D k={bad ? 'off' : same ? 'sel' : 'body'} w={6} d={phone(318, 46, 84, 126, 20)} /><T x={360} y={110}>{s === 'other' ? other : s === 'fake' ? '?' : s === 'ask' ? '통' : kind}</T>
        {same ? (s === 'ask' ? <D k="soft" dash w={7} d="M190 97H256" /> : <D k="bad" w={9} d="M190 70L256 126M256 70L190 126" />) : <>
          <D k="soft" w={6} d="M150 66H285" /><D k="go" w={12} d={`M150 66H${px}`} /><D w={5} d={`M${r1(150 + free * 9)} 52V80`} /><T x={218} y={34}>{`배관 ${v.m}m`}</T>
          <D k="soft" w={6} d="M150 128H280" />{v.g > 0 && <D k={over ? 'bad' : 'go'} w={12} d={`M150 128H${g(v.g)}`} />}<D w={5} d={`M${g(need)} 114V142`} /><T x={218} y={164}>{`${v.g} / ${need}g`}</T><D k="soft" w={10} d="M308 182H412" />
        </>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'long' })}>{`통에도 ${kind}예요`}</Btn><Btn onClick={() => go({ step: 'other' })}>다른 이름이에요</Btn><Btn onClick={() => go({ step: 'fake' })}>이름이 없거나 지워졌어요</Btn></>}
      {s === 'long' && <><Count name="배관 길이" n={v.m} min={2.5} max={15} step={2.5} unit="m" thumb={thumb} onSet={(m) => go({ m }, false)} /><Btn main onClick={() => go({ step: need ? 'pour' : 'done', g: 0 })}>{need ? '저울에 통 올리기' : '이대로 적기'}</Btn></>}
      {s === 'pour' && over && <Btn main onClick={() => go({ g: 0 })}>모두 거뒀어요</Btn>}
      {s === 'pour' && !over && <><Count name="넣은 양" n={v.g} max={200} step={25} unit="g" thumb={thumb} onSet={(n) => go({ g: n }, n > need)} /><Btn main off={v.g < need} onClick={() => go({ step: 'done' })}>잠갔어요</Btn></>}
      {(s === 'other' || s === 'fake' || s === 'done') && <Btn onClick={() => go(start)}>다른 통 보기</Btn>}
    </Page>
  );
}

/* ── 냉매 거두고 떼기 ── */

/** 바늘이 0이 되면 바로 잠그고 끈다. 도는 동안에는 배관을 풀지 않는다. */
export function PumpStop({ thumb = false, from = 0.8, fire = '119' }: P & { /** 시작할 때의 바늘(MPa) */ from?: number; fire?: string } = {}) {
  type V = { step: 'run' | 'draw' | 'shut' | 'off' | 'free' | 'stuck' | 'odd'; n: number };
  const start: V = { step: 'run', n: from };
  const desk = useDesk<V>(() => start, at<V>({ draw: { step: 'draw', n: 0.4 }, zero: { step: 'draw', n: 0 }, shut: { step: 'shut', n: 0 }, off: { step: 'off', n: 0 }, free: { step: 'free', n: 0 }, stuck: { step: 'stuck', n: 0.4 }, odd: { step: 'odd', n: 0.2 } })), { v, go } = desk, s = v.step;
  const zero = v.n <= 0, thin = s !== 'run', thick = s === 'shut' || s === 'off' || s === 'free', on = s === 'run' || s === 'draw' || s === 'shut', bad = s === 'stuck' || s === 'odd', late = s === 'shut' || (s === 'draw' && zero);
  const say = { run: '냉방으로 켜고 가는 밸브를 잠가요', draw: zero ? '굵은 밸브를 바로 잠가요' : '바늘이 0이 될 때까지 봐요', shut: '지금 바로 꺼요', off: '멈춘 것을 보고 배관을 풀어요', free: '배관 끝을 막아요', stuck: '끄고 더 돌리지 않아요', odd: '전기를 내리고 떨어져요' }[s];
  const sub = { run: '냉매를 실외기 안으로 거둬요', draw: zero ? '늦으면 공기가 들어가요' : '자리를 비우지 않아요', shut: '공기를 눌러 짜면 터질 수 있어요', off: '날개가 선 다음에 전기를 내려요', free: '먼지와 물이 들어가지 않게 해요', stuck: '배관을 풀지 말고 만든 회사에 물어요', odd: `가까이 가지 않고 ${fire}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ draw: '거두는 중', zero: '바늘이 0', shut: '둘 다 잠금', off: '멈춤', free: '뗌', stuck: '안 내려감', odd: '이상한 소리' }} off="연결이 없어도 차례는 볼 수 있어요." over="냉매 거두고 떼기" say={say} sub={sub} big={bad || late} h={204}
      label={`바늘 ${v.n}MPa. 가는 밸브 ${thin ? '잠김' : '열림'}, 굵은 밸브 ${thick ? '잠김' : '열림'}. 실외기 ${on || s === 'odd' ? '도는 중' : '멈춤'}`}
      pic={<>
        <Dial x={76} y={80} part={v.n / from} bad={bad || late} low="0" high={`${from}`} /><T x={76} y={170}>{`${v.n}MPa`}</T>
        <D k={s === 'free' ? 'soft' : 'line'} dash={s === 'free'} w={6} d={s === 'free' ? 'M152 76H200' : 'M152 76H262'} /><D k={s === 'free' ? 'soft' : 'line'} dash={s === 'free'} w={12} d={s === 'free' ? 'M152 136H200' : 'M152 136H262'} />
        <Dot x={238} y={76} r={12} k={thin ? 'full' : 'sel'} w={5} /><Dot x={238} y={136} r={14} k={thick ? 'full' : late ? 'off' : 'sheet'} w={5} /><T x={200} y={50}>가는 밸브</T><T x={200} y={166}>굵은 밸브</T>
        <Unit x={262} y={36} w={146} h={130} k={bad || s === 'shut' ? 'off' : 'body'} /><T x={335} y={184}>{on || s === 'odd' ? '도는 중' : '멈춤'}</T>
        {on && <D k="go" w={5} d="M270 26A70 26 0 0 1 396 22M382 12L396 22L382 30" />}
        {s === 'odd' && <D k="bad" w={6} d="M292 24L284 8M335 24V6M378 24L386 8" />}
      </>}>
      {s === 'run' && <Btn main onClick={() => go({ step: 'draw' })}>가는 밸브를 잠갔어요</Btn>}
      {s === 'draw' && <><Count name="바늘" n={v.n} max={from} step={0.2} unit="MPa" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={!zero} onClick={() => go({ step: 'shut' })}>굵은 밸브를 잠갔어요</Btn>{!zero && <Btn onClick={() => go({ n: 0 })}>바늘이 0이에요</Btn>}{!zero && <Btn onClick={() => go({ step: 'stuck' })}>바늘이 안 내려가요</Btn>}</>}
      {s === 'shut' && <Btn main onClick={() => go({ step: 'off' })}>에어컨을 껐어요</Btn>}
      {s === 'off' && <Btn main onClick={() => go({ step: 'free' })}>배관을 풀었어요</Btn>}
      {on && <Btn onClick={() => go({ step: 'odd' })}>소리가 이상해요</Btn>}
      {(s === 'free' || bad) && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 물 호스 기울기 ── */

const LIES = ['곧게', '가운데가 솟음', '끝이 물에 잠김'];

/** 안에서 밖으로 내려가게 놓고 물을 부어 본다. */
export function DrainFall({ thumb = false, long = 3, per = 1 }: P & { /** 호스 길이(m) */ long?: number; /** 1m마다 내려갈 길이(cm) */ per?: number } = {}) {
  type V = { step: 'lay' | 'pour' | 'back' | 'done'; n: number; lie: string };
  const need = long * per, start: V = { step: 'lay', n: 0, lie: LIES[0] };
  const desk = useDesk<V>(() => start, at<V>({ low: { n: 1 }, hump: { n: need, lie: LIES[1] }, dip: { n: need, lie: LIES[2] }, ready: { n: need }, pour: { step: 'pour', n: need }, back: { step: 'back', n: need }, done: { step: 'done', n: need } })), { v, go } = desk, s = v.step;
  const flat = v.n < need, hump = v.lie === LIES[1], dip = v.lie === LIES[2], bad = flat || hump || dip, e = 66 + v.n * 7;
  const say = { lay: hump ? '솟은 데를 펴요' : dip ? '호스 끝을 물에서 빼요' : flat ? '밖으로 더 기울여요' : '이제 물을 부어 봐요', pour: '물 한 컵을 천천히 부어요', back: '안쪽이 막혔는지 봐요', done: '호스를 묶고 감싸요' }[s];
  const sub = { lay: hump ? '솟은 데 앞에 물이 고여요' : dip ? '잠기면 물이 안 빠져요' : flat ? `${long}m에 ${need}cm는 내려가야 해요` : `${v.n}cm 내려가요`, pour: '밖에서 나오는 만큼을 봐요', back: '벽으로 물이 새기 전에 멈춰요', done: '아랫집으로 물이 떨어지지 않게 해요' }[s];
  const way = hump ? `M124 62Q200 74 226 44Q252 ${e - 12} 336 ${e}` : `M124 62L336 ${e}`;
  return (
    <Page desk={desk} thumb={thumb} more={{ low: '덜 기울어짐', hump: '가운데가 솟음', dip: '끝이 잠김', ready: '맞게 기울어짐', pour: '물 붓는 중', back: '안쪽에 고임', done: '잘 빠짐' }} off="잰 값은 이 기기에 남아 있어요." over={`물 호스 ${long}m`} say={say} sub={sub} big={s === 'back'} h={200}
      label={`호스가 ${v.n}cm 내려감, 정한 길이 ${need}cm. 놓인 모양 ${v.lie}`}
      pic={<>
        <D k={s === 'back' ? 'off' : 'body'} w={s === 'back' ? 6 : 4} d={box(10, 24, 114, 50)} /><T x={67} y={49}>실내기</T>
        <D k="soft" dash w={4} d="M124 62H372" />
        <D k="sheet" d="M300 146L308 190H380L388 146" /><D k="sel" w={4} d="M303 162H385L380 190H308Z" />
        <D k={s === 'back' || hump || dip ? 'bad' : flat ? 'line' : 'go'} w={12} d={`${way}V${dip ? 178 : e + 14}`} />
        {v.n > 0 && <D k={flat ? 'bad' : 'go'} w={6} d={`M396 62V${e}M388 62H404M388 ${e}H404`} />}<T x={346} y={38}>{`${v.n} / ${need}cm`}</T>
        {s === 'pour' && <><D k="sheet" d="M80 96H120L114 130H86Z" /><T x={170} y={114}>물 한 컵</T></>}
        {s === 'back' && <D k="bad" w={6} d="M34 84V104M64 84V116M94 84V104" />}
        {s === 'done' && <D k="go" w={6} d={`M336 ${e + 22}V${e + 32}M336 ${e + 42}V${e + 52}`} />}
      </>}>
      {s === 'lay' && <><Count name="내려간 길이" n={v.n} max={8} unit="cm" thumb={thumb} onSet={(n) => go({ n }, false)} /><Chips legend="놓인 모양" all={LIES} on={[v.lie]} onPick={(lie) => go({ lie }, false)} /><Btn main off={bad} onClick={() => go({ step: 'pour' })}>물 부어 보기</Btn></>}
      {s === 'pour' && <><Btn onClick={() => go({ step: 'done' })}>밖으로 다 나와요</Btn><Btn onClick={() => go({ step: 'back' })}>안쪽에 고여요</Btn></>}
      {(s === 'back' || s === 'done') && <Btn onClick={() => go({ step: 'lay' })}>호스 다시 놓기</Btn>}
    </Page>
  );
}

/* ── 콘센트 혼자 쓰기 ── */

const CORD = ['줄이 눌리거나 꺾이지 않았어요', '벗겨진 데가 없어요', '먼지를 닦고 끝까지 꽂았어요'];

/** 벽 콘센트 하나에 에어컨만 꽂는다. 뜨거우면 차단기부터 내린다. */
export function OwnOutlet({ thumb = false, checks = CORD, fire = '119' }: P & { checks?: string[]; fire?: string } = {}) {
  type V = { step: 'where' | 'strip' | 'share' | 'cord' | 'on' | 'hot' | 'smoke'; on: string[] };
  const start: V = { step: 'where', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ strip: { step: 'strip' }, share: { step: 'share' }, cord: { step: 'cord', on: checks.slice(0, 1) }, seen: { step: 'cord', on: checks }, on: { step: 'on', on: checks }, hot: { step: 'hot', on: checks }, smoke: { step: 'smoke', on: checks } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, hot = s === 'hot' || s === 'smoke', bad = hot || s === 'strip' || s === 'share';
  const say = { where: '어디에 꽂을까요?', strip: '멀티탭에는 꽂지 않아요', share: '다른 기계를 뽑아요', cord: left ? '꽂은 줄을 봐요' : '이제 켜요', on: '플러그를 손등으로 대 봐요', hot: '차단기를 내려요', smoke: '모두 밖으로 나가요' }[s];
  const sub = { where: '에어컨은 콘센트 하나를 혼자 써요', strip: '줄이 안 닿으면 전기 기사를 불러요', share: '함께 쓰면 콘센트가 뜨거워져요', cord: left ? `볼 것이 ${left}가지 남았어요` : '처음 켜면 한동안 옆에서 봐요', on: '따뜻한지 켜고 나서 한 번 더 봐요', hot: '뜨거운 플러그를 바로 뽑지 않아요', smoke: `물을 뿌리지 말고 ${fire}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ strip: '멀티탭', share: '함께 꽂음', cord: '줄 보는 중', seen: '켤 준비', on: '켜짐', hot: '뜨거움', smoke: '연기' }} off="본 기록은 이 기기에 남아 있어요." over="에어컨 콘센트" say={say} sub={sub} big={bad} h={200}
      label={`벽 콘센트와 에어컨. ${{ where: '꽂기 전', strip: '멀티탭으로 이음', share: '건조기와 함께 꽂음', cord: '혼자 꽂음', on: '혼자 꽂고 켬', hot: '콘센트가 뜨거움', smoke: '콘센트에서 연기' }[s]}`}
      pic={<>
        <D k="body" d={box(250, 16, 158, 54)} /><T x={329} y={43}>에어컨</T>
        {s === 'where' && <D k="soft" dash w={7} d="M329 70V106H128" />}
        {s === 'strip' && <><D w={8} d="M124 106H150V156H170M300 138V104H329V70" /><D k="off" w={6} d={box(170, 138, 180, 36)} />{[200, 250, 300].map((x) => <Dot key={x} x={x} y={156} r={9} k="ink" />)}<T x={218} y={118}>멀티탭</T></>}
        {s === 'share' && <><D w={8} d="M124 92H216V43H250" /><D k="bad" w={8} d="M124 122H216V150H250" /><D k="off" w={6} d={box(250, 122, 158, 56)} /><T x={329} y={150}>건조기</T></>}
        {!['where', 'strip', 'share'].includes(s) && <D k={hot ? 'bad' : left ? 'line' : 'go'} w={8} d="M124 106H329V70" />}
        {s === 'on' && <D k="go" w={5} d="M282 80V94M306 80V98M352 80V98M376 80V94" />}
        <D k={hot || s === 'share' ? 'off' : 'sheet'} w={hot ? 7 : 4} d={phone(30, 60, 92, 92, 14)} /><Dot x={60} y={106} r={9} k="ink" /><Dot x={92} y={106} r={9} k="ink" /><T x={76} y={174}>벽 콘센트</T>
        {hot && <D k="bad" w={6} d={`${wave(52, 52)}${wave(76, 52)}${wave(100, 52)}`} />}
        {s === 'smoke' && <D k="bad" w={6} d={`${wave(150, 92)}${wave(178, 92)}`} />}
      </>}>
      {s === 'where' && <><Btn onClick={() => go({ step: 'cord' })}>벽 콘센트에 혼자</Btn><Btn onClick={() => go({ step: 'share' })}>다른 기계와 함께</Btn><Btn onClick={() => go({ step: 'strip' })}>멀티탭</Btn></>}
      {s === 'share' && <Btn main onClick={() => go({ step: 'cord' })}>에어컨만 남겼어요</Btn>}
      {s === 'cord' && <><Ticks legend="줄과 플러그" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'on' })}>에어컨 켜기</Btn></>}
      {(s === 'on') && <Btn onClick={() => go({ step: 'hot' })}>플러그가 뜨거워요</Btn>}
      {(s === 'on' || s === 'hot') && <Btn onClick={() => go({ step: 'smoke' })}>연기가 나요</Btn>}
      {s !== 'where' && s !== 'cord' && s !== 'share' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

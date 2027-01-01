import { Man, wave } from './AirCon';
import { Chips, type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';

/*
 * 도배·장판 여덟 종(WSDS 1.82.0). 손에 풀이 묻은 채 보니 한 번에 하나만 묻는다.
 * 안 본 롤과 안 잰 바닥은 0이나 같음으로 채우지 않고 비워 둔다.
 * 번호·길이·시간·물기는 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
const r1 = (n: number) => Math.round(n * 10) / 10;
/** 채워지는 막대 */
export const Bar = ({ x, end, y, part, k = 'go' }: { x: number; end: number; y: number; part: number; k?: K }) => <><D k="soft" w={8} d={`M${x} ${y}H${end}`} />{part > 0 && <D k={k} w={12} d={`M${x} ${y}H${r1(x + (end - x) * Math.min(1, part))}`} />}</>;
/** 불꽃. 아래 가운데가 (x, y)다. */
const Flame = ({ x, y, k = 'off' }: { x: number; y: number; k?: K }) => <D k={k} d={`M${x} ${y}Q${x - 24} ${y - 4} ${x - 18} ${y - 26}Q${x - 12} ${y - 20} ${x - 8} ${y - 24}Q${x - 8} ${y - 42} ${x + 4} ${y - 52}Q${x + 4} ${y - 38} ${x + 14} ${y - 30}Q${x + 24} ${y - 8} ${x} ${y}Z`} />;

/* ── 벽지 롤 번호 맞추기 ── */

/** 롤을 하나씩 본다. 석 장을 붙이면 멈추고 색이 다르면 더 붙이지 않는다. */
export function RollMatch({ thumb = false, no = '26-113', rolls = 5, need = 4, stop = 3 }: P & { /** 첫 롤의 번호 */ no?: string; /** 받은 롤, 다섯까지 */ rolls?: number; /** 쓸 롤 */ need?: number; /** 멈춰서 색을 보는 장 */ stop?: number } = {}) {
  type V = { step: 'read' | 'hang' | 'look' | 'stop' | 'rest'; seen: (boolean | null)[]; n: number };
  const all = (f: (i: number) => boolean | null) => Array.from({ length: rolls }, (_, i) => f(i));
  const start: V = { step: 'read', seen: all(() => null), n: 0 }, fine = all(() => true);
  const desk = useDesk<V>(() => start, at<V>({ some: { seen: all((i) => (i < 2 ? true : null)) }, one: { seen: all((i) => i !== 2) }, short: { seen: all((i) => i !== 2 && i !== 4) }, hang: { step: 'hang', seen: fine, n: 1 }, look: { step: 'look', seen: fine, n: stop }, stop: { step: 'stop', seen: fine, n: stop }, rest: { step: 'rest', seen: fine, n: stop } })), { v, go } = desk, s = v.step;
  const i = v.seen.indexOf(null), good = v.seen.filter((x) => x === true).length, out = v.seen.filter((x) => x === false).length, lack = Math.max(0, need - good), bad = s === 'stop', read = s === 'read';
  const say = { read: i >= 0 ? `${i + 1}번 롤의 번호를 봐요` : lack ? `${lack}롤이 모자라요` : '이제 벽지를 뜯어요', hang: `${stop}장까지만 먼저 붙여요`, look: '멈추고 색을 봐요', stop: '더 붙이지 않아요', rest: '나머지를 붙여요' }[s];
  const sub = { read: i >= 0 ? `번호가 ${no}인지 봐요` : lack ? `번호가 ${no}인 롤로 더 받아요` : out ? `번호가 다른 ${out}롤은 빼 둬요` : '모든 롤의 번호가 같아요', hang: '같은 벽에 이어 붙여요', look: '몇 걸음 떨어져 낮 빛에 봐요', stop: '남은 롤과 사진을 산 곳에 보여요', rest: '남은 롤은 버리지 않고 둬요' }[s];
  const mark = (x: boolean) => go({ seen: v.seen.map((o, k) => (k === i ? x : o)) });
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', one: '하나 다름', short: '모자람', hang: '붙이는 중', look: '색 보기', stop: '색이 다름', rest: '색이 같음' }} off="본 번호는 이 기기에 남아 있어요." over="벽지 롤 번호" say={say} sub={sub} big={bad} h={196}
      label={read ? `롤 ${v.seen.length}개 가운데 같은 번호 ${good}개, 다른 번호 ${out}개, 안 본 롤 ${v.seen.length - good - out}개` : `붙인 벽지 ${v.n}장, 멈추는 장 ${stop}장${bad ? ', 색이 다름' : ''}`}
      pic={read ? <>{v.seen.map((x, k) => { const X = 14 + k * 80; return <g key={k}>
        <D k={x === false ? 'off' : x ? 'body' : 'soft'} w={k === i ? 7 : 4} dash={x === null} d={phone(X, 40, 62, 100, 14)} />{x !== null && <D k={x ? 'line' : 'bad'} w={3} d={`M${X} 62H${X + 62}M${X} 118H${X + 62}`} />}
        {x === true ? <D k="go" w={7} d={`M${X + 18} 90L${X + 28} 101L${X + 45} 78`} /> : x === false ? <D k="bad" w={7} d={`M${X + 20} 78L${X + 42} 102M${X + 42} 78L${X + 20} 102`} /> : null}
        <T x={X + 31} y={20}>{k + 1}</T><T x={X + 31} y={164}>{x === null ? '안 봄' : x ? '같음' : '다름'}</T></g>; })}</> : <>
        <D w={6} d="M20 184H400" />{Array.from({ length: Math.max(stop, 3) }, (_, k) => { const w = Math.min(96, 300 / Math.max(stop, 3)), X = 30 + k * w, on = k < v.n, odd = bad && k === v.n - 1; return <D key={k} k={odd ? 'off' : on ? 'body' : 'soft'} dash={!on} w={odd ? 6 : 4} d={box(X, 20, w, 160)} />; })}
        {(s === 'look' || s === 'rest') && <Man x={372} y={182} />}{bad && <D k="bad" w={8} d="M356 84L390 118M390 84L356 118" />}
      </>}>
      {read && i >= 0 && <><Btn onClick={() => mark(true)}>번호가 같아요</Btn><Btn onClick={() => mark(false)}>번호가 달라요</Btn></>}
      {read && i < 0 && <>{lack ? <Btn main onClick={() => go({ seen: [...v.seen.filter((x) => x === true), ...Array.from({ length: lack }, () => null)] })}>같은 번호로 더 받았어요</Btn> : <Btn main onClick={() => go({ step: 'hang', n: 0 })}>붙이기 시작하기</Btn>}<Btn onClick={() => go(start)}>번호 다시 보기</Btn></>}
      {s === 'hang' && <Count name="붙인 장" n={v.n} max={stop} unit="장" thumb={thumb} onSet={(n) => go(n >= stop ? { n, step: 'look' } : { n }, n >= stop)} />}
      {s === 'look' && <><Btn onClick={() => go({ step: 'rest' })}>색이 같아요</Btn><Btn onClick={() => go({ step: 'stop' })}>색이 달라요</Btn></>}
      {(bad || s === 'rest') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 무늬 맞춰 자르기 ── */

const SPOTS = ['왼쪽', '가운데', '오른쪽'];

/** 세 군데를 모두 재야 길이를 보인다. 한 장만 먼저 잘라 대 본다. */
export function DropCut({ thumb = false, spare = 10, repeat = 53, base = 235 }: P & { /** 위아래로 더 두는 길이(cm) */ spare?: number; /** 무늬가 되풀이되는 길이(cm). 민무늬는 0 */ repeat?: number; /** 처음 누르면 시작하는 높이(cm) */ base?: number } = {}) {
  type V = { step: 'measure' | 'try' | 'fits' | 'short'; i: number; h: (number | null)[] };
  const start: V = { step: 'measure', i: 0, h: [null, null, null] }, full = [236, 238, 235];
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 1, h: [236, null, null] }, ready: { h: full }, try: { step: 'try', h: full }, fits: { step: 'fits', h: full }, short: { step: 'short', h: full } })), { v, go } = desk, s = v.step;
  const left = v.h.filter((x) => x === null).length, top = Math.max(...v.h.map((x) => x ?? 0)), plain = repeat <= 0, long = plain ? top + spare : Math.ceil((top + spare) / repeat) * repeat, bad = s === 'short';
  const say = { measure: left ? '벽의 높이를 세 군데 재요' : `${long}cm로 한 장만 잘라요`, try: '벽에 대 봐요', fits: `남은 장도 ${long}cm로 잘라요`, short: '더 자르지 않아요' }[s];
  const sub = { measure: left ? `안 잰 데가 ${left}곳 남았어요` : `높이 ${top}cm, 여유 ${spare}cm, ${plain ? '무늬 없음' : `무늬 ${repeat}cm마다`}`, try: plain ? '위아래로 조금씩 남는지 봐요' : '위아래와 무늬가 맞는지 봐요', fits: '자른 차례대로 번호를 적어요', short: '높이를 처음부터 다시 재요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '재는 중', ready: '다 잼', try: '대 보기', fits: '맞음', short: '짧음' }} off="잰 높이는 이 기기에 남아 있어요." over="벽지 자르기" say={say} sub={sub} big={bad} h={204}
      label={`벽의 높이: ${SPOTS.map((x, k) => `${x} ${v.h[k] === null ? '안 잼' : `${v.h[k]}cm`}`).join(', ')}${left ? '' : `. 자를 길이 ${long}cm`}`}
      pic={<>
        <D k="body" w={5} d={box(14, 26, 250, 148)} />
        {SPOTS.map((x, k) => { const X = 56 + k * 83, m = v.h[k]; return <g key={x}><D k={m === null ? 'soft' : 'go'} w={m !== null && !left && m === top ? 8 : 5} dash={m === null} d={`M${X} 34V80M${X} 120V166`} />{m !== null && <D k="go" w={4} d={`M${X - 10} 34H${X + 10}M${X - 10} 166H${X + 10}`} />}<T x={X} y={100}>{m === null ? '안 잼' : m}</T><T x={X} y={190}>{x}</T></g>; })}
        <D k={bad ? 'off' : left ? 'soft' : 'sheet'} w={bad ? 6 : 4} dash={left > 0} d={box(310, bad ? 46 : 10, 84, bad ? 128 : 180)} />
        {!left && !bad && !plain && <D k="soft" w={4} dash d="M310 70H394M310 130H394" />}{!left && <T x={352} y={100}>{`${long}cm`}</T>}{bad && <D k="bad" w={6} d="M352 40V14M342 24L352 12L362 24" />}{s === 'fits' && <D k="go" w={7} d="M336 150L348 162L370 138" />}
      </>}>
      {s === 'measure' && <><Chips legend="잰 데" all={SPOTS} on={[SPOTS[v.i]]} onPick={(x) => go({ i: SPOTS.indexOf(x) }, false)} /><Reading name="벽의 높이" n={v.h[v.i]} base={base} min={180} max={320} step={1} unit="cm" thumb={thumb} onSet={(n) => go({ h: v.h.map((o, k) => (k === v.i ? n : o)) }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'try' })}>한 장을 잘랐어요</Btn></>}
      {s === 'try' && <><Btn onClick={() => go({ step: 'fits' })}>{plain ? '길이가 맞아요' : '길이와 무늬가 맞아요'}</Btn><Btn onClick={() => go({ step: 'short' })}>{plain ? '짧아요' : '짧거나 안 맞아요'}</Btn></>}
      {bad && <Btn main onClick={() => go(start)}>다시 재기</Btn>}
      {s === 'fits' && <Btn onClick={() => go(start)}>다른 벽 재기</Btn>}
    </Page>
  );
}

/* ── 젖은 벽 보기 ── */

const WASH = ['마스크와 장갑을 꼈어요', '창문을 열었어요', '세제를 섞지 않았어요'];

/** 젖은 벽은 덮지 않는다. 시간이 다 되어도 벽을 다시 본 다음에만 도배한다. */
export function DampWall({ thumb = false, checks = WASH, wide = 1, hours = 48, number = '119' }: P & { checks?: string[]; /** 혼자 닦는 가장 넓은 자리(제곱미터) */ wide?: number; /** 말리는 시간 */ hours?: number; number?: string } = {}) {
  type V = { step: 'ask' | 'leak' | 'size' | 'pro' | 'wash' | 'dry' | 'ok' | 'sting'; on: string[]; n: number; /** 말린 뒤 다시 보는지 */ again: boolean };
  const start: V = { step: 'ask', on: [], n: 0, again: false };
  const desk = useDesk<V>(() => start, at<V>({ leak: { step: 'leak' }, size: { step: 'size' }, pro: { step: 'pro' }, wash: { step: 'wash', on: checks.slice(0, 1) }, dry: { step: 'dry', n: 24 }, again: { again: true }, ok: { step: 'ok' }, sting: { step: 'sting' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'pro' || s === 'sting', mold = s === 'size' || s === 'pro' || s === 'wash' || s === 'sting', rest = hours - v.n;
  const say = { ask: v.again ? '벽을 다시 봐요' : '벽이 어떤가요?', leak: '물이 새는 데부터 고쳐요', size: '곰팡이가 얼마나 넓나요?', pro: '혼자 닦지 않아요', wash: left ? '닦을 준비를 해요' : '곰팡이를 닦아요', dry: `${rest}시간 더 말려요`, ok: '이제 도배해요', sting: '밖으로 나와요' }[s];
  const sub = { ask: '손으로 짚고 구석과 창 밑도 봐요', leak: '젖은 벽은 벽지로 덮지 않아요', size: `가로세로 ${wide}m와 견줘 봐요`, pro: '문을 닫고 곰팡이 업체를 불러요', wash: left ? `볼 것이 ${left}가지 남았어요` : '물이 새거나 맺히는 데도 고쳐요', dry: '바람이 벽에 닿게 해요', ok: '다시 젖는지 며칠 뒤에도 봐요', sting: `숨이 답답하면 ${number}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ leak: '젖음', size: '곰팡이', pro: '넓음', wash: '닦을 준비', dry: '말리는 중', again: '다시 보기', ok: '마름', sting: '따가움' }} off="본 기록은 이 기기에 남아 있어요." over="젖은 벽" say={say} sub={sub} big={bad} h={204}
      label={`벽: ${{ ask: '보기 전', leak: '젖어 있음', size: '곰팡이가 핌', pro: '곰팡이가 넓게 핌', wash: '곰팡이가 핌', dry: '마르는 중', ok: '말라 있음', sting: '곰팡이가 핌. 사람은 밖에 있음' }[s]}${s === 'dry' ? `. 말린 시간 ${v.n}시간, 정한 시간 ${hours}시간` : ''}`}
      pic={<>
        <D k={s === 'ask' ? 'soft' : bad ? 'off' : 'sheet'} dash={s === 'ask'} w={6} d={box(16, 16, 230, 172)} />
        {s === 'leak' && <><D k="go" w={7} d="M60 16V46M92 16V74M124 16V38" /><D k="body" d="M40 188Q44 128 92 126Q142 126 148 188Z" /><D k="go" w={6} d="M92 96V108M60 72V84M124 62V74" /></>}
        {mold && [[52, 150], [84, 162], [66, 122], [100, 134], ...(s === 'pro' ? [[132, 158], [150, 118], [118, 98], [186, 146], [172, 84], [82, 84], [212, 110]] : [])].map(([x, y], k) => <Dot key={k} x={x} y={y} r={k % 2 ? 11 : 15} k="red" />)}
        {s === 'size' && <><D k="go" w={5} d="M36 40H122M36 30V50M122 30V50" /><T x={79} y={66}>{`${wide}m`}</T></>}
        {s === 'ok' && <D k="go" w={12} d="M90 102L122 134L180 70" />}
        {(s === 'wash' || s === 'dry') && <><D k={s === 'dry' || v.on.includes(checks[1]) ? 'sel' : 'sheet'} w={5} d={box(290, 20, 96, 84)} /><D w={4} d="M338 20V104" />{(s === 'dry' || v.on.includes(checks[1])) && <D k="go" w={5} d="M280 42Q268 34 256 42M280 66Q268 58 256 66" />}</>}
        {s === 'dry' && <><Bar x={268} end={402} y={172} part={v.n / hours} /><T x={335} y={142}>{`${v.n} / ${hours}시간`}</T></>}
        {s !== 'dry' && <Man x={s === 'sting' ? 372 : s === 'wash' ? 300 : 320} y={190} k={bad ? 'off' : 'full'} />}{s === 'sting' && <D w={6} d="M270 30V190" />}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'ok' })}>말랐어요</Btn><Btn onClick={() => go({ step: 'leak' })}>젖었어요</Btn><Btn onClick={() => go({ step: 'size' })}>곰팡이가 있어요</Btn></>}
      {s === 'leak' && <Btn main onClick={() => go({ step: 'dry', n: 0 })}>새는 데를 고쳤어요</Btn>}
      {s === 'size' && <><Btn onClick={() => go({ step: 'wash', on: [] })}>{`${wide}m보다 좁아요`}</Btn><Btn onClick={() => go({ step: 'pro' })}>{`${wide}m보다 넓어요`}</Btn></>}
      {s === 'wash' && <><Ticks legend="닦기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'dry', n: 0 })}>닦고 새는 데도 고쳤어요</Btn></>}
      {s === 'dry' && <Count name="말린 시간" n={v.n} max={hours} step={12} unit="시간" thumb={thumb} onSet={(n) => go(n >= hours ? { n, step: 'ask', again: true } : { n }, n >= hours)} />}
      {(s === 'wash' || s === 'dry') && <Btn onClick={() => go({ step: 'sting' })}>눈이나 목이 따가워요</Btn>}
      {(bad || s === 'ok') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 스위치 둘레 바르기 ── */

/** 눌러도 불이 안 켜질 때만 덮개를 푼다. 덮개를 푼 뒤로는 멈추는 단추가 늘 있다. */
export function SwitchWrap({ thumb = false }: P = {}) {
  type V = { step: 'see' | 'dead' | 'down' | 'test' | 'live' | 'cut' | 'dry' | 'up' | 'stop' };
  const start: V = { step: 'see' };
  const desk = useDesk<V>(() => start, at<V>({ dead: { step: 'dead' }, down: { step: 'down' }, test: { step: 'test' }, live: { step: 'live' }, cut: { step: 'cut' }, dry: { step: 'dry' }, up: { step: 'up' }, stop: { step: 'stop' } })), { v, go } = desk, s = v.step;
  const on = s === 'see' || s === 'dead' || s === 'down' || s === 'up', lit = s === 'down' || s === 'live' || s === 'up', bad = s === 'dead' || s === 'live' || s === 'stop', open = s === 'cut' || s === 'stop';
  const say = { see: '불이 켜지는지 먼저 봐요', dead: '등부터 고쳐요', down: '차단기를 내려요', test: '스위치를 눌러 봐요', live: '아직 전기가 흘러요', cut: '덮개를 풀고 가위표로 잘라요', dry: '풀이 마른 다음에 올려요', up: '불이 켜지는지 봐요', stop: '만지지 말고 전기 기사를 불러요' }[s];
  const sub = { see: '차단기를 내리기 전에 스위치를 눌러요', dead: '등이 고장이면 전기가 끊겼는지 알 수 없어요', down: '등을 켠 채로 이 벽의 차단기를 찾아요', test: '불이 켜지는지 눈으로 봐요', live: '덮개를 풀지 말고 다른 차단기를 찾아요', cut: '모서리보다 조금 짧게 잘라요', dry: '덮개를 덮고 손도 닦아요', up: '타는 냄새가 나면 바로 내려요', stop: '차단기는 내린 채로 둬요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ dead: '등이 안 켜짐', down: '차단기 내리기', test: '눌러 보기', live: '켜짐', cut: '자르는 중', dry: '말리는 중', up: '올림', stop: '멈춤' }} off="할 차례는 이 기기에 남아 있어요." over="스위치 둘레" say={say} sub={sub} big={bad} h={204}
      label={`차단기 ${on ? '올라감' : '내려감'}. 등 ${lit ? '켜짐' : s === 'see' ? '보기 전' : '꺼짐'}. 스위치 덮개 ${open ? '풀림' : '덮임'}`}
      pic={<>
        <T x={62} y={18}>차단기</T><D k="sheet" d={phone(20, 38, 84, 148, 10)} /><D k="soft" w={8} d="M62 62V162" /><D k={on ? 'full' : 'sel'} d={phone(40, on ? 56 : 124, 44, 44, 8)} />
        <D k="sheet" w={5} d={box(138, 16, 262, 172)} />
        <D w={4} d="M340 16V44" /><D k={lit || s === 'dead' ? (bad ? 'off' : 'full') : 'body'} d="M312 76Q314 44 340 44Q366 44 368 76Z" />{s === 'dead' && <D k="bad" w={6} d="M322 92L358 122M358 92L322 122" />}{lit && <D k={bad ? 'bad' : 'go'} w={6} d="M316 92L306 108M340 94V114M364 92L374 108" />}
        {open ? <><D k={bad ? 'off' : 'soft'} dash={!bad} w={5} d={box(180, 74, 84, 84)} /><D k={bad ? 'bad' : 'go'} w={6} d="M190 84L254 148M254 84L190 148" />{bad && <D k="bad" w={6} d="M286 120L300 134L292 138L308 156" />}</> : <><D k="body" d={phone(184, 78, 76, 76, 10)} /><D k="sheet" d={box(206, 94, 32, 44)} /><D w={4} d="M206 116H238" /></>}
        {s === 'dry' && <D k="soft" w={5} d={`${wave(160, 150)}${wave(286, 150)}`} />}{(s === 'see' || s === 'test') && <D k="go" w={7} d="M222 184V162M210 172L222 160L234 172" />}
      </>}>
      {s === 'see' && <><Btn onClick={() => go({ step: 'down' })}>불이 켜져요</Btn><Btn onClick={() => go({ step: 'dead' })}>불이 안 켜져요</Btn></>}
      {s === 'dead' && <Btn main onClick={() => go({ step: 'see' })}>등을 고쳤어요</Btn>}
      {s === 'down' && <Btn main onClick={() => go({ step: 'test' })}>차단기를 내렸어요</Btn>}
      {s === 'test' && <><Btn onClick={() => go({ step: 'cut' })}>불이 안 켜져요</Btn><Btn onClick={() => go({ step: 'live' })}>불이 켜져요</Btn></>}
      {s === 'live' && <Btn main onClick={() => go({ step: 'test' })}>다른 차단기를 내렸어요</Btn>}
      {s === 'cut' && <Btn main onClick={() => go({ step: 'dry' })}>바르고 덮개를 덮었어요</Btn>}
      {s === 'dry' && <Btn main onClick={() => go({ step: 'up' })}>풀이 말라 차단기를 올렸어요</Btn>}
      {(s === 'cut' || s === 'dry') && <><Btn onClick={() => go({ step: 'stop' })}>전선이 벗겨졌어요</Btn><Btn onClick={() => go({ step: 'stop' })}>풀이 안으로 들어갔어요</Btn></>}
      {s === 'up' && <Btn onClick={() => go({ step: 'stop' })}>타는 냄새가 나서 내렸어요</Btn>}
      {(s === 'up' || s === 'stop') && <Btn onClick={() => go(start)}>다음 스위치 보기</Btn>}
    </Page>
  );
}

/* ── 풀 불리기 ── */

/** 장마다 시간을 따로 센다. 오래 둔 장은 풀을 보고 나서 붙이거나 다시 바른다. */
export function PasteSoak({ thumb = false, least = 10, most = 20, every = 5 }: P & { /** 불리는 시간(분) */ least?: number; /** 풀을 다시 보는 시간(분) */ most?: number; /** 장마다 바른 사이(분) */ every?: number } = {}) {
  type V = { t: number; from: number[]; hung: boolean[] };
  const from = [0, every, every * 2], none = [false, false, false], start: V = { t: every, from, hung: none };
  const desk = useDesk<V>(() => start, at<V>({ ready: { t: least }, late: { t: most }, again: { t: most, from: [most, every, every * 2] }, two: { t: least + every * 2, hung: [true, true, false] }, done: { t: least + every * 2, hung: [true, true, true] } })), { v, go } = desk;
  const age = (i: number) => v.t - v.from[i], wait = [0, 1, 2].filter((i) => !v.hung[i]).sort((a, b) => v.from[a] - v.from[b] || a - b), i = wait[0] ?? -1, done = i < 0;
  const late = !done && age(i) >= most, ready = !done && !late && age(i) >= least;
  const say = done ? '이음매가 벌어졌는지 봐요' : late ? `${i + 1}번 장의 풀을 만져 봐요` : ready ? `${i + 1}번 장을 붙여요` : `${i + 1}번 장을 ${least - age(i)}분 더 둬요`;
  const sub = done ? '난방을 끄고 천천히 말려요' : late ? '오래 두면 풀이 마르고 종이가 늘어나요' : ready ? '접은 데를 펴서 위부터 붙여요' : '덜 불리면 벽에서 부풀어요';
  const hang = () => go({ hung: v.hung.map((x, k) => x || k === i) });
  return (
    <Page desk={desk} thumb={thumb} more={{ ready: '붙일 때', late: '오래 둠', again: '다시 바름', two: '두 장 붙임', done: '다 붙임' }} off="센 시간은 이 기기에 남아 있어요." over="풀 불리기" say={say} sub={sub} h={196}
      label={[0, 1, 2].map((k) => `${k + 1}번 장 ${v.hung[k] ? '붙임' : age(k) < 0 ? '풀 바르기 전' : `${age(k)}분 지남`}`).join(', ') + `. 불리는 시간 ${least}분`}
      pic={<>{[0, 1, 2].map((k) => { const X = 12 + k * 136, a = age(k), put = v.hung[k], yet = a < 0, old = !put && a >= most; return <g key={k}>
        <T x={X + 62} y={16}>{`${k + 1}번`}</T>
        <D k={old ? 'off' : put ? 'sel' : yet ? 'soft' : 'sheet'} dash={yet && !put} w={k === i ? 7 : 4} d={box(X, 36, 124, 82)} />
        {put ? <D k="go" w={8} d={`M${X + 42} 78L${X + 56} 92L${X + 84} 62`} /> : !yet && <><D k="body" d={box(X, 36, 58, 82)} /><D k="body" d={box(X + 66, 36, 58, 82)} /></>}
        {!put && !yet && <Bar x={X + 6} end={X + 118} y={142} part={a / least} k={old ? 'bad' : 'go'} />}
        <T x={X + 62} y={172}>{put ? '붙임' : yet ? '바르기 전' : `${a} / ${least}분`}</T></g>; })}</>}>
      {!done && <Count name="첫 장을 바른 뒤" n={v.t} min={0} max={Math.max(60, Math.max(...v.from) + most)} step={5} unit="분" thumb={thumb} onSet={(t) => go({ t }, false)} />}
      {!done && !late && <Btn main off={!ready} onClick={hang}>{`${i + 1}번 장을 붙였어요`}</Btn>}
      {late && <><Btn onClick={hang}>촉촉해서 붙였어요</Btn><Btn onClick={() => go({ from: v.from.map((x, k) => (k === i ? v.t : x)) })}>말라서 풀을 다시 발랐어요</Btn></>}
      {done && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 헌 바닥 뜯기 ── */

/** 오래됐거나 모르면 뜯지 않는다. 이미 뜯었으면 나무라지 않고 나갈 길부터 보인다. */
export function OldFloor({ thumb = false, year = 2009 }: P & { /** 석면 자재를 못 쓰게 된 해 */ year?: number } = {}) {
  type V = { step: 'ask' | 'hold' | 'keep' | 'torn' | 'away' | 'lift' | 'done'; /** 헌 타일이 밑에서 나왔는지 */ under: boolean; /** 검사 전에 벌써 뜯었는지 */ open: boolean };
  const start: V = { step: 'ask', under: false, open: false };
  const desk = useDesk<V>(() => start, at<V>({ hold: { step: 'hold' }, keep: { step: 'keep' }, torn: { step: 'torn', open: true }, away: { step: 'away', open: true }, shut: { step: 'hold', open: true }, sealed: { step: 'keep', open: true }, lift: { step: 'lift' }, under: { step: 'hold', under: true }, done: { step: 'done' } })), { v, go } = desk, s = v.step;
  const inside = s === 'hold' || s === 'keep', shut = s === 'away' || (inside && v.open), torn = s === 'torn' || shut, bad = torn || s === 'keep', roll = s === 'lift' || s === 'done';
  const say = { ask: '언제 깐 바닥인가요?', hold: v.open ? '결과가 나올 때까지 들어가지 않아요' : '뜯지 말고 검사를 맡겨요', keep: v.open ? '문을 닫아 두고 철거 업체에 맡겨요' : '갈거나 긁지 않아요', torn: '멈추고 모두 나가요', away: '석면 조사 기관에 전화해요', lift: '칼날은 몸 바깥쪽으로 움직여요', done: '바닥의 물기를 재요' }[s];
  const sub = { ask: '집주인이나 관리실에 여쭤요', hold: v.open ? '문에 들어가지 말라고 적어 붙여요' : v.under ? '밑에서 나온 타일은 더 오래됐어요' : '눈으로 봐서는 석면인지 몰라요', keep: v.open ? '직접 치우거나 위에 새로 깔지 않아요' : '철거 업체에 맡기거나 위에 새로 깔아요', torn: '쓸거나 청소기를 돌리지 않아요', away: '입던 옷은 털지 말고 봉지에 담아요', lift: '조금씩 잘라 말아 둬요', done: '마른 다음에 새로 깔아요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ hold: '검사 전', keep: '석면 있음', torn: '이미 뜯음', away: '나옴', shut: '뜯고 검사 중', sealed: '뜯은 바닥에 석면', lift: '걷는 중', under: '타일이 나옴', done: '다 걷음' }} off="적은 것은 이 기기에 남아 있어요." over="헌 바닥" say={say} sub={sub} big={bad} h={204}
      label={`바닥: ${{ ask: '깐 때를 모름', hold: v.open ? '뜯긴 채 문을 닫음. 검사 중' : v.under ? '밑에서 헌 타일이 나옴. 검사 전' : '검사 전', keep: v.open ? '뜯긴 채 문을 닫음. 석면이 있음' : '석면이 있음', torn: '뜯겨 있음', away: '뜯긴 채 문을 닫음', lift: '걷는 중', done: '다 걷음' }[s]}`}
      pic={<>
        <D k="body" w={5} d={box(16, 160, 388, 30)} />
        <D k={bad ? 'off' : v.under ? 'off' : s === 'done' ? 'soft' : 'sheet'} dash={s === 'done'} w={bad || v.under ? 6 : 4} d={box(16, 134, roll && s !== 'done' ? 200 : torn ? 180 : 388, 26)} />
        {v.under && <D k="bad" w={4} d="M113 134V160M210 134V160M307 134V160" />}
        {s === 'lift' && <><Dot x={232} y={120} r={38} k="sheet" /><Dot x={232} y={120} r={22} k="body" /><Dot x={232} y={120} r={8} k="sheet" /><D k="go" w={7} d="M290 120H344M330 106L344 120L330 134" /></>}
        {s === 'torn' && <><D k="off" w={6} d="M196 134L232 98L254 112L220 152Z" />{[[262, 74], [288, 102], [240, 62], [306, 64], [276, 46]].map(([x, y]) => <Dot key={x} x={x} y={y} r={6} k="red" />)}</>}
        {s === 'keep' && !shut && <><D k="sel" w={6} d={box(16, 104, 388, 30)} /><T x={210} y={119}>새 바닥</T></>}
        {s === 'done' && <D k="go" w={10} d="M186 92L206 112L246 68" />}
        {s === 'hold' && !shut && <><D k="sel" d={phone(280, 24, 100, 92, 10)} /><Dot x={320} y={62} r={19} k="sheet" /><D w={7} d="M334 76L356 98" /></>}
        {s === 'ask' && <><D k="sheet" d={phone(270, 24, 110, 88, 10)} /><D w={4} d="M270 52H380" /><T x={325} y={82}>{year}</T></>}
        {torn ? <><D k={shut ? 'sel' : 'soft'} dash={s === 'torn'} w={6} d={box(330, 24, 60, 110)} />{shut && <Dot x={378} y={82} r={4} k="ink" />}</> : null}
        {(s !== 'keep' || shut) && !roll && <Man x={s === 'torn' ? 120 : shut ? 290 : 90} y={132} k={bad ? 'off' : 'full'} />}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'lift' })}>{`${year}년 뒤에 깔았어요`}</Btn><Btn onClick={() => go({ step: 'hold' })}>{`${year}년이나 그 전에 깔았어요`}</Btn><Btn onClick={() => go({ step: 'hold' })}>모르겠어요</Btn></>}
      {s === 'hold' && <><Btn onClick={() => go({ step: 'lift', under: false, open: false })}>검사에서 석면이 없대요</Btn><Btn onClick={() => go({ step: 'keep', under: false })}>검사에서 석면이 있대요</Btn></>}
      {s === 'lift' && <><Btn main onClick={() => go({ step: 'done' })}>다 걷었어요</Btn><Btn onClick={() => go({ step: 'hold', under: true })}>밑에서 헌 타일이 나왔어요</Btn></>}
      {(s === 'ask' || (inside && !v.open)) && <Btn onClick={() => go({ step: 'torn', under: false, open: true })}>벌써 뜯었어요</Btn>}
      {s === 'torn' && <Btn main onClick={() => go({ step: 'away' })}>문을 닫고 나왔어요</Btn>}
      {s === 'away' && <Btn main onClick={() => go({ step: 'hold' })}>검사를 맡겼어요</Btn>}
      {(s === 'keep' || s === 'done') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 바닥 말리고 깔기 ── */

/** 재지 않은 바닥은 말랐다고 하지 않는다. 깐 뒤에는 난방을 켜지 않는 시간을 센다. */
export function FloorDry({ thumb = false, limit = 4.5, off = 3, keep = 72 }: P & { /** 깔 수 있는 물기(%) */ limit?: number; /** 난방을 끄고 기다리는 시간 */ off?: number; /** 깐 뒤 난방을 켜지 않는 시간 */ keep?: number } = {}) {
  type V = { step: 'wet' | 'cool' | 'laid' | 'hot' | 'done'; m: number | null; h: number };
  const start: V = { step: 'wet', m: null, h: 0 };
  const desk = useDesk<V>(() => start, at<V>({ over: { m: 6 }, dry: { m: 4 }, cool: { step: 'cool', m: 4, h: 1 }, ready: { step: 'cool', m: 4, h: off }, laid: { step: 'laid', m: 4, h: 24 }, hot: { step: 'hot', m: 4, h: 24 }, done: { step: 'done', m: 4, h: keep } })), { v, go } = desk, s = v.step;
  const over = v.m !== null && v.m > limit, ready = s === 'cool' && v.h >= off, bad = s === 'hot', laid = s === 'laid' || s === 'hot' || s === 'done';
  const say = { wet: v.m === null ? '바닥의 물기를 재요' : over ? '아직 깔지 않아요' : '난방을 꺼요', cool: ready ? '이제 바닥을 깔아요' : `${off - v.h}시간 더 식혀요`, laid: '난방을 켜지 않아요', hot: '난방을 바로 꺼요', done: '난방을 조금씩 올려요' }[s];
  const sub = { wet: v.m === null ? '손으로 만져서는 몰라요' : over ? `${limit}%가 될 때까지 말려요` : '따뜻한 바닥에는 깔지 않아요', cool: ready ? '벽 쪽부터 펴서 눌러요' : '바닥을 짚어 식었는지도 봐요', laid: `${keep - v.h}시간 뒤부터 켠다고 적어 드려요`, hot: '들뜨거나 벌어진 데를 봐요', done: '들뜬 데가 없는지 함께 봐요' }[s];
  const time = s === 'cool' ? off : keep;
  return (
    <Page desk={desk} thumb={thumb} more={{ over: '젖음', dry: '마름', cool: '식히는 중', ready: '깔 때', laid: '깐 뒤', hot: '난방을 켬', done: '마침' }} off="잰 물기는 이 기기에 남아 있어요." over="바닥 말리기" say={say} sub={sub} big={bad} h={204}
      label={s === 'wet' ? `바닥 물기 ${v.m === null ? '안 잼' : `${v.m}%`}, 정한 값 ${limit}%` : `${s === 'cool' ? '난방을 끈 지' : '바닥을 깐 지'} ${v.h}시간, 정한 시간 ${time}시간${bad ? '. 난방이 켜져 있음' : ''}`}
      pic={<>
        <D k="body" w={5} d={box(16, 146, 388, 44)} /><D k={bad ? 'bad' : 'soft'} w={6} d="M40 168H120Q132 168 132 176M150 168H230M250 168H380" />
        {laid && <D k={bad ? 'off' : 'sel'} w={6} d={bad ? 'M16 128H150Q190 98 230 128H404V146H16Z' : box(16, 128, 388, 18)} />}
        {bad && <D k="bad" w={6} d="M270 120V106M310 120V106M350 120V106" />}
        {s === 'wet' ? <>
          <D k={over ? 'off' : 'sheet'} d={phone(36, 20, 92, 84, 10)} /><T x={82} y={62}>{v.m === null ? '안 잼' : `${v.m}%`}</T><D w={6} d="M66 104V142M98 104V142" />
          <Bar x={170} end={390} y={82} part={(v.m ?? 0) / 10} k={over ? 'bad' : 'go'} /><D w={6} d={`M${r1(170 + limit * 22)} 64V100`} /><T x={r1(170 + limit * 22)} y={46}>{`${limit}%`}</T>
          {over && <D k="go" w={6} d="M180 140V128M230 140V122M290 140V128" />}
        </> : <><Bar x={150} end={386} y={80} part={v.h / time} k={bad ? 'bad' : 'go'} /><D w={6} d="M386 62V98" /><T x={268} y={46}>{`${v.h} / ${time}시간`}</T>
          <D k={bad ? 'off' : s === 'done' ? 'full' : 'sheet'} d={phone(36, 24, 74, 74, 10)} />{s === 'done' ? null : bad ? <Flame x={73} y={88} k="red" /> : <D w={6} d="M52 42L94 82" />}</>}
      </>}>
      {s === 'wet' && <><Reading name="바닥 물기" n={v.m} base={6} min={2} max={10} step={0.5} unit="%" thumb={thumb} onSet={(m) => go({ m }, false)} />{over ? <Btn main onClick={() => go({ m: null })}>말리고 다시 재기</Btn> : <Btn main off={v.m === null} onClick={() => go({ step: 'cool', h: 0 })}>난방을 껐어요</Btn>}</>}
      {s === 'cool' && <>{!ready && <Count name="난방을 끈 뒤" n={v.h} max={off} unit="시간" thumb={thumb} onSet={(h) => go({ h }, h >= off)} />}<Btn main off={!ready} onClick={() => go({ step: 'laid', h: 0 })}>다 깔았어요</Btn></>}
      {s === 'laid' && <><Count name="깐 뒤" n={v.h} max={keep} step={12} unit="시간" thumb={thumb} onSet={(h) => go(h >= keep ? { h, step: 'done' } : { h }, h >= keep)} /><Btn onClick={() => go({ step: 'hot' })}>난방이 켜져 있어요</Btn></>}
      {bad && <Btn main onClick={() => go({ step: 'laid' })}>난방을 껐어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 본드 바르고 바람 통하기 ── */

const SHUT = ['가스레인지와 보일러를 껐어요', '전기 플러그를 뽑았어요', '창문을 모두 열었어요'];

/** 불 그림이 있거나 모르면 불씨와 전기를 모두 본 뒤에 통을 연다. 어지러움과 불은 늘 말할 수 있다. */
export function GlueAir({ thumb = false, checks = SHUT, most = 60, number = '119' }: P & { /** 볼 것. 마지막은 창문이다 */ checks?: string[]; /** 바람을 통하는 시간(분) */ most?: number; number?: string } = {}) {
  type V = { step: 'ask' | 'shut' | 'spread' | 'air' | 'done' | 'out' | 'flame'; fire: boolean; on: string[]; n: number };
  const start: V = { step: 'ask', fire: true, on: [], n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ shut: { step: 'shut', on: checks.slice(0, 1) }, mild: { step: 'shut', fire: false }, spread: { step: 'spread', on: checks }, air: { step: 'air', on: checks, n: 20 }, done: { step: 'done', on: checks, n: most }, out: { step: 'out', on: checks }, flame: { step: 'flame', on: checks } })), { v, go } = desk, s = v.step;
  const list = v.fire ? checks : checks.slice(-1), left = list.filter((c) => !v.on.includes(c)).length, bad = s === 'out' || s === 'flame', win = v.on.includes(checks[checks.length - 1]), work = s === 'shut' || s === 'spread' || s === 'air';
  const say = { ask: '통에 불 그림이 있나요?', shut: left ? '통을 아직 열지 않아요' : '이제 통을 열어요', spread: '조금씩 바르고 뚜껑을 덮어요', air: `창을 ${most - v.n}분 더 열어 둬요`, done: v.fire ? '이제 불과 전기를 켤 수 있어요' : '바닥을 밟아 봐요', out: '모두 밖으로 나가요', flame: '스위치를 만지지 말고 나가요' }[s];
  const sub = { ask: '빨간 네모 안의 불꽃을 찾아요', shut: left ? `볼 것이 ${left}가지 남았어요` : '문을 열어 두고 안쪽부터 시작해요', spread: '안쪽부터 발라 문으로 나와요', air: v.fire ? '냄새가 없어도 불을 켜지 않아요' : '냄새가 없어도 창을 닫지 않아요', done: '창은 계속 조금 열어 둬요', out: `숨이 답답하거나 쓰러지면 ${number}에 전화해요`, flame: `밖에 나가서 ${number}에 전화해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ shut: '볼 것 남음', mild: '불 그림 없음', spread: '바르는 중', air: '바람 통하는 중', done: '마침', out: '어지러움', flame: '불을 켬' }} off="할 차례는 이 기기에 남아 있어요." over="본드 쓰기" say={say} sub={sub} big={bad} h={204}
      label={`본드 통 ${s === 'spread' ? '열림' : '닫힘'}, 불 그림 ${s === 'ask' ? '보기 전' : v.fire ? '있음' : '없음'}. ${bad ? '사람은 밖으로 나감' : `창문 ${win ? '열림' : '닫힘'}`}${s === 'air' ? `. 바람 통한 시간 ${v.n}분, 정한 시간 ${most}분` : ''}`}
      pic={<>
        <D w={6} d="M14 190H406" />
        <D k={bad ? 'off' : 'body'} d={phone(40, 84, 104, 104, 10)} /><D k={s === 'spread' ? 'soft' : 'sheet'} dash={s === 'spread'} w={5} d={box(34, s === 'spread' ? 40 : 68, 116, 18)} />
        {s === 'ask' ? <D k="soft" dash w={5} d="M92 98L130 136L92 174L54 136Z" /> : v.fire ? <><D k="off" w={5} d="M92 94L134 136L92 178L50 136Z" /><Flame x={92} y={162} k="red" /></> : <D k="sel" d={box(60, 112, 64, 48)} />}
        {s === 'spread' && <D k="soft" w={5} d={`${wave(70, 34)}${wave(112, 34)}`} />}
        <D k={win && !bad ? 'sel' : 'sheet'} w={5} d={box(290, 14, 104, 76)} /><D w={4} d="M342 14V90" />{win && <D k="go" w={5} d="M280 32Q264 24 248 32M280 54Q264 46 248 54M280 76Q264 68 248 76" />}
        {s === 'air' ? <><Bar x={180} end={396} y={164} part={v.n / most} /><T x={288} y={132}>{`${v.n} / ${most}분`}</T></> : <Man x={bad ? 360 : 218} y={188} k={bad ? 'off' : 'full'} />}
        {s === 'flame' && <Flame x={220} y={186} />}{s === 'out' && <D k="bad" w={6} d="M318 128Q306 116 318 106Q334 100 338 114Q336 124 326 120" />}{s === 'done' && <D k="go" w={9} d="M300 150L318 168L352 130" />}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'shut', fire: true, on: [] })}>있어요</Btn><Btn onClick={() => go({ step: 'shut', fire: false, on: [] })}>없어요</Btn><Btn onClick={() => go({ step: 'shut', fire: true, on: [] })}>모르겠어요</Btn></>}
      {s === 'shut' && <><Ticks legend="통을 열기 전에" all={list} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'spread' })}>통을 열었어요</Btn></>}
      {s === 'spread' && <Btn main onClick={() => go({ step: 'air', n: 0 })}>다 바르고 뚜껑을 닫았어요</Btn>}
      {s === 'air' && <Count name="바람 통한 시간" n={v.n} max={most} step={10} unit="분" thumb={thumb} onSet={(n) => go(n >= most ? { n, step: 'done' } : { n }, n >= most)} />}
      {work && s !== 'shut' && <><Btn onClick={() => go({ step: 'out' })}>어지러워요</Btn>{v.fire && <Btn onClick={() => go({ step: 'flame' })}>누가 불을 켰어요</Btn>}</>}
      {(bad || s === 'done') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

import { Chips } from './desk';
import type { P } from './desk';
import { Btn, Count, useDesk } from './PrintShop';
import { D, Dot, Page, T, at, box, phone } from './PhoneFix';

/*
 * WSDS 1.77.0 장례식장 8종.
 * 이름, 값, 시각, 온도, 무게, 틈은 지어낸 예시이고 앱이 넘긴다.
 * 고인의 모습은 그리지 않는다. 되돌릴 수 없는 일 앞에서 멈춰 맞춰 본다.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
/** 한도에 눈금이 있는 줄. 길이는 110이다. */
const Bar = ({ x, y, part, tick, bad }: { x: number; y: number; part: number; tick?: number; bad?: boolean }) => <><D k="soft" w={6} d={`M${x} ${y}H${x + 110}`} />{part > 0 && <D k={bad ? 'bad' : 'go'} w={12} d={`M${x} ${y}H${r1(x + 110 * Math.min(1, part))}`} />}{tick !== undefined && <D w={5} d={`M${r1(x + 110 * tick)} ${y - 12}V${y + 12}`} />}</>;

/* ── 모셔 나가기 전 이름 맞추기 ── */

const FACTS: [name: string, tag: string][] = [['이름', '김예시'], ['태어난 날', '1941. 3. 2.'], ['안치 번호', '3번']];

/** 두 사람이 세 가지를 따로 읽는다. 하나라도 다르면 모시고 나가지 않는다. */
export function BodyTag({ thumb = false, facts = FACTS, alike = '김예신' }: P & { /** 맞출 것 셋과 이름표에 적힌 것 */ facts?: typeof FACTS; /** 이름이 비슷한 다른 고인. 없으면 빈 글 */ alike?: string } = {}) {
  type V = { step: 'alike' | 'read' | 'bad' | 'done' | 'go'; who: number; n: number };
  const start: V = { step: alike ? 'alike' : 'read', who: 0, n: 0 }, all = facts.length;
  const desk = useDesk<V>(() => start, at<V>({ first: { step: 'read', n: 1 }, second: { step: 'read', who: 1, n: 0 }, bad: { step: 'bad', who: 1, n: 1 }, done: { step: 'done', who: 1, n: all }, go: { step: 'go', who: 1, n: all } })), { v, go } = desk, s = v.step;
  const who = ['첫 사람', '둘째 사람'][v.who], read = s === 'read' || s === 'bad';
  const say = { alike: '이름이 비슷한 분이 계세요', read: `${facts[v.n]?.[0]}부터 소리 내어 읽어요`, bad: '모시고 나가지 않아요', done: '두 사람이 다 맞췄어요', go: '이제 모셔요' }[s];
  const sub = { alike: `오늘 ${alike} 님도 모시고 있어요. 이름만 보지 않아요`, read: '이름표와 서류에 적힌 것이 같은지 봐요', bad: '칸을 닫고 책임자를 불러요', done: '가족이 원하시면 얼굴을 뵙게 해요', go: '관에도 같은 이름을 붙여요' }[s];
  const yes = () => go(v.n + 1 < all ? { n: v.n + 1 } : v.who ? { step: 'done', n: all } : { who: 1, n: 0 });
  return (
    <Page desk={desk} thumb={thumb} more={{ first: '첫 사람', second: '둘째 사람', bad: '다름', done: '다 맞음', go: '모시고 나감' }} off="맞춘 기록은 이 기기에 남아 있어요." over={read ? `${who}, ${all}가지 가운데 ${v.n + 1}번째` : '나가기 전 이름 맞추기'} say={say} sub={sub} big={s === 'bad'} h={208}
      label={`이름표와 서류. ${who}이 맞춘 것 ${v.n}가지${s === 'bad' ? `, ${facts[v.n][0]} 다름` : ''}`}
      pic={<>
        <D k="body" d="M20 48L44 20H156Q170 20 170 34V150Q170 164 156 164H34Q20 164 20 150Z" /><Dot x={46} y={44} r={7} k="sheet" /><D d="M46 37Q40 10 14 8" /><T x={108} y={42}>이름표</T>
        <D k="sheet" d="M230 20H354L382 48V164H230Z" /><D d="M354 20V48H382" /><T x={292} y={42}>서류</T>
        {facts.map(([name, tag], n) => {
          const y = 76 + n * 32, now = read && n === v.n, ok = n < v.n, bad = now && s === 'bad';
          return <g key={name}>
            {now && <><D k={bad ? 'off' : 'sel'} w={5} d={box(28, y - 14, 134, 28)} /><D k={bad ? 'off' : 'sel'} w={5} d={box(238, y - 14, 136, 28)} /></>}
            <T x={95} y={y}>{tag}</T><T x={306} y={y}>{bad ? '다르게 적힘' : tag}</T>
            <D k={ok ? 'go' : bad ? 'bad' : 'soft'} dash={!ok} w={ok ? 7 : 4} d={`M176 ${y}H224`} />
            {bad && <D k="bad" w={7} d={`M190 ${y - 10}L210 ${y + 10}M210 ${y - 10}L190 ${y + 10}`} />}
          </g>;
        })}
        {['첫 사람', '둘째 사람'].map((name, n) => <g key={name}><Dot x={64 + n * 170} y={190} r={n === v.who && read ? 12 : 9} k={s === 'done' || s === 'go' || (n < v.who && s !== 'alike') ? 'full' : n === v.who && read ? (s === 'bad' ? 'off' : 'sel') : 'sheet'} w={n === v.who && read ? 6 : 3} /><T x={86 + n * 170} y={190} left>{name}</T></g>)}
      </>}>
      {s === 'alike' && <Btn main onClick={() => go({ step: 'read' })}>셋 다 맞춰 볼게요</Btn>}
      {s === 'read' && <><Btn onClick={yes}>같아요</Btn><Btn onClick={() => go({ step: 'bad' })}>달라요</Btn></>}
      {s === 'done' && <><Btn onClick={() => go({ step: 'go' })}>가족이 뵈었어요</Btn><Btn onClick={() => go({ step: 'go' })}>안 보고 싶으시대요</Btn><Btn onClick={() => go({ step: 'bad', n: 0 })}>다른 분 같으시대요</Btn></>}
      {s === 'bad' && <Btn main onClick={() => go({ step: 'read', who: 0, n: 0 })}>첫 사람부터 다시 맞추기</Btn>}
      {s === 'go' && <Btn onClick={() => go(start)}>다음 고인 보기</Btn>}
    </Page>
  );
}

/* ── 사망 서류 보기 ── */

const KINDS: [paper: string, name: string][] = [['병사', '병으로'], ['외인사', '사고나 다른 까닭'], ['기타 및 불상', '모른다고 적힘']];

/** 병이 아니거나 모르면 경찰 서류를 받을 때까지 날을 잡지 않는다. */
export function DeathPaper({ thumb = false, kinds = KINDS }: P & { /** 서류에 적힌 종류. 첫째만 바로 이어 간다 */ kinds?: typeof KINDS } = {}) {
  type V = { step: 'kind' | 'wait' | 'name' | 'wrong' | 'open'; kind: number };
  const start: V = { step: 'kind', kind: -1 };
  const desk = useDesk<V>(() => start, at<V>({ name: { step: 'name', kind: 0 }, wait: { step: 'wait', kind: 1 }, unsure: { step: 'wait', kind: 2 }, got: { step: 'name', kind: 1 }, wrong: { step: 'wrong', kind: 0 }, open: { step: 'open', kind: 0 } })), { v, go } = desk, s = v.step;
  const police = v.kind > 0, open = s === 'open';
  const say = { kind: '사망 종류에 무엇이 적혀 있나요?', wait: '경찰 서류를 기다려요', name: '이름과 태어난 날이 맞나요?', wrong: '서류를 준 병원에서 고쳐 받아요', open: '이제 날을 잡아요' }[s];
  const sub = { kind: '적힌 대로 골라요. 까닭을 가족에게 묻지 않아요', wait: '받기 전에는 입관과 발인을 잡지 않아요. 언제인지는 맡은 경찰에게 물어요', name: '신분증과 한 글자씩 맞춰요', wrong: '틀린 채로는 화장 신고를 못 할 수 있어요', open: '화장은 돌아가신 지 하루가 지나야 해요' }[s];
  const card = (y: number, name: string, k: 'off' | 'sel' | 'soft', w = 4) => <><D k={k} dash={k === 'soft'} w={w} d={box(262, y, 126, 44)} /><T x={325} y={y + 22}>{name}</T></>;
  return (
    <Page desk={desk} thumb={thumb} more={{ name: '병으로', wait: '사고나 다른 까닭', unsure: '모름', got: '경찰 서류를 받음', wrong: '이름이 틀림', open: '날 잡기' }} off="고른 것은 기기에 남아 있어요." over="사망 서류" say={say} sub={sub} big={s === 'wait' || s === 'wrong'} h={208}
      label={`사망 종류 ${v.kind < 0 ? '고르기 전' : kinds[v.kind][0]}. 입관과 발인은 ${open ? '잡을 수 있음' : '아직 잠김'}`}
      pic={<>
        <D k="sheet" d="M20 12H186L214 40V198H20Z" /><D d="M186 12V40H214" /><T x={100} y={32}>사망진단서</T>
        <D k={s === 'wrong' ? 'off' : s === 'name' ? 'sel' : 'soft'} w={s === 'name' || s === 'wrong' ? 5 : 3} d={box(32, 52, 168, 30)} /><T x={116} y={67}>김예시, 1941. 3. 2.</T>
        {kinds.map(([paper], n) => <g key={paper}><D k={n === v.kind ? 'sel' : 'body'} w={n === v.kind ? 6 : 3} d={box(36, 98 + n * 32, 22, 22)} />{n === v.kind && <D k="go" w={6} d={`M41 ${109 + n * 32}L46 ${115 + n * 32}L54 ${103 + n * 32}`} />}<T x={70} y={109 + n * 32} left>{paper}</T></g>)}
        <D k={open ? 'go' : 'soft'} w={5} d="M325 58V78M325 130V150" />
        {police ? card(10, '경찰 서류', s === 'wait' ? 'off' : 'sel', s === 'wait' ? 6 : 4) : card(10, '서류 보기', 'sel', 5)}
        {card(82, '입관', open ? 'sel' : 'soft')}{card(154, '발인', open ? 'sel' : 'soft')}
        {!open && [104, 176].map((y) => <g key={y}><D k="ink" d={box(364, y - 4, 16, 14)} /><D w={4} d={`M367 ${y - 4}V${y - 9}Q372 ${y - 16} 377 ${y - 9}V${y - 4}`} /></g>)}
      </>}>
      {s === 'kind' && kinds.map(([paper, name], n) => <Btn key={paper} onClick={() => go({ kind: n, step: n ? 'wait' : 'name' })}>{name}</Btn>)}
      {s === 'wait' && <Btn main onClick={() => go({ step: 'name' })}>서류를 받았어요</Btn>}
      {s === 'name' && <><Btn onClick={() => go({ step: 'open' })}>맞아요</Btn><Btn onClick={() => go({ step: 'wrong' })}>틀린 데가 있어요</Btn></>}
      {s === 'wrong' && <Btn main onClick={() => go({ step: 'name' })}>고쳐 받았어요</Btn>}
      {(s === 'open' || s === 'wait') && <Btn onClick={() => go(start)}>다른 서류 보기</Btn>}
    </Page>
  );
}

/* ── 안치 칸 온도 ── */

const USED = [1, 3, 6];

/** 정한 온도를 넘으면 문, 다시 재기, 옮기기 차례로 한다. */
export function ColdBox({ thumb = false, used = USED, now = 3, free = 4, most = 4, wait = 10 }: P & { /** 고인이 계신 칸 */ used?: number[]; /** 지금 보는 칸 */ now?: number; /** 옮겨 모실 빈 칸 */ free?: number; /** 온도의 끝 */ most?: number; /** 다시 잴 때까지의 분 */ wait?: number } = {}) {
  type V = { step: 'see' | 'wait' | 'move' | 'done' | 'power' | 'call'; n: number };
  const start: V = { step: 'see', n: 3 };
  const desk = useDesk<V>(() => start, at<V>({ warm: { n: 7 }, wait: { step: 'wait', n: 7 }, move: { step: 'move', n: 7 }, done: { step: 'done', n: 3 }, power: { step: 'power', n: 5 }, call: { step: 'call', n: 6 } })), { v, go } = desk, s = v.step;
  const warm = v.n > most, moved = s === 'done', mine = moved ? free : now, dark = s === 'power' || s === 'call';
  const say = { see: warm ? '문이 닫혔는지부터 봐요' : `${now}번 칸은 ${v.n}도예요`, wait: `${wait}분 뒤에 다시 재요`, move: `${free}번 칸으로 모셔요`, done: '옮긴 칸과 시각을 적어요', power: '비상 전기가 켜졌나요?', call: '다른 안치실에 부탁해요' }[s];
  const sub = { see: warm ? `${most}도를 넘었어요` : `${most}도까지가 정한 온도예요`, wait: '그동안 문을 열지 않아요', move: '옮기기 전과 뒤에 두 사람이 이름을 맞춰요', done: '가족에게도 까닭을 말해요', power: '칸의 문을 열지 않고 기다려요', call: '모실 곳을 정하고 가족에게 바로 알려요' }[s];
  const bad = warm && !moved;
  return (
    <Page desk={desk} thumb={thumb} more={{ warm: '온도가 높음', wait: '다시 재기 전', move: '옮겨 모시기', done: '옮긴 다음', power: '전기가 나감', call: '비상 전기도 안 됨' }} off="온도계가 잰 마지막 온도예요." over={`안치 칸 ${mine}번`} say={say} sub={sub} big={s === 'move' || dark} h={200}
      label={`안치 칸 여섯. ${mine}번 칸 ${v.n}도, ${most}도까지`}
      pic={<>
        {[1, 2, 3, 4, 5, 6].map((c) => {
          const x = 14 + ((c - 1) % 3) * 82, y = c < 4 ? 12 : 104, me = c === mine, full = (used.includes(c) && !(moved && c === now)) || me, to = s === 'move' && c === free;
          return <g key={c}><D k={me ? (bad || dark ? 'off' : 'sel') : to ? 'sel' : full ? 'body' : 'soft'} dash={!full || to} w={me || to ? 6 : 3} d={box(x, y, 74, 84)} /><T x={x + 37} y={y + 26}>{`${c}번`}</T>{full ? <D w={6} d={`M${x + 24} ${y + 58}H${x + 50}`} /> : <T x={x + 37} y={y + 58}>빈 칸</T>}</g>;
        })}
        <T x={325} y={60}>온도</T><Bar x={270} y={92} part={v.n / 10} tick={most / 10} bad={warm} /><T x={325} y={124}>{`${v.n} / ${most}도`}</T>
        {dark && <D k="bad" w={6} d="M330 142L314 166H332L318 190" />}
      </>}>
      {s === 'see' && <><Count name="온도계가 잰 온도" n={v.n} max={10} unit="도" thumb={thumb} onSet={(n) => go({ n }, false)} />{warm ? <><Btn onClick={() => go({ step: 'wait' })}>열려 있어서 닫았어요</Btn><Btn onClick={() => go({ step: 'wait' })}>잘 닫혀 있어요</Btn></> : <Btn main onClick={() => go(start)}>적고 다음 칸 보기</Btn>}<Btn onClick={() => go({ step: 'power' })}>전기가 나갔어요</Btn></>}
      {s === 'wait' && <><Btn onClick={() => go({ step: 'see', n: Math.max(0, most - 1) })}>내려갔어요</Btn><Btn onClick={() => go({ step: 'move' })}>그대로예요</Btn></>}
      {s === 'move' && <Btn main onClick={() => go({ step: 'done', n: Math.max(0, most - 1) })}>옮겨 모셨어요</Btn>}
      {s === 'power' && <><Btn onClick={() => go({ step: 'wait' })}>켜졌어요</Btn><Btn onClick={() => go({ step: 'call' })}>안 켜졌어요</Btn></>}
      {(s === 'done' || s === 'call') && <Btn onClick={() => go(start)}>안치 칸 다시 보기</Btn>}
    </Page>
  );
}

/* ── 발인 시각 거꾸로 잡기 ── */

/** 분을 시각으로 */
const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const SLOTS = [540, 660, 780];

/** 화장 시각에서 접수, 길, 식을 거꾸로 뺀다. 하루가 안 된 시각은 막는다. */
export function LeaveTime({ thumb = false, slots = SLOTS, free = 620, desk: early = 30, road = 50, slow = 20, rite = 30 }: P & { /** 화장 시각(분) */ slots?: number[]; /** 돌아가신 지 하루가 지나는 시각(분) */ free?: number; /** 화장 몇 분 전까지 접수하는지 */ desk?: number; /** 가는 길(분) */ road?: number; /** 막힐 때 더 걸리는 분 */ slow?: number; /** 발인식(분) */ rite?: number } = {}) {
  type V = { step: 'plan' | 'told' | 'late' | 'gone'; at: number; slow: boolean };
  const start: V = { step: 'plan', at: 1, slow: false };
  const desk = useDesk<V>(() => start, at<V>({ early: { at: 0 }, slow: { slow: true }, told: { step: 'told' }, late: { step: 'late' }, gone: { step: 'gone' } })), { v, go } = desk, s = v.step;
  const fire = slots[v.at], shut = fire - early, leave = shut - road - (v.slow ? slow : 0), soon = fire < free;
  const say = { plan: soon ? '하루가 지나지 않은 시각이에요' : `${clock(leave)}에 나서요`, told: `${clock(leave - rite)}에 발인식을 해요`, late: '화장장에 먼저 전화해요', gone: '가는 길을 알려 줘요' }[s];
  const sub = { plan: soon ? `${clock(free)}이 지난 시각으로 골라요` : v.slow ? `길이 막혀서 ${slow}분 당겼어요` : `${clock(shut)}까지 접수를 마쳐야 해요`, told: '모일 곳과 시각을 가족에게 말해요', late: '늦는다고 말하고 뒤 시각을 물어요. 서둘러 달리지 않아요', gone: '닿기 전에 접수할 서류를 꺼내 둬요' }[s];
  const stops: [string, number][] = [['발인식', leave - rite], ['나서기', leave], ['접수 마감', shut], ['화장', fire]];
  const bad = soon || s === 'late';
  return (
    <Page desk={desk} thumb={thumb} more={{ early: '하루가 안 됨', slow: '길이 막힘', told: '가족에게 알림', late: '늦음', gone: '나섬' }} off="예약은 이어진 다음에 다시 봐요." over={`화장 ${clock(fire)}`} say={say} sub={sub} big={bad} h={186}
      label={soon ? `화장 ${clock(fire)}. 하루가 지나는 시각은 ${clock(free)}` : stops.map(([n, t]) => `${n} ${clock(t)}`).join(', ')}
      pic={<>
        <D k="soft" w={6} d="M50 104H350" /><D k={soon ? 'soft' : s === 'late' || v.slow ? 'bad' : 'go'} dash={v.slow || s === 'late'} w={9} d="M164 104H236" />
        <g transform={s === 'gone' ? 'translate(40 0)' : s === 'late' ? 'translate(-46 0)' : undefined}><D k="body" d="M166 78V46Q166 38 174 38H218Q230 38 232 58V78Z" /><D k="sheet" d="M206 46H220L225 60H206Z" /><Dot x={182} y={80} r={9} k="ink" /><Dot x={216} y={80} r={9} k="ink" /></g>
        {stops.map(([name, t], n) => <g key={name}><Dot x={50 + n * 100} y={104} r={n === 1 ? 14 : 11} k={soon && n === 3 ? 'off' : n === 1 && !soon ? (s === 'gone' ? 'full' : s === 'late' ? 'off' : 'sel') : 'sheet'} w={n === 1 || (soon && n === 3) ? 7 : 3} /><T x={50 + n * 100} y={132}>{soon && n < 3 ? '-' : clock(t)}</T><T x={50 + n * 100} y={156}>{name}</T></g>)}
      </>}>
      {s === 'plan' && <><Chips legend="화장 시각" all={slots.map(clock)} on={[clock(fire)]} onPick={(x) => go({ at: slots.map(clock).indexOf(x) }, false)} /><Chips legend="가는 길" all={['잘 뚫려요', '막힌대요']} on={[v.slow ? '막힌대요' : '잘 뚫려요']} onPick={(x) => go({ slow: x === '막힌대요' }, false)} /><Btn main off={soon} onClick={() => go({ step: 'told' })}>이 시각으로 정하기</Btn></>}
      {s === 'told' && <><Btn onClick={() => go({ step: 'gone' })}>제때 나섰어요</Btn><Btn onClick={() => go({ step: 'late' })}>늦을 것 같아요</Btn></>}
      {(s === 'late' || s === 'gone') && <Btn onClick={() => go(start)}>다른 발인 보기</Btn>}
    </Page>
  );
}

/* ── 관에 넣을 것 보기 ── */

const ITEMS: [name: string, ok: boolean, why: string][] = [
  ['편지', true, '종이 한 장은 함께 타요'],
  ['손수건', true, '작은 면은 함께 타요'],
  ['안경', false, '유리는 녹아서 붙어요'],
  ['휴대전화', false, '건전지가 터질 수 있어요'],
  ['라이터', false, '불에 터질 수 있어요'],
];
/** 기기와 물건 다섯의 그림. 가운데는 (338, 92)이다. */
const Thing = ({ i }: { i: number }) => i < 0 ? <><D k="sheet" w={5} d={phone(308, 78, 60, 52, 22)} /><D k="go" w={5} d="M316 104H328L334 92L342 116L348 104H360" /><D w={5} d="M326 78Q322 58 342 60Q364 62 374 44" /></> : i === 0 ? <><D k="sheet" d={box(306, 70, 64, 44)} /><D d="M306 74L338 96L370 74" /></> : i === 1 ? <><D k="sheet" d={box(310, 64, 56, 56)} /><D k="soft" d="M310 92H366M338 64V120" /></> : i === 2 ? <><Dot x={320} y={94} r={15} k="sheet" w={6} /><Dot x={356} y={94} r={15} k="sheet" w={6} /><D w={6} d="M335 92H341" /></> : i === 3 ? <><D k="ink" d={phone(318, 54, 40, 76, 8)} /><D k="sheet" d={box(324, 62, 28, 52)} /></> : <><D k="body" d={box(322, 86, 32, 44)} /><D k="ink" d={box(326, 74, 24, 12)} /><D k="bad" w={5} d="M338 46Q352 60 338 70Q324 60 338 46Z" /></>;

/** 몸 안의 기기를 먼저 묻는다. 안 타는 것은 가족에게 돌려드린다. */
export function CoffinItems({ thumb = false, items = ITEMS }: P & { /** 가족이 가져온 것 다섯 */ items?: typeof ITEMS } = {}) {
  /** put은 본 물건마다 넣었는지 */
  type V = { step: 'ask' | 'unsure' | 'inside' | 'put' | 'done'; put: boolean[] };
  const start: V = { step: 'ask', put: [] }, all = items.length;
  const desk = useDesk<V>(() => start, at<V>({ unsure: { step: 'unsure' }, inside: { step: 'inside' }, letter: { step: 'put' }, glasses: { step: 'put', put: [true, true] }, phone: { step: 'put', put: [true, true, false] }, done: { step: 'done', put: [true, true, false, false, false] } })), { v, go } = desk, s = v.step;
  const i = v.put.length, it = items[i], first = s === 'ask' || s === 'unsure' || s === 'inside';
  const say = { ask: '몸 안에 넣은 기기가 있나요?', unsure: '다니시던 병원에 물어봐요', inside: '맡은 사람이 꺼낸 다음에 해요', put: it ? (it[1] ? `${it[0]}, 넣어 드려요` : `${it[0]}, 넣지 못해요`) : '', done: '관을 닫기 전에 가족과 봐요' }[s];
  const sub = { ask: '심장 박동기처럼 건전지가 든 것이에요', unsure: '알기 전에는 관을 닫지 않아요', inside: '화장할 때 터질 수 있어요. 가족에게 먼저 말해요', put: it?.[2] ?? '', done: '넣은 것과 돌려드린 것이 맞는지 여쭤요' }[s];
  const add = (x: boolean) => { const put = [...v.put, x]; go({ put, step: put.length < all ? 'put' : 'done' }); };
  const row = (yes: boolean, y: number) => items.map((x, n) => ({ x, n })).filter(({ n }) => n < i && v.put[n] === yes).map(({ x, n }, k) => <g key={n}><D k={yes ? 'sel' : 'sheet'} d={box(r1(26 + (k % 3) * 77), y + Math.floor(k / 3) * 34, 72, 28)} /><T x={r1(62 + (k % 3) * 77)} y={y + 14 + Math.floor(k / 3) * 34}>{x[0]}</T></g>);
  return (
    <Page desk={desk} thumb={thumb} more={{ unsure: '모름', inside: '기기가 있음', letter: '넣는 것', glasses: '안경', phone: '휴대전화', done: '다 봄' }} off="화장장 안내는 마지막으로 받은 것이에요." over={first ? '관에 넣기 전에' : s === 'done' ? '다 본 물건' : `${all}가지 가운데 ${i + 1}번째`} say={say} sub={sub} big={s === 'unsure' || s === 'inside'} h={212}
      label={first ? '관과 몸 안의 기기' : `관에 넣은 것 ${v.put.filter((x) => x).length}가지, 가족에게 돌려드린 것 ${v.put.filter((x) => !x).length}가지`}
      pic={<>
        <D k="body" d="M14 26Q14 14 26 14H246Q258 14 258 26V98H14Z" /><T x={136} y={32}>관</T>{row(true, 52)}
        <D k="sheet" dash d={box(14, 114, 244, 92)} /><T x={136} y={128}>가족에게</T>{row(false, 140)}
        {s !== 'done' && <><D k={first ? (s === 'ask' ? 'sel' : 'off') : it?.[1] ? 'sel' : 'off'} w={6} d={box(286, 36, 104, 112)} /><Thing i={first ? -1 : i} />{!first && <D k={it?.[1] ? 'go' : 'soft'} w={6} d={it?.[1] ? 'M282 76H264M274 66L264 76L274 86' : 'M338 154V180H264M274 170L264 180L274 190'} />}</>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'inside' })}>있어요</Btn><Btn onClick={() => go({ step: 'put' })}>없어요</Btn><Btn onClick={() => go({ step: 'unsure' })}>잘 모르겠어요</Btn></>}
      {s === 'unsure' && <><Btn onClick={() => go({ step: 'inside' })}>있다고 해요</Btn><Btn onClick={() => go({ step: 'put' })}>없다고 해요</Btn></>}
      {s === 'inside' && <Btn main onClick={() => go({ step: 'put' })}>꺼낸 것을 봤어요</Btn>}
      {s === 'put' && <>{it[1] && <Btn main onClick={() => add(true)}>관에 넣었어요</Btn>}<Btn main={!it[1]} onClick={() => add(false)}>가족에게 드렸어요</Btn></>}
      {s === 'done' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 관 함께 들기 ── */

const TALL: [left: number, right: number][] = [[178, 176], [172, 158], [166, 168]];

/** 여섯 자리와 키를 맞춘 다음 든다. 힘들다고 하면 그 자리에서 내려놓는다. */
export function CoffinCarry({ thumb = false, pairs = TALL, apart = 8, most = 125, weight = 90 }: P & { /** 마주 선 세 짝의 키(cm) */ pairs?: typeof TALL; /** 이보다 키가 다르면 바꿔 선다 */ apart?: number; /** 드는 무게의 끝(kg) */ most?: number; weight?: number } = {}) {
  type V = { step: 'set' | 'lift' | 'stairs' | 'rest' | 'cart' | 'done'; n: number; kg: number; even: boolean };
  const start: V = { step: 'set', n: 4, kg: weight, even: false };
  const desk = useDesk<V>(() => start, at<V>({ uneven: { n: 6 }, ready: { n: 6, even: true }, heavy: { n: 6, kg: 140, even: true }, stairs: { step: 'stairs', n: 6, even: true }, rest: { step: 'rest', n: 6, even: true }, cart: { step: 'cart', n: 6, kg: 140, even: true }, done: { step: 'done', n: 6, even: true } })), { v, go } = desk, s = v.step;
  const heavy = v.kg > most, lack = 6 - v.n, odd = (i: number) => !v.even && Math.abs(pairs[i][0] - pairs[i][1]) > apart, bad = !lack && pairs.some((_, i) => odd(i));
  const say = { set: heavy ? '들지 않고 바퀴 달린 대로 모셔요' : lack ? `${lack}자리가 비었어요` : bad ? '키가 비슷한 사람끼리 마주 서요' : '말에 맞춰 함께 들어요', lift: '발쪽을 앞으로 천천히 걸어요', stairs: '한 번 멈추고 내려가요', rest: '그 자리에 천천히 내려놔요', cart: '가족은 곁에서 함께 걸어요', done: '차에 모셨어요' }[s];
  const sub = { set: heavy ? `${most}kg을 넘으면 여섯 사람도 다칠 수 있어요` : lack ? '못 드시는 분은 곁에서 걸으셔도 돼요' : bad ? '한쪽이 낮으면 무게가 쏠려요' : '한 사람만 말하고, 무릎을 굽혀 들어요', lift: '몸을 돌리지 말고 발을 옮겨요', stairs: '맨 앞사람이 계단이 몇 개인지 말해요', rest: '바꿔 설 사람을 찾아요. 없으면 바퀴 달린 대를 써요', cart: '턱이 있는 데서는 멈추고 넘어요', done: '모두 허리와 손을 펴고 쉬어요' }[s];
  const up = s === 'lift' || s === 'stairs', wheel = s === 'cart' || (s === 'set' && heavy);
  return (
    <Page desk={desk} thumb={thumb} more={{ uneven: '키가 다름', ready: '들 준비', heavy: '너무 무거움', stairs: '계단 앞', rest: '힘듦', cart: '바퀴 달린 대', done: '모심' }} off="선 자리는 기기에 남아 있어요." over={`여섯 자리 가운데 ${v.n}자리`} say={say} sub={sub} big={s === 'rest' || (s === 'set' && heavy)} h={208}
      label={`위에서 본 관. 선 사람 ${v.n}명, ${v.kg}kg, ${most}kg까지${wheel ? '. 바퀴 달린 대' : ''}`}
      pic={<>
        {wheel && <><D k="sheet" w={5} d={box(34, 66, 232, 76)} />{[54, 246].map((x) => <g key={x}><Dot x={x} y={62} r={8} k="ink" /><Dot x={x} y={146} r={8} k="ink" /></g>)}</>}
        {s === 'rest' && <D w={12} d="M84 62V146M216 62V146" />}
        <D k={up ? 'sel' : 'body'} w={up ? 6 : 4} d={box(44, 76, 212, 56)} /><T x={104} y={104}>머리쪽</T><T x={200} y={104}>발쪽</T>
        <D k={up || s === 'cart' ? 'go' : 'soft'} w={7} d="M266 104H300M288 92L300 104L288 116" />
        {!wheel && s !== 'done' && pairs.map(([a, b], i) => [a, b].map((cm, side) => { const on = i * 2 + side < v.n, x = 80 + i * 70, y = side ? 164 : 44; return <g key={`${i}-${side}`}><Dot x={x} y={y} r={17} k={!on ? 'soft' : odd(i) && !lack ? 'off' : 'full'} dash={!on} w={on && odd(i) && !lack ? 6 : 4} /><T x={x} y={side ? 194 : 14}>{!on ? '빈 자리' : v.even ? '맞음' : `${cm}cm`}</T></g>; }))}
        {s === 'stairs' ? <D k="sel" w={6} d="M316 60V84H336V108H356V132H376V156H390" /> : <><D k={s === 'done' ? 'sel' : 'body'} w={s === 'done' ? 6 : 4} d={phone(312, 68, 76, 72, 10)} /><T x={350} y={104}>차</T></>}
        <T x={345} y={186}>{`${v.kg} / ${most}kg`}</T>
      </>}>
      {s === 'set' && <><Count name="선 사람" n={v.n} max={6} unit="명" thumb={thumb} onSet={(n) => go({ n }, false)} /><Count name="무게" n={v.kg} min={50} max={160} step={10} unit="kg" thumb={thumb} onSet={(kg) => go({ kg }, false)} />{heavy ? <Btn main onClick={() => go({ step: 'cart' })}>바퀴 달린 대에 모셨어요</Btn> : bad ? <Btn main onClick={() => go({ even: true })}>자리를 바꿔 섰어요</Btn> : <Btn main off={lack > 0} onClick={() => go({ step: 'lift' })}>함께 들었어요</Btn>}</>}
      {s === 'lift' && <Btn main onClick={() => go({ step: 'stairs' })}>계단 앞에 왔어요</Btn>}
      {(s === 'stairs' || s === 'cart') && <Btn main onClick={() => go({ step: 'done' })}>차에 닿았어요</Btn>}
      {up && <Btn onClick={() => go({ step: 'rest' })}>힘들어요</Btn>}
      {s === 'rest' && <><Btn onClick={() => go({ step: 'lift' })}>바꿔 서서 다시 들어요</Btn><Btn onClick={() => go({ step: 'cart' })}>바퀴 달린 대를 써요</Btn></>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 발인 보기</Btn>}
    </Page>
  );
}

/* ── 밤에 촛불과 향 보기 ── */

const FLAMES = ['왼쪽 초', '오른쪽 초', '향'];

/** 지킬 사람이 없으면 하나씩 끄고 전기 초로 바꾼다. */
export function NightCandle({ thumb = false, flames = FLAMES, least = 30 }: P & { /** 초 둘과 향 */ flames?: string[]; /** 꽃과 띄울 틈(cm) */ least?: number } = {}) {
  type V = { step: 'near' | 'ask' | 'watch' | 'put' | 'led' | 'smoke'; n: number };
  const start: V = { step: 'near', n: 0 }, all = flames.length;
  const desk = useDesk<V>(() => start, at<V>({ ask: { step: 'ask' }, watch: { step: 'watch' }, put: { step: 'put' }, last: { step: 'put', n: all - 1 }, led: { step: 'led', n: all }, smoke: { step: 'smoke' } })), { v, go } = desk, s = v.step;
  const near = s === 'near', fire = s === 'smoke';
  const say = { near: '꽃이 초에 너무 가까워요', ask: '밤새 깨어 있을 사람이 있나요?', watch: '곁에 앉아서 지켜요', put: `${flames[v.n]}부터 꺼요`, led: '전기 초로 바꿔 켰어요', smoke: '크게 알리고 모두 나가요' }[s];
  const sub = { near: `${least}cm는 띄워요`, ask: '졸릴 것 같으면 없다고 해도 돼요', watch: '잠깐 비울 때도 끄고 가요', put: '심지에 붉은 것이 안 남았는지 봐요', led: '아침에 깨어서 다시 켜도 된다고 가족에게 말해요', smoke: '영정이나 물건을 챙기러 가지 않아요. 나가서 119에 전화해요' }[s];
  const lit = (i: number) => !fire && i >= v.n && s !== 'led', fx = near ? 92 : 30;
  const flame = (x: number, y: number, i: number) => lit(i) ? <D k="go" w={4} d={`M${x} ${y - 30}Q${x + 14} ${y - 12} ${x} ${y - 4}Q${x - 14} ${y - 12} ${x} ${y - 30}Z`} /> : s === 'led' ? <Dot x={x} y={y - 14} r={9} k="full" /> : fire ? null : <Dot x={x} y={y - 14} r={9} k="soft" dash />;
  return (
    <Page desk={desk} thumb={thumb} more={{ ask: '꽃을 옮긴 다음', watch: '지키는 사람이 있음', put: '끄는 중', last: '마지막 향', led: '전기 초', smoke: '연기' }} off="끈 기록은 기기에 남아 있어요." over={`켜진 불 ${fire ? '모름' : `${s === 'led' ? 0 : all - v.n}개`}`} say={say} sub={sub} big={fire || near} h={206}
      label={`빈소의 제단. ${flames.map((f, i) => `${f} ${lit(i) ? '켜짐' : fire ? '모름' : '꺼짐'}`).join(', ')}`}
      pic={<>
        <D k="body" d="M20 150H380V200H20Z" /><D k="sheet" d={box(158, 14, 84, 100)} /><D w={6} d="M158 40L184 14M242 40L216 14" />
        {[140, 260].map((x, i) => <g key={x}><D k={s === 'put' && v.n === i ? 'sel' : 'sheet'} w={s === 'put' && v.n === i ? 6 : 4} d={`M${x - 10} 150V94H${x + 10}V150Z`} />{flame(x, 90, i)}</g>)}
        <D k={s === 'put' && v.n === 2 ? 'sel' : 'ink'} w={s === 'put' && v.n === 2 ? 6 : 4} d="M176 130H224L216 150H184Z" /><D w={4} d="M200 130V118" />{s === 'led' || !lit(2) ? null : <Dot x={200} y={122} r={4} k="full" />}
        {[[0, 0], [22, -14], [14, 14]].map(([a, b], i) => <g key={i}><D w={4} d={`M${fx + a} ${122 + b}V150`} /><Dot x={fx + a} y={118 + b} r={11} k={near ? 'off' : 'full'} w={near ? 5 : 3} /></g>)}
        {near && <D k="bad" w={6} d="M104 78H128M104 70V86M128 70V86" />}
        {fire && <D k="bad" w={8} d="M110 84Q90 62 110 42Q130 22 110 6M290 84Q270 62 290 42Q310 22 290 6M330 110Q312 88 330 68Q348 48 330 28" />}
      </>}>
      {near && <Btn main onClick={() => go({ step: 'ask' })}>꽃을 옮겼어요</Btn>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'watch' })}>있어요</Btn><Btn onClick={() => go({ step: 'put' })}>없어요</Btn></>}
      {s === 'watch' && <Btn onClick={() => go({ step: 'put' })}>이제 자리를 비워요</Btn>}
      {s === 'put' && <Btn main onClick={() => go(v.n + 1 < all ? { n: v.n + 1 } : { step: 'led', n: all })}>껐어요</Btn>}
      {!fire && <Btn onClick={() => go({ step: 'smoke' })}>연기가 나요</Btn>}
      {(s === 'led' || fire) && <Btn onClick={() => go(start)}>다른 빈소 보기</Btn>}
    </Page>
  );
}

/* ── 값 먼저 보고 고르기 ── */

const GOODS: [name: string, low: number, high: number][] = [['수의', 15, 40], ['관', 30, 80], ['꽃 장식', 20, 60]];

/** 가져온 것과 안 하기를 같은 크기로 둔다. 처음 말한 값을 넘으면 먼저 알린다. */
export function PriceAsk({ thumb = false, goods = GOODS, told = 90 }: P & { /** 물건 셋과 값 둘(만원) */ goods?: typeof GOODS; /** 처음 말한 값(만원) */ told?: number } = {}) {
  /** 고른 것. 1과 2는 값의 자리, 3은 가져온 것, 4는 안 하기 */
  type V = { step: 'pick' | 'over' | 'later' | 'done'; got: number[] };
  const start: V = { step: 'pick', got: [] }, all = goods.length;
  const desk = useDesk<V>(() => start, at<V>({ mid: { got: [1, 2] }, own: { got: [3] }, over: { step: 'over', got: [2, 2, 1] }, later: { step: 'later', got: [1] }, done: { step: 'done', got: [1, 1, 4] } })), { v, go } = desk, s = v.step;
  const cost = (n: number) => (v.got[n] === 1 ? goods[n][1] : v.got[n] === 2 ? goods[n][2] : 0), sum = goods.reduce((a, _, n) => a + cost(n), 0), i = v.got.length, it = goods[i], over = sum > told;
  const add = (g: number) => { const got = [...v.got, g], total = got.reduce((a, x, n) => a + (x === 1 ? goods[n][1] : x === 2 ? goods[n][2] : 0), 0); go({ got, step: got.length < all ? 'pick' : total > told ? 'over' : 'done' }); };
  const word = (n: number) => (n >= i ? (s === 'pick' && n === i ? '고르는 중' : '아직') : v.got[n] === 3 ? '가져온 것' : v.got[n] === 4 ? '안 하기' : `${cost(n)}만원`);
  const say = { pick: it ? `${it[0]}, 어떻게 할까요?` : '', over: `처음 말한 값보다 ${sum - told}만원 많아요`, later: '정한 것만 적어 뒀어요', done: `모두 ${sum}만원이에요` }[s];
  const sub = { pick: over ? '벌써 처음 말한 값을 넘었어요. 안 하셔도 돼요' : '값표에 적힌 값이에요. 안 하셔도 돼요', over: `값이 큰 것: ${goods.filter((_, n) => v.got[n] === 2).map(([n]) => n).join(', ')}. 정하기 전에 가족과 함께 봐요`, later: '쉬고 나서 이어 하셔도 돼요', done: '값을 적은 종이를 가족에게 드려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ mid: '고르는 중', own: '가져온 것 쓰기', over: '처음 값보다 많음', later: '나중에', done: '정함' }} off="값은 마지막으로 받은 값표예요." over={s === 'pick' ? `${all}가지 가운데 ${i + 1}번째` : '장례 물건'} say={say} sub={sub} big={s === 'over'} h={206}
      label={`${goods.map(([name], n) => `${name} ${word(n)}`).join(', ')}. 모두 ${sum}만원, 처음 말한 값 ${told}만원`}
      pic={<>
        {goods.map(([name], n) => { const y = 10 + n * 44, me = s === 'pick' && n === i, big = s === 'over' && v.got[n] === 2, none = v.got[n] === 4; return <g key={name}><D k={me ? 'sel' : big ? 'off' : n < i && !none ? 'body' : 'soft'} dash={none || (n >= i && !me)} w={me || big ? 6 : 3} d={box(14, y, 372, 36)} /><T x={30} y={y + 18} left>{name}</T><T x={200} y={y + 18}>{word(n)}</T>{cost(n) > 0 && <D k={big ? 'bad' : 'go'} w={12} d={`M270 ${y + 18}H${r1(270 + cost(n) * 1.25)}`} />}</g>; })}
        <T x={30} y={166} left>모두</T><D k="soft" w={6} d="M110 166H370" />{sum > 0 && <D k={over ? 'bad' : 'go'} w={14} d={`M110 166H${r1(110 + Math.min(180, sum) * 1.44)}`} />}<D w={5} d={`M${r1(110 + told * 1.44)} 150V182`} /><T x={r1(110 + told * 1.44)} y={196}>{`처음 말한 값 ${told}만원`}</T>
      </>}>
      {s === 'pick' && it && <><Btn onClick={() => add(1)}>{`${it[1]}만원짜리`}</Btn><Btn onClick={() => add(2)}>{`${it[2]}만원짜리`}</Btn><Btn onClick={() => add(3)}>가져온 것 쓰기</Btn><Btn onClick={() => add(4)}>안 하기</Btn><Btn onClick={() => go({ step: 'later' })}>나중에 정하기</Btn></>}
      {s === 'over' && <><Btn onClick={() => go({ step: 'done' })}>가족이 봤어요</Btn><Btn onClick={() => go(start)}>다시 고르기</Btn></>}
      {s === 'later' && <Btn main onClick={() => go({ step: 'pick' })}>이어서 고르기</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

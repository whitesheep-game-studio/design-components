import { Chips, type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Bar } from './WallFloor';

/*
 * 스키장 여덟 종(WSDS 1.85.0). 일하는 분이 장갑을 끼고 눈을 맞으며 본다.
 * 안 본 곳과 안 센 사람은 비워 둔다. 사람이 걸린 일은 까닭을 묻기 전에 먼저 세운다.
 * 키·시간·온도와 바인딩 표는 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 서 있는 사람. 발이 (x, y)다. */
export const Guy = ({ x, y, k = 'sel' }: { x: number; y: number; k?: K }) => <><Dot x={x} y={y - 62} r={12} k={k} w={5} /><D k={k} w={5} d={`M${x - 14} ${y - 46}H${x + 14}L${x + 10} ${y}H${x - 10}Z`} /></>;
/** 누운 사람. 머리가 왼쪽이고 가운데가 (x, y)다. */
export const Lie = ({ x, y, k = 'off' }: { x: number; y: number; k?: K }) => <><Dot x={x - 52} y={y} r={14} k={k} w={5} /><D k={k} w={5} d={`M${x - 32} ${y - 14}H${x + 54}V${y + 14}H${x - 32}Z`} /></>;
/** 줄에 매달린 의자. 줄에 거는 곳이 (x, y)다. */
const Chair = ({ x, y, k = 'body' }: { x: number; y: number; k?: K }) => <><D w={5} d={`M${x} ${y}V${y + 40}`} /><D k={k} w={5} d={`M${x - 26} ${y + 40}H${x + 26}V${y + 74}H${x - 26}Z`} /></>;
export const Done = ({ x, y }: { x: number; y: number }) => <D k="go" w={12} d={`M${x} ${y}L${x + 30} ${y + 30}L${x + 84} ${y - 30}`} />;
export const Cross = ({ x, y, r = 32 }: { x: number; y: number; r?: number }) => <D k="bad" w={10} d={`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`} />;
/** 병원 표시 */
const Clinic = ({ x, y }: { x: number; y: number }) => <><D k="sheet" d={phone(x, y, 90, 90, 10)} /><D k="go" w={14} d={`M${x + 45} ${y + 20}V${y + 70}M${x + 20} ${y + 45}H${x + 70}`} /></>;
/** 전화하는 곳의 번호 */
export const Ring = ({ x, y, no }: { x: number; y: number; no: string }) => <><D k="off" w={6} d={phone(x, y, 66, 120, 12)} /><T x={x + 33} y={y + 60}>{no}</T></>;

/* ── 슬로프 열기 전에 보기 ── */

type Look = { name: string; ask: string };
const LOOKS: Look[] = [{ name: '눈', ask: '눈이 골고루 덮였나요?' }, { name: '그물', ask: '그물과 매트가 제자리인가요?' }, { name: '호스', ask: '제설기 호스를 치웠나요?' }, { name: '정설차', ask: '정설차가 내려왔나요?' }];

/** 넷을 모두 본 다음에만 연다. 고친 것은 다시 보고, 날씨로 닫으면 처음부터 본다. */
export function SlopeOpen({ thumb = false, looks = LOOKS }: P & { /** 넷까지 */ looks?: Look[] } = {}) {
  type S = 'ok' | 'bad' | null; type V = { step: 'look' | 'open' | 'shut'; who: S[] };
  const all = (...x: S[]) => looks.map((_, i) => x[i] ?? null), full = all('ok', 'ok', 'ok', 'ok');
  const start: V = { step: 'look', who: all() };
  const desk = useDesk<V>(() => start, at<V>({ some: { who: all('ok', 'bad') }, fix: { who: all('ok', 'bad', 'ok', 'ok') }, ready: { who: full }, open: { step: 'open', who: full }, shut: { step: 'shut', who: all() } })), { v, go } = desk, s = v.step;
  const i = v.who.indexOf(null), no = v.who.filter((x) => x === 'bad').length, left = v.who.filter((x) => x === null).length, look = s === 'look', fix = look && i < 0 && no > 0, bad = s === 'shut' || fix;
  const mark = (x: S) => { const who = v.who.map((o, k) => (k === i ? x : o)); go({ who }); };
  const say = { look: i >= 0 ? looks[i].ask : fix ? '줄로 막아 둬요' : '이제 열어요', open: '손님이 타고 있어요', shut: '들어가는 데를 막아요' }[s];
  const sub = { look: i >= 0 ? `안 본 것이 ${left}가지 남았어요${no ? `. 고칠 것 ${no}가지` : ''}` : fix ? `고칠 것이 ${no}가지예요. 고치면 다시 봐요` : '막아 둔 줄을 걷어요', open: '날씨가 바뀌면 바로 막아요', shut: '남은 손님을 아래까지 내려보내요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', fix: '고칠 것 있음', ready: '다 봄', open: '열림', shut: '날씨로 닫음' }} off="본 것은 이 기기에 남아 있어요." over="슬로프" say={say} sub={sub} big={bad} h={196}
      label={s === 'shut' ? '날씨가 나빠져 슬로프를 막음' : `슬로프 ${s === 'open' ? '열림' : '막아 둠'}. ${looks.map((x, k) => `${x.name} ${v.who[k] === 'ok' ? '괜찮음' : v.who[k] === 'bad' ? '고칠 것 있음' : '안 봄'}`).join(', ')}`}
      pic={<><D k="body" w={5} d="M10 30L410 118V190H10Z" />
        {s === 'shut' ? <><D k="bad" w={8} d="M150 46V122M270 72V148M150 74L270 100" /><D k="soft" w={6} d="M20 14H110M56 2H170M220 30H320M276 46H396" /></> : looks.map((x, k) => { const X = 58 + k * 100, Y = 82 + k * 14, w = v.who[k], me = look && k === i; return <g key={x.name}>
          <Dot x={X} y={Y} r={24} k={w === 'bad' ? 'off' : w ? 'sel' : me ? 'sheet' : 'soft'} dash={!w} w={me ? 7 : 5} />
          {w === 'ok' && <D k="go" w={7} d={`M${X - 12} ${Y}L${X - 2} ${Y + 10}L${X + 14} ${Y - 10}`} />}{w === 'bad' && <D k="bad" w={7} d={`M${X - 9} ${Y - 9}L${X + 9} ${Y + 9}M${X + 9} ${Y - 9}L${X - 9} ${Y + 9}`} />}
          <T x={X} y={Y + 46}>{x.name}</T></g>; })}</>}>
      {look && i >= 0 && <><Btn onClick={() => mark('ok')}>네, 괜찮아요</Btn><Btn onClick={() => mark('bad')}>고칠 것이 있어요</Btn></>}
      {fix && <Btn main onClick={() => go({ who: v.who.map((x) => (x === 'bad' ? null : x)) })}>고쳤어요, 다시 보기</Btn>}
      {look && i < 0 && !no && <Btn main onClick={() => go({ step: 'open' })}>슬로프를 열었어요</Btn>}
      {s === 'open' && <Btn main onClick={() => go({ step: 'shut', who: all() })}>안개나 바람이 세졌어요</Btn>}
      {s === 'shut' && <Btn main onClick={() => go(start)}>막고 모두 내려왔어요</Btn>}
      {look && left < looks.length && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 아이 리프트 태우기 ── */

const SEAT = ['등을 등받이에 붙였어요', '폴을 깔고 앉지 않았어요', '안전바를 내렸어요'];

/** 키를 재기 전에는 태우지 않는다. 제대로 못 앉았으면 밀어 올리지 않고 바로 세운다. */
export function KidRide({ thumb = false, limit = 130, checks = SEAT }: P & { /** 어른이 옆에 앉는 키(cm) */ limit?: number; checks?: string[] } = {}) {
  type V = { step: 'tall' | 'adult' | 'none' | 'seat' | 'gone' | 'stop'; cm: number | null; pair: boolean; on: string[] };
  const start: V = { step: 'tall', cm: null, pair: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ small: { cm: 110 }, adult: { step: 'adult', cm: 110 }, none: { step: 'none', cm: 110 }, seat: { step: 'seat', cm: 110, pair: true, on: checks.slice(0, 1) }, gone: { step: 'gone', cm: 110, pair: true, on: checks }, stop: { step: 'stop', cm: 110, pair: true } })), { v, go } = desk, s = v.step;
  const small = v.cm !== null && v.cm < limit, left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'stop' || s === 'none', ride = s === 'seat' || s === 'gone' || s === 'stop';
  const say = { tall: v.cm === null ? '아이의 키를 재요' : small ? '어른이 옆에 앉아야 해요' : '혼자 탈 수 있는 키예요', adult: '옆에 앉을 어른이 있나요?', none: '태우지 않아요', seat: left ? '앉은 모습을 봐요' : '이제 보내요', gone: '내릴 때까지 지켜봐요', stop: '리프트를 바로 세워요' }[s];
  const sub = { tall: v.cm === null ? '부츠를 신은 채 눈 위에 서서 재요' : `정한 키는 ${limit}cm예요`, adult: '아이를 가운데나 안쪽에 앉혀요', none: '어른이 올 때까지 옆에서 기다려요', seat: left ? `볼 것이 ${left}가지 남았어요` : '위에 아이가 간다고 알려요', gone: '위에서 내려 줄 사람이 있는지 들어요', stop: '이미 높으면 아래에 매트를 대고 구조요원을 불러요' }[s];
  const top = v.cm === null ? 0 : Math.round(176 - v.cm * 0.9), line = Math.round(176 - limit * 0.9);
  return (
    <Page desk={desk} thumb={thumb} more={{ small: '키가 작음', adult: '어른 묻기', none: '어른 없음', seat: '앉는 중', gone: '보냄', stop: '못 앉음' }} off="잰 키는 이 기기에 남아 있어요." over="리프트 타는 곳" say={say} sub={sub} big={bad} h={196}
      label={ride ? `아이${v.pair ? '와 어른' : ' 혼자'} 의자에 앉음. ${s === 'stop' ? '제대로 못 앉아 리프트를 세움' : `본 것 ${checks.length - left}가지, 남은 것 ${left}가지`}` : `아이의 키 ${v.cm === null ? '안 잼' : `${v.cm}cm`}. 정한 키 ${limit}cm${s === 'none' ? '. 어른이 없어 태우지 않음' : ''}`}
      pic={ride ? <>
        <D w={7} d="M10 14H410" /><D w={6} d="M150 14V64" /><D k="body" w={5} d="M60 64H240V156H60Z" /><D k={s === 'stop' ? 'bad' : v.on.includes(checks[2]) ? 'go' : 'soft'} dash={s !== 'stop' && !v.on.includes(checks[2])} w={7} d="M50 124H250" />
        {v.pair && <><Dot x={196} y={82} r={15} k="sheet" w={5} /><D k="sheet" w={5} d="M176 100H216V150H176Z" /></>}<Dot x={110} y={s === 'stop' ? 118 : 96} r={12} k={s === 'stop' ? 'off' : 'sel'} w={5} /><D k={s === 'stop' ? 'off' : 'sel'} w={5} d={s === 'stop' ? 'M96 134H124V184H96Z' : 'M96 110H124V150H96Z'} />
        {s === 'stop' ? <Cross x={340} y={104} /> : checks.map((c, k) => <D key={c} k={v.on.includes(c) ? 'go' : 'soft'} w={8} dash={!v.on.includes(c)} d={v.on.includes(c) ? `M300 ${66 + k * 48}L316 ${80 + k * 48}L346 ${48 + k * 48}` : `M300 ${66 + k * 48}H346`} />)}
      </> : <>
        <D w={6} d="M40 176H400M90 16V176" /><D k="bad" w={6} d={`M78 ${line}H300`} /><T x={352} y={line}>{`${limit}cm`}</T>
        {v.cm === null ? <><D k="soft" dash w={5} d="M150 80H200V172H150Z" /><T x={260} y={120}>안 잼</T></> : <><Dot x={175} y={top + 16} r={16} k={s === 'none' ? 'off' : 'sel'} w={5} /><D k={s === 'none' ? 'off' : 'sel'} w={5} d={`M157 ${top + 36}H193V172H157Z`} /><T x={260} y={130}>{`${v.cm}cm`}</T></>}
        {s === 'adult' && <D k="soft" dash w={5} d="M300 90H350V172H300Z" />}{s === 'none' && <Cross x={330} y={130} r={26} />}
      </>}>
      {s === 'tall' && <><Reading name="아이의 키" n={v.cm} base={120} min={80} max={180} step={5} unit="cm" thumb={thumb} onSet={(cm) => go({ cm }, false)} /><Btn main off={v.cm === null} onClick={() => go({ step: small ? 'adult' : 'seat' })}>키를 쟀어요</Btn></>}
      {s === 'adult' && <><Btn onClick={() => go({ step: 'seat', pair: true, on: [] })}>어른이 옆에 앉아요</Btn><Btn onClick={() => go({ step: 'none' })}>어른이 없어요</Btn></>}
      {s === 'none' && <Btn main onClick={() => go({ step: 'seat', pair: true, on: [] })}>어른이 왔어요</Btn>}
      {s === 'seat' && <><Ticks legend="보내기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'gone' })}>보냈어요</Btn></>}
      {(s === 'seat' || s === 'gone') && <Btn onClick={() => go({ step: 'stop', on: [] })}>제대로 못 앉았어요</Btn>}
      {s === 'stop' && <Btn main onClick={() => go({ step: 'seat', on: [] })}>세우고 내려왔어요</Btn>}
      {s !== 'stop' && s !== 'tall' && <Btn onClick={() => go(start)}>다른 아이 보기</Btn>}
    </Page>
  );
}

/* ── 리프트에서 넘어졌을 때 ── */

const BOTH = ['아래에서 답했어요', '위에서 답했어요'];

/** 세우는 일이 맨 먼저다. 비켜난 다음 위아래가 모두 답해야 다시 움직인다. */
export function LiftStop({ thumb = false, checks = BOTH }: P & { checks?: string[] } = {}) {
  type V = { step: 'press' | 'ask' | 'hang' | 'hurt' | 'both' | 'run'; on: string[] };
  const start: V = { step: 'press', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ask: { step: 'ask' }, hang: { step: 'hang' }, hurt: { step: 'hurt' }, both: { step: 'both', on: checks.slice(0, 1) }, run: { step: 'run', on: checks } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'press' || s === 'hang' || s === 'hurt';
  const say = { press: '먼저 리프트를 세워요', ask: '넘어진 분이 어떤가요?', hang: '잡아당기지 않아요', hurt: '움직이지 않게 해요', both: left ? '위와 아래에 물어요' : '이제 움직여요', run: '천천히 다시 움직여요' }[s];
  const sub = { press: '까닭은 세운 다음에 물어요', ask: '다음 의자에 탄 분께도 기다리라고 해요', hang: '아래에 매트를 깔고 구조요원을 불러요', hurt: '구조요원이 올 때까지 리프트를 세워 둬요', both: left ? `답을 ${left}곳에서 더 들어야 해요` : '멀리까지 비었는지 한 번 더 봐요', run: '또 넘어지면 바로 세워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ask: '세움', hang: '매달림', hurt: '다침', both: '위아래에 묻기', run: '움직임' }} off="무전이 안 되면 손짓과 소리로 알려요." over="리프트 타는 곳" say={say} sub={sub} big={bad} h={196}
      label={`리프트 ${s === 'press' ? '돌고 있음' : s === 'run' ? '다시 움직임' : '멈춤'}. ${{ press: '넘어진 사람이 있음', ask: '넘어진 사람이 있음', hang: '의자에 매달린 사람이 있음', hurt: '다친 사람이 있음', both: `비켜남. 답한 곳 ${checks.length - left}곳, 남은 곳 ${left}곳`, run: '타는 곳이 비었음' }[s]}`}
      pic={<><D w={7} d="M10 20H410" /><D w={6} d="M10 184H410" /><Chair x={90} y={20} /><Chair x={s === 'hang' ? 250 : 330} y={20} k={s === 'hang' ? 'off' : 'body'} />
        {s === 'press' && <D k="bad" w={8} d="M150 20H214M196 4L214 20L196 36" />}{s === 'run' && <D k="go" w={8} d="M150 20H214M196 4L214 20L196 36" />}
        {(s === 'press' || s === 'ask' || s === 'hurt') && <Lie x={210} y={164} k={s === 'ask' ? 'sheet' : 'off'} />}
        {s === 'hang' && <><Dot x={250} y={110} r={12} k="off" w={5} /><D k="off" w={5} d="M238 124H262V158H238Z" /><D k="sel" w={5} d={box(190, 168, 120, 14)} /></>}
        {(s === 'both' || s === 'run') && checks.map((c, k) => { const X = 130 + k * 120, ok = v.on.includes(c); return <g key={c}><D k={ok ? 'sel' : 'soft'} dash={!ok} w={5} d={phone(X, 116, 96, 50, 10)} /><T x={X + (ok ? 32 : 48)} y={141}>{k ? '위' : '아래'}</T>{ok && <D k="go" w={7} d={`M${X + 60} 141L${X + 68} 150L${X + 82} 132`} />}</g>; })}
        {s === 'hurt' && <D k="bad" w={8} d="M330 128V160M330 172V174" />}</>}>
      {s === 'press' && <Btn main onClick={() => go({ step: 'ask' })}>리프트를 세웠어요</Btn>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'both', on: [] })}>비켜났어요</Btn><Btn onClick={() => go({ step: 'hang' })}>의자에 매달려 있어요</Btn><Btn onClick={() => go({ step: 'hurt' })}>다쳤거나 못 일어나요</Btn></>}
      {s === 'hang' && <Btn main onClick={() => go({ step: 'ask' })}>내려왔어요</Btn>}
      {s === 'hurt' && <Btn main onClick={() => go({ step: 'both', on: [] })}>구조요원이 옮겼어요</Btn>}
      {s === 'both' && <><Ticks legend="움직여도 되는지" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'run' })}>다시 움직였어요</Btn><Btn onClick={() => go({ step: 'ask', on: [] })}>아직 사람이 있어요</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'ask', on: [] })}>또 넘어져서 세웠어요</Btn><Btn onClick={() => go(start)}>처음부터 보기</Btn></>}
    </Page>
  );
}

/* ── 멈춘 리프트 ── */

/** 까닭보다 알리는 말이 먼저다. 정한 시간이 되면 고치는 중이어도 줄로 내린다. */
export function LiftStuck({ thumb = false, most = 20 }: P & { /** 줄로 내리기 시작하는 시간(분) */ most?: number } = {}) {
  type V = { step: 'tell' | 'wait' | 'rope' | 'low' | 'done' | 'go' | 'jump'; told: boolean; /** 줄로 내리기 시작했다고 눌렀다 */ begun: boolean; /** 기다리지 않고 내린다 */ rush: boolean; m: number; n: number | null; d: number };
  const start: V = { step: 'tell', told: false, begun: false, rush: false, m: 0, n: null, d: 0 };
  const desk = useDesk<V>(() => start, at<V>({ wait: { step: 'wait', told: true, m: 10, n: 12 }, late: { step: 'rope', told: true, m: most }, count: { step: 'low', told: true, begun: true, m: most }, low: { step: 'low', told: true, begun: true, m: most + 10, n: 12, d: 5 }, done: { step: 'done', told: true, begun: true, m: most + 40, n: 12, d: 12 }, run: { step: 'go', told: true, m: 10, n: 12 }, jump: { step: 'jump', told: true, m: 10, n: 12 } })), { v, go } = desk, s = v.step;
  const left = v.n === null ? null : v.n - v.d, bad = s === 'jump' || s === 'low' || s === 'rope';
  const say = { tell: '손님께 먼저 알려요', wait: `${most - v.m}분 뒤에는 줄로 내려요`, rope: '이제 줄로 내려요', low: left === null ? '몇 분이 탔는지 세요' : left ? `${left}분이 아직 위에 계세요` : '의자를 끝까지 다시 봐요', done: '모두 내려왔어요', go: '한 분씩 내려 드려요', jump: '뛰어내리지 말라고 외쳐요' }[s];
  const sub = { tell: '“앉아 계세요. 안전바를 내리고 뛰어내리지 마세요”', wait: '언제 움직일지 모르면 모른다고 말해요', rope: '구조대를 부르고, 곧 고쳐진다고 해도 기다리지 않아요', low: '곧 고쳐진다고 해도 멈추지 않아요. 아이와 추워하는 분부터예요', done: '손발이 언 분이 있는지 여쭤요', go: '손발이 언 분이 있는지 여쭤요', jump: '그 의자 아래에 사람을 세우고 거기부터 내려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ wait: '기다리는 중', late: '시간이 됨', count: '세는 중', low: '내리는 중', done: '다 내려옴', run: '다시 움직임', jump: '뛰어내리려 함' }} off="센 것은 이 기기에 남아 있어요. 무전으로 알려요." over="멈춘 리프트" say={say} sub={sub} big={bad} h={196}
      label={`멈춘 지 ${v.m}분, 정한 시간 ${most}분. 탄 사람 ${v.n === null ? '안 셈' : `${v.n}명, 내려온 사람 ${v.d}명`}${s === 'jump' ? '. 뛰어내리려는 사람이 있음' : ''}`}
      pic={<><D w={7} d="M10 26L410 6" /><Chair x={70} y={23} /><Chair x={170} y={18} k={s === 'jump' ? 'off' : 'body'} /><Chair x={270} y={13} />
        {s === 'jump' ? <><Dot x={170} y={104} r={12} k="off" w={5} /><D k="bad" w={7} d="M170 122V164M154 148L170 164L186 148" /></> : (s === 'low' || s === 'done') && <D k="go" w={6} d="M170 92V170M156 156L170 170L184 156" />}
        <T x={362} y={54}>{v.n === null ? '안 셈' : `${v.d} / ${v.n}명`}</T><D w={5} d="M10 184H226" />
        <Bar x={250} end={400} y={140} part={v.m / most} k={v.m >= most ? 'bad' : 'go'} /><D w={6} d="M400 124V156" /><T x={326} y={108}>{`${v.m} / ${most}분`}</T></>}>
      {s === 'tell' && <Btn main onClick={() => go({ step: v.rush || v.m >= most ? 'rope' : 'wait', told: true })}>방송으로 알렸어요</Btn>}
      {(s === 'wait' || s === 'rope' || s === 'low') && <Reading name="타고 있는 분" n={v.n} base={10} min={v.d} max={60} step={1} unit="명" thumb={thumb} none="안 셈" onSet={(n) => go({ n }, false)} />}
      {s === 'wait' && <><Count name="멈춘 시간" n={v.m} max={120} step={5} unit="분" thumb={thumb} onSet={(m) => go(m >= most ? { m, step: 'rope' } : { m }, m >= most)} /><Btn onClick={() => go({ step: 'go' })}>다시 움직여요</Btn></>}
      {s === 'rope' && <Btn main onClick={() => go({ step: 'low', begun: true })}>줄로 내리기 시작했어요</Btn>}
      {s === 'low' && v.n !== null && <Count name="내려온 분" n={v.d} max={v.n} unit="명" thumb={thumb} onSet={(d) => go({ d }, false)} />}
      {s === 'low' && <Btn main off={left !== 0} onClick={() => go({ step: 'done' })}>빈 의자만 남았어요</Btn>}
      {(s === 'tell' || s === 'wait' || s === 'rope' || s === 'low') && <Btn onClick={() => go({ step: 'jump' })}>뛰어내리려는 분이 있어요</Btn>}
      {s === 'jump' && <Btn main onClick={() => go({ step: !v.told ? 'tell' : v.begun ? 'low' : 'rope', rush: true })}>다시 앉으셨어요</Btn>}
      {(s === 'done' || s === 'go') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 바인딩 맞추기 ── */

type Row = { /** 이 몸무게까지(kg) */ to: number; /** 부츠 길이 세 칸의 값 */ z: [number, number, number] };
const CHART: Row[] = [{ to: 20, z: [1.5, 1, 1] }, { to: 30, z: [2, 1.5, 1.5] }, { to: 40, z: [2.5, 2.5, 2] }, { to: 50, z: [3.5, 3, 2.5] }, { to: 60, z: [4.5, 4, 3.5] }, { to: 70, z: [5.5, 5, 4.5] }, { to: 80, z: [6.5, 6, 5.5] }, { to: 95, z: [7.5, 7, 6.5] }];
const AGES = ['10세 미만', '10세부터 49세', '50세 이상'];
const FOUR = ['왼쪽 앞', '왼쪽 뒤', '오른쪽 앞', '오른쪽 뒤'];
/** 표에서 값을 찾는다. 어리거나 나이가 많으면 한 줄 낮춘다. 표에 없으면 null 이다. */
const zOf = (rows: Row[], kg: number, mm: number, age: number) => { const r = rows.findIndex((x) => kg <= x.to), i = r < 0 ? r : r - (age === 1 ? 0 : 1); return i < 0 ? null : rows[i].z[mm <= 270 ? 0 : mm <= 310 ? 1 : 2]; };

/** 셋을 다 알기 전에는 값을 보이지 않는다. 더 세게 올리는 단추는 두지 않는다. */
export function BindingSet({ thumb = false, chart = CHART }: P & { chart?: Row[] } = {}) {
  type V = { step: 'ask' | 'set' | 'gave' | 'back'; kg: number | null; mm: number | null; age: number; on: string[] };
  const start: V = { step: 'ask', kg: null, mm: null, age: -1, on: [] }, known: Partial<V> = { kg: 60, mm: 290, age: 1 };
  const desk = useDesk<V>(() => start, at<V>({ some: { kg: 60 }, none: { kg: 110, mm: 290, age: 1 }, value: known, set: { ...known, step: 'set', on: FOUR.slice(0, 2) }, gave: { ...known, step: 'gave', on: FOUR }, back: { ...known, step: 'back' } })), { v, go } = desk, s = v.step;
  const left = [v.kg === null, v.mm === null, v.age < 0].filter(Boolean).length, z = v.kg !== null && v.mm !== null && v.age >= 0 ? zOf(chart, v.kg, v.mm, v.age) : null, out = !left && z === null, rest = FOUR.filter((c) => !v.on.includes(c)).length, bad = s === 'back' || (s === 'ask' && out);
  const say = { ask: left ? '몸무게와 부츠와 나이를 물어요' : out ? '이 표로는 맞출 수 없어요' : `네 곳을 ${z}에 맞춰요`, set: rest ? `네 곳을 ${z}에 맞춰요` : '이제 스키를 드려요', gave: '이상하면 바로 오시라고 해요', back: '그 스키는 더 타지 않아요' }[s];
  const sub = { ask: left ? `모르는 것이 ${left}가지 남았어요` : out ? '짐작하지 않고 바인딩 회사의 표를 찾아요' : '친구의 값을 따라 하지 않아요', set: rest ? `맞출 곳이 ${rest}곳 남았어요` : '부츠 바닥의 눈을 털고 신게 해요', gave: '더 세게 해 달라고 하셔도 올리지 않아요', back: '바인딩을 고치는 분께 넘기고 새 스키로 다시 재요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '묻는 중', none: '표에 없음', value: '값을 찾음', set: '맞추는 중', gave: '드림', back: '되돌아옴' }} off="적은 것은 이 기기에 남아 있어요." over="빌려드릴 스키" say={say} sub={sub} big={bad} h={196}
      label={`몸무게 ${v.kg === null ? '안 잼' : `${v.kg}kg`}, 부츠 ${v.mm === null ? '안 잼' : `${v.mm}mm`}, 나이 ${v.age < 0 ? '안 물음' : AGES[v.age]}. 맞출 값 ${z === null ? '없음' : z}. ${s === 'back' ? '풀리는 것이 이상해 되돌아온 스키' : `맞춘 곳 ${v.on.length}곳`}`}
      pic={<>{[0, 1].map((r) => <D key={r} k={s === 'back' ? 'off' : 'body'} w={5} d={`M20 ${44 + r * 90}H370Q400 ${44 + r * 90} 408 ${24 + r * 90}V${48 + r * 90}Q400 ${64 + r * 90} 370 ${64 + r * 90}H20Z`} />)}
        {FOUR.map((c, k) => { const X = k % 2 ? 76 : 236, Y = (k < 2 ? 0 : 90) + 16, ok = v.on.includes(c); return <g key={c}><D k={s === 'back' ? 'off' : ok ? 'sel' : 'sheet'} dash={!ok && s !== 'back'} w={5} d={phone(X, Y, 64, 58, 8)} /><T x={X + 32} y={Y + 29}>{z === null ? '?' : `${z}`}</T></g>; })}
        <T x={108} y={88}>뒤</T><T x={268} y={88}>앞</T>{s === 'back' && <Cross x={340} y={100} r={28} />}</>}>
      {s === 'ask' && <><Reading name="몸무게" n={v.kg} base={60} min={10} max={120} step={5} unit="kg" thumb={thumb} onSet={(kg) => go({ kg }, false)} /><Reading name="부츠 바닥 길이(mm)" n={v.mm} base={290} min={200} max={360} step={10} unit="" thumb={thumb} onSet={(mm) => go({ mm }, false)} /><Chips legend="나이" all={AGES} on={v.age < 0 ? [] : [AGES[v.age]]} onPick={(x) => go({ age: AGES.indexOf(x) }, false)} /><Btn main off={z === null} onClick={() => go({ step: 'set', on: [] })}>이 값으로 맞추기</Btn></>}
      {s === 'set' && <><Ticks legend="맞춘 곳" all={FOUR} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={rest > 0} onClick={() => go({ step: 'gave' })}>스키를 드렸어요</Btn><Btn onClick={() => go({ step: 'ask', on: [] })}>다시 재기</Btn></>}
      {s === 'gave' && <><Btn onClick={() => go({ step: 'back', on: [] })}>넘어졌는데 안 풀렸대요</Btn><Btn onClick={() => go({ step: 'back', on: [] })}>타다가 저절로 풀렸대요</Btn></>}
      {(s === 'gave' || s === 'back') && <Btn main={s === 'back'} onClick={() => go(start)}>{s === 'back' ? '새 스키로 처음부터 재기' : '다음 손님 보기'}</Btn>}
    </Page>
  );
}

/* ── 다친 분 썰매로 옮기기 ── */

const BELT = ['가슴 띠를 맸어요', '허리 띠를 맸어요', '다리 띠를 맸어요'];

/** 대답이 없다는 단추는 넘길 때까지 늘 둔다. 숨을 쉬면 백보드부터 다시 잇는다. */
export function SledDown({ thumb = false, checks = BELT, number = '119' }: P & { checks?: string[]; number?: string } = {}) {
  type V = { step: 'guard' | 'ask' | 'neck' | 'radio' | 'strap' | 'down' | 'hand' | 'silent' | 'press'; /** 위쪽을 막았는지 */ safe: boolean; /** 목을 다친 것으로 본다 */ neck: boolean; /** 백보드에 묶었는지 */ board: boolean; /** 대답이 없기 전에 하던 일 */ from: 'guard' | 'ask' | 'neck' | 'radio' | 'strap' | 'down'; on: string[] };
  const start: V = { step: 'guard', safe: false, neck: false, board: false, from: 'guard', on: [] }, hurt: Partial<V> = { safe: true, neck: true, board: true };
  const desk = useDesk<V>(() => start, at<V>({ ask: { step: 'ask', safe: true }, neck: { step: 'neck', safe: true, neck: true }, radio: { step: 'radio', ...hurt }, strap: { step: 'strap', ...hurt, on: checks.slice(0, 1) }, down: { step: 'down', ...hurt, on: checks }, hand: { step: 'hand', ...hurt, on: checks }, silent: { step: 'silent', safe: true, from: 'ask' }, press: { step: 'press', safe: true, from: 'ask' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'silent' || s === 'press' || s === 'neck', sled = s === 'strap' || s === 'down' || s === 'hand';
  /** 하던 차례로 돌아간다. 막지 않았으면 막기부터, 안 묶었으면 백보드부터다. */
  const back = () => go({ neck: true, step: !v.safe ? 'guard' : !v.board ? 'neck' : v.from });
  const say = { guard: '위쪽에 스키를 엇갈려 세워요', ask: '목이나 등이 아픈가요?', neck: '머리를 잡고 백보드에 묶어요', radio: '무전으로 알려요', strap: left ? '썰매의 띠를 매요' : '이제 내려가요', down: '가파르면 둘이 잡아요', hand: '구급대에 맡겼어요', silent: '숨을 쉬나요?', press: '가슴을 눌러요' }[s];
  const sub = { guard: '다른 손님이 덮치지 않게 두세 걸음 위에 세워요', ask: '손발이 저린지도 여쭤요. 일으켜 세우지 않아요', neck: '한 분은 내려갈 때까지 머리를 놓지 않아요', radio: '슬로프 이름, 다친 데, 구급차가 있어야 하는지 말해요', strap: left ? `맬 띠가 ${left}개 남았어요` : '담요로 덮고 머리가 위로 가게 해요', down: '가장자리로 가고 갈림길에서 늦춰요', hand: '몇 시에 어디서 다쳤는지 전해요', silent: '가슴이 오르내리는지 봐요', press: `${number}에 알리고 제세동기를 가져오게 해요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ask: '묻기', neck: '목을 다침', radio: '무전', strap: '띠 매기', down: '내려가기', hand: '맡김', silent: '대답 없음', press: '숨을 안 쉼' }} off="무전이 안 되면 자리를 옮겨 다시 불러요." over="슬로프에서 다친 분" say={say} sub={sub} big={bad} h={196}
      label={`${{ guard: '다친 사람이 누워 있음', ask: '다친 사람이 누워 있음', neck: '목을 다친 것으로 봄', radio: '무전으로 알리는 중', strap: `썰매에 태움. 맨 띠 ${checks.length - left}개, 남은 띠 ${left}개`, down: '썰매로 내려가는 중', hand: '구급대에 맡김', silent: '대답이 없음', press: '숨을 안 쉼. 가슴을 누르는 중' }[s]}. 위쪽 ${v.safe ? '막음' : '안 막음'}${v.board ? '. 백보드에 묶음' : ''}`}
      pic={<><D w={5} d={s === 'down' ? 'M10 60L410 186' : 'M10 176H410'} />
        {s === 'down' ? <><D k="body" w={5} d="M130 62L300 116V140L130 86Z" /><Dot x={150} y={66} r={13} k="sel" w={5} /><D k="sel" w={5} d="M170 62L262 92V112L170 82Z" /><Guy x={356} y={158} k="sheet" /><Guy x={72} y={80} k="sheet" /></> : <>
          <D k={v.safe ? 'go' : 'soft'} dash={!v.safe} w={8} d="M20 80L76 172M76 80L20 172" />
          {(v.board || s === 'neck') && !sled && <D k={v.board ? 'sel' : 'soft'} dash={!v.board} w={5} d={box(120, 158, 170, 12)} />}{sled && <D k="body" w={5} d="M118 138V168H296Q316 168 322 138" />}
          <Lie x={206} y={140} k={bad ? 'off' : 'sheet'} />{s === 'neck' && <D k="bad" w={7} d="M154 104V120M142 110L154 122L166 110" />}
          {sled && checks.map((c, k) => { const X = 186 + k * 30, ok = v.on.includes(c); return <D key={c} k={ok ? 'go' : 'soft'} dash={!ok} w={7} d={`M${X} 118V162`} />; })}
          {s === 'press' && <><Guy x={214} y={118} k="sheet" /><Ring x={340} y={40} no={number} /></>}{s === 'silent' && <T x={206} y={84}>?</T>}
          {s === 'radio' && <><D k="sheet" w={5} d={phone(330, 74, 52, 92, 8)} /><D w={6} d="M344 74V40" /><D k="go" w={6} d="M368 34Q384 44 368 56M386 22Q410 44 386 68" /></>}{s === 'hand' && <Done x={326} y={90} />}</>}</>}>
      {s === 'guard' && <Btn main onClick={() => go({ safe: true, step: v.neck ? (v.board ? v.from : 'neck') : 'ask' })}>위쪽을 막았어요</Btn>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'radio', neck: false })}>안 아프대요</Btn><Btn onClick={() => go({ step: 'neck', neck: true })}>아프거나 저리대요</Btn><Btn onClick={() => go({ step: 'neck', neck: true })}>잘 모르겠어요</Btn></>}
      {s === 'neck' && <Btn main onClick={() => go({ step: 'radio', board: true })}>백보드에 묶었어요</Btn>}
      {s === 'radio' && <Btn main onClick={() => go({ step: 'strap', on: [] })}>알렸어요</Btn>}
      {s === 'strap' && <><Ticks legend="내려가기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'down' })}>내려가기</Btn></>}
      {s === 'down' && <Btn main onClick={() => go({ step: 'hand' })}>구급대에 맡겼어요</Btn>}
      {s !== 'silent' && s !== 'press' && s !== 'hand' && <Btn onClick={() => go({ step: 'silent', from: s })}>대답이 없어요</Btn>}
      {s === 'silent' && <><Btn onClick={back}>숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'press' })}>안 쉬거나 모르겠어요</Btn></>}
      {s === 'press' && <><Btn onClick={back}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'hand' })}>구급대에 맡겼어요</Btn></>}
      {s === 'hand' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 언 손발 녹이기 ── */

/** 다시 얼 수 있는 밖에서는 녹이지 않는다. 물은 잰 다음에만 담근다. */
export function FrostNip({ thumb = false, low = 37, hot = 39, soak = 30, number = '119' }: P & { /** 담글 수 있는 물(도) */ low?: number; hot?: number; /** 담그는 시간(분) */ soak?: number; number?: string } = {}) {
  type V = { step: 'ask' | 'out' | 'look' | 'water' | 'soak' | 'feel' | 'done' | 'clinic' | 'call'; t: number | null; n: number };
  const start: V = { step: 'ask', t: null, n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ out: { step: 'out' }, look: { step: 'look' }, water: { step: 'water' }, hot: { step: 'water', t: 44 }, cool: { step: 'water', t: 33 }, fits: { step: 'water', t: 38 }, soak: { step: 'soak', t: 38, n: 10 }, feel: { step: 'feel', t: 38, n: soak }, done: { step: 'done', n: soak }, clinic: { step: 'clinic' }, call: { step: 'call' } })), { v, go } = desk, s = v.step;
  const over = v.t !== null && v.t > hot, cold = v.t !== null && v.t < low, bad = s === 'call' || (s === 'water' && over), px = (t: number) => Math.round(240 + (t - 30) * 7.8);
  const say = { ask: '지금 어디에 계세요?', out: '감싸서 안으로 가요', look: '살이 딱딱하거나 물집이 있나요?', water: v.t === null ? '물의 온도를 재요' : over ? '너무 뜨거워요' : cold ? '물이 미지근해요' : '이제 담가요', soak: `${soak - v.n}분 더 담가요`, feel: '빛깔과 느낌이 돌아왔나요?', done: '말려서 마른 것으로 감싸요', clinic: '감싸서 병원으로 가요', call: `${number}에 바로 전화해요` }[s];
  const sub = { ask: '젖은 장갑과 양말은 벗겨요', out: '밖에서 녹이면 다시 얼어 더 나빠져요', look: '눈으로 문지르거나 주무르지 않아요', water: v.t === null ? '느낌이 없어서 데는 줄 모를 수 있어요' : over ? `찬물을 섞어 ${hot}도 이하로 맞춰요` : cold ? `${low}도가 되게 더운물을 섞어요` : '난로나 손난로는 대지 않아요', soak: '녹으면서 아플 수 있어요. 물이 식으면 다시 재요', feel: '하얗거나 느낌이 없으면 병원에 가요', done: '오늘은 더 타지 않아요', clinic: '물집을 터뜨리지 않고 언 발로 걷지 않게 해요', call: '젖은 옷을 벗기고 담요로 온몸을 덮어요' }[s];
  const hand = s === 'ask' || s === 'out' || s === 'look' || s === 'done', wrap = s === 'out' || s === 'done';
  return (
    <Page desk={desk} thumb={thumb} more={{ out: '아직 밖', look: '살펴보기', water: '물 재기', hot: '뜨거움', cool: '미지근함', fits: '맞음', soak: '담그는 중', feel: '물어보기', done: '돌아옴', clinic: '병원', call: '말이 어눌함' }} off="센 시간은 이 기기에 남아 있어요." over="언 손발" say={say} sub={sub} big={bad} h={196}
      label={{ ask: '언 손', out: '언 손을 마른 것으로 감쌈. 아직 밖', look: '언 손을 살펴봄', water: `물 온도 ${v.t === null ? '안 잼' : `${v.t}도`}, 맞는 온도 ${low}도부터 ${hot}도까지`, soak: `담근 시간 ${v.n}분, 정한 시간 ${soak}분`, feel: `담근 시간 ${v.n}분`, done: '빛깔과 느낌이 돌아옴', clinic: '병원에 감', call: '말이 어눌하거나 졸림. 전화함' }[s]}
      pic={hand ? <>
        <D k="sheet" w={5} d="M20 74H150L170 44Q184 34 190 50L180 78H238Q252 80 250 92Q248 102 236 102H240Q252 106 248 118Q246 126 234 126Q244 132 238 142Q232 150 220 148H150L130 142H20Z" />{s !== 'done' && <D k="off" w={5} d="M200 78H238Q252 80 250 92Q248 102 236 102H240Q252 106 248 118Q246 126 234 126Q244 132 238 142Q232 150 220 148H200Z" />}
        {wrap && <D k="sel" w={6} d="M96 62H130V156H96ZM142 62H176V156H142Z" />}{s === 'out' && <><D k="go" w={7} d="M276 110H330M314 92L332 110L314 128" /><D k="body" w={5} d="M346 100L378 70L410 100V160H346Z" /></>}{s === 'ask' && <D k="soft" w={6} d="M330 60V150M290 82L370 128M370 82L290 128" />}{s === 'look' && <><Dot x={326} y={96} r={34} w={7} k="soft" /><D w={9} d="M350 122L384 156" /></>}{s === 'done' && <Done x={296} y={110} />}
      </> : s === 'clinic' || s === 'call' ? <>
        <Lie x={110} y={130} k={bad ? 'off' : 'sheet'} /><D k="sel" w={5} d={box(76, 108, 92, 44)} /><D k={bad ? 'bad' : 'go'} w={7} d="M206 104H280M260 84L280 104L260 124" />{bad ? <Ring x={320} y={40} no={number} /> : <Clinic x={310} y={60} />}
      </> : <>
        <D k={bad ? 'off' : 'sel'} w={5} d="M24 100H196L176 186H44Z" /><D k={v.t === null ? 'soft' : bad ? 'bad' : 'go'} w={5} d="M60 78Q50 66 60 56Q70 46 60 34M110 78Q100 66 110 56Q120 46 110 34M160 78Q150 66 160 56Q170 46 160 34" />
        {s === 'water' ? <><D k="soft" w={10} d="M240 130H396" /><D k="go" w={14} d={`M${px(low)} 130H${px(hot)}`} />{v.t !== null && <D k={over ? 'off' : 'ink'} w={4} d={`M${px(v.t)} 114L${px(v.t) - 10} 94H${px(v.t) + 10}Z`} />}<T x={v.t === null ? 318 : Math.min(384, px(v.t))} y={74}>{v.t === null ? '안 잼' : `${v.t}도`}</T><T x={px(low) - 10} y={160}>{low}</T><T x={px(hot) + 10} y={160}>{hot}</T></> : <><D k="sheet" w={5} d="M86 40H134V124Q134 150 110 150Q86 150 86 124Z" /><Bar x={240} end={390} y={130} part={v.n / soak} /><D w={6} d="M390 114V146" /><T x={316} y={92}>{`${v.n} / ${soak}분`}</T></>}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'out' })}>아직 밖이에요</Btn><Btn onClick={() => go({ step: 'look' })}>따뜻한 안이에요</Btn></>}
      {s === 'out' && <Btn main onClick={() => go({ step: 'look' })}>안에 들어왔어요</Btn>}
      {s === 'look' && <><Btn onClick={() => go({ step: 'clinic' })}>딱딱하거나 물집이 있어요</Btn><Btn onClick={() => go({ step: 'water', t: null })}>말랑하고 물집이 없어요</Btn></>}
      {s === 'water' && <><Reading name="물 온도" n={v.t} base={45} min={30} max={50} step={1} unit="도" thumb={thumb} onSet={(t) => go({ t }, false)} /><Btn main off={v.t === null || over || cold} onClick={() => go({ step: 'soak' })}>담갔어요</Btn></>}
      {s === 'soak' && <><Count name="담근 시간" n={v.n} max={soak} step={10} unit="분" thumb={thumb} onSet={(n) => go(n >= soak ? { n, step: 'feel' } : { n }, n >= soak)} /><Btn onClick={() => go({ step: 'water', t: null })}>물이 식었어요</Btn></>}
      {s === 'feel' && <><Btn onClick={() => go({ step: 'done' })}>돌아왔어요</Btn><Btn onClick={() => go({ step: 'clinic' })}>아직 하얗거나 느낌이 없어요</Btn></>}
      {s !== 'call' && <Btn onClick={() => go({ step: 'call' })}>말이 어눌하거나 졸려 해요</Btn>}
      {(s === 'done' || s === 'clinic' || s === 'call') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 정설차 나가기 전에 ── */

const ZONES = ['맨 위', '위쪽', '가운데', '아래쪽'];
const SHUT = ['위를 줄로 막았어요', '아래를 줄로 막았어요', '당김줄 표지를 세웠어요'];

/** 구역을 모두 훑고 막은 다음에만 나간다. 사람이 보이면 세우고 처음부터 다시 훑는다. */
export function GroomClear({ thumb = false, zones = ZONES, checks = SHUT }: P & { /** 위에서부터 넷까지 */ zones?: string[]; checks?: string[] } = {}) {
  type V = { step: 'sweep' | 'with' | 'shut' | 'run' | 'halt'; i: number; on: string[] };
  const start: V = { step: 'sweep', i: 0, on: [] }, n = zones.length;
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 2 }, with: { step: 'with', i: 2 }, shut: { step: 'shut', i: n, on: checks.slice(0, 1) }, run: { step: 'run', i: n, on: checks }, halt: { step: 'halt' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, bad = s === 'halt' || s === 'with';
  const say = { sweep: `${zones[v.i]}에 사람이 있나요?`, with: '함께 아래까지 내려가요', shut: left ? '들어오는 데를 막아요' : '이제 정설차를 보내요', run: '정설차가 일하고 있어요', halt: '정설차와 당김줄을 세워요' }[s];
  const sub = { sweep: '위에서 아래로 훑고 나무 사이도 불러 봐요', with: '내려간 다음 그 자리를 다시 봐요', shut: left ? `할 일이 ${left}가지 남았어요` : '훑은 분이 모두 내려왔는지 세요', run: '당김줄은 어두우면 안 보이고 크게 튀어요', halt: '줄이 느슨해질 때까지 다가오지 말라고 외쳐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '훑는 중', with: '사람이 있음', shut: '막는 중', run: '정설 중', halt: '사람이 보임' }} off="훑은 곳은 이 기기에 남아 있어요. 무전으로 알려요." over="문 닫은 슬로프" say={say} sub={sub} big={bad} h={196}
      label={s === 'run' ? '정설차가 나감. 위와 아래를 막음' : s === 'halt' ? '슬로프에 사람이 보여 정설차를 세움' : `훑은 구역 ${Math.min(v.i, n)}곳, 안 훑은 구역 ${n - Math.min(v.i, n)}곳${s === 'with' ? `. ${zones[v.i]}에 사람이 있음` : s === 'shut' ? `. 막은 것 ${checks.length - left}가지` : ''}`}
      pic={<>{zones.map((z, k) => { const Y = 10 + k * 44, me = (s === 'sweep' || s === 'with') && k === v.i, ok = k < v.i; return <g key={z}>
          <D k={ok ? 'sel' : me && bad ? 'off' : me ? 'sheet' : 'soft'} dash={!ok && !me} w={me ? 7 : 4} d={`M${70 - k * 14} ${Y}H${190 + k * 14}L${204 + k * 14} ${Y + 38}H${56 - k * 14}Z`} /><T x={130} y={Y + 19}>{z}</T>{ok && <D k="go" w={6} d={`M${162 + k * 12} ${Y + 19}L${170 + k * 12} ${Y + 27}L${182 + k * 12} ${Y + 11}`} />}</g>; })}
        {s === 'run' || s === 'halt' ? <><D k={bad ? 'off' : 'body'} w={6} d="M286 104H330L346 74H386V134H286Z" /><D w={6} d={phone(278, 136, 120, 30, 14)} /><D k={bad ? 'bad' : 'go'} w={6} d="M300 104L262 14" />{bad && <D k="bad" w={10} d="M310 24L346 60M346 24L310 60" />}</> : s === 'with' ? <><Guy x={300} y={150} k="off" /><Guy x={350} y={150} k="sheet" /><D k="go" w={7} d="M386 84V146M370 130L386 148L402 130" /></> : s === 'sweep' ? <><Guy x={320} y={130} k="sheet" /><D k="go" w={7} d="M372 64V126M356 110L372 128L388 110" /></> : checks.map((c, k) => { const ok = v.on.includes(c); return <D key={c} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M300 ${50 + k * 50}L316 ${64 + k * 50}L346 ${32 + k * 50}` : `M300 ${50 + k * 50}H346`} />; })}</>}>
      {s === 'sweep' && <><Btn onClick={() => go(v.i + 1 < n ? { i: v.i + 1 } : { i: n, step: 'shut', on: [] })}>아무도 없어요</Btn><Btn onClick={() => go({ step: 'with' })}>사람이 있어요</Btn>{v.i > 0 && <Btn onClick={() => go({ i: v.i - 1 })}>앞 구역 다시 보기</Btn>}</>}
      {s === 'with' && <Btn main onClick={() => go({ step: 'sweep' })}>내려보냈어요</Btn>}
      {s === 'shut' && <><Ticks legend="정설차를 보내기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'run' })}>정설차를 보냈어요</Btn><Btn onClick={() => go({ step: 'with', i: 0, on: [] })}>사람이 보여요</Btn><Btn onClick={() => go({ step: 'sweep', i: n - 1, on: [] })}>앞 구역 다시 보기</Btn></>}
      {s === 'run' && <><Btn main onClick={() => go({ step: 'halt', i: 0, on: [] })}>사람이 보여요</Btn><Btn onClick={() => go(start)}>눈을 다 골랐어요</Btn></>}
      {s === 'halt' && <Btn main onClick={() => go(start)}>나갔어요, 처음부터 훑기</Btn>}
    </Page>
  );
}

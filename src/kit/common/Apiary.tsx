import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 양봉장 여덟 종(WSDS 1.87.0). 벌을 치는 분이 두꺼운 장갑을 끼고 그물 너머로 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 안 센 수는 0이 아니라 안 셈으로 둔다.
 * 시간·날·수와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다. 약 봉투에 적힌 날이 먼저다.
 */
/** 벌통. 가운데가 x이고 바닥이 y다. 위에 꿀 받을 통을 얹을 수 있다. */
const Hive = ({ x, y = 184, k = 'sheet', top }: { x: number; y?: number; k?: K; top?: K }) => <><D w={5} d={`M${x - 38} ${y}V${y - 12}M${x + 38} ${y}V${y - 12}`} /><D k={k} w={5} d={box(x - 50, y - 72, 100, 60)} />{top && <D k={top} w={5} d={box(x - 50, y - 108, 100, 36)} />}<D k="body" w={5} d={box(x - 58, y - (top ? 122 : 86), 116, 14)} /><D w={7} d={`M${x - 22} ${y - 20}H${x + 22}`} /></>;
/** 벌 한 마리. 가운데가 (x, y)다. */
const Bee = ({ x, y, k = 'sel' }: { x: number; y: number; k?: K }) => <><D k="sheet" w={3} d={`M${x - 2} ${y - 7}Q${x - 14} ${y - 24} ${x - 1} ${y - 22}Q${x + 7} ${y - 18} ${x + 2} ${y - 7}Z`} /><D k={k} w={4} d={`M${x - 15} ${y}Q${x - 13} ${y - 9} ${x} ${y - 9}Q${x + 13} ${y - 9} ${x + 15} ${y}Q${x + 13} ${y + 9} ${x} ${y + 9}Q${x - 13} ${y + 9} ${x - 15} ${y}Z`} /><D w={4} d={`M${x - 4} ${y - 8}V${y + 8}M${x + 5} ${y - 8}V${y + 8}`} /></>;
/** 여왕벌. 배가 길다. 머리의 가운데가 (x, y)다. */
const Queen = ({ x, y }: { x: number; y: number }) => <><D k="sel" w={5} d={`M${x + 4} ${y}Q${x + 8} ${y - 18} ${x + 32} ${y - 16}Q${x + 72} ${y - 14} ${x + 84} ${y}Q${x + 72} ${y + 14} ${x + 32} ${y + 16}Q${x + 8} ${y + 18} ${x + 4} ${y}Z`} /><Dot x={x} y={y} r={11} k="sel" w={5} /><D w={5} d={`M${x + 32} ${y - 14}V${y + 14}M${x + 50} ${y - 12}V${y + 12}`} /></>;
/** 볼 것 하나. 봤으면 표시하고 안 봤으면 빈 줄로 둔다. */
const Mark = ({ x, y, ok }: { x: number; y: number; ok: boolean }) => <D k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M${x} ${y}L${x + 16} ${y + 14}L${x + 46} ${y - 18}` : `M${x} ${y}H${x + 46}`} />;
const Marks = ({ all, on }: { all: string[]; on: string[] }) => <>{all.map((c, k) => <Mark key={c} x={334} y={50 + k * 48} ok={on.includes(c)} />)}</>;
/** 정한 만큼 찼는지 보이는 막대와 그 위의 글자 */
const Fill = ({ n, want, word, bad, x = 276 }: { n: number; want: number; word: string; bad?: boolean; x?: number }) => <><Bar x={x} end={400} y={124} part={n / want} k={bad ? 'bad' : 'go'} /><D w={6} d="M400 108V140" /><T x={(x + 400) / 2} y={88}>{word}</T></>;
const Down = ({ x, y }: { x: number; y: number }) => <D k="go" w={7} d={`M${x} ${y}V${y + 50}M${x - 16} ${y + 34}L${x} ${y + 52}L${x + 16} ${y + 34}`} />;
const Flame = ({ x, y }: { x: number; y: number }) => <D k="off" w={6} d={`M${x - 24} ${y}Q${x - 36} ${y - 30} ${x - 10} ${y - 48}Q${x - 8} ${y - 34} ${x + 2} ${y - 32}Q${x + 2} ${y - 56} ${x + 12} ${y - 70}Q${x + 38} ${y - 36} ${x + 24} ${y}Z`} />;
const ask = (s: string) => s === 'call' || s === 'press';

/* ── 벌침 빼기 ── */

const HELP = ['119에 전화했어요', '눕히고 다리를 올렸어요', '주사기가 있으면 허벅지에 놓았어요'];

/** 침부터 바로 긁어낸다. 숨이 차다는 단추는 마칠 때까지 늘 둔다. */
export function StingerOut({ thumb = false, wait = 30, checks = HELP, number = '119' }: P & { /** 곁에서 볼 시간(분) */ wait?: number; checks?: string[]; number?: string } = {}) {
  type Step = 'pull' | 'ask' | 'where' | 'watch' | 'hosp' | 'call' | 'press' | 'end';
  type V = { step: Step; /** 전화하기 전에 하던 일 */ from: Step; m: number; on: string[]; /** 숨이 멎은 적이 있다 */ faint: boolean; /** 병원이나 구급대에 맡겼다 */ given: boolean };
  const start: V = { step: 'pull', from: 'pull', m: 0, on: [], faint: false, given: false };
  const desk = useDesk<V>(() => start, at<V>({ ask: { step: 'ask' }, where: { step: 'where' }, watch: { step: 'watch', m: 10 }, late: { step: 'watch', m: wait }, hosp: { step: 'hosp' }, call: { step: 'call', from: 'ask', on: checks.slice(0, 1) }, press: { step: 'press', from: 'ask' }, end: { step: 'end', m: wait } })), { v, go } = desk, s = v.step;
  const late = v.m >= wait, bad = ask(s) || s === 'hosp', ring = () => go({ step: 'call', from: s, on: [], faint: false });
  const say = { pull: '침을 바로 긁어내요', ask: '숨이 차거나 온몸에 두드러기가 났나요?', where: '어디를 쏘였나요?', watch: late ? '정한 시간을 지켜봤어요' : '혼자 두지 않고 곁에서 봐요', hosp: '지금 응급실로 가요', call: `${number}에 전화하고 눕혀요`, press: '가슴을 눌러요', end: v.given ? '맡겼어요' : '오늘은 혼자 일하지 않아요' }[s];
  const sub = { pull: '벌통에서 물러나며 손톱이든 카드든 있는 것으로 밀어요', ask: '입술이 붓는지, 어지럽거나 토하는지도 여쭤요', where: '증상이 없어도 쏘인 데에 따라 병원에 가요', watch: late ? '마친 다음에도 오늘 하루는 몸을 살펴요' : '비누로 씻고 차게 대요. 벌통으로 돌아가지 않아요', hosp: '직접 운전하지 않아요. 가는 동안에도 숨을 봐요', call: '혼자 일어나 걷게 하지 않아요', press: `${number}에 알리고 제세동기를 가져오게 해요`, end: v.given ? '몇 시에 몇 군데를 쏘였는지 전해요' : `나중에 숨이 차거나 두드러기가 나면 바로 ${number}예요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ ask: '숨 묻기', where: '쏘인 데 묻기', watch: '지켜보는 중', late: '시간이 지남', hosp: '병원으로', call: '전화함', press: '숨을 안 쉼', end: '마침' }} off={`인터넷이 없어도 전화는 돼요. ${number}에 전화해요.`} over="벌에 쏘인 분" say={say} sub={sub} big={bad} h={196}
      label={{ pull: '팔에 벌침이 박혀 있음', ask: '침을 뺌. 다른 증상이 있는지 여쭙는 중', where: '침을 뺌. 쏘인 데를 여쭙는 중', watch: `곁에서 지켜봄. 지난 시간 ${v.m}분, 정한 시간 ${wait}분`, hosp: '응급실로 가는 중', call: `전화하고 눕힘. 한 일 ${checks.filter((c) => v.on.includes(c)).length}가지, 남은 일 ${checks.filter((c) => !v.on.includes(c)).length}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: v.given ? '병원이나 구급대에 맡김' : '정한 시간을 지켜보고 마침' }[s]}
      pic={s === 'pull' ? <><D k="body" w={6} d="M10 92Q120 84 250 96Q300 92 318 104Q334 120 312 128Q300 150 250 146Q120 160 10 156Z" /><Dot x={170} y={110} r={24} k="off" w={5} /><D w={7} d="M170 110L158 74" /><Dot x={156} y={68} r={8} k="ink" /><D k="sel" w={5} d="M204 30L268 8L282 52L218 74Z" /><D k="go" w={8} d="M240 88H196M212 72L194 88L212 104" /><Bee x={368} y={50} k="off" /><D k="soft" dash w={5} d="M352 66L300 84" /></>
        : <><D w={6} d="M10 184H410" />
          {ask(s) ? <><Lie x={150} y={156} k="off" />{s === 'call' ? <D k="go" w={7} d="M190 176L226 150" /> : <Guy x={150} y={134} k="sheet" />}<Ring x={s === 'call' ? 240 : 290} y={56} no={number} />{s === 'call' && <Marks all={checks} on={v.on} />}</>
            : <><Guy x={96} y={180} k={s === 'hosp' ? 'off' : 'sel'} />{s !== 'ask' && s !== 'where' && <Guy x={170} y={180} k="sheet" />}
              {s === 'ask' && <><D k="soft" w={6} d="M132 78Q148 90 132 102M148 68Q172 90 148 112" /><T x={230} y={90}>?</T></>}{s === 'where' && <><Dot x={96} y={114} r={26} k="soft" dash w={5} /><D k="bad" w={6} d="M130 114H190" /><T x={236} y={114}>입·목·눈</T></>}
              {s === 'watch' && <Fill n={v.m} want={wait} word={`${v.m} / ${wait}분`} />}{s === 'hosp' && <><D k="sheet" w={6} d={box(276, 54, 110, 130)} /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}{s === 'end' && <Done x={320} y={96} />}</>}</>}>
      {s === 'pull' && <><Btn main onClick={() => go({ step: 'ask' })}>침을 뺐어요</Btn><Btn onClick={() => go({ step: 'ask' })}>침이 안 보여요</Btn></>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'where' })}>쏘인 데만 아프대요</Btn><Btn onClick={ring}>그렇거나 모르겠어요</Btn></>}
      {s === 'where' && <><Btn onClick={() => go({ step: 'watch', m: 0 })}>팔이나 다리 한두 군데예요</Btn><Btn onClick={() => go({ step: 'hosp' })}>입 안이나 목이나 눈이에요</Btn><Btn onClick={() => go({ step: 'hosp' })}>여러 군데예요</Btn><Btn onClick={() => go({ step: 'watch', m: 0 })}>그 밖의 한두 군데예요</Btn></>}
      {s === 'watch' && <><Count name="지난 시간" n={v.m} max={wait * 4} step={5} unit="분" thumb={thumb} onSet={(m) => go({ m }, false)} /><Btn main off={!late} onClick={() => go({ step: 'end' })}>새로 생긴 증상은 없어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'end', given: true })}>병원에 맡겼어요</Btn><Btn onClick={() => go({ step: 'where' })}>잘못 눌렀어요</Btn></>}
      {s === 'end' && <Btn main onClick={() => go(start)}>다음 분 보기</Btn>}
      {(s === 'pull' || s === 'where' || s === 'watch' || s === 'hosp' || (s === 'end' && !v.given)) && <Btn onClick={ring}>숨이 차거나 두드러기가 났어요</Btn>}
      {s === 'call' && <><Ticks legend="기다리는 동안" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'end', given: true })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.from })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'call', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'end', given: true })}>구급대에 맡겼어요</Btn></>}
    </Page>
  );
}

/* ── 훈연기 끄기 ── */

/** 시간이 지났다고 꺼졌다고 하지 않는다. 손등을 대 보고 따뜻하면 처음부터 다시 센다. */
export function SmokerOut({ thumb = false, wait = 30, number = '119' }: P & { /** 식기를 기다릴 시간(분) */ wait?: number; number?: string } = {}) {
  type Step = 'where' | 'move' | 'plug' | 'cool' | 'feel' | 'wet' | 'soak' | 'pack' | 'fire';
  type V = { step: Step; from: Step; m: number; /** 대 봤더니 따뜻했다 */ warm: boolean };
  const start: V = { step: 'where', from: 'where', m: 0, warm: false };
  const desk = useDesk<V>(() => start, at<V>({ move: { step: 'move' }, plug: { step: 'plug' }, cool: { step: 'cool', m: 10 }, late: { step: 'cool', m: wait }, feel: { step: 'feel', m: wait }, warm: { step: 'cool', warm: true }, wet: { step: 'wet' }, soak: { step: 'soak' }, pack: { step: 'pack' }, fire: { step: 'fire' } })), { v, go } = desk, s = v.step;
  const late = v.m >= wait, bad = s === 'fire' || s === 'move', loud = bad || s === 'soak', shut = s === 'cool' || s === 'feel';
  const say = { where: '훈연기가 어디 있나요?', move: '쇠통에 옮기고 그 자리에 물을 부어요', plug: '주둥이를 막아요', cool: late ? '이제 손등을 대 볼 차례예요' : v.warm ? '아직 따뜻해서 더 기다려요' : '식을 때까지 기다려요', feel: '손등을 가까이 대 봐요', wet: '재를 쇠통에 붓고 물로 적셔요', soak: '물을 더 붓고 저어요', pack: '쇠통째 차에 실어요', fire: `모두 물러나고 ${number}에 전화해요` }[s];
  const sub = { where: '다 쓴 훈연기도 속은 오래 뜨거워요', move: '마른 풀은 안 보이게 타고 있을 수 있어요', plug: '코르크나 젖은 천으로 막으면 불이 숨을 못 쉬어요', cool: late ? '시간이 지났다고 꺼진 것은 아니에요' : '쇠통 안에 세워 두고 풀에서 떨어뜨려요', feel: '바로 쥐지 않아요. 몸통과 바닥을 모두 대 봐요', wet: '다 적신 다음 뚜껑을 닫아요', soak: '긴 막대로 젓고 바람을 등지고 서요', pack: '넘어지지 않게 세워서 묶어요', fire: '작은 불로 보여도 전화부터 해요. 바람을 등지고 나와요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ move: '풀 위에 있음', plug: '막는 중', cool: '식는 중', late: '시간이 지남', feel: '대 보는 중', warm: '아직 따뜻함', wet: '적시는 중', soak: '재에서 연기가 남', pack: '차에 실음', fire: '불이 붙음' }} off="센 시간은 이 기기에 남아 있어요." over="훈연기" say={say} sub={sub} big={loud} h={196}
      label={{ where: '훈연기에서 연기가 남', move: '훈연기가 마른 풀 위에 있음', plug: '쇠통 안에 세운 훈연기', cool: `주둥이를 막고 식히는 중. 지난 시간 ${v.m}분, 정한 시간 ${wait}분${v.warm ? '. 대 봤더니 따뜻했음' : ''}`, feel: '손등을 가까이 대 보는 중', wet: '재를 붓고 물로 적시는 중', soak: '연기가 나는 재에 물을 더 붓는 중', pack: '뚜껑을 닫은 쇠통', fire: '풀에 불이 옮겨붙음' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'where' || s === 'move' || s === 'fire') && <D k="soft" w={5} d="M24 184L18 160M44 184L48 156M232 184L226 158M252 184L260 160M212 184L206 164" />}
        {s === 'pack' ? <><D k="sel" w={6} d={box(80, 76, 110, 108)} /><D k="body" w={6} d={box(72, 58, 126, 18)} /><D w={6} d="M122 58V46H148V58" /></> : s === 'wet' || s === 'soak' ? <><D k="body" w={6} d="M60 92H200L190 184H70Z" />{s === 'soak' && <D k="soft" w={8} d="M92 84Q78 70 92 56Q106 42 92 28M122 84Q108 70 122 56Q136 42 122 28" />}<D k="off" w={4} d="M74 150H186L183 180H77Z" /><D k="sel" w={5} d="M222 20L282 36L268 80L214 64Z" /><D k="go" w={7} d="M208 62Q160 70 146 128" /></> : <>
          <D k={bad ? 'off' : 'sheet'} w={6} d={box(90, 82, 70, s === 'where' || bad ? 102 : 90)} /><D k="body" w={6} d="M84 82Q94 44 150 36L160 52Q158 66 166 82Z" /><D k="body" w={5} d="M160 102L206 90V158L160 146Z" />
          {s !== 'where' && !bad && <D w={7} d="M58 112V184H224V112" />}{(s === 'plug' || shut) && <D k={shut ? 'go' : 'soft'} dash={!shut} w={shut ? 13 : 6} d="M146 30L168 52" />}
          {(s === 'where' || s === 'move' || s === 'plug') && <D k="soft" w={8} d="M166 32Q184 22 172 8M190 42Q212 32 202 14" />}</>}
        {s === 'feel' && <D k="sel" w={5} d="M352 96H292Q268 98 262 84L254 66Q262 58 270 68L282 80V74H352Z" />}{s === 'cool' && <Fill n={v.m} want={wait} word={`${v.m} / ${wait}분`} x={270} />}
        {s === 'move' && <D k="go" w={8} d="M250 118H316M298 98L318 118L298 138" />}{s === 'fire' && <><Flame x={40} y={184} /><Flame x={244} y={184} /><Ring x={336} y={66} no={number} /></>}{s === 'pack' && <Done x={312} y={104} />}{s === 'where' && <T x={310} y={100}>?</T>}</>}>
      {s === 'where' && <><Btn onClick={() => go({ step: 'plug' })}>쇠통 안에 있어요</Btn><Btn onClick={() => go({ step: 'move' })}>땅이나 풀 위에 있어요</Btn></>}
      {s === 'move' && <Btn main onClick={() => go({ step: 'plug' })}>옮기고 물을 부었어요</Btn>}
      {s === 'plug' && <Btn main onClick={() => go({ step: 'cool', m: 0, warm: false })}>막았어요</Btn>}
      {s === 'cool' && <><Count name="지난 시간" n={v.m} max={wait * 4} step={5} unit="분" thumb={thumb} onSet={(m) => go({ m }, false)} /><Btn main off={!late} onClick={() => go({ step: 'feel' })}>손등 대 보기</Btn></>}
      {s === 'feel' && <><Btn onClick={() => go({ step: 'wet' })}>다 차가워요</Btn><Btn onClick={() => go({ step: 'cool', m: 0, warm: true })}>아직 따뜻해요</Btn></>}
      {s === 'wet' && <><Btn main onClick={() => go({ step: 'pack' })}>적시고 뚜껑을 닫았어요</Btn><Btn onClick={() => go({ step: 'soak' })}>재에서 연기가 나요</Btn></>}
      {s === 'soak' && <Btn main onClick={() => go({ step: 'wet' })}>연기가 멎었어요</Btn>}
      {s === 'pack' && <Btn main onClick={() => go(start)}>다음에 볼 때 처음부터</Btn>}
      {s !== 'fire' && <Btn onClick={() => go({ step: 'fire', from: s })}>불이 옮겨붙었어요</Btn>}
      {s === 'fire' && <><Btn main onClick={() => go(start)}>불이 다 꺼졌어요</Btn><Btn onClick={() => go({ step: v.from })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

/* ── 여왕벌 찾기 ── */

/** 알이 보이면 더 찾지 않는다. 다 봐도 안 보이면 없다고 하지 않고 알이 든 판을 넣어 본다. */
export function QueenSeen({ thumb = false, frames = 8, days = 4 }: P & { /** 벌통에 든 판 수 */ frames?: number; /** 알이 든 판을 넣고 기다릴 날 */ days?: number } = {}) {
  type Step = 'look' | 'queen' | 'how' | 'egg' | 'many' | 'none' | 'wait' | 'check' | 'gone' | 'maybe';
  type V = { step: Step; /** 답하기 전에 하던 일 */ from: Step; i: number; d: number };
  const start: V = { step: 'look', from: 'look', i: 0, d: 0 };
  const desk = useDesk<V>(() => start, at<V>({ some: { i: 3 }, queen: { step: 'queen', i: 3 }, how: { step: 'how', i: 3 }, egg: { step: 'egg', i: 3, from: 'how' }, many: { step: 'many', i: 3, from: 'how' }, none: { step: 'none', i: frames }, wait: { step: 'wait', i: frames, d: 2 }, check: { step: 'check', i: frames, d: days }, gone: { step: 'gone', i: frames, d: days, from: 'check' }, maybe: { step: 'maybe', i: frames, d: days, from: 'check' } })), { v, go } = desk, s = v.step;
  const due = v.d >= days, bad = s === 'many' || s === 'gone', good = s === 'queen' || s === 'egg', over = good || bad || s === 'maybe', eggs = s === 'how' || s === 'egg' || s === 'many', to = (step: Step) => go({ step, from: s });
  const say = { look: `${Math.min(v.i + 1, frames)}번째 판에 무엇이 보이나요?`, queen: '판을 천천히 제자리에 넣어요', how: '한 칸에 알이 몇 개인가요?', egg: '며칠 안에 여왕벌이 있었어요', many: '새 여왕벌을 넣지 않아요', none: '알이 든 판을 넣어 봐요', wait: due ? '이제 그 판을 볼 차례예요' : '벌통을 열지 않고 기다려요', check: '그 판에 왕대를 지었나요?', gone: '여왕벌이 없는 것으로 봐요', maybe: '여왕벌이 있을 수 있어요' }[s];
  const sub = { look: '벌통 위에서 들고 빛을 등지고 칸 바닥을 봐요', queen: '여왕벌이 떨어지지 않게 벌통 위에서만 들어요', how: '쌀알처럼 작으니 손전등과 돋보기로 봐요', egg: '더 찾지 않고 벌통을 덮어요', many: '일벌이 낳은 알일 수 있어요. 잘 아는 분께 보여 드려요', none: '병이 없는 다른 벌통에서 가져와요. 없다고 정하지 않아요', wait: due ? '그 판만 들어서 봐요' : `${days - v.d}일 남았어요. 자주 열면 벌이 식어요`, check: '땅콩처럼 아래로 길게 늘어진 방이에요', gone: '왕대를 둘지 새 여왕벌을 넣을지 정해요. 함께 하지 않아요', maybe: '며칠 뒤에 알이 있는지 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '보는 중', queen: '여왕벌이 보임', how: '알 수 묻기', egg: '알이 보임', many: '알이 여러 개', none: '다 봐도 없음', wait: '기다리는 중', check: '왕대 묻기', gone: '왕대를 지음', maybe: '왕대가 없음' }} off="본 판은 이 기기에 남아 있어요." over="여왕벌" say={say} sub={sub} big={bad} h={196}
      label={s === 'wait' ? `알이 든 판을 넣고 기다림. 지난 날 ${v.d}일, 정한 날 ${days}일` : `본 판 ${Math.min(v.i, frames)}개, 안 본 판 ${Math.max(0, frames - v.i)}개${{ look: '', queen: '. 여왕벌이 보임', how: '. 알이 보임', egg: '. 한 칸에 알이 하나씩 보임', many: '. 한 칸에 알이 여러 개 보임', none: '. 여왕벌도 알도 안 보임', check: '. 넣은 판을 보는 중', gone: '. 왕대를 지었음', maybe: '. 왕대를 안 지었음' }[s]}`}
      pic={<><D k="body" w={6} d="M8 14H262V34H250V176H20V34H8Z" /><D k={bad ? 'off' : 'sheet'} w={5} d={box(34, 46, 202, 118)} />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => { const X = 62 + c * 46 + (r % 2) * 12, Y = 68 + r * 38; return <g key={`${r}${c}`}><D w={3} k="soft" d={`M${X - 16} ${Y - 9}L${X} ${Y - 18}L${X + 16} ${Y - 9}V${Y + 9}L${X} ${Y + 18}L${X - 16} ${Y + 9}Z`} />{eggs && (s === 'many' ? <D w={6} d={`M${X - 7} ${Y - 6}V${Y + 4}M${X + 1} ${Y - 2}V${Y + 8}M${X + 9} ${Y - 7}V${Y + 3}`} /> : <D w={7} d={`M${X} ${Y - 5}V${Y + 6}`} />)}</g>; }))}
        {s === 'queen' && <Queen x={92} y={106} />}{s === 'gone' && <D k="full" w={5} d="M112 96Q114 78 134 78Q156 78 154 98Q156 134 142 160Q132 166 126 158Q110 130 112 96Z" />}
        {s === 'wait' ? <Fill n={v.d} want={days} word={`${v.d} / ${days}일`} x={286} /> : over ? good ? <Done x={312} y={98} /> : bad ? <Cross x={336} y={98} /> : <T x={336} y={98}>?</T> : s === 'check' || s === 'how' ? <T x={336} y={98}>?</T> : <Fill n={v.i} want={frames} word={`${Math.min(v.i, frames)} / ${frames}판`} x={286} />}</>}>
      {s === 'look' && <><Btn onClick={() => to('queen')}>여왕벌이 보여요</Btn><Btn onClick={() => to('how')}>알이 보여요</Btn><Btn onClick={() => go(v.i + 1 >= frames ? { i: frames, step: 'none' } : { i: v.i + 1 })}>둘 다 안 보여요</Btn>{v.i > 0 && <Btn onClick={() => go({ i: v.i - 1 })}>앞 판 다시 보기</Btn>}</>}
      {s === 'how' && <><Btn onClick={() => to('egg')}>하나씩 있어요</Btn><Btn onClick={() => to('many')}>여러 개 있어요</Btn><Btn onClick={() => go({ step: 'look' })}>잘못 봤어요</Btn></>}
      {s === 'none' && <><Btn onClick={() => go({ step: 'wait', d: 0 })}>그 판을 넣었어요</Btn><Btn onClick={() => to('maybe')}>가져올 판이 없어요</Btn><Btn onClick={() => go({ step: 'look', i: frames - 1 })}>앞 판 다시 보기</Btn><Btn onClick={() => go(start)}>처음부터 다시 보기</Btn></>}
      {s === 'wait' && <><Count name="지난 날" n={v.d} max={days + 10} unit="일" thumb={thumb} onSet={(d) => go({ d }, false)} /><Btn main off={!due} onClick={() => go({ step: 'check' })}>그 판 보기</Btn></>}
      {s === 'check' && <><Btn onClick={() => to('gone')}>지었어요</Btn><Btn onClick={() => to('maybe')}>안 지었어요</Btn></>}
      {over && <><Btn main onClick={() => go(start)}>덮고 다음 벌통 보기</Btn><Btn onClick={() => go({ step: v.from })}>잘못 봤어요</Btn></>}
    </Page>
  );
}

/* ── 응애 세기 ── */

/** 여왕벌이 없는 것을 본 다음 흔든다. 센 수는 벌 수로 나누어 100마리당으로 보인다. */
export function MiteCount({ thumb = false, bees = 300, most = 3 }: P & { /** 통에 담는 일벌 수 */ bees?: number; /** 100마리당 정한 수 */ most?: number } = {}) {
  type V = { step: 'queen' | 'other' | 'shake' | 'inside' | 'count' | 'sum'; n: number | null };
  const start: V = { step: 'queen', n: null };
  const desk = useDesk<V>(() => start, at<V>({ other: { step: 'other' }, shake: { step: 'shake' }, inside: { step: 'inside' }, count: { step: 'count' }, some: { step: 'count', n: 4 }, low: { step: 'sum', n: 4 }, high: { step: 'sum', n: 12 } })), { v, go } = desk, s = v.step;
  const per = Math.round(((v.n ?? 0) * 1000) / bees) / 10, high = s === 'sum' && per >= most, bad = s === 'other' || s === 'inside' || high, jar = s === 'shake' || s === 'inside' || s === 'count' || s === 'sum';
  const say = { queen: '이 판에 여왕벌이 없나요?', other: '이 판의 벌은 담지 않아요', shake: '일벌을 담아 설탕과 함께 흔들어요', inside: '흔들지 말고 뚜껑을 열어요', count: '흰 종이에 털어 응애를 세요', sum: `100마리당 ${per}마리예요` }[s];
  const sub = { queen: '앞뒤를 모두 본 다음 답해요', other: '판을 천천히 넣고 다른 판을 들어요', shake: `일벌 ${bees}마리쯤에 가루설탕을 넣고 살살 굴려요`, inside: '벌통 위에서 열어 모두 돌려보내요', count: '흔든 벌은 벌통 앞에 돌려보내요', sum: high ? `정한 수 ${most}마리가 됐어요. 줄이는 일을 시작해요. 꿀이 들어오는 때면 약은 안 써요` : `정한 수 ${most}마리보다 적어요. 약을 치지 않고 한 달 뒤 다시 세요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ other: '여왕벌이 있음', shake: '흔드는 중', inside: '여왕벌이 들어감', count: '아직 안 셈', some: '세는 중', low: '정한 수보다 적음', high: '정한 수가 됨' }} off="센 수는 이 기기에 남아 있어요." over="꿀벌응애" say={say} sub={sub} big={bad} h={196}
      label={{ queen: '벌집판에 여왕벌이 있는지 보는 중', other: '여왕벌이 있거나 모르는 판', shake: `일벌 ${bees}마리쯤 담은 통`, inside: '통에 여왕벌이 들어감', count: `떨어진 응애 ${v.n === null ? '안 셈' : `${v.n}마리`}, 일벌 ${bees}마리`, sum: `응애 ${v.n}마리, 일벌 ${bees}마리, 100마리당 ${per}마리, 정한 수 ${most}마리` }[s]}
      pic={jar ? <><D w={6} d="M10 186H250" /><D k={s === 'inside' ? 'off' : 'sheet'} w={6} d={phone(50, 44, 120, 140, 16)} /><D k="body" w={6} d={s === 'inside' ? 'M62 30L166 6L172 24L68 48Z' : box(56, 26, 108, 20)} /><Bee x={88} y={162} /><Bee x={130} y={158} /><Bee x={104} y={128} /><Bee x={142} y={120} />{s === 'inside' ? <Queen x={72} y={90} /> : <Bee x={84} y={92} />}
        {s === 'shake' && <D k="go" w={7} d="M196 70Q226 110 196 150M222 56Q262 110 222 164" />}{s === 'shake' && <D k="soft" w={6} d="M312 60H370L384 168H298Z" />}{s === 'shake' && <T x={341} y={120}>설탕</T>}{s === 'inside' && <Cross x={320} y={98} />}
        {(s === 'count' || s === 'sum') && <><D k="sheet" w={5} d={box(206, 46, 200, 96)} />{v.n === null ? <T x={306} y={94}>안 셈</T> : Array.from({ length: Math.min(v.n, 24) }, (_, k) => <Dot key={k} x={228 + (k % 8) * 22} y={68 + Math.floor(k / 8) * 26} r={6} k="ink" />)}{s === 'sum' && <T x={306} y={163}>{`100마리당 ${per}`}</T>}</>}</>
        : <><D k="body" w={6} d="M8 14H262V34H250V176H20V34H8Z" /><D k={bad ? 'off' : 'sheet'} w={5} d={box(34, 46, 202, 118)} />{[[74, 76], [130, 70], [190, 80], [70, 130], [196, 134]].map(([a, b]) => <Bee key={`${a}${b}`} x={a} y={b} />)}{s === 'other' && <Queen x={94} y={110} />}{s === 'other' ? <Cross x={336} y={98} /> : <T x={336} y={98}>?</T>}</>}>
      {s === 'queen' && <><Btn onClick={() => go({ step: 'shake' })}>앞뒤 모두 없어요</Btn><Btn onClick={() => go({ step: 'other' })}>있거나 모르겠어요</Btn></>}
      {s === 'other' && <Btn main onClick={() => go({ step: 'queen' })}>다른 판을 들었어요</Btn>}
      {s === 'shake' && <><Btn main onClick={() => go({ step: 'count', n: null })}>흔들었어요</Btn><Btn onClick={() => go({ step: 'inside' })}>여왕벌이 들어갔어요</Btn></>}
      {s === 'inside' && <Btn main onClick={() => go({ step: 'queen', n: null })}>모두 돌려보냈어요</Btn>}
      {s === 'count' && <><Reading name="떨어진 응애" n={v.n} base={0} min={0} max={99} step={1} unit="마리" none="안 셈" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={v.n === null} onClick={() => go({ step: 'sum' })}>다 셌어요</Btn></>}
      {s === 'sum' && <><Btn main onClick={() => go(start)}>다음 벌통 세기</Btn><Btn onClick={() => go({ step: 'count' })}>잘못 셌어요</Btn></>}
    </Page>
  );
}

/* ── 꿀 수분 재기 ── */

const LENS = ['수분계 눈금을 맞췄어요', '꿀과 같은 데에 한 시간 뒀어요', '유리를 닦고 말렸어요'];

/** 약이 들었는지 먼저 묻는다. 판마다 새로 재고 안 잰 판은 뜨지 않는다. */
export function HoneyRipe({ thumb = false, frames = 4, most = 20, checks = LENS }: P & { /** 잴 판 수 */ frames?: number; /** 정한 수분(%) */ most?: number; checks?: string[] } = {}) {
  type V = { step: 'ask' | 'no' | 'prep' | 'read' | 'blur' | 'wet' | 'done'; i: number; w: number | null; take: number; /** 돌려놓은 판. 0부터 센다 */ back: number[]; on: string[] };
  const start: V = { step: 'ask', i: 0, w: null, take: 0, back: [], on: [] };
  const desk = useDesk<V>(() => start, at<V>({ no: { step: 'no' }, prep: { step: 'prep', on: checks.slice(0, 1) }, read: { step: 'read' }, some: { step: 'read', i: 2, take: 1, w: 18.5 }, blur: { step: 'blur', i: 1, take: 1 }, wet: { step: 'wet', i: 1, take: 1, w: 21.5 }, done: { step: 'done', i: frames, take: frames - 1, back: [1] }, none: { step: 'done', i: frames, take: 0, back: Array.from({ length: frames }, (_, k) => k) } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, over = v.w !== null && v.w > most, none = s === 'done' && v.take === 0, bad = s === 'no' || s === 'wet' || none;
  const next = (ok: boolean) => go({ step: v.i + 1 >= frames ? 'done' : 'read', i: v.i + 1, take: v.take + (ok ? 1 : 0), back: ok ? v.back : [...v.back, v.i], w: null });
  const say = { ask: '이 벌통에 약이 들었나요?', no: '이 벌통의 꿀은 뜨지 않아요', prep: left ? '재기 전에 수분계를 봐요' : '이제 판마다 재요', read: `${v.i + 1}번째 판을 재요`, blur: '유리를 닦고 한 방울만 올려요', wet: '이 판은 벌통에 돌려놔요', done: none ? '오늘은 꿀을 뜨지 않아요' : `${v.take}판을 떠요` }[s];
  const sub = { ask: '약을 뺀 지 얼마 안 됐는지도 봐요', no: '약 봉투에 적힌 날이 지난 다음에 다시 봐요', prep: left ? `볼 것이 ${left}가지 남았어요` : '꿀 한 방울을 이쑤시개로 떠요. 덮은 칸도 재 봐요', read: `정한 수분은 ${most}%까지예요. 눈금 사이면 높은 쪽을 적어요`, blur: '선이 또렷해야 눈금을 믿을 수 있어요', wet: `${v.w}%라 덜 익었어요. 며칠 뒤 다시 재요`, done: none ? '모두 돌려놓고 며칠 뒤 다시 재요' : frames - v.take ? `돌려놓은 ${frames - v.take}판과 섞이지 않게 따로 둬요` : '뜨는 동안 물이 안 들어가게 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ no: '약이 들었음', prep: '수분계 보기', read: '아직 안 잼', some: '재는 중', blur: '선이 흐림', wet: '덜 익음', done: '다 잼', none: '뜰 판이 없음' }} off="잰 수분은 이 기기에 남아 있어요." over="꿀 뜨기 전" say={say} sub={sub} big={bad} h={196}
      label={{ ask: '벌통에 약이 들었는지 묻는 중', no: '약이 들었거나 몰라서 꿀을 뜨지 않음', prep: `수분계를 살피는 중. 본 것 ${checks.length - left}가지, 안 본 것 ${left}가지`, read: `${v.i + 1}번째 판. 수분 ${v.w === null ? '안 잼' : `${v.w}%`}, 정한 수분 ${most}%. 안 잰 판 ${frames - v.i}개`, blur: '눈금의 선이 흐림', wet: `수분 ${v.w}%, 정한 수분 ${most}%를 넘음`, done: `뜰 판 ${v.take}개, 돌려놓은 판 ${frames - v.take}개${v.back.length ? `. 돌려놓은 판 번호: ${v.back.map((k) => k + 1).join(', ')}` : ''}` }[s]}
      pic={s === 'ask' || s === 'no' ? <><D w={6} d="M10 184H410" /><Hive x={110} k={bad ? 'off' : 'sheet'} top="sel" /><D k={bad ? 'bad' : 'soft'} dash={!bad} w={9} d="M88 118V166M110 118V166M132 118V166" />{bad ? <Cross x={312} y={98} /> : <T x={312} y={98}>?</T>}</>
        : s === 'done' ? <><D w={6} d="M10 184H410" />{Array.from({ length: frames }, (_, k) => { const ok = !v.back.includes(k), W = Math.min(68, 272 / frames), B = W * 0.8, z = B / 54, X = 20 + k * W, M = X + B / 2; return <g key={k}>{W >= 24 && <T x={M} y={42}>{k + 1}</T>}<D k={ok ? 'sel' : 'off'} w={5} d={box(X, 70, B, 96)} /><D w={6} d={`M${X - 6 * z} 64H${X + B + 6 * z}`} />{ok ? <D k="go" w={7 * Math.max(z, 0.5)} d={`M${M - 15 * z} 118L${M - 4 * z} ${118 + 12 * z}L${M + 15 * z} ${118 - 14 * z}`} /> : <D k="bad" w={7 * Math.max(z, 0.5)} d={`M${M - 12 * z} ${118 - 12 * z}L${M + 12 * z} ${118 + 12 * z}M${M + 12 * z} ${118 - 12 * z}L${M - 12 * z} ${118 + 12 * z}`} />}</g>; })}{none ? <Cross x={350} y={110} /> : <Done x={306} y={110} />}</>
        : <><Dot x={110} y={98} r={84} k="sheet" w={7} />{s === 'prep' ? <><D w={7} d="M60 98H160" /><Marks all={checks} on={v.on} /></> : <>{v.w !== null && <D k={over ? 'off' : 'sel'} w={4} d={`M50 ${98 + (most - v.w) * 8}H170V158H50Z`} />}<D w={5} d="M110 40V158M98 58H122M98 78H122M98 118H122M98 138H122" /><D k="bad" w={6} d="M62 98H158" />{s === 'blur' && <D k="soft" w={16} d="M56 84H164M56 108H164" />}
          <T x={316} y={60}>{v.w === null ? '안 잼' : `${v.w}%`}</T>{Array.from({ length: frames }, (_, k) => <D key={k} k={k < v.i ? 'full' : k === v.i ? 'sel' : 'sheet'} w={k === v.i ? 7 : 4} d={box(226 + k * Math.min(46, 184 / frames), 104, Math.min(46, 184 / frames) * 0.74, 60)} />)}</>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'prep', on: [] })}>안 들었고 뺀 지 오래됐어요</Btn><Btn onClick={() => go({ step: 'no' })}>들었거나 모르겠어요</Btn></>}
      {s === 'no' && <><Btn main onClick={() => go(start)}>다음 벌통 보기</Btn><Btn onClick={() => go({ step: 'ask' })}>잘못 눌렀어요</Btn></>}
      {s === 'prep' && <><Ticks legend="재기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'read', i: 0, take: 0, back: [], w: null })}>판마다 재기</Btn></>}
      {s === 'read' && <><Reading name="수분" n={v.w} base={18} min={12} max={30} step={0.5} unit="%" thumb={thumb} onSet={(w) => go({ w }, false)} /><Btn main off={v.w === null} onClick={() => (over ? go({ step: 'wet' }) : next(true))}>쟀어요</Btn><Btn onClick={() => go({ step: 'blur' })}>선이 흐려요</Btn></>}
      {s === 'blur' && <Btn main onClick={() => go({ step: 'read', w: null })}>닦고 다시 올렸어요</Btn>}
      {s === 'wet' && <><Btn main onClick={() => next(false)}>돌려놨어요</Btn><Btn onClick={() => go({ step: 'read', w: null })}>잘못 쟀어요</Btn></>}
      {s === 'done' && <Btn main onClick={() => go(start)}>다음 벌통 보기</Btn>}
      {((s === 'read' && v.i > 0) || s === 'done') && <Btn onClick={() => go({ step: 'read', i: 0, take: 0, back: [], w: null })}>처음 판부터 다시 재기</Btn>}
    </Page>
  );
}

/* ── 약 스트립 날 세기 ── */

/** 넣은 수와 뺀 수가 같아야 끝난다. 약이 든 동안 받은 꿀은 따로 표시한다. */
export function StripDays({ thumb = false, least = 42, most = 56, rest = 14 }: P & { /** 가장 짧은 날 */ least?: number; /** 가장 긴 날 */ most?: number; /** 뺀 다음 꿀 받을 통을 얹기까지 기다릴 날 */ rest?: number } = {}) {
  type Step = 'ask' | 'box' | 'put' | 'in' | 'pull' | 'find' | 'rest' | 'done' | 'mark' | 'fix';
  type V = { step: Step; from: Step; put: number | null; out: number | null; d: number; r: number };
  const start: V = { step: 'ask', from: 'ask', put: null, out: null, d: 0, r: 0 };
  const desk = useDesk<V>(() => start, at<V>({ box: { step: 'box' }, put: { step: 'put' }, early: { step: 'in', put: 2, d: 14 }, due: { step: 'in', put: 2, d: least }, over: { step: 'in', put: 2, d: most + 7 }, pull: { step: 'pull', put: 2, out: 1, d: least }, find: { step: 'find', put: 2, out: 1, d: least }, rest: { step: 'rest', put: 2, out: 2, d: least, r: 7 }, rested: { step: 'rest', put: 2, out: 2, d: least, r: rest }, done: { step: 'done', put: 2, out: 2, d: least, r: rest }, mark: { step: 'mark', from: 'in', put: 2, d: 14 }, fix: { step: 'fix', from: 'in', put: 2, d: 14 } })), { v, go } = desk, s = v.step;
  const due = v.d >= least, over = v.d > most, free = v.r >= rest, bad = s === 'box' || s === 'mark' || s === 'find' || (s === 'in' && over), inside = s === 'in' || s === 'pull' || s === 'find', stuck = (v.put ?? 0) - (v.out ?? 0);
  const say = { ask: '꿀 받을 통이 얹혀 있나요?', box: '통을 내린 다음에 넣어요', put: '장갑을 끼고 수를 세며 넣어요', in: over ? '너무 오래 뒀어요. 바로 빼요' : due ? '이제 스트립을 빼요' : '아직 빼지 않아요', pull: '넣은 수만큼 세며 빼요', find: '바닥과 판 사이를 찾아봐요', rest: free ? '정한 날이 지났어요' : '아직 꿀 받을 통을 얹지 않아요', done: '이 벌통은 마쳤어요', mark: '이 꿀은 먹지도 팔지도 않아요', fix: '넣은 수를 다시 적어요' }[s];
  const sub = { ask: '약이 든 동안에는 꿀을 받지 않아요', box: '꿀이 들어오는 때면 이번에는 넣지 않아요', put: '벌이 모인 판 사이에 걸어요. 약 봉투에 적힌 수를 넘지 않아요', in: over ? `${most}일을 넘기면 응애가 약에 견디게 될 수 있어요` : due ? `${most}일을 넘기지 않아요` : `${least - v.d}일 남았어요. 약 봉투에 적힌 날이 먼저예요`, pull: v.out === null ? `넣은 것은 ${v.put}개예요` : stuck ? `${stuck}개가 아직 안에 있어요` : '다 뺐어요. 종이에 싸서 버려요', find: '밀랍에 묻혀 있을 수 있어요. 찾을 때까지 끝내지 않아요', rest: free ? '약 봉투에 적힌 날도 지났는지 봐요' : `${rest - v.r}일 남았어요`, done: '응애가 줄었는지 다시 세어 봐요', mark: '통을 내리고 겉에 약이 든 날을 적어요', fix: '지난 날은 그대로 둬요' }[s];
  const tail = s === 'rest' || s === 'done';
  return (
    <Page desk={desk} thumb={thumb} more={{ box: '통이 얹혀 있음', put: '넣는 중', early: '아직 이름', due: '뺄 때', over: '너무 오래 둠', pull: '빼는 중', find: '하나가 안 보임', rest: '꿀 받기 전', rested: '날이 지남', done: '마침', mark: '꿀을 표시함', fix: '넣은 수 고치기' }} off="넣은 날은 이 기기에 남아 있어요." over="응애 약 스트립" say={say} sub={sub} big={bad} h={196}
      label={{ ask: '벌통에 꿀 받을 통이 있는지 묻는 중', box: '꿀 받을 통이 얹혀 있어 넣지 않음', put: `넣은 수 ${v.put === null ? '안 셈' : `${v.put}개`}`, in: `넣은 수 ${v.put}개. 지난 날 ${v.d}일, 가장 짧은 날 ${least}일, 가장 긴 날 ${most}일`, pull: `넣은 수 ${v.put}개, 뺀 수 ${v.out === null ? '안 셈' : `${v.out}개`}`, find: `넣은 수 ${v.put}개, 뺀 수 ${v.out ?? 0}개. 안 보이는 것을 찾는 중`, rest: `다 뺀 다음 지난 날 ${v.r}일, 정한 날 ${rest}일`, done: '스트립을 다 빼고 정한 날도 지남', mark: '약이 든 벌통에서 받은 꿀을 따로 표시함', fix: `넣은 수 ${v.put}개` }[s]}
      pic={<><D w={6} d="M10 184H410" /><Hive x={100} k={bad ? 'off' : 'sheet'} top={s === 'box' || s === 'mark' ? 'off' : s === 'done' ? 'sel' : undefined} />{s === 'ask' && <><D k="soft" dash w={5} d={box(50, 50, 100, 36)} /><T x={290} y={98}>?</T></>}
        {inside && Array.from({ length: Math.max(0, stuck) }, (_, k) => <D key={k} k={over || s === 'find' ? 'bad' : 'go'} w={9} d={`M${64 + k * 14} 118V150`} />)}{s === 'mark' && <Cross x={300} y={98} />}{s === 'box' && <D k="bad" w={8} d="M100 50V14M84 30L100 12L116 30" />}
        {(s === 'put' || s === 'fix') && (v.put === null ? <T x={290} y={98}>안 셈</T> : Array.from({ length: v.put }, (_, k) => <D key={k} k="sel" w={5} d={box(200 + k * 20, 60, 12, 84)} />))}
        {s === 'in' && <><Bar x={196} end={400} y={124} part={v.d / most} k={over ? 'bad' : 'go'} /><D w={6} d={`M${196 + (204 * least) / most} 106V142M400 106V142`} /><T x={298} y={80}>{`${v.d}일`}</T><T x={196 + (204 * least) / most - 10} y={162}>{`${least}`}</T><T x={392} y={162}>{`${most}`}</T></>}
        {(s === 'pull' || s === 'find') && Array.from({ length: v.put ?? 0 }, (_, k) => <D key={k} k={k < (v.out ?? 0) ? 'sel' : 'soft'} dash={k >= (v.out ?? 0)} w={5} d={box(200 + k * 20, 60, 12, 84)} />)}{s === 'find' && <><Dot x={340} y={84} r={30} w={7} k="soft" /><D w={9} d="M361 106L386 134" /></>}
        {tail && (s === 'done' ? <Done x={300} y={98} /> : <Fill n={v.r} want={rest} word={`${v.r} / ${rest}일`} x={196} />)}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'put', put: null })}>없어요</Btn><Btn onClick={() => go({ step: 'box' })}>얹혀 있어요</Btn></>}
      {s === 'box' && <><Btn main onClick={() => go({ step: 'put', put: null })}>통을 내렸어요</Btn><Btn onClick={() => go(start)}>이번에는 넣지 않아요</Btn></>}
      {s === 'put' && <><Reading name="넣은 수" n={v.put} base={1} min={1} max={10} step={1} unit="개" none="안 셈" thumb={thumb} onSet={(put) => go({ put }, false)} /><Btn main off={v.put === null} onClick={() => go({ step: 'in', d: 0 })}>넣었어요</Btn></>}
      {s === 'in' && <><Count name="지난 날" n={v.d} max={most + 28} step={7} unit="일" thumb={thumb} onSet={(d) => go({ d }, false)} /><Btn main={due} onClick={() => go({ step: 'pull', out: null })}>{due ? '빼기 시작했어요' : '먼저 빼야 해요'}</Btn></>}
      {s === 'fix' && <><Reading name="넣은 수" n={v.put} base={1} min={1} max={10} step={1} unit="개" none="안 셈" thumb={thumb} onSet={(put) => go({ put }, false)} /><Btn main onClick={() => go({ step: v.from, out: null })}>고쳤어요</Btn></>}
      {s === 'pull' && <><Reading name="뺀 수" n={v.out} base={1} min={0} max={v.put ?? 1} step={1} unit="개" none="안 셈" thumb={thumb} onSet={(out) => go({ out }, false)} /><Btn main off={v.out === null || stuck > 0} onClick={() => go({ step: 'rest', r: 0 })}>다 뺐어요</Btn><Btn onClick={() => go({ step: 'find' })}>안 보이는 것이 있어요</Btn><Btn onClick={() => go({ step: 'in', out: null })}>잘못 눌렀어요</Btn></>}
      {s === 'find' && <><Btn main onClick={() => go({ step: 'pull' })}>찾았어요, 다시 세기</Btn><Btn onClick={() => go({ step: 'fix', from: 'pull' })}>넣은 수 고치기</Btn></>}
      {s === 'rest' && <Count name="뺀 다음 지난 날" n={v.r} max={rest + 28} step={7} unit="일" thumb={thumb} onSet={(r) => go({ r }, false)} />}
      {s === 'rest' && free && <Btn main onClick={() => go({ step: 'done' })}>약 봉투의 날도 지났어요</Btn>}
      {(s === 'in' || s === 'pull') && <Btn onClick={() => go({ step: 'fix', from: s })}>넣은 수 고치기</Btn>}
      {(inside || (s === 'rest' && !free)) && <Btn onClick={() => go({ step: 'mark', from: s })}>꿀 받을 통을 얹었어요</Btn>}
      {s === 'mark' && <><Btn main onClick={() => go({ step: v.from })}>내리고 표시했어요</Btn><Btn onClick={() => go({ step: v.from })}>잘못 눌렀어요</Btn></>}
      {s === 'done' && <Btn main onClick={() => go(start)}>다음 벌통 보기</Btn>}
    </Page>
  );
}

/* ── 분봉 떼 담기 ── */

const CLEAR = ['땅 주인이 담아도 된대요', '둘레에 있는 분이 물러났어요', '그물 모자와 장갑을 썼어요'];

/** 사다리 없이 닿을 때만 담는다. 벌이 가지로 돌아가면 여왕벌이 밖에 있는 것으로 본다. */
export function SwarmBox({ thumb = false, weeks = 6, checks = CLEAR, number = '119' }: P & { /** 따로 떨어뜨려 둘 주 */ weeks?: number; checks?: string[]; number?: string } = {}) {
  type Step = 'reach' | 'high' | 'clear' | 'shake' | 'gap' | 'back' | 'dusk' | 'apart' | 'stung' | 'call' | 'press' | 'end';
  type V = { step: Step; /** 쏘이기 전에 하던 일 */ from: Step; on: string[]; /** 숨이 멎은 적이 있다 */ faint: boolean };
  const start: V = { step: 'reach', from: 'reach', on: [], faint: false };
  const desk = useDesk<V>(() => start, at<V>({ high: { step: 'high' }, clear: { step: 'clear', on: checks.slice(0, 1) }, shake: { step: 'shake' }, gap: { step: 'gap' }, back: { step: 'back' }, dusk: { step: 'dusk' }, apart: { step: 'apart' }, stung: { step: 'stung', from: 'shake' }, call: { step: 'call', from: 'shake' }, press: { step: 'press', from: 'shake' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, hurt = s === 'stung' || s === 'call' || s === 'press', bad = s === 'high' || hurt, boxed = s === 'dusk' || s === 'apart' || s === 'end';
  const say = { reach: '사다리 없이 손이 닿나요?', high: '담지 않고 사람만 물러나요', clear: left ? '털기 전에 둘레를 봐요' : '상자를 바로 아래에 대요', shake: '가지를 한 번에 세게 털어요', gap: '벌이 어디로 가나요?', back: '여왕벌이 아직 밖에 있어요', dusk: '저녁까지 그 자리에 둬요', apart: '다른 벌통과 떨어뜨려 둬요', stung: '숨이 차거나 온몸에 두드러기가 났나요?', call: `${number}에 전화하고 눕혀요`, press: '가슴을 눌러요', end: '떼를 담았어요' }[s];
  const sub = { reach: '전깃줄이 가까운지도 봐요', high: `${number}나 잘 아는 분께 물어요. 벌 떼는 스스로 떠나기도 해요`, clear: left ? `볼 것이 ${left}가지 남았어요` : '아래에 천을 깔면 떨어진 벌을 모으기 쉬워요', shake: '여러 번 흔들면 벌이 날아올라요', gap: '틈에서 꽁무니를 들고 날개를 치는지 봐요', back: '다시 뭉칠 때까지 기다렸다가 한 번 더 털어요', dusk: '틈을 조금 열고 그늘을 만들어 줘요. 상자 속은 쉽게 뜨거워져요', apart: `어디서 온 떼인지 몰라요. ${weeks}주 동안 병이 없는지 봐요`, stung: '물러나서 침부터 긁어내요', call: '다리를 올리고 혼자 두지 않아요', press: `${number}에 알리고 제세동기를 가져오게 해요`, end: '며칠 뒤 알이 보이는지 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ high: '너무 높음', clear: '둘레 보기', shake: '터는 중', gap: '틈 보기', back: '가지로 돌아감', dusk: '저녁 기다림', apart: '옮기는 중', stung: '누가 쏘임', call: '전화함', press: '숨을 안 쉼', end: '담음' }} off={`한 일은 이 기기에 남아 있어요. 전화는 인터넷이 없어도 돼요.`} over="분봉한 벌 떼" say={say} sub={sub} big={bad} h={196}
      label={{ reach: '가지에 벌 떼가 뭉쳐 있음', high: '떼가 높은 데 있어 담지 않음', clear: `둘레를 보는 중. 본 것 ${checks.length - left}가지, 안 본 것 ${left}가지`, shake: '떼 아래에 상자를 댐', gap: '상자의 틈을 보는 중', back: '벌이 가지로 돌아감', dusk: '상자를 그늘에 두고 저녁을 기다림', apart: '상자를 다른 벌통과 떨어진 데로 옮기는 중', stung: '누가 쏘임. 숨이 찬지 여쭙는 중', call: '전화하고 눕힘', press: '숨을 안 쉼. 가슴을 누르는 중', end: '떼를 담아 따로 둠' }[s]}
      pic={<><D w={6} d="M10 186H410" />
        {hurt ? <>{s !== 'stung' ? <><Lie x={120} y={156} k="off" />{s === 'press' && <Guy x={120} y={134} k="sheet" />}</> : <><Guy x={110} y={182} k="off" /><Bee x={170} y={80} k="off" /></>}{s !== 'stung' ? <Ring x={320} y={56} no={number} /> : <T x={320} y={98}>?</T>}</> : <>
          <D w={10} d="M20 186V12M20 34H190" /><D k="soft" w={6} d="M60 34L76 14M110 34L126 14" />
          {!boxed && <><D k={s === 'high' ? 'off' : s === 'gap' ? 'soft' : 'sel'} dash={s === 'gap'} w={5} d="M104 36H166Q176 70 154 98Q136 114 118 98Q94 70 104 36Z" />{s !== 'gap' && <><Bee x={134} y={56} /><Bee x={126} y={80} /></>}</>}
          {(s === 'shake' || s === 'gap' || s === 'back' || (s === 'clear' && !left)) && <><D k="sheet" w={6} d={box(84, 130, 104, 54)} /><D w={8} d="M114 158H158" /></>}{s === 'shake' && <Down x={220} y={66} />}{s === 'gap' && <><Bee x={214} y={150} /><D k="go" w={7} d="M262 150H238M248 138L236 150L248 162" /><T x={330} y={98}>?</T></>}{s === 'back' && <D k="bad" w={8} d="M220 150V66M202 86L220 64L238 86" />}
          {boxed && <><D k={s === 'dusk' ? 'sel' : 'sheet'} w={6} d={box(70, 112, 124, 72)} /><D k="body" w={6} d={box(62, 98, 140, 14)} /><D w={8} d="M108 158H156" /></>}{s === 'dusk' && <><D k="body" w={6} d="M292 130A44 44 0 0 1 380 130Z" /><D w={6} d="M270 132H402" /></>}{s === 'apart' && <><Hive x={350} /><D k="go" w={7} d="M220 150H278M234 136L218 150L234 164M264 136L280 150L264 164" /></>}{s === 'end' && <Done x={312} y={98} />}
          {s === 'high' && <Cross x={312} y={98} />}{s === 'reach' && <><Guy x={250} y={184} k="sheet" /><T x={336} y={98}>?</T></>}{s === 'clear' && <Marks all={checks} on={v.on} />}</>}</>}>
      {s === 'reach' && <><Btn onClick={() => go({ step: 'clear', on: [] })}>손이 닿아요</Btn><Btn onClick={() => go({ step: 'high' })}>높거나 전깃줄이 가까워요</Btn></>}
      {s === 'high' && <><Btn onClick={() => go({ step: 'reach' })}>낮은 데로 옮겨 앉았어요</Btn><Btn onClick={() => go(start)}>떼가 떠났어요</Btn></>}
      {s === 'clear' && <><Ticks legend="털기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'shake' })}>상자를 댔어요</Btn></>}
      {s === 'shake' && <Btn main onClick={() => go({ step: 'gap' })}>털었어요</Btn>}
      {s === 'gap' && <><Btn onClick={() => go({ step: 'dusk' })}>상자로 들어가요</Btn><Btn onClick={() => go({ step: 'back' })}>가지로 돌아가요</Btn></>}
      {s === 'back' && <><Btn main onClick={() => go({ step: 'gap' })}>다시 털었어요</Btn><Btn onClick={() => go({ step: 'high' })}>더 높은 데로 갔어요</Btn><Btn onClick={() => go(start)}>떼가 떠났어요</Btn></>}
      {s === 'dusk' && <><Btn main onClick={() => go({ step: 'apart' })}>저녁이 됐고 다 들어갔어요</Btn><Btn onClick={() => go({ step: 'back' })}>벌이 다시 나와요</Btn></>}
      {s === 'apart' && <Btn main onClick={() => go({ step: 'end' })}>떨어진 데로 옮겼어요</Btn>}
      {s === 'end' && <Btn main onClick={() => go(start)}>다음 떼 보기</Btn>}
      {!hurt && <Btn onClick={() => go({ step: 'stung', from: s })}>누가 쏘였어요</Btn>}
      {s === 'stung' && <><Btn onClick={() => go({ step: v.from })}>쏘인 데만 아프대요</Btn><Btn onClick={() => go({ step: 'call', faint: false })}>그렇거나 모르겠어요</Btn></>}
      {s === 'call' && <><Btn main onClick={() => go({ step: v.from })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'stung' })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'call', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: v.from })}>구급대에 맡겼어요</Btn></>}
    </Page>
  );
}

/* ── 벌이 한꺼번에 죽었을 때 ── */

const SHOTS = ['벌통 앞에 죽은 벌', '벌통과 둘레 논밭', '본 날짜와 시각 적기'];

/** 사람의 몸부터 묻는다. 치우기 전에 찍고, 담은 벌은 바로 얼린다. 까닭을 정하지 않는다. */
export function BeeLoss({ thumb = false, want = 300, checks = SHOTS, office = '시·군 축산 부서', number = '119' }: P & { /** 담을 벌 수 */ want?: number; checks?: string[]; /** 알릴 데 */ office?: string; number?: string } = {}) {
  type Step = 'ask' | 'away' | 'shot' | 'get' | 'ice' | 'tell' | 'keep' | 'end' | 'sick';
  type V = { step: Step; from: Step; on: string[]; n: number | null };
  const start: V = { step: 'ask', from: 'ask', on: [], n: null };
  const desk = useDesk<V>(() => start, at<V>({ away: { step: 'away' }, shot: { step: 'shot', on: checks.slice(0, 1) }, get: { step: 'get' }, some: { step: 'get', n: 150 }, full: { step: 'get', n: want }, ice: { step: 'ice', n: want }, few: { step: 'ice', n: 100 }, tell: { step: 'tell', n: want }, keep: { step: 'keep', n: want }, end: { step: 'end', n: want }, sick: { step: 'sick' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, n = v.n ?? 0, few = v.n !== null && n < want, bad = s === 'away' || s === 'sick';
  const say = { ask: '지금 둘레에서 약을 치고 있나요?', away: '바람을 등지고 모두 물러나요', shot: left ? '치우기 전에 사진부터 찍어요' : '이제 죽은 벌을 담아요', get: '장갑을 끼고 새 통에 담아요', ice: '담은 벌을 바로 얼려요', tell: `${office}에 알려요`, keep: '보러 올 때까지 그대로 둬요', end: '적어 둔 것을 함께 보관해요', sick: `${number}에 전화하고 옷을 갈아입혀요` }[s];
  const sub = { ask: '안개나 낯선 냄새가 있는지 봐요', away: '벌통은 나중에 봐요. 얼굴과 손을 씻어요', shot: left ? `남길 것이 ${left}가지 있어요` : '벌통은 아직 열지 않아요', get: few ? `${want - n}마리쯤 더 있으면 좋아요` : v.n === null ? `${want}마리쯤, 종이컵 반 컵이에요` : '통에 날짜와 벌통 번호를 적어요', ice: few ? '적게 담았다고 통에 적어요. 냉동실이 없으면 얼음통에 넣어요' : '냉동실이 없으면 얼음통에 넣어요. 늦으면 까닭을 못 찾아요', tell: '몇 통이 언제부터 그런지 말해요. 까닭은 정하지 않아요', keep: '벌통을 치우지 않고 꿀도 뜨지 않아요', end: '남은 벌통도 며칠 동안 앞을 봐요', sick: '비누와 물로 씻기고, 무슨 약인지 알면 말해 줘요' }[s];
  const dead = [[150, 176], [176, 168], [198, 180], [224, 170], [166, 156], [210, 156], [244, 182]];
  return (
    <Page desk={desk} thumb={thumb} more={{ away: '약을 치는 중', shot: '사진 찍는 중', get: '아직 안 담음', some: '담는 중', full: '다 담음', ice: '얼리는 중', few: '적게 담음', tell: '알리는 중', keep: '그대로 둠', end: '보고 감', sick: '아픈 분이 있음' }} off={`남긴 것은 이 기기에 있어요. 전화는 인터넷이 없어도 돼요.`} over="죽은 벌" say={say} sub={sub} big={bad} h={196}
      label={{ ask: '벌통 앞에 벌이 많이 죽어 있음', away: '약을 치고 있어 물러나는 중', shot: `사진을 찍는 중. 남긴 것 ${checks.length - left}가지, 남길 것 ${left}가지`, get: `담은 벌 ${v.n === null ? '안 셈' : `${n}마리`}, 정한 수 ${want}마리`, ice: `담은 벌 ${n}마리를 얼리는 중${few ? '. 정한 수보다 적음' : ''}`, tell: '얼린 다음 알리는 중', keep: '알리고 벌통을 그대로 둠', end: '보러 왔다 감', sick: '어지럽거나 토하는 분이 있음' }[s]}
      pic={<><D w={6} d="M10 190H410" />
        {s === 'sick' ? <><Lie x={130} y={160} k="off" /><Ring x={320} y={56} no={number} /></> : s === 'ice' ? <><D k="sel" w={6} d={box(40, 30, 130, 158)} /><D w={6} d="M40 86H170M56 46V70M56 102V132" /><D k="sheet" w={5} d={box(84, 118, 64, 54)} /><Bee x={116} y={148} k="off" /><D k="go" w={7} d="M270 54V142M232 76L308 120M308 76L232 120" />{few && <T x={270} y={172}>적음</T>}</> : <>
          <Hive x={74} y={188} k={s === 'keep' || s === 'end' ? 'sel' : 'sheet'} />{dead.map(([a, b]) => <Bee key={a} x={a} y={b} k="off" />)}
          {s === 'ask' && <T x={336} y={90}>?</T>}{s === 'away' && <><D k="soft" w={10} d="M150 30Q190 14 230 30Q270 46 310 30M170 62Q210 46 250 62Q290 78 330 62" /><Guy x={340} y={186} k="off" /><D k="go" w={7} d="M368 120H404M390 104L406 120L390 136" /></>}{s === 'shot' && <><D k="sheet" w={6} d={phone(196, 48, 96, 64, 10)} /><D w={6} d="M224 48V36H262V48" /><Dot x={244} y={82} r={18} w={6} k="soft" /><Marks all={checks} on={v.on} /></>}
          {s === 'get' && (v.n === null ? <T x={336} y={98}>안 셈</T> : <Fill n={n} want={want} word={`${n} / ${want}`} x={276} />)}{s === 'tell' && <><D k="sheet" w={6} d={phone(310, 36, 64, 118, 12)} /><D k="go" w={7} d="M284 74Q270 96 284 118M264 60Q242 96 264 132" /></>}{s === 'keep' && <D k="bad" dash w={6} d="M10 92H266V186" />}{s === 'end' && <Done x={312} y={90} />}</>}</>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'shot', on: [] })}>아니에요, 냄새도 없어요</Btn><Btn onClick={() => go({ step: 'away' })}>그렇거나 모르겠어요</Btn></>}
      {s === 'away' && <Btn main onClick={() => go({ step: 'ask' })}>물러났다가 다시 왔어요</Btn>}
      {s === 'shot' && <><Ticks legend="남긴 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'get', n: null })}>죽은 벌 담기</Btn></>}
      {s === 'get' && <><Reading name="담은 벌" n={v.n} base={50} min={50} max={want * 2} step={50} unit="마리" none="안 셈" thumb={thumb} onSet={(x) => go({ n: x }, false)} /><Btn main off={v.n === null} onClick={() => go({ step: 'ice' })}>{few ? '이만큼밖에 없어요' : '담았어요'}</Btn></>}
      {s === 'ice' && <Btn main onClick={() => go({ step: 'tell' })}>얼렸어요</Btn>}
      {s === 'tell' && <Btn main onClick={() => go({ step: 'keep' })}>알렸어요</Btn>}
      {s === 'keep' && <Btn main onClick={() => go({ step: 'end' })}>보러 왔다 갔어요</Btn>}
      {s === 'end' && <Btn main onClick={() => go(start)}>다음에 볼 때 처음부터</Btn>}
      {s !== 'sick' && <Btn onClick={() => go({ step: 'sick', from: s })}>어지럽거나 토하는 분이 있어요</Btn>}
      {s === 'sick' && <><Btn main onClick={() => go({ step: v.from })}>구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.from })}>잘못 눌렀어요</Btn></>}
    </Page>
  );
}

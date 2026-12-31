import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Line, Off, comma, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Fail, Hush, keep, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './hardware.css';

/*
 * WSDS 1.68.0 철물점·열쇠 8종.
 * 가게와 물건과 수는 지어낸 예시다. 버티는 무게와 한도, 나이 기준은 물건마다 다르고 앱이 넘긴다.
 * 화면은 물건이 괜찮다고 정하지 않고, 재거나 셈한 것을 쓴다. 손님을 의심하는 말을 쓰지 않는다.
 */

const Pic = ({ h, label, children }: { h: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>{children}</svg>;
const one = (n: number) => Math.round(n * 10) / 10;

/* ── 벽에 맞는 못 고르기 ── */

export type Fixing = { name: string; wall: string; /** 포장에 적힌 무게(kg) */ rated: number };
const FIXINGS: Fixing[] = [{ name: '콘크리트 칼블록과 나사', wall: '콘크리트', rated: 40 }, { name: '석고 보드 앵커', wall: '석고 보드', rated: 16 }, { name: '나무 나사', wall: '나무', rated: 40 }];

/** 벽부터 묻고 적힌 무게의 일부만 쓴다. 벽을 모르면 고르지 않는다. */
export function WallFix({ thumb = false, fixings = FIXINGS, share = 4, most = 4, studFrom = 8 }: P & { fixings?: Fixing[]; /** 적힌 무게를 이 수로 나눠 쓴다 */ share?: number; /** 한 물건에 박는 가장 많은 수 */ most?: number; /** 석고 보드에서 기둥에 박는 무게(kg) */ studFrom?: number } = {}) {
  type V = { step: 'wall' | 'tile' | 'tap' | 'weigh' | 'wires' | 'done' | 'photo' | 'head'; wall: string; kg: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'wall', wall: '', kg: 6 }), (s) => (({ tile: { step: 'tile' }, tap: { step: 'tap' }, weigh: { step: 'weigh', wall: '콘크리트', kg: 15 }, stud: { step: 'weigh', wall: '석고 보드', kg: 20 }, much: { step: 'weigh', wall: '나무', kg: 55 }, wires: { step: 'wires', wall: '콘크리트', kg: 15 }, done: { step: 'done', wall: '콘크리트', kg: 15 }, photo: { step: 'photo' }, head: { step: 'head' } }) as Record<string, Partial<V>>)[s] ?? {});
  const f = fixings.find((x) => x.wall === v.wall), each = f ? one(f.rated / share) : 1, n = Math.ceil(v.kg / each), stud = v.wall === '석고 보드' && v.kg >= studFrom, much = !stud && n > most;
  const say = { wall: '어떤 벽에 거나요?', tile: '타일 뒤는 무엇인가요?', tap: '벽을 두드려 봐요', weigh: stud ? '벽 속 기둥에 박아요' : much ? '이 못으로는 모자라요' : `${f?.name} ${n}개`, wires: '뚫기 전에 말해 줘요', done: stud ? '기둥 찾는 것과 나무 나사를 줘요' : `${f?.name} ${n}개를 줘요`, photo: '벽을 알아보고 다시 와요', head: '여기서 고르지 않아요' }[v.step];
  const sub = { wall: '벽마다 버티는 못이 달라요', tile: '타일만으로는 버티지 못해요', tap: '통통 울리면 석고 보드, 딱딱하면 콘크리트일 때가 많아요', weigh: stud ? `석고 보드에 ${studFrom}kg부터는 못을 늘리지 않아요` : much ? `${v.kg}kg이면 ${n}개가 들어요. 선반 받침처럼 다른 길을 찾아요` : `하나에 ${each}kg씩 셈했어요. 적힌 ${f?.rated}kg을 다 쓰지 않아요`, wires: '벽 속에 전선과 물관이 있을 수 있어요', done: `${v.kg}kg까지 셈했어요. 더 무거우면 다시 셈해요`, photo: '구멍에서 나온 가루나 벽 옆면 사진을 가져오게 해요', head: '천장과 머리 위는 달아 주는 사람에게 맡겨요' }[v.step];
  const pick = (wall: string) => go({ wall, step: 'weigh' }), hollow = v.wall === '석고 보드', known = !!v.wall;
  return (
    <States demo={demo} thumb={thumb} more={{ tile: '타일', tap: '벽을 모름', weigh: '무게 넣기', stud: '석고에 무거움', much: '못이 모자람', wires: '전선 말하기', done: '골랐음', photo: '그래도 모름', head: '머리 위' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={known ? `${v.wall} 벽, ${v.kg}kg` : '벽에 걸 못 찾기'} title={say} sub={sub} big={stud || much || v.step === 'head'} />
        <Off demo={demo} text="받아 둔 물건 표로 셈해요." />
        <Pic h={190} label={known ? `옆에서 자른 ${v.wall} 벽. ${stud ? '못이 벽 속 기둥까지 들어가요' : '못이 벽에 들어가요'}` : '옆에서 자른 벽. 벽 속은 아직 몰라요'}>
          {hollow ? <><rect className="hw-void" x="40" y="12" width="130" height="166" /><rect className="md-cloth" x="170" y="12" width="34" height="166" />{stud && <rect className="hw-stud" x="62" y="46" width="108" height="60" />}</> : <rect className={known ? 'md-cloth' : 'hw-void'} x="40" y="12" width="164" height="166" />}
          {known ? <><path className="hw-fix" d={`M${stud ? 84 : hollow ? 150 : 100} 76H238`} /><path className="hw-hang" d="M232 76L290 108M348 108L290 108" /><rect className="hw-load" x="262" y="108" width="100" height="62" /><text className="hw-inv" x="312" y="147" textAnchor="middle">{v.kg}kg</text></> : <text className="gl-big" x="122" y="112" textAnchor="middle">?</text>}
          {stud && <text className="dr-word" x="114" y="100" textAnchor="middle">기둥</text>}
        </Pic>
        {!thumb && v.step === 'wall' && <>{fixings.map((x) => <Btn key={x.wall} onClick={() => pick(x.wall)}>{x.wall}</Btn>)}<Btn onClick={() => go({ step: 'tile' })}>타일</Btn><Btn onClick={() => go({ step: 'tap' })}>모르겠어요</Btn><Btn onClick={() => go({ step: 'head' })}>천장이나 머리 위에 걸어요</Btn></>}
        {!thumb && (v.step === 'tap' || v.step === 'tile') && <><div className="gy-two"><Btn onClick={() => pick('콘크리트')}>{v.step === 'tap' ? '딱딱해요' : '콘크리트'}</Btn><Btn onClick={() => pick('석고 보드')}>{v.step === 'tap' ? '통통 울려요' : '석고 보드'}</Btn></div><Btn onClick={() => go({ step: v.step === 'tap' ? 'photo' : 'tap' })}>그래도 모르겠어요</Btn></>}
        {!thumb && v.step === 'weigh' && <><Count name="걸 것의 무게" n={v.kg} min={1} max={80} unit="kg" thumb={thumb} onSet={(kg) => go({ kg }, false)} />{!much && <Btn main onClick={() => go({ step: 'wires' })}>{stud ? '기둥에 박을 것 고르기' : `${n}개로 고르기`}</Btn>}<Btn onClick={() => go({ step: 'wall', wall: '' })}>벽 다시 고르기</Btn></>}
        {!thumb && v.step === 'wires' && <><Line icon="warning" warn>콘센트와 수도꼭지 위아래는 뚫지 않아요</Line><Btn main onClick={() => go({ step: 'done' })}>말해 줬어요</Btn></>}
        {!thumb && ['done', 'photo', 'head'].includes(v.step) && <Btn onClick={() => go({ step: 'wall', wall: '', kg: 6 })}>처음부터 다시 고르기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 볼트 짝 맞추기 ── */

export type Bolt = { name: string; /** 굵기(mm) */ d: number; /** 견본 자에 적힌 산 간격 */ pitch: string };
const BOLTS: Bolt[] = [{ name: 'M5', d: 5, pitch: '0.8mm' }, { name: 'M6', d: 6, pitch: '1mm' }, { name: '1/4인치', d: 6.35, pitch: '1인치에 20산' }, { name: '5/16인치', d: 7.94, pitch: '1인치에 18산' }, { name: 'M8', d: 8, pitch: '1.25mm' }, { name: 'M10', d: 10, pitch: '1.5mm' }];

/** 굵기만 보고 정하지 않고 산 간격으로 가른 다음 손으로 돌려 본다. */
export function BoltMatch({ thumb = false, bolts = BOLTS, turns = 3 }: P & { bolts?: Bolt[]; /** 손으로 돌려 볼 바퀴 */ turns?: number } = {}) {
  type V = { step: 'wide' | 'pitch' | 'head' | 'turn' | 'stuck' | 'done' | 'garage' | 'none'; d: number; pick: string; mark: string; n: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'wide', d: 7.9, pick: '', mark: '', n: 0 }), (s) => (({ pitch: { step: 'pitch' }, none: { step: 'none', d: 9 }, head: { step: 'head', pick: 'M8' }, turn: { step: 'turn', pick: 'M8', n: 1 }, stuck: { step: 'stuck', pick: 'M8' }, done: { step: 'done', pick: 'M8', mark: '8.8', n: turns }, garage: { step: 'garage' } }) as Record<string, Partial<V>>)[s] ?? {});
  const near = bolts.filter((b) => v.d >= b.d - 0.3 && v.d <= b.d + 0.1), names = near.map((b) => b.name).join(', '), strong = v.mark && v.mark !== '없음';
  const say = { wide: near.length > 1 ? `${near.length}가지가 비슷해요` : near.length ? `${names} 같아요` : '이 굵기는 없어요', pitch: '산 간격을 자로 맞춰요', head: '볼트 머리에 숫자가 있나요?', turn: `손으로 ${turns}바퀴 돌려요`, stuck: '멈추고 다시 재요', done: `${v.pick} 너트를 줘요`, garage: '정비소에서 맞추게 해요', none: '맞는 짝이 없어요' }[v.step];
  const sub = { wide: near.length > 1 ? `${names}. 눈으로는 가르지 못해요` : near.length ? '산 간격까지 봐야 알아요' : '나사산 바깥에서 다시 재 봐요', pitch: '산과 자가 빈틈없이 물리는 것을 골라요', head: '숫자가 클수록 센 볼트예요', turn: '공구를 쓰지 않아요. 걸리면 바로 멈춰요', stuck: '공구로 조이면 산이 뭉개져요', done: strong ? `머리에 ${v.mark}가 있는 것만 줘요. 낮은 것으로 바꾸지 않아요` : '손으로 끝까지 돌아갔어요', garage: '바퀴와 브레이크는 풀리면 사람이 다쳐요', none: '볼트를 맡기거나 비슷한 것을 억지로 끼우지 않아요' }[v.step];
  const start = { step: 'wide' as const, pick: '', mark: '', n: 0 }, hot = v.step === 'pitch';
  return (
    <States demo={demo} thumb={thumb} more={{ pitch: '산 간격', none: '짝이 없음', head: '머리 숫자', turn: '돌려 보기', stuck: '걸림', done: '찾았음', garage: '바퀴와 브레이크' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.pick ? `가져온 볼트, ${v.pick}` : `가져온 볼트, 굵기 ${v.d}mm`} title={say} sub={sub} big={v.step === 'stuck' || v.step === 'garage'} />
        <Off demo={demo} text="받아 둔 볼트 표로 찾아요." />
        <Pic h={170} label={`옆으로 눕힌 볼트. ${hot ? '산과 산 사이를 재요' : `굵기 ${v.d}mm`}`}>
          <path className="md-cloth" d="M36 34H84V126H36Z" /><rect className="md-cloth" x="84" y="54" width="232" height="52" />
          {Array.from({ length: 11 }, (_, i) => <path key={i} className="hw-thread" d={`M${116 + i * 18} 106L${126 + i * 18} 54`} />)}
          <path className="hw-size" data-k={v.step === 'wide' ? undefined : 'idle'} d="M340 54H362M340 106H362M351 54V106" />
          {v.step === 'wide' && <text className="md-num" x="366" y="88">{v.d}</text>}
          {hot && <><path className="hw-size" d="M188 122V142M206 122V142M182 132H212" /><text className="dr-word" x="197" y="163" textAnchor="middle">산 간격</text></>}
        </Pic>
        {!thumb && v.step === 'wide' && <><Count name="바깥 굵기" n={v.d} min={3} max={14} step={0.1} unit="mm" thumb={thumb} onSet={(d) => go({ d }, false)} /><Btn main off={!near.length} onClick={() => go({ step: 'pitch' })}>산 간격 재기</Btn><Btn onClick={() => go({ step: 'garage' })}>자동차 바퀴나 브레이크에 써요</Btn></>}
        {!thumb && hot && <><Chips legend="딱 물린 자" all={bolts.map((b) => b.pitch)} on={[]} onPick={(p) => { const b = near.find((x) => x.pitch === p); go(b ? { step: 'head', pick: b.name } : { step: 'none' }); }} /><Btn onClick={() => go({ step: 'none' })}>물리는 자가 없어요</Btn></>}
        {!thumb && v.step === 'head' && <Chips legend="머리 숫자" all={['없음', '8.8', '10.9']} on={[]} onPick={(mark) => go({ mark, step: 'turn', n: 0 })} />}
        {!thumb && v.step === 'turn' && <><p className="md-tries" aria-live="polite">{Array.from({ length: turns }, (_, i) => <i key={i} data-on={i < v.n ? '' : undefined} />)}<b>{turns}바퀴 가운데 {v.n}바퀴</b></p><Btn main onClick={() => go(v.n + 1 < turns ? { n: v.n + 1 } : { n: turns, step: 'done' }, v.n + 1 >= turns)}>한 바퀴 돌았어요</Btn><Btn onClick={() => go({ step: 'stuck' })}>걸려요</Btn></>}
        {!thumb && ['stuck', 'none', 'done', 'garage'].includes(v.step) && <Btn main={v.step === 'stuck'} onClick={() => go(start)}>{v.step === 'stuck' || v.step === 'none' ? '굵기부터 다시 재기' : '다른 볼트 찾기'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 열쇠 깎기 ── */

/** 깎아도 되는 열쇠인지 먼저 보고, 문에서 돌려 보기 전에는 맞는다고 하지 않는다. */
export function KeyCopy({ thumb = false }: P = {}) {
  type V = { step: 'mark' | 'ban' | 'other' | 'first' | 'copy' | 'wait' | 'cut' | 'given' | 'bad' | 'works'; same: boolean; clean: boolean; again: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'mark', same: false, clean: false, again: false }), (s) => (({ ban: { step: 'ban' }, other: { step: 'other' }, first: { step: 'first' }, copy: { step: 'copy' }, wait: { step: 'wait' }, cut: { step: 'cut', same: true }, given: { step: 'given' }, bad: { step: 'bad' }, again: { step: 'cut', again: true }, works: { step: 'works' } }) as Record<string, Partial<V>>)[s] ?? {});
  const say = { mark: '열쇠에 적힌 글을 봐요', ban: '이 열쇠는 깎지 않아요', other: '이 기계로 깎지 않아요', first: '처음 받은 열쇠인가요?', copy: '처음 열쇠로 깎는 편이 나아요', wait: '처음 열쇠를 기다려요', cut: v.again ? '처음 열쇠로 다시 깎아요' : '깎고 나서 겹쳐 봐요', given: '문에서 돌려 보게 해요', bad: '힘으로 돌리지 않아요', works: '문에서 돌아갔어요' }[v.step];
  const sub = { mark: '복제 금지나 등록된 열쇠라는 글이 있는지 봐요', ban: '열쇠를 관리하는 곳에 물어보게 해요', other: '카드 열쇠와 자동차 열쇠는 따로 등록해야 해요', first: '복사한 것을 또 복사하면 조금씩 어긋나요', copy: '이미 한 번 어긋났을 수 있어요', wait: '가져오면 이어서 깎아요', cut: '홈 자리가 하나라도 다르면 주지 않아요', given: '아직 맞는지는 몰라요. 처음 열쇠도 함께 가져가요', bad: '자물쇠가 상하거나 열쇠가 부러져요. 두 열쇠를 가져오게 해요', works: '잠그기와 열기를 모두 해 봤어요' }[v.step];
  const cut = ['cut', 'given', 'bad', 'works'].includes(v.step), start = { step: 'mark' as const, same: false, clean: false, again: false };
  const KEY = 'M176 62H372L390 80L372 98H352L342 84L328 98H310L298 82L284 98H264L254 88L240 98H176Z';
  return (
    <States demo={demo} thumb={thumb} more={{ ban: '복제 금지', other: '카드·자동차', first: '처음 열쇠인지', copy: '복사한 열쇠', wait: '기다림', cut: '깎는 중', given: '내줬음', bad: '안 돌아감', again: '다시 깎기', works: '돌아감' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="열쇠 하나 더 깎기" title={say} sub={sub} big={v.step === 'ban' || v.step === 'bad'} />
        <Off demo={demo} text="깎는 차례는 그대로 할 수 있어요." />
        <Pic h={160} label={cut ? '두 열쇠를 겹친 그림. 실선이 가져온 열쇠, 점선이 깎은 열쇠예요' : '가져온 열쇠'}>
          <path className="md-cloth" fillRule="evenodd" d="M100 14A66 66 0 1 1 99.9 14ZM74 62A18 18 0 1 0 74.1 62Z" /><path className="md-cloth" d={KEY} />
          {cut && <path className="hw-new" data-k={v.step === 'bad' ? 'off' : undefined} d={v.step === 'bad' ? 'M176 54H380L398 72L380 92H360L348 72L336 92H316L304 72L290 92H270L262 80L246 92H176Z' : 'M180 66H370L384 80L370 94H354L342 79L330 94H308L298 77L286 94H262L254 83L238 94H180Z'} />}
          {v.step === 'ban' && <path className="hw-size" data-k="off" d="M52 32L148 128" />}
        </Pic>
        {cut && <p className="dr-basis">실선이 가져온 열쇠, 점선이 깎은 열쇠예요.</p>}
        {!thumb && v.step === 'mark' && <><div className="gy-two"><Btn onClick={() => go({ step: 'first' })}>그런 글이 없어요</Btn><Btn onClick={() => go({ step: 'ban' })}>글이 있어요</Btn></div><Btn onClick={() => go({ step: 'other' })}>카드나 자동차 열쇠예요</Btn></>}
        {!thumb && v.step === 'first' && <div className="gy-two"><Btn onClick={() => go({ step: 'cut' })}>처음 받은 열쇠</Btn><Btn onClick={() => go({ step: 'copy' })}>복사했거나 몰라요</Btn></div>}
        {!thumb && v.step === 'copy' && <div className="gy-two"><Btn onClick={() => go({ step: 'wait' })}>처음 것을 가져온대요</Btn><Btn onClick={() => go({ step: 'cut' })}>이것으로 해 달래요</Btn></div>}
        {!thumb && v.step === 'wait' && <Btn main onClick={() => go({ step: 'cut' })}>가져왔어요</Btn>}
        {!thumb && v.step === 'cut' && <><Check on={v.same} onFlip={() => go({ same: !v.same }, false)} title="겹쳐 보니 홈이 같아요" /><Check on={v.clean} onFlip={() => go({ clean: !v.clean }, false)} title="가시와 쇳가루를 털었어요" /><Btn main off={!v.same || !v.clean} onClick={() => go({ step: 'given' })}>손님에게 주기</Btn></>}
        {!thumb && v.step === 'given' && <div className="gy-two"><Btn onClick={() => go({ step: 'works' })}>돌아간대요</Btn><Btn onClick={() => go({ step: 'bad' })}>안 돌아간대요</Btn></div>}
        {!thumb && v.step === 'bad' && <Btn main onClick={() => go({ step: 'cut', same: false, clean: false, again: true })}>처음 열쇠로 다시 깎기</Btn>}
        {!thumb && ['ban', 'other', 'works'].includes(v.step) && <Btn onClick={() => go(start)}>다른 열쇠 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 잠긴 문 열어 주기 ── */

/** 급한 사람을 먼저 묻고, 사는 사람인지 본 다음에만 연다. 신분증 번호와 사진은 남기지 않는다. */
export function DoorOpen({ thumb = false }: P = {}) {
  type V = { step: 'inside' | 'sos' | 'who' | 'owner' | 'police' | 'price' | 'open' | 'look' | 'stop' | 'done'; cost: boolean; harm: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'inside', cost: false, harm: false }), (s) => (({ sos: { step: 'sos' }, who: { step: 'who' }, owner: { step: 'owner' }, police: { step: 'police' }, price: { step: 'price', cost: true }, open: { step: 'open' }, look: { step: 'look' }, stop: { step: 'stop' }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const say = { inside: '안에 급한 사람이 있나요?', sos: '119에 먼저 걸어요', who: '여기 사는 분인지 봐요', owner: '집주인에게 우리가 걸어요', police: '경찰과 함께만 열어요', price: '열기 전에 말해 줘요', open: '이제 열어도 돼요', look: '안에 있는 것을 다시 봐요', stop: '들어가지 않게 하고 112에 걸어요', done: '문을 열어 드렸어요' }[v.step];
  const sub = { inside: '아이, 아픈 사람, 켜 둔 불이 있는지 물어요', sos: '누구인지 묻느라 기다리지 않아요', who: '모든 손님에게 똑같이 물어요. 눈으로만 보고 적지 않아요', owner: '손님이 건네는 전화로 받지 않아요', police: '가족이라는 말만으로는 열지 않아요', price: '열고 나서 값을 바꾸지 않아요', open: '덜 망가지는 길부터 해 봐요', look: '신분증이나 우편물의 이름이 같은지 봐요', stop: '다투지 않고 문 앞에서 떨어져요', done: '본 번호와 주소는 남기지 않아요' }[v.step];
  const open = ['look', 'stop', 'done'].includes(v.step);
  return (
    <States demo={demo} thumb={thumb} more={{ sos: '급한 사람 있음', who: '사는 사람인지', owner: '가진 것이 없음', police: '그래도 모름', price: '값 말하기', open: '열기', look: '열고 다시 보기', stop: '맞지 않음', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="집 문을 열어 달라는 부탁" title={say} sub={sub} big={['inside', 'sos', 'police', 'stop'].includes(v.step)} />
        <Off demo={demo} text="전화와 차례는 그대로 할 수 있어요." />
        <Pic h={210} label={open ? '열린 문' : '잠긴 문'}>
          <rect className="hw-pane" x="130" y="10" width="160" height="192" />
          <path className="md-cloth" d={open ? 'M130 10L212 32V188L130 202Z' : 'M138 18H282V202H138Z'} />
          <circle className="hw-lock" data-k={v.step === 'stop' || v.step === 'police' ? 'stop' : v.step === 'open' || open ? 'open' : undefined} cx={open ? 194 : 262} cy="112" r="11" />
          {!open && <path className="md-grip" d="M262 134V158" />}
          <path className="md-top" d="M60 202H360" />
        </Pic>
        {!thumb && v.step === 'inside' && <div className="gy-two"><Btn onClick={() => go({ step: 'sos' })}>있거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'who' })}>없어요</Btn></div>}
        {!thumb && v.step === 'sos' && <><Call no="119" thumb={thumb} /><Btn onClick={() => go({ step: 'done' })}>119가 하라는 대로 열었어요</Btn></>}
        {!thumb && v.step === 'who' && <><Btn onClick={() => go({ step: 'price' })}>이 집 주소가 있는 신분증을 봤어요</Btn><Btn onClick={() => go({ step: 'price' })}>이 집으로 온 우편물을 봤어요</Btn><Btn onClick={() => go({ step: 'owner' })}>가진 것이 없어요</Btn></>}
        {!thumb && v.step === 'owner' && <div className="gy-two"><Btn onClick={() => go({ step: 'price' })}>산다고 확인했어요</Btn><Btn onClick={() => go({ step: 'police' })}>안 받거나 모른대요</Btn></div>}
        {!thumb && v.step === 'police' && <><Call no="112" thumb={thumb} calm /><Btn onClick={() => go({ step: 'price' })}>경찰이 와서 확인했어요</Btn><Btn onClick={() => go({ step: 'inside' })}>안 열고 돌아가요</Btn></>}
        {!thumb && v.step === 'price' && <><Check on={v.cost} onFlip={() => go({ cost: !v.cost }, false)} title="부르는 값과 여는 값을 말했어요" /><Check on={v.harm} onFlip={() => go({ harm: !v.harm }, false)} title="잠금장치가 망가질 수 있다고 말했어요" /><Btn main off={!v.cost || !v.harm} onClick={() => go({ step: 'open' })}>해 달래요</Btn></>}
        {!thumb && v.step === 'open' && <Btn main onClick={() => go({ step: 'look' })}>열었어요</Btn>}
        {!thumb && v.step === 'look' && <div className="gy-two"><Btn onClick={() => go({ step: 'done' })}>이름이 같아요</Btn><Btn onClick={() => go({ step: 'stop' })}>다르거나 안 보여 줘요</Btn></div>}
        {!thumb && v.step === 'stop' && <Call no="112" thumb={thumb} />}
        {!thumb && ['done', 'stop'].includes(v.step) && <Btn onClick={() => go({ step: 'inside', cost: false, harm: false })}>다음 부탁 받기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 도어록 맞는지 재기 ── */

export type LockFit = { name: string; thick: [number, number]; back: [number, number]; gap: number };
const LOCK: LockFit = { name: '번호 도어록 가', thick: [40, 65], back: [60, 70], gap: 110 };

/** 세 곳을 하나씩 견준다. 하나라도 안 맞으면 안 맞는다고 쓴다. */
export function LockMeasure({ thumb = false, lock = LOCK }: P & { lock?: LockFit } = {}) {
  type V = { step: 'door' | 'size' | 'fire' | 'ask' | 'rent' | 'owner' | 'done' | 'cannot'; thick: number; back: number; gap: number; holes: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'door', thick: 44, back: 60, gap: 110, holes: false }), (s) => (({ size: { step: 'size' }, thin: { step: 'size', thick: 36 }, gap: { step: 'size', gap: 125 }, fire: { step: 'fire', gap: 125, holes: true }, ask: { step: 'ask', gap: 125, holes: true }, rent: { step: 'rent' }, owner: { step: 'owner' }, done: { step: 'done' }, cannot: { step: 'cannot' } }) as Record<string, Partial<V>>)[s] ?? {});
  const okT = v.thick >= lock.thick[0] && v.thick <= lock.thick[1], okB = v.back >= lock.back[0] && v.back <= lock.back[1], okG = v.gap === lock.gap, no = !okT || !okB;
  const ROWS: [string, number, string, boolean][] = [['문 두께', v.thick, `${lock.thick[0]}~${lock.thick[1]}mm`, okT], ['끝에서 손잡이까지', v.back, `${lock.back[0]}~${lock.back[1]}mm`, okB], ['위아래 구멍 사이', v.gap, `${lock.gap}mm`, okG]];
  const off = ROWS.filter((r) => !r[3]).map((r) => r[0]);
  const say = { door: '어떤 문인가요?', size: no ? '이 도어록은 안 맞아요' : okG ? '세 곳이 모두 맞아요' : '구멍을 새로 뚫어야 해요', fire: '불을 막는 문인가요?', ask: '뚫지 않고 먼저 물어요', rent: '빌린 집인가요?', owner: '집주인에게 먼저 물어요', done: `${lock.name}를 줘요`, cannot: '이 도어록은 못 달아요' }[v.step];
  const sub = { door: '문 종류부터 봐야 헛걸음을 안 해요', size: off.length ? `안 맞는 곳: ${off.join(', ')}` : '달기 전에 한 번 더 재게 해요', fire: '계단이나 복도로 난 무거운 철문이 그럴 때가 많아요', ask: '건물을 관리하는 곳에 구멍을 내도 되는지 물어요', rent: '나갈 때 처음대로 돌려놓아야 할 수 있어요', owner: '글로 남겨 두면 나중에 서로 편해요', done: '떼어 낸 것과 나사는 버리지 않아요', cannot: '유리문이나 미는 문에 다는 것은 따로 있어요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ size: '모두 맞음', thin: '문이 얇음', gap: '구멍이 다름', fire: '불 막는 문', ask: '물어야 함', rent: '빌린 집', owner: '집주인', done: '골랐음', cannot: '못 다는 문' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${lock.name}, 문에 맞는지`} title={say} sub={sub} big={(v.step === 'size' && off.length > 0) || v.step === 'ask' || v.step === 'cannot'} />
        <Off demo={demo} text="받아 둔 물건 표로 견줘요." />
        <Pic h={220} label={`문 옆면과 앞면. 두께 ${v.thick}mm, 끝에서 손잡이까지 ${v.back}mm, 구멍 사이 ${v.gap}mm`}>
          <rect className="md-cloth" x="56" y="40" width={v.thick * 0.8} height="170" /><path className="hw-size" data-k={okT ? undefined : 'off'} d={`M56 14V32M${56 + v.thick * 0.8} 14V32M56 23H${56 + v.thick * 0.8}`} /><text className="dr-word" x="116" y="30">두께</text>
          <path className="md-cloth" d="M400 40H230V210H400" /><circle className="hw-lock" cx={230 + v.back * 1.1} cy="82" r="9" /><circle className="hw-lock" cx={230 + v.back * 1.1} cy={82 + v.gap * 0.75} r="9" />
          <path className="hw-size" data-k={okB ? undefined : 'off'} d={`M230 14V32M${230 + v.back * 1.1} 14V32M230 23H${230 + v.back * 1.1}`} /><path className="hw-size" data-k={okG ? undefined : 'off'} d={`M330 82H350M330 ${82 + v.gap * 0.75}H350M340 82V${82 + v.gap * 0.75}`} />
          <text className="dr-word" x="318" y="30">손잡이</text><text className="dr-word" x="354" y={88 + v.gap * 0.375}>구멍</text>
        </Pic>
        {!thumb && v.step === 'door' && <><Btn onClick={() => go({ step: 'size' })}>당겨서 여는 철문</Btn><Btn onClick={() => go({ step: 'cannot' })}>유리문이나 나무문</Btn><Btn onClick={() => go({ step: 'cannot' })}>밀거나 양쪽으로 여는 문</Btn></>}
        {!thumb && v.step === 'size' && <>
          <Count name="문 두께" n={v.thick} min={20} max={90} step={2} unit="mm" thumb={thumb} onSet={(thick) => go({ thick }, false)} />
          <Count name="끝에서 손잡이까지" n={v.back} min={40} max={90} step={5} unit="mm" thumb={thumb} onSet={(back) => go({ back }, false)} />
          <Count name="위아래 구멍 사이" n={v.gap} min={80} max={150} step={5} unit="mm" thumb={thumb} onSet={(gap) => go({ gap }, false)} />
          <ul className="hw-rows" aria-label="견준 것">{ROWS.map(([k, n, r, y]) => <li key={k}><p><b>{k} {n}mm</b><b>{y ? '맞아요' : '안 맞아요'}</b></p><small>이 도어록은 {r}</small></li>)}</ul>
          {!no && <Btn main onClick={() => go({ step: okG ? 'rent' : 'fire', holes: !okG })}>{okG ? '이것으로 고르기' : '뚫어도 되는지 보기'}</Btn>}{no && <Btn onClick={() => go({ step: 'cannot' })}>다른 도어록 찾기</Btn>}
        </>}
        {!thumb && v.step === 'fire' && <div className="gy-two"><Btn onClick={() => go({ step: 'ask' })}>맞거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'rent' })}>아니에요</Btn></div>}
        {!thumb && v.step === 'ask' && <Btn onClick={() => go({ step: 'rent' })}>뚫어도 된다고 들었어요</Btn>}
        {!thumb && v.step === 'rent' && <div className="gy-two"><Btn onClick={() => go({ step: 'owner' })}>빌린 집이에요</Btn><Btn onClick={() => go({ step: 'done' })}>아니에요</Btn></div>}
        {!thumb && v.step === 'owner' && <Btn main onClick={() => go({ step: 'done' })}>그래도 된다고 했대요</Btn>}
        {!thumb && ['ask', 'owner', 'done', 'cannot'].includes(v.step) && <Btn onClick={() => go({ step: 'door', thick: 44, back: 60, gap: 110, holes: false })}>처음부터 다시 재기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 줄과 사슬 고르기 ── */

export type Rope = { name: string; /** 쓰는 무게(kg). 안 적혀 있으면 없다 */ safe?: number; /** 끊어지는 무게(kg) */ snap?: number; /** 함께 파는 고리의 무게(kg) */ hook?: number; chain?: boolean };
const ROPES: Rope[] = [{ name: '면 줄 6mm', safe: 20, snap: 200 }, { name: '나일론 줄 8mm', safe: 80, snap: 800 }, { name: '사슬 5mm와 고리', safe: 200, snap: 800, hook: 150, chain: true }, { name: '표시 없는 줄' }];

/** 끊어지는 무게가 아니라 쓰는 무게로 견준다. 가장 약한 것으로 셈한다. */
export function RopeLoad({ thumb = false, ropes = ROPES, knotKeeps = 0.5 }: P & { ropes?: Rope[]; /** 매듭을 지었을 때 남는 몫 */ knotKeeps?: number } = {}) {
  type V = { step: 'use' | 'load' | 'person' | 'worn' | 'done'; use: string; kg: number; knot: boolean; pick: string };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'use', use: '', kg: 30, knot: false, pick: '' }), (s) => (({ load: { step: 'load', use: '매달기' }, knot: { step: 'load', use: '매달기', kg: 60, knot: true }, none: { step: 'load', use: '매달기', kg: 170 }, person: { step: 'person' }, worn: { step: 'worn' }, done: { step: 'done', use: '매달기', pick: ropes[1].name } }) as Record<string, Partial<V>>)[s] ?? {});
  const can = (r: Rope) => (r.safe === undefined ? null : Math.min(r.safe * (v.knot && !r.chain ? knotKeeps : 1), r.hook ?? Infinity)), fit = ropes.filter((r) => (can(r) ?? 0) >= v.kg), top = Math.max(...ropes.map((r) => can(r) ?? 0), v.kg);
  const say = { use: '무엇에 쓸 줄인가요?', load: fit.length ? `${v.kg}kg에 맞는 줄 ${fit.length}가지` : '맞는 줄이 없어요', person: '사람에게 쓸 줄은 팔지 않아요', worn: '이 줄은 그만 써요', done: `${v.pick}를 줘요` }[v.step];
  const sub = { use: '쓰는 곳마다 고를 줄이 달라요', load: fit.length ? '쓰는 무게로 견줬어요. 갑자기 당기는 힘은 셈에 없어요' : '줄 두 개를 겹쳐 맞추지 않아요', person: '그네, 등반, 들어 올리기는 그것만 파는 곳에 가게 해요', worn: '끊긴 올이나 늘어난 고리가 있으면 버티는 무게를 몰라요', done: `${v.kg}kg까지라고 말해 줘요. 갑자기 당기지 않게 해요` }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ load: '맞는 줄', knot: '매듭을 지음', none: '맞는 줄 없음', person: '사람에게 씀', worn: '헌 줄', done: '골랐음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.use ? `${v.use}, ${v.kg}kg` : '줄이나 사슬 찾기'} title={say} sub={sub} big={['person', 'worn'].includes(v.step) || (v.step === 'load' && !fit.length)} />
        <Off demo={demo} text="받아 둔 물건 표로 견줘요." />
        {v.step === 'load' && <>
          {!thumb && <><Count name="무게" n={v.kg} min={5} max={300} step={5} unit="kg" thumb={thumb} onSet={(kg) => go({ kg }, false)} /><Check on={v.knot} onFlip={() => go({ knot: !v.knot }, false)} title="매듭을 지어 써요" note="매듭 자리는 더 약해요" /></>}
          <ul className="hw-rows" aria-label="줄마다 쓰는 무게">{ropes.map((r) => { const c = can(r), ok = c !== null && c >= v.kg; return <li key={r.name}><p><b>{r.name}</b><b>{c === null ? '무게를 몰라요' : ok ? `${c}kg까지` : `${v.kg - c}kg 모자라요`}</b></p>{c !== null && <span className="hw-bar" aria-hidden="true"><i data-k={ok ? undefined : 'off'} style={{ width: `${(c / top) * 100}%` }} /><u style={{ left: `${Math.min(99, (v.kg / top) * 100)}%` }} /></span>}<small>{c === null ? '매다는 데 쓰지 않아요' : r.hook && c === r.hook ? `고리가 약해 고리 무게로 봐요. 끊어지는 무게는 ${r.snap}kg` : v.knot && !r.chain ? `매듭 때문에 ${r.safe}kg에서 줄었어요. 끊어지는 무게는 ${r.snap}kg` : `끊어지는 무게는 ${r.snap}kg`}</small>{ok && !thumb && <Btn onClick={() => go({ step: 'done', pick: r.name })}>{`${r.name} 고르기`}</Btn>}</li>; })}</ul>
          <p className="dr-basis">세로줄이 걸 무게예요.</p>
        </>}
        {!thumb && v.step === 'use' && <>{['묶기', '매달기', '끌기'].map((x) => <Btn key={x} onClick={() => go({ step: 'load', use: x })}>{x}</Btn>)}<Btn onClick={() => go({ step: 'person' })}>사람이 매달리거나 머리 위로 들어요</Btn><Btn onClick={() => go({ step: 'worn' })}>쓰던 줄이 상했어요</Btn></>}
        {!thumb && v.step !== 'use' && <Btn onClick={() => go({ step: 'use', use: '', knot: false, pick: '' })}>처음부터 다시 고르기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 멀티탭 고르기 ── */

export type Plug = { name: string; /** 와트. 모르면 없다 */ w?: number; /** 벽에 혼자 꽂을 것 */ alone?: boolean };
const PLUGS: Plug[] = [{ name: '컴퓨터', w: 400 }, { name: '모니터', w: 60 }, { name: '전기 주전자', w: 1800 }, { name: '전기난로', w: 1500, alone: true }, { name: '선물 받은 조명' }];

/** 함께 켤 것을 더해 여유를 뺀 줄과 견준다. 난방기는 처음부터 벽에 꽂는다. */
export function StripLoad({ thumb = false, plugs = PLUGS, limit = 2800, use = 0.8 }: P & { plugs?: Plug[]; /** 멀티탭에 적힌 한도(W) */ limit?: number; /** 한도에서 쓸 몫 */ use?: number } = {}) {
  type V = { step: 'pick' | 'done' | 'chain' | 'burnt'; on: string[] };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'pick', on: [plugs[0].name, plugs[1].name] }), (s) => (({ over: { on: [plugs[0].name, plugs[1].name, plugs[2].name] }, heat: { on: [plugs[0].name, plugs[3].name] }, unknown: { on: [plugs[0].name, plugs[4].name] }, empty: { on: [] }, chain: { step: 'chain' }, burnt: { step: 'burnt' }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const chosen = plugs.filter((p) => v.on.includes(p.name)), strip = chosen.filter((p) => !p.alone), alone = chosen.filter((p) => p.alone), blank = strip.filter((p) => p.w === undefined), sum = strip.reduce((a, p) => a + (p.w ?? 0), 0), line = Math.round(limit * use), over = sum - line;
  const say = { pick: !chosen.length ? '함께 켤 것을 골라요' : over > 0 ? `${comma(over)}W가 넘어요` : blank.length ? '와트를 보고 와야 해요' : !strip.length ? '멀티탭에 꽂을 것이 없어요' : `${comma(sum)}W, 줄 안이에요`, done: '벽에서 켤 것까지 말해 줘요', chain: '긴 것 하나로 바꿔요', burnt: '고치지 말고 버려요' }[v.step];
  const sub = { pick: !chosen.length ? '구멍 수가 아니라 와트로 골라요' : over > 0 ? '하나를 빼서 벽 콘센트에 꽂아요' : blank.length ? `${blank.map((p) => p.name).join(', ')} 뒷면을 봐야 해요. 0으로 치지 않아요` : `적힌 ${comma(limit)}W에서 ${comma(line)}W까지만 써요`, done: alone.length ? `${alone.map((p) => p.name).join(', ')}만 벽에 혼자 꽂아요` : '난로와 에어컨은 나중에도 벽에 혼자 꽂아요', chain: '멀티탭에 멀티탭을 꽂으면 앞쪽에 전기가 몰려요', burnt: '그을리거나 뜨거웠던 것은 다시 쓰지 않아요' }[v.step];
  const full = Math.max(limit, sum);
  return (
    <States demo={demo} thumb={thumb} more={{ over: '넘음', heat: '난로가 있음', unknown: '와트를 모름', empty: '아직 안 고름', chain: '이어 꽂기', burnt: '헌 멀티탭', done: '골랐음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${comma(limit)}W라고 적힌 멀티탭`} title={say} sub={sub} big={v.step !== 'done' && (v.step !== 'pick' || over > 0 || blank.length > 0)} />
        <Off demo={demo} text="셈은 이 기기에서 해요." />
        {v.step === 'pick' && <>
          <div><span className="hw-bar" role="img" aria-label={`더한 것 ${comma(sum)}W, 쓸 수 있는 것 ${comma(line)}W`}><i data-k={over > 0 ? 'off' : undefined} style={{ width: `${(sum / full) * 100}%` }} /><u style={{ left: `${(line / full) * 100}%` }} /></span></div>
          <p className="dr-basis">세로줄이 {comma(line)}W예요. 여기까지만 채워요.</p>
        </>}
        {alone.length > 0 && v.step === 'pick' && <Line icon="warning" warn>{`${alone.map((p) => p.name).join(', ')}: 더하지 않았어요. 벽 콘센트에 혼자 꽂아요`}</Line>}
        {!thumb && v.step === 'pick' && <><div role="group" aria-label="함께 켤 것">{plugs.map((p) => <Check key={p.name} on={v.on.includes(p.name)} onFlip={() => go({ on: flip(v.on, p.name) }, false)} title={p.name} note={p.w === undefined ? '와트를 몰라요' : `${comma(p.w)}W${p.alone ? ', 벽에 혼자' : ''}`} />)}</div><Btn main off={!strip.length || over > 0 || blank.length > 0} onClick={() => go({ step: 'done' })}>이 멀티탭으로 고르기</Btn><Btn onClick={() => go({ step: 'chain' })}>멀티탭에 이어 꽂는대요</Btn><Btn onClick={() => go({ step: 'burnt' })}>쓰던 것이 그을렸대요</Btn></>}
        {!thumb && v.step !== 'pick' && <Btn onClick={() => go({ step: 'pick' })}>꽂을 것 다시 고르기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 본드와 시너 팔기 ── */

export type Ware = { name: string; /** 나이를 봐야 하는 물건 */ age?: boolean; /** 함께 담지 않을 물건 */ apart?: string };
const WARES: Ware[] = [{ name: '강력 본드', age: true }, { name: '락스', apart: '변기 세정제' }, { name: '변기 세정제', apart: '락스' }];
const TELL = ['창문을 열고 써요', '불 가까이에서 쓰지 않아요', '다른 것과 섞지 않아요'];

/** 나이부터 보고, 섞으면 안 되는 짝을 나눠 담고, 지킬 것을 말한 다음에 판다. */
export function FumeSale({ thumb = false, wares = WARES, tell = TELL }: P & { wares?: Ware[]; tell?: string[] } = {}) {
  type V = { step: 'age' | 'under' | 'noid' | 'split' | 'tell' | 'sold'; out: boolean; told: string[] };
  const { v, go, demo: d0, send, title } = useDesk<V>(() => ({ step: 'age', out: false, told: [] }), (s) => (({ under: { step: 'under' }, noid: { step: 'noid' }, split: { step: 'split' }, tell: { step: 'tell', told: [tell[0]] }, failed: { step: 'tell', told: tell }, sold: { step: 'sold', told: tell } }) as Record<string, Partial<V>>)[s] ?? {});
  const demo = keep(d0), aged = wares.filter((w) => w.age), kept = wares.filter((w) => !(v.out && w.age)), pair = kept.filter((w) => w.apart && kept.some((x) => x.name === w.apart)), names = aged.map((w) => w.name).join(', '), left = tell.length - v.told.length;
  const say = { age: '신분증을 먼저 봐요', under: `${names}만 빼요`, noid: `${names}만 빼요`, split: '따로 담아요', tell: left ? `말해 줄 것 ${left}가지` : '다 말했어요', sold: '팔았어요' }[v.step];
  const sub = { age: `${names}: 살 수 있는 나이인지 모든 손님에게 물어요`, under: '심부름이어도 팔지 않아요. 나머지는 팔아요', noid: '나이가 많아 보여도 똑같이 해요', split: `${pair.map((w) => w.name).join('와 ')}는 섞이면 숨쉬기 힘든 기체가 나와요`, tell: '하나씩 말하고 눌러요', sold: v.out || !aged.length ? '나머지 물건만 팔았어요' : '나이를 봤다는 것만 적었어요. 번호는 남기지 않아요' }[v.step];
  const next = (out: boolean) => go({ out, step: wares.filter((w) => !(out && w.age)).some((w) => w.apart) ? 'split' : 'tell' });
  return (
    <States demo={d0} thumb={thumb} more={{ under: '살 수 없는 나이', noid: '신분증 없음', split: '따로 담기', tell: '말해 주기', sold: '팔았음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`살 것 ${wares.length}가지`} title={say} sub={sub} big={['age', 'under', 'noid', 'split'].includes(v.step)} />
        <Off demo={d0} text="파는 것은 할 수 있어요. 적은 것은 이어지면 보내요." />
        <Pic h={180} label={`${kept.map((w) => w.name).join(', ')}${pair.length > 1 && v.step !== 'age' ? `. ${pair.map((w) => w.name).join('와 ')}는 다른 봉투` : ''}`}>
          {wares.map((w, i) => { const x = 74 + i * 136, gone = w.age && (v.out || v.step === 'under' || v.step === 'noid'), hot = (v.step === 'age' && w.age) || (v.step === 'split' && pair.includes(w)); return <g key={w.name}><path className="hw-item" data-k={gone ? 'out' : hot ? 'now' : undefined} d={`M${x - 14} 24H${x + 14}V44L${x + 32} 62V126H${x - 32}V62L${x - 14} 44Z`} />{!gone && (v.step === 'split' || v.step === 'tell' || v.step === 'sold') && <path className="hw-bag" d={`M${x - 54} 78V140H${x + 54}V78`} />}<text className="dr-word" x={x} y="168" textAnchor="middle">{w.name}</text></g>; })}
        </Pic>
        {!thumb && v.step === 'age' && <><Btn onClick={() => next(false)}>봤어요. 살 수 있는 나이예요</Btn><Btn onClick={() => go({ step: 'under' })}>살 수 없는 나이예요</Btn><Btn onClick={() => go({ step: 'noid' })}>신분증이 없어요</Btn></>}
        {!thumb && (v.step === 'under' || v.step === 'noid') && <><Btn main onClick={() => next(true)}>빼고 이어서 하기</Btn>{v.step === 'noid' && <Btn onClick={() => go({ step: 'age' })}>신분증을 가져왔어요</Btn>}</>}
        {!thumb && v.step === 'split' && <Btn main onClick={() => go({ step: 'tell' })}>따로 담았어요</Btn>}
        {!thumb && v.step === 'tell' && <><div role="group" aria-label="말해 줄 것">{tell.map((x) => <Check key={x} on={v.told.includes(x)} onFlip={() => go({ told: flip(v.told, x) }, false)} title={x} />)}</div><Fail on={send.failed}>적지 못했어요. 말한 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="팔기" busy="적는 중" again="다시 적기" off={left > 0} onGo={() => send.go(() => go({ step: 'sold' }))} /></>}
        {!thumb && v.step === 'sold' && <Btn onClick={() => go({ step: 'age', out: false, told: [] })}>다음 손님 받기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

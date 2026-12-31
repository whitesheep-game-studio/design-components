import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Line, Off, flip } from './desk';
import type { P } from './desk';
import { Btn, Count, Fail, Hush, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';

/*
 * WSDS 1.67.0 옷 수선집 8종.
 * 가게와 옷과 길이는 지어낸 예시다. 볼 곳과 길이, 온도, 나이 기준은 가게가 정하고 앱이 넘긴다.
 * 화면은 옷이 어울리거나 괜찮다고 정하지 않고, 몸이나 버릇을 말하지 않는다.
 */

const Pic = ({ h, label, children }: { h: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>{children}</svg>;
const cm = (n: number) => `${Math.round(n * 10) / 10}cm`;
type Mark = 'now' | 'ok' | 'bad' | undefined;
/** 옷 앞모습. 볼 곳마다 동그라미를 두고 지금 볼 곳을 굵게 한다. */
const Coat = ({ label, at, marks, cords }: { label: string; at: [number, number][]; marks: Mark[]; cords?: boolean }) => (
  <Pic h={250} label={label}>
    <path className="md-cloth" d="M150 30Q210 66 270 30L330 56L394 172L346 194L308 122V234H112V122L74 194L26 172L90 56Z" /><path className="md-seam" d="M112 122V76M308 122V76M210 50V234M112 214H308" />
    {cords && <path className="md-cord" d="M186 46Q176 80 184 104M234 46Q244 80 236 104M198 150Q184 168 190 186M222 150Q236 168 230 186" />}
    {marks.map((k, i) => <g key={i} className="md-spot" data-k={k}><circle cx={at[i][0]} cy={at[i][1]} r="17" />{k === 'ok' && <path d={`M${at[i][0] - 7} ${at[i][1]}l5 6l9 -12`} />}{k === 'bad' && <path d={`M${at[i][0] - 7} ${at[i][1] - 7}l14 14m0 -14l-14 14`} />}</g>)}
  </Pic>
);

/* ── 맡길 때 함께 보기 ── */

const SPOTS = ['목', '왼 소매', '오른 소매', '앞', '밑단'], SPOT_AT: [number, number][] = [[210, 48], [74, 146], [346, 146], [250, 118], [160, 214]];
const FLAWS = ['얼룩', '구멍', '해진 곳', '단추 없음'];

/** 주머니부터 비우고 곳마다 하나씩 본다. 못 본 곳을 괜찮다고 하지 않는다. */
export function FlawLook({ thumb = false, spots = SPOTS, garment = '남색 재킷' }: P & { spots?: string[]; garment?: string } = {}) {
  type V = { step: 'pocket' | 'found' | 'look' | 'kind' | 'list' | 'sent' | 'late' | 'told'; i: number; flaws: Record<string, string[]>; kinds: string[] };
  const some = { [spots[1]]: ['얼룩'], [spots[3]]: ['단추 없음'] };
  const { v, go, demo, send, title } = useDesk<V>(() => ({ step: 'pocket', i: 0, flaws: {}, kinds: [] }), (s) => (({ found: { step: 'found' }, look: { step: 'look', i: 1 }, kind: { step: 'kind', i: 1, kinds: ['얼룩'] }, list: { step: 'list', i: spots.length, flaws: some }, none: { step: 'list', i: spots.length }, failed: { step: 'list', i: spots.length, flaws: some }, sent: { step: 'sent', i: spots.length, flaws: some }, late: { step: 'late', i: spots.length, flaws: some } }) as Record<string, Partial<V>>)[s] ?? {});
  const spot = spots[v.i], rows = spots.filter((x) => v.flaws[x]?.length), n = rows.length;
  const next = (flaws = v.flaws) => go({ flaws, kinds: [], i: v.i + 1, step: v.i + 1 < spots.length ? 'look' : 'list' });
  const say = { pocket: '주머니를 함께 비워요', found: '나온 것을 지금 돌려줘요', look: `볼 곳: ${spot}`, kind: `${spot}에 무엇이 있나요?`, list: n ? `적은 것 ${n}가지를 읽어 줘요` : '본 곳에 적을 것이 없어요', sent: '맡은 표를 보냈어요', late: '손대기 전에 손님에게 알려요', told: '손님 답을 듣고 이어서 해요' }[v.step];
  const sub = { pocket: '손님이 보는 앞에서 모두 뒤집어 봐요', found: '맡아 두지 않아요', look: '불빛 아래 펴서 함께 봐요', kind: '왜 생겼는지는 묻지 않아요', list: '맞는지 듣고 맡은 표를 보내요', sent: '표와 옷에 같은 번호를 달아요', late: '맡은 다음에 찾은 흠이에요. 그대로 두고 사진을 보내요', told: '답이 오기 전에는 고치지 않아요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ found: '주머니에 있음', look: '볼 곳', kind: '흠 고르기', list: '다 봄', none: '적을 것 없음', sent: '보냈음', late: '나중에 찾음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'look' || v.step === 'kind' ? `${garment}, ${spots.length}곳 가운데 ${v.i + 1}번째` : garment} title={say} sub={sub} big={['look', 'pocket', 'late'].includes(v.step)} />
        <Off demo={demo} text="적은 것은 이 기기에 있어요. 이어지면 표를 보내요." />
        <Coat label={`${garment} 앞모습. ${spot ? `지금 볼 곳 ${spot}` : `흠을 적은 곳 ${n}`}`} at={SPOT_AT} marks={spots.map((x, i) => ((v.step === 'look' || v.step === 'kind') && i === v.i ? 'now' : i < v.i ? (v.flaws[x]?.length ? 'bad' : 'ok') : undefined))} />
        {!thumb && v.step === 'pocket' && <><Btn main onClick={() => go({ step: 'look' })}>모두 비었어요</Btn><Btn onClick={() => go({ step: 'found' })}>무엇이 있어요</Btn></>}
        {!thumb && v.step === 'found' && <Btn main onClick={() => go({ step: 'look' })}>돌려줬어요</Btn>}
        {!thumb && v.step === 'look' && <div className="gy-two"><Btn onClick={() => next()}>흠이 안 보여요</Btn><Btn onClick={() => go({ step: 'kind', kinds: [] })}>흠이 있어요</Btn></div>}
        {!thumb && v.step === 'kind' && <><Chips legend="보이는 것" all={FLAWS} on={v.kinds} onPick={(x) => go({ kinds: flip(v.kinds, x) }, false)} /><Btn main off={!v.kinds.length} onClick={() => next({ ...v.flaws, [spot]: v.kinds })}>적고 다음 보기</Btn><Btn onClick={() => go({ step: 'look' })}>흠이 아니었어요</Btn></>}
        {['list', 'sent', 'late', 'told'].includes(v.step) && n > 0 && <ul className="pn-said" aria-label="적은 흠">{rows.map((x) => <li key={x}><b>{x}</b><span>{v.flaws[x].join(', ')}</span></li>)}</ul>}
        {!thumb && v.step === 'list' && <><Fail on={send.failed}>표를 보내지 못했어요. 적은 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="함께 봤어요. 표 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'sent' }))} /><Btn onClick={() => go({ step: 'look', i: 0, flaws: {} })}>처음부터 다시 보기</Btn></>}
        {!thumb && v.step === 'sent' && <><Btn onClick={() => go({ step: 'late' })}>나중에 흠을 찾았어요</Btn><Btn onClick={() => go({ step: 'pocket', i: 0, flaws: {} })}>다음 옷 보기</Btn></>}
        {!thumb && v.step === 'late' && <Btn main onClick={() => go({ step: 'told' })}>손님에게 알렸어요</Btn>}
        {!thumb && v.step === 'told' && <Btn onClick={() => go({ step: 'pocket', i: 0, flaws: {} })}>다음 옷 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 밑단 정하기 ── */

/** 두 쪽을 따로 재고 자르기 전에 다시 잰다. 안에 남길 길이를 먼저 뺀다. */
export function HemMark({ thumb = false, keep = 4, apart = 1.5 }: P & { /** 안에 남길 길이(cm) */ keep?: number; /** 이만큼 다르면 다시 잰다(cm) */ apart?: number } = {}) {
  type V = { step: 'ready' | 'mark' | 'again' | 'cut' | 'fold'; shoe: boolean; wash: boolean; legs: [number, number]; twice: boolean[] };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'ready', shoe: false, wash: false, legs: [6, 5.5], twice: [false, false] }), (s) => (({ mark: { step: 'mark' }, apart: { step: 'mark', legs: [7, 5] }, fold: { step: 'mark', legs: [3, 3] }, again: { step: 'again' }, both: { step: 'again', twice: [true, true] }, cut: { step: 'cut' } }) as Record<string, Partial<V>>)[s] ?? {});
  const SIDE = ['왼쪽', '오른쪽'], off = v.legs.map((x) => Math.max(0, x - keep)), whole = off.every((x) => x === 0), far = Math.abs(v.legs[0] - v.legs[1]) >= apart;
  const say = { ready: '신을 신발을 신고 재요', mark: far ? '두 쪽이 많이 달라요' : `왼쪽 ${cm(v.legs[0])}, 오른쪽 ${cm(v.legs[1])} 줄여요`, again: '자르기 전에 다시 재요', cut: '잘랐어요', fold: '자르지 않고 접었어요' }[v.step];
  const sub = { ready: '신발이 바뀌면 길이도 달라져요', mark: far ? `${cm(Math.abs(v.legs[0] - v.legs[1]))} 달라요. 몸이 다를 수도, 잘못 쟀을 수도 있어요` : whole ? `안에 남길 ${cm(keep)}보다 적어 자르지 않아요` : `안에 ${cm(keep)}를 남겨 다음에 늘릴 수 있어요`, again: '자르면 되돌릴 수 없어요', cut: '자른 천은 옷과 함께 돌려줘요', fold: '다음에 다시 늘릴 수 있어요' }[v.step];
  const legs = (i: number, n: number) => { const l = [...v.legs] as [number, number]; l[i] = n; go({ legs: l }, false); };
  return (
    <States demo={demo} thumb={thumb} more={{ mark: '길이 정하기', apart: '두 쪽이 다름', fold: '조금만 줄임', again: '다시 재기', both: '다시 쟀음', cut: '잘랐음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="검은 바지, 밑단 줄이기" title={say} sub={sub} big={v.step === 'again' || (v.step === 'mark' && far)} />
        <Off demo={demo} text="재고 적는 것은 그대로 할 수 있어요." />
        <Pic h={250} label={v.step === 'ready' ? '바지 앞모습' : `바지 앞모습. 줄일 길이 왼쪽 ${cm(v.legs[0])}, 오른쪽 ${cm(v.legs[1])}`}>
          <path className="md-cloth" d="M126 10H294L306 236H232L210 92L188 236H114Z" /><path className="md-seam" d="M126 30H294M210 30V92" />
          {v.step !== 'ready' && [151, 269].map((x, i) => { const y = 236 - v.legs[i] * 9; return <g key={x}>{off[i] > 0 && <path className="md-off" d={`M${x - 38} ${236 - off[i] * 9}H${x + 38}V236H${x - 38}Z`} />}<path className="md-fold" d={`M${x - 46} ${y}H${x + 46}`} /><text className="md-num" x={i ? 366 : 54} y={y + 6} textAnchor="middle">{cm(v.legs[i])}</text></g>; })}
          <text className="dr-word" x="54" y="30" textAnchor="middle">왼쪽</text><text className="dr-word" x="366" y="30" textAnchor="middle">오른쪽</text>
        </Pic>
        {v.step !== 'ready' && <p className="dr-basis">{whole ? '굵은 점선에서 접어요.' : '굵은 점선에서 접고, 아래 점선 칸을 잘라요.'}</p>}
        {!thumb && v.step === 'ready' && <><Check on={v.shoe} onFlip={() => go({ shoe: !v.shoe }, false)} title="신을 신발을 신었어요" /><Check on={v.wash} onFlip={() => go({ wash: !v.wash }, false)} title="줄어드는 천이 아니거나, 빨아서 왔어요" /><Btn main off={!v.shoe || !v.wash} onClick={() => go({ step: 'mark' })}>두 쪽 재기</Btn></>}
        {!thumb && v.step === 'mark' && <>{SIDE.map((x, i) => <Count key={x} name={x} n={v.legs[i]} min={0.5} max={15} step={0.5} unit="cm" thumb={thumb} onSet={(n) => legs(i, n)} />)}{whole ? <Btn main onClick={() => go({ step: 'fold' })}>자르지 않고 접기</Btn> : <Btn main onClick={() => go({ step: 'again', twice: [false, false] })}>{far ? '다시 쟀고 이대로 맞아요' : '이 길이로 다시 재기'}</Btn>}</>}
        {!thumb && v.step === 'again' && <><div role="group" aria-label="다시 잰 곳">{SIDE.map((x, i) => <Check key={x} on={v.twice[i]} onFlip={() => go({ twice: v.twice.map((t, k) => (k === i ? !t : t)) }, false)} title={`${x}을 다시 쟀어요`} note={`자를 길이 ${cm(off[i])}`} />)}</div><Btn main off={!v.twice.every(Boolean)} onClick={() => go({ step: 'cut' })}>잘랐어요</Btn><Btn onClick={() => go({ step: 'mark' })}>길이 바꾸기</Btn></>}
        {!thumb && (v.step === 'cut' || v.step === 'fold') && <Btn onClick={() => go({ step: 'ready', shoe: false, wash: false, twice: [false, false] })}>다음 바지 재기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 늘릴 수 있나 보기 ── */

/** 남겨 둘 천을 빼고 셈한다. 길이가 되어도 자국을 보기 전에는 된다고 하지 않는다. */
export function LetOut({ thumb = false, leave = 1.5, seams = 2 }: P & { /** 솔기마다 남겨 둘 천(cm) */ leave?: number; /** 늘릴 솔기 수 */ seams?: number } = {}) {
  type V = { step: 'size' | 'line' | 'ask' | 'yes' | 'no'; want: number; inside: number; mark: '' | 'seen' | 'unsure' | 'none'; less: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'size', want: 3, inside: 2.5, mark: '', less: false }), (s) => (({ short: { inside: 2 }, none: { inside: 1.5 }, line: { step: 'line' }, seen: { step: 'ask', mark: 'seen' }, unsure: { step: 'ask', mark: 'unsure' }, yes: { step: 'yes', mark: 'none' }, no: { step: 'no' } }) as Record<string, Partial<V>>)[s] ?? {});
  const each = Math.max(0, v.inside - leave), can = Math.round(each * seams * 2 * 10) / 10, lack = Math.round(Math.max(0, v.want - can) * 10) / 10, by = Math.min(can, v.want);
  const say = { size: lack ? (can ? `${cm(lack)}가 모자라요` : '늘릴 천이 없어요') : `천은 ${cm(can)}까지 있어요`, line: '안쪽 한 땀을 풀어 봐요', ask: '손님에게 보여 주고 물어요', yes: `${cm(by)} 늘려요`, no: '늘리지 않아요' }[v.step];
  const sub = { size: lack ? '뜯어지지 않게 남겨 둘 천은 쓰지 않아요' : '자국을 보기 전에는 된다고 말하지 않아요', line: '예전 바느질 자국과 색을 겉에서 봐요', ask: v.mark === 'seen' ? '예전 바느질 자국이 겉에 남아요' : '자국이 남을지 잘 모르겠어요', yes: v.mark === 'none' ? '본 곳에는 자국이 안 보였어요' : '자국이 남을 수 있다고 알고 하기로 했어요', no: '푼 곳을 다시 꿰매 돌려줘요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ short: '모자람', none: '천이 없음', line: '자국 보기', seen: '자국이 보임', unsure: '모르겠음', yes: '늘리기로 함', no: '안 늘림' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`치마 허리, 원하는 길이 ${cm(v.want)}`} title={say} sub={sub} big={(v.step === 'size' && lack > 0) || v.step === 'ask'} />
        <Off demo={demo} text="셈은 이 기기에서 해요." />
        <Pic h={150} label={`솔기 안쪽. 한쪽에 천 ${cm(v.inside)}, 남겨 둘 ${cm(leave)}, 쓸 수 있는 ${cm(each)}`}>
          <path className="md-top" d="M20 24H400" /><path className="md-stitch" d="M210 24V126" />
          {[-1, 1].map((d) => { const w = 44 * v.inside, l = 44 * Math.min(leave, v.inside); return <g key={d}><rect className="md-cloth" x={d < 0 ? 210 - w : 210} y="44" width={w} height="54" /><rect className="md-free" x={d < 0 ? 210 - (w - l) : 210} y="44" width={w - l} height="54" /><rect className="md-stay" x={d < 0 ? 210 - w : 210 + w - l} y="44" width={l} height="54" /></g>; })}
          <text className="dr-word" x="210" y="142" textAnchor="middle">바느질한 곳</text>
        </Pic>
        <p className="dr-basis">색이 찬 곳만큼 늘리고, 빈 칸은 남겨 둬요.</p>
        {!thumb && v.step === 'size' && <>
          <Count name="원하는 길이" n={v.want} min={0.5} max={12} step={0.5} unit="cm" thumb={thumb} onSet={(want) => go({ want }, false)} />
          <Count name="안쪽 천, 한쪽" n={v.inside} min={0} max={4} step={0.5} unit="cm" thumb={thumb} onSet={(inside) => go({ inside }, false)} />
          {can > 0 && <Btn main={!lack} onClick={() => go({ step: 'line', less: lack > 0 })}>{lack ? `${cm(can)}만 늘리기로 했어요` : '안쪽 자국 보기'}</Btn>}
          {lack > 0 && <Btn main={!can} onClick={() => go({ step: 'no' })}>안 늘리기로 했어요</Btn>}
        </>}
        {!thumb && v.step === 'line' && <><div className="gy-two"><Btn onClick={() => go({ step: 'yes', mark: 'none' })}>자국이 안 보여요</Btn><Btn onClick={() => go({ step: 'ask', mark: 'seen' })}>자국이 보여요</Btn></div><Btn onClick={() => go({ step: 'ask', mark: 'unsure' })}>모르겠어요</Btn></>}
        {!thumb && v.step === 'ask' && <div className="gy-two"><Btn onClick={() => go({ step: 'yes' })}>그래도 해 달래요</Btn><Btn onClick={() => go({ step: 'no' })}>안 늘린대요</Btn></div>}
        {!thumb && (v.step === 'yes' || v.step === 'no') && <Btn onClick={() => go({ step: 'size', mark: '', less: false })}>다른 옷 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 지퍼 까닭 찾기 ── */

type Cause = 'split' | 'stuck' | 'teeth' | 'bottom';
const CAUSE: Record<Cause, [string, string, string, string]> = {
  split: ['지나간 뒤에 벌어져요', '손잡이만 바꿔 봐요', '손잡이가 닳으면 이를 물지 못해요', '손잡이를 바꿨어요'],
  stuck: ['안 움직여요', '낀 천을 빼고 이를 닦아요', '힘으로 당기지 않아요. 기름이나 비누는 바르지 않아요', '빼고 닦았어요'],
  bottom: ['밑이 안 끼워져요', '끝까지 밀어 넣고 다시 끼워요', '손잡이를 맨 아래로 내린 다음 넣어요', '다시 끼웠어요'],
  teeth: ['이가 빠졌어요', '지퍼를 통째로 바꿔야 해요', '값이 달라져요. 뜯기 전에 손님에게 물어요', ''],
};

/** 작은 것부터 고치고 여러 번 여닫아 본다. 통째로 바꾸기 전에는 묻는다. */
export function ZipCause({ thumb = false, times = 5 }: P & { /** 여닫아 볼 수 */ times?: number } = {}) {
  type V = { step: 'ask' | 'fix' | 'try' | 'whole' | 'works' | 'agreed' | 'declined'; why: Cause | ''; n: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'ask', why: '', n: 0 }), (s) => (({ split: { step: 'fix', why: 'split' }, stuck: { step: 'fix', why: 'stuck' }, bottom: { step: 'fix', why: 'bottom' }, teeth: { step: 'whole', why: 'teeth' }, test: { step: 'try', why: 'split', n: 3 }, again: { step: 'whole', why: 'split' }, works: { step: 'works', why: 'split', n: times }, agreed: { step: 'agreed', why: 'teeth' }, declined: { step: 'declined', why: 'teeth' } }) as Record<string, Partial<V>>)[s] ?? {});
  const c = v.why ? CAUSE[v.why] : null, go0 = { step: 'ask' as const, why: '' as const, n: 0 };
  const say = { ask: '지퍼가 어떻게 말썽인가요?', fix: c?.[1] ?? '', try: `${times}번 여닫아 봐요`, whole: CAUSE.teeth[1], works: `${times}번 모두 벌어지지 않았어요`, agreed: '지퍼를 통째로 바꿔요', declined: '바꾸지 않고 돌려줘요' }[v.step];
  const sub = { ask: '작은 고침으로 되는지 먼저 봐요', fix: c?.[2] ?? '', try: '한 번이라도 벌어지면 멈춰요', whole: v.why === 'teeth' ? CAUSE.teeth[2] : `작게 고쳤지만 또 벌어졌어요. ${CAUSE.teeth[2]}`, works: '손님 앞에서 한 번 더 여닫아 줘요', agreed: '길이와 색을 맞춰 봐요', declined: '지금 어떤지 말해 줘요' }[v.step];
  const shut = v.step === 'works' || v.step === 'agreed', y = 96;
  return (
    <States demo={demo} thumb={thumb} more={{ split: '벌어짐', stuck: '걸림', bottom: '밑이 안 끼워짐', teeth: '이가 빠짐', test: '여닫는 중', again: '또 벌어짐', works: '됐음', agreed: '바꾸기로 함', declined: '안 바꿈' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="점퍼 앞 지퍼" title={say} sub={sub} big={v.step === 'whole'} />
        <Off demo={demo} text="차례는 그대로 할 수 있어요." />
        <Pic h={230} label={`지퍼 그림${c ? `. ${c[0].replace(/요$/, '')} 자리에 표시` : ''}`}>
          <path className="md-cloth" d={shut ? 'M100 10H206V220H100ZM214 10H320V220H214Z' : 'M100 10H168L206 96V220H100ZM320 10H252L214 96V220H320Z'} />
          {Array.from({ length: 15 }, (_, i) => { const t = 16 + i * 14, open = !shut && t < y ? ((y - t) / y) * 40 : 0, gone = v.why === 'teeth' && !shut && (i === 9 || i === 10), wide = v.why === 'split' && ['fix', 'whole'].includes(v.step) && t > y + 20 && t < 190 ? 9 : 0; return gone ? null : <path key={i} className="md-tooth" d={`M${200 - open - wide} ${t}H${211 - open - wide}M${220 + open + wide} ${t + 6}H${209 + open + wide}`} />; })}
          {!shut && <><rect className="md-slide" data-k={v.why === 'split' || v.why === 'stuck' ? 'now' : undefined} x="188" y={y - 10} width="44" height="34" rx="6" /><path className="md-pull" d={`M210 ${y + 24}V${y + 58}`} /></>}
          {v.why === 'stuck' && !shut && <path className="md-stuck" d="M232 84L282 66L286 100Z" />}
          {v.why === 'teeth' && !shut && <rect className="pn-ring" x="180" y="134" width="60" height="38" rx="6" />}
          {v.why === 'bottom' && !shut && <rect className="pn-ring" x="180" y="190" width="60" height="34" rx="6" />}
        </Pic>
        {!thumb && v.step === 'ask' && (Object.keys(CAUSE) as Cause[]).map((k) => <Btn key={k} onClick={() => go({ why: k, step: k === 'teeth' ? 'whole' : 'fix', n: 0 })}>{CAUSE[k][0]}</Btn>)}
        {!thumb && v.step === 'fix' && <><Btn main onClick={() => go({ step: 'try', n: 0 })}>{c![3]}</Btn><Btn onClick={() => go(go0)}>다른 까닭 같아요</Btn></>}
        {!thumb && v.step === 'try' && <><p className="md-tries" aria-live="polite">{Array.from({ length: times }, (_, i) => <i key={i} data-on={i < v.n ? '' : undefined} />)}<b>{times}번 가운데 {v.n}번</b></p><Btn main onClick={() => go(v.n + 1 < times ? { n: v.n + 1 } : { n: times, step: 'works' }, v.n + 1 >= times)}>한 번 여닫았어요</Btn><Btn onClick={() => go({ step: 'whole' })}>또 말썽이에요</Btn></>}
        {!thumb && v.step === 'whole' && <div className="gy-two"><Btn onClick={() => go({ step: 'agreed' })}>바꿔 달래요</Btn><Btn onClick={() => go({ step: 'declined' })}>안 바꾼대요</Btn></div>}
        {!thumb && ['works', 'agreed', 'declined'].includes(v.step) && <Btn onClick={() => go(go0)}>다른 지퍼 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 부러진 바늘 찾기 ── */

const PARTS = ['위쪽', '가운데', '뾰족한 끝'], PLACES = ['옷을 뒤집어 봐요', '기계 속을 봐요', '바닥을 자석으로 훑어요'];

/** 조각을 맞춰 보고 빈 곳이 없을 때만 이어 한다. 못 찾으면 옷을 내주지 않는다. */
export function NeedleHunt({ thumb = false, places = PLACES }: P & { places?: string[] } = {}) {
  type V = { step: 'stop' | 'hunt' | 'fit' | 'aside' | 'hurt' | 'inside' | 'done'; got: boolean[]; at: number; back: 'stop' | 'hunt' };
  const { v, go, demo, send, title } = useDesk<V>(() => ({ step: 'stop', got: [false, false, false], at: 0, back: 'hunt' }), (s) => (({ hunt: { step: 'hunt' }, missing: { step: 'hunt', got: [true, true, false], at: 1 }, fit: { step: 'fit', got: [true, true, true] }, aside: { step: 'aside', got: [true, true, false], at: places.length }, hurt: { step: 'hurt' }, inside: { step: 'inside' }, failed: { step: 'fit', got: [true, true, true] }, done: { step: 'done', got: [true, true, true] } }) as Record<string, Partial<V>>)[s] ?? {});
  const left = v.got.filter((x) => !x).length, lost = PARTS.filter((_, i) => !v.got[i]).join(', ');
  const say = { stop: '기계 전원부터 꺼요', hunt: left ? `조각 ${left}개가 없어요` : '세 조각을 맞춰 봐요', fit: '빈 곳 없이 맞나요?', aside: '이 옷은 내주지 않아요', hurt: '찾기를 멈추고 씻어요', inside: '파내지 말고 병원에 가요', done: '새 바늘을 끼워도 돼요' }[v.step];
  const sub = { stop: '발판에서 발을 떼고 옷을 그대로 둬요', hunt: left ? `찾을 조각: ${lost}` : '끊어진 자리끼리 맞대 봐요', fit: '짧으면 작은 조각이 더 있는 거예요', aside: `${lost} 조각을 못 찾았어요. 따로 두고 책임자에게 말해요`, hurt: '흐르는 물에 씻고, 살 속에 조각이 남았는지 봐요', inside: '움직이지 않게 덮고 바늘 종류를 말해요', done: '조각은 봉투에 붙여 적은 종이와 함께 둬요' }[v.step];
  const start = { step: 'stop' as const, got: [false, false, false], at: 0 };
  return (
    <States demo={demo} thumb={thumb} more={{ hunt: '찾는 중', missing: '하나가 없음', fit: '맞춰 보기', aside: '못 찾음', hurt: '찔렸음', inside: '살에 박힘', done: '다 찾음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="부러진 바늘" title={say} sub={sub} big={['stop', 'aside', 'hurt', 'inside'].includes(v.step)} />
        <Off demo={demo} text="찾기는 그대로 해요. 적은 것은 이어지면 보내요." />
        <Pic h={110} label={`바늘 조각 셋 가운데 찾은 것 ${3 - left}개${left && v.step !== 'stop' ? `, 없는 것 ${lost}` : ''}`}>
          {['M20 32H138L132 44L140 56L134 66H20Z', 'M152 38H272L266 48L274 60H146L154 52Z', 'M288 40H336L402 50L336 60H290L282 50Z'].map((d, i) => <path key={i} className="md-needle" data-k={v.step === 'stop' ? undefined : v.got[i] ? 'ok' : 'none'} d={d} />)}
          {[78, 210, 338].map((x, i) => <text key={x} className="dr-word" x={x} y="94" textAnchor="middle">{PARTS[i]}</text>)}
        </Pic>
        {!thumb && v.step === 'stop' && <Btn main onClick={() => go({ step: 'hunt' })}>전원을 껐어요</Btn>}
        {!thumb && v.step === 'hunt' && <>
          <div role="group" aria-label="찾은 조각">{PARTS.map((x, i) => <Check key={x} on={v.got[i]} onFlip={() => go({ got: v.got.map((g, k) => (k === i ? !g : g)) }, false)} title={`${x} 조각을 찾았어요`} />)}</div>
          {left > 0 ? <><p className="md-place"><small>{places.length}곳 가운데 {Math.min(v.at + 1, places.length)}번째</small><b>{places[Math.min(v.at, places.length - 1)]}</b><span>손으로 쓸지 않아요</span></p><Btn onClick={() => go(v.at + 1 < places.length ? { at: v.at + 1 } : { at: places.length, step: 'aside' }, v.at + 1 >= places.length)}>{v.at + 1 < places.length ? '여기에는 없어요. 다음 곳 보기' : '다 봤는데 없어요'}</Btn></> : <Btn main onClick={() => go({ step: 'fit' })}>맞춰 봤어요</Btn>}
        </>}
        {!thumb && v.step === 'fit' && <><Fail on={send.failed}>적지 못했어요. 찾은 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="빈 곳이 없어요. 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'done' }))} /><Btn onClick={() => go({ step: 'hunt', got: [v.got[0], v.got[1], false], at: 0 })}>짧거나 모르겠어요</Btn></>}
        {!thumb && v.step === 'aside' && <Btn onClick={() => go({ step: 'hunt', at: 0 })}>다시 찾기</Btn>}
        {!thumb && v.step === 'hurt' && <div className="gy-two"><Btn onClick={() => go({ step: 'inside' })}>박힌 것 같아요</Btn><Btn onClick={() => go({ step: v.back })}>안 남았어요</Btn></div>}
        {!thumb && v.step === 'inside' && <Btn onClick={() => go({ step: 'aside', at: places.length })}>병원에 보냈어요</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>처음부터 다시 보기</Btn>}
        {!thumb && ['stop', 'hunt'].includes(v.step) && <Btn onClick={() => go({ step: 'hurt', back: v.step as 'stop' | 'hunt' })}>손을 찔렸어요</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 다리기 전에 시험하기 ── */

/** 모르면 가장 낮은 온도에서 시작하고 달라지면 한 단계씩 낮춘다. */
export function PressTest({ thumb = false, heat = [110, 150, 200] }: P & { /** 점 하나, 둘, 셋의 온도 */ heat?: number[] } = {}) {
  type V = { step: 'label' | 'test' | 'ok' | 'no' | 'away'; dots: number; known: boolean; why: 'label' | 'stick' | 'low'; low: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'label', dots: 0, known: true, why: 'label', low: false }), (s) => (({ test: { step: 'test', dots: 2 }, unknown: { step: 'test', dots: 1, known: false }, lower: { step: 'test', dots: 1, low: true }, ok: { step: 'ok', dots: 2 }, ban: { step: 'no', why: 'label' }, stick: { step: 'no', why: 'stick', dots: 2 }, away: { step: 'away', dots: 2 } }) as Record<string, Partial<V>>)[s] ?? {});
  const t = heat[v.dots - 1], drop = () => go(v.dots > 1 ? { dots: v.dots - 1, low: true } : { step: 'no', why: 'low' });
  const say = { label: '옷 안쪽 표시를 봐요', test: '안 보이는 곳에 한 번 눌러요', ok: `${t}도까지만 다려요`, no: '다리지 않아요', away: '다리미를 끄고 세워 둬요' }[v.step];
  const sub = { label: '다리미 그림 안의 점을 세요', test: v.low ? `${t}도로 낮췄어요. 다른 안쪽에 다시 눌러요` : v.known ? `${t}도에서 천을 덧대고 눌러요` : `모를 때는 가장 낮은 ${t}도에서 시작해요`, ok: '천을 덧대고 다려요. 온도를 올리면 다시 시험해요', no: { label: '표시가 다리지 말라고 해요', stick: '바로 떼요. 녹은 곳을 문지르지 않아요', low: '가장 낮은 온도에서도 달라졌어요. 손님에게 말해요' }[v.why], away: '돌아오면 온도부터 다시 봐요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ test: '시험하기', unknown: '표시를 모름', lower: '낮춰서 다시', ok: '달라지지 않음', ban: '다리지 말라는 표시', stick: '눌어붙음', away: '자리 비우기' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.dots && v.step !== 'label' ? `다리미 점 ${v.dots}개, ${t}도` : '고친 셔츠'} title={say} sub={sub} big={v.step === 'no' || v.step === 'away'} />
        <Off demo={demo} text="차례는 그대로 할 수 있어요." />
        <Pic h={170} label={v.step === 'no' ? '다리지 않는다는 표시' : v.step === 'away' ? '꺼서 세워 둔 다리미' : v.dots ? `다리미 그림에 점 ${v.dots}개` : '점을 아직 세지 않은 다리미 그림'}>
          {v.step === 'away' ? <path className="md-iron" d="M180 152V60Q180 26 214 22L236 152ZM166 152H252" /> : <><path className="md-iron" d="M96 138Q100 62 188 60H296L318 138Z" /><path className="md-grip" d="M190 60Q194 26 226 26H300" /></>}
          {v.step === 'label' ? <text className="pn-big" x="212" y="122" textAnchor="middle">?</text> : v.step !== 'no' && v.step !== 'away' && Array.from({ length: v.dots }, (_, i) => <circle key={i} className="md-dot" cx={212 + (i - (v.dots - 1) / 2) * 38} cy="104" r="10" />)}
          {v.step === 'no' && <path className="dr-block" d="M90 14L330 156M330 14L90 156" />}
        </Pic>
        {!thumb && v.step === 'label' && <>{heat.map((h, i) => <Btn key={h} onClick={() => go({ step: 'test', dots: i + 1, known: true, low: false })}>{`점 ${i + 1}개, ${h}도까지`}</Btn>)}<div className="gy-two"><Btn onClick={() => go({ step: 'no', why: 'label', dots: 0 })}>엑스 표시예요</Btn><Btn onClick={() => go({ step: 'test', dots: 1, known: false, low: false })}>없거나 모르겠어요</Btn></div><Line icon="info">섞은 천은 가장 약한 실에 맞춰요.</Line></>}
        {!thumb && v.step === 'test' && <><Btn onClick={() => go({ step: 'ok' })}>달라지지 않았어요</Btn><div className="gy-two"><Btn onClick={drop}>번들거려요</Btn><Btn onClick={drop}>모르겠어요</Btn></div><Btn onClick={() => go({ step: 'no', why: 'stick' })}>눌어붙었어요</Btn></>}
        {!thumb && v.step === 'ok' && <>{v.dots < heat.length && v.known === false && <Btn onClick={() => go({ step: 'test', dots: v.dots + 1, low: false, known: true })}>{`${heat[v.dots]}도로 올려 다시 시험하기`}</Btn>}<Btn onClick={() => go({ step: 'away' })}>자리를 비워요</Btn><Btn onClick={() => go({ step: 'label', dots: 0, known: true, low: false })}>다 다렸어요. 다음 옷 보기</Btn></>}
        {!thumb && v.step === 'away' && <Btn main onClick={() => go({ step: 'test', low: false })}>돌아왔어요. 다시 시험하기</Btn>}
        {!thumb && v.step === 'no' && <Btn onClick={() => go({ step: 'label', dots: 0, known: true, low: false })}>다음 옷 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 아이 옷 끈 보기 ── */

const AGES = ['3살 아래', '3~6살', '7~12살', '13살부터', '모르겠어요'], CORDS = ['모자와 목', '허리', '밑단'], CORD_AT: [number, number][] = [[210, 74], [210, 166], [160, 214]];

/** 어린아이 옷의 목 끈은 길이를 재지 않고 뺀다. */
export function CordCheck({ thumb = false, long = 20 }: P & { /** 늘어뜨린 한쪽 끝의 길이(cm) */ long?: number } = {}) {
  type V = { step: 'age' | 'look' | 'size' | 'fix' | 'done' | 'add' | 'grown'; age: number; i: number; cm: number; held: boolean; plain: boolean; todo: string[]; did: string[]; bad: number[] };
  const neck = '목 끈을 빼요', list = [neck, `허리끈을 ${long}cm로 줄여요`, '허리끈 가운데를 박아요'];
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'age', age: -1, i: 0, cm: 26, held: false, plain: false, todo: [], did: [], bad: [] }), (s) => (({ look: { step: 'look', age: 1 }, size: { step: 'size', age: 1, i: 1, todo: [neck], bad: [0] }, fix: { step: 'fix', age: 1, i: 3, todo: list, did: [neck], bad: [0, 1] }, done: { step: 'done', age: 1, i: 3, todo: list, did: list, bad: [0, 1] }, none: { step: 'done', age: 1, i: 3 }, add: { step: 'add', age: 1, i: 3 }, grown: { step: 'grown', age: 3, i: 3 } }) as Record<string, Partial<V>>)[s] ?? {});
  const young = v.age === 0 || v.age === 1 || v.age === 4, spot = CORDS[v.i], left = v.todo.filter((x) => !v.did.includes(x)).length, name = ['목 끈', '허리끈', '밑단 끈'][v.i];
  const next = (more: string[]) => { const todo = [...v.todo, ...more], end = v.i + 1 >= CORDS.length; go({ todo, bad: more.length ? [...v.bad, v.i] : v.bad, i: v.i + 1, step: !end ? 'look' : todo.length ? 'fix' : 'done', cm: 26, held: false, plain: false }); };
  const sized = () => next([v.cm > long && `${name}을 ${long}cm로 줄여요`, !v.held && `${name} 가운데를 박아요`, !v.plain && `${name} 끝의 매듭과 장식을 빼요`].filter(Boolean) as string[]);
  const say = { age: '입을 아이가 몇 살인가요?', look: `${spot}에 끈이 있나요?`, size: `${name}의 길이를 재요`, fix: left ? `고칠 것이 ${left}가지예요` : '모두 고쳤어요', done: v.todo.length ? '끈을 모두 고쳤어요' : '고칠 끈이 없어요', add: '목에는 끈을 달지 않아요', grown: '이 기준은 쓰지 않아요' }[v.step];
  const sub = { age: '모르면 가장 어린 쪽으로 봐요', look: v.i === 0 && young ? '어린아이 옷이면 짧아도 빼요' : '안으로 들어간 끈도 꺼내 봐요', size: '옷을 펴 놓고 늘어뜨린 한쪽 끝을 재요', fix: '다 고친 다음 내줘요', done: '본 곳만 말해 줘요', add: '미끄럼틀이나 문에 걸리면 목이 졸릴 수 있어요', grown: '긴 끈은 문에 걸릴 수 있다고 말해 줘요' }[v.step];
  const start = { step: 'age' as const, age: -1, i: 0, todo: [], did: [], bad: [] };
  return (
    <States demo={demo} thumb={thumb} more={{ look: '목 보기', size: '길이 재기', fix: '고칠 것', done: '다 고침', none: '끈이 없음', add: '달아 달라고 함', grown: '큰 아이' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.age < 0 ? '아이 점퍼' : `아이 점퍼, ${v.age === 4 ? '나이 모름' : AGES[v.age]}`} title={say} sub={sub} big={v.step === 'add' || v.step === 'look'} />
        <Off demo={demo} text="차례는 그대로 할 수 있어요." />
        <Coat cords label={`아이 점퍼 앞모습.${spot && (v.step === 'look' || v.step === 'size') ? ` 지금 볼 곳 ${spot}` : ` 고칠 곳 ${v.bad.length}`}`} at={CORD_AT} marks={CORDS.map((_, i) => ((v.step === 'look' || v.step === 'size') && i === v.i ? 'now' : v.step === 'add' && i === 0 ? 'bad' : i < v.i && v.step !== 'grown' ? (v.bad.includes(i) && v.step !== 'done' ? 'bad' : 'ok') : undefined))} />
        {!thumb && v.step === 'age' && <div className="gy-two">{AGES.map((x, i) => <Btn key={x} onClick={() => go({ age: i, step: i === 3 ? 'grown' : 'look' })}>{x}</Btn>)}</div>}
        {!thumb && v.step === 'look' && <div className="gy-two"><Btn onClick={() => next([])}>끈이 없어요</Btn><Btn onClick={() => (v.i === 0 && young ? next([neck]) : go({ step: 'size', cm: 26, held: false, plain: false }))}>끈이 있어요</Btn></div>}
        {!thumb && v.step === 'size' && <><Count name="한쪽 끝 길이" n={v.cm} min={1} max={60} unit="cm" thumb={thumb} onSet={(n) => go({ cm: n }, false)} /><Check on={v.held} onFlip={() => go({ held: !v.held }, false)} title="가운데를 박아 안 빠져요" /><Check on={v.plain} onFlip={() => go({ plain: !v.plain }, false)} title="끝에 매듭이나 장식이 없어요" /><Btn main onClick={sized}>다음 곳 보기</Btn></>}
        {!thumb && v.step === 'fix' && <><div role="group" aria-label="고칠 것">{v.todo.map((x) => <Check key={x} on={v.did.includes(x)} onFlip={() => go({ did: flip(v.did, x) }, false)} title={x} />)}</div><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>모두 고쳤어요</Btn></>}
        {!thumb && v.step === 'done' && <>{young && <Btn onClick={() => go({ step: 'add' })}>목에 끈을 달아 달래요</Btn>}</>}
        {!thumb && v.step === 'add' && <div className="gy-two"><Btn onClick={() => go({ step: 'done' })}>똑딱단추로 해요</Btn><Btn onClick={() => go({ step: 'done' })}>고무줄로 해요</Btn></div>}
        {!thumb && ['done', 'grown'].includes(v.step) && <Btn onClick={() => go(start)}>다음 옷 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 입어 보고 내주기 ── */

const POSES: [string, string][] = [['서기', '편하게 서서 앞을 봐요'], ['앉기', '의자에 앉아 무릎을 굽혀요'], ['팔 들기', '두 팔을 머리 위로 들어요'], ['걷기', '몇 걸음 걸어 봐요']], SPOT = ['목', '어깨', '품', '허리', '밑단'];
const POSE = ['M210 58V122M210 72L184 108M210 72L236 108M210 122L192 186M210 122L228 186', 'M210 58V122M210 72L236 104M210 122H254V178M174 130H226M178 130V184M224 130V184', 'M210 58V122M210 74L178 30M210 74L242 30M210 122L194 186M210 122L226 186', 'M210 58V122M210 72L178 98M210 72L240 92M210 122L172 180M210 122L240 156L232 188'];

/** 핀 수가 맞아야 입힌다. 불편하면 고치고 핀부터 다시 센다. */
export function TryFit({ thumb = false, pins = 8 }: P & { /** 꽂은 핀 */ pins?: number } = {}) {
  type V = { step: 'pins' | 'wear' | 'where' | 'mend' | 'ready' | 'given'; out: number; i: number; spots: string[]; skip: boolean };
  const { v, go, demo, send, title } = useDesk<V>(() => ({ step: 'pins', out: 0, i: 0, spots: [], skip: false }), (s) => (({ left: { out: pins - 1 }, all: { out: pins }, wear: { step: 'wear', out: pins }, sit: { step: 'wear', out: pins, i: 1 }, arms: { step: 'wear', out: pins, i: 2 }, where: { step: 'where', out: pins, i: 1, spots: ['허리'] }, mend: { step: 'mend', out: pins, i: 1, spots: ['허리'] }, ready: { step: 'ready', out: pins, i: 4 }, failed: { step: 'ready', out: pins, i: 4 }, given: { step: 'given', out: pins, i: 4 } }) as Record<string, Partial<V>>)[s] ?? {});
  const left = pins - v.out, pose = POSES[v.i] ?? POSES[0];
  const say = { pins: left ? `핀 ${left}개가 남았어요` : '핀을 모두 뺐어요', wear: pose[0] === '서기' ? '서 봐요' : pose[0] === '앉기' ? '앉아 봐요' : pose[0] === '걷기' ? '걸어 봐요' : '팔을 들어 봐요', where: '어디가 불편한가요?', mend: `${v.spots.join(', ')} 고치기`, ready: v.skip ? '안 입어 보고 내줘요' : '모두 편하대요', given: '옷을 내줬어요' }[v.step];
  const sub = { pins: left ? '다 뺄 때까지 입히지 않아요' : '꽂은 수와 뺀 수가 같아요', wear: `${pose[1]}. 편한지 물어요`, where: '옷의 자리로만 적어요', mend: '핀을 새로 꽂으면 처음부터 다시 세요', ready: '자른 천과 남은 단추를 함께 줘요', given: v.skip ? '입어 보지 않았다고 적었어요' : '며칠 입어 보고 불편하면 오라고 해요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ left: '핀이 남음', all: '핀을 다 뺌', wear: '서기', sit: '앉기', arms: '팔 들기', where: '불편한 곳', mend: '다시 고치기', ready: '내주기 전', given: '내줬음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'wear' ? `${POSES.length}가지 가운데 ${v.i + 1}번째` : `고친 원피스, 꽂은 핀 ${pins}개`} title={say} sub={sub} big={(v.step === 'pins' && left > 0) || v.step === 'wear'} />
        <Off demo={demo} text="차례는 그대로 해요. 내준 것은 이어지면 보내요." />
        {v.step === 'pins' ? <div className="md-pins" role="img" aria-label={`핀 ${pins}개 가운데 뺀 것 ${v.out}개`}>{Array.from({ length: pins }, (_, i) => <i key={i} data-on={i < v.out ? '' : undefined} />)}</div> : (v.step === 'wear' || v.step === 'where') && <Pic h={200} label={`${pose[0]} 자세의 사람`}><circle className="md-face" cx="210" cy="38" r="18" /><path className="md-man" d={POSE[v.i] ?? POSE[0]} /></Pic>}
        {!thumb && v.step === 'pins' && <><Count name="뺀 핀" n={v.out} max={pins} unit="개" thumb={thumb} onSet={(out) => go({ out }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'wear', i: 0 })}>입혀 보기</Btn><Btn off={left > 0} onClick={() => go({ step: 'ready', skip: true })}>안 입어 보겠대요</Btn></>}
        {!thumb && v.step === 'wear' && <div className="gy-two"><Btn onClick={() => go(v.i + 1 < POSES.length ? { i: v.i + 1 } : { i: POSES.length, step: 'ready' })}>편하대요</Btn><Btn onClick={() => go({ step: 'where', spots: [] })}>불편하대요</Btn></div>}
        {!thumb && v.step === 'where' && <><Chips legend="옷의 자리" all={SPOT} on={v.spots} onPick={(x) => go({ spots: flip(v.spots, x) }, false)} /><Btn main off={!v.spots.length} onClick={() => go({ step: 'mend' })}>다시 고치기로 했어요</Btn></>}
        {!thumb && v.step === 'mend' && <Btn main onClick={() => go({ step: 'pins', out: 0, i: 0, spots: [] })}>고쳤어요. 핀부터 세기</Btn>}
        {!thumb && v.step === 'ready' && <><Fail on={send.failed}>내준 것을 적지 못했어요. 다시 눌러 주세요</Fail><Go send={send} demo={demo} label="내주고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go({ step: 'given' }))} /></>}
        {!thumb && v.step === 'given' && <Btn onClick={() => go({ step: 'pins', out: 0, i: 0, spots: [], skip: false })}>다음 옷 내주기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

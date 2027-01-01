import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Line, Off, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Fail, Hush, keep, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './hardware.css';
import './stationery.css';
import './bikeshop.css';
import './schoolmeal.css';

/*
 * WSDS 1.71.0 학교 급식실 8종.
 * 음식과 사람과 수는 지어낸 예시다. 온도, 진하기, 시간, 무게, 전화번호는 앱이 넘긴다.
 * 화면은 음식이 괜찮다고 정하지 않고, 재거나 본 것을 쓴다. 아프다고 말한 사람을 탓하지 않는다.
 */

const Pic = ({ h, top = 0, label, children }: { h: number; /** 비어 있는 위쪽을 뺀다 */ top?: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 ${top} 420 ${h - top}`} role="img" aria-label={label}>{children}</svg>;
const Ticks = ({ legend, all, on, set }: { legend: string; all: string[]; on: string[]; set: (v: string[]) => void }) => <div role="group" aria-label={legend}>{all.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => set(flip(on, x))} title={x} />)}</div>;
const Word = ({ x, y, end, mid, children }: { x: number; y: number; end?: boolean; mid?: boolean; children: ReactNode }) => <text className="dr-word" x={x} y={y} textAnchor={end ? 'end' : mid ? 'middle' : undefined}>{children}</text>;
type Mark = 'ok' | 'off' | 'now' | 'ask' | undefined;
/** 번호가 붙은 자리. 됨은 체크, 안 됨은 가위표, 모름은 물음표로 그린다. */
const Spot = ({ x, y, n, k }: { x: number; y: number; n: number; k: Mark }) => <g><circle className="bks-spot" data-k={k === 'ask' ? 'off' : k} cx={x} cy={y} r="17" />{k === 'ok' ? <path className="st-tick" d={`M${x - 8} ${y}L${x - 2} ${y + 7}L${x + 9} ${y - 7}`} /> : k === 'off' ? <path className="st-cross" d={`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`} /> : <Word x={x} y={y + 6} mid>{k === 'ask' ? '?' : n}</Word>}</g>;
/** 눈금 줄. 한도와 지금을 한 줄에 그린다. */
const Ruler = ({ y, marks, at, lines, now, bad }: { y: number; marks: number[]; at: (n: number) => number; lines: number[]; now?: number; bad?: boolean }) => <>
  <path className="md-top" d={`M${at(marks[0])} ${y}H${at(marks[marks.length - 1])}`} />{marks.map((n) => <g key={n}><path className="st-mark" d={`M${at(n)} ${y}V${y + 12}`} /><Word x={at(n)} y={y + 32} mid>{n}</Word></g>)}
  {lines.map((n) => <path key={n} className="bks-limit" d={`M${at(n)} ${y - 42}V${y}`} />)}{now !== undefined && <circle className="bks-now" data-k={bad ? 'off' : undefined} cx={at(now)} cy={y} r="13" />}
</>;

/* ── 조리 전 몸 보기 ── */

const ASKS = ['배가 아프거나 설사해요', '열이 나거나 토했어요', '집에 노로바이러스를 앓는 사람이 있어요', '손에 상처가 있어요'];
const COVER = ['덮고 장갑을 꼈어요', '덮지 못해요'];
const BODY: [number, number][] = [[210, 142], [210, 62], [338, 84], [108, 132]];

/** 아프다고 말하면 탓하지 않고 쉬게 한다. 몰라요도 있는 것으로 본다. */
export function CookFit({ thumb = false }: P = {}) {
  type V = { step: 'ask' | 'rest' | 'other' | 'fit'; got: Record<string, string>; cover: string };
  const none = Object.fromEntries(ASKS.map((s) => [s, '없어요'])), start = { step: 'ask' as const, got: {}, cover: '' };
  const { v, go, demo: d0, send, title } = useDesk<V>(() => start, (s) => (({ sick: { got: { [ASKS[0]]: '있어요' } }, unsure: { got: { ...none, [ASKS[1]]: '몰라요' } }, home: { got: { ...none, [ASKS[2]]: '있어요' } }, hand: { got: { ...none, [ASKS[3]]: '있어요' } }, covered: { got: { ...none, [ASKS[3]]: '있어요' }, cover: COVER[0] }, other: { step: 'other', got: { ...none, [ASKS[3]]: '있어요' }, cover: COVER[1] }, clear: { got: none }, fit: { step: 'fit', got: none }, rest: { step: 'rest', got: { [ASKS[0]]: '있어요' } }, failed: { got: { [ASKS[0]]: '있어요' } } }) as Record<string, Partial<V>>)[s] ?? {});
  const demo = keep(d0), yes = (i: number) => !!v.got[ASKS[i]] && v.got[ASKS[i]] !== '없어요', sick = yes(0) || yes(1), home = yes(2), stay = sick || home, left = ASKS.filter((s) => !v.got[s]).length, hand = yes(3);
  const say = { ask: sick ? '오늘은 조리하지 않아요' : home ? '나을 때까지 들어오지 않아요' : left ? '조리복을 입기 전에 물어요' : hand ? (v.cover === COVER[0] ? '덮은 채로 조리해요' : '상처를 덮을 수 있나요?') : '네 가지가 다 없어요', rest: '오늘은 쉬어요', other: '음식을 만지지 않는 일을 해요', fit: '조리를 시작해요' }[v.step];
  const sub = { ask: stay ? '말해 줘서 고마워요. 대신 올 사람은 여기서 찾아요' : left ? `${left}가지 남았어요. 몰라요도 괜찮아요` : hand ? (v.cover === COVER[0] ? '젖으면 새로 덮고 장갑을 바꿔요' : '물이 안 들어가게 덮고 장갑을 껴요') : '일하다가 아프면 바로 말해요', rest: '대신 올 사람을 찾고 있어요. 까닭은 알리지 않았어요', other: '나을 때까지 상자 나르기와 적는 일을 맡아요', fit: '손을 씻고 장갑을 껴요' }[v.step];
  return (
    <States demo={d0} thumb={thumb} more={{ sick: '배 아픔', unsure: '모르겠음', home: '집에 앓는 사람', hand: '손 상처', covered: '상처 덮음', other: '다른 일', clear: '다 없음', fit: '조리 시작', rest: '쉼' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="조리 전" title={say} sub={sub} big={v.step === 'rest' || (v.step === 'ask' && stay)} />
        <Off demo={d0} text="묻는 것은 그대로 해요. 쉬는 사람은 전화로도 알려요." />
        <Pic h={200} label={v.step === 'ask' ? `조리하는 사람 그림. ${ASKS.map((s) => `${s}: ${v.got[s] ?? '아직'}`).join(', ')}` : '조리하는 사람 그림'}>
          <path className="smk-cook" d="M178 40V18Q176 6 190 8Q210 -4 230 8Q244 6 242 18V40Z" /><circle className="smk-cook" cx="210" cy="62" r="30" /><path className="smk-cook" d="M166 196V118Q168 98 190 96H230Q252 98 254 118V196" /><path className="smk-arm" d="M172 112L108 132M248 112L296 150" />
          <path className="smk-home" d="M296 76L338 42L380 76V118H296Z" />
          {v.step === 'ask' && BODY.map(([x, y], i) => { const a = v.got[ASKS[i]], ok = a === '없어요' || (i === 3 && v.cover === COVER[0]); return <Spot key={i} x={x} y={y} n={i + 1} k={!a ? undefined : ok ? 'ok' : a === '몰라요' ? 'ask' : 'off'} />; })}
        </Pic>
        {!thumb && v.step === 'ask' && <>{ASKS.map((s, i) => <Chips key={s} legend={`${i + 1}. ${s}`} all={['없어요', '있어요', '몰라요']} on={[v.got[s] ?? '']} onPick={(x) => go({ got: { ...v.got, [s]: x }, cover: '' }, false)} />)}
          {!stay && !left && hand && <Chips legend="상처 덮기" all={COVER} on={[v.cover]} onPick={(cover) => go({ cover }, false)} />}
          <Fail on={send.failed}>아직 못 보냈어요. 전화로 알려도 돼요</Fail>
          {stay ? <Go send={send} demo={demo} label="쉬고 대신 올 사람 찾기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'rest' }))} /> : v.cover === COVER[1] ? <Btn main onClick={() => go({ step: 'other' })}>다른 일 맡기</Btn> : <Btn main off={left > 0 || (hand && !v.cover)} onClick={() => go({ step: 'fit' })}>조리복 입기</Btn>}</>}
        {!thumb && v.step === 'fit' && <Btn onClick={() => go({ step: 'ask', got: { ...v.got, [ASKS[0]]: '있어요' } })}>하다가 아파요</Btn>}
        {!thumb && v.step !== 'ask' && <Btn onClick={() => go(start)}>다음 사람 묻기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 식재료 온도 받기 ── */

export type Crate = { name: string; /** 받을 온도(℃). 없으면 언 것이다 */ most?: number; now: number; /** 이 재료를 쓰는 음식 */ dish: string };
const CRATES: Crate[] = [{ name: '채소', most: 10, now: 8, dish: '나물' }, { name: '고기', most: 5, now: 7, dish: '불고기' }, { name: '냉동만두', now: -16, dish: '만둣국' }];
const THAW = ['상자가 젖은 채 얼었어요', '서로 붙어 얼었어요'];
const INSTEAD = ['두부조림', '달걀찜', '영양사에게 묻기'];

/** 온도를 넘으면 조금이라도 받지 않는다. 언 것은 녹았던 자국을 본다. */
export function CrateCheck({ thumb = false, crates = CRATES }: P & { crates?: Crate[] } = {}) {
  type V = { step: 'check' | 'swap' | 'done'; at: number; t: number[]; thaw: Record<string, string>; got: string[]; swap: string };
  const t0 = crates.map((c) => c.now), start = { step: 'check' as const, at: 0, t: t0, thaw: {}, got: [], swap: '' }, dry = Object.fromEntries(THAW.map((s) => [s, '없어요']));
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ warm: { at: 1, got: ['in'] }, ice: { at: 2, got: ['in', 'in'] }, dry: { at: 2, got: ['in', 'in'], thaw: dry }, wet: { at: 2, got: ['in', 'in'], thaw: { ...dry, [THAW[0]]: '있어요' } }, swap: { step: 'swap', got: ['in', 'back', 'in'] }, done: { step: 'done', got: ['in', 'in', 'in'] }, some: { step: 'done', got: ['in', 'back', 'in'], swap: INSTEAD[0] } }) as Record<string, Partial<V>>)[s] ?? {});
  const c = crates[v.at], ice = c.most === undefined, over = !ice && v.t[v.at] > c.most!, seen = THAW.every((s) => v.thaw[s]), wet = THAW.some((s) => v.thaw[s] && v.thaw[s] !== '없어요'), bad = ice ? wet : over, back = crates.filter((_, i) => v.got[i] === 'back');
  const say = { check: bad ? `${c.name}, 돌려보내요` : ice ? (seen ? `${c.name}, 받아요` : '녹았던 자국이 있나요?') : `${c.name} ${v.t[v.at]}℃, 받아요`, swap: `${back.map((x) => x.dish).join(', ')} 대신 무엇을 내나요?`, done: back.length ? `${crates.length - back.length}가지를 받았어요` : '다 받았어요' }[v.step];
  const sub = { check: ice ? (wet ? '녹았다 다시 언 것으로 봐요' : seen ? '자국이 없고 아직 얼어 있어요' : '겉만 보지 말고 상자를 열어 봐요') : over ? `${v.t[v.at]}℃예요. ${c.most}℃까지 받아요` : `${c.most}℃까지 받아요`, swap: '돌려보낸 재료로 만들 음식이에요', done: back.length ? `돌려보낸 것: ${back.map((x) => x.name).join(', ')}. ${v.swap === INSTEAD[2] ? '바꿀 음식은 영양사가 정해요' : `바꿀 음식: ${v.swap}`}` : '바로 냉장고와 냉동고에 넣어요' }[v.step];
  const next = (how: string) => { const got = [...v.got]; got[v.at] = how; go(v.at + 1 < crates.length ? { got, at: v.at + 1 } : { got, step: got.includes('back') ? 'swap' : 'done' }); };
  const X = (n: number) => 40 + n * 22.5;
  return (
    <States demo={demo} thumb={thumb} more={{ warm: '따뜻함', ice: '언 것 보기', dry: '자국 없음', wet: '녹았던 자국', swap: '대신할 것', some: '하나 돌려보냄', done: '다 받음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'check' ? `${crates.length}상자 가운데 ${v.at + 1}번째` : '재료 받기'} title={say} sub={sub} big={v.step === 'check' && bad} />
        <Off demo={demo} text="재고 적는 일은 그대로 할 수 있어요." />
        <Pic h={v.step === 'check' && !ice ? 220 : 124} label={crates.map((x, i) => `${x.name} ${v.got[i] === 'in' ? '받음' : v.got[i] === 'back' ? '돌려보냄' : i === v.at ? '보는 중' : '아직'}`).join(', ')}>
          {crates.map((x, i) => { const px = 20 + i * 135, k = v.got[i] === 'back' ? 'off' : v.step === 'check' && i === v.at ? 'now' : undefined; return <g key={x.name}><path className="smk-crate" data-k={k} d={`M${px} 30H${px + 110}V104H${px}Z`} /><path className="st-lines" d={`M${px + 8} 54H${px + 102}M${px + 8} 80H${px + 102}`} /><Word x={px + 55} y={20} mid>{x.name}</Word>{v.got[i] && <Spot x={px + 55} y={67} n={i + 1} k={v.got[i] === 'in' ? 'ok' : 'off'} />}{x.most === undefined && !v.got[i] && <path className="smk-ice" d={`M${px + 55} 48V86M${px + 38} 57L${px + 72} 77M${px + 72} 57L${px + 38} 77`} />}</g>; })}
          {v.step === 'check' && !ice && <><Ruler y={176} marks={[0, 5, 10, 15]} at={X} lines={[c.most!]} now={Math.max(0, Math.min(15, v.t[v.at]))} bad={over} /><Word x={400} y={166} end>℃</Word></>}
        </Pic>
        {!thumb && v.step === 'check' && <>{ice ? THAW.map((s) => <Chips key={s} legend={s} all={['없어요', '있어요', '몰라요']} on={[v.thaw[s] ?? '']} onPick={(x) => go({ thaw: { ...v.thaw, [s]: x } }, false)} />) : <Count name="잰 온도" n={v.t[v.at]} min={0} max={15} unit="℃" thumb={thumb} onSet={(n) => go({ t: v.t.map((x, i) => (i === v.at ? n : x)) }, false)} />}
          {bad ? <Btn main onClick={() => next('back')}>돌려보내기</Btn> : <Btn main off={ice && !seen} onClick={() => next('in')}>받기</Btn>}</>}
        {!thumb && v.step === 'swap' && INSTEAD.map((x) => <Btn key={x} onClick={() => go({ step: 'done', swap: x })}>{x}</Btn>)}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다음 차 받기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 생채소 소독 ── */

/** 진하기를 재어 범위에 든 다음에만 담근다. 잎이 떠오르면 처음부터 센다. */
export function LeafSoak({ thumb = false, low = 100, high = 130, minutes = 5 }: P & { /** 정한 진하기(ppm) */ low?: number; high?: number; /** 담글 시간(분) */ minutes?: number } = {}) {
  type V = { step: 'raw' | 'heat' | 'wash' | 'mix' | 'soak' | 'rinse' | 'done'; ppm: number; left: number; up: boolean; smell: boolean };
  const start = { step: 'raw' as const, ppm: 80, left: minutes, up: false, smell: false };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ heat: { step: 'heat' }, wash: { step: 'wash' }, weak: { step: 'mix' }, fits: { step: 'mix', ppm: 110 }, strong: { step: 'mix', ppm: 160 }, soak: { step: 'soak', ppm: 110, left: 3 }, up: { step: 'soak', ppm: 110, up: true }, rinse: { step: 'rinse' }, smell: { step: 'rinse', smell: true }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const weak = v.ppm < low, strong = v.ppm > high;
  const say = { raw: '익히지 않고 내나요?', heat: '소독하지 않고 익혀요', wash: '잎을 나눠 흐르는 물에 씻어요', mix: weak ? '소독제를 더 넣어요' : strong ? '물을 더 넣어요' : `${v.ppm}ppm, 범위에 들어요`, soak: v.up ? '눌러 담그고 처음부터 세요' : `${v.left}분 더 담가요`, rinse: v.smell ? '한 번 더 헹궈요' : '먹는 물로 헹궈요', done: '다 헹궜어요' }[v.step];
  const sub = { raw: '샐러드, 쌈 채소, 껍질째 먹는 과일이에요', heat: '씻은 다음 속까지 익혀요', wash: '흙이 남으면 소독제가 약해져요', mix: weak || strong ? `지금 ${v.ppm}ppm이에요. ${low}부터 ${high}ppm까지예요` : `${minutes}분 담가요`, soak: v.up ? '떠오른 잎은 소독이 안 돼요' : '잎이 물 위로 나오지 않게 봐요', rinse: '소독제 냄새가 안 날 때까지 헹궈요', done: '물을 빼고 차갑게 둬요' }[v.step];
  const X = (n: number) => 40 + n * 1.7, tub = ['wash', 'soak', 'rinse', 'done'].includes(v.step);
  return (
    <States demo={demo} thumb={thumb} more={{ heat: '익힐 것', wash: '씻기', weak: '묽음', fits: '범위에 듦', strong: '진함', soak: '담그는 중', up: '떠오름', rinse: '헹구기', smell: '냄새 남음', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="상추와 깻잎" title={say} sub={sub} big={v.step === 'heat' || (v.step === 'mix' && (weak || strong)) || (v.step === 'soak' && v.up) || (v.step === 'rinse' && v.smell)} />
        <Off demo={demo} text="재고 세는 일은 그대로 할 수 있어요." />
        {tub || v.step === 'raw' || v.step === 'heat' ? <Pic h={176} top={tub ? (v.step === 'wash' || v.step === 'rinse' ? 0 : 44) : 92} label={v.step === 'soak' ? (v.up ? '소독 통. 잎 하나가 물 위로 떠올랐어요' : `소독 통에 잠긴 잎. ${v.left}분 남았어요`) : v.step === 'wash' || v.step === 'rinse' ? '흐르는 물 아래의 잎' : '잎채소'}>
          {(v.step === 'wash' || v.step === 'rinse') && <path className="smk-tap" d="M250 6H210V34M210 46V60M196 46V60M224 46V60" />}
          {tub && <path className="smk-tub" d="M70 58L86 166H334L350 58" />}{v.step === 'soak' && <path className="bks-water" d="M75 88H345L334 164H86Z" />}
          {([[130, 124], [188, 138], [246, 122], [298, 140]] as const).map(([x, y], i) => { const up = v.step === 'soak' && v.up && i === 2, cy = up ? 76 : y; return <g key={x}><path className="smk-leaf" data-k={up ? 'off' : undefined} d={`M${x - 26} ${cy}Q${x} ${cy - 30} ${x + 26} ${cy}Q${x} ${cy + 30} ${x - 26} ${cy}Z`} /><path className="st-lines" d={`M${x - 18} ${cy}H${x + 18}`} /></g>; })}
        </Pic> : <Pic h={140} label={`진하기 줄. ${low}부터 ${high}ppm, 지금 ${v.ppm}ppm`}>
          <rect className="bks-band" data-k="rim" x={X(low)} y="26" width={X(high) - X(low)} height="48" /><Ruler y={80} marks={[0, 50, 100, 150, 200]} at={X} lines={[]} now={v.ppm} bad={weak || strong} /><Word x={380} y={136} end>ppm</Word>
        </Pic>}
        {!thumb && v.step === 'raw' && <><Btn onClick={() => go({ step: 'wash' })}>익히지 않아요</Btn><Btn onClick={() => go({ step: 'heat' })}>익혀서 내요</Btn></>}
        {!thumb && v.step === 'wash' && <Btn main onClick={() => go({ step: 'mix' })}>다 씻었어요</Btn>}
        {!thumb && v.step === 'mix' && <><Count name="시험지로 잰 진하기(ppm)" n={v.ppm} min={0} max={200} step={10} unit="" thumb={thumb} onSet={(ppm) => go({ ppm }, false)} /><Btn main off={weak || strong} onClick={() => go({ step: 'soak', left: minutes, up: false })}>담그기 시작하기</Btn></>}
        {!thumb && v.step === 'soak' && (v.up ? <Btn main onClick={() => go({ up: false, left: minutes })}>눌러 담갔어요</Btn> : <><Btn main onClick={() => go(v.left > 1 ? { left: v.left - 1 } : { step: 'rinse', smell: false }, false)}>1분 지났어요</Btn><Btn onClick={() => go({ up: true })}>잎이 떠올랐어요</Btn></>)}
        {!thumb && v.step === 'rinse' && <><Btn onClick={() => go({ step: 'done' })}>냄새가 안 나요</Btn><Btn onClick={() => go({ smell: true })}>아직 냄새가 나요</Btn></>}
        {!thumb && (v.step === 'done' || v.step === 'heat') && <Btn onClick={() => go(start)}>다른 채소 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 속 온도 재기 ── */

/** 세 곳을 재고 평균이 아니라 가장 낮은 곳을 따른다. 하나라도 낮으면 모두 더 익힌다. */
export function CoreHeat({ thumb = false, heat = 75, shell = 85, hold = 1 }: P & { /** 속 온도(℃) */ heat?: number; /** 조개의 속 온도 */ shell?: number; /** 지킬 시간(분) */ hold?: number } = {}) {
  type V = { step: 'kind' | 'probe' | 'hold' | 'done'; clam: boolean; t: number[]; n: number; again: boolean };
  const start = { step: 'kind' as const, clam: false, t: [78, 71, 80], n: 0, again: false };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ probe: { step: 'probe', n: 1 }, low: { step: 'probe', n: 3 }, again: { step: 'probe', again: true, t: [84, 79, 86] }, hot: { step: 'probe', n: 3, t: [84, 79, 86] }, clam: { step: 'probe', clam: true, n: 3, t: [88, 86, 83] }, hold: { step: 'hold', n: 3, t: [84, 79, 86] }, done: { step: 'done', n: 3, t: [84, 79, 86] } }) as Record<string, Partial<V>>)[s] ?? {});
  const need = v.clam ? shell : heat, all = v.n >= v.t.length, min = Math.min(...v.t), at = v.t.indexOf(min), cold = all && min < need;
  const say = { kind: '무엇을 익혔나요?', probe: cold ? '모두 더 익혀요' : all ? `세 곳 모두 ${need}℃가 넘어요` : `조각 ${v.n + 1}의 가운데를 재요`, hold: `${hold}분 동안 지켜요`, done: '익힌 것을 적었어요' }[v.step];
  const sub = { kind: '조개는 더 뜨겁게 익혀요', probe: cold ? `조각 ${at + 1}, ${min}℃예요. ${need}℃가 되어야 해요` : all ? `가장 낮은 곳이 ${min}℃예요` : `가장 두꺼운 곳을 찔러요. ${need}℃가 되어야 해요`, hold: '불을 끄지 않고 그대로 둬요', done: `가장 낮은 곳 ${min}℃, ${hold}분` }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ probe: '재는 중', low: '한 곳이 낮음', again: '다시 재기', hot: '다 넘음', clam: '조개가 낮음', hold: '지키는 중', done: '적었음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'kind' ? '속 온도' : v.clam ? '조개' : '닭볶음'} title={say} sub={sub} big={v.step === 'probe' && cold} />
        <Off demo={demo} text="재는 일은 그대로 할 수 있어요." />
        <Pic h={190} top={v.step === 'probe' && !all ? 0 : 66} label={v.step === 'kind' ? '아직 재지 않은 세 조각' : `조각 셋. ${v.t.map((x, i) => (i < v.n ? `조각 ${i + 1} ${x}℃` : `조각 ${i + 1} 아직`)).join(', ')}`}>
          {v.t.map((x, i) => { const px = 75 + i * 135, known = i < v.n, k = known && x < need ? 'off' : known ? 'ok' : undefined, now = v.step === 'probe' && !all && i === v.n; return <g key={i}><path className="smk-piece" data-k={k} d={`M${px - 50} 122Q${px - 54} 88 ${px - 16} 86Q${px + 10} 74 ${px + 36} 92Q${px + 60} 112 ${px + 42} 134Q${px + 10} 152 ${px - 30} 142Q${px - 48} 138 ${px - 50} 122Z`} />{now && <><path className="smk-probe" d={`M${px + 30} 22L${px} 114`} /><circle className="bks-hub" cx={px + 32} cy="18" r="10" /></>}<Word x={px} y={176} mid>{known ? `${x}℃${x < need ? ' 낮음' : ''}` : `조각 ${i + 1}`}</Word></g>; })}
        </Pic>
        {!thumb && v.step === 'kind' && <><Btn onClick={() => go({ step: 'probe', n: 0, clam: false })}>고기와 그 밖의 것</Btn><Btn onClick={() => go({ step: 'probe', n: 0, clam: true })}>조개</Btn></>}
        {!thumb && v.step === 'probe' && !all && <><Count name={`조각 ${v.n + 1} 온도`} n={v.t[v.n]} min={40} max={100} unit="℃" thumb={thumb} onSet={(n) => go({ t: v.t.map((x, i) => (i === v.n ? n : x)) }, false)} /><Line icon="info">잴 때마다 탐침을 닦고 소독해요</Line><Btn main onClick={() => go({ n: v.n + 1 }, false)}>{`조각 ${v.n + 1} 쟀어요`}</Btn></>}
        {!thumb && v.step === 'probe' && all && (cold ? <Btn main onClick={() => go({ n: 0, again: true, t: v.t.map((x) => Math.min(100, x + 8)) })}>더 익히고 다시 재기</Btn> : <Btn main onClick={() => go({ step: 'hold' })}>{`${hold}분 지키기`}</Btn>)}
        {!thumb && v.step === 'hold' && <Btn main onClick={() => go({ step: 'done' })}>{`${hold}분 지났어요`}</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다른 음식 재기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 환기 켜고 튀기기 ── */

export type Fry = { name: string; /** 넘으면 안 되는 기름 온도(℃) */ most: number };
const FRIES: Fry[] = [{ name: '냉동식품', most: 160 }, { name: '채소', most: 170 }, { name: '생선과 고기', most: 180 }];

/** 환기가 빨아들이는지 보고 나서 불을 켠다. 기름 불에는 물을 붓지 않는다. */
export function HoodFirst({ thumb = false, fries = FRIES, after = 10 }: P & { fries?: Fry[]; /** 다 튀긴 뒤 더 켜 둘 시간(분) */ after?: number } = {}) {
  type V = { step: 'off' | 'test' | 'broken' | 'steam' | 'fry' | 'dizzy' | 'fire' | 'after' | 'done'; at: number; oil: number };
  const start = { step: 'off' as const, at: -1, oil: 170 };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ test: { step: 'test' }, broken: { step: 'broken' }, steam: { step: 'steam' }, pick: { step: 'fry' }, hot: { step: 'fry', at: 0 }, fits: { step: 'fry', at: 2 }, dizzy: { step: 'dizzy' }, fire: { step: 'fire' }, after: { step: 'after', at: 2 }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const f = fries[v.at], over = !!f && v.oil > f.most, pulls = ['fry', 'after'].includes(v.step);
  const say = { off: '환기부터 켜요', test: '종이를 대어 봐요', broken: '오늘은 튀기지 않아요', steam: '찌는 음식으로 바꿨어요', fry: !f ? '무엇을 튀기나요?' : over ? '불을 줄여요' : `${v.oil}℃, 넣어도 되는 온도예요`, dizzy: '불을 끄고 밖으로 나가요', fire: '나가서 119에 걸어요', after: `환기를 ${after}분 더 켜 둬요`, done: '환기까지 껐어요' }[v.step];
  const sub = { off: '불은 그다음에 켜요', test: '종이가 빨려 붙으면 연기도 빨려 가요', broken: '마스크로 대신하지 않아요. 찌거나 구워요', steam: '환기를 고칠 사람을 불러요', fry: !f ? '튀길 것마다 넘으면 안 되는 온도가 달라요' : over ? `${f.name} 기름은 ${f.most}℃까지예요. 식을 때까지 넣지 않아요` : `${f.name} 기름은 ${f.most}℃까지예요`, dizzy: '혼자 두지 않아요. 나아지지 않으면 119에 걸어요', fire: '기름 불에 물을 붓지 않아요. 모두 나가요', after: '남은 연기까지 빼고 꺼요', done: '기름은 식은 다음에 옮겨요' }[v.step];
  const X = (n: number) => 40 + (n - 100) * 2.8;
  return (
    <States demo={demo} thumb={thumb} more={{ test: '종이 대기', broken: '안 빨아들임', steam: '음식 바꿈', pick: '튀길 것', hot: '너무 뜨거움', fits: '맞는 온도', dizzy: '어지러움', fire: '기름 불', after: '더 켜 두기', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="튀김 솥" title={say} sub={sub} big={['broken', 'dizzy', 'fire'].includes(v.step) || (v.step === 'fry' && over)} />
        <Off demo={demo} text="환기 보기와 전화는 그대로 쓸 수 있어요." />
        {v.step === 'fry' && f ? <Pic h={140} label={`기름 온도 줄. 지금 ${v.oil}℃, ${f.name} ${f.most}℃까지`}><Word x={X(f.most)} y={24} mid>{`${f.most}까지`}</Word><Ruler y={80} marks={[100, 120, 140, 160, 180, 200, 220]} at={X} lines={[f.most]} now={v.oil} bad={over} /><Word x={380} y={136} end>℃</Word></Pic>
          : <Pic h={200} label={v.step === 'fire' ? '솥에서 불이 올라와요' : v.step === 'broken' ? '환기 덮개 밖으로 연기가 퍼져요' : v.step === 'test' ? '환기 덮개에 종이를 대는 그림' : pulls ? '연기가 환기 덮개로 빨려 들어가요' : '환기 덮개와 튀김 솥'}>
            <path className="smk-hood" d="M186 4H234V26L330 66H90L186 26Z" /><path className="smk-pot" d="M130 142H290L276 194H144Z" /><path className="smk-oil" d="M136 158H284" />
            {v.step === 'test' && <path className="smk-paper" d="M196 74H258L250 112H204Z" />}
            {pulls && <path className="smk-air" d="M166 134V82M156 94L166 82L176 94M210 134V82M200 94L210 82L220 94M254 134V82M244 94L254 82L264 94" />}
            {v.step === 'broken' && <path className="bks-smoke" d="M120 132Q80 120 92 96Q104 80 66 70M300 132Q340 120 328 96Q316 80 354 70M210 134Q194 116 210 102Q226 90 210 76" />}
            {v.step === 'fire' && <path className="smk-fire" d="M150 142Q140 112 166 84Q172 104 186 100Q182 66 214 50Q212 84 236 98Q246 92 246 78Q280 108 268 142Z" />}
          </Pic>}
        {!thumb && v.step === 'off' && <Btn main onClick={() => go({ step: 'test' })}>환기를 켰어요</Btn>}
        {!thumb && v.step === 'test' && <><Btn onClick={() => go({ step: 'fry', at: -1 })}>종이가 붙어요</Btn><Btn onClick={() => go({ step: 'broken' })}>안 붙거나 떨어져요</Btn></>}
        {!thumb && v.step === 'broken' && <><Btn main onClick={() => go({ step: 'steam' })}>찌는 음식으로 바꾸기</Btn><Btn onClick={() => go(start)}>고쳤어요. 다시 켜기</Btn></>}
        {!thumb && v.step === 'fry' && <><Chips legend="튀길 것" all={fries.map((x) => x.name)} on={f ? [f.name] : []} onPick={(x) => go({ at: fries.findIndex((y) => y.name === x) }, false)} />{f && <Count name="기름 온도" n={v.oil} min={100} max={220} step={10} unit="℃" thumb={thumb} onSet={(oil) => go({ oil }, false)} />}<Btn main off={!f || over} onClick={() => go({ step: 'after' })}>다 튀겼어요</Btn></>}
        {!thumb && v.step === 'after' && <Btn main onClick={() => go({ step: 'done' })}>{`${after}분 지났어요`}</Btn>}
        {(v.step === 'fire' || v.step === 'dizzy') && <Call no="119" thumb={thumb} calm={v.step === 'dizzy'} />}
        {!thumb && (v.step === 'fry' || v.step === 'after') && <><Btn onClick={() => go({ step: 'dizzy' })}>어지럽거나 메스꺼워요</Btn><Btn onClick={() => go({ step: 'fire' })}>기름에 불이 붙었어요</Btn></>}
        {!thumb && ['steam', 'dizzy', 'fire', 'done'].includes(v.step) && <Btn onClick={() => go(start)}>{v.step === 'fire' ? '걸었어요' : v.step === 'dizzy' ? '나아졌어요' : '처음으로'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 보존식 담기 ── */

const DISHES = ['현미밥', '미역국', '닭볶음', '김치', '귤'];

/** 나가는 음식마다 한 몫을 담아야 얼린다. 아픈 아이가 있으면 때가 지나도 버리지 않는다. */
export function KeepSample({ thumb = false, dishes = DISHES, need = 150, cold = -18, hours = 144, from = '1월 4일 11시 50분', until = '1월 10일 11시 50분' }: P & { dishes?: string[]; /** 담을 무게(g) */ need?: number; /** 냉동고 온도(℃) */ cold?: number; /** 둘 시간 */ hours?: number; from?: string; until?: string } = {}) {
  type V = { step: 'fill' | 'cold' | 'kept' | 'ill' | 'out'; at: number; g: number[]; t: number };
  const full = dishes.map(() => need), start = { step: 'fill' as const, at: 2, g: dishes.map((_, i) => (i < 2 ? need : i === 2 ? need - 30 : i === dishes.length - 1 ? 0 : need)), t: -15 };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ miss: { at: dishes.length - 1, g: full.map((x, i) => (i === dishes.length - 1 ? 0 : x)) }, all: { g: full }, warm: { step: 'cold', g: full }, cold: { step: 'cold', g: full, t: -20 }, kept: { step: 'kept', g: full }, ill: { step: 'ill', g: full }, out: { step: 'out', g: full } }) as Record<string, Partial<V>>)[s] ?? {});
  const short = dishes.filter((_, i) => v.g[i] < need), first = dishes.indexOf(short[0]), warm = v.t > cold;
  const say = { fill: !short.length ? `${dishes.length}가지를 다 담았어요` : v.g[first] ? `${short[0]} ${need - v.g[first]}g 더 담아요` : `${short[0]} 그릇이 비었어요`, cold: warm ? `냉동고가 ${v.t - cold}℃ 따뜻해요` : '냉동고에 넣어요', kept: `${until}까지 둬요`, ill: '때가 지나도 버리지 않아요', out: '버려도 되는 때예요' }[v.step];
  const sub = { fill: short.length ? `${short.length}가지 남았어요. 한 가지에 ${need}g이에요` : `${from}에 담았다고 적어요`, cold: warm ? `${v.t}℃예요. ${cold}℃보다 차가운 냉동고에 넣어요` : `${v.t}℃예요. ${cold}℃보다 차가워요`, kept: `${from}에 담았어요. ${hours}시간 둬요`, ill: '까닭을 찾는 사람이 가져갈 때까지 그대로 둬요', out: `${hours}시간이 지났고 아픈 아이가 없었어요` }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ miss: '하나 빠짐', all: '다 담음', warm: '냉동고 따뜻함', cold: '냉동고 차가움', kept: '두는 중', ill: '아픈 아이', out: '버릴 때' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="오늘 점심 보존식" title={say} sub={sub} big={v.step === 'ill' || (v.step === 'cold' && warm)} />
        <Off demo={demo} text="담고 적는 일은 그대로 할 수 있어요." />
        <Pic h={176} label={dishes.map((d, i) => `${d} ${v.g[i]}g${v.g[i] < need ? ' 모자람' : ''}`).join(', ')}>
          {dishes.map((d, i) => { const w = 370 / dishes.length, x = 14 + i * w, jw = w - 14, h = Math.min(90, (v.g[i] / need) * 76), lack = v.g[i] < need; return <g key={d}>{h > 0 && <rect className="smk-fill" data-k={lack ? 'off' : undefined} x={x + 3} y={128 - h} width={jw - 6} height={h} />}<path className="smk-jar" data-k={v.step === 'fill' && i === v.at ? 'now' : undefined} d={`M${x} 30V130H${x + jw}V30M${x - 4} 24H${x + jw + 4}`} /><path className="bks-limit" d={`M${x} 52H${x + jw}`} /><Word x={x + jw / 2} y={158} mid>{d}</Word></g>; })}
          {v.step !== 'fill' && <path className="smk-ice" d="M404 6V26M395 11L413 21M413 11L395 21" />}
        </Pic>
        {!thumb && v.step === 'fill' && <><Chips legend="담을 음식" all={dishes} on={[dishes[v.at]]} onPick={(x) => go({ at: dishes.indexOf(x) }, false)} /><Count name={`${dishes[v.at]} 무게`} n={v.g[v.at]} min={0} max={200} step={10} unit="g" thumb={thumb} onSet={(n) => go({ g: v.g.map((x, i) => (i === v.at ? n : x)) }, false)} /><Btn main off={short.length > 0} onClick={() => go({ step: 'cold' })}>날과 시각 적고 냉동고로</Btn></>}
        {!thumb && v.step === 'cold' && <><Count name="냉동고 온도" n={v.t} min={-30} max={0} unit="℃" thumb={thumb} onSet={(t) => go({ t }, false)} /><Btn main off={warm} onClick={() => go({ step: 'kept' })}>넣었어요</Btn></>}
        {!thumb && v.step === 'kept' && <><Btn onClick={() => go({ step: 'ill' })}>아픈 아이가 있어요</Btn><Btn onClick={() => go({ step: 'out' })}>그날이 지났어요</Btn></>}
        {!thumb && v.step === 'ill' && <Btn onClick={() => go(start)}>가져갔어요</Btn>}
        {!thumb && v.step === 'out' && <Btn onClick={() => go({ ...start, g: dishes.map(() => 0), at: 0 })}>버리고 그릇을 소독했어요</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 대체식 식판 주기 ── */

export type Dish = { name: string; /** 못 먹는 것이 들었으면 바꿀 음식 */ swap?: string };
const PLATE: Dish[] = [{ name: '김치' }, { name: '크림파스타', swap: '비빔국수' }, { name: '요구르트', swap: '귤' }, { name: '현미밥' }, { name: '미역국' }];
const CELLS: [number, number, number, number][] = [[22, 16, 116, 66], [152, 16, 116, 66], [282, 16, 116, 66], [22, 96, 180, 74], [218, 96, 180, 74]];
const CLEAN = ['새 집게와 장갑을 썼어요', '덮개를 덮었어요'];

/** 그 음식만 덜어 내지 않고 새 식판에 담는다. 숨이 차면 묻기를 멈춘다. */
export function SwapPlate({ thumb = false, no = '우유', dishes = PLATE, who = '한소담' }: P & { /** 못 먹는 것 */ no?: string; dishes?: Dish[]; /** 받을 아이 */ who?: string } = {}) {
  type V = { step: 'look' | 'plate' | 'lack' | 'name' | 'other' | 'given' | 'ate' | 'breath'; put: string[]; did: string[] };
  const bad = dishes.filter((d) => d.swap), start = { step: 'look' as const, put: [], did: [] }, names = bad.map((d) => d.name);
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ plate: { step: 'plate', put: [names[0]] }, clean: { step: 'plate', put: names }, lack: { step: 'lack' }, name: { step: 'name', put: names }, other: { step: 'other', put: names }, given: { step: 'given', put: names }, ate: { step: 'ate' }, breath: { step: 'breath' } }) as Record<string, Partial<V>>)[s] ?? {});
  const left = bad.length - v.put.length, todo = CLEAN.length - v.did.length, old = v.step === 'look' || v.step === 'ate' || v.step === 'breath';
  const say = { look: `${no} 든 음식이 ${bad.length}가지예요`, plate: left ? `${left}가지를 바꿔 담아요` : todo ? '집게와 덮개를 봐요' : '가져갈 수 있어요', lack: '비운 채 주지 않아요', name: '이름을 물어봐요', other: '주지 않고 다시 찾아요', given: '손에서 손으로 줬어요', ate: '혼자 보내지 않아요', breath: '119에 걸어요' }[v.step];
  const sub = { look: '그 음식만 덜어 내지 않고 새 식판에 담아요', plate: left ? '새 식판에 담고 있어요' : todo ? `${todo}가지 남았어요` : '다른 식판과 떨어뜨려 들어요', lack: '무엇으로 바꿀지 영양사에게 물어요', name: '무엇을 못 먹는지는 소리 내어 말하지 않아요', other: '이름이 같은 아이도 있어요. 반까지 물어요', given: '다 먹을 때까지 가까이에서 봐요', ate: '곁에 있으면서 보건교사를 불러요', breath: '눕히고 곁에 있어요. 걷게 하지 않아요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ plate: '바꿔 담는 중', clean: '집게와 덮개', lack: '바꿀 것 없음', name: '이름 묻기', other: '다른 아이', given: '줬음', ate: '이미 먹음', breath: '숨이 참' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="따로 담는 식판" title={say} sub={sub} big={['lack', 'other', 'ate', 'breath'].includes(v.step)} />
        <Off demo={demo} text="받아 둔 식단으로 볼 수 있어요. 바뀐 것은 영양사에게 물어요." />
        <Pic h={186} label={dishes.map((d) => (d.swap ? (v.put.includes(d.name) && !old ? `${d.swap}, 바꿔 담음` : `${d.name}, ${no} 들어 있음`) : d.name)).join('. ')}>
          <rect className="smk-tray" x="6" y="4" width="408" height="178" rx="18" />
          {dishes.slice(0, CELLS.length).map((d, i) => { const [x, y, w, h] = CELLS[i], done = !!d.swap && v.put.includes(d.name) && !old, stop = !!d.swap && !done; return <g key={d.name}><rect className="smk-cell" data-k={stop ? 'off' : done ? 'ok' : undefined} x={x} y={y} width={w} height={h} rx="12" />{stop && <path className="smk-hatch" d={`M${x + 8} ${y + 14}L${x + 14} ${y + 8}M${x + 8} ${y + 24}L${x + 24} ${y + 8}M${x + w - 24} ${y + h - 8}L${x + w - 8} ${y + h - 24}M${x + w - 14} ${y + h - 8}L${x + w - 8} ${y + h - 14}`} />}<Word x={x + w / 2} y={y + h / 2 + 6} mid>{done ? d.swap : d.name}</Word></g>; })}
        </Pic>
        {!thumb && v.step === 'look' && <><Btn main onClick={() => go({ step: 'plate', put: [], did: [] })}>새 식판에 담기</Btn><Btn onClick={() => go({ step: 'lack' })}>바꿀 음식이 없어요</Btn></>}
        {!thumb && v.step === 'plate' && <>{bad.filter((d) => !v.put.includes(d.name)).map((d) => <Btn key={d.name} onClick={() => go({ put: [...v.put, d.name] }, false)}>{`${d.name} 대신 ${d.swap}`}</Btn>)}{!left && <Ticks legend="주기 전에 볼 것" all={CLEAN} on={v.did} set={(did) => go({ did }, false)} />}<Btn main off={left > 0 || todo > 0} onClick={() => go({ step: 'name' })}>아이에게 가져가기</Btn></>}
        {!thumb && v.step === 'lack' && <Btn onClick={() => go({ step: 'plate', put: [], did: [] })}>바꿀 음식을 정했어요</Btn>}
        {!thumb && v.step === 'name' && <><Btn main onClick={() => go({ step: 'given' })}>{`${who}, 맞아요`}</Btn><Btn onClick={() => go({ step: 'other' })}>다른 이름이에요</Btn></>}
        {!thumb && v.step === 'other' && <Btn onClick={() => go({ step: 'name' })}>다시 찾았어요</Btn>}
        {v.step === 'breath' && <Call no="119" thumb={thumb} />}
        {!thumb && ['look', 'given'].includes(v.step) && <Btn onClick={() => go({ step: 'ate' })}>못 먹는 것을 먹었어요</Btn>}
        {!thumb && v.step !== 'breath' && <Btn onClick={() => go({ step: 'breath' })}>숨이 차거나 어지러워해요</Btn>}
        {!thumb && ['given', 'ate', 'breath'].includes(v.step) && <Btn onClick={() => go(start)}>{v.step === 'breath' ? '걸었어요' : v.step === 'ate' ? '보건교사가 왔어요' : '다음 식판 담기'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 배식 시간 보기 ── */

/** 뜨겁게 지키면 시간이 지나도 내고, 식었으면 정한 시간 안에만 낸다. */
export function ServeClock({ thumb = false, limit = 120, hot = 57 }: P & { /** 다 만든 뒤 배식을 끝낼 시간(분) */ limit?: number; /** 지킬 온도(℃) */ hot?: number } = {}) {
  type V = { step: 'serve' | 'late' | 'swap' | 'done'; min: number; t: number };
  const start = { step: 'serve' as const, min: 40, t: 63 };
  const { v, go, demo, title } = useDesk<V>(() => start, (s) => (({ cool: { min: 90, t: 52 }, over: { min: 130, t: 50 }, held: { min: 130, t: 62 }, late: { step: 'late' }, swap: { step: 'swap', min: 130, t: 50 }, done: { step: 'done', min: 80 } }) as Record<string, Partial<V>>)[s] ?? {});
  const cool = v.t < hot, past = v.min >= limit, stop = cool && past;
  const say = { serve: stop ? '이 통은 내지 않아요' : cool ? `${limit - v.min}분 안에 다 내요` : `${hot}℃를 지키고 있어요`, late: '그 반 몫은 나중에 만들어요', swap: '통째로 바꿔요', done: '배식을 끝냈어요' }[v.step];
  const sub = { serve: stop ? `식었고 만든 지 ${v.min}분이 지났어요` : cool ? `${v.t}℃로 식어서 시간 안에만 내요` : past ? `${v.t}℃예요. ${limit}분이 지났지만 뜨겁게 지켰어요` : `${v.t}℃예요. 식으면 ${limit - v.min}분 안에 내요`, late: '미리 만들어 세워 두지 않아요', swap: '헌 통에 새 음식을 붓지 않아요', done: '배식대에 나갔던 음식은 다시 쓰지 않아요' }[v.step];
  const X = (n: number) => 40 + n * 2.2;
  return (
    <States demo={demo} thumb={thumb} more={{ cool: '식는 중', over: '식고 지남', held: '뜨겁게 지킴', late: '늦는 반', swap: '새 통', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="닭볶음 통" title={say} sub={sub} big={v.step === 'serve' && stop} />
        <Off demo={demo} text="시계와 재는 일은 그대로예요." />
        <Pic h={190} label={v.step === 'swap' ? '헌 통을 빼고 새 통을 넣어요' : `만든 지 ${v.min}분, ${limit}분까지. 지금 ${v.t}℃`}>
          {v.step === 'swap' ? <><path className="smk-pot" data-k="none" d="M50 60H170L160 130H60Z" /><path className="st-cross" d="M92 78L128 112M128 78L92 112" /><path className="smk-air" d="M188 96H232M220 84L232 96L220 108" /><path className="smk-pot" d="M250 60H370L360 130H260Z" /><Word x={110} y={158} mid>헌 통</Word><Word x={310} y={158} mid>새 통</Word></> : <>
            <path className="smk-pot" d="M150 12H270L260 74H160Z" /><Word x={210} y={50} mid>{`${v.t}℃`}</Word>
            <Ruler y={136} marks={[0, 30, 60, 90, 120, 150]} at={X} lines={[limit]} now={v.min} bad={stop} /><Word x={378} y={188} end>만든 뒤(분)</Word></>}
        </Pic>
        {!thumb && v.step === 'serve' && <><Count name="만든 지" n={v.min} min={0} max={150} step={10} unit="분" thumb={thumb} onSet={(min) => go({ min }, false)} /><Count name="음식 온도" n={v.t} min={30} max={90} unit="℃" thumb={thumb} onSet={(t) => go({ t }, false)} />{stop ? <Btn main onClick={() => go({ step: 'swap' })}>새로 만든 통으로 바꾸기</Btn> : <><Btn main onClick={() => go({ step: 'done' })}>배식 끝내기</Btn><Btn onClick={() => go({ step: 'late' })}>늦는 반이 있어요</Btn><Btn onClick={() => go({ step: 'swap' })}>새 통이 왔어요</Btn></>}</>}
        {!thumb && v.step === 'late' && <Btn onClick={() => go({ step: 'serve' })}>따로 만들기로 했어요</Btn>}
        {!thumb && v.step === 'swap' && <Btn main onClick={() => go({ step: 'serve', min: 0, t: 70 })}>통째로 바꿨어요</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다른 통 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

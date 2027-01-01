import type { ReactNode } from 'react';
import { Check, Chips, Head, Off, comma, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Hush, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './phonefix.css';

/*
 * WSDS 1.74.0 휴대폰 수리점 8종.
 * 부품과 값과 수는 지어낸 예시다. 깊이, 시간, 값, 볼 것, 전화번호는 앱이 넘긴다.
 * 화면은 괜찮다고 정하지 않고, 본 것과 할 일을 쓴다.
 */

export type K = 'body' | 'sheet' | 'ink' | 'line' | 'soft' | 'go' | 'bad' | 'sel' | 'off' | 'full' | 'red';
type Kit = ReturnType<typeof useDesk<object>>;
export const D = ({ d, k = 'line', w, dash }: { d: string; k?: K; w?: number; dash?: boolean }) => <path className={`cel${dash ? ' is-dash' : ''}`} data-k={k} d={d} style={w ? { strokeWidth: w } : undefined} />;
export const Dot = ({ x, y, r, k = 'sheet', w, dash }: { x: number; y: number; r: number; k?: K; w?: number; dash?: boolean }) => <circle className={`cel${dash ? ' is-dash' : ''}`} data-k={k} cx={x} cy={y} r={r} style={w ? { strokeWidth: w } : undefined} />;
/** 글자의 가운데가 (x, y)다. */
export const T = ({ x, y, left, children }: { x: number; y: number; left?: boolean; children: ReactNode }) => <text className="dr-word" x={x} y={y + 6} textAnchor={left ? undefined : 'middle'}>{children}</text>;
export const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
/** 모서리가 둥근 폰의 앞모습 */
export const phone = (x: number, y: number, w: number, h: number, r = 12) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const Man = ({ x, y }: { x: number; y: number }) => <><Dot x={x} y={y - 100} r={17} k="ink" /><D k="ink" d={`M${x - 20} ${y}V${y - 54}Q${x - 18} ${y - 78} ${x} ${y - 78}Q${x + 18} ${y - 78} ${x + 20} ${y - 54}V${y}Z`} /></>;
/** 자물쇠. 몸통의 가운데가 (x, y)다. */
const Lock = ({ x, y, open, k = 'sheet' }: { x: number; y: number; open?: boolean; k?: K }) => <><D w={5} k={k === 'off' ? 'bad' : k === 'sel' ? 'go' : 'line'} d={open ? `M${x - 10} ${y - 12}V${y - 26}Q${x - 10} ${y - 38} ${x + 2} ${y - 38}Q${x + 12} ${y - 38} ${x + 13} ${y - 30}` : `M${x - 10} ${y - 12}V${y - 20}Q${x - 10} ${y - 32} ${x} ${y - 32}Q${x + 10} ${y - 32} ${x + 10} ${y - 20}V${y - 12}`} /><D k={k} d={box(x - 17, y - 12, 34, 26)} /></>;
/** 차례를 보이는 점 하나. 끝난 것은 찬 점, 지금은 굵은 고리 */
const Stop = ({ x, y, now, done, bad }: { x: number; y: number; now: boolean; done: boolean; bad?: boolean }) => <Dot x={x} y={y} r={now ? 13 : 10} k={bad && now ? 'off' : now ? 'sel' : done ? 'full' : 'sheet'} w={now ? 7 : 3} />;
export const Ticks = ({ legend, all, on, set }: { legend: string; all: string[]; on: string[]; set: (v: string[]) => void }) => <div role="group" aria-label={legend}>{all.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => set(flip(on, x))} title={x} />)}</div>;

/** 여덟 화면이 같은 틀을 쓴다: 무엇, 지금 할 일, 그림, 누를 것 */
export function Page({ desk, thumb, more, off, over, say, sub, big, h, label, pic, children }: { desk: Pick<Kit, 'demo' | 'title'>; thumb: boolean; more: Record<string, string>; off: string; over: string; say: string; sub: string; big?: boolean; h: number; label: string; pic: ReactNode; children: ReactNode }) {
  return (
    <States demo={desk.demo} thumb={thumb} more={more} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={desk.title} over={over} title={say} sub={sub} big={big} />
        <Off demo={desk.demo} text={off} />
        <svg className="gy-pic pr-pic md-pic" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>{pic}</svg>
        {!thumb && children}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}
export const at = <V,>(all: Record<string, Partial<V>>) => (s: string) => all[s] ?? {};

/* ── 부푼 배터리 다루기 ── */

const READY = ['충전기를 뺐어요', '모래를 담은 쇠통을 옆에 뒀어요', '플라스틱 도구와 장갑을 꺼냈어요'];

/** 불룩하기만 할 때만 꺼낸다. 뜨거우면 열지 않고, 연기가 나면 나간다. */
export function PuffStop({ thumb = false, checks = READY, fire = '119' }: P & { checks?: string[]; fire?: string } = {}) {
  type V = { step: 'look' | 'ready' | 'lift' | 'sand' | 'hot' | 'smoke'; on: string[] };
  const start: V = { step: 'look', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ ready: { step: 'ready', on: checks.slice(0, 1) }, all: { step: 'ready', on: checks }, lift: { step: 'lift' }, sand: { step: 'sand' }, hot: { step: 'hot' }, smoke: { step: 'smoke' } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '배터리가 지금 어떤가요?', ready: left ? '꺼내기 전에 봐요' : '이제 꺼내요', lift: '천천히 들어 올려요', sand: '쇠통에 따로 둬요', hot: '열지 말고 밖에 둬요', smoke: '모두 나가요' }[s];
  const sub = { look: '누르거나 충전해 보지 않아요', ready: left ? `볼 것이 ${left}가지 남았어요` : '휘거나 찌르지 않게 조금씩 들어요', lift: '뾰족한 도구를 넣지 않아요', sand: '폐전지 모으는 곳에 직접 가져가요. 우편으로 부치지 않아요', hot: '쇠통에 넣어 탈 것이 없는 데로 옮겨요', smoke: '연기를 마시지 않아요. 다시 들어가지 않아요' }[s];
  const away = s === 'hot' || s === 'smoke', up = s === 'lift' ? 34 : 0;
  return (
    <Page desk={desk} thumb={thumb} more={{ ready: '볼 것이 남음', all: '다 봤음', lift: '꺼내는 중', sand: '쇠통에 둠', hot: '뜨거움', smoke: '연기' }} off="볼 것과 할 일은 그대로 볼 수 있어요." over="부푼 배터리" say={say} sub={sub} big={away} h={190}
      label={{ look: '배터리가 부풀어 화면이 들뜬 폰', ready: '배터리가 부푼 폰과 모래를 담은 쇠통', lift: '폰에서 들어 올린 배터리', sand: '쇠통에 든 배터리', hot: '뜨거워진 폰', smoke: '연기가 나는 폰과 나가는 사람' }[s]}
      pic={<>
        <D k="soft" d="M10 172H410" /><D k="body" d="M30 138H230V166H30Z" />
        {s !== 'lift' && s !== 'sand' ? <><D k="off" w={6} d="M46 138Q130 66 214 138Z" /><D w={9} d="M26 126Q130 44 234 126" /></> : s === 'lift' ? <D k="off" w={6} d={`M46 ${138 - up}Q130 ${66 - up} 214 ${138 - up}Z`} /> : <D k="soft" dash d="M46 138Q130 66 214 138" />}
        {s === 'smoke' ? <><Man x={330} y={170} /><D k="go" w={7} d="M364 110H404M390 96L404 110L390 124" /></> : <><D d="M286 84H394L384 170H296Z" k="sheet" /><D k="body" d="M289 112H391L384 170H296Z" />{s === 'sand' && <D k="off" w={6} d="M302 112Q340 66 378 112Z" />}</>}
        {s === 'hot' && <D k="bad" w={6} d="M90 70Q78 60 90 50Q102 40 90 30M130 62Q118 52 130 42Q142 32 130 22M170 70Q158 60 170 50Q182 40 170 30" />}
        {s === 'smoke' && <D k="soft" w={12} d="M84 74Q66 60 84 46Q102 32 84 18M134 66Q116 52 134 38Q152 24 134 10M184 78Q166 64 184 50Q202 36 184 22" />}
      </>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'ready', on: [] })}>불룩하기만 해요</Btn><Btn onClick={() => go({ step: 'hot' })}>뜨겁거나 단내가 나요</Btn></>}
      {s === 'ready' && <><Ticks legend="꺼내기 전" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'lift' })}>배터리 꺼내기</Btn></>}
      {s === 'lift' && <Btn main onClick={() => go({ step: 'sand' })}>쇠통에 넣었어요</Btn>}
      {s === 'hot' && <Btn main onClick={() => go({ step: 'ready', on: [] })}>식었고 냄새도 없어요</Btn>}
      {(s === 'ready' || s === 'lift') && <Btn onClick={() => go({ step: 'hot' })}>뜨거워졌어요</Btn>}
      {s !== 'smoke' && s !== 'sand' && <Btn onClick={() => go({ step: 'smoke' })}>연기가 나요</Btn>}
      {s === 'smoke' && <Call no={fire} thumb={thumb} />}
      {(s === 'sand' || s === 'smoke') && <Btn onClick={() => go(start)}>{s === 'sand' ? '다음 폰 보기' : '처음으로'}</Btn>}
    </Page>
  );
}

/* ── 젖은 폰 살리기 ── */

const WET = ['맹물', '바닷물이나 음료', '잘 몰라요'];
const DRYING = ['끄기', '선 떼기', '씻기', '말리기', '켜 보기'];

/** 앞 단계를 마쳐야 다음이 열린다. 다 마르기 전에는 켜 보지 못한다. */
export function WetHalt({ thumb = false, hours = 24, pure = 90 }: P & { /** 말리는 시간 */ hours?: number; /** 알코올 농도(%) */ pure?: number } = {}) {
  type V = { step: number; wet: number; n: number; end: '' | 'on' | 'dead' | 'hot' };
  const start: V = { step: 0, wet: -1, n: 0, end: '' };
  const desk = useDesk<V>(() => start, at<V>({ salt: { wet: 1 }, unplug: { step: 1, wet: 1 }, wash: { step: 2, wet: 0 }, dry: { step: 3, wet: 0, n: 6 }, ready: { step: 3, wet: 0, n: hours }, test: { step: 4, wet: 0, n: hours }, on: { step: 5, wet: 0, end: 'on' }, dead: { step: 5, wet: 0, end: 'dead' }, hot: { step: 1, wet: 0, end: 'hot' } })), { v, go } = desk, s = v.step;
  const wait = v.n < hours;
  const say = v.end ? { on: '자료부터 옮겨요', dead: '부품을 하나씩 바꿔 봐요', hot: '여기서 멈춰요' }[v.end] : ['먼저 꺼요', '배터리 선을 떼요', '알코올로 기판을 씻어요', wait ? '다 마를 때까지 둬요' : '커넥터 아래도 봐요', '새 배터리로 켜 봐요'][s];
  const sub = v.end ? { on: '지금 켜져도 나중에 꺼질 수 있다고 말해요', dead: '고친다고 약속하지 않아요', hot: '쇠통에 넣어 밖에 둬요. 부푼 배터리처럼 다뤄요' }[v.end] : ['켜 보거나 충전하지 않아요', v.wet === 0 ? '전기가 남아 있으면 기판이 녹슬어요' : '소금과 설탕이 남으면 빨리 녹슬어요. 오늘 씻어요', `${pure}% 넘는 것으로 부드럽게 솔질해요`, wait ? '쌀에 넣거나 뜨거운 바람을 쐬지 않아요' : '물기가 안 보이면 켜 봐요', '젖었던 배터리는 다시 끼우지 않아요'][s];
  const hot = v.end === 'hot';
  return (
    <Page desk={desk} thumb={thumb} more={{ salt: '바닷물이나 음료', unplug: '꺼짐', wash: '선을 뗌', dry: '말리는 중', ready: '다 마름', test: '켜 보기', on: '켜짐', dead: '안 켜짐', hot: '뜨거움' }} off="차례는 그대로 볼 수 있어요." over="젖은 폰" say={say} sub={sub} big={hot} h={200}
      label={hot ? '뜨거워진 배터리' : s > 4 ? '다섯 단계를 마친 폰' : `열린 폰. 다섯 단계 가운데 ${s + 1}번째, ${DRYING[s]}`}
      pic={<>
        <D k="body" d={phone(30, 8, 130, 184)} /><D k="sheet" d={box(46, 24, 98, 52)} /><D k="ink" d={`${box(58, 36, 22, 18)}${box(92, 36, 14, 28)}${box(116, 40, 16, 16)}`} />
        <D k={hot ? 'off' : s >= 4 ? 'sel' : 'sheet'} w={hot || s >= 4 ? 7 : 4} d={box(46, 104, 98, 72)} />
        {s === 0 || s >= 4 ? <D w={7} d="M95 76V104" k={s >= 4 ? 'go' : 'line'} /> : <D w={7} k="soft" d="M95 76V82M95 98V104" />}
        {s < 3 && !hot && <><D k="full" d="M66 132Q78 150 66 156Q54 150 66 132Z" /><D k="full" d="M118 120Q130 138 118 144Q106 138 118 120Z" />{s < 2 && <D k="full" d="M128 80Q138 94 128 100Q118 94 128 80Z" />}</>}
        {s === 2 && <><Dot x={60} y={66} r={6} k="sel" w={3} /><Dot x={86} y={60} r={8} k="sel" w={3} /><Dot x={114} y={68} r={6} k="sel" w={3} /></>}
        {hot && <D k="bad" w={6} d="M72 128Q62 138 72 148Q82 158 72 168M96 124Q86 134 96 144Q106 154 96 164M120 128Q110 138 120 148Q130 158 120 168" />}
        <D k="soft" w={5} d="M210 24V176" />{DRYING.map((x, i) => <g key={x}><Stop x={210} y={24 + i * 38} now={i === s && !hot} done={i < s} /><T x={238} y={24 + i * 38} left>{x}</T></g>)}
      </>}>
      {!v.end && s === 0 && <><Chips legend="무엇에 젖었나요" all={WET} on={v.wet < 0 ? [] : [WET[v.wet]]} onPick={(x) => go({ wet: WET.indexOf(x) }, false)} /><Btn main off={v.wet < 0} onClick={() => go({ step: 1 })}>껐어요</Btn></>}
      {!v.end && s === 1 && <Btn main onClick={() => go({ step: 2 })}>선을 뗐어요</Btn>}
      {!v.end && s === 2 && <Btn main onClick={() => go({ step: 3, n: 0 })}>씻었어요</Btn>}
      {!v.end && s === 3 && <><Count name="말린 시간" n={v.n} min={0} max={hours} step={6} unit="시간" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={wait} onClick={() => go({ step: 4 })}>물기가 안 보여요</Btn>{!wait && <Btn onClick={() => go({ n: 0 })}>아직 젖었어요</Btn>}</>}
      {!v.end && s === 4 && <><Btn onClick={() => go({ step: 5, end: 'on' })}>켜졌어요</Btn><Btn onClick={() => go({ step: 5, end: 'dead' })}>안 켜져요</Btn></>}
      {!v.end && <Btn onClick={() => go({ end: 'hot' })}>배터리가 뜨겁거나 불룩해요</Btn>}
      {v.end && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

/* ── 비밀번호 안 받기 ── */

const SAVED = ['옮겨 뒀대요', '안 옮겼대요'];

/** 비밀번호를 적는 칸이 없다. 손님이 직접 열고 직접 끈다. */
export function CodeFree({ thumb = false }: P = {}) {
  type V = { step: 'ask' | 'mode' | 'seen' | 'dark' | 'code' | 'work' | 'back'; saved: number; way: '' | 'mode' | 'seen' | 'dark' };
  const start: V = { step: 'ask', saved: -1, way: '' };
  const desk = useDesk<V>(() => start, at<V>({ unsaved: { saved: 1 }, mode: { step: 'mode', saved: 0, way: 'mode' }, seen: { step: 'seen', saved: 0, way: 'seen' }, dark: { step: 'dark', saved: 1, way: 'dark' }, code: { step: 'code' }, work: { step: 'work', saved: 0, way: 'mode' }, back: { step: 'back', saved: 0, way: 'mode' } })), { v, go } = desk, s = v.step;
  const say = { ask: ['자료를 옮겨 뒀는지 물어요', '여는 길을 골라요', '지워질 수 있다고 말해요'][v.saved + 1], mode: '손님이 수리 모드를 켜요', seen: '볼 때마다 손님이 풀어요', dark: '열지 않고 볼 것만 봐요', code: '적지 않고 돌려줘요', work: '고친 데만 확인해요', back: v.way === 'mode' ? '손님이 수리 모드를 꺼요' : '손님이 직접 열어 봐요' }[s];
  const sub = { ask: ['고치다가 자료가 지워질 수 있어요', '비밀번호는 묻지 않아요', '옮길 수 있으면 먼저 옮기고 맡기게 해요'][v.saved + 1], mode: '사진과 문자가 가려져요. 켤 때 쓴 잠금으로만 꺼져요', seen: '손님이 보는 데서 확인해요', dark: '화면을 고친 다음 손님 앞에서 켜요', code: '종이에 적혀 있으면 손님에게 돌려줘요', work: '사진과 문자는 열지 않아요', back: '가게에 남은 비밀번호가 없어요' }[s];
  const hide = v.way === 'mode' && (s === 'work' || s === 'mode'), dark = v.way === 'dark' && s !== 'back', open = s === 'work' || s === 'back';
  return (
    <Page desk={desk} thumb={thumb} more={{ unsaved: '안 옮김', mode: '수리 모드', seen: '손님이 풀기', dark: '꺼진 화면', code: '비밀번호를 줌', work: '확인하기', back: '돌려주기' }} off="여는 길은 그대로 고를 수 있어요." over="맡은 폰" say={say} sub={sub} big={s === 'code'} h={200}
      label={{ ask: '잠긴 폰과 손님', mode: '사진과 문자가 가려진 폰과 손님', seen: '손님이 잠금을 푸는 폰', dark: '화면이 꺼진 폰', code: '비밀번호가 적힌 종이를 돌려주기', work: dark ? '화면이 꺼진 폰' : hide ? '사진과 문자가 가려진 폰' : '열린 폰', back: '손님에게 돌아간 폰' }[s]}
      pic={<>
        <D k="body" d={phone(s === 'back' ? 190 : 40, 8, 112, 184)} />{dark ? <D k="ink" d={box(50, 24, 92, 150)} /> : <D k="sheet" d={box(s === 'back' ? 200 : 50, 24, 92, 150)} />}
        {!dark && s !== 'back' && [0, 1, 2, 3, 4, 5].map((i) => { const x = 58 + (i % 2) * 42, y = 34 + Math.floor(i / 2) * 46, own = i < 4; return hide && own ? <D key={i} k="soft" dash d={box(x, y, 34, 34)} /> : <D key={i} k={open || (hide && !own) ? 'sel' : 'soft'} d={box(x, y, 34, 34)} />; })}
        {!dark && !open && s !== 'mode' && <Lock x={96} y={106} open={s === 'seen'} k={s === 'seen' ? 'sel' : 'sheet'} />}
        {s === 'back' && <Lock x={246} y={106} />}
        <Man x={350} y={192} /><T x={350} y={58}>손님</T>
        {(s === 'mode' || s === 'seen') && <D k="go" w={9} d="M332 138L166 112" />}{s === 'back' && <D k="go" w={9} d="M332 138L306 124" />}
        {s === 'code' && <><D k="sheet" d="M206 84H274V132H206Z" /><D w={5} d="M220 108H222M236 108H238M252 108H254" /><D k="bad" w={7} d="M198 76L282 140" /><D k="go" w={6} d="M210 160H290M276 148L290 160L276 172" /></>}
      </>}>
      {s === 'ask' && <><Chips legend="자료" all={SAVED} on={v.saved < 0 ? [] : [SAVED[v.saved]]} onPick={(x) => go({ saved: SAVED.indexOf(x) }, false)} />
        {([['mode', '수리 모드를 켤 수 있어요'], ['seen', '손님이 기다려요'], ['dark', '화면이 안 켜져요']] as const).map(([k, x]) => <Btn key={k} off={v.saved < 0} onClick={() => go({ step: k, way: k })}>{x}</Btn>)}<Btn onClick={() => go({ step: 'code' })}>비밀번호를 알려 줬어요</Btn></>}
      {s === 'mode' && <Btn main onClick={() => go({ step: 'work' })}>손님이 켰어요</Btn>}
      {s === 'seen' && <Btn main onClick={() => go({ step: 'work' })}>손님이 풀었어요</Btn>}
      {s === 'dark' && <Btn main onClick={() => go({ step: 'work' })}>겉과 충전만 보기</Btn>}
      {s === 'code' && <Btn main onClick={() => go({ step: 'ask', way: '' })}>돌려줬어요</Btn>}
      {s === 'work' && <Btn main onClick={() => go({ step: 'back' })}>손님에게 돌려주기</Btn>}
      {(s === 'mode' || s === 'seen' || s === 'dark') && <Btn onClick={() => go({ step: 'ask', way: '' })}>다른 길 고르기</Btn>}
      {s === 'back' && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

/* ── 나사 자리 지키기 ── */

const HOLES: [x: number, y: number][] = [[26, 24], [124, 24], [26, 88], [124, 88], [26, 152], [124, 152]];

/** 잰 길이가 자리의 길이와 같을 때만 들어간다. */
export function ScrewMap({ thumb = false, lengths = [1.2, 1.2, 2.4, 1.7, 1.2, 2.4] }: P & { /** 자리마다의 나사 길이(mm), 여섯까지 */ lengths?: number[] } = {}) {
  type V = { step: 'out' | 'in' | 'long' | 'short' | 'lost' | 'new' | 'done'; at: number; pick: number };
  const start: V = { step: 'out', at: 0, pick: 0 };
  const desk = useDesk<V>(() => start, at<V>({ in: { step: 'in', at: 2 }, long: { step: 'long', at: 3, pick: 2.4 }, short: { step: 'short', at: 2, pick: 1.2 }, lost: { step: 'lost', at: 4 }, new: { step: 'new', at: 4 }, done: { step: 'done', at: 6 } })), { v, go } = desk, s = v.step;
  const kinds = [...new Set(lengths)].sort(), need = lengths[v.at] ?? 0, mm = (n: number) => `${n}mm`;
  const into = () => go(v.at + 1 < lengths.length ? { step: 'in', at: v.at + 1, pick: 0 } : { step: 'done', at: v.at + 1, pick: 0 });
  const say = { out: '뺀 자리대로 놓아요', in: `${v.at + 1}번 자리에 넣어요`, long: '돌리지 말고 빼요', short: '이 나사가 아니에요', lost: '덮지 말고 안부터 봐요', new: '새 나사로 채우고 적어 둬요', done: '모두 제자리에 들어갔어요' }[s];
  const sub = { out: `나사 ${lengths.length}개에 길이가 ${kinds.length}가지예요`, in: '길이를 재고 넣어요. 힘으로 돌리지 않아요', long: `${mm(v.pick)}는 길어서 아래 기판을 뚫어요. 이 자리는 ${mm(need)}예요`, short: `${mm(v.pick)}는 짧아서 헛돌아요. 이 자리는 ${mm(need)}예요`, lost: '남은 나사가 기판에 닿으면 탈 수 있어요', new: `${mm(need)}를 넣어요. 하나를 못 찾았다고 손님에게도 말해요`, done: '판에 남은 나사가 없는지 봐요' }[s];
  const wrong = s === 'long' || s === 'short';
  return (
    <Page desk={desk} thumb={thumb} more={{ in: '넣는 중', long: '긴 나사', short: '짧은 나사', lost: '하나가 없음', new: '못 찾음', done: '다 넣음' }} off="자리와 길이는 그대로 볼 수 있어요." over="나사 자리" say={say} sub={sub} big={s === 'long' || s === 'lost'} h={200}
      label={s === 'out' ? `폰과 나사를 놓은 판. 나사 ${lengths.length}개` : `들어간 나사 ${v.at}개, 남은 나사 ${lengths.length - v.at}개`}
      pic={<>
        <D k="body" d={phone(20, 6, 150, 188)} /><D k="soft" dash d={phone(228, 6, 172, 188)} />
        {lengths.map((n, i) => { const [x, y] = HOLES[i], now = s !== 'out' && s !== 'done' && i === v.at, done = s !== 'out' && i < v.at, tray = x + 226, ty = y - 8, long = now && wrong ? v.pick : n; return <g key={i}>
          <Dot x={x + 20} y={y + 12} r={now ? 13 : 10} k={done ? 'full' : now ? (wrong ? 'off' : 'sel') : 'sheet'} w={now ? 7 : 3} /><T x={x < 60 ? x + 46 : x - 6} y={y + 12}>{i + 1}</T>
          {done || (now && (s === 'lost' || s === 'new')) ? <Dot x={tray + 12} y={y + 12} r={9} k="soft" w={3} dash /> : <><D k="ink" d={box(tray + 2, ty - 4, 20, 7)} /><D w={7} k={now ? (wrong ? 'bad' : 'go') : 'line'} d={`M${tray + 12} ${ty + 6}V${ty + 6 + long * 14}`} /></>}<T x={tray + 36} y={y + 12}>{i + 1}</T></g>; })}
        {s === 'long' && <D k="bad" w={6} d={`M${HOLES[v.at][0] + 20} ${HOLES[v.at][1] + 28}V${HOLES[v.at][1] + 46}`} />}
      </>}>
      {s === 'out' && <Btn main onClick={() => go({ step: 'in' })}>다 빼서 놓았어요</Btn>}
      {s === 'in' && <><Chips legend="잰 길이" all={kinds.map(mm)} on={v.pick ? [mm(v.pick)] : []} onPick={(x) => go({ pick: parseFloat(x) }, false)} /><Btn main off={!v.pick} onClick={() => (v.pick === need ? into() : go({ step: v.pick > need ? 'long' : 'short' }))}>돌려 넣기</Btn><Btn onClick={() => go({ step: 'lost', pick: 0 })}>이 나사가 없어요</Btn></>}
      {wrong && <Btn main onClick={() => go({ step: 'in', pick: 0 })}>빼서 제자리에 놓았어요</Btn>}
      {s === 'lost' && <><Btn main onClick={() => go({ step: 'in', pick: 0 })}>찾았어요</Btn><Btn onClick={() => go({ step: 'new' })}>못 찾았어요</Btn></>}
      {s === 'new' && <Btn main onClick={into}>새 나사를 넣었어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

/* ── 화면 데워 열기 ── */

const EDGE = ['아래', '오른쪽', '위', '왼쪽'];

/** 판은 정한 깊이까지만 들어간다. 안 떨어지면 더 찌르지 않고 다시 데운다. */
export function HeatLift({ thumb = false, charge = 25, most = 3, cable = 2 }: P & { /** 배터리 한도(%) */ charge?: number; /** 넣는 깊이(mm) */ most?: number; /** 선이 있는 쪽의 깊이(mm) */ cable?: number } = {}) {
  const checks = [`배터리를 ${charge}% 아래로 썼어요`, '깨진 유리에 테이프를 붙였어요', '보안경을 썼어요'];
  type V = { step: 'set' | 'heat' | 'hot' | 'pick' | 'done'; on: string[]; at: number; mm: number };
  const start: V = { step: 'set', on: [], at: 0, mm: 0 };
  const desk = useDesk<V>(() => start, at<V>({ ready: { on: checks }, heat: { step: 'heat' }, hot: { step: 'hot', at: 1 }, pick: { step: 'pick', at: 1, mm: 1 }, limit: { step: 'pick', at: 1, mm: most }, cable: { step: 'pick', at: 3, mm: cable }, done: { step: 'done', at: 4 } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, lim = v.at === 3 ? cable : most, full = v.mm >= lim, side = EDGE[v.at];
  const say = { set: left ? '데우기 전에 봐요' : '이제 데워요', heat: `${side} 가장자리를 데워요`, hot: '멈추고 식혀요', pick: full ? '더 넣지 않아요' : '얇은 판을 넣어요', done: '책처럼 천천히 열어요' }[s];
  const sub = { set: left ? `볼 것이 ${left}가지 남았어요` : '아래, 오른쪽, 위, 왼쪽 차례로 해요', heat: '한곳에 대고 있지 않고 계속 움직여요', hot: '더 데우면 배터리와 화면이 상해요', pick: `${v.at === 3 ? '이쪽에는 선이 있어 ' : ''}${lim}mm까지만 넣어요`, done: '왼쪽 선을 떼기 전에는 들어 올리지 않아요' }[s];
  const sides = ['M62 174H138', 'M160 36V162', 'M62 24H138', 'M40 36V162'];
  const waves = ['M72 197Q64 191 72 185M100 197Q92 191 100 185M128 197Q120 191 128 185', 'M176 70Q188 80 176 90Q164 100 176 110', 'M72 15Q64 9 72 3M100 15Q92 9 100 3M128 15Q120 9 128 3', 'M22 70Q34 80 22 90Q10 100 22 110'];
  const tip = 262 + v.mm * 34;
  return (
    <Page desk={desk} thumb={thumb} more={{ ready: '다 봤음', heat: '데우기', hot: '너무 뜨거움', pick: '판 넣기', limit: '깊이 한도', cable: '선이 있는 쪽', done: '다 떼어짐' }} off="볼 것과 깊이는 그대로 볼 수 있어요." over={s === 'set' || s === 'done' ? '붙은 화면' : `가장자리 넷 가운데 ${v.at + 1}번째`} say={say} sub={sub} big={s === 'hot'} h={200}
      label={s === 'pick' ? `옆에서 본 틈. 판을 ${v.mm}mm 넣음, 한도 ${lim}mm` : `폰 앞모습. 떼어진 가장자리 ${v.at}곳`}
      pic={<>
        <D k="body" d={phone(40, 24, 120, 150)} /><D k="sheet" d={box(54, 40, 92, 118)} />{s === 'set' && <D k="soft" w={3} d="M70 52L98 84L84 116L112 146M98 84L130 72" />}
        {sides.map((d, i) => (i < v.at || (i === v.at && s !== 'set' && s !== 'done')) && <D key={d} d={d} w={10} k={i < v.at ? 'go' : s === 'hot' ? 'bad' : 'line'} dash={i === v.at && s !== 'hot'} />)}
        {(s === 'heat' || s === 'hot') && <D k={s === 'hot' ? 'bad' : 'line'} d={waves[v.at]} />}
        {s === 'pick' && v.at === 3 && <D w={6} k="bad" d="M56 84H84V116H56" />}
        <D k="body" d="M262 104H404V150H262Z" /><D k="sheet" d="M256 74H404V92H256Z" />{v.at === 3 && s === 'pick' && <D k="bad" w={6} d="M350 92V104" />}
        {s === 'pick' && <><D k="go" dash w={5} d={`M${262 + lim * 34} 52V172`} /><D k={full ? 'full' : 'ink'} d={`M196 92H${tip - 14}L${tip} 98L${tip - 14} 104H196Z`} /></>}
        <T x={330} y={182}>{s === 'pick' ? `${v.mm}mm` : '옆에서 본 틈'}</T>
      </>}>
      {s === 'set' && <><Ticks legend="데우기 전" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'heat' })}>아래부터 데우기</Btn></>}
      {s === 'heat' && <><Btn main onClick={() => go({ step: 'pick', mm: 0 })}>만지기에 조금 뜨거워요</Btn><Btn onClick={() => go({ step: 'hot' })}>손을 못 댈 만큼 뜨거워요</Btn></>}
      {s === 'hot' && <Btn main onClick={() => go({ step: 'heat' })}>식었어요</Btn>}
      {s === 'pick' && <><Count name="넣은 깊이" n={v.mm} min={0} max={lim} unit="mm" thumb={thumb} onSet={(mm) => go({ mm }, false)} /><Btn main off={!v.mm} onClick={() => go({ step: v.at < 3 ? 'heat' : 'done', at: v.at + 1, mm: 0 })}>이쪽이 떨어졌어요</Btn><Btn onClick={() => go({ step: 'heat', mm: 0 })}>안 떨어져서 다시 데우기</Btn></>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

/* ── 부품 알리기 ── */

const PARTS: [name: string, price: number, months: number][] = [['제조사 부품', 240000, 12], ['재생 부품', 170000, 6], ['호환 부품', 90000, 3]];
const TOLD = ['어떤 부품인지 말했어요', '화면 빛깔이나 안내가 달라질 수 있다고 말했어요', '물 막이가 처음 같지 않다고 말했어요'];
const OLD = ['돌려받아요', '가게에서 버려요'];

/** 다른 점을 다 말해야 대답을 받는다. 돈이 더 들면 멈추고 다시 묻는다. */
export function PartTell({ thumb = false, parts = PARTS, facts = TOLD }: P & { parts?: typeof PARTS; facts?: string[] } = {}) {
  type V = { step: 'pick' | 'tell' | 'fix' | 'more' | 'stop' | 'done'; at: number; on: string[]; old: number; add: number; extra: number };
  const start: V = { step: 'pick', at: -1, on: [], old: -1, add: 10000, extra: 0 };
  const desk = useDesk<V>(() => start, at<V>({ picked: { at: 1 }, tell: { step: 'tell', at: 1, on: facts.slice(0, 1) }, told: { step: 'tell', at: 1, on: facts }, fix: { step: 'fix', at: 1 }, more: { step: 'more', at: 1, add: 30000 }, stop: { step: 'stop', at: 1 }, done: { step: 'done', at: 1, old: 0 } })), { v, go } = desk, s = v.step;
  const left = facts.filter((c) => !v.on.includes(c)).length, [name, price, months] = parts[v.at] ?? ['', 0, 0], won = (n: number) => `${comma(n)}원`, sum = price + v.extra;
  const say = { pick: v.at < 0 ? '셋을 같이 보여 줘요' : name, tell: left ? '다른 점을 말해요' : '손님의 대답을 들어요', fix: '고치기 시작해요', more: '멈추고 다시 물어요', stop: '처음대로 닫아 돌려줘요', done: '부품과 보증을 적어 줘요' }[s];
  const sub = { pick: v.at < 0 ? '값만 말하지 않고 다른 점도 말해요' : `${won(price)}, 보증 ${months}개월`, tell: left ? `말할 것이 ${left}가지 남았어요` : '그 자리에서 정하지 않아도 된다고 말해요', fix: `${won(sum)}보다 더 들면 먼저 물어요`, more: '대답을 듣기 전에는 더 고치지 않아요', stop: '안 한 일의 값은 받지 않아요', done: `${name}, ${won(sum)}, 보증 ${months}개월` }[s];
  const most = Math.max(...parts.map((p) => p[2]));
  return (
    <Page desk={desk} thumb={thumb} more={{ picked: '고름', tell: '말하는 중', told: '다 말함', fix: '고치는 중', more: '더 드는 돈', stop: '안 하기로 함', done: '적어 줌' }} off="부품과 값은 마지막에 받은 것이에요." over="화면 바꾸기" say={say} sub={sub} big={s === 'more'} h={170}
      label={parts.map(([n, p, m], i) => `${n} ${won(p)}, 보증 ${m}개월${i === v.at ? ', 고름' : ''}`).join('. ')}
      pic={parts.map(([n, p, m], i) => { const x = 8 + i * 137, me = i === v.at; return <g key={n}><D k={me ? (s === 'more' ? 'off' : 'sel') : 'sheet'} w={me ? 7 : 3} d={box(x, 8, 130, 154)} /><D k="body" w={3} d={phone(x + 50, 18, 30, 44, 6)} /><T x={x + 65} y={82}>{n}</T><T x={x + 65} y={106}>{won(p)}</T><D k="soft" w={6} d={`M${x + 16} 130H${x + 114}`} /><D k={me ? 'go' : 'line'} w={10} d={`M${x + 16} 130H${x + 16 + (98 * m) / most}`} /><T x={x + 65} y={148}>{`보증 ${m}개월`}</T></g>; })}>
      {s === 'pick' && <><Chips legend="부품" all={parts.map((p) => p[0])} on={v.at < 0 ? [] : [name]} onPick={(x) => go({ at: parts.findIndex((p) => p[0] === x) }, false)} /><Btn main off={v.at < 0} onClick={() => go({ step: 'tell', on: [] })}>다른 점 말하기</Btn></>}
      {s === 'tell' && <><Ticks legend="말한 것" all={facts} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'fix' })}>손님이 하기로 했어요</Btn><Btn onClick={() => go({ step: 'pick', on: [] })}>다른 부품 보기</Btn></>}
      {s === 'fix' && <><Chips legend="뗀 부품" all={OLD} on={v.old < 0 ? [] : [OLD[v.old]]} onPick={(x) => go({ old: OLD.indexOf(x) }, false)} /><Btn main off={v.old < 0} onClick={() => go({ step: 'done' })}>다 고쳤어요</Btn><Btn onClick={() => go({ step: 'more', add: 10000 })}>돈이 더 들어요</Btn></>}
      {s === 'more' && <><Count name="더 드는 돈" n={v.add / 10000} min={1} max={20} unit="만 원" thumb={thumb} onSet={(n) => go({ add: n * 10000 }, false)} /><Btn main onClick={() => go({ step: 'fix', extra: v.extra + v.add })}>더 내고 하기로 했어요</Btn></>}
      {(s === 'tell' || s === 'more') && <Btn onClick={() => go({ step: 'stop' })}>안 하기로 했어요</Btn>}
      {(s === 'stop' || s === 'done') && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

/* ── 맡길 때와 찾을 때 비교 ── */

const SEE = ['화면', '카메라', '스피커', '마이크', '충전', '지문'];
const SAW = ['돼요', '안 돼요', '지금은 못 봐요'];

/** 못 본 것은 됨으로 치지 않는다. 새로 안 되는 것이 있으면 다시 연다. */
export function TwinCheck({ thumb = false, items = SEE }: P & { /** 여섯까지 */ items?: string[] } = {}) {
  type V = { step: 'in' | 'fix' | 'out' | 'gap' | 'owe' | 'done'; a: number[]; b: number[] };
  const start: V = { step: 'in', a: [], b: [] };
  const desk = useDesk<V>(() => start, at<V>({ half: { a: [0, 0, 1] }, fix: { step: 'fix', a: [1, 0, 0, 2, 0, 2] }, out: { step: 'out', a: [1, 0, 0, 2, 0, 2], b: [0, 0] }, gap: { step: 'gap', a: [1, 0, 0, 2, 0, 0], b: [0, 0, 1, 0, 0, 0] }, owe: { step: 'owe', a: [1, 0, 0, 2, 0, 0], b: [0, 0, 1, 0, 0, 0] }, blind: { step: 'done', a: [1, 0, 0, 2, 0, 0], b: [0, 0, 0, 1, 0, 0] }, done: { step: 'done', a: [1, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0] } })), { v, go } = desk, s = v.step;
  const n = s === 'in' ? v.a.length : v.b.length, now = s === 'in' || s === 'out', of = (f: (a: number, b: number) => boolean) => items.filter((_, i) => f(v.a[i], v.b[i])).join(', ');
  const fresh = of((a, b) => a === 0 && b === 1), blind = of((a, b) => a === 2 && b === 1), old = of((a, b) => a === 1 && b === 1);
  const put = (x: number) => { if (s === 'in') return go(n + 1 < items.length ? { a: [...v.a, x] } : { step: 'fix', a: [...v.a, x] }); const b = [...v.b, x]; go(b.length < items.length ? { b } : { step: b.some((y, i) => y === 1 && v.a[i] === 0) ? 'gap' : 'done', b }); };
  const say = { in: items[n] + ', 되나요?', fix: '이제 고쳐요', out: items[n] + ', 되나요?', gap: '돌려주기 전에 다시 열어요', owe: '있는 그대로 말해요', done: '손님과 같이 켜 봐요' }[s];
  const sub = { in: '고치기 전에 손님과 같이 봐요', fix: `안 되던 것 ${v.a.filter((x) => x === 1).length}가지, 못 본 것 ${v.a.filter((x) => x === 2).length}가지를 손님에게 보여 줘요`, out: ['맡길 때는 됐어요', '맡길 때도 안 됐어요', '맡길 때는 못 봤어요'][v.a[n]], gap: `맡길 때는 됐는데 지금 안 되는 것: ${fresh}`, owe: '맡길 때는 됐다고 말하고 어떻게 할지 같이 정해요', done: blind ? `전부터 그랬는지 알 수 없다고 말할 것: ${blind}` : old ? `맡길 때도 안 되던 것: ${old}` : '맡길 때 되던 것은 지금도 돼요' }[s];
  const row = (all: number[], y: number, live: boolean) => items.map((x, i) => { const cx = 104 + i * 56, k = all[i], odd = y > 100 && v.a[i] === 0 && k === 1, me = live && i === all.length; return <g key={x}><D k={odd ? 'off' : me ? 'sel' : 'sheet'} w={odd || me ? 7 : 3} d={box(cx - 24, y - 24, 48, 48)} />{k === 0 && <D k="go" w={6} d={`M${cx - 11} ${y}L${cx - 3} ${y + 9}L${cx + 12} ${y - 10}`} />}{k === 1 && <D k="bad" w={6} d={`M${cx - 10} ${y - 10}L${cx + 10} ${y + 10}M${cx + 10} ${y - 10}L${cx - 10} ${y + 10}`} />}{k === 2 && <T x={cx} y={y}>?</T>}</g>; });
  const tell = (all: number[]) => items.map((x, i) => `${x} ${['됨', '안 됨', '못 봄'][all[i]] ?? '아직'}`).join(', ');
  return (
    <Page desk={desk} thumb={thumb} more={{ half: '맡길 때', fix: '다 봤음', out: '찾을 때', gap: '새로 안 됨', owe: '못 고침', blind: '알 수 없음', done: '달라진 것 없음' }} off="본 것은 기기에 남아 있어요. 이어지면 보내요." over={now ? `${s === 'in' ? '맡길 때' : '찾을 때'}, ${items.length}가지 가운데 ${n + 1}번째` : '맡길 때와 찾을 때'} say={say} sub={sub} big={s === 'gap'} h={170}
      label={`맡길 때: ${tell(v.a)}. 찾을 때: ${tell(v.b)}`}
      pic={<>{items.map((x, i) => <T key={x} x={104 + i * 56} y={14}>{x}</T>)}<T x={38} y={62}>맡길 때</T><T x={38} y={128}>찾을 때</T>{row(v.a, 62, s === 'in')}{row(v.b, 128, s === 'out')}</>}>
      {now && SAW.map((x, i) => <Btn key={x} onClick={() => put(i)}>{x}</Btn>)}
      {s === 'fix' && <Btn main onClick={() => go({ step: 'out', b: [] })}>고친 다음 다시 보기</Btn>}
      {s === 'gap' && <><Btn main onClick={() => go({ step: 'out', b: [] })}>고쳐서 처음부터 다시 보기</Btn><Btn onClick={() => go({ step: 'owe' })}>못 고쳤어요</Btn></>}
      {(s === 'owe' || s === 'done') && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

/* ── 중고폰 들이기 전에 보기 ── */

const ERASE = ['유심과 메모리 카드를 뺐어요', '자료를 옮겼다고 해요', '지웠더니 처음 켜는 화면이 나와요'];
const GRADE: [name: string, price: number][] = [['A등급', 310000], ['B등급', 240000], ['C등급', 120000]];
const GATE = ['조회', '잠금', '지우기', '값'];

/** 앞의 것을 마쳐야 다음이 열린다. 조회가 안 되면 괜찮은 것으로 보지 않는다. */
export function TradeLock({ thumb = false, checks = ERASE, grades = GRADE }: P & { checks?: string[]; grades?: typeof GRADE } = {}) {
  type V = { step: 'find' | 'wait' | 'lost' | 'lock' | 'held' | 'wipe' | 'pay' | 'done'; on: string[]; at: number };
  const start: V = { step: 'find', on: [], at: -1 };
  const desk = useDesk<V>(() => start, at<V>({ lost: { step: 'lost' }, wait: { step: 'wait' }, lock: { step: 'lock' }, held: { step: 'held' }, wipe: { step: 'wipe', on: checks.slice(0, 1) }, wiped: { step: 'wipe', on: checks }, pay: { step: 'pay', on: checks, at: 1 }, done: { step: 'done', on: checks, at: 1 } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, [grade, price] = grades[v.at] ?? ['', 0], n = { find: 0, wait: 0, lost: 0, lock: 1, held: 1, wipe: 2, pay: 3, done: 4 }[s], stop = s === 'wait' || s === 'lost' || s === 'held';
  const say = { find: '분실과 도난부터 조회해요', wait: '조회될 때까지 사지 않아요', lost: '사지 않고 돌려줘요', lock: '계정이 풀렸는지 봐요', held: '풀릴 때까지 사지 않아요', wipe: '손님 앞에서 지워요', pay: v.at < 0 ? '등급마다 값을 보여 줘요' : `${grade}, ${comma(price)}원`, done: '산 날과 고유번호를 적어 줘요' }[s];
  const sub = { find: '폰의 고유번호로 손님과 같이 봐요', wait: '번호를 다시 적거나 나중에 다시 봐요', lost: '훔쳤다고 말하지 않아요. 통신사에 물어보라고 알려요', lock: '손님이 직접 풀어요. 비밀번호는 받지 않아요', held: '잠금을 푸는 업체에 맡기지 않아요', wipe: left ? `볼 것이 ${left}가지 남았어요` : '지운 것은 되돌릴 수 없어요', pay: '흠집과 배터리를 보고 값을 깎은 까닭을 말해요', done: `${grade}, ${comma(price)}원. 손님 앞에서 지웠다고도 적어요` }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ lost: '분실이나 도난', wait: '조회 안 됨', lock: '걸린 것 없음', held: '잠겨 있음', wipe: '지우는 중', wiped: '다 지움', pay: '값 정하기', done: '샀음' }} off="끊긴 동안에는 조회할 수 없어요. 이어진 다음에 사요." over="들어온 중고폰" say={say} sub={sub} big={s === 'lost'} h={180}
      label={n > 3 ? '네 단계를 마친 중고폰' : `네 단계 가운데 ${n + 1}번째, ${GATE[n]}${stop ? '. 여기서 막힘' : ''}`}
      pic={<>
        <D k="body" d={phone(24, 8, 104, 164)} /><D k="sheet" d={box(34, 24, 84, 130)} />
        {n < 3 && left > 0 && <D k="soft" d={`${box(44, 34, 28, 28)}${box(80, 34, 28, 28)}${box(44, 112, 28, 28)}${box(80, 112, 28, 28)}`} />}
        {n < 2 ? <Lock x={76} y={98} k={s === 'held' || s === 'lost' ? 'off' : 'sheet'} /> : n > 2 || !left ? <D k="go" w={8} d="M56 88L70 104L98 72" /> : <Lock x={76} y={98} open k="sel" />}
        <D k="soft" w={5} d="M176 74H388" />{GATE.map((x, i) => <g key={x}><Stop x={176 + i * 70.6} y={74} now={i === n} done={i < n} bad={stop} /><T x={176 + i * 70.6} y={108}>{x}</T></g>)}
        {stop && <D k="bad" w={7} d={`M${206 + n * 70.6} 50V98`} />}
      </>}>
      {s === 'find' && <><Btn onClick={() => go({ step: 'lock' })}>걸린 것이 없어요</Btn><Btn onClick={() => go({ step: 'lost' })}>분실이나 도난으로 나와요</Btn><Btn onClick={() => go({ step: 'wait' })}>조회가 안 돼요</Btn></>}
      {s === 'wait' && <Btn main onClick={() => go({ step: 'find' })}>다시 조회하기</Btn>}
      {s === 'lock' && <><Btn onClick={() => go({ step: 'wipe', on: [] })}>풀렸어요</Btn><Btn onClick={() => go({ step: 'held' })}>아직 잠겨 있어요</Btn></>}
      {s === 'held' && <Btn main onClick={() => go({ step: 'wipe', on: [] })}>이제 풀렸어요</Btn>}
      {s === 'wipe' && <><Ticks legend="지울 때" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'pay' })}>등급 정하기</Btn></>}
      {s === 'pay' && <><Chips legend="등급" all={grades.map(([g, p]) => `${g} ${comma(p)}원`)} on={v.at < 0 ? [] : [`${grade} ${comma(price)}원`]} onPick={(x) => go({ at: grades.findIndex(([g]) => x.startsWith(g)) }, false)} /><Btn main off={v.at < 0} onClick={() => go({ step: 'done' })}>손님이 팔기로 했어요</Btn></>}
      {(stop || s === 'pay') && <Btn onClick={() => go(start)}>폰을 돌려줬어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>다음 폰 보기</Btn>}
    </Page>
  );
}

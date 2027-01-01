import { Man, wave } from './AirCon';
import { Chips, type P } from './desk';
import { D, Dot, Page, T, Ticks, at, box, phone, type K } from './PhoneFix';
import { Btn, Count, useDesk } from './PrintShop';

/*
 * 산후조리원 여덟 종(WSDS 1.81.0). 아기와 산모를 돌보는 분이 아기를 안은 채 한 손으로 본다.
 * 병을 판단하지 않고 언제 병원에 가고 누구에게 전화할지를 먼저 보인다.
 * 번호·온도·시간은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
const r1 = (n: number) => Math.round(n * 10) / 10;
/** 겉싸개에 싸여 누운 아기. (x, y)는 머리의 가운데다. down이면 엎드려 얼굴이 안 보인다. */
const Baby = ({ x, y, k = 'body', down }: { x: number; y: number; k?: K; down?: boolean }) => <><D k={k} d={`M${x + 12} ${y - 17}Q${x + 84} ${y - 26} ${x + 98} ${y}Q${x + 84} ${y + 26} ${x + 12} ${y + 17}Z`} /><Dot x={x} y={y} r={19} k={k === 'off' ? 'off' : 'sheet'} />{down ? <D w={4} d={`M${x - 9} ${y - 8}Q${x} ${y - 14} ${x + 8} ${y - 8}M${x - 10} ${y + 2}Q${x} ${y - 4} ${x + 9} ${y + 2}`} /> : <><Dot x={x - 7} y={y - 3} r={2} k="ink" /><Dot x={x + 7} y={y - 3} r={2} k="ink" /><D w={3} d={k === 'off' ? `M${x - 5} ${y + 8}H${x + 5}` : `M${x - 5} ${y + 7}Q${x} ${y + 11} ${x + 5} ${y + 7}`} /></>}</>;
/** 채워지는 막대 */
const Bar = ({ x, end, y, part, k = 'go' }: { x: number; end: number; y: number; part: number; k?: K }) => <><D k="soft" w={8} d={`M${x} ${y}H${end}`} />{part > 0 && <D k={k} w={12} d={`M${x} ${y}H${r1(x + (end - x) * Math.min(1, part))}`} />}</>;

/** 아직 재지 않았으면 안 잼으로 둔다. 처음 누르면 base에서 시작한다. */
export const Reading = ({ name, n, base, min, max, step, unit, thumb, none = '안 잼', onSet }: { name: string; n: number | null; base: number; min: number; max: number; step: number; unit: string; thumb: boolean; none?: string; onSet: (n: number) => void }) => {
  if (n !== null) return <Count name={name} n={n} min={min} max={max} step={step} unit={unit} thumb={thumb} onSet={onSet} />;
  const tab = thumb ? -1 : undefined;
  return <div className="km-line"><span>{name}</span><span className="km-count" role="group" aria-label={name}><button aria-label={`${name} 줄이기`} tabIndex={tab} onClick={() => onSet(base)}>−</button><b aria-live="polite">{none}</b><button aria-label={`${name} 늘리기`} tabIndex={tab} onClick={() => onSet(base)}>+</button></span></div>;
};

/* ── 아기 이름 맞추기 ── */

/** 아기 발찌의 번호가 산모의 번호와 같을 때만 안겨 드린다. 다르면 고쳐 맞추지 않는다. */
export function BabyMatch({ thumb = false, mother = '0312', near = ['0321', '0312', '0307'] }: P & { /** 산모 팔찌의 번호 */ mother?: string; /** 지금 있는 아기들의 번호 */ near?: string[] } = {}) {
  type V = { step: 'read' | 'differ' | 'none' | 'given'; no: string };
  const start: V = { step: 'read', no: '' };
  const wrong = near.find((x) => x !== mother) ?? '';
  const desk = useDesk<V>(() => start, at<V>({ same: { no: mother }, differ: { step: 'differ', no: wrong }, none: { step: 'none' }, given: { step: 'given', no: mother } })), { v, go } = desk, s = v.step;
  const same = v.no === mother, bad = s === 'differ' || s === 'none';
  const say = { read: same ? '두 번호가 같아요' : '아기 발찌의 번호를 골라요', differ: '아기를 건네지 않아요', none: '혼자 새로 채우지 않아요', given: '졸리시면 바로 부르시라고 해요' }[s];
  const sub = { read: same ? '이름도 소리 내어 여쭤요' : '침대 이름표 말고 발을 봐요', differ: '그 자리에서 책임자를 불러요', none: '두 사람이 기록과 함께 봐요', given: '안은 채 잠들면 아기가 떨어져요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ same: '같음', differ: '다름', none: '발찌 없음', given: '안겨 드림' }} off="번호는 이 기기에 남아 있는 것이에요." over="아기 이름 맞추기" say={say} sub={sub} big={bad} h={204}
      label={`산모 번호 ${mother}. 아기 번호 ${v.no || (s === 'none' ? '없음' : '고르기 전')}. ${s === 'differ' ? '다름' : same ? '같음' : '맞추기 전'}`}
      pic={<>
        <D k="body" d={phone(16, 32, 168, 58, 18)} /><T x={100} y={16}>산모</T><T x={100} y={61}>{mother}</T>
        <D k={bad ? 'off' : same ? 'sel' : 'soft'} dash={!v.no} d={phone(236, 32, 168, 58, 18)} /><T x={320} y={16}>아기</T><T x={320} y={61}>{v.no}</T>
        {same ? <D k="go" w={8} d="M200 52H220M200 68H220" /> : s === 'differ' ? <D k="bad" w={8} d="M200 50L220 72M220 50L200 72" /> : <D k="soft" w={6} dash d="M196 61H224" />}
        <Man x={100} y={194} k={bad ? 'body' : 'full'} /><Baby x={s === 'given' ? 142 : 290} y={166} k={bad ? 'off' : 'body'} />
      </>}>
      {s === 'read' && <><Chips legend="아기 발찌 번호" all={near} on={v.no ? [v.no] : []} onPick={(no) => (no === mother ? go({ no }, false) : go({ no, step: 'differ' }))} /><Btn main off={!same} onClick={() => go({ step: 'given' })}>아기 안겨 드리기</Btn><Btn onClick={() => go({ step: 'none', no: '' })}>발찌가 없어요</Btn></>}
      {s === 'differ' && <Btn main onClick={() => go(start)}>책임자와 다시 볼게요</Btn>}
      {s === 'none' && <Btn main onClick={() => go(start)}>둘이 보고 채웠어요</Btn>}
      {s === 'given' && <Btn onClick={() => go(start)}>다음 아기 보기</Btn>}
    </Page>
  );
}

/* ── 분유 타서 식히기 ── */

/** 정한 온도보다 식은 물에는 타지 않는다. 먹이기 시작하면 시간을 세고 남은 것은 버린다. */
export function FormulaCool({ thumb = false, hot = 70, warm = 40, most = 60 }: P & { /** 분유를 타는 물의 가장 낮은 온도 */ hot?: number; /** 먹이는 온도 */ warm?: number; /** 먹이기 시작한 뒤의 시간(분) */ most?: number } = {}) {
  type V = { step: 'water' | 'cool' | 'feed' | 'left' | 'done'; /** 재기 전에는 null */ t: number | null; n: number };
  const start: V = { step: 'water', t: null, n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ hot: { t: 90 }, cold: { t: hot - 5 }, made: { step: 'cool' }, cool: { step: 'cool', t: 60 }, ready: { step: 'cool', t: warm }, feed: { step: 'feed', t: warm, n: 20 }, left: { step: 'left', t: warm, n: most }, done: { step: 'done' } })), { v, go } = desk, s = v.step;
  const t = v.t, cold = s === 'water' && t !== null && t < hot, over = t === null ? 0 : t - warm, time = s === 'feed' || s === 'left';
  const say = { water: t === null ? '물 온도를 재요' : cold ? '물을 다시 끓여요' : '지금 분유를 타요', cool: t === null ? '분유 온도를 재요' : over > 0 ? `${over}도 더 식혀요` : '손목에 떨어뜨려 봐요', feed: '아기가 그만 먹으면 멈춰요', left: '남은 분유는 버려요', done: '젖병을 씻고 소독해요' }[s];
  const sub = { water: cold ? `${hot}도보다 낮으면 균이 남아요` : `${hot}도로 식기 전에 타요`, cool: t === null || over > 0 ? '찬물에 젖병을 담가요' : '뜨겁지 않고 따뜻하면 먹여요', feed: `${most - v.n}분 안에 먹여요`, left: '다시 데워 먹이지 않아요', done: '다음에 먹일 것은 그때 타요' }[s];
  const level = s === 'done' ? 0 : s === 'left' ? 34 : s === 'feed' ? 70 : 96;
  const X = (t: number) => r1(176 + t * 2.1);
  return (
    <Page desk={desk} thumb={thumb} more={{ hot: '탈 온도', cold: '물이 식음', made: '분유 재기 전', cool: '식히는 중', ready: '먹일 온도', feed: '먹이는 중', left: '남김', done: '다 먹음' }} off="잰 온도는 이 기기에 남아 있어요." over="분유 타기" say={say} sub={sub} big={cold} h={204}
      label={time ? `먹이기 시작한 뒤 ${v.n}분, 정한 시간 ${most}분` : s === 'done' ? '빈 젖병' : `${s === 'water' ? '물' : '분유'} ${t === null ? '안 잼' : `${t}도`}, 정한 온도 ${s === 'water' ? hot : warm}도`}
      pic={<>
        <D k="body" d="M62 48Q64 32 78 28Q82 8 86 28Q100 32 102 48Z" /><D k="sheet" d={box(50, 48, 64, 16)} /><D k={cold || s === 'left' ? 'off' : 'sheet'} d={phone(40, 64, 84, 128, 16)} />
        {level > 0 && <D k={cold || s === 'left' ? 'bad' : 'full'} d={phone(50, 186 - level, 64, level, 8)} />}
        {(s === 'water' && !cold) || (s === 'cool' && over > 0) ? <D k="soft" w={5} d={`${wave(140, 60)}${wave(158, 72)}`} /> : null}
        {s === 'done' ? <D k="go" w={12} d="M250 104L276 130L326 74" /> : time ? <><Bar x={176} end={386} y={116} part={v.n / most} k={s === 'left' ? 'bad' : 'go'} /><D w={6} d="M386 100V132" /><T x={281} y={80}>{`${v.n} / ${most}분`}</T></> : <>
          <Bar x={176} end={386} y={116} part={(t ?? 0) / 100} k={cold ? 'bad' : 'go'} /><D w={6} d={`M${X(s === 'water' ? hot : warm)} 98V134`} /><T x={X(s === 'water' ? hot : warm)} y={154}>{`${s === 'water' ? hot : warm}도`}</T><T x={281} y={76}>{t === null ? '안 잼' : `지금 ${t}도`}</T></>}
      </>}>
      {s === 'water' && !cold && <><Reading name="물 온도" n={t} base={90} min={50} max={100} step={5} unit="도" thumb={thumb} onSet={(x) => go({ t: x }, x < hot)} /><Btn main off={t === null} onClick={() => go({ step: 'cool', t: null })}>분유를 탔어요</Btn></>}
      {cold && <Btn main onClick={() => go({ t: null })}>다시 끓였어요</Btn>}
      {s === 'cool' && <><Reading name="분유 온도" n={t} base={60} min={30} max={100} step={5} unit="도" thumb={thumb} onSet={(x) => go({ t: x }, false)} /><Btn main off={t === null || over > 0} onClick={() => go({ step: 'feed', n: 0 })}>먹이기 시작하기</Btn></>}
      {s === 'feed' && <><Count name="먹이기 시작한 뒤" n={v.n} max={most} step={10} unit="분" thumb={thumb} onSet={(n) => go(n >= most ? { n, step: 'left' } : { n }, n >= most)} /><Btn onClick={() => go({ step: 'done' })}>다 먹었어요</Btn><Btn onClick={() => go({ step: 'left' })}>남겼어요</Btn></>}
      {s === 'left' && <Btn main onClick={() => go({ step: 'done' })}>버렸어요</Btn>}
      {s === 'done' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 아기 눕히기 ── */

const BED = ['베개와 이불을 치웠어요', '인형과 쿠션을 치웠어요', '바닥이 단단하고 평평해요'];

/** 잠자리를 비워야 눕힌다. 숨을 안 쉬는 것 같다는 단추는 누운 동안 늘 있다. */
export function BackSleep({ thumb = false, checks = BED, number = '119' }: P & { checks?: string[]; number?: string } = {}) {
  type V = { step: 'clear' | 'sleep' | 'down' | 'call'; on: string[] };
  const start: V = { step: 'clear', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ some: { on: checks.slice(0, 1) }, ready: { on: checks }, sleep: { step: 'sleep', on: checks }, down: { step: 'down', on: checks }, call: { step: 'call', on: checks } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, has = (i: number) => v.on.includes(checks[i]), bad = s === 'down' || s === 'call';
  const say = { clear: left ? '잠자리를 비워요' : '얼굴이 위를 보게 눕혀요', sleep: '얼굴과 숨을 봐요', down: '바로 돌려 눕혀요', call: `${number}에 전화하고 가슴을 눌러요` }[s];
  const sub = { clear: left ? `볼 것이 ${left}가지 남았어요` : '수건을 말아 받치지 않아요', sleep: '얼굴이 덮이지 않았는지 자주 봐요', down: '얼굴색과 숨을 함께 봐요', call: '전화를 켜 둔 채 시키는 대로 해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ some: '비우는 중', ready: '비움', sleep: '잠듦', down: '엎드림', call: '숨을 안 쉼' }} off="본 기록은 이 기기에 남아 있어요." over="아기 눕히기" say={say} sub={sub} big={bad} h={204}
      label={`아기 침대. ${{ clear: left ? `치울 것 ${left}가지` : '비어 있음', sleep: '아기의 얼굴이 위를 봄', down: '아기가 엎드려 있음', call: '아기가 숨을 쉬지 않음' }[s]}`}
      pic={<>
        <D k={bad ? 'off' : 'sheet'} w={6} d={phone(30, 20, 360, 164, 20)} /><D w={4} d="M62 20V184M358 20V184" />
        {s === 'clear' ? <>
          <D k={has(0) ? 'soft' : 'body'} dash={has(0)} d={phone(82, 44, 64, 112, 18)} /><T x={114} y={100}>베개</T>
          <Dot x={212} y={82} r={18} k={has(1) ? 'soft' : 'body'} dash={has(1)} /><Dot x={212} y={124} r={26} k={has(1) ? 'soft' : 'body'} dash={has(1)} /><T x={212} y={124}>인형</T>
          {has(2) ? <D k="go" w={8} d="M262 156H344" /> : <D k="bad" w={8} d="M262 150Q282 172 303 150Q324 172 344 150" />}<T x={303} y={124}>바닥</T>
        </> : <><Baby x={160} y={102} k={bad ? 'off' : 'body'} down={s === 'down'} />{s === 'call' && <D k="bad" w={8} d="M214 32V72M200 58L214 74L228 58" />}{s === 'down' && <D k="go" w={7} d="M280 62Q316 102 280 142M276 122L280 143L300 134" />}</>}
      </>}>
      {s === 'clear' && <><Ticks legend="눕히기 전에" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'sleep' })}>눕혔어요</Btn></>}
      {s === 'sleep' && <Btn onClick={() => go({ step: 'down' })}>엎드려 있어요</Btn>}
      {s === 'down' && <Btn main onClick={() => go({ step: 'sleep' })}>바로 눕혔어요</Btn>}
      {(s === 'sleep' || s === 'down') && <Btn onClick={() => go({ step: 'call' })}>숨을 안 쉬는 것 같아요</Btn>}
      {(s === 'sleep' || s === 'call') && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 아기 체온 보기 ── */

/** 금을 넘으면 기다리지 않고 병원에 간다. 조금 벗어나면 할 일 하나를 하고 한 번만 다시 잰다. */
export function BabyWarm({ thumb = false, low = 35.5, from = 36.5, to = 37.5, high = 38, wait = 30 }: P & { /** 바로 옮기는 낮은 체온 */ low?: number; /** 맞는 칸의 아래와 위 */ from?: number; to?: number; /** 바로 옮기는 높은 체온 */ high?: number; /** 다시 재는 시간(분) */ wait?: number } = {}) {
  type V = { step: 'temp' | 'wait' | 'go' | 'sent' | 'note'; /** 재기 전에는 null */ t: number | null; again: boolean };
  const start: V = { step: 'temp', t: null, again: false };
  const desk = useDesk<V>(() => start, at<V>({ fits: { t: 36.8 }, warm: { t: 37.7 }, cool: { t: 36.2 }, high: { t: 38.2 }, low: { t: 35.2 }, wait: { step: 'wait', t: 36.2, again: true }, again: { t: 36.2, again: true }, go: { step: 'go', t: 38.2 }, sent: { step: 'sent', t: 38.2 }, note: { step: 'note', t: 36.8 } })), { v, go } = desk, s = v.step;
  const t = v.t, cool = t !== null && t < from, warm = t !== null && t > to, off = cool || warm, now = (t !== null && (t >= high || t < low)) || (off && v.again), bad = s === 'go' || (s === 'temp' && now);
  const say = { temp: t === null ? '체온을 재요' : now ? '바로 병원에 가요' : warm ? '겉싸개를 풀어요' : cool ? '엄마 품에 맨살로 안겨요' : '맞는 칸 안에 있어요', wait: `${wait}분 뒤에 다시 재요`, go: '바로 병원에 가요', sent: '보건소에 알려요', note: '먹는 것과 기운도 봐요' }[s];
  const sub = { temp: t === null ? '축 처지면 체온과 상관없이 병원에 가요' : now ? (warm ? '해열제를 먹이며 기다리지 않아요' : '맨살로 안고 함께 가요') : warm ? '방이 덥지 않은지도 봐요' : cool ? '모자를 씌우고 등을 덮어요' : '잰 때와 함께 적어요', wait: '그동안 먹는 것과 기운을 봐요', go: '부모님께 말하고 함께 가요', sent: '옮긴 때와 까닭을 말해요', note: '축 처지면 체온과 상관없이 병원에 가요' }[s];
  const X = (t: number) => r1(30 + (Math.min(39, Math.max(35, t)) - 35) * 90), unwell = s === 'temp' || s === 'wait' || s === 'note';
  return (
    <Page desk={desk} thumb={thumb} more={{ fits: '맞는 칸', warm: '조금 높음', cool: '조금 낮음', high: '높은 금 넘음', low: '낮은 금 넘음', wait: '다시 재기 전', again: '다시 재도 낮음', go: '병원에 감', sent: '옮김', note: '적음' }} off="잰 체온은 이 기기에 남아 있어요." over="아기 체온" say={say} sub={sub} big={bad} h={204}
      label={`체온 ${t === null ? '안 잼' : `${t.toFixed(1)}도`}. 맞는 칸 ${from}도부터 ${to}도까지, 바로 병원에 가는 체온 ${high}도`}
      pic={<>
        <D k="soft" w={10} d={`M${X(35)} 74H${X(39)}`} /><D k="go" w={16} d={`M${X(from)} 74H${X(to)}`} /><D k="bad" w={10} d={`M${X(35)} 74H${X(low)}M${X(high)} 74H${X(39)}`} />
        <T x={X(from)} y={106}>{from}</T><T x={X(high)} y={106}>{high}</T><T x={X(low)} y={106}>{low}</T>
        {t === null ? <T x={210} y={22}>안 잼</T> : <><D k={bad ? 'off' : 'ink'} w={4} d={`M${X(t)} 62L${r1(X(t) - 12)} 40H${r1(X(t) + 12)}Z`} /><T x={Math.max(44, X(t))} y={22}>{`${t.toFixed(1)}도`}</T></>}
        {(s === 'wait' || (s === 'temp' && cool && !now)) ? <><Man x={110} y={196} k="full" /><Baby x={146} y={166} /></> : <Baby x={110} y={166} k={bad ? 'off' : 'body'} />}
        {(s === 'go' || s === 'sent') && <><D k="go" w={7} d="M226 166H270M256 152L270 166L256 180" /><D k="sel" d={box(300, 134, 70, 62)} /><D k="go" w={8} d="M335 148V182M318 165H352" /></>}
      </>}>
      {s === 'temp' && <><Reading name="체온" n={t} base={36.8} min={35} max={39} step={0.1} unit="도" thumb={thumb} onSet={(x) => go({ t: x }, false)} /><Btn main off={t === null} onClick={() => go(now ? { step: 'go' } : off ? { step: 'wait', again: true } : { step: 'note', again: false })}>{now ? '병원에 연락했어요' : warm ? '겉싸개를 풀었어요' : cool ? '품에 안겼어요' : '적어 두기'}</Btn></>}
      {s === 'wait' && <Btn main onClick={() => go({ step: 'temp', t: null })}>다시 재기</Btn>}
      {unwell && !bad && <Btn onClick={() => go({ step: 'go' })}>축 처졌어요</Btn>}
      {s === 'go' && <Btn main onClick={() => go({ step: 'sent' })}>병원으로 옮겼어요</Btn>}
      {(s === 'sent' || s === 'note') && <Btn onClick={() => go(start)}>다음 아기 보기</Btn>}
    </Page>
  );
}

/* ── 면회 손님 손 씻기 ── */

/** 아픈 데가 있으면 영상으로 보여 드린다. 정한 시간만큼 씻어야 안으로 모신다. */
export function VisitorWash({ thumb = false, most = 30 }: P & { /** 손을 씻는 시간(초) */ most?: number } = {}) {
  type V = { step: 'ask' | 'away' | 'wash' | 'in' | 'out'; n: number };
  const start: V = { step: 'ask', n: 0 };
  const desk = useDesk<V>(() => start, at<V>({ away: { step: 'away' }, wash: { step: 'wash', n: 10 }, clean: { step: 'wash', n: most }, in: { step: 'in', n: most }, out: { step: 'out', n: most } })), { v, go } = desk, s = v.step;
  const left = most - v.n, clean = left <= 0, bad = s === 'out';
  const say = { ask: '아픈 데가 있으신가요?', away: '영상으로 아기를 보여 드려요', wash: clean ? '이제 안으로 모셔요' : `${left}초 더 씻어요`, in: '아기를 만지기 전에 또 씻어요', out: '밖으로 모셔요' }[s];
  const sub = { ask: '열, 기침, 설사, 눈병이 있는지 여쭤요', away: '다 나으시면 다시 오시라고 해요', wash: clean ? '종이 수건으로 닦아요' : '손톱 밑과 손가락 사이도 비벼요', in: '얼굴에 입을 맞추지 않아요', out: '만진 데를 닦고 아기를 살펴요' }[s];
  const gx = { ask: 60, away: 60, wash: 96, in: 262, out: 60 }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ away: '아픈 데 있음', wash: '씻는 중', clean: '다 씻음', in: '안에 들어옴', out: '기침함' }} off="본 기록은 이 기기에 남아 있어요." over="면회" say={say} sub={sub} big={bad} h={204}
      label={`손님: ${{ ask: '문 밖', away: '문 밖, 영상으로 봄', wash: '세면대 앞', in: '안', out: '밖으로 나감' }[s]}. 손 씻은 시간 ${v.n}초, 정한 시간 ${most}초`}
      pic={<>
        <D w={6} d="M214 14V60M214 150V190M14 190H406" /><D k={s === 'in' || (s === 'wash' && clean) ? 'go' : 'soft'} w={6} dash={!(s === 'in' || (s === 'wash' && clean))} d="M214 60V150" />
        <D k="sheet" d={phone(312, 118, 84, 46, 10)} /><D w={5} d="M322 164V190M386 164V190" /><Dot x={336} y={134} r={11} k="body" /><D k="body" d="M344 124Q384 120 388 138Q386 150 344 146Z" />
        <Man x={gx} y={186} k={bad ? 'off' : 'full'} />
        {s === 'wash' && <><D k="body" d="M128 130H196Q192 160 162 160Q132 160 128 130Z" /><D w={6} d="M162 160V188M184 130V104H162V112" /><D k="go" w={6} d="M162 116V126" /></>}
        {s === 'wash' && <><Bar x={24} end={190} y={70} part={v.n / most} /><T x={107} y={40}>{`${v.n} / ${most}초`}</T></>}
        {s === 'away' && <><D k="sel" d={phone(106, 60, 62, 104, 10)} /><Dot x={137} y={108} r={19} k="sheet" /><Dot x={130} y={105} r={2} k="ink" /><Dot x={144} y={105} r={2} k="ink" /><D w={3} d="M132 115Q137 119 142 115" /></>}
        {bad && <D k="bad" w={6} d="M92 122L112 114M94 132H118M92 142L112 150" />}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'wash', n: 0 })}>아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'away' })}>있어요</Btn></>}
      {s === 'wash' && <>{!clean && <Count name="씻은 시간" n={v.n} max={most} step={10} unit="초" thumb={thumb} onSet={(x) => go({ n: x }, x >= most)} />}<Btn main off={!clean} onClick={() => go({ step: 'in' })}>안으로 모시기</Btn></>}
      {s === 'in' && <Btn onClick={() => go({ step: 'out' })}>기침을 해요</Btn>}
      {s !== 'ask' && s !== 'wash' && <Btn onClick={() => go(start)}>다음 손님 보기</Btn>}
    </Page>
  );
}

/* ── 아픈 아기 따로 두기 ── */

const APART = ['다른 방에 눕혔어요', '가운과 장갑을 꼈어요', '한 사람만 돌봐요'], SIGNS = ['설사나 토', '기침이나 콧물', '열'], ORDER = ['따로', '병원', '보건소', '닦기'];

/** 따로 두고, 옮기고, 알리고, 닦는 차례를 건너뛰지 않는다. 다른 아기도 아프면 새로 받지 않는다. */
export function SickApart({ thumb = false, checks = APART, signs = SIGNS }: P & { checks?: string[]; /** 아픈 데의 이름 */ signs?: string[] } = {}) {
  type V = { step: 'ask' | 'apart' | 'move' | 'tell' | 'wipe' | 'done'; on: string[]; sign: string; more: boolean };
  const start: V = { step: 'ask', on: [], sign: '', more: false }, full = { on: checks, sign: signs[0] };
  const desk = useDesk<V>(() => start, at<V>({ apart: { step: 'apart', sign: signs[0], on: checks.slice(0, 1) }, move: { step: 'move', ...full }, tell: { step: 'tell', ...full }, wipe: { step: 'wipe', ...full }, done: { step: 'done', ...full }, more: { step: 'move', ...full, more: true } })), { v, go } = desk, s = v.step;
  const left = checks.filter((c) => !v.on.includes(c)).length, now = { ask: -1, apart: 0, move: 1, tell: 2, wipe: 3, done: 4 }[s], alarm = v.more && s !== 'done';
  const say = { ask: '아기가 어디가 아픈가요?', apart: '다른 아기와 떼어 놓아요', move: '병원으로 옮겨요', tell: '보건소에 바로 알려요', wipe: '아기가 쓴 것을 닦아요', done: '다른 아기도 자주 봐요' }[s];
  const todo = { ask: '보이는 것만 골라요', apart: left ? `볼 것이 ${left}가지 남았어요` : '부모님께 먼저 말해요', move: '부모님과 함께 가요', tell: '옮긴 것과 한 일을 말해요', wipe: '침대와 젖병, 손잡이를 소독해요', done: '병원에서 들은 병 이름을 적어요' }[s], sub = alarm ? `새로 받지 않고 면회도 멈춰요. ${todo}` : todo;
  return (
    <Page desk={desk} thumb={thumb} more={{ apart: '따로 두는 중', move: '옮길 차례', tell: '알릴 차례', wipe: '닦을 차례', done: '마침', more: '다른 아기도 아픔' }} off="한 일은 이 기기에 남아 있어요." over="아픈 아기" say={say} sub={sub} big={alarm} h={204}
      label={`아픈 데: ${v.sign || '고르기 전'}. ${v.more ? '아픈 아기가 둘 이상' : '아픈 아기 하나'}. 할 일 네 가지 가운데 ${Math.max(0, now)}가지를 마침`}
      pic={<>
        {[0, 1, 2].map((i) => { const x = 14 + i * 84, ill = v.more && i === 2; return <g key={i}><D k={ill ? 'off' : 'sheet'} d={phone(x, 32, 72, 54, 10)} /><Dot x={x + 20} y={59} r={11} k={ill ? 'off' : 'body'} /><D k={ill ? 'off' : 'body'} d={`M${x + 30} 48Q${x + 62} 46 ${x + 64} 59Q${x + 62} 72 ${x + 30} 70Z`} /></g>; })}
        {now >= 0 && <D w={6} d="M280 14V104" />}
        {now < 2 || s === 'done' ? <><D k={s === 'done' ? 'soft' : 'off'} dash={s === 'done'} d={phone(310, 32, 84, 54, 10)} />{s !== 'done' && <><Dot x={332} y={59} r={11} k="off" /><D k="off" d="M342 48Q380 46 384 59Q380 72 342 70Z" /></>}</> : <><D k="sel" d={box(318, 24, 68, 66)} /><D k="go" w={8} d="M352 38V76M333 57H371" /></>}
        <D k="soft" w={5} d="M54 138H366" />{ORDER.map((x, i) => { const X = 54 + i * 104; return <g key={x}><Dot x={X} y={138} r={i === now ? 14 : 11} k={i < now ? 'full' : i === now ? 'sel' : 'sheet'} w={i === now ? 7 : 4} /><T x={X} y={176}>{x}</T></g>; })}
      </>}>
      {s === 'ask' && signs.map((x) => <Btn key={x} onClick={() => go({ step: 'apart', sign: x })}>{x}</Btn>)}
      {s === 'apart' && <><Ticks legend="따로 둘 때" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'move' })}>따로 두었어요</Btn></>}
      {s === 'move' && <Btn main onClick={() => go({ step: 'tell' })}>병원으로 옮겼어요</Btn>}
      {s === 'tell' && <Btn main onClick={() => go({ step: 'wipe' })}>보건소에 알렸어요</Btn>}
      {s === 'wipe' && <Btn main onClick={() => go({ step: 'done', more: false })}>다 닦았어요</Btn>}
      {s !== 'ask' && !v.more && s !== 'done' && <Btn onClick={() => go({ more: true })}>다른 아기도 아파요</Btn>}
      {s === 'done' && <><Btn onClick={() => go({ ...start, more: true })}>다른 아기도 아파요</Btn><Btn onClick={() => go(start)}>처음부터 보기</Btn></>}
    </Page>
  );
}

/* ── 산모 피 보기 ── */

const WET = ['안 젖음', '조금', '반', '거의 다', '다 젖음'];

/** 한 시간에 패드가 다 젖으면 적지 않고 전화한다. 덩어리와 어지러움은 늘 말할 수 있다. */
export function PadHour({ thumb = false, number = '119' }: P & { number?: string } = {}) {
  type V = { step: 'look' | 'call' | 'note'; /** 고르기 전에는 null */ n: number | null };
  const start: V = { step: 'look', n: null };
  const desk = useDesk<V>(() => start, at<V>({ dry: { n: 0 }, half: { n: 2 }, call: { step: 'call', n: 4 }, clot: { step: 'call', n: 2 }, note: { step: 'note', n: 2 } })), { v, go } = desk, s = v.step, call = s === 'call', wet = v.n === null ? '고르기 전' : WET[v.n];
  const say = { look: '한 시간에 얼마나 젖었나요?', call: `눕히고 ${number}에 전화해요`, note: '한 시간 뒤에 다시 봐요' }[s];
  const sub = { look: '패드를 간 때부터 세요', call: '혼자 두지 않고 패드를 남겨 둬요', note: '늘었는지 줄었는지 함께 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ dry: '안 젖음', half: '반 젖음', call: '다 젖음', clot: '덩어리', note: '적음' }} off="적은 것은 이 기기에 남아 있어요." over="산모 피 보기" say={say} sub={sub} big={call} h={204}
      label={`한 시간에 패드가 젖은 만큼: ${wet}. 다 젖으면 바로 전화`}
      pic={<>
        <D k={call ? 'off' : 'sheet'} w={6} d={phone(20, 50, 250, 96, 44)} />
        {[0, 1, 2, 3].map((i) => <D key={i} k={i < (v.n ?? 0) ? 'ink' : 'soft'} dash={i >= (v.n ?? 0)} d={box(54 + i * 47, 72, 40, 52)} />)}
        <T x={145} y={24}>한 시간</T><T x={145} y={176}>{wet}</T>
        {call ? <><D w={6} d="M296 168H406M300 168V186M402 168V186" /><Dot x={316} y={146} r={14} k="off" /><D k="off" d="M332 134H390Q402 136 402 150V160H332Z" /></> : <Man x={344} y={176} />}
      </>}>
      {s === 'look' && <><Chips legend="젖은 만큼" all={WET} on={v.n === null ? [] : [WET[v.n]]} onPick={(x) => { const n = WET.indexOf(x); go(n === 4 ? { n, step: 'call' } : { n }, n === 4); }} /><Btn main off={v.n === null} onClick={() => go({ step: 'note' })}>적어 두기</Btn></>}
      {s === 'note' && <Btn main onClick={() => go({ step: 'look', n: null })}>다시 보기</Btn>}
      {!call && <><Btn onClick={() => go({ step: 'call' })}>달걀만 한 덩어리가 나왔어요</Btn><Btn onClick={() => go({ step: 'call' })}>어지럽대요</Btn></>}
      {call && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

/* ── 산모 마음 묻기 ── */

/** 죽고 싶다는 말이 나오면 까닭을 묻는 칸 없이 곁에 있고 함께 전화한다. */
export function MoodAsk({ thumb = false, most = 14, talk = '109', number = '119' }: P & { /** 진료를 잡는 날의 수 */ most?: number; /** 마음이 힘들 때 전화할 곳 */ talk?: string; number?: string } = {}) {
  type V = { step: 'ask' | 'well' | 'low' | 'book' | 'stay' | 'call'; /** 여쭙기 전에는 null */ n: number | null };
  const start: V = { step: 'ask', n: null };
  const desk = useDesk<V>(() => start, at<V>({ well: { step: 'well' }, low: { step: 'low' }, some: { step: 'low', n: 4 }, long: { step: 'low', n: most }, book: { step: 'book', n: most }, stay: { step: 'stay' }, call: { step: 'call' } })), { v, go } = desk, s = v.step;
  const n = v.n ?? 0, long = n >= most, near = s === 'stay' || s === 'call', days = s === 'low' || s === 'book';
  const say = { ask: '요즘 마음이 어떠신지 여쭤요', well: '내일 또 여쭤요', low: v.n === null ? '며칠째 우셨는지 여쭤요' : long ? '진료를 잡아 드려요' : '곁에서 들어 드려요', book: '그날까지 날마다 여쭤요', stay: '혼자 두지 않아요', call: `${number}에 전화하고 곁에 있어요` }[s];
  const sub = { ask: '조용한 데에 함께 앉아요', well: '힘들면 언제든 말해 달라고 해요', low: v.n === null ? '곁에 앉아 끝까지 들어요' : long ? `우는 날이 ${most}일이 됐어요` : '힘내라는 말은 하지 않아요', book: '병원에 가는 날을 적어 드려요', stay: `${talk}에 함께 전화하고 아기는 다른 분이 봐요`, call: '다칠 만한 것을 치워요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ well: '잘 지냄', low: '며칠인지 묻기', some: '며칠째 욺', long: '두 주째 욺', book: '진료 잡음', stay: '죽고 싶다고 함', call: '지금 위험함' }} off="적은 것은 이 기기에만 있어요." over="산모 마음" say={say} sub={sub} big={near} h={204}
      label={days ? `자주 운 날 ${v.n === null ? '안 셈' : `${v.n}일`}, 진료를 잡는 날 ${most}일` : `산모 곁에 돌보는 분이 ${near ? '붙어 있음' : '함께 있음'}`}
      pic={<>
        <Man x={60} y={190} k={near ? 'sel' : 'full'} /><Man x={near ? 96 : 140} y={190} k="body" />
        <D k="sheet" d="M30 20H170Q184 20 184 34V72Q184 86 170 86H92L74 106L72 86H30Q16 86 16 72V34Q16 20 30 20Z" />{s === 'well' ? <D k="go" w={7} d="M76 54L94 70L126 38" /> : <><Dot x={72} y={53} r={6} k="ink" /><Dot x={100} y={53} r={6} k="ink" /><Dot x={128} y={53} r={6} k="ink" /></>}
        {days ? <>{Array.from({ length: most }, (_, i) => <D key={i} k={i < n ? 'full' : 'soft'} dash={i >= n} d={box(214 + (i % 7) * 28, 56 + Math.floor(i / 7) * 34, 20, 24)} />)}<T x={308} y={28}>{v.n === null ? '안 셈' : `${v.n} / ${most}일`}</T></> : near ? <><D k={s === 'call' ? 'off' : 'sel'} w={6} d={phone(226, 34, 84, 148, 14)} /><T x={268} y={108}>{s === 'call' ? number : talk}</T><D k="sheet" d={phone(326, 126, 84, 46, 10)} /><Dot x={348} y={142} r={11} k="body" /><D k="body" d="M356 132Q396 128 400 146Q398 158 356 154Z" /></> : null}
      </>}>
      {s === 'ask' && <><Btn onClick={() => go({ step: 'well' })}>잘 지내신대요</Btn><Btn onClick={() => go({ step: 'low', n: null })}>자주 우신대요</Btn></>}
      {s === 'low' && <>{!long && <Reading name="우신 날" n={v.n} base={1} none="안 셈" min={1} max={most} step={1} unit="일" thumb={thumb} onSet={(x) => go({ n: x }, x >= most)} />}<Btn main off={v.n === null} onClick={() => go({ step: long ? 'book' : 'well' })}>{long ? '진료를 잡았어요' : '들어 드렸어요'}</Btn></>}
      {!near && <Btn onClick={() => go({ step: 'stay' })}>죽고 싶거나 해칠 것 같대요</Btn>}
      {s === 'stay' && <Btn main onClick={() => go({ step: 'call' })}>지금 다칠 것 같아요</Btn>}
      {s !== 'ask' && s !== 'low' && <Btn onClick={() => go(start)}>처음부터 보기</Btn>}
    </Page>
  );
}

import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, see } from './desk';
import type { P } from './desk';
import type { Box } from './crew';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './bakery.css';
import './gym.css';

/*
 * WSDS 1.46.0 헬스장 운영 8종.
 * 사람과 기구, 값은 지어낸 예시다. 물음, 횟수, 쉬는 날, 위약금, 흔들리는 폭, 무게, 날수는 센터가 정하고 앱이 넘긴다.
 * 몸을 평가하지 않고 병 이름을 말하지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const TODAY = '2026-12-28';
const DAY = 86400000;
const plus = (d: string, n: number) => new Date(Date.parse(d) + n * DAY).toISOString().slice(0, 10);
const gap = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
/** 2027-08-31 → 2027년 8월 31일 */
const full = (d: string) => { const [y, m, n] = d.split('-').map(Number); return `${y}년 ${m}월 ${n}일`; };
const short = (d: string) => { const [, m, n] = d.split('-').map(Number); return `${m}월 ${n}일`; };
/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const YES = ['네', '아니요'];

/* ── 운동 전 여쭙기 ── */

const ASKS = ['심장이나 혈압 때문에 병원에 다닌 적이 있나요?', '움직일 때 가슴이 아픈 적이 있나요?', '어지러워서 쓰러질 뻔한 적이 있나요?', '운동하면 더 아플 것 같은 곳이 있나요?'];
const NOW = '오늘 열이 나거나 몸이 안 좋은가요?';
const MEANWHILE = ['센터 둘러보기', '기구 쓰는 법 보기', '첫 수업 날 비워 두기'];

/** 다 답하기 전에는 결과를 말하지 않는다. 가르치는 사람에게는 의사께 여쭐지만 넘긴다. */
export function ExerciseScreen({ thumb = false, name = '정이든', asks = ASKS, today = NOW, meanwhile = MEANWHILE, last = '2025-12-20' }: P & { name?: string; asks?: string[]; today?: string; meanwhile?: string[]; /** 지난번에 답한 날 */ last?: string } = {}) {
  const all = [...asks, today];
  const [ans, setAns] = useState<string[]>(thumb ? all.map(() => YES[1]) : []);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const no = all.map(() => YES[1]); setAns(s === 'part' ? no.slice(0, 2) : s === 'clear' ? no : ['ask', 'done', 'failed'].includes(s) ? no.map((x, i) => (i === 3 ? YES[0] : x)) : s === 'unwell' ? no.map((x, i) => (i === all.length - 1 ? YES[0] : x)) : []); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const left = all.filter((_, i) => !ans[i]).length, sick = ans[all.length - 1] === YES[0], ask = asks.some((_, i) => ans[i] === YES[0]), old = demo.is('old') && left === all.length;
  const out = left ? '' : ask ? '의사께 먼저 여쭤봐요' : sick ? '나은 뒤에 시작해요' : '가볍게 시작해요';
  const say = done ? '선생님께 알렸어요' : out || (old ? '다시 여쭐 때가 됐어요' : left === all.length ? '몸에 대해 먼저 여쭤요' : `${left}가지 남았어요`);
  const sub = done ? `${out}. 몸이 달라지면 언제든 다시 답해 주세요` : out ? (ask ? `운동을 못 하는 게 아니에요. 물어보고 맞는 것부터 해요${sick ? '. 오늘은 쉬어요' : ''}` : sick ? '오늘은 쉬고, 나으면 다시 와 주세요' : '하다가 이상하면 바로 멈추고 말해 주세요') : old ? `지난번 답은 ${full(last)} 것이에요` : '무엇에 네라고 했는지는 선생님께 보이지 않아요';
  const go = () => { if (left) { setBad(true); setTimeout(() => form.current?.querySelector<HTMLElement>('fieldset[aria-describedby] button')?.focus()); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ part: '답하는 중', clear: '모두 아니요', ask: '네가 있음', unwell: '오늘 아픔', old: '다시 여쭐 때', done: '알림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, ${demo.is('old') ? '해마다 여쭙기' : '처음 오신 날'}`} title={say} sub={sub} />
        <Off demo={demo} text="답은 고를 수 있어요. 이어지면 알려요." />
        {out && ask && !done && !thumb && <section className="ai-box"><h4>그동안 할 수 있어요</h4><ul>{meanwhile.map((x) => <li key={x}>{x}</li>)}</ul></section>}
        {done ? <Kv rows={[['알린 것', ask ? '의사께 먼저 여쭙기로 함' : sick ? '오늘은 쉬기로 함' : '가볍게 시작하기로 함'], ['알리지 않은 것', '물음마다 고른 답']]} /> : <div ref={form} className="fw-asks">{all.slice(0, thumb ? 2 : 99).map((q, i) => <Chips key={q} legend={q} all={YES} on={[ans[i]]} onPick={(v) => { const n = [...ans]; n[i] = v; setAns(n); }} err={bad && !ans[i] && '네와 아니요 가운데 골라 주세요'} />)}</div>}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>알리지 못했어요. 답은 그대로 있어요</Line>}<Go send={send} demo={demo} label="선생님께 알리기" busy="알리는 중" again="다시 알리기" onGo={go} /></>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); setAns([]); setBad(false); send.reset(); see(title); }}>처음부터 다시 답하기</button>}
        <Hush thumb={thumb}>{done ? '' : out}</Hush>
      </div>
    </States>
  );
}

/* ── 수업 횟수 같이 적기 ── */

type Turn = 'wait' | 'late' | 'gym' | 'yes' | 'no';

/** 회원이 확인해야 빠진다. 아니라고 하면 빼지 않고, 시간이 지나도 저절로 빠지지 않는다. */
export function SessionCount({ thumb = false, coach = '김하늘', all = 20, used = 7, at = '12월 28일 월요일 저녁 7시', rule = '수업 4시간 전까지 취소', undone = '오늘 오후 5시' }: P & { coach?: string; all?: number; used?: number; at?: string; /** 약속한 취소 규칙 */ rule?: string; /** 취소한 때 */ undone?: string } = {}) {
  const [turn, setTurn] = useState<Turn>('wait');
  const [from, setFrom] = useState<Turn>('wait');
  const [pick, setPick] = useState<Turn>('yes');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setTurn(['yes', 'no', 'late', 'gym'].includes(s) ? (s as Turn) : 'wait'); setFrom(s === 'late' ? 'late' : 'wait'); setPick('yes'); send.reset(); });
  const send = useSend(demo, title);
  const spent = demo.is('few') ? all - 2 : used, left = all - spent - (turn === 'yes' ? 1 : 0), open = turn === 'wait' || turn === 'late';
  const say = turn === 'yes' ? `이제 ${left}번 남았어요` : turn === 'no' ? '빼지 않았어요' : turn === 'gym' ? '센터가 취소해서 빼지 않아요' : turn === 'late' ? '늦게 취소한 수업이에요' : '이 수업을 받으셨나요?';
  const sub = turn === 'yes' ? '두 사람이 함께 확인했어요' : turn === 'no' ? `센터에서 확인하고 알려 드려요. 그때까지 ${left}번 그대로예요` : turn === 'gym' ? `그대로 ${left}번 남았어요. 다른 날로 옮길 수 있어요` : turn === 'late' ? '어떻게 할지 골라 주세요. 고르기 전에는 빼지 않아요' : `${coach} 선생님이 적었어요. 맞다고 하시면 한 번 빼요`;
  const answer = (to: Turn) => { if (send.busy) return; setPick(to); setFrom(turn); send.go(() => { setTurn(to); send.reset(); }); };
  const dot = (i: number) => (i < spent ? 'used' : i === spent && turn === 'yes' ? 'used' : i === spent && open ? 'rest' : 'left');
  const rows = Math.ceil(all / 10);
  return (
    <States demo={demo} thumb={thumb} more={{ yes: '함께 확인함', no: '아니라고 함', late: '늦게 취소함', gym: '센터가 취소함', few: '얼마 안 남음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`개인 수업, ${at}`} title={say} sub={sub} />
        <Off demo={demo} text="남은 횟수는 볼 수 있어요. 확인은 이어지면 할 수 있어요." />
        <svg className="gy-pic" viewBox={`0 0 420 ${rows * 42}`} role="img" aria-label={`전체 ${all}번 가운데 ${left}번 남음`}>{Array.from({ length: all }, (_, i) => { const x = 20 + (i % 10) * 42, y = 20 + Math.floor(i / 10) * 42, k = dot(i); return <g key={i}><circle className={k} cx={x} cy={y} r="15" />{k === 'used' && <path className="tick" d={`M${x - 6} ${y}l4 5 8-9`} />}</g>; })}</svg>
        <ul className="gy-key"><li><i />쓴 것 {all - left}번</li><li><i data-k="left" />남은 것 {left}번</li>{open && <li><i data-k="rest" />확인을 기다려요</li>}</ul>
        {turn === 'late' && !thumb && <Kv rows={[['취소한 때', undone], ['약속한 규칙', rule]]} />}
        {send.failed && !thumb && <Line icon="error" warn>확인을 보내지 못했어요. 횟수는 빠지지 않았어요</Line>}
        {open && !thumb && <div className="gy-two">{([['yes', turn === 'late' ? '약속대로 빼기' : '맞아요'], ['no', turn === 'late' ? '사정을 말할래요' : '아니에요']] as [Turn, string][]).map(([k, t]) => <button key={k} className="wc-btn is-outline" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => answer(k)}>{send.busy && pick === k ? '보내는 중' : t}</button>)}</div>}
        {(turn === 'yes' || turn === 'no') && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('yes', 'no')) demo.back(); setTurn(from); see(title); }}>잘못 눌렀어요</button>}
      </div>
    </States>
  );
}

/* ── 쉬어 가기 ── */

const LENGTHS = [7, 14, 30, 60];

/** 쉬는 만큼 끝나는 날이 뒤로 간다. 까닭은 묻지 않고, 넘으면 넘은 날수를 쓴다. */
export function MembershipPause({ thumb = false, start = '2026-09-01', end = '2027-08-31', most = 45, lengths = LENGTHS }: P & { start?: string; end?: string; /** 남은 쉬는 날 */ most?: number; lengths?: number[] } = {}) {
  const [from, setFrom] = useState(plus(TODAY, 4));
  const [len, setLen] = useState(thumb ? 14 : 0);
  const [mode, setMode] = useState<'pick' | 'rest' | 'back'>('pick');
  const [bad, setBad] = useState('');
  const [asked, setAsked] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), date = useRef<Box>(null), size = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setFrom(s === 'rest' || s === 'back' ? '2026-12-20' : plus(TODAY, 4)); setLen(s === 'over' ? 60 : s === 'rest' ? 30 : s === 'back' ? 8 : ['pick', 'done', 'failed'].includes(s) ? 14 : 0); setMode(s === 'rest' ? 'rest' : s === 'back' ? 'back' : 'pick'); setBad(''); setAsked(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const over = len > most, to = plus(end, len), upto = plus(from || TODAY, len - 1), rest = mode === 'rest', back = mode === 'back';
  const say = back ? '다시 오신 걸 반겨요' : rest ? `${short(upto)}까지 쉬어요` : done ? '쉬기로 했어요' : over ? `${len - most}일이 넘어요` : len ? `끝나는 날이 ${short(to)}이 돼요` : '얼마나 쉬실까요?';
  const sub = back ? `${len}일 쉬었어요. 끝나는 날은 ${full(to)}이에요` : rest ? `끝나는 날은 ${full(to)}로 옮겨졌어요. 쉬는 동안 돈을 받지 않아요` : done ? `${short(from)}부터 ${short(upto)}까지예요. 일찍 돌아와도 괜찮아요` : over ? `${most}일까지 고를 수 있어요` : len ? `${full(end)}에서 ${len}일 뒤로 가요` : `쉴 수 있는 날이 ${most}일 남았어요`;
  const go = () => { if (!from || gap(TODAY, from) < 1) { setBad('from'); date.current?.focus(); return; } if (!len || over) { setBad('len'); size.current?.querySelector('button')?.focus(); return; } send.go(); };
  const whole = gap(start, to) + 1, X = (d: number) => 4 + (d / whole) * 412, a = X(gap(start, from || TODAY)), b = Math.max(X(gap(start, from || TODAY) + len), a + 14), t = X(gap(start, TODAY));
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '길이 고름', over: '너무 김', done: '쉬기로 함', rest: '쉬는 중', back: '일찍 돌아옴' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="회원권 쉬어 가기" title={say} sub={sub} />
        <Off demo={demo} text="끝나는 날은 미리 볼 수 있어요. 정하는 것은 이어지면 해요." />
        {mode === 'pick' && !done && !thumb && <div className="fw-asks"><Field label="쉬기 시작하는 날" type="date" at={date} value={from} onChange={(v) => { setFrom(v); setBad(''); }} err={bad === 'from' && '내일이나 그 뒤로 골라 주세요'} short /><Chips legend="쉬는 길이" area={size} all={lengths.map((x) => `${x}일`)} on={[`${len}일`]} onPick={(v) => { setLen(Number.parseInt(v, 10)); setBad(''); setAsked(false); }} err={bad === 'len' && `${most}일 안에서 골라 주세요`} /></div>}
        {over && !thumb && <><Line icon="info">아프거나 군대에 가는 것처럼 더 쉬어야 하면 센터에 여쭤보세요</Line>{asked ? <p role="status">센터에 물음을 남겼어요</p> : <button className="wc-btn is-outline tw-start" onClick={() => setAsked(true)}>더 쉴 수 있는지 여쭤보기</button>}</>}
        {len > 0 && !over && <><svg className="gy-pic" viewBox="0 0 420 92" role="img" aria-label={`${short(from || TODAY)}부터 ${len}일 쉬고 ${full(to)}에 끝나요`}><rect className="used" x="4" y="32" width={a - 4} height="30" /><rect className="left" x={b} y="32" width={416 - b} height="30" /><rect className="rest" x={a} y="26" width={b - a} height="42" rx="4" /><path className="tick" d={`M${t} 72v-46`} />{<text x={t} y="18" textAnchor="middle">오늘</text>}<text className="dim" x="4" y="88">{short(start)}</text><text x="416" y="88" textAnchor="end">{short(to)}</text></svg>
          <ul className="gy-key"><li><i />쉬기 전</li><li><i data-k="rest" />쉬는 때 {len}일</li><li><i data-k="left" />쉰 뒤</li></ul></>}
        {back && <Kv rows={[['쉰 날', `${len}일`], ['남은 쉬는 날', `${most - len}일`]]} />}
        {rest && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setLen(gap(from, TODAY)); setMode('back'); see(title); }}>오늘 돌아오기</button>}
        {mode === 'pick' && !done && !thumb && <>{send.failed && <Line icon="error" warn>정하지 못했어요. 회원권은 그대로예요</Line>}<Go send={send} demo={demo} label="이대로 쉬기" busy="정하는 중" again="다시 정하기" onGo={go} /></>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); send.reset(); see(title); }}>날 바꾸기</button>}
        <Hush thumb={thumb}>{len && mode === 'pick' && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 그만두고 돌려받기 ── */

export type Plan = { name: string; paid: number; all: number; used: number; unit: '일' | '번' };
const PLAN: Plan = { name: '1년 회원권', paid: 600000, all: 365, used: 119, unit: '일' };
const LESSONS: Plan = { name: '개인 수업 20번', paid: 1000000, all: 20, used: 7, unit: '번' };

/** 돌려받을 돈을 첫 화면에 보인다. 붙잡는 말과 까닭을 쓰는 칸을 두지 않는다. */
export function MembershipRefund({ thumb = false, plan = PLAN, lessons = LESSONS, cut = 0.1, by = '12월 31일 목요일' }: P & { plan?: Plan; lessons?: Plan; /** 위약금 비율 */ cut?: number; /** 돌려받는 날 */ by?: string } = {}) {
  const [step, setStep] = useState<'see' | 'sure'>('see');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep(s === 'sure' || s === 'failed' ? 'sure' : 'see'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const shut = demo.is('shut'), it = demo.is('count') ? lessons : demo.is('fresh') ? { ...plan, used: 0 } : plan;
  const spent = Math.floor((it.paid * it.used) / it.all), fee = Math.round(it.paid * cut), back = it.paid - spent + (shut ? fee : -fee);
  const say = done ? '그만두기를 신청했어요' : step === 'sure' ? '이대로 그만둘까요?' : `${comma(back)}원을 돌려받아요`;
  const sub = done ? `${by}까지 ${comma(back)}원이 들어와요` : step === 'sure' ? `신청하면 오늘부터 못 써요. ${comma(back)}원을 돌려받아요` : shut ? `센터가 문을 닫아서 위약금을 더해 드려요. ${by}까지 들어와요` : `오늘 신청하면 ${by}까지 들어와요`;
  const W = 412, top = shut ? it.paid + fee : it.paid, w = (n: number) => (n / top) * W;
  const parts: { k: string; n: number; t: string }[] = shut ? [{ k: 'used', n: spent, t: '쓴 만큼' }, { k: 'left', n: it.paid - spent, t: '남은 만큼' }, { k: 'plus', n: fee, t: '더해 드리는 돈' }] : [{ k: 'used', n: spent, t: '쓴 만큼' }, { k: 'fee', n: fee, t: '위약금' }, { k: 'left', n: back, t: '돌려받는 돈' }];
  const seen = parts.filter((p) => p.n > 0);
  return (
    <States demo={demo} thumb={thumb} more={{ count: '횟수로 산 것', fresh: '아직 시작 전', shut: '센터가 문을 닫음', sure: '한 번 더 묻기', done: '신청함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={it.name} title={say} sub={sub} />
        <Off demo={demo} text="셈은 볼 수 있어요. 신청은 이어지면 할 수 있어요." />
        <svg className="gy-pic" viewBox="0 0 420 44" role="img" aria-label={seen.map((p) => `${p.t} ${comma(p.n)}원`).join(', ')}>{seen.map((p, i) => <rect key={p.k} className={p.k} x={4 + seen.slice(0, i).reduce((s, q) => s + w(q.n), 0)} y="6" width={w(p.n) - (p.k === 'plus' ? 2 : 0)} height="32" />)}</svg>
        <ul className="gy-key">{seen.map((p) => <li key={p.k}><i data-k={p.k} />{p.t}</li>)}</ul>
        {!done && !thumb && <ol className="gy-sum">
          <li><span>낸 돈</span><b>{comma(it.paid)}원</b></li>
          <li><span>쓴 만큼 빼기<small>{it.used ? `${it.all}${it.unit} 가운데 ${it.used}${it.unit}` : '아직 쓰지 않았어요'}</small></span><b>{it.used ? `−${comma(spent)}원` : '0원'}</b></li>
          <li><span>{shut ? '위약금 더하기' : '위약금 빼기'}<small>낸 돈의 {Math.round(cut * 100)}%{shut && ', 센터가 드려요'}</small></span><b>{shut ? '+' : '−'}{comma(fee)}원</b></li>
          <li><span>돌려받는 돈</span><b>{comma(back)}원</b></li>
        </ol>}
        {done && <Kv rows={[['돌려받는 돈', `${comma(back)}원`], ['들어오는 날', `${by}까지`], ['받는 곳', '낸 카드로']]} />}
        {!thumb && !done && step === 'see' && <><button className="wc-btn is-filled tw-start" onClick={() => { setStep('sure'); see(title); }}>그만두기</button>{!shut && <p className="wc-muted">한동안만 못 오시면 쉬어 가기도 있어요</p>}</>}
        {!thumb && !done && step === 'sure' && <>{send.failed && <Line icon="error" warn>신청하지 못했어요. 회원권은 그대로예요</Line>}<div className="wc-row"><Go send={send} demo={demo} label="그만두기 신청" busy="신청하는 중" again="다시 신청하기" onGo={() => send.go()} /><button className="wc-btn is-outline" onClick={() => { if (demo.is('failed')) demo.back(); setStep('see'); send.reset(); see(title); }}>돌아가기</button></div></>}
      </div>
    </States>
  );
}

/* ── 기구 멈춤 표시 ── */

const FAULTS = ['줄이 해졌어요', '소리가 나요', '흔들려요', '화면이 안 켜져요'];
const HALT = [{ k: 'off', t: '무게 핀을 빼고 전원을 뽑았어요', n: '설명서에 쓴 차례대로 해요' }, { k: 'way', t: '사람이 못 쓰게 막았어요', n: '의자를 치우거나 띠를 둘러요' }];
const TRY = [{ k: 'move', t: '가볍게 열 번 움직여 봤어요', n: '가장 가벼운 무게로 해요' }, { k: 'calm', t: '소리와 흔들림이 없어요', n: '줄과 나사도 눈으로 봐요' }];
const INSTEAD = ['2층 4번 케이블 기구', '1층 덤벨 자리'];
const FIXED = ['아직 몰라요', '12월 30일 수요일'];

/** 멈추는 일을 다 해야 멈췄다고 쓴다. 고쳐도 사람이 써 본 뒤에 연다. 누가 망가뜨렸는지 묻지 않는다. */
export function MachineOut({ thumb = false, name = '케이블 기구', place = '2층 창가 3번', faults = FAULTS, halt = HALT, tries = TRY, instead = INSTEAD, days = FIXED }: P & { name?: string; place?: string; faults?: string[]; halt?: typeof HALT; tries?: typeof TRY; instead?: string[]; days?: string[] } = {}) {
  const [step, setStep] = useState<'tell' | 'stop' | 'test' | 'open'>(thumb ? 'stop' : 'tell');
  const [what, setWhat] = useState(thumb ? faults[0] : '');
  const [did, setDid] = useState<string[]>([]);
  const [use, setUse] = useState(instead[0]);
  const [day, setDay] = useState(days[0]);
  const [again, setAgain] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), pick = useRef<HTMLFieldSetElement>(null), todo = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setStep(['stop', 'date', 'still'].includes(s) ? 'stop' : s === 'test' ? 'test' : s === 'open' ? 'open' : 'tell'); setWhat(s === 'normal' || s === 'offline' ? '' : faults[0]); setDid(s === 'failed' ? halt.map((x) => x.k) : []); setUse(instead[0]); setDay(s === 'date' ? days[1] : days[0]); setAgain(s === 'still'); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const list = step === 'test' ? tries : halt;
  const say = step === 'open' ? '다시 쓸 수 있어요' : step === 'test' ? '열기 전에 써 봐요' : step === 'stop' ? (again ? '멈춘 채로 둬요' : '멈췄어요') : '어디가 이상한가요?';
  const sub = step === 'open' ? '표지를 떼고 막은 것을 치워 주세요' : step === 'test' ? '고쳤어도 사람이 써 본 뒤에 열어요' : step === 'stop' ? (again ? '고친 분께 아직 이상하다고 알렸어요' : '아래 표지를 앞에 붙여 주세요') : '먼저 멈추고 알려요';
  const miss = () => { if (did.length >= list.length) return false; setBad('did'); setTimeout(() => todo.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus()); return true; };
  const stop = () => { if (!what) { setBad('what'); pick.current?.querySelector('button')?.focus(); return; } if (miss()) return; send.go(() => { setStep('stop'); setDid([]); setAgain(false); send.reset(); }); };
  const to = (s: typeof step) => { setStep(s); setDid([]); setBad(''); see(title); };
  const checks = <div ref={todo} className="fw-asks">{list.map((x) => <Check key={x.k} on={did.includes(x.k)} onFlip={() => { setDid(flip(did, x.k)); setBad(''); }} title={x.t} note={bad === 'did' && !did.includes(x.k) ? <span className="cr-warn">하고 나서 눌러 주세요</span> : x.n} />)}</div>;
  return (
    <States demo={demo} thumb={thumb} more={{ stop: '멈춤', date: '고치는 날 정함', test: '써 보기', still: '아직 이상함', open: '다시 엶' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, ${place}`} title={say} sub={sub} />
        <Off demo={demo} text="끊겨도 기구부터 멈추고 표지를 붙여 주세요. 알림은 이어지면 가요." />
        {step === 'tell' && !thumb && <><Chips legend="이상한 곳" area={pick} all={faults} on={[what]} onPick={(v) => { setWhat(v); setBad(''); }} err={bad === 'what' && '하나 골라 주세요'} />{checks}{send.failed && <Line icon="error" warn>알리지 못했어요. 기구는 멈춘 채로 두고 말로 알려 주세요</Line>}<Go send={send} demo={keep(demo)} label="멈췄다고 알리기" busy="알리는 중" again="다시 알리기" onGo={stop} /></>}
        {step === 'stop' && <article className="gy-sign" aria-label="붙일 표지"><h4><Icon name="warning" size={30} />쓰지 마세요</h4><p><b>{what}</b></p><p>고치는 날: {day === days[0] ? '아직 몰라요. 정해지면 여기에 써요' : day}</p><p>대신 <b>{use}</b> 쓰기</p></article>}
        {step === 'stop' && !thumb && <><div className="fw-asks"><Chips legend="대신 쓸 기구" all={instead} on={[use]} onPick={setUse} /><Chips legend="고치는 날" all={days} on={[day]} onPick={setDay} /></div><button className="wc-btn is-outline tw-start" onClick={() => to('test')}>고쳤어요</button></>}
        {step === 'test' && !thumb && <>{checks}<div className="wc-row"><button className="wc-btn is-filled" onClick={() => { if (!miss()) to('open'); }}>다시 열기</button><button className="wc-btn is-outline" onClick={() => { setAgain(true); to('stop'); }}>아직 이상해요</button></div></>}
        {step === 'open' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('open')) demo.back(); setWhat(''); setDay(days[0]); setAgain(false); to('tell'); }}>또 이상해요</button>}
      </div>
    </States>
  );
}

/* ── 몸 재기 견주기 ── */

export type Meas = { name: string; unit: string; was: number; now: number; /** 다시 재도 흔들리는 폭 */ sway: number };
const MEAS: Meas[] = [{ name: '체지방', unit: '%', was: 24.8, now: 24.1, sway: 1.4 }, { name: '근육', unit: 'kg', was: 25.1, now: 25.4, sway: 0.8 }];

/** 폭 안이면 거의 같다고 쓴다. 좋다 나쁘다고 하지 않고, 숫자를 가릴 수 있다. */
export function BodyCompare({ thumb = false, name = '정이든', meas = MEAS, when = ['11월 30일 아침, 운동 전', '12월 28일 아침, 운동 전'], other = '12월 28일 저녁, 운동 뒤' }: P & { name?: string; meas?: Meas[]; /** 지난번과 이번에 잰 때 */ when?: string[]; other?: string } = {}) {
  const [hide, setHide] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setHide(s === 'hide'); send.reset(); });
  const send = useSend(demo, title), first = demo.is('first'), odd = demo.is('odd');
  const all = demo.is('diff') ? meas.map((m, i) => (i ? m : { ...m, now: Math.round((m.was - m.sway * 1.6) * 10) / 10 })) : meas;
  const far = all.filter((m) => Math.abs(m.now - m.was) > m.sway), d = (n: number) => n.toFixed(1);
  const say = send.done ? '회원께 보냈어요' : hide ? '숫자를 가렸어요' : first ? '처음 잰 날이에요' : odd ? '이번에는 견주지 않아요' : far.length ? `${far.map((m) => m.name).join(', ')} 숫자가 달라졌어요` : '지난번과 거의 같아요';
  const sub = send.done ? (hide ? '숫자는 가린 채로 갔어요' : '회원 앱에서 볼 수 있어요') : hide ? '보고 싶을 때 켜면 돼요' : first ? '다음에도 같은 때에 재면 견줄 수 있어요' : odd ? '재는 때가 달라서 숫자가 달라 보일 수 있어요' : far.length ? '다시 재도 흔들리는 폭보다 크게 달라요' : '다시 재도 흔들리는 폭 안이에요';
  return (
    <States demo={demo} thumb={thumb} more={{ diff: '달라짐', odd: '재는 때가 다름', first: '처음 잼', hide: '숫자 가림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name} 님, 몸 재기`} title={say} sub={sub} />
        <Off demo={demo} text="잰 것은 볼 수 있어요. 보내는 것은 이어지면 해요." />
        {!hide && <div className="gy-meas">{all.slice(0, thumb ? 1 : 9).map((m) => {
          const c = first ? m.now : m.was, X = (n: number) => 210 + Math.max(-1, Math.min(1, (n - c) / (m.sway * 2.4))) * 180, near = Math.abs(X(m.now) - 210) < 96;
          return <section key={m.name}><h4>{m.name}</h4>{first || odd ? <p>{first ? '' : `지난번 ${d(m.was)}${m.unit}, `}이번 <b>{d(m.now)}{m.unit}</b></p> : <>
            <svg className="gy-pic" viewBox="0 0 420 100" role="img" aria-label={`${m.name} 지난번 ${d(m.was)}${m.unit}, 이번 ${d(m.now)}${m.unit}, 흔들리는 폭 ${d(m.sway)}`}><path className="rail" d="M14 50H406" /><rect className="band" x={X(m.was - m.sway)} y="32" width={X(m.was + m.sway) - X(m.was - m.sway)} height="36" rx="6" /><circle className="was" cx="210" cy="50" r="10" /><circle className="now" cx={X(m.now)} cy="50" r="12" /><text className="dim" x={near ? 210 : 210} y="92" textAnchor="middle">지난번 {d(m.was)}{m.unit}</text><text x={Math.max(66, Math.min(354, X(m.now)))} y="22" textAnchor="middle">이번 {d(m.now)}{m.unit}</text></svg>
            {!thumb && <p className="wc-muted">옅은 칸은 다시 재도 흔들리는 폭이에요. 위아래로 {d(m.sway)}{m.unit === '%' ? '%p' : m.unit}</p>}</>}</section>;
        })}</div>}
        {!thumb && !hide && <Kv rows={first ? [['잰 때', when[1]]] : [['지난번 잰 때', when[0]], ['이번 잰 때', odd ? other : when[1]]]} />}
        {!thumb && <Check sw on={hide} onFlip={() => setHide(!hide)} title="숫자 가리기" note="회원이 보고 싶지 않으면 켜요. 다시 묻지 않아요" />}
        {!thumb && !send.done && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 잰 것은 남아 있어요</Line>}<Go send={send} demo={demo} label="회원께 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go()} /></>}
        <Hush thumb={thumb}>{hide ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 힘든 만큼 맞추기 ── */

const MORE = ['더 못 해요', '1~2번 더', '3~4번 더', '5번 넘게 더'];
const HURT = ['없어요', '관절이나 허리', '가슴, 또는 어지러움'];
const AFTER = [{ t: '조금 뻐근해요', go: false }, { t: '생각보다 많이 아파요', go: true }, { t: '오줌 색이 콜라처럼 짙어요', go: true }, { t: '힘이 없고 지쳐요', go: true }];

/** 힘든 것과 아픈 것을 따로 여쭙는다. 아프면 무게를 권하지 않고, 그만하기를 늘 둔다. */
export function EffortCheck({ thumb = false, move = '다리 밀기', kg = 40, step = 5, reps = 10, first = false }: P & { move?: string; kg?: number; /** 한 번에 바꾸는 무게 */ step?: number; reps?: number; /** 처음 온 날이면 올리지 않는다 */ first?: boolean } = {}) {
  const [now, setNow] = useState(kg);
  const [set, setSet] = useState(1);
  const [more, setMore] = useState(thumb ? MORE[1] : '');
  const [hurt, setHurt] = useState(thumb ? HURT[0] : '');
  const [mode, setMode] = useState<'set' | 'end' | 'next'>('set');
  const [felt, setFelt] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLFieldSetElement>(null), b = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setNow(kg); setSet(1); setMore(s === 'easy' || s === 'first' ? MORE[3] : s === 'hard' ? MORE[0] : ['right', 'failed'].includes(s) ? MORE[1] : ''); setHurt(['easy', 'first', 'hard', 'right', 'failed'].includes(s) ? HURT[0] : s === 'pain' ? HURT[1] : s === 'chest' ? HURT[2] : ''); setMode(s === 'end' ? 'end' : s === 'next' || s === 'doctor' ? 'next' : 'set'); setFelt(s === 'doctor' ? [AFTER[2].t] : []); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const day1 = first || demo.is('first'), i = MORE.indexOf(more), pain = hurt !== '' && hurt !== HURT[0], chest = hurt === HURT[2], ready = i >= 0 && hurt === HURT[0], next = i === 0 ? Math.max(now - step, step) : i === 3 && !day1 ? now + step : now, sick = AFTER.some((x) => x.go && felt.includes(x.t));
  const say = mode === 'next' ? (sick ? '기다리지 말고 병원에 가요' : felt.length ? '오늘은 쉬엄쉬엄해요' : '몸은 좀 어떠세요?') : mode === 'end' ? '오늘은 여기까지 해요' : chest ? '멈추고 바로 도움을 불러요' : pain ? '여기서 멈춰요' : !ready ? '몇 번 더 할 수 있었나요?' : next > now ? `${next}kg으로 올려 봐도 돼요` : next < now ? `${next}kg으로 낮춰요` : `${now}kg 그대로 해요`;
  const sub = mode === 'next' ? (sick ? '운동한 뒤 며칠 안에 생겼다고 꼭 말해 주세요' : felt.length ? '더 아파지면 바로 알려 주세요' : '어제 운동한 뒤에 생긴 것을 골라 주세요') : mode === 'end' ? '잘 말해 주셨어요. 내일 몸이 어떤지 여쭤볼게요' : chest ? '혼자 두지 말고 곁에 있어요' : pain ? '아픈 채로 더 하지 않아요. 다른 움직임은 선생님과 정해요' : !ready ? '바르게 할 수 있는 횟수로 답해 주세요' : i === 3 && day1 ? '처음 온 날은 남겨 두고 끝내요' : next > now ? '올릴지는 두 분이 정해요' : next < now ? '횟수를 줄여도 돼요' : '딱 맞게 힘들었어요';
  const go = () => { if (i < 0) { setBad('more'); a.current?.querySelector('button')?.focus(); return; } if (!hurt) { setBad('hurt'); b.current?.querySelector('button')?.focus(); return; } send.go(() => { setNow(next); setSet(set + 1); setMore(''); setHurt(''); send.reset(); }); };
  const quit = () => { if (demo.state !== 'normal') demo.back(); setMode('end'); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ right: '딱 맞음', easy: '쉬움', first: '처음 온 날', hard: '너무 힘듦', pain: '아픔', chest: '가슴이 아픔', end: '그만함', next: '다음 날', doctor: '병원에 갈 때' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={mode === 'next' ? '어제 수업 다음 날' : `${move} ${now}kg, ${reps}번씩, ${set}세트`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 여쭙고 적을 수 있어요. 이어지면 보내요." />
        {chest && mode === 'set' && !thumb && <a className="wc-btn is-filled tw-start" href="tel:119">119에 전화하기</a>}
        {mode === 'set' && <div className="fw-asks"><Chips legend="더 할 수 있었던 횟수" area={a} all={MORE} on={[more]} onPick={(v) => { setMore(v); setBad(''); }} err={bad === 'more' && '하나 골라 주세요'} />{!thumb && <Chips legend="아픈 곳" area={b} all={HURT} on={[hurt]} onPick={(v) => { setHurt(v); setBad(''); }} err={bad === 'hurt' && '아픈 곳도 여쭤봐 주세요'} />}</div>}
        {mode === 'end' && <section className="ai-box"><h4>며칠 안에 이러면 바로 병원에 가요</h4><ul>{AFTER.filter((x) => x.go).map((x) => <li key={x.t}>{x.t}</li>)}</ul></section>}
        {mode === 'next' && !thumb && <Chips legend="어제 운동한 뒤" all={AFTER.map((x) => x.t)} on={felt} onPick={(v) => setFelt(flip(felt, v))} />}
        {mode === 'set' && !thumb && <>{send.failed && <Line icon="error" warn>적지 못했어요. 다음 세트는 그대로 해도 돼요</Line>}<div className="gy-two">{!pain && <Go send={send} demo={keep(demo)} label="다음 세트로" busy="적는 중" again="다시 적기" onGo={go} />}<button className="wc-btn is-outline" onClick={quit}>{pain ? '오늘은 끝내기' : '그만할래요'}</button></div></>}
        {mode === 'end' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('end')) demo.back(); setMode('set'); setMore(''); setHurt(''); see(title); }}>다시 이어서 하기</button>}
        <Hush thumb={thumb}>{(mode === 'set' && (ready || pain)) || (mode === 'next' && felt.length) ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 사물함 비우기 ── */

export type Locker = { no: number; who: string; end: string; /** 알린 날과 방법 */ told: string[]; /** 이날부터 열 수 있다 */ from?: string };
const LOCKERS: Locker[] = [{ no: 27, who: '오민재', end: '2026-12-01', told: ['12월 2일 문자', '12월 13일 전화'], from: '2026-12-27' }, { no: 41, who: '윤서아', end: '2026-12-22', told: [] }, { no: 8, who: '한지우', end: '2026-12-15', told: ['12월 20일 문자'], from: '2027-01-03' }];
const CREW = ['김하늘', '이도윤', '박서연'];
const FOUND = ['운동화', '수건', '씻는 물건', '지갑이나 신분증', '약'];

/** 먼저 알리고 약속한 날이 지나야 둘이 연다. 맡아 둔 끝 날이 되어도 저절로 버리지 않는다. */
export function LockerClear({ thumb = false, lockers = LOCKERS, crew = CREW, found = FOUND, wait = 14, hold = 90 }: P & { lockers?: Locker[]; crew?: string[]; found?: string[]; /** 알린 뒤 기다리는 날 */ wait?: number; /** 맡아 두는 날 */ hold?: number } = {}) {
  const [all, setAll] = useState(lockers);
  const [gone, setGone] = useState<{ l: Locker; at: number } | null>(null);
  const [it, setIt] = useState<Locker | null>(null);
  const [step, setStep] = useState<'list' | 'open' | 'kept' | 'back'>('list');
  const [two, setTwo] = useState<string[]>([]);
  const [got, setGot] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), who = useRef<HTMLFieldSetElement>(null), what = useRef<HTMLFieldSetElement>(null), undo = useRef<HTMLButtonElement>(null);
  const tell = (l: Locker) => ({ ...l, told: [...l.told, `${short(TODAY)} 문자`], from: l.from ?? plus(TODAY, wait) });
  const demo = useDemoState((s) => { setAll(s === 'empty' ? [] : s === 'told' ? lockers.map((l) => (l.told.length ? l : tell(l))) : lockers); setGone(null); const on = ['open', 'failed', 'kept', 'back'].includes(s); setIt(on ? lockers[0] : null); setStep(s === 'failed' ? 'open' : on ? (s as 'open' | 'kept' | 'back') : 'list'); setTwo(on && s !== 'open' ? crew.slice(0, 2) : []); setGot(on && s !== 'open' ? [found[0], found[3]] : []); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const late = (l: Locker) => gap(l.end, TODAY), can = (l: Locker) => !!l.from && gap(l.from, TODAY) >= 0, until = plus(TODAY, hold), dear = got.some((x) => found.slice(3).includes(x));
  const ready = all.filter(can).length;
  const say = step === 'back' ? '돌려드렸어요' : step === 'kept' ? `${it?.no}번 물건을 맡아 뒀어요` : step === 'open' ? '둘이 함께 열어요' : !all.length ? '기간이 지난 사물함이 없어요' : ready ? `${ready}칸을 열 수 있어요` : '먼저 알리고 기다려요';
  const sub = step === 'back' ? '맡아 둔 것을 모두 드렸어요' : step === 'kept' ? `${full(until)}까지 맡아요. 그 뒤에도 저절로 버리지 않아요` : step === 'open' ? `${it?.no}번, ${it?.told.join(', ')}로 알렸어요` : !all.length ? '지나면 여기에 모여요' : `알리고 ${wait}일이 지나야 열 수 있어요`;
  const save = () => { if (two.length !== 2) { setBad('two'); who.current?.querySelector('button')?.focus(); return; } if (!got.length) { setBad('got'); what.current?.querySelector('button')?.focus(); return; } send.go(() => { setStep('kept'); setAll(all.filter((l) => l.no !== it?.no)); send.reset(); }); };
  const list = () => { if (demo.state !== 'normal') { demo.back(); if (it) setAll(all.filter((l) => l.no !== it.no)); } setStep('list'); setIt(null); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ told: '모두 알림', open: '둘이 열기', kept: '맡아 둠', back: '돌려줌' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="기간이 지난 사물함" title={say} sub={sub} />
        <Off demo={demo} text="적는 것은 그대로 할 수 있어요. 문자는 이어지면 가요." />
        {gone && step === 'list' && !thumb && <Undo at={undo} text={`${gone.l.no}번은 더 쓰기로 했어요`} onBack={() => { const n = [...all]; n.splice(gone.at, 0, gone.l); setAll(n); setGone(null); see(title); }} />}
        {step === 'list' && all.length > 0 && <ul className="by-rows">{all.slice(0, thumb ? 2 : 99).map((l) => <li key={l.no}><span className="ai-grow"><b>{l.no}번, {l.who} 님</b><span>{late(l)}일 지났어요</span><small className="wc-muted">{l.told.length ? `알림: ${l.told.join(', ')}` : '아직 알리지 않았어요'}</small>{l.from && !can(l) && <small className="wc-muted">{short(l.from)}부터 열 수 있어요</small>}</span>{!thumb && <span className="wc-row">{can(l) ? <button className="wc-btn is-filled" aria-label={`${l.no}번 둘이 열기`} onClick={() => { setIt(l); setTwo([]); setGot([]); setBad(''); setGone(null); setStep('open'); see(title); }}>둘이 열기</button> : !l.told.length && <button className="wc-btn is-filled" aria-label={`${l.no}번 알리기`} onClick={() => { setAll(all.map((x) => (x === l ? tell(x) : x))); see(title); }}>알리기</button>}<button className="wc-btn is-outline" aria-label={`${l.no}번 더 쓰기로 함`} onClick={() => { setGone({ l, at: all.indexOf(l) }); setAll(all.filter((x) => x !== l)); see(undo); }}>더 쓰기로 함</button></span>}</li>)}</ul>}
        {step === 'open' && !thumb && <><div className="fw-asks"><Chips legend="여는 두 사람" area={who} all={crew} on={two} onPick={(v) => { setTwo(two.includes(v) ? flip(two, v) : [...two, v].slice(-2)); setBad(''); }} err={bad === 'two' && '두 사람을 골라 주세요'} /><Chips legend="나온 물건" area={what} all={found} on={got} onPick={(v) => { setGot(flip(got, v)); setBad(''); }} err={bad === 'got' && '본 것을 하나는 골라 주세요'} /></div>{dear && <Line icon="info">지갑, 신분증, 약은 따로 두고 오늘 다시 알려요</Line>}{send.failed && <Line icon="error" warn>적지 못했어요. 물건은 봉투에 그대로 두세요</Line>}<div className="wc-row"><Go send={send} demo={keep(demo)} label="봉투에 담고 적기" busy="적는 중" again="다시 적기" onGo={save} /><button className="wc-btn is-outline" onClick={() => { if (demo.state !== 'normal') demo.back(); setStep('list'); setIt(null); see(title); }}>아직 안 열기</button></div></>}
        {(step === 'kept' || step === 'back') && <Kv rows={[['연 사람', two.join(', ')], ['나온 물건', got.join(', ')], [step === 'kept' ? '봉투' : '돌려준 날', step === 'kept' ? `${it?.no}번 이름표` : short(TODAY)]]} />}
        {step === 'kept' && !thumb && <>{dear && <Line icon="info">지갑, 신분증, 약은 따로 뒀어요. 오늘 다시 알려 주세요</Line>}<div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setStep('back'); see(title); }}>돌려드렸어요</button><button className="wc-btn is-outline" onClick={list}>목록 보기</button></div></>}
        {step === 'back' && !thumb && <button className="wc-btn is-outline tw-start" onClick={list}>목록 보기</button>}
      </div>
    </States>
  );
}

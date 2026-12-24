import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Notice, States, useDemoState } from './States';
import { Mark } from './People';
import './common.css';
import './study.css';
import './ops.css';

/*
 * WSDS 1.11.0 재고·창고 8종.
 * 물건·회사·번호는 모두 지어낸 예시다. 카메라나 서버를 쓰지 않는다.
 */
type P = { thumb?: boolean };

/** 수를 하나씩 바꾸는 칸. 쓰는 동안에는 비워 둘 수 있고, 칸을 나갈 때 값을 정한다. */
export function Count({ label, value, onSet, min = 0, max = 999, unit = '', decimal = false }: { label: string; value: number; onSet: (n: number) => void; min?: number; max?: number; unit?: string; /** 22.5처럼 소수를 받는다. */ decimal?: boolean }) {
  const [draft, setDraft] = useState<string | null>(null);
  const box = useRef<HTMLSpanElement>(null);
  const put = (n: number) => onSet(Math.max(min, Math.min(max, n)));
  /** 끝에 닿아 버튼이 꺼지면 반대쪽 버튼으로 초점을 옮긴다. */
  const step = (n: number) => { setDraft(null); put(n); if (n <= min || n >= max) box.current?.querySelectorAll('button')[n <= min ? 1 : 0].focus(); };
  const keep = () => { if (draft !== null) { if (draft && Number(draft) !== value) put(Number(draft)); setDraft(null); } };
  return (
    <span className="op-count" role="group" aria-label={label} ref={box}>
      <button aria-label={`${label} 빼기`} disabled={value <= min} onClick={() => step(value - 1)}><Icon name="remove" size={20} /></button>
      <input inputMode={decimal ? 'decimal' : 'numeric'} aria-label={`${label}${unit && `, 단위 ${unit}`}`} value={draft ?? value} onChange={(e) => { const s = decimal ? e.target.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1') : e.target.value.replace(/\D/g, ''); setDraft(s); if (s && Number(s) >= min && Number(s) <= max) put(Number(s)); }} onBlur={keep} onKeyDown={(e) => e.key === 'Enter' && keep()} />
      <button aria-label={`${label} 더하기`} disabled={value >= max} onClick={() => step(value + 1)}><Icon name="add" size={20} /></button>
    </span>
  );
}

/* ── 재고 현황 ── */

const GOODS = [
  { id: 'pen', name: '검은 펜', code: 'P-201', have: 14, held: 14, base: 30, unit: '자루', come: '', day: 5 },
  { id: 'note', name: '줄 공책', code: 'N-104', have: 20, held: 8, base: 40, unit: '권', come: '내일 100권 들어와요', day: 4 },
  { id: 'tape', name: '투명 테이프', code: 'T-030', have: 86, held: 6, base: 20, unit: '개', come: '', day: 2 },
];

/** 하루에 나가는 수로 며칠 남았는지 어림한다. */
const last = (g: { free: number; day: number }) => (g.free ? `${Math.floor(g.free / g.day)}일쯤 버텨요` : '지금 팔 것이 없어요');

/** 큰 숫자는 쓸 수 있는 수다. 모자란 물건이 먼저 온다. */
export function StockList({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [low, setLow] = useState(false);
  const [ask, setAsk] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const all = GOODS.map((g) => ({ ...g, have: demo.is('over') && g.id === 'tape' ? 400 : g.have })).map((g) => ({ ...g, free: g.have - g.held })).sort((a, b) => a.free / a.base - b.free / b.base);
  const few = all.filter((g) => g.free < g.base);
  const rows = low ? few : all;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="재고" title="매장 재고" />, error: <LoadError what="재고를" heading="매장 재고" retry={demo.back} /> }} more={{ over: '너무 많음', stale: '오래된 값' }}>
      <div className="wc ai">
        <AiHead title="매장 재고" sub={`${demo.is('stale') ? '오전 9시' : '오후 2시'} 기준 · 쓸 수 있는 수를 보여요`}><button className="ai-chip" aria-pressed={low} onClick={() => { setLow(!low); setSay(low ? '모두 보여요.' : `모자란 물건 ${few.length}개만 보여요.`); }}>모자란 것만</button></AiHead>
        {demo.is('stale') && <Notice kind="info" title="5시간 전의 수예요" text="그 사이에 팔린 것은 빠지지 않았어요. 급하면 직접 세어 주세요." action="지금 수로 바꾸기" onAction={() => { demo.back(); setSay('오후 2시 기준으로 바꿨어요.'); }} />}
        <ul className="ai-list op-stock">{rows.map((g) => {
          const s = g.free === 0 ? 'bad' : g.free < g.base ? 'warn' : 'ok';
          const much = g.free > g.base * 10;
          return <li key={g.id}><span className="ai-grow"><b>{g.name}</b><small>{g.code} · 있는 수 {g.have} − 잡아 둔 수 {g.held}</small><small>{last(g)} · {g.base}{g.unit}보다 적으면 다시 시켜요</small>{(g.come || ask.includes(g.id)) && <small>{ask.includes(g.id) ? '발주서에 담았어요' : g.come}</small>}</span>
            <Mark state={much ? 'warn' : s} icon={s === 'ok' && !much ? 'check' : 'warning'}>{much ? '너무 많음' : s === 'bad' ? '없음' : s === 'warn' ? '모자람' : '넉넉함'}</Mark>
            <strong className="op-num">{g.free}<small>{g.unit}</small></strong>
            {s !== 'ok' && !g.come && !ask.includes(g.id) && <button className="wc-btn is-outline" aria-label={`${g.name} 시키기`} onClick={() => { setAsk([...ask, g.id]); setSay(`${josa(g.name, '을/를')} 발주서에 담았어요.`); }}>시키기</button>}</li>;
        })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 입출고 기록 ── */

const MOVES = [
  { id: 1, day: '12월 23일', why: '판매', doc: '주문 881번', n: -3, left: 20 },
  { id: 2, day: '12월 23일', why: '옮김', doc: '창고 → 매장', n: 15, left: 23 },
  { id: 3, day: '12월 22일', why: '바로잡기', doc: '실사에서 2권 적었어요', n: -2, left: 8 },
  { id: 4, day: '12월 22일', why: '입고', doc: '발주 12번', n: 10, left: 10 },
];

/** 줄마다 남은 수를 쓴다. 기록은 지우지 않고 바로잡는 줄을 더한다. */
export function StockMovement({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [why, setWhy] = useState('모두');
  const [add, setAdd] = useState(false);
  const [n, setN] = useState(1);
  const [cause, setCause] = useState('');
  const [fixed, setFixed] = useState<(typeof MOVES)[number] | null>(null);
  const base = MOVES.map((m) => (demo.is('unknown') && m.id === 3 ? { ...m, why: '까닭 모름', doc: '적은 사람이 까닭을 쓰지 않았어요' } : m));
  const all = fixed ? [fixed, ...base] : base;
  const rows = all.filter((m) => why === '모두' || m.why === why);
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="기록" title="줄 공책" />, error: <LoadError what="기록을" heading="줄 공책" retry={demo.back} /> }} more={{ unknown: '까닭을 모름' }}>
      <div className="wc ai">
        <AiHead title="줄 공책" sub={`N-104 · 매장에 ${all[0].left}권 있어요`} />
        <div className="ai-ways" role="group" aria-label="까닭으로 거르기">{['모두', ...new Set(all.map((m) => m.why))].map((w) => <button key={w} className="ai-chip" aria-pressed={why === w} onClick={() => setWhy(w)}>{w}</button>)}</div>
        {[...new Set(rows.map((r) => r.day))].map((d, i) => <section key={d} aria-labelledby={`${id}${i}`}><h4 id={`${id}${i}`}>{d}</h4><ul className="ai-list">{rows.filter((r) => r.day === d).map((r) => <li key={r.id}><span className="ai-grow"><b>{r.why}</b><small>{r.doc} · 김하늘</small></span><span className="st-sum"><b className={r.n > 0 ? 'sv-good' : undefined}><span className="wc-visually-hidden">{r.n > 0 ? '들어옴 ' : '나감 '}</span>{r.n > 0 ? '+' : '−'}{Math.abs(r.n)}권</b><small>남은 수 {r.left}권</small></span></li>)}</ul></section>)}
        {!fixed && (add
          ? <section className="ai-box"><h4>몇 권을 뺄까요?</h4><Count label="뺄 수" unit="권" value={n} min={1} max={MOVES[0].left} onSet={setN} /><fieldset className="sv-picks"><legend>까닭</legend>{['망가졌어요', '잃어버렸어요', '잘못 셌어요'].map((w) => <Pick key={w} name={`${id}w`} on={cause === w} onPick={() => setCause(w)} title={w} />)}</fieldset><p>앞의 기록은 그대로 남아요.</p><div className="wc-row"><button className="wc-btn is-filled" disabled={!cause} onClick={() => { setFixed({ id: 5, day: '12월 23일', why: '바로잡기', doc: cause, n: -n, left: MOVES[0].left - n }); setAdd(false); setWhy('모두'); }}>{n}권 빼기</button><button className="wc-btn is-text" onClick={() => setAdd(false)}>그만두기</button></div></section>
          : <button className="wc-btn is-outline" onClick={() => setAdd(true)}>수 바로잡기</button>)}
        <Say thumb={thumb}>{fixed ? `바로잡는 줄을 더했어요. ${fixed.left}권 남았어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 입고 검수 ── */

const ORDER = [{ id: 'note', name: '줄 공책', code: '88001', want: 10, got: 9 }, { id: 'pen', name: '검은 펜', code: '88002', want: 5, got: 5 }, { id: 'tape', name: '투명 테이프', code: '88003', want: 6, got: 4 }];

/** 시킨 수와 온 수를 나란히 본다. 다르면 까닭을 골라야 끝낸다. */
export function GoodsReceipt({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setEnd(s === 'partial'); if (s === 'partial') { setGot(Object.fromEntries(ORDER.map((o) => [o.id, o.got]))); setWhy({ note: '나중에 와요', tape: '나머지는 안 받아요' }); setSay(''); } });
  const [got, setGot] = useState<Record<string, number>>(Object.fromEntries(ORDER.map((o) => [o.id, o.got])));
  const [why, setWhy] = useState<Record<string, string>>({});
  const [code, setCode] = useState('');
  const [last, setLast] = useState('');
  const [end, setEnd] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const set = (o: (typeof ORDER)[number], n: number) => { setGot({ ...got, [o.id]: n }); setWhy({ ...why, [o.id]: '' }); setSay(`${o.name} ${n}개, 시킨 수 ${o.want}개`); };
  const read = (c: string) => { const o = ORDER.find((x) => x.code === c.trim()); if (o) { set(o, got[o.id] + 1); setLast(o.id); } else setSay(`${c || '빈 번호'}: 이 발주에 없는 번호예요.`); setCode(''); };
  /** 잘못 센 것은 까닭이 아니다. 수를 고쳐야 끝난다. */
  const open = ORDER.filter((o) => got[o.id] !== o.want && (!why[o.id] || why[o.id] === '잘못 셌어요'));
  const rows = [...ORDER].sort((a, b) => Number(b.id === last) - Number(a.id === last));
  const later = ORDER.filter((o) => why[o.id] === '나중에 와요' && got[o.id] < o.want);
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ partial: '일부만 받음' }}>
      <div className="wc ai">
        <AiHead title="발주 12번 받기" sub="새벽 문구 · 3가지" />
        {!end && <form className="ai-field" onSubmit={(e) => { e.preventDefault(); read(code); }}><label htmlFor={`${id}c`}>바코드 번호 (예: 88001)</label><div className="ai-line-form"><input id={`${id}c`} className="wc-input" inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value)} /><button className="wc-btn is-outline">하나 세기</button></div></form>}
        <ul className="op-cards">{rows.map((o) => { const n = got[o.id]; const gap = n - o.want; return (
          <li key={o.id} id={id + o.id} className="ai-answer" data-now={last === o.id || undefined}>
            <div className="ai-head"><div><b>{o.name}</b><small>시킨 수 {o.want}개</small></div>{gap === 0 ? <Mark state="ok" icon="check">맞음</Mark> : <Mark state={gap > 0 ? 'bad' : 'warn'} icon="warning">{gap > 0 ? `${gap}개 많음` : `${-gap}개 모자람`}</Mark>}{!end && <Count label={`${o.name} 온 수`} value={n} onSet={(v) => set(o, v)} />}{end && <strong>{n}개</strong>}</div>
            {gap !== 0 && !end && <div className="ai-ways" role="group" aria-label={`${o.name} 수가 다른 까닭`}>{(gap > 0 ? ['더 왔어요', '잘못 셌어요'] : ['나중에 와요', '망가져서 뺐어요', '나머지는 안 받아요']).map((w) => <button key={w} className="ai-chip" aria-pressed={why[o.id] === w} onClick={() => { setWhy({ ...why, [o.id]: w }); if (w === '잘못 셌어요') { setSay(`${josa(o.name, '을/를')} 다시 세고 수를 고쳐 주세요.`); document.querySelector<HTMLInputElement>(`[id="${id}${o.id}"] input`)?.focus(); } }}>{w}</button>)}</div>}
            {gap !== 0 && end && <small>{why[o.id]}</small>}
          </li>); })}</ul>
        {end && <section className="ai-box"><h4>{later.length ? '일부만 받았어요' : '모두 받았어요'}</h4><p>{later.length ? `${later.map((o) => `${o.name} ${o.want - got[o.id]}개`).join(', ')}를 기다려요. 오면 이 발주를 다시 열어 주세요.` : '이 발주는 닫혔어요.'}</p></section>}
        {!end && <button className="wc-btn is-filled" aria-disabled={open.length > 0 || undefined} onClick={() => { if (open.length) setSay(`${open.some((o) => why[o.id]) ? '수를 고치거나 까닭을 다시 골라 주세요' : '까닭을 골라 주세요'}: ${open.map((o) => o.name).join(', ')}`); else { setEnd(true); setLast(''); setSay('받기를 끝냈어요. 재고에 더했어요.'); } }}>받기 끝내기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 꺼낼 물건 ── */

const PICKS = [{ at: '1통로 2칸', name: '검은 펜', n: 5, unit: '자루', code: '12' }, { at: '2통로 3칸', name: '줄 공책', n: 12, unit: '권', code: '23' }, { at: '4통로 1칸', name: '투명 테이프', n: 2, unit: '개', code: '41' }];

/** 갈 자리를 가장 크게 쓴다. 모자라면 있는 만큼 꺼내고 넘어간다. */
export function PickList({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [got, setGot] = useState<number[]>([]);
  const [short, setShort] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const at = got.length;
  const p = PICKS[at];
  const id = useId();
  const [code, setCode] = useState('');
  const [bad, setBad] = useState('');
  const [why, setWhy] = useState('');
  /** 자리에 적힌 번호가 맞아야 꺼낸 것으로 넘어간다. */
  const here = (go: () => void) => { if (code.trim() !== p.code) { setBad(code.trim() ? `${josa(p.at, '이/가')} 아니에요. 자리에 적힌 번호를 다시 봐 주세요.` : '자리에 적힌 번호를 써 주세요.'); document.getElementById(id)?.focus(); } else go(); };
  const next = (n: number) => { setGot([...got, n]); setShort(null); setCode(''); setBad(''); setWhy(''); setSay(at === 2 ? '모두 모았어요.' : `${PICKS.length - at - 1}줄 남았어요.`); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ swap: '다른 물건으로 바뀜', late: '나갈 때가 지남' }}>
      <div className="wc ai">
        <AiHead title="주문 881번" sub={demo.is('late') ? '오후 4시에 나갔어야 해요 · 지금 오후 4시 20분' : '오후 4시에 나가요'} />
        {demo.is('late') && at < 3 && <Notice kind="info" title="나갈 때가 20분 지났어요" text="다음 차는 오후 6시에 나가요. 그때까지 모으면 내일 도착해요." />}
        {demo.is('swap') && at < 2 && <Notice kind="info" title="줄 공책이 모눈 공책으로 바뀌었어요" text="손님이 오후 1시에 좋다고 했어요. 값은 그대로예요." />}
        {p ? <section className="ai-answer op-pick">
          <small>{at + 1}번째 자리 · 3곳 가운데</small>
          <h3 ref={title} tabIndex={-1}>{p.at}</h3>
          <p><b>{demo.is('swap') && at === 1 ? '모눈 공책' : p.name}</b> <strong>{p.n}{p.unit}</strong></p>
          <div className="ai-field"><label htmlFor={id}>자리에 적힌 번호 (예: {p.code})</label><input id={id} className="wc-input st-big" inputMode="numeric" value={code} aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setCode(e.target.value); setBad(''); }} /><span id={`${id}e`} className="wc-error" role="alert">{bad}</span></div>
          {short === null
            ? <><button className="wc-btn is-filled op-big" onClick={() => here(() => next(p.n))}>{p.n}{p.unit} 꺼냈어요</button><button className="wc-btn is-outline" onClick={() => setShort(p.n - 1)}>모자라요</button></>
            : <><Count label={`꺼낸 ${p.name}`} value={short} max={p.n - 1} onSet={setShort} unit={p.unit} /><div className="ai-ways" role="group" aria-label="모자란 까닭">{['자리에 없어요', '망가졌어요'].map((w) => <button key={w} className="ai-chip" aria-pressed={why === w} onClick={() => setWhy(w)}>{w}</button>)}</div><button className="wc-btn is-filled op-big" onClick={() => (why ? here(() => next(short)) : setSay('모자란 까닭을 골라 주세요.'))}>{short}{p.unit}만 꺼내고 다음</button><button className="wc-btn is-text" onClick={() => { setShort(null); setWhy(''); }}>다시 찾아보기</button></>}
        </section> : <section className="ai-box"><h3 ref={title} tabIndex={-1}>모두 모았어요</h3><p>{got.some((n, i) => n < PICKS[i].n) ? '모자란 물건이 있어요. 포장하는 곳에 알렸어요.' : '포장하는 곳으로 가져가 주세요.'}</p></section>}
        <ol className="ai-list">{PICKS.map((x, i) => <li key={x.at} aria-current={i === at ? 'step' : undefined}><span className="ai-grow"><b>{x.at}</b><small>{demo.is('swap') && i === 1 ? <><s>{x.name}</s> → 모눈 공책</> : x.name} {x.n}{x.unit}</small></span>{i < at && <Mark state={got[i] < x.n ? 'warn' : 'ok'} icon={got[i] < x.n ? 'warning' : 'check'}>{`${got[i]}${x.unit} 꺼냄`}</Mark>}</li>)}</ol>
        {at > 0 && <button className="wc-btn is-text" onClick={() => { setGot(got.slice(0, -1)); setShort(null); setSay('앞 자리로 돌아왔어요.'); }}>방금 것 되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 재고 실사 ── */

const COUNTS = [{ id: 'note', name: '줄 공책', book: 20, unit: '권', cost: 1200 }, { id: 'pen', name: '검은 펜', book: 14, unit: '자루', cost: 500 }, { id: 'tape', name: '투명 테이프', book: 6, unit: '개', cost: 900 }];

/** 세는 동안 기록된 수를 보이지 않는다. 빈칸과 0개는 다르다. */
export function StockCount({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [n, setN] = useState<Record<string, string>>(thumb ? { note: '18', pen: '14' } : {});
  const [step, setStep] = useState<'count' | 'check' | 'sent'>('count');
  const [bad, setBad] = useState(false);
  const [why, setWhy] = useState<Record<string, string>>({});
  const id = useId();
  const [say, setSay] = useState('');
  /** 견주기 시작할 때 달랐던 줄. 고치는 동안 줄이 사라지지 않게 붙잡아 둔다. */
  const [held, setHeld] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const book = (c: (typeof COUNTS)[number]) => (demo.is('moved') && c.id === 'note' ? c.book - 2 : c.book);
  const diff = COUNTS.filter((c) => Number(n[c.id]) !== book(c));
  const blank = COUNTS.find((c) => !n[c.id]);
  const move = (s: typeof step) => { if (s === 'check') setHeld(diff.map((c) => c.id)); setStep(s); setSay(''); setTimeout(() => title.current?.focus()); };
  const money = diff.reduce((a, c) => a + (Number(n[c.id] || 0) - book(c)) * c.cost, 0);
  const field = (c: (typeof COUNTS)[number], note: string) => <div key={c.id} className="ai-field"><label htmlFor={id + c.id}>{c.name} ({c.unit})</label><input id={id + c.id} className="wc-input st-big" inputMode="numeric" value={n[c.id] ?? ''} aria-invalid={(bad && !n[c.id]) || undefined} aria-describedby={`${id}${c.id}n`} onChange={(e) => { setN({ ...n, [c.id]: e.target.value.replace(/\D/g, '').slice(0, 4) }); setSay(demo.is('offline') ? '이 기기에 저장했어요.' : '저장했어요. 나갔다 와도 이어서 셀 수 있어요.'); }} /><span id={`${id}${c.id}n`} className={bad && !n[c.id] ? 'wc-error' : 'wc-muted'}>{bad && !n[c.id] ? '아직 안 셌어요. 하나도 없으면 0을 써 주세요.' : note}</span></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }} more={{ moved: '세는 동안 바뀜' }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>{step === 'count' ? '2통로 3칸 세기' : step === 'check' ? (diff.length ? `${diff.length}가지가 기록과 달라요` : '모두 기록과 같아요') : diff.length ? '승인을 기다려요' : '다 끝났어요'}</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="계속 세어도 돼요. 센 수는 이 기기에 남아요. 견주고 보내는 것은 이어진 뒤에 할 수 있어요." />}
        {demo.is('moved') && step !== 'sent' && <Notice kind="info" title="세는 동안 줄 공책 2권이 팔렸어요" text="오후 1시 50분에 나갔어요. 견줄 때 저절로 셈에 넣어요." />}
        {step === 'count' && <><p className="wc-muted">보이는 대로 세어 주세요. 기록된 수는 다 센 뒤에 보여요.</p>{COUNTS.map((c) => field(c, ''))}<button className="wc-btn is-filled" onClick={() => { const miss = COUNTS.find((c) => !n[c.id]); setBad(!!miss); if (miss) document.getElementById(id + miss.id)?.focus(); else move('check'); }} disabled={demo.is('offline')}>다 셌어요</button></>}
        {step === 'check' && <>{COUNTS.filter((c) => held.includes(c.id) || diff.includes(c)).map((c) => { const g = Number(n[c.id] || 0) - book(c); return <section key={c.id} className="ai-answer">{field(c, g ? `기록은 ${book(c)}${c.unit} · ${Math.abs(g)}${c.unit} ${g < 0 ? '적어요' : '많아요'}` : '기록과 같아요')}{g !== 0 && <div className="ai-ways" role="group" aria-label={`${c.name} 까닭`}>{['다시 셌어요', '망가졌어요', '모르겠어요'].map((w) => <button key={w} className="ai-chip" aria-pressed={why[c.id] === w} onClick={() => setWhy({ ...why, [c.id]: w })}>{w}</button>)}</div>}</section>; })}{money !== 0 && <p>차이를 돈으로 치면 {won(Math.abs(money))} {money < 0 ? '적어요' : '많아요'}.</p>}<div className="wc-row"><button className="wc-btn is-filled" disabled={(!blank && diff.some((c) => !why[c.id])) || demo.is('offline')} onClick={() => { setBad(!!blank); if (blank) document.getElementById(id + blank.id)?.focus(); else move('sent'); }}>{diff.length ? '승인으로 보내기' : '끝내기'}</button><button className="wc-btn is-text" onClick={() => { setN({}); setWhy({}); setBad(false); move('count'); }}>처음부터 다시 세기</button></div></>}
        {step === 'sent' && <p>{diff.length ? '승인하기 전까지 재고는 바뀌지 않아요.' : '바로잡을 것이 없어요.'}</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 창고 지도 ── */

const CELLS = [1, 2, 3].flatMap((a) => [1, 2, 3, 4].map((b) => ({ id: `${a}-${b}`, at: `${a}통로 ${b}칸`, full: [80, 100, 0, 40, 60, 20, 90, 0, 100, 50, 0, 70][(a - 1) * 4 + b - 1], off: a === 3 && b === 3 })));
const KEPT: Record<string, string> = { '2-3': '줄 공책 80권, 검은 펜 14자루', '1-1': '투명 테이프 86개', '1-2': '포장 상자 40개', '3-1': '큰 봉투 200장' };

/** 자리를 그림과 글로 함께 짚는다. 찬 정도는 숫자로도 쓴다. */
export function WarehouseMap({ thumb = false }: P = {}) {
  const [at, setAt] = useState('2-3');
  const [word, setWord] = useState('');
  const [free, setFree] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const cell = CELLS.find((c) => c.id === at)!;
  const [list, setList] = useState(false);
  const has = (c: typeof cell) => (c.off || c.full === 0 ? '' : KEPT[c.id] ?? `물건 ${Math.ceil(c.full / 30)}가지`);
  /** 한 칸만 Tab 으로 들어가고 그 안에서는 화살표로 옮긴다. */
  const walk = (e: React.KeyboardEvent, i: number) => {
    const to = { ArrowRight: i % 4 < 3 ? i + 1 : i, ArrowLeft: i % 4 ? i - 1 : i, ArrowDown: i + 4, ArrowUp: i - 4, Home: i - (i % 4), End: i - (i % 4) + 3 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (!CELLS[to]) return;
    setAt(CELLS[to].id);
    e.currentTarget.closest('ul')?.querySelectorAll('button')[to].focus();
  };
  const text = (c: typeof cell) => (c.off ? '막힘' : c.full === 0 ? '비었음' : `${c.full}% 참`);
  const find = () => { const hit = Object.entries(KEPT).find(([, v]) => word.trim() && v.includes(word.trim())); if (hit) { setAt(hit[0]); setFree(false); setSay(`${CELLS.find((c) => c.id === hit[0])!.at}에 있어요.`); } else setSay('찾는 물건이 없어요. 다른 이름으로 찾아보세요.'); };
  return (
    <div className="wc ai">
      <AiHead title="창고 지도" sub="입구는 1통로 쪽이에요"><button className="ai-chip" aria-pressed={free} onClick={() => setFree(!free)}>빈자리 보기</button><button className="ai-chip" aria-pressed={list} onClick={() => setList(!list)}>목록으로 보기</button></AiHead>
      <form className="ai-field" onSubmit={(e) => { e.preventDefault(); find(); }}><label htmlFor={id}>물건 찾기</label><div className="ai-line-form"><input id={id} type="search" className="wc-input" placeholder="예: 공책" value={word} onChange={(e) => setWord(e.target.value)} /><button className="wc-btn is-outline">찾기</button></div></form>
      {list && <ul className="ai-list" aria-label="자리 목록">{CELLS.filter((c) => !free || (c.full === 0 && !c.off)).map((c) => <li key={c.id}><span className="ai-grow"><b>{c.at}</b><small>{has(c) || (c.off ? '선반을 고치고 있어요' : '비어 있어요')}</small></span><span>{text(c)}</span></li>)}</ul>}
      {!list && <ul className="op-map" aria-label="창고 자리">{CELLS.map((c, i) => <li key={c.id}><button aria-pressed={at === c.id} data-dim={(free && (c.full > 0 || c.off)) || undefined} data-off={c.off || undefined} aria-label={[c.at, text(c), has(c)].filter(Boolean).join(', ')} tabIndex={at === c.id ? 0 : -1} onKeyDown={(e) => walk(e, i)} onClick={() => setAt(c.id)} style={{ '--v': `${c.full}%` } as React.CSSProperties}><b>{c.id}</b><small>{text(c)}</small></button></li>)}</ul>}
      <section className="ai-box" role="status"><b>{cell.at}</b><p>{cell.off ? '선반을 고치고 있어요. 12월 26일부터 쓸 수 있어요.' : cell.full === 0 ? '비어 있어요. 여기에 넣을 수 있어요.' : KEPT[at] ?? `${has(cell)}가 있어요.`}</p></section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 발주서 ── */

const LINES = [{ id: 'pen', name: '검은 펜', price: 500, min: 50, got: 0 }, { id: 'note', name: '줄 공책', price: 1200, min: 10, got: 60 }];

/** 가장 적게 살 수 있는 수를 알려 준다. 보낸 뒤에는 바로 고치지 않는다. */
export function PurchaseOrder({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setStep(s === 'normal' ? 0 : 2); if (s !== 'normal') setN({ pen: 50, note: 100 }); setSay(''); });
  const [n, setN] = useState<Record<string, number>>({ pen: 40, note: 100 });
  const [step, setStep] = useState(0);
  const [say, setSay] = useState('');
  const total = LINES.reduce((s, l) => s + l.price * n[l.id], 0);
  /** 수를 한 번이라도 바꾼 뒤에만 합계를 알린다. */
  const told = useRef(false);
  const low = LINES.filter((l) => n[l.id] < l.min);
  const [no, setNo] = useState(13);
  const got = (l: (typeof LINES)[number]) => (step === 4 ? n[l.id] : Math.min(l.got, n[l.id]));
  const STEPS = ['쓰는 중', '승인 기다림', '보냄', '받는 중', '다 받음'];
  const stop = demo.is('cancelled');
  useEffect(() => { if (!thumb && step === 0 && told.current) { const t = setTimeout(() => setSay(`합계 ${won(total)}`), 600); return () => clearTimeout(t); } }, [total, step, thumb]);
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ late: '받을 날이 지남', cancelled: '취소됨' }}>
      <div className="wc ai">
        <AiHead title={`발주 ${no}번`} sub={no > 13 ? `${no - 1}번을 바꾼 문서 · 새벽 문구 · 12월 28일까지 받기` : '새벽 문구 · 12월 28일까지 받기'} />
        {demo.is('late') && step === 2 && <Notice title="받을 날이 이틀 지났어요" text="새벽 문구에 언제 오는지 물어보세요." action="물어보기" onAction={() => setSay('새벽 문구에 물어보는 글을 열어요. (예시)')} />}
        {stop && <Notice kind="info" title="취소한 발주예요" text="12월 23일에 이서윤 님이 취소했어요. 새벽 문구에도 알렸어요." />}
        {!stop && <ol className="op-steps">{STEPS.map((s, i) => <li key={s} data-state={i < step ? 'done' : i === step ? 'now' : undefined} aria-current={i === step ? 'step' : undefined}>{i < step && <Icon name="check" size={16} />}{s}</li>)}</ol>}
        <ul className="op-cards">{LINES.map((l) => <li key={l.id} className="ai-answer"><div className="ai-head"><div><b>{l.name}</b><small>{won(l.price)} · {l.min}개부터 살 수 있어요</small></div>{step === 0 ? <Count label={`${l.name} 수`} value={n[l.id]} onSet={(v) => { told.current = true; setN({ ...n, [l.id]: v }); }} /> : <span>{n[l.id]}개{step === 3 ? ` 가운데 ${got(l)}개 받음` : step === 4 && ' 모두 받음'}</span>}<strong>{won(l.price * n[l.id])}</strong></div>{n[l.id] < l.min && <p className="wc-error">{l.min - n[l.id]}개 더 담아야 살 수 있어요.</p>}</li>)}</ul>
        <dl className="sv-sum"><div data-total=""><dt>합계</dt><dd>{won(total)}</dd></div></dl>
        {step === 0 && <button className="wc-btn is-filled" disabled={low.length > 0} onClick={() => { setStep(1); setSay('이서윤 님에게 승인을 부탁했어요.'); }}>승인 부탁하기</button>}
        {step === 1 && <button className="wc-btn is-outline" onClick={() => { setStep(2); setSay('이서윤 님이 승인해서 새벽 문구에 보냈어요.'); }}>승인됐다고 치기 (예시)</button>}
        {step === 2 && !stop && <button className="wc-btn is-outline" onClick={() => { setStep(3); setSay(`줄 공책 ${got(LINES[1])}개를 받았어요.`); }}>일부가 왔다고 치기 (예시)</button>}
        {step === 3 && <button className="wc-btn is-outline" onClick={() => { setStep(4); setSay('남은 것까지 모두 받았어요.'); }}>나머지도 왔다고 치기 (예시)</button>}
        {(step === 3 || stop) && <button className="wc-btn is-outline" onClick={() => { setNo(no + 1); demo.back(); setStep(0); setSay('바꾼 발주서를 새로 써요. 보낸 것은 그대로 남아요.'); }}>바꾼 발주서 새로 쓰기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 유통기한 묶음 ── */

type Lot = { id: string; date: string; left: number; n: number; at: string };
const LOTS: Lot[] = [{ id: 'A09', date: '12월 21일', left: -2, n: 6, at: '냉장 1칸' }, { id: 'A12', date: '12월 26일', left: 3, n: 24, at: '냉장 1칸' }, { id: 'B03', date: '1월 14일', left: 22, n: 40, at: '냉장 2칸' }];

/** 기한이 가까운 것부터 보인다. 지난 묶음은 숨기지 않고 할 일을 준다. */
export function LotTracker({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [held, setHeld] = useState<string[]>([]);
  const [gone, setGone] = useState('');
  const [ask, setAsk] = useState(false);
  const [way, setWay] = useState('버리기');
  const [say, setSay] = useState('');
  const id = useId();
  /** 막을 묶음과 그 까닭. */
  const [stopAt, setStopAt] = useState('');
  const [cause, setCause] = useState<Record<string, string>>({});
  const back = demo.is('recalled') ? 'A12' : '';
  const lots = LOTS.map((l) => (demo.is('today') && l.id === 'A12' ? { ...l, date: '12월 23일', left: 0 } : l));
  const first = lots.find((l) => l.left >= 0 && !held.includes(l.id) && l.id !== back);
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ today: '오늘까지', recalled: '회수' }}>
      <div className="wc ai">
        <AiHead title="딸기 우유" sub={first ? `먼저 나갈 묶음은 ${josa(first.id, '이에요/예요')}` : '내보낼 묶음이 없어요'} />
        <ul className="op-cards">{lots.map((l) => { const late = l.left < 0; const recall = l.id === back; const stop = held.includes(l.id) || recall; return (
          <li key={l.id} className="ai-answer" data-now={first?.id === l.id || undefined}>
            <div className="ai-head"><div><b>묶음 {l.id}</b><p>{l.date}까지 · {l.n}개 · {l.at}</p></div>{gone && late ? <Mark icon="check">{gone}</Mark> : stop ? <Mark state="bad" icon="block">{recall ? '회수' : '막음'}</Mark> : <Mark state={late ? 'bad' : l.left < 7 ? 'warn' : 'ok'} icon={late || l.left < 7 ? 'warning' : 'check'}>{late ? `${-l.left}일 지남` : l.left ? `${l.left}일 남음` : '오늘까지'}</Mark>}
              {late ? !gone && <button className="wc-btn is-outline" aria-expanded={ask} onClick={() => setAsk(!ask)}>정리하기</button> : <button className="wc-btn is-outline" aria-label={`묶음 ${l.id} ${stop ? '풀기' : '막기'}`} aria-expanded={stop ? undefined : stopAt === l.id} disabled={recall} onClick={() => { if (stop) { setHeld(held.filter((h) => h !== l.id)); setSay(`묶음 ${josa(l.id, '을/를')} 풀었어요.`); } else setStopAt(stopAt === l.id ? '' : l.id); }}>{stop ? '풀기' : '막기'}</button>}</div>
            {held.includes(l.id) && <small>{cause[l.id]} · 오후 2시에 김하늘이 막았어요</small>}
            {recall && <div role="status"><p>만든 회사가 12월 23일에 거둬들인다고 알렸어요. 남은 {l.n}개는 내보내지 마세요.</p><h4>이미 나간 곳</h4><ul className="ai-list"><li><span className="ai-grow">은하 매장</span><b>12개</b></li><li><span className="ai-grow">달빛 매장</span><b>8개</b></li></ul><button className="wc-btn is-outline" onClick={() => setSay('매장 2곳에 거둬들이라고 알리는 글을 열어요. (예시)')}>두 매장에 알리기</button></div>}
            {stopAt === l.id && !stop && <div className="ai-box"><h4 id={`${id}s`}>왜 막나요?</h4><div className="wc-row" role="group" aria-labelledby={`${id}s`}>{['포장이 상했어요', '맛이나 냄새가 이상해요', '확인할 것이 있어요'].map((w) => <button key={w} className="wc-btn is-outline" onClick={() => { setHeld([...held, l.id]); setCause({ ...cause, [l.id]: w }); setStopAt(''); setSay(`묶음 ${josa(l.id, '을/를')} 막았어요. 이제 나가지 않아요.`); }}>{w}</button>)}</div></div>}
            {late && ask && !gone && <fieldset className="sv-picks"><legend>6개를 어떻게 할까요?</legend>{['버리기', '돌려보내기'].map((w) => <Pick key={w} name={id} on={way === w} onPick={() => setWay(w)} title={w} />)}<button className="wc-btn is-filled" onClick={() => { setGone(way === '버리기' ? '버림' : '돌려보냄'); setSay('기록에 남겼어요. 재고에서 6개를 뺐어요.'); }}>6개 {way}</button></fieldset>}
          </li>); })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

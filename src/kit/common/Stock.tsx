import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Pick, Say, won } from './Place';
import { Mark } from './People';
import './common.css';
import './study.css';
import './ops.css';

/*
 * WSDS 1.11.0 재고·창고 8종.
 * 물건·회사·번호는 모두 지어낸 예시다. 카메라나 서버를 쓰지 않는다.
 */
type P = { thumb?: boolean };

/** 수를 하나씩 바꾸는 칸. 직접 쓸 수도 있다. */
export function Count({ label, value, onSet, max = 999, unit = '' }: { label: string; value: number; onSet: (n: number) => void; max?: number; unit?: string }) {
  const put = (n: number) => onSet(Math.max(0, Math.min(max, n)));
  return (
    <span className="op-count" role="group" aria-label={label}>
      <button aria-label={`${label} 빼기`} disabled={value <= 0} onClick={() => put(value - 1)}><Icon name="remove" size={20} /></button>
      <input inputMode="numeric" aria-label={`${label}${unit && `, 단위 ${unit}`}`} value={value} onChange={(e) => put(Number(e.target.value.replace(/\D/g, '')))} />
      <button aria-label={`${label} 더하기`} disabled={value >= max} onClick={() => put(value + 1)}><Icon name="add" size={20} /></button>
    </span>
  );
}

/* ── 재고 현황 ── */

const GOODS = [
  { id: 'pen', name: '검은 펜', code: 'P-201', have: 14, held: 14, base: 30, unit: '자루', come: '' },
  { id: 'note', name: '줄 공책', code: 'N-104', have: 20, held: 8, base: 40, unit: '권', come: '내일 100권 들어와요' },
  { id: 'tape', name: '투명 테이프', code: 'T-030', have: 86, held: 6, base: 20, unit: '개', come: '' },
];

/** 큰 숫자는 쓸 수 있는 수다. 모자란 물건이 먼저 온다. */
export function StockList({ thumb = false }: P = {}) {
  const [low, setLow] = useState(false);
  const [ask, setAsk] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const rows = GOODS.map((g) => ({ ...g, free: g.have - g.held })).filter((g) => !low || g.free < g.base);
  return (
    <div className="wc ai">
      <AiHead title="매장 재고" sub="오후 2시 기준 · 쓸 수 있는 수를 보여요"><button className="ai-chip" aria-pressed={low} onClick={() => { setLow(!low); setSay(low ? '모두 보여요.' : '모자란 물건 2개만 보여요.'); }}>모자란 것만</button></AiHead>
      <ul className="ai-list op-stock">{rows.map((g) => {
        const s = g.free === 0 ? 'bad' : g.free < g.base ? 'warn' : 'ok';
        return <li key={g.id}><span className="ai-grow"><b>{g.name}</b><small>{g.code} · 있는 수 {g.have} − 잡아 둔 수 {g.held}</small>{(g.come || ask.includes(g.id)) && <small>{ask.includes(g.id) ? '발주서에 담았어요' : g.come}</small>}</span>
          <Mark state={s} icon={s === 'ok' ? 'check' : 'warning'}>{s === 'bad' ? '없음' : s === 'warn' ? '모자람' : '넉넉함'}</Mark>
          <strong className="op-num">{g.free}<small>{g.unit}</small></strong>
          {s !== 'ok' && !g.come && !ask.includes(g.id) && <button className="wc-btn is-outline" aria-label={`${g.name} 시키기`} onClick={() => { setAsk([...ask, g.id]); setSay(`${josa(g.name, '을/를')} 발주서에 담았어요.`); }}>시키기</button>}</li>;
      })}</ul>
      <Say thumb={thumb}>{say}</Say>
    </div>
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
  const [why, setWhy] = useState('모두');
  const [add, setAdd] = useState(false);
  const [fixed, setFixed] = useState(false);
  const all = fixed ? [{ id: 5, day: '12월 23일', why: '바로잡기', doc: '망가졌어요', n: -1, left: 19 }, ...MOVES] : MOVES;
  const rows = all.filter((m) => why === '모두' || m.why === why);
  const id = useId();
  return (
    <div className="wc ai">
      <AiHead title="줄 공책" sub={`N-104 · 매장에 ${all[0].left}권 있어요`} />
      <div className="ai-ways" role="group" aria-label="까닭으로 거르기">{['모두', '입고', '판매', '바로잡기'].map((w) => <button key={w} className="ai-chip" aria-pressed={why === w} onClick={() => setWhy(w)}>{w}</button>)}</div>
      {[...new Set(rows.map((r) => r.day))].map((d, i) => <section key={d} aria-labelledby={`${id}${i}`}><h4 id={`${id}${i}`}>{d}</h4><ul className="ai-list">{rows.filter((r) => r.day === d).map((r) => <li key={r.id}><span className="ai-grow"><b>{r.why}</b><small>{r.doc} · 김하늘</small></span><span className="st-sum"><b className={r.n > 0 ? 'sv-good' : undefined}><span className="wc-visually-hidden">{r.n > 0 ? '들어옴 ' : '나감 '}</span>{r.n > 0 ? '+' : '−'}{Math.abs(r.n)}권</b><small>남은 수 {r.left}권</small></span></li>)}</ul></section>)}
      {!fixed && (add
        ? <section className="ai-box"><b>1권을 뺄까요?</b><p>까닭: 망가졌어요. 앞의 기록은 그대로 남아요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setFixed(true); setAdd(false); setWhy('모두'); }}>1권 빼기</button><button className="wc-btn is-text" onClick={() => setAdd(false)}>그만두기</button></div></section>
        : <button className="wc-btn is-outline" onClick={() => setAdd(true)}>망가진 1권 바로잡기</button>)}
      <Say thumb={thumb}>{fixed ? '바로잡는 줄을 더했어요. 19권 남았어요.' : ''}</Say>
    </div>
  );
}

/* ── 입고 검수 ── */

const ORDER = [{ id: 'note', name: '줄 공책', code: '88001', want: 10, got: 9 }, { id: 'pen', name: '검은 펜', code: '88002', want: 5, got: 5 }, { id: 'tape', name: '투명 테이프', code: '88003', want: 6, got: 4 }];

/** 시킨 수와 온 수를 나란히 본다. 다르면 까닭을 골라야 끝낸다. */
export function GoodsReceipt({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, number>>(Object.fromEntries(ORDER.map((o) => [o.id, o.got])));
  const [why, setWhy] = useState<Record<string, string>>({});
  const [code, setCode] = useState('');
  const [last, setLast] = useState('');
  const [end, setEnd] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const set = (o: (typeof ORDER)[number], n: number) => { setGot({ ...got, [o.id]: n }); setWhy({ ...why, [o.id]: '' }); setSay(`${o.name} ${n}개, 시킨 수 ${o.want}개`); };
  const read = (c: string) => { const o = ORDER.find((x) => x.code === c.trim()); if (o) { set(o, got[o.id] + 1); setLast(o.id); } else setSay(`${c || '빈 번호'}: 이 발주에 없는 번호예요.`); setCode(''); };
  const open = ORDER.filter((o) => got[o.id] !== o.want && !why[o.id]);
  return (
    <div className="wc ai">
      <AiHead title="발주 12번 받기" sub="새벽 문구 · 3가지" />
      {!end && <form className="ai-field" onSubmit={(e) => { e.preventDefault(); read(code); }}><label htmlFor={`${id}c`}>바코드 번호 (예: 88001)</label><div className="ai-line-form"><input id={`${id}c`} className="wc-input" inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value)} /><button className="wc-btn is-outline">하나 세기</button></div></form>}
      <ul className="op-cards">{ORDER.map((o) => { const n = got[o.id]; const gap = n - o.want; return (
        <li key={o.id} className="ai-answer" data-now={last === o.id || undefined}>
          <div className="ai-head"><div><b>{o.name}</b><small>시킨 수 {o.want}개</small></div>{gap === 0 ? <Mark state="ok" icon="check">맞음</Mark> : <Mark state={gap > 0 ? 'bad' : 'warn'} icon="warning">{gap > 0 ? `${gap}개 많음` : `${-gap}개 모자람`}</Mark>}{!end && <Count label={`${o.name} 온 수`} value={n} onSet={(v) => set(o, v)} />}{end && <strong>{n}개</strong>}</div>
          {gap !== 0 && !end && <div className="ai-ways" role="group" aria-label={`${o.name} 수가 다른 까닭`}>{(gap > 0 ? ['더 왔어요', '잘못 셌어요'] : ['나중에 와요', '망가져서 뺐어요']).map((w) => <button key={w} className="ai-chip" aria-pressed={why[o.id] === w} onClick={() => setWhy({ ...why, [o.id]: w })}>{w}</button>)}</div>}
          {gap !== 0 && end && <small>{why[o.id]}</small>}
        </li>); })}</ul>
      {!end && <button className="wc-btn is-filled" aria-disabled={open.length > 0 || undefined} onClick={() => { if (open.length) setSay(`까닭을 골라 주세요: ${open.map((o) => o.name).join(', ')}`); else { setEnd(true); setLast(''); setSay('받기를 끝냈어요. 재고에 더했어요.'); } }}>받기 끝내기</button>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 꺼낼 물건 ── */

const PICKS = [{ at: '1통로 2칸', name: '검은 펜', n: 5, unit: '자루' }, { at: '2통로 3칸', name: '줄 공책', n: 12, unit: '권' }, { at: '4통로 1칸', name: '투명 테이프', n: 2, unit: '개' }];

/** 갈 자리를 가장 크게 쓴다. 모자라면 있는 만큼 꺼내고 넘어간다. */
export function PickList({ thumb = false }: P = {}) {
  const [got, setGot] = useState<number[]>([]);
  const [short, setShort] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const at = got.length;
  const p = PICKS[at];
  const next = (n: number) => { setGot([...got, n]); setShort(null); setSay(at === 2 ? '모두 모았어요.' : `${PICKS.length - at - 1}줄 남았어요.`); setTimeout(() => title.current?.focus()); };
  return (
    <div className="wc ai">
      <AiHead title="주문 881번" sub="오후 4시에 나가요" />
      {p ? <section className="ai-answer op-pick">
        <small>{at + 1}번째 자리 · 3곳 가운데</small>
        <h3 ref={title} tabIndex={-1}>{p.at}</h3>
        <p><b>{p.name}</b> <strong>{p.n}{p.unit}</strong></p>
        {short === null
          ? <><button className="wc-btn is-filled op-big" onClick={() => next(p.n)}>{p.n}{p.unit} 꺼냈어요</button><button className="wc-btn is-outline" onClick={() => setShort(p.n - 1)}>모자라요</button></>
          : <><Count label={`꺼낸 ${p.name}`} value={short} max={p.n - 1} onSet={setShort} unit={p.unit} /><button className="wc-btn is-filled op-big" onClick={() => next(short)}>{short}{p.unit}만 꺼내고 다음</button><button className="wc-btn is-text" onClick={() => setShort(null)}>다시 찾아보기</button></>}
      </section> : <section className="ai-box"><h3 ref={title} tabIndex={-1}>모두 모았어요</h3><p>{got.some((n, i) => n < PICKS[i].n) ? '모자란 물건이 있어요. 포장하는 곳에 알렸어요.' : '포장하는 곳으로 가져가 주세요.'}</p></section>}
      <ol className="ai-list">{PICKS.map((x, i) => <li key={x.at} aria-current={i === at ? 'step' : undefined}><span className="ai-grow"><b>{x.at}</b><small>{x.name} {x.n}{x.unit}</small></span>{i < at && <Mark state={got[i] < x.n ? 'warn' : 'ok'} icon={got[i] < x.n ? 'warning' : 'check'}>{`${got[i]}${x.unit} 꺼냄`}</Mark>}</li>)}</ol>
      {at > 0 && <button className="wc-btn is-text" onClick={() => { setGot(got.slice(0, -1)); setShort(null); setSay('앞 자리로 돌아왔어요.'); }}>방금 것 되돌리기</button>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 재고 실사 ── */

const COUNTS = [{ id: 'note', name: '줄 공책', book: 20, unit: '권' }, { id: 'pen', name: '검은 펜', book: 14, unit: '자루' }, { id: 'tape', name: '투명 테이프', book: 6, unit: '개' }];

/** 세는 동안 기록된 수를 보이지 않는다. 빈칸과 0개는 다르다. */
export function StockCount({ thumb = false }: P = {}) {
  const [n, setN] = useState<Record<string, string>>(thumb ? { note: '18', pen: '14' } : {});
  const [step, setStep] = useState<'count' | 'check' | 'sent'>('count');
  const [bad, setBad] = useState(false);
  const [why, setWhy] = useState<Record<string, string>>({});
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const diff = COUNTS.filter((c) => Number(n[c.id]) !== c.book);
  const move = (s: typeof step) => { setStep(s); setTimeout(() => title.current?.focus()); };
  const field = (c: (typeof COUNTS)[number], note: string) => <div key={c.id} className="ai-field"><label htmlFor={id + c.id}>{c.name} ({c.unit})</label><input id={id + c.id} className="wc-input st-big" inputMode="numeric" value={n[c.id] ?? ''} aria-invalid={(bad && !n[c.id]) || undefined} aria-describedby={`${id}${c.id}n`} onChange={(e) => setN({ ...n, [c.id]: e.target.value.replace(/\D/g, '').slice(0, 4) })} /><span id={`${id}${c.id}n`} className={bad && !n[c.id] ? 'wc-error' : 'wc-muted'}>{bad && !n[c.id] ? '아직 안 셌어요. 하나도 없으면 0을 써 주세요.' : note}</span></div>;
  return (
    <div className="wc ai">
      <h3 ref={title} tabIndex={-1}>{step === 'count' ? '2통로 3칸 세기' : step === 'check' ? (diff.length ? `${diff.length}가지가 기록과 달라요` : '모두 기록과 같아요') : '승인을 기다려요'}</h3>
      {step === 'count' && <><p className="wc-muted">보이는 대로 세어 주세요. 기록된 수는 다 센 뒤에 보여요.</p>{COUNTS.map((c) => field(c, ''))}<button className="wc-btn is-filled" onClick={() => { const miss = COUNTS.find((c) => !n[c.id]); setBad(!!miss); if (miss) document.getElementById(id + miss.id)?.focus(); else move('check'); }}>다 셌어요</button></>}
      {step === 'check' && <>{diff.map((c) => { const g = Number(n[c.id] || 0) - c.book; return <section key={c.id} className="ai-answer">{field(c, `기록은 ${c.book}${c.unit} · ${Math.abs(g)}${c.unit} ${g < 0 ? '적어요' : '많아요'}`)}<div className="ai-ways" role="group" aria-label={`${c.name} 까닭`}>{['다시 셌어요', '망가졌어요', '모르겠어요'].map((w) => <button key={w} className="ai-chip" aria-pressed={why[c.id] === w} onClick={() => setWhy({ ...why, [c.id]: w })}>{w}</button>)}</div></section>; })}<div className="wc-row"><button className="wc-btn is-filled" disabled={diff.some((c) => !why[c.id])} onClick={() => move('sent')}>{diff.length ? '승인으로 보내기' : '끝내기'}</button><button className="wc-btn is-text" onClick={() => move('count')}>처음부터 다시 세기</button></div></>}
      {step === 'sent' && <p>{diff.length ? '승인하기 전까지 재고는 바뀌지 않아요.' : '바로잡을 것이 없어요.'}</p>}
    </div>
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
  const text = (c: typeof cell) => (c.off ? '막힘' : c.full === 0 ? '비었음' : `${c.full}% 참`);
  const find = () => { const hit = Object.entries(KEPT).find(([, v]) => word.trim() && v.includes(word.trim())); if (hit) { setAt(hit[0]); setFree(false); setSay(`${CELLS.find((c) => c.id === hit[0])!.at}에 있어요.`); } else setSay('찾는 물건이 없어요. 다른 이름으로 찾아보세요.'); };
  return (
    <div className="wc ai">
      <AiHead title="창고 지도" sub="입구는 1통로 쪽이에요"><button className="ai-chip" aria-pressed={free} onClick={() => setFree(!free)}>빈자리 보기</button></AiHead>
      <form className="ai-field" onSubmit={(e) => { e.preventDefault(); find(); }}><label htmlFor={id}>물건 찾기</label><div className="ai-line-form"><input id={id} type="search" className="wc-input" placeholder="예: 공책" value={word} onChange={(e) => setWord(e.target.value)} /><button className="wc-btn is-outline">찾기</button></div></form>
      <ul className="op-map">{CELLS.map((c) => <li key={c.id}><button aria-pressed={at === c.id} data-dim={(free && (c.full > 0 || c.off)) || undefined} data-off={c.off || undefined} aria-label={`${c.at}, ${text(c)}`} onClick={() => setAt(c.id)} style={{ '--v': `${c.full}%` } as React.CSSProperties}><b>{c.id}</b><small>{text(c)}</small></button></li>)}</ul>
      <section className="ai-box" role="status"><b>{cell.at}</b><p>{cell.off ? '선반을 고치고 있어요. 12월 26일부터 쓸 수 있어요.' : cell.full === 0 ? '비어 있어요. 여기에 넣을 수 있어요.' : KEPT[at] ?? `물건 ${Math.ceil(cell.full / 30)}가지가 있어요.`}</p></section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 발주서 ── */

const LINES = [{ id: 'pen', name: '검은 펜', price: 500, min: 50, got: 0 }, { id: 'note', name: '줄 공책', price: 1200, min: 10, got: 60 }];

/** 가장 적게 살 수 있는 수를 알려 준다. 보낸 뒤에는 바로 고치지 않는다. */
export function PurchaseOrder({ thumb = false }: P = {}) {
  const [n, setN] = useState<Record<string, number>>({ pen: 40, note: 100 });
  const [step, setStep] = useState(0);
  const [say, setSay] = useState('');
  const total = LINES.reduce((s, l) => s + l.price * n[l.id], 0);
  const low = LINES.filter((l) => n[l.id] < l.min);
  const STEPS = ['쓰는 중', '승인 기다림', '보냄', '받는 중'];
  return (
    <div className="wc ai">
      <AiHead title="발주 13번" sub="새벽 문구 · 12월 28일까지 받기" />
      <ol className="op-steps">{STEPS.map((s, i) => <li key={s} data-state={i < step ? 'done' : i === step ? 'now' : undefined} aria-current={i === step ? 'step' : undefined}>{i < step && <Icon name="check" size={16} />}{s}</li>)}</ol>
      <ul className="op-cards">{LINES.map((l) => <li key={l.id} className="ai-answer"><div className="ai-head"><div><b>{l.name}</b><small>{won(l.price)} · {l.min}개부터 살 수 있어요</small></div>{step === 0 ? <Count label={`${l.name} 수`} value={n[l.id]} onSet={(v) => setN({ ...n, [l.id]: v })} /> : <span>{n[l.id]}개{step === 3 && ` 가운데 ${l.got}개 받음`}</span>}<strong>{won(l.price * n[l.id])}</strong></div>{n[l.id] < l.min && <p className="wc-error">{l.min - n[l.id]}개 더 담아야 살 수 있어요.</p>}</li>)}</ul>
      <dl className="sv-sum"><div data-total=""><dt>합계</dt><dd>{won(total)}</dd></div></dl>
      {step === 0 && <button className="wc-btn is-filled" disabled={low.length > 0} onClick={() => { setStep(1); setSay('이서윤 님에게 승인을 부탁했어요.'); }}>승인 부탁하기</button>}
      {step === 1 && <button className="wc-btn is-outline" onClick={() => { setStep(3); setSay('새벽 문구에 보냈고, 줄 공책 60개를 받았어요.'); }}>예시: 승인 뒤 모습 보기</button>}
      {step === 3 && <button className="wc-btn is-outline" onClick={() => { setStep(0); setSay('바꾼 발주서를 새로 써요. 보낸 것은 그대로 남아요.'); }}>바꾼 발주서 새로 쓰기</button>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 유통기한 묶음 ── */

type Lot = { id: string; date: string; left: number; n: number; at: string };
const LOTS: Lot[] = [{ id: 'A09', date: '12월 21일', left: -2, n: 6, at: '냉장 1칸' }, { id: 'A12', date: '12월 26일', left: 3, n: 24, at: '냉장 1칸' }, { id: 'B03', date: '1월 14일', left: 22, n: 40, at: '냉장 2칸' }];

/** 기한이 가까운 것부터 보인다. 지난 묶음은 숨기지 않고 할 일을 준다. */
export function LotTracker({ thumb = false }: P = {}) {
  const [held, setHeld] = useState<string[]>([]);
  const [gone, setGone] = useState('');
  const [ask, setAsk] = useState(false);
  const [way, setWay] = useState('버리기');
  const [say, setSay] = useState('');
  const id = useId();
  const first = LOTS.find((l) => l.left >= 0 && !held.includes(l.id));
  return (
    <div className="wc ai">
      <AiHead title="딸기 우유" sub={first ? `먼저 나갈 묶음은 ${first.id}예요` : '내보낼 묶음이 없어요'} />
      <ul className="op-cards">{LOTS.map((l) => { const late = l.left < 0; const stop = held.includes(l.id); return (
        <li key={l.id} className="ai-answer" data-now={first?.id === l.id || undefined}>
          <div className="ai-head"><div><b>묶음 {l.id}</b><p>{l.date}까지 · {l.n}개 · {l.at}</p></div>{gone && late ? <Mark icon="check">{gone}</Mark> : stop ? <Mark state="bad" icon="block">막음</Mark> : <Mark state={late ? 'bad' : l.left < 7 ? 'warn' : 'ok'} icon={late || l.left < 7 ? 'warning' : 'check'}>{late ? `${-l.left}일 지남` : `${l.left}일 남음`}</Mark>}
            {late ? !gone && <button className="wc-btn is-outline" aria-expanded={ask} onClick={() => setAsk(!ask)}>정리하기</button> : <button className="wc-btn is-outline" aria-label={`묶음 ${l.id} ${stop ? '풀기' : '막기'}`} onClick={() => { setHeld(stop ? held.filter((h) => h !== l.id) : [...held, l.id]); setSay(stop ? `묶음 ${l.id}를 풀었어요.` : `묶음 ${l.id}를 막았어요. 이제 나가지 않아요.`); }}>{stop ? '풀기' : '막기'}</button>}</div>
          {late && ask && !gone && <fieldset className="sv-picks"><legend>6개를 어떻게 할까요?</legend>{['버리기', '돌려보내기'].map((w) => <Pick key={w} name={id} on={way === w} onPick={() => setWay(w)} title={w} />)}<button className="wc-btn is-filled" onClick={() => { setGone(way === '버리기' ? '버림' : '돌려보냄'); setSay('기록에 남겼어요. 재고에서 6개를 뺐어요.'); }}>6개 {way}</button></fieldset>}
        </li>); })}</ul>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

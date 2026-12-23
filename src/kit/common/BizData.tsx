import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { BizHead } from './Biz';
import { josa } from './josa';
import { Loading, States, useDemoState } from './States';
import './common.css';
import './biz.css';

/*
 * WSDS 1.5.0 업무 시스템 16종 가운데 표·금액·시간 8종.
 * 이름과 값은 모두 만든 예시다. 금액은 원 단위 정수로 셈하고, 최종 금액과 확정은 서버가 정한다.
 */
type P = { thumb?: boolean };
const num = (n: number) => n.toLocaleString('ko-KR');
/** "1,200" 도 숫자로 읽는다. 숫자가 아니면 null. */
const whole = (s: string) => { const t = s.replace(/[,\s원]/g, ''); return /^\d{1,12}$/.test(t) ? Number(t) : t === '' ? 0 : null; };

/* ── 필터 만들기 ── */

type Order = { who: string; state: string; sum: number; where: string };
const ORDERS: Order[] = [
  { who: '한걸음 상사', state: '진행 중', sum: 1_300_000, where: '서울' },
  { who: '두루 문구', state: '진행 중', sum: 420_000, where: '부산' },
  { who: '세모 출판', state: '끝남', sum: 2_150_000, where: '서울' },
  { who: '네모 카페', state: '멈춤', sum: 980_000, where: '대전' },
  { who: '다온 학원', state: '진행 중', sum: 1_750_000, where: '부산' },
];
type Field = '상태' | '금액' | '지역';
const FIELDS: Record<Field, { ops: string[]; values?: string[] }> = {
  상태: { ops: ['이다', '아니다'], values: ['진행 중', '끝남', '멈춤'] },
  금액: { ops: ['이상', '이하'] },
  지역: { ops: ['이다', '아니다'], values: ['서울', '부산', '대전'] },
};
type Rule = { id: number; field: Field; op: string; value: string };
const usable = (r: Rule) => (r.field === '금액' ? r.value.trim() !== '' && whole(r.value) !== null : r.value !== '');
const passes = (o: Order, r: Rule) => {
  if (r.field === '금액') return r.op === '이상' ? o.sum >= whole(r.value)! : o.sum <= whole(r.value)!;
  const v = r.field === '상태' ? o.state : o.where;
  return (v === r.value) === (r.op === '이다');
};
const phrase = (r: Rule) => (r.field === '금액' ? `금액이 ${num(whole(r.value)!)}원 ${r.op}` : `${josa(r.field, '이/가')} ${r.value}${r.op === '이다' ? '' : ' 아님'}`);

/** 조건을 이어 거르고 문장으로 되읽는다. 덜 쓴 조건은 세지 않는다. */
export function QueryBuilder(_: P = {}) {
  const [all, setAll] = useState(true);
  const [rules, setRules] = useState<Rule[]>([{ id: 1, field: '상태', op: '이다', value: '진행 중' }, { id: 2, field: '금액', op: '이상', value: '1,000,000' }]);
  const root = useRef<HTMLDivElement>(null);
  const ready = rules.filter(usable);
  const list = ORDERS.filter((o) => !ready.length || (all ? ready.every((r) => passes(o, r)) : ready.some((r) => passes(o, r))));
  const set = (r: Rule, to: Partial<Rule>) => setRules(rules.map((x) => (x === r ? { ...x, ...to } : x)));
  const drop = (i: number) => { setRules(rules.filter((_r, j) => j !== i)); requestAnimationFrame(() => (root.current?.querySelector<HTMLElement>(i ? `[data-rule="${i - 1}"] select` : '[data-add]'))?.focus()); };
  return (
    <div className="wc bz" ref={root}>
      <BizHead title="주문 찾기"><div className="wc-row" role="group" aria-label="조건을 잇는 방법">{[true, false].map((x) => <button key={String(x)} className="wc-btn is-outline" aria-pressed={all === x} onClick={() => setAll(x)}>{x ? '모두 맞음' : '하나라도 맞음'}</button>)}</div></BizHead>
      <div className="bz-rules">
        {rules.map((r, i) => (
          <fieldset key={r.id} data-rule={i}>
            <legend className="wc-visually-hidden">조건 {i + 1}</legend>
            <select className="ws-select" aria-label="항목" value={r.field} onChange={(e) => { const field = e.target.value as Field; set(r, { field, op: FIELDS[field].ops[0], value: '' }); }}>{Object.keys(FIELDS).map((f) => <option key={f}>{f}</option>)}</select>
            {FIELDS[r.field].values
              ? <select className="ws-select" aria-label="값" value={r.value} onChange={(e) => set(r, { value: e.target.value })}>{!r.value && <option value="">고르기</option>}{FIELDS[r.field].values!.map((v) => <option key={v}>{v}</option>)}</select>
              : <input className="wc-input" aria-label="값, 원" inputMode="numeric" placeholder="금액" value={r.value} aria-invalid={(r.value !== '' && whole(r.value) === null) || undefined} onChange={(e) => set(r, { value: e.target.value })} />}
            <select className="ws-select" aria-label="비교" value={r.op} onChange={(e) => set(r, { op: e.target.value })}>{FIELDS[r.field].ops.map((o) => <option key={o}>{o}</option>)}</select>
            <button className="wc-icon-btn" aria-label={`조건 ${i + 1} 빼기`} onClick={() => drop(i)}><Icon name="close" size={20} /></button>
            {!usable(r) && <p className="wc-error">{r.value ? '금액은 숫자로 써 주세요.' : '값을 채우면 걸려요.'}</p>}
          </fieldset>
        ))}
      </div>
      <button data-add className="wc-btn is-tonal" onClick={() => setRules([...rules, { id: Math.max(0, ...rules.map((r) => r.id)) + 1, field: '지역', op: '이다', value: '' }])}><Icon name="add" size={18} />조건 넣기</button>
      <p className="bz-box"><b>{ready.length ? ready.map(phrase).join(all ? ' 그리고 ' : ' 또는 ') : '조건 없음'}</b></p>
      <span className="wc-muted" role="status">{list.length ? `${ORDERS.length}건 가운데 ${list.length}건` : '맞는 주문이 없어요. 조건을 하나 빼 보세요.'}</span>
      <ul className="bz-rows">{list.map((o) => <li key={o.who}><b>{o.who}</b><span className="wc-muted">{o.where} · {o.state}</span><span>{num(o.sum)}원</span></li>)}</ul>
    </div>
  );
}

/* ── 표 편집 ── */

const COLS = ['품명', '수량', '단가'];
const STOCK = [['단어장', '12', '9000'], ['문제집', '30', '14000'], ['듣기 묶음', '8', '22000'], ['공책', '54', '2500']];
const wrong = (c: number, v: string) => (c ? (whole(v) === null ? '숫자로 써 주세요.' : '') : v.trim() ? '' : '품명을 써 주세요.');

/** 화살표로 옮기고 엔터나 글자로 고친다. 틀린 값은 남기고 까닭을 쓴다. */
export function EditableGrid({ thumb = false }: P = {}) {
  const [saved, setSaved] = useState(STOCK);
  const [rows, setRows] = useState(STOCK);
  const [at, setAt] = useState<[number, number]>([1, 1]);
  const [edit, setEdit] = useState<string | null>(null);
  const [past, setPast] = useState<string[][][]>([]);
  const [say, setSay] = useState('');
  const root = useRef<HTMLTableElement>(null);
  const done = useRef(false);
  const dirty = rows.flatMap((r, i) => r.filter((v, c) => v !== saved[i][c])).length;
  const errors = rows.flatMap((r, i) => r.flatMap((v, c) => (wrong(c, v) ? [`${i + 1}행 ${COLS[c]}: ${wrong(c, v)}`] : [])));
  const focus = (r: number, c: number) => { setAt([r, c]); requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-cell="${r}-${c}"]`)?.focus()); };
  const start = (v: string) => { done.current = false; setEdit(v); };
  const commit = (to?: [number, number]) => {
    if (edit === null || done.current) return;
    done.current = true;
    const [r, c] = at;
    const v = c && whole(edit) !== null && edit.trim() ? String(whole(edit)) : edit.trim();
    if (v !== rows[r][c]) { setPast([...past, rows]); setRows(rows.map((x, i) => (i === r ? x.map((y, j) => (j === c ? v : y)) : x))); setSay(wrong(c, v) || `${r + 1}행 ${josa(COLS[c], '을/를')} 고쳤어요.`); }
    setEdit(null);
    if (to) focus(Math.min(rows.length - 1, to[0]), Math.min(2, Math.max(0, to[1])));
  };
  const keys = (e: KeyboardEvent, r: number, c: number) => {
    const step: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    if (step[e.key]) { e.preventDefault(); focus(Math.min(rows.length - 1, Math.max(0, r + step[e.key][0])), Math.min(2, Math.max(0, c + step[e.key][1]))); }
    else if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); start(rows[r][c]); }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); start(e.key); }
  };
  return (
    <div className="wc bz">
      <BizHead title="재고 단가표" sub="칸을 두 번 누르거나 엔터로 고쳐요."><button className="wc-btn is-text" disabled={!past.length} onClick={() => { setRows(past[past.length - 1]); setPast(past.slice(0, -1)); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button></BizHead>
      <table className="bz-table bz-grid" role="grid" ref={root} aria-label="재고 단가표">
        <thead><tr><th scope="col"><span className="wc-visually-hidden">행</span></th>{COLS.map((c) => <th key={c} scope="col" data-num={c !== '품명' || undefined}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              <th scope="row">{r + 1}</th>
              {row.map((v, c) => {
                const here = at[0] === r && at[1] === c;
                const bad = wrong(c, v);
                const shown = c && whole(v) !== null ? num(whole(v)!) : v;
                if (here && edit !== null) return <td key={c} role="gridcell" data-editing><input autoFocus={!thumb} aria-label={`${r + 1}행, ${COLS[c]}`} inputMode={c ? 'numeric' : undefined} value={edit} onChange={(e) => setEdit(e.target.value)} onBlur={() => commit()} onKeyDown={(e) => { if (e.nativeEvent.isComposing) return; if (e.key === 'Enter') { e.preventDefault(); commit([r + 1, c]); } if (e.key === 'Tab') { e.preventDefault(); commit([r, c + (e.shiftKey ? -1 : 1)]); } if (e.key === 'Escape') { e.preventDefault(); done.current = true; setEdit(null); focus(r, c); } }} /></td>;
                return <td key={c} role="gridcell" data-cell={`${r}-${c}`} tabIndex={here ? 0 : -1} data-num={c > 0 || undefined} data-diff={v !== saved[r][c] || undefined} aria-invalid={bad ? true : undefined} aria-label={`${r + 1}행, ${COLS[c]}, ${shown || '비어 있음'}${bad ? `, ${bad}` : ''}${v !== saved[r][c] ? ', 바뀜' : ''}`} onFocus={() => setAt([r, c])} onDoubleClick={() => start(v)} onKeyDown={(e) => keys(e, r, c)}>{shown}</td>;
              })}
            </tr>
          ))}
        </tbody>
        <tfoot><tr><th scope="row" colSpan={2}>합계</th><td data-num>{num(rows.reduce((s, r) => s + (whole(r[1]) ?? 0), 0))}</td><td data-num><small>금액 </small>{num(rows.reduce((s, r) => s + (whole(r[1]) ?? 0) * (whole(r[2]) ?? 0), 0))}원</td></tr></tfoot>
      </table>
      <ul className="bz-errors">{errors.map((e) => <li key={e} className="wc-error">{e}</li>)}</ul>
      <button className="wc-btn is-text bz-touch" onClick={() => start(rows[at[0]][at[1]])}>{at[0] + 1}행 {COLS[at[1]]} 고치기</button>
      <div className="wc-row bz-end"><span className="wc-muted bz-grow" role="status">{say || (dirty ? `${dirty}칸 바뀜` : '모두 저장됨')}</span><button className="wc-btn is-filled" disabled={!dirty || errors.length > 0} onClick={() => { setSaved(rows); setPast([]); setSay(`${dirty}칸을 저장했어요.`); }}>저장</button></div>
    </div>
  );
}

/* ── 엑셀 가져오기 ── */

const SHEET = [{ col: '상품이름', eg: '단어장', guess: '품명' }, { col: '재고', eg: '12', guess: '수량' }, { col: '판매가', eg: '9,000', guess: '' }, { col: '비고', eg: '새 표지', guess: '' }];
const NEED = ['품명', '수량', '단가'];
const BROKEN = [{ line: 14, why: '수량이 "열둘"이에요. 숫자여야 해요.' }, { line: 27, why: '품명이 비었어요.' }];

/** 열을 항목에 맞추고, 되는 줄과 안 되는 줄을 가져오기 전에 보인다. */
export function ImportMapper(_: P = {}) {
  const [map, setMap] = useState(SHEET.map((s) => s.guess));
  const [step, setStep] = useState(0);
  const lack = NEED.filter((n) => !map.includes(n));
  return (
    <div className="wc bz">
      <BizHead title="재고.xlsx 가져오기" sub={['1/2 열 맞추기', '2/2 확인', '끝'][step]} />
      {step === 0 && <>
        <ul className="bz-map">
          {SHEET.map((s, i) => (
            <li key={s.col}>
              <div><b>{s.col}</b><small>예: {s.eg}</small></div>
              <Icon name="arrow_forward" size={20} />
              <label><span className="wc-visually-hidden">{s.col} 열을 넣을 항목</span>
                <select className="ws-select" value={map[i]} onChange={(e) => setMap(map.map((m, j) => (j === i ? e.target.value : m)))}><option value="">넣지 않음</option>{[...NEED, '메모'].map((n) => <option key={n} disabled={map.includes(n) && map[i] !== n}>{n}</option>)}</select>
              </label>
              <small>{map[i] ? (map[i] === s.guess ? '자동으로 맞춤' : '맞춤') : '넣지 않음'}</small>
            </li>
          ))}
        </ul>
        <span className={lack.length ? 'wc-error' : 'wc-muted'} role="status">{lack.length ? `꼭 있어야 하는 ${josa(lack.join(', '), '이/가')} 비었어요.` : '필요한 항목을 모두 맞췄어요.'}</span>
        <div className="wc-row bz-end"><button className="wc-btn is-filled" disabled={lack.length > 0} onClick={() => setStep(1)}>다음</button></div>
      </>}
      {step === 1 && <>
        <div className="bz-box"><b>120줄 가운데 118줄을 가져올 수 있어요.</b><p>2줄은 고쳐서 다시 올려 주세요.</p></div>
        <ul className="bz-errors">{BROKEN.map((b) => <li key={b.line}><b>{b.line}번째 줄</b> {b.why}</li>)}</ul>
        <div className="wc-row bz-end"><button className="wc-btn is-text" onClick={() => setStep(0)}>이전</button><button className="wc-btn is-filled" onClick={() => setStep(2)}>맞는 118줄만 가져오기</button></div>
      </>}
      {step === 2 && <div className="bz-box" role="status"><b>118줄을 가져왔어요.</b><p>안 된 2줄은 원래 파일에 그대로 있어요.</p><button className="wc-btn is-outline" onClick={() => setStep(1)}><Icon name="undo" size={18} />가져온 것 되돌리기</button></div>}
    </div>
  );
}

/* ── 피벗 표 ── */

type Sale = { 지역: string; 상품: string; 달: string; sum: number };
const SALES: Sale[] = [['서울', '단어장', '10월', 320], ['서울', '단어장', '11월', 410], ['서울', '문제집', '12월', 530], ['서울', '단어장', '12월', 260], ['부산', '문제집', '10월', 180], ['부산', '단어장', '12월', 240], ['온라인', '단어장', '10월', 510], ['온라인', '문제집', '11월', 620], ['온라인', '단어장', '12월', 780]].map(([a, b, c, d]) => ({ 지역: a, 상품: b, 달: c, sum: d }) as Sale);
const AXES = ['지역', '상품', '달'] as const;
type Axis = (typeof AXES)[number];

/** 줄·열 기준을 바꿔 합친다. 값이 없으면 0이 아니라 –. */
export function PivotTable({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [row, setRow] = useState<Axis>('지역');
  const [col, setCol] = useState<Axis>('달');
  const [how, setHow] = useState('합계');
  const [pick, setPick] = useState<string | null>(null);
  const keys = (a: Axis) => [...new Set(SALES.map((s) => s[a]))].sort((x, y) => (a === '달' ? parseInt(x) - parseInt(y) : 0));
  const of = (r?: string, c?: string) => { const l = SALES.filter((s) => (!r || s[row] === r) && (!c || s[col] === c)); return l.length ? (how === '합계' ? l.reduce((a, s) => a + s.sum, 0) : l.length) : null; };
  const rows = keys(row), cols = keys(col);
  const top = Math.max(...rows.flatMap((r) => cols.map((c) => of(r, c) ?? 0)));
  const choose = (which: 'row' | 'col', a: Axis) => { setPick(null); if (which === 'row') { if (a === col) setCol(row); setRow(a); } else { if (a === row) setRow(col); setCol(a); } };
  const unit = how === '합계' ? '만원' : '건';
  const [pr, pc] = pick?.split('|') ?? [];
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="매출" shape="table" title="매출 모아 보기" />,
      }}>
      <div className="wc bz">
        <BizHead title="매출 모아 보기" sub={`${row}별, ${col}별 매출 ${how} · 단위 ${unit}`} />
        <div className="bz-axes">
          {(['row', 'col'] as const).map((w) => <label key={w}>{w === 'row' ? '줄' : '열'}<select className="ws-select" value={w === 'row' ? row : col} onChange={(e) => choose(w, e.target.value as Axis)}>{AXES.map((a) => <option key={a}>{a}</option>)}</select></label>)}
          <label>값<select className="ws-select" value={how} onChange={(e) => setHow(e.target.value)}><option>합계</option><option>건수</option></select></label>
        </div>
        <div className="bz-scroll" tabIndex={0} role="region" aria-label="매출 표">
          <table className="bz-table bz-pivot" aria-label={`${row}별, ${col}별 매출 ${how}`}>
            <thead><tr><th scope="col">{row}</th>{cols.map((c) => <th key={c} scope="col">{c}</th>)}<th scope="col">합계</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r}><th scope="row">{r}</th>{cols.map((c) => { const v = of(r, c); return <td key={c}>{v === null ? <span aria-label="없음">–</span> : <button aria-pressed={pick === `${r}|${c}`} aria-label={`${r}, ${c}, ${num(v)}${unit}`} onClick={() => setPick(`${r}|${c}`)}><i aria-hidden="true" style={{ width: `${(v / top) * 100}%` }} />{num(v)}</button>}</td>; })}<td><b>{num(of(r)!)}</b></td></tr>)}</tbody>
            <tfoot><tr><th scope="row">합계</th>{cols.map((c) => <td key={c}>{num(of(undefined, c)!)}</td>)}<td>{num(of()!)}</td></tr></tfoot>
          </table>
        </div>
        <div role="status">{pick ? <div className="bz-box"><b>{pr}, {pc} 내역</b><ul className="bz-rows">{SALES.filter((s) => s[row] === pr && s[col] === pc).map((s, i) => <li key={i}><span>{s.지역} · {s.상품} · {s.달}</span><span>{num(s.sum)}만원</span></li>)}</ul></div> : <span className="wc-muted">숫자를 누르면 내역이 나와요.</span>}</div>
      </div>
    </States>
  );
}

/* ── 전표 입력 ── */

type Entry = { id: number; account: string; debit: string; credit: string };
const ACCOUNTS = ['비품', '소모품비', '부가세대급금', '보통예금', '미지급금'];

/** 차변과 대변이 같아야 확정한다. 확정한 전표는 반대 전표로 바로잡는다. */
export function JournalEntry(_: P = {}) {
  const [rows, setRows] = useState<Entry[]>([{ id: 1, account: '비품', debit: '1,300,000', credit: '' }, { id: 2, account: '부가세대급금', debit: '130,000', credit: '' }, { id: 3, account: '보통예금', debit: '', credit: '1,400,000' }]);
  const [posted, setPosted] = useState(false);
  const [say, setSay] = useState('');
  const sum = (k: 'debit' | 'credit') => rows.reduce((s, r) => s + (whole(r[k]) ?? 0), 0);
  const d = sum('debit'), c = sum('credit');
  const bad = rows.some((r) => whole(r.debit) === null || whole(r.credit) === null);
  const gap = Math.abs(d - c);
  const ok = !bad && !gap && d > 0;
  const word = bad ? '금액은 숫자로 써 주세요.' : gap ? `${d > c ? '대변이' : '차변이'} ${num(gap)}원 모자라요.` : d ? '차변과 대변이 맞아요.' : '금액을 써 주세요.';
  const set = (r: Entry, k: 'debit' | 'credit', v: string) => setRows(rows.map((x) => (x === r ? { ...x, [k]: v, ...(v ? { [k === 'debit' ? 'credit' : 'debit']: '' } : {}) } : x)));
  const tidy = (r: Entry, k: 'debit' | 'credit') => { const v = whole(r[k]); if (v) setRows(rows.map((x) => (x === r ? { ...x, [k]: num(v) } : x))); };
  return (
    <div className="wc bz">
      <BizHead title="노트북 구입" sub="2026년 12월 22일 · 일반 전표"><span className="wc-badge is-status">{posted ? '확정' : '쓰는 중'}</span></BizHead>
      <table className="bz-table bz-entry">
        <caption className="wc-visually-hidden">분개</caption>
        <thead><tr><th scope="col">계정과목</th><th scope="col" data-num>차변</th><th scope="col" data-num>대변</th><th scope="col"><span className="wc-visually-hidden">빼기</span></th></tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={r.id}>
            <td><select className="ws-select" aria-label={`${i + 1}번째 줄 계정과목`} disabled={posted} value={r.account} onChange={(e) => setRows(rows.map((x) => (x === r ? { ...x, account: e.target.value } : x)))}>{ACCOUNTS.map((a) => <option key={a}>{a}</option>)}</select></td>
            {(['debit', 'credit'] as const).map((k) => <td key={k} data-label={k === 'debit' ? '차변' : '대변'}><input className="wc-input" inputMode="numeric" aria-label={`${i + 1}번째 줄 ${k === 'debit' ? '차변' : '대변'}`} readOnly={posted} value={r[k]} aria-invalid={whole(r[k]) === null || undefined} onChange={(e) => set(r, k, e.target.value)} onBlur={() => tidy(r, k)} /></td>)}
            <td><button className="wc-icon-btn" aria-label={`${i + 1}번째 줄 빼기`} disabled={posted || rows.length <= 2} onClick={() => setRows(rows.filter((x) => x !== r))}><Icon name="close" size={20} /></button></td>
          </tr>
        ))}</tbody>
        <tfoot><tr><th scope="row">합계</th><td data-num>{num(d)}</td><td data-num>{num(c)}</td><td /></tr></tfoot>
      </table>
      {!posted && <button className="wc-btn is-tonal" onClick={() => setRows([...rows, { id: Math.max(...rows.map((r) => r.id)) + 1, account: '소모품비', debit: d < c ? num(gap) : '', credit: d > c ? num(gap) : '' }])}><Icon name="add" size={18} />{gap && !bad ? `모자란 ${num(gap)}원으로 줄 넣기` : '줄 넣기'}</button>}
      <p className="bz-match" data-ok={ok}><Icon name={ok ? 'check_circle' : 'error'} size={20} /><span role="status">{say || word}</span></p>
      <div className="wc-row bz-end">{posted ? <button className="wc-btn is-outline" onClick={() => { setPosted(false); setRows(rows.map((r) => ({ ...r, debit: r.credit, credit: r.debit }))); setSay(''); }}>반대 전표 만들기</button> : <button className="wc-btn is-filled" disabled={!ok} onClick={() => { setPosted(true); setSay('확정했어요. 바로잡으려면 반대 전표를 만드세요.'); }}>확정</button>}</div>
    </div>
  );
}

/* ── 견적서 작성 ── */

type Goods = { id: number; name: string; count: number; price: string };

/** 수량·단가를 고치면 공급가액·세금·합계가 바로 바뀐다. 보내기 전에 받는 곳과 합계를 다시 보인다. */
export function InvoiceForm(_: P = {}) {
  const [to, setTo] = useState('한걸음 상사');
  const [rows, setRows] = useState<Goods[]>([{ id: 1, name: '업무용 노트북', count: 2, price: '1,300,000' }, { id: 2, name: '설치와 설명', count: 1, price: '150,000' }]);
  const [step, setStep] = useState<'edit' | 'check' | 'sent'>('edit');
  const [undo, setUndo] = useState<Goods[] | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const net = rows.reduce((s, r) => s + r.count * (whole(r.price) ?? 0), 0);
  const tax = Math.floor(net / 10);
  const bad = !to.trim() || !rows.length || rows.some((r) => !r.name.trim() || !whole(r.price));
  const set = (r: Goods, v: Partial<Goods>) => { setUndo(null); setRows(rows.map((x) => (x === r ? { ...x, ...v } : x))); };
  const lock = step !== 'edit';
  return (
    <div className="wc bz" ref={root}>
      <BizHead title="견적서" sub="12월 22일 · 1월 5일까지 유효"><span className="wc-badge is-status">{step === 'sent' ? '보냄' : '쓰는 중'}</span></BizHead>
      <label>받는 곳<input className="wc-input" value={to} readOnly={lock} aria-invalid={!to.trim() || undefined} onChange={(e) => setTo(e.target.value)} /></label>
      <ul className="bz-goods">
        {rows.map((r, i) => (
          <li key={r.id}>
            <input className="wc-input" aria-label={`${i + 1}번째 품목 이름`} placeholder="품목 이름" value={r.name} readOnly={lock} onChange={(e) => set(r, { name: e.target.value })} />
            <span className="bz-count" role="group" aria-label={`${i + 1}번째 품목 수량`}><button className="wc-icon-btn" aria-label="하나 빼기" disabled={lock || r.count === 1} onClick={() => set(r, { count: r.count - 1 })}><Icon name="remove" size={20} /></button><output>{r.count}</output><button className="wc-icon-btn" aria-label="하나 더하기" disabled={lock || r.count === 999} onClick={() => set(r, { count: r.count + 1 })}><Icon name="add" size={20} /></button></span>
            <input className="wc-input" inputMode="numeric" aria-label={`${i + 1}번째 품목 단가, 원`} placeholder="단가" value={r.price} readOnly={lock} aria-invalid={whole(r.price) === null || undefined} onChange={(e) => set(r, { price: e.target.value })} onBlur={() => { const v = whole(r.price); if (v) setRows(rows.map((x) => (x === r ? { ...x, price: num(v) } : x))); }} />
            <b>{num(r.count * (whole(r.price) ?? 0))}원</b>
            <button className="wc-icon-btn" aria-label={`${i + 1}번째 품목 빼기`} disabled={lock || rows.length === 1} onClick={() => { setUndo(rows); setRows(rows.filter((x) => x !== r)); requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[data-undo]')?.focus()); }}><Icon name="close" size={20} /></button>
          </li>
        ))}
      </ul>
      {!lock && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => { setUndo(null); setRows([...rows, { id: Math.max(...rows.map((r) => r.id)) + 1, name: '', count: 1, price: '' }]); }}><Icon name="add" size={18} />품목 넣기</button>{undo && <button data-undo className="wc-btn is-text" onClick={() => { setRows(undo); setUndo(null); }}>뺀 품목 되돌리기</button>}</div>}
      <dl className="bz-sum"><div><dt>공급가액</dt><dd>{num(net)}원</dd></div><div><dt>세금 10%</dt><dd>{num(tax)}원</dd></div><div><dt>합계</dt><dd>{num(net + tax)}원</dd></div></dl>
      <small className="wc-muted">세금은 1원 아래를 버려요.</small>
      {step === 'edit' && <div className="wc-row bz-end">{bad && <span className="wc-muted bz-grow">받는 곳, 품목 이름, 단가를 채워 주세요.</span>}<button className="wc-btn is-filled" disabled={bad} onClick={() => setStep('check')}>보내기</button></div>}
      {step === 'check' && <div className="bz-box" role="group" aria-label="보내기 전 확인"><b>{to}에 {num(net + tax)}원 견적서를 보낼까요?</b><p>보낸 뒤에는 고칠 수 없고 새 판을 만들어요.</p><div className="wc-row bz-end"><button className="wc-btn is-text" onClick={() => setStep('edit')}>더 고치기</button><button autoFocus className="wc-btn is-filled" onClick={() => setStep('sent')}>보내기</button></div></div>}
      {step === 'sent' && <div className="wc-row bz-end"><span className="bz-grow" role="status">견적서를 보냈어요.</span><button className="wc-btn is-outline" onClick={() => setStep('edit')}>새 판 만들기</button></div>}
    </div>
  );
}

/* ── 자원 예약표 ── */

const ROOMS = [{ name: '큰 회의실', info: '12명 · 화면' }, { name: '작은 회의실', info: '4명' }, { name: '전화방', info: '1명' }];
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
const NOW = 10;
type Book = { room: number; from: number; to: number; who: string; mine?: boolean };
const BOOKS: Book[] = [{ room: 0, from: 13, to: 15, who: '제품 회의' }, { room: 1, from: 11, to: 12, who: '면담', mine: true }, { room: 1, from: 15, to: 17, who: '잡힘' }, { room: 2, from: 10, to: 11, who: '잡힘' }];

/** 빈 칸을 누르면 시작, 한 번 더 누르면 끝. 사이에 찬 시간이 있으면 새로 시작한다. */
export function RoomBooking(_: P = {}) {
  const [books, setBooks] = useState(BOOKS);
  const [pick, setPick] = useState<{ room: number; from: number; to: number } | null>({ room: 0, from: 11, to: 12 });
  const [tab, setTab] = useState(0);
  const [at, setAt] = useState<[number, number]>([0, 11]);
  const [say, setSay] = useState('');
  const root = useRef<HTMLTableElement>(null);
  const book = (room: number, h: number) => books.find((b) => b.room === room && b.from <= h && h < b.to);
  const press = (room: number, h: number) => {
    const b = book(room, h);
    if (h < NOW) { setSay('지난 시간은 고를 수 없어요.'); return; }
    if (b) { setSay(b.mine ? `내 예약, ${b.from}시부터 ${b.to}시까지예요.` : `${b.from}시부터 ${b.to}시까지 잡혀 있어요.`); return; }
    const from = pick?.room === room ? Math.min(pick.from, h) : h;
    const span = HOURS.filter((x) => x >= from && x <= h);
    const next = pick && pick.room === room && pick.to - pick.from === 1 && h > pick.from && span.every((x) => !book(room, x)) ? { room, from: pick.from, to: h + 1 } : { room, from: h, to: h + 1 };
    setPick(next);
    setSay(`${ROOMS[room].name}, ${next.from}시부터 ${next.to}시까지 골랐어요.`);
  };
  const keys = (e: KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const s = step[e.key];
    if (!s) return;
    e.preventDefault();
    const n: [number, number] = [Math.min(2, Math.max(0, at[0] + s[0])), Math.min(17, Math.max(9, at[1] + s[1]))];
    setAt(n); setTab(n[0]);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-at="${n.join('-')}"]`)?.focus());
  };
  const mine = books.find((b) => b.mine);
  return (
    <div className="wc bz">
      <BizHead title="회의실" sub="12월 22일 화요일" />
      <div className="bz-tabs" role="group" aria-label="보이는 회의실">{ROOMS.map((r, i) => <button key={r.name} className="wc-btn is-text" aria-pressed={tab === i} onClick={() => { setTab(i); setAt([i, at[1]]); }}>{r.name}</button>)}</div>
      <table className="bz-rooms" role="grid" aria-label="회의실 빈 시간" ref={root} onKeyDown={keys}>
        <thead><tr><th scope="col">회의실</th>{HOURS.map((h) => <th key={h} scope="col">{h}시</th>)}</tr></thead>
        <tbody>{ROOMS.map((r, i) => (
          <tr key={r.name} data-tab={tab === i || undefined}>
            <th scope="row">{r.name}<small>{r.info}</small></th>
            {HOURS.map((h) => {
              const b = book(i, h);
              const on = pick?.room === i && pick.from <= h && h < pick.to;
              const word = h < NOW && !b ? '지남' : b ? (b.mine ? '내 예약' : b.who) : on ? '고름' : '비어 있음';
              return <td key={h} role="gridcell" aria-selected={on}><button data-at={`${i}-${h}`} tabIndex={at[0] === i && at[1] === h ? 0 : -1} data-kind={b ? (b.mine ? 'mine' : 'full') : h < NOW ? 'past' : on ? 'on' : undefined} aria-label={`${r.name}, ${h}시, ${word}`} aria-disabled={!!b || h < NOW || undefined} onFocus={() => setAt([i, h])} onClick={() => press(i, h)}><span className="bz-hour">{h}시</span><span>{b && h === b.from ? (b.mine ? '내 예약' : b.who) : on ? <Icon name="check" size={18} /> : ''}</span></button></td>;
            })}
          </tr>
        ))}</tbody>
      </table>
      <span className="wc-muted" role="status">{say}</span>
      <div className="wc-row bz-end">
        <span className="bz-grow">{pick ? <><b>{ROOMS[pick.room].name}</b> {pick.from}시~{pick.to}시</> : '빈 시간을 골라 주세요.'}</span>
        {mine && <button className="wc-btn is-text" onClick={() => { setBooks(books.filter((b) => b !== mine)); setSay(`${ROOMS[mine.room].name} ${mine.from}시 예약을 뺐어요.`); }}>{mine.from}시 내 예약 빼기</button>}
        <button className="wc-btn is-filled" disabled={!pick} onClick={() => { setBooks([...books, { ...pick!, who: '내 예약', mine: true }]); setSay(`${josa(ROOMS[pick!.room].name, '을/를')} ${pick!.from}시부터 ${pick!.to}시까지 잡았어요.`); setPick(null); }}>예약</button>
      </div>
    </div>
  );
}

/* ── 근무 시간표 ── */

const DAYS = ['월', '화', '수', '목', '금'];
const HOLIDAY = 4; // 12월 25일
const LIMIT = 8;
/** "1:30" 과 "1.5" 를 모두 읽는다. 0.5 단위가 아니면 null. */
const hours = (s: string) => { const t = s.trim(); if (!t) return 0; const m = /^(\d{1,2}):([0-5]\d)$/.exec(t); const v = m ? Number(m[1]) + Number(m[2]) / 60 : /^\d{1,2}(\.\d)?$/.test(t) ? Number(t) : NaN; return v <= 24 && Number.isInteger(v * 2) ? v : null; };

/** 일마다 쓴 시간. 적은 것은 바로 저장되고 내기는 따로 한다. */
export function Timesheet(_: P = {}) {
  const [rows, setRows] = useState([{ name: '단어장 제작', cells: ['4', '5', '6', '', ''] }, { name: '고객 문의', cells: ['2', '1:30', '3', '', ''] }, { name: '회의', cells: ['1', '1', '', '', ''] }]);
  const [day, setDay] = useState(1);
  const [sent, setSent] = useState(false);
  const total = (d: number) => rows.reduce((s, r) => s + (hours(r.cells[d]) ?? 0), 0);
  const week = DAYS.reduce((s, _d, i) => s + total(i), 0);
  const over = DAYS.flatMap((d, i) => (total(i) > LIMIT ? [`${d}요일이 ${total(i) - LIMIT}시간 넘었어요.`] : []));
  const bad = rows.some((r) => r.cells.some((c) => hours(c) === null));
  return (
    <div className="wc bz">
      <BizHead title="근무 시간" sub="12월 21일~25일"><span className="wc-badge is-status">{sent ? '냈음' : '쓰는 중'}</span></BizHead>
      <div className="bz-tabs" role="group" aria-label="보이는 요일">{DAYS.map((d, i) => <button key={d} className="wc-btn is-text" aria-pressed={day === i} aria-label={`${d}요일`} onClick={() => setDay(i)}>{d}</button>)}</div>
      <table className="bz-table bz-time">
        <caption className="wc-visually-hidden">일마다 쓴 시간</caption>
        <thead><tr><th scope="col">한 일</th>{DAYS.map((d, i) => <th key={d} scope="col" data-tab={day === i || undefined}>{d} {21 + i}{i === HOLIDAY && <small>휴일</small>}</th>)}<th scope="col">합계</th></tr></thead>
        <tbody>{rows.map((r, n) => (
          <tr key={r.name}><th scope="row">{r.name}</th>
            {r.cells.map((c, i) => <td key={i} data-tab={day === i || undefined} data-off={i === HOLIDAY || undefined}><input className="wc-input" inputMode="decimal" aria-label={`${r.name}, ${DAYS[i]}요일`} readOnly={sent} value={c} aria-invalid={hours(c) === null || undefined} onChange={(e) => setRows(rows.map((x, j) => (j === n ? { ...x, cells: x.cells.map((y, k) => (k === i ? e.target.value : y)) } : x)))} /></td>)}
            <td><b>{r.cells.reduce((s, c) => s + (hours(c) ?? 0), 0)}</b></td></tr>
        ))}</tbody>
        <tfoot><tr><th scope="row">합계</th>{DAYS.map((d, i) => <td key={d} data-tab={day === i || undefined} data-over={total(i) > LIMIT || undefined}>{total(i)}</td>)}<td>{week}</td></tr></tfoot>
      </table>
      <span className={bad || over.length ? 'wc-error' : 'wc-muted'} role="status">{bad ? '시간은 0.5 단위로 써 주세요. 예: 1.5 또는 1:30' : over.join(' ') || (sent ? `이번 주 ${week}시간을 냈어요.` : '적은 시간은 바로 저장돼요.')}</span>
      <div className="wc-row bz-end">{sent ? <button className="wc-btn is-outline" onClick={() => setSent(false)}>돌려받기</button> : <button className="wc-btn is-filled" disabled={bad || !week} onClick={() => setSent(true)}>이번 주 내기</button>}</div>
    </div>
  );
}

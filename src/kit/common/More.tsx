import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { LoadError, Loading, States, useDemoState } from './States';
import './common.css';
import { josa } from './josa';

/*
 * WSDS 0.1.4 명세(Snackbar, Segmented control, Filter chips, Tooltip/Popover, Combobox, Data table)의 공통 예제.
 * 모양은 common.css 의 플랫폼 변수(.ww/.wm/.wn/.wx)를 따른다.
 */

/** 결과 + 되돌리기 1개. 동작이 있으므로 10초 보이고 포인터·초점이 머무르면 멈춘다. */
export function Snackbar({ thumb = false, mac = false }: { thumb?: boolean; mac?: boolean } = {}) {
  const all = ['12월 정산 보고서', '디자인 리뷰 메모', '출장 일정표'];
  const [items, setItems] = useState(thumb ? all.slice(1) : all);
  const [last, setLast] = useState<{ name: string; index: number } | null>(thumb ? { name: all[0], index: 0 } : null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!last || paused || thumb) return;
    const timer = setTimeout(() => setLast(null), 10000);
    return () => clearTimeout(timer);
  }, [last, paused, thumb]);
  const archive = (name: string) => {
    setLast({ name, index: items.indexOf(name) });
    setItems((list) => list.filter((x) => x !== name));
  };
  const undo = () => {
    if (!last) return;
    setItems((list) => [...list.slice(0, last.index), last.name, ...list.slice(last.index)]);
    setLast(null);
  };
  return (
    <div className="wc wc-snack-sample" onKeyDown={(e) => { if (last && (mac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } }}>
      <ul className="wc-card is-list" aria-label="문서">
        {items.map((name) => (
          <li key={name} className="wc-line">
            <Icon name="description" size={20} />
            <span>{name}</span>
            <button className="wc-btn is-text" onClick={() => archive(name)}>
              보관
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="wc-line wc-muted">모든 문서를 보관했어요.</li>}
      </ul>
      <div className="wc-snack-region" role="status" aria-live="polite">
        {last && (
          <div
            className="wc-snack"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <span>{josa(`‘${last.name}’`, '을/를')} 보관했어요.</span>
            <button className="wc-snack-action" onClick={undo}>
              실행 취소
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** 2~5개 보기 중 하나를 즉시 전환. 화살표로 이동하고 항상 하나가 선택된다. */
export function Segmented() {
  const options = [
    { id: 'day', label: '일', total: '42분', note: '오늘 공부 시간' },
    { id: 'week', label: '주', total: '5시간 10분', note: '이번 주 합계' },
    { id: 'month', label: '월', total: '21시간', note: '12월 합계' },
  ];
  const [value, setValue] = useState('week');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + options.length) % options.length;
    setValue(options[n].id);
    refs.current[n]?.focus();
  };
  const cur = options.find((o) => o.id === value)!;
  return (
    <div className="wc wc-seg-sample">
      <div className="wc-seg" role="radiogroup" aria-label="기간">
        {options.map((o, i) => (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="radio"
            aria-checked={o.id === value}
            tabIndex={o.id === value ? 0 : -1}
            onClick={() => setValue(o.id)}
            onKeyDown={(e) => move(e, i)}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="wc-card wc-stat" aria-live="polite">
        <span className="wc-muted">{cur.note}</span>
        <strong>{cur.total}</strong>
      </div>
    </div>
  );
}

const PRODUCTS = [
  { name: '무선 키보드', tags: ['free', 'today'] },
  { name: '노이즈 캔슬링 헤드폰', tags: ['free', 'sale'] },
  { name: '27인치 모니터', tags: ['sale'] },
  { name: 'USB-C 허브', tags: ['free', 'today', 'sale'] },
  { name: '노트북 거치대', tags: ['today'] },
];
const FILTERS = [
  { id: 'free', label: '무료 배송' },
  { id: 'today', label: '오늘 도착' },
  { id: 'sale', label: '할인 중' },
];
/** 여러 조건으로 결과를 좁힌다. 누르면 즉시 반영, 개수 변화를 알린다. */
export function FilterChips() {
  const [on, setOn] = useState<string[]>(['free']);
  const result = PRODUCTS.filter((p) => on.every((t) => p.tags.includes(t)));
  const toggle = (id: string) => setOn((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  return (
    <div className="wc wc-filter-sample">
      <div className="wc-chips" role="group" aria-label="필터">
        {FILTERS.map((f) => (
          <button key={f.id} className="wc-chip" aria-pressed={on.includes(f.id)} onClick={() => toggle(f.id)}>
            {on.includes(f.id) && <Icon name="check" size={18} />}
            {f.label}
          </button>
        ))}
        {on.length > 0 && (
          <button className="wc-btn is-text" onClick={() => setOn([])}>
            모두 지우기
          </button>
        )}
      </div>
      <p className="wc-muted" role="status">
        상품 {result.length}개
      </p>
      <ul className="wc-card is-list" aria-label="상품">
        {result.map((p) => (
          <li key={p.name} className="wc-line">
            <span>{p.name}</span>
            <span className="wc-muted">{p.tags.map((t) => FILTERS.find((f) => f.id === t)!.label).join(' · ')}</span>
          </li>
        ))}
        {result.length === 0 && <li className="wc-line wc-muted">조건에 맞는 상품이 없어요. 필터를 줄여 보세요.</li>}
      </ul>
    </div>
  );
}

/** 아이콘 버튼 이름을 보여주는 Tooltip(지연 후, Esc로 숨김)과 눌러서 여는 Popover(Windows TeachingTip). */
export function TooltipPopover({ thumb = false }: { thumb?: boolean } = {}) {
  const tools = [
    { icon: 'undo' as const, label: '실행 취소 (Ctrl+Z)' },
    { icon: 'redo' as const, label: '다시 실행 (Ctrl+Y)' },
    { icon: 'print' as const, label: '인쇄' },
  ];
  const [tip, setTip] = useState<number | null>(thumb ? 0 : null);
  const [pop, setPop] = useState(thumb);
  const timer = useRef<number | undefined>(undefined);
  const popId = useId();
  const show = (i: number, delay = 500) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTip(i), delay);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setTip(null);
  };
  const anchor = useRef<HTMLButtonElement>(null);
  return (
    <div className="wc wc-tip-sample" onKeyDown={(e) => e.key === 'Escape' && (hide(), pop && (setPop(false), anchor.current?.focus()))}>
      <div className="wc-card wc-toolbar" role="toolbar" aria-label="편집">
        {tools.map((t, i) => (
          <span key={t.icon} className="wc-tip-anchor" onMouseEnter={() => show(i)} onMouseLeave={hide}>
            <button className="wc-icon-btn" aria-label={t.label} aria-describedby={tip === i ? `tip-${i}` : undefined} onFocus={() => show(i, 0)} onBlur={hide}>
              <Icon name={t.icon} size={20} />
            </button>
            {tip === i && (
              <span id={`tip-${i}`} role="tooltip" className="wc-tip">
                {t.label}
              </span>
            )}
          </span>
        ))}
        <span className="wc-tip-anchor is-end">
          <button ref={anchor} className="wc-btn is-tonal" aria-expanded={pop} aria-controls={popId} onClick={() => setPop((v) => !v)}>
            <Icon name="lightbulb" size={18} />새 기능
          </button>
          {pop && (
            <div id={popId} role="dialog" aria-label="새 기능 안내" className="wc-popover">
              <b>자동 저장이 켜졌어요</b>
              <p className="wc-muted">편집할 때마다 클라우드에 저장돼요. 설정에서 끌 수 있어요.</p>
              <div className="wc-row">
                <button className="wc-btn is-filled" onClick={() => (setPop(false), anchor.current?.focus())}>
                  알겠어요
                </button>
              </div>
            </div>
          )}
        </span>
      </div>
      <p className="wc-muted">아이콘에 포인터를 올리거나 Tab으로 초점을 옮기면 이름이 보여요. Tooltip에는 버튼·링크를 넣지 않아요.</p>
    </div>
  );
}

const CITIES = ['서울', '부산', '인천', '대구', '대전', '광주', '울산', '세종', '수원', '창원', '고양', '용인', '성남', '청주', '전주', '천안', '포항', '제주'];
/** 입력하며 많은 선택지를 좁혀 하나를 고른다(WAI-ARIA combobox, 목록 자동완성). */
export function Combobox() {
  const [text, setText] = useState('');
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const id = useId();
  const list = useMemo(() => CITIES.filter((c) => c.includes(text.trim())), [text]);
  const pick = (c: string) => (setValue(c), setText(c), setOpen(false));
  const key = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') (e.preventDefault(), setOpen(true), setActive((a) => Math.min(list.length - 1, open ? a + 1 : 0)));
    else if (e.key === 'ArrowUp') (e.preventDefault(), setActive((a) => Math.max(0, a - 1)));
    else if (e.key === 'Enter' && open && list[active]) (e.preventDefault(), pick(list[active]));
    else if (e.key === 'Escape') (setOpen(false), setText(value));
  };
  return (
    <div className="wc wc-combo-sample">
      <div className="ws-pop-anchor">
      <label>
        출발 도시
        <span className="wc-combo">
          <input
            className="wc-input"
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={open && list[active] ? `${id}-${active}` : undefined}
            value={text}
            placeholder="도시 이름 입력"
            onChange={(e) => (setText(e.target.value), setOpen(true), setActive(0))}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 120)}
            onKeyDown={key}
          />
          <Icon name="arrow_drop_down" size={20} className="wc-combo-caret" />
        </span>
      </label>
      {open && (
        <ul id={`${id}-list`} role="listbox" className="ws-pop" aria-label="도시">
          {list.map((c, i) => (
            <li key={c} id={`${id}-${i}`} role="option" aria-selected={i === active} data-value={c === value} className={'ws-opt' + (i === active ? ' is-active' : '')} onMouseDown={(e) => (e.preventDefault(), pick(c))}>
              {c}
              {c === value && <Icon name="check" size={18} className="ws-opt-end" />}
            </li>
          ))}
          {list.length === 0 && <li className="wc-pop-none wc-muted">맞는 도시가 없어요</li>}
        </ul>
      )}
      </div>
      <p className="wc-muted" role="status">
        {open ? `${list.length}개 도시` : value ? `선택: ${value}` : '15개 이상이면 Select 대신 Combobox를 써요.'}
      </p>
    </div>
  );
}

type Row = { id: number; name: string; team: string; hours: number; status: '완료' | '진행' | '대기' };
const ROWS: Row[] = [
  { id: 1, name: '김하늘', team: '디자인', hours: 32, status: '완료' },
  { id: 2, name: '이도윤', team: '개발', hours: 41, status: '진행' },
  { id: 3, name: '박서연', team: '개발', hours: 27, status: '대기' },
  { id: 4, name: '최민준', team: '기획', hours: 36, status: '진행' },
  { id: 5, name: '정유나', team: '디자인', hours: 18, status: '완료' },
];
const COLS: { key: keyof Row; label: string; num?: boolean }[] = [
  { key: 'name', label: '이름' },
  { key: 'team', label: '팀' },
  { key: 'hours', label: '시간', num: true },
  { key: 'status', label: '상태' },
];
/** 열로 비교하고 정렬·선택한다. 정렬은 머리글 버튼, 선택은 행 체크박스. */
export function DataTable({ thumb = false }: { thumb?: boolean } = {}) {
  const demo = useDemoState();
  const [sort, setSort] = useState<{ key: keyof Row; asc: boolean }>({ key: 'hours', asc: false });
  const [sel, setSel] = useState<number[]>([]);
  const rows = [...ROWS].sort((a, b) => {
    const x = a[sort.key];
    const y = b[sort.key];
    const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'ko');
    return sort.asc ? r : -r;
  });
  const all = sel.length === ROWS.length;
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="작업 시간" shape="table" title="12월 작업 시간" />,
        error: <LoadError what="작업 시간을" heading="12월 작업 시간" retry={demo.back} />,
      }}>
      <div className="wc wc-table-sample">
        <div className="wc-row wc-table-bar">
          <span role="status">{sel.length ? `${sel.length}명 선택됨` : `${ROWS.length}명`}</span>
          <button className="wc-btn is-outline" disabled={!sel.length} onClick={() => setSel([])}>
            선택 해제
          </button>
        </div>
        <div className="wc-card is-list wc-table-wrap">
          <table className="wc-table">
            <caption className="wc-visually-hidden">
              12월 작업 시간, {COLS.find((c) => c.key === sort.key)!.label} {sort.asc ? '오름차순' : '내림차순'} 정렬
            </caption>
            <thead>
              <tr>
                <th scope="col" className="is-check">
                  <label className="wc-tick">
                    <input
                    type="checkbox"
                    aria-label="모두 선택"
                    checked={all}
                    ref={(el) => {
                      if (el) el.indeterminate = sel.length > 0 && !all;
                    }}
                    onChange={() => setSel(all ? [] : ROWS.map((r) => r.id))}
                  />
                  </label>
                </th>
                {COLS.map((c) => (
                  <th
                    key={c.key}
                    scope="col"
                    className={c.num ? 'is-num' : undefined}
                    aria-sort={sort.key === c.key ? (sort.asc ? 'ascending' : 'descending') : undefined}
                  >
                    <button onClick={() => setSort((s) => ({ key: c.key, asc: s.key === c.key ? !s.asc : true }))}>
                      {c.label}
                      {sort.key === c.key && <Icon name={sort.asc ? 'arrow_upward' : 'arrow_downward'} size={16} />}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} aria-selected={sel.includes(r.id)}>
                  <td className="is-check">
                    <label className="wc-tick">
                      <input
                      type="checkbox"
                      aria-label={`${r.name} 선택`}
                      checked={sel.includes(r.id)}
                      onChange={() => setSel((s) => (s.includes(r.id) ? s.filter((x) => x !== r.id) : [...s, r.id]))}
                    />
                    </label>
                  </td>
                  <th scope="row">{r.name}</th>
                  <td>{r.team}</td>
                  <td className="is-num">{r.hours}</td>
                  <td>
                    <span className={`wc-status is-${r.status === '완료' ? 'done' : r.status === '진행' ? 'doing' : 'wait'}`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </States>
  );
}

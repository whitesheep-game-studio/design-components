import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { Platform } from './Actions';
import { AiHead } from './Ai';
import { useWidth } from './Assist';
import { josa } from './josa';
import { useLater } from './later';
import { Say } from './Place';
import { Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './ai.css';
import './basics.css';
import './svc.css';
import './core.css';
import './assist.css';

/*
 * WSDS 1.22.0 읽기와 고르기 도움 12종 가운데 넷.
 * 표 보기 설정, 펼치는 표, 단계별 선택, 양쪽 옮기기.
 * 주문·금액·사람은 모두 지어낸 예시다. 저장하지 않는다.
 */
type P = { thumb?: boolean; platform?: Platform };
const num = (n: number) => n.toLocaleString('ko-KR');

/* ── 표 보기 설정 ── */

export type Column = { id: string; name: string; /** 끌 수 없는 까닭 */ lock?: string };
export type View = { order: string[]; shown: string[]; rows: number; tight: boolean };

/** 적용을 눌러야 표가 바뀐다. 차례는 위로와 아래로 버튼으로 바꾼다. */
export function ViewDialog({ columns, value, first, sheet, windows, onClose, onApply }: { columns: Column[]; value: View; /** 처음 값 */ first: View; sheet?: boolean; windows?: boolean; onClose: () => void; onApply: (v: View) => void }) {
  const id = useId();
  const [draft, setDraft] = useState(value);
  const [say, setSay] = useState('');
  const box = useOverlay<HTMLDivElement>(true, onClose, { initialFocus: 'h3' });
  const list = useRef<HTMLUListElement>(null);
  const cols = draft.order.map((c) => columns.find((x) => x.id === c)!);
  const move = (c: Column, by: number) => {
    const from = draft.order.indexOf(c.id);
    const order = [...draft.order];
    order.splice(from, 1);
    order.splice(from + by, 0, c.id);
    setDraft({ ...draft, order });
    setSay(`${josa(c.name, '을/를')} ${from + by + 1}번째로 옮겼어요.`);
    // 끝에 닿아 막힌 버튼에서는 반대쪽 버튼으로 초점을 옮긴다.
    const end = from + by === 0 || from + by === order.length - 1;
    setTimeout(() => list.current?.querySelector<HTMLElement>(`[data-col="${c.id}"] [data-by="${end ? -by : by}"]`)?.focus());
  };
  const cancel = <button className="wc-btn is-outline" onClick={onClose}>취소</button>;
  const apply = <button className="wc-btn is-filled" onClick={() => onApply(draft)}>적용하기</button>;
  return (
    <div className={`bs-veil${sheet ? ' is-bottom' : ''}`}>
      <div ref={box.ref} onKeyDown={box.onKeyDown} className={`${sheet ? 'bs-sheet' : 'bs-dialog'} as-view`} role="dialog" aria-modal="true" aria-labelledby={`${id}t`}>
        <h3 id={`${id}t`} tabIndex={-1}>표 보기 설정</h3>
        <div className="as-view-body">
          <h4 id={`${id}c`}>보일 열과 차례</h4>
          <ul ref={list} aria-labelledby={`${id}c`}>
            {cols.map((c, i) => (
              <li key={c.id} data-col={c.id}>
                <label><input type="checkbox" checked={draft.shown.includes(c.id)} disabled={!!c.lock} onChange={(e) => setDraft({ ...draft, shown: e.target.checked ? [...draft.shown, c.id] : draft.shown.filter((x) => x !== c.id) })} /><span>{c.name}{c.lock && <small>{c.lock}</small>}</span></label>
                <button className="wc-icon-btn" data-by="-1" aria-label={`${c.name} 위로`} disabled={i === 0} onClick={() => move(c, -1)}><Icon name="arrow_upward" size={20} /></button>
                <button className="wc-icon-btn" data-by="1" aria-label={`${c.name} 아래로`} disabled={i === cols.length - 1} onClick={() => move(c, 1)}><Icon name="arrow_downward" size={20} /></button>
              </li>
            ))}
          </ul>
          <span className="wc-visually-hidden" role="status">{say}</span>
          <label className="ai-field"><span className="co-label">한 번에 볼 줄</span><select className="ws-select" value={draft.rows} onChange={(e) => setDraft({ ...draft, rows: +e.target.value })}>{[5, 10, 20].map((n) => <option key={n} value={n}>{n}줄</option>)}</select></label>
          <label className="as-check"><input type="checkbox" checked={draft.tight} onChange={(e) => setDraft({ ...draft, tight: e.target.checked })} />줄 간격 좁게</label>
          <button className="wc-btn is-text" onClick={() => { setDraft(first); setSay('처음 값으로 바꿨어요. 적용하기를 누르면 표에 반영돼요.'); }}>처음 값으로</button>
          {say.startsWith('처음') && <small>{say}</small>}
        </div>
        <div className="co-foot">{windows ? <>{apply}{cancel}</> : <>{cancel}{apply}</>}</div>
      </div>
    </div>
  );
}

const COLS: Column[] = [{ id: 'no', name: '주문 번호', lock: '어느 주문인지 알아보는 열이라 끌 수 없어요' }, { id: 'who', name: '손님' }, { id: 'item', name: '상품' }, { id: 'sum', name: '금액' }, { id: 'state', name: '진행' }, { id: 'day', name: '주문한 날' }, { id: 'pay', name: '결제 수단' }];
const FIRST: View = { order: COLS.map((c) => c.id), shown: ['no', 'who', 'item', 'sum', 'state'], rows: 5, tight: false };
const ORDERS = Array.from({ length: 24 }, (_, i) => ({ no: `${2048 - i}`, who: ['이하늘', '박바다', '김솔', '최나래'][i % 4], item: ['새벽 원두 2봉', '드립백 한 상자', '머그잔', '콜드브루 1L'][(i * 3) % 4], sum: 96000 - i * 3100, state: ['준비 중', '배송 중', '도착'][i % 3], day: `12월 ${24 - (i % 20)}일`, pay: ['카드', '계좌이체'][i % 2] }));

export function ViewPreferences({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setOpen(s === 'open'); setSay(''); setView(s === 'hidden' ? { ...FIRST, shown: ['no', 'who', 'state'] } : FIRST); });
  const [view, setView] = useState(FIRST);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const cols = view.order.filter((c) => view.shown.includes(c)).map((c) => COLS.find((x) => x.id === c)!);
  const rows = ORDERS.slice(0, thumb ? 4 : view.rows);
  const apply = (v: View) => {
    setView(v); setOpen(false); setBusy(true); setSay('');
    later(700, () => { setBusy(false); setSay(demo.is('failed') ? '' : '표를 바꿨어요. 다음에 열어도 이대로 보여요. (예시)'); });
  };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ open: '설정 열림', hidden: '정렬한 열을 숨김' }}>
      <div className="wc ai co as is-wide">
        <AiHead title="주문" sub={`${ORDERS.length}건 가운데 ${rows.length}건`}><button className="wc-btn is-outline" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="view_column" size={18} />표 보기 설정</button></AiHead>
        {demo.is('failed') && !busy && <Notice title="설정을 저장하지 못했어요" text="지금 표에는 적용됐지만, 다음에 열면 전처럼 보여요." action="다시 저장하기" onAction={() => { demo.back(); setSay('설정을 저장했어요. (예시)'); }} />}
        {!view.shown.includes('sum') && <p className="co-why"><Icon name="sort" size={16} />금액이 큰 것부터 보고 있어요. 금액 열은 숨겨 두었어요.</p>}
        <div className="as-table" tabIndex={thumb ? undefined : 0} role="region" aria-label="주문 표" data-tight={view.tight || undefined}>
          <table>
            <thead><tr>{cols.map((c) => <th key={c.id} scope="col" data-num={c.id === 'sum' || undefined} aria-sort={c.id === 'sum' ? 'descending' : undefined}>{c.name}{c.id === 'sum' && <Icon name="arrow_downward" size={16} />}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r.no}>{cols.map((c) => (c.id === 'no' ? <th key={c.id} scope="row">{r.no}</th> : <td key={c.id} data-num={c.id === 'sum' || undefined}>{c.id === 'sum' ? `${num(r.sum)}원` : r[c.id as 'who']}</td>))}</tr>)}</tbody>
          </table>
        </div>
        {busy && <p className="co-why" role="status">설정을 저장하고 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
        {open && <ViewDialog columns={COLS} value={view} first={FIRST} sheet={platform === 'mobile'} windows={platform === 'windows'} onClose={() => setOpen(false)} onApply={apply} />}
      </div>
    </States>
  );
}

/* ── 펼치는 표 ── */

export type Node = { id: string; name: string; now: number; was: number; kids?: Node[]; /** 하위를 아직 안 받음 */ later?: boolean };
type Line = { node: Node; level: number; up?: string; at: number; of: number };
const find = (list: Node[], id: string): Node | undefined => { for (const n of list) { const hit = n.id === id ? n : find(n.kids ?? [], id); if (hit) return hit; } return undefined; };
const under = (n: Node): Node[] => (n.kids ?? []).flatMap((k) => [k, ...under(k)]);

const BOOK: Node[] = [
  { id: 'sell', name: '매출', now: 12480000, was: 11320000, kids: [{ id: 'drink', name: '음료', now: 8210000, was: 7650000, kids: [{ id: 'coffee', name: '커피', now: 6480000, was: 6100000 }, { id: 'tea', name: '차', now: 1730000, was: 1550000 }] }, { id: 'beans', name: '원두', now: 4270000, was: 3670000 }] },
  { id: 'cost', name: '비용', now: 8930000, was: 9120000, kids: [{ id: 'stuff', name: '재료비', now: 3560000, was: 3410000, kids: [{ id: 'raw', name: '생두', now: 2480000, was: 2300000 }, { id: 'milk', name: '우유', now: 1080000, was: 1110000 }] }, { id: 'pay', name: '인건비', now: 3900000, was: 3900000 }, { id: 'rent', name: '임차료', now: 1470000, was: 1810000 }] },
  { id: 'etc', name: '그 밖의 수입', now: 210000, was: 180000, later: true },
];
const ETC: Node[] = [{ id: 'event', name: '행사 대관', now: 150000, was: 100000 }, { id: 'interest', name: '이자', now: 60000, was: 80000 }];

/** 첫 열에만 들여쓴다. 찾으면 맞는 줄과 그 상위를 함께 보인다. 정렬은 같은 상위 안에서만 한다. */
export function TreeGrid({ name, nodes, open, onOpen, picked, onPick, query = '', big, lost, waiting, onRetry }: { name: string; nodes: Node[]; open: string[]; onOpen: (n: Node, v: boolean) => void; picked: string[]; onPick: (n: Node) => void; query?: string; /** 큰 금액부터 */ big?: boolean; /** 하위를 못 받은 줄 */ lost?: string; waiting?: string; onRetry: (n: Node) => void }) {
  const body = useRef<HTMLTableSectionElement>(null);
  const [at, setAt] = useState('');
  const hit = (n: Node) => !!query && n.name.includes(query);
  const keep = (n: Node): boolean => !query || hit(n) || (n.kids ?? []).some(keep);
  const lines: Line[] = [];
  const walk = (list: Node[], level: number, up?: string) => {
    const rows = list.filter(keep);
    if (big) rows.sort((a, b) => b.now - a.now);
    rows.forEach((node, i) => { lines.push({ node, level, up, at: i + 1, of: rows.length }); if (node.kids && (query || open.includes(node.id))) walk(node.kids, level + 1, node.id); });
  };
  walk(nodes, 1);
  const stop = lines.some((l) => l.node.id === at) ? at : lines[0]?.node.id;
  const go = (id?: string) => { if (!id) return; setAt(id); body.current?.querySelector<HTMLElement>(`tr[data-id="${id}"]`)?.focus(); };
  const keys = (e: KeyboardEvent, l: Line) => {
    if (e.target !== e.currentTarget) return;
    const i = lines.indexOf(l);
    const can = !!l.node.kids || l.node.later;
    const on = open.includes(l.node.id);
    if (e.key === 'ArrowDown') go(lines[i + 1]?.node.id);
    else if (e.key === 'ArrowUp') go(lines[i - 1]?.node.id);
    else if (e.key === 'Home') go(lines[0].node.id);
    else if (e.key === 'End') go(lines[lines.length - 1].node.id);
    else if (e.key === 'ArrowRight') { if (can && !on) onOpen(l.node, true); else if (can) go(lines[i + 1]?.up === l.node.id ? lines[i + 1].node.id : undefined); }
    else if (e.key === 'ArrowLeft') { if (can && on && !query) onOpen(l.node, false); else go(l.up); }
    else if (e.key === ' ') onPick(l.node);
    else return;
    e.preventDefault();
  };
  return (
    <div className="as-table as-tree">
      <table role="treegrid" aria-label={name} aria-multiselectable="true">
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">계정과목</th><th role="columnheader" scope="col" data-num="" aria-sort={big ? 'descending' : undefined}>이번 달</th><th role="columnheader" scope="col" data-num="">지난달</th><th role="columnheader" scope="col" data-num="">차이</th></tr></thead>
        <tbody ref={body} role="rowgroup">
          {lines.map((l) => {
            const n = l.node;
            const can = !!n.kids || n.later;
            const on = !!query || open.includes(n.id);
            const inside = !on ? under(n).filter((k) => picked.includes(k.id)).length : 0;
            const gap = n.now - n.was;
            return [
              <tr key={n.id} role="row" data-id={n.id} data-hit={hit(n) || undefined} tabIndex={stop === n.id ? 0 : -1} aria-level={l.level} aria-posinset={l.at} aria-setsize={l.of} aria-expanded={can ? on : undefined} aria-selected={picked.includes(n.id)} onFocus={() => setAt(n.id)} onKeyDown={(e) => keys(e, l)}>
                <th role="rowheader" scope="row" style={{ paddingInlineStart: (l.level - 1) * 20 }}>
                  <span>
                    {can ? <button className="wc-icon-btn" tabIndex={-1} aria-label={`${n.name} ${on ? '접기' : '펴기'}`} disabled={!!query} onClick={() => { setAt(n.id); onOpen(n, !on); }}><Icon name={on ? 'keyboard_arrow_down' : 'keyboard_arrow_right'} size={20} /></button> : <i />}
                    <label><input type="checkbox" tabIndex={-1} aria-label={`${n.name} 고르기`} checked={picked.includes(n.id)} onChange={() => onPick(n)} />{n.name}{inside > 0 && <small>안에서 {inside}개 고름</small>}</label>
                  </span>
                </th>
                <td role="gridcell" data-num="" data-name="이번 달">{num(n.now)}</td>
                <td role="gridcell" data-num="" data-name="지난달">{num(n.was)}</td>
                <td role="gridcell" data-num="" data-name="차이">{gap > 0 ? '+' : gap < 0 ? '−' : ''}{num(Math.abs(gap))}</td>
              </tr>,
              (waiting === n.id || lost === n.id) && on && <tr key={`${n.id}-m`} role="row" aria-level={l.level + 1}><td role="gridcell" colSpan={4} className="as-tree-say">{waiting === n.id ? <span role="status">{n.name} 안의 항목을 불러오고 있어요.</span> : <><span role="alert">{n.name} 안의 항목을 불러오지 못했어요.</span><button className="wc-btn is-text" aria-label={`${n.name} 안의 항목 다시 불러오기`} onClick={() => onRetry(n)}>다시 불러오기</button></>}</td></tr>,
            ];
          })}
        </tbody>
      </table>
    </div>
  );
}

export function TreeTable({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setQuery(s === 'found' ? '우유' : s === 'none' ? '광고비' : ''); setOpen(s === 'lost' ? ['etc'] : s === 'shut' ? [] : ['sell']); setPicked(s === 'shut' ? ['milk', 'raw'] : []); setLost(s === 'lost' ? 'etc' : ''); });
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(['sell']);
  const [picked, setPicked] = useState<string[]>([]);
  const [big, setBig] = useState(false);
  const [nodes, setNodes] = useState(BOOK);
  const [wait, setWait] = useState('');
  const [lost, setLost] = useState('');
  const later = useLater();
  const load = () => { setLost(''); setWait('etc'); later(900, () => { setWait(''); setNodes((all) => all.map((n) => (n.id === 'etc' ? { ...n, later: false, kids: ETC } : n))); }); };
  const flip = (n: Node, v: boolean) => { setOpen(v ? [...open, n.id] : open.filter((x) => x !== n.id)); if (v && n.later && !lost) load(); };
  const q = query.trim();
  const hits = q ? nodes.flatMap((n) => [n, ...under(n)]).filter((n) => n.name.includes(q)).length : 0;
  const sum = picked.filter((id) => !nodes.some((n) => { const chain = (x: Node, on: boolean): boolean => (x.id === id ? on : (x.kids ?? []).some((k) => chain(k, on || picked.includes(x.id)))); return chain(n, false); })).reduce((a, id) => a + (find(nodes, id)?.now ?? 0), 0);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="계정과목" title="12월 장부" shape="table" /> }} more={{ found: '찾는 중', none: '찾은 것 없음', shut: '접힌 안에 고른 것', lost: '안의 항목을 못 불러옴' }}>
      <div className="wc ai co as is-wide">
        <AiHead title="12월 장부" sub="원 단위 · 상위 금액은 하위를 더한 값" />
        {!thumb && <div className="as-find">
          <div className="co-find"><Icon name="search" size={20} /><input type="search" className="wc-input" aria-label="계정과목 찾기" placeholder="계정과목 찾기" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
          <label className="as-check"><input type="checkbox" checked={big} onChange={(e) => setBig(e.target.checked)} />같은 단계에서 큰 금액부터</label>
        </div>}
        <span className={q && hits ? 'wc-muted' : 'wc-visually-hidden'} role="status">{q && hits ? `${hits}개를 찾았어요. 어디에 속하는지도 함께 보여요.` : ''}</span>
        {q && !hits ? <Message icon="search_off" title={`“${q}” 항목이 없어요`} text="다른 이름으로 찾아보세요." action="찾기 지우기" onAction={() => { setQuery(''); demo.back(); }} /> : <TreeGrid name="12월 장부" nodes={thumb ? nodes.slice(0, 2) : nodes} open={open} onOpen={flip} picked={picked} onPick={(n) => setPicked(picked.includes(n.id) ? picked.filter((x) => x !== n.id) : [...picked, n.id])} query={q} big={big} lost={lost} waiting={wait} onRetry={load} />}
        {picked.length > 0 && !thumb && <p role="status">{picked.length}개 골랐어요 · 이번 달 {num(sum)}원 <small>상위와 하위를 함께 고르면 한 번만 더해요</small></p>}
      </div>
    </States>
  );
}

/* ── 단계별 선택 ── */

export type Branch = { name: string; kids?: Branch[]; later?: boolean };
const paths = (list: Branch[], up: string[] = []): string[][] => list.flatMap((b) => (b.kids ? paths(b.kids, [...up, b.name]) : [[...up, b.name]]));
const LAND: Branch[] = [
  { name: '서울', kids: [{ name: '마포구', kids: [{ name: '합정동' }, { name: '연남동' }, { name: '망원동' }] }, { name: '성동구', kids: [{ name: '성수동' }, { name: '옥수동' }] }, { name: '종로구', kids: [{ name: '부암동' }, { name: '혜화동' }] }] },
  { name: '경기', kids: [{ name: '수원시', kids: [{ name: '영통구' }, { name: '팔달구' }, { name: '장안구' }] }, { name: '성남시', kids: [{ name: '분당구' }, { name: '수정구' }] }] },
  { name: '강원', kids: [{ name: '강릉시', kids: [{ name: '교동' }, { name: '포남동' }] }, { name: '춘천시', kids: [{ name: '효자동' }, { name: '석사동' }] }] },
  { name: '제주', later: true },
];
const JEJU: Branch[] = [{ name: '제주시', kids: [{ name: '애월읍' }, { name: '연동' }] }, { name: '서귀포시', kids: [{ name: '성산읍' }, { name: '중문동' }] }];

type CascProps = { label: string; steps: string[]; options: Branch[]; value: string[]; onChange: (v: string[]) => void; /** 한 단계씩 보인다 */ drill?: boolean; sheet?: boolean; /** 중간까지만 골라도 된다 */ part?: boolean; error?: string; help?: string; blocked?: string; waiting?: boolean; lost?: boolean; onNeed?: (path: string[]) => void; onRetry?: () => void; startOpen?: boolean; startPath?: string[]; startFind?: string };

/** 끝까지 골라야 값이 된다. 앞 단계를 바꾸면 뒤 단계를 비우고 알린다. */
export function Casc({ label, steps, options, value, onChange, drill, sheet, part, error, help, blocked, waiting, lost, onNeed, onRetry, startOpen = false, startPath, startFind = '' }: CascProps) {
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const [path, setPath] = useState(startPath ?? value);
  const [find, setFind] = useState(startFind);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const to = useRef<number | null>(null);
  const close = () => { setOpen(false); setFind(''); setSay(''); };
  const box = useOverlay<HTMLDivElement>(open, close, { trap: !!sheet, initialFocus: '[role="option"][tabindex="0"]' });
  useEffect(() => {
    if (!open || sheet) return;
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node_)) { setOpen(false); setFind(''); } };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open, sheet]);
  // 고르면 다음 단계로, 왼쪽 화살표면 앞 단계로 초점을 옮긴다.
  useLayoutEffect(() => {
    if (to.current === null) return;
    const list = box.ref.current?.querySelector(`[data-step="${to.current}"]`);
    const item = list?.querySelector<HTMLElement>('[aria-selected="true"]') ?? list?.querySelector<HTMLElement>('[role="option"]');
    if (item) { item.focus(); to.current = null; }
  });
  const levels: Branch[][] = [options];
  for (const name of path) { const next = levels[levels.length - 1].find((b) => b.name === name); if (next?.kids) levels.push(next.kids); else break; }
  const pending = path.length > 0 && !!levels[path.length - 1]?.find((b) => b.name === path[path.length - 1])?.later;
  const show = () => { if (open) { close(); return; } setPath(value); setOpen(true); };
  const done = (v: string[]) => { onChange(v); close(); };
  const pick = (b: Branch, step: number) => {
    const next = [...path.slice(0, step), b.name];
    if (!b.kids && !b.later) { done(next); return; }
    const dropped = path.length > step + 1 && path[step] !== b.name;
    setPath(path[step] === b.name ? path : next);
    setSay(`${dropped ? `${path.slice(step + 1).join(', ')} 고른 것은 비웠어요. ` : ''}${b.kids ? `${steps[step + 1]} ${b.kids.length}개에서 고르세요.` : ''}`);
    to.current = step + 1;
    if (b.later) onNeed?.(next);
  };
  const keys = (e: KeyboardEvent, step: number) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')];
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') items[Math.min(items.length - 1, i + 1)]?.focus();
    else if (e.key === 'ArrowUp') items[Math.max(0, i - 1)]?.focus();
    else if (e.key === 'Home') items[0]?.focus();
    else if (e.key === 'End') items[items.length - 1]?.focus();
    else if (e.key === 'Enter' || e.key === ' ' || (e.key === 'ArrowRight' && (levels[step][i]?.kids || levels[step][i]?.later))) pick(levels[step][i], step);
    else if (e.key === 'ArrowLeft' && step > 0) { if (drill) back(); else { to.current = step - 1; setSay(`${steps[step - 1]}로 돌아왔어요.`); } }
    else return;
    e.preventDefault();
  };
  const back = () => { to.current = Math.max(0, levels.length + (pending ? 0 : -2)); setPath(path.slice(0, to.current)); setSay(''); };
  const q = find.trim();
  const found = q ? paths(options).filter((p) => p.some((n) => n.includes(q))) : [];
  const more = waiting ? <p className="as-casc-say" role="status">{josa(path[path.length - 1] ?? '', '을/를')} 불러오고 있어요.</p> : lost ? <div className="as-casc-say"><span role="alert">{path[path.length - 1]} 안을 불러오지 못했어요. {josa(path.join(', '), '은/는')} 고른 채로 두었어요.</span><button className="wc-btn is-text" onClick={onRetry}>다시 불러오기</button></div> : null;
  const column = (list: Branch[], step: number) => {
    const at = Math.max(0, list.findIndex((b) => b.name === path[step]));
    return (
      <ul key={step} data-step={step} role="listbox" aria-label={steps[step]} onKeyDown={(e) => keys(e, step)}>
        {list.map((b, i) => <li key={b.name} role="option" className="ws-opt" tabIndex={i === at ? 0 : -1} aria-selected={path[step] === b.name} onClick={() => pick(b, step)}><span className="ai-grow">{b.name}</span>{b.kids || b.later ? <Icon name="chevron_right" size={20} /> : path[step] === b.name && <Icon name="check" size={20} />}</li>)}
      </ul>
    );
  };
  const last = levels.length - 1;
  const inside = (
    <>
      <div className="co-find"><Icon name="search" size={20} /><input type="search" className="wc-input" aria-label={`${label} 찾기`} placeholder="이름으로 찾기" value={find} onChange={(e) => setFind(e.target.value)} /></div>
      <span className="wc-visually-hidden" role="status">{q ? (found.length ? `${found.length}개를 찾았어요` : '찾은 것이 없어요') : say}</span>
      {!q && say.includes('비웠어요') && <p className="co-why"><Icon name="info" size={16} />{say}</p>}
      {q ? (found.length ? <ul className="as-found" role="list">{found.map((p) => <li key={p.join()}><button className="ws-opt" onClick={() => done(p)}>{p.join(' > ')}</button></li>)}</ul> : <p className="co-none">“{q}”{josa(q, '이/가').slice(q.length)} 들어간 곳이 없어요.</p>) : drill ? (
        <div className="as-drill">
          {path.length > 0 && (last > 0 || pending) && <button className="wc-btn is-text" onClick={back}><Icon name="arrow_back" size={20} />{path.slice(0, pending ? path.length : last).join(' > ')}</button>}
          {pending ? more : column(levels[last], last)}
        </div>
      ) : <div className="as-casc">{levels.map(column)}{pending && more}</div>}
    </>
  );
  const foot = (
    <div className="co-foot">
      {part && path.length > 0 && !q && <button className="wc-btn is-tonal" onClick={() => done(path)}>{path[path.length - 1]}까지 고르기</button>}
      <button className="wc-btn is-outline" onClick={close}>닫기</button>
    </div>
  );
  return (
    <div className="ai-field co-multi" ref={root}>
      <span id={`${id}n`} className="co-label">{label}</span>
      <div className="ws-pop-anchor">
        <button className="ws-select co-shut" aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}n ${id}v`} aria-describedby={`${id}h`} aria-invalid={!!error || undefined} disabled={!!blocked} onClick={show}>
          <span id={`${id}v`} data-hint={!value.length || undefined}>{value.length ? <><span aria-hidden="true">{value.join(' > ')}</span><span className="wc-visually-hidden">{value.join(', ')}</span></> : `${josa(label, '을/를')} 고르세요`}</span><Icon name="arrow_drop_down" size={24} />
        </button>
        {open && !sheet && <div ref={box.ref} onKeyDown={box.onKeyDown} className="ws-pop co-drop as-casc-pop" data-drill={drill || undefined} role="dialog" aria-label={`${label} 고르기`}>{inside}{foot}</div>}
      </div>
      {open && sheet && <div className="bs-veil is-bottom" onPointerDown={(e) => e.target === e.currentTarget && close()}><div ref={box.ref} onKeyDown={box.onKeyDown} className="bs-sheet co-sheet" role="dialog" aria-modal="true" aria-label={`${label} 고르기`}><h3>{label}</h3>{inside}{foot}</div></div>}
      <small id={`${id}h`} className={error ? 'cr-warn' : ''}>{error ?? blocked ?? help}</small>
    </div>
  );
}
type Node_ = globalThis.Node;

export function Cascader({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setValue(s === 'invalid' ? [] : ['경기', '수원시', '영통구']); setLand(LAND); setWait(s === 'wait'); setTried(false); setSay(''); });
  const [value, setValue] = useState(['경기', '수원시', '영통구']);
  const [land, setLand] = useState(LAND);
  const [wait, setWait] = useState(false);
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const root = useRef<HTMLDivElement>(null);
  const width = useWidth(root);
  const none = !value.length && (tried || demo.is('invalid'));
  const load = () => { setWait(true); later(900, () => { setWait(false); setLand((all) => all.map((b) => (b.name === '제주' ? { name: '제주', kids: JEJU } : b))); }); };
  const far = demo.is('wait', 'lost');
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ open: '열림', part: '중간까지만 골라도 됨', wait: '다음 단계 불러오는 중', lost: '다음 단계를 못 불러옴', none: '찾은 것 없음', invalid: '안 고르고 누름', blocked: '쓸 수 없음' }}>
      <div className="wc ai co as" ref={root}>
        <AiHead title="모임 만들기" />
        <Casc key={demo.state} label="활동 지역" steps={['시·도', '시·군·구', '동네']} options={land} value={value} onChange={(v) => { setValue(v); setSay(`${josa(v.join(', '), '을/를')} 골랐어요.`); }} sheet={platform === 'mobile'} drill={platform === 'mobile' || (width > 0 && width < 480)} part={demo.is('part')} error={none ? '활동 지역을 골라 주세요' : undefined} help={demo.is('part') ? '시·군·구까지만 골라도 돼요' : '동네까지 골라 주세요'} blocked={demo.is('blocked') ? '온라인 모임은 지역을 고르지 않아요' : undefined} waiting={wait} lost={demo.is('lost') && !wait} onNeed={load} onRetry={() => { demo.back(); setValue(['경기', '수원시', '영통구']); }} startOpen={!thumb && (far || demo.is('open', 'part', 'none'))} startPath={far ? ['제주'] : demo.is('part') ? ['경기', '수원시'] : undefined} startFind={demo.is('none') ? '하와이' : ''} />
        {!thumb && <button className="wc-btn is-filled" onClick={() => { if (value.length) setSay(`${value.join(' ')}에서 여는 모임을 만들어요. (예시)`); else { setTried(true); root.current?.querySelector<HTMLElement>('.co-shut')?.focus(); } }}>모임 만들기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 양쪽 옮기기 ── */

export type Member = { id: string; name: string; note: string; /** 뺄 수 없는 까닭 */ lock?: string };
const TEAM: Member[] = [['ha', '이하늘', '매장', '만든 사람이라 뺄 수 없어요'], ['ba', '박바다', '매장'], ['so', '김솔', '주방'], ['na', '최나래', '주방'], ['yu', '정유나', '회계'], ['mi', '한미르', '배송'], ['bo', '오보람', '매장'], ['da', '윤다온', '배송'], ['ga', '서가람', '회계'], ['ru', '문루리', '주방']].map(([id, name, note, lock]) => ({ id, name, note, lock }));

/** 목록 하나. 이름과 수를 함께 읽고, 화살표로 옮겨 스페이스로 고른다. */
function Side({ name, people, checked, onCheck, root }: { name: string; people: Member[]; checked: string[]; onCheck: (ids: string[]) => void; root: (el: HTMLUListElement | null) => void }) {
  const id = useId();
  const [find, setFind] = useState('');
  const [at, setAt] = useState(0);
  const q = find.trim();
  const rows = people.filter((p) => !q || p.name.includes(q) || p.note.includes(q));
  const free = rows.filter((p) => !p.lock);
  const here = Math.min(at, Math.max(0, rows.length - 1));
  const flip = (p: Member) => { if (!p.lock) onCheck(checked.includes(p.id) ? checked.filter((x) => x !== p.id) : [...checked, p.id]); };
  const keys = (e: KeyboardEvent) => {
    let next = here;
    if (e.key === 'ArrowDown') next = Math.min(rows.length - 1, here + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, here - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = rows.length - 1;
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (rows[here]) flip(rows[here]); return; } else return;
    e.preventDefault();
    setAt(next);
    e.currentTarget.children[next]?.scrollIntoView({ block: 'nearest' });
  };
  const all = free.length > 0 && free.every((p) => checked.includes(p.id));
  return (
    <div className="as-half">
      <div className="as-half-head"><h4 id={id}>{name} <span>{people.length}명</span></h4>{free.length > 0 && <button className="wc-btn is-text" aria-label={`${name}에서 ${all ? '모두 풀기' : q ? `찾은 ${free.length}명 고르기` : `모두 고르기`}`} onClick={() => onCheck(all ? checked.filter((x) => !free.some((p) => p.id === x)) : [...new Set([...checked, ...free.map((p) => p.id)])])}>{all ? '모두 풀기' : q ? `찾은 ${free.length}명 고르기` : '모두 고르기'}</button>}</div>
      <div className="co-find"><Icon name="search" size={20} /><input type="search" className="wc-input" aria-label={`${name}에서 찾기`} placeholder="이름이나 부서" value={find} onChange={(e) => { setFind(e.target.value); setAt(0); }} /></div>
      <ul ref={root} className="co-opts" role="listbox" aria-multiselectable="true" aria-labelledby={id} tabIndex={0} aria-activedescendant={rows[here] ? `${id}${rows[here].id}` : undefined} onKeyDown={keys}>
        {rows.map((p, i) => <li key={p.id} id={`${id}${p.id}`} role="option" aria-selected={checked.includes(p.id)} aria-disabled={!!p.lock || undefined} className={`ws-opt${i === here ? ' is-active' : ''}`} onClick={() => { setAt(i); flip(p); }}>{p.lock ? <Icon name="lock" size={20} /> : <i className="co-box" data-on={checked.includes(p.id) || undefined} aria-hidden="true">{checked.includes(p.id) && <Icon name="check" size={16} />}</i>}<span className="ai-grow">{p.name}<small>{p.lock ?? p.note}</small></span></li>)}
      </ul>
      {!rows.length && <p className="co-none">{q ? `“${q}”에 맞는 사람이 없어요.` : '아무도 없어요.'}</p>}
    </div>
  );
}

export function TransferList({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setSaved(['ha', 'yu']); setIn_(s === 'limit' ? ['ha', 'yu', 'so', 'na', 'ba'] : s === 'empty' ? TEAM.map((t) => t.id) : s === 'failed' ? ['ha', 'yu', 'so'] : ['ha', 'yu']); setMark([]); setSay(''); setOnly(false); });
  const [saved, setSaved] = useState(['ha', 'yu']);
  const [inside, setIn_] = useState(['ha', 'yu']);
  const [mark, setMark] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [only, setOnly] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const root = useRef<HTMLDivElement>(null);
  const lists = useRef<(HTMLUListElement | null)[]>([]);
  const width = useWidth(root);
  const one = platform === 'mobile' || (width > 0 && width < 560);
  const most = demo.is('limit') ? 5 : 99;
  const left = TEAM.filter((t) => !inside.includes(t.id));
  const right = TEAM.filter((t) => inside.includes(t.id));
  const add = mark.filter((m) => !inside.includes(m));
  const cut = mark.filter((m) => inside.includes(m));
  const plus = inside.filter((x) => !saved.includes(x)).length;
  const minus = saved.filter((x) => !inside.includes(x)).length;
  const over = inside.length + add.length > most;
  const move = (ids: string[], into: boolean) => {
    if (!ids.length || busy || (into && over)) return;
    setIn_(into ? [...inside, ...ids] : inside.filter((x) => !ids.includes(x)));
    setMark(mark.filter((m) => !ids.includes(m)));
    setSay(`${ids.length}명을 ${into ? '담았어요' : '뺐어요'}. 적용하기를 눌러야 저장돼요.`);
    setTimeout(() => lists.current[into ? 0 : 1]?.focus());
  };
  const save = () => { if (busy) return; setBusy(true); setSay(''); later(900, () => { setBusy(false); setSaved(inside); setSay(`바꾼 것을 저장했어요. 이제 ${inside.length}명이 열 수 있어요. (예시)`); }); };
  const diff = [plus && `더한 사람 ${plus}명`, minus && `뺀 사람 ${minus}명`].filter(Boolean).join(', ');
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, empty: null }} more={{ limit: '더 못 담음' }}>
      <div className="wc ai co as is-wide" ref={root}>
        <AiHead title="장부를 열 수 있는 사람" sub={most < 99 ? `많으면 ${most}명` : undefined} />
        {demo.is('failed') && !busy && <Notice title="저장하지 못했어요" text="바꾼 것은 화면에 그대로 있어요." action="다시 저장하기" onAction={() => { const keep = inside; demo.back(); setIn_(keep); save(); }} />}
        {one || thumb ? (
          <>
            {!thumb && <label className="as-check"><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />담은 {inside.length}명만 보기</label>}
            <ul className="as-people" aria-label="사람">
              {TEAM.filter((t) => !only || inside.includes(t.id)).slice(0, thumb ? 4 : undefined).map((t) => {
                const on = inside.includes(t.id);
                const no = !!t.lock || (!on && inside.length >= most) || busy;
                return <li key={t.id}><label><input type="checkbox" checked={on} disabled={no} onChange={() => { setIn_(on ? inside.filter((x) => x !== t.id) : [...inside, t.id]); setSay(''); }} /><span className="ai-grow">{t.name}<small>{t.lock ?? t.note}</small></span></label></li>;
              })}
            </ul>
          </>
        ) : (
          <div className="as-halves">
            <Side name="남은 사람" people={left} checked={mark} onCheck={setMark} root={(el) => { lists.current[0] = el; }} />
            <div className="as-moves">
              <button className="wc-btn is-tonal" disabled={!add.length || over || busy} onClick={() => move(add, true)}>{add.length ? `${add.length}명 담기` : '담기'}<Icon name="arrow_forward" size={18} /></button>
              <button className="wc-btn is-outline" disabled={!cut.length || busy} onClick={() => move(cut, false)}><Icon name="arrow_back" size={18} />{cut.length ? `${cut.length}명 빼기` : '빼기'}</button>
            </div>
            <Side name="담은 사람" people={right} checked={mark} onCheck={setMark} root={(el) => { lists.current[1] = el; }} />
          </div>
        )}
        {(over || inside.length >= most) && <p className="co-why" role="status"><Icon name="info" size={16} />{most}명까지 담을 수 있어요. 더 담으려면 먼저 빼 주세요.</p>}
        {!thumb && <div className="as-apply">
          <span role="status">{diff || '바꾼 것 없음'}</span>
          {diff && !busy && <button className="wc-btn is-text" onClick={() => { setIn_(saved); setMark([]); setSay('바꾸기 전으로 돌렸어요.'); setTimeout(() => (lists.current[0] ?? root.current?.querySelector('input'))?.focus()); }}>바꾸기 전으로</button>}
          <button className="wc-btn is-filled" disabled={!diff} aria-disabled={busy || undefined} onClick={save}>{busy ? '저장하는 중' : '적용하기'}</button>
        </div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

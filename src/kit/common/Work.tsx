import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import { Notice, States, useDemoState } from './States';
import './common.css';
import './work.css';
import { josa } from './josa';

/*
 * WSDS 1.3.0 명세 가운데 업무·상거래 10종의 공통 예제.
 * 이름·금액·날짜는 만든 예시다. 실제 금액과 쿠폰 적용은 서버 값을 쓴다.
 */
type P = { thumb?: boolean };
const won = (n: number) => `${n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('ko-KR')}원`;

const COLUMNS = ['할 일', '하는 중', '완료'];
const LIMIT = 2;
type Card = { id: number; title: string; meta: string; at: number };
const CARDS: Card[] = [
  { id: 1, title: '문제 50개 검수', meta: '하루 · 12월 24일', at: 0 },
  { id: 2, title: '듣기 녹음', meta: '민지 · 12월 26일', at: 0 },
  { id: 3, title: '오답 정리 화면', meta: '도윤 · 오늘', at: 1 },
  { id: 4, title: '표지 그림', meta: '서아 · 12월 23일', at: 1 },
];

/** 끌어 놓기와 옮기기 고르기를 함께 둔다. 좁으면 열 하나만 탭으로 보인다. */
export function KanbanBoard({ thumb = false }: P = {}) {
  const [cards, setCards] = useState(CARDS);
  const [tab, setTab] = useState(0);
  const [over, setOver] = useState<number | null>(null);
  const [undo, setUndo] = useState<{ cards: Card[]; say: string } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const move = (id: number, at: number) => {
    const card = cards.find((c) => c.id === id);
    if (!card || card.at === at) return;
    setUndo({ cards, say: `${card.title}, ${josa(COLUMNS[at], '으로/로')} 이동` });
    setCards([...cards.filter((c) => c.id !== id), { ...card, at }]);
    setTab(at);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-card="${id}"] select`)?.focus());
  };
  return (
    <div className="wc wk" ref={root}>
      <div className="wk-tabs" role="group" aria-label="보이는 열">
        {COLUMNS.map((c, i) => <button key={c} className="wc-btn is-text" aria-pressed={tab === i} onClick={() => setTab(i)}>{c} {cards.filter((x) => x.at === i).length}</button>)}
      </div>
      <div className="wk-board">
        {COLUMNS.map((name, i) => {
          const list = cards.filter((c) => c.at === i);
          const full = i === 1 && list.length > LIMIT;
          return (
            <section key={name} aria-label={`${name}, ${list.length}개`} data-tab={tab === i || undefined} data-over={over === i || undefined}
              onDragOver={(e) => { e.preventDefault(); setOver(i); }} onDragLeave={() => setOver(null)}
              onDrop={(e) => { e.preventDefault(); setOver(null); move(Number(e.dataTransfer.getData('text/plain')), i); }}>
              <h3>{name} <span>{list.length}{i === 1 && ` / ${LIMIT}`}</span></h3>
              {full && <p className="wk-warn"><Icon name="warning" size={16} /> 정한 개수를 넘었어요.</p>}
              <ul>
                {list.map((c) => (
                  <li key={c.id} data-card={c.id} draggable={!thumb} onDragStart={(e) => e.dataTransfer.setData('text/plain', String(c.id))}>
                    <b>{c.title}</b>
                    <span className="wc-muted">{c.meta}</span>
                    <select className="ws-select" aria-label={`${c.title} 옮기기`} value={i} onChange={(e) => move(c.id, Number(e.target.value))}>
                      {COLUMNS.map((x, j) => <option key={x} value={j}>{x}</option>)}
                    </select>
                  </li>
                ))}
                {!list.length && <li className="wk-none">없음</li>}
              </ul>
            </section>
          );
        })}
      </div>
      <div className="wc-row"><span className="wc-muted" role="status">{undo?.say}</span>{undo && <button className="wc-btn is-text" onClick={() => { setCards(undo.cards); setUndo(null); }}>되돌리기</button>}</div>
    </div>
  );
}

type Day = { day: string; items: { time: string; title: string; text: string; icon: IconName; hot?: boolean }[] };
const LOG: Day[] = [
  { day: '오늘', items: [
    { time: '14:20', title: '모의시험 합격', text: '82점 · 합격선 70점', icon: 'star', hot: true },
    { time: '09:05', title: '오답 12개 복습', text: '문법 8개, 어휘 4개', icon: 'refresh' },
  ] },
  { day: '12월 21일', items: [{ time: '21:40', title: '단어장 만듦', text: 'N3 동사 40개', icon: 'add' }] },
];
const OLDER: Day = { day: '12월 18일', items: [{ time: '08:10', title: '학습 시작', text: '하루 20분 목표', icon: 'flag' }] };

/** 최신이 위. 날짜로 묶고 점과 선은 장식으로 숨긴다. */
export function Timeline({ thumb = false }: P = {}) {
  const [more, setMore] = useState(false);
  return (
    <div className="wc wk">
      {[...LOG, ...(more ? [OLDER] : [])].map((g) => (
        <section key={g.day}>
          <h3>{g.day}</h3>
          <ol className="wk-line">
            {g.items.map((x) => (
              <li key={x.time} data-hot={x.hot || undefined}>
                <i aria-hidden="true"><Icon name={x.icon} size={18} filled /></i>
                <div><b>{x.title}</b>{x.hot && <em>중요</em>}<p className="wc-muted">{x.text}</p></div>
                <time>{x.time}</time>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {!thumb && !more && <button className="wc-btn is-tonal" onClick={() => setMore(true)}>이전 기록 더 보기</button>}
      <span className="wc-muted" role="status">{more ? '처음 기록까지 모두 보여요.' : ''}</span>
    </div>
  );
}

const TASKS = [
  { name: '기획', from: 1, to: 4, done: 100 },
  { name: '문제 쓰기', from: 3, to: 9, done: 60, late: 2 },
  { name: '그림', from: 6, to: 12, done: 20 },
  { name: '검수', from: 11, to: 14, done: 0 },
];
const DAYS = 14;
const NOW = 11;

/** 보기 전용 일정. 줄을 위아래로 옮기면 기간과 진행을 글자로 보인다. */
export function GanttChart(_: P = {}) {
  const [on, setOn] = useState(1);
  const say = (t: (typeof TASKS)[number]) => `${t.name}, 12월 ${t.from}일부터 ${t.to}일까지, ${t.done}%${t.late ? `, ${t.late}일 늦음` : ''}`;
  return (
    <div className="wc wk">
      <div className="wc-card wk-gantt" role="listbox" aria-label="12월 제작 일정" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="option"]', orientation: 'vertical', loop: false, onMove: (_, i) => setOn(i) })}>
        <div className="wk-axis" aria-hidden="true"><span>12월</span><div>{[1, 4, 7, 10, 13].map((d) => <small key={d} style={{ left: `${((d - 1) / DAYS) * 100}%` }}>{d}일</small>)}</div></div>
        {TASKS.map((t, i) => (
          <button key={t.name} role="option" aria-selected={on === i} aria-label={say(t)} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>
            <span>{t.name}</span>
            <span className="wk-lane">
              <i className="wk-now" style={{ left: `${((NOW - 0.5) / DAYS) * 100}%` }} />
              <i className="wk-span" data-late={t.late ? true : undefined} style={{ left: `${((t.from - 1) / DAYS) * 100}%`, width: `${((t.to - t.from + 1) / DAYS) * 100}%` }}><i style={{ width: `${t.done}%` }} /></i>
            </span>
          </button>
        ))}
        <p className="wk-key"><i aria-hidden="true" /> 세로선은 오늘(12월 {NOW}일)</p>
      </div>
      <div><b>{TASKS[on].name}</b><p className="wc-muted">12월 {TASKS[on].from}일 ~ {TASKS[on].to}일 · {TASKS[on].done}%{TASKS[on].late && <strong className="wk-late"> · {TASKS[on].late}일 늦음</strong>}</p></div>
    </div>
  );
}

type Note = { id: number; who: string; time: string; text: string; to?: number };
const NOTES: Note[] = [
  { id: 1, who: '하루', time: '1시간 전', text: '3번 보기 설명이 조금 헷갈려요.' },
  { id: 2, who: '민지', time: '40분 전', text: '예문을 하나 더 넣을게요.', to: 1 },
  { id: 3, who: '도윤', time: '10분 전', text: '그림이 좋아요!' },
];
const LOST = '2번 문제 정답이 두 개로 보여요.';

/** 답글은 한 단계만 들여쓴다. 누구에게 답하는지 입력 칸 위에 보인다. */
export function CommentThread({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [notes, setNotes] = useState(NOTES);
  const [to, setTo] = useState<Note | null>(null);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const send = () => {
    if (!text.trim()) return field.current?.focus();
    setNotes([...notes, { id: Date.now(), who: '나', time: '방금', text: text.trim(), to: to?.id }]);
    setSay(to ? `${to.who}에게 답글을 남겼어요.` : '의견을 남겼어요.');
    setText('');
    setTo(null);
    field.current?.focus();
  };
  const show = (n: Note) => (
    <article key={n.id} aria-label={`${n.who}, ${n.time}`}>
      <p className="wk-who"><b>{n.who}</b> <span className="wc-muted">{n.time}</span></p>
      <p>{n.text}</p>
      {n.to === undefined && !thumb && <button className="wc-btn is-text" aria-label={`${n.who}에게 답글`} onClick={() => { setTo(n); field.current?.focus(); }}>답글</button>}
    </article>
  );
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc wk wk-notes">
        <h3>의견 {notes.length}개</h3>
        {notes.filter((n) => n.to === undefined).map((n) => {
          const replies = notes.filter((r) => r.to === n.id);
          return <div key={n.id}>{show(n)}{replies.length > 0 && <div className="wk-replies">{replies.map(show)}</div>}</div>;
        })}
        {demo.is('failed') && (
          <article className="wk-lost" aria-label="보내지 못한 의견">
            <p className="wk-who"><b>나</b> <span className="wc-muted">방금</span></p>
            <p>{LOST}</p>
            <Notice title="의견을 남기지 못했어요" action="다시 남기기" onAction={() => { demo.back(); setNotes([...notes, { id: Date.now(), who: '나', time: '방금', text: LOST }]); setSay('의견을 남겼어요.'); }}>
              <button type="button" className="wc-btn is-text" onClick={() => { demo.back(); setSay('보내지 못한 의견을 지웠어요.'); }}>지우기</button>
            </Notice>
          </article>
        )}
        <form onSubmit={(e) => { e.preventDefault(); send(); }}>
          {to && <p className="wc-muted">{to.who}에게 답글 <button type="button" className="wc-btn is-text" onClick={() => setTo(null)}>취소</button></p>}
          <div className="wk-send"><input ref={field} aria-label={to ? `${to.who}에게 답글 쓰기` : '의견 쓰기'} placeholder="의견 쓰기" value={text} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-filled" type="submit">남기기</button></div>
        </form>
        <span className="wc-muted" role="status">{say}</span>
      </div>
    </States>
  );
}

type Line = { id: number; name: string; option: string; price: number; was?: number; n: number; max: number; icon: IconName };
const CART: Line[] = [
  { id: 1, name: '연필 세트', option: '검정 · 12자루', price: 6000, n: 2, max: 5, icon: 'edit' },
  { id: 2, name: '단어장', option: 'N3 · 줄 노트', price: 8500, was: 9000, n: 1, max: 2, icon: 'menu_book' },
  { id: 3, name: '책갈피', option: '파랑', price: 2000, n: 1, max: 0, icon: 'bookmark' },
];

/** 수량은 1과 재고 사이. 빼면 되돌리고, 품절은 합계에서 빠진다. */
export function CartItem({ thumb = false }: P = {}) {
  const [lines, setLines] = useState(CART);
  const [gone, setGone] = useState<Line[] | null>(null);
  const total = lines.reduce((s, x) => s + (x.max ? x.price * x.n : 0), 0);
  const set = (id: number, n: number) => setLines(lines.map((x) => (x.id === id ? { ...x, n } : x)));
  return (
    <div className="wc wk">
      <ul className="wk-cart">
        {(thumb ? lines.slice(0, 2) : lines).map((x) => (
          <li key={x.id} className="wc-card" data-out={!x.max || undefined}>
            <span className="wk-pic" aria-hidden="true"><Icon name={x.icon} size={28} /></span>
            <div>
              <b>{x.name}</b>
              <p className="wc-muted">{x.option}</p>
              {x.was && <p className="wk-note">가격이 {won(x.was)}에서 {won(x.price)}으로 바뀌었어요.</p>}
              {!x.max && <p className="wk-note">품절이라 합계에서 뺐어요.</p>}
              {x.max > 0 && x.n === x.max && <p className="wk-note">{x.max}개까지 살 수 있어요.</p>}
            </div>
            <button className="wc-icon-btn" aria-label={`${x.name} 빼기`} onClick={() => { setGone(lines); setLines(lines.filter((y) => y.id !== x.id)); }}><Icon name="close" /></button>
            <div className="wk-qty">
              {x.max > 0 ? (
                <span role="group" aria-label={`${x.name} 수량`}>
                  <button className="wc-icon-btn" aria-label={`${x.name} 수량 줄이기`} disabled={x.n <= 1} onClick={() => set(x.id, x.n - 1)}><Icon name="remove" /></button>
                  <b>{x.n}</b>
                  <button className="wc-icon-btn" aria-label={`${x.name} 수량 늘리기`} disabled={x.n >= x.max} onClick={() => set(x.id, x.n + 1)}><Icon name="add" /></button>
                </span>
              ) : <span className="wc-muted">품절</span>}
              <strong>{x.max ? won(x.price * x.n) : '—'}</strong>
            </div>
          </li>
        ))}
      </ul>
      {!lines.length && <p className="wc-muted">담은 상품이 없어요.</p>}
      <p className="wk-total" role="status"><span>합계</span><strong>{won(total)}</strong></p>
      {gone && <div className="wc-row"><span className="wc-muted">상품을 뺐어요.</span><button className="wc-btn is-text" onClick={() => { setLines(gone); setGone(null); }}>되돌리기</button></div>}
    </div>
  );
}

const ORDER = '20261222-0417';

/** 저장된 내역을 그대로 보인다. 할인은 기호와 글자로 함께 쓴다. */
export function Receipt({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(ORDER); setSay('주문 번호를 복사했어요.'); } catch { setSay(`복사하지 못했어요. 주문 번호는 ${ORDER}이에요.`); }
  };
  return (
    <div className="wc wk">
      <section className="wc-card wk-receipt" aria-label="영수증">
        <h3>흰양 문구점</h3>
        <p className="wc-muted">2026년 12월 22일 14:20</p>
        <p className="wk-order">주문 번호 {ORDER} {!thumb && <button className="wc-btn is-text" aria-label="주문 번호 복사" onClick={copy}>복사</button>}</p>
        <table>
          <caption className="wc-visually-hidden">결제 내역</caption>
          <tbody>
            <tr><th scope="row">연필 세트 2개</th><td>{won(12000)}</td></tr>
            <tr><th scope="row">단어장 1개</th><td>{won(8500)}</td></tr>
            <tr className="wk-cut"><th scope="row">쿠폰 할인</th><td>{won(-2000)}</td></tr>
            <tr><th scope="row">배송비</th><td>무료</td></tr>
          </tbody>
          <tfoot><tr><th scope="row">합계</th><td>{won(18500)}</td></tr></tfoot>
        </table>
        <p className="wc-muted">카드 끝 네 자리 1234 · 부가세 1,682원 포함</p>
      </section>
      {!thumb && <button className="wc-btn is-tonal" onClick={() => setSay('영수증을 저장했어요.')}><Icon name="download" size={20} />영수증 저장</button>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const STEPS = ['주문 받음', '포장', '배송 중', '도착'];
const STEP_TIME = ['12월 21일 10:02', '12월 21일 16:30', '12월 22일 08:15', ''];

/** 맨 위 한 문장이 현재 상태다. 늦어지면 이유와 새 시각을 함께 쓴다. */
export function OrderTracker({ thumb = false }: P = {}) {
  const [at, setAt] = useState(2);
  const [late, setLate] = useState(false);
  const done = at === 3;
  return (
    <div className="wc wk">
      <div role="status">
        <h3>{done ? '도착했어요' : late ? '배송이 늦어지고 있어요' : `${STEPS[at]}이에요`.replace('받음이에요', '받았어요').replace('포장이에요', '포장하고 있어요')}</h3>
        <p className="wc-muted">{done ? '문 앞에 두었어요.' : late ? '눈 때문에 늦어요. 새 도착 예정은 내일 낮 12시예요.' : '오늘 오후 6시쯤 도착해요.'}</p>
      </div>
      <ol className="wk-track">
        {STEPS.map((x, i) => {
          const state = i < at || done ? '끝남' : i === at ? (late ? '늦음' : '지금') : '남음';
          return (
            <li key={x} data-state={state} aria-current={i === at ? 'step' : undefined}>
              <i aria-hidden="true">{state === '끝남' && <Icon name="check" size={16} />}{state === '늦음' && '!'}</i>
              <span><b>{x}</b> <small>{state}</small></span>
              {i <= at && STEP_TIME[i] && <time className="wc-muted">{STEP_TIME[i]}</time>}
            </li>
          );
        })}
      </ol>
      {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => { setLate(false); setAt((at + 1) % 4); }}>다음 상태</button><button className="wc-btn is-text" aria-pressed={late} disabled={done} onClick={() => setLate(!late)}>늦어짐 보기</button></div>}
    </div>
  );
}

const COUPONS = [
  { id: 'a', benefit: 2000, name: '첫 주문 할인', rule: '10,000원 이상', min: 10000, left: 2 },
  { id: 'b', benefit: 5000, name: '연말 감사', rule: '30,000원 이상', min: 30000, left: 9 },
];

/** 못 쓰는 쿠폰도 숨기지 않고 필요한 조건을 쓴다. */
export function Coupon({ thumb = false }: P = {}) {
  const [sum, setSum] = useState(20500);
  const [on, setOn] = useState<string | null>(null);
  const picked = COUPONS.find((c) => c.id === on && sum >= c.min);
  return (
    <div className="wc wk">
      <fieldset className="wk-coupons">
        <legend>쓸 쿠폰</legend>
        {COUPONS.map((c) => {
          const lack = c.min - sum;
          return (
            <label key={c.id} data-on={picked?.id === c.id || undefined} data-off={lack > 0 || undefined}>
              <input type="radio" name={thumb ? 'coupon-thumb' : 'coupon'} checked={picked?.id === c.id} disabled={lack > 0} onChange={() => setOn(c.id)} />
              <span><strong>{won(c.benefit)} 할인</strong><b>{c.name}</b><small>{c.rule} · {c.left <= 3 ? <em>{c.left}일 남음</em> : '12월 31일까지'}</small>{lack > 0 && <small className="wk-why">{won(lack)} 더 담으면 쓸 수 있어요.</small>}</span>
            </label>
          );
        })}
      </fieldset>
      <p className="wk-total" role="status"><span>{picked ? `${won(sum)} − ${won(picked.benefit)}` : '낼 금액'}</span><strong>{won(sum - (picked?.benefit ?? 0))}</strong></p>
      {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => setSum(sum > 30000 ? 20500 : 32500)}>{sum > 30000 ? '상품 빼기' : '12,000원 더 담기'}</button><button className="wc-btn is-text" disabled={!picked} onClick={() => setOn(null)}>쿠폰 안 쓰기</button></div>}
    </div>
  );
}

type Point = [number, number];
const pathOf = (s: Point[]) => (s.length === 1 ? `M${s[0]}l.1 0` : `M${s.map((p) => p.join(' ')).join('L')}`);

/** 그리기와 이름 입력 가운데 고른다. 비었으면 확인을 눌렀을 때 이유를 보인다. */
export function SignaturePad({ thumb = false }: P = {}) {
  const [typed, setTyped] = useState(false);
  const [name, setName] = useState('');
  const [ink, setInk] = useState<Point[][]>(thumb ? [[[60, 90], [80, 50], [95, 95], [120, 55], [135, 95], [170, 70], [230, 80]]] : []);
  const [msg, setMsg] = useState({ bad: false, text: '' });
  const drawing = useRef(false);
  const at = (e: PointerEvent<SVGSVGElement>): Point => {
    const b = e.currentTarget.getBoundingClientRect();
    return [Math.round(((e.clientX - b.left) / b.width) * 300), Math.round(((e.clientY - b.top) / b.height) * 140)];
  };
  const empty = typed ? !name.trim() : !ink.length;
  return (
    <div className="wc wk">
      <div><h3>받는 분 서명</h3><p className="wc-muted">물건을 받았다는 확인에만 써요.</p></div>
      <div className="wc-row" role="group" aria-label="서명 방법">
        <button className="wc-btn is-text" aria-pressed={!typed} onClick={() => setTyped(false)}>직접 쓰기</button>
        <button className="wc-btn is-text" aria-pressed={typed} onClick={() => setTyped(true)}>이름 입력</button>
      </div>
      {typed ? (
        <input className="wk-input" aria-label="서명할 이름" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      ) : (
        <>
          <svg className="wk-sign" viewBox="0 0 300 140" preserveAspectRatio="none" role="img" aria-label={`서명 칸, ${ink.length ? `${ink.length}획 씀` : '비어 있음'}`} data-bad={msg.bad || undefined}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drawing.current = true; const p = at(e); setInk((s) => [...s, [p]]); setMsg({ bad: false, text: '' }); }}
            onPointerMove={(e) => { if (!drawing.current) return; const p = at(e); setInk((s) => [...s.slice(0, -1), [...s[s.length - 1], p]]); }}
            onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }}>
            <line x1="20" x2="280" y1="110" y2="110" />
            {ink.map((s, i) => <path key={i} d={pathOf(s)} />)}
          </svg>
          <div className="wc-row"><button className="wc-btn is-text" disabled={!ink.length} onClick={() => setInk(ink.slice(0, -1))}>한 획 되돌리기</button><button className="wc-btn is-text" disabled={!ink.length} onClick={() => setInk([])}>모두 지우기</button></div>
        </>
      )}
      <button className="wc-btn is-filled" onClick={() => setMsg(empty ? { bad: true, text: typed ? '이름을 입력해 주세요.' : '서명을 쓰거나 이름을 입력해 주세요.' } : { bad: false, text: '서명을 받았어요.' })}>확인</button>
      <span className={msg.bad ? 'wc-error' : 'wc-muted'} role="status">{msg.text}</span>
    </div>
  );
}

const PLANS = ['무료', '프리미엄'];
const FACTS: { name: string; v: (string | boolean)[] }[] = [
  { name: '하루 문제', v: ['20개', '제한 없음'] },
  { name: '오답 노트', v: [true, true] },
  { name: '듣기 내려받기', v: [false, true] },
  { name: '기기 수', v: ['1대', '3대'] },
  { name: '어두운 테마', v: [true, true] },
];

/** 있음·없음은 글자로 쓰고, 같은 줄은 숨길 수 있다. */
export function ComparisonTable({ thumb = false }: P = {}) {
  const [only, setOnly] = useState(false);
  const [on, setOn] = useState<number | null>(null);
  const rows = FACTS.filter((f) => !only || f.v[0] !== f.v[1]);
  const text = (v: string | boolean) => (typeof v === 'string' ? v : v ? '✓ 있음' : '– 없음');
  const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOn(null); };
  return (
    <div className="wc wk" onKeyDown={key}>
      <label><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />다른 점만 보기</label>
      <div className="wc-card is-list">
        <table className="wk-compare">
          <caption className="wc-visually-hidden">무료와 프리미엄 비교</caption>
          <thead><tr><th scope="col">기준</th>{PLANS.map((p, i) => <th key={p} scope="col" data-on={on === i || undefined}>{p}</th>)}</tr></thead>
          <tbody>{rows.map((f) => <tr key={f.name} data-diff={f.v[0] !== f.v[1] || undefined}><th scope="row">{f.name}{f.v[0] !== f.v[1] && <small>다름</small>}</th>{f.v.map((v, i) => <td key={i} data-no={v === false || undefined}>{text(v)}</td>)}</tr>)}</tbody>
          {!thumb && <tfoot><tr><td />{PLANS.map((p, i) => <td key={p}><button className={`wc-btn ${on === i ? 'is-filled' : 'is-outline'}`} aria-pressed={on === i} aria-label={`${p} 고르기`} onClick={() => setOn(i)}>{on === i ? '고름' : '고르기'}</button></td>)}</tr></tfoot>}
        </table>
      </div>
      <span className="wc-muted" role="status">{only ? `다른 점 ${rows.length}개` : `기준 ${rows.length}개`}</span>
    </div>
  );
}

import { useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
import { Count } from './Stock';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';

/*
 * WSDS 1.18.0 도서관·독서 8종.
 * 책·지은이·도서관·글은 모두 지어낸 예시다. 책을 찾거나 빌리는 서버를 부르지 않는다.
 */
type P = { thumb?: boolean };

/* ── 도서관마다 있는지 보기 ── */

export type Branch = { id: string; name: string; far: string; shelf?: string; back?: string; line?: number; shut?: string };
const BRANCHES: Branch[] = [
  { id: 'river', name: '은하도서관', far: '걸어서 8분', shelf: '3층 813.7 별', shut: '오늘 오후 8시까지' },
  { id: 'hill', name: '언덕도서관', far: '버스로 15분', back: '1월 3일', line: 2 },
  { id: 'small', name: '골목 작은도서관', far: '걸어서 12분', back: '12월 27일', line: 0, shut: '오늘 쉬는 날' },
];

/** 지금 빌릴 수 있는 곳을 먼저 두고, 책이 꽂힌 자리까지 쓴다. */
export function BookAvailability({ thumb = false, branches = BRANCHES, book = '별을 세는 아이', by = '한누리', onHold }: P & { branches?: Branch[]; book?: string; by?: string; onHold?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [held, setHeld] = useState('');
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const none = demo.is('none');
  const list = none ? branches.map((b) => ({ ...b, shelf: undefined, back: b.back ?? '1월 5일', line: b.line ?? 3 })) : branches;
  const free = list.filter((b) => b.shelf).length;
  const hold = (b: Branch) => { const on = held === b.id; setHeld(on ? '' : b.id); setSay(on ? '예약을 거두었어요.' : `${b.name}에 예약했어요. ${(b.line ?? 0) + 1}번째예요. (예시)`); if (!on) onHold?.(b.id); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '모두 빌려 감' }} show={{ loading: <Loading what="도서관" title={book} />, offline: null, error: <LoadError what="도서관을" heading={book} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={book} sub={`${by} 지음 · ${free ? `지금 ${free}곳에서 빌릴 수 있어요` : '지금은 모두 빌려 갔어요'}`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 10시에 본 것이에요. 그 사이 누가 빌려 갔을 수 있어요." />}
        <ul className="tw-cards">{list.slice(0, thumb ? 2 : undefined).map((b) => <li key={b.id}><div className="ai-answer">
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{b.name}</h4><small>{b.far}{b.shut && ` · ${b.shut}`}</small></div><Mark state={b.shelf ? 'ok' : undefined} icon={b.shelf ? 'check' : 'schedule'}>{b.shelf ? '빌릴 수 있어요' : '빌려 갔어요'}</Mark></div>
          {b.shelf ? <p>책 자리 <b className="fi-shelf">{b.shelf}</b></p> : <p>{b.back}에 돌아와요{b.line ? ` · 앞에 ${b.line}명이 기다려요` : ' · 기다리는 사람이 없어요'}</p>}
          {!thumb && !b.shelf && <button className={`wc-btn tw-start ${held === b.id ? 'is-outline' : 'is-filled'}`} disabled={off || (!!held && held !== b.id)} aria-label={`${b.name} ${held === b.id ? '예약 거두기' : '예약하기'}`} onClick={() => hold(b)}>{held === b.id ? '예약 거두기' : '예약하기'}</button>}
        </div></li>)}</ul>
        {held && !thumb && <p className="wc-muted">한 책은 한 곳에만 예약할 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 빌린 책 ── */

export type Loan = { id: string; book: string; left: number; day: string; wanted?: boolean; more: number };
const LOANS: Loan[] = [{ id: 'a', book: '바다 밑 정원', left: -2, day: '12월 22일', more: 0 }, { id: 'b', book: '작은 빵집의 겨울', left: 2, day: '12월 26일', more: 1 }, { id: 'c', book: '하늘을 읽는 법', left: 9, day: '1월 2일', wanted: true, more: 1 }];

/** 돌려줄 날이 가까운 것이 먼저다. 늘릴 수 없으면 버튼을 끄는 대신 까닭을 쓴다. */
export function LoanList({ thumb = false, loans = LOANS, add = 7, onRenew }: P & { loans?: Loan[]; /** 한 번에 늘어나는 날 */ add?: number; onRenew?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(loans);
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const day = (n: number) => { const d = new Date(2026, 11, 24 + n); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
  const late = list.filter((l) => l.left < 0);
  const why = (l: Loan) => (l.left < 0 ? '늦은 책은 늘릴 수 없어요' : l.wanted ? '기다리는 사람이 있어 늘릴 수 없어요' : !l.more ? '이미 한 번 늘렸어요' : '');
  const renew = (l: Loan) => { setList(list.map((x) => (x.id === l.id ? { ...x, left: x.left + add, day: day(x.left + add), more: x.more - 1 } : x))); setSay(`${josa(`"${l.book}"`, '을/를')} ${day(l.left + add)}까지 볼 수 있어요. (예시)`); onRenew?.(l.id); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="빌린 책" title="빌린 책" />, empty: <Message icon="menu_book" heading="빌린 책" title="지금 빌린 책이 없어요" text="읽고 싶은 책을 찾아보세요." action="책 찾기" onAction={demo.back} />, offline: null, error: <LoadError what="빌린 책을" heading="빌린 책" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`빌린 책 ${list.length}권`} sub={late.length ? `${late.length}권이 늦었어요. 돌려줄 때까지 새로 빌릴 수 없어요.` : '늦은 책이 없어요'} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="돌려줄 날은 볼 수 있어요. 늘리기는 이어지면 할 수 있어요." />}
        <ul className="ai-list">{[...list].sort((a, b) => a.left - b.left).map((l) => <li key={l.id} className="fi-wrap"><span className="fi-book" aria-hidden="true"><Icon name="menu_book" size={24} /></span><span className="ai-grow"><b>{l.book}</b><small>{l.day}까지{why(l) && ` · ${why(l)}`}</small><Mark state={l.left < 0 ? 'bad' : l.left <= 3 ? 'warn' : undefined} icon={l.left < 0 ? 'error' : 'schedule'}>{l.left < 0 ? `${-l.left}일 늦었어요` : l.left === 0 ? '오늘까지예요' : `${l.left}일 남았어요`}</Mark></span>{!thumb && !why(l) && <button className="wc-btn is-outline" disabled={off} aria-label={`${l.book} ${add}일 늘리기`} onClick={() => renew(l)}>{add}일 늘리기</button>}</li>)}</ul>
        {!thumb && late.length > 0 && <p className="wc-muted">문을 닫은 뒤에는 도서관 앞 책 넣는 통에 돌려줄 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 예약한 책 ── */

export type Hold = { id: string; book: string; at: string; state: 'ready' | 'wait'; ahead?: number; until?: string; about?: string };
const HOLDS: Hold[] = [{ id: 'r', book: '밤의 지도', at: '은하도서관 1층 예약 책장 12번', state: 'ready', until: '12월 27일 일요일 오후 6시' }, { id: 'w', book: '별을 세는 아이', at: '언덕도서관', state: 'wait', ahead: 2, about: '4~6주' }];

/** 찾아갈 책이 맨 위다. 거두기 전에 차례를 잃는다고 말하고 되돌릴 수 있게 한다. */
export function HoldList({ thumb = false, holds = HOLDS, onCancel }: P & { holds?: Hold[]; onCancel?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(holds);
  const [ask, setAsk] = useState('');
  const [say, setSay] = useState('');
  const keep = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const off = demo.is('offline');
  const drop = (h: Hold) => { setList(list.filter((x) => x.id !== h.id)); setAsk(''); setSay(`${josa(`"${h.book}"`, '을/를')} 거두었어요. 다시 예약하면 맨 뒤에 서요.`); onCancel?.(h.id); setTimeout(() => title.current?.focus()); };
  const ready = list.filter((h) => h.state === 'ready').length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="예약한 책" title="예약한 책" />, empty: <Message icon="bookmark" heading="예약한 책" title="예약한 책이 없어요" text="누가 빌려 간 책에 예약하면 차례가 될 때 알려 드려요." />, offline: null, error: <LoadError what="예약한 책을" heading="예약한 책" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{ready ? `찾아갈 책이 ${ready}권 있어요` : list.length ? '차례를 기다리고 있어요' : '예약한 책이 없어요'}</h3></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="찾아갈 책의 자리는 볼 수 있어요. 거두기는 이어지면 할 수 있어요." />}
        <ul className="tw-cards">{list.map((h) => <li key={h.id}><div className="ai-answer" data-on={h.state === 'ready' || undefined}>
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{h.book}</h4><p>{h.at}</p></div><Mark state={h.state === 'ready' ? 'ok' : undefined} icon={h.state === 'ready' ? 'check' : 'schedule'}>{h.state === 'ready' ? '왔어요' : `앞에 ${h.ahead}명`}</Mark></div>
          <p>{h.state === 'ready' ? <><b>{h.until}</b>까지 찾아가세요. 지나면 다음 사람에게 가요.</> : `어림잡아 ${h.about} 걸려요. 앞사람이 빨리 돌려주면 당겨져요.`}</p>
          {!thumb && (ask === h.id ? <div className="ai-box" role="group" aria-label={`${h.book} 예약 거두기 확인`}><p><b>예약을 거둘까요?</b><small>{h.state === 'ready' ? '책이 바로 다음 사람에게 가요.' : `지금 ${(h.ahead ?? 0) + 1}번째예요. 다시 예약하면 맨 뒤예요.`}</small></p><div className="wc-row"><button className="wc-btn is-outline" ref={keep} onClick={() => setAsk('')}>그대로 둘래요</button><button className="wc-btn is-text" onClick={() => drop(h)}>거두기</button></div></div>
            : <button className="wc-btn is-text tw-start" disabled={off} aria-label={`${h.book} 예약 거두기`} onClick={() => { setAsk(h.id); setSay(''); setTimeout(() => keep.current?.focus()); }}>예약 거두기</button>)}
        </div></li>)}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 읽은 쪽 적기 ── */

/** 마지막 쪽 하나만 적게 한다. 며칠을 쉬었다고 나무라지 않는다. */
export function ReadingLog({ thumb = false, book = '하늘을 읽는 법', pages = 312, start = 148, onLog }: P & { book?: string; pages?: number; start?: number; onLog?: (page: number) => void } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(start);
  const [draft, setDraft] = useState(start);
  const [undo, setUndo] = useState<number | null>(null);
  const [wait, setWait] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const off = demo.is('offline');
  useWhenOnline(demo, () => { if (wait) { setWait(false); setSay('이어졌어요. 다른 기기에서도 이 쪽부터 읽을 수 있어요. (예시)'); } });
  const pct = Math.round((at / pages) * 100);
  const done = at >= pages;
  const save = () => { setUndo(at); setAt(draft); if (off) setWait(true); onLog?.(draft); const n = draft - at; setSay(draft >= pages ? '' : `${n > 0 ? `${n}쪽 읽었어요.` : `${josa(`${draft}쪽`, '으로/로')} 고쳤어요.`}${off ? ' 이 기기에만 있어요.' : ''}`); if (draft >= pages) setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="읽은 쪽" shape="text" title={book} />, offline: null, error: <LoadError what="읽은 쪽을" heading={book} retry={demo.back} /> }}>
      <div className="wc ai">
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="적는 것은 이 기기에 남아요." />}
        <div className="ai-answer">
          <div><p className="wc-muted">{book}</p><h3 ref={title} tabIndex={-1}>{done ? '다 읽었어요' : `${at}쪽까지 읽었어요`}</h3></div>
          <progress className="cr-meter" max={pages} value={at} aria-label={`${pages}쪽 가운데 ${at}쪽`} />
          <p>{done ? `모두 ${pages}쪽이에요. 12월 9일에 읽기 시작했어요.` : `${pct}% · ${pages - at}쪽 남았어요`}</p>
          {!thumb && !done && <><div className="tw-line fi-wrap"><span className="ai-grow"><label htmlFor={`${id}r`}><b>어디까지 읽었나요?</b></label><small>마지막으로 읽은 쪽</small></span><Count label="마지막으로 읽은 쪽" unit="쪽" value={draft} min={0} max={pages} onSet={setDraft} /></div>
            <input id={`${id}r`} type="range" className="cr-range" min={0} max={pages} value={draft} aria-valuetext={`${draft}쪽`} onChange={(e) => setDraft(Number(e.target.value))} />
            <div className="wc-row"><button className="wc-btn is-filled" disabled={draft === at} onClick={save}>적기</button><button className="wc-btn is-text" onClick={() => setDraft(pages)}>끝까지 읽었어요</button></div></>}
          {done && !thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('느낀 점 쓰기를 열어요. (예시)')}>느낀 점 쓰기</button></div>}
        </div>
        {undo !== null && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setAt(undo); setDraft(undo); setUndo(null); setWait(false); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내 책장 ── */

type Where = 'want' | 'now' | 'done' | 'stop';
export type Shelved = { id: string; book: string; by: string; where: Where; note?: string };
const SHELF: Shelved[] = [{ id: 'a', book: '하늘을 읽는 법', by: '윤새벽', where: 'now', note: '148쪽까지' }, { id: 'b', book: '작은 빵집의 겨울', by: '정다온', where: 'now', note: '20쪽까지' }, { id: 'c', book: '별을 세는 아이', by: '한누리', where: 'want' }, { id: 'd', book: '밤의 지도', by: '서하늘', where: 'want' }, { id: 'e', book: '바다 밑 정원', by: '오가람', where: 'done', note: '12월 11일에 다 읽음' }];
const WHERE: [Where, string][] = [['now', '읽는 중'], ['want', '읽고 싶어요'], ['done', '다 읽었어요'], ['stop', '그만 읽기']];

/** 읽다 만 책에도 자리를 준다. 옮기면 어디로 갔는지 말하고 되돌린다. */
export function BookShelf({ thumb = false, books = SHELF, onMove }: P & { books?: Shelved[]; onMove?: (id: string, to: Where) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(books);
  const [tab, setTab] = useState<Where>('now');
  const [undo, setUndo] = useState<Shelved[] | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const name = (w: Where) => WHERE.find(([k]) => k === w)![1];
  const here = list.filter((b) => b.where === tab);
  const move = (b: Shelved, to: Where) => { setUndo(list); setList(list.map((x) => (x.id === b.id ? { ...x, where: to, note: to === 'done' ? '오늘 다 읽음' : to === 'want' ? undefined : x.note } : x))); setSay(`${josa(`"${b.book}"`, '을/를')} "${name(to)}" 칸으로 옮겼어요.`); onMove?.(b.id, to); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="책장" title="내 책장" />, empty: <Message icon="menu_book" heading="내 책장" title="책장이 비었어요" text="읽고 싶은 책 하나부터 넣어 보세요." action="책 찾기" onAction={demo.back} />, error: <LoadError what="책장을" heading="내 책장" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>내 책장</h3>
        <div className="ai-ways" role="group" aria-label="칸 고르기">{WHERE.slice(0, thumb ? 2 : undefined).map(([k, l]) => <button key={k} className="ai-chip" aria-pressed={tab === k} onClick={() => { setTab(k); setSay(''); }}>{l} {list.filter((b) => b.where === k).length}</button>)}</div>
        {here.length === 0 ? <p className="wc-muted">{tab === 'stop' ? '그만 읽은 책이 없어요. 재미없으면 그만 읽어도 돼요.' : '이 칸에는 책이 없어요.'}</p>
          : <ul className="ai-list">{here.map((b) => <li key={b.id} className="fi-wrap"><span className="fi-book" aria-hidden="true"><Icon name="menu_book" size={24} /></span><span className="ai-grow"><b>{b.book}</b><small>{b.by}{b.note && ` · ${b.note}`}</small></span>{!thumb && <select className="ws-select" aria-label={`${b.book} 옮기기`} value={b.where} onChange={(e) => move(b, e.target.value as Where)}>{WHERE.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>}</li>)}</ul>}
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(undo); setUndo(null); setSay('되돌렸어요.'); setTimeout(() => title.current?.focus()); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 밑줄과 메모 ── */

const TEXT = ['구름은 하늘이 보내는 편지다.', '급한 날에는 짧게, 느긋한 날에는 길게 쓴다.', '우리는 고개를 들지 않아서 읽지 못할 뿐이다.', '오늘 저녁에는 서쪽 하늘에 붉은 글씨가 남았다.'];

/** 문장을 눌러 밑줄을 긋고 메모를 붙인다. 밑줄은 색이 아니라 선으로 보인다. */
export function HighlightNotes({ thumb = false, text = TEXT, source = '윤새벽, 하늘을 읽는 법, 148쪽', onChange }: P & { text?: string[]; source?: string; onChange?: (n: Record<number, string>) => void } = {}) {
  const demo = useDemoState();
  const [marks, setMarks] = useState<Record<number, string>>({ 2: '고개를 들고 걷기' });
  const [at, setAt] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const [undo, setUndo] = useState<Record<number, string> | null>(null);
  const [say, setSay] = useState('');
  const box = useRef<HTMLParagraphElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const put = (n: Record<number, string>) => { setMarks(n); onChange?.(n); };
  const open = (i: number) => { if (at === i) { setAt(null); return; } setAt(i); setDraft(marks[i] ?? ''); setSay(''); setTimeout(() => area.current?.focus()); };
  const shut = (t: string) => { const i = at!; setAt(null); setSay(t); setTimeout(() => box.current?.querySelectorAll('button')[i]?.focus()); };
  const copy = async (i: number) => setSay((await copyText(`${text[i]} (${source})`)) ? '문장과 책 이름을 함께 복사했어요.' : '복사하지 못했어요. 문장을 길게 눌러 골라 주세요.');
  const keys = Object.keys(marks).map(Number).sort((a, b) => a - b);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="글" shape="text" title="밑줄과 메모" />, offline: null, error: <LoadError what="글을" heading="밑줄과 메모" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="밑줄과 메모" sub={thumb ? undefined : '문장을 누르면 밑줄을 긋고 메모를 쓸 수 있어요'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="밑줄과 메모는 이 기기에 남아요. 이어지면 다른 기기에도 보내요." />}
        <p className="fi-page" ref={box}>{text.map((t, i) => <span key={i}><button aria-pressed={i in marks} aria-expanded={at === i} onClick={() => open(i)}>{t}</button> </span>)}</p>
        {at !== null && !thumb && <div className="ai-box" role="group" aria-label="고른 문장"><div className="ai-field"><label htmlFor={`${id}n`}>메모 (안 써도 돼요)</label><textarea id={`${id}n`} ref={area} rows={2} className="wc-input" value={draft} onChange={(e) => setDraft(e.target.value)} /></div>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setUndo(null); put({ ...marks, [at]: draft.trim() }); shut(at in marks ? '메모를 고쳤어요.' : '밑줄을 그었어요.'); }}>{at in marks ? '저장' : '밑줄 긋기'}</button>{at in marks && <button className="wc-btn is-text" onClick={() => { const n = { ...marks }; delete n[at]; setUndo(marks); put(n); shut(marks[at] ? '밑줄과 메모를 지웠어요.' : '밑줄을 지웠어요.'); }}>밑줄 지우기</button>}<button className="wc-btn is-text" onClick={() => shut('')}>닫기</button></div></div>}
        <h4>그은 것 {keys.length}개</h4>
        <ul className="ai-list">{keys.map((i) => <li key={i}><span className="ai-grow"><b>{text[i]}</b>{marks[i] && <small>메모: {marks[i]}</small>}</span>{!thumb && <button className="wc-icon-btn" aria-label={`"${text[i]}" 복사`} onClick={() => copy(i)}><Icon name="content_copy" size={20} /></button>}</li>)}</ul>
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { put(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 글자 보기 설정 ── */

const PAPER = [{ id: 'auto', name: '앱과 같게' }, { id: 'light', name: '밝은 종이' }, { id: 'dark', name: '어두운 종이' }] as const;
const FIRST = { size: 18, line: 1.7, paper: 'auto' as (typeof PAPER)[number]['id'], bold: false };

/** 바꾸는 대로 진짜 문장에서 보인다. 글자는 16~36px, 줄 사이는 1.5배 아래로 내리지 않는다. */
export function ReaderSettings({ thumb = false, text = TEXT, onChange }: P & { text?: string[]; onChange?: (v: typeof FIRST) => void } = {}) {
  const demo = useDemoState();
  const [v, setV] = useState(FIRST);
  const [say, setSay] = useState('');
  const id = useId();
  const put = (n: Partial<typeof FIRST>) => { const x = { ...v, ...n }; setV(x); setSay(''); onChange?.(x); };
  const same = JSON.stringify(v) === JSON.stringify(FIRST);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="보기 설정" shape="text" title="글자 보기" />, failed: null }}>
      <div className="wc ai">
        <h3>글자 보기</h3>
        {demo.is('failed') && <Notice title="설정을 저장하지 못했어요" text="지금 책에는 그대로 보여요. 다시 열면 전 것으로 돌아가요." action="다시 저장" onAction={demo.back} />}
        <div className="fi-paper" data-paper={v.paper} style={{ '--fi-size': `${v.size}px`, '--fi-line': v.line } as CSSProperties} data-bold={v.bold || undefined}><p>{text.slice(0, thumb ? 2 : 3).join(' ')}</p></div>
        {!thumb && <>
          <div className="cr-dial"><div className="tw-top"><label className="ai-grow" htmlFor={`${id}s`}>글자 크기</label><output htmlFor={`${id}s`}>{v.size}</output></div><input id={`${id}s`} type="range" className="cr-range" min={16} max={36} step={2} value={v.size} onChange={(e) => put({ size: Number(e.target.value) })} /></div>
          <div className="cr-dial"><div className="tw-top"><label className="ai-grow" htmlFor={`${id}l`}>줄 사이</label><output htmlFor={`${id}l`}>{v.line.toFixed(1)}배</output></div><input id={`${id}l`} type="range" className="cr-range" min={1.5} max={2.5} step={0.1} value={v.line} aria-valuetext={`${v.line.toFixed(1)}배`} onChange={(e) => put({ line: Number(e.target.value) })} /></div>
          <div className="ai-ways" role="group" aria-label="종이">{PAPER.map((p) => <button key={p.id} className="ai-chip" aria-pressed={v.paper === p.id} onClick={() => put({ paper: p.id })}>{p.name}</button>)}</div>
          <label className="wc-row fa-tick"><input type="checkbox" checked={v.bold} onChange={(e) => put({ bold: e.target.checked })} />글자를 굵게</label>
          <button className="wc-btn is-outline tw-start" disabled={same} onClick={() => { put(FIRST); setSay('처음대로 돌렸어요.'); }}>처음대로</button>
        </>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 읽기 ── */

export type Talk = { id: string; who: string; page: number; text: string };
const TALKS: Talk[] = [{ id: 'a', who: '하늘', page: 40, text: '첫 장에서 할머니가 준 우산이 자꾸 생각나요.' }, { id: 'b', who: '바다', page: 132, text: '비 오는 날 이야기를 읽고 창문을 열어 봤어요.' }, { id: 'c', who: '가람', page: 260, text: '마지막 편지를 쓴 사람이 옆집 아저씨였다니요!' }];

/** 내가 읽은 곳보다 뒤의 이야기는 가려 둔다. 쪽만 알리고, 보고 싶으면 하나씩 연다. */
export function ReadingClub({ thumb = false, talks = TALKS, page = 148, onSend }: P & { talks?: Talk[]; /** 내가 읽은 쪽 */ page?: number; onSend?: (t: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(talks);
  const [open, setOpen] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [say, setSay] = useState('');
  const key = useRef(0);
  const id = useId();
  const off = demo.is('offline');
  const send = () => { const t = draft.trim(); if (!t) return; setList([...list, { id: `me${key.current++}`, who: '나', page, text: t }]); setDraft(''); setSay(`${page}쪽까지 읽은 사람에게 보여요. (예시)`); onSend?.(t); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="이야기" title="함께 읽기" />, empty: <Message icon="forum" heading="함께 읽기" title="아직 이야기가 없어요" text="마음에 남은 문장 하나부터 써 보세요." action="첫 글 쓰기" onAction={demo.back} />, offline: null, error: <LoadError what="이야기를" heading="함께 읽기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="함께 읽기" sub={`나는 ${page}쪽까지 읽었어요. 그 뒤의 이야기는 가려 둬요.`} />
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 글은 여기에 남아요. 이어지면 보내 주세요." />}
        <ul className="ai-list">{[...list].sort((a, b) => a.page - b.page).map((t) => { const hide = t.page > page && !open.includes(t.id); return <li key={t.id} className="fi-wrap"><span className="ai-grow"><small>{t.who} · {t.page}쪽</small>{hide ? <span className="wc-muted">아직 읽지 않은 곳의 이야기예요</span> : <span tabIndex={open.includes(t.id) ? -1 : undefined} id={`${id}${t.id}`}>{t.text}</span>}</span>{hide && !thumb && <button className="wc-btn is-text" aria-label={`${t.who}, ${t.page}쪽 이야기 그래도 보기`} onClick={() => { setOpen([...open, t.id]); setTimeout(() => document.getElementById(`${id}${t.id}`)?.focus()); }}>그래도 보기</button>}{hide && thumb && <Icon name="visibility_off" size={20} />}</li>; })}</ul>
        {!thumb && <div className="ai-field"><label htmlFor={`${id}w`}>{page}쪽까지 읽고 든 생각</label><textarea id={`${id}w`} rows={2} className="wc-input" value={draft} onChange={(e) => setDraft(e.target.value)} /><button className="wc-btn is-filled tw-start" disabled={off || !draft.trim()} onClick={send}>올리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

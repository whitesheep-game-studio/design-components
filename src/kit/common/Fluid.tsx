import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { SPRING, nearest, project, rubberBand, useDrag, useSpring } from './physics';
import './common.css';
import './fluid.css';

/*
 * WSDS 1.7.0 유동 동작(docs/04-patterns/fluid-motion.md)과 초점 구성(focal-composition.md)의 예제 4종.
 * 끌기로 되는 일은 모두 버튼과 키보드로도 된다. 색은 --ws-* 의미 색만 쓴다.
 */
type P = { thumb?: boolean };

const WORDS = [
  ['山', 'やま', '산'], ['水', 'みず', '물'], ['火', 'ひ', '불'], ['木', 'き', '나무'], ['金', 'かね', '돈'], ['土', 'つち', '흙'],
  ['川', 'かわ', '강'], ['空', 'そら', '하늘'],
] as const;

const DETENTS = ['낮게', '중간', '크게'] as const;

/** 뒤 화면을 막지 않는 시트. 끌거나 던져서, 또는 손잡이 버튼·화살표로 높이 세 단계를 오간다. */
export function DetentSheet({ thumb = false }: P = {}) {
  const [level, setLevel] = useState(1);
  const [done, setDone] = useState<string[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const titleId = useId();
  const y = useSpring(0, (value) => { if (sheet.current) sheet.current.style.transform = `translateY(${value}px)`; });
  const points = () => {
    const full = sheet.current?.offsetHeight ?? 0;
    const half = (stage.current?.clientHeight ?? 0) / 2;
    return [full - 104, full - half, 0];
  };
  const go = (next: number, velocity = 0) => {
    const to = Math.max(0, Math.min(2, next));
    setLevel(to);
    y.to(points()[to], velocity ? { velocity, spring: SPRING.momentum } : {});
  };
  const now = useRef(level);
  now.current = level;
  useLayoutEffect(() => {
    if (!stage.current) return;
    const place = () => y.set(points()[now.current]);
    place();
    const watch = new ResizeObserver(place);
    watch.observe(stage.current);
    return () => watch.disconnect();
  }, []);
  const drag = useDrag({
    axis: 'y',
    onStart: () => { y.stop(); return y.value; },
    onMove: (at) => y.set(rubberBand(at, 0, points()[0], sheet.current?.offsetHeight ?? 0)),
    onEnd: (at, velocity) => {
      const all = points();
      go(all.indexOf(nearest(project(at, velocity), all)), velocity);
    },
  });
  return (
    <div ref={stage} className="wc fl fl-stage">
      <div className="fl-behind">
        <p className="wc-muted">오늘의 한자</p>
        <strong className="fl-glyph" lang="ja">{WORDS[done.length % WORDS.length][0]}</strong>
        <p>{done.length ? `${done.length}개 외웠어요` : '아래 목록에서 외운 단어를 눌러요'}</p>
      </div>
      <section ref={sheet} className="fl-sheet" aria-labelledby={titleId} data-level={level}>
        <div className="fl-sheet-head" {...drag}>
          <button
            className="fl-grab"
            aria-label={`목록 높이 ${DETENTS[level]}, 눌러서 바꾸기`}
            onClick={() => go(level === 2 ? 0 : level + 1)}
            onKeyDown={(e) => {
              const step = { ArrowUp: 1, ArrowDown: -1 }[e.key];
              if (step) { e.preventDefault(); go(level + step); }
            }}
          >
            <i />
          </button>
          <h3 id={titleId}>복습할 단어 {WORDS.length}개</h3>
        </div>
        <ul className="fl-words" inert={level === 0} style={{ paddingBottom: level === 1 ? '45%' : undefined }}>
          {WORDS.map(([glyph, kana, meaning]) => {
            const on = done.includes(glyph);
            return (
              <li key={glyph}>
                <button aria-pressed={on} onClick={() => setDone(on ? done.filter((g) => g !== glyph) : [...done, glyph])}>
                  <b lang="ja">{glyph}</b>
                  <span>{meaning}<small lang="ja">{kana}</small></span>
                  <Icon name={on ? 'check_circle' : 'radio_button_unchecked'} filled={on} />
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      {!thumb && <span className="wc-visually-hidden" role="status">목록 높이 {DETENTS[level]}</span>}
    </div>
  );
}

/** 예제 조작 줄. 설명용이며 실제 앱 화면에는 없다. */
function Compare({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="fl-compare">
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

const GAP = 12;

/** 세게 넘기면 관성만큼 여러 장을 건너뛰고, 양 끝에서는 저항한다. */
export function FlickCarousel({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [stops, setStops] = useState<number>(WORDS.length);
  const [plain, setPlain] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useSpring(0, (value) => { if (track.current) track.current.style.transform = `translateX(${value}px)`; });
  const points = () => {
    const card = (track.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
    const limit = Math.max(0, (track.current?.scrollWidth ?? 0) - (view.current?.clientWidth ?? 0));
    const all = WORDS.map((_, i) => -Math.min(i * (card + GAP), limit));
    return all.filter((p, i) => i === 0 || p !== all[i - 1]);
  };
  const go = (next: number, velocity = 0) => {
    const all = points();
    const to = Math.max(0, Math.min(all.length - 1, next));
    setAt(to);
    x.to(all[to], velocity ? { velocity, spring: SPRING.momentum } : {});
  };
  const now = useRef(at);
  now.current = at;
  useLayoutEffect(() => {
    if (!view.current) return;
    const place = () => {
      const all = points();
      const to = Math.min(now.current, all.length - 1);
      setStops(all.length);
      setAt(to);
      x.set(all[to]);
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(view.current);
    return () => watch.disconnect();
  }, []);
  const drag = useDrag({
    axis: 'x',
    onStart: () => { x.stop(); return x.value; },
    onMove: (p) => {
      const all = points();
      x.set(rubberBand(p, all[all.length - 1], 0, view.current?.clientWidth ?? 0));
    },
    onEnd: (p, velocity) => {
      const all = points();
      if (plain) go(all.indexOf(nearest(p, all)));
      else go(all.indexOf(nearest(project(p, velocity), all)), velocity);
    },
  });
  return (
    <div className="wc fl">
      <section aria-roledescription="carousel" aria-label="오늘의 한자" className="fl-carousel">
        <div className="fl-carousel-head">
          <h3>오늘의 한자</h3>
          <span className="wc-muted" role="status">{at + 1} / {stops}</span>
          <button className="wc-icon-btn" aria-label="이전 한자" disabled={at === 0} onClick={() => go(at - 1)}><Icon name="chevron_left" /></button>
          <button className="wc-icon-btn" aria-label="다음 한자" disabled={at === stops - 1} onClick={() => go(at + 1)}><Icon name="chevron_right" /></button>
        </div>
        <div ref={view} className="fl-view" {...drag}>
          <ul ref={track}>
            {WORDS.map(([glyph, kana, meaning]) => (
              <li key={glyph}>
                <b lang="ja">{glyph}</b>
                <span>{meaning}</span>
                <small lang="ja">{kana}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {!thumb && <Compare label="관성 예측 없이 비교" on={plain} onChange={setPlain} />}
    </div>
  );
}

type Book = { id: number; name: string; count: number; pinned?: boolean };
const BOOKS: Book[] = [
  { id: 1, name: 'JLPT N5', count: 80, pinned: true }, { id: 2, name: 'JLPT N4', count: 170 },
  { id: 3, name: 'JLPT N3', count: 370 }, { id: 4, name: '틀린 단어', count: 24 },
];

/** 누른 버튼 모서리에서 커지고, 여는 중에 다시 눌러도 그 자리에서 되돌아간다. */
export function OriginMenu({ thumb = false }: P = {}) {
  const [books, setBooks] = useState(BOOKS);
  const [open, setOpen] = useState<number | null>(thumb ? 1 : null);
  const [undo, setUndo] = useState<{ books: Book[]; name: string } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const run = (book: Book, what: 'pin' | 'copy' | 'remove') => {
    setOpen(null);
    setUndo(null);
    if (what === 'pin') setBooks(books.map((b) => (b === book ? { ...b, pinned: !b.pinned } : b)));
    if (what === 'copy') setBooks([...books, { ...book, id: Math.max(...books.map((b) => b.id)) + 1, name: `${book.name} 사본`, pinned: false }]);
    if (what === 'remove') {
      setUndo({ books, name: book.name });
      setBooks(books.filter((b) => b !== book));
      root.current?.focus();
    }
  };
  return (
    <div ref={root} tabIndex={-1} className="wc fl fl-books">
      <h3>단어장</h3>
      {books.length ? (
        <ul>
          {books.map((book) => (
            <li key={book.id} className="fl-book">
              <button className="fl-press" aria-label={`${book.name}, 한자 ${book.count}자`}>
                <Icon name={book.pinned ? 'bookmark' : 'menu_book'} filled={book.pinned} />
                <b>{book.name}</b>
                <small>{book.count}자</small>
              </button>
              <BookMenu book={book} open={open === book.id} onOpen={(on) => setOpen(on ? book.id : null)} onRun={(what) => run(book, what)} />
            </li>
          ))}
        </ul>
      ) : <p className="wc-muted">단어장이 없어요.</p>}
      <div role="status" className="fl-undo">
        {undo && <><span>「{undo.name}」을 지웠어요</span><button className="wc-btn is-text" onClick={() => { setBooks(undo.books); setUndo(null); root.current?.focus(); }}>되돌리기</button></>}
      </div>
    </div>
  );
}

function BookMenu({ book, open, onOpen, onRun }: { book: Book; open: boolean; onOpen: (open: boolean) => void; onRun: (what: 'pin' | 'copy' | 'remove') => void }) {
  const anchor = useRef<HTMLDivElement>(null);
  const { ref, onKeyDown } = useOverlay<HTMLUListElement>(open, () => onOpen(false), { trap: false });
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  // 0 닫힘 → 1 열림. 버튼 모서리(오른쪽 위)를 기준으로 커진다.
  const grow = useSpring(open ? 1 : 0, (value) => {
    if (!ref.current) return;
    ref.current.style.transform = `scale(${0.5 + value / 2})`;
    ref.current.style.opacity = String(Math.min(1, value * 1.5));
  });
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) grow.set(grow.value);
    grow.to(open ? 1 : 0, { precision: 0.002, onRest: () => { if (!open) setShown(false); } });
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const outside = (e: globalThis.PointerEvent) => { if (!anchor.current?.contains(e.target as Node)) onOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  });
  const item = (what: 'pin' | 'copy' | 'remove', icon: 'bookmark' | 'content_copy' | 'delete', label: string) => (
    <li role="none"><button role="menuitem" tabIndex={-1} className={`ws-opt${what === 'remove' ? ' is-danger' : ''}`} onClick={() => onRun(what)}><Icon name={icon} size={20} />{label}</button></li>
  );
  return (
    <div ref={anchor} className="ws-pop-anchor fl-anchor">
      <button className="wc-icon-btn" aria-label={`${book.name} 메뉴`} aria-haspopup="menu" aria-expanded={open} onClick={() => onOpen(!open)}><Icon name="more_vert" /></button>
      {(open || shown) && (
        <ul ref={ref} role="menu" aria-label={`${book.name} 동작`} className="ws-pop is-end fl-menu" inert={!open}
          onKeyDown={(e) => {
            if (e.key === 'Tab') { onOpen(false); return; }
            onKeyDown(e);
            rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' });
          }}>
          {item('pin', 'bookmark', book.pinned ? '고정 풀기' : '고정')}
          {item('copy', 'content_copy', '사본 만들기')}
          {item('remove', 'delete', '삭제')}
        </ul>
      )}
    </div>
  );
}

const LEVELS = [['N5', '80', '기초'], ['N4', '170', '생활'], ['N3', '370', '일상']] as const;
const FEATURES = [
  ['volume_up', '읽는 소리', '음독과 훈독을 나눠 들어요'],
  ['schedule', '다시 볼 때', '잊을 즈음에 복습 목록에 올라와요'],
  ['cloud_off', '연결 없이', '내려받은 단어장은 어디서나 열려요'],
] as const;

/** 초점 하나, 상자 없는 숫자 줄, 비대칭 배치, 구분선 목록으로 짠 앱 소개 화면. 나쁜 예와 비교한다. */
export function ShowcasePage({ thumb = false }: P = {}) {
  const [wrong, setWrong] = useState(false);
  const [started, setStarted] = useState(false);
  const start = (kind: string, label: ReactNode) => <button className={`wc-btn ${kind}`} onClick={() => setStarted(true)}>{label}</button>;
  return (
    <div className="wc fl fl-show">
      {!thumb && <Compare label="나쁜 예 보기" on={wrong} onChange={setWrong} />}
      {wrong ? (
        <div className="fl-page" data-example="bad" tabIndex={0} role="region" aria-label="앱 소개 나쁜 예">
          <p className="fl-why" role="note">같은 크기 상자 6개와 채운 버튼 6개라 무엇부터 볼지 알 수 없다.</p>
          <div className="fl-wall">
            {[...LEVELS.map(([n, c]) => [n, `${c}자`] as const), ...FEATURES.map(([, t, d]) => [t, d] as const)].map(([t, d]) => (
              <div className="wc-card" key={t}><h4>{t}</h4><p className="wc-muted">{d}</p><button className="wc-btn is-filled">더 보기</button></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="fl-page" data-example="good" tabIndex={0} role="region" aria-label="앱 소개">
          <header className="fl-top"><b>칸지결</b><a className="wc-link" href="#levels" onClick={(e) => { e.preventDefault(); const page = e.currentTarget.closest('.fl-page'); page?.querySelector('.fl-levels')?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>단계 보기</a></header>
          <section className="fl-hero">
            <div>
              <h3>하루 열 자,<br />한자가 읽힌다</h3>
              <p>보고, 듣고, 써 보면서 외워요.</p>
              {start('is-filled', 'N5부터 시작')}
              <p role="status" className="wc-muted">{started ? 'N5 단어장을 열었어요.' : ''}</p>
            </div>
            <div className="fl-shot" aria-hidden="true"><div><strong lang="ja">山</strong><span lang="ja">やま</span><i><em>산</em><em>강</em><em>하늘</em></i></div></div>
          </section>
          <dl className="fl-levels">
            {LEVELS.map(([n, c, d]) => <div key={n}><dt>{n} {d}</dt><dd>{c}<small>자</small></dd></div>)}
          </dl>
          <section className="fl-band">
            <div className="fl-ink" aria-hidden="true" lang="ja">水</div>
            <div><h4>손으로 쓰면 오래 남아요</h4><p>획 순서를 따라 쓰고, 틀린 획만 다시 연습해요.</p></div>
          </section>
          <ul className="fl-open">
            {FEATURES.map(([icon, t, d]) => <li key={t}><Icon name={icon} /><div><b>{t}</b><p className="wc-muted">{d}</p></div></li>)}
          </ul>
          <div className="fl-end">{start('is-tonal', '첫 단어장 열기')}</div>
        </div>
      )}
    </div>
  );
}

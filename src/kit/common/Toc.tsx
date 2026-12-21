import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import './common.css';

/* WSDS 0.3.4 Table of contents — 모든 플랫폼이 같은 목차를 쓴다.
   넓은 화면: 본문 옆 side(스크롤을 따라 현재 위치 강조). 좁은 화면: 오른쪽 아래 버튼 → 검색 가능한 sheet. */

type Entry = { title: string; level: 1 | 2; body: string };
const DOC: Entry[] = [
  { title: '소개', level: 1, body: '하루 열 글자씩, 뜻과 음을 함께 익히는 한자 학습 안내서입니다.' },
  { title: '시작하기', level: 1, body: '처음 실행하면 학습 범위를 고르고 첫 카드부터 바로 시작합니다.' },
  { title: '계정 만들기', level: 2, body: '계정 없이도 쓸 수 있고, 기기를 바꿀 때만 백업 계정을 연결합니다.' },
  { title: '첫 카드', level: 2, body: '카드를 넘기면 본 것으로 기록되고, 이해했는지는 따로 고릅니다.' },
  { title: '매일 학습', level: 1, body: '새 카드와 복습 카드가 섞여 나옵니다.' },
  { title: '복습 주기', level: 2, body: '틀린 카드는 하루 뒤, 맞힌 카드는 점점 길게 다시 나옵니다.' },
  { title: '학습량 정하기', level: 2, body: '설정에서 하루 5~20자로 바꿀 수 있습니다.' },
  { title: '시험 대비', level: 1, body: '급수별 범위만 모아 모의시험을 봅니다.' },
  { title: '단어장', level: 1, body: '별표한 카드가 단어장에 모입니다.' },
  { title: '설정', level: 1, body: '언어·테마·글꼴·글자 크기를 바꿉니다.' },
  { title: '글꼴', level: 2, body: '시스템 서체 또는 Pretendard. 깨지는 글자는 대체 글꼴로 보입니다.' },
  { title: '테마', level: 2, body: '시스템 설정을 따르거나 라이트·다크를 고릅니다.' },
  { title: '문의', level: 1, body: '앱 정보에서 의견을 보내 주세요.' },
];
const SEARCH_FROM = 12;

export function TableOfContents({ wide: initialWide = true, thumb = false }: { wide?: boolean; thumb?: boolean } = {}) {
  const id = useId();
  const [wide, setWide] = useState(initialWide);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(thumb && !initialWide);
  const [q, setQ] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLOListElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const restore = useRef(false);
  const heading = (i: number) => document.getElementById(`${id}-h${i}`);

  const onScroll = () => {
    const box = body.current;
    if (!box) return;
    const top = box.getBoundingClientRect().top;
    let cur = 0;
    DOC.forEach((_, i) => {
      const h = heading(i);
      if (h && h.getBoundingClientRect().top - top <= 24) cur = i;
    });
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) cur = DOC.length - 1;
    setCurrent(cur);
  };
  // 목차 상자 안에서만 현재 항목이 보이게 따라간다(본문은 움직이지 않음).
  useEffect(() => {
    const list = nav.current;
    const item = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 8;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 8;
  }, [current, wide]);
  useEffect(() => {
    if (open && !thumb) (search.current ?? nav.current?.querySelector<HTMLElement>('[aria-current]'))?.focus();
    if (!open && restore.current) {
      restore.current = false;
      trigger.current?.focus();
    }
  }, [open, thumb]);

  const go = (i: number) => {
    const box = body.current;
    const h = heading(i);
    if (!box || !h) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    box.scrollTo({ top: h.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' });
    setCurrent(i);
    if (!wide) {
      setOpen(false);
      setQ('');
    }
    h.focus({ preventScroll: true });
  };
  const close = () => {
    setOpen(false);
    setQ('');
    restore.current = true;
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
  };
  const query = q.trim();
  const shown = DOC.map((d, i) => ({ ...d, i })).filter((d) => !query || d.title.includes(query));
  const list = (
    <ol ref={nav} className="wc-toc-list">
      {shown.map((d) => (
        <li key={d.i} className={d.level === 2 ? 'sub' : undefined}>
          <a
            href={`#${id}-h${d.i}`}
            aria-current={d.i === current ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              go(d.i);
            }}
          >
            {d.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className={'wc-toc' + (wide ? ' side' : ' narrow') + (thumb ? ' thumb' : '')}>
      {!thumb && (
        <div className="wc-tk-mode wc-toc-mode" role="group" aria-label="화면 폭">
          <button
            type="button"
            aria-pressed={wide}
            onClick={() => {
              setWide(true);
              setOpen(false);
            }}
          >
            넓은 화면 · side
          </button>
          <button type="button" aria-pressed={!wide} onClick={() => setWide(false)}>
            좁은 화면 · sheet
          </button>
        </div>
      )}
      <div className="wc-toc-frame">
        <div ref={body} className="wc-toc-body" onScroll={onScroll}>
          <h2>한자 학습 안내</h2>
          {DOC.map((d, i) =>
            d.level === 1 ? (
              <section key={i}>
                <h3 id={`${id}-h${i}`} tabIndex={-1}>
                  {d.title}
                </h3>
                <p>{d.body}</p>
              </section>
            ) : (
              <section key={i} className="sub">
                <h4 id={`${id}-h${i}`} tabIndex={-1}>
                  {d.title}
                </h4>
                <p>{d.body}</p>
              </section>
            ),
          )}
        </div>
        {wide ? (
          <nav className="wc-toc-side" aria-label="목차">
            <b>목차</b>
            {list}
          </nav>
        ) : (
          <>
            {!open && (
              <button ref={trigger} type="button" className="wc-toc-trigger" aria-expanded={open} aria-controls={`${id}-sheet`} onClick={() => setOpen(true)}>
                <Icon name="toc" size={24} />
                목차
              </button>
            )}
            {open && (
              <div className="wc-toc-scrim" onClick={close}>
                <div
                  id={`${id}-sheet`}
                  className="wc-toc-sheet"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={`${id}-t`}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={onKey}
                >
                  <div className="wc-toc-sheet-head">
                    <b id={`${id}-t`}>목차</b>
                    <button type="button" className="wc-toc-close" aria-label="목차 닫기" onClick={close}>
                      <Icon name="close" size={24} />
                    </button>
                  </div>
                  {DOC.length >= SEARCH_FROM && (
                    <label className="wc-ic-search">
                      <Icon name="search" size={20} />
                      <input ref={search} value={q} onChange={(e) => setQ(e.target.value)} placeholder="제목 찾기" aria-label="목차에서 찾기" />
                    </label>
                  )}
                  <nav aria-label="목차">{shown.length ? list : <p className="wc-toc-empty">“{query}” 제목이 없어요.</p>}</nav>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

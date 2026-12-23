import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

/*
 * WSDS 0.1.7 명세(Text field, Textarea, Breadcrumb, Pagination, Accordion, Badge·Icon button, Skeleton, Tag, Carousel)의 공통 예제.
 * 모양은 common.css 의 플랫폼 변수(.ww/.wm/.wn/.wx)를 따른다.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 라벨은 늘 위에 보이고, 오류는 칸을 떠날 때 검사해 고치는 즉시 지운다. 여러 줄은 글자 수를 보인다. */
export function FormFields() {
  const id = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('mina@');
  const [touched, setTouched] = useState({ name: false, email: true });
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [memo, setMemo] = useState('');
  const [sent, setSent] = useState(false);
  const limit = 120;
  const nameErr = touched.name && !name.trim() ? '이름을 입력해 주세요.' : '';
  const emailErr = touched.email && !EMAIL.test(email) ? '이메일 형식이 아니에요. 예: mina@example.com' : '';
  const over = memo.length > limit;
  const submit = () => {
    setTouched({ name: true, email: true });
    setSent(!!name.trim() && EMAIL.test(email) && !over);
  };
  return (
    <form className="wc wc-form" noValidate onSubmit={(e) => (e.preventDefault(), submit())}>
      <div className="wc-field">
        <label htmlFor={`${id}-n`}>이름 (필수)</label>
        <input
          id={`${id}-n`}
          className="wc-input"
          value={name}
          autoComplete="name"
          aria-invalid={!!nameErr}
          aria-describedby={`${id}-ne`}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        />
        <span id={`${id}-ne`} className="wc-error">
          {nameErr && <Icon name="error" size={16} />}
          {nameErr}
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={`${id}-e`}>이메일 (필수)</label>
        <input
          id={`${id}-e`}
          className="wc-input"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          aria-invalid={!!emailErr}
          aria-describedby={`${id}-ee`}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        <span id={`${id}-ee`} className="wc-error">
          {emailErr && <Icon name="error" size={16} />}
          {emailErr}
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={`${id}-r`}>회원 번호</label>
        <input id={`${id}-r`} className="wc-input is-fixed" readOnly value="WS-2048" aria-describedby={`${id}-rh`} />
        <span id={`${id}-rh`} className="wc-muted">
          가입할 때 정해져서 고칠 수 없어요. 골라서 복사할 수는 있어요.
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={`${id}-p`}>비밀번호</label>
        <span className="wc-affix">
          <input
            id={`${id}-p`}
            className="wc-input"
            type={show ? 'text' : 'password'}
            autoComplete="new-password"
            value={pw}
            aria-describedby={`${id}-ph`}
            onChange={(e) => setPw(e.target.value)}
          />
          <button
            type="button"
            className="wc-icon-btn"
            aria-label={show ? '비밀번호 숨기기' : '비밀번호 보기'}
            aria-pressed={show}
            onClick={() => setShow(!show)}
          >
            <Icon name={show ? 'visibility_off' : 'visibility'} size={20} />
          </button>
        </span>
        <span id={`${id}-ph`} className="wc-muted">
          8자 이상, 숫자 포함
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={`${id}-m`}>문의 내용</label>
        <textarea
          id={`${id}-m`}
          className="wc-input wc-textarea"
          rows={3}
          value={memo}
          aria-invalid={over}
          aria-describedby={`${id}-mc`}
          onChange={(e) => setMemo(e.target.value)}
        />
        <span id={`${id}-mc`} className={over ? 'wc-error wc-count' : 'wc-muted wc-count'}>
          {over ? `${memo.length - limit}자 넘었어요 · ` : ''}
          {memo.length} / {limit}
        </span>
      </div>
      <div className="wc-row">
        <button className="wc-btn is-filled">보내기</button>
        <span role="status" className="wc-muted">
          {sent ? '보냈어요.' : ''}
        </span>
      </div>
    </form>
  );
}

/** 3단계 이상에서만. 길면 가운데를 … 로 접고, 현재 위치는 링크가 아니다. */
export function Breadcrumb({ path = false }: { thumb?: boolean; path?: boolean } = {}) {
  const all = ['내 드라이브', '디자인', '2026', '앱 리뉴얼', '화면 시안', '설정 화면'];
  const [cut, setCut] = useState(true);
  const [at, setAt] = useState(all.length - 1);
  const trail = all.slice(0, at + 1);
  const shown = cut && trail.length > 4 ? [trail[0], '…', ...trail.slice(-2)] : trail;
  return (
    <div className="wc">
      <nav aria-label="현재 위치" className={path ? 'wc-crumbs is-path' : 'wc-crumbs'}>
        <ol>
          {shown.map((name, i) => {
            const last = i === shown.length - 1;
            return (
              <li key={name + i}>
                {name === '…' ? (
                  <button className="wc-crumb" aria-label={`숨긴 단계 ${trail.length - 3}개 보기`} onClick={() => setCut(false)}>
                    …
                  </button>
                ) : last ? (
                  <span aria-current="page">{name}</span>
                ) : (
                  <button className="wc-crumb" onClick={() => (setAt(all.indexOf(name)), setCut(true))}>
                    {path && <Icon name="folder" size={16} />}
                    {name}
                  </button>
                )}
                {!last && <Icon name="chevron_right" size={16} />}
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="wc-card">
        <h3 className="wc-title">{trail[trail.length - 1]}</h3>
        <p className="wc-muted">{at < all.length - 1 ? `하위 항목 ${all.length - 1 - at}단계가 더 있어요.` : '파일 12개'}</p>
        {at < all.length - 1 && (
          <button className="wc-btn is-text" onClick={() => setAt(at + 1)}>
            {all[at + 1]} 열기
          </button>
        )}
      </div>
    </div>
  );
}

function pages(cur: number, total: number): (number | '…')[] {
  const set = new Set([1, total, cur - 1, cur, cur + 1].filter((n) => n >= 1 && n <= total));
  const list = [...set].sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  list.forEach((n, i) => {
    if (i && n - list[i - 1] > 1) out.push('…');
    out.push(n);
  });
  return out;
}

/** 현재 쪽 앞뒤와 처음·끝만 보이고, 쪽을 바꾸면 목록 맨 위로 초점을 옮긴다. simple 은 이전·다음과 "3 / 13". */
export function Pagination({ simple = false }: { thumb?: boolean; simple?: boolean } = {}) {
  const total = 248;
  const per = 20;
  const last = Math.ceil(total / per);
  const id = useId();
  const [cur, setCur] = useState(3);
  const head = useRef<HTMLHeadingElement>(null);
  const go = (n: number) => {
    setCur(n);
    head.current?.focus();
  };
  const from = (cur - 1) * per + 1;
  const rows = Array.from({ length: 4 }, (_, i) => from + i);
  return (
    <div className="wc">
      <section className="wc-card is-list" aria-labelledby={id}>
        <h3 id={id} ref={head} tabIndex={-1} className="wc-line wc-title">
          검색 결과 {from}–{Math.min(from + per - 1, total)} / {total}
        </h3>
        {rows.map((n) => (
          <div key={n} className="wc-line">
            <Icon name="description" size={20} />
            <span>회의록 #{n}</span>
            <span className="wc-muted">12월</span>
          </div>
        ))}
      </section>
      <nav aria-label="페이지" className="wc-pager">
        <button className="wc-icon-btn" aria-label="이전 페이지" disabled={cur === 1} onClick={() => go(cur - 1)}>
          <Icon name="chevron_left" size={20} />
        </button>
        {simple ? (
          <span className="wc-muted">
            {cur} / {last}
          </span>
        ) : (
          pages(cur, last).map((p, i) =>
            p === '…' ? (
              <span key={'e' + i} className="wc-muted" aria-hidden="true">
                …
              </span>
            ) : (
              <button key={p} className="wc-page" aria-current={p === cur ? 'page' : undefined} aria-label={`${p}페이지`} onClick={() => go(p)}>
                {p}
              </button>
            ),
          )
        )}
        <button className="wc-icon-btn" aria-label="다음 페이지" disabled={cur === last} onClick={() => go(cur + 1)}>
          <Icon name="chevron_right" size={20} />
        </button>
      </nav>
    </div>
  );
}

/** 머리 전체가 버튼. 접혀도 요약 값을 보이고, single 은 하나만 펼친다. */
export function Accordion({ multiple = false }: { thumb?: boolean; multiple?: boolean } = {}) {
  const items = [
    { id: 'sync', title: '동기화', summary: 'Wi-Fi에서만', body: '모바일 데이터에서도 동기화하면 사진 원본은 제외하고 목록만 먼저 받아요.' },
    { id: 'backup', title: '백업 주기', summary: '매일 새벽 3시', body: '충전 중이고 화면이 꺼져 있을 때만 백업해요. 마지막 백업: 오늘 03:12.' },
    { id: 'advanced', title: '고급 설정', summary: '기본값', body: '캐시 크기, 로그 수집, 실험 기능을 바꿀 수 있어요. 바꾸기 전에 백업을 권장해요.' },
  ];
  const [open, setOpen] = useState<string[]>(['backup']);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : multiple ? [...o, id] : [id]));
  return (
    <div className="wc">
      <div className="wc-card is-list">
        {items.map((it) => {
          const on = open.includes(it.id);
          return (
            <div key={it.id} className="wc-acc">
              <h3>
                <button className="wc-acc-head" aria-expanded={on} aria-controls={`wc-acc-${it.id}`} onClick={() => toggle(it.id)}>
                  <span>{it.title}</span>
                  <span className="wc-muted">{it.summary}</span>
                  <Icon name="keyboard_arrow_down" size={20} />
                </button>
              </h3>
              <div id={`wc-acc-${it.id}`} className="wc-acc-body" hidden={!on}>
                {it.body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** 아이콘 버튼은 이름(aria-label)과 데스크톱 툴팁을 갖고, 배지 개수는 버튼 이름에 합쳐 읽힌다. 0 이면 숨기고 99 넘으면 99+. */
export function BadgeIcons() {
  const [mail, setMail] = useState(5);
  const [bell, setBell] = useState(128);
  const [fav, setFav] = useState(false);
  const label = (n: number) => (n > 99 ? '99+' : String(n));
  return (
    <div className="wc">
      <div className="wc-card wc-row wc-toolbar" role="toolbar" aria-label="받은 편지함 도구">
        <button className="wc-icon-btn wc-badged" aria-label={mail ? `메일, 읽지 않음 ${mail}개` : '메일'} title="메일" onClick={() => setMail(0)}>
          <Icon name="mail" size={22} />
          {mail > 0 && (
            <span className="wc-badge" aria-hidden="true">
              {label(mail)}
            </span>
          )}
        </button>
        <button className="wc-icon-btn wc-badged" aria-label={bell ? `알림, 새 항목 ${label(bell)}개` : '알림'} title="알림" onClick={() => setBell(0)}>
          <Icon name="notifications" size={22} />
          {bell > 0 && (
            <span className="wc-badge" aria-hidden="true">
              {label(bell)}
            </span>
          )}
        </button>
        <button className="wc-icon-btn wc-badged" aria-label="업데이트 있음" title="업데이트">
          <Icon name="update" size={22} />
          <span className="wc-badge is-dot" aria-hidden="true" />
        </button>
        <span className="wc-spacer" />
        <button className={fav ? 'wc-icon-btn is-on' : 'wc-icon-btn'} aria-label="즐겨찾기" aria-pressed={fav} title="즐겨찾기" onClick={() => setFav(!fav)}>
          <Icon name="star" size={22} filled={fav} />
        </button>
        <button className="wc-icon-btn is-filled" aria-label="새 메일 쓰기" title="새 메일 쓰기">
          <Icon name="edit" size={22} />
        </button>
      </div>
      <ul className="wc-card is-list" aria-label="받은 편지함">
        {['디자인 리뷰 일정', '12월 정산 안내'].map((t, i) => (
          <li key={t} className="wc-line">
            <span>{t}</span>
            {i === 0 && <span className="wc-badge is-status">새로</span>}
          </li>
        ))}
      </ul>
      <button className="wc-btn is-text" onClick={() => (setMail(5), setBell(128))}>
        배지 다시 보기
      </button>
    </div>
  );
}

/** 300ms 안에 끝나면 보이지 않고, 최종 내용과 같은 크기로 그린다. 10초가 넘으면 다시 시도로 바꾼다. */
export function SkeletonList({ thumb = false }: { thumb?: boolean } = {}) {
  const [state, setState] = useState<'loading' | 'done' | 'failed'>('loading');
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (thumb || state !== 'loading') return;
    const t = setTimeout(() => setState(slow ? 'failed' : 'done'), slow ? 3000 : 1600);
    return () => clearTimeout(t);
  }, [state, slow, thumb]);
  const people = [
    ['김민아', '디자인 · 서울'],
    ['박도윤', '개발 · 부산'],
    ['이서준', '기획 · 원격'],
  ];
  return (
    <div className="wc">
      <section className="wc-card is-list" aria-busy={state === 'loading'} aria-label="팀원">
        {state === 'failed' ? (
          <div className="wc-line">
            <span>불러오지 못했어요.</span>
            <button className="wc-btn is-text" onClick={() => (setSlow(false), setState('loading'))}>
              다시 시도
            </button>
          </div>
        ) : (
          people.map(([n, m]) => (
            <div key={n} className="wc-line">
              {state === 'loading' ? (
                <>
                  <span className="wc-sk is-avatar" aria-hidden="true" />
                  <span className="wc-sk-lines" aria-hidden="true">
                    <span className="wc-sk" style={{ width: '40%' }} />
                    <span className="wc-sk" style={{ width: '65%' }} />
                  </span>
                </>
              ) : (
                <>
                  <span className="wc-avatar-i">{n[0]}</span>
                  <span>
                    <b>{n}</b>
                    <br />
                    <span className="wc-muted">{m}</span>
                  </span>
                </>
              )}
            </div>
          ))
        )}
      </section>
      <span role="status" className="wc-visually-hidden">
        {state === 'loading' ? '불러오는 중' : ''}
      </span>
      <div className="wc-row">
        <button className="wc-btn is-outline" onClick={() => (setSlow(false), setState('loading'))}>
          다시 불러오기
        </button>
        <button className="wc-btn is-text" onClick={() => (setSlow(true), setState('loading'))}>
          느린 응답 흉내
        </button>
      </div>
    </div>
  );
}

/** 입력 태그는 Enter·쉼표로 더하고 지우기 버튼·Backspace로 지운다. 표시 태그는 누르지 않는다. */
export function TagInput({ touch = false }: { touch?: boolean } = {}) {
  const id = useId();
  const [tags, setTags] = useState(['디자인', '모바일', '접근성']);
  const [text, setText] = useState('');
  const [bad, setBad] = useState('');
  const add = () => {
    const v = text.trim().replace(/,$/, '');
    // 거절한 글은 지우지 않고 그대로 두어 고칠 수 있게 한다.
    if (tags.includes(v)) return setBad(`"${v}" 태그는 이미 있어요.`);
    if (v.length > 10) return setBad(`10자까지 쓸 수 있어요. ${v.length - 10}자 줄여 주세요.`);
    if (v) setTags([...tags, v]);
    setText('');
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add();
    } else if (e.key === 'Backspace' && !text && tags.length) setTags(tags.slice(0, -1));
  };
  return (
    <div className="wc">
      <div className="wc-field">
        <label htmlFor={id}>태그</label>
        <div className="wc-input wc-tagbox">
          <ul className="wc-tags" aria-label="추가한 태그">
            {tags.map((t) => (
              <li key={t} className="wc-tag">
                {t}
                <button aria-label={`${t} 태그 지우기`} onClick={() => setTags(tags.filter((x) => x !== t))}>
                  <Icon name="close" size={14} />
                </button>
              </li>
            ))}
          </ul>
          <input id={id} value={text} placeholder={touch ? '태그 입력' : '입력 후 Enter'} aria-invalid={!!bad} aria-describedby={`${id}-e ${id}-h`} onChange={(e) => (setText(e.target.value), setBad(''))} onKeyDown={onKey} />
        </div>
        <span id={`${id}-e`} className="wc-error" role="status">
          {bad && <Icon name="error" size={16} />}
          {bad}
        </span>
        <span id={`${id}-h`} className="wc-muted">
          {touch ? '쉼표를 찍으면 추가돼요.' : 'Enter나 쉼표로 추가, Backspace로 마지막 태그 삭제'}
        </span>
      </div>
      <article className="wc-card">
        <h3 className="wc-title">앱 리뉴얼 시안 v3</h3>
        <ul className="wc-tags" aria-label="분류">
          {tags.map((t) => (
            <li key={t} className="wc-tag is-display">
              {t}
            </li>
          ))}
          <li className="wc-tag is-status">검토 중</li>
        </ul>
      </article>
    </div>
  );
}

/** 다음 항목 일부가 보여 넘길 수 있음을 알린다. 자동 넘김 없음, 버튼과 화살표 키로도 이동. */
export function Carousel() {
  const items: [string, string, IconName][] = [
    ['기초 한자 50', '하루 10분, 5일 과정', 'menu_book'],
    ['자주 틀리는 맞춤법', '퀴즈 30문제', 'spellcheck'],
    ['집중 타이머', '25분 + 5분 휴식', 'timer'],
    ['오늘의 복습', '어제 틀린 12개', 'history'],
    ['단어장 만들기', '내 단어 모으기', 'bookmark_add'],
  ];
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 200;
    el.scrollBy({ left: dir * (w + 12), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 200;
    setAt(Math.round(el.scrollLeft / (w + 12)));
  };
  return (
    <div className="wc">
      <section className="wc-carousel" aria-roledescription="carousel" aria-label="추천 학습">
        <div className="wc-row">
          <h3 className="wc-title">추천 학습</h3>
          <span className="wc-spacer" />
          <button className="wc-icon-btn" aria-label="이전" disabled={at === 0} onClick={() => scroll(-1)}>
            <Icon name="chevron_left" size={20} />
          </button>
          <button className="wc-icon-btn" aria-label="다음" disabled={at >= items.length - 2} onClick={() => scroll(1)}>
            <Icon name="chevron_right" size={20} />
          </button>
        </div>
        <ul ref={track} className="wc-track" onScroll={onScroll}>
          {items.map(([t, s, icon], i) => (
            <li key={t} className="wc-slide" aria-roledescription="slide" aria-label={`${i + 1} / ${items.length}`}>
              <button className="wc-card wc-slide-card">
                <Icon name={icon} size={28} />
                <b>{t}</b>
                <span className="wc-muted">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

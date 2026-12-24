import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { josa } from './josa';
import { Loading, Notice, States, useDemoState } from './States';
import './common.css';
import './comms.css';

/*
 * WSDS 1.4.0 명세 가운데 소통·업무 12종의 공통 예제.
 * 사람 이름과 글은 만든 예시다. 권한과 읽음 표시는 서버가 정한다.
 */
type P = { thumb?: boolean };
const Face = ({ name }: { name: string }) => <i className="cm-face" aria-hidden="true">{name.slice(0, 1)}</i>;

const MENUS: { name: string; items: string[] }[] = [
  { name: '제품', items: ['학습 앱', '단어장', '모의시험'] },
  { name: '학습 자료', items: ['무료 강의', '기출 문제', '용어 사전'] },
  { name: '요금', items: [] },
  { name: '고객 지원', items: ['공지', '자주 묻는 질문', '1:1 문의'] },
];

/** GNB. 하위 메뉴는 눌러서 연다. 좁으면 전체 메뉴 단추 하나로 접는다. */
export function GlobalNav({ thumb = false }: P = {}) {
  const [open, setOpen] = useState<number | null>(thumb ? 0 : null);
  const [all, setAll] = useState(false);
  const [now, setNow] = useState('학습 앱');
  const root = useRef<HTMLElement>(null);
  const go = (page: string) => { setNow(page); setOpen(null); setAll(false); };
  const close = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    root.current?.querySelector<HTMLElement>(all ? '.cm-all' : '[aria-expanded="true"]')?.focus();
    setOpen(null); setAll(false);
  };
  const link = (page: string) => <a key={page} href="#gnb" aria-current={now === page ? 'page' : undefined} onClick={(e) => { e.preventDefault(); go(page); }}>{page}</a>;
  return (
    <div className="wc cm cm-site">
      <header className="cm-gnb" ref={root} onKeyDown={close} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && !thumb) setOpen(null); }}>
        <button className="wc-icon-btn cm-all" aria-label="전체 메뉴" aria-expanded={all} onClick={() => setAll(!all)}><Icon name={all ? 'close' : 'menu'} /></button>
        <a className="cm-logo" href="#gnb" onClick={(e) => e.preventDefault()}>한걸음</a>
        <nav aria-label="전역 메뉴" data-open={all || undefined}>
          <ul>
            {MENUS.map((m, i) => (
              <li key={m.name}>
                {m.items.length ? (
                  <button aria-expanded={open === i} data-here={m.items.includes(now) || undefined} onClick={() => setOpen(open === i ? null : i)}>{m.name}<Icon name="keyboard_arrow_down" size={18} /></button>
                ) : link(m.name)}
                {open === i && <div className="cm-sub">{m.items.map(link)}</div>}
              </li>
            ))}
          </ul>
        </nav>
        <button className="wc-icon-btn" aria-label="검색"><Icon name="search" /></button>
        <button className="wc-btn is-filled">시작하기</button>
      </header>
      <main><p className="wc-muted" role="status">지금 페이지</p><h3>{now}</h3><div className="cm-ph" aria-hidden="true" /></main>
    </div>
  );
}

const TREE: { name: string; icon: IconName; items: { name: string; count?: number }[] }[] = [
  { name: '주문', icon: 'shopping_cart', items: [{ name: '전체 주문' }, { name: '배송 준비', count: 4 }, { name: '취소·환불', count: 1 }] },
  { name: '상품', icon: 'inventory_2', items: [{ name: '상품 목록' }, { name: '재고' }] },
  { name: '설정', icon: 'settings', items: [{ name: '배송 정책' }, { name: '직원 권한' }] },
];

/** LNB. 지금 영역의 하위 화면만 보인다. 좁으면 지금 위치 단추로 접는다. */
export function LocalNav(_: P = {}) {
  const [now, setNow] = useState('배송 준비');
  const [fold, setFold] = useState<string[]>(['설정']);
  const [show, setShow] = useState(false);
  const area = TREE.find((g) => g.items.some((x) => x.name === now))!;
  return (
    <div className="wc cm cm-lnb"><div className="cm-pane">
      <button className="wc-btn is-outline cm-where" aria-expanded={show} onClick={() => setShow(!show)}>{area.name} › {now}<Icon name="keyboard_arrow_down" size={18} /></button>
      <nav aria-label="쇼핑몰 관리 메뉴" data-open={show || undefined}>
        <h3>쇼핑몰 관리</h3>
        {TREE.map((g) => {
          const shut = fold.includes(g.name);
          return (
            <section key={g.name}>
              <button aria-expanded={!shut} onClick={() => setFold(shut ? fold.filter((x) => x !== g.name) : [...fold, g.name])}><Icon name={g.icon} size={20} />{g.name}<Icon name="keyboard_arrow_down" size={18} /></button>
              {!shut && (
                <ul>{g.items.map((x) => (
                  <li key={x.name}><a href="#lnb" aria-current={now === x.name ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setNow(x.name); setShow(false); }}>{x.name}{x.count && <em aria-label={`${x.count}건`}>{x.count}</em>}</a></li>
                ))}</ul>
              )}
            </section>
          );
        })}
      </nav>
      <main><p className="wc-muted">쇼핑몰 관리 › {area.name}</p><h3 role="status">{now}</h3><div className="cm-ph" aria-hidden="true" /></main>
    </div></div>
  );
}

type Post = { id: number; tag: string; title: string; by: string; date: string; views: number; replies: number; pin?: boolean; fresh?: boolean };
const POSTS: Post[] = [
  { id: 1, tag: '공지', title: '12월 31일 서비스 점검 안내', by: '운영팀', date: '12.20', views: 1204, replies: 3, pin: true },
  { id: 2, tag: '질문', title: 'N3 문법은 어떤 순서로 보면 좋을까요?', by: '하루', date: '10:42', views: 58, replies: 7, fresh: true },
  { id: 3, tag: '후기', title: '석 달 공부하고 합격한 이야기', by: '민지', date: '09:15', views: 312, replies: 21, fresh: true },
  { id: 4, tag: '자료', title: '듣기 받아쓰기 연습 종이 나눠요', by: '도윤', date: '12.21', views: 96, replies: 4 },
  { id: 5, tag: '질문', title: '알림 시각을 바꾸고 싶어요', by: '서아', date: '12.21', views: 41, replies: 2 },
  { id: 6, tag: '후기', title: '출퇴근 20분 활용법', by: '지호', date: '12.19', views: 187, replies: 9 },
];
const TAGS = ['전체', '질문', '후기', '자료'];

/** 공지는 위에 고정하고 갈래·검색·쪽 번호로 찾는다. 읽은 글은 흐리게 하고 다시 돌아와도 자리를 지킨다. */
export function BoardList({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [tag, setTag] = useState('전체');
  const [word, setWord] = useState('');
  const [page, setPage] = useState(0);
  const [read, setRead] = useState<number[]>([4]);
  const hit = POSTS.filter((p) => !p.pin && (tag === '전체' || p.tag === tag) && p.title.includes(word.trim()));
  const pages = Math.max(1, Math.ceil(hit.length / 3));
  const rows = [...POSTS.filter((p) => p.pin && page === 0 && !word), ...hit.slice(page * 3, page * 3 + 3)];
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="글 목록" shape="list" title="자유 게시판" />,
      }}>
      <div className="wc cm">
        <div className="cm-head"><h3>자유 게시판</h3><button className="wc-btn is-filled"><Icon name="edit" size={18} />글쓰기</button></div>
        <div className="cm-tools">
          <div role="group" aria-label="갈래">{TAGS.map((t) => <button key={t} className="wc-btn is-outline" aria-pressed={tag === t} onClick={() => { setTag(t); setPage(0); }}>{t}</button>)}</div>
          <label className="cm-find"><Icon name="search" size={20} /><span className="wc-visually-hidden">제목에서 찾기</span><input type="search" placeholder="제목에서 찾기" value={word} onChange={(e) => { setWord(e.target.value); setPage(0); }} /></label>
        </div>
        <ul className="cm-posts">
          {rows.map((p) => (
            <li key={p.id} data-pin={p.pin || undefined} data-read={read.includes(p.id) || undefined}>
              <a href="#post" onClick={(e) => { e.preventDefault(); setRead([...read, p.id]); }}>
                <span className="cm-tag">{p.pin && <Icon name="keep" size={14} filled />}{p.tag}</span>
                <b>{p.title}{p.fresh && !read.includes(p.id) && <em>새 글</em>}</b>
                <span className="cm-re"><Icon name="chat_bubble" size={16} /><span className="wc-visually-hidden">댓글</span>{p.replies}</span>
                <span className="wc-muted">{p.by} · {p.date} · 조회 {p.views.toLocaleString()}{read.includes(p.id) && ' · 읽음'}</span>
              </a>
            </li>
          ))}
          {!rows.length && <li className="cm-none"><b>찾는 글이 없어요</b><button className="wc-btn is-tonal" onClick={() => { setTag('전체'); setWord(''); }}>조건 지우기</button></li>}
        </ul>
        {!thumb && <nav className="cm-pages" aria-label="쪽">
          <button className="wc-icon-btn" aria-label="이전 쪽" disabled={!page} onClick={() => setPage(page - 1)}><Icon name="chevron_left" /></button>
          {Array.from({ length: pages }, (_x, i) => <button key={i} className="wc-btn is-text" aria-current={page === i ? 'page' : undefined} aria-label={`${i + 1}쪽`} onClick={() => setPage(i)}>{i + 1}</button>)}
          <button className="wc-icon-btn" aria-label="다음 쪽" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}><Icon name="chevron_right" /></button>
        </nav>}
      </div>
    </States>
  );
}

/** 글 하나. 본문 폭을 정하고 앞뒤 글과 목록으로 돌아가는 길을 둔다. */
export function BoardPost({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [like, setLike] = useState(false);
  const [save, setSave] = useState(false);
  const [say, setSay] = useState('');
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="글" shape="text" />,
      }}>
      <article className="wc cm cm-post">
        <p className="cm-tag">후기</p>
        <h3>석 달 공부하고 합격한 이야기</h3>
        <div className="cm-by"><Face name="민지" /><div><b>민지</b><p className="wc-muted">12월 22일 09:15 · 조회 312</p></div>
          <button className="wc-icon-btn" aria-label="글 신고" onClick={() => setSay('신고할 이유를 고르는 화면으로 가요.')}><Icon name="flag" /></button></div>
        <p>퇴근하고 매일 40분씩만 봤어요. 처음 한 달은 단어, 그다음은 문법, 마지막 한 달은 모의시험만 풀었습니다.</p>
        <p>가장 도움이 된 것은 <b>틀린 문제만 다시 보는 것</b>이었어요.</p>
        <a className="cm-file" href="#file" onClick={(e) => { e.preventDefault(); setSay('학습 계획표.pdf를 내려받아요.'); }}><Icon name="attach_file" size={20} /><span><b>학습 계획표.pdf</b><small>240KB</small></span><Icon name="download" size={20} /></a>
        <div className="cm-acts">
          <button className="wc-btn is-outline" aria-pressed={like} onClick={() => setLike(!like)}><Icon name="thumb_up" size={18} filled={like} />도움돼요 {28 + Number(like)}</button>
          <button className="wc-btn is-outline" aria-pressed={save} onClick={() => setSave(!save)}><Icon name="bookmark" size={18} filled={save} />{save ? '저장함' : '저장'}</button>
          <span className="wc-muted" role="status">{say}</span>
        </div>
        <nav aria-label="앞뒤 글" className="cm-next">
          {[['다음 글', 'N3 문법은 어떤 순서로 보면 좋을까요?'], ['이전 글', '듣기 받아쓰기 연습 종이 나눠요']].map(([a, b]) => <a key={a} href="#post" onClick={(e) => { e.preventDefault(); setSay(`${a}로 가요.`); }}><span>{a}</span>{b}</a>)}
        </nav>
        <button className="wc-btn is-tonal">목록으로</button>
      </article>
    </States>
  );
}

type Mail = { id: number; from: string; subject: string; text: string; at: string; unread?: boolean; star?: boolean; file?: boolean };
const MAILS: Mail[] = [
  { id: 1, from: '김하루', subject: '1월 강의 일정 확인 부탁드려요', text: '첨부한 표에서 화요일 저녁반만 봐 주시면…', at: '14:20', unread: true, file: true },
  { id: 2, from: '정산팀', subject: '12월 정산 내역이 나왔어요', text: '확정 전까지 고칠 수 있어요. 마감은 26일…', at: '11:03', unread: true },
  { id: 3, from: '이민지', subject: 'Re: 표지 시안', text: '두 번째 안이 좋아요. 글자만 조금 키워…', at: '어제', star: true },
  { id: 4, from: '박도윤', subject: '녹음 파일 다시 보냅니다', text: '3과 소리가 작아서 다시 녹음했습니다.', at: '12.19', file: true },
];

/** 메일함. 여러 개를 고르면 도구 줄이 바뀌고 보관은 되돌릴 수 있다. */
export function MailList(_: P = {}) {
  const [mails, setMails] = useState(MAILS);
  const [pick, setPick] = useState<number[]>([]);
  const [undo, setUndo] = useState<{ mails: Mail[]; say: string } | null>(null);
  const unread = mails.filter((m) => m.unread).length;
  const all = mails.length > 0 && pick.length === mails.length;
  const patch = (ids: number[], v: Partial<Mail>) => setMails(mails.map((m) => (ids.includes(m.id) ? { ...m, ...v } : m)));
  const archive = () => { setUndo({ mails, say: `${pick.length}통을 보관했어요.` }); setMails(mails.filter((m) => !pick.includes(m.id))); setPick([]); };
  return (
    <div className="wc cm">
      <div className="cm-head"><h3>받은 메일함</h3><span className="wc-muted">안 읽음 {unread}</span></div>
      <div className="cm-bar" role="toolbar" aria-label="메일 도구">
        <label><input type="checkbox" checked={all} ref={(el) => { if (el) el.indeterminate = pick.length > 0 && !all; }} onChange={() => setPick(all ? [] : mails.map((m) => m.id))} />{pick.length ? `${pick.length}통 고름` : '모두 고르기'}</label>
        {pick.length > 0 && <>
          <button className="wc-btn is-text" onClick={archive}><Icon name="archive" size={18} />보관</button>
          <button className="wc-btn is-text" onClick={() => { patch(pick, { unread: false }); setPick([]); }}><Icon name="drafts" size={18} />읽음</button>
        </>}
      </div>
      <ul className="cm-mails">
        {mails.map((m) => (
          <li key={m.id} data-unread={m.unread || undefined} data-pick={pick.includes(m.id) || undefined}>
            <label><input type="checkbox" aria-label={`${m.from}, ${m.subject} 고르기`} checked={pick.includes(m.id)} onChange={() => setPick(pick.includes(m.id) ? pick.filter((x) => x !== m.id) : [...pick, m.id])} /></label>
            <a href="#mail" onClick={(e) => { e.preventDefault(); patch([m.id], { unread: false }); }}>
              <span className="cm-from">{m.unread && <i aria-hidden="true" />}{m.unread && <span className="wc-visually-hidden">안 읽음,</span>}{m.from}</span>
              <time>{m.file && <><Icon name="attach_file" size={16} /><span className="wc-visually-hidden">첨부 있음,</span></>}{m.at}</time>
              <b>{m.subject}</b><span className="wc-muted">{m.text}</span>
            </a>
            <button className="wc-icon-btn" aria-label={`${m.subject} 별표`} aria-pressed={!!m.star} onClick={() => patch([m.id], { star: !m.star })}><Icon name="star" filled={m.star} /></button>
          </li>
        ))}
        {!mails.length && <li className="cm-none"><b>메일을 모두 정리했어요</b></li>}
      </ul>
      <div className="wc-row cm-undo"><span className="wc-muted" role="status">{undo?.say}</span>{undo && <button className="wc-btn is-text" onClick={() => { setMails(undo.mails); setUndo(null); }}>되돌리기</button>}</div>
    </div>
  );
}

/** 메일 읽기. 바깥에서 온 메일과 막아 둔 그림을 글자로 알린다. 앞 메일은 접어 둔다. */
export function MailView({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [who, setWho] = useState(false);
  const [img, setImg] = useState(false);
  const [old, setOld] = useState(false);
  const [say, setSay] = useState('');
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="메일" shape="text" title="1월 강의 일정 확인 부탁드려요" />,
      }}>
      <article className="wc cm cm-post">
        <h3>1월 강의 일정 확인 부탁드려요</h3>
        <div className="cm-by"><Face name="김하루" /><div><b>김하루</b> <span className="cm-out">바깥 메일</span><p><button className="cm-who" aria-expanded={who} onClick={() => setWho(!who)}>나에게<Icon name="keyboard_arrow_down" size={16} /></button></p></div><time className="wc-muted">14:20</time></div>
        {who && <dl className="cm-dl"><dt>보낸 사람</dt><dd>haru@example.com</dd><dt>받는 사람</dt><dd>me@example.com</dd><dt>참조</dt><dd>team@example.com</dd></dl>}
        {!img && <p className="cm-note"><Icon name="image" size={20} />바깥 그림을 막아 두었어요.<button className="wc-btn is-text" onClick={() => setImg(true)}>그림 보기</button></p>}
        <p>안녕하세요. 첨부한 표에서 화요일 저녁반 시간만 확인해 주세요. 목요일까지 알려 주시면 바로 공지하겠습니다.</p>
        {img && <div className="cm-ph is-pic" role="img" aria-label="강의실 약도" />}
        <a className="cm-file" href="#file" onClick={(e) => { e.preventDefault(); setSay('1월 일정.xlsx를 열어요.'); }}><Icon name="attach_file" size={20} /><span><b>1월 일정.xlsx</b><small>18KB · 검사 끝남</small></span><Icon name="download" size={20} /></a>
        <button className="wc-btn is-text cm-old" aria-expanded={old} onClick={() => setOld(!old)}>앞 메일 2통 {old ? '접기' : '보기'}</button>
        {old && <blockquote>12월 20일, 나: 저녁반을 하나 늘릴 수 있을까요?<br />12월 19일, 김하루: 1월 수요를 조사했어요.</blockquote>}
        <div className="cm-acts">
          {([['reply', '답장'], ['reply_all', '모두에게 답장'], ['forward', '전달']] as [IconName, string][]).map(([i, t], n) => <button key={t} className={`wc-btn ${n ? 'is-outline' : 'is-filled'}`} onClick={() => setSay(`${t} 창을 열어요.`)}><Icon name={i} size={18} />{t}</button>)}
        </div>
        <span className="wc-muted" role="status">{say}</span>
      </article>
    </States>
  );
}

const okMail = (x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x);

/** 메일 쓰기. 빠진 첨부를 보내기 전에 묻고, 보낸 뒤 몇 초 동안 취소할 수 있다. */
export function MailComposer(_: P = {}) {
  const id = useId();
  const [to, setTo] = useState(['haru@example.com']);
  const [typing, setTyping] = useState('');
  const [cc, setCc] = useState(false);
  const [subject, setSubject] = useState('Re: 1월 강의 일정');
  const [body, setBody] = useState('확인했습니다. 고친 표를 첨부합니다.');
  const [file, setFile] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'write' | 'ask' | 'sent'>('write');
  const add = () => {
    const v = typing.trim().replace(/,$/, '');
    if (!v) return true;
    if (!okMail(v)) { setError(`메일 주소가 아니에요: ${v}`); return false; }
    if (!to.includes(v)) setTo([...to, v]);
    setTyping(''); setError(''); return true;
  };
  const send = () => {
    if (!add()) return;
    if (!to.length && !typing.trim()) { setError('받는 사람을 한 명 이상 넣어 주세요.'); return; }
    setStep(body.includes('첨부') && !file ? 'ask' : 'sent');
  };
  if (step === 'sent') return <div className="wc cm"><div className="cm-sent" role="status"><Icon name="check_circle" size={32} filled /><b>메일을 보내고 있어요</b><span className="wc-muted">10초 안에 취소할 수 있어요.</span><button className="wc-btn is-tonal" onClick={() => setStep('write')}>보내기 취소</button></div></div>;
  return (
    <form className="wc cm cm-compose" onSubmit={(e) => { e.preventDefault(); send(); }} onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && step === 'write') { e.preventDefault(); send(); } }}>
      <h3>새 메일</h3>
      <div className="cm-to"><label htmlFor={id}>받는 사람</label>
        <div>
          {to.map((x) => <span key={x}>{x}<button type="button" aria-label={`${x} 빼기`} onClick={() => setTo(to.filter((y) => y !== x))}><Icon name="close" size={16} /></button></span>)}
          <input id={id} type="text" inputMode="email" autoComplete="off" value={typing} aria-invalid={!!error} aria-describedby={`${id}e`} onChange={(e) => setTyping(e.target.value)} onBlur={add} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ',') && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} />
        </div>
        {!cc && <button type="button" className="wc-btn is-text" onClick={() => setCc(true)}>참조</button>}
      </div>
      <p className="wc-error" id={`${id}e`} role="alert">{error}</p>
      {cc && <label className="cm-line">참조<input type="email" /></label>}
      <label className="cm-line">제목<input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
      <label className="wc-visually-hidden" htmlFor={`${id}b`}>내용</label>
      <textarea id={`${id}b`} rows={5} value={body} onChange={(e) => setBody(e.target.value)} />
      {file && <span className="cm-file"><Icon name="attach_file" size={20} /><span><b>1월 일정.xlsx</b><small>18KB</small></span><button type="button" className="wc-icon-btn" aria-label="1월 일정.xlsx 빼기" onClick={() => setFile(false)}><Icon name="close" /></button></span>}
      {step === 'ask' ? (
        <div className="cm-ask" role="alert"><b>첨부한다고 썼는데 파일이 없어요.</b><div><button type="button" className="wc-btn is-filled" onClick={() => { setFile(true); setStep('write'); }}>파일 첨부</button><button type="button" className="wc-btn is-text" onClick={() => setStep('sent')}>그냥 보내기</button></div></div>
      ) : (
        <div className="cm-acts"><button className="wc-btn is-filled"><Icon name="send" size={18} />보내기</button><button type="button" className="wc-icon-btn" aria-label="파일 첨부" onClick={() => setFile(true)}><Icon name="attach_file" /></button><span className="wc-muted">임시 저장함 · 방금</span></div>
      )}
    </form>
  );
}

type Msg = { id: number; by: string; at: string; text: ReactNode; join?: boolean; seen: number; hand: boolean; replies?: number };
const LOST = '글자를 조금 키워서 다시 올릴게요.';
const MESSAGES: Msg[] = [
  { id: 1, by: '김하루', at: '10:02', text: '1월 단어장 표지가 나왔어요. 의견 주세요.', seen: 2, hand: true, replies: 3 },
  { id: 2, by: '김하루', at: '10:03', text: '오늘 5시까지 받을게요.', join: true, seen: 0, hand: false },
  { id: 3, by: '이민지', at: '10:15', text: <><mark>@나</mark> 글자 크기만 봐 주실 수 있나요?</>, seen: 0, hand: false },
];

/** 채널 메시지. 이어 쓴 글은 묶고, 날짜와 새 메시지 선을 둔다. 할 일은 가리키지 않아도 보인다. */
export function ChannelMessage({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(MESSAGES);
  const [saved, setSaved] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const hand = (id: number) => setList(list.map((m) => (m.id === id ? { ...m, hand: !m.hand, seen: m.seen + (m.hand ? -1 : 1) } : m)));
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc cm">
        <div className="cm-head"><h3># 단어장-제작</h3><span className="wc-muted">6명</span></div>
        <p className="cm-cut"><span>오늘</span></p>
        <ul className="cm-chat" onKeyDown={(e) => rovingKeyDown(e, { selector: 'article[tabindex]', orientation: 'vertical', loop: false })}>
          {list.map((m) => (
            <li key={m.id} data-join={m.join || undefined}>
              {m.id === 3 && <p className="cm-cut is-new"><span>여기부터 새 메시지</span></p>}
              <article tabIndex={0} aria-label={`${m.by}, ${m.at}`}>
                {m.join ? <time>{m.at}</time> : <Face name={m.by} />}
                <div>
                  {!m.join && <p><b>{m.by}</b> <time>{m.at}</time></p>}
                  <p>{m.text}</p>
                  <div className="cm-under">
                    {m.seen > 0 && <button aria-pressed={m.hand} aria-label={`확인했어요, ${m.seen}명`} onClick={() => hand(m.id)}><Icon name="check" size={16} />{m.seen}</button>}
                    {m.replies && <button onClick={() => setSay('스레드를 옆에 열어요.')}><Icon name="forum" size={16} />답글 {m.replies}개</button>}
                  </div>
                </div>
                <span className="cm-do" role="group" aria-label={`${m.by} 메시지에 할 일`}>
                  {!m.seen && <button className="wc-icon-btn" aria-label="확인했어요" onClick={() => hand(m.id)}><Icon name="check" size={20} /></button>}
                  <button className="wc-icon-btn" aria-label="스레드로 답하기" onClick={() => setSay('스레드를 옆에 열어요.')}><Icon name="reply" size={20} /></button>
                  <button className="wc-icon-btn" aria-label="나중에 볼 글로 저장" aria-pressed={saved.includes(m.id)} onClick={() => setSaved(saved.includes(m.id) ? saved.filter((x) => x !== m.id) : [...saved, m.id])}><Icon name="bookmark" size={20} filled={saved.includes(m.id)} /></button>
                </span>
              </article>
            </li>
          ))}
          {demo.is('failed') && (
            <li>
              <article aria-label="나, 보내지 못한 메시지">
                <Face name="나" />
                <div>
                  <p><b>나</b> <time>방금</time></p>
                  <p>{LOST}</p>
                  <Notice title="보내지 못했어요" action="다시 보내기" onAction={() => { demo.back(); setList([...list, { id: Date.now(), by: '나', at: '방금', text: LOST, seen: 0, hand: false }]); setSay('메시지를 보냈어요.'); }}>
                    <button type="button" className="wc-btn is-text" onClick={() => { demo.back(); setSay('보내지 못한 메시지를 지웠어요.'); }}>지우기</button>
                  </Notice>
                </div>
              </article>
            </li>
          )}
        </ul>
        <span className="wc-muted" role="status">{say}</span>
      </div>
    </States>
  );
}

const REPLIES = [{ by: '이민지', at: '10:08', text: '두 번째 안이 눈에 더 띄어요.' }, { by: '박도윤', at: '10:11', text: '저도요. 제목만 조금 크게요.' }];

/** 스레드. 원글을 위에 붙이고 답글은 한 단계만 둔다. 채널에도 보낼지는 고르게 한다. */
export function ThreadPanel({ thumb = false }: P = {}) {
  const [replies, setReplies] = useState(REPLIES);
  const [text, setText] = useState('');
  const [also, setAlso] = useState(false);
  const [watch, setWatch] = useState(true);
  const [say, setSay] = useState('');
  const send = () => { if (!text.trim()) return; setReplies([...replies, { by: '나', at: '지금', text: text.trim() }]); setSay(also ? '답글을 달고 채널에도 보냈어요.' : '답글을 달았어요.'); setText(''); setAlso(false); };
  const demo = useDemoState((s) => setReplies(s === 'empty' ? [] : REPLIES));
  const [open, setOpen] = useState(true);
  const again = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const shut = () => { setOpen(false); setSay(''); setTimeout(() => again.current?.focus()); };
  if (!open) return <div className="wc cm"><button ref={again} className="wc-btn is-outline" onClick={() => { setOpen(true); setTimeout(() => title.current?.focus()); }}><Icon name="forum" size={18} />답글 {replies.length}개 보기</button></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ empty: null }}>
      <aside className="wc cm cm-thread" aria-label="스레드" onKeyDown={(e) => { if (e.key === 'Escape' && !e.nativeEvent.isComposing) { e.stopPropagation(); shut(); } }}>
        <div className="cm-head"><div><h3 ref={title} tabIndex={-1}>스레드</h3><span className="wc-muted"># 단어장-제작</span></div>
          <button className="wc-icon-btn" aria-label="이 스레드 알림" aria-pressed={watch} onClick={() => setWatch(!watch)}><Icon name={watch ? 'notifications' : 'notifications_off'} filled={watch} /></button><button className="wc-icon-btn" aria-label="스레드 닫기" onClick={shut}><Icon name="close" /></button></div>
        <article className="cm-origin"><Face name="김하루" /><div><p><b>김하루</b> <time>10:02</time></p><p>1월 단어장 표지가 나왔어요. 의견 주세요.</p></div></article>
        <p className="cm-cut"><span>답글 {replies.length}개</span></p>
        {!replies.length && <p className="wc-muted">아직 답글이 없어요. 첫 답글을 남겨 보세요.</p>}
        <ul className="cm-chat">{replies.map((r, i) => <li key={i}><article><Face name={r.by} /><div><p><b>{r.by}</b> <time>{r.at}</time></p><p>{r.text}</p></div></article></li>)}</ul>
        <form onSubmit={(e) => { e.preventDefault(); send(); }}>
          <div className="cm-send"><input aria-label="답글" placeholder="답글 쓰기" value={text} onChange={(e) => setText(e.target.value)} /><button className="wc-icon-btn" aria-label="답글 보내기" disabled={!text.trim()}><Icon name="send" filled /></button></div>
          <label className="cm-also"><input type="checkbox" checked={also} onChange={(e) => setAlso(e.target.checked)} />채널에도 보내기</label>
        </form>
        <span className="wc-muted" role="status">{say}</span>
      </aside>
    </States>
  );
}

const PEOPLE = ['김하루', '이민지', '박도윤'];

/** 메시지 입력. @로 사람을 부르고, 보내지 못한 글은 남긴다. 조합 중 Enter 로 보내지 않는다. */
export function MessageComposer({ thumb = false }: P = {}) {
  const id = useId();
  const [text, setText] = useState(thumb ? '@' : '');
  const [file, setFile] = useState(false);
  const [on, setOn] = useState(0);
  const [log, setLog] = useState<{ text: string; fail?: boolean; wait?: boolean }[]>([{ text: '표지 파일 올렸어요.', fail: true }]);
  const area = useRef<HTMLTextAreaElement>(null);
  const at = /@([^\s@]*)$/.exec(text);
  const names = at ? PEOPLE.filter((p) => p.includes(at[1])) : [];
  const call = (name: string) => { setText(text.replace(/@[^\s@]*$/, `@${name} `)); setOn(0); area.current?.focus(); };
  const send = () => { if (!text.trim() && !file) return; setLog([...log, { text: text.trim() || '사진 1장', wait: demo.is('offline') || undefined }]); setText(''); setFile(false); };
  const key = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (names.length) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOn((on + (e.key === 'ArrowDown' ? 1 : names.length - 1)) % names.length); return; }
      if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); call(names[on] ?? names[0]); return; }
      if (e.key === 'Escape') { e.preventDefault(); setText(`${text} `); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };
  const demo = useDemoState((s) => { if (s === 'normal') setLog((l) => l.map((m) => ({ ...m, wait: undefined }))); });
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc cm cm-write">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 글은 이 기기에 두었다가 연결되면 보내요." action="다시 연결" onAction={demo.back} />}
        <ul className="cm-mine" aria-live="polite">{log.slice(-3).map((m, i) => <li key={i} data-fail={m.fail || undefined}><p>{m.text}</p>{m.fail && <span><Icon name="error" size={16} />보내지 못했어요<button className="wc-btn is-text" onClick={() => setLog(log.map((x) => (x === m ? { text: x.text } : x)))}>다시 보내기</button></span>}{m.wait && <span><Icon name="schedule" size={16} />연결되면 보내요</span>}</li>)}</ul>
        <div className="cm-box">
          {names.length > 0 && <ul role="listbox" className="ws-pop cm-people" id={`${id}people`} aria-label="부를 사람">{names.map((n, i) => <li key={n} id={`${id}p${i}`} role="option" aria-selected={on === i} className={'ws-opt' + (on === i ? ' is-active' : '')} onMouseDown={(e) => { e.preventDefault(); call(n); }}><Face name={n} />{n}</li>)}</ul>}
          {file && <span className="cm-chip"><Icon name="image" size={18} />표지.png<button aria-label="표지.png 빼기" onClick={() => setFile(false)}><Icon name="close" size={16} /></button></span>}
          <textarea ref={area} rows={2} aria-label="메시지, 단어장-제작" placeholder="# 단어장-제작에 쓰기" value={text} role="combobox" aria-expanded={names.length > 0} aria-controls={`${id}people`} aria-activedescendant={names.length ? `${id}p${on}` : undefined} onChange={(e) => { setText(e.target.value); setOn(0); }} onKeyDown={key} />
          <div><button className="wc-icon-btn" aria-label="파일 첨부" onClick={() => setFile(true)}><Icon name="add" /></button><button className="wc-icon-btn" aria-label="사람 부르기" onClick={() => { setText(`${text}@`); area.current?.focus(); }}><Icon name="alternate_email" /></button><small>Enter 보내기 · Shift+Enter 줄 바꿈</small><button className="wc-icon-btn is-send" aria-label="보내기" disabled={!text.trim() && !file} onClick={send}><Icon name="send" filled /></button></div>
        </div>
      </div>
    </States>
  );
}

type Note = { id: number; who: string; text: string; at: string; unread?: boolean; seen?: boolean };
const NOTES: { got: Note[]; sent: Note[] } = {
  got: [{ id: 1, who: '이민지', text: '스터디 자리 하나 비었어요. 같이 하실래요?', at: '12:30', unread: true }, { id: 2, who: '운영팀', text: '신고하신 글을 처리했어요. 알려 주셔서 고맙습니다.', at: '어제' }],
  sent: [{ id: 3, who: '박도윤', text: '자료 잘 받았어요!', at: '12.20', seen: true }, { id: 4, who: '김하루', text: '금요일에 시간 괜찮으세요?', at: '12.21' }],
};

/** 쪽지. 받은·보낸 상자를 나누고 읽었는지 글자로 보인다. 차단·신고를 가까이 둔다. */
export function DirectNote(_: P = {}) {
  const [box, setBox] = useState<'got' | 'sent'>('got');
  const [notes, setNotes] = useState(NOTES);
  const [open, setOpen] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const show = (n: Note) => { setOpen(open === n.id ? null : n.id); setSay(''); setNotes({ ...notes, got: notes.got.map((x) => (x.id === n.id ? { ...x, unread: false } : x)) }); };
  const reply = (n: Note) => { if (!text.trim()) return; setNotes({ ...notes, sent: [{ id: Date.now(), who: n.who, text: text.trim(), at: '지금' }, ...notes.sent] }); setText(''); setOpen(null); setSay(`${n.who} 님에게 쪽지를 보냈어요.`); };
  return (
    <div className="wc cm">
      <div className="cm-head"><h3>쪽지</h3><button className="wc-btn is-filled"><Icon name="edit" size={18} />쪽지 쓰기</button></div>
      <div className="cm-tabs" role="tablist" aria-label="쪽지 상자" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="tab"]', onMove: (el) => el.click() })}>
        {(['got', 'sent'] as const).map((b) => <button key={b} role="tab" aria-selected={box === b} tabIndex={box === b ? 0 : -1} onClick={() => { setBox(b); setOpen(null); }}>{b === 'got' ? '받은 쪽지' : '보낸 쪽지'}{b === 'got' && notes.got.some((n) => n.unread) && ` ${notes.got.filter((n) => n.unread).length}`}</button>)}
      </div>
      <ul className="cm-notes" role="tabpanel" aria-label={box === 'got' ? '받은 쪽지' : '보낸 쪽지'}>
        {notes[box].map((n) => (
          <li key={n.id} data-unread={n.unread || undefined}>
            <button aria-expanded={open === n.id} onClick={() => show(n)}><Face name={n.who} /><span><b>{n.who}</b><time>{n.at}</time><span>{n.text}</span><small>{box === 'got' ? (n.unread ? '안 읽음' : '읽음') : n.seen ? '상대가 읽음' : '아직 안 읽음'}</small></span></button>
            {open === n.id && box === 'got' && <div>
              <form className="cm-send" onSubmit={(e) => { e.preventDefault(); reply(n); }}><input aria-label={`${n.who}에게 답장`} placeholder="답장 쓰기" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} /><button className="wc-icon-btn" aria-label="답장 보내기" disabled={!text.trim()}><Icon name="send" filled /></button></form>
              <button className="wc-btn is-text" onClick={() => setSay(`${n.who} 님을 차단할지 물어봐요.`)}>차단</button><button className="wc-btn is-text" onClick={() => setSay('신고할 이유를 골라 주세요.')}>신고</button>
            </div>}
          </li>
        ))}
      </ul>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

type Kind = 'text' | 'head' | 'todo' | 'list' | 'quote';
type Block = { id: number; kind: Kind; text: string; done?: boolean };
const KINDS: { kind: Kind; name: string; icon: IconName }[] = [
  { kind: 'text', name: '글', icon: 'notes' }, { kind: 'head', name: '제목', icon: 'title' }, { kind: 'todo', name: '할 일', icon: 'check_box' },
  { kind: 'list', name: '목록', icon: 'format_list_bulleted' }, { kind: 'quote', name: '인용', icon: 'format_quote' },
];
const BLOCKS: Block[] = [
  { id: 1, kind: 'head', text: '1월 단어장 회의' }, { id: 2, kind: 'text', text: '표지와 녹음 일정을 정한다.' },
  { id: 3, kind: 'todo', text: '표지 두 번째 안 글자 키우기', done: true }, { id: 4, kind: 'todo', text: '3과 다시 녹음' }, { id: 5, kind: 'quote', text: '목요일까지 정하면 새해 첫 주에 나갈 수 있어요.' },
];

/** 블록 편집기. / 로 종류를 고르고 손잡이 메뉴로 옮기거나 지운다. 끌지 않아도 모두 할 수 있다. */
export function BlockEditor({ thumb = false }: P = {}) {
  const [blocks, setBlocks] = useState(BLOCKS);
  const [menu, setMenu] = useState<{ id: number; slash: boolean } | null>(null);
  const [say, setSay] = useState('');
  const next = useRef(6);
  const root = useRef<HTMLDivElement>(null);
  const overlay = useOverlay<HTMLDivElement>(!!menu, () => setMenu(null));
  const focus = (id: number) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-block="${id}"] textarea`)?.focus());
  const patch = (id: number, v: Partial<Block>) => setBlocks((b) => b.map((x) => (x.id === id ? { ...x, ...v } : x)));
  const insert = (i: number) => { const b: Block = { id: next.current++, kind: blocks[i]?.kind === 'todo' || blocks[i]?.kind === 'list' ? blocks[i].kind : 'text', text: '' }; setBlocks([...blocks.slice(0, i + 1), b, ...blocks.slice(i + 1)]); focus(b.id); };
  const remove = (i: number) => { if (blocks.length < 2) return; const b = blocks[i - 1] ?? blocks[i + 1]; setBlocks(blocks.filter((_x, j) => j !== i)); setMenu(null); setSay('블록을 지웠어요.'); focus(b.id); };
  const move = (i: number, d: number) => { const b = [...blocks]; [b[i], b[i + d]] = [b[i + d], b[i]]; setBlocks(b); setMenu(null); setSay(`${i + d + 1}번째로 옮겼어요.`); focus(b[i + d].id); };
  const demo = useDemoState(() => setMenu(null));
  const locked = demo.is('readonly');
  return (
    <States demo={demo} thumb={thumb} show={{ readonly: null }}>
      <div className="wc cm cm-doc" ref={root}>
        {locked && <Notice kind="info" lock title="보기만 할 수 있어요" text="고치려면 문서 주인에게 권한을 받아 주세요." />}
        {blocks.map((b, i) => (
          <div key={b.id} className="cm-block" data-block={b.id} data-kind={b.kind} data-done={b.done || undefined}>
            {!thumb && !locked && <button className="wc-icon-btn" aria-label={`${i + 1}번째 블록 메뉴`} aria-haspopup="menu" aria-expanded={menu?.id === b.id} onClick={() => setMenu({ id: b.id, slash: false })}><Icon name="drag_indicator" size={20} /></button>}
            {b.kind === 'todo' && <label className="wc-tick"><input type="checkbox" aria-label={`${b.text || '할 일'} 끝냄`} disabled={locked} checked={!!b.done} onChange={(e) => patch(b.id, { done: e.target.checked })} /></label>}
            {b.kind === 'list' && <i aria-hidden="true">•</i>}
            <textarea rows={1} readOnly={locked} value={b.text} aria-label={`${KINDS.find((k) => k.kind === b.kind)!.name} 블록`} placeholder="글을 쓰거나 / 로 종류 고르기"
              onChange={(e) => { const v = e.target.value; if (v === '/') { setMenu({ id: b.id, slash: true }); return; } patch(b.id, { text: v }); }}
              onKeyDown={(e) => {
                if (locked || e.nativeEvent.isComposing) return;
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); insert(i); }
                if (e.key === 'Backspace' && !b.text) { e.preventDefault(); if (b.kind !== 'text') patch(b.id, { kind: 'text' }); else remove(i); }
              }} />
            {menu?.id === b.id && (
              <div className="ws-pop cm-kinds" role="menu" aria-label="블록 메뉴" ref={overlay.ref} onKeyDown={(e) => { overlay.onKeyDown(e); rovingKeyDown(e, { selector: '[role^="menuitem"]', orientation: 'vertical' }); }} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}>
                {KINDS.map((k) => <button key={k.kind} role="menuitemradio" className="ws-opt" aria-checked={b.kind === k.kind} onClick={() => { patch(b.id, { kind: k.kind }); setMenu(null); setSay(`${josa(k.name, '으로/로')} 바꿨어요.`); focus(b.id); }}><Icon name={k.icon} size={20} />{k.name}{b.kind === k.kind && <Icon name="check" size={18} className="ws-opt-end" />}</button>)}
                {!menu.slash && <><button role="menuitem" className="ws-opt" disabled={!i} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} />위로</button><button role="menuitem" className="ws-opt" disabled={i === blocks.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} />아래로</button><button role="menuitem" className="ws-opt" onClick={() => remove(i)}><Icon name="delete" size={20} />지우기</button></>}
              </div>
            )}
          </div>
        ))}
        <div className="cm-acts">{!thumb && !locked && <button className="wc-btn is-text" onClick={() => insert(blocks.length - 1)}><Icon name="add" size={18} />블록 추가</button>}<span className="wc-muted" role="status">{locked ? '' : say || '모두 저장했어요'}</span></div>
      </div>
    </States>
  );
}

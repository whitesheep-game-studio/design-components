import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Sel } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './press.css';

/*
 * WSDS 1.31.0 뉴스 8종.
 * 기사와 사람, 신문은 지어낸 예시다. 누가 언제 쓴 글인지 늘 보이고, 틀린 것은 드러내어 고친다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const Kind = ({ icon, children }: { icon: IconName; children: string }) => <p className="pr-kind"><Icon name={icon} size={18} />{children}</p>;

/* ── 기사 읽기 ── */

const BODY = ['가온시는 내년 3월부터 동네 도서관 다섯 곳을 밤 10시까지 연다고 28일 밝혔다.', '지금은 저녁 6시에 닫아 일을 마치고 오는 사람이 쓰기 어려웠다. 시는 지난달 시민 1,200명에게 물었고 열에 일곱이 늦게까지 열어 달라고 답했다.', '밤에 일할 사람은 새로 뽑는다. 돈이 얼마나 드는지는 1월에 정한다.'];

/** 제목 위에 기사·의견·광고를 글로 쓴다. 낸 때와 고친 때, 고친 것을 함께 보인다. 오래된 글은 본문 앞에서 알린다. */
export function NewsArticle({ thumb = false }: P = {}) {
  const [size, setSize] = useState(18);
  const [kept, setKept] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState(() => { setKept(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const view = demo.is('opinion'), ad = demo.is('ad'), old = demo.is('old'), turn = (d: number) => { const n = Math.min(30, Math.max(16, size + d)); setSize(n); setSay(n === size ? '더 바꿀 수 없어요.' : `글자 크기 ${n}`); };
  return (
    <States demo={demo} thumb={thumb} more={{ opinion: '의견', ad: '광고', fixed: '고친 글', ai: '인공지능 그림', old: '오래된 글' }} show={{ loading: <Loading what="기사" title="기사" shape="text" />, offline: null, error: <LoadError what="기사를" heading="기사" retry={demo.back} /> }}>
      <article className="wc ai">
        <div><Kind icon={ad ? 'sell' : view ? 'forum' : 'article'}>{ad ? '광고, 하늘가구가 돈을 냈어요' : view ? '의견, 쓴 사람의 생각이에요' : '기사'}</Kind><Head at={title} title={ad ? '책 읽기 좋은 의자 고르는 법' : view ? '도서관은 밤에도 열려 있어야 한다' : '동네 도서관, 내년 3월부터 밤 10시까지 연다'} big sub={ad ? '신문 기자가 쓴 글이 아니에요' : `${view ? '박서준 동네책방 주인' : '이하늘 기자'} · ${old ? '2021년' : '2026년'} 12월 28일 오전 9시${demo.is('fixed') ? ' · 오전 11시에 고침' : ''}`} /></div>
        <Off demo={demo} text="받아 둔 글이에요. 그 뒤에 고친 것이 있을 수 있어요." />
        {old && <Line icon="history" warn>5년 전 글이에요. 지금은 다를 수 있어요</Line>}
        {demo.is('fixed') && <Notice kind="info" title="오전 11시에 고쳤어요" text="물어본 사람 수를 1,000명에서 1,200명으로 바로잡았어요." />}
        {!thumb && <div className="wc-row" role="group" aria-label="글자 크기"><button className="wc-btn is-outline" aria-label="글자 작게" onClick={() => turn(-2)}>가 작게</button><button className="wc-btn is-outline" aria-label="글자 크게" onClick={() => turn(2)}>가 크게</button><button className="wc-btn is-text" aria-pressed={kept} onClick={() => { setKept(!kept); setSay(kept ? '담은 것을 뺐어요.' : '나중에 읽게 담았어요.'); }}><Icon name={kept ? 'bookmark_added' : 'bookmark'} size={20} />{kept ? '담았어요' : '나중에 읽기'}</button></div>}
        {!ad && !thumb && <figure className="pr-figure"><div><Icon name={demo.is('ai') ? 'wand_stars' : 'menu_book'} size={48} /></div><figcaption>{demo.is('ai') ? '밤의 도서관을 떠올린 그림. 인공지능으로 만들었고 진짜 사진이 아니에요' : '가온 중앙도서관. 2026년 12월 27일, 최봄이 기자'}</figcaption></figure>}
        <div className="pr-body" style={{ fontSize: size }}>{(ad ? ['허리가 편하려면 발이 바닥에 닿아야 해요. 앉아 보고 고르세요.'] : view ? ['일을 마치고 책을 빌리러 가면 문이 닫혀 있다. 밤에도 여는 도서관이 동네마다 하나는 있어야 한다고 나는 생각한다.'] : BODY).slice(0, thumb ? 1 : undefined).map((t) => <p key={t}>{t}</p>)}</div>
        <Say thumb={thumb}>{say}</Say>
      </article>
    </States>
  );
}

/* ── 기사 목록 ── */

type Item = { id: string; t: string; by: string; at: string; read?: boolean; same?: number; ad?: boolean };
const ITEMS: Item[] = [{ id: 'a', t: '동네 도서관, 내년 3월부터 밤 10시까지 연다', by: '가온신문', at: '1시간 전', same: 4 }, { id: 'b', t: '내일 아침 영하 8도, 바람도 분다', by: '하늘일보', at: '2시간 전' }, { id: 'x', t: '책 읽기 좋은 의자 고르는 법', by: '하늘가구', at: '', ad: true }, { id: 'c', t: '강 옆 걷는 길 2km 새로 열려', by: '가온신문', at: '어제', read: true }], SEEN = 'c';
const FRESH: Item = { id: 'n', t: '가온역 2번 출구, 1월 말까지 닫는다', by: '가온신문', at: '방금' };

/** 제목을 끝까지 쓴다. 같은 일은 묶고, 새 글은 위에 알리기만 한다. 지난번에 본 곳과 끝을 보인다. */
export function HeadlineList({ thumb = false }: P = {}) {
  const [list, setList] = useState(ITEMS);
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState(false);
  const demo = useDemoState((s) => { setList(s === 'caught' ? ITEMS.map((i) => ({ ...i, read: true })) : ITEMS); setFresh(s === 'fresh'); setOpen(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const left = list.filter((i) => !i.read && !i.ad).length;
  return (
    <States demo={demo} thumb={thumb} more={{ fresh: '새 기사가 옴', caught: '다 읽음' }} show={{ loading: <Loading what="기사" title="오늘의 기사" />, empty: <Message heading="오늘의 기사" icon="article" title="아직 오늘 나온 기사가 없어요" text="아침 7시에 첫 기사가 나와요." />, offline: null, error: <LoadError what="기사를" heading="오늘의 기사" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일" title="오늘의 기사" sub={left ? `안 읽은 기사 ${left}편` : '오늘 기사를 다 읽었어요'} />
        <Off demo={demo} text="오전 10시에 받아 둔 기사예요." />
        {fresh && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList([FRESH, ...list]); setFresh(false); see(title); }}><Icon name="arrow_upward" size={20} />새 기사 1편 보기</button>}
        <ul className="pr-heads">{list.flatMap((i) => [...(i.id === SEEN && !demo.is('caught') ? [<li key="here" className="pr-here">여기까지 봤어요</li>] : []), <li key={i.id}><a href={`#${i.id}`} data-read={i.read ? '' : undefined} onClick={(e) => { e.preventDefault(); setList(list.map((x) => (x.id === i.id ? { ...x, read: true } : x))); }}>{i.ad && <span className="pr-kind"><Icon name="sell" size={18} />광고</span>}<b>{i.t}</b><small>{[i.by, i.at, i.read && '읽음'].filter(Boolean).join(' · ')}</small></a>
          {i.same && !thumb && <><button className="wc-btn is-text" aria-expanded={open} onClick={() => setOpen(!open)}>같은 일을 다룬 기사 {i.same}편<Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={20} /></button>{open && <ul className="dk-dots">{['하늘일보: 도서관 밤에도 연다, 사람은 새로 뽑아', '동네방송: 시민 열에 일곱 "늦게까지 열어 달라"', '바다신문: 드는 돈은 1월에 정해'].map((t) => <li key={t}>{t}</li>)}<li>가온신문: 위 기사</li></ul>}</>}</li>])}</ul>
        {!thumb && <p className="wc-muted">오늘 기사는 여기까지예요.</p>}
        <Say thumb={thumb}>{fresh ? '새 기사 1편이 왔어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 바로잡습니다 ── */

/** 틀렸던 말과 맞는 말을 나란히 쓴다. 상대의 말을 실은 것과 틀려서 고친 것을 가른다. 거둔 기사도 까닭을 남긴다. */
export function CorrectionNotice({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(false);
  const [what, setWhat] = useState('');
  const [how, setHow] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setOpen(s === 'failed'); setWhat(s === 'failed' ? '도서관은 네 곳이에요' : ''); setHow(s === 'failed' ? '시청 누리집 12월 28일 글' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const gone = demo.is('gone'), reply = demo.is('reply');
  const go = () => { const m = !what.trim() ? 'what' : !how.trim() ? 'how' : ''; setBad(m); if (m) (m === 'what' ? a : b).current?.focus(); else send.go(() => setOpen(false)); };
  return (
    <States demo={demo} thumb={thumb} more={{ reply: '상대의 말', gone: '거둔 기사' }} show={{ empty: <Message heading="바로잡습니다" icon="task_alt" title="바로잡은 기사가 없어요" text="틀린 것을 보시면 기사 아래에서 알려 주세요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="동네 도서관, 내년 3월부터 밤 10시까지 연다" title={send.done ? '알려 주신 것을 받았어요' : gone ? '이 기사를 거둬들였어요' : reply ? '시청의 말을 덧붙입니다' : '바로잡습니다'} sub={send.done ? '살펴보고 1월 4일까지 답을 드려요. 번호는 28-7이에요' : gone ? '12월 28일 오후 2시. 주소는 남겨 둬요' : '12월 28일 오전 11시'} />
        <Off demo={demo} text="받아 둔 내용이에요. 이어지면 알릴 수 있어요." />
        {gone ? <Kv rows={[['까닭', '들은 말을 확인하지 않고 썼어요'], ['틀린 것', '도서관을 줄인다는 말은 사실이 아니에요'], ['앞으로', '두 곳에서 확인한 뒤에 쓸게요']]} /> : reply ? <><p>시청은 “밤에 일할 사람을 먼저 뽑은 뒤 연다”고 알려 왔습니다.</p><Line icon="forum">틀려서 고친 것이 아니라 시청의 말을 함께 싣는 거예요</Line></>
          : <><dl className="pr-pair"><div><dt><Icon name="close" size={18} />틀린 내용</dt><dd><del>시민 1,000명에게 물었다</del></dd></div><div><dt><Icon name="check" size={18} />맞는 내용</dt><dd>시민 1,200명에게 물었다</dd></div></dl><Kv rows={[['까닭', '시청 자료의 앞 판을 보고 썼어요'], ['알린 곳', '기사 위, 바로잡은 글 모음']]} /></>}
        {!thumb && !send.done && (open ? <div className="ai-box fa-form"><Field label="무엇이 틀렸나요?" at={a} rows={2} value={what} onChange={(v) => { setWhat(v); setBad(''); }} err={bad === 'what' && '틀린 것을 써 주세요'} /><Field label="어떻게 알 수 있나요?" at={b} value={how} onChange={(v) => { setHow(v); setBad(''); }} hint="자료 이름이나 주소" err={bad === 'how' && '확인할 수 있는 것을 써 주세요'} />{send.failed && <Notice title="보내지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="바로잡아 달라고 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div> : <button className="wc-btn is-outline tw-start" onClick={() => { setOpen(true); see(a); }}>틀린 것 알리기</button>)}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 이어지는 소식 ── */

type Post = { id: string; at: string; ago: string; t: string; ok: boolean; who?: string; was?: string };
const POSTS: Post[] = [{ id: 'c', at: '오전 10시 40분', ago: '12분 전', t: '가온역 2번 출구 쪽 물이 멈췄다고 역에서 알렸다.', ok: true }, { id: 'b', at: '오전 10시 15분', ago: '37분 전', t: '지나던 사람이 “물이 발목까지 찼다”고 말했다.', ok: false, who: '근처를 지나던 사람의 말' }, { id: 'a', at: '오전 9시 50분', ago: '1시간 전', t: '가온역에서 물이 새어 2번 출구를 닫았다.', ok: true }];
const MORE: Post = { id: 'd', at: '오전 10시 50분', ago: '2분 전', t: '1번과 3번 출구는 그대로 쓸 수 있다고 역에서 알렸다.', ok: true };

/** 새 소식은 눌러야 열린다. 확인 중인 말은 누가 한 말인지 쓴다. 틀린 글은 지우지 않고 바로잡았다고 쓴다. */
export function LiveUpdates({ thumb = false }: P = {}) {
  const [list, setList] = useState(POSTS);
  const [fresh, setFresh] = useState(true);
  const [old, setOld] = useState(false);
  const demo = useDemoState((s) => { const end = s === 'ended'; setList(s === 'fixed' ? POSTS.map((p) => (p.id === 'b' ? { ...p, ok: true, who: undefined, t: '물은 신발 바닥이 젖을 만큼이었다고 역에서 알렸다.', was: '물이 발목까지 찼다' } : p)) : end ? [MORE, ...POSTS] : POSTS); setFresh(!end); setOld(false); });
  const title = useRef<HTMLHeadingElement>(null), top = useRef<HTMLLIElement>(null);
  const end = demo.is('ended'), show = old ? [...list].reverse() : list;
  return (
    <States demo={demo} thumb={thumb} more={{ fixed: '바로잡은 글', ended: '끝남' }} show={{ loading: <Loading what="소식" title="가온역 누수" />, offline: null, error: <LoadError what="소식을" heading="가온역 누수" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={end ? '오후 2시에 끝났어요' : '이어지는 중, 오전 10시 52분'} title="가온역 누수, 2번 출구 닫힘" />
        <Off demo={demo} text="오전 10시 52분까지 받은 소식이에요. 더 있을 수 있어요." />
        <section className="ai-box"><h4>지금까지 아는 것</h4><ul className="dk-dots"><li>2번 출구는 닫혔고 다친 사람은 없다고 해요</li><li>열차는 그대로 다녀요</li><li>{end ? '2번 출구는 1월 말까지 고쳐요' : '언제 다시 여는지는 아직 몰라요'}</li></ul></section>
        {end && !thumb && <button className="wc-btn is-filled tw-start">정리한 기사 읽기</button>}
        {!thumb && <div className="wc-row">{fresh && !demo.is('offline') && <button className="wc-btn is-filled" onClick={() => { setList([MORE, ...list]); setFresh(false); setOld(false); see(top); }}>새 소식 1개 보기</button>}<button className="wc-btn is-outline" onClick={() => setOld(!old)}>{old ? '새것부터 보기' : '처음부터 보기'}</button></div>}
        <ol className="pr-flow">{show.slice(0, thumb ? 2 : undefined).map((p, i) => <li key={p.id} ref={i === 0 ? top : undefined} tabIndex={-1}><time>{p.at} · {p.ago}</time><p>{p.t}</p>{!p.ok ? <><Mark state="warn" icon="hourglass_empty">확인 중</Mark><small>{p.who}</small></> : p.was ? <><Mark state="warn" icon="edit">바로잡음</Mark><small>앞서 “{p.was}”고 쓴 것은 틀렸어요</small></> : <Mark state="ok" icon="check">확인됨</Mark>}</li>)}</ol>
        <Say thumb={thumb}>{fresh && !end ? '새 소식이 1개 있어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 지금까지 이야기 ── */

const DAYS: [string, string, string][] = [['2026년 9월 3일', '시민 모임이 밤에 여는 도서관을 바란다는 글을 시에 냈다.', '시민 모임, 밤 도서관 바라'], ['2026년 11월 20일', '시가 시민 1,200명에게 물었다. 열에 일곱이 좋다고 했다.', '시민 열에 일곱 “좋다”'], ['2026년 12월 28일', '시가 내년 3월부터 다섯 곳을 밤 10시까지 연다고 밝혔다.', '밤 10시까지 연다']];

/** 한 줄로 무슨 일인지 먼저 쓴다. 오래된 것부터 날짜와 함께 두고, 아직 모르는 것을 따로 쓴다. 누가 옳은지 정하지 않는다. */
export function StorySoFar({ thumb = false }: P = {}) {
  const [word, setWord] = useState('');
  const demo = useDemoState(() => setWord(''));
  const title = useRef<HTMLHeadingElement>(null);
  const old = demo.is('old');
  return (
    <States demo={demo} thumb={thumb} more={{ old: '정리한 지 오래됨', known: '모르는 것 없음' }} show={{ loading: <Loading what="이야기" title="밤에 여는 도서관" />, offline: null, error: <LoadError what="이야기를" heading="밤에 여는 도서관" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="지금까지 이야기" title="밤에 여는 도서관" sub={`${old ? '10월 2일' : '12월 28일'}에 이하늘 기자가 정리했어요`} />
        <Off demo={demo} text="받아 둔 정리예요." />
        {old && <Line icon="history" warn>석 달 전에 정리했어요. 그 뒤 일은 들어 있지 않아요</Line>}
        <p className="pr-body">가온시가 동네 도서관을 밤에도 열지를 두고 시민과 시가 이야기해 온 일이에요.</p>
        <ol className="pr-flow">{DAYS.slice(0, old ? 1 : thumb ? 2 : undefined).map(([d, t, a]) => <li key={d}><h4>{d}</h4><p>{t}</p>{!thumb && <a className="wc-link" href="#news-article" onClick={(e) => e.preventDefault()}>{a} 기사 읽기</a>}</li>)}</ol>
        {!thumb && <>{!demo.is('known') && <section className="ai-box"><h4>아직 모르는 것</h4><ul className="dk-dots"><li>한 해에 돈이 얼마나 드는지</li><li>다섯 곳이 어디인지</li></ul></section>}
          <section><h4>나오는 사람과 말</h4><ul className="ai-list">{[['시민 모임', '밤 도서관을 바라는 동네 사람 80명쯤이 모인 곳'], ['순회 사서', '여러 도서관을 돌며 일하는 사서']].map(([w, t]) => <li key={w} className="lv-wrap"><button className="wc-btn is-text" aria-expanded={word === w} onClick={() => setWord(word === w ? '' : w)}>{w}<Icon name={word === w ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={20} /></button>{word === w && <span className="of-wide">{t}</span>}</li>)}</ul></section></>}
      </div>
    </States>
  );
}

/* ── 더 읽으려면 ── */

/** 막히기 전에 남은 편 수를, 막히면 언제 다시 되는지를 쓴다. 첫 달과 다음 달 값을 같은 크기로 쓰고 돈 안 내는 길도 쓴다. */
export function ArticleLimit({ thumb = false, free = 5, first: one = 1000, then = 7000 }: P & { /** 한 달에 무료 */ free?: number; /** 첫 달, 다음 달부터 */ first?: number; then?: number } = {}) {
  const [shut, setShut] = useState(false);
  const demo = useDemoState(() => { setShut(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), back = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const wall = demo.is('wall', 'failed') , left = demo.is('last') ? 0 : 2, open = demo.is('public');
  return (
    <States demo={demo} thumb={thumb} more={{ last: '마지막 한 편', wall: '다 읽음', public: '꼭 알아야 할 기사' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div className="pr-body"><p>{open ? '내일 새벽까지 큰비가 온다. 강 가까이 사는 사람은 미리 옮겨 달라고 시가 알렸다.' : BODY[0]}</p>{!wall && !thumb && <p>{open ? '모이는 곳은 가온초등학교와 하늘체육관이다.' : BODY[1]}</p>}</div>
        <Off demo={demo} text="이 글은 받아 두어서 계속 읽을 수 있어요." />
        {shut ? <button ref={back} className="wc-btn is-outline tw-start" onClick={() => { setShut(false); see(title); }}>더 읽는 길 다시 보기</button> : <section className="ai-box" aria-label="더 읽으려면">
          <Head at={title} title={send.done ? '이제 모두 읽을 수 있어요' : open ? '누구나 읽을 수 있어요' : wall ? '이번 달 무료 기사를 다 읽었어요' : left ? `이번 달에 ${left}편 더 읽을 수 있어요` : '이번 달 마지막 무료 기사예요'} sub={send.done ? `다음 돈은 1월 28일에 ${won(then)}이에요` : open ? '재난 소식은 편 수에 넣지 않아요' : `1월 1일에 다시 ${free}편이 돼요${wall ? '. 읽던 곳은 기억해 둘게요' : ''}`} />
          {wall && !send.done && <><dl className="pr-pair"><div><dt>첫 달</dt><dd>{won(one)}</dd></div><div><dt>다음 달부터, 달마다</dt><dd>{won(then)}</dd></div></dl><small>끊기는 내 정보에서 바로 할 수 있어요. 전화하지 않아도 돼요.</small>
            {!thumb && <>{send.failed && <Notice title="구독하지 못했어요" text="돈은 나가지 않았어요." />}<div className="wc-row"><Go send={send} demo={demo} label={`첫 달 ${won(one)}에 구독하기`} busy="구독하는 중" again="다시 하기" onGo={() => send.go()} /><button className="wc-btn is-outline">이미 구독 중이에요</button></div><Line icon="menu_book">돈을 내지 않으려면 1월 1일에 이어 읽거나 도서관에서 볼 수 있어요</Line></>}</>}
          {!thumb && !send.done && <button className="wc-btn is-text" onClick={() => { setShut(true); see(back); }}>닫기</button>}
        </section>}
        <Say thumb={thumb}>{send.busy ? '구독하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 관심 주제 ── */

type Topic = { t: string; on: boolean; bell: boolean; till?: string };
const TOPICS: Topic[] = [{ t: '우리 동네', on: true, bell: true }, { t: '날씨', on: true, bell: false }, { t: '사고와 재난', on: true, bell: false }];

/** 보기와 알림을 따로 켠다. 힘든 소식은 며칠만 쉴 수 있고 언제 돌아오는지 쓴다. 왜 보이는지 쓰고 짐작한 성향을 넣지 않는다. */
export function TopicFollow({ thumb = false }: P = {}) {
  const [list, setList] = useState(TOPICS);
  const [pick, setPick] = useState(true);
  const [was, setWas] = useState<Topic[] | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'rest' ? TOPICS.map((x, i) => (i === 2 ? { ...x, on: false, till: '1월 4일' } : x)) : TOPICS); setPick(s !== 'plain'); setWas(null); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const put = (t: string, c: Partial<Topic>, words: string) => { setWas(list); setList(list.map((x) => (x.t === t ? { ...x, ...c } : x))); setSay(words); };
  return (
    <States demo={demo} thumb={thumb} more={{ rest: '쉬는 주제', plain: '추천 끔' }} show={{ empty: <Message heading="관심 주제" icon="favorite" title="고른 주제가 없어요" text="고르지 않아도 새 기사를 시간 차례로 볼 수 있어요." />, offline: null, error: <LoadError what="주제를" heading="관심 주제" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title="관심 주제" sub={pick ? '고른 주제의 기사를 먼저 보여요' : '모든 기사를 시간 차례로 보여요'} />
        <Off demo={demo} text="바꾼 것은 이어지면 저장해요." />
        <ul className="ai-list">{list.map((x) => <li key={x.t} className="lv-wrap"><span className="ai-grow of-wide"><Check sw on={x.on} onFlip={() => put(x.t, x.on ? { on: false, bell: false, till: undefined } : { on: true, till: undefined }, x.on ? `${josa(x.t, '을/를')} 뺐어요` : `${josa(x.t, '을/를')} 다시 보여요`)} title={`${x.t} 보기`} note={x.till ? `쉬는 중. ${x.till}에 다시 보여요` : undefined} />{x.on && <Check sw on={x.bell} onFlip={() => put(x.t, { bell: !x.bell }, x.bell ? `${x.t} 알림을 껐어요` : `${x.t} 알림을 켰어요`)} title={`${x.t} 알림 받기`} />}</span>{x.on && !thumb && <button className="wc-btn is-outline" aria-label={`${x.t}, 일주일 쉬기`} onClick={() => { put(x.t, { on: false, bell: false, till: '1월 4일' }, `${josa(x.t, '을/를')} 1월 4일까지 쉬어요`); see(undo); }}>일주일 쉬기</button>}</li>)}</ul>
        {was && !thumb && <Undo at={undo} text={say} onBack={() => { setList(was); setWas(null); setSay('되돌렸어요.'); see(title); }} />}
        {!thumb && <><section className="ai-box"><h4>이 기사가 보이는 까닭</h4><p>{pick ? '“우리 동네”를 고르셔서 “동네 도서관, 밤 10시까지 연다”가 위에 있어요.' : '가장 새로 나온 기사라서 위에 있어요.'}</p><Check sw on={pick} onFlip={() => { setPick(!pick); setSay(pick ? '시간 차례로 보여요.' : '고른 주제를 먼저 보여요.'); }} title="고른 주제 먼저 보기" /></section><Line icon="shield">읽은 기사로 정치 생각이나 건강을 짐작하지 않아요</Line></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 제보하기 ── */

/** 이름을 밝힐지 먼저 묻는다. 숨긴다고 약속할 수 있는 만큼만 쓴다. 사진에 찍은 곳이 남아 있으면 지울지 묻는다. */
export function NewsTip({ thumb = false }: P = {}) {
  const [who, setWho] = useState(thumb ? 'hide' : '');
  const [name, setName] = useState('');
  const [what, setWhat] = useState('');
  const [know, setKnow] = useState('');
  const [photo, setPhoto] = useState<'' | 'ask' | 'clean' | 'keep'>('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { const f = ['failed', 'photo', 'sent'].includes(s); setWho(f ? 'hide' : ''); setName(''); setWhat(f ? '역 계단에 물이 자주 고여요' : ''); setKnow(f ? 'saw' : ''); setPhoto(s === 'photo' ? 'ask' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<HTMLSelectElement>(null), p = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const sent = send.done || demo.is('sent');
  const go = () => { const m = !who ? 'who' : who === 'name' && !name.trim() ? 'name' : !what.trim() ? 'what' : !know ? 'know' : photo === 'ask' ? 'photo' : ''; setBad(m); if (!m) return send.go(); if (m === 'who') first(area); else if (m === 'photo') p.current?.querySelector('button')?.focus(); else ({ name: b, what: a, know: c } as Record<string, { current: HTMLElement | null }>)[m].current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} more={{ photo: '사진에 찍은 곳', sent: '보냄' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={sent ? '받았어요. 번호는 T-2817이에요' : '알려 주고 싶은 일이 있나요?'} sub={sent ? '기자가 읽어요. 기사가 된다고 약속할 수는 없어요' : '가온신문 제보 담당 두 사람이 읽고 1년 뒤에 지워요'} />
        <Off demo={demo} text="보낼 수 없어요. 쓴 것은 이 기기에만 있어요." />
        {sent ? <><Kv rows={[['이름', who === 'name' ? '밝힘' : '밝히지 않음'], ['더 알리려면', '번호를 써서 다시 보내 주세요']]} /><Line icon="info">번호를 잃어버리면 다시 찾아 드릴 수 없어요</Line></> : <>
          <Line icon="call">지금 위험하면 112나 119가 먼저예요</Line>
          <Choose legend="이름을 밝힐까요?" area={area} on={who} onPick={(k) => { setWho(k); setBad(''); }} err={bad === 'who' && '하나를 골라 주세요'} ways={[{ k: 'hide', title: '밝히지 않을래요', note: '이름과 전화번호를 받지 않아요. 쓴 내용으로 누구인지 짐작될 수는 있어요' }, { k: 'name', title: '밝힐게요', note: '기자가 전화로 물어볼 수 있어요. 기사에는 묻고 나서 써요' }]} />
          {!thumb && <>{who === 'name' && <Field label="이름과 전화번호" at={b} value={name} onChange={(v) => { setName(v); setBad(''); }} err={bad === 'name' && '연락할 이름과 번호를 써 주세요'} />}
            <Field label="무슨 일인가요?" at={a} rows={3} value={what} onChange={(v) => { setWhat(v); setBad(''); }} hint="언제, 어디서 있었는지도 써 주세요" err={bad === 'what' && '한 줄이라도 써 주세요'} />
            <Sel label="어떻게 알게 됐나요?" at={c} value={know} all={[['', '골라 주세요'], ['saw', '직접 봤어요'], ['heard', '다른 사람에게 들었어요'], ['paper', '문서나 사진으로 봤어요']]} onChange={(v) => { setKnow(v); setBad(''); }} err={bad === 'know' && '하나를 골라 주세요'} />
            {photo === '' ? <button className="wc-btn is-outline tw-start" onClick={() => { setPhoto('ask'); setTimeout(() => p.current?.querySelector('button')?.focus()); }}><Icon name="photo_camera" size={20} />사진 넣기 (없어도 돼요)</button> : <div ref={p} className="ai-box"><b>계단.jpg</b>{photo === 'ask' ? <><span>사진 파일에 찍은 곳과 때가 들어 있어요. 지울까요?</span><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setPhoto('clean'); setBad(''); see(a); }}>지우고 넣기</button><button className="wc-btn is-outline" onClick={() => { setPhoto('keep'); setBad(''); see(a); }}>그대로 넣기</button></div>{bad === 'photo' && <small className="cr-warn" role="alert">지울지 먼저 골라 주세요</small>}</> : <span>{photo === 'clean' ? '찍은 곳과 때를 지웠어요' : '찍은 곳과 때가 함께 가요'}</span>}</div>}
            {send.failed && <Notice title="보내지 못했어요" text="쓴 것은 그대로 있어요." />}<Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

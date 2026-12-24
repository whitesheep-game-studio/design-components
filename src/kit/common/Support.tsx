import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead, useTick } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { useLater } from './later';
import { Pick, Say } from './Place';
import { Mark } from './People';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
import './common.css';
import './study.css';
import './ops.css';

/*
 * WSDS 1.11.0 고객 상담 8종.
 * 손님·주문·번호는 모두 지어낸 예시다. 아무 데도 보내지 않는다.
 */
type P = { thumb?: boolean };

const mmss = (s: number) => `${Math.floor(s / 60)}분 ${String(s % 60).padStart(2, '0')}초`;

/* ── 문의 목록 ── */

const TICKETS = [
  { id: 't1', title: '결제가 두 번 됐어요', who: '구름 손님', due: '답할 때까지 12분', state: 'warn' as const, see: '' },
  { id: 't2', title: '배송지를 바꾸고 싶어요', who: '노을 손님', due: '20분 늦었어요', state: 'bad' as const, see: '최나무 님이 보고 있어요' },
  { id: 't3', title: '색이 사진과 달라요', who: '바람 손님', due: '내일 오전 10시까지', state: undefined, see: '' },
];

const TEXT: Record<string, string> = { t1: '주문 77번 결제가 두 번 됐어요. 카드 끝자리는 ••42예요.', t2: '이사했어요. 주문 71번을 새 주소로 보내 주세요.', t3: '사진에서는 파란색인데 초록색이 왔어요.', t4: '12월 3일 영수증이 필요해요.', t5: '이름을 샘물로 바꾸고 싶어요.' };

/** 늦은 것이 위에 온다. 새 문의는 줄을 밀지 않고 개수로 알린다. */
export function TicketQueue({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState<string[]>([]);
  const [fresh, setFresh] = useState(2);
  const [tab, setTab] = useState<'free' | 'mine' | 'every'>('free');
  const [open, setOpen] = useState('');
  const id = useId();
  const [say, setSay] = useState('');
  const added = fresh ? [] : [{ id: 't4', title: '영수증을 다시 받고 싶어요', who: '이슬 손님', due: '오늘 오후 5시까지', state: undefined, see: '' }, { id: 't5', title: '회원 이름을 바꿔 주세요', who: '샘물 손님', due: '오늘 오후 6시까지', state: undefined, see: '' }];
  const sorted = [TICKETS[1], TICKETS[0], ...added, TICKETS[2]];
  const rows = sorted.filter((t) => (tab === 'every' || (tab === 'mine') === mine.includes(t.id)));
  const free = sorted.length - mine.length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="문의" title="문의" />, error: <LoadError what="문의를" heading="문의" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="문의" sub="답하기로 한 때가 가까운 순서" />
        <div className="ai-ways" role="group" aria-label="문의 나누기"><button className="ai-chip" aria-pressed={tab === 'free'} onClick={() => setTab('free')}>아무도 안 맡음 {free}</button><button className="ai-chip" aria-pressed={tab === 'mine'} onClick={() => setTab('mine')}>내가 맡음 {mine.length}</button><button className="ai-chip" aria-pressed={tab === 'every'} onClick={() => setTab('every')}>모두 {sorted.length + 2}</button></div>
        {tab === 'free' && fresh > 0 && <button className="wc-btn is-outline is-wide" onClick={() => { setFresh(0); setSay('새 문의 2개를 넣었어요.'); }}>새 문의 {fresh}개 보기</button>}
        {rows.length === 0 ? <p className="ai-box">{tab === 'mine' ? '맡은 문의가 없어요. 목록에서 하나 맡아 보세요.' : '남은 문의가 없어요.'}</p> : <ul className="ai-list op-stock">{rows.map((t) => (
          <li key={t.id}><span className="ai-grow"><button className="op-link" aria-expanded={open === t.id} aria-describedby={`${id}${t.id}`} onClick={() => setOpen(open === t.id ? '' : t.id)}><b>{t.title}</b></button>{open === t.id && <p>{TEXT[t.id]}</p>}<small id={`${id}${t.id}`}>{t.who}{t.see && ` · ${t.see}`}<span className="wc-visually-hidden">, {t.due}</span></small></span><Mark state={t.state} icon={t.state ? 'warning' : 'schedule'}>{t.due}</Mark>
            {mine.includes(t.id) ? <button className="wc-btn is-text" aria-label={`${t.title}, 내려놓기`} onClick={() => { setMine(mine.filter((m) => m !== t.id)); setSay('내려놓았어요. 다른 사람이 맡을 수 있어요.'); }}>내려놓기</button> : <button className="wc-btn is-outline" aria-label={`${t.title}, 맡기`} onClick={() => { setMine([...mine, t.id]); setSay(`${josa(`"${t.title}"`, '을/를')} 맡았어요.`); }}>맡기</button>}</li>
        ))}{tab === 'every' && <><li><span className="ai-grow"><b>쿠폰이 안 들어가요</b><small>가람 손님 · 김하늘 님이 맡음</small></span><Mark icon="hourglass_empty">손님 답을 기다림</Mark></li><li><span className="ai-grow"><b>주소가 틀렸어요</b><small>여울 손님 · 오늘 오전 11시에 끝냄</small></span><Mark state="ok" icon="check">끝남</Mark></li></>}</ul>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 문의 상세 ── */

type Line = { who: 'guest' | 'me' | 'note'; text: string; at: string };

/** 손님에게 가는 답과 팀 메모는 칸도 버튼 이름도 다르다. */
export function TicketDetail({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'failed') { setKind('me'); setState('답할 차례'); setDraft((d) => ({ ...d, me: d.me || '한 번은 3~5일 안에 저절로 취소돼요.' })); } });
  const [lines, setLines] = useState<Line[]>([{ who: 'guest', text: '주문 77번 결제가 두 번 됐어요. 카드 끝자리는 ••42예요.', at: '오후 1시 40분' }, { who: 'note', text: '결제 회사에 확인하는 중. 한 번은 저절로 취소될 것 같아요.', at: '오후 1시 48분' }]);
  const [kind, setKind] = useState<'me' | 'note'>('me');
  const [draft, setDraft] = useState<Record<string, string>>({ me: '', note: '' });
  const [state, setState] = useState<'답할 차례' | '손님을 기다림' | '끝냄'>('답할 차례');
  const [bad, setBad] = useState(false);
  const [hand, setHand] = useState<'' | 'ask' | string>('');
  const [say, setSay] = useState('');
  const id = useId();
  const send = (next: typeof state) => {
    const text = draft[kind].trim();
    if (!text) { setBad(true); document.getElementById(id)?.focus(); return; }
    setLines([...lines, { who: kind, text, at: '방금' }]); setDraft({ ...draft, [kind]: '' });
    if (kind === 'me') setState(next);
    setSay(kind === 'note' ? '팀 메모를 남겼어요. 손님에게는 보이지 않아요.' : next === '끝냄' ? '답을 보내고 끝냈어요.' : '답을 보냈어요. 손님을 기다려요.');
  };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <AiHead title="결제가 두 번 됐어요" sub="문의 305번 · 구름 손님 · 주문 77번 · 지난 문의 2개"><Mark state={state === '끝냄' ? 'ok' : undefined} icon={state === '끝냄' ? 'check' : 'schedule'}>{state}</Mark></AiHead>
        {demo.is('failed') && <Notice title="답을 보내지 못했어요" text="쓴 답은 아래에 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); send('손님을 기다림'); }} />}
        {hand && hand !== 'ask' && <section className="ai-box" role="status"><p><b>{hand} 님에게 넘겼어요</b><small>쓰던 답과 팀 메모도 함께 갔어요. 손님에게는 담당이 바뀌었다고 알려요.</small></p><button className="wc-btn is-outline" onClick={() => { setHand(''); setSay('다시 내가 맡아요.'); }}>다시 가져오기</button></section>}
        <ol className="op-talk" aria-label="주고받은 글">{lines.map((l, i) => <li key={i} data-who={l.who}><small>{l.who === 'guest' ? '구름 손님' : l.who === 'me' ? '김하늘 → 손님' : '팀 메모 · 손님은 못 봐요'} · {l.at}</small><p>{l.text}</p></li>)}</ol>
        {state === '끝냄' ? <section className="ai-box"><p>손님이 답하면 다시 열려요.</p><button className="wc-btn is-outline" onClick={() => { setState('답할 차례'); setSay('문의를 다시 열었어요.'); }}>다시 열기</button></section> : (
          (!hand || hand === 'ask') && <section className="op-write" data-kind={kind}>
            <div className="ai-ways" role="group" aria-label="쓸 글"><button className="ai-chip" aria-pressed={kind === 'me'} onClick={() => { setKind('me'); setBad(false); }}>손님에게 답</button><button className="ai-chip" aria-pressed={kind === 'note'} onClick={() => { setKind('note'); setBad(false); }}>팀 메모</button></div>
            <div className="ai-field"><label htmlFor={id}>{kind === 'me' ? '구름 손님에게 갈 답' : '팀만 보는 메모'}</label><textarea id={id} className="wc-input" rows={3} value={draft[kind]} aria-invalid={bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setDraft({ ...draft, [kind]: e.target.value }); setBad(false); setSay('쓰는 글을 저장했어요.'); }} /><span id={`${id}e`} className="wc-error">{bad && (kind === 'me' ? '보낼 답을 써 주세요.' : '남길 메모를 써 주세요.')}</span></div>
            <div className="wc-row">{kind === 'me' ? <><button className="wc-btn is-filled" onClick={() => send('손님을 기다림')}>답 보내고 기다리기</button><button className="wc-btn is-outline" onClick={() => send('끝냄')}>답 보내고 끝내기</button></> : <button className="wc-btn is-outline" onClick={() => send(state)}>메모 남기기</button>}<button className="wc-btn is-text" aria-expanded={hand === 'ask'} onClick={() => setHand(hand ? '' : 'ask')}>다른 사람에게 넘기기</button></div>
            {hand === 'ask' && <div className="wc-row" role="group" aria-label="넘길 사람">{['박바다', '최나무'].map((w) => <button key={w} className="wc-btn is-outline" onClick={() => { setHand(w); setSay(`${w} 님에게 넘겼어요.`); }}>{w} 님</button>)}</div>}
          </section>
        )}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 답할 때까지 남은 시간 ── */

/** 남은 시간과 끝나는 시각을 함께 쓴다. 멈추면 까닭을 쓴다. */
export function SlaTimer({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { const n = s === 'soon' ? 120 : s === 'over' || s === 'missed' ? -1200 : 754; end.current = Date.now() + n * 1000; setLeft(n); setPaused(false); setRest(0); setDone(s === 'missed' ? n : null); setSay(''); });
  const [left, setLeft] = useState(754);
  const [paused, setPaused] = useState(false);
  /** 답한 때에 남아 있던 초. 늦었으면 0보다 작다. */
  const [done, setDone] = useState<number | null>(null);
  const [say, setSay] = useState('');
  /** 끝나는 시각. 다른 탭에 다녀와도 맞도록 시계와 견주어 센다. */
  const end = useRef(0);
  /** 멈춰 있던 초. 약속한 시각도 그만큼 늦춘다. */
  const [rest, setRest] = useState(0);
  const stopped = useRef(0);
  useEffect(() => { end.current = Date.now() + 754000; }, []);
  useTick(!paused && done === null && !thumb, 1000, () => {
    const n = Math.round((end.current - Date.now()) / 1000);
    if (left > 300 && n <= 300) setSay('5분 남았어요.');
    else if (left >= 0 && n < 0) setSay('약속한 시각이 지났어요.');
    setLeft(n);
  });
  const hold = () => {
    if (paused) { const gone = Date.now() - stopped.current; end.current += gone; setRest(rest + gone / 1000); } else stopped.current = Date.now();
    setPaused(!paused);
    setSay(paused ? '다시 세기 시작했어요.' : '손님에게 물어보고 멈췄어요.');
  };
  const due = 40 + Math.floor(rest / 60);
  const dueAt = `오후 ${2 + Math.floor(due / 60)}시 ${due % 60 ? `${due % 60}분` : ''}`.trim();
  const now = done ?? left;
  const late = now < 0;
  const word = done !== null ? (late ? `${mmss(-done)} 늦게 답했어요` : `${mmss(3600 - done)} 만에 답했어요`) : paused ? '멈췄어요' : late ? `${mmss(-left)} 늦었어요` : `${mmss(left)} 남았어요`;
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ soon: '곧 끝남', over: '늦음', missed: '늦게 답함' }}>
      <div className="wc ai">
        <AiHead title="첫 답까지" sub="받고 1시간 안에 답하기로 했어요" />
        <section className="ai-answer" data-state={late ? 'late' : undefined}>
          <p className="st-total"><strong role="timer" aria-live="off">{word}</strong><small>{done !== null ? (late ? `약속한 시각을 넘겼어요. ${dueAt}까지였어요.` : '약속을 지켰어요.') : paused ? '손님의 답을 기다리는 동안에는 세지 않아요.' : late ? '먼저 늦었다고 알리고 언제 답할지 써 주세요.' : `${dueAt}까지예요.${left < 300 ? ' 곧 끝나요. 늦을 것 같으면 먼저 알려 주세요.' : ''}`}</small></p>
          <div className="st-line" role="meter" aria-label="쓴 시간" aria-valuemin={0} aria-valuemax={60} aria-valuenow={Math.min(60, Math.round((3600 - now) / 60))} aria-valuetext={word}><i style={{ width: `${Math.min(100, ((3600 - now) / 3600) * 100)}%` }} /></div>
          {done === null && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { if (paused) hold(); setDone(left); setPaused(false); setSay(late ? '첫 답을 늦게 보냈어요.' : '첫 답을 보냈어요.'); }}>답했어요</button><button className="wc-btn is-outline" onClick={hold}>{paused ? '다시 세기' : '손님에게 묻고 멈추기'}</button></div>}
        </section>
        <ul className="ai-list"><li><span className="ai-grow"><b>노을 손님 · 배송지 바꾸기</b><small>오후 2시 8분까지였어요</small></span><Mark state="bad" icon="warning">20분 늦음</Mark></li><li><span className="ai-grow"><b>바람 손님 · 색이 달라요</b><small>일하는 시간만 세요. 내일 오전 10시까지</small></span><Mark icon="schedule">4시간 33분 남음</Mark></li></ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자주 쓰는 답 ── */

const CANNED = [
  { id: 'c1', name: '취소가 늦게 보일 때', text: '{손님}, 주문 {주문}의 취소는 카드 회사에 따라 3~5일 뒤에 보여요.', old: '' },
  { id: 'c2', name: '배송지 바꾸기', text: '{손님}, 주문 {주문}의 배송지를 {새 주소}로 바꿨어요.', old: '' },
  { id: 'c3', name: '쉬는 날 안내', text: '{손님}, 쉬는 날에는 답이 하루 늦을 수 있어요.', old: '8개월 전에 고친 답이에요' },
];
const FILL: Record<string, string> = { 손님: '구름 손님', 주문: '77번' };

/** 고르면 채운 글을 먼저 보인다. 저절로 보내지 않는다. */
export function CannedReplies({ thumb = false }: P = {}) {
  const [word, setWord] = useState('');
  const [at, setAt] = useState(thumb ? 'c1' : '');
  const [extra, setExtra] = useState('');
  const [reply, setReply] = useState('');
  const [say, setSay] = useState('');
  /** 넣기 앞의 글. 되돌릴 때 쓴다. */
  const [was, setWas] = useState<string | null>(null);
  const id = useId();
  const box = useRef<HTMLTextAreaElement>(null);
  const rows = CANNED.filter((c) => (c.name + c.text).includes(word.trim()));
  const now = rows.find((c) => c.id === at);
  const full = (t: string) => t.replace(/\{(.+?)\}(로)?/g, (_, k: string, ro = '') => { const v = FILL[k] ?? (extra.trim() || `[${k}]`); return ro ? josa(v, '으로/로') : v; });
  const miss = now?.text.includes('{새 주소}') && !extra.trim();
  return (
    <div className="wc ai">
      <h3>자주 쓰는 답</h3>
      <div className="ai-field"><label htmlFor={`${id}s`}>답 찾기</label><input id={`${id}s`} type="search" className="wc-input" placeholder="예: 배송지" value={word} onChange={(e) => { setWord(e.target.value); setAt(''); }} onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); document.querySelector<HTMLInputElement>(`[name="${id}"]`)?.focus(); } }} /></div>
      {rows.length === 0 ? <p className="ai-box">"{word}"에 맞는 답이 없어요. 짧은 말로 찾아보세요.</p> : <fieldset className="sv-picks"><legend className="wc-visually-hidden">답 고르기</legend>{rows.map((c) => <Pick key={c.id} name={id} on={at === c.id} onPick={() => { setAt(c.id); setExtra(''); }} title={c.name} note={c.old || undefined} />)}</fieldset>}
      {now && <section className="ai-box"><b>이렇게 들어가요</b><p>{full(now.text)}</p>{now.text.includes('{새 주소}') && <div className="ai-field"><label htmlFor={`${id}x`}>새 주소 (채워야 넣을 수 있어요)</label><input id={`${id}x`} className="wc-input" value={extra} onChange={(e) => setExtra(e.target.value)} /></div>}<button className="wc-btn is-filled" disabled={miss} onClick={() => { setWas(reply); setReply([reply.trimEnd(), full(now.text)].filter(Boolean).join('\n')); setAt(''); setSay(reply.trim() ? '쓰던 글 뒤에 이어 붙였어요.' : '답 칸에 넣었어요. 고친 뒤에 보내 주세요.'); setTimeout(() => box.current?.focus()); }}>답 칸에 넣기</button></section>}
      {!thumb && <div className="ai-field"><label htmlFor={`${id}r`}>구름 손님에게 갈 답</label><textarea ref={box} id={`${id}r`} className="wc-input" rows={3} value={reply} onChange={(e) => { setReply(e.target.value); setWas(null); }} />{was !== null && <button className="wc-btn is-text op-start" onClick={() => { setReply(was); setWas(null); setSay('넣은 답을 뺐어요.'); box.current?.focus(); }}>넣은 답 되돌리기</button>}</div>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 도움말 ── */

const HELP = [
  { id: 'h1', q: '주문을 취소하고 싶어요', also: '환불 반품', a: ['주문 목록에서 취소할 주문을 골라요.', '취소하기를 누르고 까닭을 골라요.', '보내기 전이면 바로 취소돼요. 이미 보냈으면 반품으로 바뀌어요.'], when: '12월 10일에 고침 · 앱 4.2부터' },
  { id: 'h2', q: '알림이 안 와요', also: '소리 푸시', a: ['기기 설정에서 이 앱의 알림을 켜요.', '앱의 알림 설정에서 받을 것을 골라요.'], when: '11월 2일에 고침 · 앱 4.0부터' },
  { id: 'h3', q: '비밀번호를 잊었어요', also: '로그인 암호', a: ['로그인 화면에서 비밀번호 다시 만들기를 눌러요.', '메일에 온 링크를 열고 새로 정해요.'], when: '10월 21일에 고침 · 모든 앱' },
];

/** 손님이 묻는 말로 쓴다. 못 찾으면 찾은 말을 들고 물어보러 간다. */
export function HelpCenter({ thumb = false }: P = {}) {
  const [word, setWord] = useState('');
  const [at, setAt] = useState('');
  const [good, setGood] = useState<'' | 'yes' | 'no'>('');
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const page = HELP.find((h) => h.id === at);
  const go = (to: string) => { const was = at; setAt(to); setGood(''); setSay(''); setTimeout(() => (to ? title.current : document.getElementById(id + was) ?? title.current)?.focus()); };
  const rows = HELP.filter((h) => (h.q + h.also).includes(word.trim()));
  const ask = <button className="wc-btn is-outline" onClick={() => setSay(word.trim() ? `${josa(`"${word.trim()}"`, '이라고/라고')} 적은 채로 문의를 열어요. (예시)` : '문의를 열어요. (예시)')}>사람에게 물어보기</button>;
  if (page) return (
    <div className="wc ai">
      <button className="wc-btn is-text op-start" onClick={() => go('')}><Icon name="arrow_back" size={18} />도움말 목록</button>
      <article><h3 ref={title} tabIndex={-1}>{page.q}</h3><ol className="op-how-to">{page.a.map((x) => <li key={x}>{x}</li>)}</ol><p className="wc-muted">{page.when}</p></article>
      <section className="ai-box" aria-label="도움이 됐나요">{good === 'yes' ? <p>알려 줘서 고마워요.</p> : good === 'no' ? <><b>무엇이 빠졌나요?</b><div className="ai-ways">{['화면이 달라요', '내 경우가 없어요', '말이 어려워요'].map((w) => <button key={w} className="ai-chip" onClick={() => setSay(`${josa(`"${w}"`, '이라고/라고')} 적어 두었어요.`)}>{w}</button>)}</div>{ask}</> : <><b>도움이 됐나요?</b><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setGood('yes')}>됐어요</button><button className="wc-btn is-outline" onClick={() => setGood('no')}>안 됐어요</button></div></>}</section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  return (
    <div className="wc ai">
      <h3 ref={title} tabIndex={-1}>무엇을 도와드릴까요?</h3>
      <div className="ai-field"><label htmlFor={id}>도움말 찾기</label><input id={id} type="search" className="wc-input" placeholder="예: 환불" value={word} onChange={(e) => setWord(e.target.value)} /></div>
      <span role="status" className="wc-visually-hidden">{word.trim() && (rows.length ? `글 ${rows.length}개를 찾았어요.` : '맞는 글이 없어요.')}</span>
      {rows.length ? <section><h4>{word.trim() ? `찾은 글 ${rows.length}개` : '많이 찾는 글'}</h4><ul className="ai-list">{rows.map((h) => <li key={h.id}><button id={id + h.id} className="op-link" onClick={() => go(h.id)}><span className="ai-grow">{h.q}</span><Icon name="chevron_right" size={20} /></button></li>)}</ul></section> : <p className="ai-box">"{word}"에 맞는 글이 없어요. 바로 물어보셔도 돼요.</p>}
      <section className="ai-box"><span><b>평일 오전 9시~오후 6시에 사람이 답해요</b><small className="op-block">지금 물으면 보통 20분 안에 답해요.</small></span>{ask}</section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 문의 보내기 ── */

/** 보내기 전에 답이 언제 올지 쓴다. 실패해도 쓴 글은 남는다. */
export function ContactForm({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [topic, setTopic] = useState('');
  const [text, setText] = useState('');
  const [order, setOrder] = useState('');
  const [info, setInfo] = useState(true);
  const [bad, setBad] = useState(false);
  const [sent, setSent] = useState(false);
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const later = useLater();
  const [busy, setBusy] = useState(false);
  const [kept, setKept] = useState(false);
  const [photo, setPhoto] = useState(false);
  const [say, setSay] = useState('');
  const off = demo.is('offline');
  const when = demo.is('closed') ? '내일 오전 11시' : '오늘 오후 4시';
  useWhenOnline(demo, () => { if (kept) { setKept(false); setSay('이어졌어요. 적어 둔 문의를 보낼 수 있어요.'); } });
  const send = () => {
    if (!topic || !text.trim()) { setBad(true); document.getElementById(id + (topic ? 't' : 'k'))?.focus(); return; }
    if (off) { setKept(true); setSay('이 기기에 적어 두었어요. 아직 보내지 않았어요.'); return; }
    setBusy(true); setSay('보내는 중이에요.');
    later(700, () => { setBusy(false); setSay(''); setSent(true); setTimeout(() => title.current?.focus()); });
  };
  if (sent) return (
    <div className="wc ai">
      <section className="ai-box"><h3 ref={title} tabIndex={-1}>문의 306번으로 받았어요</h3><button className="wc-btn is-text op-start" onClick={async () => setSay((await copyText('306')) ? '번호를 복사했어요.' : '복사하지 못했어요. 306을 적어 두세요.')}><Icon name="content_copy" size={18} />번호 복사하기</button><ol className="op-how-to"><li>{when}까지 답을 드려요.</li><li>답은 앱 알림과 메일로 가요.</li><li>더 할 말이 있으면 이 문의에 이어서 쓰세요.</li></ol><button className="wc-btn is-outline" onClick={() => { setSent(false); setText(''); setTopic(''); setOrder(''); setInfo(true); setPhoto(false); setBad(false); setSay(''); }}>다른 문의 쓰기</button></section>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }} more={{ closed: '상담 시간이 아님' }}>
      <div className="wc ai">
        <AiHead title="물어보기" sub={`지금 보내면 ${when}까지 답해요`} />
        {demo.is('closed') && <Notice kind="info" title="지금은 상담 시간이 아니에요" text="평일 오전 9시부터 오후 6시까지 답해요. 문의는 지금 남겨도 돼요." />}
        {demo.is('failed') && <Notice title="보내지 못했어요" text="쓴 글은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 글은 이 기기에 남아요. 이어지면 보낼 수 있어요." />}
        <div className="ai-field"><label htmlFor={`${id}k`}>무엇에 관한 건가요?</label><select id={`${id}k`} className="ws-select" value={topic} aria-invalid={(bad && !topic) || undefined} aria-describedby={`${id}ke`} onChange={(e) => setTopic(e.target.value)}><option value="">골라 주세요</option><option>주문과 배송</option><option>앱이 이상해요</option><option>그 밖에</option></select><span id={`${id}ke`} className="wc-error">{bad && !topic && '주제를 골라 주세요.'}</span></div>
        {topic === '주문과 배송' && <div className="ai-field"><label htmlFor={`${id}o`}>주문 번호 (몰라도 돼요)</label><input id={`${id}o`} className="wc-input" inputMode="numeric" value={order} onChange={(e) => setOrder(e.target.value)} /></div>}
        <div className="ai-field"><label htmlFor={`${id}t`}>무슨 일이 있었나요?</label><textarea id={`${id}t`} className="wc-input" rows={4} value={text} aria-invalid={(bad && !text.trim()) || undefined} aria-describedby={`${id}te`} onChange={(e) => setText(e.target.value)} /><span id={`${id}te`} className={bad && !text.trim() ? 'wc-error' : 'wc-muted'}>{bad && !text.trim() ? '무슨 일인지 한 줄만 써 주세요.' : '비밀번호와 카드 번호는 쓰지 마세요.'}</span></div>
        {topic === '앱이 이상해요' && <div className="ai-box"><label className="wc-row st-switch"><input type="checkbox" checked={info} onChange={(e) => setInfo(e.target.checked)} />기기 정보를 함께 보내기</label>{info && <p className="wc-muted">보내는 것: 앱 4.2, 기기 종류, 화면 크기. 이름과 위치는 보내지 않아요.</p>}</div>}
        <button className="wc-btn is-outline op-start" aria-pressed={photo} onClick={() => { setPhoto(!photo); setSay(photo ? '사진을 뺐어요.' : '사진 1장을 넣었어요. (예시)'); }}><Icon name="photo_camera" size={18} />{photo ? '사진 1장 빼기' : '사진 붙이기 (안 해도 돼요)'}</button>
        <p className="wc-muted">답은 앱 알림과 메일(ha•••@example.com)로 드려요.</p>
        <button className="wc-btn is-filled" disabled={busy} onClick={send}>{busy ? '보내는 중' : off ? '이 기기에 적어 두기' : '보내기'}</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 상담 만족도 ── */

const FACES: [string, string][] = [['많이 아쉬워요', 'sentiment_very_dissatisfied'], ['아쉬워요', 'sentiment_dissatisfied'], ['보통이에요', 'sentiment_neutral'], ['좋아요', 'sentiment_satisfied'], ['아주 좋아요', 'sentiment_very_satisfied']];

/** 단계마다 글을 붙인다. 건너뛰기를 숨기지 않는다. */
export function SatisfactionSurvey({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [rate, setRate] = useState(-1);
  const [why, setWhy] = useState<string[]>([]);
  const [call, setCall] = useState(false);
  const [end, setEnd] = useState<'' | 'sent' | 'skip'>('');
  const [more, setMore] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const finish = (e: 'sent' | 'skip') => { setEnd(e); setTimeout(() => title.current?.focus()); };
  if (end) return <div className="wc ai"><section className="ai-box"><h3 ref={title} tabIndex={-1}>{end === 'sent' ? '남겨 주셔서 고마워요' : '건너뛰었어요'}</h3><p>{end === 'skip' ? '이 상담은 다시 묻지 않을게요.' : call ? '내일까지 다른 상담원이 연락드려요.' : '상담 팀이 모아서 읽어요.'}</p><button className="wc-btn is-text" onClick={() => setEnd('')}>다시 고치기</button></section></div>;
  if (demo.is('expired') && !thumb) return <States demo={demo} show={{}} more={{ expired: '때가 지남' }}><div className="wc ai"><Message heading="상담은 어땠나요?" icon="schedule" title="평가할 수 있는 때가 지났어요" text="상담이 끝나고 7일 동안 남길 수 있어요. 할 말이 있으면 문의로 보내 주세요." /></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ expired: '때가 지남' }}>
      <div className="wc ai">
        <AiHead title="상담은 어땠나요?" sub="결제가 두 번 된 일 · 김하늘 상담원" />
        <fieldset className="op-faces"><legend className="wc-visually-hidden">만족한 정도</legend>{FACES.map(([w, i], n) => <label key={w} data-on={rate === n || undefined}><input type="radio" className="wc-visually-hidden" name={id} checked={rate === n} onChange={() => { setRate(n); setWhy([]); setSay(`${josa(`"${w}"`, '으로/로')} 저장했어요.`); if (n > 1) setCall(false); }} /><Icon name={i as 'add'} size={32} filled={rate === n} /><span>{w}</span></label>)}</fieldset>
        {rate >= 0 && <><section><h4>{rate < 2 ? '무엇이 아쉬웠나요?' : '무엇이 기억에 남나요?'} (안 골라도 돼요)</h4><div className="ai-ways">{(rate < 2 ? ['늦게 답했어요', '해결이 안 됐어요', '말이 어려웠어요'] : ['빨리 답했어요', '잘 알려 줬어요', '친절했어요']).map((w) => <button key={w} className="ai-chip" aria-pressed={why.includes(w)} onClick={() => setWhy(why.includes(w) ? why.filter((x) => x !== w) : [...why, w])}>{w}</button>)}</div></section>
          <div className="ai-field"><label htmlFor={`${id}m`}>한마디 (안 써도 돼요)</label><textarea id={`${id}m`} className="wc-input" rows={2} value={more} onChange={(e) => setMore(e.target.value)} /></div>
          {rate < 2 && <label className="wc-row st-switch"><input type="checkbox" checked={call} onChange={(e) => setCall(e.target.checked)} />다른 상담원이 다시 연락하면 좋겠어요</label>}</>}
        <div className="wc-row"><button className="wc-btn is-filled" disabled={rate < 0} onClick={() => finish('sent')}>남기기</button><button className="wc-btn is-outline" onClick={() => finish('skip')}>건너뛰기</button></div>
        {!thumb && <p className="wc-muted">상담 팀이 봐요. 이름은 함께 보이지 않아요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 상담원 상태 ── */

const CREW = [{ name: '박바다', on: '받는 중', n: 2 }, { name: '최나무', on: '받는 중', n: 4 }, { name: '이서윤', on: '자리 비움', n: 0 }];

/** 쉬어도 맡은 문의는 남는다. 등수를 매기지 않는다. */
export function AgentStatus({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setMine(s === 'full' ? 5 : 3); setState('ready'); setSay(''); });
  const [state, setState] = useState('ready');
  const [mine, setMine] = useState(3);
  const [back, setBack] = useState('15분 뒤');
  const [say, setSay] = useState('');
  const id = useId();
  const open = CREW.filter((c) => c.on === '받는 중').length + (state === 'ready' ? 1 : 0);
  const set = (s: string, w: string) => { setState(s); setSay(`${josa(w, '으로/로')} 바꿨어요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ full: '꽉 참', busy: '상담 중', after: '정리 중' }}>
      <div className="wc ai">
        <AiHead title="내 상태" sub={`지금 문의 ${mine}개를 맡고 있어요`} />
        {demo.is('busy') && <section className="ai-box"><Mark icon="call">상담 중</Mark><p>구름 손님과 4분째 이야기하고 있어요. 끝날 때까지 새 문의는 오지 않아요.</p></section>}
        {demo.is('after') && <section className="ai-box"><Mark icon="edit">정리 중</Mark><p>메모를 쓰는 동안 새 문의는 오지 않아요. 2분 뒤에 더 필요한지 물어볼게요.</p><button className="wc-btn is-filled" onClick={() => { demo.back(); setSay('정리를 끝냈어요. 다시 받는 중이에요.'); }}>정리 끝내기</button></section>}
        <fieldset className="sv-picks"><legend className="wc-visually-hidden">상태 고르기</legend>
          <Pick name={id} on={state === 'ready'} onPick={() => set('ready', '받는 중')} title="받는 중" note={mine >= 5 ? '5개를 맡아 꽉 찼어요. 하나를 끝내면 새 문의가 와요' : `${5 - mine}개 더 받을 수 있어요`} />
          <Pick name={id} on={state === 'rest'} onPick={() => set('rest', '쉬는 중')} title="쉬는 중" note="새 문의만 멈춰요. 팀에는 자리 비움으로 보여요" />
          <Pick name={id} on={state === 'off'} onPick={() => set('off', '오늘 끝')} title="오늘 끝" note="내일 오전 9시까지 새 문의를 받지 않아요" />
        </fieldset>
        {state === 'rest' && <section><h4>언제 돌아오나요?</h4><div className="ai-ways">{['15분 뒤', '30분 뒤', '1시간 뒤'].map((w) => <button key={w} className="ai-chip" aria-pressed={back === w} onClick={() => setBack(w)}>{w}</button>)}</div><p className="wc-muted">{back}에 돌아왔는지 물어볼게요. 저절로 바꾸지 않아요.</p></section>}
        {state !== 'ready' && mine > 0 && <section className="ai-box"><span><b>맡은 문의 {mine}개는 그대로 있어요</b><small className="op-block">급한 것이 있으면 넘겨 주세요.</small></span><button className="wc-btn is-outline" onClick={() => { setMine(Math.max(0, mine - 3)); setSay(`문의 ${Math.min(3, mine)}개를 박바다 님에게 넘겼어요.`); }}>박바다 님에게 {mine > 3 ? '3개 ' : ''}넘기기</button></section>}
        <section><h4>팀</h4><p>기다리는 손님 2명 · 가장 오래 기다린 시간 6분</p>{open < 3 && <p className="ai-warn"><Icon name="info" size={18} />{open}명이 받고 있어요. 답이 늦어질 수 있어요.</p>}<ul className="ai-list">{CREW.map((c) => { const n = c.name === '박바다' && mine === 0 ? c.n + 3 : c.n; return <li key={c.name}><span className="ai-grow"><b>{c.name}</b><small>{c.on}</small></span>{c.on === '받는 중' && <span>{n >= 5 ? '꽉 찼어요' : `${n}개 맡음 · ${5 - n}개 더`}</span>}</li>; })}</ul></section>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { useLater } from './later';
import { Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';

/*
 * WSDS 1.19.0 언어 배우기 8종.
 * 문장은 이 저장소에서 지었다. 소리를 내거나 마이크를 켜지 않고, 발음에 점수를 매기지 않는다.
 * 배우는 말에는 lang 을 붙여 화면 낭독기가 그 말로 읽게 한다 (WCAG 2.2 3.1.2).
 */
type P = { thumb?: boolean };
const EN = ({ children, big }: { children: string; big?: boolean }) => <span lang="en" className={big ? 'de-word' : undefined}>{children}</span>;

/** 소리 듣기 버튼. 카탈로그에서는 재생 중인 모습만 보인다. */
function Hear({ text, on, onPlay, label = '듣기' }: { text: string; on: boolean; onPlay: () => void; label?: string }) {
  return <button className="wc-btn is-outline" aria-pressed={on} aria-label={`${text} ${label}`} onClick={onPlay}><Icon name={on ? 'graphic_eq' : 'volume_up'} size={18} />{on ? '듣는 중' : label}</button>;
}

/* ── 낱말 풀이 ── */

export type Sense = { ko: string; en: string; tr: string };
export type Word = { word: string; sound: string; kind: string; senses: Sense[]; forms: [string, string][]; like: { word: string; ko: string; note: string } };
const BORROW: Word = { word: 'borrow', sound: '/ˈbɒrəʊ/', kind: '동사', senses: [{ ko: '빌리다', en: 'Can I borrow your pen?', tr: '펜 좀 빌려도 될까?' }, { ko: '(생각이나 말을) 따오다', en: 'English borrowed many words from French.', tr: '영어는 프랑스어에서 많은 말을 따왔다.' }], forms: [['지난 일', 'borrowed'], ['하는 중', 'borrowing']], like: { word: 'lend', ko: '빌려주다', note: 'borrow는 내가 받아 올 때, lend는 내가 내줄 때 써요.' } };

/** 뜻보다 먼저 소리와 쓰임을 가까이 둔다. 헷갈리는 짝을 한 줄로 가른다. */
export function WordEntry({ thumb = false, entry = BORROW, onSave }: P & { entry?: Word; onSave?: (on: boolean) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [play, setPlay] = useState('');
  const [saved, setSaved] = useState(false);
  const [say, setSay] = useState('');
  const hear = (t: string) => { if (play) return; setPlay(t); later(1400, () => setPlay('')); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="낱말" shape="text" title="낱말 풀이" />, empty: <Message icon="search_off" heading="낱말 풀이" title="찾는 낱말이 없어요" text="철자를 다시 보거나 기본꼴로 찾아 보세요. went는 go로 찾아요." action="다시 찾기" onAction={demo.back} />, offline: null, error: <LoadError what="낱말을" heading="낱말 풀이" retry={demo.back} /> }}>
      <article className="wc ai">
        <div className="tw-top"><div className="ai-grow"><h3><EN big>{entry.word}</EN></h3><p className="wc-muted"><EN>{entry.sound}</EN> · {entry.kind}</p></div>{!thumb && <button className="wc-btn is-text" aria-pressed={saved} aria-label="내 낱말에 담기" onClick={() => { setSaved(!saved); onSave?.(!saved); setSay(saved ? '내 낱말에서 뺐어요.' : '내 낱말에 담았어요. 내일 다시 물어볼게요. (예시)'); }}><Icon name={saved ? 'check' : 'bookmark'} size={18} />{saved ? '담았어요' : '담기'}</button>}</div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 뜻은 볼 수 있어요. 소리는 이어지면 들을 수 있어요." />}
        {!thumb && !demo.is('offline') && <div><Hear text={entry.word} on={play === entry.word} onPlay={() => hear(entry.word)} /></div>}
        <ol className="de-clauses">{entry.senses.slice(0, thumb ? 1 : undefined).map((s, i) => <li key={s.en}><h4 className="cr-name">{i + 1}. {s.ko}</h4><div className="tw-top"><p className="ai-grow"><EN>{s.en}</EN><small className="de-tr">{s.tr}</small></p>{!thumb && !demo.is('offline') && <button className="wc-icon-btn" aria-label={`${s.en} 듣기`} aria-pressed={play === s.en} onClick={() => hear(s.en)}><Icon name={play === s.en ? 'graphic_eq' : 'volume_up'} size={20} /></button>}</div></li>)}</ol>
        {!thumb && <><dl className="fa-facts">{entry.forms.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><EN>{v}</EN></dd></div>)}</dl>
          <div className="ai-box"><p><b>헷갈리는 짝: <EN>{entry.like.word}</EN> ({entry.like.ko})</b><small>{entry.like.note}</small></p></div></>}
        <span className="wc-visually-hidden" role="status">{play ? '소리를 들려줘요. (예시)' : ''}</span>
        <Say thumb={thumb}>{say}</Say>
      </article>
    </States>
  );
}

/* ── 따라 말하기 ── */

const SAYS = [{ en: 'Could I have some water, please?', ko: '물 좀 주시겠어요?', tip: 'have some은 이어서 "해브썸"처럼' }, { en: "I'm looking for the station.", ko: '역을 찾고 있어요.', tip: 'looking for에 힘을 주어요' }, { en: 'How long does it take?', ko: '얼마나 걸려요?', tip: '끝을 살짝 내려요' }];

/** 듣고, 말하고, 견줘 듣는 세 걸음. 점수 대신 스스로 다시 할지 정한다. */
export function SayAlong({ thumb = false, lines = SAYS }: P & { lines?: { en: string; ko: string; tip: string }[] } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [at, setAt] = useState(0);
  const [step, setStep] = useState<'idle' | 'hear' | 'rec' | 'done' | 'mine'>('idle');
  const [sec, setSec] = useState(0);
  const [again, setAgain] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const no = demo.is('denied');
  const l = lines[at];
  const over = at >= lines.length;
  useTick(step === 'rec', 1000, () => { if (sec >= 9) { setStep('done'); setSec(0); setSay('10초가 되어 멈췄어요.'); } else setSec(sec + 1); });
  const hear = (s: 'hear' | 'mine') => { const back = step === 'done' ? 'done' : 'idle'; setStep(s); setSay(''); later(1500, () => setStep(back)); };
  const next = (redo: boolean) => { if (redo && !again.includes(at)) setAgain([...again, at]); setAt(at + 1); setStep('idle'); setSay(''); setTimeout(() => title.current?.focus()); };
  const busy = step === 'hear' || step === 'mine';
  return (
    <States demo={demo} thumb={thumb} more={{ denied: '마이크 막힘' }} show={{}}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{over ? '다 따라 했어요' : `따라 말하기 ${at + 1}/${lines.length}`}</h3>{!over && <p className="wc-muted">내 목소리는 이 기기에만 두고, 다음으로 가면 지워요</p>}</div>
        {no && <Notice kind="info" title="마이크를 쓸 수 없어요" text="소리를 듣고 혼자 따라 말해도 돼요. 녹음하려면 기기 설정에서 마이크를 켜 주세요." />}
        {!over ? <><div className="de-say"><p className="de-line-en"><EN>{l.en}</EN></p><p>{l.ko}</p><p className="wc-muted">{l.tip}</p></div>
          {!thumb && <><div className="wc-row"><Hear text={l.en} on={step === 'hear'} onPlay={() => !busy && step !== 'rec' && hear('hear')} label="본보기 듣기" />
            {!no && (step === 'rec' ? <button className="wc-btn is-filled" onClick={() => { setStep('done'); setSec(0); setSay('녹음을 멈췄어요. 내 목소리를 들어 보세요.'); }}><Icon name="stop" size={18} />그만 말하기 {sec}초</button> : <button className={`wc-btn ${step === 'done' || step === 'mine' ? 'is-outline' : 'is-filled'}`} disabled={busy} onClick={() => { setSec(0); setStep('rec'); setSay('말해 보세요. (예시, 녹음하지 않아요)'); }}><Icon name="mic" size={18} />{step === 'done' || step === 'mine' ? '다시 말하기' : '말하기'}</button>)}
            {(step === 'done' || step === 'mine') && <Hear text="내 목소리" on={step === 'mine'} onPlay={() => !busy && hear('mine')} />}</div>
            {(step === 'done' || step === 'mine' || no) && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => next(false)}>비슷해요, 다음</button><button className="wc-btn is-text" onClick={() => next(true)}>나중에 다시</button></div>}</>}
        </> : <><p>{again.length ? `다시 하기로 한 문장이 ${again.length}개 있어요.` : '모두 비슷하게 말했어요.'}</p>{again.length > 0 && <ul className="ai-list">{again.map((i) => <li key={i}><span className="ai-grow"><b><EN>{lines[i].en}</EN></b><small>{lines[i].ko}</small></span></li>)}</ul>}<button className="wc-btn is-filled tw-start" onClick={() => { setAt(again.length ? again[0] : 0); setAgain(again.slice(1)); setTimeout(() => title.current?.focus()); }}>{again.length ? '그 문장부터 다시' : '처음부터 다시'}</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 문장 만들기 ── */

export type Puzzle = { ko: string; words: string[]; right: string[]; why: string };
const PUZZLES: Puzzle[] = [{ ko: '나는 어제 친구를 만났어요.', words: ['yesterday', 'met', 'I', 'a friend', 'meet'], right: ['I met a friend yesterday', 'yesterday I met a friend'], why: '어제 한 일이라 meet을 met으로 써요.' }, { ko: '그 가게는 언제 열어요?', words: ['open', 'does', 'the shop', 'when', 'is'], right: ['when does the shop open'], why: '여는 일을 물을 때는 is가 아니라 does를 써요.' }];

/** 끌지 않고 눌러서 놓는다. 틀리면 처음 달라지는 곳을 알리고 고치게 한다. 맞는 차례가 여럿이면 다 받는다. */
export function SentenceBuilder({ thumb = false, puzzles = PUZZLES, onRight }: P & { puzzles?: Puzzle[]; onRight?: (n: number) => void } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [put, setPut] = useState<number[]>(thumb ? [2, 1] : []);
  const [res, setRes] = useState<'' | 'ok' | 'no' | 'show'>('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const p = puzzles[at];
  const mine = put.map((i) => p.words[i]);
  const text = mine.join(' ');
  /** 맞는 문장 가운데 가장 많이 맞은 것과 견줘 몇 번째 낱말까지 맞았는지 센다. */
  const good = Math.max(...p.right.map((r) => { let n = 0; while (n < mine.length && (mine.slice(0, n + 1).join(' ') + ' ') === (r + ' ').slice(0, mine.slice(0, n + 1).join(' ').length + 1)) n++; return n; }));
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const check = () => { const ok = p.right.includes(text); setRes(ok ? 'ok' : 'no'); if (ok) onRight?.(at); setSay(ok ? `맞아요. ${p.why}` : good < mine.length ? `${good + 1}번째 낱말 "${mine[good]}"부터 달라요. 그 자리를 다시 보세요.` : '낱말이 더 있어야 해요.'); };
  const take = (n: number) => { setPut(put.filter((_, i) => i !== n)); setRes(''); setSay(''); setTimeout(() => box.current?.querySelector('button')?.focus()); };
  const next = () => { setAt((at + 1) % puzzles.length); setPut([]); setRes(''); setSay(''); setTimeout(() => title.current?.focus()); };
  const end = res === 'ok' || res === 'show';
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="문제" shape="text" title="문장 만들기" />, error: <LoadError what="문제를" heading="문장 만들기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{p.ko}</h3><p className="wc-muted">낱말을 차례대로 누르세요. 안 쓰는 낱말도 있어요.</p></div>
        <div className="de-slot" role="group" aria-label={`만든 문장, ${text || '비어 있음'}`} data-state={end ? 'ok' : res === 'no' ? 'no' : undefined}>{put.length ? put.map((w, i) => <button key={w} lang="en" className="de-tile" data-bad={(res === 'no' && i === good) || undefined} disabled={end} aria-label={`${p.words[w]} 빼기`} onClick={() => take(i)}>{i === 0 ? cap(p.words[w]) : p.words[w]}</button>) : <span className="wc-muted">여기에 문장이 놓여요</span>}</div>
        {!end && <div className="ai-ways" role="group" aria-label="낱말" ref={box}>{p.words.map((w, i) => !put.includes(i) && <button key={w} lang="en" className="de-tile" onClick={() => { setPut([...put, i]); setRes(''); setSay(''); }}>{w}</button>)}</div>}
        {!thumb && (end ? <><p><b><EN>{`${cap(res === 'show' ? p.right[0] : text)}${p.ko.endsWith('?') ? '?' : '.'}`}</EN></b></p>{res === 'show' && <p>{p.why}</p>}<button className="wc-btn is-filled tw-start" onClick={next}>다음 문장</button></> : <div className="wc-row"><button className="wc-btn is-filled" disabled={put.length < 2} onClick={check}>맞는지 보기</button>{res === 'no' && <button className="wc-btn is-text" onClick={() => { setRes('show'); setSay('맞는 문장을 보여요. 내일 다시 나와요. (예시)'); setTimeout(() => title.current?.focus()); }}>맞는 문장 보기</button>}</div>)}
        <Say thumb={thumb}>{res === 'ok' ? <><Icon name="check_circle" size={18} /> {say}</> : say}</Say>
      </div>
    </States>
  );
}

/* ── 상황 대화 연습 ── */

export type Turn = { en: string; ko: string; picks: { en: string; ko: string; note: string; best?: boolean }[] };
const CAFE: Turn[] = [
  { en: 'Hi! What can I get for you?', ko: '안녕하세요! 무엇을 드릴까요?', picks: [{ en: 'Can I get a latte, please?', ko: '라테 한 잔 주세요.', note: '가게에서 가장 많이 쓰는 말이에요.', best: true }, { en: 'I want latte.', ko: '라테 원해요.', note: '뜻은 통해요. a latte로 쓰고 please를 붙이면 더 부드러워요.' }] },
  { en: 'For here or to go?', ko: '드시고 가세요, 가져가세요?', picks: [{ en: 'To go, please.', ko: '가져갈게요.', note: '짧게 답해도 괜찮아요.', best: true }, { en: 'I go now.', ko: '저는 지금 가요.', note: '상대가 헷갈릴 수 있어요. 가져간다는 말은 to go예요.' }] },
];

/** 상대 말을 먼저 읽고 답을 고른다. 맞고 틀림보다 뜻이 통하는지, 더 자연스러운 말이 있는지 알린다. */
export function RolePlay({ thumb = false, turns = CAFE }: P & { turns?: Turn[] } = {}) {
  const demo = useDemoState();
  const [said, setSaid] = useState<number[]>(thumb ? [0] : []);
  const [show, setShow] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const now = useRef<HTMLParagraphElement>(null);
  const at = said.length;
  const over = at >= turns.length;
  const pick = (i: number) => { setSaid([...said, i]); setSay(''); setTimeout(() => (at + 1 >= turns.length ? title.current : now.current)?.focus()); };
  const ko = (t: string) => show && <small className="de-tr">{t}</small>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="대화" title="카페에서 주문하기" />, error: <LoadError what="대화를" heading="카페에서 주문하기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div className="tw-top"><div className="ai-grow"><h3 ref={title} tabIndex={-1}>{over ? '주문을 마쳤어요' : '카페에서 주문하기'}</h3><p className="wc-muted">나는 손님이에요 · {Math.min(at + 1, turns.length)}/{turns.length}</p></div>{!thumb && <button className="wc-btn is-text" aria-pressed={show} onClick={() => setShow(!show)}>뜻 {show ? '숨기기' : '보기'}</button>}</div>
        <ol className="de-talk" aria-label="대화">{turns.slice(0, thumb ? 1 : at + 1).map((t, i) => { const p = said[i] === undefined ? null : t.picks[said[i]]; return <li key={t.en}><p className="de-them" ref={i === at ? now : undefined} tabIndex={-1}><span className="wc-visually-hidden">점원: </span><EN>{t.en}</EN>{ko(t.ko)}</p>{p && <><p className="de-me"><span className="wc-visually-hidden">나: </span><EN>{p.en}</EN>{ko(p.ko)}</p><p className="de-tip"><Icon name={p.best ? 'check' : 'info'} size={18} /><span><b>{p.best ? '자연스러워요. ' : '이렇게 말하면 더 좋아요. '}</b>{p.note}{!p.best && <> <EN>{t.picks.find((x) => x.best)!.en}</EN></>}</span></p></>}</li>; })}</ol>
        {!thumb && (over ? <><p>{said.every((s, i) => turns[i].picks[s].best) ? '모두 자연스럽게 말했어요.' : `${said.filter((s, i) => !turns[i].picks[s].best).length}마디는 더 좋은 말을 다시 읽어 보세요.`}</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setSaid([]); setTimeout(() => title.current?.focus()); }}>다시 해 보기</button><button className="wc-btn is-outline" onClick={() => setSay('배운 말을 내 문장에 담았어요. (예시)')}>내 문장에 담기</button></div></>
          : <fieldset className="fa-set"><legend>뭐라고 할까요?</legend><div className="de-picks">{turns[at].picks.map((p, i) => <button key={p.en} className="ai-chip" onClick={() => pick(i)}><span><EN>{p.en}</EN>{ko(p.ko)}</span></button>)}</div></fieldset>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 문법 한 가지 ── */

export type Rule = { title: string; one: string; pairs: { ok: string; no: string; why: string }[]; ask: { text: string; ko: string; picks: string[]; right: number; why: string } };
const SINCE: Rule = { title: 'since와 for', one: 'since는 시작한 때, for는 이어진 길이와 써요.', pairs: [{ ok: 'I have lived here since 2020.', no: 'I have lived here for 2020.', why: '2020년은 시작한 때예요.' }, { ok: 'We have waited for two hours.', no: 'We have waited since two hours.', why: '두 시간은 이어진 길이예요.' }], ask: { text: 'She has worked here ___ three years.', ko: '그는 여기에서 3년째 일해요.', picks: ['since', 'for'], right: 1, why: '3년은 이어진 길이라 for를 써요.' } };

/** 규칙 하나만 다룬다. 틀린 문장은 그림과 "이렇게 쓰지 않아요"라는 글로 함께 알린다. 바로 하나 풀어 본다. */
export function GrammarNote({ thumb = false, rule = SINCE }: P & { rule?: Rule } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState(-1);
  const [ok, setOk] = useState(false);
  const [say, setSay] = useState('');
  const q = rule.ask;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="문법" shape="text" title="문법" />, error: <LoadError what="문법을" heading="문법" retry={demo.back} /> }}>
      <article className="wc ai">
        <AiHead title={rule.title} sub={rule.one} />
        <ul className="de-clauses">{rule.pairs.slice(0, thumb ? 1 : undefined).map((p) => <li key={p.ok}>
          <p className="de-ex" data-ok><Icon name="check" size={20} /><span><span className="wc-visually-hidden">이렇게 써요: </span><EN>{p.ok}</EN></span></p>
          <p className="de-ex"><Icon name="close" size={20} /><span><span className="wc-visually-hidden">이렇게 쓰지 않아요: </span><s lang="en">{p.no}</s></span></p>
          <small>{p.why}</small></li>)}</ul>
        {!thumb && <div className="ai-answer" role="group" aria-label="풀어 보기"><p><b>빈칸에 무엇이 맞을까요?</b></p><p className="de-line-en"><EN>{ok ? q.text.replace('___', q.picks[q.right]) : q.text}</EN><small className="de-tr">{q.ko}</small></p>
          <div className="ai-ways" role="group" aria-label="고르기">{q.picks.map((x, i) => <button key={x} lang="en" className="ai-chip" aria-pressed={pick === i} disabled={ok} onClick={() => { setPick(i); const y = i === q.right; setOk(y); setSay(y ? `맞아요. ${q.why}` : `${x}는 아니에요. 3년이 시작한 때인지 이어진 길이인지 보세요.`); }}>{x}</button>)}</div>
          {ok && <button className="wc-btn is-outline tw-start" onClick={() => { setOk(false); setPick(-1); setSay(''); }}>다시 풀기</button>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </article>
    </States>
  );
}

/* ── 문장마다 듣기 ── */

const STORY = [{ en: 'Good morning, everyone.', ko: '여러분, 안녕하세요.' }, { en: 'The train to Seoul will leave ten minutes late.', ko: '서울 가는 기차가 10분 늦게 떠나요.' }, { en: 'Please wait behind the yellow line.', ko: '노란 선 뒤에서 기다려 주세요.' }];

/** 글을 가리고 먼저 듣는다. 문장마다 다시 듣고, 못 알아들은 줄만 연다. 빠르기는 셋이다. */
export function ListenLines({ thumb = false, lines = STORY }: P & { lines?: { en: string; ko: string }[] } = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState(false);
  const [one, setOne] = useState(false);
  const [at, setAt] = useState(thumb ? 1 : 0);
  const [open, setOpen] = useState<number[]>(thumb ? [0, 1] : []);
  const [tr, setTr] = useState<number[]>([]);
  const [fast, setFast] = useState(1);
  const [say, setSay] = useState('');
  useTick(on, 2400 / fast, () => { if (one || at === lines.length - 1) { setOn(false); setOne(false); if (!one) setSay('끝까지 들었어요. 못 알아들은 줄만 열어 보세요.'); } else setAt(at + 1); });
  const flip = (l: number[], k: number) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]);
  const speed = (n: number) => (n === 1 ? '보통' : n < 1 ? '느리게' : '빠르게');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="들을 거리" title="역 안내 듣기" />, offline: null, error: <LoadError what="들을 거리를" heading="역 안내 듣기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="역 안내 듣기" sub={`${lines.length}문장 · 먼저 듣고, 나중에 글을 보세요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 소리라 들을 수 있어요." />}
        <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { if (!on && at === lines.length - 1) setAt(0); setOne(false); setOn(!on); setSay(on ? '' : '소리를 들려줘요. (예시)'); }}><Icon name={on ? 'pause' : 'play_arrow'} size={18} />{on ? '멈추기' : '이어 듣기'}</button>
          {!thumb && <div className="ai-ways" role="group" aria-label="빠르기">{[0.7, 1, 1.2].map((n) => <button key={n} className="ai-chip" aria-pressed={fast === n} onClick={() => setFast(n)}>{speed(n)}</button>)}</div>}</div>
        <ol className="de-clauses de-hears">{lines.map((l, i) => { const shown = open.includes(i); return <li key={l.en} data-now={(on && i === at) || undefined}><div className="tw-top"><b className="de-n">{i + 1}</b><div className="ai-grow">{shown ? <p><EN>{l.en}</EN></p> : <p className="wc-muted">{on && i === at ? '지금 듣는 중' : '글을 가렸어요'}</p>}{tr.includes(i) && <small className="de-tr">{l.ko}</small>}</div></div>
          {!thumb && <div className="wc-row"><button className="wc-btn is-text" aria-label={`${i + 1}번째 문장 다시 듣기`} onClick={() => { setAt(i); setOne(true); setOn(true); setSay(`${i + 1}번째 문장을 들려줘요. (예시)`); }}><Icon name="replay" size={18} />다시 듣기</button><button className="wc-btn is-text" aria-pressed={shown} aria-label={`${i + 1}번째 문장 글 보기`} onClick={() => setOpen(flip(open, i))}>글 {shown ? '가리기' : '보기'}</button>{shown && <button className="wc-btn is-text" aria-pressed={tr.includes(i)} aria-label={`${i + 1}번째 문장 뜻 보기`} onClick={() => setTr(flip(tr, i))}>뜻 {tr.includes(i) ? '가리기' : '보기'}</button>}</div>}</li>; })}</ol>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 배움길 ── */

export type Unit = { id: string; name: string; can: string; steps: number; done: number };
const UNITS: Unit[] = [{ id: 'hi', name: '인사하기', can: '이름을 말하고 안부를 물을 수 있어요', steps: 4, done: 4 }, { id: 'cafe', name: '주문하기', can: '카페에서 마실 것을 시킬 수 있어요', steps: 5, done: 2 }, { id: 'way', name: '길 묻기', can: '역이나 가게가 어디인지 물을 수 있어요', steps: 5, done: 0 }, { id: 'phone', name: '전화하기', can: '예약을 바꿀 수 있어요', steps: 6, done: 0 }];

/** 점수 대신 할 수 있게 된 일을 쓴다. 잠그지 않고, 아는 것은 건너뛰게 한다. 쉰 날을 세지 않는다. */
export function CourseMap({ thumb = false, units = UNITS, onOpen }: P & { units?: Unit[]; onOpen?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(units);
  const [ask, setAsk] = useState('');
  const [undo, setUndo] = useState<Unit[] | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const now = list.find((u) => u.done < u.steps);
  const skip = (u: Unit) => { setUndo(list); setList(list.map((x) => (x.id === u.id ? { ...x, done: x.steps } : x))); setAsk(''); setSay(`${josa(u.name, '을/를')} 건너뛰었어요. 언제든 다시 열 수 있어요.`); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="배움길" title="여행 영어" />, offline: null, error: <LoadError what="배움길을" heading="여행 영어" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{now ? `이어서 ${now.name}` : '여행 영어를 다 배웠어요'}</h3><p className="wc-muted">{now ? `${now.steps - now.done}걸음 남았어요 · 여행 영어` : '처음 것부터 다시 봐도 좋아요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 두 묶음은 배울 수 있어요." />}
        {now && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { onOpen?.(now.id); setSay(`${now.name} ${now.done + 1}걸음을 열어요. (예시)`); }}>이어서 배우기</button>}
        <ol className="ai-steps de-map">{list.slice(0, thumb ? 3 : undefined).map((u, i) => { const done = u.done >= u.steps; const cur = u === now; return <li key={u.id} data-state={done ? 'done' : cur ? 'now' : undefined} aria-current={cur ? 'step' : undefined}><i aria-hidden="true">{done ? <Icon name="check" size={16} /> : i + 1}</i><div className="ai-grow"><h4 className="cr-name">{u.name}</h4><p>{u.can}</p><small>{done ? '다 했어요' : u.done ? `${u.steps}걸음 가운데 ${u.done}걸음` : `${u.steps}걸음`}</small>
          {!thumb && !cur && <div className="wc-row"><button className="wc-btn is-text" aria-label={`${u.name} ${done ? '다시 보기' : '먼저 보기'}`} onClick={() => { onOpen?.(u.id); setSay(`${josa(u.name, '을/를')} 열어요. (예시)`); }}>{done ? '다시 보기' : '먼저 보기'}</button></div>}
          {!thumb && cur && (ask === u.id ? <div className="ai-box" role="group" aria-label={`${u.name} 건너뛰기`}><p><b>이미 아는 내용인가요?</b><small>다 한 것으로 두고 다음으로 가요. 되돌릴 수 있어요.</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => skip(u)}>건너뛰기</button><button className="wc-btn is-outline" onClick={() => setAsk('')}>그대로 두기</button></div></div> : <div className="wc-row"><button className="wc-btn is-text" aria-label={`${u.name} 아는 내용이에요`} onClick={() => { setAsk(u.id); setSay(''); }}>아는 내용이에요</button></div>)}
        </div></li>; })}</ol>
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(undo); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 여행 회화장 ── */

export type Phrase = { id: string; en: string; ko: string; slot?: string[]; slotKo?: string[] };
const BOOK: Record<string, Phrase[]> = {
  '식당': [{ id: 'cannot', en: "I can't eat ___.", ko: '저는 ___ 못 먹어요.', slot: ['peanuts', 'shrimp', 'milk'], slotKo: ['땅콩을', '새우를', '우유를'] }, { id: 'bill', en: 'Can we have the bill, please?', ko: '계산서 주세요.' }],
  '길': [{ id: 'where', en: 'Where is the ___?', ko: '___ 어디예요?', slot: ['station', 'restroom', 'pharmacy'], slotKo: ['역이', '화장실이', '약국이'] }, { id: 'slow', en: 'Could you say that again slowly?', ko: '천천히 다시 말씀해 주시겠어요?' }],
  '아플 때': [{ id: 'help', en: 'Please call an ambulance.', ko: '구급차를 불러 주세요.' }, { id: 'pain', en: 'It hurts here.', ko: '여기가 아파요.' }],
};

/** 말하기 어려우면 화면을 크게 보여 준다. 빈칸을 골라 바꾸고, 인터넷이 없어도 쓴다. */
export function Phrasebook({ thumb = false, book = BOOK }: P & { book?: Record<string, Phrase[]> } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [at, setAt] = useState(Object.keys(book)[0]);
  const [slot, setSlot] = useState<Record<string, number>>({});
  const [big, setBig] = useState('');
  const [play, setPlay] = useState('');
  const [star, setStar] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const back = useRef(-1);
  const en = (p: Phrase) => p.en.replace('___', p.slot?.[slot[p.id] ?? 0] ?? '');
  const ko = (p: Phrase) => p.ko.replace('___', p.slotKo?.[slot[p.id] ?? 0] ?? '');
  const one = book[at].find((p) => p.id === big);
  const hear = (t: string) => { if (play) return; setPlay(t); later(1500, () => setPlay('')); };
  const close = () => { setBig(''); setTimeout(() => list.current?.children[back.current]?.querySelector<HTMLButtonElement>('[data-big]')?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="문장" title="여행 회화장" />, offline: null, error: <LoadError what="문장을" heading="여행 회화장" retry={demo.back} /> }}>
      <div className="wc ai">
        {one && !thumb ? <><h3 className="wc-visually-hidden" ref={title} tabIndex={-1}>상대에게 보여 주기</h3><div className="de-show"><p><EN>{en(one)}</EN></p><small>{ko(one)}</small></div><div className="wc-row"><Hear text={en(one)} on={play === en(one)} onPlay={() => hear(en(one))} /><button className="wc-btn is-filled" onClick={close}>닫기</button></div></> : <>
          <AiHead title="여행 회화장" sub={demo.is('offline') ? undefined : '문장을 크게 띄워 상대에게 보여 줄 수 있어요'} />
          {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="문장과 소리를 미리 받아 두어 그대로 쓸 수 있어요." />}
          <div className="ai-ways" role="group" aria-label="어디에서 쓰나요?">{Object.keys(book).map((k) => <button key={k} className="ai-chip" aria-pressed={k === at} onClick={() => setAt(k)}>{k}</button>)}</div>
          <ul className="de-clauses" ref={list}>{book[at].slice(0, thumb ? 1 : undefined).map((p, i) => { const s = star.includes(p.id); return <li key={p.id}><div className="tw-top"><p className="ai-grow"><b><EN>{en(p)}</EN></b><small className="de-tr">{ko(p)}</small></p>{!thumb && <button className="wc-icon-btn" aria-pressed={s} aria-label={`${ko(p)} 자주 쓰는 말`} onClick={() => setStar(s ? star.filter((x) => x !== p.id) : [...star, p.id])}><Icon name="star" filled={s} size={20} /></button>}</div>
            {p.slot && !thumb && <div className="ai-ways" role="group" aria-label="바꿔 넣기">{p.slotKo!.map((x, n) => <button key={x} className="ai-chip" aria-pressed={(slot[p.id] ?? 0) === n} onClick={() => setSlot({ ...slot, [p.id]: n })}>{x}</button>)}</div>}
            {!thumb && <div className="wc-row"><Hear text={en(p)} on={play === en(p)} onPlay={() => hear(en(p))} /><button className="wc-btn is-outline" data-big aria-label={`${ko(p)} 크게 보여 주기`} onClick={() => { back.current = i; setBig(p.id); setTimeout(() => title.current?.focus()); }}><Icon name="zoom_in" size={18} />크게 보여 주기</button></div>}</li>; })}</ul>
          {!thumb && <p className="wc-muted">알레르기처럼 몸에 관한 말은 떠나기 전에 그 말을 잘 아는 사람에게 한 번 확인하세요.</p>}</>}
        <span className="wc-visually-hidden" role="status">{play ? '소리를 들려줘요. (예시)' : ''}</span>
      </div>
    </States>
  );
}

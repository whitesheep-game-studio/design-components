import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';

/*
 * WSDS 1.12.0 커뮤니티 운영 8종.
 * 사람·글·규칙은 모두 지어낸 예시다. 신고나 조치를 보내지 않는다.
 * 도움받을 곳의 연락처는 나라마다 달라서 서비스가 넣는다.
 */
type P = { thumb?: boolean };

/* ── 신고하기 ── */

const WHY = [['mean', '나나 다른 사람을 괴롭혀요', '욕하거나 놀리거나 따라다녀요'], ['spam', '광고를 되풀이해요', '같은 글이나 링크를 자꾸 올려요'], ['leak', '남의 정보를 올렸어요', '이름·전화번호·사는 곳이 보여요'], ['hurt', '스스로를 해치려는 것 같아요', '걱정되는 말을 했어요'], ['etc', '다른 문제예요', '']];

/** 신고한 사람을 알리지 않는다고 먼저 쓴다. 보낸 뒤 바로 할 수 있는 것을 준다. */
export function ReportForm({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [why, setWhy] = useState('');
  const [more, setMore] = useState('');
  const [sent, setSent] = useState(false);
  const [hid, setHid] = useState(false);
  const [cut, setCut] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const need = why === 'etc' && !more.trim();
  const send = () => { setSent(true); setTimeout(() => title.current?.focus()); };
  const help = <div className="ai-box"><p><b>지금 위험해 보이면 먼저 도움을 불러 주세요</b><small>신고를 읽는 데는 시간이 걸려요. 급할 때는 가까운 긴급 전화가 더 빨라요.</small></p><button className="wc-btn is-outline" onClick={() => setSay('도움받을 곳을 열어요. (예시)')}>도움받을 곳 보기</button></div>;
  if (demo.is('again') && !thumb) return (
    <States demo={demo} show={{ failed: null, offline: null }} more={{ again: '이미 신고함' }}><div className="wc ai">
      <div className="ai-box"><h3>이미 신고한 글이에요</h3><p>어제 접수 번호 52번으로 받았고, 지금 사람이 보고 있어요. 내일까지 결과를 알려 드려요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { demo.back(); setMore('더 알려 줄 것: '); setWhy('mean'); }}>더 알려 주기</button></div></div>
    </div></States>
  );
  if (sent && !thumb) return (
    <div className="wc ai">
      <div className="ai-box"><h3 ref={title} tabIndex={-1}>알려 줘서 고마워요</h3><p>접수 번호는 52번이에요. 내일까지 사람이 보고 결과를 알려 드려요.</p></div>
      {why === 'hurt' && help}
      <div><h4>지금 바로 할 수 있어요</h4><div className="wc-row"><button className="wc-btn is-outline" aria-pressed={hid} onClick={() => { setHid(!hid); setSay(hid ? '글을 다시 보여요.' : '이 글을 가렸어요.'); }}>{hid ? '이 글 다시 보기' : '이 글 가리기'}</button>{why !== 'hurt' && <button className="wc-btn is-outline" aria-pressed={cut} onClick={() => { setCut(!cut); setSay(cut ? '차단을 풀었어요.' : '차단했어요. 노을에게는 알리지 않아요.'); }}>{cut ? '노을 차단 풀기' : '노을 차단하기'}</button>}</div></div>
      <button className="wc-btn is-text" onClick={() => { setSent(false); setWhy(''); setMore(''); setSay(''); }}>신고 화면 다시 보기 (예시)</button>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }} more={{ again: '이미 신고함' }}>
      <div className="wc ai">
        <AiHead title="무엇이 문제인가요?" sub="누가 신고했는지는 상대에게 알리지 않아요" />
        {demo.is('failed') && <Notice title="보내지 못했어요" text="고른 것과 쓴 글은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); if (why && !need) send(); }} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아직 보내지 않았어요. 적은 것은 그대로 두고, 이어지면 보낼 수 있어요." />}
        <blockquote className="tw-quote"><small>노을 · 어제 오후 9시</small>너는 여기 오지 마. 다들 너 싫어해.</blockquote>
        <fieldset className="sv-picks"><legend className="wc-visually-hidden">문제 고르기</legend>{WHY.slice(0, thumb ? 3 : 5).map(([k, n, h]) => <Pick key={k} name={id} on={why === k} onPick={() => setWhy(k)} title={n} note={h || undefined} />)}</fieldset>
        {why === 'hurt' && help}
        {why && <div className="ai-field"><label htmlFor={`${id}m`}>{why === 'etc' ? '어떤 문제인지 한 줄만 써 주세요' : '더 할 말 (안 써도 돼요)'}</label><textarea id={`${id}m`} className="wc-input" rows={2} value={more} onChange={(e) => setMore(e.target.value)} /></div>}
        <button className="wc-btn is-filled is-wide" disabled={!why || need || demo.is('offline')} onClick={send}>신고하기</button>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 신고 목록 ── */

const CASES: { id: string; kind: string; line: string; dark?: string; n: number; wait: string; why?: string; see?: string }[] = [
  { id: 'r1', kind: '스스로를 해침', line: '요즘 너무 힘들어서 다 그만두고 싶다', dark: '힘든 마음을 쓴 글', n: 1, wait: '4분', why: '사람이 위험할 수 있어요' },
  { id: 'r2', kind: '남의 정보', line: '전화번호가 보이는 사진', dark: '전화번호가 보여요', n: 3, wait: '12분', why: '퍼지면 되돌리기 어려워요', see: '이서윤 님이 보고 있어요' },
  { id: 'r3', kind: '괴롭힘', line: '너는 여기 오지 마. 다들 너 싫어해.', n: 4, wait: '40분' },
  { id: 'r4', kind: '광고', line: '클릭만 해도 선물! 오늘만!', n: 11, wait: '1시간' },
];

/** 왜 급한지 글로 쓴다. 신고 수가 많아도 저절로 지우지 않는다. */
export function ReportQueue({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState<string[]>([]);
  const [open, setOpen] = useState<string[]>([]);
  const [fresh, setFresh] = useState(2);
  /** 한꺼번에 맡으려고 고른 것. null 이면 고르는 중이 아니다. */
  const [many, setMany] = useState<string[] | null>(null);
  const [say, setSay] = useState('');
  const rest = demo.is('paused');
  return (
    <States demo={demo} thumb={thumb} show={{
      loading: <Loading what="신고" title="신고" />,
      empty: <Message icon="task_alt" title="볼 신고가 없어요" text="새 신고가 오면 개수로 알려요." action="내가 본 신고 보기 (예시)" onAction={demo.back} />,
      error: <LoadError what="신고를" retry={demo.back} />,
    }} more={{ paused: '잠깐 쉼' }}>
      <div className="wc ai">
        <AiHead title="신고" sub={`급한 것부터 · 내가 맡음 ${mine.length}개`} />
        {fresh > 0 && !thumb && <button className="wc-btn is-outline is-wide" onClick={() => { setFresh(0); setSay('새 신고 2개를 광고 묶음에 더했어요.'); }}>새 신고 {fresh}개 보기</button>}
        {rest ? <section className="ai-box" role="status"><h4>쉬는 중이에요</h4><p>{mine.length ? `맡은 신고 ${mine.length}개는 다른 사람도 볼 수 있게 했어요. ` : ''}새 신고는 다른 운영자에게 가요. 준비되면 돌아오세요.</p><button className="wc-btn is-filled" onClick={() => { demo.back(); setSay('다시 신고를 봐요.'); }}>다시 보기</button></section> : !thumb && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => demo.set('paused')}>잠깐 쉬기</button><button className="wc-btn is-outline" aria-pressed={!!many} onClick={() => setMany(many ? null : [])}>여러 개 고르기</button>{many && <button className="wc-btn is-filled" disabled={!many.length} onClick={() => { setMine([...new Set([...mine, ...many])]); setSay(`신고 묶음 ${many.length}개를 맡았어요.`); setMany(null); }}>고른 {many.length}개 맡기</button>}</div>}
        {!rest && <ul className="ai-list op-stock">{CASES.slice(0, thumb ? 2 : 4).map((c) => { const shown = !c.dark || open.includes(c.id), on = mine.includes(c.id); return <li key={c.id}>{many && !on && <label className="tw-check"><input type="checkbox" aria-label={`${c.kind} 신고 고르기`} checked={many.includes(c.id)} onChange={(e) => setMany(e.target.checked ? [...many, c.id] : many.filter((x) => x !== c.id))} /></label>}<span className="ai-grow"><b>{c.kind} · 신고 {c.id === 'r4' && !fresh ? c.n + 2 : c.n}건</b>{c.why && <Mark state="bad" icon="priority_high">{`급함 · ${c.why}`}</Mark>}<span className="tw-line-text">{shown ? c.line : `가린 내용 · ${c.dark}`}</span><small>{c.wait} 기다림{c.see && ` · ${c.see}`}</small></span>
          {c.dark && <button className="wc-btn is-text" aria-expanded={shown} aria-label={`${c.kind} 신고 내용 ${shown ? '가리기' : '보기'}`} onClick={() => setOpen(shown ? open.filter((x) => x !== c.id) : [...open, c.id])}>{shown ? '가리기' : '보기'}</button>}
          <button className={`wc-btn ${on ? 'is-text' : 'is-outline'}`} aria-label={`${c.kind} 신고 ${on ? '내려놓기' : '맡기'}`} onClick={() => { setMine(on ? mine.filter((x) => x !== c.id) : [...mine, c.id]); setSay(on ? '내려놓았어요. 다른 사람이 맡을 수 있어요.' : c.see ? '함께 맡았어요. 이서윤 님에게도 알렸어요.' : `${c.kind} 신고를 맡았어요.`); }}>{on ? '내려놓기' : '맡기'}</button></li>; })}</ul>}
        {!thumb && <p className="wc-muted">신고 수가 많아도 저절로 지우지 않아요. 사람이 보고 정해요. 힘든 글을 여럿 봤다면 잠깐 쉬어도 돼요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 신고 판단 ── */

const RULE = [['r1', '서로 깎아내리지 않기'], ['r2', '같은 글 되풀이하지 않기'], ['no', '어긴 규칙이 없어요']] as const;
const ACT: [string, string, string][] = [['keep', '그대로 두기', '신고한 사람에게 까닭을 알려요'], ['hide', '글 가리기', '쓴 사람은 고쳐서 다시 올릴 수 있어요'], ['stop', '글 가리고 3일 쓰기 멈춤', '읽기는 할 수 있어요'], ['out', '내보내기', '다른 운영자 한 사람이 더 봐야 해요']];

/** 규칙을 고르기 전에는 조치할 수 없다. 쓴 사람이 받을 글을 먼저 본다. */
export function CaseReview({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [rule, setRule] = useState('');
  const [act, setAct] = useState('');
  const [days, setDays] = useState(3);
  const [why, setWhy] = useState('');
  const [see, setSee] = useState(false);
  const [end, setEnd] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const pickRule = (r: string) => { setRule(r); setAct(r === 'no' ? 'keep' : act === 'keep' ? '' : act); };
  const letter = act === 'keep' ? '노을에게는 아무것도 보내지 않아요.' : `어제 오후 9시에 쓴 글을 가렸어요. "${RULE.find((r) => r[0] === rule)?.[1] ?? ''}" 규칙에 맞지 않아요.${act === 'stop' ? ` 12월 ${23 + days}일 오후 3시까지 글을 쓸 수 없어요.` : act === 'out' ? ' 이 모임에 더 들어올 수 없어요.' : ''} 6개월 안에 다시 봐 달라고 할 수 있어요.`;
  /** 내보내기는 되돌리기 어려워 까닭이 꼭 있어야 한다. */
  const need = act === 'out' && !why.trim();
  const name = (k: string, n: string) => (k === 'stop' ? `글 가리고 ${days}일 쓰기 멈춤` : n);
  const save = () => { setEnd(true); setTimeout(() => title.current?.focus()); };
  const cover = demo.is('hard') && !see;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="신고 내용" shape="text" title="괴롭힘 신고" />, failed: null, error: <LoadError what="신고 내용을" heading="괴롭힘 신고" retry={demo.back} /> }} more={{ hard: '심한 글' }}>
      <div className="wc ai">
        <div className="ai-head"><div><h3 ref={title} tabIndex={-1}>{end ? (act === 'out' ? '다른 운영자에게 넘겼어요' : '정했어요') : '괴롭힘 신고 4건'}</h3><p className="wc-muted">노을이 쓴 글 · 지난 조치 1번 (10월, 글 가림)</p></div></div>
        {demo.is('failed') && <Notice title="저장하지 못했어요" text="고른 규칙과 조치는 그대로 있어요. 아직 아무에게도 알리지 않았어요." action="다시 저장" onAction={() => { demo.back(); if (rule && act && !need) save(); else setSay('규칙과 조치를 고른 뒤에 저장할 수 있어요.'); }} />}
        <div className="tw-stack" role="group" aria-label="신고된 글과 앞뒤 글"><p className="tw-quote"><small>구름 · 오후 8시 58분</small>내일 모임에 나도 갈게!</p><blockquote className="tw-quote" data-on=""><small>노을 · 오후 9시 · 신고된 글</small>{cover ? <><b>심한 욕이 들어 있어서 가렸어요</b><button className="wc-btn is-outline" onClick={() => setSee(true)}>글 보기</button></> : '너는 여기 오지 마. 다들 너 싫어해.'}</blockquote><p className="tw-quote"><small>바람 · 오후 9시 2분</small>왜 그래. 그러지 마.</p></div>
        {end ? <div className="ai-undo"><span className="ai-grow">{act === 'out' ? '두 번째 확인을 기다려요.' : `${josa(name(act, ACT.find((a) => a[0] === act)![1]), '으로/로')} 정했어요.`}</span><button className="wc-btn is-text" onClick={() => { setEnd(false); setSay('되돌렸어요. 아직 아무것도 보내지 않았어요.'); }}>되돌리기</button></div> : <>
          <p className="ai-warn"><Icon name="info" size={18} />기계는 "괴롭힘"일 것 같다고 했어요. 틀릴 수 있으니 직접 읽고 정해 주세요.</p>
          <fieldset className="sv-picks"><legend>어긴 규칙</legend>{RULE.map(([k, n]) => <Pick key={k} name={`${id}r`} on={rule === k} onPick={() => pickRule(k)} title={n} />)}</fieldset>
          {!thumb && <fieldset className="sv-picks" disabled={!rule}><legend>조치 {!rule && '· 규칙을 먼저 골라 주세요'}</legend>{ACT.map(([k, n, h]) => <Pick key={k} name={`${id}a`} on={act === k} off={!rule || (rule === 'no') !== (k === 'keep')} onPick={() => setAct(k)} title={name(k, n)} note={h} />)}</fieldset>}
          {act === 'stop' && <div className="ai-ways" role="group" aria-label="멈추는 날">{[1, 3, 7].map((n) => <button key={n} className="ai-chip" aria-pressed={days === n} onClick={() => setDays(n)}>{n}일</button>)}</div>}
          {act === 'out' && <div className="ai-field"><label htmlFor={`${id}y`}>내보내는 까닭 (꼭 써 주세요)</label><textarea id={`${id}y`} className="wc-input" rows={2} value={why} aria-describedby={`${id}yn`} onChange={(e) => setWhy(e.target.value)} /><span id={`${id}yn`} className="wc-muted">두 번째로 보는 운영자가 읽어요. 까닭이 있어야 부탁할 수 있어요.</span></div>}
          {rule && act && <div className="ai-box"><h4>노을이 받을 글</h4><p>{letter}</p></div>}
          <div className="wc-row"><button className="wc-btn is-filled" disabled={!rule || !act || need} onClick={save}>{act === 'out' ? '두 번째 확인 부탁하기' : '이대로 정하기'}</button><button className="wc-btn is-text" onClick={() => setSay('이서윤 님에게 넘겼어요. (예시)')}>아는 사람이라 넘기기</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 조치 안내 ── */

/** 첫 줄에 무엇이 막혔고 언제 풀리는지 쓴다. 다시 볼 길을 함께 준다. */
export function SanctionNotice({ thumb = false }: P = {}) {
  const demo = useDemoState(() => setBack(false));
  const [back, setBack] = useState(false);
  const [say, setSay] = useState('');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="안내" shape="text" title="조치 안내" />, error: <LoadError what="안내를" heading="조치 안내" retry={demo.back} /> }} more={{ soon: '곧 풀림', ended: '풀림', asked: '다시 묻는 중', final: '물을 수 없음' }}>
      <div className="wc ai">
        {back ? <div className="ai-box"><h3>조치를 되돌렸어요</h3><p>다시 보니 규칙에 맞는 글이었어요. 불편하게 해서 미안해요. 글은 다시 보이고 바로 쓸 수 있어요.</p></div> : demo.is('ended') ? <div className="ai-box"><h3>이제 다시 글을 쓸 수 있어요</h3><p>12월 26일 오후 3시에 풀렸어요. 가린 글은 규칙에 맞게 고쳐서 다시 올릴 수 있어요.</p></div> : <>
          <div className="ai-answer"><h3>12월 26일 오후 3시까지 글을 쓸 수 없어요</h3><p>{demo.is('soon') ? '40분 뒤에 저절로 풀려요. 풀리면 알려 드려요.' : '그때가 되면 저절로 풀려요.'}</p></div>
          <div><h4>문제가 된 글</h4><blockquote className="tw-quote"><small>어제 오후 9시에 쓴 글</small>너는 여기 오지 마. 다들 너 싫어해.</blockquote></div>
          <dl className="ai-facts"><dt>어긴 규칙</dt><dd>서로 깎아내리지 않기</dd><dt>누가 봤나요</dt><dd>신고를 받고 운영자가 직접 읽었어요</dd></dl>
          {!thumb && <div className="sv-two"><div><h4>할 수 없는 것</h4><ul className="tw-rules"><li>글과 댓글 쓰기</li><li>쪽지 보내기</li></ul></div><div><h4>할 수 있는 것</h4><ul className="tw-rules"><li>글 읽기와 저장하기</li><li>내 글 내려받기</li></ul></div></div>}
          {demo.is('asked') ? <div className="ai-box"><Mark icon="schedule">다시 보고 있어요</Mark><p>12월 23일 오후 3시에 부탁했어요. 다른 운영자가 보고 12월 25일까지 알려 드려요. 그동안 조치는 그대로예요.</p></div> : demo.is('final') ? <div className="ai-box"><p><b>이 조치는 다시 물을 수 없어요</b><small>이미 한 번 다시 봤고 결과가 같았어요. 다른 일로 할 말이 있으면 문의로 보내 주세요.</small></p></div> : <div className="ai-box"><p><b>잘못 봤다고 생각하나요?</b><small>2027년 6월 23일까지 다시 봐 달라고 할 수 있어요. 다른 운영자가 봐요. 그래서 조치가 무거워지지는 않아요.</small></p><button className="wc-btn is-outline" onClick={() => setSay('다시 봐 달라고 하는 화면을 열어요. (예시)')}>다시 봐 달라고 하기</button></div>}</>}
        {!thumb && demo.state === 'normal' && <button className="wc-btn is-text" onClick={() => setBack(!back)}>{back ? '처음 안내 보기 (예시)' : '되돌린 뒤 안내 보기 (예시)'}</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 다시 봐 달라고 하기 ── */

const STAGE = ['받았어요', '다른 운영자가 보는 중', '결과'];

/** 다른 사람이 보고, 물었다고 조치가 무거워지지 않는다고 쓴다. */
export function AppealForm({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setSay(''); if (s === 'upheld' || s === 'partly') setStep(2); else if (step === 2) setStep(-1); });
  const [why, setWhy] = useState('');
  const [text, setText] = useState('');
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState(-1);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const [head, note] = demo.is('upheld') ? ['조치를 그대로 두었어요', '앞뒤 글까지 읽었지만 상대를 깎아내린 말로 보았어요.'] : demo.is('partly') ? ['조치를 줄였어요', '글은 가려 두지만 쓰기 멈춤은 3일에서 1일로 줄였어요.'] : ['조치를 되돌렸어요', '글을 다시 보이게 했어요. 농담으로 주고받은 말이었어요.'];
  const go = (n: number) => { setStep(n); setSay(''); setTimeout(() => title.current?.focus()); };
  const send = () => { if (!why) { setBad(true); document.getElementById(`${id}w`)?.querySelector('input')?.focus(); return; } go(1); };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, empty: <Message icon="event_busy" title="다시 물을 수 있는 때가 지났어요" text="6월 2일에 받은 조치라서 12월 2일에 끝났어요. 그래도 할 말이 있으면 문의로 보내 주세요." action="문의하기 (예시)" onAction={demo.back} /> }} more={{ upheld: '그대로', partly: '일부만 바뀜' }}>
      <div className="wc ai">
        <div className="ai-head"><div><h3 ref={title} tabIndex={-1}>{step < 0 ? '다시 봐 달라고 하기' : step < 2 ? '다시 보고 있어요' : head}</h3><p className="wc-muted">3일 쓰기 멈춤 · 12월 23일에 받음{step < 0 && ' · 2027년 6월 23일까지 물을 수 있어요 (182일 남음)'}</p></div></div>
        {demo.is('failed') && <Notice title="보내지 못했어요" text="쓴 글은 저장했어요." action="다시 보내기" onAction={() => { demo.back(); send(); }} />}
        {step < 0 ? <>
          <p>처음 판단한 사람이 아닌 다른 운영자가 봐요. 물었다고 조치가 무거워지지 않아요.</p>
          <fieldset id={`${id}w`} className="sv-picks" aria-describedby={`${id}e`}><legend>왜 다시 봐야 하나요?</legend>{[['a', '뜻을 잘못 읽었어요', '농담이나 인용이었어요'], ['b', '내가 쓴 글이 아니에요', '다른 사람이 내 계정을 썼어요'], ['c', '조치가 너무 무거워요', '']].map(([k, n, h]) => <Pick key={k} name={id} on={why === k} onPick={() => { setWhy(k); setBad(false); }} title={n} note={h || undefined} />)}<span id={`${id}e`} className="wc-error">{bad && '까닭을 하나 골라 주세요.'}</span></fieldset>
          {!thumb && <div className="ai-field"><label htmlFor={`${id}t`}>하고 싶은 말 (안 써도 돼요)</label><textarea id={`${id}t`} className="wc-input" rows={3} maxLength={500} value={text} aria-describedby={`${id}n`} onChange={(e) => { setText(e.target.value); setSay('쓰는 글을 저장했어요.'); }} /><span id={`${id}n`} className="wc-muted">{500 - text.length}자 더 쓸 수 있어요.</span></div>}
          {why === 'b' && <p className="ai-warn"><Icon name="warning" size={18} />비밀번호를 먼저 바꾸고 다른 기기에서 로그아웃해 주세요.</p>}
          <button className="wc-btn is-filled is-wide" onClick={send}>보내기</button>
        </> : <>
          <ol className="ai-steps">{STAGE.map((s, i) => <li key={s} data-state={i < step || step === 2 ? 'done' : i === step ? 'now' : undefined} aria-current={i === step ? 'step' : undefined}><i aria-hidden="true">{i < step || step === 2 ? <Icon name="check" size={16} /> : i + 1}</i><div><b>{s}</b><small>{i === 0 ? '12월 23일 오후 3시' : i === 1 ? (step === 2 ? '박바다 운영자가 봤어요' : '12월 25일까지 알려 드려요') : step === 2 ? note : ''}</small></div></li>)}</ol>
          {step === 2 && demo.is('upheld', 'partly') && <div className="ai-box"><p>같은 조치는 한 번만 다시 물을 수 있어요. 새로 알려 줄 것이 있으면 문의로 보내 주세요.</p><button className="wc-btn is-outline" onClick={() => setSay('문의를 열어요. (예시)')}>문의하기</button></div>}
          <div className="wc-row">{step < 2 ? <button className="wc-btn is-outline" onClick={() => go(2)}>결과가 온 뒤 보기 (예시)</button> : <button className="wc-btn is-outline" onClick={() => { demo.back(); setWhy(''); setText(''); go(-1); }}>처음부터 보기 (예시)</button>}</div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 지킬 규칙 ── */

const RULES = [
  { id: 'q1', name: '의견에 답하고 사람을 깎아내리지 않아요', yes: '그 방법은 시간이 더 걸릴 것 같아요.', no: '그것도 모르면 여기 오지 마.', then: '처음에는 글을 가려요. 되풀이하면 3일 동안 쓸 수 없어요.', fresh: true, was: '그건 아닌 것 같아요.' },
  { id: 'q2', name: '남의 정보는 먼저 물어보고 올려요', yes: '얼굴을 가린 모임 사진', no: '친구의 전화번호가 보이는 화면', then: '바로 가리고 까닭을 알려요.' },
  { id: 'q3', name: '홍보는 홍보 게시판에 한 번만 올려요', yes: '홍보 게시판에 쓴 모임 안내', no: '글마다 붙인 같은 링크', then: '되풀이한 글을 모아서 가려요.' },
  { id: 'q4', name: '이야기의 결말은 가리고 써요', yes: '"3화 결말" 표시를 붙인 글', no: '제목에 쓴 결말', then: '운영자가 가림 표시를 붙여요.' },
];

/** 할 것을 먼저 쓰고 규칙마다 예를 둔다. */
export function CommunityRules({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState<string[]>(['q1']);
  const [word, setWord] = useState('');
  const [read, setRead] = useState(false);
  const id = useId();
  const [all, setAll] = useState(false);
  const first = demo.is('first') && !all;
  const rows = RULES.slice(0, first ? 3 : undefined).filter((r) => Object.values(r).join(' ').includes(word.trim()));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="규칙" title="함께 지킬 규칙" />, error: <LoadError what="규칙을" heading="함께 지킬 규칙" retry={demo.back} /> }} more={{ first: '처음 온 사람' }}>
      <div className="wc ai">
        <AiHead title="함께 지킬 규칙" sub={first ? '반가워요. 이 세 가지만 먼저 읽어 주세요' : '12월 20일에 1번 규칙의 예를 고쳤어요'} />
        {!thumb && !first && <div className="ai-field"><label htmlFor={`${id}s`}>규칙 찾기</label><input id={`${id}s`} type="search" className="wc-input" value={word} placeholder="예: 홍보" onChange={(e) => setWord(e.target.value)} /></div>}
        {rows.length === 0 ? <p className="ai-box" role="status">"{word}"에 맞는 규칙이 없어요. 짧은 말로 찾아보세요.</p> : <ol className="tw-law">{rows.slice(0, thumb ? 2 : 4).map((r) => { const on = open.includes(r.id); return <li key={r.id}><h4><button aria-expanded={on} aria-controls={id + r.id} onClick={() => setOpen(on ? open.filter((x) => x !== r.id) : [...open, r.id])}><span className="ai-grow">{RULES.indexOf(r) + 1}. {r.name}{r.fresh && !first && <small>바뀐 규칙</small>}</span><Icon name={on ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={22} /></button></h4>
          <div id={id + r.id} hidden={!on} className="tw-stack"><p><Mark state="ok" icon="check">괜찮은 예</Mark><br />{r.yes}{r.was && !first && <small>12월 20일 전에는: <s>{r.was}</s></small>}</p><p><Mark state="bad" icon="close">안 되는 예</Mark><br />{r.no}</p><p className="wc-muted">{r.then}</p></div></li>; })}</ol>}
        {first && <button className="wc-btn is-text op-start" onClick={() => setAll(true)}>나머지 규칙 1개도 보기</button>}
        <button className="wc-btn is-tonal" aria-pressed={read} onClick={() => setRead(!read)}>{read && <Icon name="check" size={18} />}읽었어요</button>
      </div>
    </States>
  );
}

/* ── 차단 관리 ── */

type Who = { name: string; kind: '차단함' | '글만 숨김'; at: string };
const WHO: Who[] = [{ name: '노을', kind: '차단함', at: '12월 3일부터' }, { name: '파도', kind: '글만 숨김', at: '11월 20일부터' }];

/** 차단과 숨기기의 차이를 먼저 쓴다. 푼 것은 바로 되돌릴 수 있다. */
export function BlockedUsers({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [tab, setTab] = useState<'who' | 'word'>('who');
  const [list, setList] = useState(WHO);
  const [words, setWords] = useState(['결말']);
  const [text, setText] = useState('');
  const [was, setWas] = useState<{ list: Who[]; name: string } | null>(null);
  const [say, setSay] = useState('');
  const undo = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [look, setLook] = useState('');
  const drop = (w?: Who) => { if (!w) return; setWas({ list, name: w.name }); setList(list.filter((x) => x !== w)); setSay(`${josa(w.name, '을/를')} 목록에서 뺐어요.`); setTimeout(() => undo.current?.focus()); };
  const rows = list.filter((w) => w.name.includes(look.trim()));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="차단 목록" title="차단과 숨기기" />, empty: <Message icon="person_off" title="차단한 사람이 없어요" text="글이나 프로필의 더 보기에서 차단할 수 있어요." action="낱말 가리기 보기" onAction={() => { demo.back(); setTab('word'); }} />, failed: null, error: <LoadError what="차단 목록을" heading="차단과 숨기기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="차단과 숨기기" sub="상대에게는 알리지 않아요" />
        {demo.is('failed') && <Notice title="바꾸지 못했어요" text="노을의 차단을 풀지 못했어요. 목록은 그대로 있어요." action="다시 시도" onAction={() => { demo.back(); setTab('who'); drop(list.find((w) => w.name === '노을') ?? list[0]); }} />}
        <div className="ai-ways" role="group" aria-label="나누어 보기"><button className="ai-chip" aria-pressed={tab === 'who'} onClick={() => setTab('who')}>사람 {list.length}</button><button className="ai-chip" aria-pressed={tab === 'word'} onClick={() => setTab('word')}>낱말 {words.length}</button></div>
        {tab === 'who' ? <>
          <dl className="ai-facts"><dt>차단</dt><dd>서로 글을 볼 수 없고 쪽지도 못 보내요</dd><dt>글만 숨김</dt><dd>내 화면에서만 글이 안 보여요</dd><dt>함께 있는 방</dt><dd>차단해도 서로의 말이 보여요. 이름 옆에 "차단함"이라고 표시해요</dd></dl>
          <div className="ai-field"><label htmlFor={`${id}l`}>이름으로 찾기</label><input id={`${id}l`} type="search" className="wc-input" value={look} onChange={(e) => setLook(e.target.value)} /></div>
          {list.length === 0 ? <p className="ai-box">차단한 사람이 없어요.</p> : rows.length === 0 ? <p className="ai-box" role="status">"{look.trim()}"라는 이름은 목록에 없어요.</p> : <ul className="ai-list">{rows.map((w) => <li key={w.name}><span className="ai-grow"><b>{w.name}</b><small>{w.kind} · {w.at}</small></span><button className="wc-btn is-outline" aria-label={`${w.name} ${w.kind === '차단함' ? '차단 풀기' : '다시 보기'}`} onClick={() => drop(w)}>{w.kind === '차단함' ? '풀기' : '다시 보기'}</button></li>)}</ul>}
          {was && <div className="ai-undo"><span className="ai-grow">{josa(was.name, '을/를')} 뺐어요.</span><button ref={undo} className="wc-btn is-text" onClick={() => { setList(was.list); setWas(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        </> : <>
          <p>이 낱말이 든 글을 가려요. 띄어쓰기가 달라도 찾아요.</p>
          <ul className="ai-ways">{words.map((w) => <li key={w} className="ai-pill">{w}<button className="wc-icon-btn" aria-label={`${w} 빼기`} onClick={() => { setWords(words.filter((x) => x !== w)); setSay(`${josa(w, '을/를')} 뺐어요.`); }}><Icon name="close" size={18} /></button></li>)}</ul>
          <form className="ai-field" onSubmit={(e) => { e.preventDefault(); const w = text.trim(); if (!w) return; if (words.includes(w)) { setSay(`${josa(w, '은/는')} 이미 있어요.`); return; } setWords([...words, w]); setText(''); setSay(`${josa(w, '을/를')} 더했어요.`); }}><label htmlFor={id}>가릴 낱말</label><div className="tw-add"><input id={id} className="wc-input" value={text} maxLength={30} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-tonal">더하기</button></div></form></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 가린 내용 ── */

const COVERS: { id: string; why: string; note: string; act: string; text: string; off?: boolean; gone?: boolean }[] = [
  { id: 'v1', why: '다친 모습이 있어요', note: '산에서 구조된 사람의 사진', act: '다친 모습이 있는 사진 보기', text: '다리에 붕대를 감은 사람이 들것에 앉아 있어요. (사진 자리)' },
  { id: 'v2', why: '「은하의 등대」 3화 결말이 있어요', note: '3화까지 본 사람에게 맞아요', act: '3화 결말이 있는 글 보기', text: '등대지기가 사실은 편지를 쓴 사람이었어요.' },
  { id: 'v3', why: '18살부터 볼 수 있어요', note: '내 나이로는 볼 수 없어요. 나이가 틀리면 설정에서 고칠 수 있어요.', act: '', text: '', off: true },
  { id: 'v4', why: '운영자가 지운 글이에요', note: '남의 전화번호가 들어 있었어요. 쓴 사람에게도 까닭을 알렸어요.', act: '', text: '', off: true, gone: true },
];

/** 무엇이 가려졌는지 구체로 쓴다. 가린 내용은 보조기술에서도 숨긴다. */
export function ContentCover({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState<string[]>([]);
  const [always, setAlways] = useState(false);
  /** 늘 보기를 켰어도 다시 가린 글. */
  const [shut, setShut] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const box = useRef<Record<string, HTMLElement | null>>({});
  const flip = (k: string, on: boolean) => { setOpen(on ? [...open, k] : open.filter((x) => x !== k)); setShut(on ? shut.filter((x) => x !== k) : [...shut, k]); setTimeout(() => box.current[k]?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="글" shape="media" title="게시판" />, error: <LoadError what="글을" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3>게시판</h3>
        {COVERS.slice(0, thumb ? 1 : 4).map((c) => { const on = !c.off && (open.includes(c.id) || (always && c.id === 'v2' && !shut.includes('v2'))); return <article key={c.id} className="tw-cover" data-open={on || undefined} tabIndex={-1} ref={(e) => { box.current[c.id] = e; }} aria-label={on ? c.text : c.why}>
          <Icon name={on ? 'visibility' : c.gone ? 'delete' : c.off ? 'lock' : 'visibility_off'} size={28} />
          {on ? <p>{c.text}</p> : <p><b>{c.why}</b><small>{c.note}</small></p>}
          {!c.off && (on ? <button className="wc-btn is-text" aria-label={`${c.why}, 다시 가리기`} onClick={() => flip(c.id, false)}>다시 가리기</button> : <button className="wc-btn is-outline" aria-label={c.act} onClick={() => flip(c.id, true)}>보기</button>)}
        </article>; })}
        {!thumb && <label className="wc-row st-switch"><input type="checkbox" checked={always} onChange={(e) => { setAlways(e.target.checked); setShut([]); setSay(e.target.checked ? '이제 결말을 가리지 않아요. 언제든 다시 켤 수 있어요.' : '결말을 다시 가려요.'); }} />이야기의 결말은 가리지 않기</label>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { copyText } from './copy';
import { dayText, daysTo, weekday, ymd } from './day';
import { LoadError, Loading, Message, Notice, States, useBorrow, useDemoState } from './States';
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
 * WSDS 1.19.0 법률·계약 8종.
 * 사람·계약·금액은 모두 지어낸 예시다. 법률 상담을 대신하지 않고, 효력이 있는지 판단하지 않는다.
 * 기한과 물어볼 곳은 앱이 확인한 값을 props 로 받는다. 주민등록번호는 어디에서도 묻지 않는다.
 */
type P = { thumb?: boolean };

/* ── 계약서 쉽게 읽기 ── */

export type Clause = { id: string; no: number; name: string; plain: string; text: string; look?: string };
const CLAUSES: Clause[] = [
  { id: 'money', no: 1, name: '보증금과 월세', plain: '보증금은 천만원이고, 달마다 5일에 50만원을 내요.', text: '제1조 임차인은 보증금 금 일천만원(₩10,000,000)을 지급하고, 차임 금 오십만원(₩500,000)을 매월 5일에 지급한다.' },
  { id: 'term', no: 2, name: '사는 기간', plain: '2027년 1월 16일부터 2년 동안 살아요.', text: '제2조 임대차 기간은 2027년 1월 16일부터 2029년 1월 15일까지로 한다.' },
  { id: 'fix', no: 3, name: '고치는 돈', plain: '집에 생긴 고장은 모두 세입자가 고친다고 적혀 있어요.', text: '제3조 임대차 기간 중 발생하는 모든 수선은 임차인의 부담으로 한다.', look: '보일러나 누수처럼 큰 고장도 들어가는지 물어보세요.' },
  { id: 'end', no: 4, name: '먼저 나갈 때', plain: '기간이 남았는데 나가면 두 달 치 월세를 낸다고 적혀 있어요.', text: '제4조 임차인이 기간 만료 전 해지하는 경우 차임 2개월분을 위약금으로 지급한다.', look: '새 세입자가 들어와도 내야 하는지 물어보세요.' },
  { id: 'back', no: 5, name: '나갈 때', plain: '들어올 때 모습으로 돌려놓고 나가요. 보증금은 그날 돌려받아요.', text: '제5조 임차인은 원상으로 회복하여 반환하고, 임대인은 동시에 보증금을 반환한다.' },
];

/** 쉬운 말을 먼저 쓰고 원문은 늘 곁에서 연다. 좋다 나쁘다를 말하지 않고 물어볼 말을 준다. */
export function ContractReader({ thumb = false, clauses = CLAUSES }: P & { clauses?: Clause[] } = {}) {
  const demo = useDemoState();
  const [only, setOnly] = useState(false);
  const [open, setOpen] = useState<string[]>([]);
  const [ask, setAsk] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const look = clauses.filter((c) => c.look);
  const flip = (l: string[], k: string) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]);
  const list = thumb ? clauses.slice(2, 4) : only ? look : clauses;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="계약서" shape="text" title="집 빌리는 계약서" />, offline: null, error: <LoadError what="계약서를" heading="집 빌리는 계약서" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="집 빌리는 계약서" sub={`${clauses.length}개 조항 가운데 물어볼 것 ${look.length}개`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 계약서는 읽을 수 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="보기"><button className="ai-chip" aria-pressed={!only} onClick={() => setOnly(false)}>모두</button><button className="ai-chip" aria-pressed={only} onClick={() => setOnly(true)}>물어볼 것만</button></div>}
        <ol className="de-clauses">{list.map((c) => { const on = open.includes(c.id); const q = ask.includes(c.id); return <li key={c.id}>
          <div className="tw-top"><h4 className="cr-name ai-grow">{c.no}. {c.name}</h4>{c.look && <Mark state="warn" icon="help">물어볼 것</Mark>}</div>
          <p>{c.plain}</p>
          {c.look && <p className="wc-muted">{c.look}</p>}
          {!thumb && <><div className="wc-row"><button className="wc-btn is-text" aria-expanded={on} aria-controls={`${id}${c.id}`} aria-label={`${c.name} 원문`} onClick={() => setOpen(flip(open, c.id))}>원문 {on ? '닫기' : '보기'}</button>{c.look && <button className="wc-btn is-outline" aria-pressed={q} aria-label={`${c.name} 질문에 담기`} onClick={() => { setAsk(flip(ask, c.id)); setSay(q ? '질문에서 뺐어요.' : '질문에 담았어요. 서명하기 전에 물어보세요.'); }}><Icon name={q ? 'check' : 'add'} size={18} />{q ? '담았어요' : '질문에 담기'}</button>}</div>
            <blockquote className="tw-quote" id={`${id}${c.id}`} hidden={!on}>{c.text}</blockquote></>}
        </li>; })}</ol>
        {ask.length > 0 && !thumb && <div className="ai-box"><p><b>서명하기 전에 물어볼 것 {ask.length}개</b></p><ul className="tw-rules">{clauses.filter((c) => ask.includes(c.id)).map((c) => <li key={c.id}>{c.name}: {c.look}</li>)}</ul><button className="wc-btn is-outline" onClick={async () => { const t = clauses.filter((c) => ask.includes(c.id)).map((c) => `${c.no}. ${c.name}: ${c.look}`).join('\n'); setSay(await copyText(t) ? '질문을 복사했어요.' : '복사하지 못했어요. 글을 길게 눌러 복사하세요.'); }}><Icon name="content_copy" size={18} />질문 복사</button></div>}
        {!thumb && <p className="wc-muted">쉬운 말은 읽는 것을 돕는 글이에요. 약속은 원문을 따라요. 헷갈리면 132 대한법률구조공단에 물어보세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 빠진 조항 살피기 ── */

export type Need = { id: string; name: string; state: 'ok' | 'vague' | 'none'; where?: string; ask: string };
export type DealKind = { id: string; name: string; needs: Need[] };
const DEALS: DealKind[] = [
  { id: 'job', name: '일 맡기기', needs: [
    { id: 'what', name: '무엇을 할지', state: 'ok', where: '제1조', ask: '' },
    { id: 'when', name: '언제까지', state: 'vague', where: '제2조, "빠른 시일 안에"', ask: '끝내는 날을 날짜로 적어 주실 수 있나요?' },
    { id: 'pay', name: '얼마를 언제 받는지', state: 'ok', where: '제3조', ask: '' },
    { id: 'fix', name: '몇 번까지 고치는지', state: 'none', ask: '고치는 것은 몇 번까지로 할까요? 더 고치면 얼마를 더할까요?' },
    { id: 'own', name: '만든 것이 누구 것인지', state: 'none', ask: '만든 것을 어디에 쓸 수 있는지 적어 주실 수 있나요?' }] },
  { id: 'rent', name: '집 빌리기', needs: [
    { id: 'money', name: '보증금과 월세', state: 'ok', where: '제1조', ask: '' },
    { id: 'term', name: '사는 기간', state: 'ok', where: '제2조', ask: '' },
    { id: 'repair', name: '고장 나면 누가 고치는지', state: 'vague', where: '제3조, "모든 수선"', ask: '보일러와 누수처럼 큰 고장은 누가 고치나요?' }] },
];
const LOOK = { ok: ['ok', 'check', '있어요'], vague: ['warn', 'help', '흐려요'], none: ['bad', 'close', '없어요'] } as const;

/** 있는지, 흐린지, 없는지 셋으로만 나눈다. 없거나 흐리면 그대로 보낼 수 있는 물음을 준다. */
export function ClauseCheck({ thumb = false, kinds = DEALS }: P & { kinds?: DealKind[] } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState(kinds[0].id);
  const [say, setSay] = useState('');
  const k = kinds.find((x) => x.id === kind)!;
  const good = demo.is('good');
  const needs = good ? k.needs.map((n) => ({ ...n, state: 'ok' as const, where: n.where?.split(',')[0] ?? '새로 적음' })) : k.needs;
  const todo = needs.filter((n) => n.state !== 'ok');
  const list = [...todo, ...needs.filter((n) => n.state === 'ok')];
  const copy = async (t: string) => setSay(await copyText(t) ? '물음을 복사했어요. 상대에게 보내 보세요.' : '복사하지 못했어요. 글을 길게 눌러 복사하세요.');
  return (
    <States demo={demo} thumb={thumb} more={{ good: '다 있음' }} show={{ loading: <Loading what="계약서" title="빠진 조항" />, error: <LoadError what="계약서를" heading="빠진 조항" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={todo.length ? `서명 전에 물어볼 것 ${todo.length}개` : '보통 적는 것은 다 있어요'} sub={todo.length ? '없거나 흐린 것을 먼저 보여요' : '적힌 내용이 괜찮은지는 직접 읽어 보세요'} />
        {!thumb && <div className="ai-ways" role="group" aria-label="무슨 계약인가요?">{kinds.map((x) => <button key={x.id} className="ai-chip" aria-pressed={x.id === kind} onClick={() => { setKind(x.id); setSay(''); }}>{x.name}</button>)}</div>}
        <ul className="ai-list op-stock">{list.slice(0, thumb ? 3 : undefined).map((n) => { const [st, icon, word] = LOOK[n.state]; return <li key={n.id}><span className="ai-grow"><b>{n.name}</b>{n.where && <small>{n.where}</small>}</span><Mark state={st} icon={icon}>{word}</Mark>
          {n.state !== 'ok' && !thumb && <div className="tw-quote de-ask"><p className="ai-grow">{n.ask}</p><button className="wc-btn is-text" aria-label={`${n.name} 물음 복사`} onClick={() => copy(n.ask)}><Icon name="content_copy" size={18} />복사</button></div>}</li>; })}</ul>
        {!thumb && todo.length > 1 && <button className="wc-btn is-outline tw-start" onClick={() => copy(todo.map((n) => `- ${n.name}: ${n.ask}`).join('\n'))}>물음 {todo.length}개 모두 복사</button>}
        {!thumb && <p className="wc-muted">적혀 있는지만 봐요. 유리한지, 효력이 있는지는 판단하지 않아요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 계약서 채우기 ── */

const DIGIT = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
/** 200000 → 이십만. 숫자를 고쳐 쓰지 못하게 계약서에 한글로도 적는다. */
export function moneyWords(n: number): string {
  const four = (v: number) => ['천', '백', '십', ''].map((u, i) => { const d = Math.floor(v / 10 ** (3 - i)) % 10; return d ? DIGIT[d] + u : ''; }).join('');
  return ['억', '만', ''].map((u, i) => { const v = Math.floor(n / 10000 ** (2 - i)) % 10000; return v ? four(v) + u : ''; }).join('');
}

/** 물음에 답하면 문장이 바로 채워진다. 빈 곳은 색과 "비어 있음"으로 함께 보인다. */
export function ContractFill({ thumb = false, today = '2026-12-24', onDone }: P & { today?: string; onDone?: (v: { what: string; money: number; back: string }) => void } = {}) {
  const demo = useDemoState();
  const [what, setWhat] = useState(thumb ? '카메라' : '');
  const [sum, setSum] = useState(thumb ? '200,000' : '');
  const [back, setBack] = useState(thumb ? '2027-01-10' : '');
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const boxes = useRef<Record<string, HTMLInputElement | null>>({});
  const n = Number(sum.replace(/\D/g, ''));
  const bad = { what: what.trim() ? '' : '빌리는 물건을 써 주세요', sum: n ? '' : '맡기는 돈을 써 주세요', back: !back ? '돌려줄 날을 골라 주세요' : back <= today ? '오늘보다 뒤의 날을 골라 주세요' : '' };
  const left = Object.values(bad).filter(Boolean).length;
  const go = () => { setTried(true); const first = Object.entries(bad).find(([, v]) => v); if (first) { boxes.current[first[0]]?.focus(); return; } setDone(true); onDone?.({ what: what.trim(), money: n, back }); setSay(''); setTimeout(() => title.current?.focus()); };
  const hole = (v: string) => (v ? <mark className="de-in">{v}</mark> : <mark className="de-hole">비어 있음</mark>);
  const err = (k: keyof typeof bad) => tried && bad[k] ? <small id={`${id}${k}e`} className="cr-warn">{bad[k]}</small> : null;
  const paper = <div className="de-paper"><p>하늘은 바다에게 {hole(what.trim())}{josa(what.trim() || '물건', '을/를').slice((what.trim() || '물건').length)} 빌려준다.</p><p>바다는 맡기는 돈으로 {hole(n ? `금 ${moneyWords(n)}원(${won(n)})` : '')}을 낸다.</p><p>바다는 {hole(back && !bad.back ? `2027년 ${dayText(back, true)}`.replace('2027', back.slice(0, 4)) : '')}까지 물건을 돌려주고, 하늘은 그날 맡긴 돈을 돌려준다.</p></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{done ? '이 글로 약속할까요?' : '물건 빌려주는 약속'}</h3><p className="wc-muted">{done ? '두 사람이 함께 읽고 서명하세요' : left ? `${left}가지만 쓰면 돼요` : '다 썼어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 이 기기에 남아요." />}
        {!thumb && !done && <div className="fa-form">
          <div className="ai-field"><label htmlFor={`${id}w`}>무엇을 빌려주나요?</label><input id={`${id}w`} ref={(e) => { boxes.current.what = e; }} className="wc-input" value={what} maxLength={40} aria-invalid={(tried && !!bad.what) || undefined} aria-describedby={`${id}whate`} onChange={(e) => setWhat(e.target.value)} />{err('what')}</div>
          <div className="ai-field"><label htmlFor={`${id}m`}>맡기는 돈</label><span className="tw-unit"><input id={`${id}m`} ref={(e) => { boxes.current.sum = e; }} className="wc-input ci-short" inputMode="numeric" value={sum} aria-invalid={(tried && !!bad.sum) || undefined} aria-describedby={`${id}sume`} onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 9); setSum(v && Number(v).toLocaleString('ko-KR')); }} /><span>원</span></span>{err('sum')}</div>
          <div className="ai-field"><label htmlFor={`${id}b`}>돌려줄 날</label><input id={`${id}b`} ref={(e) => { boxes.current.back = e; }} type="date" className="wc-input ci-short" min={ymd(today, 1)} value={back} aria-invalid={(tried && !!bad.back) || undefined} aria-describedby={`${id}backe`} onChange={(e) => setBack(e.target.value)} />{err('back')}</div>
        </div>}
        <div role="group" aria-label="약속하는 글">{paper}</div>
        {!thumb && (done ? <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('서명할 사람에게 보내는 화면을 열어요. (예시)')}>서명 받으러 가기</button><button className="wc-btn is-outline" onClick={() => { setDone(false); setTimeout(() => boxes.current.what?.focus()); }}>고치기</button></div> : <button className="wc-btn is-filled tw-start" onClick={go}>다 썼어요</button>)}
        {!thumb && <p className="wc-muted">주민등록번호는 쓰지 않아요. 이름과 연락처면 돼요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 서명 차례 ── */

export type Signer = { id: string; name: string; role: string; at?: string; me?: boolean };
const SIGNERS: Signer[] = [{ id: 'a', name: '바다', role: '집주인', at: '12월 23일 오후 4시 12분' }, { id: 'b', name: '하늘', role: '세입자', me: true }, { id: 'c', name: '노을', role: '중개사' }];

/** 지금 누구 차례인지 제목에 쓴다. 다 읽었다고 한 뒤에 서명하고, 글이 바뀌면 서명을 다시 받는다. */
export function SignOrder({ thumb = false, signers = SIGNERS, onSign }: P & { signers?: Signer[]; onSign?: () => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(signers);
  const [read, setRead] = useState(false);
  const [told, setTold] = useState(false);
  const [no, setNo] = useState<'' | 'ask' | 'sent'>('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const off = demo.is('offline');
  const changed = demo.is('changed');
  const rows = changed ? list.map((s) => ({ ...s, at: undefined })) : list;
  const turn = rows.find((s) => !s.at);
  const mine = !!turn?.me;
  const focus = () => setTimeout(() => title.current?.focus());
  const sign = () => { setList(list.map((s) => (s.me ? { ...s, at: '방금' } : s))); onSign?.(); setSay('서명했어요. 다음 사람에게 알렸어요. (예시)'); focus(); };
  const head = no === 'sent' ? '서명하지 않는다고 알렸어요' : !turn ? '모두 서명했어요' : mine ? '내가 서명할 차례예요' : `${turn.name} 서명을 기다려요`;
  return (
    <States demo={demo} thumb={thumb} more={{ changed: '글이 바뀜' }} show={{ loading: <Loading what="서명" title="집 빌리는 계약서" />, offline: null, error: <LoadError what="서명을" heading="집 빌리는 계약서" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{head}</h3><p className="wc-muted">집 빌리는 계약서 · {rows.filter((s) => s.at).length}/{rows.length}명 서명</p></div>
        {off && <Notice kind="offline" title="인터넷이 끊겼어요" text="서명은 이어지면 할 수 있어요. 글은 읽을 수 있어요." />}
        {changed && <Notice kind="info" title="제3조가 바뀌어 처음부터 다시 서명해요" text="앞서 한 서명은 바뀌기 전 글에 한 것이라 쓰지 않아요." action="바뀐 곳 보기" onAction={() => setSay('바뀌기 전과 뒤를 나란히 열어요. (예시)')} />}
        <ol className="ai-steps">{rows.map((s, i) => <li key={s.id} data-state={s.at ? 'done' : s === turn ? 'now' : undefined}><i aria-hidden="true">{s.at ? <Icon name="check" size={16} /> : i + 1}</i><div className="ai-grow"><b>{s.name}{s.me && ' (나)'}</b><small>{s.role} · {s.at ? `${s.at}에 서명` : s === turn ? '지금 차례' : '앞사람 다음'}</small></div></li>)}</ol>
        {!thumb && mine && !no && <><button className="wc-btn is-outline tw-start" onClick={() => setSay('계약서를 열어요. (예시)')}><Icon name="description" size={18} />계약서 읽기</button>
          <label className="wc-row fa-tick"><input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} />끝까지 읽었어요</label>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={!read || off} onClick={sign}>서명하기</button><button className="wc-btn is-text" onClick={() => setNo('ask')}>서명하지 않기</button></div>{!read && <small>읽었다고 표시하면 서명할 수 있어요.</small>}</>}
        {!thumb && no === 'ask' && <div className="ai-answer" data-kind="wait" role="group" aria-label="서명하지 않기"><p><b>서명하지 않을까요?</b></p><p>다른 두 사람에게 알려요. 계약은 이루어지지 않아요. 고쳐 달라고 할 수도 있어요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setNo(''); setSay('고쳐 달라는 글을 써요. (예시)'); }}>고쳐 달라고 하기</button><button className="wc-btn is-outline" disabled={off} onClick={() => { setNo('sent'); focus(); }}>서명하지 않기</button><button className="wc-btn is-text" onClick={() => setNo('')}>돌아가기</button></div></div>}
        {!thumb && turn && !mine && !no && <button className="wc-btn is-outline tw-start" disabled={told || off} onClick={() => { setTold(true); setSay(`${turn.name}에게 알렸어요. 하루에 한 번만 보낼 수 있어요. (예시)`); }}>{told ? '오늘은 알렸어요' : `${turn.name}에게 알리기`}</button>}
        {!thumb && !turn && <button className="wc-btn is-outline tw-start" onClick={() => setSay('서명한 계약서를 받아요. (예시)')}><Icon name="download" size={18} />계약서 받기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 답할 기한 ── */

export type Paper = { id: string; name: string; days: number; what: string };
/** 지급명령과 판결은 받은 날부터 2주다 (찾기쉬운 생활법령정보, 2026-12-24 확인). */
const PAPERS: Paper[] = [{ id: 'pay', name: '지급명령', days: 14, what: '이의신청' }, { id: 'rule', name: '민사 판결문', days: 14, what: '항소' }];
/** 받은 날은 세지 않고, 마지막 날이 토요일이나 쉬는 날이면 다음 날로 넘긴다. */
export function legalEnd(got: string, days: number, holidays: string[]) {
  const raw = ymd(got, days);
  let end = raw;
  while ([0, 6].includes(weekday(end)) || holidays.includes(end)) end = ymd(end, 1);
  return { raw, end };
}

/** 마지막 날을 가장 크게 쓰고 어떻게 셌는지 보인다. 지났어도 끝났다고 단정하지 않는다. */
export function LegalDeadline({ thumb = false, papers = PAPERS, today = '2026-12-24', holidays = ['2026-12-25', '2027-01-01'], received = '2026-12-18' }: P & { papers?: Paper[]; today?: string; holidays?: string[]; /** 처음에 고른 받은 날 */ received?: string } = {}) {
  const [got, setGot] = useState(received);
  const sample = useBorrow(got, setGot);
  const demo = useDemoState((s) => { if (s === 'late') sample.lend('2026-12-01'); else sample.back(); });
  const [kind, setKind] = useState(papers[0].id);
  const [bell, setBell] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const p = papers.find((x) => x.id === kind)!;
  const wrong = !got || got > today;
  const { raw, end } = legalEnd(got || today, p.days, holidays);
  const left = daysTo(today, end);
  return (
    <States demo={demo} thumb={thumb} more={{ late: '기한이 지남' }} show={{}}>
      <div className="wc ai">
        {!thumb && <><fieldset className="fa-set"><legend>무엇을 받았나요?</legend><div className="ai-ways">{papers.map((x) => <button key={x.id} className="ai-chip" aria-pressed={x.id === kind} onClick={() => setKind(x.id)}>{x.name}</button>)}</div></fieldset>
          <div className="ai-field"><label htmlFor={`${id}g`}>받은 날</label><input id={`${id}g`} type="date" className="wc-input ci-short" value={got} max={today} aria-invalid={wrong || undefined} aria-describedby={`${id}h`} onChange={(e) => { setGot(e.target.value); setBell(false); }} /><small id={`${id}h`} className={wrong ? 'cr-warn' : ''}>{wrong ? '오늘이나 그보다 앞의 날을 골라 주세요' : '봉투를 받은 날이에요. 종이에 적힌 날이 아니에요.'}</small></div></>}
        {!wrong && <div className="ai-answer" data-kind="wait" aria-live="polite">
          <p className="wc-muted">{p.what} 기한</p>
          <h3 className="ci-left">{left < 0 ? '기한이 지났을 수 있어요' : `${dayText(end)}까지`}</h3>
          <p>{left < 0 ? `셈으로는 ${dayText(end)}까지였어요. 늦은 까닭에 따라 길이 있을 수 있으니 오늘 바로 물어보세요.` : left === 0 ? '오늘이 마지막 날이에요. 법원이 문을 닫기 전에 내세요.' : `${left}일 남았어요. 그날까지 법원에 닿아야 해요.`}</p>
        </div>}
        {!wrong && !thumb && <><div><h4>이렇게 셌어요</h4><ol className="de-count"><li>{dayText(got, true)}에 받았어요. 받은 날은 세지 않아요.</li><li>다음 날부터 {p.days}일을 세면 {dayText(raw)}이에요.</li>{end !== raw && <li>그날이 쉬는 날이라 {josa(dayText(end), '으로/로')} 넘어가요.</li>}</ol></div>
          <div className="wc-row">{left >= 0 && <button className="wc-btn is-filled" aria-pressed={bell} onClick={() => { setBell(!bell); setSay(bell ? '알림을 껐어요.' : `${dayText(ymd(end, -7), true)}과 ${dayText(ymd(end, -1), true)}에 알려 드려요. (예시)`); }}><Icon name="notifications" size={18} />{bell ? '알림 받는 중' : '알림 받기'}</button>}<button className={`wc-btn ${left < 0 ? 'is-filled' : 'is-outline'}`} onClick={() => setSay('132 대한법률구조공단에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />132에 묻기</button></div>
          <p className="wc-muted">셈한 날은 어림이에요. 사건마다 다를 수 있으니 받은 종이와 법원에 확인하고, 마지막 날까지 기다리지 마세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 증거 모으기 ── */

export type Proof = { id: number; day: string; kind: string; what: string; keep: boolean };
const PROOFS: Proof[] = [{ id: 1, day: '2026-10-02', kind: '계좌 이체', what: '바다에게 200만원을 보냄', keep: true }, { id: 2, day: '2026-10-02', kind: '문자', what: '"11월 말까지 갚을게"', keep: true }, { id: 3, day: '2026-12-01', kind: '통화', what: '1월에 갚겠다고 말함', keep: false }];
const KINDS = ['문자', '계좌 이체', '사진', '통화', '종이'];

/** 날짜 차례로 세우고 원본이 있는지를 함께 적는다. 상대의 비밀번호나 남의 통화는 모으라고 하지 않는다. */
export function EvidenceLog({ thumb = false, start = PROOFS, today = '2026-12-24' }: P & { start?: Proof[]; today?: string } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(start);
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(today);
  const [kind, setKind] = useState(KINDS[0]);
  const [what, setWhat] = useState('');
  const [tried, setTried] = useState(false);
  const [gone, setGone] = useState<Proof[] | null>(null);
  const [say, setSay] = useState('');
  const key = useRef(10);
  const box = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const rows = [...list].sort((a, b) => a.day.localeCompare(b.day) || a.id - b.id);
  const lack = list.filter((x) => !x.keep).length;
  const add = () => { if (!what.trim()) { setTried(true); box.current?.focus(); return; } setList([...list, { id: key.current++, day: day || today, kind, what: what.trim(), keep: false }]); setGone(null); setWhat(''); setTried(false); setOpen(false); setSay(`${dayText(day || today, true)} ${josa(kind, '을/를')} 적었어요. 원본을 넣어 두세요.`); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="증거" title="빌려준 돈 이야기" />, empty: <Message icon="folder_open" heading="빌려준 돈 이야기" title="아직 모은 것이 없어요" text="주고받은 문자와 이체 기록부터 날짜대로 넣어 보세요." action="넣어 보기" onAction={demo.back} />, offline: null, error: <LoadError what="증거를" heading="빌려준 돈 이야기" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>빌려준 돈 이야기</h3><p className="wc-muted">{list.length}개를 모았어요{lack > 0 && ` · 원본이 없는 것 ${lack}개`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 이 기기에 있어요. 이어지면 보관함에 올려요." />}
        <ol className="de-line">{rows.slice(0, thumb ? 2 : undefined).map((x) => <li key={x.id}><time dateTime={x.day}>{dayText(x.day, true)}</time><div className="ai-grow"><b>{x.kind}</b><p>{x.what}</p>{x.keep ? <Mark state="ok" icon="check">원본 있음</Mark> : <Mark state="warn" icon="warning">원본 없음</Mark>}</div>
          {!thumb && <span className="fi-acts">{!x.keep && <button className="wc-btn is-text" aria-label={`${dayText(x.day, true)} ${x.kind} 원본 넣기`} onClick={() => { setList(list.map((y) => (y.id === x.id ? { ...y, keep: true } : y))); setSay('원본을 넣었어요. (예시)'); }}>원본 넣기</button>}<button className="wc-icon-btn" aria-label={`${dayText(x.day, true)} ${x.kind} 지우기`} onClick={() => { setGone(list); setList(list.filter((y) => y.id !== x.id)); setSay('목록에서 뺐어요.'); }}><Icon name="delete" size={20} /></button></span>}</li>)}</ol>
        {gone && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(gone); setGone(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        {!thumb && (open ? <div className="ai-answer" role="group" aria-label="하나 더 적기">
          <div className="ai-field"><label htmlFor={`${id}d`}>언제인가요?</label><input id={`${id}d`} type="date" className="wc-input ci-short" value={day} max={today} onChange={(e) => setDay(e.target.value)} /></div>
          <div className="ai-ways" role="group" aria-label="무엇인가요?">{KINDS.map((k) => <button key={k} className="ai-chip" aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}</div>
          <div className="ai-field"><label htmlFor={`${id}w`}>무엇을 알 수 있나요?</label><input id={`${id}w`} ref={box} className="wc-input" value={what} maxLength={80} aria-invalid={(tried && !what.trim()) || undefined} aria-describedby={`${id}e`} onChange={(e) => setWhat(e.target.value)} /><small id={`${id}e`} className={tried && !what.trim() ? 'cr-warn' : ''}>{tried && !what.trim() ? '한 줄이라도 써 주세요' : '있었던 일만 짧게 써요'}</small></div>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={add}>적기</button><button className="wc-btn is-outline" onClick={() => { setOpen(false); setTried(false); }}>그만두기</button></div>
        </div> : <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setOpen(true); setSay(''); setTimeout(() => document.getElementById(`${id}d`)?.focus()); }}><Icon name="add" size={18} />적기</button><button className="wc-btn is-outline" onClick={() => setSay('날짜 차례로 묶은 PDF를 만들어요. (예시)')}><Icon name="download" size={18} />한 묶음으로 받기</button></div>)}
        {!thumb && <p className="wc-muted">문자는 화면을 찍은 것과 함께 원래 대화도 지우지 말고 두세요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내용증명 쓰기 ── */

/** 있었던 일, 바라는 것, 언제까지를 차례로 받아 글로 만든다. 보내면 이긴다고 말하지 않는다. */
export function DemandLetter({ thumb = false, today = '2026-12-24' }: P & { today?: string } = {}) {
  const demo = useDemoState();
  const [sum, setSum] = useState('2,000,000');
  const [lent, setLent] = useState('2026-10-02');
  const [by, setBy] = useState(ymd(today, 14));
  const [step, setStep] = useState<'write' | 'read'>('write');
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const until = useRef<HTMLInputElement>(null);
  const id = useId();
  const n = Number(sum.replace(/\D/g, ''));
  const soon = !by || by <= today;
  const full = (d: string) => `${d.slice(0, 4)}년 ${dayText(d, true)}`;
  const letter = `받는 사람: 바다 (별빛시 은하로 12)\n보내는 사람: 하늘 (별빛시 달빛로 3)\n\n제목: 빌려준 돈을 돌려주세요\n\n1. 저는 ${full(lent || today)}에 ${won(n)}을 빌려드렸습니다.\n2. 갚기로 한 날이 지났지만 아직 받지 못했습니다.\n3. ${by ? full(by) : ''}까지 ${won(n)}을 돌려주시기 바랍니다.\n4. 그때까지 받지 못하면 법원에 지급명령을 신청하려고 합니다.\n\n${full(today)}\n하늘 (서명)`;
  const go = (s: typeof step) => { setStep(s); setSay(''); setTimeout(() => title.current?.focus()); };
  const next = () => { setTried(true); if (!n) box.current?.focus(); else if (soon) until.current?.focus(); else go('read'); };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'read' ? '보낼 글을 읽어 보세요' : '돈을 돌려 달라는 편지'}</h3><p className="wc-muted">{step === 'read' ? '틀린 이름, 날짜, 금액이 없는지 보세요' : '우체국이 언제 무엇을 보냈는지 증명해 줘요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 글은 이 기기에 남아요." />}
        {step === 'write' && !thumb && <div className="fa-form">
          <div className="ai-field"><label htmlFor={`${id}l`}>빌려준 날</label><input id={`${id}l`} type="date" className="wc-input ci-short" max={today} value={lent} onChange={(e) => setLent(e.target.value)} /></div>
          <div className="ai-field"><label htmlFor={`${id}m`}>받을 돈</label><span className="tw-unit"><input id={`${id}m`} ref={box} className="wc-input ci-short" inputMode="numeric" value={sum} aria-invalid={(tried && !n) || undefined} aria-describedby={`${id}me`} onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 9); setSum(v && Number(v).toLocaleString('ko-KR')); }} /><span>원</span></span>{tried && !n && <small id={`${id}me`} className="cr-warn">받을 돈을 써 주세요</small>}</div>
          <div className="ai-field"><label htmlFor={`${id}b`}>언제까지 돌려받을까요?</label><input id={`${id}b`} ref={until} type="date" className="wc-input ci-short" min={ymd(today, 1)} value={by} aria-invalid={(tried && soon) || undefined} aria-describedby={`${id}be`} onChange={(e) => setBy(e.target.value)} /><small id={`${id}be`} className={tried && soon ? 'cr-warn' : ''}>{tried && soon ? '오늘보다 뒤의 날을 골라 주세요' : '편지가 가는 날을 생각해 넉넉히 잡으세요'}</small></div>
          <button className="wc-btn is-filled tw-start" onClick={next}>글 만들기</button>
        </div>}
        {(step === 'read' || thumb) && <div className="de-paper is-letter" role="group" aria-label="보낼 글">{thumb ? letter.split('\n').slice(3, 7).join('\n') : letter}</div>}
        {step === 'read' && !thumb && <><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('똑같은 글 세 통을 뽑아요. (예시)')}><Icon name="print" size={18} />세 통 뽑기</button><button className="wc-btn is-outline" onClick={() => go('write')}>고치기</button></div>
          <div><h4>이다음에 할 일</h4><ol className="de-count"><li>똑같은 글 세 통에 서명해요.</li><li>봉투를 붙이지 않고 우체국에 가져가요. 이름과 주소는 글과 같게 써요.</li><li>한 통은 보내고, 한 통은 우체국이 3년 동안 두고, 한 통은 내가 가져요.</li></ol></div>
          <p className="wc-muted">보냈다는 증명이지, 돈을 받게 해 주는 문서는 아니에요. 겁주는 말은 쓰지 마세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 물어볼 곳 찾기 ── */

export type Help = { id: string; name: string; tel?: string; what: string; cost: string; how: string; bring: string[] };
/** 132, 1350, 1644-7077 은 실제로 있는 상담 번호다. 앱은 쓰기 전에 때와 값을 다시 확인한다. */
const HELPS: Record<string, Help[]> = {
  '돈을 못 받았어요': [{ id: 'klac', name: '대한법률구조공단', tel: '132', what: '빌려준 돈, 계약, 소송하는 법', cost: '상담은 돈이 들지 않아요', how: '전화, 찾아가기, 온라인', bring: ['주고받은 문자', '이체 기록', '계약서나 차용증'] }],
  '일터에서': [{ id: 'moel', name: '고용노동부 고객상담센터', tel: '1350', what: '못 받은 월급, 해고, 쉬는 날', cost: '상담은 돈이 들지 않아요', how: '전화, 온라인', bring: ['근로계약서', '월급 받은 통장', '일한 시간을 적은 것'] }, { id: 'klac', name: '대한법률구조공단', tel: '132', what: '월급을 받으려는 소송', cost: '상담은 돈이 들지 않아요', how: '전화, 찾아가기, 온라인', bring: ['근로계약서'] }],
  '가족 일': [{ id: 'home', name: '한국가정법률상담소', tel: '1644-7077', what: '이혼, 양육비, 상속', cost: '상담 전에 물어보세요', how: '전화, 찾아가기', bring: ['가족관계증명서', '있었던 일을 날짜대로 적은 것'] }],
};

/** 무슨 일인지 먼저 고르면 물어볼 곳과 가져갈 것을 준다. 이길 수 있는지는 말하지 않는다. */
export function LegalHelp({ thumb = false, helps = HELPS }: P & { helps?: Record<string, Help[]> } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(Object.keys(helps)[0]);
  const [got, setGot] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const flip = (k: string) => setGot(got.includes(k) ? got.filter((x) => x !== k) : [...got, k]);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="물어볼 곳" title="어디에 물어볼까요?" />, offline: null, error: <LoadError what="물어볼 곳을" heading="어디에 물어볼까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="어디에 물어볼까요?" sub="무슨 일인지 고르세요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="전화는 걸 수 있어요. 번호는 12월 24일에 확인한 것이에요." />}
        <div className="ai-ways" role="group" aria-label="무슨 일인가요?">{Object.keys(helps).slice(0, thumb ? 2 : undefined).map((k) => <button key={k} className="ai-chip" aria-pressed={k === at} onClick={() => { setAt(k); setGot([]); setSay(''); }}>{k}</button>)}</div>
        <ul className="de-clauses">{helps[at].map((h) => <li key={h.id}>
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{h.name}</h4><p>{h.what}</p><small>{h.cost} · {h.how}</small></div>{h.tel && !thumb && <button className="wc-btn is-filled" aria-label={`${h.name} ${h.tel} 전화하기`} onClick={() => setSay(`${h.tel}에 전화를 걸어요. (예시)`)}><Icon name="call" size={18} />{h.tel}</button>}</div>
          {!thumb && <fieldset className="fa-set"><legend>곁에 둘 것</legend><ul className="tw-checks">{h.bring.map((b) => <li key={b}><label><input type="checkbox" checked={got.includes(h.id + b)} onChange={() => flip(h.id + b)} /><span className="ai-grow">{b}</span></label></li>)}</ul></fieldset>}
        </li>)}</ul>
        {!thumb && <p className="wc-muted">없는 것이 있어도 먼저 전화해도 돼요. 상담하는 때와 값은 바뀔 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

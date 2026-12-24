import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Ask } from './Actions';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { dayText, daysTo } from './day';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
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
import './core.css';
import './trail.css';

/*
 * WSDS 1.21.0 보험·보상 8종.
 * 보험·병원비·접수 번호는 모두 지어낸 예시다. 보험을 권하지 않고, 받을 수 있는지는 보험사가 정한다고 쓴다.
 * 주민등록번호는 묻지 않고, 증권 번호와 계좌는 뒤 네 자리만 보인다.
 */
type P = { thumb?: boolean };
const TODAY = '2026-12-24';
const digits = (v: string, most = 9) => { const n = v.replace(/\D/g, '').slice(0, most); return n && Number(n).toLocaleString('ko-KR'); };

/* ── 내 보험 ── */

export type Policy = { id: string; name: string; plain: string; who: string; pay: number; day: string; end: string; tail: string; state: 'ok' | 'unpaid' | 'soon' | 'ended' };
const POLICIES: Policy[] = [
  { id: 'care', name: '실손의료보험', plain: '병원에 낸 돈을 돌려받아요', who: '하늘', pay: 32400, day: '2026-12-28', end: '2027-03-02', tail: '4821', state: 'soon' },
  { id: 'car', name: '자동차보험', plain: '차 사고가 났을 때 써요', who: '하늘', pay: 0, day: '', end: '2027-08-14', tail: '0093', state: 'ok' },
  { id: 'kid', name: '어린이보험', plain: '아이가 다치거나 아플 때 받아요', who: '별이', pay: 41000, day: '2027-01-05', end: '2049-05-20', tail: '7716', state: 'ok' },
];
const POLICY = { ok: ['ok', 'check', '보장 중'], unpaid: ['bad', 'error', '돈을 못 냈어요'], soon: ['warn', 'schedule', '곧 갱신해요'], ended: [undefined, 'remove', '끝났어요'] } as const;
const full = (d: string) => `${d.slice(0, 4)}년 ${dayText(d, true)}`;

/** 다음에 낼 돈과 날을 먼저 쓰고, 보험마다 무엇을 위한 것인지 쉬운 말로 쓴다. */
export function PolicyList({ thumb = false, policies = POLICIES }: P & { policies?: Policy[] } = {}) {
  const demo = useDemoState();
  const [by, setBy] = useState(false);
  const [open, setOpen] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const unpaid = demo.is('unpaid');
  const list = policies.map((p) => (unpaid && p.id === 'care' ? { ...p, state: 'unpaid' as const } : demo.is('ended') && p.id === 'car' ? { ...p, state: 'ended' as const } : p));
  const live = list.filter((p) => p.state !== 'ended');
  const next = live.filter((p) => p.pay).sort((a, b) => a.day.localeCompare(b.day))[0];
  const groups = by ? [...new Set(list.map((p) => p.who))] : [''];
  return (
    <States demo={demo} thumb={thumb} more={{ unpaid: '돈을 못 냄', ended: '끝난 보험' }} show={{ loading: <Loading what="보험" title="내 보험" />, empty: <Message heading="내 보험" icon="shield" title="등록한 보험이 없어요" text="내보험찾아줌에서 든 보험과 안 받은 보험금을 찾을 수 있어요." action="다시 보기" onAction={demo.back} />, offline: null, error: <LoadError what="보험을" heading="내 보험" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`보장 중인 보험 ${live.length}개`} sub={`달마다 ${won(live.reduce((a, p) => a + p.pay, 0))}을 내요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오늘 오전 9시에 받은 내용이에요." />}
        {unpaid ? <Notice title="실손의료보험 돈이 빠지지 않았어요" text={`${dayText('2027-01-31')}까지 내면 보장이 이어져요. (예시)`} action="지금 내기" onAction={() => setSay('보험료 내는 곳을 열어요. (예시)')} /> : next && <div className="ai-box"><p className="wc-muted">다음에 낼 돈</p><p><b>{dayText(next.day)}, {won(next.pay)}</b></p><p className="wc-muted">{next.name} · {daysTo(TODAY, next.day)}일 남음</p></div>}
        {!thumb && <div className="ai-ways" role="group" aria-label="보기"><button className="ai-chip" aria-pressed={!by} onClick={() => setBy(false)}>모두</button><button className="ai-chip" aria-pressed={by} onClick={() => setBy(true)}>사람마다</button></div>}
        {groups.map((g) => <div key={g}>{g && <h4>{g}</h4>}<ul className="ai-list op-stock" aria-label={g ? `${g} 보험` : '보험'}>{list.filter((p) => !g || p.who === g).slice(0, thumb ? 2 : undefined).map((p) => { const [st, icon, word] = POLICY[p.state]; const on = open === p.id; return <li key={p.id}><span className="ai-grow"><b>{p.name}</b><span>{p.plain}</span><small>{p.who} · {full(p.end)}까지</small></span><Mark state={st} icon={icon}>{word}</Mark>
          {!thumb && <button className="wc-btn is-text" aria-expanded={on} aria-controls={`${id}${p.id}`} aria-label={`${p.name} 자세히`} onClick={() => setOpen(on ? '' : p.id)}>자세히</button>}
          {on && <dl className="tr-kv op-wide" id={`${id}${p.id}`}><div><dt>증권 번호</dt><dd>끝자리 {p.tail}</dd></div><div><dt>내는 돈</dt><dd>{p.pay ? `달마다 ${won(p.pay)}` : '한 번에 냈어요'}</dd></div><div><dt>사고가 나면</dt><dd>보험사 앱이나 전화로 바로 알려요</dd></div></dl>}</li>; })}</ul></div>)}
        {!thumb && <><button className="wc-btn is-outline tw-start" onClick={() => setSay('내보험찾아줌을 열어요. 이 앱에는 결과가 남지 않아요. (예시)')}><Icon name="search" size={18} />안 받은 보험금 찾기</button><p className="wc-muted">든 보험을 모아 볼 뿐, 더 들거나 끊으라고 권하지 않아요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 보장 확인 ── */

export type Cover = { id: string; name: string; state: 'yes' | 'no' | 'ask'; plain: string; line: string; ask?: string };
const COVERS: Cover[] = [
  { id: 'fall', name: '넘어져 다쳤어요', state: 'yes', plain: '병원에 낸 돈을 돌려받는다고 적혀 있어요.', line: '제3조 상해로 의료기관에 통원하여 치료를 받은 경우 본인이 실제로 부담한 금액을 보상합니다.' },
  { id: 'tooth', name: '이를 때웠어요', state: 'no', plain: '건강보험이 안 되는 치과 치료는 빠진다고 적혀 있어요.', line: '제4조 치과 치료에서 발생한 비급여 의료비는 보상하지 않습니다.' },
  { id: 'back', name: '도수치료를 받았어요', state: 'ask', plain: '횟수와 까닭에 따라 달라진다고 적혀 있어요.', line: '제5조 도수치료는 약관에서 정한 횟수와 금액 안에서 보상합니다.', ask: '도수치료를 네 번 받았어요. 몇 번까지, 얼마까지 되나요?' },
];
const COVER = { yes: ['ok', 'check', '약관에 있어요'], no: [undefined, 'close', '약관에서 빠져 있어요'], ask: ['warn', 'help', '물어봐야 해요'] } as const;

/** 있어요, 빠져 있어요, 물어봐야 해요 셋으로 나누고 약관의 그 줄을 늘 함께 보인다. */
export function CoverageCheck({ thumb = false, covers = COVERS }: P & { covers?: Cover[] } = {}) {
  const demo = useDemoState();
  const [pick, setPick] = useState(covers[0].id);
  const [say, setSay] = useState('');
  const c = covers.find((x) => x.id === pick);
  const [st, icon, word] = COVER[c?.state ?? 'ask'];
  return (
    <States demo={demo} thumb={thumb} more={{ none: '맞는 것이 없음' }} show={{ loading: <Loading what="약관" shape="text" title="보장 확인" />, offline: null, error: <LoadError what="약관을" heading="보장 확인" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="이 일로 받을 수 있을까요?" sub="실손의료보험 약관에서 찾아요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 약관으로 찾아요." />}
        {!thumb && <fieldset className="fa-set"><legend>무슨 일인가요?</legend><div className="ai-ways">{covers.map((x) => <button key={x.id} className="ai-chip" aria-pressed={!demo.is('none') && x.id === pick} onClick={() => { setPick(x.id); demo.back(); setSay(''); }}>{x.name}</button>)}</div></fieldset>}
        <div aria-live="polite">{demo.is('none') || !c ? <div className="ai-answer"><h4>약관에서 찾지 못했어요</h4><p>없다는 뜻은 아니에요. 무슨 일인지 그대로 보험사에 물어보세요.</p></div> : <div className="ai-answer">
          <div className="tw-top"><h4 className="ai-grow">{c.name}</h4><Mark state={st} icon={icon}>{word}</Mark></div>
          <p>{c.plain}</p><blockquote className="tw-quote">{c.line}</blockquote>
          {c.ask && !thumb && <div className="de-copy"><p className="ai-grow"><b>물어볼 말</b>{c.ask}</p><button className="wc-btn is-text" aria-label={`${c.name} 물어볼 말 복사`} onClick={async () => setSay(await copyText(c.ask!) ? '물어볼 말을 복사했어요.' : '복사하지 못했어요. 글을 길게 눌러 복사하세요.')}><Icon name="content_copy" size={18} />복사</button></div>}
        </div>}</div>
        {!thumb && <><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('보험금 청구를 열어요. (예시)')}>청구하러 가기</button><button className="wc-btn is-outline" onClick={() => setSay('보험사에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />보험사에 묻기</button></div>
          <p className="wc-muted">약관에 적힌 것을 찾아 줄 뿐이에요. 받을 수 있는지는 보험사가 정해요. 빠져 있다고 나와도 청구할 수 있어요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 보험금 청구 ── */

export type ClaimKind = { id: string; name: string; papers: string[] };
const CLAIMS: ClaimKind[] = [
  { id: 'visit', name: '병원에 다녀왔어요', papers: ['진료비 영수증', '진료비 세부내역서'] },
  { id: 'stay', name: '입원했어요', papers: ['진료비 영수증', '진료비 세부내역서', '입퇴원 확인서'] },
  { id: 'surgery', name: '수술했어요', papers: ['진료비 영수증', '진료비 세부내역서', '수술 확인서'] },
];

/** 일에 따라 낼 서류가 바뀌고, 보내기 전에 한 번 읽어 본다. 접수 번호를 받아야 접수된 것이다. */
export function ClaimForm({ thumb = false, kinds = CLAIMS, today = TODAY }: P & { kinds?: ClaimKind[]; today?: string } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState(kinds[0].id);
  const [day, setDay] = useState('2026-12-18');
  const [sum, setSum] = useState(thumb ? '86,400' : '');
  const [have, setHave] = useState<string[]>(['진료비 영수증']);
  const [step, setStep] = useState<'write' | 'read'>('write');
  const [tried, setTried] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const boxes = useRef<Record<string, HTMLElement | null>>({});
  const send = useSend(demo, title);
  const id = useId();
  const k = kinds.find((x) => x.id === kind)!;
  const n = Number(sum.replace(/\D/g, ''));
  const old = !!day && daysTo(day, today) > 365 * 3;
  const miss = k.papers.filter((p) => !have.includes(p));
  const bad = { day: !day ? '다녀온 날을 골라 주세요' : day > today ? '오늘이나 그보다 앞의 날을 골라 주세요' : '', sum: n ? '' : '병원에 낸 돈을 써 주세요', paper: miss.length ? `${josa(miss[0], '이/가')} 없어요` : '' };
  const go = (s: typeof step) => { setStep(s); setTimeout(() => title.current?.focus()); };
  const next = () => { setTried(true); const first = Object.entries(bad).find(([, v]) => v); if (first) boxes.current[first[0]]?.focus(); else go('read'); };
  const off = demo.is('offline') ? '인터넷이 이어지면 보낼 수 있어요.' : demo.is('blocked') ? '보험사 점검 중이에요. 오후 2시부터 보낼 수 있어요.' : '';
  if (send.done && !thumb) return (
    <States demo={demo} thumb={thumb} show={{}}><div className="wc ai">
      <div><h3 ref={title} tabIndex={-1}>접수됐어요 (예시)</h3><p className="wc-muted">접수 번호 A-2026-1224-07</p></div>
      <p>결과는 접수한 날부터 3영업일 안에 알려 주는 것이 원칙이에요. 살필 것이 있으면 더 걸리고, 그때는 까닭을 알려 드려요.</p>
      <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); setStep('write'); setSum(''); setTried(false); }}>다른 일로 청구하기</button>
    </div></States>
  );
  return (
    <States demo={demo} thumb={thumb} more={{ blocked: '지금 못 보냄' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'read' ? '보내기 전에 읽어 보세요' : '보험금 청구'}</h3><p className="wc-muted">{step === 'read' ? '틀린 날과 금액이 없는지 보세요' : '사고가 난 날부터 3년 안에 청구해요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 이 기기에 남아요." />}
        {demo.is('blocked') && step === 'write' && <Notice kind="info" title="보험사 점검 중이에요" text="오후 2시부터 보낼 수 있어요. 미리 써 둘 수 있어요." />}
        {send.failed && <Notice title="보내지 못했어요" text="접수되지 않았어요. 쓴 것과 서류는 그대로 있어요." />}
        {step === 'write' ? <div className="fa-form">
          <fieldset className="fa-set"><legend>무슨 일인가요?</legend><div className="ai-ways">{kinds.map((x) => <button key={x.id} className="ai-chip" aria-pressed={x.id === kind} onClick={() => setKind(x.id)}>{x.name}</button>)}</div></fieldset>
          {!thumb && <div className="ai-field"><label htmlFor={`${id}d`}>언제였나요?</label><input id={`${id}d`} ref={(e) => { boxes.current.day = e; }} type="date" className="wc-input ci-short" max={today} value={day} aria-invalid={(tried && !!bad.day) || undefined} aria-describedby={`${id}de`} onChange={(e) => setDay(e.target.value)} /><small id={`${id}de`} className={(tried && bad.day) || old ? 'cr-warn' : ''}>{tried && bad.day ? bad.day : old ? '3년이 지났어요. 못 받을 수 있으니 먼저 물어보세요.' : ''}</small></div>}
          <div className="ai-field"><label htmlFor={`${id}s`}>병원에 낸 돈</label><span className="tw-unit"><input id={`${id}s`} ref={(e) => { boxes.current.sum = e; }} className="wc-input ci-short" inputMode="numeric" value={sum} aria-invalid={(tried && !n) || undefined} aria-describedby={`${id}se`} onChange={(e) => setSum(digits(e.target.value))} /><span>원</span></span><small id={`${id}se`} className={tried && !n ? 'cr-warn' : ''}>{tried && !n ? bad.sum : '영수증에서 내가 낸 돈을 써요'}</small></div>
          {!thumb && <><div><h4>낼 서류 {k.papers.length - miss.length}/{k.papers.length}</h4><ul className="ai-list op-stock">{k.papers.map((p) => { const on = have.includes(p); return <li key={p}><span className="ai-grow"><b>{p}</b></span><Mark state={on ? 'ok' : 'warn'} icon={on ? 'check' : 'priority_high'}>{on ? '넣었어요' : '없어요'}</Mark><button className="wc-btn is-outline" ref={(e) => { if (p === miss[0]) boxes.current.paper = e; }} aria-label={`${p} ${on ? '빼기' : '넣기'}`} onClick={() => setHave(on ? have.filter((x) => x !== p) : [...have, p])}><Icon name={on ? 'close' : 'photo_camera'} size={18} />{on ? '빼기' : '넣기'}</button></li>; })}</ul>{tried && bad.paper && <p className="cr-warn" role="alert">{bad.paper}. 병원 창구나 앱에서 받을 수 있어요.</p>}</div>
            <button className="wc-btn is-filled tw-start" onClick={next}>읽어 보기</button></>}
        </div> : <><dl className="tr-kv"><div><dt>무슨 일</dt><dd>{k.name}</dd></div><div><dt>언제</dt><dd>{dayText(day)}</dd></div><div><dt>병원에 낸 돈</dt><dd>{won(n)}</dd></div><div><dt>서류</dt><dd>{k.papers.join(', ')}</dd></div><div><dt>받을 계좌</dt><dd>별빛은행 끝자리 3307</dd></div></dl>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={!!off} aria-disabled={send.busy || undefined} aria-describedby={off ? `${id}off` : undefined} onClick={() => send.go()}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '청구하기'}</button><button className="wc-btn is-outline" aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) go('write'); }}>고치기</button></div>
          {off && <p id={`${id}off`} className="co-why"><Icon name="info" size={16} />{off}</p>}
          <p className="wc-muted">접수 번호를 받아야 접수된 거예요. 받을 수 있는지와 얼마인지는 보험사가 정해요.</p></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 청구 진행 ── */

const CLAIM_STEPS = ['접수했어요', '서류를 살펴요', '결과를 정해요', '돈을 보내요'];

/** 내가 할 일이 있으면 맨 위에 쓴다. 늦거나 안 주기로 하면 까닭과 다음 길을 함께 쓴다. */
export function ClaimProgress({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [added, setAdded] = useState(false);
  const [say, setSay] = useState('');
  const paid = demo.is('paid', 'partly'), refused = demo.is('refused'), late = demo.is('late'), need = demo.is('need') && !added;
  const at = paid ? 4 : refused ? 3 : late ? 2 : 1;
  const head = paid ? '보험금을 보냈어요' : refused ? '보험금을 드리지 않기로 했어요' : late ? '살필 것이 있어 늦어져요' : need ? '낼 서류가 하나 더 있어요' : '서류를 살피고 있어요';
  const sub = paid ? `12월 28일 · ${demo.is('partly') ? '63,900원 가운데 40,000원' : '63,900원'}` : refused ? '까닭을 읽고 다시 물어볼 수 있어요' : late ? '1월 8일까지 알려 드려요' : '늦어도 12월 29일까지 알려 드리는 것이 원칙이에요';
  return (
    <States demo={demo} thumb={thumb} more={{ need: '서류가 더 필요함', late: '조사로 늦어짐', paid: '다 받음', partly: '일부만 받음', refused: '안 주기로 함' }} show={{ loading: <Loading what="청구" title="청구 진행" />, offline: null, error: <LoadError what="청구를" heading="청구 진행" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={head} sub={sub} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오늘 오전 9시에 받은 내용이에요." />}
        {need && <div className="ai-answer fi-alert"><p><b>수술 확인서를 넣어 주세요</b></p><p className="wc-muted">넣은 날부터 다시 3영업일을 세요. 1월 5일까지 넣지 않아도 청구는 사라지지 않아요.</p><button className="wc-btn is-filled tw-start" onClick={() => { setAdded(true); setSay('수술 확인서를 넣었어요. 받았다는 답이 오면 알려 드려요. (예시)'); }}><Icon name="photo_camera" size={18} />수술 확인서 넣기</button></div>}
        <ol className="tr-steps">{CLAIM_STEPS.map((x, i) => { const stop = refused && i === 2; const done = i < at && !stop; const now = i === at || stop; return (refused && i === 3) || (thumb && i > 2) ? null : <li key={x} data-state={stop ? 'stop' : done ? 'done' : now ? 'now' : undefined} aria-current={now ? 'step' : undefined}><span className="tr-dot" aria-hidden="true">{stop ? <Icon name="close" size={16} /> : done ? <Icon name="check" size={16} /> : i + 1}</span><span><b>{x}</b><small>{i === 0 ? '12월 24일 · A-2026-1224-07' : done ? '끝났어요' : now ? '지금 여기예요' : '아직이에요'}</small></span></li>; })}</ol>
        {!thumb && (late || refused || demo.is('partly')) && <div className="ai-box"><h4>{refused ? '왜 안 되나요?' : late ? '왜 늦어지나요?' : '왜 다 받지 못했나요?'}</h4><p>{refused ? '건강보험이 안 되는 치과 치료였어요. 약관에서 빠지는 것으로 적혀 있어요.' : late ? '병원에 치료 날짜를 확인하고 있어요. 따로 낼 것은 없어요.' : '도수치료는 약관에 정한 횟수까지만 돌려줘요. 네 번 가운데 두 번이 넘었어요.'}</p>{!late && <blockquote className="tw-quote">{refused ? '제4조 치과 치료에서 발생한 비급여 의료비는 보상하지 않습니다.' : '제5조 도수치료는 약관에서 정한 횟수와 금액 안에서 보상합니다.'}</blockquote>}</div>}
        {!thumb && <><div className="wc-row">{(refused || demo.is('partly')) && <button className="wc-btn is-filled" onClick={() => setSay('다시 봐 달라는 글을 쓰는 곳을 열어요. (예시)')}>다시 봐 달라고 하기</button>}<button className="wc-btn is-outline" onClick={() => setSay('담당자 구름에게 전화를 걸어요. (예시)')}><Icon name="call" size={18} />담당자에게 전화</button></div>
          {refused && <p className="wc-muted">보험사 답이 이상하면 금융감독원 1332에 물어볼 수 있어요. 번호는 앱이 확인한 뒤에 넣어요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자동차 사고 접수 ── */

const CRASH = [
  { id: 'stop', name: '차를 멈추고 비상등을 켜요', text: '그 자리를 떠나지 않아요. 차 안에 앉아 있지 말고 길 밖으로 나가요.' },
  { id: 'warn', name: '뒤에 오는 차에 알려요', text: '트렁크를 열고 삼각대를 세워요. 위험하면 사람부터 길 밖으로 나가요.' },
  { id: 'swap', name: '연락처를 주고받아요', text: '이름과 전화번호, 차 번호를 적어요. 누구 잘못인지는 여기서 정하지 않아요.' },
];
const SHOTS = ['멀리서 본 길 전체', '부딪힌 자리', '바퀴 방향과 길 위 자국', '상대 차 번호판'];

/** 다친 사람부터 묻고, 할 일을 하나씩 보인다. 잘못을 묻거나 정하지 않는다. */
export function AccidentReport({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'failed') { setHurt(false); setAt(CRASH.length); } else if (s === 'normal') { setHurt(null); setAt(0); } });
  const [hurt, setHurt] = useState<boolean | null>(thumb ? false : null);
  const [at, setAt] = useState(0);
  const [shots, setShots] = useState<string[]>([]);
  const [asking, setAsking] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const last = at === CRASH.length;
  const step = (n: number) => { setAt(n); setSay(''); setTimeout(() => title.current?.focus()); };
  const post = () => { setAsking(false); send.go(); };
  if (send.done && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>사고를 접수했어요 (예시)</h3><p className="wc-muted">접수 번호 C-2026-1224-02 · 담당자가 전화해요</p></div><p>몸이 나중에 아플 수 있어요. 아프면 병원에 가고 담당자에게 알려 주세요.</p><button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); step(0); setHurt(null); setShots([]); }}>처음부터 다시 보기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{hurt === null ? '다친 사람이 있나요?' : last ? '사진을 남겨요' : CRASH[at].name}</h3><p className="wc-muted">{hurt === null ? '괜찮아 보여도 한 사람씩 물어보세요' : `${CRASH.length + 1}가지 가운데 ${at + 1}번째`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="할 일과 사진은 그대로 있어요. 접수는 이어진 뒤에 할 수 있고, 119는 지금도 걸려요." />}
        {(hurt || hurt === null) && <button className="tr-119" onClick={() => setSay('119에 전화를 걸어요. (예시)')}><Icon name="call" size={28} /><span><b>119에 전화하기</b><small>다친 사람이 있으면 먼저</small></span></button>}
        {hurt === null ? <div className="tr-two"><button className="wc-btn is-outline" onClick={() => { setHurt(true); setTimeout(() => title.current?.focus()); }}>있어요, 119에 전화했어요</button><button className="wc-btn is-outline" onClick={() => { setHurt(false); setTimeout(() => title.current?.focus()); }}>없어요</button></div> : last ? <>
          <ul className="ai-list op-stock">{SHOTS.map((x) => { const on = shots.includes(x); return <li key={x}><span className="ai-grow"><b>{x}</b></span>{on && <Mark state="ok" icon="check">찍었어요</Mark>}<button className="wc-btn is-outline" aria-label={`${x} ${on ? '다시 찍기' : '찍기'}`} onClick={() => { if (!on) setShots([...shots, x]); setSay(`${x} 사진을 넣었어요. (예시)`); }}><Icon name="photo_camera" size={18} />{on ? '다시' : '찍기'}</button></li>; })}</ul>
          {send.failed && <Notice title="접수하지 못했어요" text="사진은 그대로 있어요. 급하면 보험사에 전화하세요." />}
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (shots.length < SHOTS.length) setAsking(true); else post(); }}>{send.busy ? '접수하는 중' : send.failed ? '다시 접수하기' : '보험사에 접수하기'}</button><button className="wc-btn is-text" onClick={() => step(at - 1)}>앞으로</button></div></> : <>
          <p className="tr-big">{CRASH[at].text}</p>
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => step(at + 1)}>했어요, 다음</button>{at > 0 && <button className="wc-btn is-text" onClick={() => step(at - 1)}>앞으로</button>}</div>}</>}
        {!thumb && hurt !== null && <p className="wc-muted">상대가 다투거나 떠나면 112에 전화하세요. 누구 잘못인지는 보험사와 경찰이 살펴요.</p>}
        {asking && <Ask title="사진이 덜 있어요" yes="그대로 접수하기" no="사진 더 찍기" onNo={() => setAsking(false)} onYes={post}><p>{SHOTS.filter((x) => !shots.includes(x)).join(', ')} 사진이 없어요. 위험한 곳이면 그대로 접수해도 돼요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '접수하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 보험금 내역 ── */

export type Minus = { id: string; name: string; sum: number; why: string; line: string };
const MINUS: Minus[] = [
  { id: 'own', name: '내가 내기로 한 돈', sum: 20000, why: '한 번 다녀올 때마다 이만큼은 내가 내기로 약속했어요.', line: '제3조 통원 1회당 공제금액을 뺀 금액을 보상합니다.' },
  { id: 'out', name: '보장에서 빠진 돈', sum: 2500, why: '진단서를 떼는 값은 치료비가 아니라서 빠져요.', line: '제4조 진단서 등 증명서 발급 비용은 보상하지 않습니다.' },
];

/** 병원비에서 하나씩 빼 내려가고, 뺀 돈마다 까닭과 약관의 줄을 연다. */
export function PayoutBreakdown({ thumb = false, bill = 86400, minus = MINUS }: P & { bill?: number; minus?: Minus[] } = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  const zero = demo.is('zero');
  const b = zero ? 18000 : bill;
  const list = zero ? [{ ...minus[0], sum: 18000, why: '낸 병원비가 내가 내기로 한 20,000원보다 적어서 받을 돈이 없어요.' }] : minus;
  const get = b - list.reduce((a, m) => a + m.sum, 0);
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '아직 안 받음', zero: '받을 돈이 없음' }} show={{ loading: <Loading what="보험금" title="보험금 내역" />, offline: null, error: <LoadError what="보험금을" heading="보험금 내역" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">{demo.is('wait') ? '받을 돈' : '받은 돈'}</p><h3 className="ci-left">{won(get)}</h3><p>{zero ? list[0].why : demo.is('wait') ? '12월 28일에 별빛은행 끝자리 3307로 보내요.' : '12월 28일, 별빛은행 끝자리 3307'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 내역이에요." />}
        <dl className="tr-sum"><div><dt>병원에 낸 돈</dt><dd>{won(b)}</dd></div>{list.map((m) => { const on = open.includes(m.id); return <div key={m.id}><dt>{m.name}{!thumb && <button className="wc-btn is-text" aria-expanded={on} aria-controls={`${id}${m.id}`} aria-label={`${m.name} 까닭`} onClick={() => setOpen(on ? open.filter((x) => x !== m.id) : [...open, m.id])}>까닭</button>}</dt><dd><span className="wc-visually-hidden">빼기 </span><span aria-hidden="true">−</span>{won(m.sum)}</dd>{on && <dd className="tr-why" id={`${id}${m.id}`}><p>{m.why}</p><blockquote className="tw-quote">{m.line}</blockquote></dd>}</div>; })}<div data-total=""><dt>{demo.is('wait') ? '받을 돈' : '받은 돈'}</dt><dd>{won(get)}</dd></div></dl>
        {!thumb && <><button className="wc-btn is-outline tw-start" onClick={() => setSay('이 내역을 붙여 보험사에 묻는 글을 써요. (예시)')}>셈이 이상해요, 물어보기</button><p className="wc-muted">실손의료보험에서 받은 돈이에요. 다른 보험에서도 받을 것이 있는지 따로 보세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 겹치는 보장 ── */

export type Overlap = { id: string; name: string; from: string[]; shared: boolean; text: string };
const OVERLAPS: Overlap[] = [
  { id: 'care', name: '병원에 낸 돈', from: ['실손의료보험', '회사 단체보험'], shared: true, text: '병원에 10만원을 냈다면 둘이 나눠서 모두 10만원 안에서 줘요. 두 번 받지 않아요.' },
  { id: 'bone', name: '뼈가 부러졌을 때', from: ['어린이보험', '운전자보험'], shared: false, text: '정한 돈을 주는 보장이라 둘에서 따로 받아요.' },
];

/** 나눠 받는 것과 따로 받는 것을 가르고 셈으로 보인다. 끊으라고 하지 않는다. */
export function CoverageOverlap({ thumb = false, overlaps = OVERLAPS }: P & { overlaps?: Overlap[] } = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const shared = overlaps.filter((o) => o.shared).length;
  const none = demo.is('none');
  return (
    <States demo={demo} thumb={thumb} more={{ none: '겹치지 않음' }} show={{ loading: <Loading what="보장" title="겹치는 보장" />, offline: null, error: <LoadError what="보장을" heading="겹치는 보장" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={none ? '겹치는 보장이 없어요' : `나눠 받는 보장이 ${shared}개 있어요`} sub={none ? '등록한 보험 안에서만 살폈어요' : '둘에 들어도 낸 돈보다 많이 받지 않아요'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오늘 오전 9시에 받은 보험으로 봐요." />}
        {!none && <ul className="ai-list op-stock">{overlaps.map((o) => { const on = open === o.id; return <li key={o.id}><span className="ai-grow"><b>{o.name}</b><small>{o.from.join(' + ')}</small></span><Mark state={o.shared ? 'warn' : 'ok'} icon={o.shared ? 'call_split' : 'check'}>{o.shared ? '나눠 받아요' : '따로 받아요'}</Mark>{!thumb && <button className="wc-btn is-text" aria-expanded={on} aria-controls={`${id}${o.id}`} aria-label={`${o.name} 셈 보기`} onClick={() => setOpen(on ? '' : o.id)}>셈 보기</button>}{on && <div className="op-wide tr-more" id={`${id}${o.id}`}><p>{o.text}</p>{o.shared && <dl className="tr-sum"><div><dt>실손의료보험이 줄 돈</dt><dd>50,000원</dd></div><div><dt>회사 단체보험이 줄 돈</dt><dd>50,000원</dd></div><div data-total=""><dt>모두</dt><dd>100,000원</dd></div></dl>}</div>}</li>; })}</ul>}
        {!thumb && !none && <><div className="ai-box"><h4>바꾸기 전에</h4><ul className="tw-rules"><li>회사를 그만두면 단체보험은 끝나요.</li><li>멈추면 보장이 줄거나, 다시 살릴 때 조건이 달라질 수 있어요.</li><li>무엇이 달라지는지 두 보험사에 먼저 물어보세요.</li></ul></div><button className="wc-btn is-outline tw-start" onClick={async () => setSay(await copyText('실손보험이 두 개예요. 하나를 멈추면 보장이 어떻게 달라지고, 다시 살릴 수 있나요?') ? '물어볼 말을 복사했어요.' : '복사하지 못했어요.')}><Icon name="content_copy" size={18} />물어볼 말 복사</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 보험 갱신 ── */

export type Renewal = { name: string; day: string; before: number; after: number; changes: { name: string; was: string; now: string; way: 'less' | 'more' | 'same' }[]; why: string };
const RENEWAL: Renewal = { name: '실손의료보험', day: '2027-03-02', before: 32400, after: 38900, why: '나이가 한 살 늘었고, 이 상품에 든 사람들이 받은 돈이 늘었어요.', changes: [
  { name: '도수치료', was: '한 해 50번까지', now: '한 해 30번까지', way: 'less' }, { name: '입원했을 때', was: '낸 돈의 80%', now: '낸 돈의 80%', way: 'same' }] };
const WAY: Record<'less' | 'more' | 'same', ['warn' | 'ok' | undefined, IconName, string]> = { less: ['warn', 'arrow_downward', '줄어요'], more: ['ok', 'arrow_upward', '늘어요'], same: [undefined, 'remove', '그대로예요'] };

/** 줄어드는 보장을 값보다 먼저 쓰고, 아무것도 안 하면 어떻게 되는지 쓴다. */
export function PolicyRenewal({ thumb = false, renewal: r = RENEWAL, today = TODAY }: P & { renewal?: Renewal; today?: string } = {}) {
  const demo = useDemoState();
  const [asking, setAsking] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const left = demo.is('today') ? 0 : daysTo(today, r.day);
  const up = r.after - r.before;
  const less = r.changes.filter((c) => c.way === 'less').length;
  const list = [...r.changes].sort((a, b) => Number(b.way === 'less') - Number(a.way === 'less'));
  const ended = demo.is('ended');
  return (
    <States demo={demo} thumb={thumb} more={{ today: '오늘까지', ended: '갱신하는 날이 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{ended ? '보험이 끝났어요' : send.done ? '이어 가기로 했어요 (예시)' : `${r.name}이 바뀌어요`}</h3><p className="wc-muted">{ended ? `${dayText(r.day)}에 끝났어요. 다시 들 수 있는지는 보험사에 물어보세요.` : send.done ? `${dayText(r.day)}부터 달마다 ${won(r.after)}이에요.` : left ? `${dayText(r.day)}에 갱신해요 · ${left}일 남음` : '오늘까지 정해요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="읽을 수는 있어요. 정한 것은 이어진 뒤에 보낼 수 있어요." />}
        {send.failed && <Notice title="보내지 못했어요" text="아직 이어 가기로 한 것이 아니에요. 다시 눌러 주세요." />}
        {!ended && <><div>{less > 0 && <h4>줄어드는 보장 {less}개</h4>}<ul className="ai-list op-stock">{list.slice(0, thumb ? 1 : undefined).map((c) => { const [st, icon, word] = WAY[c.way]; return <li key={c.name}><span className="ai-grow"><b>{c.name}</b><small>{c.way === 'same' ? c.now : `${c.was}에서 ${josa(c.now, '으로/로')}`}</small></span><Mark state={st} icon={icon}>{word}</Mark></li>; })}</ul></div>
          <dl className="tr-sum"><div><dt>지금 내는 돈</dt><dd>{won(r.before)}</dd></div><div><dt>바뀐 뒤</dt><dd>{won(r.after)}</dd></div><div data-total=""><dt>달마다 {up >= 0 ? '더 내는 돈' : '덜 내는 돈'}</dt><dd>{won(Math.abs(up))} ({Math.round(Math.abs(up) / r.before * 100)}%)</dd></div></dl></>}
        {!thumb && !ended && !send.done && <><div className="ai-box"><h4>왜 바뀌나요?</h4><p>{r.why}</p><h4>아무것도 안 하면</h4><p>{dayText(r.day, true)}에 바뀐 값으로 저절로 이어져요. 그만두려면 그 전에 알려야 해요.</p></div>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) setAsking(true); }}>{send.busy ? '보내는 중' : '이어 가기'}</button><button className="wc-btn is-outline" onClick={() => setSay('일주일 전에 다시 알려 드려요. (예시)')}>나중에 정하기</button><button className="wc-btn is-text" onClick={() => setSay('보험사에 전화를 걸어요. (예시)')}>물어보기</button></div></>}
        {ended && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => setSay('보험사에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />보험사에 묻기</button>}
        {asking && <Ask title="바뀐 조건으로 이어 갈까요?" yes="이어 가기" no="더 생각하기" onNo={() => setAsking(false)} onYes={() => { setAsking(false); send.go(); }}><p>달마다 {won(r.after)}을 내고, {josa(list[0].name, '은/는')} {josa(list[0].now, '이/가')} 돼요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

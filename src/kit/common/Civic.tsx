import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { Count } from './Stock';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';

/*
 * 민원·공공 서비스 8종.
 * 기관·제도·금액·재난은 모두 지어낸 예시다. 실제로 신청하거나 돈을 내거나 서류를 떼지 않는다.
 * 실제 앱에서는 기관이 준 글과 기준을 그대로 쓰고, 받을 수 있는지는 기관이 정한다.
 * 자료는 props 로 바꿔 넣을 수 있고, 넣지 않으면 아래 예시가 보인다.
 */
type P = { thumb?: boolean };

/* ── 민원 찾기 ── */

export type CivicService = { id: string; name: string; plain: string; when: string; words: string[]; time: string; cost: string; online: boolean };
const SERVICES: CivicService[] = [
  { id: 'move', name: '전입신고', plain: '이사한 주소를 알려요', when: '이사했어요', words: ['이사', '주소', '전입'], time: '10분', cost: '무료', online: true },
  { id: 'car', name: '자동차 주소 바꾸기', plain: '차에 적힌 주소를 고쳐요', when: '이사했어요', words: ['이사', '차', '자동차', '주소'], time: '5분', cost: '무료', online: true },
  { id: 'baby', name: '출생신고', plain: '태어난 아이를 알려요', when: '아이가 태어났어요', words: ['아이', '아기', '출생', '태어'], time: '20분', cost: '무료', online: true },
  { id: 'care', name: '아이 돌봄 지원', plain: '아이를 돌보는 데 드는 돈을 도와줘요', when: '아이가 태어났어요', words: ['아이', '돌봄', '어린이집'], time: '15분', cost: '무료', online: true },
  { id: 'id', name: '신분증 다시 만들기', plain: '잃어버리거나 망가졌을 때 새로 받아요', when: '잃어버렸어요', words: ['신분증', '잃어', '분실'], time: '20분, 받기까지 3주', cost: '5,000원', online: false },
];

/** 제도 이름을 몰라도 겪은 일로 찾는다. 걸리는 시간과 돈, 가야 하는지를 먼저 쓴다. */
export function ServiceFinder({ thumb = false, services = SERVICES, onOpen }: P & { services?: CivicService[]; onOpen?: (id: string) => void } = {}) {
  const demo = useDemoState();
  const [q, setQ] = useState('');
  const [when, setWhen] = useState(thumb ? services[0].when : '');
  const [say, setSay] = useState('');
  const id = useId();
  const whens = [...new Set(services.map((s) => s.when))];
  const key = q.trim();
  const hit = (s: CivicService) => !key || [s.name, s.plain, ...s.words].some((w) => w.includes(key) || key.includes(w));
  const list = services.filter((s) => (!when || s.when === when) && hit(s));
  const away = services.filter(hit).length;
  const cut = demo.is('offline');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="민원" title="무엇을 도와드릴까요?" />, offline: null, error: <LoadError what="민원을" heading="무엇을 도와드릴까요?" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="무엇을 도와드릴까요?" sub="제도 이름을 몰라도 돼요. 겪은 일을 써 보세요." />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="안내는 읽을 수 있어요. 신청은 이어지면 할 수 있어요." />}
        {!thumb && <div className="ai-field"><label htmlFor={id}>찾는 일</label><input id={id} type="search" className="wc-input" value={q} placeholder="예: 이사, 신분증을 잃어버렸어요" onChange={(e) => setQ(e.target.value)} /></div>}
        <div className="ai-ways" role="group" aria-label="겪은 일로 찾기">{whens.map((w) => <button key={w} className="ai-chip" aria-pressed={when === w} onClick={() => setWhen(when === w ? '' : w)}>{w}</button>)}</div>
        <span className={thumb ? 'wc-visually-hidden' : 'wc-muted'} role="status">{key || when ? `${list.length}가지가 있어요` : ''}</span>
        {list.length === 0 ? (when && away > 0 ? <Message icon="search_off" title={`"${when}" 안에는 없어요`} text={`다른 일에서 "${key}"에 맞는 민원을 ${away}가지 찾았어요.`} action={`${away}가지 보기`} onAction={() => setWhen('')} /> : <><Message icon="search_off" title={`"${key}"에 맞는 민원이 없어요`} text="다른 말로 써 보거나 상담 전화로 물어보세요. 000-0000, 평일 오전 9시부터 오후 6시까지 받아요. (예시 번호)" action="모두 보기" onAction={() => { setQ(''); setWhen(''); }} /><button className="wc-btn is-outline tw-start" onClick={() => setSay('상담 전화를 걸어요. (예시)')}><Icon name="call" size={18} />전화로 물어보기</button></>) : <ul className="tw-cards">{list.slice(0, thumb ? 2 : undefined).map((s) => <li key={s.id}><article className="ai-answer" aria-labelledby={`${id}${s.id}`}>
          <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${s.id}`} className="cr-name">{s.name}</h4><p>{s.plain}</p><small>{s.time} · {s.cost}</small></div><Mark state={s.online ? 'ok' : undefined} icon={s.online ? 'computer' : 'location_on'}>{s.online ? '집에서 돼요' : '가야 해요'}</Mark></div>
          {!thumb && <button className="wc-btn is-outline tw-start" disabled={cut && s.online} aria-label={`${s.name} ${s.online ? '시작하기' : '갈 곳 보기'}`} onClick={() => { setSay(`${s.name} ${s.online ? '신청을' : '갈 곳을'} 열어요. (예시)`); onOpen?.(s.id); }}>{s.online ? '시작하기' : '갈 곳 보기'}</button>}
        </article></li>)}</ul>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 받을 수 있는지 보기 ── */

export type Rule = { id: string; ask: string; why: string; options: { label: string; fit: 'yes' | 'no' | 'maybe'; note: string }[] };
const RULES: Rule[] = [
  { id: 'age', ask: '아이가 몇 살인가요?', why: '여덟 살보다 어린 아이가 있는 집을 도와요', options: [{ label: '여덟 살보다 어려요', fit: 'yes', note: '나이가 맞아요' }, { label: '여덟 살이거나 더 많아요', fit: 'no', note: '여덟 살보다 어린 아이만 돼요' }] },
  { id: 'live', ask: '별빛시에 살고 있나요?', why: '별빛시에 주소가 있어야 해요', options: [{ label: '네', fit: 'yes', note: '주소가 맞아요' }, { label: '곧 이사 와요', fit: 'maybe', note: '이사한 뒤 전입신고를 하면 돼요' }, { label: '아니요', fit: 'no', note: '지금 사는 곳의 제도를 찾아 드릴게요' }] },
  { id: 'use', ask: '다른 돌봄 지원을 받고 있나요?', why: '두 가지를 함께 받을 수 없어요', options: [{ label: '아니요', fit: 'yes', note: '겹치지 않아요' }, { label: '네', fit: 'maybe', note: '지금 받는 것을 그만두면 바꿀 수 있어요' }, { label: '잘 모르겠어요', fit: 'maybe', note: '신청할 때 기관이 확인해요' }] },
];
const FIT: Record<string, ['ok' | 'warn' | 'bad', IconName]> = { yes: ['ok', 'check'], maybe: ['warn', 'help'], no: ['bad', 'close'] };

/** 묻는 까닭을 함께 쓴다. 정해진 것처럼 말하지 않고 까닭을 하나씩 보인다. */
export function EligibilityCheck({ thumb = false, rules = RULES, name = '아이 돌봄 지원', money = 100000, onDone }: P & { /** 제도 이름 */ name?: string; /** 한 달에 받는 돈(원) */ money?: number; rules?: Rule[]; onDone?: (fit: 'yes' | 'maybe' | 'no') => void } = {}) {
  const demo = useDemoState();
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, number>>({});
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const go = (n: number) => { setStep(n); setSay(''); setTimeout(() => title.current?.focus()); };
  const got = rules.map((r) => r.options[ans[r.id]]);
  const fit = got.some((o) => o?.fit === 'no') ? 'no' : got.some((o) => o?.fit === 'maybe') ? 'maybe' : 'yes';
  const rule = rules[step];
  const end = step >= rules.length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="물음" title={name} />, error: <LoadError what="물음을" heading={name} retry={demo.back} /> }}>
      <div className="wc ai">
        {!end ? <>
          <div><p className="wc-muted">{name} · {rules.length}개 가운데 {step + 1}번째</p><h3 ref={title} tabIndex={-1} id={`${id}h`}>{rule.ask}</h3><p className="wc-muted">묻는 까닭: {rule.why}</p></div>
          <fieldset className="sv-picks" aria-labelledby={`${id}h`}>{rule.options.map((o, i) => <Pick key={o.label} name={`${id}${rule.id}`} on={ans[rule.id] === i} onPick={() => setAns({ ...ans, [rule.id]: i })} title={o.label} />)}</fieldset>
          {!thumb && <div className="wc-row">{step > 0 && <button className="wc-btn is-outline" onClick={() => go(step - 1)}>이전</button>}<button className="wc-btn is-filled" disabled={ans[rule.id] === undefined} onClick={() => { go(step + 1); if (step === rules.length - 1) onDone?.(fit); }}>{step === rules.length - 1 ? '결과 보기' : '다음'}</button></div>}
          <p className="wc-muted">이름은 묻지 않아요. 답은 창을 닫으면 지워져요.</p>
        </> : <>
          <div><p className="wc-muted">{name} · 어림한 결과예요</p><h3 ref={title} tabIndex={-1}>{fit === 'yes' ? '받을 수 있을 것 같아요' : fit === 'maybe' ? '확인할 것이 있어요' : '이번에는 어려울 것 같아요'}</h3></div>
          {fit !== 'no' && <section className="ai-box"><p><b>한 달에 {won(money)}쯤 받아요</b><small>정확한 돈과 받을 수 있는지는 기관이 서류를 보고 정해요. 보통 2주 걸려요.</small></p></section>}
          <ul className="ai-list">{rules.map((r, i) => <li key={r.id}><span className="ai-grow"><b>{got[i]?.note}</b><small>{r.ask} {got[i]?.label}</small></span><Mark state={FIT[got[i]?.fit ?? 'maybe'][0]} icon={FIT[got[i]?.fit ?? 'maybe'][1]}>{got[i]?.fit === 'yes' ? '맞아요' : got[i]?.fit === 'no' ? '안 맞아요' : '확인해요'}</Mark><button className="wc-btn is-text" aria-label={`${r.ask} 답 고치기`} onClick={() => go(i)}>고치기</button></li>)}</ul>
          <div className="wc-row">{fit !== 'no' ? <button className="wc-btn is-filled" onClick={() => setSay('신청을 열어요. (예시)')}>신청하러 가기</button> : <button className="wc-btn is-filled" onClick={() => setSay('비슷한 제도 2가지를 열어요. (예시)')}>비슷한 도움 찾기</button>}<button className="wc-btn is-outline" onClick={() => setSay('상담 전화를 걸어요. (예시)')}><Icon name="call" size={18} />물어보기</button><button className="wc-btn is-text" onClick={() => { setAns({}); go(0); }}>처음부터</button></div>
          {fit === 'no' && <p className="wc-muted">결과가 달라도 신청할 수 있어요. 마지막 판단은 기관이 해요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 낼 서류 챙기기 ── */

export type Doc = { id: string; name: string; plain: string; /** auto 는 동의하면 기관이 대신 본다. */ by: 'auto' | 'me'; where?: string; only?: 'rent' };
const DOCS: Doc[] = [
  { id: 'home', name: '주민등록등본', plain: '함께 사는 사람을 확인해요', by: 'auto' },
  { id: 'tax', name: '소득을 증명하는 서류', plain: '지난해 번 돈을 확인해요', by: 'auto' },
  { id: 'rent', name: '집을 빌린 계약서', plain: '이름과 주소가 보이는 쪽만 있으면 돼요', by: 'me', where: '집에 있는 계약서를 찍어도 돼요', only: 'rent' },
  { id: 'bank', name: '통장 앞면', plain: '돈을 받을 통장이에요', by: 'me', where: '은행 앱에서 그림으로 저장할 수 있어요' },
];

/** 기관이 이미 가진 서류는 다시 내라고 하지 않는다. 내야 할 것만 센다. */
export function DocumentChecklist({ thumb = false, docs = DOCS, onSubmit }: P & { docs?: Doc[]; onSubmit?: (ids: string[]) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [rent, setRent] = useState(true);
  const [agree, setAgree] = useState(true);
  const [put, setPut] = useState<Record<string, 'busy' | 'dim' | 'ok'>>({});
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const need = docs.filter((d) => d.only !== 'rent' || rent);
  const auto = (d: Doc) => d.by === 'auto' && agree;
  const mine = need.filter((d) => !auto(d));
  const left = mine.filter((d) => put[d.id] !== 'ok').length;
  /** 예시: 처음 찍은 것은 흐려서 한 번 다시 찍게 한다. */
  const add = (d: Doc) => { setSay(`${josa(d.name, '을/를')} 확인하는 중이에요.`); setPut({ ...put, [d.id]: 'busy' }); later(800, () => { const dim = !tried; setTried(true); setPut((p) => ({ ...p, [d.id]: dim ? 'dim' : 'ok' })); setSay(dim ? '' : `${josa(d.name, '을/를')} 넣었어요. (예시)`); }); };
  const submit = () => { setSent(true); setSay(''); onSubmit?.(mine.map((d) => d.id)); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="서류 목록" title="낼 서류" />, error: <LoadError what="서류 목록을" heading="낼 서류" retry={demo.back} />, offline: null, failed: null }}>
      {sent ? <div className="wc ai"><h3 ref={title} tabIndex={-1}>서류를 냈어요</h3><p>모자란 것이 있으면 12월 30일까지 알려 드려요. 그동안 다시 낼 필요는 없어요.</p><button className="wc-btn is-outline" onClick={() => { setSent(false); setPut({}); setTried(false); }}>처음부터 보기</button></div> : <div className="wc ai">
        <AiHead title="낼 서류" sub={left ? `${left}개만 더 넣으면 돼요 · 1월 8일까지` : '모두 챙겼어요 · 1월 8일까지'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="찍은 서류는 이 기기에만 있어요. 이어지면 낼 수 있어요." />}
        {demo.is('failed') && <Notice title="서류를 내지 못했어요" text="넣은 서류는 그대로 있어요." action="다시 내기" onAction={() => { demo.back(); if (left) setSay(`${left}개를 더 넣은 뒤에 낼 수 있어요.`); else submit(); }} />}
        {!thumb && <fieldset className="tw-tags ai-ways"><legend>지금 사는 집은</legend>{([['빌린 집이에요', true], ['내 집이에요', false]] as const).map(([w, v]) => <label key={w} className="ai-chip" data-on={rent === v || undefined}><input type="radio" name={`${id}r`} checked={rent === v} onChange={() => { setRent(v); setSay(v ? '계약서가 필요해요.' : '계약서는 안 내도 돼요.'); }} />{w}</label>)}</fieldset>}
        <ul className="tw-cards">{need.slice(0, thumb ? 2 : undefined).map((d) => { const s = put[d.id]; return <li key={d.id}><article className="ai-answer" aria-labelledby={`${id}${d.id}`}>
          <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${d.id}`} className="cr-name">{d.name}</h4><small>{d.plain}</small></div><Mark state={auto(d) || s === 'ok' ? 'ok' : s === 'dim' ? 'warn' : undefined} icon={auto(d) || s === 'ok' ? 'check' : s === 'dim' ? 'priority_high' : 'upload_file'}>{auto(d) ? '안 내도 돼요' : s === 'ok' ? '넣었어요' : s === 'dim' ? '흐려요' : '내야 해요'}</Mark></div>
          {auto(d) ? <p className="wc-muted">기관이 직접 확인해요</p> : !thumb && <>{s === 'dim' && <p className="ai-warn" role="alert"><Icon name="photo_camera" size={18} />글자가 흐려서 읽을 수 없어요. 밝은 곳에서 다시 찍어 주세요.</p>}{s !== 'ok' ? <>{d.where && <p className="wc-muted">{d.where}</p>}<div className="wc-row"><button className="wc-btn is-outline" aria-label={`${d.name} ${s === 'busy' ? '확인하는 중' : s === 'dim' ? '다시 넣기' : '사진이나 파일 넣기'}`} disabled={s === 'busy'} onClick={() => add(d)}>{s === 'busy' ? '확인하는 중' : s === 'dim' ? '다시 넣기' : '사진이나 파일 넣기'}</button></div></> : <button className="wc-btn is-text tw-start" aria-label={`${d.name} 빼기`} onClick={() => { const rest = { ...put }; delete rest[d.id]; setPut(rest); setSay(`${josa(d.name, '을/를')} 뺐어요.`); }}>빼기</button>}</>}
        </article></li>; })}</ul>
        {!thumb && <><label className="wc-row st-switch"><input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setSay(e.target.checked ? '기관이 직접 확인해요.' : '두 서류를 직접 내야 해요.'); }} /><span className="ai-grow">기관이 내 서류를 직접 확인해도 돼요<small>이번 신청에만 쓰고, 마치면 지워요. 동의하지 않아도 신청할 수 있어요.</small></span></label>
          <button className="wc-btn is-filled" disabled={left > 0 || demo.is('offline')} onClick={submit}>{left ? `${left}개를 더 넣어 주세요` : '서류 내기'}</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>}
    </States>
  );
}

/* ── 신청 진행 보기 ── */

export type CaseStep = { name: string; note: string; state: 'done' | 'now' | 'next'; /** 늦어지면 바뀌는 때 */ late?: string };
const CASE: CaseStep[] = [{ name: '신청을 받았어요', note: '12월 14일 · 받은 번호 2026-0412', state: 'done' }, { name: '서류를 보고 있어요', note: '돌봄지원과 · 12월 16일부터', state: 'now' }, { name: '정하기', note: '1월 6일쯤', state: 'next', late: '1월 13일' }, { name: '첫 돈이 들어와요', note: '정한 다음 달 25일', state: 'next' }];

/** 내가 할 일이 있으면 맨 위에 마감과 함께 둔다. 늦어지면 까닭과 새 날을 쓴다. */
export function ApplicationStatus({ thumb = false, steps = CASE, name = '아이 돌봄 지원', since = '12월 14일', no = '2026-0412', office = '돌봄지원과', onAnswer }: P & { /** 신청한 것 */ name?: string; /** 신청한 날 */ since?: string; /** 받은 번호 */ no?: string; /** 담당하는 곳 */ office?: string; steps?: CaseStep[]; onAnswer?: () => void } = {}) {
  const demo = useDemoState();
  const [ask, setAsk] = useState(true);
  const [late, setLate] = useState(false);
  const [open, setOpen] = useState(false);
  const [quit, setQuit] = useState<'' | 'ask' | 'yes'>('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const head = quit === 'yes' ? '신청을 거뒀어요' : ask ? '하나만 더 알려 주세요' : '서류를 보고 있어요';
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="진행" title={name} />, empty: <Message heading="내 신청" icon="description" title="신청한 것이 없어요" text="신청하면 어디까지 왔는지 여기에서 보여요." action="민원 찾기" onAction={demo.back} />, error: <LoadError what="진행을" heading={name} retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">{name} · {since}에 신청</p><h3 ref={title} tabIndex={-1}>{head}</h3></div>
        {quit === 'yes' ? <><p>12월 23일에 거뒀어요. 낸 서류는 30일 뒤에 지워요. 언제든 다시 신청할 수 있어요.</p><button className="wc-btn is-outline" onClick={() => { setQuit(''); setSay('거둔 것을 되돌렸어요.'); }}>되돌리기</button></> : <>
          {ask && <section className="ai-box cr-alert"><p><b>통장 앞면을 다시 넣어 주세요</b><small>통장 번호가 잘려서 보이지 않아요 · 12월 28일까지, 5일 남음</small></p>{!thumb && <button className="wc-btn is-filled" onClick={() => { setAsk(false); setSay('다시 넣었어요. 이어서 서류를 봐요. (예시)'); onAnswer?.(); setTimeout(() => title.current?.focus()); }}>다시 넣기</button>}<p className="wc-muted">그때까지 못 넣으면 전화해 주세요. 한 번 더 미룰 수 있어요.</p></section>}
          {late && <Notice kind="info" title={`정하는 날이 ${josa(steps.find((x) => x.late)?.late ?? '뒤', '으로/로')} 늦어졌어요`} text="신청한 사람이 많아서예요. 늦어져도 받는 돈은 줄지 않아요." />}
          <ol className="ai-steps">{steps.map((s, i) => <li key={s.name} data-state={s.state === 'now' && ask ? 'ask' : s.state} aria-current={s.state === 'now' ? 'step' : undefined}><i>{s.state === 'done' ? <Icon name="check" size={16} /> : i + 1}</i><span className="ai-grow"><b>{s.name}</b><small>{s.state === 'now' && ask ? '답을 기다리느라 잠깐 멈췄어요' : late && s.late ? `${s.late}쯤` : s.note}</small></span></li>)}</ol>
          {!thumb && <><section className="ai-box"><p><b>담당하는 곳은 {josa(office, '이에요/예요')}</b><small>평일 오전 9시~오후 6시 · 받은 번호 {no}를 말해 주세요</small></p><button className="wc-btn is-outline" onClick={() => setSay(`${office}에 전화를 걸어요. (예시)`)}><Icon name="call" size={18} />전화하기</button></section>
            <button className="wc-btn is-text" aria-expanded={open} aria-controls={`${id}d`} onClick={() => setOpen(!open)}>{open ? '낸 내용 접기' : '낸 내용 보기'}</button>
            <div id={`${id}d`} hidden={!open}><dl className="ai-facts"><dt>신청한 사람</dt><dd>김*늘</dd><dt>아이</dt><dd>1명 · 다섯 살</dd><dt>받을 통장</dt><dd>별빛은행 · 끝자리 12</dd></dl></div>
            {quit === 'ask' ? <div className="ai-box"><p><b>신청을 거둘까요?</b><small>다시 신청하면 처음부터 봐요.</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setQuit('yes'); setTimeout(() => title.current?.focus()); }}>거두기</button><button className="wc-btn is-text" onClick={() => setQuit('')}>그대로 두기</button></div></div> : <div className="wc-row"><button className="wc-btn is-text" onClick={() => setQuit('ask')}>신청 거두기</button><button className="wc-btn is-text" onClick={() => setLate(!late)}>{late ? '제때라고 치기 (예시)' : '늦어진다고 치기 (예시)'}</button></div>}</>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 증명서 떼기 ── */

export type Cert = { id: string; name: string; plain: string; price: number; /** 이름과 번호 말고 더 나오는 칸 */ rows: [string, string][] };
const CERTS: Cert[] = [{ id: 'home', name: '주민등록등본', plain: '한집에 사는 사람이 모두 나와요', price: 0, rows: [['주소', '별빛시 은하동 12'], ['함께 사는 사람', '김바다(배우자), 김별(아이)']] }, { id: 'me', name: '주민등록초본', plain: '나 한 사람만 나와요', price: 0, rows: [['주소', '별빛시 은하동 12']] }, { id: 'fam', name: '가족관계증명서', plain: '부모, 배우자, 아이가 나와요', price: 1000, rows: [['부모', '김구름, 이노을'], ['배우자', '김바다'], ['아이', '김별']] }];

/** 뒷자리는 처음부터 가린다. 무엇이 나오는지 떼기 전에 보인다. */
export function CertificateIssue({ thumb = false, certs = CERTS, onIssue }: P & { certs?: Cert[]; onIssue?: (r: { id: string; count: number; full: boolean; past: boolean }) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [pick, setPick] = useState(certs[0].id);
  const [full, setFull] = useState(false);
  const [past, setPast] = useState(false);
  const [count, setCount] = useState(1);
  const [at, setAt] = useState<'set' | 'busy' | 'done'>('set');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const c = certs.find((x) => x.id === pick)!;
  const cost = c.price * count;
  const busy = at === 'busy';
  const home = c.rows.some(([k]) => k === '주소');
  const go = () => { setAt('busy'); setSay(''); later(1000, () => { setAt('done'); onIssue?.({ id: c.id, count, full, past: past && home }); setTimeout(() => title.current?.focus()); }); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="증명서" title="증명서 떼기" />, error: <LoadError what="증명서를" heading="증명서 떼기" retry={demo.back} />, failed: null, offline: null }}>
      <div className="wc ai">
        {at === 'done' ? <section className="ai-box"><h3 ref={title} tabIndex={-1}>{josa(c.name, '을/를')} 뗐어요</h3><p>{count}통 · 3월 23일까지 쓸 수 있어요<small>받는 곳에서 문서 번호 A1B2-C3D4로 진짜인지 확인할 수 있어요 (예시)</small></p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('파일을 저장했어요. (예시)')}><Icon name="download" size={18} />파일로 받기</button><button className="wc-btn is-outline" onClick={() => setSay('프린터를 골라 주세요. (예시)')}><Icon name="print" size={18} />인쇄</button><button className="wc-btn is-text" onClick={() => { setAt('set'); setSay(''); }}>하나 더 떼기</button></div></section> : <>
          <AiHead title="증명서 떼기" sub="본인 확인을 마쳤어요 · 10분 뒤에 저절로 나가요" />
          {demo.is('failed') && <Notice title="증명서를 떼지 못했어요" text="돈은 나가지 않았어요. 잠시 뒤에 다시 해 주세요." action="다시 떼기" onAction={() => { demo.back(); go(); }} />}
          {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="가까운 무인 발급기에서도 뗄 수 있어요. 별빛역 1층에 있어요." />}
          <fieldset className="sv-picks" disabled={busy}><legend>무엇이 필요한가요?</legend>{certs.slice(0, thumb ? 2 : undefined).map((x) => <Pick key={x.id} name={id} on={pick === x.id} onPick={() => setPick(x.id)} title={x.name} note={x.plain} end={x.price ? won(x.price) : '무료'} />)}</fieldset>
          {!thumb && <><section inert={busy}><h4>넣을 것</h4><ul className="tw-checks"><li><label><input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /><span className="ai-grow"><b>주민등록번호 뒷자리</b><small>{full ? '모두 보여요. 꼭 필요한 곳에만 내세요' : '가려요. 대부분은 가려도 받아 줘요'}</small></span></label></li>{home && <li><label><input type="checkbox" checked={past} onChange={(e) => setPast(e.target.checked)} /><span className="ai-grow"><b>예전 주소</b><small>{past ? '이사한 기록이 모두 나와요' : '지금 주소만 나와요'}</small></span></label></li>}</ul></section>
            <figure className="ci-paper" aria-label="이렇게 나와요"><figcaption>{c.name}</figcaption><dl><div><dt>이름</dt><dd>김하늘</dd></div><div><dt>번호</dt><dd>{full ? '앞자리와 뒷자리 모두' : '앞자리 - *******'}</dd></div>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}{k === '주소' && past && <small>예전 주소 2곳</small>}</dd></div>)}</dl></figure>
            <div className="tw-line" inert={busy}><span className="ai-grow"><b>몇 통</b><small>한 번에 5통까지</small></span><Count label="통 수" value={count} min={1} max={5} onSet={setCount} /></div>
            <button className="wc-btn is-filled" disabled={busy || demo.is('offline')} onClick={go}>{busy ? '떼는 중' : cost ? `${won(cost)} 내고 떼기` : `${count}통 무료로 떼기`}</button></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 동네 불편 알리기 ── */

const TROUBLES: { name: string; icon: IconName; now?: boolean }[] = [{ name: '길이 파였어요', icon: 'construction' }, { name: '가로등이 꺼졌어요', icon: 'lightbulb' }, { name: '쓰레기가 쌓였어요', icon: 'delete' }, { name: '전선이 끊어졌어요', icon: 'bolt', now: true }];

/** 급한 위험은 접수하지 않고 전화로 보낸다. 같은 곳을 알린 사람이 있으면 합친다. */
export function StreetReport({ thumb = false, onSend }: P & { onSend?: (r: { what: string; where: string; text: string; photo: boolean; /** 이미 알린 곳에 함께 알렸는지 */ join?: boolean }) => void } = {}) {
  const demo = useDemoState();
  const [what, setWhat] = useState(thumb ? TROUBLES[0].name : '');
  const [where, setWhere] = useState('');
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState(false);
  const [bad, setBad] = useState('');
  const [sent, setSent] = useState<'' | 'new' | 'join' | 'keep'>('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const now = TROUBLES.find((t) => t.name === what)?.now;
  const same = what === '가로등이 꺼졌어요' && where.includes('은하공원');
  const finish = (s: 'new' | 'join' | 'keep') => { setSent(s); setSay(''); setTimeout(() => title.current?.focus()); };
  const send = (join = false) => {
    if (!where.trim()) { setBad('어디인지 써 주세요. 가까운 건물 이름이면 돼요.'); document.getElementById(`${id}w`)?.focus(); return; }
    if (demo.is('offline')) { finish('keep'); return; }
    onSend?.({ what, where: where.trim(), text, photo, join }); finish(join ? 'join' : 'new');
  };
  const reset = () => { setSent(''); setWhat(''); setWhere(''); setText(''); setPhoto(false); };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        {sent ? <section className="ai-box"><h3 ref={title} tabIndex={-1}>{sent === 'join' ? '함께 알렸어요' : sent === 'keep' ? '이 기기에 적어 두었어요' : '알려 주셔서 고마워요'}</h3><p>{sent === 'join' ? '12월 24일에 고칠 예정이에요. 다 고치면 알려 드려요.' : sent === 'keep' ? '인터넷이 이어지면 보내도 되는지 물어볼게요.' : '받은 번호는 0731이에요. 3일 안에 언제 고칠지 알려 드려요.'}</p><button className="wc-btn is-outline" onClick={reset}>하나 더 알리기</button></section> : <>
          <AiHead title="동네 불편 알리기" sub="이름을 쓰지 않아도 돼요" />
          {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 이 기기에 둘게요. 이어지면 보낼 수 있어요." />}
          {demo.is('failed') && <Notice title="보내지 못했어요" text="적은 글과 사진은 그대로 있어요." action="다시 보내기" onAction={() => { demo.back(); if (what && !now) send(); else setSay('무슨 일인지 먼저 골라 주세요.'); }} />}
          <fieldset className="ci-kinds"><legend>무슨 일인가요?</legend>{TROUBLES.map((t) => <label key={t.name} data-on={what === t.name || undefined}><input type="radio" className="wc-visually-hidden" name={id} checked={what === t.name} onChange={() => { setWhat(t.name); setBad(''); }} /><Icon name={t.icon} size={26} /><span>{t.name}</span></label>)}</fieldset>
          {now && <div className="ai-box cr-alert" role="alert"><h4>가까이 가지 말고 바로 전화하세요</h4><p>끊어진 전선에는 전기가 흐를 수 있어요. 앱으로 알리면 늦을 수 있어요.</p><button className="wc-btn is-filled" onClick={() => setSay('급한 번호로 전화를 걸어요. (예시)')}><Icon name="call" size={18} />바로 전화</button></div>}
          {!thumb && what && !now && <><div className="ai-field"><label htmlFor={`${id}w`}>어디인가요?</label><div className="tw-add"><input id={`${id}w`} className="wc-input" value={where} placeholder="예: 은하공원 북쪽 문 앞" aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setWhere(e.target.value); setBad(''); }} /><button className="wc-btn is-tonal" onClick={() => { setWhere('은하공원 북쪽 문 앞'); setBad(''); setSay('지금 있는 곳을 넣었어요. 틀리면 고쳐 주세요. (예시)'); }}><Icon name="my_location" size={18} />지금 여기</button></div><span id={`${id}e`} className="wc-error" role="alert">{bad}</span></div>
            {same && <div className="ai-box" role="status"><p><b>같은 곳을 12명이 이미 알렸어요</b><small>12월 24일에 고칠 예정이에요. 함께 알리면 다 고쳤을 때 알려 드려요.</small></p><button className="wc-btn is-filled" onClick={() => send(true)}>나도 함께 알리기</button></div>}
            <div className="ai-field"><label htmlFor={`${id}t`}>더 알려 줄 것 (안 써도 돼요)</label><textarea id={`${id}t`} className="wc-input" rows={2} value={text} placeholder="예: 비가 오면 물이 고여요" onChange={(e) => setText(e.target.value)} /></div>
            <button className="wc-btn is-outline" aria-pressed={photo} onClick={() => { setPhoto(!photo); setSay(photo ? '사진을 뺐어요.' : '사진 1장을 넣었어요. 사람 얼굴과 차 번호는 가려서 보내요. (예시)'); }}><Icon name={photo ? 'check' : 'photo_camera'} size={18} />{photo ? '사진 1장 넣음' : '사진 넣기'}</button>
            <button className={`wc-btn ${same ? 'is-outline' : 'is-filled'}`} onClick={() => send()}>{same ? '그래도 따로 알리기' : '알리기'}</button></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 고지서 ── */

/** of 는 무엇에 매긴 것인지, next 는 나눈 나머지를 낼 날, late 는 늦으면 더 내는 비율(%). */
const BILL = { name: '자동차세', half: '2026년 하반기', sum: 182000, was: 173000, due: '12월 31일', left: 8, why: '7월에 차를 바꿔서 9,000원 늘었어요', of: '12가 34*8', next: '2월 28일', late: 3 };

/** 얼마를 언제까지 내는지와 지난번과 왜 다른지를 쓴다. 늦으면 더 낼 돈을 미리 쓴다. */
export function TaxBill({ thumb = false, bill = BILL, onPay }: P & { bill?: typeof BILL; onPay?: (r: { sum: number; parts: 1 | 2 }) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [parts, setParts] = useState<1 | 2>(1);
  const [at, setAt] = useState<'see' | 'ask' | 'busy' | 'paid'>('see');
  /** 실제로 낸 돈. 뒤에 고른 것이 바뀌어도 그대로 둔다. */
  const [paid, setPaid] = useState({ sum: 0, rest: 0 });
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const more = past ? Math.round((bill.sum * bill.late) / 100) : 0;
  const whole = bill.sum + more;
  const pay = parts === 1 ? whole : Math.ceil(whole / 2);
  const focus = () => setTimeout(() => title.current?.focus());
  const go = () => { setAt('busy'); later(1000, () => { setAt('paid'); setPaid({ sum: pay, rest: whole - pay }); onPay?.({ sum: pay, parts }); focus(); }); };
  const diff = bill.sum - bill.was;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="고지서" shape="text" title="고지서" />, empty: <Message heading="고지서" icon="mark_email_read" title="낼 것이 없어요" text="새 고지서가 오면 알려 드려요." />, failed: null, error: <LoadError what="고지서를" heading="고지서" retry={demo.back} /> }}>
      <div className="wc ai">
        {at === 'paid' ? <section className="ai-box"><h3 ref={title} tabIndex={-1}>{won(paid.sum)}을 냈어요</h3><p>{paid.rest ? `남은 ${won(paid.rest)}은 ${bill.next}까지 내면 돼요.` : `${bill.half} ${josa(bill.name, '은/는')} 모두 냈어요.`}<small>예시라서 실제로 돈이 나가지 않았어요</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('영수증을 저장했어요. (예시)')}><Icon name="receipt" size={18} />영수증</button><button className="wc-btn is-text" onClick={() => { setAt('see'); setSay(''); }}>처음부터 보기</button></div></section> : <>
          <AiHead title={bill.name} sub={`별빛시 · ${bill.half} · ${bill.of}`}><Mark state={past ? 'bad' : undefined} icon={past ? 'priority_high' : 'schedule'}>{past ? '날이 지났어요' : `${bill.left}일 남았어요`}</Mark></AiHead>
          {demo.is('failed') && <Notice title="돈을 내지 못했어요" text="통장에서 돈이 나가지 않았어요. 통장에 남은 돈을 확인해 주세요." action="다시 내기" onAction={() => { demo.back(); go(); }} />}
          <section className="ai-answer"><p className="cr-big">{past ? `지금 내면 ${won(whole)}이에요` : `${bill.due}까지 ${won(whole)}`}</p><dl className="sv-sum"><div><dt>{bill.name}</dt><dd>{won(bill.sum)}</dd></div>{past && <div><dt>늦어서 더 내는 돈 {bill.late}%</dt><dd>{won(more)}</dd></div>}</dl><p className="wc-muted">지난번 {won(bill.was)}보다 {won(Math.abs(diff))} {diff >= 0 ? '많아요' : '적어요'} · {bill.why}</p>{!past && <p className="wc-muted">날이 지나면 {won(Math.round((bill.sum * bill.late) / 100))}이 더 붙어요.</p>}</section>
          {!thumb && <><fieldset className="sv-picks" disabled={at === 'busy'}><legend>어떻게 낼까요?</legend><Pick name={id} on={parts === 1} onPick={() => { setParts(1); setAt('see'); }} title="한 번에" end={won(whole)} /><Pick name={id} on={parts === 2} onPick={() => { setParts(2); setAt('see'); }} title="두 번에 나누어" note={`나머지는 ${bill.next}까지 · 더 내는 돈 없음`} end={`지금 ${won(Math.ceil(whole / 2))}`} /></fieldset>
            {at === 'ask' || at === 'busy' ? <div className="ai-box"><h4 ref={title} tabIndex={-1}>{won(pay)}을 낼까요?</h4><p>별빛은행 끝자리 12 통장에서 나가요.</p><div className="wc-row"><button className="wc-btn is-filled" disabled={at === 'busy'} onClick={go}>{at === 'busy' ? '내는 중' : `${won(pay)} 내기`}</button><button className="wc-btn is-text" disabled={at === 'busy'} onClick={() => setAt('see')}>그만두기</button></div></div> : <button className="wc-btn is-filled" onClick={() => { setAt('ask'); focus(); }}>내러 가기</button>}
            <div className="wc-row"><button className="wc-btn is-text" aria-expanded={open} aria-controls={`${id}w`} onClick={() => setOpen(!open)}>금액이 이상해요</button><button className="wc-btn is-text" disabled={at === 'busy'} onClick={() => setPast(!past)}>{past ? '날이 안 지났다고 치기 (예시)' : '날이 지났다고 치기 (예시)'}</button></div>
            <div id={`${id}w`} className="ai-box" hidden={!open}><p><b>세금과에 다시 봐 달라고 할 수 있어요</b><small>고지서를 받은 날부터 90일 안에 하면 돼요. 묻는 동안에도 늦으면 돈이 붙으니, 먼저 내고 틀렸으면 돌려받는 쪽이 안전해요.</small></p><button className="wc-btn is-outline" onClick={() => setSay('세금과에 물어보는 글을 열어요. (예시)')}>물어보기</button></div></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 재난 알림 ── */

type Warn = { title: string; now: string; todo: string[]; level: string; place: string; foot: string; route: string; ok: string; off: { title: string; text: string }; /** 자리를 채울 곳은 {}로 둔다. */ said: { road: string; stale: string; sent: string; wait: string; back: string; stop: string; again: string }; end: { mark: string; title: string; now: string; foot: string } };
const WARN: Record<'ko' | 'easy' | 'en', Warn> = {
  ko: { title: '은하천이 넘칠 수 있어요', now: '지금 높은 곳으로 가세요', todo: ['지하와 지하 주차장에서 나오세요', '물이 찬 길로 걷거나 운전하지 마세요', '혼자 사는 이웃에게 알려 주세요'], level: '위험 · 바로 움직이세요', place: '은하동, 달빛동 · 지금 있는 곳이 들어가요', foot: '별빛시 재난안전과 · 오후 2시 5분에 보냄', route: '대피소 가는 길', ok: '안전하다고 알리기', off: { title: '인터넷이 끊겼어요', text: '오후 2시 5분에 받은 알림이에요. 라디오 방송도 함께 들어 주세요. 대피소 자리는 달라졌을 수 있어요.' }, said: { road: '{}까지 물이 차지 않은 길을 열어요. (예시)', stale: '{}까지 저장해 둔 지도를 열어요. 물이 찬 길은 지금 알 수 없어요. (예시)', sent: '가족 3명에게 안전하다고 알렸어요. (예시)', wait: '아직 보내지 못했어요. 이어지면 가족 3명에게 알려요.', back: '알린 것을 거뒀어요.', stop: '보내지 않기로 했어요.', again: '이어졌어요. 가족 3명에게 안전하다고 알렸어요. (예시)' }, end: { mark: '끝났어요', title: '은하천 물이 내려갔어요', now: '집으로 돌아가도 돼요. 젖은 전기 기구는 켜지 말고 먼저 말려 주세요.', foot: '별빛시 재난안전과 · 오후 5시 20분에 보냄' } },
  easy: { title: '강물이 넘쳐요', now: '높은 곳으로 가요', todo: ['지하에서 나와요', '물이 있는 길로 가지 않아요', '옆집 사람에게 말해요'], level: '아주 위험해요', place: '내가 있는 은하동이 위험해요', foot: '별빛시가 오후 2시 5분에 보냈어요', route: '안전한 곳 가는 길', ok: '나는 괜찮아요', off: { title: '인터넷이 안 돼요', text: '오후 2시 5분에 받은 글이에요. 라디오도 들어요.' }, said: { road: '{}까지 가는 길을 보여요. (예시)', stale: '{}까지 가는 지도를 보여요. 물이 있는 길은 몰라요. (예시)', sent: '가족에게 말했어요. (예시)', wait: '아직 못 보냈어요. 인터넷이 되면 보내요.', back: '말한 것을 없앴어요.', stop: '보내지 않아요.', again: '인터넷이 돼요. 가족에게 말했어요. (예시)' }, end: { mark: '이제 끝났어요', title: '강물이 줄었어요', now: '집에 가도 돼요. 물에 젖은 전기 제품은 켜지 않아요. 먼저 말려요.', foot: '별빛시가 오후 5시 20분에 보냈어요' } },
  en: { title: 'The Eunha stream may flood', now: 'Move to higher ground now', todo: ['Leave basements and underground parking', 'Do not walk or drive through flooded roads', 'Tell neighbors who live alone'], level: 'Danger: act now', place: 'Eunha-dong and Dalbit-dong, including where you are', foot: 'Byeolbit City Safety Office, sent at 2:05 PM', route: 'Way to the shelter', ok: 'Tell others I am safe', off: { title: 'You are offline', text: 'This alert arrived at 2:05 PM. Listen to the radio as well. Room at the shelters may have changed.' }, said: { road: 'Opening a route to {} that avoids flooded roads. (example)', stale: 'Opening the saved map to {}. Flooded roads are not known right now. (example)', sent: 'We told 3 family members that you are safe. (example)', wait: 'Not sent yet. We will tell 3 family members once you are back online.', back: 'We took the message back.', stop: 'It will not be sent.', again: 'Back online. We told 3 family members that you are safe. (example)' }, end: { mark: 'It is over', title: 'The Eunha stream has gone down', now: 'You can go home. Do not turn on wet electrical devices. Let them dry first.', foot: 'Byeolbit City Safety Office, sent at 5:20 PM' } },
};
type Shelter = { name: string; far: string; note: string; open: boolean };
const SHELTERS: Record<'ko' | 'en', Shelter[]> = { ko: [{ name: '은하초등학교 체육관', far: '걸어서 7분', note: '180명 더 들어갈 수 있어요 · 휠체어로 들어갈 수 있어요', open: true }, { name: '달빛 주민센터', far: '걸어서 12분', note: '꽉 찼어요', open: false }], en: [{ name: 'Eunha Elementary School gym', far: '7 min walk', note: 'Room for 180 more, wheelchair accessible', open: true }, { name: 'Dalbit Community Center', far: '12 min walk', note: 'Full', open: false }] };

/** 할 일을 가장 크게 쓰고 보낸 곳과 때를 밝힌다. 쉬운 말과 영어로 바꿀 수 있다. */
export function DisasterAlert({ thumb = false, warn = WARN, shelters = SHELTERS, onSafe }: P & { warn?: typeof WARN; shelters?: typeof SHELTERS; onSafe?: () => void } = {}) {
  const demo = useDemoState();
  const [talk, setTalk] = useState<keyof typeof WARN>('ko');
  const [safe, setSafe] = useState(false);
  const [over, setOver] = useState(false);
  const [say, setSay] = useState('');
  const w = warn[talk];
  const lang = talk === 'en' ? 'en' : 'ko';
  const near = shelters[lang].find((x) => x.open) ?? shelters[lang][0];
  const off = demo.is('offline');
  /** 끊긴 동안 눌러서 아직 보내지 못했는지. 이미 보낸 것은 이어져도 다시 보내지 않는다. */
  const [kept, setKept] = useState(false);
  useWhenOnline(demo, () => { if (kept) { setKept(false); setSay(w.said.again); onSafe?.(); } });
  const tell = () => {
    setSafe(!safe);
    setKept(off && !safe);
    setSay(safe ? (kept ? w.said.stop : w.said.back) : off ? w.said.wait : w.said.sent);
    if (!safe && !off) onSafe?.();
  };
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="재난 알림" icon="shield" title="지금은 알림이 없어요" text="은하동에 위험한 일이 생기면 바로 알려요." />, offline: null }}>
      <div className="wc ai">
        {!thumb && <div className="ai-ways" role="group" aria-label="말 고르기">{([['ko', '한국어'], ['easy', '쉬운 말'], ['en', 'English']] as const).map(([k, n]) => <button key={k} className="ai-chip" lang={k === 'en' ? 'en' : undefined} aria-pressed={talk === k} onClick={() => { setTalk(k); setSay(''); }}>{n}</button>)}</div>}
        {off && <Notice kind="offline" title={w.off.title} text={w.off.text} />}
        <span className="wc-visually-hidden" role="status" lang={lang}>{over && `${w.end.mark}. ${w.end.title}`}</span>
        {over ? <section className="ai-answer" lang={lang}><Mark state="ok" icon="check">{w.end.mark}</Mark><h3>{w.end.title}</h3><p>{w.end.now}<small>{w.end.foot}</small></p></section> : <section className="ai-answer ci-danger" lang={lang}>
          <div role="alert"><p className="ci-danger-top"><Icon name="warning" size={32} /><span>{w.level}</span></p><h3>{w.title}</h3><p className="ci-now">{w.now}</p></div>
          <ul className="tw-rules">{w.todo.map((t) => <li key={t}>{t}</li>)}</ul>
          <p>{w.place}<small>{w.foot}</small></p>
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay((off ? w.said.stale : w.said.road).replace('{}', near.name))}><Icon name="directions_walk" size={18} />{w.route}</button><button className="wc-btn is-outline" aria-pressed={safe} onClick={tell}>{safe && <Icon name={kept ? 'schedule' : 'check'} size={18} />}{w.ok}</button></div>}
        </section>}
        {!over && <section lang={lang}><h4>{lang === 'en' ? 'Shelters near you' : '가까운 대피소'}</h4><ul className="ai-list">{shelters[lang].slice(0, thumb ? 1 : 2).map((s) => <li key={s.name}><Icon name={s.open ? 'house' : 'block'} size={22} /><span className="ai-grow"><b>{s.name}</b><small>{s.far} · {s.note}</small></span></li>)}</ul></section>}
        {!thumb && <button className="wc-btn is-text" onClick={() => { setOver(!over); setSay(''); }}>{over ? '다시 위험하다고 치기 (예시)' : '끝났다고 치기 (예시)'}</button>}
        <div lang={lang}><Say thumb={thumb}>{say}</Say></div>
      </div>
    </States>
  );
}

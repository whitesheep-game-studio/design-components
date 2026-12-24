import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Pick, Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';

/*
 * WSDS 1.13.0 병원·진료 8종.
 * 병원·사람·약·숫자는 모두 지어낸 예시다. 진료 예약이나 의료 조언을 하지 않는다.
 */
type P = { thumb?: boolean };

/* ── 병원 찾기 ── */

type Clinic = { id: string; name: string; kind: string; far: string; state: 'open' | 'soon' | 'lunch' | 'closed'; word: string; note: string; wait: string };
const CLINICS: Clinic[] = [
  { id: 'a', name: '은하 가정의학과', kind: '가정의학과', far: '걸어서 6분', state: 'open', word: '진료 중', note: '오후 6시까지 · 접수는 오후 5시 30분까지', wait: '4명 기다려요 · 3분 전에 확인' },
  { id: 'b', name: '별빛 소아청소년과', kind: '소아청소년과', far: '걸어서 9분', state: 'soon', word: '곧 접수를 마쳐요', note: '접수는 오후 2시 30분까지', wait: '기다리는 사람 수는 몰라요' },
  { id: 'c', name: '달빛 치과', kind: '치과', far: '버스로 8분', state: 'lunch', word: '점심시간', note: '오후 2시 30분에 다시 열어요', wait: '예약한 분 먼저 봐요' },
  { id: 'd', name: '새벽 가정의학과', kind: '가정의학과', far: '걸어서 14분', state: 'closed', word: '오늘은 쉬어요', note: '내일 오전 9시에 열어요', wait: '' },
];
const DOOR: Record<Clinic['state'], ['ok' | 'warn' | undefined, IconName]> = { open: ['ok', 'check'], soon: ['warn', 'schedule'], lunch: [undefined, 'schedule'], closed: [undefined, 'block'] };

/** 여는지를 때와 함께 쓴다. 별점으로 줄 세우지 않는다. */
export function ClinicFinder({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState('모든 과목');
  const [now, setNow] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const pass = (k: string, n: boolean) => CLINICS.filter((c) => (k === '모든 과목' || c.kind === k) && (!n || c.state === 'open' || c.state === 'soon'));
  const list = pass(kind, now);
  const set = (k: string, n: boolean) => { setKind(k); setNow(n); setSay(`${pass(k, n).length}곳이 있어요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="병원" title="가까운 병원" />, offline: null, error: <LoadError what="병원을" heading="가까운 병원" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="가까운 병원" sub={`은하동 · 오늘 ${demo.is('offline') ? '오후 1시 50분' : '오후 2시'} 기준`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 1시 50분에 받은 목록이에요. 가기 전에 전화해 보세요. 예약은 이어지면 할 수 있어요." />}
        {!thumb && <div className="ai-box cr-row"><Icon name="emergency" size={22} /><p className="ai-grow">숨쉬기 어렵거나 정신이 흐려지면 병원을 찾지 말고 바로 전화하세요.</p><button className="wc-btn is-outline" onClick={() => setSay('급한 번호로 전화를 걸어요. (예시)')}>급할 때 전화</button></div>}
        <div className="ai-ways" role="group" aria-label="거르기">{!thumb && ['모든 과목', '가정의학과', '소아청소년과', '치과'].map((k) => <button key={k} className="ai-chip" aria-pressed={kind === k} onClick={() => set(k, now)}>{k}</button>)}<button className="ai-chip" aria-pressed={now} onClick={() => set(kind, !now)}><Icon name={now ? 'check' : 'schedule'} size={18} />지금 갈 수 있는 곳만</button></div>
        {list.length === 0 ? <Message icon="local_hospital" title={`지금 갈 수 있는 ${josa(kind, '이/가')} 없어요`} text="가장 먼저 여는 곳은 오후 2시 30분이에요." action="닫힌 곳도 보기" onAction={() => set(kind, false)} /> : <ul className="tw-cards">{list.slice(0, thumb ? 2 : 4).map((c) => <li key={c.id}><article className="ai-answer" aria-labelledby={`${id}${c.id} ${id}${c.id}s ${id}${c.id}f`}>
          <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${c.id}`} className="cr-name">{c.name}</h4><small>{c.kind} · <span id={`${id}${c.id}f`}>{c.far}</span></small></div><span id={`${id}${c.id}s`}><Mark state={DOOR[c.state][0]} icon={DOOR[c.state][1]}>{c.word}</Mark></span></div>
          <p>{c.note}{c.wait && <small>{c.wait}</small>}</p>
          {!thumb && <div className="wc-row"><button className="wc-btn is-outline" aria-label={`${c.name}에 전화`} onClick={() => setSay(`${c.name}에 전화를 걸어요. (예시)`)}><Icon name="call" size={18} />전화</button><button className="wc-btn is-text" aria-label={`${c.name} 예약`} disabled={demo.is('offline')} onClick={() => setSay(`${c.name} 예약을 열어요. (예시)`)}>예약</button></div>}
        </article></li>)}</ul>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 의사와 때 고르기 ── */

const DOCTORS = [
  { id: 'any', name: '아무나 괜찮아요', note: '가장 이른 때 · 오늘 오후 3시', times: ['오늘 오후 3시', '오늘 오후 4시 30분', '내일 오전 10시', '내일 오전 11시'] },
  { id: 'kim', name: '김하늘 의사', note: '무릎과 어깨 · 가장 이른 때 내일 오전 10시', times: ['내일 오전 10시', '내일 오전 11시'] },
  { id: 'lee', name: '이바다 의사', note: '감기와 배앓이 · 가장 이른 때 오늘 오후 3시', times: ['오늘 오후 3시', '오늘 오후 4시 30분'] },
  { id: 'park', name: '박구름 의사', note: '쉬는 중 · 12월 28일에 돌아와요', times: [] as string[] },
  { id: 'han', name: '한노을 의사', note: '이번 주는 자리가 다 찼어요 · 12월 29일부터 있어요', times: [] as string[] },
];

/** 의사를 바꾸면 고른 때가 그대로 되는지 본다. 안 되면 풀고 알린다. */
export function DoctorPicker({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [who, setWho] = useState('any');
  const [at, setAt] = useState('');
  const [taken, setTaken] = useState(false);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const doc = DOCTORS.find((d) => d.id === who)!;
  const pick = (d: (typeof DOCTORS)[number]) => {
    setWho(d.id);
    if (at && !d.times.includes(at)) { setAt(''); setSay(`${josa(d.name, '은/는')} ${at}에 볼 수 없어요. 때를 다시 골라 주세요.`); } else setSay('');
  };
  const go = () => {
    if (at === '내일 오전 11시' && !taken) { setTaken(true); setAt(''); setSay('방금 다른 분이 내일 오전 11시를 잡았어요. 가까운 때는 내일 오전 10시예요.'); return; }
    setDone(true); setTimeout(() => title.current?.focus());
  };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="진료 때" title="진료 예약" />, error: <LoadError what="진료 때를" heading="진료 예약" retry={demo.back} />, failed: null }}>
      <div className="wc ai">
        {done ? <section className="ai-box"><h3 ref={title} tabIndex={-1}>{at}에 만나요</h3><p>은하 가정의학과 · {who === 'any' ? '그때 보는 의사' : doc.name}<small>10분 먼저 와 주세요. 처음이면 신분증이 필요해요.</small></p><button className="wc-btn is-outline" onClick={() => setDone(false)}>바꾸기</button></section> : <>
          <AiHead title="진료 예약" sub="은하 가정의학과" />
          {demo.is('failed') && <Notice title="예약하지 못했어요" text="고른 의사와 때는 그대로 있어요." action="다시 해 보기" onAction={() => { demo.back(); if (at) go(); else setSay('때를 골라 주세요.'); }} />}
          <fieldset className="sv-picks"><legend>누구에게</legend>{DOCTORS.slice(0, thumb ? 2 : 5).map((d) => <Pick key={d.id} name={`${id}w`} on={who === d.id} off={!d.times.length} onPick={() => pick(d)} title={d.name} note={d.note} />)}</fieldset>
          <fieldset className="tw-tags ai-ways"><legend><b>언제</b></legend>{['오늘 오후 3시', '오늘 오후 4시 30분', '내일 오전 10시', '내일 오전 11시'].map((t) => { const off = !doc.times.includes(t) || (taken && t === '내일 오전 11시'); return <label key={t} className="ai-chip cr-time" data-on={at === t || undefined} data-off={off || undefined}><input type="radio" className="wc-visually-hidden" name={`${id}t`} disabled={off} checked={at === t} onChange={() => { setAt(t); setSay(''); }} />{at === t && <Icon name="check" size={18} />}{t}{off && <small>안 돼요</small>}</label>; })}</fieldset>
          {!at && <p id={`${id}n`}>때를 고르면 예약할 수 있어요.</p>}
          <button className="wc-btn is-filled is-wide" disabled={!at} aria-describedby={at ? undefined : `${id}n`} onClick={go}>{at ? `${at}, ${who === 'any' ? '아무나' : doc.name}로 예약` : '예약'}</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 증상 미리 적기 ── */

const PAIN = ['안 아파요', '조금 거슬려요', '조금 거슬려요', '참을 만해요', '참을 만해요', '일을 멈출 만큼', '일을 멈출 만큼', '잠을 못 잘 만큼', '잠을 못 잘 만큼', '견디기 어려워요', '견디기 어려워요'];
const URGENT = ['숨쉬기 어려워요', '가슴이 조여요', '말이 어눌해졌어요'];

/** 병 이름을 짐작하지 않는다. 급한 증상을 고르면 할 일을 먼저 보인다. */
export function SymptomIntake({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [step, setStep] = useState(0);
  const [where, setWhere] = useState<string[]>(thumb ? ['목'] : []);
  const [since, setSince] = useState('');
  const [pain, setPain] = useState<number | null>(null);
  const [with_, setWith] = useState<string[]>([]);
  const [drug, setDrug] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const alarm = useRef<HTMLHeadingElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const send = () => { setBusy(true); setSay('보내는 중이에요.'); later(700, () => { setBusy(false); setSay(''); setSent(true); setTimeout(() => title.current?.focus()); }); };
  const go = (n: number) => { setStep(n); setSay(''); setTimeout(() => title.current?.focus()); };
  const flip = (l: string[], x: string) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]);
  const urgent = with_.some((w) => URGENT.includes(w));
  const heads = ['어디가 아픈가요?', '언제부터 아팠나요?', '얼마나 아픈가요?', '함께 있는 증상이 있나요?', '먹는 약이나 알레르기가 있나요?', '보낼 내용을 확인해 주세요'];
  const rows: [string, string][] = [['어디', where.join(', ')], ['언제부터', since], ['얼마나', pain === null ? '' : `10 가운데 ${pain} · ${PAIN[pain]}`], ['함께', with_.join(', ')], ['약·알레르기', drug.join(', ')]];
  const boxes = (all: string[], on: string[], set: (l: string[]) => void) => all.map((w) => <label key={w} className="ai-chip" data-on={on.includes(w) || undefined}><input type="checkbox" checked={on.includes(w)} onChange={() => set(flip(on, w))} />{w}</label>);
  if (sent) return <div className="wc ai"><h3 ref={title} tabIndex={-1}>보냈어요</h3><p>진료 전에 의사가 읽어요. 진료 때까지 고칠 수 있어요.</p><button className="wc-btn is-outline" onClick={() => { setSent(false); go(5); }}>고치기</button></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        {demo.is('failed') && <Notice title="보내지 못했어요" text="적은 답은 이 기기에 남아 있어요." action="다시 보내기" onAction={() => { demo.back(); if (step === 5) send(); else setSay('마지막 확인까지 마치면 보낼 수 있어요.'); }} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 답은 이 기기에 남겨요. 이어지면 보낼 수 있어요." />}
        <div><p className="wc-muted">{step < 5 ? `5개 가운데 ${step + 1}번째` : '마지막 확인'} · 답은 이 기기에 저장돼요</p><h3 ref={title} tabIndex={-1} id={`${id}h`}>{heads[step]}</h3></div>
        {step === 0 && <div className="ai-ways" role="group" aria-labelledby={`${id}h`}>{boxes(['머리', '목', '가슴', '배', '팔·다리', '온몸'], where, setWhere)}</div>}
        {step === 1 && <fieldset className="sv-picks" aria-labelledby={`${id}h`}>{['오늘', '어제나 그제', '한 주쯤 전', '한 달보다 오래'].map((w) => <Pick key={w} name={`${id}s`} on={since === w} onPick={() => setSince(w)} title={w} />)}</fieldset>}
        {step === 2 && <div className="ai-field"><p className="cr-big" aria-hidden="true">{pain === null ? '아직 안 골랐어요' : `${pain} · ${PAIN[pain]}`}</p><input type="range" className="cr-range" min={0} max={10} value={pain ?? 0} data-none={pain === null || undefined} aria-label="아픈 정도" aria-valuetext={pain === null ? '아직 고르지 않음' : `10 가운데 ${pain}, ${PAIN[pain]}`} onChange={(e) => setPain(Number(e.target.value))} onPointerUp={(e) => setPain(Number(e.currentTarget.value))} onKeyDown={(e) => { if (pain === null && ['Home', 'ArrowLeft', 'ArrowDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); setPain(0); } }} /><div className="cr-ends" aria-hidden="true"><span>0 안 아파요</span><span>10 견디기 어려워요</span></div>{pain === null && <button className="wc-btn is-outline op-start" onClick={() => setPain(0)}>안 아파요</button>}</div>}
        {step === 3 && <div className="ai-ways" role="group" aria-labelledby={`${id}h`}>{boxes(['열이 나요', '기침이 나요', '속이 안 좋아요', ...URGENT], with_, (l) => { setWith(l); setSay(''); if (!urgent && l.some((w) => URGENT.includes(w))) setTimeout(() => alarm.current?.focus()); })}</div>}
        {step === 4 && <div className="ai-ways" role="group" aria-labelledby={`${id}h`}>{boxes(['날마다 먹는 약이 있어요', '약을 먹고 두드러기가 난 적이 있어요', '음식 알레르기가 있어요', '없어요'], drug, (l) => setDrug(l.at(-1) === '없어요' ? ['없어요'] : l.filter((w) => w !== '없어요')))}</div>}
        {step === 3 && urgent && <div className="ai-box cr-alert" role="alert"><h4 ref={alarm} tabIndex={-1}>지금 바로 도움을 받으세요</h4><p>예약을 기다리지 말고 급한 번호로 전화하거나 가까운 응급실로 가세요.</p><button className="wc-btn is-filled" onClick={() => setSay('급한 번호로 전화를 걸어요. (예시)')}>급할 때 전화 (예시)</button></div>}
        {step === 5 && <><dl className="ai-facts cr-facts">{rows.map(([k, v], i) => <div key={k}><dt>{k}</dt><dd>{v || '답하지 않음'}</dd><button className="wc-btn is-text" aria-label={`${k} 고치기`} onClick={() => go(i)}>고치기</button></div>)}</dl><p className="wc-muted">은하 가정의학과의 의사와 간호사만 봐요. 광고에 쓰지 않아요.</p></>}
        {!thumb && <div className="wc-row">{step > 0 && <button className="wc-btn is-outline" onClick={() => go(step - 1)}>이전</button>}{step < 5 ? <><button className="wc-btn is-filled" disabled={(step === 3 && urgent) || !rows[step][1]} onClick={() => go(step + 1)}>다음</button><button className="wc-btn is-text" onClick={() => { if (step === 0) setWhere([]); if (step === 1) setSince(''); if (step === 2) setPain(null); if (step === 3) setWith([]); if (step === 4) setDrug([]); go(step + 1); }}>{step === 3 && urgent ? '잘못 골랐어요, 건너뛰기' : '건너뛰기'}</button></> : <button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={busy || undefined} onClick={() => { if (!busy) send(); }}>{busy ? '보내는 중' : '의사에게 보내기'}</button>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 도착 알리기 ── */

/** 스스로 눌러야 도착을 알린다. 부르면 갈 곳을 가장 크게 쓴다. */
export function VisitCheckin({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'early' || s === 'missed') { setAt('ready'); setAhead(3); } });
  const [at, setAt] = useState<'ready' | 'wait' | 'out' | 'call' | 'done'>(thumb ? 'wait' : 'ready');
  const [ahead, setAhead] = useState(3);
  const title = useRef<HTMLHeadingElement>(null);
  const go = (s: typeof at) => { setAt(s); setTimeout(() => title.current?.focus()); };
  const next = () => { if (ahead > 1) setAhead(ahead - 1); else go('call'); };
  const steps: [string, string][] = [['접수', at === 'ready' ? 'now' : 'done'], ['진료', at === 'ready' ? 'next' : at === 'done' ? 'done' : 'now'], ['수납하고 처방전 받기', at === 'done' ? 'now' : 'next']];
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }} more={{ early: '너무 일찍 옴', missed: '부름을 놓침' }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="차례는 그대로예요. 부르는 소리와 화면판을 봐 주세요." />}
        <section className="ai-answer cr-turn" data-state={at}>
          <p className="wc-muted">은하 가정의학과 · 김*늘 님 · 오후 3시 이바다 의사</p>
          <h3 ref={title} tabIndex={-1}>{demo.is('early') ? '아직 알릴 수 없어요' : demo.is('missed') ? '부름을 놓쳤어요' : at === 'ready' ? '병원에 도착하셨나요?' : at === 'wait' ? `앞에 ${ahead}명 있어요` : at === 'out' ? (ahead <= 2 ? `이제 ${ahead}명 앞이에요. 돌아오세요` : '잠깐 나가 있어요') : at === 'call' ? '2층 3번 진료실로 오세요' : '진료를 마쳤어요'}</h3>
          <p>{demo.is('early') ? '예약은 오후 3시예요. 오후 2시 40분부터 알릴 수 있어요. 지금은 오후 1시 50분이에요.' : demo.is('missed') ? '오후 3시 5분에 불렀는데 오시지 않아 다음 분을 먼저 봤어요. 도착했다고 알리면 두 명 뒤에 다시 불러요.' : at === 'ready' ? '오후 2시 40분부터 알릴 수 있어요. 위치는 보지 않아요.' : at === 'wait' ? `${ahead * 5}~${ahead * 10}분쯤 걸려요. 앞 진료가 길어져 10분쯤 늦어지고 있어요.` : at === 'out' ? ahead <= 2 ? '곧 차례예요. 돌아왔다고 알려 주세요.' : `앞에 ${ahead}명 있어요. 차례는 그대로 두었어요. 두 명 앞이 되면 알려요.` : at === 'call' ? '지금 부르고 있어요. 5분 안에 못 오면 접수에 말씀해 주세요.' : '1층 접수에서 수납하고 처방전을 받으세요.'}</p>
          {!thumb && <div className="wc-row">{at === 'ready' && <button className="wc-btn is-filled" disabled={demo.is('offline', 'early')} onClick={() => { if (demo.is('missed')) { demo.back(); setAhead(2); } go('wait'); }}>도착했어요</button>}{at === 'wait' && <button className="wc-btn is-outline" onClick={() => go('out')}>잠깐 나갔다 올게요</button>}{at === 'out' && <button className="wc-btn is-filled" onClick={() => go('wait')}>돌아왔어요</button>}{at === 'call' && <button className="wc-btn is-filled" onClick={() => go('done')}>진료실에 왔어요</button>}{at === 'done' && <button className="wc-btn is-outline" onClick={() => { setAhead(3); go('ready'); }}>처음부터 보기</button>}</div>}
        </section>
        <span className="wc-visually-hidden" role="status">{at === 'wait' ? `앞에 ${ahead}명` : at === 'out' && ahead <= 2 ? `이제 ${ahead}명 앞이에요. 돌아오세요.` : ''}</span>
        {!thumb && at !== 'ready' && at !== 'done' && at !== 'call' && <button className="wc-btn is-text" onClick={next}>{ahead > 1 ? '한 명 들어갔다고 치기 (예시)' : '내 차례라고 치기 (예시)'}</button>}
        <ol className="ai-steps">{steps.map(([n, s], i) => <li key={n} data-state={s}><i>{s === 'done' ? <Icon name="check" size={16} /> : i + 1}</i><span className="ai-grow"><b>{n}</b><small>{s === 'done' ? '마쳤어요' : s === 'now' ? '지금' : '다음'}</small></span></li>)}</ol>
      </div>
    </States>
  );
}

/* ── 진료 다시 보기 ── */

const TODO = [{ id: 't1', t: '약을 하루 3번, 5일 동안 먹기', d: '12월 28일까지' }, { id: 't2', t: '피검사 받으러 오기', d: '1월 6일 오전 9시 · 전날 밤 10시부터 굶기' }];

/** 할 일을 맨 위에 둔다. 앱이 쉽게 고친 글은 그렇게 표시한다. */
export function VisitSummary({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>([]);
  const [word, setWord] = useState(false);
  const [asks, setAsks] = useState(['우유는 언제부터 마셔도 되나요?']);
  const [ask, setAsk] = useState('');
  const [raw, setRaw] = useState(false);
  const [share, setShare] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="진료 내용" shape="text" title="진료 다시 보기" />, empty: <Message heading="진료 다시 보기" icon="description" title="아직 진료 내용이 없어요" text="진료를 마치면 보통 한 시간 안에 올라와요." />, error: <LoadError what="진료 내용을" heading="진료 다시 보기" retry={demo.back} /> }} more={{ updated: '내용이 바뀜' }}>
      <div className="wc ai">
        <AiHead title="진료 다시 보기" sub="12월 23일 · 은하 가정의학과 · 이바다 의사" />
        {demo.is('updated') && <Notice kind="info" title="12월 24일 오전 9시에 의사가 고쳤어요" text="피검사 날이 1월 4일에서 1월 6일로 바뀌었어요. 다른 내용은 그대로예요." />}
        <section><h4>이제 할 일</h4><ul className="tw-checks">{TODO.map((t) => <li key={t.id}><label><input type="checkbox" checked={done.includes(t.id)} onChange={() => setDone(done.includes(t.id) ? done.filter((x) => x !== t.id) : [...done, t.id])} /><span className="ai-grow"><b>{t.t}</b><small>{t.d}</small>{demo.is('updated') && t.id === 't2' && <Mark icon="edit_note">날이 바뀜</Mark>}</span></label></li>)}</ul></section>
        <section className="ai-box cr-alert"><h4>이럴 때는 바로 오세요</h4><ul className="tw-rules"><li>열이 39도를 넘어 하루가 지나도 안 내려갈 때</li><li>물도 못 마실 만큼 토할 때</li></ul></section>
        {!thumb && <><section><div className="tw-top"><h4 className="ai-grow">들은 내용</h4><Mark icon={raw ? 'person' : 'edit_note'}>{raw ? '의사가 쓴 글' : '앱이 쉽게 고친 글'}</Mark></div>
          {raw ? <p className="ai-text">급성 위장염 의증. 경구 수액 권고, 대증 치료. 1/6 CBC f/u.</p> : <p className="ai-text">배탈이 난 것으로 보고 약을 드려요. <button className="cr-term" aria-expanded={word} aria-controls={`${id}w`} onClick={() => setWord(!word)}>경구 수액</button>을 조금씩 자주 마시라고 했어요.</p>}
          {!raw && <p id={`${id}w`} className="ai-box" hidden={!word}>경구 수액은 토하거나 설사할 때 마시는, 소금과 설탕이 든 물이에요. 약국에서 살 수 있어요.</p>}
          <button className="wc-btn is-text" onClick={() => setRaw(!raw)}>{raw ? '쉽게 고친 글 보기' : '의사가 쓴 글 보기'}</button></section>
        <section><h4>다음에 물어볼 것</h4><ul className="tw-rules">{asks.map((a) => <li key={a}>{a}</li>)}</ul><form className="tw-add tw-gap" onSubmit={(e) => { e.preventDefault(); if (ask.trim() && !asks.includes(ask.trim())) setAsks([...asks, ask.trim()]); setAsk(''); }}><input className="wc-input" aria-label="물어볼 것" value={ask} placeholder="예: 운동해도 되나요?" onChange={(e) => setAsk(e.target.value)} /><button className="wc-btn is-tonal">더하기</button></form></section>
        {share ? <div className="ai-box"><h4>가족에게 보낼 내용</h4><p>할 일 2개와 "바로 오세요"만 보내요. 들은 내용과 물어볼 것은 빼요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setShare(false); setSay('보냈어요. (예시)'); }}>보내기</button><button className="wc-btn is-text" onClick={() => setShare(false)}>그만두기</button></div></div> : <button className="wc-btn is-outline" onClick={() => setShare(true)}><Icon name="share" size={18} />가족과 나누기</button>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 처방전 ── */

const DRUGS = [{ id: 'w', name: '하양 알약', look: '흰색 둥근 알약', much: '1알씩', often: '하루 3번', days: '5일', when: '밥 먹고 30분 안에', care: '졸릴 수 있어요. 운전하지 마세요.' }, { id: 'p', name: '분홍 가루약', look: '분홍색 가루, 한 봉지', much: '1봉지씩', often: '하루 2번', days: '3일', when: '아침과 자기 전', care: '물에 타서 바로 드세요.' }];

/** 약국에서 쓸 수 있는 마지막 날을 맨 위에 쓴다. */
export function Prescription({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [got, setGot] = useState(false);
  const [old, setOld] = useState(false);
  const [say, setSay] = useState('');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="처방전" title="처방전" />, error: <LoadError what="처방전을" heading="처방전" retry={demo.back} /> }} more={{ last: '오늘이 마지막 날', sent: '약국에 보냄', clash: '함께 먹으면 안 됨' }}>
      <div className="wc ai">
        <AiHead title="처방전" sub="12월 23일 · 은하 가정의학과 이바다 의사" />
        <section className="ai-box" role="group" aria-label="쓸 수 있는 날"><p className="cr-big">{got ? '약을 받았어요' : old ? '지난 처방전이에요' : demo.is('sent') ? '새벽 약국에서 약을 만들고 있어요' : demo.is('last') ? '오늘까지 약국에 가세요' : '12월 26일까지 약국에 가세요'}</p><p>{got ? '12월 23일 오후 4시, 새벽 약국' : old ? '12월 26일이 지나 약을 받을 수 없어요. 병원에 다시 물어보세요.' : demo.is('sent') ? '오후 4시 30분쯤 받을 수 있어요 · 걸어서 5분' : demo.is('last') ? '새벽 약국은 오늘 오후 8시에 닫아요.' : '3일 남았어요 · 처방전에 적힌 날이에요'}</p>{demo.is('last') && !got && !old && <Mark state="warn" icon="warning">하루 남음</Mark>}
          {!thumb && <div className="wc-row">{!got && !old && <><button className="wc-btn is-filled" onClick={() => setSay('가까운 약국 3곳을 열어요. (예시)')}>약국 찾기</button><button className="wc-btn is-outline" onClick={() => { setGot(true); setSay('약을 받았다고 적었어요.'); }}>약을 받았어요</button></>}{got && <button className="wc-btn is-text" onClick={() => { setGot(false); setSay('되돌렸어요.'); }}>되돌리기</button>}{old && <button className="wc-btn is-filled" onClick={() => setSay('은하 가정의학과에 전화를 걸어요. (예시)')}>병원에 전화</button>}</div>}</section>
        {demo.is('clash') && <section className="ai-box cr-alert" role="alert"><h4>먹기 전에 약사에게 꼭 물어보세요</h4><p>하양 알약은 지금 먹는 초록 알약과 함께 먹으면 많이 졸릴 수 있어요. 스스로 끊지 말고 먼저 물어보세요.</p><button className="wc-btn is-outline" onClick={() => setSay('새벽 약국에 전화를 걸어요. (예시)')}>약국에 전화</button></section>}
        <ul className="tw-cards">{DRUGS.slice(0, thumb ? 1 : 2).map((d) => <li key={d.id}><article className="ai-answer"><div className="tw-top"><span className="cr-drug" data-kind={d.id} aria-hidden="true" /><div className="ai-grow"><h4 className="cr-name">{d.name}</h4><small>{d.look}</small></div></div><p className="cr-dose">{d.much} {d.often}, {d.days}</p><dl className="ai-facts"><dt>먹는 때</dt><dd>{d.when}</dd><dt>조심할 것</dt><dd>{d.care}</dd></dl></article></li>)}</ul>
        {!thumb && <><p className="ai-warn"><Icon name="info" size={18} />지금 먹는 다른 약이 있으면 약사에게 함께 보여 주세요. 같이 먹어도 되는지는 약사가 확인해요.</p>{!got && <label className="wc-row"><input type="checkbox" checked={old} onChange={(e) => setOld(e.target.checked)} />날이 지났다고 치고 보기 (예시)</label>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 검사 결과 ── */

type Test = { id: string; name: string; plain: string; v: number; unit: string; lo: number | null; hi: number | null; min: number; max: number; was: number; own?: boolean };
const TESTS: Test[] = [
  { id: 'hb', name: '혈색소', plain: '피가 산소를 나르는 힘', v: 11.2, unit: 'g/dL', lo: 12, hi: 16, min: 8, max: 18, was: 10.6 },
  { id: 'sugar', name: '당화혈색소', plain: '두세 달 동안의 피 속 당', v: 6.4, unit: '%', lo: 4, hi: 7, min: 4, max: 10, was: 6.9, own: true },
  { id: 'fat', name: '총콜레스테롤', plain: '피 속 기름기', v: 182, unit: 'mg/dL', lo: 100, hi: 200, min: 80, max: 280, was: 190 },
  { id: 'd', name: '비타민 D', plain: '뼈를 튼튼하게 하는 것', v: 24, unit: 'ng/mL', lo: null, hi: null, min: 0, max: 60, was: 21 },
];
const gap = (n: number) => String(Math.round(n * 10) / 10);
const place = (t: Test) => (t.lo === null || t.hi === null ? '기준이 없는 검사예요' : t.v < t.lo ? `${t.own ? '목표' : '기준'}보다 ${gap(t.lo - t.v)} 낮아요` : t.v > t.hi ? `${t.own ? '목표' : '기준'}보다 ${gap(t.v - t.hi)} 높아요` : `${t.own ? '목표' : '기준'} 안이에요`);

/** 자리와 글로 함께 보인다. 병이 있다거나 괜찮다고 말하지 않는다. */
export function TestResults({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [say, setSay] = useState('');
  const [table, setTable] = useState(false);
  const tests = TESTS.map((t) => (demo.is('high') && t.id === 'fat' ? { ...t, v: 236 } : demo.is('urgent') && t.id === 'hb' ? { ...t, v: 6.8, min: 5 } : t));
  const isOut = (t: Test) => t.lo !== null && t.hi !== null && (t.v < t.lo || t.v > t.hi);
  const range = (t: Test) => (t.lo === null ? '없음' : `${t.lo}~${t.hi}`);
  const pct = (t: Test, n: number) => ((n - t.min) / (t.max - t.min)) * 100;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="검사 결과" title="검사 결과" />, empty: <Message heading="검사 결과" icon="hourglass_empty" title="아직 결과가 안 나왔어요" text="12월 23일에 뽑은 피는 보통 이틀 뒤에 나와요." />, error: <LoadError what="검사 결과를" heading="검사 결과" retry={demo.back} /> }} more={{ high: '기준보다 높음', urgent: '급한 결과' }}>
      <div className="wc ai">
        <AiHead title="검사 결과" sub={`12월 20일 · 은하 가정의학과 · ${tests.length}개 가운데 ${tests.filter(isOut).length}개가 기준 밖이에요`}>{!thumb && <button className="ai-chip" aria-pressed={table} onClick={() => setTable(!table)}>표로 보기</button>}</AiHead>
        {demo.is('urgent') && <section className="ai-box cr-alert" role="alert"><h4>오늘 병원에 전화하세요</h4><p>혈색소가 많이 낮아요. 어지럽거나 숨이 차면 기다리지 말고 응급실로 가세요.</p><button className="wc-btn is-filled" onClick={() => setSay('은하 가정의학과에 전화를 걸어요. (예시)')}>병원에 전화</button></section>}
        {table ? <div className="cr-scroll" role="region" aria-label="검사 결과 표" tabIndex={0}><table className="st-table"><caption className="wc-visually-hidden">검사 결과</caption><thead><tr><th scope="col">항목</th><th scope="col">이번</th><th scope="col">지난번</th><th scope="col">기준·목표</th><th scope="col">자리</th></tr></thead><tbody>{tests.map((t) => <tr key={t.id}><th scope="row">{t.name}</th><td>{t.v} {t.unit}</td><td>{t.was}</td><td>{range(t)}</td><td>{place(t)}</td></tr>)}</tbody></table></div> : <ul className="tw-cards">{tests.slice(0, thumb ? 1 : 4).map((t) => { const out = isOut(t), none = t.lo === null || t.hi === null; return <li key={t.id}><article className="ai-answer">
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{t.name}</h4><small>{t.plain}</small></div><Mark state={out ? 'warn' : none ? undefined : 'ok'} icon={out ? 'priority_high' : none ? 'help' : 'check'}>{place(t)}</Mark></div>
          <p><strong className="tw-price">{t.v} {t.unit}</strong><small>지난번 {t.was} · 9월 14일</small></p>
          {none ? <p className="wc-muted">이 검사실은 이 검사의 기준을 정하지 않았어요. 뜻은 진료 때 물어보세요.</p> : <><div className="cr-scale" role="img" aria-label={`${t.name} ${t.v}, ${t.own ? '목표' : '기준'} ${t.lo}에서 ${t.hi}, ${place(t)}`}><i style={{ left: `${pct(t, t.lo!)}%`, width: `${pct(t, t.hi!) - pct(t, t.lo!)}%` }} /><b style={{ left: `${pct(t, t.v)}%` }} data-out={out || undefined} /></div>
          <div className="cr-ends" aria-hidden="true"><span>{t.own ? '의사와 정한 목표' : '이 검사실의 기준'} {range(t)}</span></div></>}
        </article></li>; })}</ul>}
        {!thumb && <><section className="ai-box"><h4>이바다 의사의 말</h4><p>{demo.is('urgent') ? '피가 많이 모자라 보여요. 오늘 바로 만나요.' : demo.is('high') ? '콜레스테롤이 기준보다 높아요. 1월 6일에 함께 이야기해요.' : '혈색소가 지난번보다 올랐어요. 약을 이어서 먹고 1월 6일에 다시 봐요.'}</p></section><p className="wc-muted">기준은 검사한 곳마다 다르고 사람마다 다를 수 있어요. 궁금한 것은 진료 때 물어보세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 예방접종 기록 ── */

const SHOTS = [
  { id: 'n', for: '감기처럼 앓는 독감', name: '인플루엔자', at: '1월 15일까지 맞으면 좋아요', state: 'due' },
  { id: 'm1', for: '홍역·볼거리·풍진', name: 'MMR 1차', at: '2026년 3월 4일 · 별빛 소아청소년과', state: 'done' },
  { id: 'm2', for: '홍역·볼거리·풍진', name: 'MMR 2차', at: '2027년 3월부터 2029년 2월 사이', state: 'later' },
  { id: 'h1', for: 'A형 간염', name: '1차', at: '2026년 5월 7일 · 별빛 소아청소년과', state: 'done' },
  { id: 'h', for: 'A형 간염', name: '2차', at: '11월까지였어요. 지금 맞아도 되는지 병원에 물어보세요', state: 'missed' },
  { id: 'v', for: '물집이 잡히는 수두', name: '수두 1차', at: '2026년 3월 4일 · 별빛 소아청소년과', state: 'done' },
  { id: 'b', for: '황열', name: '여행 갈 때만 맞는 주사', at: '병이 도는 곳에 갈 때 병원에 물어보세요', state: 'skip' },
];
const SHOT: Record<string, ['ok' | 'warn' | undefined, IconName, string]> = { due: [undefined, 'vaccines', '맞을 때예요'], later: [undefined, 'schedule', '나중에'], missed: ['warn', 'help', '물어볼 것'], skip: [undefined, 'remove', '맞지 않아도 돼요'], done: ['ok', 'check', '맞았어요'] };

/** 막는 병을 먼저, 주사 이름을 뒤에 쓴다. 맞을 때는 기간으로 쓴다. */
export function VaccineRecord({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [got, setGot] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const next = SHOTS[0];
  const kinds = [...new Set(SHOTS.filter((s) => s.id !== 'n').map((s) => s.for))].slice(0, thumb ? 1 : 9);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="접종 기록" title="하늘이의 예방접종" />, empty: <Message heading="하늘이의 예방접종" icon="vaccines" title="아직 기록이 없어요" text="맞은 병원에서 받은 기록을 불러오거나 직접 적을 수 있어요." action="직접 적기" onAction={demo.back} />, error: <LoadError what="접종 기록을" heading="하늘이의 예방접종" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="하늘이의 예방접종" sub="21달 · 다음 주사 일정은 예시예요" />
        <section className="ai-box"><p className="wc-muted">{got ? '맞았어요' : '다음에 맞을 주사'}</p><h4 className="cr-name">{next.for}</h4><p>{next.name} · {got ? '12월 23일 · 직접 적음' : next.at}</p>{!thumb && <div className="wc-row">{got ? <button className="wc-btn is-text" onClick={() => { setGot(false); setSay('되돌렸어요.'); }}>되돌리기</button> : <><button className="wc-btn is-filled" onClick={() => setSay('예약을 열어요. (예시)')}>예약하기</button><button className="wc-btn is-outline" onClick={() => { setGot(true); setSay('적었어요. 20분쯤 병원에서 살펴보고, 붓거나 열이 나면 병원에 물어보세요.'); }}>맞았다고 적기</button></>}</div>}</section>
        {kinds.map((k, n) => <div key={k}><h4 id={`${id}${n}`}>{k}</h4><ol className="ai-list" aria-labelledby={`${id}${n}`}>{SHOTS.filter((s) => s.for === k).map((s) => <li key={s.id}><span className="ai-grow"><b>{s.name}</b><small>{s.at}</small></span><Mark state={SHOT[s.state][0]} icon={SHOT[s.state][1]}>{SHOT[s.state][2]}</Mark></li>)}</ol></div>)}
        {!thumb && <button className="wc-btn is-outline" onClick={() => setSay('증명서를 만들어요. (예시)')}><Icon name="download" size={18} />증명서 받기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Meter, Sel } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './nest.css';

/*
 * WSDS 1.30.0 어르신 돌봄 8종.
 * 사람과 돈은 지어낸 예시다. 본인에게 먼저 묻고, 누가 보는지 늘 보이고, 119에 저절로 걸었다고 꾸미지 않는다. 넘어짐을 찾는 것은 기기가 하고 이 화면은 보이기만 한다.
 */

/* ── 안부 묻기 ── */

/** 큰 단추 둘만 둔다. 답이 늦으면 한 번 더 묻고 그다음 정한 사람에게 알린다. 누구에게 가는지 본인에게 보인다. */
export function WellbeingCheck({ thumb = false }: P = {}) {
  const [ans, setAns] = useState('');
  const [rest, setRest] = useState(false);
  const demo = useDemoState((s) => { setAns(s === 'ok' || s === 'failed' ? 'ok' : s === 'help' ? 'help' : ''); setRest(s === 'rest'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const done = ans && (send.done || demo.is('ok', 'help')), late = demo.is('late'), told = demo.is('told');
  const pick = (a: string) => { if (send.busy) return; setAns(a); send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ ok: '답함', help: '도움 부름', late: '답이 늦음', told: '가족에게 알림', rest: '쉬는 날' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일 오전 9시" title={rest ? '오늘은 묻지 않아요' : done ? (ans === 'ok' ? '하늘 님에게 괜찮다고 전했어요' : '하늘 님에게 와 달라고 전했어요') : late ? '아직 답이 없어서 한 번 더 여쭤요' : told ? '하늘 님에게 답이 없다고 알렸어요' : '오늘 몸은 어떠세요?'} big={!done} sub={rest ? '1월 2일까지 쉬어요. 언제든 다시 켤 수 있어요' : done ? (ans === 'ok' ? '내일 오전 9시에 다시 여쭐게요' : '하늘 님이 볼 때까지 기다려요. 급하면 119에 전화해 주세요') : told ? '주무시거나 전화기를 두고 나가셨을 수 있어요. 지금 답하셔도 돼요' : `오전 ${late ? '11시 30분' : '11시'}까지 답이 없으면 ${late ? '하늘 님에게 알려요' : '한 번 더 여쭤요'}`} />
        <Off demo={demo} text="답이 가지 않아요. 하늘 님에게 전화로 알려 주세요." />
        {send.failed && !done && <Notice title="전하지 못했어요" text="한 번 더 누르거나 하늘 님에게 전화해 주세요." />}
        {!thumb && !rest && !done && <div className="ns-call"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => pick('ok')}>{send.busy && ans === 'ok' ? '전하는 중' : '괜찮아요'}</button><button className="wc-btn is-outline is-far" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => pick('help')}>{send.busy && ans === 'help' ? '전하는 중' : '도와주세요'}</button></div>}
        {!thumb && done && <button className="wc-btn is-outline tw-start" onClick={() => { setAns(''); send.reset(); demo.set('normal'); see(title); }}>잘못 눌렀어요</button>}
        <Line icon="visibility">답은 딸 하늘, 아들 노을이 볼 수 있어요</Line>
        {!thumb && <ul className="ai-list"><li><Check sw on={rest} onFlip={() => { setRest(!rest); setAns(''); send.reset(); }} title="며칠 쉬기" note="여행이나 병원에 계실 때 켜요" /></li></ul>}
        <Say thumb={thumb}>{send.busy ? '전하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 넘어짐 알림 ── */

/** 본인에게 먼저 묻는다. 남은 초를 글로 쓰고 10초마다 읽는다. 답이 없으면 정한 사람에게 알리고, 119에 걸었다고 꾸미지 않는다. */
export function FallAlert({ thumb = false, wait = 60 }: P & { /** 본인의 답을 기다리는 초 */ wait?: number } = {}) {
  const [left, setLeft] = useState(wait);
  const [step, setStep] = useState<'ask' | 'fine' | 'help' | 'none' | 'family' | 'going'>('ask');
  const demo = useDemoState((s) => { setLeft(wait); setStep(s === 'none' ? 'none' : s === 'family' || s === 'lost' ? 'family' : 'ask'); });
  const title = useRef<HTMLHeadingElement>(null);
  const run = step === 'ask' && !thumb && !demo.is('failed', 'offline');
  useEffect(() => { if (!run) return; const t = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000); return () => clearInterval(t); }, [run]);
  useEffect(() => { if (run && left === 0) { setStep('none'); see(title); } }, [run, left]);
  const move = (s: typeof step) => { setStep(s); see(title); }, fam = step === 'family' || step === 'going', cut = demo.is('failed', 'offline');
  const [head, sub] = ({ ask: ['넘어지셨나요?', cut ? '하늘 님에게 알릴 수 없어요' : `${left}초 안에 답이 없으면 하늘 님에게 알려요`], fine: ['괜찮다고 남겼어요', '아무에게도 알리지 않았어요. 나중에 아프면 말해 주세요'], help: ['하늘 님에게 알렸어요', '볼 때까지 다시 울려요. 급하면 119에 전화해 주세요'], none: ['답이 없어서 하늘 님에게 알렸어요', '119에는 걸지 않았어요. 괜찮으시면 눌러 주세요'], family: ['어머니가 넘어지신 것 같아요', '오전 10시 12분, 어머니의 답이 없어요'], going: ['가고 있다고 어머니께 전했어요', '전화가 되면 먼저 어떠신지 여쭤 주세요'] } as const)[step];
  return (
    <States demo={demo} thumb={thumb} more={{ none: '답이 없음', family: '가족이 볼 때', lost: '어디인지 모름' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={fam ? '시계가 알려 준 것' : '시계가 넘어짐을 느꼈어요'} title={head} big sub={sub} />
        {cut && step === 'ask' && <Notice title="알림을 보낼 수 없어요" text="도움이 필요하면 119에 전화하거나 큰 소리로 불러 주세요." />}
        {!thumb && (step === 'ask' || step === 'none') && <div className="ns-call"><button className="wc-btn is-filled" onClick={() => move('fine')}>괜찮아요</button>{step === 'ask' && !cut && <button className="wc-btn is-outline is-far" onClick={() => move('help')}>하늘 님 부르기</button>}<a className="wc-btn is-outline" href="tel:119">119에 전화하기</a></div>}
        {fam && <><Line icon={demo.is('lost') ? 'location_off' : 'location_on'}>{demo.is('lost') ? '어디인지 몰라요. 마지막은 1시간 전 집이에요' : '집 근처예요. 1분 전 위치이고 30m쯤 틀릴 수 있어요'}</Line>
          {!thumb && <div className="ns-call"><a className="wc-btn is-filled" href="tel:01000000000">어머니께 전화하기</a>{step === 'family' && <button className="wc-btn is-outline" onClick={() => move('going')}>내가 가고 있어요</button>}<a className="wc-btn is-outline" href="tel:119">119에 전화하기</a></div>}</>}
        {!thumb && step !== 'fine' && <section><h4>{fam ? '가서 할 일' : '일어나기 전에'}</h4><ul className="dk-dots">{(fam ? ['머리, 목, 허리, 엉덩이를 다쳤거나 못 일어나시면 119를 불러요', '억지로 일으키지 않아요', '따뜻하게 덮고 곁에 있어요'] : ['아픈 곳이 있는지 먼저 살펴요', '머리나 허리가 아프면 움직이지 말고 도움을 불러요']).map((t) => <li key={t}>{t}</li>)}</ul></section>}
        <Say thumb={thumb}>{run && left > 0 && left < wait && left % 10 === 0 ? `${left}초 남았어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 돌봄 방문 기록 ── */

const DEEDS = ['식사 챙기기', '씻기', '산책', '청소', '약 챙기기'];

/** 한 일은 누르고 달라진 점만 쓴다. 싫다고 하신 것은 그대로 남긴다. 몸 이야기는 누가 보는지 쓴다. */
export function CareVisit({ thumb = false }: P = {}) {
  const [did, setDid] = useState<string[]>(thumb ? DEEDS.slice(0, 3) : []);
  const [no, setNo] = useState<string[]>([]);
  const [ate, setAte] = useState('');
  const [diff, setDiff] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { const f = ['failed', 'note', 'family'].includes(s); setDid(f ? DEEDS.slice(0, 3) : []); setNo([]); setAte(f ? 'half' : ''); setDiff(s === 'note' || s === 'family' ? '왼쪽 무릎이 아프다고 하셨어요' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), deeds = useRef<HTMLFieldSetElement>(null), eat = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const seen = send.done || demo.is('family'), ATE: Record<string, string> = { all: '다 드심', half: '반쯤 드심', few: '거의 안 드심' };
  const go = () => { const m = !did.length && !no.length ? 'did' : !ate ? 'ate' : ''; setBad(m); if (m === 'did') deeds.current?.querySelector('button')?.focus(); else if (m) first(eat); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ note: '달라진 점 있음', family: '가족이 볼 때' }} show={{ empty: <Message heading="돌봄 방문 기록" icon="edit_note" title="아직 다녀간 기록이 없어요" text="첫 방문이 끝나면 여기에서 볼 수 있어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일, 봄이 님 방문" title={seen ? (diff ? '달라진 점이 있어요' : '평소와 같으셨어요') : '오늘 무엇을 하셨나요?'} sub="오전 10시에 와서 오후 1시에 갔어요" />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {seen ? <>{diff && <Line icon="priority_high" warn>{diff}</Line>}<Kv rows={[['하신 일', did.join(', ') || '없음'], ...(no.length ? [['싫다고 하심', no.join(', ')] as [string, ReactNode]] : []), ['점심', ATE[ate]]]} /></>
          : <>{!thumb && <Field label="달라진 점 (있을 때만)" rows={2} value={diff} onChange={setDiff} hint="잠, 걸음, 기분, 아픈 곳이 평소와 다르면 써 주세요" />}
            <Chips legend="하신 일" area={deeds} all={DEEDS.filter((d) => !no.includes(d))} on={did} onPick={(v) => { setDid(flip(did, v)); setBad(''); }} err={bad === 'did' && '한 가지라도 골라 주세요'} />
            {!thumb && <><Chips legend="싫다고 하신 일" all={DEEDS.filter((d) => !did.includes(d))} on={no} onPick={(v) => { setNo(flip(no, v)); setBad(''); }} /><Choose legend="점심은 얼마나 드셨나요?" area={eat} on={ate} onPick={(k) => { setAte(k); setBad(''); }} err={bad === 'ate' && '하나를 골라 주세요'} ways={Object.entries(ATE).map(([k, t]) => ({ k, title: t }))} /></>}</>}
        <Line icon="visibility">씻기와 몸 이야기는 가족 두 분과 다음 요양 보호사만 봐요</Line>
        {!thumb && !seen && <>{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="가족에게 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {!thumb && send.done && <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); see(title); }}>고치기 (고친 것이 남아요)</button>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 장기요양 신청 ── */

const WALK = ['신청하기', '찾아와서 살피기', '결정하기', '이용하기'];

/** 네 걸음 가운데 어디인지와 다음에 할 일을 쓴다. 어떤 등급이 나올지는 미리 말하지 않는다. */
export function CareGrade({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const title = useRef<HTMLHeadingElement>(null);
  const at = demo.is('before') ? 0 : demo.is('wait') ? 2 : demo.is('done', 'no', 'renew') ? 3 : 1, no = demo.is('no');
  const [head, sub] = demo.is('before') ? ['신청할 수 있는지 먼저 볼까요?', '여섯 달 넘게 혼자 지내기 어려우면 신청할 수 있어요'] : demo.is('wait') ? ['결과를 기다리고 있어요', '1월 20일까지 나와요. 까닭이 있으면 30일까지 늦어질 수 있어요'] : no ? ['이번에는 받지 못했어요', '몸이 달라지면 다시 신청할 수 있어요. 결과가 다르다고 생각하면 다시 살펴 달라고 할 수 있어요'] : demo.is('renew') ? ['3월 2일까지 다시 신청해 주세요', '지나면 받던 돌봄이 끊길 수 있어요'] : demo.is('done') ? ['4등급으로 정해졌어요', '집으로 오는 돌봄과 낮에 다녀오는 곳을 쓸 수 있어요'] : ['1월 5일에 찾아와요', '화요일 오후 2시, 어머니 댁이에요. 1시간쯤 걸려요'];
  return (
    <States demo={demo} thumb={thumb} more={{ before: '신청 전', wait: '기다리는 중', done: '정해짐', no: '받지 못함', renew: '다시 신청할 때' }} show={{ loading: <Loading what="신청" title="장기요양 신청" />, offline: null, error: <LoadError what="신청을" heading="장기요양 신청" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="어머니의 장기요양" title={head} sub={sub} />
        <Off demo={demo} text="12월 28일에 받은 내용이에요." />
        <ol className="ns-steps">{WALK.map((t, i) => <li key={t} data-now={i === at ? '' : undefined} aria-current={i === at ? 'step' : undefined}><span className="cb-no" aria-hidden="true">{i + 1}</span><span className="wc-row"><b className="ai-grow">{t}</b>{no && i === 3 ? <Mark>이번에는 없음</Mark> : i < at ? <Mark state="ok" icon="check">끝남</Mark> : i === at ? <Mark icon="play_arrow">지금</Mark> : null}</span></li>)}</ol>
        {!thumb && <>{at === 1 && <section><h4>그날 준비할 것</h4><ul className="dk-dots"><li>평소 모습 그대로 계시면 돼요</li><li>드시는 약과 다니는 병원 이름</li><li>밤이나 나쁜 날의 모습을 적은 메모</li></ul></section>}
          {demo.is('done') && <Kv rows={[['집으로 오는 돌봄', '드는 돈의 15%를 내요'], ['시설에 들어가면', '드는 돈의 20%를 내요'], ['언제까지', '2028년 1월 19일']]} />}
          <div className="wc-row">{demo.is('before') ? <button className="wc-btn is-filled">신청할 수 있는지 보기</button> : no ? <><button className="wc-btn is-outline">다시 살펴 달라고 하기</button><button className="wc-btn is-outline">다른 도움 찾기</button></> : demo.is('renew') ? <button className="wc-btn is-filled">다시 신청하기</button> : demo.is('done') ? <button className="wc-btn is-filled">돌봐 줄 곳 찾기</button> : at === 1 ? <button className="wc-btn is-outline">날 바꾸기</button> : null}<button className="wc-btn is-text">전화로 묻기</button></div></>}
      </div>
    </States>
  );
}

/* ── 가족이 나눠 돌보기 ── */

type Turn = { id: string; day: string; who: string; what: string; ask?: string };
const TURNS: Turn[] = [{ id: 'mon', day: '월요일', who: '하늘', what: '저녁 함께 먹기' }, { id: 'wed', day: '수요일', who: '', what: '병원 함께 가기, 오전 10시' }, { id: 'fri', day: '금요일', who: '나', what: '장 보기' }, { id: 'sun', day: '일요일', who: '노을 (멀리서)', what: '전화하고 약 주문하기' }];

/** 빈 날을 먼저 보인다. 바꿔 달라고 하면 답이 올 때까지 그대로 둔다. 못 한다는 말에 까닭을 묻지 않는다. */
export function CareRota({ thumb = false }: P = {}) {
  const [list, setList] = useState(TURNS);
  const [was, setWas] = useState<Turn[] | null>(null);
  const [to, setTo] = useState('하늘');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'full' ? TURNS.map((t) => ({ ...t, who: t.who || '하늘' })) : s === 'asked' || s === 'no' ? TURNS.map((t) => (t.id === 'fri' && s === 'asked' ? { ...t, ask: '하늘' } : t)) : TURNS); setWas(null); setTo('하늘'); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, undo);
  const hole = list.filter((t) => !t.who), put = (id: string, v: Partial<Turn>, text: string) => { const old = list; send.go(() => { setWas(old); setList(old.map((t) => (t.id === id ? { ...t, ...v } : t))); setSay(text); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ full: '모두 찼음', asked: '바꿔 달라고 함', no: '못 한다고 함' }} show={{ loading: <Loading what="한 주" title="이번 주 돌보기" />, empty: <Message heading="이번 주 돌보기" icon="calendar_month" title="아직 정한 날이 없어요" text="누가 언제 갈지 하나부터 적어 주세요. 전화하기도 한 몫이에요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="어머니, 12월 28일~1월 3일" title={hole.length ? `${hole.map((t) => t.day).join(', ')}에 아직 아무도 없어요` : '이번 주는 모두 정해졌어요'} sub={hole.length ? '갈 수 있는 분이 맡아 주세요' : '바꿔야 하면 언제든 물어보세요'} />
        <Off demo={demo} text="아까 받은 한 주예요. 이어지면 바꿀 수 있어요." />
        {demo.is('no') && <Notice kind="info" title="하늘 님은 금요일이 어렵대요" text="금요일은 그대로 나예요. 다른 분에게 물어볼 수 있어요." />}
        {send.failed && <Notice title="바꾸지 못했어요" text="한 주는 그대로예요." />}
        {was && !thumb && <Undo at={undo} text={say} onBack={() => { setList(was); setWas(null); setSay('되돌렸어요.'); see(title); }} />}
        <ul className="ai-list">{[...list].sort((a, b) => Number(!!a.who) - Number(!!b.who)).map((t) => <li key={t.id} className="lv-wrap"><span className="ai-grow"><b>{t.day}, {t.who || '아직 아무도 없어요'}</b><small>{t.what}{t.ask ? `. ${josa(`${t.ask} 님`, '이/가')} 답할 때까지는 그대로 나예요` : ''}</small></span>{!t.who && <Mark state="warn" icon="person_add">비었어요</Mark>}{t.ask && <Mark icon="schedule">물어봤어요</Mark>}
          {!thumb && !t.who && <button className="wc-btn is-filled" aria-label={`${t.day}, 내가 갈게요`} disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => put(t.id, { who: '나' }, `${t.day}은 내가 가요`)}>내가 갈게요</button>}
          {!thumb && t.who === '나' && !t.ask && <div className="ai-box fa-form of-wide"><Sel label={`${t.day}, 누구에게 바꿔 달라고 할까요?`} value={to} all={['하늘', '노을', '봄이']} onChange={setTo} /><button className="wc-btn is-outline tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => put(t.id, { ask: to }, `${to} 님에게 ${t.day}을 물어봤어요`)}>바꿔 달라고 하기</button></div>}</li>)}</ul>
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : was ? '' : say}</Say>
      </div>
    </States>
  );
}

/* ── 멀리 나가심 알림 ── */

/** 본인이 알고 좋다고 한 것인지 먼저 쓴다. 있는 곳은 언제 것인지와 얼마나 틀릴 수 있는지 함께 쓴다. */
export function SafeZone({ thumb = false }: P = {}) {
  const [stop, setStop] = useState(false);
  const demo = useDemoState(() => setStop(false));
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const left = demo.is('left', 'old', 'low'), old = demo.is('old', 'offline'), noOk = demo.is('noask');
  return (
    <States demo={demo} thumb={thumb} more={{ left: '나가심', old: '오래된 위치', low: '배터리 적음', back: '돌아오심', noask: '동의 없음' }} show={{ loading: <Loading what="위치" title="어머니" />, offline: null, error: <LoadError what="위치를" heading="어머니" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="어머니, 집에서 500m 안" title={noOk ? '어머니께 먼저 여쭤 주세요' : stop ? '지금은 보지 않아요' : left ? '정한 곳 밖에 계세요' : demo.is('back') ? '집으로 돌아오셨어요' : '집 가까이에 계세요'} sub={noOk ? '어머니가 좋다고 하시기 전에는 위치를 보지 않아요' : stop ? '다시 켤 때까지 위치를 받지 않아요' : old ? '40분 전 위치예요. 지금은 다른 곳일 수 있어요' : left ? '집에서 700m, 시장 쪽이에요. 5분 전 위치이고 50m쯤 틀릴 수 있어요' : demo.is('back') ? '오후 3시 20분에 들어오셨어요' : '3분 전 위치예요'} />
        <Off demo={demo} text="새 위치를 받지 못해요. 전화로 여쭤 주세요." />
        {demo.is('low') && <Line icon="battery_alert" warn>어머니 시계 배터리가 8%예요. 곧 위치가 끊길 수 있어요</Line>}
        {left && !stop && !thumb && <><div className="ns-call"><a className="wc-btn is-filled" href="tel:01000000000">어머니께 전화하기</a><a className="wc-btn is-outline" href="tel:01000000000">가까이 사는 봄이 님께 전화하기</a></div><Line icon="info">시장에 가셨을 수도 있어요. 전화가 안 되고 걱정되면 112에 알려 주세요</Line></>}
        {!noOk && <Kv rows={[['좋다고 하신 날', '11월 2일, 어머니가 직접'], ['볼 수 있는 사람', '하늘, 노을. 어머니 시계에도 보여요'], ['지나온 길', '7일 뒤에 지워요']]} />}
        {!thumb && (noOk ? <button className="wc-btn is-filled tw-start" onClick={() => { demo.set('normal'); see(title); }}>어머니와 함께 정하기</button> : stop ? <Undo at={undo} text="위치 보기를 멈췄어요" onBack={() => { setStop(false); see(title); }} /> : <button className="wc-btn is-outline tw-start" onClick={() => { setStop(true); see(undo); }}>위치 보기 멈추기</button>)}
      </div>
    </States>
  );
}

/* ── 큰 전화 단추 ── */

const FOLK = [{ t: '하늘', rel: '딸' }, { t: '노을', rel: '아들' }, { t: '봄이', rel: '옆집' }, { t: '새봄의원', rel: '병원' }];

/** 이름과 사이를 크게 쓴다. 누르면 한 번 묻고 건다. 받지 않으면 다음 사람을 권한다. */
export function BigDial({ thumb = false }: P = {}) {
  const [who, setWho] = useState<(typeof FOLK)[number] | null>(null);
  const [sure, setSure] = useState(false);
  const [step, setStep] = useState<'idle' | 'ring' | 'miss'>('idle');
  const demo = useDemoState((s) => { setWho(['ring', 'miss', 'nosig'].includes(s) ? FOLK[0] : null); setSure(false); setStep(s === 'ring' ? 'ring' : s === 'miss' || s === 'nosig' ? 'miss' : 'idle'); });
  const title = useRef<HTMLHeadingElement>(null);
  const name = who ? `${who.rel} ${who.t}` : '', next = who && FOLK[(FOLK.indexOf(who) + 1) % FOLK.length], nosig = demo.is('nosig');
  const call = (f: (typeof FOLK)[number]) => { setWho(f); setSure(true); };
  return (
    <States demo={demo} thumb={thumb} more={{ ring: '거는 중', miss: '안 받음', nosig: '신호 없음' }} show={{ empty: <Message heading="전화" icon="call" title="아직 넣은 사람이 없어요" text="가족이 자기 전화기에서 넣어 드릴 수 있어요." /> }}>
      <div className="wc ai">
        <Head at={title} title={step === 'ring' ? `${name}에게 거는 중이에요` : step === 'miss' ? (nosig ? '지금은 전화가 안 돼요' : `${josa(name, '이/가')} 받지 않아요`) : '누구에게 전화할까요?'} big sub={step === 'miss' ? (nosig ? '신호가 약해요. 창가나 밖에서 다시 해 주세요' : '바쁠 수 있어요. 전화했다고 남겨 뒀어요') : step === 'ring' ? '잠시 기다려 주세요' : undefined} />
        {step === 'ring' ? !thumb && <div className="ns-call"><button className="wc-btn is-outline" onClick={() => { setStep('idle'); see(title); }}><Icon name="call_end" size={24} />끊기</button></div>
          : step === 'miss' && next ? !thumb && <div className="ns-call">{!nosig && <button className="wc-btn is-filled" onClick={() => call(next)}>{next.rel} {next.t}에게 전화하기</button>}<button className="wc-btn is-outline" onClick={() => { setStep('idle'); see(title); }}>모두 보기</button></div>
          : <ul className="ns-faces">{FOLK.map((f) => <li key={f.t}><button aria-label={`${f.rel} ${f.t}에게 전화하기`} onClick={() => call(f)}><span className="ns-face" aria-hidden="true">{f.t[0]}</span><b>{f.t}</b><small>{f.rel}</small></button></li>)}</ul>}
        {!thumb && step !== 'ring' && <div className="ns-call"><a className="wc-btn is-outline is-far" href="tel:119">119에 전화하기</a></div>}
        {sure && who && <Ask title={`${name}에게 전화할까요?`} no="아니요" yes="전화하기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); setStep('ring'); see(title); }}><p>전화하기를 누르면 바로 걸려요.</p></Ask>}
        <Say thumb={thumb}>{''}</Say>
      </div>
    </States>
  );
}

/* ── 이번 달 쓸 수 있는 돌봄 ── */

/** 쓴 것, 잡아 둔 것, 남은 것을 가른다. 한도 안의 내 몫과 넘어서 모두 내는 돈을 따로 쓴다. 한도와 비율은 앱이 넘긴다. */
export function CareAllowance({ thumb = false, cap = 1400000, rate = 0.15, visit = 72000 }: P & { /** 한 달 한도 */ cap?: number; /** 내 몫의 비율 */ rate?: number; /** 세 시간 방문 한 번 */ visit?: number } = {}) {
  const demo = useDemoState();
  const title = useRef<HTMLHeadingElement>(null);
  const used = demo.is('fresh') ? 0 : demo.is('over') ? 1450000 : 820000, plan = demo.is('will') ? 720000 : demo.is('over') ? 0 : demo.is('fresh') ? 1000000 : 288000, all = used + plan, left = cap - all, over = Math.max(0, -left), mine = Math.round(Math.min(all, cap) * rate);
  return (
    <States demo={demo} thumb={thumb} more={{ will: '넘칠 것 같음', over: '넘음', fresh: '새 달' }} show={{ loading: <Loading what="한도" title="이번 달 돌봄" />, offline: null, error: <LoadError what="한도를" heading="이번 달 돌봄" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`${demo.is('fresh') ? '1월' : '12월'} 돌봄 한도 ${won(cap)}`} title={over ? `${won(over)}이 ${plan ? '넘칠 것 같아요' : '넘었어요'}` : `${won(left)} 남아요`} big sub={over ? (plan ? '12월 31일 방문을 옮기면 넘치지 않아요' : '넘은 돈은 모두 내야 해요') : `세 시간씩 ${Math.floor(left / visit)}번쯤 더 부를 수 있어요`} />
        <Off demo={demo} text="12월 28일까지 받은 수예요. 그 뒤 방문은 빠져 있을 수 있어요." />
        <Meter name="쓴 것과 잡아 둔 것" text={`${won(cap)} 가운데 ${won(all)}`} parts={[used, plan]} all={Math.max(cap, all)} mark={over ? cap : undefined} over={over > 0} />
        <Kv rows={[['쓴 돈', won(used)], ['잡아 둔 돈', won(plan)], [`한도 안에서 내 몫 (${Math.round(rate * 100)}%)`, won(mine)], ['넘어서 모두 내는 돈', won(over)], ['내가 낼 돈', <b key="m">{won(mine + over)}</b>]]} />
        <Line icon="info">남은 한도는 다음 달로 넘어가지 않아요</Line>
        {!thumb && plan > 0 && <button className="wc-btn is-outline tw-start">잡아 둔 방문 보기</button>}
      </div>
    </States>
  );
}

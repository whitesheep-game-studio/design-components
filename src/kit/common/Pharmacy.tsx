import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { Sel } from './club';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { useSend } from './send';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './pharmacy.css';

/*
 * WSDS 1.35.0 약국 8종.
 * 약과 성분, 사람은 지어낸 예시다. 화면은 견주고 적는 것을 돕고 판단은 약사와 의사가 한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 견줄 이름과 다른 글자만 굵게 한다. */
const Differ = ({ a, b }: { a: string; b: string }) => <span>{[...a].map((c, i) => (c === b[i] ? c : <mark key={i} className="ph-diff">{c}</mark>))}</span>;

/* ── 조제 확인 ── */

type Got = 'ok' | 'name' | 'count' | 'dark' | 'seen';
type Pill = { id: string; name: string; size: string; n: string; use: string };
const RX: Pill[] = [{ id: 'a', name: '가루비정', size: '5mg', n: '21알', use: '콧물에 쓰는 약' }, { id: 'b', name: '솔미정', size: '10mg', n: '14알', use: '속쓰림에 쓰는 약' }, { id: 'c', name: '단비시럽', size: '100mL', n: '1병', use: '기침에 쓰는 약' }];
const TWIN = { name: '가루빈정', use: '혈압에 쓰는 약' };

/** 약마다 하나씩 견준다. 다르면 마칠 수 없고, 담은 사람이 아닌 다른 사람이 다시 본다. */
export function DispenseCheck({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, Got>>({ b: 'ok' });
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [who, setWho] = useState('');
  const [saw, setSaw] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { const all: Record<string, Got> = { a: 'ok', b: 'ok', c: 'ok' }; setGot(s === 'name' ? { a: 'name', b: 'ok' } : s === 'count' ? { a: 'ok', b: 'count' } : s === 'dark' ? { a: 'ok', b: 'ok', c: 'dark' } : s === 'second' || s === 'done' ? all : { b: 'ok' }); setStep(s === 'done' ? 2 : s === 'second' ? 1 : 0); setWho(s === 'done' ? 'n' : ''); setSaw([]); setBad(''); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), ticks = useRef<HTMLDivElement>(null);
  const put = (id: string, g: Got) => { setGot({ ...got, [id]: g }); see(title); };
  const wrong = RX.filter((x) => ['name', 'count', 'dark'].includes(got[x.id])), left = RX.filter((x) => !got[x.id]), ready = !wrong.length && !left.length;
  const rows = [...RX].sort((x, y) => Number(wrong.includes(y)) - Number(wrong.includes(x)));
  const end = () => { const m = !who ? 'who' : saw.length < RX.length ? 'saw' : ''; setBad(m); if (m === 'who') first(area); else if (m) ticks.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus(); else { setStep(2); see(title); } };
  const say = step === 2 ? '두 사람이 모두 봤어요' : step === 1 ? '다른 사람이 다시 봐요' : wrong.length ? `${wrong.every((x) => got[x.id] === 'dark') ? '눈으로 볼' : '처방과 다른'} 약 ${wrong.length}가지` : left.length ? `아직 견주지 않은 약 ${left.length}가지` : '약 세 가지를 하나씩 견줬어요';
  return (
    <States demo={demo} thumb={thumb} more={{ name: '비슷한 이름', count: '수가 다름', dark: '바코드를 못 읽음', second: '다시 보기', done: '마침' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="처방 1042번, 김하늘 님" title={say} sub={step === 2 ? '담은 사람 가람 약사, 다시 본 사람 나래 약사' : step === 1 ? '담은 사람은 다시 볼 수 없어요' : wrong.length ? '다 맞은 뒤에 넘길 수 있어요' : ready ? '다른 약사에게 넘겨 주세요' : '담은 약의 바코드를 읽어 주세요'} />
        <Off demo={demo} text="받아 둔 처방으로 견줄 수 있어요. 그 뒤에 처방이 바뀌었는지는 병원에 물어봐 주세요." />
        {step !== 1 && <ul className="ph-pairs">{rows.map((x) => { const g = got[x.id], off = g === 'name' || g === 'count'; return <li key={x.id} data-bad={off ? '' : undefined}>
          <div className="dk-top"><h4>{x.name} {x.size}</h4>{!g ? <Mark icon="schedule">아직</Mark> : g === 'ok' ? <Mark state="ok" icon="check">같음</Mark> : g === 'seen' ? <Mark state="ok" icon="visibility">눈으로 봄</Mark> : g === 'dark' ? <Mark state="warn" icon="help">못 읽음</Mark> : <Mark state="bad" icon="priority_high">{g === 'name' ? '이름이 달라요' : '수가 달라요'}</Mark>}</div>
          <Kv rows={[['처방', <>{g === 'name' ? <Differ a={x.name} b={TWIN.name} /> : x.name} {x.size}, {x.n}<small>{x.use}</small></>], ['담은 것', !g ? '아직 읽지 않았어요' : g === 'dark' ? '바코드가 구겨졌어요' : g === 'name' ? <><Differ a={TWIN.name} b={x.name} /> {x.size}, {x.n}<small>{TWIN.use}</small></> : <>{x.name} {x.size}, {g === 'count' ? '12알' : x.n}<small>{x.use}</small></>]]} />
          {!thumb && !step && g !== 'ok' && g !== 'seen' && <div className="wc-row"><button className={`wc-btn ${off || !g ? 'is-filled' : 'is-outline'}`} aria-label={`${x.name}, ${off ? '고쳐 담고 다시 읽기' : '바코드 읽기'}`} onClick={() => put(x.id, 'ok')}><Icon name="qr_code_scanner" size={20} />{off ? '고쳐 담고 다시 읽기' : '바코드 읽기'}</button>{g === 'dark' && <button className="wc-btn is-outline" aria-label={`${x.name}, 이름과 세기를 눈으로 봤어요`} onClick={() => put(x.id, 'seen')}>눈으로 봤어요</button>}</div>}</li>; })}</ul>}
        {step === 0 && ready && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStep(1); see(title); }}>다른 약사에게 넘기기</button>}
        {step === 1 && <><Choose legend="다시 보는 사람" area={area} on={who} onPick={(k) => { setWho(k); setBad(''); }} err={bad === 'who' && '다시 보는 사람을 골라 주세요'} ways={[{ k: 'g', title: '가람 약사', note: '이 약을 담은 사람이에요', off: true }, { k: 'n', title: '나래 약사' }]} />
          <div ref={ticks} className="ph-ticks">{RX.map((x) => <Check key={x.id} on={saw.includes(x.id)} onFlip={() => { setSaw(flip(saw, x.id)); setBad(''); }} title={`${x.name} ${x.size}, ${x.n}`} note={`${x.use}${got[x.id] === 'seen' ? '. 바코드를 읽지 못했어요' : ''}`} />)}</div>{bad === 'saw' && <small className="cr-warn" role="alert">아직 보지 않은 약이 있어요</small>}
          {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={end}>다시 보기 마치기</button><button className="wc-btn is-text" onClick={() => { setStep(0); see(title); }}>돌아가기</button></div>}</>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 처방 물어보기 ── */

const ODD = ['양이 많아 보여요', '함께 먹는 약이 있어요', '먹는 법이 이상해요', '글자를 읽기 어려워요'];
const WROTE = '한 번에 10알, 하루 세 번';

/** 답이 오기 전에는 그 약만 멈춘다. 앱은 처방을 고치지 않고 의사의 답을 앞의 것과 나란히 남긴다. */
export function PrescriptionQuery({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'write' | 'wait' | 'miss' | 'done'>('write');
  const [odd, setOdd] = useState([ODD[0]]);
  const [ask, setAsk] = useState('솔미정을 한 번에 10알로 쓰셨는데 맞는지 여쭤봐요.');
  const [by, setBy] = useState('');
  const [way, setWay] = useState('');
  const [now, setNow] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), ways = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<Box>(null);
  const demo = useDemoState((s) => { const end = ['changed', 'kept', 'cut'].includes(s); setStep(end ? 'done' : s === 'miss' ? 'miss' : s === 'wait' ? 'wait' : 'write'); setOdd(s === 'blank' ? [] : [ODD[0]]); setAsk(s === 'blank' ? '' : '솔미정을 한 번에 10알로 쓰셨는데 맞는지 여쭤봐요.'); setBy(end ? '한결 의사' : ''); setWay(s === 'changed' ? 'change' : s === 'kept' ? 'keep' : s === 'cut' ? 'cut' : ''); setNow(s === 'changed' ? '한 번에 1알, 하루 세 번' : s === 'kept' ? '짧은 동안 쓰고 다음 진료 때 줄여요' : ''); setBad(''); });
  const move = (s: typeof step) => { setStep(s); setBad(''); see(title); };
  const go = () => { const m = !odd.length ? 'odd' : !ask.trim() ? 'ask' : ''; setBad(m); if (m === 'odd') area.current?.querySelector('button')?.focus(); else if (m) a.current?.focus(); else move('wait'); };
  const save = () => { const m = !by.trim() ? 'by' : !way ? 'way' : way !== 'cut' && !now.trim() ? 'now' : ''; setBad(m); if (m === 'way') first(ways); else if (m) (m === 'by' ? b : c).current?.focus(); else move('done'); };
  const say = step === 'done' ? (way === 'change' ? '의사의 답으로 바뀌었어요' : way === 'keep' ? '처방대로 쓰기로 했어요' : '이 약은 빼기로 했어요') : step === 'miss' ? '전화를 받지 않았어요' : step === 'wait' ? '의사의 답을 기다려요' : '이 약을 의사에게 물어봐요';
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '쓰기 전', wait: '기다림', miss: '전화를 안 받음', changed: '바뀜', kept: '그대로 씀', cut: '뺌' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="처방 1042번, 솔미정 10mg" title={say} sub={step === 'done' ? `${by.trim()}, 오전 10시 24분` : step === 'miss' ? '오전 11시에 다시 걸어요' : '솔미정만 멈췄어요. 다른 두 가지는 그대로예요'} />
        <Off demo={demo} text="물어볼 말은 기기에 남아요. 전화로 물어볼 수 있어요." />
        <Kv rows={step === 'done' ? [['앞의 것', WROTE], ...(way === 'change' ? [['바뀐 것', <b key="n">{now}</b>] as [string, ReactNode]] : way === 'keep' ? [['그대로 쓰는 까닭', now] as [string, ReactNode]] : [['바뀐 것', <b key="n">약을 뺌</b>] as [string, ReactNode]]), ['물어본 말', ask]] : [['처방에 적힌 것', WROTE], ...(step === 'write' ? [] : [['물어본 말', ask] as [string, ReactNode]])]} />
        {step === 'write' && <><Chips legend="무엇이 이상한가요?" area={area} all={ODD} on={odd} onPick={(v) => { setOdd(flip(odd, v)); setBad(''); }} err={bad === 'odd' && '하나라도 골라 주세요'} />{!thumb && <><Field label="물어볼 말" rows={3} at={a} value={ask} onChange={(v) => { setAsk(v); setBad(''); }} err={bad === 'ask' && '물어볼 말을 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={go}><Icon name="call" size={20} />푸른의원에 전화하기</button></div></>}</>}
        {(step === 'wait' || step === 'miss') && !thumb && <Line icon="chat_bubble">환자에게는 "병원에 확인하고 있어요. 10분쯤 걸려요"라고 말해 주세요</Line>}
        {step === 'miss' && !thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => move('wait')}><Icon name="call" size={20} />다시 걸기</button><button className="wc-btn is-outline" onClick={() => move('wait')}>진료실로 바로 걸기</button></div>}
        {step === 'wait' && !thumb && <div className="ai-box fa-form"><h4>들은 답을 적어요</h4><Field label="답한 사람" at={b} value={by} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '누가 답했는지 써 주세요'} /><Choose legend="의사의 답" area={ways} on={way} onPick={(k) => { setWay(k); setNow(''); setBad(''); }} err={bad === 'way' && '들은 답을 골라 주세요'} ways={[{ k: 'change', title: '바꿔 주세요' }, { k: 'keep', title: '처방대로 써 주세요' }, { k: 'cut', title: '이 약은 빼 주세요' }]} />
          {way && way !== 'cut' && <Field label={way === 'change' ? '바뀐 먹는 법' : '그대로 쓰는 까닭'} at={c} value={now} onChange={(v) => { setNow(v); setBad(''); }} hint={way === 'change' ? '들은 대로 써 주세요. 앱이 양을 셈하지 않아요' : undefined} err={bad === 'now' && '들은 말을 써 주세요'} />}<div className="wc-row"><button className="wc-btn is-filled" onClick={save}>답 남기기</button><button className="wc-btn is-text" onClick={() => move('miss')}>전화를 받지 않아요</button></div></div>}
        {step === 'done' && !thumb && <Line icon="check">{way === 'cut' ? '솔미정을 빼고 나머지를 담아 주세요' : '이제 솔미정을 담을 수 있어요'}</Line>}
        <Hush thumb={thumb}>{step === 'write' ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 같은 성분 약으로 바꾸기 ── */

/** 무엇이 같고 다른지 나란히 둔다. 바꾸지 않는 길도 같은 크기다. 알릴 때는 앱이 넘긴다. */
export function SubstituteOffer({ thumb = false, by = '내일 오후 6시까지' }: P & { /** 의사에게 알릴 때. 규칙에서 받아 넣는다 */ by?: string } = {}) {
  const [way, setWay] = useState('');
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'pick' | 'swap' | 'wait' | 'other' | 'told'>('pick');
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setStep(({ due: 'swap', late: 'swap', failed: 'swap', told: 'told', wait: 'wait' } as Record<string, typeof step>)[s] ?? 'pick'); setWay(''); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  const never = demo.is('never'), late = demo.is('late'), done = step === 'told' || (step === 'swap' && send.done);
  const go = () => { if (!way) { setBad(true); first(area); return; } setStep(way as typeof step); see(title); };
  const say = done ? '의사에게도 알렸어요' : step === 'swap' ? (late ? '의사에게 알릴 때가 지났어요' : '한솔정으로 바꿨어요') : step === 'wait' ? '모레 오전에 솔미정을 드려요' : step === 'other' ? '처방전을 돌려드려요' : never ? '이 약은 바꿀 수 없어요' : '솔미정이 지금 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ never: '바꿀 수 없음', wait: '기다리기로 함', due: '의사에게 알리기 전', late: '알릴 때가 지남', told: '알림' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="처방 1042번, 김하늘 님" title={say} sub={done ? '오후 2시 10분, 푸른의원' : step === 'swap' ? (late ? '지금 바로 알려 주세요' : `의사에게 ${by} 알려요`) : step === 'wait' ? '들어오면 문자로 알려 드려요' : step === 'other' ? '다른 약국에서 그대로 쓸 수 있어요' : never ? '의사가 처방에 "바꾸지 말 것"이라고 적었어요' : '성분이 같은 약이 있어요. 어떻게 할지 골라 주세요'} />
        <Off demo={demo} text="바꾼 것은 기기에 남아요. 이어지면 의사에게 알려 주세요." />
        {!never && step !== 'wait' && step !== 'other' && <div className="ph-two"><section className="ai-box"><small>처방에 적힌 약</small><h4>솔미정 10mg</h4><p>노란 긴 알</p><p>2,100원</p></section><section className="ai-box"><small>{step === 'pick' ? '대신 드릴 수 있는 약' : '드린 약'}</small><h4>한솔정 10mg</h4><p>흰 동그란 알</p><p>1,800원</p></section></div>}
        {!never && step === 'pick' && <><Line icon="check">같은 것: 성분(솔미산), 세기, 먹는 때</Line><Line icon="swap_horiz">다른 것: 이름, 만든 회사, 모양, 값</Line></>}
        {step === 'pick' && <Choose legend="어떻게 할까요?" area={area} on={way} onPick={(k) => { setWay(k); setBad(false); }} err={bad && '하나를 골라 주세요'} ways={[...(never ? [] : [{ k: 'swap', title: '한솔정으로 바꾸기', note: '지금 받아요' }]), { k: 'wait', title: '솔미정을 기다리기', note: '모레 오전에 들어와요' }, { k: 'other', title: '다른 약국에 가기', note: '처방전을 돌려받아요' }]} />}
        {step === 'pick' && !thumb && <button className="wc-btn is-filled tw-start" onClick={go}>이대로 하기</button>}
        {step === 'swap' && !done && !thumb && <><Line icon="edit">약봉지에 "솔미정 대신 한솔정"이라고 적었어요</Line>{send.failed && <Line icon="error" warn>알리지 못했어요. 전화로 알려 주세요</Line>}<Go send={send} demo={demo} label="의사에게 알리기" busy="알리는 중" again="다시 알리기" onGo={() => send.go()} /></>}
        {(step === 'wait' || step === 'other') && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('pick'); see(title); }}>다시 고르기</button>}
        <Hush thumb={thumb}>{step === 'pick' ? '' : say}</Hush>
      </div>
    </States>
  );
}

/* ── 약봉지 만들기 ── */

type Words = { lang: string; when: string; each: string; days: string; care: string; pills: [string, string, string][] };
const WORDS: Record<string, Words> = {
  한국어: { lang: 'ko', when: '아침, 점심, 저녁 먹고 나서', each: '한 봉지씩', days: '5일 동안, 모두 15봉지', care: '졸릴 수 있어요. 졸리면 운전하지 마세요', pills: [['가루비정', '콧물을 줄여요', '흰 동그란 알'], ['솔미정', '속이 쓰리지 않게 해요', '노란 긴 알']] },
  English: { lang: 'en', when: 'After breakfast, lunch and dinner', each: 'One packet each time', days: 'For 5 days, 15 packets in all', care: 'You may feel sleepy. Do not drive if you do', pills: [['Garubi', 'Eases a runny nose', 'Round white tablet'], ['Solmi', 'Eases heartburn', 'Long yellow tablet']] },
};

/** 먹는 때를 가장 크게, 말로 쓴다. 큰 글자는 줄이지 않고 장을 늘린다. 확인된 글만 다른 말로 뽑는다. */
export function DoseLabel({ thumb = false }: P = {}) {
  const [big, setBig] = useState(false);
  const [lang, setLang] = useState('한국어');
  const demo = useDemoState((s) => { setBig(s === 'big'); setLang(s === 'english' ? 'English' : s === 'none' ? '中文' : '한국어'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const w = WORDS[lang], again = demo.is('again'), pages = big ? 2 : 1;
  const say = send.done ? (again ? '다시 뽑았어요' : '약봉지를 뽑았어요') : !w ? `${lang}로 확인된 글이 없어요` : '이렇게 뽑혀요';
  const dose = w && <><p className="ph-when">{w.when}</p><p className="ph-each">{w.each}</p><p>{w.days}</p></>;
  const list = w && <><ul>{w.pills.map(([n, use, look]) => <li key={n}><b>{n}</b><span>{use}</span><small>{look}</small></li>)}</ul><p className="ph-care"><Icon name="info" size={20} /><span>{w.care}</span></p></>;
  const foot = (n: number) => pages > 1 && <small>{n} / {pages}</small>;
  return (
    <States demo={demo} thumb={thumb} more={{ big: '큰 글자', english: '영어', none: '확인된 글 없음', again: '다시 뽑기' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="처방 1042번, 김하늘 님" title={say} sub={send.done ? (again ? '앞에 뽑은 것은 버려 주세요' : '봉지의 이름과 약을 한 번 더 봐 주세요') : !w ? '기계가 옮긴 글은 붙이지 않아요. 한국어로 뽑고 말로 설명해 주세요' : `${pages}장`} />
        <Off demo={demo} text="약국 안 프린터로는 뽑을 수 있어요." />
        {!thumb && !send.done && <><Chips legend="글자 크기" all={['보통', '큰 글자']} on={[big ? '큰 글자' : '보통']} onPick={(v) => setBig(v === '큰 글자')} /><Sel label="봉지에 쓸 말" value={lang} all={['한국어', 'English', '中文']} onChange={setLang} /></>}
        {w && <div className="ph-sheets" data-big={big ? '' : undefined} lang={w.lang}><article className="ph-sheet" aria-label="약봉지 앞"><h4>김하늘</h4>{dose}{!big && list}{foot(1)}</article>{big && <article className="ph-sheet" aria-label="약봉지 뒤"><h4>김하늘</h4>{list}{foot(2)}</article>}</div>}
        {!thumb && !w && <button className="wc-btn is-outline tw-start" onClick={() => { setLang('한국어'); see(title); }}>한국어로 바꾸기</button>}
        {!thumb && w && !send.done && <>{again && <Line icon="info" warn>오전 10시 40분에 한 번 뽑았어요. 다시 뽑으면 앞의 것은 버려 주세요</Line>}{send.failed && <Line icon="error" warn>프린터에 종이가 걸렸어요. 고른 것은 그대로 있어요</Line>}<button className="wc-btn is-filled tw-start" aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) send.go(); }}><Icon name="print" size={20} />{send.busy ? '뽑는 중' : send.failed || again ? '다시 뽑기' : '뽑기'}</button></>}
        <Hush thumb={thumb}>{send.done ? say : !w ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 복약 설명 ── */

type Talk = { t: string; say: string; ask: string; again: string };
const TALKS: Talk[] = [
  { t: '언제 먹는지', say: '아침, 점심, 저녁을 먹고 나서 한 봉지씩 드세요.', ask: '집에서 하루 동안 어떻게 드실지 말해 주시겠어요?', again: '밥을 먹은 뒤에 한 봉지예요. 하루에 세 번, 밥 세 번에 하나씩이에요.' },
  { t: '잊었을 때', say: '한 번 잊어도 두 봉지를 한꺼번에 드시지 마세요.', ask: '점심 약을 저녁에 떠올리면 어떻게 하시겠어요?', again: '저녁에는 저녁 것 한 봉지만 드세요. 잊은 것은 남겨 두세요.' },
  { t: '전화할 때', say: '온몸이 가렵거나 숨쉬기 힘들면 바로 119에 전화하세요.', ask: '어떤 때 전화하실지 말해 주시겠어요?', again: '두 가지만 기억하세요. 온몸이 가려울 때, 숨이 찰 때예요.' },
];

/** 하나 말하고 바로 되묻는다. 시험이 아니라 설명이 잘 됐는지 본다. 다르게 알면 다른 말로 다시 말한다. */
export function MedicineCounsel({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [step, setStep] = useState<'tell' | 'ask' | 'again'>('tell');
  const [quit, setQuit] = useState(false);
  const [note, setNote] = useState('');
  const demo = useDemoState((s) => { setAt(s === 'done' ? 3 : 0); setStep(s === 'ask' ? 'ask' : s === 'again' ? 'again' : 'tell'); setQuit(s === 'quit'); setNote(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const x = TALKS[at], end = !x || quit;
  const move = (n: number, s: typeof step) => { setAt(n); setStep(s); see(title); };
  const say = quit ? '적은 글을 드려요' : !x ? '세 가지를 모두 나눴어요' : step === 'ask' ? x.ask : step === 'again' ? x.again : x.say;
  return (
    <States demo={demo} thumb={thumb} more={{ ask: '되묻기', again: '다시 말하기', quit: '듣지 않겠다고 함', done: '마침' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} big={!end} over={end ? '김하늘 님' : `${at + 1} / ${TALKS.length}, ${x.t}${step === 'ask' ? ', 되묻기' : step === 'again' ? ', 다른 말로 다시' : ''}`} title={say} sub={quit ? '설명은 언제든 다시 들을 수 있다고 말해 주세요' : !x ? '궁금한 것이 더 있는지 물어봐 주세요' : step === 'ask' ? '"제가 잘 설명했는지 보려고요"라고 먼저 말해 주세요' : undefined} />
        <Off demo={demo} text="설명할 글은 기기에 있어요. 그대로 쓸 수 있어요." />
        {!end && !thumb && (step === 'ask' ? <div className="wc-row"><button className="wc-btn is-filled" onClick={() => move(at + 1, 'tell')}>제대로 말했어요</button><button className="wc-btn is-outline" onClick={() => move(at, 'again')}>다른 말로 다시 말하기</button></div>
          : <div className="wc-row"><button className="wc-btn is-filled" onClick={() => move(at, 'ask')}>말했어요. 되묻기</button><button className="wc-btn is-text" onClick={() => { setQuit(true); see(title); }}>듣지 않겠다고 해요</button></div>)}
        <ol className="ph-talks">{TALKS.map((t, i) => <li key={t.t} data-on={!end && i === at ? '' : undefined}><span className="ai-grow"><b>{t.t}</b>{end && <small>{t.say}</small>}</span>{quit ? <Mark icon="description">글로 드림</Mark> : i < at ? <Mark state="ok" icon="check">나눔</Mark> : i === at ? <Mark icon="chat_bubble">지금</Mark> : <Mark icon="schedule">아직</Mark>}</li>)}</ol>
        {end && !thumb && <><Field label="환자가 궁금해한 것" rows={2} value={note} onChange={setNote} hint="없으면 비워 두세요. 잘 모른다고 적지 않아요" /><button className="wc-btn is-outline tw-start" onClick={() => { setQuit(false); setNote(''); move(0, 'tell'); }}>처음부터 다시 설명하기</button></>}
        {!end && !thumb && <p className="wc-muted">병 이름은 소리 내어 말하지 말고 화면으로 보여 주세요.</p>}
      </div>
    </States>
  );
}

/* ── 겹치는 약 보기 ── */

type Med = { id: string; t: string; from: string; has?: string[] };
const TAKE: Med[] = [{ id: 'a', t: '솔미정 10mg', from: '푸른의원, 12월 21일', has: ['솔미산'] }, { id: 'b', t: '가루비정 5mg', from: '푸른의원, 12월 21일', has: ['가루빌'] }];
const BUY: Med = { id: 'n', t: '솔솔 감기약', from: '지금 사려는 약', has: ['솔미산', '단비놀'] };

/** 같은 성분이 든 약을 묶어 맨 위에 둔다. 모르는 약은 모른다고 쓰고, 먹어도 된다고 하지 않는다. */
export function MedicineOverlap({ thumb = false }: P = {}) {
  const [list, setList] = useState([...TAKE, BUY]);
  const [name, setName] = useState('');
  const [bad, setBad] = useState(false);
  const [asked, setAsked] = useState(false);
  const demo = useDemoState((s) => { setList(s === 'none' ? [TAKE[1], BUY] : s === 'unknown' ? [TAKE[1], { id: 'u', t: '이름 모를 흰 알약', from: '집에 있던 약' }, BUY] : [...TAKE, BUY]); setName(''); setBad(false); setAsked(false); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const all = [...new Set(list.flatMap((m) => m.has ?? []))], twice = all.map((k) => ({ k, in: list.filter((m) => m.has?.includes(k)) })).filter((g) => g.in.length > 1), dark = list.filter((m) => !m.has);
  const add = () => { if (!name.trim()) { setBad(true); box.current?.focus(); return; } setList([...list, { id: `x${list.length}`, t: name.trim(), from: '직접 쓴 약' }]); setName(''); setAsked(false); see(title); };
  const say = twice.length ? `같은 성분이 든 약이 있어요: ${twice.map((g) => g.k).join(', ')}` : dark.length ? `성분을 모르는 약 ${dark.length}가지` : '적힌 성분 가운데 겹치는 것은 없어요';
  return (
    <States demo={demo} thumb={thumb} more={{ unknown: '성분을 모름', none: '겹치는 것 없음' }} show={{ loading: <Loading what="먹는 약" title="겹치는 약" />, empty: <Message heading="겹치는 약" icon="info" title="먹는 약을 아직 적지 않았어요" text="약봉지를 보고 하나씩 더해 주세요." />, offline: null, error: <LoadError what="먹는 약을" heading="겹치는 약" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`먹는 약과 사려는 약 ${list.length}가지`} title={say} sub={twice.length ? '사기 전에 약사에게 물어봐 주세요. 먹던 약을 혼자 끊지 마세요' : dark.length ? '겹치는지 알 수 없어요. 약을 가져와 보여 주세요' : '함께 먹어도 되는지는 약사에게 물어봐 주세요'} />
        <Off demo={demo} text="기기에 있는 목록으로 봐요. 새로 받은 약이 빠졌을 수 있어요." />
        {twice.map((g) => <section key={g.k} className="ai-box ph-twice"><h4><Icon name="content_copy" size={20} />{josa(g.k, '이/가')} 든 약 {g.in.length}가지</h4><ul>{g.in.map((m) => <li key={m.id}><b>{m.t}</b><small>{m.from}</small></li>)}</ul></section>)}
        <section><h4>모두 보기</h4><ul className="ai-list">{list.map((m) => <li key={m.id} className="lv-wrap"><span className="ai-grow"><b>{m.t}</b><small>{m.from}</small><small>{m.has ? `성분: ${m.has.join(', ')}` : '성분을 몰라요'}</small></span>{!m.has && <Mark state="warn" icon="help">모름</Mark>}{!thumb && m.id !== 'n' && <button className="wc-btn is-text" aria-label={`${m.t}, 목록에서 빼기`} onClick={() => { setList(list.filter((y) => y.id !== m.id)); setAsked(false); see(title); }}>목록에서 빼기</button>}</li>)}</ul></section>
        {!thumb && <><div className="wc-row ph-add"><Field label="더할 약 이름" at={box} value={name} onChange={(v) => { setName(v); setBad(false); }} err={bad && '약봉지에 적힌 이름을 써 주세요'} /><button className="wc-btn is-outline" onClick={add}>더하기</button></div>
          {asked ? <Line icon="check">목록을 새봄약국에 보냈어요. 답이 오면 알려 드려요</Line> : <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} onClick={() => { setAsked(true); see(title); }}>약사에게 목록을 보내 묻기</button>}<p className="wc-muted">목록은 이 기기에만 있어요. 누르기 전에는 보내지 않아요.</p></>}
        <Hush thumb={thumb}>{asked ? '약사에게 물어봤어요' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 따로 세는 약 ── */

const LOCK = [{ id: 'a', t: '고요정 2mg', book: 48 }, { id: 'b', t: '잔잔정 1mg', book: 30 }];
const STAFF = ['', '가람 약사', '나래 약사', '다솜 약사'];

/** 센 뒤에 장부를 보인다. 다르면 한 번 더 세고, 그래도 다르면 차이를 그대로 남긴다. */
export function ControlledCount({ thumb = false, tell = '약국장과 보건소에 12월 30일까지 알려요' }: P & { /** 알릴 곳과 때. 규칙에서 받아 넣는다 */ tell?: string } = {}) {
  const [who, setWho] = useState(['가람 약사', '나래 약사']);
  const [n, setN] = useState<Record<string, string>>({ a: '', b: '' });
  const [round, setRound] = useState(0);
  const [open, setOpen] = useState(false);
  const [why, setWhy] = useState('');
  const [done, setDone] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), two = useRef<HTMLSelectElement>(null), box = useRef<HTMLDivElement>(null), text = useRef<Box>(null);
  const demo = useDemoState((s) => { const off = s === 'differs' || s === 'again' || s === 'left'; setWho(s === 'same' ? ['가람 약사', '가람 약사'] : ['가람 약사', '나래 약사']); setBad(s === 'same' ? 'who' : ''); setN(off ? { a: '48', b: '29' } : s === 'done' ? { a: '48', b: '30' } : { a: '', b: '' }); setRound(s === 'again' || s === 'left' ? 2 : off || s === 'done' ? 1 : 0); setOpen(off || s === 'done'); setDone(s === 'done' || s === 'left'); setWhy(s === 'left' ? '두 번 세어도 한 알이 모자라요. 오늘 내준 것을 다시 살펴요.' : ''); });
  const gap = (id: string) => Number(n[id]) - LOCK.find((x) => x.id === id)!.book, off = open ? LOCK.filter((x) => gap(x.id)) : [];
  const go = () => { const m = !who[0] || !who[1] || who[0] === who[1] ? 'who' : LOCK.find((x) => !n[x.id])?.id ?? ''; setBad(m); if (m === 'who') two.current?.focus(); else if (m) box.current?.querySelectorAll('input')[LOCK.findIndex((x) => x.id === m)]?.focus(); else { setRound(round + 1); setOpen(true); see(title); } };
  const again = () => { setN({ ...n, ...Object.fromEntries(off.map((x) => [x.id, ''])) }); setOpen(false); see(title); };
  const end = () => { if (off.length && !why.trim()) { setBad('why'); text.current?.focus(); return; } setDone(true); see(title); };
  const say = done ? (off.length ? '차이를 그대로 남겼어요' : '장부와 같아요. 다 셌어요') : !open ? (round ? '다른 약만 한 번 더 세요' : '약을 세고 적어요') : off.length ? `장부와 다른 약 ${off.length}가지` : '센 수가 장부와 같아요';
  return (
    <States demo={demo} thumb={thumb} more={{ same: '같은 사람', differs: '다름', again: '두 번 세어도 다름', left: '차이를 남김', done: '같음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="잠가 두는 약, 12월 28일 오후 6시" title={say} sub={done ? (off.length ? tell : `${who[0]}, ${who[1]}`) : !open ? '장부의 수는 센 뒤에 보여요' : off.length && round < 2 ? '한 번 더 세어 주세요' : off.length ? '장부를 고치지 말고 본 것을 적어 주세요' : undefined} />
        <Off demo={demo} text="인터넷이 없어도 셀 수 있어요. 적은 것은 기기에 남아요." />
        {!open && !thumb && <><div className="ph-two"><Sel label="세는 사람" value={who[0]} all={STAFF.map((x) => [x, x || '골라 주세요'])} onChange={(v) => { setWho([v, who[1]]); setBad(''); }} /><Sel label="함께 보는 사람" at={two} value={who[1]} all={STAFF.map((x) => [x, x || '골라 주세요'])} onChange={(v) => { setWho([who[0], v]); setBad(''); }} err={bad === 'who' && '세는 사람과 다른 사람을 골라 주세요'} /></div>
          <div ref={box} className="ph-two">{LOCK.map((x) => <Field key={x.id} label={`${x.t}, 센 수`} unit="알" short value={n[x.id]} onChange={(v) => { setN({ ...n, [x.id]: digits(v).slice(0, 4) }); setBad(''); }} err={bad === x.id && '센 수를 써 주세요'} />)}</div><button className="wc-btn is-filled tw-start" onClick={go}>장부와 견주기</button></>}
        {(open || thumb) && <ul className="ph-pairs">{LOCK.map((x) => { const d = open ? gap(x.id) : 0; return <li key={x.id} data-bad={d ? '' : undefined}><div className="dk-top"><h4>{x.t}</h4>{!open ? <Mark icon="schedule">아직</Mark> : d ? <Mark state="bad" icon="priority_high">{`${Math.abs(d)}알 ${d < 0 ? '모자라요' : '많아요'}`}</Mark> : <Mark state="ok" icon="check">같음</Mark>}</div>{open && <Kv rows={[['센 수', `${n[x.id]}알`], ['장부', `${x.book}알`]]} />}</li>; })}</ul>}
        {open && !done && !thumb && (off.length && round < 2 ? <button className="wc-btn is-filled tw-start" onClick={again}>다른 약만 다시 세기</button> : <>{off.length > 0 && <Field label="본 것" rows={3} at={text} value={why} onChange={(v) => { setWhy(v); setBad(''); }} hint="아는 것만 써 주세요. 누가 그랬다고 짐작해 쓰지 않아요" err={bad === 'why' && '차이에 대해 본 것을 써 주세요'} />}<button className="wc-btn is-filled tw-start" onClick={end}>{off.length ? '차이를 그대로 남기기' : '세기 마치기'}</button></>)}
        {done && why && <Kv rows={[['세고 본 사람', who.join(', ')], ['본 것', why]]} />}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 안 먹는 약 버리기 ── */

const WAYS: Record<string, { how: string[]; post: boolean; no: string }> = {
  알약: { how: ['종이 상자와 포장을 빼고 알만 모아요', '비닐봉지에 넣고 새지 않게 막아요'], post: true, no: '' },
  가루약: { how: ['포장을 뜯지 않고 그대로 모아요', '봉지에 한데 넣고 막아요'], post: true, no: '' },
  물약: { how: ['한 병에 모아요', '새지 않게 뚜껑을 꼭 닫아요'], post: false, no: '물약은 우체통에 넣으면 안 돼요. 새어서 편지가 젖어요' },
  '연고와 안약': { how: ['종이 상자만 빼요', '용기째 그대로 가져가요'], post: false, no: '우체통에 넣어도 되는지는 주민센터에 물어봐 주세요' },
};
type Spot = { id: string; t: string; far: string; open: string; shut?: boolean; post?: boolean };
const SPOTS: Spot[] = [{ id: 'a', t: '새봄동 주민센터', far: '걸어서 6분', open: '오늘 오후 6시까지' }, { id: 'b', t: '푸른구 보건소', far: '버스로 12분', open: '오늘 오후 6시까지' }, { id: 'c', t: '새봄사거리 우체통', far: '걸어서 3분', open: '봉투 겉에 "폐의약품"이라고 써요', post: true }];

/** 약의 모양을 먼저 고르고 그 약에 맞는 길만 보인다. 받는 곳은 지역마다 다르다고 알린다. */
export function MedicineDisposal({ thumb = false }: P = {}) {
  const [kind, setKind] = useState('알약');
  const [wiped, setWiped] = useState(false);
  const [done, setDone] = useState(false);
  const demo = useDemoState((s) => { setKind(s === 'liquid' ? '물약' : '알약'); setWiped(false); setDone(s === 'done'); });
  const title = useRef<HTMLHeadingElement>(null);
  const w = WAYS[kind], shut = demo.is('shut'), none = demo.is('nowhere');
  const spots = (none ? [] : SPOTS).filter((x) => w.post || !x.post).map((x) => (shut && !x.post ? { ...x, shut: true, open: '오늘은 닫았어요. 내일 오전 9시에 열어요' } : x)).sort((x, y) => Number(!!x.shut) - Number(!!y.shut));
  const say = done ? '잘 버렸어요' : `${josa(kind, '은/는')} 이렇게 버려요`;
  return (
    <States demo={demo} thumb={thumb} more={{ liquid: '물약', shut: '오늘 닫음', nowhere: '가까운 곳 없음', done: '버림' }} show={{ loading: <Loading what="버릴 곳" title="안 먹는 약 버리기" />, offline: null, error: <LoadError what="버릴 곳을" heading="안 먹는 약 버리기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="안 먹는 약" title={say} sub={done ? '약 상자를 여섯 달에 한 번 살펴보면 좋아요' : '하수구나 변기, 쓰레기봉투에 버리지 않아요'} />
        <Off demo={demo} text="버리는 법은 볼 수 있어요. 여는 때는 어제 받은 것이에요." />
        {!done && <><Chips legend="약의 모양" all={Object.keys(WAYS)} on={[kind]} onPick={setKind} />
          <ol className="ph-how">{[...w.how, '겉에 있는 이름과 병원 이름을 지워요'].map((x) => <li key={x}>{x}</li>)}</ol>
          {w.no && <Line icon="block" warn>{w.no}</Line>}
          <section><h4>버릴 곳</h4>{spots.length ? <ul className="ai-list">{spots.map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.t}</b><small>{x.far}</small><small>{x.open}</small></span>{x.shut ? <Mark state="warn" icon="schedule">오늘 닫음</Mark> : <Mark state="ok" icon={x.post ? 'mail' : 'check'}>{x.post ? '언제나' : '열려 있음'}</Mark>}</li>)}</ul> : <p>가까운 곳을 찾지 못했어요. 120이나 주민센터에 물어봐 주세요.</p>}<small>지역마다 달라요. 가기 전에 전화로 물어봐 주세요.</small></section>
          {!thumb && <><Check on={wiped} onFlip={() => setWiped(!wiped)} title="겉의 이름을 지웠어요" /><button className="wc-btn is-filled tw-start" onClick={() => { setDone(true); see(title); }}>버리고 왔어요</button></>}</>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setDone(false); setWiped(false); see(title); }}>다른 약 버리기</button>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

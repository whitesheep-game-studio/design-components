import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Sel, pct } from './club';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { useSend } from './send';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './pharmacy.css';
import './garage.css';

/*
 * WSDS 1.36.0 자동차 정비소 8종.
 * 차와 값, 코드와 사람은 지어낸 예시다. 화면은 적고 묻는 것을 돕고 고장의 판단은 정비사가 한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
const won = (n: number) => `${comma(n)}원`;
const CAR = '12가 3456, 하늘색 소형차';

/* ── 차 맡기기 ── */

const SIDES = ['', '앞 범퍼', '왼쪽 앞문', '오른쪽 뒷문', '뒤 범퍼', '앞유리'], KINDS = ['긁힘', '찌그러짐', '금이 감'];
const WHEN = ['처음 출발할 때', '멈출 때', '빨리 달릴 때', '늘 그래요'];
const LEFT = ['블랙박스 카드', '우산', '아이 의자'];

/** 손님의 말을 그대로 두고, 있던 흠은 함께 보고 남긴다. 흠이 없어도 없다고 적는다. */
export function CarIntake({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'write' | 'show'>('write');
  const [said, setSaid] = useState('멈출 때 앞에서 끼익 소리가 나요');
  const [when, setWhen] = useState(['멈출 때']);
  const [hurt, setHurt] = useState<string[]>(['뒤 범퍼, 긁힘']);
  const [none, setNone] = useState(false);
  const [side, setSide] = useState('');
  const [kind, setKind] = useState(KINDS[0]);
  const [left, setLeft] = useState(['우산']);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), text = useRef<Box>(null), pick = useRef<HTMLSelectElement>(null);
  const demo = useDemoState((s) => { setStep(['show', 'done', 'failed'].includes(s) ? 'show' : 'write'); const blank = s === 'blank'; setSaid(blank ? '' : '멈출 때 앞에서 끼익 소리가 나요'); setWhen(blank ? [] : ['멈출 때']); setHurt(blank || s === 'clean' ? [] : ['뒤 범퍼, 긁힘']); setNone(s === 'clean'); setSide(''); setLeft(blank ? [] : ['우산']); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const add = () => { if (!side) { setBad('side'); pick.current?.focus(); return; } const v = `${side}, ${kind}`; if (!hurt.includes(v)) setHurt([...hurt, v]); setNone(false); setSide(''); setBad(''); };
  const go = () => { const m = !said.trim() ? 'said' : !hurt.length && !none ? 'hurt' : ''; setBad(m); if (m === 'said') text.current?.focus(); else if (m) pick.current?.focus(); else { setStep('show'); see(title); } };
  const say = done ? '차를 맡았어요' : step === 'show' ? '손님과 함께 읽어 주세요' : '차를 받으며 적어요';
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '쓰기 전', clean: '흠 없음', show: '손님 확인', done: '맡음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={done ? '12월 28일 오전 9시 40분, 손님과 정비소가 같은 글을 가졌어요' : step === 'show' ? '맞으면 손님이 맡기기를 눌러요' : '달린 거리 48,210km'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 맡길 수 있어요." />
        {step === 'write' ? <>
          <Field label="손님이 한 말" rows={2} at={text} value={said} onChange={(v) => { setSaid(v); setBad(''); }} hint="들은 그대로 써 주세요. 고장 이름으로 바꾸지 않아요" err={bad === 'said' && '손님이 한 말을 써 주세요'} />
          <Chips legend="언제 그런가요?" all={WHEN} on={when} onPick={(v) => setWhen(flip(when, v))} />
          <section className="ai-box fa-form"><h4>맡길 때 있던 흠</h4>
            {hurt.length > 0 && <ul className="ai-list">{hurt.map((x) => <li key={x} className="lv-wrap"><span className="ai-grow"><b>{x}</b></span>{!thumb && <button className="wc-btn is-text" aria-label={`${x}, 빼기`} onClick={() => { setHurt(hurt.filter((y) => y !== x)); see(pick); }}>빼기</button>}</li>)}</ul>}
            {!thumb && <><div className="gg-hurt"><Sel label="자리" at={pick} value={side} all={SIDES.map((x) => [x, x || '골라 주세요'])} onChange={(v) => { setSide(v); setBad(''); }} err={bad === 'side' ? '자리를 골라 주세요' : bad === 'hurt' && '흠을 더하거나 없다고 적어 주세요'} /><Sel label="모양" value={kind} all={KINDS} onChange={setKind} /><button className="wc-btn is-outline" onClick={add}><Icon name="add" size={20} />흠 더하기</button></div>
              {!hurt.length && <Check on={none} onFlip={() => { setNone(!none); setBad(''); }} title="함께 봤고 흠이 없어요" />}</>}</section>
          {!thumb && <><Chips legend="차에 두고 가는 것" all={LEFT} on={left} onPick={(v) => setLeft(flip(left, v))} /><Line icon="info">지갑과 귀한 물건은 가져가시라고 말해 주세요</Line><button className="wc-btn is-filled tw-start" onClick={go}>손님에게 보여 주기</button></>}
        </> : <>
          <blockquote className="gg-quote"><small>손님이 한 말</small><p>{said}</p></blockquote>
          <Kv rows={[['언제', when.join(', ') || '적지 않음'], ['있던 흠', hurt.join(' / ') || '함께 봤고 없음'], ['두고 가는 것', left.join(', ') || '없음'], ['연락', '고치기 전에 전화로 물어봐요']]} />
          {!thumb && !done && <>{send.failed && <Line icon="error" warn>맡기지 못했어요. 적은 것은 그대로 있어요</Line>}<div className="wc-row"><Go send={send} demo={demo} label="맞아요. 맡기기" busy="맡기는 중" again="다시 맡기기" onGo={() => send.go()} /><button className="wc-btn is-text" onClick={() => { setStep('write'); send.reset(); see(title); }}>고치기</button></div></>}
        </>}
        <Hush thumb={thumb}>{step === 'write' ? (hurt.length ? `적은 흠 ${hurt.length}곳` : '') : say}</Hush>
      </div>
    </States>
  );
}

/* ── 정비 견적서 ── */

type Job = { id: string; t: string; why: string; part: number; work: number; how: 'now' | 'soon' | 'later' };
const JOBS: Job[] = [{ id: 'a', t: '앞 브레이크 패드', why: '남은 두께 2mm. 3mm부터 바꿔요', part: 78000, work: 40000, how: 'now' }, { id: 'b', t: '엔진오일', why: '간 지 9,800km. 10,000km마다 갈아요', part: 45000, work: 15000, how: 'soon' }, { id: 'c', t: '와이퍼', why: '닦인 자리에 줄이 남아요', part: 18000, work: 0, how: 'later' }];
const PARTS = [{ k: 'new', title: '새 부품', note: '78,000원, 1년 동안 다시 봐 드려요', cost: 78000 }, { k: 're', title: '다시 만든 부품', note: '52,000원, 6달 동안 다시 봐 드려요', cost: 52000 }, { k: 'used', title: '쓰던 부품', note: '이 부품은 닳는 것이라 쓰던 것을 쓰지 않아요', cost: 0, off: true }];
const Rush = ({ how }: { how: Job['how'] }) => (how === 'now' ? <Mark state="bad" icon="priority_high">지금</Mark> : how === 'soon' ? <Mark state="warn" icon="schedule">곧</Mark> : <Mark icon="schedule">나중에 해도 돼요</Mark>);

/** 부품값과 품값을 가른다. 처음에는 아무것도 고르지 않고, 고른 것만 더한다. */
export function RepairEstimate({ thumb = false }: P = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [part, setPart] = useState('new');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), list = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { setOn(['some', 'done', 'failed'].includes(s) ? ['a', 'b'] : []); setPart('new'); setBad(false); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), old = demo.is('old');
  const cost = (x: Job) => (x.id === 'a' ? PARTS.find((p) => p.k === part)!.cost : x.part), mine = JOBS.filter((x) => on.includes(x.id)), rest = JOBS.filter((x) => !on.includes(x.id));
  const parts = mine.reduce((n, x) => n + cost(x), 0), work = mine.reduce((n, x) => n + x.work, 0);
  const go = () => { if (!mine.length) { setBad(true); list.current?.querySelector('input')?.focus(); return; } send.go(); };
  const say = done ? `${mine.length}가지를 맡겼어요` : old ? '날이 지난 견적이에요' : '고칠 것을 골라 주세요';
  return (
    <States demo={demo} thumb={thumb} more={{ some: '고름', old: '날이 지남', done: '맡김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={done ? '더 고칠 것이 나오면 먼저 물어봐요' : old ? '12월 20일까지였어요. 값이 바뀌었을 수 있어요' : '12월 31일까지 이 값이에요. 고르지 않은 것은 고치지 않아요'} />
        <Off demo={demo} text="견적은 볼 수 있어요. 이어지면 맡길 수 있어요." />
        <ul ref={list} className="ph-pairs">{(done ? mine : JOBS).map((x) => <li key={x.id}>
          {done || old || thumb ? <div className="dk-top"><h4>{x.t}</h4><Rush how={x.how} /></div> : <Check on={on.includes(x.id)} onFlip={() => { setOn(flip(on, x.id)); setBad(false); }} title={x.t} note={x.why} end={<Rush how={x.how} />} />}
          {!done && (old || thumb) && <p className="wc-muted">{x.why}</p>}
          <Kv rows={[['부품', x.id === 'a' ? `${won(cost(x))}, ${PARTS.find((p) => p.k === part)!.title}` : won(x.part)], ['품값', x.work ? won(x.work) : '없음']]} />
          {x.id === 'a' && on.includes('a') && !done && !old && !thumb && <Choose legend="앞 브레이크 패드에 쓸 부품" on={part} onPick={setPart} ways={PARTS} />}</li>)}</ul>
        {bad && <small className="cr-warn" role="alert">하나라도 골라 주세요. 모두 하지 않으려면 그냥 닫아도 돼요</small>}
        {!old && <p className="gg-sum"><span>{mine.length ? `고른 ${mine.length}가지. 부품 ${won(parts)}, 품값 ${won(work)}` : '아직 고르지 않았어요'}</span><b>{won(parts + work)}</b></p>}
        {done && rest.length > 0 && <Line icon="schedule">{`이번에 하지 않는 것: ${rest.map((x) => x.t).join(', ')}`}</Line>}
        {!thumb && !done && (old ? <button className="wc-btn is-filled tw-start" onClick={demo.back}>견적 다시 받기</button> : <>{send.failed && <Line icon="error" warn>맡기지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="고른 것만 맡기기" busy="맡기는 중" again="다시 맡기기" onGo={go} /></>)}
        <Hush thumb={thumb}>{done ? say : mine.length ? `모두 ${won(parts + work)}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 더 고칠 것 묻기 ── */

const FIRST = 178000, MORE = 65000;

/** 답이 오기 전에는 그 일만 멈춘다. 안 하기도 같은 크기고, 답이 없으면 하지 않는다. */
export function ExtraRepair({ thumb = false }: P = {}) {
  const [way, setWay] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setWay(({ yes: 'yes', no: 'no', call: 'call', failed: 'yes' } as Record<string, string>)[s] ?? ''); setBad(false); send.reset(); });
  const send = useSend(demo, title), quiet = demo.is('quiet'), done = send.done || quiet || demo.is('yes', 'no', 'call');
  const go = () => { if (!way) { setBad(true); first(area); return; } send.go(); };
  const say = !done ? '고치다가 하나가 더 나왔어요' : quiet ? '답이 없어서 하지 않았어요' : way === 'yes' ? '브레이크 호스도 바꿔요' : way === 'no' ? '맡긴 것만 고쳐요' : '정비사가 곧 전화해요';
  return (
    <States demo={demo} thumb={thumb} more={{ yes: '함께 고침', no: '고치지 않음', call: '전화 부탁', quiet: '답이 없음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={!done ? '답하기 전에는 이것만 멈춰요. 맡긴 일은 이어서 해요' : quiet ? '오후 6시까지 기다렸어요. 다음에 말해 주셔도 돼요' : way === 'yes' ? '내일 오전 11시에 찾을 수 있어요' : way === 'no' ? '오늘 오후 5시에 찾을 수 있어요' : '10분 안에 걸게요. 그동안 이것은 멈춰요'} />
        <Off demo={demo} text="답을 보낼 수 없어요. 정비소에 전화해 주세요." />
        <section className="ai-box"><div className="dk-top"><h4>앞 왼쪽 브레이크 호스</h4><Mark state="warn" icon="priority_high">갈라짐</Mark></div>
          <svg className="gg-photo" viewBox="0 0 420 150" role="img" aria-label="사진: 검은 고무 호스 가운데가 2cm쯤 갈라졌어요"><path d="M20 110 C110 20 180 130 260 70 S370 40 400 60" /><path className="crack" d="M206 84 l12 -8 l-4 14 l14 -8" /><circle cx="216" cy="84" r="30" /></svg>
          <p>고무가 2cm쯤 갈라졌어요. 아직 새지는 않아요. 언제 샐지는 알 수 없어요.</p></section>
        <Kv rows={[['맡긴 값', won(FIRST)], ['더할 값', `${won(MORE)} (부품 35,000원, 품값 30,000원)`], ['모두', <b key="s">{won(done && way !== 'yes' ? FIRST : FIRST + MORE)}{done && way !== 'yes' ? ', 바뀌지 않았어요' : ''}</b>]]} />
        {!done && <Choose legend="어떻게 할까요?" area={area} on={way} onPick={(k) => { setWay(k); setBad(false); }} err={bad && '하나를 골라 주세요'} ways={[{ k: 'yes', title: '함께 고쳐 주세요', note: '내일 오전 11시에 찾아요' }, { k: 'no', title: '맡긴 것만 고쳐 주세요', note: '오늘 오후 5시에 찾아요' }, { k: 'call', title: '전화로 물어볼게요', note: '정비사가 전화해요' }]} />}
        {!done && !thumb && <>{send.failed && <Line icon="error" warn>답을 보내지 못했어요. 이것은 아직 멈춰 있어요</Line>}<Go send={send} demo={demo} label="이대로 답하기" busy="보내는 중" again="다시 보내기" onGo={go} /><p className="wc-muted">오늘 오후 6시까지 답이 없으면 고치지 않아요.</p></>}
        {done && !thumb && <Line icon="check">{quiet ? '12월 28일 오후 6시, 답 없음으로 남겼어요' : '12월 28일 오후 2시 10분, 김하늘 님의 답으로 남겼어요'}</Line>}
        <Hush thumb={thumb}>{done ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 차 점검표 ── */

type See = '' | '괜찮아요' | '곧' | '지금' | '못 봤어요';
type Spot = { id: string; t: string; unit: string; rule: string };
const LOOK: Spot[] = [{ id: 'tire', t: '앞 타이어 홈 깊이', unit: 'mm', rule: '1.6mm까지 쓸 수 있어요' }, { id: 'pad', t: '앞 브레이크 패드', unit: 'mm', rule: '3mm부터 바꿔요' }, { id: 'batt', t: '배터리', unit: 'V', rule: '시동을 끄고 12.4V 이상' }, { id: 'under', t: '차 아래 새는 곳', unit: '', rule: '젖은 자리가 없어야 해요' }];
const SEES: See[] = ['괜찮아요', '곧', '지금', '못 봤어요'];
const sees = (s: See) => (s === '괜찮아요' ? <Mark state="ok" icon="check">괜찮아요</Mark> : s === '곧' ? <Mark state="warn" icon="schedule">곧</Mark> : s === '지금' ? <Mark state="bad" icon="priority_high">지금</Mark> : s ? <Mark icon="help">못 봤어요</Mark> : <Mark icon="schedule">아직</Mark>);
type Seen = Record<string, { s: See; v: string }>;
const FULL: Seen = { tire: { s: '곧', v: '2.4' }, pad: { s: '지금', v: '2' }, batt: { s: '괜찮아요', v: '12.6' }, under: { s: '못 봤어요', v: '비에 젖어 있어서 못 봤어요' } };

/** 곳마다 하나씩 본다. 곧과 지금에는 본 값을, 못 본 곳에는 까닭을 적는다. */
export function CarCheckup({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Seen>({ tire: FULL.tire });
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { setGot(s === 'blank' ? {} : ['full', 'done', 'failed'].includes(s) ? FULL : { tire: FULL.tire }); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const left = LOOK.filter((x) => !got[x.id]?.s), rank = (x: Spot) => SEES.indexOf(got[x.id]?.s) + (got[x.id]?.s === '지금' ? -9 : got[x.id]?.s === '곧' ? -5 : 0), rows = done ? [...LOOK].sort((a, b) => rank(a) - rank(b)) : LOOK;
  const put = (id: string, p: Partial<{ s: See; v: string }>) => { const next = { ...(got[id] ?? { s: '' as See, v: '' }), ...p }; if (p.s && (p.s === '못 봤어요') !== (got[id]?.s === '못 봤어요')) next.v = ''; setGot({ ...got, [id]: next }); setBad(''); };
  const go = () => { const m = LOOK.find((x) => !got[x.id]?.s || (got[x.id].s !== '괜찮아요' && !got[x.id].v.trim())); if (m) { setBad(m.id); const li = box.current?.querySelector(`[data-id=${m.id}]`); (got[m.id]?.s ? li?.querySelector('input') : li?.querySelector('button'))?.focus(); return; } send.go(); };
  const now = LOOK.filter((x) => got[x.id]?.s === '지금').length, say = done ? (now ? `지금 손볼 것 ${now}가지` : '지금 손볼 것은 없어요') : left.length ? `아직 보지 않은 곳 ${left.length}곳` : '네 곳을 모두 적었어요';
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '보기 전', full: '모두 적음', done: '보냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={done ? '손님에게 보냈어요. 가람 정비사, 오전 10시 20분' : '본 곳만 적어요. 못 본 곳은 못 봤다고 남겨요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        <ul ref={box} className="ph-pairs">{rows.map((x) => { const g = got[x.id], s = g?.s ?? ''; return <li key={x.id} data-id={x.id}>
          <div className="dk-top"><h4>{x.t}</h4>{sees(s)}</div>
          {done || thumb ? <p className="wc-muted">{s === '못 봤어요' ? g.v : `${g?.v ? `잰 값 ${g.v}${x.unit}. ` : ''}${x.rule}`}</p> : <><Chips legend={`${josa(x.t, '은/는')} 어떤가요?`} all={SEES} on={[s]} onPick={(v) => put(x.id, { s: v as See })} err={bad === x.id && !s && '본 대로 골라 주세요'} />
            {s && (s === '못 봤어요' || !x.unit ? s !== '괜찮아요' && <Field label={`${x.t}, ${s === '못 봤어요' ? '못 본 까닭' : '본 것'}`} value={g.v} onChange={(v) => put(x.id, { v })} err={bad === x.id && (s === '못 봤어요' ? '왜 못 봤는지 써 주세요' : '본 것을 써 주세요')} /> : <Field label={`${x.t}, 잰 값`} unit={x.unit} value={g.v} onChange={(v) => put(x.id, { v: v.replace(/[^\d.]/g, '').slice(0, 5) })} hint={x.rule} err={bad === x.id && `잰 값을 써 주세요. ${x.rule}`} />)}</>}</li>; })}</ul>
        {!done && !thumb && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 적은 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="손님에게 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 차 올리기 전 확인 ── */

const PADS = ['왼쪽 앞', '오른쪽 앞', '왼쪽 뒤', '오른쪽 뒤'], NOBODY = '차 안과 아래에 사람이 없어요';
const STEPS = ['무게 보기', '받치는 자리 보기', '조금 올려 흔들기', '잠금에 걸기'];

/** 한 걸음씩 간다. 무겁거나 무게를 모르면 멈추고, 흔들어 움직이면 내려서 처음부터 다시 한다. 리프트를 움직이지 않는다. */
export function LiftCheck({ thumb = false, max = 3500 }: P & { /** 리프트가 드는 무게(kg) */ max?: number } = {}) {
  const [at, setAt] = useState(0);
  const [saw, setSaw] = useState<string[]>([]);
  const [slid, setSlid] = useState(false);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setAt(({ pads: 1, shake: 2, lock: 3, done: 4 } as Record<string, number>)[s] ?? 0); setSaw([]); setSlid(s === 'slid'); setBad(false); });
  const kg = demo.is('unknown') ? 0 : demo.is('heavy') ? 3900 : 1650, stop = !at && (!kg || kg > max), done = at === 4;
  const move = (n: number) => { setAt(n); setBad(false); setSlid(false); see(title); };
  const pads = () => { if (saw.length < 5) { setBad(true); box.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus(); } else move(2); };
  const fall = () => { setAt(0); setSaw([]); setSlid(true); see(title); };
  const say = slid ? '차를 내리고 처음부터 다시 봐요' : stop ? (kg ? '이 리프트로 올릴 수 없어요' : '차 무게를 먼저 찾아 주세요') : done ? '네 가지를 확인했어요' : `${at + 1} / 4, ${STEPS[at]}`;
  const body = (i: number) => i === 0 ? <><Kv rows={[['차 무게', kg ? `${comma(kg)}kg` : '모름'], ['리프트가 드는 무게', `${comma(max)}kg까지`]]} />{!thumb && (stop ? <Line icon="block" warn>{kg ? `${comma(kg - max)}kg 더 무거워요. 다른 리프트를 써 주세요` : '차 문 안쪽 표나 등록증에서 찾아 주세요. 짐작해 올리지 않아요'}</Line> : <button className="wc-btn is-filled tw-start" onClick={() => move(1)}>무게를 봤어요</button>)}</>
    : i === 1 ? <><p>차를 만든 곳의 그림에 나온 자리에 받침이 닿았는지 하나씩 봐 주세요.</p><div ref={box} className="ph-ticks">{[...PADS, NOBODY].map((x) => <Check key={x} on={saw.includes(x)} onFlip={() => { setSaw(flip(saw, x)); setBad(false); }} title={x} />)}</div>{bad && <small className="cr-warn" role="alert">아직 보지 않은 것이 있어요</small>}<button className="wc-btn is-filled tw-start" onClick={pads}>모두 봤어요</button></>
    : i === 2 ? <><p>바퀴가 바닥에서 30cm쯤 뜨면 멈춰요. 범퍼를 밀어 흔들고 받침을 다시 봐요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => move(3)}>움직이지 않았어요</button><button className="wc-btn is-outline" onClick={fall}>받침이 움직였어요</button></div></>
    : <><p>일할 높이까지 올린 뒤 잠금에 내려 걸어요. 걸리는 소리를 듣고 받침을 한 번 더 봐요.</p><Line icon="block" warn>잠금에 걸기 전에는 차 아래로 들어가지 않아요</Line><button className="wc-btn is-filled tw-start" onClick={() => move(4)}>잠금에 걸었어요</button></>;
  return (
    <States demo={demo} thumb={thumb} more={{ pads: '받치는 자리', shake: '흔들기', lock: '잠금', slid: '움직임', heavy: '너무 무거움', unknown: '무게 모름', done: '마침' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`2번 리프트, ${CAR}`} title={say} sub={done ? '가람 정비사, 오전 10시 5분. 일하다가 부품을 떼면 받침을 다시 봐 주세요' : slid ? '받침이 움직이면 고쳐 잡지 말고 완전히 내려요' : '이 화면은 리프트를 움직이지 않아요'} />
        <Off demo={demo} text="인터넷이 없어도 확인할 수 있어요." />
        <ol className="gg-steps">{STEPS.map((t, i) => <li key={t} data-on={i === at && !stop ? '' : undefined} data-stop={i === at && stop ? '' : undefined}><div className="dk-top"><h4>{i + 1}. {t}</h4>{i < at ? <Mark state="ok" icon="check">봤어요</Mark> : i === at ? (stop ? <Mark state="bad" icon="block">멈춤</Mark> : <Mark icon="visibility">지금</Mark>) : <Mark icon="schedule">아직</Mark>}</div>{i === at && !(thumb && i) && body(i)}</li>)}</ol>
        {(at > 0 || slid) && !thumb && <button className="wc-btn is-text tw-start" onClick={() => { setSaw([]); move(0); }}>{done ? '다른 차 확인하기' : '처음부터 다시 보기'}</button>}
      </div>
    </States>
  );
}

/* ── 고장 코드 읽기 ── */

const TRY = [{ id: 'a', t: '선이 빠지거나 벗겨졌는지', how: '눈으로 봐요. 3분' }, { id: 'b', t: '점화 코일을 옆자리와 바꿔 보기', how: '코드가 따라 옮겨 가는지 봐요. 10분' }, { id: 'c', t: '연료가 뿜어지는지 재기', how: '기계로 재요. 20분' }];
const FINE = '괜찮아요', ODD = '이상해요';

/** 코드는 어디를 볼지 알리는 실마리다. 볼 것을 차례로 두고, 지우기 전에 먼저 남긴다. */
export function FaultCode({ thumb = false }: P = {}) {
  const [got, setGot] = useState<Record<string, string>>({});
  const [why, setWhy] = useState('');
  const [step, setStep] = useState<'look' | 'saved' | 'clear' | 'back'>('look');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), text = useRef<Box>(null);
  const demo = useDemoState((s) => { const end = ['found', 'saved', 'clear', 'back'].includes(s); setGot(end ? { a: FINE, b: ODD } : s === 'dark' ? { a: FINE, b: FINE, c: FINE } : {}); setWhy(end && s !== 'found' ? '점화 코일이 뜨거워지면 끊겨요' : ''); setStep(end && s !== 'found' ? (s as 'saved' | 'clear' | 'back') : 'look'); setBad(false); });
  const move = (s: typeof step) => { setStep(s); see(title); };
  const odd = TRY.some((x) => got[x.id] === ODD), all = TRY.every((x) => got[x.id]), strange = demo.is('strange');
  const save = () => { if (!why.trim()) { setBad(true); text.current?.focus(); return; } move('saved'); };
  const say = step === 'back' ? '같은 코드가 돌아왔어요' : step === 'clear' ? '코드를 지웠어요' : step === 'saved' ? '코드와 까닭을 남겼어요' : strange ? '목록에 없는 코드예요' : odd ? '이상한 곳을 찾았어요' : all ? '까닭을 아직 몰라요' : '1번 실린더가 가끔 불이 안 붙어요';
  return (
    <States demo={demo} thumb={thumb} more={{ found: '이상한 곳 찾음', dark: '까닭 모름', saved: '남김', clear: '지움', back: '다시 나옴', strange: '모르는 코드' }} show={{ loading: <Loading what="고장 코드" title="고장 코드 읽기" />, empty: <Message heading="고장 코드 읽기" icon="check" title="나온 코드가 없어요" text="코드가 없어도 고장이 있을 수 있어요. 손님이 한 말을 따라 봐 주세요." />, offline: null, error: <LoadError what="고장 코드를" heading="고장 코드 읽기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={step === 'back' ? '앞에서 찾은 까닭 말고 다른 것이 있을 수 있어요' : step === 'clear' ? '20km쯤 달린 뒤 다시 읽어 주세요' : step === 'saved' ? '이제 고치고 나서 지울 수 있어요' : strange ? '차를 만든 곳의 안내에서 찾아 주세요. 뜻을 짐작해 쓰지 않아요' : '코드는 어디를 볼지 알리는 실마리예요. 바꿀 부품을 말하지는 않아요'} />
        <Off demo={demo} text="읽어 둔 코드로 볼 수 있어요. 새로 읽지는 못해요." />
        <p className="gg-code"><span aria-hidden="true">{strange ? 'K990' : 'K412'}</span><span className="wc-visually-hidden">{strange ? '고장 코드 K 9 9 0' : '고장 코드 K 4 1 2'}</span></p>
        <Kv rows={[['나온 때', '12월 27일 오전 8시 12분, 세 번'], ['그때 모습', '엔진이 차가움, 시속 0km, 1분에 820번 돎'], ...(why && step !== 'look' ? [['찾은 까닭', why] as [string, string]] : [])]} />
        {step === 'look' && !strange && <><section><h4>쉬운 것부터 차례로 봐요</h4><ol className="gg-steps">{TRY.map((x, i) => { const open = TRY.slice(0, i).every((y) => got[y.id]) && !(odd && !got[x.id]); return <li key={x.id} data-on={open && !got[x.id] ? '' : undefined}><div className="dk-top"><span><b>{i + 1}. {x.t}</b><small className="wc-muted"> {x.how}</small></span>{got[x.id] === ODD ? <Mark state="warn" icon="priority_high">이상해요</Mark> : got[x.id] ? <Mark state="ok" icon="check">괜찮아요</Mark> : <Mark icon="schedule">아직</Mark>}</div>{open && !thumb && <Chips legend={`${i + 1}번을 본 결과`} all={[FINE, ODD]} on={[got[x.id] ?? '']} onPick={(v) => { const next: Record<string, string> = { ...got, [x.id]: v }; if (v === ODD) TRY.slice(i + 1).forEach((y) => delete next[y.id]); setGot(next); setBad(false); }} />}</li>; })}</ol></section>
          {odd && !thumb && <><Field label="찾은 까닭" rows={2} at={text} value={why} onChange={(v) => { setWhy(v); setBad(false); }} hint="본 것으로 써 주세요" err={bad && '무엇이 이상했는지 써 주세요'} /><button className="wc-btn is-filled tw-start" onClick={save}>코드와 까닭 남기기</button></>}
          {all && !odd && !thumb && <><Line icon="help">세 가지가 모두 괜찮았어요. 부품을 바꾸기 전에 다른 정비사와 함께 봐 주세요</Line><button className="wc-btn is-outline tw-start" onClick={() => { setGot({}); see(title); }}>처음부터 다시 보기</button></>}</>}
        {step === 'saved' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => move('clear')}>고쳤어요. 코드 지우기</button>}
        {step === 'clear' && !thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => move('back')}>달린 뒤 다시 읽기</button></div>}
        {step === 'back' && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setGot({}); setWhy(''); move('look'); }}>다시 차례로 보기</button>}
        <Hush thumb={thumb}>{step === 'look' && (odd || all) ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 바퀴 조임 확인 ── */

const WHEELS = ['왼쪽 앞', '오른쪽 앞', '왼쪽 뒤', '오른쪽 뒤'], ORDER = [1, 3, 5, 2, 4];
const spot = (n: number) => { const a = ((n - 1) * 72 - 90) * Math.PI / 180; return [100 + Math.cos(a) * 48, 100 + Math.sin(a) * 48]; };

/** 마주 보는 차례로 하나씩 조인다. 맞출 힘은 앱이 넘기고, 모르면 멈춘다. */
export function WheelTorque({ thumb = false, spec = 110, near = 5, again = 100 }: P & { /** 맞출 힘(N·m) */ spec?: number; /** 봐주는 폭 */ near?: number; /** 다시 조일 때까지 달릴 거리(km) */ again?: number } = {}) {
  const [wheel, setWheel] = useState(WHEELS[0]);
  const [got, setGot] = useState<Record<string, number[]>>({});
  const [v, setV] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const ok = Array<number>(5).fill(spec);
  const demo = useDemoState((s) => { setWheel(WHEELS[0]); setGot(s === 'one' ? { [WHEELS[0]]: ok } : s === 'done' ? Object.fromEntries(WHEELS.map((w) => [w, ok])) : ['low', 'high', 'half'].includes(s) ? { [WHEELS[0]]: [spec, spec] } : {}); setV(s === 'low' ? String(spec - 18) : s === 'high' ? String(spec + 22) : ''); setBad(s === 'low' || s === 'high' ? s : ''); });
  const mine = got[wheel] ?? [], full = mine.length === 5, ends = WHEELS.filter((w) => got[w]?.length === 5), done = ends.length === 4, dark = demo.is('unknown'), nut = ORDER[mine.length];
  const put = () => { const n = Number(v); const m = !v ? 'blank' : n < spec - near ? 'low' : n > spec + near ? 'high' : ''; setBad(m); if (m) { box.current?.focus(); return; } setGot({ ...got, [wheel]: [...mine, n] }); setV(''); if (mine.length === 4) see(title); else box.current?.focus(); };
  const say = dark ? '맞출 힘을 먼저 찾아 주세요' : done ? '네 바퀴를 모두 쟀어요' : full ? `${wheel} 바퀴를 마쳤어요` : `${wheel} 바퀴, ${nut}번 나사`;
  const err = bad === 'blank' ? '잰 값을 써 주세요' : bad === 'low' ? `${spec - Number(v)} 모자라요. 다시 조이고 재 주세요` : bad === 'high' ? `${Number(v) - spec} 넘었어요. 풀었다가 손으로 돌려 다시 조여 주세요` : false;
  const next = WHEELS.find((w) => (got[w]?.length ?? 0) < 5);
  return (
    <States demo={demo} thumb={thumb} more={{ half: '조이는 중', low: '모자람', high: '넘음', one: '한 바퀴 마침', unknown: '힘을 모름', done: '모두 마침' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={dark ? '차를 만든 곳의 안내에서 찾아 주세요. 다른 차의 값을 쓰지 않아요' : done ? `손님에게 알려 주세요: ${again}km쯤 달린 뒤 다시 조여요` : `맞출 힘 ${spec}N·m. 바퀴가 뜨거우면 식은 뒤에 재요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 그대로 잴 수 있어요." />
        {!dark && !thumb && <Chips legend="바퀴" all={WHEELS} on={[wheel]} onPick={(w) => { setWheel(w); setV(''); setBad(''); }} />}
        {!dark && !done && <div className="gg-wheel"><svg viewBox="0 0 200 200" aria-hidden="true"><circle className="rim" cx="100" cy="100" r="92" /><circle className="rim" cx="100" cy="100" r="16" />{[1, 2, 3, 4, 5].map((n) => { const [x, y] = spot(n), i = ORDER.indexOf(n), s = i < mine.length ? 'ok' : n === nut ? (bad === 'low' || bad === 'high' ? 'bad' : 'on') : undefined; return <g key={n}><circle className="nut" data-s={s} cx={x} cy={y} r="17" /><text data-s={s} x={x} y={y}>{n}</text></g>; })}</svg>
          <ol aria-label="조이는 차례">{ORDER.map((n, i) => <li key={n}><b>{n}번 나사</b>{i < mine.length ? <Mark state="ok" icon="check">{`${mine[i]}N·m`}</Mark> : i === mine.length ? <Mark icon="build">지금</Mark> : <Mark icon="schedule">아직</Mark>}</li>)}</ol></div>}
        {!dark && !full && !thumb && <><Field label={`${nut}번 나사, 잰 값`} unit="N·m" at={box} value={v} onChange={(x) => { setV(digits(x).slice(0, 3)); setBad(''); }} hint="손으로 먼저 돌리고 토크 렌치로 재요" err={err} /><button className="wc-btn is-filled tw-start" onClick={put}>적고 다음 나사로</button></>}
        {full && !done && !thumb && next && <button className="wc-btn is-filled tw-start" onClick={() => { setWheel(next); see(title); }}>{next} 바퀴로 가기</button>}
        {done && <ul className="ai-list">{WHEELS.map((w) => <li key={w}><span className="ai-grow"><b>{w}</b><small>{got[w].join(', ')}N·m</small></span><Mark state="ok" icon="check">맞음</Mark></li>)}</ul>}
        {!dark && !done && <p className="wc-muted">마친 바퀴 {ends.length} / 4</p>}
        <Hush thumb={thumb}>{mine.length || done ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 차 돌려주기 ── */

const BACK = ['열쇠', '우산'];

/** 한 일과 안 한 일을 함께 보이고, 값이 다르면 먼저 말한다. 맡긴 물건을 하나씩 돌려받는다. */
export function RepairHandback({ thumb = false, until = '2027년 3월 28일' }: P & { /** 다시 봐 주는 마지막 날. 규칙에서 받아 넣는다 */ until?: string } = {}) {
  const [saw, setSaw] = useState<string[]>([]);
  const [old, setOld] = useState('');
  const [mark, setMark] = useState(false);
  const [note, setNote] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null), text = useRef<Box>(null);
  const demo = useDemoState((s) => { const end = s === 'done' || s === 'failed'; setSaw(end ? BACK : s === 'left' ? ['열쇠'] : []); setOld(end ? 'leave' : ''); setMark(s === 'mark'); setNote(''); setBad(s === 'left' ? 'saw' : ''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), more = demo.is('differ');
  const plan = 178000, paid = more ? 190000 : plan;
  const go = () => { const m = saw.length < BACK.length ? 'saw' : mark && !note.trim() ? 'note' : ''; setBad(m); if (m === 'saw') box.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus(); else if (m) text.current?.focus(); else send.go(); };
  const say = done ? '차를 돌려드렸어요' : more ? `견적보다 ${won(paid - plan)} 많아요` : '다 고쳤어요. 함께 봐 주세요';
  return (
    <States demo={demo} thumb={thumb} more={{ differ: '값이 다름', left: '물건이 남음', mark: '새 흠', done: '받음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={CAR} title={say} sub={done ? `${until}까지 고친 곳을 다시 봐 드려요` : more ? `엔진오일이 1L 더 들어갔어요. ${pct(paid - plan, plan)}% 늘었어요` : '달린 거리 48,218km. 시험 삼아 8km 달렸어요'} />
        <Off demo={demo} text="정비한 글은 볼 수 있어요. 이어지면 받았다고 남길 수 있어요." />
        <div className="ph-two"><section className="ai-box"><h4>한 일</h4><ul className="ai-list"><li><span className="ai-grow"><b>앞 브레이크 패드</b><small>새 부품으로 바꿈</small></span></li><li><span className="ai-grow"><b>엔진오일</b><small>4L 갈아 넣음</small></span></li></ul></section>
          <section className="ai-box"><h4>하지 않은 일</h4><ul className="ai-list"><li><span className="ai-grow"><b>와이퍼</b><small>손님이 나중에 하기로 했어요</small></span></li><li><span className="ai-grow"><b>브레이크 호스</b><small>2cm 갈라짐. 다음에 다시 봐 주세요</small></span></li></ul></section></div>
        <Kv rows={[['견적', won(plan)], ['내실 값', <b key="p">{won(paid)}{paid === plan ? ', 견적과 같아요' : ''}</b>], ['다시 봐 주는 때', `${until}까지`]]} />
        {!done && !thumb && <><Choose legend="빼낸 부품은 어떻게 할까요?" on={old} onPick={setOld} ways={[{ k: 'see', title: '보고 갈게요' }, { k: 'take', title: '가져갈게요' }, { k: 'leave', title: '버려 주세요' }]} />
          <section><h4>돌려받은 것</h4><div ref={box} className="ph-ticks">{BACK.map((x) => <Check key={x} on={saw.includes(x)} onFlip={() => { setSaw(flip(saw, x)); setBad(''); }} title={x} />)}</div>{bad === 'saw' && <small className="cr-warn" role="alert">아직 돌려받지 않은 것이 있어요</small>}</section>
          <Check on={mark} onFlip={() => { setMark(!mark); setBad(''); }} title="맡길 때 없던 흠이 있어요" note="맡길 때 있던 흠: 뒤 범퍼, 긁힘" />
          {mark && <Field label="어디에 어떤 흠인가요?" rows={2} at={text} value={note} onChange={(v) => { setNote(v); setBad(''); }} hint="정비소에도 같은 글이 남아요" err={bad === 'note' && '본 흠을 써 주세요'} />}
          {send.failed && <Line icon="error" warn>남기지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="차를 받았어요" busy="남기는 중" again="다시 남기기" onGo={go} /></>}
        {done && <Kv rows={[['돌려받은 것', saw.join(', ')], ...(old ? [['빼낸 부품', old === 'see' ? '보고 감' : old === 'take' ? '가져감' : '정비소가 버림'] as [string, string]] : []), ...(note.trim() ? [['새 흠', note.trim()] as [string, string]] : [])]} />}
        <Hush thumb={thumb}>{done ? say : ''}</Hush>
      </div>
    </States>
  );
}

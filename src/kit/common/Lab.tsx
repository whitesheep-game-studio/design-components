import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Sel } from './club';
import { Choose, first, hours } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { clock } from './office';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './press.css';

/*
 * WSDS 1.31.0 연구·실험 8종.
 * 실험과 시약, 논문은 지어낸 예시다. 고친 것과 안 된 것을 지우지 않고, 안전하다거나 맞다고 스스로 말하지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/* ── 연구 노트 ── */

type Note = { id: number; at: string; t: string; miss?: boolean; old?: { t: string; why: string; at: string } };
const NOTES: Note[] = [{ id: 1, at: '오전 9시 40분', t: '용액 A를 25도에서 10분 섞음. 맑아짐' }, { id: 2, at: '오전 10시 20분', t: '용액 B를 넣자 뿌옇게 됨. 바라던 결과가 아님', miss: true }];

/** 적은 때는 저절로 붙는다. 안 된 것도 똑같이 남긴다. 고치면 앞의 글과 까닭이 남고, 확인한 뒤에는 덧붙이기만 된다. */
export function LabNotebook({ thumb = false }: P = {}) {
  const [list, setList] = useState(NOTES);
  const [text, setText] = useState('');
  const [miss, setMiss] = useState(false);
  const [edit, setEdit] = useState(0);
  const [next, setNext] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setList(s === 'fixed' ? NOTES.map((n) => (n.id === 1 ? { ...n, t: '용액 A를 35도에서 10분 섞음. 맑아짐', old: { t: n.t, why: '온도를 잘못 옮겨 적음', at: '오전 11시' } } : n)) : NOTES); setText(s === 'failed' ? '10분 뒤에도 뿌연 채로 있음' : ''); setMiss(false); setEdit(0); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo);
  const locked = demo.is('locked');
  const add = () => { if (!text.trim()) { setBad('text'); box.current?.focus(); return; } send.go(() => { setList((l) => [...l, { id: l.length + 1, at: '오전 11시 5분', t: text.trim(), miss }]); setText(''); setMiss(false); send.reset(); see(title); }); };
  const fix = (n: Note) => { const m = !next.trim() || next.trim() === n.t ? 'next' : !why.trim() ? 'why' : ''; setBad(m); if (m) { (m === 'next' ? a : b).current?.focus(); return; } setList(list.map((x) => (x.id === n.id ? { ...x, t: next.trim(), old: { t: x.t, why: why.trim(), at: '오전 11시 5분' } } : x))); setEdit(0); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ fixed: '고친 글', locked: '확인하고 잠김' }} show={{ empty: <Message heading="색이 바뀌는 용액" icon="edit_note" title="아직 적은 것이 없어요" text="한 일과 본 것을 그때그때 적어 주세요. 안 된 것도 적어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일, 하늘 님" title="색이 바뀌는 용액" sub={locked ? '서준 님이 확인해서 잠겼어요. 고치지 못하고 덧붙일 수 있어요' : `적은 것 ${list.length}개. 아직 아무도 확인하지 않았어요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 올릴 수 있어요." />
        <ol className="ai-list">{list.map((n) => <li key={n.id} className="lv-wrap"><span className="ai-grow"><small>{n.at}</small>{n.old && <span className="pr-old"><small>고치기 전</small><del>{n.old.t}</del></span>}<b>{n.t}</b>{n.old && <small>{n.old.at}에 하늘 님이 고침. 까닭: {n.old.why}</small>}</span>{n.miss && <Mark state="warn" icon="priority_high">바라던 결과 아님</Mark>}
          {!thumb && !locked && edit !== n.id && <button className="wc-btn is-outline" aria-label={`${n.at} 글 고치기`} onClick={() => { setEdit(n.id); setNext(n.t); setWhy(''); setBad(''); see(a); }}>고치기</button>}
          {!thumb && edit === n.id && <div className="ai-box fa-form of-wide"><Field label="맞는 글" at={a} rows={2} value={next} onChange={(v) => { setNext(v); setBad(''); }} err={bad === 'next' && '달라진 글을 써 주세요'} /><Field label="왜 고치나요?" at={b} value={why} onChange={(v) => { setWhy(v); setBad(''); }} hint="앞의 글은 줄을 그어 남겨요" err={bad === 'why' && '까닭을 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => fix(n)}>고친 글로 남기기</button><button className="wc-btn is-text" onClick={() => { setEdit(0); see(title); }}>그만두기</button></div></div>}</li>)}</ol>
        {!thumb && <><Field label={locked ? '덧붙이기' : '지금 한 일과 본 것'} at={box} rows={2} value={text} onChange={(v) => { setText(v); setBad(''); }} hint="적은 때는 저절로 붙어요" err={bad === 'text' && '한 줄이라도 써 주세요'} /><Check on={miss} onFlip={() => setMiss(!miss)} title="바라던 결과가 아니에요" note="안 된 것도 똑같이 남겨요" />
          {send.failed && <Notice title="올리지 못했어요" text="쓴 글은 그대로 있어요." />}<Go send={send} demo={demo} label="적기" busy="적는 중" again="다시 적기" onGo={add} /></>}
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 실험 순서 따라가기 ── */

type Step = { t: string; how: string; care?: string; wait?: number };
const STEPS: Step[] = [{ t: '물 200mL 재기', how: '눈금을 눈높이에서 봐요' }, { t: '가루 5g 넣기', how: '조금씩 나눠 넣어요', care: '가루가 날려요. 보안경과 장갑을 먼저 껴 주세요' }, { t: '10분 기다리기', how: '뚜껑을 덮어 둬요', wait: 10 }, { t: '색을 견줘 보기', how: '색 카드 옆에 대고 봐요' }];

/** 지금 할 하나를 크게, 조심할 것을 하기 전에 보인다. 때가 지나도 저절로 넘기지 않고, 다르게 한 것을 나란히 남긴다. */
export function ProtocolRun({ thumb = false, start = 625 }: P & { /** 기다리기 시작한 때(분) */ start?: number } = {}) {
  const [at, setAt] = useState(1);
  const [diff, setDiff] = useState<Record<number, string>>({});
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setAt(s === 'wait' || s === 'over' ? 2 : s === 'done' || s === 'failed' ? STEPS.length : 1); setDiff(s === 'done' || s === 'failed' ? { 1: '4.8g만 넣었어요. 가루가 모자랐어요' } : {}); setOpen(false); setText(''); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const now = STEPS[at], n = Object.keys(diff).length, over = demo.is('over');
  const go = () => { setAt(at + 1); setOpen(false); setText(''); setBad(false); see(title); };
  const save = () => { if (!text.trim()) { setBad(true); box.current?.focus(); return; } setDiff({ ...diff, [at]: text.trim() }); setOpen(false); setText(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '기다리는 중', over: '때가 지남', done: '끝남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={now ? `${STEPS.length}가지 가운데 ${at + 1}번째` : '색이 바뀌는 용액'} title={now ? now.t : send.done ? '노트에 남겼어요' : '순서를 다 했어요'} big={!!now} sub={now ? now.how : n ? `다르게 한 것 ${n}가지를 함께 남겨요` : '정한 대로 했어요'} />
        <Off demo={demo} text="순서는 기기에 있어요. 계속해도 돼요." />
        {now?.care && <Notice kind="info" title="하기 전에" text={now.care} />}
        {now?.wait && <Line icon="timer" warn={over}>{over ? `${clock(start + now.wait)}에 끝났어요. 7분 지났어요` : `${clock(start + now.wait)}까지예요. 4분 남았어요`}</Line>}
        {diff[at] && now && <Kv rows={[['정한 것', now.t], ['한 것', diff[at]]]} />}
        {now && !thumb && (open ? <div className="ai-box fa-form"><Field label="어떻게 다르게 했나요?" at={box} value={text} onChange={(v) => { setText(v); setBad(false); }} hint="잘못이 아니에요. 나중에 견주려고 남겨요" err={bad && '한 줄로 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={save}>남기기</button><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div>
          : <div className="wc-row"><button className="wc-btn is-filled" onClick={go}>{at === STEPS.length - 1 ? '다 했어요' : '했어요, 다음'}</button><button className="wc-btn is-outline" onClick={() => { setOpen(true); setText(diff[at] ?? ''); see(box); }}>다르게 했어요</button></div>)}
        <ol className="ai-list">{STEPS.map((s, i) => <li key={s.t} data-now={i === at ? '' : undefined} aria-current={i === at ? 'step' : undefined}><span className="ai-grow"><b>{s.t}</b>{diff[i] && <small>한 것: {diff[i]}</small>}</span>{i < at && <Mark state={diff[i] ? 'warn' : 'ok'} icon={diff[i] ? 'edit' : 'check'}>{diff[i] ? '다르게 함' : '함'}</Mark>}</li>)}</ol>
        {!now && !thumb && !send.done && <>{send.failed && <Notice title="남기지 못했어요" text="한 것은 기기에 있어요." />}<Go send={send} demo={demo} label="연구 노트에 남기기" busy="남기는 중" again="다시 남기기" onGo={() => send.go()} /></>}
        <Say thumb={thumb}>{send.busy ? '남기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 시약 표지 ── */

/** 신호어를 이름 곁에 쓰고 갖출 것을 먼저 둔다. 닿았을 때 할 일을 접지 않는다. 안전 자료가 없으면 쓰지 말라고 한다. */
export function ChemicalLabel({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const title = useRef<HTMLHeadingElement>(null);
  const mild = demo.is('mild'), none = demo.is('nosheet'), old = demo.is('expired');
  return (
    <States demo={demo} thumb={thumb} more={{ mild: '신호어 경고', expired: '날이 지남', nosheet: '안전 자료 없음' }} show={{ loading: <Loading what="시약" title="시약 표지" />, offline: null, error: <LoadError what="시약을" heading="시약 표지" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={mild ? '선반 2, 셋째 칸' : '환기 시약장, 첫째 칸'} title={<span className="pr-signal">{mild ? '세척액 다' : '용제 가'}{!none && <strong data-bad={mild ? undefined : ''}><Icon name={mild ? 'warning' : 'error'} size={20} />{mild ? '경고' : '위험'}</strong>}</span>} sub={none ? '무엇이 위험한지 알 수 없어요' : mild ? '눈에 닿으면 따가워요' : '불이 잘 붙고 들이마시면 어지러워요'} />
        <Off demo={demo} text="12월 20일에 받은 내용이에요. 병에 붙은 표지를 먼저 봐 주세요." />
        {none && <Notice title="안전 자료가 없어요. 쓰지 말아 주세요" text="안전 담당 가온 님에게 자료를 받은 뒤에 쓸 수 있어요." />}
        {old && <Line icon="event_busy" warn>쓸 수 있는 날이 12월 15일에 지났어요. 쓸지는 담당자에게 물어봐 주세요</Line>}
        {!none && <><section><h4>만지기 전에 갖출 것</h4><ul className="pr-gear">{(mild ? [['visibility', '보안경'], ['back_hand', '장갑']] as const : [['visibility', '보안경'], ['back_hand', '장갑'], ['air', '환기되는 곳']] as const).map(([i, t]) => <li key={t}><Icon name={i} size={28} /><b>{t}</b></li>)}</ul></section>
          {!thumb && <><section><h4>위험한 점</h4><ul className="dk-dots">{(mild ? ['눈을 아프게 해요', '살이 붉어질 수 있어요'] : ['액체와 김에 불이 잘 붙어요', '들이마시면 어지럽고 졸려요']).map((t) => <li key={t}>{t}</li>)}</ul></section>
            <section><h4>닿았을 때</h4><Kv rows={[['눈', '물로 오래 씻고 병원에 가요'], ['살', '물로 씻고 젖은 옷을 벗어요'], ...(mild ? [] : [['들이마심', '바람이 통하는 곳으로 가요. 숨쉬기 힘들면 119를 불러요'] as [string, string]])]} /></section>
            <Kv rows={[['같이 두지 않을 것', mild ? '산이 든 세제' : '불, 뜨거운 판, 산화제'], ['연 날', '2026년 11월 2일'], ['쓸 수 있는 날', old ? '2026년 12월 15일까지' : '2027년 5월 2일까지']]} /><button className="wc-btn is-outline tw-start"><Icon name="description" size={20} />안전 자료 보기</button></>}</>}
        <Line icon="label">병에 붙은 표지와 다르면 병의 표지를 따라 주세요</Line>
      </div>
    </States>
  );
}

/* ── 시료 자리 ── */

type Sample = { id: string; t: string; at: string; thaw: number; who?: string; min?: number; lost?: boolean };
const SAMPLES: Sample[] = [{ id: 'S-101', t: '강물 1번', at: '2번 냉동고, 셋째 칸, B3', thaw: 0 }, { id: 'S-102', t: '강물 2번', at: '2번 냉동고, 셋째 칸, B4', thaw: 1, who: '하늘 님', min: 25 }, { id: 'S-201', t: '흙 1번', at: '1번 냉장고, 문 쪽, A1', thaw: 2 }];

/** 자리를 가는 차례로 쓴다. 넣으면 녹은 횟수를 저절로 더한다. 못 찾은 것도 목록에서 지우지 않는다. */
export function SampleTracker({ thumb = false, most = 3, long = 60 }: P & { /** 정한 녹는 횟수 */ most?: number; /** 밖에 오래 있는 분 */ long?: number } = {}) {
  const [list, setList] = useState(SAMPLES);
  const [back, setBack] = useState('');
  const [place, setPlace] = useState('same');
  const [spot, setSpot] = useState('');
  const [bad, setBad] = useState(false);
  const [was, setWas] = useState<Sample[] | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'long' ? SAMPLES.map((x) => (x.who ? { ...x, min: 95 } : x)) : s === 'lost' ? SAMPLES.map((x) => (x.id === 'S-201' ? { ...x, lost: true } : x)) : SAMPLES); setBack(''); setWas(null); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), form = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null);
  const out = list.filter((s) => s.who), late = out.find((s) => s.min! >= long), lost = list.find((s) => s.lost);
  const put = (next: Sample[], t: string) => { setWas(list); setList(next); setSay(t); setBack(''); see(undo); };
  const home = (s: Sample) => { const to = place === 'same' ? s.at : spot.trim(); if (!to) { setBad(true); box.current?.focus(); return; } put(list.map((x) => (x.id === s.id ? { ...x, at: to, who: undefined, min: undefined, thaw: x.thaw + 1 } : x)), `${josa(s.t, '을/를')} 넣었어요. ${s.thaw + 1}번 녹았어요`); };
  return (
    <States demo={demo} thumb={thumb} more={{ long: '오래 밖에 있음', lost: '못 찾음' }} show={{ empty: <Message heading="시료" icon="science" title="넣어 둔 시료가 없어요" text="처음 넣을 때 번호와 자리를 함께 적어 주세요." />, loading: <Loading what="시료" title="시료" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`시료 ${list.length}개`} title={lost ? `${josa(lost.t, '을/를')} 못 찾았어요` : late ? `${josa(late.t, '이/가')} ${hours(late.min!)}째 밖에 있어요` : out.length ? `밖에 있는 시료 ${out.length}개` : '모두 제자리에 있어요'} sub={lost ? '마지막 자리와 옆 칸을 봐 주세요. 찾을 때까지 목록에 남겨요' : late ? `${late.who}에게 먼저 물어봐 주세요` : `${most}번까지 녹여도 된다고 정했어요`} />
        <Off demo={demo} text="종이에 적어 두고, 이어지면 옮겨 주세요." />
        {was && !thumb && <Undo at={undo} text={say} onBack={() => { setList(was); setWas(null); setSay('되돌렸어요.'); see(title); }} />}
        <ul className="ai-list">{list.map((s) => <li key={s.id} className="lv-wrap"><span className="ai-grow"><b>{s.t} <span className="pr-id">{s.id}</span></b><small>{s.at}</small><small>{s.who ? `${s.who}이 꺼낸 지 ${hours(s.min!)}` : `${s.thaw}번 녹았음`}{s.thaw >= most ? '. 정한 횟수에 이르렀어요. 써도 되는지 살펴 주세요' : ''}</small></span><Mark state={s.lost ? 'bad' : s.who ? (s.min! >= long ? 'warn' : undefined) : s.thaw >= most ? 'warn' : 'ok'} icon={s.lost ? 'help' : s.who ? 'logout' : 'check'}>{s.lost ? '못 찾음' : s.who ? '꺼냄' : '있음'}</Mark>
          {!thumb && !demo.is('offline') && back !== s.id && (s.lost ? <button className="wc-btn is-outline" aria-label={`${s.t}, 찾았어요`} onClick={() => put(list.map((x) => (x.id === s.id ? { ...x, lost: false } : x)), `${josa(s.t, '을/를')} 찾았다고 적었어요`)}>찾았어요</button> : s.who ? <button className="wc-btn is-outline" aria-label={`${s.t}, 넣기`} onClick={() => { setBack(s.id); setPlace('same'); setSpot(''); setBad(false); setTimeout(() => first(form)); }}>넣기</button> : <button className="wc-btn is-outline" aria-label={`${s.t}, 꺼내기`} onClick={() => put(list.map((x) => (x.id === s.id ? { ...x, who: '하늘 님', min: 0 } : x)), `${josa(s.t, '을/를')} 꺼냈어요`)}>꺼내기</button>)}
          {!thumb && back === s.id && <div className="ai-box fa-form of-wide"><Choose legend="어디에 넣었나요?" area={form} on={place} onPick={(k) => { setPlace(k); setBad(false); }} ways={[{ k: 'same', title: '꺼낸 자리', note: s.at }, { k: 'other', title: '다른 자리' }]} />{place === 'other' && <Field label="새 자리" at={box} value={spot} onChange={(v) => { setSpot(v); setBad(false); }} hint="가는 차례로. 예: 2번 냉동고, 첫째 칸, A2" err={bad && '어디인지 써 주세요'} />}<div className="wc-row"><button className="wc-btn is-filled" onClick={() => home(s)}>넣었어요</button><button className="wc-btn is-text" onClick={() => { setBack(''); see(title); }}>그만두기</button></div></div>}</li>)}</ul>
        <Say thumb={thumb}>{was ? '' : say}</Say>
      </div>
    </States>
  );
}

/* ── 장비 쓰는 때 ── */

type Use = { from: number; to: number; who: string; mine?: boolean };
const USES: Use[] = [{ from: 600, to: 690, who: '서준 님' }, { from: 840, to: 900, who: '봄이 님' }];

/** 준비와 치우는 때를 함께 잡는다. 겹치면 누구와 몇 분인지와 가까운 빈 때를 쓴다. 고장이면 잡을 수 없다. */
export function InstrumentBooking({ thumb = false, warm = 20, clean = 10, close = 1080 }: P & { /** 준비, 치우기(분) */ warm?: number; clean?: number; /** 닫는 때(분) */ close?: number } = {}) {
  const [list, setList] = useState(USES);
  const [from, setFrom] = useState(690);
  const [long, setLong] = useState(60);
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setList(USES); setFrom(s === 'failed' ? 720 : 690); setLong(60); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), at = useRef<HTMLSelectElement>(null);
  const send = useSend(demo, title);
  const mine = list.find((u) => u.mine), a = from - warm, b = from + long + clean, hit = list.find((u) => a < u.to && b > u.from);
  const free = Array.from({ length: 19 }, (_, i) => 540 + i * 30).find((t) => t >= from && t + long + clean <= close && !list.some((u) => t - warm < u.to && t + long + clean > u.from));
  const broken = demo.is('broken'), learn = demo.is('learn');
  const go = () => { if (hit || b > close) { setBad(true); at.current?.focus(); return; } send.go(() => { setList([...list, { from: a, to: b, who: '나', mine: true }].sort((x, y) => x.from - y.from)); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ learn: '교육 안 받음', broken: '고장' }} show={{ loading: <Loading what="쓰는 때" title="현미경 1호" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="현미경 1호, 12월 28일 월요일" title={broken ? '고장이라 쓸 수 없어요' : mine ? `${clock(mine.from + warm)}부터 쓸 수 있어요` : learn ? '교육을 받은 뒤에 쓸 수 있어요' : '언제 쓸까요?'} sub={broken ? '언제 고쳐지는지 아직 몰라요. 정해지면 알려 드려요' : mine ? `준비는 ${clock(mine.from)}, 치우기는 ${clock(mine.to)}까지예요` : learn ? '다음 교육은 12월 30일 오후 2시, 40분이에요' : `앞에 준비 ${warm}분, 뒤에 치우기 ${clean}분을 함께 잡아요`} />
        <Off demo={demo} text="마지막으로 받은 때예요. 지금은 잡을 수 없어요." />
        <ol className="ai-list">{list.map((u) => <li key={u.from}><span className="ai-grow"><b>{clock(u.from)}~{clock(u.to)}</b><small>{u.who}</small></span>{u.mine ? <Mark state="ok" icon="check">내가 잡음</Mark> : <Mark>쓰는 중</Mark>}</li>)}</ol>
        {learn && !thumb && <button className="wc-btn is-filled tw-start">교육 신청하기</button>}
        {broken && !thumb && <Line icon="science">현미경 2호는 오늘 오후 1시부터 비어 있어요</Line>}
        {!broken && !learn && !mine && !thumb && <><div className="fa-form ai-box"><Sel label="쓰기 시작하는 때" at={at} value={String(from)} all={Array.from({ length: 17 }, (_, i) => [String(540 + i * 30), clock(540 + i * 30)] as [string, string])} onChange={(v) => { setFrom(Number(v)); setBad(false); }} err={bad && (hit ? `${hit.who}과 ${Math.min(b, hit.to) - Math.max(a, hit.from)}분 겹쳐요` : `${clock(close)}에 닫아요`)} /><Sel label="얼마나" value={String(long)} all={[30, 60, 90, 120].map((m) => [String(m), hours(m)] as [string, string])} onChange={(v) => { setLong(Number(v)); setBad(false); }} />{bad && (free !== undefined ? <button className="wc-btn is-outline" onClick={() => { setFrom(free); setBad(false); see(at); }}>{clock(free)}로 바꾸기</button> : <small>오늘은 비어 있는 때가 없어요</small>)}<small>{clock(a)}부터 {clock(b)}까지 잡혀요</small></div>
          {send.failed && <Notice title="잡지 못했어요" text="아직 내 때가 아니에요. 다시 해 주세요." />}<Go send={send} demo={demo} label="잡기" busy="잡는 중" again="다시 잡기" onGo={go} /></>}
        {mine && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(list.filter((u) => !u.mine)); see(title); }}>안 쓰게 됐어요, 내놓기</button>}
        <Say thumb={thumb}>{send.busy ? '잡는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 측정값 적기 ── */

const VALUES = ['12.1', '12.4', '15.9', ''];
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const mid = (v: number[]) => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

/** 단위를 칸마다 쓴다. 튀는 값은 알리기만 하고, 뺄 때는 까닭을 쓰고 줄 그어 남긴다. 빈 칸은 0으로 세지 않는다. */
export function ReadingEntry({ thumb = false, apart = 2, low = 5, high = 20 }: P & { /** 가운데 값에서 이만큼 벌어지면 알린다 */ apart?: number; low?: number; high?: number } = {}) {
  const [v, setV] = useState(VALUES);
  const [off, setOff] = useState<Record<number, string>>({});
  const [open, setOpen] = useState(-1);
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setV(s === 'calm' ? ['12.1', '12.4', '12.2', '12.3'] : s === 'range' ? ['12.1', '124', '', ''] : VALUES); setOff(s === 'taken' ? { 2: '유리병이 흔들렸어요' } : {}); setOpen(-1); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), form = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const n = v.map((x) => (/^\d+(\.\d+)?$/.test(x.trim()) ? Number(x) : NaN)), used = n.filter((x, i) => !Number.isNaN(x) && off[i] === undefined), m = used.length ? mean(used) : NaN, c = used.length > 2 ? mid(used) : NaN;
  const wrong = v.findIndex((x, i) => x.trim() !== '' && Number.isNaN(n[i])), far = n.map((x, i) => off[i] === undefined && !Number.isNaN(c) && Math.abs(x - c) > apart);
  const go = () => { const at = wrong >= 0 ? wrong : used.length < 2 ? v.findIndex((x) => !x.trim()) : -1; setBad(wrong >= 0 ? 'num' : used.length < 2 ? 'few' : ''); if (at >= 0 || used.length < 2) { form.current?.querySelector<HTMLElement>(`[data-i="${Math.max(at, 0)}"] input`)?.focus(); return; } send.go(); };
  const take = () => { if (!why.trim()) { setBad('why'); box.current?.focus(); return; } setOff({ ...off, [open]: why.trim() }); setOpen(-1); setWhy(''); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '고르게 나옴', range: '폭 밖의 값', taken: '하나를 뺌' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="강물 1번, 녹은 산소 (mg/L)" title={send.done ? '적은 값을 보냈어요' : used.length ? `평균 ${m.toFixed(1)}mg/L` : '잰 값을 적어 주세요'} big={used.length > 0 && !send.done} sub={used.length ? `${used.length}번 잰 값이에요. 가장 작은 것 ${Math.min(...used)}, 가장 큰 것 ${Math.max(...used)}` : '두 번부터 평균을 낼 수 있어요'} />
        <Off demo={demo} text="적은 값은 기기에 남아요. 이어지면 보낼 수 있어요." />
        <div ref={form} className="pr-reads">{v.map((x, i) => <div key={i} data-i={i} className="pr-read">{off[i] !== undefined ? <><span className="ai-grow"><small>{i + 1}번째 값, 뺌</small><del>{x}mg/L</del><small>까닭: {off[i]}</small></span>{!thumb && !send.done && <button className="wc-btn is-outline" aria-label={`${i + 1}번째 값 다시 넣기`} onClick={() => { const o = { ...off }; delete o[i]; setOff(o); see(title); }}>다시 넣기</button>}</>
          : <><div className="ai-grow"><Field label={`${i + 1}번째 값 (mg/L)`} value={x} short onChange={(t) => { setV(v.map((y, j) => (j === i ? t.replace(',', '.') : y))); setBad(''); send.reset(); }} err={(bad === 'num' && i === wrong && '숫자로 써 주세요') || (bad === 'few' && !x.trim() && i === v.findIndex((y) => !y.trim()) && '두 번은 재 주세요')} hint={!Number.isNaN(n[i]) && (n[i] < low || n[i] > high) ? `보통 ${low}~${high}예요. 다시 봐 주세요` : far[i] ? '다른 값과 많이 달라요. 그대로 두어도 돼요' : undefined} /></div>{far[i] && !thumb && open !== i && <button className="wc-btn is-outline" aria-label={`${i + 1}번째 값 빼기`} onClick={() => { setOpen(i); setWhy(''); setBad(''); see(box); }}>빼기</button>}</>}</div>)}</div>
        {open >= 0 && !thumb && <div className="ai-box fa-form"><Field label={`${open + 1}번째 값을 왜 빼나요?`} at={box} value={why} onChange={(t) => { setWhy(t); setBad(''); }} hint="값은 줄을 그어 남겨요" err={bad === 'why' && '까닭을 써야 뺄 수 있어요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={take}>평균에서 빼기</button><button className="wc-btn is-text" onClick={() => { setOpen(-1); see(title); }}>그대로 두기</button></div></div>}
        {!thumb && !send.done && <>{send.failed && <Notice title="보내지 못했어요" text="적은 값은 그대로 있어요." />}<Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 논문 목록 ── */

type Paper = { id: string; t: string; who: string; year: number; read?: boolean; memo?: string; state?: 'retracted' | 'preprint' };
const PAPERS: Paper[] = [{ id: 'a', t: '강물의 산소는 계절마다 어떻게 바뀌나', who: '이하늘 외', year: 2024, read: true, memo: '여름에 낮고 겨울에 높음' }, { id: 'b', t: '흙에서 꺼낸 물이 맑아지는 빠르기', who: '박서준 외', year: 2021, state: 'retracted' }, { id: 'c', t: '작은 강의 물을 자주 재는 법', who: '최봄이', year: 2026, state: 'preprint' }];

/** 거둬들인 논문은 제목 곁에 쓴다. 인용 글을 복사해도 그 말이 함께 간다. 인용한 수로 줄 세우지 않는다. */
export function PaperList({ thumb = false }: P = {}) {
  const [list, setList] = useState(PAPERS);
  const [only, setOnly] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'allread' ? PAPERS.map((p) => ({ ...p, read: true })) : PAPERS); setOnly(s === 'allread'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const shown = list.filter((p) => !only || !p.read), cite = (p: Paper) => `${p.who} (${p.year}). ${p.t}.${p.state === 'retracted' ? ' [거둬들인 논문]' : p.state === 'preprint' ? ' [심사 전]' : ''}`;
  const copy = (p: Paper) => { void navigator.clipboard?.writeText(cite(p)).catch(() => undefined); setSay(`인용 글을 복사했어요. ${cite(p)}`); };
  return (
    <States demo={demo} thumb={thumb} more={{ allread: '모두 읽음' }} show={{ empty: <Message heading="논문 목록" icon="menu_book" title="모아 둔 논문이 없어요" text="찾은 논문의 주소를 붙여 넣으면 여기에 모여요." />, loading: <Loading what="논문" title="논문 목록" />, offline: null, error: <LoadError what="논문을" heading="논문 목록" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`모은 논문 ${list.length}편`} title={list.some((p) => !p.read) ? `안 읽은 논문 ${list.filter((p) => !p.read).length}편` : '모두 읽었어요'} sub="새로 나온 것부터 보여요" />
        <Off demo={demo} text="받아 둔 목록이에요. 거둬들인 논문이 더 있을 수 있어요." />
        {!thumb && <Check sw on={only} onFlip={() => { setOnly(!only); setSay(''); }} title="안 읽은 것만 보기" note={only ? `읽은 ${list.length - shown.length}편을 가렸어요` : undefined} />}
        {only && !shown.length && <p>안 읽은 논문이 없어요.</p>}
        <ul className="ai-list">{[...shown].sort((x, y) => y.year - x.year).map((p) => <li key={p.id} className="lv-wrap"><span className="ai-grow pr-paper">{p.state && <Mark state={p.state === 'retracted' ? 'bad' : 'warn'} icon={p.state === 'retracted' ? 'block' : 'hourglass_empty'}>{p.state === 'retracted' ? '거둬들인 논문' : '심사 전'}</Mark>}<b>{p.t}</b><small>{p.who} · {p.year}년{p.read ? ' · 읽음' : ''}</small>{p.memo && <small>내 메모: {p.memo}</small>}{p.state === 'retracted' && <small>2025년 3월에 거둬들였어요. 까닭: 값을 다시 얻지 못함</small>}</span>
          {!thumb && <span className="pr-acts"><button className="wc-btn is-outline" aria-label={`${p.t}, 인용 글 복사`} onClick={() => copy(p)}>인용 글 복사</button><button className="wc-btn is-text" aria-label={`${p.t}, ${p.read ? '안 읽음으로' : '읽음으로'}`} onClick={() => { setList(list.map((x) => (x.id === p.id ? { ...x, read: !x.read } : x))); setSay(p.read ? '안 읽음으로 바꿨어요.' : '읽음으로 바꿨어요.'); see(title); }}>{p.read ? '안 읽음으로' : '읽음으로'}</button></span>}</li>)}</ul>
        {say && !thumb && <p className="pr-said">{say}</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 연구 참여 동의 ── */

const PARTS: [string, string][] = [['왜 하나요?', '걷는 때와 잠의 길이가 이어져 있는지 알아보려고 해요.'], ['무엇을 하나요?', '4주 동안 시계를 차고 자요. 한 주에 한 번, 5분쯤 물음에 답해요.'], ['불편하거나 위험한 점', '시계를 찬 곳이 가려울 수 있어요. 가려우면 바로 벗어 주세요.'], ['얻는 것', '내 잠 기록을 받아요. 건강이 좋아진다고 약속하지 않아요.'], ['내 정보', '이름 대신 번호로 적고 3년 뒤에 지워요. 다른 곳에 주지 않아요.'], ['다치면', '연구 때문에 다치면 치료비를 드려요.'], ['그만두고 싶으면', '언제든 까닭 없이 그만둘 수 있고 손해가 없어요. 그때까지 모은 정보는 지워요.']];

/** 일곱 가지를 쉬운 말로 쓴다. 하지 않기를 같은 크기로 둔다. 골라도 되는 것은 미리 고르지 않는다. */
export function StudyConsent({ thumb = false }: P = {}) {
  const [read, setRead] = useState(false);
  const [more, setMore] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const [end, setEnd] = useState<'' | 'yes' | 'no' | 'left'>('');
  const [sure, setSure] = useState(false);
  const demo = useDemoState((s) => { setRead(s === 'failed' || s === 'agreed'); setMore([]); setBad(false); setSure(false); setEnd(s === 'agreed' ? 'yes' : s === 'left' ? 'left' : ''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const go = () => { if (!read) { setBad(true); box.current?.querySelector('input')?.focus(); return; } send.go(() => { setEnd('yes'); send.reset(); }); };
  const HEAD = { '': ['잠과 걷기 연구에 참여할까요?', '하지 않아도 손해가 없어요. 천천히 읽어 주세요'], yes: ['참여하기로 했어요', '1월 4일에 시계를 보내 드려요'], no: ['참여하지 않기로 했어요', '마음이 바뀌면 1월 3일까지 다시 볼 수 있어요'], left: ['그만뒀어요', '모은 정보는 12월 31일까지 지우고 알려 드려요'] }[end];
  return (
    <States demo={demo} thumb={thumb} more={{ changed: '내용이 바뀜', agreed: '참여 중', left: '그만둠' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="가온대학교 잠 연구실" title={HEAD[0]} sub={HEAD[1]} />
        <Off demo={demo} text="읽을 수 있지만 지금은 답할 수 없어요." />
        {demo.is('changed') && <Notice kind="info" title="내용이 바뀌어서 다시 여쭤요" text="연구 기간이 2주에서 4주로 늘었어요. 앞서 하신 동의는 그대로 이어지지 않아요." />}
        {!end && <><div className="pr-parts">{PARTS.slice(0, thumb ? 3 : undefined).map(([h, t]) => <section key={h}><h4>{h}</h4><p>{t}</p></section>)}</div>
          {!thumb && <><div ref={box}><Check on={read} onFlip={() => { setRead(!read); setBad(false); }} title="읽고 알아들었어요" note="참여하려면 꼭 있어야 해요" />{bad && <small className="cr-warn" role="alert">읽은 뒤에 눌러 주세요. 모르는 것은 먼저 물어봐 주세요</small>}</div>
            <fieldset className="fa-set"><legend>골라도 되는 것</legend>{['다음 연구 때 연락받기', '결과를 전자우편으로 받기'].map((t) => <Check key={t} on={more.includes(t)} onFlip={() => setMore(flip(more, t))} title={t} />)}</fieldset>
            {send.failed && <Notice title="답을 보내지 못했어요" text="아직 참여한 것이 아니에요." />}<div className="wc-row pr-even"><Go send={send} demo={demo} label="참여할게요" busy="보내는 중" again="참여할게요, 다시 보내기" onGo={go} /><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setEnd('no'); see(title); }}>안 할게요</button></div></>}</>}
        {end === 'yes' && <Kv rows={[['함께 고른 것', more.join(', ') || '없음'], ['기간', '1월 4일~1월 31일']]} />}
        {!thumb && end === 'yes' && <button className="wc-btn is-outline tw-start" onClick={() => setSure(true)}>그만두기</button>}
        {!thumb && end === 'no' && <button className="wc-btn is-outline tw-start" onClick={() => { setEnd(''); see(title); }}>다시 읽어 보기</button>}
        {!thumb && <Line icon="call">물어볼 곳: 잠 연구실 02-000-0000, 기관 심의실 02-000-0001</Line>}
        {sure && <Ask title="연구를 그만둘까요?" no="계속할게요" yes="그만두기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); setEnd('left'); see(title); }}><p>까닭을 쓰지 않아도 돼요. 그때까지 모은 정보는 지워요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

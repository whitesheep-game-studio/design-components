import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Sel } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { clock } from './office';
import { Mark } from './People';
import { useSend } from './send';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './daycare.css';

/*
 * WSDS 1.34.0 어린이집 8종.
 * 아이와 어른, 음식은 지어낸 예시다. 화면은 적는 것을 돕고 아이를 보는 것은 늘 사람이 한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

const KIDS = ['가온', '나무', '다온', '바다', '봄이', '서준', '이든', '하늘'];
/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 글에 들어간 다른 아이의 이름. */
const others = (text: string, me: string) => KIDS.filter((k) => k !== me && text.includes(k));

/* ── 아이 보내기 확인 ── */

type Adult = { k: string; name: string; who: string; today?: string };
type Child = { id: string; at: string; plan: string; adults: Adult[]; change?: string };
const CHILDREN: Child[] = [
  { id: '봄이', at: '오후 4시', plan: 'g', change: '오늘은 할머니가 와요. 엄마가 오전 9시 10분에 바꿨어요', adults: [{ k: 'm', name: '이하나', who: '엄마' }, { k: 'g', name: '박정자', who: '할머니', today: '오늘만' }] },
  { id: '가온', at: '오후 4시', plan: 'd', adults: [{ k: 'd', name: '김도윤', who: '아빠' }, { k: 'm', name: '최유진', who: '엄마' }] },
  { id: '서준', at: '오후 5시 30분', plan: 'm', adults: [{ k: 'm', name: '정수아', who: '엄마' }] },
];

/** 정해 둔 사람에게만 보낸다. 목록에 없으면 보내는 버튼 대신 보호자에게 묻는 길을 준다. */
export function HandoverCheck({ thumb = false }: P = {}) {
  const [gone, setGone] = useState<Record<string, string>>({});
  const [on, setOn] = useState('');
  const [who, setWho] = useState('');
  const [bad, setBad] = useState('');
  const [name, setName] = useState('');
  const [answer, setAnswer] = useState<'' | 'wait' | 'yes' | 'no'>('');
  const [last, setLast] = useState('');
  const demo = useDemoState((s) => { setGone(s === 'done' ? { 봄이: '오후 4시 2분에 박정자 님과', 가온: '오후 4시 5분에 김도윤 님과', 서준: '오후 5시 28분에 정수아 님과' } : {}); setOn(s === 'other' || s === 'refused' ? '가온' : ''); setWho(s === 'other' || s === 'refused' ? 'x' : ''); setName(s === 'refused' ? '한지호' : ''); setAnswer(s === 'refused' ? 'no' : ''); setBad(''); setLast(''); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null);
  const left = CHILDREN.filter((c) => !gone[c.id]).sort((a, b) => Number(!!b.change) - Number(!!a.change)), c = CHILDREN.find((x) => x.id === on && !gone[x.id]);
  const open = (id: string) => { setOn(id); setWho(''); setBad(''); setName(''); setAnswer(''); setLast(''); see(title); };
  const send = (by: string) => { if (!c) return; setGone({ ...gone, [c.id]: `오후 4시 5분에 ${by} 님과` }); setLast(c.id); setOn(''); see(undo); };
  const go = () => { const a = c?.adults.find((x) => x.k === who); if (!a) { setBad('who'); first(area); return; } send(a.name); };
  const ask = () => { if (!name.trim()) { setBad('name'); box.current?.focus(); return; } setBad(''); setAnswer('wait'); see(title); };
  const say = !c ? (left.length ? `집에 갈 아이 ${left.length}명` : '모두 집에 갔어요') : answer === 'yes' ? '보호자가 괜찮다고 했어요' : answer === 'no' ? '보내지 말아 주세요' : answer === 'wait' ? '보호자의 답을 기다려요' : `${c.id}를 데리러 누가 왔나요?`.replace(`${c.id}를`, josa(c.id, '을/를'));
  return (
    <States demo={demo} thumb={thumb} more={{ other: '목록에 없는 사람', refused: '보호자가 안 된다고 함', done: '모두 감' }} show={{ loading: <Loading what="아이 명단" title="아이 보내기" />, offline: null, error: <LoadError what="명단을" heading="아이 보내기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={c ? `${c.id}, ${c.at}` : '햇살반, 오후 4시 5분'} title={say} sub={c ? (answer === 'no' ? '아이는 교실에 있게 하고 원장님에게 알려 주세요' : c.change) : left.length ? '바뀐 것이 있는 아이가 먼저예요' : undefined} />
        <Off demo={demo} text="바뀐 것을 받지 못했을 수 있어요. 명단과 다르면 보호자에게 전화해 주세요." />
        {last && !c && !thumb && <Undo at={undo} text={`${josa(last, '을/를')} 보냈어요`} onBack={() => { const g = { ...gone }; delete g[last]; setGone(g); setLast(''); see(title); }} />}
        {!c && <ul className="ai-list">{left.map((x) => { const a = x.adults.find((y) => y.k === x.plan)!; return <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.id}</b><small>{x.at}, {a.who} {a.name} 님</small>{x.change && <small>{x.change}</small>}</span>{x.change && <Mark state="warn" icon="edit">오늘 바뀜</Mark>}{!thumb && <button className="wc-btn is-outline" aria-label={`${x.id}, 데리러 왔어요`} onClick={() => open(x.id)}>데리러 왔어요</button>}</li>; })}
          {CHILDREN.filter((x) => gone[x.id]).map((x) => <li key={x.id}><span className="ai-grow"><b>{x.id}</b><small>{gone[x.id]} 갔어요</small></span><Mark state="ok" icon="check">보냄</Mark></li>)}</ul>}
        {c && !answer && <><Choose legend="정해 둔 사람" area={area} on={who} onPick={(k) => { setWho(k); setBad(''); }} err={bad === 'who' && '온 사람을 골라 주세요'} ways={[...c.adults.map((a) => ({ k: a.k, title: `${a.who} ${a.name} 님`, note: a.today ? '오늘만 정한 사람' : a.k === c.plan ? '오늘 오기로 한 사람' : undefined })), { k: 'x', title: '목록에 없는 사람이에요' }]} />
          {who === 'x' ? <div className="ai-box fa-form"><Line icon="info" warn>보호자가 답할 때까지 보내지 않아요. 아는 얼굴이어도 물어봐 주세요</Line><Field label="온 사람의 이름" at={box} value={name} onChange={(v) => { setName(v); setBad(''); }} err={bad === 'name' && '이름을 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={ask}>보호자에게 물어보기</button><button className="wc-btn is-text" onClick={() => { setOn(''); see(title); }}>그만두기</button></div></div>
            : <div className="wc-row"><button className="wc-btn is-filled" onClick={go}>{josa(c.id, '을/를')} 보냈어요</button><button className="wc-btn is-text" onClick={() => { setOn(''); see(title); }}>그만두기</button></div>}</>}
        {c && answer && <><Kv rows={[['온 사람', `${name} 님`], ['물어본 사람', `${c.adults[0].who} ${c.adults[0].name} 님`]]} />
          {!thumb && answer === 'wait' && <div className="wc-row" role="group" aria-label="예제: 보호자의 답"><button className="wc-btn is-outline" onClick={() => { setAnswer('yes'); see(title); }}>괜찮다고 답함</button><button className="wc-btn is-outline" onClick={() => { setAnswer('no'); see(title); }}>안 된다고 답함</button></div>}
          {!thumb && answer === 'yes' && <><Line icon="check">{name} 님을 오늘만 정한 사람으로 더했어요</Line><button className="wc-btn is-filled tw-start" onClick={() => send(name.trim())}>{josa(c.id, '을/를')} 보냈어요</button></>}
          {!thumb && answer !== 'yes' && <button className="wc-btn is-text tw-start" onClick={() => { setOn(''); see(title); }}>명단으로</button>}</>}
        <Hush thumb={thumb}>{last ? `${josa(last, '을/를')} 보냈어요. ${left.length}명 남았어요` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 어린이집 알림장 ── */

const TODAY = '낙엽으로 배를 만들어 물에 띄웠어요. 노란 잎을 골라 돛을 달았어요.';

/** 집에서 온 말을 맨 위에 둔다. 다른 아이 이름이 있으면 보내기 전에 알린다. */
export function DaycareNote({ thumb = false }: P = {}) {
  const [mood, setMood] = useState(['편안해요']);
  const [meal, setMeal] = useState(['다 먹음']);
  const [nap, setNap] = useState(['1시간쯤']);
  const [text, setText] = useState(TODAY);
  const [bring, setBring] = useState('');
  const [saw, setSaw] = useState(false);
  const [bad, setBad] = useState(false);
  const [view, setView] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const demo = useDemoState((s) => { setText(s === 'name' ? `${TODAY} 서준이와 서로 밀어 주었어요.` : s === 'blank' ? '' : TODAY); setSaw(s === 'read'); setView(s === 'read'); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  const read = demo.is('read'), done = send.done || read, names = others(text, '봄이');
  const next = () => { if (!text.trim()) { setBad(true); box.current?.focus(); return; } setView(true); see(title); };
  const one = (set: (v: string[]) => void) => (v: string) => set([v]);
  return (
    <States demo={demo} thumb={thumb} more={{ name: '다른 아이 이름', blank: '쓰기 전', read: '집에서 읽음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="봄이, 12월 28일 월요일" title={read ? '집에서 읽었어요' : done ? '집에 보냈어요' : view ? '집에서는 이렇게 보여요' : '오늘 하루를 적어요'} sub={read ? '오후 6시 12분, 엄마' : done ? '읽으면 여기에 보여요' : view ? '한 번 더 읽어 보고 보내 주세요' : undefined} />
        <Off demo={demo} text="쓴 글은 이 기기에 남아요. 이어지면 보내 주세요." />
        {!view && <div className="ai-box dc-home"><h4><Icon name="home" size={20} />집에서 온 말</h4><p>어젯밤에 기침을 조금 했어요. 낮잠 잘 때 봐 주세요.</p>{!thumb && <Check on={saw} onFlip={() => setSaw(!saw)} title="읽었고 살펴봤어요" note="표시하면 집에도 보여요" />}</div>}
        {!view && <><Chips legend="기분" all={['신나요', '편안해요', '울적해요', '피곤해요']} on={mood} onPick={one(setMood)} /><Chips legend="점심" all={['다 먹음', '반쯤 먹음', '조금 먹음']} on={meal} onPick={one(setMeal)} /><Chips legend="낮잠" all={['1시간쯤', '2시간쯤', '안 잤어요']} on={nap} onPick={one(setNap)} /></>}
        {!view && !thumb && <><Field label="오늘 있었던 일" rows={4} at={box} value={text} onChange={(v) => { setText(v); setBad(false); }} hint="본 것을 그대로 써 주세요" err={bad && '있었던 일을 한 줄이라도 써 주세요'} /><Field label="가져올 것" value={bring} onChange={setBring} hint="없으면 비워 두세요" /><button className="wc-btn is-filled tw-start" onClick={next}>집에서 볼 모습 보기</button></>}
        {view && <article className="ai-box" aria-label="집에서 볼 알림장"><Kv rows={[['기분', mood[0]], ['점심', meal[0]], ['낮잠', nap[0]], ...(bring.trim() ? [['가져올 것', bring.trim()] as [string, string]] : [])]} /><p>{text}</p>{saw && <small>집에서 보낸 말을 읽었어요</small>}</article>}
        {names.length > 0 && !done && <Line icon="info" warn>다른 아이 이름이 있어요: {names.join(', ')}. "친구"로 바꾸는 것이 좋아요</Line>}
        {view && !done && !thumb && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 쓴 글은 그대로 있어요</Line>}<div className="wc-row"><Go send={send} demo={demo} label="집에 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go()} /><button className="wc-btn is-text" onClick={() => { setView(false); see(title); }}>고치기</button></div></>}
        <Hush thumb={thumb}>{done ? '집에 보냈어요' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 약 부탁하기 ── */

const FORMS = ['물약', '가루약', '바르는 약', '넣는 약'];
const TIMES = [{ k: 'lunch', title: '점심 먹고 나서', note: '낮 12시 30분쯤' }, { k: 'nap', title: '낮잠 자고 나서', note: '오후 3시쯤' }, { k: 'need', title: '열이 나면', note: '먹이기 전에 보호자에게 전화해요' }];

/** 적힌 대로만 부탁한다. 앱이 양을 셈하지 않는다. 보냄, 받음, 먹였음을 가른다. */
export function MedicineRequest({ thumb = false }: P = {}) {
  const [f, setF] = useState({ name: '기침약', much: '3mL', form: '물약', when: 'lunch', cold: true, ok: false });
  const [bad, setBad] = useState('');
  const [step, setStep] = useState(0);
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), tick = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setStep(({ got: 2, given: 3, missed: 4 } as Record<string, number>)[s] ?? 0); setBad(''); setF({ name: s === 'blank' ? '' : '기침약', much: s === 'blank' ? '' : '3mL', form: '물약', when: 'lunch', cold: true, ok: false }); send.reset(); });
  const send = useSend(demo, title);
  const put = (x: Partial<typeof f>) => { setF({ ...f, ...x }); setBad(''); };
  const go = () => { const m = !f.name.trim() ? 'name' : !f.much.trim() ? 'much' : !f.ok ? 'ok' : ''; setBad(m); if (m) { if (m === 'ok') tick.current?.querySelector('input')?.focus(); else (m === 'name' ? a : b).current?.focus(); return; } send.go(() => setStep(1)); };
  const when = TIMES.find((t) => t.k === f.when)!;
  const say = ['약을 부탁해요', '부탁을 보냈어요', '선생님이 받았어요', '약을 먹었어요', '약을 먹지 못했어요'][step];
  const walk: [string, string][] = [['보냄', '오전 8시 20분'], ['선생님이 받음', step >= 2 ? '오전 8시 41분, 가람 선생님' : '아직'], [step === 4 ? '먹지 못함' : '먹였음', step === 3 ? '낮 12시 34분, 가람 선생님' : step === 4 ? '낮 12시 34분' : '아직']];
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '쓰기 전', got: '선생님이 받음', given: '먹였음', missed: '못 먹였음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="봄이, 12월 28일 하루" title={say} sub={['약봉지에 적힌 대로 써 주세요', '받으면 알려 드려요', `${when.title}에 먹여요`, '남은 약은 가방에 넣어 보내요', '세 번 뱉어서 더 먹이지 않았어요. 전화를 드릴게요'][step]} />
        <Off demo={demo} text="쓴 것은 남아 있어요. 급하면 어린이집에 전화해 주세요." />
        {step === 0 && !thumb && <><Field label="약 이름" at={a} value={f.name} onChange={(v) => put({ name: v })} hint="한 번에 한 가지만 써요. 더 있으면 따로 부탁해 주세요" err={bad === 'name' && '약 이름을 써 주세요'} /><Sel label="종류" value={f.form} all={FORMS} onChange={(v) => put({ form: v })} /><Field label="한 번에 쓰는 양" short at={b} value={f.much} onChange={(v) => put({ much: v })} hint="예: 3mL, 한 봉지. 앱이 양을 셈하지 않아요" err={bad === 'much' && '약봉지에 적힌 양을 써 주세요'} />
          <Choose legend="언제" on={f.when} onPick={(k) => put({ when: k })} ways={TIMES} /><Check on={f.cold} onFlip={() => put({ cold: !f.cold })} title="냉장고에 두어야 해요" /><div ref={tick}><Check on={f.ok} onFlip={() => put({ ok: !f.ok })} title="약봉지와 같은지 다시 봤어요" note="부탁하는 사람: 엄마 이하나" /></div>{bad === 'ok' && <small className="cr-warn" role="alert">약봉지와 같은지 보고 표시해 주세요</small>}
          {send.failed && <Line icon="error" warn>보내지 못했어요. 쓴 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="부탁 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {(step > 0 || thumb) && <Kv rows={[['약', `${f.name}, ${f.form}`], ['양', f.much], ['언제', when.title], ['두는 곳', f.cold ? '냉장고' : '교실 약 상자']]} />}
        {step > 0 && <ol className="dc-walk">{walk.map(([t, at], i) => { const did = i < Math.min(step, 3); return <li key={t} data-on={did ? '' : undefined}><Icon name={did ? (step === 4 && i === 2 ? 'close' : 'check') : 'schedule'} size={20} /><span><b>{t}</b><small>{at}</small></span></li>; })}</ol>}
        {step > 0 && step < 3 && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setStep(0); setF({ ...f, ok: false }); send.reset(); see(title); }}>부탁 거두고 고치기</button>}
        <Hush thumb={thumb}>{step ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 식단과 못 먹는 것 ── */

type Dish = { t: string; has?: string[]; swap?: string };
const DAYS: Record<string, [string, Dish[]][]> = {
  '28일 월': [['점심', [{ t: '달걀국', has: ['달걀', '대두'], swap: '맑은 무국' }, { t: '두부조림', has: ['대두'] }, { t: '현미밥', has: [] }]], ['오후 간식', [{ t: '우유 푸딩', has: ['우유', '달걀'] }, { t: '귤', has: [] }]]],
  '29일 화': [['점심', [{ t: '닭고기 카레', has: ['닭고기', '밀'] }, { t: '오이무침', has: [] }]], ['오후 간식', [{ t: '가게에서 산 약과' }]]],
  '30일 수': [['점심', [{ t: '소고기 뭇국', has: ['소고기'] }, { t: '시금치나물', has: ['참깨'] }]], ['오후 간식', [{ t: '찐 고구마', has: [] }]]],
};

/** 못 먹는 재료가 든 음식을 먼저, 재료 이름으로 쓴다. 먹어도 된다고 하지 않는다. */
export function AllergyMenu({ thumb = false, never = ['달걀'] }: P & { /** 아이가 못 먹는 재료 */ never?: string[] } = {}) {
  const [day, setDay] = useState('28일 월');
  const [asked, setAsked] = useState<string[]>([]);
  const demo = useDemoState((s) => { setDay(s === 'unknown' ? '29일 화' : s === 'none' ? '30일 수' : '28일 월'); setAsked([]); });
  const title = useRef<HTMLHeadingElement>(null);
  const rows = DAYS[day].flatMap(([meal, list]) => list.map((d) => ({ ...d, meal, hit: d.has?.filter((x) => never.includes(x)) ?? [] })));
  const rank = (d: (typeof rows)[number]) => (d.hit.length ? (d.swap ? 1 : 0) : d.has ? 3 : 2);
  const hit = rows.filter((d) => d.hit.length), open = rows.filter((d) => rank(d) === 0 || rank(d) === 2);
  return (
    <States demo={demo} thumb={thumb} more={{ unknown: '재료를 모름', none: '적힌 재료에 없음' }} show={{ loading: <Loading what="식단" title="식단" />, empty: <Message heading="식단" icon="restaurant" title="아직 식단이 올라오지 않았어요" text="올라오면 알려 드려요." />, offline: null, error: <LoadError what="식단을" heading="식단" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`봄이, 못 먹는 것: ${never.join(', ')}`} title={hit.length ? `못 먹는 재료가 든 음식 ${hit.length}가지` : open.length ? '재료를 모르는 음식이 있어요' : `적힌 재료에는 ${josa(never.join(', '), '이/가')} 없어요`} sub={open.length ? `아직 정하지 않은 것 ${open.length}가지` : hit.length ? '대신 줄 것을 모두 정했어요' : '재료가 바뀌면 다시 알려 드려요'} />
        <Off demo={demo} text="아침 7시에 받은 식단이에요. 그 뒤에 바뀌었을 수 있어요." />
        {!thumb && <Chips legend="날짜" all={Object.keys(DAYS)} on={[day]} onPick={setDay} />}
        <ul className="ai-list">{[...rows].sort((x, y) => rank(x) - rank(y)).map((d) => { const key = `${day}${d.t}`, r = rank(d); return <li key={key} className="lv-wrap"><span className="ai-grow"><b>{d.t}</b><small>{d.meal}. {d.has ? (d.has.length ? `표시한 재료: ${d.has.join(', ')}` : '표시할 재료 없음') : '재료를 아직 몰라요'}</small>{d.swap && r === 1 && <small>대신 {josa(d.swap, '을/를')} 줘요</small>}</span>
          {r === 0 && <Mark state="bad" icon="priority_high">{`${d.hit.join(', ')} 있음, 대신 줄 것 없음`}</Mark>}{r === 1 && <Mark state="warn" icon="swap_horiz">{`${d.hit.join(', ')} 있음`}</Mark>}{r === 2 && <Mark state="warn" icon="help">모름</Mark>}
          {!thumb && (r === 0 || r === 2) && (asked.includes(key) ? <Mark state="ok" icon="check">물어봤어요</Mark> : <button className="wc-btn is-outline" disabled={demo.is('offline')} aria-label={`${d.t}, 어린이집에 물어보기`} onClick={() => { setAsked([...asked, key]); see(title); }}>어린이집에 물어보기</button>)}</li>; })}</ul>
        <p className="wc-muted">식단에 적힌 재료만 봐요. 같은 부엌에서 쓰는 다른 재료는 어린이집에 물어봐 주세요.</p>
        <Hush thumb={thumb}>{asked.length ? '어린이집에 물어봤어요' : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 낮잠 살피기 ── */

type Nap = { id: string; at: number; how: string; up?: boolean };
const NAPS: Nap[] = [{ id: '다온', at: 805, how: '엎드려 있어서 바로 눕혔어요' }, { id: '봄이', at: 805, how: '바로 누움' }, { id: '이든', at: 810, how: '바로 누움' }];

/** 한 명씩 보고 적는다. 모두 괜찮다는 버튼은 없다. 걱정되면 적기보다 전화가 먼저다. */
export function NapCheck({ thumb = false, every = 15 }: P & { /** 살피는 간격(분). 어린이집이 정한다 */ every?: number } = {}) {
  const [now, setNow] = useState(820);
  const [list, setList] = useState(NAPS);
  const [sos, setSos] = useState(false);
  const demo = useDemoState((s) => { setNow(s === 'late' ? 829 : s === 'calm' ? 812 : 820); setList(s === 'awake' ? NAPS.map((n) => ({ ...n, up: true })) : NAPS); setSos(s === 'worry'); });
  const title = useRef<HTMLHeadingElement>(null), call = useRef<HTMLAnchorElement>(null);
  const due = (n: Nap) => !n.up && now - n.at >= every, todo = list.filter(due), sleep = list.filter((n) => !n.up), next = Math.min(...sleep.map((n) => n.at + every)), late = Math.max(0, ...todo.map((n) => now - n.at - every));
  const set = (id: string, x: Partial<Nap>) => { setList(list.map((n) => (n.id === id ? { ...n, ...x } : n))); see(title); };
  const say = sos ? '지금 119에 전화해요' : !sleep.length ? '모두 일어났어요' : todo.length ? `지금 살필 아이 ${todo.length}명` : `다음은 ${clock(next)}에 살펴요`;
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '살필 때 전', late: '늦음', worry: '걱정될 때', awake: '모두 일어남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`햇살반 낮잠, ${clock(now)}`} title={say} sub={sos ? '적는 것은 나중에 해도 돼요' : !sleep.length ? undefined : late ? `살필 때가 ${late}분 지났어요` : `${every}분마다 곁에 가서 숨과 얼굴빛을 봐요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 인터넷이 없어도 때가 되면 알려요." />
        {sos ? !thumb && <div className="ai-box fa-form"><ol className="dc-steps"><li>아이 곁을 떠나지 말고 큰 소리로 다른 선생님을 불러요</li><li>119에 전화하고 말해 주는 대로 해요</li><li>보호자에게 전화해요</li></ol><div className="wc-row"><a ref={call} className="wc-btn is-danger" href="tel:119" onClick={(e) => e.preventDefault()}><Icon name="call" size={20} />119에 전화하기</a><button className="wc-btn is-text" onClick={() => { setSos(false); see(title); }}>돌아가기</button></div></div>
          : <><ul className="dc-naps">{[...list].sort((a, b) => Number(due(b)) - Number(due(a)) || Number(!!a.up) - Number(!!b.up)).map((n) => <li key={n.id} data-due={due(n) ? '' : undefined}><div className="dk-top"><h4>{n.id}</h4>{n.up ? <Mark state="ok" icon="light_mode">일어남</Mark> : due(n) ? <Mark state="warn" icon="schedule">살필 때</Mark> : <Mark icon="bedtime">자는 중</Mark>}</div><small>{n.up ? `${clock(n.at)}에 마지막으로 봤어요` : `${clock(n.at)}에 봤어요. ${n.how}`}</small>
            {!thumb && !n.up && <div className="wc-row"><button className={`wc-btn ${due(n) ? 'is-filled' : 'is-outline'}`} aria-label={`${n.id}, 바로 누워 자요`} onClick={() => set(n.id, { at: now, how: '바로 누움' })}>바로 누워 자요</button><button className="wc-btn is-outline" aria-label={`${n.id}, 엎드려 있어서 바로 눕혔어요`} onClick={() => set(n.id, { at: now, how: '엎드려 있어서 바로 눕혔어요' })}>바로 눕혔어요</button><button className="wc-btn is-text" aria-label={`${n.id}, 일어났어요`} onClick={() => set(n.id, { at: now, up: true })}>일어났어요</button></div>}</li>)}</ul>
            {!thumb && sleep.length > 0 && <button className="wc-btn is-outline tw-start dc-worry" onClick={() => { setSos(true); see(call); }}><Icon name="call" size={20} />숨이나 얼굴빛이 걱정돼요</button>}</>}
        {!thumb && !sos && <p className="wc-muted">이 화면은 적는 것만 도와요. 아이는 선생님이 직접 봐 주세요.</p>}
        <Hush thumb={thumb}>{say}</Hush>
      </div>
    </States>
  );
}

/* ── 아이 수 세기 ── */

const STOPS = ['버스에 탄 뒤', '숲 입구에서', '돌아오는 버스에서'];

/** 곳마다 처음부터 센다. 얼굴을 보며 이름을 누르고, 못 본 아이의 이름을 쓴다. */
export function HeadCount({ thumb = false }: P = {}) {
  const [at, setAt] = useState(1);
  const [saw, setSaw] = useState(KIDS.slice(0, 5));
  const [lost, setLost] = useState(false);
  const [log, setLog] = useState([`${STOPS[0]} 8명, 오전 10시 2분`]);
  const demo = useDemoState((s) => { setAt(1); setSaw(s === 'all' ? KIDS : s === 'lost' ? KIDS.slice(0, 7) : s === 'start' ? [] : KIDS.slice(0, 5)); setLost(s === 'lost'); setLog([`${STOPS[0]} 8명, 오전 10시 2분`]); });
  const title = useRef<HTMLHeadingElement>(null), steps = useRef<HTMLHeadingElement>(null);
  const miss = KIDS.filter((k) => !saw.includes(k)), end = at >= STOPS.length;
  const next = () => { setLog([...log, `${STOPS[at]} 8명, 오전 10시 40분`]); setAt(at + 1); setSaw([]); setLost(false); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ start: '세기 전', all: '모두 봄', lost: '안 보임' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} big={!end} over={end ? '숲 나들이' : `숲 나들이, ${STOPS[at]}`} title={end ? '세 번 모두 셌어요' : `${KIDS.length}명 가운데 ${saw.length}명 봤어요`} sub={end ? '교실에 들어가면 한 번 더 세어 주세요' : miss.length ? (saw.length ? `아직 못 본 아이: ${miss.join(', ')}` : '얼굴을 보며 이름을 눌러 주세요') : '모두 얼굴을 봤어요'} />
        <Off demo={demo} text="인터넷이 없어도 셀 수 있어요. 센 것은 기기에 남아요." />
        {!end && <div className="dc-kids" role="group" aria-label="얼굴을 본 아이">{KIDS.map((k) => <button key={k} type="button" aria-pressed={saw.includes(k)} onClick={() => { setSaw(flip(saw, k)); setLost(false); }}><Icon name={saw.includes(k) ? 'check' : 'person'} size={22} />{k}</button>)}</div>}
        {!end && !thumb && (miss.length ? saw.length > 0 && !lost && <button className="wc-btn is-outline tw-start" onClick={() => { setLost(true); see(steps); }}>{miss.length === 1 ? `${josa(miss[0], '이/가')} 안 보여요` : `${miss.length}명이 안 보여요`}</button> : <button className="wc-btn is-filled tw-start" onClick={next}>모두 봤어요. 셈 마치기</button>)}
        {lost && miss.length > 0 && !thumb && <section className="ai-box fa-form"><h4 ref={steps} tabIndex={-1}>{miss.join(', ')}, 지금 할 일</h4><ol className="dc-steps"><li>다른 아이들을 한곳에 앉히고 한 선생님이 지켜요</li><li>마지막으로 본 곳과 물가, 찻길부터 찾아요</li><li>바로 안 보이면 112에 전화하고 원장님과 보호자에게 알려요</li></ol><a className="wc-btn is-danger tw-start" href="tel:112" onClick={(e) => e.preventDefault()}><Icon name="call" size={20} />112에 전화하기</a></section>}
        <section><h4>앞에서 센 것</h4><ul className="ai-list">{log.map((x) => <li key={x}><span className="ai-grow">{x}</span><Mark state="ok" icon="check">모두 봄</Mark></li>)}</ul>{!end && <small>곳이 바뀌면 처음부터 다시 세요</small>}</section>
        <Hush thumb={thumb}>{end ? '셈을 마쳤어요' : `${saw.length}명 봤어요`}</Hush>
      </div>
    </States>
  );
}

/* ── 반 사진 보내기 전 확인 ── */

type Shot = { id: string; t: string; who: string[]; cover: string[]; out?: boolean };
const SHOTS: Shot[] = [{ id: 'a', t: '낙엽 배를 띄우는 모습', who: ['봄이', '가온'], cover: [] }, { id: 'b', t: '숲에서 손잡고 걷는 모습', who: ['서준', '나무'], cover: [] }, { id: 'c', t: '빈 그릇이 놓인 식탁', who: [], cover: [] }];
const NOPE = ['나무'];

/** 사진 속 아이는 사람이 고른다. 허락하지 않은 아이가 있으면 가리거나 뺀다. */
export function ClassPhotoCheck({ thumb = false }: P = {}) {
  const [list, setList] = useState(SHOTS);
  const [none, setNone] = useState(['c']);
  const [open, setOpen] = useState('');
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setList(s === 'ok' ? SHOTS.map((x) => (x.id === 'b' ? { ...x, cover: ['나무'] } : x)) : SHOTS); setNone(s === 'blank' ? [] : ['c']); setOpen(''); send.reset(); });
  const send = useSend(demo, title);
  const set = (id: string, x: Partial<Shot>) => setList(list.map((s) => (s.id === id ? { ...s, ...x } : s)));
  const no = (s: Shot) => s.who.filter((k) => NOPE.includes(k) && !s.cover.includes(k)), blank = (s: Shot) => !s.who.length && !none.includes(s.id);
  const inn = list.filter((s) => !s.out), bad = inn.filter((s) => no(s).length || blank(s)), done = send.done;
  const say = done ? `사진 ${inn.length}장을 보냈어요` : !inn.length ? '보낼 사진이 없어요' : bad.length ? `살펴볼 사진 ${bad.length}장` : `사진 ${inn.length}장을 보낼 수 있어요`;
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '아이를 안 고름', ok: '모두 확인함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="햇살반 여덟 집에 보내요" title={say} sub={done ? '받은 집에서도 다른 곳에 올리지 말아 달라고 적었어요' : bad.length ? '허락하지 않은 아이는 가리거나 사진을 빼 주세요' : inn.length ? '옷이나 이름표가 보이는지 한 번 더 봐 주세요' : undefined} />
        <Off demo={demo} text="고른 것은 남아 있어요. 이어지면 보내 주세요." />
        <ul className="dc-shots">{list.map((s) => <li key={s.id} data-out={s.out ? '' : undefined}><div className="dc-pic" role="img" aria-label={`사진: ${s.t}${s.cover.length ? `, ${s.cover.join(', ')} 가림` : ''}`}>{(s.who.length ? s.who : ['']).map((k) => <span key={k}><Icon name={!k ? 'restaurant' : s.cover.includes(k) ? 'visibility_off' : 'person'} size={40} /></span>)}</div>
          <div className="dc-shot"><b>{s.t}</b><small>{s.who.length ? `사진 속 아이: ${s.who.join(', ')}` : none.includes(s.id) ? '아이가 없는 사진' : '사진 속 아이를 아직 고르지 않았어요'}</small>
            {s.out ? <Mark icon="block">뺐어요</Mark> : no(s).length ? <Mark state="bad" icon="priority_high">{`${no(s).join(', ')}: 허락 없음`}</Mark> : blank(s) ? <Mark state="warn" icon="help">골라 주세요</Mark> : <Mark state="ok" icon="check">{s.cover.length ? `${josa(s.cover.join(', '), '을/를')} 가렸어요` : s.who.length ? '모두 허락했어요' : '아이 없음'}</Mark>}
            {!thumb && !done && <div className="wc-row">{!s.out && no(s).length > 0 && <button className="wc-btn is-filled" aria-label={`${s.t}, ${no(s).join(', ')} 가리기`} onClick={() => { set(s.id, { cover: [...s.cover, ...no(s)] }); see(title); }}>{no(s).join(', ')} 가리기</button>}<button className="wc-btn is-outline" aria-label={`${s.t}, ${s.out ? '다시 넣기' : '사진 빼기'}`} onClick={() => set(s.id, { out: !s.out })}>{s.out ? '다시 넣기' : '사진 빼기'}</button>{!s.out && <button className="wc-btn is-text" aria-expanded={open === s.id} aria-label={`${s.t}, 사진 속 아이 고치기`} onClick={() => { setOpen(open === s.id ? '' : s.id); setTimeout(() => area.current?.querySelector('button')?.focus()); }}>아이 고치기</button>}</div>}
            {!thumb && !done && !s.out && open === s.id && <Chips legend="사진 속 아이를 모두 골라 주세요" area={area} all={[...KIDS, '아이 없음']} on={none.includes(s.id) && !s.who.length ? ['아이 없음'] : s.who} onPick={(k) => { if (k === '아이 없음') { set(s.id, { who: [], cover: [] }); setNone([...none, s.id]); } else { set(s.id, { who: flip(s.who, k), cover: s.cover.filter((x) => x !== k) }); setNone(none.filter((x) => x !== s.id)); } }} />}</div></li>)}</ul>
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>보내지 못했어요. 고른 것은 그대로 있어요</Line>}{!bad.length && inn.length > 0 && <Go send={send} demo={demo} label={`사진 ${inn.length}장 보내기`} busy="보내는 중" again="다시 보내기" onGo={() => send.go()} />}<p className="wc-muted">얼굴을 기계로 알아보지 않아요. 사진 속 아이는 선생님이 골라 주세요.</p></>}
        <Hush thumb={thumb}>{done ? say : bad.length ? '' : '모두 확인했어요'}</Hush>
      </div>
    </States>
  );
}

/* ── 다친 일 알리기 ── */

const PARTS = ['머리', '눈', '이', '얼굴', '팔', '손', '무릎', '다리'];
const FIRST = ['머리', '눈', '이'];

/** 머리, 눈, 이는 전화가 먼저다. 있었던 일과 해 준 것을 갈라 쓰고 다른 아이 이름은 넣지 않는다. */
export function HurtReport({ thumb = false }: P = {}) {
  const [part, setPart] = useState(['무릎']);
  const [what, setWhat] = useState('마당에서 뛰다가 넘어져 오른쪽 무릎이 긁혔어요.');
  const [did, setDid] = useState('물로 씻고 밴드를 붙였어요.');
  const [called, setCalled] = useState(false);
  const [bad, setBad] = useState('');
  const [more, setMore] = useState('');
  const [added, setAdded] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), phone = useRef<HTMLButtonElement>(null);
  const demo = useDemoState((s) => { setPart(s === 'blank' ? [] : s === 'head' ? ['머리'] : ['무릎']); setWhat(s === 'blank' ? '' : s === 'head' ? '미끄럼틀 옆에서 넘어져 이마를 부딪쳤어요.' : s === 'name' ? '서준이와 부딪쳐 넘어져 무릎이 긁혔어요.' : '마당에서 뛰다가 넘어져 오른쪽 무릎이 긁혔어요.'); setDid(s === 'blank' ? '' : s === 'head' ? '찬 수건을 대고 곁에서 보고 있어요.' : '물로 씻고 밴드를 붙였어요.'); setCalled(false); setBad(''); setMore(''); setAdded([]); send.reset(); });
  const send = useSend(demo, title);
  const read = demo.is('read'), done = send.done || read, urgent = part.some((p) => FIRST.includes(p)), wait = urgent && !called, names = others(`${what} ${did}`, '봄이');
  const go = () => { const m = !part.length ? 'part' : wait ? 'call' : !what.trim() ? 'what' : !did.trim() ? 'did' : ''; setBad(m); if (m === 'part') area.current?.querySelector('button')?.focus(); else if (m === 'call') phone.current?.focus(); else if (m) (m === 'what' ? a : b).current?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ head: '머리를 다침', name: '다른 아이 이름', blank: '쓰기 전', read: '집에서 읽음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="봄이, 오전 11시 10분, 마당" title={read ? '집에서 읽었어요' : done ? '집에 알렸어요' : wait ? '먼저 전화해 주세요' : '다친 일을 적어요'} sub={read ? '오전 11시 31분, 엄마' : done ? '읽으면 여기에 보여요' : wait ? `${josa(part.filter((p) => FIRST.includes(p)).join(', '), '은/는')} 글보다 전화가 먼저예요` : '작은 상처도 그날 바로 알려요'} />
        <Off demo={demo} text="쓴 것은 남아 있어요. 기다리지 말고 집에 전화해 주세요." />
        {!done && <Chips legend="다친 곳" area={area} all={PARTS} on={part} onPick={(v) => { setPart(flip(part, v)); setBad(''); }} err={bad === 'part' && '다친 곳을 골라 주세요'} />}
        {wait && !done && !thumb && <div className="ai-box fa-form dc-first"><Line icon="info" warn>깨우기 어렵거나 자꾸 토하거나 피가 멎지 않으면 119에 먼저 전화해요</Line><div className="wc-row"><button ref={phone} className="wc-btn is-filled" onClick={() => { setCalled(true); setBad(''); see(title); }}><Icon name="call" size={20} />엄마에게 전화했어요</button><a className="wc-btn is-danger" href="tel:119" onClick={(e) => e.preventDefault()}>119에 전화하기</a></div>{bad === 'call' && <small className="cr-warn" role="alert">전화한 뒤에 글을 보낼 수 있어요</small>}</div>}
        {urgent && called && <Line icon="check">오전 11시 14분에 엄마에게 전화했어요</Line>}
        {!done && !thumb && <><Field label="있었던 일" rows={3} at={a} value={what} onChange={(v) => { setWhat(v); setBad(''); }} hint="본 것만 써 주세요. 보지 못했으면 못 봤다고 써 주세요" err={bad === 'what' && '있었던 일을 써 주세요'} /><Field label="해 준 것" rows={2} at={b} value={did} onChange={(v) => { setDid(v); setBad(''); }} err={bad === 'did' && '해 준 것을 써 주세요'} />
          {names.length > 0 && <Line icon="info" warn>다른 아이 이름이 있어요: {names.join(', ')}. "다른 아이"로 바꿔 주세요</Line>}{send.failed && <Line icon="error" warn>보내지 못했어요. 집에 전화해 주세요. 쓴 것은 그대로 있어요</Line>}<Go send={send} demo={demo} label="집에 알리기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {(done || thumb) && <Kv rows={[['다친 곳', part.join(', ')], ['있었던 일', what], ['해 준 것', did], ...added.map((x) => ['덧붙인 말', x] as [string, string])]} />}
        {done && !thumb && <><Field label="덧붙일 말" value={more} onChange={setMore} hint="보낸 글은 지우지 않아요. 달라진 것을 덧붙여요" /><button className="wc-btn is-outline tw-start" disabled={!more.trim()} onClick={() => { setAdded([...added, more.trim()]); setMore(''); see(title); }}>덧붙이기</button></>}
        <Hush thumb={thumb}>{added.length ? '덧붙였어요' : done ? '집에 알렸어요' : ''}</Hush>
      </div>
    </States>
  );
}

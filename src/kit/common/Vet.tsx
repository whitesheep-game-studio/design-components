import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Choose } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, flip, see } from './desk';
import type { P } from './desk';
import { useSend } from './send';
import { States, useDemoState } from './States';
import './trail.css';
import './living.css';
import './pharmacy.css';
import './bank.css';
import './florist.css';
import './bakery.css';
import './vet.css';

/*
 * WSDS 1.45.0 동물병원 8종.
 * 사람과 동물, 약 이름, 값은 지어낸 예시다. 신호, 양, 시간, 정한 폭, 값은 병원이 정하고 앱이 넘긴다.
 * 병과 약과 마취는 수의사가 정한다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/** 화면에 이미 있는 말을 바뀔 때 읽어만 준다. */
const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 소수점을 살려 읽는다. 숫자가 아니면 0 이다. */
const dec = (v: string) => { const n = Number(v.trim().replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0; };
/** 5.0 이 아니라 5, .5 가 아니라 0.5 로 쓴다. */
const tidy = (n: number) => String(Math.round(n * 100) / 100);
/** 받침이 있으면 앞의 것, 없으면 뒤의 것을 붙인다. */
const josa = (w: string, a: string, b: string) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return `${w}${c >= 0 && c < 11172 && c % 28 ? a : b}`; };

/* ── 급한 순서 보기 ── */

export type Group = 'now' | 'soon' | 'wait';
export type Arrived = { name: string; kind: '개' | '고양이'; at: string; signs: string[]; worse?: boolean };
const GROUPS: { k: Group; title: string; ask: string }[] = [{ k: 'now', title: '바로 봐요', ask: '바로 볼 신호' }, { k: 'soon', title: '곧 봐요', ask: '곧 볼 신호' }, { k: 'wait', title: '차례대로 봐요', ask: '그 밖에' }];
const SIGNS: Record<Group, string[]> = { now: ['숨을 힘들게 쉬어요', '쓰러졌어요', '잇몸이 하얘요', '배가 갑자기 부풀었어요'], soon: ['소변을 못 봐요', '발작을 했어요', '먹으면 안 되는 것을 먹었어요', '많이 아파해요'], wait: ['밥을 덜 먹어요', '몸을 긁어요', '정해 둔 검사예요'] };
const ARRIVED: Arrived[] = [{ name: '보리', kind: '개', at: '오후 2시 10분', signs: ['몸을 긁어요'] }, { name: '나비', kind: '고양이', at: '오후 2시 25분', signs: ['소변을 못 봐요'] }, { name: '달이', kind: '고양이', at: '오후 2시 38분', signs: [] }];

/** 고른 신호 가운데 가장 급한 것으로 묶는다. 몇 분 뒤라고 약속하지 않고 병 이름을 말하지 않는다. */
export function VetTriage({ thumb = false, arrived = ARRIVED, signs = SIGNS }: P & { arrived?: Arrived[]; signs?: Record<Group, string[]> } = {}) {
  const calm = arrived.map((x) => (x.signs.length ? x : { ...x, signs: [signs.wait[0]] }));
  const [all, setAll] = useState(thumb ? calm : arrived);
  const [who, setWho] = useState(thumb ? '' : arrived.find((x) => !x.signs.length)?.name ?? '');
  const [on, setOn] = useState<string[]>([]);
  const [gone, setGone] = useState<Arrived | null>(null);
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null), back = useRef<HTMLButtonElement>(null);
  const fresh = arrived.find((x) => !x.signs.length)?.name ?? '';
  const demo = useDemoState((s) => { setAll(s === 'empty' ? [] : s === 'sorted' ? calm : s === 'now' ? arrived.map((x) => (x.signs.length ? x : { ...x, signs: [signs.now[0]] })) : s === 'worse' ? calm : arrived); setWho(s === 'worse' ? arrived[0].name : ['empty', 'sorted', 'now'].includes(s) ? '' : fresh); setOn(s === 'pick' || s === 'failed' ? [signs.soon[3]] : []); setGone(null); setBad(false); send.reset(); });
  const send = useSend(demo, title);
  const of = (list: string[]): Group | '' => (['now', 'soon', 'wait'] as const).find((g) => list.some((x) => signs[g].includes(x))) ?? '';
  const why = (x: Arrived) => x.signs.filter((s) => signs[of(x.signs) || 'wait'].includes(s)).join(', ');
  const first = all.find((x) => x.name !== who && of(x.signs) === 'now'), to = of(on), him = all.find((x) => x.name === who);
  const say = him ? (him.signs.length ? `${josa(him.name, '이', '')}가 어떻게 나빠졌나요?` : `${josa(him.name, '이의', '의')} 신호를 골라 주세요`) : first ? `${josa(first.name, '이를', '를')} 바로 봐요` : all.length ? '급한 차례로 봐요' : '기다리는 동물이 없어요';
  const put = () => { if (!on.length) { setBad(true); ask.current?.querySelector('button')?.focus(); return; } send.go(() => { setAll(all.map((x) => (x.name === who ? { ...x, signs: on } : x))); setWho(''); setOn([]); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ pick: '신호 고름', sorted: '모두 넣음', now: '바로 볼 동물', worse: '나빠짐' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="동물병원 접수" title={say} sub={him ? '보이는 것을 모두 골라요. 가장 급한 것으로 차례가 정해져요' : first ? `${why(first)}. 수의사를 불러 주세요` : all.length ? '온 차례와 다를 수 있어요. 마지막은 수의사가 정해요' : '오면 신호부터 골라요'} />
        <Off demo={demo} text="신호는 고를 수 있어요. 차례는 말로도 알려 주세요." />
        {him && !thumb && <section className="fw-asks" aria-label={`${him.name} 신호`}>
          {GROUPS.map((g, i) => <Chips key={g.k} legend={g.ask} area={i === 0 ? ask : undefined} all={signs[g.k]} on={on} onPick={(x) => { setOn(flip(on, x)); setBad(false); }} err={i === 0 && bad && '보이는 것을 하나는 골라 주세요'} />)}
          {to && <Line icon={to === 'wait' ? 'info' : 'warning'} warn={to !== 'wait'}><b>{GROUPS.find((g) => g.k === to)!.title}.</b> {on.filter((x) => signs[to].includes(x)).join(', ')}</Line>}
          {send.failed && <Line icon="error" warn>차례에 넣지 못했어요. 급하면 말로 먼저 알려 주세요</Line>}
          <div className="wc-row"><Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="차례에 넣기" busy="넣는 중" again="다시 넣기" onGo={put} />{him.signs.length > 0 && <button className="wc-btn is-outline" onClick={() => { setWho(''); setOn([]); see(title); }}>그대로 두기</button>}</div>
        </section>}
        {gone && !thumb && <Undo at={back} text={`${josa(gone.name, '이를', '를')} 진료실로 보냈어요`} onBack={() => { setAll([...all, gone]); setGone(null); see(title); }} />}
        {GROUPS.map((g) => { const list = all.filter((x) => x.name !== who && of(x.signs) === g.k); return list.length ? <section key={g.k} className="ve-group" data-now={g.k === 'now' ? '' : undefined}><h4>{g.title} <small>{list.length}마리</small></h4><ul className="by-rows">{list.map((x) => <li key={x.name}><span className="ai-grow"><b>{x.name}</b><span>{why(x)}</span><small className="wc-muted">{x.kind}, {x.at}에 왔어요</small></span>{!thumb && <span className="wc-row"><button className={`wc-btn ${g.k === 'now' ? 'is-filled' : 'is-outline'}`} aria-label={`${x.name} 진료실로`} onClick={() => { setAll(all.filter((y) => y !== x)); setGone(x); see(back); }}>진료실로</button>{g.k !== 'now' && !him && <button className="wc-btn is-outline" aria-label={`${x.name} 나빠졌어요`} onClick={() => { setWho(x.name); setOn([]); setGone(null); see(title); }}>나빠졌어요</button>}</span>}</li>)}</ul></section> : null; })}
        {!thumb && all.some((x) => x.kind === '고양이') && <Line icon="info">고양이는 개와 떨어진 조용한 방에서 기다려요</Line>}
        <Hush thumb={thumb}>{him && to ? `${GROUPS.find((g) => g.k === to)!.title}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 몸무게로 약 재기 ── */

export type Drug = { name: string; /** 1kg마다 mg */ per: number; /** 1ml에 mg */ mg: number; /** 한 번에 넣을 수 있는 ml */ max: number };
const DRUG: Drug = { name: '아픔을 줄이는 약', per: 0.2, mg: 1.5, max: 1 };

/** 셈한 과정을 보이고 두 번째 사람은 답을 보지 않고 셈한다. 지난 몸무게로 셈하지 않는다. */
export function WeightDose({ thumb = false, name = '콩이', last = 4.1, drug = DRUG }: P & { name?: string; /** 지난번 몸무게 kg */ last?: number; drug?: Drug } = {}) {
  const [kg, setKg] = useState(thumb ? '4.2' : '');
  const [sure, setSure] = useState(false);
  const [step, setStep] = useState<'weigh' | 'check' | 'odd'>('weigh');
  const [ml, setMl] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), box2 = useRef<Box>(null), again = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setKg(s === 'far' ? '5.3' : s === 'over' ? '42' : ['ready', 'check', 'odd', 'done', 'failed'].includes(s) ? '4.2' : ''); setSure(s === 'over'); setStep(s === 'check' || s === 'failed' ? 'check' : s === 'odd' ? 'odd' : 'weigh'); setMl(s === 'failed' ? '0.56' : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const w = dec(kg), mg = w * drug.per, need = Math.round((mg / drug.mg) * 100) / 100, far = w > 0 && Math.abs(w - last) / last > 0.1, over = need > drug.max, ready = w > 0 && !over && (!far || sure);
  const say = done ? `${tidy(need)}ml로 둘이 같아요` : step === 'odd' ? '두 값이 달라요' : step === 'check' ? '다른 분이 따로 셈해 주세요' : !w ? '오늘 몸무게를 재 주세요' : over ? '한 번에 넣을 양을 넘어요' : far && !sure ? '몸무게를 다시 재 주세요' : `주사기에 ${tidy(need)}ml를 담아요`;
  const sub = done ? '이름과 약을 한 번 더 보고 넣어 주세요' : step === 'odd' ? '몸무게와 약 진하기부터 둘 다 다시 봐요' : step === 'check' ? '앞 사람이 셈한 답은 가려 뒀어요' : !w ? `지난번 ${tidy(last)}kg으로는 셈하지 않아요` : over ? `한 번에 ${tidy(drug.max)}ml까지예요. 소수점이 맞는지 봐요` : far && !sure ? `지난번 ${tidy(last)}kg와 많이 달라요` : '담기 전에 다른 분이 따로 셈해요';
  const next = () => { if (!w) { setBad('kg'); box.current?.focus(); return; } if (far && !sure) { setBad('sure'); again.current?.querySelector('input')?.focus(); return; } if (over) { box.current?.focus(); return; } setStep('check'); setMl(''); see(title); };
  const match = () => { if (!dec(ml)) { setBad('ml'); box2.current?.focus(); return; } if (Math.abs(dec(ml) - need) > 0.011) { setStep('odd'); see(title); return; } send.go(); };
  const Y = 200;
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '잼', far: '지난번과 다름', over: '너무 많음', check: '두 번째 사람', odd: '두 값이 다름', done: '둘이 같음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, ${drug.name}`} title={say} sub={sub} />
        <Off demo={demo} text="셈은 그대로 할 수 있어요. 적은 것은 이어지면 보내요." />
        {step === 'weigh' && !done && !thumb && <Field label="오늘 몸무게" unit="kg" deci at={box} value={kg} onChange={(v) => { setKg(v); setSure(false); setBad(''); }} hint={w ? undefined : '4.2처럼 써요'} err={bad === 'kg' && '몸무게를 숫자로 써 주세요'} />}
        {step === 'weigh' && !done && far && !thumb && <div ref={again}><Check on={sure} onFlip={() => { setSure(!sure); setBad(''); }} title="다시 재도 이 몸무게예요" note={bad === 'sure' ? <span className="cr-warn">다시 재고 눌러 주세요</span> : `지난번 ${tidy(last)}kg, 지금 ${tidy(w)}kg`} /></div>}
        {(step === 'weigh' || done) && ready && <>
          <ol className="ve-sum"><li><span>몸무게 × 1kg마다 넣는 양</span><b>{tidy(w)}kg × {tidy(drug.per)}mg = {tidy(mg)}mg</b></li><li><span>넣는 양 ÷ 약 진하기</span><b>{tidy(mg)}mg ÷ 1ml에 {tidy(drug.mg)}mg = {tidy(need)}ml</b></li></ol>
          <svg className="ve-pic" viewBox="0 0 420 92" role="img" aria-label={`${tidy(drug.max)}ml 주사기에 ${tidy(need)}ml`}><path className="fill" d={`M40 26h${(need / drug.max) * Y * 1.4}v34H40Z`} /><path className="line" d={`M40 26h${Y * 1.4}v34H40ZM40 36H22v14h18M22 43H4M${40 + Y * 1.4} 34h20v18h-20M${60 + Y * 1.4} 43h20M${80 + Y * 1.4} 26v34`} />{Array.from({ length: 11 }, (_, i) => <path key={i} className="line" d={`M${40 + i * Y * 0.14} 60v${i % 5 ? 6 : 12}`} />)}{[0, 0.5, 1].map((x) => <text key={x} x={40 + x * Y * 1.4} y="89" textAnchor="middle">{tidy(x * drug.max)}</text>)}</svg>
        </>}
        {step !== 'weigh' && !done && <Kv rows={[['오늘 몸무게', `${tidy(w)}kg`], ['1kg마다', `${tidy(drug.per)}mg`], ['약 진하기', `1ml에 ${tidy(drug.mg)}mg`]]} />}
        {step === 'check' && !done && !thumb && <><Field label="따로 셈한 양" unit="ml" deci at={box2} value={ml} onChange={(v) => { setMl(v); setBad(''); }} err={bad === 'ml' && '셈한 양을 숫자로 써 주세요'} />{send.failed && <Line icon="error" warn>적지 못했어요. 두 값은 같아요. 다시 적어 주세요</Line>}<div className="wc-row"><Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="두 값 견주기" busy="적는 중" again="다시 적기" onGo={match} /><button className="wc-btn is-outline" onClick={() => { setStep('weigh'); see(title); }}>몸무게로 돌아가기</button></div></>}
        {step === 'odd' && !thumb && <><Line icon="warning" warn>아직 담지 마세요. 그래도 다르면 수의사께 여쭤요</Line><button className="wc-btn is-filled tw-start" onClick={() => { setStep('weigh'); setKg(''); setSure(false); setMl(''); see(title); }}>둘 다 처음부터 셈하기</button></>}
        {step === 'weigh' && !done && !thumb && !over && <button className="wc-btn is-filled tw-start" onClick={next}>다른 분께 넘기기</button>}
        <Hush thumb={thumb}>{step === 'weigh' && w && !done ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 굶은 때 확인 ── */

export type Meal = { label: string; /** 지금부터 몇 시간 전. 모르면 null */ ago: number | null };
const MEALS: Meal[] = [{ label: '오늘 아침 7시', ago: 2 }, { label: '어젯밤 10시', ago: 11 }, { label: '어제 낮 1시', ago: 20 }, { label: '모르겠대요', ago: null }];
const WATER = ['오늘도 마셨어요', '안 마셨어요', '모르겠대요'];

/** 지난 시간만 알려 준다. 마취해도 되는지는 말하지 않는다. 어린 동물이 오래 굶은 것도 알린다. */
export function VetFasting({ thumb = false, name = '보리', meals = MEALS, need = 6, most = 8, kind = 'adult' }: P & { name?: string; meals?: Meal[]; /** 병원이 정한 시간 */ need?: number; /** 어린 동물이 넘기면 안 되는 시간 */ most?: number; kind?: 'adult' | 'young' | 'sugar' } = {}) {
  const [meal, setMeal] = useState(thumb ? meals[1].label : '');
  const [water, setWater] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLFieldSetElement>(null), b = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setMeal(s === 'just' ? meals[0].label : ['enough', 'done', 'failed', 'young', 'sugar'].includes(s) ? meals[1].label : s === 'dunno' ? meals[3].label : ''); setWater(['done', 'failed', 'enough'].includes(s) ? WATER[0] : ''); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done');
  const k = demo.is('young') ? 'young' : demo.is('sugar') ? 'sugar' : kind, it = meals.find((x) => x.label === meal), ago = it?.ago ?? null, long = k === 'young' && ago !== null && ago > most, short = ago !== null && ago < need;
  const say = done ? '수의사에게 넘겼어요' : k === 'sugar' && it ? '수의사께 바로 여쭤요' : !it ? '언제 마지막으로 먹었나요?' : ago === null ? '모른다고 그대로 넘겨요' : long ? `${ago}시간이나 굶었어요` : `먹은 지 ${ago}시간 됐어요`;
  const sub = done ? '정해질 때까지 밥은 주지 않고 기다려요' : k === 'sugar' && it ? '당뇨가 있으면 굶은 시간만으로 정하지 않아요' : !it ? '간식과 약에 섞은 것도 먹은 것이에요' : ago === null ? '짐작해서 적지 않아요' : long ? '어린 동물은 오래 굶으면 힘들어요. 수의사께 바로 말해요' : short ? `정한 ${need}시간이 안 됐어요. 알려 주셔서 고맙다고 말해요` : `정한 ${need}시간이 지났어요. 마취할지는 수의사가 정해요`;
  const go = () => { if (!it) { setBad('meal'); a.current?.querySelector('button')?.focus(); return; } if (!water) { setBad('water'); b.current?.querySelector('button')?.focus(); return; } send.go(); };
  const x = (h: number) => 400 - Math.min(h, 24) * 15.8;
  return (
    <States demo={demo} thumb={thumb} more={{ enough: '정한 시간 지남', just: '조금 전에 먹음', young: '어린데 오래 굶음', sugar: '당뇨가 있음', dunno: '모름', done: '넘김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, ${k === 'young' ? '태어난 지 석 달, ' : k === 'sugar' ? '당뇨가 있어요, ' : ''}오늘 수술`} title={say} sub={sub} />
        <Off demo={demo} text="여쭙고 고를 수는 있어요. 수의사께는 말로 전해 주세요." />
        {(long || (k === 'sugar' && it)) && !done && <Line icon="warning" warn>아래를 다 채우지 않아도 지금 수의사를 불러 주세요</Line>}
        {it && ago !== null && k !== 'sugar' && <svg className="ve-pic" viewBox="0 0 420 96" role="img" aria-label={`먹은 지 ${ago}시간, ${k === 'young' ? `넘기면 안 되는 시간 ${most}시간` : `정한 시간 ${need}시간`}`}><path className="rail" d="M20 50H400" /><path className="band" data-warn={long ? '' : undefined} d={`M${x(ago)} 50H400`} /><path className="mark" d={`M${x(k === 'young' ? most : need)} 32V68`} /><circle className="dot" cx={x(ago)} cy="50" r="11" /><text x={Math.min(Math.max(x(ago), 44), 324)} y="24" textAnchor="middle">먹은 때</text><text x="400" y="24" textAnchor="end">지금</text><text className="dim" x={x(k === 'young' ? most : need)} y="90" textAnchor="middle">{k === 'young' ? most : need}시간</text></svg>}
        {!done && !thumb && <div className="fw-asks"><Chips legend="마지막으로 먹은 때" area={a} all={meals.map((m) => m.label)} on={[meal]} onPick={(v) => { setMeal(v); setBad(''); }} err={bad === 'meal' && '보호자께 여쭙고 골라 주세요'} /><Chips legend="물은요?" area={b} all={WATER} on={[water]} onPick={(v) => { setWater(v); setBad(''); }} err={bad === 'water' && '물도 여쭤봐 주세요'} /></div>}
        {done && <Kv rows={[['마지막으로 먹은 때', meal], ['물', water]]} />}
        {!thumb && !done && <>{send.failed && <Line icon="error" warn>넘기지 못했어요. 수술 전에 말로 꼭 전해 주세요</Line>}<Go send={send} demo={demo} label="수의사에게 넘기기" busy="넘기는 중" again="다시 넘기기" onGo={go} /></>}
        {done && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); setMeal(''); setWater(''); send.reset(); see(title); }}>다시 여쭙기</button>}
        <Hush thumb={thumb}>{it && !done ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 마취 지켜보기 ── */

export type Vital = { k: string; name: string; unit: string; /** 병원이 정한 폭 */ lo: number; hi: number };
export type Reading = { at: string; v: Record<string, number | null> };
const VITALS: Vital[] = [{ k: 'heart', name: '심장', unit: '번', lo: 80, hi: 160 }, { k: 'breath', name: '숨', unit: '번', lo: 8, hi: 30 }, { k: 'oxygen', name: '산소', unit: '%', lo: 95, hi: 100 }, { k: 'press', name: '혈압', unit: 'mmHg', lo: 65, hi: 120 }, { k: 'heat', name: '체온', unit: '도', lo: 36.7, hi: 39.5 }];
const line = (at: string, a: (number | null)[]): Reading => ({ at, v: Object.fromEntries(VITALS.map((x, i) => [x.k, a[i]])) });
const READ: Reading[] = [line('오전 10시 10분', [118, 14, 98, 88, 38.1]), line('오전 10시 15분', [112, 14, 99, 84, 37.9]), line('오전 10시 20분', [114, 12, 98, 86, 37.7]), line('오전 10시 25분', [110, 13, 98, 85, 37.6])];
const NEXTS = ['오전 10시 30분', '오전 10시 35분', '오전 10시 40분', '오전 10시 45분', '오전 10시 50분', '오전 10시 55분'];
const WOKE = [{ k: 'up', t: '머리를 들고 엎드려요', n: '스스로 삼키는지도 봐요' }, { k: 'warm', t: '체온이 돌아왔어요', n: '차가우면 따뜻하게 덮어요' }, { k: 'walk', t: '비틀거리지 않고 걸어요', n: '수술 전에 못 걸었으면 전과 같은지 봐요' }];

/** 벗어난 숫자는 정한 폭과 함께 쓴다. 못 잰 때는 비워 두고, 튜브를 빼도 끝내지 않는다. */
export function AnesthesiaWatch({ thumb = false, name = '보리', vitals = VITALS, readings = READ }: P & { name?: string; vitals?: Vital[]; readings?: Reading[] } = {}) {
  const [rows, setRows] = useState(readings);
  const [put, setPut] = useState<Record<string, string>>({});
  const [step, setStep] = useState<'under' | 'wake' | 'end'>('under');
  const [did, setDid] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), todo = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setRows(s === 'low' ? [...readings, line(NEXTS[0], [124, 9, 92, 78, 37.4])] : s === 'fall' ? [...readings.slice(0, 2), line('오전 10시 20분', [112, 13, 98, 78, 37.7]), line('오전 10시 25분', [111, 13, 98, 72, 37.6]), line(NEXTS[0], [112, 12, 98, 67, 37.5])] : s === 'miss' ? [...readings, line(NEXTS[0], [null, null, null, null, null])] : readings); setPut({}); setStep(s === 'wake' ? 'wake' : s === 'end' ? 'end' : 'under'); setDid(s === 'end' ? WOKE.map((x) => x.k) : []); setBad(''); send.reset(); });
  const send = useSend(demo, title);
  const last = rows[rows.length - 1], at = NEXTS[Math.max(rows.length - readings.length, 0)] ?? '이번';
  const out = vitals.filter((x) => { const n = last.v[x.k]; return n !== null && (n < x.lo || n > x.hi); }), lost = vitals.every((x) => last.v[x.k] === null);
  const fall = vitals.filter((x) => { const t = rows.slice(-4).map((r) => r.v[x.k]); return x.k === 'press' && t.length === 4 && t.every((n, i) => n !== null && (i === 0 || n < (t[i - 1] ?? 0))); });
  const told = (x: Vital) => `${x.name} ${tidy(last.v[x.k] ?? 0)}${x.unit}`;
  const say = step === 'end' ? '다 깨어났어요' : out.length ? '수의사에게 바로 말해요' : fall.length ? `${josa(fall[0].name, '이', '가')} 이어서 내려가요` : lost ? `${last.at}은 비어 있어요` : step === 'wake' ? '아직 지켜봐요' : '정한 폭 안이에요';
  const sub = step === 'end' ? '방으로 옮긴 뒤에도 몇 시간은 자주 봐요' : out.length ? out.map((x) => `${told(x)}. 정한 폭은 ${x.lo}~${x.hi}${x.unit}`).join(', ') : fall.length ? `아직 폭 안이지만 세 번 이어 내려갔어요. 수의사에게 말해요` : lost ? '채워 넣지 않고 그대로 둬요' : step === 'wake' ? '튜브를 뺀 뒤 몇 시간이 가장 조심할 때예요' : `${last.at}에 적었어요`;
  const save = () => { if (vitals.every((x) => !dec(put[x.k] ?? ''))) { setBad('put'); box.current?.focus(); return; } send.go(() => { setRows([...rows, { at, v: Object.fromEntries(vitals.map((x) => [x.k, dec(put[x.k] ?? '') || null])) }]); setPut({}); send.reset(); }); };
  const end = () => { if (did.length < WOKE.length) { setBad('woke'); setTimeout(() => todo.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus()); return; } setStep('end'); see(title); };
  const spark = (x: Vital) => { const t = rows.slice(-6), all = t.map((r) => r.v[x.k]).filter((n): n is number => n !== null), lo = Math.min(x.lo, ...all), hi = Math.max(x.hi, ...all), y = (n: number) => 40 - ((n - lo) / (hi - lo || 1)) * 32, X = (i: number) => 8 + i * 22; let up = false; return <svg className="ve-spark" viewBox="0 0 126 48" aria-hidden="true"><path className="zone" d={`M0 ${y(x.hi)}h126V${y(x.lo)}H0Z`} /><path className="trend" d={t.map((r, i) => { const n = r.v[x.k]; if (n === null) { up = false; return ''; } const c = up ? 'L' : 'M'; up = true; return `${c}${X(i)} ${y(n)}`; }).join('')} />{t.map((r, i) => { const n = r.v[x.k]; return n === null ? <path key={i} className="none" d={`M${X(i)} 4V44`} /> : i === t.length - 1 ? <circle key={i} className="end" data-out={n < x.lo || n > x.hi ? '' : undefined} cx={X(i)} cy={y(n)} r="5" /> : null; })}</svg>; };
  return (
    <States demo={demo} thumb={thumb} more={{ low: '폭을 벗어남', fall: '이어서 내려감', miss: '못 적은 때', wake: '깨는 중', end: '다 깨어남' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, ${step === 'under' ? '마취 중' : step === 'wake' ? '깨는 중' : '끝남'}`} title={say} sub={sub} />
        <Off demo={demo} text="그대로 적을 수 있어요. 적은 것은 이어지면 보내요." />
        {step !== 'end' && <ul className="ve-vitals" aria-label={`${last.at} 숫자`}>{vitals.slice(0, thumb ? 3 : 9).map((x) => { const n = last.v[x.k], off = out.includes(x); return <li key={x.k} data-out={off ? '' : undefined}><span><b>{x.name}</b><small>{x.lo}~{x.hi}</small></span>{spark(x)}<strong>{n === null ? '못 잼' : <>{tidy(n)}<small>{x.unit}</small></>}{off && <em><Icon name="warning" size={18} />{n! < x.lo ? '낮아요' : '높아요'}</em>}</strong></li>; })}</ul>}
        {step === 'wake' && !thumb && <div ref={todo} className="fw-asks">{WOKE.map((x) => <Check key={x.k} on={did.includes(x.k)} onFlip={() => { setDid(flip(did, x.k)); setBad(''); }} title={x.t} note={bad === 'woke' && !did.includes(x.k) ? <span className="cr-warn">아직 못 봤어요. 조금 더 지켜봐요</span> : x.n} />)}</div>}
        {step === 'end' && <Kv rows={[['마지막으로 적은 때', last.at], ...WOKE.map((x) => [x.t, '봤어요'] as [string, string])]} />}
        {step !== 'end' && !thumb && <section className="ai-box" aria-label={`${at} 적기`}><h4>{at}에 잰 값</h4><div className="ve-five">{vitals.map((x, i) => <Field key={x.k} label={x.name} unit={x.unit} deci at={i === 0 ? box : undefined} value={put[x.k] ?? ''} onChange={(v) => { setPut({ ...put, [x.k]: v }); setBad(''); }} err={i === 0 && bad === 'put' && '잰 것을 하나는 써 주세요'} />)}</div><p className="wc-muted">못 잰 것은 비워 둬요</p>
          {send.failed && <Line icon="error" warn>적지 못했어요. 종이에도 써 두고 다시 적어 주세요</Line>}<Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="적기" busy="적는 중" again="다시 적기" onGo={save} /></section>}
        {!thumb && step === 'under' && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('wake'); setDid([]); setBad(''); see(title); }}>튜브를 뺐어요</button>}
        {!thumb && step === 'wake' && <button className="wc-btn is-outline tw-start" onClick={end}>지켜보기 끝내기</button>}
        <Hush thumb={thumb}>{out.length ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 입원장 보기 ── */

export type Task = { /** 지금부터 몇 분 뒤. 늦었으면 0보다 작다 */ in: number; at: string; do: string };
export type Cage = { no: number; name?: string; kind?: string; tasks: Task[]; /** 옮는 병이 있어 따로 둔 장 */ apart?: boolean };
const CAGES: Cage[] = [{ no: 1, name: '보리', kind: '개', tasks: [{ in: 20, at: '오후 3시', do: '밥 조금 주기' }, { in: 80, at: '오후 4시', do: '상처 보기' }] }, { no: 2, name: '나비', kind: '고양이', tasks: [{ in: 5, at: '오후 2시 45분', do: '약 먹이기' }] }, { no: 3, tasks: [] }, { no: 11, name: '구름', kind: '개', apart: true, tasks: [{ in: 10, at: '오후 2시 50분', do: '물과 체온 보기' }] }];
const WEAR = ['가운', '장갑', '덧신'];

/** 늦은 일을 위로 올린다. 옮는 병이 있는 장은 따로 묶고, 갈아입어야 할 일을 누를 수 있다. */
export function KennelBoard({ thumb = false, cages = CAGES, wear = WEAR }: P & { cages?: Cage[]; wear?: string[] } = {}) {
  const [all, setAll] = useState(cages);
  const [undo, setUndo] = useState<{ no: number; t: Task } | null>(null);
  const [on, setOn] = useState<string[]>([]);
  const [inside, setInside] = useState(false);
  const [left, setLeft] = useState(false);
  const [bad, setBad] = useState(0);
  const title = useRef<HTMLHeadingElement>(null), back = useRef<HTMLButtonElement>(null), gear = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { const none = (x: Cage) => ({ ...x, tasks: [] }); setAll(s === 'empty' ? cages.map((x) => ({ no: x.no, tasks: [], apart: x.apart })) : s === 'clear' ? cages.map(none) : s === 'late' ? cages.map((x) => (x.no === 1 ? { ...x, tasks: [{ in: -15, at: '오후 2시 25분', do: '아픔 줄이는 약 먹이기' }, ...x.tasks] } : x)) : s === 'inside' ? cages.map((x) => (x.apart ? x : none(x))) : s === 'out' ? cages.map(none) : cages); setUndo(null); setOn(s === 'inside' ? wear : []); setInside(s === 'inside'); setLeft(s === 'out'); setBad(s === 'failed' ? 2 : 0); });
  const near = all.filter((x) => !x.apart), apart = all.filter((x) => x.apart && x.name), todo = near.filter((x) => x.tasks.length).sort((a, b) => a.tasks[0].in - b.tasks[0].in), late = todo.filter((x) => x.tasks[0].in < 0), rest = near.filter((x) => !x.tasks.length), soon = todo.filter((x) => x.tasks[0].in <= 30).length, any = all.some((x) => x.name);
  const say = !any ? '입원한 동물이 없어요' : left ? '나왔으면 손을 씻어요' : late.length ? `${late[0].name}, ${-late[0].tasks[0].in}분 늦었어요` : todo.length ? `${todo[0].tasks[0].at}, ${todo[0].name}` : apart.some((x) => x.tasks.length) ? '따로 둔 장만 남았어요' : '지금 할 일을 다 했어요';
  const sub = !any ? '새로 들어오면 여기에 나와요' : left ? '가운과 장갑, 덧신은 그 방 통에 버려요' : late.length ? late[0].tasks[0].do : todo.length ? todo[0].tasks[0].do : apart.some((x) => x.tasks.length) ? (inside ? '나올 때 벗고 손을 씻어요' : '들어가기 전에 갈아입어요') : '다음 일이 생기면 위에 나와요';
  const did = (x: Cage) => { if (demo.is('failed')) { setBad(x.no); return; } setAll(all.map((y) => (y.no === x.no ? { ...y, tasks: y.tasks.slice(1) } : y))); setUndo({ no: x.no, t: x.tasks[0] }); setBad(0); see(back); };
  const enter = () => { if (on.length < wear.length) { setBad(-1); setTimeout(() => gear.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus()); return; } setInside(true); setLeft(false); setBad(0); };
  const row = (x: Cage, can: boolean) => <li key={x.no}><i className="ve-no">{x.no}</i><span className="ai-grow"><b>{x.name}</b>{x.tasks.length ? <span>{x.tasks[0].do}</span> : <span className="wc-muted">할 일이 없어요</span>}{x.tasks.length > 0 && <small className={x.tasks[0].in < 0 ? 'cr-warn' : 'wc-muted'}>{x.tasks[0].in < 0 ? `${-x.tasks[0].in}분 늦음, ${x.tasks[0].at}` : x.tasks[0].at}{x.tasks.length > 1 ? `. 다음은 ${x.tasks[1].at}` : ''}</small>}{bad === x.no && <small className="cr-warn">적지 못했어요. 이미 했으면 다시 하지 말고 적기만 다시 눌러요</small>}</span>{can && !thumb && x.tasks.length > 0 && <button className={`wc-btn ${x === todo[0] || x.apart ? 'is-filled' : 'is-outline'}`} aria-label={`${x.name}, ${x.tasks[0].do} 했어요`} onClick={() => did(x)}>{bad === x.no ? '다시 적기' : '했어요'}</button>}</li>;
  return (
    <States demo={demo} thumb={thumb} more={{ late: '늦은 일', inside: '따로 둔 장 안', out: '나온 뒤', clear: '다 함' }} show={{ offline: null, failed: null, empty: null }}>
      <div className="wc ai">
        <Head at={title} over="입원장" title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 것이에요. 한 일은 이어지면 보내요. 다른 분이 했는지 말로 확인해 주세요." />
        {undo && !thumb && <Undo at={back} text={`${undo.t.do}, 했다고 적었어요`} onBack={() => { setAll(all.map((y) => (y.no === undo.no ? { ...y, tasks: [undo.t, ...y.tasks] } : y))); setUndo(null); see(title); }} />}
        {any && <ul className="by-rows ve-cages">{[...todo, ...rest.filter((x) => x.name)].slice(0, thumb ? 3 : 99).map((x) => row(x, true))}</ul>}
        {!thumb && rest.some((x) => !x.name) && <p className="wc-muted">빈 장 {rest.filter((x) => !x.name).map((x) => `${x.no}번`).join(', ')}</p>}
        {apart.length > 0 && !thumb && <section className="ve-apart" aria-label="따로 둔 장"><h4>따로 둔 장 <small>맨 끝에 돌봐요</small></h4>
          {!inside && soon > 0 && <Line icon="schedule">다른 장에 곧 할 일이 {soon}개 있어요. 급하지 않으면 그 뒤에 들어가요</Line>}
          {!inside && apart.some((x) => x.tasks.length) && <><div ref={gear} className="ve-wear">{wear.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => { setOn(flip(on, x)); setBad(0); }} title={x} note={bad === -1 && !on.includes(x) ? <span className="cr-warn">아직 안 입었어요</span> : undefined} />)}</div></>}
          <ul className="by-rows ve-cages">{apart.map((x) => row(x, inside))}</ul>
          {inside ? <button className="wc-btn is-outline tw-start" onClick={() => { setInside(false); setOn([]); setLeft(true); setUndo(null); see(title); }}>방에서 나왔어요</button> : apart.some((x) => x.tasks.length) && <button className="wc-btn is-outline tw-start" onClick={enter}>갈아입고 들어가기</button>}</section>}
      </div>
    </States>
  );
}

/* ── 조심해서 다루기 ── */

const CALM = ['몸이 풀려 있어요', '먼저 다가와요'], TENSE = ['몸을 낮춰요', '귀를 뒤로 젖혀요', '자꾸 입술을 핥아요'], STOP = ['굳어서 안 움직여요', '숨으려고 해요', '하악거리거나 으르렁거려요'];
const WORKED = ['수건을 느슨하게 덮기', '바닥에서 하기', '간식 조금씩', '보호자가 곁에', '문 닫고 조용히'];

/** 보이는 몸짓으로 이어 할지 멈출지 말한다. 성격을 적지 않고 통한 방법만 남긴다. */
export function HandlingNote({ thumb = false, name = '나비', past = ['수건을 느슨하게 덮기', '문 닫고 조용히'], avoid = ['저울에 바로 올리기', '여럿이 둘러싸기'] }: P & { name?: string; /** 지난번에 통한 것. 없으면 처음 온 동물 */ past?: string[]; avoid?: string[] } = {}) {
  const [on, setOn] = useState<string[]>(thumb ? [TENSE[1]] : []);
  const [good, setGood] = useState<string[]>([]);
  const [rest, setRest] = useState(false);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null), way = useRef<HTMLFieldSetElement>(null);
  const demo = useDemoState((s) => { setOn(s === 'calm' || s === 'done' || s === 'failed' ? [CALM[0]] : s === 'tense' ? [TENSE[1]] : s === 'stop' || s === 'rest' ? [STOP[1]] : []); setGood(s === 'done' || s === 'failed' ? [WORKED[0]] : []); setRest(s === 'rest'); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), first = demo.is('first') || !past.length;
  const lv = on.some((x) => STOP.includes(x)) ? 'stop' : on.some((x) => TENSE.includes(x)) ? 'tense' : on.length ? 'calm' : '';
  const say = done ? '다음 분도 이렇게 해요' : rest ? '한 시간 넘게 쉬게 해요' : { '': `${josa(name, '이는', '는')} 지금 어때요?`, calm: '이어서 해도 돼요', tense: '천천히 해요', stop: '멈추고 숨게 해 줘요' }[lv];
  const sub = done ? '보호자가 보아도 괜찮은 말로만 적었어요' : rest ? '들여다보거나 부르지 않아요. 다시 볼 때 몸짓을 새로 골라요' : { '': '만지기 전에 몇 초 떨어져서 봐요', calm: '가끔 손을 떼고 계속 편한지 봐요', tense: '손을 떼고 기다렸다가 짧게 나눠서 해요', stop: '더 하면 더 무서워하고 서로 다쳐요' }[lv];
  const save = () => { if (!on.length) { setBad('on'); ask.current?.querySelector('button')?.focus(); return; } if (!good.length) { setBad('good'); way.current?.querySelector('button')?.focus(); return; } send.go(); };
  const pick = (x: string) => { setOn(flip(on, x)); setBad(''); };
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '편안함', tense: '긴장함', stop: '멈추기', rest: '쉬는 중', first: '처음 옴', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, 고양이`} title={say} sub={sub} />
        <Off demo={demo} text="지난 기록은 볼 수 있어요. 적은 것은 이어지면 보내요." />
        {!rest && !done && !thumb && <div className="fw-asks"><Chips legend="편안해 보여요" area={ask} all={CALM} on={on} onPick={pick} err={bad === 'on' && '보이는 몸짓을 하나는 골라 주세요'} /><Chips legend="긴장해 보여요" all={TENSE} on={on} onPick={pick} /><Chips legend="무서워해요" all={STOP} on={on} onPick={pick} /></div>}
        {lv === 'stop' && !rest && !done && <><ul className="ph-how"><li>손을 떼고 물러나요</li><li>상자나 수건 안에 숨게 해요</li><li>불을 낮추고 문을 닫아요</li></ul><Line icon="warning" warn>목덜미를 잡거나 여럿이 누르지 않아요</Line>{!thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setRest(true); see(title); }}>쉬게 할게요</button>}<Line icon="info">지금 꼭 해야 하는 치료면 어떻게 할지 수의사께 여쭤요</Line></>}
        {rest && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setRest(false); setOn([]); see(title); }}>다시 보고 고르기</button>}
        {!done && lv !== 'stop' && <Kv rows={first ? [['지난번에 통한 것', '처음 와서 아직 없어요. 보호자께 여쭤봐요']] : [['지난번에 통한 것', past.join(', ')], ['하지 않을 것', avoid.join(', ')]]} />}
        {!done && !rest && lv && lv !== 'stop' && !thumb && <><Chips legend="이번에 통한 것" area={way} all={WORKED} on={good} onPick={(x) => { setGood(flip(good, x)); setBad(''); }} err={bad === 'good' && '통한 것을 하나는 골라 주세요'} />{send.failed && <Line icon="error" warn>적지 못했어요. 고른 것은 그대로 있어요</Line>}<Go send={send} demo={demo.is('offline') ? { ...demo, is: () => false } : demo} label="다음 분께 남기기" busy="적는 중" again="다시 남기기" onGo={save} /></>}
        {done && <><Kv rows={[['오늘 본 몸짓', on.join(', ')], ['통한 것', good.join(', ')]]} />{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('done')) demo.back(); setOn([]); setGood([]); send.reset(); see(title); }}>새로 적기</button>}</>}
        <Hush thumb={thumb}>{lv && !done && !rest ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 진료비 미리 알리기 ── */

export type Fee = { k: string; name: string; lo: number; hi: number; /** 고를 수 있는 것 */ extra?: boolean; note?: string };
const FEES: Fee[] = [{ k: 'see', name: '진찰', lo: 15000, hi: 15000 }, { k: 'blood', name: '피검사', lo: 60000, hi: 80000 }, { k: 'cut', name: '다리 수술과 마취', lo: 350000, hi: 450000, note: '걸리는 때에 따라 달라요' }, { k: 'stay', name: '하룻밤 입원', lo: 50000, hi: 50000, extra: true, note: '집에서 돌봐도 돼요' }, { k: 'collar', name: '핥지 못하게 하는 목 보호대', lo: 12000, hi: 12000, extra: true, note: '집에 있으면 가져오세요' }];
const TELL = [{ k: 'what', t: '무엇이 안 좋은지' }, { k: 'how', t: '왜 하고 어떻게 하는지' }, { k: 'risk', t: '한 뒤에 생길 수 있는 일' }, { k: 'keep', t: '앞뒤로 지켜 주실 것' }];
const CALLS = ['5만 원 더 들 것 같으면', '10만 원 더 들 것 같으면', '조금이라도 더 들면'];

/** 합계는 낮은 값과 높은 값으로 쓰고 고를 것은 꺼 둔다. 안 하기도 같은 크기로 두고 까닭을 묻지 않는다. */
export function VetEstimate({ thumb = false, name = '보리', fees = FEES, more = 80000 }: P & { name?: string; fees?: Fee[]; /** 치료하다 더 들 것 같은 값 */ more?: number } = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [call, setCall] = useState('');
  const [step, setStep] = useState<'cost' | 'tell' | 'no' | 'over' | 'kept'>('cost');
  const [did, setDid] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null), ask = useRef<HTMLFieldSetElement>(null), todo = useRef<HTMLDivElement>(null);
  const demo = useDemoState((s) => { setOn(s === 'extra' ? ['stay'] : []); setCall(['tell', 'done', 'failed', 'over', 'extra'].includes(s) ? CALLS[0] : ''); setStep(s === 'tell' || s === 'failed' || s === 'urgent' ? 'tell' : s === 'no' ? 'no' : s === 'over' ? 'over' : 'cost'); setDid(s === 'done' || s === 'failed' ? TELL.map((x) => x.k) : s === 'tell' ? ['what'] : []); setBad(''); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), urgent = demo.is('urgent');
  const list = fees.filter((x) => !x.extra || on.includes(x.k)), lo = list.reduce((a, x) => a + x.lo, 0), hi = list.reduce((a, x) => a + x.hi, 0);
  const span = (a: number, b: number) => (a === b ? `${comma(a)}원` : `${comma(a)}~${comma(b)}원`);
  const say = done ? '동의를 받았어요' : step === 'no' ? '오늘은 안 하기로 했어요' : step === 'over' ? `${comma(more)}원 더 들 것 같아요` : step === 'kept' ? '정한 대로 할게요' : urgent ? '먼저 치료하고 있어요' : step === 'tell' ? '하기 전에 말씀드려요' : span(lo, hi);
  const sub = done ? '언제든 마음을 바꾸실 수 있어요' : step === 'no' ? '마음이 바뀌면 언제든 말씀하시면 돼요' : step === 'over' ? '더 하기 전에 보호자께 먼저 전화해요' : step === 'kept' ? '처음에 알려 드린 값과 함께 적어 뒀어요' : urgent ? '늦으면 위험해서 설명과 동의는 뒤에 받아요' : step === 'tell' ? '하나씩 말씀드리고 눌러요' : '진료를 마치면 이 사이에서 정해져요';
  const next = () => { if (!call) { setBad('call'); ask.current?.querySelector('button')?.focus(); return; } setStep('tell'); setBad(''); see(title); };
  const agree = () => { if (did.length < TELL.length) { setBad('tell'); setTimeout(() => todo.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus()); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ extra: '하나 더 고름', tell: '설명하는 중', urgent: '급해서 먼저', over: '더 들 것 같음', done: '동의함', no: '오늘은 안 함' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${name}, 다리 수술`} title={say} sub={sub} />
        <Off demo={demo} text="값은 볼 수 있어요. 동의는 종이로 받아도 돼요." />
        {step === 'cost' && !done && <>
          <section aria-label="꼭 하는 것"><h4>꼭 하는 것</h4><ul className="ve-fees">{fees.filter((x) => !x.extra).slice(0, thumb ? 2 : 99).map((x) => <li key={x.k}><span>{x.name}{x.note && <small>{x.note}</small>}</span><b>{span(x.lo, x.hi)}</b></li>)}</ul></section>
          {!thumb && <><section className="fw-asks" aria-label="고를 수 있는 것"><h4>고를 수 있는 것</h4>{fees.filter((x) => x.extra).map((x) => <Check key={x.k} on={on.includes(x.k)} onFlip={() => setOn(flip(on, x.k))} title={x.name} note={x.note} end={<b>{span(x.lo, x.hi)}</b>} />)}</section>
            <Chips legend="이럴 때 먼저 전화드려요" area={ask} all={CALLS} on={[call]} onPick={(v) => { setCall(v); setBad(''); }} err={bad === 'call' && '언제 전화드릴지 여쭙고 골라 주세요'} />
            <div className="bk-even"><button className="wc-btn is-filled" onClick={next}>이대로 하기</button><button className="wc-btn is-outline" onClick={() => { setStep('no'); see(title); }}>오늘은 안 하기</button></div></>}
        </>}
        {step === 'tell' && !done && <><div ref={todo} className="fw-asks">{TELL.map((x) => <Check key={x.k} on={did.includes(x.k)} onFlip={() => { setDid(flip(did, x.k)); setBad(''); }} title={x.t} note={bad === 'tell' && !did.includes(x.k) ? <span className="cr-warn">아직 말씀드리지 않았어요</span> : undefined} />)}</div>
          <Kv rows={[['예상 값', span(lo, hi)], ...(call ? [['먼저 전화', call] as [string, string]] : [])]} />{send.failed && <Line icon="error" warn>동의를 적지 못했어요. 종이로 받아 두고 다시 적어 주세요</Line>}
          <div className="wc-row"><Go send={send} demo={demo} label="보호자가 동의했어요" busy="적는 중" again="다시 적기" onGo={agree} />{!urgent && <button className="wc-btn is-outline" onClick={() => { setStep('cost'); see(title); }}>값 다시 보기</button>}</div></>}
        {step === 'over' && !thumb && <><Kv rows={[['처음 알려 드린 값', span(lo, hi)], ['더 들 것 같은 값', span(more, more)], ['모두 하면', span(lo + more, hi + more)], ['까닭', '뼈를 붙이는 핀이 하나 더 필요해요']]} /><Choose legend="전화로 여쭤본 답" ways={[{ k: 'go', title: '더 해 주세요' }, { k: 'stop', title: '처음 정한 데까지만 해 주세요', note: '그때 무엇이 달라지는지 수의사가 말씀드려요' }]} on={call === 'go' || call === 'stop' ? call : ''} onPick={(v) => { setCall(v); setBad(''); }} err={bad === 'over' && '여쭤본 답을 골라 주세요'} /><button className="wc-btn is-filled tw-start" onClick={() => { if (call !== 'go' && call !== 'stop') { setBad('over'); return; } setStep('kept'); see(title); }}>답 적기</button></>}
        {step === 'kept' && <Kv rows={[['보호자 답', call === 'go' ? '더 해 주세요' : '처음 정한 데까지만'], ['예상 값', call === 'go' ? span(lo + more, hi + more) : span(lo, hi)]]} />}
        {step === 'no' && <><ul className="ph-how"><li>집에서 조심할 것을 적어 드려요</li><li>이럴 때는 바로 오시라고 알려 드려요</li><li>오늘 한 진찰 값만 받아요</li></ul>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('cost'); see(title); }}>값 다시 보기</button>}</>}
        {done && <Kv rows={[['예상 값', span(lo, hi)], ['먼저 전화', call], ['설명한 것', TELL.map((x) => x.t).join(', ')]]} />}
        <Hush thumb={thumb}>{step === 'cost' && !done && on.length ? `합계 ${span(lo, hi)}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 보내는 날 준비 ── */

export type Asking = { k: string; q: string; ways: { k: string; title: string; note?: string }[] };
const YET = { k: 'yet', title: '아직 모르겠어요' };
const ASKS: Asking[] = [{ k: 'with', q: '곁에 계실까요?', ways: [{ k: 'all', title: '끝까지 곁에 있을게요' }, { k: 'some', title: '인사하고 나와 있을게요', note: '저희가 끝까지 곁에 있어요' }, YET] }, { k: 'place', q: '어디가 좋을까요?', ways: [{ k: 'room', title: '병원의 조용한 방' }, { k: 'home', title: '집', note: '수의사가 갈 수 있는 날을 알려 드려요' }, YET] }, { k: 'after', q: '그 뒤에는 어떻게 할까요?', ways: [{ k: 'hall', title: '장례 시설로 가기' }, { k: 'take', title: '집으로 데려가기' }, { k: 'leave', title: '병원에 맡기기' }, YET] }];
const KEEP = ['발도장', '털 조금', '목걸이'];
const TOLD = ['먼저 잠드는 주사를 놓아요. 몇 분이면 깊이 잠들어요', '잠든 뒤에 다른 주사를 놓으면 숨과 심장이 멈춰요', '눈을 뜨고 있거나 몸이 살짝 움직일 수 있어요. 아파서가 아니에요', '원하시는 만큼 함께 계셔도 돼요'];

/** 재촉하지 않는다. 모든 물음에 아직 모르겠어요를 두고, 정하지 않아도 넘어갈 수 있다. */
export function FarewellPlan({ thumb = false, name = '콩이', asks = ASKS, told = TOLD, until = '1월 27일' }: P & { name?: string; asks?: Asking[]; told?: string[]; /** 등록한 곳에 알릴 날 */ until?: string } = {}) {
  const [v, setV] = useState<Record<string, string>>(thumb ? { with: 'all' } : {});
  const [keep, setKeep] = useState<string[]>([]);
  const [wait, setWait] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setV(['some', 'done', 'failed'].includes(s) ? { with: 'all', place: 'room', after: s === 'some' ? '' : 'yet' } : {}); setKeep(s === 'done' ? [KEEP[0]] : []); setWait(s === 'wait'); send.reset(); });
  const send = useSend(demo, title), done = send.done || demo.is('done'), after = demo.is('after');
  const say = after ? `${josa(name, '이를', '를')} 보내셨어요` : done ? '말씀하신 대로 준비할게요' : wait ? '천천히 생각하셔도 돼요' : `${josa(name, '이와', '와')} 보내는 날`;
  const sub = after ? '아래 일은 천천히 하셔도 돼요' : done ? '그날에도 바꾸실 수 있어요' : wait ? '여기까지 고른 것은 그대로 두었어요' : '정하지 않고 두셔도 돼요. 언제든 바꿀 수 있어요';
  const said = (a: Asking) => a.ways.find((w) => w.k === v[a.k] && w.k !== 'yet')?.title ?? '그날 다시 여쭐게요';
  return (
    <States demo={demo} thumb={thumb} more={{ some: '고르는 중', wait: '더 생각하기', done: '준비함', after: '보낸 뒤' }} show={{ offline: null, failed: null }}>
      <div className="wc ai ve-quiet">
        <Head at={title} title={say} sub={sub} />
        <Off demo={demo} text="고른 것은 이 화면에 있어요. 급하면 말씀으로 해 주셔도 돼요." />
        {after ? <><dl className="ve-later"><div><dt>등록한 곳에 알리기</dt><dd>{until}까지예요. 원하시면 저희가 도와드려요</dd></div><div><dt>남은 약과 밥</dt><dd>약은 병원에 가져다주시면 돼요</dd></div><div><dt>예약과 알림</dt><dd>저희가 모두 멈췄어요</dd></div></dl><p>이야기할 곳이 필요하시면 언제든 말씀해 주세요.</p></>
          : wait ? <button className="wc-btn is-outline tw-start" onClick={() => { if (demo.is('wait')) demo.back(); setWait(false); see(title); }}>이어서 고르기</button>
          : done ? <><Kv rows={[...asks.map((a) => [a.q, said(a)] as [string, string]), ['간직할 것', keep.length ? keep.join(', ') : '그날 다시 여쭐게요']]} /><button className="wc-btn is-outline tw-start" onClick={() => { const was = v, k = keep; if (demo.is('done')) demo.back(); setV(was); setKeep(k); send.reset(); see(title); }}>바꾸기</button></>
          : <div className="fw-asks">{asks.slice(0, thumb ? 1 : 9).map((a) => <Choose key={a.k} legend={a.q} ways={a.ways} on={v[a.k] ?? ''} onPick={(k) => setV({ ...v, [a.k]: k })} />)}
            {!thumb && <><Chips legend="간직하고 싶으신 것" all={KEEP} on={keep} onPick={(x) => setKeep(flip(keep, x))} />
              <details className="lv-more"><summary>그날 어떤 일이 있는지 보기</summary><ol className="ph-how">{told.map((x) => <li key={x}>{x}</li>)}</ol></details>
              {send.failed && <Line icon="error" warn>아직 전하지 못했어요. 고르신 것은 그대로 있어요</Line>}
              <div className="bk-even"><Go send={send} demo={demo} label="이대로 부탁드려요" busy="전하는 중" again="다시 전하기" onGo={() => send.go()} /><button className="wc-btn is-outline" onClick={() => { setWait(true); see(title); }}>더 생각할게요</button></div></>}</div>}
      </div>
    </States>
  );
}

import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Choose, digits, first } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, num, see } from './desk';
import type { P } from './desk';
import { Bar, dayOf } from './office';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.28.0 재고 관리 8종.
 * 물건과 번호는 지어낸 예시다. 수가 움직이면 앞뒤를 함께 쓰고, 맞지 않는 수는 숨기지 않고, 안전하다고 정하지 않는다.
 */

/* ── 창고 사이 옮기기 ── */

/** 보내면 가는 중으로 따로 센다. 남는 수를 미리 쓴다. 받은 수가 다르면 두 쪽에 함께 알린다. */
export function StockTransfer({ thumb = false, have = 120, kept = 30 }: P & { have?: number; /** 잡아 둔 수 */ kept?: number } = {}) {
  const [to, setTo] = useState('판교');
  const [n, setN] = useState('40');
  const [got, setGot] = useState('40');
  const [step, setStep] = useState<'form' | 'way' | 'in'>('form');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setTo('판교'); setN(s === 'over' ? '100' : '40'); setGot(s === 'short' ? '38' : '40'); setStep(s === 'way' || s === 'short' ? 'way' : 'form'); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), hand = useRef<Box>(null);
  const send = useSend(demo, title);
  const free = have - kept, want = num(n), here = num(got), lack = want - here;
  const go = () => { if (!want || want > free) { setBad(true); box.current?.focus(); return; } send.go(() => { setGot(String(want)); setStep('way'); send.reset(); }); };
  const take = () => { if (!got) { setBad(true); hand.current?.focus(); return; } setStep('in'); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '모자람', way: '가는 중', short: '덜 옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="포장 상자 중간 크기" title={step === 'form' ? '어디로 몇 개를 보낼까요?' : step === 'way' ? `${comma(want)}개가 ${josa(to, '으로/로')} 가는 중이에요` : lack ? `${comma(here)}개를 받았어요. ${lack > 0 ? `${comma(lack)}개가 모자라요` : `${comma(-lack)}개가 더 왔어요`}` : `${comma(here)}개를 모두 받았어요`} sub={step === 'form' ? `성수에 ${comma(have)}개, 그 가운데 ${kept}개는 잡아 뒀어요` : step === 'way' ? '도착할 때까지 두 창고 어디에도 세지 않아요' : lack ? '성수와 판교에 함께 알렸어요. 까닭은 나중에 써도 돼요' : '이제 판교 재고예요'} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {step === 'form' && <><Chips legend="받는 곳" all={['판교', '부산 가게']} on={[to]} onPick={setTo} /><Field label="보낼 수" unit="개" at={box} value={n} onChange={(v) => { setN(digits(v)); setBad(false); }} err={bad && (want ? `${comma(free)}개까지 보낼 수 있어요. 잡아 둔 ${kept}개는 못 보내요` : '몇 개인지 넣어 주세요')} /></>}
        <Kv rows={[['성수', step === 'form' ? `${comma(have)}개에서 ${want > 0 && want <= free ? comma(have - want) : '-'}개로` : `${comma(have - want)}개`], ['가는 중', step === 'in' ? (lack > 0 ? `${comma(lack)}개, 찾는 중` : '없음') : `${step === 'form' ? '보내면 ' : ''}${want <= free ? comma(want) : '-'}개`], [to, step === 'in' ? `${comma(25 + here)}개` : '25개']]} />
        {!thumb && <>{step === 'form' && <>{send.failed && <Notice title="보내지 못했어요" text="두 창고의 수는 그대로예요." />}<Go send={send} demo={demo} label="보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
          {step === 'way' && <><Field label="받은 수" unit="개" at={hand} value={got} onChange={(v) => { setGot(digits(v)); setBad(false); }} err={bad && '받은 수를 넣어 주세요'} hint="세어 보고 다르면 센 대로 넣어요" /><div className="wc-row"><button className="wc-btn is-filled" onClick={take}>{to}에서 받기</button><button className="wc-btn is-text" onClick={() => { setStep('form'); see(title); }}>보내기 되돌리기</button></div></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 재고 잡아 두기 ── */

type Hold = { id: string; who: string; n: number; by: string; mine?: boolean };
const HOLDS: Hold[] = [{ id: 'a', who: '하늘푸드', n: 20, by: '2026-12-28', mine: true }, { id: 'b', who: '별빛상사', n: 10, by: '2027-01-08' }];

/** 쓸 수 있는 수에서만 잡는다. 끝나는 날이 꼭 있다. 남의 몫을 풀면 까닭을 남기고 알린다. */
export function StockHold({ thumb = false, have = 80 }: P & { have?: number } = {}) {
  const [list, setList] = useState<Hold[]>(HOLDS);
  const [who, setWho] = useState('');
  const [n, setN] = useState('10');
  const [by, setBy] = useState('2027-01-04');
  const [bad, setBad] = useState('');
  const [open, setOpen] = useState('');
  const [why, setWhy] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'empty' ? [] : HOLDS); setWho(['failed', 'over'].includes(s) ? '새벽가게' : ''); setN(s === 'over' ? '70' : '10'); setBy('2027-01-04'); setBad(''); setOpen(''); setWhy(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<Box>(null), d = useRef<Box>(null);
  const send = useSend(demo, title);
  const held = list.reduce((s, h) => s + h.n, 0), free = have - held, want = num(n);
  const go = () => { const m = !who.trim() ? 'who' : !want || want > free ? 'n' : !by || by <= '2026-12-25' ? 'by' : ''; setBad(m); if (m) { (m === 'who' ? a : m === 'n' ? b : c).current?.focus(); return; } send.go(() => { setList([...list, { id: `n${list.length}`, who: who.trim(), n: want, by, mine: true }]); setWho(''); setN('10'); setSay(`${who.trim()} 몫으로 ${want}개를 잡았어요.`); send.reset(); }); };
  const drop = (h: Hold) => { if (!h.mine && !why.trim()) { setBad('why'); d.current?.focus(); return; } setList(list.filter((x) => x.id !== h.id)); setOpen(''); setWhy(''); setBad(''); setSay(h.mine ? `${h.who} 몫을 풀었어요.` : `${h.who} 몫을 풀고 맡은 하늘 님에게 알렸어요.`); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '모자람', soon: '곧 풀림' }} show={{ loading: <Loading what="재고" title="나무 쟁반" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`나무 쟁반, 모두 ${comma(have)}개`} title={`${comma(free)}개를 더 쓸 수 있어요`} big sub={list.length ? `${comma(held)}개는 잡아 뒀어요` : '잡아 둔 것이 없어요'} />
        <Off demo={demo} text="아까 받은 수예요. 이어지면 잡을 수 있어요." />
        {demo.is('soon') && <Notice kind="info" title="하늘푸드 몫 20개가 12월 28일에 풀려요" text="더 두려면 그 전에 날을 늘려 주세요. 지나면 누구나 쓸 수 있어요." />}
        {list.length > 0 && <ul className="ai-list">{list.slice(0, thumb ? 2 : undefined).map((h) => <li key={h.id} className="lv-wrap"><span className="ai-grow"><b>{h.who}, {h.n}개</b><small>{dayOf(h.by)}까지 · {h.mine ? '내가 잡음' : '하늘 님이 잡음'}</small></span>{!thumb && open !== h.id && <button className="wc-btn is-text" aria-label={`${h.who} 몫 풀기`} onClick={() => { if (h.mine) drop(h); else { setOpen(h.id); setBad(''); see(d); } }}>풀기</button>}
          {open === h.id && <div className="ai-box fa-form of-wide"><Field label="왜 푸나요?" at={d} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭을 써 주세요. 하늘 님에게 함께 가요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => drop(h)}>풀고 알리기</button><button className="wc-btn is-text" onClick={() => setOpen('')}>그대로 두기</button></div></div>}</li>)}</ul>}
        {!thumb && <div className="ai-box fa-form"><h4>새로 잡아 두기</h4><Field label="누구 몫" at={a} value={who} onChange={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '누구 몫인지 써 주세요'} /><Field label="몇 개" unit="개" at={b} value={n} onChange={(v) => { setN(digits(v)); setBad(''); }} err={bad === 'n' && (want ? `${comma(free)}개까지 잡을 수 있어요. 다음은 12월 28일에 20개가 풀려요` : '몇 개인지 넣어 주세요')} hint={want && want <= free ? `잡으면 ${comma(free - want)}개가 남아요` : undefined} /><Field label="언제까지" type="date" short at={c} value={by} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '끝나는 날을 골라 주세요. 내일부터 돼요'} hint="지나면 저절로 풀려요" />{send.failed && <Notice title="잡지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="잡아 두기" busy="잡는 중" again="다시 잡기" onGo={go} /></div>}
        <Say thumb={thumb}>{send.busy ? '잡는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 넣을 자리 찾기 ── */

type Slot = { id: string; name: string; n: number; spot: string; say: string; why: string; room: number };
const SLOTS: Slot[] = [{ id: 'a', name: '포장 테이프', n: 50, spot: 'B-3-1', say: '2구역 3줄, 맨 아래 칸', why: '무거워서 낮은 자리예요', room: 80 }, { id: 'b', name: '라벨 종이', n: 24, spot: 'B-1-4', say: '2구역 1줄, 위 칸', why: '자주 꺼내서 문 가까이예요', room: 60 }];

/** 자리 하나를 크게 보인다. 찍어야 넣은 것이다. 다른 자리면 묻고, 꽉 찼으면 나눠 넣는다. */
export function Putaway({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState('');
  const [bad, setBad] = useState(false);
  const [second, setSecond] = useState(false);
  const demo = useDemoState((s) => { setAt(s === 'done' ? 2 : 0); setCode(''); setWrong(s === 'wrong' ? 'B-3-2' : ''); setBad(false); setSecond(false); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), alt = useRef<HTMLButtonElement>(null);
  const full = demo.is('full') && at === 0, s = SLOTS[at], spot = second ? 'B-5-1' : s?.spot, part = full ? (second ? s.n - 30 : 30) : s?.n;
  const next = () => { setCode(''); setWrong(''); setBad(false); if (full && !second) setSecond(true); else { setSecond(false); setAt(at + 1); } see(title); };
  const put = () => { const v = code.trim().toUpperCase(); if (!v) { setBad(true); box.current?.focus(); return; } if (v !== spot) { setWrong(v); see(alt); return; } next(); };
  return (
    <States demo={demo} thumb={thumb} more={{ wrong: '다른 자리', full: '꽉 참', cold: '차게 둘 것', done: '다 넣음' }} show={{ loading: <Loading what="넣을 것" title="넣을 자리" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={s ? `${josa(s.name, '을/를')} ${comma(part)}개, ${SLOTS.length}가지 가운데 ${at + 1}번째` : '오늘 받은 것'} title={s ? spot : '모두 넣었어요'} big={!!s} sub={s ? (demo.is('cold') ? '냉장 구역 1줄, 가운데 칸으로만 넣을 수 있어요' : second ? '2구역 5줄, 맨 아래 칸' : s.say) : '2가지, 74개예요'} />
        <Off demo={demo} text="넣은 것은 기기에 적고, 이어지면 올려요." />
        {s && <>{full && <Notice kind="info" title={second ? '나머지 20개를 여기에 넣어요' : '여기에는 30개까지만 들어가요'} text={second ? '앞자리에 30개를 넣었어요.' : '나머지 20개는 다음 자리를 알려 드려요.'} />}
          {demo.is('cold') ? <Line icon="ac_unit">2~8도로 두어야 해요. 다른 자리는 고를 수 없어요</Line> : <Line icon="info">{s.why}</Line>}
          {wrong && <><Notice title={`${josa(wrong, '은/는')} 다른 자리예요`} text={`${josa(spot!, '으로/로')} 가 주세요. 꼭 여기에 넣어야 하면 그렇게 적을 수 있어요.`} />{!thumb && <div className="wc-row"><button ref={alt} className="wc-btn is-filled" onClick={() => { setWrong(''); setCode(''); see(box); }}>맞는 자리 찍기</button><button className="wc-btn is-outline" onClick={next}>{wrong}에 넣기</button></div>}</>}
          {!thumb && !wrong && <><Field label="자리 찍기" at={box} value={code} onChange={(v) => { setCode(v); setBad(false); }} err={bad && '자리를 찍어야 넣은 것으로 적어요'} hint="안 찍히면 선반에 적힌 글을 써 주세요" /><button className="wc-btn is-filled of-big" onClick={put}><Icon name="qr_code_scanner" size={20} />넣었어요</button></>}</>}
        {!s && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setAt(0); see(title); }}>처음부터 보기</button>}
        <Say thumb={thumb}>{at > 0 && s ? `다음은 ${s.name}이에요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 안 나가는 물건 ── */

const SLOWS = [{ id: 'a', name: '큰 화분', n: 60, cost: 12000 as number | null, last: '7월 3일', rate: '한 달에 1개', gone: '5년쯤' }, { id: 'b', name: '겨울 이불', n: 40, cost: 21000, last: '2월 20일', rate: '올해 0개', gone: '' }, { id: 'c', name: '옛 라벨', n: 900, cost: null, last: '3월 2일', rate: '올해 0개', gone: '' }];

/** 묶인 돈이 큰 것부터 둔다. 셈을 보인다. 철을 타는 물건은 작년과 함께 본다. 버리기는 까닭과 확인을 받는다. */
export function SlowStock({ thumb = false }: P = {}) {
  const [way, setWay] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const demo = useDemoState((s) => { setWay(s === 'failed' ? 'cut' : ''); setWhy(''); setBad(''); setSure(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const it = SLOWS[demo.is('season') ? 1 : demo.is('nocost') ? 2 : 0], tied = it.cost === null ? null : it.n * it.cost, WAY: Record<string, string> = { cut: '값 내려 팔기', back: '거래처에 돌려보내기', give: '나누기', bin: '버리기' };
  const go = () => { const m = !way ? 'way' : way === 'bin' && !why.trim() ? 'why' : ''; setBad(m); if (m === 'way') first(area); else if (m) box.current?.focus(); else if (way === 'bin') setSure(true); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ season: '철을 탐', nocost: '산 값 모름' }} show={{ loading: <Loading what="재고" title="안 나가는 물건" />, empty: <Message heading="안 나가는 물건" icon="inventory_2" title="오래 안 나간 물건이 없어요" text="반년 동안 거의 안 나간 것이 생기면 여기에 보여요." />, failed: null, offline: null, error: <LoadError what="재고를" heading="안 나가는 물건" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`${it.name} ${comma(it.n)}개`} title={send.done ? `${josa(WAY[way], '으로/로')} 정했어요` : tied === null ? '묶인 돈을 아직 몰라요' : `${won(tied)}이 묶여 있어요`} big={!send.done && tied !== null} sub={send.done ? '12월 28일 월요일에 다시 볼게요' : tied === null ? '산 값이 적혀 있지 않아요. 0원으로 치지 않았어요' : `하나에 ${won(it.cost!)}씩 샀어요`} />
        <Off demo={demo} text="아까 받은 수예요. 이어지면 정할 수 있어요." />
        <Kv rows={[['마지막으로 나간 날', it.last], ['나가는 빠르기', it.rate], ['이대로면', demo.is('season') ? '작년 1월에 35개가 나갔어요' : it.gone ? `${it.gone} 걸려요 (60개 ÷ 한 달 1개)` : '언제 다 나갈지 몰라요']]} />
        {demo.is('season') && <Line icon="ac_unit">겨울에 나가는 물건이에요. 1월까지 기다려 봐도 돼요</Line>}
        {!thumb && !send.done && <><Choose legend="어떻게 할까요?" area={area} on={way} onPick={(k) => { setWay(k); setBad(''); }} err={bad === 'way' && '하나를 골라 주세요'} ways={[{ k: 'cut', title: WAY.cut, note: tied === null ? '받을 돈은 산 값을 넣으면 셈해요' : `산 값의 반이면 ${won(tied / 2)}쯤 받아요` }, { k: 'back', title: WAY.back, note: '받아 줄지 아직 몰라요. 먼저 물어봐요' }, { k: 'give', title: WAY.give, note: '보내는 돈 30,000원쯤 들어요' }, { k: 'bin', title: WAY.bin, note: '버리는 돈 45,000원쯤 들어요' }]} />
          {way === 'bin' && <Field label="왜 버리나요?" at={box} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '까닭을 써 주세요. 기록에 남아요'} />}
          {send.failed && <Notice title="정하지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="이렇게 정하기" busy="정하는 중" again="다시 정하기" onGo={go} /></>}
        {!thumb && send.done && <div><h4>다음으로 볼 물건</h4><ul className="ai-list">{SLOWS.filter((x) => x.id !== it.id).map((x) => <li key={x.id}><span className="ai-grow"><b>{x.name} {comma(x.n)}개</b><small>{x.cost === null ? '산 값을 몰라요' : `${won(x.n * x.cost)} 묶임`}</small></span></li>)}</ul></div>}
        {sure && <Ask title={`${it.name} ${comma(it.n)}개를 버릴까요?`} danger no="그만두기" yes="버리기로 정하기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); send.go(); }}><p>재고에서 빠지고 되돌릴 수 없어요. 나누거나 싸게 팔 수도 있어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '정하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 판 물건 되찾기 ── */

/** 멈추기가 먼저이다. 창고·가는 중·팔린 것을 더해 만든 수와 맞춘다. 맞지 않으면 모르는 수를 쓴다. */
export function StockRecall({ thumb = false, made = 500, inside = 180, going = 40, sold = 280 }: P & { made?: number; inside?: number; going?: number; sold?: number } = {}) {
  const [held, setHeld] = useState(false);
  const [told, setTold] = useState(false);
  const demo = useDemoState((s) => { setHeld(['held', 'told', 'failed'].includes(s)); setTold(s === 'told'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const lost = demo.is('lost'), out = lost ? sold - 12 : sold, dark = made - inside - going - out, reach = 214, home = 96;
  return (
    <States demo={demo} thumb={thumb} more={{ lost: '수가 안 맞음', held: '멈춤', told: '알림' }} show={{ loading: <Loading what="묶음" title="묶음 찾기" />, empty: <Message heading="묶음 찾기" icon="search_off" title="그 번호의 묶음이 없어요" text="상자 옆에 적힌 번호를 다시 봐 주세요. L로 시작해요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="나무 쟁반, 묶음 L-1203" title={told ? `${reach}명에게 닿았어요` : held ? '남은 것을 멈췄어요' : '먼저 더 못 나가게 멈춰 주세요'} sub={told ? `산 ${out}명 가운데예요. ${home}개가 돌아왔어요` : '칠이 벗겨져 음식에 묻을 수 있다고 해요. 12월 24일, 만든 곳에서 알림'} />
        <Off demo={demo} text="멈추기는 이어져야 돼요. 창고에 바로 전화해 주세요." />
        {!held && !thumb && <button className="wc-btn is-danger of-big" disabled={demo.is('offline')} onClick={() => { setHeld(true); see(title); }}><Icon name="block" size={20} />지금 멈추기</button>}
        <Kv rows={[['만든 수', `${comma(made)}개`], ['창고에', `${comma(inside)}개${held ? ', 못 나가요' : ''}`], ['가는 중', `${comma(going)}개${held ? ', 돌아오는 중' : ''}`], ['팔린 것', `${comma(out)}개`], ...(dark ? [['모르는 수', <Mark key="d" state="bad" icon="help">{`${dark}개`}</Mark>] as [string, ReactNode]] : [])]} />
        {dark > 0 && <Line icon="help" warn>{dark}개가 어디 있는지 몰라요. 옮긴 기록과 버린 기록을 찾아봐 주세요</Line>}
        {told ? <><div className="of-meter"><p><b>닿은 사람</b><span>{out}명 가운데 {reach}명</span></p><Bar parts={[reach]} all={out} /></div>{!thumb && <><Line icon="call">문자가 안 닿은 {out - reach}명에게 전화로 다시 알려요</Line><p className="wc-muted">다 돌아왔는지, 이제 안전한지는 여기서 정하지 않아요.</p></>}</>
          : held && !thumb && <><div className="ai-box"><h4>산 사람에게 갈 말</h4><p>12월에 산 나무 쟁반의 칠이 벗겨질 수 있어요. 음식을 담지 말아 주세요. 상자째 문 앞에 두면 가져가고 돈을 돌려드려요. 물어볼 곳 02-000-0000</p></div><p className="wc-muted">할인이나 다른 물건 이야기는 넣지 않아요.</p>{send.failed && <Notice title="알리지 못했어요" text="멈춘 것은 그대로예요. 다시 보내 주세요." />}<Go send={send} demo={demo} label={`산 ${comma(out)}명에게 알리기`} busy="알리는 중" again="다시 알리기" onGo={() => send.go(() => setTold(true))} /></>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : held && !told ? '창고에 남은 것을 멈췄어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 장비 빌려주기 ── */

const FLAWS = ['왼쪽 모서리 긁힘', '충전기 없음', '화면에 금'];

/** 빌려줄 때 있던 흠을 두 사람이 함께 적는다. 날이 지나면 더 쓸지 먼저 묻는다. */
export function AssetLoan({ thumb = false }: P = {}) {
  const [who, setWho] = useState('');
  const [by, setBy] = useState('2027-01-08');
  const [was, setWas] = useState<string[]>([FLAWS[0]]);
  const [now, setNow] = useState<string[]>([FLAWS[0]]);
  const [step, setStep] = useState<'free' | 'out' | 'back' | 'lost'>('free');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setStep(['out', 'over', 'broken'].includes(s) ? 'out' : s === 'lost' ? 'lost' : 'free'); setWho(['out', 'over', 'broken', 'lost', 'failed'].includes(s) ? '하늘' : ''); setBy(s === 'over' ? '2026-12-22' : '2027-01-08'); setWas([FLAWS[0]]); setNow(s === 'broken' ? [FLAWS[0], FLAWS[2]] : [FLAWS[0]]); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const late = step === 'out' && by < '2026-12-25', fresh = now.filter((f) => !was.includes(f));
  const flipIn = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const go = () => { const m = !who ? 'who' : !by || by <= '2026-12-25' ? 'by' : ''; setBad(m); if (m === 'who') area.current?.querySelector('button')?.focus(); else if (m) box.current?.focus(); else send.go(() => { setNow(was); setStep('out'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ out: '빌려줌', over: '날이 지남', broken: '새 흠', lost: '잃어버림' }} show={{ loading: <Loading what="장비" title="노트북 14번" shape="text" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="노트북 14번, NB-0014" title={step === 'free' ? '지금 빌려줄 수 있어요' : step === 'back' ? '돌려받았어요' : step === 'lost' ? '하늘 님이 잃어버렸다고 했어요' : late ? '돌려줄 날이 3일 지났어요' : `${who} 님이 쓰고 있어요`} sub={step === 'free' ? '창고 2번 선반에 있어요' : step === 'back' ? (fresh.length ? `새로 생긴 흠: ${fresh.join(', ')}` : '빌려줄 때와 같아요') : step === 'lost' ? '안에 든 것부터 잠가요. 까닭은 나중에 물어봐요' : `${dayOf(by)}까지예요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 올려요." />
        {step === 'free' && <><Chips legend="누구에게" area={area} all={['하늘', '노을', '봄이']} on={[who]} onPick={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '누구에게 빌려주는지 골라 주세요'} />
          {!thumb && <><Field label="언제까지" type="date" short at={box} value={by} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '내일이나 그 뒤를 골라 주세요'} hint="하루 전에 알려 드려요" /><div role="group" aria-label="지금 있는 흠"><h4>지금 있는 흠, 함께 봐 주세요</h4><div className="ai-list">{FLAWS.map((f) => <Check key={f} on={was.includes(f)} onFlip={() => setWas(flipIn(was, f))} title={f} />)}</div></div>{send.failed && <Notice title="빌려주지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label="빌려주기" busy="적는 중" again="다시 하기" onGo={go} /></>}</>}
        {step === 'out' && <>{late && !thumb && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setBy('2027-01-08'); setSay('1월 8일까지 더 쓰기로 했어요.'); see(title); }}>1월 8일까지 더 쓰기</button><button className="wc-btn is-text" onClick={() => setSay('하늘 님에게 언제 줄 수 있는지 물었어요.')}>언제 줄지 묻기</button></div>}
          <Kv rows={[['빌려줄 때 흠', was.join(', ') || '없음']]} />
          {!thumb && <><div role="group" aria-label="돌려받을 때 흠"><h4>돌려받을 때 흠</h4><div className="ai-list">{FLAWS.map((f) => <Check key={f} on={now.includes(f)} onFlip={() => setNow(flipIn(now, f))} title={f} end={fresh.includes(f) ? <Mark state="warn" icon="info">새로 생김</Mark> : undefined} />)}</div></div><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setStep('back'); see(title); }}>돌려받기</button><button className="wc-btn is-text" onClick={() => { setStep('lost'); see(title); }}>잃어버렸어요</button></div></>}</>}
        {step === 'lost' && !thumb && <><Kv rows={[['마지막으로 쓴 때', '12월 23일 오후 5시'], ['안에 든 것', '회사 메일, 고객 목록']]} /><button className="wc-btn is-danger tw-start" disabled={demo.is('offline')} onClick={() => setSay('노트북 14번을 잠갔어요. 켜면 돌려줄 곳이 보여요.')}><Icon name="lock" size={18} />지금 잠그기</button></>}
        {step === 'back' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setWas(now); setWho(''); setStep('free'); see(title); }}>다시 빌려주기</button>}
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 물건 이름표 뽑기 ── */

const SIZE: Record<string, { w: number; max: number }> = { '작게 40×20': { w: 200, max: 10 }, '크게 60×40': { w: 280, max: 18 } };

/** 비율을 지킨 미리보기. 번호를 글로도 쓴다. 긴 이름은 어디서 잘리는지 보인다. 한 장 먼저 뽑는다. */
export function ItemLabel({ thumb = false, code = 'WS-20418' }: P & { code?: string } = {}) {
  const [name, setName] = useState('나무 쟁반');
  const [size, setSize] = useState('작게 40×20');
  const [n, setN] = useState('24');
  const [bad, setBad] = useState('');
  const [out, setOut] = useState(0);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setName(s === 'long' ? '호두나무로 만든 둥근 쟁반 큰 것' : '나무 쟁반'); setSize('작게 40×20'); setN('24'); setBad(''); setOut(s === 'stuck' ? 9 : 0); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const s = SIZE[size], cut = name.length > s.max, want = num(n), left = want - out, off = demo.is('printer');
  const go = () => { const m = !name.trim() || cut ? 'name' : !want || want > 500 ? 'n' : ''; setBad(m); if (m) { (m === 'name' ? a : b).current?.focus(); return; } send.go(() => setOut(want)); };
  return (
    <States demo={demo} thumb={thumb} more={{ long: '이름이 김', printer: '프린터 꺼짐', stuck: '가다 멈춤' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? `${comma(want)}장을 뽑았어요` : out ? `${out}장까지 나오고 멈췄어요` : '이렇게 나와요'} sub={send.done ? '남은 이름표는 버려 주세요. 다른 상자에 붙으면 안 돼요' : out ? '종이를 넣으면 나머지만 이어서 뽑아요' : `${size} mm, 창고 프린터`} />
        <Off demo={demo} text="프린터가 같은 방에 있으면 뽑을 수 있어요." />
        <div className="cw-paper" style={{ width: s.w }} data-big={size.startsWith('크게') ? '' : undefined} role="img" aria-label={`이름표: ${cut ? `${name.slice(0, s.max)} 에서 잘림` : name || '이름 없음'}, 번호 ${code}`}><b>{name.slice(0, s.max)}{cut && <mark>…</mark>}</b><i aria-hidden="true" />{code}</div>
        {off && <Notice title="프린터가 꺼져 있어요" text="창고 프린터를 켜 주세요. 켜지면 바로 뽑을 수 있어요." />}
        {!thumb && !send.done && <><Field label="이름" at={a} value={name} onChange={(v) => { setName(v); setBad(''); }} err={bad === 'name' && (cut ? `${s.max}자까지 들어가요. 짧게 쓰거나 크게 뽑아 주세요` : '이름을 넣어 주세요')} hint={cut ? `뒤 ${name.length - s.max}자가 잘려요` : undefined} />
          <Chips legend="크기" all={Object.keys(SIZE)} on={[size]} onPick={(v) => { setSize(v); setBad(''); }} /><Field label="몇 장" unit="장" at={b} value={n} onChange={(v) => { setN(digits(v)); setBad(''); }} err={bad === 'n' && '1장부터 500장까지 넣어 주세요'} hint="받은 수 24개를 넣어 뒀어요" />
          {send.failed && <Notice title="뽑지 못했어요" text="적은 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label={out ? `나머지 ${left}장 뽑기` : `${comma(want)}장 뽑기`} busy="뽑는 중" again="다시 뽑기" off={off} onGo={go} />{!out && <button className="wc-btn is-outline" disabled={off || demo.is('offline')} onClick={() => setSay('한 장을 뽑았어요. 찍히는지 봐 주세요.')}>한 장만 뽑아 보기</button>}</div></>}
        <Say thumb={thumb}>{send.busy ? '뽑는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 묶음 만들고 풀기 ── */

const KIT = [{ name: '나무 쟁반', each: 1, have: 50 }, { name: '찻잔', each: 2, have: 36 }, { name: '선물 상자', each: 1, have: 80 }];

/** 앞뒤 수를 표로 보인다. 무엇 때문에 몇 묶음까지 되는지 쓴다. 풀면 상자는 돌아오지 않는다. */
export function StockBundle({ thumb = false, ready = 12 }: P & { /** 이미 있는 묶음 */ ready?: number } = {}) {
  const [way, setWay] = useState('make');
  const [n, setN] = useState('10');
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const demo = useDemoState((s) => { setWay(s === 'open' ? 'open' : 'make'); setN(s === 'over' ? '25' : s === 'open' ? '5' : '10'); setBad(false); setDone(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, undo);
  const make = way === 'make', want = num(n), few = KIT.reduce((a, b) => (Math.floor(b.have / b.each) < Math.floor(a.have / a.each) ? b : a)), most = make ? Math.floor(few.have / few.each) : ready, over = want > most, sign = make ? -1 : 1;
  const after = (k: (typeof KIT)[number]) => (k.name === '선물 상자' && !make ? k.have : k.have + sign * k.each * want);
  const go = () => { if (!want || over) { setBad(true); box.current?.focus(); return; } send.go(() => setDone(true)); };
  return (
    <States demo={demo} thumb={thumb} more={{ open: '풀기', over: '모자람' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="차 선물 세트" title={done ? `${want}묶음을 ${make ? '만들었어요' : '풀었어요'}` : `${most}묶음까지 ${make ? '만들 수' : '풀 수'} 있어요`} sub={make ? `${few.name}이 가장 적어요. 하나에 ${few.each}개씩 들어가요` : '풀면 낱개로 돌아가요. 선물 상자는 다시 쓰지 않아요'} />
        <Off demo={demo} text="아까 받은 수예요. 이어지면 바꿀 수 있어요." />
        {!done && <><Chips legend="무엇을 할까요?" all={['묶음 만들기', '묶음 풀기']} on={[make ? '묶음 만들기' : '묶음 풀기']} onPick={(v) => { setWay(v === '묶음 만들기' ? 'make' : 'open'); setBad(false); }} /><Field label="몇 묶음" unit="묶음" at={box} value={n} onChange={(v) => { setN(digits(v)); setBad(false); }} err={bad && (over ? `${most}묶음까지 돼요${make ? `. ${josa(few.name, '이/가')} ${want * few.each - few.have}개 모자라요` : ''}` : '몇 묶음인지 넣어 주세요')} /></>}
        <table className="of-table"><thead><tr><th scope="col">물건</th><th scope="col">{done ? '전' : '지금'}</th><th scope="col">{done ? '지금' : '뒤'}</th></tr></thead><tbody><tr><th scope="row"><b>묶음</b></th><td>{ready}</td><td><b>{over ? '-' : ready - sign * want}</b></td></tr>{KIT.map((k) => <tr key={k.name}><th scope="row">{k.name}</th><td>{k.have}</td><td data-bad={after(k) < 0 ? '' : undefined}>{after(k) < 0 ? `${-after(k)}개 모자람` : after(k)}</td></tr>)}</tbody></table>
        {!thumb && (done ? <Undo at={undo} text="낱개와 묶음의 수를 함께 바꿨어요" onBack={() => { setDone(false); send.reset(); see(title); }} /> : <><p className="wc-muted">잡아 둔 낱개는 빼고 셈했어요.</p>{send.failed && <Notice title="바꾸지 못했어요" text="수는 그대로예요." />}<Go send={send} demo={demo} label={make ? '묶음 만들기' : '묶음 풀기'} name={`${want}${make ? '묶음 만들기' : '묶음 풀기'}`} busy="바꾸는 중" again="다시 하기" onGo={go} /></>)}
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.26.0 영업 관리 8종.
 * 회사와 값은 지어낸 예시다. 이길 확률을 지어내지 않고 사람을 매출로 줄 세우지 않는다. 깎을 수 있는 폭과 외상 한도는 앱이 넘긴다고 본다.
 */

/** 큰 돈을 만 원으로 짧게 쓴다. */
const man = (n: number) => `${comma(Math.round(n / 10000))}만 원`;

/* ── 거래 단계판 ── */

type Deal = { id: string; name: string; what: string; money: number; at: number; next: string; still?: number; who?: string };
const STAGES = ['물어봄', '견적 냄', '조건 맞춤', '맺음'];
const DEALS: Deal[] = [
  { id: 'a', name: '별빛상사', what: '포장 상자 3만 개', money: 18600000, at: 1, next: '12월 28일 새 견적', who: '윤하늘' },
  { id: 'b', name: '하늘푸드', what: '도시락 용기', money: 9400000, at: 1, next: '', still: 16, who: '정강' },
  { id: 'c', name: '구름전자', what: '완충재', money: 32000000, at: 2, next: '1월 5일 만남' },
  { id: 'd', name: '바다기계', what: '나무 상자', money: 5200000, at: 0, next: '12월 29일 전화', who: '최돌' },
];

/** 단계마다 건수와 금액을 쓴다. 버튼으로 옮기고, 옮기기 전에 빠진 것을 먼저 보인다. 옮긴 것은 되돌린다. */
export function DealPipeline({ thumb = false }: P = {}) {
  const [list, setList] = useState(DEALS);
  const [at, setAt] = useState(1);
  const [miss, setMiss] = useState('');
  const [who, setWho] = useState('');
  const [bad, setBad] = useState(false);
  const [last, setLast] = useState<{ d: Deal; text: string } | null>(null);
  const demo = useDemoState((s) => { setList(DEALS); setAt(s === 'miss' ? 2 : s === 'nodeal' ? 3 : 1); setMiss(s === 'miss' ? 'c' : ''); setWho(''); setBad(false); setLast(null); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const cards = list.filter((d) => d.at === at), idle = list.filter((d) => !d.next).length;
  const go = (d: Deal, to: number) => { if (to === 3 && !d.who) { setMiss(d.id); see(box); return; } setLast({ d, text: `${d.name}, ${josa(STAGES[to], '으로/로')} 옮겼어요` }); setList(list.map((x) => (x.id === d.id ? { ...d, at: to } : x))); setMiss(''); see(undo); };
  const fill = (d: Deal) => { if (!who.trim()) { setBad(true); box.current?.focus(); return; } go({ ...d, who }, 3); setWho(''); };
  return (
    <States demo={demo} thumb={thumb} more={{ miss: '빠진 것 있음', nodeal: '빈 단계' }} show={{ loading: <Loading what="거래" title="거래 단계판" shape="tiles" />, offline: null, error: <LoadError what="거래를" heading="거래 단계판" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title={`거래 ${list.length}개, ${man(list.reduce((n, d) => n + d.money, 0))}`} sub={idle ? `${idle}개는 다음 할 일이 없어요` : '모두 다음 할 일이 있어요'} />
        <Off demo={demo} text="옮긴 것은 기기에 남고, 이어지면 올라가요." />
        <ol className="dk-stages">{STAGES.map((s, i) => { const g = list.filter((d) => d.at === i); return <li key={s}><button aria-pressed={at === i} onClick={() => { setAt(i); setMiss(''); }}><span>{s}</span><b>{g.length}개</b><small>{g.length ? man(g.reduce((n, d) => n + d.money, 0)) : '0원'}</small></button></li>; })}</ol>
        {last && <Undo at={undo} text={last.text} onBack={() => { setList(list.map((x) => (x.id === last.d.id ? last.d : x))); setLast(null); see(title); }} />}
        {cards.length ? <ul className="dk-cards">{cards.slice(0, thumb ? 1 : undefined).map((d) => <li key={d.id}><div className="dk-top"><h4>{d.name}</h4><b>{man(d.money)}</b></div><p>{d.what}</p>{d.next ? <p className="wc-muted">다음: {d.next}</p> : <Mark state="warn" icon="schedule">{`다음 할 일이 없어요. ${d.still}일째 그대로예요`}</Mark>}
          {!thumb && (miss === d.id ? <div className="ai-box fa-form"><h4>맺으려면 하나가 더 필요해요</h4><Field label="정하는 사람" at={box} value={who} onChange={(v) => { setWho(v); setBad(false); }} err={bad && '누가 정했는지 이름을 써 주세요'} hint="사인한 날은 나중에 넣어도 돼요" /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => fill(d)}>넣고 옮기기</button><button className="wc-btn is-text" onClick={() => { setMiss(''); see(title); }}>그만두기</button></div></div>
            : <div className="lv-acts">{d.at < 3 && <button className="wc-btn is-outline" aria-label={`${d.name}, ${josa(STAGES[d.at + 1], '으로/로')} 옮기기`} onClick={() => go(d, d.at + 1)}>{josa(STAGES[d.at + 1], '으로/로')}<Icon name="arrow_forward" size={18} /></button>}{d.at > 0 && <button className="wc-btn is-text" aria-label={`${d.name}, ${josa(STAGES[d.at - 1], '으로/로')} 되돌리기`} onClick={() => go(d, d.at - 1)}>앞 단계로</button>}</div>)}</li>)}</ul> : <p role="status">‘{STAGES[at]}’ 단계에는 거래가 없어요.</p>}
        <Say thumb={thumb}>{!last && miss ? '빠진 것을 채우면 옮길 수 있어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 거래 한눈에 ── */

/** 다음 할 일과 막힌 것을 먼저 쓴다. 누가 정하는지 모르면 모른다고 쓴다. 이길 확률은 쓰지 않는다. */
export function DealRoom({ thumb = false }: P = {}) {
  const [free, setFree] = useState(false);
  const [day, setDay] = useState('2027-01-15');
  const [moved, setMoved] = useState(false);
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState(() => { setFree(false); setMoved(false); setBad(false); setDay('2027-01-15'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), date = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const won2 = demo.is('won'), lost = demo.is('lost'), end = won2 || lost, past = demo.is('past') && !moved, who = demo.is('who');
  const label = new Date(`${day || '2027-01-15'}T00:00`).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
  return (
    <States demo={demo} thumb={thumb} more={{ who: '정할 사람 모름', past: '맺을 날 지남', won: '맺음', lost: '놓침' }} show={{ loading: <Loading what="거래" title="구름전자 완충재" shape="text" />, offline: null, error: <LoadError what="거래를" heading="구름전자 완충재" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="구름전자 완충재, 세금 빼고" title={won(32000000)} big sub={won2 ? '12월 24일 목요일에 맺었어요' : lost ? '12월 24일 목요일에 놓쳤어요' : past ? '12월 18일 금요일에 맺기로 했는데 지났어요' : `${moved ? label : '1월 15일 금요일'}까지 맺기로 했어요`} />
        <Off demo={demo} text="아까 받은 내용이에요." />
        {past && !thumb && <div className="ai-box fa-form"><h4>언제 맺을 수 있을까요?</h4><Field label="새 날" type="date" short at={date} value={day} onChange={(v) => { setDay(v); setBad(false); }} err={bad && '오늘보다 뒤인 날을 골라 주세요'} /><button className="wc-btn is-filled tw-start" onClick={() => { if (!day || day <= '2026-12-25') { setBad(true); date.current?.focus(); return; } setMoved(true); setSay('새 날을 적었어요.'); see(title); }}>이 날로 하기</button></div>}
        {lost && <Line icon="chat">고객이 한 말: 다른 곳이 두 주 빨리 보내 준다고 했어요</Line>}
        {won2 && <button className="wc-btn is-filled tw-start" onClick={() => setSay('수주 넣기를 열어요. (예시)')}>수주 넣기</button>}
        {!end && <><div className="ai-box dk-next"><h4>다음 할 일</h4><p><b>1월 5일 화요일 오전 10시, 구름전자에서 만남</b></p><p className="wc-muted">견본 두 가지를 가져가요</p></div>
          <div><h4>막힌 것</h4>{free ? <p className="wc-muted">막힌 것이 없어요.</p> : <ul className="ai-list"><li className="lv-wrap"><span className="ai-grow"><Mark state="bad" icon="block">할인 허락을 기다려요</Mark><small>12월 22일에 강산 팀장에게 물었어요</small></span>{!thumb && <button className="wc-btn is-outline" onClick={() => { setFree(true); setSay('막힌 것을 풀었어요.'); see(title); }}>풀렸어요</button>}</li></ul>}</div></>}
        {!thumb && <><div><h4>정하는 사람들</h4><ul className="ai-list"><li><span className="ai-grow"><b>나무, 구매팀</b><small>물건을 고르고 위에 올려요</small></span></li><li><span className="ai-grow">{who ? <><b>마지막에 정하는 사람을 몰라요</b><small>나무 님에게 물어보세요</small></> : <><b>노을, 공장장</b><small>마지막에 정해요. 아직 만나지 못했어요</small></>}</span></li></ul></div>
          <div><h4>서류</h4><ul className="ai-list">{[['견적서 2판', '12월 21일에 보냄'], ['견본 시험 결과', '아직 없음']].map(([a, b]) => <li key={a}><span className="ai-grow"><b>{a}</b><small>{b}</small></span></li>)}</ul></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 새 문의 나누기 ── */

const LEADS = [
  { id: 'a', name: '노을카페', wait: '3시간 기다렸어요', what: '컵 덮개에 우리 그림을 넣고 싶어요. 2천 개도 되나요?', known: '' },
  { id: 'b', name: '별빛상사', wait: '1시간 기다렸어요', what: '지난번 상자를 5천 개 더 받고 싶어요.', known: '이바다' },
  { id: 'c', name: '이름 없음', wait: '20분 기다렸어요', what: '쇠로 된 통도 만드나요?', known: '' },
];
const NOS = ['우리가 안 만드는 것', '너무 적은 수', '너무 급한 날'];

/** 한 건씩 보고 정한다. 이미 있는 고객이면 맡은 사람을 권한다. 거절할 때는 고객에게 갈 말을 먼저 보인다. */
export function LeadTriage({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [mate, setMate] = useState('');
  const [why, setWhy] = useState('');
  const [no, setNo] = useState(false);
  const [bad, setBad] = useState(false);
  const [last, setLast] = useState('');
  const demo = useDemoState((s) => { const n = s === 'known' ? 1 : s === 'no' ? 2 : 0; setAt(n); setMate(s === 'known' ? '이바다' : s === 'failed' ? '박별' : ''); setNo(s === 'no'); setWhy(s === 'no' ? NOS[0] : ''); setBad(false); setLast(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const l = LEADS[at];
  const next = (t: string) => { setLast(t); const n = at + 1; setAt(n); setMate(LEADS[n]?.known ?? ''); setNo(false); setWhy(''); setBad(false); send.reset(); };
  const go = () => { if (no ? !why : !mate) { setBad(true); area.current?.querySelector('button')?.focus(); return; } send.go(() => next(no ? `${l.name}에 거절하는 말을 보냈어요` : `${josa(l.name, '을/를')} ${mate} 님에게 맡겼어요`)); };
  return (
    <States demo={demo} thumb={thumb} more={{ known: '있던 고객', no: '거절하기' }} show={{ empty: <Message heading="새 문의" icon="inbox" title="새로 온 문의가 없어요" text="새 문의가 오면 온 차례로 보여요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={l ? l.name : '새 문의를 다 나눴어요'} over={l && (at === LEADS.length - 1 ? '마지막 새 문의' : `새 문의 ${LEADS.length - at}건 가운데 첫째`)} sub={l ? l.wait : '세 건을 모두 정했어요'} />
        <Off demo={demo} text="이어지면 맡길 수 있어요." />
        {last && <p className="wc-row"><span className="ai-grow">{last}</span>{!demo.is('offline') && <button className="wc-btn is-outline" onClick={() => { setAt(at - 1); setLast(''); setMate(''); see(title); }}>되돌리기</button>}</p>}
        {l && <><blockquote className="ai-box">{l.what}</blockquote>
          {l.known && <Line icon="person">이미 있는 고객이에요. {l.known} 님이 맡고 있어요</Line>}
          {!thumb && <>{no ? <><Chips area={area} legend="왜 거절하나요?" all={NOS} on={[why]} onPick={(v) => { setWhy(v); setBad(false); }} err={bad && '까닭을 하나 골라 주세요'} />{why && <div className="ai-box"><h4>고객에게 갈 말</h4><p>{why === NOS[0] ? '물어봐 주셔서 고맙습니다. 아쉽지만 저희는 쇠로 된 통을 만들지 않아요.' : why === NOS[1] ? '물어봐 주셔서 고맙습니다. 저희는 5천 개부터 만들 수 있어요.' : '물어봐 주셔서 고맙습니다. 바라시는 날까지는 만들기 어려워요.'}</p></div>}</>
            : <Chips area={area} legend="누구에게 맡길까요?" all={['이바다', '박별', '김나무']} on={[mate]} onPick={(v) => { setMate(v); setBad(false); }} err={bad && '맡을 사람을 골라 주세요'} />}
            {send.failed && <Notice title={no ? '보내지 못했어요' : '맡기지 못했어요'} text="문의는 그대로 있어요." />}
            <div className="wc-row"><Go send={send} demo={demo} label={no ? '이대로 보내기' : '맡기기'} busy={no ? '보내는 중' : '맡기는 중'} onGo={go} /><button className="wc-btn is-text" onClick={() => { setNo(!no); setBad(false); }}>{no ? '맡기기로 돌아가기' : '거절하기'}</button></div></>}</>}
        <Say thumb={thumb}>{send.busy ? '정하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 방문 계획 ── */

type Stop = { id: string; name: string; at: number; long: number; drive: number; area: string; fixed?: boolean };
const STOPS: Stop[] = [
  { id: 'a', name: '별빛상사', at: 600, long: 60, drive: 35, area: '성수동', fixed: true },
  { id: 'b', name: '하늘푸드', at: 720, long: 40, drive: 30, area: '하남', fixed: false },
  { id: 'c', name: '구름전자', at: 840, long: 60, drive: 45, area: '판교', fixed: true },
];
const clock = (m: number) => `${m < 720 ? '오전' : '오후'} ${(Math.floor(m / 60) + 11) % 12 + 1}시${m % 60 ? ` ${m % 60}분` : ''}`;

/** 떠날 때를 크게 쓴다. 고객과 정한 때는 저절로 바꾸지 않고, 늦을 것 같은 두 곳을 말로 알린다. */
export function VisitPlan({ thumb = false }: P = {}) {
  const [list, setList] = useState(STOPS);
  const [gone, setGone] = useState<{ s: Stop; at: number } | null>(null);
  const [say, setSay] = useState('');
  const [on, setOn] = useState(false);
  const demo = useDemoState((s) => { setList(s === 'tight' ? [STOPS[0], { ...STOPS[1], at: 670 }, STOPS[2]] : STOPS); setGone(null); setSay(''); setOn(s === 'going'); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const late = list.flatMap((s, i) => (i && list[i - 1].at + list[i - 1].long + s.drive > s.at ? [{ a: list[i - 1], b: s, by: list[i - 1].at + list[i - 1].long + s.drive - s.at }] : []));
  const move = (i: number, d: number) => { const n = [...list]; const [s] = n.splice(i, 1); n.splice(i + d, 0, s); setList(n); setSay(`${s.name}, ${i + d + 1}번째로 옮겼어요. 만날 때는 그대로예요.`); };
  return (
    <States demo={demo} thumb={thumb} more={{ tight: '늦을 것 같음', going: '가는 중' }} show={{ empty: <Message heading="12월 28일 방문" icon="directions_car" title="찾아갈 곳이 없어요" text="고객 화면에서 만날 때를 정하면 여기에 들어와요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`12월 28일 월요일, ${list.length}곳`} title={list[0] ? (on ? `${list[0].name}에 가고 있어요` : `${clock(list[0].at - list[0].drive)}에 나서요`) : '찾아갈 곳이 없어요'} big sub="가는 때는 어림이에요. 길이 막히면 더 걸려요" />
        <Off demo={demo} text="가는 때는 어제 어림한 것이에요." />
        {late.map((l) => <Notice key={l.b.id} title={`${l.b.name}에 ${l.by}분 늦을 것 같아요`} text={`${l.a.name}에서 ${clock(l.a.at + l.a.long)}에 끝나고 ${l.b.drive}분 걸려요. ${l.b.fixed ? '때를 바꾸려면 고객에게 먼저 물어보세요.' : '차례를 바꾸거나 때를 늦춰 보세요.'}`} />)}
        {gone && <Undo at={undo} text={`${josa(gone.s.name, '을/를')} 뺐어요`} onBack={() => { const n = [...list]; n.splice(gone.at, 0, gone.s); setList(n); setGone(null); setSay('되돌렸어요.'); see(title); }} />}
        <ol className="dk-route">{list.slice(0, thumb ? 2 : undefined).map((s, i) => <li key={s.id}><p className="wc-muted"><Icon name="directions_car" size={18} />{clock(s.at - s.drive)} 떠나요, {s.drive}분쯤</p><div><span className="ai-grow"><b>{clock(s.at)} {s.name}</b><small>{s.area}, {s.long}분 · {s.fixed ? '고객과 정한 때예요' : '때를 바꿀 수 있어요'}</small></span>{!thumb && <span className="lv-acts"><button className="wc-icon-btn" aria-label={`${s.name} 위로`} disabled={!i} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button><button className="wc-icon-btn" aria-label={`${s.name} 아래로`} disabled={i === list.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button><button className="wc-icon-btn" aria-label={`${s.name} 빼기`} onClick={() => { setGone({ s, at: i }); setList(list.filter((x) => x.id !== s.id)); setSay(''); see(undo); }}><Icon name="close" size={20} /></button></span>}</div></li>)}</ol>
        {!thumb && list.length > 0 && <button className="wc-btn is-filled tw-start" onClick={() => { setOn(true); setSay('길 찾기를 열어요. (예시)'); }}><Icon name="directions" size={18} />{list[0].name} 가는 길</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 방문 기록 ── */

/** 들은 것과 내 생각을 가른다. 못 만났으면 그것만 적고 끝낸다. 쓰다 만 글은 기기에 남는다. */
export function VisitReport({ thumb = false }: P = {}) {
  const [met, setMet] = useState('만났어요');
  const [heard, setHeard] = useState('');
  const [think, setThink] = useState('');
  const [vow, setVow] = useState('');
  const [day, setDay] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setMet(s === 'no' ? '못 만났어요' : '만났어요'); setHeard(['draft', 'failed'].includes(s) ? '완충재가 겨울에 딱딱해진다고 해요.' : ''); setThink(''); setVow(''); setDay(''); setBad(s === 'bad' ? 'heard' : ''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null), date = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const yes = met === '만났어요';
  const save = () => { const why = yes && !heard.trim() ? 'heard' : yes && vow.trim() && !day ? 'day' : ''; setBad(why); if (why) { (why === 'heard' ? box : date).current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ draft: '쓰다 만 글', bad: '빠진 칸', no: '못 만남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '방문을 적었어요' : '구름전자에서 어땠나요?'} sub={send.done ? (vow ? `약속 하나를 ‘고객에게 한 약속’에 넣었어요` : '연락 기록에서 다시 볼 수 있어요') : '오늘 오후 2시에 만나기로 했어요'} />
        <Off demo={demo} text="적은 글은 기기에 남아요. 이어지면 저장할 수 있어요." />
        {demo.is('draft') && !send.done && <Line icon="edit_note">오후 3시 10분에 쓰다 만 글이에요. 이 기기에만 있어요</Line>}
        {!send.done && <><Chips legend="만났나요?" all={['만났어요', '못 만났어요']} on={[met]} onPick={(v) => { setMet(v); setBad(''); }} />
          {yes ? <><Field label="들은 것" rows={thumb ? 2 : 3} at={box} value={heard} onChange={(v) => { setHeard(v); setBad(''); }} err={bad === 'heard' && '들은 것을 한 줄이라도 써 주세요'} hint="고객이 한 말을 그대로 써요" />
            {!thumb && <><Field label="내 생각 (안 써도 돼요)" rows={2} value={think} onChange={setThink} hint="들은 말과 따로 남아요" /><Field label="우리가 약속한 것 (없으면 비워 두세요)" value={vow} onChange={(v) => { setVow(v); setBad(''); }} />{vow.trim() && <Field label="언제까지" type="date" short at={date} value={day} onChange={(v) => { setDay(v); setBad(''); }} err={bad === 'day' && '약속한 날을 골라 주세요'} />}</>}</>
            : <p>다시 만날 때는 방문 계획에서 정해요. 이대로 저장해도 돼요.</p>}
          {!thumb && <>{yes && <p className="wc-muted">명함이나 서류를 찍기 전에 찍어도 되는지 물어보세요. 있던 곳은 저절로 남기지 않아요.</p>}{send.failed && <Notice title="저장하지 못했어요" text="적은 글은 그대로 있어요." />}<Go send={send} demo={demo} label="저장하기" busy="저장하는 중" again="다시 저장하기" onGo={save} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 할인 요청 ── */

/** 퍼센트와 금액, 남는 이익을 함께 보인다. 혼자 정할 수 있는 만큼을 넘으면 누가 허락하는지 쓴다. */
export function DiscountRequest({ thumb = false, price = 32000000, cost = 26000000, mine = 5 }: P & { price?: number; cost?: number; /** 혼자 정할 수 있는 퍼센트 */ mine?: number } = {}) {
  const [off, setOff] = useState(8);
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'form' | 'sent' | 'yes' | 'no' | 'mine'>('form');
  const demo = useDemoState((s) => { setOff(s === 'mine' ? 3 : s === 'below' ? 20 : 8); setWhy(['sent', 'yes', 'no', 'failed'].includes(s) ? '다른 곳이 3천만 원을 불렀어요' : ''); setBad(false); setStep((['sent', 'yes', 'no'] as const).find((x) => x === s) ?? 'form'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const cut = Math.round((price * off) / 100), now = price - cut, left = now - cost, alone = off <= mine;
  const go = () => { if (!alone && !why.trim()) { setBad(true); box.current?.focus(); return; } send.go(() => { setStep(alone ? 'mine' : 'sent'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ mine: '혼자 정할 수 있음', below: '들인 값보다 낮음', sent: '답 기다림', yes: '허락됨', no: '안 된다고 함' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={{ form: '얼마를 깎을까요?', sent: '강산 팀장의 답을 기다려요', yes: `${off}% 깎아도 돼요`, no: '이만큼은 어렵다고 해요', mine: `${off}% 깎기로 했어요` }[step]} sub={{ form: `구름전자 완충재, 처음 값 ${won(price)}`, sent: '답이 오기 전에는 고객에게 말하지 마세요', yes: '1월 15일 금요일까지 쓸 수 있는 값이에요', no: '강산 팀장이 대신할 것을 적어 줬어요', mine: '견적서에 새 값을 넣었어요' }[step]} />
        <Off demo={demo} text="셈은 할 수 있어요. 이어지면 보낼 수 있어요." />
        {step === 'form' && <div className="dk-range"><label htmlFor={`${id}r`}>깎을 만큼</label><input id={`${id}r`} type="range" min={0} max={25} value={off} aria-valuetext={`${off}퍼센트, ${won(cut)}`} onChange={(e) => setOff(Number(e.target.value))} /><span className="dk-unit"><input className="wc-input" inputMode="numeric" aria-label="깎을 퍼센트" value={String(off)} onChange={(e) => setOff(Math.min(25, num(e.target.value)))} />%</span></div>}
        <Kv rows={[['깎는 돈', won(cut)], ['고객이 낼 값', <b key="n">{won(now)}</b>], ['남는 이익', <span key="l" className={left < 0 ? 'cr-warn' : undefined}>{left < 0 ? `${won(-left)} 모자라요` : `${won(left)}, ${Math.round((left / now) * 1000) / 10}%`}</span>]]} />
        {step === 'form' && <>{left < 0 ? <Notice title="들인 값보다 낮아요" text={`${won(cost)}이 들어요. 팔수록 모자라요.`} /> : <Line icon={alone ? 'check_circle' : 'approval_delegation'}>{alone ? `${mine}%까지는 혼자 정할 수 있어요` : `${josa(`${mine}%`, '을/를')} 넘어서 강산 팀장의 허락이 필요해요`}</Line>}
          {!thumb && <>{!alone && <Field label="왜 깎아야 하나요?" rows={2} at={box} value={why} onChange={(v) => { setWhy(v); setBad(false); }} err={bad && '까닭을 써 주세요'} hint="예: 다른 곳이 3천만 원을 불렀어요" />}{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={alone ? '이 값으로 하기' : '허락 부탁하기'} busy={alone ? '넣는 중' : '보내는 중'} onGo={go} /></>}</>}
        {step === 'sent' && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('form'); see(title); }}>거두기</button>}
        {step === 'no' && <><blockquote className="ai-box">5%까지 깎고, 배송비를 우리가 내는 걸로 말해 보세요.</blockquote><button className="wc-btn is-filled tw-start" onClick={() => { setOff(5); setStep('form'); see(title); }}>5%로 고치기</button></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 매출 어림 ── */

const SURE = [['sure', '확실해요'], ['like', '될 듯해요'], ['dont', '모르겠어요']] as const;
type Guess = { id: string; name: string; money: number; s: 'sure' | 'like' | 'dont'; why: string };
const GUESS: Guess[] = [
  { id: 'a', name: '하늘푸드 도시락 용기', money: 42000000, s: 'sure', why: '사인했어요' },
  { id: 'b', name: '구름전자 완충재', money: 32000000, s: 'like', why: '1월 5일에 만나요' },
  { id: 'c', name: '별빛상사 포장 상자', money: 18600000, s: 'like', why: '견적을 다시 쓰고 있어요' },
  { id: 'd', name: '바다기계 나무 상자', money: 5200000, s: 'dont', why: '아직 물어보기만 했어요' },
];

/** 확실·될 듯·모름을 가르고 한 수로 약속처럼 쓰지 않는다. 지난 어림이 얼마나 달랐는지 함께 보인다. */
export function SalesForecast({ thumb = false, goal = 80000000 }: P & { goal?: number } = {}) {
  const [list, setList] = useState(GUESS);
  const demo = useDemoState((s) => { setList(s === 'over' ? GUESS.map((g) => ({ ...g, money: g.id === 'a' ? 84000000 : g.money })) : s === 'fixed' ? GUESS.map((g) => (g.id === 'c' ? { ...g, s: 'sure' } : g)) : GUESS); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const sum = (s: string) => list.filter((g) => g.s === s).reduce((n, g) => n + g.money, 0);
  const sure = sum('sure'), like = sum('like'), all = Math.max(goal, sure + like), edited = list.filter((g) => g.s !== GUESS.find((x) => x.id === g.id)!.s).length;
  return (
    <States demo={demo} thumb={thumb} more={{ over: '목표를 넘음', fixed: '내가 고침' }} show={{ loading: <Loading what="어림" title="1월에 들어올 돈" shape="chart" />, empty: <Message heading="1월에 들어올 돈" icon="query_stats" title="어림할 거래가 없어요" text="맺을 날이 1월인 거래가 생기면 여기에 보여요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="1월에 들어올 돈, 어림" title={`${man(sure)}은 확실해요`} big sub={like ? `될 듯한 것까지 하면 ${man(sure + like)}이에요` : '될 듯한 거래는 없어요'} />
        <Off demo={demo} text="아까 받은 거래로 셈했어요." />
        {send.done && <Notice kind="info" title="팀장에게 어림을 냈어요" text="1월 4일 월요일까지 고칠 수 있어요." />}
        <div className="dk-gauge"><div aria-hidden="true"><i style={{ width: `${(sure / all) * 100}%` }} /><i data-like="" style={{ width: `${(like / all) * 100}%` }} /><span style={{ left: `${(goal / all) * 100}%` }} /></div><p>{sure >= goal ? `목표 ${man(goal)}을 확실한 것만으로 넘어요` : `목표 ${man(goal)}까지 확실한 것만으로는 ${man(goal - sure)} 모자라요`}</p></div>
        {SURE.slice(0, thumb ? 2 : undefined).map(([s, n]) => <div key={s}><h4>{n} · {sum(s) ? man(sum(s)) : '0원'}</h4><ul className="ai-list">{list.filter((g) => g.s === s).map((g) => <li key={g.id} className="lv-wrap"><span className="ai-grow"><b>{g.name}</b><small>{man(g.money)} · {g.why}</small></span>{!thumb && <><label className="wc-visually-hidden" htmlFor={`${id}${g.id}`}>{g.name}, 얼마나 확실한가요?</label><select id={`${id}${g.id}`} className="ws-select dk-pick" value={g.s} onChange={(e) => setList(list.map((x) => (x.id === g.id ? { ...x, s: e.target.value as Guess['s'] } : x)))}>{SURE.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></>}</li>)}</ul></div>)}
        {!thumb && <><p className="wc-muted">12월에는 {man(76000000)}이라고 어림했고 {man(68000000)}이 들어왔어요.{edited > 0 && ` 이번에는 ${edited}건을 내가 고쳤어요.`}</p>{send.failed && <Notice title="내지 못했어요" text="고친 것은 그대로 있어요." />}{!send.done && <Go send={send} demo={demo} label="이 어림 내기" busy="내는 중" again="다시 내기" onGo={() => send.go()} />}</>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : edited ? `확실한 돈은 ${man(sure)}이에요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 수주 넣기 ── */

const GOODS = [{ id: 'a', name: '포장 상자 중간 크기', price: 620, was: 620, stock: 20000, more: '1월 8일 금요일' }, { id: 'b', name: '완충재 두루마리', price: 14000, was: 13500, stock: 300, more: '1월 12일 화요일' }];

/** 줄마다 보낼 수 있는 날을 쓴다. 모자라면 나눠 보낼지 고르게 하고, 외상 한도를 넘으면 얼마인지 쓴다. */
export function OrderEntry({ thumb = false, credit = 24000000 }: P & { credit?: number } = {}) {
  const [qty, setQty] = useState<Record<string, string>>({ a: '15000', b: '100' });
  const [split, setSplit] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setQty(s === 'over' ? { a: '20000', b: '1000' } : s === 'short' ? { a: '30000', b: '100' } : { a: '15000', b: '100' }); setSplit(''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), first = useRef<HTMLInputElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const n = (g: string) => num(qty[g] ?? ''), sum = GOODS.reduce((t, g) => t + n(g.id) * g.price, 0), tax = Math.round(sum * 0.1), short = GOODS.filter((g) => n(g.id) > g.stock), over = sum + tax - credit;
  const go = () => { const why = !sum ? 'none' : short.length && !split ? 'split' : ''; setBad(why); if (why === 'none') { first.current?.focus(); return; } if (why) { area.current?.querySelector('input')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ short: '재고 모자람', over: '외상 한도 넘음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '수주를 넣었어요' : '별빛상사가 무엇을 시켰나요?'} sub={send.done ? `번호 S-1228-04. ${short.length ? (split === '나눠' ? `먼저 되는 것을 보내고 나머지는 ${short[0].more}에 보내요` : `${short[0].more}에 한 번에 보내요`) : '12월 28일 월요일에 보내요'}` : '성수동 창고로 보내요'} />
        <Off demo={demo} text="재고는 아까 받은 수예요. 이어지면 다시 보고 넣어요." />
        {!send.done && <><ul className="ai-list">{GOODS.slice(0, thumb ? 1 : undefined).map((g, i) => { const s = n(g.id) > g.stock; return <li key={g.id} className="lv-wrap"><span className="ai-grow"><b>{g.name}</b><small>하나에 {won(g.price)}{g.price !== g.was && `, 지난번에는 ${won(g.was)}`}</small><small className={s ? 'cr-warn' : undefined}>{s ? `지금 ${comma(g.stock)}개 있어요. 나머지는 ${g.more}` : '12월 28일 월요일에 보낼 수 있어요'}</small></span><span className="dk-unit"><input ref={i ? undefined : first} className="wc-input dk-qty" inputMode="numeric" aria-label={`${g.name} 수`} aria-invalid={bad === 'none' || undefined} value={n(g.id) ? comma(n(g.id)) : ''} onChange={(e) => { setQty({ ...qty, [g.id]: e.target.value }); setBad(''); }} />개</span></li>; })}</ul>
          {bad === 'none' && <p className="cr-warn" role="alert">물건 수를 하나라도 넣어 주세요</p>}
          {!thumb && short.length > 0 && <fieldset ref={area} className="fa-set" aria-describedby={bad === 'split' ? `${id}s` : undefined}><legend>모자란 것은 어떻게 보낼까요?</legend><div className="sv-picks"><Pick name={`${id}w`} on={split === '나눠'} onPick={() => { setSplit('나눠'); setBad(''); }} title="두 번에 나눠서" note={`있는 것은 12월 28일, 나머지는 ${short[0].more}`} /><Pick name={`${id}w`} on={split === '한번'} onPick={() => { setSplit('한번'); setBad(''); }} title="한 번에" note={`모두 ${short[0].more}`} /></div>{bad === 'split' && <small id={`${id}s`} className="cr-warn">고객에게 물어보고 하나를 골라 주세요</small>}</fieldset>}</>}
        <div className="ou-sum"><p role="status"><b>{won(sum + tax)}</b><span>세금 {won(tax)}까지</span></p></div>
        {!send.done && over > 0 && <Notice title={`외상 한도를 ${won(over)} 넘어요`} text="회계팀 이강 님이 허락하면 넣을 수 있어요. 수를 줄이거나 먼저 일부를 받아도 돼요." />}
        {!thumb && !send.done && <>{send.failed && <Notice title="넣지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={over > 0 ? '허락 부탁하고 넣기' : '수주 넣기'} busy="넣는 중" again="다시 넣기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '넣는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

import { useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Head, comma, flip, see } from './desk';
import type { P } from './desk';
import { Bar } from './office';
import { Mark } from './People';
import { won } from './Place';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './office-screens.css';

/*
 * 업무 분야 15개의 대표 화면이다. 분야마다 한 화면만 간단히 그린다.
 * 회사, 사람, 금액은 모두 지어낸 예시다. 세율과 공제 규칙은 셈하지 않고 앱이 넘긴 값을 보인다.
 */

const man = (n: number) => `${comma(n / 10000)}만 원`;

/** 맨 아래 할 일. 마치면 단추 대신 done 을 보이고 초점을 제목으로 옮긴다. */
type Act = { label: string; done: string; ok: boolean; go: () => void };

/** 화면 하나의 틀. 제목, 큰 숫자 셋, 내용, 맨 아래 할 일 순서로 놓는다. */
function Screen({ thumb = false, what, over, title, sub, tiles, note, at, act, children }: P & { what: string; over: string; title: string; sub?: string; tiles?: [string, string][]; act?: Act; note?: string; at?: RefObject<HTMLHeadingElement | null>; children: ReactNode }) {
  const demo = useDemoState(), own = useRef<HTMLHeadingElement>(null), top = at ?? own;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what={what} title={what} shape="table" />, empty: <Message heading={what} icon="inbox" title="아직 넣은 것이 없어요" text="첫 자료를 넣으면 여기에 보여요." />, error: <LoadError what={`${what} 자료를`} heading={what} retry={demo.back} /> }}>
      <div className="wc ai os">
        <Head at={top} over={over} title={title} sub={sub} big />
        {tiles && <dl className="os-tiles">{tiles.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {children}
        {!thumb && note && <p className="wc-muted">{note}</p>}
        {!thumb && act && <div className="os-foot" role="status">{act.ok ? <Ok>{act.done}</Ok> : <button className="wc-btn is-filled" onClick={() => { act.go(); see(top); }}>{act.label}</button>}</div>}
      </div>
    </States>
  );
}

type Cell = ReactNode;
/** 첫 칸은 이름, right 에 적은 칸은 숫자라서 오른쪽에 맞춘다. 좁으면 표만 옆으로 민다. */
function Table({ name, head, rows, foot, right = [] }: { name: string; head: string[]; rows: Cell[][]; foot?: Cell[]; right?: number[] }) {
  const n = (i: number) => (right.includes(i) ? '' : undefined);
  return (
    <div className="os-scroll" role="region" aria-label={name} tabIndex={0}>
      <table className="os-table">
        <thead><tr>{head.map((h, i) => <th key={h} scope="col" data-num={n(i)}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, k) => <tr key={k}>{r.map((c, i) => (i ? <td key={i} data-num={n(i)}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
        {foot && <tfoot><tr>{foot.map((c, i) => (i ? <td key={i} data-num={n(i)}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr></tfoot>}
      </table>
    </div>
  );
}

/** 차례가 있는 단계. on 이 지금이다. */
const Flow = ({ steps, on }: { steps: [IconName, string, string][]; on: number }) => (
  <ol className="os-flow">{steps.map(([icon, name, text], i) => <li key={name} data-past={i < on ? '' : undefined} aria-current={i === on ? 'step' : undefined}><Icon name={i < on ? 'check' : icon} size={22} /><b>{name}</b><small>{text}</small></li>)}</ol>
);

const Ok = ({ children }: { children: string }) => <Mark state="ok" icon="check">{children}</Mark>;
const Bad = ({ children }: { children: string }) => <Mark state="bad" icon="priority_high">{children}</Mark>;

/* ── 회계 ── */

const SLIPS = [
  { id: '1228-1', text: '사무 의자 6개', d: ['비품', 1200000], c: [['보통예금', 1200000]], ok: true },
  { id: '1228-2', text: '새싹 상사에 판 것', d: ['외상매출금', 3300000], c: [['매출', 3000000], ['부가세예수금', 300000]], ok: false },
  { id: '1228-3', text: '손님 점심', d: ['접대비', 85000], c: [['미지급금', 85000]], ok: true },
] as { id: string; text: string; d: [string, number]; c: [string, number][]; ok: boolean }[];

export function AccountingScreen({ thumb }: P = {}) {
  const [seen, setSeen] = useState(false);
  const sum = SLIPS.reduce((n, s) => n + s.d[1], 0);
  return (
    <Screen thumb={thumb} what="회계 전표" over="12월 28일 월요일" title={seen ? '오늘 전표를 다 확인했어요' : '확인할 전표 1장'} sub="왼쪽과 오른쪽 합계가 같아요" tiles={[['오늘 전표', `${SLIPS.length}장`], ['차변 합계', won(sum)], ['대변 합계', won(sum)]]}
      act={{ label: '1228-2 전표 확인하기', done: '확인했어요', ok: seen, go: () => setSeen(true) }}>
      <Table name="오늘 전표" head={['전표', '차변과 대변', '금액', '상태']} right={[2]} rows={SLIPS.map((s) => [<>{s.text}<small>{s.id}</small></>, <span className="os-entry">{[`차변 ${s.d[0]}`, ...s.c.map(([a, v]) => `대변 ${a}${s.c.length > 1 ? ` ${comma(v)}` : ''}`)].map((t) => <span key={t}>{t}</span>)}</span>, comma(s.d[1]), s.ok || seen ? <Ok>확인함</Ok> : <Bad>확인 전</Bad>])} foot={['합계', '', comma(sum), '']} />
    </Screen>
  );
}

/* ── 인사 ── */

const TEAMS: [string, number][] = [['생산', 18], ['영업', 12], ['개발', 10], ['관리', 8]];

export function PeopleScreen({ thumb }: P = {}) {
  const [done, setDone] = useState<string[]>([]);
  const all = TEAMS.reduce((n, t) => n + t[1], 0);
  const todo = [['계약', '봄이 님 계약이 1월 15일에 끝나요'], ['첫날', '하늘 님이 1월 4일에 처음 와요'], ['교육', '서준 님이 들을 교육이 하나 남았어요']];
  return (
    <Screen thumb={thumb} what="인사" over="2026년 12월" title={`함께 일하는 사람 ${all}명`} tiles={[['들어온 사람', '2명'], ['나간 사람', '1명'], ['쉬는 사람', '3명']]}>
      <section><h4>팀마다</h4><ul className="os-bars">{TEAMS.map(([t, n]) => <li key={t}><span>{t}</span><Bar parts={[n]} all={TEAMS[0][1]} /><b>{n}명</b></li>)}</ul></section>
      {!thumb && <section><h4>곧 할 일</h4><ul className="ai-list">{todo.map(([k, t]) => <li key={k}><label className="os-check"><input type="checkbox" checked={done.includes(k)} onChange={() => setDone(flip(done, k))} /><span>{t}</span></label></li>)}</ul></section>}
    </Screen>
  );
}

/* ── 근태 ── */

const WEEK: [string, (number | string)[]][] = [['가온', [8, 8, 8, 8]], ['봄이', [9, 10, 8, 9]], ['서준', [8, '휴가', 8, 8]], ['하늘', [8, 8, '빠짐', 8]]];

export function AttendanceScreen({ thumb }: P = {}) {
  const [asked, setAsked] = useState(false);
  return (
    <Screen thumb={thumb} what="근태" over="12월 21일부터 25일까지" title="기록이 빠진 날 1곳" sub="하늘 님, 12월 23일 수요일" tiles={[['가장 오래 일한 사람', '봄이 36시간'], ['휴가', '1일'], ['공휴일', '25일']]}
      act={{ label: '하늘 님에게 물어보기', done: '하늘 님에게 물어봤어요', ok: asked, go: () => setAsked(true) }}>
      <Table name="한 주 일한 시간" head={['이름', '월', '화', '수', '목', '금', '합계']} right={[1, 2, 3, 4, 5, 6]} rows={WEEK.map(([name, days]) => [name, ...days.map((d) => (d === '빠짐' ? <Bad>빠짐</Bad> : d)), '쉼', `${days.reduce<number>((n, d) => n + (typeof d === 'number' ? d : 0), 0)}시간`])} />
    </Screen>
  );
}

/* ── 물류 ── */

export function LogisticsScreen({ thumb }: P = {}) {
  const [told, setTold] = useState(false);
  return (
    <Screen thumb={thumb} what="물류" over="12월 28일 오후 2시" title="오늘 보낼 것 32건" sub="14건이 닿았고 1대가 늦어요"
      act={{ label: '늦는다고 받는 곳에 알리기', done: '받는 곳에 알렸어요', ok: told, go: () => setTold(true) }}>
      <ol className="os-flow">{([['inventory_2', '준비', 6], ['package_2', '싣는 중', 3], ['location_on', '가는 중', 9], ['check', '닿음', 14]] as [IconName, string, number][]).map(([i, t, n]) => <li key={t}><Icon name={i} size={22} /><b>{n}건</b><small>{t}</small></li>)}</ol>
      <Table name="오늘 나간 차" head={['차', '간 곳', '다음 도착', '상태']} rows={[['1호차', '8곳 가운데 6곳', '오후 2시 20분', <Ok key="a">제때</Ok>], ['2호차', '9곳 가운데 5곳', '오후 3시 10분', <Bad key="b">40분 늦음</Bad>], ['3호차', '6곳 가운데 3곳', '오후 2시 35분', <Ok key="c">제때</Ok>]]} />
    </Screen>
  );
}

/* ── 원가 ── */

const COST: [string, number, number][] = [['재료', 2200, 2400], ['일한 값', 900, 900], ['함께 쓴 돈', 1200, 1200]];

export function CostScreen({ thumb }: P = {}) {
  const [plan, now] = [1, 2].map((i) => COST.reduce((n, r) => n + (r[i] as number), 0));
  return (
    <Screen thumb={thumb} what="원가" over="나무 쟁반, 12월" title={`하나 만드는 데 ${won(now)}`} sub={`계획보다 ${won(now - plan)} 더 들어요`} tiles={[['파는 값', won(5200)], ['하나에 남는 돈', won(5200 - now)], ['만든 수', '1,000개']]} note="재료 값이 올라서 더 들어요. 나머지는 계획과 같아요.">
      <Bar parts={COST.map((r) => r[2])} all={5200} />
      <Table name="원가 나눠 보기" head={['나눈 것', '계획', '실제', '차이']} right={[1, 2, 3]} rows={COST.map(([t, a, b], i) => [<span className="os-name" key={t}><span className="of-key" data-k={i} aria-hidden="true" />{t}</span>, comma(a), comma(b), b === a ? '같음' : `+${comma(b - a)}`])} foot={['합계', comma(plan), comma(now), `+${comma(now - plan)}`]} />
    </Screen>
  );
}

/* ── 생산 ── */

const LINES: [string, string, number, number, string][] = [['1라인', '나무 쟁반', 420, 500, ''], ['2라인', '의자', 120, 120, '다 함'], ['3라인', '책상', 36, 80, '멈춤']];

export function ProductionScreen({ thumb }: P = {}) {
  const [on, setOn] = useState(false);
  const made = LINES.reduce((n, l) => n + l[2], 0), goal = LINES.reduce((n, l) => n + l[3], 0);
  return (
    <Screen thumb={thumb} what="생산" over="12월 28일 낮 근무" title={`${comma(goal)}개 가운데 ${comma(made)}개 만들었어요`} sub={on ? '세 라인이 모두 돌거나 마쳤어요' : '3라인이 멈춰 있어요'} tiles={[['다 만든 비율', `${Math.round((made / goal) * 100)}%`], ['불량', '9개'], ['멈춘 라인', on ? '없음' : '1곳']]}
      act={{ label: '3라인 다시 돈다고 적기', done: '다시 돈다고 적었어요', ok: on, go: () => setOn(true) }}>
      <ul className="os-cards">{LINES.map(([l, what, n, all, s]) => <li key={l}><div className="dk-top"><h4>{l}, {what}</h4>{s === '멈춤' && !on ? <Bad>멈춤, 톱날을 바꾸는 중</Bad> : s === '다 함' ? <Ok>다 함</Ok> : <Mark icon="schedule">돌고 있음</Mark>}</div><Bar parts={[n]} all={all} /><small>{all}개 가운데 {n}개</small></li>)}</ul>
    </Screen>
  );
}

/* ── CRM ── */

const CLIENTS = [{ id: 'a', name: '새싹 상사', last: '12월 24일에 전화', next: '견적 답 드리기', due: '오늘' }, { id: 'b', name: '푸른 학교', last: '12월 21일에 만남', next: '교실 치수 받기', due: '내일' }, { id: 'c', name: '한결 카페', last: '11월 30일에 메일', next: '의자 써 보니 어떤지 묻기', due: '12월 30일' }];

export function CrmScreen({ thumb }: P = {}) {
  const [done, setDone] = useState<string[]>([]);
  const left = CLIENTS.length - done.length;
  return (
    <Screen thumb={thumb} what="고객 관리" over="내가 맡은 고객" title={left ? `연락할 고객 ${left}곳` : '연락을 모두 마쳤어요'} tiles={[['맡은 고객', '24곳'], ['이번 달 새 고객', '3곳'], ['한 달 넘게 연락 없음', '2곳']]}>
      <ul className="os-cards">{CLIENTS.map((c) => <li key={c.id}><div className="dk-top"><h4>{c.name}</h4>{done.includes(c.id) ? <Ok>마침</Ok> : <Mark icon="schedule">{c.due}</Mark>}</div><span>{c.next}</span><small>{c.last}</small>{!thumb && <button className="wc-btn is-outline" aria-label={`${c.name}, ${done.includes(c.id) ? '되돌리기' : '연락했어요'}`} onClick={() => setDone(flip(done, c.id))}>{done.includes(c.id) ? '되돌리기' : '연락했어요'}</button>}</li>)}</ul>
    </Screen>
  );
}

/* ── 영업 ── */

const STAGES = ['새 문의', '제안', '조율', '계약'];
const DEALS = [{ id: 'a', name: '푸른 학교 책상', n: 12000000, at: 0 }, { id: 'b', name: '새싹 상사 의자', n: 24000000, at: 1 }, { id: 'c', name: '도서관 서가', n: 31000000, at: 2 }, { id: 'd', name: '한결 카페 탁자', n: 8000000, at: 3 }];

export function SalesScreen({ thumb }: P = {}) {
  const [deals, setDeals] = useState(DEALS);
  const at = useRef<HTMLHeadingElement>(null);
  const won4 = deals.filter((d) => d.at === 3).reduce((n, d) => n + d.n, 0);
  const move = (id: string) => { setDeals(deals.map((d) => (d.id === id ? { ...d, at: d.at + 1 } : d))); see(at); };
  return (
    <Screen thumb={thumb} at={at} what="영업" over="2026년 12월" title={`이번 달 계약 ${man(won4)}`} sub={`목표 ${man(40000000)}`}>
      <Bar parts={[won4]} all={40000000} />
      <div className="os-board">{STAGES.map((s, i) => { const list = deals.filter((d) => d.at === i); return <section key={s} aria-label={`${s} ${list.length}건`}><h4>{s} <small>{list.length}건</small></h4><ul>{list.map((d) => <li key={d.id}><b>{d.name}</b><span>{man(d.n)}</span>{!thumb && i < 3 && <button className="wc-btn is-text" aria-label={`${d.name}, ${STAGES[i + 1]} 쪽으로 옮기기`} onClick={() => move(d.id)}>{STAGES[i + 1]}<Icon name="chevron_right" size={18} /></button>}</li>)}{!list.length && <li className="os-none">없음</li>}</ul></section>; })}</div>
    </Screen>
  );
}

/* ── SCM ── */

export function ScmScreen({ thumb }: P = {}) {
  const [sent, setSent] = useState(false);
  return (
    <Screen thumb={thumb} what="공급망" over="나무 쟁반을 만드는 길" title={sent ? '나무판을 주문했어요' : '나무판이 3일 모자라요'} sub="지금 주문하면 1월 4일에 들어와요"
      act={{ label: '나무판 500장 주문하기', done: '주문했어요', ok: sent, go: () => setSent(true) }}>
      <ol className="os-flow">{([['groups', '거래처', '7일 걸림'], ['inventory_2', '창고', '나무판 4일치'], ['handyman', '공장', '하루 100개'], ['storefront', '고객', '주문 620개']] as [IconName, string, string][]).map(([i, t, s]) => <li key={t}><Icon name={i} size={22} /><b>{t}</b><small>{s}</small></li>)}</ol>
      <Table name="재료가 버티는 날" head={['재료', '버티는 날', '들어오는 데', '상태']} right={[1, 2]} rows={[['나무판', '4일', '7일', sent ? <Mark key="a" icon="schedule">오는 중</Mark> : <Bad key="a">모자람</Bad>], ['칠', '9일', '8일', <Mark key="b" icon="schedule">곧 주문</Mark>], ['손잡이', '21일', '10일', <Ok key="c">넉넉함</Ok>]]} />
    </Screen>
  );
}

/* ── 무역 ── */

export function TradeScreen({ thumb }: P = {}) {
  const [asked, setAsked] = useState(false);
  return (
    <Screen thumb={thumb} what="무역" over="들여오는 짐, 참나무판 20톤" title="배가 1월 3일에 부산에 와요" sub="서류 하나가 아직 안 왔어요"
      act={{ label: '원산지증명서 부탁하기', done: '원산지증명서를 부탁했어요', ok: asked, go: () => setAsked(true) }}>
      <Flow on={2} steps={[['groups', '계약', '12월 1일'], ['inventory_2', '배에 실음', '12월 18일'], ['location_on', '바다 위', '지금'], ['description', '통관', '1월 4일쯤'], ['package_2', '창고 도착', '1월 6일쯤']]} />
      <Table name="통관에 필요한 서류" head={['서류', '온 날', '상태']} rows={[['상업송장', '12월 19일', <Ok key="a">받음</Ok>], ['포장명세서', '12월 19일', <Ok key="b">받음</Ok>], ['선하증권', '12월 22일', <Ok key="c">받음</Ok>], ['원산지증명서', '아직', asked ? <Mark key="d" icon="schedule">부탁함</Mark> : <Bad key="d">안 옴</Bad>]]} />
    </Screen>
  );
}

/* ── 매입 ── */

const BUYS: [string, string, number, string][] = [['한결 목재', '12월 21일', 2000000, ''], ['새길 철물', '12월 22일', 500000, ''], ['푸른 물감', '12월 24일', 320000, '발주보다 2만 원 많음']];

export function PurchaseLedgerScreen({ thumb }: P = {}) {
  const [asked, setAsked] = useState(false);
  const sum = BUYS.reduce((n, b) => n + b[2], 0);
  return (
    <Screen thumb={thumb} what="매입" over="2026년 12월에 산 것" title="금액이 다른 계산서 1장" sub="푸른 물감, 발주보다 2만 원 많아요" tiles={[['공급가액', won(sum)], ['세액', won(sum / 10)], ['줄 돈', won(sum * 1.1)]]}
      act={{ label: '푸른 물감에 물어보기', done: '푸른 물감에 물어봤어요', ok: asked, go: () => setAsked(true) }}>
      <Table name="받은 세금계산서" head={['거래처', '받은 날', '공급가액', '세액', '상태']} right={[2, 3]} rows={BUYS.map(([a, d, n, bad]) => [a, d, comma(n), comma(n / 10), bad ? <Bad>{asked ? '물어봄' : '다름'}</Bad> : <Ok>맞음</Ok>])} foot={['합계', '', comma(sum), comma(sum / 10), '']} />
    </Screen>
  );
}

/* ── 연말정산 ── */

export function YearEndTaxScreen({ thumb }: P = {}) {
  const [rent, setRent] = useState(false);
  return (
    <Screen thumb={thumb} what="연말정산" over="2026년에 번 돈" title={rent ? '서류를 다 넣었어요' : '더 넣을 서류 1개'} sub="2월 월급에 더하거나 빼요" tiles={[['미리 낸 세금', won(1840000)], ['정해질 세금(어림)', won(1520000)], ['돌려받을 돈(어림)', won(320000)]]} note="숫자는 예시이고 회사가 확인하면 달라질 수 있어요. 공제 조건은 해마다 바뀌니 국세청 안내를 확인해 주세요."
      act={{ label: '월세 서류 넣기', done: '월세 서류를 넣었어요', ok: rent, go: () => setRent(true) }}>
      <Flow on={1} steps={[['folder_open', '자료 모으기', '마침'], ['upload', '서류 내기', '1월 25일까지'], ['checklist', '회사 확인', '2월'], ['paid', '월급에 반영', '2월 월급날']]} />
      <Table name="공제 자료" head={['자료', '쓴 돈', '상태']} right={[1]} rows={[['카드와 현금영수증', won(14200000), <Ok key="a">불러옴</Ok>], ['의료비', won(860000), <Ok key="b">불러옴</Ok>], ['월세', won(6000000), rent ? <Ok key="c">넣음</Ok> : <Bad key="c">서류 필요</Bad>]]} />
    </Screen>
  );
}

/* ── 법인세 ── */

const TAX: [string, string, number, boolean?][] = [['세금 내기 전 이익', '손익계산서에서', 240000000], ['더할 것', '세법에서 비용이 아닌 것', 12000000], ['뺄 것', '세법에서 이익이 아닌 것', -32000000], ['세금을 매기는 돈', '', 220000000, true], ['계산한 세금', '넘겨받은 세율로', 24000000], ['깎아 주는 세금', '투자한 만큼', -4000000], ['미리 낸 세금', '8월에 낸 것', -9000000], ['낼 세금', '', 11000000, true]];

export function CorporateTaxScreen({ thumb }: P = {}) {
  const [asked, setAsked] = useState(false);
  return (
    <Screen thumb={thumb} what="법인세" over="2026년 한 해, 12월에 끝나는 회사" title={`낼 세금 ${won(11000000)}`} sub="2027년 3월 31일까지 신고하고 내요" note="숫자와 세율은 예시예요. 지방소득세는 따로 내요. 신고하기 전에 세무사에게 확인받아 주세요."
      act={{ label: '세무사에게 확인 부탁하기', done: '세무사에게 보냈어요', ok: asked, go: () => setAsked(true) }}>
      <Table name="낼 세금을 셈한 길" head={['셈', '금액']} right={[1]} rows={TAX.map(([a, s, n, big]) => [big ? <strong key="a">{a}</strong> : <span key="a">{a}<small>{s}</small></span>, big ? <strong key="b">{won(n)}</strong> : n < 0 ? `−${won(-n)}` : won(n)])} />
    </Screen>
  );
}

/* ── 급여 ── */

const PAY: [string, number, number, number][] = [['가온', 3200000, 150000, 412000], ['봄이', 2900000, 0, 361000], ['서준', 3500000, 300000, 498000]];

export function PayrollScreen({ thumb }: P = {}) {
  const [ok, setOk] = useState(false);
  const sum = [1, 2, 3].map((i) => PAY.reduce((n, p) => n + (p[i] as number), 0)), total = sum[0] + sum[1] - sum[2];
  return (
    <Screen thumb={thumb} what="급여" over="2026년 12월 월급" title={ok ? '확인을 마쳤어요' : `보낼 돈 ${won(total)}`} sub="12월 31일 목요일에 보내요" tiles={[['받는 사람', `${PAY.length}명`], ['지난달과 다른 사람', '2명'], ['뺀 돈', won(sum[2])]]}
      act={{ label: '금액을 확인했어요', done: '금액을 확인했어요', ok: ok, go: () => setOk(true) }}>
      <Table name="급여 대장" head={['이름', '받을 돈', '기본급', '더한 돈', '뺀 돈']} right={[1, 2, 3, 4]} rows={PAY.map(([n, a, b, c]) => [n, <strong key="s">{comma(a + b - c)}</strong>, comma(a), comma(b), comma(c)])} foot={['합계', comma(total), ...sum.map(comma)]} />
    </Screen>
  );
}

/* ── 재무제표 ── */

type Row = [string, number, number, ('sum' | 'in')?];
const SHEETS: Record<string, Row[]> = {
  재무상태표: [['유동자산', 340, 250, 'in'], ['비유동자산', 460, 370, 'in'], ['자산 합계', 800, 620, 'sum'], ['유동부채', 170, 190, 'in'], ['비유동부채', 110, 130, 'in'], ['부채 합계', 280, 320, 'sum'], ['자본 합계', 520, 300, 'sum'], ['부채와 자본 합계', 800, 620, 'sum']],
  손익계산서: [['매출액', 1200, 1050], ['매출원가', -780, -700, 'in'], ['매출총이익', 420, 350, 'sum'], ['판매비와 관리비', -190, -170, 'in'], ['영업이익', 230, 180, 'sum'], ['영업외손익', 10, 5, 'in'], ['세금 내기 전 이익', 240, 185, 'sum'], ['법인세비용', -20, -15, 'in'], ['당기순이익', 220, 170, 'sum']],
};
const mil = (n: number) => (n < 0 ? `(${comma(-n)})` : comma(n));

export function StatementsScreen({ thumb }: P = {}) {
  const [tab, setTab] = useState('재무상태표');
  return (
    <Screen thumb={thumb} what="재무제표" over="2026년 12월 31일, 결산 전 어림" title={tab === '재무상태표' ? '가진 것 8억 원, 갚을 것 2억 8,000만 원' : '1년 동안 2억 2,000만 원 남겼어요'} sub={tab === '재무상태표' ? '자산과 부채·자본의 합계가 같아요' : '지난해보다 5,000만 원 늘었어요'} note="괄호는 빼는 돈이에요. 감사를 받기 전 숫자예요.">
      {!thumb && <div className="ai-ways" role="group" aria-label="볼 표">{Object.keys(SHEETS).map((t) => <button key={t} className="ai-chip" aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>}
      <Table name={tab} head={['백만 원', '2026년', '2025년']} right={[1, 2]} rows={SHEETS[tab].map(([t, a, b, k]) => (k === 'sum' ? [<strong key="t">{t}</strong>, <strong key="a">{mil(a)}</strong>, mil(b)] : [<span key="t" className={k === 'in' ? 'os-in' : undefined}>{t}</span>, mil(a), mil(b)]))} />
    </Screen>
  );
}

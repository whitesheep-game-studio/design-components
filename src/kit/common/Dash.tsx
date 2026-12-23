import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import { josa } from './josa';
import { Loading, States, useDemoState } from './States';
import './common.css';
import './dash.css';

/*
 * WSDS 1.4.0 대시보드 컴포넌트 4종과 대시보드 화면 6종.
 * 이름과 숫자는 모두 만든 예시다. 볼 권한이 없는 값은 서버가 보내지 않는다.
 */
type P = { thumb?: boolean };
const num = (n: number) => Math.round(n).toLocaleString('ko-KR');

/* ── 화면들이 함께 쓰는 조각 ── */

function Tile({ label, value, unit, diff, good, note }: { label: string; value: string; unit?: string; diff?: number; good?: boolean; note?: string }) {
  return (
    <div className="ds-tile">
      <span>{label}</span>
      <strong>{value}<small>{unit}</small></strong>
      {diff !== undefined && <em data-good={good ?? diff >= 0}><Icon name={diff >= 0 ? 'arrow_upward' : 'arrow_downward'} size={16} />{Math.abs(diff)}% {diff >= 0 ? '늘어남' : '줄어듦'}</em>}
      {note && <span>{note}</span>}
    </div>
  );
}

function Panel({ title, note, wide, children }: { title: string; note?: string; wide?: boolean; children: ReactNode }) {
  const id = useId();
  return <section className="ds-panel" data-wide={wide || undefined} aria-labelledby={id}><h3 id={id}>{title}{note && <small>{note}</small>}</h3>{children}</section>;
}

/** 추세 하나와 비교선 하나. 값은 단추로도 읽는다. */
function Trend({ now, past, labels, unit, name }: { now: number[]; past?: number[]; labels: string[]; unit: string; name: string }) {
  const [at, setAt] = useState(now.length - 1);
  const top = Math.max(...now, ...(past ?? [])) * 1.1;
  const x = (i: number) => (i / (now.length - 1)) * 100;
  const y = (v: number) => 100 - (v / top) * 100;
  const line = (d: number[]) => d.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
  return (
    <div className="ds-trend">
      <p><b>{labels[at]} {num(now[at])}{unit}</b>{past && <span className="wc-muted">지난 기간 {num(past[at])}{unit}</span>}</p>
      <div className="ds-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[0, 50].map((g) => <line key={g} x1="0" x2="100" y1={g} y2={g} className="ds-grid-line" />)}
          {past && <path d={line(past)} className="ds-past" />}
          <path d={line(now)} className="ds-now" />
        </svg>
        <i style={{ left: `${x(at)}%`, top: `${y(now[at])}%` }} aria-hidden="true" />
        <input type="range" min={0} max={now.length - 1} value={at} aria-label={`${name}, 날짜 고르기`} aria-valuetext={`${labels[at]}, ${num(now[at])}${unit}`} onChange={(e) => setAt(Number(e.target.value))} />
      </div>
      <p className="ds-ends"><span>{labels[0]}</span><span>{labels[labels.length - 1]}</span></p>
      {past && <p className="ds-legend"><span data-now>이번 기간</span><span>지난 기간</span></p>}
    </div>
  );
}

function Bars({ rows, unit }: { rows: { name: string; value: number; note?: string }[]; unit: string }) {
  const top = unit === '%' ? 100 : Math.max(...rows.map((r) => r.value));
  return <ul className="ds-bars">{rows.map((r) => <li key={r.name}><span>{r.name}</span><b>{num(r.value)}{unit}</b><i aria-hidden="true"><u style={{ width: `${(r.value / top) * 100}%` }} /></i>{r.note && <small>{r.note}</small>}</li>)}</ul>;
}

type Row = { title: string; text: string; tag?: string; hot?: boolean; act: string; done: string };
/** 숫자를 본 다음 할 일. 끝낸 줄은 되돌릴 수 있다. */
function Todo({ rows, empty }: { rows: Row[]; empty: string }) {
  const [gone, setGone] = useState<string[]>([]);
  const last = rows.find((r) => r.title === gone[gone.length - 1]);
  const list = rows.filter((r) => !gone.includes(r.title));
  return (
    <>
      <ul className="ds-todo">
        {list.map((r) => <li key={r.title}><div><b>{r.title}</b>{r.tag && <em data-hot={r.hot || undefined}>{r.hot && <Icon name="priority_high" size={14} />}{r.tag}</em>}<p className="wc-muted">{r.text}</p></div><button className="wc-btn is-tonal" aria-label={`${r.title} ${r.act}`} onClick={() => setGone([...gone, r.title])}>{r.act}</button></li>)}
        {!list.length && <li>{empty}</li>}
      </ul>
      <div className="ds-undo"><span className="wc-muted" role="status">{last && `${last.title}: ${last.done}`}</span>{last && <button className="wc-btn is-text" onClick={() => setGone(gone.slice(0, -1))}>되돌리기</button>}</div>
    </>
  );
}

const RANGES = [{ name: '오늘', days: '12월 22일', k: 0.16 }, { name: '7일', days: '12월 16일~22일', k: 1 }, { name: '30일', days: '11월 23일~12월 22일', k: 4.1 }];

function Range({ at, set }: { at: number; set: (n: number) => void }) {
  return (
    <div className="ds-range" role="radiogroup" aria-label="기간" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="radio"]', orientation: 'both', onMove: (_el, i) => set(i) })}>
      {RANGES.map((r, i) => <button key={r.name} role="radio" aria-checked={at === i} tabIndex={at === i ? 0 : -1} onClick={() => set(i)}>{r.name}</button>)}
    </div>
  );
}

function Board({ title, sub, at, set, children }: { title: string; sub: string; at?: number; set?: (n: number) => void; children: ReactNode }) {
  return (
    <div className="wc ds">
      <header className="ds-top"><div><h2>{title}</h2><p className="wc-muted" role="status">{at !== undefined ? `${RANGES[at].days} · ` : ''}{sub}</p></div>{set && <Range at={at!} set={set} />}</header>
      {children}
    </div>
  );
}

/* ── 컴포넌트 4종 ── */

type W = { id: string; name: string; wide: boolean };
const WIDGETS: W[] = [{ id: 'sales', name: '매출', wide: false }, { id: 'order', name: '주문', wide: false }, { id: 'trend', name: '날짜별 매출', wide: true }, { id: 'stock', name: '재고 알림', wide: true }];

/** 위젯 배치. 편집을 켜면 앞뒤·크기·빼기 단추가 나온다. 하나가 실패해도 나머지는 보인다. */
export function DashboardGrid({ thumb = false }: P = {}) {
  const [list, setList] = useState(WIDGETS);
  const [edit, setEdit] = useState(false);
  const [fail, setFail] = useState(!thumb);
  const [say, setSay] = useState('');
  const move = (i: number, d: number) => { const n = [...list]; [n[i], n[i + d]] = [n[i + d], n[i]]; setList(n); setSay(`${list[i].name}, ${i + d + 1}번째로 옮겼어요.`); };
  const off = WIDGETS.filter((w) => !list.some((x) => x.id === w.id));
  const body = (id: string) => {
    if (id === 'sales') return <Tile label="지난주보다" value="482" unit="만원" diff={12} />;
    if (id === 'order') return <Tile label="지난주보다" value="126" unit="건" diff={-3} />;
    if (id === 'trend') return <Trend name="날짜별 매출" unit="만원" now={[52, 61, 58, 70, 74, 88, 79]} labels={['16일', '17일', '18일', '19일', '20일', '21일', '22일']} />;
    if (fail) return <div className="ds-fail" role="alert"><Icon name="error" size={20} />재고를 불러오지 못했어요.<button className="wc-btn is-tonal" onClick={() => setFail(false)}>다시 시도</button></div>;
    return <Bars unit="개" rows={[{ name: 'N3 단어장', value: 4, note: '곧 떨어져요' }, { name: '문제집', value: 18 }]} />;
  };
  return (
    <div className="wc ds">
      <header className="ds-top"><div><h2>내 대시보드</h2><p className="wc-muted">12월 22일 14:20 기준</p></div>
        {edit && <button className="wc-btn is-text" onClick={() => { setList(WIDGETS); setSay('처음 배치로 돌렸어요.'); }}>처음 배치로</button>}
        <button className={`wc-btn ${edit ? 'is-filled' : 'is-outline'}`} aria-pressed={edit} onClick={() => { setEdit(!edit); setSay(''); }}>{edit ? '편집 끝' : '편집'}</button></header>
      <div className="ds-grid">
        {list.map((w, i) => (
          <section key={w.id} className="ds-panel" data-wide={w.wide || undefined} data-edit={edit || undefined} aria-label={w.name}>
            <h3>{w.name}</h3>
            {edit && <div className="ds-tools" role="group" aria-label={`${w.name} 편집`}>
              <button className="wc-icon-btn" aria-label={`${w.name} 앞으로`} disabled={!i} onClick={() => move(i, -1)}><Icon name="arrow_back" size={20} /></button>
              <button className="wc-icon-btn" aria-label={`${w.name} 뒤로`} disabled={i === list.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_forward" size={20} /></button>
              <button className="wc-icon-btn" aria-label={`${w.name} 넓게`} aria-pressed={w.wide} onClick={() => setList(list.map((x) => (x === w ? { ...x, wide: !x.wide } : x)))}><Icon name="arrow_range" size={20} /></button>
              <button className="wc-icon-btn" aria-label={`${w.name} 빼기`} onClick={() => { setList(list.filter((x) => x !== w)); setSay(`${josa(w.name, '을/를')} 뺐어요.`); }}><Icon name="close" size={20} /></button>
            </div>}
            {body(w.id)}
          </section>
        ))}
      </div>
      {edit && off.length > 0 && <div className="wc-row">{off.map((w) => <button key={w.id} className="wc-btn is-tonal" onClick={() => { setList([...list, w]); setSay(`${josa(w.name, '을/를')} 넣었어요.`); }}><Icon name="add" size={18} />{w.name}</button>)}</div>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const WHERE = ['서울', '부산', '온라인'];
/** 기간·비교·조건을 한 줄에서 바꾼다. 걸린 조건은 칩으로 보이고 하나씩 뺀다. */
export function FilterBar({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(1);
  const [vs, setVs] = useState('지난 기간');
  const [on, setOn] = useState(['서울']);
  const total = RANGES[at].k * (on.length ? on.length * 180 : 540);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: null }}>
      <div className="wc ds">
        <div className="ds-filter" role="group" aria-label="대시보드 조건">
          <Range at={at} set={setAt} />
          <label>비교<select className="ws-select" value={vs} onChange={(e) => setVs(e.target.value)}>{['지난 기간', '지난해 같은 기간', '비교 안 함'].map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>매장<select className="ws-select" value="" onChange={(e) => setOn([...on, e.target.value])} disabled={on.length === WHERE.length}><option value="" disabled>더하기</option>{WHERE.filter((x) => !on.includes(x)).map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="wc-row ds-chips">
          {on.map((x) => <button key={x} aria-label={`${x}, 빼기`} onClick={() => setOn(on.filter((y) => y !== x))}>{x}<Icon name="close" size={16} /></button>)}
          {on.length > 0 ? <button className="wc-btn is-text" onClick={() => setOn([])}>모두 빼기</button> : <span className="wc-muted">모든 매장</span>}
        </div>
        <p className="wc-muted" role="status">{RANGES[at].days} · {on.join(', ') || '모든 매장'} · {vs}</p>
        {demo.is('loading') ? <Loading what="고른 조건의 값" shape="tiles" /> : <div className="ds-grid"><section className="ds-panel" aria-label="매출"><Tile label="매출" value={num(total)} unit="만원" diff={vs === '비교 안 함' ? undefined : 12} /></section><section className="ds-panel" aria-label="재고"><Tile label="재고" value="1,284" unit="개" note="기간을 따르지 않아요" /></section></div>}
      </div>
    </States>
  );
}

const STEPS = [{ name: '상품 보기', n: 2400, why: '' }, { name: '장바구니', n: 1200, why: '배송비를 보고 나간 사람이 많아요.' }, { name: '결제 시작', n: 420, why: '가입을 요구한 화면에서 많이 나갔어요.' }, { name: '결제 끝', n: 336, why: '카드 확인에 실패한 경우예요.' }];

function Funnel({ steps, unit = '명' }: { steps: typeof STEPS; unit?: string }) {
  const worst = steps.reduce((w, s, i) => (i && s.n / steps[i - 1].n < steps[w].n / steps[w - 1].n ? i : w), 1);
  const [at, setAt] = useState(worst);
  return (
    <>
      <ol className="ds-funnel">
        {steps.map((s, i) => {
          const rate = i ? Math.round((s.n / steps[i - 1].n) * 100) : 100;
          return <li key={s.name}><button aria-pressed={at === i} onClick={() => setAt(i)}><span>{s.name}{i === worst && <em>가장 많이 빠짐</em>}</span><b>{num(s.n)}{unit}</b><i aria-hidden="true"><u style={{ width: `${(s.n / steps[0].n) * 100}%` }} /></i><small>{i ? `앞 단계의 ${rate}%` : '처음'}</small></button></li>;
        })}
      </ol>
      <p className="ds-why" role="status">{at ? <><b>{josa(num(steps[at - 1].n - steps[at].n) + unit, '이/가')} {steps[at].name} 전에 나갔어요.</b> {steps[at].why}</> : '첫 단계를 100%로 봐요.'}</p>
    </>
  );
}
/** 막대는 첫 단계 대비 길이다. 가장 많이 빠진 곳을 글자로 짚고, 누르면 까닭을 보인다. */
export function FunnelChart({ thumb = false }: P = {}) {
  const demo = useDemoState();
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="구매 과정" shape="list" title="구매 과정" /> }}>
      <div className="wc ds"><header className="ds-top"><div><h2>구매 과정</h2><p className="wc-muted">12월 16일~22일</p></div></header><Funnel steps={STEPS} /></div>
    </States>
  );
}

type State = 'ok' | 'slow' | 'down' | 'fix' | 'lost';
const STATES: Record<State, { name: string; icon: IconName; rank: number }> = {
  down: { name: '멈춤', icon: 'cancel', rank: 0 }, slow: { name: '느려짐', icon: 'warning', rank: 1 }, lost: { name: '확인 못 함', icon: 'help', rank: 2 }, fix: { name: '점검 중', icon: 'build', rank: 3 }, ok: { name: '정상', icon: 'check_circle', rank: 4 },
};
const SERVERS: { name: string; state: State; value: string; since: string; log: string; todo: string }[] = [
  { name: '로그인', state: 'ok', value: '92밀리초', since: '12일째', log: 'oooooooooo', todo: '' },
  { name: '결제', state: 'down', value: '응답 없음', since: '3분 전부터', log: 'ooooooosdd', todo: '결제사 상태를 확인하고 안내 문구를 켜세요.' },
  { name: '검색', state: 'slow', value: '820밀리초', since: '18분 전부터', log: 'oooooossss', todo: '색인 작업이 겹쳤는지 보세요.' },
  { name: '알림 발송', state: 'lost', value: '마지막 14:02', since: '소식 끊김', log: 'oooooool??', todo: '확인하는 프로그램이 멈췄을 수 있어요.' },
  { name: '파일 저장', state: 'fix', value: '15:00까지', since: '예정된 점검', log: 'oooooooofff', todo: '끝나면 저절로 풀려요.' },
  { name: '학습 기록', state: 'ok', value: '110밀리초', since: '40일째', log: 'oooooooooo', todo: '' },
];

function Statuses() {
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState('결제');
  const list = [...SERVERS].sort((a, b) => STATES[a.state].rank - STATES[b.state].rank).filter((s) => !bad || s.state !== 'ok');
  const trouble = SERVERS.filter((s) => ['down', 'slow', 'lost'].includes(s.state)).length;
  return (
    <>
      <p className="ds-sum" role="status"><Icon name="warning" size={24} filled /><span><b>{SERVERS.length}곳 가운데 {trouble}곳을 봐 주세요</b><small>14:20에 확인</small></span><button className="wc-btn is-text" aria-pressed={bad} onClick={() => setBad(!bad)}>문제만 보기</button></p>
      <ul className="ds-status">
        {list.map((s) => (
          <li key={s.name} data-state={s.state}>
            <button aria-expanded={open === s.name} onClick={() => setOpen(open === s.name ? '' : s.name)}>
              <Icon name={STATES[s.state].icon} filled /><span><b>{s.name}</b><small>{s.since}</small></span>
              <span className="ds-log" aria-hidden="true">{[...s.log].slice(0, 10).map((c, i) => <i key={i} data-c={c} />)}</span>
              <span><b>{STATES[s.state].name}</b><small>{s.value}</small></span>
            </button>
            {open === s.name && <p>{s.todo || '할 일이 없어요.'}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
/** 문제가 위로 온다. 소식이 끊긴 것은 정상이 아니라 확인 못 함이다. */
export function StatusBoard(_: P = {}) { return <div className="wc ds"><Statuses /></div>; }

/* ── 대시보드 화면 6종 ── */

const DAYS = ['16일', '17일', '18일', '19일', '20일', '21일', '22일'];
const HOURS = ['09시', '10시', '11시', '12시', '13시', '14시'];

/** 물음: 목표대로 가고 있나. */
export function DashSales(_: P = {}) {
  const [at, setAt] = useState(1);
  const k = RANGES[at].k;
  const day = at === 0;
  const wave = day ? [6, 9, 14, 18, 15, 20] : [52, 61, 58, 70, 74, 88, 79];
  return (
    <Board title="매출" sub="14:20 기준" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="매출"><Tile label="매출" value={num(482 * k)} unit="만원" diff={12} note={`목표의 ${[104, 96, 91][at]}%`} /></section>
        <section className="ds-panel" aria-label="주문"><Tile label="주문" value={num(126 * k)} unit="건" diff={8} /></section>
        <section className="ds-panel" aria-label="객단가"><Tile label="한 번에 쓴 돈" value="38,254" unit="원" diff={4} /></section>
        <section className="ds-panel" aria-label="환불"><Tile label="환불" value={num(5 * k)} unit="건" diff={2} good={false} note="늘면 나빠요" /></section>
        <Panel title={day ? '시간별 매출' : '날짜별 매출'} note="만원" wide><Trend key={at} name="매출" unit="만원" now={wave.map((v) => v * (at === 2 ? 4.1 : 1))} past={wave.map((v, i) => v * (at === 2 ? 4.1 : 1) * [0.9, 0.8, 1, 0.85, 0.9, 0.82, 0.95][i])} labels={day ? HOURS : at === 2 ? ['11월 4주', '11월 5주', '12월 1주', '12월 2주', '12월 3주', '12월 4주', '오늘'] : DAYS} /></Panel>
        <Panel title="구매 과정" wide><Funnel key={at} steps={STEPS.map((s) => ({ ...s, n: Math.round(s.n * k) }))} /></Panel>
        <Panel title="많이 팔린 것" wide><Bars unit="개" rows={[{ name: 'N3 단어장', value: 64 * k }, { name: '모의시험 10회', value: 41 * k }, { name: '듣기 묶음', value: 21 * k }]} /></Panel>
        <Panel title="먼저 볼 일" wide><Todo empty="볼 일이 없어요." rows={[{ title: 'N3 단어장 재고 4개', text: '하루에 9개씩 팔려요', tag: '오늘', hot: true, act: '주문 넣기', done: '주문을 넣었어요' }, { title: '환불 3건', text: '이틀 안에 답해야 해요', act: '확인', done: '확인했어요' }]} /></Panel>
      </div>
    </Board>
  );
}

/** 물음: 지금 고장 난 곳이 있나. */
export function DashOps(_: P = {}) {
  const [live, setLive] = useState(true);
  return (
    <Board title="운영 상황" sub={live ? '30초마다 새로 확인해요' : '14:20에서 멈춤'}>
      <button className="wc-btn is-outline ds-live" aria-pressed={!live} onClick={() => setLive(!live)}><Icon name={live ? 'pause' : 'play_arrow'} size={18} />{live ? '새로고침 멈추기' : '다시 켜기'}</button>
      <div className="ds-grid">
        <Panel title="서비스" wide><Statuses /></Panel>
        <Panel title="결제 응답 시간" note="밀리초" wide><Trend name="결제 응답 시간" unit="밀리초" now={[120, 118, 131, 240, 610, 980]} past={[115, 121, 119, 124, 130, 126]} labels={HOURS} /></Panel>
        <Panel title="최근 일" wide><ol className="ds-events"><li><time>14:17</time><b>결제 응답이 끊겼어요</b><small>당직 하루에게 알림</small></li><li><time>14:02</time><b>검색이 느려졌어요</b><small>저절로 알림</small></li><li><time>13:30</time><b>새 버전을 올렸어요</b><small>민지</small></li></ol></Panel>
        <Panel title="지금 할 일" wide><Todo empty="할 일이 없어요." rows={[{ title: '결제 안내 문구 켜기', text: '손님에게 다른 결제 방법을 알려요', tag: '급함', hot: true, act: '켜기', done: '안내를 켰어요' }, { title: '13:30 버전 되돌리기', text: '문제가 시작되기 전 버전으로', act: '담당에게 묻기', done: '물어봤어요' }]} /></Panel>
      </div>
    </Board>
  );
}

/** 물음: 누구에게 먼저 답할까. */
export function DashSupport(_: P = {}) {
  const [at, setAt] = useState(1);
  const k = RANGES[at].k;
  return (
    <Board title="고객 지원" sub="14:20 기준" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="기다리는 문의"><Tile label="지금 기다리는 문의" value="7" unit="건" note="2건은 약속 시간을 넘겼어요" /></section>
        <section className="ds-panel" aria-label="첫 답"><Tile label="첫 답까지" value="1시간 12분" diff={-18} good note="짧을수록 좋아요" /></section>
        <section className="ds-panel" aria-label="해결"><Tile label="해결한 문의" value={num(94 * k)} unit="건" diff={6} /></section>
        <section className="ds-panel" aria-label="만족"><Tile label="만족했다는 답" value="88" unit="%" note={`${num(61 * k)}명 가운데`} /></section>
        <Panel title="오래 기다린 순서" wide><Todo empty="모두 답했어요." rows={[{ title: '결제했는데 열리지 않아요', text: '5시간 전 · 앱', tag: '시간 넘김', hot: true, act: '맡기', done: '내가 맡았어요' }, { title: '환불은 언제 되나요?', text: '4시간 전 · 메일', tag: '시간 넘김', hot: true, act: '맡기', done: '내가 맡았어요' }, { title: '기기를 바꿨어요', text: '1시간 전 · 채팅', act: '맡기', done: '내가 맡았어요' }]} /></Panel>
        <Panel title="무엇을 묻나" wide><Bars unit="건" rows={[{ name: '결제·환불', value: 38 * k, note: '지난 기간보다 9건 늘어남' }, { name: '로그인', value: 24 * k }, { name: '학습 기록', value: 19 * k }, { name: '그 밖', value: 13 * k }]} /></Panel>
      </div>
    </Board>
  );
}

/** 물음: 오늘 무엇을 할까. */
export function DashWork(_: P = {}) {
  const [done, setDone] = useState([false, true, false, false]);
  const jobs = ['표지 글자 키우기', '문제 50개 검수', '3과 녹음 확인', '1월 일정 답장'];
  const left = done.filter((x) => !x).length;
  return (
    <Board title="내 업무" sub="12월 22일 화요일">
      <div className="ds-grid">
        <Panel title="오늘 할 일" note={`${left}개 남음`} wide><ul className="ds-check">{jobs.map((j, i) => <li key={j}><label><input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((x, n) => (n === i ? !x : x)))} /><span>{j}</span>{i === 0 && !done[0] && <em><Icon name="schedule" size={14} />하루 늦음</em>}</label></li>)}</ul></Panel>
        <Panel title="오늘 일정" wide><ol className="ds-events"><li><time>11:00</time><b>주간 회의</b><small>끝남</small></li><li data-next><time>15:00</time><b>표지 정하기</b><small>40분 뒤 · 화상</small></li><li><time>17:00</time><b>녹음 확인</b><small>2층 회의실</small></li></ol></Panel>
        <Panel title="내 결재를 기다려요" wide><Todo empty="결재할 것이 없어요." rows={[{ title: '녹음실 예약 12만원', text: '박도윤 · 어제', act: '승인', done: '승인했어요' }, { title: '휴가 12월 30일', text: '이민지 · 오늘', act: '승인', done: '승인했어요' }]} /></Panel>
        <Panel title="나를 부른 글" wide><ul className="ds-notes"><li><b># 단어장-제작</b><p>이민지: 글자 크기만 봐 주실 수 있나요?</p></li><li><b>메일</b><p>김하루: 1월 강의 일정 확인 부탁드려요</p></li></ul></Panel>
      </div>
    </Board>
  );
}

const HEAT = [2, 3, 1, 0, 3, 4, 2, 3, 4, 2, 1, 2, 4, 3, 1, 2, 2, 0, 3, 4, 4, 3, 3, 2, 1, 4, 4, 2];
/** 물음: 누가 뒤처지나. 이름은 볼 권한이 있는 사람에게만 보인다. */
export function DashLearn(_: P = {}) {
  const [at, setAt] = useState(1);
  return (
    <Board title="학습 운영" sub="N3 반 · 24명" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="평균 진도"><Tile label="평균 진도" value="62" unit="%" note="계획은 65%" /></section>
        <section className="ds-panel" aria-label="과제"><Tile label="과제 낸 사람" value="19" unit="명" note="24명 가운데" /></section>
        <section className="ds-panel" aria-label="학습 시간"><Tile label="한 사람 평균" value={['24분', '2시간 40분', '11시간'][at]} diff={9} /></section>
        <section className="ds-panel" aria-label="모의시험"><Tile label="모의시험 평균" value="71" unit="점" diff={5} /></section>
        <Panel title="도움이 필요한 사람" wide><Todo empty="모두 잘 따라오고 있어요." rows={[{ title: '최서아', text: '9일째 들어오지 않았어요', tag: '쉬는 중', hot: true, act: '연락', done: '안부 쪽지를 보냈어요' }, { title: '정지호', text: '문법 정답률 41%', act: '복습 주기', done: '복습 과제를 줬어요' }]} /></Panel>
        <Panel title="과정별 진도" note="%" wide><Bars unit="%" rows={[{ name: '어휘', value: 78 }, { name: '문법', value: 58, note: '계획보다 7% 늦어요' }, { name: '듣기', value: 49 }]} /></Panel>
        <Panel title="4주 동안 배운 날" wide><div className="ds-heat" role="img" aria-label="4주 동안 하루 평균 14명이 배웠어요. 토요일이 가장 많고 목요일이 가장 적어요.">{['월', '화', '수', '목', '금', '토', '일'].map((d) => <span key={d}>{d}</span>)}{HEAT.map((v, i) => <i key={i} data-v={v} />)}</div><p className="ds-scale" aria-hidden="true">적음{[0, 1, 2, 3, 4].map((v) => <i key={v} data-v={v} />)}많음</p></Panel>
        <Panel title="날마다 배운 사람" wide><Trend name="배운 사람" unit="명" now={[14, 16, 13, 12, 18, 21, 17]} labels={DAYS} /></Panel>
      </div>
    </Board>
  );
}

const LEVELS = [{ name: '시작', n: 1800, why: '' }, { name: '연습 끝', n: 1530, why: '설명 글을 넘기지 못했어요.' }, { name: '1장 끝', n: 1224, why: '세 번째 적에서 많이 졌어요.' }, { name: '2장 끝', n: 563, why: '2-4 단계에서 평균 6번 졌어요.' }, { name: '3장 끝', n: 422, why: '장비가 모자랐어요.' }];
/** 물음: 어디서 그만두나. */
export function DashGame(_: P = {}) {
  const [at, setAt] = useState(1);
  const k = RANGES[at].k;
  return (
    <Board title="게임 운영" sub="14:20 기준" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="접속"><Tile label="지금 접속" value="312" unit="명" note="오늘 최고 540명" /></section>
        <section className="ds-panel" aria-label="새로 온 사람"><Tile label="새로 온 사람" value={num(1800 * k)} unit="명" diff={15} /></section>
        <section className="ds-panel" aria-label="다시 온 비율"><Tile label="다음 날 다시 옴" value="38" unit="%" diff={2} /></section>
        <section className="ds-panel" aria-label="멈춤"><Tile label="앱이 멈춘 비율" value="0.4" unit="%" diff={-20} good /></section>
        <Panel title="어디까지 했나" wide><Funnel key={at} steps={LEVELS.map((s) => ({ ...s, n: Math.round(s.n * k) }))} /></Panel>
        <Panel title="날마다 온 사람" wide><Trend name="온 사람" unit="명" now={[820, 860, 790, 900, 1180, 1240, 980]} past={[760, 780, 770, 820, 1010, 1090, 900]} labels={DAYS} /></Panel>
        <Panel title="상점" note="개" wide><Bars unit="개" rows={[{ name: '열쇠 묶음', value: 210 * k }, { name: '겨울 옷', value: 96 * k }, { name: '시즌권', value: 58 * k }]} /></Panel>
        <Panel title="처리할 일" wide><Todo empty="처리할 일이 없어요." rows={[{ title: '신고 5건', text: '가장 오래된 것은 6시간 전', tag: '오늘', hot: true, act: '열기', done: '신고함을 열었어요' }, { title: '2-4 난이도 낮추기', text: '도전 6번에 한 번만 이겨요', act: '제안', done: '담당에게 제안했어요' }]} /></Panel>
      </div>
    </Board>
  );
}

import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { useKeepFocus } from './focus';
import { josa } from './josa';
import { Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';

/*
 * WSDS 1.9.0 장소·예약·배송 8종.
 * 장소·시간·자리·주소는 모두 미리 써 둔 예시다. 위치를 읽거나 서버를 부르지 않는다.
 */
type P = { thumb?: boolean };

export const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** 고르는 줄 하나. 라디오와 설명, 오른쪽 값을 묶는다. */
export function Pick({ name, on, off, onPick, title, note, end, children }: { name: string; on: boolean; off?: boolean; onPick: () => void; title: ReactNode; note?: ReactNode; end?: ReactNode; children?: ReactNode }) {
  return (
    <div className="sv-pick" data-on={on || undefined} data-off={off || undefined}>
      <label><input type="radio" name={name} checked={on} disabled={off} onChange={onPick} /><span className="ai-grow"><b>{title}</b>{note && <small>{note}</small>}</span>{end && <span className="sv-end">{end}</span>}</label>
      {children}
    </div>
  );
}

export const Say = ({ thumb, children }: { thumb: boolean; children: ReactNode }) => (thumb ? null : <Told>{children}</Told>);

function Told({ children }: { children: ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  useKeepFocus(box);
  return <span ref={box} className="wc-muted" role="status" tabIndex={-1}>{children}</span>;
}

/* ── 장소 카드 ── */

const HOURS = [['월요일', '쉬는 날'], ['화요일', '오전 9시~오후 9시'], ['수요일', '오전 9시~오후 9시'], ['목요일', '오전 9시~오후 9시'], ['금요일', '오전 9시~오후 6시'], ['토요일', '오전 9시~오후 6시'], ['일요일', '오전 9시~오후 6시']];

/** 지금 여는지를 닫는 시각과 함께 쓴다. */
export function PlaceCard({ thumb = false }: P = {}) {
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const act = (t: string) => setSay(`예시라서 ${josa(t, '을/를')} 열지 않았어요.`);
  return (
    <div className="wc ai">
      <article className="ai-answer" aria-labelledby={`${id}t`}>
        <header className="sv-place"><span className="sv-mark"><Icon name="menu_book" size={26} /></span><div className="ai-grow"><h3 id={`${id}t`}>한빛 도서관</h3><p className="wc-muted">공공 도서관 · 420m, 걸어서 6분</p></div>
          <button className="wc-icon-btn" aria-label="한빛 도서관 저장" aria-pressed={saved} onClick={() => { setSaved(!saved); setSay(saved ? '저장을 풀었어요.' : '저장했어요.'); }}><Icon name="bookmark" size={22} filled={saved} /></button></header>
        <div>
          <button className="sv-hours" aria-expanded={open} aria-controls={`${id}h`} onClick={() => setOpen(!open)}><Icon name="schedule" size={20} /><span className="ai-grow"><b className="sv-good">영업 중</b> · 오후 9시에 닫아요</span><Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={20} /></button>
          <dl id={`${id}h`} className="ai-facts sv-week" hidden={!open}>{HOURS.map(([d, h]) => <div key={d} data-now={d === '수요일' || undefined}><dt>{d}{d === '수요일' && ' (오늘)'}</dt><dd>{h}</dd></div>)}</dl>
        </div>
        <p className="wc-row"><Icon name="location_on" size={20} />새벽시 은하로 12</p>
        <footer className="wc-row">
          <button className="wc-btn is-filled" aria-label="한빛 도서관 길 찾기" onClick={() => act('지도')}><Icon name="directions" size={18} />길 찾기</button>
          <button className="wc-btn is-outline" aria-label="한빛 도서관 전화하기" onClick={() => act('전화')}><Icon name="call" size={18} />전화</button>
        </footer>
      </article>
      <article className="ai-answer sv-place" aria-label="달빛 책방"><span className="sv-mark"><Icon name="storefront" size={24} /></span><div className="ai-grow"><b>달빛 책방</b><small>서점 · 900m</small><small>시간을 확인하지 못했어요. 가기 전에 전화해 보세요.</small></div></article>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 주소 입력 ── */

const ROADS = [['04001', '새벽시 은하로 12', '은하동 101-2 · 한빛 도서관'], ['04001', '새벽시 은하로 12길 7', '은하동 103 · 은하 아파트'], ['04017', '새벽시 은하로 120', '별빛동 22-1 · 별빛 회관']];

/** 찾아서 고르고 상세 주소만 쓴다. 직접 쓰는 길을 늘 둔다. */
export function AddressForm({ thumb = false }: P = {}) {
  const [word, setWord] = useState('은하로');
  const [found, setFound] = useState<string[][] | null>(ROADS);
  const [pick, setPick] = useState<string[] | null>(null);
  const [hand, setHand] = useState(false);
  const [more, setMore] = useState('');
  const [own, setOwn] = useState('');
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const detail = useRef<HTMLInputElement>(null);
  const find = useRef<HTMLInputElement>(null);
  const id = useId();
  const later = (r: typeof detail) => setTimeout(() => r.current?.focus());
  const search = () => {
    const hit = word.trim() ? ROADS.filter((r) => r.join(' ').includes(word.trim())) : [];
    setFound(hit);
    setSay(hit.length ? `주소 ${hit.length}개를 찾았어요.` : '');
  };
  return (
    <div className="wc ai">
      <AiHead title="받을 곳" sub="도로 이름이나 건물 이름으로 찾아요." />
      {!hand && !pick && <>
        <form className="sv-find" role="search" onSubmit={(e) => { e.preventDefault(); search(); }}>
          <label htmlFor={`${id}f`} className="wc-visually-hidden">주소 찾기</label>
          <input ref={find} id={`${id}f`} className="wc-input" value={word} placeholder="예: 은하로 12" onChange={(e) => setWord(e.target.value)} />
          <button className="wc-btn is-filled"><Icon name="search" size={18} />찾기</button>
        </form>
        {found && (found.length
          ? <ul className="sv-rows" aria-label="찾은 주소">{found.map((r) => <li key={r[1]}><button onClick={() => { setPick(r); setSay(`${josa(r[1], '을/를')} 골랐어요. 상세 주소를 써 주세요.`); later(detail); }}><span className="ai-grow"><b>{r[1]}</b><small>{r[2]}</small></span><span className="wc-muted">{r[0]}</span></button></li>)}</ul>
          : <p className="ai-box" role="status">찾은 주소가 없어요. 건물 번호를 빼고 도로 이름만 써 보거나 직접 써 주세요.</p>)}
        <button className="wc-btn is-text" onClick={() => { setHand(true); setBad(false); }}>주소 직접 쓰기</button>
      </>}
      {(hand || pick) && <form className="ai-field" noValidate onSubmit={(e) => { e.preventDefault(); const miss = hand && !own.trim(); setBad(miss); setSay(miss ? '' : '받을 곳을 저장했어요.'); if (miss) document.getElementById(`${id}o`)?.focus(); }}>
        {pick && !hand
          ? <div className="ai-box sv-picked"><span className="ai-grow"><b>{pick[1]}</b><small>우편번호 {pick[0]} · {pick[2]}</small></span><button type="button" className="wc-btn is-outline" onClick={() => { setPick(null); later(find); }}>다시 찾기</button></div>
          : <><label htmlFor={`${id}o`}>주소</label><input id={`${id}o`} className="wc-input" autoComplete="address-line1" value={own} aria-invalid={bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setOwn(e.target.value); setBad(false); }} /><span id={`${id}e`} className="wc-error">{bad && '도로 이름과 건물 번호를 써 주세요.'}</span></>}
        <label htmlFor={`${id}d`}>상세 주소 (없으면 비워 두세요)</label>
        <input ref={detail} id={`${id}d`} className="wc-input" autoComplete="address-line2" value={more} placeholder="예: 101동 1203호" onChange={(e) => setMore(e.target.value)} />
        <div className="wc-row"><button className="wc-btn is-filled">저장</button>{hand && <button type="button" className="wc-btn is-text" onClick={() => { setHand(false); setBad(false); later(find); }}>찾아서 넣기</button>}</div>
      </form>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 길 안내 ── */

type Step = [IconName, string, string];
const WAYS: { id: string; name: string; icon: IconName; min: number; at: string; steps: Step[] }[] = [
  { id: 'walk', name: '걷기', icon: 'directions_walk', min: 18, at: '오후 2시 18분', steps: [['straight', '은하로를 따라 곧장 가기', '600m'], ['turn_left', '분수대에서 왼쪽으로', '300m'], ['turn_right', '우체국에서 오른쪽으로', '250m'], ['flag', '한빛 도서관 도착', '왼쪽에 있어요']] },
  { id: 'bus', name: '버스', icon: 'directions_bus', min: 11, at: '오후 2시 11분', steps: [['directions_walk', '은하역 정류장까지 걷기', '150m'], ['directions_bus', '101번 타기', '네 정류장, 7분'], ['directions_walk', '도서관 앞에서 내려 걷기', '80m'], ['flag', '한빛 도서관 도착', '바로 앞이에요']] },
  { id: 'car', name: '차', icon: 'directions_car', min: 6, at: '오후 2시 6분', steps: [['straight', '은하로를 따라 곧장 가기', '900m'], ['turn_left', '별빛 사거리에서 왼쪽으로', '1.1km'], ['flag', '도서관 주차장 도착', '빈자리는 확인하지 못했어요']] },
];

/** 지도 없이 목록만으로 갈 수 있다. 단계가 바뀔 때만 알린다. */
export function RouteSteps({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setSay(''); if (s === 'off' || s === 'late') setAt(1); if (s === 'none') setAt(-1); });
  const [way, setWay] = useState(WAYS[0]);
  const [at, setAt] = useState(-1);
  const [say, setSay] = useState('');
  const id = useId();
  const go = (n: number) => { setAt(n); setSay(`${way.steps[n][1]}, ${way.steps[n][2]}`); };
  const last = at === way.steps.length - 1;
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ off: '길을 벗어남', late: '늦어짐', none: '길 없음' }}>
      <div className="wc ai">
        <AiHead title="한빛 도서관까지" sub={demo.is('none') ? '은하역에서 출발' : `은하역에서 출발 · ${demo.is('late') ? way.at.replace(/(\d+)분/, (_, m) => `${Number(m) + 5}분`) : way.at} 도착`} />
        {demo.is('off') && <Notice kind="info" title="길에서 40m쯤 벗어났어요" text="은하로로 돌아가거나, 지금 있는 곳에서 새 길을 찾을 수 있어요." action="새 길 찾기" onAction={() => { demo.back(); setAt(0); setSay('지금 있는 곳에서 새 길을 찾았어요.'); }} />}
        {demo.is('late') && <Notice kind="info" title="5분쯤 늦어질 것 같아요" text="도착 시각을 다시 셈했어요. 다른 방법이 더 빠를 수도 있어요." />}
        {demo.is('none') && <Notice kind="info" title="갈 수 있는 길을 찾지 못했어요" text="오늘은 도서관 앞길을 막고 공사해요. 출발하는 곳이나 때를 바꿔 보세요." action="다시 찾기" onAction={demo.back} />}
        {!demo.is('none') && <><fieldset className="sv-ways"><legend className="wc-visually-hidden">가는 방법</legend>{WAYS.map((w) => <label key={w.id} className="ai-chip" data-on={way === w || undefined}><input className="wc-visually-hidden" type="radio" name={id} checked={way === w} onChange={() => { setWay(w); setAt(-1); setSay(`${w.name}, ${w.min}분 걸려요.`); }} /><Icon name={w.icon} size={20} />{w.name} {w.min}분</label>)}</fieldset>
        <ol className="ai-steps sv-route">{way.steps.map(([icon, what, far], i) => <li key={what} data-state={i < at ? 'done' : i === at ? 'now' : undefined} aria-current={i === at ? 'step' : undefined}><i aria-hidden="true"><Icon name={i < at ? 'check' : icon} size={18} /></i><div><b>{what}</b><small>{far}{i < at && ' · 지났어요'}</small></div></li>)}</ol>
        <div className="wc-row">
          {at < 0
            ? <button key="s" className="wc-btn is-filled" onClick={() => go(0)}>따라가기</button>
            : <><button key="b" className="wc-btn is-outline" disabled={at === 0} onClick={() => go(at - 1)}>앞 단계</button>{last ? <button key="e" className="wc-btn is-filled" onClick={() => { setAt(-1); setSay('안내를 끝냈어요. 위치를 더 쓰지 않아요.'); }}>안내 끝내기</button> : <button key="n" className="wc-btn is-filled" onClick={() => go(at + 1)}>다음 단계</button>}</>}
        </div>
        {way.id === 'walk' && <p className="ai-warn"><Icon name="warning" size={18} />우체국 옆길에 계단이 있어요. 버스로 가면 계단이 없어요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 도착 정보 ── */

type Bus = { no: string; to: string; min: number; stops: number; full: string; low?: boolean; plan?: boolean; end?: string };
const BUSES: Bus[] = [
  { no: '101', to: '시청', min: 1, stops: 1, full: '여유', low: true },
  { no: '12', to: '은하대학교', min: 5, stops: 3, full: '보통' },
  { no: '730', to: '별빛공원', min: 14, stops: 8, full: '붐빔', low: true },
  { no: '9', to: '바다역', min: 22, stops: 0, full: '', plan: true },
  { no: 'N1', to: '새벽시장', min: 0, stops: 0, full: '', end: '첫차 오후 11시 40분' },
];

/** 실시간인지 시간표인지 줄마다 쓰고 기준 시각을 보인다. */
export function TransitArrivals({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [pin, setPin] = useState(['12']);
  const [n, setN] = useState(0);
  const [say, setSay] = useState('');
  const down = demo.is('failed');
  const old = demo.is('stale');
  const rows = BUSES.map((b) => (down && !b.end ? { ...b, plan: true } : b)).sort((a, b) => Number(pin.includes(b.no)) - Number(pin.includes(a.no)));
  const left = (b: Bus) => Math.max(1, b.min - n);
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ stale: '오래된 정보' }}>
      <div className="wc ai">
        <AiHead title="은하역 정류장" sub={`시청 방향 · 오후 2시${n ? ` ${n}분` : ''} 기준`}><button className="wc-btn is-outline" onClick={() => { if (down) { setSay('아직 실시간 정보를 받지 못했어요. 시간표로 어림한 시각이에요.'); return; } const k = Math.min(n + 1, 4); if (old) demo.back(); setN(k); setSay(`오후 2시 ${k}분 정보로 바꿨어요.`); }}><Icon name="refresh" size={18} />새로고침</button></AiHead>
        {old && <Notice kind="info" title="6분 전 정보예요" text="그사이 버스가 지나갔을 수 있어요. 새로고침해 주세요." />}
        {down && <Notice title="실시간 정보를 받지 못했어요" text="시간표로 어림한 시각을 보여 드려요. 실제와 다를 수 있어요." action="다시 시도" onAction={() => { demo.back(); setSay('실시간 정보를 다시 받았어요.'); }} />}
        <ul className="ai-list sv-bus" aria-label="곧 올 버스">{rows.map((b) => (
          <li key={b.no} data-off={b.end ? '' : undefined}>
            <b className="sv-no">{b.no}<span className="wc-visually-hidden">번</span></b>
            <span className="ai-grow"><b>{b.to} 방향</b><small>{b.end ? b.end : b.plan ? '시간표로 어림한 시각' : `${old ? '6분 전' : '실시간'} · ${b.stops}정류장 전 · ${b.full}`}</small>{b.low && <small className="sv-low"><Icon name="accessible" size={16} />저상 버스</small>}</span>
            <strong data-soon={!b.end && !b.plan && left(b) < 2 ? '' : undefined}>{b.end ? '운행 끝' : !b.plan && left(b) < 2 ? '곧 도착' : `${b.plan ? '약 ' : ''}${left(b)}분`}</strong>
            <button className="wc-icon-btn" aria-label={`${b.no}번 위에 고정`} aria-pressed={pin.includes(b.no)} onClick={() => { const on = pin.includes(b.no); setPin(on ? pin.filter((x) => x !== b.no) : [...pin, b.no]); setSay(on ? `${b.no}번 고정을 풀었어요.` : `${b.no}번을 위에 고정했어요.`); }}><Icon name="keep" size={20} filled={pin.includes(b.no)} /></button>
          </li>))}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 예약 시간 고르기 ── */

const DAYS = [['24', '목'], ['25', '금'], ['26', '토'], ['27', '일'], ['28', '월']];
const TIMES: [string, string, number][] = [['점심', '오전 11시 30분', 4], ['점심', '오후 12시', 0], ['점심', '오후 1시', 2], ['저녁', '오후 5시 30분', 6], ['저녁', '오후 6시', 3], ['저녁', '오후 7시', 0]];

/** 인원에 맞는 시간만 고를 수 있고 마감은 숨기지 않는다. */
export function BookingSlots({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setDone(false); setSay(''); if (s === 'held' || s === 'expired') { setWho(2); setDay(0); setTime('오후 1시'); } });
  const [who, setWho] = useState(2);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [done, setDone] = useState(false);
  const [bell, setBell] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const seats = (n: number) => (n ? Math.max(0, n - day) : 0);
  const free = (w = who, d = day) => TIMES.filter(([, , n]) => n && n - d >= w).length;
  const picked = TIMES.find(([, t]) => t === time);
  const change = (w: number, d: number) => {
    setWho(w); setDay(d); setDone(false); setBell(false);
    const keep = picked && picked[2] && picked[2] - d >= w;
    if (!keep) setTime('');
    setSay(`${w}명, 12월 ${DAYS[d][0]}일에 고를 수 있는 시간은 ${free(w, d)}개예요.${time && !keep ? ' 고른 시간은 자리가 모자라 뺐어요.' : ''}`);
  };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ held: '자리 잡아 둠', expired: '잡아 둔 때가 지남' }}>
      <div className="wc ai">
        <AiHead title="달빛 식당 예약"><div className="sv-count" role="group" aria-label="인원"><button className="wc-icon-btn is-outline" aria-label="인원 줄이기" disabled={who === 1} onClick={() => change(who - 1, day)}><Icon name="remove" size={20} /></button><b>{who}명</b><button className="wc-icon-btn is-outline" aria-label="인원 늘리기" disabled={who === 6} onClick={() => change(who + 1, day)}><Icon name="add" size={20} /></button></div></AiHead>
        <fieldset className="sv-days"><legend>12월</legend>{DAYS.map(([d, w], i) => <label key={d} data-on={day === i || undefined} data-off={i === 4 || undefined}><input className="wc-visually-hidden" type="radio" name={`${id}d`} aria-label={`12월 ${d}일 ${w}요일${i === 4 ? ', 쉬는 날' : ''}`} checked={day === i} disabled={i === 4} onChange={() => change(who, i)} /><small>{w}</small><b>{d}</b><small>{i === 4 ? '쉼' : ''}</small></label>)}</fieldset>
        {['점심', '저녁'].map((g) => <fieldset key={g} className="sv-times"><legend>{g}</legend>{TIMES.filter((t) => t[0] === g).map(([, t, raw]) => { const n = seats(raw); const off = n < who; return <label key={t} data-on={time === t || undefined} data-off={off || undefined}><input className="wc-visually-hidden" type="radio" name={`${id}t`} checked={time === t} disabled={off} onChange={() => { setTime(t); setDone(false); }} /><b>{t}</b><small>{n === 0 ? '마감' : off ? `${n}자리뿐` : `${n}자리 남음`}</small></label>; })}</fieldset>)}
        {demo.is('held') && time && !done && <Notice kind="info" title={`${time} 자리를 잡아 두었어요`} text="오후 2시 5분까지 예약하면 돼요. 지나면 다른 사람도 고를 수 있어요." />}
        {demo.is('expired') && <Notice title="잡아 둔 때가 지났어요" text="오후 1시 자리는 아직 남아 있어요. 다시 잡거나 다른 시간을 골라 주세요." action="오후 1시 다시 잡기" onAction={() => { demo.set('held'); setSay('오후 1시 자리를 5분 동안 잡아 두었어요.'); }} />}
        <div className="wc-row">
          <button className="wc-btn is-filled" disabled={!time || done || demo.is('expired')} onClick={() => { setDone(true); setSay('예약했어요. 하루 전까지 바꿀 수 있어요.'); }}>{done ? '예약했어요' : time ? `12월 ${DAYS[day][0]}일 ${time}, ${who}명 예약` : '예약하기'}</button>
          <button className="wc-btn is-text" aria-pressed={bell} onClick={() => { setBell(!bell); setSay(bell ? '빈자리 알림을 껐어요.' : '마감된 시간에 자리가 나면 알려 드려요.'); }}><Icon name="notifications" size={18} filled={bell} />빈자리 알림</button>
        </div>
        {!time && <p className="wc-muted">시간을 고르면 예약할 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 탑승권·입장권 ── */

/** 모양만 QR인 예시 그림. 읽히는 코드가 아니다. */
function SampleCode() {
  const N = 21;
  const eye = (x: number, y: number) => [[0, 0], [N - 7, 0], [0, N - 7]].map(([a, b]) => { const u = x - a, v = y - b; return u < -1 || v < -1 || u > 7 || v > 7 ? -1 : u < 0 || v < 0 || u > 6 || v > 6 ? 0 : u === 0 || v === 0 || u === 6 || v === 6 || (u > 1 && u < 5 && v > 1 && v < 5) ? 1 : 0; }).reduce((m, k) => (k >= 0 ? k : m), -1);
  let d = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const e = eye(x, y); if (e === 1 || (e < 0 && (x * 7 + y * 11 + x * y * 3) % 5 < 2)) d += `M${x} ${y}h1v1h-1z`; }
  return <svg className="sv-code" viewBox="-2 -2 25 25" role="img" aria-label="입장 QR 코드 예시" shapeRendering="crispEdges"><rect x="-2" y="-2" width="25" height="25" fill="#fff" /><path d={d} fill="#000" /></svg>;
}

const PASSES = [{ no: 'HB-2041', seat: '나열 12번', used: false }, { no: 'HB-2042', seat: '나열 13번', used: false }, { no: 'HB-1980', seat: '가열 3번', used: true }];

/** 코드 옆에 번호를 글자로 둔다. 쓴 표는 코드를 가리고 까닭을 쓴다. */
export function TicketPass({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [bright, setBright] = useState(false);
  const [say, setSay] = useState('');
  const p = PASSES[at];
  const move = (n: number) => { setAt(n); setBright(false); setSay(`${PASSES.length}장 가운데 ${n + 1}번째 표, ${PASSES[n].seat}`); };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc ai">
        <article className="sv-pass" data-used={p.used || undefined} aria-label={`겨울 음악회 입장권, ${p.seat}`}>
          <header><span className="ai-mark">{p.used ? '이미 썼어요' : '오늘 쓸 수 있어요'}</span><h3>겨울 음악회</h3><p>12월 23일 수요일 오후 7시 30분</p></header>
          <dl><div><dt>장소</dt><dd>은하 문화회관</dd></div><div><dt>문</dt><dd><del aria-label="바뀌기 전 2번 문">2번</del> 4번 <small>바뀌었어요</small></dd></div><div><dt>자리</dt><dd>{p.seat}</dd></div></dl>
          <div className="sv-stub" data-bright={bright || undefined}>{p.used ? <p>12월 20일 오후 7시 12분에 들어갔어요. 다시 쓸 수 없어요.</p> : <SampleCode />}<b>{p.no}</b></div>
        </article>
        <div className="wc-row sv-pages" role="group" aria-label="표 넘기기"><button className="wc-icon-btn" aria-label="앞 표" disabled={at === 0} onClick={() => move(at - 1)}><Icon name="chevron_left" size={22} /></button><span>{PASSES.length}장 가운데 {at + 1}번째</span><button className="wc-icon-btn" aria-label="다음 표" disabled={at === PASSES.length - 1} onClick={() => move(at + 1)}><Icon name="chevron_right" size={22} /></button>
          <button className="wc-btn is-outline" aria-pressed={bright} disabled={p.used} onClick={() => setBright(!bright)}><Icon name="light_mode" size={18} />코드 크게</button></div>
        {demo.is('offline')
          ? <Notice kind="offline" title="인터넷이 끊겼어요" text="표는 이 기기에 저장돼 있어 그대로 보여 주면 돼요. 문이 바뀌었는지는 오후 6시 40분까지 확인했어요." />
          : <p className="wc-muted">인터넷이 없어도 열 수 있어요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 대기 번호 ── */

/** 남은 팀을 크게, 시간은 어림으로 쓴다. 가까움·부름·취소만 알린다. */
export function QueueTicket({ thumb = false }: P = {}) {
  const [ahead, setAhead] = useState(4);
  const [state, setState] = useState<'wait' | 'called' | 'in' | 'off'>('wait');
  const [ask, setAsk] = useState(false);
  const [late, setLate] = useState(false);
  const [say, setSay] = useState('');
  const box = useRef<HTMLElement>(null);
  const next = () => {
    const n = ahead - 1;
    if (n < 0) { setState('called'); setAsk(false); setSay('차례가 됐어요. 5분 안에 입구로 와 주세요.'); return; }
    setAhead(n);
    if (n === 2) setSay('앞에 두 팀 남았어요. 가까이 와 주세요.');
  };
  const end = (s: 'in' | 'off', t: string) => { setState(s); setAsk(false); setSay(t); box.current?.focus(); };
  return (
    <div className="wc ai">
      <section ref={box} tabIndex={-1} className="sv-queue" data-state={state === 'wait' && ahead <= 2 ? 'near' : state} aria-label="달빛 식당 대기">
        <p>달빛 식당 · 2명 · 내 번호 <b>27번</b></p>
        {state === 'wait' && <><strong>{ahead ? `앞에 ${ahead}팀` : '다음 차례'}</strong><p>{ahead ? `약 ${ahead * 5}분 기다려요` : '입구에서 기다려 주세요'}</p><div className="ai-meter" aria-hidden="true" style={{ '--v': (5 - ahead) / 6 } as React.CSSProperties}><i /></div></>}
        {state === 'called' && <><strong>지금 들어오세요</strong><p>5분 안에 입구에서 27번을 보여 주세요.</p></>}
        {state === 'in' && <><strong>들어왔어요</strong><p>맛있게 드세요.</p></>}
        {state === 'off' && <><strong>대기를 취소했어요</strong><p>다시 받으면 맨 뒤 번호가 나와요.</p></>}
      </section>
      {state === 'wait' && (ask
        ? <div className="ai-box" role="group" aria-label="대기 취소 확인"><p>취소하면 27번이 사라져요. 취소할까요?</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setAsk(false)}>계속 기다리기</button><button className="wc-btn is-outline sv-danger" onClick={() => end('off', '대기를 취소했어요.')}>대기 취소하기</button></div></div>
        : <div className="wc-row"><button className="wc-btn is-outline" disabled={late} onClick={() => { setLate(true); setAhead(ahead + 2); setSay(`두 팀 뒤로 미뤘어요. 앞에 ${ahead + 2}팀 있어요.`); }}>{late ? '한 번 미뤘어요' : '두 팀 뒤로 미루기'}</button><button className="wc-btn is-text" onClick={() => setAsk(true)}>대기 취소</button></div>)}
      {state === 'called' && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => end('in', '들어왔어요.')}>들어왔어요</button><button className="wc-btn is-outline" onClick={() => { setState('wait'); setAhead(2); setSay('차례를 놓쳐 두 팀 뒤로 옮겼어요.'); }}>조금 늦어요</button></div>}
      {!thumb && state === 'wait' && <button className="wc-btn is-text" onClick={next}>예시: 한 팀 들어가기</button>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 배송 방법 고르기 ── */

const SHIP: [string, string, string, number, string?][] = [
  ['norm', '보통 배송', '12월 26일 토요일 도착', 0],
  ['fast', '빠른 배송', '내일 12월 24일 도착 · 오늘 오후 6시까지 주문', 3000],
  ['pick', '가게에서 받기', '오늘 오후 5시부터 · 은하로 본점', 0],
  ['dawn', '새벽 배송', '받을 곳이 새벽 배송 지역이 아니에요', 4000, 'off'],
];

/** 도착하는 날과 값을 처음부터 보인다. 비싼 방법을 미리 고르지 않는다. */
export function DeliveryOptions({ thumb = false }: P = {}) {
  const [way, setWay] = useState('norm');
  const [door, setDoor] = useState(true);
  const [note, setNote] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const fee = SHIP.find((s) => s[0] === way)![3];
  return (
    <div className="wc ai">
      <fieldset className="sv-picks"><legend>받는 방법</legend>{SHIP.map(([k, name, when, cost, off]) => <Pick key={k} name={`${id}w`} on={way === k} off={!!off} onPick={() => { setWay(k); setSay(`${name}, 합계 ${won(20000 + cost)}`); }} title={name} note={when} end={cost ? won(cost) : '무료'} />)}</fieldset>
      {way !== 'pick' && <fieldset className="sv-ways"><legend>받을 자리</legend>{[[true, '문 앞에 두기'], [false, '직접 받기']].map(([v, t]) => <label key={String(t)} className="ai-chip" data-on={door === v || undefined}><input className="wc-visually-hidden" type="radio" name={`${id}d`} checked={door === v} onChange={() => setDoor(v as boolean)} />{t}</label>)}</fieldset>}
      {way !== 'pick' && door && <div className="ai-field"><label htmlFor={id}>배송 메모 (선택)</label><input id={id} className="wc-input" maxLength={50} value={note} placeholder="예: 소화전 옆에 놓아 주세요" onChange={(e) => setNote(e.target.value)} /><small>메모는 배송이 끝나면 지워요.</small></div>}
      <dl className="sv-sum"><div><dt>상품</dt><dd>{won(20000)}</dd></div><div><dt>배송비</dt><dd>{fee ? won(fee) : '무료'}</dd></div><div data-total=""><dt>합계</dt><dd>{won(20000 + fee)}</dd></div></dl>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

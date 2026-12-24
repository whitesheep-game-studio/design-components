import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import { Count } from './Stock';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';

/*
 * WSDS 1.12.0 여행·숙박 8종.
 * 도시·숙소·항공편·값은 모두 지어낸 예시다. 찾거나 예약하지 않는다.
 */
type P = { thumb?: boolean };

const DAY = 86400000;
const shift = (day: string, n: number) => new Date(Date.parse(day) + n * DAY).toISOString().slice(0, 10);
const korean = (day: string) => { const d = new Date(day); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 ${'일월화수목금토'[d.getUTCDay()]}요일`; };

/** 사진 자리. 실제 앱에서는 숙소 사진이 들어간다. */
export const Photo = ({ icon, wide = false, none = false }: { icon: IconName; wide?: boolean; none?: boolean }) => <span className="tw-photo" data-wide={wide || undefined} data-none={none || undefined} aria-hidden={none ? undefined : true}><Icon name={none ? 'image' : icon} size={none ? 24 : 32} />{none && <small>사진 없음</small>}</span>;

/* ── 숙소 찾기 ── */

/** 며칠 밤인지 늘 보이고, 찾기 버튼에 정한 조건을 쓴다. */
export function StaySearch({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [place, setPlace] = useState('별빛시');
  const [from, setFrom] = useState('2027-01-15');
  const [to, setTo] = useState('2027-01-17');
  const [adults, setAdults] = useState(2);
  const [ages, setAges] = useState<string[]>([]);
  const [rooms, setRooms] = useState(1);
  const [bad, setBad] = useState(false);
  /** 나이를 안 고르고 찾으려 했는지. */
  const [miss, setMiss] = useState(false);
  const [say, setSay] = useState('');
  const [found, setFound] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const id = useId();
  const nights = Math.round((Date.parse(to) - Date.parse(from)) / DAY);
  /** 날짜를 쓰는 동안에는 그대로 두고, 칸을 떠날 때 나오는 날을 맞춘다. */
  const move = (start: string, end: string, leave = false) => {
    if (!start || !end) return;
    const late = end <= start;
    if (late && !leave) { setFrom(start); setTo(end); setFound(false); setSay(''); return; }
    const out = late ? shift(start, 1) : end;
    setFrom(start); setTo(out); setFound(false);
    setSay(late ? `나오는 날을 ${korean(out)}로 맞췄어요. 1박이에요.` : `${Math.round((Date.parse(out) - Date.parse(start)) / DAY)}박이에요.`);
  };
  const people = `어른 ${adults}명${ages.length ? `, 아이 ${ages.length}명` : ''}`;
  const go = () => {
    if (!place.trim()) { setBad(true); field.current?.focus(); return; }
    if (ages.includes('')) { setMiss(true); setSay(''); document.getElementById(`${id}a${ages.indexOf('')}`)?.focus(); return; }
    setFound(true); setSay(`${place.trim()}에서 묵을 곳 24곳을 찾았어요. (예시)`);
  };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what={`${place.trim()}에서 묵을 곳`} title="어디서 묵을까요?" />, empty: null, offline: null }}>
      <div className="wc ai">
        <h3>어디서 묵을까요?</h3>
        {demo.is('empty') && <Notice kind="info" title="별빛시에는 그날 빈방이 없어요" text="정한 조건은 그대로 두었어요. 하나만 바꿔 보세요." action="하루 늦추기" onAction={() => { demo.back(); move(shift(from, 1), shift(to, 1)); }} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="조건은 적어 둘 수 있어요. 이어지면 찾을 수 있어요." />}
        <div className="ai-field"><label htmlFor={`${id}p`}>갈 곳</label><input ref={field} id={`${id}p`} className="wc-input" value={place} placeholder="예: 별빛시, 은하 해변" aria-invalid={bad || undefined} aria-describedby={`${id}pe`} onChange={(e) => { setPlace(e.target.value); setBad(false); setFound(false); }} /><span id={`${id}pe`} className="wc-error">{bad && '갈 곳을 써 주세요.'}</span></div>
        <div className="tw-pair">
          <div className="ai-field"><label htmlFor={`${id}f`}>들어가는 날</label><input id={`${id}f`} type="date" className="wc-input" value={from} onChange={(e) => move(e.target.value, to, true)} /></div>
          <div className="ai-field"><label htmlFor={`${id}t`}>나오는 날</label><input id={`${id}t`} type="date" className="wc-input" value={to} onChange={(e) => move(from, e.target.value)} onBlur={() => to <= from && move(from, to, true)} /></div>
        </div>
        <p className="wc-row"><Icon name="bedtime" size={20} />{nights > 0 ? <><b>{nights}박</b><span className="wc-muted">{korean(from)}부터 {korean(to)}까지</span></> : <span className="wc-muted">나오는 날은 들어가는 날보다 늦어야 해요</span>}</p>
        <div className="tw-line"><span className="ai-grow"><b>어른</b></span><Count label="어른" value={adults} min={1} max={8} onSet={(n) => { setAdults(n); setRooms(Math.min(rooms, n)); setFound(false); setSay(`어른 ${n}명`); }} /></div>
        <div className="tw-line"><span className="ai-grow"><b>아이</b><small>17살까지</small></span><Count label="아이" value={ages.length} max={4} onSet={(n) => { setAges(Array.from({ length: n }, (_, i) => ages[i] ?? '')); setFound(false); setSay(`아이 ${n}명`); }} /></div>
        {adults === 8 && <p className="wc-muted">어른은 한 번에 8명까지 찾을 수 있어요. 더 많으면 나눠서 찾아 주세요.</p>}
        <div className="tw-line"><span className="ai-grow"><b>방</b></span><Count label="방" value={rooms} min={1} max={Math.min(4, adults)} onSet={(n) => { setRooms(n); setFound(false); setSay(`방 ${n}개`); }} /></div>
        {ages.length > 0 && <div className="ai-box"><p>나이에 따라 요금과 침대가 달라져서 물어봐요.</p><div className="tw-pair">{ages.map((a, i) => <div className="ai-field" key={i}><label htmlFor={`${id}a${i}`}>아이 {i + 1} 나이</label><select id={`${id}a${i}`} className="ws-select" value={a} aria-invalid={(miss && !a) || undefined} aria-describedby={`${id}ae${i}`} onChange={(e) => setAges(ages.map((x, n) => (n === i ? e.target.value : x)))}><option value="">골라 주세요</option>{Array.from({ length: 18 }, (_, n) => <option key={n} value={n}>{n}살</option>)}</select><span id={`${id}ae${i}`} className="wc-error">{miss && !a && '나이를 골라 주세요.'}</span></div>)}</div></div>}
        <button className="wc-btn is-filled is-wide" disabled={demo.is('offline') || nights < 1} onClick={go}><Icon name="search" size={18} />{place.trim() || '갈 곳'}, {Math.max(1, nights)}박, {people}{rooms > 1 && `, 방 ${rooms}개`} 찾기</button>
        {!found && !thumb && <div><h4>최근에 찾은 곳</h4><div className="ai-ways">{['은하 해변', '달빛 마을'].map((w) => <button key={w} className="ai-chip" onClick={() => { setPlace(w); setBad(false); setSay(`갈 곳을 ${josa(w, '으로/로')} 바꿨어요.`); }}><Icon name="history" size={18} />{w}</button>)}</div></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 숙소 카드 ── */

type Stay = { id: string; name: string; kind: string; icon: IconName; far: string; rate: string; all: number; free: string; ok?: boolean; ad?: boolean; bare?: boolean; was?: number; full?: string };
const STAYS: Stay[] = [
  { id: 's1', name: '은하 바다 호텔', kind: '호텔', icon: 'hotel', far: '은하역에서 걸어서 5분', rate: '5점 만점에 4.6 · 후기 120개', all: 184000, free: '1월 13일 오후 6시까지 무료 취소', ok: true },
  { id: 's2', name: '달빛 마당집', kind: '한옥', icon: 'cottage', far: '은하역에서 버스로 12분', rate: '5점 만점에 4.8 · 후기 34개', all: 210000, was: 198000, free: '취소하면 돌려받지 못해요', ad: true },
  { id: 's3', name: '구름 언덕 펜션', kind: '펜션', icon: 'house', far: '은하역에서 차로 20분', rate: '후기가 아직 없어요', all: 0, free: '', bare: true, full: '1월 22일부터 빈방이 있어요' },
];

/** 가장 큰 숫자는 세금까지 더한, 묵는 동안의 값이다. */
export function StayCard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [saved, setSaved] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <States demo={demo} thumb={thumb} show={{
      loading: <Loading what="숙소" title="별빛시 숙소" />,
      empty: <Message icon="hotel" title="조건에 맞는 숙소가 없어요" text="무료 취소 조건을 빼면 6곳이 더 있어요." action="무료 취소 빼기" onAction={demo.back} />,
      error: <LoadError what="숙소를" heading="별빛시 숙소" retry={demo.back} />,
    }}>
      <div className="wc ai">
        <AiHead title="별빛시 숙소" sub="1월 15일~17일, 2박 · 어른 2명 · 세금과 봉사료를 더한 값" />
        <ul className="tw-cards">{STAYS.slice(0, thumb ? 1 : 3).map((s) => { const on = saved.includes(s.id); return (
          <li key={s.id}><article className="ai-answer tw-card" aria-labelledby={`${id}${s.id}`}>
            <Photo icon={s.icon} none={s.bare} />
            <div className="ai-grow tw-stack">
              <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${s.id}`}><button className="tw-link" onClick={() => setSay(`${s.name} 상세를 열어요. (예시)`)}>{s.name}</button></h4><small>{s.kind}{s.ad && ' · 광고'} · {s.far}</small><small>{s.rate}</small></div>
                <button className="wc-icon-btn" aria-label={`${s.name} 저장`} aria-pressed={on} onClick={() => { setSaved(on ? saved.filter((x) => x !== s.id) : [...saved, s.id]); setSay(on ? '저장을 풀었어요.' : '저장했어요.'); }}><Icon name="favorite" size={22} filled={on} /></button></div>
              {s.full ? <p><b>그날은 방이 다 찼어요</b><small>{s.full}</small></p> : <p><strong className="tw-price">{won(s.all)}</strong><small>2박을 모두 더한 값 · 하룻밤 {won(s.all / 2)}</small>{s.was && <small>어제보다 {won(s.all - s.was)} 올랐어요</small>}</p>}
              {s.free && <Mark state={s.ok ? 'ok' : undefined} icon={s.ok ? 'check' : 'info'}>{s.free}</Mark>}
            </div>
          </article></li>); })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 방 고르기 ── */

const ROOMS = [
  { id: 'twin', name: '침대 두 개 방', note: '싱글 침대 2개 · 24㎡ · 3명까지', small: false, rates: [{ id: 'tf', name: '무료로 취소할 수 있어요', note: '1월 13일 오후 6시까지 · 아침 식사 없음 · 가서 내기', all: 184000 }, { id: 'tn', name: '취소할 수 없어요', note: '아침 식사 없음 · 지금 내기', all: 162000 }] },
  { id: 'sea', name: '바다 쪽 방', note: '큰 침대 1개 · 28㎡ · 2명까지', small: false, rates: [{ id: 'sf', name: '무료로 취소할 수 있어요', note: '1월 13일 오후 6시까지 · 아침 식사 2명 · 가서 내기', all: 236000 }] },
  { id: 'one', name: '한 사람 방', note: '싱글 침대 1개 · 14㎡ · 1명까지', small: true, rates: [{ id: 'of', name: '2명이 묵기에는 작아요', note: '이 방은 1명까지만 묵을 수 있어요', all: 98000 }] },
  { id: 'fam', name: '온돌방', note: '이불 4채 · 32㎡ · 4명까지', small: true, rates: [{ id: 'xf', name: '그날은 다 찼어요', note: '1월 18일부터 이틀은 비어 있어요', all: 210000 }] },
];

/** 싼 것을 미리 고르지 않는다. 취소가 안 되는 요금은 고르기 전에 쓴다. */
export function RoomOptions({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState('');
  const [changed, setChanged] = useState(false);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const room = ROOMS.find((r) => r.rates.some((x) => x.id === at));
  const rate = room?.rates.find((x) => x.id === at);
  const price = (rate?.all ?? 0) + (changed ? 8000 : 0);
  const finish = () => { setDone(true); setTimeout(() => title.current?.focus()); };
  const pick = () => {
    if (at === 'sf' && !changed) { setChanged(true); setSay('고르는 동안 값이 바뀌었어요. 다시 확인해 주세요.'); return; }
    finish();
  };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="방" title="방 고르기" />, error: <LoadError what="방을" heading="방 고르기" retry={demo.back} />, failed: null }}>
      <div className="wc ai">
        <AiHead title="방 고르기" sub="은하 바다 호텔 · 2박 · 어른 2명 · 모두 더한 값" />
        {demo.is('failed') && <Notice title="방을 잡지 못했어요" text="돈은 나가지 않았어요. 고른 방은 그대로 있어요." action="다시 해 보기" onAction={() => { demo.back(); if (rate) finish(); else setSay('방을 먼저 골라 주세요.'); }} />}
        {done && rate ? <div className="ai-box"><h3 ref={title} tabIndex={-1}>{josa(room!.name, '을/를')} 골랐어요</h3><p>{rate.name} · {won(price)}</p><button className="wc-btn is-outline" onClick={() => { setDone(false); setChanged(false); }}>다른 방 보기</button></div> : <>
          {ROOMS.slice(0, thumb ? 1 : 4).map((r) => <fieldset key={r.id} className="sv-picks"><legend className="tw-legend"><b>{r.name}</b><small>{r.note}</small></legend>{r.rates.map((x) => <Pick key={x.id} name={id} on={at === x.id} off={r.small} onPick={() => { setAt(x.id); setChanged(false); setSay(''); }} title={x.name} note={x.note} end={r.small ? undefined : won(x.all)} />)}</fieldset>)}
          {changed && rate && <Notice kind="info" title={`값이 ${won(rate.all)}에서 ${won(price)}으로 바뀌었어요`} text="이 값으로 고르려면 한 번 더 눌러 주세요." />}
          <button className="wc-btn is-filled is-wide" disabled={!rate} onClick={pick}>{rate ? `${won(price)}에 이 방 고르기` : '방을 골라 주세요'}</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 날짜별 값 달력 ── */

/** 볼 수 있는 달. 12월은 오늘(24일)부터, 2월은 14일까지만 값이 나왔다. */
const MONTHS = [{ y: 2026, m: 12, days: 31, from: 24, to: 31 }, { y: 2027, m: 1, days: 31, from: 1, to: 28 }, { y: 2027, m: 2, days: 28, from: 1, to: 14 }];
const fares = (n: number) => { const { days, from, to } = MONTHS[n]; return Array.from({ length: days }, (_, i) => (i + 1 < from || i + 1 === 6 || i + 1 === 20 ? 0 : i + 1 > to ? -1 : 82000 + ((i * 37) % 11) * 9000 + ([1, 2].includes(i % 7) ? 40000 : 0))); };

/** 값의 기준과 확인한 때를 달력 위에 쓴다. 모르는 날은 "–"로 쓴다. */
export function FareCalendar({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [month, setMonth] = useState(1);
  const M = MONTHS[month];
  const FARES = fares(month);
  const LOW = Math.min(...FARES.filter((x) => x > 0));
  const [at, setAt] = useState(14);
  const [on, setOn] = useState(0);
  const grid = useRef<HTMLTableElement>(null);
  const word = (d: number) => { const f = FARES[d - 1]; return d < M.from ? '지난 날' : f === 0 ? '비행기가 없는 날' : f < 0 ? '값을 아직 몰라요' : `${won(f)}${f === LOW ? ', 가장 싼 날' : ''}`; };
  const name = (d: number) => `${M.m}월 ${d}일 ${'일월화수목금토'[new Date(Date.UTC(M.y, M.m - 1, d)).getUTCDay()]}요일`;
  const key = (e: KeyboardEvent) => {
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!by) return;
    e.preventDefault();
    const n = at + by;
    if (n < 1 || n > M.days) return;
    setAt(n); grid.current?.querySelector<HTMLElement>(`[data-day='${n}']`)?.focus();
  };
  const lead = new Date(Date.UTC(M.y, M.m - 1, 1)).getUTCDay();
  const weeks = Array.from({ length: Math.ceil((lead + M.days) / 7) }, (_, w) => Array.from({ length: 7 }, (_, d) => w * 7 + d + 1 - lead));
  const turn = (n: number) => { setMonth(n); setOn(0); setAt(MONTHS[n].from); };
  const full = `${M.y}년 ${M.m}월`;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="날짜별 값" shape="table" title="2027년 1월" />, error: <LoadError what="날짜별 값을" heading="2027년 1월" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={full} sub="별빛에서 은하까지 · 한 사람 편도 · 짐 없는 값 · 오늘 오전 9시에 확인" />
        <div className="wc-row"><button className="wc-btn is-outline" aria-disabled={month === 0 || undefined} onClick={() => month > 0 && turn(month - 1)}><Icon name="chevron_left" size={18} />이전 달</button><button className="wc-btn is-outline" aria-disabled={month === 2 || undefined} onClick={() => month < 2 && turn(month + 1)}>다음 달<Icon name="chevron_right" size={18} /></button><span className="wc-visually-hidden" role="status">{full}</span></div>
        <div className="op-scroll"><table ref={grid} role="grid" className="tw-fares" aria-label={`${full} 날짜별 값`} onKeyDown={key}>
          <thead><tr>{[...'일월화수목금토'].map((d) => <th key={d} scope="col" abbr={`${d}요일`}>{d}</th>)}</tr></thead>
          <tbody>{weeks.map((w, i) => <tr key={i}>{w.map((d) => d < 1 || d > M.days ? <td key={d} /> : <td key={d} role="gridcell" aria-selected={on === d}><button data-day={d} tabIndex={at === d ? 0 : -1} data-low={FARES[d - 1] === LOW || undefined} aria-disabled={FARES[d - 1] === 0 || undefined} aria-label={`${name(d)}, ${word(d)}`} onClick={() => { setAt(d); if (FARES[d - 1] !== 0) setOn(d); }}><b>{d}</b><span>{FARES[d - 1] > 0 ? `${(FARES[d - 1] / 10000).toFixed(1)}만` : d < M.from ? '지남' : FARES[d - 1] === 0 ? '없음' : '–'}</span>{FARES[d - 1] === LOW && <em>최저</em>}</button></td>)}</tr>)}</tbody>
        </table></div>
        <div className="ai-box" role="status">{on ? <p><b>{name(on)}</b><br />{FARES[on - 1] > 0 ? <><strong className="tw-price">{won(FARES[on - 1])}</strong><small>고르면 지금 값을 다시 확인해요. 달라지면 알려 드려요.</small></> : '값을 아직 몰라요. 편을 찾아보면 알 수 있어요.'}</p> : <p>날짜를 고르면 정확한 값을 보여요.</p>}</div>
      </div>
    </States>
  );
}

/* ── 비행기 편 고르기 ── */

type Flight = { id: string; out: string; land: string; min: number; via: string; line: string; bag: string; all: number; warn?: string; few?: number; off?: boolean };
const FLIGHTS: Flight[] = [
  { id: 'f1', out: '오전 9시 10분', land: '오전 10시 20분', min: 70, via: '바로 가요', line: '구름항공 201', bag: '맡기는 짐 15kg 포함', all: 98000, few: 3 },
  { id: 'f2', out: '오전 7시 5분', land: '오전 11시 40분', min: 275, via: '한 번 갈아타요 · 달빛공항에서 2시간 30분 기다려요', line: '노을항공 77', bag: '맡기는 짐은 따로 30,000원', all: 74000 },
  { id: 'f3', out: '오후 11시 30분', land: '다음 날 오전 12시 40분', min: 70, via: '바로 가요', line: '구름항공 219', bag: '맡기는 짐 15kg 포함', all: 82000, warn: '다음 날 새벽에 닿아요' },
  { id: 'f4', out: '오후 2시', land: '오후 3시 10분', min: 70, via: '바로 가요', line: '바람항공 12', bag: '맡기는 짐 15kg 포함', all: 91000, off: true },
];
const SORTS = [['cheap', '싼 것부터'], ['short', '짧은 것부터'], ['early', '일찍 떠나는 것부터']] as const;
const span = (m: number) => `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}`;
const EARLY = ['f2', 'f1', 'f4', 'f3'];

/** 갈아타며 기다리는 시간과 짐값을 값 옆에 쓴다. */
export function FlightResults({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [sort, setSort] = useState<(typeof SORTS)[number][0]>('cheap');
  const [on, setOn] = useState('');
  const [say, setSay] = useState('');
  const [day, setDay] = useState(15);
  const up = demo.is('changed');
  const rows = FLIGHTS.map((f) => (up && f.id === 'f2' ? { ...f, all: 81000 } : f)).sort((a, b) => Number(!!a.off) - Number(!!b.off) || (sort === 'cheap' ? a.all - b.all : sort === 'short' ? a.min - b.min : EARLY.indexOf(a.id) - EARLY.indexOf(b.id)));
  return (
    <States demo={demo} thumb={thumb} show={{
      loading: <Loading what="비행기 편" title="별빛에서 은하까지" />,
      empty: <Message icon="flight" title="그날은 떠나는 편이 없어요" text="1월 14일에는 6편이 있어요." action="1월 14일 보기" onAction={() => { setDay(14); demo.back(); setSay('1월 14일에 떠나는 편을 보여요.'); }} />,
      error: <LoadError what="비행기 편을" heading="별빛에서 은하까지" retry={demo.back} />,
    }} more={{ changed: '값이 바뀜' }}>
      <div className="wc ai">
        <AiHead title="별빛에서 은하까지" sub={`1월 ${day}일 ${day === 14 ? '목' : '금'}요일 · 한 사람 · 시각은 그곳의 시각이에요`} />
        {up && <Notice kind="info" title="오전 7시 5분 편의 값이 74,000원에서 81,000원으로 바뀌었어요" text="아직 사지 않았어요. 이 값이 괜찮으면 그대로 고르고, 아니면 다른 편을 보세요." action="81,000원에 고르기" onAction={() => { setOn('f2'); setSay('오전 7시 5분에 떠나는 편을 81,000원에 골랐어요.'); }} />}
        <div className="ai-ways" role="group" aria-label="늘어놓는 순서">{SORTS.map(([k, n]) => <button key={k} className="ai-chip" aria-pressed={sort === k} onClick={() => { setSort(k); setSay(`${n} 늘어놓았어요.`); }}>{n}</button>)}</div>
        <ol className="tw-cards">{rows.slice(0, thumb ? 2 : 4).map((f) => <li key={f.id} className="ai-answer tw-flight" data-on={on === f.id || undefined}>
          <div className="ai-grow tw-stack"><b className="tw-when">{f.out}<span className="wc-visually-hidden">에 떠나</span> <span aria-hidden="true">→</span> {f.land}<span className="wc-visually-hidden">에 닿음</span></b><small>{f.via} · 모두 {span(f.min)}</small><small>{f.line} · {f.bag}</small>{f.few && <Mark state="warn" icon="warning">{`${f.few}자리 남았어요`}</Mark>}{f.warn && <Mark state="warn" icon="bedtime">{f.warn}</Mark>}</div>
          <div className="tw-buy">{f.off ? <b>자리가 없어요</b> : <><strong className="tw-price">{won(f.all)}</strong><button className={`wc-btn ${on === f.id ? 'is-tonal' : 'is-outline'}`} aria-pressed={on === f.id} aria-label={`${f.out} ${f.line}, ${won(f.all)} 고르기`} onClick={() => { setOn(on === f.id ? '' : f.id); setSay(on === f.id ? '고른 것을 풀었어요.' : `${f.out}에 떠나는 편을 골랐어요.`); }}>{on === f.id ? '골랐어요' : '고르기'}</button></>}</div>
        </li>)}</ol>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 여행 일정 ── */

type Stop = { id: string; at: string; name: string; note: string; go?: string; bad?: string; now?: boolean; done?: boolean; was?: string; clash?: string };
const TRIP: Record<string, Stop[]> = {
  '15': [
    { id: 'z', at: '오전 9시 10분', name: '별빛공항 떠나기', note: '구름항공 201 · 예약 번호 M4T9', done: true },
    { id: 'a', at: '오전 10시 20분', name: '은하공항에 닿기', note: '3번 문으로 나와요', go: '버스로 40분', now: true },
    { id: 'b', at: '오전 11시 30분', name: '짐 맡기기', note: '은하 바다 호텔 · 오후 3시부터 들어갈 수 있어요', go: '걸어서 10분' },
    { id: 'c', at: '오후 12시', name: '점심', note: '파도 식당 · 2명 예약', go: '택시로 35분', bad: '다음 일까지 15분이 모자라요' },
    { id: 'd', at: '오후 1시 20분', name: '등대 배 타기', note: '은하 항구 · 표 2장' },
  ],
  '16': [{ id: 'e', at: '오전 10시', name: '바다 박물관', note: '표를 미리 샀어요', go: '걸어서 8분' }, { id: 'f', at: '오후 1시', name: '시장 구경', note: '표 없이 볼 수 있어요' }, { id: 'g', at: '오후 1시 30분', name: '배 만들기 체험', note: '은하 공방 · 2명 예약 · 가게가 오후 3시에서 바꿨어요', clash: '시장 구경과 시각이 겹쳐요' }],
  '17': [],
};

/** 다음 일까지 가는 시간을 사이에 쓴다. 모자라면 몇 분인지 쓴다. */
export function TripItinerary({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [day, setDay] = useState('15');
  const [fixed, setFixed] = useState(false);
  const [say, setSay] = useState('');
  const rows = TRIP[day].map((s) => (fixed && s.id === 'c' ? { ...s, at: '오전 11시 45분', bad: undefined, was: '오후 12시' } : fixed && s.id === 'b' ? { ...s, at: '오전 11시 10분', was: '오전 11시 30분' } : s));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="여행 일정" title="은하 여행" />, error: <LoadError what="일정을" heading="은하 여행" retry={demo.back} />, offline: null }}>
      <div className="wc ai">
        <AiHead title="은하 여행" sub="시각은 은하의 시각이에요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷 없이 보고 있어요" text="오늘 오전 8시에 받아 둔 일정이에요. 그 뒤에 바뀐 것은 이어지면 보여요." />}
        <div className="ai-ways" role="group" aria-label="날짜">{[['15', '금'], ['16', '토'], ['17', '일']].map(([d, w]) => <button key={d} className="ai-chip" aria-pressed={day === d} onClick={() => { setDay(d); setSay(`1월 ${d}일, 일정 ${TRIP[d].length}개`); }}>1월 {d}일 {w}</button>)}</div>
        {rows.length === 0 ? <div className="ai-box"><p>아직 정한 것이 없어요. 집에 가는 비행기는 오후 6시예요.</p><button className="wc-btn is-outline" onClick={() => setSay('할 일을 더하는 화면을 열어요. (예시)')}><Icon name="add" size={18} />할 일 더하기</button></div>
          : <ol className="ai-steps tw-trip">{rows.map((s, i) => <li key={s.id} data-state={s.now ? 'now' : s.done ? 'done' : undefined} aria-current={s.now ? 'step' : undefined}><i aria-hidden="true">{s.done ? <Icon name="check" size={16} /> : i + 1}</i><div className="tw-stack"><small>{s.at}{s.now && ' · 지금'}{s.done && ' · 끝남'}{s.was && ` · ${s.was}에서 바꿈`}</small><b>{s.name}</b><small>{s.note}</small>{s.go && <small className="tw-go"><Icon name="arrow_downward" size={16} />다음까지 {s.go}</small>}{s.clash && <Mark state="warn" icon="warning">{s.clash}</Mark>}{s.bad && <div className="ai-box"><Mark state="bad" icon="warning">{s.bad}</Mark><button className="wc-btn is-outline" onClick={() => { setFixed(true); setSay('짐 맡기기와 점심을 앞당겼어요. 이제 시간이 맞아요.'); }}>짐 맡기기와 점심을 앞당기기</button></div>}</div></li>)}</ol>}
        {fixed && day === '15' && <div className="ai-undo"><span className="ai-grow">짐 맡기기를 오전 11시 10분, 점심을 오전 11시 45분으로 옮겼어요.</span><button className="wc-btn is-text" onClick={() => { setFixed(false); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 예약 내용 ── */

/** 취소하기 전에 돌려받을 돈과 때를 먼저 보인다. */
export function BookingDetail({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s !== 'offline' && s !== 'normal') setStep(''); setSay(''); });
  const [step, setStep] = useState<'' | 'ask' | 'gone'>('');
  const [late, setLate] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const open = useRef<HTMLButtonElement>(null);
  const [none, off, wait] = [demo.is('norefund'), demo.is('offline'), demo.is('waiting')];
  const back = none ? 0 : late ? 92000 : 184000;
  const at = none ? 2 : late ? 1 : 0;
  const copy = async () => setSay((await copyText('K7Q2')) ? '예약 번호를 복사했어요.' : '복사하지 못했어요. 번호 K7Q2를 직접 골라 복사해 주세요.');
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="예약" shape="text" title="예약" />, error: <LoadError what="예약을" heading="예약" retry={demo.back} />, failed: null, offline: null }} more={{ waiting: '답 기다림', norefund: '돌려받지 못함', changed: '숙소가 바꿈' }}>
      <div className="wc ai">
        {demo.is('failed') && <Notice title="취소하지 못했어요" text="예약은 그대로 있어요. 다시 해 보거나 숙소에 전화해 주세요." action="다시 취소" onAction={() => { demo.back(); setStep('ask'); }} />}
        {demo.is('offline') && <Notice kind="offline" title="받아 둔 예약을 보여요" text="바꾸거나 취소하려면 인터넷이 있어야 해요." />}
        {wait && <Notice kind="info" title="숙소의 답을 기다리고 있어요" text="내일 오전 10시까지 답이 와요. 그때까지 돈은 나가지 않고, 답이 없으면 저절로 취소돼요." />}
        {demo.is('changed') && <Notice kind="info" title="숙소가 들어가는 때를 바꿨어요" text="오후 3시에서 오후 5시로 바뀌었어요. 마음에 들지 않으면 모두 돌려받고 취소할 수 있어요." action="알겠어요" onAction={() => { demo.back(); setSay('바뀐 때로 그대로 두었어요.'); }} />}
        <article className="ai-answer">
          <div className="tw-top"><div className="ai-grow"><h3 ref={title} tabIndex={-1}>{step === 'gone' ? '예약을 취소했어요' : '은하 바다 호텔'}</h3><small>{step === 'gone' && '은하 바다 호텔 · '}침대 두 개 방 · 어른 2명</small></div><Mark state={step === 'gone' || wait ? undefined : 'ok'} icon={step === 'gone' ? 'close' : wait ? 'schedule' : 'check'}>{step === 'gone' ? '취소됨' : wait ? '답을 기다림' : '예약됨'}</Mark></div>
          <dl className="ai-facts"><dt>예약 번호</dt><dd><button className="wc-btn is-text tw-code" aria-label="예약 번호 K 7 Q 2 복사" onClick={copy}>K7Q2<Icon name="content_copy" size={18} /></button></dd><dt>들어가는 때</dt><dd>1월 15일 금요일 오후 {demo.is('changed') ? 5 : 3}시부터</dd><dt>나오는 때</dt><dd>1월 17일 일요일 오전 11시까지</dd><dt>{wait ? '낼 돈' : '낸 돈'}</dt><dd>184,000원</dd><dt>숙소 전화</dt><dd>02-000-0000 (예시)</dd>{step === 'gone' && <><dt>돌려받을 돈</dt><dd><b>{wait ? '낸 돈이 없어요' : won(back)}</b>{!wait && back > 0 && ' · 3~5일 뒤 쓴 카드로'}</dd></>}</dl>
          {step !== 'gone' && !wait && <div><h4>취소 조건</h4><ul className="tw-rules"><li data-now={at === 0 || undefined}>1월 13일 오후 6시까지 · 모두 돌려받아요{at === 0 && ' (지금)'}</li><li data-now={at === 1 || undefined}>1월 14일 오후 6시까지 · 절반을 돌려받아요{at === 1 && ' (지금)'}</li><li data-now={at === 2 || undefined}>그 뒤 · 돌려받지 못해요{at === 2 && ' (지금)'}</li></ul>{none && <p><b>지금 취소하면 0원을 돌려받아요</b><small>날짜 바꾸기는 숙소에 물어볼 수 있어요.</small></p>}</div>}
          {step === 'ask' ? <div className="ai-box" role="group" aria-label="예약 취소 확인"><p>{wait ? <><b>아직 돈을 내지 않았어요</b><small>취소해도 빠지는 돈이 없어요.</small></> : none ? <><b>지금 취소하면 한 푼도 돌려받지 못해요</b><small>빠지는 돈 184,000원</small></> : <><b>지금 취소하면 {josa(won(back), '을/를')} 돌려받아요</b><small>빠지는 돈 {won(184000 - back)} · 3~5일 뒤에 들어와요</small></>}</p>{off && <p id={`${id}o`}>인터넷이 끊겨서 지금은 취소할 수 없어요.</p>}<div className="wc-row"><button ref={keep} className="wc-btn is-outline" onClick={() => { setStep(''); setTimeout(() => open.current?.focus()); }}>그대로 두기</button><button className="wc-btn is-outline sv-danger" aria-disabled={off || undefined} aria-describedby={off ? `${id}o` : undefined} onClick={() => { if (off) return; setStep('gone'); setTimeout(() => title.current?.focus()); }}>예약 취소하기</button></div></div>
            : step === '' && <div className="wc-row"><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => setSay('날짜를 바꾸는 화면을 열어요. (예시)')}>날짜 바꾸기</button><button className="wc-btn is-outline" onClick={() => setSay('숙소에 전화를 걸어요. (예시)')}>숙소에 전화</button><button ref={open} className="wc-btn is-text" disabled={demo.is('offline')} onClick={() => { setStep('ask'); setTimeout(() => keep.current?.focus()); }}>예약 취소</button></div>}
        </article>
        {!thumb && step !== 'gone' && !none && !wait && <label className="wc-row st-switch"><input type="checkbox" checked={late} onChange={(e) => setLate(e.target.checked)} />하루 전이라고 치고 보기 (예시)</label>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 챙길 것 ── */

type Thing = { id: string; name: string; group: string; must?: boolean; who?: string };
const THINGS: Thing[] = [
  { id: 'p1', name: '신분증', group: '꼭 필요한 것', must: true }, { id: 'p2', name: '먹는 약', group: '꼭 필요한 것', must: true },
  { id: 'p3', name: '겉옷', group: '옷' }, { id: 'p4', name: '양말 3켤레', group: '옷' }, { id: 'p5', name: '칫솔', group: '씻는 것', who: '박바다' },
];

/** 꼭 필요한 것은 따로 센다. 추천은 눌러야 들어온다. */
export function PackingList({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [things, setThings] = useState(THINGS);
  const [done, setDone] = useState<string[]>(['p3']);
  const [tip, setTip] = useState(true);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const left = things.filter((t) => !done.includes(t.id));
  const must = left.filter((t) => t.must).length;
  const add = (name: string) => { setThings([...things, { id: `n${things.length}`, name, group: '더한 것' }]); setSay(`${josa(name, '을/를')} 더했어요.`); };
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message icon="luggage" title="아직 적은 것이 없어요" text="지난 여행에서 쓴 목록을 가져올 수 있어요." action="지난 목록 가져오기" onAction={demo.back} />, offline: null }}>
      <div className="wc ai">
        <AiHead title="챙길 것" sub={left.length ? `${left.length}개 남았어요` : '모두 챙겼어요'}>{must > 0 ? <Mark state="warn" icon="warning">{`꼭 필요한 것 ${must}개`}</Mark> : <Mark state="ok" icon="check">꼭 필요한 것은 다 챙김</Mark>}</AiHead>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="표시한 것은 기기에 적어 두고, 이어지면 함께 가는 사람에게 보내요." />}
        {[...new Set(things.map((t) => t.group))].map((g, n) => <div key={g}><h4 id={`${id}g${n}`}>{g}</h4><ul className="tw-checks" aria-labelledby={`${id}g${n}`}>{things.filter((t) => t.group === g).map((t) => <li key={t.id}><label><input type="checkbox" checked={done.includes(t.id)} onChange={(e) => { const next = e.target.checked ? [...done, t.id] : done.filter((x) => x !== t.id); setDone(next); setSay(`${things.length - next.length}개 남았어요.`); }} /><span className="ai-grow">{t.name}{t.must && <span className="wc-visually-hidden">, 꼭 필요함</span>}{t.who && <small>{t.who} 님이 챙겨요</small>}</span></label></li>)}</ul></div>)}
        {tip && !thumb && <div className="ai-box"><p><b>우산도 챙길까요?</b><small>1월 16일 은하에 비가 온대요.</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { add('우산'); setTip(false); }}>우산 더하기</button><button className="wc-btn is-text" onClick={() => { setTip(false); setSay('추천을 닫았어요.'); }}>괜찮아요</button></div></div>}
        <form className="ai-field" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { add(text.trim()); setText(''); } }}><label htmlFor={`${id}n`}>더 챙길 것</label><div className="tw-add"><input id={`${id}n`} className="wc-input" value={text} maxLength={30} placeholder="예: 충전기" onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-tonal">더하기</button></div></form>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

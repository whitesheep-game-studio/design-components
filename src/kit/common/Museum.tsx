import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { useTick } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';
import './daily.css';
import './living.css';
import './outing.css';

/*
 * WSDS 1.25.0 박물관·전시 8종.
 * 전시, 작품, 방은 지어낸 예시다. 소리를 내거나 자리를 읽지 않는다. 찍어도 되는지, 문 여는 때, 붐비는 기록은 앱이 넘긴다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const mins = (n: number) => (n < 60 ? `${n}분` : `${Math.floor(n / 60)}시간${n % 60 ? ` ${n % 60}분` : ''}`);
const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/** 지어낸 항아리 그림. */
const Jar = ({ label }: { label?: string }) => (
  <svg viewBox="0 0 200 200" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}><path data-jar d="M78 24H122V40C122 48 164 62 164 102C164 146 136 176 122 180H78C64 176 36 146 36 102C36 62 78 48 78 40Z" /><path data-line d="M42 82C70 92 130 92 158 82M39 122C70 134 130 134 161 122" /><path data-line d="M100 100C86 92 78 100 84 110C90 118 110 118 116 110C122 100 114 92 100 100ZM116 106L132 98V116ZM92 104h.5" /><path data-crack d="M146 60L138 72L146 80L136 92" /></svg>
);

/* ── 전시 찾기 ── */

export type Show = { id: string; name: string; about: string; until: string; price: number; time: number; helps: string[]; left?: number; soon?: string; full?: boolean };
const SHOWS: Show[] = [
  { id: 'a', name: '물고기를 그린 그릇', about: '600년 전 사람들이 쓰던 그릇 80점', until: '12월 27일 일요일까지', price: 0, time: 50, helps: ['음성 해설', '계단 없음', '쉬운 글'], left: 2 },
  { id: 'b', name: '빛으로 만든 방', about: '어두운 방에서 빛이 움직이는 작품 6점', until: '3월 14일 일요일까지', price: 8000, time: 40, helps: ['계단 없음'] },
  { id: 'c', name: '손으로 쓴 편지', about: '바다 건너 가족에게 보낸 편지 120통', until: '2월 28일 일요일까지', price: 5000, time: 70, helps: ['수어 해설', '음성 해설'] },
];
const NEEDS = ['무료', '수어 해설', '음성 해설', '쉬운 글', '계단 없음'];

/** 오늘 여는지와 마지막 들어가는 때를 먼저 쓴다. 수어와 음성 해설로 거를 수 있다. */
export function ExhibitFinder({ thumb = false, shows = SHOWS }: P & { shows?: Show[] } = {}) {
  const [need, setNeed] = useState<string[]>([]);
  const [bell, setBell] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setNeed(s === 'filtered' ? ['음성 해설'] : s === 'nomatch' ? ['수어 해설', '무료'] : []); setBell([]); setSay(''); });
  const closed = demo.is('closed'), list = shows.filter((x) => need.every((n) => (n === '무료' ? x.price === 0 : x.helps.includes(n))));
  return (
    <States demo={demo} thumb={thumb} more={{ filtered: '거름', nomatch: '맞는 전시 없음', closed: '오늘 쉼', full: '표가 다 나감', soon: '곧 엶' }} show={{ loading: <Loading what="전시" title="한빛박물관" />, empty: <Message heading="한빛박물관" icon="museum" title="지금 열린 전시가 없어요" text="새 전시는 1월 9일 토요일에 열어요. 늘 있는 방은 볼 수 있어요." />, offline: null, error: <LoadError what="전시를" heading="한빛박물관" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">한빛박물관</p><h3>{closed ? '오늘은 쉬어요' : '오늘 오후 5시 30분까지 열어요'}</h3><p className="wc-muted">{closed ? '내일 오전 9시 30분에 열어요' : '오후 5시까지 들어가야 해요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아침에 받은 목록이에요. 가기 전에 여는지 전화로 물어보세요." />}
        {!thumb && <fieldset className="fa-set"><legend>필요한 것</legend><div className="ai-ways">{NEEDS.map((n) => <button key={n} className="ai-chip" aria-pressed={need.includes(n)} onClick={() => setNeed(flip(need, n))}>{n}</button>)}</div></fieldset>}
        {list.length ? <ul className="ou-shows">{list.slice(0, thumb ? 2 : undefined).map((x, i) => { const full = demo.is('full') && x.id === 'b', soon = demo.is('soon') && x.id === 'c'; return <li key={x.id}><div className="tw-top"><h4 className="ai-grow">{x.name}</h4>{full ? <Mark state="bad" icon="block">오늘 표가 없어요</Mark> : soon ? <Mark icon="schedule">1월 9일에 열어요</Mark> : x.left && <Mark state="warn" icon="schedule">{`${x.left}일 남았어요`}</Mark>}</div><p>{x.about}</p><p className="wc-muted">{x.until} · {x.price ? won(x.price) : '무료'} · {x.time}분쯤{x.helps.length > 0 && ` · ${x.helps.join(', ')}`}</p>
          {!thumb && <div className="wc-row"><button className={`wc-btn ${i ? 'is-outline' : 'is-filled'}`} aria-label={`${x.name} 자세히 보기`} onClick={() => setSay(`‘${x.name}’를 열어요. (예시)`)}>자세히 보기</button>{(full || soon) && <button className="wc-btn is-text" aria-pressed={bell.includes(x.id)} aria-label={`${x.name} ${full ? '표가 나면' : '열리면'} 알림`} onClick={() => { setBell(flip(bell, x.id)); setSay(bell.includes(x.id) ? '알림을 껐어요.' : '때가 되면 알려 드려요. (예시)'); }}>{bell.includes(x.id) ? '알림 켬' : full ? '표가 나면 알림' : '열리면 알림'}</button>}</div>}</li>; })}</ul>
          : <div className="ai-box" role="status"><h4>{need.join(', ')}이 다 되는 전시가 없어요</h4><p>수어 해설은 이틀 전에 전화하면 따로 부를 수 있어요.</p><button className="wc-btn is-outline tw-start" onClick={() => setNeed([])}>거른 것 풀기</button></div>}
        <Say thumb={thumb}>{say || (need.length && list.length ? `전시 ${list.length}개가 맞아요` : '')}</Say>
      </div>
    </States>
  );
}

/* ── 관람 길 고르기 ── */

type Stop = { id: string; name: string; at: string; min: number; rest?: boolean };
type Route = { id: string; name: string; walk: number; stops: Stop[] };
const S1: Stop = { id: 'jar', name: '물고기 항아리', at: '1층 2실', min: 8 }, S2: Stop = { id: 'crown', name: '금으로 만든 관', at: '1층 3실', min: 7 }, S3: Stop = { id: 'sit', name: '창가 의자에서 쉬기', at: '2층 복도, 화장실 옆', min: 10, rest: true }, S4: Stop = { id: 'letter', name: '바다를 건넌 편지', at: '2층 5실', min: 12 }, S5: Stop = { id: 'map', name: '별을 그린 돌', at: '2층 6실', min: 10 }, S6: Stop = { id: 'robe', name: '꽃을 수놓은 옷', at: '3층 8실', min: 10 };
const ROUTES: Route[] = [{ id: 'short', name: '꼭 볼 것만', walk: 8, stops: [S1, S2, S4] }, { id: 'mid', name: '쉬면서 천천히', walk: 13, stops: [S1, S2, S3, S4, S5] }, { id: 'long', name: '세 층 모두', walk: 25, stops: [S1, S2, S4, S3, S5, S6] }];

/** 있을 수 있는 때를 먼저 묻고 보는 때와 걷는 때를 함께 센다. 쉬는 자리를 길에 넣는다. 다 못 봐도 나무라지 않는다. */
export function VisitRoute({ thumb = false }: P = {}) {
  const [have, setHave] = useState(60);
  const [pick, setPick] = useState('short');
  const [step, setStep] = useState(-1);
  const [skip, setSkip] = useState<string[]>([]);
  const demo = useDemoState((s) => { const go = ['walking', 'skipped', 'shut', 'rest', 'offline'].includes(s); setHave(60); setPick(s === 'long' ? 'long' : go || s === 'end' ? 'mid' : 'short'); setSkip(s === 'skipped' ? ['crown'] : []); setStep(s === 'walking' || s === 'offline' ? 0 : s === 'skipped' || s === 'shut' ? 1 : s === 'rest' ? 2 : s === 'end' ? 9 : -1); setSay(''); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const total = (r: Route) => r.walk + r.stops.reduce((n, s) => n + s.min, 0);
  const r = ROUTES.find((x) => x.id === pick)!, stops = r.stops.filter((s) => !skip.includes(s.id) && !(demo.is('shut') && s.id === 'crown')), now = stops[step], end = step >= stops.length, over = total(r) - have;
  const next = (s?: string) => { if (s) { setSkip([...skip, s]); setSay(`${stops[step].name}, 건너뛰었어요.`); } else { setStep(step + 1); setSay(''); } see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ long: '시간을 넘김', walking: '보는 중', skipped: '건너뜀', shut: '닫힌 방', rest: '쉬는 중', end: '다 돎' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step < 0 ? '얼마나 있을 수 있나요?' : end ? '길이 끝났어요' : now.name}</h3><p className="wc-muted">{step < 0 ? '걷는 때와 쉬는 때까지 넣어 셌어요' : end ? '더 보고 싶은 방은 오후 5시 30분까지 볼 수 있어요' : `${now.at} · ${now.min}분쯤 · 이다음에 ${stops.length - step - 1}곳`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 길은 받아 뒀어요." />}
        {demo.is('shut') && <Notice kind="info" title="3실이 오늘 닫혔어요" text="‘금으로 만든 관’을 빼고 길을 다시 이었어요." />}
        {step < 0 ? <><div className="ai-ways" role="group" aria-label="있을 수 있는 때">{[30, 60, 90, 120].map((m) => <button key={m} className="ai-chip" aria-pressed={have === m} onClick={() => setHave(m)}>{mins(m)}</button>)}</div>
          <fieldset className="fa-set"><legend>길</legend><div className="sv-picks">{ROUTES.slice(0, thumb ? 2 : undefined).map((x) => <Pick key={x.id} name={`${id}r`} on={pick === x.id} onPick={() => setPick(x.id)} title={x.name} note={`볼 것 ${x.stops.filter((s) => !s.rest).length}개${x.stops.some((s) => s.rest) ? ', 쉬는 자리 1곳' : ''} · 승강기로만 가요`} end={mins(total(x))} />)}</div></fieldset>
          {over > 0 && <p className="lv-line" data-warn="" role="status"><Icon name="schedule" size={20} />{over}분 모자라요. 가다가 건너뛰어도 돼요</p>}
          {!thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStep(0); see(title); }}>이 길로 보기</button>}</>
          : <><ol className="ou-line">{stops.map((s, i) => <li key={s.id} data-done={i < step || undefined} aria-current={i === step ? 'step' : undefined}><span className="tr-dot">{i < step ? <Icon name="check" size={16} /> : i + 1}</span><span className="ai-grow"><b>{s.name}</b><small>{s.at}{i === step && ', 지금'}</small></span>{s.rest && <Icon name="chair" size={20} />}</li>)}</ol>
            <div className="wc-row">{!end && <><button className="wc-btn is-filled" onClick={() => next()}>{step === stops.length - 1 ? '끝내기' : '다음으로'}</button>{!now.rest && step < stops.length - 1 && <button className="wc-btn is-outline" onClick={() => next(now.id)}>건너뛰기</button>}</>}<button className="wc-btn is-text" onClick={() => { setStep(-1); setSkip([]); demo.back(); see(title); }}>다른 길 고르기</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 전시실 지도 ── */

type Room = { id: string; name: string; way: string; stair: string; x: number; y: number; w: number; h: number; shut?: boolean; kind?: 'wc' | 'lift' };
const FLOORS: { name: string; rooms: Room[] }[] = [
  { name: '1층', rooms: [{ id: '1', name: '1실 처음 사람들', way: '정문에서 바로 왼쪽', stair: '정문에서 바로 왼쪽', x: 4, y: 4, w: 88, h: 70 }, { id: '2', name: '2실 그릇', way: '1실을 지나 오른쪽', stair: '1실을 지나 오른쪽', x: 96, y: 4, w: 88, h: 70 }, { id: '3', name: '3실 금과 은', way: '2실 맞은편', stair: '2실 맞은편', x: 188, y: 4, w: 108, h: 70, shut: true }, { id: 'w1', name: '화장실', way: '정문 오른쪽 복도 끝', stair: '정문 오른쪽 복도 끝', x: 226, y: 106, w: 70, h: 50, kind: 'wc' }, { id: 'l1', name: '승강기', way: '안내소 옆', stair: '안내소 옆', x: 150, y: 106, w: 72, h: 50, kind: 'lift' }] },
  { name: '2층', rooms: [{ id: '5', name: '5실 편지', way: '승강기로 2층, 내려서 왼쪽 두 번째', stair: '가운데 계단으로 2층, 바로 앞', x: 4, y: 4, w: 140, h: 70 }, { id: '6', name: '6실 별과 하늘', way: '승강기로 2층, 내려서 오른쪽', stair: '가운데 계단으로 2층, 오른쪽', x: 148, y: 4, w: 148, h: 70 }, { id: 'w2', name: '화장실', way: '승강기로 2층, 창가 의자 옆', stair: '가운데 계단으로 2층, 창가 의자 옆', x: 226, y: 106, w: 70, h: 50, kind: 'wc' }, { id: 'l2', name: '승강기', way: '승강기로 2층, 바로 여기', stair: '계단에서 오른쪽', x: 150, y: 106, w: 72, h: 50, kind: 'lift' }] },
];

/** 지도와 같은 것을 목록과 말로 준다. 계단 없는 길을 고를 수 있고 닫힌 방을 표시한다. */
export function GalleryMap({ thumb = false }: P = {}) {
  const [floor, setFloor] = useState(0);
  const [pick, setPick] = useState('2');
  const [lift, setLift] = useState(false);
  const [q, setQ] = useState('');
  const [here, setHere] = useState(true);
  const demo = useDemoState((s) => { setFloor(s === 'second' || s === 'lift' ? 1 : 0); setPick(s === 'second' || s === 'lift' ? '5' : s === 'shut' ? '3' : '2'); setLift(s === 'lift'); setQ(s === 'nomatch' ? '도서관' : ''); setHere(s !== 'lost'); });
  const id = useId();
  const f = FLOORS[floor], rooms = q.trim() ? FLOORS.flatMap((x) => x.rooms).filter((r) => r.name.includes(q.trim())) : f.rooms, sel = FLOORS.flatMap((x) => x.rooms).find((r) => r.id === pick);
  const go = (r: Room) => { setPick(r.id); setFloor(FLOORS.findIndex((x) => x.rooms.includes(r))); };
  const way = sel && (sel.shut ? '오늘은 닫혔어요. 다음에 여는 날은 안내소에서 알려 줘요' : lift ? sel.way : sel.stair);
  return (
    <States demo={demo} thumb={thumb} more={{ second: '다른 층', lift: '계단 없이', shut: '닫힌 방', lost: '지금 자리를 모름', nomatch: '없는 곳' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3>{sel ? sel.name : f.name}</h3><p role="status">{way}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="지도는 받아 뒀어요. 오늘 닫힌 방은 다를 수 있어요." />}
        {!here && <Notice kind="info" title="지금 어디인지 몰라요" text="가까운 방 번호를 목록에서 골라 보세요. 방 앞 기둥에 적혀 있어요." />}
        <div className="ai-ways" role="group" aria-label="층">{FLOORS.map((x, i) => <button key={x.name} className="ai-chip" aria-pressed={floor === i} onClick={() => { setFloor(i); setPick(x.rooms[0].id); }}>{x.name}</button>)}</div>
        <figure className="ou-plan" aria-hidden="true"><svg viewBox="0 0 300 160">{f.rooms.map((r) => <g key={r.id} data-on={r.id === pick || undefined} data-shut={r.shut || undefined} data-kind={r.kind}><rect x={r.x} y={r.y} width={r.w} height={r.h} rx="6" /><text x={r.x + r.w / 2} y={r.y + r.h / 2 + 5} textAnchor="middle">{r.kind ? r.name : `${r.id}실`}</text>{r.shut && <text data-small="" x={r.x + r.w / 2} y={r.y + r.h / 2 + 21} textAnchor="middle">닫힘</text>}</g>)}{here && floor === 0 && <><circle cx="60" cy="130" r="7" /><text x="73" y="135">지금 여기</text></>}</svg></figure>
        {!thumb && <><label className="tr-switch"><input type="checkbox" role="switch" checked={lift} onChange={(e) => setLift(e.target.checked)} /><span>계단 없는 길만 보기</span></label>
          <div className="ai-field"><label htmlFor={`${id}q`}>방이나 화장실 찾기</label><input id={`${id}q`} type="search" className="wc-input" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          {rooms.length ? <ul className="ai-list">{rooms.map((r) => <li key={r.id}><button className="wc-btn is-text lv-row ou-room" aria-pressed={pick === r.id} onClick={() => go(r)}><Icon name={r.kind === 'wc' ? 'wc' : r.kind === 'lift' ? 'elevator' : 'meeting_room'} size={20} /><span className="ai-grow">{q.trim() && `${FLOORS.find((x) => x.rooms.includes(r))!.name} `}{r.name}</span>{r.shut && <Mark state="bad" icon="block">닫힘</Mark>}{pick === r.id && <Icon name="check" size={20} />}</button></li>)}</ul> : <p role="status">‘{q}’에 맞는 곳이 이 건물에 없어요. 안내소에 물어보세요.</p>}</>}
      </div>
    </States>
  );
}

/* ── 작품 설명 ── */

/** 무엇인지 한 줄로 먼저 쓴다. 쉬운 글과 자세한 글을 고르고, 모르는 것은 모른다고 쓴다. */
export function ExhibitLabel({ thumb = false }: P = {}) {
  const [deep, setDeep] = useState(false);
  const [big, setBig] = useState(false);
  const [kept, setKept] = useState(false);
  const demo = useDemoState((s) => { setDeep(s === 'deep'); setBig(false); setKept(s === 'kept'); });
  const text = useRef<HTMLDivElement>(null);
  const no = demo.is('nophoto'), away = demo.is('away');
  return (
    <States demo={demo} thumb={thumb} more={{ deep: '자세한 글', nophoto: '찍을 수 없음', away: '자리가 빔', kept: '담음' }} show={{ loading: <Loading what="작품 설명" shape="text" title="작품 설명" />, offline: null, error: <LoadError what="설명을" heading="작품 설명" retry={demo.back} /> }}>
      <article className="wc ai" data-big={big || undefined}>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="글은 받아 뒀어요. 다른 말로 바꾸는 것은 이어져야 해요." />}
        <div className="ou-label"><figure className="ou-art"><Jar label="배가 둥근 흰 항아리. 가운데에 푸른 물고기 한 마리가 그려져 있다" /></figure><div><p className="wc-muted">2실, 204번</p><h3>물고기 항아리</h3><p className="tr-big">물이나 간장을 담아 두던 큰 그릇이에요.</p></div></div>
        {away && <Notice kind="info" title="지금은 이 자리에 없어요" text="다른 박물관에 빌려줬어요. 3월 2일 화요일에 돌아와요. 자리에는 사진이 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="글">{([[false, '쉬운 글'], [true, '자세한 글']] as const).map(([v, n]) => <button key={n} className="ai-chip" aria-pressed={deep === v} onClick={() => { setDeep(v); see(text); }}>{n}</button>)}<button className="ai-chip" aria-pressed={big} onClick={() => setBig(!big)}>글자 크게</button></div>}
        <div ref={text} tabIndex={-1} className="ou-read">{deep ? <><p>백토로 빚어 두 부분을 이어 붙였다. 허리에 이은 자국이 남아 있다. 산화코발트로 물고기 한 마리를 그리고 유약을 입혀 구웠다. 오른쪽 어깨의 금은 땅속에 있는 동안 생긴 것으로 본다.</p></> : <><p>흙으로 빚고 푸른 물감으로 물고기를 그렸어요. 너무 커서 위와 아래를 따로 만들어 붙였어요.</p></>}</div>
        <p className="lv-line"><Icon name="visibility" size={20} />허리를 보세요. 붙인 자국이 살짝 튀어나와 있어요</p>
        <dl className="tr-kv"><div><dt>만든 때</dt><dd>1400년대로 봐요</dd></div><div><dt>만든 사람</dt><dd>모름</dd></div>{!thumb && <><div><dt>크기</dt><dd>높이 41cm, 가장 넓은 곳 36cm</dd></div>{deep && <div><dt>나온 곳</dt><dd>한빛강 가의 가마터</dd></div>}<div><dt>사진</dt><dd>{no ? <Mark state="bad" icon="no_photography">찍을 수 없어요</Mark> : <Mark state="ok" icon="photo_camera">찍어도 돼요</Mark>}<small className="ou-note">{no ? '빛에 약한 그림이라 눈으로만 봐 주세요' : '플래시, 삼각대, 셀카봉은 쓸 수 없어요'}</small></dd></div></>}</dl>
        {!thumb && <button className="wc-btn is-outline tw-start" aria-pressed={kept} onClick={() => setKept(!kept)}><Icon name={kept ? 'bookmark_added' : 'bookmark'} size={20} />{kept ? '담았어요' : '담아 두기'}</button>}
        <Say thumb={thumb}>{kept ? '관람 기록에 담았어요.' : ''}</Say>
      </article>
    </States>
  );
}

/* ── 오디오 안내 ── */

type Talk = { no: string; name: string; sec: number; text: string; seen: string };
const TALKS: Talk[] = [
  { no: '204', name: '물고기 항아리', sec: 160, text: '이 항아리는 물이나 간장을 담아 두던 그릇입니다. 물고기는 알을 많이 낳아서, 식구가 많아지기를 바라는 뜻으로 그렸다고 합니다. 허리를 보세요. 위와 아래를 따로 만들어 붙인 자국이 보입니다.', seen: '배가 둥글고 입이 좁은 흰 항아리입니다. 어른이 두 팔로 안을 만한 크기입니다. 가운데에 푸른색 물고기 한 마리가 오른쪽을 보고 있습니다.' },
  { no: '205', name: '금으로 만든 관', sec: 135, text: '얇은 금판을 오려 나뭇가지 모양으로 세웠습니다. 걸을 때마다 달린 잎이 흔들려 소리가 났을 것입니다.', seen: '머리띠 위에 나뭇가지 모양 기둥 세 개가 서 있습니다. 기둥마다 동전만 한 금 잎이 매달려 있습니다.' },
];
const mmss = (n: number) => `${Math.floor(n / 60)}분 ${n % 60}초`;

/** 번호를 직접 치고, 들은 말을 모두 글로도 준다. 이어폰이 없으면 소리를 내기 전에 묻는다. 다음 것을 저절로 틀지 않는다. */
export function AudioGuide({ thumb = false, talks = TALKS }: P & { talks?: Talk[] } = {}) {
  const [no, setNo] = useState('204');
  const [on, setOn] = useState<Talk | null>(talks[0]);
  const [play, setPlay] = useState(false);
  const [sec, setSec] = useState(thumb ? 80 : 0);
  const [fast, setFast] = useState(1);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);
  const [bad, setBad] = useState('');
  const [ask, setAsk] = useState(false);
  const demo = useDemoState((s) => { setNo(s === 'wrong' ? '999' : '204'); setBad(s === 'wrong' ? '999번은 없어요. 작품 옆 작은 숫자를 봐 주세요' : ''); setOn(talks[0]); setPlay(s === 'playing' || s === 'text'); setSec(s === 'ended' ? talks[0].sec : ['playing', 'paused', 'text', 'offline'].includes(s) ? 80 : 0); setOpen(s === 'text'); setSeen(s === 'seen'); setAsk(false); });
  const box = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const loud = demo.is('loud');
  useTick(play && !thumb, 1000 / fast, () => { if (!on) return; if (sec + 1 >= on.sec) { setSec(on.sec); setPlay(false); } else setSec(sec + 1); });
  const find = () => { const t = talks.find((x) => x.no === no.trim()); if (!t) { setBad(no.trim() ? `${no}번은 없어요. 작품 옆 작은 숫자를 봐 주세요` : '번호를 써 주세요'); box.current?.focus(); return; } setBad(''); setOn(t); setSec(0); setPlay(false); see(title); };
  const toggle = () => { if (!play && loud) { setAsk(true); return; } if (on && sec >= on.sec) setSec(0); setPlay(!play); };
  const next = on && talks[talks.indexOf(on) + 1];
  return (
    <States demo={demo} thumb={thumb} more={{ playing: '듣는 중', paused: '멈춤', ended: '끝남', wrong: '없는 번호', seen: '화면해설', text: '글로 보기', loud: '이어폰 없음' }} show={{ loading: <Loading what="설명" title="오디오 안내" />, offline: null }}>
      <div className="wc ai">
        {!thumb && <form className="wc-row tr-add" onSubmit={(e) => { e.preventDefault(); find(); }}><div className="ai-field ai-grow"><label htmlFor={`${id}n`}>작품 번호</label><input ref={box} id={`${id}n`} className="wc-input lv-digits" inputMode="numeric" maxLength={4} value={no} aria-invalid={!!bad || undefined} aria-describedby={bad ? `${id}e` : undefined} onChange={(e) => { setNo(e.target.value.replace(/\D/g, '')); setBad(''); }} /></div><button className="wc-btn is-outline">찾기</button></form>}
        {bad && <small id={`${id}e`} className="cr-warn" role="alert">{bad}</small>}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이 층의 설명 14개는 받아 뒀어요." />}
        {on && <><div><h3 ref={title} tabIndex={-1}>{on.name}</h3><p className="wc-muted">{on.no}번{seen ? ' · 보이는 것을 말로 풀어 줘요' : ''}</p></div>
          <div className="ou-player"><button className="ou-play" aria-label={play ? '멈추기' : sec >= on.sec ? '처음부터 듣기' : '듣기'} onClick={toggle}><Icon name={play ? 'pause' : sec >= on.sec ? 'replay' : 'play_arrow'} size={36} /></button><div className="ai-grow"><input type="range" aria-label="듣는 자리" min={0} max={on.sec} value={sec} aria-valuetext={`${mmss(sec)}, 전체 ${mmss(on.sec)}`} onChange={(e) => setSec(Number(e.target.value))} /><p className="wc-muted"><span>{mmss(sec)}</span><span>{mmss(on.sec)}</span></p></div></div>
          {ask && <div className="ai-box" role="alert"><h4>이어폰이 없어요</h4><p>옆 사람에게도 들려요. 글로 볼까요?</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setAsk(false); setOpen(true); }}>글로 보기</button><button className="wc-btn is-outline" onClick={() => { setAsk(false); setPlay(true); }}>작게 틀기</button></div></div>}
          {!thumb && <><div className="ai-ways"><button className="ai-chip" onClick={() => setSec(Math.max(0, sec - 15))}>15초 뒤로</button><button className="ai-chip" aria-label={`빠르기 ${fast}배, 누르면 바뀌어요`} onClick={() => setFast(fast === 1 ? 1.5 : fast === 1.5 ? 0.75 : 1)}>빠르기 {fast}배</button><button className="ai-chip" aria-pressed={seen} onClick={() => { setSeen(!seen); setSec(0); setPlay(false); }}>화면해설</button><button className="ai-chip" aria-expanded={open} aria-controls={`${id}t`} onClick={() => setOpen(!open)}>글로 보기</button></div>
            <p id={`${id}t`} hidden={!open} className="ai-text">{seen ? on.seen : on.text}</p>
            {next && <p className="wc-row"><span className="ai-grow">이다음은 {next.no}번 {next.name}이에요</span><button className="wc-btn is-text" aria-label={`${next.no}번 ${next.name} 고르기`} onClick={() => { setNo(next.no); setOn(next); setSec(0); setPlay(false); see(title); }}>고르기</button></p>}</>}</>}
        <Say thumb={thumb}>{on && sec >= on.sec ? '설명이 끝났어요. 다음 것은 직접 골라 주세요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 작품 크게 보기 ── */

const SPOTS = [{ id: 'fish', name: '물고기', text: '비늘을 점으로 찍었어요. 붓을 세 번 댔어요', x: 104, y: 105, z: 3 }, { id: 'seam', name: '붙인 자국', text: '위와 아래를 이은 곳이에요. 손으로 문지른 자국이 있어요', x: 60, y: 126, z: 3 }, { id: 'crack', name: '가는 금', text: '땅속에 있을 때 생긴 것으로 봐요. 고치지 않고 그대로 뒀어요', x: 142, y: 76, z: 4 }];

/** 손가락으로도 버튼으로도 크게 한다. 볼 곳을 목록으로 주고 실제로 몇 cm인지 쓴다. */
export function ArtworkZoom({ thumb = false }: P = {}) {
  const [view, setView] = useState({ x: 100, y: 100, z: 1 });
  const [spot, setSpot] = useState('');
  const demo = useDemoState((s) => { const p = s === 'spot' ? SPOTS[0] : null; setSpot(p ? 'fish' : ''); setView(p ? { x: p.x, y: p.y, z: p.z } : { x: 100, y: 100, z: s === 'max' ? 5 : 1 }); });
  const half = 100 / view.z, lim = (v: number) => Math.min(200 - half, Math.max(half, v)), cx = lim(view.x), cy = lim(view.y), cur = SPOTS.find((s) => s.id === spot);
  const zoom = (d: number) => { setView({ x: cx, y: cy, z: Math.min(5, Math.max(1, view.z + d)) }); };
  const move = (dx: number, dy: number) => { const step = half / 2; setView({ ...view, x: lim(cx + dx * step), y: lim(cy + dy * step) }); };
  const drag = useRef<{ x: number; y: number } | null>(null);
  const none = demo.is('noimage'), cm = Math.round((50 / view.z) * 10) / 10;
  return (
    <States demo={demo} thumb={thumb} more={{ spot: '볼 곳을 고름', max: '가장 크게', blurry: '흐린 그림', noimage: '그림 없음' }} show={{ loading: <Loading what="그림" shape="media" title="물고기 항아리" />, offline: null }}>
      <div className="wc ai">
        <h3>물고기 항아리</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 작은 그림이라 크게 하면 흐려요." />}
        {none ? <Message icon="image" title="이 작품은 그림을 보여 줄 수 없어요" text="아래 글로 볼 곳을 알려 드려요." /> : <>
          <div className="ou-zoom" role="group" aria-label={`그림, ${view.z}배. 화살표로 옮기고 더하기와 빼기로 크기를 바꿔요`} tabIndex={thumb ? undefined : 0} onKeyDown={(e) => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); move(m[0], m[1]); } else if (e.key === '+' || e.key === '=') zoom(1); else if (e.key === '-') zoom(-1); }}
            onPointerDown={(e) => { if (view.z > 1) { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); } }} onPointerMove={(e) => { if (!drag.current) return; const k = (2 * half) / e.currentTarget.clientHeight; setView({ ...view, x: lim(cx - (e.clientX - drag.current.x) * k), y: lim(cy - (e.clientY - drag.current.y) * k) }); drag.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} data-big={view.z > 1 || undefined}>
            <div style={{ transform: `scale(${view.z}) translate(${(100 - cx) / 2}%, ${(100 - cy) / 2}%)` }} data-blur={demo.is('blurry') || undefined}><Jar label="배가 둥근 흰 항아리. 가운데에 푸른 물고기 한 마리가 그려져 있다" /></div>
            {!thumb && <span className="ou-scale" aria-hidden="true">화면 너비가 실제 {cm}cm</span>}</div>
          {demo.is('blurry') && <p className="lv-line"><Icon name="info" size={20} />아직 흐린 그림이에요. 받는 중이라 조금 뒤 또렷해져요</p>}
          {!thumb && <div className="wc-row"><button className="wc-btn is-outline" disabled={view.z <= 1} onClick={() => zoom(-1)}><Icon name="zoom_out" size={20} />작게</button><button className="wc-btn is-outline" disabled={view.z >= 5} onClick={() => zoom(1)}><Icon name="zoom_in" size={20} />크게</button><button className="wc-btn is-text" disabled={view.z === 1} onClick={() => { setView({ x: 100, y: 100, z: 1 }); setSpot(''); }}>처음으로</button></div>}</>}
        <div><h4>볼 곳</h4><ul className="ai-list">{SPOTS.slice(0, thumb ? 1 : undefined).map((s) => <li key={s.id}>{none || thumb ? <span className="ai-grow"><b>{s.name}</b><small>{s.text}</small></span> : <button className="wc-btn is-text lv-row ou-room" aria-pressed={spot === s.id} onClick={() => { setSpot(s.id); setView({ x: s.x, y: s.y, z: s.z }); }}><span className="ai-grow"><b>{s.name}</b><small>{s.text}</small></span>{spot === s.id && <Icon name="check" size={20} />}</button>}</li>)}</ul></div>
        <Say thumb={thumb}>{!none && view.z > 1 ? `${cur ? `${cur.name}, ` : ''}${view.z}배로 보고 있어요. 화면 너비가 실제 ${cm}cm예요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 붐비는 때 ── */

const BUSY: [string, number][] = [['오전 10시', 25], ['오전 11시', 45], ['낮 12시', 60], ['오후 1시', 80], ['오후 2시', 95], ['오후 3시', 85], ['오후 4시', 30]];
const word = (n: number) => (n < 35 ? '한산해요' : n < 70 ? '보통이에요' : '붐벼요');

/** 덜 붐비는 때를 말로 먼저 쓴다. 지난 기록인지 지금 잰 것인지 가르고, 붐빔은 색만으로 나누지 않는다. */
export function CrowdTimes({ thumb = false }: P = {}) {
  const [day, setDay] = useState('토요일');
  const [pick, setPick] = useState('');
  const [set, setSet] = useState(false);
  const demo = useDemoState((s) => { setDay('토요일'); setPick(s === 'picked' ? '오후 4시' : ''); setSet(s === 'picked'); });
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const live = demo.is('live'), full = demo.is('full'), none = demo.is('nodata'), shut = day === '월요일';
  const rows = BUSY.map(([t, n]) => [t, day === '일요일' ? Math.min(100, n + 5) : n] as [string, number]);
  return (
    <States demo={demo} thumb={thumb} more={{ live: '지금 잰 것', full: '꽉 참', nodata: '기록 없음', picked: '정함' }} show={{ loading: <Loading what="붐비는 때" shape="chart" title="붐비는 때" />, offline: null, error: <LoadError what="기록을" heading="붐비는 때" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">한빛박물관, 물고기를 그린 그릇</p><h3 ref={title} tabIndex={-1}>{set ? `${day} ${pick}에 가기로 했어요` : full ? '지금은 더 들어갈 수 없어요' : live ? '지금은 붐벼요' : none ? '아직 기록이 모자라요' : shut ? '월요일은 쉬어요' : `${day}은 오전 10시와 오후 4시가 한산해요`}</h3><p className="wc-muted">{set ? '들어갈 자리를 잡은 것은 아니에요' : full ? '앞에 40명쯤 기다려요. 35분쯤 걸려요' : live ? '10분 전에 셌어요. 들어가는 데 20분쯤 기다려요' : none ? '연 지 사흘밖에 안 됐어요. 전화로 물어보세요' : shut ? '화요일 오전 9시 30분에 열어요' : '지난 네 주의 기록이에요. 그날은 다를 수 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="지난 기록만 보여요. 지금 얼마나 붐비는지는 몰라요." />}
        {!set && !none && <>{!thumb && <div className="ai-ways" role="group" aria-label="요일">{['토요일', '일요일', '월요일'].map((d) => <button key={d} className="ai-chip" aria-pressed={day === d} onClick={() => { setDay(d); setPick(''); }}>{d}</button>)}</div>}
          {!shut && <fieldset className="fa-set"><legend className="wc-visually-hidden">갈 때</legend><div className="ou-crowd">{rows.slice(0, thumb ? 4 : undefined).map(([t, n]) => { const now = (live || full) && t === '오후 2시'; return <label key={t} data-on={pick === t || undefined}><input type="radio" name={`${id}t`} checked={pick === t} onChange={() => setPick(t)} /><span>{t}{now && <b>지금</b>}</span><span className="lv-bar" aria-hidden="true"><i style={{ width: `${n}%` }} /></span><span data-busy={n >= 70 || undefined}>{word(n)}</span></label>; })}</div></fieldset>}
          {!thumb && !shut && <><p role="status">{pick ? `${pick}에는 ${(rows.find((r) => r[0] === pick)![1] ?? 0) < 35 ? '거의 기다리지 않아요' : rows.find((r) => r[0] === pick)![1] < 70 ? '5분쯤 기다려요' : '20분쯤 기다려요'}` : '때를 고르면 얼마나 기다리는지 알려 드려요'}</p><p className="lv-line"><Icon name="volume_off" size={20} />일요일 오전 9시 30분부터 1시간은 소리와 빛을 줄인 조용한 때예요</p><button className="wc-btn is-filled tw-start" disabled={!pick} onClick={() => { setSet(true); see(title); }}>이때 가기</button></>}</>}
        {!thumb && set && <button className="wc-btn is-outline tw-start" onClick={() => { setSet(false); demo.back(); see(title); }}>다시 고르기</button>}
      </div>
    </States>
  );
}

/* ── 관람 기록 ── */

type Kept = { id: string; name: string; at: string; photo: boolean };
const KEPT: Kept[] = [{ id: 'a', name: '물고기 항아리', at: '2실, 오후 2시 10분', photo: true }, { id: 'b', name: '금으로 만든 관', at: '3실, 오후 2시 25분', photo: false }, { id: 'c', name: '바다를 건넌 편지', at: '5실, 오후 3시', photo: true }];
const LIMIT = 100;

/** 본 차례로 보이고 느낌은 안 써도 된다. 나누기 전에 무엇이 보이는지 보여 준다. 본 수를 점수로 만들지 않는다. */
export function VisitKeepsake({ thumb = false }: P = {}) {
  const [list, setList] = useState(KEPT);
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('');
  const [gone, setGone] = useState<{ k: Kept; at: number } | null>(null);
  const [step, setStep] = useState<'list' | 'share' | 'shared'>('list');
  const [withText, setWithText] = useState(false);
  const demo = useDemoState((s) => { const t = s === 'saved' || s === 'sharing' || s === 'shared' || s === 'failed' ? '붙인 자국이 제일 기억에 남는다.' : ''; setList(KEPT); setSaved(t); setText(t); setGone(null); setStep(s === 'sharing' || s === 'failed' ? 'share' : s === 'shared' ? 'shared' : 'list'); setSay(''); setWithText(false); send.reset(); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const over = text.length - LIMIT;
  return (
    <States demo={demo} thumb={thumb} more={{ saved: '느낌을 씀', sharing: '나누기 전', shared: '나눔' }} show={{ empty: <Message heading="관람 기록" icon="bookmark" title="담은 작품이 없어요" text="작품 설명에서 담아 두면 여기에 모여요." />, failed: null, offline: null, error: <LoadError what="기록을" heading="관람 기록" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">한빛박물관, 12월 25일 금요일</p><h3 ref={title} tabIndex={-1}>{step === 'share' ? '이만큼 보여요' : step === 'shared' ? '바다에게 보냈어요' : '물고기를 그린 그릇'}</h3></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 기기에 남아요. 나누기는 이어지면 할 수 있어요." />}
        {step === 'list' ? <><ol className="ai-list">{list.slice(0, thumb ? 2 : undefined).map((k) => <li key={k.id}><span className="ou-thumb" aria-hidden="true">{k.photo && k.id === 'a' ? <Jar /> : <Icon name={k.photo ? 'image' : 'no_photography'} size={24} />}</span><span className="ai-grow"><b>{k.name}</b><small>{k.at}{!k.photo && ', 찍을 수 없는 작품'}</small></span>{!thumb && <button className="wc-btn is-text" aria-label={`${k.name} 빼기`} onClick={() => { setGone({ k, at: list.indexOf(k) }); setList(list.filter((x) => x.id !== k.id)); setSay(''); see(undo); }}>빼기</button>}</li>)}</ol>
          {gone && <p className="wc-row"><span className="ai-grow">{josa(gone.k.name, '을/를')} 뺐어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { const n = [...list]; n.splice(gone.at, 0, gone.k); setList(n); setGone(null); setSay('되돌렸어요.'); see(title); }}>되돌리기</button></p>}
          {!thumb && <><div className="ai-field"><label htmlFor={`${id}t`}>한 줄 느낌 (안 써도 돼요)</label><textarea id={`${id}t`} className="wc-input" rows={3} value={text} aria-invalid={over > 0 || undefined} aria-describedby={`${id}h`} onChange={(e) => { setText(e.target.value); setSay(''); }} /><small id={`${id}h`} className={over > 0 ? 'cr-warn' : ''}>{over > 0 ? `${over}자 넘었어요. 줄여 주세요` : '나만 볼 수 있어요'}</small></div>
            <div className="wc-row"><button className="wc-btn is-filled" disabled={over > 0 || text === saved} onClick={() => { setSaved(text); setSay('기기에 적어 뒀어요.'); see(title); }}>적어 두기</button><button className="wc-btn is-outline" disabled={!list.length || demo.is('offline')} onClick={() => { setStep('share'); see(title); }}>나누기</button></div></>}</>
          : <><dl className="tr-kv"><div><dt>보이는 것</dt><dd>전시 이름, 본 날, {list.map((k) => k.name).join(', ')}</dd></div><div><dt>안 보이는 것</dt><dd>본 시각, 함께 간 사람{!withText && saved && ', 한 줄 느낌'}</dd></div>{withText && <div><dt>한 줄 느낌</dt><dd>{saved}</dd></div>}</dl>
            {step === 'share' ? <>{saved && <label className="tr-switch"><input type="checkbox" checked={withText} onChange={(e) => setWithText(e.target.checked)} /><span>한 줄 느낌도 보이기</span></label>}{send.failed && <Notice title="보내지 못했어요" text="아직 아무도 볼 수 없어요." />}<div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go(() => { setStep('shared'); send.reset(); })}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '바다에게 보내기'}</button><button className="wc-btn is-text" onClick={() => { setStep('list'); send.reset(); see(title); }}>그만두기</button></div></>
              : <button className="wc-btn is-outline tw-start" onClick={() => { setStep('list'); setSay('바다가 더는 볼 수 없어요.'); see(title); }}>그만 보이기</button>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

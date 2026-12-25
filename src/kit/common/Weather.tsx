import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say } from './Place';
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

/*
 * WSDS 1.23.0 날씨 8종.
 * 값과 태풍, 물때는 지어낸 예시다. 화면은 받은 값을 그대로 보이고, 안전하다고 하지 않는다.
 * 비의 세기: 한 시간에 3mm 미만 약한 비, 15mm 미만 비, 30mm 미만 강한 비, 그 위는 매우 강한 비.
 */
type P = { thumb?: boolean };

const deg = (n: number) => `${n < 0 ? '영하 ' : ''}${Math.abs(n)}도`;
const strength = (mm: number) => (mm <= 0 ? '안 와요' : mm < 3 ? '약한 비' : mm < 15 ? '비' : mm < 30 ? '강한 비' : '매우 강한 비');
const SKY: Record<string, [string, IconName]> = { sun: ['맑음', 'sunny'], some: ['구름많음', 'partly_cloudy_day'], cloud: ['흐림', 'cloud'], rain: ['비', 'rainy'], snow: ['눈', 'weather_snowy'], night: ['맑음', 'bedtime'] };
/** 하늘 그림은 늘 글과 함께 둔다. */
const Sky = ({ k, size = 24, only }: { k: string; size?: number; only?: boolean }) => <span className="dy-sky"><Icon name={SKY[k][1]} size={size} />{!only && SKY[k][0]}</span>;

/* ── 지금 날씨 ── */

/** 기온 옆에 챙길 것을 한 줄로 쓴다. 오래된 값이면 지금이라고 하지 않는다. */
export function WeatherNow({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [place, setPlace] = useState('별빛동');
  const [pick, setPick] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const now = demo.is('rain') ? { t: 6, feel: 3, sky: 'rain', do: '우산을 챙기세요. 저녁 7시쯤 그쳐요', rain: '한 시간에 4mm', wind: '초속 4m', wet: '88%' } : demo.is('snow') ? { t: -3, feel: -8, sky: 'snow', do: '길이 미끄러워요. 밑창이 덜 미끄러운 신을 신으세요', rain: '눈 2cm 쌓임', wind: '초속 3m', wet: '80%' } : { t: -2, feel: -7, sky: 'sun', do: '바람이 차요. 장갑과 목도리를 챙기세요', rain: '안 와요', wind: '초속 5m', wet: '35%' };
  const old = demo.is('stale') || demo.is('offline'), none = demo.is('noplace') && !say;
  const list = pick || none;
  return (
    <States demo={demo} thumb={thumb} more={{ rain: '비', snow: '눈', stale: '오래된 값', noplace: '위치를 못 씀' }} show={{ loading: <Loading what="날씨" title="지금 날씨" />, offline: null, error: <LoadError what="날씨를" heading="지금 날씨" retry={demo.back} /> }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="세 시간 전에 받은 값이에요." />}
        {none ? <div><h3 ref={title} tabIndex={-1}>어느 곳의 날씨를 볼까요?</h3><p className="wc-muted">위치를 쓰지 않아도 곳을 고르면 볼 수 있어요</p></div> : <>
          <div><h3 ref={title} tabIndex={-1}>{place} {old ? '오전 11시' : '지금'}</h3><p className="wc-muted">{old ? '세 시간 전에 잰 값이에요. 지금과 다를 수 있어요' : '오후 2시 별빛 관측소에서 쟀어요'}</p></div>
          <div className="dy-now"><p className="dy-temp"><span className="wc-visually-hidden">{deg(now.t)}</span><span aria-hidden="true">{now.t < 0 ? `−${-now.t}` : now.t}°</span></p><div><Sky k={now.sky} size={28} /><p>느끼는 온도 {deg(now.feel)}</p></div></div>
          <p className="tr-big">{now.do}</p>
          {!thumb && <dl className="tr-kv"><div><dt>비와 눈</dt><dd>{now.rain}</dd></div><div><dt>바람</dt><dd>{now.wind}</dd></div><div><dt>습도</dt><dd>{now.wet}</dd></div></dl>}</>}
        {!thumb && (list ? <div className="ai-ways" role="group" aria-label="곳 고르기">{['별빛동', '바람마을', '푸른섬'].map((p) => <button key={p} className="ai-chip" aria-pressed={!none && p === place} onClick={() => { setPlace(p); setPick(false); setSay(`${josa(p, '으로/로')} 바꿨어요.`); setTimeout(() => title.current?.focus()); }}>{p}</button>)}</div> : <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setPick(true)}>곳 바꾸기</button>{old && !demo.is('offline') && <button className="wc-btn is-outline" onClick={demo.back}>새로 받기</button>}</div>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 시간마다 날씨 ── */

type Hour = { h: string; sky: string; t: number; p: number; mm: number; day?: string; note?: string };
const HOURS: Hour[] = [{ h: '오후 3시', sky: 'cloud', t: 5, p: 20, mm: 0 }, { h: '오후 4시', sky: 'cloud', t: 5, p: 30, mm: 0 }, { h: '오후 5시', sky: 'rain', t: 4, p: 60, mm: 1, note: '5시 17분 해 짐' }, { h: '오후 6시', sky: 'rain', t: 3, p: 80, mm: 4 }, { h: '오후 7시', sky: 'rain', t: 3, p: 70, mm: 2 }, { h: '오후 9시', sky: 'cloud', t: 1, p: 30, mm: 0 }, { h: '밤 12시', sky: 'some', t: -1, p: 10, mm: 0, day: '내일 26일 토요일' }, { h: '오전 3시', sky: 'night', t: -4, p: 0, mm: 0 }, { h: '오전 6시', sky: 'night', t: -6, p: 0, mm: 0 }];
const say1 = (x: Hour) => `${x.day ? `${x.day} ` : ''}${x.h}, ${SKY[x.sky][0]}, ${deg(x.t)}, 비 올 확률 ${x.p}%${x.mm ? `, ${x.mm}mm` : ''}${x.note ? `, ${x.note}` : ''}`;

/** 큰 변화를 먼저 한 줄로 쓰고, 비 올 확률과 비의 양을 나눠 쓴다. */
export function HourlyForecast({ thumb = false, hours = HOURS }: P & { hours?: Hour[] } = {}) {
  const [table, setTable] = useState(false);
  const demo = useDemoState((s) => setTable(s === 'table'));
  const cold = demo.is('cold');
  return (
    <States demo={demo} thumb={thumb} more={{ cold: '갑자기 추워짐', table: '표로 보기' }} show={{ loading: <Loading what="날씨" shape="chart" title="시간마다 날씨" />, offline: null, error: <LoadError what="날씨를" heading="시간마다 날씨" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={cold ? '밤사이 11도 떨어져요' : '오후 5시쯤 비가 와요'} sub={cold ? '내일 아침 6시에 영하 6도예요' : '저녁 7시가 지나면 그쳐요. 가장 많을 때 한 시간에 4mm'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 2시에 받은 예보예요." />}
        {table && !thumb ? <div className="dy-book is-plain"><table><caption className="wc-visually-hidden">시간마다 날씨</caption><thead><tr><th scope="col">때</th><th scope="col">하늘</th><th scope="col">기온</th><th scope="col">비 올 확률</th><th scope="col">양</th></tr></thead><tbody>{hours.map((x) => <tr key={x.h + (x.day ?? '')}><th scope="row">{x.day && <small>{x.day}</small>}{x.h}</th><td>{SKY[x.sky][0]}</td><td>{x.t < 0 ? `−${-x.t}` : x.t}°</td><td>{x.p}%</td><td>{x.mm ? `${x.mm}mm` : '없음'}</td></tr>)}</tbody></table></div>
          : <ol className="dy-hours" tabIndex={thumb ? undefined : 0} aria-label="시간마다 날씨, 옆으로 밀어 더 보기">{hours.slice(0, thumb ? 4 : undefined).map((x) => <li key={x.h + (x.day ?? '')} data-day={x.day ? '' : undefined}><span className="wc-visually-hidden">{say1(x)}</span><span aria-hidden="true">{x.day && <em>{x.day}</em>}<small>{x.h}</small><Sky k={x.sky} only size={26} /><small>{SKY[x.sky][0]}</small><b>{x.t < 0 ? `−${-x.t}` : x.t}°</b><small>{x.p}%</small><small>{x.mm ? `${x.mm}mm` : '·'}</small>{x.note && <em>{x.note}</em>}</span></li>)}</ol>}
        {!thumb && <><button className="wc-btn is-outline tw-start" aria-pressed={table} onClick={() => setTable(!table)}><Icon name="table" size={18} />표로 보기</button><p className="wc-muted">%는 비가 올 확률이고 mm는 한 시간에 오는 양이에요. 확률이 높아도 많이 온다는 뜻은 아니에요.</p></>}
      </div>
    </States>
  );
}

/* ── 한 주 날씨 ── */

type Day = { d: string; sky: string; p: number; lo: number; hi: number; am: [string, number]; pm: [string, number] };
const WEEK: Day[] = [
  { d: '오늘', sky: 'rain', p: 80, lo: -1, hi: 6, am: ['cloud', 10], pm: ['rain', 80] }, { d: '내일', sky: 'sun', p: 0, lo: -6, hi: 2, am: ['sun', 0], pm: ['sun', 0] }, { d: '일요일 27일', sky: 'sun', p: 10, lo: -5, hi: 4, am: ['sun', 0], pm: ['some', 10] },
  { d: '월요일 28일', sky: 'some', p: 20, lo: -2, hi: 7, am: ['some', 20], pm: ['some', 20] }, { d: '화요일 29일', sky: 'cloud', p: 40, lo: 0, hi: 8, am: ['cloud', 30], pm: ['cloud', 40] }, { d: '수요일 30일', sky: 'snow', p: 60, lo: -4, hi: 1, am: ['snow', 60], pm: ['cloud', 30] }, { d: '목요일 31일', sky: 'sun', p: 10, lo: -8, hi: -1, am: ['sun', 0], pm: ['sun', 10] },
];

/** 막대를 한 주의 가장 낮은 값과 높은 값에 맞춘다. 뒤쪽 날은 바뀔 수 있다고 쓴다. */
export function WeeklyForecast({ thumb = false, week = WEEK }: P & { week?: Day[] } = {}) {
  const [open, setOpen] = useState(-1);
  const demo = useDemoState((s) => setOpen(s === 'open' ? 0 : -1));
  const id = useId();
  const lo = Math.min(...week.map((d) => d.lo)), hi = Math.max(...week.map((d) => d.hi)), span = hi - lo;
  const n = (v: number) => (v < 0 ? `−${-v}` : v);
  return (
    <States demo={demo} thumb={thumb} more={{ open: '하루 펼침', far: '덜 맞는 때' }} show={{ loading: <Loading what="날씨" title="한 주 날씨" />, offline: null, error: <LoadError what="날씨를" heading="한 주 날씨" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="빨래는 내일이 좋아요" sub="내일과 일요일은 맑고 비 올 확률이 10%를 넘지 않아요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 6시에 받은 예보예요." />}
        {demo.is('far') && <Notice kind="info" title="이번에는 뒤쪽이 더 자주 바뀌어요" text="수요일 눈이 하루 당겨지거나 늦어질 수 있어요. 가까워지면 다시 보세요." />}
        <ul className="dy-days">{week.slice(0, thumb ? 4 : undefined).map((d, i) => <li key={d.d} data-far={i > 3 || undefined}><button disabled={thumb} aria-expanded={thumb ? undefined : open === i} aria-controls={`${id}${i}`} aria-label={`${d.d}, ${SKY[d.sky][0]}, 비나 눈 올 확률 ${d.p}%, 최저 ${deg(d.lo)}, 최고 ${deg(d.hi)}${i > 3 ? ', 바뀔 수 있어요' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}><span className="dy-dname">{d.d.split(' ').map((w, k) => (k ? <small key={k}>{w}</small> : w))}</span><span className="dy-dsky"><Sky k={d.sky} only size={24} /><small>{SKY[d.sky][0]} {d.p}%</small></span><span className="dy-lo">{n(d.lo)}°</span><span className="dy-bar2"><i style={{ left: `${((d.lo - lo) / span) * 100}%`, right: `${((hi - d.hi) / span) * 100}%` }} /></span><span className="dy-hi">{n(d.hi)}°</span></button>
          {open === i && !thumb && <dl id={`${id}${i}`} className="tr-kv"><div><dt>오전</dt><dd>{SKY[d.am[0]][0]} · {d.am[1]}%</dd></div><div><dt>오후</dt><dd>{SKY[d.pm[0]][0]} · {d.pm[1]}%</dd></div></dl>}</li>)}</ul>
        {!thumb && <p className="wc-muted">화요일부터는 바뀔 수 있어요. 막대는 한 주에서 가장 낮은 {deg(lo)}와 가장 높은 {deg(hi)} 사이예요.</p>}
      </div>
    </States>
  );
}

/* ── 곧 올 비 ── */

const SOON: Record<string, [string, string, number[]]> = {
  ready: ['12분 뒤에 비가 와요', '약한 비로 시작해 30분쯤 내리고 그쳐요', [0, 0, 1, 2, 5, 6, 4, 2, 0, 0, 0, 0]], none: ['한 시간 안에는 비가 안 와요', '지금 나가도 비를 만나지 않을 것 같아요', Array(12).fill(0)],
  raining: ['지금 비가 와요', '한 시간 안에는 그치지 않을 것 같아요', [6, 8, 12, 18, 16, 14, 12, 9, 8, 8, 7, 6]], stopping: ['20분 기다리면 그쳐요', '점점 약해지고 있어요', [5, 4, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0]], snow: ['15분 뒤에 눈이 와요', '약하게 내리다 그쳐요', [0, 0, 0, 1, 1, 2, 2, 1, 1, 0, 0, 0]],
};

/** 언제 시작하고 그치는지 먼저 쓴다. 받은 지 오래되면 때를 말하지 않는다. */
export function RainSoon({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [bell, setBell] = useState(false);
  const old = demo.is('stale') || demo.is('offline'), snow = demo.is('snow');
  const [title, text, bars] = SOON[demo.state] ?? SOON.ready;
  const top = Math.max(...bars);
  const name = (v: number) => (snow && v ? '약한 눈' : strength(v));
  return (
    <States demo={demo} thumb={thumb} more={{ none: '비 안 옴', raining: '비 오는 중', stopping: '곧 그침', snow: '눈', stale: '오래된 값' }} show={{ loading: <Loading what="비구름" shape="chart" title="곧 올 비" />, offline: null, error: <LoadError what="비구름을" heading="곧 올 비" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={old ? '언제 올지 지금은 몰라요' : title} sub={old ? '받은 지 40분이 지나서 때를 말할 수 없어요' : text} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어지면 새로 받아요." />}
        {!old && <><div className="dy-rain" role="img" aria-label={top ? `5분마다 세기: ${bars.map((v, i) => `${i * 5}분 뒤 ${name(v)}`).join(', ')}` : '한 시간 동안 비가 오지 않아요'}>{bars.map((v, i) => <i key={i} data-hard={v >= 15 || undefined} style={{ height: `${v ? Math.max(8, Math.min(100, (v / 20) * 100)) : 0}%` }} />)}</div>
          <div className="dy-axis" aria-hidden="true"><span>지금</span><span>30분</span><span>1시간</span></div>
          {top > 0 && <p>가장 셀 때 <b>{name(top)}</b>{!snow && ` · 한 시간에 ${top}mm쯤`}</p>}</>}
        {!thumb && <><p className="wc-muted">{old ? '오후 1시 20분에 받았어요.' : '오후 2시에 받은 비구름으로 어림한 때예요.'}{!old && top > 0 && !snow && ' 한 시간에 3mm가 안 되면 약한 비, 15mm부터 강한 비예요.'}</p>
          {old ? !demo.is('offline') && <button className="wc-btn is-outline tw-start" onClick={demo.back}>새로 받기</button> : <button className="wc-btn is-outline tw-start" aria-pressed={bell} onClick={() => setBell(!bell)}><Icon name="notifications" size={18} filled={bell} />{top && !demo.is('none') ? (demo.is('raining') || demo.is('stopping') ? '그치면 알리기' : '오기 전에 알리기') : '비가 올 것 같으면 알리기'}</button>}</>}
        <Say thumb={thumb}>{bell ? '한 번만 알려 드려요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 태풍 길 ── */

type Stop = { when: string; where: string; wind: number; r: number; x: number; y: number };
const PATH: Stop[] = [{ when: '4일 오후 3시', where: '제주 남쪽 420km', wind: 37, r: 0, x: 70, y: 176 }, { when: '5일 오전 3시', where: '제주 남쪽 190km', wind: 35, r: 14, x: 98, y: 138 }, { when: '5일 오후 3시', where: '남해 먼바다', wind: 32, r: 22, x: 142, y: 100 }, { when: '6일 오전 3시', where: '동해 남쪽', wind: 27, r: 32, x: 204, y: 62 }];

/** 가장 가까운 때와 거리를 먼저 쓴다. 범위는 태풍의 크기가 아니라 중심이 있을 수 있는 자리다. */
export function TyphoonTrack({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [done, setDone] = useState<string[]>([]);
  const near = demo.is('near'), past = demo.is('past'), old = demo.is('stale') || demo.is('offline');
  const head = near ? ['지금이 가장 가까워요', '별빛동에서 90km 떨어져 있어요'] : past ? ['가장 가까운 때가 지났어요', '멀어지고 있지만 비바람은 더 이어질 수 있어요'] : ['5일 오후 4시쯤 가장 가까워요', '별빛동에서 90km쯤 떨어진 바다를 지나요'];
  const TODO = near ? ['밖에 나가지 않기', '창문에서 떨어져 있기'] : past ? ['끊어진 전선과 무너진 담에 다가가지 않기', '물이 빠질 때까지 지하에 들어가지 않기'] : ['창문을 닫고 잠그기', '밖에 둔 화분과 자전거 들이기', '손전등과 보조 배터리 채우기'];
  return (
    <States demo={demo} thumb={thumb} more={{ near: '가장 가까움', past: '지나감', stale: '오래된 예보' }} show={{ loading: <Loading what="태풍 예보" shape="chart" title="태풍 길" />, empty: <Message heading="태풍 길" icon="check_circle" title="지금 다가오는 태풍이 없어요" text="새로 생기면 알려 드려요." action="지난 태풍 보기" onAction={demo.back} />, offline: null, error: <LoadError what="태풍 예보를" heading="태풍 길" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={head[0]} sub={`태풍 구름(예시) · ${head[1]}`} />
        {old && <Notice kind={demo.is('offline') ? 'offline' : 'info'} title={demo.is('offline') ? '인터넷이 끊겼어요' : '새 예보가 나왔을 거예요'} text="9월 4일 오전 9시 예보예요. 길이 바뀌었을 수 있어요." />}
        <figure className="dy-map"><svg viewBox="0 0 300 200" role="img" aria-label="태풍 중심이 갈 것 같은 길. 같은 내용이 아래 목록에 있어요"><path className="dy-land" d="M150 0c-10 18-6 30-16 44s2 26 14 30 30 2 42-8 20-34 26-66zM92 104c8-5 24-5 30 0s-4 10-14 10-20-6-16-10z" /><path className="dy-cone" d={`M70 176L84 136 122 88 178 42A34 34 0 0 1 226 86L160 116 112 148Z`} /><path className="dy-line" d={`M${PATH.map((s) => `${s.x} ${s.y}`).join('L')}`} />{PATH.map((s, i) => <g key={s.when}><circle className="dy-eye" data-now={i === 0 || undefined} cx={s.x} cy={s.y} r={i ? 5 : 8} />{!thumb && <text x={s.x + (i === 3 ? -4 : 12)} y={s.y + (i === 3 ? 22 : 16)}>{s.when.replace('요일', '')}</text>}</g>)}<circle className="dy-home" cx="160" cy="68" r="5" /><text x="151" y="66" textAnchor="end">별빛동</text></svg></figure>
        <p className="tr-legend"><span><i data-k="cone" />중심이 있을 수 있는 자리(70%)</span><span><i data-k="home" />우리 동네</span></p>
        {!thumb && <><p>이 범위는 태풍의 크기가 아니에요. <b>범위 밖에도 비바람이 셀 수 있어요.</b></p>
          <div><h4>시각마다 자리</h4><ol className="ai-list">{PATH.map((s, i) => <li key={s.when}><span className="ai-grow"><b>{s.when}</b><small>{s.where}{i ? ` · 반지름 ${s.r * 5}km 안` : ' · 지금 자리'}</small></span><span>초속 {s.wind}m</span></li>)}</ol></div>
          <div><h4>지금 할 일</h4><ul className="tw-checks">{TODO.map((t) => <li key={t}><label><input type="checkbox" checked={done.includes(t)} onChange={() => setDone(done.includes(t) ? done.filter((x) => x !== t) : [...done, t])} /><span className="ai-grow">{t}</span></label></li>)}</ul></div>
          <p className="wc-muted">{old ? '9월 4일 오전 9시' : '9월 4일 오후 4시'} 예보예요. 바람은 중심 가까이에서 가장 센 값이고, 대피하라는 안내가 오면 그것을 먼저 따르세요.</p></>}
      </div>
    </States>
  );
}

/* ── 해와 달 ── */

const SUN: Record<string, [string, string, string, string, string]> = { '-1': ['어제 24일', '오전 7:44', '오후 5:17', '9시간 33분', '그제보다 1분 길어요'], 0: ['오늘 25일', '오전 7:44', '오후 5:18', '9시간 34분', '어제보다 1분 길어요'], 1: ['내일 26일', '오전 7:45', '오후 5:18', '9시간 33분', '오늘과 거의 같아요'] };

/** 지금 낮이면 해 지기까지 남은 때를 가장 크게 쓴다. 달은 그림과 이름, 밝은 정도를 함께 쓴다. */
export function SunMoon({ thumb = false }: P = {}) {
  const [day, setDay] = useState(0);
  const demo = useDemoState((s) => setDay(s === 'other' ? 1 : 0));
  const [bell, setBell] = useState(false);
  const polar = demo.is('polar'), early = demo.is('early'), late = demo.is('late');
  const [name, up, down, long, diff] = SUN[day];
  const title = polar ? '오늘은 해가 지지 않아요' : day ? `${josa(name, '은/는')} ${down.replace(':', '시 ')}분에 져요` : early ? '해 뜨기까지 1시간 4분' : late ? '해가 졌어요' : '해 지기까지 3시간 18분';
  const at = early ? 0 : late ? 1 : 0.65, a = Math.PI * (1 - at), x = 150 + 120 * Math.cos(a), y = 118 - 92 * Math.sin(a);
  return (
    <States demo={demo} thumb={thumb} more={{ early: '해 뜨기 전', late: '해 진 뒤', other: '다른 날', polar: '해가 안 지는 곳' }} show={{ loading: <Loading what="해와 달" shape="chart" title="해와 달" />, error: <LoadError what="해와 달의 때를" heading="해와 달" retry={demo.back} /> }}>
      <div className="wc ai">
        <div aria-live="polite"><h3>{title}</h3><p className="wc-muted">{polar ? '북쪽 끝 마을(예시) · 7월 23일까지 밤에도 밝아요' : `별빛동 · ${name}${!day && !early && !late ? ' · 지금 오후 2시' : ''}`}</p></div>
        {!polar && <><svg className="dy-arc" viewBox="0 0 300 130" aria-hidden="true"><path d="M30 118A120 92 0 0 1 270 118" /><line x1="10" y1="118" x2="290" y2="118" />{!day && <circle cx={x} cy={y} r="10" />}</svg>
          <dl className="dy-two"><div><dt>해 뜨는 때</dt><dd>{up}</dd></div><div><dt>해 지는 때</dt><dd>{down}</dd></div></dl></>}
        {!thumb && <><dl className="tr-kv">{!polar && <div><dt>낮의 길이</dt><dd>{long} · {diff}</dd></div>}<div><dt>달</dt><dd className="dy-moon"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a10 10 0 0 1 0 20a13 10 0 0 0 0-20z" /></svg>{day < 0 ? '보름달' : '보름을 막 지난 달'} · {day < 0 ? 100 : day ? 95 : 99}% 밝음</dd></div></dl>
          <p className="wc-muted">산과 건물에 가리면 더 일찍 어두워져요. 산에서는 한 시간 넉넉히 잡으세요.</p>
          {!polar && <div className="wc-row"><button className="wc-btn is-outline" disabled={day < 0} onClick={() => setDay(day - 1)}>전날</button><button className="wc-btn is-outline" disabled={day > 0} onClick={() => setDay(day + 1)}>다음 날</button><button className="wc-btn is-outline" aria-pressed={bell} onClick={() => setBell(!bell)}><Icon name="notifications" size={18} filled={bell} />지기 1시간 전 알림</button></div>}</>}
        <Say thumb={thumb}>{bell ? `오후 4시 18분에 알려 드려요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 물때 ── */

type Tide = { at: string; cm: number; high?: boolean };
const TIDES: Tide[] = [{ at: '오전 5:10', cm: 812, high: true }, { at: '오전 11:24', cm: 96 }, { at: '오후 5:36', cm: 846, high: true }, { at: '밤 11:48', cm: 74 }];
const CURVE = 'M0 60C20 20 40 12 62 12S108 108 142 108 190 8 220 8 270 110 296 110L300 109';

/** 지금 차는지 빠지는지 먼저 쓴다. 가장 빠진 때를 지나면 바로 찬다. 들어가도 안전하다고 쓰지 않는다. */
export function TideTable({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [bell, setBell] = useState(false);
  const [other, setOther] = useState(false);
  const day2 = other || demo.is('other'), leave = demo.is('leave'), soon = demo.is('soon'), up = demo.is('rising');
  const head = day2 ? ['내일은 오후 12시 8분에 가장 빠져요', '그 뒤로는 바로 차기 시작해요'] : leave ? ['지금 나오세요', '물이 차기 시작했어요. 들어온 길이 먼저 잠길 수 있어요'] : soon ? ['20분 뒤부터 물이 차요', '이제 나올 채비를 하세요'] : up ? ['물이 차는 중이에요', '오후 5시 36분에 가장 높아요'] : ['물이 빠지는 중이에요', '오전 11시 24분에 가장 낮고, 바로 다시 차요'];
  const x = leave ? 150 : soon ? 128 : up ? 180 : 100, y = leave ? 107 : soon ? 104 : up ? 58 : 66;
  const list = day2 ? [{ at: '오전 5:52', cm: 830, high: true }, { at: '오후 12:08', cm: 82 }, { at: '오후 6:20', cm: 851, high: true }] : TIDES;
  return (
    <States demo={demo} thumb={thumb} more={{ rising: '차는 중', soon: '곧 바뀜', leave: '나와야 함', other: '다른 날' }} show={{ loading: <Loading what="물때" shape="chart" title="물때" />, offline: null, error: <LoadError what="물때를" heading="물때" retry={demo.back} /> }}>
      <div className="wc ai">
        {leave ? <div className="dy-leave" role="alert"><Icon name="warning" size={28} /><div><h3>{head[0]}</h3><p>{head[1]}</p></div></div> : <div aria-live="polite"><h3 className="dy-tide">{!day2 && <Icon name={up ? 'arrow_upward' : 'arrow_downward'} size={24} />}{head[0]}</h3><p className="wc-muted">{head[1]}</p></div>}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 물때표예요. 바람이 세면 때와 높이가 달라요." />}
        {!day2 && <svg className="dy-tides" viewBox="0 0 300 124" aria-hidden="true"><path data-fill="" d={`${CURVE}V124H0Z`} /><path d={CURVE} /><circle cx={x} cy={y} r="7" /></svg>}
        <ul className="dy-tlist" aria-label={`${day2 ? '내일' : '오늘'} 물때`}>{list.slice(0, thumb ? 2 : undefined).map((t) => <li key={t.at}><Icon name={t.high ? 'arrow_upward' : 'arrow_downward'} size={18} /><span className="ai-grow">{t.high ? '가장 높은 때' : '가장 낮은 때'}</span><b>{t.at}</b><span>{t.cm}cm</span></li>)}</ul>
        {!thumb && <><div className="wc-row"><button className={`wc-btn ${leave ? 'is-filled' : 'is-outline'}`} aria-pressed={bell} disabled={leave || day2 || up} onClick={() => setBell(!bell)}><Icon name="notifications" size={18} filled={bell} />{leave ? '알림이 울렸어요' : '11시 24분에 나오라고 알리기'}</button><button className="wc-btn is-outline" aria-pressed={day2} onClick={() => { if (demo.is('other')) demo.back(); setOther(!day2); }}>내일 보기</button></div>
          {leave && <p><b>못 나오겠으면</b> 119에 전화하고 있는 곳을 알리세요.</p>}
          <p className="wc-muted">푸른섬(예시) 값이에요. 바람과 기압에 따라 실제와 달라요. 혼자, 밤에, 안개가 낄 때는 갯벌에 들어가지 마세요.</p></>}
        <Say thumb={thumb}>{bell ? '오전 11시 24분에 소리와 떨림으로 알려 드려요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 하기 좋은 때 ── */

const JOBS: [string, string, IconName, number, number][] = [['run', '달리기', 'directions_run', 30, 6], ['wash', '빨래 널기', 'laundry', 20, 9], ['car', '세차', 'local_car_wash', 10, 9]];
type Slot = { h: string; p: number; wind: number; t: number };
const SLOTS: Slot[] = [{ h: '오전 9시', p: 10, wind: 3, t: -1 }, { h: '오전 11시', p: 10, wind: 3, t: 3 }, { h: '오후 1시', p: 20, wind: 5, t: 5 }, { h: '오후 3시', p: 30, wind: 7, t: 5 }, { h: '오후 5시', p: 60, wind: 8, t: 4 }];
const LEVEL: [string, 'ok' | 'warn' | 'bad', IconName][] = [['좋음', 'ok', 'check'], ['그럭저럭', 'warn', 'remove'], ['안 좋음', 'bad', 'close']];

/** 언제부터 언제까지인지 먼저 쓰고 까닭을 붙인다. 기준을 보이고 고칠 수 있다. */
export function ActivityWeather({ thumb = false, slots = SLOTS }: P & { slots?: Slot[] } = {}) {
  const [job, setJob] = useState('run');
  const [limit, setLimit] = useState<Record<string, [number, number]>>(Object.fromEntries(JOBS.map((j) => [j[0], [j[3], j[4]]])));
  const demo = useDemoState((s) => { setEdit(s === 'limits'); setSaved(false); });
  const [edit, setEdit] = useState(false);
  const [saved, setSaved] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const j = JOBS.find((x) => x[0] === job)!, [p, w] = limit[job];
  const wet = demo.is('nowindow');
  const rate = (s: Slot): [number, string] => { const rain = wet ? 80 : s.p; if (rain > p * 1.5) return [2, `비 올 확률 ${rain}%`]; if (s.wind > w * 1.3) return [2, `바람 초속 ${s.wind}m`]; if (rain > p) return [1, `비 올 확률 ${rain}%`]; if (s.wind > w) return [1, `바람 초속 ${s.wind}m`]; return [0, `${deg(s.t)}, 바람 초속 ${s.wind}m`]; };
  const good = slots.map((s) => rate(s)[0] === 0); const a = good.indexOf(true); let b = a; while (good[b + 1]) b++;
  const step = (i: 0 | 1, d: number) => { const v = [...limit[job]] as [number, number]; v[i] = Math.max(i ? 1 : 0, Math.min(i ? 15 : 90, v[i] + d)); setLimit({ ...limit, [job]: v }); setSaved(false); };
  return (
    <States demo={demo} thumb={thumb} more={{ nowindow: '좋은 때 없음', limits: '기준 고치기' }} show={{ loading: <Loading what="날씨" title="하기 좋은 때" />, offline: null, error: <LoadError what="날씨를" heading="하기 좋은 때" retry={demo.back} /> }}>
      <div className="wc ai">
        {!thumb && <div className="ai-ways" role="group" aria-label="무엇을 하나요?">{JOBS.map((x) => <button key={x[0]} className="ai-chip" aria-pressed={x[0] === job} onClick={() => { setJob(x[0]); setSaved(false); }}><Icon name={x[2]} size={18} />{x[1]}</button>)}</div>}
        <div aria-live="polite"><h3 ref={title} tabIndex={-1}>{a < 0 ? '오늘은 좋은 때가 없어요' : a === b ? `${slots[a].h}쯤이 좋아요` : `${slots[a].h}부터 ${slots[b].h}까지 좋아요`}</h3><p className="wc-muted">{a < 0 ? `내일 오전 10시가 ${j[1]}에 맞아 보여요` : `${j[1]} · 비 올 확률이 낮고 바람이 약해요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전 6시에 받은 예보로 골랐어요." />}
        <ul className="ai-list op-stock dy-slots">{slots.slice(0, thumb ? 3 : undefined).map((s) => { const [n, why] = rate(s), [t, k, i] = LEVEL[n]; return <li key={s.h}><span className="ai-grow"><b>{s.h}</b><small>{why}</small></span><Mark state={k} icon={i}>{t}</Mark></li>; })}</ul>
        {!thumb && <>{edit ? <div className="ai-box fa-form"><h4>{j[1]} 기준</h4>{([[0, '비 올 확률', `${p}%까지`, 10], [1, '바람', `초속 ${w}m까지`, 1]] as [0 | 1, string, string, number][]).map(([i, l, v, d]) => <div key={l} className="wc-row"><span className="ai-grow">{l}</span><span className="op-count" role="group" aria-label={l}><button aria-label={`${l} 기준 낮추기`} onClick={() => step(i, -d)}><Icon name="remove" size={20} /></button><b className="dy-limit" aria-live="polite">{v}</b><button aria-label={`${l} 기준 높이기`} onClick={() => step(i, d)}><Icon name="add" size={20} /></button></span></div>)}<button className="wc-btn is-outline tw-start" onClick={() => { setEdit(false); title.current?.focus(); }}>다 고쳤어요</button></div>
          : <p className="wc-muted">기준: 비 올 확률 {p}%, 바람 초속 {w}m까지. 날씨만 보고 고른 것이에요.</p>}
          <div className="wc-row">{a >= 0 && <button className="wc-btn is-filled" aria-disabled={saved || undefined} onClick={() => setSaved(true)}>{saved ? '일정에 넣었어요' : '일정에 넣기'}</button>}{!edit && <button className="wc-btn is-outline" onClick={() => setEdit(true)}>내 기준 고치기</button>}</div></>}
        <Say thumb={thumb}>{saved ? `${slots[a].h}에 ${josa(j[1], '을/를')} 넣었어요. (예시)` : ''}</Say>
      </div>
    </States>
  );
}

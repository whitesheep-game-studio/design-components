import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import { LoadError, Loading, Notice, States, useDemoState } from './States';
import './common.css';
import './life.css';

/*
 * WSDS 1.4.0 명세 가운데 생활·미디어 10종의 공통 예제.
 * 영상·지도·카메라는 자리만 그린 가짜다. 실제 재생·지도·읽기 기능은 앱이 연결한다.
 */
type P = { thumb?: boolean };
const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const LENGTH = 180;
const LINES = ['안녕하세요. 오늘은 인사말을 배워요.', '아침에는 이렇게 말해요.', '따라 말해 볼까요?'];
/** 저절로 재생하지 않는다. 재생 중 3초가 지나면 조작 줄을 숨기고 초점이 오면 다시 보인다. */
export function VideoPlayer({ thumb = false }: P = {}) {
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(42);
  const [cc, setCc] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [hide, setHide] = useState(false);
  const idle = useRef(0);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => { setAt((a) => Math.min(LENGTH, a + speed)); idle.current += 1; if (idle.current >= 3) setHide(true); }, 1000);
    return () => clearInterval(t);
  }, [on, speed]);
  useEffect(() => { if (at >= LENGTH) { setOn(false); setHide(false); } }, [at]);
  const wake = () => { idle.current = 0; setHide(false); };
  const end = at >= LENGTH;
  const demo = useDemoState(() => setOn(false));
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="영상" shape="media" title="1과 인사말" />,
        error: <LoadError what="영상을" heading="1과 인사말" retry={demo.back} />,
      }}>
      <div className="wc lf">
        <h3>1과 인사말</h3>
        <div className="lf-video" onPointerMove={wake} onFocus={wake} onPointerDown={wake} data-hide={(hide && on) || undefined}>
          <div className="lf-frame" aria-hidden="true"><Icon name="school" size={64} /></div>
          {cc && <p className="lf-cc">{LINES[Math.floor(at / 20) % LINES.length]}</p>}
          <div className="lf-ctl" role="group" aria-label="영상 조작">
            <input type="range" min={0} max={LENGTH} value={at} aria-label="재생 위치" aria-valuetext={`${clock(at)}, 전체 ${clock(LENGTH)}`} onChange={(e) => setAt(Number(e.target.value))} />
            <div>
              <button className="wc-icon-btn" aria-label={end ? '처음부터 재생' : on ? '일시정지' : '재생'} onClick={() => { if (end) setAt(0); setOn(!on); }}><Icon name={end ? 'replay' : on ? 'pause' : 'play_arrow'} filled /></button>
              <button className="wc-icon-btn" aria-label="10초 뒤로" onClick={() => setAt(Math.max(0, at - 10))}><Icon name="replay_10" /></button>
              <button className="wc-icon-btn" aria-label="10초 앞으로" onClick={() => setAt(Math.min(LENGTH, at + 10))}><Icon name="forward_10" /></button>
              <span>{clock(at)} / {clock(LENGTH)}</span>
              <button className="wc-icon-btn" aria-label="자막" aria-pressed={cc} onClick={() => setCc(!cc)}><Icon name="closed_caption" filled={cc} /></button>
              <button className="wc-btn is-text" aria-label={`재생 속도 ${speed}배`} onClick={() => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 0.75 : 1)}>{speed}배</button>
            </div>
          </div>
        </div>
        <span className="wc-muted" role="status">{end ? '끝까지 봤어요.' : ''}</span>
      </div>
    </States>
  );
}

const PLACES = [{ name: '시청점', text: '걸어서 4분 · 21시까지', x: 28, y: 40 }, { name: '역 앞점', text: '걸어서 9분 · 22시까지', x: 62, y: 26 }, { name: '강변점', text: '걸어서 15분 · 오늘 쉼', x: 74, y: 70 }];
/** 표시와 목록이 함께 골라진다. 위치를 거절해도 목록은 그대로 쓴다. */
export function MapView({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [say, setSay] = useState('');
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="매장 지도" shape="media" />,
        offline: null,
      }}>
      <div className="wc lf">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 지도와 매장만 보여요. 길찾기는 연결된 뒤에 쓸 수 있어요." action="다시 연결" onAction={demo.back} />}
        <div className="lf-map" role="group" aria-label="매장 지도">
          <div style={{ transform: `scale(${zoom})`, transformOrigin: `${PLACES[at].x}% ${PLACES[at].y}%` }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="lf-river" d="M0 88C30 78 60 98 100 80V100H0Z" /><path d="M0 55H100M45 0V82M0 20L100 42" /></svg>
            {PLACES.map((p, i) => <button key={p.name} aria-label={`${i + 1}번 ${p.name}`} aria-pressed={at === i} style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -100%) scale(${1 / zoom})` }} onClick={() => setAt(i)}><Icon name="location_on" size={44} filled /><b>{i + 1}</b></button>)}
          </div>
          <span className="lf-zoom"><button className="wc-icon-btn" aria-label="확대" disabled={zoom >= 2} onClick={() => setZoom(zoom + 0.5)}><Icon name="add" /></button><button className="wc-icon-btn" aria-label="축소" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><Icon name="remove" /></button><button className="wc-icon-btn" aria-label="내 위치" onClick={() => setSay('위치를 쓸 수 없어요. 목록에서 골라 주세요.')}><Icon name="my_location" /></button></span>
          <small>예시 지도</small>
        </div>
        <ul className="lf-places">{PLACES.map((p, i) => <li key={p.name}><button aria-pressed={at === i} onClick={() => setAt(i)}><b>{i + 1}</b><span><strong>{p.name}</strong><small>{p.text}</small></span></button>{at === i && <button className="wc-btn is-tonal" disabled={demo.is('offline')} aria-label={`${p.name} 길찾기`} onClick={() => setSay('지도 앱에서 길을 찾아요.')}>길찾기</button>}</li>)}</ul>
        <span className="wc-muted" role="status">{say}</span>
      </div>
    </States>
  );
}

const TAKEN = ['A3', 'A4', 'B1', 'C5', 'C6'];
const MAX = 2;
/** 찬 자리는 ×, 고른 자리는 ✓. 정한 수를 넘으면 까닭을 알린다. */
export function SeatPicker({ thumb = false }: P = {}) {
  const [pick, setPick] = useState<string[]>(thumb ? ['B4', 'B5'] : ['B4']);
  const [say, setSay] = useState('');
  /** 좌우는 옆자리, 위아래는 앞뒤 줄의 같은 번호. 팔린 자리는 건너뛴다. */
  const seatKeys = (e: KeyboardEvent<HTMLElement>) => {
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
    const rows = [...e.currentTarget.children].map((r) => [...r.querySelectorAll('button')]);
    let r = rows.findIndex((x) => x.includes(e.target as HTMLButtonElement));
    if (!step || r < 0) return;
    e.preventDefault();
    let c = rows[r].indexOf(e.target as HTMLButtonElement);
    do { r += step[0]; c += step[1]; } while (rows[r]?.[c]?.disabled);
    rows[r]?.[c]?.focus();
  };
  const tap = (s: string) => {
    if (pick.includes(s)) { setPick(pick.filter((x) => x !== s)); setSay(''); return; }
    if (pick.length === MAX) { setSay(`${MAX}자리까지 고를 수 있어요. 다른 자리를 먼저 풀어 주세요.`); return; }
    setPick([...pick, s].sort()); setSay('');
  };
  return (
    <div className="wc lf">
      <p className="lf-stage">무대</p>
      <div className="lf-scroll"><div className="lf-seats" onKeyDown={seatKeys} role="group" aria-label="자리">
        {['A', 'B', 'C', 'D'].map((r) => (
          <div key={r}><b aria-hidden="true">{r}</b>{Array.from({ length: 6 }, (_x, i) => {
            const s = `${r}${i + 1}`; const taken = TAKEN.includes(s); const on = pick.includes(s); const wheel = s === 'D1' || s === 'D6';
            return <button key={s} data-gap={i === 2 || undefined} data-wheel={wheel || undefined} disabled={taken} aria-pressed={on} aria-label={`${r}줄 ${i + 1}번${wheel ? ', 휠체어 자리' : ''}${taken ? ', 이미 팔림' : ''}`} onClick={() => tap(s)}>{taken ? '×' : on ? <Icon name="check" size={20} /> : wheel ? <Icon name="accessible" size={20} /> : i + 1}</button>;
          })}</div>
        ))}
      </div></div>
      <ul className="lf-key" aria-label="표시 뜻"><li><i>1</i>빈자리</li><li data-on><i>✓</i>고름</li><li data-no><i>×</i>팔림</li><li><i><Icon name="accessible" size={16} /></i>휠체어</li></ul>
      <p className="wc-error" role="alert">{say}</p>
      <div className="lf-pay"><span role="status"><b>{pick.length ? pick.join(', ') : '자리를 골라 주세요'}</b><small>{(pick.length * 24000).toLocaleString()}원</small></span><button className="wc-btn is-filled" disabled={!pick.length}>{pick.length}자리 예매</button></div>
    </div>
  );
}

/** 시와 분은 단추로도 숫자로도 바꾼다. 가능한 시각만 있으면 아래 칸에서 고른다. */
export function TimePicker(_: P = {}) {
  const [min, setMin] = useState(19 * 60 + 30);
  const h = Math.floor(min / 60);
  const set = (v: number) => setMin((v + 1440) % 1440);
  const bad = h < 9 || h >= 22;
  const Cell = ({ name, value, step, on }: { name: string; value: number; step: number; on: (v: number) => void }) => (
    <div className="lf-cell"><button className="wc-icon-btn" aria-label={`${name} 올리기`} onClick={() => set(min + step)}><Icon name="keyboard_arrow_up" /></button>
      <input inputMode="numeric" aria-label={name} aria-invalid={bad} value={String(value).padStart(2, '0')} onFocus={(e) => e.target.select()} onChange={(e) => { const v = Number(e.target.value.replace(/\D/g, '').slice(-2)); on(v); }} onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); set(min + (e.key === 'ArrowUp' ? step : -step)); } }} />
      <button className="wc-icon-btn" aria-label={`${name} 내리기`} onClick={() => set(min - step)}><Icon name="keyboard_arrow_down" /></button></div>
  );
  return (
    <div className="wc lf">
      <h3>알림 시각</h3>
      <div className="lf-time">
        <div className="lf-half" role="group" aria-label="오전 오후">{['오전', '오후'].map((x, i) => <button key={x} aria-pressed={Math.floor(h / 12) === i} onClick={() => set((h % 12) * 60 + (min % 60) + i * 720)}>{x}</button>)}</div>
        {Cell({ name: '시', value: h % 12 || 12, step: 60, on: (v) => { if (v >= 1 && v <= 12) set((v % 12) * 60 + (min % 60) + (h >= 12 ? 720 : 0)); } })}
        <b aria-hidden="true">:</b>
        {Cell({ name: '분', value: min % 60, step: 5, on: (v) => { if (v < 60) set(h * 60 + v); } })}
      </div>
      <p className={bad ? 'wc-error' : 'wc-muted'} role="status">{bad ? '밤에는 알리지 않아요. 오전 9시부터 오후 10시 사이로 골라 주세요.' : `매일 ${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시 ${min % 60}분에 알려요. 분은 5분씩 바뀌어요.`}</p>
      <div className="wc-row" role="group" aria-label="자주 쓰는 시각">{[480 + 60, 1080, 1260].map((v) => <button key={v} className="wc-btn is-outline" aria-pressed={min === v} onClick={() => setMin(v)}>{v < 720 ? '오전' : '오후'} {Math.floor(v / 60) % 12 || 12}시</button>)}</div>
    </div>
  );
}

const WEEK = ['월', '화', '수', '목', '금'];
type Lesson = { d: number; from: number; to: number; name: string; room: string; half?: 0 | 1 };
const LESSONS: Lesson[] = [
  { d: 0, from: 9, to: 11, name: '문법', room: '201호' }, { d: 1, from: 10, to: 11, name: '회화', room: '온라인' }, { d: 1, from: 13, to: 15, name: '한자', room: '105호' },
  { d: 2, from: 9, to: 11, name: '문법', room: '201호' }, { d: 3, from: 13, to: 15, name: '작문', room: '302호', half: 0 }, { d: 3, from: 14, to: 15, name: '상담', room: '1층', half: 1 }, { d: 4, from: 11, to: 12, name: '모의시험', room: '강당' },
];
/** 좁으면 하루씩 보인다. 겹친 일은 나란히 놓고 글자로 알린다. */
export function WeeklySchedule(_: P = {}) {
  const [day, setDay] = useState(1);
  const [at, setAt] = useState(2);
  const it = LESSONS[at];
  return (
    <div className="wc lf">
      <div className="lf-days" role="tablist" aria-label="요일" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="tab"]', onMove: (_x, i) => setDay(i) })}>{WEEK.map((w, i) => <button key={w} role="tab" aria-selected={day === i} tabIndex={day === i ? 0 : -1} onClick={() => setDay(i)}>{w}{i === 1 && <small>오늘</small>}</button>)}</div>
      <div className="lf-week">
        <div className="lf-hours" aria-hidden="true">{[9, 10, 11, 12, 13, 14].map((h) => <span key={h} style={{ gridRow: h - 7 }}>{h}시</span>)}</div>
        {WEEK.map((w, d) => (
          <section key={w} aria-label={`${w}요일${d === 1 ? ', 오늘' : ''}`} data-day={day === d || undefined} data-now={d === 1 || undefined}>
            <h4>{w}{d === 1 && <small>오늘</small>}</h4>
            {LESSONS.map((l, i) => l.d === d && <button key={i} aria-pressed={at === i} data-half={l.half} style={{ gridRow: `${l.from - 7} / ${l.to - 7}` }} aria-label={`${l.name}, ${l.from}시부터 ${l.to}시, ${l.room}${l.half !== undefined ? ', 겹침' : ''}`} onClick={() => setAt(i)}><b>{l.name}</b><small>{l.half !== undefined ? '겹침' : l.room}</small></button>)}
            {d === 1 && <i className="lf-line" aria-hidden="true" />}
          </section>
        ))}
      </div>
      <p role="status"><b>{it.name}</b> <span className="wc-muted">{WEEK[it.d]}요일 {it.from}시~{it.to}시 · {it.room}{it.half !== undefined && ' · 다른 일과 겹쳐요'}</span></p>
    </div>
  );
}

const VOTES = [{ name: '토요일 오전', n: 14 }, { name: '일요일 오후', n: 9 }, { name: '평일 저녁', n: 5 }];
/** 투표하기 전에는 결과를 숨긴다. 비율과 표 수를 함께 쓴다. */
export function Poll({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(thumb);
  const total = VOTES.reduce((s, v) => s + v.n, 0) + 1;
  const demo = useDemoState(() => setDone(false));
  return (
    <States demo={demo} thumb={thumb} show={{ error: null }}>
      <form className="wc lf" onSubmit={(e) => { e.preventDefault(); demo.back(); setDone(true); }}>
        {demo.is('error') && <Notice title="투표하지 못했어요" text="고른 것은 그대로 있어요." action="다시 투표하기" onAction={() => { demo.back(); setDone(true); }} />}
        <fieldset className="lf-poll"><legend>스터디는 언제가 좋을까요?</legend>
          {VOTES.map((v, i) => {
            const n = v.n + Number(at === i); const rate = Math.floor((n / total) * 100);
            return done ? <div key={v.name} data-mine={at === i || undefined}><i style={{ width: `${rate}%` }} aria-hidden="true" /><span>{at === i && <Icon name="check" size={18} />}{v.name}{at === i && <span className="wc-visually-hidden">, 내가 고름</span>}</span><b>{rate}%</b><small>{n}표</small></div>
              : <label key={v.name}><input type="radio" name="poll" checked={at === i} onChange={() => setAt(i)} />{v.name}</label>;
          })}
        </fieldset>
        <p className="wc-muted" role="status">{done ? `${total}명이 골랐어요 · 내일 18시에 끝나요` : '투표하면 결과를 볼 수 있어요. 끝날 때까지 바꿀 수 있고 이름은 보이지 않아요.'}</p>
        {done ? <button key="again" type="button" className="wc-btn is-text" onClick={() => setDone(false)}>다시 고르기</button> : <button key="vote" className="wc-btn is-filled">투표하기</button>}
      </form>
    </States>
  );
}

const STORY: { icon: IconName; title: string; text: string }[] = [{ icon: 'auto_stories', title: '이번 주에 새로 나온 단어장', text: '여행에서 바로 쓰는 말 120개' }, { icon: 'headphones', title: '듣기는 하루 5분이면 돼요', text: '출근길에 한 편씩 들어 보세요' }, { icon: 'trophy', title: '함께 도전해요', text: '7일 이어서 배우면 배지를 드려요' }];
/** 저절로 넘어가며 멈춤 단추를 늘 둔다. 동작 줄이기면 저절로 넘기지 않는다. */
export function StoryViewer({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(() => !thumb && !calm());
  const [hold, setHold] = useState(false);
  const [p, setP] = useState(thumb ? 60 : 0);
  const [open, setOpen] = useState(true);
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!run || hold || !open) return;
    const t = setInterval(() => setP((x) => x + 2), 100);
    return () => clearInterval(t);
  }, [run, hold, open]);
  const go = (d: number) => { setP(0); if (at + d >= STORY.length) { close(); return; } setAt(Math.max(0, at + d)); };
  const close = () => { setOpen(false); setAt(0); setP(0); requestAnimationFrame(() => back.current?.focus({ preventScroll: true })); };
  useEffect(() => { if (p >= 100) { if (at + 1 < STORY.length) { setAt(at + 1); setP(0); } else { setRun(false); setP(100); } } }, [p, at]);
  const demo = useDemoState((s) => setHold(s !== 'normal'));
  if (!open) return <div className="wc lf"><button ref={back} className="wc-btn is-outline lf-open" onClick={() => setOpen(true)}><Icon name="auto_stories" />새 소식 3장 보기</button></div>;
  const s = STORY[at];
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="새 소식" shape="media" />,
      }}>
      <div className="wc lf">
        <section className="lf-story" aria-label="새 소식" onPointerDown={() => setHold(true)} onPointerUp={() => setHold(false)} onPointerLeave={() => setHold(false)} onFocus={(e) => { if (e.target.matches(':focus-visible')) setHold(true); }} onBlur={() => setHold(false)} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'Escape') close(); }}>
          <div className="lf-steps" aria-hidden="true">{STORY.map((_x, i) => <i key={i}><u style={{ width: `${i < at ? 100 : i === at ? (run || p ? p : 100) : 0}%` }} /></i>)}</div>
          <div className="lf-top"><span>{at + 1} / {STORY.length}</span><button className="wc-icon-btn" aria-label={run ? '멈추기' : '저절로 넘기기'} onClick={() => { if (p >= 100) setP(0); setRun(!run); }}><Icon name={run ? 'pause' : 'play_arrow'} filled /></button><button className="wc-icon-btn" aria-label="닫기" onClick={close}><Icon name="close" /></button></div>
          <div className="lf-page" aria-live={run ? 'off' : 'polite'}><Icon name={s.icon} size={88} filled /><h3>{s.title}</h3><p>{s.text}</p></div>
          <div className="lf-move"><button className="wc-btn is-tonal" disabled={!at} onClick={() => go(-1)}>이전</button><button className="wc-btn is-filled" onClick={() => go(1)}>{at + 1 === STORY.length ? '끝내기' : '다음'}</button></div>
        </section>
      </div>
    </States>
  );
}

const MARKS: { cmd: string; name: string; icon: IconName; arg?: string }[] = [{ cmd: 'bold', name: '굵게', icon: 'format_bold' }, { cmd: 'italic', name: '기울임', icon: 'format_italic' }, { cmd: 'formatBlock', name: '제목', icon: 'title', arg: 'h4' }, { cmd: 'insertUnorderedList', name: '목록', icon: 'format_list_bulleted' }];
/** 서식 도구 줄과 쓰는 칸. 붙여 넣은 글은 서식을 지우고 글자만 받는다. */
export function RichTextEditor({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const locked = demo.is('readonly');
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string[]>([]);
  const [count, setCount] = useState(0);
  const [saved, setSaved] = useState(true);
  useEffect(() => { setCount(box.current?.innerText.replace(/\n/g, '').length ?? 0); }, []);
  useEffect(() => { if (saved) return; const t = setTimeout(() => setSaved(true), 900); return () => clearTimeout(t); }, [saved, count]);
  const look = () => { try { setOn(MARKS.filter((m) => (m.arg ? document.queryCommandValue(m.cmd) === m.arg : document.queryCommandState(m.cmd))).map((m) => m.cmd)); } catch { setOn([]); } };
  const run = (cmd: string, arg?: string) => { box.current?.focus(); document.execCommand(cmd, false, arg && on.includes(cmd) ? 'p' : arg); look(); };
  return (
    <States demo={demo} thumb={thumb} show={{ error: null, readonly: null }}>
      <div className="wc lf">
        {demo.is('error') && <Notice title="저장하지 못했어요" text="쓴 글은 이 화면에 그대로 있어요." action="다시 저장" onAction={() => { demo.back(); setSaved(false); }} />}
        {locked && <Notice kind="info" lock title="보기만 할 수 있어요" text="고치려면 글쓴이에게 권한을 받아 주세요." />}
        <div className="lf-edit">
          {!locked && <div role="toolbar" aria-label="글 서식" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button' })}>{MARKS.map((m, i) => <button key={m.cmd} tabIndex={i ? -1 : 0} className="wc-icon-btn" aria-label={m.name} aria-pressed={on.includes(m.cmd)} onMouseDown={(e) => e.preventDefault()} onClick={() => run(m.cmd, m.arg)}><Icon name={m.icon} /></button>)}<button tabIndex={-1} className="wc-icon-btn" aria-label="되돌리기" onMouseDown={(e) => e.preventDefault()} onClick={() => run('undo')}><Icon name="undo" /></button></div>}
          <div ref={box} className="lf-paper" contentEditable={!locked} suppressContentEditableWarning role="textbox" aria-multiline="true" aria-readonly={locked || undefined} tabIndex={0} aria-label="내용" onKeyUp={look} onMouseUp={look} onInput={() => { setCount(box.current!.innerText.replace(/\n/g, '').length); setSaved(false); }} onPaste={(e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); }}>
            <h4>오늘 배운 것</h4><p>조사 <b>は</b>와 <b>が</b>는 이렇게 달라요.</p><ul><li>이미 아는 것은 は</li><li>새로 말하는 것은 が</li></ul>
          </div>
        </div>
        <div className="lf-foot"><span className="wc-muted" role="status">{locked ? '' : demo.is('error') ? '저장 안 됨' : saved ? '저장했어요' : '저장하는 중'}</span><span className="wc-muted">{count} / 1,000자</span></div>
      </div>
    </States>
  );
}

const CODE = ['# 정답률을 구한다', 'def rate(right, total):', '    if total == 0:', '        return None  # 아직 푼 문제가 없으면 0%라고 하지 않는다', '    return round(right / total * 100)', '', 'print(rate(17, 20))'];
/** 복사는 줄 번호를 빼고 담는다. 긴 줄은 칸 안에서만 민다. */
export function CodeBlock(_: P = {}) {
  const [wrap, setWrap] = useState(false);
  const [say, setSay] = useState('');
  const copy = async () => { try { await navigator.clipboard.writeText(CODE.join('\n')); setSay('복사했어요'); } catch { setSay('복사하지 못했어요. 글자를 직접 골라 주세요.'); } };
  return (
    <div className="wc lf">
      <figure className="lf-code">
        <figcaption><span>rate.py</span><button className="wc-btn is-text" aria-pressed={wrap} onClick={() => setWrap(!wrap)}>줄 바꿈</button><button className="wc-btn is-tonal" onClick={copy}><Icon name={say === '복사했어요' ? 'check' : 'content_copy'} size={18} />{say === '복사했어요' ? say : '복사'}</button></figcaption>
        <pre tabIndex={0} aria-label="rate.py 코드" data-wrap={wrap || undefined}><code>{CODE.map((l, i) => <span key={i} data-hot={i === 2 || undefined}><i aria-hidden="true">{i + 1}</i><span data-note={l.trim().startsWith('#') || undefined}>{l || ' '}{'\n'}</span></span>)}</code></pre>
      </figure>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const Corner = ({ s }: { s: CSSProperties }): ReactNode => <i style={s} />;
/** 권한을 묻기 전에 까닭을 알리고, 읽은 주소는 저절로 열지 않는다. */
export function QrScanner({ thumb = false, desktop = false }: P & { /** 컴퓨터에는 손전등이 없어 그림 파일로 읽는 길을 둔다. */ desktop?: boolean } = {}) {
  const [step, setStep] = useState<'ask' | 'scan' | 'found' | 'code'>(thumb ? 'scan' : 'ask');
  const [light, setLight] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  if (step === 'ask') return <div className="wc lf lf-mid"><Icon name="qr_code_scanner" size={56} /><h3>카메라로 QR을 읽어요</h3><p className="wc-muted">그림은 저장하지 않아요.</p><button className="wc-btn is-filled" onClick={() => setStep('scan')}>카메라 켜기</button><button className="wc-btn is-text" onClick={() => setStep('code')}>번호로 입력</button></div>;
  if (step === 'found') return <div className="wc lf lf-mid" role="status"><Icon name="link" size={40} /><p className="wc-muted">이 주소가 들어 있어요</p><h3>example.com</h3><p className="lf-url">https://example.com/event/2026</p><button className="wc-btn is-filled">열기</button><button className="wc-btn is-text" onClick={() => setStep('scan')}>다시 읽기</button></div>;
  if (step === 'code') return <form className="wc lf" onSubmit={(e) => { e.preventDefault(); if (/^\d{8}$/.test(code)) setStep('found'); else setError('번호는 숫자 8자리예요.'); }}><h3>번호로 입력</h3><label className="lf-num">QR 아래 번호 8자리<input className="wc-input" inputMode="numeric" maxLength={8} value={code} aria-invalid={!!error} onChange={(e) => { setCode(e.target.value); setError(''); }} /></label><p className="wc-error" role="alert">{error}</p><button className="wc-btn is-filled">확인</button><button type="button" className="wc-btn is-text" onClick={() => setStep('scan')}>카메라로 읽기</button></form>;
  return (
    <div className="wc lf">
      <div className="lf-cam" data-light={light || undefined}><div aria-hidden="true"><Icon name="qr_code_2" size={96} />{[{ top: 0, left: 0, borderWidth: '4px 0 0 4px' }, { top: 0, right: 0, borderWidth: '4px 4px 0 0' }, { bottom: 0, left: 0, borderWidth: '0 0 4px 4px' }, { bottom: 0, right: 0, borderWidth: '0 4px 4px 0' }].map((s, i) => <Corner key={i} s={s} />)}</div><p role="status">QR을 틀 안에 맞춰 주세요</p></div>
      <div className="wc-row lf-center">{desktop ? <label className="wc-btn is-outline lf-pick"><Icon name="image" size={18} />그림 파일에서 읽기<input className="wc-visually-hidden" type="file" accept="image/*" onChange={(e) => { if (e.target.files?.length) setStep('found'); }} /></label> : <button className="wc-btn is-outline" aria-pressed={light} onClick={() => setLight(!light)}><Icon name="flashlight_on" size={18} />손전등</button>}<button className="wc-btn is-outline" onClick={() => setStep('code')}>번호로 입력</button><button className="wc-btn is-tonal" onClick={() => setStep('found')}>읽힌 모습 보기</button></div>
    </div>
  );
}

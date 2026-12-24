import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { LoadError, Loading, Message, States, useDemoState } from './States';
import './common.css';
import './plus.css';

/*
 * WSDS 1.2.0 명세 가운데 일반 앱용 14종의 공통 예제.
 * 날짜와 값은 고정한 예시다. 색은 --ws-* 의미 색만 쓴다.
 */
type P = { thumb?: boolean };

const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const TODAY = new Date(2026, 11, 22);
const EVENTS: Record<string, string[]> = {
  '2026-12-3': ['N4 동사 복습'],
  '2026-12-10': ['모의시험', '오답 정리'],
  '2026-12-22': ['단어 20개', '스터디 모임'],
  '2026-12-25': ['쉬는 날'],
  '2027-1-4': ['새 단어장 시작'],
};
const keyOf = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** 월 격자 + 고른 날의 목록. 화살표는 하루·한 주, Page Up/Down 은 한 달. */
export function Calendar({ thumb = false }: P = {}) {
  const [day, setDay] = useState(TODAY);
  /** 보고 있는 달과 초점이 있는 날. 달을 넘겨도 고른 날은 그대로 둔다. */
  const [at, setAt] = useState(TODAY);
  const grid = useRef<HTMLDivElement>(null);
  const move = (next: Date, focus = false, pick = true) => {
    setAt(next);
    if (pick) setDay(next);
    if (focus) requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
  };
  const month = (n: number) => {
    const last = new Date(at.getFullYear(), at.getMonth() + n + 1, 0).getDate();
    return new Date(at.getFullYear(), at.getMonth() + n, Math.min(at.getDate(), last));
  };
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const next = step ? addDays(at, step) : e.key === 'PageUp' ? month(-1) : e.key === 'PageDown' ? month(1) : null;
    if (!next) return;
    e.preventDefault();
    move(next, true, !!step);
  };
  const first = new Date(at.getFullYear(), at.getMonth(), 1);
  const start = addDays(first, -first.getDay());
  const weeks = Math.ceil((first.getDay() + new Date(at.getFullYear(), at.getMonth() + 1, 0).getDate()) / 7);
  const list = EVENTS[keyOf(day)] ?? [];
  return (
    <div className="wc pl">
      <div className="wc-card pl-cal">
        <div className="pl-head">
          <button className="wc-icon-btn pl-icon" aria-label="이전 달" onClick={() => move(month(-1), false, false)}><Icon name="chevron_left" /></button>
          <h3 aria-live="polite">{at.getFullYear()}년 {at.getMonth() + 1}월</h3>
          <button className="wc-icon-btn pl-icon" aria-label="다음 달" onClick={() => move(month(1), false, false)}><Icon name="chevron_right" /></button>
        </div>
        <div ref={grid} role="grid" aria-label={`${at.getMonth() + 1}월 달력`} onKeyDown={onKey}>
          <div role="row" className="pl-week">{DOW.map((d) => <span key={d} role="columnheader">{d}</span>)}</div>
          {Array.from({ length: weeks }, (_, w) => (
            <div role="row" className="pl-week" key={w}>
              {DOW.map((_, i) => {
                const d = addDays(start, w * 7 + i);
                const n = EVENTS[keyOf(d)]?.length ?? 0;
                const on = keyOf(d) === keyOf(day);
                const today = keyOf(d) === keyOf(TODAY);
                return (
                  <button key={i} role="gridcell" aria-selected={on} tabIndex={keyOf(d) === keyOf(at) ? 0 : -1} data-today={today || undefined} data-out={d.getMonth() !== at.getMonth() || undefined}
                    aria-label={`${d.getMonth() + 1}월 ${d.getDate()}일 ${DOW[i]}요일${today ? ', 오늘' : ''}${n ? `, 일정 ${n}개` : ''}`} onClick={() => move(d)}>
                    {d.getDate()}
                    <i aria-hidden="true">{'•'.repeat(Math.min(n, 3))}</i>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {!thumb && (
        <section aria-live="polite">
          <h4>{day.getMonth() + 1}월 {day.getDate()}일</h4>
          {list.length ? <ul className="pl-plain">{list.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="wc-muted">일정이 없어요.</p>}
        </section>
      )}
    </div>
  );
}

/** 두 손잡이가 서로 넘지 않는 범위. 기본 range 두 개라 키보드가 그대로 된다. */
export function RangeSlider(_: P = {}) {
  const [lo, setLo] = useState(3);
  const [hi, setHi] = useState(7);
  const [last, setLast] = useState<'lo' | 'hi'>('hi');
  return (
    <div className="wc pl">
      <fieldset className="wc-card pl-range" style={{ '--lo': (lo - 1) / 9, '--hi': (hi - 1) / 9 } as CSSProperties}>
        <div className="pl-head"><legend>난이도</legend><output>{lo}~{hi}단계</output></div>
        <div className="pl-range-track">
          <input type="range" min={1} max={10} value={lo} aria-label="최소 난이도" aria-valuetext={`${lo}단계`} data-top={last === 'lo' || undefined}
            onChange={(e) => { setLast('lo'); setLo(Math.min(Number(e.target.value), hi)); }} />
          <input type="range" min={1} max={10} value={hi} aria-label="최대 난이도" aria-valuetext={`${hi}단계`} data-top={last === 'hi' || undefined}
            onChange={(e) => { setLast('hi'); setHi(Math.max(Number(e.target.value), lo)); }} />
        </div>
        <div className="pl-head wc-muted" aria-hidden="true"><span>1</span><span>10</span></div>
      </fieldset>
    </div>
  );
}

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const spoken = (s: number) => `${s >= 60 ? `${Math.floor(s / 60)}분 ` : ''}${s % 60}초`;

/** 끝나는 시각과 비교하는 카운트다운. 매초 읽지 않고 상태가 바뀔 때만 알린다. */
export function Timer({ thumb = false }: P = {}) {
  const total = 90;
  const [left, setLeft] = useState(thumb ? 62 : total);
  const [end, setEnd] = useState<number | null>(null);
  const [say, setSay] = useState('');
  useEffect(() => {
    if (end === null) return;
    const tick = setInterval(() => {
      const next = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) { setEnd(null); setSay('시간이 끝났어요.'); }
    }, 200);
    return () => clearInterval(tick);
  }, [end]);
  const running = end !== null;
  const toggle = () => {
    if (running) { setEnd(null); setSay(`일시정지, ${spoken(left)} 남음`); return; }
    const from = left || total;
    setLeft(from);
    setEnd(Date.now() + from * 1000);
    setSay('시작했어요.');
  };
  const state = left === 0 ? '끝' : running ? (left <= 10 ? '곧 끝나요' : '진행 중') : left === total ? '준비' : '일시정지';
  return (
    <div className="wc pl">
      <div className="wc-card pl-timer">
        <div role="timer" aria-label="집중 타이머" aria-live="off" className="pl-ring" data-ending={left <= 10 || undefined} style={{ '--v': left / total } as CSSProperties}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" pathLength={1} /><circle cx="50" cy="50" r="45" pathLength={1} className="is-on" /></svg>
          <strong aria-label={spoken(left)}>{mmss(left)}</strong>
          <span>{state}</span>
        </div>
        <div className="wc-row pl-center">
          <button className="wc-btn is-filled" onClick={toggle}><Icon name={running ? 'pause' : 'play_arrow'} size={20} filled />{running ? '일시정지' : left === 0 ? '다시 시작' : '시작'}</button>
          <button className="wc-btn is-text" disabled={!running && left === total} onClick={() => { setEnd(null); setLeft(total); setSay('처음으로 돌렸어요.'); }}>처음으로</button>
        </div>
        <span className="wc-visually-hidden" role="status">{say}</span>
      </div>
    </div>
  );
}

const MINUTES = Array.from({ length: 80 }, (_, i) => [0, 12, 0, 25, 40, 8, 18, 0, 33, 22, 5][(i * 7 + (i >> 2)) % 11]);
const levelOf = (m: number) => (m === 0 ? 0 : m < 10 ? 1 : m < 20 ? 2 : m < 30 ? 3 : 4);

/** 12주 × 7일. 전체가 탭 한 칸이고 화살표로 하루씩 옮긴다. */
export function Heatmap(_: P = {}) {
  const [at, setAt] = useState(79);
  const days = MINUTES.filter(Boolean).length;
  const date = addDays(TODAY, at - 79);
  const text = `${date.getMonth() + 1}월 ${date.getDate()}일, ${MINUTES[at] ? `${MINUTES[at]}분` : '기록 없음'}`;
  const go = (n: number) => setAt((v) => Math.max(0, Math.min(79, v + n)));
  return (
    <div className="wc pl">
      <div className="wc-card pl-heat">
        <h3>학습 기록</h3>
        <p>최근 12주 동안 {days}일 학습했어요.</p>
        <div className="pl-heat-grid" role="slider" tabIndex={0} aria-label="날짜별 학습 시간" aria-valuemin={1} aria-valuemax={80} aria-valuenow={at + 1} aria-valuetext={text}
          onKeyDown={(e) => {
            const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
            if (step) { e.preventDefault(); go(step); }
          }}>
          {MINUTES.map((m, i) => <i key={i} data-level={levelOf(m)} data-on={i === at || undefined} onClick={() => setAt(i)} />)}
        </div>
        <div className="pl-head">
          <button className="wc-icon-btn pl-icon" aria-label="이전 날" onClick={() => go(-1)}><Icon name="chevron_left" /></button>
          <strong>{text}</strong>
          <button className="wc-icon-btn pl-icon" aria-label="다음 날" disabled={at === 79} onClick={() => go(1)}><Icon name="chevron_right" /></button>
        </div>
        <p className="pl-legend wc-muted"><span>0분</span>{[0, 1, 2, 3, 4].map((l) => <i key={l} data-level={l} aria-hidden="true" />)}<span>30분 이상</span></p>
      </div>
    </div>
  );
}

/** 소리 재생 조작. 카탈로그에서는 소리 파일 없이 위치만 흐른다. */
export function AudioPlayer({ thumb = false }: P = {}) {
  const total = 48;
  const [at, setAt] = useState(thumb ? 17 : 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState('1');
  const [script, setScript] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setAt((v) => Math.min(total, v + Number(speed) / 4)), 250);
    return () => clearInterval(id);
  }, [playing, speed]);
  useEffect(() => { if (at >= total) setPlaying(false); }, [at]);
  const seek = (n: number) => setAt((v) => Math.max(0, Math.min(total, v + n)));
  const s = Math.floor(at);
  const demo = useDemoState(() => setPlaying(false));
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="소리" shape="text" title="듣기 3번. 역에서 길 묻기" />,
        error: <LoadError what="소리를" heading="듣기 3번. 역에서 길 묻기" retry={demo.back} />,
      }}>
      <div className="wc pl">
        <section className="wc-card pl-audio" aria-label="듣기 3번">
          <h3>듣기 3번. 역에서 길 묻기</h3>
          <input type="range" min={0} max={total} value={s} aria-label="재생 위치" aria-valuetext={`${spoken(s)} / ${spoken(total)}`} onChange={(e) => setAt(Number(e.target.value))} />
          <div className="pl-head wc-muted"><span>{mmss(s)}</span><span>{mmss(total)}</span></div>
          <div className="wc-row pl-center">
            <button className="wc-icon-btn pl-icon" aria-label="10초 뒤로" onClick={() => seek(-10)}><Icon name="replay_10" /></button>
            <button className="pl-play" aria-label={playing ? '일시정지' : '재생'} onClick={() => { if (at >= total) setAt(0); setPlaying(!playing); }}><Icon name={playing ? 'pause' : 'play_arrow'} size={32} filled /></button>
            <button className="wc-icon-btn pl-icon" aria-label="10초 앞으로" onClick={() => seek(10)}><Icon name="forward_10" /></button>
          </div>
          <div className="pl-head">
            <label className="pl-select">속도<select className="ws-select" value={speed} onChange={(e) => setSpeed(e.target.value)}>{['0.75', '1', '1.25', '1.5'].map((x) => <option key={x} value={x}>{x}배</option>)}</select></label>
            <button className="wc-btn is-text" aria-expanded={script} onClick={() => setScript(!script)}>대본 {script ? '접기' : '보기'}</button>
          </div>
          {script && <p lang="ja">すみません、駅はどこですか。まっすぐ行って、右です。</p>}
        </section>
      </div>
    </States>
  );
}

type Msg = { id: number; me?: boolean; text: string; time: string; failed?: boolean };

/** 같은 사람이 이어 말하면 이름을 한 번만 쓴다. 실패한 말은 남기고 다시 보내기를 둔다. */
export function ChatBubble(_: P = {}) {
  const [list, setList] = useState<Msg[]>([
    { id: 1, text: '오늘 몇 시에 모일까요?', time: '오후 2:10' },
    { id: 2, text: '저는 7시 이후가 좋아요.', time: '오후 2:10' },
    { id: 3, me: true, text: '7시 반 어때요?', time: '오후 2:12' },
    { id: 4, me: true, text: '장소는 지난번 카페로 해요.', time: '오후 2:13', failed: true },
  ]);
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    setList([...list, { id: list.length + 1, me: true, text: text.trim(), time: '방금' }]);
    setText('');
  };
  return (
    <div className="wc pl pl-chat">
      <ol role="log" aria-label="민지와 나눈 대화" className="pl-plain">
        {list.map((m, i) => (
          <li key={m.id} data-me={m.me || undefined}>
            {list[i - 1]?.me !== m.me || i === 0 ? <b className={m.me ? 'wc-visually-hidden' : undefined}>{m.me ? '나' : '민지'}</b> : <b className="wc-visually-hidden">{m.me ? '나' : '민지'}</b>}
            <p>{m.text}</p>
            {m.failed ? (
              <button className="wc-btn is-text pl-fail" onClick={() => setList(list.map((x) => (x.id === m.id ? { ...x, failed: false, time: '방금' } : x)))}>
                <Icon name="error" size={18} /> 보내지 못했어요. 다시 보내기
              </button>
            ) : <small className="wc-muted">{m.time}</small>}
          </li>
        ))}
      </ol>
      <form className="pl-send" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="메시지" placeholder="메시지 입력" />
        <button className="wc-icon-btn pl-icon" aria-label="보내기" disabled={!text.trim()}><Icon name="send" /></button>
      </form>
    </div>
  );
}

const CARDS = [
  { front: '咲く', back: '꽃이 피다', read: 'さく', ex: '桜が咲いた。 벚꽃이 피었다.' },
  { front: '迷う', back: '헤매다, 망설이다', read: 'まよう', ex: '道に迷った。 길을 헤맸다.' },
  { front: '届く', back: '닿다, 도착하다', read: 'とどく', ex: '荷物が届いた。 짐이 도착했다.' },
];

/** 누르면 뒤집히고, 뒤집은 다음에만 스스로 평가한다. 숨은 면은 보조기술에도 없다. */
export function FlashCard({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [back, setBack] = useState(thumb);
  const [known, setKnown] = useState(0);
  const card = useRef<HTMLButtonElement>(null);
  const c = CARDS[at];
  const grade = (ok: boolean) => {
    setKnown(known + (ok ? 1 : 0));
    setAt((at + 1) % CARDS.length);
    setBack(false);
    card.current?.focus();
  };
  return (
    <div className="wc pl pl-flash">
      <p className="wc-muted" role="status">{at + 1} / {CARDS.length} · 외운 단어 {known}개</p>
      <button ref={card} className="pl-card" data-back={back || undefined} onClick={() => setBack(!back)}>
        <span key={String(back)} className="pl-face">
          {back ? <><strong>{c.back}</strong><span lang="ja">{c.read}</span><span className="wc-muted">{c.ex}</span></> : <><strong className="is-big" lang="ja">{c.front}</strong><span className="wc-muted">눌러서 뜻 보기</span></>}
        </span>
      </button>
      <div className="pl-two">
        <button className="wc-btn is-outline" disabled={!back} onClick={() => grade(false)}>다시 볼래요</button>
        <button className="wc-btn is-filled" disabled={!back} onClick={() => grade(true)}>알아요</button>
      </div>
    </div>
  );
}

const TILES = [
  { name: '학습 시간', value: '42', unit: '분', delta: 12, base: '지난주보다', line: [3, 4, 3, 6, 5, 8, 9] },
  { name: '정답률', value: '86', unit: '%', delta: -3, base: '지난주보다', line: [9, 8, 9, 7, 8, 7, 6] },
  { name: '외운 단어', value: '128', unit: '개', delta: 20, base: '지난달보다', line: [1, 2, 4, 5, 6, 8, 9] },
  { name: '연속 학습', value: '', unit: '', delta: 0, base: '', line: [] },
];

/** 큰 숫자 + 단위 + 비교 기준. 값이 없으면 0 대신 글자로 알린다. */
export function StatTile({ thumb = false }: P = {}) {
  const demo = useDemoState();
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="학습 기록" shape="tiles" />,
      }}>
      <div className="wc pl">
        <dl className="pl-tiles">
          {TILES.map((t) => (
            <div key={t.name} className="wc-card">
              <dt>{t.name}</dt>
              {t.value ? (
                <dd>
                  <strong>{t.value}<small>{t.unit}</small></strong>
                  <span data-down={t.delta < 0 || undefined}><span aria-hidden="true">{t.delta < 0 ? '▼' : '▲'} {Math.abs(t.delta)}{t.unit}</span><span className="wc-visually-hidden">{t.base} {Math.abs(t.delta)}{t.unit} {t.delta < 0 ? '줄었어요' : '늘었어요'}</span></span>
                  <span className="wc-muted" aria-hidden="true">{t.base}</span>
                  <svg viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden="true"><polyline points={t.line.map((v, i) => `${i * 10},${20 - v * 2}`).join(' ')} /></svg>
                </dd>
              ) : <dd className="wc-muted">기록 없음</dd>}
            </div>
          ))}
        </dl>
      </div>
    </States>
  );
}

const PLANS = [
  { id: 'month', name: '월간', price: '2,900원', per: '1개월마다 자동 갱신', items: ['광고 제거', '모든 단어장'] },
  { id: 'year', name: '연간', price: '19,000원', per: '1년마다 자동 갱신', items: ['광고 제거', '모든 단어장', '오프라인 음성'], best: true },
  { id: 'life', name: '평생', price: '49,000원', per: '한 번만 결제', items: ['광고 제거', '모든 단어장', '오프라인 음성'] },
];

/** 라디오 카드. 미리 고르지 않고, 버튼에 고른 이름과 가격을 다시 적는다. */
export function PlanPicker({ thumb = false }: P = {}) {
  const [on, setOn] = useState(thumb ? 'year' : '');
  const [say, setSay] = useState('');
  const name = useId();
  const plan = PLANS.find((p) => p.id === on);
  return (
    <div className="wc pl">
      <fieldset className="pl-plans">
        <legend>요금제</legend>
        {PLANS.map((p) => (
          <label key={p.id} className="wc-card" data-on={on === p.id || undefined}>
            <input type="radio" name={name} checked={on === p.id} onChange={() => { setOn(p.id); setSay(''); }} />
            <span className="pl-plan">
              <span className="pl-head"><b>{p.name}</b>{p.best && <em>추천</em>}</span>
              <strong>{p.price}</strong>
              <span className="wc-muted">{p.per}</span>
              <span className="pl-items">{p.items.map((x) => <span key={x}><Icon name="check" size={18} />{x}</span>)}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <button className="wc-btn is-filled is-wide" disabled={!plan} onClick={() => setSay('예시 화면이라 결제하지 않아요.')}>{plan ? `${plan.name} ${plan.price} 결제하기` : '요금제를 골라 주세요'}</button>
      <p className="wc-muted">구독은 스토어의 구독 관리에서 언제든 해지할 수 있어요.</p>
      <p className="wc-muted" role="status">{say}</p>
    </div>
  );
}

/** 손잡이 끌기와 위·아래 버튼이 같은 일을 한다. 옮기면 순서를 알리고 되돌릴 수 있다. */
export function ReorderList(_: P = {}) {
  const [items, setItems] = useState(['N5 기초 한자', 'N4 동사', '계절 단어', '여행 회화']);
  const [before, setBefore] = useState<string[] | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const list = useRef<HTMLOListElement>(null);
  const move = (from: number, to: number, focus?: string) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    setBefore(items);
    setItems(next);
    setSay(`${items[from]}, ${items.length}개 중 ${to + 1}번째로 옮겼어요.`);
    if (focus) requestAnimationFrame(() => {
      const li = list.current?.children[to];
      (li?.querySelector<HTMLButtonElement>(`[data-dir="${focus}"]:not(:disabled)`) ?? li?.querySelector<HTMLButtonElement>('button:not(:disabled)'))?.focus();
    });
  };
  return (
    <div className="wc pl">
      <h3>학습 순서</h3>
      <ol ref={list} className="wc-card is-list pl-plain pl-reorder">
        {items.map((x, i) => (
          <li key={x} data-drag={drag === i || undefined} onDragOver={(e) => { if (drag !== null) e.preventDefault(); }} onDrop={(e) => { e.preventDefault(); if (drag !== null) move(drag, i); setDrag(null); }}>
            <span className="pl-grip" draggable aria-hidden="true" onDragStart={(e) => { e.dataTransfer.setData('text/plain', x); setDrag(i); }} onDragEnd={() => setDrag(null)}><Icon name="drag_indicator" /></span>
            <span>{x}</span>
            <button className="wc-icon-btn pl-icon" data-dir="up" aria-label={`${x} 위로 이동`} disabled={i === 0} onClick={() => move(i, i - 1, 'up')}><Icon name="arrow_upward" size={20} /></button>
            <button className="wc-icon-btn pl-icon" data-dir="down" aria-label={`${x} 아래로 이동`} disabled={i === items.length - 1} onClick={() => move(i, i + 1, 'down')}><Icon name="arrow_downward" size={20} /></button>
          </li>
        ))}
      </ol>
      <div className="pl-head"><span className="wc-muted" role="status">{say}</span>{before && <button className="wc-btn is-text" onClick={() => { setItems(before); setBefore(null); setSay('되돌렸어요.'); }}>되돌리기</button>}</div>
    </div>
  );
}

const MAKE: { icon: IconName; label: string }[] = [{ icon: 'edit', label: '직접 입력' }, { icon: 'photo_camera', label: '사진으로 추가' }, { icon: 'upload_file', label: '파일 가져오기' }];

/** 누르면 라벨이 있는 동작이 펼쳐지는 대표 버튼. */
export function SpeedDial({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(thumb);
  const [say, setSay] = useState('');
  const id = useId();
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, () => setOpen(false), { trap: false });
  return (
    <div className="wc pl pl-dial">
      <h3>단어장</h3>
      <p className="wc-muted" role="status">{say || '오른쪽 아래 버튼으로 단어를 추가해요.'}</p>
      {open && <div className="pl-dim" onClick={() => setOpen(false)} />}
      <div className="pl-dial-box">
        {open && (
          <div ref={ref} id={id} role="menu" aria-label="단어 추가" onKeyDown={(e) => { onKeyDown(e); rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' }); }}>
            {MAKE.map((m) => <button key={m.label} role="menuitem" onClick={() => { setOpen(false); setSay(`${m.label} 화면으로 이동해요.`); }}><Icon name={m.icon} />{m.label}</button>)}
          </div>
        )}
        <button className="pl-fab" aria-label={open ? '닫기' : '단어 추가'} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'add'} /></button>
      </div>
    </div>
  );
}

const PEOPLE = ['민지', '준호', '유나', '서준', '하린', '도윤', '지우'];

/** 겹친 이니셜 + "+N". 전체가 버튼 하나이고 누르면 이름 목록을 연다. */
export function AvatarGroup({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [open, setOpen] = useState(false);
  const show = 4;
  const rest = PEOPLE.length - show;
  return (
    <States demo={demo} thumb={thumb} show={{
        empty: <Message icon="group" heading="주말 스터디" title="아직 아무도 없어요" text="함께할 사람을 부르면 여기에 얼굴이 보여요." />,
      }}>
      <div className="wc pl">
        <div className="wc-card pl-people">
          <h3>주말 스터디</h3>
          <button className="pl-avatars" aria-expanded={open} aria-label={`참여자 ${PEOPLE.length}명: ${PEOPLE.slice(0, show).join(', ')} 외 ${rest}명`} onClick={() => setOpen(!open)}>
            {PEOPLE.slice(0, show).map((p, i) => <span key={p} data-tone={i}>{p.slice(0, 1)}</span>)}
            <span className="is-more">+{rest}</span>
          </button>
          {open && !thumb ? <ul className="pl-plain">{PEOPLE.map((p) => <li key={p}>{p}</li>)}</ul> : <p className="wc-muted">{PEOPLE.length}명이 함께해요. 누르면 모두 보여요.</p>}
        </div>
      </div>
    </States>
  );
}

const RULES: [string, (s: string) => boolean][] = [['10자 이상', (s) => s.length >= 10], ['숫자나 기호 포함', (s) => /[^A-Za-z가-힣\s]/.test(s)], ['이메일과 다르게', (s) => s.length > 0 && !s.includes('minji')]];

/** 조건을 먼저 보이고 채울 때마다 글자로 바꾼다. 붙여넣기를 막지 않는다. */
export function PasswordField({ thumb = false }: P = {}) {
  const [text, setText] = useState(thumb ? 'spring-1234' : '');
  const [show, setShow] = useState(false);
  const id = useId();
  const met = RULES.filter(([, f]) => f(text)).length;
  return (
    <div className="wc pl">
      <div className="wc-card pl-pass">
        <label htmlFor={id}>새 비밀번호</label>
        <div className="pl-field">
          <input id={id} type={show ? 'text' : 'password'} autoComplete="new-password" autoCapitalize="none" spellCheck={false} value={text} aria-describedby={`${id}-r`} onChange={(e) => setText(e.target.value)} />
          <button className="wc-icon-btn pl-icon" aria-label="비밀번호 보기" aria-pressed={show} onClick={() => setShow(!show)}><Icon name={show ? 'visibility_off' : 'visibility'} /></button>
        </div>
        <ul id={`${id}-r`} className="pl-plain">
          {RULES.map(([t, f]) => <li key={t} data-ok={f(text) || undefined}><Icon name={f(text) ? 'check_circle' : 'radio_button_unchecked'} size={20} filled={f(text)} />{t}<span className="wc-visually-hidden">{f(text) ? ', 충족' : ', 아직'}</span></li>)}
        </ul>
        <p role="status">{!text ? '' : met < 3 ? `조건 ${3 - met}개가 남았어요.` : text.length >= 14 ? '강도: 강함' : '강도: 보통. 더 길면 안전해요.'}</p>
      </div>
    </div>
  );
}

const REACT = [{ e: '👍', n: '좋아요', c: 12 }, { e: '🎉', n: '축하해요', c: 4 }, { e: '💪', n: '힘내요', c: 2 }, { e: '👀', n: '보고 있어요', c: 0 }, { e: '❤️', n: '사랑해요', c: 0 }];

/** 누르면 붙고 다시 누르면 빠지는 반응. 0이면 사라지고 추가 목록에서 다시 고른다. */
export function ReactionBar({ thumb = false }: P = {}) {
  const [mine, setMine] = useState<string[]>(['축하해요']);
  const [open, setOpen] = useState(thumb);
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open && !thumb, () => setOpen(false), { trap: false });
  const toggle = (n: string) => setMine((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]));
  const shown = REACT.map((r) => ({ ...r, c: r.c + (mine.includes(r.n) ? 1 : 0) }));
  return (
    <div className="wc pl">
      <article className="wc-card pl-post">
        <b>준호</b>
        <p>30일 연속 학습 성공했어요!</p>
        <div className="wc-row" role="group" aria-label="반응">
          {shown.filter((r) => r.c > 0).map((r) => <button key={r.n} className="pl-react" aria-pressed={mine.includes(r.n)} aria-label={`${r.n} ${r.c}개`} onClick={() => toggle(r.n)}><span aria-hidden="true">{r.e}</span>{r.c}</button>)}
          <button className="pl-react" aria-label="반응 추가" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="add_reaction" size={20} /></button>
        </div>
        {open && (
          <div ref={ref} className="pl-pick" role="group" aria-label="반응 고르기" onKeyDown={(e) => { onKeyDown(e); rovingKeyDown(e, { selector: 'button' }); }}>
            {REACT.map((r) => <button key={r.n} aria-label={r.n} aria-pressed={mine.includes(r.n)} onClick={() => { toggle(r.n); setOpen(false); }}>{r.e}</button>)}
          </div>
        )}
      </article>
    </div>
  );
}

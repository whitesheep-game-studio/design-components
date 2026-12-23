import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './learn.css';
import { josa } from './josa';

/*
 * WSDS 1.3.0 명세 가운데 학습 문제 5종과 게임 성장 5종의 공통 예제.
 * 문제·이름·수치는 만든 예시다. 획 자료는 이 예제를 위해 직접 그린 선이다.
 */
type P = { thumb?: boolean };

const OPTIONS = ['가다', '가고', '가서', '갔다'];
const ANSWER = 2;

/** 고르고 확인해야 채점한다. 결과는 글자로 함께 쓰고 초점을 풀이로 옮긴다. */
export function QuizQuestion({ thumb = false }: P = {}) {
  const [on, setOn] = useState<number | null>(thumb ? 1 : null);
  const [done, setDone] = useState(thumb);
  const [hint, setHint] = useState('');
  const why = useRef<HTMLDivElement>(null);
  const check = () => {
    if (on === null) return setHint('답을 먼저 골라 주세요.');
    setDone(true);
    setHint('');
    requestAnimationFrame(() => why.current?.focus());
  };
  return (
    <div className="wc ln" onKeyDown={(e) => { const i = Number(e.key) - 1; if (!done && OPTIONS[i]) { setOn(i); setHint(''); } }}>
      <p className="wc-muted">문제 3 / 20</p>
      <fieldset className="ln-quiz">
        <legend>빈칸에 알맞은 말을 고르세요.<br /><q>도서관에 ( ) 책을 읽었다.</q></legend>
        {OPTIONS.map((x, i) => {
          const mark = !done ? '' : i === ANSWER ? '정답' : i === on ? '내가 고른 답' : '';
          return (
            <label key={x} data-on={on === i || undefined} data-mark={mark || undefined}>
              <input type="radio" name={thumb ? 'quiz-thumb' : 'quiz'} checked={on === i} disabled={done} onChange={() => { setOn(i); setHint(''); }} />
              <span>{i + 1}. {x}</span>{mark && <em><Icon name={i === ANSWER ? 'check' : 'close'} size={18} />{mark}</em>}
            </label>
          );
        })}
      </fieldset>
      {done && !thumb && <div className="ln-why" ref={why} tabIndex={-1}><b>{on === ANSWER ? '맞았어요' : '틀렸어요'}</b><p>‘-아서/어서’는 앞의 일을 한 다음 그곳에서 뒤의 일을 할 때 써요.</p></div>}
      {!thumb && <button className="wc-btn is-filled" onClick={done ? () => { setDone(false); setOn(null); } : check}>{done ? '다시 풀기' : '확인'}</button>}
      <span className="wc-error" role="status">{hint}</span>
    </div>
  );
}

const PARTS = ['나는 매일 아침 ', ' 커피를 ', '.'];
const KEYS = ['따뜻한', '마신다'];
const BANK = ['마신다', '따뜻한', '먹는다', '가까운'];

/** 낱말을 누르면 지금 빈칸에 들어가고, 채운 빈칸을 누르면 돌아온다. */
export function Cloze({ thumb = false }: P = {}) {
  const [fill, setFill] = useState<(string | null)[]>(thumb ? ['따뜻한', null] : [null, null]);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const at = fill.indexOf(null);
  const put = (w: string) => { setFill(fill.map((x, i) => (i === at ? w : x))); setSay(`빈칸 ${at + 1}에 ${w}`); };
  const right = fill.filter((x, i) => x === KEYS[i]).length;
  return (
    <div className="wc ln">
      <p className="wc-muted">낱말을 골라 빈칸을 채우세요.</p>
      <p className="ln-cloze">
        {PARTS.map((t, i) => (
          <span key={i}>{t}{i < 2 && (
            <button data-at={at === i || undefined} data-ok={done ? fill[i] === KEYS[i] : undefined} disabled={done}
              aria-label={`빈칸 ${i + 1}, ${fill[i] ?? '비어 있음'}${done ? (fill[i] === KEYS[i] ? ', 맞음' : `, 틀림, 정답 ${KEYS[i]}`) : ''}`}
              onClick={() => { if (fill[i]) { setFill(fill.map((x, j) => (j === i ? null : x))); setSay(`빈칸 ${josa(String(i + 1), '을/를')} 비웠어요.`); } }}>
              {fill[i] ?? i + 1}{done && (fill[i] === KEYS[i] ? ' ✓' : ` ✕ → ${KEYS[i]}`)}
            </button>
          )}</span>
        ))}
      </p>
      <div className="wc-row" role="group" aria-label="낱말">{BANK.map((w) => <button key={w} className="wc-btn is-outline" disabled={done || at < 0 || fill.includes(w)} onClick={() => put(w)}>{w}</button>)}</div>
      {!thumb && <button className="wc-btn is-filled" onClick={() => {
        if (done) { setFill([null, null]); setDone(false); setSay(''); }
        else if (at >= 0) setSay(`빈칸 ${josa(String(at + 1), '이/가')} 남았어요.`);
        else { setDone(true); setSay(`2개 가운데 ${right}개 맞았어요.`); }
      }}>{done ? '다시 풀기' : '확인'}</button>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const LEFT = ['도서관', '시장', '병원'];
const RIGHT: [string, number][] = [['약을 받는 곳', 2], ['책을 빌리는 곳', 0], ['물건을 사는 곳', 1]];

/** 양쪽에서 하나씩 누른다. 맞은 짝에는 같은 번호를 붙인다. */
export function MatchPairs({ thumb = false }: P = {}) {
  const [l, setL] = useState<number | null>(null);
  const [r, setR] = useState<number | null>(null);
  const [ok, setOk] = useState<number[]>(thumb ? [0] : []);
  const [say, setSay] = useState('');
  const pick = (a: number | null, b: number | null) => {
    if (a === null || b === null) { setL(a); setR(b); return; }
    const hit = RIGHT[b][1] === a;
    if (hit) setOk([...ok, a]);
    setSay(hit ? (ok.length === 2 ? '모두 맞췄어요!' : `맞았어요. ${2 - ok.length}쌍 남았어요.`) : `${LEFT[a]}의 짝이 아니에요. 다시 골라 보세요.`);
    setL(null);
    setR(null);
  };
  const cell = (label: string, id: number, on: boolean, press: () => void) => {
    const n = ok.indexOf(id) + 1;
    return <button key={label} aria-pressed={on} disabled={n > 0} aria-label={n ? `${label}, 짝 ${n}` : label} data-ok={n > 0 || undefined} onClick={press}>{n > 0 && <i aria-hidden="true">{n}</i>}{label}</button>;
  };
  return (
    <div className="wc ln">
      <p className="wc-muted">낱말과 뜻을 하나씩 누르세요.</p>
      <div className="ln-pairs">
        <div role="group" aria-label="낱말">{LEFT.map((x, i) => cell(x, i, l === i, () => pick(l === i ? null : i, r)))}</div>
        <div role="group" aria-label="뜻">{RIGHT.map(([x, id], i) => cell(x, id, r === i, () => pick(l, r === i ? null : i)))}</div>
      </div>
      <span role="status">{say}</span>
      {ok.length === 3 && <button className="wc-btn is-tonal" onClick={() => { setOk([]); setSay(''); }}>다시 하기</button>}
    </div>
  );
}

type Mark = ['same' | 'wrong' | 'missing', string];
/** 가장 긴 공통 부분을 기준으로 틀린 글자와 빠진 글자를 가른다. */
export function compareText(typed: string, answer: string): Mark[] {
  const a = [...typed];
  const b = [...answer];
  const t = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const out: Mark[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { out.push(['same', a[i]]); i++; j++; }
    else if (i < a.length && (j >= b.length || t[i + 1][j] >= t[i][j + 1])) out.push(['wrong', a[i++]]);
    else out.push(['missing', b[j++]]);
  }
  return out;
}
const SENTENCE = '내일은 비가 와요';

/** 소리는 앱이 재생한다. 이 예제는 들은 횟수와 비교만 보인다. */
export function Dictation({ thumb = false }: P = {}) {
  const [heard, setHeard] = useState(0);
  const [slow, setSlow] = useState(false);
  const [text, setText] = useState(thumb ? '내일은 비 와요' : '');
  const [done, setDone] = useState(thumb);
  const [err, setErr] = useState('');
  const strip = (x: string) => x.replace(/\s+/g, '');
  const marks = compareText(strip(text), strip(SENTENCE));
  const n = (k: Mark[0]) => marks.filter((m) => m[0] === k).length;
  const all = strip(SENTENCE).length;
  return (
    <div className="wc ln">
      <div className="ln-listen">
        <button className="wc-btn is-tonal" onClick={() => setHeard(heard + 1)}><Icon name="volume_up" />듣기</button>
        <button className="wc-btn is-text" aria-pressed={slow} onClick={() => setSlow(!slow)}>천천히</button>
        <span className="wc-muted" role="status">{heard ? `${heard}번 들었어요${slow ? ' · 천천히' : ''}` : ''}</span>
      </div>
      <label className="ln-field"><span>들은 문장</span><input value={text} readOnly={done} autoComplete="off" autoCorrect="off" spellCheck={false} aria-invalid={err ? true : undefined} onChange={(e) => { setText(e.target.value); setErr(''); }} /></label>
      <p className="wc-muted">띄어쓰기와 문장부호는 채점하지 않아요.</p>
      {done && (
        <div className="ln-why">
          <p className="ln-diff" aria-hidden="true">{marks.map(([k, c], i) => (k === 'same' ? <span key={i}>{c}</span> : k === 'wrong' ? <del key={i}>{c}</del> : <ins key={i}>{c}</ins>))}</p>
          <p role="status"><b>{n('same') === all && !n('wrong') ? '모두 맞았어요' : `${all}자 가운데 ${n('same')}자 맞음`}</b>{n('missing') > 0 && ` · 빠진 글자 ${n('missing')}개`}{n('wrong') > 0 && ` · 틀린 글자 ${n('wrong')}개`}</p>
          <p>정답: {SENTENCE}</p>
        </div>
      )}
      {!thumb && <button className="wc-btn is-filled" onClick={() => { if (done) { setDone(false); setText(''); } else if (!text.trim()) setErr('들은 문장을 써 주세요.'); else setDone(true); }}>{done ? '다시 쓰기' : '확인'}</button>}
      <span className="wc-error" role="alert">{err}</span>
    </div>
  );
}

type Pt = [number, number];
const STROKES: { d: Pt[]; way: string }[] = [
  { d: [[18, 36], [82, 36]], way: '가로, 왼쪽에서 오른쪽' },
  { d: [[50, 12], [50, 90]], way: '세로, 위에서 아래' },
  { d: [[48, 38], [36, 58], [16, 74]], way: '왼쪽 아래로 삐침' },
  { d: [[52, 38], [64, 58], [86, 74]], way: '오른쪽 아래로 파임' },
];
const line = (d: Pt[]) => `M${d.map((p) => p.join(' ')).join('L')}`;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** 보기는 버튼으로 한 획씩, 따라 쓰기는 시작점과 방향만 너그럽게 본다. */
export function StrokeWriter({ thumb = false }: P = {}) {
  const [n, setN] = useState(thumb ? 2 : 0);
  const [trace, setTrace] = useState(false);
  const [pen, setPen] = useState<Pt[]>([]);
  const [miss, setMiss] = useState(0);
  const [say, setSay] = useState('');
  const next = STROKES[n];
  const at = (e: PointerEvent<SVGSVGElement>): Pt => {
    const b = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100];
  };
  const end = () => {
    if (!pen.length || !next) return;
    const good = dist(pen[0], next.d[0]) < 22 && dist(pen[pen.length - 1], next.d[next.d.length - 1]) < 22;
    setPen([]);
    if (good) { setN(n + 1); setMiss(0); setSay(n === 3 ? '다 썼어요!' : `${n + 1}획 좋아요.`); }
    else { setMiss(miss + 1); setSay(`${n + 1}획은 ${next.way}예요.`); }
  };
  const go = (to: number) => { setN(to); setSay(to ? `4획 가운데 ${to}획, ${STROKES[to - 1].way}` : ''); };
  return (
    <div className="wc ln">
      <div className="ln-between"><h3>木 <span className="wc-muted">나무 목</span></h3><span>{n} / 4획</span></div>
      <svg className="ln-write" viewBox="0 0 100 100" role="img" aria-label={`木, 4획 가운데 ${n}획까지`} data-trace={trace || undefined}
        onPointerDown={(e) => { if (!trace || !next) return; e.currentTarget.setPointerCapture(e.pointerId); setPen([at(e)]); }}
        onPointerMove={(e) => { if (pen.length) { const p = at(e); setPen((s) => [...s, p]); } }} onPointerUp={end} onPointerCancel={() => setPen([])}>
        <path className="ln-guide" d="M50 0V100M0 50H100" />
        {STROKES.map((s, i) => <path key={i} className={i < n ? 'ln-ink' : 'ln-model'} d={line(s.d)} />)}
        {next && (!trace || miss >= 3) && <path className="ln-next" d={line(next.d)} />}
        {next && <g className="ln-start"><circle cx={next.d[0][0]} cy={next.d[0][1]} r="5" /><text x={next.d[0][0]} y={next.d[0][1] + 2.6}>{n + 1}</text></g>}
        {pen.length > 1 && <path className="ln-ink" d={line(pen)} />}
      </svg>
      {!thumb && (
        <>
          <div className="wc-row"><button className="wc-btn is-outline" disabled={!n} onClick={() => go(n - 1)}>이전 획</button><button className="wc-btn is-tonal" disabled={n === 4} onClick={() => go(n + 1)}>다음 획</button><button className="wc-btn is-text" aria-pressed={trace} onClick={() => { setTrace(!trace); setN(0); setMiss(0); setSay(trace ? '' : '번호가 있는 곳에서 시작하세요.'); }}>따라 쓰기</button></div>
          <span role="status">{say}</span>
        </>
      )}
    </div>
  );
}

type Skill = { name: string; icon: IconName; x: number; y: number; max: number; need?: number; text: string };
const TREE: Skill[] = [
  { name: '불씨', icon: 'local_fire_department', x: 50, y: 14, max: 1, text: '작은 불을 피워요.' },
  { name: '화염구', icon: 'bolt', x: 22, y: 50, max: 2, need: 0, text: '불덩이를 던져요.' },
  { name: '온기', icon: 'favorite', x: 78, y: 50, max: 2, need: 0, text: '곁에 있으면 회복해요.' },
  { name: '불기둥', icon: 'star', x: 22, y: 86, max: 1, need: 1, text: '넓은 곳을 태워요.' },
];

/** 누르면 고르기만 한다. 점수는 배우기를 눌러야 쓴다. */
export function SkillTree({ thumb = false }: P = {}) {
  const [lv, setLv] = useState([1, 0, 0, 0]);
  const [on, setOn] = useState(1);
  const [pt, setPt] = useState(2);
  const [say, setSay] = useState('');
  const open = (i: number) => TREE[i].need === undefined || lv[TREE[i].need!] > 0;
  const state = (i: number) => (lv[i] >= TREE[i].max ? '다 배움' : !open(i) ? `잠김, ${TREE[TREE[i].need!].name} 필요` : lv[i] ? '더 배울 수 있음' : '배울 수 있음');
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const from = TREE[on];
    const to = TREE.map((s, i) => ({ i, along: (s.x - from.x) * d[0] + (s.y - from.y) * d[1], off: Math.abs((s.x - from.x) * d[1]) + Math.abs((s.y - from.y) * d[0]) })).filter((s) => s.along > 0).sort((a, b) => a.along + a.off - b.along - b.off)[0];
    if (!to) return;
    setOn(to.i);
    e.currentTarget.querySelectorAll('button')[to.i].focus();
  };
  const s = TREE[on];
  const can = open(on) && lv[on] < s.max && pt > 0;
  return (
    <div className="wc ln">
      <div className="ln-between"><h3>불 기술</h3><b>남은 점수 {pt}</b></div>
      <div className="ln-tree" role="group" aria-label="기술" onKeyDown={key}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{TREE.map((t, i) => t.need !== undefined && <line key={i} x1={TREE[t.need].x} y1={TREE[t.need].y} x2={t.x} y2={t.y} data-open={open(i) || undefined} />)}</svg>
        {TREE.map((t, i) => (
          <button key={t.name} style={{ left: `${t.x}%`, top: `${t.y}%` }} tabIndex={on === i ? 0 : -1} aria-pressed={on === i} data-got={lv[i] > 0 || undefined} data-lock={!open(i) || undefined} aria-label={`${t.name}, ${t.max}단계 중 ${lv[i]}단계, ${state(i)}`} onClick={() => setOn(i)}>
            <Icon name={open(i) ? t.icon : 'lock'} size={24} filled /><small>{lv[i]}/{t.max}</small>
          </button>
        ))}
      </div>
      <div className="wc-card ln-detail"><b>{s.name}</b><p>{s.text}</p><p className="wc-muted">{state(on)}</p>
        {!thumb && <div className="wc-row"><button className="wc-btn is-filled" disabled={!can} onClick={() => { setLv(lv.map((x, i) => (i === on ? x + 1 : x))); setPt(pt - 1); setSay(`${s.name} ${lv[on] + 1}단계를 배웠어요.`); }}>배우기 · 1점</button><button className="wc-btn is-text" disabled={pt === 2} onClick={() => { setLv([1, 0, 0, 0]); setPt(2); setSay('처음으로 되돌렸어요.'); }}>되돌리기</button></div>}
      </div>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const GOALS = [
  { name: '등대', shape: '■', x: 160, y: -130 },
  { name: '상인', shape: '▲', x: -30, y: 25 },
];
const WAYS = ['북쪽', '북동쪽', '동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽'];

/** 위가 북쪽. 밖에 있는 목표는 가장자리에 붙이고 방향과 거리를 글자로 쓴다. */
export function Minimap({ thumb = false }: P = {}) {
  const [me, setMe] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const list = GOALS.map((g) => {
    const dx = g.x - me.x;
    const dy = g.y - me.y;
    const d = Math.hypot(dx, dy);
    const far = d * zoom > 60;
    const k = far ? 60 / d : zoom;
    return { ...g, px: dx * k, py: dy * k, far, d: Math.round(d), way: WAYS[Math.round((Math.atan2(dx, -dy) / Math.PI) * 4 + 8) % 8] };
  });
  return (
    <div className="wc ln">
      <div className="ln-mapbox">
        <svg className="ln-minimap" viewBox="-75 -75 150 150" role="img" aria-label={`미니맵. ${list.map((g) => `${g.name}, ${g.way}, ${g.d}미터`).join('. ')}`}>
          <circle r="72" />
          <g className="ln-land" transform={`scale(${zoom}) translate(${-me.x} ${-me.y})`}><path d="M-60 40Q-10 10 20 -20T170 -140" /></g>
          <text className="ln-north" y="-56">북</text>
          {list.map((g) => <text key={g.name} x={g.px} y={g.py + 5} data-far={g.far || undefined}>{g.shape}</text>)}
          <path className="ln-me" d="M0 -9L7 8L0 4L-7 8Z" />
        </svg>
        <ul>{list.map((g) => <li key={g.name}><b>{g.shape} {g.name}</b><span className="wc-muted">{g.way} {g.d}m</span></li>)}</ul>
      </div>
      {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => setMe(me.x >= 120 ? { x: 0, y: 0 } : { x: me.x + 40, y: me.y - 32 })}>{me.x >= 120 ? '처음 자리로' : '등대 쪽으로 걷기'}</button><button className="wc-btn is-text" aria-label="지도 확대" disabled={zoom >= 2} onClick={() => setZoom(zoom * 2)}>확대</button><button className="wc-btn is-text" aria-label="지도 축소" disabled={zoom <= 0.5} onClick={() => setZoom(zoom / 2)}>축소</button></div>}
    </div>
  );
}

const RECIPES: { name: string; icon: IconName; need: [string, number][] }[] = [
  { name: '등불', icon: 'lightbulb', need: [['나무', 2], ['기름', 1]] },
  { name: '다리', icon: 'construction', need: [['나무', 8], ['밧줄', 3]] },
];

/** 재료마다 필요한 수와 가진 수를 보인다. 만들 수 있는 만큼만 고른다. */
export function CraftingPanel({ thumb = false }: P = {}) {
  const [bag, setBag] = useState<Record<string, number>>({ 나무: 5, 기름: 3, 밧줄: 3 });
  const [on, setOn] = useState(0);
  const [want, setWant] = useState(1);
  const [say, setSay] = useState('');
  const r = RECIPES[on];
  const max = Math.min(...r.need.map(([k, n]) => Math.floor(bag[k] / n)));
  const n = Math.max(1, Math.min(want, max));
  const make = () => {
    if (!max) return setSay(`${r.need.filter(([k, c]) => bag[k] < c).map(([k, c]) => `${k} ${c - bag[k]}개`).join(', ')}가 모자라요.`);
    setBag(r.need.reduce((b, [k, c]) => ({ ...b, [k]: b[k] - c * n }), bag));
    setSay(`${r.name} ${n}개를 만들었어요.`);
    setWant(1);
  };
  return (
    <div className="wc ln">
      <div className="ln-recipes" role="group" aria-label="만들 것">{RECIPES.map((x, i) => <button key={x.name} aria-pressed={on === i} onClick={() => { setOn(i); setWant(1); setSay(''); }}><Icon name={x.icon} size={28} />{x.name}</button>)}</div>
      <div className="wc-card ln-detail">
        <b>{r.name} 재료</b>
        <ul>{r.need.map(([k, c]) => { const lack = c * n - bag[k]; return <li key={k} data-lack={lack > 0 || undefined} aria-label={`${k}, ${c * n}개 필요, ${bag[k]}개 있음${lack > 0 ? `, ${lack}개 모자람` : ''}`}><span>{k}</span>{lack > 0 && <em>{lack}개 모자람</em>}<b>{bag[k]} / {c * n}</b></li>; })}</ul>
        {!thumb && (
          <div className="ln-between">
            <span className="ln-count" role="group" aria-label="만들 개수"><button className="wc-icon-btn" aria-label="개수 줄이기" disabled={n <= 1} onClick={() => setWant(n - 1)}><Icon name="remove" /></button><b>{n}</b><button className="wc-icon-btn" aria-label="개수 늘리기" disabled={n >= max} onClick={() => setWant(n + 1)}><Icon name="add" /></button></span>
            <button className={`wc-btn ${max ? 'is-filled' : 'is-outline'}`} onClick={make}>만들기</button>
          </div>
        )}
      </div>
      <span role="status">{say}</span>
    </div>
  );
}

type Feat = { name: string; text: string; now: number; max: number; icon: IconName; reward?: string; day?: string };
const FEATS: Feat[] = [
  { name: '첫 등대', text: '등대 하나 밝히기', now: 1, max: 1, icon: 'lightbulb', reward: '보석 30개' },
  { name: '일주일 연속', text: '7일 이어서 하기', now: 5, max: 7, icon: 'local_fire_department' },
  { name: '수집가', text: '물건 20개 모으기', now: 20, max: 20, icon: 'inventory_2', day: '12월 18일' },
];

/** 카드 하나를 한 번에 읽는다. 받을 보상은 카드 안에서 받는다. */
export function AchievementCard({ thumb = false }: P = {}) {
  const [got, setGot] = useState(false);
  const list = FEATS.map((f, i) => (i === 0 && got ? { ...f, reward: undefined, day: '12월 22일' } : f));
  return (
    <div className="wc ln">
      <div className="ln-between"><h3>업적</h3><span className="wc-muted">2 / 4 · 숨은 업적 1개</span></div>
      <ul className="ln-feats">
        {list.map((f) => {
          const state = f.reward ? '보상 받을 수 있음' : f.day ? `${f.day} 이룸` : '진행 중';
          return (
            <li key={f.name} className="wc-card" data-done={f.now >= f.max || undefined}>
              <span className="ln-medal" aria-hidden="true"><Icon name={f.icon} size={28} filled={f.now >= f.max} /></span>
              <div><b>{f.name}</b><p className="wc-muted">{f.text}</p>
                <progress max={f.max} value={f.now} aria-label={f.name} />
                <p className="ln-between"><span>{state}</span><b>{f.now} / {f.max}</b></p>
                {f.reward && !thumb && <button className="wc-btn is-filled" aria-label={`${f.name} 보상 받기, ${f.reward}`} onClick={() => setGot(true)}>{f.reward} 받기</button>}
              </div>
            </li>
          );
        })}
      </ul>
      <span className="wc-muted" role="status">{got ? '보석 30개를 받았어요.' : ''}</span>
    </div>
  );
}

const GIFTS = [10, 10, 20, 20, 30, 30, 100];

/** 하루를 쉬어도 이어서 받는다. 받을 수 있는 칸과 버튼은 하나뿐이다. */
export function AttendanceReward({ thumb = false }: P = {}) {
  const [got, setGot] = useState(2);
  const [ready, setReady] = useState(true);
  const after = useRef<HTMLParagraphElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!ready) after.current?.focus();
  }, [ready]);
  return (
    <div className="wc ln">
      <div><h3>7일 출석 보상</h3><p className="wc-muted">하루를 쉬어도 이어서 받아요. 12월 31일까지</p></div>
      <ol className="ln-days">
        {GIFTS.map((g, i) => {
          const state = i < got ? '받음' : i === got && ready ? '오늘' : '';
          return <li key={i} data-state={state || undefined} aria-label={`${i + 1}일째, 보석 ${g}개${state === '오늘' ? ', 오늘 받을 수 있음' : state ? `, ${state}` : ''}`}><small>{i + 1}일째</small><Icon name={i < got ? 'check_circle' : 'diamond'} size={24} filled /><b>{g}</b><em>{state}</em></li>;
        })}
      </ol>
      {ready ? <button className="wc-btn is-filled" onClick={() => { setGot(got + 1); setReady(false); }}>보석 {GIFTS[got]}개 받기</button> : (
        <p ref={after} tabIndex={-1}>보석 {GIFTS[got - 1]}개를 받았어요. {got < 7 ? '다음 보상은 내일 0시부터예요.' : '모두 받았어요!'}</p>
      )}
      {!ready && !thumb && <button className="wc-btn is-text" onClick={() => { if (got === 7) setGot(0); setReady(true); }}>{got === 7 ? '처음부터 보기' : '다음 날 보기'}</button>}
    </div>
  );
}

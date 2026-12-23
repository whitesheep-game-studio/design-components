import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { Loading, States, useDemoState } from './States';
import './common.css';
import './game.css';
import { josa } from './josa';

/*
 * WSDS 1.2.0 명세 가운데 게임 화면용 10종의 공통 예제.
 * 이름과 수치는 만든 예시다. 색은 --ws-* 의미 색만 쓴다. 게임에서는 게임 테마의 같은 토큰으로 바꾼다.
 */
type P = { thumb?: boolean };
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const LINES = [
  { who: '촌장', text: '어서 오게. 숲 너머 등대의 불이 사흘째 꺼져 있네.' },
  { who: '촌장', text: '자네가 가서 살펴봐 주겠나?', choices: ['제가 가 볼게요.', '먼저 준비할게요.'] },
  { who: '', text: '촌장이 낡은 등불을 건넸다.' },
];

/** 한 번 누르면 전체 표시, 다시 누르면 다음. 보조기술에는 완성된 문장을 한 번만 알린다. */
export function DialogueBox({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(thumb ? 99 : 0);
  const [log, setLog] = useState(false);
  const line = LINES[at];
  const done = shown >= line.text.length;
  useEffect(() => {
    if (done) return;
    if (reduced()) { setShown(line.text.length); return; }
    const id = setInterval(() => setShown((n) => n + 1), 35);
    return () => clearInterval(id);
  }, [done, line]);
  const go = () => { setAt((at + 1) % LINES.length); setShown(0); };
  return (
    <div className="wc gm gm-scene">
      <div className="gm-row-end">
        <button className="wc-btn is-tonal" aria-expanded={log} onClick={() => setLog(!log)}>지난 대사</button>
      </div>
      {log && <ol className="wc-card gm-plain">{LINES.slice(0, at + 1).map((l) => <li key={l.text}>{l.who && <b>{l.who}: </b>}{l.text}</li>)}</ol>}
      <section className="gm-talk" aria-label="대화">
        {line.who && <b className="gm-name">{line.who}</b>}
        <p aria-hidden="true">{line.text.slice(0, shown)}<span className="gm-ghost">{line.text.slice(shown)}</span></p>
        <p className="wc-visually-hidden" role="status">{line.who && `${line.who}: `}{line.text}</p>
        {done && line.choices ? (
          <div className="gm-choices">{line.choices.map((c) => <button key={c} className="wc-btn is-outline" onClick={go}>{c}</button>)}</div>
        ) : (
          <button className="wc-btn is-text gm-next" onClick={() => (done ? go() : setShown(line.text.length))}>{done ? '다음' : '모두 보기'}<Icon name="arrow_drop_down" /></button>
        )}
      </section>
    </div>
  );
}

type Item = { name: string; icon: IconName; n: number; rare?: boolean; text: string };
const BAG: (Item | null)[] = [
  { name: '회복 물약', icon: 'science', n: 3, text: '체력을 30 회복해요.' },
  { name: '등불', icon: 'lightbulb', n: 1, rare: true, text: '어두운 곳을 밝혀요.' },
  { name: '열쇠', icon: 'key', n: 1, text: '등대 문을 열어요.' },
  { name: '허브', icon: 'eco', n: 12, text: '물약 재료예요.' },
  ...Array<null>(8).fill(null),
];
const COLS = 4;

/** 고르면 아래에 설명과 할 수 있는 일을 보인다. 옮기기는 끌기 대신 칸을 골라 놓는다. */
export function InventoryGrid({ thumb = false }: P = {}) {
  const [bag, setBag] = useState(BAG);
  const [on, setOn] = useState(1);
  const [moving, setMoving] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const item = bag[on];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLS, ArrowDown: COLS }[e.key];
    const next = on + (step ?? 0);
    if (!step || next < 0 || next >= bag.length) return;
    e.preventDefault();
    setOn(next);
    e.currentTarget.querySelectorAll('button')[next].focus();
  };
  const pick = (i: number) => {
    setOn(i);
    if (moving === null) return;
    const next = [...bag];
    [next[moving], next[i]] = [next[i], next[moving]];
    setBag(next);
    setSay(`${josa(bag[moving]!.name, '을/를')} ${i + 1}번 칸으로 옮겼어요.`);
    setMoving(null);
  };
  return (
    <div className="wc gm">
      <div className="gm-head"><h3>가방</h3><span className="wc-muted">{bag.filter(Boolean).length} / {bag.length}칸</span></div>
      <div className="gm-bag" role="grid" aria-label="가방" onKeyDown={onKey}>
        {[0, 1, 2].map((r) => (
          <div role="row" key={r}>
            {bag.slice(r * COLS, r * COLS + COLS).map((x, c) => {
              const i = r * COLS + c;
              return (
                <button key={i} role="gridcell" aria-selected={on === i} tabIndex={on === i ? 0 : -1} data-rare={x?.rare || undefined} aria-label={x ? `${x.name}, ${x.n}개${x.rare ? ', 희귀' : ''}` : `빈 칸 ${i + 1}`} onClick={() => pick(i)}>
                  {x && <><Icon name={x.icon} size={28} />{x.n > 1 && <small>{x.n}</small>}{x.rare && <i aria-hidden="true">★</i>}</>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="wc-card gm-detail">
        {item ? (
          <>
            <b>{item.name}{item.rare && ' · 희귀 ★'}</b>
            <p>{moving !== null ? '놓을 칸을 골라 주세요.' : item.text}</p>
            {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay(`${josa(item.name, '을/를')} 사용했어요.`)}>사용</button><button className="wc-btn is-text" aria-pressed={moving !== null} onClick={() => setMoving(moving === null ? on : null)}>{moving === null ? '옮기기' : '취소'}</button></div>}
          </>
        ) : <p className="wc-muted">빈 칸이에요.</p>}
      </div>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

/** 막대는 바로 줄고 줄어든 구간은 천천히 따라온다. 낮음은 글자로도 알린다. */
export function ResourceBar({ thumb = false }: P = {}) {
  const [hp, setHp] = useState(thumb ? 20 : 70);
  const [mp, setMp] = useState(3);
  const low = hp <= 25;
  return (
    <div className="wc gm">
      <div className="wc-card gm-hud">
        <div className="gm-head"><span><Icon name="favorite" size={20} filled /> 체력{low && <em>{hp ? '낮음' : '없음'}</em>}</span><b>{hp} / 100</b></div>
        <div className="gm-bar" role="meter" aria-label="체력" aria-valuemin={0} aria-valuemax={100} aria-valuenow={hp} aria-valuetext={`${hp} / 100${low ? ', 낮음' : ''}`}><i style={{ width: `${hp}%` }} /><i style={{ width: `${hp}%` }} /></div>
        <div className="gm-head"><span><Icon name="bolt" size={20} filled /> 기력</span><b>{mp} / 5</b></div>
        <div className="gm-cells" role="meter" aria-label="기력" aria-valuemin={0} aria-valuemax={5} aria-valuenow={mp} aria-valuetext={`${mp} / 5`}>{[0, 1, 2, 3, 4].map((i) => <i key={i} data-on={i < mp || undefined} />)}</div>
        <span className="wc-visually-hidden" role="status">{hp === 0 ? '체력이 없어요.' : low ? '체력이 낮아요.' : ''}</span>
      </div>
      <div className="wc-row">
        <button className="wc-btn is-tonal" disabled={!hp} onClick={() => setHp(Math.max(0, hp - 25))}>피해 25</button>
        <button className="wc-btn is-tonal" disabled={hp === 100} onClick={() => setHp(Math.min(100, hp + 30))}>회복 30</button>
        <button className="wc-btn is-text" onClick={() => setMp((mp + 5) % 6)}>기력 쓰기</button>
      </div>
    </div>
  );
}

const SKILLS: { name: string; icon: IconName; cool: number; cost: number }[] = [
  { name: '베기', icon: 'swords', cool: 1, cost: 0 },
  { name: '화염구', icon: 'local_fire_department', cool: 5, cost: 2 },
  { name: '방패', icon: 'shield', cool: 8, cost: 1 },
  { name: '회복', icon: 'healing', cool: 10, cost: 4 },
];

/** 대기 중에도 초점을 받고, 누르면 남은 시간을 알린다. 자원 부족은 다른 글자로 보인다. */
export function SkillSlot({ thumb = false }: P = {}) {
  const [left, setLeft] = useState<number[]>(thumb ? [0, 3, 0, 0] : [0, 0, 0, 0]);
  const [mp, setMp] = useState(3);
  const [say, setSay] = useState('');
  const busy = left.some((x) => x > 0);
  useEffect(() => {
    if (!busy || thumb) return;
    const id = setInterval(() => setLeft((l) => l.map((x) => Math.max(0, Math.round((x - 0.1) * 10) / 10))), 100);
    return () => clearInterval(id);
  }, [busy, thumb]);
  const use = (i: number) => {
    const s = SKILLS[i];
    if (left[i] > 0) return setSay(`${s.name}: ${Math.ceil(left[i])}초 남았어요.`);
    if (s.cost > mp) return setSay(`${s.name}: 기력이 모자라요.`);
    setMp(mp - s.cost);
    setLeft(left.map((x, j) => (j === i ? s.cool : x)));
    setSay(`${s.name} 사용!`);
  };
  return (
    <div className="wc gm" onKeyDown={(e) => { const i = Number(e.key) - 1; if (SKILLS[i] && !e.repeat) use(i); }}>
      <div className="gm-head"><h3>기술</h3><span>기력 {mp} / 5</span></div>
      <div className="gm-skills" role="toolbar" aria-label="기술" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button' })}>
        {SKILLS.map((s, i) => {
          const wait = left[i] > 0;
          const poor = s.cost > mp;
          return (
            <button key={s.name} aria-disabled={wait || poor} data-poor={poor || undefined} aria-label={`${s.name}, ${i + 1}번 키${wait ? `, ${Math.ceil(left[i])}초 남음` : poor ? ', 기력 부족' : ''}`} onClick={() => use(i)}>
              <span className="gm-slot"><Icon name={s.icon} size={28} />{wait && <span className="gm-cool" style={{ background: `conic-gradient(transparent ${360 - (left[i] / s.cool) * 360}deg, var(--ws-scrim) 0)` }}><b>{Math.ceil(left[i])}</b></span>}<kbd>{i + 1}</kbd></span>
              <small>{poor && !wait ? '기력 부족' : s.name}</small>
            </button>
          );
        })}
      </div>
      <div className="gm-head"><span className="wc-muted" role="status">{say || '눌러서 써 보세요.'}</span><button className="wc-btn is-text" onClick={() => { setMp(5); setSay('기력을 채웠어요.'); }}>기력 채우기</button></div>
    </div>
  );
}

/** 목표마다 현재 수와 목표 수. 바뀐 줄만 알리고 모두 끝나면 완료를 보인다. */
export function QuestTracker({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(true);
  const [n, setN] = useState(3);
  const [say, setSay] = useState('');
  const goals = [{ t: '촌장과 이야기하기', c: 1, m: 1 }, { t: '버섯 모으기', c: n, m: 5 }];
  const all = goals.every((g) => g.c >= g.m);
  const demo = useDemoState(() => setN(3));
  const lost = demo.is('failed');
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc gm">
        <section className="wc-card gm-quest" aria-label="진행 중인 임무">
          <button className="gm-head gm-fold" aria-expanded={open} onClick={() => setOpen(!open)}><b>{all ? '✓ ' : ''}꺼진 등대{lost ? ' 실패' : all ? ' 완료' : ''}</b><Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} /></button>
          {open && <ul className="gm-plain">{goals.map((g) => <li key={g.t} data-done={g.c >= g.m || undefined}><Icon name={g.c >= g.m ? 'check_circle' : 'radio_button_unchecked'} size={20} filled={g.c >= g.m} /><span>{g.t}</span><b aria-label={`${g.m}개 중 ${g.c}개`}>{g.c}/{g.m}</b></li>)}</ul>}
          {open && <p className="wc-muted">{lost ? '해가 져서 끝났어요. 보상은 받지 못했어요.' : '보상: 보석 30개'}</p>}
          <span className="wc-visually-hidden" role="status">{say}</span>
        </section>
        {lost ? <button key="again" className="wc-btn is-tonal" onClick={() => { demo.back(); setN(0); setSay('임무를 처음부터 다시 해요.'); }}><Icon name="replay" size={18} />다시 도전</button> : <button key="pick" className="wc-btn is-tonal" disabled={n >= 5} onClick={() => { setN(n + 1); setSay(n + 1 >= 5 ? '임무를 모두 끝냈어요.' : `버섯 모으기, 5개 중 ${n + 1}개`); }}>버섯 하나 줍기</button>}
      </div>
    </States>
  );
}

const STAGES = [{ n: '숲 입구', s: 3 }, { n: '버섯 길', s: 2 }, { n: '낡은 다리', s: 0 }, { n: '등대 앞', s: -1 }, { n: '등대 꼭대기', s: -1 }];

/** 순서 목록으로 읽히는 스테이지 길. 잠긴 곳을 누르면 여는 조건을 알린다. */
export function StageMap({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  return (
    <div className="wc gm">
      <h3>1장. 꺼진 등대</h3>
      <ol className="gm-plain gm-map">
        {STAGES.map((x, i) => {
          const state = x.s > 0 ? 'clear' : x.s === 0 ? 'now' : 'lock';
          return (
            <li key={x.n} data-state={state}>
              <button aria-current={state === 'now' ? 'step' : undefined} aria-disabled={state === 'lock' || undefined} aria-label={`${i + 1}단계 ${x.n}, ${state === 'clear' ? `끝냄, 별 ${x.s}개` : state === 'now' ? '지금 할 단계' : '잠김'}`}
                onClick={() => setSay(state === 'lock' ? `${josa(STAGES[i - 1].n, '을/를')} 끝내면 열려요.` : `${x.n} 단계를 시작해요.`)}>
                {state === 'lock' ? <Icon name="lock" size={22} /> : i + 1}
              </button>
              <span><b>{x.n}</b><small>{state === 'clear' ? '★'.repeat(x.s) + '☆'.repeat(3 - x.s) : state === 'now' ? '지금 여기' : '잠김'}</small></span>
            </li>
          );
        })}
      </ol>
      {!thumb && <p className="wc-muted" role="status">{say || '단계를 골라 주세요.'}</p>}
    </div>
  );
}

const REWARDS: { icon: IconName; name: string; n: number }[] = [{ icon: 'diamond', name: '보석', n: 30 }, { icon: 'science', name: '물약', n: 2 }, { icon: 'star', name: '경험치', n: 120 }];

/** 보상 창. 초점은 받기 버튼, 연출은 짧고 움직임 줄이기면 없다. */
export function RewardPopup({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(thumb);
  const [got, setGot] = useState(false);
  const close = useCallback(() => { setOpen(false); setGot(true); }, []);
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, close);
  const id = useId();
  return (
    <div className="wc gm gm-stagebox">
      <h3>숲 입구</h3>
      <p role="status">{got ? '보상을 받았어요: 보석 30개, 물약 2개, 경험치 120.' : '스테이지를 끝냈어요.'}</p>
      <button className="wc-btn is-filled" onClick={() => setOpen(true)}>보상 보기</button>
      {open && (
        <div className="gm-dim">
          <div ref={ref} role="dialog" aria-modal="true" aria-label="스테이지 완료" aria-describedby={id} className="gm-reward" onKeyDown={onKeyDown}>
            <Icon name="trophy" size={48} filled />
            <h3>스테이지 완료!</h3>
            <ul id={id} className="gm-plain">{REWARDS.map((r, i) => <li key={r.name} style={{ animationDelay: `${i * 150}ms` }}><Icon name={r.icon} size={32} filled /><span>{r.name}</span><b>{r.n}개</b></li>)}</ul>
            <button className="wc-btn is-filled is-wide" onClick={close}>받기</button>
          </div>
        </div>
      )}
    </div>
  );
}

const BOARD = { week: [['하린', 2140, 0], ['준호', 1980, 1], ['민지', 1640, -1], ['나', 1280, 2], ['유나', 1190, -1], ['서준', 960, 0]], all: [['준호', 18200, 0], ['하린', 17950, 0], ['유나', 12100, 1], ['민지', 11840, -1], ['서준', 9020, 1], ['나', 8760, -1]] } as Record<string, [string, number, number][]>;

/** 순위표. 내 줄은 "나"로 쓰고 아래에 한 번 더 고정한다. */
export function Leaderboard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [tab, setTab] = useState('week');
  const rows = BOARD[tab];
  const me = rows.findIndex((r) => r[0] === '나');
  const move = (d: number) => (d === 0 ? '변화 없음' : `${Math.abs(d)}계단 ${d > 0 ? '올라감' : '내려감'}`);
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="학습 순위" shape="list" title="학습 순위" />,
      }}>
      <div className="wc gm">
        <div className="gm-head"><h3>학습 순위</h3><div className="wc-row" role="group" aria-label="기간">{[['week', '이번 주'], ['all', '전체']].map(([k, t]) => <button key={k} className="wc-btn is-text" aria-pressed={tab === k} onClick={() => setTab(k)}>{t}</button>)}</div></div>
        <p className="wc-muted">{tab === 'week' ? '일요일 자정에 끝나요.' : '처음부터 모은 점수예요.'}</p>
        <table className="wc-card is-list gm-board" aria-label={`학습 순위, ${tab === 'week' ? '이번 주' : '전체'}`}>
          <thead className="wc-visually-hidden"><tr><th scope="col">순위</th><th scope="col">이름</th><th scope="col">변화</th><th scope="col">점수</th></tr></thead>
          <tbody>
            {rows.map(([n, s, d], i) => (
              <tr key={n} data-me={n === '나' || undefined}><td data-top={i < 3 || undefined}>{i + 1}</td><td>{n}</td><td data-dir={Math.sign(d)}><span aria-hidden="true">{d === 0 ? '–' : `${d > 0 ? '▲' : '▼'}${Math.abs(d)}`}</span><span className="wc-visually-hidden">{move(d)}</span></td><td>{s.toLocaleString('ko-KR')}</td></tr>
            ))}
          </tbody>
        </table>
        {!thumb && <p className="gm-me" role="status">내 순위 <b>{me + 1}위</b> · {rows[me][1].toLocaleString('ko-KR')}점</p>}
      </div>
    </States>
  );
}

/** 끌거나 방향키로 움직이는 조이스틱. 가운데 15%는 움직임으로 보지 않는다. */
export function VirtualJoystick(_: P = {}) {
  const [v, setV] = useState({ x: 0, y: 0 });
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const now = useRef(v);
  now.current = v;
  const live = v.x !== 0 || v.y !== 0;
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setPos((p) => ({ x: Math.max(4, Math.min(96, p.x + now.current.x * 2)), y: Math.max(8, Math.min(92, p.y + now.current.y * 3)) })), 40);
    return () => clearInterval(id);
  }, [live]);
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2 - 24);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2 - 24);
    const len = Math.hypot(x, y);
    setV(len < 0.15 ? { x: 0, y: 0 } : { x: x / Math.max(1, len), y: y / Math.max(1, len) });
  };
  const stop = () => setV({ x: 0, y: 0 });
  const KEYS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const dir = !live ? '멈춤' : [v.y < -0.4 ? '위' : v.y > 0.4 ? '아래' : '', v.x < -0.4 ? '왼쪽' : v.x > 0.4 ? '오른쪽' : ''].filter(Boolean).join(' ');
  return (
    <div className="wc gm">
      <div className="gm-field" aria-hidden="true"><i style={{ left: `${pos.x}%`, top: `${pos.y}%` }} /></div>
      <div className="gm-pad">
        <div className="gm-stick" role="application" tabIndex={0} aria-label="이동. 끌거나 방향키를 누르세요." data-on={live || undefined}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e); }} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e); }} onPointerUp={stop} onPointerCancel={stop} onBlur={stop}
          onKeyDown={(e) => { const k = KEYS[e.key]; if (k) { e.preventDefault(); setV({ x: k[0], y: k[1] }); } }} onKeyUp={(e) => { if (KEYS[e.key]) stop(); }}>
          <i style={{ transform: `translate(${v.x * 36}px, ${v.y * 36}px)` }} />
        </div>
        <p><b>{dir}</b><span className="wc-muted">세기 {Math.round(Math.hypot(v.x, v.y) * 100)}%</span></p>
      </div>
    </div>
  );
}

const short = (n: number) => (n >= 10000 ? `${Math.floor(n / 1000) / 10}만` : n.toLocaleString('ko-KR'));

/** 재화 알약. 줄인 수는 눌러서 전체 수를 보고, 변화는 한 번만 알린다. */
export function CurrencyBar({ thumb = false }: P = {}) {
  const [coin, setCoin] = useState(123400);
  const [gem, setGem] = useState(1280);
  const [full, setFull] = useState(false);
  const [say, setSay] = useState('');
  const show = (n: number) => (full ? n.toLocaleString('ko-KR') : short(n));
  return (
    <div className="wc gm">
      <div className="gm-wallet" role="group" aria-label="가진 재화">
        <button aria-pressed={full} aria-label={`코인 ${coin.toLocaleString('ko-KR')}개`} onClick={() => setFull(!full)}><Icon name="paid" size={22} filled />{show(coin)}</button>
        <span><button aria-pressed={full} aria-label={`보석 ${gem.toLocaleString('ko-KR')}개`} onClick={() => setFull(!full)}><Icon name="diamond" size={22} filled />{show(gem)}</button><button aria-label="보석 얻기" onClick={() => { setGem(gem + 30); setSay('보석 30개를 얻었어요.'); }}><Icon name="add" size={20} /></button></span>
      </div>
      {!thumb && (
        <div className="wc-card gm-buy">
          <b>등불 강화</b>
          <p>코인 5,000개를 써요. 쓰고 나면 {Math.max(0, coin - 5000).toLocaleString('ko-KR')}개가 남아요.</p>
          <button className="wc-btn is-filled" disabled={coin < 5000} onClick={() => { setCoin(coin - 5000); setSay('코인 5,000개를 썼어요.'); }}>강화하기</button>
        </div>
      )}
      <p className="wc-muted" role="status">{say}</p>
    </div>
  );
}

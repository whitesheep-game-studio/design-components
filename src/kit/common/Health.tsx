import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Pick, Say } from './Place';
import { Mark } from './People';
import { Count } from './Stock';
import './common.css';
import './study.css';
import './ops.css';

/*
 * WSDS 1.11.0 건강·운동 8종.
 * 값과 약 이름은 모두 지어낸 예시다. 병을 판단하거나 먹는 양을 바꾸지 않는다.
 */
type P = { thumb?: boolean };
const n0 = (n: number) => n.toLocaleString('ko-KR');

/* ── 오늘 활동 ── */

/** 값마다 남은 만큼을 글로 쓴다. 쉬는 날을 정해도 이어 온 날이 끊기지 않는다. */
export function ActivitySummary({ thumb = false }: P = {}) {
  const [goal, setGoal] = useState(8000);
  const [rest, setRest] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const rows = [{ name: '걸음', v: 6240, max: goal, unit: '걸음' }, { name: '움직인 시간', v: 32, max: 30, unit: '분' }];
  const week: [string, number | null][] = [['목', 7100], ['금', 8300], ['토', null], ['일', 0], ['월', 5200], ['화', 9000], ['오늘', 6240]];
  return (
    <div className="wc ai">
      <AiHead title={rest ? '오늘은 쉬는 날' : '오늘 활동'} sub="시계에서 오후 2시 10분에 받은 값" />
      {rows.map((r) => <section key={r.name} className="ai-answer" aria-labelledby={id + r.name}><h4 id={id + r.name}>{r.name}</h4><p className="op-value"><strong>{n0(r.v)}</strong>{r.unit}</p><div className="st-line" role="meter" aria-labelledby={id + r.name} aria-valuemin={0} aria-valuemax={r.max} aria-valuenow={Math.min(r.v, r.max)} aria-valuetext={`${n0(r.v)}${r.unit}, 목표 ${n0(r.max)}${r.unit}`}><i style={{ width: `${Math.min(100, (r.v / r.max) * 100)}%` }} /></div><p className="wc-muted">{rest ? '쉬는 날에는 목표를 세지 않아요.' : r.v >= r.max ? `목표 ${n0(r.max)}${josa(r.unit, '을/를')} 채웠어요` : `목표 ${n0(r.max)}${r.unit}까지 ${n0(r.max - r.v)}${r.unit}`}</p></section>)}
      <section><h4>이번 주 걸음</h4><ul className="st-days op-week-bar">{week.map(([d, v]) => <li key={d}><small>{v === null ? '기록 없음' : n0(v)}</small>{v !== null && <i style={{ height: `${Math.max(3, v / 100)}px` }} />}<span>{d}</span></li>)}</ul></section>
      <div className="wc-row"><button className="wc-btn is-outline" aria-pressed={rest} onClick={() => { setRest(!rest); setSay(rest ? '쉬는 날을 거뒀어요.' : '이어 온 12일은 그대로예요.'); }}>{rest ? '쉬는 날 거두기' : '오늘은 쉬기'}</button><button className="wc-btn is-text" disabled={goal <= 2000} onClick={() => { setGoal(goal - 1000); setSay(`목표를 ${n0(goal - 1000)}걸음으로 낮췄어요.`); }}>목표 1,000걸음 낮추기</button></div>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 운동 기록 ── */

/** 지난번 값을 채워 둔다. 세트를 끝내면 쉬는 시간이 시작한다. */
export function WorkoutLog({ thumb = false }: P = {}) {
  const [sets, setSets] = useState([{ kg: 20, n: 10, done: true }, { kg: 20, n: 10, done: false }, { kg: 20, n: 8, done: false }]);
  const [rest, setRest] = useState(0);
  const [say, setSay] = useState('');
  const until = useRef(0);
  const at = sets.findIndex((s) => !s.done);
  useTick(rest > 0, 500, () => { const l = Math.max(0, Math.ceil((until.current - Date.now()) / 1000)); setRest(l); if (l === 0) setSay('다 쉬었어요. 다음 세트를 시작하세요.'); });
  const change = (i: number, v: Partial<(typeof sets)[number]>) => setSets(sets.map((s, x) => (x === i ? { ...s, ...v } : s)));
  const finish = () => { change(at, { done: true }); if (at < sets.length - 1) { until.current = Date.now() + 60000; setRest(60); } setSay(at < sets.length - 1 ? '1분 쉬어요.' : '다 했어요. 기록을 저장했어요.'); };
  return (
    <div className="wc ai">
      <AiHead title="덤벨 들기" sub="지난번 20kg로 10번씩 3세트" />
      <ol className="op-cards">{sets.map((s, i) => <li key={i} className="ai-answer" data-now={i === at || undefined}>
        <div className="ai-head"><b>{i + 1}세트</b>{s.done ? <><Mark state="ok" icon="check">{`${s.kg}kg · ${s.n}번`}</Mark><button className="wc-btn is-outline" aria-label={`${i + 1}세트 고치기`} onClick={() => { change(i, { done: false }); setRest(0); setSay(`${i + 1}세트를 다시 열었어요.`); }}>고치기</button></> : i !== at ? <span className="wc-muted">{s.kg}kg · {s.n}번</span> : null}</div>
        {i === at && <><div className="op-pair"><div><small>무게 (kg)</small><Count label="무게" unit="kg" value={s.kg} onSet={(kg) => change(i, { kg })} /></div><div><small>횟수</small><Count label="횟수" unit="번" value={s.n} onSet={(n) => change(i, { n })} /></div></div><button className="wc-btn is-filled op-big" onClick={finish}>{i + 1}세트 끝</button></>}
      </li>)}</ol>
      {rest > 0 && <section className="ai-box"><span className="ai-grow"><b role="timer">{rest}초 쉬기</b></span><button className="wc-btn is-outline" onClick={() => { setRest(0); setSay('쉬기를 건너뛰었어요.'); }}>건너뛰기</button></section>}
      {!thumb && <p className="wc-muted">아프면 멈추세요. 쓰는 대로 저장돼요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 구간 타이머 ── */

const PLAN = [{ k: 'ready', name: '준비', s: 5 }, ...[1, 2, 3].flatMap((r) => [{ k: 'work', name: '움직이기', s: 30, r }, ...(r < 3 ? [{ k: 'rest', name: '쉬기', s: 15, r }] : [])])] as { k: string; name: string; s: number; r?: number }[];

/** 끝나는 시각으로 센다. 바뀌기 3초 앞에 글로도 알린다. */
export function IntervalTimer({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState(PLAN[0].s * 1000);
  const [on, setOn] = useState(false);
  const [sound, setSound] = useState(true);
  const end = useRef(0);
  const done = at >= PLAN.length;
  const now = PLAN[Math.min(at, PLAN.length - 1)];
  useTick(on, 200, () => {
    let i = at;
    while (i < PLAN.length && Date.now() >= end.current) { i += 1; if (i < PLAN.length) end.current += PLAN[i].s * 1000; }
    if (i !== at) setAt(i);
    if (i >= PLAN.length) { setOn(false); setLeft(0); } else setLeft(end.current - Date.now());
  });
  const sec = Math.ceil(left / 1000);
  const next = PLAN[at + 1];
  const play = () => { if (on) { setLeft(Math.max(0, end.current - Date.now())); setOn(false); } else { end.current = Date.now() + left; setOn(true); } };
  const reset = () => { setAt(0); setLeft(PLAN[0].s * 1000); setOn(false); };
  return (
    <div className="wc ai">
      <section className="ai-answer op-round" data-kind={done ? 'done' : now.k}>
        <h3>{done ? '다 했어요' : now.name}</h3>
        <span className="wc-visually-hidden" role="status">{done ? '다 했어요' : on && sec <= 3 && next ? `곧 ${next.name}` : now.name}</span>
        {!done && <p className="op-sec" role="timer" aria-label={`${now.name} ${sec}초 남음`}>{sec}</p>}
        <p>{done ? '30초씩 3번 움직였어요' : on && sec <= 3 && next ? `곧 ${next.name}` : now.r ? `3번 가운데 ${now.r}번째${now.r === 3 ? ' · 마지막이에요' : ''}` : '자세를 잡아 주세요'}</p>
      </section>
      <div className="wc-row op-center">{done ? <button className="wc-btn is-filled op-big" onClick={reset}>다시 하기</button> : <><button className="wc-btn is-filled op-big" onClick={play}>{on ? '멈추기' : at === 0 && left === PLAN[0].s * 1000 ? '시작하기' : '이어 하기'}</button><button className="wc-btn is-text" onClick={reset}>처음부터</button></>}</div>
      {!thumb && <label className="wc-row st-switch"><input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} />바뀌기 3초 앞에 소리로 알리기 (예시라 소리는 안 나요)</label>}
    </div>
  );
}

/* ── 몸의 수치 그림 ── */

const BP: [string, number | null, number | null, string][] = [['17일', 124, 80, '기기'], ['18일', 128, 82, '기기'], ['19일', null, null, ''], ['20일', 126, 81, '직접 씀'], ['21일', 138, 88, '기기'], ['22일', 130, 84, '기기'], ['23일', 127, 81, '기기']];

/** 범위를 누가 정했는지 쓴다. 비는 날은 잇지 않는다. */
export function VitalsChart({ thumb = false }: P = {}) {
  const [at, setAt] = useState(6);
  const [table, setTable] = useState(false);
  const x = (i: number) => 24 + i * 46;
  const y = (v: number) => 150 - (v - 60) * 1.5;
  const path = (k: 1 | 2) => BP.reduce((d, r, i) => (r[k] === null ? d : `${d}${i === 0 || BP[i - 1][k] === null ? 'M' : 'L'}${x(i)} ${y(r[k] as number)}`), '');
  const [d, hi, lo, by] = BP[at];
  return (
    <div className="wc ai">
      <AiHead title="혈압" sub="맞출 범위 110~130 · 진료하는 분이 정했어요"><button className="ai-chip" aria-pressed={table} onClick={() => setTable(!table)}>표로 보기</button></AiHead>
      <section className="ai-answer"><p className="op-value"><strong>{hi === null ? '재지 않았어요' : `${hi} / ${lo}`}</strong>{hi !== null && 'mmHg'}</p><p className="wc-muted">12월 {d}{by && ` · ${by === '기기' ? '기기가 잰 값' : '직접 쓴 값'}`}</p>{hi !== null && hi > 130 && <p className="ai-warn"><Icon name="info" size={18} />정한 범위보다 높아요. 쉬었다가 다시 재 보고, 걱정되면 진료를 받으세요.</p>}</section>
      {table ? <table className="st-table"><caption className="wc-visually-hidden">날마다 잰 혈압</caption><thead><tr><th scope="col">날</th><th scope="col">위</th><th scope="col">아래</th><th scope="col">어떻게</th></tr></thead><tbody>{BP.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1] ?? '없음'}</td><td>{r[2] ?? '없음'}</td><td>{r[3] || '없음'}</td></tr>)}</tbody></table> : <>
        <svg className="op-chart" viewBox="0 0 320 170" role="img" aria-label="이레 동안의 혈압. 21일에만 위 혈압이 범위보다 높고, 19일은 재지 않았어요."><rect x="0" width="320" y={y(130)} height={y(110) - y(130)} className="op-range" /><text x="4" y={y(130) - 5}>130</text><text x="4" y={y(110) + 14}>110</text>{([1, 2] as const).map((k) => <g key={k} data-k={k}><path d={path(k)} />{BP.map((r, i) => r[k] !== null && (r[3] === '기기' ? <circle key={i} cx={x(i)} cy={y(r[k] as number)} r={i === at ? 7 : 4.5} /> : <rect key={i} x={x(i) - 5} y={y(r[k] as number) - 5} width="10" height="10" />))}</g>)}</svg>
        <div className="op-dates" role="group" aria-label="날 고르기">{BP.map((r, i) => <button key={r[0]} aria-pressed={at === i} aria-label={`12월 ${r[0]}`} onClick={() => setAt(i)}>{r[0].replace('일', '')}</button>)}</div>
        {!thumb && <p className="wc-muted">동그라미는 기기가 잰 값, 네모는 직접 쓴 값이에요.</p>}</>}
    </div>
  );
}

/* ── 약 먹는 때 ── */

const PILLS = [{ id: 'm', when: '아침', at: '오전 8시', name: '하양 알약', how: '1알 · 밥 먹고', state: 'missed' }, { id: 'n', when: '점심', at: '오후 1시', name: '노랑 알약', how: '1알 · 밥 먹고', state: 'due', left: '3일 치 남았어요' }, { id: 'e', when: '저녁', at: '오후 7시', name: '하양 알약', how: '1알 · 밥 먹고', state: 'later' }];

/** 두 번 적히지 않는다. 놓친 약을 두 배로 먹으라고 하지 않는다. */
export function MedicationSchedule({ thumb = false }: P = {}) {
  const [took, setTook] = useState<Record<string, string>>({});
  const [skip, setSkip] = useState<string[]>([]);
  const [hide, setHide] = useState(true);
  const [say, setSay] = useState('');
  return (
    <div className="wc ai">
      <AiHead title="오늘 먹을 약" sub="12월 23일 수요일 · 오후 1시 5분" />
      <ul className="op-cards">{PILLS.map((p) => { const ok = took[p.id]; const no = skip.includes(p.id); return (
        <li key={p.id} className="ai-answer" data-now={(p.state === 'due' && !ok && !no) || undefined}>
          <div className="ai-head"><div><small>{p.when} · {p.at}</small><b>{p.name}</b><small>{p.how}{p.left && ` · ${p.left}`}</small></div>
            {ok ? <><Mark state="ok" icon="check">{`${ok}에 먹음`}</Mark><button className="wc-btn is-text" aria-label={`${p.when} ${p.name} 되돌리기`} onClick={() => { const t = { ...took }; delete t[p.id]; setTook(t); setSay('먹은 기록을 되돌렸어요.'); }}>되돌리기</button></>
              : no ? <><Mark icon="remove">안 먹음</Mark><button className="wc-btn is-text" aria-label={`${p.when} ${p.name} 되돌리기`} onClick={() => { setSkip(skip.filter((s) => s !== p.id)); setSay('기록을 되돌렸어요.'); }}>되돌리기</button></>
                : p.state === 'later' ? <Mark icon="schedule">아직이에요</Mark> : p.state === 'due' ? <button className="wc-btn is-filled" aria-label={`${p.when} ${p.name} 먹었어요`} onClick={() => { setTook({ ...took, [p.id]: '오후 1시 5분' }); setSay('오후 1시 5분에 먹었다고 적었어요.'); }}>먹었어요</button> : <Mark state="warn" icon="warning">적지 않았어요</Mark>}</div>
          {p.state === 'missed' && !ok && !no && <><p>놓쳤다면 두 배로 먹지 마세요. 약 설명서를 보거나 약사에게 물어보세요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setTook({ ...took, [p.id]: '오전 8시' }); setSay('오전 8시에 먹었다고 적었어요.'); }}>제때 먹었어요</button><button className="wc-btn is-text" onClick={() => { setSkip([...skip, p.id]); setSay('안 먹었다고 적었어요.'); }}>안 먹었어요</button></div></>}
        </li>); })}</ul>
      <label className="wc-row st-switch"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} />알림에 약 이름 숨기기</label>
      {!thumb && <p className="wc-muted">잠금 화면에는 "{hide ? '먹을 때가 됐어요' : '노랑 알약 1알 먹을 때예요'}"라고 보여요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 식사 기록 ── */

const FOODS: Record<string, number> = { 김밥: 420, 달걀: 80, 사과: 95, 된장국: 60 };

/** 숫자는 숨겨 두고 본인이 켠다. 안 적은 끼니를 굶었다고 하지 않는다. */
export function MealLog({ thumb = false }: P = {}) {
  const [meals, setMeals] = useState<Record<string, string[]>>({ 아침: ['달걀', '사과'], 점심: [], 저녁: [] });
  const [at, setAt] = useState('점심');
  const [word, setWord] = useState('');
  const [num, setNum] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const add = (f: string) => { const name = f.trim(); if (!name) return; setMeals({ ...meals, [at]: [...meals[at], name] }); setWord(''); setSay(`${at}에 ${josa(name, '을/를')} 적었어요.`); };
  const all = Object.values(meals).flat();
  return (
    <div className="wc ai">
      <AiHead title="오늘 먹은 것" sub={num ? `적은 것만 더하면 어림잡아 ${n0(all.reduce((s, f) => s + (FOODS[f] ?? 0), 0))}kcal` : '먹은 것만 가볍게 적어요'}><button className="ai-chip" aria-pressed={num} onClick={() => setNum(!num)}>숫자 보기</button></AiHead>
      {Object.entries(meals).map(([m, list]) => <section key={m} aria-labelledby={id + m}><h4 id={id + m}>{m}</h4>{list.length ? <ul className="ai-list">{list.map((f, i) => <li key={i}><span className="ai-grow">{f}{num && <small>{f in FOODS ? `어림 ${FOODS[f]}kcal` : '숫자 없음'}</small>}</span><button className="wc-icon-btn" aria-label={`${m} ${f} 지우기`} onClick={() => { setMeals({ ...meals, [m]: list.filter((_, x) => x !== i) }); setSay(`${josa(f, '을/를')} 지웠어요.`); }}><Icon name="close" size={20} /></button></li>)}</ul> : <p className="wc-muted">아직 적지 않았어요</p>}</section>)}
      <section className="ai-answer"><div className="ai-ways" role="group" aria-label="어느 끼니">{Object.keys(meals).map((m) => <button key={m} className="ai-chip" aria-pressed={at === m} onClick={() => setAt(m)}>{m}</button>)}</div>
        <form className="ai-field" onSubmit={(e) => { e.preventDefault(); add(word); }}><label htmlFor={id}>{at}에 먹은 것</label><div className="ai-line-form"><input id={id} className="wc-input" value={word} onChange={(e) => setWord(e.target.value)} /><button className="wc-btn is-filled">더하기</button></div></form>
        <div className="ai-ways" role="group" aria-label="자주 먹는 것">{['김밥', '된장국', '사과'].map((f) => <button key={f} className="ai-chip" onClick={() => add(f)}><Icon name="add" size={16} />{f}</button>)}</div></section>
      {num && <p className="wc-muted">숫자는 예시로 넣은 어림값이에요. 양과 만드는 법에 따라 달라요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 수면 기록 ── */

/** 시각은 저녁 9시부터 잰 분. */
const NIGHTS: [string, number | null, number][] = [['일', 150, 600], ['월', 120, 570], ['화', null, 0], ['수', 135, 580]];
const clock = (m: number) => { const t = (21 * 60 + m) % 1440; const h = Math.floor(t / 60); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${t % 60 ? ` ${t % 60}분` : ''}`; };
const long = (m: number) => `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}`;

/** 점수로 바꾸지 않는다. 같은 시각 눈금에서 견준다. */
export function SleepReport({ thumb = false }: P = {}) {
  const [shift, setShift] = useState(0);
  const [edit, setEdit] = useState(false);
  const [say, setSay] = useState('');
  const rows = NIGHTS.map(([d, a, b], i) => (i === 3 ? [d, a! + shift, b] : [d, a, b]) as (typeof NIGHTS)[number]);
  const [, from, to] = rows[3];
  return (
    <div className="wc ai">
      <AiHead title="어젯밤 잠" sub="12월 23일 수요일에 일어난 잠" />
      <section className="ai-answer"><p className="op-value"><strong>{long(to - from!)}</strong></p><p>{clock(from!)}에 자고 {clock(to)}에 일어났어요{shift !== 0 && ' · 고친 값'}</p>
        {edit ? <div className="wc-row" role="group" aria-label="잠든 때 고치기"><button className="wc-btn is-outline" disabled={shift <= -90} onClick={() => setShift(shift - 15)}>15분 일찍</button><button className="wc-btn is-outline" disabled={shift >= 90} onClick={() => setShift(shift + 15)}>15분 늦게</button><button className="wc-btn is-filled" onClick={() => { setEdit(false); setSay(shift ? '고친 값으로 저장했어요.' : '바꾸지 않았어요.'); }}>저장하기</button></div> : <button className="wc-btn is-outline op-start" onClick={() => setEdit(true)}>잠든 때 고치기</button>}</section>
      <figure className="op-sleep"><figcaption>잠든 때와 일어난 때</figcaption><div className="op-hours" aria-hidden="true"><span>밤 9시</span><span>새벽 3시</span><span>아침 9시</span></div><ul>{rows.map(([d, a, b]) => <li key={d}><span>{d}</span>{a === null ? <small>기록이 없어요</small> : <span className="op-lane"><i style={{ left: `${a / 7.2}%`, width: `${(b - a) / 7.2}%` }} /><span className="wc-visually-hidden">{clock(a)}부터 {clock(b)}까지, {long(b - a)}</span></span>}<small>{a !== null && long(b - a)}</small></li>)}</ul></figure>
      {!thumb && <p className="wc-muted">시계가 어림한 값이에요. 자정을 넘긴 잠은 일어난 날에 적어요.</p>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 기분 일기 ── */

const MOODS: [string, string][] = [['힘들어요', 'rainy'], ['가라앉아요', 'cloud'], ['그저 그래요', 'partly_cloudy_day'], ['편안해요', 'spa'], ['신나요', 'sunny']];

/** 기분을 점수로 세지 않는다. 나만 보는 것이 처음 값이다. */
export function MoodJournal({ thumb = false }: P = {}) {
  const [mood, setMood] = useState(-1);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [see, setSee] = useState('me');
  const [saved, setSaved] = useState(false);
  const [help, setHelp] = useState(true);
  const [old, setOld] = useState([{ id: 1, day: '12월 22일', mood: 0, text: '잠을 잘 못 잤다' }, { id: 2, day: '12월 21일', mood: 0, text: '' }]);
  const [say, setSay] = useState('');
  const id = useId();
  return (
    <div className="wc ai">
      <AiHead title="오늘 기분" sub={see === 'me' ? '나만 볼 수 있어요' : '바람 님도 볼 수 있어요'} />
      <fieldset className="op-faces" disabled={saved}><legend className="wc-visually-hidden">기분 고르기</legend>{MOODS.map(([w, i], n) => <label key={w} data-on={mood === n || undefined}><input type="radio" className="wc-visually-hidden" name={id} checked={mood === n} onChange={() => setMood(n)} /><Icon name={i as 'add'} size={32} filled={mood === n} /><span>{w}</span></label>)}</fieldset>
      {mood >= 0 && !saved && <><div className="ai-ways" role="group" aria-label="있었던 일">{['일', '사람', '잠', '산책'].map((t) => <button key={t} className="ai-chip" aria-pressed={tags.includes(t)} onClick={() => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t])}>{t}</button>)}</div>
        <div className="ai-field"><label htmlFor={`${id}t`}>한마디 (안 써도 돼요)</label><textarea id={`${id}t`} className="wc-input" rows={2} value={text} onChange={(e) => setText(e.target.value)} /></div>
        <fieldset className="sv-picks"><legend>누가 볼 수 있나요?</legend><Pick name={`${id}s`} on={see === 'me'} onPick={() => setSee('me')} title="나만" /><Pick name={`${id}s`} on={see === 'pal'} onPick={() => setSee('pal')} title="바람 님도" /></fieldset></>}
      {saved ? <section className="ai-box"><span className="ai-grow"><b>{MOODS[mood][0]}</b><small className="op-block">{[...tags, text].filter(Boolean).join(' · ') || '기분만 적었어요'}</small></span><button className="wc-btn is-outline" onClick={() => { setSaved(false); setSay('다시 고칠 수 있어요.'); }}>고치기</button></section> : <button className="wc-btn is-filled" disabled={mood < 0} onClick={() => { setSaved(true); setSay('오늘 기분을 적었어요.'); }}>적어 두기</button>}
      {saved && mood < 2 && help && <section className="ai-box"><span><b>요즘 힘든 날이 이어지나요?</b><small className="op-block">가까운 사람에게 말해 보거나, 한국에서는 상담 전화 109에 하루 내내 이야기할 수 있어요.</small></span><button className="wc-btn is-text" onClick={() => setHelp(false)}>닫기</button></section>}
      {old.length > 0 && <section><h4>지난 기록</h4><ul className="ai-list">{old.map((o) => <li key={o.id}><span className="ai-grow"><b>{MOODS[o.mood][0]}</b><small>{o.day}{o.text && ` · ${o.text}`}</small></span><button className="wc-btn is-text" aria-label={`${o.day} 기록 지우기`} onClick={() => { setOld(old.filter((x) => x.id !== o.id)); setSay(`${o.day} 기록을 지웠어요.`); }}>지우기</button></li>)}</ul></section>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

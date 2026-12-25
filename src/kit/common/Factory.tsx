import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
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

/*
 * WSDS 1.24.0 공장·현장 8종.
 * 설비, 사람, 값은 지어낸 예시다. 안전한지 정하지 않고 법에 맞는지 약속하지 않는다. 기준 값은 현장의 안전 담당자가 정해 넘긴다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const span = (m: number) => (m < 60 ? `${m}분` : `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}`);

/* ── 작업 표준 보기 ── */

export type WorkStep = { title: string; how: string; good: string; value?: { name: string; unit: string; want: number; low: number; high: number }; care?: string; changed?: boolean };
const STEPS: WorkStep[] = [
  { title: '받침에 몸통을 올려요', how: '표시가 앞을 보게 놓고 두 고리를 잠가요.', good: '손으로 밀어도 흔들리지 않아요.', care: '고리에 손가락이 끼지 않게 하세요' },
  { title: '볼트 네 개를 조여요', how: '마주 보는 차례로 1, 3, 2, 4번을 조여요.', good: '네 개 모두 표시 선이 맞아요.', value: { name: '조인 힘', unit: 'N·m', want: 12, low: 11, high: 13 }, changed: true },
  { title: '덮개를 닫아요', how: '고무 테가 접히지 않았는지 보고 눌러 닫아요.', good: '딸깍 소리가 두 번 나요.' },
];

/** 한 화면에 한 단계. 값은 범위와 단위까지 쓰고, 범위 밖이면 넘기지 않고 누구를 부를지 쓴다. */
export function WorkInstruction({ thumb = false, steps = STEPS }: P & { steps?: WorkStep[] } = {}) {
  const [at, setAt] = useState(thumb ? 1 : 0);
  const [value, setValue] = useState(thumb ? '12' : '');
  const demo = useDemoState((s) => { setAt(s === 'out' ? 1 : s === 'done' ? steps.length : 0); setValue(s === 'out' ? '14.5' : ''); setStop(s === 'stop'); setNews(s === 'new'); setBad(''); });
  const [stop, setStop] = useState(false);
  const [news, setNews] = useState(false);
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const end = at >= steps.length, s = steps[Math.min(at, steps.length - 1)], v = s.value;
  const n = Number(value), out = !!v && value !== '' && (n < v.low || n > v.high), no = demo.is('train');
  const go = () => { if (v && value === '') { setBad(`${josa(v.name, '을/를')} 써 주세요`); box.current?.focus(); return; } if (out) { box.current?.focus(); return; } setAt(at + 1); setValue(''); setBad(''); see(title); };
  const head = stop ? '작업을 멈췄어요' : news ? '바뀐 곳이 있어요' : end ? '한 대를 다 했어요' : `${at + 1}. ${s.title}`;
  return (
    <States demo={demo} thumb={thumb} more={{ new: '새 판', out: '범위 밖', stop: '멈춤', train: '교육 안 받음', done: '끝' }} show={{ loading: <Loading what="작업 표준" shape="text" title="펌프 조립" />, offline: null, error: <LoadError what="작업 표준을" heading="펌프 조립" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">펌프 조립 · 7판, 12월 21일에 바뀜{!end && !stop && !news && ` · ${steps.length}단계 가운데 ${at + 1}`}</p><h3 ref={title} tabIndex={-1} className="lv-head">{head}</h3></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오늘 아침에 받은 7판이에요. 적은 값은 이어지면 보내요." />}
        {no ? <Notice kind="info" lock title="7판 교육을 아직 받지 않았어요" text="읽을 수는 있지만 작업은 교육을 받은 뒤에 해요. 박하늘 조장에게 말하세요." />
          : stop ? <><p>설비를 끄고 박하늘 조장을 불러 주세요. 까닭은 나중에 적어도 돼요.</p><div className="wc-row lv-go"><button className="wc-btn is-filled" onClick={() => setSay('조장에게 알렸어요. (예시)')}>조장 부르기</button><button className="wc-btn is-outline" onClick={() => { setStop(false); if (demo.is('stop')) demo.back(); see(title); }}>다시 하기</button></div></>
            : news ? <><p><b>2단계, 조인 힘</b>이 10에서 <b>12 N·m</b>로 바뀌었어요. 나사가 풀리는 일이 있어서예요.</p><button className="wc-btn is-filled tw-start" onClick={() => { setNews(false); see(title); }}>봤어요, 시작하기</button></>
              : end ? <><p>적은 값과 끝낸 때를 남겼어요.</p><button className="wc-btn is-filled tw-start" onClick={() => { setAt(0); setValue(''); if (demo.is('done')) demo.back(); see(title); }}>다음 한 대 하기</button></>
                : <><p className="tr-big">{s.how}</p>{s.care && <p className="lv-line" data-warn><Icon name="warning" size={22} />{s.care}</p>}
                  {v && <div className="ai-field"><label htmlFor={`${id}v`}>{v.name}{s.changed && <> <Mark icon="update">7판에서 바뀜</Mark></>}</label><span className="tw-unit"><input ref={box} id={`${id}v`} className="wc-input lv-digits" inputMode="decimal" value={value} maxLength={5} readOnly={thumb} aria-invalid={out || !!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setValue(e.target.value.replace(/[^\d.]/g, '')); setBad(''); }} /> {v.unit}</span><small id={`${id}e`} aria-live="polite" className={out || bad ? 'cr-warn' : ''}>{bad || (out ? `범위를 벗어났어요. ${v.low}~${v.high} ${v.unit}이어야 해요. 다시 조이거나 조장을 부르세요` : `${v.want} ${v.unit}, 범위 ${v.low}~${v.high}`)}</small></div>}
                  <p><b>다 되면</b> {s.good}</p>
                  {!thumb && <div className="wc-row lv-go"><button className="wc-btn is-filled" onClick={go}>{at === steps.length - 1 ? '다 했어요' : '다음 단계'}</button>{at > 0 && <button className="wc-btn is-outline" onClick={() => { setAt(at - 1); setValue(''); setBad(''); see(title); }}>앞 단계</button>}<button className="wc-btn is-outline lv-stop" onClick={() => { setStop(true); see(title); }}><Icon name="front_hand" size={20} />멈추기</button></div>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 설비 상태 ── */

type Run = 'stop' | 'run' | 'idle' | 'fix' | 'lost';
export type Machine = { id: string; name: string; state: Run; since: number; why?: string; made: number; plan: number; who?: string };
const MACHINES: Machine[] = [{ id: 'a', name: '3호기 자르기', state: 'stop', since: 42, why: '재료가 걸림', made: 310, plan: 600 }, { id: 'b', name: '7호기 포장', state: 'stop', since: 6, why: '까닭을 아직 몰라요', made: 512, plan: 640, who: '이바다' }, { id: 'c', name: '1호기 누르기', state: 'run', since: 194, made: 428, plan: 500 }, { id: 'd', name: '2호기 누르기', state: 'idle', since: 15, why: '재료를 기다림', made: 395, plan: 500 }, { id: 'e', name: '5호기 칠하기', state: 'fix', since: 88, why: '정해 둔 점검', made: 120, plan: 120 }, { id: 'f', name: '9호기 재기', state: 'lost', since: 11, made: 77, plan: 300 }];
const RUN: Record<Run, [string, IconName, 'ok' | 'warn' | 'bad' | undefined]> = { stop: ['멈췄어요', 'stop_circle', 'bad'], run: ['돌고 있어요', 'play_circle', 'ok'], idle: ['준비 중', 'pause_circle', 'warn'], fix: ['점검 중', 'build', undefined], lost: ['신호가 없어요', 'wifi_off', undefined] };
const ORDER: Run[] = ['stop', 'lost', 'idle', 'fix', 'run'];

/** 오래 선 것을 먼저 두고 신호가 없는 것은 따로 쓴다. 가는 사람이 있으면 이름을 쓴다. */
export function MachineStatus({ thumb = false, machines = MACHINES }: P & { machines?: Machine[] } = {}) {
  const [list, setList] = useState(machines);
  const demo = useDemoState((s) => { setList(s === 'allrun' ? machines.map((m) => ({ ...m, state: 'run' as const, why: undefined, who: undefined })) : machines); setOnly(''); setSay(''); });
  const [only, setOnly] = useState<Run | ''>('');
  const [say, setSay] = useState('');
  const rows = list.filter((m) => !only || m.state === only).sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state) || b.since - a.since);
  const stops = list.filter((m) => m.state === 'stop').length;
  return (
    <States demo={demo} thumb={thumb} more={{ allrun: '모두 돌고 있음' }} show={{ loading: <Loading what="설비" title="설비 6대" />, offline: null, error: <LoadError what="설비 상태를" heading="설비 6대" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3>{stops ? `${stops}대가 멈췄어요` : '멈춘 설비가 없어요'}</h3><p className="wc-muted">{demo.is('offline') ? '오후 2시 30분의 모습이에요' : `모두 ${list.length}대 · 오후 2시 40분에 받음`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="지금은 다를 수 있어요. 직접 가서 보세요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="상태로 거르기">{(['', ...ORDER] as (Run | '')[]).filter((r) => !r || list.some((m) => m.state === r)).map((r) => <button key={r} className="ai-chip" aria-pressed={only === r} onClick={() => { setOnly(r); setSay(`${list.filter((m) => !r || m.state === r).length}대가 있어요.`); }}>{r ? RUN[r][0] : '모두'} {list.filter((m) => !r || m.state === r).length}</button>)}</div>}
        <ul className="lv-machines">{rows.slice(0, thumb ? 3 : undefined).map((m) => <li key={m.id} data-state={m.state}><div className="wc-row"><h4 className="ai-grow">{m.name}</h4><Mark state={RUN[m.state][2]} icon={RUN[m.state][1]}>{RUN[m.state][0]}</Mark></div><p>{span(m.since)}째{m.why && ` · ${m.why}`}{m.state === 'lost' && ' · 도는지 섰는지 몰라요'}</p>
          {!thumb && m.state !== 'fix' && <p className="wc-muted">{m.plan}개 가운데 {m.made}개 만들었어요</p>}
          {!thumb && (m.state === 'stop' || m.state === 'lost') && (m.who ? <p className="wc-row"><span className="ai-grow"><Icon name="person" size={18} /> {m.who === '나' ? '내가' : `${m.who} 님이`} 가고 있어요</span>{m.who === '나' && <button className="wc-btn is-text" aria-label={`${m.name}에 가는 것 거두기`} onClick={() => { setList(list.map((x) => (x.id === m.id ? { ...x, who: undefined } : x))); setSay('거뒀어요.'); }}>거두기</button>}</p> : <button className="wc-btn is-outline tw-start" aria-label={`${m.name}에 내가 갈게요`} disabled={demo.is('offline')} onClick={() => { setList(list.map((x) => (x.id === m.id ? { ...x, who: '나' } : x))); setSay(`${m.name}에 간다고 알렸어요.`); }}>내가 갈게요</button>)}</li>)}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 시작 전 점검 ── */

export type CheckItem = { id: string; name: string; good: string; danger?: boolean };
const ITEMS: CheckItem[] = [{ id: 'stop', name: '비상 멈춤 버튼', good: '누르면 바로 멈추고 다시 켜져요', danger: true }, { id: 'cover', name: '덮개', good: '열면 돌지 않아요', danger: true }, { id: 'oil', name: '기름', good: '창의 두 선 사이에 있어요' }, { id: 'noise', name: '소리와 떨림', good: '어제와 같아요' }];
type Mark3 = 'good' | 'bad' | 'na';

/** 하나씩 고르게 하고 무엇이 좋은 것인지 쓴다. 위험한 항목이 이상하면 쓰지 말라고 하고 맡은 사람에게 넘긴다. */
export function EquipmentCheck({ thumb = false, items = ITEMS }: P & { items?: CheckItem[] } = {}) {
  const [ans, setAns] = useState<Record<string, Mark3>>(thumb ? { stop: 'good' } : {});
  const [why, setWhy] = useState<Record<string, string>>({});
  const all = Object.fromEntries(items.map((i) => [i.id, 'good' as Mark3]));
  const demo = useDemoState((s) => { setAns(s === 'bad' ? { stop: 'good', cover: 'good', oil: 'bad' } : s === 'danger' ? { stop: 'bad' } : s === 'failed' ? all : {}); setWhy({}); setTried(false); send.reset(); });
  const [tried, setTried] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const done = items.filter((i) => ans[i.id]).length, bads = items.filter((i) => ans[i.id] === 'bad'), ban = bads.find((i) => i.danger), already = demo.is('already');
  const go = () => { setTried(true); const first = items.find((i) => !ans[i.id] || (ans[i.id] === 'bad' && !why[i.id]?.trim())); if (first) { area.current?.querySelector<HTMLElement>(ans[first.id] ? `[data-why="${first.id}"]` : `[data-item="${first.id}"] button`)?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ bad: '이상 있음', danger: '쓰면 안 됨', already: '이미 했음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{already ? '오늘 점검은 끝났어요' : send.done ? (ban ? '쓰지 말라고 붙였어요' : bads.length ? '이상한 것을 넘겼어요' : '점검을 남겼어요') : '3호기, 켜기 전에 살펴보세요'}</h3><p className="wc-muted">{already ? '이바다 님이 오전 7시 52분에 했어요' : send.done ? '나, 오전 8시 4분' : `${items.length}가지 가운데 ${done}가지 봤어요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 이상하면 직접 조장에게 말하세요." />}
        {already ? <button className="wc-btn is-outline tw-start" onClick={demo.back}>다시 점검하기</button> : send.done ? <><p>{ban ? '박하늘 조장이 볼 때까지 3호기를 켜지 마세요.' : bads.length ? '써도 되는지는 박하늘 조장이 정해요. 답이 오면 알려 드려요.' : '이상한 것이 없었어요. 쓰다가 이상하면 바로 멈추세요.'}</p><button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); see(title); }}>고치기</button></> : <>
          {ban && <Notice title="3호기를 쓰지 마세요" text={`${josa(ban.name, '이/가')} 이상하면 다칠 수 있어요. 전기를 끄고 조장을 부르세요.`} />}
          <div className="lv-checks" ref={area}>{items.slice(0, thumb ? 2 : undefined).map((i) => { const miss = tried && !ans[i.id], blank = tried && ans[i.id] === 'bad' && !why[i.id]?.trim(); return <div key={i.id} data-item={i.id} role="group" aria-labelledby={`${id}${i.id}`} aria-describedby={miss ? `${id}${i.id}m` : undefined}><div><b id={`${id}${i.id}`}>{i.name}</b><small>좋은 모습: {i.good}</small></div><div className="lv-three">{([['good', '좋아요', 'check'], ['bad', '이상해요', 'error'], ['na', '없어요', 'remove']] as [Mark3, string, IconName][]).map(([k, l, ic]) => <button key={k} aria-label={`${i.name}, ${k === 'na' ? '이 설비에는 없어요' : l}`} aria-pressed={ans[i.id] === k} data-k={k} tabIndex={thumb ? -1 : undefined} onClick={() => setAns({ ...ans, [i.id]: k })}>{ans[i.id] === k && <Icon name={ic} size={18} />}{l}</button>)}</div>{miss && <small id={`${id}${i.id}m`} className="cr-warn">하나를 골라 주세요</small>}
            {ans[i.id] === 'bad' && !thumb && <div className="ai-field"><label htmlFor={`${id}${i.id}w`}>{i.name}, 무엇이 이상한가요?</label><input data-why={i.id} id={`${id}${i.id}w`} className="wc-input" value={why[i.id] ?? ''} maxLength={60} aria-invalid={blank || undefined} aria-describedby={`${id}${i.id}h`} onChange={(e) => setWhy({ ...why, [i.id]: e.target.value })} /><small id={`${id}${i.id}h`} className={blank ? 'cr-warn' : ''}>{blank ? '본 것을 써 주세요' : '예: 아래 선보다 낮아요'}</small></div>}</div>; })}</div>
          {!thumb && <>{send.failed && <Notice title="남기지 못했어요" text="고른 것은 그대로 있어요." />}<button className="wc-btn is-filled tw-start lv-tall" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '남기는 중' : send.failed ? '다시 남기기' : bads.length ? '조장에게 넘기기' : '점검 남기기'}</button></>}</>}
        <Say thumb={thumb}>{send.busy ? '남기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 불량 적기 ── */

const FLAWS = ['긁힘', '찍힘', '색이 다름', '크기가 다름', '덜 붙음', '모르겠어요'];

/** 한 번 누르면 하나 늘고 바로 되돌린다. 몇 개 가운데인지 함께 쓰고 사람을 견주지 않는다. */
export function DefectLog({ thumb = false, made = 428, warn = 3 }: P & { made?: number; /** 이만큼 이어지면 알린다. 현장이 정한다. */ warn?: number } = {}) {
  const [log, setLog] = useState<string[]>(['긁힘', '색이 다름', '긁힘']);
  const demo = useDemoState((s) => { setLog(s === 'row' ? ['색이 다름', '긁힘', '긁힘', '긁힘'] : s === 'over' ? [...Array(8).fill('긁힘'), ...Array(3).fill('찍힘')] : ['긁힘', '색이 다름', '긁힘']); setHeld(s === 'held'); send.reset(); setSay(''); });
  const [held, setHeld] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const count = (f: string) => log.filter((x) => x === f).length;
  const total = log.length, rate = (total / made) * 100, last = log[total - 1];
  let row = 0; while (row < total && log[total - 1 - row] === last) row++;
  const over = rate >= 2;
  const put = (f: string, n: number) => { const now = count(f); if (n > now) setLog([...log, ...Array(Math.min(n - now, 999)).fill(f)]); else { let drop = now - n; setLog([...log].reverse().filter((x) => !(x === f && drop-- > 0)).reverse()); } };
  return (
    <States demo={demo} thumb={thumb} more={{ row: '같은 불량이 이어짐', over: '비율이 높음', held: '따로 둠' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">펌프 뚜껑 · 오전 조</p><h3 ref={title} tabIndex={-1}>{send.done ? '오전 조 불량을 보냈어요' : `불량 ${total}개`}</h3><p>{made}개 가운데 {total}개, {rate.toFixed(1)}%</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 이어지면 보내 주세요." />}
        {!send.done && row >= warn && !held && <Notice title={`${josa(last, '이/가')} ${row}번 이어졌어요`} text="설비나 재료를 살펴볼 때예요. 방금 만든 것은 섞이지 않게 따로 두세요." action="따로 두기" onAction={() => { setHeld(true); setSay('따로 둔 것으로 적었어요.'); see(title); }} />}
        {!send.done && over && <p className="lv-line" data-warn><Icon name="warning" size={22} />2%를 넘었어요. 이 기준은 품질팀이 정했어요</p>}
        {held && <p className="lv-line"><Icon name="inventory_2" size={22} />방금 만든 12개를 노란 상자 4번에 따로 뒀어요{!thumb && <button className="wc-btn is-text" onClick={() => { setHeld(false); if (demo.is('held')) demo.back(); setSay('따로 둔 것을 지웠어요.'); see(title); }}>지우기</button>}</p>}
        {send.done ? <><ul className="ai-list">{FLAWS.filter(count).map((f) => <li key={f}><span className="ai-grow">{f}</span><b>{count(f)}개</b></li>)}</ul><button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); see(title); }}>고치기</button></> : <>
          <div className="lv-flaws">{FLAWS.slice(0, thumb ? 4 : undefined).map((f) => <button key={f} aria-label={`${f} 하나 더하기, 지금 ${count(f)}개`} tabIndex={thumb ? -1 : undefined} onClick={() => { setLog([...log, f]); setSay(`${f} ${count(f) + 1}개`); }}><b>{count(f)}</b>{f}</button>)}</div>
          {!thumb && <><p className="wc-row"><span className="ai-grow">{last ? `마지막: ${last}` : '아직 적은 것이 없어요'}</span><button ref={undo} className="wc-btn is-outline" disabled={!total} onClick={() => { setLog(log.slice(0, -1)); setSay(`${last} 하나를 뺐어요. ${count(last) - 1}개예요.`); }}><Icon name="undo" size={18} />하나 되돌리기</button></p>
            <details className="lv-more"><summary>숫자로 고치기</summary><div className="lv-nums">{FLAWS.map((f, i) => <div key={f} className="ai-field"><label htmlFor={`${id}${i}`}>{f}</label><input id={`${id}${i}`} className="wc-input" inputMode="numeric" maxLength={3} value={count(f) || ''} placeholder="0" onChange={(e) => put(f, Number(e.target.value.replace(/\D/g, '')))} /></div>)}</div></details>
            {send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}
            <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go()}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '오전 조 끝내고 보내기'}</button></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 멈춘 까닭 적기 ── */

type Halt = { id: string; from: string; mins: number; why: string; live?: boolean };
const CAUSES = ['재료가 걸림', '재료를 기다림', '바꿔 끼우기', '고장', '청소', '아직 몰라요'];
const HALTS: Halt[] = [{ id: 'a', from: '오전 9시 12분', mins: 24, why: '' }, { id: 'b', from: '오전 10시 40분', mins: 8, why: '재료를 기다림' }, { id: 'c', from: '오전 11시 5분', mins: 3, why: '' }, { id: 'd', from: '오후 1시 20분', mins: 31, why: '바꿔 끼우기' }];

/** 때는 설비가 채우고 사람은 까닭만 고른다. 안 적은 것을 먼저 두고, 두 까닭이면 때를 나눈다. */
export function DowntimeLog({ thumb = false }: P = {}) {
  const [list, setList] = useState(HALTS);
  const demo = useDemoState((s) => { setList(s === 'live' ? [{ id: 'z', from: '오후 2시 31분', mins: 9, why: '', live: true }, ...HALTS] : s === 'done' ? HALTS.map((h) => ({ ...h, why: h.why || '재료가 걸림' })) : HALTS); setSplit(''); setBad(''); send.reset(); setSay(''); });
  const [split, setSplit] = useState('');
  const [first, setFirst] = useState('');
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const open = list.filter((h) => !h.why), sum = list.reduce((n, h) => n + h.mins, 0);
  const by = CAUSES.map((c) => [c, list.filter((h) => h.why === c).reduce((n, h) => n + h.mins, 0)] as [string, number]).filter((c) => c[1]).sort((a, b) => b[1] - a[1]);
  const cut = (h: Halt) => { const n = Number(first); const why = !n || n >= h.mins ? `1에서 ${h.mins - 1} 사이로 써 주세요` : ''; setBad(why); if (why) { box.current?.focus(); return; } setList(list.flatMap((x) => (x.id === h.id ? [{ ...x, mins: n }, { ...x, id: `${x.id}2`, from: `${x.from}의 뒤쪽`, mins: h.mins - n, why: '' }] : [x]))); setSplit(''); setSay(`${n}분과 ${h.mins - n}분으로 나눴어요.`); see(title); };
  const rows = [...open, ...list.filter((h) => h.why)];
  return (
    <States demo={demo} thumb={thumb} more={{ live: '지금 멈춰 있음', done: '다 적음' }} show={{ loading: <Loading what="멈춘 기록" title="3호기가 멈춘 때" />, empty: <Message heading="3호기가 멈춘 때" icon="check_circle" title="오늘은 멈추지 않았어요" text="1분 넘게 멈추면 여기에 나와요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{send.done ? '까닭을 보냈어요' : open.length ? `까닭을 적을 것이 ${open.length}개 있어요` : '까닭을 다 적었어요'}</h3><p className="wc-muted">3호기는 오늘 {list.length}번, 모두 {span(sum)} 멈췄어요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 까닭은 기기에 남아요." />}
        <ol className="lv-halts">{rows.slice(0, thumb ? 2 : undefined).map((h) => <li key={h.id}><div className="wc-row"><span className="ai-grow"><b>{h.from}부터 {span(h.mins)}</b>{h.live && <small>지금도 멈춰 있어요</small>}</span>{!h.why && <Mark state="warn" icon="edit">안 적음</Mark>}</div>
          {!thumb && !send.done && <div className="wc-row"><select className="ws-select ai-grow" aria-label={`${h.from}에 멈춘 까닭`} value={h.why} onChange={(e) => { setList(list.map((x) => (x.id === h.id ? { ...x, why: e.target.value } : x))); setSay(e.target.value ? `${h.from}, ${e.target.value}` : '까닭을 지웠어요.'); }}><option value="">까닭 고르기</option>{CAUSES.map((c) => <option key={c}>{c}</option>)}</select>{h.mins > 5 && !h.live && <button className="wc-btn is-text" aria-label={`${h.from} 때 나누기`} aria-expanded={split === h.id} onClick={() => { setSplit(split === h.id ? '' : h.id); setFirst(String(Math.floor(h.mins / 2))); setBad(''); setTimeout(() => box.current?.focus()); }}>나누기</button>}</div>}
          {split === h.id && <div className="ai-box"><div className="ai-field"><label htmlFor={`${id}s`}>앞쪽은 몇 분인가요?</label><span className="tw-unit"><input ref={box} id={`${id}s`} className="wc-input lv-digits" inputMode="numeric" maxLength={3} value={first} aria-invalid={!!bad || undefined} aria-describedby={`${id}h`} onChange={(e) => { setFirst(e.target.value.replace(/\D/g, '')); setBad(''); }} /> 분</span><small id={`${id}h`} className={bad ? 'cr-warn' : ''}>{bad || (Number(first) > 0 && Number(first) < h.mins ? `뒤쪽은 ${h.mins - Number(first)}분이에요` : `모두 ${h.mins}분이에요`)}</small></div><button className="wc-btn is-outline" onClick={() => cut(h)}>이렇게 나누기</button></div>}
          {(thumb || send.done) && h.why && <p className="wc-muted">{h.why}</p>}</li>)}</ol>
        {!thumb && by.length > 0 && <div><h4>까닭마다 합친 때</h4><ul className="dy-votes">{by.map(([c, n], i) => <li key={c} data-right={i === 0 || undefined}><span>{c}</span><span className="st-bar" aria-hidden="true"><i style={{ flexGrow: n }} /><i data-rest style={{ flexGrow: sum - n, background: 'none' }} /></span><span>{span(n)}</span></li>)}</ul></div>}
        {!thumb && (send.done ? <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); see(title); }}>고치기</button> : <>{send.failed && <Notice title="보내지 못했어요" text="고른 까닭은 그대로 있어요." />}<button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (open.length) setSay(`안 적은 것 ${open.length}개는 비워 둔 채 보내요.`); send.go(); }}>{send.busy ? '보내는 중' : open.length ? `${open.length}개는 비워 두고 보내기` : '보내기'}</button></>)}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 교대 인계 ── */

type Item = { id: string; kind: '안전' | '끝나지 않은 일' | '수량'; text: string; next: string; seen?: boolean; ask?: string };
const HAND: Item[] = [{ id: 'a', kind: '안전', text: '3호기 덮개 스위치가 가끔 늦어요', next: '켜지 말고 정비팀을 기다려요' }, { id: 'b', kind: '끝나지 않은 일', text: '7호기 칼날을 바꾸다 멈췄어요', next: '볼트 두 개만 더 조이면 돼요' }, { id: 'c', kind: '수량', text: '펌프 뚜껑 428개, 불량 3개', next: '72개를 더 만들어요' }];

/** 안전에 걸린 것을 맨 위에 둔다. 받는 사람이 하나씩 봤다고 해야 넘어간다. 없으면 없다고 직접 고른다. */
export function ShiftHandover({ thumb = false }: P = {}) {
  const [role, setRole] = useState<'give' | 'take'>(thumb ? 'take' : 'give');
  const [list, setList] = useState(HAND);
  const demo = useDemoState((s) => { setRole(['read', 'asked', 'accepted'].includes(s) ? 'take' : 'give'); setList(s === 'missing' ? HAND.filter((h) => h.kind !== '안전') : s === 'asked' ? HAND.map((h) => (h.id === 'b' ? { ...h, ask: '볼트는 어디에 있어요?' } : { ...h, seen: true })) : s === 'accepted' ? HAND.map((h) => ({ ...h, seen: true })) : HAND); setNone(false); setTried(s === 'missing'); setSent(s === 'sent'); setTook(s === 'accepted'); setAsk(''); setAdd(''); send.reset(); });
  const [none, setNone] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [took, setTook] = useState(false);
  const [ask, setAsk] = useState('');
  const [words, setWords] = useState('');
  const [add, setAdd] = useState('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const noneBox = useRef<HTMLInputElement>(null);
  const addBox = useRef<HTMLInputElement>(null);
  const askBox = useRef<HTMLInputElement>(null);
  const area = useRef<HTMLUListElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const safe = list.some((h) => h.kind === '안전'), left = list.filter((h) => !h.seen).length, give = role === 'give', cut = demo.is('offline');
  const head = give ? (sent ? '이바다 조가 읽고 있어요' : '오후 조에 넘길 것') : took ? '오전 조의 일을 받았어요' : `받을 것 ${list.length}가지`;
  return (
    <States demo={demo} thumb={thumb} more={{ missing: '안전 칸이 빔', sent: '넘기고 기다림', read: '받는 중', asked: '물어봄', accepted: '받음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{head}</h3><p className="wc-muted">{give ? (sent ? '받았다고 하기 전에는 넘어간 것이 아니에요' : '오전 조, 박하늘') : took ? '이바다, 오후 2시 58분' : left ? `아직 안 본 것이 ${left}가지 있어요` : '다 봤어요. 받으면 오후 조의 일이 돼요'}</p></div>
        {cut && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 남아요. 안전에 걸린 것은 만나서 꼭 말하세요." />}
        {give && !sent && tried && !safe && !none && <Notice title="안전에 걸린 것이 비었어요" text="있으면 적고, 없으면 없다고 표시해 주세요." />}
        <ul className="lv-hand" ref={area}>{list.slice(0, thumb ? 2 : undefined).map((h) => <li key={h.id} data-safe={h.kind === '안전' || undefined}><Mark state={h.kind === '안전' ? 'bad' : undefined} icon={h.kind === '안전' ? 'warning' : h.kind === '수량' ? 'inventory_2' : 'pending'}>{h.kind}</Mark><b>{h.text}</b><p>다음에 할 일: {h.next}</p>
          {h.ask && <p className="ai-box"><span><b>물음</b> {h.ask}</span><span className="wc-muted">{give ? '답해 주세요' : '박하늘 님의 답을 기다려요'}</span></p>}
          {!give && !took && !thumb && <div className="wc-row"><label className="tr-switch"><input type="checkbox" checked={!!h.seen} onChange={(e) => setList(list.map((x) => (x.id === h.id ? { ...x, seen: e.target.checked } : x)))} aria-label={`${h.text}, 봤어요`} /><span>봤어요</span></label>{!h.ask && <button className="wc-btn is-text" aria-label={`${h.text}, 물어보기`} aria-expanded={ask === h.id} onClick={() => { setAsk(ask === h.id ? '' : h.id); setWords(''); setTimeout(() => askBox.current?.focus()); }}>물어보기</button>}</div>}
          {ask === h.id && <form className="ai-line-form" onSubmit={(e) => { e.preventDefault(); if (!words.trim()) { askBox.current?.focus(); return; } setList(list.map((x) => (x.id === h.id ? { ...x, ask: words.trim() } : x))); setAsk(''); setSay('박하늘 님에게 물었어요.'); see(title); }}><label className="wc-visually-hidden" htmlFor={`${id}q`}>무엇이 궁금한가요?</label><input ref={askBox} id={`${id}q`} className="wc-input" value={words} maxLength={60} placeholder="무엇이 궁금한가요?" onChange={(e) => setWords(e.target.value)} /><button className="wc-btn is-outline">묻기</button></form>}
          {give && !sent && !thumb && <button className="wc-btn is-text tw-start" aria-label={`${h.text}, 지우기`} onClick={() => { setList(list.filter((x) => x.id !== h.id)); setSay('지웠어요.'); see(title); }}>지우기</button>}</li>)}</ul>
        {!thumb && give && !sent && <>{!safe && <label className="tr-switch"><input ref={noneBox} type="checkbox" checked={none} onChange={(e) => setNone(e.target.checked)} /><span>살펴봤는데 안전에 걸린 것이 없어요</span></label>}
          <div className="ai-field"><label htmlFor={`${id}n`}>안전에 걸린 것 더하기</label><span className="tw-unit"><input ref={addBox} id={`${id}n`} className="wc-input" value={add} maxLength={60} onChange={(e) => setAdd(e.target.value)} /><button className="wc-btn is-outline" onClick={() => { if (!add.trim()) { addBox.current?.focus(); return; } setList([{ id: `n${list.length}${add.length}`, kind: '안전', text: add.trim(), next: '조장에게 물어보고 켜요' }, ...list]); setAdd(''); setNone(false); setSay('더했어요.'); addBox.current?.focus(); }}>더하기</button></span></div>
          {send.failed && <Notice title="넘기지 못했어요" text="적은 것은 그대로 있어요. 급하면 만나서 말하세요." />}
          <button className="wc-btn is-filled tw-start lv-tall" disabled={cut} aria-disabled={send.busy || undefined} onClick={() => { setTried(true); if (!safe && !none) { noneBox.current?.focus(); return; } send.go(() => { setSent(true); send.reset(); }); }}>{send.busy ? '넘기는 중' : send.failed ? '다시 넘기기' : '오후 조에 넘기기'}</button></>}
        {!thumb && give && sent && <button className="wc-btn is-outline tw-start" onClick={() => { setSent(false); see(title); }}>고쳐서 다시 넘기기</button>}
        {!thumb && !give && !took && <button className="wc-btn is-filled tw-start lv-tall" disabled={cut} aria-disabled={send.busy || undefined} onClick={() => { if (left) { setSay(`안 본 것이 ${left}가지 있어요.`); area.current?.querySelector<HTMLInputElement>('input[type=checkbox]:not(:checked)')?.focus(); return; } send.go(() => { setTook(true); send.reset(); }); }}>{send.busy ? '받는 중' : '받았어요'}</button>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 위험 작업 허가 ── */

const NEED = ['바람을 30분 넘게 불어 넣었어요', '구조 장비가 입구에 있어요', '들어가는 사람과 신호를 맞췄어요'];
export type Limit = { id: string; name: string; unit: string; low?: number; high: number; now: string };
const AIR: Limit[] = [{ id: 'o2', name: '산소', unit: '%', low: 18, high: 23.5, now: '20.8' }, { id: 'co', name: '일산화탄소', unit: 'ppm', high: 30, now: '4' }, { id: 'h2s', name: '황화수소', unit: 'ppm', high: 10, now: '1' }];
const fine = (a: Limit, v: string) => v !== '' && Number(v) < a.high && (a.low === undefined || Number(v) >= a.low);
const rule = (a: Limit) => (a.low === undefined ? `${a.high}${a.unit}보다 적어야 해요` : `${a.low}${a.unit}에서 ${a.high}${a.unit} 사이여야 해요`);

/** 빠진 것과 기준 밖의 값을 이름으로 쓴다. 때가 지나면 멈추고 다시 잰다. 누구나 멈출 수 있는 버튼을 늘 둔다. */
export function SafetyPermit({ thumb = false, limits = AIR }: P & { limits?: Limit[] } = {}) {
  const good = Object.fromEntries(limits.map((a) => [a.id, a.now]));
  const [need, setNeed] = useState<string[]>(thumb ? NEED : []);
  const [air, setAir] = useState<Record<string, string>>(thumb ? good : {});
  const [state, setState] = useState<'draft' | 'wait' | 'ok' | 'work' | 'stop' | 'end'>(thumb ? 'work' : 'draft');
  const demo = useDemoState((s) => { const full = s !== 'normal'; setNeed(full ? NEED : []); setAir(full ? { ...good, ...(s === 'out' ? { o2: '17.2' } : {}) } : {}); setState(s === 'wait' ? 'wait' : s === 'ok' ? 'ok' : s === 'work' ? 'work' : s === 'expired' || s === 'stopped' ? 'stop' : s === 'closed' ? 'end' : 'draft'); setTried(false); send.reset(); });
  const [tried, setTried] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const miss = NEED.filter((n) => !need.includes(n)), wrong = limits.filter((a) => air[a.id] && !fine(a, air[a.id])), blank = limits.filter((a) => !air[a.id]);
  const go = () => { setTried(true); if (miss.length || wrong.length || blank.length) { (area.current?.querySelector<HTMLInputElement>('input[type=checkbox]:not(:checked)') ?? area.current?.querySelector<HTMLInputElement>('input[aria-invalid]'))?.focus(); return; } send.go(() => { setState('wait'); send.reset(); }); };
  const old = demo.is('expired');
  const head = { draft: '물탱크 안 청소, 허가 부탁', wait: '안전 담당자가 보고 있어요', ok: '허가가 났어요', work: '작업하고 있어요', stop: old ? '허가한 때가 지나 멈췄어요' : '작업을 멈췄어요', end: '작업을 마쳤어요' }[state];
  const under = { draft: '갖출 것과 공기를 확인한 뒤에 부탁할 수 있어요', wait: '허가가 나기 전에는 들어가지 마세요', ok: '오늘 오후 1시부터 3시까지, 최안전 담당자', work: '오후 3시까지, 1시간 20분 남았어요', stop: '모두 밖으로 나왔는지 세어 보세요', end: '오후 2시 45분, 두 사람 모두 나왔어요' }[state];
  return (
    <States demo={demo} thumb={thumb} more={{ out: '기준 밖', wait: '기다림', ok: '허가 남', work: '작업 중', expired: '때가 지남', stopped: '멈춤', closed: '마침' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1} className="lv-head">{head}</h3><p className="wc-muted">{under}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="허가를 받을 수 없으니 시작하지 마세요. 안전 담당자에게 전화하세요." />}
        {state === 'draft' ? <div className="fa-form" ref={area}>
          <fieldset className="fa-set"><legend>갖출 것 {NEED.length}가지</legend>{NEED.map((n) => <label key={n} className="tr-switch"><input type="checkbox" checked={need.includes(n)} onChange={(e) => setNeed(e.target.checked ? [...need, n] : need.filter((x) => x !== n))} /><span>{n}</span></label>)}{tried && miss.length > 0 && <small className="cr-warn">아직 {miss.length}가지가 빠졌어요</small>}</fieldset>
          <fieldset className="fa-set"><legend>방금 잰 공기<small>들어가기 바로 전에 위, 가운데, 아래를 재고 가장 나쁜 값을 써요</small></legend><div className="lv-nums">{limits.map((a) => { const v = air[a.id] ?? '', out = !!v && !fine(a, v), no = tried && !v; return <div key={a.id} className="ai-field"><label htmlFor={`${id}${a.id}`}>{a.name}</label><span className="tw-unit"><input id={`${id}${a.id}`} className="wc-input" inputMode="decimal" maxLength={5} value={v} aria-invalid={out || no || undefined} aria-describedby={`${id}${a.id}h`} onChange={(e) => setAir({ ...air, [a.id]: e.target.value.replace(/[^\d.]/g, '') })} /> <span>{a.unit}</span></span><small id={`${id}${a.id}h`} className={out || no ? 'cr-warn' : ''}>{no ? '잰 값을 써 주세요' : out ? `들어가면 안 돼요. ${rule(a)}` : rule(a)}</small></div>; })}</div></fieldset>
          {wrong.length > 0 && <Notice title={`${wrong.map((a) => a.name).join(', ')} 값이 기준 밖이에요`} text="들어가지 말고 바람을 더 불어 넣은 뒤 다시 재세요." />}
          {send.failed && <Notice title="부탁하지 못했어요" text="적은 것은 그대로 있어요. 아직 허가가 아니에요." />}
          <button className="wc-btn is-filled tw-start lv-tall" disabled={demo.is('offline') || wrong.length > 0} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '보내는 중' : send.failed ? '다시 부탁하기' : '허가 부탁하기'}</button></div> : <>
          <dl className="tr-kv"><div><dt>지켜보는 사람</dt><dd>이바다, 입구에 있어요</dd></div>{state !== 'end' && limits.slice(0, thumb ? 1 : undefined).map((a) => <div key={a.id}><dt>{a.name}</dt><dd>{air[a.id] || a.now}{a.unit}</dd></div>)}{state !== 'end' && !thumb && <div><dt>잰 때</dt><dd>오늘 낮 12시 50분, 김구름</dd></div>}</dl>
          {!thumb && (state === 'ok' || state === 'work') && <p className="wc-muted">허가가 났다고 위험이 없는 것은 아니에요. 쉬었다가 다시 들어갈 때마다 공기를 다시 재세요.</p>}
          {!thumb && <div className="wc-row lv-go">{state === 'wait' && <button className="wc-btn is-outline" onClick={() => { setState('draft'); see(title); }}>부탁 거두기</button>}{state === 'ok' && <button className="wc-btn is-filled" onClick={() => { setState('work'); see(title); }}>작업 시작</button>}{state === 'work' && <button className="wc-btn is-outline" onClick={() => { setState('end'); see(title); }}>모두 나왔어요, 마치기</button>}{state === 'stop' && <button className="wc-btn is-filled" onClick={() => { setAir({}); setState('draft'); setTried(false); see(title); }}>다시 재고 부탁하기</button>}{(state === 'ok' || state === 'work') && <button className="wc-btn is-danger" onClick={() => { setState('stop'); see(title); }}><Icon name="front_hand" size={20} />지금 멈추기</button>}</div>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 아차사고 알리기 ── */

const WHAT = ['미끄러질 뻔', '부딪힐 뻔', '끼일 뻔', '떨어질 뻔', '물건이 떨어짐', '다른 일'];
const WHERE = ['3호기 앞', '창고 통로', '짐 내리는 곳', '다른 곳'];

/** 세 가지만 고르면 보낸다. 누구 잘못인지 묻지 않고, 지금도 위험하면 먼저 멈추고 떨어지라고 쓴다. */
export function NearMiss({ thumb = false }: P = {}) {
  const [what, setWhat] = useState(thumb ? WHAT[0] : '');
  const [where, setWhere] = useState(thumb ? WHERE[1] : '');
  const [still, setStill] = useState('');
  const demo = useDemoState((s) => { const on = s !== 'normal' && s !== 'offline'; setWhat(on ? WHAT[0] : ''); setWhere(on ? WHERE[1] : ''); setStill(s === 'now' ? 'yes' : on ? 'no' : ''); setTried(false); send.reset(); });
  const [note, setNote] = useState('');
  const [name, setName] = useState(false);
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const area = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const look = demo.is('look'), fixed = demo.is('fixed'), sent = send.done || look || fixed;
  const go = () => { setTried(true); const k = !what ? 'what' : !where ? 'where' : !still ? 'still' : ''; if (k) { area.current?.querySelector<HTMLButtonElement>(`[data-q="${k}"] button`)?.focus(); return; } send.go(); };
  const ask = (k: string, q: string, all: [string, string][], now: string, set: (v: string) => void) => <fieldset className="fa-set" data-q={k} aria-describedby={tried && !now ? `${id}${k}` : undefined}><legend>{q}</legend><div className="ai-ways">{all.map(([v, l]) => <button key={v} className="ai-chip lv-tall" aria-pressed={now === v} tabIndex={thumb ? -1 : undefined} onClick={() => set(v)}>{l}</button>)}</div>{tried && !now && <small id={`${id}${k}`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>;
  return (
    <States demo={demo} thumb={thumb} more={{ now: '지금도 위험함', look: '살피는 중', fixed: '고침' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{fixed ? '고쳤어요' : look ? '안전팀이 보고 있어요' : sent ? '알려 줘서 고마워요' : '다칠 뻔했나요?'}</h3><p className="wc-muted">{fixed ? '12월 24일에 알린 일' : sent ? '어떻게 고쳤는지 알려 드려요' : '세 가지만 고르면 돼요. 누구 잘못인지는 묻지 않아요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 위험하면 가까운 사람에게 바로 말하세요." />}
        {fixed && <div className="ai-box"><p><b>창고 통로의 물 새는 관을 바꿨어요.</b> 바닥에 미끄럼 막는 테이프도 붙였어요.</p><p className="wc-muted">알려 준 덕분에 다섯 사람이 같은 곳에서 조심했어요.</p></div>}
        {sent && !fixed && <><dl className="tr-kv"><div><dt>있었던 일</dt><dd>{what}</dd></div><div><dt>곳</dt><dd>{where}</dd></div><div><dt>이름</dt><dd>{name ? '안전팀만 봐요' : '밝히지 않았어요'}</dd></div></dl><p>이 일로 누구도 나무라지 않아요. {look ? '이번 주 안에 어떻게 할지 알려 드려요.' : '보통 사흘 안에 가서 살펴봐요.'}</p></>}
        {!sent && <div className="fa-form" ref={area}>
          {still === 'yes' && <Notice title="먼저 멈추고 떨어지세요" text="위험하다고 느끼면 일을 멈추고 피할 수 있어요. 옆 사람에게도 알리세요. 적는 것은 나중에 해도 돼요." action="조장 부르기" onAction={() => setSay('조장에게 알렸어요. (예시)')} />}
          {ask('what', '무슨 일이었나요?', WHAT.slice(0, thumb ? 4 : undefined).map((w) => [w, w]), what, setWhat)}
          {ask('where', '어디였나요?', WHERE.slice(0, thumb ? 2 : undefined).map((w) => [w, w]), where, setWhere)}
          {!thumb && <>{ask('still', '지금도 위험한가요?', [['yes', '네, 지금도요'], ['no', '아니요']], still, setStill)}
            <div className="ai-field"><label htmlFor={`${id}n`}>한마디 (안 써도 돼요)</label><textarea id={`${id}n`} className="wc-input" rows={2} value={note} maxLength={200} aria-describedby={`${id}h`} onChange={(e) => setNote(e.target.value)} /><small id={`${id}h`}>{note ? `200자 가운데 ${note.length}자` : '다른 사람 이름은 쓰지 마세요'}</small></div>
            <label className="tr-switch"><input type="checkbox" checked={name} onChange={(e) => setName(e.target.checked)} /><span>내 이름도 알리기<small>{name ? '안전팀만 볼 수 있어요. 더 물어볼 수 있어요' : '누가 알렸는지 아무도 몰라요'}</small></span></label>
            {send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}
            <button className="wc-btn is-filled tw-start lv-tall" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '알리기'}</button></>}</div>}
        {sent && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { demo.back(); send.reset(); setWhat(''); setWhere(''); setStill(''); setNote(''); setTried(false); see(title); }}>다른 일 알리기</button>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

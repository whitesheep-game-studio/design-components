import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { LoadError, Loading, Message, Notice, States, useBorrow, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';

/*
 * 스마트홈·에너지 8종.
 * 집·기기·전기 값은 모두 지어낸 예시다. 실제 기기를 켜거나 문을 열지 않는다.
 * 자료는 props 로 바꿔 넣을 수 있고, 넣지 않으면 아래 예시가 보인다.
 */
type P = { thumb?: boolean };

/* ── 기기 켜고 끄기 ── */

export type HomeDevice = {
  id: string;
  name: string;
  room: string;
  icon: IconName;
  on: boolean;
  /** 켜졌을 때 덧붙일 말. 예: 밝기 60% */
  note?: string;
  /** 모두 끄기에서 빼는 기기. 까닭을 쓴다. */
  keep?: string;
  /** 연결이 끊긴 때. 있으면 누를 수 없다. */
  lost?: string;
  /** 예시용. 처음 한 번은 답하지 않는다. */
  slow?: boolean;
};
const DEVICES: HomeDevice[] = [
  { id: 'lamp', name: '거실 등', room: '거실', icon: 'light', on: true, note: '밝기 60%' },
  { id: 'air', name: '공기청정기', room: '거실', icon: 'air', on: true, note: '약하게' },
  { id: 'fridge', name: '냉장고', room: '부엌', icon: 'ac_unit', on: true, note: '3도', keep: '음식이 상할 수 있어서' },
  { id: 'hood', name: '부엌 등', room: '부엌', icon: 'lightbulb', on: false },
  { id: 'porch', name: '현관 등', room: '현관', icon: 'flashlight_on', on: false, slow: true },
  { id: 'cam', name: '현관 카메라', room: '현관', icon: 'photo_camera', on: true, lost: '오늘 오전 9시 12분' },
];

/** 기기가 답할 때까지는 켜졌다고 하지 않는다. 답이 없으면 원래대로 두고 알린다. */
export function DeviceControl({ thumb = false, devices = DEVICES, onToggle }: P & { devices?: HomeDevice[]; onToggle?: (id: string, on: boolean) => void } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(devices.map((d) => [d.id, d.on])));
  const [busy, setBusy] = useState<string[]>([]);
  const [tried, setTried] = useState<string[]>([]);
  const [fail, setFail] = useState('');
  const [room, setRoom] = useState('모든 방');
  const [undo, setUndo] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const cut = demo.is('offline');
  const rooms = ['모든 방', ...new Set(devices.map((d) => d.room))];
  const list = devices.filter((d) => room === '모든 방' || d.room === room);
  const canOff = list.filter((d) => on[d.id] && !d.keep && !d.lost && !busy.includes(d.id));
  const flip = (d: HomeDevice) => {
    const next = !on[d.id];
    setBusy((b) => [...b, d.id]);
    setFail('');
    setUndo([]);
    setSay(`${josa(d.name, '을/를')} ${next ? '켜는' : '끄는'} 중이에요.`);
    later(900, () => {
      setBusy((b) => b.filter((x) => x !== d.id));
      if (d.slow && !tried.includes(d.id)) { setTried((t) => [...t, d.id]); setFail(d.id); setSay(''); return; }
      setOn((o) => ({ ...o, [d.id]: next }));
      setSay(`${josa(d.name, '을/를')} ${next ? '켰어요' : '껐어요'}.`);
      onToggle?.(d.id, next);
    });
  };
  /** 여러 개도 답이 온 것만 바꾸고, 답이 없는 기기는 이름을 알린다. */
  const put = (ids: string[], v: boolean, word: (n: number) => string) => {
    setBusy((b) => [...b, ...ids]); setFail(''); setUndo([]);
    setSay(`${ids.length}개를 ${v ? '켜는' : '끄는'} 중이에요.`);
    later(900, () => {
      const mute = devices.filter((d) => ids.includes(d.id) && d.slow && !tried.includes(d.id));
      const ok = ids.filter((i) => !mute.some((d) => d.id === i));
      setBusy((b) => b.filter((x) => !ids.includes(x)));
      setOn((o) => ({ ...o, ...Object.fromEntries(ok.map((i) => [i, v])) }));
      ok.forEach((i) => onToggle?.(i, v));
      if (mute.length) { setTried((t) => [...t, ...mute.map((d) => d.id)]); setFail(mute[0].id); }
      if (!v) setUndo(ok);
      setSay(word(ok.length));
    });
  };
  const bad = devices.find((d) => d.id === fail);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="기기" shape="tiles" title="우리 집 기기" />, empty: <Message heading="우리 집 기기" icon="home" title="아직 연결한 기기가 없어요" text="전구나 콘센트 하나부터 연결해 보세요." action="기기 연결하기" onAction={demo.back} />, offline: null, error: <LoadError what="기기를" heading="우리 집 기기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="우리 집 기기" sub={`${devices.filter((d) => on[d.id] && !d.lost).length}개 켜져 있어요`}>{!thumb && <button className="wc-btn is-outline" disabled={cut || canOff.length === 0} onClick={() => { const kept = list.filter((d) => on[d.id] && d.keep); put(canOff.map((d) => d.id), false, (n) => `${n}개를 껐어요.${kept.length ? ` ${josa(kept.map((d) => d.name).join(', '), '은/는')} ${kept[0].keep} 켜 두었어요.` : ''}`); }}>{room === '모든 방' ? '모두 끄기' : `${room} 모두 끄기`}</button>}</AiHead>
        {cut && <Notice kind="offline" title="집과 연결이 끊겼어요" text="오후 1시 50분의 모습이에요. 지금은 벽에 있는 스위치를 써 주세요." />}
        {bad && <Notice title={`${josa(bad.name, '이/가')} 답하지 않아요`} text={`아직 ${on[bad.id] ? '켜져' : '꺼져'} 있어요. 전원이 들어와 있는지 봐 주세요.`} action="다시 해 보기" onAction={() => flip(bad)} />}
        {!thumb && <div className="ai-ways" role="group" aria-label="방 고르기">{rooms.map((r) => <button key={r} className="ai-chip" aria-pressed={room === r} onClick={() => { setRoom(r); setUndo([]); }}>{r}</button>)}</div>}
        <ul className="ci-tiles">{list.slice(0, thumb ? 4 : undefined).map((d) => { const wait = busy.includes(d.id); return (
          <li key={d.id}><button className="ci-tile" role="switch" aria-checked={!d.lost && on[d.id]} aria-busy={wait || undefined} disabled={!!d.lost || cut} onClick={() => { if (!wait) flip(d); }}>
            <Icon name={d.lost ? 'cloud_off' : d.icon} size={26} filled={on[d.id] && !d.lost} />
            <span className="ai-grow"><b>{d.name}</b><small>{d.lost ? `${d.lost}부터 끊김` : wait ? (on[d.id] ? '끄는 중' : '켜는 중') : on[d.id] ? `켜짐${d.note ? ` · ${d.note}` : ''}` : '꺼짐'}</small></span>
          </button></li>); })}</ul>
        {!thumb && undo.length > 0 && <div className="ai-undo"><span className="ai-grow">{undo.length}개를 껐어요</span><button className="wc-btn is-text" onClick={() => put(undo, true, (n) => `${n}개를 다시 켰어요.`)}>되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 온도 맞추기 ── */

const deg = (n: number) => `${n % 1 ? n.toFixed(1) : n}도`;

/** 지금 온도와 바라는 온도를 다른 크기로 쓴다. 언제쯤 닿는지 함께 쓴다. */
export function Thermostat({ thumb = false, now = 20.5, start = 22, min = 16, max = 28, plan = '오후 10시', planTo = 19, onChange }: P & { now?: number; start?: number; min?: number; max?: number; plan?: string; planTo?: number; onChange?: (to: number) => void } = {}) {
  const [to, setTo] = useState(start);
  const loan = useBorrow(to, setTo);
  const demo = useDemoState((s) => { if (s === 'failed') loan.lend(Math.min(max, start + 1)); else loan.back(); });
  const [off, setOff] = useState(false);
  const [open, setOpen] = useState(false);
  const [hold, setHold] = useState('plan');
  const [say, setSay] = useState('');
  const id = useId();
  const cut = demo.is('offline');
  const put = (n: number) => { const v = Math.max(min, Math.min(max, n)); setTo(v); setSay(''); onChange?.(v); };
  const gap = to - now;
  const mins = Math.ceil((gap * 16) / 5) * 5;
  const line = off ? '난방을 껐어요' : open ? '창문이 열려 있어 난방을 멈췄어요' : gap > 0 ? `${deg(to)}까지 ${mins}분쯤 걸려요` : '이미 따뜻해서 난방을 쉬고 있어요';
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="온도" shape="tiles" title="거실 온도" />, offline: null, failed: null }}>
      <div className="wc ai">
        <AiHead title="거실 온도" sub={cut ? '오후 1시 50분에 잰 값이에요' : '방금 잰 값이에요 · 습도 45%'}><Mark state={!off && open ? 'warn' : undefined} icon={off ? 'block' : open ? 'air' : gap > 0 ? 'local_fire_department' : 'check'}>{off ? '꺼짐' : open ? '멈춤' : gap > 0 ? '데우는 중' : '쉬는 중'}</Mark></AiHead>
        {cut && <Notice kind="offline" title="온도 조절기와 연결이 끊겼어요" text="조절기는 마지막에 정한 대로 계속 움직여요. 벽에 있는 조절기에서 바꿀 수 있어요." />}
        {demo.is('failed') && <Notice title="온도를 바꾸지 못했어요" text={`조절기에는 아직 ${josa(deg(start), '으로/로')} 되어 있어요.`} action="다시 보내기" onAction={() => { demo.back(); setTo(to); onChange?.(to); setSay(`조절기를 ${josa(deg(to), '으로/로')} 맞췄어요.`); }} />}
        <section className="ai-answer ci-heat" data-off={off || undefined}>
          <p className="wc-muted">지금 {deg(now)}</p>
          <div className="ci-set"><button className="ci-step" aria-label="0.5도 낮추기" disabled={cut || off || to <= min} onClick={() => put(to - 0.5)}><Icon name="remove" size={28} /></button><output htmlFor={id} className="ci-huge">{off ? '꺼짐' : deg(to)}</output><button className="ci-step" aria-label="0.5도 높이기" disabled={cut || off || to >= max} onClick={() => put(to + 0.5)}><Icon name="add" size={28} /></button></div>
          <p role="status">{line}</p>
          {!thumb && <div className="ci-wide"><label htmlFor={id} className="wc-visually-hidden">바라는 온도</label><input id={id} type="range" className="cr-range" min={min} max={max} step={0.5} value={to} disabled={cut || off} aria-valuetext={deg(to)} onChange={(e) => put(Number(e.target.value))} /><div className="cr-ends" aria-hidden="true"><span>{deg(min)}</span><span>{deg(max)}</span></div></div>}
        </section>
        {!thumb && <>
          {to !== start && !off && <fieldset className="sv-picks"><legend>이 온도를 언제까지 둘까요?</legend><Pick name={`${id}h`} on={hold === 'plan'} onPick={() => { setHold('plan'); setSay(`${plan}까지 ${josa(deg(to), '으로/로')} 두어요.`); }} title={`${plan}까지`} note={`그 뒤에는 정해 둔 ${josa(deg(planTo), '으로/로')} 돌아가요`} /><Pick name={`${id}h`} on={hold === 'keep'} onPick={() => { setHold('keep'); setSay(`바꿀 때까지 ${josa(deg(to), '으로/로')} 두어요.`); }} title="바꿀 때까지 계속" note="정해 둔 시간표를 쉬어요" /></fieldset>}
          <div className="wc-row"><button className="wc-btn is-outline" disabled={cut} onClick={() => { setOff(!off); setSay(off ? '난방을 켰어요.' : `난방을 껐어요. 5도 아래로 내려가면 얼지 않게 저절로 켜져요.`); }}>{off ? '난방 켜기' : '난방 끄기'}</button><button className="wc-btn is-text" onClick={() => setOpen(!open)}>{open ? '창문을 닫았다고 치기 (예시)' : '창문이 열렸다고 치기 (예시)'}</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자동으로 하기 ── */

export type HomeRule = { id: string; name: string; when: string; only: string; act: string; on: boolean; last: string };
const WHENS = ['해가 지면', '밤 11시가 되면', '현관문이 열리면', '아무도 없으면'];
const ONLYS = ['언제나', '집에 사람이 있을 때만', '평일에만'];
const ACTS = ['거실 등을 켜요', '거실 등을 꺼요', '모든 등을 꺼요', '난방을 19도로 낮춰요'];
const RULES: HomeRule[] = [
  { id: 'eve', name: '저녁 불 켜기', when: '해가 지면', only: '집에 사람이 있을 때만', act: '거실 등을 켜요', on: true, last: '어제 오후 5시 18분에 했어요' },
  { id: 'out', name: '나갈 때 끄기', when: '아무도 없으면', only: '언제나', act: '모든 등을 꺼요', on: true, last: '오늘 오전 8시 40분에는 안 했어요. 거실에 사람이 있었어요' },
];
const AGAINST: Record<string, string[]> = { '거실 등을 켜요': ['거실 등을 꺼요', '모든 등을 꺼요'], '거실 등을 꺼요': ['거실 등을 켜요'], '모든 등을 꺼요': ['거실 등을 켜요'] };

/** 만든 것을 한 문장으로 다시 읽어 준다. 서로 어긋나면 저장하기 전에 알린다. */
export function HomeRoutine({ thumb = false, rules = RULES, onSave }: P & { rules?: HomeRule[]; onSave?: (rule: HomeRule) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(rules);
  const [make, setMake] = useState(false);
  const [when, setWhen] = useState(WHENS[0]);
  const [only, setOnly] = useState(ONLYS[0]);
  const [act, setAct] = useState(ACTS[1]);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const id = useId();
  const clash = list.find((r) => r.on && r.when === when && AGAINST[act]?.includes(r.act));
  const same = list.find((r) => r.when === when && r.only === only && r.act === act);
  const line = `${when}, ${only === '언제나' ? '' : `${only} `}${act}`;
  const shut = () => { setMake(false); setTimeout(() => opener.current?.focus()); };
  const save = () => {
    const rule: HomeRule = { id: `n${list.length}`, name: line, when, only, act, on: true, last: '아직 한 적이 없어요' };
    setList([...list, rule]);
    setSay('저장했어요. 다음에 때가 되면 저절로 해요.');
    onSave?.(rule);
    shut();
  };
  const field = (key: string, label: string, value: string, all: string[], set: (v: string) => void) => <div className="ai-field"><label htmlFor={id + key}>{label}</label><select id={id + key} className="ws-select" value={value} onChange={(e) => { set(e.target.value); setSay(''); }}>{all.map((o) => <option key={o}>{o}</option>)}</select></div>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="자동으로 할 일" title="자동으로 하기" />, empty: <Message heading="자동으로 하기" icon="auto_stories" title="아직 정한 것이 없어요" text="해가 지면 불을 켜는 것처럼 되풀이하는 일을 맡겨 보세요." action="처음 만들기" onAction={demo.back} />, error: <LoadError what="자동으로 할 일을" heading="자동으로 하기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="자동으로 하기" sub={`${list.filter((r) => r.on).length}개가 켜져 있어요`} />
        <ul className="tw-cards">{list.slice(0, thumb ? 2 : undefined).map((r) => <li key={r.id}><article className="ai-answer" aria-labelledby={`${id}${r.id}`}>
          <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${r.id}`} className="cr-name">{r.name}</h4>{r.name !== `${r.when}, ${r.only === '언제나' ? '' : `${r.only} `}${r.act}` && <p>{r.when}, {r.only !== '언제나' && `${r.only} `}{r.act}</p>}<small>{r.on ? r.last : '꺼 두었어요'}</small></div><label className="ci-on"><input type="checkbox" checked={r.on} aria-label={`${r.name} 켜 두기`} onChange={() => { const foe = !r.on && list.find((x) => x.on && x.id !== r.id && x.when === r.when && AGAINST[r.act]?.includes(x.act)); if (foe) { setSay(`같은 때에 "${foe.name}"도 켜져 있어서 서로 어긋나요. 그것을 끈 뒤에 켜 주세요.`); return; } setList(list.map((x) => (x.id === r.id ? { ...x, on: !x.on } : x))); setSay(`${josa(r.name, '을/를')} ${r.on ? '꺼 두었어요' : '켰어요'}.`); }} /><span aria-hidden="true">{r.on ? '켜짐' : '꺼짐'}</span></label></div>
          {!thumb && <button className="wc-btn is-text tw-start" aria-label={`${r.name} 지금 한 번 해 보기`} onClick={() => setSay(`한 번 해 봤어요: ${r.act} (예시)`)}>지금 한 번 해 보기</button>}
        </article></li>)}</ul>
        {!thumb && (make ? <section className="ai-box">
          <h4 ref={title} tabIndex={-1}>새로 만들기</h4>
          {field('w', '언제', when, WHENS, setWhen)}{field('o', '이럴 때만', only, ONLYS, setOnly)}{field('a', '할 일', act, ACTS, setAct)}
          <p className="cr-big" aria-live="polite">{line}</p>
          {clash && <p className="ai-warn" role="alert"><Icon name="warning" size={18} />같은 때에 "{clash.name}"{josa(clash.name, '이/가').slice(clash.name.length)} {clash.act.replace(/요$/, '')}서 서로 어긋나요. 때나 할 일을 바꾸거나 그것을 꺼 주세요.</p>}
          {!clash && same && <p className="ai-warn" role="alert"><Icon name="info" size={18} />똑같은 것이 이미 있어요.</p>}
          <div className="wc-row"><button className="wc-btn is-filled" disabled={!!clash || !!same} onClick={save}>저장</button><button className="wc-btn is-text" onClick={shut}>그만두기</button></div>
        </section> : <button ref={opener} className="wc-btn is-filled" onClick={() => { setMake(true); setSay(''); setTimeout(() => title.current?.focus()); }}><Icon name="add" size={18} />새로 만들기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 전기 사용량 ── */

export type EnergyDay = { day: string; kwh: number; was: number };
const WEEK: EnergyDay[] = [{ day: '목', kwh: 7.2, was: 7.9 }, { day: '금', kwh: 7.8, was: 8.1 }, { day: '토', kwh: 10.4, was: 9.2 }, { day: '일', kwh: 11.1, was: 9.6 }, { day: '월', kwh: 7.4, was: 7.7 }, { day: '화', kwh: 7.1, was: 7.5 }, { day: '수', kwh: 5.3, was: 7.6 }];
const PARTS = [{ name: '난방기', kwh: 21, sure: true }, { name: '냉장고', kwh: 9, sure: true }, { name: '조명과 나머지', kwh: 26.3, sure: false }];
const one = (n: number) => String(Math.round(n * 10) / 10);

/** 이번 달이 얼마쯤 나올지를 폭으로 쓴다. 견줄 때는 같은 길이끼리 견준다. */
export function EnergyUsage({ thumb = false, days = WEEK, month = { kwh: 182, bill: 27400, low: 36000, high: 40000, was: 35200 }, parts = PARTS, until = '12월 23일 오후 2시', partial = '오후 2시' }: P & { /** 기기마다 쓴 양 */ parts?: { name: string; kwh: number; sure: boolean }[]; /** 어느 때까지 받은 값인지 */ until?: string; /** 마지막 날이 덜 끝났으면 그때. 다 끝났으면 빈 글 */ partial?: string; days?: EnergyDay[]; month?: { kwh: number; bill: number; low: number; high: number; was: number } } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(days.length - 1);
  const [table, setTable] = useState(false);
  const top = Math.max(...days.flatMap((d) => [d.kwh, d.was]));
  const d = days[at];
  const last = !!partial && at === days.length - 1;
  const diff = d.kwh - d.was;
  const all = parts.reduce((n, p) => n + p.kwh, 0);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="전기 사용량" shape="chart" title="전기 사용량" />, empty: <Message heading="전기 사용량" icon="bolt" title="아직 모은 값이 없어요" text="계량기를 연결하고 하루가 지나면 보여요." />, error: <LoadError what="전기 사용량을" heading="전기 사용량" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="전기 사용량" sub={`${until}까지`}>{!thumb && <button className="ai-chip" aria-pressed={table} onClick={() => setTable(!table)}>표로 보기</button>}</AiHead>
        <section className="ai-box"><h4>이번 달 요금</h4><p className="cr-big">{won(month.low)}~{won(month.high)}쯤 나와요</p><p>지금까지 {month.kwh}kWh, 약 {won(month.bill)}<small>지난달은 {won(month.was)}이었어요 · 어림한 값이라 고지서와 다를 수 있어요</small></p></section>
        {table ? <table className="st-table"><caption className="wc-visually-hidden">날마다 쓴 전기</caption><thead><tr><th scope="col">요일</th><th scope="col">이번 주</th><th scope="col">지난주</th></tr></thead><tbody>{days.map((x, i) => <tr key={x.day}><th scope="row">{x.day}요일{i === days.length - 1 && partial && ` (${partial}까지)`}</th><td>{x.kwh}kWh</td><td>{x.was}kWh</td></tr>)}</tbody></table> : <section>
          <h4>날마다 쓴 전기</h4>
          <ul className="ci-bars">{days.map((x, i) => <li key={x.day}><button aria-pressed={at === i} aria-label={`${x.day}요일 ${x.kwh}kWh, 지난주 ${x.was}kWh`} onClick={() => setAt(i)}><span className="ci-bar" aria-hidden="true"><i style={{ height: `${(x.kwh / top) * 100}%` }} data-part={(!!partial && i === days.length - 1) || undefined} /><b style={{ bottom: `${(x.was / top) * 100}%` }} /></span><span aria-hidden="true">{x.day}</span></button></li>)}</ul>
          {!thumb && <p className="wc-muted">막대는 이번 주, 가로줄은 지난주 같은 요일이에요.</p>}
          {!thumb && <p role="status"><b>{d.day}요일 {d.kwh}kWh</b>{last ? <small>아직 {partial}라 지난주 하루와 견주지 않아요</small> : <small>지난주보다 {one(Math.abs(diff))}kWh {diff > 0 ? '더 썼어요' : diff < 0 ? '덜 썼어요' : '차이가 없어요'}</small>}</p>}</section>}
        {!thumb && <section><h4>어디에 썼나요 · 이번 주</h4><ul className="ai-list">{parts.map((p) => <li key={p.name}><span className="ai-grow"><b>{p.name}</b><small>{p.sure ? '콘센트에서 잰 값' : '남은 값으로 어림했어요'}</small><span className="ai-meter ci-meter" aria-hidden="true"><i style={{ width: `${(p.kwh / all) * 100}%` }} /></span></span><b>{p.kwh}kWh</b></li>)}</ul></section>}
      </div>
    </States>
  );
}

/* ── 집 전기 흐름 ── */

type Flow = { sun: number; home: number; store: number; grid: boolean; name: string };
const FLOWS: Record<string, Flow> = {
  noon: { name: '낮', sun: 2.4, home: 1.1, store: 68, grid: true },
  night: { name: '저녁', sun: 0, home: 1.8, store: 84, grid: true },
  out: { name: '정전', sun: 0, home: 0.6, store: 84, grid: false },
};

/** 어디서 와서 어디로 가는지 문장과 굵기로 함께 보인다. 정전 때 몇 시간 쓰는지 쓴다. */
export function EnergyFlow({ thumb = false, size = 10, flows = FLOWS }: P & { /** 배터리 크기(kWh) */ size?: number; flows?: Record<string, Flow> } = {}) {
  const demo = useDemoState();
  const keys = Object.keys(flows);
  const [k, setK] = useState(keys[0]);
  const [keep, setKeep] = useState(30);
  const id = useId();
  const f = flows[k];
  const left = f.sun - f.home;
  const full = f.store >= 100;
  const inBat = left > 0 && !full ? Math.min(left, 0.9) : 0;
  const sold = left > 0 && f.grid ? left - inBat : 0;
  const need = left < 0 ? -left : 0;
  const fromBat = need > 0 && (!f.grid || f.store > keep) ? need : 0;
  const bought = f.grid ? need - fromBat : 0;
  const rows = ([['햇빛', '집', Math.min(f.sun, f.home), 'sunny'], ['햇빛', '배터리', inBat, 'sunny'], ['햇빛', '전기 회사', sold, 'sunny'], ['배터리', '집', fromBat, 'battery_full'], ['전기 회사', '집', bought, 'bolt']] as [string, string, number, IconName][]).filter((r) => r[2] > 0.04);
  const hours = (pct: number, kw: number) => Math.floor((size * pct) / 100 / kw);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="전기 흐름" title="집 전기 흐름" />, offline: null, error: <LoadError what="전기 흐름을" heading="집 전기 흐름" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="집 전기 흐름" sub={`집에서 ${one(f.home)}kW를 쓰고 있어요`}><Mark state={f.grid ? undefined : 'warn'} icon={f.grid ? 'check' : 'warning'}>{f.grid ? '전기 회사와 이어짐' : '정전 중'}</Mark></AiHead>
        {demo.is('offline') && <Notice kind="offline" title="값을 새로 받지 못하고 있어요" text="오후 1시 50분의 흐름이에요. 전기는 그대로 흘러요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="때 고르기 (예시)">{keys.map((x) => <button key={x} className="ai-chip" aria-pressed={k === x} onClick={() => setK(x)}>{flows[x].name}</button>)}</div>}
        {!f.grid && <section className="ai-box cr-alert" role="alert"><h4>정전이라 배터리로 쓰고 있어요</h4><p>지금처럼 쓰면 {hours(f.store, f.home)}시간쯤 가요. 난방기와 전기 주전자는 쉬어 주세요.</p></section>}
        <ul className="ci-flow" aria-label="지금 흐르는 전기">{rows.map(([a, b, kw, icon]) => <li key={a + b}><span className="wc-visually-hidden">{a}에서 {josa(b, '으로/로')} {one(kw)}kW</span><Icon name={icon} size={22} /><b aria-hidden="true">{a}</b><span className="ci-pipe" aria-hidden="true" style={{ height: 4 + kw * 6 }} /><Icon name="arrow_forward" size={18} /><b aria-hidden="true">{b}</b><span className="ci-kw" aria-hidden="true">{one(kw)}kW</span></li>)}</ul>
        <section className="ai-answer"><div className="tw-top"><h4 className="ai-grow">배터리 {f.store}%</h4><small>{inBat > 0 ? '채우는 중' : fromBat > 0 ? '쓰는 중' : '쉬는 중'}</small></div><div className="ai-meter" role="meter" aria-label="배터리" aria-valuemin={0} aria-valuemax={100} aria-valuenow={f.store}><i style={{ width: `${f.store}%` }} /></div>
          {!thumb && <div className="cr-dial"><div className="tw-top"><label htmlFor={id} className="ai-grow">정전 때 쓸 만큼 남기기</label><output htmlFor={id}>{keep}%</output></div><input id={id} type="range" className="cr-range" min={0} max={90} step={10} value={keep} aria-valuetext={`${keep}%, 꼭 필요한 것만 쓰면 ${hours(keep, 0.4)}시간쯤`} onChange={(e) => setKeep(Number(e.target.value))} /><p className="wc-muted">{keep ? `꼭 필요한 것만 쓰면 ${hours(keep, 0.4)}시간쯤 버텨요. 평소에는 이 아래로 쓰지 않아요.` : '남기지 않으면 정전 때 바로 꺼질 수 있어요.'}</p></div>}</section>
      </div>
    </States>
  );
}

/* ── 집 위험 알림 ── */

type Danger = { name: string; icon: IconName; title: string; where: string; todo: string[]; quiet: boolean };
const DANGERS: Record<string, Danger> = {
  smoke: { name: '연기', icon: 'local_fire_department', title: '부엌에서 연기가 나요', where: '부엌 연기 감지기 · 오후 2시 3분', todo: ['지금 집 밖으로 나가세요', '엘리베이터 말고 계단으로 가세요', '밖에서 급한 번호로 전화하세요'], quiet: false },
  water: { name: '물', icon: 'waves', title: '세탁기 아래에 물이 있어요', where: '세탁실 물 감지기 · 오후 2시 3분', todo: ['수도 밸브를 잠그세요', '젖은 콘센트는 만지지 마세요', '물이 멈췄는지 보세요'], quiet: true },
};

/** 무엇이 일어났는지보다 지금 할 일을 크게 쓴다. 소리를 꺼도 알림은 남는다. */
export function HomeAlert({ thumb = false, dangers = DANGERS }: P & { dangers?: Record<string, Danger> } = {}) {
  const demo = useDemoState();
  const later = useLater();
  const keys = Object.keys(dangers);
  const [k, setK] = useState(keys[0]);
  const [mute, setMute] = useState(false);
  const [valve, setValve] = useState<'open' | 'busy' | 'shut'>('open');
  const [over, setOver] = useState<'' | 'ask' | 'yes'>('');
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const d = dangers[k];
  const pick = (x: string) => { setK(x); setMute(false); setValve('open'); setOver(''); setSay(''); };
  const focus = () => setTimeout(() => title.current?.focus());
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="집 안전" icon="shield" title="위험한 것이 없어요" text="감지기 4개가 모두 켜져 있어요. 오늘 오후 2시에 확인했어요." />, offline: null }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text={d.quiet ? '감지기는 집에서 계속 소리로 알려요.' : '감지기는 집에서 계속 소리로 알려요. 연기 냄새가 나면 앱을 기다리지 말고 나가세요.'} />}
        {!thumb && <div className="ai-ways" role="group" aria-label="알림 고르기 (예시)">{keys.map((x) => <button key={x} className="ai-chip" aria-pressed={k === x} onClick={() => pick(x)}>{dangers[x].name}</button>)}</div>}
        {over === 'yes' ? <section className="ai-answer"><h3 ref={title} tabIndex={-1}>이제 괜찮다고 적었어요</h3><p>{d.where}<small>기록은 남아 있어요. 다시 감지하면 바로 알려요.</small></p><button className="wc-btn is-outline tw-start" onClick={() => { setOver(''); focus(); }}>아직 위험해요</button></section> : <section className="ai-answer ci-danger">
          <div role="alert"><p className="ci-danger-top"><Icon name={d.icon} size={32} /><span>지금 위험해요</span></p><h3 ref={title} tabIndex={-1}>{d.title}</h3><p className="ci-now">{d.todo[0]}</p></div>
          <ol className="ci-todo" start={2}>{d.todo.slice(1).map((t) => <li key={t}>{t}</li>)}</ol>
          <p className="wc-muted">{d.where}{mute && ' · 소리를 껐어요'}</p>
          {d.quiet && demo.is('offline') && valve !== 'shut' && <p className="ai-warn" role="status"><Icon name="warning" size={18} />앱으로 밸브를 잠글 수 없어요. 밸브를 손으로 직접 잠그세요.</p>}
          {!thumb && <div className="wc-row">{d.quiet ? <button className="wc-btn is-filled" disabled={valve !== 'open' || demo.is('offline')} onClick={() => { setValve('busy'); setSay('수도 밸브를 잠그고 있어요.'); later(900, () => { setValve('shut'); setSay('수도 밸브를 잠갔어요. (예시)'); }); }}>{valve === 'open' ? '수도 밸브 잠그기' : valve === 'busy' ? '잠그는 중' : '밸브를 잠갔어요'}</button> : <button className="wc-btn is-filled" onClick={() => setSay('급한 번호로 전화를 걸어요. (예시)')}><Icon name="call" size={18} />급한 번호로 전화</button>}<button className="wc-btn is-outline" onClick={() => setSay('바다에게 전화를 걸어요. (예시)')}>가족에게 전화</button></div>}
          {!thumb && <div className="wc-row"><button className="wc-btn is-text" disabled={!d.quiet} onClick={() => { setMute(!mute); setSay(mute ? '소리를 켰어요.' : '소리를 껐어요. 알림은 그대로 있어요.'); }}><Icon name={mute ? 'volume_up' : 'volume_off'} size={18} />{mute ? '소리 켜기' : '소리 끄기'}</button><button className="wc-btn is-text" onClick={() => setOver('ask')}>이제 괜찮아요</button></div>}
          {!thumb && !d.quiet && <p className="wc-muted">연기가 있는 동안에는 소리를 끌 수 없어요.</p>}
          {over === 'ask' && <div className="ai-box"><p><b>직접 확인했나요?</b><small>{josa(d.name, '이/가')} 아직 감지되고 있어요. 확인하지 않았다면 그대로 두세요.</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setOver('yes'); setSay(''); focus(); }}>직접 봤고 괜찮아요</button><button className="wc-btn is-text" onClick={() => setOver('')}>돌아가기</button></div></div>}
        </section>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 문과 손님 열쇠 ── */

export type GuestKey = { id: string; name: string; when: string; used: string };
const KEYS: GuestKey[] = [{ id: 'a', name: '할머니', when: '언제나', used: '어제 오후 4시에 열었어요' }, { id: 'b', name: '청소하는 분', when: '금요일 오전 10시~오후 1시', used: '아직 쓰지 않았어요' }];
const SPANS = ['오늘 하루', '이번 주말', '내가 없앨 때까지'];

/** 문을 여는 일은 한 번 더 묻는다. 열쇠마다 언제까지인지 쓴다. */
export function DoorAccess({ thumb = false, keys = KEYS, onOpen }: P & { keys?: GuestKey[]; onOpen?: () => void } = {}) {
  const [door, setDoor] = useState<'shut' | 'ask' | 'busy' | 'open'>('shut');
  const demo = useDemoState((s) => { if (s === 'offline' && door !== 'open') setDoor('shut'); });
  const later = useLater();
  const [sec, setSec] = useState(10);
  const [list, setList] = useState(keys);
  const [gone, setGone] = useState<GuestKey | null>(null);
  const [make, setMake] = useState(false);
  const [name, setName] = useState('');
  const [span, setSpan] = useState(SPANS[0]);
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const yes = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLButtonElement>(null);
  const id = useId();
  const cut = demo.is('offline');
  const jam = demo.is('failed');
  /** 여는 사이에 끊기면 열렸다고 하지 않는다. */
  const stop = useRef(cut);
  useEffect(() => { stop.current = cut; }, [cut]);
  const lock = () => { setDoor('shut'); setSec(10); setSay('문을 잠갔어요.'); };
  useTick(door === 'open' && !jam && !cut, 1000, () => { if (sec <= 1) lock(); else setSec(sec - 1); });
  const open = () => { setDoor('busy'); later(800, () => { if (stop.current) { setDoor('shut'); setSay(''); return; } setDoor('open'); setSec(10); setSay('문을 열었어요. 10초 뒤에 저절로 잠겨요.'); onOpen?.(); setTimeout(() => main.current?.focus()); }); };
  const add = () => {
    if (!name.trim()) { setBad('누구의 열쇠인지 써 주세요.'); document.getElementById(`${id}n`)?.focus(); return; }
    setList([...list, { id: `k${Date.now()}`, name: name.trim(), when: span, used: '아직 쓰지 않았어요' }]);
    setSay(`${name.trim()}의 열쇠를 만들었어요. ${span} 쓸 수 있어요.`); setName(''); setMake(false);
  };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="문" title="현관문" />, failed: null, offline: null }}>
      <div className="wc ai">
        <AiHead title="현관문" sub={cut ? '오후 1시 50분에 잠겨 있었어요' : '방금 확인했어요'} />
        {cut && <Notice kind="offline" title="문과 연결이 끊겼어요" text="지금 잠겨 있는지 알 수 없어요. 번호나 열쇠로 열 수 있어요." />}
        {jam && <Notice title="문이 덜 닫혔어요" text="잠금쇠가 끝까지 들어가지 않았어요. 문을 꼭 닫고 다시 잠가 주세요." action="다시 잠그기" onAction={() => { demo.back(); lock(); }} />}
        <section className="ai-answer ci-door" data-open={(!cut && (door === 'open' || jam)) || undefined}>
          <Icon name={cut ? 'help' : door === 'open' || jam ? 'lock_open' : 'lock'} size={44} filled={!(cut || door === 'open' || jam)} />
          <p className="cr-big">{cut ? '알 수 없어요' : jam ? '안 잠겼어요' : door === 'open' ? '열려 있어요' : door === 'busy' ? '여는 중이에요' : '잠겨 있어요'}</p>
          {door === 'open' && !jam && !cut && <p className="wc-muted">{sec}초 뒤에 저절로 잠겨요</p>}
          {!thumb && !jam && (door === 'ask' ? <div className="wc-row op-center" role="group" aria-label="문을 열까요?"><button ref={yes} className="wc-btn is-filled" onClick={open}>네, 문 열기</button><button className="wc-btn is-text" onClick={() => { setDoor('shut'); setTimeout(() => main.current?.focus()); }}>그만두기</button></div> : <button ref={main} className={`wc-btn op-big ${door === 'open' ? 'is-filled' : 'is-outline'}`} disabled={cut || door === 'busy'} onClick={() => { if (door === 'open') lock(); else { setDoor('ask'); setTimeout(() => yes.current?.focus()); } }}>{door === 'open' ? '지금 잠그기' : '문 열기'}</button>)}
        </section>
        {!thumb && <section><h4>손님 열쇠</h4>{list.length === 0 ? <p className="wc-muted cr-pad">나눠 준 열쇠가 없어요.</p> : <ul className="ai-list">{list.map((x) => <li key={x.id}><Icon name="key" size={22} /><span className="ai-grow"><b>{x.name}</b><small>{x.when} · {x.used}</small></span><button className="wc-btn is-text sv-danger" aria-label={`${x.name} 열쇠 없애기`} disabled={cut} onClick={() => { setList(list.filter((y) => y.id !== x.id)); setGone(x); setSay(`${x.name}의 열쇠를 없앴어요. 이제 문을 열 수 없어요.`); }}>없애기</button></li>)}</ul>}
          {gone && <div className="ai-undo tw-gap"><span className="ai-grow">{gone.name}의 열쇠를 없앴어요</span><button className="wc-btn is-text" onClick={() => { setList([...list, gone]); setGone(null); setSay('되돌렸어요.'); }}>되돌리기</button></div>}</section>}
        {!thumb && (make ? <section className="ai-box"><h4>새 열쇠</h4><div className="ai-field"><label htmlFor={`${id}n`}>누구에게</label><input id={`${id}n`} className="wc-input" value={name} placeholder="예: 물 주러 오는 이웃" aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setName(e.target.value); setBad(''); }} /><span id={`${id}e`} className="wc-error" role="alert">{bad}</span></div><fieldset className="tw-tags ai-ways"><legend>언제까지</legend>{SPANS.map((s) => <label key={s} className="ai-chip" data-on={span === s || undefined}><input type="radio" name={`${id}s`} checked={span === s} onChange={() => setSpan(s)} />{s}</label>)}</fieldset><div className="wc-row"><button className="wc-btn is-filled" onClick={add}>열쇠 만들기</button><button className="wc-btn is-text" onClick={() => { setMake(false); setBad(''); }}>그만두기</button></div></section> : <button className="wc-btn is-outline" disabled={cut} onClick={() => { setMake(true); setGone(null); }}><Icon name="add" size={18} />손님 열쇠 만들기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 기기 연결하기 ── */

const FOUND = [{ id: 'l2', name: '전구', note: '상자의 번호 끝자리 4F2A' }, { id: 'p1', name: '콘센트', note: '상자의 번호 끝자리 81C0' }];
const ROOMS = ['거실', '부엌', '방', '현관'];

/** 한 번에 하나만 시킨다. 못 찾으면 무엇을 볼지 차례대로 쓴다. */
export function DeviceSetup({ thumb = false, found = FOUND, wifi = '우리집', onDone }: P & { found?: { id: string; name: string; note: string }[]; wifi?: string; onDone?: (d: { id: string; name: string; room: string }) => void } = {}) {
  const later = useLater();
  const [step, setStep] = useState(thumb ? 1 : 0);
  const [look, setLook] = useState<'busy' | 'none' | 'ok'>(thumb ? 'ok' : 'busy');
  const [pick, setPick] = useState(thumb ? found[0].id : '');
  const put = (v: { step: number; look: typeof look; pick: string }) => { setStep(v.step); setLook(v.look); setPick(v.pick); };
  const loan = useBorrow({ step, look, pick }, put);
  const demo = useDemoState((s) => { if (s === 'failed') loan.lend({ step: 2, look: 'ok', pick: pick || found[0].id }); else loan.back(); });
  const [join, setJoin] = useState(false);
  const [room, setRoom] = useState(ROOMS[0]);
  const [name, setName] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const run = useRef(0);
  const id = useId();
  const go = (n: number) => { setStep(n); setTimeout(() => title.current?.focus()); };
  const find = (ok: boolean) => { const r = (run.current += 1); setLook('busy'); setPick(''); later(1200, () => { if (run.current !== r) return; setLook(ok ? 'ok' : 'none'); setTimeout(() => title.current?.focus()); }); };
  const heads = ['기기의 전원을 켜 주세요', look === 'busy' ? '기기를 찾고 있어요' : look === 'none' ? '기기를 못 찾았어요' : '어떤 기기인가요?', '와이파이에 이어 주세요', '어디에 두나요?', '연결했어요'];
  const thing = found.find((f) => f.id === pick);
  const link = () => { setJoin(true); later(1000, () => { setJoin(false); setName(`${room} ${thing?.name ?? '기기'}`); go(3); }); };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        {demo.is('failed') && <Notice title="와이파이에 잇지 못했어요" text="기기와 공유기를 가까이 두고 다시 해 주세요. 지금까지 고른 것은 남아 있어요." action="다시 해 보기" onAction={() => { demo.back(); put({ step, look, pick }); link(); }} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="기기를 찾는 것까지는 할 수 있어요. 마치려면 인터넷이 필요해요." />}
        <div>{step < 4 && <p className="wc-muted">4단계 가운데 {step + 1}번째</p>}<h3 ref={title} tabIndex={-1} id={`${id}h`}>{heads[step]}</h3><span className="wc-visually-hidden" role="status">{step === 1 && look === 'ok' ? `기기 ${found.length}개를 찾았어요` : step === 1 && look === 'none' ? '기기를 못 찾았어요' : join ? '와이파이에 잇는 중이에요' : ''}</span></div>
        {step === 0 && <><p>기기의 불빛이 천천히 깜빡이면 준비된 거예요.</p><div className="ci-blink" aria-hidden="true"><Icon name="lightbulb" size={56} /></div><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { go(1); find(true); }}>깜빡여요</button><button className="wc-btn is-text" onClick={() => { go(1); setLook('none'); }}>안 깜빡여요</button></div></>}
        {step === 1 && look === 'busy' && <><div className="wc-bar is-indeterminate" role="progressbar" aria-label="기기 찾기"><span /></div><p className="wc-muted">가까이 있는 기기를 찾아요. 위치는 저장하지 않아요.</p><button className="wc-btn is-text" onClick={() => { run.current += 1; go(0); }}>그만 찾기</button></>}
        {step === 1 && look === 'none' && <><ol className="ci-todo"><li>전원을 껐다가 10초 뒤에 켜 주세요</li><li>연결할 기기를 한 걸음 안으로 가까이 두세요</li><li>그래도 안 되면 버튼을 5초 동안 눌러 처음 상태로 돌려 주세요</li></ol><div className="wc-row"><button className="wc-btn is-filled" onClick={() => find(true)}>다시 찾기</button><button className="wc-btn is-text" onClick={() => go(0)}>이전</button></div></>}
        {step === 1 && look === 'ok' && <><fieldset className="sv-picks" aria-labelledby={`${id}h`}>{found.map((f) => <Pick key={f.id} name={`${id}f`} on={pick === f.id} onPick={() => setPick(f.id)} title={f.name} note={f.note} />)}</fieldset>{!thumb && <div className="wc-row"><button className="wc-btn is-filled" disabled={!pick} onClick={() => go(2)}>다음</button><button className="wc-btn is-text" onClick={() => setLook('none')}>여기에 없어요</button></div>}</>}
        {step === 2 && <><section className="ai-box"><p><b>{wifi}</b><small>지금 쓰고 있는 와이파이예요. 저장해 둔 비밀번호를 그 기기에만 건네요.</small></p></section><div className="wc-row"><button className="wc-btn is-filled" disabled={join || demo.is('offline')} onClick={link}>{join ? '잇는 중' : `${josa(wifi, '으로/로')} 잇기`}</button><button className="wc-btn is-text" disabled={join} onClick={() => go(1)}>이전</button></div></>}
        {step === 3 && <><fieldset className="tw-tags ai-ways"><legend>방</legend>{ROOMS.map((r) => <label key={r} className="ai-chip" data-on={room === r || undefined}><input type="radio" name={`${id}r`} checked={room === r} onChange={() => { if (name === `${room} ${thing?.name}`) setName(`${r} ${thing?.name}`); setRoom(r); }} />{r}</label>)}</fieldset><div className="ai-field"><label htmlFor={`${id}n`}>부를 이름</label><input id={`${id}n`} className="wc-input" value={name} onChange={(e) => setName(e.target.value)} /></div><button className="wc-btn is-filled" disabled={!name.trim()} onClick={() => { onDone?.({ id: pick, name: name.trim(), room }); go(4); }}>마치기</button></>}
        {step === 4 && <><p>{josa(name.trim(), '을/를')} {room}에 두었어요. 잘 되는지 한 번 켜 보세요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setPick(''); setLook('busy'); go(0); }}>하나 더 연결하기</button></div></>}
      </div>
    </States>
  );
}

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';

/*
 * WSDS 1.13.0 음악·영상 제작 8종.
 * 소리와 영상은 없다. 재생은 시간만 흐르고 소리는 나지 않는다. 파일을 만들지 않는다.
 */
type P = { thumb?: boolean };

const sec = (n: number) => `${(Math.round(n * 10) / 10).toFixed(1)}초`;
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const round = (n: number) => Math.round(n * 10) / 10;

/** 이름, 값, 처음 값으로 되돌리기가 있는 막대 한 줄. */
function Dial({ label, value, min, max, step = 1, text, said, base, onSet }: { label: string; value: number; min: number; max: number; step?: number; text: string; /** 기호가 든 값을 읽는 글. */ said?: string; base?: number; onSet: (n: number) => void }) {
  const id = useId();
  return (
    <div className="cr-dial">
      <div className="tw-top"><label htmlFor={id} className="ai-grow">{label}</label><output htmlFor={id}>{text}</output>{base !== undefined && <button className="wc-icon-btn" aria-label={`${label} 처음 값으로`} disabled={value === base} onClick={() => { onSet(base); document.getElementById(id)?.focus(); }}><Icon name="restart_alt" size={20} /></button>}</div>
      <input id={id} type="range" className="cr-range" min={min} max={max} step={step} value={value} aria-valuetext={said ?? text} onChange={(e) => onSet(Number(e.target.value))} />
    </div>
  );
}

/** 초를 직접 쓰는 칸. 칸을 떠나거나 Enter 를 누를 때 정하고, 비우면 앞 값으로 돌아간다. */
function Seconds({ label, name, value, onSet }: { label: string; /** 같은 이름의 칸이 여럿일 때 화면낭독기가 읽을 이름. */ name?: string; value: number; onSet: (n: number) => void }) {
  const id = useId();
  const [text, setText] = useState<string | null>(null);
  const done = () => { if (text !== null && text.trim() && !Number.isNaN(Number(text))) onSet(Number(text)); setText(null); };
  return <div className="ai-field"><label htmlFor={id}>{label}</label><input id={id} type="number" step={0.1} min={0} className="wc-input" aria-label={name} value={text ?? value} onChange={(e) => setText(e.target.value)} onBlur={done} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); done(); } }} /></div>;
}

/* ── 여러 줄 편집 ── */

type Clip = { id: string; name: string; lane: number; at: number; len: number };
const LANES = ['목소리', '배경 음악', '그림'];
const CLIPS: Clip[] = [{ id: 'v1', name: '인사', lane: 0, at: 1, len: 5 }, { id: 'v2', name: '설명', lane: 0, at: 8, len: 9 }, { id: 'm1', name: '잔잔한 음악', lane: 1, at: 0, len: 18 }, { id: 'p1', name: '바다 사진', lane: 2, at: 0, len: 7 }, { id: 'p2', name: '산 사진', lane: 2, at: 7, len: 11 }];
const END = 20;

/** 끌기로 하는 일은 버튼과 화살표로도 된다. 겹치면 옮기지 않고 까닭을 쓴다. */
export function TrackEditor({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [clips, setClips] = useState(CLIPS);
  const [past, setPast] = useState<Clip[][]>([]);
  const [at, setAt] = useState('v2');
  const [head, setHead] = useState(6);
  const [play, setPlay] = useState(false);
  const [off, setOff] = useState<number[]>([]);
  const [lock, setLock] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const drag = useRef<{ x: number; at: number; w: number; moved: boolean; from: Clip[] } | null>(null);
  useTick(play, 100, () => setHead((h) => { if (h >= END) { setPlay(false); return 0; } return round(h + 0.1); }));
  const view = useRef<HTMLDivElement>(null);
  // 재생하는 동안 재생 머리가 보이게 옆으로 따라 민다.
  useEffect(() => { const v = view.current; const h = v?.querySelector<HTMLElement>('.cr-head'); if (!play || !v || !h) return; const a = h.getBoundingClientRect().left - v.getBoundingClientRect().left; if (a > v.clientWidth - 24 || a < 0) v.scrollLeft += a - v.clientWidth / 2; }, [play, head]);
  const clip = clips.find((c) => c.id === at);
  const save = (next: Clip[], word: string) => { setPast([...past, clips]); setClips(next); setSay(word); };
  const hit = (c: Clip, to: number, list = clips) => list.find((o) => o.id !== c.id && o.lane === c.lane && to < o.at + o.len && o.at < to + c.len);
  const held = (c: Clip) => { if (!lock.includes(c.lane)) return false; setSay(`${LANES[c.lane]} 줄이 잠겨 있어요. 자물쇠를 풀면 고칠 수 있어요.`); return true; };
  const go = (want: number) => {
    if (!clip || held(clip)) return;
    const to = round(clamp(want, 0, END - clip.len));
    if (to === clip.at) { setSay('더 갈 수 없어요.'); return; }
    const over = hit(clip, to);
    if (over) { setSay(`${josa(over.name, '과/와')} 겹쳐서 옮기지 않았어요.`); return; }
    save(clips.map((c) => (c.id === at ? { ...c, at: to } : c)), `${josa(clip.name, '을/를')} ${sec(to)}로 옮겼어요.`);
  };
  const move = (by: number) => clip && go(clip.at + by);
  const cut = () => {
    if (clip && held(clip)) return;
    if (!clip || head <= clip.at + 0.2 || head >= clip.at + clip.len - 0.2) { setSay('재생 머리가 고른 조각 안에 있어야 잘라요.'); return; }
    const l = round(head - clip.at);
    save(clips.flatMap((c) => (c.id === at ? [{ ...c, len: l }, { ...c, id: `${c.id}b${past.length}`, name: `${c.name} 뒤`, at: head, len: round(c.len - l) }] : [c])), `${josa(clip.name, '을/를')} ${sec(head)}에서 잘랐어요.`);
  };
  const key = (e: KeyboardEvent) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!by) return; e.preventDefault(); move(by * (e.shiftKey ? 1 : 0.1)); };
  const down = (e: PointerEvent<HTMLButtonElement>, c: Clip) => { setAt(c.id); if (lock.includes(c.lane)) return; drag.current = { x: e.clientX, at: c.at, w: e.currentTarget.parentElement!.clientWidth, moved: false, from: clips }; e.currentTarget.setPointerCapture(e.pointerId); };
  const pull = (e: PointerEvent, c: Clip) => { const d = drag.current; if (!d || Math.abs(e.clientX - d.x) < 4) return; const to = round(clamp(d.at + ((e.clientX - d.x) / d.w) * END, 0, END - c.len)); if (hit(c, to)) return; d.moved = true; setClips((l) => l.map((o) => (o.id === c.id ? { ...o, at: to } : o))); };
  const drop = (c: Clip) => { const d = drag.current; drag.current = null; if (d?.moved) { setPast([...past, d.from]); setSay(`${josa(c.name, '을/를')} ${sec(clips.find((o) => o.id === c.id)!.at)}로 옮겼어요.`); } };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="작업" shape="media" title="바다 이야기" />, empty: <Message heading="새 작업" icon="library_music" title="아직 넣은 조각이 없어요" text="소리나 사진을 넣으면 시간 위에 놓여요." action="파일 넣기" onAction={demo.back} />, offline: null }}>
      <div className="wc ai">
        <AiHead title="바다 이야기" sub={`모두 ${END}초 · 원래 파일은 바뀌지 않아요`} />
        {demo.is('offline') && <Notice kind="offline" title="산 사진 파일을 찾을 수 없어요" text="자리는 그대로 두었어요. 파일을 다시 이어 주면 보여요." />}
        <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setPlay(!play)}><Icon name={play ? 'pause' : 'play_arrow'} size={20} />{play ? '멈추기' : '재생'}</button><span className="cr-clock">{sec(head)}</span>{!thumb && <button className="wc-btn is-text" disabled={!past.length} onClick={() => { setClips(past[past.length - 1]); setPast(past.slice(0, -1)); setSay('되돌렸어요.'); }}>되돌리기</button>}</div>
        <div className="cr-scroll" ref={view} role="region" aria-label="시간줄" tabIndex={0}><div className="cr-tracks">
          <div className="cr-lane is-rule"><span /><div aria-hidden="true">{[0, 5, 10, 15, 20].map((n) => <small key={n} style={{ left: `${(n / END) * 100}%` }}>{n}초</small>)}</div></div>
          {LANES.map((l, i) => <div key={l} className="cr-lane" data-off={off.includes(i) || undefined} role="group" aria-label={l}><span><b>{l}</b><button className="wc-icon-btn" aria-label={`${l} 끄기`} aria-pressed={off.includes(i)} onClick={() => setOff(off.includes(i) ? off.filter((x) => x !== i) : [...off, i])}><Icon name={i === 2 ? (off.includes(i) ? 'visibility_off' : 'visibility') : off.includes(i) ? 'volume_off' : 'volume_up'} size={20} /></button>{!thumb && <button className="wc-icon-btn" aria-label={`${l} 잠그기`} aria-pressed={lock.includes(i)} onClick={() => setLock(lock.includes(i) ? lock.filter((x) => x !== i) : [...lock, i])}><Icon name={lock.includes(i) ? 'lock' : 'lock_open'} size={20} /></button>}</span>
            <div>{clips.filter((c) => c.lane === i).sort((a, b) => a.at - b.at).map((c) => <button key={c.id} className="cr-clip" aria-pressed={at === c.id} aria-label={`${c.name}, ${sec(c.at)}에서 ${sec(c.at + c.len)}까지`} style={{ left: `${(c.at / END) * 100}%`, width: `${(c.len / END) * 100}%` }} onClick={() => setAt(c.id)} onKeyDown={at === c.id ? key : undefined} onPointerDown={(e) => down(e, c)} onPointerMove={(e) => pull(e, c)} onPointerUp={() => drop(c)} onPointerCancel={() => drop(c)}>{c.name}</button>)}<i className="cr-head" style={{ left: `${(head / END) * 100}%` }} /></div></div>)}
        </div></div>
        {!thumb && <><Dial label="재생 머리" value={head} min={0} max={END} step={0.1} text={sec(head)} onSet={(n) => { setPlay(false); setHead(n); }} />
          <section className="ai-box">{clip ? <><p><b>{clip.name}</b><small>{sec(clip.at)}에서 {sec(clip.at + clip.len)}까지 · 길이 {sec(clip.len)}{lock.includes(clip.lane) && ' · 잠긴 줄'}</small></p><Seconds label="처음 때 (초)" value={clip.at} onSet={go} /><div className="wc-row"><button className="wc-btn is-outline" onClick={() => move(-0.5)}>0.5초 이르게</button><button className="wc-btn is-outline" onClick={() => move(0.5)}>0.5초 늦게</button><button className="wc-btn is-outline" onClick={cut}><Icon name="content_cut" size={18} />자르기</button><button className="wc-btn is-text" onClick={() => { if (held(clip)) return; save(clips.filter((c) => c.id !== at), `${josa(clip.name, '을/를')} 지웠어요.`); setAt(''); }}>지우기</button></div></> : <p>조각을 고르면 옮기고 자를 수 있어요.</p>}</section></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 소리 자르기 ── */

const WAVE = Array.from({ length: 60 }, (_, i) => (i < 5 || i > 53 || (i > 27 && i < 32) ? 4 : 14 + ((i * 47) % 31)));
const LONG = 12;

/** 남는 길이를 늘 쓴다. 자른 곳은 흐리게 남기고 원래 파일은 그대로 둔다. */
export function WaveformTrimmer({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [a, setA] = useState(thumb ? 1 : 0);
  const [b, setB] = useState(thumb ? 10.6 : LONG);
  const [head, setHead] = useState<number | null>(null);
  const [fade, setFade] = useState(true);
  const [say, setSay] = useState('');
  useTick(head !== null, 100, () => setHead((h) => (h === null || h + 0.1 >= b ? null : round(h + 0.1))));
  const setFrom = (n: number) => { setA(round(clamp(n, 0, b - 1))); setHead(null); setSay(n > b - 1 ? '1초보다 짧게 자를 수 없어요.' : n < 0 ? '0초가 가장 앞이에요.' : ''); };
  const setTo = (n: number) => { setB(round(clamp(n, a + 1, LONG))); setHead(null); setSay(n < a + 1 ? '1초보다 짧게 자를 수 없어요.' : n > LONG ? `이 소리는 ${LONG}초까지예요.` : ''); };
  const quiet = () => { setA(1); setB(10.8); setSay('앞 1.0초와 뒤 1.2초에 소리가 없어서 그만큼 옮겼어요.'); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="소리" shape="chart" title="소리 자르기" />, error: <LoadError what="소리를" heading="소리 자르기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="소리 자르기" sub="파도 소리.m4a · 12.0초" />
        <svg className="cr-wave" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">{WAVE.map((h, i) => { const t = ((i + 0.5) / 60) * LONG; return <rect key={i} x={i * 10 + 2} y={50 - h} width="6" height={h * 2} data-cut={t < a || t > b || undefined} />; })}<path d={`M${(a / LONG) * 600} 0V100M${(b / LONG) * 600} 0V100`} />{head !== null && <path className="is-head" d={`M${(head / LONG) * 600} 0V100`} />}</svg>
        <Dial label="처음" value={a} min={0} max={LONG} step={0.1} text={sec(a)} onSet={setFrom} />
        <Dial label="끝" value={b} min={0} max={LONG} step={0.1} text={sec(b)} onSet={setTo} />
        <p className="cr-big" role="status">{sec(b - a)} 남아요</p>
        {!thumb && <><div className="tw-pair">{([['처음', a, setFrom], ['끝', b, setTo]] as const).map(([n, v, set]) => <Seconds key={n} label={`${n} (초)`} value={v} onSet={set} />)}</div>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setHead(head === null ? a : null)}><Icon name={head === null ? 'play_arrow' : 'pause'} size={20} />{head === null ? '남는 곳 듣기' : '멈추기'}</button><button className="wc-btn is-outline" onClick={quiet}>소리 없는 앞뒤 찾기</button><button className="wc-btn is-text" disabled={a === 0 && b === LONG} onClick={() => { setA(0); setB(LONG); setSay('처음 길이로 되돌렸어요.'); }}>처음으로</button></div>
          <label className="wc-row st-switch"><input type="checkbox" checked={fade} onChange={(e) => setFade(e.target.checked)} />앞뒤 0.5초를 서서히 키우고 줄이기</label>
          <button className="wc-btn is-tonal" onClick={() => setSay('"파도 소리 자름.m4a"로 새로 저장했어요. 원래 파일은 그대로예요. (예시)')}>새 파일로 저장</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 소리 섞기 ── */

const STRIPS = [{ id: 'v', name: '목소리', loud: -4 }, { id: 'm', name: '배경 음악', loud: -14 }, { id: 'w', name: '파도 소리', loud: -20 }];
const db = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}dB`;
const said = (n: number) => `${n > 0 ? '플러스 ' : n < 0 ? '마이너스 ' : ''}${Math.abs(n)}데시벨`;

/** 넘친 것은 누를 때까지 글로 남긴다. 한 줄만 들으면 다른 줄이 왜 안 들리는지 쓴다. */
export function MixerStrip({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [vol, setVol] = useState<Record<string, number>>({ v: 0, m: -6, w: -3 });
  const [off, setOff] = useState<string[]>([]);
  const [solo, setSolo] = useState('');
  const [all, setAll] = useState(0);
  const read = demo.is('readonly');
  const [clip, setClip] = useState<string[]>([]);
  const id = useId();
  const set = (s: (typeof STRIPS)[number], n: number) => { setVol({ ...vol, [s.id]: n }); if (s.loud + n > 0 && !clip.includes(s.id)) setClip([...clip, s.id]); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="소리 줄" title="소리 섞기" />, readonly: null }} more={{ auto: '저절로 움직임' }}>
      <div className="wc ai">
        <AiHead title="소리 섞기" sub="0dB가 녹음한 그대로예요" />
        {demo.is('readonly') && <Notice kind="info" lock title="바다가 고치고 있어요" text="지금은 보기만 할 수 있어요. 이것만 듣기는 내 귀에만 바뀌어서 쓸 수 있어요." />}
        <ul className="tw-cards">{STRIPS.slice(0, thumb ? 2 : 3).map((s) => { const v = vol[s.id]; const hush = solo !== '' && solo !== s.id; const mute = off.includes(s.id); const peak = s.loud + v; const auto = demo.is('auto') && s.id === 'm'; return <li key={s.id}><section className="ai-answer cr-strip" aria-label={s.name} data-off={mute || hush || undefined}>
          <div className="tw-top"><label htmlFor={id + s.id} className="ai-grow"><b>{s.name}</b><small>{auto ? '말할 때 저절로 작아져요' : mute ? '꺼 두었어요' : hush ? `${STRIPS.find((x) => x.id === solo)!.name}만 듣는 중이라 안 들려요` : `가장 큰 때 ${db(peak)}`}</small></label><output htmlFor={id + s.id}>{db(v)}</output></div>
          <input id={id + s.id} type="range" className="cr-range" min={-40} max={10} value={v} disabled={read || auto} aria-label={`${s.name} 크기`} aria-valuetext={said(v)} onChange={(e) => set(s, Number(e.target.value))} onDoubleClick={() => set(s, 0)} />
          <div className="ai-meter" data-state={clip.includes(s.id) ? 'full' : undefined} aria-hidden="true"><i style={{ width: `${mute || hush ? 0 : clamp(((peak + 40) / 50) * 100, 0, 100)}%` }} /></div>
          {auto && <button className="wc-btn is-outline op-start" onClick={() => { demo.back(); document.getElementById(id + s.id)?.focus(); }}>내가 맞추기</button>}
          {clip.includes(s.id) && <div className="wc-row" role="alert"><Mark state="bad" icon="warning">소리가 넘쳤어요</Mark><button className="wc-btn is-text" disabled={read} onClick={() => { document.getElementById(id + s.id)?.focus(); setVol({ ...vol, [s.id]: Math.min(v, -s.loud - 1) }); setClip(clip.filter((x) => x !== s.id)); }}>넘치지 않게 줄이기</button></div>}
          {!thumb && <div className="ai-ways"><button className="ai-chip" aria-pressed={mute} aria-label={`${s.name} 끄기`} disabled={read} onClick={() => setOff(mute ? off.filter((x) => x !== s.id) : [...off, s.id])}><Icon name={mute ? 'volume_off' : 'volume_up'} size={18} />끄기</button><button className="ai-chip" aria-pressed={solo === s.id} aria-label={`${s.name}만 듣기`} onClick={() => setSolo(solo === s.id ? '' : s.id)}><Icon name="headphones" size={18} />이것만 듣기</button><button className="ai-chip" aria-label={`${s.name} 처음 값으로`} disabled={v === 0 || read || auto} onClick={() => { set(s, 0); document.getElementById(id + s.id)?.focus(); }}>0dB로</button></div>}
        </section></li>; })}</ul>
        {!thumb && !read && <Dial label="전체 크기" value={all} min={-40} max={10} text={db(all)} said={said(all)} base={0} onSet={setAll} />}
      </div>
    </States>
  );
}

/* ── 장단 만들기 ── */

const DRUMS = ['큰북', '작은북', '방울'];
const BEATS = ['1000100010001000', '0000100000001000', '1010101010101010'];

/** 네 칸마다 나눈다. 재생을 멈추지 않고 칸을 바꾼다. */
export function StepSequencer({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState(BEATS.map((b) => [...b].map((c) => c === '1')));
  const [past, setPast] = useState<{ on: boolean[][]; hard: string[] }[]>([]);
  /** 세게 치는 칸과 꺼 둔 줄. */
  const [hard, setHard] = useState<string[]>(['0-0']);
  const [loud, setLoud] = useState(false);
  const [mute, setMute] = useState<number[]>([]);
  const [now, setNow] = useState(-1);
  const [play, setPlay] = useState(false);
  const [bpm, setBpm] = useState(100);
  const [focus, setFocus] = useState([0, 0]);
  const [say, setSay] = useState('');
  const grid = useRef<HTMLDivElement>(null);
  const tap = useRef<number[]>([]);
  useTick(play, 15000 / bpm, () => setNow((n) => (n + 1) % 16));
  const keep = () => setPast([...past, { on, hard }].slice(-30));
  const flip = (r: number, c: number) => {
    setFocus([r, c]); keep();
    const k = `${r}-${c}`;
    if (loud && on[r][c]) { setHard(hard.includes(k) ? hard.filter((x) => x !== k) : [...hard, k]); return; }
    setHard(loud ? [...hard, k] : hard.filter((x) => x !== k));
    setOn(on.map((row, i) => (i === r ? row.map((x, n) => (n === c ? !x : x)) : row)));
  };
  const key = (e: KeyboardEvent) => {
    const by = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
    if (!by) return;
    e.preventDefault();
    const r = clamp(focus[0] + by[0], 0, 2), c = clamp(focus[1] + by[1], 0, 15);
    setFocus([r, c]); grid.current?.querySelector<HTMLElement>(`[data-at='${r}-${c}']`)?.focus();
  };
  const beat = () => { const t = performance.now(); tap.current = [...tap.current.filter((x) => t - x < 6000), t].slice(-5); const l = tap.current; if (l.length > 2) { const n = clamp(Math.round(60000 / ((t - l[0]) / (l.length - 1))), 40, 200); setBpm(n); setSay(`1분에 ${n}번으로 맞췄어요.`); } else setSay('박자에 맞춰 몇 번 더 두드려 주세요.'); };
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="장단 만들기" icon="music_note" title="빈 장단이에요" text="칸을 누르면 그 박에 소리가 나요." action="보기 장단으로 시작" onAction={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="장단 만들기" sub="네 칸이 한 박이에요 · 예시라 소리는 안 나요" />
        <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setPlay(!play); setNow(play ? -1 : 0); }}><Icon name={play ? 'stop' : 'play_arrow'} size={20} />{play ? '멈추기' : '재생'}</button><span className="cr-clock">1분에 {bpm}번</span></div>
        <div className="cr-steps" ref={grid} onKeyDown={key}>{DRUMS.slice(0, thumb ? 2 : 3).map((d, r) => <div key={d} className="cr-drumrow" role="group" aria-label={d} data-off={mute.includes(r) || undefined}><b>{d}{mute.includes(r) && <small>꺼 둠</small>}</b><div>{[0, 1, 2, 3].map((q) => <span key={q}>{[0, 1, 2, 3].map((k) => { const c = q * 4 + k; return <button key={c} data-at={`${r}-${c}`} data-now={now === c || undefined} tabIndex={focus[0] === r && focus[1] === c ? 0 : -1} aria-pressed={on[r][c]} aria-label={`${d}, ${c + 1}번째 칸${on[r][c] && hard.includes(`${r}-${c}`) ? ', 세게' : ''}`} data-hard={(on[r][c] && hard.includes(`${r}-${c}`)) || undefined} onFocus={() => setFocus([r, c])} onClick={() => flip(r, c)}>{on[r][c] && <Icon name={hard.includes(`${r}-${c}`) ? 'priority_high' : 'check'} size={16} />}</button>; })}</span>)}</div>{!thumb && <span className="cr-rowact"><button className="wc-icon-btn" aria-label={`${d} 끄기`} aria-pressed={mute.includes(r)} onClick={() => setMute(mute.includes(r) ? mute.filter((x) => x !== r) : [...mute, r])}><Icon name={mute.includes(r) ? 'volume_off' : 'volume_up'} size={20} /></button><button className="wc-btn is-text" aria-label={`${d} 줄 비우기`} disabled={!on[r].some(Boolean)} onClick={() => { keep(); setOn(on.map((x, i) => (i === r ? x.map(() => false) : x))); setSay(`${d} 줄을 비웠어요.`); }}>비우기</button></span>}</div>)}</div>
        {!thumb && <><Dial label="빠르기" value={bpm} min={40} max={200} text={`1분에 ${bpm}번`} base={100} onSet={setBpm} /><div className="wc-row"><button className="wc-btn is-outline" onClick={beat}>두드려서 맞추기</button><button className="wc-btn is-outline" aria-pressed={loud} onClick={() => { setLoud(!loud); setSay(loud ? '칸을 누르면 켜고 꺼요.' : '칸을 누르면 세게 쳐요.'); }}>세게 치기</button><button className="wc-btn is-text" disabled={!past.length} onClick={() => { const p = past[past.length - 1]; setOn(p.on); setHard(p.hard); setPast(past.slice(0, -1)); setSay('되돌렸어요.'); }}>되돌리기</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 가락 그리기 ── */

const TONES = ['도 5', '시 4', '라 4', '솔 4', '파 4', '미 4', '레 4', '도 4'];
type Tone = { id: number; r: number; c: number; len: number };
const TUNE: Tone[] = [{ id: 1, r: 7, c: 0, len: 1 }, { id: 2, r: 5, c: 1, len: 1 }, { id: 3, r: 3, c: 2, len: 2 }, { id: 4, r: 2, c: 4, len: 1 }, { id: 5, r: 3, c: 5, len: 3 }];

/** 고른 음을 글로도 쓴다. 음은 화살표와 버튼으로 옮긴다. */
export function PianoRoll({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [tones, setTones] = useState(TUNE);
  const [past, setPast] = useState<Tone[][]>([]);
  const [at, setAt] = useState(3);
  const [play, setPlay] = useState(-1);
  /** 겹쳐서 옮기지 못한 음. 하나로 합칠지 묻는다. */
  const [clash, setClash] = useState<Tone | null>(null);
  const [say, setSay] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const read = demo.is('readonly');
  useTick(play >= 0, 500, () => setPlay((n) => (n >= 7 ? -1 : n + 1)));
  const t = tones.find((x) => x.id === at);
  const word = (x: Tone) => `${TONES[x.r]}, ${x.c + 1}번째 박, ${x.len === 1 ? '한' : x.len === 2 ? '두' : x.len === 3 ? '세' : x.len === 4 ? '네' : x.len} 박`;
  const free = (x: Tone) => !tones.some((o) => o.id !== x.id && o.r === x.r && x.c < o.c + o.len && o.c < x.c + x.len);
  const join = () => { if (!clash) return; const all = tones.filter((o) => o.r === clash.r && o.id !== clash.id && clash.c < o.c + o.len && o.c < clash.c + clash.len); const from = Math.min(clash.c, ...all.map((o) => o.c)), to = Math.max(clash.c + clash.len, ...all.map((o) => o.c + o.len)); const one = { ...clash, c: from, len: to - from }; setPast([...past, tones]); setTones([...tones.filter((o) => o.id !== clash.id && !all.includes(o)), one]); setAt(one.id); setClash(null); setSay(`${word(one)}으로 합쳤어요.`); };
  const put = (x: Tone) => {
    setAt(x.id); setClash(null);
    if (x.r < 0 || x.r > 7 || x.c < 0 || x.len < 1 || x.c + x.len > 8) { setSay('더 갈 수 없어요.'); return; }
    if (!free(x)) { setClash(x); setSay('그 자리에 같은 음이 있어서 옮기지 않았어요.'); return; }
    setPast([...past, tones]); setTones(tones.map((o) => (o.id === x.id ? x : o))); setSay(word(x));
  };
  const add = (r: number, c: number) => { if (read) return; setClash(null); const n = { id: Math.max(0, ...tones.map((o) => o.id)) + 1, r, c, len: 1 }; setPast([...past, tones]); setTones([...tones, n]); setAt(n.id); setSay(`${word(n)}을 넣었어요.`); setTimeout(() => box.current?.querySelector<HTMLElement>(`[data-tone='${n.id}']`)?.focus()); };
  const key = (e: KeyboardEvent, x: Tone) => { const by = { ArrowUp: { r: x.r - 1 }, ArrowDown: { r: x.r + 1 }, ArrowLeft: { c: x.c - 1 }, ArrowRight: { c: x.c + 1 } }[e.key]; if (!by || read) return; e.preventDefault(); put({ ...x, ...by }); setTimeout(() => box.current?.querySelector<HTMLElement>(`[data-tone='${x.id}']`)?.focus()); };
  const cut = () => { setPast([...past, tones]); setTones(tones.filter((x) => x.id !== at)); setAt(0); setSay('음을 지웠어요.'); };
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="가락 그리기" icon="piano" title="아직 음이 없어요" text="빈칸을 누르면 한 박짜리 음이 생겨요." action="보기 가락으로 시작" onAction={demo.back} />, readonly: null }}>
      <div className="wc ai">
        <AiHead title="가락 그리기" sub="8박 · 빈칸을 누르면 음이 생겨요" />
        {read && <Notice kind="info" lock title="보기만 할 수 있어요" text="다른 사람이 만든 가락이에요. 고치려면 복사본을 만드세요." />}
        <div className="cr-scroll" role="region" aria-label="음 격자" tabIndex={0}><div className="cr-roll" ref={box}>{TONES.slice(0, thumb ? 5 : 8).map((n, r) => <div key={n} role="group" aria-label={n}><b>{n}</b><div>{play >= 0 && <i className="cr-beat" aria-hidden="true" style={{ left: `${play * 12.5}%` }} />}{Array.from({ length: 8 }, (_, c) => <button key={c} className="cr-slot" tabIndex={-1} aria-hidden="true" disabled={read} onClick={() => add(r, c)} />)}{tones.filter((x) => x.r === r).map((x) => <button key={x.id} data-tone={x.id} className="cr-tone" aria-pressed={at === x.id} aria-label={word(x)} style={{ left: `${x.c * 12.5}%`, width: `${x.len * 12.5}%` }} onClick={() => { setAt(x.id); setSay(word(x)); }} onKeyDown={(e) => key(e, x)}>{x.len > 1 && n}</button>)}</div></div>)}</div></div>
        {!thumb && <section className="ai-box">{t ? <><p><b>{word(t)}</b><small>고른 음</small></p>{!read && <div className="wc-row" role="group" aria-label="고른 음 고치기">{([['높게', 'arrow_upward', { r: t.r - 1 }], ['낮게', 'arrow_downward', { r: t.r + 1 }], ['앞으로', 'arrow_back', { c: t.c - 1 }], ['뒤로', 'arrow_forward', { c: t.c + 1 }], ['짧게', 'remove', { len: t.len - 1 }], ['길게', 'add', { len: t.len + 1 }]] as [string, IconName, Partial<Tone>][]).map(([n, i, by]) => <button key={n} className="wc-icon-btn" aria-label={n} title={n} onClick={() => put({ ...t, ...by })}><Icon name={i} size={22} /></button>)}{clash && <button className="wc-btn is-tonal" onClick={join}>하나로 합치기</button>}<button className="wc-btn is-text" onClick={cut}>지우기</button></div>}</> : <p>음을 고르면 높이와 길이를 고칠 수 있어요.</p>}</section>}
        {!thumb && <div><h4>때 순서로 보기</h4><ol className="tw-rules cr-order">{[...tones].sort((x, y) => x.c - y.c || y.r - x.r).map((x) => <li key={x.id}>{word(x)}</li>)}</ol></div>}
        {!thumb && <button className="wc-btn is-outline op-start" onClick={() => setPlay(play < 0 ? 0 : -1)}><Icon name={play < 0 ? 'play_arrow' : 'stop'} size={20} />{play < 0 ? '재생' : '멈추기'}</button>}
        {!thumb && !read && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { const c = Array.from({ length: 8 }, (_, i) => i).find((i) => !tones.some((x) => x.r === 3 && i >= x.c && i < x.c + x.len)); if (c === undefined) setSay('솔 줄이 꽉 찼어요.'); else add(3, c); }}>솔 음 넣기</button><button className="wc-btn is-text" disabled={!past.length} onClick={() => { setTones(past[past.length - 1]); setPast(past.slice(0, -1)); setSay('되돌렸어요.'); }}>되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 자막 맞추기 ── */

type Line = { id: number; from: number; to: number; text: string; auto?: boolean };
const LINES: Line[] = [{ id: 1, from: 0.5, to: 3, text: '바다에 왔어요.' }, { id: 2, from: 3, to: 4.2, text: '오늘은 파도가 높아서 멀리서만 볼게요.', auto: true }, { id: 3, from: 5, to: 8, text: '(파도 소리)', auto: true }];
/** 한글은 1자, 라틴 글자·빈칸·문장 부호는 반 자로 센다. */
const count = (t: string) => [...t.replace(/\n/g, '')].reduce((n, c) => n + (/[가-힣ㄱ-ㅎ一-龥ぁ-んァ-ヶ]/.test(c) ? 1 : 0.5), 0);

/** 빠르거나 긴 줄에 숫자와 고칠 방법을 함께 쓴다. */
export function SubtitleEditor({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [lines, setLines] = useState(LINES);
  const [at, setAt] = useState(2);
  const [say, setSay] = useState('');
  const id = useId();
  const box = useRef<HTMLOListElement>(null);
  const put = (n: number, by: Partial<Line>) => setLines(lines.map((l) => (l.id === n ? { ...l, ...by } : l)));
  const speed = (l: Line) => Math.round((count(l.text) / (l.to - l.from)) * 10) / 10;
  const wide = (l: Line) => Math.max(...l.text.split('\n').map(count));
  const over = (l: Line, i: number) => i < lines.length - 1 && l.to > lines[i + 1].from;
  const room = (l: Line, i: number) => Math.round(Math.min(i < lines.length - 1 ? lines[i + 1].from : 12, l.from + Math.ceil((count(l.text) / 12) * 10) / 10) * 10) / 10;
  const blank = (l: Line) => !l.text.trim();
  const wrong = (l: Line, i: number) => speed(l) > 12 || wide(l) > 16 || over(l, i) || blank(l);
  const bad = lines.filter(wrong).length;
  const auto = lines.filter((l) => l.auto).length, empty = lines.filter(blank).length;
  const stop = [auto > 0 && `받아쓴 ${auto}줄을 확인해 주세요.`, empty > 0 && `빈 줄이 ${empty}개 있어요. 글을 쓰거나 지워 주세요.`].filter(Boolean).join(' ');
  const split = (l: Line) => { const words = l.text.replace(/\n/g, ' ').split(' '); let a = ''; while (words.length > 1 && count(`${a} ${words[0]}`) <= count(l.text) / 2 + 1) a = `${a} ${words.shift()}`.trim(); if (!a) { setSay('띄어쓴 곳이 없어서 나누지 못했어요. 나눌 자리에서 Enter를 눌러 주세요.'); return; } put(l.id, { text: a ? `${a}\n${words.join(' ')}` : l.text }); setSay('두 줄로 나눴어요.'); };
  const cur = lines.find((l) => l.id === at) ?? lines[0];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="자막" title="자막 맞추기" />, empty: <Message heading="자막 맞추기" icon="subtitles" title="아직 자막이 없어요" text="직접 쓰거나 말을 받아쓰게 할 수 있어요. 받아쓴 글은 꼭 확인해 주세요." action="첫 줄 쓰기" onAction={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="자막 맞추기" sub={bad ? `${bad}줄을 고치면 좋아요` : '모든 줄이 읽기 좋아요'}>{!thumb && bad > 0 && <button className="wc-btn is-outline" onClick={() => { const l = lines.find(wrong)!; setAt(l.id); setTimeout(() => box.current?.querySelector<HTMLElement>(`[data-line='${l.id}'] textarea`)?.focus()); }}>고칠 줄로</button>}</AiHead>
        <div className="cr-screen" role="img" aria-label={`영상 화면. 자막: ${cur.text}`}><Icon name="waves" size={48} /><p>{cur.text}</p></div>
        <ol className="tw-cards" ref={box}>{lines.slice(0, thumb ? 1 : 9).map((l, i) => { const fast = speed(l) > 12, long = wide(l) > 16; return <li key={l.id} data-line={l.id}><section className="ai-answer" data-on={at === l.id || undefined} aria-label={`${i + 1}번째 줄`} onFocus={() => setAt(l.id)}>
          <div className="tw-top"><b className="ai-grow cr-clock">{sec(l.from)} ~ {sec(l.to)}</b>{l.auto && <Mark icon="edit_note">받아쓴 글</Mark>}</div>
          <div className="ai-field"><label className="wc-visually-hidden" htmlFor={`${id}${l.id}`}>{i + 1}번째 줄 글</label><textarea id={`${id}${l.id}`} className="wc-input" rows={2} value={l.text} aria-describedby={`${id}${l.id}n`} onChange={(e) => put(l.id, { text: e.target.value })} /><span id={`${id}${l.id}n`} className={wrong(l, i) ? 'cr-warn' : 'wc-muted'}>{blank(l) ? '글이 비어 있어요' : fast ? `1초에 ${speed(l)}자라 빨라요 (12자까지)` : `1초에 ${speed(l)}자`}{long && ` · 한 줄이 ${wide(l)}자예요 (16자까지)`}{over(l, i) && ' · 다음 줄과 겹쳐요'}</span></div>
          {!thumb && at === l.id && <div className="tw-pair"><Seconds label="처음 (초)" name={`${i + 1}번째 줄 처음 (초)`} value={l.from} onSet={(n) => put(l.id, { from: round(clamp(n, 0, l.to - 0.5)) })} /><Seconds label="끝 (초)" name={`${i + 1}번째 줄 끝 (초)`} value={l.to} onSet={(n) => put(l.id, { to: round(Math.max(n, l.from + 0.5)) })} /></div>}
          {!thumb && <div className="wc-row">{over(l, i) && lines[i + 1].from - l.from >= 0.5 && <button className="wc-btn is-tonal" onClick={() => { put(l.id, { to: lines[i + 1].from }); setSay(`끝을 ${sec(lines[i + 1].from)}로 당겼어요.`); }}>{sec(lines[i + 1].from)}로 끝 당기기</button>}{blank(l) && lines.length > 1 && <button className="wc-btn is-tonal" onClick={() => { setLines(lines.filter((x) => x.id !== l.id)); setAt(lines.find((x) => x.id !== l.id)!.id); setSay('빈 줄을 지웠어요.'); }}>줄 지우기</button>}{long && <button className="wc-btn is-tonal" onClick={() => split(l)}>두 줄로 나누기</button>}{fast && room(l, i) > l.to && <button className="wc-btn is-tonal" onClick={() => { put(l.id, { to: room(l, i) }); setSay(`끝을 ${sec(room(l, i))}로 늘렸어요.`); }}>{sec(room(l, i))}까지 늘리기</button>}{fast && room(l, i) <= l.to && <span className="wc-muted">글을 줄여 주세요.</span>}<button className="wc-btn is-text" aria-label={`${i + 1}번째 줄 0.1초 이르게`} disabled={l.from < 0.1} onClick={() => put(l.id, { from: round(l.from - 0.1), to: round(l.to - 0.1) })}>0.1초 이르게</button><button className="wc-btn is-text" aria-label={`${i + 1}번째 줄 0.1초 늦게`} onClick={() => put(l.id, { from: round(l.from + 0.1), to: round(l.to + 0.1) })}>0.1초 늦게</button>{l.auto && <button className="wc-btn is-text" aria-label={`${i + 1}번째 줄 확인함`} onClick={() => { put(l.id, { auto: false }); setSay(`${i + 1}번째 줄을 확인했어요.`); }}>확인했어요</button>}</div>}
        </section></li>; })}</ol>
        {!thumb && <>{stop && <p id={`${id}s`}>{stop}</p>}<button className="wc-btn is-filled" disabled={!!stop} aria-describedby={stop ? `${id}s` : undefined} onClick={() => setSay('자막 파일을 만들었어요. (예시)')}>자막 내보내기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 색 맞추기 ── */

const TINT = { light: '밝기', sharp: '또렷함', warm: '따뜻함', rich: '진하기' };
type Tint = Record<keyof typeof TINT, number>;
const ZERO: Tint = { light: 0, sharp: 0, warm: 0, rich: 0 };
const LOOKS: [string, Tint][] = [['그대로', ZERO], ['맑은 낮', { light: 10, sharp: 15, warm: -5, rich: 20 }], ['해 질 녘', { light: -5, sharp: 10, warm: 40, rich: 10 }], ['흑백', { light: 0, sharp: 20, warm: 0, rich: -100 }]];

/** 0이 처음이다. 바뀐 값에만 "처음으로"를 켜고, 처음과 바로 견준다. */
export function ColorGrade({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [v, setV] = useState<Tint>(thumb ? LOOKS[2][1] : ZERO);
  const [old, setOld] = useState(false);
  const [say, setSay] = useState('');
  /** 누르고 있는 동안만 처음 사진을 본다. */
  const [hold, setHold] = useState(false);
  const [busy, setBusy] = useState(false);
  const later = useLater();
  const save = () => { if (busy) return; setBusy(true); setSay('저장하는 중이에요.'); later(700, () => { setBusy(false); setSay('새 사진으로 저장했어요. (예시)'); }); };
  const s = old || hold ? ZERO : v;
  const css = `brightness(${1 + s.light / 200}) contrast(${1 + s.sharp / 200}) sepia(${Math.max(0, s.warm) / 200}) hue-rotate(${s.warm < 0 ? -s.warm / 5 : 0}deg) saturate(${1 + s.rich / 100})`;
  const text = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
  const same = (t: Tint) => (Object.keys(TINT) as (keyof Tint)[]).every((k) => t[k] === v[k]);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="사진" shape="media" title="색 맞추기" />, failed: null }}>
      <div className="wc ai">
        <AiHead title="색 맞추기" sub="원래 사진은 바뀌지 않아요">{!thumb && <button className="ai-chip" aria-pressed={old} onClick={() => { setOld(!old); setSay(old ? '바꾼 색을 보고 있어요.' : '처음 사진을 보고 있어요.'); }}><Icon name="compare" size={18} />처음과 견주기</button>}</AiHead>
        {demo.is('failed') && <Notice title="저장하지 못했어요" text="바꾼 값은 그대로 있어요. 남은 자리를 확인해 주세요." action="다시 저장" onAction={() => { demo.back(); save(); }} />}
        <svg className="cr-photo" viewBox="0 0 320 160" role="img" aria-label={`바다 위로 해가 지는 그림${old || hold ? ', 처음 색' : ''}`} style={{ filter: css }}><rect width="320" height="100" fill="#8fb7d9" /><circle cx="230" cy="78" r="26" fill="#f2b35e" /><rect y="96" width="320" height="64" fill="#3f7391" /><path d="M0 160V118l60-22 70 30 60 34Z" fill="#56683f" /><path d="M206 104h48M214 114h32M220 124h20" stroke="#f2c98e" strokeWidth="4" /></svg>
        {!thumb && !same(ZERO) && !old && <button className="wc-btn is-outline op-start" onPointerDown={() => setHold(true)} onPointerUp={() => setHold(false)} onPointerLeave={() => setHold(false)} onPointerCancel={() => setHold(false)} onContextMenu={(e) => e.preventDefault()} onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setHold(true); } }} onKeyUp={() => setHold(false)} onBlur={() => setHold(false)}>누르고 있는 동안 처음 사진</button>}
        {v.light > 60 && !old && <p className="ai-warn" role="status"><Icon name="info" size={18} />하늘이 하얗게 날아가 보일 수 있어요. 밝기를 60보다 낮춰 보세요.</p>}
        <div className="ai-ways" role="group" aria-label="보기 색">{LOOKS.slice(0, thumb ? 3 : 4).map(([n, t]) => <button key={n} className="ai-chip" aria-pressed={same(t)} onClick={() => { setV(t); setOld(false); setSay(`${josa(n, '으로/로')} 맞췄어요. 아래 값도 함께 바뀌었어요.`); }}>{n}</button>)}</div>
        {(Object.keys(TINT) as (keyof Tint)[]).slice(0, thumb ? 1 : 4).map((k) => <Dial key={k} label={TINT[k]} value={v[k]} min={-100} max={100} text={text(v[k])} said={v[k] > 0 ? `더하기 ${v[k]}` : v[k] < 0 ? `빼기 ${-v[k]}` : '0'} base={0} onSet={(n) => { setV({ ...v, [k]: n }); setOld(false); }} />)}
        {!thumb && <div className="wc-row"><button className="wc-btn is-filled" disabled={same(ZERO)} aria-disabled={busy || undefined} onClick={save}>{busy ? '저장하는 중' : '새 사진으로 저장'}</button><button className="wc-btn is-text" disabled={same(ZERO)} onClick={() => { setV(ZERO); setSay('모두 처음으로 되돌렸어요.'); }}>모두 처음으로</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내보내기 ── */

const USES = [{ id: 'long', name: '긴 영상', note: '가로 1920×1080 · 약 240MB', mb: 240, icon: 'movie' }, { id: 'short', name: '세로 짧은 영상', note: '세로 1080×1920 · 약 60MB', mb: 60, icon: 'mobile' }, { id: 'sound', name: '소리만', note: '약 12MB', mb: 12, icon: 'music_note' }] as { id: string; name: string; note: string; mb: number; icon: IconName }[];
type Job = { id: number; name: string; state: 'run' | 'wait' | 'pause' | 'done' | 'fail' | 'cancel'; p: number };

/** 쓸 곳을 먼저 고른다. 하나가 실패해도 다음 것을 한다. */
export function ExportQueue({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [use, setUse] = useState('long');
  const [jobs, setJobs] = useState<Job[]>([{ id: 1, name: '바다 이야기 · 소리만', state: 'fail', p: 40 }, { id: 2, name: '산 이야기 · 긴 영상', state: 'done', p: 100 }]);
  const [say, setSay] = useState('');
  const id = useId();
  useTick(jobs.some((j) => j.state === 'run'), 300, () => {
    const run = jobs.find((j) => j.state === 'run')!;
    const end = run.p + 5 >= 100;
    let next = jobs.map((j) => (j === run ? { ...j, p: Math.min(100, j.p + 5), state: end ? ('done' as const) : j.state } : j));
    if (end) { const w = next.find((j) => j.state === 'wait'); if (w) next = next.map((j) => (j === w ? { ...j, state: 'run' } : j)); setSay(`${run.name} 파일을 다 만들었어요.`); }
    setJobs(next);
  });
  const room = demo.is('failed') ? '180MB' : '1.2GB';
  const queue = (list: Job[], j: Job): Job[] => (list.some((x) => x.state === 'run') ? list.map((x) => (x.id === j.id ? { ...x, state: 'wait' } : x)) : list.map((x) => (x.id === j.id ? { ...x, state: 'run' } : x)));
  const add = () => { const u = USES.find((x) => x.id === use)!; const j: Job = { id: Math.max(...jobs.map((x) => x.id), 0) + 1, name: `바다 이야기 · ${u.name}`, state: 'wait', p: 0 }; setJobs(queue([...jobs, j], j)); setSay(jobs.some((x) => x.state === 'run') ? '줄을 섰어요. 앞의 것이 끝나면 시작해요.' : '내보내기를 시작했어요. 다른 화면으로 가도 이어져요.'); };
  const drop = (j: Job) => { const live = j.state === 'run' || j.state === 'wait' || j.state === 'pause'; let next = live ? jobs.map((x) => (x.id === j.id ? { ...x, state: 'cancel' as const } : x)) : jobs.filter((x) => x.id !== j.id); const w = next.find((x) => x.state === 'wait'); if (j.state === 'run' && w) next = queue(next, w); setJobs(next); setSay(live ? `${josa(j.name, '을/를')} 취소했어요.` : `${josa(j.name, '을/를')} 목록에서 뺐어요.`); };
  const word = (j: Job) => ({ run: `${j.p}% · 약 ${Math.max(1, Math.ceil((100 - j.p) / 20))}분 남음`, wait: '기다리는 중', pause: `${j.p}%에서 멈춤`, done: '다 됐어요', cancel: '취소했어요. 만들던 파일은 지웠어요.', fail: '40%에서 멈췄어요. 원래 소리 파일을 찾을 수 없어요.' })[j.state];
  return (
    <States demo={demo} thumb={thumb} show={{ empty: <Message heading="내보내기" icon="movie" title="내보낸 파일이 없어요" text="쓸 곳을 고르면 알맞은 크기로 만들어 드려요." action="쓸 곳 고르기" onAction={demo.back} />, failed: null, offline: null }}>
      <div className="wc ai">
        <AiHead title="내보내기" sub={`이 기기에 ${room} 남았어요`} />
        {demo.is('failed') && <Notice title="남은 자리가 모자라요" text={`긴 영상에는 240MB가 필요한데 ${room} 남았어요. 다른 파일을 지우거나 짧은 영상으로 바꿔 보세요.`} action="확인했어요" onAction={demo.back} />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="파일은 이 기기에서 계속 만들어요. 인터넷에 올리는 일만 이어질 때까지 기다려요." />}
        <fieldset className="sv-picks"><legend>어디에 쓸 건가요?</legend>{USES.slice(0, thumb ? 2 : 3).map((u) => <div key={u.id} className="sv-pick" data-on={use === u.id || undefined}><label><input type="radio" name={id} checked={use === u.id} onChange={() => setUse(u.id)} /><Icon name={u.icon} size={24} /><span className="ai-grow"><b>{u.name}</b><small>{u.note}</small></span></label></div>)}</fieldset>
        <button className="wc-btn is-filled" disabled={demo.is('failed') && use === 'long'} onClick={add}>내보내기</button>
        {!thumb && <section><h4>목록</h4>{jobs.length === 0 && <p className="ai-box">목록이 비었어요. 위에서 쓸 곳을 고르고 내보내기를 누르세요.</p>}<ul className="ai-list">{jobs.map((j) => <li key={j.id} className="cr-job"><div className="ai-grow"><b>{j.name}</b><small className={j.state === 'fail' ? 'cr-bad' : undefined}>{word(j)}</small>{(j.state === 'run' || j.state === 'pause') && <div className="ai-meter cr-meter" role="progressbar" aria-label={j.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={j.p}><i style={{ width: `${j.p}%` }} /></div>}</div>
          <span className="wc-row">{j.state === 'run' && <button className="wc-icon-btn" aria-label={`${j.name} 멈추기`} onClick={() => { const w = jobs.find((x) => x.state === 'wait'); setJobs(jobs.map((x) => (x.id === j.id ? { ...x, state: 'pause' } : x === w ? { ...x, state: 'run' } : x))); }}><Icon name="pause" size={22} /></button>}{(j.state === 'pause' || j.state === 'fail' || j.state === 'cancel') && <button className="wc-btn is-outline" aria-label={`${j.name} ${j.state === 'fail' ? '파일 이어 주고 다시 하기' : j.state === 'cancel' ? '다시 하기' : '이어 하기'}`} onClick={() => setJobs(queue(j.state === 'cancel' ? jobs.map((x) => (x.id === j.id ? { ...x, p: 0 } : x)) : jobs, j))}>{j.state === 'fail' ? '파일 찾기' : j.state === 'cancel' ? '다시 하기' : '이어 하기'}</button>}{j.state === 'done' && <button className="wc-btn is-outline" aria-label={`${j.name} 열기`} onClick={() => setSay(`${josa(j.name, '을/를')} 열어요. (예시)`)}>열기</button>}<button className="wc-icon-btn" aria-label={`${j.name} ${['run', 'wait', 'pause'].includes(j.state) ? '취소' : '목록에서 빼기'}`} onClick={() => drop(j)}><Icon name="close" size={22} /></button></span></li>)}</ul></section>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

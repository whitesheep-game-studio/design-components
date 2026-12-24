import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
import { Count } from './Stock';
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

/*
 * WSDS 1.18.0 음악·악기 8종.
 * 노래·가사·사람은 모두 지어낸 예시다. 마이크를 켜거나 노래를 틀지 않는다. 메트로놈 소리만 그 자리에서 만든다.
 */
type P = { thumb?: boolean };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const say2 = (s: number) => `${s >= 60 ? `${Math.floor(s / 60)}분 ` : ''}${Math.floor(s % 60)}초`;

/* ── 조율기 ── */

export type StringNote = { no: number; name: string; ko: string; hz: number };
const GUITAR: StringNote[] = [{ no: 6, name: 'E2', ko: '낮은 미', hz: 82.41 }, { no: 5, name: 'A2', ko: '라', hz: 110 }, { no: 4, name: 'D3', ko: '레', hz: 146.83 }, { no: 3, name: 'G3', ko: '솔', hz: 196 }, { no: 2, name: 'B3', ko: '시', hz: 246.94 }, { no: 1, name: 'E4', ko: '높은 미', hz: 329.63 }];

/** 바늘과 함께 무엇을 할지 말로 쓴다. 마이크는 누른 뒤에만 켜고 소리를 남기지 않는다고 먼저 쓴다. */
export function InstrumentTuner({ thumb = false, strings = GUITAR, close = 5 }: P & { strings?: StringNote[]; /** 맞았다고 보는 폭(센트) */ close?: number } = {}) {
  const demo = useDemoState();
  const [heard, setOn] = useState(thumb);
  const [at, setAt] = useState(1);
  const [cents, setCents] = useState(-18);
  const [ok, setOk] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const s = strings[at];
  const hit = Math.abs(cents) <= close;
  const quiet = demo.is('quiet');
  const on = heard || quiet;
  const word = quiet ? '줄을 한 번 튕겨 주세요' : hit ? '잘 맞아요' : cents < 0 ? '낮아요, 줄을 조금 조이세요' : '높아요, 줄을 조금 푸세요';
  const hear = (n: number) => { setCents(n); if (Math.abs(n) <= close && !ok.includes(s.no)) { setOk([...ok, s.no]); setSay(ok.length + 1 === strings.length ? '여섯 줄이 모두 맞았어요.' : `${s.no}번 줄이 맞았어요.`); } };
  const turn = (b: boolean) => { setOn(b); if (quiet) demo.back(); setSay(''); setTimeout(() => title.current?.focus()); };
  if (demo.is('denied') && !thumb) return <States demo={demo} more={{ quiet: '소리 없음', denied: '마이크 막힘' }} show={{}}><div className="wc ai"><h3>기타 조율</h3><Notice kind="info" title="마이크를 쓸 수 없어요" text="기기 설정에서 마이크를 켜 주세요. 켜지 않아도 아래 소리를 듣고 귀로 맞출 수 있어요." /><div className="ai-ways">{strings.map((x) => <button key={x.no} className="ai-chip" onClick={() => setSay(`${x.no}번 줄 ${x.ko} 소리를 내요. (예시)`)}>{x.no}번 줄 듣기</button>)}</div><Say thumb={thumb}>{say}</Say></div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ quiet: '소리 없음', denied: '마이크 막힘' }} show={{}}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{on ? `${s.no}번 줄, ${s.ko}` : '기타 조율'}</h3>{!on && <p className="wc-muted">마이크로 줄 소리를 들어요. 소리는 이 기기에서만 듣고 남기지 않아요.</p>}</div>
        {!on ? <button className="wc-btn is-filled tw-start" onClick={() => turn(true)}><Icon name="mic" size={18} />마이크 켜고 시작 (예시)</button> : <>
          <div className="fi-tuner" data-ok={(hit && !quiet) || undefined}>
            <b className="fi-note">{s.name}</b>
            <div className="fi-needle" aria-hidden="true"><i />{!quiet && <b style={{ left: `${50 + cents}%` }} />}</div>
            <div className="cr-ends" aria-hidden="true"><span>낮음</span><span>맞음</span><span>높음</span></div>
            <p role="status"><Icon name={quiet ? 'graphic_eq' : hit ? 'check_circle' : cents < 0 ? 'arrow_upward' : 'arrow_downward'} size={22} /><b>{word}</b></p>
          </div>
          <div className="fi-strings" role="group" aria-label="줄 고르기">{strings.map((x, i) => <button key={x.no} aria-pressed={i === at} aria-label={`${x.no}번 줄 ${x.ko}${ok.includes(x.no) ? ', 맞았어요' : ''}`} onClick={() => { setAt(i); setCents([-18, -18, 12, -30, 22, 8][i] ?? -18); setSay(''); }}><b>{x.no}</b><small>{x.name}</small>{ok.includes(x.no) && <Icon name="check" size={16} />}</button>)}</div>
          {!thumb && !quiet && <div className="cr-dial"><label htmlFor={`${id}c`}>줄감개 돌리기 (예시 소리)</label><input id={`${id}c`} type="range" className="cr-range" min={-50} max={50} value={cents} aria-valuetext={word} onChange={(e) => hear(Number(e.target.value))} /></div>}
          {!thumb && <button className="wc-btn is-outline tw-start" onClick={() => turn(false)}><Icon name="mic_off" size={18} />마이크 끄기</button>}
        </>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 메트로놈 ── */

/** 소리와 함께 눈으로도 박을 본다. 빠르기는 숫자, 막대, 손으로 치기로 맞춘다. */
export function Metronome({ thumb = false, start = 80, onChange }: P & { start?: number; onChange?: (bpm: number) => void } = {}) {
  const [bpm, setBpm] = useState(start);
  const [beats, setBeats] = useState(4);
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(thumb ? 1 : -1);
  const [loud, setLoud] = useState(true);
  const [say, setSay] = useState('');
  const audio = useRef<AudioContext | null>(null);
  const taps = useRef<number[]>([]);
  const id = useId();
  useEffect(() => () => { void audio.current?.close(); }, []);
  const click = (first: boolean) => {
    const a = audio.current; if (!a || !loud) return;
    const o = a.createOscillator(); const g = a.createGain();
    o.frequency.value = first ? 1320 : 880; g.gain.setValueAtTime(0.2, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.06);
    o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + 0.07);
  };
  const step = () => { const n = (at + 1) % beats; setAt(n); click(n === 0); };
  useTick(on, 60000 / bpm, step);
  const put = (n: number) => { const v = Math.max(40, Math.min(208, n)); setBpm(v); onChange?.(v); };
  const go = () => { if (on) { setOn(false); setAt(-1); setSay('멈췄어요.'); return; } try { audio.current ??= new AudioContext(); void audio.current.resume(); } catch { setSay('소리를 낼 수 없어서 눈으로만 보여요.'); } setAt(0); click(true); setOn(true); };
  const tap = () => { const now = performance.now(); const t = taps.current.filter((x) => now - x < 6000).slice(-4); if (t.length && now - t[t.length - 1] > 2000) t.length = 0; t.push(now); taps.current = t; if (t.length < 3) { setSay(`${3 - t.length}번 더 치세요.`); return; } const v = Math.round(60000 / ((t[t.length - 1] - t[0]) / (t.length - 1))); put(v); setSay(`1분에 ${Math.max(40, Math.min(208, v))}번으로 맞췄어요.`); };
  return (
    <div className="wc ai">
      <div className="ai-answer fi-mid">
        <h3>메트로놈</h3>
        <div className="fi-beats" aria-hidden="true">{Array.from({ length: beats }, (_, i) => <i key={i} data-now={i === at || undefined} data-first={i === 0 || undefined}>{i + 1}</i>)}</div>
        <div className="ci-set">{!thumb && <button className="ci-step" aria-label="1 느리게" disabled={bpm <= 40} onClick={() => put(bpm - 1)}><Icon name="remove" size={24} /></button>}<div><output className="ci-huge" htmlFor={`${id}b`}>{bpm}</output><small>1분에 치는 번</small></div>{!thumb && <button className="ci-step" aria-label="1 빠르게" disabled={bpm >= 208} onClick={() => put(bpm + 1)}><Icon name="add" size={24} /></button>}</div>
        {!thumb && <><input id={`${id}b`} type="range" className="cr-range" aria-label="빠르기" min={40} max={208} value={bpm} aria-valuetext={`1분에 ${bpm}번`} onChange={(e) => put(Number(e.target.value))} />
          <div className="wc-row"><button className="wc-btn is-filled" onClick={go}><Icon name={on ? 'stop' : 'play_arrow'} size={20} />{on ? '멈추기' : '시작'}</button><button className="wc-btn is-outline" onClick={tap}>손으로 치기</button></div></>}
      </div>
      {!thumb && <><div className="ai-ways" role="group" aria-label="한 마디에 몇 박">{[2, 3, 4, 6].map((n) => <button key={n} className="ai-chip" aria-pressed={beats === n} onClick={() => { setBeats(n); if (on) setAt(0); }}>{n}박</button>)}</div>
        <label className="wc-row fa-tick"><input type="checkbox" checked={loud} onChange={(e) => setLoud(e.target.checked)} />소리 내기</label></>}
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 코드 짚는 법 ── */

/** 6번 줄부터 적는다. -1은 치지 않는 줄, 0은 짚지 않고 치는 줄이다. */
export type Chord = { name: string; ko: string; frets: number[]; fingers: number[]; bar?: number };
const CHORDS: Chord[] = [
  { name: 'C', ko: '도 큰 화음', frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  { name: 'G', ko: '솔 큰 화음', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
  { name: 'Am', ko: '라 작은 화음', frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
  { name: 'Em', ko: '미 작은 화음', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
  { name: 'F', ko: '파 큰 화음', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], bar: 1 },
];
const FINGER = ['', '검지', '가운뎃손가락', '약손가락', '새끼손가락'];

/** 그림과 같은 내용을 줄마다 글로도 쓴다. 왼손잡이는 그림을 뒤집는다. */
export function ChordDiagram({ thumb = false, chords = CHORDS }: P & { chords?: Chord[] } = {}) {
  const demo = useDemoState();
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState(false);
  const [words, setWords] = useState(false);
  const c = chords[at];
  const x = (i: number) => 24 + (left ? 5 - i : i) * 24;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="코드" title="코드 짚는 법" />, error: <LoadError what="코드를" heading="코드 짚는 법" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${c.name} 코드`} sub={c.ko} />
        {!thumb && <div className="ai-ways" role="group" aria-label="코드">{chords.map((k, i) => <button key={k.name} className="ai-chip" aria-pressed={i === at} onClick={() => setAt(i)}>{k.name}</button>)}</div>}
        <svg className="fi-chord" viewBox="0 0 168 176" role="img" aria-label={`${c.name} 코드 그림. ${left ? '왼손잡이용. ' : ''}줄마다 짚는 곳은 아래 글에 있어요.`}>
          <path className="is-nut" d="M22 36H146" />
          {[1, 2, 3, 4].map((f) => <path key={f} d={`M24 ${36 + f * 32}H144`} />)}
          {c.frets.map((_, i) => <path key={i} d={`M${x(i)} 36V164`} />)}
          {c.bar && <rect x={18} y={36 + c.bar * 32 - 27} width={132} height={22} rx={11} />}
          {c.frets.map((f, i) => (f > 0 ? <g key={i}>{!(c.bar === f) && <circle cx={x(i)} cy={36 + f * 32 - 16} r={11} />}{(c.bar !== f || i === 0) && <text className="is-in" x={x(i)} y={36 + f * 32 - 11}>{c.fingers[i]}</text>}</g> : <text key={i} x={x(i)} y={26}>{f === 0 ? '○' : '×'}</text>))}
        </svg>
        <ul className="ci-key" aria-hidden="true"><li>○ 짚지 않고 쳐요</li><li>× 치지 않아요</li><li>1 검지 · 2 가운데 · 3 약 · 4 새끼</li></ul>
        {!thumb && <><label className="wc-row fa-tick"><input type="checkbox" checked={left} onChange={(e) => setLeft(e.target.checked)} />왼손잡이 기타</label>
          <button className="wc-btn is-outline tw-start" aria-expanded={words} onClick={() => setWords(!words)}>글로 보기</button>
          {words && <ol className="fi-words">{[...c.frets].map((f, i) => ({ f, no: 6 - i, g: c.fingers[i] })).map((r) => <li key={r.no}><b>{r.no}번 줄</b> {r.f < 0 ? '치지 않아요' : r.f === 0 ? '짚지 않고 쳐요' : `${r.f}째 칸, ${FINGER[r.g]}`}</li>)}</ol>}</>}
      </div>
    </States>
  );
}

/* ── 노래 코드 악보 ── */

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
/** 코드의 뿌리음만 옮기고 m, 7 같은 꼬리는 그대로 둔다. */
export const shiftChord = (c: string, by: number, flat = false) => c.replace(/[A-G][#b]?/g, (r) => { const i = SHARP.includes(r) ? SHARP.indexOf(r) : FLAT.indexOf(r); return (flat ? FLAT : SHARP)[(((i + by) % 12) + 12) % 12]; });
export type SheetLine = { part?: string; words: [string, string][] };
const SHEET: SheetLine[] = [
  { part: '1절', words: [['G', '골목 끝에 '], ['Em', '불이 켜지면']] }, { words: [['C', '우리 집 창도 '], ['D', '따라 웃어요']] },
  { part: '다 함께', words: [['G', '천천히 '], ['D', '걸어도 돼 '], ['Em', '별이 '], ['C', '길을 아니까']] },
];

/** 코드는 가사 글자 위에 붙어 함께 줄이 바뀐다. 높이를 옮기면 코드와 카포 자리를 같이 알린다. */
export function SongSheet({ thumb = false, lines = SHEET, title = '골목 끝 별', root = 'G' }: P & { lines?: SheetLine[]; title?: string; root?: string } = {}) {
  const demo = useDemoState();
  const [by, setBy] = useState(0);
  const [big, setBig] = useState(false);
  const [bare, setBare] = useState(false);
  const flat = ['F', 'Bb', 'Eb', 'Ab', 'Db'].includes(shiftChord(root, by, true));
  const key = shiftChord(root, by, flat);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="악보" shape="text" title={title} />, offline: null, error: <LoadError what="악보를" heading={title} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={title} sub={`${key} 조${by ? ` · 처음보다 ${Math.abs(by)}칸 ${by > 0 ? '높게' : '낮게'}` : ''}`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이 악보는 기기에 있어서 볼 수 있어요." />}
        {!thumb && <div className="cr-row"><div className="wc-row" role="group" aria-label="높이 옮기기"><button className="wc-btn is-outline" disabled={by <= -6} onClick={() => setBy(by - 1)}>낮게</button><button className="wc-btn is-outline" disabled={by >= 6} onClick={() => setBy(by + 1)}>높게</button>{by !== 0 && <button className="wc-btn is-text" onClick={() => setBy(0)}>처음 높이</button>}</div><span className="wc-visually-hidden" role="status">{by ? `${josa(key, '으로/로')} 옮겼어요` : ''}</span></div>}
        <div className="fi-sheet" data-big={big || undefined} data-bare={bare || undefined}>{lines.slice(0, thumb ? 2 : undefined).map((l, i) => <div key={i}>{l.part && <h4>{l.part}</h4>}<p>{l.words.map(([c, w], j) => <span key={j}>{!bare && <b>{shiftChord(c, by, flat)}</b>}{w}</span>)}</p></div>)}</div>
        {!thumb && <>{by > 0 && by <= 5 && <p className="wc-muted">처음 코드 그대로 치려면 기타 {by}째 칸에 카포를 끼우세요.</p>}
          <label className="wc-row fa-tick"><input type="checkbox" checked={big} onChange={(e) => setBig(e.target.checked)} />크게 보기</label>
          <label className="wc-row fa-tick"><input type="checkbox" checked={bare} onChange={(e) => setBare(e.target.checked)} />가사만 보기</label></>}
      </div>
    </States>
  );
}

/* ── 가사 따라가기 ── */

export type Lyric = { at: number; text: string };
const LYRICS: Lyric[] = [{ at: 0, text: '골목 끝에 불이 켜지면' }, { at: 6, text: '우리 집 창도 따라 웃어요' }, { at: 13, text: '천천히 걸어도 돼' }, { at: 18, text: '별이 길을 아니까' }, { at: 24, text: '늦은 저녁밥 냄새를 따라' }, { at: 31, text: '한 걸음 더 집으로' }];
const LONG = 38;

/** 지금 줄을 크게 하고, 줄을 누르면 그곳으로 간다. 사람이 넘겨 보면 따라가기를 멈춘다. */
export function LyricsView({ thumb = false, lyrics = LYRICS, length = LONG }: P & { lyrics?: Lyric[]; length?: number } = {}) {
  const demo = useDemoState();
  const [sec, setSec] = useState(thumb ? 14 : 0);
  const [on, setOn] = useState(false);
  const [follow, setFollow] = useState(true);
  const list = useRef<HTMLOListElement>(null);
  const id = useId();
  useTick(on, 1000, () => { if (sec + 1 >= length) { setSec(length); setOn(false); } else setSec(sec + 1); });
  const at = lyrics.reduce((k, l, i) => (l.at <= sec ? i : k), 0);
  useEffect(() => { const b = list.current; const l = b?.children[at] as HTMLElement | undefined; if (b && l && follow && !thumb) b.scrollTop = l.offsetTop - b.clientHeight / 3; }, [at, follow, thumb]);
  const plain = demo.is('plain');
  return (
    <States demo={demo} thumb={thumb} more={{ plain: '때를 모르는 가사' }} show={{ loading: <Loading what="가사" shape="text" title="골목 끝 별" />, empty: <Message icon="lyrics" heading="골목 끝 별" title="이 노래는 가사가 없어요" text="노래는 그대로 들을 수 있어요." />, error: <LoadError what="가사를" heading="골목 끝 별" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="골목 끝 별" sub="새벽 두 사람" />
        {plain && <Notice kind="info" title="이 가사는 노래와 함께 움직이지 않아요" text="손으로 넘겨 보세요." />}
        <ol className="fi-lyrics" ref={list} tabIndex={thumb ? undefined : -1} onWheel={() => setFollow(false)} onTouchMove={() => setFollow(false)}>{lyrics.slice(thumb ? 1 : 0, thumb ? 4 : undefined).map((l) => { const now = !plain && lyrics[at] === l; return <li key={l.at} data-now={now || undefined}>{plain || thumb ? <span>{l.text}</span> : <button aria-current={now || undefined} aria-label={`${l.text}, ${say2(l.at)}부터 듣기`} onClick={() => { setSec(l.at); setFollow(true); }}>{l.text}</button>}</li>; })}</ol>
        {!thumb && <>{!follow && !plain && <button className="wc-btn is-tonal tw-start" onClick={() => setFollow(true)}><Icon name="my_location" size={18} />지금 줄로 가기</button>}
          <div className="fi-play"><button className="wc-icon-btn" aria-label={on ? '멈추기' : '틀기 (예시)'} onClick={() => { if (sec >= length) setSec(0); setOn(!on); }}><Icon name={on ? 'pause' : 'play_arrow'} size={28} /></button><input id={`${id}p`} type="range" className="cr-range" aria-label="노래 자리" min={0} max={length} value={sec} aria-valuetext={`${say2(length)} 가운데 ${say2(sec)}`} onChange={(e) => { setSec(Number(e.target.value)); setFollow(true); }} /><span className="cr-clock">{clock(sec)} / {clock(length)}</span></div></>}
      </div>
    </States>
  );
}

/* ── 어려운 곳 되풀이 ── */

/** 처음과 끝, 빠르기만 정한다. 끝이 처음보다 앞서지 않게 막고, 잘 되면 조금씩 빠르게 한다. */
export function SectionLoop({ thumb = false, length = 96, onChange }: P & { length?: number; onChange?: (v: { from: number; to: number; speed: number }) => void } = {}) {
  const [v, setV] = useState({ from: 24, to: 36, speed: 70 });
  const [on, setOn] = useState(false);
  const [sec, setSec] = useState(24);
  const [times, setTimes] = useState(0);
  const [say, setSay] = useState('');
  const id = useId();
  const put = (n: Partial<typeof v>) => { const x = { ...v, ...n }; setV(x); setSec(Math.max(x.from, Math.min(x.to, sec))); setSay(''); onChange?.(x); };
  useTick(on, 100000 / v.speed, () => { if (sec + 1 > v.to) { setSec(v.from); setTimes(times + 1); } else setSec(sec + 1); });
  const row = (k: 'from' | 'to', name: string, min: number, max: number) => <div className="cr-dial"><div className="tw-top"><label className="ai-grow" htmlFor={`${id}${k}`}>{name}</label><output htmlFor={`${id}${k}`}>{clock(v[k])}</output></div><input id={`${id}${k}`} type="range" className="cr-range" min={0} max={length} value={v[k]} aria-valuetext={say2(v[k])} onChange={(e) => put({ [k]: Math.max(min, Math.min(max, Number(e.target.value))) })} /></div>;
  return (
    <div className="wc ai">
      <AiHead title="어려운 곳 되풀이" sub={`${clock(v.from)}부터 ${clock(v.to)}까지 ${v.to - v.from}초`} />
      <div className="fi-loop" aria-hidden="true"><i style={{ left: `${(v.from / length) * 100}%`, width: `${((v.to - v.from) / length) * 100}%` }} /><b style={{ left: `${(sec / length) * 100}%` }} /></div>
      {!thumb && <>{row('from', '처음', 0, v.to - 2)}{row('to', '끝', v.from + 2, length)}
        <div className="ai-ways" role="group" aria-label="빠르기">{[50, 70, 85, 100].map((s) => <button key={s} className="ai-chip" aria-pressed={v.speed === s} onClick={() => put({ speed: s })}>{s === 100 ? '제 빠르기' : `${s}%`}</button>)}</div>
        <div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setOn(!on); setSay(on ? '멈췄어요.' : '되풀이해요. (예시)'); }}><Icon name={on ? 'pause' : 'repeat'} size={18} />{on ? '멈추기' : '되풀이 시작'}</button><button className="wc-btn is-outline" onClick={() => { const n = Math.min(100, v.speed + 5); put({ speed: n }); setTimes(0); setSay(n === 100 ? '제 빠르기가 됐어요.' : `${n}%로 조금 빠르게 했어요.`); }} disabled={v.speed >= 100}>잘 돼요, 5% 빠르게</button></div></>}
      <p>{v.speed}% 빠르기 · {times}번 되풀이했어요</p>
      <Say thumb={thumb}>{say}</Say>
    </div>
  );
}

/* ── 악기 연습 기록 ── */

type Did = { day: string; min: number };
const WEEK: Did[] = [{ day: '금', min: 20 }, { day: '토', min: 45 }, { day: '일', min: 0 }, { day: '월', min: 15 }, { day: '화', min: 30 }, { day: '수', min: 25 }, { day: '목', min: 0 }];

/** 쉰 날을 빨갛게 하거나 이어 온 날을 잃었다고 하지 않는다. 무엇을 연습했는지 한 줄 남긴다. */
export function PracticeLog({ thumb = false, week = WEEK, goal = 120, onAdd }: P & { /** 오늘이 마지막인 7일 */ week?: Did[]; /** 한 주에 바라는 분 */ goal?: number; onAdd?: (v: { min: number; what: string }) => void } = {}) {
  const demo = useDemoState();
  const [days, setDays] = useState(week);
  const [min, setMin] = useState(20);
  const [what, setWhat] = useState('');
  const [notes, setNotes] = useState([{ id: 0, text: '어제 25분, 골목 끝 별 1절', }]);
  const [say, setSay] = useState('');
  const [undo, setUndo] = useState<null | { days: Did[]; notes: { id: number; text: string }[] }>(null);
  const id = useId();
  const sum = days.reduce((s, d) => s + d.min, 0);
  const top = Math.max(30, ...days.map((d) => d.min));
  const add = () => { setUndo({ days, notes }); setDays(days.map((d, i) => (i === 6 ? { ...d, min: d.min + min } : d))); setNotes([{ id: notes.length, text: `오늘 ${min}분${what.trim() ? `, ${what.trim()}` : ''}` }, ...notes]); onAdd?.({ min, what: what.trim() }); setWhat(''); setSay(`오늘 ${josa(`${min}분`, '을/를')} 적었어요.${demo.is('offline') ? ' 이 기기에만 있어요.' : ''}`); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="연습 기록" shape="chart" title="연습 기록" />, offline: null, error: <LoadError what="연습 기록을" heading="연습 기록" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`이레 동안 ${sum}분 연습했어요`} sub={sum >= goal ? `바라던 ${goal}분을 채웠어요` : `바라는 ${goal}분까지 ${goal - sum}분 남았어요`} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적는 것은 이 기기에 남아요. 이어지면 보내요." />}
        <ul className="fi-week">{days.map((d, i) => <li key={i} data-now={i === 6 || undefined}><span>{d.min ? `${d.min}분` : '쉼'}</span><i aria-hidden="true"><b style={{ height: `${(d.min / top) * 100}%` }} /></i><b>{i === 6 ? '오늘' : d.day}</b></li>)}</ul>
        {!thumb && <div className="ai-answer"><div className="tw-line fi-wrap"><span className="ai-grow"><b>오늘 연습한 시간</b><small>분</small></span><Count label="오늘 연습한 시간" unit="분" value={min} min={1} max={600} onSet={setMin} /></div>
          <div className="ai-field"><label htmlFor={`${id}w`}>무엇을 연습했나요? (안 써도 돼요)</label><input id={`${id}w`} className="wc-input" value={what} placeholder="예: F 코드 바꾸기" onChange={(e) => setWhat(e.target.value)} /></div>
          <button className="wc-btn is-filled tw-start" onClick={add}>적기</button></div>}
        {!thumb && <ul className="ai-list">{notes.map((n) => <li key={n.id}><Icon name="music_note" size={20} /><span className="ai-grow">{n.text}</span></li>)}</ul>}
        {undo && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setDays(undo.days); setNotes(undo.notes); setUndo(null); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 다음에 들을 노래 ── */

export type Song = { id: string; name: string; by: string; sec: number; gone?: boolean };
const SONGS: Song[] = [{ id: 'a', name: '골목 끝 별', by: '새벽 두 사람', sec: 214 }, { id: 'b', name: '비 오는 창', by: '모래시계', sec: 187 }, { id: 'c', name: '여름 자전거', by: '한낮 밴드', sec: 201, gone: true }, { id: 'd', name: '느린 기차', by: '새벽 두 사람', sec: 256 }];

/** 끌지 않아도 버튼으로 차례를 바꾼다. 틀 수 없는 노래는 지우지 않고 건너뛴다고 쓴다. */
export function PlayQueue({ thumb = false, songs = SONGS, onChange }: P & { songs?: Song[]; onChange?: (ids: string[]) => void } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(songs);
  const [undo, setUndo] = useState<Song[] | null>(null);
  const [say, setSay] = useState('');
  const box = useRef<HTMLOListElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [now, ...next] = list;
  const put = (l: Song[], t: string, keep = true) => { setUndo(keep ? list : null); setList(l); setSay(t); onChange?.(l.map((s) => s.id)); };
  const move = (i: number, d: -1 | 1) => { const n = [...next]; [n[i], n[i + d]] = [n[i + d], n[i]]; put([now, ...n], `${josa(next[i].name, '을/를')} ${i + d + 1}번째로 옮겼어요.`, false); setTimeout(() => { const b = box.current?.children[i + d]?.querySelectorAll('button'); const want = b?.[d < 0 ? 0 : 1]; (want?.disabled ? b?.[d < 0 ? 1 : 0] : want)?.focus(); }); };
  const left = next.filter((s) => !s.gone).reduce((s, x) => s + x.sec, 0);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="노래" title="다음에 들을 노래" />, offline: null, error: <LoadError what="노래를" heading="다음에 들을 노래" retry={demo.back} /> }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="기기에 받아 둔 노래만 이어서 나와요." />}
        <div className="ai-box fi-nowbox"><Icon name="music_note" size={28} /><p className="ai-grow"><small>지금 듣는 노래</small><b>{now.name}</b><small>{now.by}</small></p></div>
        <div><h3 ref={title} tabIndex={-1}>다음에 들을 노래</h3><p className="wc-muted">{next.length ? `${next.length}곡, ${Math.round(left / 60)}분쯤` : '비었어요. 이 노래가 끝나면 멈춰요.'}</p></div>
        {next.length > 0 && <ol className="ai-list" ref={box}>{next.map((s, i) => <li key={s.id} className="fi-wrap"><span className="ai-num" aria-hidden="true">{i + 1}</span><span className="ai-grow"><b>{s.name}</b><small>{s.by} · {clock(s.sec)}</small>{s.gone && <Mark state="warn" icon="block">지금 들을 수 없어 건너뛰어요</Mark>}</span>{!thumb && <span className="fi-acts"><button className="wc-icon-btn" aria-label={`${s.name} 위로`} disabled={i === 0} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button><button className="wc-icon-btn" aria-label={`${s.name} 아래로`} disabled={i === next.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button><button className="wc-icon-btn" aria-label={`${s.name} 빼기`} onClick={() => { put([now, ...next.filter((x) => x.id !== s.id)], `${josa(s.name, '을/를')} 뺐어요.`); setTimeout(() => title.current?.focus()); }}><Icon name="close" size={20} /></button></span>}</li>)}</ol>}
        {!thumb && <div className="wc-row">{undo && <button className="wc-btn is-outline" onClick={() => { put(undo, '되돌렸어요.', false); }}><Icon name="undo" size={18} />되돌리기</button>}{next.length > 0 && <button className="wc-btn is-text" onClick={() => { put([now], '다음 노래를 모두 뺐어요.'); setTimeout(() => title.current?.focus()); }}>모두 빼기</button>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

import { useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { AiHead } from './Ai';
import { copyText } from './copy';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Say, won } from './Place';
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

/*
 * WSDS 1.21.0 사진·앨범 8종.
 * 사진은 모두 그려 만든 예시다. 실제 사진첩을 읽지 않고, 얼굴을 살피지 않으며, 아무것도 보내지 않는다.
 */
type P = { thumb?: boolean };
type Scene = 'sea' | 'hill' | 'cake' | 'dog' | 'street' | 'kids';

/** 그려 만든 사진. 색은 테마 값만 섞어 쓴다. */
export function Pic({ scene, mark }: { scene: Scene; mark?: number }) {
  const mix = (v: string, n: number) => `color-mix(in srgb, var(--ws-${v}) ${n}%, var(--ws-surface))`;
  const face = (x: number, y: number, r = 9) => <><circle cx={x} cy={y} r={r} fill={mix('warning', 45)} /><path d={`M${x - r * 1.7} ${y + r * 3.4}q${r * 1.7} ${-r * 3} ${r * 3.4} 0z`} fill={mix('primary', 75)} /></>;
  return <svg className="tr-pic" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="120" height="90" fill={mix('primary', scene === 'cake' || scene === 'dog' ? 12 : 22)} />
    {scene === 'sea' && <><circle cx={88 - (mark ?? 0) * 5} cy="24" r="10" fill={mix('warning', 55)} /><rect y="46" width="120" height="44" fill={mix('primary', 55)} /><path d="M0 74q30-10 60 0t60 0v16H0z" fill={mix('warning', 25)} />{face(38 + (mark ?? 0) * 6, 48, 6)}</>}
    {scene === 'hill' && <><path d="M0 90L42 30l26 34 18-20 34 46z" fill={mix('success', 50)} /><path d="M42 30l-11 16 10-3 9 6 4-3z" fill="var(--ws-surface)" />{face(92 - (mark ?? 0) * 6, 58, 6)}</>}
    {scene === 'cake' && <><rect x="30" y="46" width="60" height="26" rx="4" fill={mix('danger', 35)} /><rect x="30" y="46" width="60" height="8" rx="4" fill="var(--ws-surface)" />{[45, 60, 75].map((x) => <g key={x}><rect x={x - 1.5} y="32" width="3" height="14" fill={mix('primary', 70)} /><circle cx={x} cy="29" r="3" fill={mix('warning', 80)} /></g>)}</>}
    {scene === 'dog' && <><ellipse cx="60" cy="86" rx="52" ry="14" fill={mix('success', 40)} /><ellipse cx="58" cy="62" rx="22" ry="14" fill={mix('warning', 40)} /><circle cx={80 + (mark ?? 0) * 2} cy="46" r="11" fill={mix('warning', 40)} /><circle cx="84" cy="44" r="1.8" fill="var(--ws-on)" /><path d="M71 38l2 16-8-4z" fill={mix('warning', 70)} /></>}
    {scene === 'street' && <><rect x="6" y="18" width="34" height="72" fill={mix('primary', 45)} /><rect x="82" y="8" width="32" height="82" fill={mix('primary', 60)} /><rect x="86" y="28" width="24" height="12" rx="2" fill="var(--ws-surface)" /><path d="M46 90l12-34h6l12 34z" fill={mix('on', 25)} />{face(60, 52, 8)}</>}
    {scene === 'kids' && <><rect y="64" width="120" height="26" fill={mix('success', 40)} />{face(34, 44, 8)}{face(62, 38, 9)}{face(90, 46, 8)}</>}
  </svg>;
}

/* ── 날마다 사진 ── */

export type Photo = { id: string; scene: Scene; mark?: number; day: string; at: string; where: string; what: string; local?: boolean };
const PHOTOS: Photo[] = [
  { id: 'p1', scene: 'cake', day: '12월 21일', at: '오후 7시 2분', where: '집', what: '촛불 켠 케이크' }, { id: 'p2', scene: 'kids', day: '12월 21일', at: '오후 7시 10분', where: '집', what: '나란히 선 세 사람', local: true }, { id: 'p3', scene: 'dog', day: '12월 21일', at: '오후 4시 30분', where: '은하 공원', what: '풀밭의 강아지' },
  { id: 'p4', scene: 'hill', day: '12월 14일', at: '오전 11시 20분', where: '달빛산', what: '눈 쌓인 봉우리' }, { id: 'p5', scene: 'hill', mark: 2, day: '12월 14일', at: '오전 11시 21분', where: '달빛산', what: '봉우리 앞에 선 사람', local: true },
  { id: 'p6', scene: 'sea', day: '8월 3일', at: '오후 6시 40분', where: '새벽 바다', what: '노을 지는 바다' }, { id: 'p7', scene: 'street', day: '8월 2일', at: '오후 2시 5분', where: '별빛 거리', what: '간판 앞에 선 사람' },
];

/** 날마다 묶고 달로 건너뛴다. 지우는 수를 버튼에 쓰고 되돌릴 수 있다. */
export function PhotoTimeline({ thumb = false, photos = PHOTOS }: P & { photos?: Photo[] } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(photos);
  const [month, setMonth] = useState(photos[0]?.day.split(' ')[0] ?? '');
  const [mode, setMode] = useState(false);
  const [on, setOn] = useState<string[]>([]);
  const [undo, setUndo] = useState<{ list: Photo[]; n: number } | null>(null);
  const [asking, setAsking] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const months = [...new Set(photos.map((p) => p.day.split(' ')[0]))];
  const shown = list.filter((p) => p.day.startsWith(`${month} `)).slice(0, thumb ? 3 : undefined);
  const days = [...new Set(shown.map((p) => p.day))];
  const key = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1, ArrowUp: -3 }[e.key]; if (!d) return; e.preventDefault(); const all = [...root.current!.querySelectorAll<HTMLElement>('.tr-grid button')]; all[all.indexOf(e.target as HTMLElement) + d]?.focus(); };
  const drop = () => { setUndo({ list, n: on.length }); setList(list.filter((p) => !on.includes(p.id))); setOn([]); setMode(false); setAsking(false); setSay(''); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="사진" shape="tiles" title="사진" />, empty: <Message heading="사진" icon="photo_library" title="아직 사진이 없어요" text="찍거나 가져오면 날마다 모아 드려요." action="사진 가져오기" onAction={demo.back} />, offline: null, error: <LoadError what="사진을" heading="사진" retry={demo.back} /> }}>
      <div className="wc ai" ref={root}>
        <div className="tw-top"><div className="ai-grow"><h3 ref={title} tabIndex={-1}>{mode ? `${on.length}장 골랐어요` : `${month} 사진 ${shown.length}장`}</h3></div>{!thumb && shown.length > 0 && <button className="wc-btn is-text" onClick={() => { setMode(!mode); setOn([]); }}>{mode ? '그만두기' : '고르기'}</button>}</div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이 기기에 있는 사진은 볼 수 있어요. 올리기는 이어지면 해요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="달 고르기">{months.map((m) => <button key={m} className="ai-chip" aria-pressed={m === month} onClick={() => { setMonth(m); setOn([]); }}>{m}</button>)}</div>}
        {undo && !thumb && <div className="ai-undo" role="status"><span>{undo.n}장을 지웠어요. 30일 동안 되돌릴 수 있어요.</span><button className="wc-btn is-text" onClick={() => { setList(undo.list); setUndo(null); setSay('되돌렸어요.'); title.current?.focus(); }}>되돌리기</button></div>}
        {days.map((d) => { const g = shown.filter((p) => p.day === d); return <div key={d} role="group" aria-label={`${d} 사진`}><h4>{d} <span className="wc-muted">{[...new Set(g.map((p) => p.where))].join(', ')}</span></h4><ul className="tr-grid" onKeyDown={key}>{g.map((p) => { const sel = on.includes(p.id); return <li key={p.id}><button tabIndex={thumb ? -1 : 0} aria-pressed={mode ? sel : undefined} aria-label={`${p.what}, ${p.day} ${p.at}, ${p.where}${p.local ? ', 이 기기에만 있음' : ''}`} onClick={() => { if (mode) setOn(sel ? on.filter((x) => x !== p.id) : [...on, p.id]); else setSay(`${josa(p.what, '을/를')} 크게 열어요. (예시)`); }}><Pic scene={p.scene} mark={p.mark} />{mode && <span className="tr-tick" aria-hidden="true">{sel && <Icon name="check" size={18} />}</span>}{p.local && <span className="tr-local">기기에만</span>}</button></li>; })}</ul></div>; })}
        {!shown.length && <p>{month}에는 남은 사진이 없어요.</p>}
        {mode && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setOn(on.length === shown.length ? [] : shown.map((p) => p.id))}>{on.length === shown.length ? '모두 빼기' : '모두 고르기'}</button><button className="wc-btn is-outline" disabled={!on.length} onClick={() => setSay(`${on.length}장을 나누기 전에 살펴봐요. (예시)`)}>{on.length ? `${on.length}장 ` : ''}나누기</button><button className="wc-btn is-danger" disabled={!on.length} onClick={() => setAsking(true)}>{on.length ? `${on.length}장 ` : ''}지우기</button></div>}
        {asking && <Ask title={`사진 ${on.length}장을 지울까요?`} danger yes={`${on.length}장 지우기`} no="그대로 두기" onNo={() => setAsking(false)} onYes={drop}><p>30일 동안 되돌릴 수 있어요.{list.some((p) => on.includes(p.id) && p.local) ? ' 이 기기에만 있는 사진도 들어 있어요.' : ''}</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 사진 찾기 ── */

const TAGS: { id: string; kind: string; name: string; hit: Record<string, string> }[] = [
  { id: 'sea', kind: '물건', name: '바다', hit: { p6: '바다가 보여요' } }, { id: 'dog', kind: '물건', name: '강아지', hit: { p3: '강아지가 보여요' } }, { id: 'home', kind: '곳', name: '집', hit: { p1: '집에서 찍었어요', p2: '집에서 찍었어요' } }, { id: 'summer', kind: '때', name: '여름', hit: { p6: '8월에 찍었어요', p7: '8월에 찍었어요' } }, { id: 'three', kind: '사람', name: '여럿이', hit: { p2: '세 사람이 있어요' } },
];

/** 사진마다 왜 나왔는지 쓴다. 못 찾으면 무엇을 빼면 되는지 알려 준다. */
export function PhotoSearch({ thumb = false }: P = {}) {
  const [on, setOn] = useState<string[]>(thumb ? ['summer'] : []);
  const [word, setWord] = useState('');
  const demo = useDemoState((s) => { setWord(''); setOn(s === 'nomatch' ? ['dog', 'summer'] : []); });
  const id = useId();
  const tags = TAGS.filter((t) => on.includes(t.id));
  const q = word.trim();
  const hits = PHOTOS.filter((p) => tags.every((t) => t.hit[p.id]) && (!q || `${p.what} ${p.where} ${p.day}`.includes(q)));
  const less = tags.map((t) => ({ t, n: PHOTOS.filter((p) => tags.every((x) => x === t || x.hit[p.id]) && (!q || `${p.what} ${p.where} ${p.day}`.includes(q))).length })).filter((x) => x.n).sort((a, b) => b.n - a.n)[0];
  const asked = !!q || tags.length > 0;
  return (
    <States demo={demo} thumb={thumb} more={{ nomatch: '못 찾음', indexing: '살피는 중' }} show={{ loading: <Loading what="사진" shape="tiles" title="사진 찾기" />, offline: null, error: <LoadError what="사진을" heading="사진 찾기" retry={demo.back} /> }}>
      <div className="wc ai" role="search">
        <div className="ai-field"><label htmlFor={id}>무엇이 기억나세요?</label><input id={id} type="search" className="wc-input" placeholder="바다, 집, 8월" value={word} tabIndex={thumb ? -1 : 0} maxLength={40} onChange={(e) => setWord(e.target.value)} /></div>
        {!thumb && <div className="ai-ways" role="group" aria-label="거르기">{TAGS.map((t) => { const sel = on.includes(t.id); return <button key={t.id} className="ai-chip" aria-pressed={sel} aria-label={`${t.kind}, ${t.name}${sel ? ' 빼기' : ''}`} onClick={() => setOn(sel ? on.filter((x) => x !== t.id) : [...on, t.id])}>{t.name}{sel && <Icon name="close" size={16} />}</button>; })}</div>}
        {demo.is('indexing') && <Notice kind="info" title="아직 살피는 중이에요" text="1,204장이 남았어요. 충전하면서 화면을 끄면 이어서 해요. 지금은 덜 나올 수 있어요." />}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겨도 찾을 수 있어요" text="이 기기에 있는 사진만 찾아요." />}
        <p role="status"><b>{asked ? (hits.length ? `${hits.length}장 찾았어요` : '맞는 사진이 없어요') : '이런 것으로 찾아보세요'}</b></p>
        {asked && hits.length > 0 && <ul className="tr-hitlist">{hits.map((p) => <li key={p.id}><span className="tr-small"><Pic scene={p.scene} mark={p.mark} /></span><span className="ai-grow"><b>{p.what}</b><small>{p.day} · {p.where}</small><small className="tr-because">{[...tags.map((t) => t.hit[p.id]), ...(q ? [`"${q}"가 들어 있어요`] : [])].join(' · ')}</small></span></li>)}</ul>}
        {asked && !hits.length ? <div className="ai-box">{less ? <><p>{josa(less.t.name, '을/를')} 빼면 {less.n}장이 나와요.</p><button className="wc-btn is-outline tw-start" onClick={() => setOn(on.filter((x) => x !== less.t.id))}>{less.t.name} 빼기</button></> : <><p>짧은 말로 바꾸거나 위에서 골라 보세요.</p><button className="wc-btn is-outline tw-start" onClick={() => { setWord(''); setOn([]); }}>처음부터 찾기</button></>}</div> : null}
        {!thumb && <p className="wc-muted">찾기는 이 기기 안에서만 해요. 사진을 밖으로 보내지 않아요.</p>}
      </div>
    </States>
  );
}

/* ── 비슷한 사진 ── */

const GROUPS = [
  { id: 'g1', name: '달빛산, 12월 14일', shots: [{ id: 'a', scene: 'hill' as Scene, mark: 0, at: '오전 11시 20분', diff: '눈을 감았어요', mb: 4.1 }, { id: 'b', scene: 'hill' as Scene, mark: 2, at: '오전 11시 21분', diff: '모두 눈을 떴어요', mb: 4.3 }, { id: 'c', scene: 'hill' as Scene, mark: 4, at: '오전 11시 21분', diff: '조금 흔들렸어요', mb: 3.9 }], best: 'b', why: '눈을 뜨고 흔들리지 않아서' },
  { id: 'g2', name: '새벽 바다, 8월 3일', shots: [{ id: 'd', scene: 'sea' as Scene, mark: 0, at: '오후 6시 40분', diff: '가장 선명해요', mb: 5.2 }, { id: 'e', scene: 'sea' as Scene, mark: 2, at: '오후 6시 41분', diff: '조금 어두워요', mb: 5.0 }], best: 'd', why: '가장 선명해서' },
];

/** 지울 것이 아니라 남길 것을 고른다. 앱이 먼저 고른 까닭을 쓴다. */
export function SimilarPhotos({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const first = () => Object.fromEntries(GROUPS.map((g) => [g.id, [g.best]]));
  const [keep, setKeep] = useState<Record<string, string[]>>(first);
  const [asking, setAsking] = useState(false);
  const [gone, setGone] = useState<{ n: number; mb: number } | null>(null);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const out = GROUPS.flatMap((g) => g.shots.filter((s) => !keep[g.id].includes(s.id)));
  const mb = Math.round(out.reduce((a, s) => a + s.mb, 0) * 10) / 10;
  if (gone && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>{gone.n}장을 지웠어요</h3><p className="wc-muted">30일 동안 되돌릴 수 있어요. {gone.mb}MB는 그 뒤에 비워져요.</p></div><button className="wc-btn is-outline tw-start" onClick={() => { setGone(null); setSay('되돌렸어요.'); setTimeout(() => title.current?.focus()); }}>되돌리기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="비슷한 사진" shape="tiles" title="비슷한 사진" />, empty: <Message heading="비슷한 사진" icon="photo_library" title="비슷한 사진이 없어요" text="같은 곳에서 여러 번 찍으면 모아 드려요." action="다시 보기" onAction={demo.back} />, error: <LoadError what="비슷한 사진을" heading="비슷한 사진" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>비슷한 사진 {GROUPS.length}묶음</h3><p className="wc-muted">남길 사진을 고르세요. 앱이 고른 것은 바꿀 수 있어요</p></div>
        {GROUPS.slice(0, thumb ? 1 : undefined).map((g) => <fieldset key={g.id} className="fa-set"><legend>{g.name}</legend><p className="wc-muted">{g.why} {g.shots.findIndex((s) => s.id === g.best) + 1}번째를 먼저 골랐어요</p>
          <ul className="tr-shots">{g.shots.map((s) => { const k = keep[g.id].includes(s.id); return <li key={s.id} data-on={k || undefined}><label><Pic scene={s.scene} mark={s.mark} /><span className="tr-keep"><input type="checkbox" checked={k} tabIndex={thumb ? -1 : 0} aria-label={`${s.at}, ${s.diff}, 남기기`} onChange={() => setKeep({ ...keep, [g.id]: k ? keep[g.id].filter((x) => x !== s.id) : [...keep[g.id], s.id] })} />{k ? '남겨요' : '지워요'}</span><small>{s.diff}</small></label></li>; })}</ul>
          {!keep[g.id].length && <p className="cr-warn">이 묶음은 한 장도 남지 않아요.</p>}
          {!thumb && keep[g.id].length < g.shots.length && <button className="wc-btn is-text tw-start" aria-label={`${g.name} 모두 남기기`} onClick={() => setKeep({ ...keep, [g.id]: g.shots.map((s) => s.id) })}>모두 남기기</button>}</fieldset>)}
        {!thumb && <button className="wc-btn is-danger tw-start" disabled={!out.length} onClick={() => setAsking(true)}>{out.length ? `${out.length}장 지우기 (${mb}MB)` : '지울 사진이 없어요'}</button>}
        {asking && <Ask title={`사진 ${out.length}장을 지울까요?`} danger yes={`${out.length}장 지우기`} no="다시 고르기" onNo={() => setAsking(false)} onYes={() => { setAsking(false); setGone({ n: out.length, mb }); setTimeout(() => title.current?.focus()); }}><p>{mb}MB가 줄어요. 30일 동안 되돌릴 수 있어요.</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 사람 앨범 ── */

type Person = { id: string; name: string; n: number; scene: Scene };
const PEOPLE: Person[] = [{ id: 'a', name: '바다', n: 128, scene: 'sea' }, { id: 'b', name: '구름', n: 64, scene: 'street' }, { id: 'c', name: '', n: 12, scene: 'hill' }];

/** 처음에는 꺼져 있다. 헷갈리면 묻고, 저절로 합치지 않는다. */
export function PeopleAlbum({ thumb = false }: P = {}) {
  const [on, setOn] = useState(thumb);
  const [scan, setScan] = useState(false);
  const [list, setList] = useState(PEOPLE);
  const [ask, setAsk] = useState(true);
  const [naming, setNaming] = useState('');
  const [name, setName] = useState('');
  const [undo, setUndo] = useState<{ list: Person[]; text: string; ask: boolean } | null>(null);
  const [off, setOff] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const later = useLater();
  const id = useId();
  const demo = useDemoState((s) => { if (s === 'on' || s === 'normal') { setOn(s === 'on'); setScan(false); setSay(''); } });
  const word = (p: Person) => p.name || '이름 없는 사람';
  const focus = () => setTimeout(() => title.current?.focus());
  const put = (next: Person[], text: string, keepAsk = ask) => { setUndo({ list, text, ask }); setList(next); setAsk(keepAsk); setSay(''); focus(); };
  const show = { loading: <Loading what="사람 앨범" shape="tiles" title="사람" />, empty: <Message heading="사람" icon="person" title="얼굴이 나온 사진이 없어요" text="사람을 찍으면 여기에 모여요." action="다시 보기" onAction={demo.back} />, error: <LoadError what="사람 앨범을" heading="사람" retry={demo.back} /> };
  if (!on) return (
    <States demo={demo} thumb={thumb} more={{ on: '켜진 뒤' }} show={show}>
      <div className="wc ai"><div><h3 ref={title} tabIndex={-1}>사람마다 모아 볼까요?</h3><p className="wc-muted">지금은 꺼져 있어요</p></div><ul className="tw-rules"><li>얼굴은 이 기기 안에서만 살펴요. 밖으로 보내지 않아요.</li><li>이름은 직접 붙여요. 앱이 누구인지 맞히지 않아요.</li><li>끄면 모은 묶음은 지워지고 사진은 그대로 남아요.</li></ul><button className="wc-btn is-filled tw-start" onClick={() => { setOn(true); setScan(true); setSay('사진을 살피고 있어요.'); focus(); later(1200, () => { setScan(false); setSay('다 살폈어요.'); }); }}>켜기</button><Say thumb={thumb}>{say}</Say></div>
    </States>
  );
  const asked = list.find((p) => p.id === 'c'), who = list[0];
  return (
    <States demo={demo} thumb={thumb} more={{ on: '켜진 뒤' }} show={show}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{scan ? '사진을 살피고 있어요' : `사람 ${list.length}명`}</h3><p className="wc-muted">{scan ? '204장 가운데 88장 · 이 기기 안에서만' : '얼굴은 이 기기 안에서만 살펴요'}</p></div>
        {undo && !thumb && <div className="ai-undo" role="status"><span>{undo.text}</span><button className="wc-btn is-text" onClick={() => { setList(undo.list); setAsk(undo.ask); setUndo(null); setSay('되돌렸어요.'); focus(); }}>되돌리기</button></div>}
        {!scan && <ul className="tr-people">{list.map((p) => <li key={p.id}><span className="tr-round"><Pic scene={p.scene} /></span><b>{word(p)}</b><small>{p.n}장</small>{!thumb && <span><button className="wc-btn is-text" aria-label={`${word(p)}, ${p.name ? '이름 고치기' : '이름 붙이기'}`} onClick={() => { setNaming(p.id); setName(p.name); setTimeout(() => document.getElementById(id)?.focus()); }}>{p.name ? '고치기' : '이름 붙이기'}</button><button className="wc-btn is-text" aria-label={`${word(p)} 묶음 빼기`} onClick={() => put(list.filter((x) => x.id !== p.id), `${josa(word(p), '을/를')} 뺐어요. 사진은 남아 있어요.`)}>빼기</button></span>}</li>)}</ul>}
        {naming && <form className="ai-box" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) { setSay('이름을 써 주세요.'); return; } put(list.map((x) => (x.id === naming ? { ...x, name: name.trim() } : x)), `${josa(name.trim(), '이라고/라고')} 붙였어요.`); setNaming(''); }}><div className="ai-field"><label htmlFor={id}>이 사람 이름</label><input id={id} className="wc-input" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} /></div><div className="wc-row"><button className="wc-btn is-filled">붙이기</button><button type="button" className="wc-btn is-text" onClick={() => { setNaming(''); focus(); }}>그만두기</button></div></form>}
        {!scan && !thumb && ask && asked && who && who !== asked && <div className="ai-box" role="group" aria-label="같은 사람인가요?"><h4>같은 사람인가요?</h4><div className="wc-row"><span className="tr-round"><Pic scene={who.scene} /></span><span className="tr-round"><Pic scene={asked.scene} /></span><p className="ai-grow">{josa(word(who), '과/와')} {word(asked)}, {asked.n}장</p></div><div className="tr-two"><button className="wc-btn is-outline" onClick={() => put(list.filter((x) => x !== asked).map((x) => (x === who ? { ...x, n: x.n + asked.n } : x)), `${asked.n}장을 ${word(who)}에게 합쳤어요.`, false)}>같은 사람이에요</button><button className="wc-btn is-outline" onClick={() => put(list, '다른 사람으로 두었어요.', false)}>아니에요</button></div></div>}
        {!thumb && <button className="wc-btn is-danger-line tw-start" onClick={() => setOff(true)}>모두 지우고 끄기</button>}
        {off && <Ask title="사람 앨범을 끌까요?" danger yes="지우고 끄기" no="그대로 두기" onNo={() => setOff(false)} onYes={() => { setOff(false); setOn(false); setList(PEOPLE.map((p) => ({ ...p, name: '' }))); setAsk(true); setUndo(null); setSay('껐어요. 묶음을 지웠고 사진은 남아 있어요.'); focus(); }}><p>모은 묶음과 붙인 이름이 지워지고 되돌릴 수 없어요. 사진은 그대로 남아요.</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 보는 앨범 ── */

type Shared = { id: string; who: string; scene: Scene; mark?: number; what: string; bad?: boolean };
const SHARED: Shared[] = [{ id: 's1', who: '바다', scene: 'sea', what: '노을 지는 바다' }, { id: 's2', who: '나', scene: 'street', what: '간판 앞에 선 사람' }, { id: 's3', who: '구름', scene: 'kids', what: '나란히 선 세 사람' }];

/** 누가 볼 수 있는지를 맨 위에 쓴다. 남의 사진은 뺄 수 없다. */
export function SharedAlbum({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [link, setLink] = useState(true);
  const [list, setList] = useState(SHARED);
  const [ask, setAsk] = useState<'' | 'link' | 'leave'>('');
  const [undo, setUndo] = useState<Shared[] | null>(null);
  const [left, setLeft] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const up = useSend(demo);
  const mine = list.filter((s) => s.who === '나').length;
  const focus = () => setTimeout(() => title.current?.focus());
  const add = () => up.go(() => { setList((l) => [...l.filter((s) => s.id !== 'new'), { id: `n${Date.now()}`, who: '나', scene: 'dog', what: '풀밭의 강아지' }]); setSay('1장을 올렸어요. (예시)'); });
  if (left && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>앨범에서 나왔어요</h3><p className="wc-muted">내 사진 {mine}장도 앨범에서 뺐어요. 내 사진첩에는 그대로 있어요.</p></div><button className="wc-btn is-outline tw-start" onClick={() => { setLeft(false); focus(); }}>다시 들어가기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, loading: <Loading what="앨범" shape="tiles" title="바다 여행" />, empty: <Message heading="바다 여행" icon="photo_library" title="아직 사진이 없어요" text="먼저 올리면 4명이 함께 봐요." action="사진 올리기" onAction={demo.back} />, offline: null, error: <LoadError what="앨범을" heading="바다 여행" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>바다 여행</h3><p><Icon name="group" size={18} /> {link ? '4명과 링크를 아는 사람은 누구나 봐요' : '초대한 4명만 봐요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 사진만 보여요. 링크와 올리기는 이어지면 바꿀 수 있어요." />}
        {!thumb && <div className="ai-box"><dl className="tr-kv"><div><dt>보고 올려요</dt><dd>나(만든 사람), 바다, 구름</dd></div><div><dt>보기만 해요</dt><dd>별이</dd></div></dl><div className="tr-link"><p>{link ? <Mark state="warn" icon="link">링크 켜짐</Mark> : <Mark state="ok" icon="link_off">링크 꺼짐</Mark>}</p><span className="wc-row">{link && <button className="wc-btn is-text" onClick={async () => setSay(await copyText('https://album.example/sea') ? '링크를 복사했어요.' : '복사하지 못했어요.')}>링크 복사</button>}<button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { if (link) setAsk('link'); else { setLink(true); setSay('새 링크를 켰어요. 앞의 링크로는 볼 수 없어요.'); } }}>{link ? '링크 끄기' : '링크 켜기'}</button></span></div></div>}
        {undo && !thumb && <div className="ai-undo" role="status"><span>내 사진 1장을 앨범에서 뺐어요.</span><button className="wc-btn is-text" onClick={() => { setList(undo); setUndo(null); setSay('되돌렸어요.'); focus(); }}>되돌리기</button></div>}
        <ul className="tr-grid" data-names="">{list.map((s) => <li key={s.id}><figure><Pic scene={s.scene} mark={s.mark} /><figcaption>{s.who}<span className="wc-visually-hidden"> 올림, {s.what}</span></figcaption></figure>{!thumb && s.who === '나' && <button className="wc-btn is-text" disabled={demo.is('offline')} aria-label={`내 사진 ${s.what} 빼기`} onClick={() => { setUndo(list); setList(list.filter((x) => x !== s)); setSay(''); focus(); }}>빼기</button>}</li>)}</ul>
        {up.failed && <Notice title="1장을 올리지 못했어요" text="강아지 사진이에요. 나머지는 그대로 있어요." action="다시 올리기" onAction={add} />}
        {!thumb && <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={up.busy || undefined} onClick={add}><Icon name="add_photo_alternate" size={18} />{up.busy ? '1장 올리는 중' : '사진 올리기'}</button><button className="wc-btn is-text" disabled={demo.is('offline')} onClick={() => setAsk('leave')}>앨범에서 나가기</button></div>}
        {ask === 'link' && <Ask title="링크를 끌까요?" yes="링크 끄기" no="그대로 두기" onNo={() => setAsk('')} onYes={() => { setAsk(''); setLink(false); setSay('껐어요. 초대한 4명만 봐요.'); }}><p>링크로 보던 사람은 더 못 봐요. 이미 저장한 사진은 지울 수 없어요.</p></Ask>}
        {ask === 'leave' && <Ask title="앨범에서 나갈까요?" yes="나가기" no="남아 있기" onNo={() => setAsk('')} onYes={() => { setAsk(''); setLeft(true); focus(); }}><p>내가 올린 {mine}장도 앨범에서 빠져요. 내 사진첩에는 남아요. 앨범은 바다가 맡아요.</p></Ask>}
        <Say thumb={thumb}>{up.busy ? '올리는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 사진 고치기 ── */

const ZERO = { light: 0, contrast: 0, warm: 0 };
const RATIO = { free: ['원래대로', '4 / 3'], one: ['정사각형', '1 / 1'], tall: ['세로 3:4', '3 / 4'], wide: ['가로 16:9', '16 / 9'] } as const;

/** 움직이는 대로 바뀌고 수도 함께 쓴다. 원본은 늘 남는다. */
export function PhotoAdjust({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [v, setV] = useState(thumb ? { light: 12, contrast: 8, warm: 10 } : ZERO);
  const [ratio, setRatio] = useState<keyof typeof RATIO>('free');
  const [turn, setTurn] = useState(0);
  const [before, setBefore] = useState(false);
  const [saved, setSaved] = useState('');
  const [asking, setAsking] = useState(false);
  const [say, setSay] = useState('');
  const save = useSend(demo);
  const id = useId();
  const now = JSON.stringify([v, ratio, turn]);
  const zero = JSON.stringify([ZERO, 'free', 0]);
  const dirty = now !== (saved || zero);
  const back = () => { setV(ZERO); setRatio('free'); setTurn(0); setBefore(false); };
  const s = before ? ZERO : v;
  const RANGES = [['light', '밝기'], ['contrast', '대비'], ['warm', '따뜻함']] as const;
  const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }}>
      <div className="wc ai">
        <AiHead title={before ? '고치기 전' : now === zero ? '사진 고치기' : '고친 사진'} sub="원본은 늘 남아 있어요" />
        <div className="tr-stage"><div className="tr-frame" style={{ aspectRatio: before ? '4 / 3' : RATIO[ratio][1] }} role="img" aria-label={`노을 지는 바다${before ? ', 고치기 전' : ''}`}><div style={{ filter: `brightness(${1 + s.light / 100}) contrast(${1 + s.contrast / 100}) sepia(${Math.max(0, s.warm) / 100}) hue-rotate(${s.warm < 0 ? -s.warm / 3 : 0}deg)`, transform: before ? undefined : `rotate(${turn}deg)${turn % 180 ? ' scale(1.34)' : ''}` }}><Pic scene="sea" /></div></div></div>
        <div className="tr-sliders">{RANGES.slice(0, thumb ? 2 : undefined).map(([k, n]) => <div key={k}><label htmlFor={`${id}${k}`}>{n}</label><output htmlFor={`${id}${k}`}>{sign(v[k])}</output><input id={`${id}${k}`} type="range" className="wc-range" style={{ '--fill': `${v[k] + 50}%` } as CSSProperties} min={-50} max={50} tabIndex={thumb ? -1 : 0} value={v[k]} aria-valuetext={sign(v[k])} onChange={(e) => { setV({ ...v, [k]: Number(e.target.value) }); setBefore(false); save.reset(); }} /></div>)}</div>
        {!thumb && <><fieldset className="fa-set"><legend>자르기</legend><div className="ai-ways">{(Object.keys(RATIO) as (keyof typeof RATIO)[]).map((k) => <button key={k} className="ai-chip" aria-pressed={k === ratio} onClick={() => { setRatio(k); setBefore(false); }}>{RATIO[k][0]}</button>)}</div></fieldset>
          <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { const t = (turn + 90) % 360; setTurn(t); setBefore(false); setSay(t ? `오른쪽으로 ${t}도 돌렸어요.` : '바로 세웠어요.'); }}><Icon name="rotate_right" size={18} />돌리기</button><button className="wc-btn is-outline" aria-pressed={before} disabled={now === zero} onClick={() => setBefore(!before)}>앞의 사진 보기</button><button className="wc-btn is-text" disabled={now === zero} onClick={() => { back(); setSay('원본으로 돌아왔어요.'); }}>원본으로</button></div>
          {save.failed && <Notice title="저장하지 못했어요" text="고친 것은 그대로 있어요. 자리가 모자란지 살펴보세요." />}
          <div className="wc-row"><button className="wc-btn is-filled" disabled={!dirty} aria-disabled={save.busy || undefined} onClick={() => save.go(() => { setSaved(now); setSay('고친 사진을 따로 저장했어요. 원본도 남아 있어요. (예시)'); })}>{save.busy ? '저장하는 중' : dirty ? '저장' : saved ? '저장했어요' : '저장'}</button><button className="wc-btn is-text" onClick={() => { if (dirty) setAsking(true); else setSay('사진첩으로 돌아가요. (예시)'); }}>나가기</button></div></>}
        {asking && <Ask title="저장하지 않고 나갈까요?" danger yes="버리고 나가기" no="계속 고치기" onNo={() => setAsking(false)} onYes={() => { setAsking(false); if (saved) { const [a, b, c] = JSON.parse(saved); setV(a); setRatio(b); setTurn(c); } else back(); setSay('고친 것을 버렸어요. (예시)'); }}><p>고친 것이 사라져요. 원본은 그대로예요.</p></Ask>}
        <Say thumb={thumb}>{save.busy ? '저장하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 사진 뽑기 ── */

const SIZES = [{ id: 's', name: '작게 10×15cm', cm: [10, 15], won: 300 }, { id: 'm', name: '보통 13×18cm', cm: [13, 18], won: 700 }, { id: 'l', name: '크게 20×25cm', cm: [20, 25], won: 3500 }];
const PRINTS = [{ id: 'a', scene: 'sea' as Scene, what: '노을 지는 바다', px: [4000, 3000] }, { id: 'b', scene: 'kids' as Scene, what: '나란히 선 세 사람', px: [1280, 960] }];
/** 1인치에 몇 점인지. 200이 안 되면 흐릴 수 있다고 본다. 앱이 바꾼다. */
const dpi = (px: number[], cm: number[]) => Math.floor(Math.min(Math.max(...px) / (Math.max(...cm) / 2.54), Math.min(...px) / (Math.min(...cm) / 2.54)));
const SHIP = 3000;

/** 크기를 고르면 선명할지 바로 쓰고, 흐리면 맞는 크기를 함께 쓴다. */
export function PhotoPrint({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [size, setSize] = useState<Record<string, string>>({ a: 's', b: 'l' });
  const [n, setN] = useState<Record<string, string>>({ a: '2', b: '1' });
  const [spot, setSpot] = useState<Record<string, number>>({ a: 50, b: 50 });
  const title = useRef<HTMLHeadingElement>(null);
  const order = useSend(demo, title);
  const id = useId();
  const of = (k: string) => SIZES.find((s) => s.id === size[k])!;
  const bad = (k: string) => !/^\d{1,2}$/.test(n[k]);
  const count = PRINTS.reduce((a, p) => a + (bad(p.id) ? 0 : Number(n[p.id])), 0);
  const sum = PRINTS.reduce((a, p) => a + (bad(p.id) ? 0 : Number(n[p.id]) * of(p.id).won), 0);
  const stop = PRINTS.some((p) => bad(p.id)) ? '장수를 0부터 99까지 숫자로 써 주세요' : !count ? '한 장 넘게 골라 주세요' : '';
  const set = (f: () => void) => { f(); order.reset(); };
  if (order.done && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>{count}장을 주문했어요</h3><p className="wc-muted">{won(sum + SHIP)} · 12월 29일쯤 와요 (예시)</p></div><button className="wc-btn is-outline tw-start" onClick={order.reset}>더 뽑기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, loading: <Loading what="사진" title="사진 뽑기" />, empty: <Message heading="사진 뽑기" icon="print" title="고른 사진이 없어요" text="사진첩에서 뽑을 사진을 골라 주세요." action="사진 고르기" onAction={demo.back} />, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>사진 뽑기</h3><p className="wc-muted">크기를 고르면 선명할지 알려 드려요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="고른 것은 남아 있어요. 주문은 이어지면 할 수 있어요." />}
        <ul className="tr-prints">{PRINTS.slice(0, thumb ? 1 : undefined).map((p) => { const s = of(p.id), d = dpi(p.px, s.cm), ok = d >= 200; const fit = [...SIZES].reverse().find((x) => dpi(p.px, x.cm) >= 200); const cut = Math.round((1 - (4 / 3) / (s.cm[1] / s.cm[0])) * 100), wide = cut < 0; return <li key={p.id}>
          <div className="tr-paper" style={{ aspectRatio: `${s.cm[1]} / ${s.cm[0]}` }}><div style={wide ? { width: `${(4 / 3) / (s.cm[1] / s.cm[0]) * 100}%`, left: `${-(1 / (s.cm[1] / s.cm[0]) * (4 / 3) - 1) * spot[p.id]}%` } : { height: `${100 / (1 - cut / 100)}%`, top: `${-(100 / (1 - cut / 100) - 100) * spot[p.id] / 100}%` }}><Pic scene={p.scene} /></div></div>
          <div className="ai-grow"><h4>{p.what}</h4>
            {!thumb && <div className="wc-row"><div className="ai-field"><label htmlFor={`${id}${p.id}s`}><span className="wc-visually-hidden">{p.what} </span>크기</label><select id={`${id}${p.id}s`} className="ws-select" value={size[p.id]} onChange={(e) => set(() => setSize({ ...size, [p.id]: e.target.value }))}>{SIZES.map((x) => <option key={x.id} value={x.id}>{x.name}, {won(x.won)}</option>)}</select></div><div className="ai-field"><label htmlFor={`${id}${p.id}n`}><span className="wc-visually-hidden">{p.what} </span>장수</label><input id={`${id}${p.id}n`} className="wc-input tr-count" inputMode="numeric" value={n[p.id]} maxLength={2} aria-invalid={bad(p.id) || undefined} onChange={(e) => set(() => setN({ ...n, [p.id]: e.target.value }))} /></div></div>}
            <p>{ok ? <Mark state="ok" icon="check">선명해요</Mark> : <Mark state="warn" icon="blur_on">흐릴 수 있어요</Mark>}</p>
            {!ok && fit && !thumb && <button className="wc-btn is-outline" aria-label={`${p.what}, ${fit.name} 크기로 바꾸기`} onClick={() => set(() => setSize({ ...size, [p.id]: fit.id }))}>{fit.name}까지 선명해요</button>}
            {!thumb && Math.abs(cut) > 1 && <><p className="wc-muted">{wide ? '왼쪽 오른쪽' : '위아래'}가 조금 잘려요. 보이는 곳을 옮길 수 있어요.</p><div className="ai-ways" role="group" aria-label={`${p.what} 보이는 곳`}>{([[0, wide ? '왼쪽' : '위'], [50, '가운데'], [100, wide ? '오른쪽' : '아래']] as const).map(([x, w]) => <button key={x} className="ai-chip" aria-pressed={spot[p.id] === x} onClick={() => setSpot({ ...spot, [p.id]: x })}>{w}</button>)}</div></>}</div></li>; })}</ul>
        {!thumb && <><dl className="tr-sum"><div><dt>사진 {count}장</dt><dd>{won(sum)}</dd></div><div><dt>보내는 값</dt><dd>{won(SHIP)}</dd></div><div data-total=""><dt>모두</dt><dd aria-live="polite">{won(sum + SHIP)}</dd></div></dl>
          {order.failed && <Notice title="주문하지 못했어요" text="돈은 나가지 않았어요. 고른 것은 그대로 있어요." />}
          {stop && <p className="cr-warn" id={`${id}w`}>{stop}</p>}
          <button className="wc-btn is-filled op-wide" disabled={!!stop || demo.is('offline')} aria-describedby={stop ? `${id}w` : undefined} aria-disabled={order.busy || undefined} onClick={() => order.go()}>{order.busy ? '주문하는 중' : `${won(sum + SHIP)} 주문하기`}</button></>}
        <Say thumb={thumb}>{order.busy ? '주문하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 보내기 전에 살피기 ── */

const FOUND = [{ id: 'sign', name: '가게 간판', where: '오른쪽 위', text: '한빛 분식 02-000-0000', box: [71, 30, 21, 14] }, { id: 'face', name: '얼굴 한 명', where: '가운데', text: '누구인지는 살피지 않아요', box: [41, 45, 18, 27] }];

/** 위치는 처음부터 빼 둔다. 못 찾았어도 안전하다고 하지 않는다. */
export function PhotoShareCheck({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [place, setPlace] = useState(false);
  const [hide, setHide] = useState<string[]>(thumb ? ['sign'] : []);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const none = demo.is('nothing'), scan = demo.is('scanning');
  const list = none || scan ? [] : FOUND;
  if (send.done && !thumb) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>모임 채팅방에 보냈어요</h3><p className="wc-muted">{place ? '찍은 곳도 함께 보냈어요' : '찍은 곳은 빼고 보냈어요'}. 원본은 그대로예요. (예시)</p></div><button className="wc-btn is-outline tw-start" onClick={send.reset}>다시 보기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ nothing: '찾은 것 없음', scanning: '살피는 중' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{scan ? '사진을 살피고 있어요' : none ? '찾은 것이 없어요. 직접 한 번 더 보세요' : `보내기 전에 볼 것 ${list.length}개`}</h3><p className="wc-muted">모임 채팅방 · 12명이 봐요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="살피고 가리는 것은 할 수 있어요. 보내기는 이어지면 해요." />}
        <div className="tr-look" role="img" aria-label={`간판 앞에 선 사람${hide.length && !none ? `, ${hide.length}곳을 가렸어요` : ''}`}><Pic scene="street" />{list.map((f, i) => <span key={f.id} data-hide={hide.includes(f.id) || undefined} style={{ left: `${f.box[0]}%`, top: `${f.box[1]}%`, width: `${f.box[2]}%`, height: `${f.box[3]}%` }}><b>{i + 1}</b></span>)}</div>
        {list.length > 0 && <ol className="ai-list op-stock" aria-label="찾은 것">{list.map((f, i) => { const h = hide.includes(f.id); return <li key={f.id}><span className="ai-grow"><b>{i + 1}. {f.name}</b><small>{f.where} · {f.text}</small></span>{h ? <Mark state="ok" icon="visibility_off">가렸어요</Mark> : <Mark state="warn" icon="visibility">보여요</Mark>}{!thumb && <button className="wc-btn is-outline" aria-pressed={h} aria-label={`${f.name} 가리기`} onClick={() => { setHide(h ? hide.filter((x) => x !== f.id) : [...hide, f.id]); setSay(h ? `${josa(f.name, '이/가')} 다시 보여요.` : `${josa(f.name, '을/를')} 가렸어요.`); }}>{h ? '보이기' : '가리기'}</button>}</li>; })}</ol>}
        {!thumb && <label className="tr-switch"><span className="ai-grow"><b>찍은 곳 넣기</b><small>{place ? '지도에서 어디인지 볼 수 있어요' : '빼고 보내요'}</small></span><input type="checkbox" role="switch" checked={place} onChange={() => setPlace(!place)} /></label>}
        {send.failed && <Notice title="보내지 못했어요" text="가린 것은 그대로 있어요." />}
        {!thumb && <><button className="wc-btn is-filled op-wide" disabled={scan || demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go()}>{scan ? '다 살피면 보낼 수 있어요' : send.busy ? '보내는 중' : hide.length && !none ? `${hide.length}곳 가리고 보내기` : '이대로 보내기'}</button><p className="wc-muted">이 기기 안에서만 살펴요. 놓친 것이 있을 수 있으니 직접 한 번 더 보세요.</p></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

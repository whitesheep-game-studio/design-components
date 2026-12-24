import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Say } from './Place';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';

/*
 * 스포츠·경기 8종.
 * 팀·선수·경기장·점수는 모두 지어낸 예시다. 돈을 걸거나 이길 확률을 보이지 않는다.
 * 자료는 props 로 바꿔 넣을 수 있고, 넣지 않으면 아래 예시가 보인다.
 */
type P = { thumb?: boolean };

/** 팀 이름과 색을 함께 쓴다. 색만으로 팀을 가르지 않게 첫 글자를 넣는다. */
const Badge = ({ name, hue }: { name: string; hue: number }) => <span className="wc-avatar" aria-hidden="true" style={{ ['--hue' as string]: hue }}>{name.slice(0, 1)}</span>;

/* ── 실시간 점수 ── */

export type Side = { name: string; hue: number };
export type Goal = { min: number; side: 'home' | 'away'; who: string; more?: string };
const GOALS: Goal[] = [{ min: 12, side: 'home', who: '최구름' }, { min: 38, side: 'away', who: '박노을' }, { min: 64, side: 'home', who: '김하늘', more: '도움 이바다' }];
const HOME: Side = { name: '별빛 FC', hue: 150 };
const AWAY: Side = { name: '파도 유나이티드', hue: 220 };

/** 점수가 바뀔 때만 알린다. 끊기면 마지막으로 받은 때를 점수 옆에 쓴다. */
export function LiveScore({ thumb = false, home = HOME, away = AWAY, goals = GOALS, minute = 71 }: P & { /** 넣은 순서대로. 점수는 여기에서 센다. */ goals?: Goal[]; home?: Side; away?: Side; minute?: number } = {}) {
  const demo = useDemoState();
  const [list, setList] = useState(goals);
  const h = list.filter((g) => g.side === 'home').length;
  const a = list.length - h;
  const [min, setMin] = useState(minute);
  const [bell, setBell] = useState('골만');
  const [end, setEnd] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const cut = demo.is('offline');
  useTick(!thumb && !end && demo.is('normal') && min < 90, 6000, () => setMin(min + 1));
  const goal = () => { setList([...list, { min, side: 'away', who: '정바위' }]); setSay(`${min}분, ${away.name} 골! ${home.name} ${h}, ${away.name} ${a + 1}`); };
  const lead = h === a ? '비기고 있어요' : `${josa(h > a ? home.name : away.name, '이/가')} ${Math.abs(h - a)}골 앞서요`;
  const over = h === a ? '비겼어요' : `${josa(h > a ? home.name : away.name, '이/가')} 이겼어요`;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="점수" shape="tiles" title="지금 경기" />, empty: <Message heading="지금 경기" icon="event" title="지금 하는 경기가 없어요" text="다음 경기는 12월 26일 토요일 오후 2시예요." action="일정 보기" onAction={demo.back} />, offline: null, error: <LoadError what="점수를" heading="지금 경기" retry={demo.back} /> }}>
      <div className="wc ai">
        <section className="ai-answer" aria-labelledby={`${id}t`}>
          <div className="tw-top"><h3 id={`${id}t`} className="ai-grow cr-name">별하늘 리그 17라운드</h3><Mark state={end || cut ? undefined : 'ok'} icon={end ? 'check' : cut ? 'cloud_off' : 'timer'}>{end ? '끝났어요' : cut ? `후반 ${min}분에 멈춤` : `후반 ${min}분`}</Mark></div>
          <dl className="ci-versus"><div data-win={h > a || undefined}><dt><Badge {...home} />{home.name}</dt><dd>{h}</dd></div><div data-win={a > h || undefined}><dt><Badge {...away} />{away.name}</dt><dd>{a}</dd></div></dl>
          <p className="ci-mid">{end ? over : lead}</p>
          {cut && <p className="ai-warn"><Icon name="cloud_off" size={18} />인터넷이 끊겨 오후 3시 26분의 점수예요. 지금은 달라졌을 수 있어요.</p>}
        </section>
        {list.length > 0 && <ul className="ai-list">{[...list].reverse().slice(0, thumb ? 2 : undefined).map((g, i) => <li key={list.length - i}><b className="cr-day">{g.min}분</b><span className="ai-grow"><b>{(g.side === 'home' ? home : away).name} 골</b><small>{g.who}{g.more && ` · ${g.more}`}</small></span></li>)}</ul>}
        {!thumb && <><fieldset className="tw-tags ai-ways"><legend>알림 받기</legend>{['골만', '골과 카드', '끝난 뒤에만', '받지 않기'].map((b) => <label key={b} className="ai-chip" data-on={bell === b || undefined}><input type="radio" name={id} checked={bell === b} onChange={() => setBell(b)} />{b}</label>)}</fieldset>
          <p className="wc-muted">방송보다 점수가 먼저 올 수 있어요. 방송을 보고 있으면 "끝난 뒤에만"을 골라 주세요.</p>
          <div className="wc-row">{!end && <button className="wc-btn is-text" disabled={cut} onClick={goal}>{away.name} 골이라고 치기 (예시)</button>}<button className="wc-btn is-text" onClick={() => { if (end) { setList(goals); setMin(minute); setSay(''); } else setSay(`경기가 끝났어요. ${over}.`); setEnd(!end); }}>{end ? '처음부터 보기' : '끝났다고 치기 (예시)'}</button></div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 경기 흐름 ── */

type Kind = 'goal' | 'card' | 'swap' | 'void';
export type MatchEvent = { id: string; min: string; half: 1 | 2; team: string; kind: Kind; who: string; more: string };
const KINDS: Record<Kind, [string, IconName]> = { goal: ['골', 'star'], card: ['경고', 'warning'], swap: ['선수 바꿈', 'swap_vert'], void: ['골 취소', 'cancel'] };
const EVENTS: MatchEvent[] = [
  { id: 'a', min: '12', half: 1, team: '별빛', kind: 'goal', who: '최구름', more: '왼발 · 1:0' },
  { id: 'b', min: '27', half: 1, team: '파도', kind: 'card', who: '정바위', more: '늦은 태클' },
  { id: 'c', min: '38', half: 1, team: '파도', kind: 'goal', who: '박노을', more: '머리 · 1:1' },
  { id: 'd', min: '45+2', half: 1, team: '파도', kind: 'void', who: '박노을', more: '영상을 다시 보고 취소했어요 · 오프사이드' },
  { id: 'e', min: '58', half: 2, team: '별빛', kind: 'swap', who: '이바다', more: '한별이 나오고 이바다가 들어갔어요' },
  { id: 'f', min: '64', half: 2, team: '별빛', kind: 'goal', who: '김하늘', more: '도움 이바다 · 2:1' },
];

/** 취소된 골도 지우지 않고 까닭과 함께 남긴다. 팀은 색과 이름으로 함께 쓴다. */
export function MatchTimeline({ thumb = false, events = EVENTS, score = '별빛 FC 2 : 1 파도 유나이티드 · 후반 71분' }: P & { /** 두 팀과 점수, 지금 때 */ score?: string; events?: MatchEvent[] } = {}) {
  const demo = useDemoState();
  const [show, setShow] = useState('모두');
  const [late, setLate] = useState(true);
  const pass = (e: MatchEvent) => show === '모두' || (show === '골' ? e.kind === 'goal' || e.kind === 'void' : show === '경고' ? e.kind === 'card' : e.kind === 'swap');
  const halves = (late ? [2, 1] : [1, 2]) as (1 | 2)[];
  const rows = (h: 1 | 2) => { const l = events.filter((e) => e.half === h && pass(e)); return late ? [...l].reverse() : l; };
  const n = events.filter(pass).length;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="경기 흐름" title="경기 흐름" />, empty: <Message heading="경기 흐름" icon="timeline" title="아직 아무 일도 없어요" text="경기는 오후 2시에 시작해요." />, error: <LoadError what="경기 흐름을" heading="경기 흐름" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="경기 흐름" sub={score}>{!thumb && <button className="ai-chip" onClick={() => setLate(!late)}><Icon name="swap_vert" size={18} />순서: {late ? '새것부터' : '처음부터'}</button>}</AiHead>
        {!thumb && <div className="ai-ways" role="group" aria-label="거르기">{['모두', '골', '경고', '선수 바꿈'].map((s) => <button key={s} className="ai-chip" aria-pressed={show === s} onClick={() => setShow(s)}>{s}</button>)}</div>}
        {!thumb && <span className="wc-visually-hidden" role="status">{late ? '새것부터' : '처음부터'} {n}가지</span>}
        {halves.slice(0, thumb ? 1 : 2).map((h) => <section key={h}><h4>{h === 1 ? '전반' : '후반'}</h4>{rows(h).length === 0 ? <p className="wc-muted cr-pad">{show === '모두' ? '아직 아무 일도 없어요.' : `${josa(show, '은/는')} 없었어요.`}</p> : <ol className="ci-events">{rows(h).map((e) => <li key={e.id} data-team={e.team} data-kind={e.kind}><time>{e.min}분</time><Icon name={KINDS[e.kind][1]} size={22} filled={e.kind === 'goal'} /><span className="ai-grow"><b>{e.kind === 'void' ? <del>{e.who} 골</del> : `${e.who} · ${KINDS[e.kind][0]}`}</b><small>{e.team} · {e.more}</small></span></li>)}</ol>}</section>)}
      </div>
    </States>
  );
}

/* ── 리그 순위 ── */

export type Team = { name: string; w: number; d: number; l: number; f: number; a: number; last: string };
const TEAMS: Team[] = [
  { name: '별빛 FC', w: 10, d: 4, l: 2, f: 31, a: 15, last: '이이비이이' },
  { name: '파도 유나이티드', w: 10, d: 4, l: 2, f: 28, a: 14, last: '이비이이짐' },
  { name: '달무리 SC', w: 8, d: 3, l: 5, f: 25, a: 17, last: '짐이이이비' },
  { name: '노을 시티', w: 5, d: 5, l: 6, f: 20, a: 19, last: '비비이짐이' },
  { name: '바람 FC', w: 2, d: 6, l: 8, f: 14, a: 22, last: '짐비비짐이' },
  { name: '모래 타운', w: 1, d: 2, l: 13, f: 9, a: 40, last: '짐짐비짐짐' },
];
const pts = (t: Team) => t.w * 3 + t.d;
const LAST: Record<string, string> = { 이: '이김', 비: '비김', 짐: '짐' };

/** 승점이 같으면 무엇으로 갈렸는지 쓴다. 자리의 뜻은 색과 글로 함께 쓴다. */
export function LeagueTable({ thumb = false, teams = TEAMS, mine = '달무리 SC', up = 2, down = 1 }: P & { teams?: Team[]; mine?: string; /** 다음 대회에 나가는 자리 수 */ up?: number; /** 아래 리그로 내려가는 자리 수 */ down?: number } = {}) {
  const demo = useDemoState();
  const [full, setFull] = useState(false);
  const id = useId();
  const list = [...teams].sort((x, y) => pts(y) - pts(x) || y.f - y.a - (x.f - x.a) || y.f - x.f);
  const at = list.findIndex((t) => t.name === mine);
  const me = list[at];
  const above = list[at - 1];
  /** 승점이 같은 두 팀이 무엇으로 갈렸는지. */
  const by = (x: Team, y: Team) => (x.f - x.a !== y.f - y.a ? '골 차이' : x.f !== y.f ? '넣은 골' : '');
  const tie = list.findIndex((t, i) => i > 0 && pts(t) === pts(list[i - 1]));
  const zone = (i: number) => (i < up ? 'up' : i >= list.length - down ? 'down' : undefined);
  const cut = (t: Team) => { const n = t.f - t.a; return n > 0 ? `+${n}` : String(n); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="순위" shape="table" title="별하늘 리그 순위" />, empty: <Message heading="별하늘 리그 순위" icon="leaderboard" title="아직 순위가 없어요" text="첫 경기가 끝나면 보여요. 첫 경기는 2월 27일이에요." />, offline: null, error: <LoadError what="순위를" heading="별하늘 리그 순위" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="별하늘 리그 순위" sub="16라운드까지 · 12월 20일 기준">{!thumb && <button className="ai-chip" aria-pressed={full} onClick={() => setFull(!full)}>자세히 보기</button>}</AiHead>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="12월 20일에 받은 순위예요." />}
        {me && !thumb && <section className="ai-box"><p><b>{mine} · {at + 1}위</b><small>{above ? (pts(above) > pts(me) ? `${above.name}보다 승점 ${pts(above) - pts(me)}점 적어요` : by(above, me) ? `${josa(above.name, '과/와')} 승점이 같고 ${by(above, me)}에서 뒤져요` : `${josa(above.name, '과/와')} 승점과 골이 모두 같아요`) : '맨 위에 있어요'}</small></p></section>}
        <div className="cr-scroll" role="region" aria-labelledby={`${id}c`} tabIndex={0}><table className="st-table ci-league"><caption id={`${id}c`} className="wc-visually-hidden">별하늘 리그 순위</caption><thead><tr><th scope="col">순위와 팀</th><th scope="col">경기</th>{full && <><th scope="col">이김</th><th scope="col">비김</th><th scope="col">짐</th></>}<th scope="col">골 차이</th><th scope="col">승점</th>{full && <th scope="col">최근 5경기</th>}</tr></thead>
          <tbody>{list.slice(0, thumb ? 4 : undefined).map((t, i) => <tr key={t.name} data-mine={t.name === mine || undefined} data-zone={zone(i)}><th scope="row"><div className="ci-team"><span className="ci-rank">{i + 1}</span><span>{t.name}{t.name === mine && <small>내 팀</small>}{zone(i) && <small>{zone(i) === 'up' ? '별바다 컵에 나가는 자리' : '아래 리그로 내려가는 자리'}</small>}</span></div></th><td>{t.w + t.d + t.l}</td>{full && <><td>{t.w}</td><td>{t.d}</td><td>{t.l}</td></>}<td>{cut(t)}</td><td><b>{pts(t)}</b></td>{full && <td><span className="ci-last">{[...t.last].map((r, n) => <i key={n} data-r={r}><span aria-hidden="true">{r}</span><span className="wc-visually-hidden">{LAST[r]} </span></i>)}</span></td>}</tr>)}</tbody></table></div>
        {!thumb && tie > 0 && <p className="wc-muted">{josa(list[tie - 1].name, '과/와')} {josa(list[tie].name, '은/는')} {by(list[tie - 1], list[tie]) ? `승점이 같아서 ${josa(by(list[tie - 1], list[tie]), '으로/로')} 갈렸어요.` : '승점과 골이 모두 같아요.'} 골 차이도 같으면 넣은 골이 많은 쪽이 위예요.</p>}
      </div>
    </States>
  );
}

/* ── 대진표 ── */

export type Tie = { id: string; when: string; where: string; a?: string; b?: string; sa?: number; sb?: number; /** 비겼을 때 승부차기 */ pa?: number; pb?: number };
const ROUNDS: { name: string; ties: Tie[] }[] = [
  { name: '8강', ties: [{ id: '1', when: '12월 12일', where: '별빛 경기장', a: '별빛 FC', b: '바람 FC', sa: 3, sb: 0 }, { id: '2', when: '12월 12일', where: '노을 경기장', a: '노을 시티', b: '달무리 SC', sa: 1, sb: 1, pa: 3, pb: 4 }, { id: '3', when: '12월 13일', where: '파도 경기장', a: '파도 유나이티드', b: '모래 타운', sa: 2, sb: 1 }, { id: '4', when: '12월 24일 오후 7시', where: '솔숲 경기장', a: '솔숲 FC', b: '은모래 SC' }] },
  { name: '4강', ties: [{ id: '5', when: '12월 27일 오후 2시', where: '별빛 경기장' }, { id: '6', when: '12월 27일 오후 5시', where: '파도 경기장' }] },
  { name: '결승', ties: [{ id: '7', when: '1월 3일 오후 2시', where: '하늘 큰 경기장' }] },
];
/** 비겼는데 승부차기 점수가 없거나 같으면 아직 정하지 않는다. */
const winner = (t: Tie) => {
  if (t.sa === undefined || t.sb === undefined) return '';
  const gap = t.sa - t.sb || (t.pa ?? 0) - (t.pb ?? 0);
  return (gap > 0 ? t.a : gap < 0 ? t.b : '') ?? '';
};

/** 아직 모르는 자리는 "8강 4경기 이긴 팀"이라고 쓴다. 한 팀의 길만 볼 수 있다. */
export function BracketView({ thumb = false, rounds = ROUNDS }: P & { rounds?: { name: string; ties: Tie[] }[] } = {}) {
  const demo = useDemoState();
  const [team, setTeam] = useState('');
  const id = useId();
  /** 앞 라운드에서 이긴 팀을 다음 자리에 채운다. 못 정했으면 빈 글. */
  const filled = rounds.reduce<{ name: string; ties: (Tie & { wa: string; wb: string })[] }[]>((out, r, n) => [...out, { name: r.name, ties: r.ties.map((t, i) => { const before = out[n - 1]; const l = before?.ties[i * 2]; const m = before?.ties[i * 2 + 1]; return { ...t, a: t.a ?? (l && winner(l) ? winner(l) : undefined), b: t.b ?? (m && winner(m) ? winner(m) : undefined), wa: before ? `${before.name} ${i * 2 + 1}경기 이긴 팀` : '', wb: before ? `${before.name} ${i * 2 + 2}경기 이긴 팀` : '' }; }) }], []);
  const names = rounds[0].ties.flatMap((t) => [t.a, t.b]).filter(Boolean) as string[];
  const lost = team && filled.some((r) => r.ties.some((t) => winner(t) && winner(t) !== team && (t.a === team || t.b === team)));
  const next = team && !lost ? filled.flatMap((r) => r.ties).find((t) => !winner(t) && (t.a === team || t.b === team)) : undefined;
  const line = (t: Tie, name: string | undefined, wait: string, s?: number, p?: number) => <div data-win={(!!name && winner(t) === name) || undefined} data-me={(!!name && name === team) || undefined}><span className="ai-grow">{name ?? <i>{wait}</i>}{!!name && winner(t) === name && <span className="wc-visually-hidden"> 이김</span>}</span>{s !== undefined && <b>{s}{p !== undefined && <small> ({p})</small>}</b>}</div>;
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="대진표" title="별바다 컵 대진표" />, empty: <Message heading="별바다 컵 대진표" icon="trophy" title="아직 대진이 정해지지 않았어요" text="12월 5일 오후 3시에 뽑아요." />, error: <LoadError what="대진표를" heading="별바다 컵 대진표" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="별바다 컵 대진표" sub="괄호 안은 승부차기 점수예요" />
        {!thumb && <div className="ai-field ci-short"><label htmlFor={id}>한 팀의 길만 보기</label><select id={id} className="ws-select" value={team} onChange={(e) => setTeam(e.target.value)}><option value="">모든 팀</option>{names.map((n) => <option key={n}>{n}</option>)}</select></div>}
        {!thumb && team && <p role="status">{lost ? `${josa(team, '은/는')} 떨어졌어요.` : next ? `${team}의 다음 경기는 ${next.when}, ${next.where}이에요.` : `${josa(team, '이/가')} 우승했어요.`}</p>}
        <div className="cr-scroll" role="region" aria-label="대진표" tabIndex={0}><div className="ci-bracket">{filled.slice(thumb ? -2 : 0).map((r) => <section key={r.name}><h4>{r.name}</h4><ol>{r.ties.map((t, i) => <li key={t.id} data-dim={(!!team && t.a !== team && t.b !== team) || undefined}><article aria-label={`${r.name} ${i + 1}경기`}>{r.ties.length > 1 && <small>{i + 1}경기</small>}{line(t, t.a, t.wa, t.sa, t.pa)}{line(t, t.b, t.wb, t.sb, t.pb)}<small>{winner(t) ? t.when : `${t.when} · ${t.where}`}</small></article></li>)}</ol></section>)}</div></div>
      </div>
    </States>
  );
}

/* ── 선수 자리 ── */

export type Player = { id: string; no: number; name: string; pos: string; out?: string };
const SQUAD: Player[] = [
  { id: 'p1', no: 1, name: '정바위', pos: '골키퍼' }, { id: 'p2', no: 4, name: '한별', pos: '수비' }, { id: 'p3', no: 5, name: '최구름', pos: '수비' }, { id: 'p4', no: 8, name: '이바다', pos: '가운데' }, { id: 'p5', no: 10, name: '김하늘', pos: '공격' },
  { id: 'p6', no: 21, name: '윤솔', pos: '골키퍼' }, { id: 'p7', no: 7, name: '박노을', pos: '공격' }, { id: 'p8', no: 14, name: '오시내', pos: '가운데', out: '발목을 다쳤어요 · 1월에 돌아와요' }, { id: 'p9', no: 16, name: '강여울', pos: '수비' },
];
const SLOTS = [{ pos: '골키퍼', x: 50, y: 88 }, { pos: '수비', x: 24, y: 64 }, { pos: '수비', x: 76, y: 64 }, { pos: '가운데', x: 50, y: 42 }, { pos: '공격', x: 50, y: 16 }];

/** 끌지 않고 두 번 눌러도 바뀐다. 다친 선수는 까닭과 함께 못 고르게 둔다. */
export function LineupBoard({ thumb = false, squad = SQUAD, onSave }: P & { /** 앞의 5명이 먼저 나간다. */ squad?: Player[]; onSave?: (ids: string[]) => void } = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState(() => squad.slice(0, SLOTS.length).map((p) => p.id));
  const [past, setPast] = useState<string[][]>([]);
  const [pick, setPick] = useState('');
  /** 마지막으로 저장한 자리. 지금 자리와 같을 때만 저장했다고 쓴다. */
  const [kept, setKept] = useState(on);
  const saved = on.every((x, i) => x === kept[i]);
  const [say, setSay] = useState('');
  const get = (x: string) => squad.find((p) => p.id === x)!;
  const bench = squad.filter((p) => !on.includes(p.id));
  const odd = on.map((x, i) => (get(x).pos === SLOTS[i].pos ? '' : `${josa(get(x).name, '은/는')} 원래 ${get(x).pos}인데 ${SLOTS[i].pos} 자리에 있어요.`)).filter(Boolean);
  const lock = demo.is('readonly');
  const save = () => { setKept(on); setSay('저장했어요. 선수들에게는 아직 알리지 않았어요.'); onSave?.(on); };
  const press = (x: string) => {
    if (!pick) { setPick(x); setSay(`${josa(get(x).name, '을/를')} 골랐어요. 바꿀 선수를 눌러 주세요.`); return; }
    if (pick === x) { setPick(''); setSay('고른 것을 풀었어요.'); return; }
    const i = on.indexOf(pick); const j = on.indexOf(x);
    if (i < 0 && j < 0) { setPick(x); setSay(`${josa(get(x).name, '을/를')} 골랐어요. 경기장에 있는 선수를 눌러 주세요.`); return; }
    setPast([...past, on]);
    setOn(on.map((y, n) => (n === i ? x : n === j ? pick : y)));
    setSay(i >= 0 && j >= 0 ? `${josa(get(pick).name, '과/와')} ${get(x).name}의 자리를 바꿨어요.` : `${josa(get(i < 0 ? pick : x).name, '이/가')} 들어가고 ${josa(get(i < 0 ? x : pick).name, '이/가')} 나왔어요.`);
    setPick('');
  };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="선수" shape="tiles" title="선수 자리" />, error: <LoadError what="선수를" heading="선수 자리" retry={demo.back} />, readonly: null, failed: null }}>
      <div className="wc ai">
        <AiHead title="선수 자리" sub="12월 26일 토요일 오후 2시 · 5명 경기">{!thumb && <Mark icon={saved ? 'check' : 'edit'} state={saved ? 'ok' : undefined}>{saved ? '저장했어요' : '저장 안 함'}</Mark>}</AiHead>
        {lock && <Notice kind="info" lock title="자리는 감독만 바꿀 수 있어요" text="보기만 할 수 있어요. 감독은 이바다예요." />}
        {demo.is('failed') && <Notice title="저장하지 못했어요" text="바꾼 자리는 이 기기에 남아 있어요." action="다시 저장" onAction={() => { demo.back(); save(); }} />}
        {!thumb && !lock && <p className="wc-muted">{pick ? `${josa(get(pick).name, '과/와')} 바꿀 선수를 누르세요` : '선수 둘을 차례로 누르면 자리가 바뀌어요'}</p>}
        <ul className="ci-pitch" aria-label="경기장">{on.map((x, i) => { const p = get(x); return <li key={SLOTS[i].x + SLOTS[i].y * 100} style={{ left: `${SLOTS[i].x}%`, top: `${SLOTS[i].y}%` }}><button aria-pressed={pick === x} disabled={lock} aria-label={`${SLOTS[i].pos} 자리, ${p.no}번 ${p.name}`} onClick={() => press(x)}><b>{p.no}</b><span>{p.name}</span></button></li>; })}</ul>
        {odd.length > 0 && <p className="ai-warn" role="status"><Icon name="info" size={18} /><span>{odd.join(' ')}</span></p>}
        {!thumb && <section><h4>기다리는 선수</h4><ul className="ci-bench">{bench.map((p) => <li key={p.id}><button className="ci-tile" aria-pressed={pick === p.id} disabled={!!p.out || lock} onClick={() => press(p.id)}><b className="ci-no">{p.no}</b><span className="ai-grow"><b>{p.name}</b><small>{p.out ?? p.pos}</small></span></button></li>)}</ul></section>}
        {!thumb && !lock && <div className="wc-row"><button className="wc-btn is-filled" disabled={saved} onClick={save}>저장</button><button className="wc-btn is-outline" disabled={!past.length} onClick={() => { setOn(past[past.length - 1]); setPast(past.slice(0, -1)); setPick(''); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button></div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 점수 적기 ── */

/** 21점, 2점 차, 30점까지. 이긴 쪽이 있으면 0 또는 1. */
const setWon = ([a, b]: number[], to: number, cap: number) => (Math.max(a, b) >= cap || (Math.max(a, b) >= to && Math.abs(a - b) >= 2) ? (a > b ? 0 : 1) : -1);

/** 버튼은 멀리서도 누를 만큼 크게 둔다. 잘못 누르면 한 점씩 되돌린다. */
export function ScoreKeeper({ thumb = false, names = ['하늘', '바다'], to = 21, cap = 30, best = 3, onFinish }: P & { names?: string[]; to?: number; cap?: number; best?: number; onFinish?: (sets: number[][]) => void } = {}) {
  const demo = useDemoState();
  const [log, setLog] = useState<number[]>(thumb ? [0, 1, 0, 0, 1] : []);
  const [sets, setSets] = useState<number[][]>(thumb ? [[21, 17]] : []);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const now = [log.filter((x) => x === 0).length, log.filter((x) => x === 1).length];
  const won = setWon(now, to, cap);
  const got = [0, 1].map((n) => sets.filter((s) => s[n] > s[1 - n]).length);
  const need = Math.ceil(best / 2);
  const over = got.findIndex((g) => g >= need);
  const serve = log.length ? log[log.length - 1] : sets.length ? (sets[sets.length - 1][0] > sets[sets.length - 1][1] ? 0 : 1) : 0;
  const point = now.some((n, i) => setWon(now.map((v, j) => v + (i === j ? 1 : 0)), to, cap) === i && won < 0);
  const add = (n: number) => { const next = [...log, n]; setLog(next); const s = [next.filter((x) => x === 0).length, next.filter((x) => x === 1).length]; setSay(`${names[0]} ${s[0]}, ${names[1]} ${s[1]}.${setWon(s, to, cap) < 0 ? ` ${names[n]} 서브` : ''}`); };
  const close = () => { const all = [...sets, now]; setSets(all); setLog([]); setSay(`${all.length}세트를 적었어요.`); if (Math.max(...[0, 1].map((n) => all.filter((s) => s[n] > s[1 - n]).length)) >= need) onFinish?.(all); setTimeout(() => title.current?.focus()); };
  const head = over >= 0 ? `${josa(names[over], '이/가')} 이겼어요` : won >= 0 ? `${josa(names[won], '이/가')} ${sets.length + 1}세트를 이겼어요` : `${sets.length + 1}세트`;
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">{to}점까지 · 2점 차 · {need}세트를 먼저 이기면 끝</p><h3 ref={title} tabIndex={-1}>{head}</h3></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="점수는 이 기기에 남아요. 함께 보는 사람에게는 이어지면 보여요." />}
        {over < 0 && <div className="ci-keep">{[0, 1].map((n) => <button key={n} disabled={won >= 0} aria-label={`${names[n]} 1점 더하기, 지금 ${now[n]}점, ${serve === n && won < 0 ? '서브할 차례, ' : ''}이긴 세트 ${got[n]}`} onClick={() => add(n)}><span>{names[n]}</span><b>{now[n]}</b><small>{serve === n && won < 0 ? '서브할 차례' : `세트 ${got[n]}`}</small></button>)}</div>}
        {over < 0 && won < 0 && point && <p className="ai-warn" role="status"><Icon name="flag" size={18} />한 점이면 이 세트가 끝나요</p>}
        {!thumb && <div className="wc-row">{over < 0 && won >= 0 && <button className="wc-btn is-filled" onClick={close}>{now[0]}:{josa(String(now[1]), '으로/로')} 적고 넘어가기</button>}{over < 0 && <button className="wc-btn is-outline" disabled={!log.length} onClick={() => { const n = log[log.length - 1]; setLog(log.slice(0, -1)); setSay(`${names[n]}의 마지막 1점을 되돌렸어요.`); }}><Icon name="undo" size={18} />1점 되돌리기</button>}{(sets.length > 0 || log.length > 0) && !ask && <button className="wc-btn is-text" onClick={() => setAsk(true)}>새 경기</button>}{over < 0 && won < 0 && <button className="wc-btn is-text" onClick={() => { setLog([...Array<number>(to - 1).fill(0), ...Array<number>(to - 2).fill(1)]); setSay(`${to - 1}대 ${josa(String(to - 2), '으로/로')} 맞췄어요.`); }}>막판이라고 치기 (예시)</button>}</div>}
        {ask && <div className="ai-box"><p><b>지금 점수를 지우고 새로 할까요?</b><small>적어 둔 세트도 함께 지워요.</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setLog([]); setSets([]); setAsk(false); setSay('새 경기를 시작해요.'); setTimeout(() => title.current?.focus()); }}>지우고 새로 하기</button><button className="wc-btn is-text" onClick={() => setAsk(false)}>그만두기</button></div></div>}
        {sets.length > 0 && <table className="st-table"><caption className="wc-visually-hidden">세트마다 점수</caption><thead><tr><th scope="col">세트</th><th scope="col">{names[0]}</th><th scope="col">{names[1]}</th></tr></thead><tbody>{sets.map((s, i) => <tr key={i}><th scope="row">{i + 1}세트</th><td>{s[0] > s[1] ? <b>{s[0]} 이김</b> : s[0]}</td><td>{s[1] > s[0] ? <b>{s[1]} 이김</b> : s[1]}</td></tr>)}</tbody></table>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 뛸 사람 모으기 ── */

export type PickupGame = { id: string; name: string; when: string; where: string; level: string; money: string; have: number; max: number; wait: number; need?: string };
const GAMES: PickupGame[] = [
  { id: 'a', name: '토요일 아침 풋살', when: '12월 26일 토요일 오전 9시~11시', where: '은하 풋살장 2번', level: '처음이어도 괜찮아요', money: '8,000원', have: 8, max: 10, wait: 0, need: '골키퍼 1명을 찾아요' },
  { id: 'b', name: '일요일 저녁 농구', when: '12월 27일 일요일 오후 6시~8시', where: '달빛 체육관', level: '한 해 넘게 해 본 사람', money: '5,000원', have: 10, max: 10, wait: 2 },
];

/** 남은 자리와 거둘 수 있는 마지막 때를 버튼 가까이에 쓴다. 꽉 차면 몇 번째로 기다리는지 쓴다. */
export function MatchJoin({ thumb = false, games = GAMES, onJoin }: P & { games?: PickupGame[]; onJoin?: (id: string, state: 'in' | 'wait' | 'out') => void } = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState<Record<string, 'in' | 'wait'>>({});
  const [ask, setAsk] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  /** 예시: 못 잡은 모임은 마지막 자리가 찬 모습으로 보인다. */
  const lost = demo.is('failed') ? games.find((g) => g.have < g.max && !mine[g.id]) : undefined;
  const shown = games.map((g) => (g === lost ? { ...g, have: g.max } : g));
  const join = (g: PickupGame) => { const s = g.have < g.max ? 'in' : 'wait'; setMine({ ...mine, [g.id]: s }); setSay(s === 'in' ? `자리를 잡았어요. ${g.when}에 만나요.` : `${g.wait + 1}번째로 기다려요. 자리가 나면 알리고, 30분 안에 답하면 돼요.`); onJoin?.(g.id, s); };
  const leave = (g: PickupGame) => { const rest = { ...mine }; delete rest[g.id]; setMine(rest); setAsk(''); setSay(`${josa(g.name, '을/를')} 거뒀어요.`); onJoin?.(g.id, 'out'); };
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="모임" title="함께 뛸 사람" />, empty: <Message heading="함께 뛸 사람" icon="group" title="이번 주에 여는 모임이 없어요" text="직접 열면 가까운 사람에게 보여요." action="모임 열기" onAction={demo.back} />, failed: null, error: <LoadError what="모임을" heading="함께 뛸 사람" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title="함께 뛸 사람" sub="은하동에서 5km 안 · 이번 주" />
        {demo.is('failed') && <Notice title={`${lost?.name ?? '모임'} 자리를 잡지 못했어요`} text="방금 마지막 자리가 찼어요. 기다리는 줄에는 설 수 있어요." action="목록 다시 보기" onAction={demo.back} />}
        <ul className="tw-cards">{shown.slice(0, thumb ? 1 : undefined).map((g) => { const s = mine[g.id]; const have = g.have + (s === 'in' ? 1 : 0); const left = Math.max(0, g.max - have); const wait = g.wait + (s === 'wait' ? 1 : 0); return <li key={g.id}><article className="ai-answer" aria-labelledby={`${id}${g.id}`}>
          <div className="tw-top"><div className="ai-grow"><h4 id={`${id}${g.id}`} className="cr-name">{g.name}</h4><small>{g.when}</small></div>{s && <Mark state={s === 'in' ? 'ok' : 'warn'} icon={s === 'in' ? 'check' : 'hourglass_empty'}>{s === 'in' ? '가요' : `${wait}번째로 기다려요`}</Mark>}</div>
          <dl className="ai-facts"><dt>곳</dt><dd>{g.where}</dd><dt>실력</dt><dd>{g.level}</dd><dt>돈</dt><dd>{g.money} · 그날 가서 내요</dd></dl>
          <div><p><b>{left ? `${left}자리 남았어요` : '꽉 찼어요'}</b><small>{g.max}명 가운데 {have}명{wait > 0 && ` · ${wait}명이 기다려요`}{g.need && ` · ${g.need}`}</small></p><span className="ai-meter ci-meter" aria-hidden="true"><i style={{ width: `${(have / g.max) * 100}%` }} /></span></div>
          {!thumb && (!s ? <button className={`wc-btn tw-start ${left ? 'is-filled' : 'is-outline'}`} aria-label={`${g.name} ${left ? '같이 하기' : '기다리는 줄에 서기'}`} onClick={() => join(g)}>{left ? '같이 하기' : '기다리는 줄에 서기'}</button> : ask === g.id ? <div className="ai-box"><p><b>{s === 'in' ? '못 가게 됐나요?' : '그만 기다릴까요?'}</b><small>{s === 'in' ? '지금 거두면 기다리는 사람에게 자리가 가요.' : '다시 서면 맨 뒤로 가요.'}</small></p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => leave(g)}>거두기</button><button className="wc-btn is-text" onClick={() => setAsk('')}>그대로 두기</button></div></div> : <button className="wc-btn is-text tw-start" aria-label={`${g.name} 거두기`} onClick={() => setAsk(g.id)}>거두기</button>)}
          {!thumb && <p className="wc-muted">하루 전까지 거둘 수 있어요. 비가 오면 3시간 전에 알려요.</p>}
        </article></li>; })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 경기 일정 ── */

export type Fixture = { id: string; day: string; time: string; home: string; away: string; where: string; tv?: string; score?: string; note?: string };
const FIXTURES: Fixture[] = [
  { id: 'a', day: '12월 20일 일요일', time: '오후 2시', home: '달무리 SC', away: '바람 FC', where: '달무리 경기장', score: '3 : 1' },
  { id: 'b', day: '12월 26일 토요일', time: '오후 2시', home: '노을 시티', away: '달무리 SC', where: '노을 경기장', tv: '별방송' },
  { id: 'c', day: '12월 29일 화요일', time: '정해지지 않음', home: '달무리 SC', away: '모래 타운', where: '달무리 경기장', note: '눈이 많이 와서 미뤘어요. 새 날은 12월 30일까지 알려요' },
  { id: 'd', day: '1월 2일 토요일', time: '오후 5시', home: '달무리 SC', away: '별빛 FC', where: '달무리 경기장', tv: '별방송' },
];

/** 결과는 가려 두고 보겠다고 할 때만 보인다. 미룬 경기는 지우지 않고 까닭을 쓴다. */
export function FixtureList({ thumb = false, team = '달무리 SC', fixtures = FIXTURES }: P & { team?: string; fixtures?: Fixture[] } = {}) {
  const demo = useDemoState();
  const [hide, setHide] = useState(true);
  const [seen, setSeen] = useState<string[]>([]);
  const [only, setOnly] = useState(false);
  const [bell, setBell] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const next = fixtures.find((f) => !f.score && !f.note)?.id;
  const list = fixtures.filter((f) => !only || f.home === team).slice(0, thumb ? 2 : undefined);
  return (
    <States demo={demo} thumb={thumb} show={{ loading: <Loading what="일정" title={`${team} 일정`} />, empty: <Message heading={`${team} 일정`} icon="event_busy" title="남은 경기가 없어요" text="새 시즌 일정은 2월 초에 나와요." />, offline: null, error: <LoadError what="일정을" heading={`${team} 일정`} retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`${team} 일정`} sub="때는 모두 한국 시각이에요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오늘 오전 9시에 받은 일정이에요. 가기 전에 다시 확인해 주세요." />}
        {!thumb && <div className="ai-ways"><button className="ai-chip" aria-pressed={hide} onClick={() => { setHide(!hide); setSeen([]); setSay(hide ? '결과를 보여요.' : '결과를 가렸어요.'); }}><Icon name={hide ? 'visibility_off' : 'visibility'} size={18} />결과 가리기</button><button className="ai-chip" aria-pressed={only} onClick={() => setOnly(!only)}>{only && <Icon name="check" size={18} />}우리 경기장만</button></div>}
        <ol className="ci-days">{list.map((f) => { const shut = !!f.score && hide && !seen.includes(f.id); const home = f.home === team; return <li key={f.id} data-next={f.id === next || undefined}>
          <p className="wc-muted">{f.id === next && <b>다음 경기 · </b>}{f.day} · {f.time}</p>
          <div className="tw-top"><div className="ai-grow"><h4 className="cr-name">{home ? `우리 경기장에서 ${josa(f.away, '과/와')}` : `${f.home} 경기장에서`}</h4><small>{f.home} 대 {f.away} · {f.where}{f.tv && ` · ${josa(f.tv, '이/가')} 보여 줘요`}</small></div>{f.score && !shut && <b className="cr-big">{f.score}</b>}{f.note && <Mark state="warn" icon="event_busy">미뤘어요</Mark>}</div>
          {f.note && <p>{f.note}</p>}
          {!thumb && shut && <button className="wc-btn is-outline tw-start" aria-label={`${f.day} 결과 보기`} onClick={() => { setSeen([...seen, f.id]); setSay(`${f.home} 대 ${f.away}, ${f.score}`); }}>결과 보기</button>}
          {thumb && shut && <p className="wc-muted">결과를 가렸어요</p>}
          {!thumb && !f.score && !f.note && <div className="wc-row"><button className="wc-btn is-outline" aria-label={`${f.day} 경기 ${bell.includes(f.id) ? '한 시간 전에 알려요, 끄기' : '알림 받기'}`} onClick={() => { const on = bell.includes(f.id); setBell(on ? bell.filter((x) => x !== f.id) : [...bell, f.id]); setSay(on ? '알림을 껐어요.' : '시작하기 한 시간 전에 알려요.'); }}><Icon name={bell.includes(f.id) ? 'check' : 'notifications'} size={18} />{bell.includes(f.id) ? '한 시간 전에 알려요' : '알림 받기'}</button><button className="wc-btn is-text" aria-label={`${f.day} 경기 달력에 넣기`} onClick={() => setSay(`${f.day} ${f.time} 경기를 달력에 넣었어요. (예시)`)}><Icon name="calendar_add_on" size={18} />달력에 넣기</button></div>}
        </li>; })}</ol>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

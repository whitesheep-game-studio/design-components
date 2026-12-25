import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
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
import './outing.css';

/*
 * WSDS 1.25.0 세탁 8종.
 * 가게, 옷, 값은 지어낸 예시다. 기계를 돌리거나 문을 열지 않는다. 묶는 까닭과 지우는 법, 물어 줄 비율은 앱이 넘긴다고 본다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const mins = (n: number) => (n < 60 ? `${n}분` : `${Math.floor(n / 60)}시간${n % 60 ? ` ${n % 60}분` : ''}`);
/** 오늘 0시부터 센 분을 시각으로 쓴다. */
const at = (m: number) => { const h = Math.floor(m / 60) % 24, r = m % 60; return `${m >= 1440 ? '내일 ' : ''}${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${r ? ` ${r}분` : ''}`; };

/* ── 빨래 나누기 ── */

type Wash = { id: string; name: string; to: string; note?: string };
const PILES: [string, string, string][] = [['light', '밝은 옷', '물이 들지 않게 밝은 것끼리 빨아요'], ['dark', '진한 옷', '물이 빠져도 괜찮은 것끼리 빨아요'], ['soft', '약한 옷', '찬물로 살살 빨아요. 그물망에 넣어요'], ['alone', '따로 빨 것', '처음 빠는 진한 옷은 물이 많이 빠져요'], ['ask', '표시를 볼 것', '표시를 모르면 나누지 않았어요']];
const CLOTHES: Wash[] = [{ id: 'a', name: '흰 셔츠', to: 'light' }, { id: 'b', name: '베이지 바지', to: 'light' }, { id: 'c', name: '검은 양말', to: 'dark' }, { id: 'd', name: '남색 티셔츠', to: 'dark' }, { id: 'e', name: '털실 조끼', to: 'soft' }, { id: 'f', name: '새 청바지', to: 'alone' }, { id: 'g', name: '무늬 치마', to: 'ask', note: '표시가 지워져 있어요' }];

/** 묶은 까닭을 쓴다. 옮기면 걱정되는 것을 쓰되 막지 않는다. 표시를 모르는 옷은 짐작하지 않는다. */
export function LaundrySorter({ thumb = false, clothes = CLOTHES }: P & { clothes?: Wash[] } = {}) {
  const [list, setList] = useState(clothes);
  const [pocket, setPocket] = useState(false);
  const [go, setGo] = useState('');
  const demo = useDemoState((s) => { setList(s === 'clash' ? clothes.map((c) => (c.id === 'f' ? { ...c, to: 'light' } : c)) : clothes); setPocket(false); setGo(''); setSay(''); setBad(false); });
  const [say, setSay] = useState('');
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const piles = PILES.map(([k, n, why]) => ({ k, n, why, items: list.filter((c) => c.to === k) })).filter((p) => p.items.length), full = demo.is('full');
  const name = (k: string) => PILES.find((p) => p[0] === k)![1];
  return (
    <States demo={demo} thumb={thumb} more={{ clash: '물이 들 수 있음', full: '너무 많음' }} show={{ empty: <Message heading="빨래 나누기" icon="local_laundry_service" title="나눌 빨래가 없어요" text="옷을 넣으면 함께 빨 것끼리 묶어 드려요." /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{go ? `${josa(name(go), '을/를')} 넣어 주세요` : `빨래 ${list.length}벌, ${piles.length}묶음`}</h3><p className="wc-muted">{go ? '문을 닫고 코스를 고르면 돼요' : '묶음은 바꿀 수 있어요'}</p></div>
        {piles.slice(0, thumb ? 2 : undefined).map((p) => { const jean = p.k !== 'alone' && p.items.some((c) => c.id === 'f'); return <section key={p.k} className="ou-pile" aria-labelledby={`${id}${p.k}`}><h4 id={`${id}${p.k}`}>{p.n} {p.items.length}벌</h4><p className="wc-muted">{p.why}</p>{jean && p.k === 'light' && <Notice title="새 청바지에서 물이 빠질 수 있어요" text="흰 셔츠와 바지가 파래질 수 있어요. 함께 빨아도 되지만 권하지 않아요." />}{full && p.k === 'light' && <Notice kind="info" title="한 번에 돌리기에는 많아요" text="통의 3분의 2까지만 채워야 잘 빨려요. 두 번에 나눠 주세요." />}
          <ul className="ai-list">{p.items.map((c) => <li key={c.id}><span className="ai-grow"><b>{c.name}</b>{c.note && c.to === 'ask' && <small>{c.note}</small>}</span>{!thumb && <select className="ws-select ou-move" aria-label={`${c.name} 묶음`} value={c.to} onChange={(e) => { const to = e.target.value; setList(list.map((x) => (x.id === c.id ? { ...x, to } : x))); setSay(`${josa(c.name, '을/를')} ${name(to)} 묶음으로 옮겼어요.`); setGo(''); }}>{PILES.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>}</li>)}</ul>
          {!thumb && p.k !== 'ask' && <button className="wc-btn is-outline tw-start" aria-label={`${p.n} 묶음 빨기`} onClick={() => { if (!pocket) { setBad(true); box.current?.focus(); return; } setGo(p.k); see(title); }}>이 묶음 빨기</button>}</section>; })}
        {!thumb && <div><label className="tr-switch"><input ref={box} type="checkbox" checked={pocket} aria-describedby={bad ? `${id}b` : undefined} onChange={(e) => { setPocket(e.target.checked); setBad(false); }} /><span className="ai-grow">주머니를 비우고 지퍼를 잠갔어요</span></label>{bad && <small id={`${id}b`} className="cr-warn">휴지 한 장이 옷을 다 버릴 수 있어요. 주머니를 먼저 봐 주세요</small>}</div>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 얼룩 지우기 ── */

export type StainWay = { never: string; steps: string[]; left: string };
const WAYS: Record<string, StainWay> = {
  커피: { never: '문지르지 마세요. 번지면서 더 깊이 들어가요', steps: ['마른 천으로 눌러 빨아들여요', '찬물을 뒤쪽에서 흘려요', '주방 세제 한 방울을 물에 풀어 톡톡 두드려요', '찬물로 헹궈요'], left: '하루가 지나 갈색이 남았으면 세탁소에 “커피”라고 말하고 맡기세요' },
  피: { never: '뜨거운 물을 쓰지 마세요. 굳어서 안 빠져요', steps: ['찬물에 30분 담가요', '비누를 묻혀 살살 비벼요', '찬물로 헹궈요'], left: '남아 있으면 말리지 말고 한 번 더 하세요. 마르면 더 안 빠져요' },
  기름: { never: '물부터 묻히지 마세요. 기름이 퍼져요', steps: ['휴지로 눌러 기름을 빨아들여요', '마른 채로 주방 세제를 발라 10분 둬요', '미지근한 물로 헹궈요'], left: '말린 뒤에도 어둡게 보이면 다림질하지 말고 세탁소에 맡기세요' },
  볼펜: { never: '물에 바로 담그지 마세요. 잉크가 번져요', steps: ['뒤에 버릴 천을 받쳐요', '소독용 알코올을 면봉에 묻혀 바깥에서 안으로 찍어요', '천을 옮겨 가며 되풀이해요'], left: '볼펜마다 달라요. 옅어지지 않으면 멈추고 세탁소에 맡기세요' },
};
const FABRIC: [string, string][] = [['면', ''], ['합성 섬유', ''], ['털실·비단', '집에서 지우다 상하기 쉬워요. 눌러서 빨아들이기까지만 하고 세탁소에 맡기세요'], ['모르겠어요', '표시를 먼저 봐 주세요. 물세탁이 안 되는 옷은 눌러서 빨아들이기까지만 하세요']];

/** 하지 말 것을 맨 먼저 쓴다. 묻은 것과 옷감을 다 골라야 답한다. 지워진다고 약속하지 않는다. */
export function StainGuide({ thumb = false, ways = WAYS }: P & { ways?: Record<string, StainWay> } = {}) {
  const [what, setWhat] = useState(thumb ? '커피' : '');
  const [cloth, setCloth] = useState(thumb ? '면' : '');
  const [old, setOld] = useState(false);
  const [left, setLeft] = useState(false);
  const demo = useDemoState((s) => { const on = ['old', 'soft', 'left', 'offline', 'fresh'].includes(s); setWhat(s === 'unknown' ? '모르겠어요' : on ? '커피' : ''); setCloth(s === 'soft' ? '털실·비단' : on ? '면' : ''); setOld(s === 'old'); setLeft(s === 'left'); });
  const w = ways[what], f = FABRIC.find((x) => x[0] === cloth), head = useRef<HTMLHeadingElement>(null);
  const ready = w && f;
  return (
    <States demo={demo} thumb={thumb} more={{ fresh: '방금 묻음', old: '오래됨', soft: '약한 옷감', unknown: '모르는 얼룩', left: '안 지워짐' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={head} tabIndex={-1}>{ready ? `${cloth}에 묻은 ${what}` : '무엇이 묻었나요?'}</h3><p className="wc-muted">{ready ? '안 보이는 안쪽에 먼저 조금 해 보세요' : '묻은 것과 옷감을 고르면 차례를 알려 드려요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 네 가지는 볼 수 있어요." />}
        {!thumb && <><fieldset className="fa-set"><legend>묻은 것</legend><div className="ai-ways">{[...Object.keys(ways), '모르겠어요'].map((x) => <button key={x} className="ai-chip" aria-pressed={what === x} onClick={() => { setWhat(x); setLeft(false); }}>{x}</button>)}</div></fieldset>
          <fieldset className="fa-set"><legend>옷감</legend><div className="ai-ways">{FABRIC.map(([x]) => <button key={x} className="ai-chip" aria-pressed={cloth === x} onClick={() => { setCloth(x); setLeft(false); }}>{x}</button>)}</div></fieldset></>}
        {what === '모르겠어요' && <p role="status">무엇인지 모르면 마른 천으로 눌러 빨아들이기까지만 하세요. 세탁소에 언제 묻었는지 함께 말하면 도움이 돼요.</p>}
        {ready && <div role="status" className="ou-way"><p className="ou-never"><Icon name="block" size={24} /><span><b>{w.never}</b></span></p>
          {f[1] ? <p>{f[1]}.</p> : <ol className="lv-ol">{w.steps.slice(0, thumb ? 2 : undefined).map((s) => <li key={s}>{s}</li>)}</ol>}</div>}
        {!thumb && ready && <><label className="tr-switch"><input type="checkbox" checked={old} onChange={(e) => setOld(e.target.checked)} /><span>하루 넘게 지났어요</span></label>{old && <p className="lv-line" data-warn=""><Icon name="schedule" size={20} />굳은 얼룩은 한 번에 안 지워질 수 있어요. 세게 하지 말고 두 번 되풀이하세요</p>}
          <p className="lv-line"><Icon name="warning" size={20} />세제 두 가지를 섞지 마세요. 나쁜 기체가 나올 수 있어요. 창문을 열고 하세요</p>
          {left ? <div className="ai-box"><h4>안 지워지면</h4><p>{w.left}.</p></div> : <button className="wc-btn is-outline tw-start" onClick={() => setLeft(true)}>안 지워져요</button>}</>}
      </div>
    </States>
  );
}

/* ── 세탁 코스 고르기 ── */

export type Course = { id: string; fits: string; name: string; temp: string; time: number; price: number; bad?: string };
const COURSES: Course[] = [
  { id: 'std', fits: '면 티셔츠, 속옷, 수건', name: '표준', temp: '40도', time: 58, price: 4500 },
  { id: 'soft', fits: '털실 옷, 블라우스', name: '울', temp: '찬물', time: 42, price: 4500 },
  { id: 'fast', fits: '한 번 입은 옷 조금', name: '급속', temp: '30도', time: 18, price: 3000 },
  { id: 'duvet', fits: '이불, 담요', name: '이불', temp: '40도', time: 84, price: 7000, bad: '이 세탁기는 이불을 넣기에 작아요. 5번 큰 세탁기를 쓰세요' },
];

/** 맞는 옷을 이름보다 먼저 쓰고 몇 시에 끝나는지 쓴다. 더하기를 켜면 때와 값이 얼마나 느는지 쓴다. */
export function WashCourse({ thumb = false, courses = COURSES, now = 865 }: P & { courses?: Course[]; now?: number } = {}) {
  const [pick, setPick] = useState('std');
  const [rinse, setRinse] = useState(false);
  const [end, setEnd] = useState('');
  const demo = useDemoState((s) => { setPick(s === 'bad' ? 'duvet' : 'std'); setRinse(s === 'extra'); setEnd(s === 'later' ? '1080' : ''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const c = courses.find((x) => x.id === pick)!, time = c.time + (rinse ? 12 : 0), price = c.price + (rinse ? 500 : 0), stop = end ? Number(end) : now + time;
  return (
    <States demo={demo} thumb={thumb} more={{ bad: '맞지 않음', extra: '한 번 더 헹굼', later: '끝날 때 정함' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{send.done ? (end ? `${at(stop - time)}에 시작해요` : '세탁을 시작했어요') : '무엇을 빨까요?'}</h3><p className="wc-muted">{send.done ? `${at(stop)}에 끝나요. 3번 세탁기예요` : '3번 세탁기, 12kg까지'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="기계에 있는 버튼으로도 시작할 수 있어요." />}
        {!send.done && <><fieldset className="fa-set"><legend className="wc-visually-hidden">코스</legend><div className="sv-picks">{courses.slice(0, thumb ? 3 : undefined).map((x) => <Pick key={x.id} name={`${id}c`} on={pick === x.id} onPick={() => setPick(x.id)} title={x.fits} note={`${x.name} 코스 · ${x.temp} · ${mins(x.time)}`} end={won(x.price)} />)}</div></fieldset>
          {c.bad && <Notice title="여기에는 맞지 않아요" text={`${c.bad}.`} />}
          {!thumb && <><label className="tr-switch"><input type="checkbox" checked={rinse} onChange={(e) => setRinse(e.target.checked)} /><span className="ai-grow"><b>한 번 더 헹구기</b><small>12분과 {won(500)}이 더 들어요</small></span></label>
            <div className="ai-field"><label htmlFor={`${id}e`}>끝나는 때</label><select id={`${id}e`} className="ws-select ci-short" value={end} onChange={(e) => setEnd(e.target.value)}><option value="">지금 시작하기</option>{[1080, 1140, 1200].map((m) => <option key={m} value={m}>{at(m)}에 끝내기</option>)}</select>{end && <small>{at(stop - time)}에 저절로 시작해요. 젖은 채로 두지 않게 맞춰요</small>}</div>
            {send.failed && <Notice title="시작하지 못했어요" text="돈은 나가지 않았어요. 문이 꽉 닫혔는지 봐 주세요." />}</>}
          <div className="ou-sum"><p role="status"><b>{at(stop)}</b><span>에 끝나요 · {won(price)}</span></p>{!thumb && <button className="wc-btn is-filled" disabled={!!c.bad || demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go()}>{send.busy ? '시작하는 중' : send.failed ? '다시 시작하기' : end ? '예약하기' : '시작하기'}</button>}</div></>}
        <Say thumb={thumb}>{send.busy ? '시작하는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 빈 세탁기 보기 ── */

export type Washer = { no: number; kind: 'wash' | 'dry'; size: string; price: number; left?: number; state: 'free' | 'busy' | 'left' | 'broken' };
const WASHERS: Washer[] = [
  { no: 1, kind: 'wash', size: '12kg, 하루치 옷', price: 4500, state: 'busy', left: 12 }, { no: 3, kind: 'wash', size: '12kg, 하루치 옷', price: 4500, state: 'free' }, { no: 4, kind: 'wash', size: '12kg, 하루치 옷', price: 4500, state: 'left' }, { no: 5, kind: 'wash', size: '22kg, 두꺼운 이불', price: 7000, state: 'busy', left: 31 },
  { no: 6, kind: 'dry', size: '15kg, 이불 한 장', price: 5000, state: 'free' }, { no: 7, kind: 'dry', size: '15kg, 이불 한 장', price: 5000, state: 'free' }, { no: 8, kind: 'dry', size: '15kg, 이불 한 장', price: 5000, state: 'broken' },
];

/** 빈 수와 언제 받은 정보인지를 먼저 쓴다. 다 돌았지만 안 꺼낸 것은 비었다고 하지 않는다. */
export function WasherStatus({ thumb = false, machines = WASHERS }: P & { machines?: Washer[] } = {}) {
  const [kind, setKind] = useState<'wash' | 'dry'>('wash');
  const [held, setHeld] = useState(0);
  const [bell, setBell] = useState<number[]>([]);
  const demo = useDemoState((s) => { setHeld(s === 'held' ? 3 : 0); setBell(s === 'bell' ? [1] : []); setKind('wash'); setSay(''); });
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const list = machines.filter((m) => m.kind === kind).map((m) => (demo.is('busy') && m.state === 'free' ? { ...m, state: 'busy' as const, left: 24 } : m)).sort((a, b) => ['free', 'left', 'busy', 'broken'].indexOf(a.state) - ['free', 'left', 'busy', 'broken'].indexOf(b.state));
  const free = list.filter((m) => m.state === 'free').length, name = kind === 'wash' ? '세탁기' : '건조기', soon = Math.min(...list.filter((m) => m.left).map((m) => m.left!)), stale = demo.is('stale', 'offline');
  return (
    <States demo={demo} thumb={thumb} more={{ busy: '다 돌고 있음', held: '맡아 둠', over: '맡아 둔 때가 지남', bell: '알림 켬', stale: '오래된 정보' }} show={{ loading: <Loading what="세탁기" title="별빛 빨래방" />, offline: null, error: <LoadError what="세탁기를" heading="별빛 빨래방" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">별빛 빨래방, 걸어서 4분</p><h3 ref={title} tabIndex={-1}>{free ? `빈 ${name} ${free}대` : `빈 ${name}가 없어요`}</h3><p className="wc-muted">{stale ? '18분 전에 받은 정보예요. 그사이 바뀌었을 수 있어요' : `방금 받은 정보예요${!free ? `. 가장 빠른 것은 ${soon}분 뒤에 끝나요` : ''}`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어지면 다시 받아요." />}
        {demo.is('over') && <Notice kind="info" title="맡아 둔 10분이 지났어요" text="3번 세탁기를 다른 사람도 쓸 수 있어요. 아직 비어 있으면 다시 맡아 둘 수 있어요." />}
        {!thumb && <div className="ai-ways" role="group" aria-label="기계">{([['wash', '세탁기'], ['dry', '건조기']] as const).map(([k, n]) => <button key={k} className="ai-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{n}</button>)}</div>}
        <ul className="ou-washers">{list.slice(0, thumb ? 3 : undefined).map((m) => <li key={m.no}><div className="ai-grow"><h4>{m.no}번 {name}</h4><p className="wc-muted">{m.size} · {won(m.price)}</p>{m.state === 'free' ? <Mark state="ok" icon="check_circle">{held === m.no ? '맡아 뒀어요, 오후 2시 35분까지' : '비었어요'}</Mark> : m.state === 'left' ? <Mark state="warn" icon="hourglass_empty">다 돌았는데 안 꺼냈어요</Mark> : m.state === 'busy' ? <Mark icon="local_laundry_service">{`${m.left}분 남았어요`}</Mark> : <Mark state="bad" icon="build">고장이에요</Mark>}</div>
          {!thumb && (m.state === 'free' ? (held === m.no ? <button className="wc-btn is-outline" aria-label={`${m.no}번 맡아 두기 그만두기`} onClick={() => { setHeld(0); setSay(`${m.no}번을 다른 사람이 쓸 수 있어요.`); }}>그만두기</button> : <button className="wc-btn is-outline" aria-label={`${m.no}번 10분 맡아 두기`} disabled={demo.is('offline') || !!held} onClick={() => { setHeld(m.no); setSay(`${m.no}번을 오후 2시 35분까지 맡아 뒀어요. (예시)`); }}>10분 맡아 두기</button>) : m.state !== 'broken' && <button className="wc-btn is-outline" aria-pressed={bell.includes(m.no)} aria-label={`${m.no}번이 비면 알림`} disabled={demo.is('offline')} onClick={() => { const on = bell.includes(m.no); setBell(on ? bell.filter((x) => x !== m.no) : [...bell, m.no]); setSay(on ? '알림을 껐어요.' : `${m.no}번이 비면 알려 드려요. (예시)`); }}>{bell.includes(m.no) ? '알림 켬' : '비면 알림'}</button>)}</li>)}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 내 빨래 보기 ── */

/** 끝나는 때를 크게 쓰고 때가 늘면 까닭을 쓴다. 신호가 없으면 끝났다고 하지 않는다. */
export function WashTimer({ thumb = false }: P = {}) {
  const [out, setOut] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOut(s === 'out'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const done = demo.is('done', 'long'), stop = demo.is('stopped'), lost = demo.is('nosignal', 'offline'), late = demo.is('later'), near = demo.is('near');
  const left = near ? 3 : late ? 26 : 18, pct = near ? 95 : late ? 62 : 69;
  return (
    <States demo={demo} thumb={thumb} more={{ later: '늦어짐', near: '거의 다 됨', done: '다 됨', long: '오래 둠', stopped: '멈춤', nosignal: '신호 없음', out: '꺼냄' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><p className="wc-muted">3번 세탁기, 표준 코스</p><h3 ref={title} tabIndex={-1} className="lv-head">{out ? '빨래를 꺼냈어요' : stop ? '세탁기가 멈췄어요' : done ? '다 됐어요' : lost ? '지금 어디까지 왔는지 몰라요' : `${near ? '오후 2시 28분' : late ? '오후 2시 51분' : '오후 2시 43분'}에 끝나요`}</h3><p className="wc-muted">{out ? '수고했어요' : done ? (demo.is('long') ? '오후 1시 50분에 끝났어요. 35분 됐어요' : '방금 끝났어요. 바로 꺼내면 덜 구겨져요') : lost ? '10분 전에는 오후 2시 43분에 끝난다고 했어요' : stop ? '오후 2시 20분에 멈췄어요' : `${left}분 남았어요 · ${near ? '물기를 짜는 중' : '헹구는 중'}`}</p></div>
        {!out && !done && !stop && !lost && <span className="lv-bar" role="progressbar" aria-label="빨래" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-valuetext={`${near ? '물기를 짜는 중' : '헹구는 중'}, ${left}분 남음`}><i style={{ width: `${pct}%` }} /></span>}
        {late && <p className="lv-line"><Icon name="info" size={20} />거품이 많아 한 번 더 헹궈요. 8분 늘었어요</p>}
        {demo.is('long') && !out && <p className="lv-line"><Icon name="group" size={20} />기다리는 사람이 2명 있어요. 못 오면 가게에 옮겨 달라고 할 수 있어요</p>}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어지면 다시 알려 드려요. 시간이 됐으면 직접 봐 주세요." />}
        {demo.is('nosignal') && <Notice kind="info" title="세탁기에서 소식이 안 와요" text="끝났는지는 기계 화면을 봐 주세요." />}
        {stop && <div className="ai-box"><h4>빨래가 한쪽으로 몰렸어요</h4><ol className="lv-ol"><li>문이 열릴 때까지 2분 기다려요</li><li>빨래를 고르게 펴요</li><li>문을 닫고 이어서 하기를 눌러요</li></ol></div>}
        {!thumb && !out && <div className="wc-row">{done ? <><button className="wc-btn is-filled" onClick={() => { setOut(true); see(title); }}>꺼냈어요</button><button className="wc-btn is-outline" onClick={() => setSay('6번 건조기를 10분 맡아 뒀어요. (예시)')}>건조기 맡아 두기</button>{demo.is('long') && <button className="wc-btn is-outline" onClick={() => setSay('가게에 바구니로 옮겨 달라고 했어요. (예시)')}>옮겨 달라고 하기</button>}</> : stop ? <><button className="wc-btn is-filled" onClick={() => { demo.back(); setSay('이어서 돌려요.'); see(title); }}>이어서 하기</button><button className="wc-btn is-outline" onClick={() => setSay('가게에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />가게에 전화</button></> : !lost && <button className="wc-btn is-outline" onClick={() => setSay('끝나기 5분 전에 알려 드려요. (예시)')}>5분 전에 알려 주기</button>}</div>}
        {!thumb && out && <button className="wc-btn is-outline tw-start" onClick={() => { setOut(false); see(title); }}>되돌리기</button>}
        <Say thumb={thumb}>{say || (demo.is('done') && !out ? '빨래가 다 됐어요.' : '')}</Say>
      </div>
    </States>
  );
}

/* ── 세탁소 맡기기 ── */

type Drop = { id: string; kind: string; flaw: string; cost: string; bought: string; price: number; back: string; risk?: string };
const DROPS: Drop[] = [
  { id: 'a', kind: '겨울 코트', flaw: '왼쪽 소매 단추가 헐거움', cost: '280000', bought: '2025-11', price: 18000, back: '12월 30일 수요일' },
  { id: 'b', kind: '비단 블라우스', flaw: '', cost: '', bought: '', price: 9000, back: '12월 29일 화요일', risk: '비단은 색이 조금 빠질 수 있어요' },
];

/** 이미 있는 흠을 먼저 적는다. 산 값은 몰라도 맡길 수 있다. 가게가 받았다고 한 뒤에 인수증을 준다. */
export function CleanerDropoff({ thumb = false }: P = {}) {
  const [list, setList] = useState(DROPS);
  const [seen, setSeen] = useState<string[]>([]);
  const [ok, setOk] = useState(false);
  const demo = useDemoState((s) => { setList(DROPS); setSeen(s === 'failed' ? ['b'] : []); setOk(s === 'failed'); setBad(''); send.reset(); });
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const sum = list.reduce((n, d) => n + d.price, 0), done = send.done || demo.is('done');
  const set = (k: string, v: Partial<Drop>) => setList(list.map((d) => (d.id === k ? { ...d, ...v } : d)));
  const go = () => { const b = list.find((d) => !d.flaw.trim()); const why = b && !seen.includes(b.id) ? b.id : !ok ? 'ok' : ''; setBad(why); if (why) { setTimeout(() => area.current?.querySelector<HTMLElement>('[aria-invalid="true"], input[data-bad]')?.focus()); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ done: '맡김' }} show={{ failed: null, offline: null }}>
      <div className="wc ai" ref={area}>
        <div><h3 ref={title} tabIndex={-1}>{done ? '별빛 세탁소가 받았어요' : `맡길 옷 ${list.length}벌`}</h3><p className="wc-muted">{done ? '인수증 번호 1225-07' : '이미 있는 흠을 적어 두면 찾을 때 헷갈리지 않아요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요. 이어지면 맡길 수 있어요." />}
        {done ? <><dl className="tr-kv">{list.map((d) => <div key={d.id}><dt>{d.kind}</dt><dd>{won(d.price)}, {d.back}에 찾아요{d.flaw && <><br />맡길 때 있던 흠: {d.flaw}</>}</dd></div>)}<div><dt>모두</dt><dd>{won(sum)}</dd></div></dl><p className="wc-muted">다 됐다는 알림을 받고 30일 안에 찾아 주세요. 그 뒤에 생긴 일은 가게가 책임지지 않을 수 있어요.</p></>
          : <>{list.slice(0, thumb ? 1 : undefined).map((d) => <fieldset key={d.id} className="ou-drop"><legend>{d.kind}</legend><p className="wc-muted">{won(d.price)} · {d.back}에 찾아요</p>{d.risk && <p className="lv-line" data-warn=""><Icon name="warning" size={20} />{d.risk}</p>}
            <div className="ai-field"><label htmlFor={`${id}${d.id}f`}>이미 있는 흠</label><input id={`${id}${d.id}f`} className="wc-input" value={d.flaw} readOnly={thumb} aria-invalid={bad === d.id || undefined} aria-describedby={`${id}${d.id}h`} onChange={(e) => { set(d.id, { flaw: e.target.value }); setBad(''); }} /><small id={`${id}${d.id}h`} className={bad === d.id ? 'cr-warn' : ''}>{bad === d.id ? '흠을 적거나, 없으면 아래를 눌러 주세요' : '얼룩, 구멍, 빠진 단추처럼 써 주세요'}</small></div>
            {!thumb && <>{!d.flaw.trim() && <label className="tr-switch"><input type="checkbox" checked={seen.includes(d.id)} onChange={() => { setSeen(seen.includes(d.id) ? seen.filter((x) => x !== d.id) : [...seen, d.id]); setBad(''); }} /><span>살펴봤고 흠이 없어요</span></label>}
              <details className="lv-more"><summary>산 값과 산 때 적기 (몰라도 돼요)</summary><p className="wc-muted">옷이 상하면 물어 줄 돈을 셈할 때 써요. 가게만 봐요.</p><div className="lv-nums"><div className="ai-field"><label htmlFor={`${id}${d.id}c`}>산 값 (원)</label><input id={`${id}${d.id}c`} className="wc-input" inputMode="numeric" value={d.cost && Number(d.cost).toLocaleString('ko-KR')} onChange={(e) => set(d.id, { cost: e.target.value.replace(/\D/g, '').slice(0, 9) })} /></div><div className="ai-field"><label htmlFor={`${id}${d.id}b`}>산 때</label><input id={`${id}${d.id}b`} type="month" className="wc-input" max="2026-12" value={d.bought} onChange={(e) => set(d.id, { bought: e.target.value })} /></div></div></details></>}</fieldset>)}
            {!thumb && <><div><label className="tr-switch"><input type="checkbox" checked={ok} data-bad={bad === 'ok' || undefined} aria-describedby={bad === 'ok' ? `${id}o` : undefined} onChange={(e) => { setOk(e.target.checked); setBad(''); }} /><span className="ai-grow">비단은 색이 빠질 수 있다는 말을 들었고 맡길게요</span></label>{bad === 'ok' && <small id={`${id}o`} className="cr-warn">맡기기 싫으면 그 옷은 빼고 맡겨 주세요</small>}</div>
              {send.failed && <Notice title="맡기지 못했어요" text="가게가 아직 받지 않았어요. 적은 것은 그대로 있어요." />}
              <div className="ou-sum"><p><b>{won(sum)}</b><span>옷을 건네고 눌러 주세요</span></p><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '가게가 보는 중' : send.failed ? '다시 맡기기' : '맡기기'}</button></div></>}</>}
        <Say thumb={thumb}>{send.busy ? '가게가 옷을 함께 보고 있어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 맡긴 옷 찾기 ── */

export type Kept = { id: string; name: string; state: 'ready' | 'late' | 'doing'; at?: string; when: string; why?: string };
const KEPT: Kept[] = [
  { id: 'a', name: '겨울 코트', state: 'ready', at: '12번', when: '1월 24일 일요일까지 맡아 줘요' },
  { id: 'b', name: '회색 바지', state: 'ready', at: '12번', when: '1월 24일 일요일까지 맡아 줘요' },
  { id: 'c', name: '비단 블라우스', state: 'late', when: '12월 29일에서 31일 목요일로 바뀌었어요', why: '얼룩을 한 번 더 빼고 있어요' },
];

/** 다 된 것과 아직인 것을 나눠 센다. 하나씩 살핀 뒤에 받았다고 한다. */
export function GarmentPickup({ thumb = false, items = KEPT }: P & { items?: Kept[] } = {}) {
  const [step, setStep] = useState<'list' | 'look' | 'got' | 'odd'>('list');
  const [ok, setOk] = useState<string[]>([]);
  const demo = useDemoState((s) => { setStep(s === 'look' ? 'look' : s === 'got' ? 'got' : s === 'odd' ? 'odd' : 'list'); setOk([]); setBad(false); });
  const [bad, setBad] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const id = useId();
  const list = demo.is('all') ? items.map((k) => ({ ...k, state: 'ready' as const, at: '12번', when: '1월 24일 일요일까지 맡아 줘요', why: undefined })) : items, ready = list.filter((k) => k.state === 'ready'), rest = list.length - ready.length;
  return (
    <States demo={demo} thumb={thumb} more={{ all: '다 됨', kept: '오래 맡김', look: '살피는 중', odd: '이상함', got: '받음' }} show={{ loading: <Loading what="맡긴 옷" title="맡긴 옷" />, empty: <Message heading="맡긴 옷" icon="checkroom" title="맡긴 옷이 없어요" text="맡기면 언제 찾는지 여기에 보여요." />, offline: null, error: <LoadError what="맡긴 옷을" heading="맡긴 옷" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{step === 'look' ? '하나씩 살펴보세요' : step === 'got' ? `옷 ${ready.length}벌을 받았어요` : step === 'odd' ? '이상한 옷을 가게에 알렸어요' : `${ready.length}벌이 다 됐어요`}</h3><p className="wc-muted">{step === 'look' ? '맡길 때 적은 흠: 코트 왼쪽 소매 단추가 헐거움' : step === 'got' ? (rest ? `${rest}벌은 아직이에요` : '맡긴 옷을 다 찾았어요') : step === 'odd' ? '받았다고 하지 않았어요. 가게에서 함께 봐 주세요' : `${rest ? `${rest}벌은 아직이에요. ` : ''}별빛 세탁소, 오후 8시까지 열어요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 내용이에요. 가게에 인수증을 보여 주세요." />}
        {demo.is('kept') && step === 'list' && <Notice kind="info" title="맡긴 지 26일 됐어요" text="4일 뒤에는 옷에 생긴 일을 가게가 책임지지 않을 수 있어요. 못 오면 배달을 부탁하세요." />}
        {step === 'list' && <><ul className="ai-list">{list.map((k) => <li key={k.id} className="lv-wrap"><span className="ai-grow"><b>{k.name}</b><small>{k.when}</small>{k.why && <small>{k.why}</small>}</span>{k.state === 'ready' ? <Mark state="ok" icon="check_circle">{`다 됨, ${k.at} 자리`}</Mark> : <Mark state="warn" icon="schedule">늦어졌어요</Mark>}</li>)}</ul>
          {!thumb && <button className="wc-btn is-filled tw-start" onClick={() => { setStep('look'); see(title); }}>찾으러 왔어요</button>}</>}
        {step === 'look' && <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}b` : undefined}><legend>비닐을 벗기고 봐 주세요</legend>{ready.map((k) => <label key={k.id} className="tr-switch"><input type="checkbox" checked={ok.includes(k.id)} onChange={(e) => { setOk(e.target.checked ? [...ok, k.id] : ok.filter((x) => x !== k.id)); setBad(false); }} /><span className="ai-grow"><b>{k.name}</b><small>얼룩, 줄어듦, 단추를 봤고 괜찮아요</small></span></label>)}{bad && <small id={`${id}b`} className="cr-warn">안 본 옷이 있어요. 이상하면 ‘이상해요’를 눌러 주세요</small>}</fieldset>
          <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => { if (ok.length < ready.length) { setBad(true); area.current?.querySelector<HTMLInputElement>('input:not(:checked)')?.focus(); return; } setStep('got'); see(title); }}>받았어요</button><button className="wc-btn is-outline" onClick={() => { setStep('odd'); see(title); }}>이상해요</button><button className="wc-btn is-text" onClick={() => { setStep('list'); see(title); }}>돌아가기</button></div></>}
        {(step === 'got' || step === 'odd') && <><p className="wc-muted">{step === 'got' ? '집에 가서 발견한 것도 6개월 안에 가게에 말할 수 있어요.' : '사진을 찍고 옷을 그대로 두세요. 다시 빨면 까닭을 알기 어려워요.'}</p><button className="wc-btn is-outline tw-start" onClick={() => { setStep('look'); see(title); }}>{step === 'got' ? '되돌리기' : '다시 살펴보기'}</button></>}
      </div>
    </States>
  );
}

/* ── 옷이 상했을 때 ── */

const HURT = ['색이 빠졌어요', '줄어들었어요', '찢어졌어요', '얼룩이 생겼어요', '없어졌어요'];

/** 있는 그대로 적고 누구 잘못인지 정하지 않는다. 물어 줄 돈은 어림이고 셈한 길을 보인다. */
export function GarmentClaim({ thumb = false, rate = 60, fee = 9000 }: P & { rate?: number; fee?: number } = {}) {
  const [what, setWhat] = useState<string[]>(thumb ? ['색이 빠졌어요'] : []);
  const [cost, setCost] = useState('80000');
  const [proof, setProof] = useState(true);
  const [sent, setSent] = useState(false);
  const demo = useDemoState((s) => { const on = ['sent', 'answered', 'disagree', 'failed'].includes(s); setWhat(on || s === 'noreceipt' ? ['색이 빠졌어요'] : []); setSent(['sent', 'answered', 'disagree'].includes(s)); setProof(s !== 'noreceipt'); setCost('80000'); setBad(''); send.reset(); });
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLFieldSetElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const n = Number(cost), money = proof ? Math.round((n * rate) / 100) : fee * 20, late = demo.is('late');
  const go = () => { const why = !what.length ? 'what' : proof && !n ? 'cost' : ''; setBad(why); if (why === 'what') area.current?.querySelector('input')?.focus(); else if (why) box.current?.focus(); else send.go(() => { setSent(true); send.reset(); }); };
  const reply = demo.is('answered') || demo.is('disagree');
  return (
    <States demo={demo} thumb={thumb} more={{ noreceipt: '영수증 없음', late: '6개월 지남', sent: '보냄', answered: '답이 옴', disagree: '뜻이 다름' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{sent ? (reply ? '가게가 답했어요' : '가게에 알렸어요') : '옷이 어떻게 달라졌나요?'}</h3><p className="wc-muted">비단 블라우스, 12월 25일에 찾았어요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="적은 것은 기기에 남아요." />}
        {late && <Notice title="찾은 지 6개월이 지났어요" text="가게가 책임지지 않을 수 있어요. 그래도 물어볼 수는 있어요." />}
        {!sent && <><fieldset ref={area} className="fa-set" aria-describedby={bad === 'what' ? `${id}w` : undefined}><legend>달라진 것</legend>{HURT.slice(0, thumb ? 2 : undefined).map((h) => <label key={h} className="tr-switch"><input type="checkbox" checked={what.includes(h)} onChange={() => { setWhat(what.includes(h) ? what.filter((x) => x !== h) : [...what, h]); setBad(''); }} /><span>{h}</span></label>)}{bad === 'what' && <small id={`${id}w`} className="cr-warn">하나 넘게 골라 주세요</small>}</fieldset>
          {!thumb && <><label className="tr-switch"><input type="checkbox" checked={!proof} onChange={(e) => { setProof(!e.target.checked); setBad(''); }} /><span>산 값과 산 때를 보일 것이 없어요</span></label>
            {proof && <div className="ai-field"><label htmlFor={`${id}c`}>산 값 (원)</label><input ref={box} id={`${id}c`} className="wc-input ci-short" inputMode="numeric" value={cost && n.toLocaleString('ko-KR')} aria-invalid={bad === 'cost' || undefined} aria-describedby={`${id}ch`} onChange={(e) => { setCost(e.target.value.replace(/\D/g, '').slice(0, 9)); setBad(''); }} /><small id={`${id}ch`} className={bad === 'cost' ? 'cr-warn' : ''}>{bad === 'cost' ? '산 값을 써 주세요' : '영수증이나 카드 기록과 같게 써 주세요. 2026년 1월에 샀어요'}</small></div>}</>}
          <div className="ai-box"><h4>어림한 값 {won(money)}</h4><p>{proof ? `산 값 ${won(n)}에 ${rate}%를 곱했어요. 산 지 11개월 된 비단옷의 비율이에요.` : `산 값을 보일 수 없으면 세탁 값 ${won(fee)}의 20배로 셈해요.`}</p><p className="wc-muted">어림이에요. 까닭과 값은 가게와 함께 보고 정해요.</p></div>
          {!thumb && <><p className="lv-line"><Icon name="photo_camera" size={20} />사진을 찍어 두고 옷은 버리거나 다시 빨지 마세요</p>{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요." />}<button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '가게에 알리기'}</button></>}</>}
        {sent && <>{!reply && <p>{what.join(', ')}. 어림한 값 {won(money)}과 함께 보냈어요. 보통 사흘 안에 답해요.</p>}
          {reply && <blockquote className="ai-box">{demo.is('disagree') ? '맡길 때 이미 색이 옅었던 것 같아요. 세탁 값만 돌려 드릴게요.' : '색이 빠진 것을 봤어요. 말씀하신 셈대로 물어 드릴게요.'}</blockquote>}
          {demo.is('disagree') && <div className="ai-box"><h4>뜻이 다르면</h4><p>맡길 때 쓴 인수증의 흠을 함께 보세요. 그래도 안 풀리면 소비자상담센터에서 도와줘요.</p><a className="wc-btn is-outline tw-start" href="tel:1372" aria-label="소비자상담센터에 전화하기, 1372"><Icon name="call" size={18} />1372</a></div>}
          {!reply && <button className="wc-btn is-outline tw-start" onClick={() => { setSent(false); see(title); }}>고쳐서 다시 보내기</button>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

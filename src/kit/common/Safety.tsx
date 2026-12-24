import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { AiHead, useTick } from './Ai';
import { copyText } from './copy';
import { dayText, daysTo, ymd } from './day';
import { Mark } from './People';
import { Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState, useWhenOnline } from './States';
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
 * WSDS 1.21.0 재난·안전 8종.
 * 장소·사람·값은 지어낸 예시다. 실제로 전화를 걸거나 위치를 읽지 않는다. 119와 관청의 안내를 대신하지 않는다.
 * 응급처치 글은 의료인에게 확인받지 않았다. 앱에 넣기 전에 전문가가 살핀다.
 */
type P = { thumb?: boolean };
const TODAY = '2026-12-24';

const Call = ({ sub, onPress }: { sub: string; onPress: () => void }) => <button className="tr-119" onClick={onPress}><Icon name="call" size={28} /><span><b>119에 전화하기</b><small>{sub}</small></span></button>;

/* ── 대피소 찾기 ── */

export type Shelter = { id: string; name: string; kind: string[]; walk: number; note: string; open: 'yes' | 'no' | 'unknown' };
const SHELTERS: Shelter[] = [
  { id: 'park', name: '별빛 초등학교 운동장', kind: ['quake'], walk: 4, note: '넓은 바깥 · 지붕 없음 · 계단 없음', open: 'yes' },
  { id: 'field', name: '은하 공원 잔디밭', kind: ['quake'], walk: 9, note: '넓은 바깥 · 화장실 있음', open: 'yes' },
  { id: 'hall', name: '달빛 주민센터 3층', kind: ['flood', 'heat'], walk: 6, note: '높은 곳 · 엘리베이터 있음', open: 'yes' },
  { id: 'lib', name: '한빛 도서관', kind: ['heat'], walk: 11, note: '시원한 곳 · 오후 9시까지', open: 'unknown' },
  { id: 'metro', name: '새벽역 지하 2층', kind: ['raid'], walk: 5, note: '지하 · 계단 42칸', open: 'yes' },
];
const HAZARDS = [['quake', '지진', '건물에서 떨어진 넓은 바깥으로 가요'], ['flood', '물난리', '지하를 피해 높은 곳으로 가요'], ['heat', '더위', '시원한 실내로 가요'], ['raid', '공습', '가까운 지하로 가요']] as const;
const OPEN = { yes: ['ok', 'check', '열려 있어요'], no: ['bad', 'close', '닫혔어요'], unknown: ['warn', 'help', '열렸는지 몰라요'] } as const;

/** 재난마다 갈 곳이 다르다. 걸어서 몇 분인지를 먼저 쓴다. */
export function ShelterFinder({ thumb = false, shelters = SHELTERS }: P & { shelters?: Shelter[] } = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState('quake');
  const [say, setSay] = useState('');
  const h = HAZARDS.find((x) => x[0] === kind)!;
  const list = demo.is('none') ? [] : shelters.filter((s) => s.kind.includes(kind)).sort((a, b) => a.walk - b.walk);
  const blind = demo.is('nowhere');
  return (
    <States demo={demo} thumb={thumb} more={{ nowhere: '위치를 모름', none: '가까운 곳이 없음' }} show={{ loading: <Loading what="대피소" title="대피소 찾기" />, offline: null, error: <LoadError what="대피소를" heading="대피소 찾기" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={list.length && !blind ? `걸어서 ${list[0].walk}분, ${list[0].name}` : '대피소 찾기'} sub={h[2]} />
        {demo.is('offline') && <Notice kind="offline" title="저장해 둔 목록이에요" text="12월 20일에 받았어요. 지금 열렸는지는 다를 수 있어요." />}
        {blind && <Notice kind="info" title="지금 어디인지 몰라요" text="저장한 우리 집에서 가까운 차례로 보여요." action="위치 켜기" onAction={demo.back} />}
        {!thumb && <fieldset className="fa-set"><legend>어떤 재난인가요?</legend><div className="ai-ways">{HAZARDS.map(([k, n]) => <button key={k} className="ai-chip" aria-pressed={k === kind} onClick={() => { setKind(k); setSay(''); }}>{n}</button>)}</div></fieldset>}
        {list.length ? <ol className="ai-list op-stock" aria-label={`${h[1]} 대피소`}>{list.slice(0, thumb ? 2 : undefined).map((s) => { const [st, icon, word] = OPEN[demo.is('offline') ? 'unknown' : s.open]; return <li key={s.id}><span className="tr-min"><b>{s.walk}분</b><small>{blind ? '집에서' : '걸어서'}</small></span><span className="ai-grow"><b>{s.name}</b><small>{s.note}</small></span><Mark state={st} icon={icon}>{word}</Mark>{!thumb && <button className="wc-btn is-outline" aria-label={`${s.name} 길 보기`} onClick={() => setSay(`${s.name}까지 길을 보여 줘요. (예시)`)}><Icon name="directions_walk" size={18} />길 보기</button>}</li>; })}</ol>
          : <div className="ai-answer"><h4>걸어서 갈 곳이 가까이 없어요</h4><p>{h[2]}. 움직일 수 없으면 119에 어디 있는지 알려 주세요.</p>{!thumb && <button className="wc-btn is-outline tw-start" onClick={() => setSay('119 신고 도우미를 열어요. (예시)')}><Icon name="call" size={18} />119 신고 도우미</button>}</div>}
        {!thumb && <p className="wc-muted">재난 문자가 다른 곳을 알려 주면 그 말을 따르세요. 차 대신 걸어서 가요.</p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 지금 할 일 ── */

type Doing = { do: string; why: string }[];
const GUIDE: Record<string, { name: string; never: string; at: Record<string, Doing> }> = {
  quake: { name: '지진', never: '흔들리는 동안 밖으로 뛰어나가지 않아요. 엘리베이터를 타지 않아요.', at: {
    '집 안': [{ do: '탁자 아래로 들어가 머리를 감싸요', why: '탁자가 없으면 방석이나 가방으로 머리를 가려요.' }, { do: '흔들림이 멈추면 가스와 전기를 꺼요', why: '문을 열어 나갈 길을 만들어요.' }, { do: '계단으로 천천히 나가요', why: '신발을 신어요. 깨진 유리가 있을 수 있어요.' }, { do: '넓은 바깥으로 가요', why: '건물과 담, 전봇대에서 떨어져요.' }],
    바깥: [{ do: '가방으로 머리를 가려요', why: '간판과 유리가 떨어질 수 있어요.' }, { do: '건물에서 떨어진 넓은 곳으로 가요', why: '운동장이나 공원이 좋아요.' }],
    '차 안': [{ do: '천천히 길 오른쪽에 세워요', why: '다리와 터널에서는 벗어난 뒤에 세워요.' }, { do: '열쇠를 두고 걸어서 나가요', why: '구급차가 지날 수 있게 차를 옮길 수 있어야 해요.' }] } },
  fire: { name: '불', never: '연기 속으로 들어가지 않아요. 엘리베이터를 타지 않아요.', at: {
    '집 안': [{ do: '"불이야!" 하고 크게 알려요', why: '자는 사람을 깨워요.' }, { do: '젖은 수건으로 코와 입을 막아요', why: '연기는 위로 가니 몸을 낮춰요.' }, { do: '문을 닫고 계단으로 나가요', why: '문고리가 뜨거우면 열지 말고 다른 길을 찾아요.' }, { do: '밖에서 119에 전화해요', why: '못 나가면 문틈을 젖은 천으로 막고 창에서 알려요.' }],
    바깥: [{ do: '119에 전화해요', why: '건물 이름과 몇 층인지 말해요.' }, { do: '멀리 떨어져 기다려요', why: '소방차가 들어올 길을 비워요.' }] } },
  heat: { name: '폭염', never: '문 닫은 차 안에 아이나 동물을 두지 않아요.', at: {
    '집 안': [{ do: '물을 자주 마셔요', why: '목이 마르기 전에 마셔요.' }, { do: '가장 시원한 방에 모여요', why: '더우면 가까운 쉼터로 가요.' }],
    바깥: [{ do: '그늘에 들어가 쉬어요', why: '어지러우면 바로 멈춰요.' }, { do: '몸을 식혀요', why: '정신이 흐리거나 땀이 안 나면 119에 전화해요.' }] } },
};

/** 한 화면에 할 일 하나만 크게 쓴다. 사람이 넘기고, 끊겨도 열린다. */
export function ActionGuide({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState('quake');
  const [place, setPlace] = useState('집 안');
  const [at, setAt] = useState(0);
  const [say, setSay] = useState('');
  const g = GUIDE[kind];
  const steps = g.at[place] ?? g.at['집 안'];
  const move = (n: number) => { setAt(n); setSay(''); };
  return (
    <States demo={demo} thumb={thumb} show={{ offline: null }}>
      <div className="wc ai">
        {!thumb && <><div className="ai-ways" role="group" aria-label="무슨 일인가요?">{Object.entries(GUIDE).map(([k, x]) => <button key={k} className="ai-chip" aria-pressed={k === kind} onClick={() => { setKind(k); if (!x.at[place]) setPlace('집 안'); move(0); }}>{x.name}</button>)}</div>
          <div className="ai-ways" role="group" aria-label="어디 있나요?">{Object.keys(g.at).map((x) => <button key={x} className="ai-chip" aria-pressed={x === place} onClick={() => { setPlace(x); move(0); }}>{x}</button>)}</div></>}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 없어도 볼 수 있어요" text="저장해 둔 안내예요." />}
        <div className="tr-do" aria-live="polite"><p className="wc-muted">{g.name} · {place} · {steps.length}가지 가운데 {at + 1}번째</p><h3>{steps[at].do}</h3><p>{steps[at].why}</p></div>
        {!thumb && <><div className="wc-row">{at < steps.length - 1 ? <button className="wc-btn is-filled tr-tall" onClick={() => move(at + 1)}>했어요, 다음</button> : <button className="wc-btn is-filled tr-tall" onClick={() => setSay('가까운 대피소를 열어요. (예시)')}>대피소 찾기</button>}{at > 0 && <button className="wc-btn is-outline tr-tall" onClick={() => move(at - 1)}>앞으로</button>}</div>
          <p className="tr-never"><Icon name="block" size={20} /><span><b>하지 마세요</b> {g.never}</span></p>
          <Call sub="다치거나 갇혔을 때" onPress={() => setSay('119에 전화를 걸어요. (예시)')} /></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 비상 가방 ── */

export type Kit = { id: string; name: string; per: number; unit: string; daily?: boolean; until?: string };
const KIT: Kit[] = [
  { id: 'water', name: '마실 물', per: 3.8, unit: 'L', daily: true, until: '2027-01-10' },
  { id: 'food', name: '데우지 않고 먹는 음식', per: 3, unit: '끼', daily: true, until: '2026-12-10' },
  { id: 'medicine', name: '늘 먹는 약', per: 1, unit: '일치', daily: true, until: '2027-06-01' },
  { id: 'light', name: '손전등과 건전지', per: 0, unit: '1개' },
  { id: 'radio', name: '라디오', per: 0, unit: '1개' },
  { id: 'blanket', name: '담요', per: 1, unit: '장' },
];

/** 식구 수와 며칠분을 바꾸면 양이 바뀐다. 바꿀 날이 가까운 것을 위에 둔다. */
export function EmergencyKit({ thumb = false, items = KIT, today = TODAY }: P & { items?: Kit[]; today?: string } = {}) {
  const demo = useDemoState();
  const [who, setWho] = useState(3);
  const [days, setDays] = useState(3);
  const [have, setHave] = useState(['water', 'food', 'light']);
  const [fresh, setFresh] = useState<Record<string, string>>({});
  const [own, setOwn] = useState<Kit[]>([]);
  const [word, setWord] = useState('');
  const [say, setSay] = useState('');
  const id = useId();
  const all = [...items, ...own];
  const until = (k: Kit) => fresh[k.id] ?? k.until;
  const left = (k: Kit) => (until(k) ? daysTo(today, until(k)!) : 9999);
  const much = (k: Kit) => (k.per ? `${(k.id === 'medicine' ? days : Math.round(k.per * who * (k.daily ? days : 1) * 10) / 10).toLocaleString('ko-KR')}${k.unit}` : k.unit);
  const got = demo.is('all') ? all.map((k) => k.id) : have;
  const list = [...all].sort((a, b) => (got.includes(a.id) ? left(a) : 9998) - (got.includes(b.id) ? left(b) : 9998));
  const stale = all.filter((k) => got.includes(k.id) && left(k) < 30);
  const count = (label: string, n: number, set: (n: number) => void, most: number) => <div className="ai-field"><label htmlFor={`${id}${label}`}>{label}</label><input id={`${id}${label}`} className="wc-input tr-count" type="number" inputMode="numeric" min={1} max={most} value={n || ''} onChange={(e) => set(Math.min(most, Math.max(0, Math.floor(Number(e.target.value)))))} onBlur={() => { if (!n) set(1); }} /></div>;
  return (
    <States demo={demo} thumb={thumb} more={{ all: '다 챙김' }} show={{ loading: <Loading what="비상 가방" title="비상 가방" />, offline: null, error: <LoadError what="비상 가방을" heading="비상 가방" retry={demo.back} /> }}>
      <div className="wc ai">
        <AiHead title={`비상 가방 ${got.length}/${all.length}`} sub={stale.length ? `바꿀 것이 ${stale.length}개 있어요` : got.length === all.length ? '다 챙겼어요. 바꿀 날이 오면 알려 드려요' : '하나씩 챙겨 두세요'} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="챙긴 것은 이 기기에 남아요." />}
        {!thumb && <div className="wc-row">{count('식구 수', who, setWho, 20)}{count('며칠분', days, setDays, 14)}</div>}
        <ul className="tw-checks">{list.slice(0, thumb ? 3 : undefined).map((k) => { const on = got.includes(k.id); const n = left(k); return <li key={k.id}><label><input type="checkbox" checked={on} onChange={() => setHave(on ? have.filter((x) => x !== k.id) : [...have, k.id])} /><span className="ai-grow"><b>{k.name} {much(k)}</b>{on && until(k) && <small>{dayText(until(k)!, true)}까지</small>}</span></label>
          {on && n < 0 && <Mark state="bad" icon="error">날이 지났어요</Mark>}{on && n >= 0 && n < 30 && <Mark state="warn" icon="schedule">{n ? `${n}일 남음` : '오늘까지'}</Mark>}
          {on && n < 30 && !thumb && <button className="wc-btn is-outline" aria-label={`${k.name} 새것으로 바꿨어요`} onClick={() => { setFresh({ ...fresh, [k.id]: ymd(today, 365) }); setSay(`${k.name}, 새것으로 적었어요. 1년 뒤에 알려 드려요.`); }}>바꿨어요</button>}</li>; })}</ul>
        {!thumb && <><form className="wc-row tr-add" onSubmit={(e) => { e.preventDefault(); const t = word.trim(); if (!t) { setSay('무엇을 더할지 써 주세요.'); return; } setOwn([...own, { id: `own${own.length}`, name: t, per: 0, unit: '' }]); setWord(''); setSay(`${t}, 더했어요.`); }}><div className="ai-field ai-grow"><label htmlFor={`${id}w`}>우리 집에 더 필요한 것</label><input id={`${id}w`} className="wc-input" value={word} maxLength={30} placeholder="안경, 기저귀, 사료" onChange={(e) => setWord(e.target.value)} /></div><button className="wc-btn is-outline">더하기</button></form>
          <p className="wc-muted">물은 한 사람이 하루 3.8L로 셈했어요(미국 재난 안내의 예시). 우리 동네 안내가 있으면 그 양을 따르세요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 안부 확인 ── */

type Safe = 'help' | 'none' | 'ok';
const FOLK: { id: string; name: string; state: Safe; at: string; where?: string }[] = [
  { id: 'a', name: '바다', state: 'ok', at: '오전 10시 12분', where: '회사' }, { id: 'b', name: '할머니', state: 'none', at: '' }, { id: 'c', name: '구름', state: 'help', at: '오전 10시 15분', where: '달빛역 2번 출구' }, { id: 'd', name: '별이', state: 'ok', at: '오전 10시 9분', where: '학교 운동장' },
];
const SAFE: Record<Safe, ['bad' | 'warn' | 'ok', IconName, string]> = { help: ['bad', 'priority_high', '도와줘요'], none: ['warn', 'help', '아직 답이 없어요'], ok: ['ok', 'check', '괜찮아요'] };

/** 도와달라는 사람, 답이 없는 사람 차례로 세운다. 답이 없다고 위험하다고 하지 않는다. */
export function SafetyCheckin({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState<Safe | null>(null);
  const [kept, setKept] = useState<Safe | null>(null);
  const [asked, setAsked] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const send = useSend(demo);
  const tell = (s: Safe) => { if (demo.is('offline')) { setKept(s); return; } setMine(s); send.go(() => { setKept(null); setSay(`식구 ${FOLK.length}명에게 알렸어요. (예시)`); }); };
  useWhenOnline(demo, () => { if (kept) tell(kept); });
  const folk = FOLK.map((f) => (demo.is('all') ? { ...f, state: 'ok' as const, at: f.at || '오전 10시 20분' } : f)).sort((a, b) => ['help', 'none', 'ok'].indexOf(a.state) - ['help', 'none', 'ok'].indexOf(b.state));
  const n = (s: Safe) => folk.filter((f) => f.state === s).length;
  return (
    <States demo={demo} thumb={thumb} more={{ all: '모두 괜찮음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <AiHead title={n('help') ? `도와달라는 사람이 ${n('help')}명 있어요` : n('none') ? `답을 기다리는 사람 ${n('none')}명` : '모두 괜찮다고 했어요'} sub="오전 10시 5분, 별빛시 지진 뒤로" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text={kept ? '내 안부는 아직 못 보냈어요. 이어지면 바로 보내요.' : '오전 10시 16분까지 받은 답이에요.'} />}
        {send.failed && <Notice title="내 안부를 보내지 못했어요" text="문자로 보내거나 다시 눌러 주세요." action="다시 보내기" onAction={() => tell(mine ?? 'ok')} />}
        {!thumb && <div className="ai-box"><h4>나는 어떤가요?</h4><div className="tr-two">{(['ok', 'help'] as const).map((s) => <button key={s} className="wc-btn is-outline tr-tall" aria-pressed={(kept ?? (send.done ? mine : null)) === s} aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) tell(s); }}><Icon name={SAFE[s][1]} size={20} />{send.busy && mine === s ? '알리는 중' : SAFE[s][2]}</button>)}</div></div>}
        <ul className="ai-list op-stock" aria-label="식구 안부">{folk.slice(0, thumb ? 3 : undefined).map((f) => { const [st, icon, word] = SAFE[f.state]; const q = asked.includes(f.id); return <li key={f.id}><span className="ai-grow"><b>{f.name}</b><small>{f.at ? `${f.at}${f.where ? ` · ${f.where}` : ''}` : q ? '방금 다시 물었어요' : '오전 10시 5분에 물었어요'}</small></span><Mark state={st} icon={icon}>{word}</Mark>
          {!thumb && f.state !== 'ok' && <span className="wc-row"><button className="wc-btn is-outline" aria-label={`${f.name}에게 전화`} onClick={() => setSay(`${f.name}에게 전화를 걸어요. (예시)`)}><Icon name="call" size={18} />전화</button>{f.state === 'none' && <button className="wc-btn is-text" disabled={q || demo.is('offline')} aria-label={`${f.name}에게 다시 묻기`} onClick={() => { setAsked([...asked, f.id]); setSay(`${f.name}에게 다시 물었어요. (예시)`); }}>{q ? '물었어요' : '다시 묻기'}</button>}</span>}</li>; })}</ul>
        {!thumb && <p className="wc-muted">답이 없어도 전화가 안 터지는 곳일 수 있어요. 전화는 짧게 하고 문자를 먼저 써 보세요.</p>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 응급 정보 카드 ── */

const FACTS = [['allergy', '알레르기', '땅콩, 페니실린'], ['drug', '먹는 약', '혈압약, 아침마다'], ['ill', '앓는 병', '고혈압'], ['blood', '피', 'A형 Rh+'], ['call', '연락할 사람', '바다 010-0000-0000']] as const;

/** 잠긴 화면에서 보일 것을 하나씩 고르고, 보이는 모습 그대로 미리 본다. 처음에는 꺼져 있다. */
export function EmergencyCard({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [on, setOn] = useState(thumb);
  const [text, setText] = useState<Record<string, string>>(Object.fromEntries(FACTS.map((f) => [f[0], f[2]])));
  const [seen, setSeen] = useState<string[]>(['allergy', 'drug', 'call']);
  const [preview, setPreview] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const save = useSend(demo);
  const id = useId();
  const shown = FACTS.filter((f) => seen.includes(f[0]) && text[f[0]].trim());
  const card = <div className="tr-lock" role="group" aria-label="잠긴 화면에 보이는 모습"><p><Icon name="lock" size={18} />응급 정보</p><h4>하늘</h4>{shown.length ? <dl className="tr-kv">{shown.map((f) => <div key={f[0]}><dt>{f[1]}</dt><dd>{text[f[0]]}</dd></div>)}</dl> : <p>보이게 고른 것이 없어요.</p>}</div>;
  if (thumb) return <div className="wc ai">{card}</div>;
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>응급 정보 카드</h3><p className="wc-muted">{on ? '켜면 잠긴 화면에서 누구나 볼 수 있어요' : '쓰러졌을 때 돕는 사람이 볼 수 있어요. 지금은 꺼져 있어요'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이 카드는 기기에만 있어요. 그대로 고치고 쓸 수 있어요." />}
        {save.failed && <Notice title="저장하지 못했어요" text="쓴 것은 그대로 있어요. 잠긴 화면에는 앞의 것이 보여요." />}
        <label className="tr-switch"><span className="ai-grow"><b>잠긴 화면에 보이기</b></span><input type="checkbox" role="switch" checked={on} onChange={() => { setOn(!on); setPreview(false); setSay(on ? '껐어요. 잠긴 화면에 아무것도 보이지 않아요.' : '켰어요. 아래에서 보일 것을 고르세요.'); }} /></label>
        {on && (preview ? <>{card}<button className="wc-btn is-outline tw-start" onClick={() => { setPreview(false); setTimeout(() => title.current?.focus()); }}>고치러 돌아가기</button></> : <>
          <ul className="tr-facts">{FACTS.map(([k, n]) => <li key={k}><div className="ai-field ai-grow"><label htmlFor={`${id}${k}`}>{n}</label><input id={`${id}${k}`} className="wc-input" value={text[k]} maxLength={60} onChange={(e) => { setText({ ...text, [k]: e.target.value }); save.reset(); }} /></div><label className="tr-show"><input type="checkbox" aria-label={`${n} 잠긴 화면에 보이기`} checked={seen.includes(k)} onChange={() => { setSeen(seen.includes(k) ? seen.filter((x) => x !== k) : [...seen, k]); save.reset(); }} /><span aria-hidden="true">{seen.includes(k) ? '보여요' : '가려요'}</span></label></li>)}</ul>
          <div className="wc-row"><button className="wc-btn is-filled" aria-disabled={save.busy || undefined} onClick={() => save.go(() => setSay('저장했어요. (예시)'))}>{save.busy ? '저장하는 중' : '저장'}</button><button className="wc-btn is-outline" onClick={() => setPreview(true)}>미리 보기</button></div></>)}
        <p className="wc-muted">주민등록번호와 집 주소는 쓰지 마세요. 약이 바뀌면 여기도 고쳐 주세요.</p>
        <Say thumb={thumb}>{save.busy ? '저장하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 119 신고 도우미 ── */

/** 전화를 가장 크게 두고, 읽어 줄 위치와 말할 차례를 함께 보인다. 대신 신고했다고 하지 않는다. */
export function EmergencyCall({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [what, setWhat] = useState('불이 났어요');
  const [text, setText] = useState(false);
  const [say, setSay] = useState('');
  const blind = demo.is('nowhere'), old = demo.is('old');
  const words = `${what}. ${blind ? '여기는 (보이는 간판이나 건물 이름)' : '새벽시 은하로 12, 한빛 도서관 옆이에요. 위치 번호 다바 1234 5678'}. 다친 사람은 (몇 명)이에요. 말하기 어려워 문자로 보내요.`;
  return (
    <States demo={demo} thumb={thumb} more={{ nowhere: '위치를 모름', old: '오래된 위치' }} show={{ offline: null }}>
      <div className="wc ai">
        <Call sub="전화를 먼저 하고, 끊으라고 할 때까지 끊지 마세요" onPress={() => setSay('119에 전화를 걸어요. (예시)')} />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="전화와 문자는 될 수 있어요. 119 앱은 이어져야 써요." />}
        <div className="ai-answer"><p className="wc-muted">이렇게 읽어 주세요</p>{blind ? <><h3>보이는 간판을 읽어 주세요</h3><p>지금 어디인지 모르겠어요. 건물 이름, 가게 이름, 전봇대 번호를 말해 주세요.</p></> : <><h3>새벽시 은하로 12</h3><p>한빛 도서관 옆</p><p><span className="wc-muted">위치 번호</span> <b className="tr-code" aria-label="다 바 일 이 삼 사 오 육 칠 팔">다바 1234 5678</b></p><p className={old ? 'cr-warn' : 'wc-muted'}>{old ? '20분 전 위치예요. 그 뒤로 움직였으면 둘레를 보고 말해 주세요.' : '방금 확인했어요 · 둘레 10m 안'}</p></>}</div>
        {!thumb && <><div><h4>말할 차례</h4><ol className="de-count"><li>무슨 일인지</li><li>어디인지</li><li>다친 사람이 몇 명인지</li></ol></div>
          <div className="wc-row"><button className="wc-btn is-outline" aria-expanded={text} onClick={() => setText(!text)}><Icon name="chat" size={18} />말하기 어려우면 문자로</button><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => setSay('119 앱을 열어요. 앱은 위치를 함께 보내요. (예시)')}>119 앱 열기</button></div>
          {text && <div className="ai-box"><div className="ai-ways" role="group" aria-label="무슨 일인가요?">{['불이 났어요', '사람이 쓰러졌어요', '갇혔어요'].map((x) => <button key={x} className="ai-chip" aria-pressed={x === what} onClick={() => setWhat(x)}>{x}</button>)}</div><p>{words}</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('문자 앱을 열어요. 보내기는 직접 눌러야 해요. (예시)')}>문자 앱에서 열기</button><button className="wc-btn is-outline" onClick={async () => setSay(await copyText(words) ? '글을 복사했어요. 119로 보내세요.' : '복사하지 못했어요. 글을 길게 눌러 복사하세요.')}><Icon name="content_copy" size={18} />복사</button></div></div>}
          <p className="wc-muted">이 화면은 신고를 돕기만 해요. 전화하거나 문자를 보내야 신고가 돼요.</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 응급처치 따라 하기 ── */

const AID = {
  cpr: { name: '숨을 안 쉬어요', steps: ['어깨를 두드리며 크게 불러요', '119에 전화하고 스피커를 켜요', '가슴 한가운데 아래쪽에 두 손을 겹쳐요', '박자에 맞춰 5cm 깊이로 눌러요'] },
  choke: { name: '목에 걸렸어요', steps: ['기침을 할 수 있으면 계속하게 해요', '119에 전화해요', '몸을 숙이게 하고 등을 5번 두드려요', '안 나오면 배꼽 위를 5번 밀어 올려요. 한 살이 안 된 아기는 배를 누르지 않아요'] },
} as const;

/** 119를 부르고 박자에 맞춰 누른다. 1분에 110번이고 2분마다 바꿔 하라고 알린다. */
export function FirstAidSteps({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { if (s === 'swap') { setKind('cpr'); setAt(3); setCount(218); setOn(true); } else { setAt(0); setCount(0); setOn(false); } });
  const [kind, setKind] = useState<keyof typeof AID>('cpr');
  const [at, setAt] = useState(thumb ? 3 : 0);
  const [on, setOn] = useState(false);
  const [count, setCount] = useState(thumb ? 24 : 0);
  const [say, setSay] = useState('');
  const steps = AID[kind].steps;
  const press = kind === 'cpr' && at === 3;
  useTick(on && press && !thumb, 60000 / 110, () => setCount((n) => n + 1));
  useEffect(() => { if (count && count % 220 === 0) setSay('2분이 됐어요. 옆 사람과 바꿔 누르세요.'); }, [count]);
  const go = (n: number) => { setAt(n); setOn(false); setSay(''); };
  return (
    <States demo={demo} thumb={thumb} more={{ swap: '바꿔 할 때' }} show={{ offline: null }}>
      <div className="wc ai">
        {!thumb && <><Call sub="먼저 전화하고, 119가 하는 말을 따르세요" onPress={() => setSay('119에 전화를 걸어요. (예시)')} />
          <div className="ai-ways" role="group" aria-label="어떤가요?">{(Object.keys(AID) as (keyof typeof AID)[]).map((k) => <button key={k} className="ai-chip" aria-pressed={k === kind} onClick={() => { setKind(k); go(0); setCount(0); }}>{AID[k].name}</button>)}</div></>}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 없어도 볼 수 있어요" text="저장해 둔 안내예요." />}
        <div className="tr-do" aria-live="polite"><p className="wc-muted">{steps.length}가지 가운데 {at + 1}번째</p><h3>{steps[at]}</h3></div>
        {press && <div className="tr-beat" data-on={on || undefined}><span className="tr-pulse" aria-hidden="true"><b key={count}>{count % 30 || (count ? 30 : 0)}</b></span><div className="ai-grow"><p role="timer" aria-live="off"><b>{count}번 눌렀어요</b></p><p className="wc-muted">1분에 110번 박자 · 2분마다 바꿔요</p></div>{!thumb && <button className="wc-btn is-filled tr-tall" onClick={() => setOn(!on)}><Icon name={on ? 'pause' : 'play_arrow'} size={20} />{on ? '박자 멈추기' : count ? '이어서 하기' : '박자 켜기'}</button>}</div>}
        {!thumb && <><div className="wc-row">{at < steps.length - 1 && <button className="wc-btn is-filled tr-tall" onClick={() => go(at + 1)}>했어요, 다음</button>}{at > 0 && <button className="wc-btn is-outline tr-tall" onClick={() => go(at - 1)}>앞으로</button>}</div>
          <p className="wc-muted">{kind === 'cpr' ? '숨을 쉬거나 구급대원이 오면 멈춰요. 자동심장충격기가 오면 켜고 그 말을 따라요.' : '정신을 잃으면 눕히고 가슴 누르기로 바꿔요.'}</p></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 더위와 먼지 단계 ── */

const HEAT = { name: '더위', unit: '체감 34℃', at: 2, from: '별빛 관측소, 오후 1시', names: ['보통', '주의보', '경보', '중대경보'], doing: ['평소처럼 지내요', '오후 2시부터 5시까지 바깥일을 줄여요', '바깥일을 멈추고 시원한 곳으로 가요', '나가지 말고 이웃의 안부를 살펴요'], weak: '어르신과 아이는 한 시간마다 물을 마시게 해요.' };
const DUST = { name: '초미세먼지', unit: '42㎍/㎥', at: 3, from: '새벽 측정소, 오후 1시', names: ['좋음', '보통', '나쁨', '매우 나쁨'], doing: ['창문을 열어도 좋아요', '평소처럼 지내요', '오래 뛰지 말고 마스크를 써요', '나가지 말고 창문을 닫아요'], weak: '천식이 있으면 약을 챙기고 숨이 차면 바로 쉬어요.' };

/** 할 일과 단계 이름을 숫자보다 먼저 쓴다. 단계는 색, 이름, 몇 번째 칸으로 함께 보인다. */
export function HazardLevel({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState<'heat' | 'dust'>('dust');
  const h = kind === 'heat' ? HEAT : DUST;
  const at = demo.is('top') ? 4 : h.at;
  const none = demo.is('none');
  const unit = demo.is('top') ? (kind === 'heat' ? '체감 39℃' : '88㎍/㎥') : h.unit;
  return (
    <States demo={demo} thumb={thumb} more={{ top: '가장 높음', none: '값이 없음', old: '오래된 값' }} show={{ loading: <Loading what="단계" title="오늘 단계" shape="tiles" />, offline: null, error: <LoadError what="단계를" heading="오늘 단계" retry={demo.back} /> }}>
      <div className="wc ai">
        {!thumb && <div className="ai-ways" role="group" aria-label="무엇을 볼까요?"><button className="ai-chip" aria-pressed={kind === 'dust'} onClick={() => setKind('dust')}>먼지</button><button className="ai-chip" aria-pressed={kind === 'heat'} onClick={() => setKind('heat')}>더위</button></div>}
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오후 1시에 받은 값이에요. 지금은 다를 수 있어요." />}
        {none ? <Message icon="help" title="지금 값을 모르겠어요" text="측정소가 쉬고 있어요. 좋다는 뜻은 아니에요. 가까운 새벽 측정소를 볼 수 있어요." action="가까운 곳 보기" onAction={demo.back} /> : <>
          <div aria-live="polite"><p className="wc-muted">{h.name}</p><h3 className="ci-left">{h.names[at - 1]}</h3><p className="tr-big">{h.doing[at - 1]}</p></div>
          <ol className="tr-levels" aria-label={`네 단계 가운데 ${at}번째, ${h.names[at - 1]}`}>{h.names.map((n, i) => <li key={n} data-on={i < at || undefined} data-level={at} aria-hidden="true"><i /><span>{i === at - 1 ? <b>{n}</b> : n}</span></li>)}</ol>
          {!thumb && <><p>{h.weak}</p><p className={demo.is('old') ? 'cr-warn' : 'wc-muted'}>{unit} · {demo.is('old') ? '3시간 전에 잰 값이에요. 지금은 다를 수 있어요.' : `${h.from}에 잰 값`}</p></>}</>}
      </div>
    </States>
  );
}

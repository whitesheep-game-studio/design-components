import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import { josa } from './josa';
import { Message, States, useDemoState } from './States';
import './common.css';
import './game.css';
import './battle.css';

/*
 * WSDS 1.4.0 명세 가운데 게임 10종의 공통 예제.
 * 이름·숫자는 만든 예시다. 재화·보상·뽑기 결과는 서버가 정하고 저장한 값만 보인다.
 */
type P = { thumb?: boolean };
const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const HAND: { name: string; cost: number; icon: IconName; text: string }[] = [
  { name: '베기', cost: 1, icon: 'swords', text: '적 하나에게 6 피해를 줘요.' }, { name: '막기', cost: 1, icon: 'shield', text: '이번 차례에 피해를 5 막아요.' }, { name: '불꽃', cost: 2, icon: 'local_fire_department', text: '적 모두에게 8 피해를 주고 1턴 불태워요.' }, { name: '회복', cost: 3, icon: 'favorite', text: '체력을 12 채워요.' },
];
/** 누르면 고르기만 하고, 내기는 따로 누른다. 비용이 모자라면 까닭을 쓴다. */
export function HandCards(_: P = {}) {
  const [hand, setHand] = useState([0, 1, 2, 3]);
  const [at, setAt] = useState<number | null>(2);
  const [left, setLeft] = useState(3);
  const [say, setSay] = useState('');
  const c = at === null ? null : HAND[at];
  const play = () => { if (!c || c.cost > left) return; setLeft(left - c.cost); setHand(hand.filter((x) => x !== at)); setSay(`${c.name} 카드를 냈어요. 비용이 ${left - c.cost} 남았어요.`); setAt(null); };
  return (
    <div className="wc gm bt">
      <div className="gm-head"><span><Icon name="bolt" size={20} filled />남은 비용 <b>{left} / 3</b></span><button className="wc-btn is-text" onClick={() => { setHand([0, 1, 2, 3]); setLeft(3); setAt(null); setSay('새 차례예요. 카드 4장을 뽑았어요.'); }}>차례 끝내기</button></div>
      <div className="bt-read" role="status">{c ? <><b>{c.name} · 비용 {c.cost}</b><p>{c.text}</p>{c.cost > left && <p className="wc-error">비용이 {c.cost - left} 모자라요.</p>}</> : <p>{say || '낼 카드를 골라 주세요.'}</p>}</div>
      <div className="bt-hand" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button', orientation: 'both', loop: false })} role="group" aria-label={`손에 든 카드 ${hand.length}장`}>
        {hand.map((i) => <button key={i} aria-pressed={at === i} data-poor={HAND[i].cost > left || undefined} aria-label={`${HAND[i].name}, 비용 ${HAND[i].cost}${HAND[i].cost > left ? ', 비용 모자람' : ''}`} onClick={() => setAt(at === i ? null : i)}><i>{HAND[i].cost}</i><Icon name={HAND[i].icon} size={32} filled /><b>{HAND[i].name}</b></button>)}
        {!hand.length && <p className="wc-muted">카드를 모두 냈어요.</p>}
      </div>
      <button className="wc-btn is-filled is-wide" disabled={!c || c.cost > left} onClick={play}>카드 내기</button>
    </div>
  );
}

const ORDER: { name: string; foe?: boolean; icon: IconName }[] = [{ name: '하루', icon: 'face' }, { name: '늑대', foe: true, icon: 'pets' }, { name: '민지', icon: 'face' }, { name: '골렘', foe: true, icon: 'smart_toy' }, { name: '도윤', icon: 'face' }];
/** 지금 차례를 맨 앞에 크게. 편은 색과 함께 글자로 쓴다. */
export function TurnOrder(_: P = {}) {
  const [list, setList] = useState(ORDER);
  const [round, setRound] = useState(2);
  const [say, setSay] = useState('');
  const next = () => { setList([...list.slice(1), list[0]]); if (list[1].name === ORDER[0].name) setRound(round + 1); setSay(`${list[1].name} 차례예요.`); };
  const late = () => { const n = [...list]; [n[1], n[2]] = [n[2], n[1]]; setList(n); setSay(`${josa(n[2].name, '이/가')} 느려져서 한 칸 뒤로 갔어요.`); };
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>차례</h3><span className="wc-muted">{round}라운드</span></div>
      <ol className="bt-turn">{list.map((u, i) => <li key={u.name} data-foe={u.foe || undefined} aria-current={i === 0 || undefined}><i><Icon name={u.icon} size={i ? 28 : 40} filled /></i><b>{u.name}</b><small>{i === 0 ? '지금' : u.foe ? '상대' : '우리'}</small></li>)}</ol>
      <div className="wc-row"><button className="wc-btn is-filled" onClick={next}>차례 넘기기</button><button className="wc-btn is-outline" onClick={late}>다음 차례 늦추기</button></div>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

type Gear = { name: string; atk: number; def: number };
const SLOTS: { name: string; icon: IconName; list: Gear[] }[] = [
  { name: '무기', icon: 'swords', list: [{ name: '나무 검', atk: 4, def: 0 }, { name: '강철 검', atk: 9, def: 0 }, { name: '가벼운 단검', atk: 6, def: 1 }] },
  { name: '방패', icon: 'shield', list: [{ name: '둥근 방패', atk: 0, def: 5 }] }, { name: '머리', icon: 'sports_motorsports', list: [{ name: '털모자', atk: 0, def: 2 }] }, { name: '장신구', icon: 'diamond', list: [{ name: '붉은 구슬', atk: 2, def: 0 }] },
];
/** 부위를 누르면 그 부위에 낄 것만 보인다. 끼기 전에 능력 차이를 글자로 쓴다. */
export function EquipmentSlots(_: P = {}) {
  const [on, setOn] = useState<(number | null)[]>([0, 0, 0, null]);
  const [at, setAt] = useState(0);
  const [say, setSay] = useState('');
  const sum = (k: 'atk' | 'def') => on.reduce<number>((s, g, i) => s + (g === null ? 0 : SLOTS[i].list[g][k]), 0);
  const now = on[at] === null ? { atk: 0, def: 0 } : SLOTS[at].list[on[at]!];
  const wear = (g: number | null) => { setOn(on.map((x, i) => (i === at ? g : x))); setSay(g === null ? `${josa(SLOTS[at].name, '을/를')} 비웠어요.` : `${josa(SLOTS[at].list[g].name, '을/를')} 꼈어요.`); };
  const diff = (n: string, d: number) => d !== 0 && <em data-up={d > 0}>{n} {Math.abs(d)} {d > 0 ? '오름 ▲' : '내림 ▼'}</em>;
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>장비</h3><span>공격 <b>{sum('atk')}</b> · 방어 <b>{sum('def')}</b></span></div>
      <div className="bt-slots" role="group" aria-label="부위">{SLOTS.map((s, i) => <button key={s.name} aria-pressed={at === i} data-empty={on[i] === null || undefined} onClick={() => setAt(i)}><Icon name={on[i] === null ? 'add' : s.icon} size={28} /><small>{s.name}</small><b>{on[i] === null ? '비어 있음' : s.list[on[i]!].name}</b></button>)}</div>
      <h4>{SLOTS[at].name}에 낄 수 있는 것</h4>
      <ul className="gm-plain bt-gear">{SLOTS[at].list.map((g, i) => <li key={g.name}><span><b>{g.name}</b>{on[at] !== i && <>{diff('공격', g.atk - now.atk)}{diff('방어', g.def - now.def)}</>}</span><button className={`wc-btn ${on[at] === i ? 'is-outline' : 'is-tonal'}`} aria-label={`${g.name} ${on[at] === i ? '빼기' : '끼기'}`} onClick={() => wear(on[at] === i ? null : i)}>{on[at] === i ? '빼기' : '끼기'}</button></li>)}</ul>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const GOODS: { name: string; cost: number; icon: IconName; left: number }[] = [{ name: '열쇠 3개', cost: 120, icon: 'key', left: 2 }, { name: '회복약', cost: 40, icon: 'science', left: 5 }, { name: '겨울 모자', cost: 900, icon: 'ac_unit', left: 1 }, { name: '지도 조각', cost: 80, icon: 'map', left: 0 }];
/** 사기 전에 남는 재화를 보이고 확인을 받는다. 다 산 것도 자리에 둔다. */
export function ShopGrid(_: P = {}) {
  const [coin, setCoin] = useState(350);
  const [left, setLeft] = useState(GOODS.map((g) => g.left));
  const [at, setAt] = useState<number | null>(0);
  const [say, setSay] = useState('');
  const g = at === null ? null : GOODS[at];
  const buy = () => { if (!g || at === null) return; setCoin(coin - g.cost); setLeft(left.map((n, i) => (i === at ? n - 1 : n))); setSay(`${josa(g.name, '을/를')} 샀어요.`); setAt(null); };
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>상점</h3><span><Icon name="paid" size={20} filled />{coin}</span></div>
      <p className="wc-muted">내일 0시에 새 상품으로 바뀌어요.</p>
      <div className="bt-shop" role="group" aria-label="상품">{GOODS.map((x, i) => <button key={x.name} disabled={!left[i]} aria-pressed={at === i} onClick={() => { setAt(i); setSay(''); }}><Icon name={x.icon} size={36} filled /><b>{x.name}</b>{left[i] ? <><span><Icon name="paid" size={16} filled />{x.cost}</span><small>{left[i]}개 남음</small></> : <small>다 샀어요</small>}</button>)}</div>
      <div className="bt-read" role="status">{g ? (coin >= g.cost ? <><b>{josa(g.name, '을/를')} 살까요?</b><p>사고 나면 {josa(String(coin - g.cost), '이/가')} 남아요.</p></> : <><b>{g.name}</b><p className="wc-error">{josa(String(g.cost - coin), '이/가')} 모자라요.</p></>) : <p>{say || '상품을 골라 주세요.'}</p>}</div>
      <button className="wc-btn is-filled is-wide" disabled={!g || coin < g.cost} onClick={buy}>사기</button>
    </div>
  );
}

const DRAW: { name: string; rank: number; icon: IconName; state: 'new' | 'dup' | '' }[] = [{ name: '은빛 늑대', rank: 5, icon: 'pets', state: 'new' }, { name: '나무 방패', rank: 3, icon: 'shield', state: 'dup' }, { name: '바람 부츠', rank: 4, icon: 'air', state: 'new' }, { name: '작은 등불', rank: 3, icon: 'lightbulb', state: 'dup' }, { name: '얼음 반지', rank: 4, icon: 'ac_unit', state: '' }, { name: '여행 가방', rank: 3, icon: 'backpack', state: 'new' }];
/** 연출은 건너뛸 수 있고 등급은 글자로 쓴다. 확률을 같은 화면에서 본다. */
export function GachaResult({ thumb = false }: P = {}) {
  const [n, setN] = useState(() => (thumb || calm() ? DRAW.length : 0));
  const [odds, setOdds] = useState(false);
  useEffect(() => { if (n >= DRAW.length) return; const t = setTimeout(() => setN(n + 1), 450); return () => clearTimeout(t); }, [n]);
  const all = n >= DRAW.length;
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>뽑기 결과</h3>{!all && <button className="wc-btn is-text" onClick={() => setN(DRAW.length)}>건너뛰기</button>}</div>
      <ul className="gm-plain bt-draw">{DRAW.map((d, i) => <li key={d.name} data-rank={i < n ? d.rank : undefined}>{i < n ? <><small>{d.rank}성</small><Icon name={d.icon} size={40} filled /><b>{d.name}</b><em>{d.state === 'new' ? '새로 얻음' : d.state === 'dup' ? '조각 20개로' : '\u00a0'}</em></> : <Icon name="question_mark" size={40} />}</li>)}</ul>
      <p className="wc-visually-hidden" role="status">{all ? '6개를 모두 보였어요. 5성 은빛 늑대를 새로 얻었어요.' : ''}</p>
      <button className="wc-btn is-text" aria-expanded={odds} onClick={() => setOdds(!odds)}>나올 확률 보기</button>
      {odds && <p className="bt-read">5성 2% · 4성 18% · 3성 80%<br />앞으로 48번 안에 5성이 꼭 나와요.</p>}
      <button className="wc-btn is-filled is-wide" disabled={!all}>확인</button>
    </div>
  );
}

const PASS: { free: [IconName, string]; plus: [IconName, string] }[] = [{ free: ['paid', '동전 50'], plus: ['key', '열쇠 1'] }, { free: ['science', '회복약'], plus: ['diamond', '보석 20'] }, { free: ['paid', '동전 80'], plus: ['ac_unit', '눈꽃 모자'] }, { free: ['key', '열쇠 1'], plus: ['diamond', '보석 30'] }, { free: ['backpack', '가방 칸'], plus: ['pets', '흰 여우'] }];
/** 지금 단계가 보이게 옮겨 연다. 받을 것은 한 번에 받는다. */
export function SeasonPass({ thumb = false }: P = {}) {
  const now = 3;
  const [got, setGot] = useState([1]);
  const [say, setSay] = useState('');
  const rail = useRef<HTMLOListElement>(null);
  useEffect(() => { const r = rail.current; const el = r?.children[now - 1] as HTMLElement | undefined; if (r && el && !thumb) r.scrollLeft = el.offsetLeft - r.offsetLeft - 80; }, [thumb]);
  const ready = [1, 2, 3].filter((x) => !got.includes(x));
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>겨울 시즌</h3><span className="wc-muted">1월 31일에 끝나요</span></div>
      <div><b>{now}단계</b> <span className="wc-muted">다음까지 40 / 100점</span><div className="gm-bar" role="progressbar" aria-label="다음 단계까지" aria-valuenow={40}><i style={{ width: '40%' }} /></div></div>
      <ol className="gm-plain bt-pass" ref={rail} tabIndex={0} aria-label="단계별 보상">{PASS.map((p, i) => {
        const lv = i + 1; const has = got.includes(lv); const can = lv <= now && !has;
        return <li key={lv} data-now={lv === now || undefined}><b>{lv}단계</b><div data-can={can || undefined}><Icon name={p.free[0]} size={28} filled /><span>{p.free[1]}</span><small>{has ? '✓ 받음' : can ? '받을 수 있음' : '잠김'}</small></div><div data-lock><Icon name={p.plus[0]} size={28} filled /><span>{p.plus[1]}</span><small><Icon name="lock" size={12} />유료</small></div></li>;
      })}</ol>
      <button className="wc-btn is-filled is-wide" disabled={!ready.length} onClick={() => { setGot([1, 2, 3]); setSay('보상 2개를 받았어요.'); }}>{ready.length ? `${ready.length}개 모두 받기` : '받을 보상이 없어요'}</button>
      <p className="wc-muted" role="status">{say || '유료를 열면 지난 단계 보상도 받아요. 시즌이 끝나면 받지 못해요.'}</p>
    </div>
  );
}

const HEROES: { name: string; role: string; icon: IconName; text: string; stat: number[]; lock?: string }[] = [
  { name: '하루', role: '검사', icon: 'swords', text: '가까이에서 싸워요. 처음 하는 분께 맞아요.', stat: [4, 4, 2] }, { name: '민지', role: '궁수', icon: 'my_location', text: '멀리서 빠르게 맞혀요.', stat: [3, 2, 5] }, { name: '도윤', role: '치료사', icon: 'favorite', text: '우리 편의 체력을 채워요.', stat: [1, 3, 3] }, { name: '서아', role: '마법사', icon: 'wand_stars', text: '한 번에 여럿을 맞혀요.', stat: [5, 1, 2], lock: '3장을 끝내면 열려요.' },
];
/** 누르면 설명만 바뀌고 정하기를 눌러야 확정한다. 잠긴 까닭도 보인다. */
export function CharacterSelect(_: P = {}) {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<number | null>(null);
  const h = HEROES[at];
  return (
    <div className="wc gm bt">
      <div className="bt-hero"><i aria-hidden="true"><Icon name={h.icon} size={72} filled /></i><div><h3>{h.name}</h3><p className="wc-muted">{h.role}</p><p>{h.text}</p></div></div>
      <dl className="bt-stat">{['공격', '방어', '빠르기'].map((s, i) => <div key={s}><dt>{s}</dt><dd aria-label={`5칸 가운데 ${h.stat[i]}칸`}>{[1, 2, 3, 4, 5].map((n) => <i key={n} data-on={n <= h.stat[i] || undefined} />)}</dd></div>)}</dl>
      <div className="bt-pick" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button', orientation: 'both', loop: false })} role="group" aria-label="캐릭터">{HEROES.map((x, i) => <button key={x.name} aria-pressed={at === i} data-lock={!!x.lock || undefined} aria-label={`${x.name}, ${x.role}${x.lock ? ', 잠김' : ''}${done === i ? ', 정함' : ''}`} onClick={() => setAt(i)}><Icon name={x.lock ? 'lock' : x.icon} size={28} filled /><b>{x.name}</b></button>)}</div>
      <button className="wc-btn is-filled is-wide" disabled={!!h.lock || done === at} onClick={() => setDone(at)}>{done === at ? '정했어요' : `${josa(h.name, '으로/로')} 정하기`}</button>
      <p className="wc-muted" role="status">{h.lock ?? (done === at ? `${josa(h.name, '으로/로')} 시작해요.` : '나중에 마을에서 바꿀 수 있어요.')}</p>
    </div>
  );
}

const TALK: { who: string; text: string; mine?: boolean }[] = [{ who: '할머니', text: '눈이 많이 오는구나. 먼 길을 왔니?' }, { who: '할머니', text: '난로 앞에 앉으렴.' }, { who: '나', text: '산 너머 마을을 찾고 있어요.', mine: true }, { who: '할머니', text: '그 길은 어제 눈에 막혔단다.' }, { who: '길잡이', text: '강을 따라가면 하루 만에 갈 수 있어.' }];
/** 가장 최근 대사가 보이게 연다. 고른 답은 표시하고 고르지 않은 답은 보이지 않는다. */
export function DialogueLog({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const list = useRef<HTMLOListElement>(null);
  const [say, setSay] = useState('');
  const [open, setOpen] = useState(true);
  const again = useRef<HTMLButtonElement>(null);
  const shut = () => { setOpen(false); setSay(''); setTimeout(() => again.current?.focus()); };
  const down = () => { if (list.current) list.current.scrollTop = list.current.scrollHeight; };
  useEffect(down, [open]);
  if (!open) return <div className="wc gm bt"><button ref={again} className="wc-btn is-outline" onClick={() => { setOpen(true); setTimeout(() => list.current?.focus()); }}><Icon name="chat_bubble" size={18} />지난 대사 보기</button></div>;
  return (
    <States demo={demo} thumb={thumb} show={{
        empty: <Message icon="chat_bubble" heading="지난 대사" title="아직 나눈 대사가 없어요" text="이야기를 시작하면 지나간 대사를 여기서 다시 볼 수 있어요." />,
      }}>
      <div className="wc gm bt" onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } }}>
        <div className="gm-head"><h3>지난 대사</h3><button className="wc-icon-btn" aria-label="닫기" onClick={shut}><Icon name="close" /></button></div>
        <ol className="gm-plain bt-log" ref={list} tabIndex={0} aria-label="지난 대사">{TALK.map((t, i) => <li key={i} data-mine={t.mine || undefined}>{TALK[i - 1]?.who !== t.who && <b>{t.who}{t.mine && <small>내가 고른 답</small>}</b>}<div><p>{t.text}</p>{!t.mine && <button className="wc-icon-btn" aria-label={`${t.text} 다시 듣기`} onClick={() => setSay(`${t.who}의 대사를 다시 들어요.`)}><Icon name="volume_up" size={20} /></button>}</div></li>)}</ol>
        <div className="gm-head"><span className="wc-muted" role="status">{say}</span><button className="wc-btn is-tonal" onClick={down}><Icon name="arrow_downward" size={18} />맨 아래로</button></div>
      </div>
    </States>
  );
}

type Hit = { id: number; text: string; kind: 'hit' | 'crit' | 'heal' | 'miss'; x: number };
/** 숫자와 함께 기호와 글자로 종류를 쓴다. 한꺼번에 맞으면 합쳐 보인다. */
export function DamageNumber({ thumb = false }: P = {}) {
  const [hits, setHits] = useState<Hit[]>(thumb ? [{ id: 1, text: '−24', kind: 'hit', x: 30 }, { id: 2, text: '치명타! −86', kind: 'crit', x: 52 }, { id: 3, text: '+12', kind: 'heal', x: 76 }] : []);
  const [on, setOn] = useState(true);
  const [hp, setHp] = useState(200);
  const id = useRef(10);
  const pop = (kind: Hit['kind'], text: string, d: number) => {
    setHp(Math.max(0, Math.min(200, hp + d)));
    if (!on) return;
    const h = { id: id.current++, text, kind, x: 30 + ((id.current * 17) % 40) };
    setHits((x) => [...x.slice(-4), h]); setTimeout(() => setHits((x) => x.filter((y) => y.id !== h.id)), 1000);
  };
  return (
    <div className="wc gm bt">
      <div className="bt-field"><Icon name="smart_toy" size={96} filled />{hits.map((h) => <b key={h.id} aria-hidden="true" data-kind={h.kind} data-still={thumb || undefined} style={{ left: `${h.x}%` }}>{h.text}</b>)}</div>
      <p role="status">골렘 체력 {hp} / 200</p>
      <div className="wc-row">
        <button className="wc-btn is-tonal" onClick={() => pop('hit', '−24', -24)}>때리기</button><button className="wc-btn is-tonal" onClick={() => pop('crit', '치명타! −86', -86)}>치명타</button><button className="wc-btn is-tonal" onClick={() => pop('hit', '5번 −60', -60)}>한꺼번에</button><button className="wc-btn is-tonal" onClick={() => pop('miss', '빗나감', 0)}>빗나감</button><button className="wc-btn is-tonal" onClick={() => pop('heal', '+12', 12)}>회복</button>
      </div>
      <label className="bt-opt"><input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />숫자 보이기</label>
    </div>
  );
}

/** 이기면 다음, 지면 다시를 주 단추로 둔다. 지면 도움이 될 한 가지를 알린다. */
export function BattleResult(_: P = {}) {
  const [win, setWin] = useState(true);
  return (
    <div className="wc gm bt bt-end">
      <div role="status"><h3>{win ? '이겼어요' : '조금만 더!'}</h3>
        <p className="bt-stars" role="img" aria-label={`별 3개 가운데 ${win ? 2 : 0}개`}>{[1, 2, 3].map((n) => <Icon key={n} name="star" size={44} filled={win && n < 3} />)}</p></div>
      <dl className="bt-rec"><div><dt>시간</dt><dd>1분 42초{win && <em>8초 빨라짐</em>}</dd></div><div><dt>점수</dt><dd>{win ? '3,240' : '1,860'}{win && <em>새 최고 기록</em>}</dd></div></dl>
      {win ? <ul className="gm-plain bt-got" aria-label="얻은 것"><li><Icon name="paid" filled />동전 120</li><li><Icon name="key" filled />열쇠 1</li></ul> : <p className="bt-read"><b>이렇게 해 보세요</b><br />붉은 원이 보이면 옆으로 피할 수 있어요.</p>}
      <button className="wc-btn is-filled is-wide">{win ? '다음 단계' : '다시 하기'}</button>
      <div className="wc-row"><button className="wc-btn is-text">{win ? '다시 하기' : '장비 바꾸기'}</button><button className="wc-btn is-text">나가기</button></div>
      <button className="wc-btn is-outline" onClick={() => setWin(!win)}>{win ? '진 모습 보기' : '이긴 모습 보기'}</button>
    </div>
  );
}

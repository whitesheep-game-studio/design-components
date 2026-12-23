import{t as e}from"./index-BSDX7QxL.js";var t=new Map(Object.entries(Object.assign({"./ActionDialog.tsx":`import { useState } from 'react';
import { useOverlay } from './a11y';
import './patterns.css';
export type ActionProps = {
  thumb?: boolean;
  onChange?: (value: string) => void;
  title?: string;
  trigger?: string;
  actions?: string[];
};
export function ActionDialog({
  thumb = false,
  onChange,
  title,
  trigger,
  actions,
  className,
}: ActionProps & { className: string }) {
  const [open, show] = useState(thumb);
  const [result, setResult] = useState('');
  const overlay = useOverlay<HTMLElement>(open, () => show(false));
  return (
    <div className={'ws-pattern ' + className}>
      <button type="button" className="primary" onClick={() => show(true)}>
        {trigger}
      </button>
      <output>{result}</output>
      {open && (
        <div
          className="shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) show(false);
          }}
        >
          <article role="dialog" aria-modal="true" aria-label={title} {...overlay}>
            <strong>{title}</strong>
            <div className="row">
              <button type="button" onClick={() => show(false)}>
                취소
              </button>
              {actions?.map((label, i) => (
                <button
                  type="button"
                  className={i === actions.length - 1 ? 'primary' : ''}
                  key={label}
                  onClick={() => {
                    setResult(label + ' 선택');
                    onChange?.(label);
                    show(false);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
`,"./Icon.tsx":`import { icons } from './icons.generated';

export type IconName = keyof typeof icons;
export type IconProps = {
  name: IconName;
  /** 한 변 길이(px). 기본 24. */
  size?: number;
  /** 채운 모양. 선택된 탭·찜처럼 "켜진" 상태에 쓴다. */
  filled?: boolean;
  /** 주면 이미지로 읽힌다. 없으면 장식으로 숨긴다. */
  title?: string;
  className?: string;
};

/** Material Symbols 아이콘. 색은 글자색(currentColor)을 따른다. */
export function Icon({ name, size = 24, filled = false, title, className }: IconProps) {
  return (
    <svg
      className={\`ws-icon\${className ? \` \${className}\` : ''}\`}
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <path d={icons[name][filled ? 1 : 0]} />
    </svg>
  );
}
`,"./SelectionPanel.tsx":`import { useState, type ReactNode } from 'react';
import './patterns.css';

export type PanelProps = {
  options?: { label: string; content: ReactNode }[];
  onChange?: (value: string) => void;
  thumb?: boolean;
};

export function SelectionPanel({
  options,
  onChange,
  className,
  vertical = false,
}: Required<Pick<PanelProps, 'options'>> & PanelProps & { className: string; vertical?: boolean }) {
  const [index, setIndex] = useState(0);
  const selected = options[index] ?? options[0];
  return (
    <div className={'ws-pattern ' + className}>
      <div className={vertical ? 'split' : undefined}>
        <nav className={vertical ? 'rail' : undefined}>
          {options.map((option, i) => (
            <button
              type="button"
              key={option.label}
              aria-pressed={selected === option}
              onClick={() => {
                setIndex(i);
                onChange?.(option.label);
              }}
            >
              {option.label}
            </button>
          ))}
        </nav>
        <article aria-live="polite">{selected?.content}</article>
      </div>
    </div>
  );
}
`,"./a11y.ts":`import { useEffect, useRef } from 'react';
import type { KeyboardEvent, RefObject } from 'react';

export const FOCUSABLE =
  'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex]:not([tabindex="-1"])';

/**
 * 겹쳐 뜨는 것(대화상자·시트·메뉴) 공통 동작.
 * 열리면 안쪽 첫 요소로 초점을 옮기고, Tab 은 안에서만 돌며, Esc 로 닫고, 닫히면 부른 곳으로 초점을 돌려준다.
 * 반환한 ref 와 onKeyDown 을 겹쳐 뜨는 요소에 붙인다.
 */
export function useOverlay<T extends HTMLElement>(
  open: boolean,
  onClose: () => void,
  options: { trap?: boolean; initialFocus?: string } = {},
): { ref: RefObject<T | null>; onKeyDown: (event: KeyboardEvent) => void } {
  const ref = useRef<T | null>(null);
  const { trap = true, initialFocus } = options;
  useEffect(() => {
    const root = ref.current;
    // inert 안(카탈로그 축소 미리보기 등)에서는 초점을 건드리지 않는다.
    if (!open || !root || root.closest('[inert]')) return;
    const previous = document.activeElement as HTMLElement | null;
    const target = (initialFocus ? root.querySelector<HTMLElement>(initialFocus) : null) ?? root.querySelector<HTMLElement>(FOCUSABLE) ?? root;
    target.focus({ preventScroll: true });
    return () => {
      const active = document.activeElement;
      if (previous?.isConnected && (!active || active === document.body || root.contains(active))) previous.focus({ preventScroll: true });
    };
  }, [open, initialFocus]);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }
    if (!trap || event.key !== 'Tab' || !ref.current) return;
    const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!items.length) { event.preventDefault(); return; }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };
  return { ref, onKeyDown };
}

/**
 * 화살표 키로 형제 사이 초점 이동(탭 목록·메뉴·세그먼트·툴바·트리).
 * onKeyDown 에서 부른다. selector 는 이동 대상(예: '[role="tab"]').
 */
export function rovingKeyDown(
  event: KeyboardEvent,
  options: { selector: string; orientation?: 'horizontal' | 'vertical' | 'both'; loop?: boolean; onMove?: (element: HTMLElement, index: number) => void },
): void {
  const { selector, orientation = 'horizontal', loop = true, onMove } = options;
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(el => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true');
  if (!items.length) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  const horizontal = orientation !== 'vertical';
  const vertical = orientation !== 'horizontal';
  let next = -1;
  if ((horizontal && event.key === 'ArrowRight') || (vertical && event.key === 'ArrowDown')) next = current + 1;
  else if ((horizontal && event.key === 'ArrowLeft') || (vertical && event.key === 'ArrowUp')) next = current - 1;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = items.length - 1;
  else return;
  if (next < 0) next = loop ? items.length - 1 : 0;
  if (next >= items.length) next = loop ? 0 : items.length - 1;
  event.preventDefault();
  items[next].focus();
  onMove?.(items[next], next);
}
`,"./common/Battle.tsx":`import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { josa } from './josa';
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
  const play = () => { if (!c || c.cost > left) return; setLeft(left - c.cost); setHand(hand.filter((x) => x !== at)); setSay(\`\${c.name} 카드를 냈어요. 비용이 \${left - c.cost} 남았어요.\`); setAt(null); };
  return (
    <div className="wc gm bt">
      <div className="gm-head"><span><Icon name="bolt" size={20} filled />남은 비용 <b>{left} / 3</b></span><button className="wc-btn is-text" onClick={() => { setHand([0, 1, 2, 3]); setLeft(3); setAt(null); setSay('새 차례예요. 카드 4장을 뽑았어요.'); }}>차례 끝내기</button></div>
      <div className="bt-read" role="status">{c ? <><b>{c.name} · 비용 {c.cost}</b><p>{c.text}</p>{c.cost > left && <p className="wc-error">비용이 {c.cost - left} 모자라요.</p>}</> : <p>{say || '낼 카드를 골라 주세요.'}</p>}</div>
      <div className="bt-hand" role="group" aria-label={\`손에 든 카드 \${hand.length}장\`}>
        {hand.map((i) => <button key={i} aria-pressed={at === i} data-poor={HAND[i].cost > left || undefined} aria-label={\`\${HAND[i].name}, 비용 \${HAND[i].cost}\${HAND[i].cost > left ? ', 비용 모자람' : ''}\`} onClick={() => setAt(at === i ? null : i)}><i>{HAND[i].cost}</i><Icon name={HAND[i].icon} size={32} filled /><b>{HAND[i].name}</b></button>)}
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
  const next = () => { setList([...list.slice(1), list[0]]); if (list[1].name === ORDER[0].name) setRound(round + 1); setSay(\`\${list[1].name} 차례예요.\`); };
  const late = () => { const n = [...list]; [n[1], n[2]] = [n[2], n[1]]; setList(n); setSay(\`\${josa(n[2].name, '이/가')} 느려져서 한 칸 뒤로 갔어요.\`); };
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
  const wear = (g: number | null) => { setOn(on.map((x, i) => (i === at ? g : x))); setSay(g === null ? \`\${josa(SLOTS[at].name, '을/를')} 비웠어요.\` : \`\${josa(SLOTS[at].list[g].name, '을/를')} 꼈어요.\`); };
  const diff = (n: string, d: number) => d !== 0 && <em data-up={d > 0}>{n} {Math.abs(d)} {d > 0 ? '오름 ▲' : '내림 ▼'}</em>;
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>장비</h3><span>공격 <b>{sum('atk')}</b> · 방어 <b>{sum('def')}</b></span></div>
      <div className="bt-slots" role="group" aria-label="부위">{SLOTS.map((s, i) => <button key={s.name} aria-pressed={at === i} data-empty={on[i] === null || undefined} onClick={() => setAt(i)}><Icon name={on[i] === null ? 'add' : s.icon} size={28} /><small>{s.name}</small><b>{on[i] === null ? '비어 있음' : s.list[on[i]!].name}</b></button>)}</div>
      <h4>{SLOTS[at].name}에 낄 수 있는 것</h4>
      <ul className="gm-plain bt-gear">{SLOTS[at].list.map((g, i) => <li key={g.name}><span><b>{g.name}</b>{on[at] !== i && <>{diff('공격', g.atk - now.atk)}{diff('방어', g.def - now.def)}</>}</span><button className={\`wc-btn \${on[at] === i ? 'is-outline' : 'is-tonal'}\`} aria-label={\`\${g.name} \${on[at] === i ? '빼기' : '끼기'}\`} onClick={() => wear(on[at] === i ? null : i)}>{on[at] === i ? '빼기' : '끼기'}</button></li>)}</ul>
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
  const buy = () => { if (!g || at === null) return; setCoin(coin - g.cost); setLeft(left.map((n, i) => (i === at ? n - 1 : n))); setSay(\`\${josa(g.name, '을/를')} 샀어요.\`); setAt(null); };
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
      <ul className="gm-plain bt-draw">{DRAW.map((d, i) => <li key={d.name} data-rank={i < n ? d.rank : undefined}>{i < n ? <><small>{d.rank}성</small><Icon name={d.icon} size={40} filled /><b>{d.name}</b><em>{d.state === 'new' ? '새로 얻음' : d.state === 'dup' ? '조각 20개로' : '\\u00a0'}</em></> : <Icon name="question_mark" size={40} />}</li>)}</ul>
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
      <button className="wc-btn is-filled is-wide" disabled={!ready.length} onClick={() => { setGot([1, 2, 3]); setSay('보상 2개를 받았어요.'); }}>{ready.length ? \`\${ready.length}개 모두 받기\` : '받을 보상이 없어요'}</button>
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
      <dl className="bt-stat">{['공격', '방어', '빠르기'].map((s, i) => <div key={s}><dt>{s}</dt><dd aria-label={\`5칸 가운데 \${h.stat[i]}칸\`}>{[1, 2, 3, 4, 5].map((n) => <i key={n} data-on={n <= h.stat[i] || undefined} />)}</dd></div>)}</dl>
      <div className="bt-pick" role="group" aria-label="캐릭터">{HEROES.map((x, i) => <button key={x.name} aria-pressed={at === i} data-lock={!!x.lock || undefined} aria-label={\`\${x.name}, \${x.role}\${x.lock ? ', 잠김' : ''}\${done === i ? ', 정함' : ''}\`} onClick={() => setAt(i)}><Icon name={x.lock ? 'lock' : x.icon} size={28} filled /><b>{x.name}</b></button>)}</div>
      <button className="wc-btn is-filled is-wide" disabled={!!h.lock || done === at} onClick={() => setDone(at)}>{done === at ? '정했어요' : \`\${josa(h.name, '으로/로')} 정하기\`}</button>
      <p className="wc-muted" role="status">{h.lock ?? (done === at ? \`\${josa(h.name, '으로/로')} 시작해요.\` : '나중에 마을에서 바꿀 수 있어요.')}</p>
    </div>
  );
}

const TALK: { who: string; text: string; mine?: boolean }[] = [{ who: '할머니', text: '눈이 많이 오는구나. 먼 길을 왔니?' }, { who: '할머니', text: '난로 앞에 앉으렴.' }, { who: '나', text: '산 너머 마을을 찾고 있어요.', mine: true }, { who: '할머니', text: '그 길은 어제 눈에 막혔단다.' }, { who: '길잡이', text: '강을 따라가면 하루 만에 갈 수 있어.' }];
/** 가장 최근 대사가 보이게 연다. 고른 답은 표시하고 고르지 않은 답은 보이지 않는다. */
export function DialogueLog(_: P = {}) {
  const list = useRef<HTMLOListElement>(null);
  const [say, setSay] = useState('');
  const down = () => { if (list.current) list.current.scrollTop = list.current.scrollHeight; };
  useEffect(down, []);
  return (
    <div className="wc gm bt">
      <div className="gm-head"><h3>지난 대사</h3><button className="wc-icon-btn" aria-label="닫기"><Icon name="close" /></button></div>
      <ol className="gm-plain bt-log" ref={list} tabIndex={0} aria-label="지난 대사">{TALK.map((t, i) => <li key={i} data-mine={t.mine || undefined}>{TALK[i - 1]?.who !== t.who && <b>{t.who}{t.mine && <small>내가 고른 답</small>}</b>}<div><p>{t.text}</p>{!t.mine && <button className="wc-icon-btn" aria-label={\`\${t.text} 다시 듣기\`} onClick={() => setSay(\`\${t.who}의 대사를 다시 들어요.\`)}><Icon name="volume_up" size={20} /></button>}</div></li>)}</ol>
      <div className="gm-head"><span className="wc-muted" role="status">{say}</span><button className="wc-btn is-tonal" onClick={down}><Icon name="arrow_downward" size={18} />맨 아래로</button></div>
    </div>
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
      <div className="bt-field"><Icon name="smart_toy" size={96} filled />{hits.map((h) => <b key={h.id} aria-hidden="true" data-kind={h.kind} data-still={thumb || undefined} style={{ left: \`\${h.x}%\` }}>{h.text}</b>)}</div>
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
        <p className="bt-stars" role="img" aria-label={\`별 3개 가운데 \${win ? 2 : 0}개\`}>{[1, 2, 3].map((n) => <Icon key={n} name="star" size={44} filled={win && n < 3} />)}</p></div>
      <dl className="bt-rec"><div><dt>시간</dt><dd>1분 42초{win && <em>8초 빨라짐</em>}</dd></div><div><dt>점수</dt><dd>{win ? '3,240' : '1,860'}{win && <em>새 최고 기록</em>}</dd></div></dl>
      {win ? <ul className="gm-plain bt-got" aria-label="얻은 것"><li><Icon name="paid" filled />동전 120</li><li><Icon name="key" filled />열쇠 1</li></ul> : <p className="bt-read"><b>이렇게 해 보세요</b><br />붉은 원이 보이면 옆으로 피할 수 있어요.</p>}
      <button className="wc-btn is-filled is-wide">{win ? '다음 단계' : '다시 하기'}</button>
      <div className="wc-row"><button className="wc-btn is-text">{win ? '다시 하기' : '장비 바꾸기'}</button><button className="wc-btn is-text">나가기</button></div>
      <button className="wc-btn is-outline" onClick={() => setWin(!win)}>{win ? '진 모습 보기' : '이긴 모습 보기'}</button>
    </div>
  );
}
`,"./common/Biz.tsx":`import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { josa } from './josa';
import './common.css';
import './biz.css';

/*
 * WSDS 1.5.0 업무 시스템 16종 가운데 사람·문서·설정 8종.
 * 이름과 값은 모두 만든 예시다. 결재·권한 판단은 화면이 아니라 서버가 한다.
 */
type P = { thumb?: boolean };

/** 제목 줄. 오른쪽에 할 일을 둔다. */
export function BizHead({ title, sub, children }: { title: string; sub?: ReactNode; children?: ReactNode }) {
  return <header className="bz-head"><div><h3>{title}</h3>{sub && <p className="wc-muted">{sub}</p>}</div>{children}</header>;
}

/* ── 결재선 ── */

type Step = { name: string; role: string; kind: '결재' | '합의' | '참조'; state: 'done' | 'wait' | 'back'; at?: string; note?: string };
const LINE: Step[] = [
  { name: '김하루', role: '사원', kind: '결재', state: 'done', at: '12.21 17:40', note: '올렸어요' },
  { name: '박도윤', role: '팀장', kind: '결재', state: 'wait' },
  { name: '이민지', role: '재무팀', kind: '합의', state: 'wait' },
  { name: '최서아', role: '대표', kind: '결재', state: 'wait' },
];
const MORE: Step = { name: '정이안', role: '총무팀', kind: '참조', state: 'wait' };

/** 결재 순서와 지금 차례. 반려는 까닭을 받고, 끝난 사람은 옮기지 못한다. */
export function ApprovalLine({ thumb = false }: P = {}) {
  const [line, setLine] = useState(LINE);
  const [edit, setEdit] = useState(false);
  const [why, setWhy] = useState<string | null>(null);
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const reason = useRef<HTMLInputElement>(null);
  const back = line.find((s) => s.state === 'back');
  const now = back ? -1 : line.findIndex((s) => s.state === 'wait' && s.kind !== '참조');
  const act = (state: 'done' | 'back', note?: string) => {
    const next = line.map((s, i) => (i === now ? { ...s, state, at: '방금', note } : s));
    setLine(next);
    setWhy(null);
    setEdit(false);
    const to = next.find((s) => s.state === 'wait' && s.kind !== '참조');
    setSay(state === 'back' ? \`\${josa(line[now].name, '이/가')} 반려했어요.\` : to ? \`승인했어요. 다음은 \${to.name} \${to.role} 차례예요.\` : '모두 승인했어요.');
  };
  const move = (i: number, d: number) => { const n = [...line]; [n[i], n[i + d]] = [n[i + d], n[i]]; setLine(n); setSay(\`\${line[i].name}, \${i + d + 1}번째로 옮겼어요.\`); };
  return (
    <div className="wc bz">
      <BizHead title="노트북 구입 결재" sub={back ? \`\${back.name} \${back.role}, 반려\` : now < 0 ? '결재 끝' : \`\${line[now].name} \${line[now].role} 차례\`}>
        <button className={\`wc-btn \${edit ? 'is-tonal' : 'is-outline'}\`} aria-pressed={edit} disabled={now < 0} onClick={() => { setEdit(!edit); setWhy(null); }}>{edit ? '고치기 끝' : '결재선 고치기'}</button>
      </BizHead>
      <ol className="bz-line">
        {line.map((s, i) => {
          const mine = i === now;
          const word = s.state === 'done' ? (i ? '승인' : '올림') : s.state === 'back' ? '반려' : mine ? '지금 차례' : s.kind === '참조' ? '끝나면 알림' : '기다림';
          return (
            <li key={s.name} data-state={mine ? 'now' : s.state} aria-current={mine ? 'step' : undefined}>
              <i aria-hidden="true">{s.state === 'wait' ? i + 1 : <Icon name={s.state === 'done' ? 'check' : 'close'} size={18} />}</i>
              <div><b>{s.name}</b> <span className="wc-muted">{s.role} · {s.kind}</span>{s.note && <p>{s.note}</p>}</div>
              {edit && s.state === 'wait'
                ? <span className="bz-tools">
                    <button className="wc-icon-btn" aria-label={\`\${s.name} 위로\`} disabled={!i || line[i - 1].state !== 'wait'} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button>
                    <button className="wc-icon-btn" aria-label={\`\${s.name} 아래로\`} disabled={i === line.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button>
                    <button className="wc-icon-btn" aria-label={\`\${s.name} 빼기\`} disabled={line.filter((x) => x.state === 'wait' && x.kind === '결재').length === 1 && s.kind === '결재'} onClick={() => { setLine(line.filter((x) => x !== s)); setSay(\`\${josa(s.name, '을/를')} 뺐어요.\`); }}><Icon name="close" size={20} /></button>
                  </span>
                : <span className="bz-state"><b>{word}</b>{s.at && <small>{s.at}</small>}</span>}
            </li>
          );
        })}
      </ol>
      {edit && !line.some((s) => s.name === MORE.name) && <button className="wc-btn is-tonal" onClick={() => { setLine([...line, MORE]); setSay(\`\${josa(MORE.name, '을/를')} 참조로 넣었어요.\`); }}><Icon name="add" size={18} />{MORE.name} 참조로 넣기</button>}
      {now >= 0 && !edit && why === null && <div className="wc-row bz-end"><button className="wc-btn is-outline" onClick={() => { setWhy(''); setBad(false); requestAnimationFrame(() => reason.current?.focus()); }}>반려</button><button className="wc-btn is-filled" onClick={() => act('done')}>승인</button></div>}
      {why !== null && <form className="bz-why" onSubmit={(e) => { e.preventDefault(); if (why.trim()) act('back', why.trim()); else { setBad(true); reason.current?.focus(); } }}>
        <label htmlFor={id}>반려하는 까닭</label>
        <input ref={reason} id={id} className="wc-input" value={why} aria-invalid={bad || undefined} aria-describedby={\`\${id}e\`} onChange={(e) => { setWhy(e.target.value); setBad(false); }} />
        <span id={\`\${id}e\`} className="wc-error" role="alert">{bad && '까닭을 써 주세요.'}</span>
        <div className="wc-row bz-end"><button type="button" className="wc-btn is-text" onClick={() => setWhy(null)}>취소</button><button className="wc-btn is-filled">반려하기</button></div>
      </form>}
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 조직도 ── */

type Dept = { id: string; name: string; head: string; people: string[]; kids?: Dept[] };
const ORG: Dept = { id: 'top', name: '한걸음', head: '최서아 대표', people: ['최서아'], kids: [
  { id: 'dev', name: '개발실', head: '박도윤 실장', people: ['박도윤'], kids: [
    { id: 'app', name: '앱팀', head: '김하루 팀장', people: ['김하루', '정이안', '한지우'] },
    { id: 'srv', name: '서버팀', head: '오은우 팀장', people: ['오은우', '강시아'] },
  ] },
  { id: 'biz', name: '경영지원실', head: '이민지 실장', people: ['이민지'], kids: [
    { id: 'fin', name: '재무팀', head: '이민지 실장(겸직)', people: ['이민지', '윤도하'] },
  ] },
] };
const flat = (d: Dept, path: Dept[] = []): { dept: Dept; path: Dept[] }[] => [{ dept: d, path }, ...(d.kids ?? []).flatMap((k) => flat(k, [...path, d]))];
const DEPTS = flat(ORG);
const count = (d: Dept): number => new Set(flat(d).flatMap((x) => x.dept.people)).size;

/** 넓으면 가로로 펼친 그림, 좁으면 들여 쓴 목록. 둘은 같은 tree 다. */
export function OrgChart(_: P = {}) {
  const [open, setOpen] = useState(['top', 'dev']);
  const [pick, setPick] = useState('app');
  const [word, setWord] = useState('');
  const root = useRef<HTMLUListElement>(null);
  const found = word.trim() ? DEPTS.filter((x) => x.dept.name.includes(word.trim()) || x.dept.people.some((p) => p.includes(word.trim()))) : [];
  const at = DEPTS.find((x) => x.dept.id === pick)!;
  const go = (x: { dept: Dept; path: Dept[] }) => { setOpen([...new Set([...open, ...x.path.map((p) => p.id)])]); setPick(x.dept.id); };
  const keys = (e: KeyboardEvent<HTMLUListElement>) => {
    const me = DEPTS.find((x) => x.dept.id === (document.activeElement as HTMLElement)?.dataset.dept);
    if (!me) return;
    const focus = (id?: string) => id && requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(\`[data-dept="\${id}"]\`)?.focus());
    const isOpen = open.includes(me.dept.id);
    if (e.key === 'ArrowRight' && me.dept.kids) { e.preventDefault(); if (isOpen) focus(me.dept.kids[0].id); else setOpen([...open, me.dept.id]); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (isOpen && me.dept.kids) setOpen(open.filter((x) => x !== me.dept.id)); else focus(me.path[me.path.length - 1]?.id); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPick(me.dept.id); }
    else rovingKeyDown(e, { selector: '[role="treeitem"] > [data-dept]', orientation: 'vertical', loop: false });
  };
  const node = (d: Dept, level: number): ReactNode => {
    const isOpen = open.includes(d.id);
    return (
      <li key={d.id} role="treeitem" aria-level={level} aria-expanded={d.kids ? isOpen : undefined} aria-selected={pick === d.id} aria-label={\`\${d.name}, \${d.head}, \${count(d)}명\`}>
        <div className="bz-dept" data-dept={d.id} tabIndex={pick === d.id ? 0 : -1} onClick={() => setPick(d.id)}>
          <span><b>{d.name}</b><small>{d.head} · {count(d)}명</small></span>
          {d.kids && <button className="wc-icon-btn" tabIndex={-1} aria-label={\`\${d.name} \${isOpen ? '접기' : '펼치기'}\`} onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? open.filter((x) => x !== d.id) : [...open, d.id]); }}><Icon name={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={20} /></button>}
        </div>
        {d.kids && isOpen && <ul role="group">{d.kids.map((k) => node(k, level + 1))}</ul>}
      </li>
    );
  };
  return (
    <div className="wc bz">
      <BizHead title="조직도"><label className="bz-find"><span className="wc-visually-hidden">사람이나 부서 찾기</span><Icon name="search" size={20} /><input className="wc-input" type="search" placeholder="사람이나 부서 찾기" value={word} onChange={(e) => { setWord(e.target.value); const w = e.target.value.trim(); const hit = w && DEPTS.find((x) => x.dept.name.includes(w) || x.dept.people.some((p) => p.includes(w))); if (hit) go(hit); }} /></label></BizHead>
      <span className="wc-muted" role="status">{word.trim() && (found.length ? \`\${found.length}곳에서 찾았어요. \${found.map((x) => x.dept.name).join(', ')}\` : '찾는 사람이 없어요.')}</span>
      <div className="bz-org"><ul role="tree" aria-label="조직" ref={root} onKeyDown={keys}>{node(ORG, 1)}</ul></div>
      <section className="bz-box" aria-label="고른 부서">
        <p className="wc-muted">{[...at.path, at.dept].map((d) => d.name).join(' › ')}</p>
        <ul className="bz-people">{at.dept.people.map((p) => <li key={p} data-hit={(word.trim() && p.includes(word.trim())) || undefined}><i aria-hidden="true">{p[0]}</i>{p}</li>)}</ul>
      </section>
    </div>
  );
}

/* ── 파일 탐색기 ── */

type Item = { name: string; dir: string; folder?: boolean; when: string; size?: string; icon?: IconName };
const FILES: Item[] = [
  { name: '계약', dir: '', folder: true, when: '12.20' },
  { name: '2026 결산', dir: '', folder: true, when: '12.18' },
  { name: '12월 견적서.xlsx', dir: '', when: '오늘 10:42', size: '240KB', icon: 'table_chart' },
  { name: '회사 소개.pdf', dir: '', when: '12.15', size: '1.8MB', icon: 'description' },
  { name: '사무실 사진.jpg', dir: '', when: '12.02', size: '3.1MB', icon: 'image' },
  { name: '임대차 계약서.pdf', dir: '계약', when: '12.20', size: '820KB', icon: 'description' },
];

/** 폴더를 오가고 여러 개를 골라 옮기거나 지운다. 지운 것은 되돌린다. */
export function FileBrowser(_: P = {}) {
  const [files, setFiles] = useState(FILES);
  const [dir, setDir] = useState('');
  const [sel, setSel] = useState<string[]>([]);
  const [grid, setGrid] = useState(false);
  const [undo, setUndo] = useState<{ files: Item[]; say: string } | null>(null);
  const list = files.filter((f) => f.dir === dir);
  const enter = (to: string) => { setDir(to); setSel([]); setUndo(null); };
  const change = (next: Item[], say: string) => { setUndo({ files, say }); setFiles(next); setSel([]); };
  const target = dir ? '' : '계약';
  return (
    <div className="wc bz">
      <header className="bz-head">
        <nav aria-label="지금 위치"><ol className="bz-crumb"><li>{dir ? <button className="wc-btn is-text" onClick={() => enter('')}>문서함</button> : <b aria-current="page">문서함</b>}</li>{dir && <li><b aria-current="page">{dir}</b></li>}</ol></nav>
        <button className="wc-icon-btn" aria-label="그림으로 보기" aria-pressed={grid} onClick={() => setGrid(!grid)}><Icon name="grid_view" size={22} /></button>
      </header>
      <div className="bz-pick" role="group" aria-label="고른 파일">
        <span role="status">{sel.length ? \`\${sel.length}개 골랐어요\` : \`\${list.length}개\`}</span>
        {sel.length > 0 && <><button className="wc-btn is-tonal" disabled={sel.some((n) => files.find((f) => f.name === n)?.folder)} onClick={() => change(files.map((f) => (sel.includes(f.name) ? { ...f, dir: target } : f)), \`\${sel.length}개를 \${josa(target || '문서함', '으로/로')} 옮겼어요.\`)}><Icon name="folder_open" size={18} />{josa(target || '문서함', '으로/로')} 옮기기</button>
          <button className="wc-btn is-outline" onClick={() => change(files.filter((f) => !sel.includes(f.name) && !sel.includes(f.dir)), \`\${sel.length}개를 휴지통에 넣었어요.\`)}><Icon name="delete" size={18} />지우기</button></>}
      </div>
      <ul className="bz-files" data-grid={grid || undefined}>
        {list.map((f) => {
          const on = sel.includes(f.name);
          const cut = f.name.lastIndexOf('.');
          return (
            <li key={f.name} data-on={on || undefined}>
              <label><input type="checkbox" checked={on} aria-label={\`\${f.name} 고르기\`} onChange={() => setSel(on ? sel.filter((x) => x !== f.name) : [...sel, f.name])} /></label>
              <button onClick={() => (f.folder ? enter(f.name) : setUndo({ files, say: \`\${josa(f.name, '을/를')} 열었어요.\` }))} aria-label={\`\${f.name}, \${f.folder ? '폴더' : f.size}, \${f.when}\`}>
                <Icon name={f.folder ? 'folder' : f.icon!} size={grid ? 40 : 24} filled={f.folder} />
                <b>{cut > 0 ? <><span>{f.name.slice(0, cut)}</span>{f.name.slice(cut)}</> : <span>{f.name}</span>}</b>
                <small>{f.when}</small><small>{f.size ?? '폴더'}</small>
              </button>
            </li>
          );
        })}
        {!list.length && <li className="bz-none">빈 폴더예요.</li>}
      </ul>
      <div className="bz-undo"><span className="wc-muted" role="status">{undo?.say}</span>{undo && undo.files !== files && <button className="wc-btn is-text" onClick={() => { setFiles(undo.files); setUndo(null); }}>되돌리기</button>}</div>
    </div>
  );
}

/* ── 권한 설정 ── */

const ROLES = ['관리자', '편집자', '보는 사람'];
const RIGHTS: { group: string; rows: { key: string; name: string; need?: string; hot?: boolean }[] }[] = [
  { group: '문서', rows: [{ key: 'read', name: '보기' }, { key: 'write', name: '고치기', need: 'read' }, { key: 'drop', name: '지우기', need: 'write', hot: true }] },
  { group: '회사', rows: [{ key: 'invite', name: '사람 초대' }, { key: 'bill', name: '결제 정보 보기', hot: true }] },
];
const ROWS = RIGHTS.flatMap((g) => g.rows);
const GRANT: string[] = ['1read', '1write', '2read'];

/** 저장을 눌러야 반영한다. 다른 권한이 필요하면 함께 켜고 알린다. 관리자 열은 잠겨 있다. */
export function PermissionMatrix(_: P = {}) {
  const [saved, setSaved] = useState(GRANT);
  const [now, setNow] = useState(GRANT);
  const [tab, setTab] = useState(1);
  const [say, setSay] = useState('');
  const diff = ROLES.flatMap((_r, i) => ROWS.map((r) => \`\${i}\${r.key}\`)).filter((k) => now.includes(k) !== saved.includes(k));
  const flip = (role: number, key: string) => {
    const on = now.includes(\`\${role}\${key}\`);
    let next = [...now];
    const extra: string[] = [];
    if (on) {
      const drop = [key];
      for (const k of drop) { next = next.filter((x) => x !== \`\${role}\${k}\`); for (const r of ROWS) if (r.need === k && next.includes(\`\${role}\${r.key}\`)) { drop.push(r.key); extra.push(r.name); } }
    } else {
      let k: string | undefined = key;
      while (k) { const row = ROWS.find((r) => r.key === k)!; if (!next.includes(\`\${role}\${k}\`)) { next.push(\`\${role}\${k}\`); if (k !== key) extra.push(row.name); } k = row.need; }
    }
    setNow(next);
    setSay(extra.length ? \`\${ROLES[role]}: \${extra.join(', ')}도 함께 \${on ? '껐어요' : '켰어요'}.\` : '');
  };
  return (
    <div className="wc bz">
      <BizHead title="역할별 권한" sub="관리자는 모든 권한이 있고 바꿀 수 없어요." />
      <div className="bz-tabs" role="group" aria-label="보이는 역할">{ROLES.map((r, i) => <button key={r} className="wc-btn is-text" aria-pressed={tab === i} onClick={() => setTab(i)}>{r}</button>)}</div>
      <table className="bz-table bz-perm">
        <caption className="wc-visually-hidden">역할마다 할 수 있는 일</caption>
        <thead><tr><th scope="col">할 일</th>{ROLES.map((r, i) => <th key={r} scope="col" data-tab={tab === i || undefined}>{r}</th>)}</tr></thead>
        {RIGHTS.map((g) => (
          <tbody key={g.group}>
            <tr><th scope="rowgroup" colSpan={4}>{g.group}</th></tr>
            {g.rows.map((r) => (
              <tr key={r.key}>
                <th scope="row">{r.name}{r.hot && <small>주의</small>}</th>
                {ROLES.map((role, i) => {
                  const k = \`\${i}\${r.key}\`;
                  return <td key={role} data-tab={tab === i || undefined} data-diff={diff.includes(k) || undefined}><label><input type="checkbox" checked={!i || now.includes(k)} disabled={!i} aria-label={\`\${role}, \${r.name}\${diff.includes(k) ? ', 바뀜' : ''}\`} onChange={() => flip(i, r.key)} />{!i && <Icon name="lock" size={16} />}{diff.includes(k) && <small aria-hidden="true">바뀜</small>}</label></td>;
                })}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <span className="wc-muted" role="status">{say}</span>
      <div className="wc-row bz-end"><span className="bz-grow">{diff.length ? \`\${diff.length}개 바뀜\` : '바뀐 것 없음'}</span><button className="wc-btn is-text" disabled={!diff.length} onClick={() => { setNow(saved); setSay('처음대로 돌렸어요.'); }}>되돌리기</button><button className="wc-btn is-filled" disabled={!diff.length} onClick={() => { setSaved(now); setSay(\`권한 \${diff.length}개를 저장했어요.\`); }}>저장</button></div>
    </div>
  );
}

/* ── 변경 이력 ── */

const LOG = [
  { day: '오늘', who: '김하루', kind: '값', what: '노트북 단가', from: '1,200,000원', to: '1,300,000원', why: '공급사 가격이 올랐어요.', at: '14:05', full: '2026-12-22 14:05:31' },
  { day: '오늘', who: '이민지', kind: '권한', what: '편집자 권한', from: '지우기 없음', to: '지우기 있음', why: '연말 정리 동안만 켜요.', at: '11:20', full: '2026-12-22 11:20:07' },
  { day: '12월 21일', who: '박도윤', kind: '값', what: '거래처 전화번호', from: '가려짐', to: '가려짐', why: '개인정보라 값은 남기지 않아요.', at: '16:48', full: '2026-12-21 16:48:52' },
];

/** 누가 무엇을 어떻게 바꿨는지. 기록은 고치거나 지울 수 없다. */
export function AuditLog(_: P = {}) {
  const [kind, setKind] = useState('모두');
  const list = LOG.filter((x) => kind === '모두' || x.kind === kind);
  return (
    <div className="wc bz">
      <BizHead title="변경 이력" sub="기록은 고치거나 지울 수 없어요."><div className="wc-row" role="group" aria-label="종류">{['모두', '값', '권한'].map((k) => <button key={k} className="wc-btn is-outline" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}</div></BizHead>
      <span className="wc-visually-hidden" role="status">{list.length}건</span>
      {[...new Set(list.map((x) => x.day))].map((day) => (
        <section key={day} aria-label={day}>
          <h4 className="bz-day">{day}</h4>
          <ul className="bz-log">
            {list.filter((x) => x.day === day).map((x, i) => (
              <li key={x.full}><details open={i === 0 && day === '오늘'}>
                <summary><span><b>{x.who}</b> · {x.what} 바꿈</span><time dateTime={x.full.replace(' ', 'T')}>{x.at}</time><Icon name="keyboard_arrow_down" size={20} /></summary>
                <dl><div data-was><dt>앞</dt><dd>{x.from}</dd></div><div data-new><dt>뒤</dt><dd>{x.to}</dd></div><div><dt>까닭</dt><dd>{x.why}</dd></div><div><dt>시각</dt><dd>{x.full}</dd></div></dl>
              </details></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* ── 업무 흐름 만들기 ── */

type Flow = { id: number; kind: '언제' | '조건' | '할 일'; text: string; opts: string[] };
const FLOW: Flow[] = [
  { id: 1, kind: '언제', text: '지출 결재가 올라오면', opts: ['지출 결재가 올라오면', '새 거래처가 생기면', '매달 25일이 되면'] },
  { id: 2, kind: '조건', text: '금액이 100만 원 이상이면', opts: ['금액이 100만 원 이상이면', '거래처가 처음이면'] },
  { id: 3, kind: '할 일', text: '재무팀에 합의를 요청한다', opts: ['재무팀에 합의를 요청한다', '담당자에게 메일을 보낸다', '전표를 만든다'] },
];

/** 위에서 아래로 이어지는 단계. 다 채워야 켜지고, 시험 실행은 실제로 보내지 않는다. */
export function WorkflowBuilder({ thumb = false }: P = {}) {
  const [flow, setFlow] = useState(FLOW);
  const [on, setOn] = useState(false);
  const [test, setTest] = useState(false);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const lack = flow.filter((f) => !f.text).length;
  const change = (next: Flow[], text: string) => { setFlow(next); setOn(false); setTest(false); setSay(text); };
  const add = (at: number) => {
    const id = Math.max(...flow.map((f) => f.id)) + 1;
    change([...flow.slice(0, at + 1), { id, kind: '할 일', text: '', opts: FLOW[2].opts }, ...flow.slice(at + 1)], '할 일을 넣었어요. 무엇을 할지 골라 주세요.');
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(\`[data-step="\${id}"] select\`)?.focus());
  };
  const move = (i: number, d: number) => { const n = [...flow]; [n[i], n[i + d]] = [n[i + d], n[i]]; change(n, \`\${i + d + 1}단계로 옮겼어요.\`); };
  return (
    <div className="wc bz" ref={root}>
      <BizHead title="큰 지출은 재무팀도 확인" sub={on ? '켜짐' : lack ? \`\${lack}단계를 더 채워야 켤 수 있어요\` : '꺼짐'}>
        <button className="wc-btn is-outline" disabled={lack > 0} onClick={() => { setTest(true); setSay('시험 실행을 마쳤어요. 실제로 보낸 것은 없어요.'); }}><Icon name="play_arrow" size={18} />시험 실행</button>
        <button className="wc-btn is-filled" disabled={lack > 0} aria-pressed={on} onClick={() => { setOn(!on); setSay(on ? '껐어요.' : '켰어요.'); }}>{on ? '끄기' : '켜기'}</button>
      </BizHead>
      <ol className="bz-flow">
        {flow.map((f, i) => (
          <li key={f.id} data-step={f.id}>
            <div className="bz-step" data-kind={f.kind} data-lack={!f.text || undefined}>
              <i aria-hidden="true"><Icon name={f.kind === '언제' ? 'bolt' : f.kind === '조건' ? 'question_mark' : 'task_alt'} size={20} /></i>
              <label><span>{i + 1}단계 · {f.kind}</span>
                <select className="ws-select" value={f.text} aria-invalid={!f.text || undefined} onChange={(e) => change(flow.map((x) => (x === f ? { ...x, text: e.target.value } : x)), '')}>{!f.text && <option value="">고르기</option>}{f.opts.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              {i > 0 && <span className="bz-tools">
                <button className="wc-icon-btn" aria-label={\`\${i + 1}단계 위로\`} disabled={i === 1} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button>
                <button className="wc-icon-btn" aria-label={\`\${i + 1}단계 아래로\`} disabled={i === flow.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button>
                <button className="wc-icon-btn" aria-label={\`\${i + 1}단계 빼기\`} disabled={flow.length === 2} onClick={() => change(flow.filter((x) => x !== f), \`\${i + 1}단계를 뺐어요.\`)}><Icon name="close" size={20} /></button>
              </span>}
              {!f.text && <p className="wc-error">무엇을 할지 골라 주세요.</p>}
              {test && <p className="bz-ok"><Icon name="check_circle" size={18} />{f.kind === '언제' ? '예시 결재 1건으로 시작' : f.kind === '조건' ? '예, 1,300,000원' : '할 수 있음'}</p>}
              {f.kind === '조건' && <p className="wc-muted">예면 다음 단계로, 아니요면 여기서 끝나요.</p>}
            </div>
            <button className="wc-icon-btn is-outline bz-add" aria-label={\`\${i + 1}단계 뒤에 할 일 넣기\`} onClick={() => add(i)}><Icon name="add" size={20} /></button>
          </li>
        ))}
      </ol>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 버전 비교 ── */

type Diff = { old?: string; now?: string };
const DOC: Diff[] = [
  { old: '제3조 근무 시간', now: '제3조 근무 시간' },
  { old: '근무 시간은 9시부터 18시까지로 한다.', now: '근무 시간은 8시에서 10시 사이에 시작해 8시간으로 한다.' },
  { old: '점심시간은 1시간으로 한다.', now: '점심시간은 1시간으로 한다.' },
  { now: '일주일에 이틀은 집에서 일할 수 있다.' },
  { old: '늦으면 사유서를 낸다.' },
  { old: '제4조 휴가', now: '제4조 휴가' },
];
const CHANGED = DOC.flatMap((d, i) => (d.old === d.now ? [] : [i]));

/** 뺀 글은 취소선과 −, 넣은 글은 밑줄과 +. 넓으면 나란히, 좁으면 이어서 보인다. */
export function VersionCompare(_: P = {}) {
  const [only, setOnly] = useState(false);
  const [at, setAt] = useState(0);
  const [say, setSay] = useState('');
  const box = useRef<HTMLOListElement>(null);
  const go = (d: number) => {
    const n = (at + d + CHANGED.length) % CHANGED.length;
    setAt(n);
    setSay(\`\${CHANGED.length}곳 가운데 \${n + 1}번째\`);
    box.current?.querySelector(\`[data-n="\${CHANGED[n]}"]\`)?.scrollIntoView({ block: 'nearest' });
  };
  return (
    <div className="wc bz">
      <BizHead title="취업 규칙" sub={\`2판과 3판, 다른 곳 \${CHANGED.length}곳\`}>
        <button className="wc-icon-btn" aria-label="앞의 바뀐 곳" onClick={() => go(-1)}><Icon name="keyboard_arrow_up" size={24} /></button>
        <button className="wc-icon-btn" aria-label="다음 바뀐 곳" onClick={() => go(1)}><Icon name="keyboard_arrow_down" size={24} /></button>
      </BizHead>
      <label className="bz-check"><input type="checkbox" checked={only} onChange={() => setOnly(!only)} />바뀐 곳만 보기</label>
      <div className="bz-vs" aria-hidden="true"><b>2판 · 11월 3일</b><b>3판 · 12월 20일</b></div>
      <ol className="bz-diff" ref={box}>
        {DOC.map((d, i) => {
          const same = d.old === d.now;
          if (same && only) return null;
          return (
            <li key={i} data-n={i} data-now={CHANGED[at] === i || undefined} data-same={same || undefined}>
              {same ? <p>{d.now}</p> : <>
                <p data-old>{d.old && <><i aria-hidden="true">−</i><span className="wc-visually-hidden">뺀 글: </span><del>{d.old}</del></>}</p>
                <p data-new>{d.now && <><i aria-hidden="true">+</i><span className="wc-visually-hidden">넣은 글: </span><ins>{d.now}</ins></>}</p>
              </>}
            </li>
          );
        })}
      </ol>
      <div className="wc-row bz-end"><span className="wc-muted bz-grow" role="status">{say}</span><button className="wc-btn is-outline" onClick={() => setSay('2판 내용으로 4판을 만들었어요. 3판도 그대로 있어요.')}>2판으로 되돌리기</button></div>
    </div>
  );
}

/* ── 명령 찾기 ── */

const COMMANDS: { name: string; group: string; icon: IconName; key?: string; ask?: boolean }[] = [
  { name: '새 견적서 쓰기', group: '명령', icon: 'add', key: 'Ctrl N' },
  { name: '전표 찾기', group: '화면', icon: 'receipt' },
  { name: '결재 문서함', group: '화면', icon: 'inbox' },
  { name: '회의실 예약', group: '화면', icon: 'calendar_month' },
  { name: '임시 저장 모두 지우기', group: '명령', icon: 'delete', ask: true },
  { name: '한걸음 상사', group: '거래처', icon: 'store' },
];
const FIRST = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const initials = (s: string) => [...s].map((c) => { const n = c.charCodeAt(0) - 0xac00; return n >= 0 && n < 11172 ? FIRST[Math.floor(n / 588)] : c; }).join('');
const hits = (word: string) => { const w = word.replace(/\\s/g, '').toLowerCase(); return COMMANDS.filter((c) => { const n = c.name.replace(/\\s/g, '').toLowerCase(); return n.includes(w) || initials(n).includes(w); }); };

/** Ctrl/⌘+K 와 단추로 연다. 초성으로도 찾는다. 지우는 명령은 한 번 묻는다. */
export function CommandPalette({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(thumb);
  const [word, setWord] = useState('');
  const [at, setAt] = useState(0);
  const [ask, setAsk] = useState<string | null>(null);
  const [say, setSay] = useState('');
  const id = useId();
  const list = hits(word);
  const close = () => { setOpen(false); setWord(''); setAt(0); setAsk(null); };
  const overlay = useOverlay<HTMLDivElement>(open && !thumb, close, { initialFocus: ask ? '[data-no]' : 'input' });
  const run = (i: number) => {
    const c = list[i];
    if (!c) return;
    if (c.ask) { setAsk(c.name); return; }
    close();
    setSay(\`\${josa(c.name, '을/를')} 열었어요.\`);
  };
  const keys = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (d && list.length) { e.preventDefault(); setAt((at + d + list.length) % list.length); }
    if (e.key === 'Enter') { e.preventDefault(); run(at); }
  };
  return (
    <div className="wc bz bz-cmd" onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); } }}>
      <button className="bz-open" onClick={() => setOpen(true)} aria-haspopup="dialog"><Icon name="search" size={20} /><span>화면이나 명령 찾기</span><kbd>Ctrl K</kbd></button>
      <span className="wc-muted" role="status">{say}</span>
      {open && <div className="bz-veil" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="bz-palette" role="dialog" aria-modal="true" aria-label="명령 찾기" ref={overlay.ref} onKeyDown={overlay.onKeyDown}>
          {ask
            ? <div className="bz-ask"><b>{ask}</b><p>임시 저장한 글 3개를 지워요. 되돌릴 수 없어요.</p><div className="wc-row bz-end"><button data-no className="wc-btn is-outline" onClick={() => setAsk(null)}>취소</button><button className="wc-btn is-filled" onClick={() => { close(); setSay('임시 저장한 글 3개를 지웠어요.'); }}>지우기</button></div></div>
            : <>
              <div className="bz-type"><Icon name="search" size={22} /><input role="combobox" aria-label="화면이나 명령" aria-expanded="true" aria-controls={\`\${id}l\`} aria-activedescendant={list[at] ? \`\${id}\${at}\` : undefined} autoComplete="off" placeholder="이름이나 초성을 써 보세요" value={word} onChange={(e) => { setWord(e.target.value); setAt(0); }} onKeyDown={keys} /><button className="wc-icon-btn" aria-label="닫기" onClick={close}><Icon name="close" size={20} /></button></div>
              <ul role="listbox" id={\`\${id}l\`} aria-label={word ? '찾은 것' : '최근 쓴 것'}>
                {list.map((c, i) => <li key={c.name} id={\`\${id}\${i}\`} role="option" aria-selected={i === at} className={'ws-opt' + (i === at ? ' is-active' : '')} onPointerMove={() => setAt(i)} onClick={() => run(i)}><Icon name={c.icon} size={20} /><span>{c.name}</span><small>{c.group}</small>{c.key && <kbd>{c.key}</kbd>}</li>)}
              </ul>
              <p className="wc-muted" role="status">{list.length ? (word ? \`\${list.length}개 찾았어요\` : '최근 쓴 것') : '찾는 것이 없어요. 다른 말로 찾아보세요.'}</p>
            </>}
        </div>
      </div>}
    </div>
  );
}
`,"./common/BizData.tsx":`import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { BizHead } from './Biz';
import { josa } from './josa';
import './common.css';
import './biz.css';

/*
 * WSDS 1.5.0 업무 시스템 16종 가운데 표·금액·시간 8종.
 * 이름과 값은 모두 만든 예시다. 금액은 원 단위 정수로 셈하고, 최종 금액과 확정은 서버가 정한다.
 */
type P = { thumb?: boolean };
const num = (n: number) => n.toLocaleString('ko-KR');
/** "1,200" 도 숫자로 읽는다. 숫자가 아니면 null. */
const whole = (s: string) => { const t = s.replace(/[,\\s원]/g, ''); return /^\\d{1,12}$/.test(t) ? Number(t) : t === '' ? 0 : null; };

/* ── 필터 만들기 ── */

type Order = { who: string; state: string; sum: number; where: string };
const ORDERS: Order[] = [
  { who: '한걸음 상사', state: '진행 중', sum: 1_300_000, where: '서울' },
  { who: '두루 문구', state: '진행 중', sum: 420_000, where: '부산' },
  { who: '세모 출판', state: '끝남', sum: 2_150_000, where: '서울' },
  { who: '네모 카페', state: '멈춤', sum: 980_000, where: '대전' },
  { who: '다온 학원', state: '진행 중', sum: 1_750_000, where: '부산' },
];
type Field = '상태' | '금액' | '지역';
const FIELDS: Record<Field, { ops: string[]; values?: string[] }> = {
  상태: { ops: ['이다', '아니다'], values: ['진행 중', '끝남', '멈춤'] },
  금액: { ops: ['이상', '이하'] },
  지역: { ops: ['이다', '아니다'], values: ['서울', '부산', '대전'] },
};
type Rule = { id: number; field: Field; op: string; value: string };
const usable = (r: Rule) => (r.field === '금액' ? r.value.trim() !== '' && whole(r.value) !== null : r.value !== '');
const passes = (o: Order, r: Rule) => {
  if (r.field === '금액') return r.op === '이상' ? o.sum >= whole(r.value)! : o.sum <= whole(r.value)!;
  const v = r.field === '상태' ? o.state : o.where;
  return (v === r.value) === (r.op === '이다');
};
const phrase = (r: Rule) => (r.field === '금액' ? \`금액이 \${num(whole(r.value)!)}원 \${r.op}\` : \`\${josa(r.field, '이/가')} \${r.value}\${r.op === '이다' ? '' : ' 아님'}\`);

/** 조건을 이어 거르고 문장으로 되읽는다. 덜 쓴 조건은 세지 않는다. */
export function QueryBuilder(_: P = {}) {
  const [all, setAll] = useState(true);
  const [rules, setRules] = useState<Rule[]>([{ id: 1, field: '상태', op: '이다', value: '진행 중' }, { id: 2, field: '금액', op: '이상', value: '1,000,000' }]);
  const root = useRef<HTMLDivElement>(null);
  const ready = rules.filter(usable);
  const list = ORDERS.filter((o) => !ready.length || (all ? ready.every((r) => passes(o, r)) : ready.some((r) => passes(o, r))));
  const set = (r: Rule, to: Partial<Rule>) => setRules(rules.map((x) => (x === r ? { ...x, ...to } : x)));
  const drop = (i: number) => { setRules(rules.filter((_r, j) => j !== i)); requestAnimationFrame(() => (root.current?.querySelector<HTMLElement>(i ? \`[data-rule="\${i - 1}"] select\` : '[data-add]'))?.focus()); };
  return (
    <div className="wc bz" ref={root}>
      <BizHead title="주문 찾기"><div className="wc-row" role="group" aria-label="조건을 잇는 방법">{[true, false].map((x) => <button key={String(x)} className="wc-btn is-outline" aria-pressed={all === x} onClick={() => setAll(x)}>{x ? '모두 맞음' : '하나라도 맞음'}</button>)}</div></BizHead>
      <div className="bz-rules">
        {rules.map((r, i) => (
          <fieldset key={r.id} data-rule={i}>
            <legend className="wc-visually-hidden">조건 {i + 1}</legend>
            <select className="ws-select" aria-label="항목" value={r.field} onChange={(e) => { const field = e.target.value as Field; set(r, { field, op: FIELDS[field].ops[0], value: '' }); }}>{Object.keys(FIELDS).map((f) => <option key={f}>{f}</option>)}</select>
            {FIELDS[r.field].values
              ? <select className="ws-select" aria-label="값" value={r.value} onChange={(e) => set(r, { value: e.target.value })}>{!r.value && <option value="">고르기</option>}{FIELDS[r.field].values!.map((v) => <option key={v}>{v}</option>)}</select>
              : <input className="wc-input" aria-label="값, 원" inputMode="numeric" placeholder="금액" value={r.value} aria-invalid={(r.value !== '' && whole(r.value) === null) || undefined} onChange={(e) => set(r, { value: e.target.value })} />}
            <select className="ws-select" aria-label="비교" value={r.op} onChange={(e) => set(r, { op: e.target.value })}>{FIELDS[r.field].ops.map((o) => <option key={o}>{o}</option>)}</select>
            <button className="wc-icon-btn" aria-label={\`조건 \${i + 1} 빼기\`} onClick={() => drop(i)}><Icon name="close" size={20} /></button>
            {!usable(r) && <p className="wc-error">{r.value ? '금액은 숫자로 써 주세요.' : '값을 채우면 걸려요.'}</p>}
          </fieldset>
        ))}
      </div>
      <button data-add className="wc-btn is-tonal" onClick={() => setRules([...rules, { id: Math.max(0, ...rules.map((r) => r.id)) + 1, field: '지역', op: '이다', value: '' }])}><Icon name="add" size={18} />조건 넣기</button>
      <p className="bz-box"><b>{ready.length ? ready.map(phrase).join(all ? ' 그리고 ' : ' 또는 ') : '조건 없음'}</b></p>
      <span className="wc-muted" role="status">{list.length ? \`\${ORDERS.length}건 가운데 \${list.length}건\` : '맞는 주문이 없어요. 조건을 하나 빼 보세요.'}</span>
      <ul className="bz-rows">{list.map((o) => <li key={o.who}><b>{o.who}</b><span className="wc-muted">{o.where} · {o.state}</span><span>{num(o.sum)}원</span></li>)}</ul>
    </div>
  );
}

/* ── 표 편집 ── */

const COLS = ['품명', '수량', '단가'];
const STOCK = [['단어장', '12', '9000'], ['문제집', '30', '14000'], ['듣기 묶음', '8', '22000'], ['공책', '54', '2500']];
const wrong = (c: number, v: string) => (c ? (whole(v) === null ? '숫자로 써 주세요.' : '') : v.trim() ? '' : '품명을 써 주세요.');

/** 화살표로 옮기고 엔터나 글자로 고친다. 틀린 값은 남기고 까닭을 쓴다. */
export function EditableGrid({ thumb = false }: P = {}) {
  const [saved, setSaved] = useState(STOCK);
  const [rows, setRows] = useState(STOCK);
  const [at, setAt] = useState<[number, number]>([1, 1]);
  const [edit, setEdit] = useState<string | null>(null);
  const [past, setPast] = useState<string[][][]>([]);
  const [say, setSay] = useState('');
  const root = useRef<HTMLTableElement>(null);
  const done = useRef(false);
  const dirty = rows.flatMap((r, i) => r.filter((v, c) => v !== saved[i][c])).length;
  const errors = rows.flatMap((r, i) => r.flatMap((v, c) => (wrong(c, v) ? [\`\${i + 1}행 \${COLS[c]}: \${wrong(c, v)}\`] : [])));
  const focus = (r: number, c: number) => { setAt([r, c]); requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(\`[data-cell="\${r}-\${c}"]\`)?.focus()); };
  const start = (v: string) => { done.current = false; setEdit(v); };
  const commit = (to?: [number, number]) => {
    if (edit === null || done.current) return;
    done.current = true;
    const [r, c] = at;
    const v = c && whole(edit) !== null && edit.trim() ? String(whole(edit)) : edit.trim();
    if (v !== rows[r][c]) { setPast([...past, rows]); setRows(rows.map((x, i) => (i === r ? x.map((y, j) => (j === c ? v : y)) : x))); setSay(wrong(c, v) || \`\${r + 1}행 \${josa(COLS[c], '을/를')} 고쳤어요.\`); }
    setEdit(null);
    if (to) focus(Math.min(rows.length - 1, to[0]), Math.min(2, Math.max(0, to[1])));
  };
  const keys = (e: KeyboardEvent, r: number, c: number) => {
    const step: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    if (step[e.key]) { e.preventDefault(); focus(Math.min(rows.length - 1, Math.max(0, r + step[e.key][0])), Math.min(2, Math.max(0, c + step[e.key][1]))); }
    else if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); start(rows[r][c]); }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); start(e.key); }
  };
  return (
    <div className="wc bz">
      <BizHead title="재고 단가표" sub="칸을 두 번 누르거나 엔터로 고쳐요."><button className="wc-btn is-text" disabled={!past.length} onClick={() => { setRows(past[past.length - 1]); setPast(past.slice(0, -1)); setSay('되돌렸어요.'); }}><Icon name="undo" size={18} />되돌리기</button></BizHead>
      <table className="bz-table bz-grid" role="grid" ref={root} aria-label="재고 단가표">
        <thead><tr><th scope="col"><span className="wc-visually-hidden">행</span></th>{COLS.map((c) => <th key={c} scope="col" data-num={c !== '품명' || undefined}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              <th scope="row">{r + 1}</th>
              {row.map((v, c) => {
                const here = at[0] === r && at[1] === c;
                const bad = wrong(c, v);
                const shown = c && whole(v) !== null ? num(whole(v)!) : v;
                if (here && edit !== null) return <td key={c} role="gridcell" data-editing><input autoFocus={!thumb} aria-label={\`\${r + 1}행, \${COLS[c]}\`} inputMode={c ? 'numeric' : undefined} value={edit} onChange={(e) => setEdit(e.target.value)} onBlur={() => commit()} onKeyDown={(e) => { if (e.nativeEvent.isComposing) return; if (e.key === 'Enter') { e.preventDefault(); commit([r + 1, c]); } if (e.key === 'Tab') { e.preventDefault(); commit([r, c + (e.shiftKey ? -1 : 1)]); } if (e.key === 'Escape') { e.preventDefault(); done.current = true; setEdit(null); focus(r, c); } }} /></td>;
                return <td key={c} role="gridcell" data-cell={\`\${r}-\${c}\`} tabIndex={here ? 0 : -1} data-num={c > 0 || undefined} data-diff={v !== saved[r][c] || undefined} aria-invalid={bad ? true : undefined} aria-label={\`\${r + 1}행, \${COLS[c]}, \${shown || '비어 있음'}\${bad ? \`, \${bad}\` : ''}\${v !== saved[r][c] ? ', 바뀜' : ''}\`} onFocus={() => setAt([r, c])} onDoubleClick={() => start(v)} onKeyDown={(e) => keys(e, r, c)}>{shown}</td>;
              })}
            </tr>
          ))}
        </tbody>
        <tfoot><tr><th scope="row" colSpan={2}>합계</th><td data-num>{num(rows.reduce((s, r) => s + (whole(r[1]) ?? 0), 0))}</td><td data-num><small>금액 </small>{num(rows.reduce((s, r) => s + (whole(r[1]) ?? 0) * (whole(r[2]) ?? 0), 0))}원</td></tr></tfoot>
      </table>
      <ul className="bz-errors">{errors.map((e) => <li key={e} className="wc-error">{e}</li>)}</ul>
      <button className="wc-btn is-text bz-touch" onClick={() => start(rows[at[0]][at[1]])}>{at[0] + 1}행 {COLS[at[1]]} 고치기</button>
      <div className="wc-row bz-end"><span className="wc-muted bz-grow" role="status">{say || (dirty ? \`\${dirty}칸 바뀜\` : '모두 저장됨')}</span><button className="wc-btn is-filled" disabled={!dirty || errors.length > 0} onClick={() => { setSaved(rows); setPast([]); setSay(\`\${dirty}칸을 저장했어요.\`); }}>저장</button></div>
    </div>
  );
}

/* ── 엑셀 가져오기 ── */

const SHEET = [{ col: '상품이름', eg: '단어장', guess: '품명' }, { col: '재고', eg: '12', guess: '수량' }, { col: '판매가', eg: '9,000', guess: '' }, { col: '비고', eg: '새 표지', guess: '' }];
const NEED = ['품명', '수량', '단가'];
const BROKEN = [{ line: 14, why: '수량이 "열둘"이에요. 숫자여야 해요.' }, { line: 27, why: '품명이 비었어요.' }];

/** 열을 항목에 맞추고, 되는 줄과 안 되는 줄을 가져오기 전에 보인다. */
export function ImportMapper(_: P = {}) {
  const [map, setMap] = useState(SHEET.map((s) => s.guess));
  const [step, setStep] = useState(0);
  const lack = NEED.filter((n) => !map.includes(n));
  return (
    <div className="wc bz">
      <BizHead title="재고.xlsx 가져오기" sub={['1/2 열 맞추기', '2/2 확인', '끝'][step]} />
      {step === 0 && <>
        <ul className="bz-map">
          {SHEET.map((s, i) => (
            <li key={s.col}>
              <div><b>{s.col}</b><small>예: {s.eg}</small></div>
              <Icon name="arrow_forward" size={20} />
              <label><span className="wc-visually-hidden">{s.col} 열을 넣을 항목</span>
                <select className="ws-select" value={map[i]} onChange={(e) => setMap(map.map((m, j) => (j === i ? e.target.value : m)))}><option value="">넣지 않음</option>{[...NEED, '메모'].map((n) => <option key={n} disabled={map.includes(n) && map[i] !== n}>{n}</option>)}</select>
              </label>
              <small>{map[i] ? (map[i] === s.guess ? '자동으로 맞춤' : '맞춤') : '넣지 않음'}</small>
            </li>
          ))}
        </ul>
        <span className={lack.length ? 'wc-error' : 'wc-muted'} role="status">{lack.length ? \`꼭 있어야 하는 \${josa(lack.join(', '), '이/가')} 비었어요.\` : '필요한 항목을 모두 맞췄어요.'}</span>
        <div className="wc-row bz-end"><button className="wc-btn is-filled" disabled={lack.length > 0} onClick={() => setStep(1)}>다음</button></div>
      </>}
      {step === 1 && <>
        <div className="bz-box"><b>120줄 가운데 118줄을 가져올 수 있어요.</b><p>2줄은 고쳐서 다시 올려 주세요.</p></div>
        <ul className="bz-errors">{BROKEN.map((b) => <li key={b.line}><b>{b.line}번째 줄</b> {b.why}</li>)}</ul>
        <div className="wc-row bz-end"><button className="wc-btn is-text" onClick={() => setStep(0)}>이전</button><button className="wc-btn is-filled" onClick={() => setStep(2)}>맞는 118줄만 가져오기</button></div>
      </>}
      {step === 2 && <div className="bz-box" role="status"><b>118줄을 가져왔어요.</b><p>안 된 2줄은 원래 파일에 그대로 있어요.</p><button className="wc-btn is-outline" onClick={() => setStep(1)}><Icon name="undo" size={18} />가져온 것 되돌리기</button></div>}
    </div>
  );
}

/* ── 피벗 표 ── */

type Sale = { 지역: string; 상품: string; 달: string; sum: number };
const SALES: Sale[] = [['서울', '단어장', '10월', 320], ['서울', '단어장', '11월', 410], ['서울', '문제집', '12월', 530], ['서울', '단어장', '12월', 260], ['부산', '문제집', '10월', 180], ['부산', '단어장', '12월', 240], ['온라인', '단어장', '10월', 510], ['온라인', '문제집', '11월', 620], ['온라인', '단어장', '12월', 780]].map(([a, b, c, d]) => ({ 지역: a, 상품: b, 달: c, sum: d }) as Sale);
const AXES = ['지역', '상품', '달'] as const;
type Axis = (typeof AXES)[number];

/** 줄·열 기준을 바꿔 합친다. 값이 없으면 0이 아니라 –. */
export function PivotTable(_: P = {}) {
  const [row, setRow] = useState<Axis>('지역');
  const [col, setCol] = useState<Axis>('달');
  const [how, setHow] = useState('합계');
  const [pick, setPick] = useState<string | null>(null);
  const keys = (a: Axis) => [...new Set(SALES.map((s) => s[a]))].sort((x, y) => (a === '달' ? parseInt(x) - parseInt(y) : 0));
  const of = (r?: string, c?: string) => { const l = SALES.filter((s) => (!r || s[row] === r) && (!c || s[col] === c)); return l.length ? (how === '합계' ? l.reduce((a, s) => a + s.sum, 0) : l.length) : null; };
  const rows = keys(row), cols = keys(col);
  const top = Math.max(...rows.flatMap((r) => cols.map((c) => of(r, c) ?? 0)));
  const choose = (which: 'row' | 'col', a: Axis) => { setPick(null); if (which === 'row') { if (a === col) setCol(row); setRow(a); } else { if (a === row) setRow(col); setCol(a); } };
  const unit = how === '합계' ? '만원' : '건';
  const [pr, pc] = pick?.split('|') ?? [];
  return (
    <div className="wc bz">
      <BizHead title="매출 모아 보기" sub={\`\${row}별, \${col}별 매출 \${how} · 단위 \${unit}\`} />
      <div className="bz-axes">
        {(['row', 'col'] as const).map((w) => <label key={w}>{w === 'row' ? '줄' : '열'}<select className="ws-select" value={w === 'row' ? row : col} onChange={(e) => choose(w, e.target.value as Axis)}>{AXES.map((a) => <option key={a}>{a}</option>)}</select></label>)}
        <label>값<select className="ws-select" value={how} onChange={(e) => setHow(e.target.value)}><option>합계</option><option>건수</option></select></label>
      </div>
      <div className="bz-scroll" tabIndex={0} role="region" aria-label="매출 표">
        <table className="bz-table bz-pivot">
          <thead><tr><th scope="col">{row}</th>{cols.map((c) => <th key={c} scope="col">{c}</th>)}<th scope="col">합계</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r}><th scope="row">{r}</th>{cols.map((c) => { const v = of(r, c); return <td key={c}>{v === null ? <span aria-label="없음">–</span> : <button aria-pressed={pick === \`\${r}|\${c}\`} aria-label={\`\${r}, \${c}, \${num(v)}\${unit}\`} onClick={() => setPick(\`\${r}|\${c}\`)}><i aria-hidden="true" style={{ width: \`\${(v / top) * 100}%\` }} />{num(v)}</button>}</td>; })}<td><b>{num(of(r)!)}</b></td></tr>)}</tbody>
          <tfoot><tr><th scope="row">합계</th>{cols.map((c) => <td key={c}>{num(of(undefined, c)!)}</td>)}<td>{num(of()!)}</td></tr></tfoot>
        </table>
      </div>
      <div role="status">{pick ? <div className="bz-box"><b>{pr}, {pc} 내역</b><ul className="bz-rows">{SALES.filter((s) => s[row] === pr && s[col] === pc).map((s, i) => <li key={i}><span>{s.지역} · {s.상품} · {s.달}</span><span>{num(s.sum)}만원</span></li>)}</ul></div> : <span className="wc-muted">숫자를 누르면 내역이 나와요.</span>}</div>
    </div>
  );
}

/* ── 전표 입력 ── */

type Entry = { id: number; account: string; debit: string; credit: string };
const ACCOUNTS = ['비품', '소모품비', '부가세대급금', '보통예금', '미지급금'];

/** 차변과 대변이 같아야 확정한다. 확정한 전표는 반대 전표로 바로잡는다. */
export function JournalEntry(_: P = {}) {
  const [rows, setRows] = useState<Entry[]>([{ id: 1, account: '비품', debit: '1,300,000', credit: '' }, { id: 2, account: '부가세대급금', debit: '130,000', credit: '' }, { id: 3, account: '보통예금', debit: '', credit: '1,400,000' }]);
  const [posted, setPosted] = useState(false);
  const [say, setSay] = useState('');
  const sum = (k: 'debit' | 'credit') => rows.reduce((s, r) => s + (whole(r[k]) ?? 0), 0);
  const d = sum('debit'), c = sum('credit');
  const bad = rows.some((r) => whole(r.debit) === null || whole(r.credit) === null);
  const gap = Math.abs(d - c);
  const ok = !bad && !gap && d > 0;
  const word = bad ? '금액은 숫자로 써 주세요.' : gap ? \`\${d > c ? '대변이' : '차변이'} \${num(gap)}원 모자라요.\` : d ? '차변과 대변이 맞아요.' : '금액을 써 주세요.';
  const set = (r: Entry, k: 'debit' | 'credit', v: string) => setRows(rows.map((x) => (x === r ? { ...x, [k]: v, ...(v ? { [k === 'debit' ? 'credit' : 'debit']: '' } : {}) } : x)));
  const tidy = (r: Entry, k: 'debit' | 'credit') => { const v = whole(r[k]); if (v) setRows(rows.map((x) => (x === r ? { ...x, [k]: num(v) } : x))); };
  return (
    <div className="wc bz">
      <BizHead title="노트북 구입" sub="2026년 12월 22일 · 일반 전표"><span className="wc-badge is-status">{posted ? '확정' : '쓰는 중'}</span></BizHead>
      <table className="bz-table bz-entry">
        <caption className="wc-visually-hidden">분개</caption>
        <thead><tr><th scope="col">계정과목</th><th scope="col" data-num>차변</th><th scope="col" data-num>대변</th><th scope="col"><span className="wc-visually-hidden">빼기</span></th></tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={r.id}>
            <td><select className="ws-select" aria-label={\`\${i + 1}번째 줄 계정과목\`} disabled={posted} value={r.account} onChange={(e) => setRows(rows.map((x) => (x === r ? { ...x, account: e.target.value } : x)))}>{ACCOUNTS.map((a) => <option key={a}>{a}</option>)}</select></td>
            {(['debit', 'credit'] as const).map((k) => <td key={k} data-label={k === 'debit' ? '차변' : '대변'}><input className="wc-input" inputMode="numeric" aria-label={\`\${i + 1}번째 줄 \${k === 'debit' ? '차변' : '대변'}\`} readOnly={posted} value={r[k]} aria-invalid={whole(r[k]) === null || undefined} onChange={(e) => set(r, k, e.target.value)} onBlur={() => tidy(r, k)} /></td>)}
            <td><button className="wc-icon-btn" aria-label={\`\${i + 1}번째 줄 빼기\`} disabled={posted || rows.length <= 2} onClick={() => setRows(rows.filter((x) => x !== r))}><Icon name="close" size={20} /></button></td>
          </tr>
        ))}</tbody>
        <tfoot><tr><th scope="row">합계</th><td data-num>{num(d)}</td><td data-num>{num(c)}</td><td /></tr></tfoot>
      </table>
      {!posted && <button className="wc-btn is-tonal" onClick={() => setRows([...rows, { id: Math.max(...rows.map((r) => r.id)) + 1, account: '소모품비', debit: d < c ? num(gap) : '', credit: d > c ? num(gap) : '' }])}><Icon name="add" size={18} />{gap && !bad ? \`모자란 \${num(gap)}원으로 줄 넣기\` : '줄 넣기'}</button>}
      <p className="bz-match" data-ok={ok}><Icon name={ok ? 'check_circle' : 'error'} size={20} /><span role="status">{say || word}</span></p>
      <div className="wc-row bz-end">{posted ? <button className="wc-btn is-outline" onClick={() => { setPosted(false); setRows(rows.map((r) => ({ ...r, debit: r.credit, credit: r.debit }))); setSay(''); }}>반대 전표 만들기</button> : <button className="wc-btn is-filled" disabled={!ok} onClick={() => { setPosted(true); setSay('확정했어요. 바로잡으려면 반대 전표를 만드세요.'); }}>확정</button>}</div>
    </div>
  );
}

/* ── 견적서 작성 ── */

type Goods = { id: number; name: string; count: number; price: string };

/** 수량·단가를 고치면 공급가액·세금·합계가 바로 바뀐다. 보내기 전에 받는 곳과 합계를 다시 보인다. */
export function InvoiceForm(_: P = {}) {
  const [to, setTo] = useState('한걸음 상사');
  const [rows, setRows] = useState<Goods[]>([{ id: 1, name: '업무용 노트북', count: 2, price: '1,300,000' }, { id: 2, name: '설치와 설명', count: 1, price: '150,000' }]);
  const [step, setStep] = useState<'edit' | 'check' | 'sent'>('edit');
  const [undo, setUndo] = useState<Goods[] | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const net = rows.reduce((s, r) => s + r.count * (whole(r.price) ?? 0), 0);
  const tax = Math.floor(net / 10);
  const bad = !to.trim() || !rows.length || rows.some((r) => !r.name.trim() || !whole(r.price));
  const set = (r: Goods, v: Partial<Goods>) => { setUndo(null); setRows(rows.map((x) => (x === r ? { ...x, ...v } : x))); };
  const lock = step !== 'edit';
  return (
    <div className="wc bz" ref={root}>
      <BizHead title="견적서" sub="12월 22일 · 1월 5일까지 유효"><span className="wc-badge is-status">{step === 'sent' ? '보냄' : '쓰는 중'}</span></BizHead>
      <label>받는 곳<input className="wc-input" value={to} readOnly={lock} aria-invalid={!to.trim() || undefined} onChange={(e) => setTo(e.target.value)} /></label>
      <ul className="bz-goods">
        {rows.map((r, i) => (
          <li key={r.id}>
            <input className="wc-input" aria-label={\`\${i + 1}번째 품목 이름\`} placeholder="품목 이름" value={r.name} readOnly={lock} onChange={(e) => set(r, { name: e.target.value })} />
            <span className="bz-count" role="group" aria-label={\`\${i + 1}번째 품목 수량\`}><button className="wc-icon-btn" aria-label="하나 빼기" disabled={lock || r.count === 1} onClick={() => set(r, { count: r.count - 1 })}><Icon name="remove" size={20} /></button><output>{r.count}</output><button className="wc-icon-btn" aria-label="하나 더하기" disabled={lock || r.count === 999} onClick={() => set(r, { count: r.count + 1 })}><Icon name="add" size={20} /></button></span>
            <input className="wc-input" inputMode="numeric" aria-label={\`\${i + 1}번째 품목 단가, 원\`} placeholder="단가" value={r.price} readOnly={lock} aria-invalid={whole(r.price) === null || undefined} onChange={(e) => set(r, { price: e.target.value })} onBlur={() => { const v = whole(r.price); if (v) setRows(rows.map((x) => (x === r ? { ...x, price: num(v) } : x))); }} />
            <b>{num(r.count * (whole(r.price) ?? 0))}원</b>
            <button className="wc-icon-btn" aria-label={\`\${i + 1}번째 품목 빼기\`} disabled={lock || rows.length === 1} onClick={() => { setUndo(rows); setRows(rows.filter((x) => x !== r)); requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[data-undo]')?.focus()); }}><Icon name="close" size={20} /></button>
          </li>
        ))}
      </ul>
      {!lock && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => { setUndo(null); setRows([...rows, { id: Math.max(...rows.map((r) => r.id)) + 1, name: '', count: 1, price: '' }]); }}><Icon name="add" size={18} />품목 넣기</button>{undo && <button data-undo className="wc-btn is-text" onClick={() => { setRows(undo); setUndo(null); }}>뺀 품목 되돌리기</button>}</div>}
      <dl className="bz-sum"><div><dt>공급가액</dt><dd>{num(net)}원</dd></div><div><dt>세금 10%</dt><dd>{num(tax)}원</dd></div><div><dt>합계</dt><dd>{num(net + tax)}원</dd></div></dl>
      <small className="wc-muted">세금은 1원 아래를 버려요.</small>
      {step === 'edit' && <div className="wc-row bz-end">{bad && <span className="wc-muted bz-grow">받는 곳, 품목 이름, 단가를 채워 주세요.</span>}<button className="wc-btn is-filled" disabled={bad} onClick={() => setStep('check')}>보내기</button></div>}
      {step === 'check' && <div className="bz-box" role="group" aria-label="보내기 전 확인"><b>{to}에 {num(net + tax)}원 견적서를 보낼까요?</b><p>보낸 뒤에는 고칠 수 없고 새 판을 만들어요.</p><div className="wc-row bz-end"><button className="wc-btn is-text" onClick={() => setStep('edit')}>더 고치기</button><button autoFocus className="wc-btn is-filled" onClick={() => setStep('sent')}>보내기</button></div></div>}
      {step === 'sent' && <div className="wc-row bz-end"><span className="bz-grow" role="status">견적서를 보냈어요.</span><button className="wc-btn is-outline" onClick={() => setStep('edit')}>새 판 만들기</button></div>}
    </div>
  );
}

/* ── 자원 예약표 ── */

const ROOMS = [{ name: '큰 회의실', info: '12명 · 화면' }, { name: '작은 회의실', info: '4명' }, { name: '전화방', info: '1명' }];
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
const NOW = 10;
type Book = { room: number; from: number; to: number; who: string; mine?: boolean };
const BOOKS: Book[] = [{ room: 0, from: 13, to: 15, who: '제품 회의' }, { room: 1, from: 11, to: 12, who: '면담', mine: true }, { room: 1, from: 15, to: 17, who: '잡힘' }, { room: 2, from: 10, to: 11, who: '잡힘' }];

/** 빈 칸을 누르면 시작, 한 번 더 누르면 끝. 사이에 찬 시간이 있으면 새로 시작한다. */
export function RoomBooking(_: P = {}) {
  const [books, setBooks] = useState(BOOKS);
  const [pick, setPick] = useState<{ room: number; from: number; to: number } | null>({ room: 0, from: 11, to: 12 });
  const [tab, setTab] = useState(0);
  const [at, setAt] = useState<[number, number]>([0, 11]);
  const [say, setSay] = useState('');
  const root = useRef<HTMLTableElement>(null);
  const book = (room: number, h: number) => books.find((b) => b.room === room && b.from <= h && h < b.to);
  const press = (room: number, h: number) => {
    const b = book(room, h);
    if (h < NOW) { setSay('지난 시간은 고를 수 없어요.'); return; }
    if (b) { setSay(b.mine ? \`내 예약, \${b.from}시부터 \${b.to}시까지예요.\` : \`\${b.from}시부터 \${b.to}시까지 잡혀 있어요.\`); return; }
    const from = pick?.room === room ? Math.min(pick.from, h) : h;
    const span = HOURS.filter((x) => x >= from && x <= h);
    const next = pick && pick.room === room && pick.to - pick.from === 1 && h > pick.from && span.every((x) => !book(room, x)) ? { room, from: pick.from, to: h + 1 } : { room, from: h, to: h + 1 };
    setPick(next);
    setSay(\`\${ROOMS[room].name}, \${next.from}시부터 \${next.to}시까지 골랐어요.\`);
  };
  const keys = (e: KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const s = step[e.key];
    if (!s) return;
    e.preventDefault();
    const n: [number, number] = [Math.min(2, Math.max(0, at[0] + s[0])), Math.min(17, Math.max(9, at[1] + s[1]))];
    setAt(n); setTab(n[0]);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(\`[data-at="\${n.join('-')}"]\`)?.focus());
  };
  const mine = books.find((b) => b.mine);
  return (
    <div className="wc bz">
      <BizHead title="회의실" sub="12월 22일 화요일" />
      <div className="bz-tabs" role="group" aria-label="보이는 회의실">{ROOMS.map((r, i) => <button key={r.name} className="wc-btn is-text" aria-pressed={tab === i} onClick={() => { setTab(i); setAt([i, at[1]]); }}>{r.name}</button>)}</div>
      <table className="bz-rooms" role="grid" aria-label="회의실 빈 시간" ref={root} onKeyDown={keys}>
        <thead><tr><th scope="col">회의실</th>{HOURS.map((h) => <th key={h} scope="col">{h}시</th>)}</tr></thead>
        <tbody>{ROOMS.map((r, i) => (
          <tr key={r.name} data-tab={tab === i || undefined}>
            <th scope="row">{r.name}<small>{r.info}</small></th>
            {HOURS.map((h) => {
              const b = book(i, h);
              const on = pick?.room === i && pick.from <= h && h < pick.to;
              const word = h < NOW && !b ? '지남' : b ? (b.mine ? '내 예약' : b.who) : on ? '고름' : '비어 있음';
              return <td key={h} role="gridcell" aria-selected={on}><button data-at={\`\${i}-\${h}\`} tabIndex={at[0] === i && at[1] === h ? 0 : -1} data-kind={b ? (b.mine ? 'mine' : 'full') : h < NOW ? 'past' : on ? 'on' : undefined} aria-label={\`\${r.name}, \${h}시, \${word}\`} aria-disabled={!!b || h < NOW || undefined} onFocus={() => setAt([i, h])} onClick={() => press(i, h)}><span className="bz-hour">{h}시</span><span>{b && h === b.from ? (b.mine ? '내 예약' : b.who) : on ? <Icon name="check" size={18} /> : ''}</span></button></td>;
            })}
          </tr>
        ))}</tbody>
      </table>
      <span className="wc-muted" role="status">{say}</span>
      <div className="wc-row bz-end">
        <span className="bz-grow">{pick ? <><b>{ROOMS[pick.room].name}</b> {pick.from}시~{pick.to}시</> : '빈 시간을 골라 주세요.'}</span>
        {mine && <button className="wc-btn is-text" onClick={() => { setBooks(books.filter((b) => b !== mine)); setSay(\`\${ROOMS[mine.room].name} \${mine.from}시 예약을 뺐어요.\`); }}>{mine.from}시 내 예약 빼기</button>}
        <button className="wc-btn is-filled" disabled={!pick} onClick={() => { setBooks([...books, { ...pick!, who: '내 예약', mine: true }]); setSay(\`\${ROOMS[pick!.room].name}을 \${pick!.from}시부터 \${pick!.to}시까지 잡았어요.\`); setPick(null); }}>예약</button>
      </div>
    </div>
  );
}

/* ── 근무 시간표 ── */

const DAYS = ['월', '화', '수', '목', '금'];
const HOLIDAY = 4; // 12월 25일
const LIMIT = 8;
/** "1:30" 과 "1.5" 를 모두 읽는다. 0.5 단위가 아니면 null. */
const hours = (s: string) => { const t = s.trim(); if (!t) return 0; const m = /^(\\d{1,2}):([0-5]\\d)$/.exec(t); const v = m ? Number(m[1]) + Number(m[2]) / 60 : /^\\d{1,2}(\\.\\d)?$/.test(t) ? Number(t) : NaN; return v <= 24 && Number.isInteger(v * 2) ? v : null; };

/** 일마다 쓴 시간. 적은 것은 바로 저장되고 내기는 따로 한다. */
export function Timesheet(_: P = {}) {
  const [rows, setRows] = useState([{ name: '단어장 제작', cells: ['4', '5', '6', '', ''] }, { name: '고객 문의', cells: ['2', '1:30', '3', '', ''] }, { name: '회의', cells: ['1', '1', '', '', ''] }]);
  const [day, setDay] = useState(1);
  const [sent, setSent] = useState(false);
  const total = (d: number) => rows.reduce((s, r) => s + (hours(r.cells[d]) ?? 0), 0);
  const week = DAYS.reduce((s, _d, i) => s + total(i), 0);
  const over = DAYS.flatMap((d, i) => (total(i) > LIMIT ? [\`\${d}요일이 \${total(i) - LIMIT}시간 넘었어요.\`] : []));
  const bad = rows.some((r) => r.cells.some((c) => hours(c) === null));
  return (
    <div className="wc bz">
      <BizHead title="근무 시간" sub="12월 21일~25일"><span className="wc-badge is-status">{sent ? '냈음' : '쓰는 중'}</span></BizHead>
      <div className="bz-tabs" role="group" aria-label="보이는 요일">{DAYS.map((d, i) => <button key={d} className="wc-btn is-text" aria-pressed={day === i} aria-label={\`\${d}요일\`} onClick={() => setDay(i)}>{d}</button>)}</div>
      <table className="bz-table bz-time">
        <caption className="wc-visually-hidden">일마다 쓴 시간</caption>
        <thead><tr><th scope="col">한 일</th>{DAYS.map((d, i) => <th key={d} scope="col" data-tab={day === i || undefined}>{d} {21 + i}{i === HOLIDAY && <small>휴일</small>}</th>)}<th scope="col">합계</th></tr></thead>
        <tbody>{rows.map((r, n) => (
          <tr key={r.name}><th scope="row">{r.name}</th>
            {r.cells.map((c, i) => <td key={i} data-tab={day === i || undefined} data-off={i === HOLIDAY || undefined}><input className="wc-input" inputMode="decimal" aria-label={\`\${r.name}, \${DAYS[i]}요일\`} readOnly={sent} value={c} aria-invalid={hours(c) === null || undefined} onChange={(e) => setRows(rows.map((x, j) => (j === n ? { ...x, cells: x.cells.map((y, k) => (k === i ? e.target.value : y)) } : x)))} /></td>)}
            <td><b>{r.cells.reduce((s, c) => s + (hours(c) ?? 0), 0)}</b></td></tr>
        ))}</tbody>
        <tfoot><tr><th scope="row">합계</th>{DAYS.map((d, i) => <td key={d} data-tab={day === i || undefined} data-over={total(i) > LIMIT || undefined}>{total(i)}</td>)}<td>{week}</td></tr></tfoot>
      </table>
      <span className={bad || over.length ? 'wc-error' : 'wc-muted'} role="status">{bad ? '시간은 0.5 단위로 써 주세요. 예: 1.5 또는 1:30' : over.join(' ') || (sent ? \`이번 주 \${week}시간을 냈어요.\` : '적은 시간은 바로 저장돼요.')}</span>
      <div className="wc-row bz-end">{sent ? <button className="wc-btn is-outline" onClick={() => setSent(false)}>돌려받기</button> : <button className="wc-btn is-filled" disabled={bad || !week} onClick={() => setSent(true)}>이번 주 내기</button>}</div>
    </div>
  );
}
`,"./common/Comms.tsx":`import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { josa } from './josa';
import './common.css';
import './comms.css';

/*
 * WSDS 1.4.0 명세 가운데 소통·업무 12종의 공통 예제.
 * 사람 이름과 글은 만든 예시다. 권한과 읽음 표시는 서버가 정한다.
 */
type P = { thumb?: boolean };
const Face = ({ name }: { name: string }) => <i className="cm-face" aria-hidden="true">{name.slice(0, 1)}</i>;

const MENUS: { name: string; items: string[] }[] = [
  { name: '제품', items: ['학습 앱', '단어장', '모의시험'] },
  { name: '학습 자료', items: ['무료 강의', '기출 문제', '용어 사전'] },
  { name: '요금', items: [] },
  { name: '고객 지원', items: ['공지', '자주 묻는 질문', '1:1 문의'] },
];

/** GNB. 하위 메뉴는 눌러서 연다. 좁으면 전체 메뉴 단추 하나로 접는다. */
export function GlobalNav({ thumb = false }: P = {}) {
  const [open, setOpen] = useState<number | null>(thumb ? 0 : null);
  const [all, setAll] = useState(false);
  const [now, setNow] = useState('학습 앱');
  const root = useRef<HTMLElement>(null);
  const go = (page: string) => { setNow(page); setOpen(null); setAll(false); };
  const close = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    root.current?.querySelector<HTMLElement>(all ? '.cm-all' : '[aria-expanded="true"]')?.focus();
    setOpen(null); setAll(false);
  };
  const link = (page: string) => <a key={page} href="#gnb" aria-current={now === page ? 'page' : undefined} onClick={(e) => { e.preventDefault(); go(page); }}>{page}</a>;
  return (
    <div className="wc cm cm-site">
      <header className="cm-gnb" ref={root} onKeyDown={close} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && !thumb) setOpen(null); }}>
        <button className="wc-icon-btn cm-all" aria-label="전체 메뉴" aria-expanded={all} onClick={() => setAll(!all)}><Icon name={all ? 'close' : 'menu'} /></button>
        <a className="cm-logo" href="#gnb" onClick={(e) => e.preventDefault()}>한걸음</a>
        <nav aria-label="전역 메뉴" data-open={all || undefined}>
          <ul>
            {MENUS.map((m, i) => (
              <li key={m.name}>
                {m.items.length ? (
                  <button aria-expanded={open === i} data-here={m.items.includes(now) || undefined} onClick={() => setOpen(open === i ? null : i)}>{m.name}<Icon name="keyboard_arrow_down" size={18} /></button>
                ) : link(m.name)}
                {open === i && <div className="cm-sub">{m.items.map(link)}</div>}
              </li>
            ))}
          </ul>
        </nav>
        <button className="wc-icon-btn" aria-label="검색"><Icon name="search" /></button>
        <button className="wc-btn is-filled">시작하기</button>
      </header>
      <main><p className="wc-muted" role="status">지금 페이지</p><h3>{now}</h3><div className="cm-ph" aria-hidden="true" /></main>
    </div>
  );
}

const TREE: { name: string; icon: IconName; items: { name: string; count?: number }[] }[] = [
  { name: '주문', icon: 'shopping_cart', items: [{ name: '전체 주문' }, { name: '배송 준비', count: 4 }, { name: '취소·환불', count: 1 }] },
  { name: '상품', icon: 'inventory_2', items: [{ name: '상품 목록' }, { name: '재고' }] },
  { name: '설정', icon: 'settings', items: [{ name: '배송 정책' }, { name: '직원 권한' }] },
];

/** LNB. 지금 영역의 하위 화면만 보인다. 좁으면 지금 위치 단추로 접는다. */
export function LocalNav(_: P = {}) {
  const [now, setNow] = useState('배송 준비');
  const [fold, setFold] = useState<string[]>(['설정']);
  const [show, setShow] = useState(false);
  const area = TREE.find((g) => g.items.some((x) => x.name === now))!;
  return (
    <div className="wc cm cm-lnb"><div className="cm-pane">
      <button className="wc-btn is-outline cm-where" aria-expanded={show} onClick={() => setShow(!show)}>{area.name} › {now}<Icon name="keyboard_arrow_down" size={18} /></button>
      <nav aria-label="쇼핑몰 관리 메뉴" data-open={show || undefined}>
        <h3>쇼핑몰 관리</h3>
        {TREE.map((g) => {
          const shut = fold.includes(g.name);
          return (
            <section key={g.name}>
              <button aria-expanded={!shut} onClick={() => setFold(shut ? fold.filter((x) => x !== g.name) : [...fold, g.name])}><Icon name={g.icon} size={20} />{g.name}<Icon name="keyboard_arrow_down" size={18} /></button>
              {!shut && (
                <ul>{g.items.map((x) => (
                  <li key={x.name}><a href="#lnb" aria-current={now === x.name ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setNow(x.name); setShow(false); }}>{x.name}{x.count && <em aria-label={\`\${x.count}건\`}>{x.count}</em>}</a></li>
                ))}</ul>
              )}
            </section>
          );
        })}
      </nav>
      <main><p className="wc-muted">쇼핑몰 관리 › {area.name}</p><h3 role="status">{now}</h3><div className="cm-ph" aria-hidden="true" /></main>
    </div></div>
  );
}

type Post = { id: number; tag: string; title: string; by: string; date: string; views: number; replies: number; pin?: boolean; fresh?: boolean };
const POSTS: Post[] = [
  { id: 1, tag: '공지', title: '12월 31일 서비스 점검 안내', by: '운영팀', date: '12.20', views: 1204, replies: 3, pin: true },
  { id: 2, tag: '질문', title: 'N3 문법은 어떤 순서로 보면 좋을까요?', by: '하루', date: '10:42', views: 58, replies: 7, fresh: true },
  { id: 3, tag: '후기', title: '석 달 공부하고 합격한 이야기', by: '민지', date: '09:15', views: 312, replies: 21, fresh: true },
  { id: 4, tag: '자료', title: '듣기 받아쓰기 연습 종이 나눠요', by: '도윤', date: '12.21', views: 96, replies: 4 },
  { id: 5, tag: '질문', title: '알림 시각을 바꾸고 싶어요', by: '서아', date: '12.21', views: 41, replies: 2 },
  { id: 6, tag: '후기', title: '출퇴근 20분 활용법', by: '지호', date: '12.19', views: 187, replies: 9 },
];
const TAGS = ['전체', '질문', '후기', '자료'];

/** 공지는 위에 고정하고 갈래·검색·쪽 번호로 찾는다. 읽은 글은 흐리게 하고 다시 돌아와도 자리를 지킨다. */
export function BoardList({ thumb = false }: P = {}) {
  const [tag, setTag] = useState('전체');
  const [word, setWord] = useState('');
  const [page, setPage] = useState(0);
  const [read, setRead] = useState<number[]>([4]);
  const hit = POSTS.filter((p) => !p.pin && (tag === '전체' || p.tag === tag) && p.title.includes(word.trim()));
  const pages = Math.max(1, Math.ceil(hit.length / 3));
  const rows = [...POSTS.filter((p) => p.pin && page === 0 && !word), ...hit.slice(page * 3, page * 3 + 3)];
  return (
    <div className="wc cm">
      <div className="cm-head"><h3>자유 게시판</h3><button className="wc-btn is-filled"><Icon name="edit" size={18} />글쓰기</button></div>
      <div className="cm-tools">
        <div role="group" aria-label="갈래">{TAGS.map((t) => <button key={t} className="wc-btn is-outline" aria-pressed={tag === t} onClick={() => { setTag(t); setPage(0); }}>{t}</button>)}</div>
        <label className="cm-find"><Icon name="search" size={20} /><span className="wc-visually-hidden">제목에서 찾기</span><input type="search" placeholder="제목에서 찾기" value={word} onChange={(e) => { setWord(e.target.value); setPage(0); }} /></label>
      </div>
      <ul className="cm-posts">
        {rows.map((p) => (
          <li key={p.id} data-pin={p.pin || undefined} data-read={read.includes(p.id) || undefined}>
            <a href="#post" onClick={(e) => { e.preventDefault(); setRead([...read, p.id]); }}>
              <span className="cm-tag">{p.pin && <Icon name="keep" size={14} filled />}{p.tag}</span>
              <b>{p.title}{p.fresh && !read.includes(p.id) && <em>새 글</em>}</b>
              <span className="cm-re"><Icon name="chat_bubble" size={16} /><span className="wc-visually-hidden">댓글</span>{p.replies}</span>
              <span className="wc-muted">{p.by} · {p.date} · 조회 {p.views.toLocaleString()}{read.includes(p.id) && ' · 읽음'}</span>
            </a>
          </li>
        ))}
        {!rows.length && <li className="cm-none"><b>찾는 글이 없어요</b><button className="wc-btn is-tonal" onClick={() => { setTag('전체'); setWord(''); }}>조건 지우기</button></li>}
      </ul>
      {!thumb && <nav className="cm-pages" aria-label="쪽">
        <button className="wc-icon-btn" aria-label="이전 쪽" disabled={!page} onClick={() => setPage(page - 1)}><Icon name="chevron_left" /></button>
        {Array.from({ length: pages }, (_x, i) => <button key={i} className="wc-btn is-text" aria-current={page === i ? 'page' : undefined} aria-label={\`\${i + 1}쪽\`} onClick={() => setPage(i)}>{i + 1}</button>)}
        <button className="wc-icon-btn" aria-label="다음 쪽" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}><Icon name="chevron_right" /></button>
      </nav>}
    </div>
  );
}

/** 글 하나. 본문 폭을 정하고 앞뒤 글과 목록으로 돌아가는 길을 둔다. */
export function BoardPost(_: P = {}) {
  const [like, setLike] = useState(false);
  const [save, setSave] = useState(false);
  const [say, setSay] = useState('');
  return (
    <article className="wc cm cm-post">
      <p className="cm-tag">후기</p>
      <h3>석 달 공부하고 합격한 이야기</h3>
      <div className="cm-by"><Face name="민지" /><div><b>민지</b><p className="wc-muted">12월 22일 09:15 · 조회 312</p></div>
        <button className="wc-icon-btn" aria-label="글 신고" onClick={() => setSay('신고할 이유를 고르는 화면으로 가요.')}><Icon name="flag" /></button></div>
      <p>퇴근하고 매일 40분씩만 봤어요. 처음 한 달은 단어, 그다음은 문법, 마지막 한 달은 모의시험만 풀었습니다.</p>
      <p>가장 도움이 된 것은 <b>틀린 문제만 다시 보는 것</b>이었어요.</p>
      <a className="cm-file" href="#file" onClick={(e) => { e.preventDefault(); setSay('학습 계획표.pdf를 내려받아요.'); }}><Icon name="attach_file" size={20} /><span><b>학습 계획표.pdf</b><small>240KB</small></span><Icon name="download" size={20} /></a>
      <div className="cm-acts">
        <button className="wc-btn is-outline" aria-pressed={like} onClick={() => setLike(!like)}><Icon name="thumb_up" size={18} filled={like} />도움돼요 {28 + Number(like)}</button>
        <button className="wc-btn is-outline" aria-pressed={save} onClick={() => setSave(!save)}><Icon name="bookmark" size={18} filled={save} />{save ? '저장함' : '저장'}</button>
        <span className="wc-muted" role="status">{say}</span>
      </div>
      <nav aria-label="앞뒤 글" className="cm-next">
        {[['다음 글', 'N3 문법은 어떤 순서로 보면 좋을까요?'], ['이전 글', '듣기 받아쓰기 연습 종이 나눠요']].map(([a, b]) => <a key={a} href="#post" onClick={(e) => { e.preventDefault(); setSay(\`\${a}로 가요.\`); }}><span>{a}</span>{b}</a>)}
      </nav>
      <button className="wc-btn is-tonal">목록으로</button>
    </article>
  );
}

type Mail = { id: number; from: string; subject: string; text: string; at: string; unread?: boolean; star?: boolean; file?: boolean };
const MAILS: Mail[] = [
  { id: 1, from: '김하루', subject: '1월 강의 일정 확인 부탁드려요', text: '첨부한 표에서 화요일 저녁반만 봐 주시면…', at: '14:20', unread: true, file: true },
  { id: 2, from: '정산팀', subject: '12월 정산 내역이 나왔어요', text: '확정 전까지 고칠 수 있어요. 마감은 26일…', at: '11:03', unread: true },
  { id: 3, from: '이민지', subject: 'Re: 표지 시안', text: '두 번째 안이 좋아요. 글자만 조금 키워…', at: '어제', star: true },
  { id: 4, from: '박도윤', subject: '녹음 파일 다시 보냅니다', text: '3과 소리가 작아서 다시 녹음했습니다.', at: '12.19', file: true },
];

/** 메일함. 여러 개를 고르면 도구 줄이 바뀌고 보관은 되돌릴 수 있다. */
export function MailList(_: P = {}) {
  const [mails, setMails] = useState(MAILS);
  const [pick, setPick] = useState<number[]>([]);
  const [undo, setUndo] = useState<{ mails: Mail[]; say: string } | null>(null);
  const unread = mails.filter((m) => m.unread).length;
  const all = mails.length > 0 && pick.length === mails.length;
  const patch = (ids: number[], v: Partial<Mail>) => setMails(mails.map((m) => (ids.includes(m.id) ? { ...m, ...v } : m)));
  const archive = () => { setUndo({ mails, say: \`\${pick.length}통을 보관했어요.\` }); setMails(mails.filter((m) => !pick.includes(m.id))); setPick([]); };
  return (
    <div className="wc cm">
      <div className="cm-head"><h3>받은 메일함</h3><span className="wc-muted">안 읽음 {unread}</span></div>
      <div className="cm-bar" role="toolbar" aria-label="메일 도구">
        <label><input type="checkbox" checked={all} ref={(el) => { if (el) el.indeterminate = pick.length > 0 && !all; }} onChange={() => setPick(all ? [] : mails.map((m) => m.id))} />{pick.length ? \`\${pick.length}통 고름\` : '모두 고르기'}</label>
        {pick.length > 0 && <>
          <button className="wc-btn is-text" onClick={archive}><Icon name="archive" size={18} />보관</button>
          <button className="wc-btn is-text" onClick={() => { patch(pick, { unread: false }); setPick([]); }}><Icon name="drafts" size={18} />읽음</button>
        </>}
      </div>
      <ul className="cm-mails">
        {mails.map((m) => (
          <li key={m.id} data-unread={m.unread || undefined} data-pick={pick.includes(m.id) || undefined}>
            <label><input type="checkbox" aria-label={\`\${m.from}, \${m.subject} 고르기\`} checked={pick.includes(m.id)} onChange={() => setPick(pick.includes(m.id) ? pick.filter((x) => x !== m.id) : [...pick, m.id])} /></label>
            <a href="#mail" onClick={(e) => { e.preventDefault(); patch([m.id], { unread: false }); }}>
              <span className="cm-from">{m.unread && <i aria-hidden="true" />}{m.unread && <span className="wc-visually-hidden">안 읽음,</span>}{m.from}</span>
              <time>{m.file && <><Icon name="attach_file" size={16} /><span className="wc-visually-hidden">첨부 있음,</span></>}{m.at}</time>
              <b>{m.subject}</b><span className="wc-muted">{m.text}</span>
            </a>
            <button className="wc-icon-btn" aria-label={\`\${m.subject} 별표\`} aria-pressed={!!m.star} onClick={() => patch([m.id], { star: !m.star })}><Icon name="star" filled={m.star} /></button>
          </li>
        ))}
        {!mails.length && <li className="cm-none"><b>메일을 모두 정리했어요</b></li>}
      </ul>
      <div className="wc-row cm-undo"><span className="wc-muted" role="status">{undo?.say}</span>{undo && <button className="wc-btn is-text" onClick={() => { setMails(undo.mails); setUndo(null); }}>되돌리기</button>}</div>
    </div>
  );
}

/** 메일 읽기. 바깥에서 온 메일과 막아 둔 그림을 글자로 알린다. 앞 메일은 접어 둔다. */
export function MailView(_: P = {}) {
  const [who, setWho] = useState(false);
  const [img, setImg] = useState(false);
  const [old, setOld] = useState(false);
  const [say, setSay] = useState('');
  return (
    <article className="wc cm cm-post">
      <h3>1월 강의 일정 확인 부탁드려요</h3>
      <div className="cm-by"><Face name="김하루" /><div><b>김하루</b> <span className="cm-out">바깥 메일</span><p><button className="cm-who" aria-expanded={who} onClick={() => setWho(!who)}>나에게<Icon name="keyboard_arrow_down" size={16} /></button></p></div><time className="wc-muted">14:20</time></div>
      {who && <dl className="cm-dl"><dt>보낸 사람</dt><dd>haru@example.com</dd><dt>받는 사람</dt><dd>me@example.com</dd><dt>참조</dt><dd>team@example.com</dd></dl>}
      {!img && <p className="cm-note"><Icon name="image" size={20} />바깥 그림을 막아 두었어요.<button className="wc-btn is-text" onClick={() => setImg(true)}>그림 보기</button></p>}
      <p>안녕하세요. 첨부한 표에서 화요일 저녁반 시간만 확인해 주세요. 목요일까지 알려 주시면 바로 공지하겠습니다.</p>
      {img && <div className="cm-ph is-pic" role="img" aria-label="강의실 약도" />}
      <a className="cm-file" href="#file" onClick={(e) => { e.preventDefault(); setSay('1월 일정.xlsx를 열어요.'); }}><Icon name="attach_file" size={20} /><span><b>1월 일정.xlsx</b><small>18KB · 검사 끝남</small></span><Icon name="download" size={20} /></a>
      <button className="wc-btn is-text cm-old" aria-expanded={old} onClick={() => setOld(!old)}>앞 메일 2통 {old ? '접기' : '보기'}</button>
      {old && <blockquote>12월 20일, 나: 저녁반을 하나 늘릴 수 있을까요?<br />12월 19일, 김하루: 1월 수요를 조사했어요.</blockquote>}
      <div className="cm-acts">
        {([['reply', '답장'], ['reply_all', '모두에게 답장'], ['forward', '전달']] as [IconName, string][]).map(([i, t], n) => <button key={t} className={\`wc-btn \${n ? 'is-outline' : 'is-filled'}\`} onClick={() => setSay(\`\${t} 창을 열어요.\`)}><Icon name={i} size={18} />{t}</button>)}
      </div>
      <span className="wc-muted" role="status">{say}</span>
    </article>
  );
}

const okMail = (x: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(x);

/** 메일 쓰기. 빠진 첨부를 보내기 전에 묻고, 보낸 뒤 몇 초 동안 취소할 수 있다. */
export function MailComposer(_: P = {}) {
  const id = useId();
  const [to, setTo] = useState(['haru@example.com']);
  const [typing, setTyping] = useState('');
  const [cc, setCc] = useState(false);
  const [subject, setSubject] = useState('Re: 1월 강의 일정');
  const [body, setBody] = useState('확인했습니다. 고친 표를 첨부합니다.');
  const [file, setFile] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'write' | 'ask' | 'sent'>('write');
  const add = () => {
    const v = typing.trim().replace(/,$/, '');
    if (!v) return true;
    if (!okMail(v)) { setError(\`\${v}는 메일 주소가 아니에요.\`); return false; }
    if (!to.includes(v)) setTo([...to, v]);
    setTyping(''); setError(''); return true;
  };
  const send = () => {
    if (!add()) return;
    if (!to.length && !typing.trim()) { setError('받는 사람을 한 명 이상 넣어 주세요.'); return; }
    setStep(body.includes('첨부') && !file ? 'ask' : 'sent');
  };
  if (step === 'sent') return <div className="wc cm"><div className="cm-sent" role="status"><Icon name="check_circle" size={32} filled /><b>메일을 보내고 있어요</b><span className="wc-muted">10초 안에 취소할 수 있어요.</span><button className="wc-btn is-tonal" onClick={() => setStep('write')}>보내기 취소</button></div></div>;
  return (
    <form className="wc cm cm-compose" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <h3>새 메일</h3>
      <div className="cm-to"><label htmlFor={id}>받는 사람</label>
        <div>
          {to.map((x) => <span key={x}>{x}<button type="button" aria-label={\`\${x} 빼기\`} onClick={() => setTo(to.filter((y) => y !== x))}><Icon name="close" size={16} /></button></span>)}
          <input id={id} type="text" inputMode="email" autoComplete="off" value={typing} aria-invalid={!!error} aria-describedby={\`\${id}e\`} onChange={(e) => setTyping(e.target.value)} onBlur={add} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ',') && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} />
        </div>
        {!cc && <button type="button" className="wc-btn is-text" onClick={() => setCc(true)}>참조</button>}
      </div>
      <p className="wc-error" id={\`\${id}e\`} role="alert">{error}</p>
      {cc && <label className="cm-line">참조<input type="email" /></label>}
      <label className="cm-line">제목<input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
      <label className="wc-visually-hidden" htmlFor={\`\${id}b\`}>내용</label>
      <textarea id={\`\${id}b\`} rows={5} value={body} onChange={(e) => setBody(e.target.value)} />
      {file && <span className="cm-file"><Icon name="attach_file" size={20} /><span><b>1월 일정.xlsx</b><small>18KB</small></span><button type="button" className="wc-icon-btn" aria-label="1월 일정.xlsx 빼기" onClick={() => setFile(false)}><Icon name="close" /></button></span>}
      {step === 'ask' ? (
        <div className="cm-ask" role="alert"><b>첨부한다고 썼는데 파일이 없어요.</b><div><button type="button" className="wc-btn is-filled" onClick={() => { setFile(true); setStep('write'); }}>파일 첨부</button><button type="button" className="wc-btn is-text" onClick={() => setStep('sent')}>그냥 보내기</button></div></div>
      ) : (
        <div className="cm-acts"><button className="wc-btn is-filled"><Icon name="send" size={18} />보내기</button><button type="button" className="wc-icon-btn" aria-label="파일 첨부" onClick={() => setFile(true)}><Icon name="attach_file" /></button><span className="wc-muted">임시 저장함 · 방금</span></div>
      )}
    </form>
  );
}

type Msg = { id: number; by: string; at: string; text: ReactNode; join?: boolean; seen: number; hand: boolean; replies?: number };
const MESSAGES: Msg[] = [
  { id: 1, by: '김하루', at: '10:02', text: '1월 단어장 표지가 나왔어요. 의견 주세요.', seen: 2, hand: true, replies: 3 },
  { id: 2, by: '김하루', at: '10:03', text: '오늘 5시까지 받을게요.', join: true, seen: 0, hand: false },
  { id: 3, by: '이민지', at: '10:15', text: <><mark>@나</mark> 글자 크기만 봐 주실 수 있나요?</>, seen: 0, hand: false },
];

/** 채널 메시지. 이어 쓴 글은 묶고, 날짜와 새 메시지 선을 둔다. 할 일은 가리키지 않아도 보인다. */
export function ChannelMessage(_: P = {}) {
  const [list, setList] = useState(MESSAGES);
  const [saved, setSaved] = useState<number[]>([]);
  const [say, setSay] = useState('');
  const hand = (id: number) => setList(list.map((m) => (m.id === id ? { ...m, hand: !m.hand, seen: m.seen + (m.hand ? -1 : 1) } : m)));
  return (
    <div className="wc cm">
      <div className="cm-head"><h3># 단어장-제작</h3><span className="wc-muted">6명</span></div>
      <p className="cm-cut"><span>오늘</span></p>
      <ul className="cm-chat">
        {list.map((m) => (
          <li key={m.id} data-join={m.join || undefined}>
            {m.id === 3 && <p className="cm-cut is-new"><span>여기부터 새 메시지</span></p>}
            <article aria-label={\`\${m.by}, \${m.at}\`}>
              {m.join ? <time>{m.at}</time> : <Face name={m.by} />}
              <div>
                {!m.join && <p><b>{m.by}</b> <time>{m.at}</time></p>}
                <p>{m.text}</p>
                <div className="cm-under">
                  {m.seen > 0 && <button aria-pressed={m.hand} aria-label={\`확인했어요, \${m.seen}명\`} onClick={() => hand(m.id)}><Icon name="check" size={16} />{m.seen}</button>}
                  {m.replies && <button onClick={() => setSay('스레드를 옆에 열어요.')}><Icon name="forum" size={16} />답글 {m.replies}개</button>}
                </div>
              </div>
              <span className="cm-do" role="group" aria-label={\`\${m.by} 메시지에 할 일\`}>
                {!m.seen && <button className="wc-icon-btn" aria-label="확인했어요" onClick={() => hand(m.id)}><Icon name="check" size={20} /></button>}
                <button className="wc-icon-btn" aria-label="스레드로 답하기" onClick={() => setSay('스레드를 옆에 열어요.')}><Icon name="reply" size={20} /></button>
                <button className="wc-icon-btn" aria-label="나중에 볼 글로 저장" aria-pressed={saved.includes(m.id)} onClick={() => setSaved(saved.includes(m.id) ? saved.filter((x) => x !== m.id) : [...saved, m.id])}><Icon name="bookmark" size={20} filled={saved.includes(m.id)} /></button>
              </span>
            </article>
          </li>
        ))}
      </ul>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

/** 스레드. 원글을 위에 붙이고 답글은 한 단계만 둔다. 채널에도 보낼지는 고르게 한다. */
export function ThreadPanel(_: P = {}) {
  const [replies, setReplies] = useState([{ by: '이민지', at: '10:08', text: '두 번째 안이 눈에 더 띄어요.' }, { by: '박도윤', at: '10:11', text: '저도요. 제목만 조금 크게요.' }]);
  const [text, setText] = useState('');
  const [also, setAlso] = useState(false);
  const [watch, setWatch] = useState(true);
  const [say, setSay] = useState('');
  const send = () => { if (!text.trim()) return; setReplies([...replies, { by: '나', at: '지금', text: text.trim() }]); setSay(also ? '답글을 달고 채널에도 보냈어요.' : '답글을 달았어요.'); setText(''); setAlso(false); };
  return (
    <aside className="wc cm cm-thread" aria-label="스레드">
      <div className="cm-head"><div><h3>스레드</h3><span className="wc-muted"># 단어장-제작</span></div>
        <button className="wc-icon-btn" aria-label="이 스레드 알림" aria-pressed={watch} onClick={() => setWatch(!watch)}><Icon name={watch ? 'notifications' : 'notifications_off'} filled={watch} /></button><button className="wc-icon-btn" aria-label="스레드 닫기"><Icon name="close" /></button></div>
      <article className="cm-origin"><Face name="김하루" /><div><p><b>김하루</b> <time>10:02</time></p><p>1월 단어장 표지가 나왔어요. 의견 주세요.</p></div></article>
      <p className="cm-cut"><span>답글 {replies.length}개</span></p>
      <ul className="cm-chat">{replies.map((r, i) => <li key={i}><article><Face name={r.by} /><div><p><b>{r.by}</b> <time>{r.at}</time></p><p>{r.text}</p></div></article></li>)}</ul>
      <form onSubmit={(e) => { e.preventDefault(); send(); }}>
        <div className="cm-send"><input aria-label="답글" placeholder="답글 쓰기" value={text} onChange={(e) => setText(e.target.value)} /><button className="wc-icon-btn" aria-label="답글 보내기" disabled={!text.trim()}><Icon name="send" filled /></button></div>
        <label className="cm-also"><input type="checkbox" checked={also} onChange={(e) => setAlso(e.target.checked)} />채널에도 보내기</label>
      </form>
      <span className="wc-muted" role="status">{say}</span>
    </aside>
  );
}

const PEOPLE = ['김하루', '이민지', '박도윤'];

/** 메시지 입력. @로 사람을 부르고, 보내지 못한 글은 남긴다. 조합 중 Enter 로 보내지 않는다. */
export function MessageComposer({ thumb = false }: P = {}) {
  const [text, setText] = useState(thumb ? '@' : '');
  const [file, setFile] = useState(false);
  const [on, setOn] = useState(0);
  const [log, setLog] = useState<{ text: string; fail?: boolean }[]>([{ text: '표지 파일 올렸어요.', fail: true }]);
  const area = useRef<HTMLTextAreaElement>(null);
  const at = /@([^\\s@]*)$/.exec(text);
  const names = at ? PEOPLE.filter((p) => p.includes(at[1])) : [];
  const call = (name: string) => { setText(text.replace(/@[^\\s@]*$/, \`@\${name} \`)); setOn(0); area.current?.focus(); };
  const send = () => { if (!text.trim() && !file) return; setLog([...log, { text: text.trim() || '사진 1장' }]); setText(''); setFile(false); };
  const key = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (names.length) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOn((on + (e.key === 'ArrowDown' ? 1 : names.length - 1)) % names.length); return; }
      if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); call(names[on] ?? names[0]); return; }
      if (e.key === 'Escape') { e.preventDefault(); setText(\`\${text} \`); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };
  return (
    <div className="wc cm cm-write">
      <ul className="cm-mine" aria-live="polite">{log.slice(-3).map((m, i) => <li key={i} data-fail={m.fail || undefined}><p>{m.text}</p>{m.fail && <span><Icon name="error" size={16} />보내지 못했어요<button className="wc-btn is-text" onClick={() => setLog(log.map((x) => (x === m ? { text: x.text } : x)))}>다시 보내기</button></span>}</li>)}</ul>
      <div className="cm-box">
        {names.length > 0 && <ul role="listbox" className="ws-pop cm-people" id="cm-people" aria-label="부를 사람">{names.map((n, i) => <li key={n} id={\`cm-p\${i}\`} role="option" aria-selected={on === i} className={'ws-opt' + (on === i ? ' is-active' : '')} onMouseDown={(e) => { e.preventDefault(); call(n); }}><Face name={n} />{n}</li>)}</ul>}
        {file && <span className="cm-chip"><Icon name="image" size={18} />표지.png<button aria-label="표지.png 빼기" onClick={() => setFile(false)}><Icon name="close" size={16} /></button></span>}
        <textarea ref={area} rows={2} aria-label="메시지, 단어장-제작" placeholder="# 단어장-제작에 쓰기" value={text} role="combobox" aria-expanded={names.length > 0} aria-controls="cm-people" aria-activedescendant={names.length ? \`cm-p\${on}\` : undefined} onChange={(e) => { setText(e.target.value); setOn(0); }} onKeyDown={key} />
        <div><button className="wc-icon-btn" aria-label="파일 첨부" onClick={() => setFile(true)}><Icon name="add" /></button><button className="wc-icon-btn" aria-label="사람 부르기" onClick={() => { setText(\`\${text}@\`); area.current?.focus(); }}><Icon name="alternate_email" /></button><small>Enter 보내기 · Shift+Enter 줄 바꿈</small><button className="wc-icon-btn is-send" aria-label="보내기" disabled={!text.trim() && !file} onClick={send}><Icon name="send" filled /></button></div>
      </div>
    </div>
  );
}

type Note = { id: number; who: string; text: string; at: string; unread?: boolean; seen?: boolean };
const NOTES: { got: Note[]; sent: Note[] } = {
  got: [{ id: 1, who: '이민지', text: '스터디 자리 하나 비었어요. 같이 하실래요?', at: '12:30', unread: true }, { id: 2, who: '운영팀', text: '신고하신 글을 처리했어요. 알려 주셔서 고맙습니다.', at: '어제' }],
  sent: [{ id: 3, who: '박도윤', text: '자료 잘 받았어요!', at: '12.20', seen: true }, { id: 4, who: '김하루', text: '금요일에 시간 괜찮으세요?', at: '12.21' }],
};

/** 쪽지. 받은·보낸 상자를 나누고 읽었는지 글자로 보인다. 차단·신고를 가까이 둔다. */
export function DirectNote(_: P = {}) {
  const [box, setBox] = useState<'got' | 'sent'>('got');
  const [notes, setNotes] = useState(NOTES);
  const [open, setOpen] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const show = (n: Note) => { setOpen(open === n.id ? null : n.id); setSay(''); setNotes({ ...notes, got: notes.got.map((x) => (x.id === n.id ? { ...x, unread: false } : x)) }); };
  const reply = (n: Note) => { if (!text.trim()) return; setNotes({ ...notes, sent: [{ id: Date.now(), who: n.who, text: text.trim(), at: '지금' }, ...notes.sent] }); setText(''); setOpen(null); setSay(\`\${n.who} 님에게 쪽지를 보냈어요.\`); };
  return (
    <div className="wc cm">
      <div className="cm-head"><h3>쪽지</h3><button className="wc-btn is-filled"><Icon name="edit" size={18} />쪽지 쓰기</button></div>
      <div className="cm-tabs" role="tablist" aria-label="쪽지 상자" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="tab"]', onMove: (el) => el.click() })}>
        {(['got', 'sent'] as const).map((b) => <button key={b} role="tab" aria-selected={box === b} tabIndex={box === b ? 0 : -1} onClick={() => { setBox(b); setOpen(null); }}>{b === 'got' ? '받은 쪽지' : '보낸 쪽지'}{b === 'got' && notes.got.some((n) => n.unread) && \` \${notes.got.filter((n) => n.unread).length}\`}</button>)}
      </div>
      <ul className="cm-notes" role="tabpanel" aria-label={box === 'got' ? '받은 쪽지' : '보낸 쪽지'}>
        {notes[box].map((n) => (
          <li key={n.id} data-unread={n.unread || undefined}>
            <button aria-expanded={open === n.id} onClick={() => show(n)}><Face name={n.who} /><span><b>{n.who}</b><time>{n.at}</time><span>{n.text}</span><small>{box === 'got' ? (n.unread ? '안 읽음' : '읽음') : n.seen ? '상대가 읽음' : '아직 안 읽음'}</small></span></button>
            {open === n.id && box === 'got' && <div>
              <form className="cm-send" onSubmit={(e) => { e.preventDefault(); reply(n); }}><input aria-label={\`\${n.who}에게 답장\`} placeholder="답장 쓰기" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} /><button className="wc-icon-btn" aria-label="답장 보내기" disabled={!text.trim()}><Icon name="send" filled /></button></form>
              <button className="wc-btn is-text" onClick={() => setSay(\`\${n.who} 님을 차단할지 물어봐요.\`)}>차단</button><button className="wc-btn is-text" onClick={() => setSay('신고할 이유를 골라 주세요.')}>신고</button>
            </div>}
          </li>
        ))}
      </ul>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

type Kind = 'text' | 'head' | 'todo' | 'list' | 'quote';
type Block = { id: number; kind: Kind; text: string; done?: boolean };
const KINDS: { kind: Kind; name: string; icon: IconName }[] = [
  { kind: 'text', name: '글', icon: 'notes' }, { kind: 'head', name: '제목', icon: 'title' }, { kind: 'todo', name: '할 일', icon: 'check_box' },
  { kind: 'list', name: '목록', icon: 'format_list_bulleted' }, { kind: 'quote', name: '인용', icon: 'format_quote' },
];
const BLOCKS: Block[] = [
  { id: 1, kind: 'head', text: '1월 단어장 회의' }, { id: 2, kind: 'text', text: '표지와 녹음 일정을 정한다.' },
  { id: 3, kind: 'todo', text: '표지 두 번째 안 글자 키우기', done: true }, { id: 4, kind: 'todo', text: '3과 다시 녹음' }, { id: 5, kind: 'quote', text: '목요일까지 정하면 새해 첫 주에 나갈 수 있어요.' },
];

/** 블록 편집기. / 로 종류를 고르고 손잡이 메뉴로 옮기거나 지운다. 끌지 않아도 모두 할 수 있다. */
export function BlockEditor({ thumb = false }: P = {}) {
  const [blocks, setBlocks] = useState(BLOCKS);
  const [menu, setMenu] = useState<{ id: number; slash: boolean } | null>(null);
  const [say, setSay] = useState('');
  const next = useRef(6);
  const root = useRef<HTMLDivElement>(null);
  const overlay = useOverlay<HTMLDivElement>(!!menu, () => setMenu(null));
  const focus = (id: number) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(\`[data-block="\${id}"] textarea\`)?.focus());
  const patch = (id: number, v: Partial<Block>) => setBlocks((b) => b.map((x) => (x.id === id ? { ...x, ...v } : x)));
  const insert = (i: number) => { const b: Block = { id: next.current++, kind: blocks[i]?.kind === 'todo' || blocks[i]?.kind === 'list' ? blocks[i].kind : 'text', text: '' }; setBlocks([...blocks.slice(0, i + 1), b, ...blocks.slice(i + 1)]); focus(b.id); };
  const remove = (i: number) => { if (blocks.length < 2) return; const b = blocks[i - 1] ?? blocks[i + 1]; setBlocks(blocks.filter((_x, j) => j !== i)); setMenu(null); setSay('블록을 지웠어요.'); focus(b.id); };
  const move = (i: number, d: number) => { const b = [...blocks]; [b[i], b[i + d]] = [b[i + d], b[i]]; setBlocks(b); setMenu(null); setSay(\`\${i + d + 1}번째로 옮겼어요.\`); focus(b[i + d].id); };
  return (
    <div className="wc cm cm-doc" ref={root}>
      {blocks.map((b, i) => (
        <div key={b.id} className="cm-block" data-block={b.id} data-kind={b.kind} data-done={b.done || undefined}>
          {!thumb && <button className="wc-icon-btn" aria-label={\`\${i + 1}번째 블록 메뉴\`} aria-haspopup="menu" aria-expanded={menu?.id === b.id} onClick={() => setMenu({ id: b.id, slash: false })}><Icon name="drag_indicator" size={20} /></button>}
          {b.kind === 'todo' && <input type="checkbox" aria-label={\`\${b.text || '할 일'} 끝냄\`} checked={!!b.done} onChange={(e) => patch(b.id, { done: e.target.checked })} />}
          {b.kind === 'list' && <i aria-hidden="true">•</i>}
          <textarea rows={1} value={b.text} aria-label={\`\${KINDS.find((k) => k.kind === b.kind)!.name} 블록\`} placeholder="글을 쓰거나 / 로 종류 고르기"
            onChange={(e) => { const v = e.target.value; if (v === '/') { setMenu({ id: b.id, slash: true }); return; } patch(b.id, { text: v }); }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); insert(i); }
              if (e.key === 'Backspace' && !b.text) { e.preventDefault(); if (b.kind !== 'text') patch(b.id, { kind: 'text' }); else remove(i); }
            }} />
          {menu?.id === b.id && (
            <div className="ws-pop cm-kinds" role="menu" aria-label="블록 메뉴" ref={overlay.ref} onKeyDown={(e) => { overlay.onKeyDown(e); rovingKeyDown(e, { selector: '[role^="menuitem"]', orientation: 'vertical' }); }} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}>
              {KINDS.map((k) => <button key={k.kind} role="menuitemradio" className="ws-opt" aria-checked={b.kind === k.kind} onClick={() => { patch(b.id, { kind: k.kind }); setMenu(null); setSay(\`\${josa(k.name, '으로/로')} 바꿨어요.\`); focus(b.id); }}><Icon name={k.icon} size={20} />{k.name}{b.kind === k.kind && <Icon name="check" size={18} className="ws-opt-end" />}</button>)}
              {!menu.slash && <><button role="menuitem" className="ws-opt" disabled={!i} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} />위로</button><button role="menuitem" className="ws-opt" disabled={i === blocks.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} />아래로</button><button role="menuitem" className="ws-opt" onClick={() => remove(i)}><Icon name="delete" size={20} />지우기</button></>}
            </div>
          )}
        </div>
      ))}
      <div className="cm-acts">{!thumb && <button className="wc-btn is-text" onClick={() => insert(blocks.length - 1)}><Icon name="add" size={18} />블록 추가</button>}<span className="wc-muted" role="status">{say || '모두 저장했어요'}</span></div>
    </div>
  );
}
`,"./common/Dash.tsx":`import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import { josa } from './josa';
import './common.css';
import './dash.css';

/*
 * WSDS 1.4.0 대시보드 컴포넌트 4종과 대시보드 화면 6종.
 * 이름과 숫자는 모두 만든 예시다. 볼 권한이 없는 값은 서버가 보내지 않는다.
 */
type P = { thumb?: boolean };
const num = (n: number) => Math.round(n).toLocaleString('ko-KR');

/* ── 화면들이 함께 쓰는 조각 ── */

function Tile({ label, value, unit, diff, good, note }: { label: string; value: string; unit?: string; diff?: number; good?: boolean; note?: string }) {
  return (
    <div className="ds-tile">
      <span>{label}</span>
      <strong>{value}<small>{unit}</small></strong>
      {diff !== undefined && <em data-good={good ?? diff >= 0}><Icon name={diff >= 0 ? 'arrow_upward' : 'arrow_downward'} size={16} />{Math.abs(diff)}% {diff >= 0 ? '늘어남' : '줄어듦'}</em>}
      {note && <span>{note}</span>}
    </div>
  );
}

function Panel({ title, note, wide, children }: { title: string; note?: string; wide?: boolean; children: ReactNode }) {
  const id = useId();
  return <section className="ds-panel" data-wide={wide || undefined} aria-labelledby={id}><h3 id={id}>{title}{note && <small>{note}</small>}</h3>{children}</section>;
}

/** 추세 하나와 비교선 하나. 값은 단추로도 읽는다. */
function Trend({ now, past, labels, unit, name }: { now: number[]; past?: number[]; labels: string[]; unit: string; name: string }) {
  const [at, setAt] = useState(now.length - 1);
  const top = Math.max(...now, ...(past ?? [])) * 1.1;
  const x = (i: number) => (i / (now.length - 1)) * 100;
  const y = (v: number) => 100 - (v / top) * 100;
  const line = (d: number[]) => d.map((v, i) => \`\${i ? 'L' : 'M'}\${x(i)} \${y(v)}\`).join('');
  return (
    <div className="ds-trend">
      <p><b>{labels[at]} {num(now[at])}{unit}</b>{past && <span className="wc-muted">지난 기간 {num(past[at])}{unit}</span>}</p>
      <div className="ds-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[0, 50].map((g) => <line key={g} x1="0" x2="100" y1={g} y2={g} className="ds-grid-line" />)}
          {past && <path d={line(past)} className="ds-past" />}
          <path d={line(now)} className="ds-now" />
        </svg>
        <i style={{ left: \`\${x(at)}%\`, top: \`\${y(now[at])}%\` }} aria-hidden="true" />
        <input type="range" min={0} max={now.length - 1} value={at} aria-label={\`\${name}, 날짜 고르기\`} aria-valuetext={\`\${labels[at]}, \${num(now[at])}\${unit}\`} onChange={(e) => setAt(Number(e.target.value))} />
      </div>
      <p className="ds-ends"><span>{labels[0]}</span><span>{labels[labels.length - 1]}</span></p>
      {past && <p className="ds-legend"><span data-now>이번 기간</span><span>지난 기간</span></p>}
    </div>
  );
}

function Bars({ rows, unit }: { rows: { name: string; value: number; note?: string }[]; unit: string }) {
  const top = unit === '%' ? 100 : Math.max(...rows.map((r) => r.value));
  return <ul className="ds-bars">{rows.map((r) => <li key={r.name}><span>{r.name}</span><b>{num(r.value)}{unit}</b><i aria-hidden="true"><u style={{ width: \`\${(r.value / top) * 100}%\` }} /></i>{r.note && <small>{r.note}</small>}</li>)}</ul>;
}

type Row = { title: string; text: string; tag?: string; hot?: boolean; act: string; done: string };
/** 숫자를 본 다음 할 일. 끝낸 줄은 되돌릴 수 있다. */
function Todo({ rows, empty }: { rows: Row[]; empty: string }) {
  const [gone, setGone] = useState<string[]>([]);
  const last = rows.find((r) => r.title === gone[gone.length - 1]);
  const list = rows.filter((r) => !gone.includes(r.title));
  return (
    <>
      <ul className="ds-todo">
        {list.map((r) => <li key={r.title}><div><b>{r.title}</b>{r.tag && <em data-hot={r.hot || undefined}>{r.hot && <Icon name="priority_high" size={14} />}{r.tag}</em>}<p className="wc-muted">{r.text}</p></div><button className="wc-btn is-tonal" aria-label={\`\${r.title} \${r.act}\`} onClick={() => setGone([...gone, r.title])}>{r.act}</button></li>)}
        {!list.length && <li>{empty}</li>}
      </ul>
      <div className="ds-undo"><span className="wc-muted" role="status">{last && \`\${last.title}: \${last.done}\`}</span>{last && <button className="wc-btn is-text" onClick={() => setGone(gone.slice(0, -1))}>되돌리기</button>}</div>
    </>
  );
}

const RANGES = [{ name: '오늘', days: '12월 22일', k: 0.16 }, { name: '7일', days: '12월 16일~22일', k: 1 }, { name: '30일', days: '11월 23일~12월 22일', k: 4.1 }];

function Range({ at, set }: { at: number; set: (n: number) => void }) {
  return (
    <div className="ds-range" role="radiogroup" aria-label="기간" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="radio"]', orientation: 'both', onMove: (_el, i) => set(i) })}>
      {RANGES.map((r, i) => <button key={r.name} role="radio" aria-checked={at === i} tabIndex={at === i ? 0 : -1} onClick={() => set(i)}>{r.name}</button>)}
    </div>
  );
}

function Board({ title, sub, at, set, children }: { title: string; sub: string; at?: number; set?: (n: number) => void; children: ReactNode }) {
  return (
    <div className="wc ds">
      <header className="ds-top"><div><h2>{title}</h2><p className="wc-muted" role="status">{at !== undefined ? \`\${RANGES[at].days} · \` : ''}{sub}</p></div>{set && <Range at={at!} set={set} />}</header>
      {children}
    </div>
  );
}

/* ── 컴포넌트 4종 ── */

type W = { id: string; name: string; wide: boolean };
const WIDGETS: W[] = [{ id: 'sales', name: '매출', wide: false }, { id: 'order', name: '주문', wide: false }, { id: 'trend', name: '날짜별 매출', wide: true }, { id: 'stock', name: '재고 알림', wide: true }];

/** 위젯 배치. 편집을 켜면 앞뒤·크기·빼기 단추가 나온다. 하나가 실패해도 나머지는 보인다. */
export function DashboardGrid({ thumb = false }: P = {}) {
  const [list, setList] = useState(WIDGETS);
  const [edit, setEdit] = useState(false);
  const [fail, setFail] = useState(!thumb);
  const [say, setSay] = useState('');
  const move = (i: number, d: number) => { const n = [...list]; [n[i], n[i + d]] = [n[i + d], n[i]]; setList(n); setSay(\`\${list[i].name}, \${i + d + 1}번째로 옮겼어요.\`); };
  const off = WIDGETS.filter((w) => !list.some((x) => x.id === w.id));
  const body = (id: string) => {
    if (id === 'sales') return <Tile label="지난주보다" value="482" unit="만원" diff={12} />;
    if (id === 'order') return <Tile label="지난주보다" value="126" unit="건" diff={-3} />;
    if (id === 'trend') return <Trend name="날짜별 매출" unit="만원" now={[52, 61, 58, 70, 74, 88, 79]} labels={['16일', '17일', '18일', '19일', '20일', '21일', '22일']} />;
    if (fail) return <div className="ds-fail" role="alert"><Icon name="error" size={20} />재고를 불러오지 못했어요.<button className="wc-btn is-tonal" onClick={() => setFail(false)}>다시 시도</button></div>;
    return <Bars unit="개" rows={[{ name: 'N3 단어장', value: 4, note: '곧 떨어져요' }, { name: '문제집', value: 18 }]} />;
  };
  return (
    <div className="wc ds">
      <header className="ds-top"><div><h2>내 대시보드</h2><p className="wc-muted">12월 22일 14:20 기준</p></div>
        {edit && <button className="wc-btn is-text" onClick={() => { setList(WIDGETS); setSay('처음 배치로 돌렸어요.'); }}>처음 배치로</button>}
        <button className={\`wc-btn \${edit ? 'is-filled' : 'is-outline'}\`} aria-pressed={edit} onClick={() => { setEdit(!edit); setSay(''); }}>{edit ? '편집 끝' : '편집'}</button></header>
      <div className="ds-grid">
        {list.map((w, i) => (
          <section key={w.id} className="ds-panel" data-wide={w.wide || undefined} data-edit={edit || undefined} aria-label={w.name}>
            <h3>{w.name}</h3>
            {edit && <div className="ds-tools" role="group" aria-label={\`\${w.name} 편집\`}>
              <button className="wc-icon-btn" aria-label={\`\${w.name} 앞으로\`} disabled={!i} onClick={() => move(i, -1)}><Icon name="arrow_back" size={20} /></button>
              <button className="wc-icon-btn" aria-label={\`\${w.name} 뒤로\`} disabled={i === list.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_forward" size={20} /></button>
              <button className="wc-icon-btn" aria-label={\`\${w.name} 넓게\`} aria-pressed={w.wide} onClick={() => setList(list.map((x) => (x === w ? { ...x, wide: !x.wide } : x)))}><Icon name="arrow_range" size={20} /></button>
              <button className="wc-icon-btn" aria-label={\`\${w.name} 빼기\`} onClick={() => { setList(list.filter((x) => x !== w)); setSay(\`\${josa(w.name, '을/를')} 뺐어요.\`); }}><Icon name="close" size={20} /></button>
            </div>}
            {body(w.id)}
          </section>
        ))}
      </div>
      {edit && off.length > 0 && <div className="wc-row">{off.map((w) => <button key={w.id} className="wc-btn is-tonal" onClick={() => { setList([...list, w]); setSay(\`\${josa(w.name, '을/를')} 넣었어요.\`); }}><Icon name="add" size={18} />{w.name}</button>)}</div>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const WHERE = ['서울', '부산', '온라인'];
/** 기간·비교·조건을 한 줄에서 바꾼다. 걸린 조건은 칩으로 보이고 하나씩 뺀다. */
export function FilterBar(_: P = {}) {
  const [at, setAt] = useState(1);
  const [vs, setVs] = useState('지난 기간');
  const [on, setOn] = useState(['서울']);
  const total = RANGES[at].k * (on.length ? on.length * 180 : 540);
  return (
    <div className="wc ds">
      <div className="ds-filter" role="group" aria-label="대시보드 조건">
        <Range at={at} set={setAt} />
        <label>비교<select className="ws-select" value={vs} onChange={(e) => setVs(e.target.value)}>{['지난 기간', '지난해 같은 기간', '비교 안 함'].map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>매장<select className="ws-select" value="" onChange={(e) => setOn([...on, e.target.value])} disabled={on.length === WHERE.length}><option value="" disabled>더하기</option>{WHERE.filter((x) => !on.includes(x)).map((x) => <option key={x}>{x}</option>)}</select></label>
      </div>
      <div className="wc-row ds-chips">
        {on.map((x) => <button key={x} aria-label={\`\${x}, 빼기\`} onClick={() => setOn(on.filter((y) => y !== x))}>{x}<Icon name="close" size={16} /></button>)}
        {on.length > 0 ? <button className="wc-btn is-text" onClick={() => setOn([])}>모두 빼기</button> : <span className="wc-muted">모든 매장</span>}
      </div>
      <p className="wc-muted" role="status">{RANGES[at].days} · {on.join(', ') || '모든 매장'} · {vs}</p>
      <div className="ds-grid"><section className="ds-panel" aria-label="매출"><Tile label="매출" value={num(total)} unit="만원" diff={vs === '비교 안 함' ? undefined : 12} /></section><section className="ds-panel" aria-label="재고"><Tile label="재고" value="1,284" unit="개" note="기간을 따르지 않아요" /></section></div>
    </div>
  );
}

const STEPS = [{ name: '상품 보기', n: 2400, why: '' }, { name: '장바구니', n: 1200, why: '배송비를 보고 나간 사람이 많아요.' }, { name: '결제 시작', n: 420, why: '가입을 요구한 화면에서 많이 나갔어요.' }, { name: '결제 끝', n: 336, why: '카드 확인에 실패한 경우예요.' }];

function Funnel({ steps, unit = '명' }: { steps: typeof STEPS; unit?: string }) {
  const worst = steps.reduce((w, s, i) => (i && s.n / steps[i - 1].n < steps[w].n / steps[w - 1].n ? i : w), 1);
  const [at, setAt] = useState(worst);
  return (
    <>
      <ol className="ds-funnel">
        {steps.map((s, i) => {
          const rate = i ? Math.round((s.n / steps[i - 1].n) * 100) : 100;
          return <li key={s.name}><button aria-pressed={at === i} onClick={() => setAt(i)}><span>{s.name}{i === worst && <em>가장 많이 빠짐</em>}</span><b>{num(s.n)}{unit}</b><i aria-hidden="true"><u style={{ width: \`\${(s.n / steps[0].n) * 100}%\` }} /></i><small>{i ? \`앞 단계의 \${rate}%\` : '처음'}</small></button></li>;
        })}
      </ol>
      <p className="ds-why" role="status">{at ? <><b>{num(steps[at - 1].n - steps[at].n)}{unit}이 {steps[at].name} 전에 나갔어요.</b> {steps[at].why}</> : '첫 단계를 100%로 봐요.'}</p>
    </>
  );
}
/** 막대는 첫 단계 대비 길이다. 가장 많이 빠진 곳을 글자로 짚고, 누르면 까닭을 보인다. */
export function FunnelChart(_: P = {}) {
  return <div className="wc ds"><header className="ds-top"><div><h2>구매 과정</h2><p className="wc-muted">12월 16일~22일</p></div></header><Funnel steps={STEPS} /></div>;
}

type State = 'ok' | 'slow' | 'down' | 'fix' | 'lost';
const STATES: Record<State, { name: string; icon: IconName; rank: number }> = {
  down: { name: '멈춤', icon: 'cancel', rank: 0 }, slow: { name: '느려짐', icon: 'warning', rank: 1 }, lost: { name: '확인 못 함', icon: 'help', rank: 2 }, fix: { name: '점검 중', icon: 'build', rank: 3 }, ok: { name: '정상', icon: 'check_circle', rank: 4 },
};
const SERVERS: { name: string; state: State; value: string; since: string; log: string; todo: string }[] = [
  { name: '로그인', state: 'ok', value: '92밀리초', since: '12일째', log: 'oooooooooo', todo: '' },
  { name: '결제', state: 'down', value: '응답 없음', since: '3분 전부터', log: 'ooooooosdd', todo: '결제사 상태를 확인하고 안내 문구를 켜세요.' },
  { name: '검색', state: 'slow', value: '820밀리초', since: '18분 전부터', log: 'oooooossss', todo: '색인 작업이 겹쳤는지 보세요.' },
  { name: '알림 발송', state: 'lost', value: '마지막 14:02', since: '소식 끊김', log: 'oooooool??', todo: '확인하는 프로그램이 멈췄을 수 있어요.' },
  { name: '파일 저장', state: 'fix', value: '15:00까지', since: '예정된 점검', log: 'oooooooofff', todo: '끝나면 저절로 풀려요.' },
  { name: '학습 기록', state: 'ok', value: '110밀리초', since: '40일째', log: 'oooooooooo', todo: '' },
];

function Statuses() {
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState('결제');
  const list = [...SERVERS].sort((a, b) => STATES[a.state].rank - STATES[b.state].rank).filter((s) => !bad || s.state !== 'ok');
  const trouble = SERVERS.filter((s) => ['down', 'slow', 'lost'].includes(s.state)).length;
  return (
    <>
      <p className="ds-sum" role="status"><Icon name="warning" size={24} filled /><span><b>{SERVERS.length}곳 가운데 {trouble}곳을 봐 주세요</b><small>14:20에 확인</small></span><button className="wc-btn is-text" aria-pressed={bad} onClick={() => setBad(!bad)}>문제만 보기</button></p>
      <ul className="ds-status">
        {list.map((s) => (
          <li key={s.name} data-state={s.state}>
            <button aria-expanded={open === s.name} onClick={() => setOpen(open === s.name ? '' : s.name)}>
              <Icon name={STATES[s.state].icon} filled /><span><b>{s.name}</b><small>{s.since}</small></span>
              <span className="ds-log" aria-hidden="true">{[...s.log].slice(0, 10).map((c, i) => <i key={i} data-c={c} />)}</span>
              <span><b>{STATES[s.state].name}</b><small>{s.value}</small></span>
            </button>
            {open === s.name && <p>{s.todo || '할 일이 없어요.'}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
/** 문제가 위로 온다. 소식이 끊긴 것은 정상이 아니라 확인 못 함이다. */
export function StatusBoard(_: P = {}) { return <div className="wc ds"><Statuses /></div>; }

/* ── 대시보드 화면 6종 ── */

const DAYS = ['16일', '17일', '18일', '19일', '20일', '21일', '22일'];
const HOURS = ['09시', '10시', '11시', '12시', '13시', '14시'];

/** 물음: 목표대로 가고 있나. */
export function DashSales(_: P = {}) {
  const [at, setAt] = useState(1);
  const k = RANGES[at].k;
  const day = at === 0;
  const wave = day ? [6, 9, 14, 18, 15, 20] : [52, 61, 58, 70, 74, 88, 79];
  return (
    <Board title="매출" sub="14:20 기준" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="매출"><Tile label="매출" value={num(482 * k)} unit="만원" diff={12} note={\`목표의 \${[104, 96, 91][at]}%\`} /></section>
        <section className="ds-panel" aria-label="주문"><Tile label="주문" value={num(126 * k)} unit="건" diff={8} /></section>
        <section className="ds-panel" aria-label="객단가"><Tile label="한 번에 쓴 돈" value="38,254" unit="원" diff={4} /></section>
        <section className="ds-panel" aria-label="환불"><Tile label="환불" value={num(5 * k)} unit="건" diff={2} good={false} note="늘면 나빠요" /></section>
        <Panel title={day ? '시간별 매출' : '날짜별 매출'} note="만원" wide><Trend key={at} name="매출" unit="만원" now={wave.map((v) => v * (at === 2 ? 4.1 : 1))} past={wave.map((v, i) => v * (at === 2 ? 4.1 : 1) * [0.9, 0.8, 1, 0.85, 0.9, 0.82, 0.95][i])} labels={day ? HOURS : at === 2 ? ['11월 4주', '11월 5주', '12월 1주', '12월 2주', '12월 3주', '12월 4주', '오늘'] : DAYS} /></Panel>
        <Panel title="구매 과정" wide><Funnel key={at} steps={STEPS.map((s) => ({ ...s, n: Math.round(s.n * k) }))} /></Panel>
        <Panel title="많이 팔린 것" wide><Bars unit="개" rows={[{ name: 'N3 단어장', value: 64 * k }, { name: '모의시험 10회', value: 41 * k }, { name: '듣기 묶음', value: 21 * k }]} /></Panel>
        <Panel title="먼저 볼 일" wide><Todo empty="볼 일이 없어요." rows={[{ title: 'N3 단어장 재고 4개', text: '하루에 9개씩 팔려요', tag: '오늘', hot: true, act: '주문 넣기', done: '주문을 넣었어요' }, { title: '환불 3건', text: '이틀 안에 답해야 해요', act: '확인', done: '확인했어요' }]} /></Panel>
      </div>
    </Board>
  );
}

/** 물음: 지금 고장 난 곳이 있나. */
export function DashOps(_: P = {}) {
  const [live, setLive] = useState(true);
  return (
    <Board title="운영 상황" sub={live ? '30초마다 새로 확인해요' : '14:20에서 멈춤'}>
      <button className="wc-btn is-outline ds-live" aria-pressed={!live} onClick={() => setLive(!live)}><Icon name={live ? 'pause' : 'play_arrow'} size={18} />{live ? '새로고침 멈추기' : '다시 켜기'}</button>
      <div className="ds-grid">
        <Panel title="서비스" wide><Statuses /></Panel>
        <Panel title="결제 응답 시간" note="밀리초" wide><Trend name="결제 응답 시간" unit="밀리초" now={[120, 118, 131, 240, 610, 980]} past={[115, 121, 119, 124, 130, 126]} labels={HOURS} /></Panel>
        <Panel title="최근 일" wide><ol className="ds-events"><li><time>14:17</time><b>결제 응답이 끊겼어요</b><small>당직 하루에게 알림</small></li><li><time>14:02</time><b>검색이 느려졌어요</b><small>저절로 알림</small></li><li><time>13:30</time><b>새 버전을 올렸어요</b><small>민지</small></li></ol></Panel>
        <Panel title="지금 할 일" wide><Todo empty="할 일이 없어요." rows={[{ title: '결제 안내 문구 켜기', text: '손님에게 다른 결제 방법을 알려요', tag: '급함', hot: true, act: '켜기', done: '안내를 켰어요' }, { title: '13:30 버전 되돌리기', text: '문제가 시작되기 전 버전으로', act: '담당에게 묻기', done: '물어봤어요' }]} /></Panel>
      </div>
    </Board>
  );
}

/** 물음: 누구에게 먼저 답할까. */
export function DashSupport(_: P = {}) {
  const [at, setAt] = useState(1);
  const k = RANGES[at].k;
  return (
    <Board title="고객 지원" sub="14:20 기준" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="기다리는 문의"><Tile label="지금 기다리는 문의" value="7" unit="건" note="2건은 약속 시간을 넘겼어요" /></section>
        <section className="ds-panel" aria-label="첫 답"><Tile label="첫 답까지" value="1시간 12분" diff={-18} good note="짧을수록 좋아요" /></section>
        <section className="ds-panel" aria-label="해결"><Tile label="해결한 문의" value={num(94 * k)} unit="건" diff={6} /></section>
        <section className="ds-panel" aria-label="만족"><Tile label="만족했다는 답" value="88" unit="%" note={\`\${num(61 * k)}명 가운데\`} /></section>
        <Panel title="오래 기다린 순서" wide><Todo empty="모두 답했어요." rows={[{ title: '결제했는데 열리지 않아요', text: '5시간 전 · 앱', tag: '시간 넘김', hot: true, act: '맡기', done: '내가 맡았어요' }, { title: '환불은 언제 되나요?', text: '4시간 전 · 메일', tag: '시간 넘김', hot: true, act: '맡기', done: '내가 맡았어요' }, { title: '기기를 바꿨어요', text: '1시간 전 · 채팅', act: '맡기', done: '내가 맡았어요' }]} /></Panel>
        <Panel title="무엇을 묻나" wide><Bars unit="건" rows={[{ name: '결제·환불', value: 38 * k, note: '지난 기간보다 9건 늘어남' }, { name: '로그인', value: 24 * k }, { name: '학습 기록', value: 19 * k }, { name: '그 밖', value: 13 * k }]} /></Panel>
      </div>
    </Board>
  );
}

/** 물음: 오늘 무엇을 할까. */
export function DashWork(_: P = {}) {
  const [done, setDone] = useState([false, true, false, false]);
  const jobs = ['표지 글자 키우기', '문제 50개 검수', '3과 녹음 확인', '1월 일정 답장'];
  const left = done.filter((x) => !x).length;
  return (
    <Board title="내 업무" sub="12월 22일 화요일">
      <div className="ds-grid">
        <Panel title="오늘 할 일" note={\`\${left}개 남음\`} wide><ul className="ds-check">{jobs.map((j, i) => <li key={j}><label><input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((x, n) => (n === i ? !x : x)))} /><span>{j}</span>{i === 0 && !done[0] && <em><Icon name="schedule" size={14} />하루 늦음</em>}</label></li>)}</ul></Panel>
        <Panel title="오늘 일정" wide><ol className="ds-events"><li><time>11:00</time><b>주간 회의</b><small>끝남</small></li><li data-next><time>15:00</time><b>표지 정하기</b><small>40분 뒤 · 화상</small></li><li><time>17:00</time><b>녹음 확인</b><small>2층 회의실</small></li></ol></Panel>
        <Panel title="내 결재를 기다려요" wide><Todo empty="결재할 것이 없어요." rows={[{ title: '녹음실 예약 12만원', text: '박도윤 · 어제', act: '승인', done: '승인했어요' }, { title: '휴가 12월 30일', text: '이민지 · 오늘', act: '승인', done: '승인했어요' }]} /></Panel>
        <Panel title="나를 부른 글" wide><ul className="ds-notes"><li><b># 단어장-제작</b><p>이민지: 글자 크기만 봐 주실 수 있나요?</p></li><li><b>메일</b><p>김하루: 1월 강의 일정 확인 부탁드려요</p></li></ul></Panel>
      </div>
    </Board>
  );
}

const HEAT = [2, 3, 1, 0, 3, 4, 2, 3, 4, 2, 1, 2, 4, 3, 1, 2, 2, 0, 3, 4, 4, 3, 3, 2, 1, 4, 4, 2];
/** 물음: 누가 뒤처지나. 이름은 볼 권한이 있는 사람에게만 보인다. */
export function DashLearn(_: P = {}) {
  const [at, setAt] = useState(1);
  return (
    <Board title="학습 운영" sub="N3 반 · 24명" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="평균 진도"><Tile label="평균 진도" value="62" unit="%" note="계획은 65%" /></section>
        <section className="ds-panel" aria-label="과제"><Tile label="과제 낸 사람" value="19" unit="명" note="24명 가운데" /></section>
        <section className="ds-panel" aria-label="학습 시간"><Tile label="한 사람 평균" value={['24분', '2시간 40분', '11시간'][at]} diff={9} /></section>
        <section className="ds-panel" aria-label="모의시험"><Tile label="모의시험 평균" value="71" unit="점" diff={5} /></section>
        <Panel title="도움이 필요한 사람" wide><Todo empty="모두 잘 따라오고 있어요." rows={[{ title: '최서아', text: '9일째 들어오지 않았어요', tag: '쉬는 중', hot: true, act: '연락', done: '안부 쪽지를 보냈어요' }, { title: '정지호', text: '문법 정답률 41%', act: '복습 주기', done: '복습 과제를 줬어요' }]} /></Panel>
        <Panel title="과정별 진도" note="%" wide><Bars unit="%" rows={[{ name: '어휘', value: 78 }, { name: '문법', value: 58, note: '계획보다 7% 늦어요' }, { name: '듣기', value: 49 }]} /></Panel>
        <Panel title="4주 동안 배운 날" wide><div className="ds-heat" role="img" aria-label="4주 동안 하루 평균 14명이 배웠어요. 토요일이 가장 많고 목요일이 가장 적어요.">{['월', '화', '수', '목', '금', '토', '일'].map((d) => <span key={d}>{d}</span>)}{HEAT.map((v, i) => <i key={i} data-v={v} />)}</div><p className="ds-scale" aria-hidden="true">적음{[0, 1, 2, 3, 4].map((v) => <i key={v} data-v={v} />)}많음</p></Panel>
        <Panel title="날마다 배운 사람" wide><Trend name="배운 사람" unit="명" now={[14, 16, 13, 12, 18, 21, 17]} labels={DAYS} /></Panel>
      </div>
    </Board>
  );
}

const LEVELS = [{ name: '시작', n: 1800, why: '' }, { name: '연습 끝', n: 1530, why: '설명 글을 넘기지 못했어요.' }, { name: '1장 끝', n: 1224, why: '세 번째 적에서 많이 졌어요.' }, { name: '2장 끝', n: 563, why: '2-4 단계에서 평균 6번 졌어요.' }, { name: '3장 끝', n: 422, why: '장비가 모자랐어요.' }];
/** 물음: 어디서 그만두나. */
export function DashGame(_: P = {}) {
  const [at, setAt] = useState(1);
  const k = RANGES[at].k;
  return (
    <Board title="게임 운영" sub="14:20 기준" at={at} set={setAt}>
      <div className="ds-grid">
        <section className="ds-panel" aria-label="접속"><Tile label="지금 접속" value="312" unit="명" note="오늘 최고 540명" /></section>
        <section className="ds-panel" aria-label="새로 온 사람"><Tile label="새로 온 사람" value={num(1800 * k)} unit="명" diff={15} /></section>
        <section className="ds-panel" aria-label="다시 온 비율"><Tile label="다음 날 다시 옴" value="38" unit="%" diff={2} /></section>
        <section className="ds-panel" aria-label="멈춤"><Tile label="앱이 멈춘 비율" value="0.4" unit="%" diff={-20} good /></section>
        <Panel title="어디까지 했나" wide><Funnel key={at} steps={LEVELS.map((s) => ({ ...s, n: Math.round(s.n * k) }))} /></Panel>
        <Panel title="날마다 온 사람" wide><Trend name="온 사람" unit="명" now={[820, 860, 790, 900, 1180, 1240, 980]} past={[760, 780, 770, 820, 1010, 1090, 900]} labels={DAYS} /></Panel>
        <Panel title="상점" note="개" wide><Bars unit="개" rows={[{ name: '열쇠 묶음', value: 210 * k }, { name: '겨울 옷', value: 96 * k }, { name: '시즌권', value: 58 * k }]} /></Panel>
        <Panel title="처리할 일" wide><Todo empty="처리할 일이 없어요." rows={[{ title: '신고 5건', text: '가장 오래된 것은 6시간 전', tag: '오늘', hot: true, act: '열기', done: '신고함을 열었어요' }, { title: '2-4 난이도 낮추기', text: '도전 6번에 한 번만 이겨요', act: '제안', done: '담당에게 제안했어요' }]} /></Panel>
      </div>
    </Board>
  );
}
`,"./common/Display.tsx":`import { useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { rovingKeyDown, useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

const HUES = [210, 150, 30, 280, 350, 90];
/** 이미지 → 이니셜 → 기본 아이콘 순으로 대체한다. 이름이 옆에 있으면 장식으로 둔다. */
export function Avatar({
  name,
  src,
  size = 'md',
  presence,
  decorative = false,
}: {
  name?: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  presence?: 'online' | 'away' | 'offline';
  decorative?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const initials = name
    ? name
        .trim()
        .slice(0, name.match(/^[A-Za-z]/) ? 2 : 1)
        .toUpperCase()
    : '';
  const hue = name ? HUES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % HUES.length] : 0;
  const label = decorative
    ? undefined
    : [name ?? '이름 없음', presence && { online: '접속 중', away: '자리 비움', offline: '오프라인' }[presence]].filter(Boolean).join(', ');
  return (
    <span
      className={'wc-avatar is-' + size}
      role={decorative ? undefined : 'img'}
      aria-label={label}
      aria-hidden={decorative || undefined}
      style={{ ['--hue' as string]: hue }}
    >
      {src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : initials ? <span>{initials}</span> : <Icon name="person" size={20} />}
      {presence && <i className={'wc-presence is-' + presence} />}
    </span>
  );
}

export function AvatarDemo() {
  const people = ['김하늘', '이도윤', 'Alex Kim', '박서연', '최민준', '정유나'];
  return (
    <div className="wc wc-avatar-sample">
      <div className="wc-card">
        <div className="wc-row">
          <Avatar name="김하늘" size="lg" presence="online" />
          <Avatar name="Alex Kim" presence="away" />
          <Avatar name="이도윤" src="/not-found.png" size="sm" />
          <Avatar />
        </div>
        <div className="wc-row">
          <div className="wc-avatar-group" role="group" aria-label={\`참여자 \${people.length}명: \${people.join(', ')}\`}>
            {people.slice(0, 4).map((p) => (
              <Avatar key={p} name={p} size="sm" decorative />
            ))}
            <span className="wc-avatar is-sm is-more" aria-hidden="true">
              +{people.length - 4}
            </span>
          </div>
          <span className="wc-muted">참여자 {people.length}명</span>
        </div>
        <div className="wc-row">
          <Avatar name="김하늘" decorative />
          <span>
            <strong>김하늘</strong> · <span className="wc-muted">접속 중</span>
          </span>
        </div>
      </div>
    </div>
  );
}

const MAIL = [
  { from: '이도윤', title: '1분기 일정 공유', text: '첫 주 회의를 화요일로 옮겨요.', time: '09:12', unread: true },
  { from: 'Alex Kim', title: 'Design review notes', text: 'Updated the tab spacing per feedback.', time: '어제', unread: false },
  { from: '박서연', title: '견적서 확인 부탁드려요', text: '첨부 파일 2개', time: '12월 18일', unread: false },
];
/** 같은 구조의 반복 행. 행 전체가 하나의 터치 대상이고, 안쪽 스위치는 별도 대상이다. */
export function ListItem() {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const [pinned, setPinned] = useState<Record<number, boolean>>({ 0: true });
  return (
    <div className="wc wc-list-sample">
      <ul
        className="wc-list wc-card is-list"
        role="listbox"
        aria-label="받은 메일"
        tabIndex={0}
        aria-activedescendant={id + 'm' + selected}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelected((s) => Math.min(MAIL.length - 1, s + 1));
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelected((s) => Math.max(0, s - 1));
          }
        }}
      >
        {MAIL.map((m, i) => (
          <li
            key={m.title}
            id={id + 'm' + i}
            role="option"
            aria-selected={i === selected}
            className={i === selected ? 'is-selected' : ''}
            onClick={() => setSelected(i)}
          >
            <Avatar name={m.from} decorative />
            <div className="wc-list-text">
              <strong>
                {m.unread && <i className="wc-dot" aria-label="읽지 않음" role="img" />}
                {m.title}
              </strong>
              <span>
                {m.from} · {m.text}
              </span>
            </div>
            <time>{m.time}</time>
          </li>
        ))}
      </ul>
      <h4>설정 목록</h4>
      <ul className="wc-list wc-card is-list">
        {['상단 고정 표시', '미리보기 두 줄'].map((label, i) => (
          <li key={label}>
            <div className="wc-list-text">
              <span id={id + 's' + i} className="wc-list-title">
                {label}
              </span>
            </div>
            <button
              role="switch"
              className="wc-switch"
              aria-checked={!!pinned[i]}
              aria-labelledby={id + 's' + i}
              onClick={() => setPinned((p) => ({ ...p, [i]: !p[i] }))}
            >
              <span aria-hidden="true" />
            </button>
          </li>
        ))}
        <li>
          <a href="#" className="wc-list-link" onClick={(e) => e.preventDefault()}>
            <div className="wc-list-text">
              <span className="wc-list-title">차단 목록</span>
              <span>3명</span>
            </div>
            <Icon name="chevron_right" />
          </a>
        </li>
      </ul>
    </div>
  );
}

type Kind = 'first-use' | 'no-results' | 'cleared' | 'error';
const EMPTY: Record<Kind, { icon: IconName; title: string; text: string; action: string; extra?: string }> = {
  'first-use': {
    icon: 'folder_open',
    title: '아직 프로젝트가 없어요',
    text: '프로젝트를 만들면 팀원과 할 일을 나눌 수 있어요.',
    action: '첫 프로젝트 만들기',
    extra: '가져오기',
  },
  'no-results': { icon: 'search_off', title: '"견적"에 맞는 결과가 없어요', text: '철자를 확인하거나 필터를 해제해 보세요.', action: '필터 해제' },
  cleared: { icon: 'task_alt', title: '모두 처리했어요', text: '새 알림이 오면 여기에 보여요.', action: '지난 알림 보기' },
  error: { icon: 'cloud_off', title: '목록을 불러오지 못했어요', text: '연결을 확인한 뒤 다시 시도해 주세요.', action: '다시 시도' },
};
/** 보여줄 내용이 없을 때 이유와 다음 동작 하나를 안내한다. */
export function EmptyState() {
  const [kind, setKind] = useState<Kind>('first-use');
  const e = EMPTY[kind];
  return (
    <div className="wc wc-empty-sample">
      <div
        role="radiogroup"
        aria-label="상황"
        className="wc-chips"
        onKeyDown={(ev) => rovingKeyDown(ev, { selector: '[role="radio"]', onMove: (el) => el.click() })}
      >
        {(Object.keys(EMPTY) as Kind[]).map((k) => (
          <button key={k} className="wc-chip" role="radio" aria-checked={k === kind} tabIndex={k === kind ? 0 : -1} onClick={() => setKind(k)}>
            {{ 'first-use': '처음 사용', 'no-results': '결과 없음', cleared: '모두 처리', error: '오류' }[k]}
          </button>
        ))}
      </div>
      <div className="wc-empty">
        <span className="wc-empty-icon">
          <Icon name={e.icon} size={32} />
        </span>
        <h3>{e.title}</h3>
        <p>{e.text}</p>
        <button className="wc-btn is-filled">{e.action}</button>
        {e.extra && (
          <a href="#" className="wc-link" onClick={(ev) => ev.preventDefault()}>
            {e.extra}
          </a>
        )}
      </div>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');
const fmt = (d: Date) => \`\${d.getFullYear()}-\${pad(d.getMonth() + 1)}-\${pad(d.getDate())}\`;
const sameDay = (a: Date, b: Date) => fmt(a) === fmt(b);
/** 직접 입력과 달력 선택을 모두 허용. 범위 밖 날짜는 고를 수 없다. */
export function DatePicker({ thumb = false, sheet = false }: { thumb?: boolean; sheet?: boolean } = {}) {
  const id = useId();
  const today = useMemo(() => new Date(2026, 11, 21), []);
  const min = useMemo(() => new Date(2026, 11, 21), []);
  const max = useMemo(() => new Date(2027, 2, 31), []);
  const [value, setValue] = useState<Date | null>(new Date(2026, 11, 24));
  const [text, setText] = useState('2026-12-24');
  const [error, setError] = useState('');
  const [open, setOpen] = useState(thumb);
  const [focus, setFocus] = useState<Date>(new Date(2026, 11, 24));
  const trigger = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLTableElement>(null);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open && !thumb, close, { initialFocus: '[tabindex="0"][data-day]' });
  const disabled = (d: Date) => d < min || d > max;
  const pick = (d: Date) => {
    if (disabled(d)) return;
    setValue(d);
    setText(fmt(d));
    setError('');
    close();
  };
  const move = (d: Date) => {
    setFocus(d);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(\`[data-day="\${fmt(d)}"]\`)?.focus());
  };
  const shift = (days: number) => {
    const d = new Date(focus);
    d.setDate(d.getDate() + days);
    move(d);
  };
  const shiftMonth = (m: number) => {
    const d = new Date(focus);
    d.setMonth(d.getMonth() + m);
    move(d);
  };
  const keys = (e: KeyboardEvent) => {
    const map: Record<string, () => void> = {
      ArrowLeft: () => shift(-1),
      ArrowRight: () => shift(1),
      ArrowUp: () => shift(-7),
      ArrowDown: () => shift(7),
      PageUp: () => shiftMonth(-1),
      PageDown: () => shiftMonth(1),
      Home: () => shift(-focus.getDay()),
      End: () => shift(6 - focus.getDay()),
      Enter: () => pick(focus),
      ' ': () => pick(focus),
    };
    if (map[e.key]) {
      e.preventDefault();
      map[e.key]();
    }
  };
  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const start = new Date(first);
  start.setDate(1 - first.getDay());
  const weeks = Array.from({ length: 6 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const x = new Date(start);
      x.setDate(start.getDate() + w * 7 + d);
      return x;
    }),
  );
  const parse = (s: string) => {
    setText(s);
    const m = s.match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);
    if (!m) {
      setError(s ? 'YYYY-MM-DD 형식으로 입력해 주세요.' : '');
      return;
    }
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    if (disabled(d)) {
      setError('오늘부터 2027-03-31까지 고를 수 있어요.');
      return;
    }
    setError('');
    setValue(d);
    setFocus(d);
  };
  return (
    <div className={'wc wc-date-sample' + (sheet ? ' is-sheet' : '')}>
      <label htmlFor={id + 'i'}>방문 예약일</label>
      <div className="wc-row">
        <input
          className="wc-input"
          id={id + 'i'}
          value={text}
          inputMode="numeric"
          placeholder="YYYY-MM-DD"
          aria-invalid={!!error}
          aria-describedby={id + 'h'}
          onChange={(e) => parse(e.target.value)}
        />
        <button
          ref={trigger}
          className="wc-icon-btn is-outline"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="달력에서 고르기"
          onClick={() => {
            if (value) setFocus(value);
            setOpen(!open);
          }}
        >
          <Icon name="calendar_month" size={20} />
        </button>
      </div>
      <small id={id + 'h'} className={error ? 'wc-error' : 'wc-muted'}>
        {error || '오늘부터 2027-03-31까지'}
      </small>
      {open && (
        <div className="wc-calendar" role="dialog" aria-modal={sheet} aria-label="날짜 선택" ref={ref} onKeyDown={onKeyDown}>
          <div className="wc-cal-head">
            <button className="wc-icon-btn" aria-label="이전 달" onClick={() => shiftMonth(-1)}>
              <Icon name="chevron_left" />
            </button>
            <strong aria-live="polite">
              {focus.getFullYear()}년 {focus.getMonth() + 1}월
            </strong>
            <button className="wc-icon-btn" aria-label="다음 달" onClick={() => shiftMonth(1)}>
              <Icon name="chevron_right" />
            </button>
          </div>
          <table role="grid" ref={grid} onKeyDown={keys}>
            <thead>
              <tr>
                {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
                  <th key={d} scope="col">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, w) => (
                <tr key={w}>
                  {week.map((d) => {
                    const outside = d.getMonth() !== focus.getMonth();
                    const sel = !!value && sameDay(d, value);
                    return (
                      <td key={fmt(d)} role="gridcell" aria-selected={sel}>
                        <button
                          data-day={fmt(d)}
                          tabIndex={sameDay(d, focus) ? 0 : -1}
                          disabled={disabled(d)}
                          className={[outside && 'is-outside', sel && 'is-selected', sameDay(d, today) && 'is-today'].filter(Boolean).join(' ')}
                          aria-label={\`\${d.getFullYear()}년 \${d.getMonth() + 1}월 \${d.getDate()}일\${sameDay(d, today) ? ', 오늘' : ''}\`}
                          onClick={() => pick(d)}
                        >
                          {d.getDate()}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="wc-row wc-cal-foot">
            <button className="wc-btn is-text" onClick={() => move(today)}>
              오늘
            </button>
            <button className="wc-btn is-text" onClick={close}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
`,"./common/Extras.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

/*
 * WSDS 0.1.9 명세(Coachmark, Context menu, File upload, Rating, OTP, Tree view, Number field)의 공통 예제.
 * 모양은 common.css 의 플랫폼 변수(.ww/.wm/.wn/.wx)를 따른다.
 */

/** 처음 한 번만, 한 요소를 가리킨다. 건너뛰기·Esc·대상 누르기로 끝나고 다시 보이지 않는다. */
export function Coachmark({ thumb = false }: { thumb?: boolean } = {}) {
  const steps = [
    { target: 'filter', title: '필터가 여기로 옮겨졌어요', body: '조건을 여러 개 고르면 결과가 바로 좁혀져요.' },
    { target: 'sort', title: '정렬도 한 번에', body: '최신순·이름순을 눌러 바꿔요.' },
  ];
  const [step, setStep] = useState<number | null>(0);
  const [seen, setSeen] = useState(false);
  const pop = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (step !== null && !thumb) pop.current?.focus();
  }, [step, thumb]);
  const done = () => {
    setStep(null);
    setSeen(true);
  };
  const cur = step === null ? null : steps[step];
  return (
    <div className="wc wc-coach-sample" onKeyDown={(e) => e.key === 'Escape' && done()}>
      <div className="wc-card wc-row">
        <button className="wc-btn is-outline" data-coach={cur?.target === 'filter' || undefined} onClick={done}>
          <Icon name="filter_list" size={18} />
          필터
        </button>
        <button className="wc-btn is-text" data-coach={cur?.target === 'sort' || undefined} onClick={done}>
          <Icon name="sort" size={18} />
          최신순
        </button>
      </div>
      {cur && (
        <div ref={pop} tabIndex={-1} className={\`wc-coach is-\${cur.target}\`} role="dialog" aria-labelledby={\`\${id}-t\`} aria-describedby={\`\${id}-b\`}>
          <b id={\`\${id}-t\`}>{cur.title}</b>
          <p id={\`\${id}-b\`}>{cur.body}</p>
          <div className="wc-row">
            <span className="wc-muted">
              {step! + 1} / {steps.length}
            </span>
            <span className="wc-spacer" />
            <button className="wc-btn is-text" onClick={done}>
              건너뛰기
            </button>
            <button className="wc-btn is-filled" onClick={() => (step! + 1 < steps.length ? setStep(step! + 1) : done())}>
              {step! + 1 < steps.length ? '다음' : '확인'}
            </button>
          </div>
        </div>
      )}
      <ul className="wc-card is-list" aria-label="문서">
        {['회의록 12월', '디자인 리뷰', '출장 보고서'].map((n) => (
          <li key={n} className="wc-line">
            <Icon name="description" size={20} />
            <span>{n}</span>
          </li>
        ))}
      </ul>
      {seen && (
        <button className="wc-btn is-text" onClick={() => (setSeen(false), setStep(0))}>
          안내 다시 보기(예제용)
        </button>
      )}
    </div>
  );
}

type Act = { id: string; label: string; icon: IconName; key?: string; danger?: boolean };
const ACTS: Act[] = [
  { id: 'open', label: '열기', icon: 'open_in_new', key: 'Enter' },
  { id: 'rename', label: '이름 바꾸기', icon: 'edit', key: 'F2' },
  { id: 'copy', label: '복사', icon: 'content_copy', key: 'Ctrl+C' },
  { id: 'delete', label: '삭제', icon: 'delete', key: 'Del', danger: true },
];

/** 오른쪽 클릭·Shift+F10·길게 누르기로 연다. 같은 동작은 행의 ⋯ 버튼에도 있다. */
export function ContextMenu({ touch = false }: { thumb?: boolean; touch?: boolean } = {}) {
  const [files, setFiles] = useState(['12월 정산.xlsx', '디자인 시안.fig', '회의록.docx']);
  const [menu, setMenu] = useState<{ file: string; x: number; y: number } | null>(null);
  const [log, setLog] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (menu) (list.current?.querySelector('[role=menuitem]') as HTMLElement | null)?.focus();
  }, [menu]);
  const open = (file: string, x: number, y: number, from: HTMLElement) => {
    returnTo.current = from;
    const r = box.current!.getBoundingClientRect();
    setMenu({ file, x: Math.min(x - r.left, r.width - 210), y: Math.min(y - r.top, r.height - 190) });
  };
  const close = () => {
    setMenu(null);
    returnTo.current?.focus();
  };
  const run = (a: Act) => {
    if (!menu) return;
    if (a.id === 'delete') setFiles((f) => f.filter((x) => x !== menu.file));
    setLog(\`‘\${menu.file}’ \${a.label}\`);
    setMenu(null);
  };
  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = [...(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])];
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') items[(i + 1) % items.length]?.focus();
    else if (e.key === 'ArrowUp') items[(i - 1 + items.length) % items.length]?.focus();
    else if (e.key === 'Escape' || e.key === 'Tab') return close();
    else return;
    e.preventDefault();
  };
  const fromEl = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    open(e.currentTarget.dataset.file!, e.clientX, e.clientY, e.currentTarget);
  };
  return (
    <div className="wc wc-ctx-sample" ref={box} onClick={(e) => menu && !list.current?.contains(e.target as Node) && setMenu(null)}>
      <p className="wc-muted">{touch ? '항목을 길게 누르세요.' : '항목에서 오른쪽 클릭하거나 Shift+F10을 누르세요.'}</p>
      <ul className="wc-card is-list" aria-label="파일">
        {files.map((f) => (
          <li
            key={f}
            className="wc-line"
            tabIndex={0}
            data-file={f}
            onContextMenu={fromEl}
            onKeyDown={(e) => {
              if ((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu') {
                e.preventDefault();
                const r = e.currentTarget.getBoundingClientRect();
                open(f, r.left + 40, r.bottom, e.currentTarget);
              }
            }}
            onPointerDown={(e) => {
              if (e.pointerType !== 'mouse') {
                const el = e.currentTarget;
                const { clientX, clientY } = e;
                timer.current = window.setTimeout(() => open(f, clientX, clientY, el), 500);
              }
            }}
            onPointerUp={() => clearTimeout(timer.current)}
            onPointerLeave={() => clearTimeout(timer.current)}
          >
            <Icon name="description" size={20} />
            <span>{f}</span>
            <button
              className="wc-icon-btn"
              aria-label={\`\${f} 더 보기\`}
              aria-haspopup="menu"
              onClick={(e) => {
                e.stopPropagation();
                const r = e.currentTarget.getBoundingClientRect();
                open(f, r.left - 160, r.bottom, e.currentTarget);
              }}
            >
              <Icon name="more_horiz" size={20} />
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="wc-muted">
        {log}
      </p>
      {menu && (
        <ul ref={list} role="menu" aria-label={\`\${menu.file} 동작\`} className="ws-pop wc-ctx" style={{ left: Math.max(8, menu.x), top: menu.y }} onKeyDown={onMenuKey}>
          {ACTS.map((a, i) => (
            <li key={a.id} role="none">
              {a.danger && i > 0 && <hr className="ws-opt-sep" aria-hidden="true" />}
              <button role="menuitem" className={'ws-opt' + (a.danger ? ' is-danger' : '')} tabIndex={-1} aria-keyshortcuts={a.key} onClick={() => run(a)}>
                <Icon name={a.icon} size={18} />
                <span>{a.label}</span>
                {!touch && a.key && <kbd>{a.key}</kbd>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

type Up = { name: string; size: number; progress: number; error?: string };
const MAX = 10 * 1024 * 1024;
const OK = /\\.(pdf|jpe?g|png)$/i;
const fmt = (n: number) => (n > 1048576 ? \`\${(n / 1048576).toFixed(1)}MB\` : \`\${Math.max(1, Math.round(n / 1024))}KB\`);

/** 제한을 먼저 보이고, 형식·크기 오류는 그 파일 줄에서 알린다. 파일마다 진행·삭제·다시 시도. */
export function FileUpload({ drop = true }: { thumb?: boolean; drop?: boolean } = {}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<Up[]>([
    { name: '영수증_12월.pdf', size: 820000, progress: 100 },
    { name: '현장사진.heic', size: 3100000, progress: 0, error: 'HEIC 형식은 올릴 수 없어요. JPG로 바꿔 주세요.' },
  ]);
  const [over, setOver] = useState(false);
  useEffect(() => {
    if (!files.some((f) => !f.error && f.progress < 100)) return;
    const t = setInterval(
      () => setFiles((list) => list.map((f) => (f.error || f.progress >= 100 ? f : { ...f, progress: Math.min(100, f.progress + 20) }))),
      300,
    );
    return () => clearInterval(t);
  }, [files]);
  const add = (list: { name: string; size: number }[]) =>
    setFiles((cur) => [
      ...cur,
      ...list.map((f) => ({
        name: f.name,
        size: f.size,
        progress: 0,
        error: !OK.test(f.name)
          ? '이 형식은 올릴 수 없어요. PDF·JPG·PNG만 가능해요.'
          : f.size > MAX
            ? \`\${fmt(f.size)}라 너무 커요. 10MB 이하만 가능해요.\`
            : undefined,
      })),
    ]);
  return (
    <div className="wc">
      <div
        className={\`wc-drop\${over ? ' is-over' : ''}\${drop ? '' : ' is-plain'}\`}
        onDragOver={(e) => (e.preventDefault(), setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add([...e.dataTransfer.files]);
        }}
      >
        <Icon name="upload_file" size={28} />
        <label htmlFor={id} className="wc-title">
          증빙 파일
        </label>
        <span className="wc-muted" id={\`\${id}-h\`}>
          PDF, JPG, PNG · 파일당 최대 10MB{drop ? ' · 여기로 끌어 놓아도 돼요' : ''}
        </span>
        <input
          ref={input}
          id={id}
          type="file"
          multiple
          className="wc-visually-hidden"
          aria-describedby={\`\${id}-h\`}
          onChange={(e) => add([...(e.target.files ?? [])])}
        />
        <button className="wc-btn is-tonal" onClick={() => input.current?.click()}>
          파일 선택
        </button>
        <button className="wc-btn is-text" onClick={() => add([{ name: \`견적서_\${files.length + 1}.pdf\`, size: 1200000 }])}>
          예시 파일 추가
        </button>
      </div>
      <ul className="wc-card is-list" aria-label="올린 파일" aria-live="polite">
        {files.map((f, i) => (
          <li key={f.name + i} className="wc-line wc-upline">
            <Icon
              name={f.error ? 'error' : f.progress === 100 ? 'check_circle' : 'description'}
              size={20}
              className={f.error ? 'is-error' : f.progress === 100 ? 'is-ok' : ''}
            />
            <span>
              {f.name} <span className="wc-muted">{fmt(f.size)}</span>
              {f.error ? (
                <span className="wc-error">{f.error}</span>
              ) : f.progress < 100 ? (
                <progress max={100} value={f.progress} aria-label={\`\${f.name} 올리는 중\`} />
              ) : (
                <span className="wc-muted">올림</span>
              )}
            </span>
            <button className="wc-icon-btn" aria-label={\`\${f.name} 삭제\`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>
              <Icon name="close" size={18} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 표시형(반 별 + 숫자 + 개수)과 입력형(별 하나 = 라디오, 선택하면 뜻을 글자로). */
export function Rating() {
  const words = ['', '별로예요', '아쉬워요', '보통이에요', '좋아요', '최고예요'];
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);
  const name = useId();
  const avg = 4.5;
  const shown = hover || value;
  return (
    <div className="wc">
      <section className="wc-card">
        <h3 className="wc-title">칸지결</h3>
        <p className="wc-row wc-rate-view" aria-label={\`5점 만점에 \${avg}점, 리뷰 128개\`}>
          <span aria-hidden="true" className="wc-stars">
            {[1, 2, 3, 4, 5].map((i) => (
              <Icon
                key={i}
                name={avg >= i ? 'star' : avg >= i - 0.5 ? 'star_half' : 'star'}
                filled={avg >= i - 0.5}
                size={20}
                className={avg >= i - 0.5 ? 'is-on' : ''}
              />
            ))}
          </span>
          <b aria-hidden="true">{avg}</b>
          <span className="wc-muted" aria-hidden="true">
            리뷰 128
          </span>
        </p>
      </section>
      <section className="wc-card">
        <fieldset>
          <legend>이번 학습은 어땠나요?</legend>
          <div className="wc-rate-input" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((i) => (
              <label key={i} onMouseEnter={() => setHover(i)}>
                <input type="radio" name={name} value={i} checked={value === i} onChange={() => setValue(i)} className="wc-visually-hidden" />
                <Icon name="star" filled={shown >= i} size={32} className={shown >= i ? 'is-on' : ''} />
                <span className="wc-visually-hidden">별 {i}개</span>
              </label>
            ))}
          </div>
          <p className="wc-muted" role="status">
            {value ? \`\${value}점 · \${words[value]}\` : '별을 눌러 평가해 주세요.'}
          </p>
        </fieldset>
        {value > 0 && (
          <button className="wc-btn is-text" onClick={() => setValue(0)}>
            평가 지우기
          </button>
        )}
      </section>
    </div>
  );
}

/** 입력은 한 칸(붙여넣기·자동 채우기), 보이는 칸은 그 값을 나눠 그린다. 다 채우면 자동 확인. */
export function OtpInput({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const len = 6;
  const [code, setCode] = useState(thumb ? '4821' : '');
  const [state, setState] = useState<'idle' | 'checking' | 'error' | 'ok'>('idle');
  const [left, setLeft] = useState(30);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (thumb || left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left, thumb]);
  useEffect(() => {
    if (code.length < len) return;
    setState('checking');
    const t = setTimeout(() => {
      if (code === '123456') setState('ok');
      else {
        setState('error');
        setCode('');
        input.current?.focus();
      }
    }, 500);
    return () => clearTimeout(t);
  }, [code]);
  return (
    <div className="wc">
      <div className="wc-card wc-otp">
        <label htmlFor={id} className="wc-title">
          인증번호 6자리
        </label>
        <p className="wc-muted">
          010-••••-5678로 보냈어요. <button className="wc-link">번호 바꾸기</button>
        </p>
        <div className="wc-otp-box" onClick={() => input.current?.focus()}>
          <input
            ref={input}
            id={id}
            className="wc-otp-input"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={len}
            value={code}
            aria-invalid={state === 'error'}
            aria-describedby={\`\${id}-m\`}
            disabled={state === 'checking' || state === 'ok'}
            onChange={(e) => {
              setCode(e.target.value.replace(/\\D/g, '').slice(0, len));
              if (state === 'error') setState('idle');
            }}
          />
          <div className="wc-otp-cells" aria-hidden="true">
            {Array.from({ length: len }, (_, i) => (
              <span key={i} className={i === code.length && state !== 'ok' ? 'is-active' : state === 'error' ? 'is-error' : ''}>
                {code[i] ?? ''}
              </span>
            ))}
          </div>
        </div>
        <p id={\`\${id}-m\`} className={state === 'error' ? 'wc-error' : 'wc-muted'} role="status">
          {state === 'checking'
            ? '확인 중…'
            : state === 'ok'
              ? '인증됐어요.'
              : state === 'error'
                ? '번호가 맞지 않아요. 다시 입력해 주세요.'
                : '예제 정답: 123456'}
        </p>
        <button className="wc-btn is-text" disabled={left > 0} onClick={() => (setLeft(30), setCode(''), setState('idle'))}>
          {left > 0 ? \`다시 보내기 (\${left}초 후)\` : '다시 보내기'}
        </button>
      </div>
    </div>
  );
}

type TNode = { id: string; name: string; kids?: TNode[] };
const TREE: TNode[] = [
  {
    id: 'design',
    name: '디자인',
    kids: [
      {
        id: 'app',
        name: '앱 리뉴얼',
        kids: [
          { id: 'home', name: '홈 화면' },
          { id: 'settings', name: '설정 화면' },
        ],
      },
      { id: 'brand', name: '브랜드', kids: [{ id: 'logo', name: '로고' }] },
    ],
  },
  { id: 'dev', name: '개발', kids: [{ id: 'api', name: 'API 문서' }] },
  { id: 'notes', name: '메모' },
];

/** 화살표로 펼침, 행은 선택. 키보드: 위·아래 이동, 오른쪽 펼침/첫 하위, 왼쪽 접기/부모. */
export function TreeView() {
  const [open, setOpen] = useState<Set<string>>(new Set(['design', 'app']));
  const [sel, setSel] = useState('settings');
  const [focus, setFocus] = useState('settings');
  const root = useRef<HTMLUListElement>(null);
  const flat: { n: TNode; level: number; parent?: string }[] = [];
  const walk = (list: TNode[], level: number, parent?: string) =>
    list.forEach((n) => {
      flat.push({ n, level, parent });
      if (n.kids && open.has(n.id)) walk(n.kids, level + 1, n.id);
    });
  walk(TREE, 1);
  useEffect(() => {
    root.current?.querySelector<HTMLElement>(\`[data-id="\${focus}"]\`)?.focus({ preventScroll: true });
  }, [focus]);
  const toggle = (id: string) =>
    setOpen((o) => {
      const s = new Set(o);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  const onKey = (e: KeyboardEvent) => {
    const i = flat.findIndex((x) => x.n.id === focus);
    const cur = flat[i];
    if (!cur) return;
    const go = (j: number) => flat[j] && setFocus(flat[j].n.id);
    switch (e.key) {
      case 'ArrowDown':
        go(i + 1);
        break;
      case 'ArrowUp':
        go(i - 1);
        break;
      case 'ArrowRight':
        if (cur.n.kids && !open.has(cur.n.id)) toggle(cur.n.id);
        else if (cur.n.kids) go(i + 1);
        break;
      case 'ArrowLeft':
        if (cur.n.kids && open.has(cur.n.id)) toggle(cur.n.id);
        else if (cur.parent) setFocus(cur.parent);
        break;
      case 'Home':
        go(0);
        break;
      case 'End':
        go(flat.length - 1);
        break;
      case 'Enter':
      case ' ':
        setSel(cur.n.id);
        break;
      default:
        return;
    }
    e.preventDefault();
  };
  const path = (() => {
    const out: string[] = [];
    const find = (list: TNode[], trail: string[]): boolean =>
      list.some((n) => (n.id === sel ? (out.push(...trail, n.name), true) : n.kids ? find(n.kids, [...trail, n.name]) : false));
    find(TREE, []);
    return out.join(' › ');
  })();
  return (
    <div className="wc wc-tree-sample">
      <ul ref={root} role="tree" aria-label="폴더" className="wc-card is-list wc-tree" onKeyDown={onKey}>
        {flat.map(({ n, level }) => (
          <li
            key={n.id}
            role="treeitem"
            data-id={n.id}
            tabIndex={focus === n.id ? 0 : -1}
            aria-level={level}
            aria-expanded={n.kids ? open.has(n.id) : undefined}
            aria-selected={sel === n.id}
            style={{ paddingInlineStart: 8 + (level - 1) * 20 }}
            onClick={() => (setSel(n.id), setFocus(n.id))}
          >
            {n.kids ? (
              <span
                className="wc-tree-arrow"
                aria-hidden="true"
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(n.id);
                  setFocus(n.id);
                }}
              >
                <Icon name="chevron_right" size={18} />
              </span>
            ) : (
              <span className="wc-tree-arrow" />
            )}
            <Icon name={n.kids ? 'folder' : 'description'} size={18} />
            <span>{n.name}</span>
          </li>
        ))}
      </ul>
      <p className="wc-muted" role="status">
        선택: {path}
      </p>
    </div>
  );
}

/** − 값 + . 직접 입력도 되고, 범위를 벗어나면 떠날 때 오류로 알린다. 끝값에서는 해당 버튼을 끈다. */
export function NumberField() {
  const id = useId();
  const min = 5;
  const max = 60;
  const [text, setText] = useState('25');
  const [err, setErr] = useState('');
  const n = Number(text);
  const set = (v: number) => {
    setText(String(Math.min(max, Math.max(min, v))));
    setErr('');
  };
  return (
    <div className="wc">
      <div className="wc-card wc-field">
        <label htmlFor={id}>집중 시간</label>
        <div className="wc-num">
          <button className="wc-icon-btn is-outline" aria-label="집중 시간 줄이기" disabled={n <= min} onClick={() => set(n - 5)}>
            <Icon name="remove" size={20} />
          </button>
          <input
            id={id}
            className="wc-input"
            inputMode="numeric"
            value={text}
            aria-invalid={!!err}
            aria-describedby={\`\${id}-h\`}
            onChange={(e) => setText(e.target.value.replace(/\\D/g, ''))}
            onBlur={() => setErr(n < min || n > max || !text ? \`\${min}~\${max}분 사이로 입력해 주세요.\` : '')}
            onKeyDown={(e) => {
              const step = e.key === 'PageUp' || e.key === 'PageDown' ? 10 : 1;
              if (e.key === 'ArrowUp' || e.key === 'PageUp') (e.preventDefault(), set(n + step));
              if (e.key === 'ArrowDown' || e.key === 'PageDown') (e.preventDefault(), set(n - step));
            }}
          />
          <span className="wc-muted">분</span>
          <button className="wc-icon-btn is-outline" aria-label="집중 시간 늘리기" disabled={n >= max} onClick={() => set(n + 5)}>
            <Icon name="add" size={20} />
          </button>
        </div>
        <span id={\`\${id}-h\`} className={err ? 'wc-error' : 'wc-muted'}>
          {err || \`\${min}~\${max}분 · 버튼은 5분, 화살표 키는 1분, Page Up·Down은 10분씩\`}
        </span>
      </div>
    </div>
  );
}
`,"./common/Feedback.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Avatar } from './Display';
import type { IconName } from '../Icon';
import './common.css';

/** 결과만 알리고 스스로 사라지는 알림. 포인터·초점이 머무르면 멈춘다. */
export function Toast({ thumb = false }: { thumb?: boolean } = {}) {
  const [message, setMessage] = useState(thumb ? '초대 링크를 복사했어요.' : '');
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!message || paused || thumb) return;
    const timer = setTimeout(() => setMessage(''), Math.max(4000, message.length * 120));
    return () => clearTimeout(timer);
  }, [message, paused, thumb]);
  return (
    <div className="wc wc-toast-sample">
      <div className="wc-row">
        <button className="wc-btn is-tonal" onClick={() => setMessage('초대 링크를 복사했어요.')}>
          링크 복사
        </button>
        <button className="wc-btn is-filled" onClick={() => setMessage('설정을 저장했어요.')}>
          설정 저장
        </button>
      </div>
      <div className="wc-toast-region" role="status" aria-live="polite">
        {message && (
          <div
            className="wc-toast"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <Icon name="check_circle" size={20} />
            <span>{message}</span>
            <button className="wc-icon" aria-label="알림 닫기" onClick={() => setMessage('')}>
              <Icon name="close" size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

type Tone = 'info' | 'warning' | 'error' | 'success';
const BANNERS: Record<Tone, { icon: IconName; title: string; text: string; action: string }> = {
  warning: { icon: 'cloud_off', title: '오프라인 상태예요', text: '변경 사항은 기기에 저장되고 연결되면 동기화돼요.', action: '다시 연결' },
  error: { icon: 'error', title: '구독 결제에 실패했어요', text: '결제 수단을 바꾸지 않으면 3일 뒤 프리미엄 기능이 꺼져요.', action: '결제 수단 변경' },
  info: { icon: 'info', title: '12월 24일 02:00에 점검해요', text: '약 30분 동안 동기화가 멈춰요.', action: '자세히' },
  success: { icon: 'check_circle', title: '모든 기기가 동기화됐어요', text: '마지막 동기화 1분 전.', action: '기록 보기' },
};
/** 해결될 때까지 유지되는 상태 안내. Windows 의 InfoBar 에 해당한다. */
export function Banner() {
  const [tone, setTone] = useState<Tone>('warning');
  const [open, setOpen] = useState(true);
  const b = BANNERS[tone];
  return (
    <div className="wc wc-banner-sample">
      {open ? (
        <section className={'wc-banner is-' + tone} role={tone === 'error' ? 'alert' : 'status'} aria-label={b.title}>
          <Icon className="wc-banner-icon" name={b.icon} />
          <div>
            <strong>{b.title}</strong>
            <p>{b.text}</p>
          </div>
          <button className="wc-btn is-text">{b.action}</button>
          <button className="wc-icon" aria-label="안내 닫기" onClick={() => setOpen(false)}>
            <Icon name="close" size={20} />
          </button>
        </section>
      ) : (
        <button className="wc-btn is-outline" onClick={() => setOpen(true)}>
          안내 다시 보기
        </button>
      )}
      <label>
        상태
        <select
          className="ws-select"
          value={tone}
          onChange={(e) => {
            setTone(e.target.value as Tone);
            setOpen(true);
          }}
        >
          <option value="warning">주의</option>
          <option value="error">오류</option>
          <option value="info">안내</option>
          <option value="success">성공</option>
        </select>
      </label>
      <p className="wc-muted">본문 내용이 배너 아래로 밀려 내려간다.</p>
    </div>
  );
}

/** 막대 진행률, 끝을 모르는 진행, 첫 화면 자리 표시(Skeleton). */
export function ProgressSet({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [value, setValue] = useState(thumb ? 60 : 0);
  const [running, setRunning] = useState(false);
  const [loading, setLoading] = useState(thumb);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);
  const start = () => {
    setRunning(true);
    setValue(0);
    clearInterval(timer.current);
    timer.current = setInterval(
      () =>
        setValue((v) => {
          if (v >= 100) {
            clearInterval(timer.current);
            setRunning(false);
            return 100;
          }
          return v + 10;
        }),
      300,
    );
  };
  const cancel = () => {
    clearInterval(timer.current);
    setRunning(false);
  };
  return (
    <div className="wc wc-progress-sample">
      <div className="wc-card">
        <div className="wc-progress-field">
          <span id={id + 'u'}>사진 12장 올리는 중</span>
          <div className="wc-bar" role="progressbar" aria-labelledby={id + 'u'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
            <span style={{ width: value + '%' }} />
          </div>
          <output>{value === 100 ? '완료' : value + '%'}</output>
        </div>
        <div className="wc-row">
          <button className="wc-btn is-filled" onClick={start} disabled={running}>
            올리기 시작
          </button>
          <button className="wc-btn is-text" onClick={cancel} disabled={!running}>
            취소
          </button>
        </div>
      </div>
      <div className="wc-card">
        <div className="wc-progress-field">
          <span id={id + 's'}>동기화 중(남은 양 모름)</span>
          <div className="wc-bar is-indeterminate" role="progressbar" aria-labelledby={id + 's'}>
            <span />
          </div>
        </div>
      </div>
      <div className="wc-row">
        <button className="wc-btn is-outline" aria-pressed={loading} onClick={() => setLoading(!loading)}>
          {loading ? '내용 표시' : 'Skeleton 보기'}
        </button>
      </div>
      <div className="wc-card wc-skeleton-card" aria-busy={loading}>
        {loading ? (
          <>
            <span className="wc-visually-hidden">불러오는 중</span>
            <div aria-hidden="true">
              <i className="wc-sk is-avatar" />
              <i className="wc-sk" />
              <i className="wc-sk is-short" />
            </div>
          </>
        ) : (
          <div>
            <Avatar name="김하늘" />
            <strong>김하늘</strong>
            <p>오늘 일정 3개, 할 일 2개가 남았어요.</p>
          </div>
        )}
      </div>
    </div>
  );
}
`,"./common/Foundations.tsx":`import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

/* WSDS 0.2.0 토큰 킷·아이콘 가이드를 카탈로그 변수(--ws-*)로 그린다. */

type Swatch = [label: string, cssVar: string, on?: string];
const COLOR_GROUPS: [string, Swatch[]][] = [
  [
    '배경·표면',
    [
      ['바탕', '--ws-bg'],
      ['표면', '--ws-surface'],
      ['옅은 구역', '--ws-surface-low'],
      ['선택', '--ws-surface-high'],
      ['뒤집힌 표면', '--ws-inverse', '--ws-on-inverse'],
    ],
  ],
  [
    '글자·아이콘',
    [
      ['본문', '--ws-on'],
      ['보조', '--ws-on-variant'],
      ['흐림', '--ws-on-muted'],
      ['뒤집힌 글자', '--ws-on-inverse', '--ws-inverse'],
    ],
  ],
  [
    '링크·동작',
    [
      ['링크', '--ws-link'],
      ['방문한 링크', '--ws-link-visited'],
      ['주 동작', '--ws-primary', '--ws-on-primary'],
      ['주 동작 연한 칸', '--ws-primary-container', '--ws-on-primary-container'],
    ],
  ],
  [
    '테두리·입력',
    [
      ['강한 테두리', '--ws-outline'],
      ['입력 테두리', '--ws-input-border'],
      ['약한 테두리', '--ws-outline-variant'],
      ['구분선', '--ws-divider'],
    ],
  ],
  [
    '상태',
    [
      ['성공', '--ws-success'],
      ['성공 연한 칸', '--ws-success-container', '--ws-on-success-container'],
      ['경고', '--ws-warning'],
      ['경고 연한 칸', '--ws-warning-container', '--ws-on-warning-container'],
      ['오류', '--ws-danger'],
      ['오류 연한 칸', '--ws-danger-container', '--ws-on-danger-container'],
      ['안내', '--ws-info'],
      ['안내 연한 칸', '--ws-info-container', '--ws-on-info-container'],
    ],
  ],
];
const SPACE = ['half', '1', '2', '3', '4', '5', '6', '8', '10', '12', '16'];
const TYPE: [string, string, string, string][] = [
  ['display', '--ws-text-display', '--ws-weight-bold', '--ws-leading-tight'],
  ['title', '--ws-text-title', '--ws-weight-bold', '--ws-leading-tight'],
  ['heading', '--ws-text-heading', '--ws-weight-semibold', '--ws-leading-tight'],
  ['body-lg', '--ws-text-body-lg', '--ws-weight-regular', '--ws-leading-body'],
  ['body', '--ws-text-body', '--ws-weight-regular', '--ws-leading-body'],
  ['label', '--ws-text-label', '--ws-weight-medium', '--ws-leading-snug'],
  ['caption', '--ws-text-caption', '--ws-weight-regular', '--ws-leading-snug'],
];
const RADIUS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'];

function hex(v: string) {
  const m = v.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lum(c: number[]) {
  const [r, g, b] = c.map((x) => {
    x /= 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string) {
  const x = hex(a);
  const y = hex(b);
  if (!x || !y) return null;
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

/** 토큰 킷: 색 역할·간격·글자 단계·모서리·크기·그림자·움직임. 라이트/다크를 바꿔 본다. */
export function TokenKit({ thumb = false }: { thumb?: boolean } = {}) {
  const [dark, setDark] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [vals, setVals] = useState<Record<string, string>>({});
  const vars = useMemo(() => COLOR_GROUPS.flatMap(([, list]) => list.flatMap(([, v, on]) => (on ? [v, on] : [v]))).concat('--ws-surface'), []);
  useEffect(() => {
    if (!box.current) return;
    const cs = getComputedStyle(box.current);
    setVals(Object.fromEntries(vars.map((v) => [v, cs.getPropertyValue(v).trim()])));
  }, [dark, vars]);
  const groups = thumb ? COLOR_GROUPS.slice(0, 3) : COLOR_GROUPS;
  return (
    <div ref={box} className={'ws wc-tk' + (thumb ? ' thumb' : '')} data-theme={dark ? 'dark' : undefined}>
      <div className="wc-tk-head">
        <b>토큰 킷</b>
        <div className="wc-tk-mode" role="group" aria-label="화면 모드">
          <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>
            라이트
          </button>
          <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>
            다크
          </button>
        </div>
      </div>
      <h3>색 — 역할</h3>
      {groups.map(([name, list]) => (
        <section key={name} className="wc-tk-group" aria-label={name}>
          <small>{name}</small>
          <div className="wc-tk-swatches">
            {list.map(([label, v, on]) => {
              const r = on || name !== '배경·표면' ? ratio(vals[on ?? '--ws-surface'] ?? '', vals[v] ?? '') : null;
              return (
                <div key={v} className="wc-tk-sw">
                  <span className="chip" style={{ background: \`var(\${v})\`, color: on ? \`var(\${on})\` : undefined }}>
                    {on ? '가' : ''}
                  </span>
                  <span className="name">{label}</span>
                  <code>{v.slice(2)}</code>
                  {r && <span className={'ratio' + (r >= 4.5 ? ' ok' : r >= 3 ? ' mid' : '')}>{r.toFixed(1)}:1</span>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!thumb && (
        <>
          <h3>간격</h3>
          <div className="wc-tk-bars">
            {SPACE.map((s) => (
              <div key={s} className="wc-tk-bar">
                <code>space-{s}</code>
                <i style={{ width: \`var(--ws-space-\${s})\` }} />
              </div>
            ))}
          </div>
          <h3>글자 단계</h3>
          <div className="wc-tk-type">
            {TYPE.map(([n, size, weight, leading]) => (
              <div key={n} className="row">
                <code>{n}</code>
                <span style={{ fontSize: \`var(\${size})\`, fontWeight: \`var(\${weight})\` as unknown as number, lineHeight: \`var(\${leading})\` }}>
                  다람쥐 헌 쳇바퀴
                </span>
              </div>
            ))}
          </div>
          <h3>모서리 · 그림자</h3>
          <div className="wc-tk-shapes">
            {RADIUS.map((r) => (
              <div key={r} className="shape" style={{ borderRadius: \`var(--ws-radius-\${r})\` }}>
                <code>radius-{r}</code>
              </div>
            ))}
            {[1, 2, 3].map((e) => (
              <div key={e} className="shape lift" style={{ boxShadow: \`var(--ws-shadow-\${e})\` }}>
                <code>shadow-{e}</code>
              </div>
            ))}
          </div>
          <h3>컨트롤 높이 · 터치 영역</h3>
          <div className="wc-tk-controls">
            {['sm', 'md', 'lg'].map((c) => (
              <span key={c} style={{ height: \`var(--ws-control-\${c})\` }}>
                control-{c}
              </span>
            ))}
            <span className="touch">touch 48</span>
          </div>
        </>
      )}
    </div>
  );
}

const ICON_GROUPS: [string, IconName[]][] = [
  [
    '탐색',
    [
      'home',
      'search',
      'menu',
      'arrow_back',
      'arrow_forward',
      'chevron_left',
      'chevron_right',
      'keyboard_arrow_down',
      'keyboard_arrow_up',
      'close',
      'more_vert',
      'more_horiz',
      'apps',
      'open_in_new',
    ],
  ],
  [
    '동작',
    [
      'add',
      'edit',
      'delete',
      'content_copy',
      'share',
      'download',
      'upload',
      'refresh',
      'filter_list',
      'swap_vert',
      'sort',
      'undo',
      'redo',
      'check',
      'attach_file',
      'link',
      'print',
      'save',
    ],
  ],
  ['상태', ['check_circle', 'warning', 'error', 'info', 'help', 'cancel', 'block', 'verified', 'pending', 'sync_problem']],
  ['사람·소통', ['account_circle', 'person', 'group', 'notifications', 'mail', 'call', 'chat', 'send', 'forum', 'support_agent']],
  [
    '보기·설정',
    [
      'settings',
      'visibility',
      'visibility_off',
      'lock',
      'lock_open',
      'language',
      'dark_mode',
      'light_mode',
      'contrast',
      'text_fields',
      'tune',
      'accessibility_new',
    ],
  ],
  ['콘텐츠·파일', ['description', 'folder', 'image', 'photo_camera', 'star', 'bookmark', 'favorite', 'label', 'inventory_2', 'article']],
  ['시간·장소', ['calendar_month', 'schedule', 'event', 'history', 'location_on', 'map', 'public', 'alarm']],
  ['미디어', ['play_arrow', 'pause', 'stop', 'skip_previous', 'skip_next', 'replay', 'volume_up', 'volume_off', 'mic', 'fullscreen']],
  ['학습·게임', ['school', 'menu_book', 'quiz', 'trophy', 'leaderboard', 'sports_esports', 'timer', 'lightbulb', 'extension', 'workspace_premium']],
];
const SIZES = [16, 20, 24, 32, 40];
/** RTL 화면에서 좌우를 뒤집는 아이콘(WSDS iconography "RTL 뒤집기"). 나머지는 그대로, help 는 아랍어 전용 모양을 따로 쓴다. */
const RTL_FLIP = new Set<string>(['arrow_back', 'arrow_forward', 'chevron_left', 'chevron_right', 'open_in_new', 'undo', 'redo', 'send', 'sort', 'article', 'description', 'label', 'chat', 'forum', 'volume_up', 'volume_off']);

/** 아이콘 세트: 뜻별 묶음, 크기 5단계, 채움(선택 상태) 비교, 이름 검색. 누르면 이름을 복사한다. */
export function IconSet({ thumb = false }: { thumb?: boolean } = {}) {
  const [q, setQ] = useState('');
  const [size, setSize] = useState(24);
  const [filled, setFilled] = useState(false);
  const [copied, setCopied] = useState('');
  const [rtl, setRtl] = useState(false);
  const groups = (thumb ? ICON_GROUPS.slice(0, 3) : ICON_GROUPS)
    .map(([g, list]) => [g, list.filter((n) => n.includes(q.trim().toLowerCase().replace(/\\s+/g, '_')))] as [string, IconName[]])
    .filter(([, list]) => list.length);
  const total = ICON_GROUPS.reduce((n, [, l]) => n + l.length, 0);
  const copy = (n: string) => {
    navigator.clipboard?.writeText(n).catch(() => {});
    setCopied(n);
  };
  return (
    <div className={'ws wc-ic' + (thumb ? ' thumb' : '')}>
      <div className="wc-ic-bar">
        <label className="wc-ic-search">
          <Icon name="search" size={20} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={\`아이콘 \${total}개에서 찾기\`} aria-label="아이콘 이름 검색" />
        </label>
        <div className="wc-tk-mode" role="group" aria-label="크기">
          {SIZES.map((s) => (
            <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
        <label className="wc-ic-fill">
          <input type="checkbox" checked={filled} onChange={(e) => setFilled(e.target.checked)} /> 채움(선택 상태)
        </label>
        <label className="wc-ic-fill">
          <input type="checkbox" checked={rtl} onChange={(e) => setRtl(e.target.checked)} /> RTL 미리보기
        </label>
      </div>
      {groups.map(([g, list]) => (
        <section key={g} aria-label={g}>
          <small>
            {g} <span>{list.length}</span>
          </small>
          <div className="wc-ic-grid" dir={rtl ? 'rtl' : undefined}>
            {list.map((n) => (
              <button key={n} type="button" className={'wc-ic-cell' + (rtl && RTL_FLIP.has(n) ? ' is-flip' : '')} onClick={() => copy(n)} title={\`\${n} 복사\${RTL_FLIP.has(n) ? ' · RTL에서 뒤집기' : ''}\`}>
                <Icon name={n} size={size} filled={filled} />
                <code>{n}</code>
              </button>
            ))}
          </div>
        </section>
      ))}
      {!groups.length && <p className="wc-ic-empty">“{q}”에 맞는 아이콘이 없어요. 영어 이름으로 찾아 보세요.</p>}
      <p className="wc-ic-status" role="status">
        {copied ? \`\${copied} 복사함\` : rtl ? \`RTL: 방향 아이콘 \${RTL_FLIP.size}개만 뒤집고 나머지는 그대로\` : 'Material Symbols Outlined 400 · 누르면 이름 복사'}
      </p>
    </div>
  );
}
`,"./common/Game.tsx":`import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import './common.css';
import './game.css';

/*
 * WSDS 1.2.0 명세 가운데 게임 화면용 10종의 공통 예제.
 * 이름과 수치는 만든 예시다. 색은 --ws-* 의미 색만 쓴다. 게임에서는 게임 테마의 같은 토큰으로 바꾼다.
 */
type P = { thumb?: boolean };
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const LINES = [
  { who: '촌장', text: '어서 오게. 숲 너머 등대의 불이 사흘째 꺼져 있네.' },
  { who: '촌장', text: '자네가 가서 살펴봐 주겠나?', choices: ['제가 가 볼게요.', '먼저 준비할게요.'] },
  { who: '', text: '촌장이 낡은 등불을 건넸다.' },
];

/** 한 번 누르면 전체 표시, 다시 누르면 다음. 보조기술에는 완성된 문장을 한 번만 알린다. */
export function DialogueBox({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(thumb ? 99 : 0);
  const [log, setLog] = useState(false);
  const line = LINES[at];
  const done = shown >= line.text.length;
  useEffect(() => {
    if (done) return;
    if (reduced()) { setShown(line.text.length); return; }
    const id = setInterval(() => setShown((n) => n + 1), 35);
    return () => clearInterval(id);
  }, [done, line]);
  const go = () => { setAt((at + 1) % LINES.length); setShown(0); };
  return (
    <div className="wc gm gm-scene">
      <div className="gm-row-end">
        <button className="wc-btn is-tonal" aria-expanded={log} onClick={() => setLog(!log)}>지난 대사</button>
      </div>
      {log && <ol className="wc-card gm-plain">{LINES.slice(0, at + 1).map((l) => <li key={l.text}>{l.who && <b>{l.who}: </b>}{l.text}</li>)}</ol>}
      <section className="gm-talk" aria-label="대화">
        {line.who && <b className="gm-name">{line.who}</b>}
        <p aria-hidden="true">{line.text.slice(0, shown)}<span className="gm-ghost">{line.text.slice(shown)}</span></p>
        <p className="wc-visually-hidden" role="status">{line.who && \`\${line.who}: \`}{line.text}</p>
        {done && line.choices ? (
          <div className="gm-choices">{line.choices.map((c) => <button key={c} className="wc-btn is-outline" onClick={go}>{c}</button>)}</div>
        ) : (
          <button className="wc-btn is-text gm-next" onClick={() => (done ? go() : setShown(line.text.length))}>{done ? '다음' : '모두 보기'}<Icon name="arrow_drop_down" /></button>
        )}
      </section>
    </div>
  );
}

type Item = { name: string; icon: IconName; n: number; rare?: boolean; text: string };
const BAG: (Item | null)[] = [
  { name: '회복 물약', icon: 'science', n: 3, text: '체력을 30 회복해요.' },
  { name: '등불', icon: 'lightbulb', n: 1, rare: true, text: '어두운 곳을 밝혀요.' },
  { name: '열쇠', icon: 'key', n: 1, text: '등대 문을 열어요.' },
  { name: '허브', icon: 'eco', n: 12, text: '물약 재료예요.' },
  ...Array<null>(8).fill(null),
];
const COLS = 4;

/** 고르면 아래에 설명과 할 수 있는 일을 보인다. 옮기기는 끌기 대신 칸을 골라 놓는다. */
export function InventoryGrid({ thumb = false }: P = {}) {
  const [bag, setBag] = useState(BAG);
  const [on, setOn] = useState(1);
  const [moving, setMoving] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const item = bag[on];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLS, ArrowDown: COLS }[e.key];
    const next = on + (step ?? 0);
    if (!step || next < 0 || next >= bag.length) return;
    e.preventDefault();
    setOn(next);
    e.currentTarget.querySelectorAll('button')[next].focus();
  };
  const pick = (i: number) => {
    setOn(i);
    if (moving === null) return;
    const next = [...bag];
    [next[moving], next[i]] = [next[i], next[moving]];
    setBag(next);
    setSay(\`\${bag[moving]?.name}을(를) \${i + 1}번 칸으로 옮겼어요.\`);
    setMoving(null);
  };
  return (
    <div className="wc gm">
      <div className="gm-head"><h3>가방</h3><span className="wc-muted">{bag.filter(Boolean).length} / {bag.length}칸</span></div>
      <div className="gm-bag" role="grid" aria-label="가방" onKeyDown={onKey}>
        {[0, 1, 2].map((r) => (
          <div role="row" key={r}>
            {bag.slice(r * COLS, r * COLS + COLS).map((x, c) => {
              const i = r * COLS + c;
              return (
                <button key={i} role="gridcell" aria-selected={on === i} tabIndex={on === i ? 0 : -1} data-rare={x?.rare || undefined} aria-label={x ? \`\${x.name}, \${x.n}개\${x.rare ? ', 희귀' : ''}\` : \`빈 칸 \${i + 1}\`} onClick={() => pick(i)}>
                  {x && <><Icon name={x.icon} size={28} />{x.n > 1 && <small>{x.n}</small>}{x.rare && <i aria-hidden="true">★</i>}</>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="wc-card gm-detail">
        {item ? (
          <>
            <b>{item.name}{item.rare && ' · 희귀 ★'}</b>
            <p>{moving !== null ? '놓을 칸을 골라 주세요.' : item.text}</p>
            {!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay(\`\${item.name}을(를) 사용했어요.\`)}>사용</button><button className="wc-btn is-text" aria-pressed={moving !== null} onClick={() => setMoving(moving === null ? on : null)}>{moving === null ? '옮기기' : '취소'}</button></div>}
          </>
        ) : <p className="wc-muted">빈 칸이에요.</p>}
      </div>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

/** 막대는 바로 줄고 줄어든 구간은 천천히 따라온다. 낮음은 글자로도 알린다. */
export function ResourceBar({ thumb = false }: P = {}) {
  const [hp, setHp] = useState(thumb ? 20 : 70);
  const [mp, setMp] = useState(3);
  const low = hp <= 25;
  return (
    <div className="wc gm">
      <div className="wc-card gm-hud">
        <div className="gm-head"><span><Icon name="favorite" size={20} filled /> 체력{low && <em>{hp ? '낮음' : '없음'}</em>}</span><b>{hp} / 100</b></div>
        <div className="gm-bar" role="meter" aria-label="체력" aria-valuemin={0} aria-valuemax={100} aria-valuenow={hp} aria-valuetext={\`\${hp} / 100\${low ? ', 낮음' : ''}\`}><i style={{ width: \`\${hp}%\` }} /><i style={{ width: \`\${hp}%\` }} /></div>
        <div className="gm-head"><span><Icon name="bolt" size={20} filled /> 기력</span><b>{mp} / 5</b></div>
        <div className="gm-cells" role="meter" aria-label="기력" aria-valuemin={0} aria-valuemax={5} aria-valuenow={mp} aria-valuetext={\`\${mp} / 5\`}>{[0, 1, 2, 3, 4].map((i) => <i key={i} data-on={i < mp || undefined} />)}</div>
        <span className="wc-visually-hidden" role="status">{hp === 0 ? '체력이 없어요.' : low ? '체력이 낮아요.' : ''}</span>
      </div>
      <div className="wc-row">
        <button className="wc-btn is-tonal" disabled={!hp} onClick={() => setHp(Math.max(0, hp - 25))}>피해 25</button>
        <button className="wc-btn is-tonal" disabled={hp === 100} onClick={() => setHp(Math.min(100, hp + 30))}>회복 30</button>
        <button className="wc-btn is-text" onClick={() => setMp((mp + 5) % 6)}>기력 쓰기</button>
      </div>
    </div>
  );
}

const SKILLS: { name: string; icon: IconName; cool: number; cost: number }[] = [
  { name: '베기', icon: 'swords', cool: 1, cost: 0 },
  { name: '화염구', icon: 'local_fire_department', cool: 5, cost: 2 },
  { name: '방패', icon: 'shield', cool: 8, cost: 1 },
  { name: '회복', icon: 'healing', cool: 10, cost: 4 },
];

/** 대기 중에도 초점을 받고, 누르면 남은 시간을 알린다. 자원 부족은 다른 글자로 보인다. */
export function SkillSlot({ thumb = false }: P = {}) {
  const [left, setLeft] = useState<number[]>(thumb ? [0, 3, 0, 0] : [0, 0, 0, 0]);
  const [mp, setMp] = useState(3);
  const [say, setSay] = useState('');
  const busy = left.some((x) => x > 0);
  useEffect(() => {
    if (!busy || thumb) return;
    const id = setInterval(() => setLeft((l) => l.map((x) => Math.max(0, Math.round((x - 0.1) * 10) / 10))), 100);
    return () => clearInterval(id);
  }, [busy, thumb]);
  const use = (i: number) => {
    const s = SKILLS[i];
    if (left[i] > 0) return setSay(\`\${s.name}: \${Math.ceil(left[i])}초 남았어요.\`);
    if (s.cost > mp) return setSay(\`\${s.name}: 기력이 모자라요.\`);
    setMp(mp - s.cost);
    setLeft(left.map((x, j) => (j === i ? s.cool : x)));
    setSay(\`\${s.name} 사용!\`);
  };
  return (
    <div className="wc gm" onKeyDown={(e) => { const i = Number(e.key) - 1; if (SKILLS[i] && !e.repeat) use(i); }}>
      <div className="gm-head"><h3>기술</h3><span>기력 {mp} / 5</span></div>
      <div className="gm-skills" role="toolbar" aria-label="기술" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button' })}>
        {SKILLS.map((s, i) => {
          const wait = left[i] > 0;
          const poor = s.cost > mp;
          return (
            <button key={s.name} aria-disabled={wait || poor} data-poor={poor || undefined} aria-label={\`\${s.name}, \${i + 1}번 키\${wait ? \`, \${Math.ceil(left[i])}초 남음\` : poor ? ', 기력 부족' : ''}\`} onClick={() => use(i)}>
              <span className="gm-slot"><Icon name={s.icon} size={28} />{wait && <span className="gm-cool" style={{ background: \`conic-gradient(transparent \${360 - (left[i] / s.cool) * 360}deg, var(--ws-scrim) 0)\` }}><b>{Math.ceil(left[i])}</b></span>}<kbd>{i + 1}</kbd></span>
              <small>{poor && !wait ? '기력 부족' : s.name}</small>
            </button>
          );
        })}
      </div>
      <div className="gm-head"><span className="wc-muted" role="status">{say || '눌러서 써 보세요.'}</span><button className="wc-btn is-text" onClick={() => { setMp(5); setSay('기력을 채웠어요.'); }}>기력 채우기</button></div>
    </div>
  );
}

/** 목표마다 현재 수와 목표 수. 바뀐 줄만 알리고 모두 끝나면 완료를 보인다. */
export function QuestTracker(_: P = {}) {
  const [open, setOpen] = useState(true);
  const [n, setN] = useState(3);
  const [say, setSay] = useState('');
  const goals = [{ t: '촌장과 이야기하기', c: 1, m: 1 }, { t: '버섯 모으기', c: n, m: 5 }];
  const all = goals.every((g) => g.c >= g.m);
  return (
    <div className="wc gm">
      <section className="wc-card gm-quest" aria-label="진행 중인 임무">
        <button className="gm-head gm-fold" aria-expanded={open} onClick={() => setOpen(!open)}><b>{all ? '✓ ' : ''}꺼진 등대{all ? ' 완료' : ''}</b><Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} /></button>
        {open && <ul className="gm-plain">{goals.map((g) => <li key={g.t} data-done={g.c >= g.m || undefined}><Icon name={g.c >= g.m ? 'check_circle' : 'radio_button_unchecked'} size={20} filled={g.c >= g.m} /><span>{g.t}</span><b aria-label={\`\${g.m}개 중 \${g.c}개\`}>{g.c}/{g.m}</b></li>)}</ul>}
        {open && <p className="wc-muted">보상: 보석 30개</p>}
        <span className="wc-visually-hidden" role="status">{say}</span>
      </section>
      <button className="wc-btn is-tonal" disabled={n >= 5} onClick={() => { setN(n + 1); setSay(n + 1 >= 5 ? '임무를 모두 끝냈어요.' : \`버섯 모으기, 5개 중 \${n + 1}개\`); }}>버섯 하나 줍기</button>
    </div>
  );
}

const STAGES = [{ n: '숲 입구', s: 3 }, { n: '버섯 길', s: 2 }, { n: '낡은 다리', s: 0 }, { n: '등대 앞', s: -1 }, { n: '등대 꼭대기', s: -1 }];

/** 순서 목록으로 읽히는 스테이지 길. 잠긴 곳을 누르면 여는 조건을 알린다. */
export function StageMap({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  return (
    <div className="wc gm">
      <h3>1장. 꺼진 등대</h3>
      <ol className="gm-plain gm-map">
        {STAGES.map((x, i) => {
          const state = x.s > 0 ? 'clear' : x.s === 0 ? 'now' : 'lock';
          return (
            <li key={x.n} data-state={state}>
              <button aria-current={state === 'now' ? 'step' : undefined} aria-disabled={state === 'lock' || undefined} aria-label={\`\${i + 1}단계 \${x.n}, \${state === 'clear' ? \`끝냄, 별 \${x.s}개\` : state === 'now' ? '지금 할 단계' : '잠김'}\`}
                onClick={() => setSay(state === 'lock' ? \`\${STAGES[i - 1].n}을(를) 끝내면 열려요.\` : \`\${x.n} 단계를 시작해요.\`)}>
                {state === 'lock' ? <Icon name="lock" size={22} /> : i + 1}
              </button>
              <span><b>{x.n}</b><small>{state === 'clear' ? '★'.repeat(x.s) + '☆'.repeat(3 - x.s) : state === 'now' ? '지금 여기' : '잠김'}</small></span>
            </li>
          );
        })}
      </ol>
      {!thumb && <p className="wc-muted" role="status">{say || '단계를 골라 주세요.'}</p>}
    </div>
  );
}

const REWARDS: { icon: IconName; name: string; n: number }[] = [{ icon: 'diamond', name: '보석', n: 30 }, { icon: 'science', name: '물약', n: 2 }, { icon: 'star', name: '경험치', n: 120 }];

/** 보상 창. 초점은 받기 버튼, 연출은 짧고 움직임 줄이기면 없다. */
export function RewardPopup({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(thumb);
  const [got, setGot] = useState(false);
  const close = useCallback(() => { setOpen(false); setGot(true); }, []);
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, close);
  return (
    <div className="wc gm gm-stagebox">
      <h3>숲 입구</h3>
      <p role="status">{got ? '보상을 받았어요: 보석 30개, 물약 2개, 경험치 120.' : '스테이지를 끝냈어요.'}</p>
      <button className="wc-btn is-filled" onClick={() => setOpen(true)}>보상 보기</button>
      {open && (
        <div className="gm-dim">
          <div ref={ref} role="dialog" aria-modal="true" aria-label="스테이지 완료" aria-describedby="gm-reward" className="gm-reward" onKeyDown={onKeyDown}>
            <Icon name="trophy" size={48} filled />
            <h3>스테이지 완료!</h3>
            <ul id="gm-reward" className="gm-plain">{REWARDS.map((r, i) => <li key={r.name} style={{ animationDelay: \`\${i * 150}ms\` }}><Icon name={r.icon} size={32} filled /><span>{r.name}</span><b>{r.n}개</b></li>)}</ul>
            <button className="wc-btn is-filled is-wide" onClick={close}>받기</button>
          </div>
        </div>
      )}
    </div>
  );
}

const BOARD = { week: [['하린', 2140, 0], ['준호', 1980, 1], ['민지', 1640, -1], ['나', 1280, 2], ['유나', 1190, -1], ['서준', 960, 0]], all: [['준호', 18200, 0], ['하린', 17950, 0], ['유나', 12100, 1], ['민지', 11840, -1], ['서준', 9020, 1], ['나', 8760, -1]] } as Record<string, [string, number, number][]>;

/** 순위표. 내 줄은 "나"로 쓰고 아래에 한 번 더 고정한다. */
export function Leaderboard({ thumb = false }: P = {}) {
  const [tab, setTab] = useState('week');
  const rows = BOARD[tab];
  const me = rows.findIndex((r) => r[0] === '나');
  const move = (d: number) => (d === 0 ? '변화 없음' : \`\${Math.abs(d)}계단 \${d > 0 ? '올라감' : '내려감'}\`);
  return (
    <div className="wc gm">
      <div className="gm-head"><h3>학습 순위</h3><div className="wc-row" role="group" aria-label="기간">{[['week', '이번 주'], ['all', '전체']].map(([k, t]) => <button key={k} className="wc-btn is-text" aria-pressed={tab === k} onClick={() => setTab(k)}>{t}</button>)}</div></div>
      <p className="wc-muted">{tab === 'week' ? '일요일 자정에 끝나요.' : '처음부터 모은 점수예요.'}</p>
      <table className="wc-card is-list gm-board">
        <thead className="wc-visually-hidden"><tr><th>순위</th><th>이름</th><th>변화</th><th>점수</th></tr></thead>
        <tbody>
          {rows.map(([n, s, d], i) => (
            <tr key={n} data-me={n === '나' || undefined}><td data-top={i < 3 || undefined}>{i + 1}</td><td>{n}</td><td data-dir={Math.sign(d)}><span aria-hidden="true">{d === 0 ? '–' : \`\${d > 0 ? '▲' : '▼'}\${Math.abs(d)}\`}</span><span className="wc-visually-hidden">{move(d)}</span></td><td>{s.toLocaleString('ko-KR')}</td></tr>
          ))}
        </tbody>
      </table>
      {!thumb && <p className="gm-me" role="status">내 순위 <b>{me + 1}위</b> · {rows[me][1].toLocaleString('ko-KR')}점</p>}
    </div>
  );
}

/** 끌거나 방향키로 움직이는 조이스틱. 가운데 15%는 움직임으로 보지 않는다. */
export function VirtualJoystick(_: P = {}) {
  const [v, setV] = useState({ x: 0, y: 0 });
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const now = useRef(v);
  now.current = v;
  const live = v.x !== 0 || v.y !== 0;
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setPos((p) => ({ x: Math.max(4, Math.min(96, p.x + now.current.x * 2)), y: Math.max(8, Math.min(92, p.y + now.current.y * 3)) })), 40);
    return () => clearInterval(id);
  }, [live]);
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2 - 24);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2 - 24);
    const len = Math.hypot(x, y);
    setV(len < 0.15 ? { x: 0, y: 0 } : { x: x / Math.max(1, len), y: y / Math.max(1, len) });
  };
  const stop = () => setV({ x: 0, y: 0 });
  const KEYS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const dir = !live ? '멈춤' : [v.y < -0.4 ? '위' : v.y > 0.4 ? '아래' : '', v.x < -0.4 ? '왼쪽' : v.x > 0.4 ? '오른쪽' : ''].filter(Boolean).join(' ');
  return (
    <div className="wc gm">
      <div className="gm-field" aria-hidden="true"><i style={{ left: \`\${pos.x}%\`, top: \`\${pos.y}%\` }} /></div>
      <div className="gm-pad">
        <div className="gm-stick" role="application" tabIndex={0} aria-label="이동. 끌거나 방향키를 누르세요." data-on={live || undefined}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e); }} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e); }} onPointerUp={stop} onPointerCancel={stop} onBlur={stop}
          onKeyDown={(e) => { const k = KEYS[e.key]; if (k) { e.preventDefault(); setV({ x: k[0], y: k[1] }); } }} onKeyUp={(e) => { if (KEYS[e.key]) stop(); }}>
          <i style={{ transform: \`translate(\${v.x * 36}px, \${v.y * 36}px)\` }} />
        </div>
        <p><b>{dir}</b><span className="wc-muted">세기 {Math.round(Math.hypot(v.x, v.y) * 100)}%</span></p>
      </div>
    </div>
  );
}

const short = (n: number) => (n >= 10000 ? \`\${Math.floor(n / 1000) / 10}만\` : n.toLocaleString('ko-KR'));

/** 재화 알약. 줄인 수는 눌러서 전체 수를 보고, 변화는 한 번만 알린다. */
export function CurrencyBar({ thumb = false }: P = {}) {
  const [coin, setCoin] = useState(123400);
  const [gem, setGem] = useState(1280);
  const [full, setFull] = useState(false);
  const [say, setSay] = useState('');
  const show = (n: number) => (full ? n.toLocaleString('ko-KR') : short(n));
  return (
    <div className="wc gm">
      <div className="gm-wallet" role="group" aria-label="가진 재화">
        <button aria-pressed={full} aria-label={\`코인 \${coin.toLocaleString('ko-KR')}개\`} onClick={() => setFull(!full)}><Icon name="paid" size={22} filled />{show(coin)}</button>
        <span><button aria-pressed={full} aria-label={\`보석 \${gem.toLocaleString('ko-KR')}개\`} onClick={() => setFull(!full)}><Icon name="diamond" size={22} filled />{show(gem)}</button><button aria-label="보석 얻기" onClick={() => { setGem(gem + 30); setSay('보석 30개를 얻었어요.'); }}><Icon name="add" size={20} /></button></span>
      </div>
      {!thumb && (
        <div className="wc-card gm-buy">
          <b>등불 강화</b>
          <p>코인 5,000개를 써요. 쓰고 나면 {Math.max(0, coin - 5000).toLocaleString('ko-KR')}개가 남아요.</p>
          <button className="wc-btn is-filled" disabled={coin < 5000} onClick={() => { setCoin(coin - 5000); setSay('코인 5,000개를 썼어요.'); }}>강화하기</button>
        </div>
      )}
      <p className="wc-muted" role="status">{say}</p>
    </div>
  );
}
`,"./common/Hig.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import './common.css';
import './hig.css';

/*
 * WSDS 0.3.2 명세(Popover, Chart, Gauge, Share sheet, Edit menu, Menu bar, Image view, Color picker, Widget, Notification)의 공통 예제.
 * 근거: Apple HIG 해당 페이지(확인 2026-12-21). Apple 자산·글꼴·기호는 쓰지 않았다. 색은 --ws-* 의미 색만 쓴다.
 */

function useToast(): [string, (text: string) => void] {
  const [text, setText] = useState('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return [text, (t: string) => {
    setText(t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setText(''), 2200);
  }];
}

function Toast({ text }: { text: string }) {
  return <p className="hg-toast" role="status" aria-live="polite">{text}</p>;
}

/* ---------- Popover ---------- */

/** 넓은 화면 전용. 한 번에 하나, 바깥·Esc로 닫으면 값을 저장하고 기준 버튼으로 포커스를 돌린다. */
export function Popover({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState<'font' | 'filter' | null>(thumb ? 'font' : null);
  const [size, setSize] = useState('보통');
  const [furigana, setFurigana] = useState(true);
  const [only, setOnly] = useState(false);
  const refs = { font: useRef<HTMLButtonElement>(null), filter: useRef<HTMLButtonElement>(null) };
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (open && !thumb) panel.current?.querySelector<HTMLElement>('button, input')?.focus();
  }, [open, thumb]);
  const close = () => {
    const was = open;
    setOpen(null);
    if (was) refs[was].current?.focus();
  };
  useEffect(() => {
    if (!open || thumb) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !refs.font.current?.contains(t) && !refs.filter.current?.contains(t)) setOpen(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  });
  const trigger = (key: 'font' | 'filter', icon: 'text_fields' | 'filter_list', label: string) => (
    <button ref={refs[key]} className="wc-btn is-outline" aria-expanded={open === key} aria-controls={id} onClick={() => setOpen(open === key ? null : key)}>
      <Icon name={icon} size={18} />
      {label}
    </button>
  );
  return (
    <div className="wc hg-pop-sample" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="hg-toolbar">
        {trigger('font', 'text_fields', '글꼴')}
        {trigger('filter', 'filter_list', '필터')}
        <span className="wc-muted">크기 {size} · 후리가나 {furigana ? '켬' : '끔'}{only ? ' · 미암기만' : ''}</span>
      </div>
      {open && (
        <div ref={panel} id={id} className={\`hg-pop is-\${open}\`} role="dialog" aria-label={open === 'font' ? '글꼴' : '필터'}>
          <span className="hg-pop-arrow" aria-hidden="true" />
          {open === 'font' ? (
            <>
              <strong>글자 크기</strong>
              <div className="hg-seg" role="radiogroup" aria-label="글자 크기">
                {['작게', '보통', '크게'].map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
              <label className="hg-check"><input type="checkbox" checked={furigana} onChange={(e) => setFurigana(e.target.checked)} /> 후리가나 보이기</label>
            </>
          ) : (
            <label className="hg-check"><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} /> 아직 못 외운 단어만</label>
          )}
          <p className="wc-muted">바깥을 누르거나 Esc를 누르면 저장하고 닫혀요.</p>
        </div>
      )}
      <p className="wc-muted hg-note">폰(폭 600 미만)에서는 같은 내용을 아래 시트로 띄운다.</p>
    </div>
  );
}

/* ---------- Chart ---------- */

const WEEK = [
  { d: '월', v: 25 }, { d: '화', v: 40 }, { d: '수', v: 45 }, { d: '목', v: 20 }, { d: '금', v: 55 }, { d: '토', v: 60 }, { d: '일', v: 35 },
];
const GOAL = 40;

/** 요약 문장 먼저, 막대는 0부터, 목표는 점선+라벨(색만으로 구분 안 함), 화살표 키로 값 보기, 표 보기 제공. */
export function Chart({ thumb = false }: { thumb?: boolean } = {}) {
  const [kind, setKind] = useState<'bar' | 'line'>('bar');
  const [sel, setSel] = useState<number | null>(thumb ? 5 : null);
  const [table, setTable] = useState(false);
  const plot = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(560);
  useEffect(() => {
    const el = plot.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [table]);
  const H = 200, pad = 28, max = 60;
  const x = (i: number) => pad + i * ((W - pad * 2) / (WEEK.length - 1));
  const bw = Math.min(36, (W - pad * 2) / WEEK.length - 10);
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const total = WEEK.reduce((s, w) => s + w.v, 0);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') setSel((s) => Math.min(WEEK.length - 1, (s ?? -1) + 1));
    else if (e.key === 'ArrowLeft') setSel((s) => Math.max(0, (s ?? WEEK.length) - 1));
    else return;
    e.preventDefault();
  };
  return (
    <div className="wc hg-chart-sample">
      <div className="wc-card hg-chart">
        <div className="hg-chart-head">
          <div>
            <strong>이번 주 학습 시간</strong>
            <p className="wc-muted">합계 {total}분, 지난주보다 20% 늘었어요. 목표({GOAL}분)를 4일 넘겼어요.</p>
          </div>
          <div className="hg-seg is-small" role="radiogroup" aria-label="차트 종류">
            <button role="radio" aria-checked={kind === 'bar'} onClick={() => setKind('bar')}>막대</button>
            <button role="radio" aria-checked={kind === 'line'} onClick={() => setKind('line')}>선</button>
          </div>
        </div>
        {table ? (
          <table className="hg-table">
            <caption className="wc-muted">요일별 학습 시간(분)</caption>
            <thead><tr><th scope="col">요일</th><th scope="col">분</th><th scope="col">목표 달성</th></tr></thead>
            <tbody>{WEEK.map((w) => <tr key={w.d}><th scope="row">{w.d}</th><td>{w.v}</td><td>{w.v >= GOAL ? '예' : '아니요'}</td></tr>)}</tbody>
          </table>
        ) : (
          <div ref={plot} className="hg-plot" tabIndex={0} role="group" aria-label={\`이번 주 학습 시간 \${kind === 'bar' ? '막대' : '선'} 차트, 7일. 화살표 키로 요일별 값을 들어요.\`} onKeyDown={onKey}>
            <svg viewBox={\`0 0 \${W} \${H}\`} aria-hidden="true">
              {[0, 30, 60].map((t) => (
                <g key={t}>
                  <line x1={pad} x2={W - 4} y1={y(t)} y2={y(t)} className="hg-grid" />
                  <text x={pad - 6} y={y(t) + 4} className="hg-axis" textAnchor="end">{t}</text>
                </g>
              ))}
              <line x1={pad} x2={W - 4} y1={y(GOAL)} y2={y(GOAL)} className="hg-goal" />
              <text x={W - 4} y={y(GOAL) - 4} className="hg-axis" textAnchor="end">목표 {GOAL}</text>
              {kind === 'bar'
                ? WEEK.map((w, i) => (
                    <rect key={w.d} x={x(i) - bw / 2} y={y(w.v)} width={bw} height={y(0) - y(w.v)} rx="4" className={\`hg-bar\${sel === i ? ' is-sel' : ''}\`} onClick={() => setSel(i)} />
                  ))
                : (
                  <>
                    <polyline className="hg-line" points={WEEK.map((w, i) => \`\${x(i)},\${y(w.v)}\`).join(' ')} />
                    {WEEK.map((w, i) => <circle key={w.d} cx={x(i)} cy={y(w.v)} r={sel === i ? 6 : 4} className={\`hg-dot\${sel === i ? ' is-sel' : ''}\`} onClick={() => setSel(i)} />)}
                  </>
                )}
              {WEEK.map((w, i) => <text key={w.d} x={x(i)} y={H - 6} className="hg-axis" textAnchor="middle">{w.d}</text>)}
            </svg>
            {sel !== null && (
              <span className="hg-bubble" style={{ left: \`\${(x(sel) / W) * 100}%\`, top: \`\${(y(WEEK[sel].v) / H) * 100}%\` }}>
                {WEEK[sel].d}요일 {WEEK[sel].v}분
              </span>
            )}
            <span className="hg-sr" aria-live="polite">{sel !== null ? \`\${WEEK[sel].d}요일, \${WEEK[sel].v}분\${WEEK[sel].v >= GOAL ? ', 목표 달성' : ''}\` : ''}</span>
          </div>
        )}
        <button className="wc-btn is-text hg-self-start" aria-pressed={table} onClick={() => setTable(!table)}>{table ? '차트로 보기' : '표로 보기'}</button>
      </div>
    </div>
  );
}

/* ---------- Gauge ---------- */

/** 값 하나와 범위. 경고 구간은 색 + 아이콘 + 문구를 함께 바꾼다. */
export function Gauge(_: { thumb?: boolean } = {}) {
  const [v, setV] = useState(32);
  const max = 50;
  const ratio = v / max;
  const state = ratio >= 1 ? 'done' : ratio < 0.2 ? 'low' : 'normal';
  const r = 42, c = Math.PI * r * 1.5;
  return (
    <div className="wc hg-gauge-sample">
      <div className="wc-card hg-gauge-card">
        <div className={\`hg-gauge is-\${state}\`} role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={v} aria-label="오늘 학습 목표" aria-valuetext={\`\${max}분 중 \${v}분\`}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r={r} className="hg-g-track" strokeDasharray={\`\${c} 999\`} transform="rotate(135 50 50)" />
            <circle cx="50" cy="50" r={r} className="hg-g-fill" strokeDasharray={\`\${c * Math.min(1, ratio)} 999\`} transform="rotate(135 50 50)" />
          </svg>
          <div className="hg-g-label">
            <strong>{v}</strong>
            <span>/ {max}분</span>
          </div>
          <span className="hg-g-min">0</span>
          <span className="hg-g-max">{max}</span>
        </div>
        <p className="wc-muted hg-g-msg">
          {state === 'done' && <><Icon name="check" size={16} /> 오늘 목표를 채웠어요</>}
          {state === 'low' && <><Icon name="info" size={16} /> 아직 시작 전이에요</>}
          {state === 'normal' && <>목표까지 {max - v}분 남았어요</>}
        </p>
        <div className="wc-row hg-center">
          <button className="wc-btn is-outline" aria-label="5분 빼기" onClick={() => setV(Math.max(0, v - 5))}><Icon name="remove" size={18} /></button>
          <button className="wc-btn is-outline" aria-label="5분 더하기" onClick={() => setV(Math.min(60, v + 5))}><Icon name="add" size={18} /></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Share sheet ---------- */

/** 시스템 공유 창을 우선. 웹에서 navigator.share 가 없으면 링크 복사 + 앱 목록으로 대신한다. */
export function ShareSheet({ thumb = false, native = true }: { thumb?: boolean; native?: boolean } = {}) {
  const [open, setOpen] = useState(thumb);
  const [toast, show] = useToast();
  const btn = useRef<HTMLButtonElement>(null);
  const close = (msg?: string) => {
    setOpen(false);
    btn.current?.focus();
    if (msg) show(msg);
  };
  const people = ['민지', '하루', '소라', '지훈'];
  const apps: { name: string; icon: 'chat' | 'mail' | 'link' | 'download' }[] = [
    { name: '메시지', icon: 'chat' }, { name: '메일', icon: 'mail' }, { name: '메모', icon: 'download' },
  ];
  return (
    <div className={\`wc hg-share-sample\${native ? ' is-native' : ''}\`} onKeyDown={(e) => e.key === 'Escape' && open && close()}>
      <div className="hg-appbar">
        <strong>단어장 · N3 동사</strong>
        <button ref={btn} className="hg-icon-btn" aria-label="공유" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="ios_share" size={22} /></button>
      </div>
      <div className="wc-card hg-share-body">
        <p>食べる · 먹다</p>
        <p>飲む · 마시다</p>
        <p className="wc-muted">32개 단어</p>
      </div>
      {open && (
        <>
          {native && <div className="hg-scrim" onClick={() => close()} />}
          <div className={native ? 'hg-sheet' : 'hg-pop is-share'} role="dialog" aria-label="공유">
            <div className="hg-share-preview">
              <span className="hg-thumb" aria-hidden="true" />
              <div><strong>단어장 · N3 동사</strong><p className="wc-muted">32개 단어 · 링크</p></div>
              {native && <button className="hg-icon-btn" aria-label="닫기" onClick={() => close()}><Icon name="close" size={20} /></button>}
            </div>
            {native && (
              <div className="hg-share-row" aria-label="받는 사람">
                {people.map((p) => <button key={p} className="hg-share-app" onClick={() => close(\`\${p}에게 보냈어요\`)}><span className="hg-avatar" aria-hidden="true">{p[0]}</span>{p}</button>)}
              </div>
            )}
            <div className="hg-share-row" aria-label="앱">
              {apps.map((a) => <button key={a.name} className="hg-share-app" onClick={() => close(\`\${a.name}(으)로 보냈어요\`)}><span className="hg-app-icon" aria-hidden="true"><Icon name={a.icon} size={22} /></span>{a.name}</button>)}
            </div>
            <ul className="wc-card is-list hg-share-actions">
              <li><button className="wc-menu-item" onClick={() => close('링크를 복사했어요')}>링크 복사 <Icon name="content_copy" size={18} /></button></li>
              {native && <li><button className="wc-menu-item" onClick={() => close('인쇄를 열었어요')}>인쇄 <Icon name="print" size={18} /></button></li>}
            </ul>
          </div>
        </>
      )}
      <Toast text={toast} />
    </div>
  );
}

/* ---------- Edit menu ---------- */

const SENTENCE = ['桜', 'が', '咲く', '季節', 'に', '会いましょう', '。'];

/** 편집할 수 없는 예문도 선택·복사한다. 앱 명령(단어장에 추가)은 복사 옆에 짧게. */
export function EditMenu({ thumb = false, vertical = false }: { thumb?: boolean; vertical?: boolean } = {}) {
  const [sel, setSel] = useState<number | null>(thumb ? 0 : null);
  const [toast, show] = useToast();
  const word = sel === null ? '' : SENTENCE[sel];
  const run = (msg: string) => {
    setSel(null);
    show(msg);
  };
  const items: [string, string][] = [['복사', \`"\${word}"을(를) 복사했어요\`], ['찾아보기', \`"\${word}" 뜻을 열었어요\`], ['번역', '번역을 열었어요'], ['단어장에 추가', \`"\${word}"을(를) 단어장에 넣었어요\`]];
  return (
    <div className="wc hg-edit-sample" onKeyDown={(e) => e.key === 'Escape' && setSel(null)}>
      <p className="wc-muted">{vertical ? '단어에서 오른쪽 클릭하거나 선택 후 메뉴 키를 누르세요.' : '단어를 길게 눌러 선택하세요(예제는 탭).'}</p>
      <div className="wc-card hg-sentence" lang="ja">
        {SENTENCE.map((w, i) => (
          <span key={i} className="hg-word-wrap">
            {sel === i && (
              <span className={\`hg-editbar\${vertical ? ' is-vertical' : ''}\`} role="menu" aria-label="편집">
                {items.map(([label, msg]) => <button key={label} role="menuitem" onClick={() => run(msg)}>{label}</button>)}
              </span>
            )}
            <button className={\`hg-word\${sel === i ? ' is-sel' : ''}\`} aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)} onContextMenu={(e) => (e.preventDefault(), setSel(i))}>{w}</button>
          </span>
        ))}
      </div>
      <p className="wc-muted">⌘C·Ctrl+C는 메뉴 없이도 동작한다. 같은 요소에 컨텍스트 메뉴를 함께 두지 않는다.</p>
      <Toast text={toast} />
    </div>
  );
}

/* ---------- Menu bar ---------- */

type MItem = { label: string; key?: string; disabled?: boolean; sep?: boolean };

/** 표준 순서(앱·파일·편집·보기·윈도우·도움말). 항목은 숨기지 않고 흐리게. 보이기/숨기기 이름은 상태를 따른다. */
export function MenuBar({ mac = true }: { thumb?: boolean; mac?: boolean } = {}) {
  const [open, setOpen] = useState<number | null>(null);
  const [sidebar, setSidebar] = useState(true);
  const [toast, show] = useToast();
  const bar = useRef<HTMLDivElement>(null);
  const cmd = mac ? '⌘' : 'Ctrl+';
  const menus: [string, MItem[]][] = [
    ...(mac ? [['단어장', [{ label: '단어장 정보' }, { label: '설정…', key: \`\${cmd},\` }, { label: '', sep: true }, { label: '단어장 종료', key: \`\${cmd}Q\` }]] as [string, MItem[]]] : []),
    ['파일', [{ label: '새 단어장', key: \`\${cmd}N\` }, { label: '열기…', key: \`\${cmd}O\` }, { label: '내보내기…', key: \`\${cmd}E\` }, ...(mac ? [] : [{ label: '', sep: true }, { label: '설정', key: 'Ctrl+,' }, { label: '끝내기', key: 'Alt+F4' }])]],
    ['편집', [{ label: '실행 취소', key: \`\${cmd}Z\` }, { label: '다시 실행', key: mac ? '⇧⌘Z' : 'Ctrl+Y', disabled: true }, { label: '', sep: true }, { label: '복사', key: \`\${cmd}C\` }, { label: '붙여넣기', key: \`\${cmd}V\`, disabled: true }, { label: '찾기…', key: \`\${cmd}F\` }]],
    ['보기', [{ label: sidebar ? '사이드바 숨기기' : '사이드바 보기', key: mac ? '⌃⌘S' : 'Ctrl+Shift+S' }, { label: '', sep: true }, { label: '단어', key: \`\${cmd}1\` }, { label: '복습', key: \`\${cmd}2\` }, { label: '통계', key: \`\${cmd}3\` }]],
    ['윈도우', [{ label: '최소화', key: mac ? '⌘M' : undefined }, { label: '확대/축소' }]],
    ['도움말', [{ label: '단어장 도움말' }]],
  ];
  const pick = (it: MItem) => {
    setOpen(null);
    if (it.label.startsWith('사이드바')) setSidebar(!sidebar);
    else show(\`\${it.label.replace('…', '')} 실행\`);
  };
  const onKey = (e: KeyboardEvent) => {
    if (open === null) return;
    if (e.key === 'ArrowRight') setOpen((open + 1) % menus.length);
    else if (e.key === 'ArrowLeft') setOpen((open - 1 + menus.length) % menus.length);
    else if (e.key === 'Escape') setOpen(null);
    else return;
    e.preventDefault();
  };
  useEffect(() => {
    if (open !== null) bar.current?.querySelectorAll<HTMLButtonElement>('.hg-mb-top')[open]?.focus();
  }, [open]);
  return (
    <div className={\`hg-mb-sample\${mac ? ' is-mac' : ' is-win'}\`} onKeyDown={onKey}>
      <div ref={bar} className="hg-mb" role="menubar" aria-label="메뉴 막대">
        {menus.map(([title, items], i) => (
          <div key={title} className="hg-mb-menu">
            <button className={\`hg-mb-top\${i === 0 && mac ? ' is-app' : ''}\`} role="menuitem" aria-haspopup="menu" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} onMouseEnter={() => open !== null && setOpen(i)}>{title}</button>
            {open === i && (
              <ul className="ws-pop hg-mb-drop" role="menu" aria-label={title}>
                {items.map((it, j) => it.sep ? <li key={j} role="separator" className="ws-opt-sep" /> : (
                  <li key={j}><button role="menuitem" className="ws-opt" disabled={it.disabled} onClick={() => pick(it)}><span>{it.label}</span>{it.key && <kbd>{it.key}</kbd>}</button></li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="hg-mb-body" onClick={() => setOpen(null)}>
        {sidebar && <aside className="hg-mb-side"><p>단어</p><p>복습</p><p>통계</p></aside>}
        <main className="hg-mb-main"><strong>N3 동사</strong><p className="wc-muted">메뉴의 모든 명령은 화면 안 버튼으로도 할 수 있다(전체 화면에서는 막대가 숨는다).</p></main>
      </div>
      <Toast text={toast} />
    </div>
  );
}

/* ---------- Image view ---------- */

const PICS = [
  { alt: '분홍 벚꽃 가지', g: 'linear-gradient(135deg,#f7c6d9,#f39bb8 55%,#7a9ccf)' },
  { alt: '해 질 녘 신사 도리이', g: 'linear-gradient(160deg,#ffcf8a,#f2785c 60%,#5b3a6b)' },
  { alt: '눈 덮인 산과 호수', g: 'linear-gradient(180deg,#cfe6ff,#8fb8e8 50%,#3d5a80)' },
  { alt: '녹차 한 잔', g: 'radial-gradient(circle at 50% 55%,#9ccf7f 0 28%,#f3efe4 29% 40%,#c9b48f 41%)' },
];

/** 비율 고정 썸네일, 눌러서 크게 보기(확대 버튼·키보드), 사진은 RTL에서도 뒤집지 않는다. 글자 위 어둡게 층. */
export function ImageView({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState<number | null>(thumb ? 0 : null);
  const [zoom, setZoom] = useState(1);
  const last = useRef<HTMLButtonElement | null>(null);
  const dlg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open !== null && !thumb) dlg.current?.querySelector<HTMLElement>('button')?.focus();
  }, [open, thumb]);
  const close = () => {
    setOpen(null);
    setZoom(1);
    last.current?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (open === null) return;
    if (e.key === 'Escape') close();
    else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.5));
    else if (e.key === '-') setZoom((z) => Math.max(1, z - 0.5));
    else if (e.key === 'ArrowRight') setOpen((open + 1) % PICS.length);
    else if (e.key === 'ArrowLeft') setOpen((open - 1 + PICS.length) % PICS.length);
  };
  return (
    <div className="wc hg-img-sample" onKeyDown={onKey}>
      <div className="hg-hero" style={{ background: PICS[1].g }} role="img" aria-label={PICS[1].alt}>
        <span className="hg-hero-dim" aria-hidden="true" />
        <strong>오늘의 풍경 단어</strong>
        <span>鳥居 · 도리이</span>
      </div>
      <div className="hg-grid-img">
        {PICS.map((p, i) => (
          <button key={p.alt} className="hg-img" style={{ background: p.g }} aria-label={\`\${p.alt}, 크게 보기\`} onClick={(e) => ((last.current = e.currentTarget), setOpen(i))} />
        ))}
      </div>
      {open !== null && (
        <div ref={dlg} className="hg-viewer" role="dialog" aria-modal="true" aria-label={PICS[open].alt}>
          <div className="hg-viewer-bar">
            <button className="hg-icon-btn" aria-label="닫기" onClick={close}><Icon name="close" size={22} /></button>
            <span>{open + 1} / {PICS.length}</span>
            <span className="hg-row-gap">
              <button className="hg-icon-btn" aria-label="축소" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><Icon name="remove" size={22} /></button>
              <button className="hg-icon-btn" aria-label="확대" disabled={zoom >= 3} onClick={() => setZoom(zoom + 0.5)}><Icon name="add" size={22} /></button>
            </span>
          </div>
          <div className="hg-viewer-stage"><div className="hg-viewer-img" style={{ background: PICS[open].g, transform: \`scale(\${zoom})\` }} role="img" aria-label={PICS[open].alt} /></div>
          <p className="hg-viewer-cap">{PICS[open].alt} · {Math.round(zoom * 100)}%</p>
        </div>
      )}
    </div>
  );
}

/* ---------- Color picker ---------- */

const SWATCHES = [
  ['하늘', '#3b82c4'], ['바다', '#1f6f8b'], ['숲', '#2f855a'], ['새싹', '#68a357'], ['해바라기', '#c99a06'], ['귤', '#d9731c'],
  ['노을', '#c4513b'], ['장미', '#c43b6b'], ['포도', '#7b4bb3'], ['라벤더', '#8a7ccf'], ['먹', '#3d4451'], ['모래', '#8c7a5b'],
] as const;

/** 견본 묶음은 radio 처럼. 선택은 고리 + 체크(색만으로 구분 안 함), 이름 라벨, 화살표 이동. */
export function ColorPicker(_: { thumb?: boolean } = {}) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const next = (i + n + SWATCHES.length) % SWATCHES.length;
    setI(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="wc hg-color-sample">
      <div className="wc-card hg-color-card">
        <strong id="hg-color-l">강조 색</strong>
        <div className="hg-swatches" role="radiogroup" aria-labelledby="hg-color-l" onKeyDown={onKey}>
          {SWATCHES.map(([name, hex], k) => (
            <button key={name} ref={(el) => {
              refs.current[k] = el;
            }} role="radio" aria-checked={i === k} aria-label={name} tabIndex={i === k ? 0 : -1} className="hg-swatch" style={{ background: hex }} onClick={() => setI(k)}>
              {i === k && <Icon name="check" size={20} />}
            </button>
          ))}
        </div>
        <p className="wc-muted">선택: {SWATCHES[i][0]}</p>
        <div className="hg-color-preview" style={{ ['--hg-accent' as string]: SWATCHES[i][1] }}>
          <button className="hg-accent-btn">복습 시작</button>
          <span className="hg-accent-chip">N3</span>
        </div>
        <p className="wc-muted">강조 색은 라이트 표준 표시 방식에서만 바꿀 수 있다(설정 템플릿).</p>
      </div>
    </div>
  );
}

/* ---------- Widget ---------- */

/** 생각 하나(오늘 학습). 크기마다 정보량만 다르게. 렌더링 모드: 컬러 / 강조(틴트) / 잠금 화면(흑백). */
export function Widget({ thumb = false }: { thumb?: boolean } = {}) {
  const [mode, setMode] = useState<'full' | 'accented' | 'vibrant'>('full');
  const [done, setDone] = useState(false);
  const min = done ? 50 : 32;
  const pct = Math.round((min / 50) * 100);
  return (
    <div className={\`hg-widget-sample is-\${mode}\`}>
      {!thumb && (
        <div className="hg-seg is-small hg-mode" role="radiogroup" aria-label="렌더링 모드">
          {([['full', '컬러'], ['accented', '강조'], ['vibrant', '잠금 화면']] as const).map(([k, l]) => (
            <button key={k} role="radio" aria-checked={mode === k} onClick={() => setMode(k)}>{l}</button>
          ))}
        </div>
      )}
      {mode === 'vibrant' ? (
        <div className="hg-lock">
          <p className="hg-lock-time">9:41</p>
          <div className="hg-lock-row">
            <div className="hg-acc-circle" role="img" aria-label={\`오늘 학습 \${min}분, 목표 50분\`}>
              <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" className="hg-acc-track" /><circle cx="18" cy="18" r="15" className="hg-acc-fill" strokeDasharray={\`\${(pct / 100) * 94} 94\`} transform="rotate(-90 18 18)" /></svg>
              <span>{min}</span>
            </div>
            <div className="hg-acc-rect" role="img" aria-label="연속 12일, 다음 복습 단어 8개">
              <span><Icon name="local_fire_department" size={14} /> 12일 연속</span>
              <span>복습 8개 남음</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="hg-home">
          <div className="hg-w is-small" role="group" aria-label={\`오늘 학습 \${min}분, 목표 50분\`}>
            <span className="hg-w-app"><Icon name="school" size={14} /> 오늘</span>
            <strong className="hg-w-big">{min}<small>분</small></strong>
            <span className="hg-w-bar"><span style={{ width: \`\${pct}%\` }} /></span>
            <span className="hg-w-sub">목표 50분</span>
          </div>
          <div className="hg-w is-medium" role="group" aria-label="오늘 학습 위젯">
            <div className="hg-w-col">
              <span className="hg-w-app"><Icon name="school" size={14} /> 오늘 학습</span>
              <strong className="hg-w-big">{min}<small>/50분</small></strong>
              <span className="hg-w-sub"><Icon name="local_fire_department" size={14} /> 12일 연속</span>
            </div>
            <div className="hg-w-col">
              <span className="hg-w-sub">다음 복습</span>
              <span className="hg-w-word" lang="ja">桜 · 咲く · 季節</span>
              <button className="hg-w-btn" onClick={() => setDone(!done)} aria-pressed={done}>{done ? '완료함' : '복습 완료'}</button>
            </div>
          </div>
          <div className="hg-icons" aria-hidden="true">{Array.from({ length: 8 }, (_, k) => <span key={k} />)}</div>
        </div>
      )}
    </div>
  );
}

/* ---------- Notification ---------- */

/** 긴급도 정직하게, 앱 이름을 본문에 넣지 않음, 미리보기 끔이면 일반 문구, 동작은 앱을 열지 않고 처리. 홍보는 동의한 경우만. */
export function Notification({ thumb = false, desktop = false }: { thumb?: boolean; desktop?: boolean } = {}) {
  const [expanded, setExpanded] = useState(thumb);
  const [preview, setPreview] = useState(true);
  const [state, setState] = useState<'new' | 'done' | 'snoozed'>('new');
  const [kinds, setKinds] = useState({ review: true, social: true, promo: false });
  return (
    <div className={\`hg-noti-sample\${desktop ? ' is-desktop' : ''}\`}>
      <div className="hg-lockscreen">
        {!desktop && <p className="hg-lock-time">9:41</p>}
        {state === 'new' && kinds.review ? (
          <div className={\`hg-noti\${expanded ? ' is-expanded' : ''}\`}>
            <button className="hg-noti-main" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              <span className="hg-noti-icon" aria-hidden="true"><Icon name="school" size={18} /></span>
              <span className="hg-noti-text">
                <span className="hg-noti-head"><strong>{preview ? '복습할 단어 12개' : '새 알림'}</strong><time>지금</time></span>
                {preview && <span>어제 외운 동사를 잊기 전에 5분만 볼까요?</span>}
              </span>
            </button>
            {expanded && (
              <div className="hg-noti-actions">
                <button onClick={() => setState('done')}><Icon name="check" size={18} /> 지금 복습 완료로 표시</button>
                <button onClick={() => setState('snoozed')}><Icon name="alarm" size={18} /> 1시간 뒤 다시 알림</button>
              </div>
            )}
          </div>
        ) : (
          <p className="hg-noti-empty" role="status">{state === 'done' ? '복습 완료로 표시했어요.' : state === 'snoozed' ? '1시간 뒤에 다시 알려드릴게요.' : '알림 없음'}</p>
        )}
        <p className="hg-lock-hint">{expanded ? '' : desktop ? '알림을 누르면 동작이 보여요.' : '알림을 눌러(길게 누르기) 동작을 보세요.'}</p>
      </div>
      {!thumb && (
        <div className="wc hg-noti-settings">
          <strong>알림 설정(앱 안)</strong>
          <ul className="wc-card is-list">
            {([['review', '복습 알림', '정해진 시간에 한 번'], ['social', '친구 소식', '응원·도전 신청'], ['promo', '이벤트·혜택', '동의한 경우만, 기본 꺼짐']] as const).map(([k, t, d]) => (
              <li key={k} className="hg-set-row">
                <span><span>{t}</span><small className="wc-muted">{d}</small></span>
                <button role="switch" className="wc-switch" aria-label={t} aria-checked={kinds[k]} onClick={() => setKinds({ ...kinds, [k]: !kinds[k] })}><span aria-hidden="true" /></button>
              </li>
            ))}
            <li className="hg-set-row">
              <span><span>미리보기 보이기</span><small className="wc-muted">끄면 "새 알림"만 보여요</small></span>
              <button role="switch" className="wc-switch" aria-label="미리보기 보이기" aria-checked={preview} onClick={() => setPreview(!preview)}><span aria-hidden="true" /></button>
            </li>
          </ul>
          <button className="wc-btn is-text hg-self-start" onClick={() => (setState('new'), setExpanded(false))}>알림 다시 받기</button>
        </div>
      )}
    </div>
  );
}

/* ---------- Panel (macOS) ---------- */

/** 창 위에 뜨는 보조 도구. 선택이 바뀌면 바로 반영(적용 버튼 없음), 최소화 버튼 없음, 보기 메뉴로 보이기/숨기기. HUD는 작고 어둡게. */
export function Panel({ thumb = false }: { thumb?: boolean } = {}) {
  const [shown, setShown] = useState(true);
  const [hud, setHud] = useState(false);
  const [sel, setSel] = useState(0);
  const [size, setSize] = useState([28, 20, 24]);
  const cards = ['桜', '咲く', '季節'];
  return (
    <div className="hg-panel-sample">
      <div className="wc hg-panel-main">
        <div className="hg-panel-tools">
          <button className="wc-btn is-outline" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? '속성 숨기기' : '속성 보기'} <kbd>⌥⌘I</kbd></button>
          {!thumb && <label className="hg-check"><input type="checkbox" checked={hud} onChange={(e) => setHud(e.target.checked)} /> HUD 스타일</label>}
        </div>
        <div className="hg-panel-cards" role="listbox" aria-label="카드">
          {cards.map((c, i) => (
            <button key={c} role="option" aria-selected={sel === i} className="hg-panel-card" lang="ja" style={{ fontSize: size[i] }} onClick={() => setSel(i)}>{c}</button>
          ))}
        </div>
      </div>
      {shown && (
        <section className={\`hg-panel\${hud ? ' is-hud' : ''}\`} role="dialog" aria-label="속성">
          <header>
            <button className="hg-panel-close" aria-label="속성 닫기" onClick={() => setShown(false)} />
            <span>속성</span>
          </header>
          <div className="hg-panel-body">
            <p>{cards[sel]} 선택됨</p>
            <label>
              글자 크기 {size[sel]}
              <input type="range" min={14} max={40} value={size[sel]} onChange={(e) => setSize(size.map((v, i) => (i === sel ? Number(e.target.value) : v)))} />
            </label>
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------- Search scope ---------- */

const DICT = [
  { w: '桜', r: 'さくら', m: '벚꽃', k: '단어', lv: 'N3' },
  { w: '咲く', r: 'さく', m: '(꽃이) 피다', k: '단어', lv: 'N3' },
  { w: '桜が咲く季節', r: 'さくらがさくきせつ', m: '벚꽃이 피는 계절', k: '예문', lv: 'N3' },
  { w: '季', r: 'き', m: '계절 계', k: '한자', lv: 'N2' },
  { w: '節', r: 'せつ', m: '마디 절', k: '한자', lv: 'N3' },
  { w: '季節', r: 'きせつ', m: '계절', k: '단어', lv: 'N3' },
];
const SCOPES = ['전체', '단어', '예문', '한자'] as const;

/** 범위를 늘 보이고(기본 전체), 자주 쓰는 조건은 칸 안 토큰, 입력 전엔 최근 검색(지우기 가능), 결과 없음은 다음 행동. */
export function SearchScope({ thumb = false }: { thumb?: boolean } = {}) {
  const [q, setQ] = useState(thumb ? 'さ' : '');
  const [scope, setScope] = useState<(typeof SCOPES)[number]>('전체');
  const [token, setToken] = useState<string | null>(null);
  const [recent, setRecent] = useState(['季節', '咲く']);
  const [focus, setFocus] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const term = q.trim();
  const res = DICT.filter((d) => (scope === '전체' || d.k === scope) && (!token || d.lv === token) && (!term || d.w.includes(term) || d.r.includes(term) || d.m.includes(term)));
  const bold = (t: string) => {
    if (!term) return t;
    const i = t.indexOf(term);
    return i < 0 ? t : <>{t.slice(0, i)}<b>{term}</b>{t.slice(i + term.length)}</>;
  };
  return (
    <div className="wc hg-search-sample">
      <div className="hg-search-box">
        <Icon name="search" size={20} />
        {token && <button className="hg-token" aria-label={\`\${token} 조건 지우기\`} onClick={() => setToken(null)}>{token} <Icon name="close" size={14} /></button>}
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)} placeholder="단어·뜻·한자 검색" aria-label="검색" lang="ja" />
        {q && <button className="hg-icon-btn is-small" aria-label="검색어 지우기" onClick={() => (setQ(''), input.current?.focus())}><Icon name="close" size={18} /></button>}
      </div>
      <div className="hg-seg is-small hg-scope" role="radiogroup" aria-label="검색 범위">
        {SCOPES.map((s) => <button key={s} role="radio" aria-checked={scope === s} onClick={() => setScope(s)}>{s}</button>)}
      </div>
      {focus && !term ? (
        <div className="wc-card hg-recent">
          <div className="hg-recent-head"><small className="wc-muted">최근 검색 (이 기기에만 저장)</small>{recent.length > 0 && <button className="wc-btn is-text" onMouseDown={(e) => e.preventDefault()} onClick={() => setRecent([])}>모두 지우기</button>}</div>
          {recent.length ? recent.map((r) => <button key={r} className="hg-recent-item" lang="ja" onMouseDown={(e) => e.preventDefault()} onClick={() => setQ(r)}><Icon name="history" size={18} />{r}</button>) : <p className="wc-muted">최근 검색이 없어요.</p>}
          <small className="wc-muted">조건 추가</small>
          <div className="hg-row-gap">{['N3', 'N2'].map((t) => <button key={t} className="hg-token is-add" onMouseDown={(e) => e.preventDefault()} onClick={() => setToken(t)}>+ {t}</button>)}</div>
        </div>
      ) : (
        <>
          <p className="wc-muted" role="status">{scope === '전체' ? '전체' : scope}{token ? \` · \${token}\` : ''}에서 {res.length}개</p>
          {res.length ? (
            <ul className="wc-card is-list hg-results">
              {res.map((d) => <li key={d.w}><span lang="ja"><strong>{bold(d.w)}</strong> <small>{bold(d.r)}</small></span><span className="wc-muted">{bold(d.m)} · {d.k}</span></li>)}
            </ul>
          ) : (
            <div className="wc-card hg-noresult">
              <p>“{term}”을(를) {scope}{token ? \`·\${token}\` : ''}에서 찾지 못했어요.</p>
              <p className="wc-muted">철자를 확인하거나 범위를 넓혀 보세요.</p>
              {(scope !== '전체' || token) && <button className="wc-btn is-tonal" onClick={() => (setScope('전체'), setToken(null))}>전체에서 찾기</button>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
`,"./common/Hig2.tsx":`import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './hig2.css';

/*
 * WSDS 0.3.5 명세(Collection, Split view, Token field, Page control)의 공통 예제.
 * 근거: Apple HIG 해당 페이지(확인 2026-12-21). Apple 자산·글꼴·기호는 쓰지 않았다. 색은 --ws-* 의미 색만 쓴다.
 */

const DECKS: { id: string; title: string; count: number; icon: IconName }[] = [
  { id: 'n5', title: 'N5 기초 한자', count: 80, icon: 'school' },
  { id: 'n4', title: 'N4 동사', count: 120, icon: 'translate' },
  { id: 'season', title: '계절 단어', count: 36, icon: 'eco' },
  { id: 'food', title: '음식', count: 54, icon: 'restaurant' },
  { id: 'travel', title: '여행 회화', count: 42, icon: 'flight' },
  { id: 'num', title: '숫자·세기', count: 28, icon: 'tag' },
];

/** Collection: 격자/줄 전환, 선택 모드(여러 개), 화살표 키 이동, 위/아래 이동 메뉴(끌기 대체). */
export function Collection({ thumb = false, desktop = false }: { thumb?: boolean; desktop?: boolean } = {}) {
  const [items, setItems] = useState(DECKS);
  const [layout, setLayout] = useState<'grid' | 'row'>('grid');
  const [selecting, setSelecting] = useState(thumb);
  const [sel, setSel] = useState<string[]>(thumb ? ['season'] : []);
  const [moved, setMoved] = useState('');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const move = (dir: -1 | 1) => {
    if (sel.length !== 1) return;
    const i = items.findIndex((d) => d.id === sel[0]);
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    setMoved(\`\${next[j].title}을(를) \${j + 1}번째로 옮겼어요.\`);
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const cols = layout === 'row' ? 1 : 3;
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: layout === 'row' ? 1 : cols, ArrowUp: layout === 'row' ? -1 : -cols }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const n = Math.max(0, Math.min(items.length - 1, i + step));
    refs.current[n]?.focus();
  };
  return (
    <div className="wc h2-coll">
      <div className="h2-bar">
        <div className="hg-seg is-small" role="radiogroup" aria-label="보기">
          <button role="radio" aria-checked={layout === 'grid'} onClick={() => setLayout('grid')}><Icon name="grid_view" size={18} /> 격자</button>
          <button role="radio" aria-checked={layout === 'row'} onClick={() => setLayout('row')}><Icon name="view_column" size={18} /> 줄</button>
        </div>
        <button className="wc-btn is-text" onClick={() => { setSelecting(!selecting); setSel([]); }}>{selecting ? '완료' : '선택'}</button>
      </div>
      {selecting && (
        <div className="h2-selbar" role="toolbar" aria-label="선택 항목 동작">
          <span>{sel.length}개 선택{desktop ? ' (⌘/Ctrl·Shift 클릭)' : ''}</span>
          <button className="wc-btn is-text" disabled={sel.length !== 1} onClick={() => move(-1)}>앞으로 이동</button>
          <button className="wc-btn is-text" disabled={sel.length !== 1} onClick={() => move(1)}>뒤로 이동</button>
        </div>
      )}
      <div className={\`h2-cells is-\${layout}\`} role="grid" aria-label="단어장" aria-multiselectable={selecting || undefined}>
        {items.map((d, i) => {
          const on = sel.includes(d.id);
          return (
            <button key={d.id} ref={(el) => { refs.current[i] = el; }} role="gridcell" aria-selected={selecting ? on : undefined}
              className={\`h2-cell\${on ? ' is-selected' : ''}\`} onKeyDown={(e) => onKey(e, i)}
              onClick={(e) => (selecting || (desktop && (e.metaKey || e.ctrlKey)) ? (setSelecting(true), toggle(d.id)) : setMoved(\`\${d.title} 열기\`))}>
              <span className="h2-thumb" aria-hidden="true"><Icon name={d.icon} size={32} /></span>
              <strong>{d.title}</strong>
              <small className="wc-muted">{d.count}장</small>
              {selecting && <span className="h2-check" aria-hidden="true">{on && <Icon name="check" size={16} />}</span>}
            </button>
          );
        })}
      </div>
      <p className="wc-muted h2-status" role="status">{moved}</p>
    </div>
  );
}

const MAIL = [
  { id: 1, from: '스터디 모임', title: '이번 주 N3 범위', body: '이번 주는 동사 て형과 계절 단어 36개를 함께 복습해요.' },
  { id: 2, from: '하루 한 자', title: '오늘의 한자: 咲', body: '咲く(さく) 꽃이 피다. 예문: 桜が咲いた。' },
  { id: 3, from: '알림', title: '복습 7일 연속!', body: '꾸준히 하고 있어요. 내일도 5분만 해 볼까요?' },
];

/** Split view: 세 칸(사이드바·목록·상세), 사이드바 숨김, 구분선 키보드 크기 조절, 좁은 폭 쌓기. */
export function SplitView({ thumb = false, platform = 'web' }: { thumb?: boolean; platform?: 'web' | 'windows' | 'macos' } = {}) {
  const [side, setSide] = useState(true);
  const [folder, setFolder] = useState('받은 편지함');
  const [cur, setCur] = useState<number | null>(thumb ? 2 : 1);
  const [w, setW] = useState(38);
  const [narrow, setNarrow] = useState(false);
  const onSep = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') setW((v) => Math.max(28, v - 4));
    else if (e.key === 'ArrowRight') setW((v) => Math.min(55, v + 4));
    else return;
    e.preventDefault();
  };
  const m = MAIL.find((x) => x.id === cur);
  const list = (
    <nav className="h2-pane h2-list" aria-label={\`\${folder} 목록\`}>
      {MAIL.map((x) => (
        <button key={x.id} className={\`h2-row\${cur === x.id ? ' is-selected' : ''}\`} aria-current={cur === x.id || undefined} onClick={() => setCur(x.id)}>
          <strong>{x.from}</strong><span>{x.title}</span>
        </button>
      ))}
    </nav>
  );
  const detail = (
    <main className="h2-pane h2-detail">
      {narrow && <button className="wc-btn is-text" onClick={() => setCur(null)}><Icon name="arrow_back" size={18} /> {folder}</button>}
      {m ? <><h3>{m.title}</h3><small className="wc-muted">{m.from}</small><p lang="ko">{m.body}</p></> : <p className="wc-muted">항목을 선택하세요.</p>}
    </main>
  );
  return (
    <div className={\`wc h2-split is-\${platform}\`}>
      <div className="h2-bar">
        <button className="hg-icon-btn" aria-label={side ? '사이드바 숨기기' : '사이드바 보기'} aria-pressed={side} onClick={() => setSide(!side)}><Icon name="side_navigation" size={20} /></button>
        <strong className="h2-title">메일</strong>
        <label className="h2-check-label"><input type="checkbox" checked={narrow} onChange={(e) => setNarrow(e.target.checked)} /> 좁은 폭</label>
      </div>
      {narrow ? (
        <div className="h2-panes is-stacked">{cur === null ? list : detail}</div>
      ) : (
        <div className="h2-panes">
          {side && (
            <nav className="h2-pane h2-side" aria-label="폴더">
              {['받은 편지함', '별표', '보관함'].map((f) => (
                <button key={f} className={\`h2-row\${folder === f ? ' is-selected' : ''}\`} aria-current={folder === f || undefined} onClick={() => setFolder(f)}>
                  <Icon name={f === '별표' ? 'star' : f === '보관함' ? 'archive' : 'inbox'} size={18} /> {f}
                </button>
              ))}
            </nav>
          )}
          <div style={{ flexBasis: \`\${w}%\` }} className="h2-listwrap">{list}</div>
          <div className="h2-sep" role="separator" aria-orientation="vertical" aria-label="목록 폭" aria-valuenow={w} aria-valuemin={28} aria-valuemax={55} tabIndex={0} onKeyDown={onSep} />
          {detail}
        </div>
      )}
    </div>
  );
}

const PEOPLE = ['민지', '서준', '하린', '도윤', '유나'];

/** Token field: Return·쉼표로 토큰, 붙여넣기 분리, Backspace 두 번 삭제, IME 조합 보호, 형식 오류 표시. */
export function TokenField({ thumb = false }: { thumb?: boolean } = {}) {
  const [tokens, setTokens] = useState<string[]>(thumb ? ['민지', '서준'] : ['민지']);
  const [text, setText] = useState('');
  const [armed, setArmed] = useState(false);
  const [live, setLive] = useState('');
  const composing = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const add = (raw: string[]) => {
    const vals = raw.map((v) => v.trim()).filter((v) => v && !tokens.includes(v));
    if (!vals.length) return;
    setTokens((t) => [...t, ...vals]);
    setLive(\`\${vals.join(', ')} 추가, 모두 \${tokens.length + vals.length}명\`);
    setText('');
  };
  const remove = (v: string) => {
    setTokens((t) => t.filter((x) => x !== v));
    setLive(\`\${v} 지움\`);
    input.current?.focus();
  };
  const valid = (v: string) => PEOPLE.includes(v) || /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(v);
  const sugg = text.trim() ? PEOPLE.filter((p) => p.includes(text.trim()) && !tokens.includes(p)) : [];
  return (
    <div className="wc h2-token">
      <label className="h2-label" htmlFor="h2-token-input">함께 공부할 사람</label>
      <div className="ws-pop-anchor">
      <div className="h2-tokbox" onClick={() => input.current?.focus()}>
        <ul className="h2-toks" aria-label={\`추가한 사람 \${tokens.length}명\`}>
          {tokens.map((t, i) => (
            <li key={t} className={\`h2-tok\${valid(t) ? '' : ' is-invalid'}\${armed && i === tokens.length - 1 ? ' is-selected' : ''}\`}>
              {!valid(t) && <Icon name="error" size={14} />}{t}
              <button aria-label={\`\${t} 지우기\`} onClick={(e) => (e.stopPropagation(), remove(t))}><Icon name="close" size={14} /></button>
            </li>
          ))}
        </ul>
        <input id="h2-token-input" ref={input} value={text} placeholder={tokens.length ? '' : '이름 또는 이메일'}
          onCompositionStart={() => { composing.current = true; }} onCompositionEnd={() => { composing.current = false; }}
          onChange={(e) => { setText(e.target.value); setArmed(false); }}
          onPaste={(e) => { const v = e.clipboardData.getData('text'); if (/[,\\n]/.test(v)) { e.preventDefault(); add(v.split(/[,\\n]/)); } }}
          onKeyDown={(e) => {
            if (composing.current || e.nativeEvent.isComposing) return;
            if ((e.key === 'Enter' || e.key === ',') && text.trim()) { e.preventDefault(); add([text]); }
            else if (e.key === 'Backspace' && !text && tokens.length) {
              e.preventDefault();
              if (armed) { remove(tokens[tokens.length - 1]); setArmed(false); } else setArmed(true);
            }
          }} />
      </div>
      {sugg.length > 0 && (
        <ul className="ws-pop" role="listbox" aria-label="제안">
          {sugg.map((s) => <li key={s} role="option" aria-selected={false}><button className="ws-opt" onClick={() => add([s])}><Icon name="person" size={18} /> {s}</button></li>)}
        </ul>
      )}
      </div>
      <small className="wc-muted">Return·쉼표로 추가, 여러 명은 쉼표로 붙여 넣기. 빈 칸에서 Backspace 두 번이면 마지막 사람을 지워요.</small>
      <p className="h2-sr" role="status" aria-live="polite">{live}</p>
    </div>
  );
}

const PAGES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'style', title: '카드로 외워요', body: '하루 5분, 카드를 넘기며 단어를 익혀요.' },
  { icon: 'notifications', title: '복습 시간을 알려요', body: '잊어버릴 즈음 알려 드려요. 설정에서 끌 수 있어요.' },
  { icon: 'bar_chart', title: '얼마나 늘었는지 봐요', body: '주간 학습 시간과 외운 단어 수를 보여 드려요.' },
  { icon: 'check_circle', title: '준비 끝', body: '첫 단어장을 골라 시작해요.' },
];

/** Page control: 점 표시(현재만 강조), 점 누르면 한 쪽 이동, 화살표 키·조절 요소, 많으면 숫자로. */
export function PageControl({ thumb = false, many = false }: { thumb?: boolean; many?: boolean } = {}) {
  const total = many ? 24 : PAGES.length;
  const [i, setI] = useState(thumb ? 1 : 0);
  const go = (n: number) => setI(Math.max(0, Math.min(total - 1, n)));
  const p = PAGES[i % PAGES.length];
  return (
    <div className="wc h2-pc">
      <div className="h2-page" aria-live="polite">
        <Icon name={p.icon} size={40} />
        <h3>{many ? \`사진 \${i + 1}\` : p.title}</h3>
        {!many && <p className="wc-muted">{p.body}</p>}
      </div>
      {many ? (
        <div className="h2-dots is-count" role="slider" tabIndex={0} aria-label="쪽" aria-valuemin={1} aria-valuemax={total} aria-valuenow={i + 1} aria-valuetext={\`\${i + 1}쪽, 전체 \${total}쪽\`}
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); go(i - 1); } }}>
          <button aria-label="이전 쪽" onClick={() => go(i - 1)} tabIndex={-1}><Icon name="chevron_left" size={18} /></button>
          <span>{i + 1} / {total}</span>
          <button aria-label="다음 쪽" onClick={() => go(i + 1)} tabIndex={-1}><Icon name="chevron_right" size={18} /></button>
        </div>
      ) : (
        <div className="h2-dots" role="slider" tabIndex={0} aria-label="쪽" aria-valuemin={1} aria-valuemax={total} aria-valuenow={i + 1} aria-valuetext={\`\${i + 1}쪽, 전체 \${total}쪽\`}
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); go(i - 1); } }}>
          {Array.from({ length: total }, (_, n) => (
            <span key={n} className={\`h2-dot\${n === i ? ' is-current' : ''}\`} onClick={() => go(n > i ? i + 1 : n < i ? i - 1 : i)} aria-hidden="true" />
          ))}
        </div>
      )}
      <div className="h2-pc-actions">
        <button className="wc-btn is-text" disabled={i === 0} onClick={() => go(i - 1)}>이전</button>
        <button className="wc-btn is-filled" onClick={() => go(i + 1)} disabled={i === total - 1}>{i === total - 1 ? '시작하기' : '다음'}</button>
      </div>
    </div>
  );
}
`,"./common/Learn.tsx":`import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './learn.css';

/*
 * WSDS 1.3.0 명세 가운데 학습 문제 5종과 게임 성장 5종의 공통 예제.
 * 문제·이름·수치는 만든 예시다. 획 자료는 이 예제를 위해 직접 그린 선이다.
 */
type P = { thumb?: boolean };

const OPTIONS = ['가다', '가고', '가서', '갔다'];
const ANSWER = 2;

/** 고르고 확인해야 채점한다. 결과는 글자로 함께 쓰고 초점을 풀이로 옮긴다. */
export function QuizQuestion({ thumb = false }: P = {}) {
  const [on, setOn] = useState<number | null>(thumb ? 1 : null);
  const [done, setDone] = useState(thumb);
  const [hint, setHint] = useState('');
  const why = useRef<HTMLDivElement>(null);
  const check = () => {
    if (on === null) return setHint('답을 먼저 골라 주세요.');
    setDone(true);
    setHint('');
    requestAnimationFrame(() => why.current?.focus());
  };
  return (
    <div className="wc ln" onKeyDown={(e) => { const i = Number(e.key) - 1; if (!done && OPTIONS[i]) { setOn(i); setHint(''); } }}>
      <p className="wc-muted">문제 3 / 20</p>
      <fieldset className="ln-quiz">
        <legend>빈칸에 알맞은 말을 고르세요.<br /><q>도서관에 ( ) 책을 읽었다.</q></legend>
        {OPTIONS.map((x, i) => {
          const mark = !done ? '' : i === ANSWER ? '정답' : i === on ? '내가 고른 답' : '';
          return (
            <label key={x} data-on={on === i || undefined} data-mark={mark || undefined}>
              <input type="radio" name={thumb ? 'quiz-thumb' : 'quiz'} checked={on === i} disabled={done} onChange={() => { setOn(i); setHint(''); }} />
              <span>{i + 1}. {x}</span>{mark && <em><Icon name={i === ANSWER ? 'check' : 'close'} size={18} />{mark}</em>}
            </label>
          );
        })}
      </fieldset>
      {done && !thumb && <div className="ln-why" ref={why} tabIndex={-1}><b>{on === ANSWER ? '맞았어요' : '틀렸어요'}</b><p>‘-아서/어서’는 앞의 일을 한 다음 그곳에서 뒤의 일을 할 때 써요.</p></div>}
      {!thumb && <button className="wc-btn is-filled" onClick={done ? () => { setDone(false); setOn(null); } : check}>{done ? '다시 풀기' : '확인'}</button>}
      <span className="wc-error" role="status">{hint}</span>
    </div>
  );
}

const PARTS = ['나는 매일 아침 ', ' 커피를 ', '.'];
const KEYS = ['따뜻한', '마신다'];
const BANK = ['마신다', '따뜻한', '먹는다', '가까운'];

/** 낱말을 누르면 지금 빈칸에 들어가고, 채운 빈칸을 누르면 돌아온다. */
export function Cloze({ thumb = false }: P = {}) {
  const [fill, setFill] = useState<(string | null)[]>(thumb ? ['따뜻한', null] : [null, null]);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const at = fill.indexOf(null);
  const put = (w: string) => { setFill(fill.map((x, i) => (i === at ? w : x))); setSay(\`빈칸 \${at + 1}에 \${w}\`); };
  const right = fill.filter((x, i) => x === KEYS[i]).length;
  return (
    <div className="wc ln">
      <p className="wc-muted">낱말을 골라 빈칸을 채우세요.</p>
      <p className="ln-cloze">
        {PARTS.map((t, i) => (
          <span key={i}>{t}{i < 2 && (
            <button data-at={at === i || undefined} data-ok={done ? fill[i] === KEYS[i] : undefined} disabled={done}
              aria-label={\`빈칸 \${i + 1}, \${fill[i] ?? '비어 있음'}\${done ? (fill[i] === KEYS[i] ? ', 맞음' : \`, 틀림, 정답 \${KEYS[i]}\`) : ''}\`}
              onClick={() => { if (fill[i]) { setFill(fill.map((x, j) => (j === i ? null : x))); setSay(\`빈칸 \${i + 1}을 비웠어요.\`); } }}>
              {fill[i] ?? i + 1}{done && (fill[i] === KEYS[i] ? ' ✓' : \` ✕ → \${KEYS[i]}\`)}
            </button>
          )}</span>
        ))}
      </p>
      <div className="wc-row" role="group" aria-label="낱말">{BANK.map((w) => <button key={w} className="wc-btn is-outline" disabled={done || at < 0 || fill.includes(w)} onClick={() => put(w)}>{w}</button>)}</div>
      {!thumb && <button className="wc-btn is-filled" onClick={() => {
        if (done) { setFill([null, null]); setDone(false); setSay(''); }
        else if (at >= 0) setSay(\`빈칸 \${at + 1}이 남았어요.\`);
        else { setDone(true); setSay(\`2개 가운데 \${right}개 맞았어요.\`); }
      }}>{done ? '다시 풀기' : '확인'}</button>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const LEFT = ['도서관', '시장', '병원'];
const RIGHT: [string, number][] = [['약을 받는 곳', 2], ['책을 빌리는 곳', 0], ['물건을 사는 곳', 1]];

/** 양쪽에서 하나씩 누른다. 맞은 짝에는 같은 번호를 붙인다. */
export function MatchPairs({ thumb = false }: P = {}) {
  const [l, setL] = useState<number | null>(null);
  const [r, setR] = useState<number | null>(null);
  const [ok, setOk] = useState<number[]>(thumb ? [0] : []);
  const [say, setSay] = useState('');
  const pick = (a: number | null, b: number | null) => {
    if (a === null || b === null) { setL(a); setR(b); return; }
    const hit = RIGHT[b][1] === a;
    if (hit) setOk([...ok, a]);
    setSay(hit ? (ok.length === 2 ? '모두 맞췄어요!' : \`맞았어요. \${2 - ok.length}쌍 남았어요.\`) : \`\${LEFT[a]}의 짝이 아니에요. 다시 골라 보세요.\`);
    setL(null);
    setR(null);
  };
  const cell = (label: string, id: number, on: boolean, press: () => void) => {
    const n = ok.indexOf(id) + 1;
    return <button key={label} aria-pressed={on} disabled={n > 0} aria-label={n ? \`\${label}, 짝 \${n}\` : label} data-ok={n > 0 || undefined} onClick={press}>{n > 0 && <i aria-hidden="true">{n}</i>}{label}</button>;
  };
  return (
    <div className="wc ln">
      <p className="wc-muted">낱말과 뜻을 하나씩 누르세요.</p>
      <div className="ln-pairs">
        <div role="group" aria-label="낱말">{LEFT.map((x, i) => cell(x, i, l === i, () => pick(l === i ? null : i, r)))}</div>
        <div role="group" aria-label="뜻">{RIGHT.map(([x, id], i) => cell(x, id, r === i, () => pick(l, r === i ? null : i)))}</div>
      </div>
      <span role="status">{say}</span>
      {ok.length === 3 && <button className="wc-btn is-tonal" onClick={() => { setOk([]); setSay(''); }}>다시 하기</button>}
    </div>
  );
}

type Mark = ['same' | 'wrong' | 'missing', string];
/** 가장 긴 공통 부분을 기준으로 틀린 글자와 빠진 글자를 가른다. */
export function compareText(typed: string, answer: string): Mark[] {
  const a = [...typed];
  const b = [...answer];
  const t = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const out: Mark[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { out.push(['same', a[i]]); i++; j++; }
    else if (i < a.length && (j >= b.length || t[i + 1][j] >= t[i][j + 1])) out.push(['wrong', a[i++]]);
    else out.push(['missing', b[j++]]);
  }
  return out;
}
const SENTENCE = '내일은 비가 와요';

/** 소리는 앱이 재생한다. 이 예제는 들은 횟수와 비교만 보인다. */
export function Dictation({ thumb = false }: P = {}) {
  const [heard, setHeard] = useState(0);
  const [slow, setSlow] = useState(false);
  const [text, setText] = useState(thumb ? '내일은 비 와요' : '');
  const [done, setDone] = useState(thumb);
  const [err, setErr] = useState('');
  const strip = (x: string) => x.replace(/\\s+/g, '');
  const marks = compareText(strip(text), strip(SENTENCE));
  const n = (k: Mark[0]) => marks.filter((m) => m[0] === k).length;
  const all = strip(SENTENCE).length;
  return (
    <div className="wc ln">
      <div className="ln-listen">
        <button className="wc-btn is-tonal" onClick={() => setHeard(heard + 1)}><Icon name="volume_up" />듣기</button>
        <button className="wc-btn is-text" aria-pressed={slow} onClick={() => setSlow(!slow)}>천천히</button>
        <span className="wc-muted" role="status">{heard ? \`\${heard}번 들었어요\${slow ? ' · 천천히' : ''}\` : ''}</span>
      </div>
      <label className="ln-field"><span>들은 문장</span><input value={text} readOnly={done} autoComplete="off" autoCorrect="off" spellCheck={false} aria-invalid={err ? true : undefined} onChange={(e) => { setText(e.target.value); setErr(''); }} /></label>
      <p className="wc-muted">띄어쓰기와 문장부호는 채점하지 않아요.</p>
      {done && (
        <div className="ln-why">
          <p className="ln-diff" aria-hidden="true">{marks.map(([k, c], i) => (k === 'same' ? <span key={i}>{c}</span> : k === 'wrong' ? <del key={i}>{c}</del> : <ins key={i}>{c}</ins>))}</p>
          <p role="status"><b>{n('same') === all && !n('wrong') ? '모두 맞았어요' : \`\${all}자 가운데 \${n('same')}자 맞음\`}</b>{n('missing') > 0 && \` · 빠진 글자 \${n('missing')}개\`}{n('wrong') > 0 && \` · 틀린 글자 \${n('wrong')}개\`}</p>
          <p>정답: {SENTENCE}</p>
        </div>
      )}
      {!thumb && <button className="wc-btn is-filled" onClick={() => { if (done) { setDone(false); setText(''); } else if (!text.trim()) setErr('들은 문장을 써 주세요.'); else setDone(true); }}>{done ? '다시 쓰기' : '확인'}</button>}
      <span className="wc-error" role="alert">{err}</span>
    </div>
  );
}

type Pt = [number, number];
const STROKES: { d: Pt[]; way: string }[] = [
  { d: [[18, 36], [82, 36]], way: '가로, 왼쪽에서 오른쪽' },
  { d: [[50, 12], [50, 90]], way: '세로, 위에서 아래' },
  { d: [[48, 38], [36, 58], [16, 74]], way: '왼쪽 아래로 삐침' },
  { d: [[52, 38], [64, 58], [86, 74]], way: '오른쪽 아래로 파임' },
];
const line = (d: Pt[]) => \`M\${d.map((p) => p.join(' ')).join('L')}\`;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** 보기는 버튼으로 한 획씩, 따라 쓰기는 시작점과 방향만 너그럽게 본다. */
export function StrokeWriter({ thumb = false }: P = {}) {
  const [n, setN] = useState(thumb ? 2 : 0);
  const [trace, setTrace] = useState(false);
  const [pen, setPen] = useState<Pt[]>([]);
  const [miss, setMiss] = useState(0);
  const [say, setSay] = useState('');
  const next = STROKES[n];
  const at = (e: PointerEvent<SVGSVGElement>): Pt => {
    const b = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100];
  };
  const end = () => {
    if (!pen.length || !next) return;
    const good = dist(pen[0], next.d[0]) < 22 && dist(pen[pen.length - 1], next.d[next.d.length - 1]) < 22;
    setPen([]);
    if (good) { setN(n + 1); setMiss(0); setSay(n === 3 ? '다 썼어요!' : \`\${n + 1}획 좋아요.\`); }
    else { setMiss(miss + 1); setSay(\`\${n + 1}획은 \${next.way}예요.\`); }
  };
  const go = (to: number) => { setN(to); setSay(to ? \`4획 가운데 \${to}획, \${STROKES[to - 1].way}\` : ''); };
  return (
    <div className="wc ln">
      <div className="ln-between"><h3>木 <span className="wc-muted">나무 목</span></h3><span>{n} / 4획</span></div>
      <svg className="ln-write" viewBox="0 0 100 100" role="img" aria-label={\`木, 4획 가운데 \${n}획까지\`} data-trace={trace || undefined}
        onPointerDown={(e) => { if (!trace || !next) return; e.currentTarget.setPointerCapture(e.pointerId); setPen([at(e)]); }}
        onPointerMove={(e) => { if (pen.length) { const p = at(e); setPen((s) => [...s, p]); } }} onPointerUp={end} onPointerCancel={() => setPen([])}>
        <path className="ln-guide" d="M50 0V100M0 50H100" />
        {STROKES.map((s, i) => <path key={i} className={i < n ? 'ln-ink' : 'ln-model'} d={line(s.d)} />)}
        {next && (!trace || miss >= 3) && <path className="ln-next" d={line(next.d)} />}
        {next && <g className="ln-start"><circle cx={next.d[0][0]} cy={next.d[0][1]} r="5" /><text x={next.d[0][0]} y={next.d[0][1] + 2.6}>{n + 1}</text></g>}
        {pen.length > 1 && <path className="ln-ink" d={line(pen)} />}
      </svg>
      {!thumb && (
        <>
          <div className="wc-row"><button className="wc-btn is-outline" disabled={!n} onClick={() => go(n - 1)}>이전 획</button><button className="wc-btn is-tonal" disabled={n === 4} onClick={() => go(n + 1)}>다음 획</button><button className="wc-btn is-text" aria-pressed={trace} onClick={() => { setTrace(!trace); setN(0); setMiss(0); setSay(trace ? '' : '번호가 있는 곳에서 시작하세요.'); }}>따라 쓰기</button></div>
          <span role="status">{say}</span>
        </>
      )}
    </div>
  );
}

type Skill = { name: string; icon: IconName; x: number; y: number; max: number; need?: number; text: string };
const TREE: Skill[] = [
  { name: '불씨', icon: 'local_fire_department', x: 50, y: 14, max: 1, text: '작은 불을 피워요.' },
  { name: '화염구', icon: 'bolt', x: 22, y: 50, max: 2, need: 0, text: '불덩이를 던져요.' },
  { name: '온기', icon: 'favorite', x: 78, y: 50, max: 2, need: 0, text: '곁에 있으면 회복해요.' },
  { name: '불기둥', icon: 'star', x: 22, y: 86, max: 1, need: 1, text: '넓은 곳을 태워요.' },
];

/** 누르면 고르기만 한다. 점수는 배우기를 눌러야 쓴다. */
export function SkillTree({ thumb = false }: P = {}) {
  const [lv, setLv] = useState([1, 0, 0, 0]);
  const [on, setOn] = useState(1);
  const [pt, setPt] = useState(2);
  const [say, setSay] = useState('');
  const open = (i: number) => TREE[i].need === undefined || lv[TREE[i].need!] > 0;
  const state = (i: number) => (lv[i] >= TREE[i].max ? '다 배움' : !open(i) ? \`잠김, \${TREE[TREE[i].need!].name} 필요\` : lv[i] ? '더 배울 수 있음' : '배울 수 있음');
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const from = TREE[on];
    const to = TREE.map((s, i) => ({ i, along: (s.x - from.x) * d[0] + (s.y - from.y) * d[1], off: Math.abs((s.x - from.x) * d[1]) + Math.abs((s.y - from.y) * d[0]) })).filter((s) => s.along > 0).sort((a, b) => a.along + a.off - b.along - b.off)[0];
    if (!to) return;
    setOn(to.i);
    e.currentTarget.querySelectorAll('button')[to.i].focus();
  };
  const s = TREE[on];
  const can = open(on) && lv[on] < s.max && pt > 0;
  return (
    <div className="wc ln">
      <div className="ln-between"><h3>불 기술</h3><b>남은 점수 {pt}</b></div>
      <div className="ln-tree" role="group" aria-label="기술" onKeyDown={key}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{TREE.map((t, i) => t.need !== undefined && <line key={i} x1={TREE[t.need].x} y1={TREE[t.need].y} x2={t.x} y2={t.y} data-open={open(i) || undefined} />)}</svg>
        {TREE.map((t, i) => (
          <button key={t.name} style={{ left: \`\${t.x}%\`, top: \`\${t.y}%\` }} tabIndex={on === i ? 0 : -1} aria-pressed={on === i} data-got={lv[i] > 0 || undefined} data-lock={!open(i) || undefined} aria-label={\`\${t.name}, \${t.max}단계 중 \${lv[i]}단계, \${state(i)}\`} onClick={() => setOn(i)}>
            <Icon name={open(i) ? t.icon : 'lock'} size={24} filled /><small>{lv[i]}/{t.max}</small>
          </button>
        ))}
      </div>
      <div className="wc-card ln-detail"><b>{s.name}</b><p>{s.text}</p><p className="wc-muted">{state(on)}</p>
        {!thumb && <div className="wc-row"><button className="wc-btn is-filled" disabled={!can} onClick={() => { setLv(lv.map((x, i) => (i === on ? x + 1 : x))); setPt(pt - 1); setSay(\`\${s.name} \${lv[on] + 1}단계를 배웠어요.\`); }}>배우기 · 1점</button><button className="wc-btn is-text" disabled={pt === 2} onClick={() => { setLv([1, 0, 0, 0]); setPt(2); setSay('처음으로 되돌렸어요.'); }}>되돌리기</button></div>}
      </div>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const GOALS = [
  { name: '등대', shape: '■', x: 160, y: -130 },
  { name: '상인', shape: '▲', x: -30, y: 25 },
];
const WAYS = ['북쪽', '북동쪽', '동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽'];

/** 위가 북쪽. 밖에 있는 목표는 가장자리에 붙이고 방향과 거리를 글자로 쓴다. */
export function Minimap({ thumb = false }: P = {}) {
  const [me, setMe] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const list = GOALS.map((g) => {
    const dx = g.x - me.x;
    const dy = g.y - me.y;
    const d = Math.hypot(dx, dy);
    const far = d * zoom > 60;
    const k = far ? 60 / d : zoom;
    return { ...g, px: dx * k, py: dy * k, far, d: Math.round(d), way: WAYS[Math.round((Math.atan2(dx, -dy) / Math.PI) * 4 + 8) % 8] };
  });
  return (
    <div className="wc ln">
      <div className="ln-mapbox">
        <svg className="ln-minimap" viewBox="-75 -75 150 150" role="img" aria-label={\`미니맵. \${list.map((g) => \`\${g.name}, \${g.way}, \${g.d}미터\`).join('. ')}\`}>
          <circle r="72" />
          <g className="ln-land" transform={\`scale(\${zoom}) translate(\${-me.x} \${-me.y})\`}><path d="M-60 40Q-10 10 20 -20T170 -140" /></g>
          <text className="ln-north" y="-56">북</text>
          {list.map((g) => <text key={g.name} x={g.px} y={g.py + 5} data-far={g.far || undefined}>{g.shape}</text>)}
          <path className="ln-me" d="M0 -9L7 8L0 4L-7 8Z" />
        </svg>
        <ul>{list.map((g) => <li key={g.name}><b>{g.shape} {g.name}</b><span className="wc-muted">{g.way} {g.d}m</span></li>)}</ul>
      </div>
      {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => setMe(me.x >= 120 ? { x: 0, y: 0 } : { x: me.x + 40, y: me.y - 32 })}>{me.x >= 120 ? '처음 자리로' : '등대 쪽으로 걷기'}</button><button className="wc-btn is-text" aria-label="지도 확대" disabled={zoom >= 2} onClick={() => setZoom(zoom * 2)}>확대</button><button className="wc-btn is-text" aria-label="지도 축소" disabled={zoom <= 0.5} onClick={() => setZoom(zoom / 2)}>축소</button></div>}
    </div>
  );
}

const RECIPES: { name: string; icon: IconName; need: [string, number][] }[] = [
  { name: '등불', icon: 'lightbulb', need: [['나무', 2], ['기름', 1]] },
  { name: '다리', icon: 'construction', need: [['나무', 8], ['밧줄', 3]] },
];

/** 재료마다 필요한 수와 가진 수를 보인다. 만들 수 있는 만큼만 고른다. */
export function CraftingPanel({ thumb = false }: P = {}) {
  const [bag, setBag] = useState<Record<string, number>>({ 나무: 5, 기름: 3, 밧줄: 3 });
  const [on, setOn] = useState(0);
  const [want, setWant] = useState(1);
  const [say, setSay] = useState('');
  const r = RECIPES[on];
  const max = Math.min(...r.need.map(([k, n]) => Math.floor(bag[k] / n)));
  const n = Math.max(1, Math.min(want, max));
  const make = () => {
    if (!max) return setSay(\`\${r.need.filter(([k, c]) => bag[k] < c).map(([k, c]) => \`\${k} \${c - bag[k]}개\`).join(', ')}가 모자라요.\`);
    setBag(r.need.reduce((b, [k, c]) => ({ ...b, [k]: b[k] - c * n }), bag));
    setSay(\`\${r.name} \${n}개를 만들었어요.\`);
    setWant(1);
  };
  return (
    <div className="wc ln">
      <div className="ln-recipes" role="group" aria-label="만들 것">{RECIPES.map((x, i) => <button key={x.name} aria-pressed={on === i} onClick={() => { setOn(i); setWant(1); setSay(''); }}><Icon name={x.icon} size={28} />{x.name}</button>)}</div>
      <div className="wc-card ln-detail">
        <b>{r.name} 재료</b>
        <ul>{r.need.map(([k, c]) => { const lack = c * n - bag[k]; return <li key={k} data-lack={lack > 0 || undefined} aria-label={\`\${k}, \${c * n}개 필요, \${bag[k]}개 있음\${lack > 0 ? \`, \${lack}개 모자람\` : ''}\`}><span>{k}</span>{lack > 0 && <em>{lack}개 모자람</em>}<b>{bag[k]} / {c * n}</b></li>; })}</ul>
        {!thumb && (
          <div className="ln-between">
            <span className="ln-count" role="group" aria-label="만들 개수"><button className="wc-icon-btn" aria-label="개수 줄이기" disabled={n <= 1} onClick={() => setWant(n - 1)}><Icon name="remove" /></button><b>{n}</b><button className="wc-icon-btn" aria-label="개수 늘리기" disabled={n >= max} onClick={() => setWant(n + 1)}><Icon name="add" /></button></span>
            <button className={\`wc-btn \${max ? 'is-filled' : 'is-outline'}\`} onClick={make}>만들기</button>
          </div>
        )}
      </div>
      <span role="status">{say}</span>
    </div>
  );
}

type Feat = { name: string; text: string; now: number; max: number; icon: IconName; reward?: string; day?: string };
const FEATS: Feat[] = [
  { name: '첫 등대', text: '등대 하나 밝히기', now: 1, max: 1, icon: 'lightbulb', reward: '보석 30개' },
  { name: '일주일 연속', text: '7일 이어서 하기', now: 5, max: 7, icon: 'local_fire_department' },
  { name: '수집가', text: '물건 20개 모으기', now: 20, max: 20, icon: 'inventory_2', day: '12월 18일' },
];

/** 카드 하나를 한 번에 읽는다. 받을 보상은 카드 안에서 받는다. */
export function AchievementCard({ thumb = false }: P = {}) {
  const [got, setGot] = useState(false);
  const list = FEATS.map((f, i) => (i === 0 && got ? { ...f, reward: undefined, day: '12월 22일' } : f));
  return (
    <div className="wc ln">
      <div className="ln-between"><h3>업적</h3><span className="wc-muted">2 / 4 · 숨은 업적 1개</span></div>
      <ul className="ln-feats">
        {list.map((f) => {
          const state = f.reward ? '보상 받을 수 있음' : f.day ? \`\${f.day} 이룸\` : '진행 중';
          return (
            <li key={f.name} className="wc-card" data-done={f.now >= f.max || undefined}>
              <span className="ln-medal" aria-hidden="true"><Icon name={f.icon} size={28} filled={f.now >= f.max} /></span>
              <div><b>{f.name}</b><p className="wc-muted">{f.text}</p>
                <progress max={f.max} value={f.now} aria-label={f.name} />
                <p className="ln-between"><span>{state}</span><b>{f.now} / {f.max}</b></p>
                {f.reward && !thumb && <button className="wc-btn is-filled" aria-label={\`\${f.name} 보상 받기, \${f.reward}\`} onClick={() => setGot(true)}>{f.reward} 받기</button>}
              </div>
            </li>
          );
        })}
      </ul>
      <span className="wc-muted" role="status">{got ? '보석 30개를 받았어요.' : ''}</span>
    </div>
  );
}

const GIFTS = [10, 10, 20, 20, 30, 30, 100];

/** 하루를 쉬어도 이어서 받는다. 받을 수 있는 칸과 버튼은 하나뿐이다. */
export function AttendanceReward({ thumb = false }: P = {}) {
  const [got, setGot] = useState(2);
  const [ready, setReady] = useState(true);
  const after = useRef<HTMLParagraphElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!ready) after.current?.focus();
  }, [ready]);
  return (
    <div className="wc ln">
      <div><h3>7일 출석 보상</h3><p className="wc-muted">하루를 쉬어도 이어서 받아요. 12월 31일까지</p></div>
      <ol className="ln-days">
        {GIFTS.map((g, i) => {
          const state = i < got ? '받음' : i === got && ready ? '오늘' : '';
          return <li key={i} data-state={state || undefined} aria-label={\`\${i + 1}일째, 보석 \${g}개\${state === '오늘' ? ', 오늘 받을 수 있음' : state ? \`, \${state}\` : ''}\`}><small>{i + 1}일째</small><Icon name={i < got ? 'check_circle' : 'diamond'} size={24} filled /><b>{g}</b><em>{state}</em></li>;
        })}
      </ol>
      {ready ? <button className="wc-btn is-filled" onClick={() => { setGot(got + 1); setReady(false); }}>보석 {GIFTS[got]}개 받기</button> : (
        <p ref={after} tabIndex={-1}>보석 {GIFTS[got - 1]}개를 받았어요. {got < 7 ? '다음 보상은 내일 0시부터예요.' : '모두 받았어요!'}</p>
      )}
      {!ready && !thumb && <button className="wc-btn is-text" onClick={() => { if (got === 7) setGot(0); setReady(true); }}>{got === 7 ? '처음부터 보기' : '다음 날 보기'}</button>}
    </div>
  );
}
`,"./common/Life.tsx":`import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import './common.css';
import './life.css';

/*
 * WSDS 1.4.0 명세 가운데 생활·미디어 10종의 공통 예제.
 * 영상·지도·카메라는 자리만 그린 가짜다. 실제 재생·지도·읽기 기능은 앱이 연결한다.
 */
type P = { thumb?: boolean };
const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = (s: number) => \`\${Math.floor(s / 60)}:\${String(Math.floor(s % 60)).padStart(2, '0')}\`;

const LENGTH = 180;
const LINES = ['안녕하세요. 오늘은 인사말을 배워요.', '아침에는 이렇게 말해요.', '따라 말해 볼까요?'];
/** 저절로 재생하지 않는다. 재생 중 3초가 지나면 조작 줄을 숨기고 초점이 오면 다시 보인다. */
export function VideoPlayer(_: P = {}) {
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(42);
  const [cc, setCc] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [hide, setHide] = useState(false);
  const idle = useRef(0);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => { setAt((a) => Math.min(LENGTH, a + speed)); idle.current += 1; if (idle.current >= 3) setHide(true); }, 1000);
    return () => clearInterval(t);
  }, [on, speed]);
  useEffect(() => { if (at >= LENGTH) { setOn(false); setHide(false); } }, [at]);
  const wake = () => { idle.current = 0; setHide(false); };
  const end = at >= LENGTH;
  return (
    <div className="wc lf">
      <h3>1과 인사말</h3>
      <div className="lf-video" onPointerMove={wake} onFocus={wake} onPointerDown={wake} data-hide={(hide && on) || undefined}>
        <div className="lf-frame" aria-hidden="true"><Icon name="school" size={64} /></div>
        {cc && <p className="lf-cc">{LINES[Math.floor(at / 20) % LINES.length]}</p>}
        <div className="lf-ctl" role="group" aria-label="영상 조작">
          <input type="range" min={0} max={LENGTH} value={at} aria-label="재생 위치" aria-valuetext={\`\${clock(at)}, 전체 \${clock(LENGTH)}\`} onChange={(e) => setAt(Number(e.target.value))} />
          <div>
            <button className="wc-icon-btn" aria-label={end ? '처음부터 재생' : on ? '일시정지' : '재생'} onClick={() => { if (end) setAt(0); setOn(!on); }}><Icon name={end ? 'replay' : on ? 'pause' : 'play_arrow'} filled /></button>
            <button className="wc-icon-btn" aria-label="10초 뒤로" onClick={() => setAt(Math.max(0, at - 10))}><Icon name="replay_10" /></button>
            <button className="wc-icon-btn" aria-label="10초 앞으로" onClick={() => setAt(Math.min(LENGTH, at + 10))}><Icon name="forward_10" /></button>
            <span>{clock(at)} / {clock(LENGTH)}</span>
            <button className="wc-icon-btn" aria-label="자막" aria-pressed={cc} onClick={() => setCc(!cc)}><Icon name="closed_caption" filled={cc} /></button>
            <button className="wc-btn is-text" aria-label={\`재생 속도 \${speed}배\`} onClick={() => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 0.75 : 1)}>{speed}배</button>
          </div>
        </div>
      </div>
      <span className="wc-muted" role="status">{end ? '끝까지 봤어요.' : ''}</span>
    </div>
  );
}

const PLACES = [{ name: '시청점', text: '걸어서 4분 · 21시까지', x: 28, y: 40 }, { name: '역 앞점', text: '걸어서 9분 · 22시까지', x: 62, y: 26 }, { name: '강변점', text: '걸어서 15분 · 오늘 쉼', x: 74, y: 70 }];
/** 표시와 목록이 함께 골라진다. 위치를 거절해도 목록은 그대로 쓴다. */
export function MapView(_: P = {}) {
  const [at, setAt] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [say, setSay] = useState('');
  return (
    <div className="wc lf">
      <div className="lf-map" role="group" aria-label="매장 지도">
        <div style={{ transform: \`scale(\${zoom})\`, transformOrigin: \`\${PLACES[at].x}% \${PLACES[at].y}%\` }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="lf-river" d="M0 88C30 78 60 98 100 80V100H0Z" /><path d="M0 55H100M45 0V82M0 20L100 42" /></svg>
          {PLACES.map((p, i) => <button key={p.name} aria-label={\`\${i + 1}번 \${p.name}\`} aria-pressed={at === i} style={{ left: \`\${p.x}%\`, top: \`\${p.y}%\`, transform: \`translate(-50%, -100%) scale(\${1 / zoom})\` }} onClick={() => setAt(i)}><Icon name="location_on" size={44} filled /><b>{i + 1}</b></button>)}
        </div>
        <span className="lf-zoom"><button className="wc-icon-btn" aria-label="확대" disabled={zoom >= 2} onClick={() => setZoom(zoom + 0.5)}><Icon name="add" /></button><button className="wc-icon-btn" aria-label="축소" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><Icon name="remove" /></button><button className="wc-icon-btn" aria-label="내 위치" onClick={() => setSay('위치를 쓸 수 없어요. 목록에서 골라 주세요.')}><Icon name="my_location" /></button></span>
        <small>예시 지도</small>
      </div>
      <ul className="lf-places">{PLACES.map((p, i) => <li key={p.name}><button aria-pressed={at === i} onClick={() => setAt(i)}><b>{i + 1}</b><span><strong>{p.name}</strong><small>{p.text}</small></span></button>{at === i && <button className="wc-btn is-tonal" aria-label={\`\${p.name} 길찾기\`} onClick={() => setSay('지도 앱에서 길을 찾아요.')}>길찾기</button>}</li>)}</ul>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const TAKEN = ['A3', 'A4', 'B1', 'C5', 'C6'];
const MAX = 2;
/** 찬 자리는 ×, 고른 자리는 ✓. 정한 수를 넘으면 까닭을 알린다. */
export function SeatPicker({ thumb = false }: P = {}) {
  const [pick, setPick] = useState<string[]>(thumb ? ['B4', 'B5'] : ['B4']);
  const [say, setSay] = useState('');
  const tap = (s: string) => {
    if (pick.includes(s)) { setPick(pick.filter((x) => x !== s)); setSay(''); return; }
    if (pick.length === MAX) { setSay(\`\${MAX}자리까지 고를 수 있어요. 다른 자리를 먼저 풀어 주세요.\`); return; }
    setPick([...pick, s].sort()); setSay('');
  };
  return (
    <div className="wc lf">
      <p className="lf-stage">무대</p>
      <div className="lf-scroll"><div className="lf-seats" role="group" aria-label="자리">
        {['A', 'B', 'C', 'D'].map((r) => (
          <div key={r}><b aria-hidden="true">{r}</b>{Array.from({ length: 6 }, (_x, i) => {
            const s = \`\${r}\${i + 1}\`; const taken = TAKEN.includes(s); const on = pick.includes(s); const wheel = s === 'D1' || s === 'D6';
            return <button key={s} data-gap={i === 2 || undefined} data-wheel={wheel || undefined} disabled={taken} aria-pressed={on} aria-label={\`\${r}줄 \${i + 1}번\${wheel ? ', 휠체어 자리' : ''}\${taken ? ', 이미 팔림' : ''}\`} onClick={() => tap(s)}>{taken ? '×' : on ? <Icon name="check" size={20} /> : wheel ? <Icon name="accessible" size={20} /> : i + 1}</button>;
          })}</div>
        ))}
      </div></div>
      <ul className="lf-key" aria-label="표시 뜻"><li><i>1</i>빈자리</li><li data-on><i>✓</i>고름</li><li data-no><i>×</i>팔림</li><li><i><Icon name="accessible" size={16} /></i>휠체어</li></ul>
      <p className="wc-error" role="alert">{say}</p>
      <div className="lf-pay"><span role="status"><b>{pick.length ? pick.join(', ') : '자리를 골라 주세요'}</b><small>{(pick.length * 24000).toLocaleString()}원</small></span><button className="wc-btn is-filled" disabled={!pick.length}>{pick.length}자리 예매</button></div>
    </div>
  );
}

/** 시와 분은 단추로도 숫자로도 바꾼다. 가능한 시각만 있으면 아래 칸에서 고른다. */
export function TimePicker(_: P = {}) {
  const [min, setMin] = useState(19 * 60 + 30);
  const h = Math.floor(min / 60);
  const set = (v: number) => setMin((v + 1440) % 1440);
  const bad = h < 9 || h >= 22;
  const Cell = ({ name, value, step, on }: { name: string; value: number; step: number; on: (v: number) => void }) => (
    <div className="lf-cell"><button className="wc-icon-btn" aria-label={\`\${name} 올리기\`} onClick={() => set(min + step)}><Icon name="keyboard_arrow_up" /></button>
      <input inputMode="numeric" aria-label={name} aria-invalid={bad} value={String(value).padStart(2, '0')} onFocus={(e) => e.target.select()} onChange={(e) => { const v = Number(e.target.value.replace(/\\D/g, '').slice(-2)); on(v); }} onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); set(min + (e.key === 'ArrowUp' ? step : -step)); } }} />
      <button className="wc-icon-btn" aria-label={\`\${name} 내리기\`} onClick={() => set(min - step)}><Icon name="keyboard_arrow_down" /></button></div>
  );
  return (
    <div className="wc lf">
      <h3>알림 시각</h3>
      <div className="lf-time">
        <div className="lf-half" role="group" aria-label="오전 오후">{['오전', '오후'].map((x, i) => <button key={x} aria-pressed={Math.floor(h / 12) === i} onClick={() => set((h % 12) * 60 + (min % 60) + i * 720)}>{x}</button>)}</div>
        {Cell({ name: '시', value: h % 12 || 12, step: 60, on: (v) => { if (v >= 1 && v <= 12) set((v % 12) * 60 + (min % 60) + (h >= 12 ? 720 : 0)); } })}
        <b aria-hidden="true">:</b>
        {Cell({ name: '분', value: min % 60, step: 5, on: (v) => { if (v < 60) set(h * 60 + v); } })}
      </div>
      <p className={bad ? 'wc-error' : 'wc-muted'} role="status">{bad ? '밤에는 알리지 않아요. 오전 9시부터 오후 10시 사이로 골라 주세요.' : \`매일 \${h < 12 ? '오전' : '오후'} \${h % 12 || 12}시 \${min % 60}분에 알려요. 분은 5분씩 바뀌어요.\`}</p>
      <div className="wc-row" role="group" aria-label="자주 쓰는 시각">{[480 + 60, 1080, 1260].map((v) => <button key={v} className="wc-btn is-outline" aria-pressed={min === v} onClick={() => setMin(v)}>{v < 720 ? '오전' : '오후'} {Math.floor(v / 60) % 12 || 12}시</button>)}</div>
    </div>
  );
}

const WEEK = ['월', '화', '수', '목', '금'];
type Lesson = { d: number; from: number; to: number; name: string; room: string; half?: 0 | 1 };
const LESSONS: Lesson[] = [
  { d: 0, from: 9, to: 11, name: '문법', room: '201호' }, { d: 1, from: 10, to: 11, name: '회화', room: '온라인' }, { d: 1, from: 13, to: 15, name: '한자', room: '105호' },
  { d: 2, from: 9, to: 11, name: '문법', room: '201호' }, { d: 3, from: 13, to: 15, name: '작문', room: '302호', half: 0 }, { d: 3, from: 14, to: 15, name: '상담', room: '1층', half: 1 }, { d: 4, from: 11, to: 12, name: '모의시험', room: '강당' },
];
/** 좁으면 하루씩 보인다. 겹친 일은 나란히 놓고 글자로 알린다. */
export function WeeklySchedule(_: P = {}) {
  const [day, setDay] = useState(1);
  const [at, setAt] = useState(2);
  const it = LESSONS[at];
  return (
    <div className="wc lf">
      <div className="lf-days" role="tablist" aria-label="요일" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="tab"]', onMove: (_x, i) => setDay(i) })}>{WEEK.map((w, i) => <button key={w} role="tab" aria-selected={day === i} tabIndex={day === i ? 0 : -1} onClick={() => setDay(i)}>{w}{i === 1 && <small>오늘</small>}</button>)}</div>
      <div className="lf-week">
        <div className="lf-hours" aria-hidden="true">{[9, 10, 11, 12, 13, 14].map((h) => <span key={h} style={{ gridRow: h - 7 }}>{h}시</span>)}</div>
        {WEEK.map((w, d) => (
          <section key={w} aria-label={\`\${w}요일\${d === 1 ? ', 오늘' : ''}\`} data-day={day === d || undefined} data-now={d === 1 || undefined}>
            <h4>{w}{d === 1 && <small>오늘</small>}</h4>
            {LESSONS.map((l, i) => l.d === d && <button key={i} aria-pressed={at === i} data-half={l.half} style={{ gridRow: \`\${l.from - 7} / \${l.to - 7}\` }} aria-label={\`\${l.name}, \${l.from}시부터 \${l.to}시, \${l.room}\${l.half !== undefined ? ', 겹침' : ''}\`} onClick={() => setAt(i)}><b>{l.name}</b><small>{l.half !== undefined ? '겹침' : l.room}</small></button>)}
            {d === 1 && <i className="lf-line" aria-hidden="true" />}
          </section>
        ))}
      </div>
      <p role="status"><b>{it.name}</b> <span className="wc-muted">{WEEK[it.d]}요일 {it.from}시~{it.to}시 · {it.room}{it.half !== undefined && ' · 다른 일과 겹쳐요'}</span></p>
    </div>
  );
}

const VOTES = [{ name: '토요일 오전', n: 14 }, { name: '일요일 오후', n: 9 }, { name: '평일 저녁', n: 5 }];
/** 투표하기 전에는 결과를 숨긴다. 비율과 표 수를 함께 쓴다. */
export function Poll({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(thumb);
  const total = VOTES.reduce((s, v) => s + v.n, 0) + 1;
  return (
    <form className="wc lf" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <fieldset className="lf-poll"><legend>스터디는 언제가 좋을까요?</legend>
        {VOTES.map((v, i) => {
          const n = v.n + Number(at === i); const rate = Math.floor((n / total) * 100);
          return done ? <div key={v.name} data-mine={at === i || undefined}><i style={{ width: \`\${rate}%\` }} aria-hidden="true" /><span>{at === i && <Icon name="check" size={18} />}{v.name}{at === i && <span className="wc-visually-hidden">, 내가 고름</span>}</span><b>{rate}%</b><small>{n}표</small></div>
            : <label key={v.name}><input type="radio" name="poll" checked={at === i} onChange={() => setAt(i)} />{v.name}</label>;
        })}
      </fieldset>
      <p className="wc-muted" role="status">{done ? \`\${total}명이 골랐어요 · 내일 18시에 끝나요\` : '투표하면 결과를 볼 수 있어요. 끝날 때까지 바꿀 수 있고 이름은 보이지 않아요.'}</p>
      {done ? <button key="again" type="button" className="wc-btn is-text" onClick={() => setDone(false)}>다시 고르기</button> : <button key="vote" className="wc-btn is-filled">투표하기</button>}
    </form>
  );
}

const STORY: { icon: IconName; title: string; text: string }[] = [{ icon: 'auto_stories', title: '이번 주에 새로 나온 단어장', text: '여행에서 바로 쓰는 말 120개' }, { icon: 'headphones', title: '듣기는 하루 5분이면 돼요', text: '출근길에 한 편씩 들어 보세요' }, { icon: 'trophy', title: '함께 도전해요', text: '7일 이어서 배우면 배지를 드려요' }];
/** 저절로 넘어가며 멈춤 단추를 늘 둔다. 동작 줄이기면 저절로 넘기지 않는다. */
export function StoryViewer({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(() => !thumb && !calm());
  const [hold, setHold] = useState(false);
  const [p, setP] = useState(thumb ? 60 : 0);
  const [open, setOpen] = useState(true);
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!run || hold || !open) return;
    const t = setInterval(() => setP((x) => x + 2), 100);
    return () => clearInterval(t);
  }, [run, hold, open]);
  const go = (d: number) => { setP(0); if (at + d >= STORY.length) { close(); return; } setAt(Math.max(0, at + d)); };
  const close = () => { setOpen(false); setAt(0); setP(0); requestAnimationFrame(() => back.current?.focus({ preventScroll: true })); };
  useEffect(() => { if (p >= 100) { if (at + 1 < STORY.length) { setAt(at + 1); setP(0); } else { setRun(false); setP(100); } } }, [p, at]);
  if (!open) return <div className="wc lf"><button ref={back} className="wc-btn is-outline lf-open" onClick={() => setOpen(true)}><Icon name="auto_stories" />새 소식 3장 보기</button></div>;
  const s = STORY[at];
  return (
    <div className="wc lf">
      <section className="lf-story" aria-label="새 소식" onPointerDown={() => setHold(true)} onPointerUp={() => setHold(false)} onPointerLeave={() => setHold(false)} onFocus={(e) => { if (e.target.matches(':focus-visible')) setHold(true); }} onBlur={() => setHold(false)} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'Escape') close(); }}>
        <div className="lf-steps" aria-hidden="true">{STORY.map((_x, i) => <i key={i}><u style={{ width: \`\${i < at ? 100 : i === at ? (run || p ? p : 100) : 0}%\` }} /></i>)}</div>
        <div className="lf-top"><span>{at + 1} / {STORY.length}</span><button className="wc-icon-btn" aria-label={run ? '멈추기' : '저절로 넘기기'} onClick={() => { if (p >= 100) setP(0); setRun(!run); }}><Icon name={run ? 'pause' : 'play_arrow'} filled /></button><button className="wc-icon-btn" aria-label="닫기" onClick={close}><Icon name="close" /></button></div>
        <div className="lf-page" aria-live={run ? 'off' : 'polite'}><Icon name={s.icon} size={88} filled /><h3>{s.title}</h3><p>{s.text}</p></div>
        <div className="lf-move"><button className="wc-btn is-tonal" disabled={!at} onClick={() => go(-1)}>이전</button><button className="wc-btn is-filled" onClick={() => go(1)}>{at + 1 === STORY.length ? '끝내기' : '다음'}</button></div>
      </section>
    </div>
  );
}

const MARKS: { cmd: string; name: string; icon: IconName; arg?: string }[] = [{ cmd: 'bold', name: '굵게', icon: 'format_bold' }, { cmd: 'italic', name: '기울임', icon: 'format_italic' }, { cmd: 'formatBlock', name: '제목', icon: 'title', arg: 'h4' }, { cmd: 'insertUnorderedList', name: '목록', icon: 'format_list_bulleted' }];
/** 서식 도구 줄과 쓰는 칸. 붙여 넣은 글은 서식을 지우고 글자만 받는다. */
export function RichTextEditor(_: P = {}) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string[]>([]);
  const [count, setCount] = useState(0);
  const [saved, setSaved] = useState(true);
  useEffect(() => { setCount(box.current?.innerText.replace(/\\n/g, '').length ?? 0); }, []);
  useEffect(() => { if (saved) return; const t = setTimeout(() => setSaved(true), 900); return () => clearTimeout(t); }, [saved, count]);
  const look = () => { try { setOn(MARKS.filter((m) => (m.arg ? document.queryCommandValue(m.cmd) === m.arg : document.queryCommandState(m.cmd))).map((m) => m.cmd)); } catch { setOn([]); } };
  const run = (cmd: string, arg?: string) => { box.current?.focus(); document.execCommand(cmd, false, arg && on.includes(cmd) ? 'p' : arg); look(); };
  return (
    <div className="wc lf">
      <div className="lf-edit">
        <div role="toolbar" aria-label="글 서식" onKeyDown={(e) => rovingKeyDown(e, { selector: 'button' })}>{MARKS.map((m, i) => <button key={m.cmd} tabIndex={i ? -1 : 0} className="wc-icon-btn" aria-label={m.name} aria-pressed={on.includes(m.cmd)} onMouseDown={(e) => e.preventDefault()} onClick={() => run(m.cmd, m.arg)}><Icon name={m.icon} /></button>)}<button tabIndex={-1} className="wc-icon-btn" aria-label="되돌리기" onMouseDown={(e) => e.preventDefault()} onClick={() => run('undo')}><Icon name="undo" /></button></div>
        <div ref={box} className="lf-paper" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="내용" onKeyUp={look} onMouseUp={look} onInput={() => { setCount(box.current!.innerText.replace(/\\n/g, '').length); setSaved(false); }} onPaste={(e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); }}>
          <h4>오늘 배운 것</h4><p>조사 <b>は</b>와 <b>が</b>는 이렇게 달라요.</p><ul><li>이미 아는 것은 は</li><li>새로 말하는 것은 が</li></ul>
        </div>
      </div>
      <div className="lf-foot"><span className="wc-muted" role="status">{saved ? '저장했어요' : '저장하는 중'}</span><span className="wc-muted">{count} / 1,000자</span></div>
    </div>
  );
}

const CODE = ['# 정답률을 구한다', 'def rate(right, total):', '    if total == 0:', '        return None  # 아직 푼 문제가 없으면 0%라고 하지 않는다', '    return round(right / total * 100)', '', 'print(rate(17, 20))'];
/** 복사는 줄 번호를 빼고 담는다. 긴 줄은 칸 안에서만 민다. */
export function CodeBlock(_: P = {}) {
  const [wrap, setWrap] = useState(false);
  const [say, setSay] = useState('');
  const copy = async () => { try { await navigator.clipboard.writeText(CODE.join('\\n')); setSay('복사했어요'); } catch { setSay('복사하지 못했어요. 글자를 직접 골라 주세요.'); } };
  return (
    <div className="wc lf">
      <figure className="lf-code">
        <figcaption><span>rate.py</span><button className="wc-btn is-text" aria-pressed={wrap} onClick={() => setWrap(!wrap)}>줄 바꿈</button><button className="wc-btn is-tonal" onClick={copy}><Icon name={say === '복사했어요' ? 'check' : 'content_copy'} size={18} />{say === '복사했어요' ? say : '복사'}</button></figcaption>
        <pre tabIndex={0} aria-label="rate.py 코드" data-wrap={wrap || undefined}><code>{CODE.map((l, i) => <span key={i} data-hot={i === 2 || undefined}><i aria-hidden="true">{i + 1}</i><span data-note={l.trim().startsWith('#') || undefined}>{l || ' '}{'\\n'}</span></span>)}</code></pre>
      </figure>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const Corner = ({ s }: { s: CSSProperties }): ReactNode => <i style={s} />;
/** 권한을 묻기 전에 까닭을 알리고, 읽은 주소는 저절로 열지 않는다. */
export function QrScanner({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'ask' | 'scan' | 'found' | 'code'>(thumb ? 'scan' : 'ask');
  const [light, setLight] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  if (step === 'ask') return <div className="wc lf lf-mid"><Icon name="qr_code_scanner" size={56} /><h3>카메라로 QR을 읽어요</h3><p className="wc-muted">그림은 저장하지 않아요.</p><button className="wc-btn is-filled" onClick={() => setStep('scan')}>카메라 켜기</button><button className="wc-btn is-text" onClick={() => setStep('code')}>번호로 입력</button></div>;
  if (step === 'found') return <div className="wc lf lf-mid" role="status"><Icon name="link" size={40} /><p className="wc-muted">이 주소가 들어 있어요</p><h3>example.com</h3><p className="lf-url">https://example.com/event/2026</p><button className="wc-btn is-filled">열기</button><button className="wc-btn is-text" onClick={() => setStep('scan')}>다시 읽기</button></div>;
  if (step === 'code') return <form className="wc lf" onSubmit={(e) => { e.preventDefault(); if (/^\\d{8}$/.test(code)) setStep('found'); else setError('번호는 숫자 8자리예요.'); }}><h3>번호로 입력</h3><label className="lf-num">QR 아래 번호 8자리<input className="wc-input" inputMode="numeric" maxLength={8} value={code} aria-invalid={!!error} onChange={(e) => { setCode(e.target.value); setError(''); }} /></label><p className="wc-error" role="alert">{error}</p><button className="wc-btn is-filled">확인</button><button type="button" className="wc-btn is-text" onClick={() => setStep('scan')}>카메라로 읽기</button></form>;
  return (
    <div className="wc lf">
      <div className="lf-cam" data-light={light || undefined}><div aria-hidden="true"><Icon name="qr_code_2" size={96} />{[{ top: 0, left: 0, borderWidth: '4px 0 0 4px' }, { top: 0, right: 0, borderWidth: '4px 4px 0 0' }, { bottom: 0, left: 0, borderWidth: '0 0 4px 4px' }, { bottom: 0, right: 0, borderWidth: '0 4px 4px 0' }].map((s, i) => <Corner key={i} s={s} />)}</div><p role="status">QR을 틀 안에 맞춰 주세요</p></div>
      <div className="wc-row lf-center"><button className="wc-btn is-outline" aria-pressed={light} onClick={() => setLight(!light)}><Icon name="flashlight_on" size={18} />손전등</button><button className="wc-btn is-outline" onClick={() => setStep('code')}>번호로 입력</button><button className="wc-btn is-tonal" onClick={() => setStep('found')}>읽힌 모습 보기</button></div>
    </div>
  );
}
`,"./common/More.tsx":`import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import './common.css';

/*
 * WSDS 0.1.4 명세(Snackbar, Segmented control, Filter chips, Tooltip/Popover, Combobox, Data table)의 공통 예제.
 * 모양은 common.css 의 플랫폼 변수(.ww/.wm/.wn/.wx)를 따른다.
 */

/** 결과 + 되돌리기 1개. 동작이 있으므로 10초 보이고 포인터·초점이 머무르면 멈춘다. */
export function Snackbar({ thumb = false }: { thumb?: boolean } = {}) {
  const all = ['12월 정산 보고서', '디자인 리뷰 메모', '출장 일정표'];
  const [items, setItems] = useState(thumb ? all.slice(1) : all);
  const [last, setLast] = useState<{ name: string; index: number } | null>(thumb ? { name: all[0], index: 0 } : null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!last || paused || thumb) return;
    const timer = setTimeout(() => setLast(null), 10000);
    return () => clearTimeout(timer);
  }, [last, paused, thumb]);
  const archive = (name: string) => {
    setLast({ name, index: items.indexOf(name) });
    setItems((list) => list.filter((x) => x !== name));
  };
  const undo = () => {
    if (!last) return;
    setItems((list) => [...list.slice(0, last.index), last.name, ...list.slice(last.index)]);
    setLast(null);
  };
  return (
    <div className="wc wc-snack-sample">
      <ul className="wc-card is-list" aria-label="문서">
        {items.map((name) => (
          <li key={name} className="wc-line">
            <Icon name="description" size={20} />
            <span>{name}</span>
            <button className="wc-btn is-text" onClick={() => archive(name)}>
              보관
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="wc-line wc-muted">모든 문서를 보관했어요.</li>}
      </ul>
      <div className="wc-snack-region" role="status" aria-live="polite">
        {last && (
          <div
            className="wc-snack"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <span>‘{last.name}’을 보관했어요.</span>
            <button className="wc-snack-action" onClick={undo}>
              실행 취소
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** 2~5개 보기 중 하나를 즉시 전환. 화살표로 이동하고 항상 하나가 선택된다. */
export function Segmented() {
  const options = [
    { id: 'day', label: '일', total: '42분', note: '오늘 공부 시간' },
    { id: 'week', label: '주', total: '5시간 10분', note: '이번 주 합계' },
    { id: 'month', label: '월', total: '21시간', note: '12월 합계' },
  ];
  const [value, setValue] = useState('week');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + options.length) % options.length;
    setValue(options[n].id);
    refs.current[n]?.focus();
  };
  const cur = options.find((o) => o.id === value)!;
  return (
    <div className="wc wc-seg-sample">
      <div className="wc-seg" role="radiogroup" aria-label="기간">
        {options.map((o, i) => (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="radio"
            aria-checked={o.id === value}
            tabIndex={o.id === value ? 0 : -1}
            onClick={() => setValue(o.id)}
            onKeyDown={(e) => move(e, i)}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="wc-card wc-stat" aria-live="polite">
        <span className="wc-muted">{cur.note}</span>
        <strong>{cur.total}</strong>
      </div>
    </div>
  );
}

const PRODUCTS = [
  { name: '무선 키보드', tags: ['free', 'today'] },
  { name: '노이즈 캔슬링 헤드폰', tags: ['free', 'sale'] },
  { name: '27인치 모니터', tags: ['sale'] },
  { name: 'USB-C 허브', tags: ['free', 'today', 'sale'] },
  { name: '노트북 거치대', tags: ['today'] },
];
const FILTERS = [
  { id: 'free', label: '무료 배송' },
  { id: 'today', label: '오늘 도착' },
  { id: 'sale', label: '할인 중' },
];
/** 여러 조건으로 결과를 좁힌다. 누르면 즉시 반영, 개수 변화를 알린다. */
export function FilterChips() {
  const [on, setOn] = useState<string[]>(['free']);
  const result = PRODUCTS.filter((p) => on.every((t) => p.tags.includes(t)));
  const toggle = (id: string) => setOn((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  return (
    <div className="wc wc-filter-sample">
      <div className="wc-chips" role="group" aria-label="필터">
        {FILTERS.map((f) => (
          <button key={f.id} className="wc-chip" aria-pressed={on.includes(f.id)} onClick={() => toggle(f.id)}>
            {on.includes(f.id) && <Icon name="check" size={18} />}
            {f.label}
          </button>
        ))}
        {on.length > 0 && (
          <button className="wc-btn is-text" onClick={() => setOn([])}>
            모두 지우기
          </button>
        )}
      </div>
      <p className="wc-muted" role="status">
        상품 {result.length}개
      </p>
      <ul className="wc-card is-list" aria-label="상품">
        {result.map((p) => (
          <li key={p.name} className="wc-line">
            <span>{p.name}</span>
            <span className="wc-muted">{p.tags.map((t) => FILTERS.find((f) => f.id === t)!.label).join(' · ')}</span>
          </li>
        ))}
        {result.length === 0 && <li className="wc-line wc-muted">조건에 맞는 상품이 없어요. 필터를 줄여 보세요.</li>}
      </ul>
    </div>
  );
}

/** 아이콘 버튼 이름을 보여주는 Tooltip(지연 후, Esc로 숨김)과 눌러서 여는 Popover(Windows TeachingTip). */
export function TooltipPopover({ thumb = false }: { thumb?: boolean } = {}) {
  const tools = [
    { icon: 'undo' as const, label: '실행 취소 (Ctrl+Z)' },
    { icon: 'redo' as const, label: '다시 실행 (Ctrl+Y)' },
    { icon: 'print' as const, label: '인쇄' },
  ];
  const [tip, setTip] = useState<number | null>(thumb ? 0 : null);
  const [pop, setPop] = useState(thumb);
  const timer = useRef<number | undefined>(undefined);
  const popId = useId();
  const show = (i: number, delay = 500) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTip(i), delay);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setTip(null);
  };
  const anchor = useRef<HTMLButtonElement>(null);
  return (
    <div className="wc wc-tip-sample" onKeyDown={(e) => e.key === 'Escape' && (hide(), pop && (setPop(false), anchor.current?.focus()))}>
      <div className="wc-card wc-toolbar" role="toolbar" aria-label="편집">
        {tools.map((t, i) => (
          <span key={t.icon} className="wc-tip-anchor" onMouseEnter={() => show(i)} onMouseLeave={hide}>
            <button className="wc-icon-btn" aria-label={t.label} aria-describedby={tip === i ? \`tip-\${i}\` : undefined} onFocus={() => show(i, 0)} onBlur={hide}>
              <Icon name={t.icon} size={20} />
            </button>
            {tip === i && (
              <span id={\`tip-\${i}\`} role="tooltip" className="wc-tip">
                {t.label}
              </span>
            )}
          </span>
        ))}
        <span className="wc-tip-anchor is-end">
          <button ref={anchor} className="wc-btn is-tonal" aria-expanded={pop} aria-controls={popId} onClick={() => setPop((v) => !v)}>
            <Icon name="lightbulb" size={18} />새 기능
          </button>
          {pop && (
            <div id={popId} role="dialog" aria-label="새 기능 안내" className="wc-popover">
              <b>자동 저장이 켜졌어요</b>
              <p className="wc-muted">편집할 때마다 클라우드에 저장돼요. 설정에서 끌 수 있어요.</p>
              <div className="wc-row">
                <button className="wc-btn is-filled" onClick={() => (setPop(false), anchor.current?.focus())}>
                  알겠어요
                </button>
              </div>
            </div>
          )}
        </span>
      </div>
      <p className="wc-muted">아이콘에 포인터를 올리거나 Tab으로 초점을 옮기면 이름이 보여요. Tooltip에는 버튼·링크를 넣지 않아요.</p>
    </div>
  );
}

const CITIES = ['서울', '부산', '인천', '대구', '대전', '광주', '울산', '세종', '수원', '창원', '고양', '용인', '성남', '청주', '전주', '천안', '포항', '제주'];
/** 입력하며 많은 선택지를 좁혀 하나를 고른다(WAI-ARIA combobox, 목록 자동완성). */
export function Combobox() {
  const [text, setText] = useState('');
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const id = useId();
  const list = useMemo(() => CITIES.filter((c) => c.includes(text.trim())), [text]);
  const pick = (c: string) => (setValue(c), setText(c), setOpen(false));
  const key = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') (e.preventDefault(), setOpen(true), setActive((a) => Math.min(list.length - 1, open ? a + 1 : 0)));
    else if (e.key === 'ArrowUp') (e.preventDefault(), setActive((a) => Math.max(0, a - 1)));
    else if (e.key === 'Enter' && open && list[active]) (e.preventDefault(), pick(list[active]));
    else if (e.key === 'Escape') (setOpen(false), setText(value));
  };
  return (
    <div className="wc wc-combo-sample">
      <div className="ws-pop-anchor">
      <label>
        출발 도시
        <span className="wc-combo">
          <input
            className="wc-input"
            role="combobox"
            aria-expanded={open}
            aria-controls={\`\${id}-list\`}
            aria-autocomplete="list"
            aria-activedescendant={open && list[active] ? \`\${id}-\${active}\` : undefined}
            value={text}
            placeholder="도시 이름 입력"
            onChange={(e) => (setText(e.target.value), setOpen(true), setActive(0))}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 120)}
            onKeyDown={key}
          />
          <Icon name="arrow_drop_down" size={20} className="wc-combo-caret" />
        </span>
      </label>
      {open && (
        <ul id={\`\${id}-list\`} role="listbox" className="ws-pop" aria-label="도시">
          {list.map((c, i) => (
            <li key={c} id={\`\${id}-\${i}\`} role="option" aria-selected={i === active} data-value={c === value} className={'ws-opt' + (i === active ? ' is-active' : '')} onMouseDown={(e) => (e.preventDefault(), pick(c))}>
              {c}
              {c === value && <Icon name="check" size={18} className="ws-opt-end" />}
            </li>
          ))}
          {list.length === 0 && <li className="wc-pop-none wc-muted">맞는 도시가 없어요</li>}
        </ul>
      )}
      </div>
      <p className="wc-muted" role="status">
        {open ? \`\${list.length}개 도시\` : value ? \`선택: \${value}\` : '15개 이상이면 Select 대신 Combobox를 써요.'}
      </p>
    </div>
  );
}

type Row = { id: number; name: string; team: string; hours: number; status: '완료' | '진행' | '대기' };
const ROWS: Row[] = [
  { id: 1, name: '김하늘', team: '디자인', hours: 32, status: '완료' },
  { id: 2, name: '이도윤', team: '개발', hours: 41, status: '진행' },
  { id: 3, name: '박서연', team: '개발', hours: 27, status: '대기' },
  { id: 4, name: '최민준', team: '기획', hours: 36, status: '진행' },
  { id: 5, name: '정유나', team: '디자인', hours: 18, status: '완료' },
];
const COLS: { key: keyof Row; label: string; num?: boolean }[] = [
  { key: 'name', label: '이름' },
  { key: 'team', label: '팀' },
  { key: 'hours', label: '시간', num: true },
  { key: 'status', label: '상태' },
];
/** 열로 비교하고 정렬·선택한다. 정렬은 머리글 버튼, 선택은 행 체크박스. */
export function DataTable() {
  const [sort, setSort] = useState<{ key: keyof Row; asc: boolean }>({ key: 'hours', asc: false });
  const [sel, setSel] = useState<number[]>([]);
  const rows = [...ROWS].sort((a, b) => {
    const x = a[sort.key];
    const y = b[sort.key];
    const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'ko');
    return sort.asc ? r : -r;
  });
  const all = sel.length === ROWS.length;
  return (
    <div className="wc wc-table-sample">
      <div className="wc-row wc-table-bar">
        <span role="status">{sel.length ? \`\${sel.length}명 선택됨\` : \`\${ROWS.length}명\`}</span>
        <button className="wc-btn is-outline" disabled={!sel.length} onClick={() => setSel([])}>
          선택 해제
        </button>
      </div>
      <div className="wc-card is-list wc-table-wrap">
        <table className="wc-table">
          <caption className="wc-visually-hidden">
            12월 작업 시간, {COLS.find((c) => c.key === sort.key)!.label} {sort.asc ? '오름차순' : '내림차순'} 정렬
          </caption>
          <thead>
            <tr>
              <th scope="col" className="is-check">
                <input
                  type="checkbox"
                  aria-label="모두 선택"
                  checked={all}
                  ref={(el) => {
                    if (el) el.indeterminate = sel.length > 0 && !all;
                  }}
                  onChange={() => setSel(all ? [] : ROWS.map((r) => r.id))}
                />
              </th>
              {COLS.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  className={c.num ? 'is-num' : undefined}
                  aria-sort={sort.key === c.key ? (sort.asc ? 'ascending' : 'descending') : undefined}
                >
                  <button onClick={() => setSort((s) => ({ key: c.key, asc: s.key === c.key ? !s.asc : true }))}>
                    {c.label}
                    {sort.key === c.key && <Icon name={sort.asc ? 'arrow_upward' : 'arrow_downward'} size={16} />}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} aria-selected={sel.includes(r.id)}>
                <td className="is-check">
                  <input
                    type="checkbox"
                    aria-label={\`\${r.name} 선택\`}
                    checked={sel.includes(r.id)}
                    onChange={() => setSel((s) => (s.includes(r.id) ? s.filter((x) => x !== r.id) : [...s, r.id]))}
                  />
                </td>
                <th scope="row">{r.name}</th>
                <td>{r.team}</td>
                <td className="is-num">{r.hours}</td>
                <td>
                  <span className={\`wc-status is-\${r.status === '완료' ? 'done' : r.status === '진행' ? 'doing' : 'wait'}\`}>{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
`,"./common/Navigation.tsx":`import { useId, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { rovingKeyDown, useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

const ITEMS = [
  '주문 2412-0031 · 무선 이어폰',
  '주문 2412-0027 · 노트북 거치대',
  '주문 2411-0190 · 키보드',
  '반품 2411-0102 · 마우스',
  '주문 2410-0077 · 모니터 암',
];
/** 검색 진입점. 지우기 버튼, 제안 목록, 결과 개수 알림, 결과 없음 안내. */
export function SearchField({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [query, setQuery] = useState(thumb ? '주문' : '');
  const [open, setOpen] = useState(thumb);
  const [active, setActive] = useState(-1);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const matches = query ? ITEMS.filter((i) => i.includes(query)) : [];
  const keys = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && matches.length) {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(matches.length - 1, a + 1));
    } else if (e.key === 'ArrowUp' && matches.length) {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (open) setOpen(false);
      else setQuery('');
    } else if (e.key === 'Enter' && open && active >= 0) {
      e.preventDefault();
      setQuery(matches[active]);
      setOpen(false);
      setSubmitted(matches[active]);
    }
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOpen(false);
    setSubmitted(query);
  };
  const results = submitted === null ? null : ITEMS.filter((i) => i.includes(submitted));
  return (
    <div className="wc wc-search-sample">
      <form role="search" aria-label="주문 검색" className="ws-pop-anchor" onSubmit={submit}>
        <div className="wc-search">
          <Icon name="search" />
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-label="주문 검색"
            aria-expanded={open && matches.length > 0}
            aria-controls={id + 'l'}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 && open ? id + 'o' + active : undefined}
            placeholder="주문 번호, 상품명"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActive(-1);
            }}
            onKeyDown={keys}
          />
          {query && (
            <button
              type="button"
              className="wc-icon"
              aria-label="검색어 지우기"
              onClick={() => {
                setQuery('');
                setSubmitted(null);
                input.current?.focus();
              }}
            >
              <Icon name="close" size={20} />
            </button>
          )}
        </div>
        {open && matches.length > 0 && (
          <ul id={id + 'l'} role="listbox" aria-label="검색 제안" className="ws-pop">
            {matches.map((m, i) => (
              <li
                key={m}
                id={id + 'o' + i}
                role="option"
                aria-selected={i === active}
                className={'ws-opt' + (i === active ? ' is-active' : '')}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setQuery(m);
                  setOpen(false);
                  setSubmitted(m);
                }}
              >
                {m}
              </li>
            ))}
          </ul>
        )}
      </form>
      <p role="status" className="wc-muted">
        {results === null ? '' : results.length ? \`결과 \${results.length}건\` : ''}
      </p>
      {results !== null && results.length === 0 && (
        <div className="wc-empty is-compact">
          <strong>"{submitted}"에 맞는 주문이 없어요</strong>
          <p>주문 번호의 숫자만 입력하거나 기간 필터를 해제해 보세요.</p>
          <button
            className="wc-btn is-tonal"
            onClick={() => {
              setQuery('');
              setSubmitted(null);
            }}
          >
            검색어 지우기
          </button>
        </div>
      )}
    </div>
  );
}

/** 자주 쓰지 않는 동작을 접어 둔다. 파괴적 동작은 맨 아래 구분. */
export function Menu({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [open, setOpen] = useState(thumb);
  const [last, setLast] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open && !thumb, close, { trap: false });
  const run = (label: string) => {
    setLast(label);
    close();
  };
  const items: { label: string; key?: string; danger?: boolean; disabled?: boolean }[] = [
    { label: '이름 바꾸기', key: 'F2' },
    { label: '복제', key: 'Ctrl+D' },
    { label: '공유 링크 복사' },
    { label: '보관함으로 이동', disabled: true },
    { label: '삭제', key: 'Del', danger: true },
  ];
  return (
    <div className="wc wc-menu-sample">
      <div className="ws-pop-anchor">
      <div className="wc-card">
        <span>
          <Icon name="table_chart" /> 2026 예산안.xlsx
        </span>
        <button
          ref={trigger}
          className="wc-icon-btn"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={id}
          aria-label="파일 동작 더보기"
          onClick={() => setOpen(!open)}
        >
          <Icon name="more_vert" />
        </button>
      </div>
      {open && (
        <div
          className="ws-pop is-end"
          ref={ref}
          onKeyDown={(e) => {
            onKeyDown(e);
            rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' });
          }}
        >
          <ul role="menu" id={id} aria-label="파일 동작">
            {items.map((item) => (
              <li role="none" key={item.label}>
                {item.danger && <hr className="ws-opt-sep" aria-hidden="true" />}
                <button role="menuitem" className={'ws-opt' + (item.danger ? ' is-danger' : '')} disabled={item.disabled} onClick={() => run(item.label)}>
                  <span>{item.label}</span>
                  {item.key && <kbd>{item.key}</kbd>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
      <p role="status" className="wc-muted">
        {last && \`실행: \${last}\`}
      </p>
    </div>
  );
}

const TABS = [
  { label: '정보', body: '무선 이어폰 · 최대 30시간 재생 · 생활 방수.' },
  { label: '리뷰 128', body: '평균 4.6점. "통화 품질이 좋아요."' },
  { label: '문의', body: '배송은 결제 다음 날 출발해요.' },
  { label: '교환·반품', body: '받은 날부터 7일 안에 신청할 수 있어요.' },
];
/** 같은 대상의 관점 2~6개를 화면 이동 없이 전환한다. */
export function Tabs() {
  const id = useId();
  const [index, setIndex] = useState(0);
  return (
    <div className="wc wc-tabs-sample">
      <div className="wc-card is-list">
        <div
          role="tablist"
          aria-label="상품 상세"
          className="wc-tablist"
          onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="tab"]', onMove: (el) => el.click() })}
        >
          {TABS.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              id={id + 't' + i}
              aria-controls={id + 'p'}
              aria-selected={i === index}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={id + 'p'} aria-labelledby={id + 't' + index} tabIndex={0} className="wc-tabpanel">
          {TABS[index].body}
        </div>
      </div>
    </div>
  );
}

const STEPS = ['계정', '프로필', '알림', '확인'];
/** 순서 있는 여러 단계 흐름. 다음으로 갈 때 현재 단계를 검증하고, 완료한 단계로 돌아갈 수 있다. */
export function Wizard({ compact = false }: { thumb?: boolean; compact?: boolean } = {}) {
  const id = useId();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [notify, setNotify] = useState(true);
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (n: number) => {
    setStep(n);
    setError('');
    requestAnimationFrame(() => heading.current?.focus());
  };
  const next = () => {
    if (step === 0 && !/.+@.+\\..+/.test(email)) return setError('이메일 형식을 확인해 주세요.');
    if (step === 1 && !name.trim()) return setError('이름을 입력해 주세요.');
    setDone((d) => (d.includes(step) ? d : [...d, step]));
    if (step === STEPS.length - 1) {
      setFinished(true);
      return;
    }
    go(step + 1);
  };
  return (
    <div className={'wc wc-wizard-sample' + (compact ? ' is-compact' : '')}>
      {compact ? (
        <p className="wc-step-compact" aria-hidden="true">
          {step + 1}/{STEPS.length}단계 · {STEPS[step]}
        </p>
      ) : null}
      <ol className="wc-steps" aria-label="가입 단계">
        {STEPS.map((s, i) => {
          const state = i === step ? 'current' : done.includes(i) ? 'complete' : 'upcoming';
          return (
            <li key={s} className={'is-' + state} aria-current={i === step ? 'step' : undefined}>
              <button
                disabled={state === 'upcoming'}
                onClick={() => go(i)}
                aria-label={\`\${i + 1}단계 \${s}, \${state === 'complete' ? '완료' : state === 'current' ? '진행 중' : '예정'}\`}
              >
                <span aria-hidden="true">{state === 'complete' ? <Icon name="check" size={18} /> : i + 1}</span>
                <small aria-hidden="true">{s}</small>
              </button>
            </li>
          );
        })}
      </ol>
      {finished ? (
        <div className="wc-card" role="status">
          <strong>가입을 마쳤어요.</strong>
          <p>{email} 으로 확인 메일을 보냈어요.</p>
        </div>
      ) : (
        <section aria-labelledby={id + 'h'} className="wc-card">
          <h3 id={id + 'h'} tabIndex={-1} ref={heading}>
            {STEPS[step]}
          </h3>
          {step === 0 && (
            <label>
              이메일{' '}
              <input
                className="wc-input"
                type="email"
                value={email}
                aria-invalid={!!error}
                aria-describedby={error ? id + 'e' : undefined}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          )}
          {step === 1 && (
            <label>
              이름{' '}
              <input
                className="wc-input"
                value={name}
                aria-invalid={!!error}
                aria-describedby={error ? id + 'e' : undefined}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}
          {step === 2 && (
            <label>
              <input type="checkbox" checked={notify} onChange={() => setNotify(!notify)} /> 새 소식 알림 받기
            </label>
          )}
          {step === 3 && (
            <dl>
              <dt>이메일</dt>
              <dd>{email}</dd>
              <dt>이름</dt>
              <dd>{name}</dd>
              <dt>알림</dt>
              <dd>{notify ? '받음' : '받지 않음'}</dd>
            </dl>
          )}
          {error && (
            <p id={id + 'e'} className="wc-error">
              {error}
            </p>
          )}
          <div className="wc-row wc-wizard-actions">
            <button className="wc-btn is-text" onClick={() => go(step - 1)} disabled={step === 0}>
              이전
            </button>
            <button className="wc-btn is-filled" onClick={next}>
              {step === STEPS.length - 1 ? '가입하기' : '다음'}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
`,"./common/Plus.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import './common.css';
import './plus.css';

/*
 * WSDS 1.2.0 명세 가운데 일반 앱용 14종의 공통 예제.
 * 날짜와 값은 고정한 예시다. 색은 --ws-* 의미 색만 쓴다.
 */
type P = { thumb?: boolean };

const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const TODAY = new Date(2026, 11, 22);
const EVENTS: Record<string, string[]> = {
  '2026-12-3': ['N4 동사 복습'],
  '2026-12-10': ['모의시험', '오답 정리'],
  '2026-12-22': ['단어 20개', '스터디 모임'],
  '2026-12-25': ['쉬는 날'],
  '2027-1-4': ['새 단어장 시작'],
};
const keyOf = (d: Date) => \`\${d.getFullYear()}-\${d.getMonth() + 1}-\${d.getDate()}\`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** 월 격자 + 고른 날의 목록. 화살표는 하루·한 주, Page Up/Down 은 한 달. */
export function Calendar({ thumb = false }: P = {}) {
  const [day, setDay] = useState(TODAY);
  const grid = useRef<HTMLDivElement>(null);
  const move = (next: Date, focus = false) => {
    setDay(next);
    if (focus) requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
  };
  const month = (n: number) => {
    const last = new Date(day.getFullYear(), day.getMonth() + n + 1, 0).getDate();
    return new Date(day.getFullYear(), day.getMonth() + n, Math.min(day.getDate(), last));
  };
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const next = step ? addDays(day, step) : e.key === 'PageUp' ? month(-1) : e.key === 'PageDown' ? month(1) : null;
    if (!next) return;
    e.preventDefault();
    move(next, true);
  };
  const first = new Date(day.getFullYear(), day.getMonth(), 1);
  const start = addDays(first, -first.getDay());
  const weeks = Math.ceil((first.getDay() + new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate()) / 7);
  const list = EVENTS[keyOf(day)] ?? [];
  return (
    <div className="wc pl">
      <div className="wc-card pl-cal">
        <div className="pl-head">
          <button className="wc-icon-btn pl-icon" aria-label="이전 달" onClick={() => move(month(-1))}><Icon name="chevron_left" /></button>
          <h3 aria-live="polite">{day.getFullYear()}년 {day.getMonth() + 1}월</h3>
          <button className="wc-icon-btn pl-icon" aria-label="다음 달" onClick={() => move(month(1))}><Icon name="chevron_right" /></button>
        </div>
        <div ref={grid} role="grid" aria-label={\`\${day.getMonth() + 1}월 달력\`} onKeyDown={onKey}>
          <div role="row" className="pl-week">{DOW.map((d) => <span key={d} role="columnheader">{d}</span>)}</div>
          {Array.from({ length: weeks }, (_, w) => (
            <div role="row" className="pl-week" key={w}>
              {DOW.map((_, i) => {
                const d = addDays(start, w * 7 + i);
                const n = EVENTS[keyOf(d)]?.length ?? 0;
                const on = keyOf(d) === keyOf(day);
                const today = keyOf(d) === keyOf(TODAY);
                return (
                  <button key={i} role="gridcell" aria-selected={on} tabIndex={on ? 0 : -1} data-today={today || undefined} data-out={d.getMonth() !== day.getMonth() || undefined}
                    aria-label={\`\${d.getMonth() + 1}월 \${d.getDate()}일 \${DOW[i]}요일\${today ? ', 오늘' : ''}\${n ? \`, 일정 \${n}개\` : ''}\`} onClick={() => move(d)}>
                    {d.getDate()}
                    <i aria-hidden="true">{'•'.repeat(Math.min(n, 3))}</i>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {!thumb && (
        <section aria-live="polite">
          <h4>{day.getMonth() + 1}월 {day.getDate()}일</h4>
          {list.length ? <ul className="pl-plain">{list.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="wc-muted">일정이 없어요.</p>}
        </section>
      )}
    </div>
  );
}

/** 두 손잡이가 서로 넘지 않는 범위. 기본 range 두 개라 키보드가 그대로 된다. */
export function RangeSlider(_: P = {}) {
  const [lo, setLo] = useState(3);
  const [hi, setHi] = useState(7);
  const [last, setLast] = useState<'lo' | 'hi'>('hi');
  return (
    <div className="wc pl">
      <fieldset className="wc-card pl-range" style={{ '--lo': (lo - 1) / 9, '--hi': (hi - 1) / 9 } as CSSProperties}>
        <div className="pl-head"><legend>난이도</legend><output>{lo}~{hi}단계</output></div>
        <div className="pl-range-track">
          <input type="range" min={1} max={10} value={lo} aria-label="최소 난이도" aria-valuetext={\`\${lo}단계\`} data-top={last === 'lo' || undefined}
            onChange={(e) => { setLast('lo'); setLo(Math.min(Number(e.target.value), hi)); }} />
          <input type="range" min={1} max={10} value={hi} aria-label="최대 난이도" aria-valuetext={\`\${hi}단계\`} data-top={last === 'hi' || undefined}
            onChange={(e) => { setLast('hi'); setHi(Math.max(Number(e.target.value), lo)); }} />
        </div>
        <div className="pl-head wc-muted" aria-hidden="true"><span>1</span><span>10</span></div>
      </fieldset>
    </div>
  );
}

const mmss = (s: number) => \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
const spoken = (s: number) => \`\${s >= 60 ? \`\${Math.floor(s / 60)}분 \` : ''}\${s % 60}초\`;

/** 끝나는 시각과 비교하는 카운트다운. 매초 읽지 않고 상태가 바뀔 때만 알린다. */
export function Timer({ thumb = false }: P = {}) {
  const total = 90;
  const [left, setLeft] = useState(thumb ? 62 : total);
  const [end, setEnd] = useState<number | null>(null);
  const [say, setSay] = useState('');
  useEffect(() => {
    if (end === null) return;
    const tick = setInterval(() => {
      const next = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) { setEnd(null); setSay('시간이 끝났어요.'); }
    }, 200);
    return () => clearInterval(tick);
  }, [end]);
  const running = end !== null;
  const toggle = () => {
    if (running) { setEnd(null); setSay(\`일시정지, \${spoken(left)} 남음\`); return; }
    const from = left || total;
    setLeft(from);
    setEnd(Date.now() + from * 1000);
    setSay('시작했어요.');
  };
  const state = left === 0 ? '끝' : running ? (left <= 10 ? '곧 끝나요' : '진행 중') : left === total ? '준비' : '일시정지';
  return (
    <div className="wc pl">
      <div className="wc-card pl-timer">
        <div role="timer" aria-label="집중 타이머" aria-live="off" className="pl-ring" data-ending={left <= 10 || undefined} style={{ '--v': left / total } as CSSProperties}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" pathLength={1} /><circle cx="50" cy="50" r="45" pathLength={1} className="is-on" /></svg>
          <strong aria-label={spoken(left)}>{mmss(left)}</strong>
          <span>{state}</span>
        </div>
        <div className="wc-row pl-center">
          <button className="wc-btn is-filled" onClick={toggle}><Icon name={running ? 'pause' : 'play_arrow'} size={20} filled />{running ? '일시정지' : left === 0 ? '다시 시작' : '시작'}</button>
          <button className="wc-btn is-text" disabled={!running && left === total} onClick={() => { setEnd(null); setLeft(total); setSay('처음으로 돌렸어요.'); }}>처음으로</button>
        </div>
        <span className="wc-visually-hidden" role="status">{say}</span>
      </div>
    </div>
  );
}

const MINUTES = Array.from({ length: 80 }, (_, i) => [0, 12, 0, 25, 40, 8, 18, 0, 33, 22, 5][(i * 7 + (i >> 2)) % 11]);
const levelOf = (m: number) => (m === 0 ? 0 : m < 10 ? 1 : m < 20 ? 2 : m < 30 ? 3 : 4);

/** 12주 × 7일. 전체가 탭 한 칸이고 화살표로 하루씩 옮긴다. */
export function Heatmap(_: P = {}) {
  const [at, setAt] = useState(79);
  const days = MINUTES.filter(Boolean).length;
  const date = addDays(TODAY, at - 79);
  const text = \`\${date.getMonth() + 1}월 \${date.getDate()}일, \${MINUTES[at] ? \`\${MINUTES[at]}분\` : '기록 없음'}\`;
  const go = (n: number) => setAt((v) => Math.max(0, Math.min(79, v + n)));
  return (
    <div className="wc pl">
      <div className="wc-card pl-heat">
        <h3>학습 기록</h3>
        <p>최근 12주 동안 {days}일 학습했어요.</p>
        <div className="pl-heat-grid" role="slider" tabIndex={0} aria-label="날짜별 학습 시간" aria-valuemin={1} aria-valuemax={80} aria-valuenow={at + 1} aria-valuetext={text}
          onKeyDown={(e) => {
            const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
            if (step) { e.preventDefault(); go(step); }
          }}>
          {MINUTES.map((m, i) => <i key={i} data-level={levelOf(m)} data-on={i === at || undefined} onClick={() => setAt(i)} />)}
        </div>
        <div className="pl-head">
          <button className="wc-icon-btn pl-icon" aria-label="이전 날" onClick={() => go(-1)}><Icon name="chevron_left" /></button>
          <strong>{text}</strong>
          <button className="wc-icon-btn pl-icon" aria-label="다음 날" disabled={at === 79} onClick={() => go(1)}><Icon name="chevron_right" /></button>
        </div>
        <p className="pl-legend wc-muted"><span>0분</span>{[0, 1, 2, 3, 4].map((l) => <i key={l} data-level={l} aria-hidden="true" />)}<span>30분 이상</span></p>
      </div>
    </div>
  );
}

/** 소리 재생 조작. 카탈로그에서는 소리 파일 없이 위치만 흐른다. */
export function AudioPlayer({ thumb = false }: P = {}) {
  const total = 48;
  const [at, setAt] = useState(thumb ? 17 : 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState('1');
  const [script, setScript] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setAt((v) => Math.min(total, v + Number(speed) / 4)), 250);
    return () => clearInterval(id);
  }, [playing, speed]);
  useEffect(() => { if (at >= total) setPlaying(false); }, [at]);
  const seek = (n: number) => setAt((v) => Math.max(0, Math.min(total, v + n)));
  const s = Math.floor(at);
  return (
    <div className="wc pl">
      <section className="wc-card pl-audio" aria-label="듣기 3번">
        <h3>듣기 3번. 역에서 길 묻기</h3>
        <input type="range" min={0} max={total} value={s} aria-label="재생 위치" aria-valuetext={\`\${spoken(s)} / \${spoken(total)}\`} onChange={(e) => setAt(Number(e.target.value))} />
        <div className="pl-head wc-muted"><span>{mmss(s)}</span><span>{mmss(total)}</span></div>
        <div className="wc-row pl-center">
          <button className="wc-icon-btn pl-icon" aria-label="10초 뒤로" onClick={() => seek(-10)}><Icon name="replay_10" /></button>
          <button className="pl-play" aria-label={playing ? '일시정지' : '재생'} onClick={() => { if (at >= total) setAt(0); setPlaying(!playing); }}><Icon name={playing ? 'pause' : 'play_arrow'} size={32} filled /></button>
          <button className="wc-icon-btn pl-icon" aria-label="10초 앞으로" onClick={() => seek(10)}><Icon name="forward_10" /></button>
        </div>
        <div className="pl-head">
          <label className="pl-select">속도<select className="ws-select" value={speed} onChange={(e) => setSpeed(e.target.value)}>{['0.75', '1', '1.25', '1.5'].map((x) => <option key={x} value={x}>{x}배</option>)}</select></label>
          <button className="wc-btn is-text" aria-expanded={script} onClick={() => setScript(!script)}>대본 {script ? '접기' : '보기'}</button>
        </div>
        {script && <p lang="ja">すみません、駅はどこですか。まっすぐ行って、右です。</p>}
      </section>
    </div>
  );
}

type Msg = { id: number; me?: boolean; text: string; time: string; failed?: boolean };

/** 같은 사람이 이어 말하면 이름을 한 번만 쓴다. 실패한 말은 남기고 다시 보내기를 둔다. */
export function ChatBubble(_: P = {}) {
  const [list, setList] = useState<Msg[]>([
    { id: 1, text: '오늘 몇 시에 모일까요?', time: '오후 2:10' },
    { id: 2, text: '저는 7시 이후가 좋아요.', time: '오후 2:10' },
    { id: 3, me: true, text: '7시 반 어때요?', time: '오후 2:12' },
    { id: 4, me: true, text: '장소는 지난번 카페로 해요.', time: '오후 2:13', failed: true },
  ]);
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    setList([...list, { id: list.length + 1, me: true, text: text.trim(), time: '방금' }]);
    setText('');
  };
  return (
    <div className="wc pl pl-chat">
      <ol role="log" aria-label="민지와 나눈 대화" className="pl-plain">
        {list.map((m, i) => (
          <li key={m.id} data-me={m.me || undefined}>
            {list[i - 1]?.me !== m.me || i === 0 ? <b className={m.me ? 'wc-visually-hidden' : undefined}>{m.me ? '나' : '민지'}</b> : <b className="wc-visually-hidden">{m.me ? '나' : '민지'}</b>}
            <p>{m.text}</p>
            {m.failed ? (
              <button className="wc-btn is-text pl-fail" onClick={() => setList(list.map((x) => (x.id === m.id ? { ...x, failed: false, time: '방금' } : x)))}>
                <Icon name="error" size={18} /> 보내지 못했어요. 다시 보내기
              </button>
            ) : <small className="wc-muted">{m.time}</small>}
          </li>
        ))}
      </ol>
      <form className="pl-send" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="메시지" placeholder="메시지 입력" />
        <button className="wc-icon-btn pl-icon" aria-label="보내기" disabled={!text.trim()}><Icon name="send" /></button>
      </form>
    </div>
  );
}

const CARDS = [
  { front: '咲く', back: '꽃이 피다', read: 'さく', ex: '桜が咲いた。 벚꽃이 피었다.' },
  { front: '迷う', back: '헤매다, 망설이다', read: 'まよう', ex: '道に迷った。 길을 헤맸다.' },
  { front: '届く', back: '닿다, 도착하다', read: 'とどく', ex: '荷物が届いた。 짐이 도착했다.' },
];

/** 누르면 뒤집히고, 뒤집은 다음에만 스스로 평가한다. 숨은 면은 보조기술에도 없다. */
export function FlashCard({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [back, setBack] = useState(thumb);
  const [known, setKnown] = useState(0);
  const card = useRef<HTMLButtonElement>(null);
  const c = CARDS[at];
  const grade = (ok: boolean) => {
    setKnown(known + (ok ? 1 : 0));
    setAt((at + 1) % CARDS.length);
    setBack(false);
    card.current?.focus();
  };
  return (
    <div className="wc pl pl-flash">
      <p className="wc-muted" role="status">{at + 1} / {CARDS.length} · 외운 단어 {known}개</p>
      <button ref={card} className="pl-card" data-back={back || undefined} onClick={() => setBack(!back)}>
        <span key={String(back)} className="pl-face">
          {back ? <><strong>{c.back}</strong><span lang="ja">{c.read}</span><span className="wc-muted">{c.ex}</span></> : <><strong className="is-big" lang="ja">{c.front}</strong><span className="wc-muted">눌러서 뜻 보기</span></>}
        </span>
      </button>
      <div className="pl-two">
        <button className="wc-btn is-outline" disabled={!back} onClick={() => grade(false)}>다시 볼래요</button>
        <button className="wc-btn is-filled" disabled={!back} onClick={() => grade(true)}>알아요</button>
      </div>
    </div>
  );
}

const TILES = [
  { name: '학습 시간', value: '42', unit: '분', delta: 12, base: '지난주보다', line: [3, 4, 3, 6, 5, 8, 9] },
  { name: '정답률', value: '86', unit: '%', delta: -3, base: '지난주보다', line: [9, 8, 9, 7, 8, 7, 6] },
  { name: '외운 단어', value: '128', unit: '개', delta: 20, base: '지난달보다', line: [1, 2, 4, 5, 6, 8, 9] },
  { name: '연속 학습', value: '', unit: '', delta: 0, base: '', line: [] },
];

/** 큰 숫자 + 단위 + 비교 기준. 값이 없으면 0 대신 글자로 알린다. */
export function StatTile(_: P = {}) {
  return (
    <div className="wc pl">
      <dl className="pl-tiles">
        {TILES.map((t) => (
          <div key={t.name} className="wc-card">
            <dt>{t.name}</dt>
            {t.value ? (
              <dd>
                <strong>{t.value}<small>{t.unit}</small></strong>
                <span data-down={t.delta < 0 || undefined}><span aria-hidden="true">{t.delta < 0 ? '▼' : '▲'} {Math.abs(t.delta)}{t.unit}</span><span className="wc-visually-hidden">{t.base} {Math.abs(t.delta)}{t.unit} {t.delta < 0 ? '줄었어요' : '늘었어요'}</span></span>
                <span className="wc-muted" aria-hidden="true">{t.base}</span>
                <svg viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden="true"><polyline points={t.line.map((v, i) => \`\${i * 10},\${20 - v * 2}\`).join(' ')} /></svg>
              </dd>
            ) : <dd className="wc-muted">기록 없음</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}

const PLANS = [
  { id: 'month', name: '월간', price: '2,900원', per: '1개월마다 자동 갱신', items: ['광고 제거', '모든 단어장'] },
  { id: 'year', name: '연간', price: '19,000원', per: '1년마다 자동 갱신', items: ['광고 제거', '모든 단어장', '오프라인 음성'], best: true },
  { id: 'life', name: '평생', price: '49,000원', per: '한 번만 결제', items: ['광고 제거', '모든 단어장', '오프라인 음성'] },
];

/** 라디오 카드. 미리 고르지 않고, 버튼에 고른 이름과 가격을 다시 적는다. */
export function PlanPicker({ thumb = false }: P = {}) {
  const [on, setOn] = useState(thumb ? 'year' : '');
  const [say, setSay] = useState('');
  const name = useId();
  const plan = PLANS.find((p) => p.id === on);
  return (
    <div className="wc pl">
      <fieldset className="pl-plans">
        <legend>요금제</legend>
        {PLANS.map((p) => (
          <label key={p.id} className="wc-card" data-on={on === p.id || undefined}>
            <input type="radio" name={name} checked={on === p.id} onChange={() => { setOn(p.id); setSay(''); }} />
            <span className="pl-plan">
              <span className="pl-head"><b>{p.name}</b>{p.best && <em>추천</em>}</span>
              <strong>{p.price}</strong>
              <span className="wc-muted">{p.per}</span>
              <span className="pl-items">{p.items.map((x) => <span key={x}><Icon name="check" size={18} />{x}</span>)}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <button className="wc-btn is-filled is-wide" disabled={!plan} onClick={() => setSay('예시 화면이라 결제하지 않아요.')}>{plan ? \`\${plan.name} \${plan.price} 결제하기\` : '요금제를 골라 주세요'}</button>
      <p className="wc-muted">구독은 스토어의 구독 관리에서 언제든 해지할 수 있어요.</p>
      <p className="wc-muted" role="status">{say}</p>
    </div>
  );
}

/** 손잡이 끌기와 위·아래 버튼이 같은 일을 한다. 옮기면 순서를 알리고 되돌릴 수 있다. */
export function ReorderList(_: P = {}) {
  const [items, setItems] = useState(['N5 기초 한자', 'N4 동사', '계절 단어', '여행 회화']);
  const [before, setBefore] = useState<string[] | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const list = useRef<HTMLOListElement>(null);
  const move = (from: number, to: number, focus?: string) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    setBefore(items);
    setItems(next);
    setSay(\`\${items[from]}, \${items.length}개 중 \${to + 1}번째로 옮겼어요.\`);
    if (focus) requestAnimationFrame(() => {
      const li = list.current?.children[to];
      (li?.querySelector<HTMLButtonElement>(\`[data-dir="\${focus}"]:not(:disabled)\`) ?? li?.querySelector<HTMLButtonElement>('button:not(:disabled)'))?.focus();
    });
  };
  return (
    <div className="wc pl">
      <h3>학습 순서</h3>
      <ol ref={list} className="wc-card is-list pl-plain pl-reorder">
        {items.map((x, i) => (
          <li key={x} data-drag={drag === i || undefined} onDragOver={(e) => { if (drag !== null) e.preventDefault(); }} onDrop={(e) => { e.preventDefault(); if (drag !== null) move(drag, i); setDrag(null); }}>
            <span className="pl-grip" draggable aria-hidden="true" onDragStart={(e) => { e.dataTransfer.setData('text/plain', x); setDrag(i); }} onDragEnd={() => setDrag(null)}><Icon name="drag_indicator" /></span>
            <span>{x}</span>
            <button className="wc-icon-btn pl-icon" data-dir="up" aria-label={\`\${x} 위로 이동\`} disabled={i === 0} onClick={() => move(i, i - 1, 'up')}><Icon name="arrow_upward" size={20} /></button>
            <button className="wc-icon-btn pl-icon" data-dir="down" aria-label={\`\${x} 아래로 이동\`} disabled={i === items.length - 1} onClick={() => move(i, i + 1, 'down')}><Icon name="arrow_downward" size={20} /></button>
          </li>
        ))}
      </ol>
      <div className="pl-head"><span className="wc-muted" role="status">{say}</span>{before && <button className="wc-btn is-text" onClick={() => { setItems(before); setBefore(null); setSay('되돌렸어요.'); }}>되돌리기</button>}</div>
    </div>
  );
}

const MAKE: { icon: IconName; label: string }[] = [{ icon: 'edit', label: '직접 입력' }, { icon: 'photo_camera', label: '사진으로 추가' }, { icon: 'upload_file', label: '파일 가져오기' }];

/** 누르면 라벨이 있는 동작이 펼쳐지는 대표 버튼. */
export function SpeedDial({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(thumb);
  const [say, setSay] = useState('');
  const id = useId();
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, () => setOpen(false), { trap: false });
  return (
    <div className="wc pl pl-dial">
      <h3>단어장</h3>
      <p className="wc-muted" role="status">{say || '오른쪽 아래 버튼으로 단어를 추가해요.'}</p>
      {open && <div className="pl-dim" onClick={() => setOpen(false)} />}
      <div className="pl-dial-box">
        {open && (
          <div ref={ref} id={id} role="menu" aria-label="단어 추가" onKeyDown={(e) => { onKeyDown(e); rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' }); }}>
            {MAKE.map((m) => <button key={m.label} role="menuitem" onClick={() => { setOpen(false); setSay(\`\${m.label} 화면으로 이동해요.\`); }}><Icon name={m.icon} />{m.label}</button>)}
          </div>
        )}
        <button className="pl-fab" aria-label={open ? '닫기' : '단어 추가'} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'add'} /></button>
      </div>
    </div>
  );
}

const PEOPLE = ['민지', '준호', '유나', '서준', '하린', '도윤', '지우'];

/** 겹친 이니셜 + "+N". 전체가 버튼 하나이고 누르면 이름 목록을 연다. */
export function AvatarGroup({ thumb = false }: P = {}) {
  const [open, setOpen] = useState(false);
  const show = 4;
  const rest = PEOPLE.length - show;
  return (
    <div className="wc pl">
      <div className="wc-card pl-people">
        <h3>주말 스터디</h3>
        <button className="pl-avatars" aria-expanded={open} aria-label={\`참여자 \${PEOPLE.length}명: \${PEOPLE.slice(0, show).join(', ')} 외 \${rest}명\`} onClick={() => setOpen(!open)}>
          {PEOPLE.slice(0, show).map((p, i) => <span key={p} data-tone={i}>{p.slice(0, 1)}</span>)}
          <span className="is-more">+{rest}</span>
        </button>
        {open && !thumb ? <ul className="pl-plain">{PEOPLE.map((p) => <li key={p}>{p}</li>)}</ul> : <p className="wc-muted">{PEOPLE.length}명이 함께해요. 누르면 모두 보여요.</p>}
      </div>
    </div>
  );
}

const RULES: [string, (s: string) => boolean][] = [['10자 이상', (s) => s.length >= 10], ['숫자나 기호 포함', (s) => /[^A-Za-z가-힣\\s]/.test(s)], ['이메일과 다르게', (s) => s.length > 0 && !s.includes('minji')]];

/** 조건을 먼저 보이고 채울 때마다 글자로 바꾼다. 붙여넣기를 막지 않는다. */
export function PasswordField({ thumb = false }: P = {}) {
  const [text, setText] = useState(thumb ? 'spring-1234' : '');
  const [show, setShow] = useState(false);
  const id = useId();
  const met = RULES.filter(([, f]) => f(text)).length;
  return (
    <div className="wc pl">
      <div className="wc-card pl-pass">
        <label htmlFor={id}>새 비밀번호</label>
        <div className="pl-field">
          <input id={id} type={show ? 'text' : 'password'} autoComplete="new-password" autoCapitalize="none" spellCheck={false} value={text} aria-describedby={\`\${id}-r\`} onChange={(e) => setText(e.target.value)} />
          <button className="wc-icon-btn pl-icon" aria-label="비밀번호 보기" aria-pressed={show} onClick={() => setShow(!show)}><Icon name={show ? 'visibility_off' : 'visibility'} /></button>
        </div>
        <ul id={\`\${id}-r\`} className="pl-plain">
          {RULES.map(([t, f]) => <li key={t} data-ok={f(text) || undefined}><Icon name={f(text) ? 'check_circle' : 'radio_button_unchecked'} size={20} filled={f(text)} />{t}<span className="wc-visually-hidden">{f(text) ? ', 충족' : ', 아직'}</span></li>)}
        </ul>
        <p role="status">{!text ? '' : met < 3 ? \`조건 \${3 - met}개가 남았어요.\` : text.length >= 14 ? '강도: 강함' : '강도: 보통. 더 길면 안전해요.'}</p>
      </div>
    </div>
  );
}

const REACT = [{ e: '👍', n: '좋아요', c: 12 }, { e: '🎉', n: '축하해요', c: 4 }, { e: '💪', n: '힘내요', c: 2 }, { e: '👀', n: '보고 있어요', c: 0 }, { e: '❤️', n: '사랑해요', c: 0 }];

/** 누르면 붙고 다시 누르면 빠지는 반응. 0이면 사라지고 추가 목록에서 다시 고른다. */
export function ReactionBar({ thumb = false }: P = {}) {
  const [mine, setMine] = useState<string[]>(['축하해요']);
  const [open, setOpen] = useState(thumb);
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open && !thumb, () => setOpen(false), { trap: false });
  const toggle = (n: string) => setMine((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]));
  const shown = REACT.map((r) => ({ ...r, c: r.c + (mine.includes(r.n) ? 1 : 0) }));
  return (
    <div className="wc pl">
      <article className="wc-card pl-post">
        <b>준호</b>
        <p>30일 연속 학습 성공했어요!</p>
        <div className="wc-row" role="group" aria-label="반응">
          {shown.filter((r) => r.c > 0).map((r) => <button key={r.n} className="pl-react" aria-pressed={mine.includes(r.n)} aria-label={\`\${r.n} \${r.c}개\`} onClick={() => toggle(r.n)}><span aria-hidden="true">{r.e}</span>{r.c}</button>)}
          <button className="pl-react" aria-label="반응 추가" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="add_reaction" size={20} /></button>
        </div>
        {open && (
          <div ref={ref} className="pl-pick" role="group" aria-label="반응 고르기" onKeyDown={(e) => { onKeyDown(e); rovingKeyDown(e, { selector: 'button' }); }}>
            {REACT.map((r) => <button key={r.n} aria-label={r.n} aria-pressed={mine.includes(r.n)} onClick={() => { toggle(r.n); setOpen(false); }}>{r.e}</button>)}
          </div>
        )}
      </article>
    </div>
  );
}
`,"./common/Selection.tsx":`import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

/** 즉시 반영되는 켜기/끄기. 레이블은 상태가 아니라 설정 이름. */
export function Switch() {
  const id = useId();
  const [values, setValues] = useState({ notify: true, dark: false, sync: true });
  const [pending, setPending] = useState(false);
  const rows: { key: keyof typeof values; label: string; hint: string; disabled?: boolean }[] = [
    { key: 'notify', label: '알림', hint: '새 댓글과 멘션을 알려요.' },
    { key: 'dark', label: '어두운 화면', hint: '바로 적용돼요.' },
    { key: 'sync', label: '자동 동기화', hint: '관리자가 켜 두었어요.', disabled: true },
  ];
  const toggle = (key: keyof typeof values) => {
    if (key === 'notify') {
      setPending(true);
      setTimeout(() => {
        setValues((v) => ({ ...v, notify: !v.notify }));
        setPending(false);
      }, 500);
      return;
    }
    setValues((v) => ({ ...v, [key]: !v[key] }));
  };
  return (
    <div className="wc wc-switch-sample">
      <div className="wc-card is-list wc-settings">
        {rows.map((row) => (
          <div className="wc-setting" key={row.key}>
            <div>
              <span id={id + row.key}>{row.label}</span>
              <small>{row.hint}</small>
            </div>
            <button
              role="switch"
              className="wc-switch"
              aria-checked={values[row.key]}
              aria-labelledby={id + row.key}
              aria-busy={row.key === 'notify' && pending}
              disabled={row.disabled || (row.key === 'notify' && pending)}
              onClick={() => toggle(row.key)}
            >
              <span aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 고른 뒤 제출할 때 반영하는 여러 개(Checkbox)·하나(Radio). */
export function CheckRadio() {
  const id = useId();
  const toppings = ['양파', '피클', '할라피뇨', '치즈 추가'];
  const [picked, setPicked] = useState<string[]>(['피클']);
  const [delivery, setDelivery] = useState('standard');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState(false);
  const all = picked.length === toppings.length;
  const some = picked.length > 0 && !all;
  return (
    <form
      className="wc wc-check-sample"
      onSubmit={(e) => {
        e.preventDefault();
        setError(!agree);
      }}
    >
      <fieldset className="wc-card">
        <legend>추가 재료 (여러 개)</legend>
        <label>
          <input
            type="checkbox"
            checked={all}
            ref={(el) => {
              if (el) el.indeterminate = some;
            }}
            onChange={() => setPicked(all ? [] : toppings)}
          />
          모두 선택
        </label>
        {toppings.map((t) => (
          <label key={t} className="is-nested">
            <input type="checkbox" checked={picked.includes(t)} onChange={() => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))} />
            {t}
          </label>
        ))}
      </fieldset>
      <fieldset className="wc-card">
        <legend>배송 방법 (하나)</legend>
        {[
          ['standard', '일반 배송 · 무료'],
          ['express', '빠른 배송 · 3,000원'],
          ['pickup', '매장 픽업'],
        ].map(([v, l]) => (
          <label key={v}>
            <input type="radio" name={id + 'd'} value={v} checked={delivery === v} onChange={() => setDelivery(v)} />
            {l}
          </label>
        ))}
      </fieldset>
      <label className={error ? 'is-invalid' : ''}>
        <input
          type="checkbox"
          checked={agree}
          aria-invalid={error}
          aria-describedby={error ? id + 'e' : undefined}
          onChange={() => {
            setAgree(!agree);
            setError(false);
          }}
        />
        주문 내용을 확인했어요 (필수)
      </label>
      {error && (
        <p id={id + 'e'} className="wc-error">
          주문 내용 확인에 체크해 주세요.
        </p>
      )}
      <button type="submit" className="wc-btn is-filled">
        주문하기
      </button>
    </form>
  );
}

const COUNTRIES = ['대한민국', '일본', '미국', '영국', '독일', '프랑스', '캐나다', '호주', '싱가포르', '베트남', '태국', '대만'];
/** 8개 이상 선택지에서 하나. 접힌 상태로 현재 값을 보인다. 모바일은 아래에서 올라오는 목록. */
export function Picker({ thumb = false, sheet = false }: { thumb?: boolean; sheet?: boolean } = {}) {
  const id = useId();
  const [value, setValue] = useState('대한민국');
  const [open, setOpen] = useState(thumb);
  const [active, setActive] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open && !thumb, close, { trap: sheet, initialFocus: '[aria-selected="true"]' });
  const choose = (c: string) => {
    setValue(c);
    close();
  };
  const keys = (e: KeyboardEvent<HTMLUListElement>) => {
    const n = COUNTRIES.length;
    let next = active;
    if (e.key === 'ArrowDown') next = Math.min(n - 1, active + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, active - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(COUNTRIES[active]);
      return;
    } else if (e.key.length === 1) {
      const i = COUNTRIES.findIndex((c) => c.startsWith(e.key));
      if (i >= 0) next = i;
    } else return;
    e.preventDefault();
    setActive(next);
    (e.currentTarget.children[next] as HTMLElement)?.scrollIntoView({ block: 'nearest' });
  };
  return (
    <div className={'wc wc-picker-sample' + (sheet ? ' is-sheet' : '')}>
      <span id={id + 'l'}>배송 국가</span>
      <div className={sheet ? undefined : 'ws-pop-anchor'}>
      <button
        ref={trigger}
        className="ws-select wc-picker-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={id + 'l ' + id + 'v'}
        onClick={() => {
          setActive(COUNTRIES.indexOf(value));
          setOpen(!open);
        }}
      >
        <span id={id + 'v'}>{value}</span>
        <Icon name="arrow_drop_down" />
      </button>
      {open && (
        <div className={sheet ? 'wc-picker-pop' : 'ws-pop'} ref={ref} onKeyDown={onKeyDown}>
          {sheet && (
            <div className="wc-sheet-head">
              <strong>배송 국가</strong>
              <button className="wc-btn is-text" onClick={close}>
                닫기
              </button>
            </div>
          )}
          <ul role="listbox" aria-labelledby={id + 'l'} tabIndex={0} aria-activedescendant={id + 'o' + active} onKeyDown={keys}>
            {COUNTRIES.map((c, i) => (
              <li key={c} id={id + 'o' + i} role="option" aria-selected={c === value} data-value={c === value} className={'ws-opt' + (i === active ? ' is-active' : '')} onClick={() => choose(c)}>
                {c}
                {c === value && <Icon name="check" size={18} className="ws-opt-end" />}
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
    </div>
  );
}

/** 끌어서 대략적인 값을 고른다. 정확한 값은 옆 숫자 입력으로. */
export function Slider() {
  const id = useId();
  const [volume, setVolume] = useState(60);
  const [min, setMin] = useState(20000);
  const [max, setMax] = useState(80000);
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v || 0));
  return (
    <div className="wc wc-slider-sample">
      <div className="wc-card">
        <div className="wc-slider-field">
          <label htmlFor={id}>음량</label>
          <input
            className="wc-range"
            id={id}
            type="range"
            min={0}
            max={100}
            value={volume}
            aria-valuetext={volume + '퍼센트'}
            onChange={(e) => setVolume(+e.target.value)}
            style={{ ['--fill' as string]: volume + '%' }}
          />
          <output htmlFor={id}>{volume}%</output>
        </div>
      </div>
      <fieldset className="wc-card">
        <legend>가격 범위 (원)</legend>
        <div className="wc-row">
          <input
            className="wc-range"
            type="range"
            aria-label="최소 가격"
            min={0}
            max={100000}
            step={5000}
            value={min}
            style={{ ['--fill' as string]: min / 1000 + '%' }}
            onChange={(e) => setMin(clamp(+e.target.value, 0, max))}
          />
          <input
            className="wc-range"
            type="range"
            aria-label="최대 가격"
            min={0}
            max={100000}
            step={5000}
            value={max}
            style={{ ['--fill' as string]: max / 1000 + '%' }}
            onChange={(e) => setMax(clamp(+e.target.value, min, 100000))}
          />
        </div>
        <div className="wc-row">
          <input
            className="wc-input"
            type="number"
            aria-label="최소 가격 직접 입력"
            inputMode="numeric"
            value={min}
            step={1000}
            onChange={(e) => setMin(clamp(+e.target.value, 0, max))}
          />
          <span aria-hidden="true">~</span>
          <input
            className="wc-input"
            type="number"
            aria-label="최대 가격 직접 입력"
            inputMode="numeric"
            value={max}
            step={1000}
            onChange={(e) => setMax(clamp(+e.target.value, min, 100000))}
          />
        </div>
      </fieldset>
    </div>
  );
}
`,"./common/Settings.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import './common.css';

/*
 * WSDS 0.1.8 설정 템플릿(docs/04-patterns/settings-template.md): 표시 언어 · 화면 테마 · 글꼴.
 * 구성과 문구는 flutter-shared MobileSettingsPage(칸지결)를 따른다.
 */

const LANGS_FEW = [
  ['ko', '한국어'],
  ['ja', '日本語'],
  ['en', 'English'],
];
const LANGS_MANY = [...LANGS_FEW, ['zh-Hans', '简体中文'], ['es', 'Español'], ['vi', 'Tiếng Việt']];

// flutter-shared light_color.dart 의 12가지 라이트 색상(저장 id 고정).
const LIGHT_COLORS: [string, string, string][] = [
  ['kanji', '초록', '#365F4C'],
  ['forest', '숲', '#244D3F'],
  ['deep_green', '짙은 초록', '#1E4537'],
  ['earth', '흙', '#2F4A3A'],
  ['teal', '청록', '#1E5560'],
  ['navy', '남색', '#1F3B5C'],
  ['indigo', '남보라', '#2A2F5B'],
  ['plum', '자두', '#4B2E4F'],
  ['wine', '와인', '#5A1F2E'],
  ['brick', '벽돌', '#8A3B2B'],
  ['charcoal', '차콜', '#2F363F'],
  ['slate', '회청색', '#52677A'],
];

const FONTS = {
  system: 'system-ui, sans-serif',
  pretendard: "Pretendard, 'Pretendard JP', system-ui, sans-serif",
  'pretendard-jp': "'Pretendard JP', system-ui, sans-serif",
};

type Mode = 'system' | 'light' | 'dark';
type Style = 'standard' | 'eink' | 'contrast';

function Radio({ name, value, checked, label, onChange }: { name: string; value: string; checked: boolean; label: string; onChange: (v: string) => void }) {
  return (
    <label className="wc-line wc-choice">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} />
      <span>{label}</span>
    </label>
  );
}

/** 표시 언어(3개 이하 라디오 · 4개 이상 드롭다운) → 화면 테마(3개 라디오 + 옵션 더보기) → 글꼴(시스템 서체 · Pretendard). 바꾸면 즉시 적용. */
export function SettingsTemplate({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [many, setMany] = useState(false);
  const [lang, setLang] = useState('system');
  const [mode, setMode] = useState<Mode>('system');
  const [style, setStyle] = useState<Style>('standard');
  const [color, setColor] = useState('kanji');
  const [font, setFont] = useState<'system' | 'pretendard'>('pretendard');
  const dialog = useRef<HTMLDialogElement>(null);
  const langs = many ? LANGS_MANY : LANGS_FEW;
  useEffect(() => {
    if (!langs.some(([code]) => code === lang)) setLang('system');
  }, [langs, lang]);
  const family = font === 'system' ? FONTS.system : lang === 'ja' ? FONTS['pretendard-jp'] : FONTS.pretendard;
  // E Ink·고대비를 켜면 라디오는 그 방식의 밝기를 따라 표시만 바뀐다.
  const shownMode: Mode = style === 'eink' ? 'light' : style === 'contrast' ? 'dark' : mode;
  const colorOk = style === 'standard' && shownMode !== 'dark';
  const swatch = LIGHT_COLORS.find(([c]) => c === color)![2];
  return (
    <div className="wc wc-setpage" style={{ fontFamily: family, '--wc-accent': swatch } as CSSProperties}>
      <section className="wc-card is-list" aria-labelledby={\`\${id}-l\`}>
        <h3 id={\`\${id}-l\`} className="wc-set-head">
          표시 언어
        </h3>
        {many ? (
          <label className="wc-line wc-set-row">
            <span>언어</span>
            <select className="ws-select" value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="system">기기 언어 따르기</option>
              {langs.map(([code, name]) => (
                <option key={code} value={code} lang={code}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div role="radiogroup" aria-labelledby={\`\${id}-l\`}>
            <Radio name={\`\${id}-lang\`} value="system" checked={lang === 'system'} label="기기 언어 따르기" onChange={setLang} />
            {langs.map(([code, name]) => (
              <Radio key={code} name={\`\${id}-lang\`} value={code} checked={lang === code} label={name} onChange={setLang} />
            ))}
          </div>
        )}
      </section>

      <section className="wc-card is-list" aria-labelledby={\`\${id}-t\`}>
        <h3 id={\`\${id}-t\`} className="wc-set-head">
          화면 테마
        </h3>
        <div role="radiogroup" aria-labelledby={\`\${id}-t\`}>
          {(
            [
              ['system', '시스템 설정 따라가기'],
              ['light', '라이트'],
              ['dark', '다크'],
            ] as [Mode, string][]
          ).map(([v, label]) => (
            <Radio
              key={v}
              name={\`\${id}-mode\`}
              value={v}
              checked={shownMode === v}
              label={label}
              onChange={(x) => {
                setMode(x as Mode);
                setStyle('standard');
              }}
            />
          ))}
        </div>
        <div className="wc-set-more">
          <button className="wc-btn is-text" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            옵션 더보기
          </button>
        </div>
      </section>

      <section className="wc-card is-list" aria-labelledby={\`\${id}-f\`}>
        <h3 id={\`\${id}-f\`} className="wc-set-head">
          글꼴
        </h3>
        <div role="radiogroup" aria-labelledby={\`\${id}-f\`}>
          <Radio name={\`\${id}-font\`} value="system" checked={font === 'system'} label="시스템 서체" onChange={(v) => setFont(v as 'system')} />
          <Radio name={\`\${id}-font\`} value="pretendard" checked={font === 'pretendard'} label="Pretendard" onChange={(v) => setFont(v as 'pretendard')} />
        </div>
        <p className="wc-set-preview" aria-label="글꼴 미리보기">
          가나다 ABC あいう 漢字 123
        </p>
        <p className="wc-muted wc-set-note">
          {font === 'pretendard' ? (lang === 'ja' ? 'Pretendard JP 사용 중' : 'Pretendard · 한자는 Pretendard JP로 표시') : '기기 기본 글꼴'}. 어느 글꼴이든
          없는 글자(부수 등)는 대체 글꼴로 표시해요.
        </p>
      </section>

      {!thumb && (
        <label className="wc-row wc-muted">
          <input type="checkbox" checked={many} onChange={(e) => setMany(e.target.checked)} />
          예시: 지원 언어 6개인 앱(드롭다운으로 바뀜)
        </label>
      )}

      <dialog ref={dialog} className="wc-set-dialog" aria-labelledby={\`\${id}-d\`}>
        <h3 id={\`\${id}-d\`}>화면 테마 옵션</h3>
        {(
          [
            ['eink', 'e-ink'],
            ['contrast', '고대비'],
          ] as [Style, string][]
        ).map(([v, label]) => (
          <label key={v} className="wc-set-switch">
            <span>{label}</span>
            <input type="checkbox" role="switch" checked={style === v} onChange={(e) => setStyle(e.target.checked ? v : 'standard')} />
          </label>
        ))}
        <hr />
        <fieldset disabled={!colorOk}>
          <legend>색상 팔레트</legend>
          <div className="wc-swatches">
            {LIGHT_COLORS.map(([c, name, hex]) => (
              <button
                key={c}
                className="wc-swatch"
                style={{ background: hex }}
                aria-label={c === 'kanji' ? \`\${name} (기본)\` : name}
                aria-pressed={color === c}
                onClick={() => setColor(c)}
              >
                {color === c && <Icon name="check" size={18} />}
              </button>
            ))}
          </div>
          {!colorOk && <p className="wc-muted">라이트 모드에만 적용됩니다. e-ink·고대비에서는 사용할 수 없습니다.</p>}
        </fieldset>
        <form method="dialog" className="wc-row wc-set-actions">
          <button className="wc-btn is-text">닫기</button>
        </form>
      </dialog>
    </div>
  );
}
`,"./common/Structure.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';

/*
 * WSDS 0.1.7 명세(Text field, Textarea, Breadcrumb, Pagination, Accordion, Badge·Icon button, Skeleton, Tag, Carousel)의 공통 예제.
 * 모양은 common.css 의 플랫폼 변수(.ww/.wm/.wn/.wx)를 따른다.
 */

const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

/** 라벨은 늘 위에 보이고, 오류는 칸을 떠날 때 검사해 고치는 즉시 지운다. 여러 줄은 글자 수를 보인다. */
export function FormFields() {
  const id = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('mina@');
  const [touched, setTouched] = useState({ name: false, email: true });
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [memo, setMemo] = useState('');
  const [sent, setSent] = useState(false);
  const limit = 120;
  const nameErr = touched.name && !name.trim() ? '이름을 입력해 주세요.' : '';
  const emailErr = touched.email && !EMAIL.test(email) ? '이메일 형식이 아니에요. 예: mina@example.com' : '';
  const over = memo.length > limit;
  const submit = () => {
    setTouched({ name: true, email: true });
    setSent(!!name.trim() && EMAIL.test(email) && !over);
  };
  return (
    <form className="wc wc-form" noValidate onSubmit={(e) => (e.preventDefault(), submit())}>
      <div className="wc-field">
        <label htmlFor={\`\${id}-n\`}>이름 (필수)</label>
        <input
          id={\`\${id}-n\`}
          className="wc-input"
          value={name}
          autoComplete="name"
          aria-invalid={!!nameErr}
          aria-describedby={\`\${id}-ne\`}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        />
        <span id={\`\${id}-ne\`} className="wc-error">
          {nameErr && <Icon name="error" size={16} />}
          {nameErr}
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={\`\${id}-e\`}>이메일 (필수)</label>
        <input
          id={\`\${id}-e\`}
          className="wc-input"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          aria-invalid={!!emailErr}
          aria-describedby={\`\${id}-ee\`}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        <span id={\`\${id}-ee\`} className="wc-error">
          {emailErr && <Icon name="error" size={16} />}
          {emailErr}
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={\`\${id}-p\`}>비밀번호</label>
        <span className="wc-affix">
          <input
            id={\`\${id}-p\`}
            className="wc-input"
            type={show ? 'text' : 'password'}
            autoComplete="new-password"
            value={pw}
            aria-describedby={\`\${id}-ph\`}
            onChange={(e) => setPw(e.target.value)}
          />
          <button
            type="button"
            className="wc-icon-btn"
            aria-label={show ? '비밀번호 숨기기' : '비밀번호 보기'}
            aria-pressed={show}
            onClick={() => setShow(!show)}
          >
            <Icon name={show ? 'visibility_off' : 'visibility'} size={20} />
          </button>
        </span>
        <span id={\`\${id}-ph\`} className="wc-muted">
          8자 이상, 숫자 포함
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={\`\${id}-m\`}>문의 내용</label>
        <textarea
          id={\`\${id}-m\`}
          className="wc-input wc-textarea"
          rows={3}
          value={memo}
          aria-invalid={over}
          aria-describedby={\`\${id}-mc\`}
          onChange={(e) => setMemo(e.target.value)}
        />
        <span id={\`\${id}-mc\`} className={over ? 'wc-error wc-count' : 'wc-muted wc-count'}>
          {over ? \`\${memo.length - limit}자 넘었어요 · \` : ''}
          {memo.length} / {limit}
        </span>
      </div>
      <div className="wc-row">
        <button className="wc-btn is-filled">보내기</button>
        <span role="status" className="wc-muted">
          {sent ? '보냈어요.' : ''}
        </span>
      </div>
    </form>
  );
}

/** 3단계 이상에서만. 길면 가운데를 … 로 접고, 현재 위치는 링크가 아니다. */
export function Breadcrumb({ path = false }: { thumb?: boolean; path?: boolean } = {}) {
  const all = ['내 드라이브', '디자인', '2026', '앱 리뉴얼', '화면 시안', '설정 화면'];
  const [cut, setCut] = useState(true);
  const [at, setAt] = useState(all.length - 1);
  const trail = all.slice(0, at + 1);
  const shown = cut && trail.length > 4 ? [trail[0], '…', ...trail.slice(-2)] : trail;
  return (
    <div className="wc">
      <nav aria-label="현재 위치" className={path ? 'wc-crumbs is-path' : 'wc-crumbs'}>
        <ol>
          {shown.map((name, i) => {
            const last = i === shown.length - 1;
            return (
              <li key={name + i}>
                {name === '…' ? (
                  <button className="wc-crumb" aria-label={\`숨긴 단계 \${trail.length - 3}개 보기\`} onClick={() => setCut(false)}>
                    …
                  </button>
                ) : last ? (
                  <span aria-current="page">{name}</span>
                ) : (
                  <button className="wc-crumb" onClick={() => (setAt(all.indexOf(name)), setCut(true))}>
                    {path && <Icon name="folder" size={16} />}
                    {name}
                  </button>
                )}
                {!last && <Icon name="chevron_right" size={16} />}
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="wc-card">
        <h3 className="wc-title">{trail[trail.length - 1]}</h3>
        <p className="wc-muted">{at < all.length - 1 ? \`하위 항목 \${all.length - 1 - at}단계가 더 있어요.\` : '파일 12개'}</p>
        {at < all.length - 1 && (
          <button className="wc-btn is-text" onClick={() => setAt(at + 1)}>
            {all[at + 1]} 열기
          </button>
        )}
      </div>
    </div>
  );
}

function pages(cur: number, total: number): (number | '…')[] {
  const set = new Set([1, total, cur - 1, cur, cur + 1].filter((n) => n >= 1 && n <= total));
  const list = [...set].sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  list.forEach((n, i) => {
    if (i && n - list[i - 1] > 1) out.push('…');
    out.push(n);
  });
  return out;
}

/** 현재 쪽 앞뒤와 처음·끝만 보이고, 쪽을 바꾸면 목록 맨 위로 초점을 옮긴다. simple 은 이전·다음과 "3 / 13". */
export function Pagination({ simple = false }: { thumb?: boolean; simple?: boolean } = {}) {
  const total = 248;
  const per = 20;
  const last = Math.ceil(total / per);
  const [cur, setCur] = useState(3);
  const head = useRef<HTMLHeadingElement>(null);
  const go = (n: number) => {
    setCur(n);
    head.current?.focus();
  };
  const from = (cur - 1) * per + 1;
  const rows = Array.from({ length: 4 }, (_, i) => from + i);
  return (
    <div className="wc">
      <section className="wc-card is-list" aria-labelledby="wc-pg-h">
        <h3 id="wc-pg-h" ref={head} tabIndex={-1} className="wc-line wc-title">
          검색 결과 {from}–{Math.min(from + per - 1, total)} / {total}
        </h3>
        {rows.map((n) => (
          <div key={n} className="wc-line">
            <Icon name="description" size={20} />
            <span>회의록 #{n}</span>
            <span className="wc-muted">12월</span>
          </div>
        ))}
      </section>
      <nav aria-label="페이지" className="wc-pager">
        <button className="wc-icon-btn" aria-label="이전 페이지" disabled={cur === 1} onClick={() => go(cur - 1)}>
          <Icon name="chevron_left" size={20} />
        </button>
        {simple ? (
          <span className="wc-muted">
            {cur} / {last}
          </span>
        ) : (
          pages(cur, last).map((p, i) =>
            p === '…' ? (
              <span key={'e' + i} className="wc-muted" aria-hidden="true">
                …
              </span>
            ) : (
              <button key={p} className="wc-page" aria-current={p === cur ? 'page' : undefined} aria-label={\`\${p}페이지\`} onClick={() => go(p)}>
                {p}
              </button>
            ),
          )
        )}
        <button className="wc-icon-btn" aria-label="다음 페이지" disabled={cur === last} onClick={() => go(cur + 1)}>
          <Icon name="chevron_right" size={20} />
        </button>
      </nav>
    </div>
  );
}

/** 머리 전체가 버튼. 접혀도 요약 값을 보이고, single 은 하나만 펼친다. */
export function Accordion({ multiple = false }: { thumb?: boolean; multiple?: boolean } = {}) {
  const items = [
    { id: 'sync', title: '동기화', summary: 'Wi-Fi에서만', body: '모바일 데이터에서도 동기화하면 사진 원본은 제외하고 목록만 먼저 받아요.' },
    { id: 'backup', title: '백업 주기', summary: '매일 새벽 3시', body: '충전 중이고 화면이 꺼져 있을 때만 백업해요. 마지막 백업: 오늘 03:12.' },
    { id: 'advanced', title: '고급 설정', summary: '기본값', body: '캐시 크기, 로그 수집, 실험 기능을 바꿀 수 있어요. 바꾸기 전에 백업을 권장해요.' },
  ];
  const [open, setOpen] = useState<string[]>(['backup']);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : multiple ? [...o, id] : [id]));
  return (
    <div className="wc">
      <div className="wc-card is-list">
        {items.map((it) => {
          const on = open.includes(it.id);
          return (
            <div key={it.id} className="wc-acc">
              <h3>
                <button className="wc-acc-head" aria-expanded={on} aria-controls={\`wc-acc-\${it.id}\`} onClick={() => toggle(it.id)}>
                  <span>{it.title}</span>
                  <span className="wc-muted">{it.summary}</span>
                  <Icon name="keyboard_arrow_down" size={20} />
                </button>
              </h3>
              <div id={\`wc-acc-\${it.id}\`} className="wc-acc-body" hidden={!on}>
                {it.body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** 아이콘 버튼은 이름(aria-label)과 데스크톱 툴팁을 갖고, 배지 개수는 버튼 이름에 합쳐 읽힌다. 0 이면 숨기고 99 넘으면 99+. */
export function BadgeIcons() {
  const [mail, setMail] = useState(5);
  const [bell, setBell] = useState(128);
  const [fav, setFav] = useState(false);
  const label = (n: number) => (n > 99 ? '99+' : String(n));
  return (
    <div className="wc">
      <div className="wc-card wc-row wc-toolbar" role="toolbar" aria-label="받은 편지함 도구">
        <button className="wc-icon-btn wc-badged" aria-label={mail ? \`메일, 읽지 않음 \${mail}개\` : '메일'} title="메일" onClick={() => setMail(0)}>
          <Icon name="mail" size={22} />
          {mail > 0 && (
            <span className="wc-badge" aria-hidden="true">
              {label(mail)}
            </span>
          )}
        </button>
        <button className="wc-icon-btn wc-badged" aria-label={bell ? \`알림, 새 항목 \${label(bell)}개\` : '알림'} title="알림" onClick={() => setBell(0)}>
          <Icon name="notifications" size={22} />
          {bell > 0 && (
            <span className="wc-badge" aria-hidden="true">
              {label(bell)}
            </span>
          )}
        </button>
        <button className="wc-icon-btn wc-badged" aria-label="업데이트 있음" title="업데이트">
          <Icon name="update" size={22} />
          <span className="wc-badge is-dot" aria-hidden="true" />
        </button>
        <span className="wc-spacer" />
        <button className={fav ? 'wc-icon-btn is-on' : 'wc-icon-btn'} aria-label="즐겨찾기" aria-pressed={fav} title="즐겨찾기" onClick={() => setFav(!fav)}>
          <Icon name="star" size={22} filled={fav} />
        </button>
        <button className="wc-icon-btn is-filled" aria-label="새 메일 쓰기" title="새 메일 쓰기">
          <Icon name="edit" size={22} />
        </button>
      </div>
      <ul className="wc-card is-list" aria-label="받은 편지함">
        {['디자인 리뷰 일정', '12월 정산 안내'].map((t, i) => (
          <li key={t} className="wc-line">
            <span>{t}</span>
            {i === 0 && <span className="wc-badge is-status">새로</span>}
          </li>
        ))}
      </ul>
      <button className="wc-btn is-text" onClick={() => (setMail(5), setBell(128))}>
        배지 다시 보기
      </button>
    </div>
  );
}

/** 300ms 안에 끝나면 보이지 않고, 최종 내용과 같은 크기로 그린다. 10초가 넘으면 다시 시도로 바꾼다. */
export function SkeletonList({ thumb = false }: { thumb?: boolean } = {}) {
  const [state, setState] = useState<'loading' | 'done' | 'failed'>('loading');
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (thumb || state !== 'loading') return;
    const t = setTimeout(() => setState(slow ? 'failed' : 'done'), slow ? 3000 : 1600);
    return () => clearTimeout(t);
  }, [state, slow, thumb]);
  const people = [
    ['김민아', '디자인 · 서울'],
    ['박도윤', '개발 · 부산'],
    ['이서준', '기획 · 원격'],
  ];
  return (
    <div className="wc">
      <section className="wc-card is-list" aria-busy={state === 'loading'} aria-label="팀원">
        {state === 'failed' ? (
          <div className="wc-line">
            <span>불러오지 못했어요.</span>
            <button className="wc-btn is-text" onClick={() => (setSlow(false), setState('loading'))}>
              다시 시도
            </button>
          </div>
        ) : (
          people.map(([n, m]) => (
            <div key={n} className="wc-line">
              {state === 'loading' ? (
                <>
                  <span className="wc-sk is-avatar" aria-hidden="true" />
                  <span className="wc-sk-lines" aria-hidden="true">
                    <span className="wc-sk" style={{ width: '40%' }} />
                    <span className="wc-sk" style={{ width: '65%' }} />
                  </span>
                </>
              ) : (
                <>
                  <span className="wc-avatar-i">{n[0]}</span>
                  <span>
                    <b>{n}</b>
                    <br />
                    <span className="wc-muted">{m}</span>
                  </span>
                </>
              )}
            </div>
          ))
        )}
      </section>
      <span role="status" className="wc-visually-hidden">
        {state === 'loading' ? '불러오는 중' : ''}
      </span>
      <div className="wc-row">
        <button className="wc-btn is-outline" onClick={() => (setSlow(false), setState('loading'))}>
          다시 불러오기
        </button>
        <button className="wc-btn is-text" onClick={() => (setSlow(true), setState('loading'))}>
          느린 응답 흉내
        </button>
      </div>
    </div>
  );
}

/** 입력 태그는 Enter·쉼표로 더하고 지우기 버튼·Backspace로 지운다. 표시 태그는 누르지 않는다. */
export function TagInput() {
  const id = useId();
  const [tags, setTags] = useState(['디자인', '모바일', '접근성']);
  const [text, setText] = useState('');
  const add = () => {
    const v = text.trim().replace(/,$/, '');
    if (v && !tags.includes(v)) setTags([...tags, v]);
    setText('');
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add();
    } else if (e.key === 'Backspace' && !text && tags.length) setTags(tags.slice(0, -1));
  };
  return (
    <div className="wc">
      <div className="wc-field">
        <label htmlFor={id}>태그</label>
        <div className="wc-input wc-tagbox">
          <ul className="wc-tags" aria-label="추가한 태그">
            {tags.map((t) => (
              <li key={t} className="wc-tag">
                {t}
                <button aria-label={\`\${t} 태그 지우기\`} onClick={() => setTags(tags.filter((x) => x !== t))}>
                  <Icon name="close" size={14} />
                </button>
              </li>
            ))}
          </ul>
          <input id={id} value={text} placeholder="입력 후 Enter" aria-describedby={\`\${id}-h\`} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} />
        </div>
        <span id={\`\${id}-h\`} className="wc-muted">
          Enter나 쉼표로 추가, Backspace로 마지막 태그 삭제
        </span>
      </div>
      <article className="wc-card">
        <h3 className="wc-title">앱 리뉴얼 시안 v3</h3>
        <ul className="wc-tags" aria-label="분류">
          {tags.map((t) => (
            <li key={t} className="wc-tag is-display">
              {t}
            </li>
          ))}
          <li className="wc-tag is-status">검토 중</li>
        </ul>
      </article>
    </div>
  );
}

/** 다음 항목 일부가 보여 넘길 수 있음을 알린다. 자동 넘김 없음, 버튼과 화살표 키로도 이동. */
export function Carousel() {
  const items: [string, string, IconName][] = [
    ['기초 한자 50', '하루 10분, 5일 과정', 'menu_book'],
    ['자주 틀리는 맞춤법', '퀴즈 30문제', 'spellcheck'],
    ['집중 타이머', '25분 + 5분 휴식', 'timer'],
    ['오늘의 복습', '어제 틀린 12개', 'history'],
    ['단어장 만들기', '내 단어 모으기', 'bookmark_add'],
  ];
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 200;
    el.scrollBy({ left: dir * (w + 12), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 200;
    setAt(Math.round(el.scrollLeft / (w + 12)));
  };
  return (
    <div className="wc">
      <section className="wc-carousel" aria-roledescription="carousel" aria-label="추천 학습">
        <div className="wc-row">
          <h3 className="wc-title">추천 학습</h3>
          <span className="wc-spacer" />
          <button className="wc-icon-btn" aria-label="이전" disabled={at === 0} onClick={() => scroll(-1)}>
            <Icon name="chevron_left" size={20} />
          </button>
          <button className="wc-icon-btn" aria-label="다음" disabled={at >= items.length - 2} onClick={() => scroll(1)}>
            <Icon name="chevron_right" size={20} />
          </button>
        </div>
        <ul ref={track} className="wc-track" onScroll={onScroll}>
          {items.map(([t, s, icon], i) => (
            <li key={t} className="wc-slide" aria-roledescription="slide" aria-label={\`\${i + 1} / \${items.length}\`}>
              <button className="wc-card wc-slide-card">
                <Icon name={icon} size={28} />
                <b>{t}</b>
                <span className="wc-muted">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
`,"./common/Templates.tsx":`import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './templates.css';

/*
 * WSDS 1.1.0 화면 템플릿 8종(design-system docs/04-patterns/screen-templates.md).
 * 컴포넌트를 한 화면에 어떻게 조합하는지 보여 준다. 화면마다 상태를 바꾸고 나쁜 예와 비교할 수 있다.
 * 넓은 화면에서는 같은 구성 요소를 옆 칸으로 옮긴다(@container ws).
 */

export type TemplateState = 'normal' | 'loading' | 'empty' | 'error';
type Props = { thumb?: boolean };
type View = { state: TemplateState; retry: () => void; reset: () => void };

const STATE_NAMES: Record<TemplateState, string> = { normal: '정상', loading: '로딩', empty: '빈 상태', error: '오류' };

/** 예제 조작 줄 + 화면. 조작 줄은 설명용이며 실제 앱 화면에는 없다. */
function Template({
  thumb,
  states,
  why,
  good,
  bad,
}: Props & { states: TemplateState[]; why: string[]; good: (view: View) => ReactNode; bad: () => ReactNode }) {
  const [state, setState] = useState<TemplateState>('normal');
  const [wrong, setWrong] = useState(false);
  const back = () => setState('normal');
  return (
    <div className="wc tp">
      {!thumb && (
        <div className="tp-tools">
          <label>
            상태
            <select className="ws-select" aria-label="상태" value={state} disabled={wrong} onChange={(e) => setState(e.target.value as TemplateState)}>
              {states.map((s) => (
                <option key={s} value={s}>
                  {STATE_NAMES[s]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <input type="checkbox" checked={wrong} onChange={(e) => setWrong(e.target.checked)} />
            나쁜 예 보기
          </label>
        </div>
      )}
      {wrong && (
        <div className="tp-why" role="note" aria-label="나쁜 예인 이유">
          <Icon name="cancel" size={20} />
          <ul>
            {why.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="tp-screen" data-example={wrong ? 'bad' : 'good'}>
        {wrong ? bad() : good({ state, retry: back, reset: back })}
      </div>
    </div>
  );
}

function Bar({ title, back, children }: { title: string; back?: boolean; children?: ReactNode }) {
  return (
    <header className="tp-bar">
      {back && <IconButton icon="arrow_back" label="뒤로" />}
      <h3>{title}</h3>
      {children}
    </header>
  );
}

function IconButton({ icon, label, pressed, onClick }: { icon: IconName; label: string; pressed?: boolean; onClick?: () => void }) {
  return (
    <button type="button" className="wc-icon-btn" aria-label={label} aria-pressed={pressed} onClick={onClick}>
      <Icon name={icon} filled={pressed} />
    </button>
  );
}

function Row({ title, note, icon, trailing }: { title: string; note?: string; icon?: IconName; trailing?: ReactNode }) {
  return (
    <li>
      <button type="button" className="tp-row">
        {icon && <Icon name={icon} />}
        <span className="tp-row-text">
          {title}
          {note && <small>{note}</small>}
        </span>
        {trailing ?? <Icon name="chevron_right" size={20} />}
      </button>
    </li>
  );
}

/** 내용 자리를 미리 잡는 로딩. 상태는 한 번만 알린다. */
function Loading({ rows = 4, label }: { rows?: number; label: string }) {
  return (
    <div role="status">
      <span className="wc-visually-hidden">{label} 불러오는 중</span>
      <ul className="tp-list" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <li key={i} className="tp-skeleton">
            <i />
            <i />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Message({ icon, title, text, action, onAction }: { icon: IconName; title: string; text: string; action: string; onAction: () => void }) {
  return (
    <div className="tp-message" role="status">
      <Icon name={icon} size={40} />
      <h4>{title}</h4>
      <p className="wc-muted">{text}</p>
      <button type="button" className="wc-btn is-tonal" onClick={onAction}>
        {action}
      </button>
    </div>
  );
}

const Failed = ({ what, retry }: { what: string; retry: () => void }) => (
  <Message icon="cloud_off" title={\`\${what} 불러오지 못했어요\`} text="연결을 확인한 뒤 다시 시도해 주세요." action="다시 시도" onAction={retry} />
);

const Meter = ({ value, label }: { value: number; label: string }) => (
  <div className="tp-meter" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <i style={{ width: \`\${value}%\` }} />
  </div>
);

const TABS: [IconName, string][] = [
  ['home', '홈'],
  ['menu_book', '학습'],
  ['bar_chart', '기록'],
  ['settings', '설정'],
];

/** 1. 홈: 지금 할 일 하나를 크게, 나머지는 목록으로. */
export function HomeTemplate({ thumb }: Props) {
  const [tab, setTab] = useState('홈');
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'empty', 'error']}
      why={['카드가 모두 같은 크기라 무엇부터 할지 알 수 없다.', '주 버튼이 네 개라 주 동작이 없는 것과 같다.']}
      good={({ state, retry, reset }) => (
        <div className="tp-nav-layout">
          <div className="tp-main">
            <Bar title="오늘의 단어">
              <IconButton icon="search" label="검색" />
            </Bar>
            <div className="tp-body">
              {state === 'loading' && <Loading label="오늘 할 일을" />}
              {state === 'error' && <Failed what="오늘 할 일을" retry={retry} />}
              {state === 'empty' && (
                <Message icon="menu_book" title="아직 학습을 시작하지 않았어요" text="단어장을 고르면 여기에 오늘 할 일이 보여요." action="단어장 고르기" onAction={reset} />
              )}
              {state === 'normal' && (
                <>
                  <section className="wc-card tp-hero" aria-label="이어서 학습">
                    <span className="wc-muted">기초 단어 · 2장</span>
                    <h4>인사말 이어서 보기</h4>
                    <Meter value={60} label="2장 진도" />
                    <span className="wc-muted">20개 중 12개</span>
                    <button type="button" className="wc-btn is-filled is-wide">
                      이어서 학습
                    </button>
                  </section>
                  <section aria-label="다른 할 일">
                    <h4 className="tp-section">다른 할 일</h4>
                    <ul className="tp-list">
                      <Row icon="refresh" title="복습" note="오늘 8개" />
                      <Row icon="bookmark" title="북마크" note="24개" />
                      <Row icon="quiz" title="짧은 시험" note="약 3분" />
                    </ul>
                  </section>
                </>
              )}
            </div>
          </div>
          <nav className="tp-nav" aria-label="주요 화면">
            {TABS.map(([icon, label]) => (
              <button key={label} type="button" aria-current={tab === label ? 'page' : undefined} onClick={() => setTab(label)}>
                <Icon name={icon} filled={tab === label} />
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
      bad={() => (
        <>
          <Bar title="홈" />
          <div className="tp-body tp-bad-grid">
            {['학습', '복습', '북마크', '시험'].map((name) => (
              <section key={name} className="wc-card">
                <h4>{name}</h4>
                <button type="button" className="wc-btn is-filled">
                  시작
                </button>
              </section>
            ))}
          </div>
        </>
      )}
    />
  );
}

const WORDS = [
  { word: '약속', kind: '명사', level: '기초' },
  { word: '걷다', kind: '동사', level: '기초' },
  { word: '고요하다', kind: '형용사', level: '중급' },
  { word: '나누다', kind: '동사', level: '중급' },
  { word: '바람', kind: '명사', level: '기초' },
];
const KINDS = ['명사', '동사', '형용사'];

/** 2. 목록과 필터: 조건은 칩으로 보이고, 결과 수와 초기화를 함께 둔다. */
export function ListTemplate({ thumb }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const shown = WORDS.filter((w) => (!picked.length || picked.includes(w.kind)) && w.word.includes(query.trim()));
  const clear = () => {
    setPicked([]);
    setQuery('');
  };
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'empty', 'error']}
      why={['조건 세 개가 드롭다운 안에 숨어 지금 무엇으로 거르는지 안 보인다.', '바꿀 때마다 두 번 이상 눌러야 하고, 결과 수와 초기화가 없다.']}
      good={({ state, retry, reset }) => (
        <>
          <Bar title="단어장">
            <IconButton icon="add" label="단어 추가" />
          </Bar>
          <div className="tp-body">
            <label className="tp-search">
              <Icon name="search" />
              <span className="wc-visually-hidden">단어 찾기</span>
              <input type="search" placeholder="단어 찾기" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="tp-chips" role="group" aria-label="품사">
              {KINDS.map((kind) => {
                const on = picked.includes(kind);
                return (
                  <button key={kind} type="button" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((k) => k !== kind) : [...picked, kind])}>
                    {on && <Icon name="check" size={16} />}
                    {kind}
                  </button>
                );
              })}
            </div>
            {state === 'loading' && <Loading rows={5} label="단어를" />}
            {state === 'error' && <Failed what="단어를" retry={retry} />}
            {state === 'empty' && (
              <Message icon="bookmark_add" title="아직 저장한 단어가 없어요" text="학습 중에 북마크를 누르면 여기에 모여요." action="학습하러 가기" onAction={reset} />
            )}
            {state === 'normal' &&
              (shown.length ? (
                <>
                  <p className="wc-muted" role="status">
                    단어 {shown.length}개
                  </p>
                  <ul className="tp-list">
                    {shown.map((w) => (
                      <Row key={w.word} title={w.word} note={\`\${w.kind} · \${w.level}\`} />
                    ))}
                  </ul>
                </>
              ) : (
                <Message icon="search_off" title="조건에 맞는 단어가 없어요" text="조건을 지우면 모든 단어를 볼 수 있어요." action="조건 지우기" onAction={clear} />
              ))}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="단어장" />
          <div className="tp-body">
            <div className="tp-bad-selects">
              {['품사', '난이도', '정렬'].map((name) => (
                <select key={name} className="ws-select" aria-label={name}>
                  <option>{name}</option>
                </select>
              ))}
            </div>
            <ul className="tp-list">
              {WORDS.slice(0, 3).map((w) => (
                <Row key={w.word} title={w.word} />
              ))}
            </ul>
          </div>
        </>
      )}
    />
  );
}

const PARTS = ['뜻', '쓰임', '예문'];

/** 3. 상세·읽기: 본문이 먼저, 목차는 넓으면 옆·좁으면 본문 위 접이식. */
export function DetailTemplate({ thumb }: Props) {
  const id = useId();
  const [saved, setSaved] = useState(false);
  const go = (i: number) => {
    const part = document.getElementById(\`\${id}-\${i}\`);
    part?.scrollIntoView({ block: 'start' });
    part?.focus({ preventScroll: true });
  };
  const contents = PARTS.map((part, i) => (
    <li key={part}>
      <button type="button" className="wc-btn is-text" onClick={() => go(i)}>
        {part}
      </button>
    </li>
  ));
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['탭 안에 또 탭이 있어 지금 위치를 알기 어렵다.', '이어서 읽을 짧은 글을 탭으로 쪼개 앞뒤를 비교할 수 없다.']}
      good={({ state, retry }) => (
        <>
          <Bar title="약속" back>
            <IconButton icon="bookmark" label="북마크" pressed={saved} onClick={() => setSaved(!saved)} />
          </Bar>
          <div className="tp-body">
            {state === 'loading' && <Loading rows={3} label="단어 설명을" />}
            {state === 'error' && <Failed what="단어 설명을" retry={retry} />}
            {state === 'normal' && (
              <div className="tp-read">
                <nav className="tp-toc-side" aria-label="목차">
                  <ul>{contents}</ul>
                </nav>
                <article>
                  <details className="tp-toc-inline">
                    <summary>목차</summary>
                    <ul>{contents}</ul>
                  </details>
                  <h4 id={\`\${id}-0\`} tabIndex={-1}>
                    뜻
                  </h4>
                  <p>다른 사람과 앞으로의 일을 미리 정하는 것, 또는 그렇게 정한 내용.</p>
                  <h4 id={\`\${id}-1\`} tabIndex={-1}>
                    쓰임
                  </h4>
                  <p>‘약속을 하다’, ‘약속을 지키다’처럼 쓴다. 시간과 장소를 정할 때 자주 쓴다.</p>
                  <h4 id={\`\${id}-2\`} tabIndex={-1}>
                    예문
                  </h4>
                  <p>친구와 세 시에 만나기로 약속했다.</p>
                  <details className="tp-more">
                    <summary>비슷한 말 보기</summary>
                    <p>언약, 기약</p>
                  </details>
                </article>
              </div>
            )}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="약속" back />
          <div className="tp-body">
            {[
              ['설명', '예문', '기록'],
              ['뜻', '쓰임', '비슷한 말'],
            ].map((names) => (
              <div key={names[0]} className="tp-bad-tabs">
                {names.map((name, i) => (
                  <button key={name} type="button" aria-pressed={i === 0}>
                    {name}
                  </button>
                ))}
              </div>
            ))}
            <p>다른 사람과 앞으로의 일을 미리 정하는 것.</p>
          </div>
        </>
      )}
    />
  );
}

/** 4. 검색 결과: 검색어를 남기고, 결과가 없으면 다음 행동을 준다. */
export function SearchTemplate({ thumb }: Props) {
  const [query, setQuery] = useState('다');
  const found = query.trim() ? WORDS.filter((w) => w.word.includes(query.trim())) : [];
  const none = (
    <Message icon="search_off" title={\`‘\${query.trim()}’ 결과가 없어요\`} text="철자를 확인하거나 더 짧은 말로 찾아 보세요." action="검색어 지우기" onAction={() => setQuery('')} />
  );
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['결과가 없다는 말도, 다음에 할 일도 없어 고장처럼 보인다.', '무엇을 찾았는지 검색어가 남아 있지 않다.']}
      good={({ state, retry }) => (
        <>
          <header className="tp-bar">
            <IconButton icon="arrow_back" label="뒤로" />
            <label className="tp-search">
              <span className="wc-visually-hidden">단어 검색</span>
              <input type="search" placeholder="단어 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
          </header>
          <div className="tp-body">
            {state === 'loading' && <Loading label="검색 결과를" />}
            {state === 'error' && <Failed what="검색 결과를" retry={retry} />}
            {state === 'normal' && !query.trim() && (
              <section aria-label="최근 검색">
                <h4 className="tp-section">최근 검색</h4>
                <div className="tp-chips">
                  {['걷다', '바람'].map((word) => (
                    <button key={word} type="button" onClick={() => setQuery(word)}>
                      <Icon name="history" size={16} />
                      {word}
                    </button>
                  ))}
                </div>
              </section>
            )}
            {state === 'normal' &&
              query.trim() &&
              (found.length ? (
                <>
                  <p className="wc-muted" role="status">
                    결과 {found.length}개
                  </p>
                  <ul className="tp-list">
                    {found.map((w) => (
                      <Row key={w.word} title={w.word} trailing={<span className="tp-tag">{w.kind}</span>} />
                    ))}
                  </ul>
                </>
              ) : (
                none
              ))}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="검색 결과" back />
          <div className="tp-body" />
        </>
      )}
    />
  );
}

/** 5. 입력 폼: 레이블은 항상 보이고, 오류는 그 칸 아래에 쓴다. */
export function FormTemplate({ thumb }: Props) {
  const id = useId();
  const [name, setName] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({ name: '', agree: '' });
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(false);
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['오류가 잠깐 떴다 사라져 어느 칸을 고칠지 알 수 없다.', '레이블이 placeholder뿐이라 입력하면 무슨 칸인지 사라진다.']}
      good={({ state, retry }) => (
        <>
          <Bar title="단어장 만들기" back />
          <form
            className="tp-body tp-form"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const next = { name: name.trim() ? '' : '단어장 이름을 입력해 주세요.', agree: agree ? '' : '공개 범위를 확인해 주세요.' };
              setErrors(next);
              setSent(!next.name && !next.agree);
              const first = next.name ? 'name' : next.agree ? 'agree' : '';
              if (first) document.getElementById(\`\${id}-\${first}\`)?.focus();
            }}
          >
            {state === 'error' && (
              <div className="tp-banner" role="alert">
                <Icon name="error" />
                <span>저장하지 못했어요. 입력한 내용은 그대로 있어요.</span>
                <button type="button" className="wc-btn is-text" onClick={retry}>
                  다시 시도
                </button>
              </div>
            )}
            <div className="tp-field">
              <label htmlFor={\`\${id}-name\`}>단어장 이름</label>
              <input
                id={\`\${id}-name\`}
                className="wc-input"
                value={name}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? \`\${id}-name-e\` : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors({ ...errors, name: '' });
                }}
              />
              {errors.name && (
                <p id={\`\${id}-name-e\`} className="wc-error">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="tp-field">
              <label htmlFor={\`\${id}-goal\`}>하루 목표</label>
              <select id={\`\${id}-goal\`} className="ws-select" defaultValue="10">
                {[5, 10, 20, 30].map((n) => (
                  <option key={n} value={n}>
                    {n}개
                  </option>
                ))}
              </select>
            </div>
            <div className="tp-field">
              <label>
                <input
                  id={\`\${id}-agree\`}
                  type="checkbox"
                  checked={agree}
                  aria-invalid={!!errors.agree}
                  aria-describedby={errors.agree ? \`\${id}-agree-e\` : undefined}
                  onChange={(e) => {
                    setAgree(e.target.checked);
                    setErrors({ ...errors, agree: '' });
                  }}
                />
                나만 볼 수 있다는 것을 확인했어요
              </label>
              {errors.agree && (
                <p id={\`\${id}-agree-e\`} className="wc-error">
                  {errors.agree}
                </p>
              )}
            </div>
            <button type="submit" className="wc-btn is-filled is-wide" disabled={state === 'loading'}>
              {state === 'loading' ? '저장하는 중…' : '만들기'}
            </button>
            <p role="status" className="wc-muted">
              {sent ? '단어장을 만들었어요.' : ''}
            </p>
          </form>
        </>
      )}
      bad={() => (
        <>
          <Bar title="단어장 만들기" back />
          <div className="tp-body tp-form">
            <input className="wc-input" placeholder="단어장 이름" aria-label="단어장 이름" />
            <input className="wc-input" placeholder="하루 목표" aria-label="하루 목표" />
            <button
              type="button"
              className="wc-btn is-filled is-wide"
              onClick={() => {
                setToast(true);
                setTimeout(() => setToast(false), 2000);
              }}
            >
              만들기
            </button>
            {toast && (
              <p className="tp-toast" role="status">
                잘못된 입력이 있습니다.
              </p>
            )}
          </div>
        </>
      )}
    />
  );
}

const STEPS: { title: string; text: string; options: string[] }[] = [
  { title: '무엇을 배우고 싶나요?', text: '나중에 설정에서 바꿀 수 있어요.', options: ['기초 단어', '여행 표현', '시험 준비'] },
  { title: '하루에 얼마나 할까요?', text: '가볍게 시작해도 좋아요.', options: ['5분', '10분', '20분'] },
];

/** 6. 온보딩: 꼭 필요한 선택만 두세 단계, 언제든 건너뛴다. */
export function OnboardingTemplate({ thumb }: Props) {
  const id = useId();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([0, 1]);
  const done = step === STEPS.length;
  return (
    <Template
      thumb={thumb}
      states={['normal']}
      why={['기능 설명을 다 넘겨야 쓸 수 있고 건너뛸 수 없다.', '써 보기 전의 설명은 기억에 남지 않는다. 필요한 순간에 Coachmark로 알린다.']}
      good={() => (
        <div className="tp-onboard">
          <header className="tp-bar">
            {step > 0 && !done && <IconButton icon="arrow_back" label="이전 단계" onClick={() => setStep(step - 1)} />}
            <span className="tp-grow" />
            {!done && (
              <button type="button" className="wc-btn is-text" onClick={() => setStep(STEPS.length)}>
                건너뛰기
              </button>
            )}
          </header>
          {done ? (
            <Message icon="check_circle" title="준비됐어요" text="첫 단어부터 바로 시작해요." action="처음부터 보기" onAction={() => setStep(0)} />
          ) : (
            <div className="tp-body tp-step">
              <p className="wc-muted">
                {STEPS.length}단계 중 {step + 1}단계
              </p>
              <h3 id={\`\${id}-q\`}>{STEPS[step].title}</h3>
              <p className="wc-muted">{STEPS[step].text}</p>
              <div className="tp-choices" role="radiogroup" aria-labelledby={\`\${id}-q\`}>
                {STEPS[step].options.map((option, i) => (
                  <label key={option} className="tp-choice">
                    <input type="radio" name={\`\${id}-\${step}\`} checked={answers[step] === i} onChange={() => setAnswers(answers.map((a, n) => (n === step ? i : a)))} />
                    {option}
                  </label>
                ))}
              </div>
              <div className="tp-dots" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <i key={s.title} data-on={i === step} />
                ))}
              </div>
              <button type="button" className="wc-btn is-filled is-wide" onClick={() => setStep(step + 1)}>
                {step === STEPS.length - 1 ? '학습 시작' : '다음'}
              </button>
            </div>
          )}
        </div>
      )}
      bad={() => (
        <div className="tp-onboard">
          <div className="tp-body tp-step">
            <p className="wc-muted">1 / 7</p>
            <h3>강력한 기능을 소개합니다</h3>
            <p>북마크, 복습, 시험, 통계, 위젯, 알림, 동기화를 지원합니다. 다음 화면에서 하나씩 설명합니다.</p>
            <button type="button" className="wc-btn is-filled is-wide">
              다음
            </button>
          </div>
        </div>
      )}
    />
  );
}

const PLANS = [
  { id: 'month', name: '월간', price: '4,900원', note: '매달 자동 결제' },
  { id: 'year', name: '연간', price: '39,000원', note: '매년 자동 결제 · 한 달 약 3,250원' },
];

/** 7. 구매·후원: 총액과 갱신 조건을 고르기 전에, 복원은 늘 보이게. 결제 확인은 스토어 창이 한다. */
export function PurchaseTemplate({ thumb }: Props) {
  const id = useId();
  const [plan, setPlan] = useState('month');
  const chosen = PLANS.find((p) => p.id === plan)!;
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['총액과 자동 결제 조건이 없어 누른 뒤에야 안다.', '남은 시간으로 재촉하고, 닫기와 구매 복원이 없다.']}
      good={({ state, retry }) => (
        <>
          <header className="tp-bar">
            <h3>광고 없이 쓰기</h3>
            <IconButton icon="close" label="닫기" />
          </header>
          <div className="tp-body">
            {state === 'loading' && <Loading rows={2} label="상품을" />}
            {state === 'error' && <Failed what="상품을" retry={retry} />}
            {state === 'normal' && (
              <>
                <ul className="tp-benefits">
                  {['모든 화면에서 광고 제거', '단어장 개수 제한 없음'].map((text) => (
                    <li key={text}>
                      <Icon name="check" size={20} />
                      {text}
                    </li>
                  ))}
                </ul>
                <div className="tp-choices" role="radiogroup" aria-label="기간">
                  {PLANS.map((p) => (
                    <label key={p.id} className="tp-choice">
                      <input type="radio" name={\`\${id}-plan\`} checked={plan === p.id} onChange={() => setPlan(p.id)} />
                      <span className="tp-row-text">
                        {p.name}
                        <small>{p.note}</small>
                      </span>
                      <strong>{p.price}</strong>
                    </label>
                  ))}
                </div>
                <button type="button" className="wc-btn is-filled is-wide">
                  {chosen.name} {chosen.price} 구독하기
                </button>
                <p className="wc-muted">언제든 스토어의 구독 관리에서 해지할 수 있어요.</p>
                <button type="button" className="wc-btn is-text">
                  구매 복원
                </button>
              </>
            )}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="특별 할인!" />
          <div className="tp-body">
            <p className="tp-bad-timer">남은 시간 04:59</p>
            <button type="button" className="wc-btn is-filled is-wide">
              무료로 시작하기
            </button>
            <p className="tp-bad-small">조건에 따라 요금이 청구될 수 있음</p>
          </div>
        </>
      )}
    />
  );
}

const WEEK: [string, number][] = [
  ['월', 12],
  ['화', 20],
  ['수', 8],
  ['목', 24],
  ['금', 16],
];

/** 8. 결과·통계: 결론 한 줄 → 값 → 추세 → 다음 할 일. 차트 값은 글자로도 읽힌다. */
export function StatsTemplate({ thumb }: Props) {
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'empty', 'error']}
      why={['그래프만 있고 값과 단위가 없어 몇 개를 했는지 모른다.', '무엇이 좋아졌는지, 다음에 무엇을 할지 말해 주지 않는다.']}
      good={({ state, retry, reset }) => (
        <>
          <Bar title="이번 주 기록" />
          <div className="tp-body">
            {state === 'loading' && <Loading rows={3} label="기록을" />}
            {state === 'error' && <Failed what="기록을" retry={retry} />}
            {state === 'empty' && (
              <Message icon="bar_chart" title="이번 주 기록이 아직 없어요" text="단어를 하나만 봐도 여기에 기록돼요." action="학습 시작" onAction={reset} />
            )}
            {state === 'normal' && (
              <div className="tp-stats">
                <section className="wc-card" aria-label="요약">
                  <h4>목요일에 가장 많이 했어요</h4>
                  <dl className="tp-numbers">
                    <div>
                      <dt>학습한 단어</dt>
                      <dd>80개</dd>
                    </div>
                    <div>
                      <dt>정답률</dt>
                      <dd>85%</dd>
                    </div>
                  </dl>
                </section>
                <figure className="wc-card tp-chart">
                  <figcaption>요일별 학습한 단어(개)</figcaption>
                  <ol>
                    {WEEK.map(([day, n]) => (
                      <li key={day}>
                        <span>{n}</span>
                        <i style={{ height: n * 4 }} aria-hidden="true" />
                        <span>{day}</span>
                      </li>
                    ))}
                  </ol>
                </figure>
                <section aria-label="다음 할 일">
                  <h4 className="tp-section">다음 할 일</h4>
                  <ul className="tp-list">
                    <Row icon="refresh" title="틀린 단어 복습" note="12개 · 약 4분" />
                  </ul>
                </section>
              </div>
            )}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="통계" />
          <div className="tp-body">
            <div className="wc-card tp-chart">
              <ol aria-hidden="true">
                {WEEK.map(([day, n]) => (
                  <li key={day}>
                    <i style={{ height: n * 4 }} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </>
      )}
    />
  );
}
`,"./common/Toc.tsx":`import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import './common.css';

/* WSDS 0.3.4 Table of contents — 모든 플랫폼이 같은 목차를 쓴다.
   넓은 화면: 본문 옆 side(스크롤을 따라 현재 위치 강조). 좁은 화면: 오른쪽 아래 버튼 → 검색 가능한 sheet. */

type Entry = { title: string; level: 1 | 2; body: string };
const DOC: Entry[] = [
  { title: '소개', level: 1, body: '하루 열 글자씩, 뜻과 음을 함께 익히는 한자 학습 안내서입니다.' },
  { title: '시작하기', level: 1, body: '처음 실행하면 학습 범위를 고르고 첫 카드부터 바로 시작합니다.' },
  { title: '계정 만들기', level: 2, body: '계정 없이도 쓸 수 있고, 기기를 바꿀 때만 백업 계정을 연결합니다.' },
  { title: '첫 카드', level: 2, body: '카드를 넘기면 본 것으로 기록되고, 이해했는지는 따로 고릅니다.' },
  { title: '매일 학습', level: 1, body: '새 카드와 복습 카드가 섞여 나옵니다.' },
  { title: '복습 주기', level: 2, body: '틀린 카드는 하루 뒤, 맞힌 카드는 점점 길게 다시 나옵니다.' },
  { title: '학습량 정하기', level: 2, body: '설정에서 하루 5~20자로 바꿀 수 있습니다.' },
  { title: '시험 대비', level: 1, body: '급수별 범위만 모아 모의시험을 봅니다.' },
  { title: '단어장', level: 1, body: '별표한 카드가 단어장에 모입니다.' },
  { title: '설정', level: 1, body: '언어·테마·글꼴·글자 크기를 바꿉니다.' },
  { title: '글꼴', level: 2, body: '시스템 서체 또는 Pretendard. 깨지는 글자는 대체 글꼴로 보입니다.' },
  { title: '테마', level: 2, body: '시스템 설정을 따르거나 라이트·다크를 고릅니다.' },
  { title: '문의', level: 1, body: '앱 정보에서 의견을 보내 주세요.' },
];
const SEARCH_FROM = 12;

export function TableOfContents({ wide: initialWide = true, thumb = false }: { wide?: boolean; thumb?: boolean } = {}) {
  const id = useId();
  const [wide, setWide] = useState(initialWide);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(thumb && !initialWide);
  const [q, setQ] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLOListElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const restore = useRef(false);
  const heading = (i: number) => document.getElementById(\`\${id}-h\${i}\`);

  const onScroll = () => {
    const box = body.current;
    if (!box) return;
    const top = box.getBoundingClientRect().top;
    let cur = 0;
    DOC.forEach((_, i) => {
      const h = heading(i);
      if (h && h.getBoundingClientRect().top - top <= 24) cur = i;
    });
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) cur = DOC.length - 1;
    setCurrent(cur);
  };
  // 목차 상자 안에서만 현재 항목이 보이게 따라간다(본문은 움직이지 않음).
  useEffect(() => {
    const list = nav.current;
    const item = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 8;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 8;
  }, [current, wide]);
  useEffect(() => {
    if (open && !thumb) (search.current ?? nav.current?.querySelector<HTMLElement>('[aria-current]'))?.focus();
    if (!open && restore.current) {
      restore.current = false;
      trigger.current?.focus();
    }
  }, [open, thumb]);

  const go = (i: number) => {
    const box = body.current;
    const h = heading(i);
    if (!box || !h) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    box.scrollTo({ top: h.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' });
    setCurrent(i);
    if (!wide) {
      setOpen(false);
      setQ('');
    }
    h.focus({ preventScroll: true });
  };
  const close = () => {
    setOpen(false);
    setQ('');
    restore.current = true;
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
  };
  const query = q.trim();
  const shown = DOC.map((d, i) => ({ ...d, i })).filter((d) => !query || d.title.includes(query));
  const list = (
    <ol ref={nav} className="wc-toc-list">
      {shown.map((d) => (
        <li key={d.i} className={d.level === 2 ? 'sub' : undefined}>
          <a
            href={\`#\${id}-h\${d.i}\`}
            aria-current={d.i === current ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              go(d.i);
            }}
          >
            {d.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className={'wc-toc' + (wide ? ' side' : ' narrow') + (thumb ? ' thumb' : '')}>
      {!thumb && (
        <div className="wc-tk-mode wc-toc-mode" role="group" aria-label="화면 폭">
          <button
            type="button"
            aria-pressed={wide}
            onClick={() => {
              setWide(true);
              setOpen(false);
            }}
          >
            넓은 화면 · side
          </button>
          <button type="button" aria-pressed={!wide} onClick={() => setWide(false)}>
            좁은 화면 · sheet
          </button>
        </div>
      )}
      <div className="wc-toc-frame">
        <div ref={body} className="wc-toc-body" onScroll={onScroll}>
          <h2>한자 학습 안내</h2>
          {DOC.map((d, i) =>
            d.level === 1 ? (
              <section key={i}>
                <h3 id={\`\${id}-h\${i}\`} tabIndex={-1}>
                  {d.title}
                </h3>
                <p>{d.body}</p>
              </section>
            ) : (
              <section key={i} className="sub">
                <h4 id={\`\${id}-h\${i}\`} tabIndex={-1}>
                  {d.title}
                </h4>
                <p>{d.body}</p>
              </section>
            ),
          )}
        </div>
        {wide ? (
          <nav className="wc-toc-side" aria-label="목차">
            <b>목차</b>
            {list}
          </nav>
        ) : (
          <>
            {!open && (
              <button ref={trigger} type="button" className="wc-toc-trigger" aria-expanded={open} aria-controls={\`\${id}-sheet\`} onClick={() => setOpen(true)}>
                <Icon name="toc" size={24} />
                목차
              </button>
            )}
            {open && (
              <div className="wc-toc-scrim" onClick={close}>
                <div
                  id={\`\${id}-sheet\`}
                  className="wc-toc-sheet"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={\`\${id}-t\`}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={onKey}
                >
                  <div className="wc-toc-sheet-head">
                    <b id={\`\${id}-t\`}>목차</b>
                    <button type="button" className="wc-toc-close" aria-label="목차 닫기" onClick={close}>
                      <Icon name="close" size={24} />
                    </button>
                  </div>
                  {DOC.length >= SEARCH_FROM && (
                    <label className="wc-ic-search">
                      <Icon name="search" size={20} />
                      <input ref={search} value={q} onChange={(e) => setQ(e.target.value)} placeholder="제목 찾기" aria-label="목차에서 찾기" />
                    </label>
                  )}
                  <nav aria-label="목차">{shown.length ? list : <p className="wc-toc-empty">“{query}” 제목이 없어요.</p>}</nav>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
`,"./common/Work.tsx":`import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown } from '../a11y';
import './common.css';
import './work.css';

/*
 * WSDS 1.3.0 명세 가운데 업무·상거래 10종의 공통 예제.
 * 이름·금액·날짜는 만든 예시다. 실제 금액과 쿠폰 적용은 서버 값을 쓴다.
 */
type P = { thumb?: boolean };
const won = (n: number) => \`\${n < 0 ? '−' : ''}\${Math.abs(n).toLocaleString('ko-KR')}원\`;

const COLUMNS = ['할 일', '하는 중', '완료'];
const LIMIT = 2;
type Card = { id: number; title: string; meta: string; at: number };
const CARDS: Card[] = [
  { id: 1, title: '문제 50개 검수', meta: '하루 · 12월 24일', at: 0 },
  { id: 2, title: '듣기 녹음', meta: '민지 · 12월 26일', at: 0 },
  { id: 3, title: '오답 정리 화면', meta: '도윤 · 오늘', at: 1 },
  { id: 4, title: '표지 그림', meta: '서아 · 12월 23일', at: 1 },
];

/** 끌어 놓기와 옮기기 고르기를 함께 둔다. 좁으면 열 하나만 탭으로 보인다. */
export function KanbanBoard({ thumb = false }: P = {}) {
  const [cards, setCards] = useState(CARDS);
  const [tab, setTab] = useState(0);
  const [over, setOver] = useState<number | null>(null);
  const [undo, setUndo] = useState<{ cards: Card[]; say: string } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const move = (id: number, at: number) => {
    const card = cards.find((c) => c.id === id);
    if (!card || card.at === at) return;
    setUndo({ cards, say: \`\${card.title}, \${COLUMNS[at]}(으)로 이동\` });
    setCards([...cards.filter((c) => c.id !== id), { ...card, at }]);
    setTab(at);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(\`[data-card="\${id}"] select\`)?.focus());
  };
  return (
    <div className="wc wk" ref={root}>
      <div className="wk-tabs" role="group" aria-label="보이는 열">
        {COLUMNS.map((c, i) => <button key={c} className="wc-btn is-text" aria-pressed={tab === i} onClick={() => setTab(i)}>{c} {cards.filter((x) => x.at === i).length}</button>)}
      </div>
      <div className="wk-board">
        {COLUMNS.map((name, i) => {
          const list = cards.filter((c) => c.at === i);
          const full = i === 1 && list.length > LIMIT;
          return (
            <section key={name} aria-label={\`\${name}, \${list.length}개\`} data-tab={tab === i || undefined} data-over={over === i || undefined}
              onDragOver={(e) => { e.preventDefault(); setOver(i); }} onDragLeave={() => setOver(null)}
              onDrop={(e) => { e.preventDefault(); setOver(null); move(Number(e.dataTransfer.getData('text/plain')), i); }}>
              <h3>{name} <span>{list.length}{i === 1 && \` / \${LIMIT}\`}</span></h3>
              {full && <p className="wk-warn"><Icon name="warning" size={16} /> 정한 개수를 넘었어요.</p>}
              <ul>
                {list.map((c) => (
                  <li key={c.id} data-card={c.id} draggable={!thumb} onDragStart={(e) => e.dataTransfer.setData('text/plain', String(c.id))}>
                    <b>{c.title}</b>
                    <span className="wc-muted">{c.meta}</span>
                    <select className="ws-select" aria-label={\`\${c.title} 옮기기\`} value={i} onChange={(e) => move(c.id, Number(e.target.value))}>
                      {COLUMNS.map((x, j) => <option key={x} value={j}>{x}</option>)}
                    </select>
                  </li>
                ))}
                {!list.length && <li className="wk-none">없음</li>}
              </ul>
            </section>
          );
        })}
      </div>
      <div className="wc-row"><span className="wc-muted" role="status">{undo?.say}</span>{undo && <button className="wc-btn is-text" onClick={() => { setCards(undo.cards); setUndo(null); }}>되돌리기</button>}</div>
    </div>
  );
}

type Day = { day: string; items: { time: string; title: string; text: string; icon: IconName; hot?: boolean }[] };
const LOG: Day[] = [
  { day: '오늘', items: [
    { time: '14:20', title: '모의시험 합격', text: '82점 · 합격선 70점', icon: 'star', hot: true },
    { time: '09:05', title: '오답 12개 복습', text: '문법 8개, 어휘 4개', icon: 'refresh' },
  ] },
  { day: '12월 21일', items: [{ time: '21:40', title: '단어장 만듦', text: 'N3 동사 40개', icon: 'add' }] },
];
const OLDER: Day = { day: '12월 18일', items: [{ time: '08:10', title: '학습 시작', text: '하루 20분 목표', icon: 'flag' }] };

/** 최신이 위. 날짜로 묶고 점과 선은 장식으로 숨긴다. */
export function Timeline({ thumb = false }: P = {}) {
  const [more, setMore] = useState(false);
  return (
    <div className="wc wk">
      {[...LOG, ...(more ? [OLDER] : [])].map((g) => (
        <section key={g.day}>
          <h3>{g.day}</h3>
          <ol className="wk-line">
            {g.items.map((x) => (
              <li key={x.time} data-hot={x.hot || undefined}>
                <i aria-hidden="true"><Icon name={x.icon} size={18} filled /></i>
                <div><b>{x.title}</b>{x.hot && <em>중요</em>}<p className="wc-muted">{x.text}</p></div>
                <time>{x.time}</time>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {!thumb && !more && <button className="wc-btn is-tonal" onClick={() => setMore(true)}>이전 기록 더 보기</button>}
      <span className="wc-muted" role="status">{more ? '처음 기록까지 모두 보여요.' : ''}</span>
    </div>
  );
}

const TASKS = [
  { name: '기획', from: 1, to: 4, done: 100 },
  { name: '문제 쓰기', from: 3, to: 9, done: 60, late: 2 },
  { name: '그림', from: 6, to: 12, done: 20 },
  { name: '검수', from: 11, to: 14, done: 0 },
];
const DAYS = 14;
const NOW = 11;

/** 보기 전용 일정. 줄을 위아래로 옮기면 기간과 진행을 글자로 보인다. */
export function GanttChart(_: P = {}) {
  const [on, setOn] = useState(1);
  const say = (t: (typeof TASKS)[number]) => \`\${t.name}, 12월 \${t.from}일부터 \${t.to}일까지, \${t.done}%\${t.late ? \`, \${t.late}일 늦음\` : ''}\`;
  return (
    <div className="wc wk">
      <div className="wc-card wk-gantt" role="listbox" aria-label="12월 제작 일정" onKeyDown={(e) => rovingKeyDown(e, { selector: '[role="option"]', orientation: 'vertical', loop: false, onMove: (_, i) => setOn(i) })}>
        <div className="wk-axis" aria-hidden="true"><span>12월</span><div>{[1, 4, 7, 10, 13].map((d) => <small key={d} style={{ left: \`\${((d - 1) / DAYS) * 100}%\` }}>{d}일</small>)}</div></div>
        {TASKS.map((t, i) => (
          <button key={t.name} role="option" aria-selected={on === i} aria-label={say(t)} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>
            <span>{t.name}</span>
            <span className="wk-lane">
              <i className="wk-now" style={{ left: \`\${((NOW - 0.5) / DAYS) * 100}%\` }} />
              <i className="wk-span" data-late={t.late ? true : undefined} style={{ left: \`\${((t.from - 1) / DAYS) * 100}%\`, width: \`\${((t.to - t.from + 1) / DAYS) * 100}%\` }}><i style={{ width: \`\${t.done}%\` }} /></i>
            </span>
          </button>
        ))}
        <p className="wk-key"><i aria-hidden="true" /> 세로선은 오늘(12월 {NOW}일)</p>
      </div>
      <div><b>{TASKS[on].name}</b><p className="wc-muted">12월 {TASKS[on].from}일 ~ {TASKS[on].to}일 · {TASKS[on].done}%{TASKS[on].late && <strong className="wk-late"> · {TASKS[on].late}일 늦음</strong>}</p></div>
    </div>
  );
}

type Note = { id: number; who: string; time: string; text: string; to?: number };
const NOTES: Note[] = [
  { id: 1, who: '하루', time: '1시간 전', text: '3번 보기 설명이 조금 헷갈려요.' },
  { id: 2, who: '민지', time: '40분 전', text: '예문을 하나 더 넣을게요.', to: 1 },
  { id: 3, who: '도윤', time: '10분 전', text: '그림이 좋아요!' },
];

/** 답글은 한 단계만 들여쓴다. 누구에게 답하는지 입력 칸 위에 보인다. */
export function CommentThread({ thumb = false }: P = {}) {
  const [notes, setNotes] = useState(NOTES);
  const [to, setTo] = useState<Note | null>(null);
  const [text, setText] = useState('');
  const [say, setSay] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const send = () => {
    if (!text.trim()) return field.current?.focus();
    setNotes([...notes, { id: Date.now(), who: '나', time: '방금', text: text.trim(), to: to?.id }]);
    setSay(to ? \`\${to.who}에게 답글을 남겼어요.\` : '의견을 남겼어요.');
    setText('');
    setTo(null);
    field.current?.focus();
  };
  const show = (n: Note) => (
    <article key={n.id} aria-label={\`\${n.who}, \${n.time}\`}>
      <p className="wk-who"><b>{n.who}</b> <span className="wc-muted">{n.time}</span></p>
      <p>{n.text}</p>
      {n.to === undefined && !thumb && <button className="wc-btn is-text" aria-label={\`\${n.who}에게 답글\`} onClick={() => { setTo(n); field.current?.focus(); }}>답글</button>}
    </article>
  );
  return (
    <div className="wc wk wk-notes">
      <h3>의견 {notes.length}개</h3>
      {notes.filter((n) => n.to === undefined).map((n) => {
        const replies = notes.filter((r) => r.to === n.id);
        return <div key={n.id}>{show(n)}{replies.length > 0 && <div className="wk-replies">{replies.map(show)}</div>}</div>;
      })}
      <form onSubmit={(e) => { e.preventDefault(); send(); }}>
        {to && <p className="wc-muted">{to.who}에게 답글 <button type="button" className="wc-btn is-text" onClick={() => setTo(null)}>취소</button></p>}
        <div className="wk-send"><input ref={field} aria-label={to ? \`\${to.who}에게 답글 쓰기\` : '의견 쓰기'} placeholder="의견 쓰기" value={text} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-filled" type="submit">남기기</button></div>
      </form>
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

type Line = { id: number; name: string; option: string; price: number; was?: number; n: number; max: number; icon: IconName };
const CART: Line[] = [
  { id: 1, name: '연필 세트', option: '검정 · 12자루', price: 6000, n: 2, max: 5, icon: 'edit' },
  { id: 2, name: '단어장', option: 'N3 · 줄 노트', price: 8500, was: 9000, n: 1, max: 2, icon: 'menu_book' },
  { id: 3, name: '책갈피', option: '파랑', price: 2000, n: 1, max: 0, icon: 'bookmark' },
];

/** 수량은 1과 재고 사이. 빼면 되돌리고, 품절은 합계에서 빠진다. */
export function CartItem({ thumb = false }: P = {}) {
  const [lines, setLines] = useState(CART);
  const [gone, setGone] = useState<Line[] | null>(null);
  const total = lines.reduce((s, x) => s + (x.max ? x.price * x.n : 0), 0);
  const set = (id: number, n: number) => setLines(lines.map((x) => (x.id === id ? { ...x, n } : x)));
  return (
    <div className="wc wk">
      <ul className="wk-cart">
        {(thumb ? lines.slice(0, 2) : lines).map((x) => (
          <li key={x.id} className="wc-card" data-out={!x.max || undefined}>
            <span className="wk-pic" aria-hidden="true"><Icon name={x.icon} size={28} /></span>
            <div>
              <b>{x.name}</b>
              <p className="wc-muted">{x.option}</p>
              {x.was && <p className="wk-note">가격이 {won(x.was)}에서 {won(x.price)}으로 바뀌었어요.</p>}
              {!x.max && <p className="wk-note">품절이라 합계에서 뺐어요.</p>}
              {x.max > 0 && x.n === x.max && <p className="wk-note">{x.max}개까지 살 수 있어요.</p>}
            </div>
            <button className="wc-icon-btn" aria-label={\`\${x.name} 빼기\`} onClick={() => { setGone(lines); setLines(lines.filter((y) => y.id !== x.id)); }}><Icon name="close" /></button>
            <div className="wk-qty">
              {x.max > 0 ? (
                <span role="group" aria-label={\`\${x.name} 수량\`}>
                  <button className="wc-icon-btn" aria-label={\`\${x.name} 수량 줄이기\`} disabled={x.n <= 1} onClick={() => set(x.id, x.n - 1)}><Icon name="remove" /></button>
                  <b>{x.n}</b>
                  <button className="wc-icon-btn" aria-label={\`\${x.name} 수량 늘리기\`} disabled={x.n >= x.max} onClick={() => set(x.id, x.n + 1)}><Icon name="add" /></button>
                </span>
              ) : <span className="wc-muted">품절</span>}
              <strong>{x.max ? won(x.price * x.n) : '—'}</strong>
            </div>
          </li>
        ))}
      </ul>
      {!lines.length && <p className="wc-muted">담은 상품이 없어요.</p>}
      <p className="wk-total" role="status"><span>합계</span><strong>{won(total)}</strong></p>
      {gone && <div className="wc-row"><span className="wc-muted">상품을 뺐어요.</span><button className="wc-btn is-text" onClick={() => { setLines(gone); setGone(null); }}>되돌리기</button></div>}
    </div>
  );
}

const ORDER = '20261222-0417';

/** 저장된 내역을 그대로 보인다. 할인은 기호와 글자로 함께 쓴다. */
export function Receipt({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(ORDER); setSay('주문 번호를 복사했어요.'); } catch { setSay(\`복사하지 못했어요. 주문 번호는 \${ORDER}이에요.\`); }
  };
  return (
    <div className="wc wk">
      <section className="wc-card wk-receipt" aria-label="영수증">
        <h3>흰양 문구점</h3>
        <p className="wc-muted">2026년 12월 22일 14:20</p>
        <p className="wk-order">주문 번호 {ORDER} {!thumb && <button className="wc-btn is-text" aria-label="주문 번호 복사" onClick={copy}>복사</button>}</p>
        <table>
          <caption className="wc-visually-hidden">결제 내역</caption>
          <tbody>
            <tr><th scope="row">연필 세트 2개</th><td>{won(12000)}</td></tr>
            <tr><th scope="row">단어장 1개</th><td>{won(8500)}</td></tr>
            <tr className="wk-cut"><th scope="row">쿠폰 할인</th><td>{won(-2000)}</td></tr>
            <tr><th scope="row">배송비</th><td>무료</td></tr>
          </tbody>
          <tfoot><tr><th scope="row">합계</th><td>{won(18500)}</td></tr></tfoot>
        </table>
        <p className="wc-muted">카드 끝 네 자리 1234 · 부가세 1,682원 포함</p>
      </section>
      {!thumb && <button className="wc-btn is-tonal" onClick={() => setSay('영수증을 저장했어요.')}><Icon name="download" size={20} />영수증 저장</button>}
      <span className="wc-muted" role="status">{say}</span>
    </div>
  );
}

const STEPS = ['주문 받음', '포장', '배송 중', '도착'];
const STEP_TIME = ['12월 21일 10:02', '12월 21일 16:30', '12월 22일 08:15', ''];

/** 맨 위 한 문장이 현재 상태다. 늦어지면 이유와 새 시각을 함께 쓴다. */
export function OrderTracker({ thumb = false }: P = {}) {
  const [at, setAt] = useState(2);
  const [late, setLate] = useState(false);
  const done = at === 3;
  return (
    <div className="wc wk">
      <div role="status">
        <h3>{done ? '도착했어요' : late ? '배송이 늦어지고 있어요' : \`\${STEPS[at]}이에요\`.replace('받음이에요', '받았어요').replace('포장이에요', '포장하고 있어요')}</h3>
        <p className="wc-muted">{done ? '문 앞에 두었어요.' : late ? '눈 때문에 늦어요. 새 도착 예정은 내일 낮 12시예요.' : '오늘 오후 6시쯤 도착해요.'}</p>
      </div>
      <ol className="wk-track">
        {STEPS.map((x, i) => {
          const state = i < at || done ? '끝남' : i === at ? (late ? '늦음' : '지금') : '남음';
          return (
            <li key={x} data-state={state} aria-current={i === at ? 'step' : undefined}>
              <i aria-hidden="true">{state === '끝남' && <Icon name="check" size={16} />}{state === '늦음' && '!'}</i>
              <span><b>{x}</b> <small>{state}</small></span>
              {i <= at && STEP_TIME[i] && <time className="wc-muted">{STEP_TIME[i]}</time>}
            </li>
          );
        })}
      </ol>
      {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => { setLate(false); setAt((at + 1) % 4); }}>다음 상태</button><button className="wc-btn is-text" aria-pressed={late} disabled={done} onClick={() => setLate(!late)}>늦어짐 보기</button></div>}
    </div>
  );
}

const COUPONS = [
  { id: 'a', benefit: 2000, name: '첫 주문 할인', rule: '10,000원 이상', min: 10000, left: 2 },
  { id: 'b', benefit: 5000, name: '연말 감사', rule: '30,000원 이상', min: 30000, left: 9 },
];

/** 못 쓰는 쿠폰도 숨기지 않고 필요한 조건을 쓴다. */
export function Coupon({ thumb = false }: P = {}) {
  const [sum, setSum] = useState(20500);
  const [on, setOn] = useState<string | null>(null);
  const picked = COUPONS.find((c) => c.id === on && sum >= c.min);
  return (
    <div className="wc wk">
      <fieldset className="wk-coupons">
        <legend>쓸 쿠폰</legend>
        {COUPONS.map((c) => {
          const lack = c.min - sum;
          return (
            <label key={c.id} data-on={picked?.id === c.id || undefined} data-off={lack > 0 || undefined}>
              <input type="radio" name={thumb ? 'coupon-thumb' : 'coupon'} checked={picked?.id === c.id} disabled={lack > 0} onChange={() => setOn(c.id)} />
              <span><strong>{won(c.benefit)} 할인</strong><b>{c.name}</b><small>{c.rule} · {c.left <= 3 ? <em>{c.left}일 남음</em> : '12월 31일까지'}</small>{lack > 0 && <small className="wk-why">{won(lack)} 더 담으면 쓸 수 있어요.</small>}</span>
            </label>
          );
        })}
      </fieldset>
      <p className="wk-total" role="status"><span>{picked ? \`\${won(sum)} − \${won(picked.benefit)}\` : '낼 금액'}</span><strong>{won(sum - (picked?.benefit ?? 0))}</strong></p>
      {!thumb && <div className="wc-row"><button className="wc-btn is-tonal" onClick={() => setSum(sum > 30000 ? 20500 : 32500)}>{sum > 30000 ? '상품 빼기' : '12,000원 더 담기'}</button><button className="wc-btn is-text" disabled={!picked} onClick={() => setOn(null)}>쿠폰 안 쓰기</button></div>}
    </div>
  );
}

type Point = [number, number];
const pathOf = (s: Point[]) => (s.length === 1 ? \`M\${s[0]}l.1 0\` : \`M\${s.map((p) => p.join(' ')).join('L')}\`);

/** 그리기와 이름 입력 가운데 고른다. 비었으면 확인을 눌렀을 때 이유를 보인다. */
export function SignaturePad({ thumb = false }: P = {}) {
  const [typed, setTyped] = useState(false);
  const [name, setName] = useState('');
  const [ink, setInk] = useState<Point[][]>(thumb ? [[[60, 90], [80, 50], [95, 95], [120, 55], [135, 95], [170, 70], [230, 80]]] : []);
  const [msg, setMsg] = useState({ bad: false, text: '' });
  const drawing = useRef(false);
  const at = (e: PointerEvent<SVGSVGElement>): Point => {
    const b = e.currentTarget.getBoundingClientRect();
    return [Math.round(((e.clientX - b.left) / b.width) * 300), Math.round(((e.clientY - b.top) / b.height) * 140)];
  };
  const empty = typed ? !name.trim() : !ink.length;
  return (
    <div className="wc wk">
      <div><h3>받는 분 서명</h3><p className="wc-muted">물건을 받았다는 확인에만 써요.</p></div>
      <div className="wc-row" role="group" aria-label="서명 방법">
        <button className="wc-btn is-text" aria-pressed={!typed} onClick={() => setTyped(false)}>직접 쓰기</button>
        <button className="wc-btn is-text" aria-pressed={typed} onClick={() => setTyped(true)}>이름 입력</button>
      </div>
      {typed ? (
        <input className="wk-input" aria-label="서명할 이름" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      ) : (
        <>
          <svg className="wk-sign" viewBox="0 0 300 140" preserveAspectRatio="none" role="img" aria-label={\`서명 칸, \${ink.length ? \`\${ink.length}획 씀\` : '비어 있음'}\`} data-bad={msg.bad || undefined}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drawing.current = true; const p = at(e); setInk((s) => [...s, [p]]); setMsg({ bad: false, text: '' }); }}
            onPointerMove={(e) => { if (!drawing.current) return; const p = at(e); setInk((s) => [...s.slice(0, -1), [...s[s.length - 1], p]]); }}
            onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }}>
            <line x1="20" x2="280" y1="110" y2="110" />
            {ink.map((s, i) => <path key={i} d={pathOf(s)} />)}
          </svg>
          <div className="wc-row"><button className="wc-btn is-text" disabled={!ink.length} onClick={() => setInk(ink.slice(0, -1))}>한 획 되돌리기</button><button className="wc-btn is-text" disabled={!ink.length} onClick={() => setInk([])}>모두 지우기</button></div>
        </>
      )}
      <button className="wc-btn is-filled" onClick={() => setMsg(empty ? { bad: true, text: typed ? '이름을 입력해 주세요.' : '서명을 쓰거나 이름을 입력해 주세요.' } : { bad: false, text: '서명을 받았어요.' })}>확인</button>
      <span className={msg.bad ? 'wc-error' : 'wc-muted'} role="status">{msg.text}</span>
    </div>
  );
}

const PLANS = ['무료', '프리미엄'];
const FACTS: { name: string; v: (string | boolean)[] }[] = [
  { name: '하루 문제', v: ['20개', '제한 없음'] },
  { name: '오답 노트', v: [true, true] },
  { name: '듣기 내려받기', v: [false, true] },
  { name: '기기 수', v: ['1대', '3대'] },
  { name: '어두운 테마', v: [true, true] },
];

/** 있음·없음은 글자로 쓰고, 같은 줄은 숨길 수 있다. */
export function ComparisonTable({ thumb = false }: P = {}) {
  const [only, setOnly] = useState(false);
  const [on, setOn] = useState<number | null>(null);
  const rows = FACTS.filter((f) => !only || f.v[0] !== f.v[1]);
  const text = (v: string | boolean) => (typeof v === 'string' ? v : v ? '✓ 있음' : '– 없음');
  const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOn(null); };
  return (
    <div className="wc wk" onKeyDown={key}>
      <label><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />다른 점만 보기</label>
      <div className="wc-card is-list">
        <table className="wk-compare">
          <caption className="wc-visually-hidden">무료와 프리미엄 비교</caption>
          <thead><tr><th scope="col">기준</th>{PLANS.map((p, i) => <th key={p} scope="col" data-on={on === i || undefined}>{p}</th>)}</tr></thead>
          <tbody>{rows.map((f) => <tr key={f.name} data-diff={f.v[0] !== f.v[1] || undefined}><th scope="row">{f.name}{f.v[0] !== f.v[1] && <small>다름</small>}</th>{f.v.map((v, i) => <td key={i} data-no={v === false || undefined}>{text(v)}</td>)}</tr>)}</tbody>
          {!thumb && <tfoot><tr><td />{PLANS.map((p, i) => <td key={p}><button className={\`wc-btn \${on === i ? 'is-filled' : 'is-outline'}\`} aria-pressed={on === i} aria-label={\`\${p} 고르기\`} onClick={() => setOn(i)}>{on === i ? '고름' : '고르기'}</button></td>)}</tr></tfoot>}
        </table>
      </div>
      <span className="wc-muted" role="status">{only ? \`다른 점 \${rows.length}개\` : \`기준 \${rows.length}개\`}</span>
    </div>
  );
}
`,"./common/battle.css":`/* WSDS 1.4.0 게임 10종. 색은 --ws-* 의미 색만 쓴다. */
.wc.bt { container-type: inline-size; }
.wc.bt .wc-btn { min-height: 48px; }
.wc.bt .wc-icon-btn { width: 48px; height: 48px; }
.wc.bt small { color: var(--ws-on-variant); font-size: 13px; }
.bt-read { min-height: 72px; padding: 12px 16px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.wc.bt :is(.bt-hand, .bt-slots, .bt-shop, .bt-pick) button { display: grid; justify-items: center; align-content: center; gap: 4px; min-width: 0; min-height: 88px; padding: 10px 4px; border: 2px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); background: var(--ws-surface); color: inherit; font: inherit; font-size: 14px; cursor: pointer; }
.wc.bt :is(.bt-hand, .bt-slots, .bt-shop, .bt-pick) button[aria-pressed='true'] { border-color: var(--ws-primary); background: var(--ws-selected); }

.bt-hand { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; padding-top: 12px; }
.wc.bt .bt-hand button { position: relative; min-height: 128px; transition: transform 150ms; }
.wc.bt .bt-hand button[aria-pressed='true'] { transform: translateY(-10px); }
.wc.bt .bt-hand button[data-poor] { border-style: dashed; color: var(--ws-on-variant); }
.bt-hand i { position: absolute; top: -8px; left: -4px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--ws-primary); color: var(--ws-on-primary); font-style: normal; font-weight: 700; }
.bt-hand [data-poor] i { background: var(--ws-danger); color: var(--ws-on-danger); }
.bt-hand > p { grid-column: 1 / -1; padding: 40px 0; text-align: center; }

.bt-turn { display: flex; align-items: flex-end; gap: 8px; list-style: none; padding: 4px; overflow-x: auto; }
.bt-turn li { display: grid; justify-items: center; min-width: 56px; font-size: 14px; }
.bt-turn i { display: grid; place-items: center; width: 48px; height: 48px; border: 3px solid var(--ws-primary); border-radius: 50%; background: var(--ws-surface); }
.bt-turn [data-foe] i { border-color: var(--ws-danger); border-radius: 12px; }
.bt-turn [aria-current] i { width: 72px; height: 72px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); } .bt-turn [aria-current][data-foe] i { background: var(--ws-danger-container); color: var(--ws-on-danger-container); }
.wc.bt .bt-turn [aria-current] small { padding: 0 10px; border-radius: 10px; background: var(--ws-inverse); color: var(--ws-on-inverse); font-weight: 700; }

.bt-slots, .bt-shop { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.wc.bt .bt-slots button[data-empty] { border-style: dashed; }
@container (min-width: 520px) { .bt-slots, .bt-shop { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.bt-gear li { display: flex; align-items: center; gap: 12px; min-height: 60px; border-bottom: 1px solid var(--ws-outline-variant); }
.bt-gear li > span { flex: 1; } .bt-gear em { display: inline-block; margin-left: 8px; color: var(--ws-danger); font-size: 14px; font-style: normal; font-weight: 600; } .bt-gear em[data-up='true'] { color: var(--ws-success); }
.bt-shop button > span:not(.wc-icon) { display: inline-flex; align-items: center; gap: 4px; font-weight: 700; }
.wc.bt .bt-shop button:disabled { border-style: dashed; background: var(--ws-surface-high); color: var(--ws-on-variant); opacity: 1; cursor: default; }

.bt-draw { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.bt-draw li { display: grid; place-items: center; align-content: center; gap: 2px; min-height: 132px; padding: 8px 4px; border: 2px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); background: var(--ws-surface); color: var(--ws-on-variant); font-size: 14px; }
.bt-draw li[data-rank] { color: var(--ws-on); } .bt-draw li[data-rank='4'] { border-color: var(--ws-info); } .bt-draw li[data-rank='5'] { border: 4px double var(--ws-warning); background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.wc.bt .bt-draw small { color: inherit; font-weight: 700; } .bt-draw em { font-size: 13px; font-style: normal; }

.bt-pass { display: flex; gap: 8px; overflow-x: auto; padding: 4px !important; }
.bt-pass li { flex: 0 0 104px; display: grid; gap: 6px; padding: 8px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); text-align: center; font-size: 14px; }
.bt-pass li[data-now] { box-shadow: 0 0 0 3px var(--ws-primary); }
.bt-pass li > div { display: grid; justify-items: center; gap: 2px; padding: 8px 2px; border: 2px solid transparent; border-radius: var(--ws-radius-sm); background: var(--ws-surface); }
.bt-pass [data-can] { border-color: var(--ws-primary); } .wc.bt .bt-pass [data-can] small { color: var(--ws-primary); font-weight: 700; } .bt-pass li > [data-lock] { border: 2px dashed var(--ws-outline-variant); }
.bt-pass small { display: inline-flex; align-items: center; gap: 2px; }

.bt-hero { display: flex; align-items: center; gap: 16px; }
.bt-hero > i { flex: none; display: grid; place-items: center; width: 128px; height: 128px; border-radius: var(--ws-radius-lg); background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.bt-stat { display: grid; gap: 8px; margin: 0; } .bt-stat > div { display: flex; align-items: center; gap: 12px; } .bt-stat dt { width: 56px; font-size: 14px; } .bt-stat dd { display: flex; flex: 1; gap: 4px; margin: 0; }
.bt-stat i { flex: 1; height: 12px; border: 1px solid var(--ws-outline); border-radius: 3px; } .bt-stat i[data-on] { border-color: var(--ws-primary); background: var(--ws-primary); }
.bt-pick { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; } .wc.bt .bt-pick [data-lock] { border-style: dashed; color: var(--ws-on-variant); }

.bt-log { display: grid; gap: 4px; max-height: 300px; overflow-y: auto; }
.bt-log li > b { display: flex; align-items: center; gap: 8px; margin-top: 12px; color: var(--ws-primary); } .bt-log li > div { display: flex; align-items: center; min-height: 48px; } .bt-log p { flex: 1; }
.bt-log li[data-mine] > div { padding: 8px 12px; border-left: 3px solid var(--ws-primary); background: var(--ws-selected); }

.bt-field { position: relative; display: grid; place-items: center; min-height: 240px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); color: var(--ws-on-variant); }
.bt-field b { position: absolute; top: 34%; padding: 0 8px; transform: translateX(-50%); border-radius: 6px; background: var(--ws-surface); color: var(--ws-on); font-size: 24px; white-space: nowrap; pointer-events: none; animation: bt-rise 1s ease-out forwards; }
.bt-field b[data-still] { animation: none; }
.bt-field [data-kind='crit'] { top: 16%; background: var(--ws-danger); color: var(--ws-on-danger); font-size: 30px; } .bt-field [data-kind='heal'] { color: var(--ws-success); } .bt-field [data-kind='miss'] { color: var(--ws-on-variant); font-size: 18px; }
@keyframes bt-rise { 60% { opacity: 1; } to { opacity: 0; translate: 0 -48px; } }
@keyframes bt-show { 80% { opacity: 1; } to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .bt-field b { animation-name: bt-show; } .wc.bt .bt-hand button { transition: none; } }
.wc .bt-opt { display: flex; align-items: center; gap: 12px; min-height: 48px; }

.wc.bt-end { align-items: center; justify-content: center; text-align: center; } .wc.bt-end h3 { font-size: 30px; } .bt-end > .is-wide, .bt-end > .bt-read { width: 100%; max-width: 360px; }
.bt-stars { color: var(--ws-warning); }
.bt-rec { display: flex; justify-content: center; gap: 32px; margin: 0; } .bt-rec dt { color: var(--ws-on-variant); font-size: 14px; } .bt-rec dd { display: grid; margin: 0; font-size: 20px; font-weight: 700; } .bt-rec em { color: var(--ws-success); font-size: 14px; font-style: normal; }
.bt-got { display: flex; justify-content: center; gap: 8px; } .bt-got li { display: flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: var(--ws-radius-full); background: var(--ws-surface-high); }
.wc.bt h4 { font-size: 15px; font-weight: 700; }
`,"./common/biz.css":`/* WSDS 1.5.0 업무 시스템 16종. 색은 --ws-* 의미 색만 쓴다. */
.wc.bz { container-type: inline-size; }
.wc.bz h3 { font-size: 20px; font-weight: 700; line-height: 1.35; }
.wc.bz :is(ul, ol) { list-style: none; padding: 0; margin: 0; }
.wc.bz small { color: var(--ws-on-variant); font-size: 13px; font-weight: 400; }
.wc.bz .wc-icon-btn { flex: none; width: 48px; height: 48px; }
.wc.bz .wc-btn { min-height: max(var(--wc-h), 32px); }
.wm .wc.bz .wc-btn { min-height: 48px; }
.wc.bz :is(.wc-input, .ws-select) { width: 100%; min-width: 0; }
.bz-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
.bz-head > :first-child { flex: 1 1 180px; min-width: 0; }
.wc.bz > .wc-btn { align-self: flex-start; justify-self: start; }
.bz-end { justify-content: flex-end; }
.bz-grow { flex: 1 1 140px; }
.bz-tools { display: flex; flex: none; }
.bz-box { display: grid; gap: 8px; padding: 14px 16px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.bz-undo { display: flex; align-items: center; gap: 12px; min-height: 48px; }
.wc.bz input[type='checkbox'] { flex: none; width: 20px; height: 20px; }
.bz-tabs { display: none; }
@container (max-width: 560px) {
  .bz-tabs { display: flex; gap: 4px; }
  .wc .bz-tabs .wc-btn { flex: 1; min-width: 0; padding: 0 6px; }
}

/* 표 공통 */
.bz-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.bz-table :is(th, td) { padding: 8px 10px; border-bottom: 1px solid var(--ws-outline-variant); text-align: left; }
.bz-table thead th { background: var(--ws-surface-high); font-size: 14px; font-weight: 600; white-space: nowrap; }
.bz-table [data-num] { text-align: right; }
.bz-table tfoot :is(th, td) { border-bottom: 0; background: var(--ws-surface-high); font-weight: 700; }
.bz-table tbody th { font-weight: 500; }

/* 결재선 */
.bz-line li { position: relative; display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 8px 12px; border-radius: var(--ws-radius-md); }
.bz-line li:not(:last-child)::after { content: ''; position: absolute; top: calc(50% + 18px); left: 27px; width: 2px; height: calc(100% - 36px); background: var(--ws-outline-variant); }
.bz-line li[data-state='now'] { background: var(--ws-surface-high); box-shadow: inset 0 0 0 2px var(--ws-primary); }
.bz-line li > i { z-index: 1; display: grid; flex: none; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--ws-surface); box-shadow: inset 0 0 0 1.5px var(--ws-outline); font-size: 14px; font-style: normal; font-weight: 600; }
.bz-line li[data-state='done'] > i { background: var(--ws-success); box-shadow: none; color: var(--ws-surface); }
.bz-line li[data-state='back'] > i { background: var(--ws-danger); box-shadow: none; color: var(--ws-surface); }
.bz-line li[data-state='now'] > i { background: var(--ws-primary); box-shadow: none; color: var(--ws-on-primary); }
.bz-line li > div { flex: 1; min-width: 0; }
.bz-line li p { font-size: 14px; }
.bz-state { display: grid; flex: none; justify-items: end; font-size: 14px; }
.bz-line li[data-state='back'] .bz-state b { color: var(--ws-danger); }
.bz-why { display: grid; gap: 8px; }

/* 조직도: 넓으면 가로, 좁으면 들여 쓴 목록 */
.wc.bz .bz-find { position: relative; display: flex; align-items: center; flex: 0 1 280px; }
.bz-find .ws-icon { position: absolute; top: 50%; left: 12px; translate: 0 -50%; color: var(--ws-on-variant); }
.wc.bz .bz-find .wc-input { padding-left: 40px; }
.bz-org { overflow-x: auto; padding: 4px; }
.wc.bz .bz-org ul { display: flex; justify-content: center; gap: 16px; }
.bz-org li { position: relative; display: flex; flex-direction: column; align-items: center; }
.bz-org ul ul { position: relative; margin-top: 20px !important; padding-top: 20px !important; }
.bz-org ul ul::before { content: ''; position: absolute; top: -20px; left: 50%; width: 2px; height: 20px; background: var(--ws-outline); }
.bz-org ul ul > li::before { content: ''; position: absolute; top: -20px; left: 50%; width: 2px; height: 20px; background: var(--ws-outline); }
.bz-org ul ul > li:not(:only-child)::after { content: ''; position: absolute; top: -20px; right: -8px; left: -8px; height: 2px; background: var(--ws-outline); }
.bz-org ul ul > li:first-child::after { left: 50% !important; } .bz-org ul ul > li:last-child::after { right: 50% !important; }
.bz-dept { display: flex; align-items: center; gap: 4px; min-width: 150px; min-height: 60px; padding: 6px 4px 6px 14px; border-radius: var(--ws-radius-md); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); cursor: pointer; }
.bz-dept > span { display: grid; flex: 1; }
[aria-selected='true'] > .bz-dept { background: var(--ws-surface-high); box-shadow: inset 0 0 0 2px var(--ws-primary); }
.wc.bz .bz-people { display: flex; flex-wrap: wrap; gap: 8px; }
.bz-people li { display: flex; align-items: center; gap: 8px; padding: 6px 14px 6px 6px; border-radius: var(--ws-radius-full); background: var(--ws-surface); }
.bz-people li[data-hit] { box-shadow: inset 0 0 0 2px var(--ws-primary); font-weight: 700; }
.bz-people i { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-style: normal; font-weight: 600; }
@container (max-width: 700px) {
  .wc.bz .bz-org ul { display: grid; justify-content: stretch; gap: 8px; }
  .bz-org li { align-items: stretch; }
  .bz-org ul ul { margin: 8px 0 0 12px !important; padding: 0 0 0 12px !important; border-left: 2px solid var(--ws-outline-variant); }
  .bz-org ul ul::before, .bz-org ul ul > li::before, .bz-org ul ul > li:not(:only-child)::after { display: none; }
}

/* 파일 탐색기 */
.wc.bz .bz-crumb { display: flex; align-items: center; min-height: 48px; font-size: 18px; }
.bz-crumb li + li::before { content: '›'; margin: 0 8px 0 0; color: var(--ws-on-variant); }
.wc.bz .bz-head [aria-pressed='true'] { color: var(--ws-primary); }
.bz-pick { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 48px; }
.bz-pick > span { flex: 1 1 90px; color: var(--ws-on-variant); }
.bz-files li { display: flex; align-items: center; border-bottom: 1px solid var(--ws-outline-variant); }
.bz-files li[data-on] { background: var(--ws-surface-high); }
.bz-files label { display: grid; flex: none; place-items: center; width: 48px; height: 48px; }
.wc.bz .bz-files button { display: grid; flex: 1; grid-template-columns: 24px minmax(0, 1fr) 100px 60px; align-items: center; gap: 12px; min-width: 0; min-height: 56px; padding: 0 8px 0 0; text-align: left; }
.bz-files .ws-icon { color: var(--ws-primary); }
.bz-files b { display: flex; min-width: 0; font-weight: 500; }
.bz-files b span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bz-files small:last-child { text-align: right; }
.bz-none { justify-content: center; min-height: 96px; color: var(--ws-on-variant); }
.wc.bz .bz-files[data-grid] { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
.bz-files[data-grid] li { position: relative; border: 0; border-radius: var(--ws-radius-md); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.bz-files[data-grid] label { position: absolute; top: 0; left: 0; z-index: 1; }
.wc.bz .bz-files[data-grid] button { grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 4px; padding: 40px 10px 12px; }
.bz-files[data-grid] b { max-width: 100%; } .bz-files[data-grid] small:nth-of-type(1) { display: none; }
@container (max-width: 560px) { .wc.bz .bz-files:not([data-grid]) button { grid-template-columns: 24px minmax(0, 1fr) auto; gap: 0 12px; padding: 8px 8px 8px 0; } .bz-files:not([data-grid]) .ws-icon { grid-row: span 2; } .bz-files:not([data-grid]) b { grid-column: 2 / -1; } .bz-files:not([data-grid]) small:nth-of-type(1) { grid-column: 2; } }

/* 권한 설정 */
.bz-perm :is(td, thead th:not(:first-child)) { width: 22%; text-align: center; }
.bz-perm th[scope='rowgroup'] { padding-top: 18px; font-size: 14px; font-weight: 700; }
.bz-perm th[scope='row'] small { margin-left: 8px; color: var(--ws-warning); font-weight: 600; }
.wc.bz .bz-perm td { padding: 0; }
.wc.bz .bz-perm td label { display: flex; align-items: center; justify-content: center; gap: 4px; min-height: 48px; }
.bz-perm td[data-diff] { box-shadow: inset 0 0 0 2px var(--ws-warning); }
.wc.bz .bz-perm td small { color: var(--ws-warning); font-weight: 600; }
@container (max-width: 560px) { .bz-perm :is(td, thead th:not(:first-child)):not([data-tab]) { display: none; } .bz-perm :is(td, thead th:not(:first-child)) { width: 40%; } }

/* 필터 만들기 */
.bz-rules { display: grid; gap: 10px; }
.wc.bz .bz-rules fieldset { display: grid; grid-template-columns: 1fr 1.4fr 1fr 48px; align-items: center; gap: 8px; }
.bz-rules fieldset .wc-error { grid-column: 1 / -1; }
.bz-rows li { display: flex; align-items: center; gap: 12px; min-height: 48px; border-bottom: 1px solid var(--ws-outline-variant); }
.bz-rows li > :last-child { margin-left: auto; font-variant-numeric: tabular-nums; }
.bz-box .bz-rows li { min-height: 36px; } .bz-rows li:last-child { border-bottom: 0; }
@container (max-width: 560px) { .wc.bz .bz-rules fieldset { grid-template-columns: 1fr 1fr 48px; padding: 12px; border-radius: var(--ws-radius-md); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); } .bz-rules fieldset > :first-of-type { grid-column: 1 / 3; } .bz-rules fieldset > .wc-icon-btn { grid-area: 1 / 3; } .bz-rules fieldset > :nth-child(3) { grid-area: 2 / 1; } .bz-rules fieldset > :nth-child(4) { grid-area: 2 / 2 / 3 / 4; } }

/* 표 편집 */
.bz-grid { table-layout: fixed; }
.bz-grid th:first-child { width: 48px; color: var(--ws-on-variant); text-align: center; }
.bz-grid tfoot th:first-child { width: auto; color: inherit; text-align: left; }
.bz-grid tbody td { position: relative; height: 48px; border-left: 1px solid var(--ws-outline-variant); cursor: cell; }
.wc.bz .bz-grid td:focus { outline: 2px solid var(--ws-primary); outline-offset: -2px; }
.bz-grid td[data-diff]::after { content: ''; position: absolute; top: 0; right: 0; border: 5px solid; border-color: var(--ws-warning) var(--ws-warning) transparent transparent; }
.bz-grid td[aria-invalid] { box-shadow: inset 0 0 0 2px var(--ws-danger); color: var(--ws-danger); }
.wc.bz .bz-grid td[data-editing] { padding: 0; }
.bz-grid input { width: 100%; height: 47px; padding: 0 9px; border: 2px solid var(--ws-primary); background: var(--ws-surface); color: inherit; font: inherit; }
.bz-errors { display: grid; gap: 4px; }
.bz-errors:not(:has(.wc-error)) li { padding: 10px 0; border-bottom: 1px solid var(--ws-outline-variant); }
.wc.bz .bz-touch { display: none; } .wm .wc.bz .bz-touch { display: inline-flex; justify-self: start; }

/* 변경 이력 */
.bz-day { margin-bottom: 4px; color: var(--ws-on-variant); font-size: 14px; font-weight: 600; }
.bz-log li { border-bottom: 1px solid var(--ws-outline-variant); }
.bz-log summary { display: flex; align-items: center; gap: 12px; min-height: 52px; cursor: pointer; list-style: none; }
.bz-log summary::-webkit-details-marker { display: none; }
.bz-log summary span { flex: 1; } .bz-log time { color: var(--ws-on-variant); font-size: 14px; }
.bz-log details[open] summary .ws-icon { transform: rotate(180deg); }
.bz-log dl { display: grid; gap: 6px; padding: 12px 14px; margin-bottom: 14px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-high); }
.bz-log dl div { display: grid; grid-template-columns: 48px 1fr; } .bz-log dt { color: var(--ws-on-variant); font-size: 14px; } .bz-log dd { margin: 0; }
.bz-log [data-was] dd { color: var(--ws-danger); text-decoration: line-through; } .bz-log [data-new] dd { color: var(--ws-success); font-weight: 700; }

/* 엑셀 가져오기 */
.bz-map li { display: grid; grid-template-columns: minmax(0, 1fr) 20px minmax(0, 1.2fr) 110px; align-items: center; gap: 12px; min-height: 68px; border-bottom: 1px solid var(--ws-outline-variant); }
.bz-map li > div { display: grid; }
@container (max-width: 560px) { .bz-map li { grid-template-columns: minmax(0, 1fr) 20px minmax(0, 1.2fr); padding: 8px 0; gap: 2px 10px; } .bz-map li > small { grid-column: 3; } }

/* 피벗 표 */
.bz-axes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.bz-scroll { overflow-x: auto; }
.bz-pivot :is(td, thead th:not(:first-child)) { text-align: right; }
.bz-pivot :is(th:first-child) { position: sticky; left: 0; z-index: 1; background: var(--ws-surface); white-space: nowrap; }
.bz-pivot :is(thead, tfoot) th:first-child { background: var(--ws-surface-high); }
.wc.bz .bz-pivot tbody td:has(button) { padding: 0; }
.wc.bz .bz-pivot button { position: relative; display: block; width: 100%; min-width: 64px; min-height: 48px; padding: 0 10px; text-align: right; font-variant-numeric: tabular-nums; }
.bz-pivot button i { position: absolute; right: 0; bottom: 0; height: 4px; max-width: calc(100% - 8px); background: var(--ws-primary); }
.wc.bz .bz-pivot button[aria-pressed='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: 700; }

/* 전표 */
.wc.bz .bz-entry tbody td { padding: 4px; } .bz-entry :is(th, td):last-child { width: 56px; }
.wc.bz .bz-entry td input { text-align: right; font-variant-numeric: tabular-nums; }
.bz-entry tfoot td { padding-right: 16px; }
.bz-match { display: flex; align-items: center; gap: 8px; color: var(--ws-danger); font-weight: 600; }
.bz-match[data-ok='true'] { color: var(--ws-success); }
@container (max-width: 560px) {
  .bz-entry thead { display: none; } .bz-entry, .bz-entry tbody, .bz-entry tfoot { display: block; }
  .bz-entry tfoot tr { display: grid; grid-template-columns: auto 1fr 1fr; } .bz-entry tfoot td:last-child { display: none; }
  .bz-entry tbody tr { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 4px 8px; margin-bottom: 12px; padding: 12px; border-radius: var(--ws-radius-md); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
  .bz-entry tbody td { border: 0; } .bz-entry tbody td:first-child { grid-column: 1 / -1; margin-right: 52px; }
  .bz-entry tbody td:last-child { position: absolute; top: 12px; right: 8px; width: auto; }
  .bz-entry tbody td[data-label]::before { content: attr(data-label); color: var(--ws-on-variant); font-size: 13px; }
}

/* 견적서 */
.bz-goods { display: grid; gap: 8px; }
.bz-goods li { display: grid; grid-template-columns: minmax(0, 1.6fr) auto minmax(0, 1fr) minmax(96px, auto) 48px; align-items: center; gap: 8px; }
.bz-goods li > b { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.bz-count { display: flex; align-items: center; } .bz-count output { min-width: 28px; text-align: center; font-variant-numeric: tabular-nums; }
.wc.bz .bz-goods input[inputmode] { text-align: right; }
.bz-sum { display: grid; gap: 6px; justify-self: end; min-width: min(100%, 280px); margin: 0; }
.bz-sum div { display: flex; justify-content: space-between; gap: 24px; } .bz-sum dd { margin: 0; font-variant-numeric: tabular-nums; }
.bz-sum div:last-child { padding-top: 8px; border-top: 1px solid var(--ws-outline); font-size: 20px; font-weight: 700; }
@container (max-width: 620px) { .bz-goods li { grid-template-columns: 1fr 1fr 48px; padding: 12px; border-radius: var(--ws-radius-md); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); } .bz-goods li > :first-child { grid-column: 1 / 3; } .bz-goods li > .wc-icon-btn { grid-area: 1 / 3; } .bz-goods li > :nth-child(2) { grid-area: 2 / 1; } .bz-goods li > :nth-child(3) { grid-area: 2 / 2 / 3 / 4; } .bz-goods li > b { grid-column: 1 / -1; } .bz-sum { justify-self: stretch; } }

/* 업무 흐름 */
.bz-flow li { display: grid; justify-items: center; }
.bz-step { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; align-items: center; gap: 8px 12px; width: min(100%, 640px); padding: 14px; border-radius: var(--ws-radius-md); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); }
.bz-step[data-lack] { box-shadow: inset 0 0 0 2px var(--ws-danger); }
.bz-step > i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--ws-surface-high); }
.bz-step[data-kind='조건'] > i { border-radius: 8px; } .bz-step[data-kind='할 일'] > i { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.bz-step > p { grid-column: 2 / -1; font-size: 14px; }
.bz-ok { display: flex; align-items: center; gap: 6px; color: var(--ws-success); font-weight: 600; }
.wc.bz .bz-add { position: relative; margin: 14px 0; background: var(--ws-surface); }
.bz-flow li:not(:last-child) .bz-add::after { content: ''; position: absolute; top: 100%; left: 50%; width: 2px; height: 14px; background: var(--ws-outline); }
.bz-add::before { content: ''; position: absolute; bottom: 100%; left: 50%; width: 2px; height: 14px; background: var(--ws-outline); }
@container (max-width: 560px) { .bz-step { grid-template-columns: 40px minmax(0, 1fr); } .bz-step .bz-tools { grid-column: 2; margin: -4px 0; } }

/* 자원 예약표 */
.bz-rooms { width: 100%; border-collapse: separate; border-spacing: 4px; table-layout: fixed; }
.bz-rooms thead th { color: var(--ws-on-variant); font-size: 13px; font-weight: 500; text-align: left; } .bz-rooms th:first-child { width: 112px; text-align: left; }
.bz-rooms tbody th { font-weight: 600; } .bz-rooms th small { display: block; }
.wc.bz .bz-rooms button { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 52px; padding: 0 2px; overflow: hidden; border-radius: 8px; background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); font-size: 13px; }
.wc.bz .bz-rooms [data-kind='on'] { background: var(--ws-primary); color: var(--ws-on-primary); box-shadow: none; }
.wc.bz .bz-rooms [data-kind='mine'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); box-shadow: none; font-weight: 700; }
.wc.bz .bz-rooms [data-kind='full'] { background: repeating-linear-gradient(135deg, var(--ws-surface-high) 0 6px, var(--ws-outline-variant) 6px 7px); box-shadow: none; }
.bz-rooms [data-kind='full'] span:last-child:not(:empty) { padding: 0 4px; border-radius: 4px; background: var(--ws-surface-high); }
.wc.bz .bz-rooms [data-kind='past'] { background: none; box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.bz-hour { display: none; }
@container (max-width: 560px) {
  .bz-rooms thead { display: none; } .bz-rooms tbody tr:not([data-tab]) { display: none; }
  .bz-rooms, .bz-rooms tbody, .bz-rooms tr, .bz-rooms td, .bz-rooms tbody th { display: block; width: auto !important; }
  .bz-rooms td, .bz-rooms tbody th { margin-bottom: 6px; }
  .wc.bz .bz-rooms button { justify-content: flex-start; gap: 16px; min-height: 48px; padding: 0 14px; font-size: 15px; } .bz-hour { display: block; width: 44px; }
}

/* 근무 시간표 */
.bz-time :is(td, thead th:not(:first-child)) { text-align: center; } .wc.bz .bz-time tbody td { padding: 4px; }
.bz-time tbody th { white-space: nowrap; } .bz-time thead small { display: block; }
.wc.bz .bz-time input { min-height: 48px; padding: 0 4px; text-align: center; }
.bz-time td[data-off] { background: var(--ws-surface-high); }
.bz-time tfoot td[data-over] { color: var(--ws-danger); }
@container (max-width: 560px) { .bz-time :is(td, thead th:not(:first-child)):not([data-tab], :last-child) { display: none; } .bz-time tbody th { white-space: normal; } }

/* 버전 비교 */
.bz-check { display: flex !important; align-items: center; gap: 8px; min-height: 48px; }
.bz-vs, .bz-diff li { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.bz-vs { padding: 0 10px; font-size: 14px; }
.bz-diff { display: grid; gap: 4px; }
.bz-diff li { padding: 10px; border-radius: 8px; } .bz-diff li[data-same] { grid-template-columns: 1fr; color: var(--ws-on-variant); }
.bz-diff li[data-now] { box-shadow: inset 0 0 0 2px var(--ws-primary); }
.bz-diff p { display: flex; flex-wrap: nowrap; gap: 8px; } .bz-diff p i { width: 12px; font-style: normal; font-weight: 700; }
.bz-diff del { color: var(--ws-danger); } .bz-diff ins { color: var(--ws-success); text-decoration-thickness: 1px; text-underline-offset: 4px; }
@container (max-width: 560px) { .bz-vs { display: none; } .bz-diff li { grid-template-columns: 1fr; gap: 4px; } .bz-diff p:empty { display: none; } }

/* 명령 찾기 */
.wc.bz-cmd { position: relative; align-content: start; }
.wc.bz-cmd:has(.bz-veil) { min-height: 420px; }
.wc.bz .bz-open { display: flex; align-items: center; gap: 10px; width: min(100%, 420px); min-height: 48px; padding: 0 14px; border-radius: var(--wc-field-r); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); color: var(--ws-on-variant); text-align: left; }
.bz-open span { flex: 1; }
.bz kbd { padding: 2px 8px; border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ws-outline); color: var(--ws-on-variant); font: 600 12px var(--ws-font-mono); white-space: nowrap; }
.bz-veil { position: absolute; inset: 0; z-index: 2; display: grid; align-items: start; justify-items: center; padding: 16px 0; border-radius: var(--ws-radius-md); background: color-mix(in srgb, var(--ws-on) 24%, transparent); }
[data-theme='dark'] .bz-veil { background: color-mix(in srgb, var(--ws-bg) 70%, transparent); }
.bz-palette { display: grid; gap: 4px; width: min(calc(100% - 24px), 560px); padding: 8px; border-radius: var(--ws-radius-lg); background: var(--ws-surface); box-shadow: 0 0 0 1px var(--ws-outline-variant), 0 12px 32px rgb(0 0 0 / 0.24); }
.bz-type { display: flex; align-items: center; gap: 10px; padding-left: 10px; border-bottom: 1px solid var(--ws-outline-variant); }
.bz-type input { flex: 1; min-width: 0; height: 52px; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: 17px; }
.wc.bz .bz-type input:focus-visible { outline: 0; }
.bz-type:focus-within { border-bottom: 2px solid var(--ws-primary); }
.ws .bz-palette .ws-opt.ws-opt { min-height: 48px; }
.bz-palette li span { flex: 1; }
.bz-palette > p { padding: 6px 12px; } .bz-ask { display: grid; gap: 8px; padding: 12px; }
`,"./common/common.css":`/*
 * 공통 확장 컴포넌트 15종(WSDS 0.1.3 명세)의 모양.
 * 모바일·웹은 칸지결 앱(flutter-shared whitesheep_mobile_components)과 같은 구성을 따른다:
 * 옅은 바탕 위 흰 카드, 알약 버튼(채움·톤·외곽선·글자), 56 높이 목록 줄과 안쪽 구분선, 옅은 강조색으로 선택 표시.
 * Windows·macOS는 각 플랫폼의 컨트롤 높이와 모서리를 따른다. 색은 모두 --ws-* 의미 색만 쓴다.
 */
.wc {
  --wc-h: 40px;
  --wc-field-h: 44px;
  --wc-btn-r: var(--ws-radius-full);
  --wc-field-r: 12px;
  --wc-card-r: 16px;
  --wc-row-h: 56px;
  --wc-pad: 16px;
  --wc-pop-r: 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 100%;
  padding: 16px;
  background: var(--ws-bg);
  color: var(--ws-on);
  line-height: 1.5;
}
.ww .wc {
  background: transparent;
}
.ww .wc-card,
.ww .wc-search,
.ww .wc-empty.is-compact {
  box-shadow: inset 0 0 0 1px var(--ws-hairline);
}
.ww .wc-search:focus-within {
  box-shadow: inset 0 0 0 2px var(--ws-primary);
}
.wm .wc {
  --wc-h: 48px;
  --wc-field-h: 56px;
  padding-bottom: 32px;
}
.wn .wc {
  --wc-h: 32px;
  --wc-field-h: 32px;
  --wc-btn-r: 4px;
  --wc-field-r: 4px;
  --wc-card-r: 8px;
  --wc-row-h: 44px;
  --wc-pad: 12px;
  --wc-pop-r: 8px;
  gap: 12px;
}
.wx .wc {
  --wc-h: 28px;
  --wc-field-h: 28px;
  --wc-btn-r: 6px;
  --wc-field-r: 6px;
  --wc-card-r: 10px;
  --wc-row-h: 36px;
  --wc-pad: 10px;
  --wc-pop-r: 8px;
  gap: 12px;
  font-size: 13px;
}
.wc *,
.wc *::before,
.wc *::after {
  box-sizing: border-box;
}
.wc :is(h3, h4, p, ul, ol, dl, fieldset) {
  margin: 0;
}
.wc button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}
.wc button:disabled {
  cursor: default;
}
.wc :focus-visible {
  outline: 2px solid var(--ws-primary);
  outline-offset: 2px;
}
.wc label {
  display: flex;
  align-items: center;
  gap: 12px;
}
.wc fieldset {
  border: 0;
  padding: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.wc legend {
  padding: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ws-primary);
}
.wn .wc legend,
.wx .wc legend {
  color: var(--ws-on);
  font-weight: 600;
}
.wc input[type='checkbox'],
.wc input[type='radio'] {
  flex: none;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--ws-primary);
}
.wx .wc input[type='checkbox'],
.wx .wc input[type='radio'] {
  width: 14px;
  height: 14px;
}

.wc-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.wc-muted {
  color: var(--ws-on-variant);
  font-size: 0.875em;
}
.wc-muted:empty,
.wc-error:empty {
  display: none;
}
.wc-error {
  color: var(--ws-danger);
  font-size: 0.875em;
}
.wc-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.wc-link {
  color: var(--ws-primary);
  font-weight: 500;
  text-decoration: none;
}
.wc-link:hover {
  text-decoration: underline;
}

/* 카드 — 옅은 바탕 위 흰 면. 테두리 대신 면 대비로 구분한다. */
.wc-card {
  background: var(--ws-surface);
  border-radius: var(--wc-card-r);
  padding: var(--wc-pad);
}
.wn .wc-card {
  box-shadow: inset 0 0 0 1px var(--wn-stroke, var(--ws-hairline));
}
.wx .wc-card {
  box-shadow: inset 0 0 0 0.5px var(--wx-stroke, var(--ws-hairline));
}
.wc-card.is-list {
  padding: 0;
  overflow: hidden;
}

/* 버튼 — 채움(주 동작) · 톤(보조) · 외곽선 · 글자 */
.wc .wc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: var(--wc-h);
  padding: 0 24px;
  border-radius: var(--wc-btn-r);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  transition:
    background-color var(--ws-dur-1) var(--ws-ease),
    box-shadow var(--ws-dur-1) var(--ws-ease);
}
.ww .wc .wc-btn {
  padding: 0 20px;
  font-size: 14px;
}
.wc .wc-btn.is-filled {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.wc .wc-btn.is-filled:hover {
  background: color-mix(in srgb, var(--ws-primary) 90%, var(--ws-on));
}
.wc .wc-btn.is-tonal {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
}
.wc .wc-btn.is-tonal:hover {
  background: color-mix(in srgb, var(--ws-primary-container) 88%, var(--ws-on-primary-container));
}
.wc .wc-btn.is-outline {
  box-shadow: inset 0 0 0 1px var(--ws-outline);
  color: var(--ws-primary);
}
.wc .wc-btn.is-text {
  padding: 0 12px;
  color: var(--ws-primary);
}
.wc .wc-btn:is(.is-outline, .is-text):hover {
  background: var(--ws-hover);
}
.wc .wc-btn[aria-pressed='true'] {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  box-shadow: none;
}
.wc .wc-btn.is-wide {
  width: 100%;
}
.wc .wc-btn:disabled {
  opacity: 0.38;
}
.wn .wc .wc-btn {
  padding: 0 12px;
  min-width: 96px;
  font-size: 14px;
  font-weight: 400;
  background: var(--ws-surface);
  box-shadow:
    inset 0 0 0 1px var(--wn-stroke),
    inset 0 -1px 0 var(--wn-stroke);
  color: var(--ws-on);
}
.wn .wc .wc-btn.is-filled {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
  box-shadow: none;
}
.wn .wc .wc-btn.is-text {
  min-width: 0;
  background: none;
  box-shadow: none;
}
.wx .wc .wc-btn {
  padding: 0 14px;
  font-size: 13px;
  font-weight: 400;
  background: var(--ws-surface);
  box-shadow:
    0 0 0 0.5px var(--wx-stroke),
    0 1px 1px color-mix(in srgb, #000 8%, transparent);
  color: var(--ws-on);
}
.wx .wc .wc-btn.is-filled {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.wx .wc .wc-btn.is-text {
  background: none;
  box-shadow: none;
  color: var(--ws-primary);
}

.wc .wc-icon-btn {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--wc-h);
  height: var(--wc-h);
  border-radius: 50%;
  color: var(--ws-on-variant);
}
.wc .wc-icon-btn:hover {
  background: var(--ws-hover);
}
.wc .wc-icon-btn.is-outline {
  box-shadow: inset 0 0 0 1px var(--ws-outline);
  color: var(--ws-primary);
  width: var(--wc-field-h);
  height: var(--wc-field-h);
  border-radius: var(--wc-field-r);
}
.wn .wc .wc-icon-btn,
.wx .wc .wc-icon-btn {
  border-radius: var(--wc-btn-r);
}
.wc .wc-icon {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex: none;
}
.wc .wc-icon:hover {
  background: color-mix(in srgb, currentColor 10%, transparent);
}

/* 입력 — 외곽선 칸, 위에 레이블 */
.wc .wc-input {
  min-height: var(--wc-field-h);
  padding: 0 16px;
  border: 1px solid var(--ws-outline);
  border-radius: var(--wc-field-r);
  background: var(--ws-surface);
  color: var(--ws-on);
  font: inherit;
  min-width: 0;
}
.wc .wc-input:focus-visible {
  outline: 0;
  border-color: var(--ws-primary);
  box-shadow: inset 0 0 0 1px var(--ws-primary);
}
.wc .wc-input[aria-invalid='true'] {
  border-color: var(--ws-danger);
}
.wn .wc .wc-input {
  padding: 0 10px;
  border: 0;
  box-shadow:
    inset 0 0 0 1px var(--wn-stroke),
    inset 0 -1px 0 var(--wn-stroke-strong);
}
.wn .wc .wc-input:focus-visible {
  box-shadow:
    inset 0 0 0 1px var(--wn-stroke),
    inset 0 -2px 0 var(--ws-primary);
}
.wx .wc .wc-input {
  padding: 0 8px;
  border: 0;
  box-shadow: inset 0 0 0 0.5px var(--wx-stroke);
}
.wx .wc .wc-input:focus-visible {
  box-shadow:
    inset 0 0 0 0.5px var(--wx-stroke),
    var(--wx-ring);
}
.wc .wc-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ws-on-variant);
}
.wc label:has(> .wc-input),
.wc label:has(> .ws-select):not(.pl-select, .ds-filter label, .tp-tools label) {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ws-on-variant);
}

/* Toast */
.wc-toast-region {
  min-height: 72px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  margin-top: auto;
}
.wc-toast {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 360px;
  min-height: 48px;
  padding: 4px 4px 4px 16px;
  border-radius: 12px;
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  box-shadow: var(--ws-shadow-2);
  font-size: 14px;
  animation: wc-rise var(--ws-dur-2) var(--ws-ease);
}
.wc-toast > :first-child {
  color: var(--ws-inverse-primary);
}
.wn .wc-toast {
  border-radius: 8px;
}
.wx .wc-toast {
  border-radius: 10px;
}
@keyframes wc-rise {
  from {
    transform: translateY(8px);
    opacity: 0;
  }
}

/* Banner */
.wc-banner {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 4px 12px;
  padding: 16px;
  border-radius: var(--wc-card-r);
  background: var(--ws-surface);
}
.wc-banner > div {
  grid-column: 2;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.wc-banner > div p {
  font-size: 14px;
  color: var(--ws-on-variant);
}
.wc-banner > .wc-icon {
  position: absolute;
}
.wc-banner {
  position: relative;
  padding-right: 48px;
}
.wc-banner > button.wc-icon {
  top: 8px;
  right: 8px;
}
.wc-banner > .wc-btn {
  grid-column: 2;
  justify-self: start;
  margin-left: -12px;
}
.wc-banner-icon {
  margin-top: 1px;
}
.wc-banner.is-info .wc-banner-icon {
  color: var(--ws-info);
}
.wc-banner.is-warning {
  background: var(--ws-warning-container);
  color: var(--ws-on-warning-container);
}
.is-warning .wc-banner-icon {
  color: var(--ws-warning);
}
.wc-banner.is-error {
  background: var(--ws-danger-container);
  color: var(--ws-on-danger-container);
}
.is-error .wc-banner-icon {
  color: var(--ws-danger);
}
.wc-banner.is-success {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
}
.is-success .wc-banner-icon {
  color: var(--ws-primary);
}
.wc-banner:is(.is-warning, .is-error, .is-success) > div p {
  color: inherit;
  opacity: 0.85;
}
.wc-banner-sample label {
  align-self: flex-start;
}

/* Progress · Skeleton */
.wc-progress-field {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 12px;
  align-items: center;
}
.wc-progress-field > span {
  grid-column: 1 / -1;
  font-weight: 500;
}
.wc-bar {
  position: relative;
  height: 4px;
  border-radius: 2px;
  background: var(--ws-primary-container);
  overflow: hidden;
}
.wc-bar > span {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--ws-primary);
  border-radius: inherit;
  transition: width var(--ws-dur-2) var(--ws-ease);
}
.wc-bar.is-indeterminate {
  grid-column: 1 / -1;
}
.wc-bar.is-indeterminate > span {
  width: 35%;
  animation: wc-slide 1.4s var(--ws-ease) infinite;
}
.wn .wc-bar {
  height: 3px;
  background: var(--wn-stroke-strong);
}
.wx .wc-bar {
  height: 6px;
  border-radius: 3px;
  background: var(--wx-fill-strong);
}
.wc-progress-field output {
  font-size: 14px;
  color: var(--ws-on-variant);
  font-variant-numeric: tabular-nums;
}
@keyframes wc-slide {
  from {
    left: -35%;
  }
  to {
    left: 100%;
  }
}
.wc-skeleton-card {
  min-height: 88px;
  display: flex;
  align-items: center;
}
.wc-skeleton-card > div {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 4px 16px;
  align-items: center;
  width: 100%;
}
.wc-skeleton-card > div > :not(.wc-avatar):not(.wc-sk) {
  grid-column: 2;
}
.wc-sk {
  display: block;
  height: 12px;
  border-radius: 6px;
  background: var(--ws-surface-high);
  animation: wc-pulse 1.2s ease-in-out infinite alternate;
}
.wc-sk.is-avatar {
  grid-row: span 2;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.wc-sk.is-short {
  width: 60%;
  grid-column: 2;
}
@keyframes wc-pulse {
  to {
    opacity: 0.45;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wc-sk,
  .wc-bar.is-indeterminate > span,
  .wc-toast {
    animation: none;
  }
  .wc-bar.is-indeterminate > span {
    width: 100%;
    opacity: 0.4;
  }
}

/* 설정 줄(Switch) — 흰 카드 안 56 높이 줄, 안쪽 구분선 */
.wc-settings {
  display: flex;
  flex-direction: column;
}
.wc-setting {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  min-height: var(--wc-row-h);
  padding: 8px var(--wc-pad);
}
.wc-setting + .wc-setting {
  box-shadow:
    inset var(--wc-pad) 1px 0 var(--ws-surface),
    inset 0 1px 0 var(--ws-hairline);
}
.wc-setting small {
  display: block;
  font-size: 13px;
  color: var(--ws-on-variant);
}
.wc .wc-switch {
  position: relative;
  flex: none;
  width: 52px;
  height: 32px;
  border-radius: 16px;
  box-shadow: inset 0 0 0 2px var(--ws-outline);
  background: var(--ws-surface-high);
  transition: background-color var(--ws-dur-1) var(--ws-ease);
}
.wc .wc-switch > span {
  position: absolute;
  top: 50%;
  left: 8px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--ws-outline);
  transform: translateY(-50%);
  transition:
    left var(--ws-dur-1) var(--ws-ease),
    width var(--ws-dur-1),
    height var(--ws-dur-1);
}
.wc .wc-switch[aria-checked='true'] {
  background: var(--ws-primary);
  box-shadow: none;
}
.wc .wc-switch[aria-checked='true'] > span {
  left: 24px;
  width: 24px;
  height: 24px;
  background: var(--ws-on-primary);
}
.wc .wc-switch:disabled {
  opacity: 0.38;
}
.wc .wc-switch[aria-busy='true'] > span {
  animation: wc-pulse 0.5s infinite alternate;
}
.wn .wc .wc-switch {
  width: 40px;
  height: 20px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px var(--wn-stroke-strong);
  background: none;
}
.wn .wc .wc-switch > span {
  left: 4px;
  width: 12px;
  height: 12px;
  background: var(--ws-on-variant);
}
.wn .wc .wc-switch[aria-checked='true'] {
  background: var(--ws-primary);
}
.wn .wc .wc-switch[aria-checked='true'] > span {
  left: 24px;
  width: 12px;
  height: 12px;
  background: var(--ws-on-primary);
}
.wx .wc .wc-switch {
  width: 38px;
  height: 22px;
  border-radius: 11px;
  box-shadow: none;
  background: var(--wx-fill-strong);
}
.wx .wc .wc-switch > span,
.wx .wc .wc-switch[aria-checked='true'] > span {
  left: 2px;
  width: 18px;
  height: 18px;
  background: #fff;
  box-shadow: 0 1px 2px color-mix(in srgb, #000 25%, transparent);
}
.wx .wc .wc-switch[aria-checked='true'] > span {
  left: 18px;
}
.wx .wc .wc-switch[aria-checked='true'] {
  background: var(--ws-primary);
}

/* Checkbox · Radio — 카드 안 줄 단위 */
.wc .wc-check-sample fieldset.wc-card {
  padding: 16px 0 8px;
}
.wc .wc-check-sample fieldset.wc-card > legend {
  float: left;
  width: 100%;
  padding: 0 var(--wc-pad) 4px;
}
.wc-check-sample fieldset.wc-card > label {
  min-height: var(--wc-h);
  padding: 0 var(--wc-pad);
}
.wc-check-sample fieldset.wc-card > label:hover {
  background: var(--ws-hover);
}
.wc-check-sample label.is-nested {
  padding-left: calc(var(--wc-pad) + 30px);
}
.wc-check-sample label.is-invalid {
  color: var(--ws-danger);
}

/* Select · Picker */
.wc-picker-sample {
  position: relative;
}
.wc-picker-sample > span {
  font-size: 14px;
  font-weight: 500;
  color: var(--ws-on-variant);
  margin-bottom: -10px;
}
.wc .wc-picker-trigger {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
}
.wc-picker-pop {
  position: relative;
  z-index: 2;
  max-width: 320px;
  border-radius: var(--wc-pop-r);
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-2);
}
.wc-picker-pop ul {
  list-style: none;
  margin: 0;
  padding: 8px 0;
  max-height: 240px;
  overflow: auto;
}
.wc-picker-sample.is-sheet .wc-picker-pop {
  max-width: none;
  margin: 0 -16px;
  border-radius: 28px 28px 0 0;
}
.wc-sheet-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 12px 0 24px;
  font-size: 18px;
}

/* Slider */
.wc-slider-sample .wc-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.wc-slider-field {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 12px;
  align-items: center;
}
.wc-slider-field > label {
  font-weight: 500;
}
.wc-slider-field > .wc-range {
  grid-column: 1 / -1;
}
.wc-slider-field > output {
  grid-row: 1;
  grid-column: 2;
  color: var(--ws-primary);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.wc .wc-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  min-width: 120px;
  height: var(--wc-h);
  margin: 0;
  background: transparent;
  --fill: 0%;
}
.wc .wc-range::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background:
    linear-gradient(var(--ws-primary), var(--ws-primary)) 0 / var(--fill) 100% no-repeat,
    var(--ws-primary-container);
}
.wc .wc-range::-moz-range-track {
  height: 4px;
  border-radius: 2px;
  background: var(--ws-primary-container);
}
.wc .wc-range::-moz-range-progress {
  height: 4px;
  border-radius: 2px;
  background: var(--ws-primary);
}
.wc .wc-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  margin-top: -8px;
  border-radius: 50%;
  background: var(--ws-primary);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--ws-primary) 0%, transparent);
  transition: box-shadow var(--ws-dur-1);
}
.wc .wc-range::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background: var(--ws-primary);
}
.wc .wc-range:active::-webkit-slider-thumb {
  box-shadow: 0 0 0 10px color-mix(in srgb, var(--ws-primary) 14%, transparent);
}
.wn .wc .wc-range::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  background: var(--ws-primary);
  box-shadow:
    0 0 0 4px var(--ws-surface),
    0 0 0 5px var(--wn-stroke);
}
.wx .wc .wc-range::-webkit-slider-thumb {
  background: #fff;
  box-shadow:
    0 0 0 0.5px var(--wx-stroke),
    0 1px 3px color-mix(in srgb, #000 25%, transparent);
}
.wc .wc-range:focus-visible {
  outline: 0;
}
.wc .wc-range:focus-visible::-webkit-slider-thumb {
  box-shadow:
    0 0 0 3px var(--ws-surface),
    0 0 0 5px var(--ws-primary);
}
.wc-range-pair {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 8px;
  align-items: center;
}
.wc-range-pair .wc-input {
  width: 100%;
}
.wc-slider-sample fieldset > .wc-row {
  flex-wrap: nowrap;
}
.wc-slider-sample fieldset > .wc-row .wc-input {
  flex: 1;
  width: 0;
}

/* Search field — 알약 검색창 */
.wc-search-sample form {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.wc-search {
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: var(--wc-field-h);
  padding: 0 4px 0 16px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-1);
  color: var(--ws-on-variant);
}
.wc-search:focus-within {
  box-shadow: inset 0 0 0 2px var(--ws-primary);
}
.wc .wc-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: none;
  padding: 0 8px;
  font: inherit;
  color: var(--ws-on);
  outline: none;
}
.wc .wc-search input::-webkit-search-cancel-button {
  display: none;
}
.wn .wc-search {
  padding-left: 10px;
  border-radius: 4px;
  box-shadow:
    inset 0 0 0 1px var(--wn-stroke),
    inset 0 -1px 0 var(--wn-stroke-strong);
}
.wn .wc-search:focus-within {
  box-shadow:
    inset 0 0 0 1px var(--wn-stroke),
    inset 0 -2px 0 var(--ws-primary);
}
.wx .wc-search {
  padding-left: 8px;
  border-radius: 6px;
  background: var(--wx-fill);
  box-shadow: none;
}
.wx .wc-search:focus-within {
  box-shadow: var(--wx-ring);
}

/* Menu */
.wc-menu-sample .wc-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 8px var(--wc-pad);
}
.wc-menu-sample .wc-card > span {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
}

/* Tabs — 글자 + 아래 굵은 선 */
.wc-tabs-sample .wc-card.is-list {
  display: flex;
  flex-direction: column;
}
.wc-tablist {
  display: flex;
  overflow-x: auto;
  box-shadow: inset 0 -1px 0 var(--ws-hairline);
  scrollbar-width: none;
}
.wc .wc-tablist [role='tab'] {
  position: relative;
  flex: 1 0 auto;
  min-height: var(--wc-h);
  padding: 0 16px;
  color: var(--ws-on-variant);
  font-weight: 500;
  white-space: nowrap;
}
.wc .wc-tablist [role='tab']:hover {
  background: var(--ws-hover);
}
.wc .wc-tablist [role='tab'][aria-selected='true'] {
  color: var(--ws-primary);
}
.wc .wc-tablist [role='tab'][aria-selected='true']::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: min(100% - 16px, 56px);
  height: 3px;
  border-radius: 3px 3px 0 0;
  background: var(--ws-primary);
  transform: translateX(-50%);
}
.wc-tabpanel {
  padding: var(--wc-pad);
  min-height: 72px;
}
.wn .wc .wc-tablist [role='tab'] {
  flex: none;
}
.wn .wc .wc-tablist [role='tab'][aria-selected='true'] {
  color: var(--ws-on);
  font-weight: 600;
}
.wn .wc .wc-tablist [role='tab'][aria-selected='true']::after {
  width: 16px;
  height: 3px;
  border-radius: 2px;
  bottom: 4px;
}
.wx .wc-tabs-sample .wc-card.is-list {
  overflow: visible;
  padding-top: 0;
}
.wx .wc-tablist {
  align-self: center;
  margin-top: -11px;
  padding: 2px;
  border-radius: 7px;
  background: var(--wx-fill-strong);
  box-shadow: none;
}
.wx .wc .wc-tablist [role='tab'] {
  flex: none;
  min-height: 22px;
  padding: 0 12px;
  border-radius: 5px;
  color: var(--ws-on);
  font-weight: 400;
}
.wx .wc .wc-tablist [role='tab'][aria-selected='true'] {
  background: var(--ws-surface);
  color: var(--ws-on);
  box-shadow: 0 1px 2px color-mix(in srgb, #000 15%, transparent);
}
.wx .wc .wc-tablist [role='tab'][aria-selected='true']::after {
  display: none;
}

/* 단계 진행 */
.wc-steps {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}
.wc-steps li {
  flex: 1;
  display: flex;
  align-items: flex-start;
}
.wc-steps li:first-child {
  flex: none;
}
.wc-steps li + li::before {
  content: '';
  flex: 1;
  height: 2px;
  margin: 13px 8px 0;
  border-radius: 1px;
  background: var(--ws-outline-variant);
}
.wc-steps li.is-complete + li::before,
.wc-steps li.is-current:not(:first-child)::before {
  background: var(--ws-primary);
}
.wc .wc-steps button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: var(--ws-on-variant);
  font-size: 13px;
}
.wc-steps button > span {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ws-surface-high);
  font-weight: 600;
  font-size: 14px;
}
.wc-steps li.is-current button > span,
.wc-steps li.is-complete button > span {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.wc .wc-steps li.is-current button {
  color: var(--ws-on);
  font-weight: 600;
}
.wc-wizard-sample.is-compact .wc-steps small {
  display: none;
}
.wc-step-compact {
  font-size: 14px;
  font-weight: 600;
  color: var(--ws-primary);
}
.wc-wizard-sample section.wc-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.wc-wizard-sample h3 {
  font-size: 20px;
  font-weight: 600;
}
.wc-wizard-sample dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 24px;
}
.wc-wizard-sample dt {
  color: var(--ws-on-variant);
}
.wc-wizard-sample dd {
  margin: 0;
}
.wc-wizard-actions {
  justify-content: flex-end;
}

/* Avatar */
.wc-avatar {
  --size: 40px;
  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: color-mix(in srgb, hsl(var(--hue, 0) 60% 50%) 22%, var(--ws-surface));
  color: color-mix(in srgb, hsl(var(--hue, 0) 60% 30%) 85%, var(--ws-on));
  font-weight: 600;
  font-size: calc(var(--size) * 0.4);
}
.wc-avatar.is-sm {
  --size: 32px;
}
.wc-avatar.is-lg {
  --size: 56px;
}
.wc-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}
.wc-avatar.is-more {
  background: var(--ws-surface-high);
  color: var(--ws-on-variant);
  font-size: 12px;
}
.wc-presence {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 30%;
  height: 30%;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--ws-surface);
}
.wc-presence.is-online {
  background: var(--ws-primary);
}
.wc-presence.is-away {
  background: var(--ws-warning);
}
.wc-presence.is-offline {
  background: var(--ws-outline);
}
.wc-avatar-group {
  display: flex;
}
.wc-avatar-group > .wc-avatar {
  box-shadow: 0 0 0 2px var(--ws-surface);
}
.wc-avatar-group > .wc-avatar + .wc-avatar {
  margin-left: -8px;
}
.wc-avatar-sample .wc-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.wc-avatar-sample .wc-row {
  gap: 16px;
}

/* 목록 줄 */
.wc-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.wc-list > li {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: var(--wc-row-h);
  padding: 8px var(--wc-pad);
}
.wc-list > li + li {
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.wm .wc-list[role='listbox'] > li {
  min-height: 72px;
}
.wc-list[role='listbox'] {
  outline: 0;
}
.wc-list[role='listbox'] > li {
  cursor: pointer;
}
.wc-list[role='listbox'] > li:hover {
  background: var(--ws-hover);
}
.wc-list > li.is-selected {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  box-shadow: none;
}
.wc-list > li.is-selected + li {
  box-shadow: none;
}
.wc-list[role='listbox']:focus-visible > li.is-selected {
  box-shadow: inset 0 0 0 2px var(--ws-primary);
}
.wc-list-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.wc-list-text > :is(strong, span) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wc-list-text > strong {
  font-weight: 500;
}
.wc-list-text > span:not(.wc-list-title) {
  color: var(--ws-on-variant);
  font-size: 0.875em;
}
.wc-list > li.is-selected .wc-list-text > span,
.wc-list > li.is-selected time {
  color: inherit;
  opacity: 0.8;
}
.wc-list time {
  color: var(--ws-on-variant);
  font-size: 12px;
  align-self: flex-start;
  margin-top: 4px;
}
.wc-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--ws-primary);
  vertical-align: 2px;
}
.wc-list-link {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  align-self: stretch;
  color: inherit;
  text-decoration: none;
}
.wc-list-link > :last-child {
  color: var(--ws-on-variant);
}
.wc-list-sample h4 {
  margin: 8px 0 -8px;
  padding: 0 4px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ws-primary);
}
.wn .wc-list-sample h4,
.wx .wc-list-sample h4 {
  color: var(--ws-on);
  font-weight: 600;
}

/* Empty state */
.wc-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.wc .wc-chip {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 16px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px var(--ws-outline);
  font-size: 14px;
  font-weight: 500;
  color: var(--ws-on-variant);
}
.wc .wc-chip[aria-checked='true'] {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  box-shadow: none;
}
.wc .wc-chip:hover {
  background: var(--ws-hover);
}
.wc-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 40px 24px;
}
.wc-empty.is-compact {
  padding: 24px 16px;
  background: var(--ws-surface);
  border-radius: var(--wc-card-r);
}
.wc-empty h3,
.wc-empty strong {
  font-size: 20px;
  font-weight: 600;
}
.wc-empty.is-compact strong {
  font-size: 16px;
}
.wc-empty p {
  color: var(--ws-on-variant);
  max-width: 34ch;
}
.wc-empty .wc-btn {
  margin-top: 12px;
}
.wc-empty-icon {
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  margin-bottom: 8px;
  border-radius: 50%;
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
}

/* Date picker */
.wc-date-sample {
  position: relative;
}
.wc-date-sample > label {
  font-size: 14px;
  font-weight: 500;
  color: var(--ws-on-variant);
  margin-bottom: -10px;
}
.wc-date-sample > .wc-row {
  flex-wrap: nowrap;
}
.wc-date-sample > .wc-row .wc-input {
  flex: 1;
  max-width: 220px;
}
.wc-calendar {
  width: max-content;
  max-width: 100%;
  padding: 16px 12px 8px;
  border-radius: 28px;
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-2);
}
.wn .wc-calendar {
  border-radius: 8px;
}
.wx .wc-calendar {
  border-radius: 10px;
  padding: 10px;
}
.wc-date-sample.is-sheet .wc-calendar {
  width: auto;
  margin: 0 -16px;
  border-radius: 28px 28px 0 0;
}
.wc-cal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 4px 8px 12px;
}
.wc-cal-head strong {
  order: -1;
  flex: 1;
  font-weight: 600;
}
.wc-calendar table {
  border-collapse: collapse;
  margin: 0 auto;
}
.wc-calendar th {
  font-size: 12px;
  font-weight: 500;
  color: var(--ws-on-variant);
  height: 32px;
}
.wc-calendar td {
  padding: 2px;
  text-align: center;
}
.wc .wc-calendar td button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.wn .wc .wc-calendar td button {
  width: 36px;
  height: 36px;
}
.wx .wc .wc-calendar td button {
  width: 28px;
  height: 28px;
  font-size: 12px;
}
.wc .wc-calendar td button:hover {
  background: var(--ws-hover);
}
.wc .wc-calendar td button.is-outside {
  color: var(--ws-on-muted);
}
.wc .wc-calendar td button.is-today {
  box-shadow: inset 0 0 0 1px var(--ws-primary);
  color: var(--ws-primary);
}
.wc .wc-calendar td button.is-selected {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.wc .wc-calendar td button:disabled {
  color: var(--ws-on-muted);
  opacity: 0.38;
  background: none;
}
.wc-cal-foot {
  justify-content: flex-end;
  padding-top: 4px;
}

/* 플랫폼 공통: 작은 화면 */
@container (max-width: 360px) {
  .wc-calendar {
    padding-inline: 4px;
  }
}
.wc-progress-sample .wc-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.wc-skeleton-card > div > .wc-avatar {
  grid-row: span 2;
}
.wc-slider-sample fieldset.wc-card {
  gap: 8px;
}
.wc-slider-sample fieldset > .wc-row:first-of-type {
  flex-direction: column;
  align-items: stretch;
  gap: 0;
}
.wc-slider-sample fieldset > .wc-row .wc-range {
  min-width: 0;
}
.wc fieldset.wc-card {
  padding: var(--wc-pad);
}
.wc fieldset.wc-card > legend {
  float: left;
  width: 100%;
  padding: 0 0 8px;
}

/* ── WSDS 0.1.4: Snackbar · Segmented · Filter chips · Tooltip/Popover · Combobox · Data table ── */
.wc .wc-card.is-list {
  list-style: none;
  margin: 0;
}
.wc-line {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: var(--wc-row-h);
  padding: 0 8px 0 var(--wc-pad);
}
.wc-line > span:first-of-type {
  flex: 1;
  min-width: 0;
}
.wc-line + .wc-line {
  box-shadow:
    inset var(--wc-pad) 1px 0 var(--ws-surface),
    inset 0 1px 0 var(--ws-hairline);
}
.wc-line > .ws-icon {
  color: var(--ws-on-variant);
}
.wc-snack-region {
  min-height: 72px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-top: auto;
}
.wc-snack {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 420px;
  min-height: 48px;
  padding: 4px 4px 4px 16px;
  border-radius: 12px;
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  box-shadow: var(--ws-shadow-2);
  font-size: 14px;
  animation: wc-rise var(--ws-dur-2) var(--ws-ease);
}
.wc-snack > span {
  flex: 1;
}
.wc .wc-snack-action {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--ws-inverse-primary);
  font-weight: 700;
}
.wc .wc-snack-action:hover {
  background: color-mix(in srgb, var(--ws-on-inverse) 12%, transparent);
}
.wn .wc-snack {
  border-radius: 8px;
}
.wx .wc-snack {
  border-radius: 10px;
}

.wc-seg {
  display: inline-flex;
  align-self: flex-start;
  padding: 3px;
  gap: 2px;
  border-radius: var(--wc-btn-r);
  background: var(--ws-surface);
  box-shadow: inset 0 0 0 1px var(--ws-outline-variant);
}
.wc .wc-seg [role='radio'] {
  min-width: 72px;
  min-height: calc(var(--wc-h) - 6px);
  padding: 0 16px;
  border-radius: var(--wc-btn-r);
  color: var(--ws-on-variant);
  font-weight: 500;
}
.wc .wc-seg [role='radio']:hover {
  background: var(--ws-hover);
}
.wc .wc-seg [role='radio'][aria-checked='true'] {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.wn .wc .wc-seg [role='radio'][aria-checked='true'],
.wx .wc .wc-seg [role='radio'][aria-checked='true'] {
  background: var(--ws-surface-high, var(--ws-bg));
  color: var(--ws-on);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.12);
}
.wn .wc .wc-seg [role='radio'][aria-checked='true'] {
  box-shadow: inset 0 -3px 0 var(--ws-primary);
}
.wc-stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.wc-stat strong {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.wc .wc-chip[aria-pressed='true'] {
  gap: 6px;
  padding-left: 10px;
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  box-shadow: none;
}
.wm .wc .wc-chip {
  min-height: 40px;
  border-radius: 20px;
}

.wc-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px;
}
.wc-tip-anchor {
  position: relative;
  display: inline-flex;
}
.wc-tip-anchor.is-end {
  margin-left: auto;
}
.wc-tip {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 3;
  padding: 6px 10px;
  border-radius: 6px;
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  font-size: 12px;
  white-space: nowrap;
  pointer-events: none;
  animation: wc-rise var(--ws-dur-1, 120ms) var(--ws-ease);
}
.wc-popover {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 3;
  width: 260px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border-radius: var(--wc-pop-r);
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-2);
}
.wc-popover::before {
  content: '';
  position: absolute;
  top: -6px;
  right: 28px;
  width: 12px;
  height: 12px;
  rotate: 45deg;
  background: inherit;
}
.wc-tip-sample {
  min-height: 260px;
}

.wc-combo {
  position: relative;
  display: flex;
}
.wc-combo .wc-input {
  flex: 1;
  padding-right: 36px;
}
.wc-combo-caret {
  position: absolute;
  right: 10px;
  top: 50%;
  translate: 0 -50%;
  color: var(--ws-on-variant);
  pointer-events: none;
}
.wc-pop-none {
  padding: 8px var(--ws-opt-pad);
}
:is(.wc-combo-sample, .wc-picker-sample) .ws-pop-anchor {
  max-width: 360px;
}
/* 겹쳐 띄운 목록이 예제 틀에서 잘리지 않게 자리를 둔다. */
:is(.wc-combo-sample, .wc-picker-sample, .wc-menu-sample, .wc-search-sample) {
  min-height: 400px;
}
.wc-combo-sample label {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  max-width: 360px;
}

.wc-table-bar {
  justify-content: space-between;
  font-size: 14px;
  color: var(--ws-on-variant);
}
.wc-table-wrap {
  overflow-x: auto;
}
.wc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.wc-table :is(th, td) {
  height: var(--wc-row-h);
  padding: 0 12px;
  text-align: left;
  white-space: nowrap;
  box-shadow: inset 0 -1px 0 var(--ws-hairline);
}
.wc-table thead th {
  font-size: 13px;
  font-weight: 600;
  color: var(--ws-on-variant);
  background: var(--ws-surface);
}
.wc-table tbody th {
  font-weight: 500;
}
.wc .wc-table thead button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 32px;
  font-weight: 600;
}
.wc-table .is-num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.wc-table .is-num button {
  flex-direction: row-reverse;
}
.wc-table .is-check {
  width: 44px;
}
.wc-table tbody tr:hover {
  background: var(--ws-hover);
}
.wc-table tbody tr[aria-selected='true'] {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
}
.wc-status {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}
.wc-status.is-done {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
}
.wc-status.is-doing {
  background: var(--ws-warning-container);
  color: var(--ws-on-warning-container);
}
.wc-status.is-wait {
  box-shadow: inset 0 0 0 1px var(--ws-outline-variant);
  color: var(--ws-on-variant);
}
@media (prefers-reduced-motion: reduce) {
  .wc-snack,
  .wc-tip {
    animation: none;
  }
}

/* WSDS 0.1.7 — 입력·탐색·표시 공통 예제 (common/Structure.tsx) */
.wc-title {
  font-size: 1.0625em;
  font-weight: 700;
  color: var(--ws-on);
}
.wc-spacer {
  flex: 1;
}
.wc-form {
  gap: 14px;
}
.wc .wc-field > label {
  font-size: 14px;
  font-weight: 500;
  color: var(--ws-on-variant);
}
.wc .wc-error {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.wc .wc-affix {
  position: relative;
  display: flex;
}
.wc .wc-affix > .wc-input {
  flex: 1;
  padding-right: calc(var(--wc-h) + 8px);
}
.wc .wc-affix > .wc-icon-btn {
  position: absolute;
  right: 2px;
  top: 50%;
  translate: 0 -50%;
}
.wc .wc-textarea {
  padding-block: 10px;
  resize: vertical;
  min-height: calc(var(--wc-field-h) * 2);
  font: inherit;
  color: var(--ws-on);
  background: var(--ws-surface);
}
.wc .wc-count {
  align-self: flex-end;
}
.wc-crumbs ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 14px;
}
.wc-crumbs li {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: var(--ws-on-variant);
}
.wc .wc-crumb {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  border-radius: 6px;
  color: var(--ws-primary);
}
.wc .wc-crumb:hover {
  background: var(--ws-hover);
  text-decoration: underline;
}
.wc-crumbs [aria-current] {
  padding: 4px 6px;
  font-weight: 600;
  color: var(--ws-on);
}
.wc-crumbs.is-path {
  padding: 4px 8px;
  border-radius: var(--wc-field-r);
  background: var(--ws-surface);
  box-shadow: inset 0 0 0 0.5px var(--wx-stroke, var(--ws-hairline));
}
.wc-crumbs.is-path .wc-crumb {
  color: var(--ws-on);
}
.wc h3.wc-line {
  min-height: var(--wc-row-h);
}
.wc h3.wc-line:focus-visible {
  outline-offset: -2px;
}
.wc-pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.wc .wc-page {
  min-width: var(--wc-h);
  height: var(--wc-h);
  padding: 0 8px;
  border-radius: var(--wc-btn-r);
}
.wc .wc-page:hover {
  background: var(--ws-hover);
}
.wc .wc-page[aria-current='page'] {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
  font-weight: 600;
}
.wc .wc-icon-btn:disabled {
  opacity: 0.38;
  background: none;
}
.wc-acc + .wc-acc {
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.wc-acc h3 {
  font: inherit;
}
.wc .wc-acc-head {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: var(--wc-row-h);
  padding: 0 12px 0 var(--wc-pad);
  text-align: left;
  font-weight: 600;
}
.wc .wc-acc-head > span:first-child {
  flex: 1;
}
.wc .wc-acc-head > .wc-muted {
  font-weight: 400;
}
.wc .wc-acc-head:hover {
  background: var(--ws-hover);
}
.wc .wc-acc-head .ws-icon {
  color: var(--ws-on-variant);
  transition: rotate var(--ws-dur-1) var(--ws-ease);
}
.wc .wc-acc-head[aria-expanded='true'] .ws-icon {
  rotate: 180deg;
}
.wc-acc-body {
  padding: 0 var(--wc-pad) var(--wc-pad);
  color: var(--ws-on-variant);
}
.wx .wc .wc-acc-head .ws-icon {
  order: -1;
  rotate: -90deg;
}
.wx .wc .wc-acc-head[aria-expanded='true'] .ws-icon {
  rotate: 0deg;
}
.wc-toolbar {
  gap: 4px;
  padding: 6px;
}
.wc .wc-badged {
  position: relative;
}
.wc .wc-icon-btn.is-on {
  color: var(--ws-primary);
}
.wc .wc-icon-btn.is-filled {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.wc-badge {
  position: absolute;
  top: 2px;
  right: 0;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--ws-danger);
  color: var(--ws-on-primary);
  box-shadow: 0 0 0 2px var(--ws-surface);
  font-size: 11px;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
}
.wc-badge.is-dot {
  top: 6px;
  right: 6px;
  min-width: 0;
  width: 9px;
  height: 9px;
  padding: 0;
}
.wc-badge.is-status {
  position: static;
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  box-shadow: none;
}
.wx .wc-badge:not(.is-status) {
  background: var(--ws-danger);
}
.wc-sk,
.wc-sk.is-avatar {
  display: block;
  height: 12px;
  border-radius: 6px;
  background: linear-gradient(90deg, var(--ws-hover) 25%, color-mix(in srgb, var(--ws-hover) 40%, transparent) 50%, var(--ws-hover) 75%);
  background-size: 200% 100%;
  animation: wc-sk 1.4s linear infinite;
}
.wc-sk.is-avatar {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.wc-sk-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.wc-line:has(.wc-sk),
.wc-line:has(.wc-avatar-i) {
  min-height: calc(var(--wc-row-h) + 16px);
}
.wc-avatar-i {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  font-weight: 700;
}
@keyframes wc-sk {
  to {
    background-position: -200% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wc-sk {
    animation: none;
  }
}
.wc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.wc-tag {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 28px;
  padding: 0 4px 0 10px;
  border-radius: 6px;
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  font-size: 13px;
  font-weight: 500;
}
.wc-tag.is-display {
  padding-right: 10px;
  background: var(--ws-hover);
  color: var(--ws-on);
}
.wc-tag.is-status {
  padding-right: 10px;
  background: none;
  box-shadow: inset 0 0 0 1px var(--ws-outline);
  color: var(--ws-on-variant);
}
.wc .wc-tag > button {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
.wc .wc-tag > button:hover {
  background: color-mix(in srgb, currentColor 14%, transparent);
}
.wc .wc-tagbox {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  height: auto;
  padding-block: 6px;
}
.wc .wc-tagbox:focus-within {
  border-color: var(--ws-primary);
  box-shadow: inset 0 0 0 1px var(--ws-primary);
}
.wc .wc-tagbox > input {
  flex: 1;
  min-width: 120px;
  border: 0;
  outline: 0;
  background: none;
  font: inherit;
  color: inherit;
}
.wc-track {
  display: flex;
  gap: 12px;
  margin: 8px 0 0;
  padding: 0 0 4px;
  list-style: none;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.wc-slide {
  flex: 0 0 42%;
  scroll-snap-align: start;
}
.wm .wc-slide {
  flex-basis: 70%;
}
.wc .wc-slide-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 100%;
  min-height: 128px;
  text-align: left;
  color: var(--ws-on);
}
.wc .wc-slide-card > .ws-icon {
  color: var(--ws-primary);
}

/* WSDS 0.1.8 설정 템플릿 (common/Settings.tsx) — 칸지결 MobileSettingsPage 구성 */
.wc-setpage {
  gap: 12px;
}
.wc-setpage > * {
  flex: none;
}
.wc .wc-set-head {
  padding: 16px var(--wc-pad) 4px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ws-primary);
}
.wn .wc .wc-set-head,
.wx .wc .wc-set-head {
  color: var(--ws-on);
  font-weight: 600;
}
.wc label.wc-choice {
  cursor: pointer;
}
.wc label.wc-choice:hover {
  background: var(--ws-hover);
}
.wc .wc-set-row {
  justify-content: space-between;
}
.wc .wc-set-row > select {
  width: auto;
  min-width: 160px;
}
.wc-set-more {
  display: flex;
  justify-content: center;
  padding: 4px 0 8px;
}
.wc .wc-set-preview {
  margin: 4px var(--wc-pad) 0;
  padding: 12px;
  border-radius: var(--wc-field-r);
  background: var(--ws-bg);
  font-size: 1.25em;
}
.wc-set-note {
  padding: 8px var(--wc-pad) var(--wc-pad);
}
.wc-set-dialog {
  width: min(340px, calc(100% - 32px));
  padding: 20px;
  border: 0;
  border-radius: 20px;
  background: var(--ws-surface);
  color: var(--ws-on);
  font: inherit;
}
.wn .wc-set-dialog,
.wx .wc-set-dialog {
  border-radius: 10px;
}
.wc-set-dialog::backdrop {
  background: color-mix(in srgb, #000 45%, transparent);
}
.wc-set-dialog h3 {
  margin: 0 0 8px;
  font-size: 1.125em;
}
.wc-set-dialog hr {
  border: 0;
  border-top: 1px solid var(--ws-hairline);
  margin: 8px 0 12px;
}
.wc-set-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
}
.wc-set-switch input {
  width: 40px;
  height: 22px;
  accent-color: var(--ws-primary);
}
.wc-set-dialog fieldset {
  border: 0;
  padding: 0;
  margin: 0;
}
.wc-set-dialog fieldset:disabled .wc-swatches {
  opacity: 0.38;
}
.wc-set-dialog legend {
  padding: 0 0 8px;
  font-weight: 600;
}
.wc-swatches {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
}
.wc-swatch {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
}
.wc-swatch[aria-pressed='true'] {
  box-shadow:
    0 0 0 2px var(--ws-surface),
    0 0 0 4px var(--ws-on);
}
.wc-set-actions {
  justify-content: flex-end;
  margin-top: 12px;
}

/* WSDS 0.1.9 — common/Extras.tsx */
.wc-coach-sample {
  position: relative;
}
.wc [data-coach] {
  position: relative;
  z-index: 2;
  box-shadow:
    0 0 0 3px var(--ws-primary),
    0 0 0 9999px color-mix(in srgb, #000 35%, transparent);
}
.wc .wc-coach {
  position: absolute;
  z-index: 3;
  top: 84px;
  left: 16px;
  width: min(300px, calc(100% - 32px));
  padding: 14px 16px;
  border-radius: var(--wc-pop-r);
  background: var(--ws-surface);
  color: var(--ws-on);
  box-shadow: 0 8px 24px color-mix(in srgb, #000 22%, transparent);
}
.wc .wc-coach.is-sort {
  left: 110px;
}
.wc .wc-coach::before {
  content: '';
  position: absolute;
  top: -6px;
  left: 28px;
  width: 12px;
  height: 12px;
  rotate: 45deg;
  background: inherit;
}
.wc .wc-coach p {
  margin: 4px 0 8px;
  color: var(--ws-on-variant);
}
.wc .wc-coach:focus {
  outline: 0;
}
.wc-ctx-sample {
  position: relative;
}
.wc .wc-ctx-sample li.wc-line:focus-visible {
  outline-offset: -2px;
}
.wc .wc-ctx {
  position: absolute;
  z-index: 5;
}
.wc-drop {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 20px;
  border: 1.5px dashed var(--ws-outline);
  border-radius: var(--wc-card-r);
  background: var(--ws-surface);
  text-align: center;
  color: var(--ws-on-variant);
}
.wc-drop.is-plain {
  border-style: solid;
  border-color: var(--ws-hairline);
}
.wc-drop.is-over {
  border-color: var(--ws-primary);
  background: var(--ws-primary-container);
}
.wc-upline > span {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-block: 8px;
}
.wc-upline progress {
  width: 100%;
  height: 4px;
  accent-color: var(--ws-primary);
}
.wc .ws-icon.is-error {
  color: var(--ws-danger);
}
.wc .ws-icon.is-ok {
  color: var(--ws-primary);
}
.wc-stars,
.wc-rate-input {
  display: inline-flex;
  gap: 2px;
  color: var(--ws-outline);
}
.wc .ws-icon.is-on {
  color: var(--ws-warning);
}
.wc-rate-input label {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  cursor: pointer;
  border-radius: 50%;
}
.wc-rate-input label:has(input:focus-visible) {
  outline: 2px solid var(--ws-primary);
}
.wc .wc-link {
  color: var(--ws-primary);
  text-decoration: underline;
}
.wc-otp {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.wc-otp-box {
  position: relative;
}
.wc .wc-otp-input {
  position: absolute;
  inset: 0;
  width: 100%;
  opacity: 0;
  font-size: 16px;
}
.wc-otp-cells {
  display: flex;
  gap: 8px;
}
.wc-otp-cells span {
  display: grid;
  place-items: center;
  width: 44px;
  height: 52px;
  border: 1px solid var(--ws-outline);
  border-radius: var(--wc-field-r);
  font-size: 22px;
  font-weight: 600;
}
.wc-otp-box:focus-within .wc-otp-cells .is-active {
  border-color: var(--ws-primary);
  box-shadow: inset 0 0 0 1px var(--ws-primary);
}
.wc-otp-cells .is-error {
  border-color: var(--ws-danger);
}
.wc .wc-tree {
  margin: 0;
  padding: 4px 0;
  list-style: none;
}
.wc .wc-tree [role='treeitem'] {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: var(--wc-row-h);
  padding-inline-end: 8px;
  cursor: pointer;
}
.wc .wc-tree [role='treeitem']:hover {
  background: var(--ws-hover);
}
.wc .wc-tree [role='treeitem'][aria-selected='true'] {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
}
.wc .wc-tree [role='treeitem']:focus-visible {
  outline-offset: -2px;
}
.wc-tree-arrow {
  display: inline-grid;
  place-items: center;
  width: 20px;
  color: var(--ws-on-variant);
}
.wc [aria-expanded='true'] > .wc-tree-arrow .ws-icon {
  rotate: 90deg;
}
.wc-num {
  display: flex;
  align-items: center;
  gap: 8px;
}
.wc .wc-num > .wc-input {
  width: 80px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

/* 토큰 킷 · 아이콘 세트 (Foundations.tsx) */
.wc-tk, .wc-ic { background: var(--ws-bg); color: var(--ws-on); padding: var(--ws-space-4); display: flex; flex-direction: column; gap: var(--ws-space-3); min-height: 100%; }
.wc-tk h3 { font-size: var(--ws-text-label); font-weight: var(--ws-weight-semibold); color: var(--ws-on-variant); margin-top: var(--ws-space-2); }
.wc-tk-head { display: flex; align-items: center; justify-content: space-between; gap: var(--ws-space-3); font-size: var(--ws-text-heading); }
.wc-tk-mode { display: inline-flex; border: var(--ws-border-1) solid var(--ws-outline-variant); border-radius: var(--ws-radius-full); padding: var(--ws-space-half); gap: var(--ws-space-half); background: var(--ws-surface); }
.wc-tk-mode button { min-height: 36px; min-width: 44px; padding: 0 var(--ws-space-3); border-radius: var(--ws-radius-full); font-size: var(--ws-text-label); color: var(--ws-on-variant); }
.wc-tk-mode button[aria-pressed='true'] { background: var(--ws-primary); color: var(--ws-on-primary); }
.wc-tk-mode button:focus-visible, .wc-ic-cell:focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; }
.wc-tk-group small, .wc-ic section > small { display: block; font-size: var(--ws-text-caption); color: var(--ws-on-muted); margin-bottom: var(--ws-space-1); }
.wc-tk-swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: var(--ws-space-2); }
.wc-tk-sw { display: grid; grid-template-columns: 1fr auto; gap: 2px var(--ws-space-1); background: var(--ws-surface); border: var(--ws-border-1) solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); padding: var(--ws-space-2); font-size: var(--ws-text-caption); }
.wc-tk-sw .chip { grid-column: 1 / -1; height: 40px; border-radius: var(--ws-radius-sm); border: var(--ws-border-1) solid var(--ws-outline-variant); display: grid; place-items: center; font-weight: var(--ws-weight-bold); font-size: var(--ws-text-body); }
.wc-tk-sw .name { font-weight: var(--ws-weight-medium); font-size: var(--ws-text-label); }
.wc-tk-sw code { grid-column: 1; color: var(--ws-on-muted); font-family: var(--ws-font-mono); font-size: 11px; overflow-wrap: anywhere; }
.wc-tk-sw .ratio { grid-column: 2; grid-row: 2 / 4; align-self: center; font-variant-numeric: tabular-nums; padding: 2px 6px; border-radius: var(--ws-radius-full); background: var(--ws-danger-container); color: var(--ws-on-danger-container); }
.wc-tk-sw .ratio.mid { background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.wc-tk-sw .ratio.ok { background: var(--ws-success-container); color: var(--ws-on-success-container); }
.wc-tk-bars { display: grid; gap: var(--ws-space-1); }
.wc-tk-bar { display: grid; grid-template-columns: 84px 1fr; align-items: center; gap: var(--ws-space-2); font-size: var(--ws-text-caption); }
.wc-tk-bar code, .wc-tk-type code, .wc-tk-shapes code { font-family: var(--ws-font-mono); color: var(--ws-on-muted); font-size: 11px; }
.wc-tk-bar i { display: block; height: 12px; background: var(--ws-primary); border-radius: 2px; min-width: 2px; }
.wc-tk-type .row { display: grid; grid-template-columns: 64px 1fr; align-items: baseline; gap: var(--ws-space-2); padding: var(--ws-space-1) 0; border-bottom: var(--ws-border-1) solid var(--ws-divider); }
.wc-tk-type .row span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wc-tk-shapes { display: flex; flex-wrap: wrap; gap: var(--ws-space-3); }
.wc-tk-shapes .shape { width: 88px; height: 64px; background: var(--ws-surface); border: var(--ws-border-1) solid var(--ws-outline-variant); display: grid; place-items: end start; padding: var(--ws-space-1) var(--ws-space-2); }
.wc-tk-shapes .shape.lift { border-color: transparent; border-radius: var(--ws-radius-md); }
.wc-tk-controls { display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--ws-space-2); }
.wc-tk-controls span { display: inline-grid; place-items: center; padding: 0 var(--ws-space-4); border-radius: var(--ws-radius-full); background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-size: var(--ws-text-label); }
.wc-tk-controls .touch { width: var(--ws-touch); height: var(--ws-touch); padding: 0; border-radius: var(--ws-radius-md); background: none; border: var(--ws-border-2) dashed var(--ws-outline); color: var(--ws-on-variant); font-size: 10px; text-align: center; }
.wc-tk.thumb, .wc-ic.thumb { padding: var(--ws-space-3); gap: var(--ws-space-2); }
.wc-ic-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ws-space-2); }
.wc-ic-search { flex: 1 1 200px; display: flex; align-items: center; gap: var(--ws-space-2); min-height: var(--ws-control-sm); padding: 0 var(--ws-space-3); background: var(--ws-surface); border: var(--ws-border-1) solid var(--ws-input-border); border-radius: var(--ws-radius-full); color: var(--ws-on-variant); }
.wc-ic-search:focus-within { border: var(--ws-border-2) solid var(--ws-primary); }
.wc-ic-search input { flex: 1; min-width: 0; border: 0; background: none; outline: none; color: var(--ws-on); font-size: var(--ws-text-label); }
.wc-ic-fill { display: inline-flex; align-items: center; gap: var(--ws-space-1); font-size: var(--ws-text-label); min-height: var(--ws-touch); }
.wc-ic section > small span { color: var(--ws-on-variant); font-variant-numeric: tabular-nums; }
.wc-ic-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: var(--ws-space-1); }
.wc-ic-cell { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--ws-space-1); min-height: 76px; padding: var(--ws-space-2) var(--ws-space-1); border-radius: var(--ws-radius-md); color: var(--ws-on); background: var(--ws-surface); border: var(--ws-border-1) solid var(--ws-outline-variant); }
.wc-ic-cell:hover { background: var(--ws-surface-high); }
.wc-ic-cell code { font-family: var(--ws-font-mono); font-size: 10px; color: var(--ws-on-muted); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wc-ic-status, .wc-ic-empty { font-size: var(--ws-text-caption); color: var(--ws-on-muted); }

/* 목차 Table of contents (Toc.tsx) */
.wc-toc { display: flex; flex-direction: column; gap: var(--ws-space-3); padding: var(--ws-space-4); background: var(--ws-bg); color: var(--ws-on); min-height: 100%; }
.wc-toc-mode { align-self: flex-start; }
.wc-toc-frame { position: relative; display: flex; gap: var(--ws-space-4); flex: 1 1 420px; min-height: 420px; max-height: 640px; border: var(--ws-border-1) solid var(--ws-outline-variant); border-radius: var(--ws-radius-lg); background: var(--ws-surface); overflow: hidden; }
.wc-toc.thumb .wc-toc-frame { height: 100%; min-height: 300px; }
.wc-toc-body { flex: 1; min-width: 0; overflow: auto; padding: var(--ws-space-4) var(--ws-space-5) 96px; scroll-padding-top: var(--ws-space-2); }
.wc-toc-body h2 { font-size: var(--ws-text-heading); font-weight: var(--ws-weight-bold); margin-bottom: var(--ws-space-3); }
.wc-toc-body h3 { font-size: var(--ws-text-body-lg); font-weight: var(--ws-weight-semibold); margin-top: var(--ws-space-6); }
.wc-toc-body h4 { font-size: var(--ws-text-body); font-weight: var(--ws-weight-semibold); margin-top: var(--ws-space-4); }
.wc-toc-body p { color: var(--ws-on-variant); line-height: var(--ws-leading-body); margin-top: var(--ws-space-1); min-height: 48px; }
.wc-toc-body section.sub { padding-left: var(--ws-space-3); }
.wc-toc-body :is(h3, h4):focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; border-radius: 2px; }
.wc-toc-side { flex: none; width: 200px; display: flex; flex-direction: column; gap: var(--ws-space-2); padding: var(--ws-space-4) var(--ws-space-3) var(--ws-space-4) 0; }
.wc-toc-side > b, .wc-toc-sheet-head b { font-size: var(--ws-text-label); font-weight: var(--ws-weight-semibold); color: var(--ws-on-variant); }
.wc-toc-list { display: flex; flex-direction: column; gap: var(--ws-space-half); overflow: auto; min-height: 0; border-left: var(--ws-border-1) solid var(--ws-divider); }
.wc-toc-list a { display: flex; align-items: center; min-height: var(--ws-control-sm); padding: 0 var(--ws-space-3); margin-left: calc(-1 * var(--ws-border-1)); border-left: var(--ws-border-2) solid transparent; border-radius: 0 var(--ws-radius-sm) var(--ws-radius-sm) 0; color: var(--ws-on-variant); font-size: var(--ws-text-label); }
.wc-toc-list li.sub a { padding-left: calc(var(--ws-space-3) + var(--ws-space-3)); }
.wc-toc-list a:hover { background: var(--ws-surface-high); }
.wc-toc-list a[aria-current] { border-left-color: var(--ws-primary); color: var(--ws-on); font-weight: var(--ws-weight-semibold); }
.wc-toc-list a:focus-visible, .wc-toc-trigger:focus-visible, .wc-toc-close:focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; }
.wc-toc-trigger { position: absolute; right: var(--ws-space-4); bottom: var(--ws-space-4); display: inline-flex; align-items: center; justify-content: center; gap: var(--ws-space-2); height: var(--ws-control-lg); padding: 0 var(--ws-space-5) 0 var(--ws-space-4); border-radius: var(--ws-radius-lg); background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: var(--ws-weight-medium); box-shadow: var(--ws-shadow-2); }
.wc-toc-trigger > .ws-icon, .wc-toc-close > .ws-icon { display: block; }
.wc-toc-scrim { position: absolute; inset: 0; background: var(--ws-scrim); display: flex; align-items: flex-end; }
.wc-toc-sheet { width: 100%; height: 75%; max-height: 85%; display: flex; flex-direction: column; gap: var(--ws-space-2); padding: var(--ws-space-3) var(--ws-space-4) var(--ws-space-4); background: var(--ws-surface); border-radius: var(--ws-radius-2xl) var(--ws-radius-2xl) 0 0; box-shadow: var(--ws-shadow-3); }
.wc-toc-sheet > nav { display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
.wc-toc-sheet-head { display: flex; align-items: center; justify-content: space-between; }
.wc-toc-close { display: inline-flex; align-items: center; justify-content: center; width: var(--ws-touch); height: var(--ws-touch); border-radius: var(--ws-radius-full); color: var(--ws-on-variant); }
.wc-toc-empty { font-size: var(--ws-text-label); color: var(--ws-on-muted); padding: var(--ws-space-3) 0; }
.wc-ic-search input:focus-visible { outline: none; }
.wc-toc-sheet > .wc-ic-search, .wc-toc-sheet-head { flex: none; }
.wc-toc-sheet > nav { flex: 1; }
/* RTL 미리보기: 방향 아이콘만 좌우 뒤집기(WSDS iconography "RTL 뒤집기") */
.wc-ic-cell.is-flip svg { transform: scaleX(-1); }
.wc-ic-cell.is-flip { border-color: var(--ws-primary); }
`,"./common/comms.css":`/* WSDS 1.4.0 소통·업무 12종. 색은 --ws-* 의미 색만 쓴다. */
.wc.cm { container-type: inline-size; }
.wc.cm h3 { font-size: 20px; font-weight: 700; }
.wc.cm ul { list-style: none; padding: 0; }
.wc.cm a { color: inherit; text-decoration: none; }
.wc.cm .wc-icon-btn { flex: none; width: 48px; height: 48px; }
.wc.cm .wc-btn { min-height: max(var(--wc-h), 32px); }
.wm .wc.cm .wc-btn { min-height: 48px; }
.wc.cm .wc-icon-btn[aria-pressed='true'] { color: var(--ws-primary); }
.wc.cm time, .cm small { color: var(--ws-on-variant); font-size: 13px; font-weight: 400; font-variant-numeric: tabular-nums; }
.cm-face { display: grid; place-items: center; flex: none; width: 36px; height: 36px; border-radius: 50%; background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-style: normal; font-weight: 700; font-size: 15px; }
.cm-head { display: flex; align-items: center; gap: 12px; }
.cm-head > :first-child { flex: 1; min-width: 0; }
.cm-ph { height: 120px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.cm-none { display: grid; justify-items: center; gap: 12px; padding: 32px 0; }
.cm-acts { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.cm-tag { display: inline-flex; align-items: center; gap: 4px; color: var(--ws-primary); font-size: 14px; font-weight: 600; }
.cm-cut { display: flex; align-items: center; gap: 12px; color: var(--ws-on-variant); font-size: 13px; font-weight: 600; }
.cm-cut::before, .cm-cut::after { content: ''; flex: 1; height: 1px; background: var(--ws-outline-variant); }
.cm-cut.is-new { color: var(--ws-danger); }
.cm-cut.is-new::before, .cm-cut.is-new::after { background: var(--ws-danger); }

/* GNB */
.wc.cm-site { padding: 0; gap: 0; }
.cm-site > main, .cm-pane > main { display: grid; gap: 8px; align-content: start; padding: 24px; }
.cm-gnb { position: relative; z-index: 2; display: flex; align-items: center; gap: 8px; min-height: 64px; padding: 8px 24px; border-bottom: 1px solid var(--ws-outline-variant); background: var(--ws-surface); }
.wc.cm .cm-logo { margin-right: 24px; font-size: 20px; font-weight: 800; }
.cm-gnb nav { flex: 1; }
.cm-gnb nav > ul { display: flex; gap: 4px; }
.cm-gnb li { position: relative; }
.cm-gnb li > button, .cm-gnb li > a { display: flex; align-items: center; gap: 4px; min-height: 48px; padding: 0 12px; border: 0; border-radius: var(--ws-radius-sm); background: none; color: inherit; font: inherit; font-weight: 600; white-space: nowrap; cursor: pointer; }
.cm-gnb li > button:hover, .cm-gnb a:hover { background: var(--ws-hover); }
.cm-gnb [data-here], .cm-gnb li > [aria-current] { box-shadow: inset 0 -3px var(--ws-primary); border-radius: 0; }
.cm-gnb [aria-expanded='true'] .wc-icon, .cm-gnb [aria-expanded='true'] svg { transform: rotate(180deg); }
.wc .cm-all { display: none; }
.cm-sub { position: absolute; top: 100%; left: 0; display: grid; min-width: 200px; padding: 8px; border-radius: var(--ws-radius-md); background: var(--ws-surface); box-shadow: 0 0 0 1px var(--ws-outline-variant), 0 12px 32px -8px var(--ws-scrim); }
.cm-sub a { display: flex; align-items: center; min-height: 48px; padding: 0 12px; border-radius: var(--ws-radius-sm); }
.cm-sub a[aria-current] { background: var(--ws-selected); font-weight: 700; }
@container (max-width: 700px) {
  .wc .cm-all { display: grid; }
  .cm-gnb { padding: 8px; }
  .wc.cm .cm-logo { flex: 1; margin: 0; }
  .cm-gnb nav { display: none; position: absolute; top: 100%; left: 0; right: 0; padding: 8px; border-bottom: 1px solid var(--ws-outline-variant); background: var(--ws-surface); }
  .cm-gnb nav[data-open] { display: block; }
  .cm-gnb nav > ul { display: grid; }
  .cm-gnb li > button, .cm-gnb li > a { width: 100%; justify-content: space-between; }
  .cm-sub { position: static; padding: 0 0 0 16px; box-shadow: none; }
}

/* LNB */
.wc.cm-lnb { padding: 0; }
.cm-pane { display: grid; grid-template-columns: 232px minmax(0, 1fr); flex: 1; min-height: 420px; }
.cm-pane > nav { display: grid; gap: 4px; align-content: start; padding: 16px 12px; border-right: 1px solid var(--ws-outline-variant); background: var(--ws-surface-low); }
.wc.cm-lnb nav h3 { padding: 0 12px 8px; font-size: 16px; }
.cm-lnb section > button, .cm-lnb li a { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 0 12px; border: 0; border-radius: var(--ws-radius-sm); background: none; color: inherit; font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.cm-lnb section > button > :last-child { margin-left: auto; }
.cm-lnb section > button[aria-expanded='true'] > :last-child { transform: rotate(180deg); }
.cm-lnb li a { padding-left: 44px; font-weight: 400; }
.cm-lnb li a:hover, .cm-lnb section > button:hover { background: var(--ws-hover); }
.cm-lnb li a[aria-current] { background: var(--ws-selected); box-shadow: inset 3px 0 var(--ws-primary); font-weight: 700; }
.cm-lnb em { margin-left: auto; min-width: 24px; padding: 0 8px; border-radius: var(--ws-radius-full); background: var(--ws-primary); color: var(--ws-on-primary); font-size: 13px; font-style: normal; font-weight: 700; line-height: 22px; text-align: center; }
.wc .cm-where { display: none; }
@container (max-width: 560px) { .cm-pane > nav { border-right: 0; } }

/* 게시판 */
.cm-tools { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
.cm-tools > div { display: flex; flex-wrap: wrap; gap: 8px; }
.wc label.cm-find { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 200px; max-width: 320px; min-height: 48px; padding: 0 12px; border: 1px solid var(--ws-outline); border-radius: var(--wc-field-r); }
.cm-find:focus-within { outline: 2px solid var(--ws-primary); outline-offset: 1px; }
.cm-find input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; }
.cm-posts { border-top: 1px solid var(--ws-outline); }
.cm-posts li { border-bottom: 1px solid var(--ws-outline-variant); }
.cm-posts li[data-pin] { background: var(--ws-surface-high); }
.cm-posts a { display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; gap: 2px 12px; padding: 12px; }
.cm-posts a:hover { background: var(--ws-hover); }
.cm-posts b { font-weight: 600; }
.cm-posts li[data-read] b { color: var(--ws-on-variant); font-weight: 400; }
.cm-posts em { margin-left: 8px; color: var(--ws-danger); font-size: 13px; font-style: normal; white-space: nowrap; }
.cm-posts .wc-muted { grid-column: 2 / -1; font-size: 14px; }
.cm-re { display: inline-flex; align-items: center; gap: 4px; color: var(--ws-on-variant); font-size: 14px; }
.cm-pages { display: flex; justify-content: center; align-items: center; gap: 4px; }
.wc.cm .cm-pages .wc-btn { min-width: 48px; }
.wc.cm .cm-pages .wc-btn[aria-current] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: 700; }

/* 게시글·메일 읽기 */
.cm-post > p { max-width: 68ch; line-height: 1.7; }
.wc.cm-post h3 { font-size: 24px; line-height: 1.35; }
.cm-by { display: flex; align-items: center; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--ws-outline-variant); }
.cm-by > div { flex: 1; min-width: 0; }
.wc.cm .cm-file { display: flex; align-items: center; gap: 12px; max-width: 360px; min-height: 56px; padding: 8px 12px; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); }
.cm-file > span { flex: 1; min-width: 0; display: grid; }
.cm-next { border-block: 1px solid var(--ws-outline-variant); }
.cm-next a { display: flex; align-items: center; gap: 16px; min-height: 48px; padding: 8px 0; }
.cm-next a + a { border-top: 1px solid var(--ws-outline-variant); }
.cm-next span { flex: none; color: var(--ws-on-variant); font-size: 14px; }
.cm-post > .wc-btn { align-self: flex-start; }
.cm-out { padding: 2px 8px; border-radius: var(--ws-radius-xs); background: var(--ws-warning-container); color: var(--ws-on-warning-container); font-size: 13px; font-weight: 600; }
.wc .cm-who { display: inline-flex; align-items: center; min-height: 32px; padding: 0; border: 0; background: none; color: var(--ws-on-variant); font: inherit; font-size: 14px; cursor: pointer; }
.wm .wc .cm-who { min-height: 48px; }
.cm-dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 16px; padding: 12px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-high); font-size: 14px; }
.cm-dl dt { color: var(--ws-on-variant); } .cm-dl dd { margin: 0; overflow-wrap: anywhere; }
.wc .cm-note { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 4px 12px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-high); font-size: 14px; }
.cm-ph.is-pic { max-width: 360px; background: repeating-linear-gradient(45deg, var(--ws-surface-high) 0 12px, var(--ws-outline-variant) 12px 14px); }
.cm blockquote { margin: 0; padding: 4px 0 4px 16px; border-left: 3px solid var(--ws-outline-variant); color: var(--ws-on-variant); font-size: 14px; line-height: 1.7; }

/* 메일함 */
.cm-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 48px; padding: 0 12px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-high); }
.wc .cm-bar label { display: flex; align-items: center; gap: 12px; min-height: 48px; margin-right: auto; font-size: 14px; }
.cm-mails li { display: grid; grid-template-columns: 48px minmax(0, 1fr) 48px; align-items: center; border-bottom: 1px solid var(--ws-outline-variant); }
.cm-mails li[data-pick] { background: var(--ws-selected); }
.wc .cm-mails li > label { display: grid; place-items: center; height: 48px; }
.cm-mails a { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; padding: 10px 0; }
.cm-mails a > b, .cm-mails a > .wc-muted { grid-column: 1 / -1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cm-mails b { font-weight: 400; } .cm-mails .wc-muted { font-size: 14px; }
.cm-from { display: flex; align-items: center; gap: 8px; }
.cm-from i { width: 8px; height: 8px; border-radius: 50%; background: var(--ws-primary); }
.cm-mails li[data-unread] :is(b, .cm-from) { font-weight: 700; }
.cm-mails time { display: flex; align-items: center; gap: 4px; }
.cm-undo { min-height: 48px; }

/* 메일 쓰기 */
.wc.cm-compose { gap: 0; }
.cm-compose > h3 { padding-bottom: 8px; }
.cm-to, .wc .cm-line { display: flex; align-items: center; gap: 12px; min-height: 52px; border-bottom: 1px solid var(--ws-outline-variant); }
.wc .cm-to > label, .wc .cm-line { color: var(--ws-on-variant); font-size: 14px; white-space: nowrap; }
.cm-to > div { flex: 1; display: flex; flex-wrap: wrap; gap: 4px; min-width: 0; padding: 4px 0; }
.cm-to span, .cm-chip { display: inline-flex; align-items: center; gap: 4px; padding-left: 12px; border-radius: var(--ws-radius-full); background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-size: 14px; }
.wc :is(.cm-to span, .cm-chip) button { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 50%; background: none; color: inherit; cursor: pointer; }
.wm .wc :is(.cm-to span, .cm-chip) button { width: 48px; height: 48px; }
.cm-to input, .cm-line input { flex: 1; min-width: 80px; min-height: 44px; border: 0; background: none; color: var(--ws-on); font: inherit; font-size: 16px; }
.cm-compose textarea { width: 100%; padding: 12px 0; border: 0; background: none; color: inherit; font: inherit; line-height: 1.6; resize: vertical; }
.cm-compose .cm-file { margin-bottom: 12px; }
.cm-ask { display: grid; gap: 8px; padding: 16px; border-radius: var(--ws-radius-md); background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.cm-ask div { display: flex; gap: 8px; } .wc .cm-ask .is-text { color: inherit; }
.cm-sent { display: grid; justify-items: center; gap: 8px; margin: auto; padding: 32px; }
.cm-sent > svg, .cm-sent > .wc-icon { color: var(--ws-success); }

/* 채널·스레드 */
.cm-chat { display: grid; gap: 4px; }
.cm-chat article, .cm-origin { position: relative; display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; gap: 0 12px; padding: 8px; border-radius: var(--ws-radius-sm); }
.cm-chat article:hover { background: var(--ws-hover); }
.cm-chat article > time { font-size: 12px; line-height: 24px; text-align: right; }
.cm-chat mark { padding: 0 4px; border-radius: 4px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: 600; }
.cm-do { display: flex; align-self: start; }
.wc.cm .cm-do .wc-icon-btn { width: 40px; height: 40px; color: var(--ws-on-variant); }
.wc.cm .cm-do .wc-icon-btn[aria-pressed='true'] { color: var(--ws-primary); }
.cm-under { display: flex; flex-wrap: wrap; gap: 8px; }
.wc .cm-under button { display: inline-flex; align-items: center; gap: 4px; min-height: 32px; margin-top: 4px; padding: 0 12px; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-full); background: var(--ws-surface); color: inherit; font: inherit; font-size: 14px; cursor: pointer; }
.wc .cm-under button[aria-pressed='true'] { border-color: var(--ws-primary); background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: 700; }
.wm .wc .cm-under button { min-height: 48px; }
.wm .wc.cm .cm-chat article { grid-template-columns: 40px minmax(0, 1fr); }
.wm .cm-do { grid-column: 2; margin-left: -12px; }
.wm .wc.cm .cm-do .wc-icon-btn { width: 48px; height: 48px; }
.cm-origin { background: var(--ws-surface-high); }
.wc.cm-thread { max-width: 420px; width: 100%; margin-inline: auto; }
.cm-send { display: flex; gap: 4px; }
.cm-send input { flex: 1; min-width: 0; min-height: 48px; padding: 0 14px; border: 1px solid var(--ws-outline); border-radius: var(--wc-field-r); background: var(--ws-surface); color: inherit; font: inherit; }
.wc.cm .cm-send .wc-icon-btn { color: var(--ws-primary); }
.wc .cm-also { display: flex; align-items: center; gap: 12px; min-height: 48px; }

/* 메시지 입력 */
.cm-write > ul { margin-top: auto; }
.cm-mine { display: grid; justify-items: end; gap: 8px; }
.cm-mine li { display: grid; justify-items: end; }
.cm-mine p { padding: 10px 14px; border-radius: 16px 16px 4px 16px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.cm-mine li[data-fail] p { box-shadow: inset 0 0 0 1px var(--ws-danger); }
.cm-mine span { display: flex; align-items: center; gap: 4px; color: var(--ws-danger); font-size: 14px; }
.cm-box { position: relative; display: grid; border: 1px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); }
.cm-box:focus-within { border-color: var(--ws-primary); box-shadow: 0 0 0 1px var(--ws-primary); }
.cm-box textarea { padding: 12px 14px; border: 0; outline: 0; background: none; color: inherit; font: inherit; resize: none; }
.cm-box > div { display: flex; align-items: center; }
.cm-box small { margin-left: auto; padding: 0 8px; }
.wm .cm-box small { visibility: hidden; flex: 1; width: 0; overflow: hidden; white-space: nowrap; }
.wc.cm .is-send { color: var(--ws-primary); }
.cm-box .cm-people { position: absolute; bottom: calc(100% + 8px); left: 0; min-width: 220px; }
.cm-chip { justify-self: start; margin: 8px 8px 0; }

/* 쪽지 */
.cm-tabs { display: flex; border-bottom: 1px solid var(--ws-outline-variant); }
.wc .cm-tabs button { min-height: 48px; padding: 0 16px; border: 0; background: none; color: var(--ws-on-variant); font: inherit; font-weight: 600; cursor: pointer; }
.wc .cm-tabs [aria-selected='true'] { box-shadow: inset 0 -3px var(--ws-primary); color: var(--ws-on); }
.cm-notes li { border-bottom: 1px solid var(--ws-outline-variant); }
.wc .cm-notes li > button { display: flex; gap: 12px; width: 100%; padding: 12px 4px; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.cm-notes li > button > span { flex: 1; display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; }
.cm-notes li > button > span > :is(span, small) { grid-column: 1 / -1; }
.cm-notes li[data-unread] > button > span > span { font-weight: 700; }
.cm-notes li[data-unread] small { color: var(--ws-primary); font-weight: 700; }
.cm-notes li > div { display: flex; flex-wrap: wrap; justify-content: flex-end; padding: 0 0 12px 52px; }
.cm-notes li > div form { flex: 1 0 100%; }

/* 블록 편집기 */
.wc.cm-doc { gap: 0; }
.cm-block { position: relative; display: flex; align-items: center; min-height: 48px; gap: 8px; }
.wc.cm .cm-block > .wc-icon-btn { width: 40px; color: var(--ws-on-variant); }
.wm .wc.cm .cm-block > .wc-icon-btn { width: 48px; }
.cm-block > textarea { flex: 1; min-width: 0; field-sizing: content; padding: 8px; border: 0; border-radius: var(--ws-radius-xs); background: none; color: inherit; font: inherit; line-height: 1.6; resize: none; }
.cm-block[data-kind='head'] > textarea { font-size: 24px; font-weight: 700; }
.cm-block[data-kind='quote'] > textarea { border-left: 3px solid var(--ws-primary); border-radius: 0; padding-left: 16px; }
.cm-block[data-done] > textarea { color: var(--ws-on-variant); text-decoration: line-through; }
.cm-kinds { position: absolute; z-index: 5; top: 44px; left: 0; }
`,"./common/dash.css":`/* WSDS 1.4.0 대시보드. 색은 --ws-* 의미 색만 쓴다. */
.wc.ds { container-type: inline-size; }
.wc.ds h2 { font-size: 24px; font-weight: 700; line-height: 1.3; }
.wc.ds h3 { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font-size: 16px; font-weight: 700; }
.wc.ds :is(ul, ol) { list-style: none; padding: 0; }
.wc.ds small { color: var(--ws-on-variant); font-size: 13px; font-weight: 400; }
.wc.ds .wc-icon-btn { width: 48px; height: 48px; }
.wc.ds .wc-btn { min-height: max(var(--wc-h), 32px); }
.wm .wc.ds .wc-btn { min-height: 48px; }
.ds-top { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.ds-top > div:first-child { flex: 1 1 200px; }
.ds-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.ds-panel { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; border-radius: var(--wc-card-r); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.ds-panel[data-wide] { grid-column: span 2; }
.ds-panel[data-edit] { box-shadow: inset 0 0 0 2px var(--ws-primary); }
.ds-tools { display: flex; flex-wrap: wrap; margin: -8px 0; }
.wc.ds .ds-tools [aria-pressed='true'] { color: var(--ws-primary); }
@container (max-width: 820px) { .ds-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
@container (max-width: 520px) { .ds-panel[data-wide] { grid-column: 1 / -1; } .ds-panel { padding: 14px; } }

.ds-tile { display: grid; gap: 4px; align-content: start; }
.ds-tile > span { color: var(--ws-on-variant); font-size: 14px; }
.ds-tile strong { font-size: 26px; font-weight: 700; line-height: 1.25; letter-spacing: -0.01em; }
.wc.ds .ds-tile strong small { margin-left: 2px; font-size: 15px; }
.ds-tile em { display: inline-flex; align-items: center; gap: 2px; color: var(--ws-danger); font-size: 14px; font-style: normal; font-weight: 600; }
.ds-tile em[data-good='true'] { color: var(--ws-success); }

.ds-trend { display: flex; flex-direction: column; flex: 1; gap: 8px; }
.ds-trend > p:first-child { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
.ds-plot { position: relative; flex: 1; min-height: 150px; }
.ds-plot svg { position: absolute; width: 100%; height: 100%; overflow: visible; }
.ds-plot path { fill: none; stroke-width: 2.5; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
.ds-now { stroke: var(--ws-primary); } .ds-past { stroke: var(--ws-outline); stroke-dasharray: 4 4; }
.ds-grid-line { stroke: var(--ws-outline-variant); vector-effect: non-scaling-stroke; }
.ds-plot::after { content: ''; position: absolute; inset: auto 0 0; height: 1px; background: var(--ws-outline); }
.ds-plot i { position: absolute; width: 12px; height: 12px; margin: -6px; border-radius: 50%; background: var(--ws-primary); box-shadow: 0 0 0 3px var(--ws-surface); }
.ds-plot input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
.ds-plot:has(input:focus-visible) { outline: 2px solid var(--ws-primary); outline-offset: 4px; border-radius: 4px; }
.ds-ends { display: flex; justify-content: space-between; color: var(--ws-on-variant); font-size: 13px; }
.ds-legend { display: flex; gap: 16px; color: var(--ws-on-variant); font-size: 13px; }
.ds-legend span::before { content: ''; display: inline-block; width: 16px; margin-right: 6px; border-top: 2px dashed var(--ws-outline); vertical-align: middle; }
.ds-legend [data-now]::before { border-top: 3px solid var(--ws-primary); }

.ds-bars { display: grid; gap: 12px; }
.ds-bars li { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; }
.ds-bars i, .ds-funnel i { grid-column: 1 / -1; height: 10px; overflow: hidden; border-radius: 5px; background: var(--ws-surface-high); }
.ds-bars u, .ds-funnel u { display: block; height: 100%; border-radius: 5px; background: var(--ws-primary); }
.ds-bars small, .ds-funnel small { grid-column: 1 / -1; }

.ds-todo li, .ds-undo { display: flex; align-items: center; gap: 12px; }
.ds-todo li { min-height: 64px; padding: 8px 0; border-bottom: 1px solid var(--ws-outline-variant); }
.ds-todo li > div { flex: 1; min-width: 0; }
.ds-todo em, .ds-check em, .ds-funnel em { display: inline-flex; align-items: center; gap: 2px; margin-left: 8px; padding: 1px 8px; border-radius: var(--ws-radius-full); background: var(--ws-surface-high); font-size: 13px; font-style: normal; font-weight: 600; white-space: nowrap; }
.ds-todo em[data-hot], .ds-check em, .ds-funnel em { background: var(--ws-danger-container); color: var(--ws-on-danger-container); }
.ds-undo { justify-content: space-between; }
.ds-undo:not(:has(button)) { display: none; }

.ds-range { display: inline-flex; padding: 4px; border-radius: var(--ws-radius-full); background: var(--ws-surface-high); }
.wc .ds-range button { min-width: 56px; min-height: 40px; padding: 0 14px; border: 0; border-radius: var(--ws-radius-full); background: none; color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
.wm .wc .ds-range button { min-height: 48px; }
.wc .ds-range [aria-checked='true'] { background: var(--ws-surface); color: var(--ws-primary); box-shadow: 0 0 0 1px var(--ws-outline-variant); }
.ds-filter { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 12px; border-radius: var(--wc-card-r); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.wc .ds-filter label { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.wc .ds-chips button:not(.wc-btn) { display: inline-flex; align-items: center; gap: 4px; min-height: 40px; padding: 0 12px; border: 1px solid var(--ws-primary); border-radius: var(--ws-radius-full); background: var(--ws-selected); color: inherit; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
.wm .wc .ds-chips button:not(.wc-btn) { min-height: 48px; }
.ds-chips { min-height: 48px; }
.ds-fail { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; color: var(--ws-danger); }

.ds-funnel { display: grid; gap: 4px; }
.wc .ds-funnel button { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; width: 100%; padding: 8px; border: 0; border-radius: var(--ws-radius-sm); background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.wc .ds-funnel [aria-pressed='true'] { background: var(--ws-selected); }
.ds-funnel i { height: 16px; border-radius: 4px; background: var(--ws-outline-variant); } .ds-funnel u { border-radius: 4px; }
.ds-why { padding: 12px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-high); font-size: 14px; }

.ds-sum { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 12px; border-radius: var(--ws-radius-md); background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.ds-sum > span { flex: 1; min-width: 160px; display: grid; }
.wc.ds .ds-sum small, .wc.ds .ds-sum .wc-btn { color: inherit; }
.ds-status li { border-bottom: 1px solid var(--ws-outline-variant); }
.wc .ds-status button { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto minmax(80px, auto); align-items: center; gap: 12px; width: 100%; min-height: 60px; padding: 8px 4px; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.ds-status button > span:not(.ds-log):not(.wc-icon) { display: grid; }
.ds-status button > span:last-child { text-align: right; }
.ds-status li > p { padding: 0 4px 12px 40px; font-size: 14px; }
.ds-status button > :first-child { color: var(--ws-on-variant); }
.ds-status [data-state='ok'] button > :first-child { color: var(--ws-success); }
.ds-status [data-state='slow'] button > :first-child { color: var(--ws-warning); }
.ds-status [data-state='down'] button > :first-child { color: var(--ws-danger); }
.ds-status [data-state='fix'] button > :first-child { color: var(--ws-info); }
.ds-log { display: flex; align-items: flex-end; gap: 3px; height: 20px; }
.ds-log i { width: 5px; height: 8px; border-radius: 2px; background: var(--ws-success); }
.ds-log [data-c='s'] { height: 14px; background: var(--ws-warning); }
.ds-log [data-c='d'] { height: 20px; background: var(--ws-danger); }
.ds-log [data-c='f'] { height: 14px; background: var(--ws-info); }
.ds-log :is([data-c='?'], [data-c='l']) { height: 14px; background: none; box-shadow: inset 0 0 0 1px var(--ws-outline); }
@container (max-width: 520px) { .ds-log { display: none; } .wc .ds-status button { grid-template-columns: 24px minmax(0, 1fr) auto; } }

.wc.ds .ds-live { align-self: flex-start; }
.ds-events li { display: grid; grid-template-columns: 56px 1fr; gap: 0 12px; padding: 10px 8px; border-left: 3px solid var(--ws-outline-variant); }
.ds-events li[data-next] { border-color: var(--ws-primary); background: var(--ws-selected); }
.ds-events time { color: var(--ws-on-variant); font-variant-numeric: tabular-nums; } .ds-events small { grid-column: 2; }
.wc .ds-check label { display: flex; align-items: center; gap: 12px; min-height: 48px; border-bottom: 1px solid var(--ws-outline-variant); }
.ds-check input:checked + span { color: var(--ws-on-variant); text-decoration: line-through; }
.ds-notes li { padding: 10px 0; border-bottom: 1px solid var(--ws-outline-variant); }
.ds-heat { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
.ds-heat i { height: 24px; border-radius: 4px; background: var(--ws-surface-high); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.ds-heat span { color: var(--ws-on-variant); font-size: 13px; text-align: center; }
.ds-scale { display: flex; align-items: center; justify-content: flex-end; gap: 4px; color: var(--ws-on-variant); font-size: 13px; } .ds-scale i { width: 14px; height: 14px; border-radius: 3px; background: var(--ws-surface-high); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
:is(.ds-heat, .ds-scale) [data-v='1'] { background: color-mix(in srgb, var(--ws-primary) 25%, var(--ws-surface)); }
:is(.ds-heat, .ds-scale) [data-v='2'] { background: color-mix(in srgb, var(--ws-primary) 50%, var(--ws-surface)); }
:is(.ds-heat, .ds-scale) [data-v='3'] { background: color-mix(in srgb, var(--ws-primary) 75%, var(--ws-surface)); }
:is(.ds-heat, .ds-scale) [data-v='4'] { background: var(--ws-primary); }
`,"./common/game.css":`/* WSDS 1.2.0 게임 화면 10종. 색은 --ws-* 의미 색만 쓴다. */
.gm-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.gm-head > span { display: inline-flex; align-items: center; gap: 6px; }
.wc .gm-plain { list-style: none; padding: 0; }
.wc.gm h3 { font-size: 18px; font-weight: 700; }

.wc.gm-scene { justify-content: flex-end; min-height: 340px; background: var(--ws-surface-high); }
.gm-row-end { display: flex; justify-content: flex-end; margin-bottom: auto; }
.gm-talk { position: relative; display: grid; gap: 8px; min-height: 148px; padding: 24px 20px 12px; border: 2px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); font-size: 17px; }
.gm-name { position: absolute; top: -16px; left: 16px; padding: 2px 16px; border-radius: var(--ws-radius-full); background: var(--ws-primary); color: var(--ws-on-primary); font-size: 15px; }
.gm-ghost { visibility: hidden; }
.gm-choices { display: grid; gap: 8px; }
.wc .gm-choices .wc-btn { white-space: normal; min-height: 48px; }
.wc .gm-next { justify-self: end; align-self: end; min-height: 48px; }

.gm-bag { display: grid; gap: 6px; }
.gm-bag [role='row'] { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.wc .gm-bag button { position: relative; display: grid; place-items: center; min-width: 0; height: 64px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-low); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.wc .gm-bag button[data-rare] { box-shadow: inset 0 0 0 2px var(--ws-warning); }
.wc .gm-bag button[aria-selected='true'] { background: var(--ws-selected); box-shadow: inset 0 0 0 3px var(--ws-primary); }
.gm-bag small { position: absolute; right: 4px; bottom: 4px; min-width: 20px; padding: 0 5px; border-radius: 10px; background: var(--ws-inverse); color: var(--ws-on-inverse); font-size: 12px; line-height: 18px; text-align: center; }
.gm-bag i { position: absolute; top: 3px; left: 6px; color: var(--ws-warning); font-style: normal; font-size: 13px; }
.gm-detail { display: grid; gap: 8px; }

.gm-hud { display: grid; gap: 8px; }
.gm-hud em { padding: 0 8px; border-radius: var(--ws-radius-full); background: var(--ws-danger-container); color: var(--ws-on-danger-container); font-size: 13px; font-style: normal; font-weight: 700; }
.gm-bar { position: relative; height: 20px; overflow: hidden; border: 2px solid var(--ws-outline); border-radius: var(--ws-radius-xs); background: var(--ws-surface-high); }
.gm-bar i { position: absolute; inset: 0 auto 0 0; background: var(--ws-warning); transition: width 700ms var(--ws-ease) 250ms; }
.gm-bar i + i { background: var(--ws-danger); transition: none; }
.gm-cells { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; }
.gm-cells i { height: 16px; border: 2px solid var(--ws-outline); border-radius: var(--ws-radius-xs); }
.gm-cells i[data-on] { background: var(--ws-info); }

.gm-skills { display: grid; grid-template-columns: repeat(4, minmax(0, 84px)); gap: 8px; }
.wc .gm-skills button { display: grid; justify-items: center; gap: 4px; min-width: 0; border-radius: var(--ws-radius-sm); }
.gm-slot { position: relative; display: grid; place-items: center; width: 100%; max-width: 64px; aspect-ratio: 1; overflow: hidden; border: 2px solid var(--ws-primary); border-radius: var(--ws-radius-sm); background: var(--ws-surface); }
.gm-skills button[data-poor] .gm-slot { border: 2px dashed var(--ws-outline); color: var(--ws-on-variant); }
.gm-slot kbd { position: absolute; top: 0; left: 5px; font: 700 12px var(--ws-font); }
.gm-cool { position: absolute; inset: 0; display: grid; place-items: center; }
.gm-cool b { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--ws-inverse); color: var(--ws-on-inverse); font-size: 18px; }
.gm-skills small { font-size: 13px; }

.gm-quest { display: grid; gap: 8px; }
.wc .gm-fold { width: 100%; min-height: 48px; text-align: left; }
.gm-quest li { display: flex; align-items: center; gap: 8px; min-height: 32px; }
.gm-quest li span { flex: 1; }
.gm-quest li[data-done] { color: var(--ws-success); }
.gm-quest li[data-done] span { text-decoration: line-through; }

.gm-map { display: grid; }
.gm-map li { position: relative; display: flex; align-items: center; gap: 16px; min-height: 76px; }
.gm-map li:nth-child(even) { padding-left: 56px; }
.gm-map li + li::before { content: ''; position: absolute; top: -22px; left: 52px; width: 4px; height: 46px; border-radius: 2px; background: var(--ws-outline-variant); transform: rotate(-52deg); }
.gm-map li:nth-child(odd)::before { transform: rotate(52deg); }
.gm-map li:not([data-state='lock'])::before { background: var(--ws-primary); }
.wc .gm-map button { position: relative; flex: none; display: grid; place-items: center; width: 52px; height: 52px; border: 3px solid var(--ws-primary); border-radius: 50%; background: var(--ws-surface); font-weight: 700; }
.wc .gm-map [data-state='now'] button { background: var(--ws-primary); color: var(--ws-on-primary); box-shadow: 0 0 0 5px var(--ws-primary-container); }
.wc .gm-map [data-state='lock'] button { border-color: var(--ws-outline-variant); color: var(--ws-on-variant); }
.gm-map li span { display: grid; }
.gm-map small { font-size: 14px; color: var(--ws-on-variant); }
.gm-map [data-state='clear'] small { color: var(--ws-warning); letter-spacing: 2px; }

.wc.gm-stagebox { position: relative; min-height: 420px; }
.gm-dim { position: absolute; inset: 0; z-index: var(--ws-z-overlay); display: grid; place-items: center; padding: 16px; background: var(--ws-scrim); }
.gm-reward { display: grid; justify-items: center; gap: 16px; width: 100%; max-width: 320px; padding: 24px; border-radius: var(--ws-radius-xl); background: var(--ws-surface); }
.gm-reward > svg { color: var(--ws-warning); }
.gm-reward ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 100%; }
.gm-reward li { display: grid; justify-items: center; padding: 8px 4px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-low); font-size: 14px; animation: gm-pop 250ms var(--ws-ease) backwards; }
@keyframes gm-pop { from { opacity: 0; transform: scale(0.8); } }

.wc .gm-board { width: 100%; border-collapse: collapse; }
.gm-board td { height: 48px; padding: 0 8px; border-top: 1px solid var(--ws-hairline); }
.gm-board tr:first-child td { border-top: 0; }
.gm-board td:first-child { width: 48px; text-align: center; color: var(--ws-on-variant); font-weight: 700; }
.gm-board td[data-top] { color: var(--ws-warning); font-size: 18px; }
.gm-board td:nth-child(3) { font-size: 13px; white-space: nowrap; }
.gm-board td[data-dir='1'] { color: var(--ws-success); }
.gm-board td[data-dir='-1'] { color: var(--ws-danger); }
.gm-board td:last-child { padding-right: 16px; text-align: right; font-variant-numeric: tabular-nums; }
.gm-board tr[data-me] { background: var(--ws-selected); font-weight: 700; }
.gm-me { padding: 12px 16px; border-radius: var(--ws-radius-md); background: var(--ws-primary-container); color: var(--ws-on-primary-container); }

.gm-field { position: relative; height: 140px; overflow: hidden; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.gm-field i { position: absolute; width: 24px; height: 24px; margin: -12px; border-radius: 50%; background: var(--ws-primary); }
.gm-pad { display: flex; align-items: center; gap: 24px; }
.gm-pad p { display: grid; }
.gm-stick { flex: none; display: grid; place-items: center; width: 120px; height: 120px; border: 2px solid var(--ws-outline); border-radius: 50%; background: var(--ws-surface-low); touch-action: none; cursor: grab; }
.gm-stick[data-on] { border-color: var(--ws-primary); }
.gm-stick i { width: 48px; height: 48px; border-radius: 50%; background: var(--ws-primary); }

.gm-wallet { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
.gm-wallet > * { display: inline-flex; align-items: center; border-radius: var(--ws-radius-full) !important; background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.wc .gm-wallet button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 48px; min-height: 48px; padding: 0 14px; border-radius: var(--ws-radius-full); font-weight: 700; font-variant-numeric: tabular-nums; }
.wc .gm-wallet span button + button { padding: 0; color: var(--ws-primary); }
.gm-buy { display: grid; gap: 8px; justify-items: start; }
@media (prefers-reduced-motion: reduce) { .gm-reward li { animation: none; } .gm-bar i { transition: none; } }
`,"./common/hig.css":`/* WSDS 0.3.2 Apple HIG 빈 항목 예제(Hig.tsx)의 모양. 색은 --ws-* 의미 색만 쓴다. */
.hg-toast {
  position: absolute;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  margin: 0;
  padding: 8px 16px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  font-size: var(--ws-text-label);
  white-space: nowrap;
  z-index: 30;
}
.hg-toast:empty {
  display: none;
}
.hg-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.hg-self-start {
  align-self: flex-start;
}
.hg-center {
  justify-content: center;
}
.hg-row-gap {
  display: flex;
  gap: 4px;
}
.hg-pop-sample .hg-note {
  margin-top: auto;
}
.hg-icon-btn {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--ws-radius-full);
  color: inherit;
}
.hg-icon-btn:hover {
  background: var(--ws-hover);
}
.hg-icon-btn:disabled {
  opacity: var(--ws-opacity-disabled);
}
.hg-seg {
  display: inline-flex;
  padding: 2px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-surface-low);
  box-shadow: inset 0 0 0 1px var(--ws-outline-variant);
}
.hg-seg button {
  min-height: 36px;
  padding: 0 14px;
  border-radius: var(--ws-radius-full);
  white-space: nowrap;
  font-size: var(--ws-text-label);
}
.hg-seg.is-small button {
  min-height: 30px;
  padding: 0 12px;
}
.hg-seg button[aria-checked='true'] {
  background: var(--ws-surface);
  color: var(--ws-primary);
  font-weight: var(--ws-weight-semibold);
  box-shadow: var(--ws-shadow-1);
}
.hg-check {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
}

/* Popover */
.hg-pop-sample {
  position: relative;
  justify-content: flex-start;
  min-height: 340px;
}
.hg-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.hg-pop {
  position: absolute;
  top: 76px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(300px, calc(100% - 32px));
  padding: 16px;
  border-radius: var(--ws-radius-xl);
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-3), 0 0 0 1px var(--ws-outline-variant);
  z-index: 20;
}
.hg-pop.is-filter {
  left: 112px;
}
.hg-pop p {
  margin: 0;
}
.hg-pop-arrow {
  position: absolute;
  top: -7px;
  left: 32px;
  width: 14px;
  height: 14px;
  transform: rotate(45deg);
  background: var(--ws-surface);
  box-shadow: -1px -1px 0 var(--ws-outline-variant);
}
.hg-pop.is-share {
  top: 64px;
  left: auto;
  right: 16px;
}

/* Chart */
.hg-chart {
  width: 100%;
  max-width: 600px;
  align-self: center;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}
.hg-chart-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.hg-chart-head p {
  margin: 4px 0 0;
}
.hg-plot {
  position: relative;
  border-radius: var(--ws-radius-md);
}
.hg-plot:focus-visible {
  outline: 2px solid var(--ws-primary);
  outline-offset: 4px;
}
.hg-plot svg {
  display: block;
  width: 100%;
  height: auto;
}
.hg-grid {
  stroke: var(--ws-divider);
  stroke-width: 1;
}
.hg-goal {
  stroke: var(--ws-on-variant);
  stroke-width: 1.5;
  stroke-dasharray: 4 4;
}
.hg-axis {
  fill: var(--ws-on-variant);
  font-size: 12px;
}
.hg-bar {
  fill: var(--ws-primary);
  opacity: 0.75;
  cursor: pointer;
}
.hg-bar.is-sel {
  opacity: 1;
  stroke: var(--ws-on);
  stroke-width: 2;
}
.hg-line {
  fill: none;
  stroke: var(--ws-primary);
  stroke-width: 2.5;
  stroke-linejoin: round;
}
.hg-dot {
  fill: var(--ws-surface);
  stroke: var(--ws-primary);
  stroke-width: 2.5;
  cursor: pointer;
}
.hg-dot.is-sel {
  fill: var(--ws-primary);
}
.hg-bubble {
  position: absolute;
  transform: translate(-50%, calc(-100% - 10px));
  padding: 4px 10px;
  border-radius: var(--ws-radius-md);
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  font-size: var(--ws-text-caption);
  white-space: nowrap;
  pointer-events: none;
}
.hg-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--ws-text-label);
}
.hg-table th,
.hg-table td {
  padding: 6px 8px;
  border-bottom: 1px solid var(--ws-divider);
  text-align: left;
}
.hg-table caption {
  text-align: left;
  padding-bottom: 4px;
}

/* Gauge */
.hg-gauge-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
}
.hg-gauge {
  position: relative;
  width: 168px;
  height: 168px;
}
.hg-gauge svg {
  width: 100%;
  height: 100%;
}
.hg-g-track,
.hg-g-fill {
  fill: none;
  stroke-width: 9;
  stroke-linecap: round;
}
.hg-g-track {
  stroke: var(--ws-outline-variant);
}
.hg-g-fill {
  stroke: var(--ws-primary);
  transition: stroke-dasharray var(--ws-dur-2) var(--ws-ease);
}
.hg-gauge.is-low .hg-g-fill {
  stroke: var(--ws-warning);
}
.hg-gauge.is-done .hg-g-fill {
  stroke: var(--ws-success);
}
.hg-g-label {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.hg-g-label strong {
  font-size: var(--ws-text-display);
  line-height: 1;
}
.hg-g-label span {
  color: var(--ws-on-variant);
  font-size: var(--ws-text-label);
}
.hg-g-min,
.hg-g-max {
  position: absolute;
  bottom: 14px;
  color: var(--ws-on-variant);
  font-size: var(--ws-text-caption);
}
.hg-g-min {
  left: 28px;
}
.hg-g-max {
  right: 24px;
}
.hg-g-msg {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0;
}
@media (prefers-reduced-motion: reduce) {
  .hg-g-fill {
    transition: none;
  }
}

/* Share sheet */
.hg-share-sample {
  position: relative;
  overflow: hidden;
}
.hg-share-sample:not(.is-native) {
  min-height: 400px;
}
.hg-appbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 48px;
}
.hg-share-body p {
  margin: 0;
  padding: 12px 16px;
}
.hg-share-body p + p {
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.hg-scrim {
  position: absolute;
  inset: 0;
  background: var(--ws-scrim);
  z-index: 10;
}
.hg-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 16px calc(16px + var(--ws-safe-bottom, 0px));
  border-radius: var(--ws-radius-2xl) var(--ws-radius-2xl) 0 0;
  background: var(--ws-surface-low);
  z-index: 11;
}
.hg-share-preview {
  display: flex;
  align-items: center;
  gap: 12px;
}
.hg-share-preview > div {
  flex: 1;
}
.hg-share-preview p {
  margin: 0;
}
.hg-thumb {
  width: 44px;
  height: 44px;
  border-radius: var(--ws-radius-md);
  background: var(--ws-primary-container);
}
.hg-share-row {
  display: flex;
  gap: 12px;
  overflow-x: auto;
}
.hg-share-app {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 64px;
  font-size: var(--ws-text-caption);
}
.hg-avatar,
.hg-app-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-surface-high);
  font-weight: var(--ws-weight-semibold);
}
.hg-app-icon {
  border-radius: var(--ws-radius-lg);
  background: var(--ws-surface);
  box-shadow: 0 0 0 1px var(--ws-outline-variant);
}
.hg-share-actions {
  margin: 0;
  padding: 4px 0;
  list-style: none;
}

/* Edit menu */
.hg-edit-sample {
  position: relative;
}
.hg-sentence {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  padding: 56px 16px 20px;
  font-size: var(--ws-text-heading);
}
.hg-word-wrap {
  position: relative;
}
.hg-word {
  padding: 2px 2px;
  border-radius: 4px;
}
.hg-word:hover {
  background: var(--ws-hover);
}
.hg-word.is-sel {
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  box-shadow: 0 0 0 2px var(--ws-primary);
}
.hg-editbar {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  display: flex;
  border-radius: var(--ws-radius-md);
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  font-size: var(--ws-text-label);
  box-shadow: var(--ws-shadow-2);
  z-index: 5;
  white-space: nowrap;
}
.hg-editbar button {
  min-height: 36px;
  padding: 0 12px;
}
.hg-editbar button + button {
  box-shadow: inset 1px 0 0 color-mix(in srgb, var(--ws-on-inverse) 25%, transparent);
}
.hg-editbar button:hover,
.hg-editbar button:focus-visible {
  background: color-mix(in srgb, var(--ws-on-inverse) 14%, transparent);
  outline: 0;
}
.hg-editbar.is-vertical {
  flex-direction: column;
  bottom: auto;
  top: calc(100% + 6px);
  min-width: 160px;
  background: var(--ws-surface);
  color: var(--ws-on);
  box-shadow: var(--ws-shadow-2), 0 0 0 1px var(--ws-outline-variant);
}
.hg-editbar.is-vertical button {
  text-align: left;
  box-shadow: none;
}
.hg-editbar.is-vertical button:hover,
.hg-editbar.is-vertical button:focus-visible {
  background: var(--ws-hover);
}

/* Menu bar */
.hg-mb-sample {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 320px;
  background: var(--ws-bg);
  color: var(--ws-on);
  font-size: 13px;
}
.hg-mb {
  display: flex;
  align-items: center;
  height: 28px;
  padding: 0 8px;
  background: var(--ws-surface-low);
  box-shadow: inset 0 -1px 0 var(--ws-hairline);
}
.hg-mb-sample.is-win .hg-mb {
  height: 32px;
  background: var(--ws-surface);
}
.hg-mb-menu {
  position: relative;
}
.hg-mb-top {
  height: 24px;
  padding: 0 10px;
  border-radius: 5px;
}
.hg-mb-top.is-app {
  font-weight: var(--ws-weight-bold);
}
.hg-mb-top[aria-expanded='true'],
.hg-mb-top:hover {
  background: var(--ws-selected);
}
.ws .hg-mb-drop.hg-mb-drop {
  position: absolute;
  top: 26px;
  left: 0;
  z-index: 20;
  width: max-content;
  min-width: 220px;
}
.hg-mb-body {
  display: flex;
  flex: 1;
  min-height: 0;
}
.hg-mb-side {
  width: 160px;
  padding: 12px;
  background: var(--ws-surface-low);
  box-shadow: inset -1px 0 0 var(--ws-hairline);
}
.hg-mb-side p {
  margin: 0;
  padding: 6px 8px;
  border-radius: 6px;
}
.hg-mb-side p:first-child {
  background: var(--ws-selected);
}
.hg-mb-main {
  flex: 1;
  padding: 20px;
}

/* Image view */
.hg-img-sample {
  position: relative;
}
.hg-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  aspect-ratio: 16 / 9;
  padding: 16px;
  border-radius: var(--ws-radius-xl);
  overflow: hidden;
  color: #fff;
}
.hg-hero > * {
  position: relative;
}
.hg-hero-dim {
  position: absolute !important;
  inset: 0;
  background: linear-gradient(transparent 30%, rgb(0 0 0 / 0.35));
}
.hg-grid-img {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.hg-img {
  aspect-ratio: 1;
  border-radius: var(--ws-radius-md);
}
.hg-img:focus-visible {
  outline: 2px solid var(--ws-primary);
  outline-offset: 2px;
}
.hg-viewer {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: #000;
  color: #fff;
  z-index: 30;
}
.hg-viewer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
}
.hg-viewer-bar .hg-icon-btn:hover {
  background: rgb(255 255 255 / 0.15);
}
.hg-viewer-stage {
  flex: 1;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.hg-viewer-img {
  width: 80%;
  aspect-ratio: 4 / 3;
  border-radius: 4px;
  transition: transform var(--ws-dur-2) var(--ws-ease);
}
.hg-viewer-cap {
  margin: 0;
  padding: 12px 16px 20px;
  text-align: center;
  font-size: var(--ws-text-label);
}
@media (prefers-reduced-motion: reduce) {
  .hg-viewer-img {
    transition: none;
  }
}

/* Color picker */
.hg-color-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}
.hg-color-card p {
  margin: 0;
}
.hg-swatches {
  display: grid;
  grid-template-columns: repeat(6, 48px);
  gap: 8px;
}
.hg-swatch {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: var(--ws-radius-full);
  color: #fff;
}
.hg-swatch[aria-checked='true'] {
  box-shadow: 0 0 0 3px var(--ws-surface), 0 0 0 5px var(--ws-on);
}
.hg-swatch:focus-visible {
  outline: 2px solid var(--ws-primary);
  outline-offset: 6px;
}
.hg-color-preview {
  display: flex;
  align-items: center;
  gap: 8px;
}
.hg-accent-btn {
  min-height: 40px;
  padding: 0 20px;
  border-radius: var(--ws-radius-full);
  background: var(--hg-accent);
  color: #fff;
  font-weight: var(--ws-weight-semibold);
}
.hg-accent-chip {
  padding: 4px 12px;
  border-radius: var(--ws-radius-full);
  background: color-mix(in srgb, var(--hg-accent) 14%, var(--ws-surface));
  color: color-mix(in srgb, var(--hg-accent) 70%, var(--ws-on));
  font-weight: var(--ws-weight-semibold);
}

/* Widget (홈 화면 모형은 기기 바탕을 흉내 내는 장식이라 고정 그라데이션) */
.hg-widget-sample {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 100%;
  background: linear-gradient(170deg, #6d8fd6, #9b7fc9 55%, #e29aa8);
}
.hg-mode {
  align-self: center;
  margin: 12px 0 0;
}
.hg-home {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 170px));
  justify-content: center;
  gap: 16px;
  padding: 20px;
}
.hg-w {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border-radius: 22px;
  background: var(--ws-surface);
  color: var(--ws-on);
  aspect-ratio: 1;
}
.hg-w.is-medium {
  grid-column: 1 / -1;
  flex-direction: row;
  aspect-ratio: auto;
  gap: 16px;
}
.hg-w-col {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
}
.hg-w-app,
.hg-w-sub {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--ws-on-variant);
  font-size: var(--ws-text-caption);
}
.hg-w-app {
  color: var(--ws-primary);
  font-weight: var(--ws-weight-semibold);
}
.hg-w-big {
  font-size: 34px;
  line-height: 1.05;
}
.hg-w-big small {
  font-size: var(--ws-text-label);
  color: var(--ws-on-variant);
  font-weight: var(--ws-weight-medium);
}
.hg-w-bar {
  height: 6px;
  margin-top: auto;
  border-radius: 3px;
  background: var(--ws-outline-variant);
  overflow: hidden;
}
.hg-w-bar span {
  display: block;
  height: 100%;
  background: var(--ws-primary);
}
.hg-w-word {
  font-size: var(--ws-text-body);
  font-weight: var(--ws-weight-semibold);
}
.hg-w-btn {
  align-self: flex-start;
  margin-top: auto;
  min-height: 32px;
  padding: 0 14px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-primary);
  color: var(--ws-on-primary);
  font-size: var(--ws-text-label);
  font-weight: var(--ws-weight-semibold);
}
.hg-icons {
  grid-column: 1 / -1;
  display: grid;
  max-width: 356px;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 4px 12px;
}
.hg-icons span {
  aspect-ratio: 1;
  border-radius: 14px;
  background: rgb(255 255 255 / 0.35);
}
/* 강조(틴트) 모드: 배경을 유리처럼 옅게, 강조 묶음만 한 색, 나머지는 흰색 */
.hg-widget-sample.is-accented .hg-w {
  background: rgb(255 255 255 / 0.18);
  color: #fff;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.3);
}
.hg-widget-sample.is-accented .hg-w-app,
.hg-widget-sample.is-accented .hg-w-big {
  color: #fff8c4;
}
.hg-widget-sample.is-accented .hg-w-sub,
.hg-widget-sample.is-accented .hg-w-big small {
  color: rgb(255 255 255 / 0.8);
}
.hg-widget-sample.is-accented .hg-w-bar {
  background: rgb(255 255 255 / 0.3);
}
.hg-widget-sample.is-accented .hg-w-bar span,
.hg-widget-sample.is-accented .hg-w-btn {
  background: #fff8c4;
  color: #2a2350;
}
/* 잠금 화면(vibrant): 흑백, 밝기만으로 구분 */
.hg-widget-sample.is-vibrant {
  background: linear-gradient(170deg, #26324f, #3f3466 60%, #5a3a55);
}
.hg-lock,
.hg-lockscreen {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px 16px;
  color: #fff;
}
.hg-lock-time {
  margin: 8px 0 0;
  font-size: 64px;
  font-weight: var(--ws-weight-semibold);
  line-height: 1;
}
.hg-lock-row {
  display: flex;
  gap: 12px;
}
.hg-acc-circle {
  position: relative;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.15);
  font-weight: var(--ws-weight-bold);
}
.hg-acc-circle svg {
  position: absolute;
  inset: 4px;
}
.hg-acc-track,
.hg-acc-fill {
  fill: none;
  stroke-width: 3.5;
  stroke-linecap: round;
}
.hg-acc-track {
  stroke: rgb(255 255 255 / 0.3);
}
.hg-acc-fill {
  stroke: #fff;
}
.hg-acc-rect {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  min-width: 140px;
  padding: 8px 12px;
  border-radius: 14px;
  background: rgb(255 255 255 / 0.15);
  font-size: var(--ws-text-label);
}
.hg-acc-rect span {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* Notification */
.hg-noti-sample {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: auto;
  background: var(--ws-bg);
}
.hg-lockscreen {
  background: linear-gradient(170deg, #26324f, #3f3466 60%, #5a3a55);
  padding-bottom: 24px;
}
.hg-noti {
  width: 100%;
  border-radius: 20px;
  background: var(--ws-surface);
  color: var(--ws-on);
  overflow: hidden;
}
.hg-noti-main {
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 12px 14px;
  text-align: left;
}
.hg-noti-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: var(--ws-primary);
  color: var(--ws-on-primary);
}
.hg-noti-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  font-size: var(--ws-text-label);
}
.hg-noti-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.hg-noti-head time {
  color: var(--ws-on-variant);
  font-size: var(--ws-text-caption);
}
.hg-noti-actions {
  display: flex;
  flex-direction: column;
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.hg-noti-actions button {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 16px;
  text-align: left;
}
.hg-noti-actions button + button {
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.hg-noti-actions button:hover {
  background: var(--ws-hover);
}
.hg-noti-empty {
  margin: 0;
  padding: 12px 16px;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.15);
}
.hg-lock-hint {
  min-height: 1.5em;
  margin: 0;
  font-size: var(--ws-text-caption);
  opacity: 0.85;
}
.hg-noti-settings {
  min-height: auto;
}
.hg-noti-settings ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.hg-set-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 6px 16px;
}
.hg-set-row + .hg-set-row {
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.hg-set-row > span {
  display: flex;
  flex-direction: column;
}

/* 데스크톱(macOS) 알림: 화면 오른쪽 위 배너 */
.hg-noti-sample.is-desktop .hg-lockscreen {
  align-items: flex-end;
  min-height: 220px;
  background: linear-gradient(160deg, #5d7fb8, #8f79b8 60%, #c98f9c);
}
.hg-noti-sample.is-desktop .hg-noti {
  max-width: 360px;
  border-radius: 16px;
  box-shadow: var(--ws-shadow-3);
}

/* Panel (macOS) */
.hg-panel-sample {
  position: relative;
  height: 100%;
  min-height: 360px;
  background: var(--ws-bg);
  font-size: 13px;
}
.hg-panel-main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
}
.hg-panel-tools {
  display: flex;
  align-items: center;
  gap: 12px;
}
.hg-panel-tools kbd {
  font: inherit;
  opacity: 0.6;
}
.hg-panel-cards {
  display: flex;
  gap: 12px;
}
.hg-panel-card {
  display: grid;
  place-items: center;
  width: 120px;
  height: 120px;
  border-radius: var(--ws-radius-lg);
  background: var(--ws-surface);
  box-shadow: 0 0 0 1px var(--ws-outline-variant);
}
.hg-panel-card[aria-selected='true'] {
  box-shadow: 0 0 0 3px var(--ws-primary);
}
.hg-panel {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 220px;
  border-radius: 10px;
  background: var(--ws-surface);
  color: var(--ws-on);
  box-shadow: var(--ws-shadow-3), 0 0 0 1px var(--ws-outline-variant);
}
.hg-panel header {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 24px;
  font-size: 11px;
  font-weight: var(--ws-weight-semibold);
  color: var(--ws-on-variant);
  box-shadow: inset 0 -1px 0 var(--ws-hairline);
}
.hg-panel-close {
  position: absolute;
  left: 8px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ff5f57;
}
.hg-panel-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 12px;
}
.hg-panel-body p {
  margin: 0;
}
.hg-panel-body label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.hg-panel.is-hud {
  width: 200px;
  background: color-mix(in srgb, #1d1d1f 82%, transparent);
  color: #f5f5f7;
  backdrop-filter: blur(16px);
}
.hg-panel.is-hud header {
  color: #d1d1d6;
  box-shadow: inset 0 -1px 0 rgb(255 255 255 / 0.12);
}
@media (prefers-reduced-transparency: reduce) {
  .hg-panel.is-hud {
    background: #1d1d1f;
    backdrop-filter: none;
  }
}

/* Search scope */
.hg-search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: var(--wc-field-h);
  padding: 0 8px 0 14px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-surface);
  box-shadow: inset 0 0 0 1px var(--ws-input-border);
}
.hg-search-box:focus-within {
  box-shadow: inset 0 0 0 2px var(--ws-primary);
}
.hg-search-box input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  color: inherit;
}
.hg-icon-btn.is-small {
  width: 32px;
  height: 32px;
}
.hg-token {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 8px;
  border-radius: var(--ws-radius-full);
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  font-size: var(--ws-text-label);
  font-weight: var(--ws-weight-semibold);
}
.hg-token.is-add {
  min-height: 32px;
  padding: 0 12px;
  background: var(--ws-surface-low);
  color: var(--ws-on);
  box-shadow: inset 0 0 0 1px var(--ws-outline-variant);
}
.hg-scope {
  align-self: flex-start;
}
.hg-recent {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
}
.hg-recent p {
  margin: 0;
}
.hg-recent-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.hg-recent-item {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  text-align: left;
}
.hg-results {
  margin: 0;
  padding: 0;
  list-style: none;
}
.hg-results li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 16px;
}
.hg-results li + li {
  box-shadow: inset 0 1px 0 var(--ws-hairline);
}
.hg-results b {
  color: var(--ws-primary);
}
.hg-noresult {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 16px;
}
.hg-noresult p {
  margin: 0;
}
.hg-panel-main {
  min-height: auto;
}
.hg-panel-body input[type='range'] {
  accent-color: var(--ws-primary);
}
`,"./common/hig2.css":`/* WSDS 0.3.5 Collection · Split view · Token field · Page control. 색은 --ws-* 의미 색만. */
.h2-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
.h2-bar .h2-title { flex: 1; }
.h2-status { min-height: 1.2em; margin: 6px 0 0; font-size: var(--ws-text-caption, 12px); }
.h2-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }

.h2-coll .h2-bar { justify-content: space-between; }
.h2-selbar { display: flex; align-items: center; gap: 4px; padding: 4px 8px; margin-bottom: 8px; border-radius: var(--ws-radius-md, 8px); background: var(--ws-surface-low); font-size: var(--ws-text-label, 14px); flex-wrap: wrap; }
.h2-selbar span { flex: 1; }
.h2-cells { display: grid; gap: 12px; }
.h2-cells.is-grid { grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); }
.h2-cells.is-row { grid-auto-flow: column; grid-auto-columns: 120px; overflow-x: auto; padding-bottom: 4px; }
.wc .h2-cell { position: relative; display: flex; flex-direction: column; gap: 2px; text-align: left; padding: 8px; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-lg, 12px); background: var(--ws-surface); color: var(--ws-on); cursor: pointer; min-height: 48px; font: inherit; transition: transform var(--ws-dur-fast, 100ms) var(--ws-ease, ease); }
.wc .h2-cell:hover { background: var(--ws-hover, var(--ws-surface-low)); }
.wc .h2-cell:focus-visible { outline: none; background: var(--ws-selected); box-shadow: 0 0 0 2px var(--ws-primary); }
.wc .h2-cell.is-selected { border-color: var(--ws-primary); background: var(--ws-selected); }
.wc .h2-cell strong { font-size: var(--ws-text-label, 14px); }
.h2-thumb { display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: var(--ws-radius-md, 8px); background: var(--ws-surface-low); color: var(--ws-primary); margin-bottom: 4px; }
.h2-check { position: absolute; top: 12px; right: 12px; width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--ws-outline-variant); background: var(--ws-surface); display: grid; place-items: center; }
.h2-cell.is-selected .h2-check { background: var(--ws-primary); border-color: var(--ws-primary); color: var(--ws-on-primary); }

.h2-split .h2-panes { display: flex; min-height: 220px; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-lg, 12px); overflow: hidden; background: var(--ws-bg, var(--ws-surface)); }
.h2-split .h2-panes.is-stacked { display: block; }
.h2-pane { display: flex; flex-direction: column; gap: 2px; padding: 8px; min-width: 0; }
.h2-side { flex: 0 0 140px; background: var(--ws-surface-low); border-right: 1px solid var(--ws-divider, var(--ws-outline-variant)); }
.h2-listwrap { flex-shrink: 0; min-width: 0; }
.h2-list { height: 100%; }
.h2-detail { flex: 1; padding: 12px 16px; }
.h2-detail h3 { margin: 0; font-size: 16px; }
.wc .h2-row { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; text-align: left; padding: 8px; border: 0; border-radius: var(--ws-radius-md, 8px); background: transparent; color: var(--ws-on); font: inherit; font-size: var(--ws-text-label, 14px); cursor: pointer; min-height: 40px; }
.h2-side .h2-row { flex-direction: row; align-items: center; gap: 8px; }
.h2-row span { color: var(--ws-on-variant); font-size: var(--ws-text-caption, 12px); }
.wc .h2-row:hover { background: var(--ws-hover, var(--ws-surface-low)); }
.wc .h2-row.is-selected { background: var(--ws-selected); font-weight: var(--ws-weight-semibold, 600); }
.h2-row:focus-visible, .h2-sep:focus-visible { outline: 2px solid var(--ws-primary); outline-offset: -2px; }
.h2-sep { flex: 0 0 6px; cursor: col-resize; background: linear-gradient(var(--ws-divider, var(--ws-outline-variant)), var(--ws-divider, var(--ws-outline-variant))) center / 1px 100% no-repeat; }
.h2-check-label { display: flex; align-items: center; gap: 4px; font-size: var(--ws-text-caption, 12px); color: var(--ws-on-variant); }
.h2-split.is-macos .h2-side { background: color-mix(in srgb, var(--ws-surface-low) 80%, transparent); }

.h2-token { display: flex; flex-direction: column; gap: 6px; position: relative; }
.h2-label { font-size: var(--ws-text-label, 14px); font-weight: var(--ws-weight-semibold, 600); }
.h2-tokbox { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-height: 44px; padding: 6px 8px; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md, 8px); background: var(--ws-surface); cursor: text; }
.h2-tokbox:focus-within { border-color: var(--ws-primary); box-shadow: 0 0 0 1px var(--ws-primary); }
.h2-toks { display: contents; list-style: none; margin: 0; padding: 0; }
.h2-tok { display: inline-flex; align-items: center; gap: 4px; padding: 2px 4px 2px 10px; border-radius: var(--ws-radius-full, 999px); background: var(--ws-surface-low); color: var(--ws-on); font-size: var(--ws-text-label, 14px); }
.h2-tok.is-selected { background: var(--ws-selected); box-shadow: 0 0 0 2px var(--ws-primary); }
.h2-tok.is-invalid { color: var(--ws-danger); box-shadow: inset 0 0 0 1px currentColor; }
.wc .h2-tok button { display: grid; place-items: center; width: 24px; height: 24px; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
.h2-tok button:hover { background: var(--ws-hover, var(--ws-surface)); }
.h2-tokbox input { flex: 1; min-width: 80px; border: 0; outline: 0; background: transparent; color: var(--ws-on); font: inherit; padding: 4px; }

.h2-pc { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.h2-page { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; min-height: 150px; padding: 16px; width: 100%; border-radius: var(--ws-radius-xl, 16px); background: var(--ws-surface-low); color: var(--ws-primary); }
.h2-page h3 { margin: 4px 0 0; color: var(--ws-on); font-size: 17px; }
.h2-page p { margin: 0; }
.h2-dots { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border-radius: var(--ws-radius-full, 999px); background: var(--ws-surface-low); }
.h2-dots:focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; }
.h2-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ws-outline-variant); cursor: pointer; transition: width var(--ws-dur-fast, 100ms) var(--ws-ease, ease); }
.h2-dot.is-current { width: 20px; border-radius: 4px; background: var(--ws-primary); }
.h2-dots.is-count { gap: 4px; font-variant-numeric: tabular-nums; font-size: var(--ws-text-label, 14px); }
.wc .h2-dots.is-count button { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 50%; background: transparent; color: var(--ws-on); cursor: pointer; }
.h2-pc-actions { display: flex; gap: 8px; }
@media (prefers-reduced-motion: reduce) { .h2-cell, .h2-dot { transition: none; } }
`,"./common/josa.ts":`/** 앞말 받침에 맞는 조사를 붙인다. josa('열쇠', '을/를') → '열쇠를'. 숫자는 한국어로 읽은 끝소리를 따른다. */
export function josa(word: string, pair: '을/를' | '이/가' | '으로/로'): string {
  const [closed, open] = pair.split('/');
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0);
  let tail = 0; // 0 받침 없음, 8 ㄹ, 그 밖은 받침 있음
  if (code >= 0xac00 && code <= 0xd7a3) tail = (code - 0xac00) % 28;
  else if (/\\d/.test(last)) tail = [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][Number(last)];
  return word + (tail === 0 || (pair === '으로/로' && tail === 8) ? open : closed);
}
`,"./common/learn.css":`/* WSDS 1.3.0 학습 문제 5종과 게임 성장 5종. 색은 --ws-* 의미 색만 쓴다. */
.wc.ln h3 { font-size: 18px; font-weight: 700; }
.wc.ln ul, .wc.ln ol { list-style: none; padding: 0; }
.wc.ln .wc-btn, .wc.ln .wc-icon-btn { min-height: 48px; }
.wc.ln .wc-icon-btn { width: 48px; }
.ln-between { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ln-why { display: grid; gap: 4px; padding: 16px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }

.wc .ln-quiz { gap: 8px; }
.wc .ln-quiz legend { padding-bottom: 12px; color: var(--ws-on); font-size: 17px; line-height: 1.6; }
.ln-quiz q { quotes: none; font-weight: 400; }
.wc .ln-quiz label { min-height: 56px; padding: 8px 16px; border-radius: var(--ws-radius-md); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); cursor: pointer; }
.wc .ln-quiz label[data-on] { background: var(--ws-selected); box-shadow: inset 0 0 0 2px var(--ws-primary); }
.wc .ln-quiz label[data-mark='정답'] { background: var(--ws-success-container); color: var(--ws-on-success-container); box-shadow: inset 0 0 0 2px var(--ws-success); }
.wc .ln-quiz label[data-mark='내가 고른 답'] { background: var(--ws-danger-container); color: var(--ws-on-danger-container); box-shadow: inset 0 0 0 2px var(--ws-danger); }
.ln-quiz label > span { flex: 1; }
.ln-quiz em { display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-style: normal; font-weight: 700; }

.ln-cloze { font-size: 19px; line-height: 3; }
.wc .ln-cloze button { min-width: 88px; min-height: 48px; padding: 0 12px; border: 2px dashed var(--ws-outline); border-radius: var(--ws-radius-sm); background: var(--ws-surface); line-height: 1.4; color: var(--ws-on); }
.wc .ln-cloze button[data-at] { border: 2px solid var(--ws-primary); }
.wc .ln-cloze button[data-ok='true'] { border: 2px solid var(--ws-success); color: var(--ws-success); }
.wc .ln-cloze button[data-ok='false'] { border: 2px solid var(--ws-danger); color: var(--ws-danger); }

.ln-pairs { display: grid; grid-template-columns: 2fr 3fr; gap: 12px; }
.ln-pairs > div { display: grid; gap: 8px; }
.wc .ln-pairs button { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 56px; padding: 8px; border-radius: var(--ws-radius-sm); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); }
.wc .ln-pairs button[aria-pressed='true'] { background: var(--ws-selected); box-shadow: inset 0 0 0 3px var(--ws-primary); }
.wc .ln-pairs button[data-ok] { background: var(--ws-success-container); color: var(--ws-on-success-container); box-shadow: none; }
.ln-pairs i { display: grid; place-items: center; flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--ws-success); color: var(--ws-surface); font-size: 14px; font-style: normal; font-weight: 700; }

.ln-listen { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.wc .ln-field { display: grid; gap: 6px; font-size: 14px; font-weight: 600; }
.ln-field input { min-height: 56px; width: 100%; padding: 0 14px; border: 1px solid var(--ws-outline); border-radius: var(--ws-radius-sm); background: var(--ws-surface); color: var(--ws-on); font: inherit; font-size: 18px; font-weight: 400; }
.ln-field input[aria-invalid] { border: 2px solid var(--ws-danger); }
.ln-diff { font-size: 22px; letter-spacing: 2px; }
.ln-diff del { color: var(--ws-danger); text-decoration: line-through 2px; }
.ln-diff ins { color: var(--ws-warning); text-decoration: underline 3px; text-underline-offset: 5px; font-weight: 700; }

.ln-write { width: 100%; max-width: 300px; margin: 0 auto; border: 2px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); }
.ln-write[data-trace] { touch-action: none; cursor: crosshair; }
.ln-write path { fill: none; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
.ln-write .ln-guide { stroke: var(--ws-outline-variant); stroke-width: 0.6; stroke-dasharray: 2 2; }
.ln-write .ln-model { stroke: var(--ws-outline-variant); }
.ln-write .ln-ink { stroke: var(--ws-on); }
.ln-write .ln-next { stroke: var(--ws-primary); stroke-width: 2; stroke-dasharray: 4 4; }
.ln-start circle { fill: var(--ws-primary); }
.ln-start text { fill: var(--ws-on-primary); font-size: 7px; font-weight: 700; text-anchor: middle; }

.ln-tree { position: relative; height: 280px; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.ln-tree > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.ln-tree line { stroke: var(--ws-outline); stroke-width: 2; stroke-dasharray: 4 6; vector-effect: non-scaling-stroke; }
.ln-tree line[data-open] { stroke: var(--ws-primary); stroke-width: 4; stroke-dasharray: none; }
.wc .ln-tree button { position: absolute; display: grid; place-items: center; align-content: center; width: 60px; height: 60px; transform: translate(-50%, -50%); border: 2px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); }
.wc .ln-tree button[data-got] { border-color: var(--ws-primary); background: var(--ws-primary); color: var(--ws-on-primary); }
.wc .ln-tree button[data-lock] { border-style: dashed; color: var(--ws-on-variant); }
.wc .ln-tree button[aria-pressed='true'] { box-shadow: 0 0 0 3px var(--ws-surface-high), 0 0 0 6px var(--ws-primary); }
.ln-tree small { font-size: 13px; line-height: 1.2; font-weight: 700; }
.ln-detail { display: grid; gap: 8px; }

.ln-mapbox { display: flex; align-items: center; flex-wrap: wrap; gap: 16px; }
.ln-minimap { width: 160px; height: 160px; flex: none; }
.ln-minimap circle { fill: var(--ws-surface-high); stroke: var(--ws-outline); stroke-width: 3; }
.ln-minimap { clip-path: circle(50%); }
.ln-land path { fill: none; stroke: var(--ws-outline-variant); stroke-width: 10; }
.ln-minimap text { fill: var(--ws-warning); font-size: 15px; font-weight: 700; text-anchor: middle; }
.ln-minimap text[data-far] { fill: var(--ws-danger); }
.ln-minimap .ln-north { fill: var(--ws-on-variant); font-size: 11px; }
.ln-minimap .ln-me { fill: var(--ws-primary); stroke: var(--ws-surface); stroke-width: 1.5; }
.ln-mapbox ul { display: grid; gap: 8px; }
.ln-mapbox li { display: grid; }

.ln-recipes { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 8px; }
.wc .ln-recipes button { display: grid; place-items: center; gap: 4px; padding: 12px; border-radius: var(--ws-radius-sm); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.wc .ln-recipes button[aria-pressed='true'] { background: var(--ws-selected); box-shadow: inset 0 0 0 3px var(--ws-primary); font-weight: 700; }
.ln-detail li { display: flex; align-items: center; gap: 8px; min-height: 40px; border-top: 1px solid var(--ws-hairline); }
.ln-detail li > span { flex: 1; }
.ln-detail li b { color: var(--ws-success); font-variant-numeric: tabular-nums; }
.ln-detail li[data-lack] b, .ln-detail em { color: var(--ws-danger); }
.ln-detail em { font-size: 14px; font-style: normal; }
.ln-count { display: inline-flex; align-items: center; }
.ln-count b { min-width: 32px; text-align: center; font-weight: 700; }
.wc .ln-count button:disabled { opacity: 0.38; }

.ln-feats { display: grid; gap: 12px; }
.ln-feats li { display: grid; grid-template-columns: 56px 1fr; gap: 12px; align-items: start; }
.wc .ln-feats li[data-done] { box-shadow: inset 0 0 0 2px var(--ws-warning); }
.ln-feats li > div { display: grid; gap: 4px; }
.ln-medal { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: var(--ws-surface-high); color: var(--ws-on-variant); }
.ln-feats li[data-done] .ln-medal { background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.ln-feats progress { appearance: none; width: 100%; height: 8px; border: 0; border-radius: 4px; overflow: hidden; background: var(--ws-surface-high); }
.ln-feats progress::-webkit-progress-bar { background: var(--ws-surface-high); }
.ln-feats progress::-webkit-progress-value { background: var(--ws-primary); }
.ln-feats progress::-moz-progress-bar { background: var(--ws-primary); }
.ln-feats .ln-between { font-size: 14px; }

.ln-days { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.ln-days li { display: grid; justify-items: center; gap: 2px; padding: 8px 4px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-low); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.ln-days li:last-child { grid-column: span 2; }
.ln-days li[data-state='오늘'] { background: var(--ws-selected); box-shadow: inset 0 0 0 3px var(--ws-primary); }
.ln-days li[data-state='받음'] svg { color: var(--ws-success); }
.ln-days small { font-size: 13px; color: var(--ws-on-variant); }
.ln-days em { min-height: 20px; font-size: 13px; font-style: normal; font-weight: 700; }
`,"./common/life.css":`/* WSDS 1.4.0 생활·미디어 10종. 색은 --ws-* 의미 색만 쓴다. */
.wc.lf { container-type: inline-size; }
.wc.lf h3 { font-size: 20px; font-weight: 700; }
.wc.lf ul { list-style: none; padding: 0; }
.wc.lf small { color: var(--ws-on-variant); font-size: 13px; }
.wc.lf .wc-icon-btn { flex: none; width: 48px; height: 48px; }
.wc.lf .wc-btn { min-height: max(var(--wc-h), 32px); }
.wm .wc.lf .wc-btn { min-height: 48px; }

.lf-video { position: relative; overflow: hidden; border-radius: var(--ws-radius-md); background: var(--ws-inverse); color: var(--ws-on-inverse); }
/* 다크에서 영상·카메라 바탕이 밝게 뒤집히지 않게 한다. */
[data-theme='dark'] :is(.lf-video, .lf-cam) { --ws-inverse: var(--ws-surface-high); --ws-on-inverse: var(--ws-on); --ws-inverse-primary: var(--ws-primary); }
.lf-frame { display: grid; place-items: center; aspect-ratio: 16 / 9; min-height: 260px; max-height: 420px; width: 100%; padding-bottom: 130px; }
.lf-cc { position: absolute; bottom: 108px; left: 50%; max-width: 90%; padding: 4px 12px; transform: translateX(-50%); border-radius: 6px; background: var(--ws-inverse); box-shadow: 0 0 0 1px var(--ws-on-inverse); text-align: center; }
.lf-ctl { position: absolute; inset: auto 0 0; padding: 4px 8px; background: var(--ws-inverse); transition: opacity 200ms; }
.lf-video[data-hide] .lf-ctl { opacity: 0; }
.lf-video[data-hide] .lf-cc { bottom: 16px; }
.lf-ctl input { display: block; width: calc(100% - 16px); height: 24px; margin: 0 8px; accent-color: var(--ws-inverse-primary); }
.lf-ctl > div { display: flex; align-items: center; }
.lf-ctl span { font-size: 14px; font-variant-numeric: tabular-nums; }
.lf-ctl > div > span:not(.wc-icon) { margin-right: auto; padding-left: 4px; white-space: nowrap; }
.wc.lf .lf-ctl button { color: inherit; } .wc.lf .lf-ctl .wc-btn { padding: 0 8px; }
.wc.lf .lf-ctl [aria-pressed='true'] { color: var(--ws-inverse-primary); background: none; }
.wc.lf .lf-ctl :focus-visible { outline-color: var(--ws-inverse-primary); }

.lf-map { position: relative; overflow: hidden; height: 240px; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.lf-map > div { position: absolute; inset: 0; transition: transform 200ms; }
.lf-map > div > svg { fill: none; width: 100%; height: 100%; stroke: var(--ws-surface); stroke-width: 10; }
.lf-map > div > svg path { vector-effect: non-scaling-stroke; } .lf-map .lf-river { fill: var(--ws-info-container); stroke: none; }
.wc .lf-map > div > button { position: absolute; display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border: 0; background: none; color: var(--ws-on-variant); transform-origin: bottom; cursor: pointer; }
.wc .lf-map > div > button[aria-pressed='true'] { z-index: 1; color: var(--ws-primary); }
.lf-map > div > button b { position: absolute; top: 9px; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--ws-surface); color: var(--ws-on); font-size: 13px; }
.lf-zoom { position: absolute; top: 8px; right: 8px; display: grid; border-radius: var(--ws-radius-md); background: var(--ws-surface); box-shadow: 0 0 0 1px var(--ws-outline-variant); }
.lf-map > small { position: absolute; bottom: 4px; left: 8px; padding: 0 6px; border-radius: 4px; background: var(--ws-surface); }
.lf-places li { display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--ws-outline-variant); }
.wc .lf-places li > button:first-child { display: flex; align-items: center; gap: 12px; flex: 1; min-height: 60px; padding: 6px 8px; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.lf-places li > button > b { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--ws-surface-high); font-size: 14px; }
.lf-places [aria-pressed='true'] > b { background: var(--ws-primary); color: var(--ws-on-primary); }
.lf-places span { display: grid; }

.wc .lf-stage { width: 70%; margin: 0 auto; padding: 6px; border-radius: 4px 4px 40px 40px; background: var(--ws-surface-high); text-align: center; font-size: 14px; font-weight: 600; }
.lf-scroll { overflow-x: auto; padding: 4px; }
.lf-seats { display: grid; gap: 6px; width: max-content; margin: 0 auto; }
.lf-seats > div { display: flex; align-items: center; gap: 3px; } .lf-seats > div > b { width: 16px; color: var(--ws-on-variant); }
.wc .lf-seats button { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 1px solid var(--ws-outline); border-radius: 10px 10px 4px 4px; background: var(--ws-surface); color: inherit; font: inherit; font-size: 14px; cursor: pointer; }
.wm .wc .lf-seats button { width: 48px; height: 48px; }
.wc .lf-seats button[data-gap] { margin-right: 10px; }
.wc .lf-seats button[aria-pressed='true'] { border-color: var(--ws-primary); background: var(--ws-primary); color: var(--ws-on-primary); }
.wc .lf-seats button:disabled { border-style: dashed; background: var(--ws-surface-high); color: var(--ws-on-variant); opacity: 1; cursor: default; }
.lf-key { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; font-size: 14px; }
.lf-key li { display: flex; align-items: center; gap: 6px; }
.lf-key i { display: grid; place-items: center; width: 24px; height: 24px; border: 1px solid var(--ws-outline); border-radius: 6px; font-style: normal; }
.lf-key [data-on] i { background: var(--ws-primary); color: var(--ws-on-primary); } .lf-key [data-no] i { border-style: dashed; background: var(--ws-surface-high); }
.lf-pay { display: flex; align-items: center; gap: 12px; } .lf-pay > span { flex: 1; display: grid; }

.lf-time { display: flex; align-items: center; justify-content: center; gap: 12px; }
.lf-time > b { font-size: 32px; }
.lf-cell { display: grid; justify-items: center; }
.lf-cell input { width: 84px; height: 72px; border: 1px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); color: inherit; font: 700 36px var(--ws-font); text-align: center; font-variant-numeric: tabular-nums; }
.lf-cell input:focus { border-color: var(--ws-primary); outline: 2px solid var(--ws-primary); }
.lf-cell input[aria-invalid='true'] { border-color: var(--ws-danger); }
.lf-half { display: grid; overflow: hidden; border: 1px solid var(--ws-outline); border-radius: var(--ws-radius-md); }
.wc .lf-half button { min-height: 48px; padding: 0 16px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.wc .lf-half [aria-pressed='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: 700; }

.lf-days { display: none; }
.wc .lf-days button { display: grid; place-items: center; align-content: center; flex: 1; min-height: 52px; border: 0; border-radius: var(--ws-radius-sm); background: none; color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
.wc .lf-days [aria-selected='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); } .wc.lf .lf-days small { color: inherit; font-size: 12px; line-height: 1; }
.lf-week { display: grid; grid-template-columns: 44px repeat(5, minmax(0, 1fr)); }
.lf-week > * { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 36px repeat(6, 48px); gap: 0 2px; position: relative; padding: 0 2px; }
.lf-hours span { grid-column: 1 / -1; color: var(--ws-on-variant); font-size: 13px; }
.lf-week section { border-left: 1px solid var(--ws-outline-variant); background: repeating-linear-gradient(transparent 0 47px, var(--ws-outline-variant) 47px 48px) 0 36px; }
.lf-week section[data-now] { background-color: var(--ws-surface-high); }
.lf-week h4 { grid-area: 1 / 1 / 2 / 3; display: flex; justify-content: center; align-items: center; gap: 4px; font-size: 15px; }
.wc .lf-week button { grid-column: 1 / -1; display: grid; align-content: start; min-width: 0; margin: 1px 0; padding: 4px 6px; overflow: hidden; border: 0; border-left: 4px solid var(--ws-primary); border-radius: 6px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); font: inherit; font-size: 14px; line-height: 1.3; text-align: left; cursor: pointer; }
.wc.lf .lf-week button small { color: inherit; }
.wc .lf-week [data-half='0'] { grid-column: 1; padding: 4px 2px; } .wc .lf-week [data-half='1'] { grid-column: 2; padding: 4px 2px; }
.wc .lf-week button[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--ws-primary); z-index: 1; }
.lf-line { position: absolute; left: 0; right: 0; top: 262px; height: 2px; background: var(--ws-danger); }
@container (max-width: 520px) { .lf-days { display: flex; } .lf-week { grid-template-columns: 44px 1fr; } .lf-week section:not([data-day]) { display: none; } .lf-week h4 { visibility: hidden; } }

.lf-poll { display: grid; gap: 8px; }
.wc .lf-poll legend { padding-bottom: 12px; font-size: 18px; color: var(--ws-on); }
.wc .lf-poll label, .lf-poll > div { position: relative; display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 16px; overflow: hidden; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); }
.wc .lf-poll label:has(:checked) { border-color: var(--ws-primary); background: var(--ws-selected); }
.lf-poll > div > * { position: relative; } .lf-poll > div > span { flex: 1; display: flex; align-items: center; gap: 4px; }
.lf-poll > div > i { position: absolute; inset: 0 auto 0 0; background: var(--ws-surface-high); } .lf-poll [data-mine] > i { background: var(--ws-primary-container); } .lf-poll [data-mine] { border-color: var(--ws-primary); font-weight: 700; }

.lf-open { align-self: flex-start; }
.lf-story { display: flex; flex-direction: column; flex: 1; gap: 8px; min-height: 420px; max-width: 420px; width: 100%; margin: 0 auto; padding: 12px; border-radius: var(--ws-radius-lg); background: var(--ws-primary-container); color: var(--ws-on-primary-container); touch-action: manipulation; user-select: none; }
.lf-steps { display: flex; gap: 4px; } .lf-steps i { flex: 1; height: 4px; overflow: hidden; border-radius: 2px; background: var(--ws-surface); } .lf-steps u { display: block; height: 100%; background: var(--ws-primary); }
.lf-top { display: flex; align-items: center; } .lf-top > span:first-child { flex: 1; } .wc .lf-top button { color: inherit; }
.lf-page { flex: 1; display: grid; place-content: center; justify-items: center; gap: 12px; text-align: center; }
.lf-move { display: flex; justify-content: space-between; }

.lf-edit { overflow: hidden; border: 1px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); }
.lf-edit:focus-within { border-color: var(--ws-primary); box-shadow: 0 0 0 1px var(--ws-primary); }
.lf-edit [role='toolbar'] { display: flex; flex-wrap: wrap; border-bottom: 1px solid var(--ws-outline-variant); }
.wc.lf .lf-edit [aria-pressed='true'] { background: var(--ws-selected); color: var(--ws-primary); }
.wc .lf-paper { min-height: 180px; padding: 16px; outline: 0; line-height: 1.7; }
.lf-paper h4 { font-size: 18px; } .wc.lf .lf-paper ul { list-style: disc; padding-left: 24px; }
.lf-foot { display: flex; justify-content: space-between; }

.lf-code { margin: 0; overflow: hidden; border: 1px solid var(--ws-outline-variant); border-radius: var(--ws-radius-md); background: var(--ws-surface-low); }
.lf-code figcaption { display: flex; align-items: center; gap: 8px; padding: 4px 8px 4px 16px; border-bottom: 1px solid var(--ws-outline-variant); font-weight: 600; } .lf-code figcaption > span { flex: 1; }
.lf-code pre { margin: 0; padding: 12px 0; overflow-x: auto; font: 14px/1.7 var(--ws-font-mono); }
.lf-code pre:focus-visible { outline: 2px solid var(--ws-primary); outline-offset: -2px; }
.lf-code code { display: grid; min-width: max-content; font: inherit; } .lf-code [data-wrap] code { min-width: 0; } .lf-code [data-wrap] { white-space: pre-wrap; }
.lf-code code > span { display: flex; padding-right: 16px; } .lf-code [data-hot] { background: var(--ws-selected); box-shadow: inset 3px 0 var(--ws-primary); }
.lf-code i { flex: none; width: 44px; padding-right: 16px; color: var(--ws-on-variant); font-style: normal; text-align: right; user-select: none; } .lf-code [data-note] { color: var(--ws-on-variant); }

.wc.lf-mid { align-items: center; justify-content: center; min-height: 340px; text-align: center; } .lf-mid > .wc-icon, .lf-mid > svg { color: var(--ws-primary); }
.lf-url { overflow-wrap: anywhere; font-family: var(--ws-font-mono); font-size: 14px; }
.lf-cam { display: grid; justify-items: center; gap: 20px; padding: 40px 16px 24px; border-radius: var(--ws-radius-md); background: var(--ws-inverse); color: var(--ws-on-inverse); }
.lf-cam[data-light] > div { background: var(--ws-on-inverse); color: var(--ws-inverse); }
.lf-cam > div { position: relative; display: grid; place-items: center; width: 180px; height: 180px; } .lf-cam i { position: absolute; width: 32px; height: 32px; border: 0 solid var(--ws-inverse-primary); }
.lf-center { justify-content: center; } .wc .lf-num { display: grid; gap: 8px; }
.wc.lf form > .wc-btn, form.wc.lf > .wc-btn { align-self: flex-start; }
`,"./common/plus.css":`/* WSDS 1.2.0 일반 14종. 색은 --ws-* 의미 색만 쓴다. 누르는 곳은 모바일 48, 그 밖은 40 이상. */
.wc.pl { --pl-touch: 40px; }
.wm .wc.pl { --pl-touch: 48px; }
.pl-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.pl-center { justify-content: center; }
.wc .pl-icon { display: inline-grid; place-items: center; flex: none; width: var(--pl-touch); height: var(--pl-touch); border-radius: var(--ws-radius-full); color: var(--ws-on-variant); }
.wc .pl-icon:hover:not(:disabled) { background: var(--ws-hover); }
.wc .pl-icon:disabled { opacity: 0.38; }
.wc .pl-plain { list-style: none; padding: 0; }
.wc.pl :is(h3, h4) { font-size: 16px; font-weight: 700; }

.pl-week { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; justify-items: center; }
.pl-week > span { padding: 8px 0; font-size: 13px; color: var(--ws-on-variant); }
.wc .pl-week button { position: relative; width: 100%; max-width: 56px; height: var(--pl-touch); border-radius: var(--ws-radius-full); font-size: 14px; }
.wc .pl-week button:hover { background: var(--ws-hover); }
.wc .pl-week button[data-out] { color: var(--ws-on-variant); font-size: 12px; }
.wc .pl-week button[data-today] { box-shadow: inset 0 0 0 1px var(--ws-primary); font-weight: 700; }
.wc .pl-week button[aria-selected='true'] { background: var(--ws-primary); color: var(--ws-on-primary); }
.pl-week i { position: absolute; left: 0; right: 0; bottom: 3px; font-style: normal; font-size: 10px; line-height: 8px; color: var(--ws-warning); }
.pl-week button[aria-selected='true'] i { color: inherit; }
.wc section > .pl-plain { display: grid; gap: 4px; margin-top: 4px; }

.pl-range .pl-head legend { padding: 0; float: left; }
.pl-range output { font-weight: 700; }
.pl-range-track { position: relative; height: 48px; margin: 0 2px; }
.pl-range-track::before, .pl-range-track::after { content: ''; position: absolute; top: 22px; height: 4px; border-radius: 2px; }
.pl-range-track::before { left: 0; right: 0; background: var(--ws-surface-high); }
.pl-range-track::after { left: calc(12px + (100% - 24px) * var(--lo)); right: calc(12px + (100% - 24px) * (1 - var(--hi))); background: var(--ws-primary); }
.pl-range-track input { position: absolute; z-index: 1; inset: 0; width: 100%; height: 48px; margin: 0; appearance: none; background: none; pointer-events: none; }
.pl-range-track input[data-top] { z-index: 2; }
.pl-range-track input::-webkit-slider-thumb { appearance: none; width: 24px; height: 24px; border: 2px solid var(--ws-surface); border-radius: 50%; background: var(--ws-primary); box-shadow: var(--ws-shadow-1); pointer-events: auto; cursor: pointer; }
.pl-range-track input::-moz-range-thumb { width: 20px; height: 20px; border: 2px solid var(--ws-surface); border-radius: 50%; background: var(--ws-primary); pointer-events: auto; cursor: pointer; }
.wc .pl-range-track input:focus-visible { outline: none; }
.pl-range-track input:focus-visible::-webkit-slider-thumb { outline: 2px solid var(--ws-primary); outline-offset: 2px; }
.pl-range-track input:focus-visible::-moz-range-thumb { outline: 2px solid var(--ws-primary); outline-offset: 2px; }

.pl-timer { display: grid; gap: 16px; justify-items: center; }
.pl-ring { position: relative; display: grid; place-content: center; justify-items: center; width: 180px; height: 180px; }
.pl-ring svg { position: absolute; inset: 0; transform: rotate(-90deg); fill: none; stroke: var(--ws-surface-high); stroke-width: 6; }
.pl-ring .is-on { stroke: var(--ws-primary); stroke-dasharray: var(--v) 1; }
.pl-ring[data-ending] .is-on { stroke: var(--ws-danger); }
.pl-ring strong { font-size: 40px; line-height: 1.2; font-variant-numeric: tabular-nums; }
.pl-ring[data-ending] span { color: var(--ws-danger); font-weight: 700; }

.pl-heat { display: grid; gap: 12px; }
.pl-heat-grid { display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, 1fr); grid-auto-columns: 1fr; gap: 3px; max-width: 360px; }
.pl-heat i { aspect-ratio: 1; border-radius: 3px; background: var(--ws-surface-high); }
.pl-heat i[data-level='1'] { background: color-mix(in srgb, var(--ws-primary) 28%, var(--ws-surface)); }
.pl-heat i[data-level='2'] { background: color-mix(in srgb, var(--ws-primary) 50%, var(--ws-surface)); }
.pl-heat i[data-level='3'] { background: color-mix(in srgb, var(--ws-primary) 74%, var(--ws-surface)); }
.pl-heat i[data-level='4'] { background: var(--ws-primary); }
.pl-heat i[data-on] { outline: 2px solid var(--ws-on); outline-offset: 1px; }
.pl-legend { display: flex; align-items: center; gap: 4px; }
.pl-legend i { width: 12px; }

.pl-audio { display: grid; gap: 8px; }
.pl-audio input[type='range'] { width: 100%; height: 32px; margin: 0; accent-color: var(--ws-primary); }
.wc .pl-play { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: var(--ws-primary); color: var(--ws-on-primary); }
.wc .pl-select { gap: 8px; font-size: 14px; }

.pl-chat ol { display: grid; gap: 8px; }
.pl-chat li { display: grid; justify-items: start; gap: 2px; }
.pl-chat li[data-me] { justify-items: end; }
.pl-chat li b { font-size: 13px; font-weight: 500; color: var(--ws-on-variant); }
.pl-chat li p { max-width: 80%; padding: 10px 14px; border-radius: 16px 16px 16px 4px; background: var(--ws-surface-high); overflow-wrap: anywhere; }
.pl-chat li[data-me] p { border-radius: 16px 16px 4px 16px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.wc.pl .wc-btn.pl-fail { padding: 0 4px; color: var(--ws-danger); font-size: 13px; }
.pl-send { display: flex; align-items: center; gap: 4px; margin-top: auto; padding-left: 16px; border-radius: 28px; background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); }
.pl-send:focus-within { box-shadow: inset 0 0 0 2px var(--ws-primary); }
.pl-send input { flex: 1; min-width: 0; min-height: 48px; border: 0; outline: 0; background: none; color: inherit; font: inherit; }

.wc .pl-card { width: 100%; min-height: 220px; padding: 24px; border-radius: var(--ws-radius-xl); background: var(--ws-surface); box-shadow: var(--ws-shadow-2); }
.pl-face { display: grid; gap: 8px; justify-items: center; animation: pl-flip var(--ws-dur-2) var(--ws-ease); }
.pl-face strong { font-size: 24px; }
.pl-face strong.is-big { font-size: 48px; font-weight: 400; }
@keyframes pl-flip { from { transform: scaleX(0); } }
.pl-two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.wc .pl-two .wc-btn { padding: 0 8px; }

.wc .pl-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(132px, 1fr)); gap: 12px; }
.pl-tiles dt { font-size: 14px; color: var(--ws-on-variant); }
.pl-tiles dd { display: grid; margin: 0; font-size: 14px; }
.pl-tiles strong { font-size: 32px; line-height: 1.3; }
.pl-tiles strong small { margin-left: 2px; font-size: 16px; }
.pl-tiles dd > span:not(.wc-muted) { color: var(--ws-success); font-weight: 600; }
.pl-tiles dd > span[data-down] { color: var(--ws-danger); }
.pl-tiles svg { width: 100%; height: 24px; margin-top: 8px; fill: none; stroke: var(--ws-primary); stroke-width: 2; }
.pl-tiles polyline { vector-effect: non-scaling-stroke; }

.wc .pl-plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.pl-plans legend { grid-column: 1 / -1; }
.wc .pl-plans label { align-items: flex-start; cursor: pointer; box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.wc .pl-plans label[data-on] { background: color-mix(in srgb, var(--ws-primary) 8%, var(--ws-surface)); box-shadow: inset 0 0 0 2px var(--ws-primary); }
.pl-plans input { margin-top: 3px !important; }
.pl-plan { flex: 1; display: grid; gap: 4px; }
.pl-plan strong { font-size: 22px; }
.pl-plan em { padding: 2px 10px; border-radius: var(--ws-radius-full); background: var(--ws-warning-container); color: var(--ws-on-warning-container); font-size: 13px; font-style: normal; font-weight: 600; }
.pl-items { display: grid; gap: 4px; margin-top: 8px; font-size: 14px; }
.pl-items span { display: flex; align-items: center; gap: 6px; }
.pl-items svg { color: var(--ws-success); }

.pl-reorder li { display: flex; align-items: center; min-height: 56px; padding-right: 4px; }
.pl-reorder li + li { border-top: 1px solid var(--ws-hairline); }
.pl-reorder li[data-drag] { background: var(--ws-selected); }
.pl-reorder li > span:nth-child(2) { flex: 1; min-width: 0; }
.pl-grip { display: grid; place-items: center; width: 48px; height: 48px; color: var(--ws-on-variant); cursor: grab; }

.wc.pl-dial { position: relative; min-height: 320px; }
.pl-dim { position: absolute; inset: 0; background: var(--ws-scrim); }
.pl-dial-box { position: absolute; right: 16px; bottom: 24px; display: grid; justify-items: end; gap: 12px; }
.pl-dial-box [role='menu'] { display: grid; justify-items: end; gap: 8px; }
.wc .pl-dial-box [role='menuitem'] { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 20px 0 16px; border-radius: var(--ws-radius-full); background: var(--ws-surface); color: var(--ws-on); box-shadow: var(--ws-shadow-2); }
.wc .pl-dial-box [role='menuitem']:focus-visible, .wc .pl-fab:focus-visible { outline: 3px solid var(--ws-on-primary); outline-offset: -5px; }
.wc .pl-dial-box [role='menuitem']:focus-visible { outline-color: var(--ws-primary); }
.wc .pl-fab { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 16px; background: var(--ws-primary); color: var(--ws-on-primary); box-shadow: var(--ws-shadow-2); }

.pl-people { display: grid; gap: 12px; justify-items: start; }
.wc .pl-avatars { display: flex; border-radius: var(--ws-radius-full); }
.pl-avatars span { display: grid; place-items: center; width: 48px; height: 48px; border: 2px solid var(--ws-surface); border-radius: 50%; background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-weight: 600; }
.pl-avatars span + span { margin-left: -12px; }
.pl-avatars span[data-tone='1'] { background: var(--ws-info-container); color: var(--ws-on-info-container); }
.pl-avatars span[data-tone='2'] { background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.pl-avatars .is-more { background: var(--ws-surface-high); color: var(--ws-on); font-size: 14px; }
.pl-people ul { display: flex; flex-wrap: wrap; gap: 4px 12px; }

.pl-pass { display: grid; gap: 8px; }
.wc .pl-pass label { font-weight: 600; font-size: 14px; }
.pl-field { display: flex; align-items: center; min-height: 48px; padding: 0 4px 0 14px; border-radius: var(--wc-field-r); box-shadow: inset 0 0 0 1px var(--ws-outline); }
.pl-field:focus-within { box-shadow: inset 0 0 0 2px var(--ws-primary); }
.pl-field input { flex: 1; min-width: 0; height: 48px; border: 0; outline: 0; background: none; color: inherit; font: inherit; }
.pl-pass li { display: flex; align-items: center; gap: 8px; color: var(--ws-on-variant); font-size: 14px; }
.pl-pass li[data-ok] { color: var(--ws-success); }

.pl-post { display: grid; gap: 8px; }
.wc .pl-react { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 48px; min-height: var(--pl-touch); padding: 0 14px; border-radius: var(--ws-radius-full); background: var(--ws-surface-low); }
.wc .pl-react[aria-pressed='true'] { background: var(--ws-selected); box-shadow: inset 0 0 0 2px var(--ws-primary); font-weight: 700; }
.pl-pick { display: flex; justify-self: start; padding: 4px; border-radius: var(--ws-radius-full); background: var(--ws-surface); box-shadow: var(--ws-shadow-2); }
.wc .pl-pick button { width: 48px; height: 48px; border-radius: 50%; font-size: 22px; }
.wc .pl-pick button:is(:hover, [aria-pressed='true']) { background: var(--ws-selected); }
@media (prefers-reduced-motion: reduce) { .pl-face { animation: none; } }
`,"./common/templates.css":`/* WSDS 화면 템플릿 8종. 색은 --ws-* 의미 색만 쓴다. 넓은 화면은 @container ws 로 옆 칸을 연다. */
.wc.tp { gap: 0; padding: 0; height: 100%; }
.tp-tools { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 16px; background: var(--ws-surface-high); font-size: 13px; }
.wc .tp-tools label { gap: 8px; min-height: 48px; }
.tp-why { flex: none; display: flex; gap: 8px; padding: 12px 16px; background: var(--ws-danger-container); color: var(--ws-on-danger-container); font-size: 14px; }
.tp-why > svg { color: var(--ws-danger); }
.tp-why ul { display: grid; gap: 4px; padding: 0; }
.tp-screen { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--ws-bg); }

.tp-bar { flex: none; display: flex; align-items: center; min-height: 56px; padding: 0 4px; }
.tp-bar h3 { flex: 1; min-width: 0; padding: 0 12px; font-size: 20px; font-weight: 700; }
.tp-grow { flex: 1; }
.wc .tp-bar .wc-icon-btn { width: 48px; height: 48px; }
.tp-bar .tp-search { margin-right: 12px; }
.tp-body { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding: 8px 16px 32px; }
.tp-body > * { flex: none; }
.tp h4 { font-size: 16px; font-weight: 700; }
.wc .tp-section { margin: 0 0 8px; font-size: 14px; color: var(--ws-on-variant); }

.wc .tp-list { list-style: none; padding: 0; overflow: hidden; background: var(--ws-surface); border-radius: var(--wc-card-r); }
.tp-list li + li { border-top: 1px solid var(--ws-hairline); }
.wc .tp-row { display: flex; align-items: center; gap: 16px; width: 100%; min-height: 56px; padding: 8px 16px; text-align: left; }
.wc .tp-row:hover { background: var(--ws-hover); }
.wc .tp-row:focus-visible { outline-offset: -2px; }
.tp-row > svg { color: var(--ws-on-variant); }
.tp-row-text { flex: 1; min-width: 0; }
.tp-row-text small { display: block; font-size: 13px; color: var(--ws-on-variant); }
.tp-tag { padding: 2px 10px; border-radius: var(--ws-radius-full); background: var(--ws-surface-low); font-size: 13px; color: var(--ws-on-variant); }

.tp-skeleton { display: grid; align-content: center; gap: 8px; min-height: 64px; padding: 0 16px; }
.tp-skeleton i { height: 12px; width: 70%; border-radius: 6px; background: var(--ws-surface-high); animation: tp-pulse 1.4s ease-in-out infinite alternate; }
.tp-skeleton i + i { width: 40%; }
@keyframes tp-pulse { to { opacity: 0.5; } }
.tp-message { margin: auto; display: flex; flex-direction: column; align-items: center; gap: 8px; max-width: 320px; padding: 32px 16px; text-align: center; }
.tp-message > svg { color: var(--ws-on-variant); }
.tp-message .wc-btn { margin-top: 8px; }

.tp-hero { display: flex; flex-direction: column; gap: 8px; }
.tp .tp-hero h4 { font-size: 20px; }
.tp-hero .wc-btn { margin-top: 8px; }
.tp-meter { height: 8px; border-radius: 4px; background: var(--ws-surface-high); overflow: hidden; }
.tp-meter i { display: block; height: 100%; border-radius: 4px; background: var(--ws-primary); }
.tp-nav-layout { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.tp-main { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.tp-nav { flex: none; display: flex; padding: 4px 8px calc(4px + var(--ws-safe-bottom)); background: var(--ws-surface-low); }
.wc .tp-nav button { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 56px; border-radius: var(--ws-radius-lg); font-size: 12px; color: var(--ws-on-variant); }
.wc .tp-nav button:hover { background: var(--ws-hover); }
.wc .tp-nav button[aria-current] { color: var(--ws-primary); font-weight: 700; }

.wc .tp-search { flex: 1; min-width: 0; min-height: 48px; padding: 0 16px; gap: 8px; border-radius: var(--ws-radius-full); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline); }
.wc .tp-body > .tp-search { flex: none; }
.wc .tp-search:focus-within { box-shadow: inset 0 0 0 2px var(--ws-primary); }
.wc .tp-search input { flex: 1; min-width: 0; min-height: 48px; border: 0; outline: 0; background: none; color: var(--ws-on); font: inherit; }
.tp-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.wc .tp-chips button { display: inline-flex; align-items: center; gap: 6px; min-height: 48px; padding: 0 16px; border-radius: var(--ws-radius-full); box-shadow: inset 0 0 0 1px var(--ws-outline); font-size: 14px; }
.wc .tp-chips button:hover { background: var(--ws-hover); }
.wc .tp-chips button[aria-pressed='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); box-shadow: none; }

.tp-read article { display: flex; flex-direction: column; gap: 12px; max-width: 640px; line-height: 1.7; }
.tp-toc-side { display: none; }
.tp-read ul { list-style: none; padding: 0; }
.tp-read summary { min-height: 48px; display: flex; align-items: center; gap: 8px; padding: 0 16px; cursor: pointer; font-weight: 500; }
.tp-read summary::before { content: ''; width: 7px; height: 7px; border: solid currentColor; border-width: 0 2px 2px 0; transform: rotate(-45deg); }
.tp-read details[open] > summary::before { transform: rotate(45deg); }
.tp-read details { border-radius: var(--wc-card-r); background: var(--ws-surface); }
.tp-more p { padding: 0 16px 16px; }

.tp-form { max-width: 560px; }
.tp-field { display: flex; flex-direction: column; gap: 6px; }
.wc .tp-field label { min-height: 24px; font-size: 14px; font-weight: 500; }
.wc .tp-field label:has(input) { min-height: 48px; font-size: 15px; font-weight: 400; }
.tp-banner { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: var(--wc-card-r); background: var(--ws-danger-container); color: var(--ws-on-danger-container); }
.tp-banner > svg { color: var(--ws-danger); }
.tp-banner span { flex: 1; }
.tp-toast { align-self: center; padding: 12px 20px; border-radius: var(--ws-radius-sm); background: var(--ws-inverse); color: var(--ws-on-inverse); }

.tp-onboard { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.tp-step { justify-content: center; width: 100%; max-width: 480px; margin: 0 auto; }
.tp-step h3 { font-size: 24px; font-weight: 700; line-height: 1.35; }
.tp-choices { display: grid; gap: 8px; }
.wc .tp-choice { min-height: 64px; padding: 8px 16px; border-radius: var(--wc-card-r); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); cursor: pointer; }
.wc .tp-choice:has(:checked) { background: var(--ws-selected); box-shadow: inset 0 0 0 2px var(--ws-primary); }
.tp-dots { display: flex; justify-content: center; gap: 8px; }
.tp-dots i { width: 8px; height: 8px; border-radius: 4px; background: var(--ws-outline); }
.tp-dots i[data-on='true'] { width: 20px; background: var(--ws-primary); }
.wc .tp-benefits { display: grid; gap: 8px; list-style: none; padding: 0; }
.tp-benefits li { display: flex; align-items: center; gap: 12px; }
.tp-benefits svg { color: var(--ws-primary); }

.tp-stats { display: grid; gap: 16px; }
.wc .tp-numbers { display: flex; gap: 32px; margin-top: 12px; }
.tp-numbers dt { font-size: 13px; color: var(--ws-on-variant); }
.tp-numbers dd { margin: 0; font-size: 28px; font-weight: 700; font-variant-numeric: tabular-nums; }
.tp-chart figcaption { font-size: 14px; color: var(--ws-on-variant); }
.wc .tp-chart ol { display: flex; align-items: flex-end; gap: 12px; height: 160px; padding: 0; list-style: none; font-size: 13px; }
.tp-chart li { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
.tp-chart i { width: 100%; max-width: 40px; border-radius: 6px 6px 0 0; background: var(--ws-primary); }

/* 나쁜 예에만 쓰는 모양 */
.tp-bad-grid { display: grid; grid-template-columns: 1fr 1fr; align-content: start; }
.tp-bad-grid .wc-card { display: grid; gap: 24px; min-height: 160px; align-content: space-between; }
.tp-bad-selects { display: grid; gap: 8px; }
.tp-bad-tabs { display: flex; border-bottom: 1px solid var(--ws-outline-variant); }
.wc .tp-bad-tabs button { flex: 1; min-height: 48px; }
.wc .tp-bad-tabs button[aria-pressed='true'] { box-shadow: inset 0 -3px 0 var(--ws-primary); }
.tp-bad-timer { font-size: 28px; font-weight: 700; color: var(--ws-danger); text-align: center; }
.tp-bad-small { font-size: 11px; text-align: center; color: var(--ws-on-variant); }

@container ws (min-width: 600px) {
  .tp-body { padding-inline: 24px; }
  .tp-nav-layout { flex-direction: row-reverse; }
  .tp-nav { flex-direction: column; gap: 8px; width: 88px; padding: 12px 8px; }
  .wc .tp-nav button { flex: none; }
  .tp-main .tp-body { width: 100%; max-width: 720px; }
  .tp-read { display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: 24px; }
  .tp-toc-side { display: block; }
  .tp-toc-inline { display: none; }
  .tp-body > .tp-choices { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
  .tp-step > .tp-choices { grid-template-columns: 1fr; }
  .tp-body > .wc-btn.is-text { align-self: flex-start; }
  .tp-body > .wc-btn.is-wide, .tp-form > .wc-btn.is-wide { align-self: flex-start; width: auto; min-width: 200px; }
  .tp-stats { grid-template-columns: 1fr 1fr; align-items: start; }
}
@media (prefers-reduced-motion: reduce) { .tp-skeleton i { animation: none; } }
`,"./common/work.css":`/* WSDS 1.3.0 업무·상거래 10종. 색은 --ws-* 의미 색만 쓴다. */
.wc.wk h3 { font-size: 18px; font-weight: 700; }
.wc.wk { container-type: inline-size; }
.wc.wk ul, .wc.wk ol { list-style: none; padding: 0; }
.wc.wk .wc-icon-btn { width: 48px; height: 48px; }
.wc.wk .wc-btn { min-height: max(var(--wc-h), 32px); }
.wm .wc.wk .wc-btn { min-height: 48px; }

.wk-tabs { display: none; }
.wk-board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; align-items: start; }
.wk-board section { display: grid; gap: 8px; padding: 12px; border: 2px solid transparent; border-radius: var(--ws-radius-md); background: var(--ws-surface-high); }
.wk-board section[data-over] { border-color: var(--ws-primary); }
.wc.wk .wk-board h3 { display: flex; justify-content: space-between; font-size: 15px; }
.wk-board h3 span { color: var(--ws-on-variant); font-weight: 500; }
.wk-board ul { display: grid; gap: 8px; }
.wk-board li { display: grid; gap: 4px; padding: 12px; border-radius: var(--ws-radius-sm); background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); cursor: grab; }
.wk-board li.wk-none { background: none; box-shadow: none; color: var(--ws-on-variant); cursor: default; }
.wk-board .ws-select { width: 100%; margin-top: 4px; }
.wk-warn { display: flex; align-items: center; gap: 4px; color: var(--ws-warning); font-size: 14px; font-weight: 600; }
@container (max-width: 520px) {
  .wk-tabs { display: flex; gap: 4px; }
  .wc .wk-tabs .wc-btn { flex: 1; min-width: 0; padding: 0 8px; }
  .wk-board { grid-template-columns: 1fr; }
  .wk-board section:not([data-tab]) { display: none; }
}

.wk-line { margin-top: 8px !important; }
.wk-line li { position: relative; display: grid; grid-template-columns: 32px 1fr auto; gap: 12px; padding-bottom: 20px; }
.wk-line li:not(:last-child)::before { content: ''; position: absolute; top: 32px; bottom: 0; left: 15px; width: 2px; background: var(--ws-outline-variant); }
.wk-line i { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.wk-line li[data-hot] i { background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.wk-line em { margin-left: 8px; padding: 1px 8px; border-radius: var(--ws-radius-full); background: var(--ws-warning-container); color: var(--ws-on-warning-container); font-size: 13px; font-style: normal; font-weight: 600; }
.wk-line time { color: var(--ws-on-variant); font-size: 14px; font-variant-numeric: tabular-nums; }

.wk-gantt { display: grid; }
.wk-axis, .wc .wk-gantt button { display: grid; grid-template-columns: 72px 1fr; align-items: center; gap: 8px; }
.wk-axis { color: var(--ws-on-variant); font-size: 13px; }
.wk-axis div { position: relative; height: 24px; }
.wk-axis small { position: absolute; font-size: 12px; }
.wc .wk-gantt button { min-height: 48px; padding: 0 4px; border-radius: var(--ws-radius-sm); text-align: left; font-size: 14px; }
.wc .wk-gantt button[aria-selected='true'] { background: var(--ws-selected); font-weight: 700; }
.wk-lane { position: relative; height: 100%; }
.wk-now { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--ws-danger); z-index: 1; }
.wk-span { position: absolute; top: 12px; bottom: 12px; overflow: hidden; border: 2px solid var(--ws-primary); border-radius: var(--ws-radius-xs); background: var(--ws-surface); }
.wk-span > i { display: block; height: 100%; background: var(--ws-primary); }
.wk-span[data-late] { border-style: dashed; border-color: var(--ws-danger); }
.wk-key { display: flex; align-items: center; gap: 8px; margin-top: 8px !important; font-size: 13px; color: var(--ws-on-variant); }
.wk-key i { width: 2px; height: 16px; background: var(--ws-danger); }
.wk-late { color: var(--ws-danger); }

.wk-notes article { display: grid; justify-items: start; gap: 4px; }
.wk-replies { display: grid; gap: 12px; margin: 8px 0 0 16px; padding-left: 16px; border-left: 2px solid var(--ws-outline-variant); }
.wc.wk article .wc-btn { padding: 0 8px; margin-left: -8px; }
.wk-notes form { display: grid; gap: 4px; margin-top: auto; }
.wk-send { display: flex; gap: 8px; }
.wk-send input, .wk-input { flex: 1; min-width: 0; min-height: 48px; padding: 0 14px; border: 1px solid var(--ws-outline); border-radius: var(--wc-field-r); background: var(--ws-surface); color: inherit; font: inherit; }

.wk-cart { display: grid; gap: 12px; }
.wk-cart li { display: grid; grid-template-columns: 56px minmax(0, 1fr) 48px; gap: 4px 12px; align-items: start; }
.wk-pic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: var(--ws-radius-sm); background: var(--ws-surface-high); color: var(--ws-on-variant); }
.wk-note { color: var(--ws-warning); font-size: 14px; }
.wk-qty { grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; min-height: 48px; }
.wk-qty > span { display: inline-flex; align-items: center; }
.wk-qty span b { min-width: 32px; text-align: center; font-weight: 600; font-variant-numeric: tabular-nums; }
.wc .wk-qty button:disabled { opacity: 0.38; }
.wk-total { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.wk-total strong { font-size: 22px; font-variant-numeric: tabular-nums; }

.wk-receipt { display: grid; gap: 4px; }
.wk-order { display: flex; align-items: center; flex-wrap: wrap; font-size: 14px; font-variant-numeric: tabular-nums; }
.wk-receipt table { width: 100%; margin: 8px 0; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.wk-receipt th { padding: 8px 0; text-align: left; font-weight: 400; }
.wk-receipt td { text-align: right; white-space: nowrap; }
.wk-receipt tbody tr:first-child > * { border-top: 1px dashed var(--ws-outline); }
.wk-receipt .wk-cut > * { color: var(--ws-success); font-weight: 600; }
.wk-receipt tfoot > tr > * { border-top: 2px solid var(--ws-on); font-size: 20px; font-weight: 700; padding: 12px 0; }

.wk-track li { position: relative; display: grid; grid-template-columns: 28px 1fr auto; gap: 12px; min-height: 56px; }
.wk-track li:not(:last-child)::before { content: ''; position: absolute; top: 28px; bottom: 0; left: 12px; width: 4px; background: var(--ws-outline-variant); }
.wk-track li[data-state='끝남']::before { background: var(--ws-primary) !important; }
.wk-track i { display: grid; place-items: center; width: 28px; height: 28px; border: 2px solid var(--ws-outline); border-radius: 50%; background: var(--ws-surface); font-style: normal; font-weight: 700; }
.wk-track li[data-state='끝남'] i { border-color: var(--ws-primary); background: var(--ws-primary); color: var(--ws-on-primary); }
.wk-track li[data-state='지금'] i { border: 8px solid var(--ws-primary); }
.wk-track li[data-state='늦음'] i { border-color: var(--ws-warning); background: var(--ws-warning-container); color: var(--ws-on-warning-container); }
.wk-track small { margin-left: 4px; color: var(--ws-on-variant); font-size: 13px; }
.wk-track li[aria-current] small { color: var(--ws-on); font-weight: 700; }

.wc .wk-coupons { gap: 12px; }
.wc .wk-coupons label { align-items: flex-start; padding: 16px; border: 2px dashed var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); cursor: pointer; }
.wc .wk-coupons label[data-on] { border: 2px solid var(--ws-primary); background: var(--ws-selected); }
.wk-coupons label > span { display: grid; }
.wk-coupons strong { font-size: 22px; color: var(--ws-primary); }
.wk-coupons label[data-off] :is(strong, b) { color: var(--ws-on-variant); }
.wk-coupons small { font-size: 14px; color: var(--ws-on-variant); }
.wk-coupons em { color: var(--ws-warning); font-style: normal; font-weight: 700; }
.wk-coupons .wk-why { color: var(--ws-on); font-weight: 600; }

.wk-sign { width: 100%; height: 160px; border: 2px solid var(--ws-outline); border-radius: var(--ws-radius-md); background: var(--ws-surface); touch-action: none; cursor: crosshair; }
.wk-sign[data-bad] { border-color: var(--ws-danger); }
.wk-sign line { stroke: var(--ws-outline-variant); stroke-width: 1; }
.wk-sign path { fill: none; stroke: var(--ws-on); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.wk-input { flex: none; }

.wk-compare { width: 100%; border-collapse: collapse; }
.wk-compare :is(th, td) { padding: 12px 8px; border-top: 1px solid var(--ws-hairline); text-align: center; font-weight: 400; font-size: 14px; }
.wk-compare thead th { border-top: 0; background: var(--ws-surface-high); font-weight: 700; }
.wk-compare thead th[data-on] { box-shadow: inset 0 -3px 0 var(--ws-primary); }
.wk-compare th:first-child { padding-left: 16px; text-align: left; }
.wk-compare tr[data-diff] > * { background: var(--ws-selected); }
.wk-compare tbody th small { margin-left: 6px; font-weight: 700; color: var(--ws-primary); }
.wk-compare td[data-no] { color: var(--ws-on-variant); }
.wc.wk .wk-compare .wc-btn { min-width: 0; padding: 0 12px; }
:is(.wn, .wx) .wc.wk .wc-btn.is-text[aria-pressed='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
`,"./macos/Alert.tsx":`import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Alert(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wx-alert-sample"
      trigger="단어장 닫기"
      title="변경 사항을 저장할까요?"
      actions={['저장 안 함', '저장']}
      {...props}
    />
  );
}
export { Alert as Demo };
`,"./macos/ApprovalLine.tsx":`import { ApprovalLine } from '../common/Biz';

/** WSDS 1.5.0 Approval line 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ApprovalLine thumb={thumb} />;
}
`,"./macos/AudioPlayer.tsx":`import { AudioPlayer } from '../common/Plus';

/** WSDS 1.2.0 Audio player 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AudioPlayer thumb={thumb} />;
}
`,"./macos/AuditLog.tsx":`import { AuditLog } from '../common/Biz';

/** WSDS 1.5.0 Audit log 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AuditLog thumb={thumb} />;
}
`,"./macos/Avatar.tsx":`import { AvatarDemo } from '../common/Display';

/** WSDS Avatar 명세의 macos 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <AvatarDemo />;
}
`,"./macos/AvatarGroup.tsx":`import { AvatarGroup } from '../common/Plus';

/** WSDS 1.2.0 Avatar group 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AvatarGroup thumb={thumb} />;
}
`,"./macos/Banner.tsx":`import { Banner } from '../common/Feedback';

/** WSDS Banner 명세의 macos 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Banner />;
}
`,"./macos/BlockEditor.tsx":`import { BlockEditor } from '../common/Comms';

/** WSDS 1.4.0 Block editor 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BlockEditor thumb={thumb} />;
}
`,"./macos/BoardList.tsx":`import { BoardList } from '../common/Comms';

/** WSDS 1.4.0 Board list 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardList thumb={thumb} />;
}
`,"./macos/BoardPost.tsx":`import { BoardPost } from '../common/Comms';

/** WSDS 1.4.0 Board post 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardPost thumb={thumb} />;
}
`,"./macos/Calendar.tsx":`import { Calendar } from '../common/Plus';

/** WSDS 1.2.0 Calendar 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Calendar thumb={thumb} />;
}
`,"./macos/CartItem.tsx":`import { CartItem } from '../common/Work';

/** WSDS 1.3.0 Cart item 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CartItem thumb={thumb} />;
}
`,"./macos/ChannelMessage.tsx":`import { ChannelMessage } from '../common/Comms';

/** WSDS 1.4.0 Channel message 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChannelMessage thumb={thumb} />;
}
`,"./macos/ChatBubble.tsx":`import { ChatBubble } from '../common/Plus';

/** WSDS 1.2.0 Chat bubble 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChatBubble thumb={thumb} />;
}
`,"./macos/CheckRadio.tsx":`import { CheckRadio } from '../common/Selection';

/** WSDS Checkbox · Radio 명세의 macos 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <CheckRadio />;
}
`,"./macos/CodeBlock.tsx":`import { CodeBlock } from '../common/Life';

/** WSDS 1.4.0 Code block 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CodeBlock thumb={thumb} />;
}
`,"./macos/Combobox.tsx":`import { Combobox } from '../common/More';

/** WSDS Combobox 명세의 macos 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Combobox />;
}
`,"./macos/CommandPalette.tsx":`import { CommandPalette } from '../common/Biz';

/** WSDS 1.5.0 Command palette 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommandPalette thumb={thumb} />;
}
`,"./macos/CommentThread.tsx":`import { CommentThread } from '../common/Work';

/** WSDS 1.3.0 Comment thread 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommentThread thumb={thumb} />;
}
`,"./macos/ComparisonTable.tsx":`import { ComparisonTable } from '../common/Work';

/** WSDS 1.3.0 Comparison table 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ComparisonTable thumb={thumb} />;
}
`,"./macos/ContextMenu.tsx":`import { ContextMenu } from '../common/Extras';

/** WSDS 0.1.9 명세의 macos 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ContextMenu />;
}
`,"./macos/Coupon.tsx":`import { Coupon } from '../common/Work';

/** WSDS 1.3.0 Coupon 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Coupon thumb={thumb} />;
}
`,"./macos/DashboardGrid.tsx":`import { DashboardGrid } from '../common/Dash';

/** WSDS 1.4.0 Dashboard grid 명세의 macos 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashboardGrid thumb={thumb} />;
}
`,"./macos/DatePicker.tsx":`import { DatePicker } from '../common/Display';

/** WSDS Date Picker 명세의 macos 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <DatePicker thumb={thumb} />;
}
`,"./macos/DirectNote.tsx":`import { DirectNote } from '../common/Comms';

/** WSDS 1.4.0 Direct note 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DirectNote thumb={thumb} />;
}
`,"./macos/Disclosure.tsx":`import { Accordion } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Accordion multiple />;
}
`,"./macos/EditableGrid.tsx":`import { EditableGrid } from '../common/BizData';

/** WSDS 1.5.0 Editable grid 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditableGrid thumb={thumb} />;
}
`,"./macos/EmptyState.tsx":`import { EmptyState } from '../common/Display';

/** WSDS Empty State 명세의 macos 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <EmptyState />;
}
`,"./macos/FileBrowser.tsx":`import { FileBrowser } from '../common/Biz';

/** WSDS 1.5.0 File browser 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FileBrowser thumb={thumb} />;
}
`,"./macos/FileUpload.tsx":`import { FileUpload } from '../common/Extras';

/** WSDS 0.1.9 명세의 macos 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FileUpload />;
}
`,"./macos/FilterBar.tsx":`import { FilterBar } from '../common/Dash';

/** WSDS 1.4.0 Dashboard filter bar 명세의 macos 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FilterBar thumb={thumb} />;
}
`,"./macos/FilterChips.tsx":`import { FilterChips } from '../common/More';

/** WSDS Filter chips 명세의 macos 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FilterChips />;
}
`,"./macos/FlashCard.tsx":`import { FlashCard } from '../common/Plus';

/** WSDS 1.2.0 Flash card 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlashCard thumb={thumb} />;
}
`,"./macos/FunnelChart.tsx":`import { FunnelChart } from '../common/Dash';

/** WSDS 1.4.0 Funnel chart 명세의 macos 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FunnelChart thumb={thumb} />;
}
`,"./macos/GanttChart.tsx":`import { GanttChart } from '../common/Work';

/** WSDS 1.3.0 Gantt chart 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GanttChart thumb={thumb} />;
}
`,"./macos/Heatmap.tsx":`import { Heatmap } from '../common/Plus';

/** WSDS 1.2.0 Activity heatmap 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Heatmap thumb={thumb} />;
}
`,"./macos/HigChart.tsx":`import { Chart } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Chart thumb={thumb} />;
}
`,"./macos/HigCollection.tsx":`import { Collection } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Collection thumb={thumb} desktop />;
}
`,"./macos/HigColorPicker.tsx":`import { ColorPicker } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColorPicker thumb={thumb} />;
}
`,"./macos/HigEditMenu.tsx":`import { EditMenu } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditMenu thumb={thumb} vertical={true} />;
}
`,"./macos/HigGauge.tsx":`import { Gauge } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Gauge thumb={thumb} />;
}
`,"./macos/HigNotification.tsx":`import { Notification } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Notification thumb={thumb} desktop={true} />;
}
`,"./macos/HigPanel.tsx":`import { Panel } from '../common/Hig';

/** WSDS 0.3.3 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Panel thumb={thumb} />;
}
`,"./macos/HigSplitView.tsx":`import { SplitView } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplitView thumb={thumb} platform="macos" />;
}
`,"./macos/HigWidget.tsx":`import { Widget } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Widget thumb={thumb} />;
}
`,"./macos/IconSet.tsx":`import { IconSet } from '../common/Foundations';

/** WSDS 0.2.0 아이콘 가이드의 macos 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IconSet thumb={thumb} />;
}
`,"./macos/ImportMapper.tsx":`import { ImportMapper } from '../common/BizData';

/** WSDS 1.5.0 Import mapper 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImportMapper thumb={thumb} />;
}
`,"./macos/Inspector.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Inspector({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [open, show] = useState(true);
  const [value, set] = useState('산 산');
  return (
    <div className="ws-pattern wx-inspector-sample" onChange={onChange}>
      <header>
        기초 한자
        <button aria-expanded={open} onClick={() => show(!open)}>
          검사기
        </button>
      </header>
      <div className={open ? 'split' : ''}>
        <article>
          <span className="big">山</span>
          {value}
        </article>
        {open && (
          <div className="rail">
            <label>
              훈음
              <input value={value} onChange={(e) => set(e.target.value)} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
export { Inspector as Demo };
`,"./macos/InvoiceForm.tsx":`import { InvoiceForm } from '../common/BizData';

/** WSDS 1.5.0 Invoice form 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvoiceForm thumb={thumb} />;
}
`,"./macos/JournalEntry.tsx":`import { JournalEntry } from '../common/BizData';

/** WSDS 1.5.0 Journal entry 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JournalEntry thumb={thumb} />;
}
`,"./macos/KanbanBoard.tsx":`import { KanbanBoard } from '../common/Work';

/** WSDS 1.3.0 Kanban board 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KanbanBoard thumb={thumb} />;
}
`,"./macos/ListItem.tsx":`import { ListItem } from '../common/Display';

/** WSDS List Item 명세의 macos 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ListItem />;
}
`,"./macos/MailComposer.tsx":`import { MailComposer } from '../common/Comms';

/** WSDS 1.4.0 Mail composer 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailComposer thumb={thumb} />;
}
`,"./macos/MailList.tsx":`import { MailList } from '../common/Comms';

/** WSDS 1.4.0 Mail list 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailList thumb={thumb} />;
}
`,"./macos/MailView.tsx":`import { MailView } from '../common/Comms';

/** WSDS 1.4.0 Mail view 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailView thumb={thumb} />;
}
`,"./macos/MapView.tsx":`import { MapView } from '../common/Life';

/** WSDS 1.4.0 Map view 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MapView thumb={thumb} />;
}
`,"./macos/Menu.tsx":`import { Menu } from '../common/Navigation';

/** WSDS Menu 명세의 macos 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Menu thumb={thumb} />;
}
`,"./macos/MenuBar.tsx":`import { MenuBar } from '../common/Hig';

/** WSDS 0.3.2 Menu bar 명세의 macOS 예제(앱·파일·편집·보기·윈도우·도움말). 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MenuBar thumb={thumb} mac />;
}
`,"./macos/MessageComposer.tsx":`import { MessageComposer } from '../common/Comms';

/** WSDS 1.4.0 Message composer 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MessageComposer thumb={thumb} />;
}
`,"./macos/OrderTracker.tsx":`import { OrderTracker } from '../common/Work';

/** WSDS 1.3.0 Order tracker 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderTracker thumb={thumb} />;
}
`,"./macos/OrgChart.tsx":`import { OrgChart } from '../common/Biz';

/** WSDS 1.5.0 Organization chart 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrgChart thumb={thumb} />;
}
`,"./macos/OtpInput.tsx":`import { OtpInput } from '../common/Extras';

/** WSDS 0.1.9 명세의 macos 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <OtpInput />;
}
`,"./macos/OutlineView.tsx":`import { TreeView } from '../common/Extras';

/** WSDS 0.1.9 명세의 macos 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <TreeView />;
}
`,"./macos/PasswordField.tsx":`import { PasswordField } from '../common/Plus';

/** WSDS 1.2.0 Password field 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PasswordField thumb={thumb} />;
}
`,"./macos/PathControl.tsx":`import { Breadcrumb } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Breadcrumb path />;
}
`,"./macos/PermissionMatrix.tsx":`import { PermissionMatrix } from '../common/Biz';

/** WSDS 1.5.0 Permission matrix 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PermissionMatrix thumb={thumb} />;
}
`,"./macos/PivotTable.tsx":`import { PivotTable } from '../common/BizData';

/** WSDS 1.5.0 Pivot table 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PivotTable thumb={thumb} />;
}
`,"./macos/PlanPicker.tsx":`import { PlanPicker } from '../common/Plus';

/** WSDS 1.2.0 Plan picker 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlanPicker thumb={thumb} />;
}
`,"./macos/Poll.tsx":`import { Poll } from '../common/Life';

/** WSDS 1.4.0 Poll 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Poll thumb={thumb} />;
}
`,"./macos/Popover.tsx":`import { Popover } from '../common/Hig';

/** WSDS 0.3.2 Popover 명세의 macOS 예제(NSPopover). 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Popover thumb={thumb} />;
}
`,"./macos/PopupButton.tsx":`import { useState } from 'react';
import '../patterns.css';
export function PopupButton({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [order, set] = useState('가나다순');
  return (
    <div className="ws-pattern wx-popup-button-sample" onChange={onChange}>
      <label>
        정렬
        <select className="ws-select" onChange={(e) => set(e.target.value)}>
          <option>가나다순</option>
          <option>역순</option>
        </select>
      </label>
      {['나무', '물', '불']
        .sort((a, b) => a.localeCompare(b, 'ko') * (order === '역순' ? -1 : 1))
        .map((x) => (
          <article key={x}>{x}</article>
        ))}
    </div>
  );
}
export { PopupButton as Demo };
`,"./macos/Preferences.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Preferences({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [size, set] = useState(32);
  const [bold, toggle] = useState(false);
  return (
    <div className="ws-pattern wx-preferences-sample" onChange={onChange}>
      <article>
        <h3>일반</h3>
        <label>
          글자 크기
          <input type="range" min={18} max={56} value={size} onChange={(e) => set(+e.target.value)} />
          {size}pt
        </label>
        <label>
          <input type="checkbox" checked={bold} onChange={() => toggle(!bold)} />
          굵게
        </label>
      </article>
      <div className="big" style={{ fontSize: size + 'pt', fontWeight: bold ? 700 : 400 }}>
        水
      </div>
    </div>
  );
}
export { Preferences as Demo };
`,"./macos/Progress.tsx":`import { ProgressSet } from '../common/Feedback';

/** WSDS Progress · Skeleton 명세의 macos 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <ProgressSet thumb={thumb} />;
}
`,"./macos/QrScanner.tsx":`import { QrScanner } from '../common/Life';

/** WSDS 1.4.0 QR scanner 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QrScanner thumb={thumb} />;
}
`,"./macos/QueryBuilder.tsx":`import { QueryBuilder } from '../common/BizData';

/** WSDS 1.5.0 Query builder 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QueryBuilder thumb={thumb} />;
}
`,"./macos/RangeSlider.tsx":`import { RangeSlider } from '../common/Plus';

/** WSDS 1.2.0 Range slider 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RangeSlider thumb={thumb} />;
}
`,"./macos/Rating.tsx":`import { Rating } from '../common/Extras';

/** WSDS 0.1.9 명세의 macos 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Rating />;
}
`,"./macos/ReactionBar.tsx":`import { ReactionBar } from '../common/Plus';

/** WSDS 1.2.0 Reaction bar 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReactionBar thumb={thumb} />;
}
`,"./macos/Receipt.tsx":`import { Receipt } from '../common/Work';

/** WSDS 1.3.0 Receipt 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Receipt thumb={thumb} />;
}
`,"./macos/ReorderList.tsx":`import { ReorderList } from '../common/Plus';

/** WSDS 1.2.0 Reorder list 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReorderList thumb={thumb} />;
}
`,"./macos/RichTextEditor.tsx":`import { RichTextEditor } from '../common/Life';

/** WSDS 1.4.0 Rich text editor 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RichTextEditor thumb={thumb} />;
}
`,"./macos/RoomBooking.tsx":`import { RoomBooking } from '../common/BizData';

/** WSDS 1.5.0 Resource booking 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomBooking thumb={thumb} />;
}
`,"./macos/SearchField.tsx":`import { SearchField } from '../common/Navigation';

/** WSDS Search Field 명세의 macos 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <SearchField thumb={thumb} />;
}
`,"./macos/SeatPicker.tsx":`import { SeatPicker } from '../common/Life';

/** WSDS 1.4.0 Seat picker 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatPicker thumb={thumb} />;
}
`,"./macos/SegmentedControl.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '한자', content: '海' },
  { label: '훈음', content: '바다 해' },
  { label: '예문', content: '海外 · 해외' },
];
export function SegmentedControl({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wx-segmented-control-sample" options={options} onChange={onChange} />;
}
export { SegmentedControl as Demo };
`,"./macos/SettingsTemplate.tsx":`import { SettingsTemplate } from '../common/Settings';

/** WSDS 0.1.8 설정 템플릿의 macos 예제. 동작은 common/Settings.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SettingsTemplate thumb={thumb} />;
}
`,"./macos/Sheet.css":`.wx-sheet-layer {
  position: fixed;
  inset: 0;
  z-index: var(--ws-z-overlay);
  display: grid;
  place-items: center;
  padding: 20px;
  background: color-mix(in srgb, #000 22%, transparent);
  animation: wx-sheet-fade var(--ws-dur-1) var(--ws-ease) both;
}
@keyframes wx-sheet-fade {
  from { opacity: 0; }
}
.wx-sheet {
  width: min(420px, 100%);
  padding: 20px;
  border-radius: 12px;
  background: var(--ws-surface);
  box-shadow: 0 0 0 0.5px var(--wx-stroke), 0 24px 60px color-mix(in srgb, #000 32%, transparent);
  animation: wx-sheet-in var(--ws-dur-2) var(--ws-ease) both;
}
@keyframes wx-sheet-in {
  from { opacity: 0; transform: translateY(-12px) scale(0.98); }
}
.wx-sheet-message {
  margin-top: 6px;
  color: var(--ws-on-variant);
}
.wx-sheet-content {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}
/* 라벨은 오른쪽 정렬로 한 줄에 맞춘다(macOS 양식 배치). */
.wx-sheet-row {
  display: grid;
  grid-template-columns: 56px 1fr;
  align-items: center;
  gap: 10px;
}
.wx-sheet-row > span {
  text-align: right;
  color: var(--ws-on-variant);
}
.wx-sheet-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}
.wx-sheet-demo {
  height: 100%;
  padding: 18px 20px;
}
.wx-sheet-demo-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}
`,"./macos/Sheet.tsx":`import { useId, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { useOverlay } from '../a11y';
import { Icon } from '../Icon';
import './Sheet.css';

export type SheetProps = {
  open: boolean;
  title: string;
  /** 제목 아래 한두 줄 설명. */
  message?: string;
  children?: ReactNode;
  /** 주 동작. 가장 오른쪽에 놓이고 Return 으로 실행된다. */
  confirmLabel: string;
  onConfirm: () => void;
  /** 취소. 주 동작 왼쪽에 놓이고 Esc · ⌘. 으로 실행된다. */
  cancelLabel?: string;
  onCancel: () => void;
};

/** 창에 붙어 뜨는 모달 시트. 그 창의 작업만 막고, macOS 순서대로 주 동작이 오른쪽이다. */
export function Sheet({ open, title, message, children, confirmLabel, onConfirm, cancelLabel = '취소', onCancel }: SheetProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onCancel);
  const titleId = useId();
  if (!open) return null;
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === '.' && event.metaKey) { event.preventDefault(); onCancel(); return; }
    if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement) && !(event.target instanceof HTMLTextAreaElement)) { event.preventDefault(); onConfirm(); return; }
    onKeyDown(event);
  };
  return (
    <div className="wx-sheet-layer">
      <div ref={ref} className="wx-sheet" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={handleKeyDown}>
        <h2 id={titleId} className="wx-headline">{title}</h2>
        {message && <p className="wx-sheet-message">{message}</p>}
        {children && <div className="wx-sheet-content">{children}</div>}
        <div className="wx-sheet-actions">
          <button className="wx-btn is-large" onClick={onCancel}>{cancelLabel}</button>
          <button className="wx-btn is-large is-default" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

export function Demo({ thumb = false }: { thumb?: boolean }) {
  const [open, setOpen] = useState(thumb);
  const [name, setName] = useState('N5 필수 한자');
  const [status, setStatus] = useState('한자 80자 · 어제 수정');
  return (
    <div className="wx-sheet-demo">
      <div className="wx-sheet-demo-bar">
        <span className="wx-headline">N5 필수 한자</span>
        <button className="wx-btn" onClick={() => setOpen(true)}><Icon name="ios_share" size={16} />내보내기…</button>
      </div>
      <p className="wx-footnote" role="status">{status}</p>
      <Sheet
        open={open}
        title="단어장 내보내기"
        message="고른 형식으로 파일을 만들어 다운로드 폴더에 저장합니다."
        confirmLabel="내보내기"
        onConfirm={() => { setStatus(\`「\${name}」을(를) 내보냈습니다.\`); setOpen(false); }}
        onCancel={() => setOpen(false)}
      >
        <label className="wx-sheet-row"><span>이름</span><input className="wx-input" value={name} onChange={event => setName(event.target.value)} /></label>
        <label className="wx-sheet-row"><span>형식</span>
          <select className="ws-select" defaultValue="csv"><option value="csv">CSV (쉼표로 구분)</option><option value="json">JSON</option><option value="pdf">PDF 인쇄용</option></select>
        </label>
      </Sheet>
    </div>
  );
}
`,"./macos/Sidebar.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '전체', content: '山　水　火　木' },
  { label: '즐겨찾기', content: '★ 山' },
  { label: '휴지통', content: '비어 있음' },
];
export function Sidebar({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wx-sidebar-sample" options={options} onChange={onChange} vertical />;
}
export { Sidebar as Demo };
`,"./macos/SignaturePad.tsx":`import { SignaturePad } from '../common/Work';

/** WSDS 1.3.0 Signature pad 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignaturePad thumb={thumb} />;
}
`,"./macos/Skeleton.tsx":`import { SkeletonList } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <SkeletonList />;
}
`,"./macos/Slider.tsx":`import { Slider } from '../common/Selection';

/** WSDS Slider 명세의 macos 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Slider />;
}
`,"./macos/Snackbar.tsx":`import { Snackbar } from '../common/More';

/** WSDS Snackbar 명세의 macos 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Snackbar thumb={thumb} />;
}
`,"./macos/SpeedDial.tsx":`import { SpeedDial } from '../common/Plus';

/** WSDS 1.2.0 Speed dial 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpeedDial thumb={thumb} />;
}
`,"./macos/StatTile.tsx":`import { StatTile } from '../common/Plus';

/** WSDS 1.2.0 Stat tile 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatTile thumb={thumb} />;
}
`,"./macos/StatusBoard.tsx":`import { StatusBoard } from '../common/Dash';

/** WSDS 1.4.0 Status board 명세의 macos 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatusBoard thumb={thumb} />;
}
`,"./macos/Stepper.tsx":`import { NumberField } from '../common/Extras';

/** WSDS 0.1.9 명세의 macos 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <NumberField />;
}
`,"./macos/StoryViewer.tsx":`import { StoryViewer } from '../common/Life';

/** WSDS 1.4.0 Story viewer 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StoryViewer thumb={thumb} />;
}
`,"./macos/Switch.tsx":`import { Switch } from '../common/Selection';

/** WSDS Switch 명세의 macos 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Switch />;
}
`,"./macos/TabView.tsx":`import { Tabs } from '../common/Navigation';

/** WSDS Tabs 명세의 macos 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Tabs />;
}
`,"./macos/TableOfContents.tsx":`import { TableOfContents } from '../common/Toc';

/** WSDS 0.3.4 Table of contents의 macos 예제. 모든 플랫폼이 common/Toc.tsx 하나를 쓴다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableOfContents wide={true} thumb={thumb} />;
}
`,"./macos/TextField.tsx":`import { FormFields } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FormFields />;
}
`,"./macos/ThreadPanel.tsx":`import { ThreadPanel } from '../common/Comms';

/** WSDS 1.4.0 Thread panel 명세의 macos 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ThreadPanel thumb={thumb} />;
}
`,"./macos/TimePicker.tsx":`import { TimePicker } from '../common/Life';

/** WSDS 1.4.0 Time picker 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimePicker thumb={thumb} />;
}
`,"./macos/Timeline.tsx":`import { Timeline } from '../common/Work';

/** WSDS 1.3.0 Timeline 명세의 macos 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timeline thumb={thumb} />;
}
`,"./macos/Timer.tsx":`import { Timer } from '../common/Plus';

/** WSDS 1.2.0 Timer 명세의 macos 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timer thumb={thumb} />;
}
`,"./macos/Timesheet.tsx":`import { Timesheet } from '../common/BizData';

/** WSDS 1.5.0 Timesheet 명세의 macos 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timesheet thumb={thumb} />;
}
`,"./macos/Toast.tsx":`import { Toast } from '../common/Feedback';

/** WSDS Toast 명세의 macos 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Toast thumb={thumb} />;
}
`,"./macos/TokenField.tsx":`import { TagInput } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <TagInput />;
}
`,"./macos/TokenKit.tsx":`import { TokenKit } from '../common/Foundations';

/** WSDS 0.2.0 토큰 킷의 macos 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenKit thumb={thumb} />;
}
`,"./macos/Toolbar.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function Toolbar() {
  const [n, set] = useState(2);
  return (
    <div className="ws-pattern wx-toolbar-sample">
      <header>
        <strong>기초 한자</strong>
        <nav>
          <button aria-label="추가" onClick={() => set(n + 1)}>
            <Icon name="add" size={20} />
          </button>
          <button aria-label="제거" disabled={!n} onClick={() => set(n - 1)}>
            <Icon name="remove" size={20} />
          </button>
        </nav>
      </header>
      <output>항목 {n}개</output>
      {Array.from({ length: n }, (_, i) => (
        <article key={i}>항목 {i + 1}</article>
      ))}
    </div>
  );
}
export { Toolbar as Demo };
`,"./macos/ToolbarBadge.tsx":`import { BadgeIcons } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <BadgeIcons />;
}
`,"./macos/VersionCompare.tsx":`import { VersionCompare } from '../common/Biz';

/** WSDS 1.5.0 Version compare 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VersionCompare thumb={thumb} />;
}
`,"./macos/VideoPlayer.tsx":`import { VideoPlayer } from '../common/Life';

/** WSDS 1.4.0 Video player 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VideoPlayer thumb={thumb} />;
}
`,"./macos/WeeklySchedule.tsx":`import { WeeklySchedule } from '../common/Life';

/** WSDS 1.4.0 Weekly schedule 명세의 macos 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklySchedule thumb={thumb} />;
}
`,"./macos/Wizard.tsx":`import { Wizard } from '../common/Navigation';

/** WSDS Stepper · Wizard 명세의 macos 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Wizard thumb={thumb} />;
}
`,"./macos/WorkflowBuilder.tsx":`import { WorkflowBuilder } from '../common/Biz';

/** WSDS 1.5.0 Workflow builder 명세의 macos 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkflowBuilder thumb={thumb} />;
}
`,"./macos/base.css":`/*
 * macOS 바탕. 루트에 class="ws wx".
 * 기준: 본문 13/16, 컨트롤 높이 24(큰 것 30), 모서리 6(창 10), 툴바 52, 사이드바 220.
 * 주 버튼은 오른쪽·취소는 그 왼쪽, 단축키는 ⌘, 설정은 바꾸는 즉시 적용.
 */
.wx {
  --wx-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', 'Noto Sans KR', sans-serif;
  --wx-stroke: color-mix(in srgb, var(--ws-on) 13%, transparent);
  --wx-fill: color-mix(in srgb, var(--ws-on) 6%, transparent);
  --wx-fill-strong: color-mix(in srgb, var(--ws-on) 11%, transparent);
  --wx-sidebar: color-mix(in srgb, var(--ws-surface-high) 70%, var(--ws-bg));
  --wx-ring: 0 0 0 3px color-mix(in srgb, var(--ws-primary) 38%, transparent);
  font-family: var(--wx-font);
  font-size: 13px;
  line-height: 16px;
}

/* 누름 버튼 — 기본 · is-default 주 동작(Return) · is-large 시트·알림용 · is-destructive 위험 */
.wx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 68px;
  height: 24px;
  padding: 0 12px;
  border-radius: 6px;
  background: var(--ws-surface);
  box-shadow: 0 0 0 0.5px var(--wx-stroke), 0 1px 1.5px color-mix(in srgb, #000 14%, transparent);
  font-size: 13px;
  white-space: nowrap;
}
.wx-btn:active { background: var(--ws-surface-high); }
.wx-btn.is-default { background: var(--ws-primary); color: var(--ws-on-primary); box-shadow: 0 1px 1.5px color-mix(in srgb, #000 18%, transparent); }
.wx-btn.is-default:active { background: color-mix(in srgb, var(--ws-primary) 86%, #000); }
.wx-btn.is-destructive { color: var(--ws-danger); }
.wx-btn.is-large { height: 30px; min-width: 84px; border-radius: 7px; }
.wx-btn:disabled { opacity: 0.45; }
.wx-btn:focus-visible,
.wx-input:focus-visible { outline: 0; box-shadow: 0 0 0 0.5px var(--wx-stroke), var(--wx-ring); }

/* 툴바 아이콘 버튼 — 28×28(아이콘 18) */
.wx-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  color: var(--ws-on-variant);
}
.wx-icon-btn:hover { background: var(--wx-fill); }
.wx-icon-btn:active,
.wx-icon-btn[aria-pressed='true'],
.wx-icon-btn[aria-expanded='true'] { background: var(--wx-fill-strong); color: var(--ws-on); }

/* 입력 칸 */
.wx-input {
  width: 100%;
  height: 24px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: var(--ws-surface);
  box-shadow: 0 0 0 0.5px var(--wx-stroke), inset 0 1px 1.5px color-mix(in srgb, #000 8%, transparent);
  font-size: 13px;
}
.wx-input::placeholder { color: var(--ws-on-muted); }

/* 메뉴 — 줄 높이 24, 고른 줄은 주 색 바탕, 오른쪽에 ⌘ 단축키 */
.wx-menu {
  min-width: 200px;
  padding: 5px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--ws-surface) 88%, transparent);
  box-shadow: 0 0 0 0.5px var(--wx-stroke), 0 10px 30px color-mix(in srgb, #000 24%, transparent);
  backdrop-filter: blur(24px) saturate(1.4);
}
.wx-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 24px;
  padding: 0 9px;
  border-radius: 5px;
  font-size: 13px;
  white-space: nowrap;
  cursor: default;
}
.wx-menu-item:hover,
.wx-menu-item:focus-visible,
.wx-menu-item.is-active { background: var(--ws-primary); color: var(--ws-on-primary); outline: 0; }
.wx-menu-item:hover .wx-kbd,
.wx-menu-item:focus-visible .wx-kbd,
.wx-menu-item.is-active .wx-kbd { color: inherit; opacity: 0.85; }
.wx-menu-item:disabled,
.wx-menu-item[aria-disabled='true'] { color: var(--ws-on-muted); opacity: 0.55; background: none; }
.wx-menu-item > .wx-menu-label { flex: 1; }
.wx-menu-sep { height: 1px; margin: 5px 9px; background: var(--wx-stroke); }
.wx-kbd { font-size: 13px; color: var(--ws-on-muted); letter-spacing: 1px; }

/* 사이드바 줄 — 고르면 둥근 채움 */
.wx-source-item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 13px;
  white-space: nowrap;
}
.wx-source-item[aria-current='page'],
.wx-source-item[aria-selected='true'] { background: var(--wx-fill-strong); }
.wx-source-item .ws-icon { color: var(--ws-primary); }

/* 묶음 상자 · 글자 단계 */
.wx-group {
  border-radius: 8px;
  background: var(--wx-fill);
  box-shadow: inset 0 0 0 0.5px var(--wx-stroke);
}
.wx-headline { font-size: 13px; font-weight: 600; }
.wx-title { font-size: 22px; line-height: 26px; font-weight: 700; }
.wx-footnote { font-size: 11px; line-height: 14px; color: var(--ws-on-muted); }
.wx-section-label { font-size: 11px; font-weight: 600; color: var(--ws-on-muted); padding: 0 8px; }
`,"./mobile/AchievementCard.tsx":`import { AchievementCard } from '../common/Learn';

/** WSDS 1.3.0 Achievement card 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AchievementCard thumb={thumb} />;
}
`,"./mobile/ActionSheet.css":`.wm-action-sheet-sample .shade {
  align-items: end;
}
.wm-action-sheet-sample .shade .row {
  display: grid;
  justify-content: stretch;
}
`,"./mobile/ActionSheet.tsx":`import { ActionDialog, type ActionProps } from '../ActionDialog';
import './ActionSheet.css';
export function ActionSheet(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wm-action-sheet-sample"
      trigger="단어장 관리"
      title="단어장 작업을 선택하세요."
      actions={['복제', '보관']}
      {...props}
    />
  );
}
export { ActionSheet as Demo };
`,"./mobile/AppBar.css":`.wm-app-bar-sample {
  justify-content: flex-start !important;
}
.wm-app-bar-sample nav {
  justify-content: space-between;
  min-height: 56px;
}
`,"./mobile/AppBar.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';
import './AppBar.css';
const defaults = [
  { label: '칸지결', content: '오늘의 한자 · 水' },
  { label: '찾기', content: '최근 검색 · 河' },
  { label: '설정', content: '학습 목표 · 10자' },
];
export function AppBar({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wm-app-bar-sample" options={options} onChange={onChange} />;
}
export { AppBar as Demo };
`,"./mobile/ApprovalLine.tsx":`import { ApprovalLine } from '../common/Biz';

/** WSDS 1.5.0 Approval line 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ApprovalLine thumb={thumb} />;
}
`,"./mobile/AttendanceReward.tsx":`import { AttendanceReward } from '../common/Learn';

/** WSDS 1.3.0 Attendance reward 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AttendanceReward thumb={thumb} />;
}
`,"./mobile/AudioPlayer.tsx":`import { AudioPlayer } from '../common/Plus';

/** WSDS 1.2.0 Audio player 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AudioPlayer thumb={thumb} />;
}
`,"./mobile/AuditLog.tsx":`import { AuditLog } from '../common/Biz';

/** WSDS 1.5.0 Audit log 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AuditLog thumb={thumb} />;
}
`,"./mobile/Avatar.tsx":`import { AvatarDemo } from '../common/Display';

/** WSDS Avatar 명세의 mobile 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <AvatarDemo />;
}
`,"./mobile/AvatarGroup.tsx":`import { AvatarGroup } from '../common/Plus';

/** WSDS 1.2.0 Avatar group 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AvatarGroup thumb={thumb} />;
}
`,"./mobile/Badge.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Badge() {
  const [n, set] = useState(3);
  return (
    <div className="ws-pattern wm-badge-sample">
      <button onClick={() => set(n ? n - 1 : 3)}>학습 알림 {n ? <mark>● {n}</mark> : '다시 받기'}</button>
    </div>
  );
}
export { Badge as Demo };
`,"./mobile/Banner.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Banner() {
  const [open, show] = useState(true);
  return (
    <div className="ws-pattern wm-banner-sample">
      {open ? (
        <article role="status" className="row">
          <mark>안내</mark>오프라인 학습을 사용할 수 있어요.<button onClick={() => show(false)}>닫기</button>
        </article>
      ) : (
        <button onClick={() => show(true)}>다시 보기</button>
      )}
    </div>
  );
}
export { Banner as Demo };
`,"./mobile/BattleResult.tsx":`import { BattleResult } from '../common/Battle';

/** WSDS 1.4.0 Battle result 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BattleResult thumb={thumb} />;
}
`,"./mobile/BlockEditor.tsx":`import { BlockEditor } from '../common/Comms';

/** WSDS 1.4.0 Block editor 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BlockEditor thumb={thumb} />;
}
`,"./mobile/BoardList.tsx":`import { BoardList } from '../common/Comms';

/** WSDS 1.4.0 Board list 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardList thumb={thumb} />;
}
`,"./mobile/BoardPost.tsx":`import { BoardPost } from '../common/Comms';

/** WSDS 1.4.0 Board post 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardPost thumb={thumb} />;
}
`,"./mobile/BottomSheet.css":`.wm-sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: calc(var(--ws-z-overlay) + 1);
  max-height: 85%;
  display: flex;
  flex-direction: column;
  padding-bottom: var(--ws-safe-bottom);
  border-radius: var(--ws-radius-2xl) var(--ws-radius-2xl) 0 0;
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-3);
  outline: 0;
  animation: wm-sheet-in var(--ws-dur-2) var(--ws-ease) both;
  transition: transform var(--ws-dur-2) var(--ws-ease);
}
.wm-sheet.is-dragging { transition: none; }
@keyframes wm-sheet-in {
  from { transform: translateY(100%); }
}
.wm-sheet-grabber {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 28px;
  cursor: grab;
  touch-action: none;
}
.wm-sheet-grabber span {
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: var(--ws-outline-variant);
}
.wm-sheet-title {
  flex: none;
  padding: 4px 24px 12px;
  font-size: 18px;
  font-weight: 700;
  line-height: 26px;
}
.wm-sheet-body {
  min-height: 0;
  overflow-y: auto;
  padding: 0 8px 8px;
}
.wm-sheet-footer {
  flex: none;
  padding: 12px 16px 16px;
  border-top: 1px solid var(--ws-hairline);
}
.wm-sheet-option {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 56px;
  padding: 8px 16px;
  border-radius: var(--ws-radius-md);
  cursor: pointer;
}
.wm-sheet-option:hover { background: var(--ws-hover); }
.wm-sheet-option:has(input:checked) { color: var(--ws-primary); }
.wm-sheet-option input {
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: var(--ws-primary);
}
.wm-sheet-option small {
  display: block;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ws-on-variant);
}
`,"./mobile/BottomSheet.tsx":`import { useId, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { useOverlay } from '../a11y';
import './BottomSheet.css';

export type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** 바닥에 붙는 동작 영역(주 버튼 등). */
  footer?: ReactNode;
};

/** 아래에서 올라오는 모달 판. 딤을 누르거나 손잡이를 아래로 끌거나 Esc 로 닫는다. */
export function BottomSheet({ open, onClose, title, children, footer }: BottomSheetProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onClose);
  const titleId = useId();
  const dragStart = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  if (!open) return null;

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    dragStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (dragStart.current !== null) setOffset(Math.max(0, event.clientY - dragStart.current));
  };
  const onPointerUp = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    const distance = offset;
    setOffset(0);
    if (distance > 96) onClose();
  };

  return (
    <>
      <div className="wm-scrim" onClick={onClose} />
      <div
        ref={ref}
        className={\`wm-sheet\${offset ? ' is-dragging' : ''}\`}
        style={offset ? { transform: \`translateY(\${offset}px)\` } : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <button className="wm-sheet-grabber" aria-label="닫기" onClick={onClose} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          <span />
        </button>
        <h2 id={titleId} className="wm-sheet-title">{title}</h2>
        <div className="wm-sheet-body">{children}</div>
        {footer && <div className="wm-sheet-footer">{footer}</div>}
      </div>
    </>
  );
}

const ranges = [
  { id: 'n5', label: 'JLPT N5', hint: '기초 한자 80자' },
  { id: 'n4', label: 'JLPT N4', hint: '생활 한자 170자' },
  { id: 'n3', label: 'JLPT N3', hint: '일상 한자 370자' },
];

export function Demo({ thumb = false }: { thumb?: boolean }) {
  const [open, setOpen] = useState(thumb);
  const [applied, setApplied] = useState('n5');
  const [picked, setPicked] = useState('n5');
  const current = ranges.find(range => range.id === applied)!;
  return (
    <div className="wm-screen">
      <header className="wm-topbar"><h2>오늘의 학습</h2></header>
      <div className="wm-screen-body">
        <div className="wm-card">
          <p className="wm-section-title">학습 범위</p>
          <p>{current.label}</p>
          <p className="wm-caption">{current.hint}</p>
        </div>
        <button className="wm-btn is-tonal is-wide" style={{ marginTop: 16 }} onClick={() => { setPicked(applied); setOpen(true); }}>학습 범위 바꾸기</button>
      </div>
      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title="학습 범위"
        footer={<button className="wm-btn is-filled is-wide" onClick={() => { setApplied(picked); setOpen(false); }}>적용</button>}
      >
        <div role="radiogroup" aria-label="학습 범위">
          {ranges.map(range => (
            <label key={range.id} className="wm-sheet-option">
              <input type="radio" name="wm-sheet-range" checked={picked === range.id} onChange={() => setPicked(range.id)} />
              <span>{range.label}<small>{range.hint}</small></span>
            </label>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}
`,"./mobile/BottomTabs.css":`.wm-bottom-tabs-sample > div {
  display: flex;
  flex-direction: column-reverse;
  height: 100%;
  justify-content: space-between;
}
.wm-bottom-tabs-sample nav {
  justify-content: space-evenly;
}
`,"./mobile/BottomTabs.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';
import './BottomTabs.css';
const defaults = [
  { label: '학습', content: '오늘의 한자 · 水' },
  { label: '단어장', content: '저장한 한자 24개' },
  { label: '통계', content: '연속 학습 7일' },
];
export function BottomTabs({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wm-bottom-tabs-sample" options={options} onChange={onChange} />;
}
export { BottomTabs as Demo };
`,"./mobile/Calendar.tsx":`import { Calendar } from '../common/Plus';

/** WSDS 1.2.0 Calendar 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Calendar thumb={thumb} />;
}
`,"./mobile/CardGrid.css":`.wm-card-grid-sample {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-content: center;
}
.wm .wm-card-grid-sample button {
  height: 124px;
  border-radius: 16px;
  font-size: 32px;
}
`,"./mobile/CardGrid.tsx":`import { useState } from 'react';
import '../patterns.css';
import './CardGrid.css';
export function CardGrid() {
  const [n, set] = useState(-1);
  return (
    <div className="ws-pattern wm-card-grid-sample">
      {['山산', '川내', '水물', '火불'].map(([x, y], i) => (
        <button key={x} aria-pressed={i === n} onClick={() => set(n === i ? -1 : i)}>
          {i === n ? y : x}
        </button>
      ))}
    </div>
  );
}
export { CardGrid as Demo };
`,"./mobile/Carousel.css":`.wm-carousel-sample > div {
  display: grid;
  gap: 12px;
}
.wm-carousel-sample article {
  grid-row: 1;
  font-size: 32px;
  padding: 48px 16px;
  text-align: center;
}
.wm-carousel-sample nav {
  justify-content: center;
}
`,"./mobile/Carousel.tsx":`import { useRef, useState } from 'react';
import '../patterns.css';
import './Carousel.css';
export function Carousel({ onChange }: { thumb?: boolean; onChange?: (value: string) => void } = {}) {
  const start = useRef(0);
  const items = ['1', '2', '3'];
  const content = ['山 산 산', '水 물 수', '火 불 화'];
  const [index, setIndex] = useState(0);
  return (
    <div className="ws-pattern wm-carousel-sample">
      <div>
        <nav>
          {items.map((label, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => {
                setIndex(i);
                onChange?.(label);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <article
          style={{ touchAction: 'pan-y' }}
          onPointerDown={(e) => {
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            const dx = start.current - e.clientX;
            if (Math.abs(dx) > 40) {
              const next = (index + Math.sign(dx) + items.length) % items.length;
              setIndex(next);
              onChange?.(items[next]);
            }
          }}
          aria-live="polite"
        >
          {content[index]}
        </article>
      </div>
    </div>
  );
}
export { Carousel as Demo };
`,"./mobile/CartItem.tsx":`import { CartItem } from '../common/Work';

/** WSDS 1.3.0 Cart item 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CartItem thumb={thumb} />;
}
`,"./mobile/ChannelMessage.tsx":`import { ChannelMessage } from '../common/Comms';

/** WSDS 1.4.0 Channel message 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChannelMessage thumb={thumb} />;
}
`,"./mobile/CharacterSelect.tsx":`import { CharacterSelect } from '../common/Battle';

/** WSDS 1.4.0 Character select 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CharacterSelect thumb={thumb} />;
}
`,"./mobile/ChatBubble.tsx":`import { ChatBubble } from '../common/Plus';

/** WSDS 1.2.0 Chat bubble 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChatBubble thumb={thumb} />;
}
`,"./mobile/CheckRadio.tsx":`import { CheckRadio } from '../common/Selection';

/** WSDS Checkbox · Radio 명세의 mobile 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <CheckRadio />;
}
`,"./mobile/Cloze.tsx":`import { Cloze } from '../common/Learn';

/** WSDS 1.3.0 Cloze 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Cloze thumb={thumb} />;
}
`,"./mobile/Coachmark.tsx":`import { Coachmark } from '../common/Extras';

/** WSDS 0.1.9 명세의 mobile 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Coachmark />;
}
`,"./mobile/CodeBlock.tsx":`import { CodeBlock } from '../common/Life';

/** WSDS 1.4.0 Code block 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CodeBlock thumb={thumb} />;
}
`,"./mobile/CommandPalette.tsx":`import { CommandPalette } from '../common/Biz';

/** WSDS 1.5.0 Command palette 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommandPalette thumb={thumb} />;
}
`,"./mobile/CommentThread.tsx":`import { CommentThread } from '../common/Work';

/** WSDS 1.3.0 Comment thread 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommentThread thumb={thumb} />;
}
`,"./mobile/ComparisonTable.tsx":`import { ComparisonTable } from '../common/Work';

/** WSDS 1.3.0 Comparison table 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ComparisonTable thumb={thumb} />;
}
`,"./mobile/Confirm.tsx":`import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Confirm(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wm-confirm-sample"
      trigger="기록 초기화"
      title="학습 기록을 초기화할까요?"
      actions={['초기화']}
      {...props}
    />
  );
}
export { Confirm as Demo };
`,"./mobile/Coupon.tsx":`import { Coupon } from '../common/Work';

/** WSDS 1.3.0 Coupon 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Coupon thumb={thumb} />;
}
`,"./mobile/CraftingPanel.tsx":`import { CraftingPanel } from '../common/Learn';

/** WSDS 1.3.0 Crafting panel 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CraftingPanel thumb={thumb} />;
}
`,"./mobile/CurrencyBar.tsx":`import { CurrencyBar } from '../common/Game';

/** WSDS 1.2.0 Currency bar 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CurrencyBar thumb={thumb} />;
}
`,"./mobile/DamageNumber.tsx":`import { DamageNumber } from '../common/Battle';

/** WSDS 1.4.0 Damage number 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DamageNumber thumb={thumb} />;
}
`,"./mobile/DashboardGame.tsx":`import { DashGame } from '../common/Dash';

/** WSDS 1.4.0 Game operations dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashGame thumb={thumb} />;
}
`,"./mobile/DashboardGrid.tsx":`import { DashboardGrid } from '../common/Dash';

/** WSDS 1.4.0 Dashboard grid 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashboardGrid thumb={thumb} />;
}
`,"./mobile/DashboardLearning.tsx":`import { DashLearn } from '../common/Dash';

/** WSDS 1.4.0 Learning dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashLearn thumb={thumb} />;
}
`,"./mobile/DashboardOps.tsx":`import { DashOps } from '../common/Dash';

/** WSDS 1.4.0 Operations dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashOps thumb={thumb} />;
}
`,"./mobile/DashboardSales.tsx":`import { DashSales } from '../common/Dash';

/** WSDS 1.4.0 Sales dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashSales thumb={thumb} />;
}
`,"./mobile/DashboardSupport.tsx":`import { DashSupport } from '../common/Dash';

/** WSDS 1.4.0 Support dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashSupport thumb={thumb} />;
}
`,"./mobile/DashboardWork.tsx":`import { DashWork } from '../common/Dash';

/** WSDS 1.4.0 My work dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashWork thumb={thumb} />;
}
`,"./mobile/DatePicker.tsx":`import { DatePicker } from '../common/Display';

/** WSDS Date Picker 명세의 mobile 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <DatePicker thumb={thumb} sheet />;
}
`,"./mobile/DetailTemplate.tsx":`import { DetailTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DetailTemplate thumb={thumb} />;
}
`,"./mobile/DialogueBox.tsx":`import { DialogueBox } from '../common/Game';

/** WSDS 1.2.0 Dialogue box 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DialogueBox thumb={thumb} />;
}
`,"./mobile/DialogueLog.tsx":`import { DialogueLog } from '../common/Battle';

/** WSDS 1.4.0 Dialogue log 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DialogueLog thumb={thumb} />;
}
`,"./mobile/Dictation.tsx":`import { Dictation } from '../common/Learn';

/** WSDS 1.3.0 Dictation 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Dictation thumb={thumb} />;
}
`,"./mobile/DirectNote.tsx":`import { DirectNote } from '../common/Comms';

/** WSDS 1.4.0 Direct note 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DirectNote thumb={thumb} />;
}
`,"./mobile/EditableGrid.tsx":`import { EditableGrid } from '../common/BizData';

/** WSDS 1.5.0 Editable grid 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditableGrid thumb={thumb} />;
}
`,"./mobile/EmptyState.tsx":`import { useState } from 'react';
import '../patterns.css';
export function EmptyState() {
  const [empty, set] = useState(true);
  return (
    <div className="ws-pattern wm-empty-state-sample">
      <article>{empty ? '저장한 한자가 없어요.' : '山 산 산'}</article>
      <button className="primary" onClick={() => set(!empty)}>
        {empty ? '첫 한자 추가' : '삭제'}
      </button>
    </div>
  );
}
export { EmptyState as Demo };
`,"./mobile/EquipmentSlots.tsx":`import { EquipmentSlots } from '../common/Battle';

/** WSDS 1.4.0 Equipment slots 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EquipmentSlots thumb={thumb} />;
}
`,"./mobile/Expansion.tsx":`import { Accordion } from '../common/Structure';

/** WSDS 0.1.7 명세의 mobile 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Accordion />;
}
`,"./mobile/FileBrowser.tsx":`import { FileBrowser } from '../common/Biz';

/** WSDS 1.5.0 File browser 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FileBrowser thumb={thumb} />;
}
`,"./mobile/FileUpload.tsx":`import { FileUpload } from '../common/Extras';

/** WSDS 0.1.9 명세의 mobile 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FileUpload drop={false} />;
}
`,"./mobile/FilterBar.tsx":`import { FilterBar } from '../common/Dash';

/** WSDS 1.4.0 Dashboard filter bar 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FilterBar thumb={thumb} />;
}
`,"./mobile/FilterChips.tsx":`import { useState } from 'react';
import '../patterns.css';
export function FilterChips() {
  const [mask, set] = useState(1);
  return (
    <div className="ws-pattern wm-filter-chips-sample">
      <nav>
        {['8급', '7급', '6급'].map((x, i) => (
          <button key={x} aria-pressed={!!(mask & (1 << i))} onClick={() => set(mask ^ (1 << i))}>
            {x}
          </button>
        ))}
      </nav>
      <article>{['山 水', '花 草', '海 風'].filter((_, i) => !mask || mask & (1 << i)).join('　')}</article>
    </div>
  );
}
export { FilterChips as Demo };
`,"./mobile/FlashCard.tsx":`import { FlashCard } from '../common/Plus';

/** WSDS 1.2.0 Flash card 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlashCard thumb={thumb} />;
}
`,"./mobile/FloatingButton.css":`.wm-floating-button-sample {
  justify-content: safe center !important;
  padding-bottom: 120px !important;
}
.wm-floating-button-sample button {
  position: fixed;
  bottom: 42px;
  right: 18px;
  font-size: 24px;
  width: 56px;
  height: 56px;
  box-shadow: var(--ws-shadow-2);
}
`,"./mobile/FloatingButton.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
import './FloatingButton.css';
export function FloatingButton() {
  const [count, setCount] = useState(2);
  return (
    <div className="ws-pattern wm-floating-button-sample">
      <h3>내 단어장</h3>
      {Array.from({ length: count }, (_, i) => (
        <article key={i}>단어장 {i + 1}</article>
      ))}
      <button aria-label="단어장 추가" className="primary" onClick={() => setCount(count + 1)}>
        <Icon name="add" size={24} />
      </button>
    </div>
  );
}
export { FloatingButton as Demo };
`,"./mobile/Foldable.css":`/*
 * 폴더블 · 듀얼 화면 미리보기.
 * 기기 테두리·카메라 구멍은 하드웨어 색(검정), 화면 안은 --ws-* 의미 색만 쓴다.
 */
.fd-root { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%; color: var(--ws-on); }
.fd-root *, .fd-root *::before, .fd-root *::after { box-sizing: border-box; }
.fd-root :is(h3, p, dl, dd, ul) { margin: 0; }
.fd-root button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; }
.fd-root :focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; }
.fd-caption { font-size: 13px; color: var(--ws-on-variant); text-align: center; line-height: 1.6; }

.fd-seg { display: inline-flex; flex-wrap: wrap; justify-content: center; max-width: 100%; padding: 3px; border-radius: 999px; background: var(--ws-surface-high, var(--ws-bg)); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); }
.fd-root .fd-seg button { min-height: 36px; padding: 0 12px; white-space: nowrap; border-radius: 999px; font-size: 14px; color: var(--ws-on-variant); }
.fd-root .fd-seg button[aria-checked='true'] { background: var(--ws-primary); color: var(--ws-on-primary); font-weight: 600; }

/* 기기 */
.fd-stage { position: relative; width: 100%; display: flex; justify-content: center; }
.fd-device { --fd-bezel: #0b0b0c; position: absolute; top: 0; left: 50%; translate: -50% 0; transform-origin: top center; border-radius: 40px; background: var(--fd-bezel); box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.45); transition: width var(--ws-dur-2, 240ms) ease, height var(--ws-dur-2, 240ms) ease; }
.fd-screen { position: relative; overflow: hidden; border-radius: 28px; background: var(--ws-bg); transition: width var(--ws-dur-2, 240ms) ease, height var(--ws-dur-2, 240ms) ease; }

/* 공통 칸 */
.fd-pane { min-width: 0; min-height: 0; overflow: auto; }
.fd-list { display: flex; flex-direction: column; background: var(--ws-surface); }
.fd-list-head { display: flex; flex-direction: column; gap: 10px; padding: 16px 16px 8px; }
.fd-list-head h3 { font-size: 24px; font-weight: 700; letter-spacing: -0.4px; }
.fd-search { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border-radius: 12px; background: var(--ws-bg); color: var(--ws-on-variant); }
.fd-search input { flex: 1; min-width: 0; border: 0; background: none; font: inherit; font-size: 15px; color: var(--ws-on); outline: none; }
.fd-list ul { list-style: none; padding: 0 8px 12px; }
.fd-list li { display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 8px 10px; border-radius: 14px; cursor: pointer; }
.fd-list li:hover { background: var(--ws-hover); }
.fd-list li[aria-selected='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.fd-glyph { display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: 12px; background: var(--ws-bg); font-size: 24px; }
.fd-list li[aria-selected='true'] .fd-glyph { background: var(--ws-surface); }
.fd-text { display: flex; flex-direction: column; min-width: 0; }
.fd-text b { font-size: 15px; font-weight: 600; }
.fd-text small { font-size: 13px; opacity: 0.75; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.fd-detail { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 24px 20px; text-align: center; }
.fd-hero { display: grid; place-items: center; width: 132px; height: 132px; border-radius: 28px; background: var(--ws-surface); font-size: 84px; line-height: 1; }
.fd-detail.is-big .fd-hero { width: 180px; height: 180px; font-size: 120px; }
.fd-detail h3 { font-size: 22px; font-weight: 700; }
.fd-detail dl { display: flex; gap: 8px; }
.fd-detail dl div { display: flex; flex-direction: column; min-width: 72px; padding: 8px 12px; border-radius: 12px; background: var(--ws-surface); }
.fd-detail dt { font-size: 12px; color: var(--ws-on-variant); }
.fd-detail dd { font-size: 16px; font-weight: 600; }
.fd-example { font-size: 14px; color: var(--ws-on-variant); }
.fd-row { display: flex; gap: 8px; }
.fd-root .fd-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 24px; border-radius: 999px; background: var(--ws-primary); color: var(--ws-on-primary); font-weight: 600; font-size: 15px; }
.fd-root .fd-btn.is-tonal, .fd-root .fd-btn[aria-pressed='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.fd-root .fd-btn:disabled { opacity: 0.55; cursor: default; }
.fd-root .fd-icon-btn { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; color: var(--ws-on-variant); }
.fd-root .fd-icon-btn:hover { background: var(--ws-hover); }

/* 접힘 영역 — 반쯤 접혔을 때만 생긴다. 내용은 이 띠를 피한다. */
.fd-fold { align-self: stretch; flex: none; width: 24px; background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--ws-on) 10%, transparent) 50%, transparent); }
.fd-fold.is-horizontal { width: auto; height: 24px; background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--ws-on) 10%, transparent) 50%, transparent); }

/* 탭 막대: 가로(아래) · 세로(레일) */
.fd-tabs { display: flex; flex: none; background: var(--ws-surface); box-shadow: inset 0 1px 0 var(--ws-hairline); padding: 6px 8px 18px; }
.fd-root .fd-tabs button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 52px; font-size: 11px; color: var(--ws-on-variant); }
.fd-root .fd-tabs button[aria-current='page'] { color: var(--ws-on); font-weight: 600; }
.fd-tab-icon { display: grid; place-items: center; width: 56px; height: 30px; border-radius: 15px; }
.fd-tabs button[aria-current='page'] .fd-tab-icon, .gf-rail button[aria-current='page'] .fd-tab-icon { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.fd-tabs.is-vertical { flex-direction: column; gap: 4px; padding: 6px 0; box-shadow: none; background: none; }
.fd-root .fd-tabs.is-vertical button { flex: none; min-height: 52px; }
.fd-tabs.is-vertical .fd-tab-icon { width: 44px; }

/* 아이폰 듀오 */
.duo { position: absolute; inset: 0; display: flex; background: var(--ws-bg); }
.duo-main { flex: 1; min-width: 0; display: flex; }
.duo-main > .fd-pane { flex: 1; }
.duo-open .duo-main > .fd-list { flex: 0 0 38%; }
.duo-book .duo-main > .fd-list { flex: 0 0 calc(50% - 12px); }
.duo-book .duo-main > .fd-detail { flex: 1; }
.duo-closed .duo-main > .fd-pane, .duo-closedLand .duo-main > .fd-pane { padding-top: 8px; }
/* 닫힘 가로(카메라 왼쪽): 레일이 카메라를 따라 왼쪽으로 */
.duo-closedLand { flex-direction: row-reverse; }
.duo-closedLand .duo-rail { box-shadow: inset -1px 0 0 var(--ws-hairline); }
.duo-rail { flex: none; width: 68px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 10px 0 12px; background: var(--ws-surface); box-shadow: inset 1px 0 0 var(--ws-hairline); }
.duo-island { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 4px; width: 38px; height: 38px; padding-top: 12px; border-radius: 19px; background: #000; color: var(--ws-inverse-primary); font-size: 12px; transition: height var(--ws-dur-2, 240ms) cubic-bezier(0.3, 1.3, 0.5, 1); }
.duo-island.is-live { height: 92px; }
.duo-camera { flex: none; width: 12px; height: 12px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #2a3140, #05060a 70%); }
.duo-status { font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.duo-status.is-vertical { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.duo-battery { width: 20px; height: 10px; border: 1.5px solid currentColor; border-radius: 3px; opacity: 0.8; }
.duo-tools { display: flex; flex-direction: column; align-items: center; gap: 2px; padding-top: 6px; box-shadow: inset 0 1px 0 var(--ws-hairline); margin-bottom: auto; }
.duo-topbar { position: absolute; top: 0; left: 0; right: 0; height: 64px; display: flex; align-items: center; gap: 12px; padding: 0 12px 0 20px; background: var(--ws-surface); box-shadow: inset 0 -1px 0 var(--ws-hairline); z-index: 2; }
.duo-topbar h3 { flex: 1; text-align: center; font-size: 17px; }
.duo-top-tools { display: flex; }
.duo-portrait { flex-direction: column; padding-top: 64px; }
.duo-portrait .duo-main > .fd-list { flex: 0 0 42%; box-shadow: inset -1px 0 0 var(--ws-hairline); }
.duo-alert-layer { position: absolute; inset: 0; display: grid; place-items: center; background: rgb(0 0 0 / 0.28); z-index: 5; }
.duo-alert-layer.is-trailing { grid-template-columns: 1fr 1fr; }
.duo-alert-layer.is-trailing .duo-alert { grid-column: 2; }
.duo-alert { width: 280px; padding: 20px; border-radius: 26px; background: var(--ws-surface); box-shadow: var(--ws-shadow-2, 0 12px 32px rgb(0 0 0 / 0.2)); text-align: center; display: flex; flex-direction: column; gap: 8px; }
.duo-alert p { font-size: 14px; color: var(--ws-on-variant); }
.duo-alert div { display: flex; gap: 8px; margin-top: 8px; }
.fd-root .duo-alert button { flex: 1; min-height: 44px; border-radius: 999px; background: var(--ws-bg); font-weight: 600; }
.fd-root .duo-alert button.is-danger { background: var(--ws-danger); color: var(--ws-on-primary); }

/* 갤럭시 폴드 */
.gf { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--ws-bg); }
.gf-punch { position: absolute; top: 10px; left: 50%; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: #000; z-index: 3; }
.gf.is-main .gf-punch { left: 75%; }
.gf-status { flex: none; height: 32px; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; font-size: 13px; font-weight: 600; color: var(--ws-on-variant); }
.gf-status span { display: inline-flex; gap: 4px; align-items: center; }
.gf-appbar { flex: none; display: flex; align-items: center; gap: 4px; height: 64px; padding: 0 8px 0 16px; }
.gf-appbar h3 { flex: 1; font-size: 22px; font-weight: 700; }
.gf-main { flex: 1; min-height: 0; display: flex; }
.gf-main > .fd-pane { flex: 1; }
.gf-wide { flex: 1; min-height: 0; display: grid; grid-template-columns: 80px 360px 1fr; }
.gf-rail { display: flex; flex-direction: column; align-items: center; gap: 4px; padding-top: 8px; }
.fd-root .gf-rail button { display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 60px; width: 72px; font-size: 12px; color: var(--ws-on-variant); }
.fd-root .gf-rail button[aria-current='page'] { color: var(--ws-on); font-weight: 600; }
.fd-root .gf-rail .gf-fab { width: 56px; min-height: 56px; margin-bottom: 12px; display: grid; place-items: center; border-radius: 16px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.gf-wide .fd-list { border-radius: 20px 0 0 0; }
.gf-wide .fd-detail { justify-content: center; }
.gf-flex { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.gf-flex > .fd-detail { flex: 0 0 calc(50% - 44px); justify-content: center; padding: 8px 20px; gap: 8px; }
.gf-flex > .fd-detail :is(dl, .fd-example) { display: none; }
.gf-controls { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; padding: 16px 24px 32px; background: var(--ws-surface); border-radius: 24px 24px 0 0; }
.gf-control-row { display: flex; gap: 16px; }
.fd-root .gf-round { display: grid; place-items: center; width: 72px; height: 72px; border-radius: 50%; background: var(--ws-bg); }
.gf-control-row .fd-btn { min-width: 180px; min-height: 56px; }
@media (prefers-reduced-motion: reduce) { .fd-device, .fd-screen, .duo-island { transition: none; } }
`,"./mobile/Foldable.tsx":`import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './Foldable.css';

/*
 * 폴더블 · 듀얼 화면 기기 미리보기.
 * 기기 화면을 실제 논리 크기(pt·dp)로 그린 뒤 미리보기 폭에 맞게 줄인다. 크기를 화면에 맞춰 바꾸지 않으므로 비율이 실제와 같다.
 */

/** 실제 크기로 그리고 폭에 맞게 축소한다. */
export function DeviceStage({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const pad = 14;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / (w + pad * 2)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className="fd-stage" style={{ height: (h + pad * 2) * scale }}>
      <div
        className="fd-device"
        role="region"
        aria-label={label}
        style={{ width: w + pad * 2, height: h + pad * 2, padding: pad, transform: \`scale(\${scale})\` }}
      >
        <div className="fd-screen" style={{ width: w, height: h }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export type Kanji = { ch: string; name: string; on: string; kun: string; level: string; strokes: number; example: string };
export const KANJI: Kanji[] = [
  { ch: '海', name: '바다 해', on: 'カイ', kun: 'うみ', level: 'N4', strokes: 9, example: '海外 かいがい · 해외' },
  { ch: '空', name: '빌 공', on: 'クウ', kun: 'そら', level: 'N4', strokes: 8, example: '空港 くうこう · 공항' },
  { ch: '雨', name: '비 우', on: 'ウ', kun: 'あめ', level: 'N5', strokes: 8, example: '雨天 うてん · 우천' },
  { ch: '森', name: '수풀 삼', on: 'シン', kun: 'もり', level: 'N3', strokes: 12, example: '森林 しんりん · 삼림' },
  { ch: '光', name: '빛 광', on: 'コウ', kun: 'ひかり', level: 'N3', strokes: 6, example: '光線 こうせん · 광선' },
  { ch: '風', name: '바람 풍', on: 'フウ', kun: 'かぜ', level: 'N4', strokes: 9, example: '風景 ふうけい · 풍경' },
];

/** 주 목록(1단계). 선택은 접고 펴도 그대로 유지된다. */
export function KanjiList({ selected, onSelect, header }: { selected: number; onSelect: (i: number) => void; header?: ReactNode }) {
  return (
    <div className="fd-pane fd-list">
      {header}
      <ul role="listbox" aria-label="한자 목록">
        {KANJI.map((k, i) => (
          <li
            key={k.ch}
            role="option"
            aria-selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(i))}
          >
            <span className="fd-glyph">{k.ch}</span>
            <span className="fd-text">
              <b>{k.name}</b>
              <small>
                {k.level} · {k.on} · {k.kun}
              </small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 상세(2단계). */
export function KanjiDetail({ k, big = false, children }: { k: Kanji; big?: boolean; children?: ReactNode }) {
  return (
    <div className={\`fd-pane fd-detail\${big ? ' is-big' : ''}\`} aria-live="polite">
      <span className="fd-hero" lang="ja">
        {k.ch}
      </span>
      <h3>{k.name}</h3>
      <dl>
        <div>
          <dt>음독</dt>
          <dd lang="ja">{k.on}</dd>
        </div>
        <div>
          <dt>훈독</dt>
          <dd lang="ja">{k.kun}</dd>
        </div>
        <div>
          <dt>획수</dt>
          <dd>{k.strokes}획</dd>
        </div>
      </dl>
      <p className="fd-example">{k.example}</p>
      {children}
    </div>
  );
}

export const TABS: { icon: IconName; label: string }[] = [
  { icon: 'menu_book', label: '학습' },
  { icon: 'history', label: '복습' },
  { icon: 'search', label: '검색' },
  { icon: 'settings', label: '설정' },
];

export function IconButton({ icon, label, onClick, filled }: { icon: IconName; label: string; onClick?: () => void; filled?: boolean }) {
  return (
    <button type="button" className="fd-icon-btn" aria-label={label} title={label} onClick={onClick}>
      <Icon name={icon} size={22} filled={filled} />
    </button>
  );
}

/** 탭 막대. 세로(옆 레일) 또는 가로(아래 막대). */
export function TabBar({ vertical = false, tab, onTab }: { vertical?: boolean; tab: number; onTab: (i: number) => void }) {
  return (
    <nav className={\`fd-tabs\${vertical ? ' is-vertical' : ''}\`} aria-label="주 메뉴">
      {TABS.map((t, i) => (
        <button key={t.label} type="button" aria-current={i === tab ? 'page' : undefined} onClick={() => onTab(i)}>
          <span className="fd-tab-icon">
            <Icon name={t.icon} size={22} filled={i === tab} />
          </span>
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="fd-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
`,"./mobile/FormFields.tsx":`import { FormFields } from '../common/Structure';

/** WSDS 0.1.7 명세의 mobile 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FormFields />;
}
`,"./mobile/FormTemplate.tsx":`import { FormTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FormTemplate thumb={thumb} />;
}
`,"./mobile/FunnelChart.tsx":`import { FunnelChart } from '../common/Dash';

/** WSDS 1.4.0 Funnel chart 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FunnelChart thumb={thumb} />;
}
`,"./mobile/GachaResult.tsx":`import { GachaResult } from '../common/Battle';

/** WSDS 1.4.0 Draw result 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GachaResult thumb={thumb} />;
}
`,"./mobile/GalaxyFold.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import { DeviceStage, IconButton, KANJI, KanjiDetail, KanjiList, Segmented, TABS, TabBar } from './Foldable';

type Mode = 'cover' | 'main' | 'flex';
const MODES: { value: Mode; label: string }[] = [
  { value: 'cover', label: '커버 화면' },
  { value: 'main', label: '메인 화면' },
  { value: 'flex', label: 'Flex 모드' },
];
/** dp 근사값. 갤럭시 Z 폴드8 커버 5.5″ 10:16, 메인 7.6″ 4:3(가로). 실제 dp는 기기 밀도 설정에 따라 다르다. */
const SIZE: Record<Mode, [number, number]> = { cover: [412, 660], main: [880, 660], flex: [660, 880] };

/**
 * 갤럭시 Z 폴드(One UI 폴더블·대화면 가이드).
 * 커버: compact(600dp 미만) · 한 칸 · 아래 내비게이션 바. 메인: expanded(840dp 이상) · 내비게이션 레일 + 두 칸 50:50(폴더블 전용 비율).
 * Flex 모드(반쯤 접어 세움): 위 절반은 보기, 아래 절반은 조작.
 */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [mode, setMode] = useState<Mode>(thumb ? 'main' : 'cover');
  const [sel, setSel] = useState(0);
  const [detail, setDetail] = useState(false);
  const [tab, setTab] = useState(0);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const [w, h] = SIZE[mode];
  const k = KANJI[sel];
  const next = (d: number) => setSel((i) => (i + d + KANJI.length) % KANJI.length);
  const isKnown = known.has(sel);
  const markKnown = () => setKnown((s) => new Set([...s, sel]));

  return (
    <div className="fd-root">
      <Segmented label="화면" value={mode} options={MODES} onChange={setMode} />
      <DeviceStage w={w} h={h} label={\`갤럭시 Z 폴드 \${MODES.find((m) => m.value === mode)!.label}\`}>
        <div className={\`gf is-\${mode}\`}>
          <i className="gf-punch" aria-hidden="true" />
          <div className="gf-status" aria-hidden="true">
            <span>9:41</span>
            <span>
              <Icon name="signal_cellular_alt" size={14} />
              <Icon name="battery_full" size={14} />
            </span>
          </div>
          {mode === 'cover' && (
            <>
              <header className="gf-appbar">
                {detail ? <IconButton icon="arrow_back" label="목록으로" onClick={() => setDetail(false)} /> : null}
                <h3>{detail ? k.name : TABS[tab].label}</h3>
                <IconButton icon="search" label="검색" />
                <IconButton icon="more_vert" label="더 보기" />
              </header>
              <main className="gf-main">{detail ? <KanjiDetail k={k} /> : <KanjiList selected={sel} onSelect={(i) => (setSel(i), setDetail(true))} />}</main>
              <TabBar tab={tab} onTab={setTab} />
            </>
          )}
          {mode === 'main' && (
            <div className="gf-wide">
              <nav className="gf-rail" aria-label="주 메뉴">
                <button type="button" className="gf-fab" aria-label="단어 추가">
                  <Icon name="add" size={24} />
                </button>
                {TABS.map((t, i) => (
                  <button key={t.label} type="button" aria-current={i === tab ? 'page' : undefined} onClick={() => setTab(i)}>
                    <span className="fd-tab-icon">
                      <Icon name={t.icon} size={22} filled={i === tab} />
                    </span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </nav>
              <KanjiList
                selected={sel}
                onSelect={setSel}
                header={
                  <div className="fd-list-head">
                    <h3>{TABS[tab].label}</h3>
                  </div>
                }
              />
              <KanjiDetail k={k}>
                <div className="fd-row">
                  <IconButton icon="volume_up" label="발음 듣기" />
                  <IconButton icon="bookmark" label="북마크" />
                </div>
              </KanjiDetail>
            </div>
          )}
          {mode === 'flex' && (
            <div className="gf-flex">
              <KanjiDetail k={k} big />
              <span className="fd-fold is-horizontal" aria-hidden="true" />
              <div className="gf-controls" role="group" aria-label="카드 조작">
                <p className="fd-caption">
                  {sel + 1} / {KANJI.length} · 외운 카드 {known.size}장
                </p>
                <div className="gf-control-row">
                  <button type="button" className="gf-round" aria-label="이전 카드" onClick={() => next(-1)}>
                    <Icon name="chevron_left" size={28} />
                  </button>
                  <button type="button" className="gf-round" aria-label="발음 듣기">
                    <Icon name="volume_up" size={28} />
                  </button>
                  <button type="button" className="gf-round" aria-label="다음 카드" onClick={() => next(1)}>
                    <Icon name="chevron_right" size={28} />
                  </button>
                </div>
                <div className="gf-control-row">
                  <button type="button" className="fd-btn is-tonal" onClick={() => next(1)}>
                    다시 볼래요
                  </button>
                  <button type="button" className="fd-btn" disabled={isKnown} onClick={() => (markKnown(), next(1))}>
                    <Icon name="check" size={20} />
                    {isKnown ? '외운 카드' : '외웠어요'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DeviceStage>
      <p className="fd-caption">
        {mode === 'cover' && '커버 412×660dp(근사) · compact · 한 칸, 앱 바 + 아래 내비게이션 바'}
        {mode === 'main' && '메인 880×660dp(근사) · expanded · 내비게이션 레일 + 목록·상세 50:50, 접힘선에 칸 경계를 맞춤'}
        {mode === 'flex' && 'Flex 모드 · 접힘선 위는 보기(카드), 아래는 조작(이동·발음·외움). 접힘선에 버튼을 두지 않는다'}
      </p>
    </div>
  );
}
`,"./mobile/GanttChart.tsx":`import { GanttChart } from '../common/Work';

/** WSDS 1.3.0 Gantt chart 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GanttChart thumb={thumb} />;
}
`,"./mobile/HandCards.tsx":`import { HandCards } from '../common/Battle';

/** WSDS 1.4.0 Hand of cards 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HandCards thumb={thumb} />;
}
`,"./mobile/Heatmap.tsx":`import { Heatmap } from '../common/Plus';

/** WSDS 1.2.0 Activity heatmap 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Heatmap thumb={thumb} />;
}
`,"./mobile/HigChart.tsx":`import { Chart } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Chart thumb={thumb} />;
}
`,"./mobile/HigCollection.tsx":`import { Collection } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Collection thumb={thumb} />;
}
`,"./mobile/HigColorPicker.tsx":`import { ColorPicker } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColorPicker thumb={thumb} />;
}
`,"./mobile/HigEditMenu.tsx":`import { EditMenu } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditMenu thumb={thumb} />;
}
`,"./mobile/HigGauge.tsx":`import { Gauge } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Gauge thumb={thumb} />;
}
`,"./mobile/HigImageView.tsx":`import { ImageView } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImageView thumb={thumb} />;
}
`,"./mobile/HigNotification.tsx":`import { Notification } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Notification thumb={thumb} />;
}
`,"./mobile/HigPageControl.tsx":`import { PageControl } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PageControl thumb={thumb} />;
}
`,"./mobile/HigSearchScope.tsx":`import { SearchScope } from '../common/Hig';

/** WSDS 0.3.3 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SearchScope thumb={thumb} />;
}
`,"./mobile/HigShareSheet.tsx":`import { ShareSheet } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShareSheet thumb={thumb} />;
}
`,"./mobile/HigTokenField.tsx":`import { TokenField } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenField thumb={thumb} />;
}
`,"./mobile/HigWidget.tsx":`import { Widget } from '../common/Hig';

/** WSDS 0.3.2 명세의 mobile 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Widget thumb={thumb} />;
}
`,"./mobile/HomeTemplate.tsx":`import { HomeTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeTemplate thumb={thumb} />;
}
`,"./mobile/IconSet.tsx":`import { IconSet } from '../common/Foundations';

/** WSDS 0.2.0 아이콘 가이드의 mobile 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IconSet thumb={thumb} />;
}
`,"./mobile/ImportMapper.tsx":`import { ImportMapper } from '../common/BizData';

/** WSDS 1.5.0 Import mapper 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImportMapper thumb={thumb} />;
}
`,"./mobile/InventoryGrid.tsx":`import { InventoryGrid } from '../common/Game';

/** WSDS 1.2.0 Inventory grid 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InventoryGrid thumb={thumb} />;
}
`,"./mobile/InvoiceForm.tsx":`import { InvoiceForm } from '../common/BizData';

/** WSDS 1.5.0 Invoice form 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvoiceForm thumb={thumb} />;
}
`,"./mobile/IphoneDuo.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import { DeviceStage, IconButton, KANJI, KanjiDetail, KanjiList, Segmented, TabBar } from './Foldable';

type Pose = 'closed' | 'closedLand' | 'open' | 'book' | 'portrait';
const POSES: { value: Pose; label: string }[] = [
  { value: 'closed', label: '닫힘' },
  { value: 'closedLand', label: '닫힘 가로' },
  { value: 'open', label: '펼침' },
  { value: 'book', label: '반쯤 접힘' },
  { value: 'portrait', label: '펼침 세로' },
];
/** 논리 해상도(pt). 바깥 1398×2034px, 안쪽 2670×1878px @3x. */
const SIZE: Record<Pose, [number, number]> = { closed: [466, 678], closedLand: [678, 466], open: [890, 626], book: [890, 626], portrait: [626, 890] };

/**
 * 아이폰 듀오(Apple HIG "Designing for iPhone Duo", 2026-09).
 * 바깥 화면과 안쪽 가로에서는 다이내믹 아일랜드·상태·도구 막대·탭 막대가 세로 레일에 모인다. 레일은 카메라를 따라간다
 * (닫힘 가로에서 카메라가 왼쪽이면 왼쪽). 안쪽 세로만 가로 막대. 근거: Apple "Adjusting bar behavior on iPhone Duo".
 * 닫으면 한 단계(목록 또는 상세), 펴면 두 단계를 나란히. 접고 펴도 선택과 상태는 그대로.
 */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [pose, setPose] = useState<Pose>(thumb ? 'open' : 'closed');
  const [sel, setSel] = useState(0);
  const [detail, setDetail] = useState(false);
  const [tab, setTab] = useState(0);
  const [saved, setSaved] = useState<Set<number>>(new Set([1]));
  const [timer, setTimer] = useState(false);
  const [alert, setAlert] = useState(false);
  const [w, h] = SIZE[pose];
  const k = KANJI[sel];
  const isSaved = saved.has(sel);
  const toggleSave = () => setSaved((s) => (s.has(sel) ? new Set([...s].filter((x) => x !== sel)) : new Set([...s, sel])));
  const single = pose === 'closed' || pose === 'closedLand';
  const rail = pose !== 'portrait';
  const select = (i: number) => (setSel(i), setDetail(true));

  const tools = (
    <>
      {single && detail && <IconButton icon="chevron_left" label="목록으로" onClick={() => setDetail(false)} />}
      <IconButton icon="bookmark" label={isSaved ? '북마크 해제' : '북마크'} filled={isSaved} onClick={toggleSave} />
      {/* 도구 항목에 줄임표 아이콘을 쓰지 않는다(시스템 넘침 버튼과 헷갈림). */}
      <IconButton icon="delete" label="단어장에서 빼기" onClick={() => setAlert(true)} />
    </>
  );
  const listHeader = (
    <div className="fd-list-head">
      <h3>{tab === 0 ? '학습' : ['학습', '복습', '검색', '설정'][tab]}</h3>
      <label className="fd-search">
        <Icon name="search" size={18} />
        <input placeholder="한자 검색" aria-label="한자 검색" />
      </label>
    </div>
  );
  const detailPane = (
    <KanjiDetail k={k}>
      <button type="button" className="fd-btn" aria-pressed={timer} onClick={() => setTimer((v) => !v)}>
        <Icon name="timer" size={20} />
        {timer ? '집중 타이머 끄기' : '집중 타이머 시작'}
      </button>
    </KanjiDetail>
  );

  return (
    <div className="fd-root">
      <Segmented label="기기 자세" value={pose} options={POSES} onChange={(p) => (setPose(p), setAlert(false))} />
      <DeviceStage w={w} h={h} label={\`아이폰 듀오 \${POSES.find((p) => p.value === pose)!.label}\`}>
        <div className={\`duo duo-\${pose}\`}>
          {!rail && (
            <header className="duo-topbar">
              <span className="duo-status">9:41</span>
              <h3>{k.name}</h3>
              <span className="duo-top-tools">{tools}</span>
            </header>
          )}
          <main className="duo-main">
            {single ? (
              detail ? (
                detailPane
              ) : (
                <KanjiList selected={sel} onSelect={select} header={listHeader} />
              )
            ) : (
              <>
                <KanjiList selected={sel} onSelect={setSel} header={listHeader} />
                {pose === 'book' && <span className="fd-fold" aria-hidden="true" />}
                {detailPane}
              </>
            )}
          </main>
          {rail ? (
            <aside className="duo-rail" aria-label="시스템과 앱 컨트롤">
              <span
                className={\`duo-island\${timer ? ' is-live' : ''}\`}
                role={timer ? 'status' : undefined}
                aria-label={timer ? '집중 타이머 진행 중 24분 남음' : undefined}
              >
                <i className="duo-camera" />
                {timer && (
                  <>
                    <Icon name="timer" size={16} />
                    <b>24</b>
                  </>
                )}
              </span>
              <span className="duo-status is-vertical" aria-hidden="true">
                9:41
                <i className="duo-battery" />
              </span>
              <div className="duo-tools" role="toolbar" aria-label="도구" aria-orientation="vertical">
                {tools}
              </div>
              <TabBar vertical tab={tab} onTab={setTab} />
            </aside>
          ) : (
            <TabBar tab={tab} onTab={setTab} />
          )}
          {alert && (
            <div className={\`duo-alert-layer\${pose === 'book' ? ' is-trailing' : ''}\`}>
              <div className="duo-alert" role="alertdialog" aria-modal="true" aria-labelledby="duo-alert-t">
                <b id="duo-alert-t">단어장에서 뺄까요?</b>
                <p>{k.ch} 를 오늘 복습 목록에서 뺍니다.</p>
                <div>
                  <button type="button" onClick={() => setAlert(false)}>
                    취소
                  </button>
                  <button type="button" className="is-danger" autoFocus onClick={() => setAlert(false)}>
                    빼기
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DeviceStage>
      <p className="fd-caption">
        {pose === 'closed' && '바깥 5.4″ 466×678pt · compact 폭 · 한 단계만 · 컨트롤은 카메라 쪽 세로 레일'}
        {pose === 'closedLand' && '바깥 가로 678×466pt · 카메라가 왼쪽이면 레일도 왼쪽(레일은 카메라를 따라간다)'}
        {pose === 'open' && '안쪽 7.6″ 890×626pt · regular 폭 · 목록+상세 · 목록 검색은 목록 위, 상세 동작은 레일'}
        {pose === 'book' && '반쯤 접힘 · 접힘 영역을 비우고 두 칸을 같은 폭으로 · 알림은 뒤쪽 절반으로 이동'}
        {pose === 'portrait' && '안쪽 세로 626×890pt · 세로 공간이 충분해 위·아래 가로 막대로 돌아온다'}
      </p>
    </div>
  );
}
`,"./mobile/IslandCompact.tsx":`import { useState } from 'react';
import { AppBackdrop, IslandBar, activityOf, useCountdown } from './LiveActivity';
import type { ActivityKind } from './LiveActivity';

const KINDS: { kind: ActivityKind; label: string }[] = [
  { kind: 'timer', label: '학습 타이머' },
  { kind: 'download', label: '다운로드' },
  { kind: 'review', label: '오늘 복습' },
];

/** 컴팩트: 섬 양옆에 앞(아이콘)·뒤(값) 한 가지씩. 누르면 확장 모양으로 바뀐다(실기기에서는 길게 누르기). */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [kind, setKind] = useState<ActivityKind>('timer');
  const [open, setOpen] = useState(false);
  const [left] = useCountdown(24 * 60 + 13, !thumb && kind === 'timer');
  const a = activityOf(kind, left);
  return (
    <div className="la-root">
      <IslandBar mode={open ? 'expanded' : 'compact'} activity={a} onToggle={() => setOpen((v) => !v)} />
      <AppBackdrop>
        <div className="la-controls" role="group" aria-label="활동 종류">
          {KINDS.map((k) => (
            <button key={k.kind} type="button" className="la-chip" aria-pressed={kind === k.kind} onClick={() => setKind(k.kind)}>
              {k.label}
            </button>
          ))}
        </div>
        <p className="la-note">컴팩트는 앞에 무엇인지(아이콘), 뒤에 지금 값(시간·진행률·개수) 하나만 둔다. 섬을 누르면 확장 모양을 볼 수 있다.</p>
      </AppBackdrop>
    </div>
  );
}
`,"./mobile/IslandExpanded.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import { AppBackdrop, Bar, IslandBar, activityOf, clock, useCountdown } from './LiveActivity';

/** 확장: 앞(아이콘) · 가운데(제목·보조) · 뒤(큰 값), 아래(진행 막대와 버튼 2개까지). */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState(true);
  const [running, setRunning] = useState(true);
  const [left, setLeft] = useCountdown(24 * 60 + 13, !thumb && running);
  const a = activityOf('timer', left);
  return (
    <div className="la-root">
      <IslandBar
        mode={open ? 'expanded' : 'compact'}
        activity={a}
        onToggle={() => setOpen((v) => !v)}
        expanded={
          <>
            <Bar value={a.progress} />
            <div className="la-actions">
              <button type="button" className="la-pill is-accent" onClick={() => setRunning((v) => !v)}>
                <Icon name={running ? 'pause' : 'play_arrow'} size={20} filled />
                {running ? '일시정지' : '계속'}
              </button>
              <button type="button" className="la-pill" onClick={() => (setLeft(25 * 60), setRunning(false))}>
                <Icon name="stop" size={20} filled />
                종료
              </button>
            </div>
          </>
        }
      />
      <AppBackdrop>
        <p className="la-note" aria-live="polite">
          {running ? \`남은 시간 \${clock(left)}\` : '멈춤'} · 확장 안 버튼은 앱을 열지 않고 바로 동작한다. 섬 바깥을 누르면 컴팩트로 돌아간다.
        </p>
      </AppBackdrop>
    </div>
  );
}
`,"./mobile/IslandMinimal.tsx":`import { useState } from 'react';
import { AppBackdrop, IslandBar, activityOf, useCountdown } from './LiveActivity';

/** 최소: 활동이 둘이면 하나는 섬에 붙고 하나는 떨어진 원으로 나뉜다. 각각 아이콘·진행 고리 하나만. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [both, setBoth] = useState(true);
  const [left] = useCountdown(24 * 60 + 13, !thumb);
  const timer = activityOf('timer', left);
  const download = activityOf('download');
  return (
    <div className="la-root">
      <IslandBar mode="compact" activity={timer} second={both ? download : undefined} />
      <AppBackdrop>
        <div className="la-controls">
          <button type="button" className="la-chip" aria-pressed={both} onClick={() => setBoth((v) => !v)}>
            두 번째 활동(다운로드) {both ? '끝내기' : '시작'}
          </button>
        </div>
        <p className="la-note">활동이 둘이면 둘 다 최소 모양이 된다. 글자는 넣지 않고 아이콘이나 진행 고리 하나로 알아보게 한다.</p>
      </AppBackdrop>
    </div>
  );
}
`,"./mobile/JournalEntry.tsx":`import { JournalEntry } from '../common/BizData';

/** WSDS 1.5.0 Journal entry 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JournalEntry thumb={thumb} />;
}
`,"./mobile/KanbanBoard.tsx":`import { KanbanBoard } from '../common/Work';

/** WSDS 1.3.0 Kanban board 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KanbanBoard thumb={thumb} />;
}
`,"./mobile/Leaderboard.tsx":`import { Leaderboard } from '../common/Game';

/** WSDS 1.2.0 Leaderboard 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Leaderboard thumb={thumb} />;
}
`,"./mobile/LiquidGlass.css":`/* WSDS 0.3.0 semantic.material.* 값을 CSS 변수로 받는다. 라이트 4종 기준값, 불투명 테마는 1·0. */
.lg-root {
  --lg-op: 0.62; /* material.glass-regular-opacity */
  --lg-clear-op: 0.14; /* material.glass-clear-opacity */
  --lg-blur: 16px; /* material.glass-blur */
  --lg-sat: 1.8; /* material.glass-saturation */
  --lg-hi: 0.55; /* material.glass-highlight-opacity */
  --lg-dim: 0.35; /* material.media-dim-opacity */
  --lg-edge: 28px; /* material.scroll-edge-height */
  position: relative; height: 100%; overflow: hidden; background: var(--ws-bg); color: var(--ws-on);
}
.lg-root *, .lg-root *::before, .lg-root *::after { box-sizing: border-box; }
.lg-root button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; }
[data-theme='dark'] .lg-root { --lg-op: 0.48; --lg-blur: 20px; --lg-hi: 0.18; } /* military-dark 값 */
/* terminal-dark·e-ink·고대비 테마는 --lg-op 1, --lg-blur 0 으로 덮어써 불투명이 된다. */

.lg-glass {
  background: color-mix(in srgb, var(--ws-surface) calc(var(--lg-op) * 100%), transparent);
  -webkit-backdrop-filter: blur(var(--lg-blur)) saturate(var(--lg-sat));
  backdrop-filter: blur(var(--lg-blur)) saturate(var(--lg-sat));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / var(--lg-hi)), 0 0 0 1px var(--ws-outline-variant), 0 8px 24px rgb(0 0 0 / 0.14);
  border-radius: 999px;
}
.lg-glass.is-clear { background: color-mix(in srgb, #fff calc(var(--lg-clear-op) * 100%), transparent); color: #fff; }
.lg-glass.is-opaque { background: var(--ws-surface); -webkit-backdrop-filter: none; backdrop-filter: none; }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .lg-glass { background: var(--ws-surface); } }
@media (prefers-reduced-transparency: reduce) { .lg-glass { background: var(--ws-surface); -webkit-backdrop-filter: none; backdrop-filter: none; } }
@media (prefers-contrast: more) { .lg-glass { background: var(--ws-surface); box-shadow: 0 0 0 2px currentColor; } }

.lg-top { position: absolute; top: 52px; left: 12px; right: 12px; z-index: 3; display: flex; align-items: center; gap: 8px; }
.lg-top .lg-group { margin-left: auto; }
.lg-circle { display: grid; place-items: center; width: 44px; height: 44px; }
.lg-circle.is-prominent { background: var(--ws-primary); color: var(--ws-on-primary); -webkit-backdrop-filter: none; backdrop-filter: none; }
.lg-group { display: flex; height: 44px; padding: 0 4px; }
.lg-group button { display: grid; place-items: center; width: 40px; height: 44px; }
/* 스크롤 가장자리 효과: 바와 맞닿은 띠만 흐리고 옅게. 한 화면에 하나. */
.lg-edge { position: absolute; top: 0; left: 0; right: 0; height: calc(104px + var(--lg-edge)); z-index: 2; pointer-events: none;
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  -webkit-mask-image: linear-gradient(#000 calc(100% - var(--lg-edge)), transparent); mask-image: linear-gradient(#000 calc(100% - var(--lg-edge)), transparent);
  background: linear-gradient(color-mix(in srgb, var(--ws-bg) 70%, transparent), transparent); }
.lg-opaque .lg-edge { -webkit-backdrop-filter: none; backdrop-filter: none; background: var(--ws-bg); height: 104px; box-shadow: 0 1px 0 var(--ws-hairline); -webkit-mask-image: none; mask-image: none; }

.lg-content { position: absolute; inset: 0; overflow-y: auto; padding: 112px 16px 120px; display: flex; flex-direction: column; gap: 14px; }
.lg-content h2 { font-size: 28px; font-weight: 700; }
.lg-modes { display: flex; gap: 6px; flex-wrap: wrap; }
.lg-root .lg-modes button { min-height: 36px; padding: 0 14px; border-radius: 999px; background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); font-size: 14px; }
.lg-root .lg-modes button[aria-checked='true'] { background: var(--ws-on); color: var(--ws-bg); box-shadow: none; }
.lg-media { position: relative; height: 200px; border-radius: 24px; overflow: hidden; flex: none; }
.lg-media-art { position: absolute; inset: 0; background: radial-gradient(circle at 30% 30%, #fff 0 8%, transparent 30%), linear-gradient(135deg, var(--a), var(--b)); }
.lg-dim { position: absolute; inset: 0; background: rgb(0 0 0 / var(--lg-dim)); }
.lg-player { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 8px; }
.lg-player button { display: grid; place-items: center; width: 40px; height: 40px; }
.lg-track { flex: 1; height: 4px; border-radius: 2px; background: color-mix(in srgb, currentColor 25%, transparent); }
.lg-track i { display: block; height: 100%; border-radius: 2px; background: currentColor; }
.lg-tiles { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.lg-tiles li { aspect-ratio: 1; border-radius: 20px; padding: 14px; display: flex; flex-direction: column; justify-content: flex-end; color: #fff; background: linear-gradient(150deg, var(--a), var(--b)); }
.lg-tiles b { font-size: 44px; line-height: 1; }
.lg-tiles span { font-size: 14px; opacity: 0.9; }

.lg-bottom { position: absolute; left: 14px; right: 14px; bottom: 26px; z-index: 3; display: flex; align-items: center; gap: 10px; }
.lg-tabs { flex: 1; display: flex; height: 62px; padding: 4px; }
.lg-tabs button { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 999px; font-size: 10px; font-weight: 600; color: var(--ws-on-variant); }
.lg-tabs button[aria-current='page'] { color: var(--ws-primary); background: color-mix(in srgb, var(--ws-on) 8%, transparent); }
.lg-search { width: 62px; height: 62px; }
.lg-root :focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; }
`,"./mobile/LiquidGlass.tsx":`import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './LiquidGlass.css';

type Mode = 'regular' | 'clear' | 'opaque';
const MODES: { value: Mode; label: string }[] = [
  { value: 'regular', label: 'Regular' },
  { value: 'clear', label: 'Clear' },
  { value: 'opaque', label: '투명도 줄이기' },
];
const TABS: { icon: IconName; label: string }[] = [
  { icon: 'home', label: '홈' },
  { icon: 'menu_book', label: '학습' },
  { icon: 'timeline', label: '기록' },
  { icon: 'settings', label: '설정' },
];
/** 사진 대신 쓰는 색면. 유리 뒤로 색이 지나가는 모습을 보여 준다. */
const TILES = [
  ['#f97316', '#db2777'],
  ['#0ea5e9', '#6366f1'],
  ['#22c55e', '#0d9488'],
  ['#eab308', '#ef4444'],
  ['#a855f7', '#ec4899'],
  ['#14b8a6', '#3b82f6'],
];

/**
 * Liquid Glass 스타일(WSDS 0.3.0 semantic.material.*). 기능 층(툴바·탭 막대)만 유리, 콘텐츠는 불투명.
 * regular 기본, clear는 미디어 위에서만(밝으면 35% 어둡게), 투명도 줄이기·e-ink·고대비는 불투명.
 */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [mode, setMode] = useState<Mode>('regular');
  const [tab, setTab] = useState(0);
  const [saved, setSaved] = useState(false);
  const [playing, setPlaying] = useState(!thumb);
  const glass = mode === 'opaque' ? 'lg-glass is-opaque' : 'lg-glass';

  return (
    <div className={\`lg-root lg-\${mode}\`}>
      <header className="lg-top">
        <button type="button" className={\`\${glass} lg-circle\`} aria-label="뒤로">
          <Icon name="chevron_left" size={24} />
        </button>
        <div className={\`\${glass} lg-group\`} role="group" aria-label="카드 동작">
          <button type="button" aria-label="공유">
            <Icon name="ios_share" size={22} />
          </button>
          <button type="button" aria-label={saved ? '북마크 해제' : '북마크'} aria-pressed={saved} onClick={() => setSaved((v) => !v)}>
            <Icon name="bookmark" size={22} filled={saved} />
          </button>
        </div>
        <button type="button" className={\`\${glass} lg-circle is-prominent\`} aria-label="완료">
          <Icon name="check" size={24} />
        </button>
      </header>
      <div className="lg-edge" aria-hidden="true" />

      <main className="lg-content">
        <h2>오늘의 한자</h2>
        <div className="lg-modes" role="radiogroup" aria-label="유리 모양">
          {MODES.map((m) => (
            <button key={m.value} type="button" role="radio" aria-checked={mode === m.value} onClick={() => setMode(m.value)}>
              {m.label}
            </button>
          ))}
        </div>

        <section className="lg-media" aria-label="발음 영상">
          <div className="lg-media-art" style={{ '--a': '#fde68a', '--b': '#f472b6' } as CSSProperties} />
          {mode === 'clear' && <div className="lg-dim" aria-hidden="true" />}
          <div className={\`\${mode === 'opaque' ? 'lg-glass is-opaque' : mode === 'clear' ? 'lg-glass is-clear' : 'lg-glass'} lg-player\`}>
            <button type="button" aria-label={playing ? '일시 정지' : '재생'} onClick={() => setPlaying((v) => !v)}>
              <Icon name={playing ? 'pause' : 'play_arrow'} size={26} filled />
            </button>
            <span className="lg-track">
              <i style={{ width: '38%' }} />
            </span>
            <button type="button" aria-label="소리">
              <Icon name="volume_up" size={22} />
            </button>
          </div>
        </section>

        <ul className="lg-tiles">
          {TILES.map(([a, b], i) => (
            <li key={i} style={{ '--a': a, '--b': b } as CSSProperties}>
              <b>{['水', '火', '木', '金', '土', '日'][i]}</b>
              <span>{['물 수', '불 화', '나무 목', '쇠 금', '흙 토', '날 일'][i]}</span>
            </li>
          ))}
        </ul>
      </main>

      <div className="lg-bottom">
        <nav className={\`\${glass} lg-tabs\`} aria-label="주 메뉴">
          {TABS.map((t, i) => (
            <button key={t.label} type="button" aria-current={tab === i ? 'page' : undefined} onClick={() => setTab(i)}>
              <Icon name={t.icon} size={24} filled={tab === i} />
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
        <button type="button" className={\`\${glass} lg-circle lg-search\`} aria-label="검색">
          <Icon name="search" size={24} />
        </button>
      </div>
    </div>
  );
}
`,"./mobile/ListItem.tsx":`import { ListItem } from '../common/Display';

/** WSDS List Item 명세의 mobile 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ListItem />;
}
`,"./mobile/ListTemplate.tsx":`import { ListTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ListTemplate thumb={thumb} />;
}
`,"./mobile/LiveActivity.css":`/*
 * 다이내믹 아일랜드 · 라이브 액티비티.
 * --la-black / --la-on 은 하드웨어 색이다: 섬은 카메라 구멍과 이어져야 하므로 테마와 상관없이 검정, 글자는 흰색.
 * 강조는 어두운 면 위에서 읽히는 --ws-inverse-primary 만 쓴다.
 * 크기는 390pt 폭 아이폰 기준: 섬 126×37(위 11), 확장은 좌우 10 여백·모서리 44.
 */
.la-root {
  --la-black: #000;
  --la-on: #fff;
  --la-on-2: rgb(255 255 255 / 0.62);
  --la-track: rgb(255 255 255 / 0.2);
  --la-accent: var(--ws-inverse-primary);
  --la-speed: var(--ws-dur-2, 240ms);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--ws-bg);
  color: var(--ws-on);
  overflow: hidden;
}
.la-root *, .la-root *::before, .la-root *::after { box-sizing: border-box; }
.la-root :is(h3, p) { margin: 0; }
.la-root button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; }
.la-root :focus-visible { outline: 2px solid var(--ws-primary); outline-offset: 2px; }

/* 상태 표시줄 — 54 높이, 시간 · 섬 · 신호/배터리 */
.la-status { position: static; flex: none; height: 54px; display: flex; align-items: center; justify-content: space-between; padding: 0 30px 0 34px; font-size: 15px; font-weight: 600; z-index: 10; }
.la-time { font-variant-numeric: tabular-nums; }
.la-sys { display: flex; align-items: center; gap: 6px; }
.la-signal { width: 17px; height: 11px; background: linear-gradient(90deg, currentColor 0 3px, transparent 3px 5px, currentColor 5px 8px, transparent 8px 10px, currentColor 10px 13px, transparent 13px 15px, currentColor 15px 17px); -webkit-mask: linear-gradient(to top right, #000 50%, transparent 50%); mask: linear-gradient(to top right, #000 50%, transparent 50%); }
.la-battery { position: relative; width: 25px; height: 12px; border: 1.5px solid currentColor; border-radius: 4px; opacity: 0.9; }
.la-battery::before { content: ''; position: absolute; inset: 1.5px 6px 1.5px 1.5px; background: currentColor; border-radius: 1.5px; }

/* 섬 — 모양만 바뀌고 자리는 그대로(가운데 위). 크기 변화는 스프링처럼 부드럽게. */
.la-root .la-island {
  position: absolute; top: 11px; left: 50%; transform: translateX(-50%);
  width: 126px; height: 37px; border-radius: 19px;
  display: flex; align-items: center; justify-content: space-between; padding: 0 10px;
  background: var(--la-black); color: var(--la-on);
  box-shadow: 0 0 0 0.5px rgb(255 255 255 / 0.06);
  transition: width var(--la-speed) cubic-bezier(0.3, 1.3, 0.5, 1), height var(--la-speed) cubic-bezier(0.3, 1.3, 0.5, 1), border-radius var(--la-speed) ease, left var(--la-speed) ease;
  overflow: hidden;
}
.la-island.is-compact { width: 206px; }
.la-island.is-minimal { width: 160px; left: calc(50% - 22px); justify-content: flex-start; }
.la-island.is-detached { left: calc(50% + 81px); width: 37px; padding: 0; justify-content: center; }
.la-island.is-expanded { top: 11px; width: calc(100% - 20px); height: auto; min-height: 37px; border-radius: 44px; padding: 18px 22px 20px; display: block; }
.la-lead, .la-trail { display: inline-flex; align-items: center; gap: 6px; color: var(--la-accent); animation: la-fade var(--la-speed) ease both; }
.la-trail { margin-left: auto; }
.la-num { font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--la-accent); letter-spacing: -0.2px; }
.la-ring circle { fill: none; stroke-width: 3; stroke: var(--la-track); }
.la-ring circle + circle { stroke: var(--la-accent); stroke-linecap: round; transform: rotate(-90deg); transform-origin: center; transition: stroke-dashoffset var(--la-speed) ease; }
.la-bar { display: block; height: 6px; border-radius: 3px; background: var(--la-track); overflow: hidden; }
.la-bar i { display: block; height: 100%; border-radius: inherit; background: var(--la-accent); transition: width var(--la-speed) ease; }

.la-root .la-hit { position: absolute; inset: 0; border-radius: inherit; }
.la-root .la-hit:focus-visible { outline-offset: 3px; }
.la-root .la-scrim { position: absolute; inset: 0; z-index: 9; cursor: default; }
.la-status .la-island { z-index: 10; }

/* 확장 — 앞(아이콘) · 가운데(제목) · 뒤(값), 아래 줄에 진행과 버튼 */
.la-expanded { display: flex; flex-direction: column; gap: 14px; text-align: left; animation: la-fade var(--la-speed) ease 80ms both; }
.la-ex-top { display: flex; align-items: center; gap: 12px; }
.la-ex-icon { display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: 50%; background: rgb(255 255 255 / 0.12); color: var(--la-accent); }
.la-ex-title { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.la-ex-title b { font-size: 15px; font-weight: 600; }
.la-ex-title small { font-size: 13px; color: var(--la-on-2); }
.la-ex-value { font-size: 30px; font-weight: 500; letter-spacing: -0.6px; font-variant-numeric: tabular-nums; color: var(--la-accent); }
.la-actions { display: flex; gap: 10px; }
.la-root .la-pill { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 44px; border-radius: 22px; font-size: 15px; font-weight: 600; background: rgb(255 255 255 / 0.14); color: var(--la-on); }
.la-root .la-pill.is-accent { background: var(--la-accent); color: var(--la-black); }
.la-root .la-pill.is-round { flex: none; width: 44px; padding: 0; }

/* 섬 아래 앱 화면(배경 역할) */
.la-app { flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 12px 16px 32px; }
.la-app h3 { font-size: 28px; font-weight: 700; letter-spacing: -0.5px; padding: 8px 4px 4px; }
.la-app-card { display: flex; align-items: center; gap: 16px; padding: 16px; border-radius: 16px; background: var(--ws-surface); }
.la-app-card > span { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 14px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); font-size: 30px; }
.la-app-card div { display: flex; flex-direction: column; }
.la-app-card small, .la-note { color: var(--ws-on-variant); font-size: 14px; }
.la-note { padding: 0 4px; line-height: 1.6; }
.la-controls { display: flex; flex-wrap: wrap; gap: 8px; }
.la-root .la-chip { min-height: 40px; padding: 0 16px; border-radius: 20px; background: var(--ws-surface); box-shadow: inset 0 0 0 1px var(--ws-outline-variant); font-size: 14px; }
.la-root .la-chip[aria-pressed='true'] { background: var(--ws-primary-container); color: var(--ws-on-primary-container); box-shadow: none; font-weight: 600; }

/* 잠금 화면 */
.la-lock { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 4px 12px 40px; color: #fff; background: linear-gradient(170deg, color-mix(in srgb, var(--ws-primary) 70%, #000), color-mix(in srgb, var(--ws-primary) 25%, #000)); }
.la-root.is-lock { background: color-mix(in srgb, var(--ws-primary) 70%, #000); color: #fff; }
.la-lock-date { margin-top: 8px; font-size: 17px; font-weight: 600; opacity: 0.85; }
.la-lock-time { font-size: 92px; font-weight: 600; line-height: 1; letter-spacing: -3px; margin: 4px 0 auto; }
.la-card { align-self: stretch; display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 22px; background: color-mix(in srgb, var(--ws-surface) 90%, transparent); color: var(--ws-on); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); }
.la-card-top { display: flex; align-items: center; gap: 12px; }
.la-card-icon { display: grid; place-items: center; flex: none; width: 40px; height: 40px; border-radius: 12px; background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.la-card-title { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.la-card-title b { font-size: 15px; }
.la-card-title small { font-size: 13px; color: var(--ws-on-variant); }
.la-card-value { font-size: 26px; font-weight: 600; letter-spacing: -0.5px; font-variant-numeric: tabular-nums; color: var(--ws-primary); }
.la-card .la-bar { background: var(--ws-outline-variant); }
.la-card .la-bar i { background: var(--ws-primary); }
.la-root .la-card .la-pill { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.la-root .la-card .la-pill.is-accent { background: var(--ws-primary); color: var(--ws-on-primary); }
.la-card-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--ws-on-variant); }

@keyframes la-fade { from { opacity: 0; transform: scale(0.92); } }
@media (prefers-reduced-motion: reduce) {
  .la-root .la-island, .la-lead, .la-trail, .la-expanded, .la-bar i, .la-ring circle { transition: none; animation: none; }
}
`,"./mobile/LiveActivity.tsx":`import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './LiveActivity.css';

/*
 * 다이내믹 아일랜드 · 라이브 액티비티(iOS 16.1+, 아이폰 14 Pro 이후).
 * 섬은 카메라 구멍을 감싸므로 테마와 상관없이 항상 검정이다. 안쪽 강조색만 --ws-inverse-primary 를 쓴다.
 * 실제 앱에서는 ActivityKit + SwiftUI 위젯 확장으로 그린다. Flutter 화면 안에서 그리는 것이 아니다.
 */

export type ActivityKind = 'timer' | 'download' | 'review';
export type Activity = {
  kind: ActivityKind;
  icon: IconName;
  /** 확장·잠금 화면 제목 */
  title: string;
  /** 확장·잠금 화면 보조 문구 */
  detail: string;
  /** 0~1 */
  progress: number;
  /** 컴팩트 뒤쪽에 보일 짧은 값 */
  value: string;
  /** 화면 읽기 프로그램에 읽힐 한 문장 */
  label: string;
};

export function clock(sec: number) {
  const s = Math.max(0, sec);
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

/** 1초마다 줄어드는 타이머. 축소 미리보기에서는 멈춘다. */
export function useCountdown(start: number, running: boolean) {
  const [left, setLeft] = useState(start);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  return [left, setLeft] as const;
}

const TIMER_TOTAL = 25 * 60;
export function activityOf(kind: ActivityKind, timerLeft = 24 * 60 + 13): Activity {
  if (kind === 'timer')
    return {
      kind,
      icon: 'timer',
      title: '집중 학습',
      detail: '3세트 중 2세트',
      progress: 1 - timerLeft / TIMER_TOTAL,
      value: clock(timerLeft),
      label: \`집중 학습 타이머, \${Math.floor(timerLeft / 60)}분 \${timerLeft % 60}초 남음\`,
    };
  if (kind === 'download')
    return { kind, icon: 'download', title: '단어장 받는 중', detail: 'JLPT N3 · 1,200자', progress: 0.64, value: '64%', label: '단어장 받는 중, 64퍼센트' };
  return {
    kind,
    icon: 'local_fire_department',
    title: '오늘 복습',
    detail: '12일 연속 학습 중',
    progress: 18 / 30,
    value: '18/30',
    label: '오늘 복습 30장 중 18장 완료',
  };
}

/** 작은 진행 고리. 컴팩트·최소 모양의 뒤쪽 값으로 쓴다. */
export function Ring({ value, size = 22 }: { value: number; size?: number }) {
  const r = (size - 4) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg className="la-ring" width={size} height={size} viewBox={\`0 0 \${size} \${size}\`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} />
      <circle cx={size / 2} cy={size / 2} r={r} strokeDasharray={c} strokeDashoffset={c * (1 - value)} />
    </svg>
  );
}

export function Bar({ value }: { value: number }) {
  return (
    <span className="la-bar" aria-hidden="true">
      <i style={{ width: \`\${Math.round(value * 100)}%\` }} />
    </span>
  );
}

/** 컴팩트 뒤쪽: 타이머는 숫자, 나머지는 진행 고리. */
function Trailing({ a }: { a: Activity }) {
  return a.kind === 'download' ? <Ring value={a.progress} /> : <b className="la-num">{a.value}</b>;
}

export type IslandMode = 'idle' | 'compact' | 'expanded';

/** 상태 표시줄 + 섬. 섬은 컴팩트 ↔ 확장으로 모양이 바뀐다. 두 번째 활동이 있으면 최소 모양 둘로 나뉜다. */
export function IslandBar({
  mode,
  activity,
  second,
  onToggle,
  expanded,
}: {
  mode: IslandMode;
  activity?: Activity;
  /** 두 번째 활동. 있으면 둘 다 최소 모양이 된다. */
  second?: Activity;
  onToggle?: () => void;
  /** 확장 모양 안쪽(제목 줄 아래). */
  expanded?: ReactNode;
}) {
  const split = !!second && mode !== 'expanded';
  const cls = \`la-island is-\${split ? 'minimal' : mode}\`;
  const body =
    mode === 'idle' || !activity ? null : split ? (
      <span className="la-lead">
        <Icon name={activity.icon} size={18} />
      </span>
    ) : mode === 'compact' ? (
      <>
        <span className="la-lead">
          <Icon name={activity.icon} size={18} />
        </span>
        <span className="la-trail">
          <Trailing a={activity} />
        </span>
      </>
    ) : (
      <div className="la-expanded">
        <div className="la-ex-top">
          <span className="la-ex-icon">
            <Icon name={activity.icon} size={22} />
          </span>
          <span className="la-ex-title">
            <b>{activity.title}</b>
            <small>{activity.detail}</small>
          </span>
          <b className="la-ex-value">{activity.value}</b>
        </div>
        {expanded}
      </div>
    );
  return (
    <div className="la-status">
      <span className="la-time" aria-hidden="true">
        9:41
      </span>
      {activity && onToggle && mode === 'expanded' && <button type="button" className="la-scrim" aria-label="확장 닫기" onClick={onToggle} />}
      <div
        className={cls}
        role={activity ? (mode === 'expanded' ? 'group' : 'status') : undefined}
        aria-label={activity?.label}
        onKeyDown={mode === 'expanded' && onToggle ? (e) => e.key === 'Escape' && onToggle() : undefined}
      >
        {body}
        {activity && onToggle && mode === 'compact' && !split && (
          <button type="button" className="la-hit" aria-expanded={false} aria-label={\`\${activity.title} 펼치기\`} onClick={onToggle} />
        )}
      </div>
      {split && second && (
        <div className="la-island is-detached" role="status" aria-label={second.label}>
          {second.kind === 'timer' ? <Icon name={second.icon} size={18} /> : <Ring value={second.progress} size={24} />}
        </div>
      )}
      <span className="la-sys" aria-hidden="true">
        <i className="la-signal" />
        <i className="la-battery" />
      </span>
    </div>
  );
}

/** 섬 아래 앱 화면 자리. 섬이 앱 위에 떠 있는 모습을 보이기 위한 배경이다. */
export function AppBackdrop({ children }: { children?: ReactNode }) {
  return (
    <div className="la-app">
      <h3>오늘의 학습</h3>
      <div className="la-app-card">
        <span>海</span>
        <div>
          <b>바다 해</b>
          <small>N4 · 음 カイ · 훈 うみ</small>
        </div>
      </div>
      <div className="la-app-card">
        <span>空</span>
        <div>
          <b>빌 공 · 하늘 공</b>
          <small>N4 · 음 クウ · 훈 そら</small>
        </div>
      </div>
      {children}
    </div>
  );
}
`,"./mobile/LoadPager.tsx":`import { Pagination } from '../common/Structure';

/** WSDS 0.1.7 명세의 mobile 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Pagination simple />;
}
`,"./mobile/LockLiveActivity.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import { Bar, IslandBar } from './LiveActivity';

/** 잠금 화면 라이브 액티비티: 알림 목록 위 카드. 제목·큰 값·진행·버튼 하나. 높이 160pt 이하. */
export function Demo() {
  const [done, setDone] = useState(18);
  const total = 30;
  return (
    <div className="la-root is-lock">
      <IslandBar mode="idle" />
      <div className="la-lock">
        <span className="la-lock-date">12월 21일 월요일</span>
        <span className="la-lock-time" aria-hidden="true">
          9:41
        </span>
        <section className="la-card" aria-label="칸지결 라이브 액티비티">
          <div className="la-card-top">
            <span className="la-card-icon">
              <Icon name="local_fire_department" size={22} filled />
            </span>
            <span className="la-card-title">
              <b>오늘 복습</b>
              <small>12일 연속 학습 중</small>
            </span>
            <b className="la-card-value" aria-live="polite">
              {done}/{total}
            </b>
          </div>
          <Bar value={done / total} />
          <div className="la-card-meta">
            <span>남은 카드 {total - done}장</span>
            <span>약 {Math.ceil((total - done) * 0.5)}분</span>
          </div>
          <div className="la-actions">
            <button type="button" className="la-pill is-accent" onClick={() => setDone((v) => Math.min(total, v + 1))} disabled={done === total}>
              <Icon name="check" size={20} />
              {done === total ? '오늘 완료' : '한 장 외웠어요'}
            </button>
            <button type="button" className="la-pill is-round" aria-label="앱에서 이어서 학습">
              <Icon name="menu_book" size={20} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
`,"./mobile/LongPressMenu.tsx":`import { ContextMenu } from '../common/Extras';

/** WSDS 0.1.9 명세의 mobile 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ContextMenu touch />;
}
`,"./mobile/MailComposer.tsx":`import { MailComposer } from '../common/Comms';

/** WSDS 1.4.0 Mail composer 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailComposer thumb={thumb} />;
}
`,"./mobile/MailList.tsx":`import { MailList } from '../common/Comms';

/** WSDS 1.4.0 Mail list 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailList thumb={thumb} />;
}
`,"./mobile/MailView.tsx":`import { MailView } from '../common/Comms';

/** WSDS 1.4.0 Mail view 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailView thumb={thumb} />;
}
`,"./mobile/MapView.tsx":`import { MapView } from '../common/Life';

/** WSDS 1.4.0 Map view 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MapView thumb={thumb} />;
}
`,"./mobile/MatchPairs.tsx":`import { MatchPairs } from '../common/Learn';

/** WSDS 1.3.0 Match pairs 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MatchPairs thumb={thumb} />;
}
`,"./mobile/MessageComposer.tsx":`import { MessageComposer } from '../common/Comms';

/** WSDS 1.4.0 Message composer 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MessageComposer thumb={thumb} />;
}
`,"./mobile/Minimap.tsx":`import { Minimap } from '../common/Learn';

/** WSDS 1.3.0 Minimap 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Minimap thumb={thumb} />;
}
`,"./mobile/OnboardingTemplate.tsx":`import { OnboardingTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OnboardingTemplate thumb={thumb} />;
}
`,"./mobile/OrderTracker.tsx":`import { OrderTracker } from '../common/Work';

/** WSDS 1.3.0 Order tracker 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderTracker thumb={thumb} />;
}
`,"./mobile/OrgChart.tsx":`import { OrgChart } from '../common/Biz';

/** WSDS 1.5.0 Organization chart 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrgChart thumb={thumb} />;
}
`,"./mobile/Otp.css":`.wm-otp-sample input {
  font: 24px monospace;
  letter-spacing: 12px;
  width: 190px;
}
`,"./mobile/Otp.tsx":`import { useState } from 'react';
import '../patterns.css';
import './Otp.css';
export function Otp({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [v, set] = useState('');
  return (
    <div className="ws-pattern wm-otp-sample" onChange={onChange}>
      <label>
        인증번호
        <input
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="000000"
          value={v}
          onChange={(e) => set(e.target.value.replace(/\\D/g, '').slice(0, 6))}
        />
      </label>
      <output>{v.length}/6</output>
    </div>
  );
}
export { Otp as Demo };
`,"./mobile/PasswordField.tsx":`import { PasswordField } from '../common/Plus';

/** WSDS 1.2.0 Password field 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PasswordField thumb={thumb} />;
}
`,"./mobile/PermissionMatrix.tsx":`import { PermissionMatrix } from '../common/Biz';

/** WSDS 1.5.0 Permission matrix 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PermissionMatrix thumb={thumb} />;
}
`,"./mobile/Picker.tsx":`import { Picker } from '../common/Selection';

/** WSDS Select · Picker 명세의 mobile 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Picker thumb={thumb} sheet />;
}
`,"./mobile/PivotTable.tsx":`import { PivotTable } from '../common/BizData';

/** WSDS 1.5.0 Pivot table 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PivotTable thumb={thumb} />;
}
`,"./mobile/PlanPicker.tsx":`import { PlanPicker } from '../common/Plus';

/** WSDS 1.2.0 Plan picker 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlanPicker thumb={thumb} />;
}
`,"./mobile/Poll.tsx":`import { Poll } from '../common/Life';

/** WSDS 1.4.0 Poll 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Poll thumb={thumb} />;
}
`,"./mobile/PurchaseTemplate.tsx":`import { PurchaseTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PurchaseTemplate thumb={thumb} />;
}
`,"./mobile/QrScanner.tsx":`import { QrScanner } from '../common/Life';

/** WSDS 1.4.0 QR scanner 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QrScanner thumb={thumb} />;
}
`,"./mobile/QueryBuilder.tsx":`import { QueryBuilder } from '../common/BizData';

/** WSDS 1.5.0 Query builder 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QueryBuilder thumb={thumb} />;
}
`,"./mobile/QuestTracker.tsx":`import { QuestTracker } from '../common/Game';

/** WSDS 1.2.0 Quest tracker 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QuestTracker thumb={thumb} />;
}
`,"./mobile/QuizQuestion.tsx":`import { QuizQuestion } from '../common/Learn';

/** WSDS 1.3.0 Quiz question 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QuizQuestion thumb={thumb} />;
}
`,"./mobile/RangeSlider.tsx":`import { RangeSlider } from '../common/Plus';

/** WSDS 1.2.0 Range slider 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RangeSlider thumb={thumb} />;
}
`,"./mobile/Rating.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Rating({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [n, set] = useState(4);
  return (
    <div className="ws-pattern wm-rating-sample" onChange={onChange}>
      <nav>
        {[1, 2, 3, 4, 5].map((i) => (
          <button aria-label={i + '점'} key={i} onClick={() => set(i)}>
            {n >= i ? '★' : '☆'}
          </button>
        ))}
      </nav>
      <output>{n}점</output>
      <label>
        <input type="checkbox" />
        설명이 쉬워요
      </label>
      <label>
        <input type="checkbox" />
        예문이 유용해요
      </label>
    </div>
  );
}
export { Rating as Demo };
`,"./mobile/ReactionBar.tsx":`import { ReactionBar } from '../common/Plus';

/** WSDS 1.2.0 Reaction bar 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReactionBar thumb={thumb} />;
}
`,"./mobile/Receipt.tsx":`import { Receipt } from '../common/Work';

/** WSDS 1.3.0 Receipt 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Receipt thumb={thumb} />;
}
`,"./mobile/RecentSearch.tsx":`import { useState } from 'react';
import '../patterns.css';
export function RecentSearch({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [q, write] = useState('');
  const [list, set] = useState(['山', '바다']);
  return (
    <div className="ws-pattern wm-recent-search-sample" onChange={onChange}>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          const term = q.trim();
          if (term) set([term, ...list.filter((x) => x !== term)].slice(0, 5));
        }}
      >
        <input type="search" aria-label="한자" value={q} onChange={(e) => write(e.target.value)} />
        <button>검색</button>
      </form>
      <strong>최근 검색어</strong>
      <div className="row">
        {list.map((x) => (
          <button key={x} onClick={() => write(x)}>
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
export { RecentSearch as Demo };
`,"./mobile/ReorderList.tsx":`import { ReorderList } from '../common/Plus';

/** WSDS 1.2.0 Reorder list 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReorderList thumb={thumb} />;
}
`,"./mobile/ResourceBar.tsx":`import { ResourceBar } from '../common/Game';

/** WSDS 1.2.0 Resource bar 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ResourceBar thumb={thumb} />;
}
`,"./mobile/RewardPopup.tsx":`import { RewardPopup } from '../common/Game';

/** WSDS 1.2.0 Reward popup 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RewardPopup thumb={thumb} />;
}
`,"./mobile/RichTextEditor.tsx":`import { RichTextEditor } from '../common/Life';

/** WSDS 1.4.0 Rich text editor 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RichTextEditor thumb={thumb} />;
}
`,"./mobile/RoomBooking.tsx":`import { RoomBooking } from '../common/BizData';

/** WSDS 1.5.0 Resource booking 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomBooking thumb={thumb} />;
}
`,"./mobile/SearchTemplate.tsx":`import { SearchTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SearchTemplate thumb={thumb} />;
}
`,"./mobile/SeasonPass.tsx":`import { SeasonPass } from '../common/Battle';

/** WSDS 1.4.0 Season pass 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeasonPass thumb={thumb} />;
}
`,"./mobile/SeatPicker.tsx":`import { SeatPicker } from '../common/Life';

/** WSDS 1.4.0 Seat picker 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatPicker thumb={thumb} />;
}
`,"./mobile/SegmentedControl.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '훈음', content: '水 물 수' },
  { label: '부수', content: '水 · 4획' },
  { label: '예문', content: '水泳 수영' },
];
export function SegmentedControl({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wm-segmented-control-sample" options={options} onChange={onChange} />;
}
export { SegmentedControl as Demo };
`,"./mobile/SettingsTemplate.tsx":`import { SettingsTemplate } from '../common/Settings';

/** WSDS 0.1.8 설정 템플릿의 mobile 예제. 동작은 common/Settings.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SettingsTemplate thumb={thumb} />;
}
`,"./mobile/ShopGrid.tsx":`import { ShopGrid } from '../common/Battle';

/** WSDS 1.4.0 Shop grid 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShopGrid thumb={thumb} />;
}
`,"./mobile/SignaturePad.tsx":`import { SignaturePad } from '../common/Work';

/** WSDS 1.3.0 Signature pad 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignaturePad thumb={thumb} />;
}
`,"./mobile/Skeleton.css":`.wm-skeleton-sample article div {
  width: 65%;
  height: 24px;
  background: var(--ws-surface-high);
  border-radius: 8px;
}
`,"./mobile/Skeleton.tsx":`import { useState } from 'react';
import '../patterns.css';
import './Skeleton.css';
export function Skeleton() {
  const [busy, set] = useState(true);
  return (
    <div className="ws-pattern wm-skeleton-sample">
      <article aria-busy={busy}>{busy ? <div aria-label="불러오는 중" /> : '山　산 산'}</article>
      <button onClick={() => set(!busy)}>{busy ? '불러오기 완료' : '다시 로드'}</button>
    </div>
  );
}
export { Skeleton as Demo };
`,"./mobile/SkillSlot.tsx":`import { SkillSlot } from '../common/Game';

/** WSDS 1.2.0 Skill slot 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkillSlot thumb={thumb} />;
}
`,"./mobile/SkillTree.tsx":`import { SkillTree } from '../common/Learn';

/** WSDS 1.3.0 Skill tree 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkillTree thumb={thumb} />;
}
`,"./mobile/Slider.tsx":`import { Slider } from '../common/Selection';

/** WSDS Slider 명세의 mobile 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Slider />;
}
`,"./mobile/Snackbar.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Snackbar({ thumb = false }: { thumb?: boolean } = {}) {
  const [removed, set] = useState(thumb);
  return (
    <div className="ws-pattern wm-snackbar-sample">
      {removed ? (
        <div className="toast row" role="status">
          삭제했어요.<button onClick={() => set(false)}>실행 취소</button>
        </div>
      ) : (
        <article className="row">
          海 바다 해<button onClick={() => set(true)}>삭제</button>
        </article>
      )}
    </div>
  );
}
export { Snackbar as Demo };
`,"./mobile/SpeedDial.tsx":`import { SpeedDial } from '../common/Plus';

/** WSDS 1.2.0 Speed dial 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpeedDial thumb={thumb} />;
}
`,"./mobile/StageMap.tsx":`import { StageMap } from '../common/Game';

/** WSDS 1.2.0 Stage map 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StageMap thumb={thumb} />;
}
`,"./mobile/StatTile.tsx":`import { StatTile } from '../common/Plus';

/** WSDS 1.2.0 Stat tile 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatTile thumb={thumb} />;
}
`,"./mobile/StatsTemplate.tsx":`import { StatsTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatsTemplate thumb={thumb} />;
}
`,"./mobile/StatusBoard.tsx":`import { StatusBoard } from '../common/Dash';

/** WSDS 1.4.0 Status board 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatusBoard thumb={thumb} />;
}
`,"./mobile/Stepper.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function Stepper() {
  const [n, set] = useState(10);
  return (
    <div className="ws-pattern wm-stepper-sample">
      <h3>하루 학습량</h3>
      <div className="row">
        <button aria-label="한 자 줄이기" disabled={n === 1} onClick={() => set(n - 1)}>
          <Icon name="remove" size={24} />
        </button>
        <output>{n}자</output>
        <button aria-label="한 자 늘리기" disabled={n === 20} onClick={() => set(n + 1)}>
          <Icon name="add" size={24} />
        </button>
      </div>
    </div>
  );
}
export { Stepper as Demo };
`,"./mobile/StickyAction.tsx":`import { useState } from 'react';
import '../patterns.css';
export function StickyAction() {
  const [active, start] = useState(false);
  return (
    <div className="ws-pattern wm-sticky-action-sample">
      <div style={{ overflow: 'auto' }}>
        {[...'山川草木日月火水木金土'].map((x, i) => (
          <article key={i}>
            {i + 1}　{x}
          </article>
        ))}
      </div>
      <button className="primary" onClick={() => start(!active)}>
        {active ? '학습 끝내기' : '학습 시작'}
      </button>
    </div>
  );
}
export { StickyAction as Demo };
`,"./mobile/StoryViewer.tsx":`import { StoryViewer } from '../common/Life';

/** WSDS 1.4.0 Story viewer 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StoryViewer thumb={thumb} />;
}
`,"./mobile/StrokeWriter.tsx":`import { StrokeWriter } from '../common/Learn';

/** WSDS 1.3.0 Stroke writer 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StrokeWriter thumb={thumb} />;
}
`,"./mobile/SwipeAction.tsx":`import { useState, useRef } from 'react';
import '../patterns.css';
export function SwipeAction({ thumb = false }: { thumb?: boolean } = {}) {
  const start = useRef(0);
  const [open, set] = useState(thumb);
  const [removed, remove] = useState(false);
  return (
    <div className="ws-pattern wm-swipe-action-sample">
      {removed ? (
        <button onClick={() => remove(false)}>삭제 취소</button>
      ) : (
        <article
          className="row"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={(e) => {
            if ((e.target as Element).closest('button')) return;
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            if (Math.abs(start.current - e.clientX) > 48) set(start.current > e.clientX);
          }}
        >
          海 바다 해
          <button aria-expanded={open} onClick={() => set(!open)}>
            더보기
          </button>
          {open && <button onClick={() => remove(true)}>삭제</button>}
        </article>
      )}
    </div>
  );
}
export { SwipeAction as Demo };
`,"./mobile/TableOfContents.tsx":`import { TableOfContents } from '../common/Toc';

/** WSDS 0.3.4 Table of contents의 mobile 예제. 모든 플랫폼이 common/Toc.tsx 하나를 쓴다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableOfContents wide={false} thumb={thumb} />;
}
`,"./mobile/TagInput.tsx":`import { TagInput } from '../common/Structure';

/** WSDS 0.1.7 명세의 mobile 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <TagInput />;
}
`,"./mobile/TextField.tsx":`import { useState } from 'react';
import '../patterns.css';
export function TextField({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [v, set] = useState('오늘의 한자');
  return (
    <div className="ws-pattern wm-text-field-sample" onChange={onChange}>
      <label>
        단어장 이름
        <input maxLength={20} value={v} onChange={(e) => set(e.target.value)} />
      </label>
      <output>{20 - v.length}자 남음</output>
    </div>
  );
}
export { TextField as Demo };
`,"./mobile/ThreadPanel.tsx":`import { ThreadPanel } from '../common/Comms';

/** WSDS 1.4.0 Thread panel 명세의 mobile 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ThreadPanel thumb={thumb} />;
}
`,"./mobile/TimePicker.tsx":`import { TimePicker } from '../common/Life';

/** WSDS 1.4.0 Time picker 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimePicker thumb={thumb} />;
}
`,"./mobile/Timeline.tsx":`import { Timeline } from '../common/Work';

/** WSDS 1.3.0 Timeline 명세의 mobile 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timeline thumb={thumb} />;
}
`,"./mobile/Timer.tsx":`import { Timer } from '../common/Plus';

/** WSDS 1.2.0 Timer 명세의 mobile 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timer thumb={thumb} />;
}
`,"./mobile/Timesheet.tsx":`import { Timesheet } from '../common/BizData';

/** WSDS 1.5.0 Timesheet 명세의 mobile 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timesheet thumb={thumb} />;
}
`,"./mobile/Toast.tsx":`import { useState, useEffect } from 'react';
import '../patterns.css';
export function Toast({ thumb = false }: { thumb?: boolean } = {}) {
  const [stamp, set] = useState(thumb ? 1 : 0);
  useEffect(() => {
    if (!stamp || thumb) return;
    const timer = setTimeout(() => set(0), 2000);
    return () => clearTimeout(timer);
  }, [stamp, thumb]);
  return (
    <div className="ws-pattern wm-toast-sample">
      <button className="primary" onClick={() => set(Date.now())}>
        북마크 저장
      </button>
      {stamp > 0 && (
        <div className="toast" role="status">
          저장했어요.
        </div>
      )}
    </div>
  );
}
export { Toast as Demo };
`,"./mobile/ToggleSwitch.tsx":`import { useState } from 'react';
import '../patterns.css';
export function ToggleSwitch() {
  const [on, set] = useState(true);
  return (
    <div className="ws-pattern wm-toggle-switch-sample">
      <article className="row">
        학습 알림
        <button role="switch" aria-checked={on} onClick={() => set(!on)}>
          {on ? '켜짐 ●' : '○ 꺼짐'}
        </button>
      </article>
    </div>
  );
}
export { ToggleSwitch as Demo };
`,"./mobile/TokenKit.tsx":`import { TokenKit } from '../common/Foundations';

/** WSDS 0.2.0 토큰 킷의 mobile 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenKit thumb={thumb} />;
}
`,"./mobile/TopTabs.tsx":`import { Tabs } from '../common/Navigation';

/** WSDS Tabs 명세의 mobile 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Tabs />;
}
`,"./mobile/TurnOrder.tsx":`import { TurnOrder } from '../common/Battle';

/** WSDS 1.4.0 Turn order 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TurnOrder thumb={thumb} />;
}
`,"./mobile/VersionCompare.tsx":`import { VersionCompare } from '../common/Biz';

/** WSDS 1.5.0 Version compare 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VersionCompare thumb={thumb} />;
}
`,"./mobile/VideoPlayer.tsx":`import { VideoPlayer } from '../common/Life';

/** WSDS 1.4.0 Video player 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VideoPlayer thumb={thumb} />;
}
`,"./mobile/VirtualJoystick.tsx":`import { VirtualJoystick } from '../common/Game';

/** WSDS 1.2.0 Virtual joystick 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VirtualJoystick thumb={thumb} />;
}
`,"./mobile/WeeklySchedule.tsx":`import { WeeklySchedule } from '../common/Life';

/** WSDS 1.4.0 Weekly schedule 명세의 mobile 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklySchedule thumb={thumb} />;
}
`,"./mobile/Wizard.tsx":`import { Wizard } from '../common/Navigation';

/** WSDS Stepper · Wizard 명세의 mobile 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Wizard thumb={thumb} compact />;
}
`,"./mobile/WorkflowBuilder.tsx":`import { WorkflowBuilder } from '../common/Biz';

/** WSDS 1.5.0 Workflow builder 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkflowBuilder thumb={thumb} />;
}
`,"./mobile/base.css":`/*
 * 모바일 바탕. 루트에 class="ws wm".
 * 기준: 390×844, 헤더 56, 아이콘 24, 터치 영역 48, 본문 여백 16.
 */
.wm {
  font-size: 16px;
  line-height: 1.6;
}

/* 버튼 — 알약 모양. is-filled 주 동작 · is-tonal 보조 · is-outline 테두리 · is-text 글자만 · is-danger 위험 */
.wm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 24px;
  border-radius: var(--ws-radius-full);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  transition: background-color var(--ws-dur-1) var(--ws-ease), box-shadow var(--ws-dur-1) var(--ws-ease);
}
.wm-btn.is-filled { background: var(--ws-primary); color: var(--ws-on-primary); }
.wm-btn.is-filled:hover { background: color-mix(in srgb, var(--ws-primary) 90%, var(--ws-on)); }
.wm-btn.is-tonal { background: var(--ws-primary-container); color: var(--ws-on-primary-container); }
.wm-btn.is-outline { box-shadow: inset 0 0 0 1px var(--ws-outline-variant); color: var(--ws-primary); }
.wm-btn.is-text { padding: 0 12px; color: var(--ws-primary); }
.wm-btn.is-outline:hover,
.wm-btn.is-text:hover { background: var(--ws-hover); }
.wm-btn.is-danger { background: var(--ws-danger); color: var(--ws-on-danger); }
.wm-btn.is-wide { width: 100%; }
.wm-btn.is-small { min-height: 40px; padding: 0 16px; font-size: 14px; }
.wm-btn:disabled { opacity: 0.38; }

/* 아이콘 버튼 — 보이는 건 24, 누르는 영역은 48 */
.wm-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: var(--ws-on);
  transition: background-color var(--ws-dur-1) var(--ws-ease);
}
.wm-icon-btn:hover { background: var(--ws-hover); }
.wm-icon-btn:active { background: var(--ws-pressed); }

/* 화면 뼈대 — 헤더 + 스크롤 본문 + 바닥 고정 영역 */
.wm-screen {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--ws-bg);
  color: var(--ws-on);
}
.wm-screen-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 16px 16px;
}
.wm-screen-body.is-flush { padding: 0; }
.wm-topbar {
  flex: none;
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 4px;
}
.wm-topbar > h2 {
  flex: 1;
  min-width: 0;
  padding: 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 400;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wm-topbar > h2:first-child { padding-left: 16px; font-weight: 700; }

/* 목록 줄 — 최소 높이 56 */
.wm-row {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: 56px;
  padding: 8px 16px;
  color: var(--ws-on);
}
.wm-row > .wm-row-text { flex: 1; min-width: 0; }
.wm-row small { display: block; font-size: 12px; line-height: 1.5; color: var(--ws-on-variant); }
.wm-row + .wm-row { border-top: 1px solid var(--ws-hairline); }
button.wm-row:hover { background: var(--ws-hover); }

/* 카드 · 소제목 · 보조 글 */
.wm-card {
  background: var(--ws-surface-low);
  border: 1px solid var(--ws-outline-variant);
  border-radius: var(--ws-radius-md);
  padding: 14px 16px;
}
.wm-section-title {
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  color: var(--ws-primary);
}
.wm-caption {
  font-size: 12px;
  line-height: 1.5;
  color: var(--ws-on-variant);
}

/* 딤 — 겹쳐 뜨는 것 뒤 */
.wm-scrim {
  position: fixed;
  inset: 0;
  z-index: var(--ws-z-overlay);
  background: var(--ws-scrim);
  animation: wm-fade var(--ws-dur-2) var(--ws-ease) both;
}
@keyframes wm-fade {
  from { opacity: 0; }
}
`,"./patterns.css":`.ws-pattern {
  --control: 40px;
  --corner: var(--ws-radius-sm);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--ws-space-3);
  padding: var(--ws-space-4);
  max-width: 100%;
  overflow: auto;
  line-height: 1.6;
}
.wm .ws-pattern {
  --control: 48px;
  --corner: var(--ws-radius-full);
  padding-bottom: 36px;
}
.wn .ws-pattern {
  --control: 32px;
  --corner: var(--ws-radius-xs);
}
.wx .ws-pattern {
  --control: 28px;
  --corner: 6px;
}
:is(.wx, .wn) .ws-pattern {
  min-height: 100%;
  justify-content: flex-start;
  background: var(--ws-bg);
}
.ws-pattern :is(.row, nav, header, footer) {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ws-pattern :is(header, footer) {
  justify-content: space-between;
  padding-block: 8px;
  border-block: 1px solid var(--ws-hairline);
}
.ws-pattern :is(.box, article, details) {
  padding: 16px;
  background: var(--ws-surface);
  border: 1px solid var(--ws-hairline);
  border-radius: var(--ws-radius-md);
  box-shadow: var(--ws-shadow-1);
}
.ws-pattern :is(button, input:not([type='radio'], [type='checkbox']), textarea) {
  border: 1px solid var(--ws-outline-variant);
  border-radius: var(--corner);
  background: var(--ws-surface);
  padding: 4px 12px;
  min-height: var(--control);
  color: var(--ws-on);
  max-width: 100%;
}
.ws-pattern label {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.ws-pattern input {
  accent-color: var(--ws-primary);
}
.ws-pattern :is(button:hover, summary:hover) {
  background: var(--ws-hover);
  cursor: pointer;
}
.ws-pattern
  :is(
    button[aria-selected='true'],
    button[aria-pressed='true'],
    button.primary,
    button[aria-current='page'],
    button[aria-checked='true']
  ) {
  background: var(--ws-primary);
  color: var(--ws-on-primary);
  border-color: transparent;
}
.ws-pattern :is(.tag, mark) {
  border-radius: var(--ws-radius-full);
  background: var(--ws-primary-container);
  color: var(--ws-on-primary-container);
  padding: 4px 10px;
  font-size: 13px;
}
.ws-pattern .shade {
  position: fixed;
  inset: 0;
  background: var(--ws-scrim);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 3;
}
.ws-pattern .shade article {
  width: min(100%, 380px);
  display: grid;
  gap: 12px;
  max-height: 100%;
  overflow: auto;
}
.ws-pattern .shade .row {
  justify-content: flex-end;
}
.ws-pattern .toast {
  background: var(--ws-inverse);
  color: var(--ws-on-inverse);
  border-radius: 12px;
  padding: 14px;
}
.ws-pattern :is(progress, meter) {
  accent-color: var(--ws-primary);
  max-width: 100%;
}
.ws-pattern .split {
  display: grid;
  grid-template-columns: minmax(110px, 1fr) 2fr;
  gap: 12px;
}
.ws-pattern .rail {
  display: grid;
  gap: 6px;
  align-content: start;
  background: var(--ws-surface-low);
  padding: 8px;
  border-radius: 8px;
}
.ws-pattern .rail button {
  text-align: left;
}
.ws-pattern .big {
  display: block;
  text-align: center;
  font-size: 44px;
  padding: 24px 0;
  color: var(--ws-primary);
}
@container ws (max-width:400px) {
  .ws-pattern .split {
    grid-template-columns: 1fr;
  }
  .ws-pattern {
    padding-inline: 10px;
  }
}
.ws-pattern nav[role='tablist'] {
  border-bottom: 1px solid var(--ws-outline-variant);
}
.ws-pattern nav[role='tablist'] button {
  background: transparent;
  color: var(--ws-on);
  border: none;
  border-radius: 0;
  border-bottom: 3px solid transparent;
}
.ws-pattern nav[role='tablist'] [aria-selected='true'] {
  color: var(--ws-primary);
  border-color: currentColor;
  font-weight: 700;
}
.ws-pattern [role='tabpanel'] {
  padding: 24px;
  border: none;
  box-shadow: none;
}
.ws-pattern button:has(> .ws-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.ws-pattern button > .ws-icon {
  display: block;
}
.ws-pattern button:disabled {
  opacity: 0.55;
}
.ws-pattern textarea {
  width: 100%;
}
.ws-pattern input[type='checkbox'],
.ws-pattern input[type='radio'] {
  width: 18px;
  height: 18px;
}

.wm.ws > .ws-pattern {
  height: 100%;
}
`,"./tokens.css":`/*
 * WhiteSheep 디자인 토큰.
 * 앱 루트에 class="ws" 를 붙인다. 다크 테마는 data-theme="dark".
 * 컴포넌트는 색·모서리·간격·움직임 값을 직접 쓰지 않고 여기 변수만 쓴다.
 */
.ws {
  /* WSDS:BEGIN reading-light 색. design-system scripts/export_platform.py 가 쓴다. 손으로 고치지 않는다. */
  --ws-bg: #f6f5ef;
  --ws-surface-low: #eff5ef;
  --ws-on: #171d1a;
  --ws-on-variant: #404943;
  --ws-outline: #68766e;
  --ws-primary: #206a4e;
  --ws-on-primary: #ffffff;
  --ws-primary-container: #a8f2ce;
  --ws-danger: #a12222;
  --ws-on-danger: #ffffff;
  --ws-danger-container: #e6dcd6;
  --ws-on-danger-container: #171d1a;
  --ws-warning: #775300;
  --ws-warning-container: #e1e2d2;
  --ws-on-warning-container: #171d1a;
  --ws-info: #23518b;
  --ws-info-container: #d7e1e3;
  --ws-on-info-container: #171d1a;
  --ws-success: #285b2c;
  --ws-success-container: #d7e3d8;
  --ws-on-success-container: #171d1a;
  --ws-link: #206a4e;
  --ws-link-visited: #2e5b49;
  /* WSDS:END */

  /* 바탕 */
  --ws-surface: #fffdf8;
  --ws-surface-high: #e3ebe3;
  --ws-on-muted: #67716a;
  /* 선 */
  --ws-outline-variant: #bfc9c1;
  --ws-hairline: #dfe5dd;
  --ws-on-primary-container: #002115;
  /* 뒤집힌 표면(토스트·툴팁) */
  --ws-inverse: #2b322e;
  --ws-on-inverse: #ecf2ec;
  --ws-inverse-primary: #8ed6b3;
  /* 겹침 */
  --ws-scrim: rgba(12, 18, 15, 0.54);
  --ws-hover: color-mix(in srgb, var(--ws-primary) 8%, transparent);
  --ws-pressed: color-mix(in srgb, var(--ws-primary) 14%, transparent);
  --ws-selected: color-mix(in srgb, var(--ws-primary) 12%, transparent);
  --ws-shadow-1: 0 1px 2px rgba(23, 29, 26, 0.08), 0 1px 3px rgba(23, 29, 26, 0.05);
  --ws-shadow-2: 0 4px 14px rgba(23, 29, 26, 0.1), 0 1px 3px rgba(23, 29, 26, 0.06);
  --ws-shadow-3: 0 18px 44px rgba(23, 29, 26, 0.2), 0 2px 8px rgba(23, 29, 26, 0.08);
  /* 모서리 */
  --ws-radius-xs: 4px;
  --ws-radius-sm: 8px;
  --ws-radius-md: 12px;
  --ws-radius-lg: 16px;
  --ws-radius-xl: 20px;
  --ws-radius-2xl: 28px;
  --ws-radius-full: 999px;
  /* 간격 */
  --ws-space-1: 4px;
  --ws-space-2: 8px;
  --ws-space-3: 12px;
  --ws-space-4: 16px;
  --ws-space-5: 20px;
  --ws-space-6: 24px;
  --ws-space-8: 32px;
  /* 글꼴 */
  --ws-font: 'Noto Sans KR', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --ws-font-mono: ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace;
  /* 움직임 */
  --ws-ease: cubic-bezier(0.2, 0, 0, 1);
  --ws-ease-in: cubic-bezier(0.3, 0, 1, 1);
  --ws-dur-1: 150ms;
  --ws-dur-2: 250ms;
  --ws-dur-3: 400ms;
  /* 안전 영역 */
  --ws-safe-top: env(safe-area-inset-top, 0px);
  --ws-safe-bottom: env(safe-area-inset-bottom, 0px);
  /* 겹침 순서 */
  --ws-z-sticky: 10;
  --ws-z-overlay: 40;
  --ws-z-toast: 60;

  /* 0.2.0 토큰 킷 — 입력 */
  --ws-input-border: var(--ws-outline);
  --ws-divider: var(--ws-hairline);
  /* 글자 단계 */
  --ws-text-display: 36px;
  --ws-text-title: 28px;
  --ws-text-heading: 22px;
  --ws-text-body-lg: 18px;
  --ws-text-body: 16px;
  --ws-text-label: 14px;
  --ws-text-caption: 12px;
  --ws-weight-regular: 400;
  --ws-weight-medium: 500;
  --ws-weight-semibold: 600;
  --ws-weight-bold: 700;
  --ws-leading-tight: 1.3;
  --ws-leading-snug: 1.45;
  --ws-leading-body: 1.6;
  /* 크기 */
  --ws-icon-xs: 16px;
  --ws-icon-sm: 20px;
  --ws-icon-md: 24px;
  --ws-icon-lg: 32px;
  --ws-icon-xl: 40px;
  --ws-control-sm: 40px;
  --ws-control-md: 48px;
  --ws-control-lg: 56px;
  --ws-touch: 48px;
  --ws-border-1: 1px;
  --ws-border-2: 2px;
  --ws-space-half: 2px;
  --ws-space-10: 40px;
  --ws-space-12: 48px;
  --ws-space-16: 64px;
  --ws-opacity-disabled: 0.38;

  color-scheme: light;
  font-family: var(--ws-font);
  color: var(--ws-on);
  line-height: 1.5;
  text-align: left;
  -webkit-font-smoothing: antialiased;
  /* 폭에 따른 배치는 @container ws (...) 로 쓴다. */
  container: ws / inline-size;
}

.ws[data-theme='dark'] {
  --ws-bg: #101512;
  --ws-surface: #161c18;
  --ws-surface-low: #19211c;
  --ws-surface-high: #252e28;
  --ws-on: #e0e5de;
  --ws-on-variant: #bfc9c1;
  --ws-on-muted: #8f9992;
  --ws-outline: #89938c;
  --ws-outline-variant: #404943;
  --ws-hairline: #2c342f;
  --ws-primary: #8ed6b3;
  --ws-on-primary: #003825;
  --ws-primary-container: #005137;
  --ws-on-primary-container: #a8f2ce;
  --ws-danger: #ffb4ab;
  --ws-on-danger: #690005;
  --ws-danger-container: #8c1d18;
  --ws-on-danger-container: #ffdad6;
  --ws-warning: #f2c15a;
  --ws-warning-container: #5b4300;
  --ws-on-warning-container: #ffdea6;
  --ws-info: #93cdea;
  --ws-info-container: #0c4a64;
  --ws-on-info-container: #c5e8f9;
  --ws-success: #8fd8a5;
  --ws-success-container: #0f5129;
  --ws-on-success-container: #c4f1d0;
  --ws-link: #93cdea;
  --ws-link-visited: #cdb6f0;
  --ws-inverse: #e0e5de;
  --ws-on-inverse: #2b322e;
  --ws-inverse-primary: #206a4e;
  --ws-scrim: rgba(0, 0, 0, 0.62);
  --ws-shadow-1: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ws-shadow-2: 0 4px 14px rgba(0, 0, 0, 0.45);
  --ws-shadow-3: 0 18px 44px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}

/* 바탕 정리 — .ws 안에서만 적용된다. */
.ws *,
.ws *::before,
.ws *::after {
  box-sizing: border-box;
}
.ws :where(h1, h2, h3, h4, h5, h6, p, ul, ol, dl, dd, figure, fieldset, legend, blockquote, pre) {
  margin: 0;
  padding: 0;
}
.ws :where(h1, h2, h3, h4, h5, h6) {
  font-size: inherit;
  font-weight: inherit;
}
.ws :where(ul, ol) {
  list-style: none;
}
.ws :where(button, input, select, textarea) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  margin: 0;
}
.ws :where(button) {
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  text-align: inherit;
  -webkit-tap-highlight-color: transparent;
}
.ws :where(button):disabled {
  opacity: 1;
  cursor: not-allowed;
}
.ws :where(a) {
  color: inherit;
  text-decoration: none;
}
.ws :where(fieldset) {
  border: 0;
  min-width: 0;
}
.ws :where(table) {
  border-collapse: collapse;
}
.ws :where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--ws-primary);
  outline-offset: 2px;
}
.ws-icon {
  display: inline-block;
  flex: none;
  vertical-align: middle;
}
.ws-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (prefers-reduced-motion: reduce) {
  .ws *,
  .ws *::before,
  .ws *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/*
 * 드롭다운 목록 — 선택 상자·콤보박스·검색 제안·메뉴·컨텍스트 메뉴가 같은 표면(.ws-pop)과 줄(.ws-opt)을 쓴다.
 * 플랫폼마다 다른 것은 아래 값뿐이다. 모양을 바꿀 때는 컴포넌트가 아니라 여기를 고친다.
 */
.ws {
  --ws-pop-radius: var(--ws-radius-md);
  --ws-pop-pad: 4px;
  --ws-pop-shadow: 0 0 0 1px var(--ws-outline-variant), var(--ws-shadow-2);
  --ws-opt-h: 40px;
  --ws-opt-pad: 12px;
  --ws-opt-radius: var(--ws-radius-sm);
  --ws-opt-font: 15px;
  --ws-opt-hover: var(--ws-hover);
  --ws-opt-hover-on: var(--ws-on);
  --ws-opt-ring: inset 0 0 0 2px var(--ws-primary);
  --ws-select-h: 44px;
  --ws-select-pad: 12px;
  --ws-select-radius: var(--ws-radius-md);
  --ws-select-line: var(--ws-outline);
  --ws-select-shadow: none;
  --ws-select-focus: inset 0 0 0 1px var(--ws-primary);
}
.ws.wm { --ws-opt-h: 48px; --ws-opt-font: 16px; --ws-select-h: 56px; --ws-select-pad: 16px; }
.ws.wn { --ws-pop-radius: 8px; --ws-opt-h: 32px; --ws-opt-pad: 10px; --ws-opt-radius: 4px; --ws-opt-font: 14px; --ws-select-h: 32px; --ws-select-pad: 10px; --ws-select-radius: 4px; --ws-select-line: transparent; --ws-select-shadow: 0 0 0 1px var(--wn-stroke), 0 1px 0 var(--wn-stroke-strong); --ws-select-focus: 0 0 0 1px var(--wn-stroke), inset 0 -1px 0 var(--ws-primary); }
.ws.wx {
  --ws-pop-radius: 8px;
  --ws-opt-h: 28px;
  --ws-opt-pad: 10px;
  --ws-opt-radius: 4px;
  --ws-opt-font: 13px;
  --ws-opt-hover: var(--ws-primary);
  --ws-opt-hover-on: var(--ws-on-primary);
  --ws-opt-ring: none;
  --ws-select-h: 28px;
  --ws-select-pad: 8px;
  --ws-select-radius: 6px;
  --ws-select-line: transparent;
  --ws-select-shadow: inset 0 0 0 0.5px var(--wx-stroke);
  --ws-select-focus: inset 0 0 0 0.5px var(--wx-stroke), var(--wx-ring);
}
/* 여는 칸 바로 아래에 겹쳐 띄운다. */
.ws-pop-anchor { position: relative; }
.ws-pop-anchor > .ws-pop { position: absolute; z-index: 5; top: calc(100% + 4px); left: 0; width: 100%; }
.ws-pop-anchor > .ws-pop.is-end { left: auto; right: 0; width: max-content; }
.ws .ws-pop.ws-pop {
  box-sizing: border-box;
  min-width: min(200px, 100%);
  max-height: 280px;
  margin: 0;
  padding: var(--ws-pop-pad);
  overflow: auto;
  border: 0;
  border-radius: var(--ws-pop-radius);
  background: var(--ws-surface);
  color: var(--ws-on);
  box-shadow: var(--ws-pop-shadow);
  list-style: none;
}
.ws .ws-opt.ws-opt {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: var(--ws-opt-h);
  padding: 4px var(--ws-opt-pad);
  border: 0;
  border-radius: var(--ws-opt-radius);
  background: none;
  box-shadow: none;
  color: inherit;
  font-size: var(--ws-opt-font);
  font-weight: 400;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}
.ws .ws-opt.ws-opt:is([aria-checked='true'], [data-value='true']) { background: var(--ws-selected); font-weight: 600; }
.ws .ws-opt.ws-opt:is(:hover, :focus-visible, .is-active):not(:disabled) { outline: 0; background: var(--ws-opt-hover); color: var(--ws-opt-hover-on); }
.ws .ws-opt.ws-opt:is(:focus-visible, .is-active) { box-shadow: var(--ws-opt-ring); }
.ws .ws-opt.ws-opt:disabled { opacity: 0.38; cursor: not-allowed; }
.ws .ws-opt.ws-opt.is-danger:not(:hover, :focus-visible) { color: var(--ws-danger); }
.ws:not(.wx) .ws-opt.ws-opt.is-danger { color: var(--ws-danger); }
.ws .ws-opt > .ws-opt-end { flex: none; margin-left: auto; }
.ws .ws-opt > kbd { margin-left: auto; padding-left: 12px; color: inherit; font: inherit; font-size: 0.85em; opacity: 0.75; }
.ws .ws-opt-sep { height: 1px; min-height: 0; margin: 4px var(--ws-opt-pad); padding: 0; border: 0; background: var(--ws-hairline); }

/* 네이티브 select 의 닫힌 칸. 목록까지 꾸밀 수 없는 브라우저에서는 칸만 통일되고 목록은 운영체제 모양으로 열린다. */
.ws .ws-select.ws-select.ws-select {
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
  min-height: var(--ws-select-h);
  padding: 0 var(--ws-select-pad);
  border: 1px solid var(--ws-select-line);
  border-radius: var(--ws-select-radius);
  background-color: var(--ws-surface);
  box-shadow: var(--ws-select-shadow);
  color: var(--ws-on);
  font-size: var(--ws-opt-font);
  font-weight: 400;
  cursor: pointer;
}
.ws .ws-select.ws-select.ws-select:focus-visible { outline: 0; border-color: var(--ws-primary); box-shadow: var(--ws-select-focus); }
.ws .ws-select.ws-select.ws-select[aria-expanded='true'] { border-color: var(--ws-primary); box-shadow: var(--ws-select-focus); }
.ws .ws-select.ws-select.ws-select[aria-invalid='true'] { border-color: var(--ws-danger); }
.ws .ws-select.ws-select.ws-select:disabled { opacity: 0.38; cursor: not-allowed; }
@supports (appearance: base-select) {
  .ws select.ws-select, .ws select.ws-select::picker(select) { appearance: base-select; }
  .ws select.ws-select:open:open:open { border-color: var(--ws-primary); box-shadow: var(--ws-select-focus); }
  .ws select.ws-select.ws-select.ws-select { display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; }
  .ws .ws-select::picker-icon {
    content: '';
    flex: none;
    width: 10px;
    height: 5px;
    background: var(--ws-on-variant);
    clip-path: polygon(0 0, 100% 0, 50% 100%);
  }
  .ws .ws-select::picker(select) {
    box-sizing: border-box;
    min-width: max(anchor-size(self-inline), 140px);
    max-height: 280px;
    margin: 4px 0;
    padding: var(--ws-pop-pad);
    border: 0;
    border-radius: var(--ws-pop-radius);
    background: var(--ws-surface);
    color: var(--ws-on);
    box-shadow: var(--ws-pop-shadow);
  }
  .ws .ws-select option {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: var(--ws-opt-h);
    padding: 4px var(--ws-opt-pad);
    border-radius: var(--ws-opt-radius);
    font-size: var(--ws-opt-font);
    line-height: 1.4;
    cursor: pointer;
  }
  .ws .ws-select option:checked { background: var(--ws-selected); font-weight: 600; }
  .ws .ws-select option:is(:hover, :focus-visible):not(:disabled) { outline: 0; background: var(--ws-opt-hover); color: var(--ws-opt-hover-on); }
  .ws .ws-select option:focus-visible { box-shadow: var(--ws-opt-ring); }
  .ws .ws-select option:disabled { opacity: 0.38; cursor: not-allowed; }
  .ws .ws-select option::checkmark {
    content: '';
    order: 1;
    flex: none;
    width: 6px;
    height: 11px;
    margin: 0 4px 3px auto;
    border: solid currentColor;
    border-width: 0 2px 2px 0;
    rotate: 45deg;
  }
}
`,"./web/Accordion.css":`.ww-accordion {
  border-top: 1px solid var(--ws-outline-variant);
}
.ww-accordion-item {
  border-bottom: 1px solid var(--ws-outline-variant);
}
.ww-accordion-heading button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 60px;
  padding: 14px 8px;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.5;
  color: var(--ws-on);
  transition: background-color var(--ws-dur-1) var(--ws-ease);
}
.ww-accordion-heading button:hover { background: var(--ws-hover); }
.ww-accordion-heading button:focus-visible { outline-offset: -2px; }
.ww-accordion-heading .ws-icon {
  color: var(--ws-on-variant);
  transition: transform var(--ws-dur-2) var(--ws-ease);
}
.ww-accordion-item[data-open='true'] .ww-accordion-heading button { color: var(--ws-primary); }
.ww-accordion-item[data-open='true'] .ww-accordion-heading .ws-icon { transform: rotate(180deg); color: var(--ws-primary); }
/* 높이를 모르는 내용을 0fr → 1fr 로 펼친다. 접힌 동안은 보이지도 읽히지도 않게 visibility 로 숨긴다. */
.ww-accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows var(--ws-dur-2) var(--ws-ease), visibility 0s var(--ws-dur-2);
}
.ww-accordion-item[data-open='true'] .ww-accordion-panel {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}
.ww-accordion-panel > div {
  min-height: 0;
  overflow: hidden;
}
.ww-accordion-content {
  padding: 4px 8px 20px;
  font-size: 15px;
  line-height: 1.8;
  color: var(--ws-on-variant);
  max-width: 68ch;
}
`,"./web/Accordion.tsx":`import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import './Accordion.css';

export type AccordionItem = { id: string; title: string; content: ReactNode };
export type AccordionProps = {
  items: AccordionItem[];
  /** 여러 개를 동시에 펼칠 수 있게 한다. 기본은 하나만. */
  multiple?: boolean;
  /** 처음부터 펼쳐 둘 항목 id. */
  defaultOpen?: string[];
  /** 제목의 문서 제목 단계. 페이지 구조에 맞춘다. */
  headingLevel?: 2 | 3 | 4;
};

/** 제목을 누르면 내용이 펼쳐지는 목록. 긴 내용을 한 화면에 접어 둔다. */
export function Accordion({ items, multiple = false, defaultOpen = [], headingLevel = 3 }: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const baseId = useId();
  const Heading = \`h\${headingLevel}\` as 'h2' | 'h3' | 'h4';
  const toggle = (id: string) =>
    setOpen(current => (current.includes(id) ? current.filter(value => value !== id) : multiple ? [...current, id] : [id]));
  return (
    <div className="ww-accordion">
      {items.map(item => {
        const expanded = open.includes(item.id);
        return (
          <div key={item.id} className="ww-accordion-item" data-open={expanded}>
            <Heading className="ww-accordion-heading">
              <button id={\`\${baseId}-\${item.id}-button\`} aria-expanded={expanded} aria-controls={\`\${baseId}-\${item.id}-panel\`} onClick={() => toggle(item.id)}>
                <span>{item.title}</span>
                <Icon name="keyboard_arrow_down" />
              </button>
            </Heading>
            <div id={\`\${baseId}-\${item.id}-panel\`} className="ww-accordion-panel" role="region" aria-labelledby={\`\${baseId}-\${item.id}-button\`}>
              <div><div className="ww-accordion-content">{item.content}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const faq: AccordionItem[] = [
  { id: 'offline', title: '인터넷 없이도 학습할 수 있나요?', content: <p>네. 한자 데이터는 앱에 들어 있어 오프라인에서도 검색·퀴즈·북마크를 모두 쓸 수 있습니다. 학습 기록은 기기에 저장됩니다.</p> },
  { id: 'ads', title: '광고를 끄려면 어떻게 하나요?', content: <p>설정의 「개발자 응원하기」에서 광고 제거를 구매하거나, 짧은 광고를 보고 24시간 동안 배너를 숨길 수 있습니다.</p> },
  { id: 'restore', title: '기기를 바꾸면 구매 내역은 어떻게 되나요?', content: <p>같은 스토어 계정으로 로그인한 뒤 「구매 복원」을 누르면 다시 적용됩니다.</p> },
  { id: 'report', title: '틀린 내용을 발견했어요.', content: <p>앱 정보의 「콘텐츠 오류 제보」에서 양식을 복사해 메일로 보내 주세요. 한자 ID 를 함께 적어 주시면 빨리 확인할 수 있습니다.</p> },
];

export function Demo() {
  return (
    <div style={{ maxWidth: 720, width: '100%', margin: '0 auto' }}>
      <h2 className="ww-h2" style={{ marginBottom: 16 }}>자주 묻는 질문</h2>
      <Accordion items={faq} defaultOpen={['offline']} />
    </div>
  );
}
`,"./web/AchievementCard.tsx":`import { AchievementCard } from '../common/Learn';

/** WSDS 1.3.0 Achievement card 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AchievementCard thumb={thumb} />;
}
`,"./web/ApprovalLine.tsx":`import { ApprovalLine } from '../common/Biz';

/** WSDS 1.5.0 Approval line 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ApprovalLine thumb={thumb} />;
}
`,"./web/AttendanceReward.tsx":`import { AttendanceReward } from '../common/Learn';

/** WSDS 1.3.0 Attendance reward 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AttendanceReward thumb={thumb} />;
}
`,"./web/AudioPlayer.tsx":`import { AudioPlayer } from '../common/Plus';

/** WSDS 1.2.0 Audio player 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AudioPlayer thumb={thumb} />;
}
`,"./web/AuditLog.tsx":`import { AuditLog } from '../common/Biz';

/** WSDS 1.5.0 Audit log 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AuditLog thumb={thumb} />;
}
`,"./web/Avatar.tsx":`import { AvatarDemo } from '../common/Display';

/** WSDS Avatar 명세의 web 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <AvatarDemo />;
}
`,"./web/AvatarGroup.tsx":`import { AvatarGroup } from '../common/Plus';

/** WSDS 1.2.0 Avatar group 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AvatarGroup thumb={thumb} />;
}
`,"./web/BadgeIcons.tsx":`import { BadgeIcons } from '../common/Structure';

/** WSDS 0.1.7 명세의 web 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <BadgeIcons />;
}
`,"./web/BattleResult.tsx":`import { BattleResult } from '../common/Battle';

/** WSDS 1.4.0 Battle result 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BattleResult thumb={thumb} />;
}
`,"./web/BlockEditor.tsx":`import { BlockEditor } from '../common/Comms';

/** WSDS 1.4.0 Block editor 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BlockEditor thumb={thumb} />;
}
`,"./web/BoardList.tsx":`import { BoardList } from '../common/Comms';

/** WSDS 1.4.0 Board list 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardList thumb={thumb} />;
}
`,"./web/BoardPost.tsx":`import { BoardPost } from '../common/Comms';

/** WSDS 1.4.0 Board post 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardPost thumb={thumb} />;
}
`,"./web/Breadcrumb.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Breadcrumb() {
  const [n, set] = useState(3);
  return (
    <div className="ws-pattern ww-breadcrumb-sample">
      <nav aria-label="현재 경로">
        {['홈', '게임', '칸지결'].slice(0, n).map((x, i) =>
          i === n - 1 ? (
            <strong aria-current="page" key={x}>
              {x}
            </strong>
          ) : (
            <span key={x}>
              <button onClick={() => set(i + 1)}>{x}</button> /{' '}
            </span>
          ),
        )}
      </nav>
      <button onClick={() => set(3)}>칸지결로 이동</button>
    </div>
  );
}
export { Breadcrumb as Demo };
`,"./web/Buttons.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Buttons() {
  const [saved, set] = useState(false);
  return (
    <div className="ws-pattern ww-buttons-sample">
      <div className="row">
        <button className="primary" disabled={saved} onClick={() => set(true)}>
          {saved ? '저장됨' : '저장'}
        </button>
        <button onClick={() => set(false)}>초기화</button>
      </div>
    </div>
  );
}
export { Buttons as Demo };
`,"./web/Calendar.tsx":`import { Calendar } from '../common/Plus';

/** WSDS 1.2.0 Calendar 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Calendar thumb={thumb} />;
}
`,"./web/Carousel.tsx":`import { Carousel } from '../common/Structure';

/** WSDS 0.1.7 명세의 web 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Carousel />;
}
`,"./web/CartItem.tsx":`import { CartItem } from '../common/Work';

/** WSDS 1.3.0 Cart item 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CartItem thumb={thumb} />;
}
`,"./web/ChannelMessage.tsx":`import { ChannelMessage } from '../common/Comms';

/** WSDS 1.4.0 Channel message 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChannelMessage thumb={thumb} />;
}
`,"./web/CharacterSelect.tsx":`import { CharacterSelect } from '../common/Battle';

/** WSDS 1.4.0 Character select 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CharacterSelect thumb={thumb} />;
}
`,"./web/ChatBubble.tsx":`import { ChatBubble } from '../common/Plus';

/** WSDS 1.2.0 Chat bubble 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChatBubble thumb={thumb} />;
}
`,"./web/Choices.tsx":`import { useId } from 'react';
import '../patterns.css';
export function Choices({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const id = useId();
  return (
    <div className="ws-pattern ww-choices-sample" onChange={onChange}>
      <fieldset>
        <legend>관심사</legend>
        {['게임', '앱'].map((x) => (
          <label key={x}>
            <input type="checkbox" value={x} />
            {x}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>수신 주기</legend>
        {['매주', '매월'].map((x) => (
          <label key={x}>
            <input type="radio" name={id} value={x} />
            {x}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
export { Choices as Demo };
`,"./web/Cloze.tsx":`import { Cloze } from '../common/Learn';

/** WSDS 1.3.0 Cloze 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Cloze thumb={thumb} />;
}
`,"./web/Coachmark.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Coachmark() {
  const [n, set] = useState(0);
  return (
    <div className="ws-pattern ww-coachmark-sample">
      <header>
        <strong>WhiteSheep</strong>
        <span>소식　도움말</span>
      </header>
      {n < 2 && (
        <div className="toast" role="status">
          {n ? '도움말에서 자주 묻는 질문을 보세요.' : '소식에서 새 게임을 확인하세요.'}
        </div>
      )}
      <button onClick={() => set((n + 1) % 3)}>{['다음', '마침', '다시 보기'][n]}</button>
    </div>
  );
}
export { Coachmark as Demo };
`,"./web/CodeBlock.tsx":`import { CodeBlock } from '../common/Life';

/** WSDS 1.4.0 Code block 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CodeBlock thumb={thumb} />;
}
`,"./web/Combobox.tsx":`import { Combobox } from '../common/More';

/** WSDS Combobox 명세의 web 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Combobox />;
}
`,"./web/CommandPalette.tsx":`import { CommandPalette } from '../common/Biz';

/** WSDS 1.5.0 Command palette 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommandPalette thumb={thumb} />;
}
`,"./web/CommentThread.tsx":`import { CommentThread } from '../common/Work';

/** WSDS 1.3.0 Comment thread 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommentThread thumb={thumb} />;
}
`,"./web/ComparisonTable.tsx":`import { ComparisonTable } from '../common/Work';

/** WSDS 1.3.0 Comparison table 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ComparisonTable thumb={thumb} />;
}
`,"./web/ContextMenu.tsx":`import { ContextMenu } from '../common/Extras';

/** WSDS 0.1.9 명세의 web 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ContextMenu />;
}
`,"./web/Coupon.tsx":`import { Coupon } from '../common/Work';

/** WSDS 1.3.0 Coupon 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Coupon thumb={thumb} />;
}
`,"./web/CraftingPanel.tsx":`import { CraftingPanel } from '../common/Learn';

/** WSDS 1.3.0 Crafting panel 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CraftingPanel thumb={thumb} />;
}
`,"./web/CurrencyBar.tsx":`import { CurrencyBar } from '../common/Game';

/** WSDS 1.2.0 Currency bar 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CurrencyBar thumb={thumb} />;
}
`,"./web/DamageNumber.tsx":`import { DamageNumber } from '../common/Battle';

/** WSDS 1.4.0 Damage number 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DamageNumber thumb={thumb} />;
}
`,"./web/DashboardGame.tsx":`import { DashGame } from '../common/Dash';

/** WSDS 1.4.0 Game operations dashboard 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashGame thumb={thumb} />;
}
`,"./web/DashboardGrid.tsx":`import { DashboardGrid } from '../common/Dash';

/** WSDS 1.4.0 Dashboard grid 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashboardGrid thumb={thumb} />;
}
`,"./web/DashboardLearning.tsx":`import { DashLearn } from '../common/Dash';

/** WSDS 1.4.0 Learning dashboard 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashLearn thumb={thumb} />;
}
`,"./web/DashboardOps.tsx":`import { DashOps } from '../common/Dash';

/** WSDS 1.4.0 Operations dashboard 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashOps thumb={thumb} />;
}
`,"./web/DashboardSales.tsx":`import { DashSales } from '../common/Dash';

/** WSDS 1.4.0 Sales dashboard 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashSales thumb={thumb} />;
}
`,"./web/DashboardSupport.tsx":`import { DashSupport } from '../common/Dash';

/** WSDS 1.4.0 Support dashboard 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashSupport thumb={thumb} />;
}
`,"./web/DashboardWork.tsx":`import { DashWork } from '../common/Dash';

/** WSDS 1.4.0 My work dashboard 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashWork thumb={thumb} />;
}
`,"./web/DataTable.css":`.ww-data-table-sample td {
  text-align: center;
  border-bottom: 1px solid var(--ws-hairline);
  padding: 8px;
}
`,"./web/DataTable.tsx":`import { useState } from 'react';
import '../patterns.css';
import './DataTable.css';
export function DataTable() {
  const [asc, set] = useState(false);
  return (
    <div className="ws-pattern ww-data-table-sample">
      <table>
        <caption>릴리스 이력</caption>
        <thead>
          <tr>
            <th>항목</th>
            <th aria-sort={asc ? 'ascending' : 'descending'}>
              <button onClick={() => set(!asc)}>날짜 {asc ? '↑' : '↓'}</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {['검색 개선', '다크 모드', '학습 기록'].map((_, i) => {
            const j = asc ? i : 2 - i;
            return (
              <tr key={j}>
                <td>{['검색 개선', '다크 모드', '학습 기록'][j]}</td>
                <td>12월 {j + 1}일</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export { DataTable as Demo };
`,"./web/DateInput.tsx":`import { useState } from 'react';
import '../patterns.css';
export function DateInput({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [v, set] = useState('2026-12-16');
  return (
    <div className="ws-pattern ww-date-input-sample" onChange={onChange}>
      <label>
        발행일
        <input type="date" value={v} onChange={(e) => set(e.target.value)} />
      </label>
      <output>{v}</output>
    </div>
  );
}
export { DateInput as Demo };
`,"./web/DetailTemplate.tsx":`import { DetailTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DetailTemplate thumb={thumb} />;
}
`,"./web/DialogueBox.tsx":`import { DialogueBox } from '../common/Game';

/** WSDS 1.2.0 Dialogue box 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DialogueBox thumb={thumb} />;
}
`,"./web/DialogueLog.tsx":`import { DialogueLog } from '../common/Battle';

/** WSDS 1.4.0 Dialogue log 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DialogueLog thumb={thumb} />;
}
`,"./web/Dictation.tsx":`import { Dictation } from '../common/Learn';

/** WSDS 1.3.0 Dictation 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Dictation thumb={thumb} />;
}
`,"./web/DirectNote.tsx":`import { DirectNote } from '../common/Comms';

/** WSDS 1.4.0 Direct note 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DirectNote thumb={thumb} />;
}
`,"./web/Disclosure.tsx":`import '../patterns.css';
export function Disclosure({ thumb = false }: { thumb?: boolean } = {}) {
  return (
    <div className="ws-pattern ww-disclosure-sample">
      <details open={thumb}>
        <summary>지원하는 언어</summary>한국어 · 日本語 · English
      </details>
    </div>
  );
}
export { Disclosure as Demo };
`,"./web/EditableGrid.tsx":`import { EditableGrid } from '../common/BizData';

/** WSDS 1.5.0 Editable grid 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditableGrid thumb={thumb} />;
}
`,"./web/EmptyState.tsx":`import { EmptyState } from '../common/Display';

/** WSDS Empty State 명세의 web 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <EmptyState />;
}
`,"./web/EquipmentSlots.tsx":`import { EquipmentSlots } from '../common/Battle';

/** WSDS 1.4.0 Equipment slots 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EquipmentSlots thumb={thumb} />;
}
`,"./web/FileBrowser.tsx":`import { FileBrowser } from '../common/Biz';

/** WSDS 1.5.0 File browser 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FileBrowser thumb={thumb} />;
}
`,"./web/FileUpload.tsx":`import { useState } from 'react';
import '../patterns.css';
export function FileUpload({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [file, set] = useState<File>();
  return (
    <div className="ws-pattern ww-file-upload-sample" onChange={onChange}>
      <label>
        화면 캡처
        <input type="file" accept="image/*" onChange={(e) => set(e.target.files?.[0])} />
      </label>
      <output>{file ? file.name + ' · ' + file.size + ' bytes' : '파일을 선택하세요.'}</output>
    </div>
  );
}
export { FileUpload as Demo };
`,"./web/FilterBar.tsx":`import { FilterBar } from '../common/Dash';

/** WSDS 1.4.0 Dashboard filter bar 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FilterBar thumb={thumb} />;
}
`,"./web/FilterChips.tsx":`import { FilterChips } from '../common/More';

/** WSDS Filter chips 명세의 web 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FilterChips />;
}
`,"./web/FlashCard.tsx":`import { FlashCard } from '../common/Plus';

/** WSDS 1.2.0 Flash card 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlashCard thumb={thumb} />;
}
`,"./web/Footer.tsx":`import '../patterns.css';
export function Footer() {
  return (
    <div className="ws-pattern ww-footer-sample">
      <footer>
        <strong>© WhiteSheep</strong>
        <a href="https://github.com/whitesheep-game-studio">GitHub ↗</a>
        <details>
          <summary>개인정보</summary>학습 기록은 기기에 저장됩니다.
        </details>
      </footer>
    </div>
  );
}
export { Footer as Demo };
`,"./web/FormTemplate.tsx":`import { FormTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FormTemplate thumb={thumb} />;
}
`,"./web/FunnelChart.tsx":`import { FunnelChart } from '../common/Dash';

/** WSDS 1.4.0 Funnel chart 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FunnelChart thumb={thumb} />;
}
`,"./web/GachaResult.tsx":`import { GachaResult } from '../common/Battle';

/** WSDS 1.4.0 Draw result 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GachaResult thumb={thumb} />;
}
`,"./web/GanttChart.tsx":`import { GanttChart } from '../common/Work';

/** WSDS 1.3.0 Gantt chart 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GanttChart thumb={thumb} />;
}
`,"./web/GlobalNav.tsx":`import { GlobalNav } from '../common/Comms';

/** WSDS 1.4.0 Global navigation (GNB) 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GlobalNav thumb={thumb} />;
}
`,"./web/HandCards.tsx":`import { HandCards } from '../common/Battle';

/** WSDS 1.4.0 Hand of cards 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HandCards thumb={thumb} />;
}
`,"./web/Header.css":`.ww-header-sample nav {
  padding-bottom: 12px;
  justify-content: flex-end;
}
.ww-header-sample nav button:first-child {
  margin-right: auto;
  font-weight: bold;
}
`,"./web/Header.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';
import './Header.css';
const defaults = [
  { label: 'WhiteSheep', content: '작은 스튜디오의 이야기' },
  { label: '게임', content: '칸지결 · 한자 학습' },
  { label: '소식', content: '업데이트 소식' },
];
export function Header({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="ww-header-sample" options={options} onChange={onChange} />;
}
export { Header as Demo };
`,"./web/Heatmap.tsx":`import { Heatmap } from '../common/Plus';

/** WSDS 1.2.0 Activity heatmap 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Heatmap thumb={thumb} />;
}
`,"./web/HelpPanel.tsx":`import { useState } from 'react';
import '../patterns.css';
export function HelpPanel({
  thumb = false,
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [open, set] = useState(thumb);
  return (
    <div className="ws-pattern ww-help-panel-sample" onChange={onChange}>
      <div className="split">
        <label>
          문의
          <input />
        </label>
        {open && <article>사용 중인 앱 이름과 버전을 적어 주세요.</article>}
      </div>
      <button aria-expanded={open} onClick={() => set(!open)}>
        도움말 {open ? '닫기' : '열기'}
      </button>
    </div>
  );
}
export { HelpPanel as Demo };
`,"./web/HigChart.tsx":`import { Chart } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Chart thumb={thumb} />;
}
`,"./web/HigCollection.tsx":`import { Collection } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Collection thumb={thumb} />;
}
`,"./web/HigColorPicker.tsx":`import { ColorPicker } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColorPicker thumb={thumb} />;
}
`,"./web/HigEditMenu.tsx":`import { EditMenu } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditMenu thumb={thumb} />;
}
`,"./web/HigGauge.tsx":`import { Gauge } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Gauge thumb={thumb} />;
}
`,"./web/HigImageView.tsx":`import { ImageView } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImageView thumb={thumb} />;
}
`,"./web/HigPageControl.tsx":`import { PageControl } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PageControl thumb={thumb} />;
}
`,"./web/HigPopover.tsx":`import { Popover } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Popover thumb={thumb} />;
}
`,"./web/HigSearchScope.tsx":`import { SearchScope } from '../common/Hig';

/** WSDS 0.3.3 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SearchScope thumb={thumb} />;
}
`,"./web/HigShareSheet.tsx":`import { ShareSheet } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShareSheet thumb={thumb} native={false} />;
}
`,"./web/HigSplitView.tsx":`import { SplitView } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplitView thumb={thumb} platform="web" />;
}
`,"./web/HigTokenField.tsx":`import { TokenField } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenField thumb={thumb} />;
}
`,"./web/HomeTemplate.tsx":`import { HomeTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeTemplate thumb={thumb} />;
}
`,"./web/IconSet.tsx":`import { IconSet } from '../common/Foundations';

/** WSDS 0.2.0 아이콘 가이드의 web 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IconSet thumb={thumb} />;
}
`,"./web/ImportMapper.tsx":`import { ImportMapper } from '../common/BizData';

/** WSDS 1.5.0 Import mapper 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImportMapper thumb={thumb} />;
}
`,"./web/InventoryGrid.tsx":`import { InventoryGrid } from '../common/Game';

/** WSDS 1.2.0 Inventory grid 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InventoryGrid thumb={thumb} />;
}
`,"./web/InvoiceForm.tsx":`import { InvoiceForm } from '../common/BizData';

/** WSDS 1.5.0 Invoice form 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvoiceForm thumb={thumb} />;
}
`,"./web/JournalEntry.tsx":`import { JournalEntry } from '../common/BizData';

/** WSDS 1.5.0 Journal entry 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JournalEntry thumb={thumb} />;
}
`,"./web/KanbanBoard.tsx":`import { KanbanBoard } from '../common/Work';

/** WSDS 1.3.0 Kanban board 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KanbanBoard thumb={thumb} />;
}
`,"./web/Leaderboard.tsx":`import { Leaderboard } from '../common/Game';

/** WSDS 1.2.0 Leaderboard 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Leaderboard thumb={thumb} />;
}
`,"./web/ListTemplate.tsx":`import { ListTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ListTemplate thumb={thumb} />;
}
`,"./web/LocalNav.tsx":`import { LocalNav } from '../common/Comms';

/** WSDS 1.4.0 Local navigation (LNB) 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LocalNav thumb={thumb} />;
}
`,"./web/MailComposer.tsx":`import { MailComposer } from '../common/Comms';

/** WSDS 1.4.0 Mail composer 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailComposer thumb={thumb} />;
}
`,"./web/MailList.tsx":`import { MailList } from '../common/Comms';

/** WSDS 1.4.0 Mail list 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailList thumb={thumb} />;
}
`,"./web/MailView.tsx":`import { MailView } from '../common/Comms';

/** WSDS 1.4.0 Mail view 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailView thumb={thumb} />;
}
`,"./web/MapView.tsx":`import { MapView } from '../common/Life';

/** WSDS 1.4.0 Map view 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MapView thumb={thumb} />;
}
`,"./web/MatchPairs.tsx":`import { MatchPairs } from '../common/Learn';

/** WSDS 1.3.0 Match pairs 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MatchPairs thumb={thumb} />;
}
`,"./web/Menu.tsx":`import { Menu } from '../common/Navigation';

/** WSDS Menu 명세의 web 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Menu thumb={thumb} />;
}
`,"./web/MessageComposer.tsx":`import { MessageComposer } from '../common/Comms';

/** WSDS 1.4.0 Message composer 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MessageComposer thumb={thumb} />;
}
`,"./web/Minimap.tsx":`import { Minimap } from '../common/Learn';

/** WSDS 1.3.0 Minimap 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Minimap thumb={thumb} />;
}
`,"./web/Modal.tsx":`import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Modal(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="ww-modal-sample"
      trigger="구독 신청"
      title="스튜디오 소식을 받아 볼까요?"
      actions={['신청']}
      {...props}
    />
  );
}
export { Modal as Demo };
`,"./web/Notice.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Notice() {
  const [open, show] = useState(true);
  return (
    <div className="ws-pattern ww-notice-sample">
      {open ? (
        <article role="status" className="row">
          <mark>안내</mark>스튜디오 소식이 업데이트되었습니다.
          <button onClick={() => show(false)}>닫기</button>
        </article>
      ) : (
        <button onClick={() => show(true)}>다시 보기</button>
      )}
    </div>
  );
}
export { Notice as Demo };
`,"./web/NumberField.tsx":`import { NumberField } from '../common/Extras';

/** WSDS 0.1.9 명세의 web 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <NumberField />;
}
`,"./web/OnboardingTemplate.tsx":`import { OnboardingTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OnboardingTemplate thumb={thumb} />;
}
`,"./web/OrderTracker.tsx":`import { OrderTracker } from '../common/Work';

/** WSDS 1.3.0 Order tracker 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderTracker thumb={thumb} />;
}
`,"./web/OrgChart.tsx":`import { OrgChart } from '../common/Biz';

/** WSDS 1.5.0 Organization chart 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrgChart thumb={thumb} />;
}
`,"./web/OtpInput.tsx":`import { OtpInput } from '../common/Extras';

/** WSDS 0.1.9 명세의 web 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <OtpInput />;
}
`,"./web/Pagination.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '1', content: '01 — 10 · 최신 소식' },
  { label: '2', content: '11 — 20 · 지난 소식' },
  { label: '3', content: '21 — 30 · 첫 소식' },
];
export function Pagination({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="ww-pagination-sample" options={options} onChange={onChange} />;
}
export { Pagination as Demo };
`,"./web/PasswordField.tsx":`import { PasswordField } from '../common/Plus';

/** WSDS 1.2.0 Password field 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PasswordField thumb={thumb} />;
}
`,"./web/PermissionMatrix.tsx":`import { PermissionMatrix } from '../common/Biz';

/** WSDS 1.5.0 Permission matrix 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PermissionMatrix thumb={thumb} />;
}
`,"./web/PivotTable.tsx":`import { PivotTable } from '../common/BizData';

/** WSDS 1.5.0 Pivot table 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PivotTable thumb={thumb} />;
}
`,"./web/PlanPicker.tsx":`import { PlanPicker } from '../common/Plus';

/** WSDS 1.2.0 Plan picker 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlanPicker thumb={thumb} />;
}
`,"./web/Poll.tsx":`import { Poll } from '../common/Life';

/** WSDS 1.4.0 Poll 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Poll thumb={thumb} />;
}
`,"./web/Progress.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Progress() {
  const [n, set] = useState(0);
  return (
    <div className="ws-pattern ww-progress-sample">
      <progress aria-label="자료 준비" value={n || undefined} max={100} />
      <output>{n ? n + '%' : '자료 준비 중…'}</output>
      <button onClick={() => set((n + 25) % 125)}>{n === 100 ? '초기화' : '다음 단계'}</button>
    </div>
  );
}
export { Progress as Demo };
`,"./web/PurchaseTemplate.tsx":`import { PurchaseTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PurchaseTemplate thumb={thumb} />;
}
`,"./web/QrScanner.tsx":`import { QrScanner } from '../common/Life';

/** WSDS 1.4.0 QR scanner 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QrScanner thumb={thumb} />;
}
`,"./web/QueryBuilder.tsx":`import { QueryBuilder } from '../common/BizData';

/** WSDS 1.5.0 Query builder 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QueryBuilder thumb={thumb} />;
}
`,"./web/QuestTracker.tsx":`import { QuestTracker } from '../common/Game';

/** WSDS 1.2.0 Quest tracker 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QuestTracker thumb={thumb} />;
}
`,"./web/QuizQuestion.tsx":`import { QuizQuestion } from '../common/Learn';

/** WSDS 1.3.0 Quiz question 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QuizQuestion thumb={thumb} />;
}
`,"./web/RangeSlider.tsx":`import { RangeSlider } from '../common/Plus';

/** WSDS 1.2.0 Range slider 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RangeSlider thumb={thumb} />;
}
`,"./web/Rating.tsx":`import { Rating } from '../common/Extras';

/** WSDS 0.1.9 명세의 web 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Rating />;
}
`,"./web/ReactionBar.tsx":`import { ReactionBar } from '../common/Plus';

/** WSDS 1.2.0 Reaction bar 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReactionBar thumb={thumb} />;
}
`,"./web/Receipt.tsx":`import { Receipt } from '../common/Work';

/** WSDS 1.3.0 Receipt 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Receipt thumb={thumb} />;
}
`,"./web/ReorderList.tsx":`import { ReorderList } from '../common/Plus';

/** WSDS 1.2.0 Reorder list 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReorderList thumb={thumb} />;
}
`,"./web/ResourceBar.tsx":`import { ResourceBar } from '../common/Game';

/** WSDS 1.2.0 Resource bar 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ResourceBar thumb={thumb} />;
}
`,"./web/RewardPopup.tsx":`import { RewardPopup } from '../common/Game';

/** WSDS 1.2.0 Reward popup 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RewardPopup thumb={thumb} />;
}
`,"./web/RichTextEditor.tsx":`import { RichTextEditor } from '../common/Life';

/** WSDS 1.4.0 Rich text editor 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RichTextEditor thumb={thumb} />;
}
`,"./web/RoomBooking.tsx":`import { RoomBooking } from '../common/BizData';

/** WSDS 1.5.0 Resource booking 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomBooking thumb={thumb} />;
}
`,"./web/SearchField.tsx":`import { SearchField } from '../common/Navigation';

/** WSDS Search Field 명세의 web 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <SearchField thumb={thumb} />;
}
`,"./web/SearchTemplate.tsx":`import { SearchTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SearchTemplate thumb={thumb} />;
}
`,"./web/SeasonPass.tsx":`import { SeasonPass } from '../common/Battle';

/** WSDS 1.4.0 Season pass 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeasonPass thumb={thumb} />;
}
`,"./web/SeatPicker.tsx":`import { SeatPicker } from '../common/Life';

/** WSDS 1.4.0 Seat picker 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatPicker thumb={thumb} />;
}
`,"./web/Segmented.tsx":`import { Segmented } from '../common/More';

/** WSDS Segmented control 명세의 web 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Segmented />;
}
`,"./web/Select.tsx":`import '../patterns.css';
export function Select({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  return (
    <div className="ws-pattern ww-select-sample" onChange={onChange}>
      <label>
        문의 분류
        <select className="ws-select">
          <option>게임</option>
          <option>학습 앱</option>
          <option>기타</option>
        </select>
      </label>
    </div>
  );
}
export { Select as Demo };
`,"./web/SettingsTemplate.tsx":`import { SettingsTemplate } from '../common/Settings';

/** WSDS 0.1.8 설정 템플릿의 web 예제. 동작은 common/Settings.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SettingsTemplate thumb={thumb} />;
}
`,"./web/ShopGrid.tsx":`import { ShopGrid } from '../common/Battle';

/** WSDS 1.4.0 Shop grid 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShopGrid thumb={thumb} />;
}
`,"./web/SideNav.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '시작하기', content: '사용 안내' },
  { label: '설치', content: '스토어에서 칸지결을 받으세요.' },
  { label: '설정', content: '학습 목표를 정하세요.' },
];
export function SideNav({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="ww-side-nav-sample" options={options} onChange={onChange} vertical />;
}
export { SideNav as Demo };
`,"./web/SignaturePad.tsx":`import { SignaturePad } from '../common/Work';

/** WSDS 1.3.0 Signature pad 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignaturePad thumb={thumb} />;
}
`,"./web/Skeleton.tsx":`import { SkeletonList } from '../common/Structure';

/** WSDS 0.1.7 명세의 web 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <SkeletonList />;
}
`,"./web/SkillSlot.tsx":`import { SkillSlot } from '../common/Game';

/** WSDS 1.2.0 Skill slot 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkillSlot thumb={thumb} />;
}
`,"./web/SkillTree.tsx":`import { SkillTree } from '../common/Learn';

/** WSDS 1.3.0 Skill tree 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkillTree thumb={thumb} />;
}
`,"./web/SkipLink.tsx":`import { useRef } from 'react';
import '../patterns.css';
export function SkipLink() {
  const ref = useRef<HTMLElement>(null);
  return (
    <div className="ws-pattern ww-skip-link-sample">
      <button onClick={() => ref.current?.focus()}>본문 바로가기 ↓</button>
      <nav>
        <a href="https://github.com/whitesheep-game-studio">WhiteSheep GitHub</a>
      </nav>
      <article tabIndex={-1} ref={ref}>
        칸지결 사용 안내
      </article>
    </div>
  );
}
export { SkipLink as Demo };
`,"./web/Slider.tsx":`import { Slider } from '../common/Selection';

/** WSDS Slider 명세의 web 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Slider />;
}
`,"./web/Snackbar.tsx":`import { Snackbar } from '../common/More';

/** WSDS Snackbar 명세의 web 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Snackbar thumb={thumb} />;
}
`,"./web/SpeedDial.tsx":`import { SpeedDial } from '../common/Plus';

/** WSDS 1.2.0 Speed dial 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpeedDial thumb={thumb} />;
}
`,"./web/StageMap.tsx":`import { StageMap } from '../common/Game';

/** WSDS 1.2.0 Stage map 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StageMap thumb={thumb} />;
}
`,"./web/StatTile.tsx":`import { StatTile } from '../common/Plus';

/** WSDS 1.2.0 Stat tile 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatTile thumb={thumb} />;
}
`,"./web/StatsTemplate.tsx":`import { StatsTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 web 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatsTemplate thumb={thumb} />;
}
`,"./web/StatusBoard.tsx":`import { StatusBoard } from '../common/Dash';

/** WSDS 1.4.0 Status board 명세의 web 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatusBoard thumb={thumb} />;
}
`,"./web/StoryViewer.tsx":`import { StoryViewer } from '../common/Life';

/** WSDS 1.4.0 Story viewer 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StoryViewer thumb={thumb} />;
}
`,"./web/StrokeWriter.tsx":`import { StrokeWriter } from '../common/Learn';

/** WSDS 1.3.0 Stroke writer 명세의 web 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StrokeWriter thumb={thumb} />;
}
`,"./web/StructuredList.css":`.ww-structured-list-sample dt {
  width: 90px;
  font-weight: bold;
}
.ww-structured-list-sample dl div {
  padding: 10px;
  border-bottom: 1px solid var(--ws-hairline);
}
`,"./web/StructuredList.tsx":`import '../patterns.css';
import './StructuredList.css';
export function StructuredList() {
  return (
    <div className="ws-pattern ww-structured-list-sample">
      <dl>
        {[
          ['서비스', '칸지결'],
          ['분류', '교육'],
          ['지원 환경', 'Android · iOS'],
        ].map(([k, v]) => (
          <div className="row" key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
export { StructuredList as Demo };
`,"./web/Switch.tsx":`import { Switch } from '../common/Selection';

/** WSDS Switch 명세의 web 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Switch />;
}
`,"./web/TableOfContents.tsx":`import { TableOfContents } from '../common/Toc';

/** WSDS 0.3.4 Table of contents의 web 예제. 모든 플랫폼이 common/Toc.tsx 하나를 쓴다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableOfContents wide={true} thumb={thumb} />;
}
`,"./web/Tabs.tsx":`import { rovingKeyDown } from '../a11y';
import { useId, useState } from 'react';
import '../patterns.css';
export function Tabs({ onChange }: { thumb?: boolean; onChange?: (value: string) => void } = {}) {
  const id = useId();
  const items = ['소개', '변경 기록', '도움말'];
  const content = ['칸지결 · 매일 만나는 한자', '검색 속도를 개선했어요.', '설정에서 언어를 변경하세요.'];
  const [index, setIndex] = useState(0);
  return (
    <div className="ws-pattern ww-tabs-sample">
      <div>
        <nav
          role="tablist"
          aria-label="앱 정보"
          onKeyDown={(e) => rovingKeyDown(e, { selector: 'button', onMove: (el) => el.click() })}
        >
          {items.map((label, i) => (
            <button
              key={label}
              role="tab"
              id={id + i}
              aria-controls={id}
              tabIndex={index === i ? 0 : -1}
              aria-selected={index === i}
              onClick={() => {
                setIndex(i);
                onChange?.(label);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <article role="tabpanel" tabIndex={0} id={id} aria-labelledby={id + index}>
          {content[index]}
        </article>
      </div>
    </div>
  );
}
export { Tabs as Demo };
`,"./web/Tags.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function Tags() {
  const all = ['교육', '모바일', '한국어'];
  const [tags, set] = useState(all);
  return (
    <div className="ws-pattern ww-tags-sample">
      <nav>
        {tags.map((x) => (
          <button key={x} aria-label={\`\${x} 태그 지우기\`} onClick={() => set(tags.filter((t) => t !== x))}>
            {x} <Icon name="close" size={16} />
          </button>
        ))}
        <mark>{tags.length}개</mark>
        <button onClick={() => set(all)}>복원</button>
      </nav>
    </div>
  );
}
export { Tags as Demo };
`,"./web/Terminal.css":`/*
 * 번외 스타일: 터미널 (WSDS 0.1.5 terminal-dark 테마, design-system docs/04-patterns/terminal-style.md).
 * 값은 terminal-dark 테마를 해석한 것이다. 면·선·빛은 강조색 투명도로만 만든다(회색 단계 없음). 모서리 0, 그림자 대신 빛.
 */
.wt {
  --wt-bg: #040804;
  --wt-panel: #0a100a;
  --wt-selected: #12301c;
  --wt-fg: #c8dec8;
  --wt-text: #a0b8a0;
  --wt-mute: #8fab8f;
  --wt-dim: #3aa860;
  --wt-green: #52ff8a;
  --wt-amber: #ffba3a;
  --wt-red: #ff6b6b;
  --wt-line: rgb(82 255 138 / 0.15);
  --wt-fill: rgb(82 255 138 / 0.03);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 100%;
  background: var(--wt-bg);
  color: var(--wt-fg);
  font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.5;
  font-variant-ligatures: none;
}
.wt *, .wt *::before, .wt *::after { box-sizing: border-box; }
.wt :is(h1, h2, h3, h4, p, ul, pre) { margin: 0; }
.wt ul { list-style: none; padding: 0; }
.wt a { color: inherit; text-decoration: none; }
.wt button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; border-radius: 0; }
.wt :is(a, button):focus-visible { outline: 1px solid var(--wt-green); outline-offset: 2px; }
.wt .grn { color: var(--wt-green); text-shadow: 0 0 12px rgb(82 255 138 / 0.4); }
.wt .amb { color: var(--wt-amber); }

/* 화면 효과 — 장식, 클릭·보조기술과 무관 */
.wt-scan { position: absolute; inset: 0; z-index: 5; pointer-events: none; background: repeating-linear-gradient(180deg, transparent 0 2px, rgb(82 255 138 / 0.025) 2px 3px); box-shadow: inset 0 0 100px rgb(82 255 138 / 0.06); }

/* 상태 줄 */
.wt-strip { display: flex; justify-content: space-between; gap: 12px; padding: 6px 24px; font-size: 11px; color: var(--wt-mute); background: rgb(82 255 138 / 0.02); border-bottom: 1px solid var(--wt-line); white-space: nowrap; overflow: hidden; }
.wt-strip b { font-weight: 400; color: var(--wt-green); }
.wt-strip .is-alert b { color: var(--wt-amber); animation: wt-blink 1.6s steps(1) infinite; }

/* 머리 */
.wt-head { position: relative; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; padding: 16px 24px; border-bottom: 1px solid rgb(82 255 138 / 0.2); }
.wt-logo { font-size: 17px; font-weight: 600; color: var(--wt-green); letter-spacing: 0.02em; text-shadow: 0 0 8px rgb(82 255 138 / 0.4); }
.wt-logo::before, .wt-tool h3::before { content: '$ '; opacity: 0.5; }
.wt-nav { justify-self: center; display: flex; gap: 18px; font-size: 12px; font-weight: 500; }
.wt-nav a { color: var(--wt-mute); transition: color 0.2s, text-shadow 0.2s; }
.wt-nav a::before { content: './'; color: var(--wt-dim); opacity: 0.8; }
.wt-nav a:hover, .wt-nav a[aria-current='page'] { color: var(--wt-green); text-shadow: 0 0 6px rgb(82 255 138 / 0.5); }
.wt .wt-chip { padding: 6px 12px; border: 1px solid var(--wt-green); color: var(--wt-green); font-size: 11px; letter-spacing: 0.06em; transition: background 0.2s, color 0.2s, box-shadow 0.2s; }
.wt .wt-chip:hover, .wt .wt-chip[aria-expanded='true'] { background: var(--wt-green); color: var(--wt-bg); box-shadow: 0 0 16px rgb(82 255 138 / 0.4); }
.wt-menu-btn { display: none; }
.wt-menu { position: absolute; top: 100%; right: 0; left: 0; z-index: 4; display: flex; flex-direction: column; padding: 8px 24px 16px; background: var(--wt-panel); border-bottom: 1px solid var(--wt-line); }
.wt-menu a { padding: 10px 0; color: var(--wt-mute); border-bottom: 1px solid rgb(82 255 138 / 0.08); }
.wt-menu a::before { content: '› '; color: var(--wt-dim); }
.wt-menu a:hover { color: var(--wt-green); }

/* 첫 화면 */
.wt-hero { padding: 40px 24px 56px; border-bottom: 1px solid var(--wt-line); }
.wt .wt-art { font-family: inherit; font-size: 13px; line-height: 1.15; white-space: pre; overflow: hidden; color: var(--wt-green); text-shadow: 0 0 10px rgb(82 255 138 / 0.35); margin-bottom: 28px; }
.wt .wt-hero h1 { font-size: clamp(28px, 4.6vw, 52px); font-weight: 500; line-height: 1.06; letter-spacing: -0.005em; text-wrap: balance; margin-bottom: 18px; }
.wt-cursor { display: inline-block; width: 0.5em; height: 0.85em; margin-left: 4px; background: var(--wt-green); animation: wt-blink-hard 1.1s steps(1) infinite; }
.wt .wt-p { max-width: 680px; font-size: 14px; line-height: 1.7; color: var(--wt-text); margin-bottom: 12px; }
.wt-p::before { content: '# '; color: var(--wt-mute); }
.wt-cmds { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
.wt .wt-btn { padding: 10px 16px; border: 1px solid var(--wt-green); color: var(--wt-green); font-size: 12px; letter-spacing: 0.04em; transition: background 0.2s, color 0.2s, box-shadow 0.2s; }
.wt .wt-btn::before, .wt .wt-ghost::before { content: '› '; }
.wt .wt-btn:hover { background: var(--wt-green); color: var(--wt-bg); box-shadow: 0 0 20px rgb(82 255 138 / 0.3); }
.wt .wt-ghost { padding: 10px 14px; color: var(--wt-mute); font-size: 12px; letter-spacing: 0.04em; transition: color 0.2s; }
.wt .wt-ghost:hover { color: var(--wt-green); }
.wt-motd { margin-top: 32px; padding: 18px 22px; border: 1px dashed var(--wt-dim); background: var(--wt-fill); max-width: 760px; }
.wt-motd-h { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--wt-amber); }
.wt-motd-h::before { content: '!'; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--wt-amber); color: var(--wt-bg); font-weight: 700; letter-spacing: 0; }
.wt .wt-motd p { font-size: 13px; line-height: 1.6; color: var(--wt-text); }
.wt-motd b { color: var(--wt-fg); }

/* 섹션 공통 */
.wt-sec { padding: 40px 24px 48px; }
.wt-sec-h { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 22px; }
.wt-sec-h h2 { font-size: 26px; font-weight: 500; line-height: 1.1; letter-spacing: -0.005em; text-wrap: balance; }
.wt-sec-h h2::before { content: '## '; color: var(--wt-dim); }
.wt-stat { font-size: 11px; letter-spacing: 0.04em; color: var(--wt-mute); }
.wt-stat b { font-weight: 400; color: var(--wt-green); }

/* 도구 격자: 1px 간격이 선이 된다. 칸은 불투명 배경 필수 */
.wt-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--wt-line); border: 1px solid var(--wt-line); }
.wt-tool { padding: 22px 20px; background: var(--wt-bg); transition: background 0.3s; }
.wt-tool:hover { background: #071107; }
.wt-id { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 11px; letter-spacing: 0.04em; color: var(--wt-mute); }
.wt-id b { font-weight: 400; color: var(--wt-green); }
.wt-id b.is-quiet { color: var(--wt-mute); }
.wt .wt-tool h3 { margin-bottom: 8px; font-size: 17px; font-weight: 600; color: var(--wt-green); letter-spacing: -0.005em; }
.wt-tool p { font-size: 13px; line-height: 1.6; color: var(--wt-text); }
.wt-tool code { background: rgb(82 255 138 / 0.1); padding: 0 4px; font: inherit; color: var(--wt-fg); }
.wt-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
.wt-badge { padding: 2px 8px; border: 1px solid var(--wt-dim); color: var(--wt-dim); font-size: 10px; letter-spacing: 0.06em; }
.wt-badge.is-live { border-color: var(--wt-green); color: var(--wt-green); }
.wt-badge.is-warn { border-color: var(--wt-amber); color: var(--wt-amber); }

/* 변경 기록 */
.wt-log { display: grid; grid-template-columns: auto 1fr; gap: 32px; }
.wt-years { position: sticky; top: 16px; align-self: start; display: flex; flex-direction: column; gap: 4px; font-size: 11px; letter-spacing: 0.04em; }
.wt-years button { text-align: left; color: var(--wt-mute); }
.wt-years button::before { content: '  '; white-space: pre; }
.wt-years button[aria-pressed='true'] { color: var(--wt-green); }
.wt-years button[aria-pressed='true']::before { content: '› '; }
.wt-years button:hover { color: var(--wt-green); }
.wt-entry { display: grid; grid-template-columns: 120px 1fr; gap: 24px; padding: 18px 0; border-bottom: 1px solid rgb(82 255 138 / 0.1); }
.wt-entry:last-child { border-bottom: 0; }
.wt-date { padding-top: 3px; font-size: 11px; color: var(--wt-mute); font-variant-numeric: tabular-nums; }
.wt .wt-entry h3 { margin-bottom: 6px; font-size: 17px; font-weight: 600; color: var(--wt-green); }
.wt-entry h3 small { margin-left: 8px; font-size: 13px; font-weight: 400; color: var(--wt-mute); }
.wt .wt-entry p { max-width: 680px; font-size: 13px; line-height: 1.6; color: var(--wt-text); }
.wt-files { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; font-size: 11px; color: var(--wt-mute); }
.wt-files a { color: var(--wt-dim); transition: color 0.2s, text-shadow 0.2s; }
.wt-files a:hover { color: var(--wt-green); text-shadow: 0 0 6px rgb(82 255 138 / 0.4); }
.wt-empty { padding: 18px 0; color: var(--wt-mute); }

/* 사람 카드 */
.wt-people { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.wt-person { padding: 18px; border: 1px solid var(--wt-line); background: rgb(82 255 138 / 0.02); transition: border-color 0.3s, box-shadow 0.3s; }
.wt-person:hover, .wt-person:focus-within { border-color: var(--wt-green); box-shadow: 0 0 24px rgb(82 255 138 / 0.1); }
.wt-person-h { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
.wt-av { display: grid; place-items: center; flex: none; width: 44px; height: 44px; font-family: 'VT323', ui-monospace, monospace; font-size: 28px; background: var(--wt-green); color: var(--wt-bg); }
.wt-av.is-amber { background: var(--wt-amber); }
.wt-av.is-red { background: var(--wt-red); color: var(--wt-bg); }
.wt-av.is-dim { background: var(--wt-dim); }
.wt-person h3 { font-size: 14px; font-weight: 600; color: var(--wt-green); }
.wt-person h3::before { content: '@'; }
.wt-role { font-size: 11px; letter-spacing: 0.04em; color: var(--wt-mute); }
.wt .wt-person p { margin-bottom: 10px; font-size: 12px; line-height: 1.6; color: var(--wt-text); }
.wt-key { font-size: 10px; color: var(--wt-mute); word-break: break-all; }
.wt-key b { font-weight: 400; color: var(--wt-dim); }

/* 마무리 */
.wt-end { padding: 56px 24px; text-align: center; border-top: 1px solid var(--wt-line); }
.wt .wt-end .wt-art { font-size: 14px; line-height: 1; opacity: 0.75; margin-bottom: 20px; }
.wt .wt-end h2 { font-size: 34px; font-weight: 500; line-height: 1.05; margin-bottom: 16px; }
.wt .wt-end .wt .wt-p { margin: 0 auto 20px; max-width: 540px; font-size: 13px; }

@keyframes wt-blink { 50% { opacity: 0.3; } }
@keyframes wt-blink-hard { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .wt-strip .is-alert b, .wt-cursor { animation: none; } }

/* 반응형: 미리보기 폭 기준(컨테이너 쿼리) */
.wt { container-type: inline-size; }
@container (max-width: 1100px) { .wt-grid { grid-template-columns: repeat(2, 1fr); } .wt-people { grid-template-columns: repeat(2, 1fr); } }
@container (max-width: 720px) {
  .wt-strip { font-size: 9px; padding: 6px 16px; } .wt-strip .is-optional { display: none; }
  .wt-head { grid-template-columns: 1fr auto auto; padding: 14px 16px; }
  .wt-nav { display: none; } .wt-menu-btn { display: inline-block; } .wt-help { display: none; }
  .wt-hero, .wt-sec, .wt-end { padding-left: 16px; padding-right: 16px; }
  .wt-art { font-size: 10px; } .wt .wt-hero h1 { font-size: 26px; }
  .wt-grid { grid-template-columns: 1fr; }
  .wt-log { grid-template-columns: 1fr; gap: 16px; } .wt-years { position: static; flex-direction: row; flex-wrap: wrap; gap: 12px; }
  .wt-entry { grid-template-columns: 1fr; gap: 6px; }
  .wt-people { grid-template-columns: 1fr 1fr; gap: 12px; }
}
@container (min-width: 721px) { .wt-menu { display: none; } }
`,"./web/Terminal.tsx":`import { useState } from 'react';
import type { ReactNode } from 'react';
import './Terminal.css';

/*
 * 번외 스타일: 터미널. WSDS terminal-dark 테마와 docs/04-patterns/terminal-style.md 를 따른다.
 * 예시 문구는 스튜디오 개발 도구로 바꿔 넣은 것이다. 프롬프트 기호($ › # ## ./ @)는 CSS 로만 붙인다.
 */

const NAV = ['tools', 'changelog', 'team', 'docs'];

const ART = [
  '+----------------------------------------------+',
  '|                                              |',
  '|   w h i t e s h e e p  /  s t u d i o        |',
  '|   ---------------------------------          |',
  '|   tokens . figma sync . kit export . qa      |',
  '|                                              |',
  '+----------------------------------------------+',
].join('\\n');

export function Strip() {
  return (
    <div className="wt-strip" aria-hidden="true">
      <span>
        branch: <b>main</b>
      </span>
      <span>
        tokens: <b>398</b>
      </span>
      <span className="is-optional">
        themes: <b>6</b>
      </span>
      <span className="is-optional">
        ci: <b>manual</b>
      </span>
      <span className="is-alert">
        notice: <b>0.1.5 released</b>
      </span>
    </div>
  );
}

/** 머리: 로고 · 내비 · 도움 버튼. 좁은 폭에서는 메뉴 버튼과 펼침 패널(원본에 없던 모바일 메뉴). */
export function Head({ current = 'tools' }: { current?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="wt-head" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a className="wt-logo" href="#wt-top" aria-label="whitesheep 홈">
        whitesheep/
      </a>
      <nav className="wt-nav" aria-label="섹션">
        {NAV.map((n) => (
          <a key={n} href={\`#wt-\${n}\`} aria-current={n === current ? 'page' : undefined}>
            {n}
          </a>
        ))}
      </nav>
      <button className="wt-chip wt-help" type="button">
        /help — type ?
      </button>
      <button className="wt-chip wt-menu-btn" type="button" aria-expanded={open} aria-controls="wt-menu" onClick={() => setOpen((v) => !v)}>
        {open ? 'close' : 'menu'}
      </button>
      {open && (
        <nav id="wt-menu" className="wt-menu" aria-label="섹션">
          {NAV.map((n) => (
            <a key={n} href={\`#wt-\${n}\`} onClick={() => setOpen(false)}>
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section className="wt-hero" id="wt-top">
      <pre className="wt-art" role="img" aria-label="whitesheep studio">
        {ART}
      </pre>
      <h1>
        we keep the <span className="grn">design tokens</span> honest.
        <br />
        and the <span className="amb">release notes</span> boring.
        <span className="wt-cursor" aria-hidden="true" />
      </h1>
      <p className="wt-p">
        studio-cli is the small toolbox behind every whitesheep app: token validation, figma variable sync, catalog exports and contrast checks.
      </p>
      <p className="wt-p">no account, no telemetry. run it locally, read the diff, push when you are ready.</p>
      <div className="wt-cmds">
        <a className="wt-btn" href="#wt-tools">
          npm i -g studio-cli
        </a>
        <a className="wt-ghost" href="#wt-changelog">
          read the changelog
        </a>
        <a className="wt-ghost" href="#wt-team">
          meet the team
        </a>
      </div>
      <div className="wt-motd" role="note" aria-label="오늘의 알림">
        <div className="wt-motd-h" aria-hidden="true">
          message of the day
        </div>
        <p>
          <b>wsds 0.1.5</b> adds the optional <b>terminal-dark</b> theme — square corners, mono type, glow instead of shadow. existing themes are untouched.
        </p>
      </div>
    </section>
  );
}

const TOOLS = [
  {
    name: 'validate',
    body: 'Checks token types, layers and references, then measures 14 contrast pairs per theme.',
    badges: [['v0.1.5', 'live'], ['python']],
    status: 'active',
  },
  {
    name: 'figma-sync',
    body: 'Pushes semantic variables to Figma as modes. Refuses to overwrite when the file has fewer modes.',
    badges: [['v2.0', 'live'], ['figma'], ['use carefully', 'warn']],
    status: 'active',
  },
  {
    name: 'kit-export',
    body: 'Bundles one catalog example with its relative imports into a zip you can drop into a React app.',
    badges: [['v0.2', 'live'], ['react']],
    status: 'active',
  },
  {
    name: 'contrast',
    body: 'Prints WCAG ratios for any two tokens. Try \`contrast text.muted surface.primary\`.',
    badges: [['v1.1', 'live'], ['a11y']],
    status: 'active',
  },
  {
    name: './icons',
    body: 'Extracts only the Material Symbols your source actually references. 69 icons today.',
    badges: [['v1.0', 'live'], ['svg']],
    status: 'active',
  },
  {
    name: './legacy',
    body: 'Old Godot theme exporter. Kept for two games that still pin it. No new features.',
    badges: [['godot'], ['frozen']],
    status: 'quiet',
  },
] as const;

/** 1px 간격 머리카락 격자. 칸 전체가 링크가 되면 칸이 누르기 영역이다. */
export function Tools() {
  return (
    <section className="wt-sec" id="wt-tools" aria-labelledby="wt-tools-h">
      <div className="wt-sec-h">
        <h2 id="wt-tools-h">
          tools — <span className="grn">small, sharp, local.</span>
        </h2>
        <span className="wt-stat">
          6 tools · <b>5 active</b> · MIT
        </span>
      </div>
      <ul className="wt-grid">
        {TOOLS.map((t, i) => (
          <li key={t.name} className="wt-tool">
            <div className="wt-id">
              <span aria-hidden="true">// {String(i + 1).padStart(2, '0')}</span>
              <b className={t.status === 'quiet' ? 'is-quiet' : undefined}>{t.status}</b>
            </div>
            <h3>{t.name}</h3>
            <p>{t.body.split('\`').map((part, j) => (j % 2 ? <code key={j}>{part}</code> : part))}</p>
            <div className="wt-badges">
              {t.badges.map(([label, kind]) => (
                <span key={label} className={\`wt-badge\${kind ? \` is-\${kind}\` : ''}\`}>
                  {label}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LOG: Record<string, { date: string; title: string; code: string; body: string; files: string[] }[]> = {
  '2026': [
    {
      date: '2026-12-21',
      title: 'wsds 0.1.5',
      code: '— "phosphor"',
      body: 'optional terminal-dark theme and a style guide. muted text raised from 3.9:1 to 7.7:1 before anyone noticed.',
      files: ['diff (16 tokens)', 'contrast table', 'style guide'],
    },
    {
      date: '2026-12-21',
      title: 'wsds 0.1.4',
      code: '— "nine more"',
      body: 'nine component specs, a foldable layout pattern and 75 component tokens. no existing value changed.',
      files: ['diff (75 tokens)', 'selection guide'],
    },
    {
      date: '2026-12-15',
      title: 'wsds 0.1.2',
      code: '— "reading light"',
      body: 'a calmer theme for reading apps. figma now has five modes, which is four more than some files allow.',
      files: ['diff (9 tokens)', 'figma notes'],
    },
  ],
  '2025': [],
};

/** 연도 레일 + 날짜·제목·본문·파일 링크. 비어 있는 연도는 지어내지 않고 비었다고 말한다. */
export function Changelog() {
  const years = ['2026', '2025'];
  const [year, setYear] = useState(years[0]);
  const items = LOG[year];
  return (
    <section className="wt-sec" id="wt-changelog" aria-labelledby="wt-log-h">
      <div className="wt-sec-h">
        <h2 id="wt-log-h">
          changelog — <span className="amb">things we shipped.</span>
        </h2>
        <span className="wt-stat">
          last 30 days · <b>3 releases</b>
        </span>
      </div>
      <div className="wt-log">
        <div className="wt-years" role="group" aria-label="연도">
          {years.map((y) => (
            <button key={y} type="button" aria-pressed={y === year} onClick={() => setYear(y)}>
              {y} — {y === years[0] ? 'current' : 'archive'}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {items.length === 0 && <p className="wt-empty">no entries for {year} yet.</p>}
          {items.map((e) => (
            <article key={e.title} className="wt-entry">
              <time className="wt-date" dateTime={e.date}>
                {e.date}
              </time>
              <div>
                <h3>
                  {e.title}
                  <small>{e.code}</small>
                </h3>
                <p>{e.body}</p>
                <div className="wt-files">
                  {e.files.map((f) => (
                    <a key={f} href="#wt-changelog">
                      {f}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PEOPLE = [
  { name: 'sheep', role: 'lead · tokens', bio: 'keeps the semantic layer small and says no to new grays.', key: '7A1C 0B44 21EE 9F03', tone: '' },
  { name: 'mori', role: 'design · mobile', bio: 'draws islands, folds and the occasional terminal.', key: '3E90 5C12 AA07 4410', tone: 'is-amber' },
  { name: 'kit', role: 'eng · catalog', bio: 'writes the zip exporter and the tests that keep it honest.', key: '91F2 6D3B 0C58 E7A1', tone: 'is-red' },
  { name: 'gale', role: 'qa · a11y', bio: 'turns on 200% text and reduced motion before reading your PR.', key: '24BD 8E61 F390 1C7D', tone: 'is-dim' },
];
export function People() {
  return (
    <section className="wt-sec" id="wt-team" aria-labelledby="wt-team-h">
      <div className="wt-sec-h">
        <h2 id="wt-team-h">
          team — <span className="grn">@four_humans</span>
        </h2>
        <span className="wt-stat">
          since <b>2018-04-22</b>
        </span>
      </div>
      <ul className="wt-people">
        {PEOPLE.map((p) => (
          <li key={p.name} className="wt-person">
            <div className="wt-person-h">
              <span className={\`wt-av \${p.tone}\`} aria-hidden="true">
                {p.name[0].toUpperCase()}
              </span>
              <div>
                <h3>{p.name}</h3>
                <div className="wt-role">{p.role}</div>
              </div>
            </div>
            <p>{p.bio}</p>
            <div className="wt-key">
              pgp: <b>{p.key}</b>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function End() {
  return (
    <section className="wt-end" aria-labelledby="wt-end-h">
      <pre className="wt-art" aria-hidden="true">
        {'-----  end of file  -----\\n[########################]'}
      </pre>
      <h2 id="wt-end-h">
        found a bad token? <span className="grn">open an issue.</span>
      </h2>
      <p className="wt-p">or send a patch with the contrast numbers. either way: thanks for reading this far.</p>
      <a className="wt-btn" href="#wt-top">
        git clone design-system
      </a>
    </section>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="wt">
      {children}
      <div className="wt-scan" aria-hidden="true" />
    </div>
  );
}
`,"./web/TerminalChangelog.tsx":`import { Shell, Changelog } from './Terminal';

/** 번외 스타일: 터미널. 규칙은 design-system docs/04-patterns/terminal-style.md. */
export function Demo(_: { thumb?: boolean } = {}) {
  return (
    <Shell>
      <Changelog />
    </Shell>
  );
}
`,"./web/TerminalLanding.tsx":`import { Shell, Strip, Head, Hero, End } from './Terminal';

/** 번외 스타일: 터미널. 규칙은 design-system docs/04-patterns/terminal-style.md. */
export function Demo(_: { thumb?: boolean } = {}) {
  return (
    <Shell>
      <Strip />
      <Head />
      <Hero />
      <End />
    </Shell>
  );
}
`,"./web/TerminalTeam.tsx":`import { Shell, People } from './Terminal';

/** 번외 스타일: 터미널. 규칙은 design-system docs/04-patterns/terminal-style.md. */
export function Demo(_: { thumb?: boolean } = {}) {
  return (
    <Shell>
      <People />
    </Shell>
  );
}
`,"./web/TerminalTools.tsx":`import { Shell, Tools } from './Terminal';

/** 번외 스타일: 터미널. 규칙은 design-system docs/04-patterns/terminal-style.md. */
export function Demo(_: { thumb?: boolean } = {}) {
  return (
    <Shell>
      <Tools />
    </Shell>
  );
}
`,"./web/TextInput.tsx":`import { useState } from 'react';
import '../patterns.css';
export function TextInput({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [n, set] = useState(0);
  return (
    <div className="ws-pattern ww-text-input-sample" onChange={onChange}>
      <label>
        제목
        <input placeholder="문의 제목" />
      </label>
      <label>
        내용
        <textarea rows={4} maxLength={200} onChange={(e) => set(e.target.value.length)} />
      </label>
      <output>{n}/200</output>
    </div>
  );
}
export { TextInput as Demo };
`,"./web/ThreadPanel.tsx":`import { ThreadPanel } from '../common/Comms';

/** WSDS 1.4.0 Thread panel 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ThreadPanel thumb={thumb} />;
}
`,"./web/TimePicker.tsx":`import { TimePicker } from '../common/Life';

/** WSDS 1.4.0 Time picker 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimePicker thumb={thumb} />;
}
`,"./web/Timeline.tsx":`import { Timeline } from '../common/Work';

/** WSDS 1.3.0 Timeline 명세의 web 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timeline thumb={thumb} />;
}
`,"./web/Timer.tsx":`import { Timer } from '../common/Plus';

/** WSDS 1.2.0 Timer 명세의 web 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timer thumb={thumb} />;
}
`,"./web/Timesheet.tsx":`import { Timesheet } from '../common/BizData';

/** WSDS 1.5.0 Timesheet 명세의 web 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timesheet thumb={thumb} />;
}
`,"./web/Toast.tsx":`import { Toast } from '../common/Feedback';

/** WSDS Toast 명세의 web 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Toast thumb={thumb} />;
}
`,"./web/TokenKit.tsx":`import { TokenKit } from '../common/Foundations';

/** WSDS 0.2.0 토큰 킷의 web 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenKit thumb={thumb} />;
}
`,"./web/Tooltip.tsx":`import { useState, useId } from 'react';
import '../patterns.css';
export function Tooltip({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [open, set] = useState(thumb);
  return (
    <div className="ws-pattern ww-tooltip-sample">
      <button
        aria-describedby={id}
        onFocus={() => set(true)}
        onMouseEnter={() => set(true)}
        onBlur={() => set(false)}
        onMouseLeave={() => set(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') set(false);
        }}
      >
        베타 버전 ⓘ
      </button>
      {open && (
        <div className="toast" role="tooltip" id={id}>
          출시 전 기능을 체험하는 버전입니다.
        </div>
      )}
    </div>
  );
}
export { Tooltip as Demo };
`,"./web/TreeView.tsx":`import { TreeView } from '../common/Extras';

/** WSDS 0.1.9 명세의 web 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <TreeView />;
}
`,"./web/TurnOrder.tsx":`import { TurnOrder } from '../common/Battle';

/** WSDS 1.4.0 Turn order 명세의 web 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TurnOrder thumb={thumb} />;
}
`,"./web/VersionCompare.tsx":`import { VersionCompare } from '../common/Biz';

/** WSDS 1.5.0 Version compare 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VersionCompare thumb={thumb} />;
}
`,"./web/VideoPlayer.tsx":`import { VideoPlayer } from '../common/Life';

/** WSDS 1.4.0 Video player 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VideoPlayer thumb={thumb} />;
}
`,"./web/VirtualJoystick.tsx":`import { VirtualJoystick } from '../common/Game';

/** WSDS 1.2.0 Virtual joystick 명세의 web 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VirtualJoystick thumb={thumb} />;
}
`,"./web/WeeklySchedule.tsx":`import { WeeklySchedule } from '../common/Life';

/** WSDS 1.4.0 Weekly schedule 명세의 web 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklySchedule thumb={thumb} />;
}
`,"./web/Wizard.tsx":`import { Wizard } from '../common/Navigation';

/** WSDS Stepper · Wizard 명세의 web 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Wizard thumb={thumb} />;
}
`,"./web/WorkflowBuilder.tsx":`import { WorkflowBuilder } from '../common/Biz';

/** WSDS 1.5.0 Workflow builder 명세의 web 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkflowBuilder thumb={thumb} />;
}
`,"./web/base.css":`/*
 * 웹 바탕. 루트에 class="ws ww".
 * 기준: 본문 16px, 컨트롤 높이 40(작게 32 · 크게 48), 모서리 8, 본문 최대 폭 1120.
 * 폭에 따른 배치는 @container ws (max-width: …) 로 쓴다. 구간: 좁음 ≤ 640, 중간 ≤ 960.
 */
.ww {
  font-size: 16px;
  line-height: 1.6;
}

/* 버튼 — is-primary 주 동작 · is-secondary 테두리 · is-tertiary 글자만 · is-danger 위험. 크기 is-sm · (기본) · is-lg */
.ww-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border-radius: var(--ws-radius-sm);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  transition: background-color var(--ws-dur-1) var(--ws-ease), box-shadow var(--ws-dur-1) var(--ws-ease), color var(--ws-dur-1) var(--ws-ease);
}
.ww-btn.is-primary { background: var(--ws-primary); color: var(--ws-on-primary); }
.ww-btn.is-primary:hover { background: color-mix(in srgb, var(--ws-primary) 88%, var(--ws-on)); }
.ww-btn.is-secondary { box-shadow: inset 0 0 0 1px var(--ws-outline); color: var(--ws-on); background: var(--ws-surface); }
.ww-btn.is-secondary:hover { background: var(--ws-surface-low); }
.ww-btn.is-tertiary { color: var(--ws-primary); padding: 0 10px; }
.ww-btn.is-tertiary:hover { background: var(--ws-hover); }
.ww-btn.is-danger { background: var(--ws-danger); color: var(--ws-on-danger); }
.ww-btn.is-sm { min-height: 32px; padding: 0 12px; font-size: 14px; border-radius: 6px; }
.ww-btn.is-lg { min-height: 48px; padding: 0 22px; font-size: 16px; }
.ww-btn:disabled,
.ww-btn[aria-disabled='true'] { opacity: 0.4; cursor: not-allowed; }

/* 아이콘만 있는 버튼 — 40×40, aria-label 필수 */
.ww-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: var(--ws-radius-sm);
  color: var(--ws-on-variant);
  transition: background-color var(--ws-dur-1) var(--ws-ease);
}
.ww-icon-btn:hover { background: var(--ws-hover); color: var(--ws-on); }

/* 입력 칸 — 라벨은 위, 도움말·오류는 아래 */
.ww-field { display: flex; flex-direction: column; gap: 6px; }
.ww-label { font-size: 14px; font-weight: 500; color: var(--ws-on); }
.ww-label .is-required { color: var(--ws-danger); margin-left: 2px; }
.ww-input {
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--ws-outline);
  border-radius: var(--ws-radius-sm);
  background: var(--ws-surface);
  color: var(--ws-on);
  font-size: 15px;
  transition: border-color var(--ws-dur-1) var(--ws-ease), box-shadow var(--ws-dur-1) var(--ws-ease);
}
.ww-input::placeholder { color: var(--ws-on-muted); }
.ww-input:hover { border-color: var(--ws-on); }
.ww-input:focus-visible { outline: 0; border-color: var(--ws-primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ws-primary) 28%, transparent); }
.ww-input[aria-invalid='true'] { border-color: var(--ws-danger); }
.ww-input:disabled { background: var(--ws-surface-high); color: var(--ws-on-muted); border-color: var(--ws-outline-variant); cursor: not-allowed; }
textarea.ww-input { padding: 10px 12px; min-height: 96px; resize: vertical; line-height: 1.6; }
.ww-help { font-size: 13px; color: var(--ws-on-muted); }
.ww-error { display: flex; align-items: center; gap: 4px; font-size: 13px; color: var(--ws-danger); }

/* 링크 */
.ww-link { color: var(--ws-primary); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.ww-link:hover { text-decoration-thickness: 2px; }

/* 떠 있는 목록(드롭다운·메뉴·자동완성) */
.ww-menu {
  min-width: 180px;
  padding: 6px;
  border: 1px solid var(--ws-hairline);
  border-radius: var(--ws-radius-md);
  background: var(--ws-surface);
  box-shadow: var(--ws-shadow-2);
}
.ww-menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 38px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 14px;
  color: var(--ws-on);
  cursor: pointer;
}
.ww-menu-item:hover,
.ww-menu-item.is-active { background: var(--ws-hover); }
.ww-menu-item[aria-selected='true'],
.ww-menu-item[aria-checked='true'] { color: var(--ws-primary); font-weight: 500; }

/* 판 · 제목 · 보조 글 */
.ww-card {
  border: 1px solid var(--ws-hairline);
  border-radius: var(--ws-radius-md);
  background: var(--ws-surface);
  padding: 20px;
}
.ww-h1 { font-size: 28px; line-height: 1.35; font-weight: 700; letter-spacing: -0.4px; }
.ww-h2 { font-size: 22px; line-height: 1.4; font-weight: 700; letter-spacing: -0.3px; }
.ww-h3 { font-size: 18px; line-height: 1.45; font-weight: 700; }
.ww-muted { font-size: 14px; color: var(--ws-on-muted); }

/* 딤 */
.ww-scrim {
  position: fixed;
  inset: 0;
  z-index: var(--ws-z-overlay);
  background: var(--ws-scrim);
  animation: ww-fade var(--ws-dur-2) var(--ws-ease) both;
}
@keyframes ww-fade {
  from { opacity: 0; }
}
`,"./windows/ApprovalLine.tsx":`import { ApprovalLine } from '../common/Biz';

/** WSDS 1.5.0 Approval line 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ApprovalLine thumb={thumb} />;
}
`,"./windows/AudioPlayer.tsx":`import { AudioPlayer } from '../common/Plus';

/** WSDS 1.2.0 Audio player 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AudioPlayer thumb={thumb} />;
}
`,"./windows/AuditLog.tsx":`import { AuditLog } from '../common/Biz';

/** WSDS 1.5.0 Audit log 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AuditLog thumb={thumb} />;
}
`,"./windows/AutoSuggest.tsx":`import { SearchField } from '../common/Navigation';

/** WSDS Search Field 명세의 windows 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <SearchField thumb={thumb} />;
}
`,"./windows/AvatarGroup.tsx":`import { AvatarGroup } from '../common/Plus';

/** WSDS 1.2.0 Avatar group 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AvatarGroup thumb={thumb} />;
}
`,"./windows/BlockEditor.tsx":`import { BlockEditor } from '../common/Comms';

/** WSDS 1.4.0 Block editor 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BlockEditor thumb={thumb} />;
}
`,"./windows/BoardList.tsx":`import { BoardList } from '../common/Comms';

/** WSDS 1.4.0 Board list 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardList thumb={thumb} />;
}
`,"./windows/BoardPost.tsx":`import { BoardPost } from '../common/Comms';

/** WSDS 1.4.0 Board post 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardPost thumb={thumb} />;
}
`,"./windows/BreadcrumbBar.tsx":`import { Breadcrumb } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Breadcrumb />;
}
`,"./windows/Calendar.tsx":`import { Calendar } from '../common/Plus';

/** WSDS 1.2.0 Calendar 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Calendar thumb={thumb} />;
}
`,"./windows/CartItem.tsx":`import { CartItem } from '../common/Work';

/** WSDS 1.3.0 Cart item 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CartItem thumb={thumb} />;
}
`,"./windows/ChannelMessage.tsx":`import { ChannelMessage } from '../common/Comms';

/** WSDS 1.4.0 Channel message 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChannelMessage thumb={thumb} />;
}
`,"./windows/ChatBubble.tsx":`import { ChatBubble } from '../common/Plus';

/** WSDS 1.2.0 Chat bubble 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChatBubble thumb={thumb} />;
}
`,"./windows/CheckRadio.tsx":`import { CheckRadio } from '../common/Selection';

/** WSDS Checkbox · Radio 명세의 windows 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <CheckRadio />;
}
`,"./windows/Coachmark.tsx":`import { Coachmark } from '../common/Extras';

/** WSDS 0.1.9 명세의 windows 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Coachmark />;
}
`,"./windows/CodeBlock.tsx":`import { CodeBlock } from '../common/Life';

/** WSDS 1.4.0 Code block 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CodeBlock thumb={thumb} />;
}
`,"./windows/ComboBox.tsx":`import { Picker } from '../common/Selection';

/** WSDS Select · Picker 명세의 windows 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Picker thumb={thumb} />;
}
`,"./windows/CommandBar.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function CommandBar({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, set] = useState(thumb);
  const [msg, report] = useState('');
  function run(x: string) {
    report(x + ' 선택');
    set(false);
  }
  return (
    <div className="ws-pattern wn-command-bar-sample">
      <nav>
        <button className="primary" onClick={() => run('새 항목')}>
          <Icon name="add" size={20} /> 새 항목
        </button>
        <button onClick={() => run('저장')}>저장</button>
        <button aria-expanded={open} onClick={() => set(!open)}>
          <Icon name="more_horiz" size={20} /> 더보기
        </button>
      </nav>
      {open && (
        <div className="rail">
          <button onClick={() => run('복제')}>복제</button>
          <button onClick={() => run('내보내기')}>내보내기</button>
        </div>
      )}
      <output>{msg}</output>
    </div>
  );
}
export { CommandBar as Demo };
`,"./windows/CommandPalette.tsx":`import { CommandPalette } from '../common/Biz';

/** WSDS 1.5.0 Command palette 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommandPalette thumb={thumb} />;
}
`,"./windows/CommentThread.tsx":`import { CommentThread } from '../common/Work';

/** WSDS 1.3.0 Comment thread 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommentThread thumb={thumb} />;
}
`,"./windows/ComparisonTable.tsx":`import { ComparisonTable } from '../common/Work';

/** WSDS 1.3.0 Comparison table 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ComparisonTable thumb={thumb} />;
}
`,"./windows/ContentDialog.css":`.wn-dialog-layer {
  display: grid;
  place-items: center;
  padding: 24px;
}
.wn-dialog {
  width: min(448px, 100%);
  max-height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: var(--ws-radius-sm);
  background: var(--ws-surface);
  box-shadow: 0 0 0 1px var(--wn-stroke), var(--ws-shadow-3);
  animation: wn-dialog-in var(--ws-dur-1) var(--ws-ease) both;
}
@keyframes wn-dialog-in {
  from { opacity: 0; transform: scale(1.04); }
}
.wn-dialog-body {
  padding: 24px;
  overflow-y: auto;
}
.wn-dialog-content {
  margin-top: 12px;
  color: var(--ws-on);
}
/* 버튼은 같은 폭으로 나란히. 주 동작이 왼쪽이다. */
.wn-dialog-actions {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 8px;
  padding: 24px;
  background: var(--ws-bg);
  border-top: 1px solid var(--wn-stroke);
}
.wn-dialog-demo {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 28px 32px;
}
.wn-dialog-demo .wn-btn { margin-top: 12px; }
`,"./windows/ContentDialog.tsx":`import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { useOverlay } from '../a11y';
import { Icon } from '../Icon';
import './ContentDialog.css';

export type ContentDialogProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  /** 주 동작. 가장 왼쪽에 놓이고 Enter 로 실행된다. */
  primaryLabel: string;
  onPrimary: () => void;
  /** 두 번째 동작(선택). */
  secondaryLabel?: string;
  onSecondary?: () => void;
  /** 닫기 동작. 가장 오른쪽에 놓이고 Esc 로 실행된다. */
  closeLabel?: string;
  onClose: () => void;
};

/** 앱 창 가운데 뜨는 모달 대화상자. Windows 순서대로 주 동작이 왼쪽, 취소가 오른쪽이다. */
export function ContentDialog({ open, title, children, primaryLabel, onPrimary, secondaryLabel, onSecondary, closeLabel = '취소', onClose }: ContentDialogProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onClose, { initialFocus: '.wn-dialog-actions .is-accent' });
  const titleId = useId();
  const bodyId = useId();
  if (!open) return null;
  return (
    <div className="wn-smoke wn-dialog-layer">
      <div ref={ref} className="wn-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={bodyId} onKeyDown={onKeyDown}>
        <div className="wn-dialog-body">
          <h2 id={titleId} className="wn-subtitle">{title}</h2>
          <div id={bodyId} className="wn-dialog-content">{children}</div>
        </div>
        <div className="wn-dialog-actions">
          <button className="wn-btn is-accent" onClick={onPrimary}>{primaryLabel}</button>
          {secondaryLabel && <button className="wn-btn" onClick={onSecondary}>{secondaryLabel}</button>}
          <button className="wn-btn" onClick={onClose}>{closeLabel}</button>
        </div>
      </div>
    </div>
  );
}

export function Demo({ thumb = false }: { thumb?: boolean }) {
  const [open, setOpen] = useState(thumb);
  const [result, setResult] = useState('변경 내용이 3건 있습니다.');
  const finish = (message: string) => { setResult(message); setOpen(false); };
  return (
    <div className="wn-dialog-demo">
      <p className="wn-subtitle">N5 필수 한자.kjdeck</p>
      <p className="wn-caption" role="status">{result}</p>
      <button className="wn-btn" onClick={() => setOpen(true)}><Icon name="close" size={16} />창 닫기</button>
      <ContentDialog
        open={open}
        title="변경 내용을 저장할까요?"
        primaryLabel="저장"
        onPrimary={() => finish('저장하고 닫았습니다.')}
        secondaryLabel="저장 안 함"
        onSecondary={() => finish('저장하지 않고 닫았습니다.')}
        onClose={() => finish('닫기를 취소했습니다.')}
      >
        <p>「N5 필수 한자」에 저장하지 않은 변경 내용이 3건 있습니다. 저장하지 않으면 사라집니다.</p>
      </ContentDialog>
    </div>
  );
}
`,"./windows/ContextMenu.tsx":`import { useState } from 'react';
import { useOverlay } from '../a11y';
import '../patterns.css';
export function ContextMenu({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, set] = useState(thumb);
  const [msg, report] = useState('');
  const overlay = useOverlay<HTMLElement>(open, () => set(false));
  return (
    <div className="ws-pattern wn-context-menu-sample">
      <button
        onContextMenu={(e) => {
          e.preventDefault();
          set(true);
        }}
        onClick={() => set(true)}
      >
        山 · 산 산　⋯
      </button>
      {open && (
        <article className="rail" {...overlay}>
          {['복사', '이름 변경', '삭제'].map((x) => (
            <button
              key={x}
              onClick={() => {
                report(x + ' 선택');
                set(false);
              }}
            >
              {x}
            </button>
          ))}
        </article>
      )}
      <output>{msg}</output>
    </div>
  );
}
export { ContextMenu as Demo };
`,"./windows/Coupon.tsx":`import { Coupon } from '../common/Work';

/** WSDS 1.3.0 Coupon 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Coupon thumb={thumb} />;
}
`,"./windows/DashboardGrid.tsx":`import { DashboardGrid } from '../common/Dash';

/** WSDS 1.4.0 Dashboard grid 명세의 windows 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashboardGrid thumb={thumb} />;
}
`,"./windows/DataTable.tsx":`import { DataTable } from '../common/More';

/** WSDS Data table 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <DataTable />;
}
`,"./windows/DatePicker.tsx":`import { DatePicker } from '../common/Display';

/** WSDS Date Picker 명세의 windows 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <DatePicker thumb={thumb} />;
}
`,"./windows/DirectNote.tsx":`import { DirectNote } from '../common/Comms';

/** WSDS 1.4.0 Direct note 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DirectNote thumb={thumb} />;
}
`,"./windows/EditableGrid.tsx":`import { EditableGrid } from '../common/BizData';

/** WSDS 1.5.0 Editable grid 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditableGrid thumb={thumb} />;
}
`,"./windows/EmptyState.tsx":`import { EmptyState } from '../common/Display';

/** WSDS Empty State 명세의 windows 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <EmptyState />;
}
`,"./windows/Expander.tsx":`import { Accordion } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Accordion />;
}
`,"./windows/FileBrowser.tsx":`import { FileBrowser } from '../common/Biz';

/** WSDS 1.5.0 File browser 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FileBrowser thumb={thumb} />;
}
`,"./windows/FileUpload.tsx":`import { FileUpload } from '../common/Extras';

/** WSDS 0.1.9 명세의 windows 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FileUpload />;
}
`,"./windows/FilterBar.tsx":`import { FilterBar } from '../common/Dash';

/** WSDS 1.4.0 Dashboard filter bar 명세의 windows 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FilterBar thumb={thumb} />;
}
`,"./windows/FilterChips.tsx":`import { FilterChips } from '../common/More';

/** WSDS Filter chips 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FilterChips />;
}
`,"./windows/FlashCard.tsx":`import { FlashCard } from '../common/Plus';

/** WSDS 1.2.0 Flash card 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlashCard thumb={thumb} />;
}
`,"./windows/FlipView.tsx":`import { Carousel } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Carousel />;
}
`,"./windows/FunnelChart.tsx":`import { FunnelChart } from '../common/Dash';

/** WSDS 1.4.0 Funnel chart 명세의 windows 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FunnelChart thumb={thumb} />;
}
`,"./windows/GanttChart.tsx":`import { GanttChart } from '../common/Work';

/** WSDS 1.3.0 Gantt chart 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GanttChart thumb={thumb} />;
}
`,"./windows/Heatmap.tsx":`import { Heatmap } from '../common/Plus';

/** WSDS 1.2.0 Activity heatmap 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Heatmap thumb={thumb} />;
}
`,"./windows/HigChart.tsx":`import { Chart } from '../common/Hig';

/** WSDS 0.3.2 명세의 windows 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Chart thumb={thumb} />;
}
`,"./windows/HigCollection.tsx":`import { Collection } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Collection thumb={thumb} desktop />;
}
`,"./windows/HigColorPicker.tsx":`import { ColorPicker } from '../common/Hig';

/** WSDS 0.3.2 명세의 windows 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColorPicker thumb={thumb} />;
}
`,"./windows/HigEditMenu.tsx":`import { EditMenu } from '../common/Hig';

/** WSDS 0.3.2 명세의 windows 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditMenu thumb={thumb} vertical={true} />;
}
`,"./windows/HigGauge.tsx":`import { Gauge } from '../common/Hig';

/** WSDS 0.3.2 명세의 windows 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Gauge thumb={thumb} />;
}
`,"./windows/HigImageView.tsx":`import { ImageView } from '../common/Hig';

/** WSDS 0.3.2 명세의 windows 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImageView thumb={thumb} />;
}
`,"./windows/HigPageControl.tsx":`import { PageControl } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PageControl thumb={thumb} />;
}
`,"./windows/HigPopover.tsx":`import { Popover } from '../common/Hig';

/** WSDS 0.3.2 명세의 windows 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Popover thumb={thumb} />;
}
`,"./windows/HigSplitView.tsx":`import { SplitView } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplitView thumb={thumb} platform="windows" />;
}
`,"./windows/HigTokenField.tsx":`import { TokenField } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenField thumb={thumb} />;
}
`,"./windows/IconSet.tsx":`import { IconSet } from '../common/Foundations';

/** WSDS 0.2.0 아이콘 가이드의 windows 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IconSet thumb={thumb} />;
}
`,"./windows/ImportMapper.tsx":`import { ImportMapper } from '../common/BizData';

/** WSDS 1.5.0 Import mapper 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImportMapper thumb={thumb} />;
}
`,"./windows/InfoBadge.tsx":`import { BadgeIcons } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <BadgeIcons />;
}
`,"./windows/InvoiceForm.tsx":`import { InvoiceForm } from '../common/BizData';

/** WSDS 1.5.0 Invoice form 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvoiceForm thumb={thumb} />;
}
`,"./windows/JournalEntry.tsx":`import { JournalEntry } from '../common/BizData';

/** WSDS 1.5.0 Journal entry 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JournalEntry thumb={thumb} />;
}
`,"./windows/KanbanBoard.tsx":`import { KanbanBoard } from '../common/Work';

/** WSDS 1.3.0 Kanban board 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KanbanBoard thumb={thumb} />;
}
`,"./windows/ListView.tsx":`import { ListItem } from '../common/Display';

/** WSDS List Item 명세의 windows 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ListItem />;
}
`,"./windows/MailComposer.tsx":`import { MailComposer } from '../common/Comms';

/** WSDS 1.4.0 Mail composer 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailComposer thumb={thumb} />;
}
`,"./windows/MailList.tsx":`import { MailList } from '../common/Comms';

/** WSDS 1.4.0 Mail list 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailList thumb={thumb} />;
}
`,"./windows/MailView.tsx":`import { MailView } from '../common/Comms';

/** WSDS 1.4.0 Mail view 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailView thumb={thumb} />;
}
`,"./windows/MapView.tsx":`import { MapView } from '../common/Life';

/** WSDS 1.4.0 Map view 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MapView thumb={thumb} />;
}
`,"./windows/MenuBar.tsx":`import { MenuBar } from '../common/Hig';

/** WSDS 0.3.2 Menu bar 명세의 Windows 예제(창 안 메뉴 막대, Ctrl 단축키). 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MenuBar thumb={thumb} mac={false} />;
}
`,"./windows/MessageComposer.tsx":`import { MessageComposer } from '../common/Comms';

/** WSDS 1.4.0 Message composer 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MessageComposer thumb={thumb} />;
}
`,"./windows/NavigationPane.tsx":`import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '홈', content: '최근 사용한 단어장' },
  { label: '단어장', content: '기초 한자 · 80자' },
  { label: '설정', content: '자동 저장 켜짐' },
];
export function NavigationPane({ options = defaults, onChange }: PanelProps = {}) {
  return (
    <SelectionPanel className="wn-navigation-pane-sample" options={options} onChange={onChange} vertical />
  );
}
export { NavigationPane as Demo };
`,"./windows/NumberBox.tsx":`import { NumberField } from '../common/Extras';

/** WSDS 0.1.9 명세의 windows 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <NumberField />;
}
`,"./windows/OrderTracker.tsx":`import { OrderTracker } from '../common/Work';

/** WSDS 1.3.0 Order tracker 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderTracker thumb={thumb} />;
}
`,"./windows/OrgChart.tsx":`import { OrgChart } from '../common/Biz';

/** WSDS 1.5.0 Organization chart 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrgChart thumb={thumb} />;
}
`,"./windows/OtpInput.tsx":`import { OtpInput } from '../common/Extras';

/** WSDS 0.1.9 명세의 windows 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <OtpInput />;
}
`,"./windows/Pagination.tsx":`import { Pagination } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Pagination />;
}
`,"./windows/PasswordField.tsx":`import { PasswordField } from '../common/Plus';

/** WSDS 1.2.0 Password field 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PasswordField thumb={thumb} />;
}
`,"./windows/PermissionMatrix.tsx":`import { PermissionMatrix } from '../common/Biz';

/** WSDS 1.5.0 Permission matrix 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PermissionMatrix thumb={thumb} />;
}
`,"./windows/PersonPicture.tsx":`import { AvatarDemo } from '../common/Display';

/** WSDS Avatar 명세의 windows 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <AvatarDemo />;
}
`,"./windows/PivotTable.tsx":`import { PivotTable } from '../common/BizData';

/** WSDS 1.5.0 Pivot table 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PivotTable thumb={thumb} />;
}
`,"./windows/PlanPicker.tsx":`import { PlanPicker } from '../common/Plus';

/** WSDS 1.2.0 Plan picker 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlanPicker thumb={thumb} />;
}
`,"./windows/Poll.tsx":`import { Poll } from '../common/Life';

/** WSDS 1.4.0 Poll 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Poll thumb={thumb} />;
}
`,"./windows/Progress.tsx":`import { ProgressSet } from '../common/Feedback';

/** WSDS Progress · Skeleton 명세의 windows 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <ProgressSet thumb={thumb} />;
}
`,"./windows/QrScanner.tsx":`import { QrScanner } from '../common/Life';

/** WSDS 1.4.0 QR scanner 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QrScanner thumb={thumb} />;
}
`,"./windows/QueryBuilder.tsx":`import { QueryBuilder } from '../common/BizData';

/** WSDS 1.5.0 Query builder 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QueryBuilder thumb={thumb} />;
}
`,"./windows/RangeSlider.tsx":`import { RangeSlider } from '../common/Plus';

/** WSDS 1.2.0 Range slider 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RangeSlider thumb={thumb} />;
}
`,"./windows/RatingControl.tsx":`import { Rating } from '../common/Extras';

/** WSDS 0.1.9 명세의 windows 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Rating />;
}
`,"./windows/ReactionBar.tsx":`import { ReactionBar } from '../common/Plus';

/** WSDS 1.2.0 Reaction bar 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReactionBar thumb={thumb} />;
}
`,"./windows/Receipt.tsx":`import { Receipt } from '../common/Work';

/** WSDS 1.3.0 Receipt 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Receipt thumb={thumb} />;
}
`,"./windows/ReorderList.tsx":`import { ReorderList } from '../common/Plus';

/** WSDS 1.2.0 Reorder list 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReorderList thumb={thumb} />;
}
`,"./windows/ResizablePane.tsx":`import { useState } from 'react';
import '../patterns.css';
export function ResizablePane({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [n, set] = useState(35);
  return (
    <div className="ws-pattern wn-resizable-pane-sample" onChange={onChange}>
      <label>
        탐색 창 너비
        <input type="range" min={20} max={75} value={n} onChange={(e) => set(+e.target.value)} />
        {n}%
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: n + '% 1fr' }}>
        <div className="rail">단어장</div>
        <article>山 산 산</article>
      </div>
    </div>
  );
}
export { ResizablePane as Demo };
`,"./windows/RichTextEditor.tsx":`import { RichTextEditor } from '../common/Life';

/** WSDS 1.4.0 Rich text editor 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RichTextEditor thumb={thumb} />;
}
`,"./windows/RoomBooking.tsx":`import { RoomBooking } from '../common/BizData';

/** WSDS 1.5.0 Resource booking 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomBooking thumb={thumb} />;
}
`,"./windows/SeatPicker.tsx":`import { SeatPicker } from '../common/Life';

/** WSDS 1.4.0 Seat picker 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatPicker thumb={thumb} />;
}
`,"./windows/Segmented.tsx":`import { Segmented } from '../common/More';

/** WSDS Segmented control 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Segmented />;
}
`,"./windows/SettingsCard.tsx":`import { useState } from 'react';
import '../patterns.css';
export function SettingsCard({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="ws-pattern wn-settings-card-sample" onChange={onChange}>
      <article>
        <label>
          <input type="checkbox" checked={on} onChange={() => set(!on)} />
          자동 저장
        </label>
        <p>{on ? '1분마다 변경 사항을 저장합니다.' : '직접 저장할 때만 반영합니다.'}</p>
      </article>
    </div>
  );
}
export { SettingsCard as Demo };
`,"./windows/SettingsTemplate.tsx":`import { SettingsTemplate } from '../common/Settings';

/** WSDS 0.1.8 설정 템플릿의 windows 예제. 동작은 common/Settings.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SettingsTemplate thumb={thumb} />;
}
`,"./windows/SignaturePad.tsx":`import { SignaturePad } from '../common/Work';

/** WSDS 1.3.0 Signature pad 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignaturePad thumb={thumb} />;
}
`,"./windows/Skeleton.tsx":`import { SkeletonList } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <SkeletonList />;
}
`,"./windows/Slider.tsx":`import { Slider } from '../common/Selection';

/** WSDS Slider 명세의 windows 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Slider />;
}
`,"./windows/Snackbar.tsx":`import { Snackbar } from '../common/More';

/** WSDS Snackbar 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Snackbar thumb={thumb} />;
}
`,"./windows/SpeedDial.tsx":`import { SpeedDial } from '../common/Plus';

/** WSDS 1.2.0 Speed dial 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpeedDial thumb={thumb} />;
}
`,"./windows/StatTile.tsx":`import { StatTile } from '../common/Plus';

/** WSDS 1.2.0 Stat tile 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatTile thumb={thumb} />;
}
`,"./windows/StatusBar.tsx":`import { useState } from 'react';
import '../patterns.css';
export function StatusBar({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [dirty, set] = useState(true);
  return (
    <div className="ws-pattern wn-status-bar-sample" onChange={onChange}>
      {dirty && (
        <article role="status" className="row">
          저장하지 않은 변경 사항
          <button className="primary" onClick={() => set(false)}>
            저장
          </button>
        </article>
      )}
      <textarea aria-label="편집기" rows={6} defaultValue="山 산 산" onChange={() => set(true)} />
      <footer>
        UTF-8 <output>{dirty ? '수정됨' : '저장됨'}</output>
      </footer>
    </div>
  );
}
export { StatusBar as Demo };
`,"./windows/StatusBoard.tsx":`import { StatusBoard } from '../common/Dash';

/** WSDS 1.4.0 Status board 명세의 windows 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatusBoard thumb={thumb} />;
}
`,"./windows/StoryViewer.tsx":`import { StoryViewer } from '../common/Life';

/** WSDS 1.4.0 Story viewer 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StoryViewer thumb={thumb} />;
}
`,"./windows/TabView.tsx":`import { Tabs } from '../common/Navigation';

/** WSDS Tabs 명세의 windows 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Tabs />;
}
`,"./windows/TableOfContents.tsx":`import { TableOfContents } from '../common/Toc';

/** WSDS 0.3.4 Table of contents의 windows 예제. 모든 플랫폼이 common/Toc.tsx 하나를 쓴다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableOfContents wide={true} thumb={thumb} />;
}
`,"./windows/TextBox.tsx":`import { FormFields } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FormFields />;
}
`,"./windows/ThreadPanel.tsx":`import { ThreadPanel } from '../common/Comms';

/** WSDS 1.4.0 Thread panel 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ThreadPanel thumb={thumb} />;
}
`,"./windows/TimePicker.tsx":`import { TimePicker } from '../common/Life';

/** WSDS 1.4.0 Time picker 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimePicker thumb={thumb} />;
}
`,"./windows/Timeline.tsx":`import { Timeline } from '../common/Work';

/** WSDS 1.3.0 Timeline 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timeline thumb={thumb} />;
}
`,"./windows/Timer.tsx":`import { Timer } from '../common/Plus';

/** WSDS 1.2.0 Timer 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timer thumb={thumb} />;
}
`,"./windows/Timesheet.tsx":`import { Timesheet } from '../common/BizData';

/** WSDS 1.5.0 Timesheet 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timesheet thumb={thumb} />;
}
`,"./windows/TitleBar.tsx":`import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function TitleBar() {
  const [mode, set] = useState('normal');
  return (
    <div className="ws-pattern wn-title-bar-sample">
      {mode === 'closed' ? (
        <button onClick={() => set('normal')}>다시 열기</button>
      ) : (
        <article
          style={{
            width: mode === 'max' ? '100%' : '80%',
            margin: 'auto',
            minHeight: mode === 'max' ? 390 : undefined,
          }}
        >
          <header>
            <strong>칸지결 Studio</strong>
            <nav>
              <button aria-label="최소화" onClick={() => set(mode === 'min' ? 'normal' : 'min')}>
                <Icon name="remove" size={16} />
              </button>
              <button aria-label="최대화" onClick={() => set(mode === 'max' ? 'normal' : 'max')}>
                <Icon name="crop_square" size={16} />
              </button>
              <button aria-label="닫기" onClick={() => set('closed')}>
                <Icon name="close" size={16} />
              </button>
            </nav>
          </header>
          {mode !== 'min' && <div className="big">山</div>}
        </article>
      )}
    </div>
  );
}
export { TitleBar as Demo };
`,"./windows/Toast.tsx":`import { Toast } from '../common/Feedback';

/** WSDS Toast 명세의 windows 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Toast thumb={thumb} />;
}
`,"./windows/ToggleSwitch.tsx":`import { Switch } from '../common/Selection';

/** WSDS Switch 명세의 windows 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Switch />;
}
`,"./windows/TokenKit.tsx":`import { TokenKit } from '../common/Foundations';

/** WSDS 0.2.0 토큰 킷의 windows 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TokenKit thumb={thumb} />;
}
`,"./windows/TokenizingTextBox.tsx":`import { TagInput } from '../common/Structure';

/** WSDS 0.1.7 명세의 windows 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <TagInput />;
}
`,"./windows/TooltipPopover.tsx":`import { TooltipPopover } from '../common/More';

/** WSDS Tooltip / Popover 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TooltipPopover thumb={thumb} />;
}
`,"./windows/Tree.tsx":`import { useState } from 'react';
import '../patterns.css';
export function Tree({ thumb = false }: { thumb?: boolean } = {}) {
  const [file, set] = useState('');
  return (
    <div className="ws-pattern wn-tree-sample">
      <details open>
        <summary>내 단어장</summary>
        {['초급', '중급'].map((x) => (
          <details key={x} open={thumb}>
            <summary>{x}</summary>
            <button onClick={() => set(x)}>필수 한자.csv</button>
          </details>
        ))}
      </details>
      <output>{file && file + ' / 필수 한자.csv'}</output>
    </div>
  );
}
export { Tree as Demo };
`,"./windows/VersionCompare.tsx":`import { VersionCompare } from '../common/Biz';

/** WSDS 1.5.0 Version compare 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VersionCompare thumb={thumb} />;
}
`,"./windows/VideoPlayer.tsx":`import { VideoPlayer } from '../common/Life';

/** WSDS 1.4.0 Video player 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VideoPlayer thumb={thumb} />;
}
`,"./windows/WeeklySchedule.tsx":`import { WeeklySchedule } from '../common/Life';

/** WSDS 1.4.0 Weekly schedule 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklySchedule thumb={thumb} />;
}
`,"./windows/Wizard.tsx":`import { Wizard } from '../common/Navigation';

/** WSDS Stepper · Wizard 명세의 windows 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Wizard thumb={thumb} />;
}
`,"./windows/WorkflowBuilder.tsx":`import { WorkflowBuilder } from '../common/Biz';

/** WSDS 1.5.0 Workflow builder 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkflowBuilder thumb={thumb} />;
}
`,"./windows/base.css":`/*
 * Windows 바탕. 루트에 class="ws wn".
 * 기준: 본문 14/20, 컨트롤 높이 32, 모서리 4(겹쳐 뜨는 것 8), 제목 표시줄 32, 캡션 버튼 46×32.
 * 주 버튼은 왼쪽·취소는 오른쪽, 단축키는 Ctrl, 메뉴 접근은 Alt.
 */
.wn {
  --wn-font: 'Segoe UI Variable Text', 'Segoe UI', 'Noto Sans KR', system-ui, sans-serif;
  --wn-stroke: color-mix(in srgb, var(--ws-on) 12%, transparent);
  --wn-stroke-strong: color-mix(in srgb, var(--ws-on) 38%, transparent);
  --wn-layer: color-mix(in srgb, var(--ws-surface) 72%, transparent);
  --wn-subtle: color-mix(in srgb, var(--ws-on) 6%, transparent);
  --wn-subtle-pressed: color-mix(in srgb, var(--ws-on) 10%, transparent);
  font-family: var(--wn-font);
  font-size: 14px;
  line-height: 20px;
}

/* 버튼 — 기본(표준) · is-accent 주 동작 · is-subtle 배경 없음 */
.wn-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 96px;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--ws-radius-xs);
  background: var(--ws-surface);
  box-shadow: inset 0 0 0 1px var(--wn-stroke), inset 0 -1px 0 var(--wn-stroke);
  font-size: 14px;
  white-space: nowrap;
  transition: background-color var(--ws-dur-1) var(--ws-ease);
}
.wn-btn:hover { background: color-mix(in srgb, var(--ws-surface) 80%, var(--ws-surface-high)); }
.wn-btn:active { background: var(--ws-surface-high); color: var(--ws-on-variant); }
.wn-btn.is-accent { background: var(--ws-primary); color: var(--ws-on-primary); box-shadow: inset 0 -1px 0 color-mix(in srgb, #000 22%, transparent); }
.wn-btn.is-accent:hover { background: color-mix(in srgb, var(--ws-primary) 90%, var(--ws-surface)); }
.wn-btn.is-subtle { min-width: 0; background: none; box-shadow: none; }
.wn-btn.is-subtle:hover { background: var(--wn-subtle); }
.wn-btn:disabled { opacity: 0.4; }

/* 아이콘 버튼 — 32×32(아이콘 16) */
.wn-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: var(--ws-radius-xs);
  color: var(--ws-on);
}
.wn-icon-btn:hover { background: var(--wn-subtle); }
.wn-icon-btn:active { background: var(--wn-subtle-pressed); }
.wn-icon-btn[aria-pressed='true'],
.wn-icon-btn[aria-expanded='true'] { background: var(--wn-subtle-pressed); }

/* 입력 칸 — 초점은 아래 선이 주 색으로 굵어진다 */
.wn-input {
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--ws-radius-xs);
  background: var(--ws-surface);
  box-shadow: inset 0 0 0 1px var(--wn-stroke), inset 0 -1px 0 var(--wn-stroke-strong);
  font-size: 14px;
}
.wn-input::placeholder { color: var(--ws-on-muted); }
.wn-input:focus-visible { outline: 0; box-shadow: inset 0 0 0 1px var(--wn-stroke), inset 0 -2px 0 var(--ws-primary); }

/* 플라이아웃 메뉴 — 줄 높이 32, 오른쪽에 단축키 */
.wn-menu {
  min-width: 200px;
  padding: 4px;
  border-radius: var(--ws-radius-sm);
  background: color-mix(in srgb, var(--ws-surface) 96%, transparent);
  box-shadow: 0 0 0 1px var(--wn-stroke), var(--ws-shadow-2);
  backdrop-filter: blur(20px);
}
.wn-menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--ws-radius-xs);
  font-size: 14px;
  white-space: nowrap;
  cursor: default;
}
.wn-menu-item:hover,
.wn-menu-item:focus-visible,
.wn-menu-item.is-active { background: var(--wn-subtle); outline: 0; }
.wn-menu-item:disabled,
.wn-menu-item[aria-disabled='true'] { color: var(--ws-on-muted); opacity: 0.6; }
.wn-menu-item > .wn-menu-label { flex: 1; }
.wn-menu-sep { height: 1px; margin: 4px -4px; background: var(--wn-stroke); }
.wn-kbd { font-size: 12px; color: var(--ws-on-muted); }

/* 카드 — 설정 줄·정보 판 */
.wn-card {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 68px;
  padding: 12px 16px;
  border-radius: 6px;
  background: var(--wn-layer);
  box-shadow: inset 0 0 0 1px var(--wn-stroke);
}

/* 목록 항목 — 선택되면 왼쪽에 3px 주 색 막대 */
.wn-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: var(--ws-radius-xs);
  font-size: 14px;
  white-space: nowrap;
}
.wn-item:hover { background: var(--wn-subtle); }
.wn-item[aria-current='page'],
.wn-item[aria-selected='true'] { background: var(--wn-subtle); }
.wn-item[aria-current='page']::before,
.wn-item[aria-selected='true']::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 3px;
  border-radius: 2px;
  background: var(--ws-primary);
}

/* 글자 단계 */
.wn-title { font-size: 28px; line-height: 36px; font-weight: 600; }
.wn-subtitle { font-size: 20px; line-height: 28px; font-weight: 600; }
.wn-body-strong { font-weight: 600; }
.wn-caption { font-size: 12px; line-height: 16px; color: var(--ws-on-muted); }

/* 딤(스모크) */
.wn-smoke {
  position: fixed;
  inset: 0;
  z-index: var(--ws-z-overlay);
  background: color-mix(in srgb, #000 30%, transparent);
  animation: wn-fade var(--ws-dur-1) var(--ws-ease) both;
}
@keyframes wn-fade {
  from { opacity: 0; }
}
`})).map(([e,t])=>[e.replace(/^\.\//,``),t]));function n(e,n){let r=e.split(`/`).slice(0,-1);for(let e of n.split(`/`))e!==`.`&&(e===`..`?r.pop():r.push(e));let i=r.join(`/`);return[i,`${i}.tsx`,`${i}.ts`].find(e=>t.has(e)||e===`Icon.tsx`)}function r(n){let r=n.map(t=>`  ${JSON.stringify(t)}: [${JSON.stringify(e[t][0])}, ${JSON.stringify(e[t][1])}],`).join(`
`);return(t.get(`Icon.tsx`)?.replaceAll(`\r
`,`
`)??``).replace(`import { icons } from './icons.generated';
`,`// Material Symbols (Apache-2.0). 이 컴포넌트가 쓰는 아이콘만 담았다. [외곽선, 채움]\nconst icons = {\n${r}\n} as const;\n`)}function i(i){let a=i.source.split(`/`)[0],o=new Set,s=[],c=e=>{if(o.has(e))return;o.add(e);let r=t.get(e);if(r!==void 0){for(let t of r.matchAll(/import\s+(?:[^'"]*?\sfrom\s+)?['"](\.{1,2}\/[^'"]+)['"]/g)){let r=n(e,t[1]);r&&c(r)}s.push(e)}};c(i.source);let l=s.filter(e=>e.startsWith(`${a}/`)&&e!==`${a}/base.css`),u=s.filter(e=>!l.includes(e)&&e!==`Icon.tsx`&&e!==`tokens.css`&&e!==`${a}/base.css`),d=s.map(e=>t.get(e)??``).join(`
`),f=Object.keys(e).filter(e=>RegExp(`['"\`]${e}['"\`]`).test(d)),p=[...l.sort((e,t)=>Number(e.endsWith(`.css`))-Number(t.endsWith(`.css`))).map(e=>({path:`ws/${e}`,text:t.get(e)})),...u.map(e=>({path:`ws/${e}`,text:t.get(e)}))];return o.has(`Icon.tsx`)&&p.push({path:`ws/Icon.tsx`,text:r(f)}),p.push({path:`ws/${a}/base.css`,text:t.get(`${a}/base.css`)??``}),p.push({path:`ws/tokens.css`,text:t.get(`tokens.css`)??``}),p}export{i as bundleFor};
import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './hig2.css';
import { josa } from './josa';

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
export function Collection({ thumb = false, desktop = false, mac = false }: { thumb?: boolean; desktop?: boolean; mac?: boolean } = {}) {
  const [items, setItems] = useState(DECKS);
  const [layout, setLayout] = useState<'grid' | 'row'>('grid');
  const [selecting, setSelecting] = useState(thumb);
  const [sel, setSel] = useState<string[]>(thumb ? ['season'] : []);
  const [moved, setMoved] = useState('');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  /** Shift 로 이어 고를 때의 시작 칸. */
  const from = useRef(0);
  const range = (i: number) => setSel(items.slice(Math.min(from.current, i), Math.max(from.current, i) + 1).map((d) => d.id));
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const move = (dir: -1 | 1) => {
    if (sel.length !== 1) return;
    const i = items.findIndex((d) => d.id === sel[0]);
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    setMoved(`${josa(next[j].title, '을/를')} ${j + 1}번째로 옮겼어요.`);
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
          <span>{sel.length}개 선택{desktop ? ` (${mac ? '⌘' : 'Ctrl'} 클릭, 이어서 고르기는 ${mac ? '⇧' : 'Shift'} 클릭)` : ''}</span>
          <button className="wc-btn is-text" disabled={sel.length !== 1} onClick={() => move(-1)}>앞으로 이동</button>
          <button className="wc-btn is-text" disabled={sel.length !== 1} onClick={() => move(1)}>뒤로 이동</button>
        </div>
      )}
      <div className={`h2-cells is-${layout}`} role="grid" aria-label="단어장" aria-multiselectable={selecting || undefined}>
        {items.map((d, i) => {
          const on = sel.includes(d.id);
          return (
            <button key={d.id} ref={(el) => { refs.current[i] = el; }} role="gridcell" aria-selected={selecting ? on : undefined}
              className={`h2-cell${on ? ' is-selected' : ''}`} onKeyDown={(e) => onKey(e, i)}
              onClick={(e) => { if (desktop && e.shiftKey) { setSelecting(true); range(i); return; } from.current = i; return selecting || (desktop && (e.metaKey || e.ctrlKey)) ? (setSelecting(true), toggle(d.id)) : setMoved(`${d.title} 열기`); }}>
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
  const panes = useRef<HTMLDivElement>(null);
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const list = e.currentTarget.previousElementSibling;
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || !panes.current || !list) return;
    const n = ((e.clientX - list.getBoundingClientRect().left) / panes.current.getBoundingClientRect().width) * 100;
    setW(Math.round(Math.min(55, Math.max(28, n))));
  };
  /** 칸 사이로 초점을 옮긴다: F6, 거꾸로는 Shift+F6. */
  const hop = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'F6') return;
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('.h2-pane')];
    const at = all.findIndex((x) => x.contains(e.target as Node));
    e.preventDefault();
    const to = all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length];
    (to?.querySelector<HTMLElement>('[aria-current], button') ?? to)?.focus();
  };
  const m = MAIL.find((x) => x.id === cur);
  const list = (
    <nav className="h2-pane h2-list" aria-label={`${folder} 목록`}>
      {MAIL.map((x) => (
        <button key={x.id} className={`h2-row${cur === x.id ? ' is-selected' : ''}`} aria-current={cur === x.id || undefined} onClick={() => setCur(x.id)}>
          <strong>{x.from}</strong><span>{x.title}</span>
        </button>
      ))}
    </nav>
  );
  const detail = (
    <main className="h2-pane h2-detail" tabIndex={-1}>
      {narrow && <button className="wc-btn is-text" onClick={() => setCur(null)}><Icon name="arrow_back" size={18} /> {folder}</button>}
      {m ? <><h3>{m.title}</h3><small className="wc-muted">{m.from}</small><p lang="ko">{m.body}</p></> : <p className="wc-muted">항목을 선택하세요.</p>}
    </main>
  );
  return (
    <div className={`wc h2-split is-${platform}`} onKeyDown={hop}>
      <div className="h2-bar">
        <button className="hg-icon-btn" aria-label={side ? '사이드바 숨기기' : '사이드바 보기'} aria-pressed={side} onClick={() => setSide(!side)}><Icon name="side_navigation" size={20} /></button>
        <strong className="h2-title">메일</strong>
        <label className="h2-check-label"><input type="checkbox" checked={narrow} onChange={(e) => setNarrow(e.target.checked)} /> 좁은 폭</label>
      </div>
      {narrow ? (
        <div className="h2-panes is-stacked">{cur === null ? list : detail}</div>
      ) : (
        <div className="h2-panes" ref={panes}>
          {side && (
            <nav className="h2-pane h2-side" aria-label="폴더">
              {['받은 편지함', '별표', '보관함'].map((f) => (
                <button key={f} className={`h2-row${folder === f ? ' is-selected' : ''}`} aria-current={folder === f || undefined} onClick={() => setFolder(f)}>
                  <Icon name={f === '별표' ? 'star' : f === '보관함' ? 'archive' : 'inbox'} size={18} /> {f}
                </button>
              ))}
            </nav>
          )}
          <div style={{ flexBasis: `${w}%` }} className="h2-listwrap">{list}</div>
          <div className="h2-sep" role="separator" aria-orientation="vertical" aria-label="목록 폭" aria-valuenow={w} aria-valuemin={28} aria-valuemax={55} tabIndex={0} onKeyDown={onSep} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag} />
          {detail}
        </div>
      )}
    </div>
  );
}

const PEOPLE = ['민지', '서준', '하린', '도윤', '유나'];

/** Token field: Return·쉼표로 토큰, 붙여넣기 분리, Backspace 두 번 삭제, IME 조합 보호, 형식 오류 표시. */
export function TokenField({ thumb = false, touch = false }: { thumb?: boolean; touch?: boolean } = {}) {
  const id = useId();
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
    setLive(`${vals.join(', ')} 추가, 모두 ${tokens.length + vals.length}명`);
    setText('');
  };
  const remove = (v: string) => {
    setTokens((t) => t.filter((x) => x !== v));
    setLive(`${v} 지움`);
    input.current?.focus();
  };
  const valid = (v: string) => PEOPLE.includes(v) || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
  const sugg = text.trim() ? PEOPLE.filter((p) => p.includes(text.trim()) && !tokens.includes(p)) : [];
  return (
    <div className="wc h2-token">
      <label className="h2-label" htmlFor={id}>함께 공부할 사람</label>
      <div className="ws-pop-anchor">
      <div className="h2-tokbox" onClick={() => input.current?.focus()}>
        <ul className="h2-toks" aria-label={`추가한 사람 ${tokens.length}명`}>
          {tokens.map((t, i) => (
            <li key={t} className={`h2-tok${valid(t) ? '' : ' is-invalid'}${armed && i === tokens.length - 1 ? ' is-selected' : ''}`}>
              {!valid(t) && <Icon name="error" size={14} />}{t}
              <button aria-label={`${t} 지우기`} onClick={(e) => (e.stopPropagation(), remove(t))}><Icon name="close" size={14} /></button>
            </li>
          ))}
        </ul>
        <input id={id} aria-describedby={`${id}h`} ref={input} value={text} placeholder={tokens.length ? '' : '이름 또는 이메일'}
          onCompositionStart={() => { composing.current = true; }} onCompositionEnd={() => { composing.current = false; }}
          onChange={(e) => { setText(e.target.value); setArmed(false); }}
          onPaste={(e) => { const v = e.clipboardData.getData('text'); if (/[,\n]/.test(v)) { e.preventDefault(); add(v.split(/[,\n]/)); } }}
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
      <small id={`${id}h`} className="wc-muted">{touch ? '이름을 쓰고 쉼표를 찍으면 추가돼요. 여러 명은 쉼표로 이어 붙여 넣으세요.' : 'Return·쉼표로 추가, 여러 명은 쉼표로 붙여 넣기. 빈 칸에서 Backspace 두 번이면 마지막 사람을 지워요.'}</small>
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
        <h3>{many ? `사진 ${i + 1}` : p.title}</h3>
        {!many && <p className="wc-muted">{p.body}</p>}
      </div>
      {many ? (
        <div className="h2-dots is-count" role="slider" tabIndex={0} aria-label="쪽" aria-valuemin={1} aria-valuemax={total} aria-valuenow={i + 1} aria-valuetext={`${i + 1}쪽, 전체 ${total}쪽`}
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); go(i - 1); } }}>
          <button aria-label="이전 쪽" onClick={() => go(i - 1)} tabIndex={-1}><Icon name="chevron_left" size={18} /></button>
          <span>{i + 1} / {total}</span>
          <button aria-label="다음 쪽" onClick={() => go(i + 1)} tabIndex={-1}><Icon name="chevron_right" size={18} /></button>
        </div>
      ) : (
        <div className="h2-dots" role="slider" tabIndex={0} aria-label="쪽" aria-valuemin={1} aria-valuemax={total} aria-valuenow={i + 1} aria-valuetext={`${i + 1}쪽, 전체 ${total}쪽`}
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); go(i - 1); } }}>
          {Array.from({ length: total }, (_, n) => (
            <span key={n} className={`h2-dot${n === i ? ' is-current' : ''}`} onClick={() => go(n > i ? i + 1 : n < i ? i - 1 : i)} aria-hidden="true" />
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

import { useLayoutEffect, useRef, useState } from 'react';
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
        style={{ width: w + pad * 2, height: h + pad * 2, padding: pad, transform: `scale(${scale})` }}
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
    <div className={`fd-pane fd-detail${big ? ' is-big' : ''}`} aria-live="polite">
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
    <nav className={`fd-tabs${vertical ? ' is-vertical' : ''}`} aria-label="주 메뉴">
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

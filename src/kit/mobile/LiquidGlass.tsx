import { useState } from 'react';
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
    <div className={`lg-root lg-${mode}`}>
      <header className="lg-top">
        <button type="button" className={`${glass} lg-circle`} aria-label="뒤로">
          <Icon name="chevron_left" size={24} />
        </button>
        <div className={`${glass} lg-group`} role="group" aria-label="카드 동작">
          <button type="button" aria-label="공유">
            <Icon name="ios_share" size={22} />
          </button>
          <button type="button" aria-label={saved ? '북마크 해제' : '북마크'} aria-pressed={saved} onClick={() => setSaved((v) => !v)}>
            <Icon name="bookmark" size={22} filled={saved} />
          </button>
        </div>
        <button type="button" className={`${glass} lg-circle is-prominent`} aria-label="완료">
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
          <div className={`${mode === 'opaque' ? 'lg-glass is-opaque' : mode === 'clear' ? 'lg-glass is-clear' : 'lg-glass'} lg-player`}>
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
        <nav className={`${glass} lg-tabs`} aria-label="주 메뉴">
          {TABS.map((t, i) => (
            <button key={t.label} type="button" aria-current={tab === i ? 'page' : undefined} onClick={() => setTab(i)}>
              <Icon name={t.icon} size={24} filled={tab === i} />
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
        <button type="button" className={`${glass} lg-circle lg-search`} aria-label="검색">
          <Icon name="search" size={24} />
        </button>
      </div>
    </div>
  );
}

import { useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { rovingKeyDown, useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { States, useDemoState } from './States';
import './common.css';

const HUES = [210, 150, 30, 280, 350, 90];
/** 이미지 → 이니셜 → 기본 아이콘 순으로 대체한다. 이름이 옆에 있으면 장식으로 둔다. */
export function Avatar({
  name,
  src,
  size = 'md',
  presence,
  decorative = false,
  loading = false,
}: {
  name?: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  presence?: 'online' | 'away' | 'offline';
  decorative?: boolean;
  loading?: boolean;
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
    : [name ?? '이름 없음', presence && { online: '접속 중', away: '자리 비움', offline: '오프라인' }[presence], loading && '사진 불러오는 중'].filter(Boolean).join(', ');
  return (
    <span
      className={'wc-avatar is-' + size + (loading ? ' is-loading' : '')}
      role={decorative ? undefined : 'img'}
      aria-label={label}
      aria-hidden={decorative || undefined}
      style={{ ['--hue' as string]: hue }}
    >
      {loading ? null : src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : initials ? <span>{initials}</span> : <Icon name="person" size={20} />}
      {presence && <i className={'wc-presence is-' + presence} />}
    </span>
  );
}

export function AvatarDemo({ thumb = false }: { thumb?: boolean } = {}) {
  const demo = useDemoState();
  const wait = demo.is('loading');
  const people = ['김하늘', '이도윤', 'Alex Kim', '박서연', '최민준', '정유나'];
  return (
    <States demo={demo} thumb={thumb} show={{ loading: null }}>
      <div className="wc wc-avatar-sample">
        <div className="wc-card">
          <div className="wc-row">
            <Avatar name="김하늘" size="lg" presence="online" loading={wait} />
            <Avatar name="Alex Kim" presence="away" loading={wait} />
            <Avatar name="이도윤" src="/not-found.png" size="sm" loading={wait} />
            <Avatar />
          </div>
          <div className="wc-row">
            <div className="wc-avatar-group" role="group" aria-label={`참여자 ${people.length}명: ${people.join(', ')}`}>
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
    </States>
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
          <button type="button" className="wc-list-link">
            <div className="wc-list-text">
              <span className="wc-list-title">차단 목록</span>
              <span>3명</span>
            </div>
            <Icon name="chevron_right" />
          </button>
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
          <button type="button" className="wc-link">
            {e.extra}
          </button>
        )}
      </div>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');
const fmt = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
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
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${fmt(d)}"]`)?.focus());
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
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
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
          <table role="grid" aria-label={`${focus.getFullYear()}년 ${focus.getMonth() + 1}월`} ref={grid} onKeyDown={keys}>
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
                          aria-label={`${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일${sameDay(d, today) ? ', 오늘' : ''}`}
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

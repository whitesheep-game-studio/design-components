import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { typeAhead } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { States, useDemoState } from './States';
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
        <div ref={pop} tabIndex={-1} className={`wc-coach is-${cur.target}`} role="dialog" aria-labelledby={`${id}-t`} aria-describedby={`${id}-b`}>
          <b id={`${id}-t`}>{cur.title}</b>
          <p id={`${id}-b`}>{cur.body}</p>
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
/** 보조 기술에 알리는 표기(aria-keyshortcuts). macOS 는 컨텍스트 메뉴에 단축키를 그리지 않는다. */
const KEYS: Record<string, { aria: string; macAria: string }> = {
  open: { aria: 'Enter', macAria: 'Meta+O' },
  rename: { aria: 'F2', macAria: 'Enter' },
  copy: { aria: 'Control+C', macAria: 'Meta+C' },
  delete: { aria: 'Delete', macAria: 'Meta+Backspace' },
};

/** 오른쪽 클릭·Shift+F10·길게 누르기로 연다. 같은 동작은 행의 ⋯ 버튼에도 있다. */
export function ContextMenu({ touch = false, mac = false }: { thumb?: boolean; touch?: boolean; mac?: boolean } = {}) {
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
  const run = (a: Act, file = menu?.file) => {
    if (!file) return;
    if (a.id === 'delete') setFiles((f) => f.filter((x) => x !== file));
    setLog(`‘${file}’ ${a.label}`);
    setMenu(null);
    // 지우면 줄이 사라지므로 이웃 줄로, 아니면 부른 줄로 초점을 돌린다.
    const at = files.indexOf(file);
    const next = a.id === 'delete' ? files[at + 1] ?? files[at - 1] : file;
    setTimeout(() => box.current?.querySelector<HTMLElement>(`[data-file="${CSS.escape(next ?? '')}"]`)?.focus());
  };
  /** 메뉴를 열지 않아도 줄에서 듣는 단축키. */
  const shortcut = (e: KeyboardEvent<HTMLLIElement>) => {
    if (touch || e.target !== e.currentTarget) return '';
    const cmd = mac ? e.metaKey : e.ctrlKey;
    if (cmd && e.key.toLowerCase() === 'c') return 'copy';
    if (mac) return cmd && e.key.toLowerCase() === 'o' ? 'open' : cmd && e.key === 'Backspace' ? 'delete' : !cmd && e.key === 'Enter' ? 'rename' : '';
    return { Enter: 'open', F2: 'rename', Delete: 'delete' }[e.key] ?? '';
  };
  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = [...(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])];
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (typeAhead(e, '[role=menuitem]')) return;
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
      <p className="wc-muted">{touch ? '항목을 길게 누르세요.' : mac ? '항목에서 Control을 누른 채 클릭하거나 두 손가락으로 클릭하세요.' : '항목에서 오른쪽 클릭하거나 Shift+F10을 누르세요.'}</p>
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
                return;
              }
              const a = ACTS.find((x) => x.id === shortcut(e));
              if (a) {
                e.preventDefault();
                run(a, f);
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
              aria-label={`${f} 더 보기`}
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
        <ul ref={list} role="menu" aria-label={`${menu.file} 동작`} className="ws-pop wc-ctx" style={{ left: Math.max(8, menu.x), top: menu.y }} onKeyDown={onMenuKey}>
          {ACTS.map((a, i) => (
            <li key={a.id} role="none">
              {a.danger && i > 0 && <hr className="ws-opt-sep" aria-hidden="true" />}
              <button role="menuitem" className={'ws-opt' + (a.danger ? ' is-danger' : '')} tabIndex={-1} aria-keyshortcuts={touch ? undefined : KEYS[a.id][mac ? 'macAria' : 'aria']} onClick={() => run(a)}>
                <Icon name={a.icon} size={18} />
                <span>{a.label}</span>
                {!touch && !mac && a.key && <kbd>{a.key}</kbd>}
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
const OK = /\.(pdf|jpe?g|png)$/i;
const fmt = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)}MB` : `${Math.max(1, Math.round(n / 1024))}KB`);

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
            ? `${fmt(f.size)}라 너무 커요. 10MB 이하만 가능해요.`
            : undefined,
      })),
    ]);
  return (
    <div className="wc">
      <div
        className={`wc-drop${over ? ' is-over' : ''}${drop ? '' : ' is-plain'}`}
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
        <span className="wc-muted" id={`${id}-h`}>
          PDF, JPG, PNG · 파일당 최대 10MB{drop ? ' · 여기로 끌어 놓아도 돼요' : ''}
        </span>
        <input
          ref={input}
          id={id}
          type="file"
          multiple
          className="wc-visually-hidden"
          aria-describedby={`${id}-h`}
          onChange={(e) => add([...(e.target.files ?? [])])}
        />
        <button className="wc-btn is-tonal" onClick={() => input.current?.click()}>
          파일 선택
        </button>
        <button className="wc-btn is-text" onClick={() => add([{ name: `견적서_${files.length + 1}.pdf`, size: 1200000 }])}>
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
                <progress max={100} value={f.progress} aria-label={`${f.name} 올리는 중`} />
              ) : (
                <span className="wc-muted">올림</span>
              )}
            </span>
            <button className="wc-icon-btn" aria-label={`${f.name} 삭제`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>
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
        <p className="wc-row wc-rate-view" aria-label={`5점 만점에 ${avg}점, 리뷰 128개`}>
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
            {value ? `${value}점 · ${words[value]}` : '별을 눌러 평가해 주세요.'}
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
            aria-describedby={`${id}-m`}
            disabled={state === 'checking' || state === 'ok'}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, '').slice(0, len));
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
        <p id={`${id}-m`} className={state === 'error' ? 'wc-error' : 'wc-muted'} role="status">
          {state === 'checking'
            ? '확인 중…'
            : state === 'ok'
              ? '인증됐어요.'
              : state === 'error'
                ? '번호가 맞지 않아요. 다시 입력해 주세요.'
                : '예제 정답: 123456'}
        </p>
        <button className="wc-btn is-text" disabled={left > 0} onClick={() => (setLeft(30), setCode(''), setState('idle'))}>
          {left > 0 ? `다시 보내기 (${left}초 후)` : '다시 보내기'}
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

/** 로딩 상태에서 하위를 불러오는 중으로 보일 폴더. */
const WAIT = 'dev';

/** 화살표로 펼침, 행은 선택. 키보드: 위·아래 이동, 오른쪽 펼침/첫 하위, 왼쪽 접기/부모. */
export function TreeView({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState<Set<string>>(new Set(['design', 'app']));
  const [sel, setSel] = useState('settings');
  const [focus, setFocus] = useState('settings');
  const root = useRef<HTMLUListElement>(null);
  const demo = useDemoState((s) => { if (s === 'loading') setOpen((o) => new Set([...o, WAIT])); });
  const waiting = (id: string) => demo.is('loading') && id === WAIT;
  const flat: { n: TNode; level: number; parent?: string }[] = [];
  const walk = (list: TNode[], level: number, parent?: string) =>
    list.forEach((n) => {
      flat.push({ n, level, parent });
      if (n.kids && open.has(n.id) && !waiting(n.id)) walk(n.kids, level + 1, n.id);
    });
  walk(TREE, 1);
  useEffect(() => {
    root.current?.querySelector<HTMLElement>(`[data-id="${focus}"]`)?.focus({ preventScroll: true });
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
      default: {
        // 글자를 누르면 그 글자로 시작하는 다음 줄로 간다.
        if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
        const hit = [...flat.slice(i + 1), ...flat.slice(0, i + 1)].find((x) => x.n.name.toLowerCase().startsWith(e.key.toLowerCase()));
        if (!hit) return;
        setFocus(hit.n.id);
      }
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
    <States demo={demo} thumb={thumb} show={{ loading: null }}>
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
              aria-busy={waiting(n.id) || undefined}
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
              {waiting(n.id) && open.has(n.id) && <span className="wc-muted">불러오는 중…</span>}
            </li>
          ))}
        </ul>
        <p className="wc-muted" role="status">
          선택: {path}
        </p>
      </div>
    </States>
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
            aria-describedby={`${id}-h`}
            onChange={(e) => setText(e.target.value.replace(/\D/g, ''))}
            onBlur={() => setErr(n < min || n > max || !text ? `${min}~${max}분 사이로 입력해 주세요.` : '')}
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
        <span id={`${id}-h`} className={err ? 'wc-error' : 'wc-muted'}>
          {err || `${min}~${max}분 · 버튼은 5분, 화살표 키는 1분, Page Up·Down은 10분씩`}
        </span>
      </div>
    </div>
  );
}

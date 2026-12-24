import { useId, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { rovingKeyDown, typeAhead, useOverlay } from '../a11y';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { States, useDemoState } from './States';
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
  const demo = useDemoState((s) => { setSubmitted(null); setActive(-1); setQuery(s === 'loading' ? '주문' : ''); setOpen(false); });
  const wait = demo.is('loading');
  const matches = query && !wait ? ITEMS.filter((i) => i.includes(query)) : [];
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
      setQuery('');
      setSubmitted(null);
      setActive(-1);
      setOpen(false);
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
  const results = wait || submitted === null ? null : ITEMS.filter((i) => i.includes(submitted));
  return (
    <States demo={demo} thumb={thumb} show={{ loading: null }}>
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
          {wait && (
            <div className="ws-pop ex-wait" role="status">
              찾는 중…
            </div>
          )}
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
          {results === null ? '' : results.length ? `결과 ${results.length}건` : ''}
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
    </States>
  );
}

/** 자주 쓰지 않는 동작을 접어 둔다. 파괴적 동작은 맨 아래 구분. */
export function Menu({ thumb = false, mac = false }: { thumb?: boolean; mac?: boolean } = {}) {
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
    { label: '이름 바꾸기', key: mac ? undefined : 'F2' },
    { label: '복제', key: mac ? '⌘D' : 'Ctrl+D' },
    { label: '공유 링크 복사' },
    { label: '보관함으로 이동', disabled: true },
    { label: '삭제', key: mac ? '⌘⌫' : 'Del', danger: true },
  ];
  /** 메뉴를 열지 않아도 이 파일 줄에서 듣는다. */
  const shortcut = (e: KeyboardEvent) => {
    const cmd = mac ? e.metaKey : e.ctrlKey;
    const label = !mac && e.key === 'F2' ? '이름 바꾸기' : cmd && e.key.toLowerCase() === 'd' ? '복제' : (mac ? cmd && e.key === 'Backspace' : e.key === 'Delete') ? '삭제' : '';
    if (!label) return;
    e.preventDefault();
    run(label);
  };
  return (
    <div className="wc wc-menu-sample" onKeyDown={shortcut}>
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
            if (!typeAhead(e, '[role="menuitem"]')) rovingKeyDown(e, { selector: '[role="menuitem"]', orientation: 'vertical' });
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
        {last && `실행: ${last}`}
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
    if (step === 0 && !/.+@.+\..+/.test(email)) return setError('이메일 형식을 확인해 주세요.');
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
                aria-label={`${i + 1}단계 ${s}, ${state === 'complete' ? '완료' : state === 'current' ? '진행 중' : '예정'}`}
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

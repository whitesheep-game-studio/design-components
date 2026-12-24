import { useEffect, useId, useRef, useState } from 'react';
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
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open && !thumb, close, { trap: sheet, initialFocus: '[role="listbox"]' });
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || thumb) return;
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open, thumb]);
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
      <div ref={root} className={sheet ? undefined : 'ws-pop-anchor'}>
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

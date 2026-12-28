import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './states.css';

/*
 * 명세의 로딩·빈 상태·오류·실패·오프라인을 예제에서 골라 보게 한다.
 * 고르는 줄은 설명용이며 실제 앱 화면에는 없다. 알리는 부품(Loading, Message, Notice)은 앱에서도 같은 구성으로 쓴다.
 */

export type DemoState = 'normal' | 'loading' | 'empty' | 'error' | 'failed' | 'offline' | 'readonly';
/** 예제마다 다른 상태의 이름. States 의 more 에 보일 말을 넘긴다. */
type AnyState = DemoState | (string & {});

const NAMES: Record<DemoState, string> = {
  normal: '정상',
  loading: '로딩',
  empty: '빈 상태',
  error: '오류',
  failed: '실패',
  offline: '오프라인',
  readonly: '읽기 전용',
};

export type Demo = { state: AnyState; is: (...s: AnyState[]) => boolean; set: (s: AnyState) => void; back: () => void };

/** onEnter 는 상태를 고를 때 예제를 그 상태가 보이는 자리로 옮긴다. */
export function useDemoState(onEnter?: (s: AnyState) => void): Demo {
  const [state, setState] = useState<AnyState>('normal');
  const set = (s: AnyState) => {
    setState(s);
    onEnter?.(s);
  };
  return { state, is: (...s) => s.includes(state), set, back: () => set('normal') };
}

/** 끊긴 동안 미뤄 둔 일을 이어졌을 때 한 번 한다. */
export function useWhenOnline(demo: Demo, run: () => void) {
  const off = useRef(false);
  useEffect(() => {
    if (off.current && !demo.is('offline')) run();
    off.current = demo.is('offline');
  });
}

/** 상태 고르기에서 예시 값을 잠깐 빌려 쓰고, 다른 상태로 가면 쓰던 값으로 돌려준다. */
export function useBorrow<T>(value: T, set: (v: T) => void) {
  const kept = useRef<{ value: T } | null>(null);
  return {
    lend: (sample: T) => { kept.current ??= { value }; set(sample); },
    back: () => { if (kept.current) set(kept.current.value); kept.current = null; },
  };
}

/** show 에 화면을 주면 그 상태에서 통째로 바꾸고, null 이면 예제가 스스로 그 상태를 그린다. more 는 그 예제만의 상태다. */
export function States({ demo, show, more = {}, thumb, children }: { demo: Demo; show: Partial<Record<DemoState, ReactNode>>; more?: Record<string, string>; thumb?: boolean; children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  // "다시 시도"처럼 누른 버튼이 사라지면 초점을 잃지 않게 예제로 옮긴다.
  useEffect(() => {
    if (!thumb && demo.state === 'normal' && document.activeElement === document.body && body.current?.dataset.used) body.current.focus({ preventScroll: true });
    if (body.current && demo.state !== 'normal') body.current.dataset.used = 'true';
  }, [demo.state, thumb]);
  if (thumb) return children;
  const swap = show[demo.state as DemoState];
  return (
    <div className="ex">
      <label className="ex-tools">
        상태
        <select className="ws-select is-compact" aria-label="상태" value={demo.state} onChange={(e) => demo.set(e.target.value)}>
          {['normal', ...Object.keys(more), ...Object.keys(show)].map((s) => (
            <option key={s} value={s}>
              {more[s] ?? NAMES[s as DemoState]}
            </option>
          ))}
        </select>
      </label>
      <div className="ex-body" ref={body} tabIndex={-1}>
        {swap ? <div className="wc ex-swap">{swap}</div> : children}
      </div>
    </div>
  );
}

type Shape = 'list' | 'table' | 'text' | 'tiles' | 'chart' | 'media';
const COUNT: Record<Shape, number> = { list: 4, table: 5, text: 5, tiles: 4, chart: 7, media: 1 };

/** 내용 자리를 미리 잡는 로딩. 화면낭독기에는 한 번만 알린다. */
export function Loading({ what, shape = 'list', title }: { what: string; shape?: Shape; title?: string }) {
  return (
    <>
      {title && <h3>{title}</h3>}
      <div role="status" aria-busy="true">
        <span className="wc-visually-hidden">{what} 불러오는 중</span>
        <div className={`ex-bones is-${shape}`} aria-hidden="true">
          {Array.from({ length: COUNT[shape] }, (_, i) => (
            <span key={i}>
              <i />
              <i />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

type Act = { action?: string; onAction?: () => void };

/** 내용 대신 보이는 안내. 무엇이 없는지와 다음에 할 일을 함께 적는다. */
export function Message({ icon, title, text, heading, action, onAction }: { icon: IconName; title: string; text: string; heading?: string } & Act) {
  return (
    <>
      {heading && <h3>{heading}</h3>}
      <div className="ex-message" role="status">
        <Icon name={icon} size={40} />
        <strong>{title}</strong>
        <p className="wc-muted">{text}</p>
        {action && (
          <button type="button" className="wc-btn is-tonal" onClick={onAction}>
            {action}
          </button>
        )}
      </div>
    </>
  );
}

/** what 은 조사까지 붙여 넘긴다. 예: "거래 내역을" */
export const LoadError = ({ what, heading, retry }: { what: string; heading?: string; retry: () => void }) => (
  <Message icon="cloud_off" heading={heading} title={`${what} 불러오지 못했어요`} text="연결을 확인한 뒤 다시 시도해 주세요." action="다시 시도" onAction={retry} />
);

/** 내용은 그대로 두고 위에 붙이는 안내. 실패는 바로 알리고, 연결 상태는 조용히 알린다. */
export function Notice({ kind = 'error', lock = false, title, text, action, onAction, children }: { kind?: 'error' | 'offline' | 'info'; /** 볼 수만 있을 때 자물쇠를 보인다. */ lock?: boolean; title: string; text?: string; children?: ReactNode } & Act) {
  return (
    <div className="ex-notice" data-kind={kind} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon name={kind === 'error' ? 'error' : kind === 'offline' ? 'cloud_off' : lock ? 'lock' : 'info'} size={20} />
      <div>
        <b>{title}</b>
        {text && <p>{text}</p>}
      </div>
      {(action || children) && (
        <span className="ex-acts">
          {action && (
            <button type="button" className="wc-btn is-outline" onClick={onAction}>
              {action}
            </button>
          )}
          {children}
        </span>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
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
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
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
      label: `집중 학습 타이머, ${Math.floor(timerLeft / 60)}분 ${timerLeft % 60}초 남음`,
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
    <svg className="la-ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} />
      <circle cx={size / 2} cy={size / 2} r={r} strokeDasharray={c} strokeDashoffset={c * (1 - value)} />
    </svg>
  );
}

export function Bar({ value }: { value: number }) {
  return (
    <span className="la-bar" aria-hidden="true">
      <i style={{ width: `${Math.round(value * 100)}%` }} />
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
  const cls = `la-island is-${split ? 'minimal' : mode}`;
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
          <button type="button" className="la-hit" aria-expanded={false} aria-label={`${activity.title} 펼치기`} onClick={onToggle} />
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

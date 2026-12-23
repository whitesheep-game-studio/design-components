import { useEffect, useId, useRef, useState } from 'react';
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
  const [phase, setPhase] = useState<'idle' | 'run' | 'pause' | 'fail' | 'done'>('idle');
  const [loading, setLoading] = useState(thumb);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);
  // 멈췄거나 끊긴 곳에서 이어서 올린다.
  const run = (from: number) => {
    let now = from;
    setPhase('run');
    setValue(now);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      now = Math.min(100, now + 10);
      setValue(now);
      if (now < 100) return;
      clearInterval(timer.current);
      setPhase('done');
    }, 300);
  };
  const stop = (to: 'idle' | 'pause' | 'fail') => {
    clearInterval(timer.current);
    setPhase(to);
    if (to === 'idle') setValue(0);
  };
  const running = phase === 'run';
  const label = { idle: `${value}%`, run: `${value}%`, pause: `${value}% · 멈춤`, fail: `${value}% · 끊김`, done: '완료' }[phase];
  return (
    <div className="wc wc-progress-sample">
      <div className="wc-card">
        <div className="wc-progress-field">
          <span id={id + 'u'}>사진 12장 올리는 중</span>
          <div className="wc-bar" role="progressbar" aria-labelledby={id + 'u'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
            <span style={{ width: value + '%' }} />
          </div>
          <output>{label}</output>
        </div>
        {phase === 'fail' && (
          <p className="wc-error" role="alert">
            <Icon name="error" size={16} />
            연결이 끊겨 {Math.round((value * 12) / 100)}장까지만 올렸어요.
          </p>
        )}
        <div className="wc-row">
          {running ? (
            <button className="wc-btn is-tonal" onClick={() => stop('pause')}>
              잠시 멈춤
            </button>
          ) : (
            <button className="wc-btn is-filled" onClick={() => run(phase === 'pause' || phase === 'fail' ? value : 0)}>
              {{ idle: '올리기 시작', pause: '이어서 올리기', fail: '다시 시도', done: '한 번 더 올리기' }[phase]}
            </button>
          )}
          <button className="wc-btn is-text" onClick={() => stop('idle')} disabled={phase === 'idle' || phase === 'done'}>
            취소
          </button>
          <button className="wc-btn is-text" onClick={() => stop('fail')} disabled={!running}>
            연결 끊어 보기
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

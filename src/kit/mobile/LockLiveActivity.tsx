import { useState } from 'react';
import { Icon } from '../Icon';
import { Bar, IslandBar } from './LiveActivity';

/** 잠금 화면 라이브 액티비티: 알림 목록 위 카드. 제목·큰 값·진행·버튼 하나. 높이 160pt 이하. */
export function Demo() {
  const [done, setDone] = useState(18);
  const total = 30;
  return (
    <div className="la-root is-lock">
      <IslandBar mode="idle" />
      <div className="la-lock">
        <span className="la-lock-date">12월 21일 월요일</span>
        <span className="la-lock-time" aria-hidden="true">
          9:41
        </span>
        <section className="la-card" aria-label="칸지결 라이브 액티비티">
          <div className="la-card-top">
            <span className="la-card-icon">
              <Icon name="local_fire_department" size={22} filled />
            </span>
            <span className="la-card-title">
              <b>오늘 복습</b>
              <small>12일 연속 학습 중</small>
            </span>
            <b className="la-card-value" aria-live="polite">
              {done}/{total}
            </b>
          </div>
          <Bar value={done / total} />
          <div className="la-card-meta">
            <span>남은 카드 {total - done}장</span>
            <span>약 {Math.ceil((total - done) * 0.5)}분</span>
          </div>
          <div className="la-actions">
            <button type="button" className="la-pill is-accent" onClick={() => setDone((v) => Math.min(total, v + 1))} disabled={done === total}>
              <Icon name="check" size={20} />
              {done === total ? '오늘 완료' : '한 장 외웠어요'}
            </button>
            <button type="button" className="la-pill is-round" aria-label="앱에서 이어서 학습">
              <Icon name="menu_book" size={20} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

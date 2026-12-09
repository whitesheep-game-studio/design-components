// 토큰 → 플랫폼 바탕 → 컴포넌트 순서로 CSS 가 실리도록 여기서 순서를 고정한다.
import './tokens.css';
import './mobile/base.css';
import './web/base.css';
import './windows/base.css';
import './macos/base.css';

export * from './registry';
export type * from './types';

// 토큰 → 플랫폼 바탕 → 컴포넌트 순서로 CSS 가 실리도록 여기서 순서를 고정한다.
import './tokens.css';
import './mobile/base.css';
import './web/base.css';
import './windows/base.css';
import './macos/base.css';

export * from './registry';
// 선택 테마는 부품 CSS 뒤에 온다. 글꼴 파일은 테마를 켠 화면에서만 내려받는다.
import '@fontsource-variable/pretendard-jp/index.css';
import './themes/modern.css';
export type * from './types';

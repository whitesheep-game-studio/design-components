import { StripLoad } from '../common/Hardware';

/** 멀티탭 고르기(Strip load)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StripLoad thumb={thumb} />;
}

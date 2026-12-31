import { RopeLoad } from '../common/Hardware';

/** 줄과 사슬 고르기(Rope load)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RopeLoad thumb={thumb} />;
}

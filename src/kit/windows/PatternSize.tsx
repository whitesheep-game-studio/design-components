import { PatternSize } from '../common/Craft';

/** 옷본 치수 고르기(Pattern size)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PatternSize thumb={thumb} />;
}

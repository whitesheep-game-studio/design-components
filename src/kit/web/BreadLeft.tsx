import { BreadLeft } from '../common/Bakery';

/** 남은 빵 나누기(Leftover bread)의 web 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BreadLeft thumb={thumb} />;
}

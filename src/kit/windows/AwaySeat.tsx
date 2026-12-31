import { AwaySeat } from '../common/StudyCafe';

/** 비운 자리(Away seat)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AwaySeat thumb={thumb} />;
}

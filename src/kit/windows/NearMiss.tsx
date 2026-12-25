import { NearMiss } from '../common/Factory';

/** 아차사고 알리기(Near miss report)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NearMiss thumb={thumb} />;
}

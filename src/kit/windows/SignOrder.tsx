import { SignOrder } from '../common/Legal';

/** 서명 차례(Signing order)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignOrder thumb={thumb} />;
}

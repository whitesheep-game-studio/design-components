import { SuppliedMaterial } from '../common/Outsource';

/** 준 자재 맞추기(Supplied material)의 windows 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SuppliedMaterial thumb={thumb} />;
}

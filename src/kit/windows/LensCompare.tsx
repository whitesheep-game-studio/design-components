import { LensCompare } from '../common/Optic';

/** 어느 쪽이 더 잘 보이나요(Lens compare)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LensCompare thumb={thumb} />;
}

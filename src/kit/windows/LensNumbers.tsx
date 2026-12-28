import { LensNumbers } from '../common/Optic';

/** 도수 맞춰 보기(Lens numbers)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LensNumbers thumb={thumb} />;
}

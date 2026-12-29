import { IceBed } from '../common/Fish';

/** 얼음 진열대(Ice bed)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IceBed thumb={thumb} />;
}

import { LoadFire } from '../common/Refuse';

/** 수거차 안 불(Load fire)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LoadFire thumb={thumb} />;
}

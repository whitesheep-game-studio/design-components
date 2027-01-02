import { LaserWatch } from '../common/SignShop';

/** 레이저 커팅기(Laser watch)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LaserWatch thumb={thumb} />;
}

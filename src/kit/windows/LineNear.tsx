import { LineNear } from '../common/SignShop';

/** 전깃줄 거리(Line near)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LineNear thumb={thumb} />;
}

import { WallBolt } from '../common/SignShop';

/** 벽에 볼트 박기(Wall bolt)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WallBolt thumb={thumb} />;
}

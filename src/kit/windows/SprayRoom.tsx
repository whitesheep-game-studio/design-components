import { SprayRoom } from '../common/WoodShop';

/** 칠 뿌리는 방(Spray room)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SprayRoom thumb={thumb} />;
}

import { WoodDry } from '../common/WoodShop';

/** 나무 수분(Wood dry)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WoodDry thumb={thumb} />;
}

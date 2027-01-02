import { OldWood } from '../common/WoodShop';

/** 헌 나무(Old wood)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OldWood thumb={thumb} />;
}

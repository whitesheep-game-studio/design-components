import { BladeSwap } from '../common/WoodShop';

/** 톱날 바꾸기(Blade swap)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BladeSwap thumb={thumb} />;
}

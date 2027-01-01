import { BladeHeat } from '../common/Groomshop';

/** 클리퍼 날 식히기(Blade heat)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BladeHeat thumb={thumb} />;
}

import { FlowerSwap } from '../common/Florist';

/** 꽃 바꿔도 될지 묻기(Flower swap)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlowerSwap thumb={thumb} />;
}

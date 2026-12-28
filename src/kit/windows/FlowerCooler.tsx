import { FlowerCooler } from '../common/Florist';

/** 꽃 냉장고 살피기(Flower cooler)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlowerCooler thumb={thumb} />;
}

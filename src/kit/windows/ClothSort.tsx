import { ClothSort } from '../common/Cleaning';

/** 걸레 나누기(Cloth sort)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClothSort thumb={thumb} />;
}

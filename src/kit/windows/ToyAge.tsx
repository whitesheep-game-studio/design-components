import { ToyAge } from '../common/Stationery';

/** 장난감 나이 보기(Toy age)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ToyAge thumb={thumb} />;
}

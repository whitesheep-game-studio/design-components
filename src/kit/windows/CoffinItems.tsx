import { CoffinItems } from '../common/FuneralHall';

/** 관에 넣을 것 보기(Coffin items)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CoffinItems thumb={thumb} />;
}

import { SheetFit } from '../common/PrintShop';

/** 종이에 앉히기(Sheet fit)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SheetFit thumb={thumb} />;
}

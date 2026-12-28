import { WreathOrder } from '../common/Florist';

/** 화환 보내기(Wreath order)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WreathOrder thumb={thumb} />;
}

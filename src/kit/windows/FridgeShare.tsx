import { FridgeShare } from '../common/Gosiwon';

/** 함께 쓰는 냉장고(Shared fridge)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FridgeShare thumb={thumb} />;
}

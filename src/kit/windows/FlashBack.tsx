import { FlashBack } from '../common/WeldShop';

/** 불이 거꾸로 들어갈 때(Flash back)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlashBack thumb={thumb} />;
}

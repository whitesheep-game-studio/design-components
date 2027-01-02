import { FingerLost } from '../common/WoodShop';

/** 손가락이 잘렸을 때(Finger lost)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FingerLost thumb={thumb} />;
}

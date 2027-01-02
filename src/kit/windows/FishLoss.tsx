import { FishLoss } from '../common/FishFarm';

/** 떼죽음 신고(Fish loss)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FishLoss thumb={thumb} />;
}

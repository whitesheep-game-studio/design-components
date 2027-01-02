import { BagLeak } from '../common/Refuse';

/** 새는 봉투(Bag leak)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BagLeak thumb={thumb} />;
}

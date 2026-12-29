import { BatchCool } from '../common/SideDish';

/** 한 솥 식히기(Batch cool)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BatchCool thumb={thumb} />;
}

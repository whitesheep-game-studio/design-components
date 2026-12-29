import { PickDeal } from '../common/SideDish';

/** 골라 담기(Pick deal)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PickDeal thumb={thumb} />;
}

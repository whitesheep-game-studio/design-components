import { FryOil } from '../common/SideDish';

/** 튀김 기름 보기(Fry oil)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FryOil thumb={thumb} />;
}

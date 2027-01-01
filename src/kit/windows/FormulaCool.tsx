import { FormulaCool } from '../common/PostnatalCare';

/** 분유 타서 식히기(Formula cool)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FormulaCool thumb={thumb} />;
}

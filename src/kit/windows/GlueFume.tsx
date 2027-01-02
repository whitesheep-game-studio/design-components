import { GlueFume } from '../common/SignShop';

/** 아크릴 접착제 냄새(Glue fume)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GlueFume thumb={thumb} />;
}

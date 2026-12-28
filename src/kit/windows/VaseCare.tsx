import { VaseCare } from '../common/Florist';

/** 꽃 오래 보기(Vase care)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VaseCare thumb={thumb} />;
}

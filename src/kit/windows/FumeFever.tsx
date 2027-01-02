import { FumeFever } from '../common/WeldShop';

/** 용접 연기(Fume fever)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FumeFever thumb={thumb} />;
}

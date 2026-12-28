import { ColdBrew } from '../common/Cafe';

/** 콜드브루 통 보기(Cold brew batch)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColdBrew thumb={thumb} />;
}

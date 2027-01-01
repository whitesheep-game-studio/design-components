import { MatCall } from '../common/Groomshop';

/** 엉킨 털 정하기(Mat call)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MatCall thumb={thumb} />;
}

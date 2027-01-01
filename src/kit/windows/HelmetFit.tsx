import { HelmetFit } from '../common/Riding';

/** 안전모 맞추기(Helmet fit)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HelmetFit thumb={thumb} />;
}

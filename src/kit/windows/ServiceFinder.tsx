import { ServiceFinder } from '../common/Civic';

/** 민원 찾기(Service finder)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ServiceFinder thumb={thumb} />;
}

import { AcidSplash } from '../common/CarWash';

/** 세제가 튐(Acid splash)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AcidSplash thumb={thumb} />;
}

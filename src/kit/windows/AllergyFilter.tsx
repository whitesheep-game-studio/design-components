import { AllergyFilter } from '../common/Food';

/** WSDS 1.12.0 Allergy filter 명세의 windows 예제. 동작은 common/Food.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AllergyFilter thumb={thumb} />;
}

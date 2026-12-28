import { ChemicalLabel } from '../common/Lab';

/** 시약 표지(Chemical label)의 web 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChemicalLabel thumb={thumb} />;
}

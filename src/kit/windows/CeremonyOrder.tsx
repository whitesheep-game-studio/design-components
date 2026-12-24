import { CeremonyOrder } from '../common/Occasion';

/** 식순(Ceremony order)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CeremonyOrder thumb={thumb} />;
}

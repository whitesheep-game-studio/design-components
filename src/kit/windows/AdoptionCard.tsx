import { AdoptionCard } from '../common/Pet';

/** 입양 공고(Adoption card)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AdoptionCard thumb={thumb} />;
}

import { PetProfile } from '../common/Pet';

/** 반려동물 카드(Pet profile)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PetProfile thumb={thumb} />;
}

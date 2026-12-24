import { LostPet } from '../common/Pet';

/** 잃어버렸을 때(Lost pet)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LostPet thumb={thumb} />;
}

import { VetFasting } from '../common/Vet';

/** 굶은 때 확인(Pet fasting)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VetFasting thumb={thumb} />;
}

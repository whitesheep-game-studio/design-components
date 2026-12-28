import { AnesthesiaWatch } from '../common/Vet';

/** 마취 지켜보기(Anesthesia watch)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AnesthesiaWatch thumb={thumb} />;
}

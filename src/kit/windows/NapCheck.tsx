import { NapCheck } from '../common/Daycare';

/** 낮잠 살피기(Nap check)의 windows 예제. 동작은 common/Daycare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NapCheck thumb={thumb} />;
}

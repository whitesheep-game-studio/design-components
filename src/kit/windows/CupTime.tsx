import { CupTime } from '../common/HanClinic';

/** 부항 떼는 때(Cupping time)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CupTime thumb={thumb} />;
}

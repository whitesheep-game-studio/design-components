import { HerbBoil } from '../common/HanClinic';

/** 약 달이기(Herb boil)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HerbBoil thumb={thumb} />;
}

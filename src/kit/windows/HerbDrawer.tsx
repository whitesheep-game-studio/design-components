import { HerbDrawer } from '../common/HanClinic';

/** 약장 살피기(Herb drawer)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HerbDrawer thumb={thumb} />;
}

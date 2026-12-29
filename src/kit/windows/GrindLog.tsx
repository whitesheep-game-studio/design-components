import { GrindLog } from '../common/Butcher';

/** 간 고기 적기(Grind log)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GrindLog thumb={thumb} />;
}

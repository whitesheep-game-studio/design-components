import { Phrasebook } from '../common/Lang';

/** 여행 회화장(Phrasebook)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Phrasebook thumb={thumb} />;
}

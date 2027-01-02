import { BeltPull } from '../common/ScrapYard';

/** 선별 벨트(Belt pull)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BeltPull thumb={thumb} />;
}

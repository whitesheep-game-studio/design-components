import { ChipPull } from '../common/TreeCare';

/** 파쇄기(Chip pull)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChipPull thumb={thumb} />;
}

import { MedRound } from '../common/Ward';

/** 약 드리기(Medicine round)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MedRound thumb={thumb} />;
}

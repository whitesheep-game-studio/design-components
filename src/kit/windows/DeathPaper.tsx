import { DeathPaper } from '../common/FuneralHall';

/** 사망 서류 보기(Death paper)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DeathPaper thumb={thumb} />;
}

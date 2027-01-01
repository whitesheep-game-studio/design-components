import { BeeLoss } from '../common/Apiary';

/** 벌이 한꺼번에 죽었을 때(Bee loss)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BeeLoss thumb={thumb} />;
}

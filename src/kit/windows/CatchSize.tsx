import { CatchSize } from '../common/Fish';

/** 몸길이 재기(Catch size)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CatchSize thumb={thumb} />;
}

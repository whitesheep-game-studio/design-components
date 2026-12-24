import { FeedingLog } from '../common/Pet';

/** 밥 준 기록(Feeding log)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FeedingLog thumb={thumb} />;
}

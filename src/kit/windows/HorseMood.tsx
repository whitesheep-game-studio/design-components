import { HorseMood } from '../common/Riding';

/** 말 기분 보기(Horse mood)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HorseMood thumb={thumb} />;
}

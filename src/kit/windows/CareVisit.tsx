import { CareVisit } from '../common/Elder';

/** 돌봄 방문 기록(Care visit)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CareVisit thumb={thumb} />;
}

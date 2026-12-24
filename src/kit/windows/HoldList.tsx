import { HoldList } from '../common/Library';

/** 예약한 책(Hold list)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HoldList thumb={thumb} />;
}

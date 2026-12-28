import { KeyHandout } from '../common/Facility';

/** 열쇠 빌려주기(Key handout)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KeyHandout thumb={thumb} />;
}

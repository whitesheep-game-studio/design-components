import { HiringRequest } from '../common/Staff';

/** 사람 뽑아 달라고 하기(Hiring request)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HiringRequest thumb={thumb} />;
}

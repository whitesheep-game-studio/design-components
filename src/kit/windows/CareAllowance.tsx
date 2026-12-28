import { CareAllowance } from '../common/Elder';

/** 이번 달 쓸 수 있는 돌봄(Care allowance)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CareAllowance thumb={thumb} />;
}

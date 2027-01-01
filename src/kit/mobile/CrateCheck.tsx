import { CrateCheck } from '../common/Schoolmeal';

/** 식재료 온도 받기(Crate check)의 mobile 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CrateCheck thumb={thumb} />;
}

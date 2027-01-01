import { CookFit } from '../common/Schoolmeal';

/** 조리 전 몸 보기(Cook fit)의 windows 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CookFit thumb={thumb} />;
}

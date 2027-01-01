import { HoodFirst } from '../common/Schoolmeal';

/** 환기 켜고 튀기기(Hood first)의 windows 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HoodFirst thumb={thumb} />;
}

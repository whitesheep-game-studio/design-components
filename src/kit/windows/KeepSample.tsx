import { KeepSample } from '../common/Schoolmeal';

/** 보존식 담기(Keep sample)의 windows 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KeepSample thumb={thumb} />;
}

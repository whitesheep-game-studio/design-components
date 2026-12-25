import { ReworkRequest } from '../common/Outsource';

/** 다시 하기(Rework request)의 windows 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReworkRequest thumb={thumb} />;
}

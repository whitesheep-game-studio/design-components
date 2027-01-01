import { HomeEmpty } from '../common/PestControl';

/** 집 비우고 뿌리기(Home empty)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeEmpty thumb={thumb} />;
}

import { WashEntry } from '../common/Fuel';

/** 자동 세차 들어가기(Wash entry)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WashEntry thumb={thumb} />;
}

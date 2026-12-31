import { BindPage } from '../common/Stationery';

/** 제본 링 고르기(Bind page)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BindPage thumb={thumb} />;
}

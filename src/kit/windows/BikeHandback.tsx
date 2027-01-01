import { BikeHandback } from '../common/Bikeshop';

/** 돌려주기 전 확인(Bike handback)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BikeHandback thumb={thumb} />;
}

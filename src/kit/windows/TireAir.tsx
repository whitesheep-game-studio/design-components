import { TireAir } from '../common/Bikeshop';

/** 바퀴 바람 넣기(Tire air)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TireAir thumb={thumb} />;
}

import { HeaterFume } from '../common/Greenhouse';

/** 온풍기 가스(Heater fume)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HeaterFume thumb={thumb} />;
}

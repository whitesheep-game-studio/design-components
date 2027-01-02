import { WetTrip } from '../common/CarWash';

/** 젖은 바닥의 전기(Wet trip)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WetTrip thumb={thumb} />;
}

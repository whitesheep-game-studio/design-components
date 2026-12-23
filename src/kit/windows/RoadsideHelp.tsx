import { RoadsideHelp } from '../common/Car';

/** 길에서 멈췄을 때(Roadside help)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoadsideHelp thumb={thumb} />;
}

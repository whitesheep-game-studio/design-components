import { KidRide } from '../common/SkiResort';

/** 아이 리프트 태우기(Kid ride)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KidRide thumb={thumb} />;
}

import { TentAir } from '../common/Campground';

/** 텐트 안 난로 묻기(Tent air)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TentAir thumb={thumb} />;
}

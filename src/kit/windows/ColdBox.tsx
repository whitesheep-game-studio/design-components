import { ColdBox } from '../common/FuneralHall';

/** 안치 칸 온도(Cold box)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColdBox thumb={thumb} />;
}

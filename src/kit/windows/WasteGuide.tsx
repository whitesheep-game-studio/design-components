import { WasteGuide } from '../common/Apt';

/** 버리는 법(Waste guide)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WasteGuide thumb={thumb} />;
}

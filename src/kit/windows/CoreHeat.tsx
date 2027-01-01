import { CoreHeat } from '../common/Schoolmeal';

/** 속 온도 재기(Core heat)의 windows 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CoreHeat thumb={thumb} />;
}

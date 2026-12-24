import { FieldWeather } from '../common/Farm';

/** 밭 날씨(Field weather)의 mobile 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FieldWeather thumb={thumb} />;
}

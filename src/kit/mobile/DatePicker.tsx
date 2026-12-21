import { DatePicker } from '../common/Display';

/** WSDS Date Picker 명세의 mobile 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <DatePicker thumb={thumb} sheet />;
}

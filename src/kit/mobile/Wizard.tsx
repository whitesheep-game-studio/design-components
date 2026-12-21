import { Wizard } from '../common/Navigation';

/** WSDS Stepper · Wizard 명세의 mobile 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Wizard thumb={thumb} compact />;
}

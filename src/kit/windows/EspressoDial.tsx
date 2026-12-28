import { EspressoDial } from '../common/Cafe';

/** 에스프레소 맞추기(Espresso dial-in)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EspressoDial thumb={thumb} />;
}

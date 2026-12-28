import { TankerLink } from '../common/Fuel';

/** 탱크로리 잇기(Tanker link)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TankerLink thumb={thumb} />;
}

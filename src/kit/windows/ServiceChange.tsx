import { ServiceChange } from '../common/Salon';

/** 시술 중 바꾸기(Service change)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ServiceChange thumb={thumb} />;
}

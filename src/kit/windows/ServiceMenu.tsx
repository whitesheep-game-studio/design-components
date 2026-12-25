import { ServiceMenu } from '../common/Salon';

/** 시술 고르기(Service menu)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ServiceMenu thumb={thumb} />;
}

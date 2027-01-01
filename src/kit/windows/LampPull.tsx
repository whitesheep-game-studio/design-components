import { LampPull } from '../common/NailShop';

/** 램프에 굽기(Lamp pull)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LampPull thumb={thumb} />;
}

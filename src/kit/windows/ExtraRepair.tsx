import { ExtraRepair } from '../common/Garage';

/** 더 고칠 것 묻기(Extra repair)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ExtraRepair thumb={thumb} />;
}

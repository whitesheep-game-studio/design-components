import { WildFind } from '../common/Greengrocer';

/** 산에서 딴 것 받지 않기(Wild find)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WildFind thumb={thumb} />;
}

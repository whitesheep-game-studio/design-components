import { GasApart } from '../common/Greengrocer';

/** 따로 둘 과일(Gas apart)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GasApart thumb={thumb} />;
}

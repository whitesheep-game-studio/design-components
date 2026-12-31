import { HeatStay } from '../common/Bathhouse';

/** 뜨거운 방 지켜보기(Heat stay)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HeatStay thumb={thumb} />;
}

import { NeedleCount } from '../common/HanClinic';

/** 침 세기(Needle count)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NeedleCount thumb={thumb} />;
}

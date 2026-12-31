import { NeedleFaint } from '../common/HanClinic';

/** 침 맞다 어지러울 때(Needle faint)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NeedleFaint thumb={thumb} />;
}

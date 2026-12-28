import { GlassesHandover } from '../common/Optic';

/** 맞춘 안경 건네기(Glasses handover)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GlassesHandover thumb={thumb} />;
}

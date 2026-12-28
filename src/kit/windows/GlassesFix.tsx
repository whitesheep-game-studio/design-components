import { GlassesFix } from '../common/Optic';

/** 안경 고치기(Glasses fix)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GlassesFix thumb={thumb} />;
}

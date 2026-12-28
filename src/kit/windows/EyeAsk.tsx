import { EyeAsk } from '../common/Optic';

/** 눈부터 묻기(Eye ask)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EyeAsk thumb={thumb} />;
}

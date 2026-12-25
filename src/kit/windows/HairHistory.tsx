import { HairHistory } from '../common/Salon';

/** 시술 기록(Treatment history)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HairHistory thumb={thumb} />;
}

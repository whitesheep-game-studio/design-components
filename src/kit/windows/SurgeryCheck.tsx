import { SurgeryCheck } from '../common/Ward';

/** 수술 확인(Surgery check)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SurgeryCheck thumb={thumb} />;
}

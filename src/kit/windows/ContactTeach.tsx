import { ContactTeach } from '../common/Optic';

/** 콘택트렌즈 처음 끼기(Contact lens teach)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContactTeach thumb={thumb} />;
}

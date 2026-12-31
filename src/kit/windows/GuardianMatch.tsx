import { GuardianMatch } from '../common/KidsCafe';

/** 보호자 맞추기(Guardian match)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GuardianMatch thumb={thumb} />;
}

import { InvitationCard } from '../common/Occasion';

/** 모바일 청첩장(Invitation card)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvitationCard thumb={thumb} />;
}

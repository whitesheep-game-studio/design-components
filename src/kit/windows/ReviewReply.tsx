import { ReviewReply } from '../common/Campaign';

/** 후기에 답하기(Review reply)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReviewReply thumb={thumb} />;
}

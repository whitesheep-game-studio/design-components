import { ChannelResult } from '../common/Campaign';

/** 어디서 사러 왔는지(Channel result)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChannelResult thumb={thumb} />;
}

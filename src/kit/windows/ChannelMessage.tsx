import { ChannelMessage } from '../common/Comms';

/** WSDS 1.4.0 Channel message 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChannelMessage thumb={thumb} />;
}

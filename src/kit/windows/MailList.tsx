import { MailList } from '../common/Comms';

/** WSDS 1.4.0 Mail list 명세의 windows 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MailList thumb={thumb} />;
}

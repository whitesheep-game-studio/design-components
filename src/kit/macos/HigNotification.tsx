import { Notification } from '../common/Hig';

/** WSDS 0.3.2 명세의 macos 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Notification thumb={thumb} desktop={true} />;
}

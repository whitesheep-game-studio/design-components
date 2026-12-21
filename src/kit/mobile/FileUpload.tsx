import { FileUpload } from '../common/Extras';

/** WSDS 0.1.9 명세의 mobile 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <FileUpload drop={false} />;
}

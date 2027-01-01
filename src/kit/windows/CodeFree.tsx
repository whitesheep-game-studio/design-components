import { CodeFree } from '../common/PhoneFix';

/** 비밀번호 안 받기(Code free)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CodeFree thumb={thumb} />;
}

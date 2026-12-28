import { FormResume } from '../common/Survey';

/** 쓰던 답 이어 쓰기(Form resume)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FormResume thumb={thumb} />;
}

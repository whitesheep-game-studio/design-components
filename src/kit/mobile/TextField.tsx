import { TextField } from '../common/Basics';

/** 텍스트 필드(mobile). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <TextField thumb={thumb} />;
}

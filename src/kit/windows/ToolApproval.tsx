import { ToolApproval } from '../common/AiWork';

/** WSDS 1.6.0 Tool approval 명세의 windows 예제. 동작은 common/AiWork.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ToolApproval thumb={thumb} />;
}

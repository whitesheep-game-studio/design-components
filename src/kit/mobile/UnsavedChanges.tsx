import { UnsavedChanges } from '../common/Rules';

/** 저장하지 않은 변경(Unsaved changes)의 mobile 예제. 동작은 common/Rules.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <UnsavedChanges thumb={thumb} platform="mobile" />;
}

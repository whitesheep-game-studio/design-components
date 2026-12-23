import { CommandBar } from '../common/Shell';

/** 명령 모음(windows). 동작은 common/Shell.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <CommandBar thumb={thumb} />;
}

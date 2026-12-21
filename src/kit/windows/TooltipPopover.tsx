import { TooltipPopover } from '../common/More';

/** WSDS Tooltip / Popover 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TooltipPopover thumb={thumb} />;
}

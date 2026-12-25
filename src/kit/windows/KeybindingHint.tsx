import { KeybindingHint } from '../common/Assist';

/** 단축키 표시(Keybinding hint)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KeybindingHint thumb={thumb} platform="windows" />;
}

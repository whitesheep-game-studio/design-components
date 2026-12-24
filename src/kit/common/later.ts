import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';

/** 조금 뒤에 한 번 부른다. 화면을 떠나면 남은 것을 지운다. 바뀐 화면을 바로 그려서, 부른 쪽이 이어서 초점을 옮길 수 있다. */
export function useLater() {
  const left = useRef<number[]>([]);
  useEffect(() => () => { left.current.forEach((t) => clearTimeout(t)); left.current = []; }, []);
  return (ms: number, fn: () => void) => { left.current.push(window.setTimeout(() => flushSync(fn), ms)); };
}

import { useEffect, useRef } from 'react';

/** 조금 뒤에 한 번 부른다. 화면을 떠나면 남은 것을 지운다. */
export function useLater() {
  const left = useRef<number[]>([]);
  useEffect(() => () => { left.current.forEach((t) => clearTimeout(t)); left.current = []; }, []);
  return (ms: number, fn: () => void) => { left.current.push(window.setTimeout(fn, ms)); };
}

import { useEffect } from 'react';
import type { RefObject } from 'react';

/*
 * 누른 버튼이 사라지거나 꺼지면 초점이 문서 맨 앞으로 돌아간다.
 * 마지막으로 쓴 요소를 기억해 두었다가, 잃었을 때만 결과 글(없으면 제목)로 옮긴다.
 */
let last: { el: Element; root: Element; home: Element | null } | null = null;
let ready = false;

const remember = (el: Element | null) => {
  const root = el?.closest('.wc');
  last = el && root ? { el, root, home: root.parentElement } : null;
};

const listen = () => {
  if (ready) return;
  ready = true;
  document.addEventListener('focusin', (e) => remember(e.target as Element), true);
  // Safari 는 버튼을 눌러도 초점을 주지 않는다.
  document.addEventListener('pointerdown', (e) => remember((e.target as Element).closest('button, a[href], input, select, textarea, [tabindex]')), true);
};

export function useKeepFocus(say: RefObject<HTMLElement | null>) {
  useEffect(listen, []);
  useEffect(() => {
    if (!last || (last.el.isConnected && !last.el.matches(':disabled'))) return;
    // 예제가 스스로 초점을 옮기는 때(setTimeout 0)를 먼저 기다린다.
    const timer = setTimeout(() => {
      const box = say.current;
      const now = document.activeElement;
      if (!last || !box || (now && now !== document.body && now !== last.el)) return;
      if (last.el.isConnected && !last.el.matches(':disabled')) return;
      if (!last.root.contains(box) && !last.home?.contains(box)) return;
      const title = box.closest('.wc')?.querySelector<HTMLElement>('h3, h4');
      const to = box.textContent || !title ? box : title;
      if (!to.hasAttribute('tabindex')) to.tabIndex = -1;
      last = null;
      to.focus({ preventScroll: true });
    });
    return () => clearTimeout(timer);
  });
}

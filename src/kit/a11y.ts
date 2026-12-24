import { useEffect, useRef } from 'react';
import type { KeyboardEvent, RefObject } from 'react';

export const FOCUSABLE =
  'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex]:not([tabindex="-1"])';

/**
 * 겹쳐 뜨는 것(대화상자·시트·메뉴) 공통 동작.
 * 열리면 안쪽 첫 요소로 초점을 옮기고, Tab 은 안에서만 돌며, Esc 로 닫고, 닫히면 부른 곳으로 초점을 돌려준다.
 * 반환한 ref 와 onKeyDown 을 겹쳐 뜨는 요소에 붙인다.
 */
export function useOverlay<T extends HTMLElement>(
  open: boolean,
  onClose: () => void,
  options: { trap?: boolean; initialFocus?: string } = {},
): { ref: RefObject<T | null>; onKeyDown: (event: KeyboardEvent) => void } {
  const ref = useRef<T | null>(null);
  const { trap = true, initialFocus } = options;
  useEffect(() => {
    const root = ref.current;
    // inert 안(카탈로그 축소 미리보기 등)에서는 초점을 건드리지 않는다.
    if (!open || !root || root.closest('[inert]')) return;
    const previous = document.activeElement as HTMLElement | null;
    const target = (initialFocus ? root.querySelector<HTMLElement>(initialFocus) : null) ?? root.querySelector<HTMLElement>(FOCUSABLE) ?? root;
    target.focus({ preventScroll: true });
    return () => {
      const active = document.activeElement;
      if (previous?.isConnected && (!active || active === document.body || root.contains(active))) previous.focus({ preventScroll: true });
    };
  }, [open, initialFocus]);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }
    if (!trap || event.key !== 'Tab' || !ref.current) return;
    const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!items.length) { event.preventDefault(); return; }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };
  return { ref, onKeyDown };
}

/**
 * 화살표 키로 형제 사이 초점 이동(탭 목록·메뉴·세그먼트·툴바·트리).
 * onKeyDown 에서 부른다. selector 는 이동 대상(예: '[role="tab"]').
 */
export function rovingKeyDown(
  event: KeyboardEvent,
  options: { selector: string; orientation?: 'horizontal' | 'vertical' | 'both'; loop?: boolean; onMove?: (element: HTMLElement, index: number) => void },
): void {
  const { selector, orientation = 'horizontal', loop = true, onMove } = options;
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(el => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true');
  if (!items.length) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  const horizontal = orientation !== 'vertical';
  const vertical = orientation !== 'horizontal';
  let next = -1;
  if ((horizontal && event.key === 'ArrowRight') || (vertical && event.key === 'ArrowDown')) next = current + 1;
  else if ((horizontal && event.key === 'ArrowLeft') || (vertical && event.key === 'ArrowUp')) next = current - 1;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = items.length - 1;
  else return;
  if (next < 0) next = loop ? items.length - 1 : 0;
  if (next >= items.length) next = loop ? 0 : items.length - 1;
  event.preventDefault();
  items[next].focus();
  onMove?.(items[next], next);
}

/** 글자를 누르면 그 글자로 시작하는 다음 항목으로 옮긴다(메뉴·트리). 옮겼으면 참을 돌려준다. */
export function typeAhead(event: KeyboardEvent, selector: string): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent.isComposing || event.key.length !== 1 || event.key === ' ') return false;
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(el => !el.hasAttribute('disabled') && el.offsetParent !== null);
  const from = items.indexOf(document.activeElement as HTMLElement) + 1;
  // 아이콘 글꼴의 이름은 읽는 글자가 아니다.
  const name = (el: HTMLElement) => (el.dataset.name ?? (el.querySelector('span:not(.ws-icon):not([aria-hidden])')?.textContent || el.textContent || '')).trim().toLowerCase();
  const next = [...items.slice(from), ...items.slice(0, from)].find(el => name(el).startsWith(event.key.toLowerCase()));
  if (!next) return false;
  event.preventDefault();
  next.focus();
  return true;
}

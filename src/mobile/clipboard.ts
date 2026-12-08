export async function copyText(text: string): Promise<void> {
  try { await navigator.clipboard.writeText(text); return; } catch { /* Older browsers and restricted clipboard permissions. */ }
  const previous = document.activeElement as HTMLElement | null;
  const input = document.createElement('textarea');
  input.value = text; input.setAttribute('aria-label', '복사할 내용');
  input.style.cssText = 'position:fixed;top:0;left:-9999px';
  document.body.append(input); input.select();
  const copied = document.execCommand('copy');
  input.remove(); previous?.focus();
  if (!copied) throw new Error('복사 권한이 없습니다. 코드 영역을 선택해 직접 복사해 주세요.');
}

/** 글을 복사한다. 막혀 있으면 false 를 돌려주므로, 부르는 쪽에서 복사하지 못했다고 알린다. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

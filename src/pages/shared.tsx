/** 긴 코드·명세를 접어 두고 펼쳐 보는 미리보기. */
export function CodePreview({ text }: { text: string }) {
  return <details className="source-preview"><summary>전체 내용 미리보기 <span>{text.length.toLocaleString()}자</span></summary><pre tabIndex={0}>{text}</pre></details>;
}

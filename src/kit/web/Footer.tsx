import '../patterns.css';
export function Footer() {
  return (
    <div className="ws-pattern ww-footer-sample">
      <footer>
        <strong>© WhiteSheep</strong>
        <a href="https://github.com/whitesheep-game-studio">GitHub ↗</a>
        <details>
          <summary>개인정보</summary>학습 기록은 기기에 저장됩니다.
        </details>
      </footer>
    </div>
  );
}
export { Footer as Demo };

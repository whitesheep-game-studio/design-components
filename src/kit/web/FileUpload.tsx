import { useState } from 'react';
import '../patterns.css';
export function FileUpload({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [file, set] = useState<File>();
  return (
    <div className="ws-pattern ww-file-upload-sample" onChange={onChange}>
      <label>
        화면 캡처
        <input type="file" accept="image/*" onChange={(e) => set(e.target.files?.[0])} />
      </label>
      <output>{file ? file.name + ' · ' + file.size + ' bytes' : '파일을 선택하세요.'}</output>
    </div>
  );
}
export { FileUpload as Demo };

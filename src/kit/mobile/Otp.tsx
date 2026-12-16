import { useState } from 'react';
import '../patterns.css';
import './Otp.css';
export function Otp({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [v, set] = useState('');
  return (
    <div className="ws-pattern wm-otp-sample" onChange={onChange}>
      <label>
        인증번호
        <input
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="000000"
          value={v}
          onChange={(e) => set(e.target.value.replace(/\D/g, '').slice(0, 6))}
        />
      </label>
      <output>{v.length}/6</output>
    </div>
  );
}
export { Otp as Demo };

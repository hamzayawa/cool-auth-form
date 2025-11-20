import { useState } from 'react';


export default function PasswordInput({
  id,
  label,
  value,
  onChange,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | null;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="float-group">
      <input
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="float-input"
        type={visible ? 'text' : 'password'}
        placeholder={' '}
        required
        autoComplete={autoComplete}
      />
      <label htmlFor={id} className="float-label">
        {label}
      </label>
      <button type="button" onClick={() => setVisible((v) => !v)} className="showhide">
        {visible ? 'Hide' : 'Show'}
      </button>
      {error ? <div className="feedback text-red-600">{error}</div> : null}
    </div>
  );
}

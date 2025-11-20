"use client";

export default function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder = " ",
  required = false,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string | null;
  autoComplete?: string;
}) {
  return (
    <div className="float-group">
      <input
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="float-input"
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
      />
      <label htmlFor={id} className="float-label">
        {label}
      </label>
      {error ? (
        <div className="feedback text-red-600">{error}</div>
      ) : (
        <div className="feedback text-green-600">
          {error === null ? "Looks good" : ""}
        </div>
      )}
    </div>
  );
}

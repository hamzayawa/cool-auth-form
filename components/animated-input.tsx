"use client"

import type React from "react"

interface AnimatedInputProps {
  id: string
  name: string
  type: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
}

export default function AnimatedInput({ id, name, type, label, value, onChange, onBlur }: AnimatedInputProps) {
  return (
    <div className="relative pt-6">
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className="peer w-full bg-transparent px-0 py-2 text-foreground outline-none border-b-2 border-border transition-colors duration-300 hover:border-primary/50 focus:border-primary placeholder-transparent"
        placeholder={label}
      />
      <label
        htmlFor={id}
        className="absolute left-0 top-6 text-muted-foreground text-sm font-medium transition-all duration-300 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs peer-valid:-top-2 peer-valid:text-xs peer-valid:text-muted-foreground"
      >
        {label}
      </label>
    </div>
  )
}


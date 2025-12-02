import React, { useEffect, useRef, useState } from "react";

interface CustomSelectProps<T extends string> {
  label: string;
  value: T | "";
  onChange: (value: T) => void;
  options: readonly T[];
  placeholder?: string;
}

export function CustomSelect<T extends string>({
  label,
  value,
  onChange,
  options,
  placeholder = "Select option"
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  // close on outside click
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <label className="block text-sm mb-1">{label}</label>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className="w-full px-3 py-2 rounded-md bg-transparent border border-white/25 flex justify-between items-center"
      >
        <span className="truncate">{value || placeholder}</span>
        <span className="text-lux-gold ml-2">▾</span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-1 w-full bg-lux-surface border border-white/20 rounded-md shadow-lg max-h-52 overflow-auto custom-scrollbar"
        >
          {options.map(opt => (
            <li
              key={opt}
              role="option"
              aria-selected={opt === value}
              className={`px-3 py-2 cursor-pointer hover:bg-lux-gold hover:text-black ${opt === value ? 'bg-white/25' : ''}`}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

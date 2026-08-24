import { ChevronDown } from 'lucide-react';

export function FieldShell({ label, hint, icon: Icon, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-1.5 text-[13px] font-medium tracking-wide text-muted">
        {Icon && <Icon size={14} className="text-violet-soft" />}
        {label}
        {hint && <span className="ml-auto font-normal text-muted/60">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export function TextInput({ value, onChange, placeholder, type = 'text', min, max, step, list }) {
  return (
    <div className="field-focus-ring rounded-xl border border-panel-border bg-white/[0.03] transition-all">
      <input
        type={type}
        value={value}
        min={min}
        max={max}
        step={step}
        list={list}
        placeholder={placeholder}
        onChange={e => onChange(type === 'number' ? e.target.valueAsNumber : e.target.value)}
        className="w-full bg-transparent px-4 py-3 text-[15px] text-ink placeholder:text-muted/50 outline-none"
      />
    </div>
  );
}

export function SelectInput({ value, onChange, options }) {
  return (
    <div className="field-focus-ring relative rounded-xl border border-panel-border bg-white/[0.03] transition-all">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full appearance-none bg-transparent px-4 py-3 pr-10 text-[15px] text-ink outline-none [&>option]:bg-[#0d1220] [&>option]:text-ink"
      >
        {options.map(opt => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
    </div>
  );
}

export function SliderInput({ value, onChange, min, max, step, suffix = 'h' }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <div
          className="rounded-md border border-violet/30 bg-violet/10 px-2 py-0.5 font-display text-sm font-medium text-violet-soft"
        >
          {value}
          {suffix}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(e.target.valueAsNumber)}
        className="slider-track w-full"
        style={{
          background: `linear-gradient(to right, #8b7bff ${pct}%, rgba(255,255,255,0.08) ${pct}%)`
        }}
      />
    </div>
  );
}

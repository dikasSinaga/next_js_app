import React from 'react';

export function Input({label, ...props}) {
  return (
    <div className="space-y-1">
      <label htmlFor="" className="text-sm font-medium text-white/80">{label}</label>
      <input
        {...props}
        className="w-full bg-white/10 border border-white/20
        rounded-xl px-4 py-3 text-white
        placeholder-white/50
        focus:ring-4 focus:ring-pink-500/40
        focus:border-pink-400 outline-none transition"
      />
    </div>
  )
}
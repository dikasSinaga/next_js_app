app
  api
  (auth) --> ROUTE GROUP di NextJS
    login
      page.tsx
    register
      page.tsx
  components
    Auth
      LoginForm.tsx
      RegisterForm.tsx
  dashboard
    page.tsx
  users
    page.tsx
    [id]
      edit
        page.tsx
    create
      page.tsx

=====

/app
  /login
    page.tsx
/components
  /ui
    input.tsx
    button.tsx
    card.tsx
    form-wrapper.tsx

// components/ui/input.tsx
export function Input({ label, ...props }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-white/80">{label}</label>
      <input
        {...props}
        className="w-full bg-white/10 border border-white/20 
                 rounded-xl px-4 py-3 text-white
                 placeholder-white/50
                 focus:ring-4 focus:ring-pink-500/40 
                 focus:border-pink-400 outline-none transition"
      />
    </div>
  );
}

contoh
<Input 
  label="Email" 
  type="text" 
  placeholder="you@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

atau

===
Cocok kalau mau style terpusat, mirip SCSS.
/styles/components.css

.form-card {
  @apply w-full max-w-sm p-8 rounded-2xl backdrop-blur-xl 
         bg-white/5 border border-white/10 shadow-2xl;
}

.input-base {
  @apply w-full bg-white/10 border border-white/20 rounded-xl 
         px-4 py-3 text-white placeholder-white/50
         focus:ring-4 focus:ring-purple-500/40 focus:border-purple-400 
         outline-none transition;
}

.btn-primary {
  @apply w-full py-3 rounded-xl text-white font-semibold
         bg-gradient-to-r from-purple-600 to-pink-500
         hover:from-purple-700 hover:to-pink-600 transition-all
         shadow-lg;
}

=======
<div className="form-card">
  <input className="input-base" ...... />
  <button className="btn-primary" .....>Login</button>
</div>

=====

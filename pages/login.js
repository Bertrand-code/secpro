import React from 'react';
import { Mail, Lock } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Login() {
  return (
    <div className="page-shell auth-shell">
      <div className="section-container flex min-h-[70vh] items-center justify-center">
        <div className="auth-card w-full max-w-xl p-8 md:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-slate-950 shadow-lg">
              <Logo className="h-10 w-10 text-red-500" />
            </div>
            <h1 className="text-3xl font-semibold text-slate-900">Welcome to SecPro</h1>
            <p className="mt-2 text-slate-500">Sign in to continue</p>
          </div>

          <div className="mt-8 space-y-4">
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:text-slate-900">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                alt="Google logo"
                className="h-5 w-5"
                loading="lazy"
              />
              Continue with Google
            </button>
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:text-slate-900">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
                alt="Microsoft logo"
                className="h-5 w-5"
                loading="lazy"
              />
              Continue with Microsoft
            </button>
          </div>

          <div className="my-6 auth-divider">
            <span></span>
            OR
            <span></span>
          </div>

          <form className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Email</label>
              <div className="auth-input mt-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <input type="email" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Password</label>
              <div className="auth-input mt-2">
                <Lock className="h-4 w-4 text-slate-400" />
                <input type="password" placeholder="••••••••" />
              </div>
            </div>
            <button className="w-full rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800">
              Sign in
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
            <button className="hover:text-slate-700">Forgot password?</button>
            <button className="hover:text-slate-700">Need an account? Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
}

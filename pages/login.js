import React from 'react';
import { Mail, Lock } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Login() {
  return (
    <div className="page-shell">
      <div className="section-container flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-xl rounded-3xl border border-slate-200/80 bg-white/95 p-8 shadow-2xl shadow-slate-950/20">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-slate-950">
              <Logo className="h-10 w-10 text-red-500" />
            </div>
            <h1 className="text-3xl font-semibold text-slate-900">Welcome to SecPro</h1>
            <p className="mt-2 text-slate-500">Sign in to continue</p>
          </div>

          <div className="mt-8 space-y-4">
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:text-slate-900">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-600">
                G
              </span>
              Continue with Google
            </button>
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:text-slate-900">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-600">
                M
              </span>
              Continue with Microsoft
            </button>
          </div>

          <div className="my-6 flex items-center gap-4 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200"></span>
            OR
            <span className="h-px flex-1 bg-slate-200"></span>
          </div>

          <form className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Email</label>
              <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <Mail className="h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Password</label>
              <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <Lock className="h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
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

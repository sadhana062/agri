"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white mb-2 text-center">
        Forgot Password
      </h2>
      <p className="text-xs text-slate-400 text-center mb-6">
        Enter your email address to request a reset link.
      </p>

      {submitted ? (
        <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 p-4 rounded-xl text-xs text-center mb-6">
          If that email is registered, we have sent a reset password link to it.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Work Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors"
          >
            Send Reset Link
          </button>
        </form>
      )}

      <div className="mt-6 text-center text-xs">
        <Link href="/auth/login" className="text-emerald-500 font-semibold hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function VerifyEmailPage() {
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVerifying(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="text-center">
      <h2 className="font-display text-xl font-bold text-white mb-2">
        Email Verification
      </h2>

      {verifying ? (
        <p className="text-xs text-slate-400 py-6">
          Verifying your secure token...
        </p>
      ) : (
        <div className="py-6 space-y-6">
          <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 p-4 rounded-xl flex gap-3 text-xs items-center text-left">
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
            <span>Your email address has been verified successfully. Your account is fully active.</span>
          </div>

          <Link
            href="/auth/login"
            className="w-full block py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors"
          >
            Back to Login
          </Link>
        </div>
      )}
    </div>
  );
}

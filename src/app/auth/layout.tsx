import React from "react";
import Link from "next/link";
import { Leaf } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-emerald-950/40 to-transparent"></div>
      
      <div className="relative z-10 w-full max-w-md">
        {/* Header Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="bg-gradient-to-tr from-emerald-600 to-teal-500 p-2.5 rounded-xl shadow-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              AgriBridge <span className="text-emerald-500">Global</span>
            </span>
          </Link>
        </div>

        {/* Card Body */}
        <div className="bg-slate-950/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl shadow-black/40">
          {children}
        </div>
      </div>
    </div>
  );
}

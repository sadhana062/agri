"use client";

import React, { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "@/validators";
import { Lock, Mail, Loader2, AlertCircle, Sparkles } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorQuery = searchParams.get("error");

  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const getErrorMessage = (code: string) => {
    switch (code) {
      case "CredentialsSignin":
        return "Invalid email or password.";
      case "UnauthorizedFarmer":
        return "Access denied. Farmer dashboard is restricted to growers.";
      case "UnauthorizedCompany":
        return "Access denied. Company dashboard is restricted to buying firms.";
      case "UnauthorizedAdmin":
        return "Access denied. Admin portal is restricted to system administrators.";
      case "SignInRequired":
        return "Please sign in to access details or procure crop batches.";
      default:
        return "An error occurred during authentication. Please try again.";
    }
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    setFormError(null);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (res?.error) {
        setFormError("Invalid email or password credentials.");
      } else {
        // Fetch user session/redirect correctly
        router.refresh();
        router.push("/");
      }
    } catch (err: any) {
      setFormError("Server error during login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const prefillAccount = (email: string) => {
    setValue("email", email);
    setValue("password", "password123");
  };

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white mb-2 text-center">
        Welcome Back
      </h2>
      <p className="text-xs text-slate-400 text-center mb-6">
        Sign in to manage listings, orders, and payments.
      </p>

      {/* Query Error Alerts */}
      {(errorQuery || formError) && (
        <div className="bg-red-950/40 text-red-400 border border-red-900/40 p-4 rounded-xl flex gap-3 text-xs mb-6">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span>{formError || getErrorMessage(errorQuery!)}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Work Email
          </label>
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
            <Mail className="text-slate-500 h-4 w-4 flex-shrink-0" />
            <input
              type="email"
              placeholder="name@company.com"
              {...register("email")}
              className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
            />
          </div>
          {errors.email && (
            <p className="text-[10px] text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Password
          </label>
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
            <Lock className="text-slate-500 h-4 w-4 flex-shrink-0" />
            <input
              type="password"
              placeholder="••••••••"
              {...register("password")}
              className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
            />
          </div>
          {errors.password && (
            <p className="text-[10px] text-red-500 mt-1">{errors.password.message}</p>
          )}
        </div>

        <div className="flex justify-between items-center text-[10px] text-slate-500">
          <Link href="/auth/forgot-password" className="hover:text-emerald-500 transition-colors">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
              Verifying Credentials...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {/* Developer Demo Accounts pre-fill (highly premium detail) */}
      <div className="mt-8 border-t border-slate-800 pt-6">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-4 flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" /> Demo Accounts Pre-fill
        </span>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => prefillAccount("farmer@agribridge.com")}
            className="px-2 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 transition-colors"
          >
            Farmer
          </button>
          <button
            onClick={() => prefillAccount("buyer@agribridge.com")}
            className="px-2 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 transition-colors"
          >
            Buyer
          </button>
          <button
            onClick={() => prefillAccount("admin@agribridge.com")}
            className="px-2 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 transition-colors"
          >
            Admin
          </button>
        </div>
      </div>

      <div className="mt-6 text-center text-xs">
        <span className="text-slate-500">Don't have an account? </span>
        <Link href="/auth/register" className="text-emerald-500 font-semibold hover:underline">
          Sign Up
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-6 w-6 animate-spin text-emerald-500" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}

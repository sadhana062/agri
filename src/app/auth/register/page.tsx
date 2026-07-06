"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema } from "@/validators";
import { registerUser } from "@/actions/auth";
import { User, Mail, Lock, Building, MapPin, Scale, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"FARMER" | "COMPANY_BUYER">("COMPANY_BUYER");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "COMPANY_BUYER" as const,
      farmName: "",
      farmLocation: "",
      farmSize: undefined,
      companyName: "",
      registrationNumber: "",
      gstNumber: "",
      importExportLicense: "",
    },
  });

  const handleRoleToggle = (selectedRole: "FARMER" | "COMPANY_BUYER") => {
    setRole(selectedRole);
    setValue("role", selectedRole);
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    setStatus(null);

    // Sanitize values
    const payload = {
      ...data,
      farmSize: data.farmSize ? Number(data.farmSize) : undefined,
    };

    try {
      const res = await registerUser(payload);

      if (res.success) {
        setStatus({
          type: "success",
          text: "Registration successful! Redirecting to login...",
        });
        setTimeout(() => {
          router.push("/auth/login");
        }, 2000);
      } else {
        setStatus({ type: "error", text: res.error || "Registration failed" });
      }
    } catch (err: any) {
      setStatus({ type: "error", text: err.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white mb-2 text-center">
        Create Enterprise Account
      </h2>
      <p className="text-xs text-slate-400 text-center mb-6">
        Register as a verified producer or multinational buyer.
      </p>

      {/* Status Alerts */}
      {status && (
        <div
          className={`p-4 rounded-xl flex gap-3 text-xs mb-6 ${
            status.type === "success"
              ? "bg-emerald-950/40 text-emerald-400 border border-emerald-900/40"
              : "bg-red-950/40 text-red-400 border border-red-900/40"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      {/* Role Selection Tabs */}
      <div className="grid grid-cols-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 mb-6 text-xs">
        <button
          type="button"
          onClick={() => handleRoleToggle("COMPANY_BUYER")}
          className={`py-2 px-3 rounded-lg font-semibold text-center transition-all ${
            role === "COMPANY_BUYER"
              ? "bg-emerald-600 text-white shadow"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Company Buyer
        </button>
        <button
          type="button"
          onClick={() => handleRoleToggle("FARMER")}
          className={`py-2 px-3 rounded-lg font-semibold text-center transition-all ${
            role === "FARMER"
              ? "bg-emerald-600 text-white shadow"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Farmer / Producer
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Core fields */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Contact Name
          </label>
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
            <User className="text-slate-500 h-4 w-4" />
            <input
              type="text"
              placeholder="e.g. John Doe"
              {...register("name")}
              className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
            />
          </div>
          {errors.name && (
            <p className="text-[10px] text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Work Email
          </label>
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
            <Mail className="text-slate-500 h-4 w-4" />
            <input
              type="email"
              placeholder="name@organization.com"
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
            <Lock className="text-slate-500 h-4 w-4" />
            <input
              type="password"
              placeholder="Min. 6 characters"
              {...register("password")}
              className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
            />
          </div>
          {errors.password && (
            <p className="text-[10px] text-red-500 mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Farmer specific fields */}
        {role === "FARMER" && (
          <div className="space-y-4 border-t border-slate-800 pt-4">
            <h4 className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block">
              Farm Properties
            </h4>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Farm Name
              </label>
              <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
                <Building className="text-slate-500 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Harvest Gold Estates"
                  {...register("farmName")}
                  className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Location
              </label>
              <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
                <MapPin className="text-slate-500 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Fresno, California"
                  {...register("farmLocation")}
                  className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Acreage Size (Acres)
              </label>
              <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
                <Scale className="text-slate-500 h-4 w-4" />
                <input
                  type="number"
                  placeholder="e.g. 120"
                  {...register("farmSize")}
                  className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Company specific fields */}
        {role === "COMPANY_BUYER" && (
          <div className="space-y-4 border-t border-slate-800 pt-4">
            <h4 className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block">
              Corporate Properties
            </h4>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Company Name
              </label>
              <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
                <Building className="text-slate-500 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Apex Agro Logistics"
                  {...register("companyName")}
                  className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-600 text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
              Creating Account...
            </>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-xs">
        <span className="text-slate-500">Already have an account? </span>
        <Link href="/auth/login" className="text-emerald-500 font-semibold hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}

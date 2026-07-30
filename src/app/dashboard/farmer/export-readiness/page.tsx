"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  AlertCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  Sparkles,
  DollarSign,
  Leaf,
  Globe,
  Scale,
  Truck,
  FileCheck,
  CloudSun,
  ShieldCheck,
  Building,
  Activity,
  ArrowRight,
  RefreshCw,
  Coins,
  TrendingUp,
  ShieldAlert,
  Box,
  Star,
  BarChart3,
} from "lucide-react";

// List of agent configuration metadata to help build the UI
const AGENT_META: Record<
  string,
  { name: string; description: string; icon: React.ReactNode; color: string }
> = {
  "farm-verification": {
    name: "Farm Verification",
    description: "Verifies farm details and certification validity.",
    icon: <Building className="h-5 w-5" />,
    color: "emerald",
  },
  "crop-quality": {
    name: "Crop Quality Inspection",
    description: "Inspects crop condition and assigns quality grade.",
    icon: <Activity className="h-5 w-5" />,
    color: "blue",
  },
  "weather-risk": {
    name: "Weather Risk Prediction",
    description: "Assesses meteorological impact on harvest and logistics.",
    icon: <CloudSun className="h-5 w-5" />,
    color: "amber",
  },
  yield_forecasting: {
    name: "Predictive Yield Forecasting",
    description: "Forecasts crop yield before harvest based on soil & weather.",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "lime",
  },
  sustainability: {
    name: "Sustainability Tracker",
    description: "Evaluates carbon footprint and ecological practices.",
    icon: <Leaf className="h-5 w-5" />,
    color: "teal",
  },
  "market-intelligence": {
    name: "Market Intelligence",
    description: "Ranks export destination demand and pricing.",
    icon: <Globe className="h-5 w-5" />,
    color: "indigo",
  },
  "buyer-matching": {
    name: "Buyer Matching",
    description: "Matches crops with high-compatibility verified buyers.",
    icon: <ShieldCheck className="h-5 w-5" />,
    color: "purple",
  },
  "smart-negotiation": {
    name: "Smart Negotiation",
    description: "Determines optimal deal margins and drafting counter-offers.",
    icon: <Scale className="h-5 w-5" />,
    color: "violet",
  },
  "logistics-shipping": {
    name: "Logistics & Shipping",
    description: "Estimates shipping paths, transit time, and freight costs.",
    icon: <Truck className="h-5 w-5" />,
    color: "cyan",
  },
  insurance_recommendation: {
    name: "Insurance Recommendation",
    description: "Suggests crop and shipment cargo policies based on risk.",
    icon: <ShieldAlert className="h-5 w-5" />,
    color: "orange",
  },
  "compliance-documentation": {
    name: "Compliance & Documentation",
    description: "Audits customs compliance and paperwork checklists.",
    icon: <FileCheck className="h-5 w-5" />,
    color: "rose",
  },
  packaging_labeling: {
    name: "Packaging & Labeling",
    description: "Ensures products meet destination packaging/label laws.",
    icon: <Box className="h-5 w-5" />,
    color: "fuchsia",
  },
  "financial-assistance": {
    name: "Financial Assistance",
    description: "Checks eligible state subsidies and credit lines.",
    icon: <Coins className="h-5 w-5" />,
    color: "sky",
  },
  feedback_rating: {
    name: "Feedback & Buyer Rating",
    description: "Tracks transaction outcome feedback and complaint patterns.",
    icon: <Star className="h-5 w-5" />,
    color: "yellow",
  },
  farmer_analytics: {
    name: "Farmer Analytics Dashboard",
    description: "Aggregates export history, earnings, and performance metrics.",
    icon: <BarChart3 className="h-5 w-5" />,
    color: "pink",
  },
};

interface AgentResultItem {
  agentId: string;
  status: "SUCCESS" | "PARTIAL" | "FAILED";
  summary: string;
  confidence: number;
  score?: number;
  data: any;
  errors: string[];
  warnings: string[];
  metadata?: {
    prompt?: string;
    context?: any;
    [key: string]: any;
  };
}

interface WorkflowResponse {
  overallConfidence: number;
  results: AgentResultItem[];
  failedAgents: string[];
  sharedData?: any;
}

export default function ExportReadinessPage() {
  // 1. Initial State for Form Inputs
  const [form, setForm] = useState({
    farmName: "Green Valley Cooperatives",
    farmLocation: "Nairobi County",
    lat: 1.2921,
    lon: 36.8219,
    farmSize: 15,
    certifications: ["Organic", "GlobalGAP"],
    cropType: "Cardamom",
    cropCondition: "Healthy",
    quantity: 1500,
    productionCost: 45000,
    destinationCountries: ["UAE", "UK", "USA"],
    destinationCountry: "UAE",
    commercialInvoice: true,
    packingList: true,
    certificateOfOrigin: true,
    phytosanitaryCertificate: false,
    exportLicense: true,
    waterUsageLiters: 35000,
    fertilizerUseKg: 85,
    energyUseKwh: 1200,
    creditScore: 710,
    targetPriceUsd: 32,
    marketReferencePriceUsd: 35,
    buyerBudgetUsd: 34,
    negotiationStyle: "flexible" as "flexible" | "firm",
    urgency: "standard" as "standard" | "expedited",
    cargoType: "refrigerated",
  });

  // UI Active tabs / states
  const [activeTab, setActiveTab] = useState<"general" | "sustainability" | "financials" | "docs">("general");
  const [loading, setLoading] = useState(false);
  const [animationStep, setAnimationStep] = useState<number>(-1); // Index of currently executing agent in animation
  const [pipelineData, setPipelineData] = useState<WorkflowResponse | null>(null);
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);
  const [inspectMode, setInspectMode] = useState<Record<string, "summary" | "prompt" | "json">>({});

  // 2. Map form data into coordinator workflow input structure
  const buildInputPayload = () => {
    return {
      farmName: form.farmName,
      farmSize: Number(form.farmSize),
      certifications: form.certifications,
      cropType: form.cropType,
      cropCondition: form.cropCondition,
      quantity: Number(form.quantity),
      productionCost: Number(form.productionCost),
      destinationCountries: form.destinationCountries,
      destinationCountry: form.destinationCountry,
      crop: form.cropType,
      budgetRange: { min: form.productionCost * 1.1, max: form.productionCost * 1.6 },
      farmerLocation: form.farmLocation,
      originFarmLocation: form.farmLocation,
      cargo: { type: form.cargoType, weightKg: form.quantity * 1000 },
      urgency: form.urgency,
      farmData: {
        waterUsageLiters: Number(form.waterUsageLiters),
        fertilizerUseKg: Number(form.fertilizerUseKg),
        energyUseKwh: Number(form.energyUseKwh),
      },
      farmerProfile: {
        location: form.farmLocation,
        farmSizeHa: Number(form.farmSize) * 0.404, // Convert acres to hectares
        creditScore: Number(form.creditScore),
      },
      projectedExportRevenue: form.quantity * form.targetPriceUsd,
      targetPriceUsd: Number(form.targetPriceUsd),
      marketReferencePriceUsd: Number(form.marketReferencePriceUsd),
      buyerBudgetUsd: Number(form.buyerBudgetUsd),
      negotiationStyle: form.negotiationStyle,
      orderDetails: {
        orderId: "ORD-AGRI-1002",
        shipmentValue: form.quantity * form.targetPriceUsd,
        commodity: form.cropType,
        quantity: form.quantity,
      },
      hsCode: "09083100", // Cardamom HS Code
      documents: {
        commercialInvoice: form.commercialInvoice,
        packingList: form.packingList,
        certificateOfOrigin: form.certificateOfOrigin,
        phytosanitaryCertificate: form.phytosanitaryCertificate,
        exportLicense: form.exportLicense,
      },
      farmLocation: { lat: Number(form.lat), lon: Number(form.lon), region: form.farmLocation },
    };
  };

  // 3. Trigger workflow run and animate progression
  const runAgentPipeline = async () => {
    setLoading(true);
    setPipelineData(null);
    setExpandedAgent(null);
    setAnimationStep(0);

    const payload = buildInputPayload();

    try {
      const response = await fetch("/api/ai/coordinator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workflowId: "export-readiness",
          input: payload,
        }),
      });

      if (!response.ok) {
        throw new Error("Pipeline trigger failed");
      }

      const data: WorkflowResponse = await response.json();

      // Sequential animation simulation (gives standard 500ms delay per agent check)
      const agentCount = 15;
      for (let i = 0; i < agentCount; i++) {
        setAnimationStep(i);
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setPipelineData(data);
      setAnimationStep(15); // Finished
    } catch (err) {
      console.error(err);
      setAnimationStep(-1);
    } finally {
      setLoading(false);
    }
  };

  // Helper toggle for certifications array
  const toggleCertification = (cert: string) => {
    setForm((prev) => {
      const current = prev.certifications;
      const next = current.includes(cert)
        ? current.filter((c) => c !== cert)
        : [...current, cert];
      return { ...prev, certifications: next };
    });
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-800 dark:text-slate-100">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-950 to-slate-950 p-8 text-white shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.1),transparent)] pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
            <Sparkles className="h-3.5 w-3.5" />
            AgriBridge Orchestrator v2.0
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            AgriBridge Global Agentic Pipeline
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            Submit farm data profiles to run our 15-agent coordination workflow. This processes farm quality inspection, weather risk, carbon offset estimation, market pricing, and customs audit.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Side: Profile Setup Form (5 Columns) */}
        <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col self-start">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Building className="h-5 w-5 text-emerald-600" />
            Farm Export Profile Setup
          </h2>

          {/* Form Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 mb-6 overflow-x-auto whitespace-nowrap scrollbar-none gap-2">
            {[
              { id: "general", label: "Farm & Crop" },
              { id: "sustainability", label: "Sustainability" },
              { id: "financials", label: "Financials" },
              { id: "docs", label: "Docs & Shipping" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`pb-2.5 px-1.5 text-xs font-bold transition-all relative border-b-2 ${
                  activeTab === t.id
                    ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                    : "border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          <div className="space-y-4 flex-grow">
            {activeTab === "general" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Farm Name</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:text-white"
                      value={form.farmName}
                      onChange={(e) => setForm({ ...form, farmName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Location Name</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.farmLocation}
                      onChange={(e) => setForm({ ...form, farmLocation: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Farm Size (Acres)</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.farmSize}
                      onChange={(e) => setForm({ ...form, farmSize: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Crop Commodity</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.cropType}
                      onChange={(e) => setForm({ ...form, cropType: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Quantity (Tons)</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">Crop Condition (Inspection Target)</label>
                    <select
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:text-white"
                      value={form.cropCondition}
                      onChange={(e) => setForm({ ...form, cropCondition: e.target.value })}
                    >
                      <option value="Healthy">Healthy & Premium (Full Green, Firm Leaf/Fruit)</option>
                      <option value="Minor leaf spots and slight yellowing">Minor yellowing & leaf spots</option>
                      <option value="Fungal leaf damage and pests detected">Fungal damage & insects present</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Farm Certifications</label>
                  <div className="flex flex-wrap gap-2">
                    {["Organic", "GlobalGAP", "Fairtrade", "HACCP"].map((cert) => {
                      const selected = form.certifications.includes(cert);
                      return (
                        <button
                          type="button"
                          key={cert}
                          onClick={() => toggleCertification(cert)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                            selected
                              ? "bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-400"
                              : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-800"
                          }`}
                        >
                          {cert}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "sustainability" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Water Usage (Liters per Cycle)</label>
                  <input
                    type="number"
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                    value={form.waterUsageLiters}
                    onChange={(e) => setForm({ ...form, waterUsageLiters: Number(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Lower water footprint yields higher scores.</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Chemical Fertilizer Input (kg/Ha)</label>
                  <input
                    type="number"
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                    value={form.fertilizerUseKg}
                    onChange={(e) => setForm({ ...form, fertilizerUseKg: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Energy Usage (kWh/Month)</label>
                  <input
                    type="number"
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                    value={form.energyUseKwh}
                    onChange={(e) => setForm({ ...form, energyUseKwh: Number(e.target.value) })}
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "financials" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Target Price ($/kg)</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.targetPriceUsd}
                      onChange={(e) => setForm({ ...form, targetPriceUsd: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Reference Market Price ($/kg)</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.marketReferencePriceUsd}
                      onChange={(e) => setForm({ ...form, marketReferencePriceUsd: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Buyer Budget Cap ($/kg)</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.buyerBudgetUsd}
                      onChange={(e) => setForm({ ...form, buyerBudgetUsd: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Negotiation Profile</label>
                    <select
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:text-white"
                      value={form.negotiationStyle}
                      onChange={(e) => setForm({ ...form, negotiationStyle: e.target.value as any })}
                    >
                      <option value="flexible">Flexible Strategy</option>
                      <option value="firm">Firm / Direct Strategy</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Estimated Total Production Cost ($)</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.productionCost}
                      onChange={(e) => setForm({ ...form, productionCost: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Farmer Credit Score</label>
                    <input
                      type="number"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.creditScore}
                      onChange={(e) => setForm({ ...form, creditScore: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "docs" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Destination Country</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500"
                      value={form.destinationCountry}
                      onChange={(e) => setForm({ ...form, destinationCountry: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Shipping Speed</label>
                    <select
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:text-white"
                      value={form.urgency}
                      onChange={(e) => setForm({ ...form, urgency: e.target.value as any })}
                    >
                      <option value="standard">Standard Sea Route</option>
                      <option value="expedited">Expedited Air Route</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Uploaded Export Paperwork</label>
                  <div className="space-y-2.5">
                    {[
                      { key: "commercialInvoice", label: "Commercial Invoice" },
                      { key: "packingList", label: "Packing List" },
                      { key: "certificateOfOrigin", label: "Certificate of Origin" },
                      { key: "phytosanitaryCertificate", label: "Phytosanitary Certificate" },
                      { key: "exportLicense", label: "Export License" },
                    ].map((doc) => (
                      <label key={doc.key} className="flex items-center gap-3 cursor-pointer text-sm">
                        <input
                          type="checkbox"
                          className="rounded border-slate-300 dark:border-slate-800 text-emerald-600 focus:ring-emerald-500 h-4.5 w-4.5"
                          checked={(form as any)[doc.key]}
                          onChange={(e) => setForm({ ...form, [doc.key]: e.target.checked })}
                        />
                        <span className="font-semibold text-slate-600 dark:text-slate-400">{doc.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Trigger Button */}
          <button
            onClick={runAgentPipeline}
            disabled={loading}
            className="mt-8 w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800/50 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Orchestrating 15 Sub-Agents…
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Analyze Export Readiness
              </>
            )}
          </button>
        </div>

        {/* Right Side: Agent pipeline timeline & detail tabs (7 Columns) */}
        <div className="xl:col-span-7 space-y-6">
          {/* Status Overview Card */}
          {pipelineData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs font-semibold text-slate-400">
                    Pipeline Audit Summary
                  </h2>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-4xl font-black text-slate-900 dark:text-white">
                      {Math.round(pipelineData.overallConfidence * 100)}%
                    </span>
                    <span className="text-sm font-semibold text-slate-500">Readiness Score</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-bold uppercase">Pipeline State</p>
                    <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                      {pipelineData.failedAgents.length === 0
                        ? "READY FOR EXPORT"
                        : `${pipelineData.failedAgents.length} ISSUES REMAINING`}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${
                    pipelineData.failedAgents.length === 0 ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40" : "bg-rose-50 text-rose-600 dark:bg-rose-950/40"
                  }`}>
                    {pipelineData.failedAgents.length === 0 ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <AlertCircle className="h-6 w-6" />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Running Progression Timeline */}
          {loading && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                  <span>AGENT PIPELINE EXECUTION IN PROGRESS</span>
                  <span>{animationStep + 1} / 15 Completed</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-850 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full transition-all duration-350"
                    style={{ width: `${(animationStep / 15) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Loader2 className="h-3 w-3 animate-spin text-emerald-600" />
                  Currently executing: <span className="font-extrabold text-slate-700 dark:text-slate-300">
                    {Object.values(AGENT_META)[animationStep]?.name ?? "Coordinator"}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* 15 Agent Response Grid */}
          <div className="space-y-4">
            {/* If no pipeline has run yet */}
            {!loading && !pipelineData && (
              <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl p-12 text-center text-slate-500 dark:text-slate-400">
                <Globe className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">No Active Pipeline Analysis</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Configure your crop specifications, farm certifications, and financials in the left form, then trigger the assessment.
                </p>
              </div>
            )}

            {/* List of Agents */}
            {(pipelineData || loading) &&
              Object.entries(AGENT_META).map(([id, meta], index) => {
                const isCompleted = pipelineData && index <= animationStep;
                const isRunning = loading && index === animationStep;
                const result = pipelineData?.results.find((r) => r.agentId === id);

                return (
                  <motion.div
                    key={id}
                    layout
                    className={`bg-white dark:bg-slate-900 border rounded-2xl shadow-sm transition-all overflow-hidden ${
                      isRunning
                        ? "border-emerald-500 shadow-md ring-1 ring-emerald-500/20"
                        : result?.status === "FAILED"
                        ? "border-rose-200 dark:border-rose-950"
                        : result?.status === "PARTIAL"
                        ? "border-amber-200 dark:border-amber-950"
                        : "border-slate-200/60 dark:border-slate-800"
                    }`}
                  >
                    {/* Header trigger bar */}
                    <div
                      onClick={() => result && setExpandedAgent(expandedAgent === id ? null : id)}
                      className={`p-4 flex items-center justify-between gap-4 ${
                        result ? "cursor-pointer select-none hover:bg-slate-50/50 dark:hover:bg-slate-950/20" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 ${
                          isRunning ? "text-emerald-500 dark:text-emerald-400 border-emerald-200 dark:border-emerald-950" : ""
                        }`}>
                          {meta.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                              {meta.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              #{index + 1}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400 block mt-0.5">
                            {meta.description}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Status indicators */}
                        {isRunning && (
                          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-bold">
                            <Loader2 className="h-3 w-3 animate-spin" />
                            RUNNING
                          </span>
                        )}

                        {result && (
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider ${
                            result.status === "SUCCESS"
                              ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
                              : result.status === "PARTIAL"
                              ? "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400"
                              : "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400"
                          }`}>
                            {result.status === "SUCCESS" && <CheckCircle className="h-3 w-3" />}
                            {result.status === "PARTIAL" && <AlertCircle className="h-3 w-3" />}
                            {result.status === "FAILED" && <XCircle className="h-3 w-3" />}
                            {result.status}
                          </span>
                        )}

                        {!result && !isRunning && (
                          <span className="inline-flex items-center bg-slate-50 text-slate-400 dark:bg-slate-950 dark:text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
                            QUEUED
                          </span>
                        )}

                        {result && (
                          <div>
                            {expandedAgent === id ? (
                              <ChevronUp className="h-4 w-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-slate-400" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Collapsible Detail Tab Area */}
                    <AnimatePresence>
                      {expandedAgent === id && result && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/10"
                        >
                          <div className="p-4 space-y-4">
                            {/* Inner detail view selector */}
                            <div className="flex border-b border-slate-100 dark:border-slate-800 gap-4 text-xs font-bold mb-3">
                              <button
                                onClick={() => setInspectMode({ ...inspectMode, [id]: "summary" })}
                                className={`pb-2 ${
                                  (inspectMode[id] ?? "summary") === "summary"
                                    ? "text-emerald-500 border-b-2 border-emerald-500"
                                    : "text-slate-400"
                                }`}
                              >
                                Summary
                              </button>
                              <button
                                onClick={() => setInspectMode({ ...inspectMode, [id]: "prompt" })}
                                className={`pb-2 ${
                                  inspectMode[id] === "prompt"
                                    ? "text-emerald-500 border-b-2 border-emerald-500"
                                    : "text-slate-400"
                                }`}
                              >
                                Agent Prompt
                              </button>
                              <button
                                onClick={() => setInspectMode({ ...inspectMode, [id]: "json" })}
                                className={`pb-2 ${
                                  inspectMode[id] === "json"
                                    ? "text-emerald-500 border-b-2 border-emerald-500"
                                    : "text-slate-400"
                                }`}
                              >
                                Output JSON
                              </button>
                            </div>

                            {/* Summary View */}
                            {(inspectMode[id] ?? "summary") === "summary" && (
                              <div className="space-y-3">
                                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-3.5 rounded-xl">
                                  {result.summary}
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-3.5 rounded-xl">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Agent Score</span>
                                    <span className="text-lg font-black text-slate-800 dark:text-slate-100 mt-1 block">
                                      {result.score !== undefined ? `${result.score}/100` : "N/A"}
                                    </span>
                                  </div>
                                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-3.5 rounded-xl">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Confidence Rating</span>
                                    <span className="text-lg font-black text-slate-800 dark:text-slate-100 mt-1 block">
                                      {Math.round(result.confidence * 100)}%
                                    </span>
                                  </div>
                                </div>

                                {result.warnings.length > 0 && (
                                  <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/40 p-3 rounded-xl">
                                    <span className="text-[10px] font-bold text-amber-500 dark:text-amber-400 uppercase tracking-wider block">System Warnings</span>
                                    <ul className="text-xs text-amber-700 dark:text-amber-400 mt-1 space-y-1 list-disc pl-4 font-semibold">
                                      {result.warnings.map((w, idx) => (
                                        <li key={idx}>{w}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {result.errors.length > 0 && (
                                  <div className="bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/40 p-3 rounded-xl">
                                    <span className="text-[10px] font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider block">System Errors</span>
                                    <ul className="text-xs text-rose-700 dark:text-rose-400 mt-1 space-y-1 list-disc pl-4 font-semibold">
                                      {result.errors.map((e, idx) => (
                                        <li key={idx}>{e}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Prompt View */}
                            {inspectMode[id] === "prompt" && (
                              <div className="bg-slate-900 border border-slate-950 rounded-xl p-3.5 max-h-60 overflow-y-auto">
                                <pre className="text-[10px] sm:text-xs font-mono text-emerald-400 whitespace-pre-wrap leading-relaxed select-all">
                                  {result.metadata?.prompt || "No prompt details tracked for this agent."}
                                </pre>
                              </div>
                            )}

                            {/* Raw JSON view */}
                            {inspectMode[id] === "json" && (
                              <div className="bg-slate-900 border border-slate-950 rounded-xl p-3.5 max-h-60 overflow-y-auto">
                                <pre className="text-[10px] sm:text-xs font-mono text-cyan-400 whitespace-pre-wrap leading-relaxed select-all">
                                  {JSON.stringify(result.data, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}

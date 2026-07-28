"use client";

import { useEffect, useState } from "react";

interface WorkflowResponse {
  overallConfidence: number;
  results: Array<{ agentId: string; status: string; summary: string; confidence: number; score?: number }>;
  failedAgents: string[];
}

export function ExportReadinessWidget() {
  const [data, setData] = useState<WorkflowResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const response = await fetch("/api/ai/coordinator", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            workflowId: "export-readiness",
            input: {
              orderDetails: { orderId: "ORD-1001", shipmentValue: 180000, commodity: "Wheat", quantity: 120 },
              destinationCountry: "UAE",
              cropType: "Wheat",
              hsCode: "1001",
              documents: {
                commercialInvoice: true,
                packingList: true,
                certificateOfOrigin: true,
                phytosanitaryCertificate: false,
                exportLicense: true,
              },
              farmLocation: { lat: 1.2921, lon: 36.8219, region: "Nairobi" },
              crop: "Wheat",
              quantity: 120,
              productionCost: 120000,
              destinationCountries: ["UAE", "UK"],
              certifications: ["Organic", "GlobalGAP"],
              farmerLocation: "Nairobi",
              budgetRange: { min: 5000, max: 20000 },
              originFarmLocation: "Nairobi",
              cargo: { type: "grain", weightKg: 120000 },
              urgency: "standard",
              farmData: { waterUsageLiters: 40000, fertilizerUseKg: 120, energyUseKwh: 2500 },
              farmerProfile: { location: "Nairobi", farmSizeHa: 12, creditScore: 720 },
              projectedExportRevenue: 180000,
              targetPriceUsd: 220,
              marketReferencePriceUsd: 240,
              buyerBudgetUsd: 230,
              negotiationStyle: "flexible",
            },
          }),
        });

        if (!response.ok) {
          throw new Error("Coordinator returned non-ok status");
        }
        const payload = await response.json();
        setData(payload);
      } catch {
        setData({ overallConfidence: 0, results: [], failedAgents: ["coordinator"] });
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  if (loading) {
    return <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-500">Loading export readiness…</div>;
  }

  if (!data || !data.results) {
    return null;
  }

  const failedAgents = data.failedAgents || [];
  const results = data.results || [];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Export Readiness</p>
          <p className="text-2xl font-black text-slate-900">{Math.round((data.overallConfidence || 0) * 100)}%</p>
        </div>
        <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {failedAgents.length === 0 ? "Healthy" : `${failedAgents.length} issues`}
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {results.map((result) => (
          <li key={result.agentId} className="flex items-start justify-between gap-3 rounded-lg bg-slate-50 p-3">
            <span>{result.summary}</span>
            <span className="text-xs font-semibold text-slate-500">{result.status}</span>
          </li>
        ))}
      </ul>
      {failedAgents.length > 0 && (
        <div className="mt-4 text-sm text-amber-700">Failed agents: {failedAgents.join(", ")}</div>
      )}
    </div>
  );
}

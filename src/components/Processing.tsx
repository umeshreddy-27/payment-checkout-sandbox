"use client";
import { Card } from "@/components/Card";

export function Processing() {
  return (
    <Card title="Processing payment">
      <div className="flex items-center gap-3">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900" />
        <div className="text-sm text-slate-700">Contacting payment gateway…</div>
      </div>
      <div className="mt-3 text-xs text-slate-500">Simulated processor + 3DS flow (frontend-only portfolio demo).</div>
    </Card>
  );
}

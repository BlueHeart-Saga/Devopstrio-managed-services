import React from "react";
import HoloFlipBadge from "@/components/originkit/ui/holo-flip-badge";

export const metadata = {
  title: "Holo Flip Badge Preview | Devopstrio",
  description: "Originkit Holo Flip Badge Component Preview",
};

export default function HoloFlipBadgePreviewPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-black overflow-hidden p-4">
      <div className="w-full max-w-4xl h-[700px] flex items-center justify-center">
        <HoloFlipBadge
          cardName="Devopstrio Audit"
          cardType="Free Assessment"
          cardNumber="001 / 2026"
          cardColor="#0a0a0c"
          holoTint="#f43f5e"
          stats={[
            { label: "Cloud FinOps", value: 95 },
            { label: "Zero-Trust", value: 92 },
            { label: "SLA Response", value: 99 },
          ]}
        />
      </div>
    </main>
  );
}

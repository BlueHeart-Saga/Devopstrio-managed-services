"use client";

import React, { useState } from "react";
import WakeSlider from "@/components/originkit/ui/wake-slider";

export default function WakeSliderPreviewPage() {
  const [val, setVal] = useState(35);

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#0e0e0f] overflow-hidden p-4">
      <WakeSlider
        value={val}
        min={0}
        max={100}
        step={1}
        bars={36}
        wake={60}
        showValue={true}
        activeColor="#f7f7f7"
        inactiveColor="rgba(255,255,255,0.16)"
        textColor="#f7f7f7"
        background="#0e0e0f"
        scale={213}
        onChange={setVal}
      />
    </main>
  );
}

"use client";

import dynamic from "next/dynamic";

const SupportWidget = dynamic(() => import("@/components/layout/SupportWidget"), {
  ssr: false,
});

export default function SupportWidgetWrapper() {
  return <SupportWidget />;
}

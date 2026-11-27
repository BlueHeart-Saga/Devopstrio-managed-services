"use client";

import React from "react";

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`transition-all duration-500 ease-out ${className}`}>
      {children}
    </div>
  );
}

export default Reveal;

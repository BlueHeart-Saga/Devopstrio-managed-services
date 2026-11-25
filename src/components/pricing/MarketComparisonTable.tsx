import React from "react";
import Image from "next/image";
import type { MarketComparisonRow } from "@/data/pricingData";

interface MarketComparisonTableProps {
  rows: MarketComparisonRow[];
}

function DevopstrioMark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src="/logo/logo.webp" alt="" width={24} height={24} className="w-6 h-6 object-contain" />
      <span className="font-medium text-white">Devopstrio</span>
    </span>
  );
}

export function MarketComparisonTable({ rows }: MarketComparisonTableProps) {
  return (
    <>
      {/* Desktop / tablet: table */}
      <div className="hidden md:block rounded-3xl overflow-hidden bg-zinc-900/50 border border-white/[0.08] backdrop-blur-xl">
        <table className="w-full table-fixed text-left">
          <colgroup>
            <col className="w-[31%]" />
            <col className="w-[21%]" />
            <col className="w-[21%]" />
            <col className="w-[27%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-white/[0.08] text-base">
              <th scope="col" className="py-6 px-7 font-normal text-zinc-400">Evaluation criteria</th>
              <th scope="col" className="py-6 px-6 font-normal text-zinc-400">Typical local IT provider</th>
              <th scope="col" className="py-6 px-6 font-normal text-zinc-400">Typical national MSP</th>
              <th scope="col" className="py-6 px-6 font-normal bg-white/[0.03] text-lg">
                <DevopstrioMark />
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.criterion} className="border-b last:border-b-0 border-white/[0.06] align-middle">
                <th scope="row" className="py-7 px-7 font-normal">
                  <span className="block text-lg font-medium text-white">{row.criterion}</span>
                  <span className="block text-[15px] text-zinc-400 mt-1">{row.detail}</span>
                </th>
                <td className="py-7 px-6 text-base lg:text-[17px] text-zinc-400 leading-relaxed">{row.localFirm}</td>
                <td className="py-7 px-6 text-base lg:text-[17px] text-zinc-400 leading-relaxed">{row.nationalMsp}</td>
                <td className="py-7 px-6 bg-white/[0.03]">
                  <span className="block text-base lg:text-lg font-medium text-white">{row.devopstrio}</span>
                  {row.devopstrioNote && (
                    <span className="block text-sm text-zinc-400 mt-1 leading-relaxed">{row.devopstrioNote}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: one card per criterion */}
      <div className="md:hidden space-y-4">
        {rows.map((row) => (
          <div key={row.criterion} className="rounded-2xl bg-zinc-900/50 border border-white/[0.08] p-5 space-y-4">
            <div>
              <p className="text-lg font-medium text-white">{row.criterion}</p>
              <p className="text-[15px] text-zinc-400 mt-0.5">{row.detail}</p>
            </div>
            <dl className="space-y-3 text-base">
              <div className="rounded-xl bg-white/[0.04] p-4">
                <dt className="mb-1">
                  <DevopstrioMark />
                </dt>
                <dd className="text-white font-medium">{row.devopstrio}</dd>
                {row.devopstrioNote && <dd className="text-sm text-zinc-400 mt-0.5">{row.devopstrioNote}</dd>}
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Local IT provider</dt>
                <dd className="text-zinc-300 text-right">{row.localFirm}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">National MSP</dt>
                <dd className="text-zinc-300 text-right">{row.nationalMsp}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

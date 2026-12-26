"use client";

import * as React from "react";
import Link from "next/link";
import { APPAREL_SIZE_GUIDE } from "@/lib/data/product-content";
import {
  GARMENT_SIZE_CHARTS,
  INTERNATIONAL_SIZE_CHART,
  SIZE_CHART_SECTIONS,
  SIZE_FIT_NOTES,
  formatBodyRange,
  formatSizeMeasure,
  type SizeUnit,
} from "@/lib/data/size-chart";
import { cn } from "@/lib/utils";

const MEASURING_TIPS = [
  { label: "Chest or bust", text: "Measure around the fullest part, keeping the tape level under the arms." },
  { label: "Waist", text: "Measure around the natural waistline, just above the belly button." },
  { label: "Hip", text: "Stand with feet together and measure around the fullest part of the hips." },
  { label: "Neck", text: "Measure around the base of the neck, where a collar would sit." },
  { label: "Head", text: "Measure around the head, just above the ears and across the forehead." },
];

export function SizeChartView() {
  const [unit, setUnit] = React.useState<SizeUnit>("in");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <div className="max-w-3xl">
        <p className="font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          Your fit, your style
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
          Not sure which size to choose? Match your measurements to the charts below for kaftans,
          shirts, dresses, trousers, agbada, senator sets, native wear, and caps. Origins by R sizes
          run from S to 3XL.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <nav aria-label="Size chart sections" className="flex flex-wrap gap-2">
          {SIZE_CHART_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-border px-3 py-1.5 text-xs font-bold tracking-wide text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div role="radiogroup" aria-label="Unit" className="flex rounded-full border border-border p-1">
          {(["in", "cm"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={unit === option}
              onClick={() => setUnit(option)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-bold uppercase transition-colors cursor-pointer",
                unit === option
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <section id="body" className="scroll-mt-28 pt-12">
        <h2 className="font-heading text-2xl sm:text-3xl">Body measurements</h2>
        <p className="mt-2 text-sm text-foreground/75">
          Use these if you are measuring yourself. Our pieces include room for ease.
        </p>
        <ChartTable
          columns={[
            { key: "chest", label: "Chest" },
            { key: "waist", label: "Waist" },
            { key: "hip", label: "Hip" },
          ]}
          rows={APPAREL_SIZE_GUIDE.map((row) => ({
            size: row.size,
            cells: [
              formatBodyRange(row.chest, unit),
              formatBodyRange(row.waist, unit),
              formatBodyRange(row.hip, unit),
            ],
          }))}
          unit={unit}
        />
      </section>

      {GARMENT_SIZE_CHARTS.map((chart) => (
        <section key={chart.id} id={chart.id} className="scroll-mt-28 pt-12">
          <h2 className="font-heading text-2xl sm:text-3xl">{chart.title}</h2>
          <p className="mt-2 text-sm text-foreground/75">{chart.note}</p>
          <ChartTable
            columns={chart.columns}
            rows={chart.rows.map((row) => ({
              size: row.size,
              cells: chart.columns.map((column) => formatSizeMeasure(row.values[column.key], unit)),
            }))}
            unit={unit}
          />
        </section>
      ))}

      <section id="international" className="scroll-mt-28 pt-12">
        <h2 className="font-heading text-2xl sm:text-3xl">International size chart</h2>
        <p className="mt-2 text-sm text-foreground/75">
          US, Canadian, and UK waist sizes use the same inch measurement.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-muted text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3">Size</th>
                <th scope="col" className="px-4 py-3">US / Canada waist</th>
                <th scope="col" className="px-4 py-3">UK waist</th>
                <th scope="col" className="px-4 py-3">Waist (cm)</th>
                <th scope="col" className="px-4 py-3">Hip</th>
              </tr>
            </thead>
            <tbody>
              {INTERNATIONAL_SIZE_CHART.map((row) => (
                <tr key={row.size} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-bold">{row.size}</th>
                  <td className="px-4 py-3 tabular-nums">{row.us}</td>
                  <td className="px-4 py-3 tabular-nums">{row.uk}</td>
                  <td className="px-4 py-3 tabular-nums">{row.waistCm}</td>
                  <td className="px-4 py-3 tabular-nums">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pt-12">
        <h2 className="font-heading text-2xl sm:text-3xl">How to measure</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {MEASURING_TIPS.map((tip) => (
            <li key={tip.label} className="rounded-2xl bg-muted/70 px-4 py-4">
              <p className="text-sm font-bold">{tip.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">{tip.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-12">
        <h2 className="font-heading text-2xl sm:text-3xl">Fit notes</h2>
        <ul className="mt-5 space-y-4">
          {SIZE_FIT_NOTES.map((note) => (
            <li key={note.title} className="border-t border-border pt-4">
              <p className="text-sm font-bold">{note.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">{note.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-foreground/80">
          Still unsure?{" "}
          <Link href="/contact" className="font-bold text-foreground underline underline-offset-4 hover:text-secondary">
            Contact us
          </Link>{" "}
          and we will help you choose.
        </p>
      </section>
    </div>
  );
}

function ChartTable({
  columns,
  rows,
  unit,
}: {
  columns: { key: string; label: string }[];
  rows: { size: string; cells: string[] }[];
  unit: SizeUnit;
}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-border">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-muted text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3">Size</th>
            {columns.map((column) => (
              <th key={column.key} scope="col" className="px-4 py-3">
                {column.label} ({unit})
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size} className="border-t border-border">
              <th scope="row" className="px-4 py-3 font-bold">{row.size}</th>
              {row.cells.map((cell, index) => (
                <td key={columns[index].key} className="px-4 py-3 tabular-nums">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

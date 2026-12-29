import type { ReactNode } from "react";

export interface ComparisonColumn {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export interface ComparisonRow {
  id: string;
  cells: Record<string, ReactNode>;
  highlightBadge?: string;
  isHighlighted?: boolean;
}

interface ComparisonTableProps {
  caption?: string;
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  minWidthClass?: string;
}

export function ComparisonTable({
  caption,
  columns,
  rows,
  minWidthClass = "min-w-[760px]",
}: ComparisonTableProps) {
  return (
    <div className="w-full overflow-x-auto border hairline-forest bg-white shadow-sm">
      <table
        className={`w-full ${minWidthClass} border-collapse text-left text-sm`}
      >
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b-2 border-champagne bg-forest text-limestone">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`px-5 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${
                  col.align === "right"
                    ? "text-right"
                    : col.align === "center"
                      ? "text-center"
                      : "text-left"
                } ${col.className ?? ""}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const zebraClass = row.isHighlighted
              ? "bg-champagne/10"
              : rowIndex % 2 === 0
                ? "bg-white"
                : "bg-limestone/70";

            return (
              <tr
                key={row.id}
                className={`border-b border-forest/10 last:border-b-0 transition-colors hover:bg-limestone-dark/55 ${zebraClass}`}
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={col.key}
                    className={`px-5 py-4 align-middle ${
                      col.align === "right"
                        ? "text-right"
                        : col.align === "center"
                          ? "text-center"
                          : "text-left"
                    } ${col.className ?? ""}`}
                  >
                    {colIndex === 0 && row.highlightBadge ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {row.cells[col.key]}
                        <span className="inline-flex items-center border border-champagne/60 bg-champagne/15 px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-forest">
                          {row.highlightBadge}
                        </span>
                      </div>
                    ) : (
                      row.cells[col.key]
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

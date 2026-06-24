import { cn } from "../lib/cn";

/**
 * Table — lightweight, glass-styled data table.
 *
 *   <Table
 *     columns={[{ key: "name", header: "Name" }, { key: "amount", header: "Amount", align: "right", render: (r) => `$${r.amount}` }]}
 *     data={rows}
 *   />
 */
export default function Table({ columns, data, className, getRowKey }) {
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-edge/10 text-left">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-content/40",
                  col.align === "right" && "text-right"
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={getRowKey ? getRowKey(row, i) : i}
              className="border-b border-edge/[0.06] transition-colors last:border-0 hover:bg-surface/5"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    "px-3 py-3 text-content/80",
                    col.align === "right" && "text-right tabular-nums"
                  )}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

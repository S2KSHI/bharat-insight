import { DataRow } from "./dataGenerator";

// STEP 1: Convert array of objects to CSV text
// Example: [{id:1, state:"Goa"}] → "id,state\n1,Goa"
export function convertToCSV(data: DataRow[], columns: string[]): string {
  // First row = column headers joined by commas
  const header = columns.join(",");

  // Each data row = values joined by commas
  const rows = data.map((row) =>
    columns.map((col) => {
      const val = (row as unknown as Record<string, unknown>)[col];
      // Wrap in quotes if value contains comma
      return String(val ?? "").includes(",") ? `"${val}"` : String(val ?? "");
    }).join(",")
  );

  // Join header + all rows with newline
  return [header, ...rows].join("\n");
}

// STEP 2: Trigger browser download
export function downloadCSV(data: DataRow[], columns: string[], filename: string) {
  // Convert data to CSV string
  const csv = convertToCSV(data, columns);

  // Create a Blob — like a file stored in memory
  // "text/csv" tells browser what type of file it is
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

  // Create a temporary URL pointing to that blob
  const url = URL.createObjectURL(blob);

  // Create invisible <a> link element
  const link = document.createElement("a");
  link.href = url;
  link.download = filename; // Set filename

  // Add to page, click it, remove it
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Free memory
  URL.revokeObjectURL(url);
}

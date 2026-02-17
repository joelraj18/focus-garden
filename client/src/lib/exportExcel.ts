import * as XLSX from "xlsx";
import type { FocusSession } from "@shared/schema";

/**
 * Export a list of focus sessions to an Excel workbook.
 * Only call this when there is at least one session to export.
 */
export function exportSessionsToExcel(sessions: FocusSession[]): void {
  if (!sessions.length) return;

  const rows = sessions.map((session) => ({
    Date: session.completedAt
      ? new Date(session.completedAt).toLocaleString()
      : "",
    Category: session.category,
    DurationMinutes: session.durationMinutes,
    Status: session.status,
    CupType: session.cupType ?? "",
    Notes: session.notes ?? "",
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sessions");

  const now = new Date();
  const safeTimestamp = now.toISOString().replace(/[:.]/g, "-");
  const filename = `focus-sessions-${safeTimestamp}.xlsx`;

  XLSX.writeFile(workbook, filename);
}


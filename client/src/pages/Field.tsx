import { Navigation } from "@/components/Navigation";
import { useSessions } from "@/hooks/use-focus-sessions";
import { Cup } from "@/components/Cup";
import { format } from "date-fns";
import { Loader2, Download } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { exportSessionsToExcel } from "@/lib/exportExcel";
import type { FocusSession } from "@shared/schema";

export default function Field() {
  const { data: sessions, isLoading } = useSessions();

  const completedSessions: FocusSession[] =
    (sessions ?? []).filter(
      (session) => session.completedAt && session.status === "completed",
    ) ?? [];

  // Group sessions by date for display
  const groupedSessions = completedSessions.reduce(
    (acc, session) => {
      const date = format(new Date(session.completedAt!), "MMM d, yyyy");
      if (!acc[date]) acc[date] = [];
      acc[date].push(session);
      return acc;
    },
    {} as Record<string, FocusSession[]>,
  );

  const handleExport = () => {
    if (!completedSessions.length) return;
    exportSessionsToExcel(completedSessions);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-neutral-950 via-neutral-950 to-black">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-950 to-black pb-24 md:pl-0">
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">
              Your Field
            </h1>
            <p className="text-muted-foreground mt-1">
              A visual history of your achievements.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={!completedSessions.length}
            className="inline-flex items-center gap-2 rounded-full border-primary/60 bg-neutral-900/80 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-lg shadow-black/40 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export to Excel
          </Button>
        </header>

        <div className="space-y-8">
          {groupedSessions && Object.keys(groupedSessions).length > 0 ? (
            Object.entries(groupedSessions).map(([date, daySessions], dateIndex) => (
              <motion.div 
                key={date}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: dateIndex * 0.1 }}
                className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6 border-b pb-2">
                  {date}
                </h3>
                
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4">
                  {daySessions.map((session, i) => (
                    <motion.div 
                      key={session.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 + 0.2 }}
                      className="flex flex-col items-center gap-2 group cursor-help"
                      title={`${session.category} - ${session.durationMinutes}m`}
                    >
                      <Cup
                        type={session.cupType as any || "small"} 
                        className="w-12 h-12 transition-transform group-hover:-translate-y-1 drop-shadow-lg"
                      />
                      <div className="h-1 w-8 bg-black/40 rounded-full blur-[2px] group-hover:scale-90 transition-transform" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-neutral-900/80 rounded-3xl border border-dashed border-neutral-700 shadow-inner">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-foreground">
                Nothing planted yet
              </h3>
              <p className="text-muted-foreground mt-2">
                Complete your first focus session to start planting!
              </p>
            </div>
          )}
        </div>
      </main>
      <Navigation />
    </div>
  );
}

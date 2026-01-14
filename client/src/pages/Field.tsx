import { Navigation } from "@/components/Navigation";
import { useSessions } from "@/hooks/use-focus-sessions";
import { Cup } from "@/components/Cup";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Field() {
  const { data: sessions, isLoading } = useSessions();

  // Group sessions by date
  const groupedSessions = sessions?.reduce((acc, session) => {
    if (!session.completedAt || session.status !== "completed") return acc;
    const date = format(new Date(session.completedAt), "MMM d, yyyy");
    if (!acc[date]) acc[date] = [];
    acc[date].push(session);
    return acc;
  }, {} as Record<string, typeof sessions>);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-24 md:pl-0">
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
        <header>
          <h1 className="text-3xl font-display font-bold text-foreground">Your Field</h1>
          <p className="text-muted-foreground mt-1">A visual history of your achievements.</p>
        </header>

        <div className="space-y-8">
          {groupedSessions && Object.keys(groupedSessions).length > 0 ? (
            Object.entries(groupedSessions).map(([date, daySessions], dateIndex) => (
              <motion.div 
                key={date}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: dateIndex * 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-border/50"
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
                        className="w-12 h-12 transition-transform group-hover:-translate-y-1"
                      />
                      <div className="h-1 w-8 bg-black/5 rounded-full blur-[2px] group-hover:scale-90 transition-transform" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-foreground">Nothing planted yet</h3>
              <p className="text-muted-foreground mt-2">Complete your first focus session to start planting!</p>
            </div>
          )}
        </div>
      </main>
      <Navigation />
    </div>
  );
}

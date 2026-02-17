import { Navigation } from "@/components/Navigation";
import { useSessionStats } from "@/hooks/use-focus-sessions";
import { Loader2 } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function Stats() {
  const { data: stats, isLoading } = useSessionStats();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const categoryData = stats?.categoryBreakdown 
    ? Object.entries(stats.categoryBreakdown).map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value
      }))
    : [];

  const COLORS = {
    Career: '#6366f1', // Indigo
    Health: '#10b981', // Emerald
    Home: '#f59e0b',   // Amber
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-950 to-black pb-24 md:pl-0">
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 text-foreground">
        <header>
          <h1 className="text-3xl font-display font-bold text-foreground">Statistics</h1>
          <p className="text-muted-foreground mt-1">Breakdown of your focus time.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Main Chart */}
          <div className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800 h-[400px]">
            <h3 className="text-lg font-bold mb-6">Focus Distribution</h3>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#ccc'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                No data available yet
              </div>
            )}
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-rows-3 gap-6">
            <div className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Total Focus Time</p>
                <p className="text-3xl font-display font-bold mt-1">
                  {Math.floor((stats?.totalFocusMinutes || 0) / 60)}
                  <span className="text-lg text-muted-foreground font-medium ml-1">hrs</span>
                  {' '}
                  {(stats?.totalFocusMinutes || 0) % 60}
                  <span className="text-lg text-muted-foreground font-medium ml-1">min</span>
                </p>
              </div>
            </div>

            <div className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800 flex items-center justify-between">
               <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Total Sessions</p>
                <p className="text-3xl font-display font-bold mt-1">{stats?.totalSessions || 0}</p>
              </div>
            </div>

            <div className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800 flex items-center justify-between">
               <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Current Streak</p>
                <p className="text-3xl font-display font-bold mt-1">{stats?.currentStreak || 0} <span className="text-lg text-muted-foreground font-medium">days</span></p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Navigation />
    </div>
  );
}

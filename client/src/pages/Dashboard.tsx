import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Clock, Flame, Calendar, ArrowRight } from "lucide-react";
import { CategoryCard, type CategoryType } from "@/components/CategoryCard";
import { Navigation } from "@/components/Navigation";
import { useSessionStats } from "@/hooks/use-focus-sessions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: stats, isLoading } = useSessionStats();
  
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [duration, setDuration] = useState([25]); // default 25 mins
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCategorySelect = (type: CategoryType) => {
    setSelectedCategory(type);
    setIsDialogOpen(true);
  };

  const startSession = () => {
    if (selectedCategory) {
      setLocation(`/timer?category=${selectedCategory}&duration=${duration[0]}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-950 to-black pb-24 md:pb-0 md:pl-0">
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 text-foreground">
        
        {/* Header Section */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">
              Focus Field
            </h1>
            <p className="text-muted-foreground mt-1">
              Ready to be productive today?
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-neutral-900/80 px-4 py-2 rounded-full shadow-lg shadow-black/40 border border-red-500/40">
            <Flame className="text-orange-500 fill-orange-500" size={20} />
            <span className="font-bold text-foreground">
              {stats?.currentStreak || 0}
            </span>
          </div>
        </header>

        {/* Stats Overview */}
        <section className="grid grid-cols-2 gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800 flex flex-col justify-between h-40"
          >
            <div className="p-3 bg-indigo-900/60 w-fit rounded-xl text-indigo-300">
              <Clock size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold font-display text-foreground">
                {stats ? Math.round(stats.totalFocusMinutes / 60) : 0}h
              </div>
              <div className="text-sm text-muted-foreground font-medium">Focused Time</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-neutral-900/80 rounded-3xl p-6 shadow-xl shadow-black/40 border border-neutral-800 flex flex-col justify-between h-40"
          >
            <div className="p-3 bg-emerald-900/60 w-fit rounded-xl text-emerald-300">
              <Calendar size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold font-display text-foreground">
                {stats?.totalSessions || 0}
              </div>
              <div className="text-sm text-muted-foreground font-medium">Sessions Complete</div>
            </div>
          </motion.div>
        </section>

        {/* Category Selection */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground px-1">Start a Session</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <CategoryCard 
              type="career" 
              onClick={() => handleCategorySelect("career")}
              selected={false}
            />
            <CategoryCard 
              type="health" 
              onClick={() => handleCategorySelect("health")}
              selected={false}
            />
            <CategoryCard 
              type="home" 
              onClick={() => handleCategorySelect("home")}
              selected={false}
            />
          </div>
        </section>

      </main>

      <Navigation />

      {/* Start Session Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display">
              Set Timer
            </DialogTitle>
            <DialogDescription>
              Adjust your focus duration for {selectedCategory}.
            </DialogDescription>
          </DialogHeader>

          <div className="py-8 space-y-8">
            <div className="text-center">
              <span className="text-6xl font-display font-bold text-primary tabular-nums">
                {duration[0]}
              </span>
              <span className="text-xl text-muted-foreground ml-2">min</span>
            </div>

            <Slider
              value={duration}
              onValueChange={setDuration}
              max={120}
              min={5}
              step={5}
              className="w-full"
            />

            <div className="flex justify-between text-xs text-muted-foreground font-medium uppercase tracking-wider px-1">
              <span>Quick</span>
              <span>Deep Focus</span>
              <span>Marathon</span>
            </div>
          </div>

          <Button 
            onClick={startSession} 
            size="lg" 
            className="w-full rounded-xl h-14 text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
          >
            Start Focus <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

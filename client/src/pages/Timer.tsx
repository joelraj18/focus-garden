import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { AudioToggle } from "@/components/AudioToggle";
import { Cup } from "@/components/Cup";
import { useCreateSession } from "@/hooks/use-focus-sessions";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { CategoryType } from "@/components/CategoryCard";
import { ArrowLeft } from "lucide-react";

const GRADIENTS = {
  career: "bg-gradient-to-b from-indigo-900 via-blue-900 to-emerald-900",
  health: "bg-gradient-to-b from-emerald-900 via-green-900 to-teal-900",
  home: "bg-gradient-to-b from-orange-900 via-amber-900 to-emerald-900",
};

export default function Timer() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Extract state from URL search params (simple state passing)
  // In a real app you might use a proper store
  const params = new URLSearchParams(window.location.search);
  const duration = parseInt(params.get("duration") || "25");
  const category = (params.get("category") || "career") as CategoryType;

  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isActive, setIsActive] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [showCup, setShowCup] = useState(false);

  const createSession = useCreateSession();

  // Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isFinished) {
      handleComplete();
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, isFinished]);

  const handleComplete = async () => {
    setIsFinished(true);
    setIsActive(false);

    // Determine cup type
    let cupType = "small";
    if (duration >= 50) cupType = "tall_gold";
    else if (duration >= 25) cupType = "medium";

    try {
      await createSession.mutateAsync({
        category,
        durationMinutes: duration,
        status: "completed",
        cupType,
        notes: "",
      });
      
      setTimeout(() => setShowCup(true), 500);
    } catch (error) {
      toast({
        title: "Error saving session",
        description: "Your session completed but couldn't be saved.",
        variant: "destructive",
      });
    }
  };

  const handleGiveUp = () => {
    if (confirm("Are you sure you want to give up? Your progress will be lost.")) {
      createSession.mutate({
        category,
        durationMinutes: Math.floor((duration * 60 - timeLeft) / 60),
        status: "abandoned",
        cupType: null,
        notes: "Gave up",
      });
      setLocation("/");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Determine cup for animation
  const getCupType = () => {
    if (duration >= 50) return "tall_gold";
    if (duration >= 25) return "medium";
    return "small";
  };

  return (
    <div className={`relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center ${GRADIENTS[category]}`}>
      {/* Background Elements - Grass/Field */}
      <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-emerald-950 to-emerald-800/80 transform origin-bottom scale-y-110" />
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Decorative stars/particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-700" />
        <div className="absolute bottom-40 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse delay-300" />
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-20">
        <Button 
          variant="ghost" 
          className="text-white/70 hover:text-white hover:bg-white/10"
          onClick={() => !isFinished && handleGiveUp()}
          disabled={isFinished}
        >
          {isFinished ? <ArrowLeft className="mr-2 h-4 w-4" /> : null}
          {isFinished ? "Back to Home" : "Give Up"}
        </Button>
        <AudioToggle />
      </div>

      {/* Center Content */}
      <div className="z-10 text-center text-white space-y-8 p-6 w-full max-w-md">
        <AnimatePresence mode="wait">
          {!showCup ? (
            <motion.div
              key="timer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-4"
            >
              <h2 className="text-xl font-medium tracking-widest uppercase opacity-80">
                {isFinished ? "Session Complete!" : "Focusing..."}
              </h2>
              <div className="text-8xl md:text-9xl font-display font-bold tracking-tighter tabular-nums drop-shadow-2xl">
                {formatTime(timeLeft)}
              </div>
              <p className="text-white/60 text-lg">
                Stay focused on your {category} goals.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400/30 blur-3xl rounded-full" />
                <Cup type={getCupType() as any} className="w-48 h-48 drop-shadow-2xl" animate />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-4xl font-display font-bold text-yellow-100">Splendid!</h2>
                <p className="text-white/80 text-lg">You've planted a new trophy in your field.</p>
              </div>

              <Button 
                onClick={() => setLocation("/")}
                size="lg"
                className="mt-8 bg-white text-emerald-900 hover:bg-emerald-50 font-semibold px-8 rounded-full shadow-lg shadow-black/20"
              >
                Continue
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

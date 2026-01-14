import { motion } from "framer-motion";
import { Briefcase, Heart, Home as HomeIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type CategoryType = "career" | "health" | "home";

interface CategoryCardProps {
  type: CategoryType;
  selected?: boolean;
  onClick: () => void;
}

const config = {
  career: {
    icon: Briefcase,
    label: "Career",
    gradient: "bg-gradient-career",
    textGradient: "text-gradient-career",
    shadow: "shadow-indigo-200",
    desc: "Deep work & goals"
  },
  health: {
    icon: Heart,
    label: "Health",
    gradient: "bg-gradient-health",
    textGradient: "text-gradient-health",
    shadow: "shadow-emerald-200",
    desc: "Meditation & exercise"
  },
  home: {
    icon: HomeIcon,
    label: "Home",
    gradient: "bg-gradient-home",
    textGradient: "text-gradient-home",
    shadow: "shadow-orange-200",
    desc: "Chores & reading"
  }
};

export function CategoryCard({ type, selected, onClick }: CategoryCardProps) {
  const { icon: Icon, label, gradient, shadow, desc } = config[type];

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "relative w-full overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 border-2",
        selected 
          ? "border-transparent ring-4 ring-offset-2 ring-primary/20 shadow-xl" 
          : "border-transparent hover:border-border/50 bg-white shadow-lg shadow-black/5",
        selected ? shadow : ""
      )}
    >
      {/* Background Gradient Layer */}
      <div 
        className={cn(
          "absolute inset-0 opacity-10 transition-opacity duration-300",
          gradient,
          selected ? "opacity-20" : "group-hover:opacity-15"
        )} 
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-4">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg",
          gradient
        )}>
          <Icon size={24} strokeWidth={2.5} />
        </div>
        
        <div>
          <h3 className="text-xl font-display font-bold text-foreground">{label}</h3>
          <p className="text-sm text-muted-foreground mt-1 font-medium">{desc}</p>
        </div>
      </div>
    </motion.button>
  );
}

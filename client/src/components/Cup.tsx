import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CupType = "small" | "medium" | "tall_gold" | "legendary";

interface CupProps {
  type: CupType;
  className?: string;
  animate?: boolean;
}

export function Cup({ type, className, animate = false }: CupProps) {
  const variants = {
    hidden: { scale: 0, opacity: 0, y: 20 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 260,
        damping: 20 
      }
    }
  };

  // Simple SVG representations of different cups
  const renderCup = () => {
    switch (type) {
      case "legendary":
        return (
          <div className="relative w-16 h-16 flex items-center justify-center">
             <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full animate-pulse" />
             <svg viewBox="0 0 24 24" fill="none" className="w-14 h-14 text-yellow-500 drop-shadow-lg filter">
               <path d="M8 21H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M12 17V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M6 4H18C18 4 20 5 20 9C20 13 17 17 12 17C7 17 4 13 4 9C4 5 6 4 6 4Z" fill="url(#gradLegendary)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M18 4V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M6 4V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <defs>
                 <linearGradient id="gradLegendary" x1="6" y1="4" x2="18" y2="17" gradientUnits="userSpaceOnUse">
                   <stop stopColor="#FCD34D" />
                   <stop offset="1" stopColor="#F59E0B" />
                 </linearGradient>
               </defs>
             </svg>
          </div>
        );
      case "tall_gold":
        return (
          <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-yellow-500 drop-shadow-md">
            <path d="M8 21H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 17V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17 4H7C7 4 5 5 5 9C5 13 8 17 12 17C16 17 19 13 19 9C19 5 17 4 17 4Z" fill="url(#gradGold)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             <defs>
               <linearGradient id="gradGold" x1="7" y1="4" x2="17" y2="17" gradientUnits="userSpaceOnUse">
                 <stop stopColor="#FDE68A" />
                 <stop offset="1" stopColor="#D97706" />
               </linearGradient>
             </defs>
          </svg>
        );
      case "medium":
        return (
          <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-gray-400 drop-shadow-sm">
            <path d="M8 21H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 17V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 4H8C8 4 6.5 5 6.5 8C6.5 12 9 16 12 16C15 16 17.5 12 17.5 8C17.5 5 16 4 16 4Z" fill="#E5E7EB" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default: // small
        return (
          <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-amber-700/60 drop-shadow-sm">
            <path d="M18 8C18 6.89543 17.1046 6 16 6H8C6.89543 6 6 6.89543 6 8V9C6 13.4183 9.58172 17 14 17H16C17.1046 17 18 16.1046 18 15V8Z" fill="#D97706" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 9H4C3.44772 9 3 8.55228 3 8C3 7.44772 3.44772 7 4 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
    }
  };

  return (
    <motion.div
      variants={variants}
      initial={animate ? "hidden" : "visible"}
      animate="visible"
      className={cn("flex items-end justify-center", className)}
    >
      {renderCup()}
    </motion.div>
  );
}

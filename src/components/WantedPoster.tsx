
import { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface WantedPosterProps {
  name: string;
  skill: string;
  level: number;
  bounty: string;
  image?: string;
  className?: string;
  style?: CSSProperties;
}

const WantedPoster = ({ 
  name, 
  skill, 
  level, 
  bounty, 
  image = "/placeholder.svg",
  className,
  style
}: WantedPosterProps) => {
  // Calculate level stars (max 5)
  const stars = Array.from({ length: 5 }, (_, i) => i < level);
  
  return (
    <div className={cn("bounty-poster animate-bob max-w-xs mx-auto", className)} style={style}>
      <div className="text-center mb-2">
        <h3 className="text-2xl font-onepiece text-navy border-b-2 border-log pb-1 uppercase">WANTED</h3>
        <p className="text-sm my-1">DEAD OR ALIVE</p>
      </div>
      
      <div className="flex justify-center mb-3">
        <div className="w-32 h-32 border-2 border-log overflow-hidden bg-gray-100">
          <img 
            src={image}
            alt={name} 
            className="w-full h-full object-cover"
            onError={(e) => {
              console.log("Wanted poster image failed to load:", image);
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/placeholder.svg";
            }}
          />
        </div>
      </div>
      
      <div className="text-center">
        <h4 className="text-xl font-bold mb-1">{name}</h4>
        <p className="text-sm mb-2">{skill}</p>
        
        <div className="flex justify-center mb-3">
          {stars.map((filled, i) => (
            <span key={i} className={cn("text-xl", filled ? "text-gold" : "text-gray-400")}>
              ★
            </span>
          ))}
        </div>
        
        <div className="bounty-amount mb-2">
          B${bounty}
        </div>
        
        <div className="text-xs text-center">
          Report to World Government
        </div>
      </div>
    </div>
  );
};

export default WantedPoster;

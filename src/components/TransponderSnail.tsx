
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TransponderSnailProps {
  className?: string;
}

const TransponderSnail = ({ className }: TransponderSnailProps) => {
  const [isRinging, setIsRinging] = useState(false);
  const [isPickedUp, setIsPickedUp] = useState(false);

  const handleClick = () => {
    if (!isRinging && !isPickedUp) {
      // Start ringing
      setIsRinging(true);
      
      // After a delay, stop ringing and pick up
      setTimeout(() => {
        setIsRinging(false);
        setIsPickedUp(true);
      }, 2000);
    } else if (isPickedUp) {
      // Hang up
      setIsPickedUp(false);
    }
  };

  return (
    <div 
      className={cn(
        "relative w-32 h-32 mx-auto cursor-pointer transition-transform duration-300",
        isRinging && "animate-bob",
        isPickedUp && "translate-y-2",
        className
      )}
      onClick={handleClick}
    >
      {/* Snail Body */}
      <div className="absolute bottom-0 w-24 h-16 bg-ocean rounded-full left-4"></div>
      
      {/* Snail Head */}
      <div className="absolute bottom-12 w-28 h-20 bg-sky rounded-t-full left-2 flex justify-center">
        {/* Eyes */}
        <div className="absolute top-4 left-6 w-4 h-4 bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-black rounded-full"></div>
        </div>
        <div className="absolute top-4 right-6 w-4 h-4 bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-black rounded-full"></div>
        </div>
        
        {/* Mouth */}
        <div className={cn(
          "absolute bottom-2 w-12 h-4 bg-white rounded-full flex items-center justify-center transition-all duration-300",
          isPickedUp ? "h-2 bottom-4" : "h-4 bottom-2"
        )}>
          <div className={cn(
            "w-8 h-1 bg-strawhat rounded-full transition-all duration-300",
            isPickedUp && "w-4"
          )}></div>
        </div>
      </div>
      
      {/* Shell */}
      <div className="absolute top-0 w-20 h-14 bg-strawhat rounded-full left-6 overflow-hidden">
        <div className="absolute w-24 h-6 bg-navy/20 rotate-45 top-6 left-2"></div>
        <div className="absolute w-24 h-6 bg-navy/20 rotate-[135deg] top-6 left-2"></div>
      </div>
      
      {/* Receiver */}
      <div className={cn(
        "absolute right-2 w-8 h-12 bg-navy rounded-t-lg transition-all duration-300",
        isPickedUp ? "translate-y-6" : "translate-y-0"
      )}></div>
      
      {/* Sound waves when ringing */}
      {isRinging && (
        <>
          <div className="absolute top-0 right-0 w-6 h-6 animate-ping">
            <div className="w-full h-full border-2 border-strawhat rounded-full"></div>
          </div>
          <div className="absolute top-0 right-0 w-10 h-10 animate-ping" style={{ animationDelay: "300ms" }}>
            <div className="w-full h-full border-2 border-strawhat rounded-full"></div>
          </div>
          <div className="absolute top-0 right-0 w-14 h-14 animate-ping" style={{ animationDelay: "600ms" }}>
            <div className="w-full h-full border-2 border-strawhat rounded-full"></div>
          </div>
        </>
      )}
      
      <div className="mt-4 text-center text-xs text-navy">
        {isRinging ? "Ringing..." : isPickedUp ? "Connected" : "Click to Call"}
      </div>
    </div>
  );
};

export default TransponderSnail;

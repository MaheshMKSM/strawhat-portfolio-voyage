
import { useEffect, useState } from "react";

interface AnimatedShipProps {
  speed?: number;
}

const AnimatedShip = ({ speed = 1 }: AnimatedShipProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show the ship after a delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="ship-container"
      style={{ 
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.5s ease-in-out"
      }}
    >
      <div 
        className="ship"
        style={{ 
          animationDuration: `${40 / speed}s`,
          backgroundImage: "url('/images/ship.svg')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom center",
        }}
      ></div>
    </div>
  );
};

export default AnimatedShip;


import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { MapPin, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedShip from "@/components/AnimatedShip";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen pt-20 flex flex-col items-center justify-center">
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-8xl font-onepiece text-strawhat mb-4">404</h1>
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="log-pose">
            <div className="log-pose-needle animate-rotate"></div>
          </div>
        </div>
        <h2 className="text-3xl md:text-4xl font-onepiece mb-4 text-navy">ISLAND NOT FOUND</h2>
        <p className="text-lg text-navy mb-8 max-w-lg mx-auto">
          It seems your Log Pose is pointing to an island that doesn't exist yet. Perhaps it's still
          underwater, or maybe it's just a mirage.
        </p>
        <div className="flex items-center justify-center mb-8">
          <MapPin className="h-5 w-5 text-strawhat mr-2" />
          <span className="text-navy">Current location: {location.pathname}</span>
        </div>
        <Button asChild size="lg" className="bg-ocean hover:bg-ocean/90 text-white">
          <Link to="/">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Home Island
          </Link>
        </Button>
      </div>
      <AnimatedShip />
    </div>
  );
};

export default NotFound;

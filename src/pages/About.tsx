
import { useEffect, useState } from "react";
import { Calendar, MapPin, Heart, Flag, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import Island from "@/components/Island";
import AnimatedShip from "@/components/AnimatedShip";

const About = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading to trigger animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-ocean/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-onepiece mb-6 text-strawhat">
              ABOUT ME
            </h1>
            <p className="text-lg text-navy mb-8 max-w-2xl mx-auto">
              Get to know the captain of this ship. Like Monkey D. Luffy, I'm on a journey
              to become the best in my field and assemble a great crew along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Character Profile */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="p-8 border-4 border-log bg-sand rounded-lg relative">
                <div className="absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/4">
                  <div className="w-20 h-20 bg-strawhat rounded-full border-4 border-log flex items-center justify-center">
                    <span className="text-xl font-onepiece text-white">PROFILE</span>
                  </div>
                </div>
                
                <h2 className="text-3xl font-onepiece mb-6 text-navy border-b-2 border-log pb-2">
                  CHARACTER DETAILS
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-strawhat mr-3" />
                    <span className="text-navy">Based in East Blue (New York)</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-strawhat mr-3" />
                    <span className="text-navy">5 Years of Adventure (Experience)</span>
                  </div>
                  <div className="flex items-center">
                    <Heart className="h-5 w-5 text-strawhat mr-3" />
                    <span className="text-navy">Passionate about UI/UX & Animation</span>
                  </div>
                  <div className="flex items-center">
                    <Flag className="h-5 w-5 text-strawhat mr-3" />
                    <span className="text-navy">Goal: Create Extraordinary Digital Experiences</span>
                  </div>
                  <div className="flex items-center">
                    <Coffee className="h-5 w-5 text-strawhat mr-3" />
                    <span className="text-navy">Powered by Coffee & Anime</span>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-3 text-navy">Devil Fruit Power</h3>
                  <p className="text-navy">
                    I've eaten the Code-Code Fruit, giving me the power to transform ideas into functioning applications
                    and create engaging user experiences that captivate and delight.
                  </p>
                </div>
                
                <div className="mt-6">
                  <h3 className="text-xl font-semibold mb-3 text-navy">Bounty</h3>
                  <div className="text-2xl font-onepiece text-strawhat tracking-wider">
                    B$500,000,000
                  </div>
                  <p className="text-sm text-navy mt-1">
                    For exceptional coding skills and creative designs
                  </p>
                </div>
              </div>
            </div>
            
            <div className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: "200ms" }}>
              <div className="aspect-square max-w-md mx-auto bg-sand border-4 border-log rounded-lg overflow-hidden">
                <img 
                  src="/placeholder.svg" 
                  alt="Developer Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Journey/Story */}
      <section className="py-16 bg-ocean/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-onepiece mb-8 text-strawhat text-center">
              MY JOURNEY
            </h2>
            
            <div className="space-y-12">
              <Island 
                title="The Beginning (East Blue)"
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: "300ms" }}
              >
                <p className="text-navy mb-4">
                  Just like Luffy started his journey from Foosha Village, I began my development career with the basics.
                  Learning HTML, CSS, and JavaScript was my first step into the vast ocean of web development.
                </p>
                <p className="text-navy">
                  During this time, I created my first websites and discovered my passion for creating beautiful, 
                  functional user interfaces. These early projects helped me build a foundation for the adventures ahead.
                </p>
              </Island>
              
              <Island 
                title="Grand Line Adventures"
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: "400ms" }}
              >
                <p className="text-navy mb-4">
                  As I entered the more challenging waters of advanced development, I encountered frameworks like React, 
                  Vue, and Node.js. Each project was an island with its own unique challenges and rewards.
                </p>
                <p className="text-navy">
                  Working with diverse teams, I've collaborated on e-commerce platforms, content management systems, 
                  and interactive web applications. Each experience added a new skill to my arsenal, just as the 
                  Straw Hat crew gained new members with unique abilities.
                </p>
              </Island>
              
              <Island 
                title="Current Arc"
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: "500ms" }}
              >
                <p className="text-navy mb-4">
                  Currently, I'm exploring the uncharted territories of the latest web technologies. Animation libraries, 
                  state management solutions, and performance optimization techniques are my current focus.
                </p>
                <p className="text-navy">
                  Just as Luffy continues to grow stronger with each battle, I'm constantly improving my skills and 
                  learning new techniques. The digital landscape is ever-changing, and I'm excited to navigate these waters.
                </p>
              </Island>
              
              <Island 
                title="Future Islands"
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: "600ms" }}
              >
                <p className="text-navy mb-4">
                  What lies ahead? I'm setting my sights on mastering new technologies, contributing to open-source projects, 
                  and eventually leading development teams to create extraordinary applications.
                </p>
                <p className="text-navy">
                  The One Piece of web development may never be fully discovered, as there's always something new to learn.
                  But that's what makes this journey exciting - there's always a new island on the horizon!
                </p>
              </Island>
            </div>
          </div>
        </div>
      </section>
      
      {/* Animated Ship */}
      <AnimatedShip speed={1.5} />
    </div>
  );
};

export default About;


import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Island from "@/components/Island";
import ProjectCard from "@/components/ProjectCard";
import WantedPoster from "@/components/WantedPoster";
import TransponderSnail from "@/components/TransponderSnail";
import AnimatedShip from "@/components/AnimatedShip";

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading to trigger animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Featured projects data
  const featuredProjects = [
    {
      title: "Grand Line Navigator",
      description: "A responsive web application that helps pirates navigate through dangerous waters.",
      image: "/placeholder.svg",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Devil Fruit Database",
      description: "An interactive encyclopedia of all known Devil Fruits and their abilities.",
      image: "/placeholder.svg",
      tags: ["Next.js", "MongoDB", "Framer Motion"],
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Bounty Hunter",
      description: "A gamified task management system that rewards users for completing tasks.",
      image: "/placeholder.svg",
      tags: ["Vue.js", "Firebase", "CSS3"],
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ];

  // Featured skills data
  const featuredSkills = [
    {
      name: "React",
      skill: "Frontend Development",
      level: 5,
      bounty: "300,000,000",
    },
    {
      name: "Node.js",
      skill: "Backend Development",
      level: 4,
      bounty: "250,000,000",
    },
    {
      name: "UI/UX Design",
      skill: "Creative Design",
      level: 4,
      bounty: "220,000,000",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className={`max-w-xl ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="flex items-center mb-4">
                <MapPin className="h-5 w-5 text-strawhat mr-2" />
                <span className="text-sm text-gray-600">SET SAIL ON THE DIGITAL SEAS</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-onepiece mb-6 text-strawhat">
                WELCOME TO MY <br /> ONE PIECE <br /> PORTFOLIO
              </h1>
              <p className="text-lg text-navy mb-8">
                Join me on an adventure through my creative projects and skills. Like Luffy and his crew, 
                I'm always seeking new challenges and treasures in the world of web development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-strawhat hover:bg-strawhat/90 text-white">
                  <Link to="/projects">
                    View My Projects
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Contact Me</Link>
                </Button>
              </div>
            </div>
            
            <div className={`relative ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: "300ms" }}>
              <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden border-4 border-log">
                {/* Here we'd ideally use a pirate-themed illustration */}
                <img 
                  src="/placeholder.svg" 
                  alt="One Piece Themed Portfolio" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent pointer-events-none"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sand rounded-full border-4 border-log flex items-center justify-center animate-float">
                <span className="text-2xl font-onepiece text-strawhat">JOIN<br/>CREW</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Waves */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <div className="waves">
            <div className="wave wave1"></div>
            <div className="wave wave2"></div>
            <div className="wave wave3"></div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-sand relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-onepiece mb-4">TREASURE MAP</h2>
            <p className="text-navy max-w-2xl mx-auto">
              Explore the islands of my projects. Each one represents a unique adventure with its own challenges and rewards.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard 
                key={project.title}
                {...project}
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: `${(index + 1) * 200}ms` }}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-ocean hover:bg-ocean/80">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Skills Section */}
      <section className="py-16 bg-sand/50 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-onepiece mb-4">BOUNTY POSTERS</h2>
            <p className="text-navy max-w-2xl mx-auto">
              These are the skills that have earned me a reputation in the development world.
              Each comes with its own bounty!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredSkills.map((skill, index) => (
              <WantedPoster 
                key={skill.name}
                {...skill}
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: `${(index + 1) * 200}ms` }}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-navy hover:bg-navy/80 text-sand">
              <Link to="/skills">
                View All Skills
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Contact CTA */}
      <section className="py-16 bg-ocean/10 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <h2 className="text-3xl md:text-4xl font-onepiece mb-4">JOIN MY CREW</h2>
              <p className="text-navy mb-8">
                Have a project in mind or just want to chat? Send me a message via Transponder Snail
                and I'll get back to you faster than Luffy can say "Gomu Gomu no"!
              </p>
              <Button asChild size="lg" className="bg-strawhat hover:bg-strawhat/90 text-white">
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            <div className={`flex justify-center ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: "200ms" }}>
              <TransponderSnail />
            </div>
          </div>
        </div>
      </section>
      
      {/* Animated Ship */}
      <AnimatedShip />
    </div>
  );
};

export default Home;

import { useEffect, useState } from "react";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/ProjectCard";
import AnimatedShip from "@/components/AnimatedShip";

const Projects = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Simulate loading to trigger animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Projects data with updated image URLs
  const allProjects = [
    {
      title: "Grand Line Navigator",
      description: "A responsive web application that helps pirates navigate through dangerous waters, providing real-time weather updates and route planning.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      category: "web",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Devil Fruit Database",
      description: "An interactive encyclopedia of all known Devil Fruits and their abilities, with search and filtering functions.",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
      tags: ["Next.js", "MongoDB", "Framer Motion"],
      category: "fullstack",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Bounty Hunter",
      description: "A gamified task management system that rewards users for completing tasks with bounties and achievements.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      tags: ["Vue.js", "Firebase", "CSS3"],
      category: "web",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Log Pose Compass",
      description: "A mobile app that serves as a digital compass and navigation tool, inspired by the Log Pose from One Piece.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
      tags: ["React Native", "Expo", "Google Maps API"],
      category: "mobile",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Thousand Sunny Weather",
      description: "A weather forecast application with a nautical theme, providing detailed weather information for sailors.",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
      tags: ["JavaScript", "OpenWeather API", "SCSS"],
      category: "web",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      title: "Poneglyph Translator",
      description: "A language translation tool that supports multiple languages and includes a fun 'Poneglyph' mode for translating to fictional ancient text.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      tags: ["Python", "Flask", "Google Translate API"],
      category: "backend",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ];

  // Filter projects based on selected category
  const filteredProjects = filter === "all" 
    ? allProjects 
    : allProjects.filter(project => project.category === filter);

  // Category options
  const categories = [
    { value: "all", label: "All Islands" },
    { value: "web", label: "Web" },
    { value: "mobile", label: "Mobile" },
    { value: "fullstack", label: "Full Stack" },
    { value: "backend", label: "Backend" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-ocean/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-onepiece mb-6 text-strawhat">
              MY PROJECTS
            </h1>
            <p className="text-lg text-navy mb-8 max-w-2xl mx-auto">
              Explore the islands of my projects. Each one represents a unique adventure with its own challenges and rewards.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
            <div className="flex items-center mb-4 sm:mb-0">
              <Filter className="h-5 w-5 text-navy mr-2" />
              <h2 className="text-xl font-semibold text-navy">Filter Projects:</h2>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={filter === category.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(category.value)}
                  className={filter === category.value ? "bg-ocean hover:bg-ocean/80" : ""}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-8 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={project.title}
                {...project}
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: `${(index % 6) * 100}ms` }}
              />
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-onepiece text-navy mb-4">No Islands Found</h3>
              <p className="text-navy">There are no projects in this category yet. More adventures coming soon!</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Animated Ship */}
      <AnimatedShip speed={1.2} />
    </div>
  );
};

export default Projects;

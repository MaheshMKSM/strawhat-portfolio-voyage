
import { useEffect, useState } from "react";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import WantedPoster from "@/components/WantedPoster";
import AnimatedShip from "@/components/AnimatedShip";

const Skills = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Simulate loading to trigger animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Skills data
  const allSkills = [
    {
      name: "React",
      skill: "Frontend Development",
      level: 5,
      bounty: "300,000,000",
      category: "frontend",
    },
    {
      name: "Node.js",
      skill: "Backend Development",
      level: 4,
      bounty: "250,000,000",
      category: "backend",
    },
    {
      name: "UI/UX Design",
      skill: "Creative Design",
      level: 4,
      bounty: "220,000,000",
      category: "design",
    },
    {
      name: "Tailwind CSS",
      skill: "Frontend Styling",
      level: 5,
      bounty: "280,000,000",
      category: "frontend",
    },
    {
      name: "TypeScript",
      skill: "Frontend & Backend",
      level: 4,
      bounty: "260,000,000",
      category: "frontend",
    },
    {
      name: "MongoDB",
      skill: "Database Management",
      level: 3,
      bounty: "180,000,000",
      category: "backend",
    },
    {
      name: "Express",
      skill: "API Development",
      level: 4,
      bounty: "240,000,000",
      category: "backend",
    },
    {
      name: "Figma",
      skill: "Design Tool",
      level: 3,
      bounty: "150,000,000",
      category: "design",
    },
    {
      name: "Next.js",
      skill: "Full Stack Framework",
      level: 4,
      bounty: "270,000,000",
      category: "frontend",
    },
    {
      name: "AWS",
      skill: "Cloud Services",
      level: 3,
      bounty: "200,000,000",
      category: "devops",
    },
    {
      name: "Docker",
      skill: "Containerization",
      level: 3,
      bounty: "190,000,000",
      category: "devops",
    },
    {
      name: "Git",
      skill: "Version Control",
      level: 4,
      bounty: "210,000,000",
      category: "devops",
    },
  ];

  // Filter skills based on selected category
  const filteredSkills = filter === "all" 
    ? allSkills 
    : allSkills.filter(skill => skill.category === filter);

  // Category options
  const categories = [
    { value: "all", label: "All Bounties" },
    { value: "frontend", label: "Frontend" },
    { value: "backend", label: "Backend" },
    { value: "design", label: "Design" },
    { value: "devops", label: "DevOps" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-ocean/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-onepiece mb-6 text-strawhat">
              MY SKILLS
            </h1>
            <p className="text-lg text-navy mb-8 max-w-2xl mx-auto">
              These are the skills that have earned me a reputation in the development world.
              Each comes with its own bounty!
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
              <h2 className="text-xl font-semibold text-navy">Filter Skills:</h2>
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

      {/* Skills Grid */}
      <section className="py-8 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredSkills.map((skill, index) => (
              <WantedPoster 
                key={skill.name}
                {...skill}
                className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: `${(index % 8) * 100}ms` }}
              />
            ))}
          </div>
          
          {filteredSkills.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-onepiece text-navy mb-4">No Bounties Found</h3>
              <p className="text-navy">There are no skills in this category yet. More bounties coming soon!</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Animated Ship */}
      <AnimatedShip speed={1.3} />
    </div>
  );
};

export default Skills;

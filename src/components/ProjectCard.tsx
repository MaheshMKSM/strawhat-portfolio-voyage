
import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  className?: string;
  style?: CSSProperties;
}

const ProjectCard = ({
  title,
  description,
  image,
  tags,
  demoUrl,
  repoUrl,
  className,
  style,
}: ProjectCardProps) => {
  return (
    <div 
      className={cn(
        "group relative overflow-hidden rounded-lg bg-white border-2 border-log transition-all duration-300 hover:shadow-xl",
        className
      )}
      style={style}
    >
      <div className="relative aspect-video overflow-hidden bg-navy/5">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            console.log("Image failed to load:", image);
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-5">
        <h3 className="mb-2 text-xl font-bold text-navy group-hover:text-strawhat transition-colors duration-300">
          {title}
        </h3>
        <p className="line-clamp-3 text-sm text-gray-600 mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-full bg-sky px-3 py-1 text-xs font-medium text-navy"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex space-x-2">
          {demoUrl && (
            <Button asChild variant="default" size="sm" className="bg-ocean hover:bg-ocean/80">
              <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1 h-4 w-4" />
                Demo
              </a>
            </Button>
          )}
          {repoUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1 h-4 w-4" />
                Code
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

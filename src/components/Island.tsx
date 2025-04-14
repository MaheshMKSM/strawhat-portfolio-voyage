
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IslandProps {
  title: string;
  children: ReactNode;
  className?: string;
}

const Island = ({ title, children, className }: IslandProps) => {
  return (
    <div className={cn("island group", className)}>
      <h3 className="text-xl md:text-2xl font-semibold mb-4 text-navy group-hover:text-strawhat transition-colors">
        {title}
      </h3>
      {children}
    </div>
  );
};

export default Island;


import { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IslandProps {
  title: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const Island = ({ title, children, className, style }: IslandProps) => {
  return (
    <div className={cn("island group", className)} style={style}>
      <h3 className="text-xl md:text-2xl font-semibold mb-4 text-navy group-hover:text-strawhat transition-colors">
        {title}
      </h3>
      {children}
    </div>
  );
};

export default Island;

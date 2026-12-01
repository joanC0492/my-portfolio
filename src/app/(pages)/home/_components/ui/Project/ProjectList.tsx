import { cn } from "@/shared/helpers";

interface IProps {
  className?: string;
  children: React.ReactNode;
}
export const ProjectList = ({ children, className = "" }: IProps) => {
  return (
    <div className={cn("mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {children}
    </div>
  );
};

import { TimelineResumeItem } from "./TimelineResumeItem";
import { cn } from "@/shared/helpers";
import { dataResumes } from "../../../_data";

interface IProps {
  className?: string;
}
export const TimelineResume = ({ className }: IProps) => {
  const orderedResumes = [...dataResumes].sort(
    (a, b) => Number(b.company === "FREELANCE") - Number(a.company === "FREELANCE")
  );
  return (
    <ol
      className={cn(
        "container relative",
        "lg:grid lg:grid-cols-2 lg:gap-4",
        className
      )}
    >
      {orderedResumes.map((resume) => (
        <li key={resume.id}>
          <TimelineResumeItem {...resume} />
        </li>
      ))}
    </ol>
  );
};

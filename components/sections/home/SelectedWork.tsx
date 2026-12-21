import { projectArt } from "@/components/sections/home/projectArt";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { projects, selectedWork } from "@/data/projects";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function SelectedWork() {
  return (
    <Section theme="dark" id="selected-work" className="px-0 py-0">
      {/* Pinned label */}
      <div className="px-md md:px-margin py-xs md:py-sm pointer-events-none sticky top-16 md:top-20 z-30">
        <h2
          className={cn(
            glassClasses,
            "px-md py-xs font-headline text-title-card text-bone inline-block rounded-full",
          )}
        >
          {selectedWork.label}
        </h2>
      </div>

      {projects.map(({ id, ...project }) => (
        <ProjectCard key={id} {...project} {...projectArt[id]} />
      ))}
    </Section>
  );
}

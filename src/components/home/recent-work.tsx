import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/headline";
import { ProjectCard } from "@/components/projects/project-card";
import { getProjects, toProjectSummary } from "@/content/projects";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

/** The rest of the work: the hero shows OCH Planner and the featured section GarageOps. */
const SLUGS = ["coach-fitness", "soudure-flf", "cn-mustang", "members"];

/** A plain 2×2 grid. No staggered offsets and no scroll fades: the screenshots carry it. */
export function RecentWork({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.sections.work;
  const all = getProjects(locale);
  const projects = SLUGS.flatMap((slug) => all.filter((p) => p.slug === slug));

  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-28 sm:px-10 sm:pb-36">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        accent={copy.accent}
        aside={
          <ButtonLink href={localePath("/projects", locale)} variant="outline" icon="up-right">
            {copy.allProjects}
          </ButtonLink>
        }
      />
      <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={toProjectSummary(project)} dict={dict} locale={locale} index={i} />
        ))}
      </div>
    </section>
  );
}

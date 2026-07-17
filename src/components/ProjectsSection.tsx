import { projects, type Project } from '../data';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

function ProjectItem({ project }: { project: Project }) {
  const { ref, inView } = useInViewAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={inView ? 'animate-fade-in-up' : 'opacity-0'}
    >
      <div className="ml-20 md:ml-28">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#051A24]">
          {project.name}
        </h3>
        <p className="mt-2 text-sm md:text-base text-[#051A24]/70">
          {project.description}
        </p>
      </div>
      <img
        src={project.image}
        alt={project.name}
        className="mt-6 w-full rounded-2xl shadow-lg object-cover"
      />
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="flex flex-col gap-16 md:gap-20">
        {projects.map((project) => (
          <ProjectItem key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}

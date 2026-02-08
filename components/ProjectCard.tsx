import Image from 'next/image'
import { Project } from '@/data'
import Link from 'next/link'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/proyectos/${project.id}`} className="group">
      <div className="relative w-full aspect-[4/3] overflow-hidden border border-border bg-background-alt">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="mt-4">
        {project.category && (
          <span className="text-xs text-foreground-secondary uppercase tracking-wide">
            {project.category}
          </span>
        )}
        <h3 className="text-xl font-medium text-foreground mt-2 group-hover:text-foreground-secondary transition-colors uppercase tracking-widest font-display">
          {project.title}
        </h3>
        <p className="text-sm text-foreground-secondary mt-2 line-clamp-2 leading-relaxed font-light">
          {project.description}
        </p>
      </div>
    </Link>
  )
}

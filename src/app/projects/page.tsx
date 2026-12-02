import type { Metadata } from "next";
import ProjectItem from "@/components/ProjectItem";
import { projects } from "@/data/site";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <p className="eyebrow">Projects</p>
      <h1 className="page-title">Selected work</h1>
      <p className="lead">A collection of things I&apos;ve designed, built, and explored.</p>
      <div className="section" style={{ marginTop: 56 }}>
        {projects.map((p) => (
          <ProjectItem key={p.title} project={p} detailed />
        ))}
      </div>
    </>
  );
}

import React from "react";
import SectionWrapper from "../components/SectionWrapper";
import AnimatedSectionReveal from "../components/AnimatedSectionReveal";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "ClipHub - AI Auto Clipper & UGC Platform",
    description: "Platform UGC terdepan di Indonesia yang menghubungkan Brand dengan ribuan Kreator & Clipper. Memfasilitasi distribusi konten viral dengan sistem pembayaran berbasis views terverifikasi.",
    image: "/images/cliphub.png",
  },
  {
    title: "Website Laboratorium Software Engineering",
    description: "Portal resmi Laboratorium Software Engineering Politeknik Negeri Malang. Pusat informasi untuk inovasi, kolaborasi, riset, profil personil, penelitian, serta pengabdian masyarakat.",
    image: "/images/lab-se.png",
  },
  {
    title: "Sistem Point of Sales (POS) Warkop Si Mbok",
    description: "Aplikasi kasir berbasis website yang dirancang khusus untuk manajemen pesanan. Dilengkapi dengan fitur dashboard kasir interaktif, manajemen stok produk, dan pelacakan status pembayaran.",
    image: "/images/kasir.png",
  }
];

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <AnimatedSectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-accent text-center mb-4">
          My Projects
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Beberapa project yang telah saya kerjakan dengan berbagai teknologi modern
        </p>
      </AnimatedSectionReveal>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <AnimatedSectionReveal 
            key={project.title} 
            delay={index * 0.1}
            direction="up"
            className="h-full"
          >
            <div className="h-full">
              <ProjectCard {...project} />
            </div>
          </AnimatedSectionReveal>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;

'use client';

import projects from '@/data/projects.json';
import ProjectCard from '@/components/ProjectCard';
import PageTransition from '@/components/PageTransition';
import Footer from '@/components/Footer';

export default function WorkPage() {
    return (
        <PageTransition>
            <div className="max-w-6xl mx-auto px-6 py-12 pt-24">
                <div className="space-y-12">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-light">Trabalhos</h1>
                        <p className="text-gray-500 text-lg max-w-2xl">
                            Uma coleção dos meus projetos mais significativos, explorando diferentes técnicas e perspectivas visuais.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </PageTransition>
    );
}
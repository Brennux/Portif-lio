'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import categories from '@/data/categories.json';
import projects from '@/data/projects.json';
import ProjectCard from '@/components/ProjectCard';
import PageTransition from '@/components/PageTransition';

export default function CategoryPage() {
    const params = useParams();
    const category = categories.find(c => c.id === params.category);
    const categoryProjects = projects.filter(p => p.category === params.category);

    if (!category) {
        return (
            <PageTransition>
                <div className="max-w-6xl mx-auto px-6 py-12 text-center">
                    <h1 className="text-2xl font-light mb-4">Categoria não encontrada</h1>
                    <Link href="/archive" className="text-gray-500 hover:text-black transition-colors">
                        ← Voltar ao arquivo
                    </Link>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="max-w-6xl mx-auto px-6 py-12 pt-20">
                <div className="space-y-12">
                    <div className="space-y-6">
                        <Link
                            href="/archive"
                            className="inline-flex items-center text-sm text-gray-500 hover:text-black transition-colors"
                        >
                            ← Voltar ao arquivo
                        </Link>

                        <div className="space-y-4">
                            <h1 className="text-4xl font-light">{category.title}</h1>
                            <p className="text-lg text-gray-600">{category.description}</p>
                        </div>
                    </div>

                    {categoryProjects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {categoryProjects.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-gray-500">Nenhum projeto encontrado nesta categoria.</p>
                        </div>
                    )}
                </div>
            </div>
        </PageTransition>
    );
}
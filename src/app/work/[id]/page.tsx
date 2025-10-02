'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import projects from '@/data/projects.json';
import Gallery from '@/components/Gallery';
import PageTransition from '@/components/PageTransition';

export default function ProjectPage() {
    const params = useParams();
    const project = projects.find(p => p.id === params.id);

    if (!project) {
        return (
            <PageTransition>
                <div className="max-w-6xl mx-auto px-6 py-12 text-center">
                    <h1 className="text-2xl font-light mb-4">Projeto não encontrado</h1>
                    <Link href="/work" className="text-gray-500 hover:text-black transition-colors">
                        ← Voltar aos trabalhos
                    </Link>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="max-w-4xl mx-auto px-6 py-12 pt-20">
                <div className="space-y-12">
                    {/* Header */}
                    <div className="space-y-6">
                        <Link
                            href="/work"
                            className="inline-flex items-center text-sm text-gray-500 hover:text-black transition-colors"
                        >
                            ← Voltar aos trabalhos
                        </Link>

                        <div className="space-y-4">
                            <h1 className="text-4xl font-light">{project.title}</h1>
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <p className="text-lg text-gray-600">{project.description}</p>
                                <span className="text-sm text-gray-400">{project.year}</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery */}
                    <Gallery images={project.images} title={project.title} />
                </div>
            </div>
        </PageTransition>
    );
}
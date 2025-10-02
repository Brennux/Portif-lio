'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Project {
    id: string;
    title: string;
    description: string;
    category: string;
    featured: boolean;
    coverImage: string;
    year: string;
}

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer"
        >
            <Link href={`/work/${project.id}`}>
                <div className="relative aspect-[4/3] mb-4 overflow-hidden bg-gray-100">
                    {/* Placeholder para imagem - substitua por Image component quando tiver imagens reais */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Imagem do Projeto</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-start">
                        <h3 className="text-lg font-light text-black group-hover:text-gray-600 transition-colors">
                            {project.title}
                        </h3>
                        <span className="text-sm text-gray-400">{project.year}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                        {project.description}
                    </p>
                </div>
            </Link>
        </motion.div>
    );
}
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import categories from '@/data/categories.json';
import PageTransition from '@/components/PageTransition';
import Footer from '@/components/Footer';

export default function ArchivePage() {
    return (
        <PageTransition>
            <div className="max-w-6xl mx-auto px-6 py-12 pt-20">
                <div className="space-y-12">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-light">Arquivo</h1>
                        <p className="text-gray-500 text-lg max-w-2xl">
                            Explore meu trabalho organizado por categorias e temas.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <Link href={`/archive/${category.id}`}>
                                    <div className="space-y-4">
                                        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                <span className="text-gray-400 text-sm">{category.title}</span>
                                            </div>
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between items-start">
                                                <h2 className="text-xl font-light text-black group-hover:text-gray-600 transition-colors">
                                                    {category.title}
                                                </h2>
                                                <span className="text-sm text-gray-400">{category.count} itens</span>
                                            </div>
                                            <p className="text-sm text-gray-500 leading-relaxed">
                                                {category.description}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </PageTransition>
    );
}
'use client';

import { motion } from 'framer-motion';
import personalData from '@/data/personal.json';
import PageTransition from '@/components/PageTransition';

export default function AboutPage() {
    return (
        <PageTransition>
            <div className="max-w-4xl mx-auto px-6 py-12 pt-20">
                <div className="space-y-16">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-light">Sobre</h1>
                        <p className="text-gray-500 text-lg">
                            Conheça um pouco mais sobre minha jornada e paixão pela fotografia.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <h2 className="text-2xl font-light">{personalData.name}</h2>
                                <p className="text-gray-600">{personalData.title}</p>
                                <p className="text-gray-500 text-sm">{personalData.location}</p>
                            </div>

                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                <p>{personalData.bio}</p>

                                <p>
                                    Minha abordagem se concentra na simplicidade e na essência, buscando sempre
                                    capturar momentos autênticos que contem histórias únicas. Cada projeto é uma
                                    oportunidade de explorar novas perspectivas e técnicas.
                                </p>

                                <p>
                                    Quando não estou fotografando, gosto de explorar exposições de arte,
                                    viajar em busca de novas inspirações e experimentar com diferentes
                                    formas de expressão visual.
                                </p>
                            </div>

                            <div className="pt-4">
                                <h3 className="text-lg font-light mb-3">Contato</h3>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <p>{personalData.email}</p>
                                    <div className="flex space-x-4 pt-2">
                                        {Object.entries(personalData.social).map(([platform, url]) => (
                                            <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-500 hover:text-black transition-colors capitalize"
                                            >
                                                {platform}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative aspect-[3/4] bg-gray-100 overflow-hidden"
                        >
                            {/* Placeholder para foto pessoal */}
                            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                <span className="text-gray-400">Sua Foto Pessoal Aqui</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
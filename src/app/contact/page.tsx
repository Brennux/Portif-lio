'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import personalData from '@/data/personal.json';
import PageTransition from '@/components/PageTransition';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aqui você pode integrar com um serviço de email como Emailjs, Formspree, etc.
        console.log('Form submitted:', formData);
        alert('Mensagem enviada! Entrarei em contato em breve.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <PageTransition>
            <div className="max-w-4xl mx-auto px-6 py-12 pt-20">
                <div className="space-y-16">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-light">Contato</h1>
                        <p className="text-gray-500 text-lg">
                            Vamos conversar sobre seu próximo projeto ou colaboração.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div className="space-y-6">
                                <h2 className="text-2xl font-light">Vamos trabalhar juntos</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    Estou sempre interessado em novos projetos e colaborações.
                                    Se você tem uma ideia em mente ou apenas quer conversar sobre fotografia,
                                    não hesite em entrar em contato.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-lg font-light mb-2">Email</h3>
                                    <a
                                        href={`mailto:${personalData.email}`}
                                        className="text-gray-600 hover:text-black transition-colors"
                                    >
                                        {personalData.email}
                                    </a>
                                </div>

                                <div>
                                    <h3 className="text-lg font-light mb-2">Localização</h3>
                                    <p className="text-gray-600">{personalData.location}</p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-light mb-2">Redes Sociais</h3>
                                    <div className="flex space-x-4">
                                        {Object.entries(personalData.social).map(([platform, url]) => (
                                            <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-600 hover:text-black transition-colors capitalize"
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
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-light text-gray-700 mb-2">
                                        Nome *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-0 py-3 border-0 border-b border-gray-300 focus:border-black focus:ring-0 focus:outline-none bg-transparent transition-colors"
                                        placeholder="Seu nome completo"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-light text-gray-700 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-0 py-3 border-0 border-b border-gray-300 focus:border-black focus:ring-0 focus:outline-none bg-transparent transition-colors"
                                        placeholder="seu@email.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-light text-gray-700 mb-2">
                                        Mensagem *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-0 py-3 border-0 border-b border-gray-300 focus:border-black focus:ring-0 focus:outline-none bg-transparent transition-colors resize-none"
                                        placeholder="Conte-me sobre seu projeto ou ideia..."
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full border border-black px-8 py-3 text-sm font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
                                    >
                                        Enviar Mensagem
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
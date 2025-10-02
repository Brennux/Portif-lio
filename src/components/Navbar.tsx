'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';
import personalData from '@/data/personal.json';

const navItems = [
    { name: 'Índice', href: '/' },
    { name: 'Trabalhar', href: '/work' },
    { name: 'Arquivo', href: '/archive' },
    { name: 'Contato', href: '/contact' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        // Aqui você pode implementar a lógica do tema escuro
        document.documentElement.classList.toggle('dark');
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50"
            style={{
                backgroundColor: '#f5f5f5',
                padding: '16px 48px',
                borderBottom: '1px solid #e5e5e5'
            }}
        >
            <div className="flex justify-between items-start w-full" style={{ fontSize: '15px', color: '#333' }}>
                {/* Nome e Profissão - Esquerda */}
                <div style={{ lineHeight: '1.4' }}>
                    <div style={{ fontWeight: '800', color: '#666', marginBottom: '2px' }}>{personalData.name}:</div>
                    <div style={{ fontWeight: '700', color: '#000' }}>{personalData.title}</div>
                </div>

                {/* Localização - Centro */}
                <div style={{ lineHeight: '1.4', textAlign: 'left' }}>
                    <div style={{ fontWeight: '800', color: '#666', marginBottom: '2px' }}>Localização:</div>
                    <div style={{ fontWeight: '700', color: '#000' }}>
                        {personalData.location} (
                        {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        )
                    </div>
                </div>

                {/* Navegação - Centro-Direita */}
                <div style={{ lineHeight: '1.4', textAlign: 'left' }}>
                    <div style={{ fontWeight: '800', color: '#666', marginBottom: '2px' }}>Navegação:</div>
                    <div style={{ fontWeight: '700' }}>
                        {navItems.map((item, index) => (
                            <span key={item.name}>
                                <Link
                                    href={item.href}
                                    style={{
                                        fontWeight: pathname === item.href ? '600' : '400',
                                        color: pathname === item.href ? '#000' : '#333',
                                        textDecoration: 'none'
                                    }}
                                    className="hover:font-semibold transition-all duration-200"
                                >
                                    {item.name}
                                </Link>
                                {index < navItems.length - 1 && <span style={{ color: '#666' }}>, </span>}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Tema - Direita */}
                <div style={{ lineHeight: '1.4', textAlign: 'left' }}>
                    <div style={{ fontWeight: '800', color: '#666', marginBottom: '2px' }}>Tema:</div>
                    <div style={{ fontWeight: '700' }}>
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                fontWeight: isDarkMode ? '600' : '400',
                                color: isDarkMode ? '#000' : '#333',
                                cursor: 'pointer',
                                fontSize: 'inherit'
                            }}
                            className="hover:font-semibold transition-all duration-200"
                        >
                            Modo escuro
                        </button>
                        <span style={{ color: '#666' }}>, </span>
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                fontWeight: !isDarkMode ? '600' : '400',
                                color: !isDarkMode ? '#000' : '#333',
                                cursor: 'pointer',
                                fontSize: 'inherit'
                            }}
                            className="hover:font-semibold transition-all duration-200"
                        >
                            Modo claro
                        </button>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}
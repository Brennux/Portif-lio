
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import personalData from '@/data/personal.json';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-100 relative overflow-hidden">
        {/* Botão W. no canto direito */}
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40">
          <Link
            href="/work"
            className="bg-red-600 hover:bg-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg"
          >
            <span className="text-lg font-medium">W.</span>
          </Link>
        </div>

        {/* Foto de Perfil */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-[20vh] left-1/2 -translate-x-1/2"
          style={{
            filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.15))'
          }}
        >
          <div className="w-70 h-90 bg-white p-4 shadow-2xl">
            <div className="w-full h-full relative overflow-hidden">
              <Image
                src="/images/perfil.jpeg"
                alt={personalData.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 320px"
                priority
              />
              {/* Degradê sutil nas bordas */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Degradê superior */}
                <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-black/10 to-transparent"></div>
                {/* Degradê inferior */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/15 to-transparent"></div>
                {/* Degradê lateral esquerdo */}
                <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/8 to-transparent"></div>
                {/* Degradê lateral direito */}
                <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-black/8 to-transparent"></div>
                {/* Vinheta sutil geral */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Nome */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute left-[1.39vw] right-[1.39vw] bottom-[5vh] font-light text-center leading-[0.9] overflow-hidden will-change-transform"
          style={{
            fontFamily: 'Times, "Times New Roman", Georgia, serif',
            fontSize: '12vw',
            letterSpacing: '-0.2vw',
            fontWeight: '300'
          }}
        >
          {(() => {
            const nameParts = personalData.name.split('  ');
            return (
              <span className="flex justify-center items-center space-x-4">
                <span>{nameParts[0]}</span>
                {nameParts.length > 1 && (
                  <span className="font-extralight">{nameParts.slice(1).join(' ')}</span>
                )}
              </span>
            );
          })()}
        </motion.h1>

        {/* Indicador de scroll (opcional) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
        </motion.div>
      </div>
    </PageTransition>
  );
}

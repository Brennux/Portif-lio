'use client';

import { motion } from 'framer-motion';

interface GalleryProps {
    images: string[];
    title: string;
}

export default function Gallery({ images, title }: GalleryProps) {
    return (
        <div className="space-y-8">
            {images.map((image, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative aspect-[4/3] overflow-hidden bg-gray-100"
                >
                    {/* Placeholder para imagem - substitua por Image component quando tiver imagens reais */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">{title} - Imagem {index + 1}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
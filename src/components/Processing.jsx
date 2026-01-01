import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const messages = [
    "🔄 Compilando dados biométricos...",
    "🧬 Analisando tipo de fibra muscular predominante...",
    "📉 Identificando gargalos de performance...",
    "📐 Gerando Periodização Personalizada [MÉTODO DETECTADO]..."
];

export default function Processing({ onComplete }) {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const messageInterval = setInterval(() => {
            setMessageIndex(prev => {
                if (prev < messages.length - 1) return prev + 1;
                return prev;
            });
        }, 1200);

        const completeTimer = setTimeout(() => {
            clearInterval(messageInterval);
            onComplete();
        }, 5000);

        return () => {
            clearInterval(messageInterval);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
            <div className="max-w-md w-full flex flex-col items-center gap-8">
                {/* Pulsing Icon */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center shadow-lg"
                >
                    <Activity className="w-10 h-10 text-white" />
                </motion.div>

                {/* Messages */}
                <div className="w-full flex flex-col gap-3">
                    {messages.slice(0, messageIndex + 1).map((message, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`text-center text-sm md:text-base ${index === messageIndex ? 'text-brand-black font-semibold' : 'text-gray-500'
                                }`}
                        >
                            {message}
                        </motion.div>
                    ))}
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-brand-green"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear" }}
                    />
                </div>

                <p className="text-xs text-gray-400 uppercase tracking-wider">
                    Análise em Progresso
                </p>
            </div>
        </div>
    );
}

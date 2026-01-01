import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export default function LandingPage({ onStart }) {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl flex flex-col items-center gap-6"
            >
                {/* Icon Badge */}
                <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
                    <Activity className="w-4 h-4 text-brand-red" />
                    <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Análise de Performance
                    </span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl md:text-6xl font-extrabold text-brand-black leading-tight">
                    Sua força no tatame <span className="text-brand-red">não condiz</span> com sua técnica?
                </h1>

                {/* Divider */}
                <div className="w-24 h-1 bg-brand-red rounded-full"></div>

                {/* Subheadline */}
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
                    Responda a 15 perguntas e receba acesso ao aplicativo para treinos de aumento de Força personalizado baseado no seu biotipo e rotina.
                </p>

                {/* CTA Button */}
                <motion.button
                    onClick={onStart}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 bg-brand-green text-white text-lg font-bold py-4 px-12 rounded-xl shadow-lg hover:bg-green-700 transition-all duration-300 uppercase tracking-wide"
                >
                    Iniciar Análise Tática
                </motion.button>

                {/* Trust Indicators */}
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Baseado em Ciência</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Personalizado para Você</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Resultados em 4 Semanas</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

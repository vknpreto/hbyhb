import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';

export default function SalesPage({ score }) {
    const [showButton, setShowButton] = useState(false);
    const isGym = score > 0;

    useEffect(() => {
        const timer = setTimeout(() => setShowButton(true), 3000);
        return () => clearTimeout(timer);
    }, []);

    const content = isGym ? {
        headline: "Pare de treinar como Fisiculturista.",
        subheadline: "Transforme seus Músculos em Pressão de Combate.",
        description: "Você já tem a força, mas ela não transfere para a luta. Descubra como ajustar suas séries na academia para ganhar Gás Infinito e Pegada de Aço.",
        protocol: "PROTOCOLO GYM-BASED",
        buttonText: "ACESSAR PROTOCOLO GYM + APP",
        theme: "gym"
    } : {
        headline: "A Mentira da Academia:",
        subheadline: "Você não precisa de máquinas para ter Força Sobre-Humana.",
        description: "Descubra como usar a 'Gravidade Isométrica' na sua sala para desenvolver uma base que nem os caras mais pesados conseguem mover.",
        protocol: "PROTOCOLO HOME-BASED",
        buttonText: "ACESSAR PROTOCOLO HOME + APP",
        theme: "home"
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 py-12">

                {/* Alert Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-full mb-8 mx-auto block w-fit"
                >
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-semibold">Análise Completa • Protocolo Gerado</span>
                </motion.div>

                {/* Main Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold text-brand-black leading-tight mb-4">
                        {content.headline}
                    </h1>
                    <h2 className="text-2xl md:text-4xl font-bold text-brand-red mb-6">
                        {content.subheadline}
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        {content.description}
                    </p>
                </motion.div>

                {/* VSL Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-full aspect-video bg-gray-900 rounded-xl shadow-2xl mb-8 overflow-hidden relative group"
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                            <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1"></div>
                        </div>
                    </div>
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                        <p className="text-white text-sm font-semibold bg-black/50 inline-block px-4 py-2 rounded">
                            ▶ Assista o Protocolo Completo
                        </p>
                    </div>
                </motion.div>

                {/* CTA Button */}
                {showButton && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <button className="w-full max-w-2xl bg-brand-green hover:bg-green-700 text-white text-xl md:text-2xl font-black py-6 px-8 rounded-xl shadow-2xl transition-all duration-300 uppercase mb-4">
                            {content.buttonText}
                        </button>
                        <div className="flex justify-center gap-6 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                                <Shield className="w-4 h-4" /> Compra Segura
                            </span>
                            <span className="flex items-center gap-1">
                                <Zap className="w-4 h-4" /> Acesso Imediato
                            </span>
                            <span className="flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" /> 7 Dias de Garantia
                            </span>
                        </div>
                    </motion.div>
                )}

                {/* Benefits Section */}
                <div className="bg-gray-50 rounded-xl p-8 mb-12 border border-gray-200">
                    <h3 className="text-2xl font-bold text-brand-black mb-6 text-center">
                        O que você vai receber:
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-brand-black mb-1">Acesso ao App com IA</h4>
                                <p className="text-gray-600 text-sm">Sistema inteligente que adapta treinos baseado no seu feedback diário</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-brand-black mb-1">{content.protocol}</h4>
                                <p className="text-gray-600 text-sm">Periodização completa personalizada para seu perfil</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-brand-black mb-1">Guia de Nutrição</h4>
                                <p className="text-gray-600 text-sm">Estratégias alimentares para maximizar força e recuperação</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-brand-black mb-1">Suporte Técnico</h4>
                                <p className="text-gray-600 text-sm">Tire dúvidas sobre execução e progressão</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Proof */}
                <div className="mb-12">
                    <h3 className="text-xl font-bold text-brand-black mb-6 text-center">
                        Resultados Reais de Atletas
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                                <div>
                                    <p className="font-bold text-brand-black">Carlos M.</p>
                                    <p className="text-sm text-gray-500">Faixa Roxa • 32 anos</p>
                                </div>
                            </div>
                            <p className="text-gray-700 italic">
                                "{isGym ? 'Minha pegada ficou absurda. Agora eu controlo a luta do início ao fim.' : 'Não acreditava que dava pra ficar forte sem academia. Minha base triplicou.'}"
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                                <div>
                                    <p className="font-bold text-brand-black">Rafael S.</p>
                                    <p className="text-sm text-gray-500">Faixa Azul • 28 anos</p>
                                </div>
                            </div>
                            <p className="text-gray-700 italic">
                                "O app é sensacional. Adapta automaticamente quando estou cansado do treino."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                {showButton && (
                    <div className="text-center">
                        <button className="w-full max-w-2xl bg-brand-red hover:bg-red-700 text-white text-xl md:text-2xl font-black py-6 px-8 rounded-xl shadow-2xl transition-all duration-300 uppercase">
                            GARANTIR MINHA VAGA AGORA
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

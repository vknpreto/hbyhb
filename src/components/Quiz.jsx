import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';

// ... (questions array remains the same) ...
const questions = [
    {
        id: 1,
        text: "Qual faixa você está neste momento?",
        options: [
            { text: "⬜ Branca (Em fase de sobrevivência)", score: 0 },
            { text: "🟦 Azul (Técnica ok, mas falta força)", score: 0 },
            { text: "🟪 Roxa (Já tenho jogo definido)", score: 0 },
            { text: "🟫⬛ Marrom ou Preta (Alta performance)", score: 0 }
        ]
    },
    {
        id: 2,
        text: "Qual o seu pior pesadelo em um treino difícil?",
        options: [
            { text: "⛽ Acabar o gás e virar boneco de pano", score: 0 },
            { text: "🧱 Fazer força e o oponente nem se mexer (Sinto ele pesado)", score: 0 },
            { text: "🤕 Sentir o ombro ou joelho estalar numa defesa", score: 0 },
            { text: "🧶 Minha pegada abrir sozinha por exaustão", score: 0 }
        ]
    },
    {
        id: 3,
        text: "Como é sua rotina de fortalecimento hoje?",
        options: [
            { text: "🏋️‍♂️ Treino musculação pesada (3x a 5x na semana)", score: 1 },
            { text: "🤸‍♂️ Faço funcionais/calistenia em casa ou no parque", score: -1 },
            { text: "🥋 Só treino Jiu-Jitsu, nada mais", score: -1 },
            { text: "🤷‍♂️ Pago academia mas vou muito pouco", score: 1 }
        ]
    },
    {
        id: 4,
        text: "O que você sente quando luta com alguém mais pesado que você?",
        options: [
            { text: "🥞 Sou amassado e fico preso embaixo", score: 0 },
            { text: "🌪️ Consigo me mexer, mas gasto energia dobrada", score: 0 },
            { text: "🛡️ Consigo defender, mas não consigo atacar/raspar", score: 0 },
            { text: "🐂 Eu geralmente sou o mais forte, não sinto problema", score: 0 }
        ]
    },
    {
        id: 5,
        text: "Se você pudesse escolher uma 'Arma Física' para ganhar agora:",
        options: [
            { text: "🦀 Pegada de Alicate (Ninguém estoura seu grip)", score: 0 },
            { text: "🚀 Explosão de Wrestler (Derrubar qualquer um)", score: 0 },
            { text: "🧱 Base Imóvel (Ninguém te raspa)", score: 0 },
            { text: "🔋 Gás Infinito (Lutar 10 rounds sem cansar)", score: 0 }
        ]
    },
    {
        id: 6,
        text: "Sobre o local de treino: O que é REALIDADE para você hoje?",
        options: [
            { text: "🏢 Tenho acesso fácil a uma academia completa", score: 1 },
            { text: "🏠 Prefiro treinar em casa para economizar tempo", score: -1 },
            { text: "🛑 Não gosto de ambiente de academia, me sinto deslocado", score: -1 },
            { text: "⚖️ Tenho alguns pesos livres em casa (Halteres/Kettlebell)", score: 1 }
        ]
    },
    {
        id: 7,
        text: "Qual parte do corpo te deixa na mão primeiro?",
        options: [
            { text: "💪 Antebraços (Travam e incham)", score: 0 },
            { text: "🫁 Pulmão (Fico ofegante rápido)", score: 0 },
            { text: "🦵 Pernas (Ficam pesadas na guarda)", score: 0 },
            { text: "🦴 Lombar (Dói quando faço força)", score: 0 }
        ]
    },
    {
        id: 8,
        text: "Você sente que seu treino atual de musculação atrapalha sua flexibilidade?",
        options: [
            { text: "🤖 Sim, me sinto \"duro\" e travado no tatame", score: 0 },
            { text: "🏃‍♂️ Não, me sinto bem solto", score: 0 },
            { text: "🤕 Às vezes sinto dores nas articulações", score: 0 },
            { text: "❌ Não faço musculação ainda", score: 0 }
        ]
    },
    {
        id: 9,
        text: "Qual é o seu objetivo principal COMPETITIVO?",
        options: [
            { text: "🥇 Ouro (Quero ganhar campeonatos)", score: 0 },
            { text: "🥋 Graduação (Quero pegar a próxima faixa logo)", score: 0 },
            { text: "🦁 Respeito (Quero ser o 'Leão de Treino' da academia)", score: 0 },
            { text: "🛡️ Segurança (Quero saber me defender na rua)", score: 0 }
        ]
    },
    {
        id: 10,
        text: "Quanto tempo você tem para dedicar a esse treino extra (sem contar o JJ)?",
        options: [
            { text: "⏱️ 20 a 30 minutos (Express)", score: 0 },
            { text: "🕐 45 minutos a 1 hora (Standard)", score: 0 },
            { text: "⚡ Tenho pouco tempo, preciso de algo intenso", score: 0 },
            { text: "📅 Só tenho tempo nos finais de semana", score: 0 }
        ]
    },
    {
        id: 11,
        text: "Você já perdeu uma posição ganha por falta de isometria (força parada)?",
        options: [
            { text: "🤬 Sim, várias vezes. Dá muita raiva", score: 0 },
            { text: "🤔 Algumas vezes", score: 0 },
            { text: "🙅‍♂️ Raramente", score: 0 },
            { text: "🤥 Não sei o que é isometria", score: 0 }
        ]
    },
    {
        id: 12,
        text: "O que você prefere em um treino físico?",
        options: [
            { text: "💣 Cargas altas e poucas repetições (Força Bruta)", score: 1 },
            { text: "🌊 Movimento constante e peso do corpo (Flow)", score: -1 },
            { text: "🔥 Circuitos metabólicos para queimar gordura", score: 0 },
            { text: "📐 O que for cientificamente melhor para o Jiu-Jitsu", score: 0 }
        ]
    },
    {
        id: 13,
        text: "Você está disposto a seguir uma dieta simples sugerida pela IA?",
        options: [
            { text: "🥩 Sim, foco total na performance", score: 0 },
            { text: "🥗 Tento, mas dou umas escapadas", score: 0 },
            { text: "🍔 Não, quero focar só no treino", score: 0 },
            { text: "💊 Prefiro focar em suplementos", score: 0 }
        ]
    },
    {
        id: 14,
        text: "Imagine a seguinte cena: Campeonato, final, 30 segundos restantes, empate. Você precisa explodir. Você confia no seu corpo?",
        options: [
            { text: "😰 Não, provavelmente eu já estaria morto de cansaço", score: 0 },
            { text: "🤞 Talvez, dependeria da sorte", score: 0 },
            { text: "🔥 Sim, eu tenho o tanque cheio", score: 0 },
            { text: "🧠 Eu usaria a técnica, não a força", score: 0 }
        ]
    },
    {
        id: 15,
        text: "O contrato final: Se te entregarmos um plano validado, você vai fazer ou vai dar desculpas?",
        options: [
            { text: "✍️ VOU SEGUIR O PLANO", score: 0 },
            { text: "👀 Vou dar uma olhada", score: 0 },
            { text: "🏳️ Talvez comece semana que vem", score: 0 },
            { text: "📉 Não sei se consigo", score: 0 }
        ]
    }
];

// Function to highlight keywords in questions
const renderQuestionWithHighlights = (text) => {
    const keywords = ['pior pesadelo', 'REALIDADE', 'COMPETITIVO', 'Arma Física', 'contrato final', 'isometria', 'Campeonato', 'explodir'];
    let parts = [text];

    keywords.forEach(keyword => {
        parts = parts.flatMap(part => {
            if (typeof part === 'string') {
                const regex = new RegExp(`(${keyword})`, 'gi');
                return part.split(regex).map((segment, i) =>
                    regex.test(segment) ? <span key={i} className="text-brand-red font-extrabold border-b-2 border-brand-red/20">{segment}</span> : segment
                );
            }
            return part;
        });
    });

    return parts;
};

export default function Quiz({ onFinish }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [gymScore, setGymScore] = useState(0);

    const handleAnswer = (optionScore) => {
        const newScore = gymScore + optionScore;
        setGymScore(newScore);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            onFinish(newScore);
        }
    };

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Professional Header with Progress */}
            <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-30">
                <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-center">
                    <span className="text-xl font-extrabold text-gray-900 tracking-tight">PROTOCOLO <span className="text-brand-red">BJJ</span></span>
                </div>
                {/* Full Width Progress Bar */}
                <div className="w-full h-1.5 bg-gray-100">
                    <motion.div
                        className="h-full bg-brand-green shadow-[0_0_10px_rgba(46,125,50,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col justify-start pt-10 pb-8">
                <div className="max-w-2xl mx-auto px-4 w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={questions[currentQuestion].id}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="w-full"
                        >
                            {/* Question Card */}
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 leading-tight tracking-tight text-center">
                                {renderQuestionWithHighlights(questions[currentQuestion].text)}
                            </h2>

                            {/* Options Grid */}
                            <div className="grid gap-3">
                                {questions[currentQuestion].options.map((option, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.01, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleAnswer(option.score)}
                                        className="group relative w-full text-left p-0 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-green/50 hover:ring-1 hover:ring-brand-green/20 transition-all duration-200 overflow-hidden"
                                    >
                                        <div className="p-5 flex items-center gap-5">
                                            {/* Custom Radio Indicator */}
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-brand-green group-hover:scale-110 transition-all duration-200 flex items-center justify-center">
                                                <div className="w-2.5 h-2.5 rounded-full bg-brand-green opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                            </div>

                                            {/* Text */}
                                            <div className="flex-1">
                                                <span className="text-lg text-gray-700 font-medium group-hover:text-gray-900 transition-colors">
                                                    {option.text}
                                                </span>
                                            </div>

                                            {/* Arrow Icon on Hover */}
                                            <ChevronRight className="w-5 h-5 text-gray-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-brand-green transition-all duration-200" />
                                        </div>

                                        {/* Bottom Progress Line on Hover */}
                                        <div className="absolute bottom-0 left-0 h-0.5 bg-brand-green w-0 group-hover:w-full transition-all duration-500 ease-out" />
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Footer Trust */}
            <div className="py-6 text-center">
                <p className="text-xs text-gray-400 font-medium flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    ANÁLISE BIOMÉTRICA EM TEMPO REAL
                </p>
            </div>
        </div>
    );
}

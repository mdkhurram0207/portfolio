import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center pt-32 pb-20 relative overflow-hidden">

            {/* Spotlight Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/20 blur-[120px] rounded-full opacity-50 pointer-events-none"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            <div className="container-custom relative z-10 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-accent mb-8"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    Available for New Opportunities
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
                >
                    AI Quality <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Evaluation Specialist.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-xl text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    I'm <strong className="text-white">Mohammad Khurram</strong>, an AI Quality Evaluation Specialist. AI Safety Evaluator | RLHF Evaluator | Prompt Evaluation | Hindi AI Specialist | Data Annotation Expert. Experienced in evaluating large language models, AI-generated content, multilingual datasets, and safety-focused AI systems.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex justify-center gap-4 mb-20"
                >
                    <a href="#work" className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                        View Projects
                    </a>
                    <a href="#contact" className="px-8 py-3 bg-[#151922] text-white border border-white/10 rounded-full hover:bg-[#1a1f2b] transition-colors">
                        Contact Me
                    </a>
                </motion.div>

                {/* Wide Console Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="relative mx-auto max-w-4xl"
                >
                    <div className="rounded-xl border border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl overflow-hidden shadow-2xl">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0f1115]">
                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                            <div className="ml-4 text-[10px] font-mono text-secondary">ai-evaluation@portfolio:~</div>
                        </div>
                        <div className="p-6 font-mono text-xs text-left text-gray-400 space-y-2 h-[200px] overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]/90 z-10"></div>
                            <p><span className="text-green-400">➜</span> <span className="text-blue-400">~</span> initializing evaluation workflow...</p>
                            <p className="text-gray-500">Loading modules: rlhf, prompt-evaluation, multilingual-quality</p>
                            <p><span className="text-green-400">✔</span> Safety review rubric ........... <span className="text-green-500">Ready</span></p>
                            <p><span className="text-green-400">✔</span> Dataset validation ............. <span className="text-green-500">Synced</span></p>
                            <p><span className="text-green-400">➜</span> <span className="text-blue-400">~</span> reviewing LLM response batch...</p>
                            <p className="text-gray-500">Assessing factuality, reasoning, and instruction following...</p>
                            <p className="pl-4 text-gray-600">|-- Preference Ranking: CALIBRATED</p>
                            <p className="pl-4 text-gray-600">|-- Hindi Quality Review: ACTIVE</p>
                            <p><span className="text-green-400">➜</span> <span className="text-blue-400">~</span> system status: <span className="text-accent animate-pulse">OPERATIONAL</span></p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};


export default Hero;

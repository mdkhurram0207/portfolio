import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Server, Workflow } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <Brain className="text-accent" size={24} />,
            title: "AI Quality Evaluation",
            desc: "Evaluating large language model outputs for factual accuracy, reasoning, instruction following, and response quality."
        },
        {
            icon: <Server className="text-accent" size={24} />,
            title: "Safety & Localization",
            desc: "Supporting AI safety, Hindi language evaluation, cultural appropriateness, and multilingual localization quality."
        },
        {
            icon: <Workflow className="text-accent" size={24} />,
            title: "Annotation Quality",
            desc: "Validating multimodal datasets and annotation quality across image, video, audio, and text data."
        }
    ];

    return (
        <section className="py-24 relative z-10">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">About</h2>
                    <p className="text-secondary max-w-2xl mx-auto text-lg">
                        AI Quality Evaluation Specialist with 2+ years of experience evaluating large language models, AI-generated content, multilingual datasets, and safety-focused AI systems. Experienced in RLHF, prompt evaluation, preference ranking, instruction following, AI safety, and multimodal annotation.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {features.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative p-8 rounded-2xl bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/5 overflow-hidden hover:border-accent/20 transition-all hover:bg-[#0f1115]"
                        >
                            {/* Hover Spotlight */}
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-[#151922] rounded-xl flex items-center justify-center mb-6 border border-white/5 group-hover:border-accent/20 transition-colors shadow-lg shadow-black/50">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">{item.title}</h3>
                                <p className="text-secondary leading-relaxed">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

import React from 'react';
import { motion } from 'framer-motion';

const ExperienceItem = ({ version, date, company, role, items, isLatest }) => (
    <div className="relative border-l border-white/10 ml-3 pl-8 pb-12 last:pb-0 group">
        <div className={`absolute -left-[5px] top-0 w-[9px] h-[9px] rounded-full border-2 ${isLatest ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-[#151922] border-white/20 group-hover:border-accent transition-colors'}`}></div>

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 mb-4">
            <div className="flex items-center gap-3">
                <span className={`font-mono text-xs px-2 py-0.5 rounded ${isLatest ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-white/5 text-secondary border border-white/5'}`}>
                    {version}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{company}</h3>
            </div>
            <div className="flex items-center gap-3 text-sm text-secondary">
                <span>{role}</span>
                <span className="w-1 h-1 rounded-full bg-white/20"></span>
                <span className="font-mono text-xs opacity-70">{date}</span>
            </div>
        </div>

        <ul className="space-y-2">
            {items.map((item, i) => (
                <li key={i} className="text-secondary/80 text-sm pl-4 relative before:absolute before:left-0 before:top-2 before:w-1 before:h-1 before:bg-white/10 before:rounded-full hover:text-secondary transition-colors">
                    {item}
                </li>
            ))}
        </ul>
    </div>
);

const Experience = () => {
    return (
        <section id="experience" className="py-24 relative">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">Experience</h2>
                    <div className="h-1 w-20 bg-accent mx-auto rounded-full opacity-50"></div>
                </motion.div>

                <div className="pl-2">
                    <ExperienceItem
                        version="2024 - Present"
                        date="2024 - Present"
                        company="Mindrift | Toloka"
                        role="AI Quality Evaluation Specialist"
                        isLatest={true}
                        items={[
                            "Evaluate AI-generated responses for factual accuracy, reasoning, and instruction following.",
                            "Perform RLHF evaluation and preference ranking across multilingual AI outputs.",
                            "Validate datasets, identify annotation inconsistencies, and improve model quality through structured feedback.",
                            "Maintain high evaluation accuracy and productivity while following detailed quality guidelines."
                        ]}
                    />
                    <ExperienceItem
                        version="2025 - 2026"
                        date="May 2025 to August 2026"
                        company="Mercor"
                        role="Geology AI Red-Teaming Specialist"
                        items={[
                            "Designed multi-step problems in mineralogy, petrology, geomorphology, stratigraphy and structural geology to expose reasoning failures in AI models.",
                            "Checked the models' geological interpretations, terms and assumptions against credible references.",
                            "Developed scoring criteria and structured feedback on scientific accuracy and logical consistency."
                        ]}
                    />
                    <ExperienceItem
                        version="2026"
                        date="January 2026 to August 2026"
                        company="RWS"
                        role="AI Data Quality and Annotation Specialist"
                        items={[
                            "Evaluated labels on scientific images, diagrams and text, including geology material.",
                            "Used geological knowledge to identify recurring model errors, edge cases and unclear labelling rules."
                        ]}
                    />
                    <ExperienceItem
                        version="Contract"
                        date="Remote"
                        company="Handshake AI Fellowship"
                        role="AI Trainer, Geology and Remote Sensing Expert"
                        items={[
                            "Designed image-based questions in geology and remote sensing to expose errors in AI models.",
                            "Noted where models misread the image or reasoned wrongly, and wrote step-by-step correct answers."
                        ]}
                    />
                    <ExperienceItem
                        version="2026"
                        date="2026"
                        company="Mercor"
                        role="Hindi AI Safety Evaluator"
                        items={[
                            "Evaluate Hindi AI responses for safety, policy compliance, grammar, and linguistic quality.",
                            "Verify factual correctness and cultural appropriateness across Hindi-language model outputs.",
                            "Identify biased or unsafe outputs to improve Hindi language quality for LLMs."
                        ]}
                    />
                    <ExperienceItem
                        version="Multimodal"
                        date="AI Data Projects"
                        company="Mercor | Mindrift | RWS"
                        role="AI Annotation Specialist"
                        items={[
                            "Annotate image, video, audio, and text datasets for AI model training.",
                            "Perform dataset validation, annotation review, and speech validation.",
                            "Apply quality assurance practices to ensure consistent, guideline-compliant annotations."
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

export default Experience;

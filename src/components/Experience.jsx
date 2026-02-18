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
                        version="v4.0.0"
                        date="Dec 2025 - Present"
                        company="Mindrift"
                        role="AI Data Annotator"
                        isLatest={true}
                        items={[
                            "Annotated high-complexity video and text datasets for multi-modal model training.",
                            "Ensured 99% data accuracy by adhering to strict quality guidelines and peer review processes."
                        ]}
                    />
                    <ExperienceItem
                        version="v3.2.0"
                        date="July 2025 - Dec 2025"
                        company="Spotric System"
                        role="System & DevOps intern"
                        items={[
                            "Administered AWS EC2 instances, managing security groups, IAM roles, and scaling policies.",
                            "Diagnosed and resolved critical network issues, reducing downtime by 20% through proactive monitoring.",
                            "Automated repetitive infrastructure tasks using Bash and PowerShell scripts."
                        ]}
                    />
                    <ExperienceItem
                        version="v3.1.0"
                        date="July 2025 - Nov 2025"
                        company="Mercor"
                        role="AI Prompt Engineer"
                        items={[
                            "Designed and automated complex evaluation workflows to benchmark model performance.",
                            "Conducted aggressive Red Teaming operations to expose security vulnerabilities and bias.",
                            "Optimized prompt engineering strategies to enhance model logical reasoning capabilities."
                        ]}
                    />
                    <ExperienceItem
                        version="v2.0.0"
                        date="Nov 2024 - May 2025"
                        company="Outlier AI"
                        role="QA Analyst"
                        items={[
                            "Evaluated over 800+ AI model responses for accuracy, reasoning, and factual correctness.",
                            "Developed comprehensive evaluation rubrics to identify hallucinations and logic failures.",
                            "Identified edge cases in model behavior, contributing to a 15% improvement in safety metrics."
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

export default Experience;

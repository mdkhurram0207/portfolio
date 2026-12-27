
import React from 'react';
import { motion } from 'framer-motion';

const SkillRow = ({ category, skills, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-start gap-4 md:gap-10 py-8 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg px-4"
    >
        <div className="md:w-1/3">
            <h3 className="text-xl font-bold text-white mb-2">{category}</h3>
            <div className="h-0.5 w-12 bg-accent/50 rounded-full"></div>
        </div>

        <div className="md:w-2/3 flex flex-wrap gap-3">
            {skills.map((skill, i) => (
                <span
                    key={i}
                    className="px-4 py-2 bg-[#151922] text-secondary text-sm font-medium rounded-lg border border-white/5 hover:text-white hover:border-accent/30 hover:bg-accent/5 transition-all cursor-default"
                >
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" className="py-32 relative">
            <div className="container-custom max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">Technical Arsenal</h2>
                    <p className="text-secondary max-w-2xl text-lg">
                        Geology, remote sensing, AI evaluation and software skills.
                    </p>
                </motion.div>

                <div className="space-y-2">
                    <SkillRow
                        category="Geology & Remote Sensing"
                        skills={["Structural Geology", "Mineralogy", "Petrology", "Stratigraphy", "Geomorphology", "Image Interpretation", "Lineament Mapping", "Drainage Mapping", "Python (Basic)"]}
                        delay={0}
                    />
                    <SkillRow
                        category="AI Evaluation & Safety"
                        skills={["AI Quality Evaluation", "RLHF", "Prompt Evaluation", "Preference Ranking", "Instruction Following", "Generative AI Evaluation", "LLM Evaluation", "AI Safety", "Hindi Evaluation", "Localization"]}
                        delay={0.1}
                    />
                    <SkillRow
                        category="Annotation & Quality"
                        skills={["Image Annotation", "Video Annotation", "Audio Annotation", "Text Annotation", "Dataset Validation", "Quality Assurance", "Guideline Compliance", "Prompt Engineering"]}
                        delay={0.2}
                    />
                    <SkillRow
                        category="Platforms"
                        skills={["Mercor", "Handshake AI", "Mindrift", "Toloka", "RWS", "Label Studio (Basic)", "CVAT (Basic)"]}
                        delay={0.3}
                    />
                    <SkillRow
                        category="Cloud Infrastructure"
                        skills={["AWS EC2", "AWS IAM", "AWS S3", "VPC", "Kubernetes", "Terraform", "Linux (RHEL/Ubuntu)", "Networking"]}
                        delay={0.4}
                    />
                    <SkillRow
                        category="DevOps & CI/CD"
                        skills={["Docker", "Jenkins", "GitHub Actions", "Git", "Nginx", "Bash Scripting", "PowerShell", "Ansible"]}
                        delay={0.5}
                    />
                    <SkillRow
                        category="Full Stack Development"
                        skills={["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST APIs", "Three.js", "Framer Motion"]}
                        delay={0.6}
                    />
                </div>
            </div>
        </section>
    );
};

export default Skills;

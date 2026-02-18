import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ number, title }) => (
    <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
        <span className="font-mono text-blue-500 text-sm">{number}</span>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
    </div>
);

const MainContent = () => {
    return (
        <div className="space-y-32 py-12">

            {/* HERO */}
            <section id="about">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Building reliable <br /> <span className="text-gray-500">infrastructure</span> for <br /> intelligent systems.
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
                        I bridge the gap between AI models and production reality.
                        My work focuses on cloud stability, model evaluation, and DevOps automation.
                    </p>
                </motion.div>

                <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                    <div>
                        <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Role</span>
                        <span className="text-white font-medium">DevOps Engineer</span>
                    </div>
                    <div>
                        <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Focus</span>
                        <span className="text-white font-medium">AI Reliability</span>
                    </div>
                    <div>
                        <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Location</span>
                        <span className="text-white font-medium">India</span>
                    </div>
                </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience">
                <SectionHeader number="02" title="Experience" />

                <div className="grid grid-cols-1 gap-12">
                    {/* Job 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 group">
                        <div className="md:col-span-3">
                            <span className="text-gray-500 font-mono text-sm">Present</span>
                            <h3 className="text-white font-medium mt-1">Spotric System</h3>
                        </div>
                        <div className="md:col-span-9 border-l border-white/10 pl-8 group-hover:border-blue-500/50 transition-colors">
                            <h4 className="text-lg text-blue-400 font-medium mb-2">System & DevOps Engineer</h4>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Orchestrated AWS EC2 infrastructure ensuring 99.9% uptime.
                                Diagnostic monitoring of network and OS level issues using automated log analysis.
                            </p>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-white/5 text-xs text-gray-400 rounded">AWS</span>
                                <span className="px-2 py-1 bg-white/5 text-xs text-gray-400 rounded">Linux</span>
                                <span className="px-2 py-1 bg-white/5 text-xs text-gray-400 rounded">Nginx</span>
                            </div>
                        </div>
                    </div>

                    {/* Job 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 group">
                        <div className="md:col-span-3">
                            <span className="text-gray-500 font-mono text-sm">2024</span>
                            <h3 className="text-white font-medium mt-1">Outlier AI</h3>
                        </div>
                        <div className="md:col-span-9 border-l border-white/10 pl-8 group-hover:border-blue-500/50 transition-colors">
                            <h4 className="text-lg text-blue-400 font-medium mb-2">QA Analyst</h4>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Evaluated 800+ AI model outputs for logical reasoning failures.
                                Developed new rubrics for assessing hallucination rates in production models.
                            </p>
                        </div>
                    </div>

                    {/* Job 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 group">
                        <div className="md:col-span-3">
                            <span className="text-gray-500 font-mono text-sm">2024</span>
                            <h3 className="text-white font-medium mt-1">Mercor</h3>
                        </div>
                        <div className="md:col-span-9 border-l border-white/10 pl-8 group-hover:border-blue-500/50 transition-colors">
                            <h4 className="text-lg text-blue-400 font-medium mb-2">AI Prompt Engineer</h4>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Automated prompt evaluation workflows using Python scripts.
                                Documented 500+ failure modes to improve model safety and accuracy.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROJECTS */}
            <section id="projects">
                <SectionHeader number="03" title="Projects" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#0a0a0a] p-8 border border-white/5 hover:border-blue-500/30 transition-colors">
                        <h3 className="text-xl text-white font-medium mb-2">Containerized API</h3>
                        <p className="text-gray-400 text-sm mb-6">Backend architecture using Node.js and MongoDB, fully containerized with Docker for portable deployment.</p>
                        <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-600">
                            <span>DOCKER</span>
                            <span>NODE.JS</span>
                            <span>MONGODB</span>
                        </div>
                    </div>

                    <div className="bg-[#0a0a0a] p-8 border border-white/5 hover:border-blue-500/30 transition-colors">
                        <h3 className="text-xl text-white font-medium mb-2">DevOps Pipeline</h3>
                        <p className="text-gray-400 text-sm mb-6">CI/CD workflow using Github Actions to deploy to AWS EC2 instances automatically.</p>
                        <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-600">
                            <span>AWS</span>
                            <span>GITHUB ACTIONS</span>
                            <span>NGINX</span>
                        </div>
                    </div>

                    <div className="bg-[#0a0a0a] p-8 border border-white/5 hover:border-blue-500/30 transition-colors">
                        <h3 className="text-xl text-white font-medium mb-2">Network Monitor</h3>
                        <p className="text-gray-400 text-sm mb-6">Enterprise monitoring lab setup using Nagios and Wireshark for real-time analysis.</p>
                        <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-600">
                            <span>NAGIOS</span>
                            <span>LINUX</span>
                            <span>WIRESHARK</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* SKILLS */}
            <section id="skills">
                <SectionHeader number="04" title="Technical Arsenal" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">Cloud</h4>
                        <ul className="text-sm text-gray-300 space-y-2">
                            <li>AWS EC2</li>
                            <li>Docker</li>
                            <li>Linux (RHEL)</li>
                            <li>Nginx</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">AI Ops</h4>
                        <ul className="text-sm text-gray-300 space-y-2">
                            <li>Model Eval</li>
                            <li>Red Teaming</li>
                            <li>Data Annotation</li>
                            <li>Prompt Eng</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">Code</h4>
                        <ul className="text-sm text-gray-300 space-y-2">
                            <li>JavaScript</li>
                            <li>Python</li>
                            <li>React</li>
                            <li>Node.js</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MainContent;

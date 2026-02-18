import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const ProjectCard = ({ title, desc, tech, live, repo }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="group bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-all shadow-lg hover:shadow-accent/5 hover:bg-[#0f1115] flex flex-col h-full"
    >
        <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-[#151922] rounded-xl border border-white/5 text-white shadow-inner">
                <Folder size={20} />
            </div>
            <div className="flex gap-3">
                {repo && (
                    <a href={repo} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors" title="View Source">
                        <Github size={20} />
                    </a>
                )}
                {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors" title="Live Demo">
                        <ExternalLink size={20} />
                    </a>
                )}
            </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-secondary text-sm mb-6 leading-relaxed flex-1">{desc}</p>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5 mt-auto">
            {tech.map((t, i) => (
                <span key={i} className="px-2 py-1 bg-[#151922] text-[10px] font-mono text-secondary rounded border border-white/5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    {t}
                </span>
            ))}
        </div>
    </motion.div>
);

const Work = () => {
    return (
        <section id="work" className="py-24 relative">
            <div className="absolute inset-0 bg-accent/5 -skew-y-3 transform origin-top-left -z-10 translate-y-32 h-[80%] w-full blur-3xl opacity-20"></div>

            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4"
                >
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">Deployments</h2>
                        <p className="text-secondary text-lg max-w-md">Selected projects and infrastructure setups.</p>
                    </div>
                    <div className="hidden md:block h-[1px] flex-1 bg-gradient-to-r from-accent/50 to-transparent ml-12 mb-4"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ProjectCard
                        title="Docker Backend API"
                        desc="Architected a scalable Node.js REST API with MongoDB. Fully containerized using Docker and Docker Compose for consistent dev/prod environments, featuring multi-stage builds for optimized image sizes."
                        tech={["Docker", "Node.js", "MongoDB", "Express"]}
                        repo="https://github.com/mdkhurram0207"
                    />
                    <ProjectCard
                        title="MEAN DevOps Deployment"
                        desc="Implemented a complete CI/CD pipeline for a MEAN stack application. configured AWS EC2 instances, Nginx reverse proxying, and automated deployment scripts using GitHub Actions."
                        tech={["AWS EC2", "CI/CD", "Nginx", "GitHub"]}
                        repo="https://github.com/mdkhurram0207"
                    />
                    <ProjectCard
                        title="Nexus3D.in"
                        desc="A high-performance 3D portfolio website featuring interactive Three.js elements, R3F optimizations, and smooth Framer Motion animations to showcase creative engineering capabilities."
                        tech={["React", "Three.js", "R3F", "Tailwind"]}
                        live="https://nexus3d.in"
                        repo="https://github.com/mdkhurram0207"
                    />
                    <ProjectCard
                        title="Malik Agro Food"
                        desc="Developed a production-grade e-commerce interface for an agricultural business. Deployed on Vercel with optimized asset delivery and responsive UI design."
                        tech={["React", "Vercel", "UX/UI", "Web Vitals"]}
                        live="https://malikagrofood.com"
                        repo="https://github.com/mdkhurram0207"
                    />
                    <ProjectCard
                        title="Enterprise Monitoring Lab"
                        desc="Built a centralized monitoring environment using Nagios Core and Wireshark. Configured packet analysis and server health metrics to proactively detect network anomalies."
                        tech={["Nagios", "Wireshark", "Linux Networking"]}
                        repo="https://github.com/mdkhurram0207"
                    />
                </div>
            </div>
        </section>
    );
};

export default Work;

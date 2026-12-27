
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 relative overflow-hidden">

            <div className="container-custom max-w-5xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <p className="text-accent font-mono text-sm mb-6 tracking-wide">
                        <span className="inline-block w-2 h-2 rounded-full bg-accent mr-2 animate-pulse"></span>
                        OPEN TO RESEARCH OPPORTUNITIES
                    </p>

                    <h2 className="text-5xl md:text-8xl font-bold text-white mb-10 tracking-tighter">
                        Let's Talk <br /> Geology and AI.
                    </h2>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                        <a href="mailto:mdkhurram91@gmail.com" className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 transition-all flex items-center gap-2 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                            <Mail size={20} />
                            <span>mdkhurram91@gmail.com</span>
                        </a>

                        <a href="tel:+918006621109" className="group relative px-8 py-4 bg-[#151922] text-white font-bold text-lg rounded-full border border-white/5 hover:bg-[#1a1f2b] transition-all flex items-center gap-2">
                            <Phone size={20} />
                            <span>+91 80066 21109</span>
                        </a>

                        <div className="flex gap-4">
                            <a href="https://github.com/mdkhurram0207" className="px-6 py-4 bg-[#151922] text-white font-medium rounded-full border border-white/5 hover:border-white/20 hover:bg-[#1a1f2b] transition-all flex items-center gap-2">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/mohammad-khurram-721734227/" className="px-6 py-4 bg-[#151922] text-white font-medium rounded-full border border-white/5 hover:border-white/20 hover:bg-[#1a1f2b] transition-all flex items-center gap-2">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    // Handle scroll effects
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Simple spy logic
            const sections = ['home', 'features', 'experience', 'work', 'skills', 'contact'];

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top >= -100 && rect.top <= 400) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        setIsMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'Skills', id: 'skills' },
        { name: 'Projects', id: 'work' },
        { name: 'Experience', id: 'experience' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5' : 'py-6 bg-transparent'
                    }`}
            >
                <div className="container-custom flex items-center justify-between">
                    {/* Logo */}
                    <div
                        onClick={() => scrollTo('home')}
                        className="flex items-center gap-2 cursor-pointer group"
                    >
                        <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.2)] group-hover:scale-105 transition-transform">
                            MK
                        </div>
                        <div className="hidden md:block">
                            <span className="block text-sm font-bold text-white leading-none">MOHAMMAD</span>
                            <span className="block text-[10px] text-secondary tracking-widest">KHURRAM</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1 bg-white/5 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollTo(link.id)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeSection === link.id
                                    ? 'bg-white text-black shadow-lg'
                                    : 'text-secondary hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <a href="https://github.com/mdkhurram0207" target="_blank" className="text-secondary hover:text-white transition-colors">
                            <Github size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/mohammad-khurram-721734227/" target="_blank" className="text-secondary hover:text-white transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="mailto:mdkhurram91@gmail.com"
                            className="bg-[#151922] hover:bg-white hover:text-black text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all border border-white/10 flex items-center gap-2 group"
                        >
                            <Mail size={16} />
                            <span>Hire Me</span>
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-[#0a0a0f] pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => scrollTo(link.id)}
                                    className="text-2xl font-bold text-white text-left border-b border-white/5 pb-4"
                                >
                                    {link.name}
                                </button>
                            ))}
                            <div className="flex gap-6 mt-4">
                                <a href="https://github.com/mdkhurram0207" className="p-4 bg-[#151922] rounded-full text-white">
                                    <Github size={24} />
                                </a>
                                <a href="https://www.linkedin.com/in/mohammad-khurram-721734227/" className="p-4 bg-[#151922] rounded-full text-white">
                                    <Linkedin size={24} />
                                </a>
                                <a href="mailto:mdkhurram91@gmail.com" className="p-4 bg-[#151922] rounded-full text-white">
                                    <Mail size={24} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;

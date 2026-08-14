import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="hidden md:flex flex-col w-64 h-screen fixed top-0 left-0 border-r border-white/10 bg-[#050505] p-8 z-50">
            <div className="mb-12">
                <div className="w-12 h-12 bg-white rounded-full mb-4"></div>
                <h1 className="text-xl font-bold text-white">Mohammad Khurram</h1>
                <p className="text-sm text-gray-500 mt-1">AI Quality Evaluation Specialist</p>
            </div>

            <nav className="flex-1 space-y-4">
                <a href="#about" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium">01. About</a>
                <a href="#experience" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium">02. Experience</a>
                <a href="#projects" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium">03. Projects</a>
                <a href="#skills" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium">04. Skills</a>
            </nav>

            <div className="pt-8 border-t border-white/10 space-y-4">
                <a href="mailto:mdkhurram91@gmail.com" className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors text-sm">
                    <Mail size={16} /> Contact
                </a>
                <a href="https://github.com/mdkhurram0207" className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors text-sm">
                    <Github size={16} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/mohammad-khurram-721734227/" className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors text-sm">
                    <Linkedin size={16} /> LinkedIn
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;

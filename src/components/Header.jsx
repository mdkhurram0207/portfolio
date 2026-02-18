import React from 'react';

const Header = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-[#1f1f1f]">
            <div className="container-sw h-16 flex items-center justify-between">
                <div className="font-semibold tracking-tight text-white">Mohammad Khurram</div>

                <nav className="flex gap-6 text-sm">
                    <a href="#work" className="text-gray-400 hover:text-white transition-colors">Work</a>
                    <a href="#experience" className="text-gray-400 hover:text-white transition-colors">Experience</a>
                    <a href="mailto:mdkhurram91@gmail.com" className="text-gray-400 hover:text-white transition-colors">Contact</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;

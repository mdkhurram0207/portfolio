import React from 'react';

const Footer = () => {
    return (
        <footer className="border-t border-[#1f1f1f] py-24 mt-24">
            <div className="container-sw grid-sw">
                <div className="col-span-12 md:col-span-6">
                    <h2 className="text-4xl font-bold text-white mb-8">Let's build something <br /> reliable.</h2>
                    <a href="mailto:mdkhurram91@gmail.com" className="text-xl text-gray-400 hover:text-white transition-colors border-b border-gray-800 pb-1">
                        mdkhurram91@gmail.com
                    </a>
                </div>

                <div className="col-span-12 md:col-span-6 flex flex-col justify-end items-start md:items-end mt-12 md:mt-0">
                    <nav className="flex flex-col gap-4 text-right">
                        <a href="https://github.com/mdkhurram0207" className="text-gray-500 hover:text-white transition-colors">GitHub</a>
                        <a href="https://linkedin.com" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
                        <span className="text-gray-800 text-sm mt-8">© 2024 Mohammad Khurram</span>
                    </nav>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

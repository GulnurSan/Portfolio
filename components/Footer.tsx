import React from 'react';
import Link from 'next/link';
import { socialLinks } from '@/lib/data';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 dark:bg-zinc-950 border-t border-gray-200 dark:border-gray-800 py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">

                {/* Copyright */}
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Gülnur Şan. All rights reserved.
                </div>

                {/* Navigation Links */}
                <nav className="flex gap-6">
                    <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium">
                        Home
                    </Link>
                    <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium">
                        About
                    </Link>
                    <Link href="/projects" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium">
                        Projects
                    </Link>
                </nav>

                {/* Social Icons */}
                <div className="flex gap-4">
                    <a
                        href={`mailto:${socialLinks.email}`}
                        className="text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
                        aria-label="Email"
                    >
                        <Mail size={20} />
                    </a>
                    <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        aria-label="GitHub"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-400"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

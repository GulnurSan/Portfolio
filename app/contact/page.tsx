import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { socialLinks } from '@/lib/data';

export default function ContactPage() {
    return (
        <div className="pt-24 min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-10">

                {/* Header */}
                <div className="text-center mb-16 animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                        Bana Ulaşın
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Projeleriniz, iş birlikleri veya sadece merhaba demek için aşağıdaki kanallardan bana dilediğiniz zaman ulaşabilirsiniz.
                    </p>
                </div>

                {/* Contact Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>

                    {/* Email Card */}
                    <a
                        href={`mailto:${socialLinks.email}`}
                        className="group flex flex-col items-center justify-center p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-blue-500/50"
                    >
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Mail size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Email</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm break-all text-center">
                            {socialLinks.email}
                        </p>
                        <span className="mt-6 text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:underline">
                            Mail Gönder &rarr;
                        </span>
                    </a>

                    {/* LinkedIn Card */}
                    <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center justify-center p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-blue-700/50"
                    >
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Linkedin size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">LinkedIn</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm text-center">
                            Profesyonel Ağım
                        </p>
                        <span className="mt-6 text-blue-700 dark:text-blue-400 font-semibold text-sm group-hover:underline">
                            Bağlantı Kur &rarr;
                        </span>
                    </a>

                    {/* GitHub Card */}
                    <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center justify-center p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-gray-800/50 dark:hover:border-gray-500/50"
                    >
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Github size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">GitHub</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm text-center">
                            Kod Depolarım
                        </p>
                        <span className="mt-6 text-blue-700 dark:text-blue-400 font-semibold text-sm group-hover:underline">
                            Kodları İncele &rarr;
                        </span>
                    </a>

                </div>
            </div>
        </div>
    );
}

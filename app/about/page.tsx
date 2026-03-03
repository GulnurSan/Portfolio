import React from 'react';
import { skills, experiences } from '@/lib/data';
import SkillBadge from '@/components/SkillBadge';
import TimelineItem from '@/components/TimelineItem';

export default function AboutPage() {
    return (
        <div className="pt-24 min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6 md:px-12 py-10">

                {/* Hero Section */}
                <section className="flex flex-col md:flex-row items-center gap-10 mb-20 animate-fade-in-up">
                    {/* Profile Placeholder */}
                    {/* BU KISMI YAPIŞTIRACAKSIN */}
                    <div className="relative w-40 h-40 md:w-56 md:h-56 flex-shrink-0">
                        {/* Arkadaki hafif parlama efekti */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>

                        {/* Gerçek Fotoğrafın */}
                        <img
                            src="/profile.jpeg"
                            alt="Gülnur Şan"
                            className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-gray-800 shadow-2xl"
                        />
                    </div>

                    <div className="text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                            Merhaba, Ben Gülnur.
                        </h1>
                        <h2 className="text-xl md:text-2xl font-semibold text-gray-600 dark:text-gray-300 mb-6">
                            Computer Engineer & System Architect.
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 max-w-2xl">
                            Donanım odaklı projeler ve web tabanlı geliştirmeler konusunda deneyim sahibi bir Bilgisayar Mühendisliği öğrencisiyim. Modern web teknolojilerini sistem mimarisi ve siber güvenlik prensipleriyle birleştirerek ölçeklenebilir çözümler üretiyorum. Analitik düşünce yapımla karmaşık mühendislik problemlerini çözmekten keyif alıyorum.
                        </p>
                    </div>
                </section>

                {/* Skills Section */}
                <section className="mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <h2 className="text-3xl font-bold mb-8 border-b-2 border-gray-200 dark:border-gray-800 pb-2 inline-block">
                        Teknik Yetenekler
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {skills.map((skillGroup, index) => (
                            <div key={index} className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-blue-500/30 transition-colors">
                                <h3 className="text-lg font-semibold mb-4 text-blue-600 dark:text-blue-400 flex items-center">
                                    {skillGroup.category}
                                </h3>
                                <SkillBadge items={skillGroup.items} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Experience Section */}
                <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <h2 className="text-3xl font-bold mb-10 border-b-2 border-gray-200 dark:border-gray-800 pb-2 inline-block">
                        Deneyim & Eğitim
                    </h2>
                    <div className="max-w-3xl mx-auto">
                        {experiences.map((exp, index) => (
                            <TimelineItem
                                key={index}
                                year={exp.year}
                                title={exp.title}
                                company={exp.company}
                                description={exp.description}
                            />
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
}

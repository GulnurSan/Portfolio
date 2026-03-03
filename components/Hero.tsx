'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        // DİKKAT: Burada bg-gradient vb. YOK. Rengi layout ve global.css yönetiyor.
        <section className="min-h-screen flex flex-col md:flex-row items-center justify-center p-8">
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 max-w-4xl w-full">
                <div className="space-y-4">
                    <motion.h1
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        // DÜZELTME BURADA: Aydınlıkta koyu (gray-900), Karanlıkta beyaz (text-white)
                        className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                    >
                        Merhaba, Ben Gülnur
                    </motion.h1>

                    <motion.h2
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                        // DÜZELTME: İndigo rengi her iki modda da okunur, sorun yok.
                        className="text-2xl md:text-4xl font-semibold text-indigo-600 dark:text-indigo-400"
                    >
                        Sistem ve Dönüşüm Mimarı.
                    </motion.h2>

                    <motion.p
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
                        // DÜZELTME: Aydınlıkta koyu gri (gray-700), Karanlıkta açık gri (gray-300)
                        className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed"
                    >
                        Modern web teknolojileri, siber güvenlik ve sistem mimarisi üzerine çalışıyorum.
                        Fikirleri çalışan ürünlere dönüştürmeyi seviyorum.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
                >
                    <Link
                        href="/projects"
                        className="px-8 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-lg hover:shadow-xl text-center"
                    >
                        View Projects
                    </Link>
                    <Link
                        href="/contact"
                        // DÜZELTME: Buton kenarlıkları ve yazıları dinamik hale getirildi
                        className="px-8 py-3 rounded-full bg-transparent text-indigo-600 border-2 border-indigo-600 font-medium hover:bg-indigo-50 dark:text-white dark:border-white dark:hover:bg-white/10 text-center"
                    >
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
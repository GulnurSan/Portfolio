'use client';

import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function ProjectsPage() {
    return (
        <div className="pt-24 min-h-screen p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Projelerim</h1>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {projects.map((project) => (
                    <motion.div key={project.id} variants={item}>
                        <ProjectCard
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                            link={project.link}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}

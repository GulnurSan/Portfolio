"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface ProjectProps {
    title: string;
    description: string;
    tags: string[];
    link: string;
    // image: string; // Şimdilik image kullanmıyoruz, renkli div olacak
}

const ProjectCard = ({ title, description, tags, link }: ProjectProps) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group block overflow-hidden rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg"
        >
            <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 group-hover:scale-105 transition-transform duration-500"></div> {/* Placeholder Image */}

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                        {title}
                    </h3>
                    <Link href={link} target="_blank" className="text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400">
                        <ExternalLink size={20} />
                    </Link>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;

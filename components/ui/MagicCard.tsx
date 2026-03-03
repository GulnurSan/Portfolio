'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface MagicCardProps {
    title?: string;
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
    isLoading?: boolean;
}

export default function MagicCard({
    title,
    children,
    className,
    onClick,
    isLoading = false,
}: MagicCardProps) {
    if (isLoading) {
        return (
            <div className={cn("bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4", className)}>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 animate-pulse"></div>
            </div>
        );
    }

    return (
        <motion.div
            whileHover={{ y: -10, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
            onClick={onClick}
            className={cn(
                "bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm",
                onClick && "cursor-pointer",
                className
            )}
        >
            {title && <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>}
            <div className="text-gray-600 dark:text-gray-400">
                {children}
            </div>
        </motion.div>
    );
}

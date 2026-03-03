'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function Template({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isComplexPage = pathname === '/' || pathname === '/projects';

    return (
        <motion.div
            key={pathname}
            initial={{
                y: isComplexPage ? 0 : 20,
                opacity: 0
            }}
            animate={{
                y: 0,
                opacity: 1
            }}
            transition={{
                ease: 'easeInOut',
                duration: 0.5
            }}
        >
            {children}
        </motion.div>
    );
}

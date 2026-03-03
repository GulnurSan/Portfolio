import React from 'react';

interface SkillBadgeProps {
    items: string[];
}

const SkillBadge: React.FC<SkillBadgeProps> = ({ items }) => {
    return (
        <div className="flex flex-wrap gap-3">
            {items.map((item, index) => (
                <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-full text-sm font-medium hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:bg-white dark:hover:bg-gray-700 border border-transparent hover:border-blue-500 cursor-default"
                >
                    {item}
                </span>
            ))}
        </div>
    );
};

export default SkillBadge;

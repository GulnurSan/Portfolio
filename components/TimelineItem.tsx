import React from 'react';

interface TimelineItemProps {
    year: string;
    title: string;
    company: string;
    description: string;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ year, title, company, description }) => {
    return (
        <div className="relative flex flex-col md:flex-row gap-4 md:gap-10 pb-12 border-l-2 border-gray-200 dark:border-gray-700 last:border-0 ml-4 md:ml-0">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white dark:ring-gray-900"></div>

            {/* Year Section */}
            <div className="md:w-1/4 pl-6 md:pl-0 md:text-right">
                <span className="text-xl font-bold text-blue-600 dark:text-blue-400 block">{year}</span>
            </div>

            {/* Content Section */}
            <div className="md:w-3/4 pl-6 md:pl-0">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
                <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mt-1">{company}</h4>
                <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default TimelineItem;

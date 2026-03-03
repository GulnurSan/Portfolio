"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-14 h-8 rounded-full bg-gray-200 dark:bg-gray-800" />;
    }

    const isDark = resolvedTheme === "dark";

    return (
        <div
            className="relative flex h-8 w-14 cursor-pointer items-center rounded-full bg-gray-200 p-1 dark:bg-gray-800"
            onClick={() => setTheme(isDark ? "light" : "dark")}
        >
            <div
                className={`absolute flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${isDark ? "translate-x-6" : "translate-x-0"
                    }`}
            >
                {isDark ? (
                    <Moon className="h-4 w-4 text-black" />
                ) : (
                    <Sun className="h-4 w-4 text-orange-500" />
                )}
            </div>
            <span className="sr-only">Toggle theme</span>
        </div>
    );
}
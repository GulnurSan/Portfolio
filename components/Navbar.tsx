'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ModeToggle } from './ui/ModeToggle'; // Yolun doğru olduğundan emin ol

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);


    return (
        // Navbar Arka Planı: Aydınlıkta beyaz, Karanlıkta siyah (blur efektli)
        <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    {/* Logo Yazısı: Aydınlıkta Siyah, Karanlıkta Beyaz */}
                    <span className="self-center text-2xl font-bold whitespace-nowrap text-gray-900 dark:text-white">
                        Gülnur Şan
                    </span>
                </Link>

                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse items-center gap-2">
                    <ModeToggle />
                    <button
                        onClick={toggleMenu}
                        type="button"
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600"
                        aria-controls="navbar-cta"
                        aria-expanded={isMobileMenuOpen}
                    >
                        <span className="sr-only">Open main menu</span>
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1">
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 bg-transparent">
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    href={item.path}
                                    className={`block py-2 px-3 rounded md:p-0 ${pathname === item.path
                                        ? 'text-indigo-600 dark:text-indigo-400 font-bold' // Aktif Sayfa
                                        : 'text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-white' // Pasif Sayfa
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden w-full bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 absolute top-full left-0 shadow-lg z-50">
                    <ul className="flex flex-col p-4 font-medium">
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    href={item.path}
                                    className={`block py-3 px-4 rounded hover:bg-gray-100 dark:hover:bg-gray-900 ${pathname === item.path
                                        ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                                        : 'text-gray-700 dark:text-gray-300'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
}
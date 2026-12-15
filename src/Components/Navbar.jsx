import { useEffect, useState } from "react";
import { FiArrowUpRight, FiSun, FiMoon, FiMenu, FiX, } from "react-icons/fi";


function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    // Keep the main navigation links in one place.
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Education", href: "#education" },
        { name: "Contact", href: "#contact" },
        { name: "Resume", href: "", download: true },
    ];

    // Apply dark mode to the entire website.
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    // Close mobile menu after clicking a link.
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };


    return (
        <nav
            className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-slate-50 shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-colors duration-300 dark:border-zinc-800 dark:bg-black/90 dark:shadow-black/30"
        >
            <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-6 lg:px-10">
                <a
                    href="#home"
                    onClick={handleLinkClick}
                    className="text-xl font-bold tracking-tight text-slate-950 transition-colors hover:text-indigo-600 dark:bg-linear-to-r dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400 dark:bg-clip-text dark:text-transparent dark:hover:text-transparent"
                >
                    Srikanth S
                </a>

                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="relative text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-indigo-600 after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-indigo-600 after:content-[''] after:transition-transform after:duration-300 hover:after:scale-x-100 dark:text-zinc-300 dark:after:bg-indigo-400 dark:hover:text-indigo-400"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Right Side Buttons */}
                <div className="flex items-center gap-3">

                    {/* Dark Mode Toggle */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle dark mode"
                        className="rounded-full border border-slate-200 p-2.5 text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-100 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
                    >
                        {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </button>

                    {/* Hire Me */}
                    <a
                        href="#contact"
                        className="hidden items-center gap-2 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-600 sm:inline-flex"
                    >
                        Hire Me <FiArrowUpRight size={16} />
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="rounded-md p-2 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:text-zinc-100 dark:hover:bg-zinc-900 dark:hover:text-indigo-400 lg:hidden"
                    >
                        {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="border-t border-slate-200 bg-white/95 px-6 py-5 backdrop-blur-md dark:border-zinc-800 dark:bg-black/95 lg:hidden">

                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                download={link.download || undefined}
                                onClick={handleLinkClick}
                                className="relative text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 after:absolute after:-bottom-1 after:left-3 after:h-px after:w-[calc(100%-1.5rem)] after:origin-left after:scale-x-0 after:bg-indigo-600 after:content-[''] after:transition-transform after:duration-300 hover:after:scale-x-100 dark:text-zinc-300 dark:after:bg-indigo-400 dark:hover:text-indigo-400"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="#contact"
                            onClick={handleLinkClick}
                            className="mt-2 inline-flex w-fit items-center gap-2 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                        >
                            Hire Me <FiArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;

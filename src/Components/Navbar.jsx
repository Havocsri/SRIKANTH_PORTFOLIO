import { FiArrowUpRight } from "react-icons/fi";

function Navbar() {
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

    return (
        <nav
            className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md"
        >
            <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-6 lg:px-10">
                <a
                    href="#home"
                    className="text-xl font-bold tracking-tight text-slate-950 transition-colors hover:text-blue-600"
                >
                    Srikanth S
                </a>

                <div className="flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-blue-600"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-600"
                >
                    Hire Me <FiArrowUpRight size={16} />
                </a>
            </div>
        </nav>
    );
}

export default Navbar;

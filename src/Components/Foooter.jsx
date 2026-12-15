import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 transition-colors duration-300 dark:border-zinc-800 dark:bg-black">

      <div className="mx-auto max-w-7xl px-5 py-10">

        {/* Footer Top */}
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">

          {/* Logo & Description */}
          <div className="text-center sm:text-left">
            <a
              href="#home"
              className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100"
            >
              Srikanth
            </a>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-zinc-400">
              Building modern web experiences with creativity and clean code.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">

            <a
              href="https://github.com/Havocsri"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/sri-kanth-3b178529a/"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href="mailto:havocsri4648@gmail.com.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
            >
              <FaEnvelope size={18} />
            </a>

            {/* Back to Top */}
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white transition-all duration-300 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              <FaArrowUp size={16} />
            </a>

          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-slate-100 dark:border-zinc-800" />

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">

          <p className="text-xs text-slate-500 dark:text-zinc-500">
            © {currentYear} Srikanth S. All rights reserved.
          </p>

          <p className="text-xs text-slate-500 dark:text-zinc-500">
            Designed & Built with <span className="font-semibold text-indigo-600 dark:text-indigo-400">React</span> and <span className="font-semibold text-indigo-600 dark:text-indigo-400">Tailwind CSS</span>
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
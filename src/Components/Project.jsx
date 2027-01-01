import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import Lavirs from '../assets/lavirs-live.png'
import food from '../assets/food-live.png'
import docuchat from '../assets/docuchat-live.png'

const projects = [
    {
        id: 1,
        number: "01",
        category: "FULL STACK DEVELOPMENT",
        title: "Lavirs",
        subtitle: "E-Commerce Platform",
        description:
            "A full-stack e-commerce application featuring user authentication, product browsing, shopping cart, favorites, checkout and order management.",
        image: Lavirs,
        technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
        liveLink: "https://lavirs-ecommerce.netlify.app/",
        githubLink: "https://github.com/Havocsri/E-Commerce-Web",
    },
    {
        id: 2,
        number: "02",
        category: "FRONTEND DEVELOPMENT",
        title: "Food Recipe Explorer",
        subtitle: "Recipe Discovery Application",
        description:
            "A responsive recipe application that allows users to explore meals, search recipes, view detailed information and save their favorite dishes.",
        image: food,
        technologies: ["React", "Tailwind CSS", "REST API"],
        liveLink: "https://lavirs-food-explorer.netlify.app/",
        githubLink: "https://github.com/Havocsri/Food-Recipie-app",
    },
    {
        id: 3,
        number: "03",
        category: "AI DOCUMENT CHAT",
        title: "DocuChat",
        subtitle: "AI-Powered PDF Chat Application",
        description:
            "Upload and manage PDF documents, then ask questions and get AI-powered answers based on their content.",
        image: docuchat,
        technologies: ["React", "Tailwind CSS", "Axios", "React Toastify"],
        liveLink: "https://docuchat-frontend-bxyc.netlify.app/",
        githubLink: "https://github.com/Havocsri/DocuChat-Frontend",
    },

];

function Projects() {
    return (
        <section id="projects" className="bg-slate-50 py-10 transition-colors duration-300 dark:bg-black md:py-10">
            <div className="mx-auto max-w-7xl px-6">

                {/* Section Heading */}
                <div className="mb-20 text-center">

                    <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                        <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
                        SELECTED WORK
                        <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
                    </p>

                    <h2 className="text-4xl font-bold tracking-[3px] text-slate-900 md:text-5xl dark:text-zinc-100">
                        Projects
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500 dark:text-zinc-400">
                        A collection of projects where I explore ideas,
                        solve problems and build meaningful web experiences.
                    </p>
                </div>

                {/* Project List */}
                <div className="space-y-24 md:space-y-32">

                    {projects.map((project, index) => (
                        <article
                            key={project.id}
                            className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
                        >

                            {/* Project Details */}
                            <div className={`${index % 2 !== 0 ? "md:order-2" : ""}`}>

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="text-4xl font-light text-slate-300 dark:text-zinc-700">
                                        {project.number}
                                    </span>

                                    <span className="h-px w-10 bg-slate-300 dark:bg-zinc-700"></span>

                                    <span className="text-xs font-semibold tracking-[0.15em] text-indigo-600 dark:text-indigo-400">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-zinc-100">
                                    {project.title}
                                </h3>

                                <p className="mt-2 text-lg font-medium text-slate-500 dark:text-zinc-400">
                                    {project.subtitle}
                                </p>

                                <p className="mt-5 max-w-md text-sm leading-7 text-slate-600 dark:text-zinc-400">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-sm font-medium border border-slate-200 bg-slate-100 px-4 py-2 rounded-full text-slate-700 transition-colors duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800 dark:hover:text-indigo-400"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="mt-8 flex flex-wrap items-center gap-6">

                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                                        >
                                            Live Preview
                                            <FaExternalLinkAlt size={11} />
                                        </a>
                                    )}

                                    {project.githubLink && (
                                        <a
                                            href={project.githubLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                                        >
                                            <FaGithub size={17} />
                                            Source Code
                                            <FaArrowRight
                                                size={12}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </a>
                                    )}

                                </div>
                            </div>

                            {/* Project Image */}
                            <div className={`group relative ${index % 2 !== 0 ? "md:order-1" : ""}`} >
                                <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-zinc-400 dark:bg-zinc-800"></div>

                                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-zinc-800 dark:bg-zinc-900">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        className="aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            </div>

                        </article>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Projects;
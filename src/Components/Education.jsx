import { FaGraduationCap, FaSchool } from "react-icons/fa";

const education = [
    {
        id: 1,
        degree: "B.E Computer Science And Engineering",
        institution: "Pollachi Institute of Engineering and Technology",
        year: "2024",
        icon: <FaGraduationCap />,
        details: ["Built a foundation in computer science and engineering principles", "Studied Java and web technologies like HTML and CSS"],
    },
    {
        id: 2,
        degree: "Higher Secondary (12th)",
        institution: "Government Higher Secondary School, Negamam",
        year: "2020",
        icon: <FaSchool />,
        details: ["Studied core subjects including Mathematics, Computer Science, and Physics", "Developed problem-solving"],
    },
    {
        id: 3,
        degree: "SSLC (10th)",
        institution: "Government Higher Secondary School, Negamam",
        year: "2018",
        icon: <FaSchool />,
        details: ["Studied core subjects during secondary education", "Built foundational problem-solving skills"],
    },
];

function Education() {
    return (
        <section id="education" className="bg-slate-50 py-20 transition-colors duration-300 dark:bg-black">
            <div className="mx-auto max-w-7xl px-5">

                {/* Heading */}
                <div className="mb-16 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                        My Background
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-zinc-100">
                        Education
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-zinc-400">
                        My academic journey and educational qualifications.
                    </p>
                </div>

                {/* Timeline */}
                <div className="mx-auto max-w-6xl">
                    {education.map((item, index) => (
                        <div key={item.id} className="relative flex gap-6 pb-12 sm:gap-6">

                            {/* Timeline Line */}
                            {index !== education.length - 1 && (
                                <div className="absolute left-6 top-14 h-full w-px bg-slate-200 dark:bg-slate-800" />
                            )}

                            {/* Icon */}
                            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-xl text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400">
                                {item.icon}
                            </div>

                            {/* Card */}
                            <div className="flex flex-1 flex-col gap-3 rounded-xl border border-sky-100 bg-sky-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500">

                                {/* Education Details */}
                                <div className="min-w-0">
                                    <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-zinc-100">
                                        {item.degree}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-zinc-400">
                                        {item.institution}
                                    </p>

                                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-zinc-300">
                                        {item.details.map((detail) => (
                                            <li key={detail}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Year */}
                                <span className="w-fit shrink-0 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-semibold text-black dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400">
                                    {item.year}
                                </span>

                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Education;
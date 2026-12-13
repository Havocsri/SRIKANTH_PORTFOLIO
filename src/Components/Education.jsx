import { FaGraduationCap, FaSchool } from "react-icons/fa";

const education = [
    {
        id: 1,
        degree: "B.E Computer Science And Engineering",
        institution: "Pollachi Institute of Engineering and Technology",
        year: "2024",
        icon: <FaGraduationCap />,
    },
    {
        id: 2,
        degree: "Higher Secondary (12th)",
        institution: "Government Higher Secondary School, Negamam",
        year: "2020",
        icon: <FaSchool />,
    },
    {
        id: 3,
        degree: "SSLC (10th)",
        institution: "Government Higher Secondary School, Negamam",
        year: "2018",
        icon: <FaSchool />,
    },
];

function Education() {
    return (
        <section id="education" className="bg-white py-20 transition-colors duration-300 dark:bg-black">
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
                            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-xl text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/15 dark:text-indigo-400">
                                {item.icon}
                            </div>

                            {/* Card */}
                            <div className="flex flex-1 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/30 dark:hover:shadow-[0_20px_50px_-24px_rgba(99,102,241,0.45)]">

                                {/* Education Details */}
                                <div className="min-w-0">
                                    <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-zinc-100">
                                        {item.degree}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-zinc-400">
                                        {item.institution}
                                    </p>
                                </div>

                                {/* Year */}
                                <span className="w-fit shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600 dark:border dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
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
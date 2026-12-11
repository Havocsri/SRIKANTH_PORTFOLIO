
const skillsRowOne = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express.js", "Java", "SQL"];
const skillsRowTwo = ["AI", "DevOps", "Git", "GitHub", "Responsive Design", "REST API", "Problem Solving", "Communication", "Teamwork"];

function Skills() {
    return (
        <section
            id="skills"
            className="overflow-hidden bg-white py-24">
            <div className="mx-auto max-w-6xl px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-600">
                        What I Work With
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                        Skills & Technologies
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
                        Technologies and tools I use to build modern web applications.
                    </p>
                </div>

                {/* Both Rows */}
                <div className="group">

                    {/* First Row */}
                    <div className="mb-5 overflow-hidden">
                        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
                            {[...skillsRowOne, ...skillsRowOne].map((skill, index) => (
                                <span
                                    key={`${skill}-${index}`}
                                    className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-sm transition-colors duration-300 hover:border-blue-400 hover:text-blue-600">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Second Row */}
                    <div className="overflow-hidden">
                        <div className="flex w-max animate-marquee-reverse gap-4 group-hover:[animation-play-state:paused]">
                            {[...skillsRowTwo, ...skillsRowTwo].map((skill, index) => (
                                <span
                                    key={`${skill}-${index}`}
                                    className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-sm transition-colors duration-300 hover:border-blue-400 hover:text-blue-600" >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Skills;

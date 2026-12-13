
import aiIcon from "../assets/ai.png";
import communicationIcon from "../assets/communication.png";
import cssIcon from "../assets/css.png";
import devopsIcon from "../assets/devops.png";
import expressIcon from "../assets/express.png";
import gitIcon from "../assets/git.png";
import githubIcon from "../assets/github.png";
import htmlIcon from "../assets/html.png";
import javaIcon from "../assets/java.png";
import javascriptIcon from "../assets/js.png";
import mongodbIcon from "../assets/mongodb.png";
import nodeIcon from "../assets/node.png";
import problemSolvingIcon from "../assets/problemsolving.png";
import reactIcon from "../assets/react.png";
import responsiveIcon from "../assets/responsive.png";
import restApiIcon from "../assets/restAPI.png";
import sqlIcon from "../assets/sql.png";
import tailwindIcon from "../assets/tailwind.png";
import teamworkIcon from "../assets/teamwork.png";

const skillIcons = {
    HTML5: htmlIcon,
    CSS3: cssIcon,
    JavaScript: javascriptIcon,
    React: reactIcon,
    "Tailwind CSS": tailwindIcon,
    "Node.js": nodeIcon,
    MongoDB: mongodbIcon,
    "Express.js": expressIcon,
    Java: javaIcon,
    SQL: sqlIcon,
    AI: aiIcon,
    DevOps: devopsIcon,
    Git: gitIcon,
    GitHub: githubIcon,
    "Responsive Design": responsiveIcon,
    "REST API": restApiIcon,
    "Problem Solving": problemSolvingIcon,
    Communication: communicationIcon,
    Teamwork: teamworkIcon,
};

const skillsRowOne = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express.js", "Java", "SQL"];
const skillsRowTwo = ["AI", "DevOps", "Git", "GitHub", "Responsive Design", "REST API", "Problem Solving", "Communication", "Teamwork"];

function Skills() {
    return (
        <section
            id="skills"
            className="overflow-hidden bg-white py-10 transition-colors duration-300 dark:bg-black">
            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-600 dark:text-indigo-400">
                        What I Work With
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-zinc-100">
                        Skills & Technologies
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-zinc-400">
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
                                    className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition-colors duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800 dark:hover:text-indigo-400">
                                    <img src={skillIcons[skill]} alt="" className="mr-2 h-6 w-6 object-contain" />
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
                                    className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition-colors duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800 dark:hover:text-indigo-400">
                                    <img src={skillIcons[skill]} alt="" className="mr-2 h-6 w-6 object-contain" />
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

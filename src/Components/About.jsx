
import { FiArrowUpRight, FiCode, FiLayers, FiTarget } from "react-icons/fi";

function About() {
  const highlights = [
    {
      icon: <FiCode size={21} />,
      title: "Development",
      description: "Building responsive and user-friendly web applications.",
    },
    {
      icon: <FiLayers size={21} />,
      title: "Full Stack",
      description: "Working with frontend, backend and database technologies.",
    },
    {
      icon: <FiTarget size={21} />,
      title: "Problem Solving",
      description: "Learning, improving and finding practical solutions.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-50 py-28 text-slate-950 transition-colors duration-300 dark:bg-black dark:text-zinc-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Heading */}
        <div className="flex justify-center items-center gap-3 mb-16">
          <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>

          <p className="md:text-4xl text-xl font-bold tracking-[3px] uppercase text-slate-950 dark:text-zinc-100">
            About Me
          </p>
          <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              Turning ideas into{" "}
              <span className="text-blue-600 dark:text-indigo-400">
                digital
              </span>{" "}
              experiences .
            </h2>

            <div className="w-20 h-1 bg-blue-600 mt-9 mb-8 dark:bg-indigo-500"></div>

            <p className="text-gray-600 text-lg leading-8 dark:text-zinc-400">
              I'm a passionate MERN Stack Developer interested in
              building modern and responsive web applications.
              I enjoy working across the frontend and backend,
              creating useful features and turning ideas into
              functional digital experiences.
            </p>

            <p className="text-gray-600 text-lg leading-8 mt-5 dark:text-zinc-400">
              I continuously explore new technologies, strengthen
              my development skills and improve my approach to
              solving real-world problems through code.
            </p>

            <a
              href="#projects"
              className="inline-flex items-center gap-3 mt-9 text-blue-600 font-semibold group dark:text-indigo-400"
            >
              Explore My Projects

              <FiArrowUpRight
                size={19}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>
          </div>

          {/* Right Content */}
          <div className="lg:pt-3">

            <div className="border-t border-gray-300 dark:border-zinc-800">

              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="flex gap-6 py-8 border-b border-gray-300 dark:border-zinc-800"
                >

                  <div className="text-blue-600 mt-1 dark:text-indigo-400">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-xs tracking-[2px] text-gray-400 mb-2 dark:text-zinc-600">
                      0{index + 1}
                    </p>

                    <h3 className="text-xl font-semibold mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 leading-7 dark:text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;

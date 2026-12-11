import {FiArrowUpRight,FiDownload,} from "react-icons/fi";
import { FaReact, FaNodeJs,} from "react-icons/fa";
import { SiExpress, SiMongodb, SiTailwindcss,} from "react-icons/si";
import profile from "../assets/profile.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen overflow-hidden bg-(--bg-primary) text-(--text-primary) transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16">

        {/* Introduction Label */}
        <div className="flex flex-wrap items-center gap-4 mb-12">

          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)"></span>

            <p className="text-xs tracking-[3px] font-semibold text-gray-500 uppercase">
              Full Stack Developer
            </p>
          </div>

          <span className="text-gray-400 text-xs">/</span>

          {/* Opportunity Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Available for Opportunities
          </div>

        </div>

        {/* Main Hero Layout */}
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">

          {/* Left Content */}
          <div className="relative z-10">

            <p className="text-lg text-gray-500 mb-5">
              Hello, I'm Srikanth
            </p>

            <h1 className="text-6xl sm:text-7xl lg:text-[100px] font-bold leading-[0.95] tracking-[-5px]">
              Building

              <span className="block text-(--accent)">
                Digital.
              </span>

              <span className="block">
                Experiences.
              </span>
            </h1>

            <div className="w-20 h-1 bg-accent mt-9"></div>

            <h2 className="text-2xl font-semibold mt-7">
              MERN Stack Developer
            </h2>

            <p className="max-w-lg text-gray-600 leading-8 mt-4 text-base sm:text-lg">
              I build responsive web applications using modern
              technologies. From interactive React interfaces
              to backend APIs and database integration, I enjoy
              turning ideas into practical web experiences.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#projects"
                className="group flex items-center gap-4 bg-(--accent) hover:bg-(--accent-hover) text-white px-7 py-4 rounded-md font-medium transition"
              >
                Explore My Work

                <FiArrowUpRight
                  size={20}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                />
              </a>

              <a
                href=""
                download
                className="flex items-center gap-3 border border-gray-300 px-7 py-4 rounded-md font-medium hover:border-(--accent) hover:text-(--accent) transition"
              >
                <FiDownload size={19} />

                Download Resume
              </a>

            </div>

          </div>

          {/* Right Profile Image */}
          <div className="relative max-w-110 w-full mx-auto lg:ml-auto">

            {/* Background Shape */}
            <div className="absolute -top-6 -right-6 w-full h-full bg-(--profile-bg)"></div>

            {/* Profile Image */}
            <div className="relative h-108 sm:h-132 overflow-hidden bg-gray-200">

              <img
                src={profile}
                alt="Srikanth - MERN Stack Developer"
                className="w-full h-full object-cover object-center"
              />

            </div>

            {/* Image Label */}
            <div className="absolute -bottom-5 -left-5 bg-(--accent) text-white px-6 py-4">

              <p className="text-xs tracking-[2px] uppercase text-blue-100">
                My Approach
              </p>

              <p className="text-base font-semibold mt-1">
                Design. Develop. Deliver.
              </p>

            </div>

            {/* Side Decoration */}
            <div className="absolute -right-8 top-12 hidden sm:block">
              <p className="text-xs tracking-[4px] uppercase text-gray-400 [writing-mode:vertical-rl]">
                Creative Developer
              </p>
            </div>

          </div>

        </div>

        {/* Technology Stack */}
        <div className="mt-24 pt-7 border-t  border-gray-300">

          <p className="text-xs tracking-[3px] flex justify-center items-center uppercase text-gray-500 mb-7">
            Technologies I Work With
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">

            {/* React */}
            <div className="flex items-center gap-2">
              <FaReact size={23} className="text-blue-400" />
              <span className="text-sm font-semibold">
                React.js
              </span>
            </div>

            {/* Node.js */}
            <div className="flex items-center gap-2">
              <FaNodeJs size={23} className="text-green-500" />
              <span className="text-sm font-semibold">
                Node.js
              </span>
            </div>

            {/* Express */}
            <div className="flex items-center gap-2">
              <SiExpress size={23} className="text-gray-800" />
              <span className="text-sm font-semibold">
                Express.js
              </span>
            </div>

            {/* MongoDB */}
            <div className="flex items-center gap-2">
              <SiMongodb size={23} className="text-green-500" />
              <span className="text-sm font-semibold">
                MongoDB
              </span>
            </div>

            {/* Tailwind CSS */}
            <div className="flex items-center gap-2">
              <SiTailwindcss size={23} className="text-blue-400" />
              <span className="text-sm font-semibold">
                Tailwind CSS
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;

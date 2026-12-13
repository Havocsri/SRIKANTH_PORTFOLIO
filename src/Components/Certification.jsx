import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

import guvi from "../assets/guvi.jpeg";
import intern from "../assets/intern.pdf";

const certificates = [
  {
    id: 1,
    type: "CERTIFICATION",
    title: "Full Stack Development with AI ",
    organization: "GUVI | HCL",
    issuedBy: "IITM Pravartak",
    date: "December 10, 2026",
    duration: "5 Months",
    image: guvi,
    skills: ["Full Stack Development", "AI Tools"],
  },
  {
    id: 2,
    type: "INTERNSHIP",
    title: "Web Development Internship",
    organization: "Codomax Digital Solutions",
    issuedBy: "Codomax Digital Solutions",
    date: "November 27, 2026",
    duration: "1 Month",
    image: intern,
    skills: ["Web Development"],
  },

  // Add future certificates here
];

function Certificates() {
  return (
    <section id="certificates" className="bg-white py-24 transition-colors duration-300 dark:bg-black">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mb-14 text-center">

          <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
            ACHIEVEMENTS
            <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
          </p>

          <h2 className="text-4xl font-bold tracking-[3px] text-slate-900 md:text-5xl dark:text-zinc-100">
            Certifications
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500 dark:text-zinc-400">
            Professional certifications and internship experiences
            that reflect my continuous learning journey.
          </p>

        </div>

        {/* Certificate Cards */}
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 sm:grid-cols-3">

          {certificates.map((certificate) => (
            <div
              key={certificate.id}
              className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:-translate-y-2 dark:hover:border-indigo-500/30 dark:hover:shadow-2xl dark:hover:shadow-indigo-950/40"
            >

              {/* Award Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-400 dark:ring-1 dark:ring-inset dark:ring-indigo-400/10 dark:group-hover:bg-indigo-500 dark:group-hover:text-white">
                <FaAward size={23} />
              </div>

              {/* Certificate Details */}
              <div className="flex flex-1 flex-col">

                <p className="mt-5 text-xs font-semibold tracking-wider text-indigo-600 dark:text-indigo-400">
                  {certificate.type}
                </p>

                <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 dark:text-zinc-100">
                  {certificate.title}
                </h3>

                <p className="mt-3 min-h-7 text-sm font-semibold text-slate-700 dark:text-zinc-300">
                  {certificate.organization}
                </p>

                <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                  Issued by {certificate.issuedBy}
                </p>

                {/* Date and Duration */}
                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">

                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    <span className="font-medium text-slate-700 dark:text-zinc-300">
                      Issued:
                    </span>{" "}
                    {certificate.date}
                  </p>

                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    <span className="font-medium text-slate-700 dark:text-zinc-300">
                      Duration:
                    </span>{" "}
                    {certificate.duration}
                  </p>

                </div>

                {/* Skills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border dark:border-slate-800 dark:bg-slate-950 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* View Certificate */}
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-lg dark:bg-indigo-500 dark:shadow-md dark:shadow-indigo-500/50 dark:hover:bg-indigo-400 dark:hover:shadow-indigo-400/50"
                >
                  View Certificate
                  <FaExternalLinkAlt size={11} />
                </a>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Certificates;
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

import guvi from "../assets/guvi.jpeg";
import intern from "../assets/intern.pdf";
import cisco from '../assets/js.pdf';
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
  {
    id: 3,
    type: "CERTIFICATION",
    title: "JavaScript Essentials 1",
    organization: "Cisco Networking Academy",
    issuedBy: "Networking Academy",
    date: "October 16, 2026",
    //duration: "40 Hours",
    image: cisco,
    skills: ["JavaScript"],
  },

];

function Certificates() {
  return (
    <section id="certificates" className="bg-slate-50 py-24 transition-colors duration-300 dark:bg-black">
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
              className="group flex h-full flex-col rounded-xl border border-sky-100 bg-sky-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:-translate-y-2 dark:hover:border-sky-500"
            >

              {/* Award Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 transition-all duration-300 group-hover:bg-sky-600 group-hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400 dark:group-hover:bg-sky-600 dark:group-hover:text-white">
                <FaAward size={23} />
              </div>

              {/* Certificate Details */}
              <div className="flex flex-1 flex-col">

                <p className="mt-5 text-xs font-semibold tracking-wider text-sky-600 dark:text-sky-400">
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

                  {certificate.duration ? (
                    <p className="text-sm text-slate-500 dark:text-zinc-400">
                      <span className="font-medium text-slate-700 dark:text-zinc-300">
                        Duration:
                      </span>{" "}
                      {certificate.duration}
                    </p>
                  ) : (
                    <p aria-hidden="true" className="h-5" />
                  )}

                </div>

                {/* Skills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-stone-300 bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-700 dark:border-slate-800 dark:bg-slate-950 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* View Certificate */}
                <a
                  href={certificate.image}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-lg dark:bg-sky-600 dark:hover:bg-sky-500"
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
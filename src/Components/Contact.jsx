import { FaEnvelope, FaGithub, FaLinkedin, FaArrowUpRightFromSquare, FaPaperPlane, } from "react-icons/fa6";

function Contact() {
  const contactLinks = [
    {
      title: "Email",
      value: "your.email@gmail.com",
      icon: <FaEnvelope />,
      link: "mailto:havocsri4648@gmail.com",
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/sri-kanth-3b178529a/",
    },
    {
      title: "GitHub",
      value: "Explore my projects",
      icon: <FaGithub />,
      link: "https://github.com/Havocsri",
    },
  ];

  return (
    <section id="contact" className="bg-slate-50 py-14 transition-colors duration-300 dark:bg-black">
      <div className="mx-auto max-w-7xl px-5">

        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-zinc-100">
            Let's Connect
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-zinc-400">
            I'm always open to discussing new opportunities,
            interesting projects, and collaborations.
            Feel free to reach out!
          </p>
        </div>

        {/* Contact Content */}
        <div className="mx-auto max-w-6xl">

          {/* Main Card */}
          <div className="rounded-2xl border border-sky-100 bg-sky-50 p-6 shadow-sm transition-colors duration-300 sm:p-10 dark:border-slate-800 dark:bg-slate-900">

            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-sky-200 bg-white text-2xl text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400">
                <FaPaperPlane />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-zinc-100">
                Have a project in mind ?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-zinc-400">
                Let's work together and create something meaningful.
              </p>
            </div>

            {/* Contact Links */}
            <div className="grid gap-4 sm:grid-cols-3">
              {contactLinks.map((item) => (
                <a
                  key={item.title}
                  href={item.link}
                  target={item.title === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-sky-600 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-sky-500"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-lg text-sky-600 transition-colors duration-300 group-hover:bg-sky-600 group-hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-sky-400 dark:group-hover:bg-sky-600 dark:group-hover:text-white">
                    {item.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-xs truncate  text-slate-500 dark:text-zinc-400">
                      {item.value}
                    </p>
                  </div>

                  <FaArrowUpRightFromSquare className="shrink-0 text-xs text-slate-400 transition-colors group-hover:text-sky-600 dark:text-zinc-600 dark:group-hover:text-sky-400" />
                </a>
              ))}
            </div>

          </div>

          {/* Bottom Text */}
          <p className="mt-10 text-center text-sm text-slate-500 dark:text-zinc-400">
            Looking forward to hearing from you !
          </p>

        </div>
      </div>
    </section>
  );
}

export default Contact;
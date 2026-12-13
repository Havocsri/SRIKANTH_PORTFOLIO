import { useEffect, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function GitHubActivity() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGitHubProfile = async () => {
      try {
        const response = await fetch("https://api.github.com/users/Havocsri");

        if (!response.ok) {
          throw new Error("Unable to fetch GitHub profile");
        }

        const data = await response.json();
        setProfile(data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchGitHubProfile();
  }, []);

  return (
    <section className="bg-white py-6 transition-colors duration-300 dark:bg-black">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mb-14 text-center">

          <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
            OPEN SOURCE
            <span className="h-px w-8 bg-indigo-600 dark:bg-indigo-400"></span>
          </p>

          <h2 className="text-4xl font-bold tracking-[3px] text-slate-900 md:text-5xl dark:text-zinc-100">
            GitHub Activity
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500 dark:text-zinc-400">
            Exploring, building and contributing to projects
            while continuously improving my development skills.
          </p>

        </div>

        {/* GitHub Card */}
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_20px_60px_-30px_rgba(99,102,241,0.45)] md:p-8">

          {/* Profile */}
          {error ? (
            <p className="text-center text-sm text-red-500">
              {error}
            </p>
          ) : profile ? (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

              <div className="flex items-center gap-4">

                <img
                  src={profile.avatar_url}
                  alt="GitHub Profile"
                  className="h-14 w-14 rounded-full border border-slate-200 dark:border-slate-700 dark:ring-2 dark:ring-indigo-500/20"
                />

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">
                    {profile.name || profile.login}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    @{profile.login}
                  </p>
                </div>

              </div>

              <p className="text-sm text-slate-500 dark:text-zinc-400">
                {profile.public_repos} Public Repositories
              </p>

            </div>
          ) : (
            <p className="mb-8 text-center text-sm text-slate-400 dark:text-zinc-500">
              Loading GitHub profile...
            </p>
          )}

          {/* Contribution Graph */}
          <div className="overflow-x-auto rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">

            <img
              src="https://ghchart.rshah.org/6366f1/Havocsri"
              alt="GitHub Contribution Graph"
              className="mx-auto min-w-163 w-full"
            />

          </div>

          {/* GitHub Profile Button */}
          <div className="mt-8 flex justify-center">

            <a
              href="https://github.com/Havocsri"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-lg dark:bg-indigo-500 dark:shadow-md dark:shadow-indigo-500/50 dark:hover:bg-indigo-400"
            >
              <FaGithub size={19} />
              View GitHub Profile
              <FaExternalLinkAlt size={11} />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default GitHubActivity;
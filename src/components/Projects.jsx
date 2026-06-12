import React, { useEffect, useState } from "react";
import circle from "../assets/svg/Document.svg";
import letterN from "../assets/svg/n-yellow.svg";

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          "https://api.github.com/users/PhoenixUchiha/repos?per_page=10&sort=pushed"
        );

        if (!response.ok) {
          throw new Error(`GitHub API Error: ${response.status}`);
        }

        const data = await response.json();

        const latestRepos = data
          .filter((repo) => !repo.private && !repo.fork)
          .sort(
            (a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)
          )
          .slice(0, 3);

        setRepos(latestRepos);
      } catch (error) {
        console.error("Failed to fetch repositories:", error);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section
      id="projects"
      className="relative max-w-7xl mx-auto px-gutter py-section-gap overflow-hidden"
    >
      {/* Floating Decorations */}

      <div
        className="absolute top-20 right-8 hidden lg:block animate-float"
        style={{ animationDelay: "-1s" }}
      >
        <img
          src={letterN}
          alt="N"
          className="w-24 h-24 opacity-70 rotate-12 select-none pointer-events-none"
        />
      </div>

      <div className="absolute bottom-16 left-6 hidden lg:block animate-float">
        <img
          src={circle}
          alt=""
          className="w-24 h-24 opacity-40 select-none pointer-events-none"
        />
      </div>

      {/* Heading */}

      <div className="mb-16 select-none leading-none">
        <h2
          className="
            paint-rough
            text-white
            text-[70px]
            md:text-[120px]
            lg:text-[150px]
            leading-[0.75]
            rotate-[-4deg]
          "
        >
          GITHUB
        </h2>

        <h2
          className="
            paint-rough
            text-primary
            text-[70px]
            md:text-[120px]
            lg:text-[150px]
            leading-[0.75]
            rotate-[-4deg]
            -mt-4
          "
        >
          PROJECTS!
        </h2>

        <p className="text-on-surface-variant text-lg mt-8 max-w-xl">
          Some of my latest projects and experiments pulled directly from GitHub.
        </p>
      </div>

      {/* Content */}

      {loading ? (
        <div className="flex justify-center py-20">
          <p className="text-on-surface-variant text-lg">
            Loading latest repositories...
          </p>
        </div>
      ) : repos.length === 0 ? (
        <div className="flex justify-center py-20">
          <p className="text-on-surface-variant text-lg">
            No public repositories found.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {repos.map((repo, index) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div
                className={`
                  h-full rounded-2xl p-7 shadow-xl
                  transition-all duration-300
                  hover:-translate-y-3 hover:scale-[1.02]
                  ${
                    index === 0
                      ? "glass-card rotate-[-2deg]"
                      : index === 1
                      ? "bg-primary text-black rotate-[1deg]"
                      : "border-2 border-dashed border-primary rotate-[-1deg]"
                  }
                `}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`text-xs uppercase tracking-[0.2em] ${
                      index === 1
                        ? "text-black/70"
                        : "text-primary"
                    }`}
                  >
                    Latest Repo
                  </span>

                  <span className="text-lg">↗</span>
                </div>

                <h3 className="text-2xl font-bold uppercase break-words mb-4">
                  {repo.name.replace(/-/g, " ")}
                </h3>

                <p
                  className={`leading-relaxed min-h-[100px] ${
                    index === 1
                      ? "text-black/80"
                      : "text-on-surface-variant"
                  }`}
                >
                  {repo.description ||
                    "A project built while learning, experimenting, and exploring new technologies."}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {repo.language && (
                    <span
                      className={`
                        px-3 py-1 rounded-full text-xs border
                        ${
                          index === 1
                            ? "border-black/30"
                            : "border-primary"
                        }
                      `}
                    >
                      {repo.language}
                    </span>
                  )}

                  <span
                    className={`
                      px-3 py-1 rounded-full text-xs border
                      ${
                        index === 1
                          ? "border-black/30"
                          : "border-primary"
                      }
                    `}
                  >
                    ⭐ {repo.stargazers_count}
                  </span>

                  <span
                    className={`
                      px-3 py-1 rounded-full text-xs border
                      ${
                        index === 1
                          ? "border-black/30"
                          : "border-primary"
                      }
                    `}
                  >
                    🍴 {repo.forks_count}
                  </span>
                </div>

                <div
                  className={`mt-8 font-bold uppercase text-sm ${
                    index === 1
                      ? "text-black"
                      : "text-primary"
                  }`}
                >
                  View Repository →
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
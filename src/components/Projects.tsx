"use client";
import { useState } from "react";

const projects = [
  {
    title: "Bloom Shop",
    description:
      "A full-stack e-commerce platform with serverless backend, real-time inventory, Stripe payments, and a dreamy floral UI.",
    tags: ["Next.js", "AWS Lambda", "DynamoDB", "Stripe"],
    emoji: "🌸",
    gradient: "from-pink-200 to-rose-200",
    category: "Fullstack",
    live: "#",
    code: "#",
  },
  {
    title: "CloudNotes",
    description:
      "A beautiful notes app with real-time sync powered by AWS Amplify & AppSync GraphQL. Markdown support and cute themes.",
    tags: ["React", "GraphQL", "AWS Amplify", "Tailwind"],
    emoji: "📒",
    gradient: "from-purple-200 to-fuchsia-200",
    category: "Cloud",
    live: "#",
    code: "#",
  },
  {
    title: "Petal UI",
    description:
      "An open-source component library with soft, accessible, feminine-friendly design tokens. 50+ components.",
    tags: ["React", "Storybook", "TypeScript", "CSS"],
    emoji: "🌺",
    gradient: "from-fuchsia-200 to-pink-200",
    category: "Design",
    live: "#",
    code: "#",
  },
  {
    title: "SkyDash",
    description:
      "A serverless analytics dashboard for cloud resources — visualise AWS costs, lambda metrics, and S3 usage at a glance.",
    tags: ["Next.js", "Serverless", "AWS", "Charts"],
    emoji: "☁️",
    gradient: "from-sky-100 to-purple-200",
    category: "Cloud",
    live: "#",
    code: "#",
  },
  {
    title: "Moodboard AI",
    description:
      "Generate mood boards from a text prompt using OpenAI + Unsplash. Export as PDF or share via link.",
    tags: ["Next.js", "OpenAI", "Unsplash API", "Vercel"],
    emoji: "🎨",
    gradient: "from-yellow-100 to-pink-200",
    category: "AI",
    live: "#",
    code: "#",
  },
  {
    title: "Auth Starter Kit",
    description:
      "Serverless authentication boilerplate with AWS Cognito, email magic links, and role-based access control.",
    tags: ["Node.js", "AWS Cognito", "Lambda", "JWT"],
    emoji: "🔐",
    gradient: "from-rose-100 to-purple-200",
    category: "Fullstack",
    live: "#",
    code: "#",
  },
];

const categories = ["All", "Fullstack", "Cloud", "Design", "AI"];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-100/50 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-pink-400 text-sm font-semibold tracking-widest uppercase">
            ✿ My Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mt-2">
            Featured Projects
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300" />
            <span className="text-pink-300 text-lg">🌷</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300" />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-md"
                  : "glass border border-pink-200/60 text-rose-700 hover:bg-pink-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="glass rounded-3xl overflow-hidden card-hover border border-pink-100/80 shadow-sm group"
            >
              {/* Card banner */}
              <div className={`h-36 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {project.emoji}
                </span>
                <div className="absolute top-3 right-3">
                  <span className="text-xs px-2 py-1 rounded-full bg-white/60 backdrop-blur-sm text-rose-700 font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="font-bold text-lg text-rose-800 mb-2">{project.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-pink-50 border border-pink-200/60 text-pink-600 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.live}
                    className="flex-1 text-center py-2 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.code}
                    className="flex-1 text-center py-2 rounded-xl border border-pink-200 text-rose-700 text-sm font-semibold hover:bg-pink-50 transition-colors"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-pink-300 text-pink-600 font-semibold hover:bg-pink-50 hover:scale-105 transition-all duration-300"
          >
            <span>🐙</span> See All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

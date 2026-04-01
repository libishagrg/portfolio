"use client";
import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "from-pink-400 to-rose-400",
    skills: [
      { name: "React / Next.js", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Figma / UI Design", level: 80 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    color: "from-purple-400 to-fuchsia-400",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Python", level: 82 },
      { name: "REST & GraphQL", level: 86 },
      { name: "PostgreSQL", level: 78 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    color: "from-fuchsia-400 to-purple-500",
    skills: [
      { name: "AWS (Lambda, S3, DynamoDB)", level: 85 },
      { name: "Serverless Framework", level: 88 },
      { name: "Docker & CI/CD", level: 75 },
      { name: "Terraform", level: 70 },
    ],
  },
];

const techBadges = [
  "React", "Next.js", "TypeScript", "Tailwind", "Node.js",
  "AWS", "Serverless", "Python", "Docker", "PostgreSQL",
  "GraphQL", "Figma", "Git", "Vercel", "Lambda",
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-rose-800">{name}</span>
        <span className="text-pink-500 font-semibold">{level}%</span>
      </div>
      <div className="h-2 bg-pink-100 rounded-full overflow-hidden">
        <div
          className="h-full skill-bar rounded-full"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-pink-50/50 to-purple-50/50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 right-20 w-40 h-40 bg-pink-200 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-56 h-56 bg-purple-200 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-pink-400 text-sm font-semibold tracking-widest uppercase">
            ✿ What I Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mt-2">
            Skills & Tools
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300" />
            <span className="text-pink-300 text-lg">💫</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300" />
          </div>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="glass rounded-3xl p-6 card-hover border border-pink-100/80 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl shadow-md`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-lg text-rose-800">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 150} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <div className="text-center">
          <p className="text-pink-400 text-sm font-semibold tracking-widest uppercase mb-6">
            ✦ Technologies I Love
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((tech, i) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full glass border border-pink-200/60 text-sm font-medium text-rose-700 hover:bg-pink-100/60 hover:scale-105 transition-all duration-300 cursor-default shadow-sm"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

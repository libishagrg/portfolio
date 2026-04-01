"use client";
import { useEffect, useState } from "react";

const roles = [
  "Full-Stack Developer",
  "UI/UX Designer",
  "Creative Coder",
  "Cloud Architect",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
    let i = typing ? 0 : current.length;

    const interval = setInterval(() => {
      if (typing) {
        setDisplayed(current.slice(0, i + 1));
        i++;
        if (i > current.length) {
          clearInterval(interval);
          setTimeout(() => setTyping(false), 1800);
        }
      } else {
        setDisplayed(current.slice(0, i - 1));
        i--;
        if (i < 0) {
          clearInterval(interval);
          setRoleIdx((prev) => (prev + 1) % roles.length);
          setTyping(true);
        }
      }
    }, 80);

    return () => clearInterval(interval);
  }, [roleIdx, typing]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200/50 rounded-full blur-3xl animate-blob" />
      <div
        className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200/50 rounded-full blur-3xl animate-blob"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-100/40 rounded-full blur-3xl animate-blob"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Floating petals */}
      {["🌸", "✿", "🌷", "💮", "🌺", "✦"].map((petal, i) => (
        <span
          key={i}
          className="absolute text-2xl opacity-40 animate-float select-none pointer-events-none"
          style={{
            top: `${10 + i * 14}%`,
            left: `${5 + i * 15}%`,
            animationDelay: `${i * 0.7}s`,
            fontSize: `${1 + (i % 3) * 0.5}rem`,
          }}
        >
          {petal}
        </span>
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 pt-20">
        {/* Text */}
        <div className="flex-1 text-center md:text-left animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100/80 border border-pink-200/60 text-pink-600 text-sm font-medium mb-6 shadow-sm">
            <span className="animate-sparkle">✨</span>
            <span>Available for work</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
            <span className="block text-rose-800/90">Hi, I&apos;m</span>
            <span className="gradient-text">Libisha ✿</span>
          </h1>

          <p className="text-xl md:text-2xl text-purple-700/80 font-light mb-2 min-h-[2rem]">
            <span className="border-r-2 border-pink-400 pr-1">{displayed}</span>
          </p>

          <p className="text-gray-500 text-lg max-w-md mt-4 mb-8 leading-relaxed">
            Crafting beautiful, performant digital experiences with love and
            pixel-perfect attention to detail. ☁️
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-pink-300/60 hover:scale-105 transition-all duration-300"
            >
              View My Work 🌸
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full border-2 border-pink-300 text-pink-600 font-semibold hover:bg-pink-50 hover:border-pink-400 transition-all duration-300"
            >
              Get in Touch 💌
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5 mt-8 justify-center md:justify-start">
            {[
              { icon: "🐙", label: "GitHub", href: "#" },
              { icon: "💼", label: "LinkedIn", href: "#" },
              { icon: "🐦", label: "Twitter", href: "#" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-lg hover:scale-110 hover:shadow-md transition-all duration-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Avatar / photo area */}
        <div className="flex-shrink-0 animate-float">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-300 via-purple-300 to-rose-300 p-1 shadow-2xl pink-glow">
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                {/* Avatar placeholder — replace src with your image */}
                <div className="w-full h-full bg-gradient-to-br from-pink-200 via-fuchsia-100 to-purple-200 flex flex-col items-center justify-center gap-3">
                  <div className="text-7xl">👩🏻‍💻</div>
                  <p className="text-pink-500 text-xs font-medium tracking-widest uppercase">
                    Your Photo Here
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 glass rounded-2xl px-3 py-2 shadow-md text-sm font-semibold text-purple-700 flex items-center gap-1 animate-float" style={{ animationDelay: "1s" }}>
              <span>🚀</span> Next.js
            </div>
            <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-3 py-2 shadow-md text-sm font-semibold text-pink-700 flex items-center gap-1 animate-float" style={{ animationDelay: "0.5s" }}>
              <span>☁️</span> AWS
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-pink-400 opacity-70">
        <span className="text-xs tracking-widest uppercase font-light">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-pink-400 to-transparent" />
      </div>
    </section>
  );
}

"use client";

const facts = [
  { icon: "🎓", label: "Education", value: "B.Sc. Computer Science" },
  { icon: "💼", label: "Experience", value: "3+ Years" },
  { icon: "🌍", label: "Location", value: "Nepal / Remote" },
  { icon: "🌸", label: "Hobbies", value: "Design · Music · Travel" },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100/60 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-100/60 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-16">
          <span className="text-pink-400 text-sm font-semibold tracking-widest uppercase">
            ✿ Get to Know Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mt-2">
            About Me
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300" />
            <span className="text-pink-300 text-lg">🌸</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image / illustration side */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-80 md:w-80 md:h-96">
              {/* Main card */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-200 via-fuchsia-100 to-purple-200 shadow-xl pink-glow flex flex-col items-center justify-center gap-4 p-6">
                <div className="text-8xl">🌸</div>
                <p
                  className="text-pink-600 text-center text-sm font-medium leading-relaxed"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  &ldquo;I build things that<br />make people smile.&rdquo;
                </p>
                <div className="flex gap-2 mt-2">
                  {["💻", "🎨", "☁️", "✨"].map((e, i) => (
                    <span key={i} className="text-xl">{e}</span>
                  ))}
                </div>
              </div>
              {/* Decorative sticker */}
              <div className="absolute -top-5 -right-5 bg-yellow-100 border-2 border-yellow-200 rounded-2xl px-3 py-2 shadow-md rotate-6 text-sm font-bold text-yellow-600">
                Hello! 👋
              </div>
              <div className="absolute -bottom-5 -left-5 bg-pink-100 border-2 border-pink-200 rounded-2xl px-3 py-2 shadow-md -rotate-3 text-sm font-bold text-pink-600">
                Let&apos;s Build ✦
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-6">
            <p className="text-gray-600 text-lg leading-relaxed">
              Hey there! I&apos;m{" "}
              <span className="font-semibold text-pink-600">Libisha Gurung</span>{" "}
              — a passionate full-stack developer who loves blending creativity
              with clean code. I believe great software should be both functional
              and beautiful.
            </p>
            <p className="text-gray-500 leading-relaxed">
              From building serverless cloud architectures on AWS to crafting
              pixel-perfect React interfaces, I bring ideas to life with care and
              precision. When I&apos;m not coding, you&apos;ll find me exploring new
              design trends, listening to lo-fi, or dreaming up the next
              project. 🌙
            </p>

            {/* Facts grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="glass rounded-2xl p-4 card-hover border border-pink-100/80"
                >
                  <div className="text-2xl mb-1">{f.icon}</div>
                  <p className="text-xs text-pink-400 uppercase tracking-wider font-medium">
                    {f.label}
                  </p>
                  <p className="text-sm font-semibold text-rose-800 mt-0.5">
                    {f.value}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full border-2 border-pink-300 text-pink-600 font-semibold hover:bg-pink-50 transition-all duration-300 hover:scale-105"
            >
              <span>📄</span> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

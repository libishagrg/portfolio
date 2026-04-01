export default function Footer() {
  return (
    <footer className="py-10 bg-gradient-to-b from-pink-50/50 to-rose-50 border-t border-pink-100/60">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl animate-sparkle">✿</span>
          <span
            className="font-bold text-lg gradient-text"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Libisha Gurung
          </span>
        </div>

        <p className="text-gray-400 text-sm text-center">
          Made with{" "}
          <span className="text-pink-500">💖</span>{" "}
          using Next.js & Tailwind CSS · {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-4">
          {[
            { label: "GitHub", icon: "🐙", href: "#" },
            { label: "LinkedIn", icon: "💼", href: "#" },
            { label: "Twitter", icon: "🐦", href: "#" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-base hover:scale-110 hover:shadow-md transition-all duration-300 border border-pink-200/60"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="text-center mt-6">
        <p className="text-pink-300 text-xs tracking-widest">
          🌸 &nbsp; Crafting beauty in every line of code &nbsp; 🌸
        </p>
      </div>
    </footer>
  );
}

"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-purple-50/50 to-pink-50/80 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-200/40 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="text-pink-400 text-sm font-semibold tracking-widest uppercase">
            ✿ Let&apos;s Connect
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mt-2">
            Get In Touch
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300" />
            <span className="text-pink-300 text-lg">💌</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300" />
          </div>
          <p className="text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
            Have a project in mind or just want to say hi? My inbox is always
            open. Let&apos;s create something magical together! ✨
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact info */}
          <div className="space-y-5">
            {[
              { icon: "📧", label: "Email", value: "hello@libisha.dev", href: "mailto:hello@libisha.dev" },
              { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/libisha", href: "#" },
              { icon: "🐙", label: "GitHub", value: "github.com/libisha", href: "#" },
              { icon: "📍", label: "Location", value: "Kathmandu, Nepal (Open to Remote)", href: null },
            ].map((item) => (
              <div key={item.label} className="glass rounded-2xl p-5 flex items-center gap-4 card-hover border border-pink-100/80 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center text-2xl flex-shrink-0 shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-pink-400 uppercase tracking-wider font-medium">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-semibold text-rose-700 hover:text-pink-500 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-rose-700">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="glass rounded-3xl p-7 border border-pink-100/80 shadow-md pink-glow">
            {sent ? (
              <div className="text-center py-10 space-y-4">
                <div className="text-6xl animate-float">💌</div>
                <h3 className="text-xl font-bold gradient-text">Message Sent!</h3>
                <p className="text-gray-500 text-sm">
                  Thank you so much! I&apos;ll get back to you soon. 🌸
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-4 px-6 py-2.5 rounded-full border-2 border-pink-300 text-pink-600 font-semibold hover:bg-pink-50 transition-all"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { name: "name", label: "Your Name", type: "text", placeholder: "Libisha Gurung" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "hello@email.com" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-pink-500 uppercase tracking-wider mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-pink-200/60 text-rose-800 placeholder-pink-300/70 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold text-pink-500 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/70 border border-pink-200/60 text-rose-800 placeholder-pink-300/70 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all resize-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 text-white font-semibold shadow-md hover:shadow-pink-300/60 hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:scale-100"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message <span>💌</span>
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, type FormEvent } from "react";
import { Copy, Download, GitBranch, Link2, Mail, MapPin, Phone, Send } from "lucide-react";
import toast from "react-hot-toast";
import PageLayout from "../layouts/PageLayout";
import { profile } from "../data/profile";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const copyValue = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    toast.success(`Copied ${label}: ${value}`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject || `Portfolio inquiry from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    window.location.href = mailto;
    toast.success("Opening your email client to send the message!");
  };

  return (
    <PageLayout>
      <section className="section-shell pt-8">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#1e3a8a]">
          Contact
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mt-3">
          Let’s Connect
        </h1>
        <p className="text-slate-600 mt-4 max-w-2xl leading-relaxed">
          I’m actively seeking Graduate Engineer Trainee, Data Analytics, AI/ML, and Full-Stack
          opportunities. Reach out directly or send a quick note below.
        </p>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 mt-12">
          {/* Contact Details */}
          <div className="space-y-4">
            <div className="editorial-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 min-w-0">
                <span className="p-3 rounded-xl bg-[#eff6ff] text-[#1e3a8a] shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-500">Email</p>
                  <p className="text-sm font-semibold text-slate-900 truncate">{profile.email}</p>
                </div>
              </a>
              <button
                onClick={() => copyValue("email", profile.email)}
                aria-label="Copy email"
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-[#1e3a8a] hover:border-slate-300 transition cursor-pointer shrink-0"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <div className="editorial-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="flex items-center gap-4 min-w-0">
                <span className="p-3 rounded-xl bg-teal-50 text-[#0f766e] shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-500">Phone</p>
                  <p className="text-sm font-semibold text-slate-900 truncate">{profile.phone}</p>
                </div>
              </a>
              <button
                onClick={() => copyValue("phone", profile.phone)}
                aria-label="Copy phone"
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-[#0f766e] hover:border-slate-300 transition cursor-pointer shrink-0"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <a href={profile.github} target="_blank" rel="noreferrer" className="editorial-card rounded-2xl p-5 flex items-center gap-4">
              <span className="p-3 rounded-xl bg-slate-100 text-slate-800">
                <GitBranch className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-mono text-slate-500">GitHub</p>
                <p className="text-sm font-semibold text-slate-900">github.com/Sindhurajpoot</p>
              </div>
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="editorial-card rounded-2xl p-5 flex items-center gap-4">
              <span className="p-3 rounded-xl bg-[#eff6ff] text-[#1e3a8a]">
                <Link2 className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-mono text-slate-500">LinkedIn</p>
                <p className="text-sm font-semibold text-slate-900">linkedin.com/in/sindhu-kumari-62a258290</p>
              </div>
            </a>

            <div className="editorial-card rounded-2xl p-5 flex items-center gap-4">
              <span className="p-3 rounded-xl bg-amber-50 text-[#b45309]">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-mono text-slate-500">Location</p>
                <p className="text-sm font-semibold text-slate-900">{profile.location}</p>
              </div>
            </div>

            <a
              href="/resume.pdf"
              download
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white text-sm font-semibold py-3.5 rounded-xl shadow-sm transition"
            >
              <Download className="w-4 h-4" />
              Download Resume PDF
            </a>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSubmit} className="editorial-card rounded-3xl p-7 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold font-display text-slate-900">Send a Message</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#1e3a8a] focus:bg-white transition"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#1e3a8a] focus:bg-white transition"
              />
            </div>

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#1e3a8a] focus:bg-white transition"
            />

            <textarea
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, project, or collaboration..."
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#1e3a8a] focus:bg-white transition resize-none"
            />

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white py-3.5 text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}

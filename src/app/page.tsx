"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  Cpu,
  Globe,
  Server,
  Terminal,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

// --- MAIN PAGE COMPONENT ---
export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  // DATA
  const skills = [
    { name: "Network Troubleshooting", icon: Globe },
    { name: "Hardware Maintenance", icon: Server },
    { name: "IT Support", icon: Terminal },
    { name: "IP Camera Setup", icon: Cpu },
    { name: "C Language", icon: Terminal },
    { name: "Python (Beginner)", icon: Terminal },
  ];

  const experience = [
    {
      role: "Client Manager",
      company: "GrayVally",
      location: "Dhaka",
      period: "Present",
      bullets: [
        "Manage sales data and reporting workflows.",
        "Coordinate with clients and internal teams to track deliverables and updates.",
        "Support day-to-day operational workflows to improve process consistency.",
      ],
    },
    {
      role: "IT Intern",
      company: "Partex Star Group Limited",
      location: "Dhaka",
      period: "Aug 2023 — Nov 2023",
      bullets: [
        "Restored network services by troubleshooting connectivity issues across domains.",
        "Managed hardware inventory and installed network protection software.",
        "Provided remote technical support to 200+ employees and set up IP cameras.",
      ],
    },
    {
      role: "Social Media Editor",
      company: "People's Bulletin",
      location: "Dhaka",
      period: "Jan 2023 — Mar 2023",
      bullets: [
        "Analyzed metrics to optimize social strategy and engagement.",
        "Collaborated on campaign coordination and content scheduling.",
      ],
    },
  ];

  const education = [
    {
      title: "B.Sc. in Computer Science",
      school: "University of Scholars",
      period: "2024 — 2028",
    },
    {
      title: "Diploma in Computer Engineering",
      school: "Daffodil Polytechnic Institute",
      period: "2019 — 2023",
    },
  ];

  const navLinks = [
    { label: "Overview", href: "#about" },
    { label: "Expertise", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              M
            </div>
            Mahin Mize
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-indigo-400 transition-colors">
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="px-4 py-2 rounded-full bg-white text-slate-950 font-semibold hover:bg-indigo-50 transition-colors"
            >
              Contact Me
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white"
          >
            {isNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isNavOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950 p-4 absolute w-full flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsNavOpen(false)}
                className="block text-lg font-medium text-slate-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsNavOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white text-slate-950 font-semibold"
            >
              Contact Me
            </Link>
          </div>
        )}
      </nav>

      <main className="pt-24 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
        
        {/* --- HERO SECTION --- */}
        <section id="about" className="relative grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-20 md:mb-32 min-h-[60vh]">
          <div className="z-10 order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Based in Gulshan 1, Dhaka
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6">
              Never rest <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-cyan-400">
                Until It&apos;s done
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Computer Science student and Client Manager at{" "}
              <Link
                href="https://grayvally.tech"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-slate-200 hover:text-indigo-300 transition-colors"
              >
                GrayVally
              </Link>
              , experienced in sales data management, client coordination, and operational workflows. Background in computer systems and networking with a current focus on cloud technologies, automation, and scalable system design.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:justify-center lg:justify-start">
              <Link
                href="#contact"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900/20"
              >
                Contact Me <ArrowRight size={18} />
              </Link>
              <Link
                href="https://grayvally.tech"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 text-slate-300 font-medium hover:bg-slate-800 transition-all"
              >
                GrayVally <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right Side (Static) */}
          <div className="relative h-100 lg:h-150 w-full order-1 lg:order-2">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md h-80 md:h-100 rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                <Image
                  src="/mahin.jpeg"
                  alt="Mahin Mize"
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 768px) 384px, 448px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- BENTO GRID STATS --- */}
        <section className="mb-20 md:mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
              <Briefcase className="text-indigo-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold text-white mb-1">2+ Years</h3>
              <p className="text-slate-400">Professional Experience in IT & Media</p>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
              <GraduationCap className="text-cyan-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold text-white mb-1">B.Sc. CS</h3>
              <p className="text-slate-400">Currently pursuing at University of Scholars</p>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-indigo-900/20 border border-indigo-500/20 backdrop-blur-sm">
              <Cpu className="text-indigo-300 mb-4" size={32} />
              <h3 className="text-2xl font-bold text-white mb-1">Tech Savvy</h3>
              <p className="text-indigo-200/70">Passionate about Hardware & AI Technologies</p>
            </div>
          </div>
        </section>

        {/* --- SKILLS SECTION --- */}
        <section id="skills" className="mb-20 md:mb-32 scroll-mt-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Technical Expertise</h2>
              <p className="text-slate-400">Tools and technologies I use to solve problems.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col items-center justify-center p-6 rounded-xl border border-slate-800 bg-slate-900/30 hover:border-indigo-500/50 hover:bg-slate-800 transition-all cursor-default"
              >
                <skill.icon className="text-slate-500 group-hover:text-indigo-400 transition-colors mb-3" size={28} />
                <span className="text-sm font-medium text-center text-slate-300 group-hover:text-white">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* --- EXPERIENCE & EDUCATION GRID --- */}
        <section id="experience" className="mb-20 md:mb-32 scroll-mt-24">
          <div className="grid lg:grid-cols-[2fr_1fr] gap-12">
            
            {/* Experience Column */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <Briefcase className="text-indigo-500" /> Work Experience
              </h2>
              <div className="space-y-8">
                {experience.map((job, idx) => (
                  <div key={idx} className="relative pl-6 sm:pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-slate-800">
                    <div className="absolute -left-1 top-2 h-2 w-2 rounded-full bg-indigo-500 ring-4 ring-slate-950" />
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                      <span className="text-xs font-mono text-slate-500 bg-slate-900 border border-slate-800 px-2 py-1 rounded">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-indigo-400 text-sm font-medium mb-4">{job.company} • {job.location}</p>
                    <ul className="space-y-2">
                      {job.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="text-slate-400 text-sm leading-relaxed flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-slate-600 shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Column */}
            <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-6 h-fit">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <GraduationCap className="text-cyan-500" /> Education
              </h2>
              <div className="space-y-8">
                {education.map((edu, idx) => (
                  <div key={idx}>
                    <h3 className="text-white font-medium">{edu.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{edu.school}</p>
                    <p className="text-xs text-slate-500 mt-2 font-mono">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* --- CONTACT FOOTER --- */}
        <section id="contact" className="relative rounded-3xl overflow-hidden bg-indigo-900/20 border border-indigo-500/20 p-6 sm:p-8 md:p-12 text-center">
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-slate-950/80 pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">Ready to collaborate?</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-8">
              I am currently working at GrayVally Software Solutions, but I am open to exciting opportunities and collaborations. Feel free to reach out via email or phone!
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <a
                href="mailto:mahin.mize@gmail.com"
                className="flex w-full md:w-auto items-center justify-center gap-3 px-6 py-4 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-200 transition-colors break-all"
              >
                <Mail size={20} /> mahin.mize@gmail.com
              </a>
              <a
                href="tel:+8801849995723"
                className="flex w-full md:w-auto items-center justify-center gap-3 px-6 py-4 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 border border-slate-700 transition-colors"
              >
                <Phone size={20} /> +880 1849-995723
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-20 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Mahin Mize. Built with Next.js 16 & Tailwind CSS.</p>
        </footer>

      </main>
    </div>
  );
}
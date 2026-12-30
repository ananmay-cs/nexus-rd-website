import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Link from "next/link";
import content from "@/data/content.json";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-x-hidden">
        <Hero />

        {/* Research Section */}
        <section id="research" className="py-24 mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Research Areas
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Pioneering core pillars of autonomous intelligence and scalable systems.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {content.researchAreas.map((area, index) => (
              <div
                key={area.id}
                className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-cyan-400/40 hover:-translate-y-1"
              >
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-3xl font-black text-cyan-400/50">
                    {area.number}
                  </span>
                  <h3 className="text-lg font-bold text-white">{area.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  {area.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {area.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-0.5 text-xs font-medium text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-t border-white/10 bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14 max-w-2xl">
              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Active Projects
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {content.projects.map((proj) => (
                <div
                  key={proj.codename}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#090D16] p-8"
                >
                  <span className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
                    {proj.codename}
                  </span>
                  <h3 className="mb-1 text-xl font-bold text-white">
                    {proj.name}
                  </h3>
                  <span className="mb-4 text-xs font-medium text-slate-500">
                    {proj.category}
                  </span>
                  <p className="flex-1 text-sm leading-relaxed text-slate-400">
                    {proj.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="text-xs text-slate-500">{proj.status}</span>
                    <span className="text-xs text-slate-500">
                      Lead: {proj.lead}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-24 mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Our Team
            </h2>
            <p className="mt-4 text-base text-slate-400">
              A multidisciplinary collective of architects, researchers, and engineers.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.team.map((member, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-lg font-black text-cyan-400">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-sm font-bold text-white">{member.name}</h3>
                <p className="mb-2 text-xs text-cyan-300">{member.role}</p>
                <p className="text-xs text-slate-500">{member.focus}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-white/10 bg-white/[0.02] py-24"
        >
          <div className="mx-auto max-w-2xl px-6 text-center">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Collaboration Paths
            </h2>
            <p className="mt-4 mb-10 text-base text-slate-400">
              Partner with us to advance autonomous intelligence.
            </p>
            <a
              href="mailto:partnerships@nexus-rd.lab"
              className="inline-block rounded-xl bg-cyan-400 px-8 py-3.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              Contact Our Team
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto max-w-7xl px-6 text-center text-xs text-slate-500">
            &copy; 2026 Nexus R&D. All rights reserved.
          </div>
        </footer>
      </main>
    </>
  );
}

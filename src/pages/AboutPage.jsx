import { Link } from "react-router-dom";
import {
  Building2,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Compass,
  Code2,
  Users,
  ArrowRight,
} from "lucide-react";
import {
  PERSONAL_INFO,
  LEADERSHIP_PILLARS,
  VENTURES,
  CAREER_TIMELINE,
  EDUCATION_HISTORY,
} from "../data/portfolioData";

const PILLAR_ICONS = [Compass, Code2, Users];

/**
 * AboutPage Component
 * Dedicated background & biography page detailing N. Nilupul Dissanayaka's
 * personal story, leadership philosophy, companies led, career timeline,
 * and academic credentials.
 */
export default function AboutPage() {
  return (
    <div>
      {/* =====================================================================
          1. PAGE HEADER BANNER (Soft Pastel Light Brown)
         ===================================================================== */}
      <section className="bg-[#F7F2EC] border-b border-[#EADFD3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9C7D60] mb-3">
              About &amp; Background
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight leading-tight">
              Engineering Discipline Meets Entrepreneurial Leadership
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#42546E] leading-relaxed">
              The story, academic foundation, and business ventures of{" "}
              <strong className="text-[#0B1F3A]">{PERSONAL_INFO.fullName}</strong> —
              building modern technology and multi-sector enterprises from Kandy, Sri
              Lanka.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EXECUTIVE BIOGRAPHY & LEADERSHIP PILLARS (Crisp White)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative max-w-[420px] mx-auto lg:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-[#EADFD3]"
                />
                <div className="relative rounded-2xl overflow-hidden bg-white border border-[#EADFD3] shadow-lg">
                  <img
                    src="/img1.jpg"
                    alt="N. Nilupul Dissanayaka — Executive Portrait"
                    className="w-full h-[380px] sm:h-[430px] object-cover object-top"
                  />
                  <div className="bg-[#0B1F3A] text-white px-6 py-5">
                    <p className="font-display text-base font-bold">
                      {PERSONAL_INFO.fullName}
                    </p>
                    <p className="text-xs text-[#C2A68C] mt-0.5">
                      Founder &amp; CEO · NetIT Technology &amp; Net Lanka Group
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Biography Narrative & Quote Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4 text-[#42546E] text-base leading-relaxed">
                <p>
                  <strong className="text-[#0B1F3A] font-semibold">
                    N. Nilupul Kavinda Dissanayaka
                  </strong>{" "}
                  is a Sri Lankan entrepreneur, software engineer, and corporate leader
                  based in Kandy. He serves as the{" "}
                  <strong className="text-[#0B1F3A]">Founder, Owner &amp; CEO</strong> of{" "}
                  <strong className="text-[#1E4E8C]">NetIT Technology</strong>{" "}
                  (established December 2022) and the{" "}
                  <strong className="text-[#0B1F3A]">
                    Founder, Chairman &amp; Group CEO
                  </strong>{" "}
                  of{" "}
                  <strong className="text-[#1E4E8C]">Net Lanka Group (Pvt) Ltd</strong>{" "}
                  (established January 2024), alongside leading{" "}
                  <strong className="text-[#0B1F3A]">Net Lanka Travels</strong>.
                </p>
                <p>
                  Following his secondary education at{" "}
                  <strong className="text-[#0B1F3A]">
                    Nugawela Central College, Kandy
                  </strong>
                  , he pursued Software Engineering at the{" "}
                  <strong className="text-[#0B1F3A]">Faculty of Computing, SLIIT</strong>{" "}
                  and earned a{" "}
                  <strong className="text-[#0B1F3A]">
                    BEng (Hons) in Software Engineering
                  </strong>{" "}
                  from London Metropolitan University.
                </p>
                <p>
                  Prior to launching his own companies, he gained valuable industry
                  experience completing a software engineering internship at{" "}
                  <strong className="text-[#0B1F3A]">WSO2</strong> and working as a Web
                  Application Developer at{" "}
                  <strong className="text-[#0B1F3A]">Envoy Media Group</strong>.
                </p>
              </div>

              {/* Executive Quote */}
              <blockquote className="rounded-xl bg-[#F7F2EC] border-l-4 border-[#1E4E8C] px-6 py-5">
                <p className="text-base sm:text-lg font-semibold text-[#0B1F3A] leading-relaxed">
                  &ldquo;Technology should make business simpler, smarter, help people
                  connect, and open doors to meaningful opportunities.&rdquo;
                </p>
              </blockquote>

              {/* 3 Leadership Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                {LEADERSHIP_PILLARS.map((pillar, index) => {
                  const Icon = PILLAR_ICONS[index];
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl bg-white border border-[#EADFD3] p-5"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center mb-3.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h2 className="font-display text-sm font-bold text-[#0B1F3A] mb-1.5">
                        {pillar.title}
                      </h2>
                      <p className="text-xs text-[#42546E] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. BUSINESS OWNERSHIP & VENTURES (Soft Pastel Light Brown)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-[#F7F2EC] border-y border-[#EADFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9C7D60]">
                Ownership &amp; Governance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
                Companies Founded &amp; Led
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VENTURES.map((venture) => (
              <article
                key={venture.name}
                className="rounded-2xl bg-white border border-[#EADFD3] p-8 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#EEF4FA] text-[#1E4E8C] text-xs font-semibold mb-2">
                        Established {venture.established}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#0B1F3A]">
                        {venture.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#9C7D60] mt-0.5">
                        {venture.role}
                      </p>
                    </div>
                    <a
                      href={venture.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A]"
                    >
                      Visit
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#42546E] leading-relaxed mb-6">
                    {venture.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-5 border-t border-[#F7F2EC]">
                  {venture.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F7F2EC] text-[#0B1F3A] text-xs font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E8C]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CAREER TIMELINE & ACADEMIC CREDENTIALS (Crisp White)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Career Experience Timeline */}
            <div className="rounded-2xl bg-white border border-[#EADFD3] p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                  Career Journey
                </h2>
              </div>

              <div className="space-y-7 border-l-2 border-[#EADFD3] pl-6 ml-2">
                {CAREER_TIMELINE.map((item) => (
                  <div key={`${item.title}-${item.organization}`} className="relative">
                    <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#1E4E8C] ring-4 ring-[#EEF4FA]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9C7D60]">
                      {item.period}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0B1F3A] mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#1E4E8C]">
                      {item.organization}
                    </p>
                    <p className="text-sm text-[#42546E] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Credentials */}
            <div className="rounded-2xl bg-white border border-[#EADFD3] p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-[#1E4E8C] text-white flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                    Education &amp; Qualifications
                  </h2>
                </div>

                <div className="space-y-5">
                  {EDUCATION_HISTORY.map((edu) => (
                    <div
                      key={edu.institution}
                      className="rounded-xl bg-[#F7F2EC] border border-[#EADFD3] p-5"
                    >
                      <h3 className="font-display text-base font-bold text-[#0B1F3A]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-[#1E4E8C] mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-[#42546E] mt-2 leading-relaxed">
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F7F2EC]">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                >
                  Explore Services &amp; Capabilities
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

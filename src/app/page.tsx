import Image from "next/image";
import { BlogSection } from "@/components/BlogSection";
import { ContactForm } from "@/components/ContactForm";
import { CoursesSection } from "@/components/CoursesSection";
import { Navbar } from "@/components/Navbar";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const HERO_GALLERY = [
  {
    src: "/images/hero-1.jpg",
    alt: "Professionals collaborating at a laptop",
    heightClass: "h-44 sm:h-60 md:h-72 lg:h-80",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "Mentor and student reviewing notes together",
    heightClass: "h-36 sm:h-48 md:h-56 lg:h-64",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Students collaborating around laptops",
    heightClass: "h-28 sm:h-36 md:h-44 lg:h-48",
  },
  {
    src: "/images/hero-4.jpg",
    alt: "Team members reviewing project charts and laptop",
    heightClass: "h-36 sm:h-48 md:h-56 lg:h-64",
  },
  {
    src: "/images/hero-5.jpg",
    alt: "Instructor guiding a learner on a desktop workstation",
    heightClass: "h-44 sm:h-60 md:h-72 lg:h-80",
  },
] as const;

const ABOUT_STATS = [
  { value: "50+", label: "Industry Courses" },
  { value: "12,000+", label: "Active Learners" },
  { value: "94%", label: "Career Outcomes" },
] as const;

const ABOUT_PILLARS = [
  {
    title: "Live Mentor Guidance",
    description:
      "Learn directly from practicing engineers, analysts, and product leaders in interactive sessions.",
  },
  {
    title: "Project-First Curriculum",
    description:
      "Every module ends with a real-world deliverable you can demonstrate to hiring teams.",
  },
  {
    title: "Flexible Study Tracks",
    description:
      "Structured weekend and evening cohorts built for both students and working professionals.",
  },
] as const;

const FOOTER_LINKS = [
  { label: "Home", href: "#home", external: false },
  {
    label: "About",
    href: "https://www.learningsaint.com/about-us",
    external: true,
  },
  {
    label: "Courses",
    href: "https://www.learningsaint.com/courses",
    external: true,
  },
  {
    label: "Blog",
    href: "https://www.learningsaint.com/blog",
    external: true,
  },
  {
    label: "Contact Us",
    href: "https://www.learningsaint.com/contact-us",
    external: true,
  },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />

      <main className="flex-1">
        {/* 1. HOME / HERO */}
        <section
          id="home"
          className="scroll-mt-28 overflow-hidden bg-gradient-to-b from-white via-[#fffcf6] to-white pt-10 pb-6 sm:pt-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            {/* Centered hero headline matching the amber display typography */}
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#e8940c] sm:text-5xl">
                Empowering Careers Through
                <span className="mt-1 block text-3xl tracking-wide uppercase sm:text-5xl">
                  MODERN EDUCATION
                </span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
                Where ambition meets opportunity. Unlock world-class education,
                practical skills, and limitless potential.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#courses"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#f59e0b] px-6 text-sm font-bold text-zinc-950 shadow-xs transition-colors hover:bg-[#e8940c]"
                >
                  Explore Courses
                </a>
                <a
                  href="https://www.learningsaint.com/contact-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* Stepped U-curved 5-panel photo collage */}
            <div className="mt-8 grid grid-cols-2 items-end gap-3 sm:grid-cols-5 sm:gap-4">
              {HERO_GALLERY.map((item, idx) => (
                <div
                  key={item.src}
                  className={`relative overflow-hidden rounded-t-xl border border-zinc-200/80 bg-zinc-100 shadow-sm ${
                    item.heightClass
                  } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section
          id="about"
          className="scroll-mt-28 border-t border-zinc-200/80 bg-white py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800 uppercase">
                  About Us
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                  Education Built Around Real Outcomes
                </h2>
                <p className="mt-4 leading-relaxed text-zinc-600">
                  Learning Saint connects ambitious learners with practical,
                  mentor-led training. Instead of passive video playlists, every
                  program pairs structured lessons with portfolio projects and
                  direct feedback.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  {ABOUT_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-amber-200/80 bg-[#fffaf2] p-4 text-center"
                    >
                      <div className="text-2xl font-extrabold text-[#e8940c]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs font-medium text-zinc-600">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {ABOUT_PILLARS.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#fdf3e3] text-sm font-bold text-amber-800">
                      0{index + 1}
                    </div>
                    <h3 className="mt-4 text-base font-bold text-zinc-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. COURSES */}
        <CoursesSection />

        {/* TESTIMONIALS */}
        <TestimonialsSection />

        {/* 4. BLOG */}
        <BlogSection />

        {/* 5. CONTACT US */}
        <section
          id="contact"
          className="scroll-mt-28 border-t border-zinc-200/80 bg-[#fffaf2] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800 uppercase">
                Get in touch
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Talk to a Learning Saint advisor.
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-600">
                Tell us about your goals and we&apos;ll get back to you within
                24 hours with a personalized plan, cohort dates, and your
                $0-down PAP application.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                <div className="flex items-start gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf3e3] text-amber-800">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="11" r="2.2" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                      Visit us
                    </div>
                    <p className="mt-1 text-sm font-bold text-zinc-950">
                      Learning Saint
                    </p>
                    <p className="text-sm text-zinc-600">
                      Lewes, Delaware, USA
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf3e3] text-amber-800">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path
                        d="m4 7 8 6 8-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                      Email
                    </div>
                    <a
                      href="mailto:info@learningsaint.com"
                      className="mt-1 block text-sm font-bold text-zinc-950 hover:text-amber-700"
                    >
                      info@learningsaint.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf3e3] text-amber-800">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                      Call us
                    </div>
                    <a
                      href="tel:+13025926724"
                      className="mt-1 block text-sm font-bold text-zinc-950 hover:text-amber-700"
                    >
                      +1 (302) 592-6724
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf3e3] text-amber-800">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path
                        d="M12 7v5l3 2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                      Admissions hours
                    </div>
                    <p className="mt-1 text-sm font-medium text-zinc-800">
                      Mon–Fri · 9am–7pm ET
                    </p>
                    <p className="text-sm text-zinc-600">Sat · 10am–2pm ET</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Subtle floating quick-contact helpers matching the reference layout */}
      <a
        href="#contact"
        className="fixed top-1/2 left-0 z-30 hidden -translate-y-1/2 items-center gap-1.5 rounded-r-lg bg-[#25d366] px-2.5 py-3 text-xs font-bold text-white shadow-md transition-transform hover:translate-x-0.5 md:flex"
        style={{ writingMode: "vertical-rl" }}
      >
        Chat with Us
      </a>

      <a
        href="#contact"
        className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-lg bg-[#ff7a00] px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#e56d00]"
      >
        <span>Send message</span>
      </a>

      <footer className="bg-[#131824] py-10 text-zinc-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div>
            <div className="text-base font-extrabold tracking-tight text-white uppercase">
              Learning Saint
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Practical courses, mentorship, and career-focused learning.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6 text-sm">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="transition-colors hover:text-[#ff9800]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";

type CourseCategory = "Data Science" | "AI & GenAI" | "Cyber Security";

export interface CourseItem {
  id: string;
  title: string;
  category: CourseCategory;
  duration: string;
  level: string;
  rating: string;
  summary: string;
  href: string;
}

const COURSES: CourseItem[] = [
  {
    id: "pgp-data-science",
    title: "PGP in Data Science",
    category: "Data Science",
    duration: "6 Months",
    level: "Post Graduate",
    rating: "4.9",
    summary:
      "Master Python, statistics, machine learning, SQL, and end-to-end predictive modeling with live mentor guidance.",
    href: "https://www.learningsaint.com/data-science",
  },
  {
    id: "data-business-analytics",
    title: "Data and Business Analytics",
    category: "Data Science",
    duration: "4 Months",
    level: "Beginner to Pro",
    rating: "4.8",
    summary:
      "Turn raw business data into executive dashboards and decisions using Excel, SQL, Power BI, and analytics workflows.",
    href: "https://www.learningsaint.com/data-and-business-analytics",
  },
  {
    id: "internship-data-science",
    title: "Internship in Data Science",
    category: "Data Science",
    duration: "3 Months",
    level: "Hands-On Internship",
    rating: "4.9",
    summary:
      "Gain practical industry experience working on live datasets, model evaluation, and real-world project deliverables.",
    href: "https://www.learningsaint.com/internship-in-data-science",
  },
  {
    id: "pgp-generative-ai",
    title: "Post Graduate Program in Generative AI",
    category: "AI & GenAI",
    duration: "6 Months",
    level: "Post Graduate",
    rating: "4.9",
    summary:
      "Build production LLM applications, RAG architectures, fine-tuned models, and evaluation pipelines.",
    href: "https://www.learningsaint.com/internship-in-data-science",
  },
  {
    id: "certified-agentic-ai",
    title: "Certified Agentic AI & Automation Professional",
    category: "AI & GenAI",
    duration: "4 Months",
    level: "Professional",
    rating: "4.9",
    summary:
      "Design autonomous tool-calling agents, multi-agent orchestration, memory workflows, and automated business systems.",
    href: "https://www.learningsaint.com/agentic-ai-program",
  },
  {
    id: "waypoint-ai-ml",
    title: "WAYPOINT AI: PG Certificate in AI & ML",
    category: "AI & GenAI",
    duration: "6 Months",
    level: "PG Certificate",
    rating: "4.8",
    summary:
      "Comprehensive AI and machine learning curriculum covering deep learning, NLP, model deployment, and MLOps.",
    href: "https://www.learningsaint.com/post-graduate-certificate-in-ai-ml",
  },
  {
    id: "pgp-cyber-security",
    title: "PGP in Cyber Security",
    category: "Cyber Security",
    duration: "6 Months",
    level: "Post Graduate",
    rating: "4.9",
    summary:
      "Master network defense, cloud security, SIEM operations, ethical hacking, and incident response in live labs.",
    href: "https://www.learningsaint.com/pgp-in-cyber-security",
  },
  {
    id: "professional-cyber-security",
    title: "Professional in Cyber Security",
    category: "Cyber Security",
    duration: "4 Months",
    level: "Professional",
    rating: "4.8",
    summary:
      "Build job-ready offensive and defensive security skills covering vulnerability assessment, threat hunting, and SOC workflows.",
    href: "https://www.learningsaint.com/professional-in-cyber-security",
  },
];

const CATEGORIES = [
  "All",
  "Data Science",
  "AI & GenAI",
  "Cyber Security",
] as const;

export function CoursesSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selectedCategory === "All"
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  return (
    <section id="courses" className="scroll-mt-28 bg-[#fffaf2] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800 uppercase">
              Courses
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Industry-Focused Programs
            </h2>
            <p className="mt-2 max-w-2xl text-zinc-600">
              Practical, mentor-guided programs across Data Science, Generative
              &amp; Agentic AI, and Cyber Security.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Course categories"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    active
                      ? "rounded-full bg-[#f59e0b] px-4 py-2 text-sm font-semibold text-zinc-950 shadow-xs"
                      : "rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-amber-400 hover:text-zinc-950"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-2xl border border-amber-200/70 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-[#fdf3e3] px-3 py-1 text-amber-900">
                    {course.category}
                  </span>
                  <span className="text-amber-600">★ {course.rating}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-950">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {course.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-100 pt-4">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>Duration: {course.duration}</span>
                  <span>{course.level}</span>
                </div>
                <a
                  href={course.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#f59e0b] hover:text-zinc-950"
                >
                  Enroll Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

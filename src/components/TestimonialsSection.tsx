"use client";

import { useState } from "react";

type TestimonialCourse =
  | "Data Science"
  | "Cyber Security"
  | "Generative AI"
  | "Agentic AI";

interface Testimonial {
  id: string;
  name: string;
  initials: string;
  role: string;
  course: TestimonialCourse;
  rating: number;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "emily-carter",
    name: "Emily Carter",
    initials: "EC",
    role: "Data Scientist · Austin, TX",
    course: "Data Science",
    rating: 5,
    quote:
      "The Data Science track took me from basic SQL queries to building end-to-end predictive models in Python. Reviewing real business datasets with mentors prepared me for every technical interview.",
  },
  {
    id: "marcus-johnson",
    name: "Marcus Johnson",
    initials: "MJ",
    role: "SOC Security Analyst · Reston, VA",
    course: "Cyber Security",
    rating: 5,
    quote:
      "The hands-on Cyber Security labs covered SIEM monitoring, network hardening, and incident response playbooks that I now use every single shift at work.",
  },
  {
    id: "sophia-martinez",
    name: "Sophia Martinez",
    initials: "SM",
    role: "AI Product Engineer · San Jose, CA",
    course: "Generative AI",
    rating: 5,
    quote:
      "Building production RAG pipelines, prompt evaluation suites, and multimodal prototypes in the Generative AI program gave my portfolio an immediate edge.",
  },
  {
    id: "liam-oconnor",
    name: "Liam O'Connor",
    initials: "LO",
    role: "Autonomous Systems Engineer · Seattle, WA",
    course: "Agentic AI",
    rating: 5,
    quote:
      "The Agentic AI module went way beyond simple chatbots—we built tool-calling agents, multi-step memory workflows, and human-in-the-loop guardrails from scratch.",
  },
  {
    id: "hannah-brooks",
    name: "Hannah Brooks",
    initials: "HB",
    role: "Senior Analytics Engineer · Chicago, IL",
    course: "Data Science",
    rating: 5,
    quote:
      "Weekly project critiques helped me turn messy raw tables into clear executive dashboards and statistical experiments that directly led to my promotion.",
  },
  {
    id: "devon-mitchell",
    name: "Devon Mitchell",
    initials: "DM",
    role: "Cloud Security Engineer · Atlanta, GA",
    course: "Cyber Security",
    rating: 5,
    quote:
      "Learning cloud IAM auditing, vulnerability triage, and threat modeling in realistic lab environments bridged the gap between certifications and real engineering work.",
  },
  {
    id: "chloe-bennett",
    name: "Chloe Bennett",
    initials: "CB",
    role: "LLM Application Developer · New York, NY",
    course: "Generative AI",
    rating: 5,
    quote:
      "From fine-tuning open-weight models to reducing hallucination rates in production APIs, the Generative AI curriculum felt practical, current, and deeply structured.",
  },
  {
    id: "noah-anderson",
    name: "Noah Anderson",
    initials: "NA",
    role: "AI Workflow Architect · Boston, MA",
    course: "Agentic AI",
    rating: 5,
    quote:
      "Designing multi-agent orchestration pipelines with reliable error recovery and latency benchmarks helped me launch automated internal tools for our entire engineering org.",
  },
  {
    id: "olivia-reed",
    name: "Olivia Reed",
    initials: "OR",
    role: "Threat Intelligence Analyst · Denver, CO",
    course: "Cyber Security",
    rating: 5,
    quote:
      "Every Cyber Security cohort session felt like working inside an active defense team. The capstone threat-hunting report was the highlight of my job interviews.",
  },
  {
    id: "ryan-foster",
    name: "Ryan Foster",
    initials: "RF",
    role: "Machine Learning Analyst · Minneapolis, MN",
    course: "Data Science",
    rating: 5,
    quote:
      "Feature engineering and A/B testing finally clicked once I applied them on healthcare and retail datasets with live mentor code reviews.",
  },
  {
    id: "lucas-perry",
    name: "Lucas Perry",
    initials: "LP",
    role: "GenAI Solutions Architect · San Francisco, CA",
    course: "Generative AI",
    rating: 5,
    quote:
      "Comparing vector databases, hybrid retrieval strategies, and structured output validation prepared me to ship enterprise GenAI features right away.",
  },
  {
    id: "abigail-hughes",
    name: "Abigail Hughes",
    initials: "AH",
    role: "Agentic Automation Lead · Pittsburgh, PA",
    course: "Agentic AI",
    rating: 5,
    quote:
      "Learning how to evaluate agent tool selection, state persistence, and fallback policies saved our team months of trial and error in production.",
  },
  {
    id: "caleb-turner",
    name: "Caleb Turner",
    initials: "CT",
    role: "Penetration Tester · San Antonio, TX",
    course: "Cyber Security",
    rating: 5,
    quote:
      "The offensive security and web vulnerability labs gave me structured methodology for scoping, exploiting, and writing clear remediation reports.",
  },
  {
    id: "natalie-price",
    name: "Natalie Price",
    initials: "NP",
    role: "BI & Data Consultant · Charlotte, NC",
    course: "Data Science",
    rating: 5,
    quote:
      "I transitioned from finance operations into a Data Science role after completing three portfolio projects covering forecasting, churn modeling, and storytelling.",
  },
  {
    id: "harper-collins",
    name: "Harper Collins",
    initials: "HC",
    role: "Creative AI Developer · Los Angeles, CA",
    course: "Generative AI",
    rating: 5,
    quote:
      "Building image, audio, and text workflows under real latency and cost budgets taught me how to balance model quality with practical product constraints.",
  },
  {
    id: "logan-ross",
    name: "Logan Ross",
    initials: "LR",
    role: "AI Systems Engineer · Salt Lake City, UT",
    course: "Agentic AI",
    rating: 5,
    quote:
      "We implemented planner-executor agents connected to live APIs and databases. Having mentors debug edge cases with us was worth every hour.",
  },
  {
    id: "maya-jenkins",
    name: "Maya Jenkins",
    initials: "MJ",
    role: "GRC & Risk Specialist · Washington, DC",
    course: "Cyber Security",
    rating: 5,
    quote:
      "The Cyber Security program connected technical controls directly to compliance frameworks and executive risk reporting, which helped me step into a senior role.",
  },
  {
    id: "ethan-cooper",
    name: "Ethan Cooper",
    initials: "EC",
    role: "Quantitative Data Analyst · Columbus, OH",
    course: "Data Science",
    rating: 5,
    quote:
      "Strong foundations in probability, pandas optimization, and model explainability made me much more confident presenting insights to non-technical stakeholders.",
  },
  {
    id: "dylan-patel",
    name: "Dylan Patel",
    initials: "DP",
    role: "Applied LLM Engineer · Jersey City, NJ",
    course: "Generative AI",
    rating: 5,
    quote:
      "Automated eval pipelines and guardrails were my favorite part of the Generative AI course—hiring managers loved seeing real accuracy benchmarks in my repo.",
  },
  {
    id: "zoe-ramirez",
    name: "Zoe Ramirez",
    initials: "ZR",
    role: "Research Automation Engineer · Phoenix, AZ",
    course: "Agentic AI",
    rating: 5,
    quote:
      "The multi-agent research assistant capstone taught me how to coordinate specialized sub-agents, manage context windows, and trace every tool call cleanly.",
  },
  {
    id: "trevor-hayes",
    name: "Trevor Hayes",
    initials: "TH",
    role: "Network Defense Engineer · Tampa, FL",
    course: "Cyber Security",
    rating: 5,
    quote:
      "Packet analysis, firewall rule audits, and simulated ransomware drills gave me practical muscle memory that carried straight into my interviews.",
  },
  {
    id: "grace-sullivan",
    name: "Grace Sullivan",
    initials: "GS",
    role: "Product Data Scientist · Portland, OR",
    course: "Data Science",
    rating: 5,
    quote:
      "Instead of toy examples, every Data Science assignment mirrored real product funnel diagnostics, retention cohorts, and causal inference checks.",
  },
  {
    id: "madison-ward",
    name: "Madison Ward",
    initials: "MW",
    role: "Conversational AI Engineer · Raleigh, NC",
    course: "Generative AI",
    rating: 5,
    quote:
      "I walked away with a deployed semantic search app, clean prompt versioning practices, and clear patterns for streaming responses reliably.",
  },
  {
    id: "carter-bell",
    name: "Carter Bell",
    initials: "CB",
    role: "AI Operations Developer · Nashville, TN",
    course: "Agentic AI",
    rating: 5,
    quote:
      "Our final Agentic AI project automated triage, ticketing, and summary reports with human approval gates—exactly what enterprise teams are hiring for now.",
  },
];

const COURSE_FILTERS = [
  "All",
  "Data Science",
  "Cyber Security",
  "Generative AI",
  "Agentic AI",
] as const;

const INITIAL_ALL_COUNT = 6;

export function TestimonialsSection() {
  const [selectedCourse, setSelectedCourse] =
    useState<(typeof COURSE_FILTERS)[number]>("All");
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const filteredTestimonials =
    selectedCourse === "All"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.course === selectedCourse);

  const visibleTestimonials =
    selectedCourse === "All" && !showAllInAllTab
      ? filteredTestimonials.slice(0, INITIAL_ALL_COUNT)
      : filteredTestimonials;

  function handleSelectFilter(filter: (typeof COURSE_FILTERS)[number]) {
    setSelectedCourse(filter);
    setShowAllInAllTab(false);
  }

  return (
    <section
      id="testimonials"
      className="scroll-mt-28 border-t border-zinc-200/80 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800 uppercase">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              What Our Learners Say
            </h2>
            <p className="mt-2 text-zinc-600">
              Verified feedback from graduates across Data Science, Cyber
              Security, Generative AI, and Agentic AI.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter testimonials by course"
          >
            {COURSE_FILTERS.map((filter) => {
              const active = selectedCourse === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectFilter(filter)}
                  className={
                    active
                      ? "rounded-full bg-[#f59e0b] px-4 py-2 text-sm font-semibold text-zinc-950 shadow-xs"
                      : "rounded-full border border-amber-200 bg-[#fffaf2] px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-amber-400 hover:text-zinc-950"
                  }
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#fffdf9] p-6 shadow-2xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-sm text-[#f59e0b]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <span key={idx} aria-hidden="true">
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900">
                    {item.course}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-zinc-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-zinc-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fdf3e3] text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-zinc-950">
                      {item.name}
                    </div>
                    <div className="truncate text-xs text-zinc-500">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {selectedCourse === "All" &&
          filteredTestimonials.length > INITIAL_ALL_COUNT && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllInAllTab((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-[#fffaf2] px-6 py-2.5 text-sm font-bold text-zinc-950 shadow-2xs transition-colors hover:bg-[#f59e0b]"
              >
                {showAllInAllTab
                  ? "Show Less"
                  : `See More (${filteredTestimonials.length} Testimonials)`}
              </button>
            </div>
          )}
      </div>
    </section>
  );
}

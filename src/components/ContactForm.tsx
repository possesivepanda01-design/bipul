"use client";

import { useEffect, useState } from "react";

const PROGRAM_OPTIONS = [
  "Data Science",
  "Cybersecurity",
  "Generative AI",
] as const;

const PACE_OPTIONS = [
  "12 weeks (intensive)",
  "24 weeks (comprehensive)",
] as const;

function mapCourseToProgram(courseTitle: string): string {
  const normalized = courseTitle.toLowerCase();
  if (normalized.includes("cyber")) {
    return "Cybersecurity";
  }
  if (
    normalized.includes("generative") ||
    normalized.includes("agentic") ||
    normalized.includes("ai")
  ) {
    return "Generative AI";
  }
  return "Data Science";
}

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState("");
  const [pace, setPace] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    function handleCourseSelect(event: Event) {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setProgram(mapCourseToProgram(customEvent.detail));
        setSubmitted(false);
      }
    }
    window.addEventListener("select-course", handleCourseSelect);
    return () => window.removeEventListener("select-course", handleCourseSelect);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !program || !pace) {
      return;
    }
    setSubmitted(true);
  }

  function handleReset() {
    setFullName("");
    setEmail("");
    setPhone("");
    setProgram("");
    setPace("");
    setNotes("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-xs">
        <p className="text-lg font-bold text-zinc-950">
          Thank you, {fullName}!
        </p>
        <p className="mt-2 text-sm text-zinc-600">
          Your request for <span className="font-semibold">{program}</span> (
          {pace}) has been captured in this demo form. An advisor will follow up
          with your personalized plan and cohort dates.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-[#f59e0b] hover:text-zinc-950"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-amber-200/80 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="mb-1.5 block text-sm font-semibold text-zinc-800"
          >
            Full name <span className="text-amber-600">*</span>
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jordan Taylor"
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-semibold text-zinc-800"
          >
            Email <span className="text-amber-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jordan@example.com"
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="mb-1.5 block text-sm font-semibold text-zinc-800"
        >
          Phone <span className="font-normal text-zinc-500">(optional)</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="(479) 555-0192"
          className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-program"
            className="mb-1.5 block text-sm font-semibold text-zinc-800"
          >
            Program <span className="text-amber-600">*</span>
          </label>
          <select
            id="contact-program"
            name="program"
            required
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-amber-500 focus:outline-none"
          >
            <option value="" disabled>
              Select…
            </option>
            {PROGRAM_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-pace"
            className="mb-1.5 block text-sm font-semibold text-zinc-800"
          >
            Pace <span className="text-amber-600">*</span>
          </label>
          <select
            id="contact-pace"
            name="pace"
            required
            value={pace}
            onChange={(e) => setPace(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-amber-500 focus:outline-none"
          >
            <option value="" disabled>
              Select…
            </option>
            {PACE_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-notes"
          className="mb-1.5 block text-sm font-semibold text-zinc-800"
        >
          Anything else?
        </label>
        <textarea
          id="contact-notes"
          name="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share your background, target role, or questions about cohorts..."
          className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#f59e0b] px-6 text-sm font-bold text-zinc-950 transition-colors hover:bg-[#e8940c] sm:w-auto"
      >
        Send message
      </button>
    </form>
  );
}

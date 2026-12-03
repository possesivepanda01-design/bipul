type ArtworkVariant = "orbit" | "arches" | "trajectory";

interface BlogPost {
  id: string;
  tag: string;
  date: string;
  title: string;
  href: string;
  artwork: ArtworkVariant;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "investment-banker-guide",
    tag: "Education",
    date: "28 Nov,2026",
    title:
      "How to Become an Investment Banker: Skills, Qualifications & Career Path",
    href: "https://www.learningsaint.com/blog/how-to-become-an-investment-banker",
    artwork: "orbit",
  },
  {
    id: "future-higher-education-2027",
    tag: "Education",
    date: "24 Nov,2026",
    title:
      "Future of Higher Education in 2027: Trends, AI & Learning Innovations",
    href: "https://www.learningsaint.com/blog/future-of-higher-education",
    artwork: "arches",
  },
  {
    id: "phd-artificial-intelligence",
    tag: "Education",
    date: "19 Nov,2026",
    title: "How to Get a Ph.D. in Artificial Intelligence: Step-by-Step Guide",
    href: "https://www.learningsaint.com/blog/how-to-get-phd-in-artificial-intelligence",
    artwork: "trajectory",
  },
];

function BlogArtwork({ variant }: { variant: ArtworkVariant }) {
  if (variant === "orbit") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="orbitGlow" cx="35%" cy="48%" r="65%">
            <stop offset="0%" stopColor="#9a4308" />
            <stop offset="55%" stopColor="#2c1709" />
            <stop offset="100%" stopColor="#0f1116" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="url(#orbitGlow)" />
        <circle cx="-10" cy="185" r="95" fill="#d96b14" opacity="0.28" />
        <g
          transform="translate(182 108) rotate(-24)"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.38"
          strokeWidth="1"
        >
          <ellipse rx="46" ry="74" />
          <ellipse rx="68" ry="104" />
          <ellipse rx="90" ry="132" />
          <ellipse rx="114" ry="162" />
        </g>
        <circle cx="176" cy="108" r="14" fill="#ff7a00" />
        <circle cx="195" cy="52" r="2.5" fill="#ffffff" />
        <circle cx="242" cy="158" r="5" fill="#ff7a00" />
        <circle cx="122" cy="84" r="2" fill="#ffd7b3" />
      </svg>
    );
  }

  if (variant === "arches") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="archBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f57c00" />
            <stop offset="55%" stopColor="#c44d00" />
            <stop offset="100%" stopColor="#7c2800" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#archBg)" />
        <circle cx="48" cy="178" r="90" fill="#591c00" opacity="0.35" />
        <line
          x1="0"
          y1="196"
          x2="400"
          y2="196"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path d="M22 196 V76 A26 26 0 0 1 74 76 V196 Z" fill="#12161f" />
        <path
          d="M32 196 V80 A16 16 0 0 1 64 80 V196"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <g fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M98 196 V92 A26 26 0 0 1 150 92 V196" />
          <path d="M108 196 V95 A16 16 0 0 1 140 95 V196" />
          <path d="M174 196 V108 A26 26 0 0 1 226 108 V196" />
          <path d="M184 196 V111 A16 16 0 0 1 216 111 V196" />
          <path d="M250 196 V104 A26 26 0 0 1 302 104 V196" />
          <path d="M260 196 V107 A16 16 0 0 1 292 107 V196" />
          <path d="M326 196 V78 A26 26 0 0 1 378 78 V196" />
          <path d="M336 196 V81 A16 16 0 0 1 368 81 V196" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 220"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="trajBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde1c6" />
          <stop offset="60%" stopColor="#fad6b4" />
          <stop offset="100%" stopColor="#f5be8e" />
        </linearGradient>
        <pattern
          id="dotMatrix"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="4" cy="4" r="1" fill="#d97706" fillOpacity="0.24" />
        </pattern>
      </defs>
      <rect width="400" height="220" fill="url(#trajBg)" />
      <circle cx="85" cy="30" r="95" fill="#ffffff" opacity="0.35" />
      <rect width="400" height="220" fill="url(#dotMatrix)" />
      <polyline
        points="88,76 114,50 158,50 182,76 212,118 256,156 286,156 322,156 346,134"
        fill="none"
        stroke="#f97316"
        strokeWidth="1.8"
      />
      {[
        [88, 76],
        [114, 50],
        [158, 50],
        [182, 76],
        [212, 118],
        [256, 156],
        [286, 156],
        [322, 156],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="3.8"
          fill="#ffffff"
          stroke="#f97316"
          strokeWidth="1.6"
        />
      ))}
      <circle cx="346" cy="134" r="8.5" fill="#ff7a00" />
    </svg>
  );
}

export function BlogSection() {
  return (
    <section
      id="blog"
      className="scroll-mt-28 border-t border-zinc-200/80 bg-[#fafafa] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800 uppercase">
            Blog
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Insights & Learning Guides
          </h2>
          <p className="mt-2 text-zinc-600">
            Career roadmaps, higher education trends, and AI guides from our
            mentors.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-48 w-full overflow-hidden bg-zinc-900"
              >
                <BlogArtwork variant={post.artwork} />
              </a>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                    <svg
                      viewBox="0 0 20 20"
                      className="h-3.5 w-3.5 text-[#f59e0b]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 9.5V4.5A1.5 1.5 0 0 1 4.5 3h5l7 7-6.5 6.5-7-7Z"
                        strokeLinejoin="round"
                      />
                      <circle cx="7" cy="7" r="1" fill="currentColor" />
                    </svg>
                    <span>{post.tag}</span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold leading-snug text-zinc-900">
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#d97706]"
                    >
                      {post.title}
                    </a>
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between pt-2 text-xs">
                  <div className="inline-flex items-center gap-1.5 text-zinc-500">
                    <svg
                      viewBox="0 0 20 20"
                      className="h-3.5 w-3.5 text-zinc-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="14" height="13" rx="2" />
                      <path d="M3 8h14M7 2.5v3M13 2.5v3" strokeLinecap="round" />
                    </svg>
                    <span>{post.date}</span>
                  </div>

                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#f59e0b] transition-colors hover:text-[#d97706]"
                  >
                    <span>Read More</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.learningsaint.com/blog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-7 py-3 text-sm font-bold text-zinc-950 shadow-xs transition-colors hover:bg-[#e8940c]"
          >
            Read All Blog Post
          </a>
        </div>
      </div>
    </section>
  );
}

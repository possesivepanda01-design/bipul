import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Learning Saint | Career-Focused Online Courses & Training",
  description:
    "Explore career-focused courses in Data Science, Generative AI, and Cyber Security at Learning Saint. Learn through expert mentorship and practical projects.",
  verification: {
    google: "e5LXE4fHwcL_oQpBoMDlRShHigGthN4nkCXvpg7TYuA",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://www.learningsaint.com/#organization",
  name: "Learning Saint",
  url: "https://www.learningsaint.com/",
  logo: "https://www.learningsaint.com/assets/images/logo/logo.svg",
  sameAs: [
    "https://www.facebook.com/p/Learning-Saint-Education-61554374790600/",
    "https://www.instagram.com/thelearningsaint/",
    "https://www.linkedin.com/school/learning-saint/",
    "https://medium.com/@learningsaints/",
    "https://www.quora.com/profile/Learning-Saint-2/",
    "https://about.me/learningsaint/",
    "https://twitter.com/learningsaint",
    "https://www.youtube.com/@Learning_Saint",
    "https://in.pinterest.com/learningsaint/",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://pratikwaghmode2.github.io/Portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pratik Waghmode | Data Engineer & Autonomous Systems Student",
  description:
    "Data Engineer & M.Sc. Student in Intelligent and Autonomous Systems at TH Nürnberg. Specializing in cloud data engineering (GCP, BigQuery, Snowflake), machine learning, and autonomous robotics (ROS, LiDAR).",
  keywords: [
    "Pratik Waghmode",
    "Data Engineer",
    "Autonomous Systems",
    "Machine Learning",
    "Robotics",
    "GCP",
    "BigQuery",
    "Snowflake",
    "Microsoft Fabric",
    "TH Nürnberg",
    "Nuremberg",
    "ROS",
    "Python",
    "SQL",
    "Hackathon Winner",
  ],
  authors: [{ name: "Pratik Waghmode", url: "https://github.com/pratikwaghmode2" }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Pratik Waghmode | Data Engineer & Autonomous Systems",
    description:
      "2x 1st-place hackathon winner (Hack Apertus & Tesla Challenge at WHU). Data Engineer & M.Sc. Intelligent and Autonomous Systems student specializing in GCP, BigQuery, ML, and ROS robotics.",
    siteName: "Pratik Waghmode Portfolio",
    locale: "en_US",
    alternateLocale: ["de_DE"],
    images: [
      {
        url: "/Portfolio/profile-avatar.jpg",
        width: 640,
        height: 640,
        alt: "Pratik Waghmode",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Pratik Waghmode | Data Engineer & Autonomous Systems",
    description:
      "Data Engineer & M.Sc. Intelligent and Autonomous Systems student. 2x 1st-place hackathon winner (Hack Apertus & Tesla Challenge).",
    images: ["/Portfolio/profile-avatar.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#07090e" },
  ],
};

// Runs before paint to apply saved/system theme without FOUC or blocking render
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : prefersDark;
    var root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pratik Waghmode",
  url: SITE_URL,
  image: `${SITE_URL}/profile-avatar.jpg`,
  jobTitle: "Data Engineer & M.Sc. Student in Intelligent and Autonomous Systems",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nuremberg",
    addressCountry: "DE",
  },
  sameAs: [
    "https://github.com/pratikwaghmode2",
    "https://www.linkedin.com/in/pratik-waghmode-84ba671b5/",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Technische Hochschule Nürnberg Georg Simon Ohm",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "University of Mumbai",
    },
  ],
  knowsAbout: [
    "Data Engineering",
    "Google Cloud Platform",
    "BigQuery",
    "Python",
    "SQL",
    "Machine Learning",
    "Robotics",
    "ROS",
    "LiDAR",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${firaCode.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-[#07090e] min-h-screen flex flex-col">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

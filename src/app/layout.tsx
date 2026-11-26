import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shaik-mohammed-aavez.dev"),
  title: "Shaik Mohammed Aavez | Full Stack Software Engineer | ASP.NET Core • Angular • SQL Server",
  description:
    "Official portfolio of Shaik Mohammed Aavez, Full Stack Software Engineer with 1 year commercial experience at MyTechin Technologies, Hyderabad. Specialized in ASP.NET Core, .NET 8, C#, Angular 19, and SQL Server. Immediate joiner open across India & Remote.",
  keywords: [
    "Shaik Mohammed Aavez",
    "Mohammed Aavez Shaik",
    "Aavez Shaik",
    "Full Stack Software Engineer",
    "Full Stack .NET Developer",
    "C# Developer",
    "ASP.NET Core Developer",
    "Angular 19 Developer",
    "Software Developer Hyderabad",
    "MyTechin Technologies",
    "BILLIT",
    "CyberKhan",
    "Entity Framework Core",
    "SQL Server",
    "AWS Lambda Serverless",
    "Zero Trust Certified Associate",
  ],
  authors: [{ name: "Shaik Mohammed Aavez" }],
  creator: "Shaik Mohammed Aavez",
  publisher: "Shaik Mohammed Aavez",
  formatDetection: {
    email: true,
    telephone: true,
  },
  openGraph: {
    title: "Shaik Mohammed Aavez | Full Stack Software Engineer",
    description:
      "Enterprise Full Stack Software Engineer with 1 year commercial experience at MyTechin Technologies, Hyderabad. ASP.NET Core, .NET 8, Angular 19, SQL Server, AWS Serverless.",
    url: "https://shaik-mohammed-aavez.dev",
    siteName: "Shaik Mohammed Aavez Portfolio",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: "/projects/billit-brand.jpg",
        width: 1200,
        height: 630,
        alt: "Shaik Mohammed Aavez - Full Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaik Mohammed Aavez | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in ASP.NET Core, .NET 8, C#, Angular 19, and SQL Server. Immediate joiner open across India & Remote.",
    images: ["/projects/billit-brand.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_DATA.personal.fullName,
    alternateName: ["Mohammed Aavez Shaik", "Aavez Shaik"],
    jobTitle: PORTFOLIO_DATA.personal.role,
    worksFor: {
      "@type": "Organization",
      name: PORTFOLIO_DATA.personal.currentCompany,
    },
    alumnusOf: {
      "@type": "CollegeOrUniversity",
      name: PORTFOLIO_DATA.personal.education.institution,
    },
    email: PORTFOLIO_DATA.personal.primaryEmail,
    telephone: PORTFOLIO_DATA.personal.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: [
      PORTFOLIO_DATA.personal.linkedin,
      PORTFOLIO_DATA.personal.github,
    ],
    knowsAbout: [
      "C#",
      "ASP.NET Core",
      ".NET 8",
      "Angular 19",
      "TypeScript",
      "Entity Framework Core",
      "Microsoft SQL Server",
      "AWS Lambda",
      "Zero Trust Architecture",
      "JWT Authentication",
      "Role-Based Access Control",
      "Clean Architecture",
    ],
    description: PORTFOLIO_DATA.personal.heroSupportingText,
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-obsidian-950 text-white font-sans antialiased overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}

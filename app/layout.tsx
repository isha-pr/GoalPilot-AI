import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GoalPilot AI — Know Your Placement Readiness",
  description:
    "GoalPilot AI verifies your skills, identifies career blockers, and generates personalized roadmaps to help engineering students become placement-ready.",
  keywords: "placement readiness, engineering students, skill assessment, career roadmap, AI coaching",
  openGraph: {
    title: "GoalPilot AI",
    description: "AI-powered placement readiness platform for engineering students",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

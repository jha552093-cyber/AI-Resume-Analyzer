import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AIChatAssistant from "@/components/AIChatAssistant";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ResumeAI Pro | Recruiter-Grade AI Resume Analyzer & Job Matching",
  description: "Upload resumes, analyze ATS compatibility, identify missing skills, compare against job descriptions, and chat with your personalized career coach.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-surface">
        {children}
        <AIChatAssistant />
      </body>
    </html>
  );
}

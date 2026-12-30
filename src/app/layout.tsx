import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus R&D | Advanced Research & Development Office",
  description: "Pioneering Autonomous Intelligence, Multi-Agent Collaboration, and Verifiable Software Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#090D16] text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950 font-sans">
        {children}
      </body>
    </html>
  );
}

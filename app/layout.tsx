import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ritesh Kumar — Frontend Developer",
  description:
    "Portfolio of Ritesh Kumar — Frontend Developer crafting luminous digital experiences. Specializing in Next.js, React, TypeScript, and Sitecore.",
  openGraph: {
    title: "Ritesh Kumar — Frontend Developer",
    description: "Eclipse the ordinary. Crafting luminous digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Material Symbols Outlined */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className={`${spaceGrotesk.variable} font-[var(--font-space-grotesk)] transition-colors duration-300`}>
        {children}
      </body>
    </html>
  );
}

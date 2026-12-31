import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Rafael Daniel Farfán — Full Stack Developer · QA Automation Engineer",
  description: "Full Stack Developer and QA Automation Engineer. Playwright, Selenium, Java, Python, React.",
  metadataBase: new URL("https://rafaeldanielfarfan.github.io/portfolio/"),
  openGraph: {
    title: "Rafael Daniel Farfán — Full Stack Developer · QA Automation Engineer",
    description: "Full Stack Developer and QA Automation Engineer. Playwright, Selenium, Java, Spring Boot, React.",
    url: "https://rafaeldanielfarfan.github.io/portfolio/",
    type: "website",
    images: [{ url: "og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["og.png"] },
};

const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="dark")t="light";document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={sans.variable}>
      <head>
        {/* Runs before first paint so a light-theme visitor never sees a dark flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

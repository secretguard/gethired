import type { Metadata } from "next";

const TITLE = "Find Your Path — GetHired | Sarath G";
const DESCRIPTION =
  "Not sure which cybersecurity track fits you? Score your CV against four tracks or answer a few questions, and get a rule-based recommendation. Free, no login.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/find-your-path" },
  openGraph: {
    url: "/find-your-path",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og/default.png", width: 1200, height: 630, alt: "Free cybersecurity career tools | Sarath G" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/default.png"] },
};

export default function FindYourPathLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

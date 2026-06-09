import type { Metadata } from "next";
import "../styles.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Asfand — Writer / Engineer",
  description: "Asfand is a published poet and software developer. Editorial portfolio of writing and code.",
  authors: [{ name: "Asfand" }],
  openGraph: {
    title: "Asfand — Writer / Engineer",
    description: "Published poet. Software developer. Language as craft, logic as craft.",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,600;0,9..144,800;1,9..144,400&family=JetBrains+Mono:wght@300;400;500;700&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

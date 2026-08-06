import type { Metadata } from "next";
import "../styles.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Asfandyar — Writer",
  description: "Asfand is a published poet and writer. Editorial portfolio of literary work and publications.",
  authors: [{ name: "Mirza Asfandyar Baig" }],
  openGraph: {
    title: "Asfandyar — Writer",
    description: "Published poet and writer. Language as craft.",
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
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

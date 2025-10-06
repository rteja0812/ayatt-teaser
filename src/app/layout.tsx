import "./globals.css";

export const metadata = {
  title: "āyatt — The Enterprise Agentic AI Platform",
  description: "Coming soon.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "āyatt — The Enterprise Agentic AI Platform",
    description: "Coming soon.",
    url: "https://www.ayatt.ai",
    siteName: "āyatt",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "āyatt — The Enterprise Agentic AI Platform",
    description: "Coming soon.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

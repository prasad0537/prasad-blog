import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Prasad | Tech Blog and Developer Portfolio",
    template: "%s | Prasad"
  },
  description:
    "Prasad Munde is a B.Tech CSE student from Hyderabad sharing DSA, backend development, AI projects, placement preparation, and beginner-friendly programming guides.",
  keywords: ["Prasad Munde", "B.Tech CSE", "Java", "Python", "DSA", "Flask", "LangChain", "Backend Developer", "AI Developer"],
  authors: [{ name: "Prasad Munde" }],
  creator: "Prasad Munde",
  openGraph: {
    title: "Prasad | Tech Blog and Developer Portfolio",
    description: "Projects, technical blogs, DSA explanations, and placement preparation by Prasad Munde.",
    url: "/",
    siteName: "Prasad",
    type: "website",
    locale: "en_IN"
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasad",
    description: "Tech blog and developer portfolio by Prasad Munde."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

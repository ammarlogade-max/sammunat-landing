import "./globals.css";

export const metadata = {
  title: "Sammunat | Transform Your Digital Future",
  description:
    "AI-powered digital solutions including web development, video editing, and digital marketing. Internship-ready landing page built with Next.js and Tailwind CSS.",
  keywords: [
    "Sammunat",
    "AI digital agency",
    "Next.js internship project",
    "frontend internship",
    "Tailwind CSS landing page",
    "web development",
    "AI solutions",
  ],
  authors: [{ name: "Ammar Loagde" }],
  openGraph: {
    title: "Sammunat – AI Powered Digital Solutions",
    description:
      "A modern, internship-grade landing page demonstrating frontend best practices using Next.js App Router.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0f1729] text-gray-200 antialiased selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

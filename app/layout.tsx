import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnLens – Turn churn into actionable product insights",
  description: "Analyze SaaS cancellation reasons from exit surveys and support tickets to identify product improvement priorities."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f66d1394-bea4-4519-ae13-66b547482241"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}

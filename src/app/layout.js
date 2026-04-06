import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Hsuan Hao Cheng | Resume",
  description: "Professional resume built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 text-gray-900 antialiased`}
      >
        <div className="min-h-screen">
          <div className="mx-auto max-w-5xl px-6 py-8">
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl">
              <div className="border-b border-gray-200 bg-gray-900 px-8 py-6 text-white">
                <h1 className="text-2xl font-bold tracking-tight">
                  Resume Portfolio
                </h1>
                <p className="mt-1 text-sm text-gray-300">
                  Built with Next.js App Router + Tailwind CSS
                </p>
              </div>

              <main className="px-8 py-10">{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}

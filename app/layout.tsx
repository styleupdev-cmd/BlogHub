import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BlogHub – Discover, write, and grow your blog",
  description:
    "BlogHub helps creators discover inspiring content, write beautiful posts, and understand their audience with rich stats.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/*
          ClerkProvider makes authentication data available across the app.
          All Clerk components and hooks rely on this provider.
        */}
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}

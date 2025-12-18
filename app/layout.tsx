import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "CQ",
  description: "CQ website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-50 border-b bg-background">
          <div className="mx-auto flex h-14 max-w-6xl items-center px-6">
            <Image
              src="/cq-logo.svg"
              alt="CQ"
              width={96}
              height={28}
              priority
            />
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}

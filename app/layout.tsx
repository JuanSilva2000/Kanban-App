import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "kanban-app",
  description: "A Kanban board application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gray-100">
        {children}
      </body>
    </html>
  );
}

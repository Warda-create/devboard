import { Inter } from "next/font/google";
import "./globals.css";
import Toast from "@/components/ui/Toast";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "DevBoard — Project Management",
  description: "A SaaS project management tool for modern teams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-[#F8FAFF] text-slate-900 antialiased">
        {children}
        <Toast />
      </body>
    </html>
  );
}
import "./globals.css";
import Navbar from "@/components/Navbar";
export const metadata = {
  title: "Chaima Hamza Portfolio",
  description: "Portfolio built with Next.js",};
export default function RootLayout({
  children,}: {
  children: React.ReactNode;}) 
  {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6">{children}</main>
      </body>
    </html>
  );}
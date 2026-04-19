import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
export default function Navbar() {
    return (
            <header className="sticky top-0 z-50 border-b border-pink-100 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-extrabold tracking-tight">
                Chaima <span className="text-pink-500 dark:text-purple-400">Hamza</span>
            </h1>
        <div className="hidden items-center gap-6 md:flex">
            <Link href="/" className="font-medium hover:text-pink-500 dark:hover:text-purple-400">
                Home ⌂
            </Link>
            <Link href="/about" className="font-medium hover:text-pink-500 dark:hover:text-purple-400">
                About
            </Link>
            <Link href="/skills" className="font-medium hover:text-pink-500 dark:hover:text-purple-400">
                Skills
            </Link>
            <Link href="/projects" className="font-medium hover:text-pink-500 dark:hover:text-purple-400">
                Projects
            </Link>
            <Link href="/contact" className="font-medium hover:text-pink-500 dark:hover:text-purple-400">
                Contact 🗪
            </Link>
        </div>
        <ThemeToggle />
        </nav>
    </header>);}
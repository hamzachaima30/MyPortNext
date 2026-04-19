import Link from "next/link";
export default function Page() {
    return (
        <section className="grid min-h-[85vh] items-center gap-12 py-16 md:grid-cols-2">
        <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-pink-500 dark:text-purple-400">
            Full-Stack Developer in Progress 👩🏻‍💻...
        </p>
        <h2 className="text-4xl font-black leading-tight md:text-6xl">
            Hi, I’m{" "}
            <span className="text-pink-500 dark:text-purple-400">Chaima Hamza</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            I am a Master’s graduate in Telecommunication Systems with a strong
            technical foundation and a growing passion for modern web development.
            After completing the three CCNA levels, I developed a solid understanding
            of networks, problem-solving, and digital systems. Currently, I am focused
            on becoming a full-stack developer, building clean, responsive, and
            user-friendly web applications.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
            <a href="/MyCv.pdf" download className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-6 py-3 font-semibold text-white transition hover:scale-105">
            <img src="/icons/download.png" alt="download icon" className="h-5 w-5" />
                Download CV 📥
            </a>
            <Link href="/contact" className="flex items-center gap-2 rounded-full border border-pink-300 px-6 py-3 font-semibold text-pink-600 transition hover:bg-pink-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-900">
            <img src="/icons/phone-chat.png" alt="contact icon" className="h-5 w-5" />
                Contact Me 📞📨
            </Link>
        </div>
        </div>
        <div className="flex justify-center">
        <div className="relative">
        <div className="absolute inset-0 rounded-full bg-pink-200/70 blur-3xl dark:bg-purple-500/20" />
        <img src="/MyAvatar.jpeg" alt="My_avatar" className="relative h-80 w-80 rounded-full object-cover shadow-2xl ring-8 ring-pink-100 dark:ring-slate-800" />
        </div>
        </div>
    </section>);}
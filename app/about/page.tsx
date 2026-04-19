export default function Page() {
    return (
        <section className="py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="flex justify-center">
        <img src="/mapho.jpg" alt="about avatar" className="h-72 w-72 rounded-full object-cover shadow-lg"/>
        </div>
        <div>
            <h2 className="text-4xl font-black">
                About <span className="text-pink-500 dark:text-purple-400">Me</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
                My journey started in telecommunications, where I built strong
                analytical and technical skills. Over time, I discovered my passion
                for web development and user interface design. I enjoy combining
                logic, creativity, and discipline to build digital experiences that
                are modern, useful, and visually appealing.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xl font-black text-pink-500 dark:text-purple-400">
                    Passionate Developer
                </p>
            </div>
            <div className="rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xl font-black text-pink-500 dark:text-purple-400">
                Quick Learner
                </p>
            </div>
            <div className="rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xl font-black text-pink-500 dark:text-purple-400">
                    UI/UX Enthusiast
                </p>
            </div>
            </div>
            </div>
        </div>
    </section>);}
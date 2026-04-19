const skills = [
    { name: "HTML", percent: 95, bar: "from-orange-400 to-orange-500" },
    { name: "CSS", percent: 92, bar: "from-cyan-400 to-sky-500" },
    { name: "JavaScript", percent: 85, bar: "from-yellow-400 to-orange-400" },
    { name: "React", percent: 88, bar: "from-sky-400 to-blue-500" },
    { name: "Next.js", percent: 82, bar: "from-pink-400 to-rose-500" },
    { name: "Tailwind CSS", percent: 90, bar: "from-teal-400 to-cyan-500" },
    { name: "Node.js", percent: 72, bar: "from-green-400 to-emerald-500" },
    { name: "MongoDB", percent: 70, bar: "from-lime-400 to-green-500" },];
const Lango = [
    { name: "Arabic", percent: 100, bar: "from-green-400 to-emerald-500" },
    { name: "French", percent: 90, bar: "from-cyan-400 to-sky-500" },
    { name: "English", percent: 80, bar: "from-teal-400 to-cyan-500" },
    { name: "German", percent: 70, bar: "from-sky-400 to-blue-500" },];
export default function Page() {
    return (
    <section className="py-20">
        <div className="mb-12 text-center">
            <h2 className="text-4xl font-black">
                My <span className="text-pink-500 dark:text-purple-400">Skills</span>
            </h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
            Technologies and tools I use to create modern web experiences
        </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skills.map((skill) => (
        <div key={skill.name} className="rounded-[1.75rem] border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold">{skill.name}</h3>
                <span className="text-sm font-semibold text-slate-500">
                {skill.percent}%
                </span>
            </div>
            <p className="mb-3 text-sm text-slate-500">Proficiency</p>
            <div className="h-3 w-full rounded-full bg-pink-100 dark:bg-slate-700">
                <div className={`h-3 rounded-full bg-gradient-to-r ${skill.bar}`}
                style={{ width:`${skill.percent}% `}}/>
            </div>
            <div className="mt-4 h-1 w-16 rounded-full bg-pink-200 dark:bg-purple-300/30" />
            </div>))}
        </div>
        <div className="mt-16">
        <h2 className="text-center text-3xl font-black">Languages 🗣️</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {Lango.map((lang) => (
            <div
                key={lang.name}
                className="rounded-[1.75rem] border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold">{lang.name}</h3>
                <span className="text-sm font-semibold text-slate-500">
                    {lang.percent}%
                </span>
            </div>
            <p className="mb-3 text-sm text-slate-500">Proficiency</p>
            <div className="h-3 w-full rounded-full bg-pink-100 dark:bg-slate-700">
                <div
                    className={`h-3 rounded-full bg-gradient-to-r ${lang.bar}`}
                    style={{ width: `${lang.percent}%` }} />
                </div>
            <div className="mt-4 h-1 w-16 rounded-full bg-pink-200 dark:bg-purple-300/30" />
            </div>))}
        </div>
        </div>
    </section>);}
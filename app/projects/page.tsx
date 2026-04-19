const projects = [
    {
        image: "/PORT.png",
        title: "Portfolio Website",
        desc: "A modern portfolio website to showcase my profile, skills, and projects in a clean and elegant way.",
        code: "https://github.com/hamzachaima30/AI_Project",},
    {
        image: "/Rest.png",
        title: "Restaurant Website",
        desc: "A responsive restaurant website with a modern user interface, menu showcase, and engaging layout.",
        code: "https://github.com/hamzachaima30/Myresturant",},
    {
        image: "/MoVIE.png",
        title: "Movie Website",
        desc: "A dynamic movie website for exploring films with a modern and user-friendly experience.",
        code: "https://github.com/hamzachaima30/Aimovie",},];
export default function Page() {
    return (
        <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
            <h2 className="text-4xl font-black">
                My <span className="text-pink-500 dark:text-purple-400">Projects</span>
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400">
                A showcase of some of my recent work
            </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
                <div
                    key={project.title}
                className="group overflow-hidden rounded-[1.75rem] border border-pink-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900" >
                <div className="overflow-hidden">
                <img src={project.image} alt={project.title} className="h-48 w-full object-cover transition duration-300 group-hover:scale-110"/>
                </div>
                <div className="p-6">
                <h3 className="text-xl font-black">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                    {project.desc}
                </p>
                <div className="mt-6 flex gap-3">
                <a href={project.code} target="_blank" rel="noreferrer" className="rounded-full border border-pink-300 px-4 py-2 text-sm font-semibold text-pink-600 hover:bg-pink-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">
                    Code 👩🏻‍💻
                </a>
                </div>
                </div>
                </div>))}
                </div>
        </div>
    </section>);}
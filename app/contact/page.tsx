export default function Page() {
    return (
        <section className="py-20">
            <div className="mb-12 text-center">
            <h2 className="text-4xl font-black">
            Get In <span className="text-pink-500 dark:text-purple-400">Touch</span>
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400">
                Let’s discuss your project
            </p>
            </div>
            <div className="grid items-center gap-10 rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
            <div className="flex justify-center">
            <img src="/meget.png" alt="contact" className="h-80 w-72 rounded-[2rem] object-cover shadow-xl ring-4 ring-pink-100 dark:ring-slate-800"/>
            </div>
            <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
            <input type="text" placeholder="First Name..." className="rounded-2xl border border-pink-200 bg-pink-50/40 px-4 py-3 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-purple-400"/>
            <input type="text" placeholder="Last Name..." className="rounded-2xl border border-pink-200 bg-pink-50/40 px-4 py-3 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-purple-400"/>
            </div>
            <input type="email" placeholder="Email Address ..." className="w-full rounded-2xl border border-pink-200 bg-pink-50/40 px-4 py-3 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-purple-400"/>
            <input type="text" placeholder="Phone Number .." className="w-full rounded-2xl border border-pink-200 bg-pink-50/40 px-4 py-3 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-purple-400"/>
            <textarea rows={8} placeholder="Your Message...?" className="w-full rounded-2xl border border-pink-200 bg-pink-50/40 px-4 py-3 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-purple-400"/>
            <button type="submit" className="w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-6 py-3 font-semibold text-white transition hover:scale-[1.01] dark:from-purple-500 dark:to-fuchsia-500">
                Send Message ✉︎
            </button>
            </form>
            </div>
        </section>);}
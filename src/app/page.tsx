import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 font-sans">
      <header className="mb-14">
        <h1 className="text-4xl font-bold tracking-tight">Ahmed Aladdin</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">Full-Stack Software Engineer</p>
        <p className="mt-6 leading-7">
          I build web platforms with Laravel, React, Next.js and WordPress, and run them on Linux and the cloud.
          Everything here is built and shipped in public, each project on its own aladdinpop.com subdomain.
        </p>
        <nav className="mt-6 flex gap-5 text-sm font-medium">
          <a className="underline underline-offset-4" href="https://github.com/Ahmed-Aladdin-Khidr">GitHub</a>
          <a className="underline underline-offset-4" href="https://www.linkedin.com/in/ahmed-aladdin-3b52a81ab">LinkedIn</a>
        </nav>
      </header>

      <section>
        <h2 className="mb-6 text-xl font-semibold">Projects</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{p.blurb}</p>
              <p className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">{s}</span>
                ))}
              </p>
              <p className="mt-4 flex gap-4 text-sm font-medium">
                <a className="underline underline-offset-4" href={p.repo}>Code</a>
                {p.live && <a className="underline underline-offset-4" href={p.live}>Live</a>}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-16 text-sm text-zinc-500">© {new Date().getFullYear()} Ahmed Aladdin</footer>
    </main>
  );
}

import GreetingForm from "./components/GreetingForm";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-16">
      <div className="mx-auto w-full max-w-5xl space-y-12">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-400">
            Welcome
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-50 sm:text-5xl md:text-6xl">
            Hi there — let&apos;s make today remarkable.
          </h1>
          <p className="mt-6 text-lg text-slate-300 sm:text-xl">
            Shape a greeting that matches your vibe and share the energy with
            anyone who stops by.
          </p>
        </header>

        <GreetingForm />

        <section className="grid gap-6 rounded-3xl bg-slate-900/60 p-8 shadow-xl ring-1 ring-slate-800 md:grid-cols-3">
          {[
            {
              title: "Expressive",
              description:
                "Craft a custom hello that feels personal in seconds."
            },
            {
              title: "Dynamic",
              description:
                "Play with colors and moods to capture the atmosphere."
            },
            {
              title: "Shareable",
              description:
                "Use the preview to greet teammates, friends, or visitors."
            }
          ].map((feature) => (
            <article key={feature.title} className="space-y-3">
              <h3 className="text-xl font-semibold text-slate-50">
                {feature.title}
              </h3>
              <p className="text-slate-400">{feature.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

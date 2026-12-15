const targets = [
  { label: "Calories", value: "1,800", unit: "kcal" },
  { label: "Protein", value: "130", unit: "g" },
  { label: "Carbs", value: "185", unit: "g" },
  { label: "Fat", value: "60", unit: "g" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">Macro Tracker</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Log meals and track macros toward your daily targets.
        </p>
      </header>

      <section aria-labelledby="targets-heading" className="flex flex-col gap-3">
        <h2
          id="targets-heading"
          className="text-sm font-medium uppercase tracking-wide text-zinc-500"
        >
          Daily targets
        </h2>
        <ul className="grid grid-cols-2 gap-3">
          {targets.map((t) => (
            <li
              key={t.label}
              className="rounded-2xl border border-black/[.08] p-4 dark:border-white/[.145]"
            >
              <p className="text-sm text-zinc-500">{t.label}</p>
              <p className="text-2xl font-semibold">
                {t.value}{" "}
                <span className="text-base font-normal text-zinc-500">
                  {t.unit}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-sm text-zinc-500">
        Sign-in, goals and meal logging are coming next.
      </p>
    </main>
  );
}

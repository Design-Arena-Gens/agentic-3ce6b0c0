"use client";

import { useMemo, useState } from "react";

const moods = [
  "energized",
  "curious",
  "creative",
  "focused",
  "adventurous"
];

const themes = [
  { name: "Aurora", gradient: "from-emerald-400 via-sky-500 to-indigo-500" },
  { name: "Sunset", gradient: "from-amber-400 via-pink-500 to-rose-500" },
  { name: "Ocean", gradient: "from-sky-400 via-cyan-500 to-blue-600" }
];

export default function GreetingForm() {
  const [name, setName] = useState("friend");
  const [mood, setMood] = useState(moods[1]);
  const [themeIndex, setThemeIndex] = useState(0);
  const selectedTheme = themes[themeIndex];

  const subtitle = useMemo(() => {
    const capitalizedMood = mood.charAt(0).toUpperCase() + mood.slice(1);
    return `${capitalizedMood} days start with a warm hello.`;
  }, [mood]);

  return (
    <div className="space-y-6 rounded-3xl bg-slate-900/60 p-8 shadow-lg ring-1 ring-slate-800">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
          Personalize the vibe
        </p>
        <h2 className="text-3xl font-bold text-slate-50 sm:text-4xl">
          Tailor your greeting in seconds
        </h2>
        <p className="text-slate-400">{subtitle}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-300">Your name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value || "friend")}
            className="rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-base text-slate-100 shadow-inner outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-500/40"
            placeholder="Jane"
            maxLength={32}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-300">Pick a mood</span>
          <select
            value={mood}
            onChange={(event) => setMood(event.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-base text-slate-100 shadow-inner outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-500/40"
          >
            {moods.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="md:col-span-2">
          <legend className="text-sm font-medium text-slate-300">Choose a theme</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {themes.map((theme, idx) => (
              <button
                key={theme.name}
                type="button"
                onClick={() => setThemeIndex(idx)}
                className={`rounded-2xl border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-slate-200/70 ${
                  themeIndex === idx
                    ? "border-slate-200/70 bg-slate-800/80"
                    : "border-slate-800 bg-slate-900/40 hover:border-slate-600"
                }`}
              >
                <p className="text-base font-semibold text-slate-100">{theme.name}</p>
                <div className={`mt-2 h-2 rounded-full bg-gradient-to-r ${theme.gradient}`} />
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950">
        <div
          className={`absolute inset-px rounded-[22px] bg-gradient-to-br ${selectedTheme.gradient} opacity-70 blur-3xl`}
        />
        <div className="relative space-y-3 rounded-[22px] bg-slate-950/80 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Preview</p>
          <p className="text-3xl font-bold text-slate-50 sm:text-4xl">
            Hi {name.trim() || "friend"}, great to have you here.
          </p>
          <p className="text-lg text-slate-300">
            Your {mood} mindset is the perfect match for new ideas. Dive in and
            make something amazing today.
          </p>
        </div>
      </div>
    </div>
  );
}

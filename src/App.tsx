import { useMemo, useState } from "react";
import HeadlinePreview from "./components/HeadlinePreview";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type {
  HeadlineSettings,
  SegmentType,
  SegmentStyle,
  GradientDir,
} from "./types";
import { makeEmbedHTML } from "./utils/embed";

const defaultSettings: HeadlineSettings = {
  text: "Design boldly. Ship fast. ✦",
  fontFamily: "Inter",
  fontSize: 72,
  fontWeight: 800,
  letterSpacing: 0,
  lineHeight: 1.1,
  gradientEnabled: true,
  gradientDir: "to right",
  gradientFrom: "#06b6d4",
  gradientTo: "#10b981",
  solidColor: "#0f172a",
  effects: {
    fadeIn: true,
    perLetter: true,
    hoverGlow: true,
    outline: false,
  },
  segments: [],
};

const FONTS = [
  "Inter",
  "Poppins",
  "Playfair Display",
  "Roboto Mono",
  "System UI",
] as const;
const DIRS: GradientDir[] = ["to right", "to left", "to bottom", "to top"];

function download(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [settings, setSettings] = useLocalStorage<HeadlineSettings>(
    "headline:settings",
    defaultSettings
  );
  const [mode, setMode] = useState<"none" | SegmentType>("none");

  const words = useMemo(() => settings.text.split(" "), [settings.text]);
  const safeSegments = useMemo(
    () => settings.segments.filter((s) => s.index < words.length),
    [settings.segments, words.length]
  );

  function update<K extends keyof HeadlineSettings>(
    key: K,
    value: HeadlineSettings[K]
  ) {
    setSettings({ ...settings, [key]: value, segments: safeSegments });
  }

  function toggleSegment(i: number) {
    if (mode === "none") return;
    const idx = safeSegments.findIndex((s) => s.index === i);
    const copy = [...safeSegments];
    if (idx >= 0) {
      if (copy[idx].type === mode) copy.splice(idx, 1);
      else copy[idx] = { index: i, type: mode };
    } else {
      copy.push({ index: i, type: mode });
    }
    setSettings({ ...settings, segments: copy });
  }

  function reset() {
    setSettings(defaultSettings);
  }

  function exportJSON() {
    download("headline-settings.json", JSON.stringify(settings, null, 2));
  }

  async function copyJSON() {
    await navigator.clipboard.writeText(JSON.stringify(settings));
    alert("Settings copied to clipboard.");
  }

  async function copyEmbed() {
    await navigator.clipboard.writeText(makeEmbedHTML(settings));
    alert("Embed code copied to clipboard.");
  }

  return (
    <div className="min-h-screen w-full flex flex-col">
      <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-cyan-400 to-emerald-400" />
            <h1 className="text-lg md:text-xl font-semibold">
              Headline Widget
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={reset}
              className="px-3 py-1.5 rounded-lg border hover:bg-slate-50"
            >
              Reset
            </button>
            <button
              onClick={exportJSON}
              className="px-3 py-1.5 rounded-lg border hover:bg-slate-50"
            >
              Export JSON
            </button>
            <button
              onClick={copyJSON}
              className="px-3 py-1.5 rounded-lg border hover:bg-slate-50"
            >
              Copy JSON
            </button>
            <button
              onClick={copyEmbed}
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
            >
              Copy Embed
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 p-4 md:p-6">
        <section className="bg-white rounded-2xl shadow-sm border border-gray-300 p-4 md:p-6">
          <p className="text-base font-semibold mb-3">Content</p>
          <textarea
            value={settings.text}
            onChange={(e) => update("text", e.target.value)}
            className="w-full min-h-[88px] resize-y rounded-xl border border-slate-300 focus:ring-2 focus:ring-cyan-400 focus:outline-none p-3"
            placeholder="Type your headline..."
          />

          <div className="h-px bg-slate-200 my-5" />

          <p className="text-base font-semibold mb-3">Typography</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-sm">Font family</span>
              <select
                value={settings.fontFamily}
                onChange={(e) => update("fontFamily", e.target.value)}
                className="rounded-lg border border-slate-300 p-2 cursor-pointer"
              >
                {FONTS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm">
                Font weight: {settings.fontWeight}
              </span>
              <input
                type="range"
                min={100}
                max={900}
                step={100}
                className="cursor-pointer"
                value={settings.fontWeight}
                onChange={(e) => update("fontWeight", Number(e.target.value))}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm">
                Font size: {settings.fontSize}px
              </span>
              <input
                type="range"
                min={24}
                max={120}
                step={1}
                className="cursor-pointer"
                value={settings.fontSize}
                onChange={(e) => update("fontSize", Number(e.target.value))}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm">
                Letter spacing: {settings.letterSpacing}em
              </span>
              <input
                type="range"
                min={-0.05}
                max={0.3}
                step={0.01}
                className="cursor-pointer"
                value={settings.letterSpacing}
                onChange={(e) =>
                  update("letterSpacing", Number(e.target.value))
                }
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm">
                Line height: {settings.lineHeight.toFixed(2)}
              </span>
              <input
                type="range"
                min={0.9}
                max={1.6}
                step={0.01}
                className="cursor-pointer"
                value={settings.lineHeight}
                onChange={(e) => update("lineHeight", Number(e.target.value))}
              />
            </label>
          </div>

          <div className="h-px bg-slate-200 my-5" />

          <p className="text-base font-semibold mb-3">
            Color & Gradient
          </p>
          <div className="flex items-center gap-3 mb-3">
            <input
              id="grad"
              type="checkbox"
              checked={settings.gradientEnabled}
              className="cursor-pointer"
              onChange={(e) => update("gradientEnabled", e.target.checked)}
            />
            <label htmlFor="grad" className="text-sm">
              Enable gradient
            </label>
          </div>

          {settings.gradientEnabled ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm">Direction</span>
                <select
                  value={settings.gradientDir}
                  onChange={(e) => update("gradientDir", e.target.value as any)}
                  className="rounded-lg border border-slate-300 p-2 cursor-pointer"
                >
                  {DIRS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm">From</span>
                <input
                  type="color"
                  value={settings.gradientFrom}
                  onChange={(e) => update("gradientFrom", e.target.value)}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm">To</span>
                <input
                  type="color"
                  value={settings.gradientTo}
                  onChange={(e) => update("gradientTo", e.target.value)}
                />
              </label>
            </div>
          ) : (
            <label className="flex items-center gap-3">
              <span className="text-sm">Solid color</span>
              <input
                type="color"
                value={settings.solidColor}
                onChange={(e) => update("solidColor", e.target.value)}
              />
            </label>
          )}

          <div className="h-px bg-slate-200 my-5" />

          <p className="text-base font-semibold  mb-3">
            Effects
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={settings.effects.fadeIn}
                className="cursor-pointer"
                onChange={(e) =>
                  update("effects", {
                    ...settings.effects,
                    fadeIn: e.target.checked,
                  })
                }
              />
              Fade in
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={settings.effects.perLetter}
                className="cursor-pointer"
                onChange={(e) =>
                  update("effects", {
                    ...settings.effects,
                    perLetter: e.target.checked,
                  })
                }
              />
              Per-letter
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={settings.effects.hoverGlow}
                className="cursor-pointer"
                onChange={(e) =>
                  update("effects", {
                    ...settings.effects,
                    hoverGlow: e.target.checked,
                  })
                }
              />
              Hover glow
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={settings.effects.outline}
                className="cursor-pointer"
                onChange={(e) =>
                  update("effects", {
                    ...settings.effects,
                    outline: e.target.checked,
                  })
                }
              />
              Outline
            </label>
          </div>

          <div className="h-px bg-slate-200 my-5" />

          <p className="text-base font-semibold text-slate-900 mb-3">
            Word / segment styling
          </p>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {(["none", "highlight", "underline", "block"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-lg border ${
                  mode === m
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {m}
              </button>
            ))}
            <span className="text-xs text-slate-500">
              Tip: choose a mode, then click words in the preview.
            </span>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <p className="text-xs text-slate-600">
              Active segments:{" "}
              {settings.segments.length === 0
                ? "none"
                : settings.segments
                    .map((s) => `${s.type}#${s.index}`)
                    .join(", ")}
            </p>
          </div>
        </section>

        {/* Right: Live Preview */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-6 flex items-center justify-center">
          <div className="text-center max-w-[52ch]">
            <HeadlinePreview
              settings={{ ...settings, segments: safeSegments }}
              onWordClick={toggleSegment}
              mode={mode}
            />
          </div>
        </section>
      </main>

      <footer className="text-center text-xs text-slate-500 pb-6">
        Export your settings as JSON or copy an embed code.
      </footer>
    </div>
  );
}

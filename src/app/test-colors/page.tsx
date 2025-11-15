"use client";

import { useEffect, useState } from "react";

export default function TestColorsPage() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <div className="min-h-screen p-8 bg-background text-foreground transition-colors">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-primary">Color Test Page</h1>
        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-2 rounded bg-primary text-white hover:bg-secondary transition-colors"
        >
          Toggle {dark ? "Light" : "Dark"} Mode
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card bg-primary text-white">
          <p className="font-bold">Primary</p>
          <p>#006633 / #00CC66</p>
        </div>
        <div className="card bg-secondary text-black">
          <p className="font-bold">Secondary</p>
          <p>#D4AF37 / #FFD700</p>
        </div>
        <div className="card bg-background text-foreground">
          <p className="font-bold">Background</p>
          <p>#FFFFFF / #121212</p>
        </div>
        <div className="card bg-surface text-foreground">
          <p className="font-bold">Surface</p>
          <p>#F8F8F8 / #1E1E1E</p>
        </div>
        <div className="card bg-error text-white">
          <p className="font-bold">Error</p>
          <p>#D32F2F / #EF5350</p>
        </div>
        <div className="card bg-success text-white">
          <p className="font-bold">Success</p>
          <p>#388E3C / #66BB6A</p>
        </div>
        <div className="card bg-info text-white">
          <p className="font-bold">Info</p>
          <p>#1976D2 / #42A5F5</p>
        </div>
        <div className="card text-foreground">
          <p className="font-bold">Text / Foreground</p>
          <p>#171717 / #EDEDED</p>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        <p className="text-lg font-semibold text-primary">Primary Text</p>
        <p className="text-lg font-semibold text-secondary">Secondary Text</p>
        <p className="text-lg font-semibold text-error">Error Text</p>
        <p className="text-lg font-semibold text-success">Success Text</p>
        <p className="text-lg font-semibold text-info">Info Text</p>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type Place = { id: number; name: string; admin1?: string; country?: string; latitude: number; longitude: number; timezone: string };

// Birthplace search. Uses the free Open-Meteo geocoding API from the visitor's browser (no key).
// Only the typed place name is sent, never the date, time or name.
export default function PlaceSearch({ prefix = "" }: { prefix?: string }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Place[]>([]);
  const [picked, setPicked] = useState<Place | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (picked || q.trim().length < 2) {
      setResults([]);
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setStatus("Searching…");
      try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=6&language=en&format=json&name=${encodeURIComponent(q.trim())}`, { signal: ctrl.signal });
        const json = await res.json();
        const list: Place[] = (json.results ?? []).filter((p: Place) => p.timezone);
        setResults(list);
        setStatus(list.length ? "" : "No places found. Try just the city name.");
      } catch (e) {
        if ((e as Error).name !== "AbortError") setStatus("Place search isn't reachable right now. Try again in a moment.");
      }
    }, 300);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q, picked]);

  const label = (p: Place) => [p.name, p.admin1, p.country].filter(Boolean).join(", ");

  return (
    <div className="place">
      <input
        value={picked ? label(picked) : q}
        onChange={(e) => {
          setPicked(null);
          setQ(e.target.value);
        }}
        placeholder="Start typing a city, e.g. Angeles City"
        autoComplete="off"
        aria-label="Birthplace"
        aria-describedby={`${prefix}place-status`}
        required
      />
      <input type="hidden" name={`${prefix}birth_place`} value={picked ? label(picked) : ""} />
      <input type="hidden" name={`${prefix}latitude`} value={picked?.latitude ?? ""} />
      <input type="hidden" name={`${prefix}longitude`} value={picked?.longitude ?? ""} />
      <input type="hidden" name={`${prefix}timezone`} value={picked?.timezone ?? ""} />
      {results.length > 0 && (
        <ul className="place-list">
          {results.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => { setPicked(p); setResults([]); setStatus(""); }}>
                {label(p)}
              </button>
            </li>
          ))}
        </ul>
      )}
      <span id={`${prefix}place-status`} className="hint" role="status">
        {picked ? `Picked: ${picked.latitude.toFixed(2)}, ${picked.longitude.toFixed(2)} · ${picked.timezone}` : status}
      </span>
    </div>
  );
}

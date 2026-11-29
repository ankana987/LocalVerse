import { Link } from 'react-router-dom';

/**
 * Honest route placeholder for modules owned by Members 2-4.
 * Replaced when each member implements and integrates their feature module.
 */
export function FeaturePlaceholder({ title, owner, locationId, description }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8">
        <span className="inline-block rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
          {owner}
        </span>
        <h1 className="mt-4 text-2xl font-bold text-white">{title}</h1>
        <p className="mt-2 text-sm text-slate-300">{description}</p>
        {locationId && (
          <p className="mt-4 text-xs text-slate-400">
            Mapped 3D destination ID: <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">{locationId}</code>
          </p>
        )}
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
          >
            Back to 3D Island
          </Link>
        </div>
      </div>
    </section>
  );
}

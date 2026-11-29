import { Navbar } from './Navbar';

export function PageShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}

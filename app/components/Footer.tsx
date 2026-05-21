"use client";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-12 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20">
            U
          </div>
          <div>
            <p className="font-semibold text-white">UGF Certificate</p>
            <p className="text-sm text-slate-500">Gasless credential minting</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-white">
            GitHub
          </a>
          <a href="https://sepolia.basescan.org" target="_blank" rel="noreferrer" className="transition hover:text-white">
            BaseScan
          </a>
          <a href="https://docs.base.org" target="_blank" rel="noreferrer" className="transition hover:text-white">
            UGF Docs
          </a>
        </div>

        <p className="text-sm text-slate-500">© 2026 UGF Certificate. Built for Base Sepolia.</p>
      </div>
    </footer>
  );
}

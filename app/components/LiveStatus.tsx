"use client";

import { motion } from "framer-motion";
import { useWallet } from "./WalletContext";

export function LiveStatus() {
  const { address, lastTxHash, txPending, truncatedAddress } = useWallet();
  const walletText = address ? truncatedAddress : "No wallet connected";

  return (
    <section id="live-activity" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-indigo-600/10 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-3">
            Live Mint Activity
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Real activity from the gasless flow.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400">
            Track your latest claim, open a transaction on BaseScan, and see your wallet status instantly.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.18)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-indigo-300">Latest mint</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Certificate Minted</h3>
              </div>
              <div className="rounded-3xl bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-200">
                {txPending ? "Minting..." : lastTxHash ? "Confirmed" : "Waiting"}
              </div>
            </div>

            <div className="mt-8 space-y-4 text-sm text-slate-400">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Transaction</p>
                <p className="mt-2 break-all text-white">{lastTxHash ?? "No activity yet"}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Wallet</p>
                <p className="mt-2 text-white">{walletText}</p>
              </div>
            </div>

            {lastTxHash ? (
              <a
                href={`https://sepolia.basescan.org/tx/${lastTxHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                View on BaseScan
              </a>
            ) : null}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950/95 to-slate-900/80 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.15)]"
          >
            <p className="text-sm uppercase tracking-[0.25em] text-indigo-300">Wallet status</p>
            <div className="mt-6 flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-slate-400">{address ? "Connected" : "Disconnected"}</p>
                <p className="mt-1 text-base font-semibold text-white">{walletText}</p>
              </div>
            </div>

            <div className="mt-7 grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Network</p>
                <p className="mt-2 text-white">Base Sepolia</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Experience</p>
                <p className="mt-2 text-white">Gasless certificate minting powered by UGF.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

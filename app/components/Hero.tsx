"use client";

import { motion } from "framer-motion";
import { useWallet } from "./WalletContext";

export function Hero() {
  const {
    address,
    isConnecting,
    txPending,
    lastTxHash,
    wrongNetwork,
    connect,
    switchNetwork,
    claimCertificate,
  } = useWallet();

  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-8">
      <div className="absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-indigo-700/15 to-transparent blur-3xl" />
      <div className="absolute right-0 top-24 hidden h-80 w-80 rounded-full bg-violet-500/10 blur-3xl sm:block" />
      <div className="absolute left-0 top-32 hidden h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl sm:block" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.45)]" />
            Claim NFT certificates without needing ETH for gas.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Claim Your Academic Certificate <span className="text-transparent bg-gradient-to-r from-indigo-300 via-sky-300 to-purple-400 bg-clip-text">Onchain</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-6 text-lg leading-8 text-slate-300"
          >
            Mint verifiable NFT certificates on Base Sepolia with a beginner-friendly gasless experience powered by UGF.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={connect}
              disabled={isConnecting}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </button>
            <button
              onClick={claimCertificate}
              disabled={!address || txPending || wrongNetwork}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {txPending ? "Claiming..." : "Claim Certificate"}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
              <p className="font-semibold text-white">Gasless</p>
              <p className="mt-1 text-slate-400">No ETH required</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
              <p className="font-semibold text-white">UGF</p>
              <p className="mt-1 text-slate-400">Gas sponsor</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
              <p className="font-semibold text-white">Base Sepolia</p>
              <p className="mt-1 text-slate-400">Testnet ready</p>
            </div>
          </motion.div>

          {wrongNetwork && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-6 inline-flex rounded-full border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
            >
              Wrong network detected.
              <button onClick={switchNetwork} className="ml-2 underline hover:text-amber-100">
                Switch to Base Sepolia
              </button>
            </motion.div>
          )}

          {lastTxHash && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-6 rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-sm text-emerald-100"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">Certificate Claimed!</span>
                <a
                  href={`https://sepolia.basescan.org/tx/${lastTxHash}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-white underline"
                >
                  View on BaseScan
                </a>
              </div>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative mx-auto w-full max-w-lg rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_45px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:mx-0"
        >
          <div className="absolute -left-10 top-8 h-20 w-20 rounded-full bg-indigo-500/10 blur-2xl" />
          <div className="absolute -right-10 bottom-10 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl" />
          <div className="flex flex-col gap-6 rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-6 text-slate-200 shadow-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-300">Certificate</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Academic NFT</h2>
              </div>
              <div className="rounded-3xl bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-300">
                ERC-721
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Student</p>
                <p className="mt-2 text-lg font-medium text-white">Verified learner</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Network</p>
                <p className="mt-2 text-lg font-medium text-white">Base Sepolia</p>
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-r from-indigo-500/20 via-slate-900/80 to-violet-500/15 p-4 text-sm text-slate-300">
              Claim with no ETH, no gas, and a clean onboarding experience.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

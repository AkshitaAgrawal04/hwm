"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Connect Wallet",
    detail: "Link MetaMask in seconds to start your certificate claim.",
  },
  {
    title: "Sign Permission",
    detail: "Approve a safe signature to authorize UGF without gas.",
  },
  {
    title: "UGF Pays Gas",
    detail: "UGF sponsors the transaction so you don't need ETH.",
  },
  {
    title: "NFT Minted",
    detail: "Your certificate appears as a verifiable NFT in your wallet.",
  },
];

function StepCard({
  number,
  title,
  detail,
}: {
  number: number;
  title: string;
  detail: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
      className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_35px_90px_rgba(15,23,42,0.12)]"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-500/10 text-indigo-300 text-lg font-bold">
        {number}
      </div>
      <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{detail}</p>
    </motion.div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-3">
            How it Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Four quick steps to your certificate.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <StepCard key={step.title} number={index + 1} title={step.title} detail={step.detail} />
          ))}
        </div>
      </div>
    </section>
  );
}

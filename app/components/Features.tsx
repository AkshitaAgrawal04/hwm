"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group rounded-[2rem] border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:border-indigo-500/30 hover:bg-white/10"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 text-indigo-300 ring-1 ring-white/10">
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
    </motion.div>
  );
}

const features = [
  {
    title: "Gasless Experience",
    description: "Claim certificates without needing ETH - UGF pays the gas for your mint.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M12 3v18" />
      </svg>
    ),
  },
  {
    title: "Beginner Friendly",
    description: "Clean onboarding with clear steps and no blockchain jargon.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a4 4 0 110 8 4 4 0 010-8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20h12" />
      </svg>
    ),
  },
  {
    title: "Verifiable NFT",
    description: "Every certificate is minted as a unique ERC-721 token on-chain.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5l7 7-7 7" />
      </svg>
    ),
  },
  {
    title: "Built on Base",
    description: "Secure and modern network architecture with Base Sepolia compatibility.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 17h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7v10" />
      </svg>
    ),
  },
  {
    title: "Secure Wallet Auth",
    description: "MetaMask connects securely and signs permissions only when you approve.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c2.21 0 4-1.79 4-4V5a4 4 0 10-8 0v2c0 2.21 1.79 4 4 4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 11v8h12v-8" />
      </svg>
    ),
  },
  {
    title: "Real Onchain Certificate",
    description: "Your achievement is permanently stored on-chain and viewable anytime.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 11h8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14v16H5z" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-3">
            Features
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Built for the future of education.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

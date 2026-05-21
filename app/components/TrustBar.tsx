"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Base Sepolia",
    subtitle: "Low-fee testnet for confident onboarding.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l6 10-6 10-6-10 6-10z" />
      </svg>
    ),
  },
  {
    title: "Mock USD Gas",
    subtitle: "UGF covers transaction fees so users don’t need ETH.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8v8" />
        <path d="M8 12h8" />
        <path d="M17 3H7a4 4 0 00-4 4v10a4 4 0 004 4h10a4 4 0 004-4V7a4 4 0 00-4-4z" />
      </svg>
    ),
  },
  {
    title: "ERC-721 NFT",
    subtitle: "Each certificate is a unique, verifiable digital asset.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5h16v14H4z" />
        <path d="M8 9h8" />
        <path d="M8 13h8" />
      </svg>
    ),
  },
  {
    title: "Powered by UGF",
    subtitle: "Gasless flow built on the UGF sponsorship stack.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </svg>
    ),
  },
];

export function TrustBar() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-[0_35px_80px_rgba(15,23,42,0.16)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/70 text-indigo-300 ring-1 ring-white/10">
              {item.icon}
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.subtitle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

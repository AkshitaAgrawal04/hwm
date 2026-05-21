"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do I need ETH?",
    answer: "No. UGF covers gas fees so you can claim your certificate without holding ETH.",
  },
  {
    question: "What is UGF?",
    answer: "UGF is the gasless sponsorship layer that pays transaction costs for your certificate claim.",
  },
  {
    question: "What network is used?",
    answer: "This app runs on Base Sepolia testnet, which is fast, secure, and beginner-friendly.",
  },
  {
    question: "Is this a real NFT?",
    answer: "Yes. Each certificate is minted as a real ERC-721 NFT on-chain.",
  },
  {
    question: "Where can I view my transaction?",
    answer: "After claiming, open your transaction in BaseScan using the link displayed on the page.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-3">
            FAQ
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Answers for new users.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400">
            Simple, friendly explanations that help you claim your first on-chain certificate.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_35px_120px_rgba(15,23,42,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-white">{faq.question}</span>
                  <span className={`text-xl transition ${isOpen ? "rotate-45" : "rotate-0"}`}>+</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-sm leading-7 text-slate-400">{faq.answer}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

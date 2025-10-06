"use client";

import { motion } from "framer-motion";
import Logo from "@/components/Logo";

export default function Page() {
  return (
    <main className="relative min-h-screen bg-white text-zinc-900 selection:bg-sky-200/60 selection:text-zinc-900">
      {/* Decorative background tint */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50/70 via-transparent to-transparent" />
        <div className="absolute top-[-8rem] right-[12%] h-[28rem] w-[28rem] rounded-full bg-sky-100/80 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-[6%] h-[24rem] w-[24rem] rounded-full bg-sky-50/80 blur-3xl" />
      </div>

      {/* Content */}
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Logo className="mb-6" />
          <h1 className="text-2xl md:text-3xl font-medium tracking-tight">
            The Enterprise Agentic AI Platform
          </h1>

          {/* Apple-like ultra-simple CTA row */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white/80 px-4 py-2 text-sm text-zinc-700 shadow-sm backdrop-blur">
              Coming soon
            </span>
            <a
              href="mailto:hello@ayatt.ai"
              className="mt-1 inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-3 text-sm font-medium hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Contact us — hello@ayatt.ai
            </a>
          </div>
        </motion.div>

        {/* Footer microcopy */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Ayatt AI, Inc. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}

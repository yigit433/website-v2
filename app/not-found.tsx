"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function RootNotFound() {
  return (
    <html lang="tr">
      <body>
        <main className="min-h-dvh flex flex-col justify-center items-center text-center px-6 gap-5">
          <motion.h1
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="display text-7xl md:text-8xl text-accent-gradient"
          >
            404
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-base md:text-lg text-[color:var(--muted-foreground)] max-w-md text-balance"
          >
            Page not found.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Link href="/" className="btn btn-primary">
              Return to Home
            </Link>
          </motion.div>
        </main>
      </body>
    </html>
  );
}

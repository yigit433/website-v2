"use client";

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export default function ContactCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
      className="flex justify-center mb-12"
    >
      <motion.a
        href="mailto:yigit433.devs@gmail.com"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="card card-hover inline-flex items-center gap-3 px-5 py-3"
      >
        <Mail className="w-[18px] h-[18px] text-[color:var(--accent)]" strokeWidth={1.75} />
        <span className="text-sm font-medium tabular">yigit433.devs@gmail.com</span>
      </motion.a>
    </motion.div>
  );
}
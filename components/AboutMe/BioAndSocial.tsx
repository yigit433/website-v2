"use client";

import { useTranslations } from "next-intl";
import { motion } from 'framer-motion';
import Image from 'next/image';
import Config from "@/yigit433.config";

export default function BioAndSocial() {
    const t = useTranslations("AboutMe");

    return (
        <div className="card md:col-span-2 p-7 md:p-8">
            <p className="text-base md:text-lg leading-relaxed text-pretty text-[color:var(--foreground)]/95">
                {t("bio")}
            </p>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-pretty text-[color:var(--muted-foreground)]">
                {t("bio2")}
            </p>

            <ul className="mt-7 flex items-center justify-start gap-2.5 flex-wrap">
                {Config.personal.socialAccounts.map((account, i) => (
                    <li key={i}>
                        <motion.a
                            href={account.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center gap-2 rounded-lg text-xs font-medium px-3 py-2 border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
                        >
                            <Image
                                src={account.icon}
                                alt=""
                                width={18}
                                height={18}
                                className="w-[18px] h-[18px]"
                            />
                            <span>{account.name}</span>
                        </motion.a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

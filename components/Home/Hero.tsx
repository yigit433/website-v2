"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

import Config from "@/yigit433.config";
import { Link } from "@/i18n/navigation";
import HeroImage from "@/components/Home/HeroImage";
import AgeCalculator from "@/lib/age_calculator";

export default function Hero() {
    const tHome = useTranslations("Home");
    const tConfig = useTranslations("Config");

    const age = AgeCalculator({
        day: Config.personal.birthday.day ?? "",
        month: Config.personal.birthday.month ?? "",
        year: Config.personal.birthday.year ?? "",
        time: Config.personal.birthday.time ?? "",
        gmt: Config.personal.birthday.gmt ?? "",
    });

    return (
        <motion.section
            className="mt-4 flex max-[940px]:flex-col-reverse justify-around items-center gap-10 px-6 py-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="max-w-2xl flex flex-col gap-6 min-[940px]:text-left text-center">
                <span
                    className="inline-flex items-center gap-2 self-center min-[940px]:self-start px-3 py-1 rounded-full text-[11px] font-medium tracking-wide text-[color:var(--muted-foreground)] border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-md"
                >
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent)] opacity-60 animate-ping" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
                    </span>
                    {tHome("availability")}
                </span>

                <h1 className="display text-4xl md:text-5xl lg:text-6xl text-balance">
                    {tHome("selfTaught")}{" "}
                    <span className="text-accent-gradient">
                        {tConfig("position")}
                    </span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[color:var(--muted-foreground)] text-pretty max-w-xl min-[940px]:max-w-none">
                    {tConfig("description", { age: String(age) })}
                </p>

                <div className="flex flex-wrap gap-3 min-[940px]:justify-start justify-center pt-2">
                    <Link href="/projects" className="btn btn-primary">
                        {tHome("viewProjects")}
                        <ArrowRight className="w-4 h-4" strokeWidth={2} />
                    </Link>
                    <a
                        href={`mailto:${Config.personal.email}`}
                        className="btn"
                    >
                        <Mail className="w-4 h-4" strokeWidth={1.75} />
                        {tHome("getInTouch")}
                    </a>
                </div>
            </div>
            <HeroImage />
        </motion.section>
    );
}

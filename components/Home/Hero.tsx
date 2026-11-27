"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

import Config from "@/yigit433.config";
import { Link } from "@/i18n/navigation";
import HeroImage from "@/components/Home/HeroImage";
import AgeCalculator from "@/lib/age_calculator";
import BloodDrip from "@/components/Theme/BloodDrip";
import BloodSlide from "@/components/Theme/BloodSlide";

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

                <div className="relative">
                    <h1 className="display text-4xl md:text-5xl lg:text-6xl text-balance">
                        {tHome("selfTaught")}{" "}
                        <span className="text-accent-gradient">
                            {tConfig("position")}
                        </span>
                    </h1>
                    <BloodDrip
                        count={7}
                        seed={4}
                        maxLength={44}
                        className="mt-3 h-12 w-2/3 max-w-sm mx-auto min-[940px]:mx-0"
                    />
                </div>

                <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[color:var(--muted-foreground)] text-pretty max-w-xl min-[940px]:max-w-none">
                    {tConfig("description", { age: String(age) })}
                </p>

                <div className="flex flex-wrap gap-3 min-[940px]:justify-start justify-center pt-2">
                    <Link href="/projects" className="btn btn-primary">
                        {tHome("viewProjects")}
                        <ArrowRight className="w-4 h-4" strokeWidth={2} />
                    </Link>
                    <Link href="/contact" className="btn">
                        <Mail className="w-4 h-4" strokeWidth={1.75} />
                        {tHome("getInTouch")}
                    </Link>
                </div>
            </div>
            {/* Portrait with a few "evidence" slides scattered across its corner */}
            <div className="relative max-[940px]:mb-16">
                <HeroImage />
                <div className="pointer-events-none absolute -bottom-10 -left-16 w-44 md:w-52">
                    <BloodSlide label="yigit433" seed={21} rotate={-9} className="w-full" />
                </div>
                <div className="pointer-events-none absolute -bottom-16 left-10 w-40 md:w-48">
                    <BloodSlide label="№ 433" seed={22} rotate={6} className="w-full" />
                </div>
                <div className="pointer-events-none absolute -top-6 -right-10 w-36 md:w-40 max-[940px]:hidden">
                    <BloodSlide label="Full-stack" seed={23} rotate={14} className="w-full" />
                </div>
            </div>
        </motion.section>
    );
}

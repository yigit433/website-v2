"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

import Config from "@/yigit433.config";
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
        <motion.div
            className="mt-4 flex max-[940px]:flex-col-reverse justify-around items-center gap-10 px-6 py-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="max-w-2xl flex flex-col gap-5 lg:text-left text-center">
                <h1 className="display text-4xl md:text-5xl lg:text-6xl text-balance">
                    {tHome("selfTaught")}{" "}
                    <span className="text-accent-gradient">
                        {tConfig("position")}
                    </span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[color:var(--muted-foreground)] text-pretty max-w-xl lg:max-w-none">
                    {tConfig("description", { age: String(age) })}
                </p>
            </div>
            <HeroImage />
        </motion.div>
    );
}

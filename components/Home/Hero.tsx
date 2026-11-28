"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

import { Link } from "@/i18n/navigation";
import HeroImage from "@/components/Home/HeroImage";
import BloodDrip from "@/components/Theme/BloodDrip";
import BloodSlide from "@/components/Theme/BloodSlide";
import BrushStroke from "@/components/Theme/BrushStroke";
import PaintedSmiley from "@/components/Theme/PaintedSmiley";
import TeaCup from "@/components/Theme/TeaCup";
import ElementTile from "@/components/Theme/ElementTile";
import TestTubes from "@/components/Theme/TestTubes";
import HazardStripe from "@/components/Theme/HazardStripe";
import Portal from "@/components/Theme/Portal";
import PortalWave from "@/components/Theme/PortalWave";
import Saucer from "@/components/Theme/Saucer";
import Saber from "@/components/Theme/Saber";
import SpiderWeb from "@/components/Theme/SpiderWeb";
import WebStrand from "@/components/Theme/WebStrand";
import HangingSpider from "@/components/Theme/HangingSpider";
import ComicBurst from "@/components/Theme/ComicBurst";

export default function Hero() {
    const tHome = useTranslations("Home");
    const tConfig = useTranslations("Config");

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
                        className="skin-blood mt-3 h-12 w-2/3 max-w-sm mx-auto min-[940px]:mx-0"
                    />
                    <BrushStroke
                        seed={5}
                        className="skin-mentalist mt-3 h-3.5 w-2/3 max-w-sm mx-auto min-[940px]:mx-0"
                    />
                    <HazardStripe className="skin-chem mt-4 h-2.5 w-2/3 max-w-sm mx-auto min-[940px]:mx-0" />
                    <PortalWave className="skin-portal mt-3 h-3.5 w-2/3 max-w-sm mx-auto min-[940px]:mx-0" />
                    <Saber className="skin-sith mt-4 h-3.5 w-2/3 max-w-sm mx-auto min-[940px]:mx-0" />
                    <WebStrand className="skin-spider mt-3 h-4 w-2/3 max-w-sm mx-auto min-[940px]:mx-0" />
                </div>

                <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[color:var(--muted-foreground)] text-pretty max-w-xl min-[940px]:max-w-none">
                    {tConfig("description")}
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
            {/* Portrait, dressed per skin: evidence slides (Dexter), a painted
                smiley on the wall and a cup of tea (The Mentalist), periodic tiles
                (Breaking Bad), stepping out of a portal (Rick and Morty), in
                front of an ignited blade (Star Wars) or of a web, a spider
                letting itself down beside it (Spider-Man). */}
            <div className="hero-photo relative isolate">
                <div className="skin-sith pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[380px] sm:w-[440px] md:w-[520px] -translate-x-1/2 -translate-y-1/2 -rotate-[32deg]">
                    <Saber className="h-5 w-full" />
                </div>
                <div className="skin-spider spider-web pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[380px] sm:w-[460px] md:w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-45">
                    <SpiderWeb seed={433} spokes={16} rings={9} strokeWidth={1.1} className="w-full" />
                </div>
                <div className="skin-mentalist pointer-events-none absolute -top-16 -right-24 -z-10 w-60 md:w-72 rotate-[8deg] opacity-90">
                    <PaintedSmiley seed={9} className="w-full" />
                </div>
                <div className="skin-portal pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[350px] sm:w-[420px] md:w-[500px] -translate-x-1/2 -translate-y-1/2">
                    <Portal seed={137} arms={7} className="w-full" />
                </div>
                <HeroImage />
                <div className="skin-mentalist pointer-events-none absolute -bottom-7 -left-12 w-20 md:w-24 drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)]">
                    <TeaCup className="w-full" />
                </div>
                <div className="skin-blood pointer-events-none absolute -bottom-10 -left-16 w-44 md:w-52">
                    <BloodSlide label="yigit433" seed={21} rotate={-9} className="w-full" />
                </div>
                <div className="skin-blood pointer-events-none absolute -bottom-16 left-10 w-40 md:w-48">
                    <BloodSlide label="№ 433" seed={22} rotate={6} className="w-full" />
                </div>
                <div className="skin-blood pointer-events-none absolute -top-6 -right-10 w-36 md:w-40 max-[940px]:hidden">
                    <BloodSlide label="Full-stack" seed={23} rotate={14} className="w-full" />
                </div>
                {/* Breaking Bad: the stack as periodic tiles — atomic numbers spell 4-3-3 */}
                <div className="skin-chem pointer-events-none absolute -bottom-8 -left-12">
                    <ElementTile symbol="Go" number={4} name="Golang" size={76} rotate={-8} />
                </div>
                <div className="skin-chem pointer-events-none absolute -bottom-12 left-12">
                    <ElementTile symbol="Py" number={3} name="Python" size={64} rotate={5} />
                </div>
                <div className="skin-chem pointer-events-none absolute -top-7 -right-8 max-[940px]:hidden">
                    <ElementTile symbol="Nx" number={3} name="Next.js" size={64} rotate={10} />
                </div>
                <div className="skin-chem pointer-events-none absolute -bottom-8 -right-14 w-24 md:w-28 drop-shadow-[0_10px_14px_rgba(0,0,0,0.3)]">
                    <TestTubes className="w-full" />
                </div>
                <div className="skin-portal pointer-events-none absolute -top-12 -right-16 w-24 md:w-28 rotate-[-10deg] max-[940px]:hidden">
                    <Saucer className="w-full" />
                </div>
                <span aria-hidden="true" className="skin-portal dimension-tag hand pointer-events-none absolute -bottom-5 -left-6 -rotate-6">
                    C-433
                </span>
                <span aria-hidden="true" className="skin-sith sith-tag pointer-events-none absolute -bottom-4 -left-6 -rotate-3">
                    TK-433
                </span>
                {/* On wider screens the backdrop's own spider hangs nearby instead. */}
                <HangingSpider length={90} className="skin-spider pointer-events-none absolute -top-24 right-6 md:hidden" />
                <ComicBurst text="THWIP!" className="skin-spider pointer-events-none absolute -top-6 -left-14 w-32 md:w-36 -rotate-12 max-[940px]:hidden" />
                <span aria-hidden="true" className="skin-spider comic-tag pointer-events-none absolute -bottom-4 -left-6 -rotate-3">
                    #433
                </span>
            </div>
        </motion.section>
    );
}

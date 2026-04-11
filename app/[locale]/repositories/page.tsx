"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import useSWR from "swr";
import RepositorySkeleton from "@/components/RepositorySkeleton";

interface GitHubRepo {
    id: number;
    name: string;
    html_url: string;
    description: string | null;
    language: string | null;
    stargazers_count: number;
    updated_at: string;
    archived: boolean;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function RepositoriesPage() {
    const t = useTranslations("Repositories");
    const { data, error, isLoading } = useSWR(
        "https://api.github.com/users/yigit433/repos",
        fetcher
    );

    if (isLoading) {
        return (
            <>
                <RepositorySkeleton />
                <span className="sr-only">{t("loading")}</span>
            </>
        );
    }

    if (error || !Array.isArray(data)) {
        return (
            <section className="py-32 px-6 max-w-md mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="card p-8"
                >
                    <p className="display text-lg mb-1 text-[color:var(--foreground)]">
                        {t("error")}
                    </p>
                </motion.div>
            </section>
        );
    }

    return (
        <section className="py-16 px-6 max-w-6xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="display text-4xl md:text-5xl mb-10 text-balance"
            >
                {t("title")}
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-5">
                {data.filter((repo: GitHubRepo) => !["bolt.new", "yigit433"].includes(repo.name)).sort(
                    (a: GitHubRepo, b: GitHubRepo) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
                ).map((repo: GitHubRepo, idx: number) => {
                    const isPortfolio = repo.name === "website-v2";
                    const isOldPortfolio = repo.name === "website";
                    const isArchived = repo.archived;

                    return (
                        <motion.a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 16 }}
                            whileHover={{ y: -3 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: idx * 0.03 }}
                            viewport={{ once: true, margin: "-40px" }}
                            className={`card card-hover group relative p-6 flex flex-col justify-between gap-4 ${
                                isPortfolio ? "ring-1 ring-[color:var(--accent-ring)]" : ""
                            } ${isOldPortfolio ? "opacity-70 hover:opacity-100" : ""} ${
                                isArchived ? "opacity-50 hover:opacity-100" : ""
                            }`}
                        >
                            {isPortfolio && (
                                <span className="absolute top-4 right-4 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-md bg-[color:var(--accent-soft)] text-[color:var(--accent)] border border-[color:var(--accent-ring)]">
                                    {t("portfolio")}
                                </span>
                            )}
                            {isOldPortfolio && (
                                <span className="absolute top-4 right-4 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-md bg-[color:var(--card-bg)] text-[color:var(--muted-foreground)] border border-[color:var(--card-border)]">
                                    {t("oldVersion")}
                                </span>
                            )}
                            {isArchived && (
                                <span className="absolute top-4 left-4 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-md bg-[color:var(--card-bg)] text-[color:var(--muted-foreground)] border border-[color:var(--card-border)]">
                                    {t("archived")}
                                </span>
                            )}

                            <div>
                                <h3 className="display text-lg mb-1.5 group-hover:text-[color:var(--accent)] transition-colors">
                                    {repo.name}
                                </h3>
                                <p className="text-sm text-[color:var(--muted-foreground)] text-pretty leading-relaxed">
                                    {repo.description || t("noDescription")}
                                </p>
                            </div>

                            <div className="flex justify-between items-center text-xs font-medium tabular pt-3 border-t border-[color:var(--card-border)]">
                                <span className="text-[color:var(--muted-foreground)]">
                                    {repo.language || t("unknown")}
                                </span>
                                <span className="text-[color:var(--muted-foreground)]">
                                    ★ {repo.stargazers_count}
                                </span>
                            </div>
                        </motion.a>
                    );
                })}
            </div>
        </section>
    );
}

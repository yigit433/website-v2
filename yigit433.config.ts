export default {
    siteName: "yigit433",
    profilePicture: {
        src: "https://api.github.com/users/yigit433",
        field: "avatar_url"
    },
    // Resume links per language (a /public path or an external URL). The
    // contact and about-me pages show the one matching the site language,
    // falling back to English. Remove an entry (or the whole object) to hide it.
    resume: {
        tr: "https://github.com/yigit433/yigit433/blob/master/cv/resume_stats_tr.pdf",
        en: "https://github.com/yigit433/yigit433/blob/master/cv/resume_stats_en.pdf",
    } as Partial<Record<string, string>>,
    personal: {
        name: "Yiğit",
        fullName: "Yiğit Efe Avcı",
        position: "Full-stack Developer",
        email: "yigitefeavci@outlook.com.tr",
        description: "I'm a full-stack developer studying statistics at Istanbul Ticaret University. I build scalable web applications with Next.js, Go and Python, and draw on my background in statistics and data analysis to ship data-driven products.",
        birthday: {
            day: process.env.NEXT_PUBLIC_BIRTHDAY,
            month: process.env.NEXT_PUBLIC_BIRTHMONTH,
            year: process.env.NEXT_PUBLIC_BIRTHYEAR,
            gmt: "GMT+3:00", // Europe/Istanbul GMT zone
            time: process.env.NEXT_PUBLIC_BIRTHTIME,
        },
        socialAccounts: [
            {
                icon: "/icons/medium.svg",
                color: "#ffffff",
                textColor: "#000000",
                name: "Medium",
                url: "https://medium.com/@yigit433",
            },
            {
                icon: "/icons/linkedin.svg",
                color: "#0077B5",
                textColor: "#ffffff",
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/yigitefeavci/",
            },
            {
                icon: "/icons/github.svg",
                color: "#24292e",
                textColor: "#ffffff",
                name: "Github",
                url: "https://github.com/yigit433",
            },
            {
                icon: "/icons/discord.svg",
                color: "#7289da",
                textColor: "#ffffff",
                name: "Discord",
                accountId: "304347029046558721",
                url: "#",
            },
        ]
    },
    routes: [
        { name: "Home", to: "/" },
        { name: "Projects", to: "/projects" },
        { name: "Open Source", to: "/open-source" },
        { name: "Consulting", to: "/consulting" },
        { name: "About me", to: "/about-me" },
        { name: "Contact", to: "/contact" }
    ]
};
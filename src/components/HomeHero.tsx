"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import FadeIn from "@/components/motion/FadeIn";
import { useMounted } from "@/hooks/useMounted";

const HERO_BG =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80";

export default function HomeHero() {
  const t = useTranslations("hero");
  const tStats = useTranslations("stats");
  const mounted = useMounted();

  const stats = [
    { value: "15+", label: tStats("experience") },
    { value: "500+", label: tStats("clients") },
    { value: "6", label: tStats("types") },
  ];

  return (
    <section className="relative min-h-[88vh] overflow-hidden">
      <Image
        src={HERO_BG}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="hero-gradient absolute inset-0" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA2KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-60" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:min-h-[88vh] md:flex-row md:items-center md:py-0">
        <div className="max-w-xl text-white">
          <FadeIn delay={0.1}>
            <p className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-200">
              {t("subtitle")}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              {t("title")}
            </h1>
          </FadeIn>
          <FadeIn delay={0.35}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/properties"
                className="group relative overflow-hidden rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-900/30 transition hover:bg-orange-400"
              >
                <span className="relative z-10">{t("cta")}</span>
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition group-hover:translate-x-full duration-500" />
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/50"
              >
                {t("contact")}
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.5}>
            <div className="mt-12 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl px-3 py-4 text-center"
                >
                  <p className="text-2xl font-bold text-orange-300 md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-green-100">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="left" delay={0.3} className="relative mx-auto w-full max-w-md md:mx-0">
          {mounted ? (
            <motion.div
              className="animate-float relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <OfficeImage />
            </motion.div>
          ) : (
            <div className="animate-float relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl">
              <OfficeImage />
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}

function OfficeImage() {
  return (
    <>
      <Image
        src="/images/office.jpg"
        alt="Rawat Properties office"
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 400px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 rounded-xl glass p-4 text-white">
        <p className="text-sm font-semibold">D.S. Rawat</p>
        <p className="text-xs text-green-100">Rawat Properties (Regd.)</p>
      </div>
    </>
  );
}

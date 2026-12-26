"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { company, groupFigures } from "@/data/company";
import { sectors } from "@/data/sectors";

const HEADLINE = ["Building", "industry", "with integrity"];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const wordVariants = {
    hidden: { opacity: 0, y: "60%" },
    show: (i: number) => ({
      opacity: 1,
      y: "0%",
      transition: { duration: 0.95, delay: 0.15 + i * 0.1, ease: EASE },
    }),
  } as const;

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-navy-950 pt-28">
      {/* Background */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/images/facilities/industrial-park.jpg"
          alt="Hengchen Group standardized industrial park in Bangladesh"
          fill
          priority
          quality={88}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950/92 via-navy-950/72 to-navy-800/45"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent"
      />

      <Container className="relative pb-12 lg:pb-16">
        <motion.p
          {...fade(0)}
          className="eyebrow flex items-center gap-3 text-gold-400"
        >
          <span aria-hidden className="h-px w-10 bg-gold-500/50" />
          {company.taglineUpper}
        </motion.p>

        <h1 className="display-xl mt-7 max-w-[20ch] text-white">
          {HEADLINE.map((word, i) => (
            <span key={word} className="block overflow-hidden pb-[0.08em]">
              {reduce ? (
                <span className="block">{word}</span>
              ) : (
                <motion.span
                  className="block"
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="show"
                >
                  {word}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div {...fade(0.5)} className="lg:col-span-6 xl:col-span-5">
            <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-[1.0625rem]">
              {company.heroSupporting}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button asChild size="lg" variant="accent">
                <Link href="/sectors">
                  Explore Our Business
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </motion.div>

          {/* Figures */}
          <motion.dl
            {...fade(0.68)}
            className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8"
          >
            {groupFigures.map((f) => (
              <div key={f.label} className="bg-navy-950/55 px-4 py-6 backdrop-blur-sm sm:px-6 sm:py-7">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="numeral block text-3xl font-semibold text-white sm:text-4xl">
                    {f.value}
                  </span>
                  <span className="mt-2.5 block text-[0.6875rem] uppercase leading-snug tracking-[0.12em] text-white/50">
                    {f.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </Container>

      {/* Sector ticker */}
      <motion.div
        {...fade(0.85)}
        className="relative border-t border-white/10 bg-navy-950/45 backdrop-blur-sm"
      >
        <Container>
          <div className="flex items-center gap-8 overflow-hidden py-4">
            <span className="eyebrow hidden shrink-0 text-white/40 sm:block">
              Five sectors
            </span>
            <ul className="flex min-w-0 flex-1 items-center gap-8 overflow-x-auto no-scrollbar sm:gap-10">
              {sectors.map((s) => (
                <li key={s.slug} className="shrink-0">
                  <Link
                    href={`/sectors/${s.slug}`}
                    className="group/t flex items-center gap-2.5 py-1.5 text-[0.8125rem] text-white/55 transition-colors hover:text-white"
                  >
                    <span className="numeral text-[0.625rem] text-gold-500/70">
                      {s.index}
                    </span>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="#introduction"
              aria-label="Scroll to company introduction"
              className="hidden shrink-0 text-white/40 transition-colors hover:text-white lg:block"
            >
              <ArrowDown aria-hidden className="size-4 animate-bounce [animation-duration:2.2s]" />
            </a>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}

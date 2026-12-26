"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { mainNav, type NavItem } from "@/data/navigation";
import { sectors } from "@/data/sectors";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

function featureImageFor(label: string) {
  if (label === "Sectors") return sectors[0].image;
  if (label === "Products") return products[0].image;
  return null;
}

export function DesktopNav({ tone }: { tone: "dark" | "light" }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState<string | null>(null);
  const [lastPath, setLastPath] = React.useState(pathname);
  const closeTimer = React.useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();

  // Close any open dropdown when the route changes. Adjusting state during
  // render is the supported pattern here — no effect round-trip needed.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }

  React.useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function handleEnter(label: string, hasChildren: boolean) {
    window.clearTimeout(closeTimer.current);
    setOpen(hasChildren ? label : null);
  }

  function handleLeave() {
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  }

  const isActive = (item: NavItem) =>
    pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <nav
      aria-label="Main"
      className="hidden xl:block"
      onMouseLeave={handleLeave}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(null);
      }}
    >
      <ul className="flex items-center">
        {mainNav.map((item) => {
          const active = isActive(item);
          const hasChildren = Boolean(item.children?.length);
          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => handleEnter(item.label, hasChildren)}
            >
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-expanded={hasChildren ? open === item.label : undefined}
                onFocus={() => handleEnter(item.label, hasChildren)}
                className={cn(
                  "relative flex items-center px-3.5 py-7 text-[0.8125rem] font-medium tracking-[0.005em] transition-colors duration-200 2xl:px-4 2xl:text-sm",
                  tone === "light"
                    ? active || open === item.label
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                    : active || open === item.label
                      ? "text-navy-800"
                      : "text-ink-muted hover:text-navy-800",
                )}
              >
                {item.label}
                {(active || open === item.label) && (
                  <motion.span
                    layoutId="nav-indicator"
                    aria-hidden
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                    className={cn(
                      "absolute inset-x-3 bottom-[1.375rem] h-px 2xl:inset-x-3.5",
                      tone === "light" ? "bg-gold-400" : "bg-navy-800",
                    )}
                  />
                )}
              </Link>

              <AnimatePresence>
                {hasChildren && open === item.label && (
                  <motion.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full z-50 w-[42rem] -translate-x-1/2 pt-1"
                  >
                    <div className="overflow-hidden rounded-sm border border-hairline bg-white shadow-[0_24px_60px_-20px_rgba(16,44,70,0.35)]">
                      <div className="grid grid-cols-[1fr_13rem]">
                        <ul className="p-2.5">
                          {item.children!.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="group/item flex gap-4 rounded-sm px-4 py-3 transition-colors duration-200 hover:bg-mist"
                              >
                                <span className="numeral mt-0.5 text-[0.6875rem] text-ink-faint transition-colors group-hover/item:text-gold-700">
                                  {child.index}
                                </span>
                                <span className="min-w-0">
                                  <span className="flex items-center gap-1.5 text-[0.875rem] font-medium text-navy-800">
                                    {child.label}
                                    <ArrowUpRight
                                      aria-hidden
                                      className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                    />
                                  </span>
                                  {child.description && (
                                    <span className="mt-1 block text-xs leading-relaxed text-ink-muted">
                                      {child.description}
                                    </span>
                                  )}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>

                        <div className="relative border-l border-hairline bg-mist">
                          {featureImageFor(item.label) && (
                            <Image
                              src={featureImageFor(item.label)!}
                              alt=""
                              fill
                              sizes="208px"
                              className="object-cover"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/25 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-5">
                            <p className="eyebrow text-gold-300">All {item.label}</p>
                            <Link
                              href={item.href}
                              className="mt-2 flex items-center gap-1.5 text-sm font-medium text-white hover:text-gold-200"
                            >
                              View overview
                              <ArrowUpRight aria-hidden className="size-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

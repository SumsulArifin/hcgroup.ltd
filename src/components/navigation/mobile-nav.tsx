"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Mail, MapPin, Phone, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { company } from "@/data/company";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { cn } from "@/lib/utils";

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = React.useState<string | null>(null);
  const reduce = useReducedMotion();
  const panelRef = React.useRef<HTMLDivElement>(null);

  // Lock body scroll while the panel is open.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-nav"
          className="fixed inset-0 z-[100] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/55 backdrop-blur-[2px]"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[26rem] flex-col bg-white outline-none"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="-mr-2 flex size-11 items-center justify-center rounded-sm text-navy-800 transition-colors hover:bg-mist"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain">
              <ul className="divide-y divide-hairline">
                {mainNav.map((item) => {
                  const active =
                    pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const hasChildren = Boolean(item.children?.length);
                  const isExpanded = expanded === item.label;

                  return (
                    <li key={item.href}>
                      <div className="flex items-stretch">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex flex-1 items-center gap-4 px-5 py-4 text-[0.9375rem] font-medium transition-colors",
                            active ? "text-navy-800" : "text-ink hover:text-navy-800",
                          )}
                        >
                          <span className="numeral text-[0.6875rem] text-ink-faint">
                            {item.index}
                          </span>
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            onClick={() => setExpanded(isExpanded ? null : item.label)}
                            aria-expanded={isExpanded}
                            aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                            className="flex w-14 items-center justify-center border-l border-hairline text-ink-muted transition-colors hover:bg-mist hover:text-navy-800"
                          >
                            <ChevronDown
                              aria-hidden
                              className={cn(
                                "size-4 transition-transform duration-300",
                                isExpanded && "rotate-180",
                              )}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {hasChildren && isExpanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
                            className="overflow-hidden bg-mist"
                          >
                            {item.children!.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={onClose}
                                  className="flex gap-4 border-b border-hairline/70 px-5 py-3.5 text-sm text-ink-muted transition-colors last:border-0 hover:text-navy-800"
                                >
                                  <span className="numeral text-[0.625rem] text-ink-faint">
                                    {child.index}
                                  </span>
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-5 border-t border-hairline p-5">
                <Button asChild size="lg" variant="accent" className="w-full">
                  <Link href="/contact" onClick={onClose}>
                    Send an Inquiry
                  </Link>
                </Button>
                <LanguageSwitcher />
                <ul className="space-y-3 pt-1 text-sm text-ink-muted">
                  <li className="flex items-start gap-3">
                    <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                    {company.contact.address}
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail aria-hidden className="size-4 shrink-0 text-steel-600" />
                    <a href={`mailto:${company.contact.email}`} className="hover:text-navy-800">
                      {company.contact.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone aria-hidden className="size-4 shrink-0 text-steel-600" />
                    <a href={`tel:${company.contact.phoneHref}`} className="hover:text-navy-800">
                      {company.contact.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

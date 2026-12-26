"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { LanguageSwitcher } from "@/components/navigation/language-switcher";
import { cn } from "@/lib/utils";

/** Routes that render a dark full-bleed hero behind a transparent header. */
const TRANSPARENT_ROUTES = ["/"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  const overHero = TRANSPARENT_ROUTES.includes(pathname);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !overHero;
  const tone: "dark" | "light" = solid ? "dark" : "light";

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-sm focus:bg-navy-800 focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-[background-color,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)]",
          solid
            ? "border-b border-hairline bg-white/92 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80"
            : "border-b border-white/10 bg-transparent",
        )}
      >
        <div className="container-hc">
          <div
            className={cn(
              "flex items-center justify-between gap-6 transition-[height] duration-400",
              solid ? "h-18" : "h-22",
            )}
          >
            <Logo tone={tone} />

            <DesktopNav tone={tone} />

            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <LanguageSwitcher tone={tone} />
              </div>

              <Button asChild size="sm" variant={solid ? "primary" : "accent"}>
                <Link href="/contact">Inquiry</Link>
              </Button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className={cn(
                  "-mr-2 flex size-11 items-center justify-center rounded-sm transition-colors xl:hidden",
                  solid
                    ? "text-navy-800 hover:bg-mist"
                    : "text-white hover:bg-white/10",
                )}
              >
                <Menu className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

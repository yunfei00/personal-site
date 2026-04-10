"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "./container";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur-md">
      <Container className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-background-elevated font-mono text-sm font-medium text-accent">
            01
          </span>
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.12em] text-soft">
              个人技术展示网站
            </p>
            <p className="text-base font-semibold tracking-tight">{siteConfig.name}</p>
          </div>
        </Link>

        <nav className="flex flex-wrap gap-2">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line bg-background-elevated text-muted hover:border-accent hover:text-accent",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}

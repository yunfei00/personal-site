import Link from "next/link";
import { navigation, siteConfig } from "@/content/site";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background-elevated">
      <Container className="grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="space-y-3">
          <p className="text-sm font-medium tracking-[0.12em] text-soft">
            {siteConfig.name}
          </p>
          <p className="max-w-2xl text-sm leading-7 text-muted">
            一个围绕真实项目、工程实践与系统思考持续更新的个人技术网站。它不是求职落地页，而是面向长期维护的技术档案。
          </p>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm text-muted">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-line px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}

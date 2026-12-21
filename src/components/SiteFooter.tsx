import type { PortfolioContent } from "@/lib/i18n/types";

interface SiteFooterProps {
  footer: PortfolioContent["footer"];
}

export function SiteFooter({ footer }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-hairline-on-ink)] bg-[var(--bg-ink)] py-8 text-xs text-[var(--text-muted-on-ink)]">
      <div className="editorial-container flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {footer.rights}
        </p>
        <p>{footer.location}</p>
      </div>
    </footer>
  );
}

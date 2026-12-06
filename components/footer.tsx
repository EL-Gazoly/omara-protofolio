import { Logo } from "@/components/logo";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-warm-white/10 bg-charcoal px-6 py-8 text-sm text-sand">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-3">
          <Logo className="size-6" title="" />
          {profile.name} · {profile.role}
        </p>
        <a href="#top" className="hover:text-warm-white">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

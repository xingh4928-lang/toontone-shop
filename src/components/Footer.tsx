import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle py-8 mt-12">
      <Container className="flex flex-col items-center gap-6">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 text-sm text-text-secondary">
          <div className="flex items-center gap-2 font-display font-semibold text-text-primary">
            <span className="text-accent-primary">🎨</span>
            toontone
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy/" className="hover:text-text-primary transition-colors">Privacy</Link>
            <Link href="/terms/" className="hover:text-text-primary transition-colors">Terms</Link>
          </div>
          <p>© 2026 Toon Tone</p>
        </div>
        <p className="text-xs text-text-tertiary text-center max-w-2xl leading-relaxed">
          All characters, names, and related indicia are trademarks and copyrights of their respective owners. Toon Tone is an independent, fan-made project and is not affiliated with, endorsed by, or sponsored by any rights holder.
        </p>
      </Container>
    </footer>
  );
}

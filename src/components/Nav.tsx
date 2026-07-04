"use client";

import Link from "next/link";
import { Container } from "./Container";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-bg-page/80 backdrop-blur-sm border-b border-border-subtle">
      <Container className="flex items-center justify-between h-16">
        <button
          onClick={() => (window.location.href = "/")}
          className="flex items-center gap-2 font-display font-semibold text-xl text-text-primary"
        >
          <span className="text-accent-primary">🎨</span>
          toontone
        </button>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/about/"
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            About
          </Link>
          <Link
            href="/practice/"
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            Practice
          </Link>
          <ThemeToggle />
          <Link
            href="/play/"
            className="px-4 py-2 rounded-lg bg-accent-primary text-white font-display font-semibold hover:opacity-90 transition-opacity"
          >
            Play Today's Challenge
          </Link>
        </nav>
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Link
            href="/play/"
            className="px-3 py-2 rounded-lg bg-accent-primary text-white text-sm font-display font-semibold"
          >
            Play
          </Link>
        </div>
      </Container>
    </header>
  );
}
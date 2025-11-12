"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link
              href="/"
              className="font-serif text-2xl font-semibold text-foreground"
            >
              Yann Berlingeri
            </Link>
          </div>

          <div className="text-center">
            <div className="flex gap-8 justify-center">
              <Link
                href="#"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                About
              </Link>
              <Link
                href="#"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Projects
              </Link>
              <Link
                href="#"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="text-right">
            <div className="flex gap-4 justify-end">
              <Link
                href="#"
                className="text-foreground-secondary hover:text-accent transition-colors font-secondary"
              >
                GitHub
              </Link>
              <Link
                href="#"
                className="text-foreground-secondary hover:text-accent transition-colors font-secondary"
              >
                LinkedIn
              </Link>
              <Link
                href="#"
                className="text-foreground-secondary hover:text-accent transition-colors font-secondary"
              >
                Twitter
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-foreground-secondary font-secondary">
          <p>&copy; {currentYear} Your Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

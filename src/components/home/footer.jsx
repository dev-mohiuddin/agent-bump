"use client";

export default function FooterSection() {
  return (
    <footer className="border-t border-border py-8 mt-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          © 2025 AI Auto Blogger. All Rights Reserved.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a
            href="/privacy-policy"
            className="hover:text-primary transition-colors"
          >
            Privacy Policy
          </a>
          <span className="hidden md:inline">|</span>
          <a
            href="/terms-of-service"
            className="hover:text-primary transition-colors"
          >
            Terms of Service
          </a>
          <span className="hidden md:inline">|</span>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <span className="hidden md:inline">|</span>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}

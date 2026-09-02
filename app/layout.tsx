import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eddie Noel | UX/UI Designer",
  description:
    "Case-study-led portfolio for a UX/UI designer focused on product thinking, polished interfaces, and measurable outcomes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SiteHeader />

        <main className="page">{children}</main>

        <footer className="site-footer">
          <div className="site-shell site-footer__inner">
            <div className="footer-contact">
              <h2>Don&apos;t hesitate to drop me an email.</h2>
              <div className="footer-contact__actions">
                <a className="footer-email" href="mailto:eddienoelalmonia@gmail.com">
                  eddienoelalmonia@gmail.com <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="footer-meta">
              <p>&copy; {new Date().getFullYear()} Eddie Noel</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

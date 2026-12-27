import Link from "next/link";
import { Code2 } from "lucide-react";
import styles from "./PublicPage.module.css";

/** Header and footer shared by the simple public pages, in the landing page's style. */
export default function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="BuildWithSSP home">
          <span className={styles.brandMark}><Code2 size={20} strokeWidth={2.2} /></span>
          <span>buildwith<span className={styles.accent}>ssp.</span></span>
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/#services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} BuildWithSSP</span>
        <Link href="/privacy">Privacy</Link>
      </footer>
    </div>
  );
}
